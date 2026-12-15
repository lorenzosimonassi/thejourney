---
topico: bf716ed71f7d9f00
menu: Engenharia de requisitos
titulo: Engenharia de requisitos
---
## O que focar

1. **Funcional × não funcional:** classificar uma lista de requisitos.
2. **As etapas** e as técnicas de elicitação.
3. **Histórias de usuário** e o INVEST.

## 1. Tipos de requisito

**O que é:** requisito é o que o sistema precisa **fazer** ou **respeitar**.

| Tipo | Responde | Exemplo |
|---|---|---|
| **Funcional** | **O que** o sistema faz | Emitir extrato |
| **Não funcional** | **Como**, com que qualidade ou limite | Responder em até 2 segundos |
| **Regra de negócio** | Que política deve ser obedecida | Limite noturno do Pix |

Os não funcionais costumam ser divididos em três (Sommerville):

| Grupo | Exemplo |
|---|---|
| **De produto** | Desempenho, usabilidade, disponibilidade |
| **Organizacionais** | Usar Java, seguir o processo da empresa |
| **Externos** | Cumprir a LGPD |

> [!DECORE]
> Tem **verbo de ação** para o usuário (cadastrar, consultar, emitir)? Funcional. Tem **tempo, horário, segurança, lei ou tecnologia**? Em geral, não funcional.

> [!PEGADINHA]
> "Tempo de resposta da consulta de até 5 segundos" é **não funcional**, mesmo citando uma função.

## 2. As etapas

**O que é:** o caminho da necessidade até o requisito aprovado e controlado.

| Etapa | O que acontece |
|---|---|
| **Elicitação** | Descobrir o que as pessoas precisam |
| **Análise e negociação** | Organizar, priorizar e resolver conflitos |
| **Especificação** | Escrever de forma clara |
| **Validação** | Confirmar com o cliente que é isso mesmo |
| **Gerenciamento** | Controlar mudanças ao longo do projeto |

Para Sommerville, **elicitação e análise** formam uma etapa só, um ciclo com: descoberta, classificação e organização, priorização e negociação, especificação.

> [!PEGADINHA]
> Validar requisito é perguntar "**é isto que o cliente quer?**". Achar erro na fase de requisitos custa muito menos do que depois da entrega.

## 3. Técnicas de elicitação

**O que é:** os jeitos de descobrir requisitos.

| Técnica | Reconheça por |
|---|---|
| **Entrevista** | Conversa, com perguntas abertas ou fechadas |
| **Questionário** | Muita gente, espalhada |
| ***Brainstorming*** | Gerar ideias em grupo, **sem criticar** |
| **JAD** | Reunião estruturada com usuários e equipe, com facilitador |
| **Etnografia** | **Observar** a pessoa trabalhando |
| **Prototipação** | Mostrar uma versão inicial para obter retorno |
| **Cenários e casos de uso** | Contar como o sistema será usado |

> [!PEGADINHA]
> Observar o trabalho no dia a dia é **etnografia**. O **JAD** é reunião. A FCC já trocou os dois.

## 4. Um bom requisito

**O que é:** as qualidades esperadas de uma especificação.

- **Completo:** nada falta.
- **Consistente:** não contradiz outro.
- **Não ambíguo:** uma só interpretação.
- **Verificável:** dá para testar.
- **Rastreável:** sabe-se de onde veio e onde foi implementado.

> [!EXEMPLO]
> "O sistema deve ser rápido" não é verificável. "Deve responder em até 2 segundos em 95% das consultas" é.

## 5. Histórias de usuário

**O que é:** o requisito contado do ponto de vista de quem usa.

```text
Como cliente do banco,
quero agendar um Pix,
para não esquecer de pagar o aluguel.
```

Uma boa história segue o **INVEST**:

| Letra | Significa |
|---|---|
| **I** | Independente |
| **N** | Negociável |
| **V** | Valiosa |
| **E** | Estimável |
| **S** | Pequena (*small*) |
| **T** | Testável |

Os **critérios de aceitação** dizem quando a história está atendida. Um formato comum é **Dado / Quando / Então**.

> [!DECORE]
> Os três C da história: **Cartão**, **Conversa** e **Confirmação**.

> [!PEGADINHA]
> Critério de aceitação vale para **uma** história. A Definição de Pronto vale para **todas**.

# Questões

### FCC 2023 | TRT 15ª Região, Analista Judiciário, Tecnologia da Informação, questão 57

Considere, por hipótese, que uma Analista de um Tribunal Regional do Trabalho está levantando os requisitos para o sistema de Controle de Processos e respectivas situações. Os usuários definem o que consta da seguinte lista:

1\. O sistema deve estar disponível para todos os consulentes durante as horas normais de trabalho (segunda a sexta-feira, das 9:00 às 18:00).
2\. Um usuário deve ser capaz de pesquisar os processos por número e por nome do processante para todas as categorias.
3\. O sistema deve gerar a cada dia, para cada categoria de processo, a lista dos processos e respectivos processantes, bem como a situação e localização física e a distribuição, por juiz, dos processos, para as consultas daquele dia.
4\. Períodos de não operação dentro do horário normal de trabalho não podem exceder a cinco segundos, cumulativamente, em um dia.
5\. Cada processo deve ser cadastrado com número, nome do processante, juiz a quem foi distribuído e os respectivos advogados e promotores.
6\. O sistema deve implementar as condições de privacidade dos processantes, tal como estabelecido nas normas gerais e regulamentos do órgão.

Relacione, correta e respectivamente, em ordem por tipo de requisito, os números referentes a três requisitos funcionais seguidos por três requisitos não funcionais da lista definida pelos usuários:

(A) 2, 3, 6, 1, 4 e 5.
(B) 1, 2, 4, 3, 5 e 6.
(C) 2, 3, 5, 1, 4 e 6.
(D) 1, 3, 5, 2, 4 e 6.
(E) 1, 3, 6, 2, 4 e 5.
Gabarito: C
Comentário: pesquisar, gerar lista e cadastrar são funções. Disponibilidade (1), tempo fora do ar (4) e privacidade (6) são não funcionais: de produto, de produto e externo.

### FCC 2023 | TRT 15ª Região, Analista Judiciário, Tecnologia da Informação, questão 50

Na Engenharia de Requisitos, um processo genérico de

(A) especificação e validação de requisitos não funcionais se compõe de atividades como a análise e coleta, a modelagem de visão, a recuperação de dados e o rastreamento.
(B) priorização de requisitos se compõe de atividades como a identificação de fontes de informação, a elicitação e a comunicação.
(C) elicitação de requisitos se compõe de atividades como o rastreamento, a verificação e a validação.
(D) modelagem e decomposição de requisitos se compõe de atividades como a validação, a especificação e a modelagem *top-down*.
(E) elicitação e análise de requisitos se compõe de atividades como a descoberta, a classificação e organização, a priorização e negociação e a Especificação.
Gabarito: E
Comentário: é o ciclo de Sommerville, na ordem: descoberta, classificação e organização, priorização e negociação, especificação.

### FCC 2019 | TJ-MA, Analista Judiciário, Analista de Sistemas – Desenvolvimento, questão 31

Considere, por hipótese, que uma Analista participa do levantamento de requisitos de um sistema de controle de processos judiciários. Uma das funcionalidades do sistema realiza uma consulta e mostra a quantidade de processos por período nos diversos juizados do Maranhão; como entrada, solicita a data inicial e final e, como resultado, apresenta o Ano, o Mês, o Nome do Juizado, a Situação dos Processos e a Quantidade de Processos. Neste contexto,

(A) "o tempo de resposta da consulta não deve ultrapassar 5 segundos" é um requisito funcional de desempenho.
(B) "o sistema deve ser desenvolvido em Java, integrado à plataforma Oracle e fazer interface com a API Twitter4Beans" é um requisito não funcional de usabilidade.
(C) um requisito funcional deve atender ao atributo de Consistência. Este atributo indica que, quando o requisito assumir mais de uma responsabilidade, deve ser decomposto.
(D) um Caso de Uso pode especificar o comportamento de uma funcionalidade do sistema e a identificação dos atores pode se iniciar com os primários e prosseguir com os secundários, que oferecem suporte ao sistema para que os primários possam realizar seu trabalho.
(E) várias técnicas podem ser utilizadas, como o JAD – *Joint Application Design*, em que é realizada uma observação direta das atividades realizadas durante um período de trabalho de um funcionário visando encontrar requisitos que não seriam observáveis usando técnicas convencionais.
Gabarito conferido: D
Comentário: A é **não funcional**. B é restrição de tecnologia, não usabilidade. C troca os conceitos: consistência é não se contradizer. E descreve a **etnografia**.

### FCC 2018 | TRT 6ª Região, Analista Judiciário, Tecnologia da Informação, questão 39

No processo Coletar os Requisitos de um projeto gerenciado utilizando-se o guia PMBOK 5ª edição, a técnica de criatividade em grupo usada para gerar e coletar múltiplas ideias relacionadas aos requisitos do projeto e do produto, sem necessariamente adicionar um processo de votação para ordenar as melhores ideias, é conhecida como

(A) técnica de grupo nominal.
(B) *brainstorming*.
(C) mapa mental.
(D) diagrama de afinidade.
(E) análise de decisão envolvendo critérios múltiplos.
Gabarito: B
Comentário: *brainstorming* só gera ideias. Com **votação** para ordená-las, vira técnica de grupo nominal (A). O diagrama de afinidade (D) agrupa ideias já geradas.

### FGV 2021 | Banestes, Analista em TI, Desenvolvimento de Sistemas, questão 57

Uma mudança no processo de abertura de contas de um banco gerou a necessidade de desenvolvimento de novas funcionalidades na aplicação web destinada aos novos clientes. Assim, foi definido que, para pedido de abertura de conta por meio da aplicação web, o novo cliente deve fazer o *upload* de um conjunto de documentos em formato digital. Marta é a responsável pela triagem de pedidos de novas contas e utiliza um sistema informatizado de uso interno do banco para conferir todos os documentos enviados digitalmente.

No contexto de engenharia de requisitos, a conferência de documentos realizada por Marta, por meio do sistema informatizado de uso interno do banco, representa um requisito:

(A) analítico;
(B) funcional;
(C) de proteção;
(D) de produto;
(E) de confiança.
Gabarito: B
Comentário: conferir documentos é algo que o sistema permite **fazer**: requisito funcional.

### Inédita

Um time escreveu a história "Como gerente, quero um sistema melhor, para trabalhar bem". Ao discutir a história, ninguém conseguiu dizer como confirmar que ela foi atendida. No INVEST, a característica mais diretamente violada é

(A) Independente.
(B) Negociável.
(C) Pequena.
(D) Valiosa.
(E) Testável.
Gabarito: E
Comentário: sem como confirmar o resultado, a história não é testável. O conserto é escrever critérios de aceitação concretos.

### Inédita

Para descobrir requisitos que os caixas de uma agência executam de forma automática e não mencionam em entrevistas, um analista passou dois dias acompanhando o trabalho deles. A técnica utilizada foi

(A) etnografia.
(B) JAD.
(C) *brainstorming*.
(D) prototipação.
(E) questionário.
Gabarito: A
Comentário: observar as pessoas no ambiente real revela requisitos que ninguém lembra de contar. JAD (B) é uma reunião estruturada.
