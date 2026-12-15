---
topico: 9b7636a3fb49cb66
menu: Servidores e intranet
titulo: Servidores web, de aplicação e ambientes web
---
## O que focar

1. **Servidor web × servidor de aplicação**, com os nomes dos produtos.
2. **Arquivo de configuração de cada um:** caiu na FCC em 2025.
3. **Internet × intranet × extranet.**

## 1. Servidor web e de aplicação

**O que é:** o **servidor web** entrega páginas e arquivos por HTTP. O **servidor de aplicação** executa a regra de negócio.

| | Servidor web | Servidor de aplicação |
|---|---|---|
| Entrega | Conteúdo estático: HTML, CSS, imagens | Conteúdo dinâmico |
| Oferece | HTTP, HTTPS, cache, proxy | Transações, conexões com banco, segurança |
| Exemplos | Apache HTTP Server, Nginx, IIS | WildFly/JBoss, WebLogic, WebSphere, GlassFish |

O **contêiner de servlets** fica no meio: **Tomcat** e **Jetty** rodam Servlets e JSP, mas não o conjunto completo do Java EE, como EJB.

> [!PEGADINHA]
> **Apache HTTP Server** e **Apache Tomcat** são produtos **diferentes** da mesma fundação.

> [!EXEMPLO]
> É comum usar os dois juntos: o Nginx recebe o público e repassa ao WildFly. Nesse papel, ele é um **proxy reverso**.

## 2. Arquivos de configuração

**O que é:** o arquivo principal de cada servidor. É pura memorização.

| Servidor | Arquivo |
|---|---|
| Apache HTTP Server | `httpd.conf` |
| Nginx | `nginx.conf` |
| IIS | `applicationHost.config` |
| Tomcat | `server.xml` |
| WildFly/JBoss, modo isolado | `standalone.xml` |
| WildFly/JBoss, modo gerenciado | `domain.xml` |

> [!DECORE]
> WildFly tem **dois** modos: *standalone* (um servidor sozinho) e *domain* (vários, com controle central).

## 3. Internet, intranet, extranet e portal

**O que é:** usam a **mesma tecnologia** (TCP/IP, HTTP, navegador). O que muda é **quem acessa**.

| Ambiente | Quem acessa | Exemplo em um banco |
|---|---|---|
| **Internet** | Todos | Site institucional |
| **Intranet** | Só quem trabalha na organização | Sistema de RH |
| **Extranet** | Parte **externa autorizada** | Área de lojistas parceiros |
| **Portal** | Conforme o público | Reúne serviços e conteúdos em um só lugar |

> [!PEGADINHA]
> Acessar a intranet de casa, por **VPN**, não a transforma em extranet. O que define a extranet é o acesso de **parceiros, clientes ou fornecedores**.

> [!DECORE]
> **Intra** = dentro. **Extra** = para fora, com convite.

## 4. Arquitetura em três camadas

**O que é:** a divisão clássica de um sistema web.

1. **Apresentação:** o navegador e o servidor web.
2. **Aplicação:** a regra de negócio, no servidor de aplicação.
3. **Dados:** o banco de dados.

> [!DECORE]
> A apresentação **não** fala direto com o banco: passa pela camada de aplicação.

> [!EXEMPLO]
> Para aguentar mais acesso, colocam-se vários servidores atrás de um **balanceador de carga**.

# Questões

### FCC 2025 | TRT 1ª Região, Analista Judiciário, Tecnologia da Informação, questão 52

Considere os servidores de aplicação e os arquivos de configuração a seguir:

**Servidor:**
1 – *JBoss (WildFly)*
2 – *Apache HTTP Server*
3 – *Internet Information Services (IIS)*

**Arquivo de configuração:**
a – `domain.xml`
b – `applicationHost.config`
c – `standalone.xml`
d – `httpd.conf`

A correta correlação entre servidor e arquivo de configuração é:

(A) 1-a – 2-d – 3-c – 3-b.
(B) 1-a – 1-c – 2-d – 3-b.
(C) 1-b – 2-a – 3-c – 3-d.
(D) 1-d – 2-c – 3-a – 3-b.
(E) 1-c – 1-d – 2-b – 3-a.
Gabarito: B
Comentário: O WildFly tem **dois** arquivos, um por modo: `standalone.xml` e `domain.xml`. O `httpd` é o nome do processo do Apache, e a extensão `.config` é típica da Microsoft.

### FCC 2014 | TJ-AP, Analista Judiciário, TI, Desenvolvimento de Sistemas, questão 39

Um programador web foi contratado para desenvolver um site utilizando HTML, CSS, JSP e Servlets. Para tanto, deve usar um servidor escrito em Java, que não é contêiner EJB, mas é utilizado como *servlet container*, denominado

(A) *GlassFish*.
(B) *JBoss*.
(C) *WebLogic*.
(D) *Jetty*.
(E) *WebSphere*.
Gabarito conferido: D
Comentário: Os outros quatro são servidores de aplicação **completos**, com EJB. Jetty e Tomcat são os contêineres de servlets mais lembrados.

### Inédita

Um banco disponibiliza a seus correspondentes bancários, empresas externas credenciadas, um ambiente web com login próprio para consultar comissões. Esse ambiente é classificado como

(A) internet.
(B) intranet.
(C) extranet.
(D) rede local sem fio.
(E) rede *peer-to-peer*.
Gabarito: C
Comentário: O público é **externo e autorizado**: extranet. Se fosse só para funcionários, seria intranet.

### Inédita

Em uma arquitetura com Nginx à frente de um servidor WildFly, cabe tipicamente ao Nginx

(A) executar os componentes EJB da aplicação.
(B) controlar as transações do banco de dados.
(C) compilar os arquivos JSP.
(D) armazenar as tabelas do sistema.
(E) entregar arquivos estáticos e repassar as demais requisições ao WildFly.
Gabarito: E
Comentário: O servidor web atua como **proxy reverso**. EJB, transações e JSP são trabalho do servidor de aplicação.
