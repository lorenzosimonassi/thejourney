---
topico: 0296214b5511b43e
menu: SSL/TLS
titulo: SSL e TLS, handshake, TLS 1.2 e 1.3
---
## O que focar

1. ***Handshake* × *Record*:** combinar as chaves e proteger os dados.
2. **TLS 1.2 × TLS 1.3.**
3. **Onde o TLS atua** e o que ele garante.

## 1. O que é

**O que é:** o protocolo que protege a comunicação entre cliente e servidor. É o **"S" do HTTPS**.

| Garante | Como |
|---|---|
| **Confidencialidade** | Criptografia **simétrica** dos dados |
| **Integridade** | Verificação de cada mensagem |
| **Autenticidade** | **Certificado** do servidor |

> [!PEGADINHA]
> O cadeado prova que a conexão é protegida e que o certificado é **daquele endereço**. **Não** prova que o site é honesto: golpistas também têm certificado.

**SSL** é o antecessor e está **aposentado**. Versões 2.0, 3.0, e também **TLS 1.0 e 1.1**, não devem ser usadas.

## 2. Os protocolos internos

**O que é:** o TLS se divide em partes. Duas são as mais cobradas.

| Protocolo | Papel |
|---|---|
| ***Handshake*** | **Autentica** e **combina** algoritmos e chaves |
| ***Record*** (registro) | **Divide e protege** os dados |
| ***Alert*** | Avisa erros e encerramento |

> [!DECORE]
> ***Handshake*** é o aperto de mão. ***Record*** é o transporte protegido.

> [!PEGADINHA]
> O TLS fica **entre** a aplicação e o transporte. Ele roda **sobre o TCP**; não está na camada de rede. No modelo TCP/IP, costuma ser colocado na **aplicação**.

## 3. O handshake

**O que é:** a conversa inicial. Usa criptografia **assimétrica** para combinar uma chave **simétrica**.

```text
TLS 1.3 (uma ida e volta)

Cliente -> Servidor: ClientHello + parte da chave
Servidor -> Cliente: ServerHello + parte da chave
                     certificado + assinatura
Cliente -> Servidor: Finished + dados já protegidos
```

> [!DECORE]
> **Assimétrica** para **combinar** a chave. **Simétrica** para os **dados**, porque é muito mais rápida.

## 4. TLS 1.2 e 1.3

**O que é:** o 1.3, de 2018, ficou mais **rápido** e mais **simples**.

| | **TLS 1.2** | **TLS 1.3** |
|---|---|---|
| *Handshake* completo | **2** idas e voltas | **1** |
| Retomada | 1 | Pode ser **0-RTT** |
| Troca de chaves com RSA estático | Permitida | **Removida** |
| **Sigilo futuro** (*forward secrecy*) | Opcional | Nas trocas com certificado, **sempre** |
| Algoritmos antigos (RC4, 3DES, CBC) | Permitidos | **Removidos**: só **AEAD**, como AES-GCM |

**Sigilo futuro:** as chaves são temporárias. Se a chave privada do servidor vazar amanhã, as conversas **gravadas ontem** continuam protegidas.

> [!ATENCAO]
> O **0-RTT** é rápido, mas os dados enviados assim podem ser **repetidos** por um atacante. Não serve para uma transferência.

## 5. mTLS e terminação

**O que é:** dois usos comuns em bancos e microsserviços.

- **mTLS** (mútuo): **os dois lados** apresentam certificado. É exigido, por exemplo, no Open Finance.
- **Terminação:** o balanceador **abre** o TLS e segue em **HTTP** para o servidor.
- ***Bridging*:** o balanceador abre, inspeciona e **cifra de novo** até o servidor.

```text
Terminação:  cliente ==TLS==> balanceador --HTTP--> servidor
Bridging:    cliente ==TLS==> balanceador ==TLS==> servidor
```

> [!DECORE]
> **Terminou** no balanceador: *termination*. Fez **ponte** cifrada dos dois lados: *bridging*.

# Questões

### FCC 2022 | TRT 19ª Região, Analista Judiciário, Tecnologia da Informação, questão 37

O TLS utiliza dois protocolos principais, cujas finalidades são descritas abaixo.

I. Divide o tráfego em uma série de registros, cada um dos quais é protegido independentemente usando as chaves de tráfego.
II. Autentica as partes comunicantes, negocia modos e parâmetros criptográficos e estabelece compartilhamento de chaves.

Os protocolos descritos em I e II são, correta e respectivamente,

(A) record protocol e agreement protocol.
(B) split protocol e key-sharing protocol.
(C) split-traffic protocol e handshake protocol.
(D) split-package protocol e consensus protocol.
(E) record protocol e handshake protocol.
Gabarito: E
Comentário: "divide em registros" é o *record*; "negocia e autentica" é o *handshake*.

### FCC 2022 | TRT 14ª Região, Analista Judiciário, Tecnologia da Informação, questão 56

Sobre o protocolo TLS,

(A) está localizado na camada de Transporte do modelo TCP/IP.
(B) utiliza apenas o algoritmo MAC para autenticação de mensagens.
(C) é composto pelos protocolos de Handshaking e pelo Protocolo de Registro.
(D) suporta os conjuntos de criptografia Fortezza/DMS.
(E) a mensagem de alerta “Nenhum certificado” está incluída no TLS.
Gabarito: C
Comentário: *handshake* e registro. O TLS funciona **sobre** o transporte, não nele (A), e o alerta "nenhum certificado" era do **SSL** (E).

### FCC 2022 | TRT 22ª Região, Analista Judiciário, Tecnologia da Informação, questão 31

Antes de decidir qual tipo de SSL offloading utilizar em um Tribunal, uma Analista elencou as características dos dois tipos:

I. O cliente é conectado ao load balancer por meio da conexão HTTPS segura e criptografada e, em seguida, esse load balancer é conectado ao servidor por meio do protocolo HTTP inseguro. O servidor não requer que todos os dados provenientes do lado do cliente sejam criptografados e descriptografados, o que ajuda a reduzir o workload e aumentar a velocidade de carregamento. Os sites com protocolo inseguro são certamente os que não lidam com nenhum dado sensível do usuário.
II. Os dados do cliente ao load balancer e do load balancer ao servidor se mantêm criptografados. O objetivo é verificar os dados para garantir que estejam livres de malware. O processo inclui a descriptografia dos dados recebidos e, em seguida, a inspeção de spyware, vírus e ataques web como DDoS, cross-site forgery, SQL injections etc. Logo após, os dados são novamente criptografados e enviados para o servidor web. Isso pode ser caro devido ao investimento em infraestrutura, mas é útil para os sites que coletam informações confidenciais do usuário.

Os tipos I e II são, correta e respectivamente, SSL

(A) Bridging e Termination.
(B) Proxy-direct e Proxy-reverse.
(C) Termination e Bridging.
(D) Decrypted e Encrypted.
(E) Proxy-reverse e Proxy-direct.
Gabarito: C
Comentário: no tipo I, o TLS **termina** no balanceador. No II, há **nova** criptografia até o servidor, o *bridging*.

### FGV 2021 | Banestes, Analista em TI, Segurança da Informação, questão 60

Sobre técnicas de segurança de tráfego na web, analise as afirmativas a seguir.

I. IPSec pode ser usado para criptografar dados enviados entre quaisquer sistemas que possam ser identificados por endereços IP.
II. TLS opera na camada de rede do modelo OSI oferecendo um serviço seguro e confiável de ponta a ponta.
III. O protocolo HTTP pode operar em cima do protocolo SSL/TLS para obter conexão criptografada.

Está correto o que se afirma em:

(A) somente I;
(B) somente II;
(C) somente III;
(D) somente I e III;
(E) I, II e III.
Gabarito: D
Comentário: a II erra a camada: quem opera na de rede é o **IPsec**. O TLS fica acima do transporte.

### FCC 2022 | TRT 23ª Região, Analista Judiciário, Tecnologia da Informação, questão 33

Considere as situações simplificadas abaixo (|| indica concatenação).

Algoritmo 1: utiliza uma função hash com poucos bits sobre o bloco de dados que será enviado e uma chave secreta que é compartilhada. O bloco de dados e o hash é enviado ao receptor. O receptor anexa a mesma chave secreta compartilhada ao bloco de dados e calcula a mesma função hash. Mas ocorre colisão na função hash e duas mensagens diferentes resultam como iguais... alguém explora essa vulnerabilidade e modifica os dados, mesmo sem saber a chave, e os entrega ao receptor, que os recebe achando serem os legítimos. Funciona assim: H(chave || dados1) = H(chave || dados2)

Algoritmo 2: funções hash mais avançadas são utilizadas e novos critérios de segurança são adicionados. Isso resulta que nenhum ataque conhecido permite que um invasor modifique os dados e tenha o mesmo valor sem conhecer os valores das chave1 e chave2 (pública e secreta). Funciona assim: HNovo = H(chave1 || H(chave2 || dados))

As situações que envolvem os algoritmos 1 e 2 correspondem, correta e respectivamente, a

(A) TLS/MAC – SSL/HMAC.
(B) SSL/MD5 – SSL/SHA-1.
(C) HTTPS – HTTP.
(D) SSL/MAC – TLS/HMAC.
(E) TLS/HTTP – TLS/HTTPS.
Gabarito: D
Comentário: o SSL usava um **MAC** simples. O TLS adotou o **HMAC**, com a função *hash* aplicada duas vezes e a chave misturada em cada uma.

### Inédita

Em relação ao TLS 1.2, é característica do TLS 1.3

(A) exigir o uso de RC4.
(B) voltar a permitir SSL 3.0.
(C) aumentar o número de idas e voltas do *handshake*.
(D) dispensar o certificado do servidor em sites públicos.
(E) reduzir o *handshake* completo a uma ida e volta e remover algoritmos inseguros.
Gabarito: E
Comentário: mais rápido e com menos opções perigosas. RC4 e troca de chaves com RSA estático foram removidos.

### Inédita

No TLS, após o *handshake*, os dados da aplicação são protegidos por criptografia

(A) simétrica, por ser mais rápida.
(B) assimétrica, por ser mais rápida.
(C) de *hash*, que é reversível.
(D) Base64.
(E) exclusivamente RSA.
Gabarito: A
Comentário: a assimétrica serve para autenticar e combinar a chave. O volume de dados vai com a simétrica.

### Inédita

Uma API bancária exige que **tanto o servidor quanto o sistema parceiro** apresentem certificados digitais para estabelecer a conexão. Esse mecanismo é chamado de

(A) *SSL stripping*.
(B) *SSL termination*.
(C) 0-RTT.
(D) mTLS.
(E) WPA3.
Gabarito: D
Comentário: no TLS comum, só o servidor se identifica por certificado. No **mútuo**, os dois lados.
