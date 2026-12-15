---
topico: fd7b181774b75c75
menu: Cloud-native
titulo: Arquiteturas cloud-native e 12-Factor App
---
## O que focar

1. ***Stateless*:** a chave para escalar.
2. **Os 12 fatores**, principalmente configuração, processos, logs e descarte.
3. **Elasticidade × escalabilidade.**

## 1. O que é cloud-native

**O que é:** aplicação **pensada para a nuvem**: escala sozinha, aceita falhas e é atualizada o tempo todo.

| Pilar | Para quê |
|---|---|
| **Contêineres** | Rodar igual em qualquer lugar |
| **Microsserviços** | Mudar e escalar por partes |
| **Orquestração** (Kubernetes) | Distribuir, escalar e reiniciar |
| **CI/CD** | Entregar de forma automática e frequente |
| **Infraestrutura declarativa** | Descrever o ambiente em arquivos |
| **Observabilidade** | Logs, métricas e rastreamento |

> [!PEGADINHA]
> Copiar um sistema antigo para uma máquina na nuvem (*lift and shift*) **não** o torna *cloud-native*.

## 2. Stateless

**O que é:** a aplicação **não guarda** dados do usuário na própria memória entre uma requisição e outra.

| | ***Stateful*** | ***Stateless*** |
|---|---|---|
| Sessão fica | Na **memória** do servidor | **Fora**: Redis, banco, token |
| Servidor caiu? | Perde a sessão | Outro atende normalmente |
| Escalar | Difícil | **Fácil** |

> [!EXEMPLO]
> O login fica na memória do servidor 1. A próxima requisição cai no servidor 2, e o cliente precisa entrar de novo. Com a sessão no Redis, qualquer servidor atende.

> [!PEGADINHA]
> *Stateless* não quer dizer "sem dados". Os dados existem, mas em um **serviço externo**.

## 3. Elasticidade e escalabilidade

**O que é:** palavras parecidas que a prova separa.

| Termo | Significa |
|---|---|
| **Escalabilidade** | **Conseguir** crescer |
| **Elasticidade** | Crescer **e encolher** automaticamente, conforme a demanda |

No Kubernetes, o **HPA** (*Horizontal Pod Autoscaler*) aumenta e reduz o número de ***pods***.

> [!DECORE]
> Elástico **estica e volta**.

## 4. Os 12 fatores

**O que é:** doze práticas para criar aplicações próprias para a nuvem (*The Twelve-Factor App*).

| # | Fator | Em uma frase |
|---|---|---|
| 1 | **Base de código** | **Uma** no controle de versão, várias implantações |
| 2 | **Dependências** | **Declaradas** e isoladas |
| 3 | **Configurações** | Em **variáveis de ambiente**, fora do código |
| 4 | **Serviços de apoio** | Banco e fila são **recursos anexados**, trocáveis |
| 5 | **Construa, lance, execute** | Três etapas **separadas** |
| 6 | **Processos** | ***Stateless***, nada compartilhado |
| 7 | **Vínculo de porta** | O serviço é exposto por uma **porta** |
| 8 | **Concorrência** | Escala com **mais processos** |
| 9 | **Descartabilidade** | **Inicia rápido** e encerra com cuidado |
| 10 | **Paridade dev/prod** | Ambientes **parecidos** |
| 11 | **Logs** | **Fluxo de eventos** na saída padrão |
| 12 | **Processos de administração** | Tarefas **pontuais**, no mesmo ambiente |

> [!DECORE]
> Os quatro que mais confundem: **config** no ambiente, **processo** sem estado, **log** na saída padrão, **descarte** rápido.

> [!PEGADINHA]
> A aplicação **não** grava nem gira arquivos de log. Ela só **escreve na saída padrão**; a plataforma coleta e guarda.

> [!EXEMPLO]
> A mesma imagem vai para homologação e produção. Só muda a variável `DB_URL`. Se for preciso gerar outra imagem para trocar a senha, o fator 3 foi violado.

## 5. Serverless

**O que é:** executar código **sem administrar servidor** e pagando pelo **uso**.

| Característica | Detalhe |
|---|---|
| Disparo | Por **evento**: requisição, arquivo, fila |
| Escala | Automática, até **zero** |
| Desvantagem | ***Cold start***: a primeira chamada pode demorar |
| Cuidado | Dependência do fornecedor (*vendor lock-in*) |

> [!PEGADINHA]
> *Serverless* **tem** servidor. Quem cuida dele é o provedor.

# Questões

### FCC 2025 | Prefeitura de São Paulo, Analista de Planejamento e Desenvolvimento Organizacional, TIC, questão 78

Durante a implementação de um sistema de atendimento ao cidadão em nuvem, a equipe de TI da prefeitura observou picos de demanda em horários de expediente. Para garantir que os custos sejam otimizados e o desempenho não seja impactado durante esses picos, deve-se

(A) configurar auto-escalabilidade no *cluster* Kubernetes para ajustar automaticamente o número de *pods* em resposta à carga.
(B) configurar a escalabilidade manual do *cluster* para economizar custos, ajustando os *pods* apenas no início e no final do expediente.
(C) definir alertas de custo no painel da nuvem para reduzir automaticamente os recursos quando o orçamento for excedido.
(D) implementar instâncias reservadas em nuvem para atender a picos de demanda, mesmo que o custo seja mais alto.
(E) utilizar *pipelines* CI/CD para ajustar os recursos computacionais automaticamente provendo escalabilidade vertical.
Gabarito: A
Comentário: é a elasticidade: mais *pods* no pico e menos depois. Instância reservada (D) serve para uso **constante**, não para picos.

### FCC 2022 | TRT 4ª Região, Analista Judiciário, Tecnologia da Informação, questão 32

Para gerenciar a configuração de um panorama do sistema de microsserviços, o Spring Cloud contém o Spring Cloud Config, que fornece o gerenciamento centralizado de arquivos de configuração. O Spring Cloud Config

(A) oferece suporte à criptografia de informações confidenciais na configuração, exceto de credenciais.
(B) suporta o armazenamento de arquivos de configuração em repositório Git, por exemplo, no GitHub.
(C) não permite separar as partes comuns da configuração das partes específicas de microsserviços.
(D) não suporta o armazenamento de arquivos de configuração em uma base de dados banco de dados JDBC.
(E) não suporta o armazenamento de arquivos de configuração em um sistema de arquivos local (*local filesystem*).
Gabarito conferido: B
Comentário: o Git é a opção padrão. Ele também aceita JDBC e sistema de arquivos local, o que derruba D e E.

### Inédita

Após o aumento de 2 para 6 instâncias, os clientes de um *internet banking* passaram a ser desconectados com frequência, pois os dados de sessão ficam na memória de cada instância. A solução alinhada aos 12 fatores é

(A) reduzir o sistema para uma única instância.
(B) aumentar a memória de cada instância.
(C) gravar a sessão em um arquivo local da instância.
(D) desligar o balanceador de carga.
(E) manter os processos sem estado e guardar a sessão em um serviço externo, como o Redis.
Gabarito: E
Comentário: fator 6, processos. Sem estado local, qualquer instância atende qualquer cliente. Arquivo local (C) tem o mesmo problema da memória.

### Inédita

Segundo a metodologia *Twelve-Factor App*, os logs devem ser

(A) gravados e rotacionados pela própria aplicação em arquivos locais.
(B) enviados por e-mail ao administrador.
(C) tratados como fluxo de eventos, escritos na saída padrão.
(D) armazenados no código-fonte.
(E) desativados em produção.
Gabarito: C
Comentário: fator 11. Coletar, guardar e pesquisar é tarefa do ambiente de execução.

### Inédita

Uma equipe precisa recompilar a aplicação sempre que o endereço do banco de dados muda entre homologação e produção. O fator violado é o que determina que

(A) deve haver uma única base de código.
(B) os processos devem ser descartáveis.
(C) os serviços devem ser expostos por portas.
(D) as configurações devem ficar no ambiente, separadas do código.
(E) as tarefas administrativas devem ser pontuais.
Gabarito: D
Comentário: fator 3. O que muda entre os ambientes não pode estar no código. Assim, o mesmo pacote serve para todos.
