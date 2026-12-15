---
topico: 6ce277aa03f27ce0
menu: Versionamento de APIs
titulo: Versionamento e governança de APIs
---
## O que focar

1. **As quatro formas de versionar**, reconhecidas pelo exemplo.
2. **O que quebra** a compatibilidade e o que não quebra.
3. **Governança:** regras para todas as APIs da empresa.

## 1. Por que versionar

**O que é:** mudar a API sem derrubar quem já usa. Só a mudança que **quebra** exige versão nova.

| Mudança | Quebra? |
|---|---|
| Acrescentar campo **opcional** na resposta | Em geral, não |
| Criar um endereço novo | Não |
| Remover ou renomear campo | **Sim** |
| Mudar o tipo de um campo | **Sim** |
| Tornar **obrigatório** um parâmetro | **Sim** |

> [!DECORE]
> Acrescentar costuma ser seguro. Tirar, renomear ou exigir **quebra**.

> [!EXEMPLO]
> Trocar `"saldo": 100` por `"saldo": "100,00"` parece detalhe, mas quebra quem faz conta com o valor.

## 2. Formas de versionar

**O que é:** onde a versão aparece na requisição.

| Estratégia | Exemplo | Ponto forte | Ponto fraco |
|---|---|---|---|
| **URI** | `/v1/contas` | Visível e fácil de testar | O endereço do recurso muda |
| **Query param** | `/contas?version=1` | Simples | Fácil de esquecer |
| **Header próprio** | `X-API-Version: 1` | Endereço limpo | Menos visível |
| **Content negotiation** | `Accept: application/vnd.banco.v1+json` | Usa o mecanismo do HTTP | Mais complexo |

> [!DECORE]
> `Accept` com `vnd` (*vendor*) é **negociação de conteúdo**, também chamada de versionamento por *media type*.

> [!PEGADINHA]
> `Accept` diz o que o cliente quer **receber**. `Content-Type` diz o que está sendo **enviado**.

## 3. Aposentar uma versão

**O que é:** encerrar a antiga com aviso e prazo.

1. Publicar a nova e o guia de migração.
2. Marcar a antiga como **obsoleta** (*deprecated*), ainda funcionando.
3. Avisar os consumidores e acompanhar quem ainda usa.
4. Desligar na data combinada e responder `410 Gone`.

> [!DECORE]
> O cabeçalho `Sunset` informa a **data de desligamento**.

> [!PEGADINHA]
> Obsoleta **não** é desligada. Ela continua funcionando até o prazo.

## 4. Governança de APIs

**O que é:** regras e processos para que todas as APIs da organização sejam seguras, padronizadas e fáceis de achar.

- **Padrões:** nomes, erros, paginação e versionamento iguais.
- **Catálogo:** portal onde os times encontram as APIs, para não recriar o que já existe.
- **Ciclo de vida:** projeto, publicação, versões e aposentadoria.
- **Segurança e controle:** quem acessa, limites de uso e auditoria.

O **API Gateway** é a porta de entrada que aplica parte dessas regras: autenticação, limite de requisições (*rate limiting*), roteamento e registro.

> [!PEGADINHA]
> Gateway é **ferramenta**; governança é o **conjunto de regras**. Instalar um gateway não cria governança.

> [!EXEMPLO]
> No Open Finance, os bancos seguem o mesmo padrão de API: é governança entre instituições.

# Questões

### Inédita

Uma API é consumida com a requisição abaixo.

```text
GET /clientes/10
Accept: application/vnd.banco.v2+json
```

A estratégia de versionamento utilizada é

(A) por URI.
(B) por parâmetro de consulta.
(C) por subdomínio.
(D) por negociação de conteúdo.
(E) por *cookie*.
Gabarito: D
Comentário: A versão está no tipo de mídia do cabeçalho **`Accept`**. O endereço não muda entre versões.

### Inédita

Considere as alterações abaixo em uma API já utilizada por terceiros.

I. inclusão de um campo opcional na resposta;
II. renomeação do campo `cpf` para `documento`;
III. criação de um novo *endpoint*;
IV. exigência de um novo parâmetro obrigatório.

Quebram a compatibilidade com os clientes atuais APENAS

(A) I e II.
(B) II e IV.
(C) I e III.
(D) III e IV.
(E) II, III e IV.
Gabarito: B
Comentário: Renomear e exigir quebram quem já usa. Campo opcional a mais e endereço novo não afetam os clientes que ignoram o que não conhecem.

### Inédita

Entre as funções típicas de um *API Gateway*, encontra-se

(A) compilar o código-fonte dos microsserviços.
(B) substituir o banco de dados das aplicações.
(C) definir, sozinho, as regras de negócio da instituição.
(D) desenhar as telas do aplicativo móvel.
(E) centralizar autenticação, limite de requisições e roteamento para os serviços.
Gabarito: E
Comentário: O gateway cuida do que é **comum** a todas as APIs. A regra de negócio continua nos serviços.

### Inédita

Uma instituição marcou a versão 1 de sua API como *deprecated*. Isso significa que ela

(A) continua funcionando, mas seu uso é desaconselhado e ela poderá ser desligada.
(B) foi desligada e responde `404` a todas as chamadas.
(C) é a versão mais recente e recomendada.
(D) só aceita requisições `GET`.
(E) deixou de exigir autenticação.
Gabarito: A
Comentário: É um **aviso prévio**. Depois do prazo, o recurso desligado pode responder `410 Gone`.
