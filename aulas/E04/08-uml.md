---
topico: 1c5a3a756738e9f5
menu: UML 2.5
titulo: UML 2.5: diagramas e notação
---
## O que focar

1. **Estrutural × comportamental:** classificar cada diagrama.
2. **Casos de uso:** `include` × `extend`.
3. **Classes:** visibilidade, agregação × composição e multiplicidade.

## 1. Os 14 diagramas

**O que é:** a UML é uma **linguagem visual** para modelar sistemas. A versão 2.5 tem 14 diagramas, em dois grupos.

| **Estruturais** (7): o que o sistema **é** | **Comportamentais** (7): o que o sistema **faz** |
|---|---|
| Classes | Casos de uso |
| Objetos | Atividades |
| Pacotes | Máquina de estados |
| Componentes | Sequência * |
| Implantação (*deployment*) | Comunicação * |
| Estrutura composta | Visão geral de interação * |
| Perfil | Tempo * |

Os marcados com * são os diagramas de **interação**, um subgrupo dos comportamentais.

> [!DECORE]
> Estruturais: **COCO PIPE** = **C**lasses, **O**bjetos, **CO**mponentes, **P**acotes, **I**mplantação, **P**erfil, **E**strutura composta.

> [!PEGADINHA]
> UML é linguagem, **não** é metodologia nem processo. Ela não diz em que ordem trabalhar.

## 2. Qual diagrama usar

**O que é:** a pergunta que cada diagrama responde. Questões descrevem a necessidade e pedem o nome.

| Necessidade | Diagrama |
|---|---|
| Mensagens entre objetos, em **ordem no tempo** | **Sequência** |
| Quem se comunica com quem, foco nas **ligações** | **Comunicação** |
| **Fluxo** de passos, decisões e paralelismo | **Atividades** |
| **Situações** pelas quais **um** objeto passa | **Máquina de estados** |
| O que cada **ator** faz no sistema | **Casos de uso** |
| Em que **servidor** roda cada artefato | **Implantação** |
| Partes **substituíveis** e suas interfaces | **Componentes** |
| **Estereótipos** próprios, adaptar a UML | **Perfil** |

> [!EXEMPLO]
> Proposta de crédito: "em análise → aprovada → contratada" é **máquina de estados**. "Cliente pede, sistema consulta o bureau, gerente aprova" é **atividades** ou **sequência**.

## 3. Casos de uso

**O que é:** mostra os **atores** (quem usa) e os **casos** (o que conseguem fazer).

| Relação | Quando ocorre | Seta aponta para |
|---|---|---|
| `<<include>>` | **Sempre** | O caso **incluído** |
| `<<extend>>` | **Às vezes**, sob condição | O caso **base** |
| **Generalização** | Um é tipo do outro | O mais **geral** |

> [!DECORE]
> Frase com "**caso** não exista", "**se** o cliente quiser", "opcionalmente" → **extend**. Frase com "sempre", "obrigatoriamente" → **include**.

> [!PEGADINHA]
> As setas apontam em sentidos contrários. No `include`, do base para o incluído. No `extend`, do **extensor** para o base.

## 4. Diagrama de classes

**O que é:** as classes com **atributos** e **operações**, e as ligações entre elas. A caixa tem três partes: nome, atributos e operações, nessa ordem.

| Símbolo | Visibilidade |
|---|---|
| `+` | Pública |
| `-` | Privada |
| `#` | Protegida |
| `~` | Pacote |

| Ligação | Desenho | Significado |
|---|---|---|
| **Associação** | Linha simples | Uma conhece a outra |
| **Agregação** | Losango **vazio** | Parte vive **sem** o todo |
| **Composição** | Losango **cheio** | Parte **morre** com o todo |
| **Generalização** | Linha cheia, triângulo vazio | Herança |
| **Realização** | Linha **tracejada**, triângulo vazio | Implementa interface |
| **Dependência** | Linha tracejada, seta aberta | Usa |

> [!DECORE]
> Losango **cheio** = ligação **forte**. O losango fica do lado do **todo**. E membro **sublinhado** é **estático**.

> [!EXEMPLO]
> `Pedido` e `ItemPedido`: apagou o pedido, some o item: **composição**. `Agência` e `Funcionário`: a agência fecha e o funcionário continua: **agregação**.

Na **multiplicidade**, `1` é exatamente um, `0..1` é opcional e `1..*` é um ou mais.

## 5. Sequência

**O que é:** objetos no topo, o tempo descendo pela **linha de vida** e mensagens na horizontal.

| Elemento | Desenho |
|---|---|
| Mensagem **síncrona** (espera resposta) | Seta de ponta **cheia** |
| Mensagem **assíncrona** (não espera) | Seta de ponta **aberta** |
| **Retorno** | Linha **tracejada** |

Os fragmentos: `alt` (se/senão), `opt` (se), `loop` (repetição), `par` (paralelo) e `ref` (referência a outra interação).

> [!PEGADINHA]
> `opt` tem **um** caminho, que pode não ocorrer. `alt` tem **alternativas** entre si.

# Questões

### FCC 2021 | TJ-SC, Analista de Sistemas, questão 52

Em uma situação hipotética, ao levantar os requisitos de um sistema de controle de estoque para o Tribunal de Justiça de Santa Catarina, um Analista de Sistema observa que, caso um produto não exista em estoque quando de sua verificação, deverá ser feita a compra do produto. Supondo-se que ele queira modelar os casos de uso Verificar Estoque e Comprar Produto, então o relacionamento entre esses dois casos será do tipo

(A) agregação.
(B) decomposição.
(C) inclusão.
(D) generalização.
(E) extensão.
Gabarito: E
Comentário: a compra só ocorre **se** faltar produto. Comportamento condicional é *extend*. Se a compra acontecesse em toda verificação, seria inclusão.

### FCC 2023 | TRT 15ª Região, Analista Judiciário, Tecnologia da Informação, questão 58

De acordo com a taxonomia dos diagramas de estrutura e de comportamento da UML 2.5, um Analista elaborou os diagramas *Deployment*, *Package*, *Use Case* e *Sequence*. As classes a que pertencem esses diagramas: estrutura = **E** ou comportamento = **C**, são, correta e respectivamente:

(A) E, C, C, C.
(B) E, E, C, C.
(C) E, C, E, C.
(D) C, E, C, C.
(E) C, C, E, E.
Gabarito: B
Comentário: implantação e pacotes mostram a estrutura. Casos de uso e sequência mostram comportamento.

### FCC 2025 | TRT 15ª Região, Analista Judiciário, Tecnologia da Informação, questão 60

Um sistema de gestão de processos judiciais está sendo desenvolvido para um Tribunal Regional do Trabalho e deve permitir o cadastro de processos, a definição de fluxos de trabalho, a gestão de documentos e a geração de relatórios estatísticos. A equipe de desenvolvimento está utilizando a UML 2.5 para modelar a interação entre os diversos objetos do sistema, como processos, documentos e usuários, enfatizando a troca de mensagens e a ordem temporal das ações. Para isso, o mais adequado é utilizar o diagrama de

(A) sequência.
(B) classe.
(C) máquina de estado.
(D) atividade.
(E) componente.
Gabarito: A
Comentário: "troca de mensagens" mais "ordem temporal" é a definição do diagrama de sequência.

### FCC 2017 | DPE-RS, Analista, Desenvolvimento de Sistemas, questão 37

Considere a classe abaixo, que compõe um diagrama UML 2.5, criada por um Analista para uma aplicação orientada a objetos da Defensoria Pública. No desenho original, o nome `criaPesquisa` aparece **sublinhado**.

| ServicoBusca |
|---|
| `- config: Configuracao` |
| `- pesquisa: MecanismoPesquisa` |
| `+ busca (query: Solicitacao): ResultadoBusca` |
| `- criaPesquisa(): MecanismoPesquisa` |

A classe `ServicoBusca`

(A) é apresentada em 3 compartimentos, sendo que o compartimento do meio apresenta a lista de operações e o compartimento inferior apresenta a lista de atributos.
(B) possui operações e atributos não estáticos, que podem ser estáticos em outros contextos.
(C) apresenta as operações e atributos agrupados por visibilidade. Em UML a visibilidade é mostrada somente por símbolos, uma vez que as palavras `private` e `public` são reservadas apenas para a codificação.
(D) possui a operação `criaPesquisa()`, que é estática.
(E) possui o atributo público `pesquisa` e a operação privada `busca()`.
Gabarito: D
Comentário: em UML, membro sublinhado é estático. A letra A inverte os compartimentos e a E inverte os símbolos: `-` é privado e `+` é público.

### FCC 2014 | TJ-AP, Analista Judiciário, TI, Desenvolvimento de Sistemas, questão 46

Um analista judiciário do Tribunal de Justiça do Amapá precisa utilizar um diagrama que permite adaptar o metamodelo UML para diversas plataformas como Java EE ou .NET ou para diferentes domínios como aplicações em tempo real e modelagem de processos de negócio. Este diagrama precisa permitir a definição de estereótipos customizados e restrições. Dentre os diagramas da UML 2.5, o que melhor atende estas necessidades é o Diagrama de

(A) Perfil.
(B) *Deployment*.
(C) Estruturas Compostas.
(D) Componentes.
(E) Colaboração.
Gabarito conferido: A
Comentário: estereótipo customizado é a marca do diagrama de **perfil**, que estende a própria UML.

### FGV 2021 | Banestes, Analista em TI, Desenvolvimento de Sistemas, questão 59

Gabriela está trabalhando na especificação de Casos de Uso para um novo sistema e constatou que o comportamento de um dos Casos de Uso requer a execução sistemática de procedimentos para controle e fluxo de dados, definidos por normas organizacionais da empresa que utilizará o sistema.

Com base na especificação da UML 2.5.1, para modelar o comportamento do Caso de Uso em questão, Gabriela deverá utilizar o diagrama de:

(A) sequência;
(B) atividades;
(C) temporização;
(D) causa e efeito;
(E) ocorrências.
Gabarito: B
Comentário: passos com **fluxo de controle e de dados** são o diagrama de atividades. Causa e efeito (D) nem é UML.

### Inédita

Em um diagrama de classes, a ligação entre `ContratoCredito` e `Parcela` tem um losango cheio junto a `ContratoCredito`. Isso indica que

(A) `Parcela` herda de `ContratoCredito`.
(B) `Parcela` pode existir sem nenhum contrato e ser compartilhada por vários.
(C) `Parcela` é parte de `ContratoCredito` e seu ciclo de vida depende dele.
(D) `ContratoCredito` implementa a interface `Parcela`.
(E) `ContratoCredito` é parte de `Parcela`.
Gabarito: C
Comentário: losango cheio é composição e fica do lado do **todo**. Com losango vazio, seria agregação, e a parte poderia existir sozinha (B).

### Inédita

Para documentar as situações pelas quais passa uma proposta de financiamento (em análise, pendente, aprovada, cancelada) e os eventos que provocam cada mudança, o diagrama da UML mais adequado é o de

(A) implantação.
(B) componentes.
(C) objetos.
(D) máquina de estados.
(E) pacotes.
Gabarito: D
Comentário: situações de **um** objeto e os eventos que as mudam: máquina de estados. Todas as outras alternativas são diagramas estruturais.
