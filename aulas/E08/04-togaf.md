---
topico: 70bdc986563e0a23
menu: TOGAF
titulo: Arquitetura Corporativa com TOGAF
---
## O que focar

1. **BDAT:** reconhecer o domínio pelo exemplo.
2. **ADM:** a ordem das fases e o que cada uma faz.
3. **Interoperabilidade** entre órgãos e sistemas.

## 1. Para que serve

**O que é:** arquitetura corporativa é a **planta da empresa**. Ela mostra como negócio, dados, sistemas e infraestrutura se conectam, hoje e no futuro.

O **TOGAF** é o framework mais usado para construir essa planta.

```text
Como está (baseline) -- análise de lacunas --> Como será (target)
```

> [!EXEMPLO]
> O banco tem três cadastros de cliente em três sistemas. A arquitetura mostra a duplicidade, desenha o cadastro único e planeja a transição.

## 2. Os quatro domínios: BDAT

**O que é:** as camadas da arquitetura.

| Domínio | Responde | Exemplo |
|---|---|---|
| **B** Negócio | **O que** a empresa faz? | Processo de abertura de conta |
| **D** Dados | Que **informação** usa? | Modelo do cadastro de clientes |
| **A** Aplicação | Que **sistemas** apoiam? | Core bancário, aplicativo, CRM |
| **T** Tecnologia | **Onde** roda? | Servidores, rede, nuvem |

> [!PEGADINHA]
> O "B" vem primeiro: é o **negócio** que puxa a tecnologia, nunca o contrário.

## 3. O ADM

**O que é:** o **método** do TOGAF para desenvolver a arquitetura. É um ciclo **iterativo**.

| Fase | Faz |
|---|---|
| **Preliminar** | Prepara a empresa: princípios e equipe |
| **A** Visão | Define escopo e obtém apoio |
| **B** Negócio | Desenha a arquitetura de **negócio** |
| **C** Sistemas de Informação | Desenha **dados e aplicações** |
| **D** Tecnologia | Desenha a **infraestrutura** |
| **E** Oportunidades e Soluções | Agrupa as lacunas em **projetos** |
| **F** Planejamento da Migração | Define **ordem, custo e prazo** |
| **G** Governança da Implementação | Confere se os projetos **seguem** a arquitetura |
| **H** Gestão de Mudanças | Mantém a arquitetura **atual** |

```text
Preliminar > A > B > C > D > E > F > G > H
                 ^                       |
                 +-------- ciclo --------+
       no centro: GESTÃO DE REQUISITOS (sempre ativa)
```

> [!DECORE]
> **B, C, D** desenham. **E, F** planejam. **G, H** governam. A fase **C** junta **dois** domínios: dados e aplicação.

## 4. Peças do TOGAF

**O que é:** o vocabulário do framework.

| Termo | É |
|---|---|
| **Entregável** | Produto formal, acordado e aprovado |
| **Artefato** | Diagrama, matriz ou catálogo **dentro** do entregável |
| **Bloco de construção** | Peça **reutilizável** |
| **Repositório** | Onde tudo fica guardado |
| **Comitê de Arquitetura** | Avalia e decide sobre **conformidade** |

Há dois tipos de bloco:
- **ABB** (arquitetura): **o que** é preciso. "Serviço de autenticação."
- **SBB** (solução): **com o que** será feito. "Keycloak."

## 5. Alinhar TIC e negócio

**O que é:** garantir que cada investimento em TI atenda a um **objetivo da empresa**.

```text
Objetivo:    crescer em clientes digitais
Capacidade:  abrir conta sem agência
Processo:    cadastro e validação de identidade
Sistema:     aplicativo + biometria
Tecnologia:  nuvem com escala automática
```

Se um projeto **não se liga** a nenhum objetivo acima dele, é candidato a ser cortado.

## 6. Interoperabilidade e padronização

**O que é:** sistemas diferentes **trocarem e entenderem** dados entre si.

| Tipo | Combina | Exemplo |
|---|---|---|
| **Técnica** | Como conectar | API REST, HTTPS |
| **Semântica** | O **significado** do dado | "Data" no mesmo formato |
| **Organizacional** | Processos e responsabilidades | Acordo entre os órgãos |

No setor público:
- A **Lei 14.129/2021** (Governo Digital) trata de interoperabilidade e de serviços digitais integrados.
- A LGPD **permite** o uso compartilhado de dados para **finalidade pública**, com limites.
- Padrões **abertos** evitam dependência de fornecedor.

> [!ATENCAO]
> Interoperar **não** é liberar o banco inteiro. É trocar o **mínimo necessário**, por mecanismo oficial e com finalidade definida.

# Questões

### FGV 2026 | Dataprev, Analista de TI, Administração e Governança, questão 36

Uma universidade federal, visando modernizar e dar celeridade ao processo de inscrição de seu novo concurso público, decidiu desenvolver um sistema de inscrição inteligente. O objetivo é que o candidato digite apenas o seu CPF e, a partir de uma integração de banco de dados, o sistema preencha automaticamente informações cadastrais básicas, como nome completo e data de nascimento, oriundas do Cadastro Base do Cidadão (ou da base da Receita Federal).

Considerando as normativas de compartilhamento de dados na Administração Pública, a Lei de Acesso à Informação (Lei nº 12.527/2011) e a Lei Geral de Proteção de Dados (Lei nº 13.709/2018), assinale a opção que indica corretamente como a universidade deve proceder para ter acesso a esses dados para o seu sistema.

(A) Deve formular um pedido via Serviço de Informações ao Cidadão (SIC) da Receita Federal com base na transparência passiva da LAI, solicitando o envio da base de dados completa dos cidadãos para alimentar o seu sistema local de inscrições.
(B) Está impedida de realizar essa integração automatizada, pois o cruzamento de dados pessoais (como CPF, nome e data de nascimento) entre órgãos da Administração Pública exige, obrigatoriamente, o consentimento prévio, expresso e inequívoco de cada cidadão titular dos dados, não havendo exceção legal.
(C) Deve solicitar que o ente gestor do banco de dados publique a relação de CPFs, nomes e datas de nascimento no Portal da Transparência, garantindo a transparência ativa da LAI, para que então o sistema da universidade possa extrair os dados livremente por meio de ferramentas de automação.
(D) Deve utilizar os mecanismos oficiais de interoperabilidade governamental (ou firmar convênio/acordo de compartilhamento de dados), justificando que o acesso aos dados pessoais é estritamente necessário para o atendimento da finalidade pública e para a execução de suas competências legais, dispensando-se, neste caso, o consentimento do candidato.
(E) Deve ser concedido, de forma ampla e irrestrita, o acesso ao banco de dados a todos os servidores da universidade, sob a justificativa de que, por serem dados geridos pelo Estado, aplica-se o princípio constitucional da publicidade absoluta sobre qualquer informação não classificada como ultrassecreta.
Gabarito: D
Comentário: o caminho é a interoperabilidade oficial, com finalidade pública e apenas os dados necessários. A execução de competência legal dispensa o consentimento.

### Inédita

Na arquitetura corporativa de um banco, uma equipe documentou o catálogo de sistemas, mostrando como o core bancário, o CRM e o aplicativo de celular interagem e quais processos apoiam.

No TOGAF, esse trabalho pertence à arquitetura de

(A) aplicação.
(B) tecnologia.
(C) dados.
(D) negócio.
(E) segurança.
Gabarito: A
Comentário: sistemas e suas interações formam a arquitetura de aplicação. Tecnologia trataria de servidores, rede e nuvem.

### Inédita

No ADM do TOGAF, a fase C, Arquiteturas de Sistemas de Informação, abrange

(A) negócio e tecnologia.
(B) requisitos e riscos.
(C) dados e aplicações.
(D) migração e implementação.
(E) visão e princípios.
Gabarito: C
Comentário: a fase C reúne os domínios de dados e de aplicação. Negócio é a fase B, e tecnologia, a D.

### Inédita

Durante a execução dos projetos, o Comitê de Arquitetura verifica se as soluções entregues respeitam a arquitetura definida e registra os desvios.

Essa atividade corresponde à fase do ADM denominada

(A) Visão da Arquitetura.
(B) Planejamento da Migração.
(C) Oportunidades e Soluções.
(D) Arquitetura de Tecnologia.
(E) Governança da Implementação.
Gabarito: E
Comentário: conferir a conformidade dos projetos em andamento é a fase G. Oportunidades e migração acontecem antes, no planejamento.

### Inédita

Sobre a Gestão de Requisitos no ADM, é correto afirmar que ela

(A) ocorre apenas na fase Preliminar.
(B) fica no centro do ciclo e se relaciona com todas as fases.
(C) substitui a fase de Visão da Arquitetura.
(D) começa depois da Gestão de Mudanças da Arquitetura.
(E) trata somente de requisitos de infraestrutura.
Gabarito: B
Comentário: ela é contínua. Requisitos surgem e mudam em qualquer fase, por isso fica no centro do diagrama.

### Inédita

Dois órgãos públicos conectaram seus sistemas por API sem erro de comunicação. Porém, um envia o campo "situação" com o significado de situação cadastral, e o outro o interpreta como situação funcional.

Falta a esses sistemas interoperabilidade

(A) técnica.
(B) física.
(C) semântica.
(D) de rede.
(E) de transporte.
Gabarito: C
Comentário: a conexão funciona, então a parte técnica está resolvida. O que falta é dar o mesmo significado ao dado.

### Inédita

Um arquiteto registrou no repositório a necessidade de um "serviço de autenticação centralizada com múltiplos fatores", sem indicar produto. Depois, a equipe escolheu uma ferramenta específica para atender a essa necessidade.

No TOGAF, esses itens são, respectivamente,

(A) bloco de construção de arquitetura (ABB) e bloco de construção de solução (SBB).
(B) bloco de construção de solução (SBB) e bloco de construção de arquitetura (ABB).
(C) artefato e fase do ADM.
(D) entregável e princípio de arquitetura.
(E) visão e ponto de vista.
Gabarito: A
Comentário: o ABB diz o que é necessário, sem produto. O SBB é a solução concreta que atende.
