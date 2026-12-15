---
topico: caacfa50623f004d
menu: CI/CD
titulo: Integração e entrega contínuas (CI/CD)
---
## O que focar

1. ***Delivery* × *Deployment*:** há ou não aprovação manual.
2. **O que é CI:** integrar sempre e testar automaticamente.
3. **GitLab CI:** as palavras do arquivo `.gitlab-ci.yml`.

## 1. DevOps

**O que é:** uma **cultura** que une desenvolvimento e operação para entregar rápido **e** com estabilidade.

| Pilar (CALMS) | Ideia |
|---|---|
| **C**ultura | Responsabilidade compartilhada |
| **A**utomação | Menos trabalho manual |
| ***L**ean* | Lotes pequenos, sem desperdício |
| **M**edição | Decidir com números |
| ***S**haring* | Compartilhar o que se aprende |

> [!PEGADINHA]
> DevOps **não** é ferramenta, cargo nem setor. Comprar Jenkins não torna ninguém DevOps.

## 2. CI e os dois CDs

**O que é:** três práticas em sequência. A diferença está em **até onde vai a automação**.

```text
commit -> build -> testes -> homologação -> PRODUÇÃO
|------ CI ------|
|---------- Entrega contínua ----------| (pessoa aprova)
|------------- Implantação contínua -------------|
```

| Prática | O que garante | Vai para produção |
|---|---|---|
| **Integração contínua** (CI) | Código integrado **várias vezes ao dia** e testado | Não trata disso |
| **Entrega contínua** (*Delivery*) | Versão **sempre pronta** para publicar | Com **aprovação manual** |
| **Implantação contínua** (*Deployment*) | Tudo que passa nos testes é publicado | **Automática** |

> [!DECORE]
> ***Delivery***: alguém aperta o botão. ***Deployment***: **não há** botão.

> [!EXEMPLO]
> No banco, a versão fica pronta sozinha, mas só entra no ar depois do "ok" do comitê de mudanças: **entrega** contínua.

## 3. Boas práticas de CI

**O que é:** o que faz a integração contínua funcionar de verdade.

- **Um** repositório com tudo que é preciso para construir.
- Integrar em **pedaços pequenos**, ao menos uma vez por dia.
- *Build* e testes **automáticos** a cada *commit*.
- *Build* **rápido**.
- **Quebrou? Corrigir é prioridade**, antes de código novo.

> [!PEGADINHA]
> *Branch* que fica três semanas separada **não** é integração contínua, mesmo com servidor de CI instalado.

## 4. GitLab CI na prática

**O que é:** o *pipeline* descrito em um arquivo **`.gitlab-ci.yml`**, versionado junto com o código.

```yaml
stages:
  - build
  - test
  - deploy

default:
  timeout: 30m

include:
  - local: .gitlab/ci/seguranca.yml

testar:
  stage: test
  script:
    - ./mvnw test

publicar:
  stage: deploy
  script:
    - ./publicar.sh
  when: manual
```

| Palavra | Faz |
|---|---|
| **`stages`** | Define a **ordem** das etapas |
| **`default`** | Valores **padrão** para todos os *jobs* |
| **`include`** | **Importa** outros arquivos |
| **`script`** | Comandos do *job* |
| **`when: manual`** | Espera alguém autorizar: **entrega** contínua |
| ***Runner*** | O programa que **executa** os *jobs* |

> [!DECORE]
> *Jobs* do **mesmo** *stage* rodam em **paralelo**. *Stages* rodam em **sequência**.

## 5. Ferramentas e métricas

**O que é:** os nomes que aparecem nas opções e os números que medem o resultado.

| Ferramenta | Arquivo |
|---|---|
| **Jenkins** | `Jenkinsfile` |
| **GitLab CI** | `.gitlab-ci.yml` |
| **GitHub Actions** | `.github/workflows/*.yml` |

As **métricas DORA** mais conhecidas:

| Mede | Métrica |
|---|---|
| **Velocidade** | Frequência de implantação; tempo do *commit* até a produção |
| **Estabilidade** | Taxa de falha das mudanças; tempo de recuperação |

> [!DECORE]
> Duas de **velocidade** e duas de **estabilidade**. Boas equipes melhoram as duas coisas juntas.

# Questões

### FCC 2025 | TRT 15ª Região, Analista Judiciário, Tecnologia da Informação, questão 35

Uma equipe de desenvolvimento utiliza o GitLab CI/CD para automação de *builds* e *deploys*. Para otimizar o processo de integração contínua (CI), foi configurado um *webhook* para disparar automaticamente um *pipeline* de *build* assim que um *commit* é enviado ao *branch main*. No entanto, durante uma atualização do ambiente de produção, percebeu-se que o *webhook* falhou e o *pipeline* não foi executado, causando atraso no *deploy*. Após uma análise técnica, verificou-se que o problema ocorreu devido a uma falha no *endpoint* do *webhook*, que não conseguiu validar a mensagem enviada. A solução técnica que deve ser implementada para garantir que o *webhook* não falhe novamente devido a erros de validação é

(A) configurar uma API reversa para verificar e redirecionar as mensagens do *webhook* para um *endpoint* alternativo.
(B) implementar SSL *offloading* no servidor para garantir que as mensagens *webhook* trafeguem com criptografia SSL.
(C) configurar um balanceador de carga para distribuir as requisições do *webhook* entre múltiplos *endpoints* redundantes de validação de mensagens.
(D) criar um *proxy* reverso com *logs* detalhados para monitorar a comunicação e diagnosticar falhas no *endpoint* do *webhook*.
(E) habilitar o recurso de verificação de assinatura (usando *token*) para checar a integridade das mensagens enviadas pelo *webhook*.
Gabarito: E
Comentário: o problema é de **validação** da mensagem, e só a E trata disso. As outras cuidam de rota, criptografia, carga ou diagnóstico.

### FCC 2022 | TRT 22ª Região, Analista Judiciário, Tecnologia da Informação, questão 32

Considere o recorte de um arquivo `.gitlab-ci.yml` que traz algumas opções de configuração de um *pipeline* GitLab CI/CD, nas seções que são separadas pelas *global keywords*.

```yaml
stages:
  - sync
  - prepare
  - build-images
I:
  interruptible: true
  timeout: 90m
workflow:
  # regras
variables:
  # variáveis
II:
  - local: .gitlab/ci/*.gitlab-ci.yml
  - remote: 'https://gitlab.com/gitlab-org/frontend/-/merge_request_pipelines.yml'
```

As *global keywords* I e II correspondem, correta e respectivamente, a

(A) `tags` e `directories`
(B) `dependencies` e `environment`
(C) `dependencies` e `pages`
(D) `default` e `include`
(E) `default` e `directories`
Gabarito: D
Comentário: `timeout` e `interruptible` para todos os *jobs* ficam em `default`. Importar arquivos (`local`, `remote`) é papel do `include`.

### Inédita

Em um banco, toda mudança aprovada nos testes automáticos gera uma versão pronta, implantada em homologação. A publicação em produção depende de um gerente clicar em "aprovar". A prática adotada é

(A) implantação contínua.
(B) entrega contínua.
(C) integração manual.
(D) infraestrutura como código.
(E) *rollback* automático.
Gabarito: B
Comentário: versão sempre pronta com **aprovação manual** é *Continuous Delivery*. Sem o clique, seria *Continuous Deployment*.

### Inédita

É uma prática coerente com a integração contínua:

(A) integrar mudanças pequenas ao código principal com frequência, com *build* e testes automáticos.
(B) manter *branches* separadas por meses para evitar conflitos.
(C) executar os testes apenas na véspera da entrega.
(D) deixar o *build* quebrado até o fim da semana.
(E) compilar o sistema somente na máquina do líder técnico.
Gabarito: A
Comentário: pequeno, frequente e automático. As outras adiam a descoberta dos problemas, que é o que a CI combate.

### Inédita

Das métricas DORA, as que medem a **estabilidade** das entregas são

(A) frequência de implantação e tempo do *commit* até a produção.
(B) linhas de código e número de *commits*.
(C) taxa de falha das mudanças e tempo de recuperação.
(D) custo da nuvem e horas trabalhadas.
(E) cobertura de testes e quantidade de servidores.
Gabarito: C
Comentário: a letra A traz as de **velocidade**. As demais não fazem parte das métricas DORA.
