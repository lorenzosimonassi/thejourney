---
topico: 96f05d6fc59664b0
menu: TCO, ROI e FinOps
titulo: Gestão financeira de TI e FinOps
---
## O que focar

1. **CAPEX × OPEX:** classificar pelo exemplo.
2. **TCO e ROI:** o que entra em cada conta.
3. **FinOps:** as três fases e a responsabilidade compartilhada.

## 1. CAPEX × OPEX

**O que é:** dois jeitos de gastar com TI.

| | CAPEX | OPEX |
|---|---|---|
| **É** | **Investimento** em bem durável | **Despesa** do dia a dia |
| **Pagamento** | Alto, no início | Recorrente |
| **Contabilidade** | Vira ativo e **deprecia** | Vai para o resultado do período |
| **Exemplo** | Servidor, data center | Nuvem sob demanda, SaaS, energia |

> [!EXEMPLO]
> Comprar 20 servidores é **CAPEX**. Alugar máquinas na nuvem por hora é **OPEX**.

> [!PEGADINHA]
> Nuvem troca CAPEX por OPEX, mas **não garante** gasto menor. Máquina esquecida ligada continua sendo cobrada.

## 2. TCO

**O que é:** o **custo total de propriedade**, da compra ao descarte.

```text
        compra visível
   ~~~~~~~~~~~~~~~~~~~~~~~~  linha d'água
   implantação, treinamento
   suporte, licenças, energia
   segurança, parada, migração
   descarte
```

| Solução | Compra | 5 anos de operação | TCO |
|---|---|---|---|
| **A** | R$ 100 mil | R$ 400 mil | R$ 500 mil |
| **B** | R$ 200 mil | R$ 150 mil | **R$ 350 mil** |

A solução B custa mais na compra e **menos no total**.

## 3. ROI

**O que é:** quanto o investimento **rende** em relação ao que custou.

```text
        ganho - custo
ROI = ----------------- x 100
            custo

Automação custou R$ 200 mil e economizou R$ 300 mil
(300 - 200) / 200 = 50%
```

> [!DECORE]
> **TCO** olha só para o **custo**. **ROI** compara **ganho e custo**.

## 4. Payback, VPL e TIR

**O que é:** três medidas para decidir se um projeto vale a pena.

| Medida | Responde | Aceite se |
|---|---|---|
| **Payback** | Em quanto **tempo** recupero? | Dentro do prazo desejado |
| **VPL** | Quanto **valor** gera, em dinheiro de hoje? | **Maior que zero** |
| **TIR** | Qual a **taxa** de retorno? | **Maior que a TMA** |

A **TMA** é a taxa mínima que a empresa aceita. Para trazer um valor futuro a hoje, divida por `(1 + taxa)` a cada ano:

```text
Investe 9.000. Recebe 5.500 (ano 1) e 6.050 (ano 2). TMA 10%.

5.500 / 1,10        = 5.000
6.050 / 1,10 / 1,10 = 5.000
VPL = 5.000 + 5.000 - 9.000 = 1.000
```

> [!PEGADINHA]
> Entre projetos que se **excluem**, escolha o **maior VPL**, não a maior TIR. Percentual alto sobre valor pequeno pode gerar menos dinheiro.

## 5. FinOps

**O que é:** a prática em que **finanças, tecnologia e negócio** cuidam juntos do gasto com nuvem e tecnologia. O objetivo é **valor**, não só cortar.

| Fase | Faz | Exemplo |
|---|---|---|
| **Informar** | Dá **visibilidade** | Etiquetar recursos por equipe |
| **Otimizar** | Encontra **economia** | Ajustar tamanho, reservar capacidade |
| **Operar** | Torna **rotina** | Alertas, metas, automação |

```text
Informar > Otimizar > Operar > (recomeça)
```

**Como reduzir o gasto em nuvem**
- **Rightsizing:** máquina do tamanho certo.
- **Desligar** testes à noite.
- **Compromisso de uso:** desconto para uso previsível.
- **Instâncias spot:** baratas, mas podem ser interrompidas.

## 6. Showback × chargeback

**O que é:** duas formas de mostrar o custo às áreas.

| | Faz |
|---|---|
| **Showback** | **Mostra** quanto cada área gastou |
| **Chargeback** | **Cobra** da área o que ela gastou |

> [!DECORE]
> *Show* mostra. *Charge* cobra. **Custo unitário** (por cliente, por transação) diz se o gasto cresceu **junto com o negócio**.

# Questões

### FCC 2025 | Prefeitura de São Paulo, Analista de Planejamento e Desenvolvimento Organizacional, TIC, questão 42

Uma Prefeitura Municipal está avaliando cinco projetos de modernização digital, mas tem para isso um orçamento restrito. A melhor opção dessa Prefeitura é decidir pela implementação do projeto com as seguintes características (maior eficiência relativa ROI e TCO)

(A) ROI de 60% e TCO de R$ 270 milhões.
(B) ROI de 45% e TCO de R$ 250 milhões.
(C) ROI de 80% e TCO de R$ 1,5 bilhões.
(D) ROI de 65% e TCO de R$ 350 milhões.
(E) ROI de 90% e TCO de R$ 1 bilhão.
Gabarito: A
Comentário: compare ROI por custo. 60/270 ≈ 0,22 é a maior relação; depois vêm D (0,19) e B (0,18). C e E têm ROI alto, mas custo muito acima, e o orçamento é restrito.

### FGV 2026 | Dataprev, Analista de TI, Gestão Econômico-Financeira, questão 65

Uma sociedade empresária avaliou um projeto que exigia investimento inicial de R$ 9.000,00 e prevê entradas líquidas de R$ 5.500,00 ao fim do primeiro ano, e de R$ 6.050,00, ao fim do segundo ano. Esses são todos os fluxos do projeto.

Considerando uma taxa mínima de atratividade efetiva de 10% ao ano, assinale a opção que indica o VPL e a decisão financeira indicada por esse critério.

(A) VPL de -R$ 1.000,00; rejeitar o projeto.
(B) VPL de R$ 0,00; há indiferença pelo critério do VPL.
(C) VPL de R$ 500,00; aceitar o projeto.
(D) VPL de R$ 1.000,00; aceitar o projeto.
(E) VPL de R$ 2.000,00; aceitar o projeto.
Gabarito: D
Comentário: 5.500 / 1,10 = 5.000 e 6.050 / 1,21 = 5.000. Somando e tirando os 9.000 investidos, VPL = R$ 1.000,00. Positivo: aceitar.

### FGV 2026 | Dataprev, Analista de TI, Gestão Econômico-Financeira, questão 47

Uma sociedade empresária dispõe de recursos para escolher entre dois projetos mutuamente excludentes, de mesmo risco e duração de um ano. O projeto Alfa exige R$ 220.000 hoje e gera R$ 286.000 ao final do ano; o projeto Beta exige R$ 440.000 hoje e gera R$ 550.000 na mesma data. Esses valores representam todos os fluxos líquidos dos projetos. A taxa mínima de atratividade é de 10% ao ano.

Nesse contexto, visando maximizar o valor criado na data atual, assinale a opção que indica a decisão e a justificativa adequadas.

(A) Escolher Alfa, pois sua TIR de 30% supera a TIR de 25% de Beta.
(B) Escolher Beta, pois seu VPL supera o de Alfa em R$ 20.000.
(C) Escolher Alfa, pois o menor desembolso inicial implica maior VPL.
(D) Considerar os projetos equivalentes, pois ambos apresentam VPL positivo.
(E) Executar os dois projetos, pois ambas as TIRs superam a taxa mínima de atratividade.
Gabarito: B
Comentário: Alfa: 286.000 / 1,1 − 220.000 = 40.000. Beta: 550.000 / 1,1 − 440.000 = 60.000. Beta cria R$ 20.000 a mais, mesmo com TIR menor.

### Inédita

Um banco substituiu a compra de servidores próprios por máquinas virtuais em nuvem, pagas por hora de uso.

Do ponto de vista financeiro, essa mudança representa, principalmente,

(A) a troca de OPEX por CAPEX.
(B) a eliminação do TCO.
(C) a troca de CAPEX por OPEX.
(D) a garantia de custo total menor.
(E) a transformação de despesa em ativo depreciável.
Gabarito: C
Comentário: sai o investimento em bens e entra a despesa recorrente. O custo total pode cair ou subir, conforme o uso.

### Inédita

Ao comparar dois sistemas, um analista somou licença, implantação, treinamento, suporte, energia e descarte ao longo de cinco anos.

O analista calculou o

(A) ROI.
(B) payback.
(C) VPL.
(D) CAPEX.
(E) TCO.
Gabarito: E
Comentário: todos os custos do ciclo de vida formam o TCO. Não há ganho na conta, então não é ROI, VPL nem payback.

### Inédita

Um projeto de automação custou R$ 400 mil e gerou benefícios de R$ 600 mil no período analisado.

O ROI do projeto é de

(A) 50%.
(B) 33%.
(C) 66%.
(D) 150%.
(E) 200%.
Gabarito: A
Comentário: (600 − 400) / 400 = 0,5, ou 50%. O erro comum é dividir 600 por 400 e responder 150%.

### Inédita

Uma equipe adotou FinOps. Na primeira etapa, criou etiquetas nos recursos de nuvem e painéis que mostram o gasto de cada produto, sem ainda alterar nenhum recurso.

Essa etapa corresponde à fase

(A) Operar.
(B) Otimizar.
(C) Informar.
(D) Encerrar.
(E) Cobrar.
Gabarito: C
Comentário: dar visibilidade e atribuir custos é Informar. Otimizar seria agir sobre o que foi descoberto, como reduzir máquinas.

### Inédita

A TI passou a enviar relatórios mensais com o consumo de nuvem de cada diretoria, mas os valores continuam sendo pagos pelo orçamento central da TI.

Essa prática é conhecida como

(A) chargeback.
(B) showback.
(C) payback.
(D) rightsizing.
(E) depreciação.
Gabarito: B
Comentário: só mostrar o gasto é showback. Seria chargeback se o valor fosse cobrado do orçamento de cada diretoria.
