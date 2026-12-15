---
topico: aaa833b55bb51e0e
menu: QoS e SNMP
titulo: Desempenho de redes, QoS, SNMP e testes RFC 2544 e 2889
---
## O que focar

1. **SNMP:** gerente, agente, MIB e *trap*.
2. **QoS:** IntServ × DiffServ e a classe EF.
3. **RFC 2544 × RFC 2889.**

## 1. Medidas de desempenho

**O que é:** os números que dizem se a rede está boa.

| Medida | Significa |
|---|---|
| **Largura de banda** | Capacidade **máxima** do link |
| ***Throughput*** (vazão) | O que **passa de verdade** |
| **Latência** | **Tempo** de ida |
| ***Jitter*** | **Variação** da latência |
| **Perda de pacotes** | Quantos não chegam |

> [!EXEMPLO]
> Uma rodovia de quatro pistas é a banda. Os carros que passam por hora são o throughput. O tempo de viagem é a latência. Se cada dia leva um tempo diferente, isso é jitter.

## 2. QoS

**O que é:** dar **prioridade** ao tráfego que não pode esperar, como voz.

| Modelo | Ideia |
|---|---|
| **Melhor esforço** | Sem garantia nenhuma |
| **IntServ** | **Reserva** recursos por fluxo, com **RSVP**. Não escala bem |
| **DiffServ** | **Marca** o pacote, e cada roteador trata pela classe |

No DiffServ, a marca (**DSCP**, 6 bits) fica no campo **ToS** do IPv4 ou ***Traffic Class*** do IPv6.

| Classe | Uso |
|---|---|
| **EF** (*Expedited Forwarding*) | **Voz**: baixa perda, latência e jitter |
| **AF** (*Assured Forwarding*) | Dados importantes, em níveis |
| **BE** (*Best Effort*) | O resto |

| Controle de excesso | O que faz |
|---|---|
| ***Policing*** | **Descarta** |
| ***Shaping*** | **Segura na fila** e envia depois |

> [!DECORE]
> Na camada 2, a marca é o **802.1p**. Na camada 3, é o **DSCP**.

## 3. SNMP

**O que é:** protocolo para **monitorar e gerenciar** equipamentos. Usa **UDP**: 161 para consultas e 162 para *traps*.

| Peça | Papel |
|---|---|
| **Gerente** (NMS) | Pergunta e mostra. Exemplo: Zabbix |
| **Agente** | Roda **no equipamento** e responde |
| **MIB** | **Catálogo** das variáveis, em árvore |
| **OID** | O **endereço** de cada variável: `1.3.6.1.2.1.1.5` |

| Mensagem | Sentido |
|---|---|
| **Get**, **GetNext**, **GetBulk** | Gerente **lê** |
| **Set** | Gerente **altera** |
| **Trap** | Agente **avisa por conta própria**, sem confirmação |
| **Inform** | Aviso **com** confirmação |

| Trap | Aviso |
|---|---|
| **coldStart** | Reiniciou, e a configuração **pode ter mudado** |
| **warmStart** | Reiniciou **sem** mudança |
| **linkDown** / **linkUp** | Interface caiu / voltou |

**Versões:** v1 e v2c usam ***community*** em texto claro. A **v3** traz **autenticação e criptografia**. O GetBulk e o Inform surgiram na v2.

**RMON** é uma extensão: a sonda coleta e guarda estatísticas **localmente**, sem consulta constante.

> [!PEGADINHA]
> No *get*, o gerente pergunta. No *trap*, o agente avisa **sem ser perguntado**.

## 4. RFC 2544 e RFC 2889

**O que é:** roteiros de teste de equipamentos **em laboratório**.

| | **RFC 2544** | **RFC 2889** |
|---|---|---|
| Alvo | Dispositivos de rede **em geral** | **Switches** de LAN |
| Testes | Vazão, latência, perda de quadros, *back-to-back*, recuperação | Encaminhamento, **aprendizado de MAC**, **controle de congestionamento**, broadcast |

| Teste da 2544 | Mede |
|---|---|
| **Throughput** | Maior taxa **sem perder** quadro |
| **Frame loss** | Perda em **várias cargas** |
| **Back-to-back** | Maior **rajada** sem perda |
| **System recovery** | Tempo para se recuperar da sobrecarga |

> [!ATENCAO]
> A RFC 2544 é para **laboratório**. Rodar em rede de produção pode derrubá-la.

# Questões

### FCC 2022 | TRT 19ª Região, Analista Judiciário, Tecnologia da Informação, questão 57

Ao estudar sobre serviços de rede de computadores, uma Analista compreendeu, corretamente, que as variáveis acessíveis via SNMP são

(A) organizadas hierarquicamente. Estas hierarquias e outras informações secundárias (como o tipo e a descrição das variáveis) são definidas nas Management Information Bases (MIBs).
(B) armazenadas hierarquicamente, todavia submetidas a indexação organizada em ordem alfabética. Estas variáveis são descritas nas tabelas DNS do Application Server (AS).
(C) armazenadas aleatoriamente, todavia submetidas a indexação organizada em ordem alfabética. Estas variáveis são descritas nas tabelas DNS do Application Server (AS).
(D) organizadas hierarquicamente, armazenadas no Application Server e registradas de forma indexada. Os índices, armazenados nas tabelas DHCP, indicam a hierarquia aplicada permitindo o acesso rápido às informações como tipo e descrição das variáveis.
(E) armazenadas aleatoriamente, todavia submetidas a indexação organizada em ordem numérica. Estas variáveis são descritas nas tabelas DHCP do Internet Information Service (IIS).
Gabarito: A
Comentário: as variáveis ficam em uma árvore, descrita pelas MIBs. As demais opções misturam DNS, DHCP e IIS, que nada têm a ver com isso.

### FCC 2022 | TRT 23ª Região, Analista Judiciário, Tecnologia da Informação, questão 58

No âmbito do SNMP, a notificação TRAP é utilizada para comunicar um evento. Dispositivos gerenciados podem enviar notificações para seus gerentes. Considere os seguintes tipos de notificações TRAP comunicadas:

I. O dispositivo que a envia foi reinicializado, indicando que a configuração do agente ou a implementação pode ter sido alterada.
II. O dispositivo que a envia foi reinicializado, porém a configuração do agente e a implementação não foram alteradas.

Os itens I e II correspondem, correta e respectivamente, aos tipos básicos de TRAP:

(A) linkUp e warmStart.
(B) coldStart e authenticationFailure.
(C) warmStart e egpNeighborLoss.
(D) coldStart e warmStart.
(E) linkDown e enterpriseSpecific.
Gabarito: D
Comentário: coldStart avisa que a configuração pode ter mudado. warmStart é reinício sem mudança. Pense em partida a frio e a quente.

### FGV 2024 | Dataprev, Analista de Processamento, questão 61

O SNMP (Simple Network Management Protocol) e o RMON (Remote Monitoring) são protocolos amplamente utilizados em sistemas de gerência de redes. Cada um desses protocolos desempenha um papel específico no monitoramento e gerenciamento de dispositivos de rede. Com base nesses conceitos, assinale a opção correta.

(A) O SNMP permite o monitoramento de redes sem a necessidade de agentes nos dispositivos gerenciados, ao contrário do RMON, que exige a instalação de agentes.
(B) O RMON é uma extensão do SNMP, que oferece funcionalidades adicionais de monitoramento, incluindo a coleta de dados de tráfego de rede sem a necessidade de consulta constante ao dispositivo gerenciado.
(C) O SNMP é capaz de monitorar dados históricos de desempenho da rede, enquanto o RMON se limita a dados em tempo real.
(D) O RMON permite a configuração de dispositivos de rede remotamente, enquanto o SNMP é utilizado apenas para monitoramento passivo.
(E) Ambos os protocolos, SNMP e RMON, são utilizados para gerenciar redes, mas o SNMP é mais adequado para pequenas redes, enquanto o RMON se aplica exclusivamente a grandes redes corporativas.
Gabarito: B
Comentário: o RMON estende o SNMP e guarda estatísticas na sonda, sem consulta constante. O SNMP também usa agentes e também configura, com o Set.

### FCC 2023 | TRT 15ª Região, Analista Judiciário, Tecnologia da Informação, questão 39

Os nós de rede que implementam serviços diferenciados (Diffserv) em redes IPv4 utilizam um ponto de código no cabeçalho IP para selecionar um comportamento por salto (PHB) como tratamento de encaminhamento específico para esse pacote. O PHB mais adequado para criar um serviço de baixa perda, baixa latência, baixo jitter e largura de banda garantida para um serviço de fim a fim, considerado premium, é o

(A) EF - Expedited Forwarding.
(B) AF - Assured Forwarding.
(C) BE - Best-Effort.
(D) FIFO - First in First Out.
(E) LLQ - Low Latency Queuing.
Gabarito conferido: A
Comentário: baixa perda, latência e jitter com banda garantida é a classe EF, usada para voz. LLQ é um tipo de fila, não um PHB.

### FCC 2018 | TRT 6ª Região, Analista Judiciário, Tecnologia da Informação, questão 56

O DiffServ é um mecanismo para classificar e gerenciar o tráfego da rede e prover a Qualidade de Serviço (QoS). No IPv4, o DiffServ utiliza 6 bits que compõem o Differentiated Services Code Point (DSCP) e que ocupa o campo denominado

(A) TTL.
(B) Flow Label.
(C) COS.
(D) Traffic Class.
(E) TOS.
Gabarito: E
Comentário: o DSCP ocupa 6 bits do antigo campo ToS no IPv4. Traffic Class é o nome do campo equivalente no IPv6.

### FCC 2025 | TRT 1ª Região, Analista Judiciário, Tecnologia da Informação, questão 58

O RFC 2544 estabelece metodologias para testes de dispositivos de interconexão de rede, incluindo o teste de *frame loss*, que

(A) mede a perda de quadros em diferentes cargas de tráfego, avaliando a degradação do desempenho do dispositivo.
(B) mede a eficiência do protocolo Ethernet no reenvio automático de pacotes perdidos em dispositivos de rede.
(C) avalia o número de pacotes descartados por falhas nos protocolos de roteamento, como OSPF e BGP.
(D) avalia a latência acumulada ao longo do tempo conforme o tráfego da rede aumenta.
(E) mede a capacidade do dispositivo de priorizar pacotes em uma rede congestionada usando QoS.
Gabarito: A
Comentário: o teste de frame loss mede quantos quadros se perdem conforme a carga sobe. O teste de latência é outro item da mesma RFC.

### FCC 2022 | TRT 23ª Região, Analista Judiciário, Tecnologia da Informação, questão 59

Enquanto a RFC 2544 foi escrita como uma metodologia geral para todos os tipos de dispositivos de rede, a RFC 2889 foi escrita para

(A) abranger técnicas de restauração de equipamentos que desempenham tarefas de controle da Qualidade de Serviço (QoS) após uma perda de conexão VoIP/ToIP.
(B) tratar da recuperação de dados e voz após uma perda de conexão durante o uso em videoconferências.
(C) tratar e avaliar técnicas de restauração do status de dispositivos após um crash na conexão durante o uso de streamings de vídeo.
(D) tratar da restauração dos dados após uma perda de conexão durante o uso de streamings de vídeo.
(E) abranger técnicas de avaliação de desempenho de equipamentos que desempenham tarefas de controle da Qualidade de Serviço (QoS).
Gabarito: E
Comentário: guarde a resposta da banca: avaliação de equipamentos com controle de QoS. Na RFC, o foco é o switch de LAN, incluindo o controle de congestionamento.

### Inédita

O roteador de uma agência detectou a queda de uma interface e enviou, por conta própria, um aviso ao sistema de gerência, sem ter sido consultado.

A mensagem SNMP e a porta de destino padrão são

(A) GetRequest e UDP 161.
(B) SetRequest e UDP 162.
(C) GetBulk e TCP 161.
(D) Trap e UDP 162.
(E) Trap e TCP 161.
Gabarito: D
Comentário: aviso espontâneo do agente é trap, enviado à porta 162 do gerente. A 161 é a do agente, para consultas.

### Inédita

Uma auditoria apontou que as consultas SNMP do banco usam a community "public", que trafega em texto claro.

A recomendação correta é

(A) trocar UDP por TCP na versão 1.
(B) manter a v2c e mudar a porta para 8161.
(C) migrar para o SNMPv3, com autenticação e criptografia.
(D) substituir as MIBs por arquivos XML.
(E) desativar os agentes e usar apenas traps v1.
Gabarito: C
Comentário: só a v3 autentica e cifra. Mudar a porta ou a community apenas esconde o problema, pois os dados seguem em texto claro.

### Inédita

Durante um pico, o roteador guarda em fila o tráfego que passou do limite contratado e o envia aos poucos, em vez de descartá-lo.

Esse mecanismo é denominado

(A) policing.
(B) shaping.
(C) trap.
(D) back-to-back.
(E) melhor esforço.
Gabarito: B
Comentário: o shaping suaviza o tráfego com fila, à custa de um pouco de atraso. O policing simplesmente descarta o excesso.
