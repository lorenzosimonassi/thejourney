---
topico: bd6e904b221144e7
menu: Scrum, Kanban e XP
titulo: Métodos ágeis: Scrum, Kanban e XP
---
## O que focar

1. **Scrum:** quem faz o quê, duração dos eventos e o compromisso de cada artefato.
2. **XP:** reconhecer a prática pela descrição.
3. **Kanban:** limite de WIP e a diferença entre *lead time* e *cycle time*.

## 1. A ideia ágil

**O que é:** desenvolver em **ciclos curtos**, com entregas frequentes e espaço para mudar de rumo. O **Manifesto Ágil** (2001) resume em quatro valores.

| Valoriza mais | Do que |
|---|---|
| **Indivíduos e interações** | Processos e ferramentas |
| **Software funcionando** | Documentação abrangente |
| **Colaboração com o cliente** | Negociação de contratos |
| **Responder a mudanças** | Seguir um plano |

> [!PEGADINHA]
> O manifesto **não elimina** documentação nem plano. Ele diz que os itens da direita têm valor, mas os da esquerda têm **mais**.

## 2. Scrum: pilares e time

**O que é:** um *framework* leve para resolver problemas complexos em ciclos chamados **Sprints**. A referência é o Scrum Guide 2020.

- **Pilares:** transparência, inspeção e adaptação.
- **Valores:** compromisso, foco, abertura, respeito e coragem.

| Responsabilidade | O que faz |
|---|---|
| **Product Owner** | Maximiza o **valor** e gerencia o Product Backlog. É **uma pessoa**, não um comitê |
| **Scrum Master** | Responde pela **eficácia** do time, ensina Scrum e ajuda a remover impedimentos |
| **Developers** | Criam o plano da Sprint e o **incremento** |

O Scrum Team tem, em geral, **10 pessoas ou menos**, sem subtimes nem hierarquia. Ele é **autogerenciável** e multifuncional.

> [!PEGADINHA]
> O Scrum Master **não distribui tarefas** nem manda no time. Quem decide como fazer são os Developers.

> [!ATENCAO]
> Questões antigas falam em "Time de Desenvolvimento" e "papéis". O guia de 2020 fala em **Developers** e **responsabilidades**.

## 3. Scrum: eventos

**O que é:** os momentos fixos de planejar, inspecionar e adaptar. Os limites valem para Sprint de **um mês**; nas menores, costumam ser mais curtos.

| Evento | Para quê | Limite |
|---|---|---|
| **Sprint** | Contém todos os outros | 1 mês ou menos |
| **Planning** | Por que, o que e como | 8 horas |
| **Daily** | Inspecionar o progresso rumo à meta | 15 minutos |
| **Review** | Inspecionar o **resultado** com os *stakeholders* | 4 horas |
| **Retrospective** | Melhorar a **forma de trabalhar** | 3 horas |

> [!DECORE]
> **8, 4, 3 e 15:** Planning, Review, Retrospective (horas) e Daily (minutos).

> [!PEGADINHA]
> Só o **Product Owner** pode cancelar a Sprint, e isso acontece se a meta ficar obsoleta.

## 4. Scrum: artefatos

**O que é:** o que torna o trabalho visível. Cada artefato tem um **compromisso**.

| Artefato | Compromisso |
|---|---|
| **Product Backlog** | **Product Goal** (Meta do Produto) |
| **Sprint Backlog** | **Sprint Goal** (Meta da Sprint) |
| **Incremento** | **Definition of Done** (Definição de Pronto) |

> [!EXEMPLO]
> A tela do Pix está programada, mas sem teste, e a Definição de Pronto exige teste. Ela **não** faz parte do incremento e volta ao Product Backlog.

## 5. Kanban

**O que é:** um método de gestão do **fluxo** de trabalho. As tarefas ficam visíveis em um quadro e são **puxadas** quando há capacidade.

| Medida | Significa |
|---|---|
| **WIP** | Trabalho em andamento. Tem **limite** |
| **Lead time** | Do **pedido** à entrega |
| **Cycle time** | Do **início do trabalho** à conclusão |
| **Throughput** | Itens concluídos por período |

| | **Scrum** | **Kanban** |
|---|---|---|
| Ritmo | Sprints de tamanho fixo | Fluxo contínuo |
| Papéis | Definidos | Nenhum obrigatório |
| Mudança | Não pode ameaçar a meta da Sprint | A qualquer momento, com capacidade livre |

> [!PEGADINHA]
> O *lead time* é o **maior**: ele inclui a espera na fila, que o *cycle time* não conta.

## 6. XP e similares

**O que é:** o *Extreme Programming* é o método ágil focado em **práticas de engenharia**.

| Prática do XP | Reconheça por |
|---|---|
| **Planning Game** | Equipe estima, **cliente prioriza** as histórias |
| **Programação em par** | Duas pessoas, um computador |
| **TDD** | Teste antes do código |
| **Integração contínua** | Integrar e testar várias vezes ao dia |
| **Refatoração** | Melhorar o código sem mudar o que ele faz |
| **Propriedade coletiva** | Qualquer um altera qualquer parte |
| **Metáfora** | Vocabulário comum com o cliente |
| **Cliente presente** | Cliente junto da equipe |

Valores do XP: comunicação, simplicidade, *feedback*, coragem e respeito.

Outros nomes que aparecem:
- **FDD:** desenvolvimento guiado por **funcionalidades**.
- **Lean:** eliminar **desperdício**.
- **Crystal:** família de métodos ajustada ao tamanho e à criticidade do projeto.

> [!DECORE]
> **Scrum** organiza a gestão. **XP** cuida da engenharia. **Kanban** cuida do fluxo. Podem ser usados juntos.

# Questões

### FCC 2017 | DPE-RS, Analista, Desenvolvimento de Sistemas, questão 36

Considere que uma Analista está participando de um projeto sendo desenvolvido na Defensoria Pública com base nas práticas SCRUM. Ela faz parte do Time de Desenvolvimento, que foi estruturado e autorizado pela Defensoria para organizar e gerenciar seu próprio trabalho. Como parte integrante do Time de Desenvolvimento, uma situação envolvendo a Analista, que respeita as regras do SCRUM, é apresentada em:

(A) O Scrum Master dá instruções sobre como o Time de Desenvolvimento deve agir para transformar o Backlog do Produto em incrementos de funcionalidades potencialmente utilizáveis.
(B) A Analista, junto com todo o Time de Desenvolvimento, participa da Reunião Diária para inspecionar o progresso em direção ao objetivo da Sprint e verificar se o progresso tende a completar o trabalho do Backlog da Sprint.
(C) Como já havia 3 integrantes do Time de Desenvolvimento que tinham a função de Desenvolvedores, a Analista assume a função de Gerente do Projeto, devido à sua vasta experiência profissional.
(D) A Analista é designada pelo Product Owner a ser a representante do Time de Desenvolvimento para participar da Reunião de Planejamento da Sprint e reportar ao Time, posteriormente, os detalhes do Plano da Sprint.
(E) A Analista é convidada pelo Scrum Master a integrar o subtime dedicado aos direitos de acessibilidade de pessoas com deficiência, para analisar os impactos de criação de interfaces especiais no projeto.
Gabarito: B
Comentário: a Daily é de todo o time e olha para a meta da Sprint. Não há gerente de projeto (C) nem subtimes (E), e ninguém diz ao time como trabalhar (A).

### FCC 2017 | TRF 5ª Região, Analista Judiciário, Informática/Desenvolvimento, questão 53

Um Analista Judiciário está trabalhando no primeiro projeto utilizando a metodologia Scrum de um Tribunal. Ao assumir o papel de Scrum Master, dentre as suas funções está

(A) expressar claramente os itens do Backlog do Produto e ordenar os itens do Backlog do Produto para alcançar melhor as metas e missões do projeto do Tribunal.
(B) atribuir títulos e cargos para os integrantes do Time de Desenvolvimento, como Desenvolvedor, Testador, Gerente etc.
(C) garantir que o Backlog do Produto seja visível, transparente e claro para todos e mostrar em que o Time Scrum vai trabalhar a seguir.
(D) garantir que o Time de Desenvolvimento entenda os itens do Backlog do Produto no nível necessário.
(E) treinar o Time de Desenvolvimento no ambiente organizacional no qual o Scrum não é totalmente adotado e compreendido, planejando implementações Scrum dentro do Tribunal.
Gabarito: E
Comentário: ensinar Scrum e apoiar a adoção é do Scrum Master. As letras A, C e D tratam do Product Backlog, que é do **Product Owner**.

### FCC 2014 | TJ-AP, Analista Judiciário, TI, Desenvolvimento de Sistemas, questão 48

O Scrum é um *framework* ágil para suportar o desenvolvimento e manutenção de produtos complexos. Nesta abordagem,

(A) a Equipe de Desenvolvimento é composta pelo Product Owner, o Time Scrum e o Scrum Master. A Equipe é autoorganizável e escolhe qual a melhor forma para completar seu trabalho.
(B) o Scrum Master é o responsável por maximizar o valor do produto e do trabalho do Time Scrum. É a única pessoa responsável por gerenciar o Backlog do Produto.
(C) o tamanho ideal do Time Scrum, responsável pela codificação dos testes, é de 3 componentes. Se houver mais de 5 integrantes é exigida muita coordenação e não vai funcionar.
(D) o trabalho a ser realizado na Sprint é planejado na reunião de planejamento da Sprint, que é um *time-box* de 8 horas para uma Sprint de 1 mês de duração. Para Sprints menores, este evento deve ser proporcionalmente menor.
(E) a Revisão da Sprint é uma oportunidade para o Time Scrum inspecionar a si próprio e criar um plano para melhorias a serem aplicadas na próxima Sprint. Esta é uma reunião *time-boxed* de 5 horas para uma Sprint de 2 meses.
Gabarito conferido: D
Comentário: Planning dura até 8 horas. A letra B descreve o Product Owner, e a E descreve a **Retrospectiva**. Sprint de 2 meses não existe.

### FCC 2017 | DPE-RS, Analista, Desenvolvimento de Sistemas, questão 39

Considere que um Analista esteja participando de um projeto que utiliza as melhores práticas da Extreme Programming − XP. No início de uma iteração a equipe de desenvolvimento, da qual o Analista fazia parte, convidou o cliente a escrever as funcionalidades que desejava no sistema em pequenos cartões chamados *user stories*. Depois disso, a equipe de desenvolvimento estimou o tempo e o custo de cada funcionalidade para o cliente. O cliente foi informado do tempo e custo, e foi solicitado a decidir a prioridade em que cada *user story* deveria ser desenvolvida.

Esta prática XP é conhecida como

(A) *Releases* e é utilizada para que o cliente possa utilizar o sistema, possibilitando à equipe de desenvolvimento saber se há defeitos ou não no código.
(B) *Releases* e visa reorganizar o código fonte para melhorar sua qualidade interna, facilitar seu entendimento pelo cliente e diminuir o tempo gasto com manutenção.
(C) Metáforas e permite que o cliente transmita ideias complexas de forma simples e clara, usando um vocabulário comum.
(D) *Planning Game* e permite que o Analista e outro desenvolvedor escolham uma *user story* e codifiquem juntos aquela funcionalidade.
(E) *Planning Game* e busca assegurar que a equipe esteja sempre trabalhando no que é mais importante e gere mais valor para o cliente.
Gabarito: E
Comentário: a equipe estima e o cliente prioriza: *Planning Game*. A letra D acerta o nome, mas descreve programação em par.

### FCC 2021 | TJ-SC, Analista de Sistemas, questão 36

Um Analista de Sistemas atua no desenvolvimento de software utilizando diferentes processos e metodologias cujas características são:

I. A fase de transição se concentra nas atividades necessárias para colocar o software nas mãos dos usuários. Tipicamente, essa fase inclui várias iterações, incluindo versões beta, versões de disponibilidade geral, além de correções de erros e lançamentos de aprimoramento. Um esforço considerável é gasto em atividades ligadas ao usuário: documentação de sistema, treinamento e suporte no uso inicial do produto. Neste ponto, no entanto, o *feedback* do usuário deve limitar-se principalmente a problemas de ajuste, configuração, instalação e usabilidade do produto.
II. Aspectos significativos do processo devem estar visíveis aos responsáveis pelos resultados. A transparência requer que estes aspectos tenham uma definição padrão comum para que os observadores compartilhem um mesmo entendimento do que está sendo visto. Por exemplo: uma linguagem comum referindo-se ao processo deve ser compartilhada por todos os participantes; e aqueles que realizam o trabalho e aqueles que inspecionam o incremento resultado do trabalho devem compartilhar uma definição comum de Pronto.
III. A implementação inicial do software apoia duas atividades do processo de engenharia de requisitos: a) levantamento de requisitos, pois os usuários podem realizar experiências para ver como o sistema apoia seu trabalho, podendo ter novas ideias para os requisitos, identificar pontos positivos e negativos do software e até propor novos requisitos de sistema; b) validação de requisitos, pois a implementação pode revelar erros e omissões nos requisitos propostos, levando os usuários a crerem que sua visão inicial era incorreta e incompleta e dando a eles oportunidade de fazerem ajustes na especificação de sistema para refletir sua compreensão alterada dos requisitos.
IV. O cliente está sempre participando do desenvolvimento do sistema; testes de unidade e de aceitação fornecem *feedback* sobre o sistema; oportunidades e problemas são identificados o mais rápido possível; os códigos são integrados e testados constantemente, para o caso de algum problema ser detectado, poder ser corrigido imediatamente.

As características I, II, III e IV são, respectivamente,

(A) RUP; Scrum; Prototipação; XP.
(B) RUP; RUP; XP; XP.
(C) XP; RUP; Scrum; XP.
(D) XP; UML; XP; UML.
(E) XP; Prototipação; UML; RUP.
Gabarito: A
Comentário: "fase de transição" é do **RUP** (Concepção, Elaboração, Construção e Transição). "Transparência" e "definição de Pronto" são do Scrum. Cliente presente e integração constante são do XP.

### FCC 2019 | TJ-MA, Analista Judiciário, Analista de Sistemas – Desenvolvimento, questão 32

Um Analista Judiciário, no papel de Scrum Master, esclarece que

(A) o gerenciamento do Product Backlog não fica unicamente na responsabilidade do Product Owner, mas deve ser compartilhado com o *Product Backlog Committee*.
(B) o Product Owner é uma pessoa ou um comitê. Quando o Product Owner é representado por um comitê, aqueles que quiserem uma alteração nas prioridades dos itens do Product Backlog devem endereçá-la ao *Committee's Coordinator*.
(C) somente integrantes do *Development Team* criam incrementos e um incremento "Pronto" é requerido na Revisão da Sprint.
(D) o Scrum recomenda que haja apenas quatro subtimes no *Development Team* relativos aos domínios de conhecimento: teste, arquitetura, operação e análise de negócios.
(E) o *Scrum Team* consiste de profissionais que realizam o trabalho de entregar um incremento potencialmente liberável do produto "Pronto" no início de cada Sprint.
Gabarito conferido: C
Comentário: é texto do guia de 2017, vigente na prova. O PO é uma pessoa só (A e B), não há subtimes (D) e o incremento fica pronto **até o fim** da Sprint (E).

### FGV 2021 | Banestes, Analista em TI, Desenvolvimento de Sistemas, questão 52

Observe o quadro comparativo a seguir, publicado em sites ligados ao estudo e à investigação de diferentes estratégias/metodologias para implementar um sistema ágil de desenvolvimento ou gestão de projetos.

| Aspectos | X | Y |
|---|---|---|
| Ritmo | *Sprints* | Fluxo contínuo |
| Funções | Funções bem definidas | Sem funções necessárias |
| Entregas | Final de cada *sprint* | Entrega contínua |
| Mudanças | Evitar durante *sprint* | A qualquer momento |

É correto identificar que X e Y representam, respectivamente:

(A) Crystal e Scrum;
(B) Extreme Programming e Crystal;
(C) Kanban e Lean;
(D) Lean e Extreme Programming;
(E) Scrum e Kanban.
Gabarito: E
Comentário: *sprint* e papéis definidos indicam Scrum. Fluxo contínuo e sem papéis obrigatórios, Kanban. Esta questão é de uma prova anterior do próprio Banestes.

### Inédita

Segundo o Scrum Guide 2020, os compromissos dos artefatos Product Backlog, Sprint Backlog e Incremento são, respectivamente,

(A) Sprint Goal, Product Goal e Definition of Done.
(B) Product Goal, Sprint Goal e Definition of Done.
(C) Definition of Ready, Sprint Goal e Product Goal.
(D) Product Goal, Definition of Done e Sprint Goal.
(E) Roadmap, Sprint Goal e Definition of Ready.
Gabarito: B
Comentário: produto com produto, sprint com sprint e incremento com Pronto. *Definition of Ready* não faz parte do Scrum Guide.

### Inédita

Em uma equipe que usa Kanban, uma demanda foi solicitada no dia 1º, começou a ser trabalhada no dia 11 e foi entregue no dia 15. Considerando apenas a diferença entre as datas, o *lead time* e o *cycle time* foram, respectivamente, de

(A) 4 e 14 dias.
(B) 10 e 4 dias.
(C) 14 e 10 dias.
(D) 14 e 4 dias.
(E) 10 e 14 dias.
Gabarito: D
Comentário: *lead time* vai do pedido à entrega: 15 − 1 = 14. *Cycle time* começa quando o trabalho começa: 15 − 11 = 4.
