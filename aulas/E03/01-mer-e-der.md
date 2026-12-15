---
topico: 01eed0b07c99fdd9
menu: MER e DER
titulo: Modelo e Diagrama Entidade-Relacionamento
---
## O que focar

1. **Cardinalidade:** ler o relacionamento e saber onde vai a chave estrangeira.
2. **N:N vira uma terceira tabela.** É a cobrança mais comum.
3. **Tipos de atributo** e o que é entidade fraca.

## 1. As peças do modelo

**O que é:** o **MER** é o modelo, a ideia de descrever o mundo com entidades e relacionamentos. O **DER** é o desenho desse modelo.

| Peça | O que representa | Exemplo | Símbolo (Chen) |
|---|---|---|---|
| **Entidade** | Algo sobre o que se guardam dados | Cliente | Retângulo |
| **Atributo** | Uma característica | Nome | Elipse |
| **Relacionamento** | A ligação entre entidades | Cliente *possui* Conta | Losango |

> [!DECORE]
> Entidade **forte** existe sozinha. Entidade **fraca** depende de outra e usa a chave dela: o Dependente só é identificado junto com o Funcionário.

## 2. Tipos de atributo

**O que é:** a classificação de cada característica pelo jeito como é guardada.

| Tipo | Significado | Exemplo |
|---|---|---|
| **Simples** | Não se divide | CPF |
| **Composto** | Divide-se em partes | Endereço: rua, número, CEP |
| **Multivalorado** | Aceita vários valores | Telefones |
| **Derivado** | Calcula-se a partir de outro | Idade, pela data de nascimento |
| **Identificador** | Distingue cada ocorrência | Matrícula |

> [!PEGADINHA]
> Endereço é **composto**; telefone é **multivalorado**. Composto tem partes diferentes; multivalorado tem vários do mesmo.

## 3. Cardinalidade e passagem para tabelas

**O que é:** quantas ocorrências de um lado se ligam a quantas do outro.

| Relação | Exemplo | Como vira tabela |
|---|---|---|
| **1:1** | Pessoa e CNH | Chave estrangeira em um dos lados |
| **1:N** | Agência e Contas | Chave estrangeira no lado **N** |
| **N:N** | Cliente e Conta conjunta | **Tabela de ligação** com as duas chaves |

> [!EXEMPLO]
> Uma conta pode ter vários titulares e um cliente pode ter várias contas. Surge `Titularidade(id_cliente, id_conta, data_inicio)`. O atributo `data_inicio` é **do relacionamento**, por isso mora na tabela de ligação.

> [!DECORE]
> A notação **(mín, máx)** diz dois fatos: mínimo 0 é participação **opcional**; mínimo 1 é **obrigatória**.

## 4. Generalização e especialização

**O que é:** o reaproveitamento de atributos entre entidades parecidas, como uma herança.

- **Generalização** sobe: junta Conta Corrente e Poupança em **Conta**.
- **Especialização** desce: divide Conta em Corrente e Poupança.
- **Total × parcial:** na total, toda conta precisa ser de algum subtipo.
- **Disjunta × sobreposta:** na disjunta, a conta é de um só subtipo.

# Questões

### FCC 2018 | TRT 6ª Região, Analista Judiciário, Tecnologia da Informação, questão 31

Considere hipoteticamente a existência de empresas que terceirizam o fornecimento de Recursos Humanos a outras empresas. Cada funcionário pode ser cadastrado em várias dessas empresas terceirizadas, nos mesmos cargos ou em cargos diferentes. Um modelo abstrato de dados dessa relação entre Empresa_Terceirizada_RH e Funcionario é mostrado abaixo.

| Funcionario | Relação | Empresa_Terceirizada_RH |
|---|---|---|
| `idFuncionario INT` (chave) | n:m | `idEmpresaRH INT` (chave) |
| `nomeFuncionario VARCHAR(65)` | | `nomeEmpresaRH VARCHAR(50)` |
| `telefoneFuncionario VARCHAR(20)` | | |
| `cargoFuncionario VARCHAR(45)` | | |

Para um Analista especializado em Tecnologia da Informação implementar o modelo mostrado na figura, em um Sistema Gerenciado de Banco de Dados relacional, terá que

(A) utilizar a linguagem SQL, adicionando o parâmetro `CROSS REFERENCES` à instrução `CREATE TABLE` na criação de ambas as tabelas para estabelecer a relação n:m entre elas.
(B) excluir o campo `cargoFuncionario` da tabela `Funcionario` e inserir na tabela `Empresa_Terceirizada_RH`, pois o cargo é cadastrado quando o funcionário faz a inscrição na empresa terceirizada.
(C) criar uma tabela de ligação entre `Empresa_Terceirizada_RH` e `Funcionario`, fragmentando o relacionamento n:m em dois relacionamentos 1:n e colocando o campo `cargoFuncionario` como atributo simples nessa tabela de ligação.
(D) criar uma tabela de ligação entre `Empresa_Terceirizada_RH` e `Funcionario`, fragmentando o relacionamento n:m em dois relacionamentos 1:1, já que não é possível implementar a relação n:m em bancos de dados relacionais.
(E) excluir o atributo `cargoFuncionario`, pois cada funcionário poderá ter um cargo diferente em cada empresa terceirizada onde se cadastrar.
Gabarito: C
Comentário: N:N sempre vira uma tabela de ligação, com dois relacionamentos 1:N. Como o cargo muda conforme a empresa, ele pertence ao relacionamento e vai para essa tabela.

### FCC 2024 | Prefeitura de Jaboatão dos Guararapes

Uma prefeitura está criando um banco de dados para gerenciar suas transações e contas de cidadãos. Para assegurar a precisão dos dados, implementaram várias regras para restringir os valores inseridos nas tabelas, como valores não nulos para certas colunas e correspondência entre chaves estrangeiras e primárias. Considerando o modelo de dados relacional, no contexto descrito, uma restrição de integridade

(A) assegura a conformidade dos dados com regras específicas, como a unicidade e a validade dos valores.
(B) assegura que as transações sejam revertidas em caso de falha, sendo as informações de erros armazenadas em logs de auditoria.
(C) impede a criação de índices na tabela e chaves primárias compostas na tabela ou multivaloradas.
(D) impede a atualização de qualquer registro no banco de dados sem uso de assinatura digital.
(E) garante que todos os usuários tenham os mesmos privilégios de acesso provendo unicidade de acesso e transparência.
Gabarito conferido: A
Comentário: restrição de integridade é regra sobre os dados: chave primária, chave estrangeira, `NOT NULL`, `UNIQUE` e `CHECK`. Reverter transação é papel do controle de transações.

### Inédita

No modelo de um banco, cada agência tem várias contas, e cada conta pertence a uma única agência. Na passagem para o modelo relacional, a chave estrangeira deve ficar

(A) na tabela de agências, apontando para a conta.
(B) na tabela de contas, apontando para a agência.
(C) nas duas tabelas, uma apontando para a outra.
(D) em uma tabela de ligação entre agências e contas.
(E) na tabela de agências, como atributo multivalorado.
Gabarito: B
Comentário: em 1:N, a chave estrangeira fica no lado N. Cada conta guarda o código da sua agência. Tabela de ligação é para N:N.

### Inédita

Em um sistema de recursos humanos, os dependentes de um funcionário são numerados 1, 2, 3 e assim por diante, recomeçando a cada funcionário. Um dependente só é identificado quando se informa também a matrícula do funcionário. Nesse modelo, Dependente é

(A) um atributo derivado da entidade Funcionário.
(B) uma entidade associativa entre dois funcionários.
(C) uma especialização da entidade Funcionário.
(D) um atributo composto da entidade Funcionário.
(E) uma entidade fraca em relação a Funcionário.
Gabarito: E
Comentário: a numeração do dependente se repete entre funcionários. Como ele precisa da chave de outra entidade para ser identificado, é uma entidade fraca.

### Inédita

Considere os atributos de Cliente: I. idade, obtida a partir da data de nascimento; II. endereço, formado por rua, número e CEP; III. e-mails, podendo haver vários. Eles são, respectivamente,

(A) derivado, composto e multivalorado.
(B) derivado, multivalorado e composto.
(C) composto, derivado e multivalorado.
(D) simples, composto e identificador.
(E) multivalorado, composto e derivado.
Gabarito: A
Comentário: a idade se calcula (derivado), o endereço se divide em partes (composto) e os e-mails são vários valores do mesmo tipo (multivalorado).

### Inédita

Uma entidade Conta foi especializada em ContaCorrente e ContaPoupanca, com restrição **total** e **disjunta**. Isso significa que cada conta

(A) pode não pertencer a nenhum dos dois subtipos.
(B) pode pertencer aos dois subtipos ao mesmo tempo.
(C) deve pertencer aos dois subtipos ao mesmo tempo.
(D) deve pertencer a exatamente um dos dois subtipos.
(E) só pertence a um subtipo se não tiver titular.
Gabarito: D
Comentário: total obriga a pertencer a algum subtipo. Disjunta proíbe pertencer a mais de um. Juntas, resultam em exatamente um.
