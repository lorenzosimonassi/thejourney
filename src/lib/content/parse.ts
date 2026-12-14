import { createHash } from "node:crypto";

export const CHECKLIST_MARKER = "<!--CHECKLIST-->";

export type BlockKind = "ESPECIFICOS" | "GERAIS";

export interface ParsedTopic {
  key: string;
  text: string;
  section: string | null;
  order: number;
  parentKey: string | null;
}

export interface ParsedModule {
  code: string;
  slug: string;
  name: string;
  block: BlockKind;
  weight: number;
  priority: string;
  examQuestions: number | null;
  order: number;
  guideMd: string;
  summaryMd: string;
  sections: string[];
  topics: ParsedTopic[];
}

/** Remove marcações inline de Markdown e normaliza espaços/caixa. Base da identidade do tópico. */
export function normalizeTopicText(md: string): string {
  return md
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[*_`~]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

export function topicKey(code: string, text: string): string {
  return createHash("sha1")
    .update(`${code}|${normalizeTopicText(text)}`)
    .digest("hex")
    .slice(0, 16);
}

export function slugify(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** "01_Programacao..." dentro de Específicos → E01; dentro de Gerais → G1 */
export function moduleCode(block: BlockKind, folder: string): string {
  const n = parseInt(folder.slice(0, 2), 10);
  if (Number.isNaN(n)) throw new Error(`Pasta sem prefixo numérico: ${folder}`);
  return block === "ESPECIFICOS" ? `E${String(n).padStart(2, "0")}` : `G${n}`;
}

const CHECK_RE = /^(\s*)[-*] \[[ xX]\] (.+)$/;

function splitLines(md: string) {
  return md.replace(/\r\n/g, "\n").split("\n");
}

/** Extrai o checklist do edital verticalizado e devolve o guia com um marcador no lugar. */
export function extractChecklist(code: string, guide: string) {
  const lines = splitLines(guide);
  const start = lines.findIndex((l) => /^## .*Edital Verticalizado/i.test(l));
  if (start === -1) throw new Error(`${code}: seção "Edital Verticalizado" não encontrada`);
  let end = lines.findIndex((l, i) => i > start && /^## /.test(l));
  if (end === -1) end = lines.length;

  const sections: string[] = [];
  const topics: ParsedTopic[] = [];
  const seen = new Set<string>();
  let section: string | null = null;
  let lastTop: ParsedTopic | null = null;
  let order = 0;

  for (const line of lines.slice(start + 1, end)) {
    const h = /^### (.+)$/.exec(line);
    if (h) {
      section = h[1].trim();
      sections.push(section);
      lastTop = null;
      continue;
    }
    const m = CHECK_RE.exec(line);
    if (!m) continue;
    const indented = m[1].length > 0;
    const text = m[2].trim();
    let key = topicKey(code, text);
    // Itens com o mesmo texto no mesmo módulo: desambigua pela seção/pai.
    if (seen.has(key)) key = topicKey(code, `${section ?? ""}|${lastTop?.text ?? ""}|${text}`);
    seen.add(key);
    const topic: ParsedTopic = {
      key,
      text,
      section,
      order: order++,
      parentKey: indented && lastTop ? lastTop.key : null,
    };
    topics.push(topic);
    if (!indented) lastTop = topic;
  }

  const guideMd = [...lines.slice(0, start), CHECKLIST_MARKER, "", ...lines.slice(end)].join("\n");
  return { sections, topics, guideMd };
}

/** Remove a seção pessoal "Minhas Anotações..." dos resumos (anotação pessoal vive no mundinho). */
export function stripPersonalNotes(summary: string): string {
  const lines = splitLines(summary);
  const start = lines.findIndex((l) => /^## .*Minhas Anota/i.test(l));
  if (start === -1) return summary.trim() + "\n";
  let end = lines.findIndex((l, i) => i > start && /^## /.test(l));
  if (end === -1) end = lines.length;
  const kept = [...lines.slice(0, start), ...lines.slice(end)];
  while (kept.length && /^\s*(---)?\s*$/.test(kept[kept.length - 1])) kept.pop();
  return kept.join("\n") + "\n";
}

export function parseHeader(guide: string) {
  const lines = splitLines(guide);
  const h1 = lines.find((l) => l.startsWith("# "));
  if (!h1) throw new Error("Guia sem título H1");
  const name = h1.replace(/^# /, "").replace(/^\d+\.\s*/, "").trim();
  const prio = lines.find((l) => /^> \*\*Prioridade:\*\*/.test(l)) ?? "";
  const priority = prio
    .replace(/^> \*\*Prioridade:\*\*\s*/, "")
    .split(/\s+[(—–-]\s*|\s+\(/)[0]
    .replace(/[*!]/g, "")
    .trim();
  const bloco = lines.find((l) => /^> \*\*Bloco:\*\*/.test(l)) ?? "";
  const q = /(\d+)\s+questões/.exec(bloco.replace(/\*/g, ""));
  return { name, priority: priority || "—", examQuestions: q ? parseInt(q[1], 10) : null };
}

export function parseModule(input: {
  block: BlockKind;
  folder: string;
  order: number;
  guide: string;
  summary: string;
}): ParsedModule {
  const code = moduleCode(input.block, input.folder);
  const header = parseHeader(input.guide);
  const { sections, topics, guideMd } = extractChecklist(code, input.guide);
  // Remove o H1 e o bloco de citação inicial: a página já mostra nome, bloco e prioridade.
  const guideBody = guideMd
    .replace(/^# .*\n+/, "")
    .replace(/^(>.*\n)+\n*/, "")
    .replace(/^---\n+/, "");
  return {
    code,
    slug: `${code.toLowerCase()}-${slugify(header.name)}`,
    name: header.name,
    block: input.block,
    weight: input.block === "ESPECIFICOS" ? 2 : 1,
    priority: header.priority,
    examQuestions: header.examQuestions,
    order: input.order,
    guideMd: guideBody,
    summaryMd: stripPersonalNotes(input.summary).replace(/^# .*\n+/, "").replace(/^---\n+/, ""),
    sections,
    topics,
  };
}
