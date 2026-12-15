---
topico: b723903ce78410e0
menu: PL/pgSQL e PostgreSQL
titulo: PL/pgSQL e PostgreSQL 14/15
---
## O que focar

1. **Escrever e chamar uma função:** `$$`, `LANGUAGE plpgsql`, `SELECT funcao()`.
2. **Trigger em duas partes:** a função e o gatilho.
3. **MVCC e `VACUUM`:** por que sobra "lixo" e quem limpa.

## 1. Funções em PL/pgSQL

**O que é:** a linguagem de programação do PostgreSQL. O corpo vai entre `$$`, que evita ter de duplicar as aspas simples.

```sql
CREATE FUNCTION saldo_total(p_cliente INT) RETURNS NUMERIC AS $$
DECLARE
  total NUMERIC;
BEGIN
  SELECT SUM(saldo) INTO total FROM conta WHERE id_cliente = p_cliente;
  RETURN total;
END;
$$ LANGUAGE plpgsql;
```

| Objeto | Como chamar |
|---|---|
| **Function** | `SELECT saldo_total(10);` |
| **Procedure** | `CALL fechar_dia();` |
| **Bloco anônimo** | `DO $$ BEGIN ... END $$;` |

> [!PEGADINHA]
> `CALL` é só para **procedure**. Só a procedure pode dar `COMMIT` por dentro.

## 2. Trigger em duas partes

**O que é:** no PostgreSQL, o gatilho chama uma função separada, que devolve `TRIGGER`.

```sql
CREATE FUNCTION marca_data() RETURNS TRIGGER AS $$
BEGIN
  NEW.atualizado_em := now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_conta BEFORE UPDATE ON conta
FOR EACH ROW EXECUTE FUNCTION marca_data();
```

> [!DECORE]
> `NEW` é a linha nova e `OLD`, a antiga. Aqui são **sem** dois-pontos; no Oracle, `:NEW` e `:OLD`.

## 3. MVCC e VACUUM

**O que é:** MVCC é o controle de concorrência por **várias versões**. Um `UPDATE` não altera a linha: cria uma versão nova e deixa a antiga.

- Vantagem: quem **lê não bloqueia** quem escreve, e quem escreve não bloqueia quem lê.
- Custo: sobram versões mortas ocupando espaço.

| Comando | Faz |
|---|---|
| `VACUUM` | Libera o espaço das versões mortas para **reuso** |
| `VACUUM FULL` | Encolhe o arquivo, mas **trava** a tabela |
| `ANALYZE` | Atualiza as **estatísticas** do otimizador |
| `EXPLAIN ANALYZE` | **Executa** a consulta e mostra o plano real |

> [!PEGADINHA]
> O `VACUUM` comum **não devolve** o espaço ao sistema operacional, em regra. Quem faz isso é o `FULL`. O *autovacuum* roda sozinho.

## 4. JSONB e outros recursos

**O que é:** `JSONB` guarda JSON em formato **binário**, que aceita índice **GIN** e busca rápida.

| Recurso | Para quê |
|---|---|
| `dados -> 'uf'` | Pega o campo como **JSON** |
| `dados ->> 'uf'` | Pega o campo como **texto** |
| `dados @> '{"uf":"ES"}'` | Testa se **contém** |
| `RETURNING *` | Mostra as linhas que acabou de inserir |
| `SERIAL` | Número automático |
| `CURRENT_DATE - INTERVAL '3 month'` | Conta com datas |

> [!DECORE]
> Uma seta traz **JSON**, duas pontas (`->>`) trazem **texto**. `JSON` guarda o texto original; `JSONB` é binário e mais rápido para consultar.

# Questões

### FCC 2025 | TRT 15ª Região, Analista Judiciário, Tecnologia da Informação, questão 22

Considere que exista um banco de dados PostgreSQL aberto e funcionando em condições ideais, e que a tabela `t_processos` exista e esteja corretamente preenchida com valores adequados. Neste contexto, observe a função abaixo.

```sql
CREATE FUNCTION atualizar_status_processo(num_processo VARCHAR) RETURNS INTEGER AS $$
DECLARE
    total INTEGER;
BEGIN
    UPDATE t_processos
    SET status_processo = 'Encerrado'
    WHERE numero_processo = num_processo;
    SELECT COUNT(*) INTO total FROM t_processos WHERE status_processo = 'Encerrado';
    RETURN total;
END;
$$ LANGUAGE plpgsql;
```

Em condições ideais, esta função seria corretamente chamada utilizando-se o comando:

(A) `CALL atualizar_status_processo('12345-67.2023.5.01.0001');`
(B) `EXECUTE atualizar_status_processo('12345-67.2023.5.01.0001');`
(C)
```sql
DO $$
BEGIN
PERFORM atualizar_status_processo('12345-67.2023.5.01.0001');
END;
$$ LANGUAGE plpgsql;
```
(D) `SELECT atualizar_status_processo('12345-67.2023.5.01.0001');`
(E) `EXEC atualizar_status_processo '12345-67.2023.5.01.0001';`
Gabarito: D
Comentário: função se chama com `SELECT`; `CALL` é para procedure. A letra C até roda, mas `PERFORM` descarta o valor retornado, e por isso não foi a resposta da banca.

### FCC 2025 | TRT 1ª Região, Analista Judiciário, Tecnologia da Informação, questão 39

Um Tribunal Regional do Trabalho deseja consultar a quantidade de audiências realizadas nos últimos 3 meses para o tipo de processo trabalhista 'RESCISÃO CONTRATUAL'. Em um banco de dados PostgreSQL, aberto e funcionando em condições ideais, a consulta é obtida usando-se o comando:

(A)
```sql
SELECT COUNT(*)
FROM audiencias
WHERE tipo_processo = 'RESCISÃO CONTRATUAL'
AND data_audiencia >= MAKE_INTERVAL(months := 3);
```
(B)
```sql
SELECT COUNT(*)
FROM audiencias
WHERE tipo_processo = 'RESCISÃO CONTRATUAL'
AND data_audiencia >= CURRENT_DATE - INTERVAL '3 MONTH';
```
(C)
```sql
SELECT COUNT(*) AS total
FROM audiencias
WHERE tipo_processo = 'RESCISÃO CONTRATUAL'
AND data_audiencia >= CURRENT_DATE - '90 DAYS';
```
(D)
```sql
SELECT COUNT(*)
FROM audiencias
WHERE tipo_processo = 'RESCISÃO CONTRATUAL'
AND data_audiencia >= NOWDATE() - INTERVAL '3 MONTH';
```
(E)
```sql
SELECT COUNT(*)
FROM audiencias
WHERE tipo_processo = 'RESCISÃO CONTRATUAL'
AND data_audiencia >= DATE_TRUNC('MONTH', NOW()) - '3 MONTHS';
```
Gabarito: B
Comentário: data menos intervalo dá outra data, que pode ser comparada. A letra A compara data com intervalo. `NOWDATE()` não existe. A letra E partiria do início do mês, e não do dia de hoje.

### FCC 2022 | TRT 22ª Região, Analista Judiciário, Tecnologia da Informação, questão 26

Considere que um Analista está trabalhando em um banco de dados PostgreSQL aberto e funcionando em condições ideais. O Analista inseriu a seguinte sequência de comandos, com as lacunas **I** e **II**:

```text
DROP TABLE __I__ TRTContatos;
CREATE TABLE TRTContatos (
    cod serial PRIMARY KEY,
    orgao VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    descricao VARCHAR(255)
);
INSERT INTO
    TRTContatos (orgao, email)
VALUES
    ('Ouvidoria','ouvidoria@trt22.jus.br'),
    ('Escola Judicial','ejud@trt22.jus.br'),
    ('Corregedoria','secor@trt22.jus.br')
__II__ ;
```

É correto afirmar que

(A) haverá erro, pois não é possível fazer inserção de múltiplas linhas em tabelas do PostgreSQL.
(B) haverá erro devido ao fato de as 3 linhas a serem inseridas na tabela `TRTContatos` não terem os 4 campos informados em `CREATE TABLE`.
(C) I deve ser preenchido com `IF EXISTS` e II deve ser preenchido com `RETURNING *` para que as linhas inseridas sejam apresentadas.
(D) I deve ser preenchido com `ALL ROWS` e II deve ficar sem nenhum preenchimento.
(E) faltou um `_` entre `cod` e `serial`, pois o certo seria `cod_serial PRIMARY KEY`.
Gabarito: C
Comentário: `IF EXISTS` evita erro se a tabela não existir. `RETURNING *` mostra o que foi inserido. `cod` é preenchido pelo `serial` e `descricao` aceita nulo, então não há erro.

### FCC 2021 | TJ-SC, Analista de Sistemas, questão 25

No PostgreSQL, para fazer backup full de todo o cluster, incluindo schemas, bancos de dados, tabelas, templates, usuários e roles, assim como suas permissões, utiliza-se o comando cuja sintaxe está abaixo:

```text
<comando> -p <porta> -U <usuario> -h <host> -f <path/nome_arquivo_backup>
```

Na sintaxe apresentada, `<comando>` refere-se à

(A) SQL-dump.
(B) pg_dump.
(C) psql.
(D) pg_dumpall.
(E) pg_rmain.
Gabarito: D
Comentário: `pg_dumpall` copia o cluster inteiro, com usuários e permissões. `pg_dump` copia **um** banco de dados.

### FCC 2023 | MPE-PB (tuning)

Considere a prática de tuning no PostgreSQL 14. Na criação do banco de dados e especialmente na criação das consultas, é muito importante atentar para um bom planejamento, normalização e consultas otimizadas. Para tanto, é importante e adequada a orientação obtida com o uso do recurso combinado

(A) `SELECT DISTINCT`.
(B) `EXPLAIN ANALYZE`.
(C) `ANALYZE WHEN`.
(D) `ORDER BY INDEX`.
(E) `EXPLAIN AVERAGE`.
Gabarito conferido: B
Comentário: `EXPLAIN` mostra o plano da consulta. Com `ANALYZE`, ela é executada de verdade e aparecem os tempos reais.

### FCC 2023 | TRT 18ª Região

Em um banco de dados PostgreSQL 13 aberto e funcionando em condições ideais, deseja-se criar a tabela `Tab_TRT18` utilizando o comando `SELECT`, com o valor 1 no campo `Vara`, o valor Juiz1 no campo `NomeJuiz` e o valor vt1goiania@trt18.jus.br no campo `Email`. O comando correto é:

(A) `SELECT Vara AS 1, NomeJuiz AS 'Juiz1', Email AS 'vt1goiania@trt18.jus.br' INTO Tab_TRT18;`
(B) `SELECT 1 AS Vara, 'Juiz1' AS NomeJuiz, 'vt1goiania@trt18.jus.br' AS Email INTO Tab_TRT18;`
(C) `SELECT INTO Tab_TRT18 (1 AS Vara, 'Juiz1' AS NomeJuiz, 'vt1goiania@trt18.jus.br' AS Email);`
(D) `SELECT INTO Tab_TRT18 Vara AS 1, NomeJuiz AS 'Juiz1', Email AS 'vt1goiania@trt18.jus.br';`
(E) `SELECT VALUES (1 AS Vara, 'Juiz1' AS NomeJuiz, 'vt1goiania@trt18.jus.br' AS Email) INTO Tab_TRT18;`
Gabarito conferido: B
Comentário: é sempre **valor `AS` nome**, nunca o contrário. O `INTO` depois das colunas cria a tabela com o resultado.

### Inédita

No PostgreSQL, uma tabela sofre milhares de `UPDATE` por hora e seu arquivo cresce, embora a quantidade de linhas não mude. A causa desse crescimento e o comando que torna o espaço reutilizável, sem travar leituras e gravações, são, respectivamente,

(A) as versões antigas das linhas mantidas pelo MVCC e o `VACUUM`.
(B) o uso do tipo `JSONB` e o `VACUUM FULL`.
(C) as versões antigas das linhas mantidas pelo MVCC e o `ANALYZE`.
(D) o bloqueio das linhas lidas e o `EXPLAIN ANALYZE`.
(E) a falta de chave primária e o `TRUNCATE`.
Gabarito: A
Comentário: cada `UPDATE` cria uma nova versão e deixa a antiga. O `VACUUM` libera esse espaço para reuso. O `ANALYZE` só atualiza estatísticas, e o `VACUUM FULL` trava a tabela.

### Inédita

Sobre a criação de gatilhos no PostgreSQL 14, é correto afirmar que

(A) o código é escrito dentro do próprio `CREATE TRIGGER`, sem função.
(B) a função do gatilho deve ser agrupada em um *package*.
(C) a função chamada pelo gatilho é declarada com `RETURNS TRIGGER`.
(D) os valores são acessados por `:NEW` e `:OLD`, com dois-pontos.
(E) o gatilho só pode disparar depois do evento, nunca antes.
Gabarito: C
Comentário: no PostgreSQL, a função vem separada e devolve `TRIGGER`. Código dentro do gatilho, *package* e `:NEW` são do Oracle. Existe `BEFORE` e `AFTER`.

### Inédita

A coluna `dados`, do tipo `JSONB`, contém `{"nome": "Ana", "uf": "ES"}`. A expressão que devolve o valor de `uf` como **texto** é

(A) `dados -> 'uf'`
(B) `dados @> 'uf'`
(C) `dados.uf`
(D) `dados[uf]::JSON`
(E) `dados ->> 'uf'`
Gabarito: E
Comentário: `->>` devolve texto: ES. A seta simples devolve JSON, com aspas: "ES". `@>` testa se um JSON contém outro.
