---
topico: 1b63d0d1b0b65530
menu: Modelagem dimensional
titulo: Modelagem Dimensional (fatos, dimensões, star e snowflake)
---
## O que focar

1. **Fato × dimensão:** o que se mede e por onde se olha.
2. **Estrela × floco de neve:** desnormalizada ou normalizada.
3. **Aditivo, semiaditivo e não aditivo:** o saldo é o exemplo clássico.

## 1. Fato e dimensão

**O que é:** um jeito de organizar dados para **analisar**. No centro fica o que aconteceu; em volta, os ângulos de análise.

| | Tabela fato | Tabela dimensão |
|---|---|---|
| Guarda | **Medidas**: valor, quantidade | **Descrições**: nome, cidade, categoria |
| Responde | Quanto? | Quem? Onde? Quando? O quê? |
| Tamanho | Muitas linhas, poucas colunas | Poucas linhas, muitas colunas |
| Chave | Chaves estrangeiras das dimensões | Chave própria, em geral artificial |

> [!EXEMPLO]
> "Total **transferido** por **agência** e por **mês**": o total é o fato; agência e tempo são dimensões.

> [!DECORE]
> **Granularidade** (ou grão) é o nível de detalhe de cada linha do fato: uma linha por transação ou uma por dia? É a **primeira** coisa a definir depois do processo de negócio.

## 2. Tipos de medida

**O que é:** a classificação da medida conforme ela pode ou não ser somada.

| Tipo | Pode somar em | Exemplo |
|---|---|---|
| **Aditiva** | **Todas** as dimensões | Valor da venda |
| **Semiaditiva** | **Algumas**, menos o tempo | Saldo da conta, estoque |
| **Não aditiva** | **Nenhuma** | Percentual, taxa, preço unitário |

> [!PEGADINHA]
> O saldo de várias contas no mesmo dia pode ser somado. O saldo da mesma conta em vários dias, **não**: R$ 100 na segunda e R$ 100 na terça não são R$ 200.

## 3. Estrela e floco de neve

**O que é:** os dois desenhos possíveis para as dimensões.

| | **Estrela** (*star*) | **Floco de neve** (*snowflake*) |
|---|---|---|
| Dimensões | **Desnormalizadas** | **Normalizadas**, divididas |
| Junções (`JOIN`) | Menos | Mais |
| Consulta | Mais simples e rápida | Mais trabalhosa |
| Repetição de dados | Maior | Menor |

> [!EXEMPLO]
> Na estrela, `Produto` guarda o nome da categoria. No floco de neve, `Produto` aponta para uma tabela `Categoria`.

Quando **várias tabelas fato** dividem as mesmas dimensões, o desenho se chama **constelação** de fatos.

## 4. Dimensões que mudam

**O que é:** as *Slowly Changing Dimensions* (SCD). O cliente mudou de cidade: o que fazer com o dado antigo?

| Tipo | Ação | Guarda histórico? |
|---|---|---|
| **1** | **Sobrescreve** | Não |
| **2** | Cria uma **nova linha** | **Sim**, completo |
| **3** | Cria uma **nova coluna** com o valor anterior | Só o anterior |

> [!DECORE]
> Dimensão **conformada** é a compartilhada por vários fatos com o mesmo significado, como a dimensão Tempo.

# Questões

### Inédita

Em um Data Warehouse bancário, a tabela fato de posição diária guarda o **saldo** de cada conta ao final de cada dia. Essa medida é classificada como

(A) aditiva, pois pode ser somada em qualquer dimensão.
(B) derivada, pois depende das movimentações do dia.
(C) não aditiva, pois não pode ser somada em nenhuma dimensão.
(D) degenerada, pois não tem tabela de dimensão própria.
(E) semiaditiva, pois pode ser somada entre contas, mas não ao longo do tempo.
Gabarito: E
Comentário: somar o saldo de todas as contas de uma agência em um dia faz sentido. Somar o saldo da mesma conta em 30 dias, não.

### Inédita

Em um modelo dimensional, a tabela `Produto` foi dividida em `Produto`, `Subcategoria` e `Categoria`, ligadas por chaves estrangeiras. Em comparação com o modelo estrela, esse desenho é chamado de

(A) constelação de fatos, e reduz a quantidade de tabelas fato.
(B) constelação de fatos, e aumenta a repetição de dados.
(C) floco de neve, e exige mais junções nas consultas.
(D) floco de neve, e dispensa a tabela fato.
(E) cubo, e elimina a necessidade de dimensões.
Gabarito: C
Comentário: dimensão normalizada em várias tabelas é floco de neve. Economiza repetição, mas pede mais `JOIN`. Constelação é ter vários fatos.

### Inédita

Deseja-se analisar o valor e a quantidade de empréstimos por cliente, agência e data. Na modelagem dimensional, ficam na tabela **fato**

(A) o valor e a quantidade, além das chaves das dimensões.
(B) o nome do cliente, a cidade da agência e a data.
(C) o nome do cliente, o valor e a quantidade.
(D) somente as chaves das dimensões, sem nenhuma medida.
(E) a descrição da agência e o valor do empréstimo.
Gabarito: A
Comentário: fato guarda medidas e as chaves que apontam para as dimensões. Nomes e descrições ficam nas dimensões.

### Inédita

Um cliente mudou de Vitória para Vila Velha. A área de negócio exige que os empréstimos antigos continuem associados a Vitória e os novos, a Vila Velha. Na dimensão Cliente, deve-se aplicar a técnica SCD

(A) tipo 1, sobrescrevendo a cidade na linha existente.
(B) tipo 2, incluindo uma nova linha para o cliente.
(C) tipo 1, incluindo uma nova linha para o cliente.
(D) tipo 3, apagando a linha antiga do cliente.
(E) tipo 2, sobrescrevendo a cidade na linha existente.
Gabarito: B
Comentário: o tipo 2 cria outra linha e preserva o histórico. O fato antigo aponta para a linha antiga e o novo, para a nova. O tipo 1 sobrescreve e perde o passado.
