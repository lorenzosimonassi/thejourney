---
topico: 164b3707a9a9cdd9
menu: Gestão de configuração
titulo: Gestão da configuração de software
---
## O que focar

1. **Item de configuração e *baseline*.**
2. **As quatro atividades:** identificação, controle, situação e auditoria.
3. **Auditoria funcional × física.**

## 1. O que é

**O que é:** a disciplina que mantém a **integridade** do que é produzido: saber **o que** existe, em **que versão**, **quem** mudou e **por quê**.

Sem ela, aparecem problemas conhecidos:
- Ninguém sabe qual versão está em produção.
- Um defeito já corrigido **volta**.
- O código existe, mas não é possível gerar de novo a versão do cliente.

> [!DECORE]
> Viu "**estabelecer e manter a integridade dos produtos de trabalho**"? É Gerência de Configuração. A frase está no MPS.BR e é parecida nas normas.

> [!PEGADINHA]
> Não é só código. **Documentos, requisitos, scripts de banco, testes e configurações** também entram.

## 2. Item de configuração e baseline

**O que é:** os dois conceitos centrais do assunto.

| Conceito | O que é |
|---|---|
| **Item de configuração** (IC) | Qualquer elemento **colocado sob controle**, com identificação única |
| ***Baseline*** (linha de base) | Conjunto de itens **aprovado formalmente** em um momento, que serve de **referência** |
| **Versão** | Um estado de um item ao longo do tempo |
| ***Release*** | Versão **entregue** a alguém |

> [!DECORE]
> *Baseline* = **foto aprovada**. Depois dela, só se altera com **controle formal de mudanças**.

> [!EXEMPLO]
> O cliente aprovou a especificação na versão 1.0: virou *baseline* de requisitos. Para acrescentar um campo, é preciso abrir um pedido de mudança.

> [!PEGADINHA]
> *Baseline* **pode** mudar. O que não pode é mudar **sem controle**.

## 3. As quatro atividades

**O que é:** o trabalho da gestão de configuração, dividido em partes.

| Atividade | Pergunta |
|---|---|
| **Identificação** | **O que** vamos controlar, e com que nome? |
| **Controle** | **Esta mudança** pode ser feita? |
| **Registro da situação** (*status accounting*) | **Como está** cada item e o que já mudou? |
| **Auditoria** | O que temos **confere** com o que foi registrado? |

Costuma vir junto o **gerenciamento de liberação e entrega**. Antes de tudo, há o **plano** de gestão de configuração.

> [!DECORE]
> **I-C-R-A:** Identificar, Controlar, Registrar, Auditar.

## 4. Controle de mudanças

**O que é:** o caminho que um pedido percorre até virar versão nova.

1. **Solicitação** registrada.
2. **Análise de impacto**: custo, prazo e risco.
3. **Decisão** do **comitê de controle de mudanças** (CCB): aprova, rejeita ou adia.
4. **Implementação** e teste.
5. **Verificação** e nova *baseline*.

> [!PEGADINHA]
> Controle de **versão** (Git) guarda o histórico dos arquivos. Controle de **mudança** decide **se** algo muda. O primeiro é ferramenta para o segundo.

## 5. Auditoria de configuração

**O que é:** a conferência independente da *baseline*.

| Auditoria | Confere se |
|---|---|
| **Funcional** | O item **faz** o que foi especificado |
| **Física** | O item **está completo** e bate com a **documentação** |

> [!DECORE]
> **F**uncional: **funciona** como pedido? **Física**: as **peças** estão todas lá?

## 6. Ferramentas e termos

**O que é:** o que se usa no dia a dia para cumprir tudo isso.

| Termo | Significa |
|---|---|
| **Repositório** | Onde ficam os itens e o histórico |
| ***Branch*** / ***merge*** | Linha paralela de trabalho / junção |
| ***Tag*** | Etiqueta que marca um ponto, como uma *release* |
| ***Build* reproduzível** | Gerar de novo a mesma versão |
| **Infraestrutura como código** | Servidores descritos em arquivos **versionados** |

> [!EXEMPLO]
> A *tag* `v2.3.0` no Git marca o código que foi para produção. Com ela, dá para voltar exatamente àquele estado.

# Questões

### Inédita

Na gestão da configuração de software, o conjunto de itens formalmente revisado e aprovado em determinado momento, que serve de referência para o desenvolvimento posterior e só pode ser alterado por procedimentos formais, é denominado

(A) *backlog*.
(B) *branch*.
(C) *release notes*.
(D) *baseline*.
(E) *build*.
Gabarito: D
Comentário: aprovado formalmente, referência e mudança controlada: os três sinais da *baseline*.

### Inédita

Durante a gestão de configuração de um projeto, um analista confirmou que todos os arquivos previstos estavam na *baseline*, nas versões corretas e de acordo com a documentação. Essa atividade é a

(A) auditoria física de configuração.
(B) auditoria funcional de configuração.
(C) identificação da configuração.
(D) análise de impacto.
(E) validação com o usuário.
Gabarito: A
Comentário: conferir se tudo está presente e bate com a documentação é auditoria **física**. Verificar se o item faz o que foi especificado seria a funcional.

### Inédita

Segundo o MR-MPS-SW:2023, o processo cujo propósito é estabelecer e manter a integridade de produtos de trabalho e disponibilizá-los a todos os envolvidos, exigido a partir do nível F, é a

(A) Gerência de Processos.
(B) Gerência de Decisões.
(C) Medição.
(D) Gerência Organizacional.
(E) Gerência de Configuração.
Gabarito: E
Comentário: "integridade de produtos de trabalho" identifica a Gerência de Configuração. A Gerência de Decisões só entra no nível C.

### Inédita

Um cliente pediu a inclusão de um campo em um módulo cuja especificação já faz parte de uma *baseline*. Segundo as boas práticas de controle de mudanças, o passo seguinte ao registro da solicitação é

(A) alterar o código e depois avisar a equipe.
(B) analisar o impacto, para apoiar a decisão de aprovar ou não.
(C) recusar o pedido, pois uma *baseline* não pode ser alterada.
(D) apagar a *baseline* e criar outra do zero.
(E) realizar a auditoria física do sistema.
Gabarito: B
Comentário: primeiro se avalia custo, prazo e risco; depois o comitê decide. A *baseline* pode mudar, desde que com controle (C).

### Inédita

São exemplos de itens de configuração de software:

(A) apenas os arquivos de código-fonte.
(B) apenas os programas executáveis entregues ao cliente.
(C) código-fonte, especificação de requisitos, *scripts* de banco de dados e casos de teste.
(D) as reuniões diárias e as horas trabalhadas pela equipe.
(E) os salários e as férias dos integrantes do projeto.
Gabarito: C
Comentário: qualquer produto de trabalho que precise de controle pode ser item de configuração. Desconfie do "apenas".
