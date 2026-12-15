---
topico: 52465f0f6b46f614
menu: NoSQL, CAP e BASE
titulo: NoSQL (conceito, CAP e BASE)
---
## O que focar

1. **Os quatro tipos** e um exemplo de cada.
2. **Teorema CAP:** a escolha só aparece quando a rede falha.
3. **ACID × BASE.**

## 1. O que é NoSQL

**O que é:** bancos que abrem mão do modelo de tabelas para ganhar **escala** ou **flexibilidade**. O nome é lido como *Not Only SQL*: "não só SQL".

| | Relacional | NoSQL |
|---|---|---|
| Esquema | **Fixo**, definido antes | **Flexível** |
| Escala | Em geral, **vertical**: máquina maior | **Horizontal**: mais máquinas |
| Transações | ACID | Em geral, BASE |
| Forte em | Relações e consistência | Volume e variedade |

> [!PEGADINHA]
> NoSQL **não** quer dizer "sem SQL" nem "sem transação". O Cassandra tem a CQL, parecida com SQL, e o MongoDB tem transações ACID.

## 2. Os quatro tipos

**O que é:** a divisão pela forma de guardar os dados.

| Tipo | Guarda como | Bom para | Exemplos |
|---|---|---|---|
| **Chave-valor** | Um dicionário | Cache e sessões | Redis, DynamoDB |
| **Documentos** | JSON/BSON | Catálogos e perfis | MongoDB, CouchDB |
| **Colunas largas** | Famílias de colunas | Escrita massiva, logs | Cassandra, HBase |
| **Grafos** | Nós e arestas | Fraude, redes sociais | Neo4j |

## 3. Teorema CAP

**O que é:** um sistema distribuído não consegue garantir as três propriedades ao mesmo tempo.

| Letra | Significa |
|---|---|
| **C**onsistência | Toda leitura traz o dado **mais recente** |
| **A** (disponibilidade) | Toda requisição **recebe resposta** |
| **P** (tolerância a partição) | Funciona mesmo com a **rede dividida** |

Como a rede pode falhar, o **P** é necessário. Na falha, sobra escolher:

- **CP:** prefere recusar a responder errado. Exemplos: HBase, MongoDB na configuração padrão.
- **AP:** prefere responder, mesmo com dado antigo. Exemplo: Cassandra.

> [!PEGADINHA]
> O C do **CAP** é ver o dado mais recente. O C do **ACID** é respeitar as regras do banco. São coisas diferentes.

## 4. BASE

**O que é:** o jeito de trabalhar de muitos bancos NoSQL, em contraste com o ACID.

- **BA**, *Basically Available*: quase sempre disponível.
- **S**, *Soft state*: o estado pode mudar sozinho, enquanto as cópias se acertam.
- **E**, *Eventual consistency*: as cópias ficam iguais **depois de um tempo**.

> [!DECORE]
> **Sharding** divide os dados entre máquinas. **Replicação** copia os mesmos dados. Um dá escala; a outra, segurança contra falhas.

# Questões

### Inédita

Associe corretamente os bancos MongoDB, Redis, Cassandra e Neo4j, nessa ordem, ao seu tipo:

(A) chave-valor, documentos, grafos e colunas largas.
(B) documentos, colunas largas, chave-valor e grafos.
(C) documentos, chave-valor, colunas largas e grafos.
(D) colunas largas, chave-valor, documentos e grafos.
(E) documentos, chave-valor, grafos e colunas largas.
Gabarito: C
Comentário: MongoDB guarda documentos, Redis é um dicionário, Cassandra usa famílias de colunas e Neo4j, nós e arestas.

### Inédita

Durante uma falha de rede entre dois centros de dados, um sistema distribuído passou a **recusar** gravações em um dos lados para não exibir dados divergentes. Segundo o teorema CAP, ele priorizou

(A) a disponibilidade, abrindo mão da consistência.
(B) a disponibilidade, abrindo mão da tolerância a partição.
(C) a tolerância a partição, abrindo mão da consistência.
(D) a consistência, abrindo mão da disponibilidade.
(E) a consistência e a disponibilidade ao mesmo tempo.
Gabarito: D
Comentário: recusar pedidos é perder disponibilidade em troca de dados sempre corretos: um sistema CP.

### Inédita

Em uma rede social, uma curtida aparece na hora para alguns usuários e só alguns segundos depois para outros, até que todas as cópias fiquem iguais. Esse comportamento é conhecido como

(A) consistência forte.
(B) isolamento serializável.
(C) atomicidade distribuída.
(D) durabilidade tardia.
(E) consistência eventual.
Gabarito: E
Comentário: é o E de BASE: as cópias convergem com o tempo. Na consistência forte, todos veriam o novo valor ao mesmo tempo.

### Inédita

Uma base de dados cresceu além da capacidade de uma única máquina. A equipe dividiu os clientes em quatro servidores, cada um guardando uma parte **diferente** dos dados. Essa técnica é

(A) replicação, que aumenta a quantidade de cópias.
(B) *sharding*, que permite escala horizontal.
(C) *sharding*, que permite escala vertical.
(D) normalização, que elimina a repetição de dados.
(E) replicação, que permite escala vertical.
Gabarito: B
Comentário: dividir partes diferentes entre máquinas é *sharding*. Acrescentar máquinas é escala horizontal. Replicar seria manter os **mesmos** dados em várias.
