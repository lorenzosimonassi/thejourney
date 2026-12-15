---
topico: ddf968283969a7d6
menu: Protocolos de rede
titulo: TCP, UDP, IPsec, ARP, DNS e os demais protocolos
---
## O que focar

1. **Portas:** a tabela rende ponto direto.
2. **TCP × UDP** e o aperto de mão em três passos.
3. **DNS:** tipos de registro.

## 1. Tabela de portas

**O que é:** o número que identifica o serviço dentro da máquina.

| Protocolo | Porta | Transporte | Para quê |
|---|---|---|---|
| **FTP** | 21 (controle), 20 (dados) | TCP | Transferir arquivos |
| **SSH** | 22 | TCP | Acesso remoto **cifrado** |
| Telnet | 23 | TCP | Acesso remoto **sem** cifra |
| **SMTP** | 25, 587 (envio do usuário) | TCP | **Enviar** e-mail |
| **DNS** | 53 | UDP e TCP | Nome para IP |
| **DHCP** | 67 (servidor), 68 (cliente) | UDP | Distribuir IPs |
| **HTTP / HTTPS** | 80 / 443 | TCP | Web |
| **POP3 / POP3S** | 110 / 995 | TCP | **Baixar** e-mail |
| **IMAP / IMAPS** | 143 / 993 | TCP | **Sincronizar** e-mail |
| **LDAP / LDAPS** | 389 / 636 | TCP | Consultar diretório |
| RDP | 3389 | TCP e UDP | Área de trabalho remota |

> [!PEGADINHA]
> **SFTP** roda dentro do **SSH** (porta 22). **FTPS** é o FTP com TLS. São coisas diferentes.

## 2. TCP e UDP

**O que é:** os dois protocolos de transporte.

| | **TCP** | **UDP** |
|---|---|---|
| Conexão | **Sim** | Não |
| Garante entrega e ordem | **Sim** | Não |
| Controla o fluxo | Sim | Não |
| Cabeçalho | 20 bytes ou mais | **8 bytes** |
| Uso | Web, e-mail, arquivos | Voz, vídeo ao vivo, DNS |

**Aperto de mão em três passos** (*three-way handshake*):

```text
Cliente --SYN------> Servidor
Cliente <--SYN+ACK-- Servidor
Cliente --ACK------> Servidor
```

> [!ATENCAO]
> **SYN flood:** o atacante manda muitos SYN e **nunca** envia o ACK final. O servidor esgota os recursos com conexões pela metade.

## 3. ARP

**O que é:** descobre o **MAC** de quem tem certo **IP** na rede local.

- **Pergunta** (*request*): em **broadcast**, para `FF:FF:FF:FF:FF:FF`.
- **Resposta** (*reply*): direto para quem perguntou.
- `arp -a` mostra a tabela guardada.

> [!PEGADINHA]
> A **tabela ARP** (IP e MAC) fica em computadores e roteadores. O **switch** tem a **tabela MAC** (MAC e porta).

No IPv6 não há ARP: quem faz esse papel é o **NDP**, com ICMPv6.

## 4. DNS

**O que é:** a agenda da internet. Traduz nome em IP, de forma distribuída e hierárquica.

| Registro | Guarda |
|---|---|
| **A** | Nome para **IPv4** |
| **AAAA** | Nome para **IPv6** |
| **CNAME** | **Apelido** que aponta para outro **nome** |
| **MX** | Servidor de **e-mail** |
| **NS** | Servidores **responsáveis** pelo domínio |
| **PTR** | IP para nome (reverso) |
| **TXT** | Texto, como SPF e DKIM |

- **Recursivo:** pergunta por você até achar.
- **Autoritativo:** **tem a resposta oficial** do domínio.

## 5. IPsec

**O que é:** segurança na **camada de rede**, base de muitas VPNs.

| Parte | Oferece |
|---|---|
| **AH** | Integridade e autenticidade, **sem cifrar** |
| **ESP** | O mesmo e **confidencialidade** |
| **IKE** | Negocia as **chaves** (UDP 500 e 4500) |

| Modo | Protege | Uso |
|---|---|---|
| **Transporte** | Só os **dados** | Entre dois computadores |
| **Túnel** | O **pacote inteiro**, com novo cabeçalho | Entre duas redes |

## 6. HTTP e LDAP

**O que é:** os dois que faltam do edital.

- **HTTP:** não guarda estado entre pedidos. HTTP/2 junta pedidos em uma conexão. **HTTP/3** usa **QUIC sobre UDP**.
- **LDAP:** lê diretórios em árvore.

```text
CN=Ana,OU=Agencias,DC=banco,DC=local
CN = nome   OU = unidade   DC = parte do domínio
```

# Questões

### FCC 2022 | TRT 14ª Região, Analista Judiciário, Tecnologia da Informação, questão 54

Sobre o protocolo ARP em redes IPv4 e o encaminhamento pelo switch, é correto afirmar:

I. A mensagem ARP request utiliza o endereço de destino FF-FF-FF-FF-FF-FF.
II. Os switches encaminham as mensagens ARP request por todas as suas interfaces, menos por aquela de recebimento.
III. Os switches constroem uma tabela ARP que associa o endereço do dispositivo de origem com a interface conectada.
IV. Para limpar a tabela ARP no Windows, deve ser executado o comando netsh interface ip delete arpcache.

Está correto o que se afirma APENAS em

(A) I.
(B) III.
(C) I e III.
(D) I, II e IV.
(E) II, III e IV.
Gabarito: D
Comentário: I, II e IV estão certas. A III erra porque o switch monta a tabela MAC (endereço e porta), não a tabela ARP.

### FGV 2024 | TJ-RR, Analista Judiciário, Infraestrutura de Tecnologia da Informação, questão 51

Com relação aos protocolos de redes de computadores, analise as afirmativas a seguir.

I. O DHCP (Dynamic Host Configuration Protocol) é um protocolo cliente-servidor que permite que um host obtenha um endereço IP (Internet Protocol) automaticamente.
II. Ao contrário do TCP (Transmission Control Protocol), o UDP (User Datagram Protocol) não é orientado a conexões.
III. O SMTP (Simple Mail Transfer Protocol) permite que um servidor de correio eletrônico atue ora como cliente ora como servidor.

Está correto o que se afirma em

(A) II, apenas.
(B) I e II, apenas.
(C) I e III, apenas.
(D) II e III, apenas.
(E) I, II e III.
Gabarito: E
Comentário: as três estão certas. O servidor SMTP age como cliente quando repassa a mensagem ao próximo servidor e como servidor quando recebe.

### FCC 2022 | TRT 23ª Região, Analista Judiciário, Tecnologia da Informação, questão 60

Um Analista necessitou realizar uma transferência de arquivos, mas, posteriormente, verificou que a porta TCP que ele havia pensado usar para a transferência se referia, na verdade, a uma porta IMAP (simples). As portas que ele deve usar para a transferência FTP (control) e para o IMAP são, corretamente e respectivamente:

(A) 36 e 143.
(B) 22 e 165.
(C) 21 e 143.
(D) 90 e 165.
(E) 91 e 166.
Gabarito: C
Comentário: controle do FTP na 21 e IMAP simples na 143. O IMAP com TLS seria 993.

### FGV 2024 | TJ-MS, Analista de Sistemas Computacionais, Analista de Segurança de TI, questão 36

Um servidor sofreu um ataque de DDOS (ataque distribuído de negação de serviço) por inundação SYN (SYN flooding), levando-o a negar as solicitações lícitas por falta de recursos disponíveis. Sobre o método de inundação SYN utilizado no ataque sofrido, é correto afirmar que:

(A) utilizou a sequência completa de three-way handshake no estabelecimento da conexão TCP;
(B) utilizou a sequência completa de three-way handshake no estabelecimento da conexão UDP;
(C) não foi recebido o pacote ACK no three-way handshake para estabelecimento da conexão TCP;
(D) não foi recebido o pacote ACK no three-way handshake para estabelecimento da conexão UDP;
(E) as conexões completamente estabelecidas no three-way handshake foram recicladas para liberar recursos do servidor.
Gabarito: C
Comentário: o ataque para no meio do aperto de mão: o ACK final nunca chega. UDP não tem handshake, o que elimina B e D.

### FGV 2024 | TRF 1ª Região, Analista Judiciário, Segurança da Informação, questão 61

Ao analisar a estrutura de DNS de uma determinada empresa, foi identificado que a organização possui hospedeiros acessíveis publicamente na Internet, como servidores Web e servidores de correio. Esses hospedeiros devem fornecer registros DNS publicamente acessíveis que mapeiem os nomes dos hospedeiros para endereços IP. A classe de servidor DNS responsável por essas funções é o servidor DNS:

(A) raiz;
(B) recursivo;
(C) autoritativo;
(D) de alto nível;
(E) encaminhamento.
Gabarito: C
Comentário: quem publica os registros oficiais de um domínio é o servidor autoritativo. O recursivo apenas busca a resposta para o cliente.

### FGV 2022 | TJDFT, Analista Judiciário, Suporte em Tecnologia da Informação, questão 42

Andréa administra o DNS (Domain Name System) do órgão onde trabalha e precisa gerenciar vários registros de domínio para um endereço único de domínio. De forma a permitir esse tipo de apontamento, Andréa configurou um registro CNAME, apontando-o para o:

(A) nome real do hospedeiro;
(B) endereço IP do hospedeiro;
(C) endereço IP do servidor DNS autoritativo daquele registro;
(D) nome do cliente DNS utilizado na consulta;
(E) nome do servidor DNS autoritativo daquele registro.
Gabarito: A
Comentário: o CNAME é um apelido e aponta para outro nome, o real (canônico). Quem aponta para IP é o registro A ou AAAA.

### FCC 2018 | TRT 6ª Região, Analista Judiciário, Tecnologia da Informação, questão 54

Com a introdução e uso do IPv6, o DNS se tornou extremamente importante para facilitar o acesso aos recursos da internet. Dentre os tipos de registro DNS, o utilizado para vincular um domínio ou subdomínio a um endereço IPv6 é o

(A) AFSDB.
(B) AAAA.
(C) CNAME.
(D) A.
(E) SOA.
Gabarito: B
Comentário: o AAAA liga nome a IPv6. O nome lembra que o endereço tem quatro vezes o tamanho do IPv4, do registro A.

### FGV 2026 | Dataprev, Analista de TI, Arquitetura, Engenharia e Sustentação Tecnológica, questão 43

Um administrador de sistemas está configurando as políticas de segurança de um novo firewall de borda, que protegerá o ambiente de servidores de uma nuvem híbrida. Para garantir o gerenciamento seguro da infraestrutura e o funcionamento correto dos serviços dependentes, o administrador precisa criar regras de liberação de tráfego baseadas nas portas e nos protocolos da camada de aplicação responsáveis pela administração remota e pela resolução de nomes. Sobre os protocolos que serão utilizados na manutenção do ambiente, analise as afirmativas a seguir.

I. O protocolo SSH, utilizado para acesso remoto seguro via linha de comando, opera, por padrão, sobre o protocolo TCP na porta 22, substituindo o obsoleto Telnet ao criptografar todo o tráfego da sessão.
II. O protocolo RDP, empregado na administração remota de servidores via interface gráfica, utiliza como padrão a porta TCP 3389, podendo também empregar a porta UDP 3389 como transporte complementar, melhorando a responsividade da seção em redes com maior latência.
III. O protocolo DNS, responsável pela resolução de nomes no ambiente, realiza suas consultas padrão de clientes operando de forma exclusiva sobre o protocolo TCP na porta 80, ou alternativamente na porta 8080.

Está correto o que se afirma em

(A) I, apenas.
(B) I e II, apenas.
(C) I e III, apenas.
(D) II e III, apenas.
(E) I, II e III.
Gabarito: B
Comentário: I e II estão certas. A III erra porque o DNS usa a porta 53, com UDP nas consultas comuns. A 80 é do HTTP.

### Inédita

O banco vai interligar a rede da matriz à de uma filial pela internet, usando IPsec entre os dois roteadores. É preciso cifrar os dados e também esconder os endereços IP internos.

A combinação adequada é

(A) AH em modo transporte.
(B) AH em modo túnel.
(C) ESP em modo transporte.
(D) IKE sem ESP nem AH.
(E) ESP em modo túnel.
Gabarito: E
Comentário: só o ESP cifra. E só o modo túnel protege o pacote original inteiro, incluindo os IPs internos, com um novo cabeçalho por fora.

### Inédita

Uma aplicação corporativa precisa consultar usuários e grupos em um diretório centralizado, com a comunicação protegida por TLS desde o início da conexão.

O protocolo e a porta padrão são

(A) LDAP na porta 389.
(B) IMAPS na porta 993.
(C) DNS na porta 53.
(D) LDAPS na porta 636.
(E) SNMP na porta 161.
Gabarito: D
Comentário: diretório é LDAP. Com TLS desde o início, é LDAPS na 636. A 389 é a porta do LDAP comum.
