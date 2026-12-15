---
topico: 03bf5c5017e80595
menu: Retry e timeout
titulo: Retries, timeouts, bulkhead e fallback
---
## O que focar

1. **Quando repetir:** só falha passageira e operação **idempotente**.
2. ***Backoff* exponencial e *jitter*.**
3. ***Bulkhead* × *fallback*.**

## 1. Timeout

**O que é:** o **tempo máximo de espera** por uma resposta. Passou, desiste e libera o recurso.

| Tipo | Limita |
|---|---|
| **De conexão** | O tempo para **conectar** |
| **De leitura** | O tempo para **receber** a resposta |

> [!PEGADINHA]
> *Timeout* **não** quer dizer que a operação falhou. O Pix pode ter sido feito, e só a **resposta** se perdeu. Por isso, repetir exige cuidado.

> [!DECORE]
> Em cadeia, quem está **na frente** espera **mais** do que quem está atrás. Senão, desiste antes de a resposta chegar.

## 2. Retry

**O que é:** **tentar de novo**, na esperança de que a falha seja passageira.

| Repetir | Não repetir |
|---|---|
| *Timeout*, queda momentânea da rede | **400**: pedido errado |
| **503**: serviço indisponível | **401** e **403**: sem acesso |
| **429**: muitas requisições, **depois** de esperar | **404**: não existe |

> [!DECORE]
> Erro **do servidor** ou da rede (5xx): pode valer a pena. Erro **do cliente** (4xx): repetir dá o **mesmo** erro. A exceção é o **429**.

## 3. Backoff e jitter

**O que é:** esperar **cada vez mais** entre as tentativas, com um pouco de **acaso**.

| Estratégia | Esperas |
|---|---|
| **Fixa** | 2s, 2s, 2s |
| ***Backoff* exponencial** | 1s, 2s, 4s, 8s |
| **Exponencial com *jitter*** | 1,2s, 1,8s, 4,3s, 7,6s |

> [!EXEMPLO]
> O serviço caiu e mil clientes tentam de novo após exatos 2 segundos, **todos juntos**. Ele cai outra vez. O *jitter* espalha as tentativas no tempo.

> [!DECORE]
> ***Backoff*** aumenta a espera. ***Jitter*** embaralha a espera. O problema que evitam é a **tempestade de repetições** (*retry storm*).

## 4. Idempotência

**O que é:** executar **várias vezes** tem o mesmo efeito de executar **uma**.

| Operação | Idempotente? |
|---|---|
| `GET`, `PUT`, `DELETE` | **Sim**, pela definição do HTTP |
| `POST` | **Não**, por padrão |
| "Definir limite = 500" | **Sim** |
| "Somar 500 ao limite" | **Não** |

Para repetir um `POST` com segurança, envia-se uma **chave de idempotência**: o servidor reconhece a repetição e devolve o primeiro resultado.

> [!PEGADINHA]
> *Retry* em operação **não idempotente** pode pagar duas vezes. É a armadilha clássica do assunto.

## 5. Bulkhead e fallback

**O que é:** dois complementos, um para isolar e outro para responder.

| Padrão | Ideia | Exemplo |
|---|---|---|
| ***Bulkhead*** | **Separar recursos**, como os compartimentos de um navio | 20 *threads* para Ofertas e 80 para Pix |
| ***Fallback*** | Dar uma **resposta alternativa** | Mostrar a última cotação guardada |

> [!DECORE]
> ***Bulkhead* isola. *Fallback* substitui.** No navio, se um compartimento alaga, os outros continuam secos.

> [!PEGADINHA]
> O *fallback* precisa ser **honesto**. Mostrar saldo antigo sem avisar, ou aprovar crédito porque a análise caiu, é pior do que mostrar erro.

# Questões

### Inédita

Uma aplicação repete automaticamente requisições `POST` de pagamento sempre que ocorre *timeout*. Alguns clientes foram cobrados duas vezes. A solução mais adequada é

(A) aumentar o número de tentativas.
(B) eliminar o *timeout*.
(C) repetir as requisições sem intervalo.
(D) trocar o `POST` por `GET`.
(E) enviar uma chave de idempotência, para o servidor reconhecer e não reprocessar a repetição.
Gabarito: E
Comentário: no *timeout*, o pagamento pode já ter sido feito. Com a chave, o servidor devolve o resultado original. `GET` (D) não deve alterar dados.

### Inédita

Em uma política de repetição, o *jitter* tem a finalidade de

(A) acrescentar variação aleatória às esperas, evitando que os clientes repitam no mesmo instante.
(B) dobrar o tempo de espera a cada tentativa.
(C) bloquear as chamadas após um limite de falhas.
(D) reduzir o tempo de resposta do servidor.
(E) criptografar a nova tentativa.
Gabarito: A
Comentário: *jitter* é o acaso. Dobrar a espera (B) é o *backoff* exponencial, e bloquear (C) é o *Circuit Breaker*.

### Inédita

O serviço de relatórios passou a consumir todas as *threads* da aplicação, e até o Pix deixou de responder. Para que o excesso de uma funcionalidade não afete as demais, deve-se adotar o padrão

(A) *Retry*.
(B) *Fallback*.
(C) *Bulkhead*.
(D) *Service Discovery*.
(E) BFF.
Gabarito: C
Comentário: separar os recursos por funcionalidade isola o problema. O *fallback* daria uma resposta alternativa, mas as *threads* continuariam esgotadas.

### Inédita

Uma aplicação recebeu as respostas HTTP abaixo ao chamar um serviço externo. A repetição automática, após um intervalo, é adequada para a resposta

(A) 400 *Bad Request*.
(B) 401 *Unauthorized*.
(C) 404 *Not Found*.
(D) 503 *Service Unavailable*.
(E) 403 *Forbidden*.
Gabarito: D
Comentário: 503 indica indisponibilidade temporária. As demais são erros do cliente: repetir o mesmo pedido daria o mesmo resultado.

### Inédita

Com espera inicial de 1 segundo e *backoff* exponencial de base 2, sem *jitter*, as esperas antes da 1ª, 2ª, 3ª e 4ª **repetições** são, em segundos,

(A) 1, 1, 1 e 1.
(B) 1, 2, 4 e 8.
(C) 1, 2, 3 e 4.
(D) 2, 2, 4 e 4.
(E) 1, 3, 9 e 27.
Gabarito: B
Comentário: a espera dobra a cada tentativa. A letra C seria aumento linear, e a E teria base 3.
