import { existsSync, readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { splitSummary } from "./summary";

describe("splitSummary", () => {
  it("separa seções, tira o número do título e extrai as caixas", () => {
    const [focus, git] = splitSummary(
      "## O que focar\n\n1. Git\n\n---\n\n## 1. Git\n\nTexto\n\n> [!PEGADINHA]\n> Linha 1\n> Linha 2\n\n> citação comum\n",
    );
    expect(focus).toMatchObject({ title: "O que focar", bodyMd: "1. Git", callouts: [] });
    expect(git.title).toBe("Git");
    expect(git.bodyMd).toBe("Texto\n\n\n> citação comum");
    expect(git.callouts).toEqual([{ kind: "PEGADINHA", md: "Linha 1\nLinha 2" }]);
  });

  it("não quebra seção dentro de bloco de código", () => {
    expect(splitSummary("## A\n```bash\n## comentário\n```")).toHaveLength(1);
  });

  it("todo resumo do site abre com o foco e explica cada assunto", () => {
    expect(existsSync("resumos")).toBe(true);
    const files = readdirSync("resumos").filter((f) => f.endsWith(".md"));
    expect(files).toHaveLength(14);
    for (const f of files) {
      const md = readFileSync(`resumos/${f}`, "utf8");
      const [focus, ...rest] = splitSummary(md);
      expect(focus.title, f).toBe("O que focar");
      for (const s of rest) expect(s.bodyMd, `${f}: ${s.title}`).toMatch(/^\*\*O que é:\*\*|^\*\*O que é:/);
      for (const m of md.matchAll(/\[!(\w+)\]/g)) expect(["EXEMPLO", "PEGADINHA", "DECORE", "ATENCAO"], f).toContain(m[1]);
    }
  });
});
