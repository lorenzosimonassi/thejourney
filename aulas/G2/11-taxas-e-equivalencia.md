---
topico: 3e4651484e6ede0e
menu: Taxas e equivalência
titulo: Taxas, equivalência de capitais e capitalização contínua
---
## O que focar

1. **Nominal → efetiva:** primeiro divida, depois eleve.
2. **Taxa real:** divida os fatores, nunca subtraia.
3. **Data focal:** leve todos os valores para o mesmo dia.
4. **Contínua:** `M = C × e^(i × t)`.

## 1. Nominal e efetiva

**O que é:** a nominal é a anunciada, com capitalização em **outro** período. A efetiva é a que você paga de verdade.

*"15% ao ano, capitalizados bimestralmente"* é **nominal**: a taxa é ao ano, mas os juros entram a cada bimestre.

```text
1º  Divida pela quantidade de períodos:   15% ÷ 6 bimestres = 2,5% ao bimestre  (efetiva)
2º  Eleve para o prazo que quiser:        semestre = 3 bimestres → (1,025)³ − 1
```

> [!EXEMPLO]
> 24% ao ano com capitalização semestral: 24 ÷ 2 = 12% ao semestre. No ano: 1,12² = 1,2544, ou **25,44%** efetivos.

> [!PEGADINHA]
> Ao ano com capitalização mensal, divida por **12**. Com capitalização bimestral, por **6**. O que manda é a **capitalização**.

## 2. Proporcionais e equivalentes

**O que é:** dois modos de trocar o período da taxa.

| | Proporcional | Equivalente |
|---|---|---|
| **Regime** | Juros **simples** | Juros **compostos** |
| **Conta** | Multiplica ou divide | Eleva ou tira raiz |
| **1% ao mês em 1 ano** | 12% | 1,01¹² − 1 = cerca de **12,68%** |
| **21% ao ano em 1 semestre** | 10,5% | √1,21 − 1 = **10%** |

```text
(1 + taxa do ano) = (1 + taxa do mês)^12
```

> [!DECORE]
> Equivalentes dão o **mesmo montante**, no mesmo prazo, para o mesmo capital.

## 3. Taxa real e inflação

**O que é:** quanto o dinheiro cresceu de verdade, depois de descontar a alta dos preços.

```text
(1 + aparente) = (1 + real) × (1 + inflação)

real = (1 + aparente) ÷ (1 + inflação) − 1
```

> [!EXEMPLO]
> Rendeu 9,2% com inflação de 5%: 1,092 ÷ 1,05 = 1,04. Taxa real: **4%**.

> [!PEGADINHA]
> 9,2% − 5% = 4,2% está **errado**. As alternativas sempre trazem a subtração.

Se a aplicação rendeu **menos** que a inflação, a taxa real é **negativa**: você perdeu poder de compra.

## 4. Equivalência de capitais

**O que é:** comparar valores de datas diferentes. R$ 100 hoje não é o mesmo que R$ 100 em um ano.

1. Escolha uma **data focal**, um dia de referência.
2. Leve tudo para lá: **para a frente, multiplique** por (1 + i)^n; **para trás, divida**.
3. Iguale as duas formas de pagar.

> [!EXEMPLO]
> Devo R$ 1.000 hoje e R$ 1.100 em 1 mês, a 10% ao mês. Quero pagar tudo em 2 meses: 1.000 × 1,21 + 1.100 × 1,10 = 1.210 + 1.210 = **R$ 2.420**.

> [!DECORE]
> Nos juros **compostos**, qualquer data focal dá a mesma resposta. Nos **simples**, a data muda o resultado.

## 5. Capitalização contínua

**O que é:** juros que entram no saldo a todo instante, como se os períodos fossem infinitamente pequenos.

```text
M = C × e^(i × t)          e = cerca de 2,718
```

| Capitalização de 12% ao ano | Montante de R$ 1.000 em 1 ano |
|---|---|
| Anual | 1.120,00 |
| Semestral | 1.123,60 |
| Mensal | 1.126,83 |
| **Contínua** | **1.127,50** |

Para achar o tempo ou a taxa, use o **logaritmo natural**: se `e^(i × t) = 2`, então `i × t = ln 2`.

> [!EXEMPLO]
> R$ 10.000 a 6% ao ano, contínuos, por 5 anos: i × t = 0,30. Com e^0,30 = 1,35, M = **R$ 13.500**.

> [!DECORE]
> Com a mesma taxa nominal, quanto **mais** capitalizações, maior o montante. A contínua é o **limite**.

# Questões

### FCC 2019 | Banrisul, Escriturário, questão 23
Uma taxa de juros nominal, de 15% ao ano, com capitalização bimestral, corresponde a uma taxa de juros efetiva de

(A) [(1 + 0,15 ÷ 12)² − 1] ao bimestre.
(B) (¹²√1,15 − 1) ao mês.
(C) 6 (⁶√1,15 − 1) ao ano.
(D) [(1 + 0,15 ÷ 6)³ − 1] ao semestre.
(E) [(1 + 0,15 ÷ 12)³ − 1] ao trimestre.

Gabarito: D
Comentário: Bimestral: divide por **6**, e só a alternativa D faz isso. A taxa do bimestre é 0,15 ÷ 6. Um semestre tem 3 bimestres: eleva a **3**.

### FCC 2019 | Banrisul, Escriturário, questão 24
A taxa de inflação, em um determinado período, foi igual a 5%. Um capital no valor de R$ 20.000,00 aplicado durante esse período permitiu que fosse resgatado um montante de R$ 21.840,00. No final do período de aplicação, a taxa real de juros r correspondente é tal que

(A) 4,5% < r ≤ 5%.
(B) r ≤ 4%.
(C) r > 5,5%.
(D) 4% < r ≤ 4,5%.
(E) 5% < r ≤ 5,5%.

Gabarito: B
Comentário: Aparente: 21.840 ÷ 20.000 = 1,092. Real: 1,092 ÷ 1,05 = 1,04, exatamente **4%**. Quem subtrai acha 4,2% e cai na alternativa D.

### FCC 2013 | Banco do Brasil, Escriturário (Seleção 2012/003), questão 19
Certo capital foi aplicado por um ano à taxa de juros de 6,59% a.a. Se no mesmo período a inflação foi de 4,5%, a taxa real de juros ao ano dessa aplicação foi, em %, de

(A) 2,2.
(B) 1,9.
(C) 2,0.
(D) 2,1.
(E) 1,8.

Gabarito: C
Comentário: 1,0659 ÷ 1,045 = 1,02: **2,0%**. A subtração daria 2,09, arredondada para a pegadinha da alternativa D.

### FCC 2013 | SEFAZ-SP, Agente Fiscal de Rendas, questão 32
Um investidor aplicou um capital de R$ 5.000,00, resgatando o total de R$ 5.800,00 ao final de um quadrimestre. Nesse período, a taxa de inflação foi de 2%. Das taxas abaixo, a que mais se aproxima da taxa real de juros desse período é

(A) 14,0%
(B) 13,8%
(C) 13,7%
(D) 13,6%
(E) 13,5%

Gabarito: C
Comentário: Aparente: 5.800 ÷ 5.000 = 1,16. Real: 1,16 ÷ 1,02 = 1,1373, ou **13,7%**. A alternativa A é a subtração, 16 − 2.

### FCC 2019 | SEFAZ-BA, Auditor Fiscal, Finanças e Controle Interno, Prova II, questão 35
Uma empresa tem uma dívida para cumprir que é composta das seguintes parcelas:
- Parcela de R$ 5.000,00 que vence na data de hoje;
- Parcela de R$ 8.000,00 que vence de hoje a um mês.

A empresa está com problemas no seu fluxo de caixa e deseja renegociar o pagamento da dívida, propondo ao credor a seguinte forma de pagamento:
- Pagar uma parcela de R$ 2.000,00 na data de hoje;
- Liquidar o saldo remanescente da dívida em uma única parcela que será paga de hoje a três meses.

Se a taxa de juros compostos cobrada pelo credor é 3% ao mês, o valor da parcela a ser paga no final de três meses, desprezando-se os centavos, será, em reais,

(A) 12.020
(B) 11.990
(C) 11.736
(D) 11.000
(E) 11.765

Gabarito: E
Comentário: Data focal: 3 meses. Hoje ficam devendo 3.000, que andam 3 meses: 3.000 × 1,03³ = 3.278,18. Os 8.000 andam 2 meses: 8.000 × 1,03² = 8.487,20. Soma: **11.765**.

### Inédita
Um empréstimo cobra 24% ao ano, com capitalização semestral. A taxa efetiva anual é

(A) 24,00%.
(B) 24,72%.
(C) 25,44%.
(D) 26,82%.
(E) 28,00%.

Gabarito: C
Comentário: 24 ÷ 2 = 12% ao semestre. 1,12² = 1,2544: **25,44%**.

### Inédita
No regime de juros compostos, a taxa semestral equivalente a 21% ao ano é

(A) 10,0%.
(B) 10,5%.
(C) 11,0%.
(D) 11,5%.
(E) 12,0%.

Gabarito: A
Comentário: Um ano tem 2 semestres: (1 + i)² = 1,21, então 1 + i = 1,10. Taxa de **10%**. A alternativa B é a proporcional, dos juros simples.

### Inédita
Um capital de R$ 10.000,00 foi aplicado por 5 anos, à taxa de 6% ao ano, com capitalização contínua. Considerando e⁰·³⁰ = 1,35, o montante, em reais, é

(A) 13.000,00.
(B) 13.382,00.
(C) 13.500,00.
(D) 14.800,00.
(E) 16.000,00.

Gabarito: C
Comentário: M = C × e^(i × t), com i × t = 0,06 × 5 = 0,30. 10.000 × 1,35 = **13.500**. A alternativa A é o juro simples e a B, o composto anual.

### Inédita
Um capital é aplicado à taxa de 10% ao ano, com capitalização contínua. Considerando ln 2 = 0,69, o tempo para que ele dobre de valor é de

(A) 5,0 anos.
(B) 6,9 anos.
(C) 7,3 anos.
(D) 10,0 anos.
(E) 20,0 anos.

Gabarito: B
Comentário: Dobrar é e^(0,10 × t) = 2. Aplicando ln: 0,10 × t = 0,69, então t = **6,9 anos**. Não depende do valor do capital. Nos juros simples, seriam 10 anos.
