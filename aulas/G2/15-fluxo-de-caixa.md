---
topico: 3be0ca292534e7f4
menu: Fluxo de caixa, VP e VF
titulo: Fluxo de caixa, valor presente e valor futuro
---
## O que focar

1. **Para trás divide, para a frente multiplica** por (1 + i)^n.
2. **Só se somam valores da mesma data.**
3. **Comparar opções:** leve todas para hoje e escolha.

## 1. O desenho do fluxo

**O que é:** uma linha do tempo com o dinheiro que entra e o que sai.

```text
         ↑ 600   ↑ 600   ↑ 800       entradas (para cima, +)
0 ────── 1 ───── 2 ───── 3
↓ 1.500                              saídas (para baixo, −)
```

- A data **0** é hoje.
- Cada número da linha é o **fim** daquele período.
- O sinal depende do ponto de vista: o empréstimo é entrada para quem pega e saída para o banco.

> [!DECORE]
> Desenhe o fluxo antes de calcular. Quase todo erro é de **data**, não de conta.

## 2. Valor futuro

**O que é:** quanto um dinheiro de hoje valerá lá na frente.

```text
VF = VP × (1 + i)^n
```

> [!EXEMPLO]
> R$ 2.000 a 10% ao ano, por 2 anos: 2.000 × 1,21 = **R$ 2.420**.

## 3. Valor presente

**O que é:** quanto um dinheiro do futuro vale hoje.

```text
VP = VF ÷ (1 + i)^n
```

> [!EXEMPLO]
> R$ 2.420 daqui a 2 anos, a 10% ao ano: 2.420 ÷ 1,21 = **R$ 2.000**.

**Como o VP reage**

| Se sobe... | O valor presente... |
|---|---|
| A **taxa** | **Cai** |
| O **prazo** | **Cai** |
| O valor **futuro** | Sobe |

> [!PEGADINHA]
> Taxa e VP andam em sentidos **opostos**. Quando os juros sobem, um título que paga valor fixo vale menos.

## 4. Vários valores no mesmo fluxo

**O que é:** achar o VP ou o VF de um fluxo inteiro. Mova cada valor e depois some.

Fluxo com 1.100 no ano 1 e 1.210 no ano 2, a 10%:

| Ano | Valor | Fator | Hoje |
|---|---|---|---|
| 1 | 1.100 | ÷ 1,10 | 1.000 |
| 2 | 1.210 | ÷ 1,21 | 1.000 |
| | | **VP** | **2.000** |

O VF no ano 2 é 1.100 × 1,10 + 1.210 = **2.420**. Confere: 2.000 × 1,21 = 2.420.

> [!DECORE]
> Achou o VP? O VF é só o VP × (1 + i)^n. Não precisa refazer tudo.

## 5. Comparar opções

**O que é:** decidir entre comprar, pagar à vista ou parcelar, olhando o valor de hoje.

| Você está | Escolha o VP |
|---|---|
| **Pagando** (custos) | **Menor** |
| **Recebendo** (ganhos) | **Maior** |

Equipamentos têm custo inicial, manutenção e **valor residual** (a revenda no fim, que **reduz** o custo):

```text
custo hoje = compra + VP da manutenção − VP do valor residual
```

> [!PEGADINHA]
> O valor residual entra com sinal **contrário** ao do custo. Esquecer isso é o erro clássico.

# Questões

### FCC 2013 | SEFAZ-SP, Agente Fiscal de Rendas, questão 35
O dono de uma empresa deseja adquirir um equipamento e tem duas opções, mostradas na tabela abaixo.

| | Opção 1 | Opção 2 |
|---|---|---|
| Vida útil | 10 anos | 10 anos |
| Custo inicial | R$ 10.000,00 | R$ 7.000,00 |
| Manutenção anual | R$ 1.000,00 | R$ 2.000,00 |
| Valor residual | R$ 3.181,20 | R$ 2.024,40 |

Considerando-se a taxa anual de juros compostos de 40% e sendo A₁ e A₂ os respectivos módulos dos valores atuais das opções 1 e 2, na data de hoje, é verdade que

Dados: (1,4)¹⁰ = 28,92 e [(1,4)¹⁰ − 1] ÷ [0,4 × (1,4)¹⁰] = 2,41

(A) A₁ − A₂ = R$ 550,00
(B) A₁ − A₂ = R$ 566,80
(C) A₁ − A₂ = R$ 630,00
(D) A₂ − A₁ = R$ 960,00
(E) as duas opções são equivalentes.

Gabarito: A
Comentário: O segundo dado é o fator da série de manutenções. Opção 1: 10.000 + 1.000 × 2,41 − 3.181,20 ÷ 28,92 = 10.000 + 2.410 − 110 = **12.300**. Opção 2: 7.000 + 4.820 − 70 = **11.750**. Diferença: **550**.

### Inédita
Com juros compostos de 10% ao ano, o valor presente de um único pagamento de R$ 13.310,00, a ser recebido daqui a 3 anos, é, em reais,

(A) 9.317,00.
(B) 10.000,00.
(C) 10.238,46.
(D) 11.000,00.
(E) 12.100,00.

Gabarito: B
Comentário: 1,10³ = 1,331. 13.310 ÷ 1,331 = **10.000**. A alternativa C usa juros simples (÷ 1,30) e a A desconta 30% direto.

### Inédita
Um projeto pagará R$ 2.200,00 no fim do 1º ano e R$ 3.630,00 no fim do 2º ano. À taxa de 10% ao ano, o valor presente desse fluxo, em reais, é

(A) 4.818,18.
(B) 5.000,00.
(C) 5.247,00.
(D) 5.300,00.
(E) 5.830,00.

Gabarito: B
Comentário: 2.200 ÷ 1,10 = 2.000 e 3.630 ÷ 1,21 = 3.000. Soma: **5.000**. A alternativa E soma valores de datas diferentes.

### Inédita
Uma loja vende um notebook por R$ 4.000,00 à vista ou em duas parcelas de R$ 2.205,00, com vencimento em 1 e 2 meses. Para um cliente cujo dinheiro rende 5% ao mês, é correto afirmar que, em valores de hoje, comprar a prazo custa

(A) R$ 100,00 a mais do que à vista.
(B) R$ 410,00 a mais do que à vista.
(C) R$ 100,00 a menos do que à vista.
(D) R$ 205,00 a mais do que à vista.
(E) o mesmo que à vista.

Gabarito: A
Comentário: 2.205 ÷ 1,05 = 2.100 e 2.205 ÷ 1,1025 = 2.000. O VP é 4.100: **R$ 100 a mais**. A alternativa B compara 4.410 com 4.000, sem levar o tempo em conta.

### Inédita
Um título paga um único valor fixo de R$ 1.000,00 no vencimento, daqui a 5 anos. Se a taxa de juros do mercado subir hoje, o valor presente desse título

(A) aumentará, pois os juros são maiores.
(B) não mudará, pois o valor pago é fixo.
(C) diminuirá, pois o valor futuro será dividido por um fator maior.
(D) diminuirá, pois o valor pago no vencimento será menor.
(E) aumentará, pois o prazo até o vencimento é longo.

Gabarito: C
Comentário: VP = 1.000 ÷ (1 + i)^5. Se `i` sobe, o divisor cresce e o **VP cai**. O valor do vencimento não muda, o que derruba a D.

### Inédita
Uma aplicação recebeu R$ 1.000,00 hoje e receberá mais R$ 2.000,00 daqui a 1 ano. Com rendimento de 10% ao ano, a juros compostos, o saldo daqui a 2 anos, em reais, será

(A) 3.300,00.
(B) 3.410,00.
(C) 3.500,00.
(D) 3.600,00.
(E) 3.630,00.

Gabarito: B
Comentário: Os 1.000 rendem 2 anos: 1.210. Os 2.000 rendem só 1: 2.200. Saldo: **3.410**. A alternativa E leva tudo por 2 anos.
