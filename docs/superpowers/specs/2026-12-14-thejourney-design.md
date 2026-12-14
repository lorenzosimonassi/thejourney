# The Journey — Plataforma de estudos para o Banestes 2027 (Design)

> Data: 14/12/2026 · Status: aguardando aprovação

## 1. Intenção e porquê

Um grupo de 5–6 amigos vai fazer o concurso **Banestes — Edital 01/2027, Cargo 04 (Analista de TI – Desenvolvimento de Sistemas, banca FCC)**, com prova em **21/02/2027** (domingo de manhã, 80 questões objetivas). Restam ~10 semanas.

A plataforma existe para **cada um estudar com constância até a prova e sentir que está evoluindo**: conteúdo do edital organizado em módulos, registro de questões, barra de progresso, XP e nível, e um espaço pessoal ("mundinho") para notas, tarefas, metas e planejamento.

O tempo gasto construindo sai do tempo de estudo do grupo — por isso a primeira versão precisa ser enxuta e utilizável em ~1 semana.

## 2. Objetivos, não-objetivos e anti-objetivos

**Objetivos (v1)**
- Os 14 módulos do edital, com tópicos marcáveis, guia e resumos, vindos do repositório de estudos do grupo.
- Registro de questões resolvidas fora da plataforma, caderno de erros e registro de simulados com a nota do edital.
- XP, nível e progresso por módulo e geral, ponderados pelo peso da prova.
- Planner baseado no cronograma de 10 semanas já existente.
- Mundinho privado: anotações, tarefas, metas pessoais, visão da semana.
- Uma conta por pessoa; progresso individual.

**Não-objetivos (v1)**
- Ranking, feed ou qualquer visão do progresso dos amigos.
- Banco de questões próprio aplicado pela plataforma (fica para uma v2; o modelo de dados não deve impedir isso).
- Edição de conteúdo pela plataforma / painel de administração.
- App mobile nativo (o site precisa funcionar bem no celular, só isso).

**Anti-objetivos (seria fracasso mesmo funcionando)**
- Copiar questões de Qconcursos, Tec Concursos etc. para dentro da plataforma.
- Reimportar o conteúdo e perder o progresso de alguém.
- Gamificação que premia clicar em vez de estudar (ex.: XP por marcar e desmarcar tópico repetidamente).
- Projeto que consome semanas de estudo antes de ser usável.

## 3. Restrições

- Stack definida: **Next.js (App Router), Tailwind, shadcn/ui, PostgreSQL, Prisma**.
- Fonte do conteúdo: repositório privado `Mikalo-Jokeis/banestes-ti-2027` (Markdown). Ele é do grupo, continua sendo editado e é a fonte da verdade do conteúdo.
- Versões de normas citadas no conteúdo devem ser mostradas exatamente como estão no repositório (o `AGENTS.md` de lá é rígido quanto a isso; a plataforma não reescreve texto).
- Interface em português.
- 5–6 usuários; custo zero (planos gratuitos).
- Prova em 21/02/2027 — depois disso, a plataforma pode parar de evoluir.

## 4. Abordagens consideradas

| | Como funciona | Ganha | Perde |
|---|---|---|---|
| **A — Importar para o banco (escolhida)** | Script lê o Markdown do repositório e faz *upsert* de módulos e tópicos no Postgres via Prisma. | Progresso, XP e metas viram consultas simples cruzando conteúdo e dados do usuário. | Alguém precisa rodar a importação quando o repositório muda; item reescrito vira tópico novo. |
| B — Ler os arquivos no build | Páginas leem o Markdown direto; banco guarda só dados do usuário. | Menos tabelas; conteúdo sempre igual ao repositório. | Cálculos de progresso/XP ficam divididos entre arquivo e banco. |
| Descartada — GitHub API em tempo real | Buscar o Markdown a cada acesso. | — | Repositório privado exige token; site depende do GitHub no ar. |

**Escolha do usuário: A**, porque quase todo o valor (barras, nível, metas automáticas) vem de cruzar conteúdo com progresso, o que é trivial com tudo no mesmo banco.

## 5. Decisões sobre o "como"

Decididas pelo usuário:
- Stack (seção 3) e abordagem A.
- Exercícios v1 = **registro de questões feitas fora** (aceitou a recomendação). Banco próprio de questões é v2.
- Progressão **individual**, sem visão de grupo por enquanto.

Calls minhas, apresentadas e não contestadas (podem ser trocadas):
- **Login com GitHub** via **Better Auth** (todos têm GitHub; sem senha). Acesso restrito a uma **lista de e-mails/logins permitidos** em variável de ambiente, para que só o grupo entre.
- **Hospedagem: Vercel + Postgres da Neon** (Vercel Marketplace), planos gratuitos.
- Conteúdo entra no projeto como **submódulo git** em `content/` e a importação é **rodada manualmente** (`npm run import`, apontando para o banco desejado). A importação **não** roda no build da Vercel, para o deploy não precisar de acesso ao repositório privado.

## 6. O que a plataforma faz

### 6.1 Conteúdo (módulos e tópicos)

Fonte, por matéria (14 pastas): `GUIA_DE_ESTUDOS.md` e `RESUMOS_E_ANOTACOES.md`.

- **Módulo** = uma pasta. Código (`E01`–`E10`, `G1`–`G4`, conforme a legenda do `CRONOGRAMA_SEMANAL.md`), nome, bloco (Específicos peso 2 / Gerais peso 1), prioridade (da tabela do `README.md` do repositório), número de questões na prova quando houver (Gerais: 10/10/5/5; Específicos: 50 no total, sem divisão por matéria).
- **Seção de tópicos** = cada `###` dentro de `## Edital Verticalizado — Checklist de Estudo`.
- **Tópico** = cada item `- [ ]` dessas seções (~216 no total, incluindo ~12 subitens indentados). Subitens viram tópicos filhos do item acima; cada um é marcável independentemente e conta no progresso.
- O guia (todo o Markdown, incluindo "Como a Banca FCC cobra" e links) e os resumos são renderizados como Markdown (com GFM: tabelas, blocos de código com destaque de sintaxe). Na página do módulo, os checkboxes do checklist ficam interativos e ligados ao progresso do usuário.
- A seção "Minhas Anotações e Erros em Questões FCC" dos resumos é ignorada na renderização (anotações pessoais vivem no mundinho).

**Identidade estável dos tópicos (regra crítica):** cada tópico recebe uma `key` = código do módulo + texto do item normalizado (sem Markdown, minúsculo, espaços colapsados), em hash curto. A importação faz *upsert* por `key`:
- tópico novo → criado;
- tópico existente → atualiza texto/ordem/seção;
- tópico que sumiu do Markdown → marcado `archived` (não apagado). Progresso em tópico arquivado é preservado, mas sai das contagens e da página do módulo.
- A importação imprime um relatório (criados / atualizados / arquivados) para quem rodou conferir se uma edição de texto "arquivou" algo por engano.

### 6.2 Questões, caderno de erros e simulados

- **Registro de questões:** módulo (obrigatório), tópico (opcional), data, quantidade feita, quantidade de acertos, fonte (texto livre: "Qconcursos", "PCI – TRT 2022"…). Formulário rápido, acessível de qualquer página.
- **Caderno de erros:** ao registrar, a pessoa pode adicionar 0..n erros: assunto curto + "regra para nunca mais errar" (1–2 linhas). Cada erro tem estado *revisado/não revisado* e data da última revisão. Página própria com filtro por módulo e "não revisados primeiro".
- **Simulados:** data, nome/prova-base, acertos Gerais (/30), acertos Específicos (/50), tempo gasto, ponto fraco (texto). Nota calculada pela fórmula do edital (item 11.2):
  `nota = (1 × (gerais/30 × 10) + 2 × (específicos/50 × 10)) / 3`, duas casas decimais.
  Exibida ao lado da meta do simulado correspondente (Diagnóstico: qualquer; 2: ≥6,5; 3: ≥7,0; 4: ≥7,5; 5: ≥7,5–8,0) e do mínimo do edital (6,00).
- Por módulo: total de questões e % de acerto.

### 6.3 Evolução: XP, nível, progresso

**Progresso**
- Módulo: tópicos marcados / tópicos ativos.
- Geral: média ponderada por bloco — Específicos pesam 2, Gerais pesam 1 (cada tópico de Específicos vale 2, de Gerais vale 1).
- Mostrado na home e em cada módulo.

**XP** (call minha; valores ajustáveis numa constante):
| Ação | XP |
|---|---|
| Marcar tópico | 10 × peso do bloco (20 Específicos, 10 Gerais) |
| Questão registrada | 1 por questão + 1 por acerto |
| Erro registrado com regra | 3 |
| Erro revisado (no máximo 1× por erro por dia) | 2 |
| Simulado registrado | 50 |
| Bloco do planner concluído | 5 |
| Meta pessoal concluída | 25 |

Anti-farm: desmarcar um tópico ou bloco remove o XP correspondente; XP é sempre derivado de registros existentes (pode ser calculado por agregação ou guardado em um *ledger* de eventos — escolha do builder, desde que desfazer a ação desfaça o XP).

**Nível**: XP necessário para passar do nível *n* para *n+1* = `100 × n`. Nível 1 começa em 0 XP. Barra mostra XP no nível atual / necessário. Ao subir de nível, um aviso breve (toast).

### 6.4 Planner (cronograma)

- O plano de 10 semanas (14/12/2026–21/02/2027) vira **dados de seed**: um arquivo JSON/TS escrito à mão uma vez a partir do `CRONOGRAMA_SEMANAL.md` (tabela semana a semana + rotina-modelo da seção 2). Não é feito parser do `.docx` diário.
- Cada dia tem **blocos** (ex.: "E03 – SQL: DDL/DML/DCL, JOINs", "G1 – Crase"), com módulo associado e o tipo (Principal, Secundário, Gerais, Revisão, Simulado, Folga). Folgas (24–25/12, 31/12–01/01, um dia de Carnaval) e marcos (simulados, 01/02 convocação, 21/02 prova) aparecem.
- O plano-base é o mesmo para todos; **cada usuário tem sua cópia de estado**: marcar bloco como feito e **mover um bloco para outro dia** (sem apagar o original do plano-base).
- Home mostra "Hoje": blocos do dia + tarefas pessoais do dia + contagem regressiva até a prova.

### 6.5 Mundinho (privado)

- **Anotações**: título + corpo em Markdown (mesmo renderizador do conteúdo). Opcionalmente ligadas a um módulo e/ou tópico; as ligadas aparecem também na página do módulo, numa aba "Minhas anotações".
- **Tarefas**: texto, data opcional, feita/não feita. Tarefas com data entram no "Hoje" e na visão da semana. Podem ser qualquer coisa (não só estudo).
- **Metas pessoais**: título, prazo, alvo e tipo:
  - automáticas: *N questões registradas*, *N tópicos marcados* (geral ou de um módulo), *nota ≥ X em um simulado*, *N erros revisados* — a barra anda sozinha;
  - manual: a pessoa atualiza o valor.
- **Semana**: visão de 7 dias com blocos do planner + tarefas; arrastar ou mover bloco para outro dia.

Nada do mundinho é visível para outros usuários.

### 6.6 Telas (v1)

1. Login (GitHub).
2. Home: Hoje, contagem regressiva, nível/XP, progresso geral, atalho "registrar questões".
3. Módulos: grade dos 14 módulos com barra de progresso, peso e prioridade.
4. Módulo: abas Guia (com checklist interativo) · Resumos · Minhas anotações · Questões (histórico e % do módulo).
5. Questões & erros: histórico de registros, caderno de erros.
6. Simulados: lista, formulário, notas vs. metas.
7. Mundinho: anotações, tarefas, metas, semana.

Mobile-first o suficiente para registrar questões e marcar blocos pelo celular.

## 7. Modelo de dados (esboço)

- `User` (+ tabelas do Better Auth)
- `Module` (code, name, block, weight, priority, examQuestions?, guideMd, summaryMd, order)
- `TopicSection` (moduleId, title, order)
- `Topic` (key único, moduleId, sectionId, parentId?, text, order, archived)
- `TopicProgress` (userId, topicId, checkedAt) — único por (userId, topicId)
- `QuestionLog` (userId, moduleId, topicId?, date, total, correct, source)
- `ErrorEntry` (userId, questionLogId?, moduleId, subject, rule, reviewed, lastReviewedAt)
- `MockExam` (userId, date, name, generalCorrect, specificCorrect, durationMin, weakPoint) — nota calculada
- `PlanBlock` (seed: date, title, moduleId?, kind, order)
- `UserPlanBlock` (userId, planBlockId, doneAt?, movedToDate?)
- `Note` (userId, title, bodyMd, moduleId?, topicId?)
- `Task` (userId, text, dueDate?, doneAt?)
- `Goal` (userId, title, deadline, kind, target, moduleId?, manualValue?, completedAt?)

Validações: `correct ≤ total`; Gerais ≤ 30, Específicos ≤ 50; todo acesso filtrado por `userId` da sessão.

## 8. Deixado para o builder

- Estrutura de pastas, Server Actions vs. route handlers, bibliotecas de Markdown/realce de sintaxe, gráficos.
- XP agregado vs. ledger (respeitando a regra de "desfazer desfaz o XP").
- Visual: deve passar sensação de jornada/evolução, sem exagero; tema claro e escuro do shadcn é suficiente na v1.
- Testes: lógica pura (parser da importação, fórmula da nota, XP/nível, progresso ponderado, metas automáticas) com testes unitários; o resto, verificação manual.

## 9. Ordem sugerida de entrega

1. Projeto + auth com allowlist + importação de conteúdo + páginas de módulos com checklist e progresso.
2. Registro de questões, caderno de erros, simulados.
3. XP/nível.
4. Planner (seed) e home "Hoje".
5. Mundinho.

Os passos 1–2 já tornam a plataforma útil; a meta é chegar ao 5 em ~1 semana.
