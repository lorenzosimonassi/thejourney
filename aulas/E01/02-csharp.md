---
topico: d5492d27a4516861
menu: C# e .NET
titulo: C# e .NET
---
## O que focar

1. **Propriedades** (`get` e `set`): a sintaxe certa já foi cobrada pelo próprio Banestes.
2. **Herança com `:`** e sobrescrita com `virtual` e `override`.
3. **CLR** e a diferença entre tipo por valor e tipo por referência.

## 1. A plataforma .NET

**O que é:** o ambiente em que o C# roda. O código vira uma linguagem intermediária e, na execução, vira código da máquina.

| Sigla | Papel | Parecido no Java |
|---|---|---|
| **CLR** | Executa o código e gerencia a memória | JVM |
| **IL** (ou CIL) | Linguagem intermediária | Bytecode |
| **JIT** | Compila a IL para a máquina durante a execução | JIT |

> [!DECORE]
> C# → **IL** → (JIT, dentro do CLR) → código nativo.

## 2. Classes, propriedades e herança

**O que é:** a orientação a objetos do C#. A **propriedade** protege um atributo com `get` e `set`, mas é usada como se fosse um campo.

```csharp
class Conta {
    private decimal saldo;
    public decimal Saldo {
        get { return saldo; }
        set { saldo = value; }   // "value" é o valor recebido
    }
    public virtual void Render() { }
}
class Poupanca : Conta {
    public override void Render() { }
}
```

> [!PEGADINHA]
> `extends` e `implements` são do **Java**. No C#, herança e interface usam `:`. Para chamar a classe pai, use `base`, e não `super`.

> [!DECORE]
> `virtual` na classe base **permite** sobrescrever. `override` na filha **sobrescreve**. `sealed` impede que herdem.

## 3. Tipos por valor e por referência

**O que é:** a diferença entre copiar o **dado** e copiar o **endereço** dele.

| | Por valor | Por referência |
|---|---|---|
| Exemplos | `int`, `bool`, `double`, `struct`, `enum` | `class`, `string`, arrays, `interface` |
| Na atribuição | Copia o conteúdo | Copia a referência |
| Aceita `null`? | Só com `?`: `int?` | Sim |

> [!EXEMPLO]
> Guardar um `int` em uma variável `object` é **boxing**. Trazer de volta para `int` é **unboxing**.

## 4. LINQ

**O que é:** consultas escritas dentro do C#, sobre listas, bancos ou XML.

```csharp
var ativas = contas.Where(c => c.Saldo > 0)
                   .OrderBy(c => c.Titular)
                   .Select(c => c.Titular);
```

- `Where` filtra, `Select` transforma, `OrderBy` ordena.
- `First()` lança exceção se não achar; `FirstOrDefault()` devolve o valor padrão.

> [!DECORE]
> `Where` do LINQ é o `WHERE` do SQL. `Select` escolhe o que sai, como no SQL.

# Questões

### FCC 2025 | TRT 1ª Região, Analista Judiciário, Tecnologia da Informação, questão 36

O trecho de código C# a seguir mostra uma classe derivada de um sistema de cálculo de rescisão trabalhista. O código recebe o salário base e o tempo de serviço (em meses) do trabalhador para calcular a indenização proporcional.

```csharp
__I__ {
    public static double CalcularRescisao(double salarioBase, int mesesTrabalhados)
    {
        double indenizacao = salarioBase * mesesTrabalhados / 12;
        return __II__;
    }
}
```

Considerando o conceito de herança em C# e que o código será executado em condições ideais, as lacunas **I** e **II** são, correta e respectivamente, preenchidas com

(A) `public class CalculoRescisao : Object` e `indenizacao`
(B) `override class Rescisao : Object` e `this.indenizacao`
(C) `class CalculoRescisaoSalario extends Object` e `indenizacao*salarioBase`
(D) `public class Rescisao : BaseClass` e `this.mesesTrabalhados*indenizacao`
(E) `class BaseRescisao inherit Object` e `indenizacao`
Gabarito: A
Comentário: Herança em C# usa `:`, o que elimina C (`extends`) e E (`inherit`). `override` não se aplica a classe (B). Em método `static` não existe `this` (B e D).

### FGV 2018 | Banestes, Analista em TI, Desenvolvimento de Sistemas, questão 55

Considere o código C# a seguir.

```csharp
using System;
namespace MinhaProva
{
  class Exemplo
  {
    static void Main(string[] args) {
      Pessoa Ex = new Pessoa();
      Ex.Nome = "Joana";
      Console.WriteLine(Ex.Nome);
    }
  }
}
```

A implementação correta da classe referida no código acima é:

(A) `class Exemplo { private string nome; public string Nome { get { return nome; } set { nome = value; } } }`
(B) `class Pessoa { private string nome; public string Nome { get { return nome; } set { nome = value; } } }`
(C) `class Pessoa { private string nome; public string Nome { get return nome; set nome = value; } }`
(D) `class Pessoa { private string nome; public string Nome { get() { return nome; } set(string value) { nome = value; } } }`
(E) `class Pessoa { private string nome; public string Nome { public get string { return nome; } public set string { nome = value; } } }`
Gabarito conferido: B
Comentário: A classe usada é `Pessoa`, o que elimina A. A sintaxe da propriedade é `get { ... } set { ... }`, sem parênteses e sem declarar `value`, que já existe. As alternativas foram resumidas: no original, todas aparecem dentro de `namespace MinhaProva`.

### Inédita

Em C#, para que o método `Calcular` da classe `Emprestimo` possa ser sobrescrito na subclasse `Consignado`, mantendo uma implementação padrão na classe base, ele deve ser declarado

(A) como `sealed` na base e `virtual` na subclasse.
(B) como `static` na base e `override` na subclasse.
(C) como `abstract` na base, com corpo, e `new` na subclasse.
(D) com `@Override` na subclasse, sem marcação na base.
(E) como `virtual` na base e `override` na subclasse.
Gabarito: E
Comentário: `virtual` permite sobrescrever e mantém um corpo padrão. `abstract` não pode ter corpo. `@Override` é do Java, e `sealed` serve para **impedir** nova sobrescrita.

### Inédita

Na plataforma .NET, o componente que gerencia a execução do código, incluindo compilação JIT e coleta de lixo, é

(A) o NuGet.
(B) o CLR.
(C) o LINQ.
(D) o ASP.NET.
(E) o Entity Framework.
Gabarito: B
Comentário: O **CLR** (*Common Language Runtime*) é o equivalente da JVM. NuGet gerencia pacotes, LINQ faz consultas, ASP.NET é para web e Entity Framework é um ORM.
