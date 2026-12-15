---
topico: f865e7dad76576ad
menu: XML e XSD
titulo: XML e XML Schema
---
## O que focar

1. **Bem formado × válido.**
2. **XSD:** `sequence`, `choice`, `minOccurs` e `maxOccurs`.
3. **Mensagem SOAP:** quais partes são obrigatórias.

## 1. Estrutura do XML

**O que é:** uma linguagem de marcação em que **você cria as tags**. Serve para guardar e transportar dados, e não para exibir.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<clientes>
  <cliente id="10">
    <nome>Ana</nome>
    <email/>
  </cliente>
</clientes>
```

| | Elemento | Atributo |
|---|---|---|
| Exemplo | `<nome>Ana</nome>` | `id="10"` |
| Pode ter filhos | **Sim** | Não |
| Pode repetir | Sim | Não, no mesmo elemento |
| Comum para | Dados | Identificadores e metadados |

> [!DECORE]
> Um elemento pode conter **atributos, texto e outros elementos**.

> [!PEGADINHA]
> A declaração `<?xml ...?>`, quando existe, deve ser a **primeira coisa** do arquivo, sem nem um espaço antes.

## 2. Bem formado e válido

**O que é:** dois níveis de correção.

**Bem formado** (segue a sintaxe):
- Um único elemento **raiz**.
- Toda tag fechada, na ordem certa.
- Maiúsculas e minúsculas **diferem**: `<Nome>` não fecha com `</nome>`.
- Valores de atributo entre aspas.
- `<` e `&` escritos como `&lt;` e `&amp;`, ou dentro de `CDATA`.

**Válido:** bem formado **e** de acordo com um esquema (XSD ou DTD).

> [!PEGADINHA]
> Todo XML válido é bem formado. Nem todo bem formado é válido.

## 3. XML Schema (XSD)

**O que é:** o arquivo que define **o que pode** existir no XML: elementos, tipos e quantidades.

```xml
<xs:element name="cliente">
  <xs:complexType>
    <xs:sequence>
      <xs:element name="nome" type="xs:string"/>
      <xs:element name="fone" type="xs:string"
                  minOccurs="0" maxOccurs="unbounded"/>
    </xs:sequence>
    <xs:attribute name="id" type="xs:integer" use="required"/>
  </xs:complexType>
</xs:element>
```

| Recurso | Significa |
|---|---|
| `simpleType` | Só texto, sem filhos nem atributos |
| `complexType` | Com filhos **ou atributos** |
| `sequence` | Todos, **na ordem** |
| `choice` | **Um** deles |
| `all` | Todos, em qualquer ordem |

| | XSD | DTD |
|---|---|---|
| Escrito em XML | **Sim** | Não |
| Tipos de dados | Muitos | Quase nenhum |
| *Namespaces* | Sim | Não |

> [!DECORE]
> Sem indicação, `minOccurs` e `maxOccurs` valem **1**: aparece uma vez, obrigatoriamente.

## 4. SOAP e namespaces

**O que é:** o SOAP é um protocolo que envia mensagens em XML. Já o ***namespace*** (`xmlns`) evita conflito entre tags de mesmo nome.

| Parte do SOAP | Obrigatória? | Papel |
|---|---|---|
| **Envelope** | Sim | A raiz; identifica a mensagem |
| **Header** | Não | Informações extras, como segurança |
| **Body** | Sim | A requisição ou a resposta |
| **Fault** | Não | Erros; fica **dentro** do Body |

> [!DECORE]
> Obrigatórios: **Envelope e Body**. O contrato do serviço é o **WSDL**.

> [!EXEMPLO]
> **XPath** localiza partes do XML, e **XSLT** transforma em outro formato, como HTML.

# Questões

### FCC 2021 | TJ-SC, Analista de Sistemas, questão 26

No trecho da mensagem SOAP abaixo um `GetProcesso` é enviado para o servidor, passando como parâmetro o número de um processo.

```xml
<__I__ xmlns:m="https://www.tjsc.jus.br/processo">
     <m:GetProcesso>
        <m:NumeroProcesso>20120385259</m:NumeroProcesso>
     </m:GetProcesso>
</__I__ >
```

Nesse trecho, em condições ideais, a lacuna **I** deve ser corretamente preenchida por

(A) `soap:Data`
(B) `soap:Fault`
(C) `soap:Header`
(D) `soap:RequestValue`
(E) `soap:Body`
Gabarito: E
Comentário: A requisição e seus parâmetros vão no **Body**. O Header leva dados auxiliares, e o Fault, erros. `Data` e `RequestValue` não existem.

### FCC 2019 | TJ-MA, Analista Judiciário, Analista de Sistemas – Desenvolvimento, questão 50

O SOAP é um protocolo que permite que aplicações troquem informações no formato XML via HTTP. Uma mensagem SOAP

(A) deve conter um elemento `Header` com informações de cabeçalho.
(B) pode ou não conter um elemento `Envelope` para identificar a mensagem como SOAP.
(C) não deve conter uma referência a *Document Type Definition* – DTD.
(D) pode ou não conter um elemento `Body` com requisições e respostas.
(E) deve conter um elemento `Fault` para tratar erros e mostrar informações de status.
Gabarito conferido: C
Comentário: A especificação **proíbe** DTD na mensagem. As demais invertem o que é obrigatório (Envelope e Body) e o que é opcional (Header e Fault).

### FGV 2018 | Banestes, Analista em TI, Desenvolvimento de Sistemas, questão 46

Com referência à sintaxe do formato XML, um elemento (*XML element*) pode conter:

(A) atributos, texto e formato;
(B) atributos, texto e outros elementos XML;
(C) atributos, texto, outros elementos XML e arrays;
(D) texto, formato e outros elementos XML;
(E) texto, outros elementos XML e arrays.
Gabarito conferido: B
Comentário: XML não tem **array** (isso é JSON): para uma lista, repete-se o elemento. E "formato" não faz parte do XML, que só descreve dados.

### Inédita

Um documento XML tem raiz única, todas as tags fechadas corretamente e atributos entre aspas, mas contém um elemento que não está previsto no XSD associado. Esse documento é

(A) bem formado e válido.
(B) válido, mas não bem formado.
(C) inválido e malformado.
(D) bem formado, mas não válido.
(E) aceito pelo XSD, pois a sintaxe está correta.
Gabarito: D
Comentário: A **sintaxe** está certa (bem formado), mas ele desobedece ao **esquema** (não válido).

### Inédita

Em um XSD, o elemento `telefone` foi declarado com `minOccurs="0"` e `maxOccurs="unbounded"`. Isso significa que ele

(A) pode não aparecer ou aparecer qualquer número de vezes.
(B) deve aparecer exatamente uma vez.
(C) deve aparecer ao menos uma vez.
(D) pode aparecer no máximo uma vez.
(E) não pode aparecer no documento.
Gabarito: A
Comentário: Mínimo zero o torna **opcional**, e *unbounded* tira o limite. Sem esses atributos, o padrão seria exatamente uma vez.
