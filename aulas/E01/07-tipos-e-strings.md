---
topico: 5ce234d047104633
menu: Tipos e strings
titulo: Tipos de dados, variáveis e strings
---
## O que focar

1. **Os 8 tipos primitivos do Java** e o fato de `String` não ser um deles.
2. **Conversão:** texto para número e *cast* entre números.
3. **Métodos de `String`**, principalmente `substring`.

## 1. Tipos primitivos

**O que é:** os tipos mais simples da linguagem, que guardam o próprio valor, e não uma referência.

| Grupo | Tipos em Java | Tamanho |
|---|---|---|
| Inteiros | `byte`, `short`, `int`, `long` | 8, 16, 32 e 64 bits |
| Reais | `float`, `double` | 32 e 64 bits |
| Caractere | `char` | 16 bits |
| Lógico | `boolean` | `true` ou `false` |

> [!PEGADINHA]
> **`String` não é primitivo**: é uma classe. `Integer` e `Double` também são classes, chamadas *wrappers*.

> [!DECORE]
> Literais: `10L` é `long`, `2.5f` é `float`, `2.5` é `double`, `'A'` é `char` e `"A"` é `String`.

## 2. Variáveis e escopo

**O que é:** o **escopo** é a parte do código em que a variável existe.

- **Local:** declarada em um método ou bloco; some quando ele termina.
- **De instância:** pertence a cada objeto.
- **De classe** (`static`): uma só, compartilhada por todos os objetos.
- **Constante:** `final` em Java, `const` em C# e JavaScript.

> [!PEGADINHA]
> Em Java, variável **local** não recebe valor padrão: usar sem inicializar nem compila. Atributo recebe (`0`, `false` ou `null`).

## 3. Conversão entre tipos

**O que é:** transformar um valor de um tipo em outro.

| Conversão | Em Java |
|---|---|
| Menor → maior (`int` → `double`) | Automática |
| Maior → menor (`double` → `int`) | Exige *cast*: `(int) 9.8` dá **9** |
| Texto → número | `Integer.parseInt("10")`, `Double.parseDouble("2.5")` |
| Número → texto | `String.valueOf(10)` |

> [!PEGADINHA]
> O *cast* **não arredonda**: ele corta a parte decimal. E `(double) "2.5"` não existe: de texto para número, use `parse`.

## 4. Manipulação de strings

**O que é:** operações com texto. O primeiro caractere está na posição **0**.

```java
String s = "Banestes";
s.length();          // 8
s.charAt(0);         // 'B'
s.substring(0, 3);   // "Ban"  (o índice 3 não entra)
s.indexOf("es");     // 3
s.replace('e', 'E'); // "BanEstEs"
" a b ".trim();      // "a b"
```

> [!DECORE]
> `substring(início, fim)` devolve **fim − início** caracteres.

> [!EXEMPLO]
> `1 + 2 + "3"` dá `"33"`: soma primeiro e junta depois. `"1" + 2 + 3` dá `"123"`.

# Questões

### FCC 2019 | TJ-MA, Analista Judiciário, Analista de Sistemas – Desenvolvimento, questão 54

Em um site desenvolvido com recursos Java EE, um formulário passa o valor digitado no campo `salário` como parâmetro para uma *servlet*. Para receber o parâmetro `salário` e armazenar em uma variável do tipo `double`, utiliza-se a instrução:

(A) `double sal = Double.parseDouble(request.getParameter("salário"));`
(B) `double sal = (double) request.getParameter("salário");`
(C) `Double sal = double.parseDouble(request.getParameter("salário"));`
(D) `double sal = Convert.toDouble(request.getParameter("salário"));`
(E) `Double sal = request.getSalário("salário").toDouble();`
Gabarito conferido: A
Comentário: `getParameter` devolve `String`, e texto vira número com `Double.parseDouble`. Não existe *cast* de `String` para `double` (B), `double` primitivo não tem métodos (C) e `Convert` é do C# (D).

### Inédita

Em Java, **NÃO** é um tipo primitivo:

(A) `char`
(B) `String`
(C) `boolean`
(D) `long`
(E) `byte`
Gabarito: B
Comentário: `String` é uma classe do pacote `java.lang`. Repare na inicial maiúscula, um bom sinal de que é classe.

### Inédita

Considere o trecho Java abaixo.

```java
String cod = "AG-1234-ES";
System.out.println(cod.substring(3, 7) + cod.length());
```

A saída será

(A) `123410`
(B) `-12310`
(C) `12349`
(D) `1234-10`
(E) `1244`
Gabarito: A
Comentário: Os índices 3 a 6 são `1234` (o 7 não entra). O texto tem 10 caracteres. Somar `String` com `int` **junta** os dois: `1234` + `10`.

### Inédita

Após a execução de `int x = (int) 7.9 + 1;` em Java, o valor de `x` é

(A) 9, pois a soma é feita antes da conversão.
(B) 8.9, pois o resultado mantém a parte decimal.
(C) 7, pois a conversão descarta a soma.
(D) 8, pois o *cast* trunca 7.9 para 7 antes da soma.
(E) indefinido, pois há erro de compilação.
Gabarito: D
Comentário: O *cast* tem precedência sobre a soma e se aplica só ao `7.9`, que vira 7. Depois, 7 + 1 = 8.
