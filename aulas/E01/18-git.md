---
topico: d0b69526d31321b2
menu: Git
titulo: Git
---
## O que focar

1. **`fetch` × `pull`, `merge` × `rebase`, `reset` × `revert`.**
2. **Os três estados:** modificado, preparado e confirmado.
3. **Sintaxe de `clone`**, que já caiu na FCC.

## 1. Como o Git funciona

**O que é:** controle de versão **distribuído**: cada pessoa tem o repositório completo, com todo o histórico, na própria máquina.

| Área | O que guarda | Comando que leva para lá |
|---|---|---|
| **Diretório de trabalho** | Seus arquivos | – |
| **Staging** (índice) | O que vai entrar no próximo commit | `git add` |
| **Repositório local** | Commits feitos | `git commit` |
| **Repositório remoto** | O que foi compartilhado | `git push` |

> [!PEGADINHA]
> **Git não é GitHub.** Git é a ferramenta; GitHub e GitLab são serviços que hospedam repositórios. E SVN é **centralizado**, ao contrário do Git.

## 2. Comandos do dia a dia

**O que é:** o básico para ler qualquer questão.

| Comando | Faz |
|---|---|
| `git init` | Cria um repositório novo |
| `git clone <url>` | Copia um repositório remoto |
| `git status` | Mostra o que mudou |
| `git log` | Mostra o histórico |
| `git diff` | Mostra as diferenças |
| `git branch x` | **Cria** a branch, mas não muda para ela |
| `git switch -c x` ou `git checkout -b x` | Cria **e** muda |
| `git tag v1.0` | Marca um commit, em geral uma versão |
| `git stash` | Guarda mudanças sem fazer commit |

> [!DECORE]
> `pull` = `fetch` + `merge`. O `fetch` só baixa; não mexe nos seus arquivos.

## 3. Merge e rebase

**O que é:** duas formas de trazer o trabalho de uma branch para outra.

| | `merge` | `rebase` |
|---|---|---|
| Histórico | Preserva como aconteceu | Fica **linear**, porém **reescrito** |
| Commit extra | Pode criar um commit de merge | Não cria |
| Branch compartilhada | Seguro | **Evite** |

Quando duas pessoas mudam a **mesma linha**, há **conflito**: edite o arquivo, escolha o conteúdo, rode `git add` e conclua com o commit (ou `git rebase --continue`).

```text
<<<<<<< HEAD
taxa = 10
=======
taxa = 12
>>>>>>> feature/taxa
```

> [!EXEMPLO]
> Atualizar sua branch particular com a `develop` antes de abrir o *pull request*: bom uso de `rebase`.

## 4. Desfazendo

**O que é:** voltar atrás, de formas com riscos bem diferentes.

| Comando | Efeito |
|---|---|
| `git revert <hash>` | **Novo** commit que desfaz outro. Histórico intacto |
| `git reset --soft` | Volta o commit e mantém as mudanças no *staging* |
| `git reset --mixed` | Volta e tira do *staging* (é o padrão) |
| `git reset --hard` | Volta e **apaga** as mudanças |

> [!PEGADINHA]
> Já foi para a branch de todos? Use `revert`. O `reset` reescreve o histórico que os outros já têm.

# Questões

### FCC 2023 | TRT 15ª Região, Analista Judiciário, Tecnologia da Informação, questão 29

Considere os dados abaixo.

Personal Access Token (PAT) = `TOKEN`
Repositório = `developer.git`
Usuário: `trt15`

Como administrador no *prompt* de um computador com o Windows, com o Git devidamente instalado e em condições ideais, para criar uma cópia local do repositório na máquina, permitindo a colaboração no projeto, um Analista deve usar o comando

(A) `git get https://TOKEN@github.com/trt15/developer.git`
(B) `git clone https://github.com/trt15@TOKEN/developer.git`
(C) `git clone https://github.com/user:trt15@pass:TOKEN/developer.git`
(D) `git clone https://TOKEN@github.com/trt15/developer.git`
(E) `git connect https://github.com/trt15@TOKEN/developer.git`
Gabarito: D
Comentário: Cópia local é `clone`, o que elimina A e E. Na URL, a credencial vem **antes** do `@` e do endereço: `https://token@github.com/usuario/repositorio.git`. Encurtamos o token do enunciado para `TOKEN`; na vida real, evite colocá-lo na URL.

### FCC 2019 | TJ-MA, Analista Judiciário, Analista de Sistemas – Desenvolvimento, questão 52

No SVN, o comando `svn update` traz mudanças do repositório para a cópia de trabalho. O comando equivalente no GIT é:

(A) `git commit -d`
(B) `git diff`
(C) `git clone -a`
(D) `git pull`
(E) `git updatebranch`
Gabarito conferido: D
Comentário: O `pull` baixa as mudanças **e** atualiza seus arquivos. O `fetch`, se estivesse entre as opções, não serviria, porque não altera a cópia de trabalho.

### Inédita

Um commit com erro já foi enviado à branch `main`, usada por toda a equipe. Para desfazê-lo **sem reescrever o histórico**, deve-se usar

(A) `git reset --hard HEAD~1` seguido de `git push --force`.
(B) `git revert` com o hash do commit.
(C) `git stash` e `git push`.
(D) `git rebase -i` removendo o commit.
(E) `git branch -d main`.
Gabarito: B
Comentário: O `revert` cria um novo commit que anula o anterior. As letras A e D reescrevem um histórico que já é compartilhado.

### Inédita

Após editar um arquivo já versionado, a sequência que registra a alteração no repositório local e depois a compartilha no remoto é

(A) `git push`, `git add`, `git commit`.
(B) `git commit`, `git add`, `git push`.
(C) `git add`, `git push`, `git commit`.
(D) `git fetch`, `git commit`, `git add`.
(E) `git add`, `git commit`, `git push`.
Gabarito: E
Comentário: Siga as áreas: trabalho → *staging* (`add`) → repositório local (`commit`) → remoto (`push`).
