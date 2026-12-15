---
topico: e9c7fa93f13d806c
menu: Memória virtual
titulo: Memória: paginação, segmentação e memória virtual
---
## O que focar

1. **Paginação × segmentação:** tamanho fixo × tamanho variável.
2. **Memória virtual:** MMU, falta de página e *thrashing*.
3. **Fragmentação** interna × externa.

## 1. Memória virtual

**O que é:** o sistema usa o **disco** para dar a impressão de que há **mais memória** do que a RAM real.

```text
Processo --endereço virtual--> MMU --endereço físico--> RAM
                                |
                                +-- página ausente --> busca no disco
```

- A **MMU** é o **hardware** que traduz endereço virtual em físico.
- A **TLB** é um cache da MMU com as traduções recentes.

> [!EXEMPLO]
> Sua mesa (RAM) é pequena e o armário (disco) é grande. Você deixa na mesa só o que está usando.

## 2. Paginação

**O que é:** dividir tudo em pedaços de **tamanho fixo**.

| Nome | Onde fica |
|---|---|
| **Página** | Memória **virtual** |
| **Quadro** (*frame*) | Memória **física** |
| **Tabela de páginas** | Diz em que quadro está cada página |

Quando a página não está na RAM, ocorre uma **falta de página** (*page fault*): o processo espera e o sistema busca no disco.

> [!PEGADINHA]
> Falta de página **não é erro** do programa. É funcionamento normal da memória virtual.

## 3. Segmentação

**O que é:** dividir o programa em partes **lógicas**, de **tamanho variável**: código, dados, pilha.

| | **Paginação** | **Segmentação** |
|---|---|---|
| Tamanho | **Fixo** | **Variável** |
| Quem percebe | Só o sistema | O programador |
| Desperdício | Fragmentação **interna** | Fragmentação **externa** |

- **Interna:** sobra espaço **dentro** do bloco entregue.
- **Externa:** sobram buracos **entre** os blocos. Resolve-se com **compactação**, juntando os processos em um bloco contíguo.

> [!DECORE]
> Página fixa, sobra **dentro**. Segmento variável, sobra **entre**.

## 4. Quem sai da memória

**O que é:** com a RAM cheia, é preciso escolher uma página para tirar.

| Algoritmo | Tira a página… |
|---|---|
| **FIFO** | Mais **antiga** na memória |
| **LRU** | **Há mais tempo sem uso** |
| **Segunda chance / Relógio** | Antiga, mas poupa a usada há pouco |
| **Ótimo** | Que vai demorar mais para ser usada (só teórico) |

Funciona por causa do **princípio da localidade:**

- **Temporal:** o que foi usado agora deve ser usado **de novo**.
- **Espacial:** os **vizinhos** do que foi usado devem ser usados em seguida.

> [!PEGADINHA]
> **Anomalia de Belady:** no FIFO, dar mais quadros pode **aumentar** as faltas de página. Não ocorre no LRU.

## 5. Swapping e thrashing

**O que é:** *swapping* é mover processos entre RAM e disco. *Thrashing* é quando isso toma quase todo o tempo.

> [!ATENCAO]
> Sintoma de *thrashing*: **CPU baixa** e **disco no máximo**. A saída é diminuir os processos ativos ou aumentar a RAM.

# Questões

### FCC 2022 | TRT 22ª Região, Analista Judiciário, Tecnologia da Informação, questão 53

Na função de escalonamento de processos, um sistema operacional realiza o movimento de processos do disco (área de hospedagem de páginas) para a memória e vice-versa, denominado

(A) snnaping-shot.
(B) swinging-shot.
(C) swapping.
(D) swinging.
(E) swapping-shout.
Gabarito: C
Comentário: levar processos da memória para o disco e trazer de volta é swapping. Os outros nomes não existem.

### FCC 2022 | TRT 22ª Região, Analista Judiciário, Tecnologia da Informação, questão 54

No contexto do gerenciamento de memória e paginação sob demanda, o princípio de localidade espacial

(A) supõe que o programa que está sendo processado no momento é o que veio de uma fila localizada na última posição do espaço de strap no disco.
(B) é o que rege a localização, na memória principal, do endereço de início e fim de uma página pouco referenciada no tempo.
(C) supõe que um programa sempre efetua acessos não estruturados no seu espaço de endereçamento.
(D) é o que rege a localização, na memória principal, do endereço de início e fim de uma página altamente referenciada no tempo.
(E) é a tendência do processador referenciar instruções e dados na memória principal localizados em endereços próximos.
Gabarito: E
Comentário: localidade espacial significa endereços próximos. Se o programa leu a posição 100, logo deve ler a 101. Usar o mesmo endereço de novo seria a temporal.

### FCC 2022 | TRT 22ª Região, Técnico Judiciário, Tecnologia da Informação, questão 48

A tarefa de tradução de endereços virtuais em endereços físicos é realizada pelo hardware juntamente com o sistema operacional. O dispositivo de hardware responsável por essa tradução é conhecido como

(A) Virtual Memory Unit (VMU).
(B) Memory Management Unit (MMU).
(C) Translator Memory Unit (TMU).
(D) Memory Translator Unit (MTU).
(E) Page Translator Unit (PTU).
Gabarito: B
Comentário: a MMU é o hardware que traduz endereço virtual em físico. O sistema operacional mantém as tabelas que ela consulta.

### FGV 2024 | Dataprev, Analista de Processamento, questão 45

Sobre o gerenciamento de processos e memória em sistemas operacionais, assinale a opção correta.

(A) O escalonamento de processos em sistemas operacionais sempre utiliza algoritmos de preempção.
(B) A memória virtual permite que o sistema operacional execute processos que exigem mais memória do que a disponível fisicamente.
(C) O modelo monolítico de sistemas operacionais é composto por camadas, onde cada camada depende de uma interface externa.
(D) Em sistemas multiprogramados, cada processo ocupa o processador por um tempo indefinido.
(E) O gerenciamento de memória em sistemas operacionais modernos utiliza exclusivamente registradores para acessar a memória física.
Gabarito: B
Comentário: a memória virtual permite executar processos maiores que a RAM. A letra A erra no "sempre": existe escalonamento sem preempção, como o FCFS.

### FCC 2022 | TRT 23ª Região, Analista Judiciário, Tecnologia da Informação, questão 49

Ao estudar sobre gerenciamento de memória, uma Analista verificou que a memória é particionada em tamanhos fixos (não necessariamente iguais). Quando um processo é trazido para dentro da memória, é colocado na menor partição que é suficiente para acomodá-lo. Com o tempo, a memória pode ficar fragmentada ao deixar pequenos buracos. Para resolver esse problema usa-se um processo em que o sistema operacional

(A) separa os processos afins em áreas contíguas, denominado fragmentação.
(B) divide os processos maiores em blocos adjacentes, denominado racionalização.
(C) executa e deleta primeiro os processos em fase de conclusão, libera a memória e realiza a compactação dirigida.
(D) junta todos os processos em um mesmo bloco contíguo, denominado compactação.
(E) junta todos os processos em blocos adjacentes, denominado fragmentação dirigida.
Gabarito: D
Comentário: juntar os processos para unir os buracos é compactação. Fragmentação é o problema, não a solução.

### FGV 2026 | Dataprev, Analista de TI, Arquitetura, Engenharia e Sustentação Tecnológica, questão 63

Nos computadores pessoais com sistemas operacionais de 64 bits, a paginação, que era facultativa nos sistemas de 32 bits, passou a ser obrigatória.

Assinale a opção que mostra o fato que não permite que ela seja facultativa nos sistemas de 64 bits.

(A) O tamanho do barramento físico de endereços ser menor que 64 bits.
(B) A evolução no sistema de níveis de privilégio na arquitetura multitarefa.
(C) O gerenciamento de interrupções e exceções em desacordo com a não paginação.
(D) A necessidade para a comunicação de núcleos de CPU nos modernos sistemas.
(E) A necessidade de manter compatibilidade com aplicativos escritos para sistemas de 32 bits.
Gabarito: A
Comentário: o endereço virtual tem 64 bits, mas o barramento físico tem menos. A tradução feita pela paginação se torna necessária para ligar os dois.

### Inédita

Um servidor do banco ficou lento. O painel mostra CPU com 8% de uso, disco da área de troca em 100% e um número altíssimo de faltas de página. Vários processos novos foram iniciados hoje.

O quadro descrito é de

(A) fragmentação interna, resolvida com compactação.
(B) deadlock, resolvido com o algoritmo do banqueiro.
(C) starvation, resolvida com aumento do quantum.
(D) thrashing, aliviado com menos processos ativos ou mais memória RAM.
(E) anomalia de Belady, resolvida com mais espaço em disco.
Gabarito: D
Comentário: CPU ociosa e disco saturado com troca de páginas são a marca do thrashing. O sistema gasta o tempo movendo páginas em vez de trabalhar.

### Inédita

Um sistema entrega memória em páginas de 4 KB. Um processo precisa de 10 KB e recebe três páginas, ficando 2 KB sem uso na última.

Essa perda é chamada de

(A) fragmentação externa.
(B) falta de página.
(C) fragmentação interna.
(D) localidade espacial.
(E) segmentação.
Gabarito: C
Comentário: três páginas somam 12 KB, e os 2 KB perdidos estão dentro do bloco entregue. Na externa, o espaço perdido fica entre os blocos.
