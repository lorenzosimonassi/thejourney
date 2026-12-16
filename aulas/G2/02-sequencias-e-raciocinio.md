---
topico: 6d5f38da23715401
menu: Sequências e raciocínio
titulo: Sequências, calendário e raciocínio espacial
---
## O que focar

1. **Sequências:** ache a regra olhando a diferença entre os termos, inclusive pulando de dois em dois.
2. **Calendário:** divida os dias por 7 e use o resto.
3. **Intervalos:** do 1º ao 4º andar são **3** lances, não 4.
4. **Cubo pintado:** conte quinas, arestas e faces.

## 1. Sequências de números

**O que é:** uma lista que segue uma regra. Sua tarefa é descobrir a regra.

| Teste | Exemplo | Regra |
|---|---|---|
| Diferença constante | 4, 7, 10, 13 | Soma 3 |
| Razão constante | 3, 6, 12, 24 | Multiplica por 2 |
| Diferença que cresce | 1, 2, 4, 7, 11 | Soma 1, 2, 3, 4 |
| **Duas sequências misturadas** | 4, 8, 7, 5, 10, 9 | Posições ímpares e pares, cada uma com sua regra |

**Termo de posição `n`** quando a diferença `r` é constante:

```text
termo n = primeiro + (n − 1) × r

4, 7, 10, ...  →  50º termo = 4 + 49 × 3 = 151
```

> [!PEGADINHA]
> São `n − 1` passos, não `n`. Para chegar ao 50º termo, você soma a razão **49** vezes.

## 2. Ciclos e calendário

**O que é:** algo que se repete de tempos em tempos. O que importa é o **resto** da divisão.

| Passo | Exemplo: hoje é terça, daqui a 100 dias |
|---|---|
| Divida pelo tamanho do ciclo | 100 ÷ 7 = 14, resto **2** |
| Ande só o resto | terça + 2 = **quinta** |

> [!DECORE]
> Resto 0 = mesmo dia da semana. Ano comum tem 365 dias, resto **1**: a data anda um dia da semana. Passando por 29 de fevereiro, anda dois.

## 3. Orientação no tempo

**O que é:** contas com horas, fusos e relógios errados.

- **Fuso:** "Lisboa está 4 horas **adiantada**" significa que, para achar a hora daqui, você **subtrai** 4.
- **Duração:** some horas com horas e minutos com minutos. 60 minutos viram 1 hora.
- **Relógio errado:** ele ainda mede bem o **tempo que passou**. Use a diferença entre as marcações.

> [!EXEMPLO]
> Começou às 21h em Lisboa e durou 1h30: terminou às 22h30 de lá. Com 4 horas a menos, **18h30** aqui.

## 4. Orientação no espaço

**O que é:** imaginar posições, caminhos e sólidos.

**Intervalos:** entre `n` pontos em fila existem `n − 1` espaços. Vale para andares, postes e degraus.

**Cubo de aresta `n`, pintado por fora nas 6 faces e cortado em cubinhos:**

| Faces pintadas | Onde ficam | Quantos |
|---|---|---|
| 3 | Quinas | 8 |
| 2 | Arestas | 12 × (n − 2) |
| 1 | Meio das faces | 6 × (n − 2)² |
| 0 | Dentro | (n − 2)³ |

> [!PEGADINHA]
> Se alguma face **não** foi pintada, a tabela muda. As 4 quinas dessa face passam a ter só 2 faces pintadas.

# Questões

### FCC 2022 | TRT-14, Técnico Judiciário, Área Administrativa, questão 14
A sequência mista 4, 8, 7, 5, 10, 9, 13, 6, 16, 10, 19, 7, … contém os elementos de duas sequências, sendo uma delas formada pelos elementos que ocupam as posições ímpares e a outra pelos elementos das posições pares. Nessa sequência mista, subtraindo seu 100º elemento de seu 99º elemento, obtemos

(A) 115.
(B) 125.
(C) 119.
(D) 122.
(E) 118.

Gabarito: D
Comentário: Posições ímpares: 4, 7, 10, 13... (soma 3). O 99º é o 50º delas: 4 + 49 × 3 = **151**. Posições pares: 8, 5, 9, 6, 10, 7..., que também são duas sequências. O 100º é o 50º delas, ou seja, o 25º de 5, 6, 7...: 5 + 24 = **29**. 151 − 29 = **122**.

### FCC 2019 | TJ-MA, Técnico Judiciário, Técnico em Informática, questão 16
Considerando o padrão de formação da sequência infinita (85, 97, 88, 104, 91, 111, 94, 118, 97, 125, …), o número de seus termos que possuem exatamente 3 algarismos é:

(A) 427.
(B) 428.
(C) 431.
(D) 430.
(E) 429.

Gabarito: B
Comentário: São duas sequências. Ímpares: 85, 88, 91... (soma 3): de 100 a 997 há (997 − 100) ÷ 3 + 1 = **300** termos. Pares: 97, 104, 111... (soma 7): de 104 a 993 há (993 − 104) ÷ 7 + 1 = **128**. Total: **428**.

### FCC 2022 | TRT-23, Técnico Judiciário, Área Administrativa, questão 14
Uma apresentação musical com duração de uma hora e meia foi transmitida ao vivo de Lisboa e começou às 21 horas, horário local. Se o horário de Lisboa está adiantado 4 horas em relação a São Paulo, a apresentação terminou, no horário de São Paulo, às

(A) 00h30min
(B) 2h30min
(C) 14h30min
(D) 19h30min
(E) 18h30min

Gabarito: E
Comentário: Terminou às 22h30 em Lisboa. São Paulo está 4 horas atrás: 22h30 − 4h = **18h30**.

### FCC 2019 | TJ-MA, Técnico Judiciário, Técnico em Informática, questão 15
Em uma manhã, Helena saiu de casa quando o relógio de sua cozinha marcava 5h18. Ela foi caminhando até a universidade e se encontrou com o professor Cláudio na porta da biblioteca. Assim que se encontraram, ele falou: "Oi, são exatamente 5h19". Helena sabia que Cláudio sempre falava a hora correta, e como ela leva mais de um minuto de casa até a universidade concluiu que seu relógio de cozinha estava errado. Helena e Cláudio continuaram conversando no mesmo lugar por certo tempo e, quando Helena disse que voltaria para casa, Cláudio disse: "Tchau, são exatamente 8h33". Na mesma manhã, Helena voltou caminhando para casa, levando o mesmo tempo que levara antes para ir até a universidade. Assim que chegou em casa, viu o relógio da cozinha marcando 9h16 e prontamente ajustou o relógio para a hora correta, que era:

(A) 8h45.
(B) 9h00.
(C) 8h55.
(D) 8h50.
(E) 9h05.

Gabarito: C
Comentário: Pelo relógio da cozinha, ela ficou fora 9h16 − 5h18 = **3h58**. A conversa durou 8h33 − 5h19 = **3h14**. Sobram 44 minutos de caminhada, 22 na ida e 22 na volta. Saiu às 8h33 e chegou às **8h55**.

### FCC 2023 | TRT-12, Técnico Judiciário, Agente da Polícia Judicial, questão 14
Um jovem subiu do 1º ao 10º andar em 10 minutos com velocidade constante. O tempo que ele levou para ir do 1º andar ao 4º andar foi

(A) 3 minutos e 45 segundos.
(B) 4 minutos.
(C) 3 minutos.
(D) 3 minutos e 20 segundos.
(E) 3 minutos e 30 segundos.

Gabarito: D
Comentário: Do 1º ao 10º são **9** lances; do 1º ao 4º, **3**. Três lances são um terço de nove: 10 ÷ 3 minutos = **3min20s**. Quem responde 4 minutos contou andares em vez de lances.

### FCC 2022 | TRT-4, Técnico Judiciário, Área Administrativa, questão 19
Um cubo foi formado com 64 cubinhos brancos e idênticos. Das 6 faces do cubo, 5 delas foram pintadas de azul, e uma não foi pintada. O número de cubinhos que ficaram com 3 faces pintadas de azul é:

(A) 24
(B) 16
(C) 9
(D) 8
(E) 4

Gabarito: E
Comentário: Só as **quinas** podem ter 3 faces pintadas, e o cubo tem 8. As 4 quinas da face sem tinta ficam com 2 faces pintadas. Restam **4**.

### FCC 2022 | SEFAZ-PE, Auditor Fiscal do Tesouro Estadual, questão 13
Ana e Paulo brincaram de correr em uma rua, que possui várias casas de um único lado, numeradas sequencialmente a partir do número 1, sendo a casa 1 a que está mais à esquerda e a casa com o maior número a que está mais à direita. Nessa brincadeira, avançar significa correr no sentido da última casa e voltar significa correr no sentido da casa de número 1. No início da brincadeira, as duas crianças estavam em frente à casa de número 1, quando começaram a correr, ao mesmo tempo e com a mesma velocidade, da seguinte maneira:
Ana avançou até chegar à casa 6, depois voltou 2 casas, chegando à casa 4, voltou a avançar 5 casas, chegando à casa 9 e voltou 2 casas, chegando à casa de número 7. Ana continuou esse processo, avançando 5 casas e depois voltando 2 casas até chegar em frente à última casa da rua, quando parou de correr.
Paulo avançou 7 casas, depois voltou 5 casas, depois avançou 7 casas, depois voltou 5 casas e continuou esse processo até que Ana parou de correr, momento em que ele também parou de correr.
Se Ana avançou um total de 185 casas, no momento em que pararam de correr, Ana e Paulo estavam, respectivamente, em frente às casas de números:

(A) 110 e 40
(B) 114 e 48
(C) 116 e 52
(D) 120 e 66
(E) 124 e 72

Gabarito: B
Comentário: Ana avançou 185 ÷ 5 = 37 vezes e voltou 36 vezes: 1 + 185 − 72 = **114**. Ela percorreu 185 + 72 = 257 casas, e Paulo também. Cada ciclo dele gasta 12 casas e rende 2: 257 ÷ 12 = 21 ciclos, resto 5. Posição: 1 + 21 × 2 + 5 = **48**.

### FCC 2022 | TRT-4, Analista Judiciário, Estatística, questão 17
Oito cartões, numerados de 1 a 8, sem repetições, são distribuídos em duas caixas, A e B, de modo que a soma dos números dos cartões da caixa A seja igual à soma dos números dos cartões da caixa B. Se na caixa A há três cartões, então, certamente,

(A) o cartão com número 8 está na caixa A.
(B) o cartão com número 7 está na caixa A.
(C) o cartão com número 3 está na caixa B.
(D) os cartões com números 1 e 2 estão na caixa B.
(E) o cartão com número 4 está na caixa B.

Gabarito: D
Comentário: A soma de 1 a 8 é 36, então cada caixa soma **18**. Com três cartões: 8+7+3, 8+6+4 ou 7+6+5. Em nenhum caso aparecem o 1 ou o 2: eles estão **sempre na B**.

### Inédita
Um backup completo roda a cada 45 dias. Se o último rodou em uma quarta-feira, o próximo rodará em

(A) uma quinta-feira.
(B) uma sexta-feira.
(C) um sábado.
(D) um domingo.
(E) uma segunda-feira.

Gabarito: C
Comentário: 45 ÷ 7 = 6, resto **3**. Quarta + 3 dias = **sábado**.
