---
topico: 671ed1c8e85e93de
menu: API Gateway e BFF
titulo: API Gateway e Backend for Frontend
---
## O que focar

1. **As funções do gateway:** ponto único de entrada, roteamento, autenticação e limite.
2. **O que ele não faz:** regra de negócio.
3. **Gateway × BFF.**

## 1. API Gateway

**O que é:** a **porta de entrada única** dos microsserviços. O cliente fala com um endereço só, e ele encaminha ao serviço certo.

```text
App ------+
          |
Site -----+--> API Gateway --> Contas
          |                --> Pix
Parceiro -+                --> Cartões
```

| Função | O que faz |
|---|---|
| **Roteamento** | `/pix` vai para o serviço do Pix |
| **Autenticação** | Confere o token antes de encaminhar |
| ***Rate limiting*** | Limita as requisições por cliente |
| **Agregação** | Junta respostas de vários serviços em uma |
| **Conversão** | De REST para gRPC, por exemplo |
| **TLS, *cache*, logs** | Tarefas comuns em um só lugar |

> [!DECORE]
> Com o *gateway*, o *frontend* faz **menos** chamadas e **não** precisa saber onde cada serviço está.

> [!PEGADINHA]
> **Regra de negócio não** fica no *gateway*. Se ele calcula juros, virou um novo monólito.

## 2. Vantagens e riscos

**O que é:** o que se ganha e o que se deve cuidar.

| Vantagem | Risco |
|---|---|
| Cliente mais simples | **Ponto único de falha**, se houver só uma instância |
| Segurança centralizada | Mais um salto na rede |
| Serviços internos **escondidos** | Pode virar **gargalo** |

> [!PEGADINHA]
> Ter *gateway* não dispensa a autorização **dentro** do serviço. Confiar cegamente em tudo que vem da rede interna é falha de segurança.

## 3. BFF

**O que é:** *Backend for Frontend*: um *backend* de entrada **para cada tipo de cliente**.

```text
App     --> BFF do app     --+
                             +--> Contas, Pix, Cartões
Site    --> BFF do site    --+
```

| | **API Gateway** | **BFF** |
|---|---|---|
| Quantos | Em geral, **um** para todos | **Um por canal** |
| Foco | Funções **comuns** | Necessidade **daquela tela** |
| Quem cuida | Equipe de plataforma | Equipe do *frontend* |

> [!EXEMPLO]
> O app precisa de saldo e das 3 últimas compras. O site mostra gráficos e 90 dias de extrato. Cada BFF entrega só o que a sua tela usa.

> [!DECORE]
> ***Gateway* é a portaria do prédio. BFF é o atendente de cada público.** Os dois podem ser usados juntos.

## 4. Segurança na borda

**O que é:** o que costuma ser pedido com o nome de **servidor de borda** (*edge server*).

| Sigla | Papel |
|---|---|
| **OAuth 2.0** | Protocolo de **autorização**: quem pode acessar o quê |
| **OpenID Connect** | Acrescenta a **identidade** (login) sobre o OAuth |
| **JWT** (RFC 7519) | **Formato** de token em JSON, assinado |

> [!PEGADINHA]
> JWT é **formato**. OAuth 2.0 é **protocolo**. E o conteúdo do JWT é **assinado, não secreto**: qualquer um consegue ler.

## 5. Ferramentas

**O que é:** nomes que aparecem nas alternativas.

| Ferramenta | Observação |
|---|---|
| **Zuul** | Da Netflix; anotação `@EnableZuulProxy`. Cai em provas, mas saiu do Spring Cloud |
| **Spring Cloud Gateway** | O **substituto** do Zuul |
| **Kong, NGINX, Apigee** | *Gateways* independentes de linguagem |

> [!DECORE]
> **Zuul** = *gateway*. **Eureka** = descoberta. **Hystrix** = *circuit breaker*. Os três vieram da **Netflix**.

# Questões

### FCC 2025 | TRT 6ª Região, Analista Judiciário, Tecnologia da Informação, questão 39

Ao usar o *Gateway* API com o *Service Discovery* no contexto da PDPJ-Br, a principal consequência para o *frontend* em uma aplicação baseada em microsserviços é que o

(A) *Gateway* API diminui a necessidade de autenticação, uma vez que o *Service Discovery* é integrado ao SSO.
(B) *frontend* deve configurar manualmente os IPs e portas dos serviços disponíveis na plataforma.
(C) *frontend* se torna o responsável pela chamada direta de cada microsserviço individualmente.
(D) *Gateway* API reduz o número de chamadas externas que o *frontend* precisa fazer, tornando a comunicação mais eficiente.
(E) *frontend* deve gerenciar manualmente as atualizações de *endpoint* de cada serviço individual registrado.
Gabarito: D
Comentário: ponto único e agregação reduzem as chamadas. B, C e E descrevem justamente o que o *gateway* evita.

### FCC 2022 | TRT 14ª Região, Analista Judiciário, Tecnologia da Informação, questão 26

Após os microsserviços estarem rodando de forma correta, as APIs que expõem o serviço devem ser bem gerenciadas. Para que o controle de acesso dos consumidores esteja sob controle, pode-se utilizar padrões de mercado como *JSON Web Tokens* ou

(A) Rancher.
(B) *Spring Authy*.
(C) OAuth2.
(D) *Webhooks*.
(E) RabbitMQ.
Gabarito: C
Comentário: controle de acesso a APIs: OAuth2. Rancher gerencia contêineres, e RabbitMQ, mensagens.

### FCC 2022 | TRT 4ª Região, Analista Judiciário, Tecnologia da Informação, questão 37

Um Técnico está participando da implantação de um sistema de microsserviços e utilizou um Servidor de Borda para proteger os microsserviços expostos contra solicitações de clientes mal-intencionados. Para proteger os serviços expostos e garantir que os clientes sejam confiáveis utilizou protocolos padrão e práticas recomendadas, incluindo um padrão aberto (RFC 7519) que consiste no uso de objetos JSON como uma maneira de transmitir informações com segurança entre as partes. Este padrão é conhecido como JSON

(A) API *Key* (JAK).
(B) *Trustworthy Protocol* (JTP).
(C) OAuth (JOA).
(D) *Web Token* (JWT).
(E) *Security Protocol* (JSP).
Gabarito conferido: D
Comentário: RFC 7519 é o JWT. "Servidor de borda" é outro nome para o *gateway*.

### FCC 2022 | TRT 23ª Região, Analista Judiciário, Tecnologia da Informação, questão 38

Para fazer um aplicativo criado com Spring Boot, em condições ideais, funcionar como um servidor Zuul Proxy deve-se anotar a classe principal com

(A) `@EnableZuulProxy`
(B) `@ZuulServerApplication`
(C) `@EnabledZuulEdgeServer`
(D) `@ZuulEdgeServerOn`
(E) `@ZuulProxyApplication`
Gabarito: A
Comentário: no Spring, anotações que ligam um recurso seguem o modelo `@Enable...`, sem "d". Em projetos novos, usa-se o Spring Cloud Gateway.

### Inédita

Os aplicativos móvel e web de um banco precisam de dados em formatos e quantidades diferentes. As equipes decidiram criar um componente de entrada específico para cada canal, mantido pela própria equipe do *frontend*. O padrão adotado é

(A) *Service Discovery*.
(B) *Backend for Frontend*.
(C) *Circuit Breaker*.
(D) *Event Sourcing*.
(E) *Strangler Fig*.
Gabarito: B
Comentário: um *backend* de entrada por canal é o BFF. O *gateway* único trataria das funções comuns a todos.

### Inédita

Durante uma revisão, verificou-se que o API *Gateway* roteia requisições, valida *tokens*, limita acessos e calcula a tarifa de cada transferência. Deve ser retirada do *gateway* a função de

(A) rotear requisições.
(B) validar *tokens*.
(C) limitar acessos.
(D) registrar logs.
(E) calcular a tarifa.
Gabarito: E
Comentário: tarifa é regra de negócio e pertence ao serviço responsável. As outras são funções típicas do *gateway*.
