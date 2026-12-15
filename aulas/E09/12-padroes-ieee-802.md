---
topico: 79dc1596809cbad5
menu: Padrões IEEE 802
titulo: Padrões IEEE 802.1, 802.3 e 802.11
---
## O que focar

1. **802.1:** D, Q, p e X. Uma letra muda tudo.
2. **802.3:** u, z, ae e af.
3. **Wi-Fi 4, 5 e 6:** faixas e novidades.

## 1. O mapa das famílias

**O que é:** o IEEE numera os padrões de rede local.

| Família | Assunto |
|---|---|
| **802.1** | Pontes, VLAN e segurança de porta |
| **802.3** | **Ethernet** (cabo) |
| **802.11** | **Wi-Fi** |
| 802.15 | Rede pessoal (Bluetooth, Zigbee) |
| 802.16 | WiMAX |

## 2. Família 802.1

**O que é:** regras que valem para os switches.

| Padrão | Faz | Pista |
|---|---|---|
| **802.1D** | ***Spanning Tree* (STP)**: evita **loops** | *D*esliga caminho repetido |
| **802.1Q** | **VLAN**: marca o quadro | *Q*uadro marcado |
| **802.1p** | **Prioridade** (8 níveis) | *p*rioridade |
| **802.1X** | **Autentica** antes de liberar a porta | *X* bloqueia a entrada |
| 802.1w / 802.1s | STP rápido / várias árvores | |

**STP em uma linha:** elege um switch **raiz** (menor identificador) e **bloqueia** os caminhos que formariam círculo.

**Marca do 802.1Q**, com 4 bytes:

```text
| 0x8100 (16 bits) | prioridade 802.1p (3) | DEI (1) | número da VLAN (12) |
```

12 bits dão **4.094** VLANs utilizáveis.

**802.1X tem três personagens:**

```text
Suplicante (notebook) --EAP--> Autenticador (switch) --RADIUS--> Servidor
```

## 3. Família 802.3

**O que é:** as velocidades da Ethernet.

| Padrão | Nome | Velocidade |
|---|---|---|
| **802.3u** | Fast Ethernet | **100 Mbps** |
| **802.3z** | Gigabit em **fibra** | **1 Gbps** |
| 802.3ab | Gigabit em **par trançado** | 1 Gbps |
| **802.3ae** | 10 Gigabit em fibra | **10 Gbps** |
| **802.3af** | **PoE**: energia pelo cabo | Até 15,4 W |
| 802.3at / bt | PoE+ / PoE++ | 30 W / até 90 W |
| 802.3ad | Agregação de links (**LACP**) | Soma portas |

**LACP:** os dois lados precisam **negociar**.

| Lado 1 | Lado 2 | Forma? |
|---|---|---|
| *active* | *active* ou *passive* | **Sim** |
| *passive* | *passive* | Não |
| *on* | *active* | **Não**: *on* não negocia |

> [!DECORE]
> **u** = 100, **z** = 1.000, **ae** = 10.000. **af** é **a**limentação pela **f**iação.

## 4. Família 802.11

**O que é:** as gerações do Wi-Fi.

| | **n** (Wi-Fi 4) | **ac** (Wi-Fi 5) | **ax** (Wi-Fi 6) |
|---|---|---|---|
| Faixa | 2,4 e 5 GHz | **Só 5 GHz** | 2,4 e 5 GHz (6E: **6 GHz**) |
| Modulação | 64-QAM | 256-QAM | **1024-QAM** |
| Canal máximo | 40 MHz | 160 MHz | 160 MHz |
| Velocidade | 600 Mbps | 6,9 Gbps | 9,6 Gbps |
| Trouxe | **MIMO** | **MU-MIMO** | **OFDMA** e **TWT** |

- **MIMO:** várias antenas ao mesmo tempo.
- **MU-MIMO:** atende vários aparelhos juntos.
- **OFDMA:** divide o canal entre vários aparelhos. Ótimo em locais cheios.
- **TWT:** combina a hora de acordar e **poupa bateria**.

Mais antigos: **a** (5 GHz, 54 Mbps), **b** (2,4 GHz, 11 Mbps) e **g** (2,4 GHz, 54 Mbps). Canal de **320 MHz** é do Wi-Fi 7 (**be**).

## 5. Colisão

**O que é:** como evitar que dois falem ao mesmo tempo.

| | Onde | Estratégia |
|---|---|---|
| **CSMA/CD** | **Ethernet** com hub | **Detecta** a colisão |
| **CSMA/CA** | **Wi-Fi** | **Evita** a colisão |

> [!PEGADINHA]
> CD é de **cabo**. CA é de **ar**.

# Questões

### FCC 2022 | TRT 14ª Região, Analista Judiciário, Tecnologia da Informação, questão 59

Um analista precisa selecionar um switch que seja capaz de fornecer alimentação elétrica para telefones, câmeras e sensores IPs. O analista deve selecionar o switch que suporte o padrão IEEE

(A) 802.3u
(B) 802.3ae
(C) 802.1s
(D) 802.3af
(E) 802.3
Gabarito: D
Comentário: energia pelo cabo de rede é PoE, ou 802.3af. O 802.3u é 100 Mbps e o 802.3ae é 10 Gbps.

### FCC 2022 | TRT 19ª Região, Analista Judiciário, Tecnologia da Informação, questão 54

Ao pesquisar sobre os padrões IEEE, um Analista observou, corretamente, que bridges que usam LANs virtuais (VLANs)

(A) nunca fizeram parte do padrão IEEE 802.1D, mas foram especificadas em um padrão separado, o padrão IEEE 802.1Q.
(B) fazem parte do padrão IEEE 802.3.
(C) são especificadas no padrão IEEE 802.1s.
(D) nunca fizeram parte do padrão IEEE 802.1Q, mas foram especificadas em um padrão separado, o padrão IEEE 802.1D.
(E) são especificadas no padrão IEEE 802.1w.
Gabarito: A
Comentário: 802.1D trata de pontes e Spanning Tree. VLAN tem padrão próprio, o 802.1Q. A letra D só inverte os dois.

### FCC 2025 | TRT 1ª Região, Analista Judiciário, Tecnologia da Informação, questão 57

Um Tribunal Regional do Trabalho deseja segmentar sua rede para melhorar a segurança e o desempenho. O administrador de redes decide configurar VLANs para separar o tráfego dos diferentes departamentos. Para que os switches consigam identificar corretamente os pacotes pertencentes a cada VLAN e permitir a segmentação lógica do tráfego, o padrão que deve ser implementado é o IEEE

(A) 802.1Q
(B) 802.3af
(C) 802.3z
(D) 802.1D
(E) 802.1X
Gabarito: A
Comentário: identificar a VLAN de cada quadro é 802.1Q. O 802.1X autentica o acesso à porta, e o 802.1D evita loops.

### FGV 2024 | TRF 1ª Região, Analista Judiciário, Governança e Gestão de TI, questão 52

Durante uma análise minuciosa do tráfego de rede, um engenheiro de redes observou que um dos switches recebeu um quadro Ethernet 802.1Q. Ao inspecionar o quadro, ele identificou que um dos campos continha o valor hexadecimal 0x8100. O campo do quadro Ethernet que invariavelmente possui esse valor é o(a):

(A) indicador de formato canônico;
(B) prioridade que determina as principais VLANs;
(C) prioridade que não tem nenhuma relação com VLAN;
(D) ID de protocolo de VLAN, sendo esse valor maior que 1500;
(E) ID de protocolo de VLAN, sendo esse valor menor que 1500.
Gabarito: D
Comentário: 0x8100 fica no campo de identificação do protocolo de VLAN (TPID). Em decimal é 33.024, maior que 1500, o que o distingue do campo de tamanho.

### FCC 2025 | TRT 15ª Região, Analista Judiciário, Tecnologia da Informação, questão 47

Ao verificar a configuração da agregação de link entre dois switches (SW-1 e SW-2) utilizando o protocolo Link Aggregation Control Protocol (LACP) - 802.3 AD, um Analista verificou que o LACP estava configurado no modo *on* no SW-1 e *active* no SW-2, o que levou a concluir que o link agregado

(A) será formado com sucesso, pois o modo *on* no SW-1 e *active* no SW-2 são compatíveis e permitem a negociação automática.
(B) não será formado, pois o modo *on* no SW-1 não participa da negociação com o protocolo LACP, enquanto o modo *active* no SW-2 espera por uma resposta.
(C) será formado com sucesso, mas algumas portas podem permanecer fora do grupo devido à configuração incorreta dos modos LACP.
(D) não será formado, pois o modo *on* no SW-1 ativa o LACP dinamicamente, forçando as interfaces do SW-2 a entrarem no modo *on* automaticamente.
(E) será formado com sucesso, sendo o SW-1 manualmente configurado devido ao modo *on*, enquanto o SW-2 será configurado dinamicamente.
Gabarito: B
Comentário: o modo on liga a agregação na força, sem falar LACP. O lado active espera uma resposta que nunca vem, e o link não se forma.

### FGV 2026 | Dataprev, Analista de Processamento, questão 43

Um engenheiro de redes foi incumbido de atualizar a infraestrutura de comunicações de um grande complexo hospitalar. O projeto envolve o provimento de conectividade cabeada para equipamentos de monitoramento de pacientes e a modernização do acesso à rede sem fio. Sobre as diretrizes normativas que o engenheiro deve seguir, mais precisamente a família IEEE 802, assinale a afirmativa correta.

(A) O padrão IEEE 802.3ab, que especifica conexões Gigabit Ethernet para redes locais, determina a utilização exclusiva de cabeamento de fibra óptica para garantir a integridade do sinal na taxa de transmissão de 1000 Mbps.
(B) O padrão IEEE 802.3 (Ethernet) utiliza nativamente o protocolo CSMA/CA (Collision Avoidance) para prevenir colisões na rede cabeada.
(C) O padrão IEEE 802.11n introduziu a tecnologia MIMO (Multiple Input Multiple Output), oferecendo suporte opcional à operação em banda dupla, em 2,4 GHz e 5 GHz.
(D) O padrão IEEE 802.11a, já de uso legado, operava em 2,4 GHz com até 11 Mbps, características superadas pelo 802.11b, que atua em 5 GHz com até 54 Mbps.
(E) O padrão IEEE 802.11ac (Wi-Fi 5) entrega taxas na ordem de gigabits operando exclusivamente na frequência de 2,4 GHz com tecnologia MIMO (Multiple Input Multiple Output).
Gabarito: C
Comentário: o 802.11n trouxe o MIMO e aceita as duas faixas. O ac é só de 5 GHz, o 802.3ab usa par trançado e CSMA/CA é do Wi-Fi, não do cabo.

### FCC 2025 | TRT 1ª Região, Analista Judiciário, Tecnologia da Informação, questão 54

As redes sem fio (Wi-Fi) operam com base em padrões desenvolvidos pelo Institute of Electrical and Electronics Engineers (IEEE), dentro da família 802.11. Nessa família de padrões, o IEEE 802.11ax

(A) continua vulnerável a interferência, pois ainda opera na faixa de 2,4 GHz, atingindo velocidade máxima de até 6,9 Gbps.
(B) introduz Multiple Input Multiple Output (MIMO), Dual-band (2,4 GHz e 5 GHz) e Multiple Amplitude Modulation (MAM).
(C) introduz Orthogonal Frequency Division Multiple Access (OFDMA), Multi-User MIMO (MU-MIMO) aprimorado e Target Wake Time (TWT).
(D) opera na frequência de 2,4 GHz e 5 GHz, com velocidade máxima de 600 Mbps.
(E) é conhecido como Wi-Fi 5 e utiliza modulação Orthogonal Frequency Division Multiplexing (OFDM) com 256-QAM (Quadrature Amplitude Modulation).
Gabarito: C
Comentário: OFDMA, MU-MIMO aprimorado e TWT são as marcas do Wi-Fi 6. A letra E descreve o Wi-Fi 5, e a D, o Wi-Fi 4.

### FGV 2022 | TJDFT, Analista Judiciário, Suporte em Tecnologia da Informação, questão 41

Uma instituição pretende instalar uma rede Wi-Fi nas suas dependências e está analisando os padrões disponíveis no mercado. O responsável pela análise descobriu que cada geração de redes sem fio Wi-Fi possui características intrínsecas da tecnologia adotada. Em função das características dos novos celulares que foram distribuídos para os colaboradores, a instituição decidiu instalar a rede Wi-Fi baseada no padrão 802.11ax que:

(A) opera somente na faixa de 5 GHz;
(B) também é conhecido como Wi-Fi de 5ª geração;
(C) é incompatível com os outros padrões de Wi-Fi;
(D) pode operar por meio de um canal de 320 MHz;
(E) pode operar usando modulação de amplitude de quadratura QAM-1024.
Gabarito: E
Comentário: 1024-QAM é do 802.11ax. Ele também usa 2,4 GHz, é a 6ª geração e é compatível com os anteriores. Canal de 320 MHz só chegou no Wi-Fi 7.

### FGV 2024 | TJ-MS, Analista de Sistemas Computacionais, Analista de Infraestrutura de Redes, questão 34

Considere o padrão IEEE 802.11, que define especificações para redes locais sem fio (WLAN). O método de acesso ao meio empregado nesse padrão é o:

(A) CSMA/CD;
(B) FDMA;
(C) TDMA;
(D) CSMA/CA;
(E) CDMA.
Gabarito: D
Comentário: no ar não dá para detectar a colisão enquanto se transmite, então o Wi-Fi evita: CSMA/CA. O CD é da Ethernet.

### Inédita

O banco quer que qualquer notebook ligado a uma tomada de rede só consiga tráfego depois de validar usuário e senha em um servidor RADIUS.

O padrão adequado e o papel do switch nesse processo são, respectivamente,

(A) 802.1Q e suplicante.
(B) 802.1D e servidor de autenticação.
(C) 802.1p e autenticador.
(D) 802.3af e suplicante.
(E) 802.1X e autenticador.
Gabarito: E
Comentário: controle de acesso por porta é 802.1X. O notebook é o suplicante, o switch é o autenticador e o RADIUS decide.

### Inédita

Um técnico ligou dois switches com dois cabos para ter redundância. Logo depois, a rede parou, inundada por quadros de broadcast repetidos.

O padrão que mantém o segundo cabo como reserva, sem criar loop, é o

(A) IEEE 802.1D.
(B) IEEE 802.1X.
(C) IEEE 802.3af.
(D) IEEE 802.3z.
(E) IEEE 802.11ax.
Gabarito: A
Comentário: o Spanning Tree bloqueia o caminho repetido e só o libera se o principal cair. Sem ele, o broadcast circula para sempre.
