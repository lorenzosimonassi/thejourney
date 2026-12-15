---
topico: ebd5c0eac593d93c
menu: React e React Native
titulo: React e React Native
---
## O que focar

1. **Props × state:** quem pode mudar o quê.
2. **`useEffect` e o array de dependências:** quando ele executa.
3. **React × React Native:** tags diferentes.

## 1. Componentes e JSX

**O que é:** React é uma **biblioteca** para criar interfaces em partes reutilizáveis, os componentes. JSX é a escrita parecida com HTML dentro do JavaScript.

```jsx
function Saldo({ valor }) {
  return <p className="saldo">R$ {valor}</p>;
}
// uso: <Saldo valor={100} />
```

- O nome do componente começa com **maiúscula**.
- `class` vira `className`, e `for` vira `htmlFor`.
- Expressões JavaScript entram entre **chaves**.

> [!PEGADINHA]
> O navegador não entende JSX: ele é **transpilado** para JavaScript antes.

> [!DECORE]
> **Virtual DOM:** o React compara a versão nova com a anterior e muda na página **só o que é diferente**.

## 2. Props e state

**O que é:** os dois tipos de dado de um componente.

| | Props | State |
|---|---|---|
| Vem de onde | Do componente **pai** | De dentro do próprio componente |
| O componente pode alterar? | **Não**, são somente leitura | Sim, com a função `set` |
| Ao mudar | Renderiza de novo | Renderiza de novo |

> [!EXEMPLO]
> Props são como os parâmetros de uma função. State é a memória do componente.

> [!DECORE]
> O dado desce do **pai para o filho** (fluxo unidirecional). Para avisar o pai, o filho chama uma função recebida por props.

## 3. Hooks

**O que é:** funções que dão estado e efeitos aos componentes de função. Começam com `use`.

```jsx
const [total, setTotal] = useState(0);

useEffect(() => {
  document.title = `Total: ${total}`;
}, [total]);
```

| Dependências | O efeito executa |
|---|---|
| *(sem o array)* | Depois de **toda** renderização |
| `[]` | Só na **montagem** |
| `[total]` | Na montagem e quando `total` mudar |

A função devolvida pelo `useEffect` faz a **limpeza**, como cancelar um temporizador.

> [!PEGADINHA]
> Hooks só podem ser chamados no **topo** do componente: nunca dentro de `if`, laço ou função comum.

> [!PEGADINHA]
> Não altere o estado diretamente: `total = 5` não atualiza a tela. Use `setTotal(5)`.

## 4. React Native

**O que é:** usa o mesmo modelo do React para criar aplicativos **Android e iOS** com componentes **nativos**.

| React (web) | React Native |
|---|---|
| `<div>` | `<View>` |
| `<p>`, `<span>` | `<Text>` |
| `<input>` | `<TextInput>` |
| Arquivo CSS | `StyleSheet`, em JavaScript |
| `onClick` | `onPress` |

> [!PEGADINHA]
> React Native **não** é um site dentro de um aplicativo. Isso é um aplicativo híbrido com WebView, como no Ionic ou no Cordova.

# Questões

### Inédita

Em um componente React, deseja-se buscar os dados de uma API uma única vez, quando o componente for montado. Com `useEffect`, isso é feito

(A) omitindo o array de dependências.
(B) passando `[]` como segundo argumento.
(C) passando `null` como primeiro argumento.
(D) colocando o `useEffect` dentro de um `if`.
(E) chamando o `useEffect` depois do `return`.
Gabarito: B
Comentário: Array vazio significa "não dependo de nada que mude". Sem o array (A), ele roda a cada renderização e, se alterar o estado, pode entrar em repetição sem fim.

### Inédita

Sobre *props* e *state* em React, é correto afirmar que

(A) *props* são alteradas pelo componente que as recebe com `setProps`.
(B) alterar o *state* não provoca nova renderização.
(C) *state* é sempre compartilhado por todos os componentes da aplicação.
(D) *props* são somente leitura para o componente que as recebe.
(E) *props* só aceitam valores do tipo texto.
Gabarito: D
Comentário: Quem altera o valor é o **pai**. *Props* aceitam qualquer tipo, inclusive funções, e o *state* pertence ao componente que o criou.

### Inédita

Considere o componente abaixo.

```jsx
function Contador() {
  const [n, setN] = useState(0);
  return <button onClick={() => setN(n + 1)}>{n}</button>;
}
```

Ao clicar três vezes no botão, com a tela atualizada entre os cliques, o texto exibido será

(A) 3, pois cada clique atualiza o estado e renderiza de novo.
(B) 0, pois `n` é uma constante e não pode mudar.
(C) 1, pois o estado é reiniciado a cada renderização.
(D) `n + 1`, pois a expressão não é avaliada.
(E) vazio, pois falta o `useEffect`.
Gabarito: A
Comentário: `const n` vale para **uma** renderização. Na seguinte, `useState` devolve o valor atualizado. O `0` só é usado na primeira vez.

### Inédita

Uma equipe conhece React e precisa criar um aplicativo para Android e iOS com componentes nativos de cada plataforma. Em React Native, um bloco com um texto é escrito com

(A) `<div><p>Olá</p></div>`
(B) `<Layout><Label>Olá</Label></Layout>`
(C) `<View><Text>Olá</Text></View>`
(D) `<section><span>Olá</span></section>`
(E) `<WebView><html>Olá</html></WebView>`
Gabarito: C
Comentário: `View` é o contêiner, e todo texto precisa estar em `Text`. Tags HTML não existem no React Native.
