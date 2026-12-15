---
topico: 6df4b2b089d2e3e2
menu: TypeScript
titulo: TypeScript
---
## O que focar

1. **`enum`:** a sintaxe para declarar e usar já caiu na FCC.
2. **`interface` × `type`.**
3. **O que acontece com os tipos** depois da transpilação.

## 1. O que o TypeScript acrescenta

**O que é:** JavaScript com **tipagem estática**. O código é verificado e **transpilado** para JavaScript, que é o que o navegador executa.

```ts
let saldo: number = 100;
function taxa(valor: number, vip?: boolean): number {
  return vip ? 0 : valor * 0.02;
}
```

- Todo código JavaScript válido é, em geral, TypeScript válido: ele é um **superconjunto**.
- `tsc` é o compilador, e `tsconfig.json` guarda a configuração.

> [!PEGADINHA]
> Os tipos **somem** depois da transpilação. Eles não validam dados que chegam de uma API durante a execução.

> [!DECORE]
> Na declaração, o tipo vem **depois** do nome, com dois-pontos: `nome: string`.

## 2. Tipos especiais

**O que é:** tipos que não existem no JavaScript e costumam virar alternativa.

| Tipo | Significado |
|---|---|
| `any` | Desliga a verificação |
| `unknown` | Pode ser qualquer coisa, mas **exige conferir** antes de usar |
| `void` | A função não devolve nada útil |
| `never` | Nunca termina normalmente, como quando sempre lança erro |
| `string \| number` | União: um **ou** outro |
| `[string, number]` | Tupla: tamanho e ordem definidos |

> [!DECORE]
> `unknown` é o `any` com cinto de segurança.

## 3. interface e type

**O que é:** duas formas de dar nome a um formato de dado.

```ts
interface Conta { numero: string; saldo?: number; readonly id: number }
interface Poupanca extends Conta { rendimento: number }
type Situacao = "ativa" | "bloqueada";
```

| | `interface` | `type` |
|---|---|---|
| Descreve objetos | Sim | Sim |
| Uniões e tuplas | Não | **Sim** |
| Declarar duas vezes | **Junta** as duas | Erro |
| Estender | `extends` | `&` |

> [!DECORE]
> `?` deixa a propriedade opcional. `readonly` impede reatribuir.

## 4. enum e generics

**O que é:** o **enum** é uma lista fechada de valores com nome. O **generic** deixa o tipo como parâmetro, para o mesmo código servir a vários tipos.

```ts
enum Situacao { Ativa, Bloqueada, Encerrada }   // 0, 1, 2
const s: Situacao = Situacao.Bloqueada;

function primeiro<T>(lista: T[]): T { return lista[0]; }
primeiro<string>(["a", "b"]);
```

> [!PEGADINHA]
> Sem valor definido, o enum começa em **0**. Com `Ativa = 1`, os próximos são 2 e 3.

> [!EXEMPLO]
> `Promise<Conta>` e `Array<string>` são *generics* que você já usa.

# Questões

### FCC 2023 | TRT 15ª Região, Analista Judiciário, Tecnologia da Informação, questão 33

Em uma aplicação que utiliza TypeScript um Analista deseja limitar os tipos de processos legais à `Criminal`, `Civel` e `Trabalhista`. Para isso, criou valores enumerados utilizando o bloco de código abaixo.

```ts
enum TipoProcesso {
    Criminal = "Criminal",
    Civel = "Civel",
    Trabalhista = "Trabalhista",
}
```

Para que a constante `tipo` armazene o valor "Trabalhista" da enumeração `TipoProcesso`, deve-se utilizar o comando

(A) `const tipo = TipoProcesso("Trabalhista");`
(B) `const tipo: TipoProcesso = TipoProcesso.Trabalhista;`
(C) `const tipo:= TipoProcesso.Trabalhista;`
(D) `const tipo= TipoProcesso[Trabalhista];`
(E) `const tipo: TipoProcesso = TipoProcesso(Trabalhista);`
Gabarito: B
Comentário: Declaração com tipo é `nome: Tipo = valor`, e o item do enum se acessa com **ponto**. O enum não é uma função (A e E), e em D faltam as aspas em `Trabalhista`.

### Inédita

Sobre a transpilação de TypeScript, é correto afirmar que

(A) os tipos são mantidos no JavaScript gerado e validados pelo navegador.
(B) o navegador executa diretamente os arquivos `.ts`, sem etapa anterior.
(C) o código gerado é bytecode para uma máquina virtual própria.
(D) as anotações de tipo são removidas, restando código JavaScript.
(E) ela só é possível em projetos Angular.
Gabarito: D
Comentário: A verificação acontece **antes** de executar. Por isso, um dado de API com formato errado não é barrado pelos tipos.

### Inédita

Considere o código TypeScript abaixo.

```ts
enum Prioridade { Baixa = 1, Media, Alta }
console.log(Prioridade.Alta);
```

A saída será

(A) `Alta`
(B) `2`
(C) `3`
(D) `0`
(E) `undefined`
Gabarito: C
Comentário: A numeração continua a partir do valor definido: 1, 2 e **3**. Sem o `= 1`, o resultado seria 2.

### Inédita

Para declarar que uma variável só pode receber os textos `"pix"` ou `"ted"`, a construção adequada em TypeScript é

(A) `type Meio = "pix" | "ted";`
(B) `interface Meio = "pix" | "ted";`
(C) `type Meio = ["pix", "ted"];`
(D) `let Meio: any = "pix" || "ted";`
(E) `const Meio<T> = "pix" & "ted";`
Gabarito: A
Comentário: É uma **união** de valores literais, que só `type` aceita. A letra C descreve uma tupla com os dois valores, nessa ordem.
