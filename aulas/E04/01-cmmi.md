---
topico: 744bc3f299917c97
menu: CMMI-DEV v2.0
titulo: CMMI-DEV v2.0: maturidade, capacidade e áreas de prática
---
## O que focar

1. **Maturidade × capacidade:** uma mede a organização, a outra mede uma área.
2. **As quatro categorias:** *Doing*, *Managing*, *Enabling* e *Improving*.
3. **Em que categoria fica cada área de prática.** A FCC cobrou essa estrutura em 2023 e em 2025.

## 1. O que é o CMMI

**O que é:** um modelo de boas práticas que mostra o quanto os processos de uma organização são organizados e como melhorá-los. **CMMI-DEV** é a visão voltada para desenvolvimento.

A versão 2.0 é de 2018. O que mudou em relação à 1.3:

| Versão 1.3 | Versão 2.0 |
|---|---|
| Área de **processo** | Área de **prática** (*Practice Area*) |
| Modelos separados (DEV, SVC, ACQ) | **Um modelo** com visões |
| Práticas genéricas | Viraram as áreas **Governança** e **Infraestrutura de Implementação** |

> [!PEGADINHA]
> O CMMI diz **o que** fazer, não **como**. Ele não obriga a usar cascata nem proíbe Scrum.

## 2. Níveis de maturidade

**O que é:** a nota da **organização**, obtida com um conjunto de áreas definido pelo modelo.

| Nível | Nome | Ideia central |
|---|---|---|
| **1** | Inicial | Imprevisível, depende de heróis |
| **2** | Gerenciado | Organizado **por projeto** |
| **3** | Definido | Padrão para a **organização toda** |
| **4** | Gerenciado Quantitativamente | Controlado com **estatística** |
| **5** | Em Otimização | **Melhoria contínua** |

A versão 2.0 também descreve o nível **0, Incompleto**: o trabalho pode nem ser concluído.

> [!DECORE]
> 2 = projeto. 3 = organização. 4 = números. 5 = melhoria contínua.

> [!PEGADINHA]
> "Processo padrão da organização" é nível **3**, não 2. No 2, cada projeto pode trabalhar do seu jeito, desde que planejado e acompanhado.

## 3. Níveis de capacidade

**O que é:** a nota de **uma área de prática** de cada vez. Vai de **0 a 3**.

| | **Maturidade** | **Capacidade** |
|---|---|---|
| Avalia | A organização | Uma área de prática |
| Escala | 1 a 5 (mais o 0) | 0 a 3 |
| Quem escolhe as áreas | O modelo | A organização |

> [!EXEMPLO]
> Um banco quer melhorar só o planejamento dos projetos. Ele busca nível de **capacidade** na área *Planning*. Se quiser uma classificação geral, busca nível de **maturidade**.

## 4. Categorias e áreas

**O que é:** o modelo é organizado em camadas: **categoria** → **área de capacidade** → **área de prática**.

| Categoria | Do que trata | Áreas de prática (visão DEV) |
|---|---|---|
| ***Doing*** (Fazer) | Produzir, comprar e entregar | Requisitos, Verificação e Validação, Garantia da Qualidade, Revisão por Pares, Solução Técnica, Integração do Produto, Fornecedores |
| ***Managing*** (Gerenciar) | Planejar o trabalho e as pessoas | Estimativa, Planejamento, Monitoramento e Controle, Riscos e Oportunidades, Treinamento |
| ***Enabling*** (Habilitar) | Apoiar as decisões e proteger a integridade | Análise Causal, Análise de Decisão, Gerência de Configuração |
| ***Improving*** (Melhorar) | Melhorar processos e desempenho | Governança, Infraestrutura, Gerência de Processos, Ativos de Processo, Desempenho e Medição |

> [!DECORE]
> *Engineering & Developing Products* (**EDP**) = **Solução Técnica + Integração do Produto**.

> [!PEGADINHA]
> **Revisão por Pares** parece engenharia, mas fica em *Ensuring Quality* (garantir a qualidade), junto com Requisitos e Verificação e Validação.

# Questões

### FCC 2023 | TRT 15ª Região, Analista Judiciário, Tecnologia da Informação, questão 51

Considere, por hipótese, que o Analista de um Tribunal Regional do Trabalho está estudando o *Capability Maturity Model Integration* (CMMI-DEV v2.0) para uma apresentação à diretoria do órgão. Ele verificou que o modelo possui Áreas de Categoria (*Category Areas*). Uma dessas áreas é *Doing* (fazer, fazendo), que

(A) envolve áreas que se concentram no desenvolvimento, gestão e melhoria de processos e ativos relacionados, com foco principal na melhoria do desempenho organizacional.
(B) abrange áreas relacionadas à análise de causas, tomada de decisão, manutenção da integridade do produto e comunicação com *stakeholders*.
(C) abrange áreas relacionadas à produção, compra e entrega de soluções de alta qualidade.
(D) inclui áreas relacionadas à capacidade de planejar e gerenciar o trabalho e a força de trabalho.
(E) envolve áreas que se concentram em capacitação de equipes, melhoria e inovação tecnológica dos produtos.
Gabarito: C
Comentário: *Doing* é produzir, comprar e entregar. As outras descrevem as categorias vizinhas: A é *Improving*, B é *Enabling* e D é *Managing*.

### FCC 2025 | TRT 15ª Região, Analista Judiciário, Tecnologia da Informação, questão 55

A equipe de desenvolvimento de um Tribunal Regional do Trabalho está se orientando pelo CMMI-DEV v2.0 para melhorar a maturidade dos processos de desenvolvimento. Uma das Analistas de TI verificou, corretamente, que a área de capacidade (*Capability Area*) *Engineering & Developing Products* (EDP) inclui as áreas de prática (*Practices Areas*)

(A) *Technical Solution* e *Peer Review*.
(B) *Estimating*, *Planning* e *Product Integration*.
(C) *Technical Solution* e *Product Integration*.
(D) *Process Quality Assurance*, *Risk and Oportunity Management* e *Process Management*.
(E) *Monitor and Control* e *Governance*.
Gabarito: C
Comentário: EDP reúne só duas áreas: Solução Técnica e Integração do Produto. *Peer Review* (A) fica em *Ensuring Quality*; *Estimating* e *Planning* (B) ficam em *Managing*.

### FCC 2014 | TJ-AP, Analista Judiciário, TI, Desenvolvimento de Sistemas, questão 51

A lista de empresas certificadas CMMI do Brasil aponta 91 empresas, um número 25% menor do que em 2011, quando havia 122 empresas brasileiras. De acordo com o nível de maturidade, há o seguinte cenário:

| País | Nível 2 | Nível 3 | Nível 4 | Nível 5 | Total |
|---|---|---|---|---|---|
| Brasil | 39 | 42 | 2 | 8 | 91 |

As duas empresas com maturidade 4 estão no nível

(A) Gerenciado, em que processos básicos de gerenciamento de projeto são estabelecidos para controle de custos, prazos e escopo. A disciplina de processo permite repetir sucessos de projetos anteriores em aplicações similares.
(B) Quantitativamente Gerenciado, em que métricas detalhadas dos processos e dos projetos são coletadas. Tanto os processos como os projetos são quantitativamente compreendidos e controlados.
(C) Definido, em que um processo composto por atividades de gerenciamento e engenharia é documentado, padronizado e integrado em um processo padrão da organização.
(D) Repetível, em que o processo é caracterizado como sendo imprevisível e ocasionalmente caótico. Poucos processos são definidos e o sucesso depende de esforços individuais e, muitas vezes, heroicos.
(E) Em otimização, em que a melhoria contínua do processo é estabelecida por meio de sua avaliação quantitativa, e da implantação planejada e controlada de tecnologias e ideias inovadoras.
Gabarito conferido: B
Comentário: nível 4 é o do controle com números. A letra A descreve o nível 2, a C o nível 3 e a E o nível 5. A letra D descreve, na verdade, o nível 1.

### Inédita

Uma instituição financeira quer melhorar apenas as suas práticas de Estimativa e de Planejamento, escolhidas por ela mesma, sem buscar uma classificação da organização como um todo. No CMMI-DEV v2.0, o resultado adequado a esse objetivo é expresso em níveis de

(A) maturidade, de 1 a 5.
(B) maturidade, de G a A.
(C) desempenho, de 1 a 3.
(D) capacidade, de 0 a 3.
(E) capacidade, de 1 a 5.
Gabarito: D
Comentário: melhorar áreas escolhidas, uma a uma, é **capacidade**, de 0 a 3. A escala de G a A (B) é do MPS.BR.

### Inédita

Uma organização definiu processos padrão, e todos os projetos os adaptam seguindo as diretrizes da empresa. Ela ainda não usa técnicas estatísticas para controlar o desempenho. No CMMI-DEV v2.0, essa descrição corresponde ao nível de maturidade

(A) 3, Definido.
(B) 2, Gerenciado.
(C) 1, Inicial.
(D) 4, Gerenciado Quantitativamente.
(E) 5, Em Otimização.
Gabarito: A
Comentário: processo padrão da organização, adaptado por projeto, é nível 3. Sem estatística, ainda não chegou ao 4.
