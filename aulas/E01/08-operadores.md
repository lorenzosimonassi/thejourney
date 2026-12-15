---
topico: c58fe9011351f52f
menu: Operadores
titulo: Operadores e precedência
---
## O que focar

1. **Ordem de execução:** qual operador vem antes.
2. **`i++` × `++i`.**
3. **Ternário e curto-circuito** (`&&` e `||`).

## 1. Precedência

**O que é:** a ordem em que os operadores são calculados. Parênteses sempre vencem.

| Ordem | Operadores |
|---|---|
| 1º | `++`, `--`, `!` |
| 2º | `*`, `/`, `%` |
| 3º | `+`, `-` |
| 4º | `<`, `>`, `<=`, `>=` |
| 5º | `==`, `!=` |
| 6º | `&&` |
| 7º | `\|\|` |
| 8º | `?:` (ternário) |
| 9º | `=`, `+=` |

> [!EXEMPLO]
> `2 + 3 * 4 > 10 && !false`: primeiro `!false` e `3 * 4`, depois a soma (14), depois `14 > 10`, e por fim o `&&`. Resultado: `true`.

> [!DECORE]
> `!` antes de `&&`, e `&&` antes de `||`. Como na lógica: **não, e, ou**.

## 2. Aritméticos e incremento

**O que é:** as contas. Dois detalhes derrubam muita gente: a divisão entre inteiros e a posição do `++`.

- `7 / 2` dá **3** em Java, C e C#. Com um lado decimal (`7 / 2.0`), dá 3.5.
- `7 % 2` dá **1**: é o **resto**.
- `i++` **usa** o valor e depois soma. `++i` **soma** e depois usa.

```java
int i = 5;
int a = i++;   // a = 5, i = 6
int b = ++i;   // b = 7, i = 7
```

> [!PEGADINHA]
> `=` atribui e `==` compara. Em C, `if (x = 0)` compila e é sempre **falso**.

## 3. Lógicos e curto-circuito

**O que é:** combinam condições. Com `&&` e `||`, o segundo lado só é avaliado se for necessário.

- `false && X`: já é `false`, `X` nem roda.
- `true || X`: já é `true`, `X` nem roda.

> [!EXEMPLO]
> `if (c != null && c.getSaldo() > 0)` não dá erro com `c` nulo: o segundo teste é pulado.

> [!PEGADINHA]
> `&` e `|` simples avaliam **sempre** os dois lados.

## 4. Bit a bit

**O que é:** operações nos bits do número.

| Operador | Nome | Com 6 (`110`) e 3 (`011`) |
|---|---|---|
| `&` | E: 1 se os dois forem 1 | `010` = 2 |
| `\|` | OU: 1 se algum for 1 | `111` = 7 |
| `^` | XOR: 1 se forem diferentes | `101` = 5 |
| `<<` | Desloca à esquerda | `6 << 1` = 12 |
| `>>` | Desloca à direita | `6 >> 1` = 3 |

> [!DECORE]
> `<< 1` **dobra** o número. `>> 1` divide por 2.

## 5. Ternário

**O que é:** um `if/else` que devolve um valor, em uma linha: `condição ? seVerdadeiro : seFalso`.

```java
String tipo = saldo >= 0 ? "credor" : "devedor";
```

> [!DECORE]
> A **interrogação** vem depois da condição; os **dois-pontos** são o "senão".

# Questões

### FCC 2025 | TRT 1ª Região, Analista Judiciário, Tecnologia da Informação, questão 59

Considere o código JavaScript a seguir:

```js
let tipoCaso = "criminal";
let acesso;
if (tipoCaso === "criminal") {
  acesso = "Audiência aberta ao público.";
} else if (tipoCaso === "familiar") {
  acesso = "Audiência sigilosa.";
} else {
  acesso = "Acesso analisado caso a caso.";
}
console.log(acesso);
```

Substituindo o bloco de comparação `if`, `else if`, `else` pela utilização de operador ternário, teremos, para manter o mesmo sentido e resultado:

(A)
```js
acesso = tipoCaso == "criminal" -> "Audiência aberta ao público."
       ? tipoCaso == "familiar" -> "Audiência sigilosa."
       ? "Acesso analisado caso a caso.";
```
(B)
```js
acesso = tipoCaso === "criminal" ? "Audiência aberta ao público."
       : tipoCaso === "familiar" ? "Audiência sigilosa."
       : "Acesso analisado caso a caso.";
```
(C)
```js
acesso = tipoCaso == "criminal" >> "Audiência aberta ao público."
       : tipoCaso == "familiar" >> "Audiência sigilosa."
       : "Acesso analisado caso a caso.";
```
(D)
```js
acesso = tipoCaso === "criminal" ? "Audiência aberta ao público."
       | tipoCaso === "familiar" ? "Audiência sigilosa."
       | "Acesso analisado caso a caso.";
```
(E)
```js
acesso = tipoCaso == "criminal" : "Audiência aberta ao público."
       ? tipoCaso == "familiar" : "Audiência sigilosa."
       ? "Acesso analisado caso a caso.";
```
Gabarito: B
Comentário: A forma é `condição ? valor : senão`, e o "senão" pode ser outro ternário. Só a letra B usa `?` e `:` nessa ordem.

### Inédita

Considere o trecho Java abaixo.

```java
int x = 4;
int y = x++ * 2 + --x;
System.out.println(x + " " + y);
```

A saída será

(A) `5 13`
(B) `4 13`
(C) `4 12`
(D) `3 11`
(E) `5 12`
Gabarito: C
Comentário: `x++` usa 4 e leva `x` a 5; 4 × 2 = 8. `--x` leva `x` de volta a 4 e usa 4. Resultado: 8 + 4 = 12, com `x` em 4.

### Inédita

Em Java, o resultado da expressão `true || false && !true` é

(A) `true`, pois `&&` é avaliado antes de `||`.
(B) `false`, pois a avaliação é sempre da esquerda para a direita.
(C) `false`, pois `!true` anula toda a expressão.
(D) erro de compilação, por falta de parênteses.
(E) `true` somente se houver parênteses em `true || false`.
Gabarito: A
Comentário: Equivale a `true || (false && (!true))`. Como um lado do `||` é verdadeiro, o resultado é `true`.

### Inédita

Sendo `a = 12` (binário 1100) e `b = 10` (binário 1010), os resultados de `a & b` e `a ^ b` são, respectivamente,

(A) 14 e 6.
(B) 8 e 14.
(C) 6 e 8.
(D) 14 e 8.
(E) 8 e 6.
Gabarito: E
Comentário: `1100 & 1010 = 1000` (8). `1100 ^ 1010 = 0110` (6). O 14 (`1110`) seria o resultado do OU (`|`).
