---
topico: 7b71c856d138ac87
menu: Tipos de rede
titulo: Meios de transmissão, comutação, tipos de rede e equipamentos
---
## O que focar

1. **Circuito × pacote × célula.**
2. **Equipamento × camada:** hub, switch, roteador.
3. **Siglas de alcance:** PAN, LAN, MAN, WAN e as versões sem fio.

## 1. Meios de transmissão

**O que é:** por onde o sinal viaja.

| Tipo | Meio | Característica |
|---|---|---|
| **Guiado** | **Par trançado** | Barato, até 100 m |
| | **Coaxial** | Mais blindado, usado em TV a cabo |
| | **Fibra óptica** | Luz: longe, rápida, **imune a interferência elétrica** |
| **Não guiado** | Rádio, micro-ondas, satélite, infravermelho | Pelo ar |

**Sentido da comunicação:**

- **Simplex:** só vai (rádio FM).
- **Half-duplex:** vai **ou** vem (walkie-talkie).
- **Full-duplex:** vai **e** vem ao mesmo tempo (telefone).

## 2. Comutação

**O que é:** como a rede leva os dados da origem ao destino.

| | **Circuitos** | **Pacotes** |
|---|---|---|
| Antes de enviar | **Estabelece** a chamada | Não precisa |
| Caminho | **Dedicado** | Compartilhado, pode variar |
| Banda | Reserva **fixa** | Reserva **dinâmica** |
| Desperdício no silêncio | **Sim** | Não |
| Congestionamento | Só ao iniciar a chamada | Em **cada pacote** |
| Se um nó cair | A conexão cai | Os pacotes **desviam** |
| Exemplo | Telefonia antiga | Internet |

A comutação de pacotes usa ***store-and-forward***: cada nó recebe tudo, guarda e repassa.

**Células** são pacotes de **tamanho fixo e pequeno**. O exemplo é o **ATM**, com **53 bytes** (48 de dados e 5 de cabeçalho).

> [!DECORE]
> Circuito é **trilho de trem** reservado só para você. Pacote é **carro na avenida**: divide a pista e pode mudar de rota.

## 3. Alcance das redes

**O que é:** a classificação pelo tamanho da área.

| Com fio ou geral | Área | Versão sem fio | Exemplo sem fio |
|---|---|---|---|
| **PAN** | Pessoal, poucos metros | **WPAN** | Bluetooth, Zigbee |
| **LAN** | Prédio | **WLAN** | Wi-Fi (802.11) |
| **MAN** | Cidade | **WMAN** | WiMAX (802.16) |
| **WAN** | Países | **WWAN** | 4G, 5G |

> [!PEGADINHA]
> O **W** de **WAN** é de *Wide* (ampla), não de *Wireless*. WAN costuma usar fibra.

## 4. Topologias

**O que é:** o desenho das ligações.

| Topologia | Ponto forte | Ponto fraco |
|---|---|---|
| **Estrela** | Um cabo rompido afeta **só aquele** computador | O **centro** é ponto único de falha |
| **Barramento** | Pouco cabo | Uma quebra para tudo |
| **Anel** | Acesso organizado | Uma quebra pode parar o anel |
| **Malha** | Vários caminhos | Cara: ligações crescem **muito** com os nós |

Malha completa usa **n × (n − 1) ÷ 2** ligações. Com 10 nós, são 45.

## 5. Equipamentos

**O que é:** quem liga o quê, e em que camada do modelo OSI.

| Equipamento | Camada | Decide por | Separa |
|---|---|---|---|
| **Hub / repetidor** | 1, Física | Nada: repete para todos | Nada |
| **Bridge** | 2, Enlace | MAC | Colisão |
| **Switch** | 2, Enlace | **MAC** | **Colisão**, uma por porta |
| **Roteador** | 3, Rede | **IP** | Colisão e **broadcast** |
| **Gateway** | Até a 7 | Conteúdo | Liga redes com **protocolos diferentes** |

**Modos do switch:**

- ***Cut-through*:** lê o destino e já repassa. Rápido, **sem checar erro**.
- ***Store-and-forward*:** recebe tudo, **confere** e só então repassa.

> [!DECORE]
> Switch separa **colisão**. Para separar **broadcast**, é preciso roteador ou **VLAN**.

# Questões

### FCC 2022 | TRT 23ª Região, Analista Judiciário, Tecnologia da Informação, questão 51

Na comutação por circuitos, a configuração de chamadas, a reserva de largura de banda e o caminho físico são, correta e respectivamente,

(A) obrigatória, dinâmica e dedicado.
(B) obrigatória, fixa e dedicado.
(C) não necessária, dinâmica e não dedicado.
(D) não necessária, fixa e não dedicado.
(E) obrigatória, fixa e não dedicado.
Gabarito: B
Comentário: no circuito, a chamada precisa ser estabelecida, a banda fica reservada de forma fixa e o caminho é dedicado.

### FCC 2022 | TRT 23ª Região, Analista Judiciário, Tecnologia da Informação, questão 52

Na comutação de pacotes é utilizado o tipo de transmissão

(A) store-oriented-band e a reserva de largura de banda é dinâmica.
(B) store-and-backward e a reserva de largura de banda é fixa.
(C) telemétrico e a reserva de largura de banda é dinâmica.
(D) fim-a-fim e a reserva de largura de banda é fixa.
(E) store-and-forward e a reserva de largura de banda é dinâmica.
Gabarito: E
Comentário: cada nó armazena o pacote e depois encaminha (store-and-forward). A banda é usada sob demanda, de forma dinâmica.

### FCC 2018 | TRT 6ª Região, Analista Judiciário, Tecnologia da Informação, questão 49

Para a escolha da técnica de comutação a ser utilizada no canal de comunicação entre duas LANs de uma mesma empresa localizadas geograficamente distantes (500 km), um Analista especializado em Tecnologia da Informação deve considerar que na comutação de pacotes

(A) a reserva de largura de banda é fixa.
(B) há um caminho físico dedicado.
(C) a falha em um roteador é fatal.
(D) a entrega é na mesma ordem do envio.
(E) não há desperdício de banda.
Gabarito: E
Comentário: como a banda não fica reservada, não há desperdício quando ninguém fala. As outras opções descrevem a comutação de circuitos.

### FGV 2024 | TJ-MS, Analista de Sistemas Computacionais, Analista de Suporte de TI, questão 42

A empresa multinacional J está mudando sua sede nacional do campus X para o campus Y na mesma cidade. Para isso, será necessário reconfigurar todas as redes existentes e novas no novo local. Inicialmente serão configuradas as seguintes redes: PAN, LAN, VLAN e MAN. A empresa J precisará configurar cada uma dessas redes, respectivamente, para:

(A) a impressora reservada para o chefe de departamento; as máquinas locais de um departamento; a subdivisão da rede física em redes lógicas por departamento; e a conexão da nova sede com a matriz em outro país;
(B) mouse e teclado sem fio dos colaboradores; uma impressora disponível a todos de um departamento; a segmentação da rede física em redes lógicas para departamentos diferentes; e a conexão da sede nova com a sede antiga;
(C) as máquinas locais de um departamento; a conexão da sede nova com a antiga; uma impressora sem fio de uso exclusivo; e uma impressora disponível a todos de um departamento;
(D) uma impressora disponível a todos de um departamento; as máquinas locais de um departamento; a conexão da sede nova com a antiga; e a conexão da nova sede com a matriz em outro país;
(E) uma impressora sem fio de uso exclusivo; a subdivisão da rede física em redes lógicas por departamento; as máquinas locais de um departamento; a impressora reservada para o chefe de departamento.
Gabarito: B
Comentário: PAN é pessoal (mouse e teclado), LAN é do departamento, VLAN divide logicamente e MAN liga duas sedes na mesma cidade.

### FGV 2024 | TJ-RR, Analista Judiciário, Infraestrutura de Tecnologia da Informação, questão 50

Com relação aos tipos de redes de computadores e suas arquiteturas, considere as afirmativas a seguir.

I. Uma rede LAN e uma rede WAN se diferenciam apenas pelo fato de a WAN ser uma rede sem fio.
II. As WAN costumam usar meios físicos apropriados para longas distâncias, como fibras óticas, pois os enlaces entre dois nós podem ter que cobrir distâncias grandes.
III. A topologia em estrela minimiza o tamanho do cabeamento necessário em uma rede de mais de 8 nós regularmente espaçados pela área de uma WAN.

Está correto o que se afirma em

(A) I, apenas.
(B) II, apenas.
(C) III, apenas.
(D) I e II, apenas.
(E) II e III, apenas.
Gabarito: B
Comentário: só a II está certa. WAN não significa sem fio, e a estrela gasta mais cabo em áreas grandes, pois tudo vai até o centro.

### FCC 2018 | TRT 6ª Região, Analista Judiciário, Tecnologia da Informação, questão 51

Em uma rede de computadores, diferentes tipos de elementos e dispositivos de interconexão são utilizados. Cada um deles opera sobre protocolos específicos das camadas hierárquicas do modelo de referência OSI e da arquitetura TCP/IP. Considerando o modelo OSI, a Bridge, o Hub e o Roteador são mapeados, correta e respectivamente, nas camadas

(A) de Enlace, Física e de Rede.
(B) Física, Física e de Enlace.
(C) de Rede, Física e de Rede.
(D) Física, de Enlace e de Rede.
(E) de Rede, de Enlace e de Rede.
Gabarito: A
Comentário: bridge trabalha com MAC (Enlace), hub só repete sinal (Física) e roteador usa IP (Rede).

### FCC 2022 | TRT 23ª Região, Analista Judiciário, Tecnologia da Informação, questão 53

O switch pode executar verificação de erros antes de encaminhar dados, o que o torna muito eficiente, pois

(A) encaminha todos os pacotes para todas as portas, entretanto evita a colisão dos hosts mediante o uso da tecnologia de marcação de endereçamento de enlace antes do envio.
(B) encaminha apenas os pacotes corretos para todas as portas, mas não garante a não colisão dos hosts.
(C) não encaminha pacotes com erros e encaminha pacotes bons seletivamente apenas para a porta correta, ou seja, ele divide o domínio de colisão dos hosts, mas o domínio de broadcast permanece o mesmo.
(D) não encaminha pacotes com erros e encaminha pacotes bons seletivamente apenas para a porta correta porque ele divide o domínio de colisão dos hosts e o domínio de broadcast.
(E) encaminha os pacotes corretos para todas as portas e divide o domínio de colisão dos hosts, mas o domínio de broadband permanece o mesmo.
Gabarito: C
Comentário: o switch descarta quadros com erro e envia só para a porta certa. Ele divide o domínio de colisão, mas o broadcast continua chegando a todos.

### FGV 2026 | Dataprev, Analista de TI, Arquitetura, Engenharia e Sustentação Tecnológica, questão 41

Um analista de infraestrutura de TI foi designado para liderar o projeto de reestruturação e expansão da rede de uma corporação. O escopo do projeto envolve modernizar a LAN da matriz, implementar uma nova rede sem fio e estabelecer uma interligação WAN com uma filial em outro estado. Com base nos conceitos de meios de transmissão, classificação e topologias de redes, assinale a opção tecnicamente correta a ser considerada no projeto.

(A) Utilização da fibra óptica multimodo na implementação de backbone WAN de dezenas de quilômetros, por permitir distâncias maiores sem regeneração de sinal do que a fibra monomodo.
(B) Operação padrão da rede WAN que interliga a matriz à filial como um único domínio de broadcast, propagando quadros de difusão da camada de enlace de forma transparente entre os sites, sem necessidade de roteamento.
(C) Utilização do padrão IEEE 802.11 para configurar uma infraestrutura de rede sem fio corporativa do tipo WPAN (Wireless Personal Area Network), ideal para cobrir as extensas áreas dos andares do prédio administrativo.
(D) Implementação da topologia física em estrela na LAN com switches, onde a ruptura do cabo de um terminal afeta apenas aquele equipamento, enquanto a falha do switch representa um ponto único de falha para os nós daquele segmento.
(E) Aplicação de uma topologia em malha total (full-mesh) na LAN, interconectando todos os nós diretamente, destacando-se pela alta disponibilidade e baixo custo, uma vez que a quantidade de cabeamento escala linearmente com a adição de novos nós.
Gabarito: D
Comentário: na estrela, um cabo rompido derruba só um terminal, mas o switch central é ponto único de falha. Na letra A está trocado: quem vai longe é a fibra monomodo.

### Inédita

Uma tecnologia de rede divide a informação em unidades pequenas e de tamanho sempre igual, de 53 bytes, para que os equipamentos as encaminhem com atraso previsível.

Trata-se da comutação de

(A) circuitos, usada na telefonia analógica.
(B) mensagens, usada no correio eletrônico.
(C) pacotes, usada no protocolo IP.
(D) células, usada no ATM.
(E) quadros, usada no Ethernet.
Gabarito: D
Comentário: tamanho fixo de 53 bytes é a célula ATM. Pacotes IP e quadros Ethernet têm tamanho variável.

### Inédita

Associe corretamente cada tecnologia sem fio ao seu tipo de rede: Bluetooth, Wi-Fi, WiMAX e 5G.

(A) WLAN, WPAN, WWAN e WMAN.
(B) WPAN, WMAN, WLAN e WWAN.
(C) WPAN, WLAN, WMAN e WWAN.
(D) WWAN, WLAN, WPAN e WMAN.
(E) WLAN, WLAN, WMAN e WPAN.
Gabarito: C
Comentário: do menor ao maior alcance: pessoal (Bluetooth), local (Wi-Fi), metropolitana (WiMAX) e ampla (5G).
