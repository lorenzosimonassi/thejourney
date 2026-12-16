---
topico: 45167fcf750ec6e8
menu: Juros simples/compostos
titulo: Juros simples e compostos
---
## O que focar

1. **Simples:** os juros são sempre sobre o valor **inicial**.
2. **Composto:** juros sobre juros. O tempo vira **expoente**.
3. **Mesma unidade:** taxa ao mês pede tempo em meses.

## 1. As palavras da matéria

**O que é:** os nomes que aparecem em toda questão.

| Letra | Nome | O que é |
|---|---|---|
| `C` | Capital | O valor aplicado ou emprestado |
| `i` | Taxa | O preço do dinheiro por período, em decimal: 2% = 0,02 |
| `t` ou `n` | Tempo | Quantos períodos |
| `J` | Juros | O que rendeu |
| `M` | Montante | Capital + juros |

## 2. Juros simples

**O que é:** todo período rende o mesmo valor, calculado sobre o capital inicial.

```text
J = C × i × t
M = C × (1 + i × t)
```

> [!EXEMPLO]
> R$ 12.500 a 18% ao ano rendem R$ 1.500. São 1.500 ÷ 12.500 = 12%. Como 18% ao ano é 1,5% ao mês, o tempo foi 12 ÷ 1,5 = **8 meses**.

> [!DECORE]
> No simples, taxas se convertem **dividindo ou multiplicando**: 18% ao ano = 1,5% ao mês.

## 3. Juros compostos

**O que é:** os juros de cada período entram no saldo e passam a render também.

```text
M = C × (1 + i)^t
J = M − C
```

> [!EXEMPLO]
> R$ 1.000 a 10% ao ano: 1.100 no 1º ano e **1.210** no 2º. No simples, seriam 1.200.

**Voltar no tempo:** para achar o capital, **divida** pelo mesmo fator.

```text
C = M ÷ (1 + i)^t        14.520 ÷ 1,21 = 12.000
```

> [!PEGADINHA]
> Para achar o capital, não desconte 10% do montante. Divida por 1,10.

## 4. Comparando os dois

**O que é:** mesma taxa, regimes diferentes.

| Tempo | Quem rende mais |
|---|---|
| **Menos** de 1 período | **Simples** |
| Exatamente 1 período | **Iguais** |
| **Mais** de 1 período | **Composto** |

- Simples cresce em **linha reta** (progressão aritmética).
- Composto cresce em **curva** (progressão geométrica).

> [!DECORE]
> Os dois se encontram em `t = 1`. Por isso a prova pergunta de um prazo menor que 1.

## 5. Compra a prazo com entrada

**O que é:** a loja só financia o que **não** foi pago na hora.

> [!EXEMPLO]
> À vista R$ 1.900. A prazo: entrada de R$ 500 e mais R$ 1.484 em 2 meses. O financiado é 1.900 − 500 = **1.400**. Os juros são 84, ou 6% em 2 meses: **3% ao mês** no simples.

> [!PEGADINHA]
> A taxa incide sobre R$ 1.400, não sobre R$ 1.900. Tire a entrada antes.

# Questões

### FCC 2019 | Banrisul, Escriturário, questão 21
Em uma determinada data, Henrique recebeu, por serviços prestados a uma empresa, o valor de R$ 20.000,00. Gastou 37,5% dessa quantia e o restante aplicou a juros simples, a uma taxa de 18% ao ano. Se no final do período de aplicação ele resgatou o montante correspondente de R$ 14.000,00, significa que o período dessa aplicação foi de

(A) 1 trimestre.
(B) 10 meses.
(C) 1 semestre.
(D) 8 meses.
(E) 1 ano e 2 meses.

Gabarito: D
Comentário: Aplicou 62,5% de 20.000 = 12.500. Juros: 1.500, ou 12% do capital. A 1,5% ao mês, são **8 meses**.

### FCC 2019 | Banrisul, Escriturário, questão 22
Dois capitais são aplicados, na data de hoje, a juros compostos, a uma taxa de 10% ao ano. O primeiro capital será aplicado durante 1 ano e apresentará um valor de juros igual a R$ 1.100,00 no final do período de aplicação. O segundo capital será aplicado durante 2 anos, e o montante no final do período será igual a R$ 14.520,00. O valor da soma dos dois capitais, na data de hoje, é, em R$, de

(A) 23.000,00.
(B) 25.000,00.
(C) 24.000,00.
(D) 22.000,00.
(E) 26.000,00.

Gabarito: A
Comentário: Primeiro: 10% do capital = 1.100, capital de **11.000**. Segundo: 14.520 ÷ 1,21 = **12.000**. Soma: **23.000**. Repare: um dá os juros, o outro dá o montante.

### FCC 2019 | Prefeitura de São José do Rio Preto-SP, Auditor Fiscal, questão 8
Analisando o cadastro de uma cliente de um banco, verificou-se que em uma determinada data ela aplicou 40% de seu dinheiro, durante 4 meses, a juros simples com uma taxa de 15% ao ano. Na mesma data, o restante do dinheiro ela aplicou, durante 1 semestre, a juros compostos com uma taxa de 3% ao trimestre. Sabendo-se que esta cliente obteve um montante igual a R$ 21.000,00 na aplicação a juros simples, tem-se que a soma dos juros das duas aplicações é igual a

Dado: 1,03² = 1,0609

(A) R$ 3.045,00.
(B) R$ 2.949,00.
(C) R$ 2.827,00.
(D) R$ 3.018,00.
(E) R$ 2.570,00.

Gabarito: C
Comentário: Simples: 15% ao ano por 4 meses = 5%. Capital: 21.000 ÷ 1,05 = 20.000, juros **1.000**. Isso é 40% do total, então o total é 50.000 e o resto, 30.000. Composto: 30.000 × 0,0609 = **1.827**. Soma: **2.827**.

### FCC 2011 | Copergás-PE, Analista Contador, questão 34
Um capital aplicado a juros simples, a uma taxa de 7,5% ao ano, apresentou no final do período um montante de valor igual ao capital inicial acrescido de 25% de seu valor. O tempo em que este capital ficou aplicado foi de

(A) 40 meses.
(B) 32 meses.
(C) 30 meses.
(D) 24 meses.
(E) 20 meses.

Gabarito: A
Comentário: Rendeu 25%. A 7,5% ao ano: 25 ÷ 7,5 = 3,333... anos. Vezes 12 = **40 meses**.

### FCC 2011 | Copergás-PE, Analista Contador, questão 35
Uma pessoa aplicou um capital no valor de R$ 15.000,00 a juros simples, por 6 meses, a uma taxa de 12% ao ano. O montante obtido nessa aplicação ela aplicou a juros compostos, durante 2 meses, à taxa de 1% ao mês. A soma dos juros correspondentes das duas aplicações é igual a

(A) R$ 1.600,00.
(B) R$ 1.538,23.
(C) R$ 1.339,18.
(D) R$ 1.219,59.
(E) R$ 1.200,00.

Gabarito: D
Comentário: Primeira: 6% de 15.000 = **900**. Montante 15.900. Segunda: 1,01² = 1,0201, juros de 15.900 × 0,0201 = **319,59**. Soma: **1.219,59**.

### FCC 2019 | SEFAZ-BA, Auditor Fiscal, Finanças e Controle Interno, Prova II, questão 34
Uma loja de produtos eletrodomésticos anuncia duas condições para a compra de determinado produto:
- Compra com pagamento à vista no valor de R$ 1.900,00;
- Compra a prazo, sendo uma entrada no valor de R$ 500,00 e o pagamento de uma parcela adicional no valor de R$ 1.484,00 após 2 meses da data da compra.

Se a empresa utiliza o regime de capitalização simples, a taxa de juros simples, em percentual ao mês, que cobra na venda a prazo é

(A) 1,06%.
(B) 3,00%.
(C) 2,21%.
(D) 0,53%.
(E) 6,00%.

Gabarito: B
Comentário: Financiado: 1.900 − 500 = 1.400. Juros: 1.484 − 1.400 = 84, ou 6% em 2 meses: **3% ao mês**. A alternativa E esquece de dividir pelos meses.

### FCC 2013 | SEFAZ-SP, Agente Fiscal de Rendas, questão 31
Em 17/01/2012, uma pessoa tomou R$ 20.000,00 emprestados do Banco A, por um ano, a juro simples, à taxa de 4% ao mês. Após certo tempo, soube que o Banco B emprestava, a juros simples, à taxa de 3% ao mês. Tomou, então, R$ 20.000,00 emprestados do Banco B até 17/01/2013 e no mesmo dia liquidou sua dívida com o Banco A. Em 17/01/2013, os juros pagos aos Bancos A e B totalizaram R$ 8.200,00. O número de meses correspondente ao prazo de segundo empréstimo é

(A) 4
(B) 5
(C) 6
(D) 7
(E) 8

Gabarito: D
Comentário: O banco A cobra 800 por mês e o B, 600. Se fossem 12 meses no A: 9.600. Cada mês no B economiza 200. A economia foi 9.600 − 8.200 = 1.400: 1.400 ÷ 200 = **7 meses**.

### FCC 2018 | SEFAZ-GO, Auditor-Fiscal da Receita Estadual, questão 13
Há dois anos, Marcelo recebeu R$ 100.000,00 como resultado do fechamento de um negócio e decidiu investir esse dinheiro no mercado financeiro. Após conversar com um consultor, ele aplicou parte do valor em um fundo de ações A e, o restante, em um investimento estruturado B. Marcelo acaba de resgatar o valor completo das duas aplicações, totalizando R$ 137.800,00. De acordo com o relatório elaborado pelo consultor, no período de 2 anos, o fundo A rendeu o equivalente a 0,8% ao mês, enquanto que o investimento B rendeu o equivalente a 2,2% ao mês, com ambos os rendimentos calculados no regime de juros compostos. O valor, em reais, aplicado por Marcelo, há dois anos, no fundo de ações A foi de

Dados: (1,008)¹² ≈ 1,1 e (1,022)¹² ≈ 1,3

(A) 45.000,00.
(B) 50.000,00.
(C) 55.000,00.
(D) 60.000,00.
(E) 65.000,00.

Gabarito: E
Comentário: Em 24 meses: A cresce 1,1² = 1,21 e B, 1,3² = 1,69. Se tudo fosse em B, seriam 169.000. Cada R$ 1.000 em A em vez de B perde 480. A diferença é 169.000 − 137.800 = 31.200: 31.200 ÷ 480 = 65, ou **R$ 65.000** em A.

### Inédita
Um mesmo capital pode ser aplicado por 15 dias, à taxa de 4% ao mês, a juros simples ou a juros compostos. O montante será

(A) igual nos dois regimes, pois a taxa é a mesma.
(B) maior nos juros compostos, pois há juros sobre juros.
(C) maior nos juros simples, pois o prazo é menor que um período da taxa.
(D) maior nos juros simples, em qualquer prazo.
(E) maior nos juros compostos, em qualquer prazo.

Gabarito: C
Comentário: 15 dias são 0,5 mês. Simples: 1 + 0,04 × 0,5 = **1,02**. Composto: 1,04 elevado a 0,5 = cerca de 1,0198. Antes de completar 1 período, o **simples** rende mais.
