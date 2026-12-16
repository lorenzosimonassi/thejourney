---
topico: 592c017b4f9c15b6
menu: VPL e TIR
titulo: Avaliação de projetos: VPL e TIR
---
## O que focar

1. **VPL > 0:** aceite o projeto.
2. **TIR:** a taxa que zera o VPL. Aceite se **TIR > TMA**.
3. **Payback:** o tempo para recuperar o dinheiro.

## 1. A TMA

**O que é:** Taxa Mínima de Atratividade. É o menor rendimento que o investidor aceita, o que ele ganharia em outra aplicação de risco parecido.

É ela que traz os valores futuros para hoje. Também aparece como **custo de capital** ou **custo de oportunidade**.

## 2. VPL

**O que é:** Valor Presente Líquido. Some as entradas trazidas para hoje e tire o investimento.

```text
VPL = − investimento + F1 ÷ (1 + i) + F2 ÷ (1 + i)² + ...
```

> [!EXEMPLO]
> Investir R$ 1.000 para receber R$ 550 no ano 1 e R$ 726 no ano 2, com TMA de 10%: 550 ÷ 1,10 = 500 e 726 ÷ 1,21 = 600. VPL = 1.100 − 1.000 = **R$ 100**.

| VPL | Significa | Decisão |
|---|---|---|
| **> 0** | Rende **mais** que a TMA | Aceitar |
| **= 0** | Rende **exatamente** a TMA | Indiferente |
| **< 0** | Rende **menos** que a TMA | Rejeitar |

> [!PEGADINHA]
> VPL negativo **não** quer dizer prejuízo em dinheiro. Quer dizer que rende menos que a TMA.

> [!DECORE]
> **VP** é o valor das entradas hoje. **VPL** já tirou o investimento. VP de 5,5 milhões com investimento de 5 milhões dá VPL de **0,5 milhão**.

## 3. TIR

**O que é:** Taxa Interna de Retorno. É a taxa que faz o **VPL ser zero**, o rendimento do próprio projeto.

| Comparação | Decisão |
|---|---|
| TIR **>** TMA | Aceitar |
| TIR **=** TMA | Indiferente |
| TIR **<** TMA | Rejeitar |

**Com uma única entrada**, dá para achar direto:

```text
(1 + TIR)^n = entrada ÷ investimento
```

> [!EXEMPLO]
> Investir 10.000 e receber 12.100 em 2 anos: 1,21 = (1 + TIR)². TIR = **10%** ao ano.

Com várias entradas, a prova dá a taxa pronta ou manda **testar**: coloque a taxa no fluxo e veja se o VPL zera.

```text
Taxa usada    5%      8%     10%     12%     15%
VPL           +       +       0       −       −
                              ↑
                             TIR
```

Quanto maior a taxa usada, menor o VPL. A taxa em que ele passa pelo zero é a TIR.

## 4. VPL ou TIR?

**O que é:** em um projeto convencional (paga no começo, recebe depois), os dois concordam sobre **aceitar ou rejeitar**. Na hora de **comparar** projetos, podem discordar.

| | VPL | TIR |
|---|---|---|
| **Resposta em** | Reais | Porcentagem |
| **Precisa da TMA para calcular?** | **Sim** | Não, só para decidir |
| **Mostra o tamanho do ganho?** | Sim | Não |
| **Problema** | Depende da TMA escolhida | Pode haver **mais de uma** se o fluxo troca de sinal várias vezes |

> [!DECORE]
> Projetos que se excluem e os critérios discordam? Fique com o maior **VPL**.

## 5. Payback e índice de lucratividade

**O que é:** dois indicadores que aparecem junto com VPL e TIR.

| Indicador | O que responde | Aceite quando |
|---|---|---|
| **Payback simples** | Em quanto tempo recupero o dinheiro? Ignora os juros | Menor que o prazo máximo |
| **Payback descontado** | Igual, mas com os valores trazidos para hoje | Menor que o prazo máximo |
| **Índice de lucratividade** | VP das entradas ÷ investimento | **> 1** |

> [!PEGADINHA]
> O payback ignora tudo o que entra **depois** da recuperação. E o descontado é sempre **maior** que o simples, com taxa positiva.

# Questões

### FCC 2023 | Copergás-PE, Analista Economista, questão 50
Ao se fazer a avaliação da viabilidade econômica de um determinado projeto, existem alguns questionamentos importantes, tais como: é possível implementar o projeto com sucesso? O projeto tem chance de trazer o retorno esperado? Quanto tempo o projeto demora para se pagar? Para tentar sanar algumas dessas dúvidas foram desenvolvidos alguns indicadores. Sobre esses indicadores, é correto afirmar:

(A) O Valor Presente Líquido (VPL) é um dos principais indicadores de análise de projetos e, se seu valor for maior do que zero, o projeto deverá ser rejeitado.
(B) Para que o projeto possa ser considerado viável, a Taxa Interna de Retorno (TIR) deve ser menor que a Taxa Mínima de Atratividade (TMA).
(C) Caso o projeto apresente um Payback Descontado (PBD) maior do que Período de Corte (PC), o projeto deverá ser aprovado.
(D) O Payback Descontado (PBD) calcula o número de períodos necessários para tornar o Valor Presente Líquido (VPL) nulo, e deve considerar o Período de Corte (PC).
(E) O Índice de Lucratividade Líquido (ILL) indica a quantidade de riqueza que pode ser gerada pelo projeto, e, sendo menor do que 1, o projeto deverá ser aprovado.

Gabarito: D
Comentário: No payback descontado, as entradas trazidas para hoje **empatam** com o investimento: é o ponto em que o VPL acumulado zera. As outras invertem a regra: VPL > 0 aprova (A), TIR > TMA aprova (B), payback **menor** que o corte aprova (C) e índice **maior** que 1 aprova (E).

### FCC 2023 | Copergás-PE, Analista Economista, questão 51
O hipotético projeto Gastotal, para ser implementado hoje, requer um investimento inicial de R$ 5.000.000,00. O Valor Presente (VP) do projeto, que representa todos os fluxos de caixa esperados em 'n' futuros anos, é de R$ 5.500.000,00 e a Taxa Mínima de Atratividade é de 13%. Considerando a análise de viabilidade de projeto,

(A) como a Taxa Interna de Retorno é inferior à Taxa Mínima de Atratividade, o projeto deve ser considerado inviável.
(B) tendo em vista que o Valor Presente é de R$ 5.500.000,00, o projeto deve ser considerado viável, pois está acima do investimento inicial requerido.
(C) o Valor Presente Líquido (VPL) apresentado pelo projeto é superior à Taxa Mínima de Atratividade, portanto o projeto deve ser considerado viável.
(D) sendo a Taxa Interna de Retorno superior ao Valor Presente Líquido, o projeto deve ser considerado viável.
(E) o projeto não deve ser considerado viável, pois apresenta uma Taxa Interna de Retorno de apenas 5%.

Gabarito: B
Comentário: VPL = 5,5 − 5 = **0,5 milhão**, positivo: viável. C e D comparam reais com porcentagem, o que não faz sentido. Com VPL positivo, a TIR é **maior** que 13%, o que derruba A e E.

### FCC 2019 | Prefeitura de São José do Rio Preto-SP, Auditor Fiscal, questão 12
Considere os 2 fluxos de caixa (I e II) abaixo. Sabe-se que a taxa interna de retorno positiva do fluxo I é igual a 10% ao ano e D é o desembolso inicial do fluxo II.

| Ano | Fluxo I (R$) | Fluxo II (R$) |
|---|---|---|
| 0 | − 5.250,00 | − D |
| 1 | P | 0,00 |
| 2 | P | 2P |

Se a taxa interna de retorno positivo do Fluxo II também é igual a 10% ao ano, então D é igual a

Dado: 1,10² = 1,21

(A) R$ 4.500,00.
(B) R$ 5.250,00.
(C) R$ 5.000,00.
(D) R$ 5.500,00.
(E) R$ 6.000,00.

Gabarito: C
Comentário: Na TIR, as entradas trazidas para hoje igualam o investimento. Fluxo I: P ÷ 1,10 + P ÷ 1,21 = 5.250. Multiplicando por 1,21: 2,1P = 6.352,50, P = **3.025**. Fluxo II: D = 6.050 ÷ 1,21 = **5.000**.

### Inédita
Um projeto exige investimento de R$ 10.000,00 hoje e trará R$ 6.600,00 no fim do 1º ano e R$ 6.050,00 no fim do 2º ano. Com taxa mínima de atratividade de 10% ao ano, o valor presente líquido, em reais, é

(A) 454,55.
(B) 1.000,00.
(C) 1.500,00.
(D) 2.650,00.
(E) 11.000,00.

Gabarito: B
Comentário: 6.600 ÷ 1,10 = 6.000 e 6.050 ÷ 1,21 = 5.000. VP 11.000, menos 10.000: **1.000**. A alternativa D ignora o tempo e a E esquece o investimento.

### Inédita
Um investimento de R$ 20.000,00 retornará um único valor de R$ 28.800,00 daqui a 2 anos. A taxa interna de retorno anual desse investimento é

(A) 12%.
(B) 14%.
(C) 20%.
(D) 22%.
(E) 44%.

Gabarito: C
Comentário: 28.800 ÷ 20.000 = 1,44 = (1 + TIR)². A raiz de 1,44 é 1,20: **20%** ao ano. A alternativa D divide 44% por 2, como nos juros simples.

### Inédita
Um projeto convencional, com um desembolso inicial e entradas nos anos seguintes, tem taxa interna de retorno de 15% ao ano. O valor presente líquido desse projeto, calculado à taxa de 12% ao ano, é

(A) negativo, pois 12% é menor do que 15%.
(B) nulo, pois a taxa interna de retorno zera o valor presente líquido.
(C) positivo, pois a taxa usada é menor do que a taxa interna de retorno.
(D) igual a 3% do investimento inicial.
(E) impossível de classificar sem o valor do investimento.

Gabarito: C
Comentário: O VPL é zero a **15%**. Com taxa menor, as entradas valem mais hoje e o VPL fica **positivo**. O valor exato exigiria o fluxo, mas o sinal, não.

### Inédita
Um sistema custa R$ 40.000,00 e trará economia de R$ 10.000,00 no 1º ano, R$ 15.000,00 no 2º e R$ 20.000,00 no 3º, distribuída por igual ao longo de cada ano. O payback simples é de

(A) 2 anos.
(B) 2 anos e 3 meses.
(C) 2 anos e 6 meses.
(D) 2 anos e 9 meses.
(E) 3 anos.

Gabarito: D
Comentário: Em 2 anos, voltam 25.000. Faltam 15.000 dos 20.000 do 3º ano: 15 ÷ 20 = 0,75 do ano = 9 meses. Total: **2 anos e 9 meses**.
