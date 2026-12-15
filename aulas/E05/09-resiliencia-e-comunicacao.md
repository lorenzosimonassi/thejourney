---
topico: 67a3d9083ce7fd25
menu: Resiliência: visão geral
titulo: Padrões de resiliência e comunicação: visão geral
---
## O que focar

1. **Qual problema cada padrão resolve.** É assim que a banca pergunta.
2. **Falha em cascata** e como os padrões se somam.
3. ***Service mesh* × API Gateway.**

Esta aula é o mapa. As quatro seguintes detalham os padrões do edital.

## 1. Resiliência

**O que é:** a capacidade de **continuar funcionando**, mesmo que pior, quando uma parte falha, e de se **recuperar**.

Na rede, a falha é normal. O perigo é a **falha em cascata**:

```text
1. Serviço de Score fica lento
2. Crédito espera, e suas threads se esgotam
3. App espera o Crédito e também trava
4. Um serviço secundário derrubou tudo
```

> [!DECORE]
> Lento pode ser **pior** que fora do ar: quem caiu responde logo com erro, e quem está lento **prende** quem chamou.

## 2. O mapa dos padrões

**O que é:** uma lista para ligar o problema ao nome.

| Problema no enunciado | Padrão |
|---|---|
| Muitos endereços para o cliente conhecer | **API Gateway** |
| Cada tela precisa de dados em formato próprio | **BFF** |
| O endereço do serviço **muda** o tempo todo | ***Service Discovery*** |
| Insistir em um serviço que **está fora** | ***Circuit Breaker*** |
| Falha **passageira** | ***Retry*** |
| Espera **sem fim** | ***Timeout*** |
| Um serviço consome **todos os recursos** | ***Bulkhead*** |
| Precisa de **resposta alternativa** | ***Fallback*** |
| Excesso de requisições | ***Rate limiting*** |
| Transação entre **vários serviços** | **Saga** |

> [!PEGADINHA]
> Saga trata de **consistência** e do fluxo entre serviços. *Circuit Breaker* trata de **falha na chamada**. A FCC coloca os dois na mesma questão.

## 3. Como se combinam

**O que é:** os padrões trabalham em camadas, e não sozinhos.

1. ***Timeout*** limita a espera de cada tentativa.
2. ***Retry*** tenta de novo, poucas vezes.
3. ***Circuit Breaker*** para de insistir se as falhas continuam.
4. ***Fallback*** entrega uma resposta alternativa.
5. ***Bulkhead*** impede que o problema tome todos os recursos.

> [!EXEMPLO]
> O serviço de ofertas caiu. Depois de poucas falhas, o circuito abre e a tela mostra uma oferta padrão. Saldo e Pix nem percebem.

> [!PEGADINHA]
> *Retry* **sem** limite, *timeout* ou circuito **piora** a crise: a enxurrada de repetições derruba quem tentava se recuperar.

## 4. Comunicação entre serviços

**O que é:** os dois estilos e suas consequências.

| | **Síncrona** | **Assíncrona** |
|---|---|---|
| Tecnologia | REST, gRPC | RabbitMQ, Kafka |
| Disponibilidade | Os dois precisam estar no ar | O *broker* segura a mensagem |
| Use quando | A resposta é necessária **agora** | Pode ser feito **depois** |

Cinco serviços em cadeia síncrona, cada um disponível 99% do tempo, dão cerca de **95%** no conjunto (0,99⁵).

> [!DECORE]
> Cadeia síncrona longa **multiplica** o risco de falha.

## 5. Service mesh e ferramentas

**O que é:** uma camada de infraestrutura que cuida da comunicação **entre** os serviços, sem mexer no código. Cada serviço ganha um *proxy* ao lado, o ***sidecar***.

| | **API Gateway** | ***Service Mesh*** |
|---|---|---|
| Tráfego | **Norte-sul**: de fora para dentro | **Leste-oeste**: entre serviços |
| Exemplos | Kong, Spring Cloud Gateway | Istio, Linkerd |

| Ferramenta | Faz |
|---|---|
| **Resilience4j** | *Circuit breaker*, *retry*, *bulkhead* e *rate limiter* em Java |
| **Hystrix** | O mesmo papel, da Netflix; **descontinuado**, mas ainda citado |
| **OpenTelemetry** | Padrão aberto para logs, métricas e rastreamento |

> [!DECORE]
> **N**orte-sul = ***gateway***. **L**este-oeste = **malha** (*mesh*).

# Questões

### FCC 2025 | Prefeitura de São Paulo, Analista de Planejamento e Desenvolvimento Organizacional, TIC, questão 73

A equipe de TI de uma prefeitura está desenvolvendo uma aplicação para integração com diversos serviços externos, utilizando arquiteturas *serverless* em um ambiente de nuvem. Para implementar a lógica que orquestra a comunicação entre serviços, a equipe considera adotar um *design pattern* adequado à abordagem *serverless*. Com base nas tendências emergentes, o *design pattern* mais indicado para lidar com a orquestração e controle de fluxos em arquiteturas *serverless* é o

(A) *Observer*.
(B) *Circuit Breaker*.
(C) Saga.
(D) *Proxy*.
(E) *Strategy*.
Gabarito: C
Comentário: "orquestração e controle de fluxos" entre serviços aponta para Saga. O *Circuit Breaker* só protege uma chamada que está falhando.

### Inédita

O serviço de consulta a ofertas ficou lento. Em poucos minutos, o serviço de contas, que o chamava de forma síncrona, esgotou suas *threads* e parou, e o aplicativo inteiro deixou de responder. Esse fenômeno é conhecido como

(A) consistência eventual.
(B) *cold start*.
(C) *vendor lock-in*.
(D) falha em cascata.
(E) elasticidade.
Gabarito: D
Comentário: a falha de um se espalha para quem depende dele. *Timeout*, *circuit breaker* e *bulkhead* existem para conter isso.

### Inédita

Uma instituição quer aplicar mTLS, políticas de repetição e coleta de métricas no tráfego **entre** seus 80 microsserviços, sem alterar o código de cada um. A solução mais adequada é

(A) um *service mesh*, com *proxies sidecar*.
(B) um BFF para cada serviço.
(C) um banco de dados compartilhado.
(D) um registro UDDI.
(E) um servidor FTP interno.
Gabarito: A
Comentário: tráfego leste-oeste e sem alterar o código: *service mesh*, como Istio ou Linkerd. O BFF atende os canais de entrada.

### Inédita

Associe os problemas aos padrões:

1. Transação que envolve três serviços, com bancos separados.
2. Endereço das instâncias muda a cada nova implantação.
3. Serviço fora do ar continua recebendo chamadas inúteis.

( ) *Service Discovery*
( ) *Circuit Breaker*
( ) Saga

A sequência correta, de cima para baixo, é

(A) 1, 2, 3.
(B) 1, 3, 2.
(C) 2, 1, 3.
(D) 3, 2, 1.
(E) 2, 3, 1.
Gabarito: E
Comentário: endereço que muda é *Service Discovery* (2), chamada inútil é *Circuit Breaker* (3) e transação distribuída é Saga (1).

### Inédita

Uma operação depende da chamada síncrona e em sequência de 5 serviços, cada um com 99% de disponibilidade e falhas independentes. A disponibilidade aproximada da operação é de

(A) 99%.
(B) 95%.
(C) 99,9%.
(D) 80%.
(E) 50%.
Gabarito: B
Comentário: multiplicam-se as disponibilidades: 0,99⁵ ≈ 0,951. Quanto mais longa a cadeia, menor o resultado.
