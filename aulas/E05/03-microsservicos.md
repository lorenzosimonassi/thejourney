---
topico: c2d3e4ed16cd2865
menu: Microsserviços
titulo: Microsserviços em ambientes institucionais
---
## O que focar

1. **As características:** autonomia, implantação independente e **banco por serviço**.
2. **Trocas contra o monólito.** Microsserviço não é sempre melhor.
3. **Microsserviços × SOA.**

## 1. O que são

**O que é:** um sistema dividido em serviços **pequenos e independentes**, cada um dono de **uma capacidade do negócio**.

```text
Aplicativo -> API Gateway -> Contas    -> banco de Contas
                          -> Pix       -> banco do Pix
                          -> Cartões   -> banco de Cartões
```

| Característica | Significa |
|---|---|
| **Autonomia** | Desenvolvido, implantado e escalado **sozinho** |
| **Banco por serviço** | Cada um tem os **seus dados**; os outros pedem pela API |
| **Comunicação leve** | HTTP/REST, gRPC ou mensagens |
| **Tecnologia livre** | Cada serviço pode usar a linguagem mais adequada |
| **Falha isolada** | Um cai, os outros continuam |

> [!DECORE]
> Microsserviço **expõe** suas funções por *endpoints* de rede e **esconde** os dados.

> [!PEGADINHA]
> Vários serviços usando o **mesmo banco** formam um **monólito distribuído**: têm o custo dos dois modelos e a vantagem de nenhum.

## 2. Monólito × microsserviços

**O que é:** a comparação que a banca mais usa, quase sempre em forma de cenário.

| | **Monólito** | **Microsserviços** |
|---|---|---|
| Implantação | Tudo **junto** | Cada um **separado** |
| Escala | O sistema **inteiro** | Só a parte que precisa |
| Transação | Simples, **ACID** | Distribuída, com **Saga** |
| Consistência | Imediata | Em geral, **eventual** |
| Teste e depuração | Mais **fácil** | Mais **difícil** |
| Operação | Mais simples | Exige automação e **observabilidade** |
| Bom para | Equipe pequena, sistema novo | Várias equipes, partes com ritmos diferentes |

> [!EXEMPLO]
> No dia 5, só o Pix recebe dez vezes mais acessos. Com microsserviços, aumenta-se **apenas** o serviço do Pix.

> [!PEGADINHA]
> "Microsserviços **reduzem a complexidade** do sistema" costuma ser falso. A complexidade sai do código e vai para a **rede e a operação**.

O **monólito modular** fica no meio do caminho: **uma** implantação, com módulos internos bem separados. É um bom começo antes de dividir.

## 3. SOA × microsserviços

**O que é:** parentes próximos, com focos diferentes.

| | **SOA** | **Microsserviços** |
|---|---|---|
| Alcance | A **empresa** | Uma **aplicação** |
| Foco | **Reuso** e integração | **Autonomia** e entrega rápida |
| Comunicação | Muitas vezes por **ESB** | Direta e leve |
| Dados | Costumam ser compartilhados | **Próprios** de cada serviço |

> [!DECORE]
> SOA: **barramento esperto**. Microsserviços: **pontas espertas, canais simples** (*smart endpoints, dumb pipes*).

## 4. Dados e transações

**O que é:** o ponto mais difícil. Com um banco por serviço, não dá para usar um `COMMIT` único.

| Padrão | Resolve |
|---|---|
| **Saga** | Sequência de transações locais; se uma falha, as anteriores são **compensadas** |
| **CQRS** | Separa o modelo de **escrita** do modelo de **leitura** |
| ***Event Sourcing*** | Guarda os **eventos**, não só o estado final |
| ***API Composition*** | Junta na consulta dados de vários serviços |
| ***Outbox*** | Grava o dado e a mensagem **na mesma transação** local, para não perder o evento |

A Saga pode ser por **orquestração** (um coordenador) ou **coreografia** (eventos).

> [!PEGADINHA]
> **Compensar não é `ROLLBACK`.** O débito já foi confirmado; a compensação faz um **novo** lançamento, o estorno.

## 5. Em bancos e órgãos públicos

**O que é:** os cuidados para adotar o modelo em instituições com legado e regulação.

- Dividir pelo **negócio** (*bounded contexts*), não por camada técnica.
- Migrar **aos poucos**, com *Strangler Fig*.
- Ter **automação** de testes, entrega e infraestrutura.
- Centralizar logs, métricas e rastreamento com um **ID de correlação**.
- Proteger a comunicação **interna** também, com mTLS e tokens.
- Definir padrões comuns, para não haver vinte jeitos de fazer o mesmo.

> [!DECORE]
> **Lei de Conway:** o sistema tende a copiar a estrutura de **comunicação da organização**.

# Questões

### FGV 2021 | Banestes, Analista em TI, Suporte e Infraestrutura, questão 51

Um novo sistema de *software* será desenvolvido na empresa e a especificação desse sistema indica que será utilizada uma arquitetura de microsserviços. Sobre microsserviço, é correto afirmar que:

(A) equivale a um sistema monolítico modular com um banco de dados decomposto;
(B) é um serviço dependente de tecnologia;
(C) expõe as funcionalidades de negócio que encapsula por meio de um ou mais *endpoints* de rede;
(D) a troca de dados entre microsserviços é proibida;
(E) deve ser implantado conjuntamente com os demais microsserviços que compõem o sistema.
Gabarito: C
Comentário: questão do próprio Banestes. Ele encapsula uma capacidade do negócio e a oferece pela rede. A letra E nega a implantação independente.

### FCC 2025 | Prefeitura de São Paulo, Analista de Planejamento e Desenvolvimento Organizacional, TIC, questão 74

Uma prefeitura está modernizando sua arquitetura de TI para implementar projetos baseados em *Machine Learning* (ML). Foi decidido que as soluções utilizarão uma arquitetura de microsserviços para melhor escalabilidade e manutenção. Para a implementação flexível e eficiente de microsserviços para modelos de ML, considerando padrões de *design* e tecnologias modernas,

(A) cada microsserviço deve conter um *pipeline* completo de treinamento e inferência, garantindo que modelos sejam recalibrados em tempo real.
(B) todos os microsserviços devem ser configurados para compartilhar estados por meio de sistemas de *cache* em memória como Redis, garantindo que os modelos de ML sejam consistentes.
(C) os microsserviços devem ser projetados exclusivamente para ingestão de dados, enquanto modelos de ML devem ser centralizados em um servidor de alto desempenho.
(D) os modelos de ML devem ser desacoplados em microsserviços independentes que executem inferências, enquanto *pipelines* de treinamento permanecem centralizados.
(E) é necessário criar microsserviços independentes apenas para serviços de *logging* e monitoramento, mantendo os modelos acoplados ao *backend* principal.
Gabarito: D
Comentário: a inferência precisa escalar e mudar sozinha. O treinamento é pesado e ocasional. Compartilhar estado entre todos (B) cria acoplamento.

### Inédita

Os serviços de Contas e de Cartões de um banco foram separados, mas ambos leem e gravam nas mesmas tabelas. Após uma alteração de coluna feita pela equipe de Contas, o serviço de Cartões parou. O princípio violado foi o de

(A) banco de dados por serviço.
(B) API *Gateway*.
(C) *Service Discovery*.
(D) escalabilidade vertical.
(E) *Event Sourcing*.
Gabarito: A
Comentário: tabelas compartilhadas criam acoplamento escondido. Cartões deveria pedir os dados pela API de Contas ou receber eventos.

### Inédita

Uma compra envolve os serviços de Pedido, Pagamento e Estoque, cada um com seu banco. O pagamento foi confirmado, mas não havia estoque, e o sistema realizou um **estorno**. Esse comportamento corresponde ao padrão

(A) CQRS.
(B) *Circuit Breaker*.
(C) *Bulkhead*.
(D) *Service Discovery*.
(E) Saga, com transação de compensação.
Gabarito: E
Comentário: transações locais em sequência, desfeitas por ações compensatórias. Não é `ROLLBACK`, pois o pagamento já tinha sido confirmado.

### Inédita

Uma equipe de quatro pessoas vai criar um sistema interno novo, com poucos usuários e regras ainda incertas. A recomendação arquitetural mais equilibrada é

(A) adotar dezenas de microsserviços desde o início.
(B) começar com um monólito modular, com fronteiras internas claras, e dividir se houver necessidade.
(C) usar um banco compartilhado por vários microsserviços.
(D) adotar um ESB com as regras de negócio no barramento.
(E) criar um serviço para cada tabela do banco de dados.
Gabarito: B
Comentário: para equipe pequena e domínio incerto, o custo de operar microsserviços supera o ganho. Módulos bem separados facilitam a divisão futura.
