---
topico: 39132d96bbb9e9e0
menu: Princípios SOLID
titulo: Princípios SOLID
---
## O que focar

1. **Ligar a situação ao princípio.** A questão conta um caso e pergunta qual foi violado.
2. **OCP e DIP**, que aparecem junto com padrões de projeto e injeção de dependência.
3. **O nome em inglês** de cada letra.

## 1. Visão geral

**O que é:** cinco princípios para o código aceitar mudanças sem quebrar.

| Letra | Nome | Em uma frase |
|---|---|---|
| **S** | Single Responsibility | Uma classe, um motivo para mudar |
| **O** | Open/Closed | Aberta para extensão, fechada para modificação |
| **L** | Liskov Substitution | O filho pode substituir o pai |
| **I** | Interface Segregation | Interfaces pequenas e específicas |
| **D** | Dependency Inversion | Depender de abstrações |

> [!DECORE]
> Faz coisa demais → **S**. `if` que não para de crescer → **O**. Filho que decepciona → **L**. Método inútil obrigatório → **I**. `new` de classe concreta → **D**.

## 2. S e O

**O que é:** os dois princípios sobre **mudança**.

**S:** a classe `Emprestimo` que calcula juros, grava no banco e envia e-mail tem três motivos para mudar. Separe em três classes.

**O:** em vez de um `if` por tipo, crie um tipo novo.

```java
interface Desconto { double aplicar(double v); }
class DescontoVip implements Desconto { ... }
class DescontoEstudante implements Desconto { ... }
// Um desconto novo é uma classe nova. Nada antigo muda.
```

> [!EXEMPLO]
> Padrões como **Strategy** e **Factory Method** ajudam a cumprir o OCP.

> [!PEGADINHA]
> "Uma responsabilidade" **não** é "um único método". É um único **motivo para mudar**.

## 3. L e I

**O que é:** os dois princípios sobre **contratos**.

**L:** se o código funciona com `Conta`, precisa funcionar com qualquer filha de `Conta`. Se `ContaSalario` herda `depositar()` e lança exceção, ela quebra o contrato.

**I:** melhor `Imprimivel` e `Digitalizavel` do que uma única `Multifuncional`, que obrigaria uma impressora simples a implementar `digitalizar()`.

> [!PEGADINHA]
> Método vazio ou com exceção pode apontar para **L** ou **I**. Se o problema é a **herança** quebrar o esperado, é L. Se é a **interface** exigir demais, é I.

## 4. D e injeção de dependência

**O que é:** a regra de negócio não deve conhecer detalhes, como qual banco é usado. As duas partes dependem de uma **interface**.

```java
class ServicoConta {
    private final Repositorio repo;          // abstração
    ServicoConta(Repositorio repo) {         // recebida de fora
        this.repo = repo;
    }
}
```

> [!DECORE]
> **Inversão** de dependência é o **princípio**. **Injeção** de dependência é a **técnica** de receber o objeto pronto. No Spring, usa-se `@Autowired` ou o construtor.

# Questões

### FCC 2023 | TRT 15ª Região, Analista Judiciário, Tecnologia da Informação, questão 60

Considere o seguinte caso hipotético:

Um Analista de um Tribunal Regional do Trabalho está criando uma aplicação de gerenciamento de logística para distribuição de processos. A primeira versão da sua aplicação pode lidar apenas com a distribuição física feita por meio de pessoas, portanto, a maior parte do código fica dentro da classe `Entregador`. Depois de um tempo, a aplicação se torna bastante utilizada e ele recebe frequentemente várias solicitações de outros departamentos do órgão para incorporar, na aplicação, a logística de distribuição dos processos digitalizados por meio do computador. A adição de uma nova classe (meio) de distribuição ao programa causa um problema porque adicionar uma nova classe ao programa não é tão simples se o restante do código já estiver acoplado às classes existentes. Atualmente, a maior parte do código é acoplada à classe `Entregador`. Adicionar `Computador` à aplicação exigiria alterações em toda a base de código. Além disso, se mais tarde ele decidir adicionar outro meio de distribuição à aplicação, provavelmente precisará fazer todas essas alterações novamente. Como resultado, ele terá um código bastante sujo, repleto de condicionais que alteram o comportamento da aplicação, dependendo da classe de objetos de meio de distribuição.

Uma solução de melhoria para deixar o código mais limpo e manutenível é usar o padrão de projeto

(A) criacional *Bridge*.
(B) comportamental *Composite*.
(C) criacional *Factory Method*.
(D) comportamental *Iterator*.
(E) estrutural *Builder*.
Gabarito: C
Comentário: O texto descreve uma violação do **aberto/fechado**: cada meio novo obriga a mexer em tudo. O *Factory Method* isola a criação dos objetos. As outras erram até a categoria: *Bridge* e *Composite* são estruturais, e *Builder* é criacional.

### FCC 2017 | TRF 5ª Região, Analista Judiciário, Informática/Desenvolvimento, questão 35

Considere a classe abaixo em uma aplicação Java que utiliza o Spring Framework, sem o uso de Injeção de Dependência.

```java
@RestController
public class WelcomeController {
    private WelcomeService service = new WelcomeService();

    @RequestMapping("/welcome")
    public String welcome() {
        return service.retrieveWelcomeMessage();
    }
}
```

O mesmo exemplo é mostrado abaixo com Injeção de Dependência.

```java
__I__
public class WelcomeService {
    // conteúdo da classe
}

@RestController
public class WelcomeController {
    __II__
    private WelcomeService service;

    @RequestMapping("/welcome")
    public String welcome() {
        return service.retrieveWelcomeMessage();
    }
}
```

As lacunas **I** e **II** devem ser preenchidas, correta e respectivamente, por

(A) `@Bean` e `@Autowired`.
(B) `@Entity` e `@PersistenceContext`.
(C) `@Component` e `@Autowired`.
(D) `@Resource` e `@Stateless`.
(E) `@Embedded` e `@EntityManager`.
Gabarito: C
Comentário: `@Component` registra a **classe** no Spring e `@Autowired` pede que ele entregue o objeto. A pegadinha é `@Bean`, que vai em **métodos** de configuração, não em classes.

### Inédita

A classe `RelatorioService` consulta o banco, formata o documento em PDF e o envia por e-mail. Mudanças no layout, no banco ou no servidor de e-mail exigem alterá-la. O princípio SOLID mais diretamente violado é o da

(A) responsabilidade única.
(B) substituição de Liskov.
(C) segregação de interfaces.
(D) inversão de dependência.
(E) composição sobre herança.
Gabarito: A
Comentário: São três **motivos para mudar** em uma classe só. "Composição sobre herança" é uma boa prática, mas não faz parte do SOLID.

### Inédita

Uma interface `OperacoesBancarias` declara `sacar`, `depositar`, `investir` e `emitirCheque`. A classe `ContaDigital`, que não trabalha com cheques, foi obrigada a implementar `emitirCheque` com corpo vazio. A melhor correção segue o princípio

(A) SRP, unindo todas as operações em uma classe.
(B) OCP, adicionando um `if` em `emitirCheque`.
(C) DIP, instanciando `ContaDigital` com `new`.
(D) ISP, dividindo a interface em contratos menores.
(E) LSP, tornando `ContaDigital` uma classe final.
Gabarito: D
Comentário: O problema nasce de uma **interface grande demais**. Separar, por exemplo, `EmissorDeCheque` resolve: cada classe implementa só o que usa.
