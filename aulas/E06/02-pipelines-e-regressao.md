---
topico: 983d0df34585f9af
menu: Pipelines e regressão
titulo: Pipelines de build, teste e deploy
---
## O que focar

1. **A ordem das etapas** e por que o rápido vem primeiro.
2. **Um único artefato** para todos os ambientes.
3. **Regressão automatizada** e a pirâmide de testes.

## 1. O pipeline

**O que é:** a **esteira automática** que leva o código do *commit* até a produção.

```text
1. Build          compila e gera a imagem
2. Testes rápidos unitários
3. Análise        qualidade e segurança (SAST, SCA)
4. Artefato       guarda a imagem no registro
5. Homologação    integração, regressão, DAST
6. Produção       deploy e verificação
```

> [!DECORE]
> ***Fail fast***: o teste **rápido e barato** vem primeiro. Falhou, a esteira **para**.

> [!EXEMPLO]
> Os testes unitários levam 2 minutos, e os de tela, 40. Se um cálculo está errado, é melhor saber em 2.

## 2. Pipeline como código

**O que é:** a esteira descrita em um **arquivo versionado** no repositório.

- Tem **histórico** e pode ser revisada.
- Pode ser **reproduzida** em outro projeto.
- Muda **junto** com a aplicação.

| Termo | Significa |
|---|---|
| ***Job*** | Uma tarefa |
| ***Stage*** | Grupo de tarefas de uma etapa |
| ***Runner* / agente** | Quem executa |
| **Artefato** | Arquivo produzido: `.jar`, imagem |
| ***Cache*** | Dependências guardadas, para acelerar |
| **Gatilho** (*trigger*) | O que inicia: *commit*, horário, outro *pipeline* |

> [!PEGADINHA]
> **Artefato** é **resultado** e segue para as próximas etapas. ***Cache*** só acelera: se sumir, tudo continua funcionando.

## 3. Construir uma vez

**O que é:** gerar **um só** artefato e promovê-lo de ambiente em ambiente.

| Certo | Errado |
|---|---|
| **A mesma** imagem em homologação e produção | Compilar de novo para cada ambiente |
| Configuração vem de **fora** | Senha dentro da imagem |
| Versão **identificada** (`2.4.1`) | Usar sempre `latest` |

> [!DECORE]
> ***Build once, deploy many.*** O que foi testado é **exatamente** o que vai ao ar.

## 4. Regressão automatizada

**O que é:** repetir os testes existentes a cada mudança, para saber se algo que funcionava **quebrou**.

```text
      /  E2E  \        poucos, lentos, caros
     / Integra \
    /  Unidade  \      muitos, rápidos, baratos
```

| Prática | Por quê |
|---|---|
| **Base larga** de testes unitários | Rápidos e fáceis de manter |
| Corrigiu um defeito? **Crie um teste** | Para ele não voltar |
| Rodar em **paralelo** | Reduz o tempo |
| Separar os testes **instáveis** (*flaky*) | Passam e falham sem mudança, e a equipe deixa de confiar |

> [!PEGADINHA]
> Pirâmide **invertida**, com muitos testes de tela e poucos unitários, deixa o *pipeline* lento e frágil.

## 5. Portões e volta atrás

**O que é:** os pontos que **impedem** uma versão ruim de seguir.

- ***Quality gate*:** condição para passar, como cobertura de 80% e nenhum erro crítico. Exemplo: SonarQube.
- **Aprovação manual:** usada em mudanças sensíveis.
- ***Smoke test*:** teste rápido logo após o *deploy*.
- ***Rollback*:** voltar à versão anterior, que continua guardada.

> [!PEGADINHA]
> *Rollback* do **programa** é simples. Do **banco de dados**, não. Por isso, mudanças no banco devem ser **compatíveis** com a versão antiga e a nova.

## 6. GitLab: pipelines ligados

**O que é:** um *pipeline* pode disparar outro com a palavra **`trigger`**.

| Tipo | Como se escreve | Onde roda |
|---|---|---|
| ***Parent-child*** | `trigger: include:` | No **mesmo** projeto |
| ***Multi-project*** | `trigger: project:` | Em **outro** projeto |

> [!DECORE]
> Tem **`include`** logo abaixo do `trigger`? É **filho**, no mesmo projeto. Vários arquivos no `include` formam **um só** *pipeline* filho.

# Questões

### FCC 2025 | Prefeitura de São Paulo, Analista de Planejamento e Desenvolvimento Organizacional, TIC, questão 79

A equipe de TI de uma prefeitura está desenvolvendo um sistema de gestão urbana utilizando microsserviços e deseja implementar *pipelines* CI/CD para automatizar o processo de integração e entrega contínua. Para garantir uma *pipeline* funcional que minimize erros e facilite a implantação, deve-se

(A) configurar Kubernetes diretamente como a ferramenta principal de integração contínua.
(B) implantar manualmente os *builds* de cada microsserviço para garantir controle absoluto sobre o processo.
(C) utilizar Docker para criar contêineres padronizados, integrando o *pipeline* com Jenkins para orquestrar os *builds* e os *deploys*.
(D) configurar apenas o controle de versão, deixando os *pipelines* CI/CD para uma etapa futura após o lançamento.
(E) utilizar apenas *shell scripts* para automatizar todas as etapas, sem ferramentas dedicadas de CI/CD.
Gabarito: C
Comentário: Docker padroniza o pacote e Jenkins conduz a esteira. Kubernetes (A) **executa** contêineres; não é ferramenta de integração contínua.

### FGV 2025 | MPU, Analista do MPU, Desenvolvimento de Sistemas, questão 72

O analista Carlos gerencia o GitLab do MPU. Carlos adicionou o *job* `microservico_A` ao *pipeline* do projeto A, inserindo no arquivo `.gitlab-ci.yml` do projeto o seguinte conteúdo:

```yaml
microservico_A:
  trigger:
    include:
      - remote: 'https://gitlab.mpu/grupoA/projetoC/-/raw/main/.gitlab-ci.yml'
      - project: 'grupoA/projetoB'
        ref: 'main'
        file: 'microservico_b.yml'
```

Considere que os arquivos referenciados são válidos e acessíveis. Com essa configuração, ao ser executado, o *job* `microservico_A` irá disparar, ao todo:

(A) um novo *pipeline* do tipo *parent-child*;
(B) um novo *pipeline* do tipo *multi-project*;
(C) dois novos *pipelines* do tipo *parent-child*;
(D) dois novos *pipelines* do tipo *multi-project*;
(E) dois novos *pipelines* dos tipos *parent-child* e *multi-project*, respectivamente.
Gabarito: A
Comentário: `trigger: include` cria um *pipeline* **filho**, e os dois arquivos são **juntados** nele. O `project` aqui só diz de onde vem o arquivo; para *multi-project*, ele ficaria direto em `trigger`.

### Inédita

Uma equipe compila a aplicação uma vez para homologação e outra para produção. Uma falha apareceu apenas em produção, porque uma biblioteca mudou entre as duas compilações. Para evitar o problema, deve-se

(A) testar somente em produção.
(B) compilar na máquina de cada desenvolvedor.
(C) aumentar o tempo limite do *pipeline*.
(D) eliminar o ambiente de homologação.
(E) gerar um único artefato versionado e promovê-lo entre os ambientes.
Gabarito: E
Comentário: *build once, deploy many*. Assim, o que foi testado é o mesmo que vai ao ar.

### Inédita

Após cada alteração, o *pipeline* executa novamente todos os testes das funcionalidades já existentes, para verificar se continuam corretas. Esses testes são de

(A) carga.
(B) aceitação beta.
(C) usabilidade.
(D) regressão.
(E) invasão.
Gabarito: D
Comentário: confirmar que a mudança não quebrou o que já funcionava é regressão. Como se repete sempre, deve ser automatizada.

### Inédita

Um *pipeline* demora 3 horas porque tem 900 testes de ponta a ponta pela interface e apenas 40 testes unitários. A melhoria mais adequada é

(A) remover todos os testes automatizados.
(B) levar a maior parte das verificações para testes unitários e de integração, mantendo poucos de ponta a ponta.
(C) executar os testes uma vez por mês.
(D) aumentar ainda mais os testes de interface.
(E) publicar sem esperar o resultado dos testes.
Gabarito: B
Comentário: a pirâmide está invertida. Testes unitários verificam as mesmas regras em segundos.
