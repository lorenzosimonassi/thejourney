---
topico: 5607cba7dc685a9a
menu: Associação lógica
titulo: Associação lógica e dedução
---
## O que focar

1. **Tabela de sim e não:** resolve quase toda questão de associação.
2. **Comece pela pista mais certa:** a que fixa alguém em algum lugar.
3. **Verdades e mentiras:** suponha, teste e procure a contradição.

## 1. A tabela de associação

**O que é:** um quadro para ligar pessoas a lugares, profissões, cores etc. Cada pessoa fica com um item e cada item com uma pessoa.

1. Monte uma linha por pessoa e uma coluna por item.
2. Marque as pistas diretas, **S** (sim) ou **N** (não).
3. Marcou um **S**? O resto da linha e da coluna vira **N**.
4. Sobrou uma única casa vazia na linha ou na coluna? Ela é **S**.

> [!EXEMPLO]
> Ana, Bia e Caio são analista, gerente e caixa. Ana não é caixa. Bia é gerente.

| | Analista | Gerente | Caixa |
|---|---|---|---|
| **Ana** | **S** | N | N |
| **Bia** | N | **S** | N |
| **Caio** | N | N | **S** |

Bia é gerente, então Ana não é. Ana também não é caixa: sobra analista. Para Caio, sobra caixa.

> [!DECORE]
> Cada **S** preenche a linha e a coluna inteiras com **N**.

## 2. Pistas que escondem informação

**O que é:** frases que dizem mais do que parece.

| A pista diz | Você conclui |
|---|---|
| "O gerente mora em Vitória e **Ana** é de Serra" | Ana **não** é a gerente |
| "Nem o analista, **nem o outro** de 40 anos" | O analista **não** tem 40 anos: são duas pessoas |
| "Pedro é o mais baixo; quem joga vôlei é o mais alto" | Pedro **não** joga vôlei |

> [!PEGADINHA]
> "Nem o cliente do carro V, **nem o cliente de 40 anos**, vão para Florianópolis" fala de **duas pessoas**. Logo, quem dirige o V **não tem** 40 anos.

## 3. Ordenação

**O que é:** colocar pessoas ou fatos em fila (idade, altura, ordem de chegada).

Desenhe uma linha e vá encaixando. "Logo após" significa **colado**; "depois de" pode ter gente no meio.

> [!EXEMPLO]
> Rui é mais velho que Léo. Léo é mais velho que Ivo. Do mais novo ao mais velho: **Ivo < Léo < Rui**.

## 4. Verdades e mentiras

**O que é:** cada personagem só fala a verdade ou só mente, e você descobre quem é quem.

1. Suponha que **um** deles diz a verdade.
2. Siga as consequências até o fim.
3. Deu contradição? A suposição é falsa: ele mente.

**Atalhos**

| Situação | Conclusão |
|---|---|
| A diz "B mente" | A e B são **de tipos opostos** |
| A diz "B fala a verdade" | A e B são **do mesmo tipo** |
| "Eu sou mentiroso" | Ninguém pode dizer isso |

> [!EXEMPLO]
> Ana: "Beto mente." Beto: "Nós dois mentimos." Se Beto dissesse a verdade, ele mentiria: contradição. Então **Beto mente** e **Ana diz a verdade**.

> [!DECORE]
> Quando duas falas se contradizem, uma é verdadeira e a outra é falsa. Comece por elas.

# Questões

### FCC 2019 | Banrisul, Escriturário, questão 38
Pedro, José e Antônio têm alturas diferentes, praticam esportes diferentes (um deles pratica futebol, outro, natação e o terceiro, voleibol, não necessariamente nessa ordem) e têm cores de cabelos diferentes (um deles é ruivo, outro, loiro e o terceiro, moreno, não necessariamente nessa ordem). Sabendo que Pedro é o mais baixo e não pratica natação, que o que pratica voleibol é o mais alto, que o ruivo pratica natação e que Antônio é loiro, então,

(A) Pedro é moreno e José pratica voleibol.
(B) José é ruivo e Antônio pratica futebol.
(C) Antônio é o mais alto e Pedro é moreno.
(D) Antônio pratica natação e José é ruivo.
(E) Pedro é ruivo e Antônio pratica voleibol.

Gabarito: C
Comentário: Pedro é o mais baixo, então não joga vôlei; também não nada: joga **futebol**. O ruivo nada, e não é Pedro nem Antônio (loiro): é **José**. Sobra o vôlei para **Antônio**, o mais alto, e o cabelo moreno para **Pedro**.

### FCC 2022 | TRT-4, Técnico Judiciário, Área Administrativa, questão 17
Rafael, Jairo, Víctor e Verônica são amigos. Rafael é mais velho do que Verônica, Jairo é mais velho do que Víctor e mais novo do que Verônica. A lista ordenada, do mais jovem ao mais velho, é:

(A) Víctor, Verônica, Rafael e Jairo.
(B) Verônica, Víctor, Jairo e Rafael.
(C) Jairo, Víctor, Verônica e Rafael.
(D) Víctor, Jairo, Verônica e Rafael.
(E) Víctor, Verônica, Jairo e Rafael.

Gabarito: D
Comentário: Víctor < Jairo < Verônica (segunda pista) e Verônica < Rafael (primeira pista). Juntando: **Víctor, Jairo, Verônica, Rafael**.

### FCC 2022 | TRT-23, Técnico Judiciário, Área Administrativa, questão 11
Uma locadora de automóveis atenderá três clientes. Um deles alugará um carro da marca H, outro alugará um carro da marca F e o terceiro alugará um carro da marca V. A locadora sabe que as idades desses três clientes são 20, 40 e 60 anos e que cada um deles fará uma viagem a uma capital diferente na região sul do Brasil. Um deles irá para Porto Alegre, outro para Florianópolis e o terceiro para Curitiba. A locadora deseja identificar a marca do automóvel desejado e o destino de cada cliente com as seguintes informações que recebeu:
- O cliente que alugará um automóvel da marca H não vai para Florianópolis nem para Curitiba.
- O cliente que alugará um automóvel da marca F tem menos de 30 anos.
- Nem o cliente que alugará um automóvel da marca V, nem o outro cliente de 40 anos vão para Florianópolis.

A locadora de automóveis conclui, corretamente, que o cliente que alugará um automóvel da marca

(A) H tem 40 anos e vai para Porto Alegre.
(B) F tem 20 anos e vai para Curitiba.
(C) V tem 20 anos e vai para Curitiba.
(D) V tem 60 anos e vai para Florianópolis.
(E) H tem 60 anos e vai para Curitiba.

Gabarito: A
Comentário: H vai para **Porto Alegre** (única que sobra). F tem **20 anos**. A terceira pista separa o cliente do V e o de 40 anos: V tem **60** e H tem **40**. Como V não vai para Florianópolis, vai para Curitiba, e F fica com Florianópolis.

### FCC 2019 | SEFAZ-BA, Auditor Fiscal, Administração Tributária, questão 22
O Presidente da República de determinado país chamou para conversas individuais cinco ministros das seguintes pastas: Economia, Educação, Meio-Ambiente, Justiça e Saúde. Foram, assim, chamados os Ministros Alberto, Camargo, Eliseu, Delcídio e Josenildo, em certa ordem. Depois de Camargo, que não é Ministro da Educação, foi chamado o Ministro da Saúde. Josenildo foi o primeiro a ser chamado. O Ministro da Economia, Alberto, foi chamado logo após o Ministro da Educação. O Ministro da Justiça não é Delcídio e nem Eliseu. Eliseu foi o último chamado, logo após o Ministro da Saúde.
Conclui-se, com base nessas afirmações, que

(A) Eliseu é o Ministro do Meio-Ambiente.
(B) Camargo foi o segundo a ser chamado.
(C) Alberto é o Ministro da Educação.
(D) Delcídio é o Ministro da Educação.
(E) O segundo a ser chamado foi o Ministro da Saúde.

Gabarito: A
Comentário: A fila fica: Josenildo (Educação), Alberto (Economia), Camargo (Justiça), Delcídio (Saúde) e Eliseu. Para Eliseu, o último, sobra o **Meio-Ambiente**.

### FCC 2022 | SEFAZ-PE, Auditor Fiscal do Tesouro Estadual, questão 11
Gustavo, Henrique, Iago, Joel e Leandro são amigos de infância e não têm relação de parentesco entre si. Cada um desses homens possui uma única embarcação, sendo que cada embarcação tem nome homenageando a mãe de alguém do grupo, de maneira que cada uma das 5 mães foi homenageada e nenhum filho batizou seu próprio barco com o nome da própria mãe. O nome do barco do filho de Benedita é o mesmo nome da mãe de Gustavo. Os nomes dos barcos de Gustavo, Iago e Leandro são, respectivamente, Rute, Teodora e Carlota. A mãe de Joel se chama Arlete, que é o mesmo nome do barco de Henrique. O nome do barco de Gustavo é o mesmo nome da mãe de Iago. Teodora é a mãe de

(A) Gustavo.
(B) Henrique.
(C) Iago.
(D) Joel.
(E) Leandro.

Gabarito: B
Comentário: Joel é filho de Arlete e Iago, de Rute. Sobram Benedita, Carlota e Teodora para Gustavo, Henrique e Leandro. O filho de Benedita tem um barco com o nome da mãe de Gustavo: só serve **Leandro** (barco Carlota), então Gustavo é filho de Carlota. Resta **Henrique**, filho de Teodora.

### FCC 2022 | SEFAZ-PE, Auditor Fiscal do Tesouro Estadual, questão 12
Quando os amigos Marcelo, Nina, Otávio, Pietra e Quincas saem juntos, quem usa brinco sempre mente, e quem não usa sempre fala a verdade. Observe o seguinte diálogo que os amigos tiveram em um passeio que fizeram juntos:
Marcelo: Nina está de brinco ou Otávio não está de brinco.
Nina: Marcelo não está de brinco e Quincas está de brinco.
Otávio: Pietra está de brinco.
Quincas: ou Pietra está de brinco ou Nina está de brinco.

Nesse passeio, em relação a estar sem ou com brinco, temos, respectivamente, que Marcelo, Nina, Otávio, Pietra e Quincas estão

(A) sem, com, com, sem e sem.
(B) sem, com, sem, com, sem.
(C) com, sem, com, sem, com.
(D) com, com, sem, sem, com.
(E) com, sem, sem, com, sem.

Gabarito: A
Comentário: O caminho rápido é testar as alternativas. Na A, Marcelo diz a verdade (Nina está de brinco), Nina mente (Quincas está sem), Otávio mente (Pietra está sem) e Quincas diz a verdade (só Nina está de brinco). Tudo combina com quem usa ou não brinco.

### FCC 2019 | TJ-MA, Técnico Judiciário, Técnico em Informática, questão 17
André, Bernardo e Carlos foram à Festa da Lógica e cada um deles, na festa, ou deveria dizer somente mentiras ou somente verdades. Ao encontrarem Daniel, que só fala verdades, tiveram a seguinte conversa:
André: Eu e Carlos estamos falando a verdade.
Bernardo: André está mentindo.
Carlos: Amanhã é domingo.
André: Ontem foi quinta-feira.
Bernardo: Em cem dias será segunda-feira.

Daniel concluiu, corretamente, que estava(m) mentindo:

(A) apenas André.
(B) apenas Carlos.
(C) André e Bernardo.
(D) André e Carlos.
(E) Bernardo e Carlos.

Gabarito: A
Comentário: Se André fosse verdadeiro, Carlos também seria. Mas "ontem foi quinta" dá sexta e "amanhã é domingo" dá sábado: contradição. Então **André mente** e **Bernardo diz a verdade**. Cem dias deixam resto 2 na divisão por 7; se lá será segunda, hoje é **sábado**, e Carlos também diz a verdade.

### FCC 2022 | TRT-14, Técnico Judiciário, Área Administrativa, questão 13
Em uma aula de improvisação, Alex, Beto e Caio foram escolhidos para conversar com os demais alunos e, cada um, durante toda a conversa, falou apenas verdades ou apenas mentiras. Os três escolhidos combinaram entre si quem falaria verdades e quem falaria mentiras, mas o resto do grupo não sabia o papel que cada um interpretava. Quando a improvisação começou, Alex disse: "Beto escolheu o papel de mentiroso" e Beto disse: "dois entre nós três escolheram o papel de mentiroso". O professor, que também não sabia quem falava a verdade e quem mentia, perguntou a Caio em que ano ele havia nascido, ao que Caio respondeu. Paula, em seguida, repetiu para Caio a mesma pergunta que o professor havia feito e, com a resposta que Caio lhe deu, somente assim, ela pôde concluir logicamente que os papéis representados por Alex, Beto e Caio eram, respectivamente,

(A) mentiroso, honesto, mentiroso.
(B) mentiroso, mentiroso, honesto.
(C) mentiroso, honesto, honesto.
(D) mentiroso, mentiroso, mentiroso.
(E) honesto, mentiroso, honesto.

Gabarito: A
Comentário: Alex chama Beto de mentiroso: os dois são de tipos opostos. Se Beto é honesto, há dois mentirosos: Alex e **Caio**. Se Beto mente, não pode haver dois mentirosos: Caio é honesto. Paula só concluiu com a segunda resposta, porque Caio **mudou o ano**: ele mente. Logo: mentiroso, honesto, mentiroso.

### Inédita
Três analistas, Lia, Max e Noé, trabalham com Java, Python e C#, um em cada linguagem, e são de Vitória, Serra e Vila Velha, um de cada cidade. Sabe-se que Lia não programa em Java e não é de Serra; quem programa em Python é de Serra; e Max é de Vitória. É correto concluir que

(A) Lia programa em C# e é de Vila Velha.
(B) Max programa em Python.
(C) Noé programa em Java.
(D) Lia programa em Python.
(E) Noé é de Vila Velha.

Gabarito: A
Comentário: Max é de Vitória e Lia não é de Serra: **Lia é de Vila Velha** e Noé, de Serra. Quem é de Serra programa em Python: Noé. Lia não usa Java nem Python: usa **C#**. Para Max, sobra Java.
