---
topico: b50722e29647bfbf
menu: OWASP Top 10
titulo: Segurança de aplicações e APIs (OWASP Top 10:2021)
---
## O que focar

1. **Os 10 nomes e a ordem de 2021.** O edital cita essa edição.
2. **Reconhecer a falha pelo cenário:** IDOR, injeção, XSS e SSRF.
3. **A defesa certa** para cada uma.

## 1. A lista de 2021

**O que é:** os dez **riscos** mais críticos em aplicações web, segundo a OWASP.

| Nº | Risco | Em palavras simples |
|---|---|---|
| **A01** | ***Broken Access Control*** | Acessa o que **não devia** |
| **A02** | ***Cryptographic Failures*** | Dado sensível **mal protegido** |
| **A03** | ***Injection*** | Entrada vira **comando** (inclui **XSS**) |
| **A04** | ***Insecure Design*** | O erro está no **projeto** |
| **A05** | ***Security Misconfiguration*** | **Configuração** insegura ou padrão |
| **A06** | ***Vulnerable and Outdated Components*** | **Biblioteca** velha |
| **A07** | ***Identification and Authentication Failures*** | Falha de **login e sessão** |
| **A08** | ***Software and Data Integrity Failures*** | Código ou dado **não verificado** |
| **A09** | ***Security Logging and Monitoring Failures*** | **Ninguém percebe** o ataque |
| **A10** | ***Server-Side Request Forgery* (SSRF)** | O **servidor** é usado para fazer pedidos |

> [!DECORE]
> Novidades de **2021**: **A04** (projeto), **A08** (integridade) e **A10** (SSRF).

> [!ATENCAO]
> Já existe a edição **2025**, com outra ordem. Nela, por exemplo, *Injection* é a quinta. Se o enunciado **não disser o ano**, siga o edital: **2021**.

## 2. Controle de acesso quebrado

**O que é:** o usuário está **autenticado**, mas faz ou vê algo **sem permissão**. É o número 1.

```text
GET /contas/1001/extrato    minha conta
GET /contas/1002/extrato    conta de outro: o servidor deixou
```

Trocar o identificador e ver dados alheios é **IDOR**. Em APIs, o nome é **BOLA**, o primeiro risco da lista da OWASP para APIs.

**Defesa:** negar por padrão e conferir **no servidor**, a cada pedido, se o registro pertence ao usuário.

> [!PEGADINHA]
> Esconder o botão na tela **não** é controle de acesso. O atacante chama a API diretamente.

## 3. Injeção e XSS

**O que é:** a entrada do usuário é interpretada como **comando**.

```java
// Vulnerável: a entrada vira parte do comando
String sql = "SELECT * FROM conta WHERE cpf = '" + cpf + "'";

// Seguro: a entrada é sempre dado
PreparedStatement ps = con.prepareStatement(
    "SELECT * FROM conta WHERE cpf = ?");
ps.setString(1, cpf);
```

| Ataque | Onde executa | Defesa principal |
|---|---|---|
| **SQL Injection** | No **banco** | **Consulta parametrizada** |
| **XSS** | No **navegador da vítima** | **Codificar a saída**, validar a entrada, **CSP** |

> [!DECORE]
> SQL Injection → ***prepared statement***. XSS → **codificar a saída** e **CSP**.

## 4. SSRF e CSRF

**O que é:** nomes parecidos, vítimas diferentes.

| | **SSRF** | **CSRF** |
|---|---|---|
| Quem é enganado | O **servidor** | O **navegador** do usuário logado |
| Exemplo | Informar `http://127.0.0.1/admin` em um campo de URL | Página falsa envia uma transferência em seu nome |
| Defesa | **Lista de destinos permitidos**, bloquear rede interna | ***Token* anti-CSRF**, *cookie* `SameSite` |

> [!DECORE]
> SS**RF**: ***S**erver*. CS**RF**: ***C**ross-Site*, usando a sessão da vítima.

## 5. APIs

**O que é:** os cuidados específicos de quem expõe serviços.

- Validar o ***token*** em **cada** chamada: assinatura, emissor, validade e público.
- **Limitar** a quantidade de pedidos (*rate limiting*).
- Devolver **só os campos necessários**.
- Manter **inventário**: a versão antiga esquecida no ar é porta aberta.

> [!EXEMPLO]
> A tela mostra só o nome do cliente, mas a API devolve CPF, renda e telefone. O dado vazou, mesmo sem aparecer na tela.

# Questões

### FGV 2026 | Dataprev, Analista de TI, Segurança Cibernética e Proteção de Dados, questão 63

Durante um teste de intrusão (pentest) em uma aplicação web corporativa, um analista observou que o sistema possui uma funcionalidade para importação de fotos de perfil a partir de uma URL fornecida pelo usuário.

```text
POST /api/perfil/carregar-imagem
Content-Type: application/json

{"url": "https://servidor-externo.com/minha-foto.png"}
```

Para verificar se a aplicação estava protegida e realizava a devida validação e restrição do destino, o analista alterou o payload da requisição para:

```text
{"url": "http://127.0.0.1:8080/admin/status"}
```

Como resposta, a própria aplicação executou a requisição de rede internamente e retornou no corpo da resposta HTTP o painel de administração e métricas internas do sistema, que estava configurado para escutar apenas na interface de loopback local e estava inacessível externamente. O teste de intrusão demonstrou a exploração bem-sucedida da vulnerabilidade, que é conhecida como:

(A) Cross-Site Scripting (XSS).
(B) Local File Inclusion (LFI).
(C) Full Path Disclosure (FPD).
(D) Cross-Site Request Forgery (CSRF).
(E) Server-Side Request Forgery (SSRF).
Gabarito: E
Comentário: a **própria aplicação** fez o pedido a um endereço interno: SSRF. No CSRF (D), o enganado seria o navegador do usuário.

### FCC 2025 | TRT 15ª Região, Analista Judiciário, Tecnologia da Informação, questão 34

Um Tribunal identificou que sua aplicação *web* foi explorada por uma vulnerabilidade de injeção SQL. Após a análise do incidente, o time de desenvolvimento decidiu implementar práticas que minimizam o risco de ocorrência dessas falhas no código-fonte. A técnica mais adequada para prevenir vulnerabilidades como a identificada no incidente é

(A) usar mecanismos de *hashing* para proteger os dados enviados às consultas SQL.
(B) utilizar variáveis de ambiente para armazenar as credenciais de banco de dados e incluí-las diretamente nas consultas SQL.
(C) usar concatenação de *strings* para gerar as consultas SQL.
(D) utilizar parâmetros (*prepared statements*) para consultas SQL.
(E) implementar análise estática de código após o *deployment*.
Gabarito: D
Comentário: com parâmetros, a entrada nunca vira comando. A concatenação (C) é justamente a **causa** do problema.

### FGV 2026 | TJ-RJ, Analista Judiciário, Analista de Segurança da Informação, questão 58

A equipe de segurança da informação do TJRJ realizou um pentest em uma aplicação web responsável pelo gerenciamento de documentos. O pentester conseguiu manipular parâmetros de uma requisição HTTP de forma a injetar um código Javascript malicioso no servidor web. O código injetado foi inadvertidamente inserido pelo servidor em meio a uma página web devolvida a um usuário logado. O navegador web do usuário logado executou o código malicioso e permitiu a exfiltração de dados sensíveis. Uma mitigação eficaz e imediata para esse tipo de ataque, em conformidade com as recomendações do OWASP Top 10, é:

(A) implementar um sistema de autenticação multifator (MFA) para todos os usuários da aplicação;
(B) implementar um Web Application Firewall (WAF) com regras de detecção de ataques XSS;
(C) realizar uma análise estática do código-fonte da aplicação para identificar e corrigir vulnerabilidades;
(D) utilizar Content Security Policy (CSP) para restringir as fontes de onde o navegador pode carregar recursos;
(E) aplicar os devidos patches de segurança no servidor web e bloquear o carregamento da página em navegadores inseguros.
Gabarito: D
Comentário: é XSS. A banca escolheu a **CSP**, que impede o navegador de executar *script* de origem não autorizada. Ela limita o dano, mas a correção definitiva é codificar a saída.

### FGV 2024 | TRF 1ª Região, Analista Judiciário, Segurança da Informação, questão 42

Walace está fazendo uma verificação de segurança da empresa X, onde trabalha na busca de alguma falha no controle de acesso das aplicações. Ele está seguindo o modelo OWASP, que indica algumas ferramentas que auxiliam nessa tarefa. Walace identificou adulteração do JSON Web Token (JWT) de controle de acesso para elevação de privilégios na aplicação. Com isso, Walace teve a necessidade de implementar rapidamente a ação de prevenção:

(A) invalidar JSON Web Tokens (JWT) após o logout;
(B) corrigir ou atualizar todos os processadores e bibliotecas de XML usados pela aplicação;
(C) garantir que todos os dados em repouso sejam encriptados;
(D) desativar a cache para respostas que contenham dados sensíveis;
(E) restringir e monitorizar o tráfego de entrada e saída dos contêineres e servidores que realizam desserialização.
Gabarito: A
Comentário: entre as opções, só a A trata de *token* de acesso. As outras são prevenções de **outros** riscos da lista: XXE, criptografia e desserialização.

### FCC 2018 | TRT 6ª Região, Analista Judiciário, Tecnologia da Informação, questão 61

Dentre os vários tipos de ataques de segurança pela rede de computadores, há o ataque conhecido como injeção SQL, que se aproveita das vulnerabilidades da estrutura de acesso às bases de dados. Um dos tipos de injeção SQL é conhecido como Filter Bypassing, que se caracteriza

(A) pela alteração de palavras de forma a burlar os filtros de entradas.
(B) pelo escape de caracteres da assinatura de acesso ao sistema.
(C) pela forma indireta de busca de informações na base de dados.
(D) pela passagem de parâmetros não filtrados e de forma direta na consulta.
(E) pela passagem de parâmetro de tipo não validado e filtrado para a consulta.
Gabarito: A
Comentário: *filter bypassing* é **contornar o filtro**. Se o sistema bloqueia `SELECT`, o atacante tenta `SeLeCt` ou `SEL/**/ECT`. Por isso, filtro de palavras não substitui parâmetros.

### Inédita

Um cliente autenticado alterou o número da conta na URL da API e obteve o extrato de outra pessoa. No OWASP Top 10:2021, essa falha pertence à categoria

(A) A03, *Injection*.
(B) A01, *Broken Access Control*.
(C) A07, *Identification and Authentication Failures*.
(D) A10, *Server-Side Request Forgery*.
(E) A02, *Cryptographic Failures*.
Gabarito: B
Comentário: ele provou quem é (autenticação correta), mas acessou o que não podia. O erro está na **autorização**.

### Inédita

Um sistema instala atualizações baixadas da internet sem conferir a assinatura digital dos pacotes. No OWASP Top 10:2021, o risco corresponde a

(A) *Insecure Design*.
(B) *Security Logging and Monitoring Failures*.
(C) *Software and Data Integrity Failures*.
(D) *Broken Access Control*.
(E) *Injection*.
Gabarito: C
Comentário: confiar em código sem verificar a **integridade** é o A08, criado em 2021.
