---
topico: b152a8d9d1271bce
menu: Pix e Open Finance
titulo: Pix, Open Finance e moedas digitais
---
## O que focar

1. **Pix:** SPI liquida, DICT guarda as chaves, MED devolve em caso de fraude.
2. **Open Finance:** tudo depende do **consentimento** do cliente.
3. **CBDC × criptomoeda × stablecoin:** a diferença é **quem está por trás**.
4. **Drex:** a plataforma de testes foi desligada. Cuidado com material antigo.

## 1. Pix: como funciona

**O que é:** o sistema de pagamento instantâneo criado e gerido pelo **Banco Central**. Funciona 24 horas por dia, todos os dias, desde 16 de novembro de 2020.

```text
Pagador → banco do pagador → [DICT: de quem é esta chave?]
                           → [SPI: move o dinheiro] → banco do recebedor → Recebedor
```

| Sigla | Papel |
|---|---|
| **SPI** | Sistema de Pagamentos Instantâneos: **liquida** a operação |
| **DICT** | Diretório: liga a **chave** à conta |
| **MED** | Mecanismo Especial de **Devolução**: fraude ou falha operacional |

- **Chaves:** CPF/CNPJ, celular, e-mail ou aleatória. Até **5** por conta de pessoa física e **20** por conta de pessoa jurídica.
- **Custo:** gratuito para pessoa física, em regra. Empresas podem pagar tarifa.
- **Participação obrigatória:** instituições com mais de **500 mil** contas ativas.

> [!DECORE]
> **D**ICT = **d**icionário de chaves. **S**PI = **s**ai o dinheiro.

## 2. Pix: modalidades e segurança

**O que é:** os formatos criados a partir do Pix comum.

| Modalidade | Uso |
|---|---|
| **Cobrança (QR Code)** | Pagar conta ou compra |
| **Saque e Troco** | Retirar dinheiro em lojas |
| **Agendado** | Marcar uma data futura |
| **Automático** (2025) | Conta **recorrente**, como luz ou academia, autorizada **uma vez** |
| **Por aproximação** (2025) | Encostar o celular na maquininha |

**MED 2.0:** antes, o bloqueio alcançava só a **primeira** conta que recebeu o golpe. Agora o rastreamento segue o dinheiro pelas **contas seguintes**. É obrigatório para os bancos desde **2 de fevereiro de 2026**.

> [!PEGADINHA]
> O MED **não garante** a devolução. Depende da análise do caso e de ainda haver **saldo** para bloquear. E não serve para briga comercial ou para quem digitou a chave errada.

## 3. Open Finance

**O que é:** o compartilhamento padronizado de dados e serviços entre instituições autorizadas pelo Banco Central, por **APIs**, com o **consentimento** do cliente. Nasceu como Open Banking e cresceu para incluir investimentos, seguros e câmbio.

O consentimento precisa ser:

- **livre, informado e prévio**;
- **específico:** para quais dados, qual instituição e qual finalidade;
- **com prazo** e **cancelável** a qualquer momento.

Serve também para **iniciar pagamentos** (Pix de um banco dentro do aplicativo de outro). Desde fevereiro de 2026, dá para pedir por ele a **portabilidade de crédito** pessoal.

> [!PEGADINHA]
> O dado **não** vai para o Banco Central nem fica aberto a todos. Vai de uma instituição para **outra**, escolhida pelo cliente.

## 4. Moedas digitais

**O que é:** três coisas diferentes que aparecem juntas.

| | Quem emite | Valor |
|---|---|---|
| **CBDC** | **Banco central** | Igual ao da moeda oficial |
| **Criptomoeda** (bitcoin) | Ninguém: rede descentralizada | Oscila muito |
| **Stablecoin** | Empresa privada | Atrelado a um ativo, como o dólar |

**Blockchain** é a tecnologia de registro: blocos em ordem **cronológica**, protegidos por criptografia e muito difíceis de alterar. **Minerar** é validar transações e registrá-las na rede.

## 5. Regulação dos criptoativos

**O que é:** criptomoeda não é moeda oficial, mas as **empresas** que prestam serviços com ela são reguladas.

- **Lei 14.478/2022:** o marco legal dos ativos virtuais.
- **Resoluções BCB 519, 520 e 521:** em vigor desde 2 de fevereiro de 2026. Criaram a **SPSAV** (sociedade prestadora de serviços de ativos virtuais), que precisa de **autorização do Banco Central**.
- **Modalidades de SPSAV:** **intermediária**, **custodiante** e **corretora**.

> [!PEGADINHA]
> O Banco Central regula as **prestadoras de serviço**. Ele não emite nem garante o valor do bitcoin. Token que for **valor mobiliário** é assunto da **CVM**.

## 6. Drex: o que ainda vale

**O que é:** o projeto de **real digital** do Banco Central, pensado para liquidar negócios com ativos digitais ("o dinheiro e o carro trocam de dono ao mesmo tempo").

A plataforma de testes, baseada em registro distribuído, foi **desligada em novembro de 2025**. Até dezembro de 2026, não havia moeda lançada ao público nem data oficial. Muitos sites ainda dizem que o Drex "será lançado em breve": é informação velha.

> [!DECORE]
> Drex na prova: **conceito** de CBDC brasileira, **emitida pelo Banco Central**, acesso por **intermediário autorizado**. Não é criptomoeda.

# Questões

### Cesgranrio 2021 | Banco do Brasil, Agente de Tecnologia, questão 23
Um dos objetivos almejados pelo Banco Central do Brasil, ao criar o Pix, é

(A) reduzir a velocidade de circulação da moeda.
(B) inibir a concorrência bancária.
(C) aumentar os fluxos de pagamento com cartões eletrônicos.
(D) disseminar os fluxos de pagamento de forma eletrônica.
(E) aumentar o número de intermediários financeiros envolvidos nos fluxos de pagamentos.

Gabarito: D
Comentário: O Pix espalha o pagamento eletrônico. As outras invertem os objetivos: ele acelera a moeda, aumenta a concorrência e **reduz** intermediários.

### Cesgranrio 2023 | Banrisul, Escriturário, questão 24
O Pix possui uma estrutura flexível e aberta de participação a fim de garantir o acesso e o surgimento de participantes que ofertem serviços inovadores e diferenciados que atendam às necessidades dos usuários finais.
A participação no Pix é obrigatória para as instituições financeiras e para as instituições de pagamento autorizadas a funcionar pelo Banco Central do Brasil, que tenham uma quantidade de contas de clientes ativas acima de

(A) 100.000
(B) 200.000
(C) 300.000
(D) 400.000
(E) 500.000

Gabarito: E
Comentário: Acima de 500 mil contas ativas, entrar no Pix é obrigatório. Abaixo disso, a instituição escolhe.

### Cesgranrio 2024 | Banco da Amazônia, Técnico Bancário, questão 11
Uma pessoa jurídica deseja associar todas suas chaves Pix a apenas uma de suas contas no banco W.
Nesse caso, o número máximo de chaves Pix que podem ser associadas a essa conta é

(A) 1
(B) 5
(C) 10
(D) 15
(E) 20

Gabarito: E
Comentário: Pessoa jurídica: até 20 chaves por conta. Pessoa física: até 5, que é a armadilha da letra B.

### Cesgranrio 2024 | BNB, Analista Bancário, questão 29
Ao final de 2020, o Banco Central do Brasil lançou o Sistema de Pagamentos Instantâneos, o PIX, que é um meio de pagamento alternativo aos meios de pagamento tradicionais como a TED e o DOC, tendo sido o último descontinuado em janeiro de 2024.
Em comparação à TED, o PIX

(A) é gratuito tanto para pessoas físicas quanto jurídicas, recebedoras ou pagadoras.
(B) é processado no mesmo dia, enquanto a operação de TED é liquidada no dia seguinte.
(C) requer menos informações para a realização da transação.
(D) tem limite máximo de valores estabelecido pelo Banco Central do Brasil.
(E) tem mecanismos e medidas de segurança pouco robustos, pois seu custo é mais baixo.

Gabarito: C
Comentário: Basta a chave; a TED pede banco, agência, conta e CPF. Na letra A, empresas podem ser tarifadas. Na B, a TED também cai no mesmo dia útil; quem caía no dia seguinte era o DOC.

### Cesgranrio 2025 | Banese, Técnico Bancário I, questão 70
O projeto de Open Banking do Banco Central do Brasil (BCB) foi posteriormente renomeado de Open Finance, sinalizando para a sociedade sua maior abrangência.
O projeto de Open Finance brasileiro diz respeito à(ao)

(A) implementação de um arranjo de pagamentos digitais, com liquidação centralizada pelo BCB.
(B) abertura do sistema financeiro, permitindo a entrada de novas instituições financeiras.
(C) divulgação de dados pelo BCB, aumentando a transparência das transações financeiras.
(D) fomento à digitalização dos meios de pagamento, reduzindo o uso de dinheiro em espécie.
(E) compartilhamento de dados entre instituições autorizadas pelo BCB, com o consentimento dos clientes.

Gabarito: E
Comentário: As palavras que resolvem são **compartilhamento** e **consentimento**. A letra A descreve o Pix. Em C, quem compartilha são as instituições, não o Banco Central.

### IADES 2022 | BRB, Escriturário, questão 56 (adaptada)
De acordo com a Resolução Conjunta nº 1/2020, o open banking permite aos clientes compartilhar os respectivos dados de uma conta com outras instituições financeiras, mediante consentimento.
No que se refere ao contexto de um consentimento dado pelo cliente, assinale a alternativa correta.

(A) A partir do momento em que o cliente permitiu o acesso a seus dados, os bancos participantes do open banking podem compartilhar essas informações por tempo indeterminado.
(B) Um consentimento sempre está associado à conta do cliente, portanto, caso ele opte por autorizar o compartilhamento dos dados, quaisquer informações de sua conta poderão ser compartilhadas com outras instituições financeiras.
(C) Um dado consentido pelo cliente para ser compartilhado poderá ser utilizado por qualquer instituição financeira participante do open banking.
(D) O cliente não pode revogar o consentimento previamente dado para determinada informação compartilhada.
(E) Os bancos podem usar um consentimento dado pelo cliente por até 12 meses.

Gabarito: E
Comentário: Era o prazo da regra na época da prova. O que continua firme é o resto: o consentimento tem prazo (A), é específico nos dados (B) e na instituição (C) e pode ser cancelado (D). O enunciado foi resumido; as alternativas são as da prova.

### Cesgranrio 2023 | Banrisul, Escriturário, questão 25
Um dos objetivos do Open Finance é que as instituições participantes incentivem a inovação e promovam a cidadania financeira. Para fins do cumprimento desses objetivos, essas instituições devem conduzir suas atividades com ética e responsabilidade, e com observância da legislação, da regulamentação em vigor, além de considerar outros princípios.
O princípio que NÃO deve ser seguido pelas instituições participantes do Open Finance é a(o)

(A) transparência
(B) unilateralidade
(C) qualidade dos dados
(D) segurança e a privacidade de dados
(E) tratamento não discriminatório

Gabarito: B
Comentário: O princípio verdadeiro é o oposto: **reciprocidade**. Quem recebe dados também precisa compartilhar. Unilateral seria só receber.

### Cesgranrio 2025 | Banese, Técnico Bancário I, questão 69
A partir de 2008, quando foi apresentado o Bitcoin, o rápido desenvolvimento de tecnologias relacionadas aos criptoativos e à tecnologia da blockchain trouxeram uma perspectiva de adoção em massa das moedas digitais.
Com relação às moedas digitais, verifica-se que a(s)

(A) tecnologia blockchain, por ser descentralizada, impede um registro seguro e confiável de pagamentos, contas, pedidos e outras transações.
(B) criptomoedas como o Bitcoin são ativos que preservam o poder de compra dos seus detentores, exercendo a função de reserva de valor no sistema financeiro internacional, tal como o Dólar e o ouro.
(C) moedas digitais privadas globais, por não serem emitidas pelos governos nacionais, oferecem maior segurança e estabilidade de valor, pois não estão sujeitas às mudanças de política monetária.
(D) moedas digitais emitidas por bancos centrais (CBDC, na sigla em inglês) são passivos das autoridades monetárias, como o dinheiro em espécie, e têm conversibilidade garantida com as moedas nacionais convencionais.
(E) moedas digitais, apesar da sua difusão, não poderão substituir por completo o uso do dinheiro em espécie, pois não possuem as funções básicas das moedas convencionais.

Gabarito: D
Comentário: CBDC é dinheiro do banco central em outro formato: uma obrigação (passivo) dele, trocada um por um com a moeda comum. B e C caem pela forte oscilação das criptomoedas.

### Cesgranrio 2024 | BNB, Analista Bancário, questão 27
O blockchain é uma tecnologia de registro distribuído que facilita o armazenamento, a validação e o rastreamento de informações em um "livro contábil" eletrônico.
A tecnologia do blockchain é caracterizada por registros

(A) centralizados e privados
(B) acessíveis a não membros da rede autorizada
(C) mutáveis e reversíveis
(D) ocultos aos demais membros da rede autorizada
(E) cronológicos, imutáveis e transparentes

Gabarito: E
Comentário: Os blocos seguem a ordem do tempo, não podem ser alterados sem quebrar a cadeia e são visíveis aos membros da rede.

### Cesgranrio 2024 | Caixa, Técnico Bancário Novo, questão 36
A mineração de Bitcoin é um processo complexo, que envolve muitos competidores, demanda grande capacidade computacional e enorme gasto de energia elétrica.
Esse processo de mineração consiste em

(A) emitir novos Bitcoins, garantindo a crescente expansão da oferta da moeda.
(B) validar os registros eletrônicos das transações no blockchain.
(C) controlar a quantidade de Bitcoins emitidos para sustentar o valor da moeda.
(D) alterar os registros eletrônicos prévios no blockchain, em troca de recompensa.
(E) disputar a compra de Bitcoins na emissão a cotações menores do que as do mercado.

Gabarito: B
Comentário: Minerar é **validar**. A emissão de novos bitcoins é a recompensa de quem valida, não o objetivo, e a oferta tem limite de 21 milhões, o que derruba a letra A. Registro antigo não se altera (D).

### Inédita
Um cliente caiu em um golpe via Pix. O golpista recebeu o valor e o repassou, em minutos, para outras duas contas. Com a versão do Mecanismo Especial de Devolução obrigatória desde fevereiro de 2026,

(A) a devolução é garantida pelo Banco Central, mesmo sem saldo nas contas.
(B) só é possível bloquear a primeira conta que recebeu o valor.
(C) o rastreamento pode alcançar as contas seguintes, e a devolução depende da análise e de haver saldo.
(D) o cliente precisa de ordem judicial para abrir a contestação.
(E) o valor é devolvido pelo Fundo Garantidor de Créditos.

Gabarito: C
Comentário: A novidade do MED 2.0 é seguir o caminho do dinheiro. A letra B descreve a versão antiga. Não há garantia de devolução (A), e o FGC cobre quebra de instituição, não golpe (E).

### Inédita
Uma empresa quer operar no Brasil intermediando a compra e a venda de bitcoin para clientes. Pelas regras em vigor desde fevereiro de 2026, ela

(A) está proibida, porque só bancos podem lidar com ativos virtuais.
(B) pode atuar livremente, porque criptomoeda não é moeda oficial.
(C) precisa de autorização do Banco Central, como prestadora de serviços de ativos virtuais.
(D) deve pedir registro à SUSEP, por se tratar de risco.
(E) precisa garantir aos clientes o valor de compra do bitcoin.

Gabarito: C
Comentário: A Lei 14.478/2022 e as Resoluções BCB 519 a 521 exigem autorização. Não é exclusividade de bancos (A). O fato de não ser moeda oficial não dispensa a prestadora da regulação (B).
