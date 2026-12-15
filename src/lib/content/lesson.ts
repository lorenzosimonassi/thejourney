import { z } from "zod";

export const LETTERS = ["A", "B", "C", "D", "E"] as const;

const questionSchema = z.object({
  /** "FCC 2023 | TRT 15ª Região, ..." ou null quando é inédita. */
  source: z.string().nullable(),
  statementMd: z.string().min(1),
  options: z.array(z.string().min(1)).length(5),
  answer: z.enum(LETTERS),
  /** false quando a resposta foi conferida por nós, sem achar o gabarito oficial. */
  officialKey: z.boolean(),
  commentMd: z.string().min(1),
});

export const quizSchema = z.array(questionSchema).min(1);
export type LessonQuestion = z.infer<typeof questionSchema>;

export interface ParsedLesson {
  topicKey: string;
  slug: string;
  menuLabel: string;
  title: string;
  bodyMd: string;
  quiz: LessonQuestion[];
}

/** Fora de blocos de código, cada linha do enunciado é uma linha na tela (itens I, II, III...). */
function keepLineBreaks(md: string) {
  let inCode = false;
  return md
    .split("\n")
    .map((line) => {
      if (line.startsWith("```")) {
        inCode = !inCode;
        return line;
      }
      return inCode || !line.trim() ? line : `${line}  `;
    })
    .join("\n")
    .trim();
}

function parseQuestion(block: string, where: string): LessonQuestion {
  const [heading, ...rest] = block.split("\n");
  const body = rest.join("\n");
  const m = /^([\s\S]*?)\n\(A\)([\s\S]*?)\n\(B\)([\s\S]*?)\n\(C\)([\s\S]*?)\n\(D\)([\s\S]*?)\n\(E\)([\s\S]*?)\nGabarito( conferido)?: ([A-E])\nComentário: ([\s\S]+)$/.exec(body);
  if (!m) throw new Error(`${where}: questão fora do formato: ${heading}`);
  return questionSchema.parse({
    source: heading.trim() === "Inédita" ? null : heading.trim(),
    statementMd: keepLineBreaks(m[1].trim()),
    options: m.slice(2, 7).map((o) => o.trim()),
    answer: m[8],
    officialKey: !m[7],
    commentMd: m[9].trim(),
  });
}

/** Lê uma aula de ./aulas/<módulo>/NN-slug.md: cabeçalho, texto e "# Questões". */
export function parseLesson(fileName: string, raw: string): ParsedLesson {
  const text = raw.replace(/\r\n/g, "\n");
  const head = /^---\n([\s\S]*?)\n---\n/.exec(text);
  if (!head) throw new Error(`${fileName}: cabeçalho ausente`);
  const meta = new Map(head[1].split("\n").map((l) => [l.slice(0, l.indexOf(":")), l.slice(l.indexOf(":") + 1).trim()]));
  const get = (k: string) => {
    const v = meta.get(k);
    if (!v) throw new Error(`${fileName}: falta "${k}" no cabeçalho`);
    return v;
  };
  const [bodyMd, questions, ...extra] = text.slice(head[0].length).split(/^# Questões\n/m);
  if (!questions || extra.length) throw new Error(`${fileName}: precisa de uma única seção "# Questões"`);
  const quiz = questions.split(/^### /m).slice(1).map((b) => parseQuestion(b, fileName));
  return {
    topicKey: get("topico"),
    slug: fileName.replace(/^\d+-/, "").replace(/\.md$/, ""),
    menuLabel: get("menu"),
    title: get("titulo"),
    bodyMd: bodyMd.trim(),
    quiz: quizSchema.parse(quiz),
  };
}
