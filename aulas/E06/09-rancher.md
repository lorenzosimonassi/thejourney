---
topico: ab381038eb2f227e
menu: Rancher
titulo: Gerenciamento de clusters com Rancher
---
## O que focar

1. **O que o Rancher é:** um gerenciador de ***clusters* Kubernetes**.
2. **RKE2 × K3s**, as distribuições.
3. **Docker × Kubernetes × Rancher**, cada um em seu nível.

## 1. O que é

**O que é:** uma plataforma **de código aberto**, da **SUSE**, para gerenciar **vários *clusters* Kubernetes** em um só lugar.

```text
              RANCHER
                 |
   +-------------+-------------+
   |             |             |
cluster do    cluster na    cluster na
datacenter    AWS (EKS)     Azure (AKS)
```

| Nível | Ferramenta | Cuida de |
|---|---|---|
| 1 | **Docker** | Criar e rodar **contêineres** |
| 2 | **Kubernetes** | Orquestrar contêineres em **um *cluster*** |
| 3 | **Rancher** | Gerenciar **vários *clusters*** |

> [!DECORE]
> Docker cuida de **contêineres**, Kubernetes cuida do ***cluster***, Rancher cuida **dos *clusters***.

> [!PEGADINHA]
> O Rancher **não substitui** o Kubernetes: ele trabalha **por cima**. Também não serve para criar imagens.

## 2. O que ele oferece

**O que é:** os recursos que resolvem o problema de ter muitos *clusters*.

| Recurso | Para quê |
|---|---|
| **Criar e importar** *clusters* | Novos ou já existentes, em qualquer lugar |
| **Autenticação central** | Um *login* para todos: AD, LDAP, SAML, GitHub, Keycloak |
| **RBAC central** | Quem pode fazer o quê, em cada *cluster* |
| **Projetos** | **Agrupam *namespaces*** para dar permissão e cota juntas |
| **Apps** | Instala aplicações por ***Helm charts*** |
| **Monitoramento** | Integra **Prometheus e Grafana** |
| **Fleet** | **GitOps** em muitos *clusters* |

> [!PEGADINHA]
> **Projeto** é um conceito **do Rancher**. O Kubernetes puro só tem *namespace*.

## 3. Os dois tipos de cluster

**O que é:** a separação entre quem gerencia e quem é gerenciado.

- ***Cluster* local** (*upstream*): onde o **Rancher está instalado**.
- ***Clusters downstream***: os **gerenciados**, onde ficam as aplicações.

Cada *downstream* tem um **agente** que conversa com o servidor do Rancher.

> [!EXEMPLO]
> O servidor do Rancher caiu. As aplicações dos *clusters* gerenciados **continuam no ar**. Perde-se a tela central, não o serviço.

> [!ATENCAO]
> Em produção, o Rancher deve ficar em um *cluster* **próprio** e com alta disponibilidade, separado das aplicações.

## 4. As distribuições

**O que é:** versões do Kubernetes feitas para o ecossistema Rancher.

| Distribuição | Marca | Uso |
|---|---|---|
| **RKE2** | Foco em **segurança** e conformidade; usa **containerd** | *Datacenter*, governo, bancos |
| **K3s** | **Leve**, em um binário pequeno; usa **containerd** | Borda, IoT, testes |
| **RKE1** | **Dependia do Docker** | **Encerrado** em julho de 2025 |

**EKS** (AWS), **AKS** (Azure) e **GKE** (Google) são serviços **dos provedores de nuvem**. O Rancher pode gerenciá-los.

> [!DECORE]
> Sem depender do Docker nem de nuvem externa: **RKE2 e K3s**.

## 5. Helm

**O que é:** o **gerenciador de pacotes** do Kubernetes, usado pelo Rancher para instalar aplicações.

| Termo | Significa |
|---|---|
| ***Chart*** | O **pacote**, com modelos de YAML |
| ***Values*** | Os **valores** que personalizam o pacote |
| ***Release*** | O pacote **instalado** no *cluster* |

```text
helm install pix ./pix-chart -f producao.yaml
helm upgrade pix ./pix-chart -f producao.yaml
helm rollback pix 1
```

> [!EXEMPLO]
> O mesmo *chart* sobe o serviço com 1 réplica em teste e 10 em produção. Muda só o arquivo de valores.

# Questões

### FGV 2025 | MPU, Analista do MPU, Desenvolvimento de Sistemas, questão 73

O analista Lucas está instalando no MPU a ferramenta Rancher, com o objetivo de facilitar o gerenciamento de contêineres. A fim de escolher a distribuição do Kubernetes que o Rancher irá operar, Lucas estabeleceu as seguintes condições: a distribuição escolhida deve ser compatível com o Rancher, não deve depender de nuvens externas e não deve depender do Docker como *runtime* de contêineres.

Diante dessas condições, o analista deve escolher, entre as distribuições do Kubernetes:

(A) EKS e K3s;
(B) RKE2 e K3s;
(C) RKE1 e K3s;
(D) RKE1 e EKS;
(E) RKE1 e RKE2.
Gabarito: B
Comentário: EKS depende da AWS e RKE1 dependia do Docker. Cortando os dois, sobra a B.

### FCC 2022 | TRT 19ª Região, Analista Judiciário, Tecnologia da Informação, questão 29

Nos projetos da Plataforma Digital do Poder Judiciário PDPJ-Br,

(A) os ambientes de *deployment* estão instalados em *clusters* Kubernetes, gerenciados por meio da ferramenta *open source* de orquestração de *containers* Rancher.
(B) a aplicação deve possuir os arquivos `yanl`, para que o *deploy* ocorra de forma automática por meio de *pipelines* de CI/CD (*Continuous Delivery* e *Continuous Integration*) executados pelo GitLab do STF (Supremo Tribunal Federal).
(C) a aplicação deve possuir um arquivo `Rancherfile`, especificando o modo pelo qual ela deve ser empacotada.
(D) deve haver o arquivo `.gitlab-ci.xml` definindo a *pipeline* de *deploy* automático.
(E) deve haver, na pasta kubernets, o arquivo de configuração do `ingress` da aplicação, que é obrigatório.
Gabarito: A
Comentário: *clusters* Kubernetes gerenciados pelo Rancher. `Rancherfile` não existe (seria `Dockerfile`), e o arquivo do GitLab é `.yml`, não `.xml`.

### FGV 2024 | Dataprev, Analista de Processamento, questão 50

Sobre os conceitos de contêineres e orquestração de contêineres, assinale a opção que descreve corretamente a função do Kubernetes.

(A) É usado apenas para criar e gerenciar imagens de contêineres em um único *host*.
(B) Permite a criação de redes virtuais, mas não oferece escalonamento automático.
(C) Automatiza a gestão de contêineres em *clusters*, incluindo balanceamento de carga e escalonamento.
(D) Kubernetes e Docker são equivalentes em termos de orquestração de contêineres.
(E) Rancher é utilizado exclusivamente para criar imagens de contêineres.
Gabarito: C
Comentário: a E mostra o erro clássico sobre o Rancher: ele gerencia *clusters*, não cria imagens.

### Inédita

Um banco possui *clusters* Kubernetes em seu *datacenter* e em duas nuvens públicas. A equipe deseja um único painel para controlar acesso, implantar aplicações e acompanhar todos eles. A ferramenta adequada é o

(A) Dockerfile.
(B) etcd.
(C) Logstash.
(D) Rancher.
(E) Maven.
Gabarito: D
Comentário: gestão central de **vários** *clusters*, em locais diferentes, é o propósito do Rancher.

### Inédita

O servidor do Rancher ficou fora do ar por uma hora. Em relação às aplicações que já estavam em execução nos *clusters downstream*, é correto afirmar que

(A) foram encerradas imediatamente.
(B) perderam os dados armazenados em volumes.
(C) foram migradas para o *cluster* local.
(D) passaram a rodar no Docker Compose.
(E) continuaram em execução, pois cada *cluster* tem o próprio *Control Plane*.
Gabarito: E
Comentário: o Rancher gerencia, mas não está no caminho das requisições. O que se perde é a administração central.
