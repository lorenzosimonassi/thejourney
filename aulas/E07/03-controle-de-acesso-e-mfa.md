---
topico: 8395b2baf312c33d
menu: AAA, RBAC e MFA
titulo: Controle de acesso, AAA, RBAC e MFA
---
## O que focar

1. **Autenticação × autorização × auditoria.**
2. **RBAC × ABAC × DAC × MAC.**
3. **MFA de verdade:** fatores de **categorias diferentes**.

## 1. Os princípios da segurança

**O que é:** as propriedades que toda proteção busca.

| Princípio | Garante que |
|---|---|
| **Confidencialidade** | Só quem pode **vê** |
| **Integridade** | Ninguém **alterou** sem permissão |
| **Disponibilidade** | Está **acessível** quando necessário |
| **Autenticidade** | A **origem** é verdadeira |
| **Não repúdio** (irretratabilidade) | O autor **não pode negar** |

> [!DECORE]
> **CID**: confidencialidade, integridade, disponibilidade.

## 2. AAA

**O que é:** as três perguntas do controle de acesso, nesta ordem.

| Etapa | Pergunta | Exemplo |
|---|---|---|
| **Autenticação** | **Quem** é você? | Senha e biometria |
| **Autorização** | **O que** pode fazer? | Aprovar até R$ 50 mil |
| **Auditoria** (*accounting*) | **O que fez?** | Registro com data e hora |

> [!PEGADINHA]
> "Entrei, mas não consigo abrir o relatório": a autenticação deu **certo**, e a **autorização** negou.

| Protocolo | Marca |
|---|---|
| **RADIUS** | Usa **UDP**; protege só a **senha**; comum em Wi-Fi e VPN |
| **TACACS+** | Usa **TCP**; protege **todo** o conteúdo; separa os três "A" |

## 3. Modelos de controle de acesso

**O que é:** **quem decide** a permissão e **com base em quê**.

| Modelo | Base da decisão | Palavra-chave |
|---|---|---|
| **DAC** (discricionário) | O **dono** do recurso | "O dono compartilha" |
| **MAC** (obrigatório) | **Rótulos** e níveis, definidos pelo sistema | "Secreto", militar |
| **RBAC** | A **função** (papel) da pessoa | "Cargo", "perfil" |
| **ABAC** | **Atributos**: horário, local, aparelho | "Contexto" |

> [!EXEMPLO]
> RBAC: "todo **caixa** pode consultar saldo". ABAC: "o caixa consulta saldo **no horário do expediente e na agência dele**".

> [!DECORE]
> **R**BAC = ***R**ole*, papel. **A**BAC = **a**tributo.

## 4. Boas práticas

**O que é:** três princípios que aparecem em toda prova.

- **Menor privilégio:** só o acesso **necessário** para o trabalho.
- **Segregação de funções:** quem **cadastra** o pagamento não é quem **aprova**.
- **Revisão periódica:** mudou de setor, perde o acesso antigo.

**PAM** é a gestão de contas **privilegiadas**, como as de administrador: cofre de senhas, acesso temporário e sessão gravada.

## 5. MFA

**O que é:** exigir fatores de **categorias diferentes**.

| Categoria | Exemplos |
|---|---|
| **Algo que sei** | Senha, PIN |
| **Algo que tenho** | Celular, *token*, chave de segurança |
| **Algo que sou** | Digital, rosto |

> [!PEGADINHA]
> **Senha + PIN não é MFA**: os dois são "algo que sei".

| Método | Resistência |
|---|---|
| **SMS** | Fraca: troca de *chip* e interceptação |
| Código no aplicativo (**TOTP**) | Média: pode ser pedido em um site falso |
| **FIDO2 e *passkeys*** | **Alta**: não funciona em site falso |

> [!ATENCAO]
> **Fadiga de MFA:** o atacante dispara dezenas de avisos até alguém tocar em "aprovar". Pedir que o usuário digite um número mostrado na tela reduz o problema.

# Questões

### FCC 2025 | TRT 15ª Região, Analista Judiciário, Tecnologia da Informação, questão 33

Um Tribunal implementou um sistema de controle de acesso lógico para seus funcionários, utilizando um modelo de autenticação e autorização baseado em papéis (RBAC). O sistema exige que os funcionários realizem a autenticação forte antes de acessar dados críticos. Durante uma auditoria interna, foi observado que alguns usuários com funções administrativas estavam acessando recursos sem que a autenticação forte fosse exigida, o que representava um risco. O procedimento que deve ser implementado primeiramente para corrigir a falha e assegurar que a autenticação forte seja exigida para todos os usuários ao acessar recursos críticos é

(A) implementar um *log* de auditoria mais robusto para monitorar os acessos realizados pelos administradores a todos os sistemas.
(B) redefinir todas as senhas dos usuários administrativos como medida corretiva temporária.
(C) configurar regras de autorização para que os administradores também estejam sujeitos ao controle de autenticação forte, sem exceções.
(D) configurar uma política de tempo limite (*timeout*) para encerrar as sessões de usuários administrativos inativos.
(E) adotar uma solução de *Single Sign-On* (SSO) para centralizar as autenticações dos usuários.
Gabarito: C
Comentário: a falha é uma **exceção** para administradores; corrige-se acabando com ela. Contas privilegiadas são as que **mais** precisam de MFA.

### FGV 2026 | MPE-ES, Agente Especializado, Analista de Segurança da Informação, questão 37

A Gestão de Identidades e Acesso (IAM – Identity and Access Management) é considerada um dos pilares da segurança da informação e da governança de TI. Com base nesse contexto, analise as afirmativas a seguir.

I. Modelos de controle de acesso baseados em papéis (RBAC) e em atributos (ABAC) são utilizados em IAM para definir e restringir permissões de acesso a sistemas e dados organizacionais.
II. A autenticação multifatorial (MFA) pode ser dispensada para contas administrativas em ambientes críticos, uma vez que o uso de múltiplos fatores pode comprometer a agilidade da resposta a incidentes de infraestrutura.
III. Os princípios de menor privilégio e de segregação de funções são considerados boas práticas de segurança da informação, contribuindo para a redução de riscos de acesso indevido ou abuso de privilégios.

Está correto o que se afirma em

(A) II, apenas.
(B) I e II, apenas.
(C) I e III, apenas.
(D) II e III, apenas.
(E) I, II e III.
Gabarito: C
Comentário: a II está errada: conta administrativa é a **última** que poderia dispensar MFA.

### FGV 2026 | MPE-ES, Agente Especializado, Analista de Segurança da Informação, questão 39

Em relação à utilização dos Métodos de Autenticação Multifatorial (MFA) em ambientes corporativos e às boas práticas de segurança da informação, assinale a afirmativa correta.

(A) O uso de chaves físicas baseadas no padrão FIDO2 apresenta nível de segurança intermediário, sendo recomendado apenas para ambientes de baixo risco.
(B) A implementação de MFA em todos os sistemas corporativos dispensa a necessidade de auditoria de acessos e monitoramento de eventos de autenticação.
(C) A autenticação multifatorial exige a combinação de fatores pertencentes a categorias distintas, como “algo que o usuário sabe”, “algo que ele possui” ou “algo que ele é”.
(D) O uso de mecanismos biométricos garante proteção absoluta contra falsificação de identidade, uma vez que se baseia em fatores de inerência exclusivos de cada indivíduo.
(E) O envio de códigos de autenticação por SMS é considerado um método altamente seguro de MFA, por ser imune a ataques de interceptação de rede e engenharia social.
Gabarito: C
Comentário: categorias distintas. Cuidado com os exageros: "proteção absoluta" (D) e "imune" (E). FIDO2 (A) é o método **mais forte**.

### FGV 2026 | TJ-RJ, Analista Judiciário, Analista de Segurança da Informação, questão 57

A empresa Data_Trust_Cloud, especializada em serviços de armazenamento em nuvem, identificou que, em virtude de algum erro na atribuição de permissões, alguns colaboradores estavam acessando dados confidenciais fora do escopo de suas funções. Uma auditoria foi contratada para avaliar o problema e trouxe como possibilidade algumas formas de controle de acesso. O CTO decidiu, então, pelo RBAC (controle baseado em função), uma vez que esse tipo de acesso permite:

(A) conceder acesso total a todos os usuários autenticados;
(B) registrar acessos apenas em sistemas críticos;
(C) autorizar a escolha de suas permissões por parte dos próprios usuários conforme a necessidade;
(D) utilizar autenticação multifator apenas para administradores;
(E) definir permissões com base nas atividades desempenhadas.
Gabarito: E
Comentário: no RBAC, a permissão vem da **função**. O colaborador que muda de atividade muda de acesso.

### FGV 2021 | Banestes, Analista em TI, Segurança da Informação, questão 52

Para acessar a intranet corporativa, um colaborador informa seu CPF, senha pessoal e um código enviado para o seu celular cadastrado. O mecanismo de reforço implementado nessa intranet para confirmar a identidade do usuário contra acessos indevidos é a autenticação:

(A) biométrica;
(B) Kerberos;
(C) Oauth2;
(D) 2FA;
(E) Openid.
Gabarito: D
Comentário: senha (sei) e código no celular (tenho): **dois fatores**. O CPF só identifica, não é fator.

### FGV 2022 | TJDFT, Analista Judiciário, Suporte em Tecnologia da Informação, questão 33

Lucas é um trader profissional que trabalha em uma corretora de valores. Ele efetua muitas operações durante o período em que a bolsa negocia seus ativos. Após fazer uma revisão em suas operações do dia, não validou, como sendo efetuadas por ele, algumas das operações que obtiveram prejuízo. Lucas, então, entrou em contato com a corretora e esta demonstrou, a partir de registros de auditoria e garantia de identidade, que as operações em questão realmente foram executadas por ele. Para que a corretora prove que foi Lucas quem realmente executou as operações, ela deve fazer uso do conceito de segurança chamado:

(A) confidencialidade;
(B) autenticidade;
(C) integridade;
(D) disponibilidade;
(E) irretratabilidade.
Gabarito: E
Comentário: impedir que o autor negue o ato é **irretratabilidade**, ou não repúdio. A autenticidade (B) prova a origem, mas o enunciado trata da **negação**.

### Inédita

Um banco determina que o analista só acesse dados de clientes em dias úteis, dentro da rede corporativa e em equipamento homologado. O modelo que melhor expressa essas condições é o

(A) ABAC.
(B) DAC.
(C) MAC.
(D) SSO.
(E) PKI.
Gabarito: A
Comentário: dia, rede e equipamento são **atributos** do contexto. O RBAC olharia apenas a função.

### Inédita

Constitui autenticação multifator a combinação de

(A) senha e PIN.
(B) senha e chave de segurança física.
(C) impressão digital e reconhecimento facial.
(D) CPF e nome completo.
(E) duas senhas diferentes.
Gabarito: B
Comentário: algo que sei e algo que tenho. Em A, C e E, os dois elementos são da **mesma** categoria.
