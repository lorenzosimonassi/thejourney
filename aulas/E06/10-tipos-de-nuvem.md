---
topico: de1e2c5991d0d701
menu: Tipos de nuvem
titulo: Nuvem pública, privada, híbrida e multicloud
---
## O que focar

1. **NIST: 5 – 3 – 4.** Cai direto.
2. **Híbrida × multicloud.**
3. **As cinco características**, principalmente *resource pooling* × *rapid elasticity*.

## 1. A definição do NIST

**O que é:** a publicação **NIST SP 800-145**, a referência das bancas. Ela organiza a nuvem em três grupos.

| Quantidade | Grupo | Itens |
|---|---|---|
| **5** | Características essenciais | Autosserviço, acesso amplo pela rede, agrupamento de recursos, elasticidade rápida, serviço medido |
| **3** | Modelos de **serviço** | IaaS, PaaS, SaaS |
| **4** | Modelos de **implantação** | Pública, privada, comunitária, híbrida |

> [!DECORE]
> **5 características, 3 serviços, 4 implantações.** **Multicloud não está** na lista do NIST.

## 2. As cinco características

**O que é:** o que precisa existir para ser nuvem de verdade.

| Em inglês | Em português | Ideia |
|---|---|---|
| ***On-demand self-service*** | Autosserviço sob demanda | Você contrata **sozinho**, sem falar com ninguém |
| ***Broad network access*** | Acesso amplo pela rede | Celular, *notebook*, qualquer lugar |
| ***Resource pooling*** | Agrupamento de recursos | Muitos clientes **compartilham** os recursos |
| ***Rapid elasticity*** | Elasticidade rápida | **Cresce e diminui** conforme a demanda |
| ***Measured service*** | Serviço medido | Uso **medido**, pagamento pelo consumo |

> [!PEGADINHA]
> A banca troca os nomes com as descrições. "**Sem interação humana**" é ***self-service***. "**Para cima ou para baixo**" é ***elasticity***.

## 3. Os modelos de implantação

**O que é:** **para quem** a nuvem existe.

| Modelo | Uso | Ponto forte | Ponto fraco |
|---|---|---|---|
| **Pública** | **Aberta** a qualquer cliente | Custo inicial baixo, escala | Menos controle |
| **Privada** | **Exclusiva** de uma organização | Controle | Custo alto, escala limitada |
| **Comunitária** | **Grupo** com interesses comuns | Divide custos e regras | Pouco comum |
| **Híbrida** | **Duas ou mais** nuvens **distintas, integradas** | Equilíbrio | Complexidade |

> [!PEGADINHA]
> Nuvem privada **pode ficar fora** da empresa, operada por um terceiro. O que a define é o uso **exclusivo**, não o endereço.

> [!EXEMPLO]
> Tribunais que dividem uma mesma nuvem, com as mesmas regras: **comunitária**.

## 4. Híbrida e multicloud

**O que é:** a confusão mais comum do tema.

```text
HÍBRIDA
[privada do banco] <== integradas ==> [nuvem pública]

MULTICLOUD
[AWS]   [Azure]   [Google]     vários provedores
```

| | **Híbrida** | **Multicloud** |
|---|---|---|
| Mistura | **Tipos** diferentes: privada + pública | **Provedores** diferentes |
| Objetivo | Dados críticos em casa, escala fora | Evitar dependência, usar o melhor de cada um |

Uma empresa pode ter **as duas coisas** ao mesmo tempo.

- ***Vendor lock-in*:** dificuldade de **trocar de provedor**. Contêineres, IaC e padrões abertos ajudam a reduzir.
- ***Cloud bursting*:** a carga normal fica na privada e o **excesso** vai para a pública.

> [!DECORE]
> **H**íbrida mistura **tipos**. **Multi** mistura **marcas**.

## 5. No banco

**O que é:** o que pesa na escolha de uma instituição financeira.

- A instituição **continua responsável** pelos dados, mesmo com o serviço contratado. A **Resolução CMN 4.893/2021** trata de segurança cibernética e da contratação de nuvem.
- A **LGPD** vale em qualquer modelo.
- Pesam também a latência até os sistemas centrais e o local dos dados.

> [!ATENCAO]
> **CapEx** é investimento em bens próprios, como comprar servidores. **OpEx** é despesa de operação, como a conta mensal da nuvem. A nuvem pública troca CapEx por OpEx.

# Questões

### FCC 2023 | TRT 15ª Região, Analista Judiciário, Tecnologia da Informação, questão 47

Um Analista avalia a implantação de uma arquitetura em nuvem na qual os recursos de processamento pertencem e são operados por um único provedor de serviços de computação em nuvem, compartilhados e redistribuídos a vários locatários pela internet, tendo como vantagens o custo operacional reduzido, fácil dimensionamento e a baixa manutenção. Com base nessas características, o Analista deve optar por uma arquitetura de nuvem

(A) pública.
(B) *dual-homed*.
(C) *multi-cloud*.
(D) híbrida.
(E) privada.
Gabarito: A
Comentário: recursos do provedor, divididos entre vários clientes pela internet. "Único provedor" já afasta *multi-cloud*.

### FCC 2023 | TRT 15ª Região, Analista Judiciário, Tecnologia da Informação, questão 41

Na definição do NIST SP 800-145, a computação em nuvem é um modelo composto de cinco características essenciais, três modelos de serviço e quatro modelos de implantação, sendo um exemplo de cada um deles, respectivamente,

(A) *PaaS, On-demand self-service* e *Resource pooling*.
(B) *SaaS, Private cloud* e *On-demand self-service*.
(C) *Broad network access, IaaS* e *Public cloud*.
(D) *Rapid elasticity, Private cloud* e *PaaS*.
(E) *Hybrid cloud, IaaS* e *Community cloud*.
Gabarito: C
Comentário: a ordem é característica, serviço, implantação. A D começa certo, mas inverte os dois últimos.

### FGV 2024 | Dataprev, Analista de Processamento, questão 52

Uma empresa de médio porte está planejando migrar suas operações para a computação em nuvem. A empresa precisa manter controle total de seus dados sensíveis, como informações financeiras e dados de clientes, mas também quer aproveitar a flexibilidade e escalabilidade oferecida por provedores externos para outras funções menos críticas, como desenvolvimento de *software*. O modelo de implantação correto para atender a essas necessidades de segurança e flexibilidade é

(A) Nuvem Pública - Recursos de baixo custo e alta escalabilidade, com total controle sobre os dados.
(B) Nuvem Privada - Exclusividade de recursos, controle completo sobre dados, com escalabilidade limitada e custos mais altos.
(C) Nuvem Híbrida - Combina nuvem privada para dados sensíveis e nuvem pública para maior escalabilidade, oferecendo o melhor dos dois mundos.
(D) Nuvem Comunitária - Compartilhamento de infraestrutura entre várias organizações com flexibilidade limitada e baixo controle.
(E) SaaS - Modelo que permite o acesso a *software* de terceiros, com foco na segurança e controle sobre dados confidenciais.
Gabarito: C
Comentário: sensível em casa e o resto fora é híbrida. SaaS (E) nem é modelo de implantação.

### Inédita

Uma empresa usa serviços de banco de dados da AWS e ferramentas de análise do Google Cloud, sem manter nuvem privada. Essa estratégia é denominada

(A) nuvem comunitária.
(B) nuvem privada.
(C) nuvem híbrida.
(D) multicloud.
(E) *on-premises*.
Gabarito: D
Comentário: dois provedores públicos. Não é híbrida, porque não há mistura com nuvem privada.

### Inédita

No modelo do NIST, a possibilidade de o consumidor provisionar servidores e armazenamento por conta própria, **sem interação humana** com o provedor, corresponde à característica

(A) *resource pooling*.
(B) *on-demand self-service*.
(C) *measured service*.
(D) *rapid elasticity*.
(E) *broad network access*.
Gabarito: B
Comentário: autosserviço sob demanda. A elasticidade (D) trata de crescer e diminuir.

### Inédita

Sobre a nuvem privada, é correto afirmar que

(A) deve ficar obrigatoriamente dentro do prédio da organização.
(B) é compartilhada com o público em geral.
(C) é sinônimo de SaaS.
(D) exige ao menos dois provedores públicos.
(E) é de uso exclusivo de uma organização e pode ser operada por terceiros.
Gabarito: E
Comentário: pelo NIST, ela pode estar dentro ou fora das instalações. O que importa é a exclusividade.
