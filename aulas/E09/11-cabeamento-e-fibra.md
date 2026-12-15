---
topico: a3b6624c433a32e9
menu: Cabeamento e fibra
titulo: Cabeamento estruturado e fibra óptica
---
## O que focar

1. **Categorias 5e, 6, 6a e 7:** frequência, velocidade e distância.
2. **Monomodo × multimodo.**
3. **NBR 14565:** estrela e o limite de 100 metros.

## 1. Categorias de par trançado

**O que é:** quanto maior a categoria, maior a frequência suportada.

| Categoria | Frequência | Velocidade em 100 m | Observação |
|---|---|---|---|
| **5e** | 100 MHz | 1 Gbps | |
| **6** | 250 MHz | 1 Gbps | 10 Gbps só em trechos curtos, até uns 55 m |
| **6a** | 500 MHz | **10 Gbps** | |
| **7** | 600 MHz | 10 Gbps | Sempre **blindado**, com conectores próprios |
| 8 | 2.000 MHz | Até 40 Gbps, mas só em 30 m | Data center |

> [!PEGADINHA]
> **Cat 6 e 10 Gbps:** a prova costuma considerar **1 Gbps**, que é a velocidade garantida nos 100 metros. Para 10 Gbps em 100 m, a resposta é **6a**.

> [!DECORE]
> 5e = 100, 6 = 250, 6a = 500 e 7 = 600 MHz.

## 2. Blindagem

**O que é:** proteção contra interferência. A sigla vem em duas partes: **cabo inteiro / cada par**.

| Sigla | Cabo inteiro | Cada par |
|---|---|---|
| **U/UTP** | Sem | Sem |
| **F/UTP** | Fita metálica | Sem |
| **S/FTP** | Malha | Fita |

*Crosstalk* (diafonia) é o sinal de um par **vazando** para o outro. As torções do par servem para reduzir isso.

## 3. NBR 14565:2019

**O que é:** a norma brasileira de **cabeamento estruturado** para edifícios.

```text
Distribuidor  --90 m (fixo)-->  Tomada  --cordões-->  Computador
|<------------- canal: no máximo 100 m ------------->|
```

- **Cabeamento horizontal:** em **estrela**, da sala técnica até cada tomada.
- **Backbone:** liga andares e prédios.
- **90 m** de trecho fixo e cerca de **10 m** de cordões.
- **MUTO:** tomada coletiva que atende **no máximo 12** áreas de trabalho.

| Norma brasileira fala em **classe** | Categoria |
|---|---|
| D | 5e |
| E | 6 |
| **Ea** | 6a |
| F | 7 |

## 4. Fibra óptica

**O que é:** um fio de vidro que conduz **luz**. Não sofre interferência elétrica.

| | **Monomodo** (SMF) | **Multimodo** (MMF) |
|---|---|---|
| Núcleo | **Fino**: cerca de 9 µm | **Grosso**: 50 ou 62,5 µm |
| Caminhos da luz | **Um** | **Vários** |
| Fonte | **Laser** | LED ou VCSEL |
| Distância | **Dezenas de km** | Centenas de metros |
| Uso | Entre cidades, WAN | Dentro do prédio, data center |
| Classes | OS1, OS2 | OM1 a OM5 |

> [!EXEMPLO]
> Monomodo é um corredor estreito: a luz vai reto. Multimodo é um salão: a luz bate nas paredes e chega espalhada. Esse espalhamento é a **dispersão modal**, que limita a distância.

> [!PEGADINHA]
> "Multi" parece melhor, mas quem vai **mais longe** é a **mono**.

## 5. Nomes Ethernet

**O que é:** o código conta a velocidade e o meio.

```text
1000 BASE - T
1000 = Mbps    BASE = banda base    T = par trançado
```

| Nome | Velocidade | Meio |
|---|---|---|
| **10BASE5** | 10 Mbps | Coaxial **grosso** |
| **10BASE2** | 10 Mbps | Coaxial **fino** |
| **10BASE-T**, **100BASE-TX**, **1000BASE-T** | 10, 100, 1.000 Mbps | Par trançado |
| **100BASE-FX** | 100 Mbps | Fibra |
| **1000BASE-SX** / **LX** | 1 Gbps | Fibra curta / longa |

# Questões

### FCC 2022 | TRT 23ª Região, Analista Judiciário, Tecnologia da Informação, questão 54

O cabo de par trançado categoria 6 atende a uma velocidade de até

(A) 10 Gbps, para uso em redes 10 Gigabit Ethernet.
(B) 1 Gbps, para uso em redes Gigabit Ethernet.
(C) 100 Gbps, para uso em redes Fast Ethernet.
(D) 1 Mbps, para uso em redes Ethernet.
(E) 100 Gbps, para uso em redes Gigabit Ethernet.
Gabarito: B
Comentário: a referência da categoria 6 é Gigabit Ethernet em 100 metros. Os 10 Gbps da letra A só valem em trechos curtos, e a banca não os aceitou.

### FCC 2025 | TRT 6ª Região, Analista Judiciário, Tecnologia da Informação, questão 35

Uma empresa precisa utilizar uma categoria de cabos de rede que suporta velocidades de até 10 Gbps em distâncias de até 100 metros e que possua uma largura de banda de até 500 MHz. A categoria indicada, nesse caso, é

(A) Cat5a
(B) Cat6a
(C) Cat4a
(D) Cat5e
(E) Cat8
Gabarito: B
Comentário: 10 Gbps, 100 metros e 500 MHz formam a descrição exata da Cat 6a. A Cat 8 vai a 2.000 MHz, mas só em 30 metros.

### FGV 2022 | TJDFT, Analista Judiciário, Suporte em Tecnologia da Informação, questão 40

A equipe de Tecnologia da Informação pretende implementar uma rede sem fio para cobrir as áreas de visitantes em um edifício comercial. De acordo com a norma ABNT NBR 14565, o cabeamento horizontal usado para atender às áreas de cobertura sem fio deve ser configurado em uma topologia:

(A) estrela;
(B) anel;
(C) de árvore;
(D) de barramento;
(E) ponto a ponto.
Gabarito: A
Comentário: na NBR 14565, o cabeamento horizontal é sempre em estrela: cada ponto vai direto ao distribuidor, inclusive os dos pontos de acesso sem fio.

### FCC 2022 | TRT 22ª Região, Analista Judiciário, Tecnologia da Informação, questão 55

No padrão Ethernet, considere os cabos:

I. De par trançado com taxa de transferência de cerca de 10 Mbps.
II. Coaxial de grande diâmetro chamado *thick Ethernet*.
III. Com taxa de transferência de 100 Mbps utilizando fibra ótica multimodo.

Os cabos descritos em I, II e III correspondem, correta e respectivamente, a

(A) 10Base2 − 100Base-T − 1000BaseTX.
(B) 100Base-T − 10Base2 − 1000BaseTX.
(C) 10Base-T − 10Base5 − 100Base-FX.
(D) 10Base2 − 10Base-T − 1000Base-FX.
(E) 10Base-T − 100Base5 − 1000BaseLX.
Gabarito: C
Comentário: T é par trançado, 10BASE5 é o coaxial grosso e FX é fibra a 100 Mbps. O coaxial fino seria o 10BASE2.

### FCC 2023 | TRT 15ª Região, Analista Judiciário, Tecnologia da Informação, questão 36

Para atender mais de uma área de trabalho, um Analista utilizou uma tomada de telecomunicações de multiusuário (MUTO) e patch cords do tipo U/UTP 24 AWG. De acordo com a norma ABNT NBR 14565:2019, o comprimento máximo dos patch cords e a quantidade máxima de áreas de trabalho atendidas pelo MUTO que o Analista pode utilizar, são, respectivamente,

(A) 30 metros e 24 áreas de trabalho.
(B) 20 metros e 12 áreas de trabalho.
(C) 90 metros e 20 áreas de trabalho.
(D) 10 metros e 48 áreas de trabalho.
(E) 5 metros e 100 áreas de trabalho.
Gabarito conferido: B
Comentário: o número que decide é o de áreas: uma MUTO atende no máximo 12. Só a letra B traz esse valor.

### FCC 2018 | TRT 6ª Região, Analista Judiciário, Tecnologia da Informação, questão 50

Os tipos de redes de computadores, LAN e WAN, requerem tecnologias de transmissão adequadas às distâncias físicas envolvidas em cada tipo de rede. Uma correta escolha de tecnologias para a LAN e para a WAN é, respectivamente,

(A) ATM e CAT5e.
(B) CAT5e e 802.11n.
(C) Token Ring e CAT6.
(D) Frame Relay e Token Ring.
(E) Fibra ótica multímodo e Frame Relay.
Gabarito: E
Comentário: fibra multimodo serve para distâncias curtas, como a LAN, e Frame Relay é tecnologia de WAN. CAT5e, CAT6 e 802.11n são de rede local.

### Inédita

O banco vai ligar dois data centers separados por 35 km com um enlace óptico próprio, sem repetidores no caminho.

A fibra adequada é a

(A) multimodo OM3, com núcleo de 50 µm.
(B) multimodo OM1, com fonte LED.
(C) multimodo, por ter vários modos de propagação.
(D) monomodo, com núcleo de cerca de 9 µm e laser.
(E) monomodo, com núcleo de 62,5 µm e LED.
Gabarito: D
Comentário: longa distância pede monomodo, com núcleo fino e laser. Na letra E, o núcleo e a fonte são de multimodo.

### Inédita

Em um escritório, o cabo fixo entre a sala técnica e a tomada mede 97 metros, e os cordões somam mais 8 metros.

Pela NBR 14565, o projeto

(A) está correto, pois o limite de 100 metros vale só para fibra.
(B) está correto, pois os cordões não entram na conta.
(C) está errado, pois passa dos 90 metros fixos e dos 100 metros de canal.
(D) está errado, pois o limite do trecho fixo é de 50 metros.
(E) estaria correto apenas com cabo de categoria 6.
Gabarito: C
Comentário: o trecho fixo vai até 90 metros, e o canal completo, com cordões, até 100. Trocar a categoria não muda esses limites.

### Inédita

Um técnico precisa escolher um cabo com blindagem individual em cada par, frequência de 600 MHz e conectores próprios, diferentes do RJ-45 comum.

Trata-se da categoria

(A) 5e.
(B) 6, do tipo U/UTP.
(C) 6a, do tipo U/UTP.
(D) 5e, do tipo F/UTP.
(E) 7.
Gabarito: E
Comentário: 600 MHz e blindagem por par são marcas da categoria 7. A 6a vai a 500 MHz e existe em versão sem blindagem.
