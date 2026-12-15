---
topico: 4baef113b815129b
menu: OpenAPI e Swagger
titulo: OpenAPI e Swagger
---
## O que focar

1. **OpenAPI × Swagger:** especificação × ferramentas.
2. **O que fica em cada bloco:** `info`, `servers`, `paths`, `components`.
3. **Reaproveitar com `$ref`.**

## 1. OpenAPI e Swagger

**O que é:** a **OpenAPI** é a especificação, um formato padrão para descrever APIs HTTP. O **Swagger** é o conjunto de ferramentas que trabalha com ela.

| Ferramenta | Faz |
|---|---|
| **Swagger UI** | Página para ler e **testar** a API |
| **Swagger Editor** | Escrever o contrato |
| **Swagger Codegen** | **Gerar código** de cliente e servidor |

> [!PEGADINHA]
> A especificação se chamava Swagger até a versão **2.0**. Da **3.0** em diante, é OpenAPI.

> [!DECORE]
> O contrato pode ser escrito em **YAML ou JSON**, e vale o mesmo.

## 2. A estrutura do documento

**O que é:** um arquivo com blocos fixos. Saber o papel de cada um responde a maioria das questões.

```yaml
openapi: 3.0.3
info:
  title: API de Contas
  version: 1.2.0
servers:
  - url: https://api.banco.com/v1
paths:
  /contas/{id}:
    get:
      summary: Consulta uma conta
      parameters:
        - name: id
          in: path
          required: true
          schema: { type: integer }
      responses:
        '200':
          description: Conta encontrada
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Conta'
components:
  schemas:
    Conta:
      type: object
      properties:
        id: { type: integer }
        saldo: { type: number }
```

| Bloco | Contém |
|---|---|
| `info` | Título, descrição e versão **da API** |
| `servers` | Endereços base |
| `paths` | Endereços, verbos, parâmetros e respostas |
| `components` | Partes **reutilizáveis** |

> [!PEGADINHA]
> `openapi: 3.0.3` é a versão da **especificação**. `info.version` é a versão da **sua API**.

## 3. Parâmetros e reuso

**O que é:** onde cada dado da requisição é declarado.

| `in` | Onde está |
|---|---|
| `path` | No caminho: `/contas/{id}`; sempre `required: true` |
| `query` | Depois do `?` |
| `header` | No cabeçalho |
| `cookie` | No cookie |

O corpo vai em **`requestBody`**, separado dos parâmetros.

> [!DECORE]
> `$ref: '#/components/schemas/Conta'` aponta para um modelo já definido, sem repetir.

## 4. Segurança e abordagens

**O que é:** em `components/securitySchemes`, o contrato declara como a API é protegida. O bloco `security` diz **onde** aplicar.

Tipos: `apiKey`, `http` (como *bearer* com JWT), `oauth2` e `openIdConnect`.

| Abordagem | Ordem |
|---|---|
| ***Design-first*** | Contrato primeiro, código depois |
| ***Code-first*** | Código primeiro; o contrato é gerado a partir dele |

> [!EXEMPLO]
> Com o contrato pronto, o front-end já trabalha com um servidor simulado (*mock*), enquanto o back-end é construído.

> [!PEGADINHA]
> Declarar em `securitySchemes` só **define** o esquema. Sem `security`, ele não é exigido em nenhuma operação.

# Questões

### FCC 2025 | TRT 15ª Região, Analista Judiciário, Tecnologia da Informação, questão 53

Um Analista de TI está desenvolvendo uma API com Spring Boot e deseja integrar Swagger para facilitar a documentação e testes dessa API. Para integrar no Swagger com um projeto Spring Boot a abordagem mais adequada é

(A) adicionar as dependências do Swagger manualmente no classpath do projeto.
(B) adicionar as dependências do Swagger no arquivo `pom.xml` ou `build.gradle` do projeto Spring Boot.
(C) criar um arquivo separado para todas as configurações do Swagger sem importar as dependências no projeto.
(D) utilizar um *plugin* externo para o IDE que automaticamente gera a documentação do Swagger sem configuração adicional.
(E) configurar o servidor de aplicação para disponibilizar a documentação do Swagger sem modificar o código do projeto.
Gabarito: B
Comentário: No Java, dependência se declara no **Maven** (`pom.xml`) ou no **Gradle** (`build.gradle`). É um exemplo de *code-first*: a documentação sai do código.

### Inédita

Em um documento OpenAPI 3.0, os endereços disponíveis, com seus verbos, parâmetros e respostas, são descritos no bloco

(A) `info`
(B) `servers`
(C) `paths`
(D) `tags`
(E) `components`
Gabarito: C
Comentário: `paths` lista as operações. `components` guarda os modelos reaproveitados por elas, e `servers`, só o endereço base.

### Inédita

Em um contrato OpenAPI, o modelo `Cliente` é usado em várias respostas. Para defini-lo uma única vez e reutilizá-lo, deve-se

(A) declará-lo em `components/schemas` e referenciá-lo com `$ref`.
(B) copiá-lo em cada resposta, pois não há reuso.
(C) declará-lo em `info` e citá-lo em `servers`.
(D) criar um arquivo WSDL com o modelo.
(E) declará-lo em `securitySchemes`.
Gabarito: A
Comentário: O caminho fica `$ref: '#/components/schemas/Cliente'`. WSDL é o contrato do **SOAP**.

### Inédita

Uma equipe definiu e aprovou o documento OpenAPI antes de escrever qualquer código, e a partir dele gerou o servidor simulado usado pelo front-end. Essa abordagem é conhecida como

(A) *code-first*.
(B) *database-first*.
(C) *mobile-first*.
(D) *test-first*.
(E) *design-first*.
Gabarito: E
Comentário: O **contrato** vem primeiro, e os times trabalham em paralelo. No *code-first*, ele seria gerado a partir do código.
