---
topico: 851adb849cf18134
menu: Desempenho e carga
titulo: Testes de desempenho, carga e estresse
---
## O que focar

1. **Os três nomes:** normal, máximo previsto e acima do máximo.
2. **Os parentes:** pico, resistência, volume e escalabilidade.
3. **As medidas:** tempo de resposta, vazão e percentil.

## 1. Os três principais

**O que é:** testes não funcionais que diferem pela **quantidade de uso** aplicada.

| Teste | Quanto de uso | Pergunta |
|---|---|---|
| **Desempenho** | **Esperado** | É rápido o bastante? |
| **Carga** | Sobe até o **máximo previsto** | Aguenta o pico planejado? |
| **Estresse** | **Acima** do máximo, ou com poucos recursos | Onde quebra? Recupera-se? |

> [!EXEMPLO]
> App previsto para até 10 mil usuários simultâneos. Com 3 mil: **desempenho**. Subindo até 10 mil: **carga**. Com 20 mil, até cair: **estresse**.

> [!DECORE]
> Carga vai **até** o limite. Estresse **passa** do limite.

> [!PEGADINHA]
> No estresse, quebrar **não é** reprovação. O objetivo é descobrir o **ponto de ruptura** e ver se o sistema falha de forma controlada e volta a funcionar.

> [!ATENCAO]
> Alguns autores tratam "desempenho" como o **grupo inteiro**, com carga e estresse dentro dele. Se a questão pedir a diferença, use a tabela.

## 2. Os parentes

**O que é:** variações do mesmo grupo, reconhecidas por uma palavra.

| Teste | Palavra-chave |
|---|---|
| **Pico** (*spike*) | Aumento **repentino** |
| **Resistência** (*soak*, longevidade) | Uso normal por **muito tempo** |
| **Volume** | Grande quantidade de **dados** |
| **Escalabilidade** | Melhora ao **acrescentar recursos**? |

> [!DECORE]
> Carga = muitos **usuários**. Volume = muitos **dados**. Resistência = muitas **horas**.

> [!EXEMPLO]
> O sistema fica mais lento depois de três dias no ar por causa de um **vazamento de memória**. Só o teste de **resistência** revela isso.

## 3. O que se mede

**O que é:** os números que dizem se o resultado foi bom.

| Medida | Significa |
|---|---|
| **Tempo de resposta** | Do pedido até a resposta completa |
| **Latência** | A espera até a resposta **começar** |
| **Vazão** (*throughput*) | Operações **por segundo** |
| **Taxa de erro** | Percentual de pedidos que falham |
| **Uso de recursos** | CPU, memória, disco, rede |
| **Percentil 95** (p95) | **95%** dos pedidos foram **iguais ou mais rápidos** que esse valor |

> [!PEGADINHA]
> A **média** engana. Nove respostas em 1 segundo e uma em 11 dão média de 2 segundos, e um usuário esperou 11. O percentil mostra isso.

## 4. Na prática

**O que é:** como se faz esse tipo de teste.

1. Definir a **meta**: "p95 de até 2 segundos com 10 mil usuários".
2. Usar ambiente **parecido com a produção**.
3. Simular usuários com uma ferramenta: **JMeter**, **Gatling**, **k6** ou **Locust**.
4. Medir, achar o **gargalo**, corrigir e repetir.

> [!PEGADINHA]
> **JMeter** é de carga e desempenho. **JUnit** é de unidade. **Selenium** é de interface web. A FCC gosta de trocar os nomes.

# Questões

### Inédita

Um sistema de pagamentos foi projetado para até 5.000 transações por minuto. Em um teste, a equipe aumentou gradualmente o volume até chegar a 5.000, observando o comportamento no pico previsto. Em outro, continuou aumentando até o sistema parar de responder. Os testes são, respectivamente, de

(A) estresse e carga.
(B) desempenho e volume.
(C) carga e estresse.
(D) carga e resistência.
(E) volume e estresse.
Gabarito: C
Comentário: até o máximo previsto é carga. Além dele, até a ruptura, é estresse.

### Inédita

Para descobrir se há vazamento de memória, a equipe manteve o sistema sob uso normal e contínuo durante 72 horas. Esse teste é denominado teste de

(A) pico.
(B) volume.
(C) estresse.
(D) fumaça.
(E) resistência.
Gabarito: E
Comentário: uso normal por tempo longo é resistência (*soak*). No estresse, o uso passaria do limite.

### Inédita

Em um relatório de testes consta que o **p95** do tempo de resposta é de 1,8 segundo. Isso significa que

(A) a média dos tempos de resposta é de 1,8 segundo.
(B) 95% das requisições foram respondidas em até 1,8 segundo.
(C) 95% das requisições demoraram mais de 1,8 segundo.
(D) o maior tempo de resposta registrado foi de 1,8 segundo.
(E) 95 usuários simultâneos foram atendidos em 1,8 segundo.
Gabarito: B
Comentário: o percentil 95 separa os 95% mais rápidos. Os 5% restantes demoraram mais, e o máximo pode ser bem maior (D).

### Inédita

Minutos depois de uma campanha na TV, o número de acessos a um site pode passar de 200 para 20.000 em poucos segundos. Para avaliar esse comportamento, o teste mais específico é o de

(A) pico (*spike*).
(B) resistência (*soak*).
(C) regressão.
(D) usabilidade.
(E) integração.
Gabarito: A
Comentário: aumento **repentino** é a marca do teste de pico. Na carga, a subida costuma ser gradual.

### Inédita

A ferramenta adequada para simular milhares de usuários simultâneos e medir tempo de resposta e vazão de uma aplicação web é

(A) JUnit.
(B) Mockito.
(C) SonarQube.
(D) Apache JMeter.
(E) Swagger.
Gabarito: D
Comentário: o JMeter gera carga e mede o desempenho. JUnit e Mockito são de teste unitário, SonarQube analisa o código e Swagger documenta APIs.
