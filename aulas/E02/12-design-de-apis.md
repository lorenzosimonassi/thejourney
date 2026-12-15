---
topico: 7abb7a06c37a43b9
menu: Design de APIs
titulo: Idempotência, paginação e segurança de APIs
---
## O que focar

1. **Quais verbos são idempotentes.**
2. **OAuth 2.0 × OpenID Connect × JWT**, um tema recente na FCC.
3. **Paginação por offset × por cursor.**

## 1. Idempotência

**O que é:** repetir a mesma requisição deixa o servidor no **mesmo estado** que fazê-la uma vez. É o que permite tentar de novo depois de uma falha de rede.

| Verbo | Seguro (só lê) | Idempotente |
|---|---|---|
| `GET`, `HEAD`, `OPTIONS` | Sim | Sim |
| `PUT`, `DELETE` | Não | **Sim** |
| `POST` | Não | **Não** |
| `PATCH` | Não | **Não garantido** |

> [!EXEMPLO]
> Para não cobrar um Pix duas vezes, o cliente envia uma **chave de idempotência** em um cabeçalho. Se a chave repetir, o servidor devolve o resultado anterior.

> [!DECORE]
> Todo método seguro é idempotente. O contrário não vale: `DELETE` altera dados.

## 2. Paginação

**O que é:** entregar uma lista grande em partes.

| | Offset | Cursor |
|---|---|---|
| Exemplo | `?limit=20&offset=40` | `?limit=20&cursor=abc` |
| Pular para a página 10 | **Sim** | Não |
| Lista que muda enquanto se navega | Repete ou pula itens | **Estável** |
| Páginas distantes | Ficam lentas | Continuam rápidas |

> [!DECORE]
> Na página **p**, com **n** itens: `offset = (p − 1) × n`. Página 3 com 20 itens: offset 40.

## 3. Autenticação e autorização

**O que é:** **autenticar** é provar quem você é. **Autorizar** é definir o que você pode fazer.

| Tecnologia | Para quê |
|---|---|
| **API Key** | Identifica a **aplicação** que chama |
| **OAuth 2.0** | **Autorização** delegada: dar acesso sem entregar a senha |
| **OpenID Connect** | **Autenticação**, em cima do OAuth 2.0; traz o *ID Token* |
| **JWT** | **Formato** de token, assinado |

> [!PEGADINHA]
> OAuth 2.0 **não é** protocolo de autenticação. Quem acrescenta a identidade é o **OpenID Connect**.

## 4. OAuth 2.0 na prática

**O que é:** quatro papéis e alguns fluxos.

- **Resource Owner:** a pessoa dona dos dados.
- **Client:** o aplicativo que quer acessar.
- **Authorization Server:** emite os tokens, como o Keycloak.
- **Resource Server:** a API protegida.

| Fluxo | Quando usar |
|---|---|
| **Authorization Code + PKCE** | Aplicativos web, móveis e SPA |
| **Client Credentials** | Sistema com sistema, sem pessoa |
| **Implicit** | **Desaconselhado** |

O *access token* dura pouco; o *refresh token* serve para obter outro sem novo login.

> [!DECORE]
> JWT tem três partes: **cabeçalho.payload.assinatura**.

> [!PEGADINHA]
> O conteúdo do JWT é só **codificado** em Base64URL: qualquer pessoa consegue ler. A assinatura impede **alterar**, não impede ver. Nunca coloque senha nele.

# Questões

### FCC 2025 | TRT 15ª Região, Analista Judiciário, Tecnologia da Informação, questão 52

Um Tribunal Regional do Trabalho está implementando uma API RESTful para permitir que advogados acessem informações de processos judiciais de maneira segura, sigilosa e eficiente. Para proteger a API RESTful, a prática mais adequada é

(A) utilizar apenas HTTPS para todas as requisições.
(B) implementar autenticação básica (*Basic Authentication*) com nome de usuário e senha em texto claro.
(C) permitir acesso anônimo e monitorar acessos suspeitos manualmente.
(D) utilizar tokens JWT (*JSON Web Tokens*) para autenticação e autorização.
(E) armazenar senhas de usuários em *cookies* não criptografados.
Gabarito: D
Comentário: Cuidado com o "**apenas**" da letra A: HTTPS é indispensável, mas só protege o transporte. Ele não diz quem está acessando nem o que pode ver.

### FCC 2025 | TRT 1ª Região, Analista Judiciário, Tecnologia da Informação, questão 55

Um Tribunal Regional do Trabalho deseja implementar um sistema de autenticação centralizado para seus diversos aplicativos internos e externos. Decidiu, para isso, utilizar o *Keycloak* como *Identity Provider* (IdP) e configurar a autenticação e autorização dos usuários por meio do OAuth2. Durante a implementação, a equipe de segurança precisa garantir que os fluxos de autenticação estejam corretamente configurados e que os aplicativos tenham acesso seguro aos recursos protegidos. Nesse cenário,

(A) o *Keycloak* pode atuar como um *Authorization Server* dentro do fluxo OAuth2, permitindo a emissão de *tokens* de acesso e *refresh tokens* para aplicações cliente.
(B) o *Keycloak* apenas suporta OAuth2 para autenticação federada, sendo necessário utilizar um provedor externo como o Azure AD ou Google Identity para permitir *login* unificado.
(C) no OAuth2, ao utilizar *Keycloak* como IdP, o fluxo de *Implicit Grant* deve ser sempre a opção preferida para aplicações web modernas, pois é o mais seguro e recomendado atualmente.
(D) aplicações cliente que precisam acessar APIs protegidas devem utilizar o *Authorization Code Lazy* (ACL) combinado com *Proof Authority for Code Exchange* (PACE) para aumentar a segurança na troca de *tokens*.
(E) o protocolo OAuth2, implementado no *Keycloak*, permite a geração de *Access Tokens* e *ID Tokens*, mas não suporta *Refresh Tokens* para renovação de sessão.
Gabarito: A
Comentário: A letra D inventa siglas: o certo é *Authorization Code* com **PKCE**. O *Implicit* (C) é justamente o fluxo desaconselhado.

### Inédita

Um aplicativo envia uma requisição, a rede cai e não se sabe se ela foi processada. Sem mecanismo adicional, pode ser repetida com segurança, sem efeito extra no servidor, a requisição

(A) `POST /pagamentos`
(B) `PUT /clientes/9`, com os dados completos do cliente
(C) `POST /clientes`
(D) `PATCH /contas/9`, com a operação "somar 50 ao saldo"
(E) `POST /contas/9/saques`
Gabarito: B
Comentário: O `PUT` substitui o recurso inteiro: repetir dá no mesmo. A letra D mostra por que o `PATCH` não é garantido: somar duas vezes muda o resultado.

### Inédita

Sobre o JSON Web Token (JWT) assinado, é correto afirmar que

(A) seu conteúdo é cifrado e só o servidor consegue ler.
(B) é armazenado obrigatoriamente no banco de dados.
(C) sua assinatura permite detectar alterações, mas o *payload* pode ser lido por quem tiver o token.
(D) é formado por duas partes: usuário e senha.
(E) não pode ter prazo de validade.
Gabarito: C
Comentário: Assinar garante **integridade**, e não sigilo. O prazo fica no campo `exp`.
