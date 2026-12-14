/**
 * Plano-base de 10 semanas, transcrito do CRONOGRAMA_SEMANAL.md do repositório de estudos
 * (tabela "Plano semana a semana" + "Rotina-modelo da semana").
 * Cada dia vira uma lista de blocos de 50 min; o gerador combina a semana com a rotina.
 */
import { addDays } from "@/lib/rules";

export type Kind = "PRINCIPAL" | "SECUNDARIO" | "GERAIS" | "REVISAO" | "QUESTOES" | "SIMULADO" | "FOLGA" | "MARCO";

export interface PlanItem {
  id: string;
  date: string;
  order: number;
  title: string;
  detail?: string;
  kind: Kind;
  moduleCode?: string;
}

type Subject = { code?: string; text: string };

interface Week {
  n: number;
  start: string; // segunda-feira
  principal: Subject[];
  secundario: Subject;
  g1: string;
  g2: string;
  sexta: Subject; // Mercado Financeiro ou Ética
  domingo: { kind: Kind; title: string; detail?: string };
  sabadoRevisao?: string;
  folgas?: Record<string, string>;
  marcos?: Record<string, string>;
}

const WEEKS: Week[] = [
  {
    n: 1, start: "2026-12-14",
    principal: [
      { code: "E03", text: "SQL (DDL/DML/DCL, JOINs, GROUP BY/HAVING), MER, Normalização" },
      { code: "E01", text: "POO + SOLID" },
    ],
    secundario: { code: "E04", text: "Scrum Guide 2020 (ler o PDF inteiro)" },
    g1: "Crase, pontuação, concordância",
    g2: "Porcentagem, regra de três",
    sexta: { code: "G4", text: "Ler o Guia de Conduta Ética do Banestes" },
    domingo: { kind: "SIMULADO", title: "Simulado diagnóstico", detail: "Qualquer nota vale: marque as 3 piores áreas, elas ganham +1 bloco/semana." },
    marcos: { "2026-12-14": "Último dia para pagar a inscrição — confirme no site da FCC" },
  },
  {
    n: 2, start: "2026-12-21",
    principal: [
      { code: "E03", text: "Subconsultas, CTEs, Window Functions, transações/ACID, PL/SQL × PL/pgSQL" },
      { code: "E01", text: "Java, C#, Python, PHP, C (rastreamento de código)" },
    ],
    secundario: { code: "E09", text: "Processos, threads, deadlock, memória" },
    g1: "Regência + pronomes o/a/lhe",
    g2: "Juros simples e compostos",
    sexta: { code: "G3", text: "Mercado Financeiro (leitura leve)" },
    domingo: { kind: "QUESTOES", title: "Bateria de 30–40 questões + caderno de erros" },
    folgas: { "2026-12-24": "Véspera de Natal — folga", "2026-12-25": "Natal — folga" },
  },
  {
    n: 3, start: "2026-12-28",
    principal: [
      { code: "E02", text: "HTTP, REST, idempotência, status codes, OpenAPI, JSON/XML/XSD" },
      { code: "E01", text: "Git, GitFlow, TDD/BDD, exceções" },
    ],
    secundario: { code: "E04", text: "Requisitos + rastreabilidade" },
    g1: "Vozes verbais, correlação de tempos",
    g2: "Taxas (nominal/efetiva/real), descontos",
    sexta: { code: "G4", text: "Ética e Compliance (leitura leve)" },
    domingo: { kind: "QUESTOES", title: "Bateria de 30 questões + caderno de erros" },
    folgas: { "2026-12-31": "Véspera de Ano-Novo — folga", "2027-01-01": "Ano-Novo — folga" },
  },
  {
    n: 4, start: "2027-01-04",
    principal: [
      { code: "E04", text: "UML 2.5, BPMN, tipos de teste, ISO 25010" },
      { code: "E04", text: "CMMI 2.0, MPS-SW, ISO 12207, SemVer" },
    ],
    secundario: { code: "E02", text: "HTML5, CSS3, Bootstrap 5, JS/TS, React/Angular/Vue, Node" },
    g1: "Conectivos e reescrita",
    g2: "SAC, Price, SAM, VPL, TIR",
    sexta: { code: "G3", text: "Estrutura do SFN" },
    domingo: { kind: "QUESTOES", title: "Bateria mista de 40 questões" },
  },
  {
    n: 5, start: "2027-01-11",
    principal: [
      { code: "E05", text: "MVC, SOA, microsserviços, DDD, Hexagonal" },
      { code: "E05", text: "Eventos/mensageria, Circuit Breaker, API Gateway" },
    ],
    secundario: { code: "E02", text: "Acessibilidade (WCAG 2.1/2.2, NBR 17225) + UX" },
    g1: "Interpretação de texto",
    g2: "Estatística descritiva",
    sexta: { code: "G3", text: "Copom, Selic, política monetária" },
    domingo: { kind: "SIMULADO", title: "Simulado 2", detail: "Meta: nota ≥ 6,5. Confira se Gerais está segurando a média." },
    sabadoRevisao: "Revisão 30 dias (S1–S4)",
  },
  {
    n: 6, start: "2027-01-18",
    principal: [
      { code: "E06", text: "CI/CD, IaC, DevSecOps, observabilidade" },
      { code: "E06", text: "Docker, Kubernetes, Rancher, Blue/Green × Canary, Nuvem (IaaS/PaaS/SaaS)" },
    ],
    secundario: { code: "E09", text: "TCP/IP, IPv4/IPv6, portas, protocolos, DNS/DHCP" },
    g1: "Questões FCC mistas",
    g2: "Lógica, sequências, combinatória",
    sexta: { code: "G3", text: "Pix, Open Finance, Drex, fintechs" },
    domingo: { kind: "QUESTOES", title: "Bateria mista de 40 questões" },
  },
  {
    n: 7, start: "2027-01-25",
    principal: [
      { code: "E07", text: "OWASP Top 10:2021, OAuth 2.0 × OIDC, IAM/SSO/MFA" },
      { code: "E07", text: "Criptografia, TLS, LGPD, ISO 27001/27002" },
    ],
    secundario: { code: "E09", text: "Linux (RHEL), Windows Server/AD/PowerShell, WildFly/JBoss/Apache/IIS, Zabbix/ELK/Prometheus" },
    g1: "Questões FCC mistas",
    g2: "Questões FCC mistas",
    sexta: { code: "G4", text: "Ética × moral, governança IBGC, compliance, PLD (3 fases), ESG/ODS" },
    domingo: { kind: "SIMULADO", title: "Simulado 3", detail: "Meta: nota ≥ 7,0. Ajuste a S8 com o resultado." },
  },
  {
    n: 8, start: "2027-02-01",
    principal: [
      { code: "E08", text: "COBIT 2019, ITIL 5, PMBOK 8, TOGAF" },
      { code: "E08", text: "PETIC/PDTIC, SLA/OLA, FinOps, ISO 31000, Lei 14.133" },
    ],
    secundario: { code: "E07", text: "ISO 27005, 27035, 27017, NIST 800-61r3, Zero Trust, SOC/SIEM" },
    g1: "Questões FCC mistas",
    g2: "Revisão de fórmulas",
    sexta: { code: "G3", text: "Notícias recentes do BCB" },
    domingo: { kind: "SIMULADO", title: "Simulado 4", detail: "Meta: nota ≥ 7,5. Defina a lista de ataque da S9." },
    marcos: { "2027-02-01": "Sai o edital de convocação — confira o local de prova" },
  },
  {
    n: 9, start: "2027-02-08",
    principal: [{ text: "Ataque aos pontos fracos: baterias por assunto onde acertou < 60%" }],
    secundario: { code: "E09", text: "IEEE 802.x, OSPF/BGP, VLAN/SDN (só por questões)" },
    g1: "Bateria FCC",
    g2: "Bateria FCC",
    sexta: { code: "G4", text: "Bateria FCC de Ética/Mercado" },
    domingo: { kind: "REVISAO", title: "Revisão 30 dias (S5–S8)" },
    folgas: { "2027-02-09": "Carnaval — folga" },
  },
];

const ROUTINE_EXTRA = "Revisão 24h + Inglês (15 min)";

function weekdayBlocks(w: Week, dow: number, pIdx: () => Subject): Omit<PlanItem, "id" | "date" | "order">[] {
  const P = (): Omit<PlanItem, "id" | "date" | "order"> => {
    const s = pIdx();
    return { kind: "PRINCIPAL", title: s.text, moduleCode: s.code };
  };
  const S = { kind: "SECUNDARIO" as const, title: w.secundario.text, moduleCode: w.secundario.code };
  const G1 = { kind: "GERAIS" as const, title: w.g1, moduleCode: "G1" };
  const G2 = { kind: "GERAIS" as const, title: w.g2, moduleCode: "G2" };
  const extra = { kind: "REVISAO" as const, title: ROUTINE_EXTRA, moduleCode: "E10" };
  switch (dow) {
    case 1: return [P(), P(), G1, extra];
    case 2: return [P(), S, G2, extra];
    case 3: return [P(), P(), G1, extra];
    case 4: return [P(), S, G2, extra];
    case 5: return [P(), { kind: "QUESTOES", title: "Bateria mista de questões" }, { kind: "GERAIS", title: w.sexta.text, moduleCode: w.sexta.code }, { kind: "REVISAO", title: "Revisão 24h" }];
    case 6:
      if (w.n === 9) {
        return [
          { kind: "SIMULADO", title: "Simulado 5 (8h às 12h)", detail: "Meta: nota ≥ 7,5–8,0. Treine o ritmo: ~3 min por questão." },
          { kind: "REVISAO", title: "Caderno de erros do simulado" },
        ];
      }
      return [P(), P(), S, { kind: "GERAIS", title: "Gerais rápidos (Português + RLM)" }, { kind: "REVISAO", title: w.sabadoRevisao ?? "Revisão da semana (7 dias)" }];
    default: // domingo
      return [
        { kind: w.domingo.kind, title: w.domingo.title, detail: w.domingo.detail },
        ...(w.domingo.kind === "REVISAO" ? [] : [{ kind: "REVISAO" as const, title: "Caderno de erros" }]),
        { kind: "MARCO", title: "Check-in semanal + planejar a semana seguinte (10 min)" },
      ];
  }
}

function lastWeek(): Omit<PlanItem, "id" | "order">[] {
  const out: Omit<PlanItem, "id" | "order">[] = [];
  const days = ["2027-02-15", "2027-02-16", "2027-02-17", "2027-02-18", "2027-02-19"];
  for (const date of days) {
    if (date === "2027-02-17") {
      out.push({ date, kind: "SIMULADO", title: "Mini-simulado de 40 questões" });
      out.push({ date, kind: "REVISAO", title: "Caderno de erros do mini-simulado" });
      continue;
    }
    out.push({ date, kind: "REVISAO", title: "Caderno de erros (sem conteúdo novo)" });
    out.push({ date, kind: "REVISAO", title: "Releitura dos resumos dos módulos" });
    out.push({ date, kind: "GERAIS", title: "Reler Guia do Banestes, conectivos, fórmulas de Mat. Fin." });
    if (date === "2027-02-19") out.push({ date, kind: "MARCO", title: "Check-out final do grupo" });
  }
  out.push({ date: "2027-02-20", kind: "FOLGA", title: "Dia leve: documentos, caneta preta, rota até o local" });
  out.push({ date: "2027-02-21", kind: "MARCO", title: "PROVA — Banestes 2027 (manhã, 4 horas)" });
  return out;
}

export function buildPlan(): PlanItem[] {
  const items: PlanItem[] = [];
  const push = (date: string, list: Omit<PlanItem, "id" | "date" | "order">[]) => {
    list.forEach((b, i) => items.push({ ...b, date, order: i, id: `${date}#${i}` }));
  };

  for (const w of WEEKS) {
    let p = 0;
    const nextP = () => w.principal[p++ % w.principal.length];
    for (let i = 0; i < 7; i++) {
      const date = addDays(w.start, i);
      const dow = (i + 1) % 7; // segunda = 1 … domingo = 0
      const folga = w.folgas?.[date];
      const marco = w.marcos?.[date];
      const list: Omit<PlanItem, "id" | "date" | "order">[] = [];
      if (marco) list.push({ kind: "MARCO", title: marco });
      if (folga) list.push({ kind: "FOLGA", title: folga });
      else list.push(...weekdayBlocks(w, dow, nextP));
      push(date, list);
    }
  }

  const byDate = new Map<string, Omit<PlanItem, "id" | "order">[]>();
  for (const b of lastWeek()) byDate.set(b.date, [...(byDate.get(b.date) ?? []), b]);
  for (const [date, list] of byDate) push(date, list);

  return items;
}

export const PLAN_START = "2026-12-14";
export const PLAN_END = "2027-02-21";

export const PLAN_WEEKS = 10;

/** Onde o dia está na jornada de 10 semanas (week = 0..9; -1 antes do início; 10 depois da prova). */
export function journeyPosition(today: string) {
  const elapsed = Math.round((Date.parse(`${today}T00:00:00Z`) - Date.parse(`${PLAN_START}T00:00:00Z`)) / 86_400_000);
  const week = elapsed < 0 ? -1 : Math.min(PLAN_WEEKS, Math.floor(elapsed / 7));
  const dayOfWeek = elapsed < 0 ? 0 : elapsed % 7; // 0 = segunda
  const simuladoWeeks = [...new Set(buildPlan().filter((b) => b.kind === "SIMULADO").map((b) => {
    const d = Math.round((Date.parse(`${b.date}T00:00:00Z`) - Date.parse(`${PLAN_START}T00:00:00Z`)) / 86_400_000);
    return Math.floor(d / 7);
  }))];
  return { week, dayOfWeek, simuladoWeeks };
}
