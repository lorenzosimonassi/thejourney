---
topico: ca4752a67b96aec5
menu: Servidores de aplicação
titulo: WildFly, JBoss EAP, Apache HTTP Server e IIS
---
## O que focar

1. **WildFly:** *standalone* × *domain*, pastas e a CLI.
2. **Apache:** diretivas principais.
3. **IIS:** *application pool* e `iisreset`.

## 1. Servidor web ou de aplicação?

**O que é:** o primeiro entrega páginas e arquivos. O segundo **executa o sistema**.

| | **Servidor web** | **Servidor de aplicação** |
|---|---|---|
| Entrega | HTML, imagens, CSS | Regras de negócio |
| Exemplos | **Apache**, Nginx, **IIS** | **WildFly**, **JBoss EAP** |

```text
Navegador -> Apache (arquivos e proxy reverso) -> WildFly (Java) -> Banco
```

## 2. WildFly e JBoss EAP

**O que é:** servidores de aplicação **Java (Jakarta EE)** da Red Hat.

| | **WildFly** | **JBoss EAP** |
|---|---|---|
| Versão | Comunidade, gratuita | **Comercial**, com suporte |
| Uso | Testes e novidades | Produção |

**Modos de operação:**

| Modo | Como é |
|---|---|
| ***Standalone*** | **Um** servidor, configurado sozinho |
| ***Domain*** | **Vários** servidores gerenciados de um **ponto central** |

No modo *domain*, o **controlador de domínio** guarda a configuração e a distribui a **grupos de servidores**.

> [!PEGADINHA]
> *Domain* é sobre **gerência central**, não sobre cluster. Um servidor *standalone* também pode participar de cluster, com o perfil `ha`.

## 3. Pastas, portas e CLI

**O que é:** os detalhes mais cobrados.

| Item | Para quê |
|---|---|
| `bin` | **Scripts**: `standalone.sh`, `add-user.sh`, `jboss-cli.sh` |
| `standalone/configuration` | `standalone.xml` |
| `standalone/deployments` | Coloque o `.war` aqui para publicar |
| `modules` | Bibliotecas do servidor |
| Porta **8080** | Aplicações |
| Porta **9990** | **Console** de administração |

**Perfis:** `standalone.xml` (básico), `-full` (mais recursos, como mensageria) e **`-ha`** (cluster).

Na CLI, tudo é um caminho com uma operação:

```text
/subsystem=datasources/data-source=BancoDS:write-attribute(name=max-pool-size,value=75)
```

> [!DECORE]
> O formato é sempre `write-attribute(name=...,value=...)`. Sem `name=` ou `value=`, está errado.

## 4. Apache HTTP Server

**O que é:** servidor web livre, montado com **módulos**. Configuração em `httpd.conf`.

| Diretiva | Define |
|---|---|
| **DocumentRoot** | Pasta das **páginas** |
| **ServerRoot** | Pasta da **instalação** do Apache |
| **ServerName** | Nome do site |
| **Listen** | Porta |
| **VirtualHost** | **Vários sites** no mesmo servidor |
| **ProxyPass** | Encaminha para outro servidor |

| Módulo | Faz |
|---|---|
| `mod_ssl` | HTTPS |
| `mod_rewrite` | Reescreve URLs |
| `mod_proxy` | Proxy reverso |
| `mod_deflate` | **Comprime** a resposta |

**Como atende** (MPM): *prefork* usa um **processo** por conexão. *Worker* e ***event*** usam **threads**, com menos memória.

> [!PEGADINHA]
> Vários sites no **mesmo IP e porta** são separados pelo **ServerName**, que é comparado ao nome pedido pelo navegador.

## 5. IIS

**O que é:** o servidor web da **Microsoft**, integrado ao Windows Server.

- ***Application pool*:** **isola** aplicações. Se uma cair, as outras seguem.
- Cada pool roda em um processo **`w3wp.exe`**.
- **`web.config`:** configuração de cada aplicação.
- **`iisreset`:** reinicia o IIS pelo terminal.

> [!EXEMPLO]
> O site de RH vaza memória. Com pool próprio, você **recicla** só o dele, e o internet banking nem percebe.

# Questões

### FCC 2022 | TRT 22ª Região, Analista Judiciário, Tecnologia da Informação, questão 27

Na estrutura de diretórios do WildFly 26, de acordo com seu manual, encontra-se um diretório que contém scripts de inicialização, arquivos de configuração de inicialização e vários utilitários de linha de comando, como elytron-tool, add-user e relatório de diagnóstico Java disponível para ambientes Unix e Windows. Esse diretório é denominado

(A) bin.
(B) modules.
(C) app/jboss.
(D) lib/ext.
(E) appclient.
Gabarito: A
Comentário: scripts e utilitários, como `add-user` e `elytron-tool`, ficam em `bin`. A pasta `modules` guarda as bibliotecas.

### FCC 2023 | TRT 15ª Região, Analista Judiciário, Tecnologia da Informação, questão 40

Por padrão, o WildFly é distribuído com a segurança ativada para acesso à interface de gerenciamento. Isso significa que, antes de se conectar usando o console de administração ou, remotamente, usando a CLI, será necessário adicionar um novo usuário ao WildFly. Isso pode ser feito executando o

(A) script `add-user.sh` contido no diretório bin.
(B) comando `adduser` no diretório tmp/auth.
(C) comando `adduser -a` seguido do nome do usuário e senha.
(D) script `adduser.sh` contido no diretório server.
(E) comando `adduser -a` seguido do nome do usuário.
Gabarito conferido: A
Comentário: o utilitário é o script `add-user.sh`, na pasta `bin`. O `adduser` sem hífen é comando do Linux, não do WildFly.

### FCC 2018 | TRT 6ª Região, Analista Judiciário, Tecnologia da Informação, questão 38

Na estrutura de arquivos de configuração do JBoss Enterprise Application Platform 6, o arquivo standalone-ha.xml

(A) é necessário nos domínios autônomo e gerenciado, podendo ser lido somente pelo mestre do domínio.
(B) habilita os subsistemas mod_cluster e JGroups para um servidor autônomo, para que ele possa participar de um cluster de alta disponibilidade ou de balanceamento de carga.
(C) inclui apenas os detalhes de configuração necessários para executar um servidor como um servidor mestre de domínio autônomo, não estando presente nos servidores com domínio gerenciado.
(D) inclui detalhes de configuração específicos para um host físico em um domínio gerenciado, como interfaces de rede, conexões de socket, o nome do host e outros detalhes específicos do host.
(E) inclui apenas os detalhes de configuração necessários para executar um servidor como um servidor escravo de domínio autônomo, não estando presente em servidores de domínio gerenciado.
Gabarito: B
Comentário: o sufixo `ha` é de alta disponibilidade: habilita `mod_cluster` e `JGroups` para o servidor autônomo entrar em cluster.

### FGV 2026 | Dataprev, Analista de TI, Arquitetura, Engenharia e Sustentação Tecnológica, questão 65

Uma organização mantém uma aplicação corporativa Java EE (Java Platform, Enterprise Edition) implantada em um servidor JBoss EAP (JBoss Enterprise Application Platform), responsável pelo processamento de transações realizadas por seus sistemas internos. A aplicação utiliza um banco de dados relacional corporativo no qual são armazenados dados cadastrais e registros das transações processadas. O acesso da aplicação ao banco de dados é realizado por meio do datasource PrevDS configurado no JBoss EAP. Esse recurso mantém um pool de conexões JDBC (Java Database Connectivity), permitindo que as conexões com o banco sejam reutilizadas pelas requisições da aplicação, evitando a criação de uma nova conexão a cada operação. Durante um ajuste de capacidade, a equipe de administração decidiu aumentar para 75 o número máximo de conexões que podem permanecer simultaneamente no pool. Um administrador de sistemas deve realizar essa alteração em um servidor JBoss EAP executado em modo standalone, utilizando o Management CLI (Command-Line Interface) para modificar o atributo max-pool-size do datasource PrevDS. Considerando a sintaxe do Management CLI do JBoss EAP, assinale a opção que apresenta o comando que realiza corretamente a alteração solicitada.

(A) /subsystem=datasource/data-source=PrevDS/:write-attribute(max-pool-size,size=75)
(B) /subsystem=datasources/data-source=PrevDS/:write-attribute(max-pool-size,75)
(C) /subsystem=datasources/data-source=PrevDS/:write-attribute(max-pool-size,value=75)
(D) /subsystem=datasources/data-source=PrevDS/:write-attribute(name=max-pool-size,value=75)
(E) /subsystem=datasources/data-source=PrevDS/:write-attribute(name=max-pool-size,size=75)
Gabarito: D
Comentário: o subsistema é `datasources`, no plural, e a operação pede `name=` e `value=`. Só a letra D acerta tudo.

### FGV 2021 | Banestes, Analista em TI, Suporte e Infraestrutura, questão 52

O servidor HTTP Apache versão 2.4 é configurado por meio de diretivas presentes no arquivo de configuração denominado httpd.conf. A diretiva que define o diretório base onde as páginas web devem ser armazenadas para disponibilização pelo servidor Apache é:

(A) DocumentRoot;
(B) ServerRoot;
(C) ServerPath;
(D) ServerName;
(E) ChRootDir.
Gabarito: A
Comentário: DocumentRoot é a pasta das páginas. ServerRoot é a pasta da instalação do Apache, a troca mais comum nessa questão.

### FGV 2026 | Dataprev, Analista de TI, Gestão de Serviços de TIC, questão 60

Considere um órgão em que o Apache HTTP Server é usado para disponibilizar um portal corporativo. Parte do conteúdo do portal é composto por páginas e arquivos estáticos armazenados localmente, enquanto as requisições destinadas a uma interface de programação de aplicações (API) devem ser encaminhadas para uma aplicação executada em outro servidor. Para atender a essa arquitetura, foi usado o seguinte trecho de configuração do Apache:

```apache
<VirtualHost *:80>
  ServerName portal.interno.gov.br
  DocumentRoot "/var/www/portal"
  ProxyPass "/api/" "http://10.20.0.15:8080/"
  ProxyPassReverse "/api/" "http://10.20.0.15:8080/"
</VirtualHost>
```

A respeito dessa configuração, analise as afirmativas a seguir.

I. Uma requisição para http://portal.interno.gov.br/index.html poderá ser atendida a partir do arquivo /var/www/portal/index.html, considerando que o arquivo exista e que as permissões de acesso estejam adequadamente configuradas.
II. Uma requisição para http://portal.interno.gov.br/api/usuarios poderá ser encaminhada pelo Apache ao servidor 10.20.0.15, na porta 8080, caracterizando o uso do Apache como proxy reverso, desde que os módulos necessários estejam habilitados.
III. A expressão `<VirtualHost *:80>` determina que a seleção do site hospedado seja realizada exclusivamente pelo endereço IP e pela porta de destino, tornando a diretiva ServerName desnecessária para distinguir sites hospedados no mesmo endereço e porta.

Está correto o que se afirma em

(A) I, apenas.
(B) I e II, apenas.
(C) II e III, apenas.
(D) I e III, apenas.
(E) I, II e III.
Gabarito: B
Comentário: o Apache serve o arquivo local e encaminha `/api/`, então I e II estão certas. A III erra: é o ServerName que distingue sites no mesmo IP e porta.

### FGV 2021 | TCE-RO, Analista de Tecnologia da Informação, Desenvolvimento de Sistemas, questão 49

No Windows Server, o Gerenciador dos Serviços de Informação da Internet (IIS) é reiniciado pela linha de comando:

(A) infostart
(B) iisreset
(C) iisrestart
(D) restart p-iis
(E) run iis
Gabarito: B
Comentário: o comando é `iisreset`. Os outros não existem.

### FGV 2024 | TJ-RR, Analista Judiciário, Infraestrutura de Tecnologia da Informação, questão 44

Assinale a afirmativa correta a respeito de servidores de aplicações web, de DNS e de diretórios.

(A) O IIS permite a criação de proxy reverso para gerar regra de reescrita de entrada de solicitações HTTP, porém não permite o mesmo para regras de saída.
(B) Em um servidor Windows, o conteúdo de uma zona DNS pode ser armazenado em um arquivo ou no AD DS (Active Directory Domain Services).
(C) NJS é um subconjunto da linguagem JavaScript concebido para estender a funcionalidade de aplicações como Microsoft Active Directory e Windows DNS Server.
(D) O mod_deflate é o filtro do Apache HTTP Server responsável por alterar o conjunto de caracteres das respostas antes de enviá-las ao cliente.
(E) No Windows, quando o servidor DNS armazena a zona em um arquivo, todas as cópias da zona são graváveis, inclusive as referentes às zonas secundárias.
Gabarito: B
Comentário: a zona DNS pode ficar em arquivo ou integrada ao AD. O `mod_deflate` comprime a resposta, não troca caracteres, e zona secundária é somente leitura.

### Inédita

O banco mantém 40 instâncias do JBoss EAP e quer alterar a configuração de todas a partir de um ponto único, organizando-as em grupos.

O modo de operação adequado e o componente que guarda a configuração são, respectivamente,

(A) standalone e o arquivo standalone.xml.
(B) standalone-ha e o mod_cluster.
(C) domain e o controlador de domínio.
(D) domain e o diretório deployments.
(E) prefork e o httpd.conf.
Gabarito: C
Comentário: gerência centralizada de vários servidores é o modo domain. O controlador de domínio distribui a configuração aos grupos.

### Inédita

Duas aplicações hospedadas no mesmo IIS são afetadas sempre que uma delas trava. A equipe quer que a falha de uma não derrube a outra, sem criar novos servidores.

A solução é

(A) executar iisreset a cada hora.
(B) colocar as duas no mesmo web.config.
(C) publicar ambas na mesma porta.
(D) trocar o DocumentRoot das aplicações.
(E) usar um application pool para cada aplicação.
Gabarito: E
Comentário: cada pool roda em processo próprio (`w3wp.exe`). A queda de um não atinge o outro.
