---
topico: b281d72e310824d1
menu: Governança de dados
titulo: Governança e qualidade de dados
---
## O que focar

1. **Governança × gestão:** quem decide e quem executa.
2. **Dimensões da qualidade:** ligar o defeito ao nome.
3. **Linhagem:** de onde o dado veio e por onde passou.

## 1. O que é governança de dados

**O que é:** o conjunto de regras, papéis e decisões sobre os dados da empresa: quem pode usar, quem responde por eles e que padrão seguem.

| | **Governança** | **Gestão** |
|---|---|---|
| Papel | **Define** regras e fiscaliza | **Executa** no dia a dia |
| Pergunta | O que deve ser feito e quem responde? | Como fazer? |
| Exemplo | "Todo CPF deve ser validado" | Criar a rotina que valida |

> [!DECORE]
> O guia de referência é o **DAMA-DMBOK**. Nele, a governança fica no **centro** e coordena as outras áreas, como qualidade, segurança e metadados.

## 2. Os papéis

**O que é:** quem faz o quê com os dados.

| Papel | Responsabilidade |
|---|---|
| ***Data owner*** (dono) | **Responde** pelo dado e decide quem acessa. É da área de negócio |
| ***Data steward*** (curador) | **Cuida** no dia a dia: definição, regras e qualidade |
| ***Data custodian*** (custodiante) | Cuida da **parte técnica**: armazenamento, backup e acesso. É da TI |

> [!PEGADINHA]
> O dono do dado **não é a TI**. A TI guarda; quem responde pelo significado e pelo uso é o negócio.

## 3. Dimensões da qualidade

**O que é:** os critérios para dizer se um dado é bom.

| Dimensão | Pergunta | Defeito típico |
|---|---|---|
| **Completude** | Falta algo? | Cliente sem telefone |
| **Unicidade** | Está repetido? | O mesmo cliente duas vezes |
| **Validade** | Segue o formato? | CPF com 9 dígitos |
| **Acurácia** (exatidão) | Corresponde à **realidade**? | Endereço antigo |
| **Consistência** | Os sistemas **concordam**? | Ativo em um, encerrado em outro |
| **Atualidade** | Está em dia? | Renda de 5 anos atrás |
| **Integridade** | As ligações existem? | Conta de um cliente inexistente |

> [!PEGADINHA]
> **Validade × acurácia:** um CPF pode ter formato perfeito (válido) e ser de outra pessoa (inexato).

## 4. Linhagem e metadados

**O que é:** **linhagem** (*data lineage*) é o caminho do dado, da origem ao relatório, com cada transformação. É o que dá **rastreabilidade**.

| Serve para | Exemplo |
|---|---|
| **Achar a causa** de um erro | O número do relatório está errado: voltar até a origem |
| **Medir o impacto** de uma mudança | Se esta coluna mudar, quais relatórios quebram? |
| **Prestar contas** | Mostrar ao auditor de onde veio o valor |

- **Metadado** é o dado **sobre** o dado: nome, tipo, dono, origem.
- **Catálogo de dados** é o inventário onde se procuram os dados da empresa.
- **Dado mestre** é o cadastro central, como cliente e produto. A gestão dele (**MDM**) busca uma versão única e confiável, o *golden record*.

> [!ATENCAO]
> Governança também sustenta a **LGPD**: sem saber onde está o dado pessoal, não há como atender ao pedido de quem é titular.

# Questões

### Inédita

Um relatório apresentou um valor incorreto de crédito concedido. Para localizar em qual etapa, entre o sistema de origem e o relatório, o dado foi alterado de forma errada, a equipe deve consultar

(A) o dicionário de sinônimos.
(B) a dimensão de unicidade.
(C) o plano de backup.
(D) a chave primária da tabela.
(E) a linhagem dos dados.
Gabarito: E
Comentário: a linhagem mostra a origem e cada transformação do dado. É ela que permite voltar do relatório até o ponto do erro.

### Inédita

No cadastro do cliente, o campo CEP está preenchido, com 8 dígitos, e o CEP existe. Porém, o cliente mudou de endereço há dois anos e não mora mais lá. Sobre esse dado, é correto afirmar que ele

(A) é inválido, pois não segue o formato exigido.
(B) é incompleto, pois falta o preenchimento do campo.
(C) é válido, mas não é exato, pois não corresponde à realidade.
(D) é exato, mas não é válido, pois o CEP existe.
(E) é duplicado, pois há dois endereços para o cliente.
Gabarito: C
Comentário: o formato está certo: há validade. Mas o dado não retrata a realidade: falta acurácia. Também falta atualidade.

### Inédita

Em um programa de governança de dados, a Diretoria de Crédito responde pelos dados de empréstimos e decide quem pode acessá-los. A equipe de TI cuida do armazenamento e do backup. Os papéis da Diretoria e da TI são, respectivamente,

(A) *data custodian* e *data owner*.
(B) *data steward* e *data owner*.
(C) *data custodian* e *data steward*.
(D) *data owner* e *data custodian*.
(E) *data owner* e *data owner*.
Gabarito: D
Comentário: quem responde e decide é o dono, da área de negócio. Quem guarda tecnicamente é o custodiante, da TI. A letra A inverte os dois.

### Inédita

No sistema de cartões, um cliente consta como **ativo**. No sistema de cobrança, o mesmo cliente, na mesma data, consta como **encerrado**. A dimensão de qualidade diretamente afetada é a

(A) consistência.
(B) completude.
(C) unicidade.
(D) validade.
(E) granularidade.
Gabarito: A
Comentário: dois sistemas discordam sobre o mesmo fato: falta consistência. Não há campo vazio, repetição nem formato errado. Granularidade nem é dimensão de qualidade.
