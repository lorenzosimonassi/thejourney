---
topico: fc4d7090ca415966
menu: Entrada, saída e discos
titulo: Entrada e saída, armazenamento secundário e terciário
---
## O que focar

1. **Três formas de E/S:** programada, interrupção e DMA.
2. **RAID:** 0, 1, 5, 6 e 10.
3. **DAS × NAS × SAN:** arquivo × bloco.

## 1. Como a CPU fala com os dispositivos

**O que é:** o caminho dos dados entre disco, rede ou teclado e a memória.

| Técnica | Como funciona | CPU |
|---|---|---|
| **E/S programada** (*polling*) | A CPU pergunta o tempo todo: "terminou?" | **Presa** |
| **Interrupção** | O dispositivo **avisa** quando termina | Livre enquanto espera |
| **DMA** | Um controlador copia o **bloco direto para a memória** | Só participa no início e no fim |

> [!EXEMPLO]
> *Polling* é abrir a porta a cada minuto para ver se a pizza chegou. Interrupção é a campainha. DMA é o porteiro receber e já colocar na sua mesa.

> [!PEGADINHA]
> O DMA **não elimina** a interrupção: ela ainda avisa que a transferência **acabou**.

## 2. Camadas do software de E/S

**O que é:** cada camada esconde os detalhes da de baixo.

```text
Programa do usuário
Software independente de dispositivo (nomes, buffer, proteção)
Driver do dispositivo
Tratador de interrupção
Hardware
```

- **Driver:** conhece **aquele** dispositivo.
- **Buffer:** guarda dados para compensar velocidades diferentes.
- **Spooling:** fila para dispositivo que só atende um por vez, como a impressora.

## 3. Hierarquia de armazenamento

**O que é:** quanto mais rápido, mais caro e menor.

| Nível | Exemplos | Característica |
|---|---|---|
| **Primário** | RAM, cache | **Volátil**, rápido |
| **Secundário** | HD, SSD | Permanente, sempre ligado ao sistema |
| **Terciário** | **Fita (LTO)**, disco óptico em biblioteca robotizada | Barato, lento, para **backup e arquivo** |

- **HD:** partes móveis. O tempo inclui **busca** (mover o braço) e **latência rotacional** (girar o disco).
- **SSD:** memória *flash*, **sem partes móveis**. Tem número limitado de gravações.

> [!DECORE]
> Fita é acesso **sequencial**: ótima para guardar anos de dados, péssima para achar um arquivo só.

## 4. RAID

**O que é:** vários discos trabalhando como um, para ganhar **velocidade**, **segurança** ou os dois.

| RAID | Técnica | Mínimo | Aguenta perder |
|---|---|---|---|
| **0** | Divisão (*striping*) | 2 | **Nenhum** |
| **1** | Espelho (*mirroring*) | 2 | 1 |
| **5** | Divisão + **paridade** | 3 | **1** |
| **6** | Divisão + **paridade dupla** | 4 | **2** |
| **10** | **Espelho + divisão** | 4 | 1 por par |

> [!ATENCAO]
> RAID **não é backup**. Se alguém apagar um arquivo, ele some de todos os discos.

## 5. DAS, NAS e SAN

**O que é:** três jeitos de ligar o armazenamento aos servidores.

| | O que entrega | Protocolos |
|---|---|---|
| **DAS** | Disco ligado **direto** ao servidor | SATA, SAS |
| **NAS** | **Arquivos** pela rede comum | **NFS**, **SMB/CIFS** |
| **SAN** | **Blocos** por rede dedicada | **Fibre Channel**, **iSCSI** |

**Armazenamento de objetos** (como o S3) é um quarto modelo: cada item tem dado, metadados e identificador, acessados por **API HTTP**.

> [!PEGADINHA]
> Na SAN, o servidor enxerga o volume como se fosse um **disco local**. No NAS, ele enxerga uma **pasta de rede**.

# Questões

### FCC 2022 | TRT 22ª Região, Analista Judiciário, Tecnologia da Informação, questão 50

Diante da necessidade de utilizar uma solução de armazenamento, um Analista concluiu corretamente que o RAID

(A) 3, que implementa características próximas ao extinto RAID 2, acrescenta dupla paridade às informações gravadas, ou seja, 1 disco a mais para agir como contingência. Todavia, sua montagem via software é mais simples.
(B) 10, que possui características próximas ao RAID 6, acrescenta tripla paridade às informações gravadas, ou seja, 2 discos a mais para agir como contingência. Mas isso não sacrifica a performance devido à tecnologia inovadora utilizada.
(C) 0, conhecido como Mirroring ou espelhamento, é ideal para pequenas empresas e usos domésticos, sendo implementado com apenas dois discos rígidos.
(D) 1, onde na sua implementação não ocorre redução de capacidade bruta, as informações são gravadas integralmente utilizando a tecnologia de paralelismo.
(E) 5, conhecido como Strip Set com paridade, é muito utilizado em servidores e storages com pelo menos três discos rígidos instalados. Ele cria uma camada de redundância, necessitando de parte da capacidade de armazenamento do sistema para gerar maior segurança aos dados.
Gabarito: E
Comentário: RAID 5 distribui os dados com paridade e pede pelo menos três discos. A letra C troca os nomes: espelhamento é o RAID 1, não o 0.

### FCC 2022 | TRT 14ª Região, Analista Judiciário, Tecnologia da Informação, questão 36

Considerando o contexto de Redundant Array of Inexpensive Disks (RAID), o tipo cuja configuração consiste de dois discos que armazenam os mesmos dados para garantir a redundância, comumente realizada por meio do método de espelhamento (mirroring) entre os discos, é o RAID

(A) 0.
(B) 1.
(C) 2.
(D) 5.
(E) 6.
Gabarito: B
Comentário: dois discos com os mesmos dados é espelhamento, ou RAID 1. O RAID 0 só divide os dados e não protege nada.

### FGV 2024 | TJ-MS, Analista de Sistemas Computacionais, Analista de Suporte de TI, questão 27

A equipe de infraestrutura de um órgão adquiriu novos servidores para a instalação de um novo sistema de gestão utilizado por todos os seus setores. Para aumentar a disponibilidade e segurança dos dados, os discos internos dos servidores foram configurados com RAID 1+0. Sobre essa configuração de RAID, é correto afirmar que:

(A) armazena os dados duas vezes, gravando-os no disco principal e no disco espelhado e requerendo pelo menos 2 unidades de disco;
(B) utiliza paridade de dados distribuída em todas as unidades de disco, requerendo pelo menos 3 unidades de disco;
(C) grava os dados de paridade em duas unidades, requerendo pelo menos 4 unidades de disco;
(D) espelha todos os dados em unidades secundárias e usa striping em cada conjunto de unidades, requerendo pelo menos 4 unidades de disco;
(E) combina a paridade distribuída com striping, requerendo no mínimo 6 unidades de disco.
Gabarito: D
Comentário: 1+0 é espelho com divisão, com no mínimo quatro discos. A letra A descreve o RAID 1, a B o 5 e a C o 6.

### FGV 2026 | Dataprev, Analista de TI, Arquitetura, Engenharia e Sustentação Tecnológica, questão 50

Hugo é analista de infraestrutura do DATAPREV e está mapeando soluções para implementar no armazenamento de dados de sua jurisdição. Nesse contexto, analise as afirmativas a seguir.

I. O armazenamento de objetos é um modelo que armazena dados de forma não estruturada em um espaço de endereçamento plano, eliminando a complexidade de diretórios aninhados e árvores hierárquicas das NAS tradicionais. Cada unidade de dado é um objeto autocontido, composto pelo dado bruto, metadados extensíveis e um identificador global. Em implementações modernas, o acesso aos objetos é tipicamente realizado por meio de APIs, como APIs REST sobre HTTP/HTTPS.
II. Em uma SAN baseada em Fibre Channel, o FCP permite o transporte de comandos SCSI sobre uma infraestrutura FC, sem utilizar TCP/IP para esse transporte. Em uma SAN baseada em IP que utiliza iSCSI, comandos SCSI são transportados sobre TCP/IP, possibilitando acesso em nível de bloco por meio de redes IP, comumente implementadas sobre Ethernet.
III. Um NAS (Network Attached Storage) disponibiliza armazenamento em nível de arquivo por meio de uma rede, normalmente utilizando protocolos como SMB ou NFS. O sistema de arquivos é gerenciado pelo próprio servidor ou sistema NAS, de modo que os clientes realizam operações sobre arquivos e diretórios, em vez de acessarem diretamente os dispositivos de armazenamento em nível de bloco.

Está correto o que se afirma em

(A) I, apenas.
(B) I e II, apenas.
(C) I e III, apenas.
(D) II e III, apenas.
(E) I, II e III.
Gabarito: E
Comentário: as três estão certas. Objeto usa API, SAN entrega blocos (FC ou iSCSI) e NAS entrega arquivos (SMB ou NFS).

### FGV 2024 | TJ-MS, Analista de Sistemas Computacionais, Analista de Infraestrutura de Redes, questão 43

A empresa K está montando uma network attached storages (NAS) como sistema de armazenamento voltado para conexões em redes locais. O NAS não precisa de um computador hospedeiro para funcionar, possui sistema operacional próprio e funciona como uma unidade de armazenamento em rede autônoma. Após a montagem dessa NAS, a empresa K poderá usar:

(A) a rede de armazenamento para aplicações corporativas;
(B) espaço de armazenamento para todos os pontos autorizados da rede após conectados os computadores da empresa a uma rede local;
(C) unificação dos recursos de armazenamento numa infraestrutura de dados através de uma rede exclusiva;
(D) capacidade de armazenamento para alguma aplicação de um sistema computacional, dependendo de um servidor para acesso;
(E) as informações armazenadas disponíveis para acesso direto de seu computador host, facilitando o gerenciamento.
Gabarito: B
Comentário: o NAS oferece espaço compartilhado a quem está autorizado na rede local. Rede exclusiva descreve a SAN, e depender de um servidor hospedeiro descreve o DAS.

### Inédita

Durante a cópia de um arquivo grande, a CPU de um servidor apenas informa o endereço e a quantidade de dados a um controlador. Ele transfere o bloco inteiro entre o disco e a memória e só avisa a CPU ao terminar.

A técnica empregada é

(A) E/S programada.
(B) spooling.
(C) DMA (acesso direto à memória).
(D) polling.
(E) paginação sob demanda.
Gabarito: C
Comentário: a transferência direta entre disco e memória, sem a CPU copiar cada byte, é DMA. A interrupção só aparece no fim, para avisar.

### Inédita

O banco precisa guardar por dez anos cópias de segurança de grande volume, que quase nunca serão lidas. O objetivo é o menor custo por terabyte, e uma espera de minutos para recuperar os dados é aceitável.

A opção mais adequada é

(A) uma biblioteca de fitas, que é armazenamento terciário.
(B) um arranjo RAID 0 de SSDs, que é armazenamento primário.
(C) a memória cache dos servidores.
(D) um volume SAN de alto desempenho com RAID 10.
(E) a área de troca (swap) dos servidores.
Gabarito: A
Comentário: muito volume, pouca leitura e baixo custo apontam para fita, o exemplo clássico de armazenamento terciário.

### Inédita

Um arranjo com seis discos idênticos de 2 TB foi montado em RAID 6.

A capacidade útil e a quantidade de discos que podem falhar ao mesmo tempo sem perda de dados são, respectivamente,

(A) 12 TB e nenhum disco.
(B) 10 TB e 1 disco.
(C) 6 TB e 3 discos.
(D) 8 TB e 2 discos.
(E) 10 TB e 2 discos.
Gabarito: D
Comentário: o RAID 6 gasta o espaço de dois discos com paridade. Sobram quatro discos de 2 TB, ou seja, 8 TB, e ele suporta duas falhas.
