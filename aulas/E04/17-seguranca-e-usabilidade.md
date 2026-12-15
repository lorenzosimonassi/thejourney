---
topico: d53586d2927350c3
menu: Segurança e usabilidade
titulo: Testes de segurança e de usabilidade
---
## O que focar

1. **SAST × DAST:** código parado × aplicação rodando.
2. **Análise de vulnerabilidades × pentest.**
3. **Teste de usabilidade × avaliação heurística:** com usuário × com especialista.

## 1. SAST, DAST e companhia

**O que é:** siglas para as formas de procurar falhas de segurança em uma aplicação.

| Sigla | Examina | Aplicação rodando? | Visão |
|---|---|---|---|
| **SAST** (estático) | O **código-fonte** | **Não** | Caixa-branca |
| **DAST** (dinâmico) | A aplicação **por fora** | **Sim** | Caixa-preta |
| **IAST** (interativo) | Por **dentro**, com um agente, durante os testes | Sim | Caixa-cinza |
| **SCA** | **Bibliotecas de terceiros** | Não | Dependências |

| | **SAST** | **DAST** |
|---|---|---|
| Quando | Cedo, ao programar | Mais tarde, com o sistema no ar |
| Mostra | A **linha** do problema | O **efeito** do problema |
| Não vê bem | Erro de configuração do servidor | Onde, no código, está a causa |
| Exemplo de ferramenta | SonarQube | OWASP ZAP |

> [!DECORE]
> **S**AST = código **s**em rodar (*static*). **D**AST = aplicação em **d**inâmica.

> [!PEGADINHA]
> A biblioteca vulnerável que você **importou** é caso de **SCA**. O SAST olha principalmente o **seu** código.

## 2. Pentest

**O que é:** o **teste de invasão**: especialistas atacam o sistema, **com autorização**, para provar o que um invasor conseguiria.

| Tipo | O que o testador sabe |
|---|---|
| **Caixa-preta** | **Nada**, como um invasor externo |
| **Caixa-cinza** | Parte, como um usuário com senha |
| **Caixa-branca** | **Tudo**: código, rede, credenciais |

| | **Análise de vulnerabilidades** | **Pentest** |
|---|---|---|
| Faz | **Lista** as falhas | **Explora** as falhas |
| Como | Em geral, automático | Pessoas, com apoio de ferramentas |
| Resultado | Lista por gravidade | Prova do impacto real |

As etapas comuns: planejamento e autorização, reconhecimento, varredura, exploração, pós-exploração e **relatório**.

> [!PEGADINHA]
> Sem autorização e escopo definidos por escrito, **não é** pentest: é invasão.

> [!EXEMPLO]
> A análise diz: "o campo de busca pode aceitar injeção de SQL". O pentest mostra: "pelo campo de busca, li a tabela de clientes".

## 3. Segurança no ciclo de desenvolvimento

**O que é:** a ideia de testar segurança **desde o início**, e não só no fim. É o ***shift left***.

| Momento | Prática |
|---|---|
| Projeto | Modelagem de ameaças |
| Código | Revisão e **SAST** |
| Montagem | **SCA** |
| Homologação | **DAST** e pentest |
| Produção | Monitoramento |

> [!DECORE]
> A lista **OWASP Top 10** reúne os riscos mais críticos em aplicações web. Serve de referência, **não** é uma ferramenta.

## 4. Teste de usabilidade

**O que é:** observar **usuários reais** tentando cumprir tarefas, para descobrir onde eles travam.

| Método | Quem participa |
|---|---|
| **Teste de usabilidade** | **Usuários** reais, com tarefas definidas |
| **Avaliação heurística** | **Especialistas**, com uma lista de princípios (Nielsen) |
| **Percurso cognitivo** | Especialistas simulam o passo a passo de um iniciante |
| **Teste A/B** | Dois grupos de usuários, duas versões |

O que se mede:
- **Eficácia:** conseguiu concluir?
- **Eficiência:** com quanto tempo e esforço?
- **Satisfação:** gostou? O questionário **SUS** dá uma nota de 0 a 100.

> [!PEGADINHA]
> Avaliação **heurística não usa usuários**. Se há pessoas do público tentando usar, é teste de usabilidade.

> [!DECORE]
> No teste, quem está sendo avaliado é o **sistema**, não a pessoa.

# Questões

### Inédita

Uma ferramenta analisa o código-fonte a cada *commit*, sem executar a aplicação, e aponta a linha em que uma consulta SQL é montada por concatenação. Essa prática é denominada

(A) DAST.
(B) pentest.
(C) SAST.
(D) SCA.
(E) teste de carga.
Gabarito: C
Comentário: análise do código **sem executar** é estática: SAST. O DAST atacaria a aplicação em funcionamento.

### Inédita

Uma equipe precisa identificar se as bibliotecas de código aberto usadas no projeto têm vulnerabilidades conhecidas. A técnica mais adequada é

(A) SCA.
(B) DAST.
(C) avaliação heurística.
(D) teste de regressão.
(E) percurso cognitivo.
Gabarito: A
Comentário: *Software Composition Analysis* examina os componentes de terceiros e compara as versões com bases de vulnerabilidades conhecidas.

### Inédita

Em comparação com a análise automatizada de vulnerabilidades, o teste de invasão (pentest) se caracteriza por

(A) ser executado sem conhecimento da organização avaliada.
(B) limitar-se a listar as falhas encontradas por uma ferramenta.
(C) analisar apenas o código-fonte, sem a aplicação em execução.
(D) ser dispensado de escopo e relatório.
(E) explorar as falhas, de forma autorizada, para demonstrar o impacto real.
Gabarito: E
Comentário: explorar com autorização é o que define o pentest. A letra B descreve a análise de vulnerabilidades, e a C, o SAST.

### Inédita

Oito clientes de um banco foram convidados a agendar um pagamento no novo aplicativo, enquanto pesquisadores observavam as dificuldades e mediam o tempo de cada um. O método utilizado foi

(A) avaliação heurística.
(B) teste de usabilidade.
(C) percurso cognitivo.
(D) teste de estresse.
(E) revisão por pares.
Gabarito: B
Comentário: usuários reais executando tarefas: teste de usabilidade. Heurística e percurso cognitivo são feitos por **especialistas**.

### Inédita

Considere as afirmativas sobre testes de segurança:

I. O DAST examina a aplicação em execução, por fora, como uma caixa-preta.
II. O SAST é a melhor opção para detectar erros de configuração do servidor em produção.
III. No pentest de caixa-branca, o testador recebe informações internas do ambiente.

Está correto o que consta em

(A) I, apenas.
(B) II, apenas.
(C) I e II, apenas.
(D) I e III, apenas.
(E) I, II e III.
Gabarito: D
Comentário: o item II está errado: o SAST vê o código, não o servidor configurado. Esse tipo de problema aparece melhor no DAST.
