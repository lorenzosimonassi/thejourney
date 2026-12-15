import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parseLesson } from "./lesson";
import { splitSummary } from "./summary";

const md = `---
topico: abc
menu: Git
titulo: Git: o básico
---
## O que focar

1. Isto

# Questões

### FCC 2020 | Órgão, questão 1

Considere:

I. um
II. dois

(A) a
(B)
\`\`\`js
x ? 1 : 2
\`\`\`
(C) c
(D) d
(E) e
Gabarito: B
Comentário: Porque sim.

### Inédita

Pergunta?

(A) a
(B) b
(C) c
(D) d
(E) e
Gabarito conferido: E
Comentário: Fim.
`;

describe("parseLesson", () => {
  it("lê cabeçalho, texto e questões", () => {
    const l = parseLesson("18-git-basico.md", md);
    expect(l).toMatchObject({ topicKey: "abc", slug: "git-basico", menuLabel: "Git", title: "Git: o básico" });
    expect(l.bodyMd).not.toContain("Questões");
    expect(l.quiz).toHaveLength(2);
    expect(l.quiz[0]).toMatchObject({ source: "FCC 2020 | Órgão, questão 1", answer: "B", officialKey: true });
    expect(l.quiz[0].options[1]).toContain("x ? 1 : 2");
    expect(l.quiz[0].statementMd).toContain("I. um  \nII. dois");
    expect(l.quiz[1]).toMatchObject({ source: null, answer: "E", officialKey: false });
  });

  it("recusa questão sem as cinco alternativas", () => {
    expect(() => parseLesson("1-x.md", md.replace("(D) d\n", ""))).toThrow(/fora do formato/);
  });

  it("as aulas do site estão no formato", () => {
    for (const dir of readdirSync("aulas")) {
      const lessons = readdirSync(`aulas/${dir}`).map((f) => parseLesson(f, readFileSync(`aulas/${dir}/${f}`, "utf8")));
      expect(new Set(lessons.map((l) => l.topicKey)).size).toBe(lessons.length);
      for (const l of lessons) {
        const [focus, ...rest] = splitSummary(l.bodyMd);
        expect(focus.title, l.slug).toBe("O que focar");
        for (const s of rest) expect(s.bodyMd, `${l.slug}: ${s.title}`).toMatch(/^\*\*O que é:\*\*/);
        expect(l.quiz.length, l.slug).toBeGreaterThanOrEqual(4);
        expect(l.menuLabel.length, l.slug).toBeLessThanOrEqual(24);
      }
    }
  });
});
