---
topico: ac3c0f28a609e4db
menu: OAuth 2.0 e OIDC
titulo: IAM, SSO, OAuth 2.0 e OpenID Connect
---
## O que focar

1. **OAuth autoriza, OIDC autentica.** É a pegadinha clássica.
2. **Os quatro papéis do OAuth** em um cenário.
3. ***Authorization Code* com PKCE:** quem envia o quê.

## 1. Os conceitos

**O que é:** três ideias que se completam.

| Termo | O que é |
|---|---|
| **IAM** | Gestão de **identidades e acessos**: criar, alterar, revisar e remover |
| **SSO** | **Um login** para vários sistemas |
| **Federação** | Confiar no login feito em **outra** organização |

> [!EXEMPLO]
> Funcionário desligado na sexta. Com IAM, o acesso a todos os sistemas cai na hora. Sem IAM, alguém lembra do sistema de crédito três meses depois.

## 2. OAuth 2.0 e OpenID Connect

**O que é:** o OAuth deixa um aplicativo agir em seu nome **sem saber sua senha**. O OIDC acrescenta **quem você é**.

| | **OAuth 2.0** | **OpenID Connect** | **SAML 2.0** |
|---|---|---|---|
| Resolve | **Autorização** | **Autenticação** | Autenticação e SSO corporativo |
| Entrega | ***Access Token*** | ***ID Token*** (JWT) | **Asserção XML** |
| Base | RFC 6749 | Construído **sobre o OAuth** | XML |

> [!DECORE]
> "Permitir que leia minha agenda": **OAuth**. "Entrar com o Google": **OIDC**.

> [!PEGADINHA]
> O *Access Token* é para a **API**. O *ID Token* é para o **aplicativo** saber quem entrou. Não se usa um no lugar do outro.

## 3. Os papéis

**O que é:** os quatro participantes do OAuth 2.0.

| Papel | Quem é | No exemplo |
|---|---|---|
| ***Resource Owner*** | O **dono** dos dados | Você |
| ***Client*** | O **aplicativo** que pede acesso | O app de finanças |
| ***Authorization Server*** | Quem **autentica e emite** *tokens* | O servidor do banco, o Keycloak |
| ***Resource Server*** | A **API** com os dados | A API de contas |

> [!PEGADINHA]
> ***Client* é o aplicativo**, não a pessoa. A pessoa é o *Resource Owner*.

## 4. O fluxo mais seguro

**O que é:** ***Authorization Code* com PKCE** (lê-se "píxi"), recomendado para web, celular e SPA.

```text
1. App cria o verifier e calcula challenge = SHA-256(verifier)
2. App -> Servidor: pede autorização + challenge
3. Usuário faz login e consente
4. Servidor -> App: code (de uso único)
5. App -> Servidor: code + verifier
6. Servidor confere se o challenge veio do verifier
7. Servidor -> App: access token (e refresh token)
```

> [!DECORE]
> O ***challenge*** vai **primeiro**. O ***verifier*** vai **na troca** pelo *token*. Quem roubar só o *code* não consegue usá-lo.

| Concessão (*grant*) | Uso |
|---|---|
| ***Authorization Code* + PKCE** | Aplicações com **usuário** |
| ***Client Credentials*** | **Sistema com sistema**, sem usuário |
| ***Device Code*** | TV e aparelhos sem teclado |
| ***Implicit*** e ***Password*** | **Desaconselhadas** hoje |

> [!ATENCAO]
> A RFC 6749 define **quatro** concessões: *authorization code*, *implicit*, *password* e *client credentials*. A prova ainda cobra essa lista, mesmo com duas desaconselhadas.

## 5. Os tokens

**O que é:** o que cada *token* faz e o que vem dentro do JWT.

| *Token* | Para quê | Duração |
|---|---|---|
| ***Access*** | Chamar a API | **Curta** |
| ***Refresh*** | Obter **novo** *access token* | Longa |
| ***ID*** | Identificar o usuário (OIDC) | Curta |

| Campo do JWT | Significa |
|---|---|
| `iss` | Quem **emitiu** |
| `sub` | O **usuário** |
| `aud` | Para **quem** é |
| **`iat`** | Quando foi **emitido** (*issued at*) |
| **`exp`** | Quando **expira** |

> [!PEGADINHA]
> O conteúdo do JWT é **codificado em Base64URL**, e não criptografado: qualquer um lê. A **assinatura** só impede a alteração.

# Questões

### FCC 2022 | TRT 22ª Região, Analista Judiciário, Tecnologia da Informação, questão 30

Considere a situação abaixo. Carlos abre um aplicativo no qual são oferecidas 3 formas de acesso à plataforma: com Google, com Facebook e com E-mail. Carlos clica no opção “Acessar com Google”. O aplicativo faz uma requisição ao Google Accounts, pedindo uma chave de acesso para consumir um recurso protegido. Quando o Google Accounts recebe o pedido de autorização para acessar um recurso protegido, inicia-se o processo de identificação e autenticação. Surge a tela do Google para Carlos digitar seu e-mail (@gmail.com), seguida da tela (do Google) para Carlos digitar a senha. Nesse passo, Carlos identifica-se, autentica-se e consente que o aplicativo acesse os recursos protegidos em seu nome. Então, o Google Accounts emite um access token (chave de acesso) para o aplicativo, que poderá acessar os recursos protegidos.

Nessa situação, que ilustra o funcionamento inicial do OAuth2 (RFC 6749), o Google Accounts é o

- I
- , Carlos é o
- II
- e o aplicativo é o
- II
- I .

Os roles que preenchem, correta e respectivamente, as lacunas I, II e III são:

(A) Resource Server − Grant Owner − Protected Resource
(B) Authorization Server − Client − Protected Resource
(C) Resource Server − Grant Owner − Client
(D) Request Server − Client − Resource Owner
(E) Authorization Server − Resource Owner − Client
Gabarito: E
Comentário: quem emite o *token* é o *Authorization Server*, o dono é Carlos e o aplicativo é o *Client*. Memorize esses três e a questão está resolvida.

### FGV 2026 | TJ-RJ, Analista Judiciário, Analista de Segurança da Informação, questão 59

A analista Renata está implementando o fluxo Authorization Code Grant com Proof Key for Code Exchange (PKCE), do OAuth 2.0, em um aplicativo mobile, a fim de acessar uma API protegida. Conforme as especificações do OAuth 2.0 para esse fluxo, o servidor de autenticação deve efetuar certas validações na fase de troca do código de autorização pelo token de acesso. A passagem de parâmetros para o servidor de autenticação foi implementada pela analista de forma correta, ao longo de todo o fluxo. Cabe ao servidor de autorização verificar, na referida fase, se:

(A) o code e o challenge recebidos são válidos e se o challenge foi derivado do respectivo verifier;
(B) o code e o verifier recebidos são válidos e se o challenge foi derivado do respectivo verifier;
(C) o challenge e o verifier recebidos são válidos e se o challenge foi derivado do respectivo code;
(D) o code e o verifier recebidos são válidos e se o verifier foi derivado do respectivo challenge;
(E) o challenge e o verifier recebidos são válidos e se o code foi derivado do respectivo challenge.
Gabarito: B
Comentário: na troca, chegam o *code* e o ***verifier***. O servidor já tinha o *challenge* e confere se ele foi **derivado do** *verifier*. A letra D inverte essa relação.

### FGV 2025 | MPU, Analista do MPU, Desenvolvimento de Sistemas, questão 80

A analista Daniela está implementando o módulo de autenticação de um sistema, com base no protocolo OpenID Connect (OIDC). Na rotina de verificação da autenticação, Daniela deve avaliar se o ID Token, retornado pelo servidor OIDC, foi emitido em um horário considerado válido. Para avaliar o horário de emissão do token, Daniela deve extrair do ID Token o valor do atributo:

(A) jti;
(B) iat;
(C) tid;
(D) rat;
(E) exp.
Gabarito: B
Comentário: **iat** é *issued at*, "emitido em". O `exp` (E) é o horário em que o *token* **expira**.

### FGV 2024 | TRF 1ª Região, Analista Judiciário, Segurança da Informação, questão 53

Um órgão implementou uma solução de segurança que permite gerenciar usuários, concedendo-lhes acesso aos recursos disponíveis, com base em funções. A autenticação é realizada por meio de um único ponto de acesso. A solução também permite gerar relatórios dos tempos de autenticação dos usuários e dos recursos acessados. A solução de segurança implementada pelo órgão é:

(A) kerberos;
(B) RBAC;
(C) IAM;
(D) SIEM;
(E) proxy.
Gabarito: C
Comentário: gerir usuários, acesso único e relatórios: o conjunto é **IAM**. O RBAC (B) é só o modelo de permissão por função.

### FGV 2021 | TCE-RO, Analista de Tecnologia da Informação, Desenvolvimento de Sistemas, questão 60

SAML (Security Assertion Markup Language) e OAuth 2 são frameworks utilizados para controlar o acesso a aplicações Web. Para controlar o acesso às aplicações:

(A) SAML utiliza tokens JWT (JSON Web Token) para autenticação e autorização do acesso;
(B) OAuth 2 possibilita o uso de refresh tokens para obtenção de novos access tokens;
(C) SAML e OAuth 2 requerem o uso do certificado digital do servidor de autorização para gerar tokens;
(D) SAML e OAuth 2 utilizam provedores de identificação e autorização que geram tokens do tipo JWT (JSON Web Token) Assertion;
(E) SAML e OAuth 2 requerem o uso do Single Sign-On (SSO) no servidor de autorização.
Gabarito: B
Comentário: o *refresh token* renova o acesso sem novo login. O SAML usa asserções em **XML**, não JWT, o que elimina A e D.

### FCC 2022 | TRT 19ª Região, Analista Judiciário, Tecnologia da Informação, questão 28

A autenticação na Plataforma Digital do Poder Judiciário PDPJ-Br ocorre por meio de uma solução A, baseada em um aplicativo open source de gestão de identidades e acesso, denominado B, com base no protocolo C. De acordo com o texto acima, A, B e C são, correta e respectivamente: (Disponível em: https://docs.pdpj.jus.br)

(A) Keycloak – Docker – Simple Object Access Protocol (SOAP)
(B) Single Sign-On (SSO) – Keycloak – OAuth2 (RFC 6749)
(C) Single Sign-On (SSO) – RabbitMQ – Advanced Message Queuing Protocol (AMQP)
(D) de access token – Keycloak – Simple Object Access Protocol (SOAP)
(E) Keycloak – RabbitMQ – OAuth2 (RFC 4967)
Gabarito: B
Comentário: o Keycloak é o programa de gestão de identidade, o SSO é a solução e o OAuth2 é o protocolo (RFC 6749). Na letra E, até o número da RFC está trocado.

### Inédita

O serviço de antifraude de um banco precisa chamar a API de cadastro de madrugada, **sem nenhum usuário** envolvido. A concessão OAuth 2.0 adequada é

(A) *implicit*.
(B) *resource owner password credentials*.
(C) *device code*.
(D) *client credentials*.
(E) *authorization code* com PKCE.
Gabarito: D
Comentário: comunicação entre sistemas usa as credenciais do **próprio cliente**. As demais pressupõem uma pessoa.

### Inédita

A tecnologia que acrescenta uma camada de **identidade** ao OAuth 2.0, com a emissão de um *ID Token*, é

(A) o OpenID Connect.
(B) o TACACS+.
(C) o LDAP.
(D) o IPsec.
(E) o SMTP.
Gabarito: A
Comentário: o OIDC é construído sobre o OAuth. Sozinho, o OAuth só trata de autorização.
