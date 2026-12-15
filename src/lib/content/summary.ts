export const CALLOUTS = {
  EXEMPLO: "Exemplo",
  PEGADINHA: "Pegadinha",
  DECORE: "Para decorar",
  ATENCAO: "Atenção",
} as const;

export type CalloutKind = keyof typeof CALLOUTS;

export interface SummarySection {
  id: string;
  title: string;
  bodyMd: string;
  callouts: { kind: CalloutKind; md: string }[];
}

const CALLOUT_RE = /^> \[!(\w+)\]\s*$/;

/**
 * Divide um resumo em seções (uma por `## `) e separa as caixas `> [!PEGADINHA]` do texto,
 * para a tela mostrar o conteúdo de um lado e as caixas do outro.
 */
export function splitSummary(md: string): SummarySection[] {
  const sections: { title: string; body: string[]; callouts: SummarySection["callouts"] }[] = [];
  const lines = md.replace(/\r\n/g, "\n").split("\n");
  let inCode = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.startsWith("```")) inCode = !inCode;
    const heading = inCode ? null : /^## (.+)$/.exec(line);
    if (heading) {
      sections.push({ title: heading[1].replace(/^\d+\.\s*/, "").trim(), body: [], callouts: [] });
      continue;
    }
    if (sections.length === 0) {
      if (!line.trim()) continue;
      sections.push({ title: "", body: [], callouts: [] });
    }
    const section = sections[sections.length - 1];
    const callout = inCode ? null : CALLOUT_RE.exec(line);
    if (callout) {
      const text: string[] = [];
      while (i + 1 < lines.length && lines[i + 1].startsWith(">")) text.push(lines[++i].replace(/^> ?/, ""));
      const kind = callout[1] in CALLOUTS ? (callout[1] as CalloutKind) : "ATENCAO";
      section.callouts.push({ kind, md: text.join("\n").trim() });
      continue;
    }
    section.body.push(line);
  }

  return sections.map((s, i) => ({
    id: `resumo-${i}`,
    title: s.title,
    bodyMd: s.body.join("\n").trim().replace(/\n+---$/, "").trim(),
    callouts: s.callouts,
  }));
}
