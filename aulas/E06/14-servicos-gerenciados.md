---
topico: 9949cc62f8c0f862
menu: Serviços gerenciados
titulo: Serviços gerenciados de nuvem
---
## O que focar

1. **Objeto × bloco × arquivo.** É a comparação mais provável.
2. **Fila × *streaming*.**
3. **O que o provedor faz** e o que continua com você.

## 1. A ideia

**O que é:** o provedor **opera** o serviço: instala, atualiza, replica e faz *backup*. Você **usa**.

| O provedor cuida | Você cuida |
|---|---|
| *Hardware* e sistema operacional | **Modelo de dados** e consultas |
| Atualizações e réplicas | **Quem acessa** |
| *Backup* automático | **Configurar** retenção e testar a volta |

| Vantagem | Desvantagem |
|---|---|
| Menos trabalho de operação | Menos controle fino |
| Alta disponibilidade mais simples | Risco de ***lock-in*** |

> [!PEGADINHA]
> Banco gerenciado **não corrige** consulta lenta nem tabela mal modelada. Isso continua com a sua equipe.

## 2. Armazenamento

**O que é:** três formas de guardar dados, para usos diferentes.

| | **Objeto** | **Bloco** | **Arquivo** |
|---|---|---|---|
| Acesso | **API HTTP**, com uma chave | Como um **disco** da máquina | **Pasta** compartilhada (NFS, SMB) |
| Ideal para | Imagens, *backup*, *data lake* | **Banco de dados**, disco de VM | Várias máquinas nos **mesmos arquivos** |
| Latência | Maior | **Menor** | Média |
| Escala | **Praticamente sem limite** | Tamanho do volume | Alta |
| Exemplos | Amazon **S3**, Azure Blob | Amazon **EBS**, Azure Disk | Amazon **EFS**, Azure Files |

> [!DECORE]
> **Objeto**: a **foto** do cheque. **Bloco**: o **disco** do banco de dados. **Arquivo**: a **pasta** do setor.

> [!PEGADINHA]
> Objeto **não se edita por partes**: para mudar, grava-se de novo. Por isso, não serve de disco para banco de dados transacional.

As **classes** reduzem o custo: acesso frequente, raro e **arquivamento**, que é barato, mas pode demorar para recuperar.

## 3. SAN, NAS, DAS e SDS

**O que é:** os mesmos conceitos no *datacenter* próprio.

| Sigla | É | Entrega |
|---|---|---|
| **DAS** | Disco ligado **direto** no servidor | Bloco |
| **NAS** | Servidor de **arquivos** na rede | **Arquivo** |
| **SAN** | Rede **dedicada** de armazenamento | **Bloco** |
| **SDS** | Armazenamento **definido por software**, separado do *hardware* | Os três |

> [!DECORE]
> **NAS** = **arquivo** (NFS, SMB). **SAN** = **bloco** (Fibre Channel, iSCSI).

## 4. Bancos de dados

**O que é:** o tipo de banco segue o tipo de dado.

| Necessidade | Tipo | Exemplo gerenciado |
|---|---|---|
| Transações, ACID | **Relacional** | Amazon RDS, Azure SQL |
| Escala por chave | **Chave-valor** | DynamoDB |
| Respostas em memória | ***Cache*** | ElastiCache (Redis, Valkey) |
| Análise de grande volume | ***Data warehouse*** | BigQuery, Redshift |

| Recurso | Para quê |
|---|---|
| ***Multi-AZ*** | **Disponibilidade**: assume se o principal cair |
| **Réplica de leitura** | **Desempenho** nas consultas |

> [!PEGADINHA]
> **Réplica de leitura** divide a carga de leitura. ***Multi-AZ*** protege de falha. São objetivos diferentes.

## 5. Mensageria e integração

**O que é:** serviços que ligam sistemas **sem que um espere o outro**.

| | **Fila** | ***Pub/Sub*** | ***Streaming*** |
|---|---|---|---|
| Quem recebe | **Um** consumidor por mensagem | **Todos** os inscritos | Vários grupos, cada um no seu ritmo |
| Depois de lida | É **removida** | Entregue a cada um | **Fica guardada** pelo prazo definido |
| Reler | Não | Não | **Sim** |
| Exemplos | **SQS**, RabbitMQ | **SNS** | **Kafka**, Kinesis |

| Outros | Papel |
|---|---|
| ***API Gateway*** | Entrada única: autenticação, limite, rota |
| ***Event bus*** (EventBridge) | Distribui eventos por **regras** |
| ***Workflow*** (Step Functions) | Coordena **etapas** |
| ***Secrets Manager*** | Guarda e **troca** senhas |
| **IAM** | **Quem** pode fazer **o quê** |

> [!EXEMPLO]
> Pagamento confirmado. Pelo *pub/sub*, o recibo, o antifraude e o programa de pontos recebem o aviso **ao mesmo tempo**.

> [!ATENCAO]
> A maioria das filas entrega **pelo menos uma vez**, ou seja, pode **repetir**. O consumidor deve ser **idempotente**, para não debitar duas vezes.

# Questões

### FCC 2022 | TRT 19ª Região, Analista Judiciário, Tecnologia da Informação, questão 26

É uma tecnologia usada no gerenciamento de armazenamento de dados que separa intencionalmente as funções responsáveis por provisionar capacidade, proteger dados e controlar o posicionamento de dados do *hardware* físico no qual os dados são armazenados. Com isto, torna-se possível que o *hardware* de armazenamento seja facilmente substituído, atualizado e expandido sem remover procedimentos operacionais ou descartar investimentos em *software* já realizados. Em sua forma mais versátil, as soluções baseadas nesta tecnologia ocultam particularidades de *hardware* proprietário por meio de uma camada de *software* de virtualização. Ao contrário dos *hypervisors*, que fazem um único servidor parecer muitas máquinas virtuais, esta tecnologia combina diversos dispositivos de armazenamento em *pools* gerenciados centralmente.

(Disponível em: https://www.datacore.com)

O texto acima se refere a

(A) *Network Attached Storage* – NAS.
(B) *Direct Attached Storage* – DAS.
(C) *Software Defined Storage* – SDS.
(D) *Redundant Array of Inexpensive Disks* – RAID.
(E) *Common Internet File System* – CIFS.
Gabarito: C
Comentário: separar o controle do *hardware* por uma camada de *software* é a definição de SDS. É a ideia por trás do armazenamento em nuvem.

### Inédita

Um banco precisa guardar milhões de imagens de documentos digitalizados, acessadas por aplicações via HTTP, com crescimento contínuo e baixo custo. O serviço mais adequado é o armazenamento

(A) de objetos.
(B) em bloco.
(C) em memória.
(D) DAS.
(E) em fila de mensagens.
Gabarito: A
Comentário: muitos arquivos, acesso por API e escala quase ilimitada. Bloco (B) seria o disco de uma máquina ou de um banco de dados.

### Inédita

Várias máquinas virtuais Linux precisam ler e gravar, ao mesmo tempo, na mesma estrutura de pastas, por NFS. Deve-se contratar

(A) armazenamento de objetos em classe de arquivamento.
(B) um *data warehouse*.
(C) uma réplica de leitura.
(D) um *API Gateway*.
(E) armazenamento de arquivos gerenciado.
Gabarito: E
Comentário: pastas compartilhadas por NFS ou SMB é armazenamento de **arquivo**, como Amazon EFS.

### Inédita

Um banco de dados relacional gerenciado está com excesso de **consultas de relatório**, que prejudicam as gravações. A medida mais direta é

(A) ativar apenas a opção *multi-AZ*.
(B) criar uma réplica de leitura e direcionar os relatórios para ela.
(C) migrar as tabelas para armazenamento de objetos.
(D) desativar os *backups*.
(E) trocar o IAM por senhas compartilhadas.
Gabarito: B
Comentário: a réplica tira a leitura do banco principal. O *multi-AZ* (A) resolve disponibilidade, não carga de leitura.

### Inédita

Eventos de transações precisam ser lidos por três sistemas independentes, e um deles deve poder **reprocessar** os eventos dos últimos sete dias. A opção mais adequada é

(A) uma fila em que a mensagem é apagada após a leitura.
(B) armazenamento em bloco.
(C) um *cache* em memória.
(D) uma plataforma de *streaming* com retenção, como Kafka.
(E) um balanceador de carga.
Gabarito: D
Comentário: no *streaming*, o evento fica guardado e cada sistema lê no seu ritmo. Na fila (A), depois de lida, a mensagem some.

### Inédita

Um serviço consome mensagens de uma fila que garante entrega "pelo menos uma vez". Para evitar débitos duplicados, o consumidor deve

(A) aumentar o número de réplicas do banco.
(B) apagar a fila a cada hora.
(C) ser idempotente, reconhecendo mensagens já processadas.
(D) ignorar o identificador da mensagem.
(E) processar cada mensagem duas vezes.
Gabarito: C
Comentário: a repetição pode acontecer. Guardando o identificador de cada mensagem, a segunda cópia é descartada.
