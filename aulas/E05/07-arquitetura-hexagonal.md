---
topico: edce1c4d9c4afdf8
menu: Arquitetura hexagonal
titulo: Arquitetura hexagonal (Ports and Adapters)
---
## O que focar

1. **O domínio no centro**, sem depender de nada de fora.
2. **Porta = interface. Adaptador = implementação.**
3. **Entrada × saída** (*driving* × *driven*).

A FCC tem cobrado este assunto em **cenários**: ela descreve um sistema e pergunta o que é porta, o que é adaptador ou o que está errado.

## 1. A ideia

**O que é:** isolar as **regras de negócio** no centro e deixar banco, tela, fila e *framework* **do lado de fora**. Foi proposta por **Alistair Cockburn**, com o nome *Ports and Adapters*.

```text
 ENTRADA                                        SAÍDA

 REST ---+                                +--- PostgreSQL
         |                                |
 Fila ---+--> [porta] DOMÍNIO [porta] <---+--- API do Bacen
         |                                |
 Teste --+                                +--- Banco em memória
```

As setas são as **dependências**: todas apontam para o centro.

> [!DECORE]
> Todas as dependências apontam para **dentro**. O domínio **não conhece** o banco.

> [!PEGADINHA]
> O **hexágono** é só um desenho. O número seis **não** tem significado: pode haver duas portas ou vinte.

## 2. Portas e adaptadores

**O que é:** a **porta** diz **o que** pode ser feito. O **adaptador** diz **como**, com uma tecnologia.

| | **Porta** | **Adaptador** |
|---|---|---|
| É | **Interface** | **Implementação** |
| Fica | Na borda do **centro**; pertence à aplicação | **Fora** |
| Conhece a tecnologia? | **Não** | **Sim** |

| Lado | Porta | Adaptador |
|---|---|---|
| **Entrada** (*driving*, primário) | Caso de uso: `TransferirValor` | *Controller* REST, consumidor de fila, teste |
| **Saída** (*driven*, secundário) | O que o domínio precisa: `ContaRepository` | `ContaRepositoryJpa`, cliente de API |

> [!DECORE]
> **Entrada:** alguém **chama** a aplicação. **Saída:** a aplicação **chama** alguém.

## 3. No código

**O que é:** como a ideia aparece em Java.

```java
// Porta de saída: fica no centro
public interface ContaRepository {
    Conta buscar(String numero);
    void salvar(Conta conta);
}

// Caso de uso: só conhece a interface
public class TransferirValor {
    private final ContaRepository contas;

    public TransferirValor(ContaRepository contas) {
        this.contas = contas;
    }
}

// Adaptador de saída: fica fora
public class ContaRepositoryJpa implements ContaRepository {
    // aqui, sim, há JPA e SQL
}
```

É a **inversão de dependência**, o **D** do SOLID: o banco depende da interface do domínio, e não o contrário.

> [!PEGADINHA]
> A **interface** do repositório fica no **centro**. Só a **implementação** fica fora. Trocar as duas de lugar é a armadilha preferida.

## 4. Ganhos e custos

**O que é:** quando a arquitetura compensa.

| Ganho | Custo |
|---|---|
| **Testar** a regra sem banco nem servidor | Mais classes e interfaces |
| **Trocar** tecnologia sem tocar no domínio | Mais conversões entre objetos |
| **Adiar** decisões, como a do banco | Exagero para um cadastro simples |

> [!EXEMPLO]
> O banco troca o provedor de SMS. Escreve-se um novo adaptador para a porta `Notificador`. Nenhuma regra de negócio muda.

## 5. Hexagonal, Onion e Clean

**O que é:** três nomes para ideias muito próximas.

| Arquitetura | Autor | Marca |
|---|---|---|
| **Hexagonal** | Cockburn | Portas e adaptadores |
| ***Onion*** (cebola) | Jeffrey Palermo | Camadas em anéis |
| ***Clean*** | Robert C. Martin | Entidades, casos de uso, adaptadores de interface, *frameworks* |

> [!DECORE]
> As três têm a mesma regra: **dependência aponta para dentro**. Nas **camadas tradicionais**, o negócio depende da persistência. Aqui, é o contrário.

# Questões

### Inédita

Uma equipe modernizará o controle de empréstimos de um banco e quer que as regras de cálculo fiquem desacopladas do banco de dados, do serviço do *bureau* de crédito e dos canais digitais. Com a arquitetura hexagonal, o módulo de cálculo deve

(A) importar diretamente as classes do *driver* do banco de dados.
(B) herdar do *controller* REST.
(C) conter o código de acesso ao *bureau* de crédito.
(D) depender apenas de interfaces (portas), implementadas por adaptadores externos.
(E) ser duplicado em cada canal digital.
Gabarito: D
Comentário: o centro declara o que precisa por meio de portas. Quem conhece a tecnologia são os adaptadores.

### Inédita

Em um projeto com arquitetura hexagonal, existem a interface `PagamentoRepository` e a classe `PagamentoRepositoryPostgres`, que a implementa. Elas são, respectivamente,

(A) adaptador de saída e porta de saída.
(B) porta de saída e adaptador de saída.
(C) porta de entrada e adaptador de entrada.
(D) adaptador de entrada e porta de saída.
(E) entidade e *value object*.
Gabarito: B
Comentário: a interface é a porta e a implementação é o adaptador. É **saída** porque a aplicação chama o banco.

### Inédita

É exemplo de **adaptador de entrada** (*driving* ou primário) na arquitetura hexagonal:

(A) a implementação de um repositório com JPA.
(B) um cliente HTTP que consulta a API do Banco Central.
(C) uma classe que envia SMS.
(D) uma classe de domínio que calcula juros.
(E) um *controller* REST que recebe a requisição e aciona o caso de uso.
Gabarito: E
Comentário: entrada é quem **aciona** a aplicação. A, B e C são acionadas por ela: saída. A letra D é o próprio centro.

### Inédita

Durante a revisão de um projeto que diz adotar arquitetura hexagonal, encontrou-se, na classe de domínio `Conta`, a execução de comandos SQL. O problema é que

(A) o domínio passou a depender da infraestrutura, quando a dependência deveria apontar para dentro.
(B) comandos SQL só podem ser usados em portas de entrada.
(C) o hexágono deveria ter exatamente seis portas.
(D) a classe `Conta` deveria ser um adaptador de saída.
(E) a arquitetura hexagonal proíbe o uso de bancos relacionais.
Gabarito: A
Comentário: o domínio não pode conhecer detalhes técnicos. O SQL deve ir para um adaptador que implementa uma porta de saída.

### Inédita

Um dos benefícios mais diretos da arquitetura hexagonal é

(A) eliminar a necessidade de interfaces.
(B) reduzir o número total de classes do projeto.
(C) testar as regras de negócio isoladamente, substituindo adaptadores reais por versões em memória.
(D) obrigar o uso de microsserviços.
(E) fazer as regras de negócio dependerem do *framework* escolhido.
Gabarito: C
Comentário: como o domínio só conhece portas, no teste basta ligar um adaptador simples. A quantidade de classes tende a **aumentar** (B).
