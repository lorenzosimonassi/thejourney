---
topico: 0efc18a9f3900ade
menu: Processos e threads
titulo: Processos, threads e deadlock
---
## O que focar

1. **Processo × thread:** o que cada um tem de próprio.
2. **Deadlock:** as quatro condições e como tratar.
3. **Escalonamento:** nome do algoritmo × característica.

## 1. Processo e thread

**O que é:** processo é um **programa em execução**. Thread é uma **linha de execução** dentro dele.

| | Dentro do mesmo processo |
|---|---|
| **Compartilhado** pelas threads | Código, variáveis globais, arquivos abertos |
| **Próprio** de cada thread | **Pilha**, registradores, contador de programa, estado |

> [!EXEMPLO]
> O app do banco é o processo. Uma thread desenha a tela enquanto outra busca o extrato. As duas enxergam os mesmos dados.

No Linux, `fork()` cria um processo filho, cópia do pai:

```text
pai (PID 100) --fork()--> filho (PID 101)
retorno no pai:   101 (PID do filho)
retorno no filho: 0
```

> [!PEGADINHA]
> O **zero** volta no **filho**, não no pai. E o filho tem **PID próprio** e memória separada.

## 2. Estados do processo

**O que é:** onde o processo está em relação à CPU.

```text
Pronto --ganha a CPU--> Executando --pede disco--> Bloqueado
   ^                        |                          |
   +---fim do tempo---------+                          |
   +----------------------disco respondeu--------------+
```

> [!PEGADINHA]
> Do **bloqueado** ele vai para **pronto**, nunca direto para executando.

## 3. Escalonamento

**O que é:** a regra que decide **quem usa a CPU** agora. **Preemptivo** é quando o sistema pode tirar o processo da CPU.

| Algoritmo | Regra | Ponto fraco |
|---|---|---|
| **FCFS / FIFO** | Ordem de chegada | Um longo atrasa todos |
| **SJF** | O mais curto primeiro | Longos podem sofrer *starvation* |
| **Round Robin** | Uma fatia de tempo (*quantum*) para cada | Quantum pequeno demais gera muita troca |
| **Prioridade** | O mais importante primeiro | *Starvation* dos menos importantes |

**Multiprocessamento:** no **simétrico (SMP)**, todos os processadores são iguais e dividem o trabalho. No **assimétrico (AMP)**, um mestre comanda os outros.

> [!DECORE]
> Round Robin é **sempre preemptivo**. FCFS **nunca** é.

## 4. Semáforo e mutex

**O que é:** travas para que duas threads não mexam no mesmo dado ao mesmo tempo. O trecho protegido se chama **região crítica**.

| | **Mutex** | **Semáforo** |
|---|---|---|
| Quantos entram | **Um** | **N**, conforme o contador |
| Quem libera | Só **quem travou** | Qualquer um |
| Operações | *lock* / *unlock* | *wait* (P) / *signal* (V) |

> [!EXEMPLO]
> Mutex é a chave única do banheiro. Semáforo é o estacionamento com 20 vagas: o painel conta quantas restam.

**Condição de corrida** é o que acontece sem trava: o resultado depende de quem chegou primeiro.

## 5. Deadlock e starvation

**O que é:** no **deadlock**, um espera o outro e ninguém anda. Na **starvation**, alguém nunca é atendido porque outros passam na frente.

Deadlock exige **quatro** condições juntas:

1. **Exclusão mútua**
2. **Posse e espera**
3. **Não preempção**
4. **Espera circular**

| Tratamento | Ideia |
|---|---|
| **Ignorar** (avestruz) | Fingir que não existe: é raro |
| **Detectar e recuperar** | Achar o ciclo e matar um processo |
| **Evitar** | Só liberar se for seguro (**algoritmo do banqueiro**) |
| **Prevenir** | Quebrar **uma** das quatro condições |

> [!DECORE]
> Contra *starvation*, usa-se **envelhecimento** (*aging*): quanto mais espera, mais a prioridade sobe.

# Questões

### FCC 2022 | TRT 14ª Região, Analista Judiciário, Tecnologia da Informação, questão 49

No contexto de Sistemas Operacionais, quando ocorre um impasse, de dois ou mais processos, que impede a execução devido à espera por um evento que só pode ser gerado por algum dos mesmos processos, isso resulta em

(A) starvation.
(B) deadlock.
(C) paginação.
(D) segmentação.
(E) swapping.
Gabarito: B
Comentário: todos esperam um evento que só um deles pode gerar. Isso é deadlock. Na starvation a fila anda, só que nunca para aquele processo.

### FCC 2022 | TRT 23ª Região, Analista Judiciário, Tecnologia da Informação, questão 48

Dentre as formas de tratamento de deadlocks, apresentados abaixo, uma das abordagens possíveis é a

(A) do algoritmo do avestruz.
(B) de preempção dirigida.
(C) da posse seguida do retardo.
(D) do algoritmo da valoração.
(E) da espera pela vigilância.
Gabarito: A
Comentário: o algoritmo do avestruz é simplesmente ignorar o problema, por ser raro e caro de tratar. As outras opções são nomes inventados.

### FCC 2022 | TRT 4ª Região, Analista Judiciário, Tecnologia da Informação, questão 54

Considere os seguintes itens de informação: processos filhos; pilha; arquivos abertos; alarmes pendentes; contador de programa; registradores; estado; espaço de endereçamento; variáveis globais; sinais e tratadores de sinais; informação de contabilidade. São alguns dos itens de informação privados por threads,

(A) contador de programa; estado e; arquivos abertos.
(B) informação de contabilidade; registradores e; pilha.
(C) pilha; alarmes pendentes; estado e; registradores.
(D) contador de programa; registradores; pilha e; estado.
(E) alarmes pendentes; sinais e tratadores de sinais e; contador de programa.
Gabarito conferido: D
Comentário: cada thread precisa da própria pilha, dos registradores, do contador de programa e do estado. Arquivos abertos, alarmes e sinais são do processo.

### FGV 2021 | Banestes, Analista em TI, Suporte e Infraestrutura, questão 57

No Linux, a função fork cria um novo processo, referido como filho, pela duplicação do processo que inicia a operação, referido como pai, de tal forma que:

I. O processo filho herda o PID do processo pai.
II. Pai e filho rodam (run) em espaços de memória diferentes.
III. O filho herda todos os sinais de tempo do pai, no estado em que se encontram na execução da função fork.
IV. Em caso de sucesso, a função fork retorna zero no processo pai.

O número de afirmativas corretas é:

(A) zero;
(B) uma;
(C) duas;
(D) três;
(E) quatro.
Gabarito: B
Comentário: só a II está certa. O filho tem PID próprio, não herda os temporizadores e é nele que o `fork` retorna zero. No pai, retorna o PID do filho.

### FGV 2024 | TJ-MS, Analista de Sistemas Computacionais, Analista de Suporte de TI, questão 23

A analista Zudinha está engajada na tarefa de otimizar um sistema operacional para aprimorar seu desempenho global. Com o intuito de alcançar esse objetivo, ela opta pela implementação de estratégias de multiprocessamento. Apoiada em seu profundo conhecimento sobre multiprocessamento simétrico (SMP) e assimétrico (AMP), Zudinha elabora uma proposta que prevê a alocação equânime de cargas de trabalho entre os processadores disponíveis no sistema. Considerando a abordagem de Zudinha, o multiprocessamento utilizado é o:

(A) assimétrico, pois distribui tarefas de forma desigual entre os processadores;
(B) simétrico, pois divide tarefas igualmente entre todos os processadores;
(C) assimétrico, pois utiliza um processador mestre para controlar os processadores escravos;
(D) simétrico, pois utiliza um único processador para todas as tarefas;
(E) assimétrico, pois promove a utilização de múltiplos processadores operando de forma cooperativa, sem designar um processador mestre.
Gabarito: B
Comentário: carga dividida igualmente entre processadores iguais é multiprocessamento simétrico. No assimétrico existe um mestre que distribui o trabalho.

### Inédita

Em um servidor do banco, o escalonador sempre escolhe o processo de maior prioridade. Um relatório de baixa prioridade está pronto há horas, mas novos processos importantes não param de chegar. Nenhum processo está bloqueado esperando outro.

O problema e uma solução adequada são, respectivamente,

(A) deadlock e algoritmo do banqueiro.
(B) condição de corrida e mutex.
(C) deadlock e preempção de recursos.
(D) starvation e envelhecimento (aging).
(E) thrashing e aumento do quantum.
Gabarito: D
Comentário: a fila anda, mas nunca para o relatório: é starvation. O envelhecimento aumenta a prioridade de quem espera, até ele ser atendido.

### Inédita

Duas threads do sistema de contas leem o mesmo saldo de R$ 100 ao mesmo tempo, somam depósitos diferentes e gravam o resultado. Um dos depósitos se perde.

Para que somente uma thread por vez execute o trecho que altera o saldo, o recurso mais direto é

(A) um mutex protegendo a região crítica.
(B) um semáforo iniciado com valor 2.
(C) um aumento do quantum do Round Robin.
(D) a criação de uma pilha compartilhada.
(E) a troca das threads por FCFS.
Gabarito: A
Comentário: é uma condição de corrida. O mutex deixa entrar uma thread por vez. O semáforo com valor 2 deixaria as duas entrarem, e o erro continuaria.

### Inédita

A equipe definiu que toda transação deve bloquear as contas sempre em ordem crescente de número. Antes, uma transação bloqueava A e esperava B, enquanto outra bloqueava B e esperava A.

A nova regra impede o deadlock porque elimina a condição de

(A) exclusão mútua.
(B) preempção.
(C) espera circular.
(D) starvation.
(E) compartilhamento de memória.
Gabarito: C
Comentário: com uma ordem única, ninguém espera "para trás", então o círculo não se fecha. Basta quebrar uma das quatro condições.
