---
topico: 3ad4a165334b36aa
menu: Exceções
titulo: Tratamento de exceções
---
## O que focar

1. **Ordem de execução** de `try`, `catch` e `finally`.
2. **Checked × unchecked** em Java.
3. **`throw` × `throws`.**

## 1. Como funciona

**O que é:** uma exceção é um aviso de que algo deu errado. O fluxo normal para e o programa procura quem saiba tratar.

```java
try {
    System.out.print("1 ");
    int x = 10 / 0;
    System.out.print("2 ");      // não executa
} catch (ArithmeticException e) {
    System.out.print("3 ");
} finally {
    System.out.print("4 ");      // sempre
}
// saída: 1 3 4
```

> [!DECORE]
> O que vem **depois da linha que falhou**, dentro do `try`, não roda. O `finally` roda com ou sem erro.

> [!PEGADINHA]
> O `finally` executa mesmo quando há `return` no `try` ou no `catch`.

## 2. Hierarquia em Java

**O que é:** toda exceção descende de `Throwable`, que se divide em dois ramos.

| Classe | O que representa | Precisa tratar? |
|---|---|---|
| `Error` | Falha grave da JVM: `OutOfMemoryError` | Não |
| `Exception` (*checked*) | Problema previsível: `IOException`, `SQLException` | **Sim** |
| `RuntimeException` (*unchecked*) | Erro de programação: `NullPointerException` | Não |

> [!PEGADINHA]
> `RuntimeException` **é filha** de `Exception`, mas é a exceção à regra: não exige tratamento.

> [!DECORE]
> *Checked*: o **compilador** cobra. Ou trata com `try/catch`, ou declara com `throws`.

## 3. throw e throws

**O que é:** um lança, o outro avisa.

| Palavra | Onde fica | Para quê |
|---|---|---|
| `throw` | Dentro do método | **Lança** uma exceção |
| `throws` | Na assinatura | **Declara** que pode lançar |

```java
void sacar(double v) throws SaldoException {
    if (v > saldo) throw new SaldoException("Saldo insuficiente");
}
```

> [!PEGADINHA]
> No C#, todas as exceções são *unchecked*, e não existe `throws`.

## 4. Vários catch e outras linguagens

**O que é:** é possível tratar cada erro de um jeito. Em Java, o `catch` **mais específico vem primeiro**; o contrário não compila.

| Linguagem | Tratar | Lançar |
|---|---|---|
| Java, C#, PHP | `try / catch / finally` | `throw` |
| Python | `try / except / else / finally` | `raise` |

O *try-with-resources* do Java fecha sozinho o que implementa `AutoCloseable`, como conexões e arquivos.

> [!DECORE]
> Python: `except` e `raise`. Viu `catch` em código Python, está errado.

# Questões

### FCC 2019 | TJ-MA, Analista Judiciário, Analista de Sistemas – Desenvolvimento, questão 53

Considere o programa Python abaixo:

```python
numero1 = int(input('Informe o número de Processos: '))
numero2 = int(input('Informe o número de Juízes: '))
__I__
    resultado = numero1 / numero2
    print("Há ",resultado, " processos a serem julgados por cada Juiz")
__II__
    print("Não é possível divisão por zero")
```

Para tratar a exceção que será lançada se o valor contido na variável `numero2` for zero, as lacunas **I** e **II** deverão ser corretamente preenchidas por:

(A) `try:` e `catch ArithymeticException:`
(B) `throw` e `catch (ZeroDivisionException $e)`
(C) `try` e `catch(ArithmeticException ex)`
(D) `throw:` e `catch(err)`
(E) `try:` e `except ZeroDivisionError:`
Gabarito conferido: E
Comentário: Python usa `except`, então nenhuma alternativa com `catch` serve. A exceção se chama `ZeroDivisionError`.

### Inédita

Considere o método Java abaixo.

```java
static int teste() {
    try {
        System.out.print("A");
        throw new RuntimeException();
    } catch (RuntimeException e) {
        System.out.print("B");
        return 1;
    } finally {
        System.out.print("C");
    }
}
```

Ao ser chamado, o método

(A) imprime `AB` e retorna 1, sem executar o `finally`.
(B) imprime `AC` e propaga a exceção.
(C) imprime `ACB` e retorna 1.
(D) imprime `ABC` e retorna 1.
(E) não compila, pois `RuntimeException` exige `throws`.
Gabarito: D
Comentário: O `return` fica pendente, o `finally` roda e só então o método retorna. `RuntimeException` é *unchecked*, por isso não exige `throws`.

### Inédita

Em Java, é exemplo de exceção verificada (*checked*), que precisa ser tratada ou declarada,

(A) `NullPointerException`.
(B) `SQLException`.
(C) `ArithmeticException`.
(D) `ArrayIndexOutOfBoundsException`.
(E) `OutOfMemoryError`.
Gabarito: B
Comentário: A, C e D descendem de `RuntimeException`. `OutOfMemoryError` é um `Error`. Falhas de banco e de arquivo (`IOException`) são *checked*.

### Inédita

Um desenvolvedor Java escreveu, para o mesmo `try`, primeiro `catch (Exception e)` e depois `catch (IOException e)`. Esse código

(A) não compila, pois o segundo bloco nunca seria alcançado.
(B) compila, e o segundo bloco trata as falhas de arquivo.
(C) compila, e os dois blocos são executados em sequência.
(D) compila, mas lança exceção ao iniciar.
(E) não compila, pois só é permitido um `catch` por `try`.
Gabarito: A
Comentário: `Exception` captura também `IOException`, e o segundo `catch` ficaria inalcançável. A ordem certa é do mais **específico** para o mais **geral**.
