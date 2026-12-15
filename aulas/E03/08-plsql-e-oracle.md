---
topico: 11981865d92419fa
menu: PL/SQL e Oracle 19c
titulo: PL/SQL e Oracle 19c
---
## O que focar

1. **Estrutura do bloco:** `DECLARE`, `BEGIN`, `EXCEPTION`, `END`.
2. **Procedure × function × trigger × package.**
3. **Funções do Oracle:** `NVL`, `TO_CHAR`, `SYSDATE`, `ADD_MONTHS`. A FCC cobra muito.

## 1. Bloco anônimo

**O que é:** PL/SQL é a linguagem de programação do Oracle, que soma variáveis, `IF` e laços à SQL. Um bloco **anônimo** não tem nome e não fica gravado.

```sql
DECLARE
  v_nome  cliente.nome%TYPE;   -- mesmo tipo da coluna
  v_linha cliente%ROWTYPE;     -- a linha inteira
BEGIN
  SELECT nome INTO v_nome FROM cliente WHERE id = 1;
  DBMS_OUTPUT.PUT_LINE(v_nome);
EXCEPTION
  WHEN NO_DATA_FOUND THEN
    DBMS_OUTPUT.PUT_LINE('Não encontrado');
END;
```

> [!DECORE]
> `%TYPE` copia o tipo de **uma coluna**. `%ROWTYPE` copia a **linha toda**. Se a tabela mudar, a variável acompanha.

> [!PEGADINHA]
> `SELECT INTO` precisa trazer **uma** linha. Nenhuma: `NO_DATA_FOUND`. Mais de uma: `TOO_MANY_ROWS`. Só `BEGIN` e `END` são obrigatórios.

## 2. Objetos gravados no banco

**O que é:** código com nome, guardado e reaproveitado.

| Objeto | Marca | Como roda |
|---|---|---|
| **Procedure** | Executa uma ação; devolve por parâmetros `OUT` | `EXEC nome` ou dentro de um bloco |
| **Function** | **Retorna** um valor (`RETURN`) | Dentro de um `SELECT` |
| **Trigger** | Dispara **sozinha** em um evento | Em `INSERT`, `UPDATE`, `DELETE` |
| **Package** | **Agrupa** procedures e functions | `pacote.nome` |

- Trigger `FOR EACH ROW` roda por linha e enxerga `:NEW` e `:OLD`.
- O package tem duas partes: **especificação** (o que é público) e **corpo** (o código).

## 3. Cursores

**O que é:** um ponteiro para percorrer linha a linha uma consulta que traz várias.

| Passo | Comando |
|---|---|
| 1 | `CURSOR c IS SELECT ...` |
| 2 | `OPEN c` |
| 3 | `FETCH c INTO v` |
| 4 | `EXIT WHEN c%NOTFOUND` |
| 5 | `CLOSE c` |

> [!DECORE]
> O laço `FOR r IN c LOOP` abre, lê e fecha **sozinho**.

## 4. Funções que a FCC cobra

**O que é:** funções prontas do Oracle, campeãs de questão.

| Função | Faz |
|---|---|
| `NVL(a, b)` | Se `a` for nulo, devolve `b` |
| `COALESCE(a, b, c)` | O primeiro não nulo. É do **padrão SQL** |
| `TO_CHAR`, `TO_DATE` | Converte para texto, para data |
| `ROUND(x, 0)`, `TRUNC(x)` | Arredonda, corta |
| `SUBSTR(t, 1, 3)` | Pedaço do texto, a partir da posição **1** |
| `REPLACE(t, 'a', 'b')` | Troca um trecho |
| `SYSDATE` | Data e hora atuais |
| `ADD_MONTHS(d, -12)` | Soma ou tira meses |
| `MONTHS_BETWEEN(d1, d2)` | Meses entre duas datas |

> [!PEGADINHA]
> Texto usa aspas **simples**. Aspas **duplas** são para o apelido da coluna: `"Salário Reajustado"`.

# Questões

### FCC 2025 | TRT 1ª Região, Analista Judiciário, Tecnologia da Informação, questão 40

Um Analista de um Tribunal Regional do Trabalho foi solicitado a consultar os benefícios concedidos a funcionários de diferentes empresas e apresentar a quantidade total de benefícios pagos por empresa para aquelas que tenham concedido mais de 5 benefícios nos últimos 12 meses. Utilizando um banco de dados Oracle 19c, aberto e em condições ideais, o comando que faz a consulta é:

(A)
```sql
SELECT empresa, COUNT(*) AS total_beneficios
FROM beneficios
WHERE data_concessao BETWEEN SYSDATE AND SYSDATE - 365
GROUP BY empresa
HAVING COUNT(*) > 5;
```
(B)
```sql
SELECT empresa, COUNT(*) AS total_beneficios
FROM beneficios
WHERE data_concessao <= ADD_MONTHS(SYSDATE, -12)
GROUP BY empresa
HAVING COUNT( ) > 5;
```
(C)
```sql
SELECT empresa, COUNT(*) AS total_beneficios
FROM beneficios
WHERE data_concessao >= ADD_MONTHS(TRUNC(SYSDATE), -12)
GROUP BY empresa
HAVING COUNT(*) > 5;
```
(D)
```sql
SELECT empresa, COUNT(*) AS total_beneficios
FROM beneficios
WHERE EXTRACT(YEAR FROM data_concessao) := EXTRACT(YEAR FROM SYSDATE) - 1
GROUP BY empresa
HAVING COUNT(*) > 5;
```
(E)
```sql
SELECT empresa, SUM(beneficio) AS total_beneficios
FROM beneficios
WHERE data_concessao >= ADD_MONTHS(SYSDATE, -12)
GROUP BY empresa
HAVING SUM(beneficio) > 5;
```
Gabarito: C
Comentário: `ADD_MONTHS(..., -12)` volta 12 meses, e `>=` pega dali para cá. A letra A inverte o `BETWEEN`, que exige o menor primeiro. A B pega o período anterior. A E soma em vez de contar.

### FCC 2025 | TRT 1ª Região, Analista Judiciário, Tecnologia da Informação, questão 38

Considere o seguinte trecho de código em PL/SQL:

```sql
SELECT nome, FLOOR(MONTHS_BETWEEN(SYSDATE, data_admissao) / 12) AS anos_servico,
       MOD(MONTHS_BETWEEN(SYSDATE, data_admissao), 12) AS meses_servico
FROM funcionarios
WHERE status = 'Ativo';
```

Ao ser executado em condições ideais, este comando

(A) erra ao calcular o tempo de serviço, pois deveria ter sido usado `EXTRACT(YEAR FROM SYSDATE) - EXTRACT(YEAR FROM data_admissao)`, uma vez que `EXTRACT` já retorna a diferença correta de anos e meses.
(B) erra ao calcular o tempo de serviço, pois deveria ter sido usado `DATEDIFF(YEAR, data_admissao, SYSDATE)`, que retorna diretamente os anos completos.
(C) calcula o tempo de serviço dos funcionários ativos somando diretamente os meses obtidos pela função `MONTHS_BETWEEN`, sem necessidade de divisão ou modulação.
(D) calcula o tempo de serviço dos funcionários ativos, obtendo a diferença total de meses entre a data atual `SYSDATE` e `data_admissao`, convertendo os valores em anos e meses utilizando `FLOOR` e `MOD`.
(E) erra ao calcular o tempo de serviço, pois deveria ter sido utilizado apenas `ROUND(MONTHS_BETWEEN(SYSDATE, data_admissao) / 12)`, pois não há necessidade de calcular separadamente os anos e meses.
Gabarito: D
Comentário: o total de meses dividido por 12, arredondado para baixo, dá os anos. O resto da divisão (`MOD`) dá os meses que sobram. `DATEDIFF` não existe no Oracle.

### FCC 2018 | TRT 6ª Região, Analista Judiciário, Tecnologia da Informação, questão 34

Considere a existência de uma tabela chamada `Funcionario` que possui diversos campos, dentre eles o campo `nome`, que aceita cadeia de caracteres, e o campo `comissao`, que aceita números reais. No Oracle, para exibir o nome de todos os funcionários e suas respectivas comissões, de forma que se o funcionário não receber comissão apareça 'Sem comissão', utiliza-se a instrução SQL

(A) `SELECT nome, VRF((comissao,null),'Sem comissão') FROM Funcionario;`
(B) `SELECT nome, NVL((comissao,null),'Sem comissão') FROM Funcionario;`
(C) `SELECT nome, NVL(TO_CHAR(comissao),'Sem comissão') FROM Funcionario;`
(D) `SELECT nome, ISNULL(comissao,'Sem comissão') FROM Funcionario;`
(E) `SELECT nome, GET((comissao,null),'Sem comissão') FROM Funcionario;`
Gabarito: C
Comentário: `NVL` troca o nulo, mas os dois valores precisam ser do mesmo tipo. Por isso o número vira texto com `TO_CHAR` antes.

### FCC 2021 | TJ-SC, Analista de Sistemas, questão 23

No Oracle `NVL(expr1, expr2)` retornará `expr2` quando `expr1` for nula. Enquanto a função `NVL` é específica do Oracle, uma função com certa similaridade retorna a primeira expressão não nula entre os argumentos fornecidos e pode ser utilizada em outros SGBDs compatíveis com o padrão ANSI SQL-92. Trata-se da função

(A) `SWITCH`.
(B) `MERGE`.
(C) `TRUNCATE`.
(D) `PREPARE`.
(E) `COALESCE`.
Gabarito: E
Comentário: `COALESCE` aceita vários argumentos e devolve o primeiro que não for nulo. Vale no Oracle, no PostgreSQL e em outros.

### FCC 2022 | TRT 22ª Região, Analista Judiciário, Tecnologia da Informação, questão 25

Considere que em um banco de dados Oracle 19c, aberto e funcionando em condições ideais, exista a tabela `TRTVaras`:

| CodCidade | Jurisdicao |
|---|---|
| 32 | Picos |
| 11 | Teresina |
| 21 | Parnaíba |
| 17 | Teresina |
| 33 | Picos |
| 25 | Parnaíba |

Para que as cidades cujos `CodCidade` comecem com 2 tenham a `Jurisdicao` alterada de Parnaíba para Teresina, deve-se utilizar o seguinte comando PL/SQL:

(A) `UPDATE TRTVaras SET Jurisdicao = 'Teresina' WHERE REGEXP_LIKE (CodCidade, '2%');`
(B) `UPDATE TRTVaras SET Jurisdicao = "Teresina" WHERE LIKE (CodCidade, "2%");`
(C) `UPDATE TRTVaras WHERE Jurisdicao = 'Parnaíba' SET INTO 'Teresina';`
(D) `UPDATE TRTVaras WHERE REGEXP_LIKE (CodCidade, '^2(*)' SET Jurisdicao = 'Teresina');`
(E) `UPDATE TRTVaras SET Jurisdicao = 'Teresina' WHERE REGEXP_LIKE (CodCidade, '^2(*)');`
Gabarito: E
Comentário: a ordem é `UPDATE`, `SET`, `WHERE`. Em expressão regular, `^2` significa "começa com 2". O `%` da letra A só é curinga no `LIKE`.

### FCC 2017 | TRF 5ª Região, Analista Judiciário, Informática/Desenvolvimento, questão 42

Um Analista de Sistemas foi solicitado a criar uma tabela chamada `processo` em um banco de dados Oracle aberto e em condições ideais. Nesta tabela, se nenhum valor for fornecido para o campo `data_abertura`, quando se utilizar a instrução `INSERT` a data do sistema deve ser automaticamente inserida. Para fazer isso, o Analista deve utilizar a instrução `CREATE TABLE processo(processo_no NUMBER(10), data_abertura`

(A) `DATE DEFAULT SYSDATE);`
(B) `DATETIME DEFAULT SYSTEMDATE);`
(C) `DATE WITH SYSDATE AS DEFAULT);`
(D) `DATE DEFAULTVALUE SYSDATE);`
(E) `DATE SYSDATE('default'));`
Gabarito: A
Comentário: `DEFAULT` define o valor usado quando nada é informado, e `SYSDATE` é a data atual. `DATETIME` não é um tipo do Oracle.

### FCC 2023 | MPE-PB (evento de exclusão)

Um analista deseja executar um procedimento previamente armazenado em um banco de dados, quando da ocorrência de um evento SQL do tipo delete. Essa execução está corretamente relacionada ao conceito de

(A) Broker.
(B) Instanciação.
(C) Trigger.
(D) Generalização.
(E) Docker.
Gabarito conferido: C
Comentário: código que dispara sozinho quando acontece um evento na tabela é a trigger (gatilho).

### Inédita

Em um bloco PL/SQL, deseja-se declarar uma variável que guarde uma **linha completa** da tabela `conta`, acompanhando futuras mudanças nas colunas. A declaração correta é

(A) `v_conta conta%TYPE;`
(B) `v_conta conta%ROWTYPE;`
(C) `v_conta ROW OF conta;`
(D) `v_conta conta.saldo%TYPE;`
(E) `v_conta TABLE(conta);`
Gabarito: B
Comentário: `%ROWTYPE` copia a estrutura da linha. `%TYPE` copia o tipo de uma só coluna, como em `conta.saldo%TYPE`.

### Inédita

Considere o bloco abaixo, em que a tabela `cliente` tem 40 clientes da cidade de Vitória.

```sql
DECLARE
  v_nome cliente.nome%TYPE;
BEGIN
  SELECT nome INTO v_nome FROM cliente WHERE cidade = 'Vitória';
END;
```

Ao ser executado, o bloco

(A) grava em `v_nome` o nome do primeiro cliente.
(B) grava em `v_nome` os 40 nomes, separados por vírgula.
(C) gera a exceção `NO_DATA_FOUND`.
(D) gera a exceção `TOO_MANY_ROWS`.
(E) termina sem erro, com `v_nome` nulo.
Gabarito: D
Comentário: `SELECT INTO` aceita exatamente uma linha. Vieram 40, então o erro é `TOO_MANY_ROWS`. Para percorrer várias, usa-se um cursor.

### Inédita

Uma equipe quer reunir, em um único objeto do Oracle, dez procedures e functions ligadas a cobrança, deixando visíveis para os outros sistemas apenas três delas. O recurso adequado é

(A) um package, declarando as três na especificação.
(B) uma trigger, declarando as três como `FOR EACH ROW`.
(C) um cursor, abrindo somente as três necessárias.
(D) um bloco anônimo, gravado com o nome cobrança.
(E) uma view, com uma coluna para cada function.
Gabarito: A
Comentário: o que está na especificação do package é público. O que está só no corpo é privado, usado internamente.
