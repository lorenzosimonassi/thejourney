---
topico: 4dc23a8da17c49d3
menu: Média, moda e mediana
titulo: Média, mediana e moda
---
## O que focar

1. **Média ponderada em tabela:** valor × quantidade, some tudo, divida pelo total.
2. **Mediana:** primeiro **ordene**.
3. **Truque da soma:** média × quantidade = soma. Resolve "entrou" e "saiu" alguém.

## 1. Média

**O que é:** a soma dos valores dividida pela quantidade.

| Tipo | Conta |
|---|---|
| **Simples** | Soma ÷ quantidade |
| **Ponderada** | Soma de (valor × peso) ÷ soma dos **pesos** |

> [!EXEMPLO]
> Notas 6 (peso 1) e 9 (peso 2): (6 × 1 + 9 × 2) ÷ 3 = 24 ÷ 3 = **8**.

**O truque da soma**

```text
soma = média × quantidade
```

> [!EXEMPLO]
> 5 pessoas com média 120: soma 600. Uma sai e a média das 4 vira 110: soma 440. Quem saiu valia 600 − 440 = **160**.

> [!PEGADINHA]
> Não se tira a média das médias quando os grupos têm tamanhos diferentes. Volte para as somas.

## 2. Mediana

**O que é:** o valor do meio, com os dados **em ordem**.

| Quantidade | Mediana |
|---|---|
| **Ímpar** | O valor central |
| **Par** | A média dos **dois** centrais |

> [!EXEMPLO]
> 5, 2, 9, 2 → em ordem: 2, 2, 5, 9 → (2 + 5) ÷ 2 = **3,5**.

**Em tabela de frequências:** vá somando as quantidades até passar da metade. Com 200 dias, olhe as posições 100 e 101.

> [!PEGADINHA]
> Na tabela, a mediana é um **valor** (número de recolhimentos), não uma quantidade de dias.

## 3. Moda

**O que é:** o valor que mais se repete.

- Pode haver duas modas (**bimodal**), várias (**multimodal**) ou nenhuma (**amodal**).
- Na tabela, é o valor com a **maior** frequência, não a frequência em si.

## 4. Dados em classes

**O que é:** tabela por faixas, como "de 5 a 7 salários". Você não sabe os valores exatos, então aproxima.

| Medida | Como achar |
|---|---|
| **Média** | Use o **ponto médio** de cada faixa |
| **Mediana** | Ache a faixa que passa de 50% e faça **regra de três** dentro dela |
| **Moda de Pearson** | `3 × mediana − 2 × média` |

> [!EXEMPLO]
> Até 7 salários, 15% das pessoas. Na faixa de 7 a 9, mais 70%. Faltam 35% para chegar a 50%: 35/70 = metade da faixa. Mediana = 7 + metade de 2 = **8**.

## 5. Qual medida usar

**O que é:** cada uma reage de um jeito a valores extremos.

| | Valor extremo muda? | Boa para |
|---|---|---|
| **Média** | **Muito** | Dados equilibrados |
| **Mediana** | Pouco | Salários, preços, tempo de resposta |
| **Moda** | Não | O mais comum, inclusive em categorias |

**Assimetria**

```text
Cauda à direita (positiva):   moda < mediana < média
Cauda à esquerda (negativa):  média < mediana < moda
Simétrica:                    as três iguais
```

> [!DECORE]
> Somar `k` a todos soma `k` nas três medidas. Multiplicar todos por `k` multiplica as três por `k`.

# Questões

### FCC 2013 | Banco do Brasil, Escriturário (Seleção 2012/003), questão 18
Nos quatro primeiros dias úteis de uma semana o gerente de uma agência bancária atendeu 19, 15, 17 e 21 clientes. No quinto dia útil dessa semana esse gerente atendeu n clientes. Se a média do número diário de clientes atendidos por esse gerente nos cinco dias úteis dessa semana foi 19, a mediana foi

(A) 19.
(B) 18.
(C) 20.
(D) 23.
(E) 21.

Gabarito: A
Comentário: Soma: 19 × 5 = 95. Já há 72, então n = 23. Em ordem: 15, 17, **19**, 21, 23. O do meio é **19**.

### FCC 2013 | Banco do Brasil, Escriturário (Seleção 2013/001), questão 22
Ao final do atendimento por telefone, o usuário de um serviço é convidado a atribuir nota de 1 a 5 para o atendimento, sendo 1 a nota atribuída ao péssimo atendimento e 5 a nota ao atendimento excelente. Ao final de um dia de atendimentos, os seguintes dados foram tabulados:

| Retorno do usuário (notas) | Total de usuários | Cálculos auxiliares |
|---|---|---|
| 1 | 12 | 1 × 12 = 12 |
| 2 | 30 | 2 × 30 = 60 |
| 3 | 48 | 3 × 48 = 144 |
| 4 | 21 | 4 × 21 = 84 |
| 5 | 9 | 5 × 9 = 45 |
| Não responderam à pesquisa | 80 | Total = 345 |
| TOTAL | 200 | |

A média de notas dadas pelos usuários que responderam à pesquisa foi

(A) 2,945.
(B) 3,225.
(C) 3,125.
(D) 2,875.
(E) 2,625.

Gabarito: D
Comentário: Responderam 200 − 80 = **120** pessoas. 345 ÷ 120 = **2,875**. A pegadinha é dividir por 200.

### FCC 2022 | TRT-23, Analista Judiciário, Tecnologia da Informação, questão 15
Uma escola de ensino médio possui 30 alunos e 5 professores. A idade média dos alunos é de 16 anos e a dos professores é de 34 anos. Um professor acaba de ser contratado e a idade média dessas 36 pessoas passou a ser de 19 anos. A idade do novo professor é:

(A) 56 anos.
(B) 26 anos.
(C) 35 anos.
(D) 40 anos.
(E) 34 anos.

Gabarito: E
Comentário: Soma final: 36 × 19 = 684. Antes: 30 × 16 + 5 × 34 = 480 + 170 = 650. A diferença é a idade dele: **34**.

### FCC 2019 | TRF-3, Analista Judiciário, Informática, questão 8
Havia cinco garrafas de vinhos em uma adega. O preço médio desses vinhos era R$ 120,00. Uma garrafa desapareceu e o preço médio das quatro garrafas que sobraram passou para R$ 110,00. O valor, em reais, da garrafa que desapareceu é

(A) 130,00.
(B) 120,00.
(C) 150,00.
(D) 140,00.
(E) 160,00.

Gabarito: E
Comentário: 5 × 120 = 600 e 4 × 110 = 440. 600 − 440 = **R$ 160**.

### FCC 2019 | SEFAZ-BA, Auditor Fiscal, Finanças e Controle Interno, Prova I, questão 51
Os números de autos de infração lavrados pelos agentes de um setor de um órgão público, durante 10 meses, foram registrados mensalmente conforme a tabela abaixo.

| Mês | I | II | III | IV | V | VI | VII | VIII | IX | X | Total |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Número de autos | 7 | 5 | 4 | 6 | 6 | 5 | 5 | 7 | 6 | 5 | 56 |

Verifica-se que, nesse período, o valor da soma da média aritmética (número de autos por mês) com a mediana é igual ao valor da moda multiplicado por

(A) 2,42
(B) 2,32
(C) 2,12
(D) 2,52
(E) 2,22

Gabarito: E
Comentário: Em ordem: 4, 5, 5, 5, **5, 6**, 6, 6, 7, 7. Média 5,6; mediana (5 + 6) ÷ 2 = 5,5; moda 5. (5,6 + 5,5) ÷ 5 = 11,1 ÷ 5 = **2,22**.

### FCC 2023 | TRT-12, Técnico Judiciário, Agente da Polícia Judicial, questão 15
Em uma aula de judô, há 20 crianças com idades 6, 7, 8, 9 e 10 anos. Oito dessas crianças têm 6 anos e a moda das idades é única e igual a 8 anos. A idade média, em anos, dessa turma de judô é

(A) 8,5
(B) 8,1
(C) 7,1
(D) 8,2
(E) 7,3

Gabarito: E
Comentário: Se a moda é só 8, há **pelo menos 9** crianças com 8 anos. 8 + 9 = 17, e sobram 3 para as idades 7, 9 e 10: uma de cada. Soma: 48 + 72 + 26 = 146. 146 ÷ 20 = **7,3**.

### FCC 2022 | SEFAZ-PE, Auditor Fiscal do Tesouro Estadual, questão 16
A tabela abaixo fornece os números de recolhimentos diários em uma região (i) referentes à arrecadação de um determinado tributo, durante 200 dias, constando a quantidade de dias (Qi) em que ocorreram i recolhimentos.

| i | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | Total |
|---|---|---|---|---|---|---|---|---|---|
| Qi | 15 | 20 | 25 | m | n | 20 | 15 | 10 | 200 |

As quantidades de dias em que ocorreram 3 e 4 recolhimentos não foram fornecidas (denotadas na tabela por m e n, respectivamente), porém sabe-se que a mediana é igual a 3,5 recolhimentos por dia. O módulo da diferença entre a moda e a média aritmética (número de recolhimentos por dia) é igual a:

(A) 0,35
(B) 0,50
(C) 0,65
(D) 0,30
(E) 0,40

Gabarito: C
Comentário: Mediana 3,5 só acontece se o 100º valor for 3 e o 101º for 4. Logo, até o 3 há exatamente 100 dias: 60 + m = 100, **m = 40** e **n = 55**. Moda: 4. Média: (20 + 50 + 120 + 220 + 100 + 90 + 70) ÷ 200 = 3,35. Diferença: **0,65**.

### FCC 2022 | TRT-4, Analista Judiciário, Estatística, questão 31
O número de processos autuados diariamente, durante 50 dias, em um órgão público foi registrado para uma posterior análise. A quantidade de dias (Qi) em que ocorreram i autuações (i = 0, 1, 2, 3, 4, 5) foi dada por

Qi = −i² + 5i + 4, se 0 ≤ i < 4
Qi = 36 − 6i, se 3 < i ≤ 5

O resultado da soma da média aritmética (quantidade de autuações por dia) com a mediana e com a moda apresentou valor igual a

(A) 8,52
(B) 9,72
(C) 9,22
(D) 10,22
(E) 9,50

Gabarito: B
Comentário: Monte a tabela: i = 0, 1, 2, 3, 4, 5 com 4, 8, 10, 10, 12 e 6 dias. Média: 136 ÷ 50 = 2,72. Mediana: as posições 25 e 26 caem no **3**. Moda: **4**. Soma: **9,72**.

### FCC 2023 | Copergás-PE, Analista Economista, questão 37
Dentre as chamadas "medidas estatísticas", destaca-se:

(A) A média aritmética ponderada, medida de dispersão que reflete diferentes números de ocorrências para cada fenômeno estudado.
(B) A variância, medida de dispersão calculada como a raiz quadrada do desvio padrão.
(C) O desvio padrão, medida de posição calculada como a média aritmética do quadrado dos desvios.
(D) A mediana, medida de posição representada pelo valor que ocupa a posição central de um conjunto de dados, colocados em ordem, ou seja, em um rol.
(E) A moda, medida de posição que apresenta o valor dos resultados de uma pesquisa que apresenta a menor frequência.

Gabarito: D
Comentário: Média, mediana e moda são de **posição**; variância e desvio padrão, de **dispersão**. A B e a C trocam variância e desvio padrão, e a moda tem a **maior** frequência.

### FCC 2019 | SEFAZ-BA, Auditor Fiscal, Administração Tributária, questão 26
Considere a distribuição dos salários, em R$ 1.000,00, dos funcionários lotados em uma repartição pública, representada abaixo pela tabela de frequências relativas acumuladas, sendo k a frequência relativa acumulada do 4º intervalo de classe.

| Classes de salários | Frequência relativa acumulada (%) |
|---|---|
| 1 a 3 | 5 |
| 3 a 5 | 15 |
| 5 a 7 | 40 |
| 7 a 9 | k |
| 9 a 11 | 100 |

Sabe-se que a média aritmética (Me) foi calculada considerando que todos os valores incluídos num certo intervalo de classe são coincidentes com o ponto médio desse intervalo, que a mediana (Md) foi calculada pelo método da interpolação linear e que a moda (Mo) foi obtida pela relação de Pearson, ou seja, Mo = 3Md − 2Me. Dado que Me = R$ 7.200,00, então Mo é igual a

(A) R$ 7.350,00.
(B) R$ 8.500,00.
(C) R$ 7.700,00.
(D) R$ 8.100,00.
(E) R$ 7.400,00.

Gabarito: D
Comentário: Frequências simples: 5, 10, 25, k − 40 e 100 − k. Com os pontos médios 2, 4, 6, 8 e 10 e a média 7,2, sai **k = 80**. Mediana: faltam 10 dos 40 pontos da faixa de 7 a 9: 7 + (10/40) × 2 = **7,5**. Moda: 3 × 7,5 − 2 × 7,2 = 22,5 − 14,4 = **8,1**.
