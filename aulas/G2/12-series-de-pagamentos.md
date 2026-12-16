---
topico: b2df9826ad4b101b
menu: Séries de pagamentos
titulo: Séries de pagamentos (rendas certas)
---
## O que focar

1. **Uma parcela por vez:** com poucas parcelas, leve cada uma para a data pedida e some.
2. **Postecipada ou antecipada:** a primeira parcela é no fim ou no começo?
3. **Quitar antes:** traga as parcelas futuras para hoje.

## 1. O que é uma série

**O que é:** vários pagamentos ou depósitos em datas diferentes. Financiamento, aluguel e previdência são séries.

| Classificação | Tipos |
|---|---|
| **Valor** | **Uniforme** (todas iguais) ou **não uniforme** (variam) |
| **Início** | **Postecipada**: 1ª no fim do 1º período. **Antecipada**: 1ª na hora |
| **Carência** | **Diferida**: a 1ª só vem depois de alguns períodos |
| **Duração** | **Temporária** (tem fim) ou **perpétua** (não tem) |

```text
Postecipada (sem entrada)        Antecipada (com entrada)
0 ─── 1 ─── 2 ─── 3              0 ─── 1 ─── 2 ─── 3
      P     P     P              P     P     P
```

> [!DECORE]
> "Com entrada igual às demais" = **antecipada**. "Primeira parcela um mês depois" = **postecipada**.

## 2. Parcela por parcela

**O que é:** o método que sempre funciona, sem decorar fórmula.

- **Trazer para hoje:** divida por (1 + i)^n.
- **Levar para o futuro:** multiplique por (1 + i)^n.

> [!EXEMPLO]
> Duas parcelas de R$ 1.210, em 1 e 2 meses, a 10% ao mês. Hoje valem 1.210 ÷ 1,10 + 1.210 ÷ 1,21 = 1.100 + 1.000 = **R$ 2.100**.

Serve também quando as parcelas são **diferentes**, caso em que não há fórmula pronta.

## 3. As fórmulas da série uniforme

**O que é:** atalhos para muitas parcelas iguais, postecipadas. `P` é a parcela.

| Quero | Fórmula |
|---|---|
| **Valor presente** | `VP = P × [(1 + i)^n − 1] ÷ [i × (1 + i)^n]` |
| **Valor futuro** | `VF = P × [(1 + i)^n − 1] ÷ i` |
| **Perpétua** | `VP = P ÷ i` |
| **Antecipada** | Resultado da postecipada **× (1 + i)** |

Na prova, o fator costuma vir pronto. Aí basta multiplicar ou dividir:

```text
VP = P × fator            P = VP ÷ fator
```

> [!EXEMPLO]
> Três depósitos de R$ 1.000 a 10%, um no fim de cada mês. Logo após o 3º: 1.210 + 1.100 + 1.000 = **R$ 3.310**.

> [!PEGADINHA]
> O **último** depósito não rende nada se o saldo é calculado logo depois dele. O primeiro rende só n − 1 períodos.

## 4. Quitar antes do fim

**O que é:** pagar hoje as parcelas que faltam, com desconto dos juros que ainda não correram.

1. Separe a parcela que **vence hoje**: ela entra cheia.
2. Traga cada parcela futura, dividindo por (1 + i)^n.
3. Some.

> [!EXEMPLO]
> Faltam a parcela de hoje e mais uma, de R$ 10.000 cada, a 10% ao ano: 10.000 + 10.000 ÷ 1,10 = **R$ 19.091**.

> [!PEGADINHA]
> Parcela que vence **hoje** não tem desconto. Só as futuras têm.

# Questões

### FCC 2019 | SEFAZ-BA, Auditor Fiscal, Finanças e Controle Interno, Prova II, questão 31
Uma empresa obteve um financiamento para ser liquidado em cinco parcelas anuais de mesmo valor, com a primeira parcela vencendo um ano após a data da obtenção do financiamento, e as demais parcelas a cada ano considerando a mesma data inicial. O valor de cada parcela é R$ 10.000,00 e a empresa pagou normalmente as três primeiras parcelas. Na data do vencimento da quarta parcela, a empresa optou por liquidar integralmente o financiamento. Se a taxa de juros compostos negociada para o empréstimo era 10% ao ano, o valor que a empresa desembolsou para liquidar integralmente o financiamento na data de vencimento da quarta parcela foi, arredondando o valor para um número inteiro, em reais,

(A) 19.091.
(B) 19.000.
(C) 20.000.
(D) 17.355.
(E) 18.182.

Gabarito: A
Comentário: A 4ª vence hoje: 10.000 cheios. A 5ª vence em 1 ano: 10.000 ÷ 1,10 = 9.091. Total: **19.091**. A alternativa B desconta 10% em vez de dividir por 1,10.

### FCC 2018 | SEFAZ-GO, Auditor-Fiscal da Receita Estadual, questão 12
O preço à vista de um apartamento é R$ 210.000,00. Jorge fez uma proposta ao proprietário para adquirir esse imóvel pagando-o em três parcelas iguais, a primeira à vista, a segunda após 1 ano e a terceira depois de 2 anos. O proprietário aceitou a proposta, desde que fossem cobrados juros compostos de 100% ao ano sobre o saldo devedor após o pagamento de cada parcela. Nas condições impostas pelo proprietário, o valor de cada uma das três parcelas a serem pagas por Jorge, em reais, deverá ser igual a

(A) 120.000,00.
(B) 90.000,00.
(C) 100.000,00.
(D) 70.000,00.
(E) 130.000,00.

Gabarito: A
Comentário: Série **antecipada**. Com 100% ao ano, o fator é 2. Trazendo tudo para hoje: P + P/2 + P/4 = 1,75P = 210.000. P = **120.000**.

### Inédita
Uma pessoa fez três depósitos mensais de R$ 1.000,00, ao fim de cada mês, em uma aplicação que rende 10% ao mês, a juros compostos. O saldo imediatamente após o terceiro depósito, em reais, é

(A) 3.000,00.
(B) 3.300,00.
(C) 3.310,00.
(D) 3.641,00.
(E) 3.993,00.

Gabarito: C
Comentário: O 1º rende 2 meses (1.210), o 2º rende 1 (1.100) e o 3º, nada (1.000). Soma: **3.310**. A alternativa D, 3.641, é a série **antecipada**: 3.310 × 1,10.

### Inédita
Um equipamento foi vendido em duas parcelas: R$ 1.100,00 em 1 mês e R$ 2.420,00 em 2 meses, sem entrada. Com juros compostos de 10% ao mês, o preço à vista equivalente, em reais, é

(A) 2.880,00.
(B) 3.000,00.
(C) 3.168,00.
(D) 3.200,00.
(E) 3.520,00.

Gabarito: B
Comentário: Série não uniforme: traga uma a uma. 1.100 ÷ 1,10 = 1.000 e 2.420 ÷ 1,21 = 2.000. Total: **3.000**.

### Inédita
Para financiar R$ 21.150,00 em 12 prestações mensais iguais, com a primeira vencendo um mês após o empréstimo, um banco usa uma taxa mensal para a qual o fator de valor presente da série, [(1 + i)ⁿ − 1] ÷ [i × (1 + i)ⁿ], é igual a 10,575. O valor de cada prestação, em reais, é

(A) 1.762,50.
(B) 1.850,00.
(C) 2.000,00.
(D) 2.115,00.
(E) 2.236,00.

Gabarito: C
Comentário: VP = P × fator, então P = 21.150 ÷ 10,575 = **2.000**. A alternativa A divide por 12 e esquece os juros.

### Inédita
Uma fundação quer pagar uma bolsa de R$ 2.000,00 por mês, para sempre, com a primeira paga daqui a um mês. Se o dinheiro rende 0,5% ao mês, o valor que precisa ser aplicado hoje, em reais, é

(A) 100.000,00.
(B) 200.000,00.
(C) 240.000,00.
(D) 400.000,00.
(E) 1.000.000,00.

Gabarito: D
Comentário: Série **perpétua**: VP = P ÷ i = 2.000 ÷ 0,005 = **400.000**. Confira: 0,5% de 400.000 são 2.000, e o capital nunca diminui.

### Inédita
Duas séries têm 6 parcelas mensais iguais e a mesma taxa positiva. Na série X, a primeira parcela é paga no ato. Na série Y, um mês depois. Em relação ao valor presente, é correto afirmar que

(A) o de X é igual ao de Y, pois o número de parcelas é o mesmo.
(B) o de Y é maior, pois há mais tempo para render juros.
(C) o de X é igual ao de Y multiplicado por (1 + i).
(D) o de X é igual ao de Y dividido por (1 + i).
(E) a comparação depende do valor da parcela.

Gabarito: C
Comentário: Em X, todas as parcelas são pagas **um período antes**, então valem mais hoje. Cada uma é multiplicada por **(1 + i)**.
