# The Journey — Plano de implementação

Spec: `docs/superpowers/specs/2026-12-14-thejourney-design.md`
Visual: base em `duolingo.design.md` (fornecido pelo usuário), em preto e branco com detalhes em verde `#58cc02` (progresso, marcado, aba ativa, ação principal). Nunito pesada, fontes grandes, botões com borda 3D, cards separados de 16px. Sem nome, logo ou mascote de terceiros. Tela inicial = Mundinho.

## Fase 0 — Base
- Next.js (App Router, TS, Tailwind, src/), shadcn/ui, tokens do design em `globals.css`.
- Prisma + Postgres local (`DATABASE_URL` em `.env`).
- Vitest para lógica pura.
- Submódulo `content/` → repositório do edital.

## Fase 1 — Conteúdo
- `src/lib/content/parse.ts`: lê pasta de matéria → módulo, seções, tópicos (com subitens), guia e resumos (sem "Minhas Anotações"). Testes.
- `scripts/import-content.ts` (`npm run import`): upsert por `key`, arquiva sumidos, imprime relatório.
- Metadados dos 14 módulos (código, bloco, peso, prioridade, questões) em `src/lib/content/modules.ts`.

## Fase 2 — Auth
- Better Auth com GitHub, sessão em Postgres via Prisma adapter; allowlist `ALLOWED_GITHUB_LOGINS`.
- `proxy.ts`/layout protegido; página de login.

## Fase 3 — Módulos e progresso
- `/modulos` (grade), `/modulos/[code]` (abas Guia com checklist interativo · Resumos · Minhas anotações · Questões).
- Server actions: marcar/desmarcar tópico. Progresso ponderado (`src/lib/progress.ts`, testado).

## Fase 4 — Questões, erros, simulados
- Registro de questões (dialog global), caderno de erros, simulados com nota do edital (`src/lib/score.ts`, testado).

## Fase 5 — XP e nível
- `src/lib/xp.ts` (agregação a partir dos registros; desfazer desfaz). Nível `100 × n`. Toast ao subir.

## Fase 6 — Planner
- Seed `src/lib/plan/plan-data.ts` a partir do `CRONOGRAMA_SEMANAL.md` + rotina-modelo; `PlanBlock` / `UserPlanBlock`.
- Home "Hoje" + contagem regressiva; visão da semana com mover bloco.

## Fase 7 — Mundinho
- Anotações (Markdown, ligadas a módulo/tópico), tarefas, metas (automáticas e manual), semana.

## Fase 8 — Acabamento
- Responsividade (navegação inferior no mobile), estados vazios, acessibilidade, README.
- Deploy (Vercel + Neon) quando o usuário quiser.
