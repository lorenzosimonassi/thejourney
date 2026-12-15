---
topico: c7fe6eeafbe16d29
menu: Condições e laços
titulo: Estruturas de controle e repetição
---
## O que focar

1. **Teste de mesa:** anote as variáveis a cada volta.
2. **`while` × `do-while`:** qual executa ao menos uma vez.
3. **`break` × `continue`** e `switch` sem `break`.

## 1. Condicionais

**O que é:** escolher qual caminho o programa segue.

```java
switch (tipo) {
    case 1: System.out.print("A");
    case 2: System.out.print("B"); break;
    case 3: System.out.print("C"); break;
    default: System.out.print("D");
}
```

> [!PEGADINHA]
> Sem `break`, o `switch` **continua** nos casos seguintes. No exemplo, `tipo = 1` imprime `AB`.

> [!DECORE]
> `default` roda quando nenhum caso combina. Ele é opcional.

## 2. Laços

**O que é:** repetir um bloco. A diferença está em **quando** a condição é testada.

| Laço | Testa | Mínimo de voltas | Use quando |
|---|---|---|---|
| `for` | Antes | 0 | Sabe quantas vezes |
| `while` | Antes | 0 | Depende de uma condição |
| `do-while` | **Depois** | **1** | Precisa rodar ao menos uma vez |
| `foreach` | – | 0 | Vai percorrer uma coleção inteira |

> [!EXEMPLO]
> Exibir um menu e repetir enquanto a opção for inválida: `do-while`, porque o menu aparece pelo menos uma vez.

## 3. break e continue

**O que é:** dois atalhos para mudar o rumo do laço.

- `break` **sai** do laço.
- `continue` **pula** para a próxima volta.

```java
for (int i = 1; i <= 5; i++) {
    if (i == 2) continue;
    if (i == 4) break;
    System.out.print(i);   // 13
}
```

> [!PEGADINHA]
> Em laços aninhados, o `break` sai só do laço **mais interno**.

## 4. Como fazer o teste de mesa

**O que é:** simular o computador no papel. Monte uma tabela com uma coluna por variável.

1. Escreva os valores iniciais.
2. Teste a condição **antes** de entrar.
3. Atualize as variáveis na ordem das linhas.
4. Repita até a condição falhar.
5. Confira o valor **final** do contador.

> [!DECORE]
> Em `for (i = 0; i < n; i++)`, são **n** voltas e, no fim, `i` vale **n**.

> [!EXEMPLO]
> Na recursão, o raciocínio é o mesmo: cada chamada é uma linha da tabela, até chegar ao caso base.

# Questões

### FCC 2017 | TRF 5ª Região, Analista Judiciário, Informática/Desenvolvimento, questão 28

Considere o método abaixo, criado na linguagem Java.

```java
static int oper(int n, int m) {
    int r = 0;
    if (n == m) {
        r = n;
    }
    if (n > m) {
        r = oper(n - m, m);
    }
    if (n < m) {
        r = oper(n, m - n);
    }
    return r;
}
```

Em um ambiente de execução ideal, se as variáveis `n` e `m` receberem os valores 25 e 15, respectivamente, será retornado o valor

(A) 8.
(B) 4.
(C) 3.
(D) 5.
(E) 2.
Gabarito: D
Comentário: Siga as chamadas: (25, 15) → (10, 15) → (10, 5) → (5, 5). Com valores iguais, retorna **5**. É o cálculo do máximo divisor comum por subtrações.

### Inédita

Considere o trecho Java abaixo.

```java
int s = 0;
for (int i = 1; i <= 10; i += 3) {
    if (i % 2 == 0) continue;
    s += i;
}
System.out.println(s);
```

A saída será

(A) 22
(B) 8
(C) 14
(D) 12
(E) 18
Gabarito: B
Comentário: `i` assume 1, 4, 7 e 10. Os pares (4 e 10) são pulados pelo `continue`. Soma: 1 + 7 = 8.

### Inédita

Considere o trecho abaixo.

```java
int n = 10;
do {
    System.out.print(n + " ");
    n += 5;
} while (n < 10);
```

A execução desse trecho

(A) não imprime nada, pois a condição é falsa.
(B) entra em laço infinito.
(C) imprime `10 15`.
(D) causa erro de compilação.
(E) imprime `10` uma única vez.
Gabarito: E
Comentário: No `do-while`, o bloco roda **antes** do teste. Imprime 10, `n` vira 15, a condição falha e o laço termina.

### Inédita

Considere o trecho Java abaixo.

```java
int op = 2;
int r = 0;
switch (op) {
    case 1: r += 1;
    case 2: r += 2;
    case 3: r += 3; break;
    default: r += 10;
}
System.out.println(r);
```

A saída será

(A) 5
(B) 2
(C) 6
(D) 15
(E) 12
Gabarito: A
Comentário: Entra no `case 2` (r = 2). Sem `break`, continua no `case 3` (r = 5) e aí para.
