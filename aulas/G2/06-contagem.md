---
topico: 4f8afa9db312f8e6
menu: Contagem
titulo: Contagem: permutações e combinações
---
## O que focar

1. **E multiplica, OU soma.**
2. **A ordem importa?** Se sim, permutação ou princípio multiplicativo. Se não, combinação.
3. **"Pelo menos um"** e **"não juntos":** conte o total e tire o que não serve.

## 1. Multiplicar ou somar

**O que é:** a base de toda contagem, sem precisar listar tudo.

| Princípio | Quando | Exemplo |
|---|---|---|
| **Multiplicativo** | Uma escolha **e** depois outra | 3 camisas e 4 calças: 3 × 4 = **12** |
| **Aditivo** | Uma coisa **ou** outra | 3 ônibus ou 2 trens: 3 + 2 = **5** |

**Com ou sem repetição**

Senhas de 3 dígitos, usando 1, 2, 3, 4 e 5:

```text
Com repetição:   5 × 5 × 5 = 125
Sem repetição:   5 × 4 × 3 = 60
```

> [!PEGADINHA]
> Comece pela posição que tem **restrição**. Em número par, pelo último dígito. Se o zero está entre os algarismos, pelo primeiro.

## 2. Permutação

**O que é:** colocar **todos** os elementos em ordem.

`n!` (lê-se "n fatorial") é o produto de `n` até 1: 5! = 5 × 4 × 3 × 2 × 1 = **120**.

| Valor | |
|---|---|
| 0! e 1! | 1 |
| 3! | 6 |
| 4! | 24 |
| 5! | 120 |
| 6! | 720 |

> [!EXEMPLO]
> 4 pessoas em fila: 4! = **24**. Se Ana e Bia ficam **juntas**, elas viram um bloco: 3! × 2! = **12**. O 2! é porque o bloco pode ser Ana-Bia ou Bia-Ana.

## 3. Combinação

**O que é:** escolher um **grupo**, em que a ordem não muda nada (comissão, equipe, jogo de loteria).

```text
C(n, p) = n! ÷ [ p! × (n − p)! ]

C(7, 3) = (7 × 6 × 5) ÷ (3 × 2 × 1) = 35
```

**Atalho:** em cima, `p` números descendo a partir de `n`. Embaixo, `p!`.

> [!DECORE]
> C(n, 2) = `n × (n − 1) ÷ 2`. É o número de **jogos** entre `n` times, de **apertos de mão** e de **pares**.

## 4. Como escolher a conta

**O que é:** uma pergunta só: trocar a ordem cria um resultado novo?

| Situação | Ordem importa? | Conta |
|---|---|---|
| Senha, placa, número | Sim | Multiplicativo |
| Pódio (1º, 2º, 3º) | Sim | Multiplicativo: 8 × 7 × 6 |
| Fila com todos | Sim | Permutação |
| Comissão, dupla, equipe | Não | Combinação |

**Pelo complemento**

```text
pelo menos um  =  total − nenhum
não juntos     =  total − juntos
```

> [!PEGADINHA]
> Comissão com **cargos** (presidente e vice) volta a ter ordem. Aí não é combinação.

# Questões

### FCC 2019 | Banrisul, Escriturário, questão 26
Ana e Beatriz são as únicas mulheres que fazem parte de um grupo de 7 pessoas. O número de comissões de 3 pessoas que poderão ser formadas com essas 7 pessoas, de maneira que Ana e Beatriz não estejam juntas em qualquer comissão formada, é igual a

(A) 20.
(B) 15.
(C) 30.
(D) 18.
(E) 25.

Gabarito: C
Comentário: Total: C(7, 3) = 35. Com as duas juntas, falta escolher 1 entre os outros 5: **5** comissões. 35 − 5 = **30**.

### FCC 2019 | Banrisul, Escriturário, questão 27
Considere, em ordem crescente, todos os números de 3 algarismos formados, apenas, pelos algarismos 1, 2, 3, 4 e 5. O número 343 ocupa a posição de número

(A) 45.
(B) 60.
(C) 39.
(D) 70.
(E) 68.

Gabarito: E
Comentário: Começando com 1 ou 2: 2 × 5 × 5 = 50. Começando com 31, 32 ou 33: 3 × 5 = 15. Depois vêm 341, 342 e 343: mais 3. Total: **68**. O enunciado não proíbe repetição, e o próprio 343 repete o 3.

### FCC 2019 | Banrisul, Escriturário, questão 31
Uma população consiste nos 6 primeiros números inteiros estritamente positivos, ou seja, {1, 2, 3, 4, 5, 6}. Seja n₁ o número de amostras aleatórias possíveis de 2 elementos que podem ser extraídas da população com reposição e n₂ o número de amostras aleatórias possíveis de 2 elementos que podem ser extraídas da população sem reposição. O módulo de (n₁ − n₂) é igual a

(A) 49.
(B) 24.
(C) 26.
(D) 30.
(E) 21.

Gabarito: E
Comentário: Com reposição: 6 × 6 = 36. Sem reposição, a banca contou **grupos**: C(6, 2) = 15. 36 − 15 = **21**.

### FCC 2019 | TRF-3, Analista Judiciário, Informática, questão 7
Dez times estão inscritos em um campeonato de basquete. Cada time deve jogar exatamente uma vez com cada um dos outros times. A cada jogo o vencedor ganha 3 pontos e, se houver empate, cada um dos times ganha 1 ponto. Se, ao final do campeonato, o total de pontos distribuídos para todos os times for 125, o número de empates terá sido

(A) 8.
(B) 12.
(C) 10.
(D) 11.
(E) 9.

Gabarito: C
Comentário: Jogos: C(10, 2) = 45. Sem empates, seriam 45 × 3 = 135 pontos. Cada empate distribui 2 em vez de 3, ou seja, tira 1 ponto. 135 − 125 = **10** empates.

### FCC 2022 | TRT-4, Analista Judiciário, Estatística, questão 16
Os apartamentos de um moderno edifício são numerados com três algarismos da seguinte maneira: o primeiro algarismo indica o andar e os dois seguintes o número do apartamento. Por exemplo, o apartamento numerado com 201 é o apartamento 01 do segundo andar. O edifício tem 6 andares com 15 apartamentos por andar. Os andares são numerados de 1 a 6, e, em cada andar, os apartamentos são numerados de 01 a 15. A quantidade de algarismos 2 necessária para numerar todos os apartamentos da forma descrita acima é:

(A) 15
(B) 12
(C) 27
(D) 21
(E) 20

Gabarito: C
Comentário: Conte por posição. No andar: os 15 apartamentos do 2º andar, **15**. Na dezena: nenhum (vai só até 15). Na unidade: os finais 02 e 12 em 6 andares, **12**. Total: **27**.

### FCC 2019 | TRF-4, Analista Judiciário, Infraestrutura em TI, questão 12
Com os algarismos 1, 3, 5 e 7 podem-se formar números de 3 algarismos distintos. A soma de todos esses números é

(A) 10 656
(B) 7 104
(C) 12 432
(D) 5 328
(E) 8 880

Gabarito: A
Comentário: São 4 × 3 × 2 = 24 números. Em cada posição, cada algarismo aparece 24 ÷ 4 = 6 vezes: 6 × (1 + 3 + 5 + 7) = 96. A soma é 96 × 100 + 96 × 10 + 96 = **10.656**.

### FCC 2022 | SEFAZ-PE, Auditor Fiscal do Tesouro Estadual, questão 18
Em um setor de um órgão público trabalham apenas 5 economistas, 3 administradores e 2 contadores. Uma comissão de 3 funcionários deste setor escolhidos aleatoriamente é formada para a realização de uma tarefa. A probabilidade de esta comissão ter 1 ou 2 economistas é igual a:

(A) 1/2
(B) 3/4
(C) 3/5
(D) 5/6
(E) 2/3

Gabarito: D
Comentário: Probabilidade é "o que serve ÷ total". Total: C(10, 3) = 120. Com 1 economista: 5 × C(5, 2) = 50. Com 2: C(5, 2) × 5 = 50. 100/120 = **5/6**.

### Inédita
Uma equipe tem 5 desenvolvedores e 4 analistas. O número de maneiras de formar um grupo com 2 desenvolvedores e 2 analistas é

(A) 16.
(B) 36.
(C) 60.
(D) 126.
(E) 240.

Gabarito: C
Comentário: C(5, 2) = 10 **e** C(4, 2) = 6. O "e" multiplica: **60**. A alternativa D, 126, é C(9, 4), que ignora os cargos.

### Inédita
Seis pessoas, entre elas Rui e Léo, formarão uma fila. O número de filas em que Rui e Léo ficam juntos, um ao lado do outro, é

(A) 120.
(B) 240.
(C) 360.
(D) 600.
(E) 720.

Gabarito: B
Comentário: Os dois viram um bloco: 5 "elementos" em fila, 5! = 120. Dentro do bloco há 2 ordens: 120 × 2 = **240**.

### Inédita
De um grupo de 8 servidores, serão escolhidos um presidente, um vice e um secretário, sem acúmulo de cargos. O número de escolhas possíveis é

(A) 24.
(B) 56.
(C) 168.
(D) 336.
(E) 512.

Gabarito: D
Comentário: Cargos diferentes: a ordem importa. 8 × 7 × 6 = **336**. A alternativa B, 56, é C(8, 3), que serviria para uma comissão sem cargos.
