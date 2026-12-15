---
topico: 37d8161132764f15
menu: DDL, DML e DCL
titulo: Comandos SQL (DDL, DML e DCL)
---
## O que focar

1. **Classificar o comando:** DDL, DML ou DCL.
2. **Sintaxe exata.** A FCC inventa comandos que parecem reais.
3. **`WHERE` × `HAVING`, `LIKE` e `NULL`.**

## 1. Os grupos de comandos

**O que é:** a SQL é dividida pelo que cada comando altera: a estrutura, os dados ou as permissões.

| Grupo | Altera | Comandos |
|---|---|---|
| **DDL** | A **estrutura** | `CREATE`, `ALTER`, `DROP`, `TRUNCATE` |
| **DML** | Os **dados** | `SELECT`, `INSERT`, `UPDATE`, `DELETE`, `MERGE` |
| **DCL** | As **permissões** | `GRANT`, `REVOKE` |

> [!ATENCAO]
> Alguns autores separam o `SELECT` em um grupo próprio, a **DQL**. O nosso edital o coloca junto da DML.

## 2. DELETE, TRUNCATE e DROP

**O que é:** três formas de apagar, com alcances diferentes.

| | `DELETE` | `TRUNCATE` | `DROP` |
|---|---|---|---|
| Apaga | Linhas escolhidas | **Todas** as linhas | Linhas **e** a tabela |
| Aceita `WHERE`? | Sim | Não | Não |
| Grupo | DML | **DDL** | DDL |
| `ROLLBACK` no Oracle? | Sim | **Não** | Não |

> [!PEGADINHA]
> No **PostgreSQL**, o `TRUNCATE` pode ser desfeito dentro de uma transação. No **Oracle**, não: comando DDL confirma sozinho.

## 3. Mudando a estrutura

**O que é:** criar e ajustar tabelas e restrições.

```sql
ALTER TABLE conta ADD saldo NUMBER(10,2)
  CONSTRAINT conta_saldo_ck CHECK (saldo >= 0);

ALTER TABLE conta ADD CONSTRAINT conta_ag_fk
  FOREIGN KEY (id_agencia) REFERENCES agencia (id_agencia);

ALTER TABLE agencia DROP PRIMARY KEY CASCADE;  -- Oracle
```

> [!DECORE]
> É sempre `REFERENCES tabela (coluna)`, com **S** no final e a tabela antes da coluna.

## 4. Consultando: filtrar e agrupar

**O que é:** o `SELECT`. O banco **pensa** nesta ordem, diferente da escrita:

`FROM` → `WHERE` → `GROUP BY` → `HAVING` → `SELECT` → `ORDER BY`

| Preciso de | Uso |
|---|---|
| Filtrar **linhas** | `WHERE valor > 100` |
| Filtrar **grupos** | `HAVING COUNT(*) > 5` |
| Contar sem repetir | `COUNT(DISTINCT cidade)` |
| Qualquer sequência | `LIKE 'A%'` |
| **Um** caractere | `LIKE '_5%'` |
| Achar vazio | `IS NULL`, nunca `= NULL` |

> [!PEGADINHA]
> Comparar com `NULL` usando `=` ou `<>` resulta em **desconhecido**, e a linha não aparece. `COUNT(coluna)` ignora nulos; `COUNT(*)` conta todas.

| `JOIN` | Traz |
|---|---|
| `INNER` | Só o que tem par nos dois lados |
| `LEFT` | Tudo da esquerda, com `NULL` onde falta par |
| `RIGHT` | Tudo da direita |
| `FULL` | Tudo dos dois lados |

## 5. MERGE e permissões

**O que é:** `MERGE` atualiza quando a linha já existe e insere quando não existe. `GRANT` concede acesso e `REVOKE` retira.

```sql
GRANT SELECT, UPDATE ON conta TO maria;
REVOKE UPDATE ON conta FROM maria;
```

> [!DECORE]
> `GRANT … TO`, `REVOKE … FROM`. Dá **para** alguém, tira **de** alguém. `WITH GRANT OPTION` deixa a pessoa repassar.

# Questões

### FCC 2025 | TRT 15ª Região, Analista Judiciário, Tecnologia da Informação, questão 21

Em um banco de dados Oracle 19c, aberto e funcionando em condições ideais, existe uma tabela `tprocessos` com dados válidos, que tem a seguinte estrutura:

- `id_processo` (número único de identificação do processo)
- `data_abertura` (data em que o processo foi aberto)
- `id_vara` (identificador da vara do trabalho onde o processo tramita)
- `valor_processo` (valor monetário associado ao processo)

O comando SQL que lista o `id_vara`, o número total de processos por vara e o valor total dos processos, em ordem decrescente, somente das varas que possuem mais de 100 processos abertos antes de 1º de janeiro de 2020, é:

(A)
```sql
SELECT id_vara, COUNT(*) AS total_processos, SUM(valor_processo) AS valor_total
FROM tprocessos
WHERE data_abertura < '2020-01-01'
GROUP BY id_vara
HAVING COUNT(*) > 100
ORDER BY SUM(valor_processo) DESC;
```
(B)
```sql
SELECT id_vara, COUNT(*) AS total_processos, SUM(valor_processo) AS valor_total
FROM tprocessos
WHERE data_abertura < '2020-01-01'
GROUP BY id_vara
ORDER BY SUM(valor_processo) DESC
HAVING COUNT(*) > 100;
```
(C)
```sql
SELECT id_vara, COUNT(id_processo) AS total_processos, SUM(valor_processo) AS valor_total
FROM tprocessos
WHERE data_abertura < '2020-JAN-01'
GROUP BY id_vara
HAVING COUNT(id_processo) > 100
ORDER BY COUNT(valor_total);
```
(D)
```sql
SELECT id_vara, COUNT(*) AS total_processos, SUM(valor_processo) AS valor_total
FROM tprocessos
WHERE data_abertura <= '2020-01-01'
GROUP BY id_vara
ORDER BY valor_total;
```
(E)
```sql
SELECT id_vara, COUNT(*) AS total_processos, SUM(valor_processo) AS valor_total
FROM tprocessos
WHERE data_abertura < '2020-01-01'
GROUP BY id_vara
HAVING SUM(valor_processo) > 100000
ORDER BY valor_total DESC;
```
Gabarito: A
Comentário: a data filtra linhas (`WHERE`) e a quantidade filtra grupos (`HAVING`). A letra B põe o `HAVING` depois do `ORDER BY`, o que é erro de sintaxe. A letra E filtra pelo valor, e não pela quantidade.

### FCC 2024 | TRT 7ª Região (TRUNCATE)

Após executar o comando Oracle `TRUNCATE TABLE`, um Analista decidiu desfazer a ação por meio de `rollback`. A ação foi

(A) ineficaz, pois ele já havia dado commit na tabela objeto.
(B) eficaz, após a execução de um drop realizado na tabela objeto.
(C) ineficaz, pois esse comando não permite o rollback.
(D) ineficaz, pois ele já havia atualizado a tabela objeto.
(E) eficaz, após a execução de um alter realizado na tabela objeto.
Gabarito conferido: C
Comentário: no Oracle, `TRUNCATE` é DDL e confirma sozinho. Não há o que desfazer. Para poder voltar atrás, o caminho seria o `DELETE`.

### FCC 2024 | TRT 7ª Região (linguagens da SQL)

Um Analista utilizou um comando SQL para eliminar uma tabela supérflua de seu banco de dados. O comando que ele utilizou é categorizado no contexto de linguagem de

(A) controle de dados.
(B) descrição de dados.
(C) manipulação de dados.
(D) consulta de dados.
(E) definição de dados.
Gabarito conferido: E
Comentário: eliminar a tabela é `DROP TABLE`, que mexe na estrutura: DDL, linguagem de **definição** de dados. A letra B, "descrição", foi posta para confundir.

### FCC 2025 | TRT 6ª Região

Em um banco de dados Oracle aberto e em condições ideais, o comando utilizado para adicionar uma coluna `custas` do tipo `NUMBER (10,2)` à tabela `processo`, estabelecendo uma restrição que impede que valores de custas menores ou iguais a 10000 sejam inseridos, é

(A) `ADD COLUMN custas NUMBER (10,2) TO processo WITH CONSTRAINT processo_custas_ck CHECK (custas > 10000);`
(B) `ALTER TABLE processo ADD custas NUMBER (10,2) ADD CONSTRAINT processo_custas_ck CHECK (custas >= 10000);`
(C) `ALTER TABLE processo ADD custas NUMBER (10,2) CONSTRAINT processo_custas_ck WHERE (custas > 10000);`
(D) `ADD COLUMN custas NUMBER (10,2) TO processo WHERE custas > 10000;`
(E) `ALTER TABLE processo ADD custas NUMBER (10,2) CONSTRAINT processo_custas_ck CHECK (custas > 10000);`
Gabarito conferido: E
Comentário: começa com `ALTER TABLE` e a restrição de valor é `CHECK`. A letra B aceitaria exatamente 10000, por causa do `>=`.

### FCC 2018 | TRT 6ª Região, Analista Judiciário, Tecnologia da Informação, questão 35

No Oracle, para remover a restrição primary key da tabela `tribunal` e a restrição foreign key associada a essa chave primária, utiliza-se a instrução

(A) `DELETE primary key FROM tribunal ON CASCADE;`
(B) `ALTER TABLE tribunal DELETE primary key ON CASCADE;`
(C) `DELETE primary key, foreign key FROM tribunal;`
(D) `ALTER TABLE tribunal DROP primary key CASCADE;`
(E) `DROP primary key FROM tribunal CASCADE foreign key;`
Gabarito: D
Comentário: restrição faz parte da estrutura: altera-se a tabela e derruba-se (`DROP`) a chave. `CASCADE` leva junto as chaves estrangeiras que apontam para ela. `DELETE` só apaga linhas.

### FGV 2021 | Banestes, Analista em TI, Desenvolvimento de Sistemas, questão 49

Considere as tabelas T1(A, B), T2(C, D) e T3(A, C, E). Suponha que as tabelas T1 e T2 tenham sido declaradas com as colunas A e C, respectivamente, definidas como chaves primárias. Para tanto, a definição de chaves estrangeiras na tabela T3 deveria ter como base o script:

(A) `foreign key (A) references T1(A), foreign key (C) references T2(C)`
(B) `foreign key (A, C) references T1(A), T2(C)`
(C) `foreign key T1(A) for A, foreign key T2(C) for C`
(D) `foreign key T1(A) for A, T2(C) for C`
(E) `foreign key T1(A) references (A), foreign key T2(C) references (C)`
Gabarito: A
Comentário: são duas chaves estrangeiras independentes, cada uma com seu `references tabela(coluna)`. O enunciado foi adaptado só para trazer as colunas das tabelas.

### FGV 2021 | Banestes, Analista em TI, Desenvolvimento de Sistemas, questão 51

Considere a tabela T3 a seguir. O valor NULL deve ser tratado como *unknown* (desconhecido).

| A | C | E |
|---|---|---|
| 1 | 100 | 20 |
| 1 | 110 | 40 |
| 2 | 120 | 10 |
| 2 | 100 | NULL |
| 2 | 110 | 10 |

Considere os comandos SQL a seguir.

I. `select * from T3 where E <> NULL`

II. `select * from T3 where not (E is NULL)`

III. `select * from T3 where not (E = NULL)`

Sobre esses comandos, executados com a instância da tabela T3 descrita anteriormente, é correto concluir que:

(A) somente I e II produzem resultados equivalentes;
(B) somente I e III produzem resultados equivalentes;
(C) somente II e III produzem resultados equivalentes;
(D) todos produzem resultados diferentes entre si;
(E) todos produzem resultados equivalentes.
Gabarito: B
Comentário: I e III comparam com `NULL` e dão desconhecido em todas as linhas: nenhuma aparece. O `NOT` de desconhecido continua desconhecido. Só a II, com `IS NULL`, traz as quatro linhas preenchidas.

### FGV 2021 | Banestes, Analista em TI, Desenvolvimento de Sistemas, questão 47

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
select t1.A, t2.C, sum(t3.E) soma
from t1, t2, t3
where t1.B > 2 and t2.D < 55 and t3.E > 19
group by t1.A, t2.C
```

produz um resultado que, sem contar a linha de títulos, exibe:

(A) duas linhas;
(B) três linhas;
(C) quatro linhas;
(D) seis linhas;
(E) nove linhas.
Gabarito: A
Comentário: sem condição de junção, é um produto cartesiano. Sobram 1 linha de T1, 2 de T2 (100 e 120) e 2 de T3: 1 × 2 × 2 = 4 linhas. O agrupamento por A e C resulta em 2 grupos. Parar no 4 leva à letra C.

### FCC 2021 | TJ-SC, Analista de Sistemas, questão 22

Para exibir o cpf (varchar) de todos os procuradores, na tabela de mesmo nome, que tenham o valor '5' como segundo caractere do cpf utiliza-se a instrução PL/SQL:

`SELECT cpf FROM Procuradores WHERE`

(A) `cpf LIKE '_5%';`
(B) `SUBSRT(cpf,2,'5');`
(C) `(cpf,2,'5');`
(D) `SUBSTRING(cpf,1) LIKE '5';`
(E) `cpf HAVE '_5*';`
Gabarito: A
Comentário: `_` vale exatamente um caractere, o primeiro. Depois vem o 5 e, por fim, `%` para o resto. O `*` não é curinga do `LIKE`.

### FCC 2017 | DPE-RS, Analista, Desenvolvimento de Sistemas, questão 60

Um banco de dados aberto e em condições ideais possui uma tabela chamada `filiado` com os campos `idFiliado` (inteiro), `nomeFiliado` (cadeia de 50 caracteres) e `dataFiliacao` (data) e contém 10 registros cadastrados. Um Analista deseja copiar estes registros para uma tabela chamada `cliente`, que possui os campos `idCliente` (inteiro), `nomeCliente` (cadeia de 50 caracteres) e `dataCadastroCliente` (data). Para realizar a cópia terá que utilizar o comando SQL

(A) `COPY FROM filiado (idFiliado, nomeFiliado, dataFiliacao) TO cliente (idCliente, nomeCliente, dataCadastroCliente);`
(B) `COPY TO cliente (idCliente, nomeCliente, dataCadastroCliente) FROM filiado (idFiliado, nomeFiliado, dataFiliacao);`
(C) `INSERT INTO cliente (idCliente, nomeCliente, dataCadastroCliente) SELECT idFiliado, nomeFiliado, dataFiliacao FROM filiado;`
(D) `INSERT * TO cliente REFERENCES * FROM filiado KEEP CASCADE;`
(E) `INSERT INTO cliente (idCliente, nomeCliente, dataCadastroCliente) FROM filiado(idFiliado, nomeFiliado, dataFiliacao);`
Gabarito: C
Comentário: `INSERT INTO … SELECT` copia o resultado de uma consulta para outra tabela. Não leva `VALUES`. A letra E esqueceu o `SELECT`.

### FCC 2023 | MPE-PB (privilégios)

Considere, por exemplo, que `contadora` seja um usuário e `conta` seja uma tabela. No PostgreSQL 14, a remoção do privilégio para atualizar `conta` dado à `contadora` é feita com o comando

(A) `REVOKE ACCESS TO conta ON contadora;`
(B) `REVOKE UPDATE ON conta FROM contadora;`
(C) `DELETE PREVILEGES ON conta TO contadora;`
(D) `DELETE UPDATE TO conta FROM contadora;`
(E) `GRANT REVOKE TO conta UPDATE TO contadora;`
Gabarito conferido: B
Comentário: a fórmula é `REVOKE privilégio ON objeto FROM usuário`. Tirar é **from**; dar é **to**.

### Inédita

Toda noite, um banco recebe uma lista de clientes. Quem já está na tabela `cliente` deve ter os dados atualizados; quem não está deve ser incluído. O comando SQL que faz as duas ações em uma única instrução é

(A) `ALTER`
(B) `INSERT … SELECT`
(C) `TRUNCATE`
(D) `MERGE`
(E) `GRANT`
Gabarito: D
Comentário: `MERGE` usa `WHEN MATCHED` para atualizar e `WHEN NOT MATCHED` para inserir. O `INSERT … SELECT` só inclui, sem atualizar quem já existe.

### Inédita

Deseja-se listar **todas** as agências, inclusive as que ainda não têm nenhuma conta, com a quantidade de contas de cada uma. A consulta correta é

(A)
```sql
SELECT a.nome, COUNT(c.id_conta)
FROM agencia a LEFT JOIN conta c ON c.id_agencia = a.id_agencia
GROUP BY a.nome;
```
(B)
```sql
SELECT a.nome, COUNT(c.id_conta)
FROM agencia a INNER JOIN conta c ON c.id_agencia = a.id_agencia
GROUP BY a.nome;
```
(C)
```sql
SELECT a.nome, COUNT(*)
FROM agencia a LEFT JOIN conta c ON c.id_agencia = a.id_agencia
GROUP BY a.nome;
```
(D)
```sql
SELECT a.nome, COUNT(c.id_conta)
FROM agencia a RIGHT JOIN conta c ON c.id_agencia = a.id_agencia
GROUP BY a.nome;
```
(E)
```sql
SELECT a.nome, COUNT(c.id_conta)
FROM agencia a LEFT JOIN conta c ON c.id_agencia = a.id_agencia
WHERE c.id_conta IS NOT NULL
GROUP BY a.nome;
```
Gabarito: A
Comentário: `LEFT JOIN` mantém a agência sem conta, e `COUNT(c.id_conta)` ignora o `NULL` e dá zero. Com `COUNT(*)`, na letra C, essa agência apareceria com 1. O `WHERE` da letra E elimina justamente quem não tem conta.
