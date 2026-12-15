---
topico: a6f3558d0ae2d407
menu: Transações
titulo: Transações, ACID e isolamento
---
## O que focar

1. **ACID:** ligar cada letra à situação descrita.
2. **`SAVEPOINT`:** o que sobra depois do `ROLLBACK TO`.
3. **Tabela de isolamento:** qual nível evita qual problema.

## 1. O que é uma transação

**O que é:** um conjunto de operações que vale por inteiro ou não vale. Transferir R$ 100 é debitar de um **e** creditar no outro: não pode parar no meio.

| Comando | Efeito |
|---|---|
| `COMMIT` | Confirma e encerra |
| `ROLLBACK` | Desfaz tudo e encerra |
| `SAVEPOINT p1` | Marca um ponto de retorno |
| `ROLLBACK TO p1` | Desfaz só o que veio **depois** de p1 |

> [!PEGADINHA]
> `ROLLBACK TO p1` **não encerra** a transação. O que veio antes do ponto continua valendo, à espera do `COMMIT`.

## 2. ACID

**O que é:** as quatro garantias de uma transação.

| Letra | Garante que | Pista no enunciado |
|---|---|---|
| **Atomicidade** | É tudo ou nada | "se uma parte falhar, desfaz tudo" |
| **Consistência** | As regras continuam válidas | "de um estado válido a outro" |
| **Isolamento** | Uma não atrapalha a outra | "transações simultâneas", "bloqueio" |
| **Durabilidade** | Confirmou, não se perde | "mesmo após queda de energia" |

> [!DECORE]
> **Lock** (bloqueio) serve ao **isolamento**. **Log** serve à **atomicidade** e à **durabilidade**.

## 3. Problemas de concorrência

**O que é:** o que pode dar errado quando duas transações rodam juntas.

| Problema | O que acontece |
|---|---|
| **Leitura suja** | Lê um dado que o outro ainda **não confirmou** |
| **Leitura não repetível** | Lê a mesma **linha** duas vezes e o valor mudou |
| **Fantasma** | Repete a consulta e surgem **linhas novas** |

> [!PEGADINHA]
> Não repetível é **alteração** de uma linha já lida. Fantasma é **inclusão ou exclusão** de linhas no conjunto.

## 4. Níveis de isolamento

**O que é:** o quanto uma transação enxerga da outra. Mais isolamento é mais segurança e menos velocidade.

| Nível | Suja | Não repetível | Fantasma |
|---|---|---|---|
| *Read Uncommitted* | Pode | Pode | Pode |
| *Read Committed* | Não | Pode | Pode |
| *Repeatable Read* | Não | Não | Pode |
| *Serializable* | Não | Não | Não |

> [!DECORE]
> A cada nível some um problema, nesta ordem: **suja, não repetível, fantasma**.

> [!ATENCAO]
> A tabela é a do padrão SQL. **Oracle** e **PostgreSQL** usam *Read Committed* como padrão, e nenhum dos dois permite leitura suja.

# Questões

### FCC 2018 | TRT 6ª Região, Analista Judiciário, Tecnologia da Informação, questão 36

Em um banco de dados PostgreSQL aberto e em condições ideais, um Analista especializado em Tecnologia da Informação executou as instruções abaixo em uma tabela chamada `funcionario`.

```sql
BEGIN;
UPDATE funcionario SET salario = salario - 1000.00
  WHERE nome = 'João';
SAVEPOINT ps1;
UPDATE funcionario SET salario = salario + 1000.00
  WHERE nome = 'Paulo';
-- lacuna I
UPDATE salario SET salario = salario + 1000.00
  WHERE nome = 'Marcos';
COMMIT;
```

Na segunda instrução UPDATE, o Analista aumentou o salário do funcionário Paulo em 1000.00, quando deveria aumentar o salário do funcionário Marcos nesse valor. Para cancelar a operação realizada, a lacuna I deve ser preenchida pela instrução

(A) `CANCEL OPERATION;`
(B) `RESTORE TO ps1;`
(C) `CANCEL UPDATE;`
(D) `ROLLBACK -1;`
(E) `ROLLBACK TO ps1;`
Gabarito: E
Comentário: volta-se ao ponto `ps1`. O aumento de Paulo é desfeito e o desconto de João, feito antes do ponto, continua. O nome `salario` no terceiro `UPDATE` está assim na prova original.

### FGV 2021 | Banestes, Analista em TI, Desenvolvimento de Sistemas, questão 37

Considere a propriedade de Isolamento das transações ACID nos sistemas gerenciadores de bancos de dados. Um mecanismo usualmente empregado para garantir a integridade dos dados em operações concorrentes atua por meio de operações de:

(A) Cache;
(B) Commit;
(C) Lock;
(D) Logging;
(E) SyncPoint.
Gabarito: C
Comentário: o bloqueio (*lock*) impede que outra transação mexa no dado ao mesmo tempo. *Logging* protege contra falhas, o que é atomicidade e durabilidade.

### FCC 2023 | MPE-PB (savepoint)

Em uma transação Oracle, uma analista criou um ponto de salvamento chamado `pontoA` e inseriu 3 novos advogados na tabela `Advogado`. Em seguida, criou um ponto de salvamento chamado `pontoB` e inseriu mais 2 advogados. Se esta analista quiser reverter a inserção dos 2 últimos advogados, mantendo somente as 3 primeiras inserções, ela poderá utilizar o comando

(A) `ROLLBACK TRANSACTION UNTIL pontoB;`
(B) `RESTORE DATABASE to pontoB;`
(C) `ROLLBACK TO pontoB;`
(D) `RESTORE TRANSACTION TO pontoB;`
(E) `ROLLBACK UNTIL pontoB WITH REVERT STATE;`
Gabarito conferido: C
Comentário: `ROLLBACK TO pontoB` desfaz o que veio depois de B. Voltar ao `pontoA` apagaria as 5 inserções.

### Inédita

Durante uma transferência, o sistema debitou a conta de origem e caiu antes de creditar a conta de destino. Ao voltar, o banco de dados desfez o débito. A propriedade que exige esse comportamento é a

(A) atomicidade.
(B) consistência eventual.
(C) durabilidade.
(D) disponibilidade.
(E) escalabilidade.
Gabarito: A
Comentário: a operação ficou pela metade, então nada pode valer: tudo ou nada. A durabilidade só protege o que já teve `COMMIT`.

### Inédita

Uma transação T1 consulta as contas com saldo acima de R$ 10.000 e obtém 8 linhas. Outra transação inclui uma conta nessa faixa e confirma. T1 repete a consulta e obtém 9 linhas. Pelo padrão SQL, o menor nível de isolamento que **impede** esse fenômeno é

(A) *Read Uncommitted*.
(B) *Read Committed*.
(C) *Repeatable Read*.
(D) *Serializable*.
(E) *Snapshot Committed*.
Gabarito: D
Comentário: surgiu uma linha nova: é leitura fantasma. No padrão SQL, só o *Serializable* a impede. *Repeatable Read* protege as linhas já lidas.

### Inédita

Considere a sequência executada em uma tabela `t` vazia, com uma coluna `n`:

```sql
BEGIN;
INSERT INTO t VALUES (1);
SAVEPOINT a;
INSERT INTO t VALUES (2);
SAVEPOINT b;
INSERT INTO t VALUES (3);
ROLLBACK TO a;
INSERT INTO t VALUES (4);
COMMIT;
```

Ao final, a tabela `t` contém os valores

(A) 1, 2 e 4.
(B) 1 e 4.
(C) 1, 2, 3 e 4.
(D) apenas 4.
(E) apenas 1.
Gabarito: B
Comentário: voltar ao ponto `a` desfaz o 2 e o 3, e o ponto `b` deixa de existir. O 1 veio antes e fica. A transação continua aberta, então o 4 entra normalmente.
