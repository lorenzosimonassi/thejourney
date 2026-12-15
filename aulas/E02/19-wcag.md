---
topico: a5ec2455b9212d79
menu: WCAG 2.1 e 2.2
titulo: Acessibilidade digital e WCAG
---
## O que focar

1. **POUR:** ligar a situação ao princípio.
2. **Níveis A, AA e AAA**, com os números de contraste.
3. **O que entrou na WCAG 2.2.**

## 1. Os quatro princípios

**O que é:** a WCAG é o padrão internacional do W3C para tornar a web acessível a pessoas com deficiência. Tudo se apoia em quatro princípios.

| Princípio | Pergunta | Exemplos |
|---|---|---|
| **Perceptível** | Dá para perceber? | Texto alternativo, legendas, contraste |
| **Operável** | Dá para usar? | Teclado, foco visível, tempo suficiente |
| **Compreensível** | Dá para entender? | Idioma da página, ajuda nos erros |
| **Robusto** | Funciona com tecnologia assistiva? | Nome e função de cada componente |

A hierarquia é **princípios → diretrizes → critérios de sucesso**. Só os **critérios** são testáveis e têm nível.

> [!DECORE]
> **POUR**: perceptível, operável, compreensível (*understandable*) e robusto.

## 2. Níveis de conformidade

**O que é:** cada critério é A, AA ou AAA. Os níveis são **cumulativos**.

| Nível | Para ser conforme |
|---|---|
| **A** | Atende todos os A |
| **AA** | Atende A **e** AA; é a meta mais adotada |
| **AAA** | Atende A, AA **e** AAA |

| Contraste | AA | AAA |
|---|---|---|
| Texto normal | **4,5:1** | 7:1 |
| Texto grande | **3:1** | 4,5:1 |
| Componentes e gráficos | 3:1 | – |

> [!PEGADINHA]
> O próprio W3C **não recomenda** exigir AAA para sites inteiros, porque nem todo conteúdo consegue atender.

## 3. Novidades da WCAG 2.2

**O que é:** a versão de 2023 acrescentou **nove** critérios e **removeu** um, o 4.1.1 (análise do código), que ficou obsoleto.

| Critério novo | Nível | Exige |
|---|---|---|
| Foco não obscurecido (mínimo) | AA | O item em foco não fica **totalmente** coberto |
| Movimentos de arrastar | AA | Alternativa ao arrastar, com um toque |
| **Tamanho do alvo (mínimo)** | AA | **24 × 24** pixels CSS, com exceções |
| Ajuda consistente | A | Ajuda sempre no mesmo lugar |
| Entrada redundante | A | Não pedir a mesma informação duas vezes |
| **Autenticação acessível (mínimo)** | AA | Login sem depender só de memória ou quebra-cabeça |

Os outros três são AAA: foco não obscurecido (aprimorado), aparência do foco e autenticação acessível (aprimorado).

> [!DECORE]
> Alvo: **24** pixels é AA (novo na 2.2). **44** pixels é AAA (já existia na 2.1).

> [!EXEMPLO]
> Permitir colar a senha ou usar o gerenciador de senhas ajuda a cumprir a **autenticação acessível**.

## 4. Na prática: HTML e ARIA

**O que é:** a maior parte da acessibilidade vem do HTML usado corretamente.

- Imagem com informação: `alt` descrevendo. Imagem decorativa: `alt=""`.
- Vídeo: `<track kind="subtitles">` ou `kind="captions"` para legendas.
- Formulário: todo campo com `<label>`.
- Página: `<html lang="pt-BR">`.
- Atalho: link para pular ao conteúdo principal, `href="#conteudo"` → `id="conteudo"`.

A **WAI-ARIA** completa o que o HTML não tem: `role` (papel), `aria-label` (nome), `aria-expanded` (estado) e `aria-live` (avisos).

> [!PEGADINHA]
> Primeira regra do ARIA: se existe uma tag nativa, **use a tag**. Prefira `<button>` a `<div role="button">`.

> [!PEGADINHA]
> ARIA só muda o que a tecnologia assistiva **entende**. Não cria comportamento: o teclado continua por sua conta.

# Questões

### FCC 2017 | TRF 5ª Região, Analista Judiciário, Informática/Desenvolvimento, questão 46

Uma das recomendações que consta nas *Web Content Accessibility Guidelines* − WCAG é fornecer legendas e outras alternativas para conteúdo multimídia. Nesse contexto, considere o código abaixo, que disponibiliza um vídeo de orientação ao cidadão em um site do Governo.

```html
<video controls>
   <source src="orienta_cidadao.mp4" type="video/mp4">
   __I__
</video>
```

Para fornecer um arquivo de legenda em português chamado `legenda_br.vtt` para o vídeo utiliza-se, na lacuna **I**, o comando

(A) `<embed src="legenda_br.vtt" kind="track" srclang="pt" label="Português">`
(B) `<subtitle src="legenda_br.vtt" kind="text/media" srclang="pt" label="Português">`
(C) `<caption src="legenda_br.vtt" kind="media-query" srclang="pt-br" caption="Português">`
(D) `<caption href="legenda_br.vtt" kind="subtitles" srclang="pt" label="Português">`
(E) `<track src="legenda_br.vtt" kind="subtitles" srclang="pt" label="Português">`
Gabarito: E
Comentário: A legenda é uma **faixa** do vídeo: `<track>`. A tag `<caption>` existe, mas é o título de uma **tabela**, e `<subtitle>` não existe.

### FCC 2019 | TJ-MA, Analista Judiciário, Analista de Sistemas – Desenvolvimento, questão 51

Uma das recomendações da e-MAG diz que devem ser fornecidas âncoras, disponíveis na barra de acessibilidade, que apontem para links relevantes presentes na mesma página. Considere o código abaixo.

```html
<!DOCTYPE html>
 <html lang="pt-br">
     <head>
         <title> TJMA </title>
     </head>
     <body>
         <ul id="atalhos">
          <li><a __I__ accesskey="1">Ir para o fim da página</a></li>
         </ul>
         <!-- conteúdo principal da página aqui -->
         <footer>
              <!--itens de rodapé -->
            <h3 __II__ > Rodapé</h3>
         </footer>
       </body>
</html>
```

Para criar a âncora descrita da recomendação da e-MAG, as lacunas **I** e **II** devem ser corretamente preenchidas por:

(A) `anchor="fim"` e `name="#fim"`
(B) `href="#fim"` e `id="fim"`
(C) `href="fim"` e `name="#fim"`
(D) `anchor="#fim"` e `ame="fim"`
(E) `href="fim"` e `id="#fim"`
Gabarito conferido: B
Comentário: O link leva a **cerquilha**, e o destino, só o nome no `id`. Sem a cerquilha, o navegador procuraria um arquivo chamado `fim`.

### Inédita

Um site atende a todos os critérios de nível A e AA da WCAG 2.2 e a alguns de nível AAA. Ele pode declarar conformidade com o nível

(A) AAA, pois atende a parte dos critérios.
(B) A, apenas.
(C) AA.
(D) AA+, nível intermediário da norma.
(E) nenhum, pois faltam critérios AAA.
Gabarito: C
Comentário: Para AAA, seria preciso atender **todos** os três níveis. Não existe "AA+".

### Inédita

Um botão de fechar mede 18 × 18 pixels CSS e está encostado em outros botões. O critério de nível AA, introduzido na WCAG 2.2, que esse botão tende a descumprir é

(A) contraste mínimo.
(B) idioma da página.
(C) legendas pré-gravadas.
(D) tamanho do alvo (mínimo).
(E) ajuda consistente.
Gabarito: D
Comentário: O mínimo é **24 × 24** pixels CSS. Alvos menores podem ser aceitos se houver **espaçamento** suficiente, o que não ocorre aqui.

### Inédita

Uma página usa `<div onclick="enviar()">Enviar</div>` como botão, que não recebe foco pelo teclado. A correção mais adequada é

(A) usar `<button type="button">`, que já é focável e acionável pelo teclado.
(B) acrescentar apenas `aria-label="Enviar"` à `div`.
(C) acrescentar apenas `role="button"` à `div`.
(D) aumentar a fonte do texto.
(E) trocar a `div` por um `span`.
Gabarito: A
Comentário: A tag nativa traz foco, teclado e papel prontos. `role` e `aria-label` mudam só o que é **anunciado** e não dão foco nem resposta ao teclado.
