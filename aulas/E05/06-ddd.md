---
topico: 50ee246a09382a58
menu: DDD
titulo: Domain-Driven Design (DDD)
---
## O que focar

1. **Estratégico × tático.**
2. **Entity × Value Object.**
3. **Aggregate Root:** a única porta de entrada.
4. **Bounded Context** e os padrões do *Context Map*.

## 1. A ideia

**O que é:** construir o software a partir do **negócio** (o domínio), com os especialistas e os desenvolvedores usando as **mesmas palavras**. Foi proposto por **Eric Evans**.

| Parte | Olha para | Conceitos |
|---|---|---|
| **Estratégica** | O **todo** | Linguagem ubíqua, *bounded context*, *context map*, subdomínios |
| **Tática** | O **código** | *Entity*, *value object*, *aggregate*, *repository*, evento |

> [!PEGADINHA]
> DDD **não** é um *framework*, nem uma arquitetura, nem exige microsserviços. É uma **abordagem** de modelagem, que combina com várias arquiteturas.

## 2. Linguagem ubíqua e bounded context

**O que é:** a base da parte estratégica.

- **Linguagem ubíqua:** o vocabulário comum, usado nas conversas, nos documentos **e no código**.
- ***Bounded context*:** a **fronteira** dentro da qual cada termo tem **um só significado**.

> [!EXEMPLO]
> "Conta" no contexto **Corrente** tem saldo e extrato. No contexto **Acesso**, "conta" é usuário e senha. São dois modelos, e está certo assim.

> [!DECORE]
> A linguagem é ubíqua **dentro** do contexto. Não se busca um modelo único para a empresa toda.

**Subdomínios:** em que parte do negócio investir.

| Subdomínio | É | Exemplo no banco |
|---|---|---|
| ***Core*** | O **diferencial** da empresa | Análise de crédito |
| ***Supporting*** | Apoia, mas é específico | Gestão de convênios |
| ***Generic*** | Igual em todo lugar; **compre pronto** | Folha de pagamento, e-mail |

## 3. Context map

**O que é:** o mapa de como os contextos se **relacionam**.

| Relação | Em uma frase |
|---|---|
| ***Partnership*** | Duas equipes planejam **juntas** |
| ***Shared Kernel*** | Um pedaço de modelo **compartilhado** |
| ***Customer/Supplier*** | Quem fornece **ouve** as necessidades de quem consome |
| ***Conformist*** | Quem consome **aceita** o modelo do outro como é |
| ***Anticorruption Layer*** | Uma camada **traduz** e protege o modelo |
| ***Open Host Service*** | Uma API aberta para **muitos** consumidores |
| ***Published Language*** | Formato **documentado** e comum |
| ***Separate Ways*** | **Sem** integração |

> [!DECORE]
> ***Conformist* aceita. *Anticorruption Layer* traduz.**

## 4. Entity e value object

**O que é:** os dois tipos básicos de objeto do domínio.

| | ***Entity*** | ***Value Object*** |
|---|---|---|
| Definido por | **Identidade** | **Valores** |
| Muda? | Sim, e continua a mesma | **Imutável**: troca-se por outro |
| Igualdade | Mesmo **ID** | Mesmos **atributos** |
| Exemplos | `Cliente`, `Conta` | `Dinheiro`, `CPF`, `Endereco`, `Periodo` |

```java
public record Dinheiro(BigDecimal valor, String moeda) {
    public Dinheiro somar(Dinheiro outro) {
        return new Dinheiro(valor.add(outro.valor), moeda);
    }
}
```

> [!PEGADINHA]
> O mesmo conceito pode mudar conforme o contexto. A cédula é *value object* para o caixa, mas é *entity* para a Casa da Moeda, que controla o **número de série**.

## 5. Aggregate, repository e os demais

**O que é:** as peças que mantêm o domínio consistente.

| Peça | Papel |
|---|---|
| ***Aggregate*** | Grupo de objetos tratado como **uma unidade** de consistência |
| ***Aggregate Root*** | A *entity* que é a **única porta de entrada** do grupo |
| ***Repository*** | Busca e guarda **agregados**, escondendo o banco |
| ***Domain Service*** | Regra que **não cabe** em um objeto só |
| ***Domain Event*** | Algo que **aconteceu** no domínio: `ContaBloqueada` |
| ***Factory*** | Cria objetos **complexos** |

Regras dos agregados:
- Quem está de fora só fala com a **raiz**.
- Um agregado referencia outro pelo **ID**.
- O ideal é **uma transação por agregado**; entre agregados, consistência eventual, por eventos.
- **Um repositório por agregado**, não por tabela.

> [!EXEMPLO]
> `Pedido` é a raiz e `ItemPedido` fica dentro. Para incluir um item, chama-se `pedido.adicionarItem()`, que confere o limite. Ninguém altera o item por fora.

> [!PEGADINHA]
> ***Domain Service*** tem **regra de negócio**. ***Application Service*** só **coordena**: busca, chama o domínio e salva.

**Modelo anêmico** é o erro a evitar: classes só com *getters* e *setters*, e toda a regra espalhada em serviços.

# Questões

### FGV 2025 | MPU, Analista do MPU, Desenvolvimento de Sistemas, questão 71

Após um estudo aprofundado sobre a sistemática de gestão de processos e do sistema digital que a apoia – o SisGEPRO 1.0 –, a Equipe de Soluções Técnicas (EST) identificou que há conceitos do negócio que não são compreendidos por algumas das partes envolvidas na sustentação do sistema, levando a erros de codificação. Assim, dada a complexidade do negócio e a obsolescência do SisGEPRO 1.0, a EST recomendou o desenvolvimento de uma nova versão do sistema – o SisGEPRO 2.0 – aplicando a abordagem *Domain-Driven Design* (DDD).

Em conformidade com o DDD, o arquiteto de *software*, após a modelagem dos conceitos do domínio, irá:

(A) organizar um repositório (*Repository*) para que outras camadas tenham acesso à lógica necessária para acesso a objetos;
(B) definir o modelo de domínio (*Domain Model*) acoplado às necessidades de armazenamento de objetos e suas referências;
(C) codificar uma fábrica (*Factory*) para definir a estratégia de criação e armazenamento de objetos do domínio;
(D) especificar agregados (*Aggregates*) para garantir a consistência das mudanças em objetos num modelo com associações complexas;
(E) projetar serviços (*Services*) para atender a ações que se refiram a Entidades ou Objetos de valor específicos.
Gabarito: D
Comentário: consistência das mudanças é o papel do agregado. A *Factory* (C) só **cria**, não armazena, e o *Service* (E) atende ações que **não** pertencem a uma entidade específica.

### Inédita

Em um sistema bancário, a classe `Dinheiro` tem valor e moeda, não possui identificador, é imutável, e duas instâncias com os mesmos dados são consideradas iguais. No DDD, trata-se de

(A) uma *Entity*.
(B) um *Value Object*.
(C) um *Aggregate Root*.
(D) um *Repository*.
(E) um *Domain Event*.
Gabarito: B
Comentário: sem ID, imutável e igual pelos valores: as três marcas do *value object*.

### Inédita

Em um banco, a palavra "cliente" significa, para a área de Crédito, alguém com *score* e renda; para o Atendimento, alguém com chamados abertos. A equipe decidiu manter dois modelos separados, cada um válido dentro de sua fronteira. O conceito aplicado foi o de

(A) *Shared Kernel*.
(B) *Aggregate*.
(C) *Factory*.
(D) *Domain Service*.
(E) *Bounded Context*.
Gabarito: E
Comentário: fronteira em que o termo tem um único significado. No *Shared Kernel* (A), as áreas dividiriam parte do mesmo modelo.

### Inédita

No agregado `Pedido`, formado por `Pedido` e `ItemPedido`, a regra "o total não pode ultrapassar o limite do cliente" deve ser sempre respeitada. Para isso, segundo o DDD,

(A) as alterações dos itens devem passar por `Pedido`, que é a raiz do agregado.
(B) cada `ItemPedido` deve ter o próprio repositório.
(C) qualquer classe pode alterar `ItemPedido` diretamente.
(D) a regra deve ficar na interface gráfica.
(E) `Pedido` e `ItemPedido` devem ficar em *bounded contexts* diferentes.
Gabarito: A
Comentário: a raiz é a única porta de entrada e, por isso, consegue garantir a regra. O repositório é um por **agregado** (B).

### Inédita

Um novo sistema precisa consumir dados de um *mainframe* cujo modelo é confuso. A equipe criou uma camada que traduz esses dados para os conceitos do novo domínio, sem deixar os termos antigos entrarem no código. No *Context Map*, essa relação é

(A) *Conformist*.
(B) *Shared Kernel*.
(C) *Partnership*.
(D) *Anticorruption Layer*.
(E) *Separate Ways*.
Gabarito: D
Comentário: a camada que **traduz e protege** é a ACL. No *Conformist*, o novo sistema adotaria o modelo confuso como está.

### Inédita

A transferência entre duas contas envolve uma regra de negócio que não pertence naturalmente a nenhuma delas isoladamente. No DDD, essa regra deve ser colocada em

(A) um *Value Object*.
(B) um *Repository*.
(C) um *Domain Service*.
(D) um *Controller*.
(E) uma tabela de banco de dados.
Gabarito: C
Comentário: regra de domínio que envolve mais de um objeto vai para o *domain service*. O repositório (B) cuida só de buscar e guardar.

### Inédita

Sobre os subdomínios no DDD estratégico, para um banco cujo diferencial competitivo é a análise de crédito própria, é recomendável

(A) comprar pronta a análise de crédito e desenvolver internamente o envio de e-mails.
(B) tratar a análise de crédito como *core domain* e concentrar nela o maior investimento de modelagem.
(C) tratar todos os subdomínios com o mesmo nível de investimento.
(D) classificar a folha de pagamento como *core domain*.
(E) criar um único modelo de dados para toda a empresa.
Gabarito: B
Comentário: o *core* é o que diferencia a empresa e merece o melhor esforço. E-mail e folha são genéricos: vale comprar pronto.
