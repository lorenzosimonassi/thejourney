---
topico: c6bb4261a2b3c085
menu: Rastreio e documentação
titulo: Rastreabilidade, documentação técnica e dicionário de dados
---
## O que focar

1. **Para frente × para trás** e **horizontal × vertical**.
2. **Para que serve a matriz de rastreabilidade.**
3. **Dicionário de dados:** o que é e quando é útil.

## 1. Rastreabilidade de requisitos

**O que é:** a capacidade de **seguir um requisito** nos dois sentidos, da origem até o código e o teste, e de volta.

| Direção | Vai de | Vai para | Serve para |
|---|---|---|---|
| **Para frente** (*forward*) | Requisito | Projeto, código, teste | Ver se tudo foi **implementado** |
| **Para trás** (*backward*) | Projeto, código, teste | Requisito e sua origem | Achar código **sem motivo** |

Com as duas direções, a rastreabilidade é **bidirecional**.

> [!EXEMPLO]
> Uma lei muda o limite do Pix. Para frente: do requisito "limite" você acha as classes e os testes a alterar. Para trás: diante de uma validação estranha no código, você descobre qual requisito a pediu.

> [!DECORE]
> Para **frente** = "onde isto foi feito?". Para **trás** = "por que isto existe?".

## 2. Horizontal e vertical

**O que é:** outra forma de classificar, agora pelo **nível** dos itens ligados.

| Tipo | Liga | Exemplo |
|---|---|---|
| **Horizontal** | Itens do **mesmo nível** ou versões do mesmo item | Requisito ↔ requisito que depende dele |
| **Vertical** | Itens de **níveis diferentes** | Requisito → projeto → código → teste |

> [!ATENCAO]
> Há autores que usam "horizontal" e "vertical" de outro jeito. Se o enunciado trouxer uma definição, siga a dele.

## 3. Matriz de rastreabilidade

**O que é:** uma tabela que cruza os requisitos com outros itens.

| Requisito | Origem | Caso de uso | Componente | Teste |
|---|---|---|---|---|
| RF01 Agendar Pix | Área de Produtos | UC03 | `AgendaPix` | CT10, CT11 |
| RF02 Cancelar agendamento | Ouvidoria | UC04 | `AgendaPix` | |

O vazio na última linha já conta algo: **RF02 não tem teste**.

Para que serve:
- **Análise de impacto** de uma mudança.
- Verificar a **cobertura** de requisitos por testes.
- Evitar funcionalidades que ninguém pediu.

> [!PEGADINHA]
> A matriz **não prioriza** requisitos nem substitui a validação com o cliente. Ela mostra **ligações**.

## 4. Documentação técnica

**O que é:** o registro que permite entender, usar e manter o sistema sem depender da memória de alguém.

| Documento | Para quem |
|---|---|
| **Especificação de requisitos** | Cliente e equipe |
| **Documento de arquitetura, ADR** | Equipe técnica |
| **Documentação de API** (OpenAPI) | Quem integra |
| **README** | Quem chega ao projeto |
| **Manual do usuário** | Quem usa |

Boas práticas:
- Escrever **para o leitor**, com linguagem clara e termos padronizados.
- Manter **junto do código** e **versionada**.
- **Atualizar** na mesma entrega em que o sistema muda.
- Registrar o **porquê** das decisões, não só o resultado.

> [!DECORE]
> **ADR** (*Architecture Decision Record*): registro curto de **uma decisão** de arquitetura, com contexto, decisão e consequências.

> [!PEGADINHA]
> Método ágil **não** dispensa documentação. Dispensa a que não ajuda ninguém.

## 5. Dicionário de dados

**O que é:** o catálogo que explica **cada dado** do sistema: nome, significado, tipo, tamanho, valores aceitos e origem.

| Campo | Tipo | Obrigatório | Descrição | Valores |
|---|---|---|---|---|
| `tp_conta` | CHAR(1) | Sim | Tipo da conta | C = corrente, P = poupança |
| `dt_abertura` | DATE | Sim | Data de abertura | Até a data atual |

Ele descreve dados que aparecem em vários diagramas: fluxo de dados, entidade-relacionamento e estados.

> [!PEGADINHA]
> Desconfie de "**exclusivamente**" e "**somente se**". O dicionário não serve só ao modelo entidade-relacionamento.

> [!DECORE]
> Dicionário guarda dado **sobre** o dado: **metadado**. Não guarda os registros dos clientes.

# Questões

### FCC 2021 | TJ-SC, Analista de Sistemas, questão 51

Um dicionário de dados é útil

(A) para descrever os dados representados em diagramas de fluxos de dados, de entidade-relacionamento e de estado.
(B) quando usado exclusivamente para o cadastro dos atributos do modelo entidade-relacionamento e seus significados a fim de evitar redundâncias e dubiedades dos dados.
(C) somente se possuir facilidade de salvaguarda das imagens dos diagramas de entidades e relacionamentos e de fluxo de dados.
(D) para desenhar casos de uso e contemplar a operação de detalhamento das classes de objetos em objetos simples e suas decomposições.
(E) somente se tiver a facilidade de ser o elemento central de uma rede onde se pode localizar fisicamente as pastas e manuais dos sistemas.
Gabarito: A
Comentário: o dicionário descreve os dados de vários diagramas. A letra B é a armadilha: tudo parece certo, menos o "exclusivamente".

### Inédita

Uma equipe precisa saber quais classes e casos de teste serão afetados pela alteração de um requisito. Partindo do requisito, ela consulta os itens derivados dele. Essa análise utiliza a rastreabilidade

(A) para trás (*backward*).
(B) horizontal, entre requisitos do mesmo nível.
(C) de dados (*data lineage*).
(D) de versões.
(E) para frente (*forward*).
Gabarito: E
Comentário: do requisito para o que foi construído a partir dele é **para frente**. O caminho contrário, do código ao requisito, é para trás.

### Inédita

Ao revisar um sistema, um analista encontrou um módulo que não está ligado a nenhum requisito. Esse tipo de problema é revelado principalmente pela rastreabilidade

(A) para frente, que confirma a cobertura dos requisitos por testes.
(B) horizontal, que liga requisitos do mesmo nível.
(C) para trás, que parte dos artefatos em direção aos requisitos de origem.
(D) para frente, que parte da origem em direção ao requisito.
(E) de configuração, que registra quem alterou cada item.
Gabarito: C
Comentário: partindo do módulo e procurando o requisito, descobre-se que ele não existe. É código sem justificativa.

### Inédita

Sobre a matriz de rastreabilidade de requisitos, é correto afirmar que ela

(A) define a ordem de prioridade dos requisitos para o cliente.
(B) apoia a análise de impacto de mudanças ao mostrar as ligações entre requisitos e outros artefatos.
(C) substitui os testes de aceitação do sistema.
(D) descreve o tipo, o tamanho e o domínio de cada campo do banco de dados.
(E) deve ser elaborada somente após a entrega do sistema.
Gabarito: B
Comentário: mostrar ligações é o papel da matriz. A letra D descreve o dicionário de dados.

### Inédita

Em um projeto, as decisões de arquitetura são registradas em textos curtos, mantidos no repositório do código, cada um com o contexto, a decisão tomada e as suas consequências. Esse tipo de documento é conhecido como

(A) SRS.
(B) WBS.
(C) SLA.
(D) ADR.
(E) DER.
Gabarito: D
Comentário: *Architecture Decision Record*. SRS é a especificação de requisitos, WBS é a estrutura analítica do projeto, SLA é acordo de nível de serviço e DER é o diagrama entidade-relacionamento.
