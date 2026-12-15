---
topico: 5167653ff61209e6
menu: CTEs (WITH)
titulo: CTEs (WITH e WITH RECURSIVE)
---
## O que focar

1. **Para que serve:** dar nome a uma consulta temporária.
2. **Escopo:** vale só para **um** comando.
3. **As duas partes da recursiva:** âncora e recursão.

## 1. CTE simples

**O que é:** CTE é a sigla de *Common Table Expression*. Você dá um nome a uma consulta e a usa logo abaixo, como se fosse uma tabela.

```sql
WITH total_setor AS (
  SELECT setor, SUM(salario) AS total
  FROM funcionario
  GROUP BY setor
)
SELECT setor, total
FROM total_setor
WHERE total > 50000;
```

Para usar várias, escreva **um só** `WITH` e separe por vírgula: `WITH a AS (...), b AS (...) SELECT ...`.

> [!PEGADINHA]
> A CTE **não é gravada** no banco e só existe durante aquele comando. O comando seguinte já não a enxerga.

## 2. CTE, VIEW ou subconsulta?

**O que é:** três formas de reaproveitar uma consulta, com durações diferentes.

| | Fica gravada? | Reaproveita em outros comandos? | Permite recursão? |
|---|---|---|---|
| **Subconsulta** | Não | Não | Não |
| **CTE** | Não | Não, só no mesmo comando | **Sim** |
| **View** | Sim, a **definição** | Sim | Por dentro, com uma CTE |
| **Tabela temporária** | Sim, os **dados** | Sim, na sessão | Não |

> [!DECORE]
> CTE deixa a consulta **legível**. Não é garantia de mais velocidade.

## 3. WITH RECURSIVE

**O que é:** uma CTE que consulta a si mesma. Serve para **hierarquias**: chefes e subordinados, categorias e subcategorias.

```sql
WITH RECURSIVE equipe AS (
  SELECT id, nome, 1 AS nivel      -- 1. âncora
  FROM funcionario
  WHERE id_chefe IS NULL
  UNION ALL
  SELECT f.id, f.nome, e.nivel + 1 -- 2. recursão
  FROM funcionario f
  JOIN equipe e ON f.id_chefe = e.id
)
SELECT * FROM equipe;
```

| Parte | Papel |
|---|---|
| **Âncora** | O ponto de partida. Roda **uma** vez |
| `UNION ALL` | Junta as duas partes |
| **Recursão** | Repete usando o resultado anterior |
| **Parada** | Quando a recursão não traz **nenhuma linha** |

> [!PEGADINHA]
> No **PostgreSQL** a palavra `RECURSIVE` é obrigatória. No **Oracle** ela não existe: escreve-se só `WITH`, com a lista de colunas. O Oracle tem ainda o `CONNECT BY`.

> [!ATENCAO]
> Se os dados formam um ciclo (A é chefe de B e B é chefe de A), a recursão com `UNION ALL` não para sozinha.

# Questões

### Inédita

Sobre uma CTE criada com a cláusula `WITH` em um comando `SELECT`, é correto afirmar que ela

(A) fica gravada no banco até que se execute um `DROP`.
(B) existe apenas durante a execução do comando em que foi definida.
(C) substitui obrigatoriamente o uso de índices na tabela.
(D) só pode ser usada uma vez dentro do comando.
(E) grava os dados em disco para uso por outras sessões.
Gabarito: B
Comentário: a CTE some quando o comando termina. Dentro dele, pode ser citada mais de uma vez. Quem fica gravada é a *view*.

### Inédita

Considere a consulta no PostgreSQL:

```sql
WITH RECURSIVE n(v) AS (
  SELECT 1
  UNION ALL
  SELECT v * 2 FROM n WHERE v < 10
)
SELECT v FROM n;
```

Os valores retornados são

(A) 1, 2, 4 e 8.
(B) 1 e 2.
(C) 2, 4, 8 e 16.
(D) 1, 2, 3, 4, 5, 6, 7, 8 e 9.
(E) 1, 2, 4, 8 e 16.
Gabarito: E
Comentário: o teste `v < 10` olha o valor **anterior**. Quando v é 8, o teste passa e gera 16. Com 16 ele falha e a repetição acaba. Parar no 8 é o erro esperado.

### Inédita

Em uma consulta com `WITH RECURSIVE` que percorre a hierarquia de funcionários, a parte chamada de **âncora** é a que

(A) define a condição que interrompe a repetição.
(B) elimina as linhas duplicadas do resultado.
(C) traz as linhas iniciais e não faz referência à própria CTE.
(D) une cada subordinado ao seu chefe a cada passagem.
(E) ordena o resultado por nível da hierarquia.
Gabarito: C
Comentário: a âncora é o ponto de partida, como quem não tem chefe. A parte que une o subordinado ao chefe, citando a própria CTE, é a recursiva.

### Inédita

Um analista precisa usar duas CTEs, `a` e `b`, na mesma consulta, sendo que `b` usa dados de `a`. A forma correta é

(A) `WITH a AS (SELECT 1 AS x) WITH b AS (SELECT x FROM a) SELECT * FROM b;`
(B) `WITH a AS (SELECT 1 AS x); b AS (SELECT x FROM a); SELECT * FROM b;`
(C) `WITH a, b AS (SELECT 1 AS x, SELECT x FROM a) SELECT * FROM b;`
(D) `WITH a AS (SELECT 1 AS x), b AS (SELECT x FROM a) SELECT * FROM b;`
(E) `WITH (a AS SELECT 1 AS x), (b AS SELECT x FROM a) SELECT * FROM b;`
Gabarito: D
Comentário: um só `WITH`, CTEs separadas por vírgula e parênteses em volta de cada consulta. Uma CTE pode usar as que vieram antes dela.
