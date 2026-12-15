---
topico: 5f42a4dafef48164
menu: Migração para a nuvem
titulo: Estratégias de migração para a nuvem (6 Rs e 7 Rs)
---
## O que focar

1. **Rehost × Replatform × Refactor:** quanto a aplicação muda.
2. **Repurchase:** trocar por SaaS.
3. **6 Rs ou 7 Rs:** a diferença é o *Relocate*.

## 1. Os Rs

**O que é:** as opções para **cada aplicação** ao ir para a nuvem. A empresa costuma usar várias ao mesmo tempo.

| R | Apelido | O que se faz |
|---|---|---|
| ***Rehost*** | ***Lift and shift*** | Move **como está** |
| ***Relocate*** | Mover o ambiente virtual | Leva as VMs **em bloco**, na mesma plataforma |
| ***Replatform*** | *Lift, tinker and shift* | **Pequenos ajustes**, sem mudar a arquitetura |
| ***Repurchase*** | *Drop and shop* | **Troca por outro produto**, em geral **SaaS** |
| ***Refactor*** | *Re-architect* | **Redesenha** para a nuvem |
| ***Retain*** | Manter | **Fica onde está**, por enquanto |
| ***Retire*** | Aposentar | **Desliga** |

> [!DECORE]
> Os **6 Rs** são esses **sem o *Relocate***. Com ele, são **7**.

## 2. Esforço e ganho

**O que é:** quanto mais se muda, mais trabalho e mais proveito da nuvem.

```text
menos esforço                          mais esforço
Rehost  ->  Replatform  ->  Refactor
menos proveito                         mais proveito
```

| Estratégia | Exemplo com o mesmo sistema |
|---|---|
| ***Rehost*** | A VM do *datacenter* vira uma VM na nuvem |
| ***Replatform*** | O banco instalado na VM vira **banco gerenciado** |
| ***Refactor*** | O monólito vira **microsserviços** ou funções |

> [!PEGADINHA]
> Trocar o banco próprio por um **gerenciado do mesmo tipo**, sem mexer na arquitetura, é ***Replatform***, e não *Refactor*.

> [!PEGADINHA]
> ***Rehost* × *Relocate***: no *Rehost*, cada **servidor** é movido. No *Relocate*, o **ambiente de virtualização** inteiro vai junto, como VMware para VMware na nuvem.

## 3. Como escolher

**O que é:** a pergunta que leva a cada R.

| Situação | Estratégia |
|---|---|
| O contrato do *datacenter* vence em dois meses | ***Rehost*** |
| Ninguém usa mais o sistema | ***Retire*** |
| Há um SaaS de RH que atende melhor | ***Repurchase*** |
| Precisa escalar muito e evoluir rápido | ***Refactor*** |
| Regra legal ou dependência impede a mudança agora | ***Retain*** |
| Quer menos manutenção, com pouca mudança | ***Replatform*** |

> [!EXEMPLO]
> O banco tem 300 sistemas. Antes de mover tudo, descobre que 40 não são usados (*retire*) e que o *mainframe* fica por enquanto (*retain*).

## 4. As fases da migração

**O que é:** o caminho comum nos provedores.

1. **Avaliar:** inventário, dependências, custos e riscos.
2. **Mobilizar:** preparar contas, rede, segurança e um **piloto**.
3. **Migrar e modernizar:** mover em **ondas**, das simples para as críticas.

A base segura, com contas, rede, acesso e registro de auditoria já definidos, chama-se ***landing zone***.

> [!DECORE]
> Primeiro as aplicações **simples e pouco críticas**. O sistema central do banco **não** é o piloto.

## 5. Dados e virada

**O que é:** a parte mais delicada: não perder dados nem parar o serviço.

| Forma | Como é | Parada |
|---|---|---|
| **Tudo de uma vez** | Para, copia e liga na nuvem | **Maior** |
| **Com replicação contínua** | Copia, mantém sincronizado e vira | **Mínima** |

- **CDC** (*Change Data Capture*): captura as **mudanças** do banco e as replica.
- **Envio físico:** muitos terabytes podem ir mais rápido em um **equipamento** do que pela rede.
- ***Strangler fig*:** substitui o legado **aos poucos**, função por função.

> [!ATENCAO]
> Todo plano precisa de **teste** e de **caminho de volta**. A virada (*cutover*) só acontece com os dados conferidos.

# Questões

### FCC 2025 | Prefeitura de São Paulo, Analista de Planejamento e Desenvolvimento Organizacional, TIC, questão 80

Uma prefeitura decidiu migrar parte de seus dados armazenados em um ambiente *on-premises* para a nuvem utilizando o Azure. O objetivo é manter uma sincronização contínua entre os dados armazenados localmente e os dados migrados para a nuvem, garantindo baixa latência e alta disponibilidade. Para melhor atender à necessidade de migração e sincronização contínua dos dados descrita, deve-se

(A) realizar a migração utilizando *shell scripts* customizados para transferir os dados periodicamente via MSFTP.
(B) implementar um *middleware* genérico, como CircleCI, sem utilizar serviços nativos do Azure para evitar impacto na *performance*.
(C) configurar o Azure Data Factory para realizar a migração e sincronização contínua entre o ambiente *on-premises* e o Azure.
(D) adotar a ferramenta Apache NiFi para gerenciar exclusivamente a transferência de dados, sem integração com o Azure.
(E) configurar o Apache Talend como ferramenta principal de migração, sem utilizar suporte nativo do Azure para evitar conflitos.
Gabarito: C
Comentário: o serviço **nativo** de integração de dados do Azure. As demais usam *script* manual ou recusam a integração. CircleCI (B) é ferramenta de CI/CD.

### Inédita

Uma empresa precisa desocupar o *datacenter* em 60 dias e decide mover suas máquinas virtuais para instâncias equivalentes na nuvem, **sem alterar** as aplicações. A estratégia é

(A) *refactor*.
(B) *rehost*.
(C) *repurchase*.
(D) *retain*.
(E) *retire*.
Gabarito: B
Comentário: é o *lift and shift*: rápido e sem mudanças. O preço é aproveitar pouco os recursos da nuvem.

### Inédita

Na migração de um sistema, a equipe manteve a arquitetura da aplicação, mas substituiu o MySQL instalado em uma máquina virtual por um serviço gerenciado de MySQL. Trata-se de

(A) *rehost*.
(B) *refactor*.
(C) *retire*.
(D) *replatform*.
(E) *repurchase*.
Gabarito: D
Comentário: pequeno ajuste de plataforma, sem redesenho. Seria *refactor* se a arquitetura mudasse.

### Inédita

O sistema próprio de recursos humanos foi abandonado, e a organização passou a assinar uma solução SaaS de mercado. Nos 7 Rs, essa decisão corresponde a

(A) *repurchase*.
(B) *relocate*.
(C) *rehost*.
(D) *replatform*.
(E) *retain*.
Gabarito: A
Comentário: trocar de produto é *repurchase*, o *drop and shop*. Não é *retire*, pois a função continua existindo em outro produto.

### Inédita

A estratégia que está presente nos 7 Rs, mas **não** nos 6 Rs, é

(A) *retire*, que desliga aplicações sem uso.
(B) *refactor*, que redesenha a aplicação.
(C) *retain*, que mantém a aplicação no local atual.
(D) *rehost*, que move servidores sem alterações.
(E) *relocate*, que move o ambiente virtualizado em bloco, na mesma plataforma.
Gabarito: E
Comentário: o *Relocate* foi acrescentado depois. As descrições das outras estão corretas, mas elas já faziam parte dos 6 Rs.

### Inédita

Um banco vai migrar um sistema crítico que só pode ficar minutos fora do ar. A abordagem mais adequada para os dados é

(A) copiar tudo durante a virada, com o sistema parado por dois dias.
(B) digitar novamente os registros no novo ambiente.
(C) manter replicação contínua até a virada, com conferência dos dados e plano de retorno.
(D) migrar sem teste, para ganhar tempo.
(E) descartar o histórico de transações.
Gabarito: C
Comentário: com os dados já sincronizados, a virada só muda o destino das conexões. O plano de retorno cobre o imprevisto.
