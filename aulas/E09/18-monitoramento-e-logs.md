---
topico: 8e4b7dc4093ec597
menu: Monitoramento e logs
titulo: Zabbix, Prometheus, Grafana, ELK e Fluentd
---
## O que focar

1. **O papel de cada ferramenta:** quem coleta, guarda e mostra.
2. **Prometheus:** modelo *pull* e `rate()`.
3. **Zabbix:** item, *trigger* e *proxy*.

## 1. Quem faz o quê

**O que é:** as bancas trocam os papéis entre as ferramentas.

| Ferramenta | Coleta | Guarda | Mostra | Trata de |
|---|---|---|---|---|
| **Zabbix** | Sim | Sim | Sim | Infraestrutura |
| **Prometheus** | Sim | Sim | Básico | **Métricas** |
| **Grafana** | **Não** | **Não** | **Sim** | Painéis de várias fontes |
| **Elasticsearch** | Não | **Sim** e **busca** | Não | **Logs** |
| **Logstash** | **Sim** e **transforma** | Não | Não | Logs |
| **Kibana** | Não | Não | **Sim** | O que está no Elasticsearch |
| **Fluentd** | **Sim** e encaminha | Não | Não | Logs |

- **Métrica** é número ao longo do tempo: "CPU em 80%".
- **Log** é o registro de um acontecimento: "Falha de login às 10h02".

## 2. Zabbix

**O que é:** monitoramento completo de servidores, rede e aplicações.

| Peça | Função |
|---|---|
| **Item** | **O que** medir |
| ***Trigger*** | **Condição** de problema: "CPU acima de 90%" |
| **Ação** | O que **fazer**: avisar, executar comando |
| **Template** | Pacote pronto de itens e triggers |
| **Agente** | Roda na máquina monitorada |
| ***Proxy*** | Coleta em um **local remoto** e envia ao servidor |

| Agente | Quem começa a conversa |
|---|---|
| **Passivo** | O **servidor** pergunta (porta 10050) |
| **Ativo** | O **agente** envia (porta 10051 do servidor) |

Também monitora **sem agente**: SNMP, HTTP, ping.

## 3. Prometheus

**O que é:** banco de **séries temporais** que **busca** as métricas.

```text
Aplicação /metrics <--pull-- Prometheus --> Alertmanager --> aviso
                                  |
                               Grafana
```

- ***Pull*:** ele **vai buscar** em `/metrics`, de tempos em tempos.
- ***Exporter*:** expõe métricas de quem não fala Prometheus, como o Linux.
- **Pushgateway:** para tarefas **curtas**, que terminam antes da coleta.
- **PromQL:** a linguagem de consulta.

| Função | Calcula |
|---|---|
| **`rate(x[5m])`** | **Média por segundo** na janela toda: suave |
| `irate(x[5m])` | Só os **dois últimos** pontos: nervoso |
| `increase(x[5m])` | **Total** que cresceu na janela |

| Tipo de métrica | Comportamento |
|---|---|
| ***Counter*** | **Só sobe** (requisições) |
| ***Gauge*** | **Sobe e desce** (memória) |
| ***Histogram*** | Distribui em **faixas** (tempo de resposta) |

> [!DECORE]
> Contador pede **`rate`**. Medidor que sobe e desce se lê direto.

## 4. ELK e Fluentd

**O que é:** a linha de montagem dos logs.

```text
Servidores -> Beats -> Logstash -> Elasticsearch -> Kibana
              coleta   transforma  indexa e busca   mostra
```

- **Elasticsearch:** motor de busca distribuído, feito sobre o **Apache Lucene**. Porta **9200** e arquivo `elasticsearch.yml`.
- **Logstash:** três etapas: ***input*, *filter*, *output***. O filtro **grok** extrai campos do texto.
- **Kibana:** porta **5601**.
- **Fluentd:** coletor da **CNCF**, comum em **Kubernetes**. O **Fluent Bit** é a versão leve. No lugar do Logstash, forma o **EFK**.

> [!PEGADINHA]
> **Logstash** transforma, **Elasticsearch** indexa e **Kibana** mostra. A prova adora embaralhar essa ordem.

## 5. Sinais de ouro

**O que é:** as quatro medidas que o Google recomenda para qualquer serviço.

| Sinal | Pergunta |
|---|---|
| **Latência** | Quanto **demora**? |
| **Tráfego** | Quanta **demanda**? |
| **Erros** | Quantos **falham**? |
| **Saturação** | Quão **cheio** está? |

> [!EXEMPLO]
> Alerta bom aponta o que o cliente sente: "5% dos Pix falhando". CPU em 80%, sozinha, pode não ser problema nenhum.

# Questões

### FGV 2026 | Dataprev, Analista de TI, Arquitetura, Engenharia e Sustentação Tecnológica, questão 69

Rodrigo é analista de infraestrutura do DATAPREV e está à frente da implementação do ELK Stack, com o objetivo de unificar a gestão de logs dos sistemas sob sua responsabilidade. O projeto visa estruturar dashboards interativos e configurar alertas em tempo real, transformando dados brutos em inteligência operacional para reduzir o tempo médio resolução de incidentes. Com base no exposto e nos seus conhecimentos sobre o ELK, assinale a afirmativa correta.

(A) O Kibana é um mecanismo distribuído de pesquisa e analytics desenvolvido com base no Apache Lucene.
(B) O Logstash oferece gráficos e relatórios intuitivos que você pode usar para navegar interativamente por grandes quantidades de dados de log.
(C) O Logstash é uma ferramenta de ingestão de dados de código aberto que permite coletar dados de várias fontes, transformá-los e enviá-los ao destino desejado.
(D) Na pilha ELK, o Elasticsearch ingere, transforma e envia os dados ao destino correto; o Logstash indexa, analisa e pesquisa os dados ingeridos; e o Kibana exibe os resultados da análise.
(E) O Elasticsearch é uma ferramenta de visualização e exploração de dados usada para log e analytics de séries temporais, monitoramento de aplicações e casos de uso de inteligência operacional. Ele oferece recursos poderosos e fáceis de usar, como histogramas, gráficos de linhas, gráficos de pizza, mapas de calor e suporte geoespacial integrado.
Gabarito: C
Comentário: o Logstash coleta, transforma e envia. A letra A descreve o Elasticsearch, a B descreve o Kibana e a D troca os papéis.

### FGV 2026 | Dataprev, Analista de TI, Arquitetura, Engenharia e Sustentação Tecnológica, questão 62

Durante a fase de homologação de uma nova plataforma distribuída da DATAPREV, a equipe de Engenharia de Confiabilidade de Site (SER) configurou a coleta de algumas métricas para avaliar o comportamento dos microsserviços sob alta demanda. Ao analisar o painel de monitoramento durante um pico de requisições, o analista observou dois comportamentos críticos no ecossistema: uma métrica indicava que a fila de requisições pendentes na aplicação havia atingido o limite máximo, resultando no enfileiramento excessivo de jobs e na degradação da memória do sistema, indicando o quão ocupado estava o recurso restritivo em relação à sua capacidade máxima. Outra métrica registrava uma medição quantitativa direta da demanda do sistema, contabilizada em termos de transações bancárias por segundo (TPS) nos microsserviços de back-end. De acordo com os Golden Signals (Sinais de Ouro) utilizados no Google SER, as duas métricas observadas correspondem, respectivamente, aos sinais de

(A) utilização e latência.
(B) saturação e tráfego.
(C) saturação e erros.
(D) capacidade e demanda.
(E) utilização e tráfego.
Gabarito: B
Comentário: fila cheia e recurso no limite é saturação. Transações por segundo medem a demanda, ou seja, tráfego.

### FGV 2026 | MPE-ES, Agente Especializado, Analista de Segurança da Informação, questão 30

Em um ambiente de microsserviços, uma aplicação expõe a métrica:

```text
http_requests_total{job="api", instance="10.0.0.5:8080", method="GET", code="500"}
```

A equipe deseja calcular, no Prometheus, a taxa média por segundo de crescimento dessa métrica ao longo dos últimos 5 minutos, suavizada ao longo da janela de tempo completa, para alimentar um painel de erro no Grafana.

Assinale a opção que apresenta a expressão em PromQL conceitualmente mais adequada para esse objetivo.

(A) delta(http_requests_total[5m])
(B) rate(http_requests_total[5m])
(C) irate(http_requests_total[5m])
(D) avg_over_time(http_requests_total[5m])
(E) count_over_time(http_requests_total[5m])
Gabarito: B
Comentário: `rate` dá a média por segundo em toda a janela. O `irate` olha só os dois últimos pontos, e o `delta` é para gauge, não para contador.

### FCC 2022 | TRT 22ª Região, Técnico Judiciário, Tecnologia da Informação, questão 33

Um Técnico, em uma máquina Linux com autorização e configurações ideais, fez a seguinte alteração no arquivo:

```yaml
# ---------------- Network --------------------------
# Set the bind address to a specific IP (IPv4 or IPv6):
# network.host: localhost
```

Usando esse arquivo adequado, o Técnico especificou o localhost para que o Elasticsearch “escute” em todas as interfaces e IPs ligados. Para que esse ajuste seja validado, o Técnico deve salvar e fechar o arquivo

(A) kibanaadmin.yml
(B) htpasswd.users
(C) elasticsearch.yml
(D) elasticsearchadmin.yml
(E) elasticsearch.sh
Gabarito: C
Comentário: a configuração do Elasticsearch fica em `elasticsearch.yml`. É nele que se define o `network.host`.

### FCC 2025 | TRT 1ª Região, Analista Judiciário, Tecnologia da Informação, questão 48

O funcionamento do SNMP se baseia na comunicação entre agentes e gerentes. Um exemplo de gerente SNMP é o

(A) Logstash, que é uma ferramenta de busca e análise de dados baseado em índices Object Identifiers (OIDs).
(B) Elasticsearch, que é um mecanismo de coleta, processamento e envio de logs para os agentes SNMP.
(C) Grafana, que é uma ferramenta para visualização e análise de dados em tempo real, focada na emissão de alertas de segurança.
(D) Zabbix, que permite centralizar a coleta e análise de dados dos dispositivos de rede.
(E) Kibana, que é uma ferramenta de visualização de dados e dashboards com funcionalidade de análise automática de logs.
Gabarito: D
Comentário: o Zabbix consulta os agentes SNMP e centraliza os dados: é o gerente. As demais opções descrevem a ferramenta errada ou não falam SNMP.

### Inédita

O banco tem 300 agências com links instáveis. A equipe quer que os dados de cada região sejam coletados localmente, guardados durante a queda do link e enviados depois ao servidor central do Zabbix.

O componente indicado é o

(A) trigger.
(B) template.
(C) Alertmanager.
(D) Kibana.
(E) proxy do Zabbix.
Gabarito: E
Comentário: o proxy coleta no local, guarda e repassa ao servidor. O trigger só define a condição de problema.

### Inédita

Uma rotina em lote dura 15 segundos e termina antes de o Prometheus fazer a próxima coleta.

Para que suas métricas não se percam, deve-se usar

(A) o Pushgateway, que recebe e mantém as métricas até a coleta.
(B) o Grafana, que armazena as métricas da rotina.
(C) o Logstash, que converte métricas em gráficos.
(D) a função irate na consulta.
(E) o Kibana, com um índice por execução.
Gabarito: A
Comentário: o Prometheus busca os dados, e a tarefa curta não espera. Ela empurra para o Pushgateway, que fica disponível para a coleta.

### Inédita

Em um cluster Kubernetes, a equipe montou a pilha EFK: um agente coleta os logs dos containers e os encaminha, um motor indexa e busca, e uma interface mostra painéis.

Os três componentes são, nessa ordem,

(A) Elasticsearch, Fluentd e Kibana.
(B) Filebeat, Elasticsearch e Grafana.
(C) Kibana, Elasticsearch e Fluentd.
(D) Fluentd, Elasticsearch e Kibana.
(E) Fluentd, Prometheus e Kibana.
Gabarito: D
Comentário: no EFK, o F é o Fluentd, que substitui o Logstash. O Elasticsearch indexa e o Kibana mostra.

### Inédita

Um gerente pediu um painel único com métricas do Prometheus, dados do Zabbix e consultas a um banco PostgreSQL.

A ferramenta adequada é o

(A) Fluentd, por encaminhar eventos.
(B) Logstash, por ter filtros grok.
(C) Grafana, por ler várias fontes sem guardar os dados.
(D) Alertmanager, por agrupar avisos.
(E) Elasticsearch, por usar o Apache Lucene.
Gabarito: C
Comentário: o Grafana é feito para visualizar dados de várias fontes em um painel só. Ele não coleta nem guarda as métricas.
