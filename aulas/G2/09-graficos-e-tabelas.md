---
topico: 70a98013229cdaaa
menu: Gráficos e tabelas
titulo: Leitura de gráficos e tabelas
---
## O que focar

1. **Leia o título, os eixos e o total** antes dos números.
2. **Porcentagem de quê?** Converta para quantidade antes de comparar dois gráficos.
3. **Histograma:** as barras são faixas de valores.

## 1. Os tipos de gráfico

**O que é:** cada gráfico responde a um tipo de pergunta.

| Gráfico | Mostra bem | Cuidado |
|---|---|---|
| **Barras ou colunas** | Comparação entre categorias | O eixo começa no zero? |
| **Setores (pizza)** | Partes de um **total** | Soma 100% e 360° |
| **Linhas** | Evolução no **tempo** | Inclinação não é valor |
| **Histograma** | Distribuição por **faixas** | Barras coladas, sem espaço |
| **Dispersão** | Relação entre **duas variáveis** | Relação não é causa |
| **Infográfico** | Números com desenho e texto | Leia a legenda |

## 2. Gráfico de setores

**O que é:** um círculo dividido em fatias, em que o círculo inteiro vale 100%.

```text
100%  =  360°        1%  =  3,6°
25%   =  90°         10% =  36°
```

> [!EXEMPLO]
> 200 pessoas, 30% preferem banana: 60 pessoas. Dessas, 40% comem com aveia: 0,40 × 60 = **24**.

> [!PEGADINHA]
> "40% **dos que preferem banana**" não é 40% do total. São 40% **de 30%** = 12% do total.

**Comparar duas pizzas com totais diferentes:** transforme cada fatia em quantidade.

| | Feito: 1.240 | Meta: 1.500 | Falta |
|---|---|---|---|
| Fatia de 30% e depois de 25% | 372 | 375 | **3** |

A fatia encolheu de 30% para 25%, mas a quantidade **cresceu**.

## 3. Histograma e classes

**O que é:** um gráfico de colunas coladas, em que cada coluna é uma **faixa** de valores e a altura mostra quantos caem nela.

| Faixa (anos) | Quantos | Acumulado | Acumulado em % |
|---|---|---|---|
| 20 a 30 | 40 | 40 | 33% |
| 30 a 40 | 50 | 90 | 75% |
| 40 a 50 | 20 | 110 | 92% |
| 50 a 60 | 10 | 120 | 100% |

- **Frequência absoluta:** quantos. **Relativa:** quantos ÷ total.
- **Acumulada:** soma da faixa com todas as anteriores.

**Achar a mediana dentro da faixa:** a metade de 120 é 60. Até 30 anos há 40, então faltam 20 das 50 pessoas da próxima faixa.

```text
mediana = 30 + (20 ÷ 50) × 10 = 34 anos
```

> [!DECORE]
> Início da faixa + (o que falta ÷ quantos há na faixa) × tamanho da faixa.

## 4. Tabelas de dupla entrada

**O que é:** uma tabela que cruza duas características. Preencha os totais e o resto sai por subtração.

| | Vermelho | Verde | Total |
|---|---|---|---|
| **Pequeno** | 33 | **52** | 85 |
| **Grande** | **49** | **21** | **70** |
| **Total** | 82 | **73** | 155 |

Os números em negrito foram achados por subtração.

> [!PEGADINHA]
> "Porcentagem **dos grandes** que são verdes" divide por **70** (os grandes), não por 155.

# Questões

### FCC 2013 | Banco do Brasil, Escriturário (Seleção 2012/003), questão 21
O supervisor de uma agência bancária obteve dois gráficos que mostravam o número de atendimentos realizados por funcionários. O Gráfico I mostra o número de atendimentos realizados pelos funcionários A e B, durante 2 horas e meia, e o Gráfico II mostra o número de atendimentos realizados pelos funcionários C, D e E, durante 3 horas e meia.

(Os gráficos de colunas estão aqui em forma de tabela.)

| Gráfico | Funcionário | Atendimentos |
|---|---|---|
| I (2h30) | A | 10 |
| I (2h30) | B | 25 |
| II (3h30) | C | 21 |
| II (3h30) | D | 35 |
| II (3h30) | E | 28 |

Observando os dois gráficos, o supervisor desses funcionários calculou o número de atendimentos, por hora, que cada um deles executou. O número de atendimentos, por hora, que o funcionário B realizou a mais que o funcionário C é

(A) 3.
(B) 10.
(C) 5.
(D) 6.
(E) 4.

Gabarito: E
Comentário: B: 25 ÷ 2,5 = 10 por hora. C: 21 ÷ 3,5 = 6 por hora. Diferença: **4**. Os tempos são diferentes, então não dá para subtrair as colunas direto.

### FCC 2013 | Banco do Brasil, Escriturário (Seleção 2012/003), questão 22
O supervisor de uma agência bancária obteve dois gráficos que mostravam o número de atendimentos realizados por funcionários. O Gráfico I mostra o número de atendimentos realizados pelos funcionários A e B, durante 2 horas e meia, e o Gráfico II mostra o número de atendimentos realizados pelos funcionários C, D e E, durante 3 horas e meia.

(Os gráficos de colunas estão aqui em forma de tabela.)

| Gráfico | Funcionário | Atendimentos |
|---|---|---|
| I (2h30) | A | 10 |
| I (2h30) | B | 25 |
| II (3h30) | C | 21 |
| II (3h30) | D | 35 |
| II (3h30) | E | 28 |

Preocupado com o horário de maior movimento, que se dá entre meio dia e uma e meia da tarde, o supervisor colocou esses cinco funcionários trabalhando simultaneamente nesse período. A partir das informações dos gráficos referentes ao ritmo de trabalho por hora dos funcionários, o número de atendimentos total que os cinco funcionários fariam nesse período é

(A) 57.
(B) 19.
(C) 38.
(D) 45.
(E) 10.

Gabarito: A
Comentário: Por hora: A 4, B 10, C 6, D 10 e E 8, total de 38. O período tem **1h30**: 38 × 1,5 = **57**. A alternativa C traz só uma hora.

### FCC 2013 | Banco do Brasil, Escriturário (Seleção 2012/003), questão 23
Uma corretora de seguros negocia cinco tipos de apólices de seguros denominadas I, II, III, IV e V. Nos primeiros vinte dias do mês, a corretora negociou 1.240 apólices. O Gráfico A mostra a participação, em porcentagem, de cada um dos tipos de apólice nesses 1.240 negócios. O Gráfico B mostra, em porcentagem, a meta de participação nos negócios a ser alcançada até o fim do mês por tipo de apólice. Sabe-se que a meta a ser atingida é a de negociação de 1.500 apólices no mês.

(Os gráficos de setores estão aqui em forma de tabela.)

| Apólice | I | II | III | IV | V |
|---|---|---|---|---|---|
| Gráfico A | 10% | 15% | 30% | 40% | 5% |
| Gráfico B | 10% | 15% | 25% | 35% | 15% |

O número de negociações, ainda necessárias, da apólice V, para alcançar exatamente a meta prevista para ela, é:

(A) 75.
(B) 163.
(C) 124.
(D) 62.
(E) 225.

Gabarito: B
Comentário: Meta: 15% de 1.500 = 225. Feito: 5% de 1.240 = 62. Faltam **163**.

### FCC 2013 | Banco do Brasil, Escriturário (Seleção 2012/003), questão 24
Uma corretora de seguros negocia cinco tipos de apólices de seguros denominadas I, II, III, IV e V. Nos primeiros vinte dias do mês, a corretora negociou 1.240 apólices. O Gráfico A mostra a participação, em porcentagem, de cada um dos tipos de apólice nesses 1.240 negócios. O Gráfico B mostra, em porcentagem, a meta de participação nos negócios a ser alcançada até o fim do mês por tipo de apólice. Sabe-se que a meta a ser atingida é a de negociação de 1.500 apólices no mês.

(Os gráficos de setores estão aqui em forma de tabela.)

| Apólice | I | II | III | IV | V |
|---|---|---|---|---|---|
| Gráfico A | 10% | 15% | 30% | 40% | 5% |
| Gráfico B | 10% | 15% | 25% | 35% | 15% |

O tipo de apólice que deve ser menos negociada, no tempo que ainda falta, para que a meta seja exatamente atingida, é a apólice

(A) IV.
(B) II.
(C) III.
(D) I.
(E) V.

Gabarito: C
Comentário: Faltam: I, 150 − 124 = 26. II, 225 − 186 = 39. **III, 375 − 372 = 3**. IV, 525 − 496 = 29. V, 225 − 62 = 163. A menor é a III.

### FCC 2013 | Banco do Brasil, Escriturário (Seleção 2013/001), questão 16
Após a finalização de um concurso de conhecimentos gerais, os dados foram organizados e apresentados em um infográfico, conforme abaixo.

(O infográfico de barras está aqui em forma de tabela.)

| | Reprovados | Aprovados |
|---|---|---|
| Mulheres | 40% | 60% |
| Homens | 70% | 30% |

Sabe-se que, do total de 840 participantes desse exame, 25% eram mulheres. Nas condições dadas, o total de aprovados no concurso é igual a

(A) 756.
(B) 315.
(C) 189.
(D) 284.
(E) 354.

Gabarito: B
Comentário: Mulheres: 25% de 840 = 210, aprovadas 60% = 126. Homens: 630, aprovados 30% = 189. Total: **315**. A alternativa C esquece as mulheres.

### FCC 2025 | TRT-15, Técnico Judiciário, Tecnologia da Informação, questão 15
Duzentas crianças foram entrevistadas e disseram qual era sua fruta preferida. Os resultados estão apresentados no gráfico de setores. Sabe-se que, dentre as crianças que preferem banana, 40% comem a fruta com aveia e mel e as demais a comem pura.

(O gráfico de setores está aqui em forma de tabela.)

| Maçã | Laranja | Uva | Banana | Morangos |
|---|---|---|---|---|
| 12% | 20% | 14% | 30% | 24% |

O número de crianças que preferem comer banana com aveia e mel é

(A) 60.
(B) 24.
(C) 28.
(D) 8.
(E) 16.

Gabarito: B
Comentário: Banana: 30% de 200 = 60. Com aveia e mel: 40% de 60 = **24**.

### FCC 2019 | Banrisul, Escriturário, questão 32
Os números de processos com uma determinada característica autuados em um órgão público, de janeiro a agosto de 2018, podem ser visualizados pelo gráfico abaixo.

(O gráfico de barras está aqui em forma de tabela.)

| Jan | Fev | Mar | Abr | Mai | Jun | Jul | Ago |
|---|---|---|---|---|---|---|---|
| 5 | 15 | 10 | 15 | 20 | 15 | 15 | 5 |

A respectiva média aritmética (número de processos por mês) está para a mediana assim como

(A) 1 está para 16.
(B) 2 está para 3.
(C) 1 está para 8.
(D) 5 está para 6.
(E) 4 está para 3.

Gabarito: D
Comentário: Média: 100 ÷ 8 = 12,5. Em ordem: 5, 5, 10, **15, 15**, 15, 15, 20; mediana 15. 12,5 ÷ 15 = **5/6**.

### FCC 2019 | Banrisul, Escriturário, questão 35
As idades dos 120 funcionários lotados em uma repartição pública estão distribuídas conforme a tabela de frequências absolutas abaixo.

| Idades (x) em anos | Número de funcionários |
|---|---|
| 20 < x ≤ 30 | 40 |
| 30 < x ≤ 40 | 50 |
| 40 < x ≤ 50 | 20 |
| 50 < x ≤ 60 | 10 |
| Total | 120 |

Utilizando o método da interpolação linear, obteve-se o primeiro quartil (Q₁) e a mediana (Md) desta distribuição em anos. A amplitude do intervalo [Q₁, Md] é então igual a

(A) 4,0.
(B) 6,5.
(C) 10,0.
(D) 3,5.
(E) 7,5.

Gabarito: B
Comentário: O primeiro quartil deixa 25% abaixo: 30 pessoas. Q₁ = 20 + (30/40) × 10 = **27,5**. Mediana: 30 + (20/50) × 10 = **34**. Diferença: **6,5**.

### FCC 2019 | Banrisul, Escriturário, questão 39
Uma papelaria vende cadernos de dois tamanhos: pequenos e grandes. Esses cadernos podem ser verdes ou vermelhos. No estoque da papelaria, há 155 cadernos, dos quais 82 são vermelhos e 85 são pequenos. Sabendo que 33 dos cadernos em estoque são pequenos e vermelhos, a porcentagem dos cadernos grandes que são verdes é

(A) 25%.
(B) 30%.
(C) 15%.
(D) 20%.
(E) 35%.

Gabarito: B
Comentário: Grandes: 155 − 85 = 70. Vermelhos grandes: 82 − 33 = 49. Verdes grandes: 70 − 49 = 21. 21 ÷ 70 = **30%**.

### FCC 2022 | TRT-4, Analista Judiciário, Estatística, questão 32
A tabela a seguir fornece as frequências relativas acumuladas correspondentes aos salários dos funcionários de uma empresa que não possuem nível superior.

| Classe de salários (em salários mínimos) | Frequências relativas acumuladas (%) |
|---|---|
| 1,5 a 2,5 | 10 |
| 2,5 a 3,5 | 25 |
| 3,5 a 4,5 | M |
| 4,5 a 5,5 | M + 25 |
| 5,5 a 6,5 | 100 |

Observação: Não foram fornecidas as respectivas frequências da 3ª e 4ª classes, mas sabe-se que utilizando o método da interpolação linear o valor da mediana destes salários apresentou valor igual a 4,125 salários mínimos. M é um parâmetro real.

O valor médio destes salários, em salários mínimos, calculado como se todos os valores de uma classe coincidam com o ponto médio da respectiva classe, é igual a

(A) 4,5
(B) 3,3
(C) 3,7
(D) 4,1
(E) 3,0

Gabarito: D
Comentário: A mediana avançou 0,625 na faixa de 3,5 a 4,5, e nesse trecho foram 25 pontos (de 25% a 50%). A faixa inteira tem 25 ÷ 0,625 = 40 pontos: M = 65. Frequências: 10, 15, 40, 25 e 10. Média: 0,2 + 0,45 + 1,6 + 1,25 + 0,6 = **4,1**.

### Inédita
Um histograma mostra o tempo de atendimento de 50 chamados, em minutos: de 0 a 10, 8 chamados; de 10 a 20, 17; de 20 a 30, 15; de 30 a 40, 10. A porcentagem de chamados atendidos em pelo menos 20 minutos é

(A) 20%.
(B) 30%.
(C) 34%.
(D) 50%.
(E) 80%.

Gabarito: D
Comentário: "Pelo menos 20" junta as duas últimas colunas: 15 + 10 = 25. 25 ÷ 50 = **50%**.
