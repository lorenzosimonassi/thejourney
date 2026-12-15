---
topico: eb8c25d1da5b917a
menu: JSON
titulo: JSON em integrações
---
## O que focar

1. **Achar o erro de sintaxe** em um JSON.
2. **Os tipos aceitos:** data e `undefined` não existem.
3. **`JSON.parse` × `JSON.stringify`.**

## 1. Sintaxe

**O que é:** um formato de **texto** para trocar dados entre sistemas. Nasceu do JavaScript, mas qualquer linguagem usa.

```json
{
  "nome": "Ana",
  "ativo": true,
  "saldo": 1500.75,
  "telefone": null,
  "contas": [
    { "numero": "001", "tipo": "corrente" }
  ]
}
```

| Regra | Errado | Certo |
|---|---|---|
| Nomes entre aspas **duplas** | `{nome: "Ana"}` | `{"nome": "Ana"}` |
| Textos entre aspas **duplas** | `{"nome": 'Ana'}` | `{"nome": "Ana"}` |
| Sem vírgula no fim | `[1, 2,]` | `[1, 2]` |
| Sem comentários | `// teste` | – |
| Decimal com ponto | `1,5` | `1.5` |

> [!PEGADINHA]
> Um objeto JavaScript aceita aspas simples e nomes sem aspas. O **JSON não**.

## 2. Tipos de dados

**O que é:** só existem **seis** tipos de valor.

| Tipo | Exemplo |
|---|---|
| Texto | `"Ana"` |
| Número | `10`, `1.5`, `-3` |
| Booleano | `true`, `false` |
| Nulo | `null` |
| Objeto | `{ "a": 1 }` |
| Array | `[1, 2]` |

> [!PEGADINHA]
> **Não existe tipo data.** Por convenção, ela vai como texto no padrão ISO 8601: `"2027-02-21"`.

> [!DECORE]
> Chaves `{ }` são **objeto** (pares nome e valor). Colchetes `[ ]` são **array** (lista ordenada).

## 3. Converter

**O que é:** transformar texto em objeto e vice-versa.

| Linguagem | Texto → objeto | Objeto → texto |
|---|---|---|
| JavaScript | `JSON.parse` | `JSON.stringify` |
| Python | `json.loads` | `json.dumps` |
| PHP | `json_decode` | `json_encode` |
| C# | `JsonSerializer.Deserialize` | `JsonSerializer.Serialize` |

Em Java, é comum usar as bibliotecas **Jackson** e **Gson**.

> [!DECORE]
> **Serializar**: objeto → texto. **Desserializar**: texto → objeto.

## 4. JSON em APIs

**O que é:** o formato mais usado em APIs REST. O tipo de mídia é `application/json`.

| | JSON | XML |
|---|---|---|
| Tamanho | Menor | Maior, por causa das tags |
| Tipos próprios | Sim | Não: tudo é texto, sem um esquema |
| Comentários e atributos | Não | **Sim** |
| Validação | **JSON Schema** | XSD, DTD |

> [!EXEMPLO]
> O cabeçalho `Content-Type: application/json` avisa o formato **enviado**. O `Accept: application/json` pede o formato da **resposta**.

> [!PEGADINHA]
> Nunca use `eval()` para ler JSON: ele **executa** o texto como código. Use `JSON.parse`.

# Questões

### Inédita

É um documento JSON válido:

(A) `{nome: "Ana", idade: 30}`
(B) `{'nome': 'Ana', 'idade': 30}`
(C) `{"nome": "Ana", "idade": 30,}`
(D) `{"nome": "Ana", "idade": 30}`
(E) `{"nome" = "Ana"; "idade" = 30}`
Gabarito: D
Comentário: Em A, faltam aspas nos nomes. Em B, as aspas são simples. Em C, sobra uma vírgula. Em E, os separadores estão errados: são `:` e `,`.

### Inédita

Considere o código JavaScript abaixo.

```js
const texto = '{"itens": [{"valor": 10}, {"valor": 25}]}';
const dados = JSON.parse(texto);
console.log(dados.itens[1].valor);
```

A saída será

(A) `10`
(B) `25`
(C) `undefined`
(D) `[object Object]`
(E) erro, pois `JSON.parse` espera um objeto.
Gabarito: B
Comentário: O `parse` transforma o texto em objeto. `itens` é um array, e o índice **1** é o segundo elemento.

### Inédita

NÃO é um tipo de valor previsto no formato JSON

(A) `null`
(B) número
(C) booleano
(D) array
(E) data
Gabarito: E
Comentário: Datas trafegam como **texto**, em geral no padrão ISO 8601. Cabe a quem recebe converter.

### Inédita

Um cliente envia dados em JSON no corpo de uma requisição `POST`. O cabeçalho que informa ao servidor o formato desse corpo é

(A) `Content-Type: application/json`
(B) `Accept: application/json`
(C) `Content-Type: text/javascript`
(D) `Authorization: json`
(E) `Accept-Language: json`
Gabarito: A
Comentário: `Content-Type` descreve o que está sendo **enviado**. O `Accept` (B) diz o que se quer receber de volta.
