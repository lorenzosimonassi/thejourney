---
topico: 23f8750b64367598
menu: Window Functions
titulo: Window Functions (funções de janela)
---
## O que focar

1. **`ROW_NUMBER` × `RANK` × `DENSE_RANK`** quando há empate.
2. **`PARTITION BY` × `GROUP BY`:** um mantém as linhas, o outro junta.
3. **`LAG`, `LEAD` e soma acumulada.**

## 1. O que é uma janela

**O que é:** um cálculo que olha para outras linhas **sem juntá-las**. O `OVER` diz quais linhas entram na conta.

```sql
SELECT nome, setor, salario,
       AVG(salario) OVER (PARTITION BY setor) AS media_setor
FROM funcionario;
```

Cada funcionário continua na sua linha, agora com a média do setor ao lado.

| Dentro do `OVER` | Papel |
|---|---|
| `PARTITION BY` | Divide em grupos e **reinicia** a conta em cada um |
| `ORDER BY` | Define a ordem dentro da janela |

> [!DECORE]
> `GROUP BY` **reduz** as linhas. `PARTITION BY` **mantém** todas.

## 2. Numerando e classificando

**O que é:** funções que dão uma posição a cada linha. A diferença só aparece no **empate**.

| Salário | `ROW_NUMBER` | `RANK` | `DENSE_RANK` |
|---|---|---|---|
| 10000 | 1 | 1 | 1 |
| 8000 | 2 | 2 | 2 |
| 8000 | 3 | 2 | 2 |
| 5000 | 4 | **4** | **3** |

> [!DECORE]
> *Dense* é denso: **não deixa buraco**. `RANK` pula, como no esporte: dois em 2º lugar, o próximo é o 4º.

## 3. LAG, LEAD e acumulados

**O que é:** formas de comparar a linha com as vizinhas.

| Função | Traz |
|---|---|
| `LAG(valor)` | O valor da linha **anterior** |
| `LEAD(valor)` | O valor da **próxima** linha |
| `SUM(valor) OVER (ORDER BY data)` | A soma **acumulada** até ali |
| `SUM(valor) OVER ()` | O **total geral** em todas as linhas |

> [!EXEMPLO]
> `saldo - LAG(saldo) OVER (ORDER BY mes)` mostra a variação de um mês para o outro. No primeiro mês, dá `NULL`: não há anterior.

> [!PEGADINHA]
> Com `ORDER BY` no `OVER`, o `SUM` vira **acumulado**. Sem ele, é o total da partição.

## 4. Filtrar pelo resultado

**O que é:** a janela é calculada **depois** do `WHERE`, do `GROUP BY` e do `HAVING`. Por isso não pode ser usada neles.

```sql
SELECT * FROM (
  SELECT nome, setor,
         ROW_NUMBER() OVER (PARTITION BY setor ORDER BY salario DESC) AS pos
  FROM funcionario
) t
WHERE pos = 1;   -- o maior salário de cada setor
```

> [!PEGADINHA]
> `WHERE RANK() OVER (...) = 1` é **erro**. Coloque a janela em uma subconsulta ou CTE e filtre por fora.

# Questões

### Inédita

Uma tabela de vendas traz os totais 900, 700, 700, 700 e 500. A coluna calculada com `RANK() OVER (ORDER BY total DESC)` apresenta, nessa ordem, os valores

(A) 1, 2, 3, 4 e 5.
(B) 1, 2, 2, 2 e 3.
(C) 1, 4, 4, 4 e 5.
(D) 1, 2, 2, 2 e 5.
(E) 1, 2, 2, 2 e 4.
Gabarito: D
Comentário: três empatados em 2º ocupam as posições 2, 3 e 4. O próximo é o 5º. `DENSE_RANK` daria 3 e `ROW_NUMBER` daria 1 a 5.

### Inédita

A tabela `funcionario` tem 200 linhas, distribuídas em 8 setores. As consultas I e II retornam, respectivamente,

I. `SELECT setor, AVG(salario) FROM funcionario GROUP BY setor;`

II. `SELECT setor, AVG(salario) OVER (PARTITION BY setor) FROM funcionario;`

(A) 8 e 200 linhas.
(B) 8 e 8 linhas.
(C) 200 e 8 linhas.
(D) 200 e 200 linhas.
(E) 1 e 8 linhas.
Gabarito: A
Comentário: `GROUP BY` junta e devolve uma linha por setor. `PARTITION BY` mantém as 200 e repete a média do setor em cada uma.

### Inédita

A tabela `saldo_mensal(mes, saldo)` contém (1, 100), (2, 150) e (3, 120). O resultado da coluna `x` em

```sql
SELECT mes, saldo - LAG(saldo) OVER (ORDER BY mes) AS x
FROM saldo_mensal ORDER BY mes;
```

é, do mês 1 ao mês 3,

(A) 100, 50 e -30.
(B) -50, 30 e NULL.
(C) NULL, 50 e -30.
(D) 0, 50 e -30.
(E) NULL, -50 e 30.
Gabarito: C
Comentário: `LAG` traz o mês anterior. No mês 1 não há anterior, então o resultado é `NULL`, e não zero. Depois: 150 - 100 = 50 e 120 - 150 = -30. A letra B é o que `LEAD` daria.

### Inédita

Um analista quer, para cada agência, somente a conta de maior saldo. Ele escreveu `SELECT * FROM conta WHERE ROW_NUMBER() OVER (PARTITION BY id_agencia ORDER BY saldo DESC) = 1` e recebeu um erro. O motivo é que

(A) `ROW_NUMBER` não aceita `PARTITION BY`.
(B) o `ORDER BY` dentro do `OVER` só aceita ordem crescente.
(C) falta a cláusula `GROUP BY id_agencia`.
(D) `ROW_NUMBER` exige uma coluna entre os parênteses.
(E) a função de janela é calculada depois do `WHERE` e não pode ser usada nele.
Gabarito: E
Comentário: o `WHERE` roda antes da janela. O certo é calcular a posição em uma subconsulta ou CTE e filtrar `pos = 1` por fora.

### Inédita

A tabela `mov(dia, valor)` contém (1, 10), (2, 20) e (3, 30). A coluna `SUM(valor) OVER (ORDER BY dia)` apresenta, do dia 1 ao dia 3, os valores

(A) 60, 60 e 60.
(B) 10, 30 e 60.
(C) 10, 20 e 30.
(D) 60, 50 e 30.
(E) 30, 50 e 60.
Gabarito: B
Comentário: com `ORDER BY` no `OVER`, a soma é acumulada: 10, depois 10 + 20, depois 10 + 20 + 30. Sem o `ORDER BY`, seria a letra A.
