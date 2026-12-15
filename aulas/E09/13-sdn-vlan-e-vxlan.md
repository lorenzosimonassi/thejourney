---
topico: e2df0c478d0724ed
menu: SDN, VLAN e VXLAN
titulo: SDN, NFV, VLAN, VXLAN e redes de data center
---
## O que focar

1. **VLAN:** separa *broadcast* e precisa de roteador para conversar.
2. **SDN:** controle separado do encaminhamento.
3. **VLAN × VXLAN:** 4 mil × 16 milhões de redes.

## 1. VLAN

**O que é:** dividir **um switch físico em várias redes lógicas**. Cada VLAN é um domínio de **broadcast**.

| Porta | Leva | Marca 802.1Q |
|---|---|---|
| **Acesso** | **Uma** VLAN (computador) | Sem marca |
| **Tronco** (*trunk*) | **Várias** VLANs (entre switches) | **Com marca** |

**VLAN nativa:** recebe os quadros que chegam **sem marca** pelo tronco.

```text
VLAN 10 (Caixa) --+                         
                  +--[switch]==tronco==[roteador]
VLAN 20 (TI)   ---+                  roteia entre a 10 e a 20
```

> [!PEGADINHA]
> Duas VLANs no **mesmo switch** não conversam sozinhas. É preciso **roteador** ou **switch de camada 3**.

## 2. SDN

**O que é:** rede definida por software. Separa **quem decide** de **quem encaminha**.

| Plano | Faz | Onde fica na SDN |
|---|---|---|
| **Controle** | **Decide** o caminho | **Controlador** central |
| **Dados** | **Encaminha** os pacotes | Switches |
| **Aplicação** | Pede regras de negócio | Programas |

```text
Aplicações
   | API norte (REST)
Controlador SDN
   | API sul (OpenFlow)
Switches
```

> [!EXEMPLO]
> Antes, cada cruzamento tinha um guarda decidindo. Na SDN, uma central controla todos os semáforos.

**SD-WAN** aplica a ideia aos links de longa distância: mede a qualidade e manda cada aplicação pelo **melhor caminho** (MPLS, banda larga, 5G).

## 3. NFV

**O que é:** transformar **equipamentos** de rede em **programas** que rodam em servidores comuns.

| | **SDN** | **NFV** |
|---|---|---|
| Separa | Controle de dados | Função de **hardware** |
| Exemplo | Controlador que programa os switches | **Firewall virtual** em uma VM |

**VNF** é a função virtualizada. **MANO** é quem orquestra o ciclo de vida dela.

> [!DECORE]
> SDN muda **quem manda**. NFV muda **onde roda**. São independentes e se completam.

## 4. VXLAN

**O que é:** um túnel que leva quadros de **camada 2** dentro de **UDP**, sobre uma rede IP.

| | **VLAN** | **VXLAN** |
|---|---|---|
| Identificador | 12 bits | **24 bits** (VNI) |
| Quantidade | 4.094 | Cerca de **16 milhões** |
| Alcance | Rede local | **Atravessa** redes IP |
| Transporte | Ethernet | **UDP 4789** |

- **VTEP:** quem coloca e tira o encapsulamento.
- **Underlay:** a rede IP real. **Overlay:** a rede virtual por cima.
- **EVPN:** usa BGP para avisar onde está cada MAC.

> [!ATENCAO]
> O VXLAN soma cerca de **50 bytes** por pacote. A rede de baixo precisa de **MTU maior**.

## 5. Data center moderno

**O que é:** a troca do desenho em três camadas pelo ***spine-leaf***.

```text
   [spine 1]   [spine 2]
     | \  \    /  /  |
 [leaf 1]  [leaf 2]  [leaf 3]
 servidores servidores servidores
```

- Todo **leaf** liga em todo **spine**. Leafs **não** se ligam entre si.
- Qualquer servidor alcança outro com a **mesma** quantidade de saltos.
- Feito para tráfego **leste-oeste**, de servidor para servidor. O **norte-sul** entra e sai do data center.
- Todos os links trabalham juntos (**ECMP**), sem bloqueio do Spanning Tree.

# Questões

### FGV 2026 | Dataprev, Analista de Processamento, questão 41

Um Analista de Infraestrutura e Redes foi acionado para solucionar problemas de lentidão em uma rede corporativa que cresceu de forma desordenada. Após a análise do tráfego, o analista decidiu reestruturar a arquitetura lógica da rede local, implementando VLANs para isolar os departamentos e substituindo equipamentos legados. Com base nos conceitos de elementos de interconexão de redes e no funcionamento das VLANs, assinale a afirmativa correta.

(A) A substituição de hubs por switches de camada 2, sem a configuração explícita de VLANs, segmenta nativamente os domínios de broadcast, pois cada porta do switch cria um domínio de difusão isolado.
(B) A criação de VLANs segmenta a rede em múltiplos domínios de broadcast na camada 2, exigindo um equipamento com função de roteamento na camada de rede para permitir comunicação entre VLANs distintas.
(C) Para transportar o tráfego de múltiplas VLANs simultaneamente em um único link físico que conecta dois switches, essas portas de interligação devem ser configuradas no modo de acesso (access mode).
(D) O uso de hubs para interligar computadores dentro de uma mesma VLAN é recomendado para segurança, pois esses equipamentos operam na camada 2 e filtram acessos indevidos baseados no endereço MAC.
(E) O padrão IEEE 802.1Q opera na camada 3 do modelo OSI e criptografa os pacotes em trânsito entre VLANs distintas, dispensando a criação de sub-redes IP separadas para os departamentos.
Gabarito: B
Comentário: cada VLAN é um domínio de broadcast, e falar entre elas exige roteamento. Na letra A, o switch comum só separa colisão. Na C, ligação entre switches é tronco, não acesso.

### FGV 2022 | TJDFT, Analista Judiciário, Suporte em Tecnologia da Informação, questão 38

A equipe de redes de um órgão público precisa segmentar sua rede local para hospedar seus ambientes produtivos e não produtivos, de forma que o tráfego de uma rede não impacte o outro, devido aos seus distintos comportamentos. Para assegurar a comunicação segura e estável entre ambos os ambientes, a equipe decidiu segmentar a rede por meio de VLANs. A implementação das VLANs assegura:

(A) o roteamento entre diferentes comutadores;
(B) que os hosts estejam fisicamente separados;
(C) a segmentação de redes com, no mínimo, dois comutadores;
(D) a restrição do tráfego do segmento a um único comutador;
(E) que hosts conectados em portas com VID diferentes em um comutador estejam em domínios de broadcast diferentes.
Gabarito: E
Comentário: VIDs diferentes significam domínios de broadcast diferentes, mesmo no mesmo switch. A VLAN não roteia nem exige separação física.

### FGV 2024 | Dataprev, Analista de Processamento, questão 59

Em uma rede de computadores, é importante utilizar os dispositivos adequados para garantir a eficiência e a segurança da comunicação. O dispositivo de rede que permite a segmentação lógica de uma rede, criando domínios de broadcast independentes, com o objetivo de otimizar o tráfego de rede e aumentar a segurança é o

(A) Hub.
(B) Switch não gerenciável.
(C) Switch gerenciável com suporte a VLAN.
(D) Repetidor.
(E) Roteador.
Gabarito: C
Comentário: segmentação lógica é VLAN, e só o switch gerenciável permite configurá-la. O roteador também separa broadcast, mas de forma física, por interface.

### FGV 2024 | TJ-RR, Analista Judiciário, Infraestrutura de Tecnologia da Informação, questão 53

Um técnico em informática dispõe de um roteador com uma única interface de rede, e um comutador de rede (Switch) com 24 (vinte e quatro) interfaces para construir uma rede IP conectando 04 (quatro) redes lógicas diferentes. Para atender às demandas desse projeto, o técnico segmentou o switch em quatro redes virtuais para acomodar os dispositivos de cada uma das redes do projeto, e realizou a ligação entre o switch e o roteador por meio de uma ligação do tipo tronco envolvendo uma interface de cada equipamento. A configuração do default gateway de cada uma das quatro redes, e o adequado processo de roteamento entre essas redes foi estabelecido no roteador. Diante do cenário apresentado, analise as afirmativas a seguir.

I. O protocolo IEEE 802.1p é utilizado para estabelecer redes tronco, como a realizada entre o roteador e o switch nesse projeto.
II. Quando um quadro não marcado (sem TAG) chega a uma porta de tronco, ele é atribuído à rede virtual nativa.
III. Uma máquina conectada a uma das redes virtuais existente no switch desse projeto poderá acessar as outras máquinas, conectadas as outras redes virtuais no mesmo switch, sem a necessidade de passar pelo roteador.

Está correto o que se afirma em

(A) I, apenas.
(B) I e II, apenas.
(C) I, II e III.
(D) II, apenas.
(E) III, apenas.
Gabarito: D
Comentário: só a II está certa: quadro sem marca no tronco vai para a VLAN nativa. O tronco usa 802.1Q, não 802.1p, e o tráfego entre VLANs passa pelo roteador.

### FCC 2018 | TRT 6ª Região, Analista Judiciário, Tecnologia da Informação, questão 52

Considere uma instalação de uma rede local de computadores que inclui três VLANs (VLAN1, VLAN2 e VLAN3) em sua topologia. As VLANs foram segmentadas utilizando uma Switch L2. Considere, ainda, um pacote gerado por um computador pertencente à VLAN1 que deve ser encaminhado para um computador pertencente à VLAN3. Nessa situação, o encaminhamento do pacote na VLAN1 será realizado por meio

(A) da Porta de expansão da Switch L2.
(B) do Default Gateway.
(C) da Bridge instalada na Switch L2.
(D) da Porta de Broadcast.
(E) do roteador embutido na Switch L2.
Gabarito: B
Comentário: para sair da própria VLAN, o computador envia o pacote ao default gateway. O switch de camada 2 não roteia.

### FGV 2024 | TJ-MS, Analista de Sistemas Computacionais, Analista de Infraestrutura de Redes, questão 29

O analista João está em processo de análise de alternativas para integrar a rede de algumas localidades remotas do Tribunal de Justiça. Durante sua análise da tecnologia e arquitetura de SD-WAN, João descobriu que ela:

(A) assim como o MPLS, requer que o acesso das localidades que precisam se integrar pertençam à mesma operadora;
(B) usa uma função de controle descentralizado para direcionar o tráfego de forma inteligente por meio da WAN;
(C) pode reduzir os custos de conectividade ao permitir o uso de conexões de internet de menor custo, como banda larga, em vez de depender exclusivamente de links dedicados;
(D) tem como principal função o isolamento de tráfego, garantindo que o tráfego de aplicativos críticos seja priorizado e protegido contra interferências de outros tipos de tráfego;
(E) utiliza protocolos complexos, razão pela qual as alterações da topologia da rede convergem mais lentamente.
Gabarito: C
Comentário: a SD-WAN permite usar internet comum no lugar de parte dos links dedicados, o que reduz custo. O controle é centralizado, o contrário do que diz a letra B.

### FGV 2026 | MPE-ES, Agente Especializado, Analista de Segurança da Informação, questão 27

O MPES registrou reclamações recorrentes de lentidão nos sistemas processuais e travamentos durante audiências virtuais, especialmente entre 9 e 12 horas. A análise técnica apontou saturação dos links MPLS nos horários de pico. Uma das propostas foi a adição de links de internet com gerenciamento SD-WAN. Sobre a tecnologia SD-WAN, assinale a afirmativa correta.

(A) Ela permite direcionar cada fluxo de dados pelo caminho mais adequado, medindo a qualidade dos links em tempo real.
(B) Ela melhora o desempenho ao comprimir pacotes na camada física, reduzindo o tempo de transmissão nos links MPLS.
(C) Ela atua substituindo os equipamentos MPLS por roteadores com tabelas de roteamento estático pré-configuradas.
(D) Ela depende exclusivamente de links MPLS para funcionar, sendo inoperante sobre conexões de internet convencional.
(E) Ela opera como um protocolo de camada 2, utilizando comutação de rótulos para priorizar o tráfego crítico.
Gabarito: A
Comentário: a SD-WAN mede os links em tempo real e escolhe o melhor para cada fluxo. Ela funciona sobre MPLS, internet ou os dois juntos.

### Inédita

Um data center do banco hospeda milhares de clientes internos e já esgotou os 4.094 identificadores de VLAN. Precisa isolar muito mais redes e estender segmentos de camada 2 entre salas ligadas por uma rede IP.

A tecnologia adequada é

(A) IEEE 802.1p.
(B) Spanning Tree.
(C) PoE.
(D) VXLAN.
(E) agregação de links com LACP.
Gabarito: D
Comentário: o VXLAN usa 24 bits (cerca de 16 milhões de redes) e leva quadros de camada 2 dentro de UDP sobre a rede IP.

### Inédita

Em uma rede SDN, o componente que concentra a decisão sobre os caminhos e envia as regras aos switches por uma interface como o OpenFlow é

(A) o controlador, no plano de controle.
(B) o VTEP, no plano de dados.
(C) o switch, no plano de controle.
(D) o agente SNMP, no plano de aplicação.
(E) o hipervisor, no plano de dados.
Gabarito: A
Comentário: o controlador decide e os switches só encaminham. O OpenFlow é a interface sul, entre os dois.

### Inédita

Uma operadora substituiu firewalls e balanceadores físicos por versões em software, executadas em máquinas virtuais em servidores comuns.

A mudança é um exemplo de

(A) comutação de circuitos.
(B) Spanning Tree.
(C) VLAN nativa.
(D) topologia em anel.
(E) NFV.
Gabarito: E
Comentário: função de rede que sai do equipamento dedicado e vira software é NFV. SDN seria separar o controle do encaminhamento.

### Inédita

Em um data center com arquitetura spine-leaf, é correto afirmar que

(A) cada leaf se conecta a apenas um spine, para evitar loops.
(B) os leafs se conectam diretamente entre si.
(C) cada leaf se conecta a todos os spines, com latência previsível entre servidores.
(D) o desenho foi criado para reduzir o tráfego entre servidores.
(E) o Spanning Tree precisa bloquear metade dos links.
Gabarito: C
Comentário: todo leaf alcança outro passando por um spine, sempre com o mesmo número de saltos. Os links ficam todos ativos, com ECMP.
