---
topico: fa824e75a2be0749
menu: Documentos (MongoDB)
titulo: Bancos orientados a documentos (MongoDB)
---
## O que focar

1. **Vocabulário:** coleção, documento, campo.
2. **Embutir × referenciar** documentos.
3. **Comandos básicos:** `find`, `insertOne`, `updateOne`, `$set`.

## 1. O modelo de documentos

**O que é:** cada registro é um documento parecido com JSON, com campos, listas e outros documentos dentro. O MongoDB grava em **BSON**, o JSON em forma binária, com mais tipos, como data.

| Relacional | MongoDB |
|---|---|
| Tabela | **Coleção** |
| Linha | **Documento** |
| Coluna | **Campo** |
| Chave primária | Campo **`_id`** |
| `JOIN` | Documento embutido ou `$lookup` |

```json
{
  "_id": 1,
  "nome": "Ana",
  "telefones": ["27 99999-0001", "27 3333-0002"],
  "endereco": { "cidade": "Vitória", "uf": "ES" }
}
```

> [!DECORE]
> O esquema é **flexível**: dois documentos da mesma coleção podem ter campos diferentes. Se quiser, dá para exigir regras com validação.

## 2. Embutir ou referenciar

**O que é:** a principal decisão de modelagem. Guardar o dado dentro do documento ou apontar para outro.

| | **Embutir** | **Referenciar** |
|---|---|---|
| Como | O endereço dentro do cliente | Só o `_id` do outro documento |
| Bom quando | São lidos **juntos** e são poucos | São muitos ou **compartilhados** |
| Leitura | Uma só consulta | Duas, ou `$lookup` |

> [!PEGADINHA]
> Um documento tem limite de **16 MB**. Lista que cresce sem parar, como os lançamentos de uma conta, não deve ser embutida.

## 3. Comandos

**O que é:** a linguagem de consulta, também escrita em forma de JSON.

| Ação | Comando |
|---|---|
| Incluir | `db.cliente.insertOne({nome: "Ana"})` |
| Buscar | `db.cliente.find({uf: "ES"})` |
| Maior que | `db.conta.find({saldo: {$gt: 1000}})` |
| Alterar | `db.cliente.updateOne({_id: 1}, {$set: {uf: "RJ"}})` |
| Excluir | `db.cliente.deleteOne({_id: 1})` |
| Agrupar | `db.conta.aggregate([{$match: …}, {$group: …}])` |

> [!DECORE]
> `$match` é o `WHERE`, `$group` é o `GROUP BY`, `$gt` é maior e `$lt` é menor.

## 4. Cópias e divisão

**O que é:** como o MongoDB cresce e resiste a falhas.

- ***Replica set*:** um servidor **primário** recebe as gravações e os **secundários** guardam cópias. Se o primário cai, outro é eleito.
- ***Sharding*:** divide a coleção entre máquinas por uma **chave de fragmentação**.

# Questões

### Inédita

Comparando o MongoDB com um banco relacional, os conceitos equivalentes a **tabela** e **linha** são, respectivamente,

(A) documento e campo.
(B) documento e coleção.
(C) banco e coleção.
(D) coleção e documento.
(E) coleção e campo.
Gabarito: D
Comentário: uma coleção reúne documentos, como uma tabela reúne linhas. O campo equivale à coluna.

### Inédita

No MongoDB, o comando que busca na coleção `conta` os documentos com `saldo` **maior que** 5000 é

(A) `db.conta.find({saldo > 5000})`
(B) `db.conta.select({saldo: {$gt: 5000}})`
(C) `db.conta.find({saldo: {$gt: 5000}})`
(D) `db.conta.find({saldo: {$lt: 5000}})`
(E) `db.conta.where({saldo: ">5000"})`
Gabarito: C
Comentário: `find` busca e `$gt` significa maior que (*greater than*). `$lt` é menor que. `select` e `where` não são métodos de coleção.

### Inédita

Cada cliente de um banco tem, em média, 200 mil lançamentos, e a quantidade não para de crescer. No MongoDB, a modelagem mais adequada é

(A) embutir todos os lançamentos em uma lista dentro do cliente.
(B) criar uma coleção nova para cada lançamento.
(C) guardar os lançamentos em um único campo de texto do cliente.
(D) repetir o documento completo do cliente em cada lançamento.
(E) manter os lançamentos em outra coleção, com referência ao cliente.
Gabarito: E
Comentário: lista que cresce sem limite esbarra nos 16 MB por documento. Embutir serve para o que é pouco e lido junto, como o endereço.

### Inédita

Em um *replica set* do MongoDB, o servidor primário ficou fora do ar. O comportamento esperado é que

(A) um dos secundários seja eleito como novo primário.
(B) todas as leituras e gravações parem até o primário voltar.
(C) os dados sejam redistribuídos por *sharding* entre os secundários.
(D) todos os secundários passem a aceitar gravações ao mesmo tempo.
(E) a coleção seja recriada vazia em outro servidor.
Gabarito: A
Comentário: os membros restantes fazem uma eleição e um secundário assume. Só há um primário por vez, e só ele recebe as gravações.
