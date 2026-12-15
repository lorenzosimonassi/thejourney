---
topico: 1677a7bcbf2a481b
menu: IaaS, PaaS e SaaS
titulo: IaaS, PaaS, SaaS e responsabilidade compartilhada
---
## O que focar

1. **Quem cuida do sistema operacional?** Essa pergunta resolve a maioria das questões.
2. **O texto do NIST em inglês.**
3. **Responsabilidade compartilhada:** dados e acessos são **sempre** do cliente.

## 1. Os três modelos

**O que é:** **quanto** o provedor entrega pronto.

| Modelo | Você recebe | Você cuida de | Exemplos |
|---|---|---|---|
| **IaaS** | Máquina, disco e rede **virtuais** | Do **sistema operacional** para cima | Amazon EC2, Azure VM |
| **PaaS** | **Plataforma** pronta para publicar código | **Aplicação e dados** | Heroku, Azure App Service |
| **SaaS** | **Aplicação pronta** | **Uso, dados e acessos** | Gmail, Microsoft 365, Salesforce |

> [!EXEMPLO]
> Pizza. **IaaS**: você recebe a cozinha e faz tudo. **PaaS**: recebe a massa pronta e põe o recheio. **SaaS**: senta e come.

> [!DECORE]
> **I**nfraestrutura para o **administrador**. **P**lataforma para o **desenvolvedor**. **S**oftware para o **usuário**.

## 2. Quem cuida do quê

**O que é:** a linha que separa o cliente do provedor sobe a cada modelo.

| Camada | IaaS | PaaS | SaaS |
|---|---|---|---|
| **Dados e acessos** | Cliente | Cliente | **Cliente** |
| **Aplicação** | Cliente | Cliente | Provedor |
| ***Runtime* e *middleware*** | Cliente | Provedor | Provedor |
| **Sistema operacional** | **Cliente** | **Provedor** | Provedor |
| **Virtualização** | Provedor | Provedor | Provedor |
| **Servidores, rede física, prédio** | Provedor | Provedor | Provedor |

> [!PEGADINHA]
> Atualizar o **sistema operacional** de uma máquina virtual em IaaS é tarefa do **cliente**. Em PaaS, é do provedor.

## 3. Como o NIST escreve

**O que é:** as frases que a FCC copia, às vezes em inglês.

| Modelo | Frase-chave |
|---|---|
| **IaaS** | "...*deploy and run **arbitrary software**, which can include **operating systems** and applications*" |
| **PaaS** | "...*deploy onto the cloud infrastructure **consumer-created** or acquired applications, created using **programming languages**, libraries...*" |
| **SaaS** | "...*use the **provider's applications** running on a cloud infrastructure*" |

> [!DECORE]
> *Operating systems* sob seu controle → **IaaS**. *Consumer-created applications* → **PaaS**. *Provider's applications* → **SaaS**.

## 4. Responsabilidade compartilhada

**O que é:** a segurança é dividida.

```text
CLIENTE     segurança NA nuvem
            dados, acessos, configuração
-----------------------------------------
PROVEDOR    segurança DA nuvem
            prédio, servidores, virtualização
```

| Incidente | De quem é a falha |
|---|---|
| *Bucket* deixado **público** com dados de clientes | **Cliente** |
| Senha fraca, sem segundo fator | **Cliente** |
| Invasão física do *datacenter* | **Provedor** |
| VM sem atualização do Linux | **Cliente** |

> [!PEGADINHA]
> Contratar nuvem **não transfere** a responsabilidade legal pelos dados. "O provedor responde por **toda** a segurança" está errado em qualquer modelo.

## 5. Outros "as a Service"

**O que é:** variações que aparecem nas alternativas.

| Sigla | Entrega | Exemplo |
|---|---|---|
| **FaaS** (*serverless*) | Executa **funções** por evento | AWS Lambda |
| **CaaS** | **Contêineres** gerenciados | EKS, AKS, GKE |
| **DBaaS** | **Banco de dados** gerenciado | Amazon RDS |
| **DaaS** | *Desktop* **ou** dados, conforme o texto | Amazon WorkSpaces |

> [!PEGADINHA]
> ***Serverless* tem servidor**, sim. Só que quem cuida dele é o provedor. Paga-se pelo **uso**, e a primeira chamada pode demorar mais (***cold start***).

# Questões

### FCC 2022 | TRT 22ª Região, Analista Judiciário, Tecnologia da Informação, questão 48

Com vistas a implantar computação em nuvem em um Tribunal, uma Analista recorreu ao *The NIST Definition of Cloud Computing*, publicação SP 800-145, e leu o seguinte texto:

*The capability provided to the consumer is to provision processing, storage, networks, and other fundamental computing resources where the consumer is able to deploy and run arbitrary software, which can include operating systems and applications. The consumer does not manage or control the underlying cloud infrastructure but has control over operating systems, storage, and deployed applications; and possibly limited control of select networking components (e.g., host firewalls).*

O texto se refere à definição de

(A) *Software as a Service* (SaaS).
(B) *Infrastructure as a Service* (IaaS).
(C) *Elasticity of Service* (EoS).
(D) *On demand as a Service* (OdaS).
(E) *Platform as a Service* (PaaS).
Gabarito: B
Comentário: "*control over operating systems*" decide. Em PaaS, o consumidor não controla o sistema operacional.

### FCC 2025 | TRT 15ª Região, Analista Judiciário, Tecnologia da Informação, questão 48

Uma Analista de um Tribunal Regional do Trabalho criou uma apresentação para um treinamento sobre Computação em Nuvem utilizando como referência as definições estabelecidas pelo NIST SP 800-145. Em um dos *slides*, ele definiu corretamente

(A) *Resource pooling* – As capacidades podem ser provisionadas e liberadas elasticamente, em alguns casos automaticamente, para escalar rapidamente para cima ou para baixo de acordo com a demanda.
(B) *Rapid elasticity* – Um consumidor pode provisionar unilateralmente capacidades computacionais, como tempo de servidor e armazenamento em rede, conforme necessário, automaticamente, sem a necessidade de interação humana com cada provedor de serviço.
(C) *IaaS* – O consumidor não gerencia nem controla a infraestrutura de nuvem subjacente, incluindo rede, servidores, sistemas operacionais, armazenamento ou mesmo capacidades individuais de aplicativos, com a possível exceção de configurações limitadas específicas do usuário para aplicativos.
(D) *Community cloud* – A infraestrutura de nuvem é disponibilizada para uso aberto pelo público em geral. Ela pode ser de propriedade, gerenciada e operada por uma organização empresarial, acadêmica ou governamental, ou por uma combinação dessas.
(E) *SaaS* – A capacidade fornecida ao consumidor é utilizar os aplicativos do provedor que estão sendo executados em uma infraestrutura de nuvem.
Gabarito: E
Comentário: nomes trocados nas demais: A é *rapid elasticity*, B é *on-demand self-service*, C é SaaS e D é *public cloud*.

### FCC 2022 | TRT 14ª Região, Analista Judiciário, Tecnologia da Informação, questão 41

Considere os seguintes modelos de computação em nuvem:

I. Serviço direcionado ao usuário final que disponibiliza aplicações *online* que executam em nuvem conforme a demanda. As aplicações podem ser acessadas por meio de um navegador *Web* ou algum aplicativo cliente específico. Um exemplo deste modelo em nuvem pública é o Google Docs.
II. Serviço que fornece a estrutura de *hardware* para o funcionamento de uma nuvem por meio da Internet, oferecendo armazenamento, virtualização de sistemas operacionais, *clusters* e outras configurações.

As definições que correspondem, correta e respectivamente, aos modelos de computação em nuvem são classificadas como

(A) PaaS e SaaS.
(B) SaaS e IaaS.
(C) IaaS e PaaS.
(D) SaaS e PaaS.
(E) PaaS e IaaS.
Gabarito: B
Comentário: usuário final e Google Docs: SaaS. Estrutura de *hardware*: IaaS.

### FGV 2022 | TJDFT, Analista Judiciário, Suporte em Tecnologia da Informação, questão 47

O órgão XPTO do Poder Judiciário está implementando tecnologia em nuvem para prover serviços para outros órgãos. Os serviços ofertados consistirão em um ambiente no qual os clientes receberão máquinas virtuais, com suas áreas de armazenamento definidas (*storage*) e as interfaces de rede de acordo com os ambientes (produtivos ou não produtivos), nas quais poderão instalar os sistemas operacionais e suas aplicações para disponibilizarem serviços para seus clientes. De acordo com a NIST SP 800-145, o modelo de serviço de nuvem implementado pelo órgão XPTO é o:

(A) *infrastructure as a service*;
(B) *on-demand self-service*;
(C) *software as a service*;
(D) *platform as a service*;
(E) *measured service*.
Gabarito: A
Comentário: o cliente **instala o sistema operacional**: IaaS. B e E são **características**, não modelos de serviço.

### FGV 2024 | Dataprev, Analista de Processamento, questão 55

Uma empresa de médio porte decide migrar parte de sua infraestrutura de TI para a computação em nuvem com o objetivo de reduzir custos e aumentar a flexibilidade no uso de recursos. No entanto, durante o processo de migração, a empresa se preocupa com questões relacionadas à identidade, privacidade, conformidade e segurança dos dados armazenados na nuvem. Assinale a opção que garante a segurança e a privacidade dos dados na nuvem da empresa.

(A) Habilitar a autenticação multifator (MFA) para todas as contas de usuários, garantindo uma camada adicional de proteção contra acessos não autorizados.
(B) Utilizar senhas fortes e únicas para cada conta de usuário, eliminando a necessidade de outros mecanismos de segurança.
(C) Armazenar dados sensíveis em servidores de *backup* sem criptografia, a fim de aumentar a velocidade de recuperação em caso de falhas.
(D) Transferir toda a responsabilidade de conformidade regulatória para o provedor de nuvem, pois ele é o principal responsável pela segurança dos dados.
(E) Utilizar configurações padrão oferecidas pelo provedor de nuvem para garantir que os dados estarão protegidos conforme as melhores práticas do mercado.
Gabarito: A
Comentário: controle de acesso é tarefa do cliente. A letra D nega a responsabilidade compartilhada.

### Inédita

Uma equipe publica apenas o código da aplicação. O provedor cuida do sistema operacional, do *runtime* e do balanceamento. O modelo contratado é

(A) IaaS.
(B) SaaS.
(C) *on-premises*.
(D) PaaS.
(E) nuvem comunitária.
Gabarito: D
Comentário: você traz a aplicação e a plataforma vem pronta. Em SaaS, até a aplicação seria do provedor.

### Inédita

Um banco mantém máquinas virtuais em IaaS. Um ataque explorou uma falha do sistema operacional dessas máquinas, cuja correção estava disponível havia seis meses. Pelo modelo de responsabilidade compartilhada, aplicar essa correção cabia

(A) ao provedor, em qualquer modelo.
(B) ao fabricante do *hardware*.
(C) ao banco, cliente do serviço.
(D) ao usuário final do aplicativo.
(E) a ninguém, pois IaaS é autogerenciado.
Gabarito: C
Comentário: em IaaS, do sistema operacional para cima é com o cliente. Em PaaS, a tarefa seria do provedor.
