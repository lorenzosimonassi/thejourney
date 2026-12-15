---
topico: e78a12b899f8bc84
menu: Design responsivo
titulo: Desenvolvimento responsivo e mobile-first
---
## O que focar

1. **`min-width` × `max-width`:** qual indica *mobile-first*.
2. **Unidades relativas:** `rem`, `em`, `%`, `vw`.
3. **Responsivo × nativo × híbrido × PWA.**

## 1. O que é responsivo

**O que é:** **um** site que se adapta a qualquer tela. Apoia-se em três ideias: grade fluida, imagens flexíveis e *media queries*.

Sem a linha abaixo, o celular mostra a página como se fosse uma tela de computador encolhida:

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```

> [!PEGADINHA]
> **Responsivo** se ajusta de forma contínua. **Adaptativo** tem alguns layouts fixos e escolhe um deles.

> [!DECORE]
> Esqueceu a *meta viewport*, as *media queries* não funcionam como você espera no celular.

## 2. Mobile-first

**O que é:** escrever primeiro o estilo para **telas pequenas** e acrescentar o que muda nas maiores.

```css
.cartoes { display: grid; grid-template-columns: 1fr; }

@media (min-width: 768px) {
  .cartoes { grid-template-columns: 1fr 1fr; }
}
```

| Abordagem | Começa por | *Media query* |
|---|---|---|
| **Mobile-first** | Celular | `min-width` |
| **Desktop-first** | Computador | `max-width` |

> [!DECORE]
> **Min** = do mínimo **para cima** = mobile-first.

> [!EXEMPLO]
> O Bootstrap é mobile-first: `col-md-6` só entra em ação a partir de 768px.

## 3. Unidades e imagens

**O que é:** medidas que acompanham a tela ou a fonte, no lugar de pixels fixos.

| Unidade | Relativa a |
|---|---|
| `%` | Elemento pai |
| `em` | Fonte do **próprio elemento** (ou do pai, em `font-size`) |
| `rem` | Fonte da **raiz** (`html`) |
| `vw`, `vh` | 1% da largura e da altura da tela |

- `img { max-width: 100%; height: auto; }` impede que a imagem estoure.
- `srcset` e `<picture>` entregam a imagem adequada a cada tela.

> [!DECORE]
> **R** de `rem` é de *root*, a raiz. Com raiz de 16px, `1.5rem` são 24px.

## 4. Tipos de aplicação móvel

**O que é:** as formas de chegar ao celular, com custos diferentes.

| Tipo | Tecnologia | Característica |
|---|---|---|
| **Nativa** | Kotlin (Android), Swift (iOS) | Melhor desempenho; um código por plataforma |
| **Multiplataforma** | React Native, Flutter | Um código, aplicativo para as duas lojas |
| **Híbrida** | Ionic, Cordova | Página web dentro de um aplicativo (WebView) |
| **PWA** | Site + *service worker* + manifesto | Instala pelo navegador e funciona **offline** |

> [!PEGADINHA]
> O *service worker* é um script que roda em segundo plano, separado da página, e intercepta as requisições. Ele **não acessa o DOM** e exige **HTTPS** (exceto em `localhost`).

# Questões

### FCC 2023 | TRT 15ª Região, Analista Judiciário, Tecnologia da Informação, questão 34

Considere o código abaixo.

```js
self.addEventListener('install', function(event) {
  event.waitUntil(
    caches.open('my-cache').then(function(cache) {
      return cache.addAll([
        '/',
        '/index.html',
        '/styles.css',
        '/script.js'
      ]);
    })
  );
});

self.addEventListener('fetch', function(event) {
  event.respondWith(
    caches.match(event.request).then(function(response) {
      return response || fetch(event.request);
    })
  );
});
```

Trata-se de um exemplo de implementação de

(A) *Service Worker* JavaScript em um *Progressive Web App*.
(B) *Script* de autenticação de usuário.
(C) Aplicativo JavaScript autônomo e executável.
(D) Node.js *web server* completo.
(E) *Single Page Application* (SPA) em uma aplicação web estática com JavaScript.
Gabarito: A
Comentário: Os eventos `install` e `fetch` e o uso de `caches` são a marca do *service worker*. Ele guarda os arquivos e responde do cache, o que permite o uso **offline**.

### Inédita

Em uma folha de estilos construída na abordagem *mobile-first*, o estilo base destina-se a

(A) telas grandes, com ajustes para as menores em `@media (max-width: ...)`.
(B) impressão, com ajustes em `@media print`.
(C) aparelhos antigos, sem uso de *media queries*.
(D) telas pequenas, com ajustes para as maiores em `@media (min-width: ...)`.
(E) um único tamanho fixo de tela, em pixels.
Gabarito: D
Comentário: Parte-se do menor e amplia-se com `min-width`. A letra A descreve o *desktop-first*.

### Inédita

Com `html { font-size: 16px; }`, um título com `font-size: 2.5rem`, dentro de uma `div` com `font-size: 20px`, terá

(A) 50px.
(B) 25px.
(C) 40px.
(D) 20px.
(E) 45px.
Gabarito: C
Comentário: O `rem` olha só para a **raiz**: 2,5 × 16 = 40. Com `em`, seria 2,5 × 20 = 50, a armadilha da letra A.

### Inédita

Um banco quer um único código que gere aplicativos para Android e iOS, publicados nas lojas, sem exibir páginas web dentro de uma WebView. A opção mais adequada é

(A) um site responsivo com Bootstrap.
(B) Flutter ou React Native.
(C) Cordova com HTML e CSS.
(D) dois projetos, um em Kotlin e outro em Swift.
(E) uma *intranet* acessada por VPN.
Gabarito: B
Comentário: São ferramentas **multiplataforma**. Cordova usa WebView (C), e a letra D exige dois códigos.
