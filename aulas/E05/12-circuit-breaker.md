---
topico: 9370f5cf8ff0eaaf
menu: Circuit Breaker
titulo: Circuit Breaker (disjuntor)
---
## O que focar

1. **Os três estados** e o que faz passar de um para outro.
2. **Fechado = passa. Aberto = bloqueia.**
3. **Circuit Breaker × Retry.**

## 1. A ideia

**O que é:** um **disjuntor** nas chamadas entre serviços. Quando o outro lado falha demais, ele **para de chamar** por um tempo.

Serve para:
- Evitar a **falha em cascata**.
- **Responder logo** (*fail-fast*), sem prender recursos.
- Dar **tempo** para o outro serviço se recuperar.

> [!EXEMPLO]
> O *bureau* de crédito caiu. Sem o disjuntor, cada proposta espera 30 segundos para falhar. Com ele aberto, a resposta é imediata: "análise em andamento".

## 2. Os três estados

**O que é:** o coração do assunto. Decore a tabela e o desenho.

```text
             muitas falhas
  CLOSED ----------------------> OPEN <------+
    ^                              |         |
    |                fim da espera |         | teste falhou
    |                              v         |
    +------------------------ HALF-OPEN -----+
          teste deu certo
```

| Estado | O que acontece | Quando sai |
|---|---|---|
| ***Closed*** (fechado) | Chamadas **passam**; as falhas são contadas | Falhas passam do **limite** → *Open* |
| ***Open*** (aberto) | Chamadas **bloqueadas** na hora | Acabou o **tempo de espera** → *Half-Open* |
| ***Half-Open*** (meio-aberto) | Passam **poucas** chamadas de teste | Deu certo → *Closed*; falhou → *Open* |

> [!DECORE]
> Pense na eletricidade: circuito **fechado** conduz a corrente. **Aberto** interrompe.

> [!PEGADINHA]
> De *Open* **nunca** se vai direto para *Closed*. O caminho passa sempre por ***Half-Open***.

## 3. O que se configura

**O que é:** os parâmetros do disjuntor.

| Parâmetro | Exemplo |
|---|---|
| **Limite de falhas** | Abrir com 50% de erros |
| **Janela** de observação | Nas últimas 20 chamadas |
| **Tempo aberto** | Esperar 30 segundos |
| **Chamadas de teste** | 3 no *Half-Open* |
| **Lentidão** | Contar chamada lenta como falha |

```yaml
resilience4j.circuitbreaker:
  instances:
    bureau:
      slidingWindowSize: 20
      failureRateThreshold: 50
      waitDurationInOpenState: 30s
      permittedNumberOfCallsInHalfOpenState: 3
```

> [!PEGADINHA]
> Erro do **cliente**, como senha errada ou dado inválido (4xx), em geral **não** deve contar: o serviço está funcionando.

## 4. Com os outros padrões

**O que é:** o que cada um faz na mesma chamada.

| Padrão | Diz |
|---|---|
| ***Timeout*** | "Não espero mais que 2 segundos" |
| ***Retry*** | "Vou **tentar de novo**" |
| ***Circuit Breaker*** | "Vou **parar de tentar**" |
| ***Fallback*** | "Enquanto isso, entrego **isto**" |

> [!DECORE]
> Falha **passageira**: *Retry*. Falha **persistente**: *Circuit Breaker*.

> [!PEGADINHA]
> O *Circuit Breaker* **não conserta** o serviço que falhou. Ele protege **quem chama** e alivia quem está com problema.

# Questões

### Inédita

No padrão *Circuit Breaker*, o estado em que as chamadas são rejeitadas imediatamente, sem alcançar o serviço de destino, é o

(A) *Closed*.
(B) *Open*.
(C) *Half-Open*.
(D) *Ready*.
(E) *Waiting*.
Gabarito: B
Comentário: aberto interrompe a corrente. O nome engana: *Closed* (A) é o estado normal, em que tudo passa.

### Inédita

Um *Circuit Breaker* está no estado *Half-Open*. A primeira chamada de teste ao serviço remoto falhou. O comportamento esperado é

(A) passar a *Closed* e liberar todas as chamadas.
(B) permanecer em *Half-Open* por tempo indeterminado.
(C) encerrar a aplicação que fez a chamada.
(D) voltar a *Open* e iniciar um novo período de espera.
(E) reiniciar o serviço remoto.
Gabarito: D
Comentário: o teste mostrou que o serviço ainda não se recuperou. O disjuntor abre de novo. Se tivesse dado certo, fecharia.

### Inédita

O serviço A chama o serviço B, que está fora do ar há vários minutos. A cada requisição, A aguarda o limite de tempo, prende uma *thread* e falha. Para que A pare temporariamente de chamar B e responda de imediato, deve-se aplicar o padrão

(A) *Circuit Breaker*.
(B) *Service Discovery*.
(C) *Retry* com mais tentativas.
(D) CQRS.
(E) *Strangler Fig*.
Gabarito: A
Comentário: falha persistente pede o disjuntor. Mais tentativas (C) prenderiam ainda mais *threads*.

### Inédita

Considere as afirmativas sobre o *Circuit Breaker*:

I. No estado *Closed*, as chamadas são encaminhadas normalmente e as falhas são monitoradas.
II. Decorrido o tempo de espera, o circuito passa diretamente de *Open* para *Closed*.
III. Pode ser combinado com *fallback*, para oferecer uma resposta alternativa.

Está correto o que consta em

(A) I, apenas.
(B) II, apenas.
(C) I e II, apenas.
(D) II e III, apenas.
(E) I e III, apenas.
Gabarito: E
Comentário: o item II está errado: após a espera, passa a *Half-Open*, e só fecha se os testes derem certo.

### Inédita

Um *Circuit Breaker* foi configurado com janela de 10 chamadas e limite de 50% de falhas. Nas últimas 10 chamadas, 7 falharam por indisponibilidade do serviço. O circuito deve

(A) permanecer fechado, pois 3 chamadas tiveram sucesso.
(B) passar a *Half-Open* imediatamente.
(C) abrir e bloquear novas chamadas pelo tempo configurado.
(D) aumentar o limite para 70%.
(E) repetir as 7 chamadas até que todas tenham sucesso.
Gabarito: C
Comentário: 70% passa do limite de 50%: de *Closed* vai para *Open*. O *Half-Open* (B) só vem depois da espera.
