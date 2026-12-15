---
topico: e43206c2ddef4f5a
menu: JavaScript
titulo: JavaScript
---
## O que focar

1. **DOM:** `getElementById` × os métodos que devolvem **lista**.
2. **Ordem de execução** com `Promise` e `setTimeout`.
3. **`var` × `let` × `const`** e `==` × `===`.

## 1. Variáveis e comparação

**O que é:** três formas de declarar, com regras de escopo diferentes.

| | Escopo | Pode reatribuir? |
|---|---|---|
| `var` | Função | Sim |
| `let` | **Bloco** | Sim |
| `const` | **Bloco** | **Não** |

- `==` converte os tipos antes de comparar: `"5" == 5` é `true`.
- `===` compara valor **e tipo**: `"5" === 5` é `false`.

> [!PEGADINHA]
> `const` impede **reatribuir**, não impede alterar por dentro. Com `const v = [1]`, `v.push(2)` funciona e `v = []` dá erro.

> [!EXEMPLO]
> `typeof null` devolve `"object"`, um erro histórico da linguagem. E `NaN === NaN` é `false`.

## 2. Arrow functions e arrays

**O que é:** funções curtas e os métodos que evitam escrever laços.

```js
const v = [1, 2, 3, 4];
v.filter(x => x % 2 === 0);        // [2, 4]
v.map(x => x * 10);                // [10, 20, 30, 40]
v.reduce((soma, x) => soma + x, 0); // 10
```

Outros recursos do ES6: texto com crase (`` `Olá, ${nome}` ``), desestruturação (`const {nome} = cliente`) e espalhamento (`[...v, 5]`).

> [!PEGADINHA]
> A *arrow function* **não tem `this` próprio**: usa o do lugar onde foi criada.

> [!DECORE]
> `filter` escolhe, `map` transforma, `reduce` resume em um valor.

## 3. DOM e eventos

**O que é:** o DOM é a página vista como uma árvore de objetos, que o JavaScript pode ler e mudar.

| Método | Devolve |
|---|---|
| `getElementById("x")` | **Um** elemento |
| `querySelector(".x")` | O **primeiro** que combina |
| `querySelectorAll(".x")` | Lista |
| `getElementsByClassName("x")` | Lista |
| `getElementsByTagName("p")` | Lista |

```js
document.querySelector("#enviar").addEventListener("click", (e) => {
  e.preventDefault();              // não envia o formulário
  saida.textContent = "Recebido";  // texto puro, mais seguro que innerHTML
});
```

> [!DECORE]
> *Elements*, no plural, devolve **lista**: precisa de `[0]` para pegar um item.

## 4. Código assíncrono

**O que é:** tarefas demoradas, como buscar dados, não travam a página. O resultado chega depois, em uma **Promise**.

Uma Promise tem três estados: *pending*, *fulfilled* e *rejected*.

```js
async function buscar() {
  try {
    const r = await fetch("/api/contas");
    if (!r.ok) throw new Error(r.status);
    return await r.json();
  } catch (e) { console.error(e); }
}
```

**Ordem de execução:** primeiro o código normal, depois as Promises (*microtasks*) e por último o `setTimeout`.

> [!PEGADINHA]
> O `fetch` **não rejeita** em `404` ou `500`, só em falha de rede. Por isso se confere `r.ok`.

> [!DECORE]
> `Promise.all` espera todas e falha se **uma** falhar. `Promise.allSettled` espera todas, dê certo ou não.

# Questões

### FCC 2017 | TRF 5ª Região, Analista Judiciário, Informática/Desenvolvimento, questão 40

Considere a página web abaixo.

```html
<!DOCTYPE html>
<html>
   <head>
       <script>
           function obter() {
              ......
              document.getElementById("exibe").innerHTML= a;
           }
       </script>
     </head>
     <body>
         <form method="post" action="pagina.jsp">
            <label for="nome"> Nome </label>
            <input type="text" id="nome" class="nome" name="nome">
            <input type="button" value="Obter" onclick="obter();">
           </form>
           <p id="exibe"></p>
       </body>
</html>
```

Considere os seguintes comandos:

I. `var a = document.getElementById("nome").value;`
II. `var a = document.getElementsByTagName("input")[0].value;`
III. `var a = document.getElementsByType("text")[0].value;`
IV. `var a = document.getElementsByClassName("nome")[0].value;`

A lacuna pode ser preenchida corretamente APENAS pelo que consta em

(A) III ou IV.
(B) I.
(C) I, II ou IV.
(D) II ou III.
(E) II, III ou IV.
Gabarito: C
Comentário: `getElementsByType` **não existe**. Os outros três chegam ao mesmo campo: ele tem o id `nome`, é o primeiro `input` e é o primeiro com a classe `nome`.

### FGV 2018 | Banestes, Analista em TI, Desenvolvimento de Sistemas, questão 44

Numa aplicação web, considere o caso em que um arquivo intitulado `xpto.txt` é obtido do servidor sem que a página inteira seja recarregada. A estrutura básica correta do código para o uso da tecnologia Ajax nesse caso é:

(A)
```js
const xhttp = new XMLHttpRequest();
xhttp.open("GET", "xpto.txt");
xhttp.send();
```
(B)
```js
const xhttp = new HttpRequest();
xhttp.onload = function() { ... }
xhttp.open("GET", "xpto.txt");
xhttp.send();
```
(C)
```js
const xhttp = new XMLHttpRequest();
xhttp.open = function() { ... }
xhttp.send("GET", "xpto.txt");
xhttp.onload();
```
(D)
```js
const xhttp = new XMLHttpRequest();
xhttp.onload = function(){ ... }
xhttp.open("GET", "xpto.txt");
xhttp.send();
```
(E)
```js
const xhttp = new XMLRequest();
xhttp.onload("GET", "xpto.txt");
xhttp.send();
```
Gabarito conferido: D
Comentário: A sequência é criar o `XMLHttpRequest`, definir o que fazer na chegada (`onload`), abrir e enviar. A letra A envia, mas não trata a resposta. Hoje se usa `fetch`, mas o Ajax clássico ainda cai.

### FCC 2017 | TRF 5ª Região, Analista Judiciário, Informática/Desenvolvimento, questão 39

Considere o trecho de código abaixo.

```html
<head>
       <script src="jquery.min.js"></script>
       <script>
              $(document).ready(function () {
                     $("ul li:eq(1)").css("color", "#ff0000");
              });
       </script>
</head>
```

O comando `$("ul li:eq(1)").css("color", "#ff0000");` coloca o

(A) primeiro filho do elemento `ul` com letra azul.
(B) segundo elemento (item) da lista com letra vermelha.
(C) elemento da lista que contém o valor 1 com letra vermelha.
(D) segundo elemento da lista com cor azul.
(E) primeiro elemento da lista com letra vermelha.
Gabarito: B
Comentário: A contagem começa em **0**, então `eq(1)` é o segundo. Em `#ff0000`, só o vermelho está no máximo (RGB: vermelho, verde, azul).

### Inédita

Considere o código JavaScript abaixo.

```js
console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve().then(() => console.log("C"));
console.log("D");
```

A ordem de exibição no console é

(A) A, D, C, B.
(B) A, B, C, D.
(C) A, C, B, D.
(D) A, D, B, C.
(E) D, A, C, B.
Gabarito: A
Comentário: Primeiro roda o código normal (A, D). Depois as *microtasks* da Promise (C) e, por fim, o `setTimeout` (B), mesmo com tempo zero.

### Inédita

Considere o trecho abaixo.

```js
const conta = { saldo: 100 };
conta.saldo = 250;
const dobro = [1, 2, 3].map(n => n * 2).filter(n => n > 2);
console.log(conta.saldo, dobro);
```

A saída será

(A) erro, pois `const` impede alterar `saldo`.
(B) `100 [4, 6]`.
(C) `250 [2, 4, 6]`.
(D) `250 [2, 3]`.
(E) `250 [4, 6]`.
Gabarito: E
Comentário: `const` protege a variável, e não o conteúdo do objeto. O `map` gera `[2, 4, 6]`, e o `filter` mantém os maiores que 2.
