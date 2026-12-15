---
topico: 2784f7f50033b6c9
menu: SLA e OLA
titulo: Níveis de serviço e melhoria contínua
---
## O que focar

1. **SLA × OLA × contrato de apoio:** quem assina com quem.
2. **Calcular disponibilidade** e aplicar a glosa.
3. **Melhoria contínua** com PDCA.

## 1. Os três acordos

**O que é:** promessas de qualidade, cada uma entre partes diferentes.

| Acordo | Entre | Exemplo |
|---|---|---|
| **SLA** (ANS) | Provedor e **cliente** | App disponível 99,9% do mês |
| **OLA** (ANO) | **Equipes internas** da TI | Redes responde em 15 minutos |
| **UC** (contrato de apoio) | TI e **fornecedor externo** | Operadora repara o link em 4 horas |

```text
Cliente <--SLA--> Central de TI --OLA--> Redes, Banco de Dados
                        |
                        +--contrato--> Operadora, nuvem
```

> [!DECORE]
> OLA e contratos **sustentam** o SLA. Por isso os prazos deles devem ser **menores** que o prometido ao cliente.

## 2. SLI, SLO e SLA

**O que é:** a medida, a meta e o contrato. Vocabulário comum em equipes modernas (SRE).

| Termo | É | Exemplo |
|---|---|---|
| **SLI** | O que se **mede** | 99,95% de respostas com sucesso |
| **SLO** | A **meta** interna | Manter 99,9% |
| **SLA** | O **acordo**, com consequência | Abaixo de 99,5%, há desconto |

**Orçamento de erro** é a falha que a meta permite. Com SLO de 99,9%, sobra **0,1%**: cerca de **43 minutos** em 30 dias.

> [!PEGADINHA]
> A meta interna (SLO) costuma ser **mais rígida** que o SLA. Assim o time reage antes de quebrar o acordo.

## 3. Um bom SLA

**O que é:** um acordo que os dois lados entendem e conseguem medir.

- **Serviço** e horário cobertos.
- **Metas** ligadas ao **resultado do negócio**.
- **Como** e **com que frequência** medir.
- **Responsabilidades** de cada lado.
- **Penalidades** e exceções.
- **Revisão** periódica.

> [!PEGADINHA]
> **Efeito melancia:** indicadores verdes por fora, cliente insatisfeito (vermelho) por dentro. É sinal de que se mede a coisa errada.

## 4. As contas

**O que é:** três medidas que viram questão.

| Sigla | Mede | Queremos |
|---|---|---|
| **MTTR** | Tempo médio para **reparar** | **Baixo** |
| **MTBF** | Tempo médio **entre falhas** | **Alto** |
| **Disponibilidade** | Parte do tempo no ar | **Alta** |

```text
                    tempo total - tempo parado
Disponibilidade = ------------------------------ x 100
                          tempo total

30 dias = 720 horas;  parado = 18 horas
(720 - 18) / 720 = 97,5%
```

Também vale: `MTBF / (MTBF + MTTR)`.

## 5. Glosa

**O que é:** o **desconto** no pagamento quando o nível contratado não é cumprido.

```text
medir > comparar com a tabela > ouvir a contratada > descontar
```

> [!ATENCAO]
> Se o contrato prevê a glosa e não prevê dispensa, o fiscal **aplica**. Bom relacionamento não autoriza ignorar a regra.

## 6. Melhoria contínua

**O que é:** usar a medição para melhorar sempre, em ciclos.

| PDCA | Faz | Exemplo |
|---|---|---|
| **P** Planejar | Define meta e ação | Reduzir o MTTR em 30% |
| **D** Executar | Aplica | Criar roteiros de resposta |
| **C** Checar | Compara com a meta | Caiu só 20% |
| **A** Agir | Corrige e **padroniza** | Automatizar o passo mais lento |

> [!DECORE]
> **Checar** compara. **Agir** corrige. Depois o ciclo **recomeça**.

# Questões

### FGV 2022 | TJDFT, Analista Judiciário, Suporte em Tecnologia da Informação, questão 52

Segundo o ITIL versão 4, a prática que define metas claras e baseadas no negócio para o desempenho dos serviços, permitindo que a entrega de um serviço seja devidamente avaliada, monitorada e gerenciada com relação a essas metas, é o gerenciamento de:

(A) capacidade de serviço;
(B) configuração de serviço;
(C) continuidade de serviço;
(D) desempenho de serviço;
(E) nível de serviço.
Gabarito: E
Comentário: metas baseadas no negócio para avaliar a entrega do serviço são gerenciamento de nível de serviço. "Desempenho" só entra junto com capacidade.

### FGV 2026 | Dataprev, Analista de TI, Análise de Negócio de TI, questão 69

Um órgão público mantém um contrato de prestação de serviços de TI no valor mensal de R$ 100.000,00. O contrato estabelece um Acordo de Nível de Serviço (ANS/SLA) segundo o qual a disponibilidade mensal dos sistemas críticos deve ser de, no mínimo, 99,5%. Para disponibilidade igual ou superior a 98,0% e inferior a 99,5%, está prevista glosa de 5% sobre o valor da fatura; para disponibilidade igual ou superior a 95% e inferior a 98%, glosa de 12%; e, para disponibilidade inferior a 95%, e glosa de 25%. Em determinado mês, considerando a operação contínua durante 30 dias, a infraestrutura contratada apresentou 18 horas de indisponibilidade. Durante a reunião de aferição, o fornecedor solicitou o afastamento da glosa, embora não houvesse previsão contratual que autorizasse sua redução ou dispensa.

Considerando os princípios da negociação baseada em princípios, também conhecida como Modelo de Harvard, o valor da fatura após a aplicação da glosa e a conduta adequada do fiscal do contrato são, respectivamente,

(A) R$ 75.000,00, devendo postergar a aplicação da glosa até que as partes alcancem um acordo.
(B) R$ 95.000,00, devendo aceitar a solicitação do fornecedor para preservar o relacionamento entre as partes.
(C) R$ 95.000,00, devendo priorizar a posição apresentada pelo fornecedor para evitar conflitos durante a execução contratual.
(D) R$ 88.000,00, devendo afastar a glosa mediante negociação, desde que o fornecedor se comprometa a melhorar o serviço no mês seguinte.
(E) R$ 88.000,00, devendo manter a aplicação da glosa prevista no contrato, comunicar-se de forma clara e respeitosa, separar as pessoas do problema e fundamentar sua decisão em critérios objetivos.
Gabarito: E
Comentário: 30 dias têm 720 horas, e 702 / 720 = 97,5%. A faixa entre 95% e 98% gera glosa de 12%: R$ 88.000,00. Sem previsão de dispensa, o fiscal mantém a glosa com respeito e critérios objetivos.

### FCC 2025 | Prefeitura de São Paulo, Analista de Planejamento e Desenvolvimento Organizacional, TIC, questão 43

Uma Analista de uma Prefeitura Municipal constatou que o órgão necessitava assegurar a continuidade dos serviços durante e após um evento disruptivo e que isso deveria ser assegurado por meio da aplicação de práticas de Gerenciamento de Continuidade do Serviço (Service Continuity Management) do ITIL V4, cuja relação com os SLAs estabelecidos são:

(A) monitorar e revisar o desempenho do serviço em relação aos SLAs acordados, manter um catálogo de serviços atualizado, incluindo as definições de SLAs, e estabelecer SLAs claros, mensuráveis e alinhados às necessidades de negócio.
(B) garantir que os tempos de resposta e resolução definidos nos SLAs sejam cumpridos; e priorizar incidentes com base nos acordos estabelecidos com o cliente, como tempo de resolução crítica versus não crítica.
(C) monitorar e garantir que os serviços estejam disponíveis conforme definido nos SLAs, como uma disponibilidade de 99,9% durante horário comercial, e realizar análises para identificar áreas de melhoria relacionadas à disponibilidade.
(D) definir e implementar SLAs em situações de contingência, como tempos de recuperação após falhas e níveis mínimos de serviço; e planejar estratégias para manter os compromissos estabelecidos nos SLAs mesmo em situações adversas.
(E) monitorar os níveis de desempenho estabelecidos nos SLAs, como tempo de resposta máximo para transações ou acessos a sistemas, e prever demandas futuras e ajustar recursos para cumprir os SLAs acordados.
Gabarito: D
Comentário: continuidade cuida de situações de desastre, com tempos de recuperação e níveis mínimos. A A é nível de serviço, a B é incidente, a C é disponibilidade e a E é capacidade.

### FGV 2024 | Dataprev, Analista de TI, Análise de Negócio de TI, questão 43

O Corpo de Bombeiros Militar da Paraíba, diante das dificuldades que acompanham a segurança e a eficiência operacional em eventos de grande porte, adotou uma abordagem estratégica. Ela começa com planejamento detalhado, execução de ações e monitoramento em tempo real. A cada reviravolta dos eventos, ajustes são iniciados — e depois análises no final para garantir que tudo seja melhorado para futuras instâncias semelhantes. A técnica de gerenciamento que descreve corretamente essa abordagem é

(A) a implementação do Sistema de Gestão da Qualidade ISO 9001.
(B) a aplicação de um ciclo contínuo de planejamento, execução, avaliação e melhoria das operações.
(C) a aplicação de uma estrutura de gerenciamento de risco baseada na ISO 31000.
(D) o desenvolvimento de um programa de liderança em coaching operacional.
(E) a implementação de uma auditoria de execução de conformidade regulatória.
Gabarito: B
Comentário: planejar, executar, monitorar, ajustar e melhorar é o ciclo contínuo de melhoria, a lógica do PDCA.

### Inédita

A TI de um banco prometeu às áreas de negócio resolver falhas críticas em até 4 horas. Para cumprir, a central de serviços combinou com a equipe interna de banco de dados que ela atuará em até 30 minutos.

O acordo entre a central e a equipe de banco de dados é um

(A) SLA, por tratar de tempo de resposta.
(B) contrato de apoio com fornecedor externo.
(C) OLA, por ser firmado entre equipes internas.
(D) termo de referência, por definir requisitos.
(E) plano de continuidade, por tratar de falhas.
Gabarito: C
Comentário: acordo entre equipes da mesma organização é OLA. O SLA é a promessa de 4 horas feita às áreas de negócio.

### Inédita

Um serviço opera sem interrupções por 95 horas, em média, e leva 5 horas, em média, para ser reparado a cada falha.

Considerando esses valores como MTBF e MTTR, a disponibilidade do serviço é de

(A) 95%.
(B) 90%.
(C) 94,7%.
(D) 99,5%.
(E) 105%.
Gabarito: A
Comentário: 95 / (95 + 5) = 95 / 100 = 95%. Para melhorar, aumente o MTBF ou reduza o MTTR.

### Inédita

Os relatórios mensais mostram todos os indicadores do SLA dentro da meta. Mesmo assim, os usuários reclamam que o sistema falha justamente no horário de maior movimento.

A ação mais adequada é

(A) manter o SLA, já que as metas foram cumpridas.
(B) revisar o SLA para incluir métricas ligadas à experiência e ao resultado do negócio.
(C) suspender a medição até as reclamações acabarem.
(D) reduzir as metas para facilitar o cumprimento.
(E) trocar o SLA por um OLA com os usuários.
Gabarito: B
Comentário: é o efeito melancia: verde no relatório, vermelho na experiência. O acordo precisa medir o que importa para o cliente.
