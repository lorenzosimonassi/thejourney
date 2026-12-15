---
topico: 36f39e1c644b8a7a
menu: Chave-valor
titulo: Bancos chave-valor (Redis e DynamoDB)
---
## O que focar

1. **O modelo:** uma chave, um valor. Busca **só pela chave**.
2. **Redis × DynamoDB:** memória ou nuvem gerenciada.
3. **Cache e TTL:** o uso mais cobrado.

## 1. O modelo chave-valor

**O que é:** o NoSQL mais simples. Funciona como um dicionário: você entrega a **chave** e recebe o **valor**.

| Bom para | Ruim para |
|---|---|
| **Cache** de consultas | Buscar pelo **conteúdo** do valor |
| **Sessão** de quem está logado | Relacionar dados |
| Carrinho de compras, contadores | Relatórios e agrupamentos |

> [!DECORE]
> Sabe a chave? É rapidíssimo. Não sabe? Escolha outro tipo de banco.

## 2. Redis

**O que é:** um banco chave-valor que trabalha em **memória**, com resposta em menos de um milissegundo. O valor pode ser mais que um texto.

| Estrutura | Exemplo de uso |
|---|---|
| **String** | Contador de acessos |
| **Hash** | Campos de um usuário |
| **List** | Fila de tarefas |
| **Set** | Itens sem repetição |
| **Sorted Set** | *Ranking* por pontos |

```text
SET sessao:42 "ana" EX 1800    -- grava e expira em 30 minutos
GET sessao:42
INCR acessos                   -- soma 1
```

**TTL** (*time to live*) é o prazo de validade da chave. Acabou o tempo, ela some sozinha.

> [!PEGADINHA]
> Estar em memória **não** quer dizer que tudo se perde ao desligar. O Redis pode gravar em disco: **RDB** tira fotos de tempos em tempos e **AOF** registra cada gravação.

## 3. DynamoDB

**O que é:** o banco chave-valor e de documentos da **AWS**, totalmente gerenciado: não há servidor para cuidar.

- A **chave de partição** decide em que parte física o item fica.
- A **chave de classificação** é opcional e ordena os itens da mesma partição.
- A leitura é **eventualmente consistente** por padrão. A consistência forte é opcional.

| | **Redis** | **DynamoDB** |
|---|---|---|
| Onde guarda | Memória, com cópia opcional em disco | Disco (SSD) |
| Administração | Sua ou de um provedor | Da AWS |
| Papel comum | **Cache** e sessão | Banco **principal** |

> [!ATENCAO]
> Chave de partição com poucos valores, como "UF", concentra o acesso em um ponto só: é a **partição quente**. Prefira algo variado, como o CPF.

## 4. Cache na prática

**O que é:** guardar a resposta pronta para não repetir a consulta cara. O padrão mais comum é o ***cache-aside***:

1. Procura no cache.
2. **Achou:** devolve.
3. **Não achou:** busca no banco, grava no cache com TTL e devolve.

> [!PEGADINHA]
> O risco do cache é devolver dado **desatualizado**. O TTL limita por quanto tempo isso pode acontecer.

# Questões

### Inédita

Um *internet banking* precisa guardar a sessão de cada pessoa logada, buscando-a sempre pelo identificador, com resposta muito rápida e expiração automática após 10 minutos. O banco mais adequado é

(A) o Neo4j, por percorrer os relacionamentos da sessão.
(B) o Cassandra, por agrupar as sessões em famílias de colunas.
(C) o Redis, por ser chave-valor em memória, com TTL.
(D) um Data Warehouse, por guardar o histórico das sessões.
(E) o H2, por oferecer um modo servidor via TCP.
Gabarito: C
Comentário: busca por chave, velocidade e expiração automática descrevem o Redis. O TTL de 600 segundos apaga a sessão sozinho.

### Inédita

A principal **limitação** de um banco puramente chave-valor é

(A) não permitir a expiração de dados.
(B) exigir um esquema fixo para todos os valores.
(C) não permitir a divisão dos dados entre máquinas.
(D) aceitar apenas valores numéricos.
(E) a dificuldade de buscar registros pelo conteúdo do valor.
Gabarito: E
Comentário: o banco encontra rápido pela chave, mas não enxerga o que há no valor. "Todos os clientes de Vitória" não é uma busca natural nesse modelo.

### Inédita

Sobre a persistência no Redis, é correto afirmar que

(A) não existe, pois os dados ficam somente na memória.
(B) é feita obrigatoriamente em um banco relacional externo.
(C) RDB registra cada comando de gravação em um arquivo de log.
(D) RDB grava fotos periódicas e AOF registra cada gravação.
(E) AOF é o prazo de validade definido para cada chave.
Gabarito: D
Comentário: RDB é a foto de tempos em tempos e pode perder o que veio depois dela. AOF é o registro das gravações. O prazo de validade é o TTL.

### Inédita

Uma tabela do DynamoDB foi criada com a chave de partição `uf`. Como 80% dos clientes são do Espírito Santo, quase todos os acessos caem na mesma partição. A correção adequada é

(A) trocar a leitura para o modo eventualmente consistente.
(B) adotar uma chave de partição com valores variados, como o CPF.
(C) usar `uf` também como chave de classificação.
(D) reduzir a quantidade de atributos de cada item.
(E) incluir um TTL de um dia em todos os itens.
Gabarito: B
Comentário: é o problema da partição quente. Uma chave com muitos valores diferentes espalha os dados e os acessos.
