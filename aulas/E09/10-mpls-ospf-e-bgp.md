---
topico: bc91ae5a40b8cbcf
menu: MPLS, OSPF e BGP
titulo: MPLS, OSPF e BGP
---
## O que focar

1. **OSPF × BGP:** dentro × entre sistemas autônomos.
2. **Custo do OSPF** e eleição do DR.
3. **MPLS:** encaminha por rótulo.

## 1. Roteamento dinâmico

**O que é:** roteadores trocam informações e montam as rotas **sozinhos**.

**Sistema autônomo (AS)** é um conjunto de redes sob a mesma administração, como uma operadora ou um banco.

| Família | Onde | Exemplos |
|---|---|---|
| **IGP** | **Dentro** do AS | RIP, EIGRP, **OSPF**, IS-IS |
| **EGP** | **Entre** ASs | **BGP** |

| Tipo | Como pensa | Exemplo |
|---|---|---|
| **Vetor de distância** | "Meu vizinho disse que é por ali" | RIP (conta saltos, máximo 15) |
| **Estado de enlace** | Cada um tem o **mapa completo** | **OSPF** |
| **Vetor de caminho** | Olha a lista de ASs até o destino | **BGP** |

## 2. OSPF

**O que é:** protocolo interno que calcula o **caminho de menor custo** com o algoritmo de **Dijkstra**.

- Roda **direto sobre o IP** (protocolo **89**), sem TCP nem UDP.
- **Custo:** quanto maior a banda, **menor** o custo.
- **Áreas:** dividem a rede. Todas se ligam à **área 0** (*backbone*).
- Caminhos de **mesmo custo** dividem a carga.

> [!EXEMPLO]
> De R1 a uma rede atrás de R4: soma-se o custo das interfaces **de saída**. 2 (R1) + 5 (R2) + 10 (R4) = **17**.

**Roteador designado (DR):** em redes com vários roteadores no mesmo segmento, um deles centraliza as trocas.

1. Vence a **maior prioridade**.
2. Empatou? Vence o **maior router-ID**.
3. Prioridade **0 nunca** é eleito.

> [!PEGADINHA]
> "OSPF usa TCP porta 89" está **errado**. 89 é o **número do protocolo IP**, não uma porta.

## 3. BGP

**O que é:** o protocolo que **liga a internet**. Decide por **políticas**, não só pela distância.

| Item | Detalhe |
|---|---|
| Transporte | **TCP 179** |
| **eBGP** | Entre ASs **diferentes** |
| **iBGP** | Dentro do **mesmo** AS |
| **AS_PATH** | Lista de ASs atravessados: **evita loops** |
| **LOCAL_PREF** | Preferência **interna**: vence o **maior** |

> [!EXEMPLO]
> O banco tem duas operadoras. Com BGP, anuncia seu bloco de IPs pelas duas. Se uma cair, a internet o encontra pela outra.

> [!ATENCAO]
> **Sequestro de rota** (*BGP hijack*): alguém anuncia blocos que não são seus. O **RPKI** combate isso, validando quem pode anunciar.

## 4. MPLS

**O que é:** encaminhamento por **rótulos curtos**, sem consultar a tabela de rotas IP a cada salto. Por ficar entre as camadas 2 e 3, é chamado de "camada **2,5**".

```text
Cliente -> [LER põe rótulo] -> [LSR troca] -> [LSR troca] -> [LER tira] -> Cliente
```

| Sigla | Papel |
|---|---|
| **LER** | Roteador da **borda**: coloca e tira o rótulo |
| **LSR** | Roteador do **meio**: **troca** o rótulo |
| **LSP** | O **caminho** percorrido |
| **LDP** | Protocolo que **distribui** os rótulos |

O rótulo tem **32 bits**: 20 do rótulo, 3 de classe (QoS), 1 de fim da pilha e 8 de TTL.

**Para que serve:** VPNs de operadora, engenharia de tráfego e QoS.

> [!PEGADINHA]
> O MPLS **separa** o tráfego dos clientes, mas **não cifra** por padrão. Para ter sigilo, soma-se IPsec.

# Questões

### FGV 2024 | TJ-MS, Analista de Sistemas Computacionais, Analista de Infraestrutura de Redes, questão 33

Suponha que o Tribunal de Justiça esteja analisando implementar o protocolo de roteamento OSPF (Open Shortest Path First) em sua rede corporativa. Sobre o OSPF, é correto afirmar que se trata de um protocolo de roteamento:

(A) de vetor de distância que utiliza o algoritmo Dijkstra para calcular as rotas mais curtas em uma rede;
(B) que não pode ser implementado em uma rede corporativa, sendo incapaz de lidar com ambientes complexos de rede;
(C) que utiliza o algoritmo Bellman-Ford para determinar as rotas mais curtas e troca informações de roteamento de forma dinâmica e frequente;
(D) que calcula rotas com base na contagem de saltos e atualizações periódicas;
(E) baseado em estado de enlace que utiliza informações detalhadas sobre a topologia da rede para calcular rotas.
Gabarito: E
Comentário: OSPF é de estado de enlace e conhece a topologia. Dijkstra está certo na letra A, mas "vetor de distância" não. Bellman-Ford e saltos são do RIP.

### FGV 2024 | TJ-RR, Analista Judiciário, Infraestrutura de Tecnologia da Informação, questão 54

A rede de uma empresa é conectada por 04 (quatro) roteadores que estão operando o protocolo de roteamento dinâmico OSPF (*Open Shortest Path First*) para IPv4, conforme apresentado pela tabela abaixo.

| Roteador | Área OSPF | Interface de Rede | IP/Mascara de Rede | Custo OSPF |
|---|---|---|---|---|
| R1 | 0 | 0/1 | 192.168.0.1/30 | 2 |
| R1 | 1 | 0/0 | 192.168.1.254/24 | 10 |
| R2 | 0 | 0/0 | 192.168.0.2/30 | 2 |
| R2 | 0 | 0/1 | 192.168.2.254/24 | 10 |
| R2 | 0 | 0/2 | 192.168.0.6/30 | 4 |
| R2 | 0 | 0/3 | 192.168.0.10/30 | 5 |
| R3 | 0 | 0/1 | 192.168.0.5/30 | 4 |
| R3 | 2 | 0/0 | 192.168.3.254/24 | 10 |
| R4 | 0 | 0/1 | 192.168.0.9/30 | 5 |
| R4 | 3 | 0/0 | 192.168.4.254/24 | 10 |

Diante do exposto, analise afirmativas a seguir.

I. O protocolo OSPF para IPv4, utilizado para configuração de rotas em roteadores, utiliza o protocolo TCP, na porta 89, na comunicação entre os roteadores.
II. Após atingir a convergência, o custo observado pelo roteador "R1" para alcançar a rede 192.168.4.0/24 é de 17.
III. Os pacotes enviados pelo computador com IP 192.168.1.1 para o computador com IP 192.168.3.1 passarão pelos roteadores R1, R2 e R3, nesta ordem.

Está correto o que se afirma em

(A) I, apenas.
(B) I e II, apenas.
(C) II e III apenas.
(D) II apenas.
(E) III apenas.
Gabarito: C
Comentário: a I erra, pois OSPF roda direto sobre IP (protocolo 89). Na II, 2 + 5 + 10 = 17. Na III, R1 só chega ao R3 passando pelo R2.

### FCC 2022 | TRT 14ª Região, Analista Judiciário, Tecnologia da Informação, questão 60

Em relação a eleição do roteador designado (DR) em uma rede de multi-acesso configurada com OSPF,

(A) o roteador com valor de prioridade igual a 0 configurada na interface será eleito o DR.
(B) o roteador com o menor endereço de IP de loopback será eleito o DR.
(C) roteadores configurados com a prioridade da interface igual a 255 não participam da eleição do DR.
(D) a eleição do DR ocorre por meio do envio de mensagens em unicast entre os roteadores com prioridade da interface configurada com 0.
(E) caso ocorra empate entre dois roteadores na eleição do DR, vence aquele que possui maior router-ID.
Gabarito: E
Comentário: no empate de prioridade, vence o maior router-ID. Prioridade 0 significa justamente não participar da eleição.

### FCC 2022 | TRT 19ª Região, Analista Judiciário, Tecnologia da Informação, questão 55

Dos protocolos que priorizam chegar mais rápido de acordo com a banda, existe o protocolo OSPF, que faz uso

(A) do protocolo de proteção BGP, que tem como objetivo especificar a central de segurança starvation com mensagens provenientes da camada de aplicação.
(B) de um programa nomeado algoritmo Dijkstra, que tem como objetivo registrar um banco de dados central/local com mensagens emanadas de todos os roteadores.
(C) do algoritmo de BGP e do protocolo SIP H.323, que têm como objetivo registrar um banco de dados central/local com mensagens provenientes da camada de transporte.
(D) do protocolo de proteção SIP H.323, que tem como objetivo especificar a central de segurança starvation com mensagens provenientes da camada de aplicação.
(E) de um programa nomeado algoritmo Dijkstra, que tem como objetivo especificar a central de segurança starvation com mensagens provenientes da camada de aplicação.
Gabarito: B
Comentário: o OSPF usa Dijkstra sobre o banco de dados montado com as mensagens dos roteadores. As outras opções misturam siglas sem relação, como SIP e starvation.

### FCC 2022 | TRT 22ª Região, Técnico Judiciário, Tecnologia da Informação, questão 53

Os roteadores baseados no OSPF

(A) permitem balanceamento de carga no modo router balance somente.
(B) tanto quanto aqueles baseados no BGP não contemplam o balanceamento de carga no modo padrão de funcionamento.
(C) permitem, assim como no BGP, apenas o balanceamento de carga reversa, ou seja, se existir mais de uma rota de retorno para uma dada origem, o roteador pode dividir os quadros entre elas de modo a reduzir o tráfego de retorno.
(D) não contemplam o balanceamento de carga que somente é contemplado pelo protocolo BGP.
(E) permitem balanceamento de carga, ou seja, se existir mais de uma rota para um dado destino, o roteador pode dividir os datagramas entre elas de modo a reduzir o tráfego em cada um dos caminhos.
Gabarito: E
Comentário: com rotas de mesmo custo para o destino, o OSPF divide o tráfego entre elas. As demais negam ou inventam limites para esse recurso.

### FGV 2022 | TJDFT, Analista Judiciário, Suporte em Tecnologia da Informação, questão 39

Um órgão público possui algumas unidades distantes geograficamente umas das outras e está pesquisando soluções que sejam confiáveis e que suportem criptografia para conectar as unidades entre si. Sobre as tecnologias MPLS (Multi-Protocol Label Switching) e SDWAN (Software-Defined Wide Area Network), é correto afirmar que:

(A) as duas tecnologias podem coexistir numa mesma rede;
(B) o desempenho da aplicação é sempre previsível na tecnologia SD-WAN;
(C) a tecnologia MPLS opera na camada de transporte da arquitetura TCP/IP;
(D) a tecnologia SD-WAN consegue usar criptografia ponta a ponta, mas o MPLS não suporta;
(E) em relação ao tráfego de dados, o MPLS distribui os dados por diversos caminhos, e a SD-WAN utiliza sempre o mesmo caminho.
Gabarito: A
Comentário: muitas empresas usam as duas juntas: a SD-WAN escolhe entre o link MPLS e a internet. O MPLS não é da camada de transporte, e nele também se pode usar criptografia.

### Inédita

Um banco possui blocos de IP próprios e contratou duas operadoras de internet. Quer anunciar suas redes pelas duas e controlar por qual delas o tráfego sai.

O protocolo de roteamento adequado é o

(A) RIP, por contar saltos até 15.
(B) OSPF, por usar o algoritmo de Dijkstra.
(C) LDP, por distribuir rótulos.
(D) BGP, por trocar rotas entre sistemas autônomos com base em políticas.
(E) VRRP, por dar redundância de gateway.
Gabarito: D
Comentário: conversar com operadoras é trocar rotas entre sistemas autônomos, tarefa do BGP. O LOCAL_PREF, por exemplo, define a saída preferida.

### Inédita

Em uma rede MPLS, um pacote IP chega ao primeiro roteador da operadora, recebe um rótulo e segue por roteadores internos que apenas trocam esse rótulo.

O roteador que inseriu o rótulo e os que o trocam no caminho são, respectivamente,

(A) LER e LSR.
(B) LSR e LER.
(C) DR e BDR.
(D) LSP e LDP.
(E) LDP e LER.
Gabarito: A
Comentário: o E de LER é de borda (edge). Quem fica no meio só comuta rótulos, e é o LSR. LSP é o caminho, e LDP é o protocolo.

### Inédita

Um roteador BGP recebe do vizinho uma rota cujo AS_PATH já contém o número do seu próprio sistema autônomo.

O comportamento padrão é

(A) aceitar a rota e aumentar sua preferência.
(B) encaminhar a rota pelo protocolo OSPF.
(C) descartar a rota, para evitar loop.
(D) trocar a conexão de TCP para UDP.
(E) eleger um novo roteador designado.
Gabarito: C
Comentário: ver o próprio número na lista significa que o caminho já passou por ali. Aceitar criaria um loop, então a rota é descartada.
