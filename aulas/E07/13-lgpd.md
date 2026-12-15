---
topico: a68ad071886bee75
menu: LGPD
titulo: Privacidade e proteção de dados (LGPD)
---
## O que focar

1. **Controlador × operador × encarregado.**
2. **Anonimizado × pseudonimizado.**
3. **Princípios, bases legais e sanções:** a banca cobra a letra da lei.

## 1. Tipos de dado

**O que é:** a Lei nº 13.709/2018 protege dados de **pessoas naturais**, em papel ou em sistema.

| Tipo | O que é | Está na LGPD? |
|---|---|---|
| **Pessoal** | Identifica ou **pode identificar** alguém | Sim |
| **Sensível** | Saúde, biometria, genética, origem racial ou étnica, religião, opinião política, sindicato, vida sexual | Sim, com regras mais rígidas |
| **Pseudonimizado** | Só identifica com informação **guardada à parte** | **Sim** |
| **Anonimizado** | **Não** identifica, por meios razoáveis | **Não**, em regra |

> [!DECORE]
> Existe uma tabela para voltar atrás? **Pseudonimizado**. Não há como voltar? **Anonimizado**.

> [!PEGADINHA]
> **CPF, renda e saldo bancário não são sensíveis** pela lei. São dados pessoais comuns, embora mereçam muito cuidado.

**Fundamentos (art. 2º):** respeito à **privacidade**, **autodeterminação informativa** (a pessoa controla os próprios dados), liberdade de expressão, intimidade, honra e imagem, inovação, livre iniciativa, defesa do consumidor e direitos humanos.

> [!PEGADINHA]
> **Fundamento** (art. 2º) não é **princípio** (art. 6º). Privacidade é fundamento; necessidade é princípio.

## 2. Quem é quem

**O que é:** os papéis da lei.

| Papel | Faz | Exemplo |
|---|---|---|
| **Titular** | É o **dono** dos dados | O cliente |
| **Controlador** | **Decide** sobre o tratamento | O banco |
| **Operador** | Trata **em nome** do controlador | A empresa de nuvem |
| **Encarregado** (DPO) | **Canal** entre controlador, titulares e ANPD | Pessoa indicada |

> [!PEGADINHA]
> **Agentes de tratamento** são só **controlador e operador**. O encarregado **não decide** e **não é** agente de tratamento.

## 3. Os dez princípios

**O que é:** as regras de conduta do art. 6º, além da **boa-fé**.

| Princípio | Em palavras simples |
|---|---|
| **Finalidade** | Propósito **legítimo, específico e informado** |
| **Adequação** | Uso **compatível** com o que foi informado |
| **Necessidade** | Só o **mínimo** |
| **Livre acesso** | Titular consulta de forma **fácil e gratuita** |
| **Qualidade dos dados** | Exatos e **atualizados** |
| **Transparência** | Informação **clara** |
| **Segurança** | **Proteger** contra acesso indevido e perda |
| **Prevenção** | Agir **antes** do dano |
| **Não discriminação** | Sem fim **discriminatório ilícito** ou abusivo |
| **Responsabilização** | **Provar** que cumpre |

> [!DECORE]
> **Finalidade:** para quê. **Adequação:** combina com o que foi dito. **Necessidade:** só o mínimo.

## 4. Bases legais e direitos

**O que é:** todo tratamento precisa de uma base legal. O **consentimento** é só **uma das dez** do art. 7º.

Outras comuns em banco: **obrigação legal ou regulatória**, **execução de contrato**, **legítimo interesse** e **proteção do crédito**.

> [!PEGADINHA]
> Para dados **sensíveis** (art. 11), **não valem** o legítimo interesse nem a proteção do crédito.

**Direitos do titular (art. 18):** confirmar e **acessar**, **corrigir**, anonimizar, bloquear ou eliminar dados desnecessários ou irregulares, **portabilidade**, eliminar os dados tratados com consentimento, saber com quem foram compartilhados e **revogar** o consentimento.

O titular também pode pedir a **revisão de decisões automatizadas** (art. 20), como uma negativa de crédito feita só por algoritmo.

> [!ATENCAO]
> Pedir a eliminação não apaga tudo: o banco guarda o que a **lei obriga** a guardar.

## 5. Incidentes, ANPD e sanções

**O que é:** o que acontece quando algo dá errado.

O controlador comunica à **ANPD e aos titulares** o incidente que possa causar **risco ou dano relevante**. O regulamento da ANPD (Resolução nº 15/2024) fixa **3 dias úteis**.

| Sanção (art. 52) | Detalhe |
|---|---|
| **Advertência** | Com prazo para corrigir |
| **Multa simples** | Até **2% do faturamento** no Brasil, no máximo **R$ 50 milhões por infração** |
| **Multa diária** | Respeita o mesmo teto |
| **Publicização** | Divulgar a infração |
| **Bloqueio** ou **eliminação** | Dos dados envolvidos |
| **Suspensão** do banco de dados ou da atividade | Até **6 meses**, prorrogável por **igual período** |
| **Proibição** | Parcial ou total do tratamento |

> [!DECORE]
> **2%**, **50 milhões**, **por infração**. A banca troca por 10%.

> [!ATENCAO]
> Em 2026, a Lei nº 15.352 transformou a ANPD em **Agência** Nacional de Proteção de Dados. Questões antigas dizem "**Autoridade**": é o mesmo órgão.

## 6. Poder Público

**O que é:** regras próprias dos arts. 23 a 30.

- Tratar dados para atender à **finalidade pública** e ao **interesse público**.
- **Informar** de forma clara o que faz, em geral no **site**, e indicar **encarregado**.
- **Não** repassar bases a empresas privadas, **salvo exceções** da lei.
- **Multa** não se aplica a **órgãos públicos**.

> [!ATENCAO]
> **Empresa estatal que concorre no mercado**, como o Banestes, segue o regime das empresas **privadas** (art. 24). Quando executa **política pública**, segue o regime dos **órgãos públicos**.

# Questões

### FGV 2026 | TJ-RJ, Analista Judiciário, Analista de Segurança da Informação, questão 43

O TJRJ está desenvolvendo um sistema cujas operações envolverão o tratamento de dados pessoais. A fim de garantir a conformidade com a Lei nº 13.709/2018, o módulo B do sistema deve observar especificamente o princípio da LGPD que assegura que o tratamento seja compatível com os fins informados ao titular, de acordo com o contexto do tratamento. O princípio da LGPD especificamente observado pelo módulo B é o da:

(A) finalidade;
(B) prevenção;
(C) adequação;
(D) necessidade;
(E) transparência.
Gabarito: C
Comentário: "**compatível** com os fins informados" é **adequação**. A finalidade (A) é ter propósito legítimo, específico e explícito.

### FGV 2026 | Dataprev, Analista de TI, Segurança Cibernética e Proteção de Dados, questão 62

Uma equipe de dados da DATAPREV trata uma base de registros administrativos e substitui o número do CPF de cada titular por um código identificador único. A tabela que permite relacionar cada código ao CPF correspondente é armazenada em servidor distinto daquele que contém a base tratada, com acesso restrito a integrantes autorizados da própria equipe controladora. Os analistas que trabalham apenas com a base tratada conseguem realizar as análises necessárias, mas não conseguem determinar a identidade dos titulares sem utilizar as informações armazenadas nesse servidor separado. Diante dessas condições, o tratamento aplicado pela equipe se caracteriza, segundo a Lei nº 13.709/2018 (LGPD), como um caso de

(A) anonimização, porque a retirada do CPF da base utilizada pelos analistas impede a identificação direta dos titulares, ainda que o controlador conserve informações capazes de restabelecer a associação.
(B) dado anonimizado, porque os usuários que acessam rotineiramente a base tratada não dispõem, nesse mesmo ambiente, dos elementos necessários para identificar os titulares.
(C) reidentificação, porque a manutenção de uma tabela capaz de relacionar os códigos aos CPFs significa que a identidade dos titulares já foi restabelecida no conjunto de dados tratado.
(D) anonimização, porque o armazenamento separado da tabela de correspondência torna a identificação dos titulares dependente de uma operação adicional e, portanto, descaracteriza os códigos como dados pessoais.
(E) pseudonimização, porque a associação dos códigos aos respectivos titulares depende do uso de informação adicional mantida separadamente pelo controlador em ambiente de acesso restrito.
Gabarito: E
Comentário: a tabela que permite voltar ao CPF **existe**, guardada à parte. É a definição legal de **pseudonimização**, e o dado continua sendo pessoal.

### FGV 2026 | Dataprev, Analista de TI, Segurança Cibernética e Proteção de Dados, questão 36

Um órgão federal está organizando um concurso público para provimento de cargos de nível superior e precisa publicar o resultado preliminar das provas objetivas e a lista de candidatos que concorrem às vagas reservadas para Pessoas com Deficiência (PcD), bem como daqueles que solicitaram atendimento especial por razões de saúde. De forma a garantir a transparência do certame, a Comissão do Concurso planejou publicar na internet uma planilha contendo o nome completo, o número completo do CPF, o relatório médico detalhado e o diagnóstico CID (Classificação Internacional de Doenças) de cada candidato aprovado nessa cota. O Encarregado pelo Tratamento de Dados Pessoais (DPO) do órgão interveio, ressaltando que o diagnóstico de saúde constitui dado pessoal sensível e que a exposição integral de dados de identificação extrapola o limite necessário para a finalidade de controle social do concurso. Considerando os preceitos da Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018 – LGPD), assinale a opção que apresenta a solução correta que o órgão deve adotar para conciliar a transparência do concurso com a proteção de dados dos candidatos:

(A) A Comissão do Concurso pode manter a publicação integral com laudos e CPFs completos sem qualquer alteração, tendo em vista que a LGPD não se aplica às autarquias federais quando agem no exercício do poder de império e na realização de concursos públicos.
(B) O órgão deve decretar o sigilo absoluto de todo o resultado da cota de Pessoas com Deficiência, divulgando apenas o resultado geral da ampla concorrência no Portal da Transparência, encaminhando o resultado da cota de forma individual e privada ao e-mail de cada candidato.
(C) O órgão deve aplicar os princípios da necessidade e da minimização de dados, publicando a lista oficial apenas com informações indispensáveis (como nome/inscrição, CPF parcialmente mascarado e a condição de 'deferido/aprovado' na cota), franqueando o acesso ao laudo médico detalhado estritamente ao próprio candidato e à banca examinadora.
(D) O órgão deve exigir o consentimento prévio, escrito e inequívoco de todos os candidatos participantes da cota para publicar seus laudos e diagnósticos médicos completos, sob pena de eliminação sumária do concurso caso o candidato se recuse a assinar o termo de autorização.
(E) O órgão deve promover a anonimização irreversível e definitiva de todos os dados dos candidatos na lista pública e no sistema interno do concurso, de modo que nem mesmo a comissão examinadora consiga vincular a nota do exame ao indivíduo titular.
Gabarito: C
Comentário: transparência **com o mínimo** de dados. O laudo é dado sensível e não precisa ser público. Nem tudo aberto (A), nem tudo fechado (B).

### FGV 2026 | MPE-ES, Agente Especializado, Analista de Segurança da Informação, questão 60

Uma sociedade empresária de serviços de TI revisou sua política de conformidade com a Lei Geral de Proteção de Dados (LGPD). Para mitigar riscos, a equipe de Segurança da Informação aplicou técnicas de pseudonimização nos bancos de dados de produção e estabeleceu um protocolo de resposta a incidentes que prevê a notificação à Autoridade Nacional de Proteção de Dados (ANPD) em situações de risco relevante aos titulares.

Com base nesse cenário e nos preceitos da LGPD, assinale a afirmativa correta.

(A) O emprego da técnica de pseudonimização desobriga o controlador de realizar a notificação à ANPD, uma vez que o dado deixa de ser passível de identificação direta.
(B) A anonimização e a pseudonimização são conceitos equivalentes para a LGPD, sendo assim, os dados deixam de ser considerados dados pessoais para todos os fins legais.
(C) O Encarregado pelo Tratamento de Dados Pessoais (DPO) é o agente de tratamento a quem competem as decisões estratégicas e definitivas sobre o ciclo de vida dos dados.
(D) Segundo o princípio da prevenção, o controlador deve adotar medidas técnicas e administrativas aptas a prevenir a ocorrência de danos em virtude do tratamento de dados pessoais.
(E) A comunicação de incidentes de segurança à ANPD é obrigatória em qualquer evento de acesso não autorizado, independentemente da probabilidade de risco ou dano relevante aos titulares.
Gabarito: D
Comentário: prevenção é agir antes do dano. O encarregado não decide (C), e só se comunica o incidente com risco ou dano **relevante** (E).

### FCC 2025 | TRT 15ª Região, Analista Judiciário, Tecnologia da Informação, questão 30

Uma empresa de tecnologia foi denunciada por um cliente à Autoridade Nacional de Proteção de Dados (ANPD) por não proteger adequadamente os dados pessoais coletados. Após investigação, a ANPD constatou que a empresa não adotou medidas de segurança adequadas e não informou os titulares sobre o tratamento de seus dados. Nesse caso, uma provável sanção que a empresa pode sofrer, de acordo com a LGPD, é

(A) advertência, com indicação de prazo para adoção de medidas corretivas.
(B) multa de até 10% do faturamento anual da empresa.
(C) prisão dos responsáveis pela empresa.
(D) proibição definitiva de tratar dados pessoais.
(E) suspensão das atividades da empresa por tempo indeterminado.
Gabarito: A
Comentário: a multa é de até **2%** (B erra), e a suspensão tem prazo (E erra). A LGPD não prevê prisão.

### FGV 2024 | Dataprev, Analista de Processamento, questão 43

De acordo com a Lei Geral de Proteção de Dados Pessoais (LGPD), Lei nº 13.709/2018 e suas alterações, o tratamento de dados pessoais sensíveis só pode ocorrer em determinadas situações específicas. O tratamento de dados pessoais sensíveis é **injustificado**

(A) quando o titular ou seu responsável legal consentir, de forma específica e destacada, para finalidades específicas.
(B) para o cumprimento de obrigação legal ou regulatória pelo controlador.
(C) para a tutela da saúde, exclusivamente, em procedimento realizado por profissionais de saúde, serviços de saúde ou autoridades sanitárias.
(D) para a proteção do crédito, exclusivamente com o consentimento do titular.
(E) quando necessário para a execução de políticas públicas pela administração pública, previstas em leis ou regulamentos.
Gabarito: D
Comentário: a proteção do crédito só existe para dados **comuns** (art. 7º), e não na lista dos sensíveis (art. 11). Ponto certeiro para prova de banco.

### FCC 2025 | Prefeitura de São Paulo, Analista de Planejamento e Desenvolvimento Organizacional, TIC, questão 24

Uma *startup* de tecnologia sediada em São Paulo desenvolveu um aplicativo de aluguel de bicicletas. O aplicativo coleta dados pessoais como localização em tempo real, histórico de viagens e dados bancários dos usuários. Recentemente, um cliente solicitou que seus dados fossem eliminados após desinstalar o aplicativo, mas a empresa negou o pedido, alegando que os dados eram necessários para fins estatísticos e de melhoria dos serviços. De acordo com a LGPD, ao negar o pedido de eliminação dos dados, foi violado pela empresa o direito do titular

(A) à portabilidade dos dados sob os quais o titular pode solicitar qualquer tipo de ação, inclusive a exclusão.
(B) à anonimização, ao bloqueio ou à eliminação de dados desnecessários para a finalidade informada ou tratados em desconformidade com a lei.
(C) à informação sobre o compartilhamento de dados com terceiros e à soberania sobre seus dados pessoais.
(D) de acessar e remover ele mesmo os dados armazenados de uma maneira segura, simplificada e a qualquer momento que desejar fazê-lo.
(E) de ser informado sobre as bases legais para o tratamento dos dados e sobre sua utilização.
Gabarito: B
Comentário: a opção repete o art. 18, IV. Portabilidade (A) é **levar** os dados para outro fornecedor.

### FGV 2021 | Banestes, Analista em TI, Segurança da Informação, questão 57

A Lei Geral de Proteção de Dados Pessoais (LGPD) em vigor no Brasil tem por fundamento o respeito à privacidade e a autodeterminação informativa. Segundo a legislação brasileira, a pessoa natural ou jurídica, de direito público ou privado, a quem competem as decisões referentes ao tratamento de dados pessoais é denominada:

(A) controlador;
(B) operador;
(C) titular;
(D) encarregado;
(E) programador.
Gabarito: A
Comentário: questão do **próprio Banestes**. A quem competem as **decisões**: **controlador**. O operador só executa em nome dele.

### Inédita

Segundo a LGPD, são agentes de tratamento

(A) o titular e o controlador.
(B) o controlador, o operador e o encarregado.
(C) o encarregado e a ANPD.
(D) apenas o encarregado.
(E) o controlador e o operador.
Gabarito: E
Comentário: a lei define só esses dois (art. 5º, IX). O encarregado, na letra B, é a isca.
