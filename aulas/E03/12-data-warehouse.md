---
topico: db60db84fcdbc58e
menu: Data Warehouse e OLAP
titulo: Data Warehouse, Data Mart, OLAP e Data Lake
---
## O que focar

1. **As quatro características do DW**, segundo Inmon.
2. **Inmon × Kimball:** de cima para baixo ou de baixo para cima.
3. **Operações OLAP:** *roll-up*, *drill-down*, *slice*, *dice* e *pivot*.

## 1. O que é um Data Warehouse

**O que é:** um banco de dados separado, que junta o histórico de vários sistemas para **apoiar decisões**.

| Característica | Significa |
|---|---|
| **Orientado a assunto** | Organizado por tema (cliente, crédito), não por sistema |
| **Integrado** | Padroniza dados de várias fontes: "M/F" e "1/2" viram um só |
| **Não volátil** | Carrega e consulta. Não se altera no dia a dia |
| **Variante no tempo** | Guarda o **histórico**, com data |

| | **OLTP** | **OLAP** |
|---|---|---|
| Serve para | Operar | Analisar |
| Exemplo | Registrar um Pix | Ver a evolução do Pix em 5 anos |
| Dados | Atuais e detalhados | Históricos e resumidos |
| Modelo | Normalizado | Dimensional |

O caminho até o DW é o **ETL**: extrair, transformar e carregar.

## 2. Inmon × Kimball

**O que é:** as duas escolas de construção de um DW.

| | **Inmon** | **Kimball** |
|---|---|---|
| Caminho | **De cima para baixo** (*top-down*) | **De baixo para cima** (*bottom-up*) |
| Começa pelo | DW corporativo inteiro | **Data Marts**, um por processo |
| Modelo central | Normalizado (3FN) | **Dimensional** (estrela) |
| Resultado inicial | Mais demorado | Mais rápido |

**Data Mart** é um recorte do DW para uma área, como Marketing ou Crédito.

> [!DECORE]
> **I**nmon: o **i**nteiro primeiro. **K**imball junta os Data Marts por **dimensões conformadas**.

## 3. Operações OLAP

**O que é:** as formas de navegar no cubo de dados.

| Operação | Faz | Exemplo |
|---|---|---|
| **Roll-up** | **Resume**, sobe de nível | De mês para ano |
| **Drill-down** | **Detalha**, desce de nível | De ano para mês |
| **Slice** | Fixa **uma** dimensão | Só 2026 |
| **Dice** | Recorta **duas ou mais** | 2026, no ES, crédito |
| **Pivot** | **Gira** a visão | Troca linhas por colunas |

| Tipo | Guarda os dados em |
|---|---|
| **MOLAP** | Cubo **multidimensional** |
| **ROLAP** | Banco **relacional** |
| **HOLAP** | Híbrido |

> [!PEGADINHA]
> Mais detalhe é granularidade **menor** (mais fina). *Drill-down* aumenta o detalhe e **diminui** o grão.

## 4. Data Lake

**O que é:** um repositório de dados **brutos**, de qualquer formato.

| | **Data Warehouse** | **Data Lake** |
|---|---|---|
| Dados | Tratados e estruturados | Brutos, de todo tipo |
| Esquema | Definido **antes** de gravar (*schema-on-write*) | Definido **ao ler** (*schema-on-read*) |
| Processo | ETL | Em geral, **ELT** |
| Quem usa | Área de negócio | Cientistas e engenheiros de dados |

> [!ATENCAO]
> Data Lake sem organização nem catálogo vira **pântano de dados** (*data swamp*).

# Questões

### Inédita

Ao carregar dados de três sistemas em um Data Warehouse, a equipe converteu os valores "M/F", "1/2" e "masc/fem" para um único padrão. A característica do DW atendida por essa ação é ser

(A) não volátil.
(B) variante no tempo.
(C) integrado.
(D) orientado a assunto.
(E) normalizado.
Gabarito: C
Comentário: padronizar dados de origens diferentes é integração. Orientado a assunto seria organizar por temas; não volátil, não alterar o que foi carregado.

### Inédita

Um gerente analisa o total de crédito concedido por **ano** e quer ver o mesmo dado aberto por **trimestre** e, depois, por **mês**. Essa operação OLAP é denominada

(A) *roll-up*.
(B) *slice*.
(C) *pivot*.
(D) *drill-down*.
(E) *dice*.
Gabarito: D
Comentário: descer do resumo para o detalhe é *drill-down*. O caminho contrário, de mês para ano, é *roll-up*.

### Inédita

Sobre as abordagens de construção de Data Warehouse, é correto afirmar que

(A) Inmon propõe começar pelos Data Marts e depois formar o DW.
(B) Kimball propõe Data Marts em modelo dimensional, integrados por dimensões conformadas.
(C) Kimball propõe um DW corporativo na terceira forma normal antes dos Data Marts.
(D) Inmon rejeita a integração de dados de sistemas diferentes.
(E) as duas abordagens dispensam o processo de ETL.
Gabarito: B
Comentário: Kimball vai de baixo para cima, com Data Marts em estrela. As letras A e C trocam os autores: quem começa pelo DW corporativo normalizado é Inmon.

### Inédita

Um banco quer guardar áudios de atendimento, registros de acesso e arquivos JSON no formato original, para definir a estrutura apenas quando forem analisados. A solução e a abordagem adequadas são, respectivamente,

(A) Data Lake e *schema-on-read*.
(B) Data Warehouse e *schema-on-write*.
(C) Data Mart e *schema-on-read*.
(D) Data Lake e *schema-on-write*.
(E) Data Warehouse e *schema-on-read*.
Gabarito: A
Comentário: dado bruto de qualquer formato é Data Lake. A estrutura aplicada só na hora de ler é *schema-on-read*.

### Inédita

Em um cubo com as dimensões Tempo, Agência e Produto, um analista selecionou apenas os dados de **2026**, das agências do **Espírito Santo**, para o produto **crédito imobiliário**. Essa operação é

(A) *slice*, pois fixa um valor em uma única dimensão.
(B) *pivot*, pois troca as linhas pelas colunas.
(C) *roll-up*, pois resume os dados em um nível acima.
(D) *drill-down*, pois aumenta o nível de detalhe.
(E) *dice*, pois recorta o cubo em mais de uma dimensão.
Gabarito: E
Comentário: o filtro atinge três dimensões ao mesmo tempo, formando um subcubo: *dice*. Se fosse só 2026, seria *slice*.
