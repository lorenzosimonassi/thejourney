---
topico: 7d2d1fe0f8b9cd34
menu: IDS e IPS
titulo: IDS, IPS e monitoramento de tráfego
---
## O que focar

1. **IDS alerta, IPS bloqueia.**
2. **Assinatura × anomalia.**
3. **De rede × de *host*.**

## 1. Detectar e prevenir

**O que é:** dois sistemas que analisam o tráfego em busca de ataques.

| | **IDS** | **IPS** |
|---|---|---|
| Ação | **Detecta e alerta** | **Detecta e bloqueia** |
| Posição | Recebe uma **cópia** do tráfego | ***Inline***: o tráfego **passa por ele** |
| Se errar | Alerta falso | Pode **derrubar tráfego legítimo** |
| Se parar | A rede continua | Pode **interromper** a rede |

```text
IDS:  internet ----+----> servidor
                   +-cópia-> IDS (alerta)

IPS:  internet --> IPS --> servidor
                   bloqueia aqui
```

> [!DECORE]
> I**D**S: ***D**etection*. I**P**S: ***P**revention*.

## 2. Rede e host

**O que é:** onde o sensor está.

| | **De rede** (NIDS) | **De *host*** (HIDS) |
|---|---|---|
| Vê | O tráfego do **segmento** | **Arquivos, processos e logs** de uma máquina |
| Dificuldade | Tráfego **criptografado** | Precisa ser instalado em **cada** máquina |

> [!PEGADINHA]
> "O **HIDS** analisa os pacotes da rede" está errado: isso é o **NIDS**.

## 3. Como detectam

**O que é:** os métodos de identificação.

| Método | Compara com | Ponto forte | Ponto fraco |
|---|---|---|---|
| **Assinatura** | **Ataques conhecidos** | Poucos falsos positivos | **Não vê** ataque novo |
| **Anomalia** | O **comportamento normal** | **Pega** ataque novo | Mais falsos positivos |
| **Diretiva** (política) | **Regras da organização** | Aplica a política | Exige configurar |
| **Análise de protocolo** | O uso **correto** do protocolo | Pega abuso do protocolo | Mais pesada |

> [!DECORE]
> **Assinatura** procura o **criminoso fichado**. **Anomalia** estranha o **comportamento**.

A assinatura pode olhar **um pacote** (correspondência de padrão) ou o **conjunto da conexão** (correspondência com **estado**).

## 4. Acertos e erros

**O que é:** as quatro situações possíveis.

| | Há ataque | Não há ataque |
|---|---|---|
| **Alertou** | Verdadeiro positivo | **Falso positivo** |
| **Não alertou** | **Falso negativo** | Verdadeiro negativo |

> [!PEGADINHA]
> O mais **perigoso** é o **falso negativo**: o ataque passou e ninguém soube. O falso **positivo** cansa a equipe.

## 5. Monitorar o tráfego

**O que é:** as formas de enxergar o que passa na rede.

| Ferramenta | Mostra |
|---|---|
| **tcpdump** e **Wireshark** | O **conteúdo** dos pacotes |
| **NetFlow** e **IPFIX** | O **resumo**: quem falou com quem e quanto |
| **Porta espelho** (SPAN) | Copia o tráfego do *switch* para o sensor |
| **Snort** e **Suricata** | IDS e IPS de código aberto |

> [!EXEMPLO]
> Servidor que sempre envia 2 GB por dia enviou 400 GB na madrugada. O **NetFlow** mostra o volume e o destino, mesmo com o conteúdo cifrado.

# Questões

### FCC 2025 | TRT 1ª Região, Analista Judiciário, Tecnologia da Informação, questão 45

Um Tribunal Regional do Trabalho precisa reforçar a segurança da informação em seus sistemas, garantindo a proteção dos dados processuais e a continuidade dos serviços digitais. A equipe de TI promoveu um debate sobre a utilização de um Sistema de Prevenção de Intrusão (IPS) comparando-o a outras soluções. Eles concluíram corretamente que o

(A) *Firewall* de borda substitui a necessidade de um IPS, pois sua função é suficiente para evitar todos os tipos de ataques e filtrar o tráfego malicioso antes que ele chegue aos servidores internos.
(B) *Sniffer* de Rede é uma ferramenta mais eficaz do que um IPS, pois permite capturar e analisar pacotes de dados sem causar impacto na latência da rede do Tribunal.
(C) IPS analisa o tráfego de rede em tempo real, identificando padrões suspeitos e bloqueando automaticamente atividades maliciosas antes que comprometam os sistemas do Tribunal, não sendo equivalente a um IDS, que apenas alerta sobre ameaças sem intervir ativamente.
(D) WAF (*Web Application Firewall*) analisa registros de eventos e detecta anomalias de segurança em tempo real, além de bloquear ataques automaticamente, sendo uma alternativa ao IPS.
(E) NAC (*Network Access Control*) é uma solução equivalente ao IPS, pois impede qualquer acesso não autorizado à rede do Tribunal, monitorando continuamente os dispositivos conectados.
Gabarito: C
Comentário: a resposta é a própria definição de IPS × IDS. As demais tratam ferramentas diferentes como substitutas.

### FGV 2026 | Dataprev, Analista de TI, Segurança Cibernética e Proteção de Dados, questão 70

Um engenheiro responsável pela segurança cibernética de uma sociedade empresária está analisando a utilização de mecanismos de detecção, prevenção e correlação de eventos de segurança no ambiente corporativo, avaliando, nesse contexto, as características de soluções HIDS, IPS e SIEM. Com relação a essas soluções, analise as afirmativas a seguir e assinale (V) para a verdadeira e (F) para a falsa.

( ) O HIDS monitora os segmentos de rede e analisa os pacotes que circulam pela infraestrutura em busca de padrões associados a ataques, emitindo alertas quando identifica atividades suspeitas.
( ) O IPS, por operar de forma inline, pode bloquear ou descartar conexões consideradas suspeitas, diferentemente de um IDS configurado exclusivamente para monitoramento passivo, cuja função principal é identificar e alertar sobre possíveis intrusões.
( ) O SIEM opera necessariamente de forma inline e substitui o IPS na função de bloquear ou descartar, em tempo real, o tráfego relacionado a eventos suspeitos.

As afirmativas são, respectivamente,

(A) V – V – V.
(B) V – V – F.
(C) V – F – F.
(D) F – V – F.
(E) F – F – V.
Gabarito: D
Comentário: a primeira descreve o **NIDS**. A segunda está correta. Na terceira, o SIEM reúne e correlaciona *logs*; ele não fica no caminho do tráfego.

### FCC 2022 | TRT 23ª Região, Analista Judiciário, Tecnologia da Informação, questão 26

Considere as situações abaixo.

I. Durante um período de tempo, o tráfego na rede do Tribunal foi observado e medido. Em certo dia houve um aumento muito grande no tráfego. O IPS identificou como ataque e realizou bloqueios, prevenindo a expansão de acessos indevidos.
II. Foi identificado o acesso de um colaborador do Tribunal, no meio da madrugada, fora do horário de trabalho rotineiro. O IPS bloqueou o acesso dessa pessoa ao sistema e notificou o administrador.

As situações I e II são, correta e respectivamente, exemplos de detecção

(A) por assinaturas e por vulnerabilidade.
(B) por anomalias e baseada em diretivas.
(C) baseada em análise de protocolos e em tempo real por tracking.
(D) em tempo real por tracking e por vulnerabilidade.
(E) baseada em diretivas e por assinaturas.
Gabarito: B
Comentário: a I comparou com o tráfego **normal** medido antes: anomalia. A II aplicou uma **regra** de horário: diretiva.

### FGV 2024 | TRF 1ª Região, Analista Judiciário, Segurança da Informação, questão 59

Um IPS identificou pacotes maliciosos por meio de escaneamento em busca de assinaturas de ataque no contexto de um conjunto de tráfego de dados, em vez de considerar apenas pacotes individuais. O método empregado denomina-se:

(A) bastião duplo em T;
(B) anomalia de tráfego;
(C) anomalia estatística;
(D) correspondência com estado;
(E) correspondência com padrão.
Gabarito: D
Comentário: "no **conjunto** do tráfego", e não em pacotes isolados: correspondência com **estado**. A letra E analisaria pacote a pacote.

### FCC 2018 | TRT 6ª Região, Analista Judiciário, Tecnologia da Informação, questão 62

O Analista especializado em Tecnologia da Informação escolheu pela instalação de um Sistema de Detecção de Intrusão baseado em rede (N-IDS) para utilizar no Tribunal Regional do Trabalho. A técnica de detecção implementada no N-IDS que verifica ataques nos protocolos da camada de transporte atua na detecção do ataque conhecido como

(A) força bruta.
(B) falsificação de endereço IP.
(C) Ping of Death.
(D) inundação de SYN.
(E) estouro de Buffer.
Gabarito: D
Comentário: a inundação de **SYN** abusa do TCP, que é da camada de **transporte**. O *Ping of Death* usa ICMP, da camada de rede.

### Inédita

Um ataque totalmente novo, sem registro em nenhuma base conhecida, tem mais chance de ser percebido por um sistema que usa detecção por

(A) assinatura.
(B) lista de IPs bloqueados.
(C) anomalia.
(D) senha forte.
(E) certificado digital.
Gabarito: C
Comentário: quem compara com o comportamento **normal** não precisa conhecer o ataque. A assinatura (A) depende de ele já estar catalogado.

### Inédita

Um IDS não gerou alerta durante uma invasão real, descoberta semanas depois. Esse resultado é classificado como

(A) falso negativo.
(B) falso positivo.
(C) verdadeiro positivo.
(D) verdadeiro negativo.
(E) anomalia estatística.
Gabarito: A
Comentário: havia ataque e o sistema disse que não: **falso negativo**. É o erro mais perigoso.
