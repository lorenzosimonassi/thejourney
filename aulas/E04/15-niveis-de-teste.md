---
topico: ca1cb0700974e756
menu: Níveis de teste
titulo: Testes unitários, de integração, de sistema e de aceitação
---
## O que focar

1. **Reconhecer o nível** pela descrição.
2. **Alfa × beta:** onde e com quem.
3. **Integração:** *top-down* usa *stub*, *bottom-up* usa *driver*.

## 1. Os quatro níveis

**O que é:** o teste cresce junto com o software, da menor parte até o uso real.

| Nível | Testa | Quem costuma fazer | Compara com |
|---|---|---|---|
| **Unitário** | Uma parte **isolada** | Desenvolvedor | Projeto detalhado, código |
| **Integração** | A **conversa** entre as partes | Desenvolvedor, testador | Arquitetura, interfaces |
| **Sistema** | O sistema **completo** | Equipe de testes | Requisitos do sistema |
| **Aceitação** | Se **serve ao cliente** | Cliente, usuário | Necessidade do negócio |

> [!DECORE]
> **U-I-S-A:** Unidade, Integração, Sistema, Aceitação.

> [!PEGADINHA]
> Teste de **sistema** é feito pela **equipe**. Teste de **aceitação** é do **cliente**. Os dois usam o sistema completo.

## 2. Modelo V

**O que é:** o desenho que liga cada fase do desenvolvimento ao teste que a confere.

| Fase | Teste correspondente |
|---|---|
| Necessidades do negócio | **Aceitação** |
| Requisitos do sistema | **Sistema** |
| Arquitetura | **Integração** |
| Projeto detalhado e código | **Unitário** |

> [!EXEMPLO]
> Um erro na regra "limite noturno de R$ 1.000" nasce nos requisitos. No V, quem deve pegá-lo é o teste do mesmo andar: o de sistema.

## 3. Integração na prática

**O que é:** a ordem em que as partes são juntadas.

| Estratégia | Começa por | Precisa de |
|---|---|---|
| ***Top-down*** | Módulos de **cima** | ***Stub***: finge ser o módulo de **baixo** |
| ***Bottom-up*** | Módulos de **baixo** | ***Driver***: finge ser quem **chama** |
| **Sanduíche** | As duas pontas | Os dois |
| ***Big bang*** | **Tudo de uma vez** | Nada, mas é difícil achar a causa do problema |

> [!DECORE]
> ***Stub* é chamado**. ***Driver* chama** (dirige).

## 4. Aceitação: alfa, beta e UAT

**O que é:** a etapa em que o usuário diz se aceita.

| Teste | Onde | Com quem |
|---|---|---|
| **Alfa** | Ambiente **do desenvolvedor**, controlado | Usuários, com a equipe por perto |
| **Beta** | Ambiente **do usuário**, real | Usuários, **sem** a equipe |
| **UAT** | Homologação | Usuários do cliente, antes de aprovar |

Há ainda a aceitação **operacional**, que verifica cópia de segurança, recuperação e instalação, e a **contratual** ou **regulatória**.

> [!DECORE]
> **A**lfa vem **a**ntes, em casa. **B**eta vai para a rua.

> [!PEGADINHA]
> Alfa e beta são testes de **aceitação**, não de sistema. E, no beta, quem desenvolveu **não** controla o ambiente.

# Questões

### FCC 2023 | TRT 15ª Região, Analista Judiciário, Tecnologia da Informação, questão 53

Suponha que um Analista de um tribunal está realizando testes de *software* e estudou os seguintes textos:

I. *Verifica se diferentes módulos ou serviços usados pelo seu aplicativo funcionam bem juntos. Envolve testar diferentes módulos de um aplicativo de software como um grupo. Um aplicativo de software é composto de diferentes submódulos que trabalham juntos para diferentes funcionalidades. A execução desses tipos de testes tem um custo maior, uma vez que exigem que várias partes do aplicativo estejam ativas e em execução.*
II. *Verifica os recursos, funcionalidades e usabilidade de negócios críticos. Garante que os recursos e funcionalidades do software estejam se comportando como esperado sem qualquer falha. Valida principalmente toda a aplicação em relação às especificações mencionadas no documento Software Requirement Specification (SRS), (especificação de requisitos de software).*

Os tipos de teste relatados nos textos acima são, correta e respectivamente,

(A) Unitário e Funcional.
(B) Funcional e Integração.
(C) Unitário e Integração.
(D) Integração e Funcional.
(E) Funcional e Unitário.
Gabarito: D
Comentário: "funcionam bem juntos" é integração. "Em relação às especificações" é funcional. Esta questão também aparece no módulo 1.

### FCC 2021 | TJ-SC, Analista de Sistemas, questão 38

Considere que a separação de ambientes no TJUSC, de forma hipotética, funcione em três partes: desenvolvimento, testes (com os servidores I e II) e produção.

O ambiente de desenvolvimento é utilizado pelos desenvolvedores para construir o *software*, reunindo máquinas nas quais o código é implementado. O ambiente de produção corresponde àquele em que os usuários finais utilizarão o *software*. O ambiente de testes

(A) possui infraestrutura que não corre o risco de ficar desatualizada, devido ao fato de o servidor I ser uma cópia do ambiente de produção e o servidor II ser uma cópia do servidor de desenvolvimento. Este ambiente deve espelhar o máximo possível o ambiente de desenvolvimento, de forma a buscar garantir sucesso na execução dos testes.
(B) deve ser distinto do ambiente de homologação, por isso os servidores I e II são cópias de segurança do ambiente de desenvolvimento. Não é recomendável montar o ambiente de testes usando virtualização, pois essa técnica não garante recursos suficientes para que não haja queda de desempenho do sistema, podendo comprometer a confiabilidade dos testes.
(C) corresponde ao ambiente de homologação, no qual o desenvolvedor publica o *software* para submetê-los aos testes alpha. É um ambiente criado para replicar todas as condições do ambiente de produção, contribuindo para a eficiência na execução dos testes e qualidade final da entrega.
(D) realiza os testes de desempenho, de carga, de esforço/estresse e de longevidade, que requerem um ambiente de testes similar ao de produção. Mas os testes de segurança não podem espelhar o ambiente de produção, devendo ser executados em ambiente similar ao de desenvolvimento, para que os testes exponham as vulnerabilidades do programador.
(E) deve estar preparado para os testes manuais, essenciais ao desenvolvimento ágil tanto no Scrum como no XP. Em ambas as metodologias, ter agilidade e trabalhar com testes automatizados não condiz com o mundo real.
Gabarito: C
Comentário: homologação imita a **produção** e recebe os testes alfa. A letra A imita o ambiente errado (desenvolvimento). A figura da prova foi resumida em texto.

### Inédita

Antes do lançamento nacional, um banco liberou o novo aplicativo para 500 clientes, que o usaram em seus próprios celulares, no dia a dia, e enviaram os problemas encontrados. Esse teste é denominado

(A) alfa.
(B) unitário.
(C) beta.
(D) de integração.
(E) de fumaça.
Gabarito: C
Comentário: usuários reais, no ambiente deles e sem a equipe por perto: teste beta. No alfa, o ambiente seria o do desenvolvedor.

### Inédita

Na integração *bottom-up*, os módulos de nível mais baixo são testados primeiro. Como os módulos que os chamam ainda não existem, é preciso criar

(A) *drivers*.
(B) *stubs*.
(C) *baselines*.
(D) *sprints*.
(E) *mocks* de interface gráfica.
Gabarito: A
Comentário: o *driver* faz o papel de quem chama. O *stub* (B) substitui o módulo chamado e é usado no *top-down*.

### Inédita

Para verificar se um método de cálculo de tarifa retorna o valor correto, o desenvolvedor o testou isoladamente, substituindo o acesso ao banco de dados por um objeto simulado. Trata-se de um teste

(A) de sistema.
(B) de integração.
(C) de aceitação.
(D) alfa.
(E) unitário.
Gabarito: E
Comentário: "isoladamente" e dependência simulada indicam teste unitário. Com o banco real, seria integração.
