---
topico: fb2f19084e871798
menu: Lógica dedutiva
titulo: Lógica dedutiva: das hipóteses à conclusão
---
## O que focar

1. **"Se p, então q":** só é falsa quando `p` é verdadeira e `q` é falsa.
2. **Contrapositiva:** "se não q, então não p" diz a mesma coisa.
3. **Negação da condicional:** `p` **e** não `q`.
4. **Todo, algum, nenhum:** desenhe os conjuntos.

## 1. Os conectivos

**O que é:** palavras que juntam frases simples. Cada uma tem sua regra de verdade.

| Conectivo | Nome | Quando é **verdadeira** |
|---|---|---|
| `p e q` | Conjunção | As **duas** verdadeiras |
| `p ou q` | Disjunção | **Pelo menos uma** verdadeira |
| `ou p ou q` | Disjunção exclusiva | **Só uma** verdadeira |
| `se p, então q` | Condicional | Sempre, **menos** com `p` verdadeira e `q` falsa |
| `p se e somente se q` | Bicondicional | As duas **iguais** |

> [!DECORE]
> Na condicional, só **V → F** dá falso. É a "Vera Fischer é Falsa".

## 2. Equivalências e negações

**O que é:** formas diferentes de dizer a mesma coisa, ou exatamente o contrário.

**Equivalentes de "se p, então q"**

| Forma | Exemplo: "Se chove, a rede cai" |
|---|---|
| **Contrapositiva:** se não q, então não p | Se a rede não cai, não chove |
| **Com "ou":** não p **ou** q | Não chove **ou** a rede cai |

**Negações**

| Frase | Negação |
|---|---|
| p **e** q | não p **ou** não q |
| p **ou** q | não p **e** não q |
| **se** p, **então** q | p **e** não q |
| **Todo** A é B | **Algum** A não é B |
| **Nenhum** A é B | **Algum** A é B |

> [!PEGADINHA]
> A negação de "se p, então q" **não** começa com "se". É **p e não q**: "Chove **e** a rede não cai".

> [!PEGADINHA]
> A negação de "todos" não é "nenhum". Basta **um** caso contrário.

## 3. Argumentos válidos

**O que é:** a conclusão é obrigatória quando as hipóteses são verdadeiras.

Com "Se o deploy falha, o alerta toca":

| Você sabe que | Pode concluir? |
|---|---|
| O deploy falhou | **Sim:** o alerta tocou |
| O alerta **não** tocou | **Sim:** o deploy não falhou |
| O alerta tocou | **Nada** (pode ter tocado por outro motivo) |
| O deploy não falhou | **Nada** |

**Encadeamento:** se p → q e q → r, então p → r.

> [!DECORE]
> Confirmar o começo ou negar o fim **conclui**. Confirmar o fim ou negar o começo **não conclui nada**.

## 4. Todo, algum e nenhum

**O que é:** frases sobre conjuntos. O desenho resolve.

| Frase | Desenho |
|---|---|
| Todo A é B | O círculo A **dentro** do B |
| Nenhum A é B | Círculos **separados** |
| Algum A é B | Círculos que **se cruzam** |

> [!EXEMPLO]
> Todo gerente é casado. Nenhum casado mora na capital. O círculo dos gerentes está dentro do círculo dos casados, longe da capital: **nenhum gerente mora na capital**.

## 5. Contas com conjuntos

**O que é:** descobrir quantos estão em dois grupos ao mesmo tempo.

```text
total = A + B − (A e B) + (nenhum dos dois)
```

> [!EXEMPLO]
> 24 crianças, 22 no futebol e 5 no vôlei, e todas fazem algo: 22 + 5 − 24 = **3** fazem os dois.

# Questões

### FCC 2018 | SEFAZ-GO, Auditor-Fiscal da Receita Estadual, questão 11
Um dos diretores de uma pequena indústria têxtil fez a seguinte afirmação durante uma reunião da diretoria: Se todas as matérias-primas forem entregues no prazo e nenhuma máquina de tingimento sofrer avaria, então o setor de produção conseguirá atingir a meta de setembro. Ao final do mês, porém, constatou-se que a meta de setembro não foi atingida pelo setor de produção. Considerando que a análise do diretor estava certa, é correto concluir que, necessariamente,

(A) pelo menos uma matéria-prima não foi entregue no prazo ou uma máquina de tingimento sofreu avaria.
(B) nem todas as matérias-primas foram entregues no prazo e pelo menos uma máquina de tingimento sofreu avaria.
(C) as matérias-primas não foram entregues no prazo ou todas as máquinas de tingimento sofreram avaria.
(D) nenhuma matéria-prima foi entregue no prazo e pelo menos uma máquina de tingimento sofreu avaria.
(E) algumas matérias-primas foram entregues fora prazo, mas nenhuma máquina de tingimento sofreu avaria.

Gabarito: A
Comentário: O fim foi negado, então o começo também é negado. A negação de "todas no prazo **e** nenhuma avaria" é "alguma fora do prazo **ou** alguma avaria". O **e** vira **ou**; *todas* e *nenhuma* viram *pelo menos uma*.

### FCC 2019 | SEFAZ-BA, Auditor Fiscal, Administração Tributária, questão 24
Suponha que a negação da proposição "Você é a favor da ideologia X" seja "Você é contra a ideologia X". A proposição condicional "Se você é contra a ideologia A, então você é a favor da ideologia C" é equivalente a

(A) Você é a favor da ideologia A e você é a favor da ideologia C.
(B) Ou você é a favor da ideologia A ou você é a favor da ideologia C, mas não de ambas.
(C) Você é a favor da ideologia A ou você é contra a ideologia C.
(D) Você é a favor da ideologia A ou você é a favor da ideologia C.
(E) Você é contra a ideologia A e você é contra a ideologia C.

Gabarito: D
Comentário: "Se p, então q" equivale a "**não p ou q**". Nega o começo (*contra A* vira *a favor de A*) e mantém o fim. A alternativa B erra ao excluir o caso das duas verdadeiras.

### FCC 2022 | TRT-14, Técnico Judiciário, Área Administrativa, questão 15
Considere seguintes proposições:
p: Em março há 2 feriados ou 5 domingos.
q: Em março nunca há carnaval.
A negação da condicional p → q é equivalente à afirmação:

(A) Em março não há 2 feriados e não há 5 domingos e em março sempre há carnaval.
(B) Em março não há 2 feriados ou não há 5 domingos e em março sempre há carnaval.
(C) Em março há 2 feriados ou 5 domingos e em março pode haver carnaval.
(D) Se em março não há 2 feriados e não há 5 domingos, então em março sempre há carnaval.
(E) Se em março não há 2 feriados e não há 5 domingos, então em março pode haver carnaval.

Gabarito: C
Comentário: Negação de p → q é **p e não q**: mantém p inteiro e nega q. A negação de "nunca há" é "**pode haver**", não "sempre há". As alternativas D e E caem por começarem com "se".

### FCC 2019 | Banrisul, Escriturário, questão 40
Dentre os funcionários de uma determinada agência bancária, os gerentes são todos casados e têm filhos. Nenhum funcionário casado mora na capital, mas há funcionários que moram na capital e têm filhos. Nessas condições,

(A) nenhum funcionário que tem filhos é casado.
(B) todos os funcionários que têm filhos são casados.
(C) há gerentes que moram na capital.
(D) todos os funcionários que têm filhos moram na capital.
(E) nenhum funcionário que mora na capital é gerente.

Gabarito: E
Comentário: Gerentes estão dentro dos casados, e nenhum casado mora na capital. Logo, **nenhum gerente mora na capital**, que é o mesmo que a alternativa E. A B é falsa: quem mora na capital e tem filhos não é casado.

### FCC 2022 | TRT-23, Técnico Judiciário, Área Administrativa, questão 12
Em uma escola onde 24 crianças praticam futebol ou voleibol, sabemos que 22 delas jogam futebol e 5 delas voleibol. O número de crianças, dentre as 24, que praticam futebol e voleibol é

(A) 4
(B) 0
(C) 3
(D) 1
(E) 2

Gabarito: C
Comentário: 22 + 5 = 27, mas são 24 crianças. As **3** que sobram foram contadas duas vezes: praticam os dois.

### FCC 2019 | SEFAZ-BA, Auditor Fiscal, Administração Tributária, questão 23
Os ministérios A, B e C do Governo Federal de determinado país foram fundidos em um só. Para o novo ministério, foram alocados 300 assessores especiais, alguns deles com passagens em mais de um desses três ministérios. Os que haviam trabalhado em exatamente dois dentre os três ministérios antigos eram 171. Os que haviam trabalhado nos três ministérios antigos eram 17. Os que haviam trabalhado apenas no Ministério A eram 52. Os que haviam trabalhado no ministério B e no C eram 84, enquanto os que haviam trabalhado no ministério A e no C eram 64. O número total dos assessores que haviam trabalhado apenas no ministério B ou apenas no C é igual a

(A) 23.
(B) 60.
(C) 100.
(D) 112.
(E) 141.

Gabarito: B
Comentário: Os 300 se dividem em: três ministérios (17), exatamente dois (171), só A (52) e o resto. 300 − 17 − 171 − 52 = **60**. Os números 84 e 64 estão ali para distrair.

### Inédita
Considere verdadeiras as afirmações: "Se o servidor cai, o alerta toca" e "Se o alerta toca, o plantonista acorda". Esta noite, o plantonista não acordou. É correto concluir que

(A) o alerta tocou, mas o servidor não caiu.
(B) o servidor caiu, mas o alerta não tocou.
(C) o servidor não caiu.
(D) o servidor caiu e o plantonista não ouviu.
(E) nada se pode concluir sobre o servidor.

Gabarito: C
Comentário: Negar o fim nega o começo, em cadeia: não acordou → o alerta não tocou → **o servidor não caiu**.

### Inédita
A negação da frase "Todos os sistemas do banco têm backup e nenhum está fora do ar" é

(A) Nenhum sistema do banco tem backup e todos estão fora do ar.
(B) Algum sistema do banco não tem backup ou algum está fora do ar.
(C) Algum sistema do banco não tem backup e algum está fora do ar.
(D) Nenhum sistema do banco tem backup ou todos estão fora do ar.
(E) Todos os sistemas do banco têm backup ou algum está fora do ar.

Gabarito: B
Comentário: Três trocas: **todos** → algum não; **nenhum** → algum; **e** → **ou**. A alternativa C esquece a troca do conectivo.

### Inédita
Se é verdade que "Se Ana estuda, então Ana passa", a única informação abaixo que permite uma conclusão certa é:

(A) Ana passou, logo Ana estudou.
(B) Ana não estudou, logo Ana não passou.
(C) Ana não passou, logo Ana não estudou.
(D) Ana passou, logo Ana não estudou.
(E) Ana não estudou, logo Ana passou.

Gabarito: C
Comentário: É a **contrapositiva**. A e B são as falácias mais cobradas: Ana pode ter passado sem estudar.
