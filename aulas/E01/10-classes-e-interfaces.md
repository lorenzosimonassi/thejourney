---
topico: 1ceb985cba48f485
menu: Classes e interfaces
titulo: Classes, interfaces, métodos e atributos
---
## O que focar

1. **Classe abstrata × interface.**
2. **Modificadores de acesso:** quem enxerga o quê.
3. **Construtor e `static`.**

## 1. Classe e objeto

**O que é:** a **classe** é o molde; o **objeto** é o que se cria a partir dela.

- **Atributos:** os dados (`saldo`).
- **Métodos:** o comportamento (`sacar()`).
- **Construtor:** inicializa o objeto. Tem o **mesmo nome da classe** e **não tem tipo de retorno**.
- **`static`:** pertence à classe, não a cada objeto.

```java
public class Conta {
    private double saldo;
    private static int total = 0;      // uma só para todas
    public Conta(double inicial) {     // construtor
        this.saldo = inicial;
        total++;
    }
}
```

> [!PEGADINHA]
> Um método `static` não usa `this` nem acessa diretamente atributos de instância.

> [!DECORE]
> O construtor **pode ser sobrecarregado**, mas não é herdado nem sobrescrito.

## 2. Classe abstrata e interface

**O que é:** duas formas de definir um modelo que outras classes completam. Nenhuma das duas pode ser instanciada.

| | Classe abstrata | Interface |
|---|---|---|
| Relação | "É um" | "É capaz de" |
| Quantas por classe (Java) | **Uma** | **Várias** |
| Construtor | Tem | Não tem |
| Atributos | Quaisquer | Só constantes |
| Métodos com corpo | Sim | Sim, com `default`, `static` ou `private` |

> [!PEGADINHA]
> Desde o Java 8, interface pode ter método com corpo (`default`). Questões antigas dizem que não pode.

> [!EXEMPLO]
> `Conta` é abstrata: toda poupança **é uma** conta. `Tributavel` é interface: contas e seguros podem **ser tributáveis**.

## 3. Modificadores de acesso

**O que é:** definem quem pode ver cada membro. Em Java:

| Modificador | Mesma classe | Mesmo pacote | Subclasse em outro pacote | Todos |
|---|---|---|---|---|
| `private` | Sim | Não | Não | Não |
| *(nenhum)* | Sim | Sim | Não | Não |
| `protected` | Sim | Sim | **Sim** | Não |
| `public` | Sim | Sim | Sim | Sim |

> [!PEGADINHA]
> Em Java, `protected` **também** libera o mesmo pacote. No C#, quem faz papel parecido com o "mesmo projeto" é `internal`.

## 4. Pacotes e namespaces

**O que é:** organizam as classes e evitam conflito de nomes. Duas classes `Cliente` podem existir em pacotes diferentes.

- **Java:** `package br.com.banco;` e `import`.
- **C# e PHP:** `namespace` e `using` (C#) ou `use` (PHP).

> [!DECORE]
> Em Java, o `package` é a **primeira** instrução do arquivo, antes dos `import`.

# Questões

### FCC 2017 | TRF 5ª Região, Analista Judiciário, Informática/Desenvolvimento, questão 33

Na programação orientada a objetos são utilizados classes e métodos. Um método

(A) com determinado nome não pode aparecer mais de uma vez na mesma classe, mesmo que receba parâmetros de tipos diferentes.
(B) em uma superclasse pode ser sobrescrito nas subclasses de uma relação de herança.
(C) em Java pode receber diversos parâmetros e ter diversas operações de retorno consecutivas de tipos diferentes.
(D) deve ter assinatura e corpo quando aparecer em uma interface Java e deve ser público.
(E) construtor em uma classe Java pode ser sobrecarregado, desde que tenha um tipo de retorno diferente de `void`.
Gabarito: B
Comentário: A letra A nega a **sobrecarga**, que existe. A E erra porque construtor não tem tipo de retorno. A D erra porque o comum, na interface, é o método só com assinatura.

### Inédita

Em Java, um atributo declarado sem modificador de acesso na classe `Agencia`, do pacote `br.banco.rede`, pode ser acessado diretamente

(A) por qualquer classe do sistema.
(B) apenas pela própria classe `Agencia`.
(C) por qualquer subclasse, em qualquer pacote.
(D) pelas classes do pacote `br.banco.rede`.
(E) somente por classes do pacote `br.banco` e seus subpacotes.
Gabarito: D
Comentário: Sem modificador, o acesso é **de pacote**. A letra C descreveria `protected`. Subpacotes não contam: para o Java, são pacotes diferentes.

### Inédita

Um sistema possui as classes `Conta`, `Seguro` e `Consorcio`, sem parentesco entre si, mas todas devem oferecer o método `calcularImposto()`. A solução mais adequada em Java é

(A) fazer as três herdarem, ao mesmo tempo, de várias classes concretas.
(B) declarar `calcularImposto()` como `private` nas três.
(C) criar uma interface com o método e implementá-la nas três classes.
(D) criar um construtor chamado `calcularImposto`.
(E) tornar as três classes `final`.
Gabarito: C
Comentário: A interface define um contrato comum para classes **sem parentesco**. Java não permite herdar de várias classes (A).

### Inédita

Sobre classes abstratas em Java, é correto afirmar que elas

(A) não podem ser instanciadas, mas podem ter construtores e métodos concretos.
(B) podem ser instanciadas com `new`, desde que tenham construtor.
(C) só podem conter métodos abstratos.
(D) podem ser estendidas várias ao mesmo tempo pela mesma subclasse.
(E) não podem ter atributos.
Gabarito: A
Comentário: O construtor da classe abstrata é chamado pela subclasse, com `super()`. Ela pode misturar métodos prontos e abstratos.
