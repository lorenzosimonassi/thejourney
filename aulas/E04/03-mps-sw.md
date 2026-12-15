---
topico: 1392a6365d59a97b
menu: MR-MPS-SW 2023
titulo: MR-MPS-SW 2023: níveis, processos e capacidade
---
## O que focar

1. **A ordem e o nome dos sete níveis**, de G a A.
2. **Em que nível cada processo entra**, na versão 2023.
3. **O que mudou** em relação à versão antiga, ainda comum nas questões.

Esta aula segue o Guia Geral MPS de Software:2023, da Softex, que é a versão do edital.

## 1. Os sete níveis

**O que é:** o MPS.BR é o modelo brasileiro de melhoria de software, e o MR-MPS-SW é a sua parte para software. O nível de **maturidade** combina **processos** e **capacidade** desses processos.

| Nível | Nome em 2023 | Nome antigo, se mudou |
|---|---|---|
| **G** | Parcialmente Gerenciado | |
| **F** | Gerenciado | |
| **E** | Parcialmente Definido | |
| **D** | **Definido** | Largamente Definido |
| **C** | **Totalmente Definido** | Definido |
| **B** | Gerenciado Quantitativamente | |
| **A** | Em Otimização | |

> [!DECORE]
> A subida vai de **G** para **A**. G é o mais baixo.

> [!PEGADINHA]
> Os níveis são **acumulativos**: quem está no D cumpre também G, F e E. E cuidado com "Definido": era o nome do **C** e agora é o do **D**.

## 2. Processos por nível na versão 2023

**O que é:** o que a organização passa a fazer a cada degrau.

| Nível | Processos que **entram** | Processos que **evoluem** |
|---|---|---|
| **G** | Gerência de Projetos, Engenharia de Requisitos | |
| **F** | Configuração, Medição, Aquisição, Gerência de Processos, Gerência Organizacional | |
| **E** | Recursos Humanos | Processos, Organizacional |
| **D** | Projeto e Construção do Produto, Integração do Produto, Verificação e Validação | Projetos, Requisitos |
| **C** | Gerência de Decisões | Medição, Aquisição, Organizacional |
| **B** | Nenhum | Projetos, Medição, Aquisição, Processos, Organizacional |
| **A** | Nenhum | Projetos, Medição |

> [!DECORE]
> **G:** projeto e requisito. **D:** a engenharia (construir, integrar, testar). **C:** decisão. **B e A:** nada novo, só evolução.

> [!PEGADINHA]
> Só a **Aquisição** pode ser excluída por inteiro da avaliação, se a organização não a executa.

## 3. Os dois conjuntos de processos

**O que é:** a divisão dos 12 processos entre o trabalho do projeto e o apoio da organização.

| Processos de **Projeto** (5) | Processos **Organizacionais** (7) |
|---|---|
| Gerência de Projetos | Gerência de Configuração |
| Engenharia de Requisitos | Aquisição |
| Projeto e Construção do Produto | Medição |
| Integração do Produto | Gerência de Decisões |
| Verificação e Validação | Gerência de Recursos Humanos |
| | Gerência de Processos |
| | Gerência Organizacional |

> [!PEGADINHA]
> Configuração e Medição parecem de projeto, mas no modelo são **organizacionais**.

## 4. Capacidade do processo

**O que é:** o quanto o processo está incorporado na organização. São cinco degraus para sete níveis.

| Capacidade | O processo é |
|---|---|
| **CP-G** | Gerenciado na execução |
| **CP-F** | Gerenciado na execução **e nos produtos de trabalho** |
| **CP-E/D/C** | **Definido**: segue um padrão adaptável |
| **CP-B** | **Previsível**, com técnicas estatísticas |
| **CP-A** | **Melhorado continuamente** |

> [!DECORE]
> **E, D e C têm a mesma capacidade.** O que muda entre eles são os processos.

## 5. O que a versão antiga dizia

**O que é:** a distribuição até a versão de 2016, que aparece em questões já aplicadas.

| Nível | Processos que entravam |
|---|---|
| **G** | Gerência de Projetos, Gerência de **Requisitos** |
| **F** | Configuração, Medição, Aquisição, **Portfólio**, **Garantia da Qualidade** |
| **E** | Recursos Humanos, **Reutilização**, Definição e Melhoria do Processo |
| **D** | Desenvolvimento de Requisitos, Projeto e Construção, Integração, **Verificação**, **Validação** |
| **C** | Decisões, **Riscos**, **Desenvolvimento para Reutilização** |

> [!ATENCAO]
> Na versão 2023, **Portfólio, Garantia da Qualidade, Riscos e Reutilização não são processos separados**. Verificação e Validação viraram **um só**.

> [!EXEMPLO]
> "O processo Gerência de Riscos entra no nível C": certo na versão 2016, errado na 2023. Olhe o ano citado no enunciado.

# Questões

### FCC 2023 | TRT 15ª Região, Analista Judiciário, Tecnologia da Informação, questão 52

Considere, por hipótese, que o Analista do Tribunal Regional do Trabalho está trabalhando na melhoria de processos orientado pelo guia MR-MPS-SW e sabe que a implementação do processo Gerência de Projetos − GPR inicia no nível de maturidade G e evolui em alguns dos níveis seguintes e que, na evolução atingida a partir do nível

(A) B (GPR 20), as técnicas estatísticas e quantitativas são utilizadas para definir e manter as atividades do projeto alinhadas aos objetivos de qualidade e desempenho definidos para o projeto.
(B) E (GPR 22), as avaliações de soluções são realizadas utilizando técnicas estatísticas e quantitativas para determinar se a solução pode ser aplicada na organização.
(C) C (GPR 10+), os resultados positivos ou negativos significativos do projeto são analisados e tratados em relação à causa-raiz, utilizando um procedimento organizacional e documentando os seus resultados.
(D) A (GPR 19), os resultados atrasados do projeto são analisados e tratados em relação à causa-raiz, utilizando um procedimento de auditoria e revendo os seus resultados.
(E) D (GPR 15+), o processo definido para o projeto, derivado da estratégia para adaptação do processo da organização, é estabelecido, mantido atualizado e utilizado.
Gabarito: A
Comentário: estatística começa no nível **B**, o que confirma a A e derruba a B. A Gerência de Projetos evolui em **D, B e A**, nunca em C. A letra E traz um texto certo do nível D, mas com o número errado: no guia de 2023, ele é o GPR 2+.

### FCC 2019 | TJ-MA, Analista Judiciário, Analista de Sistemas – Desenvolvimento, questão 33

Determinada empresa de TI obteve o nível de certificação MPS.BR, avançando em relação ao nível anterior Parcialmente Gerenciado já conquistado. O processo de obtenção da Certificação MPS.BR começou com a inclusão da meta no Planejamento Estratégico Situacional da empresa. Foi contratada uma consultoria para apoiar e orientar os procedimentos e controles. Os principais desafios propostos eram:

− Gerenciar a aquisição de produtos e seus fornecedores;
− Implantar um Sistema de Gerência de Configuração e controlar o armazenamento, o manuseio e a liberação de itens de configuração e *baselines*;
− Implantar processo de Garantia da Qualidade para assegurar que o desenvolvimento de *software* e a execução dos processos estivessem em conformidade com os planos, procedimentos e padrões estabelecidos;
− Melhorar o comprometimento com prazos, entrega e custos de projetos, através da gerência de portfólio de projetos;
− Adotar um conjunto adequado de medidas orientado pelos objetivos de medição.

Os dados acima permitem concluir que a empresa obteve o nível de:

(A) capacidade F − Gerenciado.
(B) maturidade B − Definido.
(C) maturidade F − Gerenciado.
(D) capacidade E − Parcialmente Definido.
(E) maturidade E − Parcialmente Definido.
Gabarito conferido: C
Comentário: logo acima do G vem o F, Gerenciado. O nível da empresa é de **maturidade**. A lista segue a versão antiga: em 2023, Portfólio e Garantia da Qualidade não são processos à parte.

### FCC 2021 | TJ-SC, Analista de Sistemas, questão 39

De acordo com o guia MPS.BR, uma organização atinge

(A) o nível de maturidade C − Definido, quando já completou os processos dos níveis de maturidade anteriores (G ao E). Esse nível não possui processos específicos.
(B) o nível de capacidade B − Gerenciado Quantitativamente, quando já completou os processos dos níveis de capacidade anteriores, acrescidos dos processos Desenvolvimento para Reutilização − DRU, Gerência de Decisões − GDE e Gerência de Riscos − GRI.
(C) o nível de maturidade D − Largamente Definido, quando já completou os processos dos níveis de maturidade anteriores (G ao E), acrescido dos processos Desenvolvimento de Requisitos − DRE, Integração do Produto − ITP, Projeto e Construção do Produto − PCP, Validação − VAL e Verificação − VER.
(D) níveis de capacidade, quando visa a conquista de melhoria de processos em áreas de processo individuais. Esses níveis são um meio de melhorar gradualmente os processos correspondentes a uma determinada área de processo e possuem quatro níveis numerados de 0 a 3.
(E) níveis de maturidade, quando visa a conquista de melhoria em várias áreas do processo. Esses níveis são um meio de melhorar os processos correspondentes a um determinado conjunto de áreas e possuem cinco níveis numerados de 1 a 5.
Gabarito: C
Comentário: o D é o nível da engenharia. A questão usa a versão antiga, com Verificação e Validação separadas. As letras D e E descrevem o **CMMI**: no MPS.BR, os níveis são letras.

### Inédita

Segundo o Guia Geral MPS de Software:2023, os processos Projeto e Construção do Produto, Integração do Produto e Verificação e Validação passam a ser exigidos a partir do nível

(A) G.
(B) F.
(C) E.
(D) D.
(E) C.
Gabarito: D
Comentário: o nível D traz os processos de engenharia. No E entra só Recursos Humanos, e no C, Gerência de Decisões.

### Inédita

De acordo com o MR-MPS-SW:2023, é correto afirmar que

(A) o nível B acrescenta o processo Gerência de Riscos ao modelo.
(B) os níveis E, D e C compartilham o mesmo nível de capacidade de processo.
(C) o nível A é o primeiro a ser alcançado pela organização.
(D) a Engenharia de Requisitos só é exigida a partir do nível D.
(E) a Gerência de Configuração é um processo de projeto exigido no nível G.
Gabarito: B
Comentário: a capacidade CP-E/D/C é uma só: "o processo é definido". Requisitos entra no G e **evolui** no D; Configuração é organizacional e entra no F.

### Inédita

Uma organização no nível F do MR-MPS-SW:2023 quer chegar ao nível E. Para isso, precisará passar a executar o processo

(A) Gerência de Decisões.
(B) Aquisição.
(C) Medição.
(D) Integração do Produto.
(E) Gerência de Recursos Humanos.
Gabarito: E
Comentário: é o único processo novo do nível E, junto com a evolução da Gerência de Processos e da Gerência Organizacional. Medição e Aquisição já são do F.
