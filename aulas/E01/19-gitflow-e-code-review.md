---
topico: bb048eaa6d799c58
menu: GitFlow e code review
titulo: GitFlow, pull requests e code review
---
## O que focar

1. **De onde cada branch sai e para onde volta.**
2. **Permanentes × temporárias.**
3. **Para que serve o *pull request*.**

## 1. GitFlow

**O que é:** um modelo de organização de branches. Duas são **permanentes** e três são **temporárias**.

| Branch | Vida | Sai de | Volta para |
|---|---|---|---|
| `main` (ou `master`) | Permanente | – | – |
| `develop` | Permanente | `main` | – |
| `feature/*` | Temporária | `develop` | `develop` |
| `release/*` | Temporária | `develop` | `main` **e** `develop` |
| `hotfix/*` | Temporária | **`main`** | `main` **e** `develop` |

> [!DECORE]
> `release` e `hotfix` voltam para as **duas**. Se o `hotfix` não voltar para a `develop`, o erro reaparece na próxima versão.

> [!PEGADINHA]
> Não existe branch "deploy" no GitFlow. A banca gosta de inventar nomes.

## 2. Qual branch usar

**O que é:** traduzir a situação em um tipo de branch.

| Situação | Branch |
|---|---|
| Nova tela de empréstimo | `feature/emprestimo` |
| Preparar e estabilizar a versão 2.0 | `release/2.0` |
| Pix fora do ar em produção | `hotfix/pix` |

> [!EXEMPLO]
> Na `release`, só entram correções e ajustes de versão. Funcionalidade nova espera a próxima.

## 3. Pull request e code review

**O que é:** o *pull request* (no GitLab, *merge request*) é o pedido para juntar uma branch a outra. Antes disso, alguém da equipe **revisa** o código.

**Para que serve a revisão**
- Achar defeitos e falhas de segurança cedo.
- Manter o padrão do projeto.
- Espalhar conhecimento pela equipe.

**Boas práticas:** mudanças **pequenas**, descrição clara, comentários sobre o **código**, e não sobre a pessoa, e testes automáticos rodando antes da aprovação.

> [!PEGADINHA]
> *Pull request* **não é um comando do Git**: é um recurso das plataformas, como GitHub e GitLab. `git pull` é outra coisa.

## 4. GitFlow × trunk-based

**O que é:** o modelo concorrente mais citado.

| | GitFlow | Trunk-based |
|---|---|---|
| Branches longas | Sim | Não: integra na principal todo dia |
| Combina com | Versões planejadas | Entrega contínua |

> [!DECORE]
> No *trunk-based*, o que não está pronto fica escondido por ***feature flags***.

# Questões

### FCC 2023 | TRT 15ª Região, Analista Judiciário, Tecnologia da Informação, questão 49

O Gitflow trabalha com dois *branches* principais: *Develop* e *Master*, que são permanentes, e

(A) dois *branches* opcionais, *Catalog* e *Basic*, que são contínuos durante todo o fluxo CI/CD.
(B) três *branches* de suporte, *Feature*, *Release* e *Hotfix*, que são temporários e duram até realizar o *merge* com os *branches* principais.
(C) dois *branches* operacionais, *Deploy* e *Release*, que são temporários e duram até realizar o *merge* com os *branches* principais.
(D) quatro *branches* hotfix, *Feature*, *Release*, *Hotfix* e *Deploy*, que são contínuos durante todo o fluxo CI/CD.
(E) três *branches* de desenvolvimento, *Feature*, *Release* e *Deploy*, que são temporários e duram até realizar o *merge* com os *branches* principais.
Gabarito: B
Comentário: São três de suporte, todas temporárias. A letra E quase engana, mas troca *Hotfix* por *Deploy*.

### FCC 2025 | TRT 15ª Região, Analista Judiciário, Tecnologia da Informação, questão 36

A equipe de desenvolvimento de um Tribunal adota o modelo *GitFlow* para gerenciar o versionamento de código em um repositório *GitLab*. Durante o desenvolvimento de uma nova funcionalidade, a equipe percebeu que algumas mudanças feitas no *branch feature* impactam diretamente no *branch develop* e precisam ser incorporadas imediatamente para integração contínua (CI). Contudo, um dos desenvolvedores cometeu um erro ao realizar um *merge*, levando à sobrescrita de código existente no *develop*. O procedimento que a equipe deve adotar para resolver o problema de sobrescrita e prevenir a repetição desse erro no futuro é

(A) realizar um `git reset --hard` no *branch develop* para voltar ao último *commit* correto e forçar os desenvolvedores a refazerem o *merge*.
(B) configurar políticas de revisão opcionais (*Operation Request Approvals*) no *Github* para que todas as operações sejam aprovadas por, no mínimo, um revisor.
(C) fazer um *rollback* do *branch develop* usando `git stepback`, garantindo que apenas os *commits* problemáticos sejam desfeitos sem afetar o histórico.
(D) configurar um *Webhook* no *GitLab* para rejeitar automaticamente *merges* que causam conflitos ou sobrescritas de código no *develop*.
(E) utilizar a estratégia *rebase* no *branch feature* para reorganizar os *commits* e alinhar o histórico com o *branch develop* antes de realizar um novo *merge*.
Gabarito: E
Comentário: O `rebase` é feito na **feature**, que é particular, e alinha o trabalho antes do novo *merge*. Elimine as outras: `reset --hard` em branch compartilhada (A), revisão "opcional" e no GitHub, quando o repositório é GitLab (B), e `git stepback`, que não existe (C).

### Inédita

Uma falha crítica foi encontrada em produção, enquanto a `develop` já contém funcionalidades inacabadas. Segundo o GitFlow, a correção deve ser feita em uma branch

(A) `feature`, criada da `develop` e integrada à `main`.
(B) `release`, criada da `develop` e integrada apenas à `main`.
(C) `hotfix`, criada da `develop` e integrada à `develop`.
(D) `hotfix`, criada da `main` e integrada à `main` e à `develop`.
(E) `main`, com a alteração feita diretamente nela.
Gabarito: D
Comentário: Sair da `main` evita levar código inacabado para produção. Voltar para a `develop` evita que a falha retorne.

### Inédita

É uma boa prática de *code review* em *pull requests*

(A) submeter mudanças pequenas e com descrição clara do objetivo.
(B) reunir várias funcionalidades em um único pedido, para poupar revisões.
(C) permitir que o próprio autor aprove sua alteração.
(D) revisar somente depois da implantação em produção.
(E) avaliar a pessoa que escreveu, em vez do código.
Gabarito: A
Comentário: Pedidos pequenos são revisados com mais atenção e rapidez. Aprovar o próprio código anula a revisão.
