---
topico: 6a81a21b463b28ad
menu: Subconsultas
titulo: Subconsultas (IN, EXISTS, ANY e ALL)
---
## O que focar

1. **Correlacionada × não correlacionada:** quem depende de quem.
2. **`NOT IN` com `NULL`:** a pegadinha mais perigosa.
3. **`> ANY` × `> ALL`:** maior que algum ou maior que todos.

## 1. O que é e onde aparece

**O que é:** um `SELECT` dentro de outro comando.

| Onde fica | Deve devolver | Exemplo de uso |
|---|---|---|
| No `WHERE` com `=`, `>` | **Um** valor | Salário maior que a média |
| No `WHERE` com `IN` | Uma **lista** | Clientes de certas cidades |
| No `SELECT` | **Um** valor por linha | Nome ao lado do código |
| No `FROM` | Uma **tabela** temporária | Média dos totais por setor |

> [!PEGADINHA]
> Com `=`, a subconsulta que devolve **mais de uma linha** dá erro. Para lista, use `IN`.

## 2. Correlacionada ou não

**O que é:** a diferença está em a subconsulta usar ou não uma coluna da consulta de fora.

```sql
-- NÃO correlacionada: roda sozinha, uma vez
SELECT nome FROM funcionario
WHERE salario > (SELECT AVG(salario) FROM funcionario);

-- Correlacionada: usa f.setor, que vem de fora
SELECT f.nome FROM funcionario f
WHERE f.salario > (SELECT AVG(x.salario) FROM funcionario x
                   WHERE x.setor = f.setor);
```

A primeira compara com a média da **empresa**. A segunda, com a média do **próprio setor**.

> [!DECORE]
> Dá para copiar a subconsulta e rodar sozinha? **Não correlacionada.** Deu erro de coluna desconhecida? **Correlacionada.**

## 3. IN, EXISTS, ANY e ALL

**O que é:** os operadores que comparam com o resultado da subconsulta.

| Operador | Verdadeiro quando |
|---|---|
| `IN` | O valor está na lista. Igual a `= ANY` |
| `EXISTS` | A subconsulta traz **pelo menos uma linha** |
| `> ANY` | É maior que **algum**: basta superar o **menor** |
| `> ALL` | É maior que **todos**: precisa superar o **maior** |

> [!EXEMPLO]
> Para a lista 10, 20 e 30: `x > ANY` vale a partir de 11. `x > ALL` só vale a partir de 31.

## 4. NOT IN com NULL

**O que é:** se a lista do `NOT IN` tiver um `NULL`, **nenhuma linha** volta. O banco não sabe se o valor é diferente do desconhecido.

> [!PEGADINHA]
> `WHERE id NOT IN (1, NULL)` não traz nada. `NOT EXISTS` não tem esse problema: ele só pergunta se existe linha.

# Questões

### FGV 2021 | Banestes, Analista em TI, Desenvolvimento de Sistemas, questão 48

Considere as tabelas T1, T2 e T3 a seguir.

| T1.A | T1.B |
|---|---|
| 1 | 3 |
| 2 | 2 |
| 4 | 2 |

| T2.C | T2.D |
|---|---|
| 100 | 42 |
| 110 | 55 |
| 120 | 33 |

| T3.A | T3.C | T3.E |
|---|---|---|
| 1 | 100 | 20 |
| 1 | 110 | 40 |
| 2 | 120 | 10 |
| 2 | 100 | NULL |
| 2 | 110 | 10 |

O comando SQL

```sql
select t1.*
from T1
where not exists
     (select * from T2, T3
      where t1.A = t3.A and t2.C = t3.C
        and t3.E is null)
```

produz como resultado somente a(s) linha(s):

(A) 1, 3
(B) 1, 3 / 4, 2
(C) 4, 2
(D) 1, 3 / 2, 2 / 4, 2
(E) 2, 2 / 4, 2
Gabarito: B
Comentário: só o A = 2 tem uma linha em T3 com E nulo, e o C dela (100) existe em T2. Então o 2 sai. O 4 nem aparece em T3: a subconsulta vem vazia e o `NOT EXISTS` é verdadeiro.

### FGV 2021 | Banestes, Analista em TI, Desenvolvimento de Sistemas, questão 50

Considere a tabela T3 a seguir.

| A | C | E |
|---|---|---|
| 1 | 100 | 20 |
| 1 | 110 | 40 |
| 2 | 120 | 10 |
| 2 | 100 | NULL |
| 2 | 110 | 10 |

A execução do comando SQL

```sql
delete from T3
where E = (select min(E) from T3)
  and (select count(*) from T3 t
       where t3.A = t.A) > 1
```

causaria na instância da tabela T3 a:

(A) preservação de todas as linhas;
(B) remoção da linha 2, 110, 10;
(C) remoção da linha 2, 120, 10;
(D) remoção das linhas 2, 120, 10 / 2, 110, 10;
(E) remoção de todas as linhas.
Gabarito: D
Comentário: o menor E é 10, pois `MIN` ignora o nulo. Duas linhas têm E = 10, ambas com A = 2, que aparece 3 vezes. As duas são removidas. A segunda subconsulta é correlacionada: usa `t3.A`.

### FCC 2023 | MPE-PB (consulta de advogados)

Considere as tabelas `Advogado(numeroOABAdv, nomeAdv)` e `Advogado_Processo(numeroOABAdv, numeroProc, papel)`. Um analista digitou uma query SQL para exibir os processos em que a advogada com número de OAB 34.443, Fabiana Duque Zanon, atua no papel de Acusação. A consulta retornou o seguinte resultado:

| Processo | Advogado |
|---|---|
| 0001842672017 | Fabiana Duque Zanon |
| 0056712432022 | Fabiana Duque Zanon |

O comando SQL digitado foi

(A) `SELECT numeroProc AS Processo, (SELECT nomeAdv FROM Advogado) AS Advogado FROM Advogado_Processo WHERE numeroOABAdv = '34.443' AND papel = "Acusação";`
(B) `SELECT numeroProc AS Processo FROM Advogado_Processo INNER JOIN Advogado ON nomeAdv AS Advogado WHERE numeroOABAdv = '34.443' AND papel = "Acusação";`
(C) `SELECT numeroProc AS Processo, (SELECT * FROM Advogado WHERE numeroOABAdv = '34.443') AS Advogado FROM Advogado_Processo WHERE numeroOABAdv = '34.443' AND papel = "Acusação";`
(D) `SELECT numeroProc AS Processo, nomeAdv AS Advogado FROM Advogado_Processo WHERE numeroOABAdv = '34.443' AND papel = "Acusação";`
(E) `SELECT numeroProc AS Processo, (SELECT nomeAdv FROM Advogado WHERE numeroOABAdv = '34.443') AS Advogado FROM Advogado_Processo WHERE numeroOABAdv = '34.443' AND papel = "Acusação";`
Gabarito conferido: E
Comentário: no `SELECT`, a subconsulta precisa devolver uma linha e uma coluna. A letra A traz vários nomes; a C traz duas colunas; na D, `nomeAdv` nem existe na tabela consultada. O enunciado foi resumido: a prova traz o diagrama e os dados das tabelas.

### Inédita

A subconsulta `SELECT id_cliente FROM bloqueio` devolve os valores 3, 7 e `NULL`. A tabela `cliente` tem os ids de 1 a 10. Quantas linhas retorna o comando abaixo?

```sql
SELECT * FROM cliente
WHERE id_cliente NOT IN (SELECT id_cliente FROM bloqueio);
```

(A) 10
(B) 8
(C) Nenhuma
(D) 7
(E) 2
Gabarito: C
Comentário: o `NULL` na lista torna toda comparação desconhecida ou falsa, e nada volta. Quem esquece isso marca 8. A solução é `NOT EXISTS` ou filtrar `IS NOT NULL` na subconsulta.

### Inédita

Deseja-se listar os funcionários que ganham mais do que **todos** os funcionários do setor 10, cujos salários são 3000, 5000 e 8000. A condição correta é

(A) `salario > ALL (SELECT salario FROM funcionario WHERE setor = 10)`
(B) `salario > ANY (SELECT salario FROM funcionario WHERE setor = 10)`
(C) `salario IN (SELECT salario FROM funcionario WHERE setor = 10)`
(D) `salario > (SELECT salario FROM funcionario WHERE setor = 10)`
(E) `EXISTS (SELECT salario FROM funcionario WHERE setor = 10)`
Gabarito: A
Comentário: `> ALL` exige superar o maior, 8000. Com `> ANY`, bastaria passar de 3000. A letra D dá erro, pois a subconsulta devolve três linhas.

### Inédita

Sobre a subconsulta do comando abaixo, é correto afirmar que ela é

```sql
SELECT a.nome FROM agencia a
WHERE EXISTS (SELECT 1 FROM conta c
              WHERE c.id_agencia = a.id_agencia
                AND c.saldo < 0);
```

(A) não correlacionada, pois devolve apenas o número 1.
(B) não correlacionada, pois é executada uma única vez.
(C) inválida, pois `EXISTS` exige o nome de uma coluna.
(D) correlacionada, e traz as agências sem conta negativa.
(E) correlacionada, e traz as agências com ao menos uma conta negativa.
Gabarito: E
Comentário: ela usa `a.id_agencia`, que vem da consulta de fora. `EXISTS` só verifica se há linha, por isso `SELECT 1` basta.
