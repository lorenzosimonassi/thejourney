---
topico: e6d75affb2b85a97
menu: BPMN
titulo: BPMN: desenho de processos de negócio
---
## O que focar

1. **Gateways:** exclusivo, paralelo e inclusivo. É o campeão de cobrança.
2. **Fluxo de sequência × fluxo de mensagem**, e pool × lane.
3. **Tipos de evento e de tarefa.**

## 1. O que é a BPMN

**O que é:** a notação padrão para **desenhar processos de negócio**, mantida pela OMG. Foi feita para ser entendida tanto pela área de negócio quanto pela de TI.

| Forma | Elemento | Representa |
|---|---|---|
| Círculo | **Evento** | Algo que **acontece** |
| Retângulo de cantos arredondados | **Atividade** | Trabalho a fazer |
| Losango | ***Gateway*** | Onde o caminho se divide ou se junta |
| Seta | **Fluxo** | A ligação entre os elementos |

> [!PEGADINHA]
> A BPMN serve para atividades **manuais e automáticas**. E o *gateway* é **losango**, nunca triângulo.

## 2. Gateways

**O que é:** os pontos de decisão ou de paralelismo.

| Símbolo | Nome | Ao dividir | Ao juntar |
|---|---|---|---|
| `X` ou vazio | **Exclusivo** (XOR) | Segue **um** caminho | Passa quando **um** chega |
| `+` | **Paralelo** (AND) | Segue **todos**, sem condição | Espera **todos** |
| `O` | **Inclusivo** (OR) | Segue **um ou mais** | Espera **os que foram ativados** |
| Círculo com pentágono | **Baseado em evento** | Segue o **evento** que ocorrer primeiro | |
| `*` | **Complexo** | Regra própria | Regra própria |

> [!DECORE]
> **X** = um. **+** = todos. **O** = um ou mais.

> [!PEGADINHA]
> O paralelo **não avalia condição**. Se o enunciado fala em "um, dois ou três documentos", é **inclusivo**.

## 3. Eventos

**O que é:** algo que começa, interrompe ou termina o processo.

| Borda do círculo | Posição |
|---|---|
| **Fina simples** | **Início** |
| **Dupla** | **Intermediário** |
| **Grossa** | **Fim** |

| Tipo (ícone) | Dispara quando |
|---|---|
| **Mensagem** (envelope) | Chega ou é enviada uma mensagem a um participante **específico** |
| **Sinal** (triângulo) | Há um aviso **para todos** que quiserem ouvir |
| **Temporizador** (relógio) | Chega uma hora ou passa um prazo |
| **Condicional** (folha com linhas) | Uma **condição de negócio** se torna verdadeira |
| **Erro** (raio) | Ocorre uma falha |

> [!DECORE]
> "Quando a quantidade atingir 1.000" → **condicional**. "Todo dia às 8h" → **temporizador**.

> [!PEGADINHA]
> Ícone **vazado** *recebe* (captura). Ícone **preenchido** *envia* (dispara).

## 4. Tarefas

**O que é:** a menor unidade de trabalho. O ícone no canto diz quem executa.

| Tipo | Quem faz |
|---|---|
| **Usuário** (*user*) | Pessoa **com** ajuda do sistema |
| **Manual** | Pessoa **sem** sistema |
| **Serviço** | O **sistema**, automaticamente |
| **Script** | O motor do processo executa um script |
| **Regra de negócio** | Um motor de regras decide |
| **Envio / Recebimento** | Manda ou aguarda mensagem |

Quando a atividade esconde um processo inteiro, ela é um **subprocesso**, marcado com um `+` na base.

> [!EXEMPLO]
> Gerente confere um documento em papel: **manual**. Gerente aprova na tela: **usuário**. Sistema consulta o CPF sozinho: **serviço**.

## 5. Pools, lanes e fluxos

**O que é:** a divisão de responsabilidades no desenho.

- **Pool (piscina):** um **participante**, como o banco ou o cliente.
- **Lane (raia):** uma divisão dentro da pool, como um setor.

| Fluxo | Linha | Onde usar |
|---|---|---|
| **De sequência** | **Contínua** | **Dentro** da mesma pool |
| **De mensagem** | **Tracejada** | **Entre** pools diferentes |
| **Associação** | Pontilhada | Ligar dados e anotações |

> [!PEGADINHA]
> O fluxo de sequência pode cruzar **lanes**, mas **nunca** pools. O de mensagem nunca é usado dentro da mesma pool.

# Questões

### FCC 2025 | TRT 1ª Região, Analista Judiciário, Tecnologia da Informação, questão 33

Considere os elementos BPMN a seguir: um losango com o símbolo `+` e um losango com o símbolo `X`.

Ao se aplicar os elementos da figura em um diagrama BPMN, o *gateway*

(A) Inclusivo é obrigatório sempre que um fluxo precisar de múltiplas tarefas ocorrendo ao mesmo tempo, pois é a melhor forma de modelar execuções simultâneas em BPMN.
(B) Paralelo Convergente, ao receber múltiplas entradas, dispara a saída assim que recebe qualquer uma delas, sem ter que esperar todas as entradas serem concluídas.
(C) Paralelo é utilizado para representar fluxos de atividades que ocorrem simultaneamente, sem a necessidade de condições para a tomada de decisão.
(D) Exclusivo (XOR) e o *gateway* Paralelo (OR) podem funcionar da mesma forma, pois ambos separam o fluxo em múltiplos caminhos alternativos.
(E) Paralelo e o *gateway* Exclusivo não podem ter mais de duas saídas ou duas entradas, pois o modelo limita a divisão e a junção dos fluxos a, no máximo, dois caminhos simultâneos, para que fiquem em conformidade com as portas lógicas aos quais correspondem.
Gabarito: C
Comentário: o paralelo ativa tudo, sem condição. Ao juntar, ele espera **todas** as entradas (B). E paralelo é AND, não OR (D).

### FCC 2019 | TJ-MA, Analista Judiciário, Analista de Sistemas – Desenvolvimento, questão 36

Considere um diagrama BPMN em que, após a atividade "Identificar documentação necessária", o *gateway* "Documentos necessários" leva a três atividades: "Anexar negativa civil", "Anexar negativa criminal" e "Anexar negativa de débitos". Em seguida, um segundo *gateway* leva à atividade "Analisar validade dos documentos".

No diagrama, o primeiro *gateway* "Documentos necessários" testará o resultado da atividade anterior. Se na execução da atividade "Identificar documentação necessária" o usuário tiver necessidade de um, dois ou três dos documentos requeridos, um ou mais fluxos será/serão executados.

O diagrama faz uso de um segundo *gateway* para convergir os fluxos criados. Isso garante que a atividade "Analisar validade dos documentos" só aconteça depois que os fluxos que tiverem sido iniciados pelo primeiro *gateway* terminem de ser executados, para então a atividade ser iniciada.

O primeiro e o segundo *gateways* são do tipo

(A) inclusivo.
(B) exclusivo.
(C) paralelo.
(D) baseado em evento.
(E) complexo.
Gabarito conferido: A
Comentário: "um ou mais fluxos" e "espera os que foram iniciados" são a definição do inclusivo. O paralelo executaria sempre os três. A figura da prova foi descrita em texto.

### FCC 2021 | TJ-SC, Analista de Sistemas, questão 49

Hipoteticamente, um dos requisitos de negócio do Tribunal de Justiça de Santa Catarina é que, quando a quantidade de casos processuais atinge o número 1.000 (mil), um alerta é disparado para o arquivo geral. Para modelar esse requisito em um diagrama BPMN 2.0, a tarefa que emite o alerta, desenhada pelo Analista de Sistemas, no diagrama BPMN 2.0, deve

(A) ser do tipo tarefa quantificada.
(B) iniciar a partir de um evento condicional.
(C) estar na sequência de um *gateway* inclusivo.
(D) estar na sequência de um *gateway* paralelo.
(E) iniciar a partir de um evento de sinal.
Gabarito: B
Comentário: o disparo depende de uma condição de negócio se tornar verdadeira. "Tarefa quantificada" (A) não existe na BPMN.

### FCC 2025 | TRT 15ª Região, Analista Judiciário, Tecnologia da Informação, questão 59

Um Tribunal Regional do Trabalho está desenvolvendo um novo sistema para gerenciar o processo de tramitação de ações trabalhistas para automatizar a distribuição de processos, agendar audiências, registrar decisões, gerar relatórios e fazer a integração com outros sistemas do judiciário. Durante a fase de modelagem dos processos de negócios, a equipe de TI cogitou utilizar a notação BPMN (*Business Process Model and Notation*) pensando em garantir uma visualização clara e eficiente dos fluxos de trabalho. Nessas circunstâncias, um dos Analistas apontou, sobre a utilização desse modelo, que ele

(A) não é adequado para representar processos com atividades de decisão complexas, como a avaliação das evidências e argumentos apresentados durante as audiências, pois ele não é capaz de modelar condições de negócios em profundidade.
(B) é ideal para modelar os fluxos de trabalho do sistema, pois permite representar de forma clara atividades, decisões, subprocessos, eventos e fluxos de trabalho, além de facilitar a comunicação entre os *stakeholders* do sistema judicial.
(C) deve ser utilizado exclusivamente para modelar processos automatizados, não sendo recomendado para processos judiciais que envolvem atividades manuais, como a análise de documentos ou decisões por parte de juízes e servidores.
(D) é ideal, mas deve ser usado apenas para modelar o fluxo de informações entre os sistemas envolvidos no TRT, como a integração com o banco de dados e sistemas externos, todavia não é recomendado para a modelagem dos processos manuais da tramitação de processos.
(E) é inadequado para modelar processos no contexto judicial, pois a notação não permite a inclusão de eventos e condições específicas exigidas pelas normas jurídicas e regulatórias que regem o Tribunal Regional do Trabalho.
Gabarito: B
Comentário: as outras restringem a BPMN com "exclusivamente", "apenas" ou "não permite". Ela tem tarefa manual, eventos e condições.

### Inédita

Em um diagrama BPMN, o cliente e o banco estão em pools diferentes. O cliente envia documentos ao banco. A ligação entre a tarefa do cliente e a do banco deve ser feita por

(A) fluxo de sequência, com linha contínua.
(B) associação, com linha pontilhada.
(C) *gateway* paralelo.
(D) fluxo de sequência, com linha tracejada.
(E) fluxo de mensagem, com linha tracejada.
Gabarito: E
Comentário: entre pools, só fluxo de mensagem, que é tracejado. O fluxo de sequência fica dentro de uma pool.

### Inédita

Em um processo de crédito modelado em BPMN, o analista usa a tela do sistema para aprovar a proposta, e em seguida o sistema registra o contrato sozinho, chamando um *web service*. As duas tarefas são, respectivamente, do tipo

(A) manual e *script*.
(B) manual e serviço.
(C) serviço e usuário.
(D) usuário e serviço.
(E) usuário e manual.
Gabarito: D
Comentário: pessoa com apoio do sistema é tarefa de **usuário**. Execução automática por um serviço é tarefa de **serviço**. Manual seria sem nenhum sistema.
