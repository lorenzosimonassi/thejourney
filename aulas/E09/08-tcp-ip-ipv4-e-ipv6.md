---
topico: 853d5c6b73a92e3c
menu: TCP/IP e IPv6
titulo: Arquitetura TCP/IP, IPv4 e IPv6
---
## O que focar

1. **Camadas:** qual protocolo mora em cada uma.
2. **Sub-redes:** dividir um bloco e contar hosts.
3. **IPv6:** abreviar endereço e o que mudou no cabeçalho.

## 1. Camadas

**O que é:** a divisão do trabalho da rede em andares. O **OSI** tem 7 e o **TCP/IP** tem 4.

| OSI | TCP/IP | Exemplos |
|---|---|---|
| 7 Aplicação, 6 Apresentação, 5 Sessão | **Aplicação** | HTTP, DNS, SMTP, SSH |
| 4 Transporte | **Transporte** | **TCP, UDP** |
| 3 Rede | **Internet** (ou Rede) | **IP, ICMP, IPsec** |
| 2 Enlace, 1 Física | **Acesso à rede** | Ethernet, Wi-Fi |

| Camada | Nome do pacote de dados |
|---|---|
| Transporte | Segmento |
| Rede | Pacote (datagrama) |
| Enlace | **Quadro** |
| Física | Bits |

> [!PEGADINHA]
> Alguns autores usam **5 camadas** no TCP/IP, separando Enlace e Física. Na prova, o padrão é **quatro**.

## 2. Endereço IPv4

**O que é:** **32 bits**, em quatro números de 0 a 255. A **máscara** diz quantos bits são da rede.

```text
192.168.10.0/24
24 bits de rede | 8 bits de host
2^8 = 256 endereços - 2 = 254 hosts
```

Perdem-se dois: o primeiro é a **rede** e o último é o **broadcast**.

| Prefixo | Máscara | Endereços | Hosts |
|---|---|---|---|
| /24 | 255.255.255.0 | 256 | 254 |
| /25 | 255.255.255.128 | 128 | 126 |
| /26 | 255.255.255.192 | 64 | 62 |
| /27 | 255.255.255.224 | 32 | 30 |
| /28 | 255.255.255.240 | 16 | 14 |
| /30 | 255.255.255.252 | 4 | 2 |

**Faixas privadas:** `10.0.0.0/8`, `172.16.0.0/12` e `192.168.0.0/16`.

## 3. Dividir em sub-redes

**O que é:** pegar bits de host e transformar em bits de rede.

> [!EXEMPLO]
> Dividir um `/24` em 4 partes iguais: 4 = 2², então somam-se **2 bits** e vira `/26`. Cada parte tem 64 endereços: começam em **0, 64, 128 e 192**.

> [!DECORE]
> Cada bit a mais no prefixo **dobra** as sub-redes e **corta pela metade** os endereços.

## 4. NAT e PAT

**O que é:** trocar o IP privado por um público na saída para a internet.

| Tipo | Relação |
|---|---|
| **NAT estático** | **1 para 1**, fixo. Bom para publicar um servidor |
| **NAT dinâmico** | Usa um grupo de IPs públicos |
| **PAT** (NAT *overload*) | **Muitos para 1**, diferenciados pela **porta** |

## 5. IPv6

**O que é:** a versão com **128 bits**, criada porque os endereços IPv4 acabaram.

```text
2001:0db8:0000:0000:0000:0000:0000:0053
corta zeros à esquerda  ->  2001:db8:0:0:0:0:0:53
um grupo de zeros vira :: -> 2001:db8::53
```

> [!PEGADINHA]
> O `::` só pode aparecer **uma vez** no endereço.

| | IPv4 | IPv6 |
|---|---|---|
| Tamanho | 32 bits | **128 bits** |
| Cabeçalho | Variável (20 a 60 bytes) | **Fixo, 40 bytes** |
| Broadcast | Sim | **Não**: usa *multicast* |
| Quem fragmenta | Origem e roteadores | **Só a origem** |
| Checksum no cabeçalho | Sim | **Não** |

| Campo do IPv6 | Equivale no IPv4 |
|---|---|
| ***Hop Limit*** | TTL |
| ***Next Header*** | Protocol |
| ***Traffic Class*** | ToS |
| ***Payload Length*** | Tamanho dos dados após o cabeçalho |

**Convivência:** **pilha dupla** (os dois juntos), **túnel** (um dentro do outro) e **tradução** (NAT64).

> [!DECORE]
> `fe80::/10` só vale no enlace local. `2000::/3` é o endereço global, da internet.

# Questões

### FGV 2024 | TJ-MS, Analista de Sistemas Computacionais, Analista de Infraestrutura de Redes, questão 30

A administradora de rede Claudia recebeu um bloco de endereços IP no formato CIDR para uma nova sub-rede. O bloco de endereços CIDR atribuído é 192.168.10.0/24. Claudia precisa dividir esse bloco de endereços em quatro sub-redes menores para atender às necessidades específicas da organização. Considerando que se precise ocupar todo o bloco de endereços e que a quantidade de endereços IP deve ser igual, os novos prefixos CIDR de cada sub-rede resultante após a subdivisão serão:

(A) 192.168.10.0/26, 192.168.10.64/26, 192.168.10.128/26 e 192.168.10.192/26;
(B) 192.168.10.0/27, 192.168.10.32/27, 192.168.10.64/27 e 192.168.10.96/27;
(C) 192.168.10.0/28, 192.168.10.16/28, 192.168.10.32/28 e 192.168.10.48/28;
(D) 192.168.10.0/29, 192.168.10.8/29, 192.168.10.16/29 e 192.168.10.24/29;
(E) 192.168.10.0/30, 192.168.10.4/30, 192.168.10.8/30 e 192.168.10.12/30.
Gabarito: A
Comentário: quatro partes pedem 2 bits a mais, então /24 vira /26. Cada sub-rede tem 64 endereços: 0, 64, 128 e 192. As outras opções não ocupam o bloco todo.

### FGV 2021 | Banestes, Analista em TI, Suporte e Infraestrutura, questão 49

Sérgio trabalha como administrador de redes em uma entidade financeira e precisa segmentar os endereços de rede de sua nova filial com o mínimo de desperdício de endereços IP (Internet Protocol). A filial possui 3 departamentos (Recursos Humanos, Integração e Financeiro), que necessitarão, respectivamente, de 1.024, 256 e 8 endereços. Sabe-se que existem 2.048 endereços disponíveis e que o endereçamento IP se inicia em 10.9.0.0. Para segmentar a rede, Sérgio deve dividir os endereços pelos departamentos em:

(A) Recursos Humanos 10.9.0.0 – 10.9.3.255 com máscara de subnet 255.255.252.0, na Integração 10.9.4.0 – 10.9.5.255 com máscara de subnet 255.255.254.0 e no Financeiro 10.9.6.0 – 10.9.6.7 com máscara de subnet 255.255.255.248;
(B) Recursos Humanos 10.9.0.0 – 10.9.3.255 com máscara de subnet 255.255.252.0, na Integração 10.9.4.0 – 10.9.4.255 com máscara de subnet 10.9.4.0/24 e no Financeiro 10.9.5.0 – 10.9.5.255 com máscara de subnet 255.255.255.0;
(C) Recursos Humanos 10.9.0.0 – 10.9.4.255 com máscara de subnet 255.255.252.0, na Integração 10.9.5.0 – 10.9.5.255 com máscara de subnet 255.255.255.0 e no Financeiro 10.9.6.0 – 10.9.6.7 com máscara de subnet 255.255.255.248;
(D) Recursos Humanos 10.9.0.0 – 10.9.4.255 com máscara de subnet 10.9.0.0/24, na Integração 10.9.5.0 – 10.9.5.255 com máscara de subnet 10.9.4.0/24 e no Financeiro 10.9.6.0 – 10.9.6.7 com máscara de subnet 255.255.255.248;
(E) Recursos Humanos 10.9.0.0 – 10.9.3.255 com máscara de subnet 255.255.252.0, na Integração 10.9.4.0 – 10.9.4.255 com máscara de subnet 10.9.4.0/24 e no Financeiro 10.9.5.0 – 10.9.5.7 com máscara de subnet 255.255.255.248.
Gabarito: E
Comentário: 1.024 endereços são um /22 (de 10.9.0.0 a 10.9.3.255), 256 são um /24 e 8 são um /29. A letra A reserva 512 endereços para a Integração e desperdiça metade.

### FGV 2022 | TJDFT, Analista Judiciário, Suporte em Tecnologia da Informação, questão 36

A arquitetura TCP/IP é um conjunto de protocolos de comunicação entre computadores, e seu modelo de referência se divide em algumas camadas.

Os protocolos e técnicas pertencentes à camada de rede são:

(A) TCP e UDP;
(B) TCP e IP;
(C) IP, ICMP e NAT;
(D) IP, IPSec, ICMP e SSH;
(E) UDP, HTTP e NAT.
Gabarito: C
Comentário: IP, ICMP e NAT atuam na camada de rede. TCP e UDP são de transporte. SSH e HTTP são de aplicação.

### FCC 2022 | TRT 14ª Região, Analista Judiciário, Tecnologia da Informação, questão 57

Sobre o cabeçalho IPv6,

(A) tem tamanho variável.
(B) o campo Options é utilizado para adicionar informações de controle para autenticação e criptografia.
(C) o campo Next Header desempenha função semelhante ao campo Protocol do IPv4, apenas a posição foi alterada.
(D) os campos de endereço de origem e destino possuem 32 bits.
(E) o campo Identification é usado em conjunto com o campo Fragment Offset para controle de fragmentação pelos roteadores.
Gabarito: C
Comentário: o Next Header diz o que vem depois do cabeçalho, como o Protocol do IPv4. O cabeçalho IPv6 é fixo, o endereço tem 128 bits e roteadores não fragmentam.

### FCC 2022 | TRT 22ª Região, Analista Judiciário, Tecnologia da Informação, questão 56

Em endereços IPv6, sequências do tipo 0:0:0, por exemplo, podem ser omitidas, pois o computador saberá que o intervalo ocul- tado é composto por sequências de zero. Entretanto, essa ocultação não poderá acontecer mais de uma vez no mesmo endereço em pontos não sequenciais. Assim, omitindo-se os espaços com 0, o endereço IPv6 FF00:4623:0:0:0:0:0:53 poderá ser escrito corretamente na forma

(A) FF00:4623::::::53
(B) FF00:4623:053
(C) FF00:4623:(5)0:53
(D) FF00:4623::53
(E) FF00:4623:0::::53
Gabarito: D
Comentário: a sequência de zeros vira `::`, uma única vez. Três ou mais dois-pontos seguidos não existem.

### FCC 2022 | TRT 22ª Região, Analista Judiciário, Tecnologia da Informação, questão 57

No cabeçalho IPv6, o Hop Limit

(A) identifica e delimita pacotes que pertencem ou não ao mesmo fluxo de dados.
(B) indica a quantidade limite de repetidores pelos quais o pacote pode passar. Caso a exceda, o pacote é desmembrado.
(C) indica a quantidade máxima de roteadores pelos quais o pacote pode passar. Caso exceda o limite, o pacote é descartado.
(D) informa o tamanho limite do pacote em bytes.
(E) indica a qual classe o pacote de dados pertence, podendo limitar sua prioridade.
Gabarito: C
Comentário: cada roteador diminui 1 do Hop Limit. Ao chegar a zero, o pacote é descartado. É o antigo TTL.

### FCC 2018 | TRT 6ª Região, Analista Judiciário, Tecnologia da Informação, questão 53

Um provedor de internet recebeu um bloco /32 de endereços IPv6 para ser utilizado internamente e com os seus clientes. Para melhorar a organização e o gerenciamento, o administrador da rede do provedor decidiu criar sub-redes /38. Nessa configuração, a máxima quantidade de sub-redes é de

(A) 32.
(B) 16.
(C) 128.
(D) 64.
(E) 48.
Gabarito: D
Comentário: de /32 para /38 são 6 bits a mais. 2 elevado a 6 dá 64 sub-redes.

### FCC 2025 | TRT 15ª Região, Analista Judiciário, Tecnologia da Informação, questão 46

Um Analista de rede precisa configurar a técnica Network Address Translation (NAT) em um roteador para atender à comunicação de um Tribunal nos seguintes cenários:

- Um servidor interno com IP privado deve ser acessado de fora da rede usando um IP público fixo.
- Endereços IP privados de uma rede interna devem compartilhar um único IP público para acesso à internet, diferenciando as conexões por portas.

Com base nesses cenários, o Analista deve configurar o roteador, respectivamente, com

(A) Inside Static NAT para o servidor interno e Port Address Translation (PAT) para acesso à internet.
(B) Outside Static NAT para o servidor interno e Inside Static NAT para acesso à internet.
(C) PAT sobrecarregado para o servidor interno e Outside Static NAT para acesso à internet.
(D) Inside Static NAT para mapear o dispositivo externo e PAT sobrecarregado para o servidor interno.
(E) PAT para todas as configurações.
Gabarito: A
Comentário: servidor publicado em IP fixo é NAT estático. Muitos usuários em um IP só, separados por porta, é PAT.

### FGV 2026 | Dataprev, Analista de Processamento, questão 42

Um analista de rede está realizando o troubleshooting de um serviço corporativo que tem apresentado falhas intermitentes de comunicação entre os usuários da matriz e os servidores alocados em uma nuvem pública. Para isolar o problema de forma estruturada, realizar a análise de tráfego e identificar em qual etapa a falha ocorre, o analista utiliza a abordagem em camadas do modelo OSI (Open Systems Interconnection). Sobre os conceitos e funções das camadas do modelo OSI, assinale a afirmativa correta.

(A) A camada de Enlace de Dados é responsável por realizar o roteamento dos pacotes por meio da determinação da melhor rota lógica entre redes distintas, utilizando os endereços IP de origem e destino.
(B) A camada de Aplicação tem a função de fornecer serviços de comunicação diretamente aos processos de aplicação do usuário, abarcando os protocolos de alto nível necessários para tarefas como a navegação na web.
(C) A camada Física define as especificações elétricas, mecânicas e funcionais dos cabos e interfaces, possuindo uma divisão dos seus dados nas subcamadas lógicas LLC (Logical Link Control) e MAC (Media Access Control).
(D) A camada de Sessão representa o nível mais alto da arquitetura e provê a interface de comunicação definitiva para os programas de rede, abrigando diretamente os protocolos de serviço como o HTTP, SMTP e FTP.
(E) A camada de Transporte é responsável pela comutação de quadros (frames) com base no endereço físico (MAC), sendo também a camada onde operam nativamente os switches não gerenciáveis de rede local para a comutação de frames.
Gabarito: B
Comentário: a camada de Aplicação atende diretamente os programas do usuário. Roteamento é da camada de Rede, e LLC e MAC ficam no Enlace.

### Inédita

Uma agência precisa de uma sub-rede para 50 computadores, com o mínimo de desperdício de endereços IPv4.

O prefixo adequado é

(A) /24.
(B) /25.
(C) /27.
(D) /28.
(E) /26.
Gabarito: E
Comentário: o /26 tem 64 endereços e 62 hosts. O /27 só atende 30, e o /25 reservaria 126, mais que o dobro do necessário.
