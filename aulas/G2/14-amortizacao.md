---
topico: bf13104751ef6317
menu: SAC, Price e SAM
titulo: Amortização: SAC, Price e Sistema Misto
---
## O que focar

1. **Prestação = amortização + juros.** Juros sempre sobre o saldo devedor.
2. **SAC:** amortização constante. **Price:** prestação constante.
3. **Qualquer linha do SAC sem montar a tabela:** ache o saldo e calcule os juros.

## 1. A base de tudo

**O que é:** amortizar é devolver o valor emprestado. Cada prestação paga os juros do período e abate um pedaço da dívida.

```text
juros        = taxa × saldo devedor ANTERIOR
prestação    = amortização + juros
novo saldo   = saldo anterior − amortização
```

> [!PEGADINHA]
> Só a **amortização** reduz a dívida. Os juros não abatem nada.

## 2. SAC

**O que é:** Sistema de Amortização Constante. Todo mês você devolve a mesma fatia do empréstimo.

```text
A = D ÷ n        (dívida ÷ número de prestações)
```

Empréstimo de R$ 800.000 em 5 prestações, a 4% por período:

| Nº | Amortização | Juros | Prestação | Saldo |
|---|---|---|---|---|
| 0 | | | | 800.000 |
| 1 | 160.000 | 32.000 | 192.000 | 640.000 |
| 2 | 160.000 | 25.600 | 185.600 | 480.000 |
| 3 | 160.000 | 19.200 | 179.200 | 320.000 |
| 4 | 160.000 | 12.800 | 172.800 | 160.000 |
| 5 | 160.000 | 6.400 | 166.400 | 0 |

**Ir direto à prestação `k`**

```text
saldo antes da k-ésima  =  A × (n − k + 1)
juros da k-ésima        =  i × A × (n − k + 1)
```

> [!EXEMPLO]
> R$ 10.000 em 50 vezes, a 2%: A = 200. Na 10ª, faltam 41 amortizações: saldo 8.200 e juros de **R$ 164**.

> [!DECORE]
> No SAC, juros e prestação caem sempre o mesmo valor: **i × A**. A **última** tem juros de apenas i × A.

## 3. Price (francês)

**O que é:** todas as prestações são iguais. No começo, quase tudo é juro; no fim, quase tudo é amortização.

```text
P = D × fator de recuperação de capital (FRC)
FRC = [i × (1 + i)^n] ÷ [(1 + i)^n − 1]
```

Empréstimo de R$ 50.000 a 2% ao mês, 20 vezes, FRC 0,0612:

| Nº | Prestação | Juros | Amortização | Saldo |
|---|---|---|---|---|
| 0 | | | | 50.000,00 |
| 1 | 3.060,00 | 1.000,00 | 2.060,00 | 47.940,00 |
| 2 | 3.060,00 | 958,80 | 2.101,20 | 45.838,80 |

O roteiro é sempre o mesmo: **juros** sobre o saldo, **amortização** = prestação − juros, **novo saldo**.

> [!DECORE]
> No Price, a amortização **cresce** multiplicando por (1 + i): 2.060 × 1,02 = 2.101,20.

## 4. SAM (misto)

**O que é:** a prestação é a **média** entre a do SAC e a do Price.

```text
P do SAM = (P do SAC + P do Price) ÷ 2
```

> [!EXEMPLO]
> 1ª prestação: SAC R$ 1.200 e Price R$ 1.113. SAM: (1.200 + 1.113) ÷ 2 = **R$ 1.156,50**.

## 5. Comparando os três

**O que é:** para a mesma dívida, taxa e prazo.

| | SAC | SAM | Price |
|---|---|---|---|
| **Prestação** | Decrescente | Decrescente | **Constante** |
| **Amortização** | **Constante** | Crescente | Crescente |
| **Juros** | Decrescentes | Decrescentes | Decrescentes |
| **1ª prestação** | A **maior** | Média | A menor |
| **Última prestação** | A **menor** | Média | A maior |
| **Total de juros** | O **menor** | Médio | O maior |

> [!DECORE]
> O SAC começa mais caro e termina mais barato. Como abate a dívida antes, paga **menos juros** no total.

> [!PEGADINHA]
> O valor presente das prestações é **igual** nos três, pela taxa do contrato. Pagar menos juros não quer dizer taxa menor.

# Questões

### FCC 2013 | Banco do Brasil, Escriturário (Seleção 2012/003), questão 20
Um empréstimo de R$ 800.000,00 deve ser devolvido em 5 prestações semestrais pelo Sistema de Amortizações Constantes (SAC) à taxa de 4% ao semestre. O quadro demonstrativo abaixo contém, em cada instante do tempo (semestre), informações sobre o saldo devedor (SD), a amortização (A), o juro (J) e a prestação (P) referentes a esse empréstimo. Observe que o quadro apresenta dois valores ilegíveis.

| Semestre | SD (em R$) | A (em R$) | J (em R$) | P (em R$) |
|---|---|---|---|---|
| 0 | 800.000,00 | – | – | – |
| 1 | 640.000,00 | 160.000,00 | 32.000,00 | 192.000,00 |
| 2 | 480.000,00 | 160.000,00 | 25.600,00 | 185.600,00 |
| 3 | 320.000,00 | 160.000,00 | 19.200,00 | 179.200,00 |
| 4 | 160.000,00 | 160.000,00 | 12.800,00 | 172.800,00 |
| 5 | – | 160.000,00 | ######## | ######### |

Se o quadro estivesse com todos os valores legíveis, o valor correto da prestação P, no último campo à direita, na linha correspondente ao semestre 5, da tabela, seria de

(A) 167.500,00.
(B) 166.400,00.
(C) 162.600,00.
(D) 168.100,00.
(E) 170.300,00.

Gabarito: B
Comentário: Juros sobre o saldo anterior: 4% de 160.000 = 6.400. Prestação: 160.000 + 6.400 = **166.400**. Outro caminho: a prestação cai 6.400 por vez, e 172.800 − 6.400 dá o mesmo.

### FCC 2019 | Prefeitura de São José do Rio Preto-SP, Auditor Fiscal, questão 10
Um empréstimo foi concedido a uma empresa para aquisição de um equipamento. A dívida correspondente deverá ser quitada por meio de 30 prestações mensais e consecutivas, vencendo a 1ª prestação 1 mês após a data da concessão do empréstimo. Utilizou-se o sistema de amortização constante (SAC) a uma taxa mensal positiva de juros i e o valor da 10ª prestação será igual a R$ 7.100,00. Dado que, no valor desta prestação, R$ 5.000,00 correspondem ao valor da amortização incluído no valor de cada prestação e R$ 2.100,00 correspondem ao valor dos respectivos juros, obtém-se que o valor da 20ª prestação será igual a

(A) R$ 6.150,00.
(B) R$ 6.200,00.
(C) R$ 6.050,00.
(D) R$ 6.100,00.
(E) R$ 6.000,00.

Gabarito: D
Comentário: Antes da 10ª, faltam 21 amortizações: saldo 105.000. Juros de 2.100 = **2%**. Antes da 20ª, faltam 11: saldo 55.000, juros 1.100. Prestação: **6.100**.

### FCC 2019 | Prefeitura de São José do Rio Preto-SP, Auditor Fiscal, questão 11
Observando o plano de pagamentos referente a uma dívida no valor de R$ 44.000,00 que deverá ser quitada por meio de 30 prestações mensais, iguais e consecutivas, verifica-se que:

I. Considerou-se o sistema de amortização francês (tabela Price) a uma taxa mensal positiva de juros i.
II. O valor de cada prestação é igual a R$ 1.705,00.
III. A data de vencimento da 1ª prestação será 1 mês após a data da realização da dívida.
IV. O valor da amortização, incluído no valor da 1ª prestação, é igual a R$ 1.265,00.

O valor dos juros incluído no valor da 2ª prestação é de

(A) R$ 370,25.
(B) R$ 427,35.
(C) R$ 341,00.
(D) R$ 390,50.
(E) R$ 440,00.

Gabarito: B
Comentário: Juros da 1ª: 1.705 − 1.265 = 440, que é **1%** de 44.000. Novo saldo: 42.735. Juros da 2ª: 1% = **427,35**. A alternativa E traz os juros da 1ª.

### FCC 2011 | Copergás-PE, Analista Contador, questão 37
Uma dívida de R$ 50.000,00 referente a um empréstimo deverá ser paga por meio de 20 prestações mensais, iguais e consecutivas, vencendo a primeira um mês após a data do empréstimo. Sabe-se que foi utilizada uma taxa de juros compostos de 2% ao mês, considerando o Sistema Francês de Amortização (Tabela Price). Para o respectivo valor do Fator de Recuperação de Capital (FRC), para 20 períodos, utilizou-se 0,0612. A tabela abaixo corresponde à montagem do quadro de amortização da dívida até a segunda prestação.

| Data | Prestação (R$) | Juros (R$) | Amortização (R$) | Saldo devedor (R$) |
|---|---|---|---|---|
| 0 | | | | 50.000,00 |
| 1 | P₁ | J₁ | A₁ | SD₁ |
| 2 | P₂ | J₂ | A₂ | SD₂ |

OBSERVAÇÃO: Pᵢ, Jᵢ, Aᵢ e SDᵢ são os valores, respectivamente, da prestação, dos juros, da amortização e do saldo devedor na data i.

O valor de SD₂, isto é, o valor do saldo devedor da dívida imediatamente após o pagamento da segunda prestação, é igual a

(A) R$ 43.880,00.
(B) R$ 44.859,40.
(C) R$ 45.838,80.
(D) R$ 45.880,00.
(E) R$ 47.940,00.

Gabarito: C
Comentário: P = 50.000 × 0,0612 = 3.060. Mês 1: juros 1.000, amortiza 2.060, saldo 47.940. Mês 2: juros 958,80, amortiza 2.101,20, saldo **45.838,80**. A alternativa A subtrai as duas prestações inteiras, sem separar os juros.

### FCC 2011 | Copergás-PE, Analista Contador, questão 38
Uma pessoa assume uma dívida para ser liquidada por meio de 120 prestações mensais e consecutivas, vencendo a primeira prestação um mês após a data da contração da dívida. Foi utilizado o Sistema de Amortização Constante (SAC) a uma taxa de juros de 2% ao mês. Se a primeira prestação apresenta o valor de R$ 4.250,00, então o valor da última prestação é igual a

(A) R$ 1.375,00.
(B) R$ 1.350,00.
(C) R$ 1.325,00.
(D) R$ 1.300,00.
(E) R$ 1.275,00.

Gabarito: E
Comentário: Na 1ª, o saldo são 120 amortizações: juros = 2% × 120A = 2,4A. Prestação: 3,4A = 4.250, então A = **1.250**. Na última, os juros são 2% de 1.250 = 25: **1.275**.

### FCC 2013 | SEFAZ-SP, Agente Fiscal de Rendas, questão 34
Uma dívida no valor de R$ 10.000,00 foi liquidada pelo Sistema de Amortização Constante (SAC) por meio de 50 prestações mensais consecutivas, vencendo a primeira delas um mês após a data do empréstimo. Se a taxa foi de 2% ao mês, é verdade que

(A) a cota de amortização paga na 5ª prestação foi de R$ 250,00.
(B) a cota de juro paga na 10ª prestação foi de R$ 164,00.
(C) o valor da 15ª prestação foi R$ 340,00.
(D) o saldo devedor após ser paga a 20ª prestação foi de R$ 6.200,00.
(E) a cota de juro paga na última prestação foi de R$ 5,00.

Gabarito: B
Comentário: A = 200. Na 10ª faltam 41 amortizações: 2% de 8.200 = **164**. As outras: amortização 200 (A), 15ª prestação 200 + 144 = 344 (C), saldo após a 20ª 6.000 (D) e último juro 4 (E).

### FCC 2019 | SEFAZ-BA, Auditor Fiscal, Finanças e Controle Interno, Prova II, questão 32
Uma empresa obteve um empréstimo de R$ 1.000.000,00 para ser liquidado em quatro parcelas anuais, sendo obrigatório o pagamento de juros e principal em cada parcela. A taxa de juros compostos negociada foi 10% ao ano e foi adotado o sistema de amortização constante (SAC). O saldo devedor remanescente do empréstimo no final do segundo ano, após o pagamento da segunda parcela, era, em reais,

(A) 685.000,00
(B) 800.000,00
(C) 500.000,00
(D) 700.000,00
(E) 710.000,00

Gabarito: C
Comentário: Amortização: 1.000.000 ÷ 4 = 250.000. Depois de duas: 1.000.000 − 500.000 = **500.000**. A taxa nem entra na conta: os juros são pagos à parte.

### Inédita
Uma dívida de R$ 10.000,00 será paga em 10 prestações mensais, a 2% ao mês, com a primeira vencendo em um mês. Na Tabela Price, a prestação seria de R$ 1.113,00. Pelo Sistema de Amortização Misto (SAM), a primeira prestação, em reais, será de

(A) 1.056,50.
(B) 1.106,50.
(C) 1.113,00.
(D) 1.156,50.
(E) 1.200,00.

Gabarito: D
Comentário: SAC: 1.000 de amortização + 200 de juros = 1.200. SAM é a média: (1.200 + 1.113) ÷ 2 = **1.156,50**.

### Inédita
Um mesmo empréstimo pode ser contratado pelo SAC, pela Tabela Price ou pelo SAM, com a mesma taxa positiva e o mesmo número de prestações, superior a um. É correto afirmar que

(A) a primeira prestação é menor no SAC do que na Tabela Price.
(B) o total de juros pagos é maior no SAC do que na Tabela Price.
(C) a amortização é constante na Tabela Price e crescente no SAC.
(D) os juros de cada prestação são decrescentes nos três sistemas.
(E) as prestações são constantes no SAM, por ser uma média.

Gabarito: D
Comentário: Nos três, a dívida cai a cada mês, então os **juros também caem**. No SAC, a 1ª prestação é a maior (A) e o total de juros, o menor (B). A alternativa C troca os sistemas. No SAM, a parte do SAC faz a prestação cair (E).
