---
topico: 62d84489fb5794a0
menu: Tipos de dados
titulo: Dados estruturados, semiestruturados e não estruturados
---
## O que focar

1. **Classificar um exemplo** nos três tipos.
2. **Por que XML e JSON são semiestruturados.**
3. **Qual armazenamento combina** com cada tipo.

## 1. Os três tipos

**O que é:** a classificação do dado pelo quanto ele segue uma **estrutura definida antes**.

| Tipo | Estrutura | Exemplos |
|---|---|---|
| **Estruturado** | **Rígida**, definida antes | Tabela de banco relacional, planilha padronizada |
| **Semiestruturado** | **Flexível**, vem **junto com o dado** | JSON, XML, YAML, HTML |
| **Não estruturado** | **Nenhuma** pré-definida | Texto livre, áudio, vídeo, imagem, PDF |

> [!DECORE]
> Estruturado: a estrutura está **na tabela**. Semiestruturado: está **no próprio dado**, em marcas ou chaves. Não estruturado: **não há**.

> [!PEGADINHA]
> **E-mail** divide opiniões: remetente, data e assunto têm estrutura, mas o corpo é texto livre. Se a questão falar só do **corpo**, é não estruturado.

## 2. Dados estruturados

**O que é:** dados em **linhas e colunas**, com tipo e tamanho definidos.

- Modelados com **MER** e normalização.
- Consultados com **SQL**.
- Mudar a estrutura exige alterar a tabela.

> [!EXEMPLO]
> `Conta(numero, agencia, saldo)`: toda conta tem exatamente esses campos, com esses tipos.

## 3. Dados semiestruturados

**O que é:** dados que se **autodescrevem**. Dois registros do mesmo tipo podem ter campos diferentes.

```json
{ "nome": "Ana", "telefones": ["27 9999-0000"] }
```

```xml
<cliente>
  <nome>Ana</nome>
  <telefone>27 9999-0000</telefone>
</cliente>
```

| | **JSON** | **XML** |
|---|---|---|
| Marca com | Chave e valor | *Tags* de abertura e fechamento |
| Listas | Nativas, com `[ ]` | Repetindo elementos |
| Atributos e comentários | Não tem | Tem |
| Esquema (opcional) | **JSON Schema** | **XSD** ou **DTD** |
| Tamanho | Mais leve | Mais verboso |

Ao modelar, a decisão principal é **aninhar ou referenciar**:
- **Aninhar:** o que é lido **junto**, como os itens de um pedido.
- **Referenciar:** o que é **compartilhado** ou cresce sem limite.

> [!PEGADINHA]
> Validar um XML com XSD **não** o torna estruturado. Nas provas, XML e JSON são semiestruturados.

## 4. Dados não estruturados

**O que é:** conteúdo sem modelo definido. Estima-se que seja a maior parte dos dados das empresas.

Para usar esse conteúdo, é preciso **extrair** algo dele:

| Conteúdo | Técnica |
|---|---|
| Texto | Processamento de linguagem natural, busca textual |
| Documento digitalizado | **OCR** |
| Áudio | Transcrição |
| Imagem e vídeo | Visão computacional |

O que se modela são os **metadados**: autor, data, tipo, tamanho, assunto.

> [!EXEMPLO]
> A foto do comprovante é não estruturada. A data, o tamanho e o CPF do cliente, guardados ao lado dela, são estruturados.

## 5. Onde guardar

**O que é:** a escolha do armazenamento conforme o tipo de dado.

| Tipo | Armazenamento comum |
|---|---|
| **Estruturado** | Banco relacional, Data Warehouse |
| **Semiestruturado** | Banco de documentos (MongoDB), coluna JSONB do PostgreSQL |
| **Não estruturado** | Armazenamento de objetos, Data Lake |

> [!DECORE]
> Esquema **antes** de gravar: *schema-on-write*, típico do relacional. Esquema **ao ler**: *schema-on-read*, típico do Data Lake.

# Questões

### Inédita

Considere os dados mantidos por um banco:

I. tabela relacional com agência, conta e saldo;
II. mensagens JSON recebidas de uma API;
III. gravações em áudio do atendimento telefônico.

Os itens I, II e III são, respectivamente, dados

(A) semiestruturados, estruturados e não estruturados.
(B) estruturados, semiestruturados e não estruturados.
(C) estruturados, não estruturados e semiestruturados.
(D) não estruturados, semiestruturados e estruturados.
(E) estruturados, estruturados e não estruturados.
Gabarito: B
Comentário: tabela é estruturada, JSON é semiestruturado e áudio é não estruturado.

### Inédita

Documentos XML são classificados como dados semiestruturados porque

(A) só podem ser armazenados em bancos de dados relacionais.
(B) não apresentam nenhuma forma de organização interna.
(C) exigem que todos os registros tenham exatamente os mesmos campos.
(D) precisam obrigatoriamente de um esquema XSD para existir.
(E) trazem marcações que descrevem os dados, sem obrigar uma estrutura rígida e fixa.
Gabarito: E
Comentário: as *tags* descrevem o conteúdo, e a estrutura pode variar entre documentos. O XSD (D) é opcional.

### Inédita

Um banco quer pesquisar por assunto em milhares de contratos digitalizados como imagem. Para transformar o conteúdo em texto pesquisável, o primeiro passo é aplicar

(A) normalização até a 3FN.
(B) validação com JSON Schema.
(C) OCR.
(D) particionamento de tabelas.
(E) compressão de dados.
Gabarito: C
Comentário: imagem é dado não estruturado. O reconhecimento óptico de caracteres (OCR) extrai o texto, que depois pode ser indexado.

### Inédita

Na modelagem de um documento JSON que representa um pedido, os itens são sempre lidos junto com o pedido, são poucos e não são usados por outros documentos. A modelagem mais adequada é

(A) aninhar os itens dentro do documento do pedido.
(B) criar um documento por item e referenciá-lo por chave.
(C) guardar os itens em um arquivo de texto separado.
(D) repetir o documento do pedido para cada item.
(E) converter os itens em atributos de uma *tag* XML.
Gabarito: A
Comentário: lidos juntos, em pequena quantidade e sem compartilhamento: aninhar evita buscas extras. Referenciar (B) faria sentido se os itens fossem compartilhados ou crescessem sem limite.

### Inédita

Em relação aos dados estruturados, é correto afirmar que

(A) dispensam a definição prévia de tipos e tamanhos.
(B) são representados principalmente por vídeos e imagens.
(C) permitem que cada registro tenha campos livres e diferentes.
(D) seguem um esquema definido previamente, como o das tabelas relacionais.
(E) têm o esquema aplicado somente no momento da leitura.
Gabarito: D
Comentário: esquema definido antes da gravação é a característica do dado estruturado. A letra E descreve o *schema-on-read*.
