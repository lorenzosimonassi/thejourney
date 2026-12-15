---
topico: c859352b4f80dfb7
menu: Observabilidade
titulo: Observabilidade: logs, métricas e traces
---
## O que focar

1. **Os três pilares** e a pergunta que cada um responde.
2. **Elastic Stack:** Logstash coleta, Elasticsearch guarda, Kibana mostra.
3. **Prometheus e Grafana.**

## 1. Monitorar e observar

**O que é:** duas ideias próximas, com alcances diferentes.

| | **Monitoramento** | **Observabilidade** |
|---|---|---|
| Responde | **O que** está errado? | **Por que** está errado? |
| Problemas | **Previstos**: alerta se a CPU passar de 90% | Também os **imprevistos** |

> [!EXEMPLO]
> Monitoramento: "o Pix está lento". Observabilidade: "está lento só para contas novas, porque a consulta ao cadastro demora 4 segundos".

## 2. Os três pilares

**O que é:** os tipos de dados que contam a história do sistema.

| Pilar | É | Pergunta |
|---|---|---|
| **Logs** | **Registros** de eventos, com data e hora | O que aconteceu? |
| **Métricas** | **Números** ao longo do tempo | Quanto? Está piorando? |
| ***Traces*** | O **caminho** de uma requisição entre serviços | Onde demorou? |

```text
Trace abc123 ............................ 2,4 s
  Gateway ............... 0,1 s
  Serviço Pix ........... 0,2 s
  Serviço Cadastro ...... 2,1 s   <- o gargalo
```

Cada trecho do *trace* é um ***span***. Todos levam o mesmo **identificador**.

> [!DECORE]
> **Log** conta, **métrica** mede, ***trace*** segue.

> [!PEGADINHA]
> Vários serviços e a dúvida é "**qual deles** atrasou?": a resposta é ***trace***. Log de cada um, separado, não mostra o caminho.

## 3. Elastic Stack (ELK)

**O que é:** o conjunto mais cobrado para **logs**.

```text
Beats -> Logstash -> Elasticsearch -> Kibana
coleta   transforma  guarda e busca   mostra
```

| Ferramenta | Papel |
|---|---|
| **Beats** | Agente **leve** que envia os dados |
| **Logstash** | **Coleta, transforma** e envia |
| **Elasticsearch** | **Armazena, indexa** e pesquisa |
| **Kibana** | **Visualiza** em painéis |

O arquivo do Logstash tem três blocos: **`input`**, **`filter`** e **`output`**.

> [!DECORE]
> **L**ogstash **l**eva, **E**lasticsearch **e**stoca, **K**ibana mostra.

> [!PEGADINHA]
> A banca troca os papéis: "Kibana coleta" ou "Logstash cria painéis" está errado.

## 4. Prometheus e Grafana

**O que é:** a dupla mais comum para **métricas**.

| | **Prometheus** | **Grafana** |
|---|---|---|
| Papel | **Coleta e guarda** métricas | **Mostra** em painéis e alerta |
| Detalhe | **Busca** os dados (*pull*) em `/metrics`; consulta em **PromQL** | Aceita **muitas fontes** |

| Tipo de métrica | Exemplo |
|---|---|
| ***Counter*** | Só **cresce**: total de requisições |
| ***Gauge*** | **Sobe e desce**: memória em uso |
| ***Histogram*** | **Distribuição**: tempos de resposta |

**OpenTelemetry** é o padrão aberto para **gerar e enviar** logs, métricas e *traces*. **Jaeger** e **Tempo** guardam *traces*.

> [!PEGADINHA]
> OpenTelemetry **não armazena** nem mostra dados. Ele padroniza a coleta, para trocar de ferramenta sem refazer o código.

## 5. Os quatro sinais e o SLO

**O que é:** o que medir e qual meta cumprir.

Os **quatro sinais de ouro** (Google SRE): **latência**, **tráfego**, **erros** e **saturação**.

| Sigla | É | Exemplo |
|---|---|---|
| **SLI** | O **indicador** medido | 99,95% das requisições com sucesso |
| **SLO** | O **objetivo** interno | 99,9% |
| **SLA** | O **acordo** com o cliente, com penalidade | 99,5% |

***Error budget***: com SLO de 99,9%, sobra **0,1%** para falhar, cerca de 43 minutos por mês. Acabou? A prioridade passa a ser estabilidade.

> [!DECORE]
> SL**I** **i**ndica. SL**O** é **o**bjetivo. SL**A** é **a**cordo.

> [!ATENCAO]
> Logs não devem guardar senha, cartão ou dado pessoal sem necessidade. Vazamento de log também é incidente da LGPD.

# Questões

### FCC 2025 | Prefeitura de São Paulo, Analista de Planejamento e Desenvolvimento Organizacional, TIC, questão 76

A equipe de TI de uma prefeitura está desenvolvendo um painel para monitoramento de indicadores de serviços públicos, como saúde, educação e segurança. O objetivo é disponibilizar um *dashboard* que integre múltiplas fontes de dados, permita atualizações em tempo real e possibilite a criação de alertas para situações críticas. Como a equipe optou pelo uso da ferramenta Grafana, a configuração que atende aos requisitos de atualização em tempo real e criação de alertas é

(A) conectar o Grafana a uma base de dados relacional (como MySQL) e configurar atualizações e criação de alertas a cada 5 minutos.
(B) configurar o Grafana para importar relatórios gerados no Tableau e emitir alertas em intervalos regulares.
(C) utilizar o Grafana com uma fonte de dados, como o Prometheus, para habilitar atualização em tempo real e criar alertas.
(D) usar o Grafana para se conectar diretamente a arquivos CSV, permitindo atualizações manuais dos *dashboards* com base nos dados obtidos em tempo real.
(E) configurar o Grafana para trabalhar com o Power BI *Embedded* para emitir alertas e atualizações em tempo real.
Gabarito: C
Comentário: a dupla clássica: Prometheus coleta e Grafana mostra. "A cada 5 minutos" (A) e "manuais" (D) negam o tempo real.

### FCC 2025 | TRT 15ª Região, Analista Judiciário, Tecnologia da Informação, questão 49

Um Analista de um Tribunal Regional do Trabalho está configurando o *Elastic Stack* (Elasticsearch, Logstash e Kibana) integrado ao AWS para coletar, indexar e analisar *logs* de serviços da AWS, como *CloudTrail* e *CloudWatch*. A sequência de ações que ele deve utilizar para configurar o *pipeline* de dados e realizar a análise dos *logs* é

(A) utilizar o Kibana para coletar *logs* diretamente do AWS *CloudTrail*, o Logstash para visualizar os *logs* e o Elasticsearch para criar *dashboards*.
(B) configurar o Elasticsearch para coletar os *logs* diretamente do AWS *CloudWatch*, usar o Kibana para transformar os dados em *pipelines* e o Logstash para criar relatórios.
(C) usar o Kibana para indexar os *logs* do AWS *CloudTrail*, enviar os dados para o Logstash e armazená-los no Elasticsearch.
(D) configurar o Logstash para ingerir *logs* do AWS *CloudTrail* e *CloudWatch*, enviar os dados para o Elasticsearch para armazenamento e realizar a análise visual dos *logs* com Kibana.
(E) configurar o Elasticsearch para ingerir dados de *logs* e usar o Logstash para criar *dashboards* customizados.
Gabarito: D
Comentário: Logstash ingere, Elasticsearch armazena, Kibana mostra. As outras trocam os papéis.

### FCC 2022 | TRT 22ª Região, Analista Judiciário, Tecnologia da Informação, questão 45

Considere o código abaixo presente em um arquivo de configuração criado por um analista, que especifica qual *plug-in* será utilizado em determinado contexto e as configurações deste *plug-in*.

```text
input {
  stdin { }
}
output {
  elasticsearch { hosts => ["localhost:9200"] }
}
```

As configurações mostram que, quando esse arquivo for lido, será gerada uma saída para o Elasticsearch. Trata-se de um arquivo de configuração do

(A) Kibana.
(B) Rancher.
(C) Jenkins.
(D) Logstash.
(E) ElasticData.
Gabarito: D
Comentário: os blocos `input` e `output` são a assinatura do Logstash. Ele lê de um lado e envia para o outro.

### Inédita

Uma transferência passa por seis microsserviços e, em alguns casos, leva 5 segundos. A equipe precisa descobrir em qual serviço o tempo é gasto. O recurso mais adequado é

(A) o rastreamento distribuído (*traces*).
(B) a métrica de uso de disco.
(C) o log de acesso do *gateway*, isoladamente.
(D) o inventário de servidores.
(E) o relatório mensal de disponibilidade.
Gabarito: A
Comentário: o *trace* mostra o tempo de cada trecho da mesma requisição. O log do *gateway* (C) só mostra a duração total.

### Inédita

Considerando os tipos de métricas do Prometheus, a quantidade de memória em uso em um servidor, que aumenta e diminui, deve ser representada por

(A) *counter*.
(B) *trace*.
(C) *span*.
(D) *log*.
(E) *gauge*.
Gabarito: E
Comentário: sobe e desce: *gauge*. O *counter* só cresce, como o total de requisições atendidas.

### Inédita

Um serviço tem como meta interna que 99,9% das requisições tenham sucesso no mês. O contrato com o cliente prevê desconto se o índice ficar abaixo de 99,5%. Esses valores são, respectivamente,

(A) SLA e SLI.
(B) SLO e SLA.
(C) SLI e SLO.
(D) SLA e SLO.
(E) *error budget* e SLI.
Gabarito: B
Comentário: meta interna é SLO. Contrato com penalidade é SLA. O valor medido de fato seria o SLI.
