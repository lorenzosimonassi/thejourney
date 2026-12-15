---
topico: 7086cbd17f2a0ca8
menu: Camadas e cliente
titulo: Multicamadas, cliente-servidor e objetos distribuídos
---
## O que focar

1. **O papel de cada camada** e onde cada coisa mora.
2. ***Layer* × *tier*:** divisão lógica × física.
3. **Objetos distribuídos:** *stub*, *skeleton* e as siglas.

## 1. Cliente-servidor

**O que é:** o **cliente pede**, o **servidor responde**. A iniciativa é sempre do cliente.

| Modelo | Como funciona | Exemplo |
|---|---|---|
| **2 camadas** | O cliente fala **direto com o banco** | Programa instalado no computador |
| **3 camadas** | Há um servidor de aplicação **no meio** | Sistema web |
| **N camadas** | O meio é dividido em **mais partes** | Internet banking |
| ***Peer-to-peer*** | Todos são cliente **e** servidor | Compartilhamento de arquivos |

| Cliente | Onde fica a regra |
|---|---|
| **Magro** (*thin*) | No **servidor** |
| **Gordo** (*fat*) | Boa parte no **cliente** |

> [!PEGADINHA]
> No P2P **não há** servidor central fixo. Se a opção diz que o P2P "designa um host como servidor", está errada.

## 2. As três camadas

**O que é:** separar o sistema por responsabilidade, para mudar uma parte sem mexer nas outras.

```text
Apresentação   tela, navegador, aplicativo
     |
Negócio        regras: limite, juros, validação
     |
Persistência   banco de dados
```

| Camada | Onde costuma rodar |
|---|---|
| **Apresentação** | Máquina do cliente e servidor web |
| **Negócio** (lógica, aplicação) | **Servidor de aplicação** |
| **Persistência** (dados) | Servidor de **banco de dados** |

> [!DECORE]
> Cada camada conversa só com a **vizinha**. A tela **nunca** acessa o banco direto.

> [!EXEMPLO]
> O banco troca o Oracle pelo PostgreSQL. Com camadas bem separadas, só a persistência muda. A tela e o cálculo de juros ficam iguais.

## 3. Layer e tier

**O que é:** duas palavras que em português viram "camada", mas são coisas diferentes.

| Termo | Divisão | Pergunta |
|---|---|---|
| ***Layer*** | **Lógica** | Como o **código** está organizado? |
| ***Tier*** | **Física** | Em que **máquina** roda? |

> [!PEGADINHA]
> Três *layers* podem rodar em **um** único *tier*: o código é bem dividido, mas está tudo no mesmo servidor.

**Ganhos:** manutenção, reuso e escala separada por camada. **Custos:** mais comunicação, mais latência e mais partes para administrar.

## 4. Escalar

**O que é:** aumentar a capacidade quando o uso cresce.

| Tipo | O que faz | Limite |
|---|---|---|
| **Vertical** (*scale up*) | **Máquina maior** | O tamanho da máquina |
| **Horizontal** (*scale out*) | **Mais máquinas** | Exige balanceador e, de preferência, aplicação sem estado |

> [!DECORE]
> **V**ertical: **v**itaminar a máquina. **H**orizontal: colocar outra **ao lado**.

## 5. Objetos distribuídos

**O que é:** chamar um método de um objeto que está em **outra máquina** como se fosse local.

| Peça | Papel |
|---|---|
| ***Stub*** (*proxy*) | Representa o objeto remoto **no cliente** |
| ***Skeleton*** | Recebe a chamada **no servidor** |
| ***Marshalling*** | Empacotar os parâmetros para viajar na rede |
| **Registro / nomes** | Onde se descobre o objeto |

| Tecnologia | Marca |
|---|---|
| **CORBA** | Várias linguagens, com interface em **IDL** e um intermediário **ORB** |
| **Java RMI** | Só entre programas **Java** |
| **DCOM** | Microsoft |
| **EJB** | Componentes de negócio do Java corporativo |

> [!DECORE]
> CORBA = **IDL + ORB**. RMI = **Java com Java**.

> [!ATENCAO]
> Hoje, sistemas novos preferem **REST**, **gRPC** e mensageria. O **gRPC** herda a ideia de chamada remota: contrato em *Protocol Buffers*, *stubs* gerados e transporte por HTTP/2.

# Questões

### FCC 2014 | TJ-AP, Analista Judiciário, TI, Desenvolvimento de Sistemas, questão 36

Uma arquitetura muito comum em aplicações web é o Modelo Arquitetural 3 Camadas:

I. Camada de Persistência.
II. Camada de Lógica de Negócio.
III. Camada de Apresentação.

Neste modelo, a correta associação dos componentes com as camadas é

(A) I-Servidor de Banco de Dados - II-Servidor de Aplicação - III-Máquina Cliente.
(B) I-Servidor Web - II-Servidor Cliente - III-Servidor de Aplicação.
(C) I-Servidor Web - II-Servidor de Banco de Dados - III-Máquina Cliente.
(D) I-Servidor de Banco de Dados - II-Máquina Cliente - III-Servidor de Aplicação.
(E) I-Máquina Cliente - II-Servidor de Banco de Dados - III-Servidor Web.
Gabarito conferido: A
Comentário: dados no banco, regra no servidor de aplicação e tela na máquina do cliente.

### Inédita

Um sistema tem o código dividido em apresentação, negócio e persistência, mas todas as partes são executadas em um único servidor. É correto afirmar que o sistema possui

(A) três *tiers* e uma *layer*.
(B) três *tiers* e três *layers*.
(C) três *layers* e um *tier*.
(D) uma *layer* e um *tier*.
(E) arquitetura *peer-to-peer*.
Gabarito: C
Comentário: *layer* é a divisão lógica do código (três). *Tier* é a divisão física (uma máquina).

### Inédita

Para atender ao dia de pagamento, um banco passou de 4 para 12 servidores de aplicação iguais, atrás de um balanceador de carga. A estratégia adotada foi

(A) escalabilidade vertical.
(B) normalização.
(C) replicação de esquema.
(D) migração para duas camadas.
(E) escalabilidade horizontal.
Gabarito: E
Comentário: mais máquinas lado a lado é escala horizontal. Trocar por uma máquina maior seria vertical.

### Inédita

Em uma arquitetura de objetos distribuídos, o componente que fica no lado do cliente, oferece a mesma interface do objeto remoto e encaminha as chamadas pela rede é o

(A) *skeleton*.
(B) *stub*.
(C) ORB.
(D) SGBD.
(E) *listener*.
Gabarito: B
Comentário: o *stub* representa o objeto remoto no cliente. O *skeleton* (A) recebe a chamada no servidor.

### Inédita

Um aplicativo instalado nos computadores das agências contém as regras de negócio e acessa o banco de dados diretamente. Cada mudança de regra exige reinstalar o programa em todas as máquinas. A melhoria arquitetural mais adequada é

(A) aumentar a memória dos computadores das agências.
(B) mover as regras de negócio para a camada de apresentação.
(C) adotar cliente gordo em todas as agências.
(D) centralizar as regras em um servidor de aplicação, em uma arquitetura de três camadas.
(E) permitir que cada agência tenha suas próprias regras.
Gabarito: D
Comentário: o problema descrito é o das duas camadas com cliente gordo. Com a regra no servidor, a mudança é feita em um só lugar.
