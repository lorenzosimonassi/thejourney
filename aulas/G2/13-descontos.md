---
topico: caf267c9595b5278
menu: Descontos
titulo: Descontos simples e compostos
---
## O que focar

1. **Comercial (bancário):** a taxa incide sobre o valor **nominal**.
2. **Racional:** a taxa incide sobre o valor **atual**. É juro ao contrário.
3. **Taxa efetiva:** o que se pagou ÷ o que se **recebeu**.

## 1. As palavras da matéria

**O que é:** desconto é o abatimento por receber um dinheiro antes do vencimento. A empresa leva uma duplicata ao banco e recebe menos hoje.

| Letra | Nome | O que é |
|---|---|---|
| `N` | Valor **nominal** (de face) | O que está escrito no título, pago no vencimento |
| `A` | Valor **atual** (líquido, presente) | O que se recebe hoje |
| `D` | Desconto | `N − A` |
| `t` | Prazo | Tempo que **falta** para vencer |

## 2. Desconto simples

**O que é:** o desconto calculado com juros simples. Há dois tipos, e a diferença é a base.

| | Comercial ("por fora", bancário) | Racional ("por dentro") |
|---|---|---|
| **Base** | Nominal `N` | Atual `A` |
| **Desconto** | `D = N × i × t` | `D = A × i × t` |
| **Valor atual** | `A = N × (1 − i × t)` | `A = N ÷ (1 + i × t)` |

> [!EXEMPLO]
> Título de R$ 11.000, a 5% ao mês, 2 meses antes. **Comercial:** desconta 10% de 11.000 = 1.100, sobram **9.900**. **Racional:** 11.000 ÷ 1,10 = **10.000**, desconto de 1.000.

> [!DECORE]
> Com a mesma taxa e o mesmo prazo, o **comercial desconta mais**. Entre os dois: `D comercial = D racional × (1 + i × t)`.

> [!PEGADINHA]
> Se a questão não diz o tipo mas fala em **banco** ou **duplicata**, costuma ser o comercial. Se fala em "taxa de juros" ou "valor atual", olhe com calma.

## 3. Desconto composto

**O que é:** o mesmo raciocínio, com o tempo no **expoente**.

| | Comercial composto | Racional composto |
|---|---|---|
| **Valor atual** | `A = N × (1 − i)^t` | `A = N ÷ (1 + i)^t` |
| **Desconto** | `D = N − A` | `D = N − A` |

> [!EXEMPLO]
> N = R$ 12.100, a 10% ao mês, 2 meses. **Racional:** 12.100 ÷ 1,21 = **10.000**. **Comercial:** 12.100 × 0,81 = **9.801**.

> [!DECORE]
> Racional **divide** por (1 + i). Comercial **multiplica** por (1 − i). O racional composto é o juro composto de trás para a frente.

## 4. Taxa efetiva da operação

**O que é:** o custo verdadeiro para quem descontou. No comercial, ele é sempre **maior** que a taxa anunciada.

```text
taxa efetiva do período = (N − recebido) ÷ recebido = N ÷ recebido − 1
```

> [!EXEMPLO]
> N = 100.000. Desconto de 12% e mais R$ 4.000 de despesas: recebeu 84.000. Taxa: 100.000 ÷ 84.000 − 1 = **19,05%** no período, bem mais que 12%.

> [!PEGADINHA]
> Divida pelo que **entrou na conta**, não pelo nominal. E tire também as **tarifas**.

# Questões

### FCC 2019 | Banrisul, Escriturário, questão 25
Uma duplicata é descontada em um banco 4 meses antes de seu vencimento, segundo uma operação de desconto comercial simples, com uma taxa de desconto de 24% ao ano. O valor do desconto dessa operação foi de R$ 1.800,00. Caso a taxa de desconto utilizada tivesse sido de 18% ao ano, o valor presente teria sido, em R$, de

(A) 20.680,00.
(B) 22.560,00.
(C) 20.700,00.
(D) 23.500,00.
(E) 21.150,00.

Gabarito: E
Comentário: 24% ao ano por 4 meses = 8%. Se 8% de N = 1.800, N = **22.500**. Com 18% ao ano, são 6%: 22.500 × 0,94 = **21.150**. A alternativa C (20.700) é o valor com a taxa antiga.

### FCC 2019 | Prefeitura de São José do Rio Preto-SP, Auditor Fiscal, questão 9
O gerente de uma empresa decidiu autorizar, na data de hoje, que fossem descontados em uma instituição financeira, dois títulos de valores nominais iguais. A soma dos valores atuais correspondentes apresentou um valor igual a R$ 40.920,00 com a utilização da operação de desconto comercial simples a uma taxa de 24% ao ano. Se um dos títulos foi descontado 4 meses antes de seu vencimento e o outro 3 meses antes de seu vencimento, então a soma dos valores dos respectivos descontos foi de

(A) R$ 3.080,00.
(B) R$ 2.860,00.
(C) R$ 2.750,00.
(D) R$ 2.640,00.
(E) R$ 3.520,00.

Gabarito: A
Comentário: 2% ao mês: descontos de 8% e 6%. Valores atuais: 0,92N + 0,94N = 1,86N = 40.920, então N = **22.000**. Descontos: 14% de 22.000 = **3.080**.

### FCC 2011 | Copergás-PE, Analista Contador, questão 36
Considere o desconto, na data de hoje, de dois títulos de valores nominais iguais, conforme descrito abaixo:

I. O primeiro título, descontado 4 meses antes de seu vencimento, com a utilização do desconto comercial simples.
II. O segundo título, descontado 2 meses antes de seu vencimento, com a utilização do desconto racional simples, apresentando um valor atual igual a R$ 20.000,00.

Se em ambos os casos a taxa de desconto considerada foi de 18% ao ano, então, o valor atual do primeiro título é igual a

(A) R$ 18.128,00.
(B) R$ 19.364,00.
(C) R$ 19.673,00.
(D) R$ 19.982,00.
(E) R$ 20.291,00.

Gabarito: B
Comentário: 1,5% ao mês. Título II, racional: N = 20.000 × 1,03 = **20.600**. Título I, comercial: 20.600 × (1 − 0,06) = **19.364**.

### FCC 2013 | SEFAZ-SP, Agente Fiscal de Rendas, questão 33
Um agente deseja descontar hoje um título com vencimento para daqui a 30 dias e tem as seguintes opções:

Banco I: taxa de 3% ao mês, operação de desconto simples racional.
Banco II: taxa de 3% ao mês, operação de desconto simples comercial.
Banco III: taxa de 4% ao mês, operação de desconto composto racional.
Banco IV: taxa de 3,5% ao mês, operação de desconto simples racional.

Para obter o maior valor líquido, ele deve optar pelo Banco

(A) III ou IV.
(B) IV.
(C) III.
(D) II.
(E) I.

Gabarito: E
Comentário: Para N = 100: I, 100 ÷ 1,03 = **97,09**. II, 97,00. III, 100 ÷ 1,04 = 96,15. IV, 100 ÷ 1,035 = 96,62. Em 1 período, simples e composto racionais são iguais, então vence a menor taxa racional.

### FCC 2019 | SEFAZ-BA, Auditor Fiscal, Finanças e Controle Interno, Prova II, questão 33
Quando faltavam três meses para o recebimento de um título, cujo valor nominal era R$ 100.000,00, uma empresa realizou um desconto em uma instituição financeira. A taxa de desconto comercial (desconto simples) oferecida pela instituição financeira foi 4% ao mês e a empresa pagou, adicionalmente, R$ 4.000,00 de despesas de contrato na data do desconto. O valor da taxa efetiva de juros compostos paga pela empresa na operação realizada foi, em percentual ao trimestre,

(A) 12,00
(B) 12,49
(C) 13,64
(D) 19,05
(E) 18,18

Gabarito: D
Comentário: Desconto: 12% = 12.000. Com as despesas, recebeu 100.000 − 16.000 = **84.000**. Taxa: 100.000 ÷ 84.000 = 1,1905, ou **19,05%**. A alternativa C (13,64) esquece as despesas.

### FCC 2023 | Copergás-PE, Analista Economista, questão 58
A empresa Viajantes S.A. realizou, em 01/12/X1, uma operação de desconto de títulos a receber de clientes cujo valor nominal era R$ 300.000, com prazo de recebimento de 4 meses. A instituição financeira cobrou, antecipadamente, juros simples de 3% ao mês calculados sobre o valor nominal e, adicionalmente, despesas bancárias de R$ 500. A taxa de custo efetivo da operação foi 3,2964% ao mês.
Os valores arredondados evidenciados como encargos financeiros no resultado do mês de dezembro de X1 e o saldo líquido da conta correspondente à operação no balanço patrimonial encerrado em 31/12/X1 são, respectivamente, em reais:

(A) 9.500 e 309.500.
(B) 8.686 e 272.186.
(C) 8.573 e 272.573.
(D) 9.000 e 300.000.
(E) 7.905 e 271.405.

Gabarito: B
Comentário: Juros sobre o nominal: é o desconto comercial. 12% de 300.000 = 36.000, mais 500. Recebeu **263.500**. Encargo do 1º mês: 263.500 × 3,2964% = **8.686**. Saldo: 263.500 + 8.686 = **272.186**.

### Inédita
Um título de valor nominal R$ 12.100,00 foi descontado 2 meses antes do vencimento, pelo desconto **racional composto**, à taxa de 10% ao mês. O valor do desconto, em reais, foi

(A) 2.016,67.
(B) 2.100,00.
(C) 2.299,00.
(D) 2.420,00.
(E) 2.541,00.

Gabarito: B
Comentário: A = 12.100 ÷ 1,10² = 12.100 ÷ 1,21 = 10.000. D = **2.100**. A alternativa C é o comercial composto, a D, o comercial simples, e a A, o racional simples.

### Inédita
Um título de R$ 10.000,00 foi descontado 2 meses antes do vencimento, pelo desconto **comercial composto**, à taxa de 10% ao mês. O valor recebido, em reais, foi

(A) 8.000,00.
(B) 8.100,00.
(C) 8.264,46.
(D) 8.333,33.
(E) 9.000,00.

Gabarito: B
Comentário: Comercial composto **multiplica** por (1 − i)^t: 10.000 × 0,90² = **8.100**. A alternativa A é o comercial simples e a C, o racional composto.
