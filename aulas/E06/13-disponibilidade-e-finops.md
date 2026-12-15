---
topico: c959ae0b6ae5a9f5
menu: Disponibilidade e FinOps
titulo: Governança, FinOps, escala, disponibilidade, RTO e RPO
---
## O que focar

1. **RTO × RPO:** tempo parado × dados perdidos.
2. **Zona × região:** o que cada uma protege.
3. **Elasticidade × escalabilidade**, horizontal × vertical.

## 1. Escalar

**O que é:** aumentar a capacidade para atender mais gente.

| | **Vertical** (*scale up*) | **Horizontal** (*scale out*) |
|---|---|---|
| Como | Máquina **maior** | **Mais** máquinas |
| Limite | O tamanho da maior máquina | Muito mais alto |
| Falha | Derruba **tudo** | Derruba **uma parte** |
| Exige | Às vezes, parada | Balanceador e aplicação **sem estado** |

- **Escalabilidade:** capacidade de **crescer**.
- **Elasticidade:** crescer **e encolher** rapidamente, conforme a demanda.

> [!EXEMPLO]
> *Black Friday*: o site sobe de 5 para 50 servidores e, na segunda, volta a 5. Isso é **elasticidade**.

> [!PEGADINHA]
> Pico **temporário** ou sazonal: **elasticidade**. Crescimento **permanente**: escalabilidade.

***Auto-scaling*** faz isso sozinho, por métrica (CPU acima de 70%), por agenda ou por previsão.

## 2. Zonas e regiões

**O que é:** como o provedor espalha seus *datacenters*.

```text
REGIÃO São Paulo               REGIÃO Virgínia
[ Zona A ] [ Zona B ] [ Zona C ]      ...
   perto: replicação síncrona
   <------- longe: replicação assíncrona ------->
```

| | **Várias zonas** | **Várias regiões** |
|---|---|---|
| Protege de | Queda de um ***datacenter*** | Desastre **regional** |
| Distância | Pequena, **baixa latência** | Grande |
| Replicação comum | **Síncrona**: RPO perto de zero | **Assíncrona**: pode perder segundos |
| Custo | Menor | **Maior** |

> [!DECORE]
> **Zona** = alta **disponibilidade**. **Região** = **desastre** e proximidade do usuário.

> [!PEGADINHA]
> Replicação **síncrona** entre regiões distantes deixa cada gravação lenta. Por isso, o comum entre regiões é a **assíncrona**.

## 3. Disponibilidade em números

**O que é:** o tempo máximo fora do ar em um ano.

| Disponibilidade | Parada por ano |
|---|---|
| 99% | Cerca de **3,7 dias** |
| 99,9% | Cerca de **8,8 horas** |
| 99,99% | Cerca de **53 minutos** |
| 99,999% | Cerca de **5 minutos** |

- **Em série**, um depende do outro: **multiplica** e piora. 99% × 99% ≈ 98%.
- **Em paralelo**, um substitui o outro: **melhora**. Dois de 99% ≈ 99,99%.

## 4. RTO e RPO

**O que é:** as duas metas de recuperação.

```text
último backup        desastre          voltou
     |------ RPO ------|------ RTO ------|
      dados perdidos      tempo parado
```

| Sigla | Pergunta | Para reduzir |
|---|---|---|
| **RPO** (*Recovery **Point** Objective*) | Quantos **dados** posso perder? | ***Backup* mais frequente** ou replicação |
| **RTO** (*Recovery **Time** Objective*) | Quanto **tempo** posso ficar parado? | Ambiente de reserva pronto, automação |

> [!DECORE]
> R**P**O = **p**erda de dados. R**T**O = **t**empo fora do ar.

| Estratégia | Custo | RTO |
|---|---|---|
| ***Backup* e restauração** | Menor | Horas |
| ***Pilot light*** | Baixo | Dezenas de minutos |
| ***Warm standby*** | Médio | Minutos |
| **Ativo-ativo** | **Maior** | Perto de zero |

> [!PEGADINHA]
> **Alta disponibilidade não é *backup*.** Se alguém apagar uma tabela, a réplica apaga também.

## 5. Governança

**O que é:** as regras para usar a nuvem com ordem, segurança e custo previsível.

- **Contas separadas** por área e ambiente.
- **Políticas automáticas:** "ninguém cria banco público". São os ***guardrails***.
- ***Tags*:** etiquetas de dono, projeto e centro de custo.
- **Menor privilégio** e registro de auditoria.

## 6. FinOps

**O que é:** a prática em que **tecnologia, finanças e negócio** dividem a responsabilidade pelo **valor** do gasto na nuvem.

| Fase | O que se faz |
|---|---|
| **Informar** (*Inform*) | Ver **quem gasta** e em quê |
| **Otimizar** (*Optimize*) | Reduzir **desperdício** |
| **Operar** (*Operate*) | Transformar em **rotina**, com metas |

| Forma de pagar | Para quê |
|---|---|
| **Sob demanda** | Uso imprevisível |
| **Reserva ou compromisso** | Uso **constante**, com desconto |
| ***Spot*** | Tarefa que **pode ser interrompida**; a mais barata |

***Rightsizing*** é ajustar o tamanho da máquina ao uso real.

> [!PEGADINHA]
> FinOps **não é** só cortar custos, nem tarefa só do financeiro. O objetivo é obter **mais valor** por real gasto.

# Questões

### FCC 2023 | TRT 15ª Região, Analista Judiciário, Tecnologia da Informação, questão 46

Para diminuir o ponto de recuperação (RPO) para um servidor de aplicação da rede local, contido no plano de recuperação de desastre, um Analista deve

(A) aumentar a quantidade máxima de tempo decorrida antes da conclusão da recuperação do servidor de aplicação após um desastre.
(B) migrar o servidor para nuvem.
(C) realizar o balanceamento de carga dos *links* de acesso a internet.
(D) aumentar o tempo médio entre a ocorrência e a detecção de falha.
(E) aumentar a frequência de *backup* para diminuir a quantidade de informação que é tolerável perder.
Gabarito: E
Comentário: RPO é perda de dados, e *backup* mais frequente a reduz. A letra A fala do RTO, e ainda o aumenta.

### FCC 2025 | TRT 6ª Região, Analista Judiciário, Tecnologia da Informação, questão 56

Uma equipe de Analistas reuniu-se para projetar a infraestrutura de uma aplicação na nuvem para garantir melhor *uptime* e continuidade dos negócios do Tribunal Regional de Trabalho. Ao discutirem o uso de múltiplas zonas de disponibilidade (AZs), múltiplas regiões de nuvem ou uma combinação de múltiplas regiões e múltiplas AZs por região, eles concluíram que a melhor estratégia seria utilizar

(A) uma única AZ em cada região, pois esta é a abordagem padrão para alta disponibilidade, tolerância a falhas e proteção contra desastres locais ao projetar pilhas de aplicações críticas para os negócios, ao mesmo tempo que mantém a integridade dos dados em replicações síncronas de baixa latência.
(B) várias regiões com distâncias geográficas pequenas entre si, para garantir proteção contra falhas regionais e permitir replicação assíncrona entre as regiões, aproveitando as maiores latências possíveis para minimizar a perda de dados.
(C) somente uma região com uma única zona de disponibilidade (AZ), devido ao menor custo e baixa latência de comunicação entre os recursos, garantindo uma solução simples e eficiente contra falhas de infraestrutura, como desastres em *data centers*.
(D) múltiplas regiões geograficamente distantes, pois essa configuração reduz significativamente o custo de latências, viabilizando o uso de replicação síncrona de dados entre as regiões.
(E) múltiplas AZs dentro de uma única região, visando alcançar RPO zero. Essa configuração protege contra a maioria dos tipos de falhas de infraestrutura e possui latência baixa o suficiente para replicação síncrona ou espelhamento de dados.
Gabarito: E
Comentário: zonas próximas permitem replicação **síncrona** e RPO zero. A D erra ao dizer que a distância **reduz** a latência.

### FCC 2025 | Prefeitura de São Paulo, Analista de Planejamento e Desenvolvimento Organizacional, TIC, questão 45

A Prefeitura de São Paulo está revisando sua infraestrutura de TIC para garantir maior continuidade, eficiência e resiliência nos serviços essenciais. Em um debate técnico relativo ao tema, um dos Analistas, com propriedade, afirmou que a

(A) implementação de redundância reduz falhas ao criar sistemas alternativos prontos para operar, sem impacto relevante nos custos operacionais ou na complexidade de gerenciamento. A melhor abordagem é a Redundância 3N, que oferece o mais alto nível de disponibilidade, pois combina os recursos de redundância N e 2N.
(B) escalabilidade horizontal (*scale-out*), que adiciona novos servidores para dividir a carga de trabalho, é uma solução eficiente para lidar com crescimentos imprevisíveis na demanda. Diferentemente da escalabilidade vertical, que aumenta os recursos de um único servidor, a horizontal melhora a resiliência, pois distribui o impacto de falhas em múltiplas unidades.
(C) alta disponibilidade depende exclusivamente de redundância física e do *failover* automático. Estes mecanismos dispensam o monitoramento contínuo, pois as falhas são automaticamente mitigadas pelos sistemas redundantes e ainda eliminam o *downtime* recorrente.
(D) resiliência é um conceito que se refere ao *backup* e à recuperação de dados, concentrando-se na criação de cópias de dados e na sua restauração em caso de perda, crucial para a continuidade dos negócios. A resiliência pode ser obtida por meio de tecnologias como *Resilient Array of Independent Disks* (RAID).
(E) instalação de múltiplos *data centers* em diferentes regiões garante, de forma automática, alta disponibilidade e resiliência, independentemente da configuração de *failover*, pois implementa a replicação de dados e oferece altas taxas de latência às aplicações em uso.
Gabarito: B
Comentário: mais servidores dividem a carga e o impacto das falhas. Desconfie de "sem impacto nos custos" (A), "dispensam o monitoramento" (C) e "de forma automática" (E).

### FGV 2024 | Dataprev, Analista de Processamento, questão 53

Uma empresa de *e-commerce* está se expandindo rapidamente e espera um aumento significativo no tráfego de seu site durante eventos sazonais, como a *Black Friday*. A equipe de TI está preocupada em garantir que o sistema possa lidar com picos de demanda sem interrupções, ao mesmo tempo em que se mantém eficiente durante períodos normais de operação. A característica da computação em nuvem que oferece a solução correta para essa situação é a

(A) Alta disponibilidade.
(B) Escalabilidade.
(C) Elasticidade.
(D) Recuperação de desastres.
(E) Agilidade.
Gabarito: C
Comentário: subir no pico **e voltar** no período normal. "Eficiente durante períodos normais" separa elasticidade de escalabilidade.

### FGV 2024 | Dataprev, Analista de Processamento, questão 54

Uma empresa de comércio eletrônico que atende clientes em todo o território nacional está expandindo rapidamente e busca migrar sua infraestrutura para a nuvem. A empresa tem como prioridade garantir alta disponibilidade, baixa latência, escalabilidade e recuperação de desastres, ao mesmo tempo em que precisa otimizar seus custos operacionais. Dado o contexto de operação nacional e os requisitos da empresa, a arquitetura de nuvem correta para essa organização é

(A) utilizar múltiplas regiões geográficas globais, com servidores distribuídos entre diferentes países, para garantir baixa latência para todos os clientes.
(B) implementar uma arquitetura com múltiplas zonas de disponibilidade dentro de uma única região, para garantir alta disponibilidade e recuperação de desastres sem a complexidade de múltiplas regiões.
(C) criar subscrições separadas para cada estado do país, com recursos isolados, garantindo uma melhor distribuição de carga em nível regional.
(D) distribuir os recursos entre várias regiões dentro do país, com uma política de escalabilidade automática, para atender a demanda em diferentes estados.
(E) escolher uma única zona de disponibilidade com alto desempenho, focando na redução de custos e aceitando possíveis riscos de indisponibilidade em caso de falha.
Gabarito: D
Comentário: clientes em todo o país, baixa latência **e** desastre levaram a banca a várias **regiões** nacionais. Compare com a questão do TRT 6: lá o foco era RPO zero, e a resposta foi várias **zonas**.

### Inédita

O plano de um sistema define RTO de 30 minutos e RPO de 5 minutos. Isso significa que, após um desastre,

(A) o serviço deve voltar em até 30 minutos, com perda máxima dos últimos 5 minutos de dados.
(B) o serviço deve voltar em até 5 minutos, com perda máxima de 30 minutos de dados.
(C) o *backup* deve ser feito a cada 30 minutos.
(D) a falha deve ser detectada em 35 minutos.
(E) o sistema pode parar 5 vezes por mês, por 30 minutos.
Gabarito: A
Comentário: **T** de tempo parado, **P** de perda de dados. A letra B inverte os dois. *Backup* a cada 30 minutos (C) descumpriria o RPO.

### Inédita

Sobre FinOps, é correto afirmar que

(A) é responsabilidade exclusiva da área financeira.
(B) consiste em proibir o uso de nuvem pública.
(C) elimina a necessidade de identificar os donos dos recursos.
(D) reúne tecnologia, finanças e negócio para obter mais valor do gasto em nuvem, nas fases informar, otimizar e operar.
(E) recomenda manter todas as máquinas no maior tamanho disponível.
Gabarito: D
Comentário: colaboração, dados e melhoria contínua. Sem *tags* e donos (C), nem dá para saber quem gasta.
