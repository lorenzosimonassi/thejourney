---
topico: ba09ea558733d0fc
menu: SOA
titulo: Arquitetura orientada a serviços (SOA)
---
## O que focar

1. **Os princípios:** baixo acoplamento, contrato e reuso.
2. **O papel do ESB.**
3. **A trinca clássica:** SOAP, WSDL e UDDI.

## 1. O que é SOA

**O que é:** organizar os sistemas da empresa como **serviços reutilizáveis**, que conversam por **contratos** bem definidos.

> [!EXEMPLO]
> "Consultar CPF" vira um serviço. Crédito, cadastro e cartões usam o mesmo, em vez de cada um ter a sua cópia.

> [!PEGADINHA]
> SOA é um **estilo de arquitetura**, não um produto nem um protocolo. Dá para fazer SOA **sem** SOAP e sem ESB.

## 2. Os princípios

**O que é:** as características que um bom serviço deve ter.

| Princípio | Em uma frase |
|---|---|
| **Baixo acoplamento** | Um serviço depende o mínimo possível do outro |
| **Contrato padronizado** | A interface diz tudo o que é preciso para usar |
| **Abstração** | Esconde como funciona por dentro |
| **Reuso** | Serve a mais de um sistema |
| **Autonomia** | Controla a própria lógica |
| **Sem estado** | Não guarda dados entre as chamadas |
| **Descoberta** | Pode ser encontrado em um catálogo |
| **Composição** | Pode ser combinado com outros |

> [!DECORE]
> Em SOA, acoplamento **baixo** e coesão **alta**. Opção com "forte acoplamento" está errada.

## 3. Papéis e tecnologias

**O que é:** quem participa e o que cada sigla faz nos *web services* clássicos.

```text
        Registro (UDDI)
        /            \
   publica          procura
      /                \
Provedor <--- SOAP ---> Consumidor
  (contrato em WSDL)
```

| Sigla | Papel | Pense em |
|---|---|---|
| **SOAP** | Protocolo da **mensagem**, em XML | A carta |
| **WSDL** | **Descreve** o serviço, em XML | O manual |
| **UDDI** | **Registro** para publicar e procurar | A lista telefônica |

A mensagem SOAP tem **Envelope** (obrigatório), **Header** (opcional) e **Body** (obrigatório). O erro vai em **Fault**, **dentro do Body**, e aparece **no máximo uma vez**.

> [!DECORE]
> **SOAP** fala, **WSDL** descreve, **UDDI** encontra.

> [!PEGADINHA]
> SOAP é sempre **XML**, nunca JSON. Costuma usar HTTP, mas **não depende** dele.

## 4. ESB

**O que é:** o **barramento de serviços** (*Enterprise Service Bus*), um intermediário central por onde as mensagens passam.

O que ele faz:
- **Roteia** a mensagem para o destino certo.
- **Transforma** formatos, como XML em texto posicional.
- **Converte protocolos**, como HTTP em fila.
- **Monitora** e aplica segurança.

| Vantagem | Risco |
|---|---|
| Integra sistemas muito diferentes | Pode virar **gargalo** e **ponto único de falha** |
| Evita ligações ponto a ponto | Acumula regras e fica difícil de mudar |

> [!PEGADINHA]
> **Regra de negócio** não deve morar no ESB. Ele integra; quem decide é o serviço.

## 5. Orquestração, coreografia e governança

**O que é:** como os serviços se combinam e quem cuida das regras do conjunto.

| | **Orquestração** | **Coreografia** |
|---|---|---|
| Controle | **Central**, um maestro | **Distribuído**, cada um sabe a sua parte |
| Tecnologia típica | BPEL, motor de processo | Eventos |

A **governança SOA** define padrões de contrato, versões, donos dos serviços, segurança, níveis de serviço (SLA) e o catálogo.

> [!DECORE]
> **Orquestra** tem maestro. Na **coreografia**, cada dançarino sabe o seu passo.

# Questões

### FCC 2025 | TRT 1ª Região, Analista Judiciário, Tecnologia da Informação, questão 42

Um Tribunal Regional do Trabalho está modernizando seu sistema de gestão processual para melhorar a escalabilidade, segurança e manutenibilidade. A equipe de TI está avaliando diferentes arquiteturas para a nova solução e chegou à conclusão correta que

(A) uma arquitetura *peer-to-peer* (P2P) é ideal, pois designa um *host* como servidor e as outras máquinas como clientes. Como o servidor precisa estar online o tempo todo, oferece boa conectividade, garantindo a escalabilidade necessária aos sistemas judiciais.
(B) a melhor abordagem é utilizar arquitetura baseada em objetos distribuídos, pois permite que componentes remotos compartilhem diretamente seus estados e métodos, sem a necessidade de protocolos intermediários, através de objetos do tipo *trapper*, garantindo eficiência dos sistemas judiciais.
(C) uma arquitetura monolítica é a melhor escolha, pois centraliza toda a lógica do sistema judicial em um único código-fonte, facilitando a escalabilidade, a evolução modular e a manutenção ao evitar complexidades associadas à comunicação entre serviços.
(D) uma arquitetura orientada a serviços (SOA) é a mais indicada, pois permite a criação de módulos independentes que podem se comunicar por *web services* ou mensageria assíncrona, facilitando a reutilização, a escalabilidade e a integração com outros sistemas judiciais.
(E) o modelo cliente-servidor tradicional é o mais indicado, pois separa interface e processamento de dados, garantindo que a aplicação possa crescer sem necessidade de modificação na infraestrutura, além de oferecer desacoplamento adequado e modularidade necessária para integração com múltiplos serviços judiciais a sistemas externos usando o REST.
Gabarito: D
Comentário: módulos independentes, reuso e integração definem SOA. A letra A descreve cliente-servidor com o nome de P2P.

### FGV 2021 | Banestes, Analista em TI, Suporte e Infraestrutura, questão 53

Serviços web são comumente utilizados para implementar interoperabilidade entre sistemas de *software* em arquiteturas de computação distribuída. Sobre as tecnologias que oferecem suporte à Arquitetura Orientada a Serviços (SOA), é correto afirmar que:

(A) mensagens SOAP são documentos JSON, um formato compacto, de padrão aberto independente;
(B) uma definição DTD é uma representação gráfica do fluxo de dados através de um serviço web, modelando seus aspectos de negócio;
(C) WSDL é uma linguagem declarativa usada para realizar transformações sobre a mensagem SOAP;
(D) SOAP é um protocolo projetado para possibilitar a comunicação entre aplicações, independentemente de sistema operacional e linguagem de programação;
(E) UDDI é um protocolo de aplicação aberto que especifica os mecanismos de segurança e comunicação cifrada entre serviços web.
Gabarito: D
Comentário: questão do próprio Banestes. SOAP é XML (A), WSDL descreve o serviço (C) e UDDI é registro (E).

### FCC 2022 | TRT 22ª Região, Analista Judiciário, Tecnologia da Informação, questão 44

Para indicar informações de erro em uma mensagem SOAP, um Analista utilizou o elemento Fault, que

(A) só pode aparecer uma vez em cada mensagem.
(B) utiliza o subelemento `<faultname>` para identificar a falha.
(C) é obrigatório em toda mensagem SOAP.
(D) é filho do elemento `<header>`.
(E) utiliza o subelemento `<faultsource>` para indicar a causa da falha.
Gabarito: A
Comentário: o Fault é opcional, fica dentro do **Body** e aparece no máximo uma vez. No SOAP 1.1, os subelementos são `faultcode`, `faultstring`, `faultactor` e `detail`.

### Inédita

Em uma integração corporativa, um componente central recebe mensagens em XML por HTTP, converte-as para texto posicional e as entrega em uma fila do *mainframe*. Esse componente é um

(A) UDDI.
(B) ESB.
(C) WSDL.
(D) SGBD.
(E) CDN.
Gabarito: B
Comentário: rotear, transformar formato e converter protocolo são as funções do barramento de serviços.

### Inédita

Na concessão de crédito, um motor de processo central chama, em ordem, os serviços de cadastro, análise de risco e formalização, e decide o próximo passo conforme a resposta de cada um. Essa forma de composição de serviços é denominada

(A) coreografia.
(B) descoberta.
(C) orquestração.
(D) virtualização.
(E) replicação.
Gabarito: C
Comentário: há um controlador central, o maestro. Se cada serviço reagisse a eventos por conta própria, seria coreografia.

### Inédita

É uma prática **contrária** aos princípios de SOA:

(A) publicar contratos padronizados.
(B) esconder os detalhes internos do serviço.
(C) reutilizar um serviço em vários sistemas.
(D) combinar serviços para formar um processo maior.
(E) fazer um serviço depender da estrutura interna do banco de dados de outro.
Gabarito: E
Comentário: isso cria alto acoplamento. O consumidor só deve conhecer o **contrato**.
