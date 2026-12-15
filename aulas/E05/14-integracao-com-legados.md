---
topico: 9ede61fa6e5034df
menu: Integração com legados
titulo: Integração entre sistemas legados e modernos
---
## O que focar

1. ***Strangler Fig* migra. *Anti-Corruption Layer* protege.**
2. ***Adapter* × *Facade*.**
3. **Formas de integração:** API, mensageria, arquivo e CDC.

## 1. O problema

**O que é:** sistema **legado** é o antigo que **ainda sustenta** o negócio. Em bancos, muitas vezes é um *mainframe* em COBOL.

| Caminho | Risco |
|---|---|
| ***Big bang***: trocar tudo de uma vez | **Alto**: se der errado, para tudo |
| **Gradual**: trocar por partes | **Menor**: cada passo pode ser desfeito |

> [!PEGADINHA]
> Legado não é sinônimo de ruim. Ele costuma ser **estável** e guardar regras que ninguém documentou.

## 2. Strangler Fig

**O que é:** substituir o legado **aos poucos**, até poder desligá-lo. O nome vem da figueira que cresce em volta de outra árvore. Foi descrito por **Martin Fowler**.

```text
Clientes -> Fachada --+--> Novo:   Pix, Cartões
                      |
                      +--> Legado: Empréstimos
```

1. Colocar uma **fachada** na frente do legado.
2. Criar **uma** função no sistema novo.
3. **Desviar** essa função para o novo.
4. Repetir até o legado ficar vazio e **desligá-lo**.

> [!DECORE]
> Sinais no enunciado: "**gradual**", "**por partes**", "os dois convivem", "até desativar".

## 3. Anti-Corruption Layer

**O que é:** uma camada que **traduz** entre o modelo antigo e o novo, para o legado não "contaminar" o domínio. Vem do **DDD**.

> [!EXEMPLO]
> O *mainframe* devolve `CD-SIT = 03`. A ACL entrega `StatusConta.BLOQUEADA`. O código novo nunca vê o "03".

| | ***Strangler Fig*** | **ACL** |
|---|---|---|
| Objetivo | **Substituir** o legado | **Proteger** o modelo novo |
| Duração | Até o legado acabar | Enquanto os dois conversarem |
| Trabalha com | **Roteamento** | **Tradução** |

> [!DECORE]
> Podem ser usados **juntos**: a figueira migra, e a ACL traduz durante a convivência.

## 4. Adapter, Facade e os parecidos

**O que é:** os padrões GoF que mais aparecem em questões de integração.

| Padrão | Faz |
|---|---|
| ***Adapter*** | **Converte** uma interface em outra: torna **compatível** |
| ***Facade*** | **Simplifica** o acesso a vários subsistemas |
| ***Proxy*** | Mesma interface, **controlando** o acesso |
| ***Bridge*** | Separa **abstração** de **implementação** |

> [!PEGADINHA]
> "Interfaces **incompatíveis**" é *Adapter*. "Interface **unificada e simples**" é *Facade*.

## 5. Como trocar os dados

**O que é:** as opções técnicas de ligação entre o antigo e o novo.

| Forma | Quando usar | Cuidado |
|---|---|---|
| **API sobre o legado** | Resposta na hora | Sobrecarregar o legado |
| **Mensageria** | Desacoplar no tempo | Consistência eventual |
| **Arquivo em lote** (CNAB) | Grande volume, uma vez por dia | Atraso |
| **CDC** | Capturar **mudanças do banco** sem mexer no programa | Depende da estrutura das tabelas |
| ***Webhook*** | O sistema **avisa** o outro por HTTP | Confirmar a origem |
| **Banco compartilhado** | **Evitar** | Acoplamento forte |

**CDC** (*Change Data Capture*) lê o **log de transações** e publica as alterações. O **Debezium** é o exemplo mais citado.

> [!DECORE]
> ***Polling*:** "tem novidade?" de tempos em tempos. ***Webhook*:** "quando tiver, **eu aviso**".

## 6. Migração segura

**O que é:** as técnicas para trocar sem susto.

- **Execução em paralelo:** os dois processam, e os resultados são **comparados**.
- ***Feature flag*:** liga e desliga a função nova sem nova implantação.
- ***Canary*:** começar com **poucos** usuários.
- **Plano de volta:** sempre poder retornar ao legado.

> [!EXEMPLO]
> Por um mês, o cálculo de juros roda nos dois sistemas, e só o resultado do legado vale. Quando não houver mais diferenças, o novo assume.

# Questões

### FCC 2025 | Prefeitura de São Paulo, Analista de Planejamento e Desenvolvimento Organizacional, TIC, questão 67

Uma prefeitura está desenvolvendo um sistema para integrar um módulo de pagamentos legados, cujo formato de dados é incompatível com o novo subsistema de cobrança *online*. É necessário permitir que o novo subsistema utilize o módulo antigo sem modificá-lo diretamente. Nesse contexto, o padrão estrutural *Gang of Four* (GOF) que resolve de forma ideal o problema de integração entre interfaces incompatíveis é o

(A) *Adapter*, pois converte a interface de uma classe para outra interface esperada pelos clientes, tornando possível a comunicação entre sistemas legados e novos.
(B) *Bridge*, pois separa a abstração da implementação, permitindo que sistemas legados e novos se comuniquem de forma integrada.
(C) *Composite*, pois organiza objetos em estruturas hierárquicas, tratando composições e objetos individuais de forma integrada, permitindo a comunicação entre sistemas legados e novos.
(D) *Facade*, pois fornece uma interface unificada e simplificada para um conjunto complexo de subsistemas, tornando mais simples a comunicação entre sistemas legados e novos.
(E) *Flyweight*, pois compartilha estado intrínseco para reduzir o consumo de memória quando há múltiplas instâncias semelhantes interagindo entre sistemas ou subsistemas.
Gabarito: A
Comentário: "interfaces incompatíveis" e "sem modificar" apontam para o *Adapter*. As outras definem bem cada padrão, mas não resolvem esse problema.

### FCC 2022 | TRT 22ª Região, Analista Judiciário, Tecnologia da Informação, questão 42

Uma aplicação envia ao advogado uma notificação avisando que houve uma atualização em um processo, mesmo sem o advogado abrir o aplicativo para procurar a informação. Para que a informação chegue até o sistema do aplicativo do Tribunal em tempo real e até o advogado, da forma relatada, sem a necessidade de ação externa, pode ser utilizado um recurso conhecido como

(A) *Swagger*.
(B) *Webhook*.
(C) *Mockito Pulling*.
(D) *Eureka Messages*.
(E) *Elastic Messages*.
Gabarito: B
Comentário: o sistema de origem avisa por HTTP assim que o fato ocorre, sem ninguém perguntar. Swagger documenta APIs.

### Inédita

Um banco colocou uma fachada na frente do sistema antigo. A cada trimestre, uma função é reescrita e a fachada passa a direcioná-la ao sistema novo, até que o antigo possa ser desligado. O padrão adotado é

(A) *Circuit Breaker*.
(B) *Big bang*.
(C) *Strangler Fig*.
(D) *Bulkhead*.
(E) *Event Sourcing*.
Gabarito: C
Comentário: substituição gradual, com fachada e convivência. No *big bang* (B), a troca seria de uma só vez.

### Inédita

O novo sistema de crédito consulta um *mainframe* que devolve códigos como `CD-SIT = 03`. Para que esses códigos e conceitos não se espalhem pelo novo domínio, a equipe deve adotar

(A) um banco de dados compartilhado com o *mainframe*.
(B) o padrão *Singleton*.
(C) o padrão *Conformist*.
(D) um balanceador de carga.
(E) uma *Anti-Corruption Layer*, que traduz o modelo antigo para o novo.
Gabarito: E
Comentário: o objetivo é **proteger** o modelo por tradução. No *Conformist* (C), o novo sistema usaria os códigos antigos.

### Inédita

Uma equipe precisa publicar em tempo quase real as alterações feitas nas tabelas de um sistema legado, cujo programa **não pode ser alterado**. A técnica mais adequada é

(A) reescrever todo o sistema antes de integrar.
(B) digitar as alterações no sistema novo.
(C) enviar um arquivo por mês.
(D) *Change Data Capture*, lendo o log de transações do banco.
(E) alterar o programa legado para chamar uma API.
Gabarito: D
Comentário: o CDC captura as mudanças direto do log, sem tocar no programa. A letra E contraria a restrição do enunciado.
