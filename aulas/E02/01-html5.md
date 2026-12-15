---
topico: 8e7922910e78bd8b
menu: HTML5
titulo: HTML5
---
## O que focar

1. **Tags semânticas:** qual usar em cada parte da página.
2. **Validação de formulário** só com atributos: `required`, `pattern`, `type`.
3. **`localStorage` × `sessionStorage` × cookie.**

## 1. Tags semânticas

**O que é:** tags cujo nome já diz o papel do conteúdo. Ajudam leitores de tela, buscadores e quem lê o código.

| Tag | Use para |
|---|---|
| `<header>` | Cabeçalho da página ou de uma seção |
| `<nav>` | Links principais de navegação |
| `<main>` | Conteúdo principal, **um visível** por página |
| `<article>` | Conteúdo que faz sentido **sozinho**, como uma notícia |
| `<section>` | Grupo de conteúdo sobre um **tema** |
| `<aside>` | Conteúdo complementar |
| `<footer>` | Rodapé |

> [!PEGADINHA]
> `<div>` e `<span>` **não** são semânticas: só agrupam. `<div>` é de bloco e `<span>` é em linha.

> [!DECORE]
> Dá para publicar em outro site sem perder o sentido? É `<article>`.

## 2. Formulários e validação

**O que é:** o navegador confere os campos antes de enviar, sem JavaScript.

| Recurso | O que faz |
|---|---|
| `required` | Campo obrigatório |
| `pattern="[0-9]{11}"` | Exige o formato da expressão regular |
| `min`, `max`, `step` | Limites de números e datas |
| `minlength`, `maxlength` | Tamanho do texto |
| `type="email"`, `type="url"` | Confere o formato básico |
| `type="date"`, `type="range"` | Controles próprios |

> [!PEGADINHA]
> `placeholder` é só uma **dica visual**: não valida nada e não substitui o `<label>`.

> [!EXEMPLO]
> `<label for="cpf">CPF</label>` se liga a `<input id="cpf">`: o `for` aponta para o **`id`**, e não para o `name`. O `name` é o que vai no envio.

## 3. Armazenamento no navegador

**O que é:** guardar dados no computador de quem visita o site.

| | `localStorage` | `sessionStorage` | Cookie |
|---|---|---|---|
| Dura até | Ser apagado | Fechar a **aba** | A data de expiração |
| Tamanho aproximado | 5 MB | 5 MB | 4 KB |
| Vai para o servidor? | Não | Não | **Sim**, nas requisições |

```js
localStorage.setItem("tema", "escuro");
localStorage.getItem("tema");     // "escuro"
localStorage.removeItem("tema");
```

> [!PEGADINHA]
> Os dois guardam **apenas texto**. Para um objeto, use `JSON.stringify()` ao salvar e `JSON.parse()` ao ler.

## 4. Mídia e conteúdo embutido

**O que é:** tags que trazem áudio, vídeo, desenho e outras páginas sem plugin.

- `<video>` e `<audio>`: arquivos de mídia, com `<source>` e `<track>` (legendas).
- `<iframe>`: coloca **outra página** dentro da sua, como um vídeo do YouTube.
- `<canvas>`: desenho por JavaScript, em pixels. `<svg>`: desenho vetorial.

> [!DECORE]
> Arquivo de vídeo seu: `<video>`. Vídeo do YouTube: `<iframe>`.

# Questões

### FCC 2021 | TJ-SC, Analista de Sistemas, questão 31

Em uma situação hipotética, um profissional de TI deseja inserir um vídeo institucional do Tribunal de Justiça de Santa Catarina que está no Youtube, no site do Tribunal. Para isso, obteve o código personalizado abaixo no site do Youtube.

```html
< __I__ width="560" height="315" src="https://www.youtube.com/embed/-u33KrrhlpU" frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></ __I__ >
```

Tal fragmento de código permite concluir que o comando HTML5 que deve ser utilizado na lacuna **I** é

(A) `video`
(B) `movie`
(C) `media`
(D) `frame`
(E) `iframe`
Gabarito: E
Comentário: O endereço `/embed/` é uma **página** do YouTube, e não um arquivo de vídeo. Para embutir outra página, usa-se `iframe`. A letra A é a armadilha: `video` exige o arquivo de mídia.

### FCC 2014 | TJ-AP, Analista Judiciário, TI, Desenvolvimento de Sistemas, questão 41

Em uma página construída com HTML5 foi criado o seguinte formulário:

```html
<form method="post" action="controle.jsp">
<p> <label> Nome <input type="text" name="nome"> </label> </p>
<p> <label> CPF <input type="text" name="CPF"> </label> </p>
<p> <input type="submit" value="Enviar"> </p>
</form>
```

Considere que este formulário foi carregado em um navegador com suporte adequado a HTML5, que os campos foram preenchidos e que o botão "Enviar" foi clicado.

Para que o formulário só seja submetido se o campo CPF possuir 11 números inteiros de 0 a 9 sem pontuação, é necessário colocar na tag `input` deste campo o atributo de validação

(A) `pattern="(0-9)[11]"`
(B) `pattern="[0-9]{11}"`
(C) `placeholder="^\d(11)[0-9]$"`
(D) `placeholder="(11)[0-9]"`
(E) `validation="(0-9)[11]"`
Gabarito conferido: B
Comentário: `[0-9]` aceita um dígito e `{11}` exige onze repetições. `placeholder` não valida, e `validation` não existe.

### Inédita

Um site deve guardar o rascunho de um formulário no navegador de modo que ele seja descartado quando a pessoa fechar a aba, sem ser enviado ao servidor nas requisições. O recurso adequado é

(A) `localStorage`.
(B) cookie de sessão.
(C) `sessionStorage`.
(D) `<input type="hidden">`.
(E) cabeçalho `Cache-Control`.
Gabarito: C
Comentário: O `sessionStorage` dura enquanto a aba existe. O cookie (B) é enviado ao servidor, e o `localStorage` (A) permanece depois de fechar o navegador.

### Inédita

Em um portal de notícias, cada notícia da página inicial pode ser lida e distribuída de forma independente. A tag HTML5 mais adequada para envolver cada uma é

(A) `<div>`
(B) `<article>`
(C) `<aside>`
(D) `<nav>`
(E) `<span>`
Gabarito: B
Comentário: Conteúdo completo e independente é `<article>`. `<aside>` serve para o que é complementar, como uma lista de links relacionados.
