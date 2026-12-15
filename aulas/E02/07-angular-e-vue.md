---
topico: 0406fa05b2bd06d8
menu: Angular e Vue.js
titulo: Angular e Vue.js
---
## O que focar

1. **Angular CLI:** `ng new`, `ng serve`, `ng generate`.
2. **As formas de *binding* do Angular**, pelos símbolos.
3. **Diretivas do Vue:** `v-bind`, `v-model`, `v-for`, `v-if`.

## 1. Angular

**O que é:** um **framework** completo do Google, escrito em TypeScript. Já traz rotas, formulários, HTTP e injeção de dependência.

| Peça | Papel |
|---|---|
| **Component** | Um pedaço da tela: classe + HTML + CSS |
| **Module** (`NgModule`) | Agrupa componentes; hoje é opcional |
| **Standalone** | Componente que dispensa módulo |
| **Service** | Regra e dados compartilhados (`@Injectable`) |
| **Directive** | Muda o comportamento de um elemento |
| **Pipe** | Formata na tela: `{{ valor \| currency }}` |

| Comando | Faz |
|---|---|
| `ng new site` | Cria o projeto |
| `ng serve` | Roda localmente, na porta **4200** |
| `ng generate component x` | Cria um componente |
| `ng build` | Gera a versão para publicar |

> [!PEGADINHA]
> **AngularJS** (versão 1, com `ng-model` e `ng-bind`) e **Angular** (2 em diante) são frameworks diferentes.

## 2. Data binding no Angular

**O que é:** a ligação entre a classe e a tela. O símbolo diz a direção.

| Escrita | Direção |
|---|---|
| `{{ nome }}` | Classe → tela (texto) |
| `[disabled]="inativo"` | Classe → tela (propriedade) |
| `(click)="salvar()"` | Tela → classe (evento) |
| `[(ngModel)]="nome"` | **Dois sentidos** |

> [!DECORE]
> Colchetes entram, parênteses saem. Os dois juntos `[( )]` são a "banana na caixa": mão dupla.

## 3. Injeção de dependência e RxJS

**O que é:** o Angular cria os serviços e os **entrega** ao componente. O RxJS trata dados que chegam ao longo do tempo.

```ts
@Injectable({ providedIn: 'root' })
export class ContaService {
  constructor(private http: HttpClient) {}
  listar() { return this.http.get<Conta[]>('/api/contas'); }
}
// no componente
this.contas.listar().subscribe(lista => this.lista = lista);
```

> [!PEGADINHA]
> O `HttpClient` devolve um **Observable**: sem `subscribe`, a requisição **nem é enviada**.

> [!DECORE]
> **Promise:** um valor, uma vez. **Observable:** vários valores ao longo do tempo, e pode ser cancelado.

## 4. Vue.js

**O que é:** um framework **progressivo**: dá para usar em uma parte da página ou no sistema inteiro. Os arquivos `.vue` juntam HTML, JavaScript e CSS.

| Diretiva | Faz | Atalho |
|---|---|---|
| `v-bind:href` | Liga um atributo a um dado | `:href` |
| `v-on:click` | Escuta um evento | `@click` |
| `v-model` | Ligação nos **dois sentidos** em formulários | – |
| `v-for` | Repete o elemento | – |
| `v-if` | Cria ou **remove** do DOM | – |
| `v-show` | Só esconde com CSS | – |

A **reatividade** atualiza a tela quando o dado muda: `ref()` e `reactive()`, e `computed()` para valores derivados.

> [!PEGADINHA]
> `v-if` **tira** o elemento da página. `v-show` mantém e aplica `display: none`.

# Questões

### FCC 2025 | TRT 1ª Região, Analista Judiciário, Tecnologia da Informação, questão 60

No *prompt* de comandos de uma máquina com Windows 11, que possui todos os recursos necessários para o funcionamento ideal do Angular instalados, como Node.js, npm e angular CLI, para criar um projeto Angular chamado `site` utiliza-se o comando:

(A) `ng @angular/site`
(B) `npm new site`
(C) `npm @angular/site`
(D) `ng new site`
(E) `create new projet site`
Gabarito: D
Comentário: O comando do Angular CLI é `ng`, e o de criar projeto é `new`. O `npm` instala pacotes, inclusive o próprio CLI.

### FCC 2025 | TRT 15ª Região, Analista Judiciário, Tecnologia da Informação, questão 39

Uma equipe de desenvolvimento que já utiliza Angular deseja incorporar componentes pré-definidos de interface seguindo as diretrizes do *Material Design*. Para isso, eles precisam importar e utilizar os módulos específicos do Angular Material em seu `app.module.ts`. Para adicionar um botão de texto retangular sem elevação e cantos arredondados que siga o padrão *Material Design*, são utilizados do Angular Material, o atributo

(A) `mat-button` e o módulo `MatButtonModule`, importado de `@angular/material/button`.
(B) `mat-icon-button` e o módulo `ButtonModule`, importado de `@angular/mat/button`.
(C) `material-flat-button` e o módulo `MaterialButtonModule`, importado de `@angular/module/button`.
(D) `mat-default-button` e o módulo `DefaultButtonMaterial`, importado de `@angular/default/button`.
(E) `material-text-button` e o módulo `ButtonMaterialModule`, importado de `@angular/modules/button`.
Gabarito: A
Comentário: No Angular Material, tudo segue o prefixo **mat**: atributo `mat-*`, módulo `Mat*Module` e pacote `@angular/material/*`. Só a letra A respeita os três.

### Inédita

No Angular, a expressão `<input [(ngModel)]="cliente.nome">` estabelece

(A) apenas a exibição do nome, sem refletir a digitação.
(B) apenas a captura do evento de digitação.
(C) uma ligação nos dois sentidos entre o campo e a propriedade.
(D) uma injeção de dependência do objeto `cliente`.
(E) uma rota para a tela de clientes.
Gabarito: C
Comentário: Colchetes levam da classe para a tela, e parênteses trazem de volta. Juntos, formam o *two-way binding*. No Vue, o equivalente é o `v-model`.

### Inédita

Em Vue.js, para repetir um item de lista para cada conta de um array e ligar o atributo `href` ao endereço da conta, usam-se, respectivamente,

(A) `v-if` e `v-model`.
(B) `v-show` e `v-on`.
(C) `v-repeat` e `v-href`.
(D) `*ngFor` e `[href]`.
(E) `v-for` e `v-bind`.
Gabarito: E
Comentário: `v-for="c in contas"` repete, e `v-bind:href` (ou `:href`) liga o atributo. A letra D é a sintaxe do **Angular**.
