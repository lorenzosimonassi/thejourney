---
topico: a360e454baa88655
menu: Colunas largas
titulo: Bancos de colunas largas (Cassandra e HBase)
---
## O que focar

1. **Para que serve:** volume enorme de **escrita**.
2. **Cassandra × HBase:** sem mestre ou com mestre; AP ou CP.
3. **Chave de partição × chave de clusterização.**

## 1. O modelo

**O que é:** os dados ficam em linhas com chave, e cada linha pode ter **colunas diferentes**, reunidas em **famílias de colunas**.

> [!EXEMPLO]
> A linha `cliente:1` tem `nome` e `email`. A linha `cliente:2` tem só `nome`, e a `cliente:3` tem `nome` e 500 colunas de acessos. Coluna ausente não ocupa espaço.

| Bom para | Ruim para |
|---|---|
| Logs, sensores, histórico de eventos | `JOIN` entre tabelas |
| Muita gravação por segundo | Consultas livres, por qualquer campo |
| Dados em vários centros de dados | Poucos dados com muitas regras |

> [!PEGADINHA]
> Colunas **largas** não é o mesmo que **armazenamento colunar**. O colunar, como o Amazon Redshift, grava cada coluna em sequência e serve para **análise**.

## 2. Cassandra

**O que é:** um banco distribuído em **anel**, em que todos os nós são iguais. **Não há mestre**, então não existe ponto único de falha.

```sql
CREATE TABLE acesso (
  id_cliente INT,
  momento    TIMESTAMP,
  canal      TEXT,
  PRIMARY KEY ((id_cliente), momento)
);
```

| Parte da chave | Papel |
|---|---|
| **Partição**: `(id_cliente)` | Diz em **qual nó** a linha fica |
| **Clusterização**: `momento` | **Ordena** as linhas dentro da partição |

A linguagem é a **CQL**, parecida com SQL, mas **sem `JOIN`**.

> [!DECORE]
> No Cassandra, modela-se a partir da **consulta**: primeiro a pergunta, depois a tabela. Repetir dados em várias tabelas é normal.

## 3. Consistência ajustável

**O que é:** em cada operação, escolhe-se **quantas cópias** precisam responder.

| Nível | Cópias que respondem |
|---|---|
| `ONE` | Uma: mais rápido |
| `QUORUM` | A **maioria** |
| `ALL` | Todas: mais consistente, menos disponível |

> [!DECORE]
> Se **leitura + escrita > número de cópias**, a leitura enxerga a última gravação. Com 3 cópias, `QUORUM` nos dois: 2 + 2 > 3.

## 4. HBase

**O que é:** o banco de colunas largas do mundo **Hadoop**, que grava sobre o **HDFS** e segue o modelo do Google Bigtable.

| | **Cassandra** | **HBase** |
|---|---|---|
| Arquitetura | **Sem mestre**, em anel | **Com mestre** (HMaster) |
| CAP | Tende a **AP** | **CP** |
| Grava em | Disco local de cada nó | **HDFS** |
| Consulta | CQL | API própria: *get*, *put*, *scan* |

# Questões

### Inédita

Uma característica da arquitetura do Apache Cassandra é

(A) ter um nó mestre que recebe todas as gravações.
(B) depender do HDFS para armazenar os dados.
(C) exigir que todas as linhas tenham as mesmas colunas.
(D) ter nós com o mesmo papel, sem ponto único de falha.
(E) oferecer `JOIN` entre tabelas de nós diferentes.
Gabarito: D
Comentário: no Cassandra não há mestre: qualquer nó atende. Mestre e HDFS são características do HBase.

### Inédita

Na tabela Cassandra com `PRIMARY KEY ((id_agencia), data_hora)`, as colunas `id_agencia` e `data_hora` servem, respectivamente, para

(A) ordenar as linhas e definir o nó em que ficam.
(B) definir a chave estrangeira e a chave primária.
(C) definir o nó em que as linhas ficam e ordená-las dentro da partição.
(D) definir o prazo de validade e ordenar as linhas.
(E) definir a família de colunas e o número de cópias.
Gabarito: C
Comentário: a chave de partição, entre parênteses internos, escolhe o nó. A de clusterização define a ordem dentro da partição. A letra A inverte os papéis.

### Inédita

Um *cluster* Cassandra guarda **3 cópias** de cada dado. Para que toda leitura enxergue a última gravação confirmada, mantendo o serviço mesmo com um nó fora do ar, devem-se usar

(A) escrita em `QUORUM` e leitura em `QUORUM`.
(B) escrita em `ONE` e leitura em `ONE`.
(C) escrita em `ALL` e leitura em `ONE`.
(D) escrita em `ONE` e leitura em `QUORUM`.
(E) escrita em `ALL` e leitura em `ALL`.
Gabarito: A
Comentário: 2 + 2 > 3 garante a leitura atual, e duas cópias bastam se um nó cair. `ALL` também seria consistente, mas para com um nó fora. Em B e D, a soma não passa de 3.

### Inédita

Sobre o Apache HBase, é correto afirmar que ele

(A) é um banco chave-valor em memória, usado como cache.
(B) armazena documentos BSON em coleções.
(C) prioriza a disponibilidade e dispensa um nó mestre.
(D) é um banco relacional com suporte completo a SQL e `JOIN`.
(E) é um banco de colunas largas que grava os dados no HDFS.
Gabarito: E
Comentário: HBase faz parte do mundo Hadoop, usa HDFS, tem um mestre (HMaster) e é classificado como CP. A letra C descreve o Cassandra.
