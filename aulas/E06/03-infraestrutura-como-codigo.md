---
topico: af897a5d14b48790
menu: Infra como código
titulo: Infraestrutura como código (IaC)
---
## O que focar

1. **Declarativo × imperativo.**
2. **Idempotência.**
3. **Terraform × Ansible:** quem faz o quê, e os nomes dos arquivos.

## 1. O que é IaC

**O que é:** descrever servidores, redes e bancos em **arquivos versionados**, em vez de clicar em telas.

| Ganho | Por quê |
|---|---|
| **Repetível** | O mesmo arquivo cria ambientes iguais |
| **Versionado** | Dá para ver quem mudou o quê |
| **Revisável** | Passa por *code review* |
| **Rápido** | Recria tudo em minutos |

> [!EXEMPLO]
> O servidor de homologação queimou. Sem IaC, são dias lembrando o que estava instalado. Com IaC, roda-se o arquivo de novo.

> [!PEGADINHA]
> IaC vale para nuvem, máquina virtual **e** servidor físico. Opção com "**exclusivamente**" está errada.

## 2. Declarativo e imperativo

**O que é:** dizer **o resultado** ou dizer **os passos**.

| | **Declarativo** | **Imperativo** |
|---|---|---|
| Você escreve | **O que** quer | **Como** fazer |
| Exemplo | "Quero 3 servidores" | "Crie um, depois outro, depois outro" |
| Ferramentas | **Terraform**, manifestos do Kubernetes | Scripts *shell* |

> [!DECORE]
> Declarativo é o **GPS**: você informa o destino. Imperativo é ditar **cada curva**.

## 3. Idempotência

**O que é:** executar **uma ou dez vezes** leva ao **mesmo resultado**.

> [!EXEMPLO]
> "Garanta que o Nginx esteja instalado": na segunda vez, nada muda. "Acrescente esta linha ao arquivo": na segunda vez, a linha fica repetida. Só a primeira é idempotente.

> [!DECORE]
> Frase idempotente começa com "**garanta que**".

***Drift*** é o desvio: alguém mudou o servidor à mão e ele ficou diferente do código. Rodar a ferramenta de novo mostra e corrige.

## 4. Terraform

**O que é:** ferramenta declarativa para **criar** a infraestrutura em vários provedores, com a linguagem **HCL**.

```hcl
resource "aws_instance" "app" {
  ami           = "ami-123456"
  instance_type = "t3.micro"
}
```

| Comando | Faz |
|---|---|
| `terraform init` | Prepara a pasta e baixa os *providers* |
| **`terraform plan`** | **Mostra** o que vai mudar, sem mudar |
| **`terraform apply`** | **Aplica** |
| `terraform destroy` | Remove tudo |

O **estado** (*state*) guarda o que o Terraform já criou. Em equipe, fica em local **remoto**, com **trava**.

> [!PEGADINHA]
> O arquivo de estado pode conter **senhas em texto claro**. Não deve ir para o Git.

> [!ATENCAO]
> O **OpenTofu** é a versão aberta criada a partir do Terraform, depois da mudança de licença em 2023. Os comandos são quase os mesmos.

## 5. Ansible

**O que é:** ferramenta para **configurar** máquinas que já existem: instalar, copiar arquivos, iniciar serviços.

| Termo | Significa |
|---|---|
| **Inventário** | A lista de **máquinas** |
| ***Playbook*** | O arquivo **YAML** com a sequência de ações |
| ***Play*** | Liga um grupo de máquinas a tarefas, **dentro** do *playbook* |
| ***Task*** | Uma ação |
| **Módulo** | O código que executa a ação: `apt`, `copy`, `service` |
| ***Role*** | Conjunto **reutilizável** de tarefas |

```yaml
- hosts: web
  become: true
  tasks:
    - name: Garantir que o Nginx esteja instalado
      ansible.builtin.package:
        name: nginx
        state: present
```

> [!DECORE]
> Ansible é ***agentless***: **não instala agente**, usa **SSH**. **Puppet** e **Chef**, no modo tradicional, usam agente.

## 6. Quem faz o quê

**O que é:** a divisão que a banca cobra.

| | **Terraform** | **Ansible** |
|---|---|---|
| Papel principal | **Provisionar** (criar) | **Configurar** |
| Guarda estado | **Sim** | Não |
| Linguagem | HCL | YAML |

Muitas equipes usam os dois: o Terraform cria a máquina e o Ansible instala o que vai dentro.

**GitOps** é o passo seguinte: o Git é a **fonte da verdade**, e uma ferramenta como **Argo CD** ou **Fleet** deixa o *cluster* igual ao repositório.

# Questões

### FCC 2025 | TRT 15ª Região, Analista Judiciário, Tecnologia da Informação, questão 41

Um Analista de um Tribunal Regional do Trabalho deseja automatizar a instalação de pacotes e a configuração de serviços em um grupo de servidores usando o Ansible. Para isso, ele planeja criar um arquivo com extensão YAML que contenha uma sequência de ações para configurar os servidores Nginx, chamado de

(A) Módulos.
(B) *Playbook*.
(C) *Roles*.
(D) *Play*.
(E) Inventário.
Gabarito: B
Comentário: o **arquivo** é o *playbook*. O *play* (D) é uma parte dentro dele, e o inventário (E) lista as máquinas.

### FGV 2024 | Dataprev, Analista de Processamento, questão 56

A prática de *Infrastructure as Code* (IaC) tem se tornado cada vez mais comum em ambientes de TI, especialmente em organizações que adotam metodologias ágeis e DevOps. Sobre IaC, assinale a opção que descreve corretamente o seu conceito e características principais.

(A) É uma metodologia que define a automação de processos manuais de infraestrutura por meio de *scripts* ou arquivos de configuração, permitindo o versionamento e a replicação de ambientes de forma padronizada.
(B) Trata-se de uma abordagem que visa a centralização da infraestrutura em um único *datacenter* físico, promovendo maior segurança e controle sobre os recursos da organização.
(C) É um modelo de gerenciamento de infraestruturas exclusivamente aplicado a servidores físicos, eliminando a necessidade de automação em ambientes virtuais.
(D) Refere-se à adoção de infraestruturas escaláveis de forma automática, sem a necessidade de arquivos ou *scripts* de configuração, sendo totalmente gerenciada por inteligência artificial.
(E) É um conjunto de boas práticas que propõe a terceirização completa da infraestrutura de TI, eliminando a necessidade de a empresa gerenciar internamente seus recursos.
Gabarito: A
Comentário: arquivos, versionamento e replicação: as três marcas de IaC.

### FGV 2024 | Dataprev, Analista de Processamento, questão 49

No contexto de gerenciamento de servidores, aprovisionamento e boas práticas de administração de sistemas, assinale a opção que descreve corretamente o uso de uma ferramenta de gerenciamento de configuração.

(A) Ferramentas de gerenciamento de configuração são projetadas principalmente para realizar *backup* de dados críticos, evitando a necessidade de configurar regras de rede.
(B) A principal função das ferramentas de gerenciamento de configuração é aplicar atualizações de *software*, sem interagir com arquivos de configuração do sistema.
(C) Ferramentas de gerenciamento de configuração como Ansible, Puppet e Chef permitem automatizar a configuração de servidores, aplicando regras consistentes em várias máquinas.
(D) O aprovisionamento de servidores por meio de ferramentas de gerenciamento de configuração só é possível em ambientes de *cloud computing*.
(E) Ferramentas de gerenciamento de configuração não permitem a aplicação de *scripts* personalizados, limitando-se a executar tarefas predefinidas pelos fabricantes de *software*.
Gabarito: C
Comentário: mesma regra em muitas máquinas é o objetivo. Desconfie de "só é possível" (D) e "não permitem" (E).

### Inédita

Antes de alterar a infraestrutura de produção, um analista quer ver quais recursos o Terraform vai criar, modificar ou remover, sem executar nada. O comando adequado é

(A) `terraform init`
(B) `terraform apply`
(C) `terraform destroy`
(D) `terraform plan`
(E) `terraform fmt`
Gabarito: D
Comentário: o `plan` mostra a diferença entre o código e o que existe. O `apply` (B) é que executa.

### Inédita

Um *script* de configuração foi executado três vezes no mesmo servidor, e o resultado final foi igual ao da primeira execução, sem duplicações nem erros. Essa propriedade é chamada de

(A) elasticidade.
(B) atomicidade.
(C) portabilidade.
(D) escalabilidade.
(E) idempotência.
Gabarito: E
Comentário: repetir sem mudar o resultado. Por isso é seguro rodar a ferramenta sempre que houver dúvida.
