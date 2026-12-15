---
topico: 9dbeff2187f0eb34
menu: Kubernetes
titulo: Cluster e orquestração com Kubernetes
---
## O que focar

1. **Control Plane × Worker:** o papel de cada componente.
2. **Qual objeto usar:** Deployment, StatefulSet, DaemonSet, Job.
3. **Service × Ingress** e as três ***probes***.

## 1. Para que serve

**O que é:** o **orquestrador** de contêineres: distribui, reinicia, escala e atualiza contêineres em várias máquinas.

Você declara o **estado desejado**, e ele trabalha sem parar para mantê-lo.

> [!EXEMPLO]
> "Quero 3 cópias do serviço Pix." Uma máquina queima e resta 1 cópia. O Kubernetes cria outras 2 em máquinas saudáveis, sem ninguém pedir.

> [!PEGADINHA]
> Kubernetes **não é exclusivo** do Docker. Ele usa qualquer *runtime* compatível com **CRI**, como **containerd** e **CRI-O**. Imagens feitas com Docker continuam funcionando.

## 2. A arquitetura

**O que é:** um *cluster* tem o cérebro (***Control Plane***) e os braços (***Worker Nodes***).

```text
CONTROL PLANE                  WORKER NODE
kube-apiserver    <----------- kubelet
etcd                           kube-proxy
kube-scheduler                 container runtime
controller-manager             [Pod] [Pod] [Pod]
```

| Componente | Onde | Papel |
|---|---|---|
| **kube-apiserver** | Control Plane | **Porta de entrada**: tudo passa por ele |
| **etcd** | Control Plane | **Banco chave-valor** com o estado do *cluster* |
| **kube-scheduler** | Control Plane | **Escolhe o nó** de cada *pod* |
| **controller-manager** | Control Plane | Compara o **estado atual** com o desejado |
| **kubelet** | Cada nó | **Faz o *pod* rodar** e informa a situação |
| **kube-proxy** | Cada nó | Regras de **rede** dos *Services* |

> [!DECORE]
> ***Scheduler* escolhe**, ***kubelet* executa**, ***etcd* guarda**, ***API server* atende**.

> [!PEGADINHA]
> O *scheduler* **não inicia** o *pod*. Ele só decide onde. Quem inicia é o *kubelet* daquele nó.

## 3. Pods e quem cuida deles

**O que é:** o ***Pod*** é a **menor unidade** do Kubernetes: um ou mais contêineres que dividem **IP e volumes**.

*Pods* são descartáveis. Por isso, quase sempre são criados por um controlador:

| Objeto | Use quando |
|---|---|
| ***Deployment*** | Aplicação **sem estado**: API, site |
| ***ReplicaSet*** | Mantém o número de cópias; o *Deployment* cuida dele |
| ***StatefulSet*** | Precisa de **nome e disco fixos**: banco de dados |
| ***DaemonSet*** | **Uma cópia em cada nó**: coletor de logs |
| ***Job*** | Tarefa que **termina** |
| ***CronJob*** | Tarefa **agendada** |

> [!DECORE]
> "**Em cada nó**" → ***DaemonSet***. "**Identidade estável**" → ***StatefulSet***.

## 4. Rede

**O que é:** o IP do *pod* muda. O ***Service*** dá um **endereço estável** para um grupo de *pods*.

| Tipo de *Service* | Alcance |
|---|---|
| **ClusterIP** | **Só dentro** do *cluster*; é o padrão |
| **NodePort** | Abre uma **porta em cada nó** |
| **LoadBalancer** | Cria um **balanceador** externo |

O ***Ingress*** recebe **HTTP e HTTPS** de fora e encaminha por **domínio ou caminho**. Ele depende de um ***Ingress Controller*** instalado.

```text
internet -> Ingress -> Service -> Pods
            /pix       pix        10.0.1.7, 10.0.2.9
```

> [!PEGADINHA]
> Comunicação **entre** serviços internos: ***Service***. Entrada **externa por URL**: ***Ingress***.

> [!ATENCAO]
> A **Gateway API** é a sucessora do *Ingress*, com mais recursos. O *Ingress* continua existindo e é o mais cobrado.

A ***NetworkPolicy*** define **quais *pods* podem conversar**, como um *firewall* interno.

## 5. Configuração e discos

**O que é:** objetos que separam a configuração e os dados da imagem.

| Objeto | Guarda |
|---|---|
| ***ConfigMap*** | Configuração **comum** |
| ***Secret*** | Dado **sensível** |
| ***PersistentVolume*** (PV) | O **disco** disponível |
| ***PersistentVolumeClaim*** (PVC) | O **pedido** de disco |
| ***Namespace*** | Divisão lógica do *cluster* |

> [!PEGADINHA]
> *Secret* usa **Base64**, que é **codificação**, e **não criptografia**. É preciso ativar a criptografia no etcd e limitar o acesso com **RBAC**.

## 6. Saúde e escala

**O que é:** as verificações que o *kubelet* faz e a criação automática de cópias.

| *Probe* | Pergunta | Se falhar |
|---|---|---|
| ***Liveness*** | Está **vivo**? | **Reinicia** o contêiner |
| ***Readiness*** | Está **pronto**? | **Para de enviar tráfego** |
| ***Startup*** | Já **iniciou**? | Reinicia, após as tentativas |

| Escala | O que aumenta |
|---|---|
| **HPA** | O número de ***pods*** |
| **VPA** | CPU e memória **de cada *pod*** |
| ***Cluster Autoscaler*** | O número de **nós** |

Os ***hooks*** de ciclo de vida são dois: **PostStart**, logo após criar o contêiner, e **PreStop**, antes de encerrá-lo.

> [!DECORE]
> ***Live*** falhou: **reinicia**. ***Ready*** falhou: **tira da fila**.

# Questões

### FCC 2022 | TRT 14ª Região, Analista Judiciário, Tecnologia da Informação, questão 27

Para coordenar e agendar vários contêineres, habilitar comunicações entre eles e escalar instâncias de contêiner, um analista pode utilizar o

(A) Kubernetes, solução utilizada para vários tipos de contêiner, incluindo Docker.
(B) Swagger, solução exclusiva para contêineres Docker.
(C) Kubernetes, solução exclusiva para contêineres Docker.
(D) Swagger, solução exclusiva para contêineres Zuul.
(E) Keycloak, solução utilizada para qualquer tipo de contêiner.
Gabarito: A
Comentário: o erro da C está em "exclusiva". Swagger documenta APIs e Keycloak cuida de autenticação.

### FCC 2022 | TRT 22ª Região, Técnico Judiciário, Tecnologia da Informação, questão 28

No Kubernetes, os contêineres gerenciados pelo *kubelet* podem usar a estrutura de *hook* do ciclo de vida do contêiner para executar código acionado por eventos durante o gerenciamento de seu ciclo de vida. Há dois tipos de *hooks*:

I. Este *hook* é executado imediatamente após um contêiner ser criado. Mas não há garantia de que o *hook* será executado antes do ENTRYPOINT do contêiner. Nenhum parâmetro é passado para o *handler*.
II. Esse *hook* é chamado imediatamente antes de um contêiner ser *terminated* devido a uma solicitação de API ou um gerenciamento de evento como *liveness/startup probe failure*, *preemption*, *resource contention* e outros. Uma chamada a este *hook* falha se o contêiner já está em um estado *terminated* ou *completed* e o *hook* deve ser concluído antes que o sinal TERM seja enviado para parar o contêiner. Nenhum parâmetro é passado para o *handler*.

Os *hooks* I e II são, correta e respectivamente,

(A) PostStart e PreStop.
(B) HookStart e HookStop.
(C) PodStart e PodStop.
(D) KubeStart e KubeStop.
(E) KubeletStart e KubeletStop.
Gabarito: A
Comentário: **depois** de iniciar (*Post*) e **antes** de parar (*Pre*). O PreStop é útil para terminar as requisições em andamento.

### FGV 2022 | TJDFT, Analista Judiciário, Suporte em Tecnologia da Informação, questão 54

A analista Ana precisa implantar o *pod* LogPod no *cluster* de Kubernetes KCluster do TJDFT de forma que todos os nós elegíveis do KCluster executem uma cópia do LogPod. Para que o KCluster apresente uma cópia do LogPod em cada nó elegível, de forma automática, Ana deve implantar o LogPod utilizando o recurso do Kubernetes:

(A) ReplicationController;
(B) ReplicaSet;
(C) StatefulSet;
(D) DaemonSet;
(E) EndpointSlice.
Gabarito: D
Comentário: uma cópia **em cada nó** é DaemonSet. O ReplicaSet garante a **quantidade**, sem garantir a distribuição.

### FGV 2021 | TCE-RO, Analista de Tecnologia da Informação, Desenvolvimento de Sistemas, questão 56

A equipe de desenvolvimento de sistemas de um tribunal de contas está guiando a implantação de um *Webservice* REST. A implantação será dividida nos seguintes grupos distintos de *containers* Docker:

- Grupo A: responsável pela execução da aplicação do *Webservice* REST
- Grupo B: responsável pela execução do Sistema Gerenciador de Banco de Dados utilizado pelo *Webservice* REST

Os Grupos A e B terão seu próprio contexto de armazenamento e rede a serem orquestrados por um *cluster* de Kubernetes. Para que a conexão de rede entre os *containers* dos Grupos A e B seja bem-sucedida pelo orquestrador, independentemente dos endereços IP a eles atribuídos, deverá ser configurado um novo:

(A) pod;
(B) replicaSet;
(C) service;
(D) ingress;
(E) statefulSet.
Gabarito: C
Comentário: "independentemente dos endereços IP" é a função do *Service*. O *Ingress* (D) serve para entrada HTTP externa.

### Inédita

No Kubernetes, o componente que decide em qual nó um novo *pod* será executado e o componente que, nesse nó, garante a execução dos contêineres são, respectivamente,

(A) etcd e kube-proxy.
(B) kubelet e kube-scheduler.
(C) kube-apiserver e etcd.
(D) controller-manager e kube-proxy.
(E) kube-scheduler e kubelet.
Gabarito: E
Comentário: um escolhe, o outro executa. A letra B traz a dupla certa na ordem invertida.

### Inédita

Uma aplicação leva alguns segundos para reconectar ao banco. Nesse período, o contêiner está saudável, mas não deve receber requisições, **nem ser reiniciado**. A verificação adequada é a

(A) *liveness probe*.
(B) *readiness probe*.
(C) *NetworkPolicy*.
(D) *PreStop*.
(E) HPA.
Gabarito: B
Comentário: a *readiness* tira o *pod* do *Service* até ele voltar. A *liveness* (A) reiniciaria o contêiner, sem necessidade.

### Inédita

Sobre o objeto *Secret* do Kubernetes, em sua configuração padrão, é correto afirmar que

(A) seu conteúdo é protegido por criptografia assimétrica.
(B) só pode ser usado por bancos de dados.
(C) substitui a necessidade de controle de acesso.
(D) é gravado dentro da imagem do contêiner.
(E) seus valores são codificados em Base64, o que não garante sigilo.
Gabarito: E
Comentário: Base64 é reversível por qualquer pessoa. A proteção vem da criptografia no etcd e do RBAC.
