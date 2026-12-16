---
topico: 3e21acd029456cdd
menu: Dispersão
titulo: Amplitude, desvio médio, variância e desvio padrão
---
## O que focar

1. **Efeito de somar e multiplicar:** somar não muda a dispersão; multiplicar muda.
2. **Variância por atalho:** média dos quadrados menos o quadrado da média.
3. **Coeficiente de variação:** desvio padrão ÷ média. A FCC adora.

## 1. Para que serve

**O que é:** mede o quanto os dados se espalham em torno da média.

Duas filas de atendimento com média de 10 minutos:

| Fila | Tempos | Média | Espalhamento |
|---|---|---|---|
| A | 9, 10, 11 | 10 | **Pequeno:** previsível |
| B | 1, 10, 19 | 10 | **Grande:** imprevisível |

A média é igual, mas a experiência é outra. Quem mostra isso é a dispersão.

## 2. As quatro medidas

**O que é:** quatro contas, da mais simples à mais usada. Exemplo com **2, 4, 4, 6** (média 4):

| Medida | Como achar | No exemplo |
|---|---|---|
| **Amplitude** | Maior − menor | 6 − 2 = **4** |
| **Desvio médio** | Média das distâncias até a média, **sem sinal** | (2 + 0 + 0 + 2) ÷ 4 = **1** |
| **Variância** | Média das distâncias **ao quadrado** | (4 + 0 + 0 + 4) ÷ 4 = **2** |
| **Desvio padrão** | Raiz da variância | √2 = cerca de **1,41** |

> [!PEGADINHA]
> Somando os desvios **com** sinal, dá sempre **zero**. Por isso se usa o módulo (desvio médio) ou o quadrado (variância).

**População ou amostra**

| | Divide por |
|---|---|
| Variância **populacional** | `N` |
| Variância **amostral** | `n − 1` |

> [!DECORE]
> O desvio padrão tem a **mesma unidade** dos dados (R$, minutos). A variância fica na unidade **ao quadrado**.

## 3. O atalho da variância

**O que é:** uma fórmula que evita calcular desvio por desvio.

```text
variância = (soma dos quadrados ÷ N) − média²
```

> [!EXEMPLO]
> 2, 4, 4, 6: quadrados 4 + 16 + 16 + 36 = 72. 72 ÷ 4 = 18. 18 − 4² = **2**.

Quando a questão dá a "soma dos quadrados", é esta fórmula que ela quer.

## 4. Coeficiente de variação

**O que é:** a dispersão em relação à média. Serve para **comparar** grupos diferentes.

```text
CV = desvio padrão ÷ média
variância relativa = CV²  =  variância ÷ média²
```

> [!EXEMPLO]
> Salários: média R$ 5.000 e desvio R$ 500, CV de **10%**. Idades: média 40 e desvio 8, CV de **20%**. As idades variam mais, em termos relativos.

> [!PEGADINHA]
> O CV é medida de dispersão **relativa**. Variância e desvio padrão são **absolutas**.

## 5. Mexer em todos os dados

**O que é:** o que acontece com as medidas quando todos os valores mudam do mesmo jeito.

| Medida | Somar `k` a todos | Multiplicar todos por `k` |
|---|---|---|
| Média | Soma `k` | × k |
| Amplitude, desvio médio, desvio padrão | **Não muda** | × módulo de k |
| Variância | **Não muda** | × k² |
| CV | Muda (a média mudou) | **Não muda**, com k positivo |

> [!EXEMPLO]
> Aumento de 10% para todos: o desvio padrão sobe 10% e a variância sobe 21% (1,1² = 1,21). Abono igual para todos: os dois ficam parados.

# Questões

### FCC 2022 | TRT-23, Analista Judiciário, Tecnologia da Informação, questão 12
Alberto, seu pai e seu avô têm hoje 21, 52 e 73 anos de vida, respectivamente. Podemos afirmar corretamente que a

(A) média das idades hoje é igual à média das idades há dois anos.
(B) mediana das idades hoje é a mesma mediana das idades de dois anos atrás.
(C) variância das idades hoje é a mesma de dois anos atrás.
(D) variância das idades era menor há dois anos do que a variância das idades hoje.
(E) idade média hoje coincide com a idade do pai de Alberto.

Gabarito: C
Comentário: Voltar dois anos é **subtrair 2 de todos**. Média e mediana caem 2, mas a variância **não muda**. A média de hoje é 146 ÷ 3 = 48,7, e não 52.

### FCC 2019 | Banrisul, Escriturário, questão 34
Uma população é formada por 4 elementos, ou seja, {4, 5, 5, 8}. O coeficiente de variação, definido como o resultado da divisão do respectivo desvio padrão pela média aritmética da população, é igual a

(A) 3/11.
(B) 9/22.
(C) 3/22.
(D) 9/11.
(E) 1/5.

Gabarito: A
Comentário: Média: 22 ÷ 4 = 5,5. Desvios ao quadrado: 2,25 + 0,25 + 0,25 + 6,25 = 9. Variância: 9 ÷ 4 = 2,25, e desvio padrão **1,5**. CV = 1,5 ÷ 5,5 = **3/11**.

### FCC 2022 | SEFAZ-PE, Auditor Fiscal do Tesouro Estadual, questão 17
Em uma empresa com 250 empregados, verifica-se que 60% são homens e 40% são mulheres. A média dos salários dos homens, em salários mínimos (SM), é igual à média dos salários das mulheres. O coeficiente de variação dos salários dos homens é igual a 4% e as somas dos quadrados dos salários, em (SM)², dos homens e das mulheres são iguais a 3.756,00 e 2.502,25, respectivamente. O desvio padrão dos salários das mulheres, em SM, é igual a:

(A) 0,15
(B) 0,25
(C) 0,20
(D) 0,16
(E) 0,40

Gabarito: A
Comentário: São 150 homens e 100 mulheres. Homens: 3.756 ÷ 150 = 25,04 = média² + variância = média² × (1 + 0,04²). Logo, média² = 25 e a média é **5**. Mulheres: 25,0225 − 25 = 0,0225, cuja raiz é **0,15**.

### FCC 2019 | SEFAZ-BA, Auditor Fiscal, Finanças e Controle Interno, Prova I, questão 52
O coeficiente de variação de Pearson correspondente a uma população P₁ com média aritmética igual a 20 e tamanho 20 é igual a 30%. Decide-se excluir de P₁, em um determinado momento, dois elementos iguais a 11 cada um, formando uma nova população P₂. A variância relativa de P₂ é igual a

(A) 10/147.
(B) 4/49.
(C) 16/147.
(D) 8/49.
(E) 4/441.

Gabarito: A
Comentário: P₁: desvio 30% de 20 = 6, variância 36. Soma 400 e soma dos quadrados 20 × (36 + 400) = 8.720. Tirando os dois 11: soma 378, quadrados 8.478, com 18 elementos. Média 21 e variância 471 − 441 = 30. Variância relativa: 30 ÷ 441 = **10/147**.

### FCC 2022 | TRT-4, Analista Judiciário, Estatística, questão 33
Em duas empresas E1 e E2 de uma cidade é realizado um censo, sendo que E1 tem 20 funcionários e E2 tem 30 funcionários. A soma dos quadrados dos salários da empresa E1 é igual a 520 (R$ 1.000,00)² com um coeficiente de variação igual a 20%. A soma dos quadrados dos salários da empresa E2 é igual a 484,8 (R$ 1.000,00)². Se a média dos salários de E1 supera a média dos salários de E2 em R$ 1.000,00, então, o coeficiente de variação de E2 é de

(A) 25%
(B) 20%
(C) 40%
(D) 30%
(E) 10%

Gabarito: E
Comentário: E1: 520 ÷ 20 = 26 = média² × 1,04, então média = 5. E2: média 4. Variância de E2: 484,8 ÷ 30 − 16 = 0,16, desvio 0,4. CV = 0,4 ÷ 4 = **10%**.

### FCC 2013 | SEFAZ-SP, Agente Fiscal de Rendas, questão 36
Considere:

I. O coeficiente de variação de uma variável é uma medida de dispersão absoluta que é o resultado da divisão entre a média e o desvio padrão da variável em questão.
II. Um dispositivo útil quando se deseja verificar se existe correlação linear entre duas variáveis é o gráfico de colunas justapostas.
III. O desvio padrão é mais apropriado do que o coeficiente de variação quando se deseja comparar a variabilidade de duas variáveis.
IV. Na amostragem aleatória estratificada, a população é dividida em estratos, usualmente, de acordo com os valores ou categorias de uma variável, e, depois, uma amostragem aleatória simples é utilizada na seleção de uma amostra de cada estrato.

Está correto o que se afirma APENAS em

(A) I.
(B) II.
(C) III.
(D) I e IV.
(E) IV.

Gabarito: E
Comentário: I: o CV é **relativo** e a conta está invertida. II: para correlação, usa-se o gráfico de **dispersão**. III: para comparar variáveis, o melhor é o **CV**. Só a IV está certa.

### Inédita
Os tempos de resposta de um sistema, em segundos, foram 3, 5, 7 e 9. O desvio médio desses tempos, em segundos, é

(A) 0.
(B) 1.
(C) 2.
(D) 5.
(E) 6.

Gabarito: C
Comentário: Média 6. Distâncias sem sinal: 3, 1, 1 e 3. Soma 8 ÷ 4 = **2**. O zero aparece quando se esquece de tirar o sinal; o 5 é a variância.

### Inédita
Todos os funcionários de uma agência receberam 10% de aumento sobre o salário. Com isso, o desvio padrão e a variância dos salários aumentaram, respectivamente,

(A) 0% e 0%.
(B) 10% e 10%.
(C) 10% e 20%.
(D) 10% e 21%.
(E) 21% e 10%.

Gabarito: D
Comentário: Multiplicar todos por 1,1 multiplica o desvio padrão por 1,1 (**10%**) e a variância por 1,1² = 1,21 (**21%**).

### Inédita
Uma amostra de três medições apresentou os valores 2, 4 e 6. A amplitude e a variância amostral são, respectivamente,

(A) 4 e 4.
(B) 4 e 8/3.
(C) 4 e 2.
(D) 6 e 4.
(E) 6 e 8/3.

Gabarito: A
Comentário: Amplitude: 6 − 2 = **4**. Média 4, quadrados dos desvios 4 + 0 + 4 = 8. É **amostra**: divide por n − 1 = 2, dá **4**. Dividir por 3 (8/3) seria a variância da população.
