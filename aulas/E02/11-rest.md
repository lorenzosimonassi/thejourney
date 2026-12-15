---
topico: ed7588d4bbd31811
menu: APIs REST
titulo: Web services REST
---
## O que focar

1. **Verbos HTTP** e o que cada um faz.
2. **Códigos de status**, com atenção a `401` × `403`.
3. **REST × SOAP** e as restrições do REST.

## 1. O que é REST

**O que é:** um **estilo de arquitetura** para serviços na web. Tudo é um **recurso** com endereço próprio, e os verbos do HTTP dizem o que fazer com ele.

| Restrição | Significa |
|---|---|
| Cliente-servidor | Tela e dados separados |
| **Sem estado** (*stateless*) | Cada requisição leva **tudo** o que é preciso |
| Cache | A resposta diz se pode ser guardada |
| Interface uniforme | Mesmas regras para todos os recursos |
| Sistema em camadas | Pode haver intermediários |
| Código sob demanda | A única **opcional** |

> [!PEGADINHA]
> REST **não é protocolo** nem obriga a usar JSON: pode devolver XML, HTML ou outro formato.

> [!DECORE]
> *Stateless*: o servidor não guarda a sessão de quem chamou.

## 2. Verbos e endereços

**O que é:** o endereço usa **substantivo**, em geral no plural. A ação fica no verbo.

| Ação | Requisição |
|---|---|
| Listar | `GET /contas` |
| Ver uma | `GET /contas/7` |
| Criar | `POST /contas` |
| Substituir inteira | `PUT /contas/7` |
| Alterar parte | `PATCH /contas/7` |
| Remover | `DELETE /contas/7` |

> [!PEGADINHA]
> `GET /excluirConta?id=7` foge do REST: tem verbo no endereço e usa `GET` para alterar dados.

## 3. Códigos de status

**O que é:** o resultado da requisição em um número.

| Código | Quando |
|---|---|
| `200` | Deu certo |
| `201` | Criou; o endereço vai no cabeçalho `Location` |
| `204` | Deu certo, sem corpo |
| `400` | Pedido malformado |
| `401` | Falta **autenticar** |
| `403` | Autenticado, mas **sem permissão** |
| `404` | Não existe |
| `405` | O recurso não aceita esse verbo |
| `409` | Conflito com o estado atual |
| `500` | Falha no servidor |

> [!DECORE]
> **4xx**: erro de quem pediu. **5xx**: erro do servidor.

## 4. REST × SOAP

**O que é:** SOAP é um **protocolo** mais antigo e formal, ainda comum em bancos e no governo.

| | REST | SOAP |
|---|---|---|
| É um | Estilo | Protocolo |
| Formato | JSON, XML e outros | Só **XML** |
| Contrato | OpenAPI (opcional) | **WSDL** |
| Segurança | HTTPS, OAuth 2.0 | WS-Security |

Em Java, o REST usa **JAX-RS** (`@GET`, `@Path`, `@Produces`), e o SOAP usa **JAX-WS**.

> [!DECORE]
> Viu **WSDL**, **JAX-WS** ou **Envelope**? É SOAP.

# Questões

### FCC 2017 | TRF 5ª Região, Analista Judiciário, Informática/Desenvolvimento, questão 23

Se um serviço web baseado na arquitetura REST (RESTful) está localizado em `http://www.trf5.jus.br/employee`, quando o cliente fizer uma requisição a este serviço deverá

(A) usar a *Web Services Description Language* para descrever as regras de comunicação com o serviço.
(B) usar JAX-WS para sincronizar a comunicação com o serviço.
(C) estabelecer e manter essa conexão com o servidor até o final da troca de mensagens SOAP.
(D) usar um dos métodos HTTP como POST, GET, PUT ou DELETE.
(E) enviar um sinal *beacon* solicitando ao servidor uma porta para conexão.
Gabarito: D
Comentário: WSDL (A), JAX-WS (B) e mensagens SOAP (C) são do outro mundo. REST se apoia nos **métodos do HTTP**.

### FCC 2017 | DPE-RS, Analista, Desenvolvimento de Sistemas, questão 59

Um Analista está desenvolvendo um serviço web RESTful em Java, usando JAX-RS 2.0 implementado com Jersey. Considere que nessa aplicação há uma classe de serviço REST em condições ideais, com o método abaixo.

```java
public String mensagem() {
  return "<html> " + "<title>" + "Mensagem" + "</title>"
  + "<body><h1>" + "Operação realizada" + "</body></h1>" + "</html> ";
}
```

Para indicar que o método `mensagem` responderá a uma solicitação HTTP GET e informar o tipo MIME que será entregue pelo método, devem ser utilizadas, imediatamente antes da declaração do método, as anotações

(A) `@GET_METHOD` e `@MediaType("text/html")`
(B) `@GET` e `@Produces(MediaType.TEXT_HTML)`
(C) `@HTTP_METHOD("GET")` e `@Response(MediaType.TEXT_HTML)`
(D) `@METHOD(value="GET")` e `@MediaType(value="text/html")`
(E) `@METHOD(Type.GET)` e `@Result(Type.TEXT_HTML)`
Gabarito: B
Comentário: No JAX-RS, há uma anotação por verbo (`@GET`, `@POST`). `@Produces` diz o que o método **devolve**, e `@Consumes`, o que ele **recebe**.

### FGV 2018 | Banestes, Analista em TI, Desenvolvimento de Sistemas, questão 42

No contexto dos métodos disponíveis pelo protocolo HTTP, a lista que contém apenas métodos válidos é:

(A) GET, POST, PUT;
(B) GET, PUT, SEND;
(C) POST, READ, WRITE;
(D) PUT, SET, WRITE;
(E) SEND, INPUT, OUTPUT.
Gabarito conferido: A
Comentário: SEND, READ, WRITE, SET, INPUT e OUTPUT não existem no HTTP. Além dos três da letra A, há DELETE, PATCH, HEAD e OPTIONS, entre outros.

### Inédita

Um cliente autenticado em uma API tenta consultar o extrato de uma conta que pertence a outra pessoa. O código de status mais adequado é

(A) `401 Unauthorized`
(B) `201 Created`
(C) `403 Forbidden`
(D) `500 Internal Server Error`
(E) `204 No Content`
Gabarito: C
Comentário: A API **sabe quem é**, mas a pessoa não tem permissão: `403`. O `401` seria para quem não se identificou. Algumas APIs usam `404` para não revelar que o recurso existe.

### Inédita

Para remover o cliente de código 15 seguindo os princípios REST, a requisição adequada é

(A) `GET /removerCliente?id=15`
(B) `POST /clientes/15/remover`
(C) `DELETE /clientes?acao=remover&id=15`
(D) `PUT /clientes/excluir/15`
(E) `DELETE /clientes/15`
Gabarito: E
Comentário: O recurso é identificado pelo **caminho**, com substantivo, e a ação está no **verbo**. As demais colocam a ação no endereço.
