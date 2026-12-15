---
topico: 8fb5cb1fa6ee9d88
menu: SOC, SIEM e EDR
titulo: SOC, SIEM, EDR e correlação de logs
---
## O que focar

1. **SIEM × EDR × XDR × SOAR.** É a associação mais cobrada.
2. **Correlação:** juntar eventos de várias fontes.
3. **SOC:** pessoas, processos e tecnologia.

## 1. As quatro siglas

**O que é:** ferramentas que se completam.

| Sigla | Faz | Palavra-chave |
|---|---|---|
| **SIEM** | **Reúne e correlaciona *logs*** e gera alertas | "*Logs* de todas as fontes" |
| **EDR** | Vigia e responde **no *endpoint*** | "Isolar a máquina" |
| **XDR** | Amplia o EDR para **rede, e-mail, nuvem** | "Além do *endpoint*" |
| **SOAR** | **Automatiza** a resposta | ***Playbook*** |

> [!DECORE]
> **SIEM** enxerga. **EDR** cuida da **máquina**. **XDR** cuida de **tudo**. **SO**A**R** **o**rquestra a **r**esposta.

```text
firewall --+
servidores-+--> SIEM --alerta--> SOAR --> isola a máquina (EDR)
EDR -------+   correlaciona     playbook  bloqueia o IP (firewall)
```

> [!PEGADINHA]
> O SIEM **não bloqueia** tráfego nem fica no caminho da rede. Ele analisa e avisa.

## 2. Correlação de logs

**O que é:** ligar eventos que, **sozinhos**, parecem normais.

> [!EXEMPLO]
> 02h10: 40 senhas erradas para `maria`. 02h11: *login* com sucesso, de outro país. 02h15: 5 mil cadastros consultados. Cada linha é comum. Juntas, são uma invasão.

Para funcionar:
- **Relógios sincronizados** (NTP). Sem isso, a ordem dos fatos se perde.
- ***Logs* em local central e protegido:** o invasor tenta apagar os da máquina.
- **Formato padronizado** (normalização).
- **Tempo de guarda** definido.

> [!PEGADINHA]
> Mais alertas **não** significa mais segurança. O excesso causa **fadiga de alertas**, e o importante passa despercebido.

## 3. O SOC

**O que é:** o **centro de operações de segurança**: equipe, processos e ferramentas, em geral 24 horas por dia.

| Nível | Papel |
|---|---|
| **N1** | **Triagem** dos alertas |
| **N2** | **Investigação** |
| **N3** | **Caça a ameaças** e casos complexos |

> [!DECORE]
> **SOC** cuida de **segurança**. **NOC** cuida de **disponibilidade da rede**. **CSIRT** **responde** a incidentes.

## 4. Proteção de endpoints

**O que é:** ***endpoint*** é o aparelho do usuário ou o servidor.

| | **Antivírus** | **EDR** |
|---|---|---|
| Olha | **Arquivos** conhecidos | **Comportamento** contínuo |
| Ameaça sem arquivo | Costuma escapar | **Detecta** |
| Resposta | Remove o arquivo | **Isola** a máquina, investiga |

- ***Hardening*:** **reduzir a superfície de ataque**: desligar serviços, remover contas padrão, atualizar.
- **DLP:** impede a **saída** de dados sensíveis.
- **UEBA:** aprende o comportamento de **usuários** e aponta desvios.

## 5. Inteligência de ameaças

**O que é:** conhecer o adversário para se antecipar.

| Termo | É |
|---|---|
| **IoC** | **Sinal** de invasão: IP, *hash*, domínio |
| **TTP** | Táticas, técnicas e procedimentos do atacante |
| **MITRE ATT&CK** | **Base** de táticas e técnicas reais |
| **CVE** | Identificador de uma **vulnerabilidade** |

> [!DECORE]
> No ATT&CK, **tática** é o **porquê** (o objetivo) e **técnica** é o **como**.

# Questões

### FCC 2022 | TRT 23ª Região, Analista Judiciário, Tecnologia da Informação, questão 32

Considere que um Analista do Tribunal Regional do Trabalho foi solicitado a responder as seguintes perguntas: O que é XDR? Como o XDR difere do EDR? XDR é o mesmo que SIEM e SOAR? O Analista explicou que, no contexto do Tribunal Regional do Trabalho, essa ferramenta:

I. Coletaria, agregaria, analisaria e armazenaria grandes volumes de dados de log de todo o Tribunal. Embora capturasse dados de dezenas de fontes e sensores, ainda seria uma ferramenta analítica passiva que emitiria alertas. Outra plataforma resolveria os desafios desta ferramenta para detecção e resposta eficazes a ataques direcionados, incluindo análise de comportamento e inteligência de ameaças.
II. Ampliaria o escopo de detecção além dos endpoints, fornecendo detecção, análise e resposta em endpoints, redes, servidores, cloud workloads etc. A ferramenta coletaria e correlacionaria automaticamente dados em vários security vectors, agilizando a detecção de ameaças para que os analistas de segurança conseguissem agir antes que o escopo da ameaça se ampliasse.
III. Seria usada por equipes experientes de operações de segurança do Tribunal para construir e executar multi-stage playbooks que automatizariam ações em um ecossistema de soluções de segurança conectado por API. Esta solução seria mais complexa, mais cara e ainda requereria um SOC altamente maduro para implementar e manter integrações de parceiros do Tribunal.
IV. Forneceria ao Tribunal a capacidade de monitorar endpoints quanto a comportamentos suspeitos e registraria todas as atividades e eventos. Em seguida, correlacionaria as informações para fornecer contexto crítico para detectar ameaças avançadas e, finalmente, executaria atividades de resposta automatizada, como isolar um endpoint infectado da rede do Tribunal quase em tempo real.

As ferramentas de I a IV correspondem, correta e respectivamente, a

(A) SOAR – EDR – SIEM – XDR.
(B) SIEM – XDR – SOAR – EDR.
(C) SOAR – XDR – SIEM – EDR.
(D) EDR – SIEM – XDR – SOAR.
(E) SIEM – EDR – SOAR – XDR.
Gabarito: B
Comentário: I reúne *logs* e alerta (SIEM), II vai além do *endpoint* (XDR), III usa *playbooks* (SOAR) e IV isola o *endpoint* (EDR). Basta achar dois para responder.

### FGV 2026 | Dataprev, Analista de TI, Segurança Cibernética e Proteção de Dados, questão 51

O recurso de operações de segurança (SecOps) capaz de integrar diversas ferramentas de segurança (como firewall, SIEM e EDR) e padronizar o fluxo de triagem e contenção de incidentes por meio da execução de fluxos de trabalho pré-configurados (playbooks), corresponde ao

(A) Breach and Attack Simulation (BAS).
(B) Cloud Access Security Broker (CASB).
(C) Extended Detection and Response (XDR).
(D) User and Entity Behavior Analytics (UEBA).
(E) Security Orchestration, Automation and Response (SOAR).
Gabarito: E
Comentário: "fluxos pré-configurados (***playbooks***)" é SOAR. O XDR (C) detecta e responde, mas o destaque aqui é **integrar e automatizar**.

### FCC 2022 | TRT 22ª Região, Analista Judiciário, Tecnologia da Informação, questão 39

Com relação ao monitoramento e defesa da rede, o CIS Controls v8 indica como medida de segurança a centralização dos alertas de eventos de segurança em ativos corporativos para correlação e análise de log. Indica como melhor prática o uso de um recurso que inclui alertas de correlação de eventos definidos pelo fornecedor. Esse recurso é conhecido como

(A) Log Application Firewall (LAF).
(B) Network Intrusion Detection System (NIDS).
(C) Security Information and Event Management (SIEM).
(D) Endpoint Detection and Response (EDR).
(E) Network Intrusion Prevention System (NIPS).
Gabarito: C
Comentário: centralizar, correlacionar e analisar *logs*: **SIEM**. A sigla da letra A não existe.

### FCC 2025 | TRT 6ª Região, Analista Judiciário, Tecnologia da Informação, questão 41

Um Tribunal Regional do Trabalho detectou uma atividade anômala em seu sistema de controle de processos judiciais. A ação que deve ser priorizada para responder a este incidente usando SIEM, ajudando a mitigar o risco de forma eficaz, é

(A) enviar um *e-mail* para todos os funcionários informando sobre a anomalia.
(B) reiniciar todos os servidores relacionados ao controle de processos judiciais.
(C) analisar os *logs* de eventos correlacionados para identificar a origem da anomalia.
(D) desativar o sistema de controle de processos judiciais imediatamente.
(E) ativar a configuração de *firewall* de camada dupla no SIEM.
Gabarito: C
Comentário: primeiro **entender**, com os *logs* correlacionados. Reiniciar (B) pode apagar evidências, e SIEM não tem *firewall* (E).

### FGV 2024 | TRF 1ª Região, Analista Judiciário, Segurança da Informação, questão 67

Um Centro de Operações de Segurança (Security Operations Center – SOC) foi instituído em um órgão para manter o seu ambiente de Tecnologia da Informação (TI) seguro, estável e controlado. Uma das atribuições do SOC é monitorar os ativos, permitindo:

(A) executar ações previamente definidas para a manutenção de sua disponibilidade;
(B) identificar a causa raiz de lentidão e outros problemas que podem afetar o seu desempenho;
(C) enviar alertas para os responsáveis pelo tratamento de possíveis incidentes;
(D) correlacionar os dados coletados, identificando padrões anômalos de comportamento;
(E) cumprir os requisitos estabelecidos no SLA (Service Level Agreement).
Gabarito: D
Comentário: o enunciado fala em **monitorar os ativos**, e o ganho disso é achar padrões anômalos pela **correlação**. Enviar alertas (C) vem depois.

### Inédita

Uma estação de trabalho apresenta comportamento suspeito, sem nenhum arquivo malicioso conhecido. A ferramenta mais adequada para detectar o comportamento e **isolar a máquina** da rede é o

(A) antivírus por assinatura.
(B) SPF.
(C) NetFlow.
(D) RAID.
(E) EDR.
Gabarito: E
Comentário: o EDR observa o comportamento e responde no próprio *endpoint*. O antivírus por assinatura (A) procura arquivos conhecidos.

### Inédita

Ao investigar um incidente, a equipe percebeu que os registros do *firewall*, do servidor e do banco de dados tinham horários diferentes, o que impediu reconstruir a sequência dos fatos. O problema teria sido evitado com

(A) a sincronização dos relógios por NTP.
(B) o aumento da memória dos servidores.
(C) o uso de senhas mais longas.
(D) a troca do SIEM por um *proxy*.
(E) a exclusão diária dos *logs*.
Gabarito: A
Comentário: correlação depende de **tempo confiável**. Sem isso, não se sabe o que veio antes.

### Inédita

Remover serviços desnecessários, alterar senhas padrão e aplicar atualizações em um servidor antes de colocá-lo em produção são ações de

(A) *phishing*.
(B) *hardening*.
(C) *sandboxing*.
(D) balanceamento.
(E) pseudonimização.
Gabarito: B
Comentário: *hardening* é "endurecer" o sistema, reduzindo a **superfície de ataque**.
