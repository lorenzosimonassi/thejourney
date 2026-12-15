---
topico: edd407c489f5d5bc
menu: Virtualização
titulo: Virtualização, containers, automação e hardening
---
## O que focar

1. **Hipervisor tipo 1 × tipo 2.**
2. **VMware:** vMotion, HA e DRS.
3. **Hardening:** menos serviços, menos risco.

## 1. Hipervisor

**O que é:** o programa que cria e executa **máquinas virtuais** (VMs).

| | **Tipo 1** (*bare metal*) | **Tipo 2** (hospedado) |
|---|---|---|
| Roda sobre | **O hardware** | **Um sistema operacional** |
| Exemplos | VMware **ESXi**, Hyper-V, KVM | VirtualBox, VMware Workstation |
| Uso | Data center | Estudo, testes |

```text
Tipo 1:  hardware -> hipervisor -> VMs
Tipo 2:  hardware -> Windows -> hipervisor -> VMs
```

- **Virtualização total:** o sistema convidado **não sabe** que é virtual.
- **Paravirtualização:** o convidado é **modificado** para cooperar com o hipervisor.

## 2. Ecossistema VMware

**O que é:** os nomes que a prova cobra por definição.

| Recurso | Faz |
|---|---|
| **ESXi** | Hipervisor que **executa** as VMs |
| **vCenter** | **Gerencia** vários ESXi |
| **vMotion** | Move a VM **ligada** para outro host |
| **Storage vMotion** | Move os **arquivos de disco** com a VM ligada |
| **HA** | **Reinicia** a VM em outro host após uma **falha** |
| **Fault Tolerance** | Mantém uma **cópia sincronizada**, sem parada |
| **DRS** | **Equilibra a carga** entre os hosts |

> [!PEGADINHA]
> **vMotion** é manutenção planejada, sem desligar. **HA** é falha inesperada, e a VM **reinicia**.

## 3. Containers

**O que é:** processos isolados que **compartilham o kernel** do host. Por isso são leves.

| Recurso do Linux | Papel |
|---|---|
| ***Namespaces*** | **Isolam**: cada container vê os próprios processos e rede |
| ***cgroups*** | **Limitam**: quanto de CPU e memória ele usa |

| | VM | Container |
|---|---|---|
| Sistema operacional | Completo em cada uma | Usa o kernel do host |
| Início | Minutos | Segundos |
| Isolamento | **Mais forte** | Mais fraco |

No Red Hat, a ferramenta padrão é o **Podman**: comandos parecidos com os do Docker, **sem daemon** e podendo rodar **sem root**.

> [!DECORE]
> **Namespace** é o que você **vê**. **cgroup** é o que você **gasta**.

## 4. Automação de tarefas

**O que é:** tirar o trabalho repetido da mão das pessoas.

| Ferramenta | Uso |
|---|---|
| **cron** | Agendar no Linux: `minuto hora dia mês dia-da-semana` |
| **systemd timer** | Alternativa moderna ao cron |
| **Agendador de Tarefas** | Agendar no Windows |
| **Ansible** | Configurar **muitos servidores**, via SSH e sem agente |
| **Terraform** | **Criar** a infraestrutura |

```text
30 2 * * 1-5  /opt/backup.sh
2h30, de segunda a sexta
```

## 5. Hardening

**O que é:** "endurecer" o sistema, deixando só o **necessário** para reduzir a superfície de ataque.

- **Remover** serviços e programas sem uso (Telnet, FTP).
- **Atualizar** sistema e aplicações.
- Trocar **senhas padrão** e exigir autenticação forte.
- **SSH** por chave, sem login direto de root.
- Firewall liberando só as portas necessárias.
- **Logs** ligados e enviados para fora do servidor.

O **CIS Benchmarks** é um guia pronto, com recomendações para cada sistema.

> [!ATENCAO]
> Serviço parado "para uso futuro" ainda é risco. Se não usa, **remova**.

# Questões

### FGV 2024 | TJ-MS, Analista de Sistemas Computacionais, Analista de Infraestrutura de Redes, questão 37

O Tribunal de Justiça do Mato Grosso do Sul (TJMS) está adquirindo uma solução de hiperconvergência com o objetivo de adequar seu Centro de Dados (CD) a sua nova política de hospedagem de máquinas, em que todas as máquinas serão virtuais. Foi escolhido um hipervisor que é executado em modalidade de kernel, tirando partido da proteção de hardware, e cuja CPU hospedeira permite o uso de múltiplas modalidades para dar aos sistemas operacionais convidados seu próprio controle e desempenho aperfeiçoado. É correto concluir que o TJMS escolheu o(a):

(A) hipervisor tipo 0;
(B) hipervisor tipo 1;
(C) hipervisor tipo 2;
(D) paravirtualização;
(E) emulação.
Gabarito: B
Comentário: roda em modo kernel, direto sobre o hardware e com apoio da CPU: hipervisor tipo 1. O tipo 2 dependeria de um sistema operacional por baixo.

### FGV 2024 | TJ-MS, Analista de Sistemas Computacionais, Analista de Suporte de TI, questão 41

O Tribunal de Justiça do Mato Grosso do Sul (TJMS) decidiu por adquirir servidores com maior capacidade, de forma que pudessem ser virtualizados para um melhor gerenciamento. A implementação de máquinas virtuais envolve vários componentes. Um desses componentes, o gerenciador de máquinas virtuais (VMM), conhecido também como hipervisor, cria e executa máquinas virtuais fornecendo uma interface que é idêntica ao hospedeiro. A gerência optou por usar o hipervisor tipo 2, pois trata-se de:

(A) soluções baseadas em hardware que fornecem suporte à criação e ao gerenciamento de máquinas virtuais via firmware;
(B) softwares semelhantes a sistemas operacionais construídos para fornecer virtualização, incluindo o VMware ESX;
(C) aplicações que são executadas sobre sistemas operacionais padrão, mas fornecem recursos de VMM a sistemas operacionais convidados;
(D) sistemas operacionais de uso geral que fornecem funções padrão, assim como funções de VMM;
(E) um hipervisor que permite que aplicações escritas para um ambiente de hardware sejam executadas em um ambiente de hardware diferente.
Gabarito: C
Comentário: o tipo 2 é uma aplicação sobre um sistema operacional comum. A letra B, com o VMware ESX, descreve o tipo 1.

### FGV 2026 | Dataprev, Analista de Processamento, questão 61

Uma empresa pública mantém máquinas virtuais em um cluster de servidores VMware ESXi gerenciado pelo vCenter Server. Durante a operação desse ambiente, a equipe de infraestrutura precisa atender às seguintes necessidades:

I. transferir uma máquina virtual em execução para outro host ESXi durante uma manutenção planejada;
II. reiniciar, em outros hosts disponíveis do cluster, máquinas virtuais afetadas pela falha inesperada do host em que estavam sendo executadas;
III. distribuir as cargas de trabalho entre os hosts do cluster de acordo com a utilização dos recursos computacionais.

As funcionalidades do ecossistema VMware relacionadas às necessidades I, II e III são, respectivamente:

(A) vSphere HA, vMotion e DRS.
(B) vMotion, DRS e vSphere HA.
(C) DRS, vSphere HA e vMotion.
(D) vSphere HA, DRS e vMotion.
(E) vMotion, vSphere HA e DRS.
Gabarito: E
Comentário: mover ligada é vMotion, reiniciar após falha é HA e distribuir a carga é DRS. Essa trinca é muito cobrada.

### FGV 2024 | TJ-MS, Analista de Sistemas Computacionais, Analista de Suporte de TI, questão 45

Caio César, que trabalha no Departamento de Virtualização do Tribunal de Justiça do Mato Grosso do Sul (TJMS), recebeu uma demanda de migração de algumas máquinas virtuais para uma instância de vCenter diferente. Ele entrou em contato com a VMware, que orientou a migração com Storage vMotion. Para executar esse processo, Caio César poderá migrar:

(A) as máquinas virtuais se colocar os hosts offline para manutenção, pois, a partir desse processo, poderá movê-las para outro host;
(B) as máquinas virtuais e seus arquivos de disco de um repositório de dados para outro enquanto elas estão em execução;
(C) as máquinas virtuais desligadas ou suspensas entre hosts em clusters, centros de dados e instâncias do vCenter Server;
(D) de um switch padrão para um padrão ou distribuído com as máquinas virtuais desligadas;
(E) as máquinas virtuais para outro recurso de processamento, como um host, cluster etc. usando a migração a frio ou a quente.
Gabarito: B
Comentário: o Storage vMotion migra os arquivos de disco entre repositórios com a VM em execução. Com a VM desligada seria migração a frio.

### FGV 2026 | TJ-RJ, Analista Judiciário, Analista de Segurança da Informação, questão 46

Uma empresa de consultoria de segurança foi contratada pelo Tribunal de Justiça do Estado X (TJEX) para verificar como está o nível de segurança em sua rede local. Após algum tempo de trabalho, a consultoria identificou que o servidor de arquivos do Tribunal possuía os serviços de FTP e telnet ativos, mesmo sem uso. De forma a aumentar o hardening do TJEX, a consultoria deve solicitar:

(A) a atualização do antivírus do servidor;
(B) a desabilitação ou remoção dos serviços não utilizados;
(C) a manutenção dos serviços ativos para testes e usos futuros;
(D) a criação de uma conta de administrador genérica para testes dos serviços;
(E) o compartilhamento da senha do servidor para que a equipe possa fazer a gestão dele corretamente.
Gabarito: B
Comentário: serviço ativo e sem uso só aumenta a superfície de ataque. Hardening é desabilitar ou remover.

### FGV 2021 | Banestes, Analista em TI, Segurança da Informação, questão 55

O conceito de hardening caracteriza-se principalmente por medidas e ações que visam:

(A) permitir a recuperação de sistemas computacionais na sequência de um desastre natural;
(B) criar ambientes similares ao de servidores físicos, de modo que sistemas computacionais operem independentes do hardware;
(C) mapear ameaças, mitigar riscos e tornar sistemas computacionais preparados para enfrentar tentativas de ataque;
(D) distribuir a carga de trabalho uniformemente entre dois ou mais computadores para aumentar a confiabilidade através da redundância;
(E) construir sistemas computacionais sem preocupação com a infraestrutura em que esses sistemas estão rodando.
Gabarito: C
Comentário: hardening mapeia ameaças, mitiga riscos e prepara o sistema para resistir a ataques. A letra A é recuperação de desastres, e a B é virtualização.

### FGV 2026 | Dataprev, Analista de Processamento, questão 60

Um analista de infraestruturas da DATAPREV está avaliando as ferramentas de Infraestrutura como Código (IaC) disponíveis no mercado para compor o seu plano de automação e implantação multinuvem. O arquiteto responsável elaborou um parecer técnico comparando o HashiCorp Terraform e o Red Hat Ansible. Considerando as características arquiteturais e as formas de operação dessas ferramentas, assinale a opção que apresenta um ponto de diferenciação correto entre elas.

(A) O Ansible necessita de um servidor mestre dedicado ativo para coordenar a distribuição das configurações nos servidores clientes, ao passo que o Terraform é estritamente masterless por operar apenas com chamadas de API do provedor de nuvem.
(B) O Terraform adota uma arquitetura baseada em agentes que devem ser pré-instalados em todas as instâncias EC2 do usuário, enquanto o Ansible é um framework agentless que se conecta via protocolo SSH ou WinRM.
(C) O Terraform é uma ferramenta focada primordialmente em provisionamento de infraestrutura que utiliza uma linguagem declarativa, enquanto o Ansible é tradicionalmente focado no gerenciamento de configuração e automação e utiliza playbooks escritos em YAML para organizar plays e tasks.
(D) O Ansible utiliza um arquivo de estado global compartilhado e centralizado para gerenciar a dependência dos recursos de hardware criados, ao passo que o Terraform dispensa qualquer tipo de gerenciamento de estado por ser uma ferramenta declarativa masterless.
(E) O Ansible é a ferramenta ideal recomendada para automação de provisionamento em ambientes multicloud complexos devido à sua capacidade de persistir as dependências físicas dos recursos na API nativa do CloudFormation.
Gabarito: C
Comentário: Terraform provisiona de forma declarativa e guarda estado. Ansible configura com playbooks YAML e não precisa de agente. As outras opções trocam essas características.

### Inédita

Em um servidor Red Hat, um container mal programado consumiu toda a memória da máquina e derrubou os demais.

O recurso do kernel que limita a quantidade de memória e CPU de cada container é o

(A) namespace.
(B) chroot.
(C) hipervisor tipo 2.
(D) cgroup.
(E) SELinux.
Gabarito: D
Comentário: cgroups controlam quanto cada grupo de processos pode gastar. Namespaces cuidam do isolamento, ou seja, do que o container enxerga.

### Inédita

Um administrador agendou no cron a linha `0 23 * * 5 /opt/relatorio.sh`.

O script será executado

(A) toda sexta-feira, às 23h.
(B) todo dia 5 de cada mês, às 23h.
(C) a cada 5 minutos, após as 23h.
(D) todos os dias de maio, às 23h.
(E) todos os dias, às 23h05.
Gabarito: A
Comentário: os campos são minuto, hora, dia, mês e dia da semana. O 5 está no último campo, que é sexta-feira (domingo é 0).
