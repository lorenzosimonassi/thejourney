---
topico: c414227b66651229
menu: Caixa-preta e branca
titulo: Testes funcionais, não funcionais, caixa-preta e caixa-branca
---
## O que focar

1. **Caixa-preta × caixa-branca:** quem olha o código.
2. **Funcional × não funcional:** o que faz × como faz.
3. **As técnicas** de cada caixa, principalmente **valor limite**.

## 1. Funcional e não funcional

**O que é:** a divisão pelo **objetivo** do teste.

| | **Funcional** | **Não funcional** |
|---|---|---|
| Pergunta | **O que** o sistema faz está certo? | **Como** ele se comporta? |
| Base | Requisitos funcionais | Requisitos não funcionais |
| Exemplos | Login, cálculo, cadastro | Desempenho, carga, segurança, usabilidade |

> [!EXEMPLO]
> "A transferência debita uma conta e credita a outra": funcional. "A transferência leva menos de 2 segundos": não funcional.

## 2. Caixa-preta e caixa-branca

**O que é:** a divisão pelo **quanto se conhece do código**.

| | **Caixa-preta** | **Caixa-branca** | **Caixa-cinza** |
|---|---|---|---|
| Vê o código? | **Não** | **Sim** | Em parte |
| Base | **Especificação** | **Estrutura interna** | As duas |
| Outros nomes | Funcional, comportamental | **Estrutural**, caixa de vidro | Híbrido |

> [!DECORE]
> **Preta:** só vejo entrada e saída. **Branca:** vejo tudo por dentro.

> [!PEGADINHA]
> "Teste **estrutural**" é caixa-**branca**. Muitas questões usam "teste funcional" como sinônimo de caixa-**preta**.

## 3. Técnicas de caixa-preta

**O que é:** formas de escolher poucos casos de teste que valem por muitos.

| Técnica | Ideia |
|---|---|
| **Partição de equivalência** | Dividir as entradas em **grupos** e testar **um de cada** |
| **Análise de valor limite** | Testar nas **bordas** dos grupos |
| **Tabela de decisão** | Testar **combinações** de condições |
| **Transição de estados** | Testar as **mudanças de situação** |
| **Grafo de causa-efeito** | Ligar causas a efeitos esperados |

> [!EXEMPLO]
> O campo aceita idade de **18 a 65**.
> Partições: abaixo de 18, de 18 a 65, acima de 65. Basta um valor de cada: 10, 40, 80.
> Valores limite: **17, 18, 65, 66**.

> [!PEGADINHA]
> Os defeitos costumam ficar nas bordas, como trocar `>` por `>=`. Por isso o valor limite **completa** a partição, não a substitui.

## 4. Técnicas de caixa-branca

**O que é:** formas de garantir que o **código** foi exercitado.

| Cobertura | Exige passar por |
|---|---|
| **De instruções** | Todas as **linhas** |
| **De decisões** (ramos) | O lado **verdadeiro e o falso** de cada `if` |
| **De condições** | Cada **parte** de uma condição composta |
| **De caminhos** | Todos os **caminhos** possíveis |

A **complexidade ciclomática** (McCabe) dá o número de caminhos independentes:

`V(G) = E − N + 2` (arestas menos nós, mais 2) ou **número de decisões simples + 1**.

> [!DECORE]
> Cobrir **todas as decisões** cobre todas as instruções. O contrário **não** vale.

```java
if (saldo >= valor) {
    saldo = saldo - valor;
}
```

> [!EXEMPLO]
> No código da aula, **um** teste com saldo suficiente passa por todas as instruções. Para cobrir as decisões, é preciso **outro**, com saldo insuficiente. Complexidade: 1 decisão + 1 = **2**.

# Questões

### FCC 2014 | TJ-AP, Analista Judiciário, TI, Desenvolvimento de Sistemas, questão 47

No Tribunal de Justiça do Estado do Amapá, um *software* está passando por um teste no qual são verificadas as suas funcionalidades sem preocupação com os detalhes de implementação. Nesse processo de teste estão sendo realizadas a identificação das funcionalidades que o *software* deve realizar e a criação dos casos de testes capazes de checar se essas funcionalidades estão sendo realizadas adequadamente. Trata-se do teste

(A) alfa.
(B) de integração.
(C) de caixa-branca.
(D) de unidade.
(E) de caixa-preta.
Gabarito conferido: E
Comentário: "sem preocupação com os detalhes de implementação" é a senha da caixa-preta.

### Inédita

Um campo aceita valores inteiros de 100 a 5.000. Pela análise de valor limite, considerando os limites e os valores imediatamente fora deles, os casos de teste são

(A) 100, 2.500 e 5.000.
(B) 99, 100, 5.000 e 5.001.
(C) 0, 100 e 10.000.
(D) 50, 3.000 e 6.000.
(E) 101, 2.500 e 4.999.
Gabarito: B
Comentário: são as bordas e os vizinhos de fora. A letra D é um exemplo de partição de equivalência: um valor qualquer de cada grupo.

### Inédita

Considere o trecho de código:

```java
if (renda > 3000) {
    limite = 1000;
}
if (clienteAntigo) {
    limite = limite + 500;
}
```

A complexidade ciclomática desse trecho é

(A) 1.
(B) 2.
(C) 3.
(D) 4.
(E) 5.
Gabarito: C
Comentário: são duas decisões simples, mais 1: 3. Cuidado: existem 4 combinações de caminhos, mas só 3 são **independentes**.

### Inédita

Um testador, com acesso ao código-fonte, criou casos de teste para que cada decisão fosse avaliada como verdadeira e como falsa. A técnica e o critério usados são, respectivamente,

(A) caixa-branca e cobertura de decisões.
(B) caixa-preta e partição de equivalência.
(C) caixa-branca e análise de valor limite.
(D) caixa-preta e cobertura de instruções.
(E) caixa-cinza e transição de estados.
Gabarito: A
Comentário: acesso ao código indica caixa-branca. Verdadeiro e falso em cada decisão é cobertura de decisões, ou de ramos.

### Inédita

São exemplos de testes **não funcionais** de um aplicativo bancário:

(A) verificar se o extrato mostra os lançamentos do período e se o *login* recusa senha errada.
(B) verificar se o cálculo de juros está correto e se o CPF é validado.
(C) verificar se o agendamento pode ser cancelado e se o comprovante é gerado.
(D) medir o tempo de resposta da consulta de saldo e avaliar a facilidade de uso das telas.
(E) verificar se a transferência debita uma conta e credita a outra.
Gabarito: D
Comentário: tempo de resposta e facilidade de uso são qualidades, o **como**. Todas as outras verificam funções.
