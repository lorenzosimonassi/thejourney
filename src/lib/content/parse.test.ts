import { describe, expect, it } from "vitest";
import {
  CHECKLIST_MARKER,
  moduleCode,
  normalizeTopicText,
  parseModule,
  stripPersonalNotes,
  topicKey,
} from "./parse";

const guide = `# 03. Banco de Dados, BI e Governança de Dados

> **Bloco:** Conhecimentos Específicos (Peso 2 — 66,7% da nota final)
> **Prioridade:** Altíssima (SQL cai sempre)

## Como a Banca FCC cobra este tema
- texto

---

## Edital Verticalizado — Checklist de Estudo

### Modelagem
- [ ] **Normalização** de dados (1FN, 2FN)
- [x] Comandos SQL: \`SELECT\`

### NoSQL
- [ ] Bancos NoSQL:
  - [ ] Documentos (ex.: MongoDB)
  - [ ] Grafos

---

## Links Recomendados para Estudo
- link
`;

const gerais = `# 01. Língua Portuguesa

> **Bloco:** Conhecimentos Gerais (Peso 1 — **10 questões** = 11,1% da nota final)
> **Prioridade:** Alta dentro de Gerais — **2º critério**

## Edital Verticalizado — Checklist de Estudo
- [ ] Crase
`;

describe("moduleCode", () => {
  it("mapeia pastas para códigos", () => {
    expect(moduleCode("ESPECIFICOS", "03_Banco")).toBe("E03");
    expect(moduleCode("ESPECIFICOS", "10_Ingles")).toBe("E10");
    expect(moduleCode("GERAIS", "02_Raciocinio")).toBe("G2");
  });
});

describe("topicKey", () => {
  it("ignora marcação, caixa e espaços", () => {
    expect(topicKey("E03", "**Normalização**  de dados")).toBe(topicKey("E03", "normalização de dados"));
    expect(normalizeTopicText("[MER](http://x) `SQL`")).toBe("mer sql");
  });
  it("muda com o módulo", () => {
    expect(topicKey("E03", "x")).not.toBe(topicKey("E04", "x"));
  });
});

describe("parseModule", () => {
  const m = parseModule({ block: "ESPECIFICOS", folder: "03_Banco", order: 3, guide, summary: "# R\n\n## 1. A\nok\n" });

  it("lê cabeçalho", () => {
    expect(m.code).toBe("E03");
    expect(m.name).toBe("Banco de Dados, BI e Governança de Dados");
    expect(m.slug).toBe("e03-banco-de-dados-bi-e-governanca-de-dados");
    expect(m.priority).toBe("Altíssima");
    expect(m.weight).toBe(2);
    expect(m.examQuestions).toBeNull();
  });

  it("extrai seções e tópicos com subitens", () => {
    expect(m.sections).toEqual(["Modelagem", "NoSQL"]);
    expect(m.topics.map((t) => t.text)).toEqual([
      "**Normalização** de dados (1FN, 2FN)",
      "Comandos SQL: `SELECT`",
      "Bancos NoSQL:",
      "Documentos (ex.: MongoDB)",
      "Grafos",
    ]);
    const parent = m.topics[2];
    expect(m.topics[3].parentKey).toBe(parent.key);
    expect(m.topics[4].parentKey).toBe(parent.key);
    expect(m.topics[0].parentKey).toBeNull();
    expect(m.topics[1].section).toBe("Modelagem");
  });

  it("troca o checklist por um marcador e mantém o resto do guia", () => {
    expect(m.guideMd).toContain(CHECKLIST_MARKER);
    expect(m.guideMd).toContain("## Como a Banca FCC cobra este tema");
    expect(m.guideMd).toContain("## Links Recomendados para Estudo");
    expect(m.guideMd).not.toContain("- [ ]");
    expect(m.guideMd).not.toMatch(/^# /m);
  });

  it("lê número de questões em Gerais", () => {
    const g = parseModule({ block: "GERAIS", folder: "01_Lingua", order: 11, guide: gerais, summary: "" });
    expect(g.code).toBe("G1");
    expect(g.examQuestions).toBe(10);
    expect(g.priority).toBe("Alta dentro de Gerais");
    expect(g.weight).toBe(1);
    expect(g.topics).toHaveLength(1);
    expect(g.topics[0].section).toBeNull();
  });
});

describe("stripPersonalNotes", () => {
  it("remove a seção de anotações pessoais", () => {
    const s = "## 1. A\nx\n\n---\n\n## 4. Minhas Anotações e Erros em Questões FCC\n\n- \n";
    expect(stripPersonalNotes(s)).toBe("## 1. A\nx\n");
  });
  it("mantém seções depois dela", () => {
    const s = "## 1. A\n## 2. Minhas Anotações\n- a\n## 3. B\nb\n";
    expect(stripPersonalNotes(s)).toBe("## 1. A\n## 3. B\nb\n");
  });
});
