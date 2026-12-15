---
topico: 66506c3a9fe656c8
menu: Eventos e mensageria
titulo: Arquitetura orientada a eventos, filas e mensageria
---
## O que focar

1. **Fila × tópico.**
2. **RabbitMQ × Kafka.**
3. **Garantias de entrega** e por que o consumidor deve ser **idempotente**.

## 1. Por que usar mensagens

**O que é:** em vez de chamar o outro serviço e esperar, deixa-se uma **mensagem** com um intermediário, o ***broker***.

```text
Produtor -> [ broker ] -> Consumidor
```

| | **Síncrono** | **Assíncrono** |
|---|---|---|
| Quem chama | **Espera** a resposta | **Segue** trabalhando |
| O outro caiu? | A chamada falha | A mensagem **aguarda** |
| Exemplo | REST, gRPC | Fila, tópico |

**Ganhos:** desacoplamento, absorção de picos e resiliência. **Custos:** consistência eventual, rastreamento mais difícil e mensagens repetidas.

> [!DECORE]
> Com *broker*, há desacoplamento no **espaço** (um não conhece o outro) e no **tempo** (não precisam estar no ar juntos).

## 2. Fila e tópico

**O que é:** as duas formas de entregar a mensagem.

| | **Fila** | **Tópico** |
|---|---|---|
| Modelo | Ponto a ponto | *Publish/subscribe* |
| Cada mensagem vai para | **Um** consumidor | **Todos** os assinantes |
| Serve para | **Dividir trabalho** | **Avisar** interessados |

> [!EXEMPLO]
> Mil boletos para gerar e cinco máquinas: **fila**, cada boleto é gerado uma vez. Um Pix recebido que interessa ao extrato, à notificação e ao antifraude: **tópico**.

## 3. Arquitetura orientada a eventos (EDA)

**O que é:** os serviços reagem a **fatos que já aconteceram**.

| Termo | Exemplo | Tempo verbal |
|---|---|---|
| **Evento** | `PixRecebido` | **Passado**: informa |
| **Comando** | `EnviarPix` | **Imperativo**: pede |

> [!PEGADINHA]
> Quem publica um evento **não sabe** quem vai consumir, nem espera resposta. Se espera que alguém específico execute, é comando.

## 4. RabbitMQ × Kafka

**O que é:** os dois nomes mais cobrados, com propostas diferentes.

| | **RabbitMQ** | **Apache Kafka** |
|---|---|---|
| É | *Broker* de **mensagens** | Plataforma de **streaming** de eventos |
| Protocolo | **AMQP** | Próprio, sobre TCP |
| Depois de lida | A mensagem **sai** da fila (após o `ack`) | **Permanece** pelo tempo de retenção |
| Organização | ***Exchange*** → fila | **Tópico** → **partições** |
| Reler o passado | Não é o comum | **Sim**, pelo ***offset*** |
| Forte em | Roteamento e tarefas | **Volume** altíssimo |

**RabbitMQ**, tipos de *exchange*:

| Tipo | Entrega |
|---|---|
| **direct** | Chave **igual** |
| **topic** | Chave por **padrão** (`pix.*`) |
| **fanout** | **Todas** as filas ligadas |
| **headers** | Pelos **cabeçalhos** |

**Kafka**, o essencial:
- A **ordem** é garantida **dentro da partição**, não no tópico inteiro.
- No mesmo **grupo de consumidores**, cada partição é lida por **um** consumidor.
- Desde a versão 4.0, o Kafka funciona **sem ZooKeeper**, no modo **KRaft**.

> [!DECORE]
> RabbitMQ: **carteiro**, entrega e acabou. Kafka: **livro de registros**, fica escrito e cada um lê no seu ritmo.

> [!PEGADINHA]
> Para não perder mensagens quando o RabbitMQ reinicia, são necessárias as **duas** coisas: **fila durável** e **mensagem persistente**.

## 5. Garantias e falhas

**O que é:** o que se pode prometer sobre a entrega.

| Garantia | Pode perder? | Pode repetir? |
|---|---|---|
| ***At-most-once*** | **Sim** | Não |
| ***At-least-once*** | Não | **Sim** |
| ***Exactly-once*** | Não | Não, mas é difícil e depende do ambiente |

- **Idempotência:** processar duas vezes tem o **mesmo efeito** de uma. É a defesa contra repetição.
- ***Dead Letter Queue*** (DLQ): fila para onde vão as mensagens que **falharam** várias vezes.

> [!EXEMPLO]
> A mensagem de crédito chega duas vezes com o mesmo `idTransacao`. O consumidor idempotente vê que já processou e ignora. O cliente não recebe em dobro.

# Questões

### FCC 2025 | Prefeitura de São Paulo, Analista de Planejamento e Desenvolvimento Organizacional, TIC, questão 68

A equipe de TI de uma prefeitura está implementando uma arquitetura orientada a eventos (*event-driven*) para um sistema de notificação em tempo real. Nesse contexto, a prática fundamental de arquiteturas *event-driven* relacionada a como os componentes devem se comunicar e processar os eventos, garantindo maior resiliência e escalabilidade, é

(A) estabelecer comunicação síncrona entre produtores e consumidores para garantir a entrega imediata de eventos.
(B) utilizar uma fila intermediária (*message broker*) para desacoplar produtores e consumidores.
(C) configurar consumidores para processar eventos duplicados exatamente uma vez, sem suporte a idempotência.
(D) garantir que apenas um consumidor possa receber e processar cada evento, para evitar inconsistências nos dados.
(E) adotar a entrega de eventos no modo "*fire-and-forget*" sem qualquer mecanismo de confirmação ou *retry*.
Gabarito: B
Comentário: o *broker* no meio é o que desacopla. A letra D ignora o *pub/sub*, em que vários recebem o mesmo evento.

### FCC 2025 | TRT 1ª Região, Analista Judiciário, Tecnologia da Informação, questão 49

Em uma aplicação web, um Tribunal Regional do Trabalho decide usar RabbitMQ para gerenciar notificações de processos trabalhistas. A configuração recomendada que garante que mensagens não sejam perdidas em caso de reinício do servidor RabbitMQ é

(A) configurar *retries* automáticos no consumidor.
(B) configurar o TTL das mensagens para infinito.
(C) habilitar filas duráveis e mensagens persistentes.
(D) configurar *Webhooks* para reenvio.
(E) usar um banco de dados externo para armazenar mensagens.
Gabarito: C
Comentário: a fila durável sobrevive ao reinício, e a mensagem persistente é gravada em disco. Uma sem a outra não basta.

### FCC 2022 | TRT 19ª Região, Analista Judiciário, Tecnologia da Informação, questão 30

Considere que, no ambiente de mensageria da Plataforma Digital do Poder Judiciário PDPJ-Br, os serviços se comunicam entre si por meio de troca de mensagens, fazendo uso de um *Message Broker*. Neste ambiente, em condições ideais, um Analista, dentre as ações necessárias, está escrevendo o código para envio de uma mensagem usando Java. Ele utiliza Spring Boot como *framework* de sua aplicação Java e Maven como gerenciador de dependências. Dentre as ações para viabilizar o envio da mensagem, ele adicionou no arquivo POM.XML da aplicação:

```xml
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-amqp</artifactId>
</dependency>
```

Já na classe responsável por enviar mensagens da sua aplicação, ele acrescentou:

```java
@Autowired
private RabbitTemplate rabbitTemplate;

public void sendMessage(String json) {
    I (this.getRoutingKey(), json);
}
```

A lacuna I deve ser corretamente preenchida com

(A) `this.RabbitTemplate.convert`
(B) `this.rabbitTemplate.Send`
(C) `this.RabbitTemplate.send`
(D) `this.rabbitTemplate.convertAndSend`
(E) `this.RabbitTemplate.convert.send`
Gabarito: D
Comentário: o atributo é `rabbitTemplate`, com **r** minúsculo, o que já elimina A, C e E. O método converte o objeto em mensagem e envia: `convertAndSend`.

### Inédita

Ao receber um Pix, o sistema deve atualizar o extrato, enviar notificação e acionar o antifraude. Novos interessados poderão surgir sem alterar o serviço de Pix. O modelo mais adequado é

(A) *publish/subscribe*, com o evento publicado em um tópico.
(B) fila ponto a ponto com um único consumidor.
(C) chamadas REST síncronas em sequência.
(D) banco de dados compartilhado entre os serviços.
(E) transferência de arquivo uma vez por dia.
Gabarito: A
Comentário: vários interessados no mesmo fato e produtor que não conhece os consumidores: tópico. Na fila (B), só um receberia.

### Inédita

Considerando o Apache Kafka, é correto afirmar que

(A) a mensagem é apagada assim que o primeiro consumidor a lê.
(B) a ordem das mensagens é garantida em todo o tópico, mesmo com várias partições.
(C) o protocolo padrão utilizado é o AMQP.
(D) não é possível reler mensagens antigas.
(E) a ordem é garantida dentro de cada partição, e as mensagens permanecem pelo período de retenção configurado.
Gabarito: E
Comentário: para manter em ordem os eventos de uma conta, usa-se o número da conta como **chave**, e todos caem na mesma partição. AMQP (C) é do RabbitMQ.

### Inédita

Um sistema de mensagens trabalha com garantia *at-least-once*. Para evitar que um crédito seja lançado duas vezes, o consumidor deve ser

(A) síncrono.
(B) durável.
(C) idempotente.
(D) monolítico.
(E) particionado.
Gabarito: C
Comentário: *at-least-once* não perde, mas pode **repetir**. O consumidor idempotente reconhece a repetição pelo identificador e não aplica o efeito de novo.
