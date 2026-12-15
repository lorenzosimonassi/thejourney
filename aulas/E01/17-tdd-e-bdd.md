---
topico: 7de5bfd481f2a2df
menu: TDD e BDD
titulo: TDD e BDD
---
## O que focar

1. **Ciclo do TDD na ordem certa:** Red, Green, Refactor.
2. **Given, When, Then** do BDD.
3. **Diferença de foco:** código × comportamento.

## 1. TDD

**O que é:** desenvolvimento guiado por testes. O teste é escrito **antes** do código.

| Passo | Cor | O que acontece |
|---|---|---|
| 1 | **Red** | Escreve um teste que **falha** |
| 2 | **Green** | Escreve o **mínimo** de código para passar |
| 3 | **Refactor** | Melhora o código, com os testes passando |

E o ciclo recomeça, em passos pequenos.

> [!PEGADINHA]
> Na primeira execução, o teste **deve falhar**: o código ainda não existe. Se a alternativa diz que ele passa de primeira, está errada.

> [!DECORE]
> Vermelho, verde, refatora. Refatorar **não muda o comportamento**, só melhora a estrutura.

## 2. BDD

**O que é:** desenvolvimento guiado por comportamento. Os cenários são escritos em linguagem que o **negócio** entende.

```gherkin
Cenário: saque com saldo suficiente
  Dado que a conta tem saldo de R$ 100
  Quando o cliente saca R$ 30
  Então o saldo passa a ser R$ 70
```

| Palavra | Papel |
|---|---|
| **Given** (Dado) | O contexto inicial |
| **When** (Quando) | A ação |
| **Then** (Então) | O resultado esperado |

Essa linguagem se chama **Gherkin**, e ferramentas como **Cucumber** a transformam em testes automatizados.

> [!EXEMPLO]
> O cenário serve de três coisas ao mesmo tempo: requisito, documentação e teste.

## 3. TDD × BDD

**O que é:** os dois escrevem primeiro a expectativa, mas para públicos diferentes.

| | TDD | BDD |
|---|---|---|
| Pergunta | O código funciona? | O sistema faz o que o **negócio** quer? |
| Quem participa | Desenvolvedores | Desenvolvedores, testes e negócio |
| Linguagem | Código | Natural (Gherkin) |
| Ferramentas | JUnit, NUnit, pytest | Cucumber, SpecFlow, Behave |

> [!PEGADINHA]
> O BDD **não substitui** o TDD: nasceu a partir dele, e os dois podem andar juntos. O TDD é uma prática do **XP**.

> [!DECORE]
> TDD **não é** "testar depois". Escrever testes com o sistema pronto é só teste automatizado.

# Questões

### Inédita

No desenvolvimento guiado por testes (TDD), a sequência correta de atividades de um ciclo é

(A) escrever o código, escrever o teste, refatorar.
(B) refatorar, escrever o teste que passa, implementar.
(C) escrever todos os testes do sistema, implementar tudo, implantar.
(D) implementar o mínimo, refatorar, escrever o teste que falha.
(E) escrever um teste que falha, implementar o mínimo para ele passar, refatorar.
Gabarito: E
Comentário: É o ciclo **Red, Green, Refactor**. A letra C erra ao juntar tudo: no TDD, os passos são pequenos e repetidos.

### Inédita

Considere o cenário a seguir, escrito por uma equipe de um banco.

*Dado que o cliente possui limite de R$ 500, quando ele solicita um Pix de R$ 800, então a operação é recusada.*

A técnica e a palavra-chave que define a **ação** do cenário são, respectivamente,

(A) BDD e *When*.
(B) TDD e *Given*.
(C) BDD e *Then*.
(D) TDD e *Refactor*.
(E) DDD e *When*.
Gabarito: A
Comentário: Dado, Quando, Então é o formato do **BDD**. A ação é o *When*: "solicita um Pix". DDD é modelagem guiada pelo domínio, outra coisa.

### Inédita

Sobre a etapa de refatoração no TDD, é correto afirmar que

(A) adiciona novas funcionalidades ao código que já passou nos testes.
(B) elimina os testes que se tornaram desnecessários após a implementação.
(C) melhora a estrutura interna do código sem alterar seu comportamento externo.
(D) ocorre antes da escrita do primeiro teste.
(E) corrige o teste para que ele aceite o resultado obtido.
Gabarito: C
Comentário: Os testes funcionam como rede de segurança: se continuam passando, o comportamento foi preservado. Ajustar o teste ao resultado (E) anularia o sentido dele.

### Inédita

Uma característica que diferencia o BDD do TDD é que, no BDD,

(A) os testes são escritos depois que o sistema entra em produção.
(B) os cenários são descritos em linguagem compreensível também para as áreas de negócio.
(C) não há automação dos testes.
(D) apenas testes de carga são utilizados.
(E) a implementação precede a definição do comportamento esperado.
Gabarito: B
Comentário: O ponto forte do BDD é a **linguagem comum** entre negócio e time técnico. Os cenários podem, sim, ser automatizados, com Cucumber, por exemplo.
