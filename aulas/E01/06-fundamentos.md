---
topico: 8cbc060f09702c7a
menu: Compilação e execução
titulo: Compilação, interpretação e execução
---
## O que focar

1. **Compilada × interpretada × híbrida**, com o exemplo de cada linguagem.
2. **Fases da compilação:** léxica, sintática e semântica.
3. **Tipos de erro:** sintaxe, execução e lógica.

## 1. Compilada, interpretada ou híbrida

**O que é:** três formas de transformar o código que você escreve em algo que o computador executa.

| Tipo | Como funciona | Exemplos |
|---|---|---|
| **Compilada** | Traduz tudo **antes** e gera um executável | C, C++ |
| **Interpretada** | Traduz e executa **durante** a execução | JavaScript, PHP, Python |
| **Híbrida** | Compila para um código intermediário, executado por uma máquina virtual | Java, C# |

> [!PEGADINHA]
> Na compilada, a tradução é demorada, mas a **execução é rápida**. Java não é 100% compilado: ele gera **bytecode**.

> [!DECORE]
> Python também gera bytecode internamente, mas as provas costumam tratá-lo como **interpretado**.

## 2. Fases da compilação

**O que é:** o compilador lê o programa em etapas, cada uma procurando um tipo de problema.

| Análise | O que verifica | Exemplo de erro |
|---|---|---|
| **Léxica** | Separa o texto em *tokens* | Um caractere inválido |
| **Sintática** | A estrutura da frase | Faltou um parêntese |
| **Semântica** | O sentido | Guardar texto em variável `int` |

Depois vêm a geração de código intermediário, a otimização e a geração do código final.

> [!EXEMPLO]
> `int x = "abc";` tem sintaxe certa, mas não faz sentido com os tipos: o erro é **semântico**.

## 3. Estrutura e tipos de erro

**O que é:** todo programa combina três estruturas: **sequência**, **seleção** (`if`) e **repetição** (`for`, `while`).

| Erro | Quando aparece | Exemplo |
|---|---|---|
| **Compilação** | Antes de rodar | Esquecer o `;` em Java |
| **Execução** | Rodando | Divisão inteira por zero |
| **Lógica** | Roda, mas o resultado está errado | Usar `>` no lugar de `>=` |

> [!PEGADINHA]
> O erro de lógica é o mais difícil de achar, porque ninguém avisa: o programa termina normalmente.

## 4. Tipagem

**O que é:** como a linguagem trata os tipos. São duas perguntas separadas.

- **Quando** o tipo é verificado? **Estática**: na compilação (Java, C#, C). **Dinâmica**: na execução (Python, PHP, JavaScript).
- **Mistura** tipos sozinha? **Forte**: pouco ou nada (Python, Java). **Fraca**: converte com facilidade (JavaScript, PHP).

> [!DECORE]
> Estática × dinâmica fala do **momento**. Forte × fraca fala do **rigor**.

# Questões

### FCC 2017 | TRF 5ª Região, Analista Judiciário, Informática/Desenvolvimento, questão 34

As linguagens de programação podem ser consideradas compiladas, interpretadas ou híbridas. Nas linguagens 100% compiladas

(A) a tradução e execução consomem muito tempo, cerca de 10 a 100 vezes mais que nas linguagens interpretadas.
(B) ocorrem os processos de análise léxica, sintática, semântica e assintótica no processo de compilação.
(C) como Java ocorre a tradução do programa fonte para *bytecodes* para facilitar a execução pela máquina virtual.
(D) a tradução do programa fonte em linguagem de máquina é lenta, mas a execução é rápida.
(E) o código é compilado mesmo que tenha erros, porém, não poderá ser executado.
Gabarito: D
Comentário: O custo da tradução é pago uma vez, antes. "Assintótica" (B) não é fase de compilação, e Java (C) é híbrida.

### Inédita

Durante a compilação de um programa, o compilador acusou que uma variável do tipo inteiro recebeu um valor do tipo texto, embora o comando estivesse escrito na forma correta. Esse erro foi detectado na análise

(A) léxica.
(B) sintática.
(C) semântica.
(D) morfológica.
(E) lexicográfica.
Gabarito: C
Comentário: A forma estava correta (sintaxe), mas o **sentido** não: a compatibilidade de tipos é verificada na análise semântica.

### Inédita

Uma rotina calcula a tarifa de clientes com **10 ou mais** transações, mas foi escrita com a condição `transacoes > 10`. Ao ser executada, ela termina normalmente, porém não cobra quem fez exatamente 10. Trata-se de erro

(A) léxico.
(B) de sintaxe.
(C) de ligação.
(D) de execução.
(E) de lógica.
Gabarito: E
Comentário: O programa compila e roda sem falhar; o que está errado é o **resultado**. O certo seria `>=`.

### Inédita

É correto afirmar que, em uma linguagem de tipagem estática,

(A) as variáveis não têm tipo.
(B) os tipos são verificados em tempo de compilação.
(C) toda conversão entre tipos é feita automaticamente.
(D) uma mesma variável pode receber valores de qualquer tipo.
(E) o código é necessariamente interpretado.
Gabarito: B
Comentário: "Estática" se refere ao **momento** da verificação. A letra D descreve tipagem dinâmica, e a C, tipagem fraca.
