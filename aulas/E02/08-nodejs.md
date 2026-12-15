---
topico: 6f63eeca071b4c48
menu: Node.js
titulo: Node.js
---
## O que focar

1. **Event loop:** uma thread principal que não fica esperando.
2. **Quando o Node é bom e quando não é.**
3. **`package.json`:** dependências, scripts e versões.

## 1. O que é o Node.js

**O que é:** um **ambiente de execução** que roda JavaScript **fora do navegador**, usando o motor V8, do Chrome. Serve para criar servidores, APIs e ferramentas.

> [!PEGADINHA]
> Node.js **não é** linguagem nem framework. A linguagem é JavaScript, e **Express** e **NestJS** é que são frameworks.

> [!EXEMPLO]
> No Node não existem `window` nem `document`, porque não há página. Em troca, há acesso a arquivos (`fs`) e à rede (`http`).

## 2. Event loop e I/O não bloqueante

**O que é:** em vez de abrir uma thread por requisição, o Node atende todas em **uma thread principal**. Enquanto o banco ou o disco responde, ela segue atendendo outras pessoas.

```js
const fs = require("node:fs");
fs.readFile("dados.txt", "utf8", (erro, texto) => {
  console.log("2: terminou a leitura");
});
console.log("1: já segui em frente");
```

| Tipo de trabalho | Node.js |
|---|---|
| Muitas requisições que esperam banco ou rede | **Ótimo** |
| Chat, notificações, tempo real | **Ótimo** |
| Cálculo pesado, como processar vídeo | Ruim: **trava a thread** |

> [!PEGADINHA]
> *Single-threaded* vale para o **seu código JavaScript**. Por baixo, a biblioteca libuv usa outras threads para algumas tarefas, como ler arquivos.

> [!DECORE]
> Cálculo pesado: use *worker threads*, outro processo ou outro serviço.

## 3. npm e package.json

**O que é:** o **npm** instala bibliotecas, e o `package.json` é a identidade do projeto.

| Item | Para quê |
|---|---|
| `dependencies` | Necessárias em **produção** |
| `devDependencies` | Só para **desenvolver**, como testes |
| `scripts` | Comandos: `npm run build` |
| `package-lock.json` | Versões **exatas** instaladas |
| `node_modules` | As bibliotecas baixadas; **não** vai para o Git |

| Comando | Faz |
|---|---|
| `npm init` | Cria o `package.json` |
| `npm install` | Instala as dependências |
| `npm ci` | Instala **exatamente** o que está no lock; ideal no CI |
| `npm install -D vitest` | Adiciona como dependência de desenvolvimento |

> [!DECORE]
> `^1.4.2` aceita novas versões menores. `~1.4.2` só aceita correções.

## 4. Módulos e Express

**O que é:** módulos dividem o código em arquivos. Há dois formatos.

| | CommonJS | ES Modules |
|---|---|---|
| Importar | `require("x")` | `import x from "x"` |
| Exportar | `module.exports` | `export` |

```js
const app = require("express")();
app.get("/contas/:id", (req, res) => {
  res.status(200).json({ id: req.params.id });
});
app.listen(3000);
```

> [!DECORE]
> `req.params` vem do **caminho**, `req.query` vem depois do `?`, e `req.body` vem do **corpo**.

# Questões

### Inédita

O modelo de execução do Node.js caracteriza-se por

(A) criar uma nova thread do sistema para cada requisição recebida.
(B) executar o código JavaScript em uma thread principal, com *event loop* e entrada e saída não bloqueante.
(C) bloquear a thread principal até que cada consulta ao banco termine.
(D) compilar o código para bytecode da JVM.
(E) executar apenas dentro do navegador.
Gabarito: B
Comentário: É o que permite atender muitas conexões com poucos recursos. A letra A descreve servidores tradicionais de uma thread por requisição.

### Inédita

Uma API em Node.js ficou lenta para todos os usuários depois que uma rota passou a executar um cálculo matemático longo, sem acesso a banco ou rede. A causa é que

(A) o npm limita o uso de memória por rota.
(B) o `package-lock.json` está desatualizado.
(C) o V8 não executa operações matemáticas.
(D) o I/O não bloqueante não funciona com HTTP.
(E) o cálculo ocupa a thread principal e impede o *event loop* de atender às demais requisições.
Gabarito: E
Comentário: Trabalho pesado de **CPU** é o ponto fraco do Node. A saída é mover o cálculo para uma *worker thread* ou outro serviço.

### Inédita

Em um pipeline de integração contínua, deseja-se instalar exatamente as versões registradas no `package-lock.json`. O comando mais adequado é

(A) `npm ci`
(B) `npm update`
(C) `npm init`
(D) `npm publish`
(E) `npm install --latest`
Gabarito: A
Comentário: O `npm ci` apaga a pasta `node_modules` e instala conforme o *lock*, falhando se ele não combinar com o `package.json`. O resultado é reproduzível.

### Inédita

Considere o código Node.js abaixo.

```js
const fs = require("node:fs");
console.log("inicio");
fs.readFile("a.txt", "utf8", () => console.log("arquivo"));
console.log("fim");
```

Existindo o arquivo, a ordem de saída é

(A) inicio, arquivo, fim.
(B) arquivo, inicio, fim.
(C) inicio, fim.
(D) inicio, fim, arquivo.
(E) fim, inicio, arquivo.
Gabarito: D
Comentário: A leitura é **assíncrona**: o programa segue e o *callback* roda quando o arquivo fica pronto. Com `readFileSync`, a execução esperaria.
