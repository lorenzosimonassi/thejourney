---
topico: 7714b7748dc37f0d
menu: ITIL 5
titulo: ITIL, gestão de produtos e serviços digitais
---
## O que focar

1. **Incidente × problema × mudança × requisição** em um cenário.
2. **Sistema de Valor, princípios e dimensões**, que seguem valendo.
3. **O que mudou** do ITIL 4 para o ITIL 5.

## 1. Serviço e valor

**O que é:** ITIL é um conjunto de **boas práticas** para gerenciar serviços de TI. A ideia central é que o valor é **cocriado**: nasce da colaboração entre quem presta e quem usa.

| Termo | É |
|---|---|
| **Serviço** | Meio de **cocriar valor**, sem que o cliente cuide de custos e riscos específicos |
| **Oferta de serviço** | Descrição de **um ou mais serviços** para um **grupo de consumidores** |
| **Utilidade** | **O que** o serviço faz (serve ao propósito) |
| **Garantia** | **Como** ele entrega: disponível, seguro, com capacidade |

> [!EXEMPLO]
> O Pix do aplicativo transfere dinheiro: **utilidade**. Funciona às 3h da manhã, rápido e com segurança: **garantia**. Sem as duas, não há valor.

## 2. O Sistema de Valor

**O que é:** o modelo que mostra como **demanda** vira **valor**.

```text
              princípios orientadores
              governança
demanda  -->  cadeia de valor / ciclo de vida  -->  valor
              práticas
              melhoria contínua
```

**Sete princípios orientadores**
1. **Foque no valor.**
2. **Comece de onde você está:** aproveite o que existe.
3. **Progrida iterativamente** com feedback.
4. **Colabore e promova visibilidade.**
5. **Pense e trabalhe holisticamente.**
6. **Mantenha simples e prático.**
7. **Otimize e automatize:** nessa ordem.

**Quatro dimensões:** organizações e pessoas; informação e tecnologia; parceiros e fornecedores; fluxos de valor e processos.

## 3. Incidente, problema, mudança e requisição

**O que é:** as quatro práticas mais cobradas.

| Prática | Trata de | Objetivo |
|---|---|---|
| **Incidente** | Interrupção ou queda de qualidade | **Restaurar rápido** |
| **Problema** | A **causa** de incidentes | **Evitar que volte** |
| **Mudança** | Alterar algo que afeta o serviço | Mudar com **risco avaliado** |
| **Requisição** | Pedido **normal** do usuário | Atender o **combinado** |

```text
App fora do ar    --> INCIDENTE  --> reinicia, voltou
Cai toda semana   --> PROBLEMA   --> causa: vazamento de memória
Corrigir o código --> MUDANÇA    --> avaliar, autorizar, implantar
"Preciso de VPN"  --> REQUISIÇÃO --> atender
```

Três tipos de mudança:
- **Padrão:** baixo risco, **pré-autorizada**.
- **Normal:** avaliada e autorizada caso a caso.
- **Emergencial:** precisa ser feita já.

> [!PEGADINHA]
> **Erro conhecido** é um problema já **analisado**, mas ainda **não resolvido**. **Solução de contorno** reduz o impacto e **não** elimina a causa.

## 4. As 34 práticas

**O que é:** conjuntos de recursos para fazer um trabalho. No ITIL 4 elas formam três grupos.

| Grupo | Quantas | Exemplos |
|---|---|---|
| **Gerais** | 14 | Melhoria contínua, riscos, fornecedores, **força de trabalho e talentos** |
| **De serviço** | 17 | Incidentes, problemas, mudanças, nível de serviço, central de serviço |
| **Técnicas** | 3 | Implantação, infraestrutura, desenvolvimento de software |

> [!DECORE]
> **14 + 17 + 3 = 34.** Melhoria contínua é prática **geral**; incidente é prática **de serviço**.

## 5. O que muda no ITIL 5

**O que é:** a versão lançada em **2026**. Ela evolui o ITIL 4, não começa do zero.

| | ITIL 4 | ITIL 5 |
|---|---|---|
| **Foco** | Gestão de **serviços** | Gestão de **produtos e serviços digitais** |
| **Modelo central** | Cadeia de valor, **6** atividades | Ciclo de vida, **8** atividades |
| **IA** | Pouco tratada | Orientações de **governança e uso** |
| **Mantém** | 7 princípios, 4 dimensões, práticas | Os mesmos |

```text
ITIL 4: planejar, melhorar, engajar, desenhar e transicionar,
        obter/construir, entregar e suportar

ITIL 5: descobrir > desenhar > adquirir > construir >
        transicionar > operar > entregar > suportar
```

> [!ATENCAO]
> O edital pede a **Version 5**, mas ela é recente e quase não há questões. As provas reais abaixo são de ITIL 4 e treinam a base que **continua valendo**.

## 6. Melhoria contínua

**O que é:** uma sequência de perguntas para melhorar qualquer coisa.

1. Qual é a **visão**?
2. Onde **estamos**?
3. Onde **queremos** estar?
4. **Como** chegamos lá?
5. **Agir**.
6. **Chegamos**?
7. Como **manter o ritmo**?

# Questões

### FGV 2024 | TJ-MS, Analista de Sistemas Computacionais, Analista de Governança, questão 33

A implementação eficaz do ITIL 4 requer uma compreensão abrangente dos componentes do Sistema de Valor de Serviço (SVS). Esses componentes formam a estrutura fundamental para organizações que buscam melhorar seus serviços de TI e proporcionar valor aos seus clientes. O componente do SVS descrito como "um conjunto de atividades interconectadas que uma organização realiza para entregar um produto ou serviço de valor aos seus consumidores e facilitar a realização de valor" é o de:

(A) governança;
(B) princípios orientadores;
(C) melhoria contínua;
(D) práticas;
(E) cadeia de valor de serviço.
Gabarito: E
Comentário: atividades interconectadas que entregam produto ou serviço formam a cadeia de valor de serviço. Práticas são conjuntos de recursos para realizar um trabalho.

### FCC 2022 | TRT 23ª Região, Analista Judiciário, Tecnologia da Informação, questão 23

De acordo com a ITIL 4, o objetivo do SVS − Service Value System é garantir que a organização cocrie continuamente valor com todas as partes interessadas através do uso e gestão de produtos e serviços. Dentre os componentes do SVS,

(A) está a Service Value Chain, que é um conjunto de atividades interconectadas que uma organização realiza para entregar um produto ou serviço valioso aos seus consumidores, contribuindo para facilitar a realização do valor.
(B) encontram-se os Governance Principles, que são regras que orientam a organização em todas as circunstâncias, independentemente de mudanças em seus objetivos, estratégias, tipo de trabalho ou estrutura de gestão.
(C) encontra-se o Management Guide, que é um guia de boas práticas através do qual uma organização é dirigida e controlada.
(D) está o Continual Improvement Circle, que reúne conjuntos de recursos organizacionais projetados para realizar trabalho ou cumprir um objetivo de forma contínua.
(E) estão os Processes, que reúnem as atividades organizacionais recorrentes, realizadas em todos os níveis, para garantir que o desempenho da organização atenda continuamente às expectativas.
Gabarito: A
Comentário: a A traz a definição correta. Os nomes certos dos demais são princípios orientadores, governança, melhoria contínua e práticas.

### FGV 2026 | Dataprev, Analista de TI, Análise de Negócio de TI, questão 66

Fornecer serviços de TI de forma eficiente requer boas práticas e processos bem definidos. A ITIL v4 é um framework de boas práticas, amplamente utilizadas, que ajudam milhares de organizações a entregar valor a seus clientes. De acordo com a ITIL v4, analise os itens a seguir:

I. Na ITIL v4, as práticas de gerenciamento de serviços estão divididas em três categorias: Práticas de Gerenciamento Geral, Práticas de Gerenciamento de Serviço e Práticas de Gerenciamento Técnico.
II. A estrutura ITIL v4 possui quatro dimensões: organizações e pessoas, informação e tecnologia, parceiros e fornecedores e fluxo de valor e processos.
III. A ITIL v4 introduz o conceito de Sistema de Valor de Serviço (SVS) para impulsionar a geração de valor via produtos e serviços, retirando o foco excessivo do mapeamento engessado de processos para o entendimento integral dos fatores que geram valor de ponta a ponta.

Está correto o que se afirma em

(A) I, apenas.
(B) I e II, apenas.
(C) I e III, apenas.
(D) II e III, apenas.
(E) I, II e III.
Gabarito: E
Comentário: os três itens estão certos: 34 práticas em três categorias, quatro dimensões e o SVS com visão de ponta a ponta.

### FGV 2024 | Dataprev, Analista de TI, Gestão de Serviços de TIC, questão 43

Uma empresa de TI, aplicando ITIL 4 para gerência de serviços, está trabalhando com princípios de valor relativo à colaboração e promoção de visibilidade. Diante do exposto, é correto afirmar que

(A) deve-se trabalhar com informação e confiança, evitando-se agendas ocultas e compartilhando a maior quantidade de dados possíveis.
(B) deve-se considerar as estruturas legadas e o que já está disponível para ser aproveitado, evitando-se atitudes de “começar do zero.”
(C) os resultados serão entregues a clientes internos e externos através do gerenciamento eficaz e eficiente da informação e das pessoas.
(D) será eliminado tudo o que é realmente um desperdício, sendo que a proposta é utilizar tecnologia eficiente para alcançar esse objetivo.
(E) todo trabalho será separado e organizado em seções menores e gerenciáveis, para poderem ser executadas e concluídas em tempo hábil.
Gabarito: A
Comentário: colaborar e promover visibilidade é compartilhar informação e gerar confiança. A B é "comece de onde você está", e a E é "progrida iterativamente".

### FGV 2024 | TRF 1ª Região, Analista Judiciário, Governança e Gestão de TI, questão 73

Como parte de um projeto estratégico, o analista Diego foi designado para desenvolver a oferta de serviços de TI do TRF1. Diego elaborou uma apresentação para mostrar à sua equipe, na qual incluiu a definição de oferta de serviços de acordo com a ITIL 4, que é:

(A) a quantidade de serviços disponíveis para uso em um determinado mercado;
(B) a descrição de um ou mais serviços destinados a atender às necessidades de um grupo específico de consumidores;
(C) a disponibilidade de recursos físicos e financeiros para expandir um negócio de serviços;
(D) a estratégia de precificação utilizada para atrair consumidores para um serviço específico;
(E) o nível de satisfação dos clientes após a utilização de um serviço prestado.
Gabarito: B
Comentário: oferta de serviço descreve um ou mais serviços feitos para um grupo de consumidores. Não é preço nem quantidade.

### FGV 2024 | TJ-MS, Analista de Sistemas Computacionais, Analista de Governança, questão 34

Considere que o Tribunal de Justiça está implementando as práticas do ITIL 4 visando a melhorar o gerenciamento de serviços de TI e garantir alinhamento com os objetivos de negócios. Nesse contexto, a governança organizacional desempenha um papel fundamental na supervisão e orientação das atividades de gerenciamento de serviços. De acordo com o ITIL 4, são consideradas atividades realizadas no âmbito da governança organizacional:

(A) desenvolvimento de produtos e serviços, monitoramento de concorrência e definição de preços;
(B) avaliação da organização e sua estratégia, direção da preparação e implementação da estratégia organizacional e monitoramento do desempenho da organização;
(C) avaliação de desempenho de funcionários, implementação de treinamentos e promoções;
(D) desenvolvimento de parcerias comerciais, expansão de mercado e análise de lucratividade;
(E) realização de auditorias internas, conformidade com regulamentos governamentais e elaboração de relatórios financeiros.
Gabarito: B
Comentário: governança no ITIL avalia, dirige e monitora, os mesmos verbos do EDM no COBIT.

### FCC 2022 | TRT 22ª Região, Analista Judiciário, Tecnologia da Informação, questão 29

É uma prática da ITIL 4 que ajuda as organizações a compreender e a prever proativamente a demanda futura por serviços. Busca garantir que as pessoas com as competências certas estejam disponíveis no momento certo para entregar os serviços necessários. Dessa forma, conseguem-se reduzir os atrasos, melhorar a qualidade, diminuir o tempo de espera, ao mesmo tempo em que as lacunas de conhecimento e habilidades deixam de existir. Essa prática é denominada

(A) Relationship and Workforce Management e está entre as 17 práticas de gerenciamento de serviço.
(B) Organizational Change Management e está entre as 17 práticas gerais de gerenciamento.
(C) Organizational Talent Management e está entre as 14 práticas de gerenciamento de serviço.
(D) Workforce and Talent Management e está entre as 14 práticas gerais de gerenciamento.
(E) Service Capacity and Workforce Management e está entre as 17 práticas gerais de gerenciamento.
Gabarito: D
Comentário: ter as pessoas certas, com a competência certa, na hora certa é gestão da força de trabalho e talentos, uma das 14 práticas gerais.

### Inédita

O internet banking de um banco ficou indisponível três vezes no mês. Em todas, a equipe reiniciou o servidor e o serviço voltou em minutos. Agora um grupo vai descobrir por que a falha se repete e propor uma correção definitiva.

Esse trabalho do grupo pertence à prática de gerenciamento de

(A) incidentes.
(B) requisições de serviço.
(C) problemas.
(D) nível de serviço.
(E) mudanças.
Gabarito: C
Comentário: buscar a causa raiz é gerenciamento de problemas. Reiniciar para restaurar foi tratamento de incidente, e a mudança só virá quando a correção for implantada.

### Inédita

Sobre a evolução do ITIL 4 para o ITIL (Version 5), assinale a alternativa correta.

(A) Os sete princípios orientadores foram eliminados.
(B) O framework deixou de tratar de serviços e passou a tratar apenas de projetos.
(C) As quatro dimensões foram trocadas por cinco domínios de governança.
(D) O escopo passou a abranger produtos e serviços digitais, com um modelo de ciclo de vida de oito atividades.
(E) O gerenciamento de incidentes foi unificado com o de problemas.
Gabarito: D
Comentário: a versão 5 integra produtos e serviços digitais e usa um ciclo de vida de oito atividades. Princípios e dimensões foram mantidos.
