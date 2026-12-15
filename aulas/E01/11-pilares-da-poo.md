---
topico: b7dbb7da4989972e
menu: Pilares da POO
titulo: Os quatro pilares da orientação a objetos
---
## O que focar

1. **Reconhecer o pilar pela descrição.** É o formato clássico: um texto e cinco nomes.
2. **Encapsulamento:** `private` com *getters* e *setters*.
3. **Polimorfismo:** a mesma chamada, comportamentos diferentes.

## 1. Os quatro pilares

**O que é:** as ideias que sustentam a orientação a objetos. Memorize a palavra-chave de cada uma.

| Pilar | Ideia | Palavras que aparecem na questão |
|---|---|---|
| **Abstração** | Ficar só com o que é essencial | "representar", "características relevantes" |
| **Encapsulamento** | Esconder os detalhes internos | "ocultar", "caixa preta", "getters e setters" |
| **Herança** | Reaproveitar de uma classe mais geral | "subclasse", "é um", "reuso" |
| **Polimorfismo** | Mesma chamada, formas diferentes | "muitas formas", "sobrescrita" |

> [!DECORE]
> **A-E-H-P**: abstração, encapsulamento, herança e polimorfismo.

## 2. Encapsulamento

**O que é:** proteger o estado do objeto. O atributo fica `private` e só muda por métodos que conferem as regras.

```java
private double saldo;
public void sacar(double valor) {
    if (valor > saldo) throw new IllegalArgumentException("Saldo insuficiente");
    saldo -= valor;
}
```

> [!EXEMPLO]
> Se `saldo` fosse `public`, qualquer parte do sistema poderia fazer `conta.saldo = -500`.

> [!PEGADINHA]
> Encapsular **não** é só criar *getter* e *setter* para tudo. É controlar **como** o dado muda.

## 3. Herança

**O que é:** a subclasse recebe atributos e métodos da superclasse e acrescenta os seus. Só use quando a frase "X **é um** Y" fizer sentido.

- Java e C#: herança **simples** de classes.
- Python e C++: herança **múltipla**.
- `super` (Java) ou `base` (C#) acessa a classe pai.

**Herança × composição:** "carro **tem um** motor" é composição, ou seja, um atributo.

> [!PEGADINHA]
> Membros `private` existem no objeto filho, mas a subclasse **não os acessa diretamente**.

## 4. Polimorfismo

**O que é:** tratar objetos diferentes pelo tipo comum, e cada um responder do seu jeito.

```java
Conta c = new Poupanca();   // tipo da variável: Conta
c.render();                 // executa o render() de Poupanca
```

Vale o tipo do **objeto** criado, e não o da variável. Isso se chama **ligação dinâmica** (*late binding*).

> [!DECORE]
> A variável define **o que posso chamar**. O objeto define **o que vai executar**.

# Questões

### FCC 2023 | TRT 15ª Região, Analista Judiciário, Tecnologia da Informação, questão 59

Considere os textos a seguir:

1. *Trata-se de uma das principais técnicas que define a programação orientada a objetos. É embasada em um dos princípios que adicionam segurança à aplicação em uma programação orientada a objetos, pelo fato de esconder as propriedades, criando uma espécie de caixa preta. A maior parte das linguagens orientadas a objetos a implementam, baseada em propriedades privadas, ligadas a métodos especiais chamados getters e setters, que irão retornar e setar o valor da propriedade, respectivamente.*
2. *Objetos filhos herdam as características e ações de seus "ancestrais". Entretanto, em alguns casos, é necessário que as ações para um mesmo método sejam diferentes. Em outras palavras, essa técnica consiste na alteração do funcionamento interno de um método herdado de um objeto pai. Como um exemplo, imagine-se um objeto genérico "Processante" (ancestral). Esse objeto possui um método, ou ação, "Obter()". Tem-se dois objetos, "Processante Pessoa" e "Processante Empresa" (filhos de Processante), que irão ser obtidos de formas diferentes.*

Os textos tratam, correta e respectivamente, de princípios e técnicas da orientação a objetos, que são:

(A) persistência e polimorfismo.
(B) visibilidade e persistência.
(C) herança e visibilidade.
(D) instanciação e encapsulamento.
(E) encapsulamento e polimorfismo.
Gabarito: E
Comentário: "Esconder", "caixa preta" e "getters e setters" entregam o **encapsulamento**. No segundo texto, a herança é só o cenário: o foco é o mesmo método funcionar de **formas diferentes**, ou seja, polimorfismo.

### Inédita

Considere o trecho Java abaixo.

```java
class Conta { String tipo() { return "conta"; } }
class Poupanca extends Conta { String tipo() { return "poupança"; } }
// ...
Conta c = new Poupanca();
System.out.println(c.tipo());
```

A saída e o conceito que a explica são, respectivamente,

(A) `conta` e encapsulamento.
(B) `poupança` e polimorfismo.
(C) `conta` e sobrecarga.
(D) `poupança` e encapsulamento.
(E) erro de compilação e herança múltipla.
Gabarito: B
Comentário: O método executado é o do **objeto** (`Poupanca`), mesmo com a variável declarada como `Conta`.

### Inédita

Uma equipe modelou a classe `Cliente` apenas com nome, CPF e renda, ignorando altura e cor dos olhos, por não serem relevantes ao sistema de crédito. O pilar aplicado nessa decisão foi

(A) polimorfismo.
(B) herança.
(C) abstração.
(D) encapsulamento.
(E) sobrecarga.
Gabarito: C
Comentário: Escolher só as características **relevantes** para o contexto é abstração. Encapsulamento seria proteger o acesso a esses dados.

### Inédita

A relação entre `Agencia` e `Endereco`, em que toda agência possui um endereço, deve ser modelada como

(A) composição, com `Endereco` como atributo de `Agencia`.
(B) herança, com `Agencia` estendendo `Endereco`.
(C) herança, com `Endereco` estendendo `Agencia`.
(D) sobrescrita de `Endereco` em `Agencia`.
(E) polimorfismo entre as duas classes.
Gabarito: A
Comentário: "Agência **tem um** endereço" é composição. Herança exigiria que "agência **é um** endereço" fizesse sentido.
