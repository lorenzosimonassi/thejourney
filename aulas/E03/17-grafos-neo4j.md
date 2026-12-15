---
topico: 6985bd7b632a55f2
menu: Grafos (Neo4j)
titulo: Bancos orientados a grafos (Neo4j)
---
## O que focar

1. **Quando usar:** a pergunta é sobre a **ligação** entre as coisas.
2. **Nó, aresta, propriedade e rótulo.**
3. **Ler uma consulta em Cypher.**

## 1. O modelo de grafos

**O que é:** os dados são pontos ligados por setas. A **ligação** é guardada como um dado, e não calculada com `JOIN`.

| Peça | O que é | Exemplo |
|---|---|---|
| **Nó** (vértice) | Uma coisa | Ana, Conta 10 |
| **Aresta** (relacionamento) | A ligação, com **tipo** e **direção** | `TRANSFERIU` |
| **Propriedade** | Um dado do nó **ou da aresta** | valor: 500 |
| **Rótulo** | O grupo do nó | `:Cliente` |

> [!DECORE]
> Tanto o nó quanto a **aresta** podem ter propriedades. A data e o valor da transferência ficam na aresta.

## 2. Quando usar

**O que é:** os problemas em que interessa o caminho entre os dados.

- **Fraude:** contas que passam dinheiro em círculo.
- **Redes sociais:** amigos dos amigos.
- **Recomendação:** quem comprou isto também comprou aquilo.
- **Rotas:** o menor caminho entre dois pontos.

| Pergunta | Banco relacional | Grafo |
|---|---|---|
| Amigos da Ana | Um `JOIN`, tranquilo | Um salto |
| Amigos dos amigos dos amigos | Vários `JOIN`, cada vez mais lento | Três saltos, rápido |

> [!PEGADINHA]
> Grafo **não** é o melhor para tudo. Somar milhões de vendas por mês é trabalho de Data Warehouse, e não de grafo.

## 3. Cypher, a linguagem do Neo4j

**O que é:** uma linguagem que **desenha** o caminho procurado. Nó entre parênteses, aresta entre colchetes e a seta indicando a direção.

```text
MATCH (a:Cliente {nome: 'Ana'})-[t:TRANSFERIU]->(b:Cliente)
WHERE t.valor > 1000
RETURN b.nome, t.valor
```

Lê-se: ache os clientes para quem **Ana transferiu** mais de 1000.

| Cypher | Parecido na SQL |
|---|---|
| `MATCH` | `FROM` e `JOIN` |
| `WHERE` | `WHERE` |
| `RETURN` | `SELECT` |
| `CREATE` | `INSERT` |

> [!DECORE]
> `(nó)-[:ARESTA]->(nó)`. `[:AMIGO*1..3]` percorre de **1 a 3** saltos.

## 4. Como o Neo4j funciona

**O que é:** o banco de grafos mais conhecido.

- É **ACID**, ao contrário de boa parte dos NoSQL.
- Cada nó guarda o endereço dos seus vizinhos. Isso se chama **adjacência sem índice** e faz cada salto ser rápido, qualquer que seja o tamanho total do banco.

> [!ATENCAO]
> **Grafos RDF** são outra família, usada na web semântica. Guardam triplas (sujeito, predicado, objeto) e são consultados com **SPARQL**, e não com Cypher.

# Questões

### Inédita

Um banco quer detectar fraudes em que o dinheiro sai de uma conta, passa por várias outras e volta à conta de origem. O tipo de banco NoSQL mais adequado a essa análise é

(A) chave-valor.
(B) orientado a grafos.
(C) orientado a documentos.
(D) de colunas largas.
(E) de séries temporais.
Gabarito: B
Comentário: achar ciclos é percorrer ligações, o ponto forte dos grafos. Em um relacional, cada passo exigiria mais um `JOIN`.

### Inédita

No Neo4j, deseja-se registrar que Ana transferiu R$ 500 para Bruno em 10/01/2027. A modelagem adequada é

(A) um único nó com os nomes, o valor e a data.
(B) dois nós ligados por uma aresta sem propriedades.
(C) dois nós, guardando o valor e a data no nó de Ana.
(D) dois nós ligados por uma aresta com as propriedades valor e data.
(E) uma tabela de ligação com duas chaves estrangeiras.
Gabarito: D
Comentário: valor e data pertencem à transferência, que é a aresta. Se ficassem no nó de Ana, uma segunda transferência sobrescreveria a primeira.

### Inédita

Considere a consulta Cypher abaixo.

```text
MATCH (c:Cliente)-[:POSSUI]->(k:Conta)
WHERE k.saldo > 10000
RETURN c.nome
```

Ela retorna

(A) as contas que possuem mais de 10000 clientes.
(B) os saldos das contas de todos os clientes.
(C) os nomes dos clientes que possuem conta com saldo acima de 10000.
(D) os nomes dos clientes que não possuem conta.
(E) os clientes que transferiram mais de 10000.
Gabarito: C
Comentário: o padrão é cliente que `POSSUI` conta. O `WHERE` filtra o saldo da conta e o `RETURN` devolve só o nome do cliente.

### Inédita

Em relação ao banco Neo4j, é correto afirmar que ele

(A) usa a SQL padrão como linguagem de consulta.
(B) não permite guardar propriedades nas arestas.
(C) recalcula os relacionamentos por junção a cada consulta.
(D) oferece apenas consistência eventual, sem transações.
(E) oferece transações ACID e é consultado com a linguagem Cypher.
Gabarito: E
Comentário: Neo4j é um NoSQL com ACID. As ligações ficam gravadas, sem junção, e podem ter propriedades.
