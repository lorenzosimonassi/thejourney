---
topico: becd369e38f75e62
menu: Normalização
titulo: Normalização (1FN, 2FN, 3FN e BCNF)
---
## O que focar

1. **Olhar uma tabela e dizer qual forma normal ela fere.**
2. **Parcial × transitiva:** a FCC troca uma pela outra.
3. **Dependência funcional:** ler `A → B` corretamente.

## 1. Dependência funcional

**O que é:** `A → B` quer dizer que, sabendo o valor de A, existe **um só** valor possível para B. A é o **determinante**.

> [!EXEMPLO]
> `CPF → Nome` vale: um CPF tem um só nome. `Nome → CPF` **não** vale: há homônimos.

| Tipo | Significado |
|---|---|
| **Total** | Depende da chave inteira |
| **Parcial** | Depende só de **parte** de uma chave composta |
| **Transitiva** | Depende de um atributo que **não é chave** |

## 2. As formas normais

**O que é:** regras em sequência para evitar repetição e contradição. Cada forma exige a anterior.

| Forma | Pergunta a fazer | Elimina |
|---|---|---|
| **1FN** | Cada campo tem um só valor? | Listas e grupos repetidos |
| **2FN** | Cada campo depende da chave **inteira**? | Dependência **parcial** |
| **3FN** | Algum campo depende de outro que não é chave? | Dependência **transitiva** |
| **BCNF** | Todo determinante é chave candidata? | Casos que escapam da 3FN |

> [!DECORE]
> "A chave (1FN), a chave **inteira** (2FN) e **nada além** da chave (3FN)."

> [!PEGADINHA]
> Só há dependência parcial com chave **composta**. Tabela na 1FN com chave simples **já está na 2FN**.

## 3. Normalizando na prática

**O que é:** dividir a tabela até cada informação morar em um só lugar.

Ponto de partida, com chave `pedido + produto`:

`Item(pedido, produto, nome_produto, qtd, id_cliente, cidade_cliente)`

| Problema | Forma ferida | Solução |
|---|---|---|
| `nome_produto` depende só de `produto` | 2FN | Tabela **Produto** |
| `id_cliente` depende só de `pedido` | 2FN | Tabela **Pedido** |
| `cidade_cliente` depende de `id_cliente` | 3FN, já em Pedido | Tabela **Cliente** |

> [!ATENCAO]
> Campo **calculado** a partir de outros, como total = preço × quantidade, também fere a **3FN**: ele depende de campos que não são chave.

## 4. Anomalias

**O que é:** os defeitos que aparecem em uma tabela mal normalizada.

- **Inclusão:** não dá para cadastrar um produto sem ter um pedido.
- **Alteração:** mudar um nome exige alterar várias linhas.
- **Exclusão:** apagar o último pedido apaga também o cliente.

> [!PEGADINHA]
> **Desnormalizar** é repetir dados **de propósito** para ler mais rápido. É comum em Data Warehouse, não é sempre um erro.

# Questões

### FCC 2017 | TRF 5ª Região, Analista Judiciário, Informática/Desenvolvimento, questão 44

Considere que a tabela abaixo para controle de funcionários, possui o campo `registro` como chave primária e que o campo `salario_liquido` é resultante da subtração do `desconto` sobre o `salario_bruto`.

| registro | salario_bruto | desconto | salario_liquido |
|---|---|---|---|
| 15 | 12456,43 | 400,01 | 12056,42 |
| 17 | 6453,45 | 345,23 | 6108,22 |
| 16 | 1289,67 | 101,2 | 1188,47 |

Esta tabela

(A) está na segunda forma normal (2FN) porque possui chave primária simples da qual dependem todos os demais atributos.
(B) possui uma anomalia de inclusão, já que não será possível cadastrar um valor do campo `salario_liquido`.
(C) atende corretamente a todas as principais formas normais (1FN, 2FN e 3FN).
(D) não está na terceira forma normal (3FN) porque possui um campo calculado.
(E) não está na primeira forma normal (1FN), pois `salario_liquido` não é dependente da chave primária.
Gabarito: D
Comentário: o salário líquido depende do bruto e do desconto, que não são chave. Isso é dependência transitiva. A letra A engana: a tabela está mesmo na 2FN, mas a banca quis a falha na 3FN, porque nem todo atributo depende só da chave.

### FGV 2021 | Banestes, Analista em TI, Desenvolvimento de Sistemas, questão 41

Considere um banco de dados que contém uma tabela com os atributos CPF, Nome, RG e Endereço, com milhões de registros. Sabe-se que cada pessoa tem seus próprios CPF e RG e um único nome, embora possa haver homônimos. Sendo assim, a dependência funcional que NÃO existe entre os atributos dessa tabela é:

(A) CPF → Nome
(B) CPF → RG
(C) Endereço → CPF
(D) RG → Endereço
(E) RG → Nome
Gabarito: C
Comentário: várias pessoas podem morar no mesmo endereço, então ele não determina um CPF. CPF e RG são únicos por pessoa e determinam todo o resto.

### FCC 2014 | TJ-AP, Analista Judiciário, TI, Desenvolvimento de Sistemas, questão 60

Uma Forma Normal (FN) é uma regra que deve ser obedecida por uma tabela para ser considerada bem projetada. As descrições a seguir são de tabelas em Formas Normais.

I. A tabela não contém dependências transitivas, ou seja, as colunas que não sejam chave primária não dependem funcionalmente de outras colunas ou combinação de colunas que não sejam chave primária.

II. A tabela não contém dependências parciais, ou seja, cada coluna não chave depende da chave primária completa e não apenas de parte dela.

Os itens I e II descrevem, respectivamente, regras referentes à

(A) 4FN e 2FN.
(B) 2FN e 3FN.
(C) 3FN e 2FN.
(D) 1FN e 3FN.
(E) 3FN e 4FN.
Gabarito conferido: C
Comentário: transitiva é com a 3FN; parcial é com a 2FN. A letra B traz a mesma dupla com a ordem trocada, a armadilha clássica.

### FCC 2019 | TJ-MA, Analista Judiciário, Analista de Sistemas – Desenvolvimento, questão 58

Uma entidade de ligação possui uma chave primária composta pelos atributos que são chaves primárias nas entidades ligadas a ela. A verificação para saber se os atributos não chave são dependentes total ou parcialmente da chave primária composta, com objetivo de eliminar as dependências funcionais parciais, é feita na

(A) 5FN
(B) 4FN
(C) 3FN
(D) 1FN
(E) 2FN
Gabarito conferido: E
Comentário: chave composta e dependência parcial são as palavras que denunciam a 2FN.

### Inédita

A tabela `Agencia(id_agencia, nome, cep, cidade)` tem `id_agencia` como chave primária, e o CEP determina a cidade. Sobre essa tabela, é correto afirmar que ela

(A) fere a 2FN, pois a cidade depende de parte da chave.
(B) está na 2FN, mas fere a 3FN, pois a cidade depende do CEP.
(C) fere a 1FN, pois o CEP é um atributo composto.
(D) está na 3FN, pois a chave primária é simples.
(E) está na BCNF, pois o CEP é um determinante.
Gabarito: B
Comentário: com chave simples não há dependência parcial, então a 2FN está garantida. Mas `id_agencia → cep → cidade` é transitiva e fere a 3FN.

### Inédita

Uma tabela de clientes guarda, no campo `telefones`, o valor `27 99999-0001; 27 3333-0002`. A medida que leva essa tabela à **primeira** forma normal é

(A) incluir o campo telefones na chave primária.
(B) trocar o tipo do campo para texto sem limite.
(C) criar um índice único sobre o campo telefones.
(D) separar o nome do cliente em nome e sobrenome.
(E) criar uma tabela de telefones, com uma linha para cada número.
Gabarito: E
Comentário: a 1FN exige um só valor por campo. A lista de telefones vira uma tabela própria, ligada ao cliente por chave estrangeira.
