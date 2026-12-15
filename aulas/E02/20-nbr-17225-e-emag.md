---
topico: e99a94b5331eb840
menu: NBR 17225 e eMAG
titulo: ABNT NBR 17225:2025 e acessibilidade no Brasil
---
## O que focar

1. **Requisito × recomendação** e a relação com os níveis da WCAG.
2. **Conformidade regular × plena.**
3. **eMAG:** é o que a FCC já cobrou até aqui.

A norma é de março de 2025. Não encontramos questão da FCC sobre ela, então vale conhecer bem a estrutura.

## 1. O que é a norma

**O que é:** a ABNT NBR 17225:2025, "Acessibilidade em conteúdo e aplicações web — Requisitos", é a norma brasileira para sites. Ela segue os critérios de sucesso da **WCAG 2.2**.

- Publicada em **11 de março de 2025**, em primeira edição.
- Atende pessoas com necessidades **situacionais, temporárias ou permanentes**, principalmente pessoas com deficiência.
- As regras ficam na **seção 5**, em 16 temas: teclado, imagens, cabeçalhos, formulários, cores, áudio e vídeo, entre outros.
- Cada item indica o critério e o nível da WCAG 2.2 a que corresponde.

> [!PEGADINHA]
> A referência é a WCAG **2.2**, e não a 2.1.

## 2. Requisitos e recomendações

**O que é:** cada item é marcado como **requisito** (deve ser cumprido) ou **recomendação** (boa prática).

| | Requisito | Recomendação |
|---|---|---|
| Níveis da WCAG | **A e AA** | **AAA** e boas práticas |
| Quantidade | 96 | 50 |

| Conformidade | Exige |
|---|---|
| **Regular** | Todos os **requisitos**; equivale ao nível **AA** da WCAG 2.2 |
| **Plena** | Requisitos **e** recomendações; o que não for atendido precisa de **justificativa** |

> [!DECORE]
> Regular = requisitos = AA. Plena = tudo.

## 3. Pares que a norma separa

**O que é:** vários temas aparecem em dupla, com o mínimo como requisito e o aprimorado como recomendação.

| Tema | Requisito | Recomendação |
|---|---|---|
| Contraste do texto normal | 4,5:1 | 7:1 |
| Contraste do texto grande | 3:1 | 4,5:1 |
| Área de acionamento | 24 pixels CSS | 44 pixels CSS |
| Elemento em foco | Visível em **parte** | **Totalmente** visível |
| Vídeo gravado | Legendas e audiodescrição | Janela de **Libras** |

> [!PEGADINHA]
> Pela norma, a janela de Libras em vídeo gravado é **recomendação**. Já a **audiodescrição** é requisito, salvo se o áudio original bastar.

> [!EXEMPLO]
> Também é recomendação ter **um único** cabeçalho de nível 1 que identifique a página.

## 4. eMAG

**O que é:** o Modelo de Acessibilidade em Governo Eletrônico orienta os sites do **governo federal** e também se baseia na WCAG. A versão 3.1 é de 2014.

Recomendações que já viraram questão:
- **Âncoras** na barra de acessibilidade, para pular ao conteúdo, ao menu e à busca.
- Conteúdo principal **antes** do menu no código, para quem usa o teclado.
- Cabeçalhos (`h1` a `h6`) em ordem **hierárquica**.
- Código organizado de forma **lógica e semântica**.
- Texto **alinhado à esquerda**, sem justificar.

> [!DECORE]
> **Lei Brasileira de Inclusão** (Lei 13.146/2015), art. 63: acessibilidade **obrigatória** nos sites de empresas com sede ou representação no país e de órgãos de governo.

> [!PEGADINHA]
> **WCAG** é internacional (W3C), **eMAG** é do governo federal e **NBR 17225** é da ABNT, para sites em geral.

# Questões

### FCC 2021 | TJ-SC, Analista de Sistemas, questão 27

O Modelo de Acessibilidade em Governo Eletrônico (eMAG), norteador no desenvolvimento e na adaptação de conteúdos digitais do governo federal para acessibilidade, recomenda que

(A) sejam fornecidas âncoras, disponíveis na barra de acessibilidade do site, que apontem para links relevantes presentes na mesma página.
(B) se disponibilize o bloco do conteúdo principal da página após o bloco de menu, para facilitar o acesso por quem navega via teclado, permitindo um acesso mais ágil.
(C) os níveis de cabeçalho (elementos H) não precisam ser utilizados de forma hierárquica, pois com CSS é possível mudar o formato de um mesmo nível, por exemplo H1, para várias configurações diferentes.
(D) o código HTML do site deve ser organizado de forma lógica, não semântica, para que o carregamento da página seja mais rápido.
(E) devem ser utilizadas linguagens como PHP, Java EE ou ASP.Net na camada que modifica o comportamento dos elementos do site.
Gabarito: A
Comentário: As outras invertem a recomendação: o conteúdo vem **antes** do menu (B), a hierarquia é necessária (C) e o código deve ser lógico **e** semântico (D).

### FCC 2017 | TRF 5ª Região, Analista Judiciário, Informática/Desenvolvimento, questão 45

No que se refere ao design ou programação visual do site, os padrões web de acessibilidade em Governo Eletrônico recomendam

(A) priorizar a qualidade dos elementos gráficos, mesmo que aumente consideravelmente o tempo de carregamento.
(B) alinhar textos à esquerda para facilitar a leitura e o entendimento do conteúdo do site.
(C) criar, sempre que possível, conteúdos multimídia de alta qualidade que exigem o uso de *plug-ins*.
(D) usar, sempre que possível, animações em repetição (*loop*) para informações relevantes ao cidadão.
(E) priorizar o uso de menus de cortina (*pull-down*) na navegação principal do site.
Gabarito: B
Comentário: O texto justificado cria espaços irregulares, que atrapalham pessoas com dislexia, por exemplo. *Plug-ins*, animações em repetição e páginas pesadas são barreiras.

### Inédita

Segundo a ABNT NBR 17225:2025, um site que atende a todos os itens classificados como requisitos, mas não a todas as recomendações nem às justificativas correspondentes, alcança a conformidade

(A) plena, equivalente ao nível AAA da WCAG 2.2.
(B) parcial, equivalente ao nível A da WCAG 2.1.
(C) plena, equivalente ao nível AA da WCAG 2.1.
(D) regular, alinhada ao nível AA da WCAG 2.2.
(E) condicional, sem relação com a WCAG.
Gabarito: D
Comentário: A norma prevê só dois tipos: **regular** (todos os requisitos) e **plena** (requisitos e recomendações, com justificativa para o que faltar).

### Inédita

De acordo com a ABNT NBR 17225:2025, o contraste mínimo, como **requisito**, entre um texto de tamanho normal e o fundo é de

(A) 2:1.
(B) 3:1.
(C) 4,5:1.
(D) 7:1.
(E) 21:1.
Gabarito: C
Comentário: O valor de 7:1 também está na norma, mas como **recomendação** (aprimorado). O de 3:1 vale para texto grande.

### Inédita

Sobre a ABNT NBR 17225:2025, é correto afirmar que ela

(A) substituiu a Lei Brasileira de Inclusão.
(B) trata apenas de aplicativos móveis nativos.
(C) foi elaborada com base exclusiva na WCAG 1.0.
(D) aplica-se somente a sites do governo federal.
(E) organiza as diretrizes em requisitos e recomendações, com referência aos critérios da WCAG 2.2.
Gabarito: E
Comentário: Norma técnica não substitui lei (A). O modelo específico do governo federal é o **eMAG** (D).
