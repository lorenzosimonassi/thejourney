---
topico: fe550b6e1a53af60
menu: E-mail, DHCP e VPN
titulo: Serviços de e-mail, DHCP, proxy e VPN
---
## O que focar

1. **E-mail:** SMTP envia, POP3 e IMAP recebem.
2. **DHCP:** as quatro mensagens (DORA).
3. **Proxy direto × reverso** e os tipos de **VPN**.

## 1. E-mail

**O que é:** vários programas em sequência levam a mensagem.

```text
Ana --SMTP--> servidor de Ana --SMTP--> servidor de Bia --IMAP/POP3--> Bia
```

| Protocolo | Papel | Porta | Com TLS |
|---|---|---|---|
| **SMTP** | **Enviar**, também entre servidores | 25, 587 | 465 |
| **POP3** | **Baixar** para o aparelho | 110 | **995** |
| **IMAP** | **Sincronizar** com o servidor | 143 | **993** |

**Contra falsificação de remetente**, três registros no DNS:

| Nome | Responde |
|---|---|
| **SPF** | **Quais servidores** podem enviar pelo domínio? |
| **DKIM** | A mensagem tem **assinatura** válida? |
| **DMARC** | O que fazer se **falhar**? Nada, quarentena ou rejeitar |

> [!PEGADINHA]
> O SMTP aparece **duas vezes** no caminho: do usuário para o servidor **e** de servidor para servidor.

## 2. DHCP

**O que é:** entrega IP, máscara, gateway e DNS **automaticamente**.

```text
Cliente --DISCOVER--> todos      "Há algum servidor?"
Cliente <--OFFER----- servidor   "Tenho este IP"
Cliente --REQUEST---> todos      "Quero esse"
Cliente <--ACK------- servidor   "É seu por 8 horas"
```

- UDP: servidor na **67**, cliente na **68**.
- No início o cliente não tem IP: a origem é **0.0.0.0** e o destino é **255.255.255.255**.

| Alocação | Como é |
|---|---|
| **Dinâmica** | IP **emprestado** por um tempo (*lease*) |
| **Automática** | IP **permanente**, escolhido pelo servidor |
| **Manual** (reserva) | O **administrador** define o IP para aquele MAC |

**Relay:** encaminha os pedidos quando o servidor está em **outra rede**, pois broadcast não passa pelo roteador.

> [!DECORE]
> **DORA:** *Discover, Offer, Request, Ack*.

## 3. Web proxy

**O que é:** um intermediário nas conexões web.

| | **Proxy direto** | **Proxy reverso** |
|---|---|---|
| Fica na frente de | **Usuários** | **Servidores** |
| Protege / representa | Quem **acessa** | Quem **publica** |
| Uso | Filtrar sites, cache, registrar acessos | Balancear, TLS, esconder servidores |
| Exemplo | **Squid** (porta 3128) | **Nginx**, Apache, HAProxy |

**Transparente:** intercepta sem configurar o navegador.

## 4. VPN

**O que é:** um **túnel cifrado** por uma rede pública.

| Tipo | Liga |
|---|---|
| **Site-to-site** | **Rede a rede** (matriz e agência) |
| **Acesso remoto** | **Pessoa à rede** (home office) |

| Tecnologia | Camada | Detalhe |
|---|---|---|
| **IPsec** | Rede | Comum entre sites |
| **SSL/TLS VPN** | Acima do transporte | Funciona até pelo **navegador**, na porta 443 |
| **WireGuard** | Rede | Moderna e simples, sobre UDP |

**Split tunneling:** só o tráfego da empresa passa pela VPN. Economiza banda, mas o resto navega **sem** a proteção corporativa.

## 5. Acesso remoto seguro

**O que é:** as boas práticas em torno da VPN.

- **MFA** obrigatório.
- Conferir a **saúde do dispositivo** antes de liberar.
- **Bastion** (servidor de salto) para administradores.
- **Nunca** expor RDP ou SSH direto na internet.
- **ZTNA:** libera **uma aplicação**, não a rede toda.

> [!ATENCAO]
> VPN protege o **caminho**. Se o notebook estiver infectado, o malware viaja pelo túnel cifrado.

# Questões

### FCC 2025 | TRT 1ª Região, Analista Judiciário, Tecnologia da Informação, questão 51

O serviço de e-mail permite a troca de mensagens eletrônicas entre usuários através de redes de computadores. Envolvem componentes como clientes de e-mail, servidores de envio

(A) SMTP e servidores de recebimento POP3/IMAP.
(B) SMTP/POP3 e servidores de recebimento IMAP.
(C) POP3 e servidores de recebimento IMAP/SMTP.
(D) IMAP e servidores de recebimento POP3/SMTP.
(E) POP3/IMAP e servidores de recebimento SMTP.
Gabarito: A
Comentário: SMTP envia, POP3 e IMAP recebem. As outras opções misturam os papéis.

### FGV 2024 | TJ-MS, Analista de Sistemas Computacionais, Analista de Segurança de TI, questão 26

Ao examinar o funcionamento do servidor de correio eletrônico e os protocolos empregados na transmissão de mensagens, é correto afirmar que o SMTP:

(A) é um protocolo de recuperação de informações;
(B) utiliza conexões não persistentes ao transferir arquivos;
(C) restringe o corpo, e não apenas o cabeçalho, de todas as mensagens de correio ao simples formato ASCII de 8 bits;
(D) permite, em geral, o diálogo direto entre o agente de usuário do remetente e o servidor do correio do destinatário;
(E) é utilizado, também, para transferir correspondência do agente de usuário remetente para o servidor de correio remetente.
Gabarito: E
Comentário: o SMTP leva a mensagem do usuário ao servidor dele e, depois, ao servidor do destinatário. O remetente não fala direto com o servidor de destino.

### FCC 2018 | TRT 6ª Região, Analista Judiciário, Tecnologia da Informação, questão 55

No serviço de e-mail na internet, os clientes podem acessar e buscar e-mails no servidor utilizando os protocolos POP3 ou IMAP4, que originalmente não possuem recursos de segurança. Uma forma de aprimorar a segurança é utilizar os protocolos POP3 e IMAP4 sobre SSL que são mapeados, respectivamente, nas Portas TCP de números

(A) 110 e 443.
(B) 443 e 143.
(C) 366 e 547.
(D) 995 e 993.
(E) 465 e 989.
Gabarito: D
Comentário: com SSL/TLS, POP3 usa a 995 e IMAP a 993. A 110 e a 143 são as versões sem proteção.

### FGV 2024 | TRF 1ª Região, Analista Judiciário, Segurança da Informação, questão 56

Ao conectar uma máquina a uma rede, foram observadas as seguintes etapas no processo de configuração automática de endereço IP via DHCP:

I. o cliente DHCP envia a primeira mensagem dentro de um pacote UDP para a porta 67;
II. o servidor DHCP que recebe essa mensagem responde ao cliente com uma mensagem, transmitida por difusão para todos os nós presentes na sub-rede, utilizando o endereço IP de transmissão 255.255.255.255;
III. o cliente DHCP recém-conectado escolhe uma dentre uma ou mais ofertas recebidas do servidor e responde com uma mensagem, repetindo os parâmetros de configuração oferecidos;
IV. para finalizar, o servidor responde à mensagem de requisição DHCP do cliente, confirmando os parâmetros requisitados.

Com base na descrição acima, a alternativa que identifica corretamente as mensagens citadas, respectivamente, nos itens I e III é:

(A) DHCPACK e DHCPREQUEST;
(B) DHCPACK e DHCPCHOOSE;
(C) DHCPDHELLO e DHCPOFFER;
(D) DHCPDISCOVER e DHCPCHOOSE;
(E) DHCPDISCOVER e DHCPREQUEST.
Gabarito: E
Comentário: a primeira mensagem é o DISCOVER e a escolha do cliente é o REQUEST. As do servidor são OFFER e ACK. "DHCPCHOOSE" não existe.

### FGV 2024 | TJ-RR, Analista Judiciário, Infraestrutura de Tecnologia da Informação, questão 40

Um pacote egresso da interface de rede de um Computador Pessoal (PC - *Personal Computer*) foi capturado por um *sniffer* de rede; suas principais informações são apresentadas pela tabela abaixo.

| Tipo de Informação | Informação de Origem | Informação de Destino |
|---|---|---|
| Ethernet II (MAC) | 00:1a:cf:32:8e:cf | ff:ff:ff:ff:ff:ff |
| Internet Protocol v4 (IPv4) | 0.0.0.0 | 255.255.255.255 |
| User Datagram Protocol (Porta) | 68 | 67 |
| Dynamic Host Configuration Protocol | DHCP Discover | |

Sobre essa captura, avalie as afirmativas a seguir.

I. Trata-se de uma consulta inerente ao processo de configuração dinâmica de informações de rede, como IP, máscara de rede, default gateway etc., solicitada pelo PC ao servidor DHCP que possui endereço físico ff:ff:ff:ff:ff:ff.
II. O MAC do PC é o 00:1a:cf:32:8e:cf.
III. Caso haja retorno do servidor DHCP à esta consulta, as informações de MAC, IPv4 e Porta retornarão com suas posições invertidas, as que estão na origem estarão no destino e vice versa.

Está correto o que se afirma em

(A) I, apenas.
(B) II, apenas.
(C) III, apenas.
(D) I e II, apenas.
(E) II e III, apenas.
Gabarito: B
Comentário: só a II está certa. O endereço ff:ff:ff:ff:ff:ff é broadcast, não o MAC do servidor. Na resposta, a origem será o IP e o MAC reais do servidor.

### FGV 2024 | TJ-MS, Analista de Sistemas Computacionais, Analista de Suporte de TI, questão 31

O administrador de redes de um determinado órgão implementou o serviço de DHCP (Dynamic Host Configuration Protocol) para alocar os endereços IP para as estações de trabalho gerenciadas. A opção pelo uso do DHCP foi motivada pela facilidade na gerência e na mobilidade de dispositivos entre as diversas redes existentes. Sobre os mecanismos de alocação de endereços IP suportados pelo DHCP, é correto afirmar que:

(A) na alocação automática, é associado um endereço IP ao cliente por um período limitado de tempo;
(B) na alocação dinâmica, é associado um endereço IP permanente ao cliente;
(C) na alocação manual, o endereço IP é atribuído pelo administrador da rede e o DHCP é usado simplesmente para transmiti-lo ao cliente;
(D) a alocação automática, permite a reutilização de um endereço IP que não é mais necessário pelo cliente ao qual foi atribuído;
(E) o DHCP não suporta alocação manual de endereços IP.
Gabarito: C
Comentário: na manual, o administrador define o IP e o DHCP só entrega. As letras A e B trocam automática (permanente) com dinâmica (por tempo).

### FCC 2022 | TRT 22ª Região, Técnico Judiciário, Tecnologia da Informação, questão 56

Frequentemente, nem todos os funcionários de uma organização têm acesso a um laptop corporativo que possam usar para trabalhar em casa. Em 2020, as organizações enfrentaram o problema de não terem equipamento suficiente para seus funcionários. Nessas circunstâncias, muitas vezes, recorreu-se ao uso de um dispositivo privado (PC, laptop, tablet, celular) com navegador compatível com HTML5, que é usado para acessar a página de login da organização, protegida por senha. Nesses casos, dentre os tipos de VPN, as empresas utilizaram, principalmente, a

(A) Public Indoor VPN.
(B) Personal xTranet VPN.
(C) VPN End-to-End.
(D) SSL VPN.
(E) SSH xTernal VPN.
Gabarito: D
Comentário: se basta um navegador, é SSL VPN. O IPsec normalmente pede um programa cliente ou configuração no equipamento.

### FGV 2024 | TJ-MS, Analista de Sistemas Computacionais, Analista de Governança, questão 35

O analista Bruno deseja acessar a rede corporativa do Tribunal de Justiça a partir da sua residência. Para isso, ele planeja utilizar a VPN (Rede Virtual Privada) fornecida pelo Tribunal. Em relação ao acesso de Bruno, é correto afirmar que:

(A) a VPN permite a ocultação do endereço IP do usuário e a criptografia dos seus dados pessoais;
(B) é necessária uma infraestrutura de fibra óptica até a residência de Bruno;
(C) a VPN utiliza o IPSec para criptografar seu endereço IP, mas os dados trafegam em claro;
(D) ele pode acessar a rede corporativa sem autenticação e navegar anonimamente na internet sem deixar rastros de suas atividades;
(E) é necessário um equipamento de firewall na sua residência para permitir o acesso.
Gabarito: A
Comentário: a VPN cifra os dados e esconde o IP real de quem acessa a rede. Exige autenticação e funciona com qualquer internet.

### Inédita

O portal do banco é atendido por cinco servidores internos. Um intermediário recebe as conexões da internet, cuida do TLS, distribui os pedidos e não revela os endereços dos servidores.

Esse intermediário é um

(A) proxy direto.
(B) proxy transparente.
(C) relay DHCP.
(D) proxy reverso.
(E) servidor DNS recursivo.
Gabarito: D
Comentário: ele fica na frente dos servidores e os representa: proxy reverso. O direto fica na frente dos usuários internos.

### Inédita

Funcionários em home office usam VPN. Só o tráfego destinado aos sistemas do banco passa pelo túnel, e o restante sai direto pela internet de casa.

A configuração descrita e seu principal risco são

(A) site-to-site e falta de criptografia.
(B) proxy direto e perda de cache.
(C) DHCP relay e conflito de endereços.
(D) bastion e exposição do RDP.
(E) split tunneling e navegação fora dos controles corporativos.
Gabarito: E
Comentário: dividir o tráfego é split tunneling. Alivia o link do banco, mas o que sai direto não passa pelos filtros da empresa.
