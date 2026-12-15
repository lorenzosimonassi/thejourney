---
topico: 711b3562d27dfbee
menu: Modelagem de sistemas
titulo: Modelagem e especificação de processos e sistemas
---
## O que focar

1. **AS-IS × TO-BE**, o ciclo de BPM e o que é um BPMS.
2. **DFD:** os quatro símbolos e a decomposição *top-down*.
3. **Modelos de processo de software:** cascata, incremental, espiral e RUP.

## 1. Modelagem de processos de negócio

**O que é:** representar **como o trabalho é feito**, para entender, melhorar ou automatizar.

| Etapa | Pergunta |
|---|---|
| **AS-IS** | Como é **hoje**? |
| **TO-BE** | Como **deve ser**? |

| Sigla | Significa |
|---|---|
| **BPM** | A **gestão** por processos: uma disciplina |
| **BPMN** | A **notação**: o desenho |
| **BPMS** | O **software** que executa, controla e monitora |

> [!DECORE]
> BPM é o jeito de gerir, BPM**N** é a **n**otação e BPM**S** é o **s**istema.

> [!EXEMPLO]
> No AS-IS, o contrato passa por três carimbos. No TO-BE, uma assinatura digital resolve. O BPMS executa o fluxo novo e mostra onde ele trava.

## 2. Diagrama de fluxo de dados (DFD)

**O que é:** desenho da análise estruturada que mostra **por onde os dados passam**, e não a ordem das decisões.

| Elemento | Papel |
|---|---|
| **Entidade externa** | Quem envia ou recebe dados, fora do sistema |
| **Processo** | Transforma os dados |
| **Depósito de dados** | Guarda os dados |
| **Fluxo de dados** | O dado em movimento |

Ele é feito em níveis, do geral para o detalhe (***top-down***):

1. **Diagrama de contexto** (nível 0): o sistema inteiro como **um único processo**.
2. **Níveis seguintes:** cada processo é aberto em outros.
3. **Primitivas funcionais:** processos que não se dividem mais. São descritos em uma **miniespecificação**.

> [!PEGADINHA]
> Dois depósitos não trocam dados direto: sempre há um **processo** no meio. O mesmo vale para entidade externa e depósito.

## 3. Formas de especificar

**O que é:** os jeitos de descrever o comportamento, do mais livre ao mais rigoroso.

| Forma | Boa para |
|---|---|
| **Linguagem natural** | Todos entendem, mas pode ser ambígua |
| **Português estruturado** | Passos com se, senão e repita |
| **Tabela de decisão** | Muitas **combinações** de condições |
| **Árvore de decisão** | Poucas condições, em sequência |
| **Modelos gráficos** (UML, BPMN, DFD) | Visão geral |
| **Especificação formal** | Sistemas críticos, com base matemática |

> [!EXEMPLO]
> "Se tem renda alta **e** nome limpo, aprova; se só uma das duas, analisa; se nenhuma, nega." Com mais condições, a **tabela de decisão** evita esquecer um caso.

## 4. Modelos de processo de software

**O que é:** a forma de organizar as fases do desenvolvimento.

| Modelo | Ideia | Reconheça por |
|---|---|---|
| **Cascata** | Uma fase **depois** da outra | Requisitos estáveis |
| **Modelo V** | Cada fase tem um **teste** par | Verificação e validação |
| **Incremental** | Entrega em **partes** | Cada parte soma funções |
| **Evolucionário** | Versões que **amadurecem** | Protótipo |
| **Espiral** | Voltas com análise de **riscos** | "Risco" no enunciado |
| **RUP** | Iterativo, guiado por **casos de uso** | Quatro fases |

As fases do **RUP**: **Concepção**, **Elaboração**, **Construção** e **Transição**.

> [!DECORE]
> Espiral (Boehm) = **risco**. RUP = quatro fases, **C-E-C-T**. A arquitetura se firma na **Elaboração**.

> [!PEGADINHA]
> Fase não é disciplina. No RUP, requisitos, projeto e testes acontecem em **todas** as fases, com intensidades diferentes.

# Questões

### FCC 2021 | TJ-SC, Analista de Sistemas, questão 50

Um Diagrama de Fluxo de Dados − DFD que inicia pelo diagrama de contexto e conclui no nível de primitivas funcionais ou processos primitivos utiliza a abordagem

(A) *bottom-up*.
(B) de processo unificado.
(C) *top-down*.
(D) de análise essencial.
(E) por objeto.
Gabarito: C
Comentário: do geral (contexto) para o detalhe (primitivas) é de cima para baixo: *top-down*.

### FCC 2019 | TJ-MA, Analista Judiciário, Analista de Sistemas – Desenvolvimento, questão 37

A automação de processos de negócio visa à implantação de processos em uma organização, como um Tribunal de Justiça, por meio de atividades como: uso de tecnologias específicas, integração de dados e sistemas, controle de fluxo do trabalho, distribuição das tarefas, monitoramento em tempo real. Para que a automação de processos de negócio atinja os melhores resultados, são usadas soluções tecnológicas como as que reúnem um conjunto de ferramentas que une TI e ambiente de operação. Esta solução proporciona um nível de automação por meio da criação e execução de aplicações que combinam a lógica mostrada nos modelos de negócio com regras e dados conectados com as atividades, oferecendo um gerenciamento avançado de fluxo de trabalho e controle na orquestração de qualquer processo. Esta solução é conhecida como

(A) BRMS (*Business Rules Management System*).
(B) EA (*Enterprise Architecture*), como TOGAF.
(C) BAM (*Business Activity Mapping*).
(D) ACMS (*Adaptive Case Management Suite*).
(E) BPMS (*Business Process Management System*).
Gabarito conferido: E
Comentário: criar, executar e controlar o fluxo de processos é o papel do BPMS. O BRMS (A) cuida só das **regras** de negócio.

### FCC 2014 | TJ-AP, Analista Judiciário, TI, Desenvolvimento de Sistemas, questão 52

Considere as afirmativas sobre Modelagem de Processos de Negócios.

I. É um conjunto de atividades envolvidas na criação de representações de um processo de negócio que podem ser executadas tanto para o mapeamento dos processos atuais, como para o mapeamento de propostas de melhoria.
II. Na notação BPMN os *gateways* representam algo que ocorre ou pode ocorrer durante o decorrer de um processo, afetam o fluxo do processo e usualmente têm uma causa ou um resultado. Os *gateways* são representados por triângulos.
III. É importante obter respostas para as seguintes questões: "por que é requerido tal resultado do trabalho?", "que tipo de efeito o resultado irá gerar no todo?" e "qual a qualidade que se imagina que seu resultado deve apresentar para ser útil ao processo?". As respostas geradas permitirão uma modelagem mais completa, útil e consistente com a realidade.

Está correto o que consta APENAS em

(A) I.
(B) I e II.
(C) I e III.
(D) II e III.
(E) III.
Gabarito conferido: C
Comentário: o item II descreve os **eventos**, e não os *gateways*. Além disso, o *gateway* é um losango. O item I fala justamente de AS-IS e TO-BE.

### Inédita

Em um projeto de alto custo, a equipe decidiu trabalhar em ciclos que, a cada volta, definem objetivos, **avaliam e reduzem os riscos**, desenvolvem e planejam a volta seguinte. O modelo adotado é o

(A) cascata.
(B) espiral.
(C) modelo V.
(D) incremental.
(E) RAD.
Gabarito: B
Comentário: análise de riscos a cada volta é a marca do modelo espiral, proposto por Boehm.

### Inédita

A concessão de um cartão depende da combinação de cinco condições independentes, e cada combinação leva a uma ação. Para especificar essa regra garantindo que nenhuma combinação seja esquecida, a técnica mais adequada é

(A) o diagrama de contexto.
(B) o diagrama de implantação.
(C) o dicionário de dados.
(D) a tabela de decisão.
(E) o diagrama de Gantt.
Gabarito: D
Comentário: com cinco condições de sim ou não, há 2⁵ = 32 combinações. A tabela mostra todas, cada uma com a sua ação.

### Inédita

No RUP, a fase em que se estabelece a arquitetura do sistema e se tratam os principais riscos técnicos, antes da maior parte da programação, é a

(A) Elaboração.
(B) Concepção.
(C) Construção.
(D) Transição.
(E) Implantação.
Gabarito: A
Comentário: a Elaboração firma a arquitetura. A Concepção define escopo e viabilidade. "Implantação" (E) é uma disciplina, não uma fase.
