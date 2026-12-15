---
topico: 87b24f9b9f0cbc05
menu: Gestão de incidentes
titulo: Incidentes (ISO 27035-1 e NIST SP 800-61)
---
## O que focar

1. **Evento × incidente.**
2. **As cinco fases da ISO 27035-1**, em ordem.
3. **O que mudou no NIST:** Revisão 3 ligada ao **CSF 2.0**.

## 1. Evento e incidente

**O que é:** nem todo evento vira incidente.

| | **Evento** | **Incidente** |
|---|---|---|
| É | Ocorrência que **indica uma possível** violação ou falha | Um ou mais eventos que **podem causar dano** à organização |
| Exemplo | Cinco senhas erradas | A conta foi invadida |

> [!DECORE]
> Todo incidente vem de **evento**. Nem todo evento é **incidente**.

## 2. ISO/IEC 27035-1

**O que é:** os **princípios e o processo** de gestão de incidentes, em **cinco fases**.

| Fase | O que se faz |
|---|---|
| **1. Planejar e preparar** | Política, equipe, treinamento, testes |
| **2. Detectar e relatar** | Perceber e **registrar** o evento |
| **3. Avaliar e decidir** | **É incidente?** Qual a gravidade? |
| **4. Responder** | **Conter, erradicar, recuperar** |
| **5. Aprender lições** | **Melhorar** controles e plano |

> [!DECORE]
> A ordem conta a história: **preparo, percebo, decido, respondo, aprendo**.

| Parte | Trata de |
|---|---|
| **27035-1** | **Princípios e processo** |
| **27035-2** | **Planejar** e preparar a resposta |
| **27035-3** | **Operações** de resposta em TIC |

## 3. Conter, erradicar, recuperar

**O que é:** a ordem da resposta prática.

```text
Conter      isolar a máquina da rede
   |
Erradicar   remover o malware e fechar a falha
   |
Recuperar   restaurar do backup e vigiar
```

> [!PEGADINHA]
> **Recuperar antes de erradicar** traz o invasor de volta. E **desligar** a máquina pode **apagar evidências** da memória.

**Evidências:** coletar primeiro o que **some mais rápido** (memória) e registrar quem pegou, quando e como: a **cadeia de custódia**.

## 4. NIST SP 800-61

**O que é:** o guia de resposta a incidentes do NIST. A **Revisão 3**, de 2025, mudou o formato.

| | **Revisão 2** (2012) | **Revisão 3** (2025) |
|---|---|---|
| Modelo | **Ciclo de quatro fases** | **Funções do CSF 2.0** |
| Ideia | Processo da **equipe de resposta** | Parte da **gestão de riscos** de toda a organização |

As quatro fases da Revisão 2:
1. Preparação
2. Detecção e análise
3. Contenção, erradicação e recuperação
4. Atividade pós-incidente

> [!ATENCAO]
> O edital cita a **Revisão 3**. Se a questão trouxer "quatro fases", ela fala da **Revisão 2**.

## 5. As funções do CSF 2.0

**O que é:** as seis funções que organizam a Revisão 3.

| Função | Papel no incidente |
|---|---|
| **Governar** | Preparação: regras e papéis |
| **Identificar** | Preparação: ativos, riscos e **melhoria** |
| **Proteger** | Preparação: reduzir a chance |
| **Detectar** | **Resposta**: achar e analisar |
| **Responder** | **Resposta**: agir e conter |
| **Recuperar** | **Resposta**: restaurar |

> [!DECORE]
> **CSF 1.1** tem **5** funções. **CSF 2.0** tem **6**: entrou **Governar**.

A resposta envolve **muita gente**: liderança, TI, jurídico, comunicação, RH e donos dos processos. A **prioridade** vem do **risco**: criticidade, impacto e possibilidade de recuperação.

> [!PEGADINHA]
> Prioridade **não é ordem de chegada**.

# Questões

### FGV 2026 | Dataprev, Analista de TI, Segurança Cibernética e Proteção de Dados, questão 49

No passado, o tratamento de incidentes era realizado quase exclusivamente por especialistas da própria equipe de resposta a incidentes da organização. Hoje, embora esses especialistas continuem sendo fundamentais, a maioria das organizações reconhece, cada vez mais, que o sucesso de seus esforços de resposta a incidentes depende da participação de diversas partes internas e externas. Dessa forma, de acordo com a NIST SP 800-61 Rev. 3, assinale a opção que corresponde ao cargo que possui as seguintes responsabilidades: “supervisiona a resposta a incidentes, aloca recursos financeiros e pode deter autoridade decisória sobre ações de resposta de alto impacto, como a interrupção ou a reconstrução de serviços críticos.”

(A) Liderança.
(B) Relações públicas.
(C) Especialista jurídico.
(D) Engenheiro de software.
(E) Proprietário dos processos de negócios.
Gabarito: A
Comentário: libera **dinheiro** e decide parar serviços críticos: **liderança**. O dono do processo (E) ajuda a definir prioridades do negócio.

### FGV 2026 | Dataprev, Analista de TI, Segurança Cibernética e Proteção de Dados, questão 54

A equipe de resposta a incidentes da DATAPREV identificou, em curto intervalo de tempo, quatro incidentes de segurança. Como os recursos disponíveis são limitados, o coordenador precisa estabelecer critérios para definir a prioridade de tratamento desses incidentes. Para esse caso, de acordo com a NIST SP 800-61 Rev. 3, assinale a afirmativa correta.

(A) Os incidentes devem ser tratados preferencialmente na ordem cronológica de identificação, pois esse procedimento reduz o risco de atrasos injustificados.
(B) A priorização deve considerar exclusivamente a criticidade dos ativos afetados, pois esse fator é suficiente para determinar a severidade de qualquer incidente.
(C) A triagem, a priorização e a escalada dos incidentes devem ser baseadas em fatores de avaliação de risco, podendo considerar, entre outros, a criticidade dos ativos, o impacto funcional, o impacto sobre dados, o estágio da atividade observada, a caracterização do agente da ameaça e a recuperabilidade.
(D) A decisão sobre iniciar a recuperação deve ocorrer imediatamente após a declaração de um incidente, independentemente do impacto operacional que as atividades de recuperação possam causar.
(E) A organização deve priorizar primeiro os incidentes que apresentem maior complexidade técnica, ainda que seu impacto potencial seja menor.
Gabarito: C
Comentário: prioriza-se por **vários** fatores de risco. Desconfie de "exclusivamente" (B) e de "imediatamente, independentemente" (D).

### FCC 2022 | TRT 22ª Região, Analista Judiciário, Tecnologia da Informação, questão 37

Considere as fases abaixo, referentes a operações de notificação de incidentes, descritos na norma ABNT NBR ISO/IEC 27035-3:2021. Fase I: o evento de segurança de TIC detectado, que é um incidente em potencial, é relatado (geração de relatório de eventos) da fonte (pessoas, aviso de organização externa ou alerta do sistema) ao PoC (ponto de contato). Fase II: dependendo das características do incidente, vários tipos de geração de relatórios internos são incluídos como parte da geração de relatório de incidentes.

As fases I e II são, correta e respectivamente,

(A) operação de detecção de incidente e operação de geração de relatório de incidentes. As fases fazem parte da etapa de auditoria de incidentes.
(B) geração de indicadores de comprometimento (IoC) e geração de relatório de incidente interno. Todas fazem parte da etapa de consolidação de relatório de incidentes.
(C) operação de notificação de incidentes e geração de relatório de comprometimento (RoC). As duas fases fazem parte do processo de auditoria de incidentes.
(D) geração de indicadores de comprometimento (IoC) e geração de relatório de comprometimento (RoC). Todas fazem parte da etapa de geração de relatório de incidentes.
(E) operação de notificação de incidentes e geração de relatório de incidente interno. Todas fazem parte da etapa de geração de relatório de incidentes.
Gabarito: E
Comentário: a fase I é a **notificação** ao ponto de contato; a II, o relatório interno. Ambas pertencem à geração de **relatório** de incidentes.

### FGV 2024 | Dataprev, Analista de Processamento, questão 44

O NIST (National Institute of Standards and Technology) Cybersecurity Framework (versão 1.1) é amplamente utilizado como uma referência para fortalecer a segurança cibernética em organizações. Estruturado de forma a fornecer um guia adaptável para o gerenciamento de riscos, as funções do componente principal do framework, excluindo a camada de implementação e os perfis, são

(A) Governança, Auditoria, Resposta, Recuperação e Comunicação.
(B) Identificação, Proteção, Detecção, Resposta e Recuperação.
(C) Avaliação de Riscos, Proteção de Dados, Conformidade, Resposta a Incidentes e Recuperação.
(D) Planejamento, Proteção, Detecção, Mitigação e Recuperação.
(E) Classificação de Riscos, Proteção de Ativos, Monitoramento, Resposta e Recuperação.
Gabarito: B
Comentário: na versão **1.1**, são cinco funções. Se a questão citar a **2.0**, some **Governar**.

### FCC 2025 | Prefeitura de São Paulo, Analista de Planejamento e Desenvolvimento Organizacional, TIC, questão 48

Considere a notícia a seguir:

Em maio de 2017, o Serviço Nacional de Saúde (NHS) do Reino Unido foi severamente afetado pelo *ransomware* WannaCry. O ataque criptografou dados e exigiu resgates para liberar os sistemas, causando a interrupção de serviços em mais de um terço dos hospitais do NHS. Milhares de consultas e cirurgias foram canceladas, resultando em custos financeiros significativos.

Como integrante da equipe de analistas da área de saúde de uma Prefeitura Municipal, ao analisar o caso acima descrito, considerando a aplicação da ISO 22301 e visando a segurança dos dados do órgão, conclui-se que o impacto do ataque poderia ter sido minimizado ou até evitado se o órgão tivesse

(A) realizado auditorias regulares de conformidade legal para garantir o cumprimento das normas de atualização de dados.
(B) investido fortemente em modernização de sistemas de TI, principalmente quanto à automação e agilização de processos.
(C) mantido estabelecidos acordos com terceiros para fornecer serviços de recuperação de dados.
(D) realizado treinamento contínuo com a equipe de TI sobre as atualizações mais recentes dos *ransomwares*.
(E) criado um plano de resposta a incidentes com foco em recuperação de sistemas críticos e garantido a execução de *backups* regulares.
Gabarito: E
Comentário: plano de resposta e *backup* reduzem o **impacto**. A ISO 22301 trata da **continuidade de negócios**.

### Inédita

De acordo com a ISO/IEC 27035-1, a fase em que se determina se um evento relatado deve ser tratado como incidente de segurança é a de

(A) planejar e preparar.
(B) detectar e relatar.
(C) responder.
(D) avaliar e decidir.
(E) aprender lições.
Gabarito: D
Comentário: primeiro se relata o **evento**; depois se **avalia e decide** se ele é incidente.

### Inédita

Um servidor foi infectado por *ransomware* e a equipe já o isolou da rede. Antes de restaurar os dados do *backup*, ela deve

(A) ligar o servidor novamente à rede.
(B) remover o código malicioso e corrigir a falha explorada.
(C) apagar os *logs* do servidor.
(D) publicar a notícia do ataque nas redes sociais.
(E) encerrar o registro do incidente.
Gabarito: B
Comentário: conter, **erradicar** e só então recuperar. Sem corrigir a falha, o ataque se repete.
