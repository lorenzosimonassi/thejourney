---
topico: b929b05e3d51228c
menu: Java
titulo: Java
---
## O que focar

1. **Ler código e dizer o que acontece.** É a forma preferida da FCC: laços, recursão e índices de vetor.
2. **Coleções:** diferença entre `List`, `Set` e `Map`.
3. **`==` × `equals`** e a imutabilidade de `String`.

## 1. Como o Java funciona

**O que é:** uma linguagem orientada a objetos e fortemente tipada. O código vira **bytecode**, que a **JVM** executa em qualquer sistema.

| Sigla | O que é |
|---|---|
| **JVM** | A máquina virtual, que executa o bytecode |
| **JRE** | JVM + bibliotecas: o suficiente para **rodar** |
| **JDK** | JRE + compilador (`javac`) e ferramentas: para **desenvolver** |

A memória de objetos sem uso é liberada pelo **garbage collector**.

> [!PEGADINHA]
> Java não tem herança múltipla de **classes**, mas uma classe pode implementar **várias interfaces**.

## 2. Coleções

**O que é:** estruturas prontas para guardar grupos de objetos. A pergunta da prova é qual usar em cada caso.

| Interface | Repete? | Característica | Implementações |
|---|---|---|---|
| `List` | Sim | Mantém a posição | `ArrayList`, `LinkedList` |
| `Set` | **Não** | Sem duplicados | `HashSet`, `TreeSet` (ordenado) |
| `Map` | Chave não | Pares chave e valor | `HashMap`, `TreeMap` |

> [!DECORE]
> `Map` **não** estende `Collection`. E `ArrayList` é rápido para acessar por índice: `get(i)`.

> [!EXEMPLO]
> Guardar CPFs sem repetir: `Set<String>`. Achar o cliente pelo CPF: `Map<String, Cliente>`.

## 3. Strings e comparação

**O que é:** `String` é um objeto **imutável**. Todo método que "altera" o texto devolve uma nova `String`.

```java
String a = new String("FCC");
String b = new String("FCC");
a == b;        // false: compara as referências
a.equals(b);   // true: compara o conteúdo
a.concat("!"); // não muda "a"
```

> [!PEGADINHA]
> Para montar texto em um laço, prefira `StringBuilder`, que é **mutável**.

## 4. Vetores e teste de mesa

**O que é:** seguir o código linha a linha, anotando o valor das variáveis. Com vetores, o erro clássico é passar do limite.

- O primeiro índice é **0** e o último, `length - 1`.
- Passar disso lança `ArrayIndexOutOfBoundsException`, em tempo de **execução**.
- Se o laço compara `vet[j]` com `vet[j + 1]`, `j` precisa parar **uma posição antes**.

> [!DECORE]
> Vetor usa `.length`. `String` usa `.length()`. Coleção usa `.size()`.

# Questões

### FCC 2017 | TRF 5ª Região, Analista Judiciário, Informática/Desenvolvimento, questão 30

Considere a classe Java abaixo.

```java
public class Prova{
  public static void main(String args[]) {
    int[] vet = {19, 5, 42, 3, 21};
    int aux;
    for (int i = 0; i < 5; i++) {
      for (int j = 0; j < 5; j++) {
        if (vet[j] > vet[j + 1]) {
          aux = vet[j];
          vet[j] = vet[j + 1];
          vet[j + 1] = aux;
        }
      }
    }
  }
}
```

Para que a classe execute corretamente o algoritmo de ordenação

(A) Bubble sort a instrução `for (int j=0; j<5; j++)` deve ser trocada por `for (int j=0; j<4; j++)`
(B) Selection sort a instrução `if (vet[j] > vet[j+1])` deve ser modificada para `if (vet[j] >= vet[j+1])`
(C) Insertion sort a instrução `aux = vet[j]` deve ser modificada para `aux = vet[j+1]`
(D) Quicksort a instrução `for (int j=0; j<5; j++)` deve ser trocada por `for (int j=0; j<4; j++)`
(E) Hash sort a instrução `if (vet[j] > vet[j+1])` deve ser modificada para `if (vet[j] >= vet[j+1])`
Gabarito: A
Comentário: Trocar vizinhos fora de ordem é **Bubble sort**. Com `j` chegando a 4, `vet[j + 1]` acessa a posição 5, que não existe. Parando em `j < 4`, o maior índice lido é 4.

### FCC 2023 | TRT 15ª Região, Analista Judiciário, Tecnologia da Informação, questão 30

Um Analista fez um programa Java que permite ao usuário informar o número de anos de serviço de um funcionário e, em seguida, calcula a quantidade total de dias de férias acumuladas com base nas regras estabelecidas: 15 dias de férias para funcionários com até 5 anos de serviço e 15 dias adicionais para cada novo período de até 5 anos.

```java
import java.util.Scanner;

public class Férias {

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        System.out.print("Informe o número de anos de serviço: ");
        int anosServico = scanner.nextInt();
        int diasFerias = calcular(anosServico);
        System.out.println("Dias de férias acumuladas: " + diasFerias);
    }

    public static int calcular(int anosServico) {
        if (anosServico <= 5) {
            return 15;
        } else {

        }
    }
}
```

Para que o programa execute corretamente na forma descrita, no interior do bloco `else` do método `calcular` deve ser colocada a instrução

(A) `return calcular(anosServico - 5);`
(B) `return 15 + calcular(anosServico - 15);`
(C) `return 15 + (anosServico - 5);`
(D) `return 15 + calcular(anosServico - 5);`
(E) `return anosServico + 15;`
Gabarito: D
Comentário: É **recursão**: soma 15 dias e resolve o mesmo problema com 5 anos a menos, até chegar ao caso base (`<= 5`). Com 12 anos: 15 + calcular(7) = 15 + 15 + calcular(2) = 45. A letra A esquece de somar os 15.

### Inédita

Considere o trecho Java abaixo.

```java
String s = "banestes";
s.toUpperCase();
String t = new String("banestes");
System.out.println(s + " " + (s == t) + " " + s.equals(t));
```

A saída será

(A) `BANESTES false true`
(B) `banestes true true`
(C) `banestes false true`
(D) `BANESTES true false`
(E) `banestes false false`
Gabarito: C
Comentário: `toUpperCase()` devolve uma nova `String`, que foi descartada, então `s` não muda. `==` compara referências (objetos diferentes: `false`) e `equals` compara o conteúdo (`true`).

### Inédita

Um sistema bancário precisa armazenar os códigos das agências visitadas por um cliente, sem permitir repetição e mantendo-os em ordem crescente. A implementação mais adequada da API de coleções do Java é

(A) `ArrayList`.
(B) `HashMap`.
(C) `LinkedList`.
(D) `HashSet`.
(E) `TreeSet`.
Gabarito: E
Comentário: "Sem repetição" aponta para `Set`. Dos dois `Set` listados, só o `TreeSet` mantém os elementos **ordenados**; o `HashSet` não garante ordem.
