---
topico: c30b869b00015829
menu: VoIP e vídeo
titulo: VoIP, ToIP, videoconferência, SIP, H.323 e multicast
---
## O que focar

1. **SIP sinaliza, RTP transporta a voz.**
2. **SIP × H.323:** nomes dos componentes.
3. **IGMP** e multicast. E a **conta de banda**.

## 1. VoIP, ToIP e qualidade

**O que é:** VoIP é **voz em pacotes IP**. ToIP é a **telefonia completa** sobre IP: ramais, transferência, caixa postal.

| Medida | Alvo para boa voz |
|---|---|
| **Latência** | Até **150 ms** em cada sentido |
| **Jitter** | Até 30 ms |
| **Perda** | Até 1% |

O ***jitter buffer*** segura os pacotes por um instante para tocá-los em **ritmo constante**.

**Codec** transforma voz em dados:

| Codec | Taxa | |
|---|---|---|
| **G.711** | **64 kbit/s** | Sem compressão, melhor qualidade |
| **G.729** | 8 kbit/s | Comprimido |
| **Opus** | Variável | Moderno, usado na web |

## 2. Quem faz o quê

**O que é:** uma chamada usa protocolos separados para **combinar** e para **falar**.

| Protocolo | Papel |
|---|---|
| **SIP** | **Sinalização**: inicia, altera e encerra |
| **SDP** | Descreve a mídia: codec e portas |
| **RTP** | **Transporta** voz e vídeo, sobre **UDP** |
| **RTCP** | Acompanha a **qualidade** do RTP |
| **SRTP** | RTP **cifrado** |

> [!PEGADINHA]
> A voz **não** passa pelo SIP. O SIP só combina a ligação. Quem leva a voz é o **RTP**.

## 3. SIP

**O que é:** protocolo do IETF, em **texto** parecido com HTTP. Portas **5060** e **5061** (com TLS).

```text
Ana --INVITE-->  Bia
Ana <--180 Ringing--
Ana <--200 OK------
Ana --ACK----->       (voz por RTP)
Ana --BYE----->       (desliga)
```

| Componente | Função |
|---|---|
| **Agente do usuário** (UA) | Telefone ou aplicativo |
| **Registrador** (*registrar*) | Guarda **onde** cada usuário está |
| **Proxy** | **Repassa** o pedido ao próximo |
| **Redirecionamento** | **Responde** onde o usuário está, e o cliente vai até lá |

## 4. H.323

**O que é:** conjunto de padrões da **ITU**, mais antigo e **binário**. Muito usado em salas de videoconferência.

| Componente | Função |
|---|---|
| **Terminal** | Aparelho do usuário |
| ***Gateway*** | Liga à **telefonia comum** |
| ***Gatekeeper*** | **Controla**: traduz endereços, autoriza, limita banda |
| **MCU** | Junta **três ou mais** participantes |

Dentro dele: **H.225** faz a sinalização e **H.245** negocia a mídia.

> [!DECORE]
> *Gate**way*** é o **caminho** para outra rede. *Gate**keeper*** é o **porteiro**.

## 5. Multicast e IGMP

**O que é:** enviar **uma vez** e chegar só a **quem quer** receber.

| Envio | Para |
|---|---|
| **Unicast** | Um |
| **Broadcast** | Todos |
| **Multicast** | Um **grupo** |

- Endereços IPv4 de multicast: **224.0.0.0/4** (de 224 a 239).
- **IGMP:** o computador avisa ao **roteador vizinho** que entrou no grupo. No IPv6, o papel é do **MLD**.
- **IGMP snooping:** o **switch** escuta o IGMP e só envia às portas interessadas.

> [!EXEMPLO]
> O presidente do banco transmite para 2 mil funcionários. Em unicast, são 2 mil cópias. Em multicast, uma só, copiada perto do destino.

## 6. Conta de banda

**O que é:** somar voz e cabeçalhos. Questão recente da FGV.

```text
G.711 com 20 ms:  64.000 x 0,020 / 8 = 160 bytes de voz
+ 40 bytes (RTP 12 + UDP 8 + IP 20)  = 200 bytes
50 pacotes por segundo x 200 x 8     = 80 kbit/s
```

> [!ATENCAO]
> O codec é de 64, mas a chamada gasta **80 kbit/s**. Esquecer os cabeçalhos é a armadilha.

# Questões

### FCC 2018 | TRT 6ª Região, Analista Judiciário, Tecnologia da Informação, questão 57

Na implantação do serviço de VoIP, o Analista especializado em Tecnologia da Informação deve selecionar vários protocolos verticalizados para prover os diferentes níveis e tipos de serviços de comunicação. Um desses protocolos, pertencente à camada de Aplicação do modelo OSI, é utilizado pelos terminais para o transporte fim a fim em tempo real de pacotes de mídia de voz. Esse protocolo é o

(A) TCP.
(B) UDP.
(C) RTP.
(D) SCTP.
(E) SIP.
Gabarito: C
Comentário: o RTP transporta a mídia em tempo real. O SIP também é de aplicação, mas só faz a sinalização.

### FCC 2022 | TRT 22ª Região, Técnico Judiciário, Tecnologia da Informação, questão 54

Pesquisando a respeito de voz sobre IP (VoIP), um Técnico verificou que dentre os componentes da arquitetura SIP está o

(A) servidor proxy, com a função de redistribuir quadros e pacotes, via roteadores, sob controle de complemento de retardo de pacotes.
(B) registrador, com a função de passar requisições adiante do Agente do Usuário para o próximo servidor SIP e reter informações com a finalidade de contabilidade/faturamento.
(C) registrador, com a função de fornecer a resolução de nome e locação do usuário.
(D) servidor de redirecionamento, com a função de fornecer a resolução de nome e locação do usuário.
(E) servidor de redirecionamento, com a função de controlar e organizar quadros com retardo até o ponto de encaminhá-los conforme os bits de transmissão forem se completando.
Gabarito: D
Comentário: o servidor de redirecionamento informa a localização do usuário, e o próprio cliente faz a nova tentativa. Quem passa a requisição adiante é o proxy, não o registrador.

### FCC 2022 | TRT 4ª Região, Analista Judiciário, Tecnologia da Informação, questão 56

O identificador SSRC – synchronization source, que é uma das informações contidas no cabeçalho RTP, tem o tamanho de

(A) 32 bytes e identifica as fontes de sincronização. Se aplica a pacotes gerados por misturadores na camada inter-rede.
(B) 8 bytes e identifica as fontes que contribuíram para a formação dos dados contidos no pacote. Se aplica a pacotes gerados por misturadores.
(C) 32 bits e identifica as fontes de sincronização.
(D) 16 bytes e identifica as formas e tipos de sincronização.
(E) 64 bits e identifica as fontes que contribuíram para a formação dos dados contidos no pacote. Se aplica a pacotes gerados na camada de aplicação.
Gabarito conferido: C
Comentário: o SSRC tem 32 bits e identifica a fonte do fluxo RTP. A letra A erra ao dizer 32 bytes.

### FCC 2022 | TRT 19ª Região, Analista Judiciário, Tecnologia da Informação, questão 58

O Internet Group Management Protocol (IGMP) é

(A) um protocolo da camada de internet utilizado para realizar o broadcast em uma comunicação síncrona entre hosts de redes diversas. É um protocolo simétrico.
(B) usado por participantes de grupos de clients a roteadores unicast interconectados na mesma LAN. É um protocolo simétrico e, portanto, é especificado do ponto de vista de um grupo de clients, por intermédio de um único host.
(C) um protocolo que atua na camada de aplicação para realizar o broadcast em uma comunicação síncrona entre hosts de redes diversas. É um protocolo assimétrico.
(D) usado por participantes de grupos de hosts vizinhos, a roteadores multicast interconectados via Web Proxy. Atua na camada de transporte. É um protocolo assimétrico.
(E) usado por hosts para reportar seus participantes de grupos de hosts a roteadores multicast vizinhos. É um protocolo assimétrico, especificado do ponto de vista de um host, ao invés do de um roteador multicast.
Gabarito: E
Comentário: no IGMP, o host avisa ao roteador multicast vizinho de quais grupos participa. Não é broadcast nem protocolo de aplicação.

### FGV 2026 | Dataprev, Analista de Processamento, questão 44

Uma sociedade empresária está substituindo parte de seu sistema telefônico convencional por uma solução de Telefonia IP. Em determinado enlace da rede corporativa, as chamadas utilizam um codec que gera um fluxo de voz de 64 kbit/s, com 20 ms de voz encapsulados em cada pacote RTP. Para simplificar o dimensionamento, considere que cada pacote transporta, além da voz codificada, 40 bytes de cabeçalhos RTP, UDP e IP, não devendo ser considerados os cabeçalhos ou preâmbulos da camada de enlace. Considere, ainda, que o enlace é full-duplex, com 2,0 Mbit/s reservados em cada sentido do enlace exclusivamente para os pacotes das chamadas VoIP, e que não há supressão de silêncio nem compressão adicional dos cabeçalhos. Considerando apenas o tráfego RTP de voz, assinale a opção que indica o número máximo de chamadas VoIP simultâneas que pode ser transportado pelo enlace, sem ultrapassar a banda reservada.

(A) 12.
(B) 25.
(C) 31.
(D) 50.
(E) 200.
Gabarito: B
Comentário: 20 ms a 64 kbit/s dão 160 bytes. Com 40 de cabeçalho, 200 bytes a cada 20 ms, ou 80 kbit/s. 2.000 ÷ 80 = 25 chamadas. Quem esquece o cabeçalho marca 31.

### FGV 2026 | Dataprev, Analista de Processamento, questão 45

Uma unidade da DATAPREV utiliza um enlace IP full-duplex para acesso aos serviços corporativos e para a realização de videoconferências com outras unidades. Em determinado período estão previstas quatro videoconferências simultâneas, cada uma gerando, em cada sentido do enlace, 3,0 Mbit/s de vídeo e 128 kbit/s de áudio. Para fins de dimensionamento, considere que os cabeçalhos e demais mecanismos de encapsulamento acrescentam 10% à taxa correspondente à mídia transmitida. Além das videoconferências, os demais serviços da unidade geram 5,0 Mbit/s em cada sentido. A equipe responsável estabeleceu que a utilização do enlace não deve ultrapassar 80% de sua capacidade nominal, de forma a manter margem para variações de tráfego, e pretende implementar mecanismos de Qualidade de Serviço (QoS) para favorecer o tráfego de áudio e vídeo. Considerando que a capacidade do enlace é especificada em valores inteiros de Mbit/s, a menor capacidade nominal que atende ao requisito estabelecido é

(A) 15 Mbit/s.
(B) 18 Mbit/s.
(C) 22 Mbit/s.
(D) 24 Mbit/s.
(E) 47 Mbit/s.
Gabarito: D
Comentário: 4 × 3,128 = 12,512. Com 10%, 13,76. Somando 5, são 18,76 Mbit/s. Dividindo por 0,8, dá 23,45, que arredonda para 24.

### Inédita

Em uma rede H.323, o componente responsável por traduzir apelidos em endereços, autorizar chamadas e controlar a banda usada é o

(A) gatekeeper.
(B) gateway.
(C) MCU.
(D) terminal.
(E) servidor proxy.
Gabarito: A
Comentário: o gatekeeper é o porteiro: autoriza e controla. O gateway liga à telefonia comum, e a MCU junta vários participantes.

### Inédita

O banco transmite um evento ao vivo em multicast. Os analistas notaram que o switch repete o vídeo em todas as portas da VLAN, inclusive para quem não está assistindo.

O recurso do switch que resolve o problema é

(A) Spanning Tree.
(B) PoE.
(C) RTCP.
(D) IGMP snooping.
(E) SIP proxy.
Gabarito: D
Comentário: com IGMP snooping, o switch aprende quais portas pediram o grupo e envia só para elas.

### Inédita

Em uma chamada SIP, os usuários se ouvem bem, mas a equipe precisa identificar a mensagem que iniciou a sessão e a que a encerrou.

Essas mensagens são, respectivamente,

(A) REGISTER e ACK.
(B) OPTIONS e CANCEL.
(C) ACK e BYE.
(D) INVITE e REGISTER.
(E) INVITE e BYE.
Gabarito: E
Comentário: INVITE convida e BYE encerra. REGISTER informa onde o usuário está, e ACK confirma que a chamada foi atendida.
