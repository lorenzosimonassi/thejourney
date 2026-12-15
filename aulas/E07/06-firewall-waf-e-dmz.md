---
topico: 342884ae3cbdb224
menu: Firewall, WAF e DMZ
titulo: Firewall, WAF, UTM, DMZ, proxy e NAC
---
## O que focar

1. **Filtro de pacotes × *stateful* × WAF:** até que camada cada um enxerga.
2. **DMZ:** o que fica dentro dela e por quê.
3. **Ligar a ferramenta à descrição.** É o formato mais comum.

## 1. Tipos de firewall

**O que é:** o controle que **permite ou bloqueia** o tráfego, conforme regras.

| Tipo | Analisa | Palavra-chave |
|---|---|---|
| **Filtro de pacotes** | IP, porta e protocolo, **pacote a pacote** | *Stateless*, rápido |
| ***Stateful inspection*** | Também o **estado da conexão** | "Conexões em andamento" |
| ***Proxy* de aplicação** | O **conteúdo** da aplicação | Intermediário |
| **NGFW** | Aplicação, usuário, ameaças | Nova geração |

> [!DECORE]
> "Verifica as **conexões TCP em andamento**" → ***stateful***. "Só **IP de origem e destino**" → **filtro de pacotes**.

> [!PEGADINHA]
> Boa prática: **negar tudo** e liberar só o necessário (*default deny*).

## 2. WAF, UTM e NAC

**O que é:** três siglas que a banca mistura.

| Sigla | Protege | Como |
|---|---|---|
| **WAF** | **Aplicações web** | Filtra **HTTP**: SQL Injection, XSS |
| **UTM** | A rede da empresa | **Várias funções em um** equipamento |
| **NAC** | O **acesso à rede** | Verifica o **dispositivo** antes de deixar entrar |

> [!EXEMPLO]
> *Notebook* sem antivírus tenta entrar na rede da agência. O **NAC** o coloca em uma rede de quarentena até ser atualizado.

> [!PEGADINHA]
> *Firewall* comum **não vê** SQL Injection: para ele, é só tráfego na porta 443 permitida. Quem vê é o **WAF**.

## 3. DMZ

**O que é:** uma rede **intermediária** para o que precisa ser acessado **pela internet**.

```text
INTERNET --[firewall 1]-- DMZ --[firewall 2]-- REDE INTERNA
                          site                 banco de dados
                          e-mail               sistemas
```

- O site público fica **na DMZ**.
- O banco de dados fica **na rede interna**.
- Se o site for invadido, ainda há outra barreira.

> [!DECORE]
> Público na **DMZ**. Dado sensível na **interna**.

## 4. Proxy

**O que é:** um **intermediário**. Muda conforme **quem** ele representa.

| | ***Proxy* direto** | ***Proxy* reverso** |
|---|---|---|
| Fica na frente dos | **Usuários** | **Servidores** |
| Serve para | Filtrar sites, *cache*, esconder o cliente | Balancear, TLS, esconder o servidor |

> [!DECORE]
> **Direto** protege **quem navega**. **Reverso** protege **quem serve**.

## 5. Antivírus e antispam

**O que é:** proteções do dia a dia.

| Técnica do antivírus | Detecta |
|---|---|
| **Assinatura** | Ameaça **já conhecida** |
| **Heurística e comportamento** | Ameaça **nova**, por suspeita |

No e-mail, três registros no DNS combatem a falsificação do remetente:

| Registro | Diz |
|---|---|
| **SPF** | **Quais servidores** podem enviar pelo domínio |
| **DKIM** | A mensagem tem **assinatura digital** |
| **DMARC** | **O que fazer** se SPF e DKIM falharem |

# Questões

### FGV 2026 | Dataprev, Analista de TI, Segurança Cibernética e Proteção de Dados, questão 55

No âmbito das operações de segurança da informação (SecOps), diferentes ferramentas e tecnologias defensivas são empregadas para mitigar riscos e conter ameaças em pontos distintos da infraestrutura de rede corporativa. Relacione as ferramentas de segurança listadas a seguir às suas respectivas funções e características operacionais primárias.

1. Intrusion Prevention System (IPS)
2. Proxy Web
3. Antivírus
4. Web Application Firewall (WAF)
( ) Atua como intermediário nas requisições dos usuários da rede interna para a Internet, possibilitando a filtragem e o controle de acesso com base em URLs, domínios e categorias de conteúdo.
( ) Analisa o tráfego da camada 7 do modelo OSI direcionado a servidores e serviços web, sendo projetado especificamente para detectar e bloquear ameaças direcionadas ao ecossistema web.
( ) Opera tipicamente nas estações de trabalho e servidores, realizando a varredura e a monitoração de arquivos e processos em execução na memória para detectar, bloquear ou colocar em quarentena códigos maliciosos.
( ) É um dispositivo posicionado em linha (inline) no fluxo de rede que inspeciona pacotes, identificando assinaturas de ataques conhecidos ou desvios de protocolo e descartando ativamente o tráfego hostil em tempo real.

Assinale a opção que indica a relação correta, segundo a ordem apresentada.

(A) 2, 4, 3 e 1.
(B) 1, 4, 3 e 2.
(C) 2, 1, 4 e 3.
(D) 4, 2, 1 e 3.
(E) 3, 1, 2 e 4.
Gabarito: A
Comentário: intermediário dos usuários é o *proxy* (2), camada 7 web é o WAF (4), arquivos e processos é o antivírus (3) e *inline* é o IPS (1).

### FCC 2022 | TRT 23ª Região, Analista Judiciário, Tecnologia da Informação, questão 24

Uma Analista sugeriu como sistema de proteção o uso de

(A) firewall UTM, que oferece ganhos de performance, uma vez que todas as funções de segurança estão descentralizadas em diversos consoles de gerenciamento e dispositivos instalados nos ambientes da organização.
(B) WAF, que protege a identidade da máquina cliente com o uso de um intermediário, sendo uma solução melhor que o proxy direto, que atua em nome do servidor e o protege contra a exposição aos riscos.
(C) WAF abrangente, que protege todos os aplicativos contra vários tipos de ameaças, incluindo o Over World Application Security Program (OWASP) top 15, o consenso sobre os riscos de segurança mais críticos para os aplicativos da web.
(D) DMZ com firewall duplo, em que o firewall externo é utilizado para direcionar o tráfego da internet para a DMZ apenas, enquanto o outro é utilizado para direcionar o tráfego da DMZ para a rede interna.
(E) proxy reverso, que utiliza a técnica DMZ de revezamento para direcionar solicitações por meio de uma lista sequencial de servidores internos, além de incorporar recursos de balanceamento de carga para aumentar a segurança.
Gabarito: D
Comentário: dois *firewalls* e a DMZ no meio. O UTM **centraliza** (A erra), e o WAF protege a **aplicação**, não a identidade do cliente (B erra).

### FGV 2021 | TCE-RO, Analista de Tecnologia da Informação, Desenvolvimento de Sistemas, questão 63

Roberto foi contratado por uma empresa para implementar uma solução de segurança para proteger sua propriedade intelectual armazenada em sua rede interna, considerando os seguintes requisitos:

- único ponto de entrada e saída para a rede interna, de forma que o tráfego bidirecional possa ser verificado e tenha controle de acesso para a rede interna, autorizando apenas o tráfego permitido;
- o servidor Web com o site da empresa, instalado na rede interna, deverá ser acessado por clientes oriundos da Internet; e
- acesso seguro à rede interna para os funcionários que trabalhem em home office.

Para atender aos requisitos solicitados pela empresa, Roberto deve implementar um(a):

(A) zona desmilitarizada (DMZ) onde ficará o servidor Web da empresa; outra zona desmilitarizada (DMZ) para o banco de dados que o servidor Web da DMZ anterior faz acesso, cada uma possuindo seus firewalls delimitando seus perímetros;
(B) firewall separando as redes interna e externa; um servidor Web após o firewall, de forma que se permita o controle de acesso e o site da empresa fique disponível aos clientes oriundos da Internet;
(C) firewall entre a rede interna e a externa, de forma que apenas o tráfego autorizado possa chegar ao site da empresa; antivírus atualizado automaticamente em todos os computadores da rede interna, de forma a protegê-los de malwares quando acessados pelos usuários em home office;
(D) firewall para separar a rede interna da Internet; um sistema de detecção de intrusão (IDS), como segundo nível de proteção, caso haja alguma violação do firewall; uma rede privada virtual (VPN) para acesso via home office; e instalação do servidor Web após o firewall;
(E) par de firewalls criando uma zona desmilitarizada (DMZ), um para separar a Internet da zona desmilitarizada (DMZ) e o outro para separar a zona desmilitarizada (DMZ) da rede interna; instalação do servidor Web na zona desmilitarizada (DMZ) para acesso via Internet; e configuração de uma rede privada virtual (VPN) para o acesso via home office.
Gabarito: E
Comentário: três pedidos, três respostas: ponto único de controle (*firewalls*), site público (**DMZ**) e trabalho em casa (**VPN**). Só a E tem os três.

### FCC 2023 | TRT 15ª Região, Analista Judiciário, Tecnologia da Informação, questão 44

Um Analista de segurança deve implementar um tipo de firewall que atenda APENAS os seguintes requisitos:

- Opere na camada de rede.
- Forneça controle de acesso entre as redes com base no endereço IP de origem e destino.
- Estabeleça o controle com base na interface que está sendo percorrida pelo pacote e sua direção (entrada ou saída).

O tipo de firewall que atende tais requisitos é

(A) UTM.
(B) SIEM.
(C) IDS.
(D) Filtro de pacote.
(E) Baseado em estados.
Gabarito: D
Comentário: só IP, interface e direção: **filtro de pacotes**. O enunciado diz "APENAS", o que afasta o de estados (E).

### FCC 2022 | TRT 22ª Região, Técnico Judiciário, Tecnologia da Informação, questão 55

Um Técnico pretende instalar um tipo de firewall que possua as seguintes características:

- Usa tecnologia de firewall de rede para filtrar pacotes de dados com base no estado e no contexto.
- Realiza análise do tráfego de dados, em busca de padrões aceitáveis pelas suas diretrizes, que seriam utilizadas para manter a comunicação.
- Armazena dados e os utiliza como parâmetro para o tráfego subsequente.

Ele deve instalar o tipo

(A) pocket manager.
(B) packet director.
(C) stateful inspection.
(D) scope manager inspection.
(E) proxy filtering.
Gabarito: C
Comentário: "estado e contexto" é ***stateful inspection***. O *proxy* (E) é um intermediário; as demais opções não são tipos conhecidos.

### FCC 2022 | TRT 14ª Região, Analista Judiciário, Tecnologia da Informação, questão 58

De acordo com a ABNT NBR ISO/IEC 27002:2013, a política de uso de dispositivos móveis deve considerar, dentre outros,

I. O registro de dispositivos móveis
II. O controle de acesso
III. A proteção contra códigos maliciosos
IV. A restrição quanto à instalação de software.

A solução de segurança que melhor atende as considerações acima para o uso de dispositivos móveis é o

(A) IDS.
(B) IPS.
(C) Antispan.
(D) Firewall.
(E) NAC.
Gabarito: E
Comentário: controlar **quais dispositivos** entram e em que condições é papel do **NAC**.

### FGV 2026 | TJ-RJ, Analista Judiciário, Analista de Segurança da Informação, questão 44

Uma equipe de analistas do TJRJ foi encarregada de aumentar o nível de proteção da rede 2 e, se possível, aprimorar sua gestão. Na rede 2, todas as aplicações web são hospedadas em servidores locais. Após uma análise detalhada, a equipe propôs a implementação de uma zona desmilitarizada (DMZ) na rede 2. As aplicações web voltadas ao público externo seriam movidas para a DMZ, enquanto os dados locais usados pelas aplicações permaneceriam fora dessa zona. Em sua análise, a equipe levou em consideração os princípios de defesa em profundidade e do menor privilégio. O objetivo da DMZ no cenário apresentado é:

(A) diminuir a dependência de firewalls;
(B) simplificar o nível de segmentação da rede;
(C) criar uma rede interna segura para as aplicações web;
(D) isolar completamente os servidores locais da internet;
(E) atuar como uma camada adicional de segurança da rede.
Gabarito: E
Comentário: a DMZ é **mais uma camada**. Cuidado com "isolar completamente" (D): ela continua exposta à internet, de propósito.

### Inédita

Uma aplicação de *internet banking* sofre tentativas de SQL Injection e XSS pela porta 443, que precisa continuar aberta. O controle mais indicado para filtrar essas requisições é o

(A) filtro de pacotes.
(B) WAF.
(C) NAC.
(D) SPF.
(E) *switch* de camada 2.
Gabarito: B
Comentário: só o WAF entende o conteúdo **HTTP**. Ele complementa a correção do código, e não a substitui.

### Inédita

O registro de DNS que informa quais servidores estão autorizados a enviar e-mails em nome de um domínio é o

(A) SPF.
(B) DKIM.
(C) MX.
(D) CNAME.
(E) PTR.
Gabarito: A
Comentário: o DKIM (B) **assina** a mensagem. O MX (C) indica quem **recebe** os e-mails.
