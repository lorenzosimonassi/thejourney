---
topico: 940eedbccd8ed860
menu: Segurança em Wi-Fi
titulo: Redes sem fio: EAP, WPA, WPA2 e WPA3
---
## O que focar

1. **A tabela:** protocolo × criptografia.
2. ***Personal* × *Enterprise*.**
3. **EAP não criptografa os dados.** Ele transporta a autenticação.

## 1. A evolução

**O que é:** cada geração corrigiu a falha da anterior.

| Protocolo | Criptografia | Situação |
|---|---|---|
| **WEP** | **RC4**, chave fixa | **Quebrado** |
| **WPA** | **TKIP**, ainda com RC4 | Obsoleto |
| **WPA2** | **AES-CCMP** (IEEE 802.11i) | Aceitável, muito usado |
| **WPA3** | **SAE** na autenticação; AES | **Recomendado** |

> [!DECORE]
> WEP = **RC4**. WPA = **TKIP**. WPA2 = **CCMP**. WPA3 = **SAE**.

> [!PEGADINHA]
> **CCMP** usa o **AES** e, para a integridade, o **CBC-MAC**. Viu "AES-CCMP" no enunciado, pense em **WPA2**.

## 2. Personal e Enterprise

**O que é:** duas formas de autenticar.

| | ***Personal*** | ***Enterprise*** |
|---|---|---|
| Como entra | **Uma senha** para todos | **Cada usuário** com a sua credencial |
| Usa | PSK (WPA2) ou SAE (WPA3) | **802.1X + EAP + RADIUS** |
| Alguém saiu da empresa | Trocar a senha de **todos** | Bloquear **só** aquela pessoa |

> [!EXEMPLO]
> Agência com uma senha única colada na parede: *Personal*. Cada funcionário entra com seu *login*: *Enterprise*.

## 3. 802.1X e EAP

**O que é:** o **802.1X** controla a porta de entrada, e o **EAP** é a estrutura que leva a autenticação.

```text
Suplicante        Autenticador         Servidor
(notebook)  <-->  (ponto de acesso) <--> (RADIUS)
         EAP                     RADIUS
```

| Método EAP | Certificado |
|---|---|
| **EAP-TLS** | No **servidor e no cliente**; o mais forte |
| **PEAP** e **EAP-TTLS** | **Só no servidor**; o usuário usa senha |

> [!DECORE]
> **EAP-TLS** = certificado dos **dois lados**.

## 4. WPA3

**O que é:** a versão de 2018, com três ganhos principais.

- **SAE** no lugar da senha pré-compartilhada simples: impede testar senhas **fora da rede**.
- **Sigilo futuro:** descobrir a senha depois **não** abre o tráfego gravado antes.
- **Proteção dos quadros de gerenciamento** (**802.11w**) **obrigatória**.

O **OWE** (*Enhanced Open*) criptografa redes **abertas**, como as de cafeterias, mesmo sem senha. É um programa separado do WPA3.

> [!PEGADINHA]
> No **modo de transição**, WPA2 e WPA3 convivem. Isso ajuda aparelhos antigos, mas mantém parte das fraquezas do WPA2.

## 5. Ataques

**O que é:** os nomes e a defesa.

| Ataque | Como é | Defesa |
|---|---|---|
| **Desautenticação** (*deauth*) | Envia quadros falsos que **derrubam** os usuários | **802.11w** |
| ***Evil twin*** | Ponto de acesso **falso** com o mesmo nome | 802.1X com certificado do servidor |
| ***Rogue AP*** | Ponto de acesso **não autorizado** na rede | 802.1X, varredura |
| **KRACK** | Falha no *handshake* do WPA2 | Atualizar os aparelhos |

> [!PEGADINHA]
> **Ocultar o nome da rede** (SSID) e filtrar por **endereço MAC** não são proteção real. Os dois são descobertos com facilidade.

# Questões

### FCC 2023 | TRT 15ª Região, Analista Judiciário, Tecnologia da Informação, questão 45

Um Analista deve escolher, entre os diferentes protocolos de rede sem fio, aquele que utiliza: AES-CCMP como padrão de encriptação; CBC-MAC como padrão para integridade; e autenticação em modo *enterprise*. Para atender às especificações, o Analista deve escolher o

(A) TKIP.
(B) WPA2.
(C) WEP.
(D) WPA.
(E) EAP.
Gabarito: B
Comentário: AES-CCMP com CBC-MAC é a marca do **WPA2**. O TKIP é do WPA, e o EAP só leva a autenticação.

### FCC 2025 | TRT 15ª Região, Analista Judiciário, Tecnologia da Informação, questão 31

Um Tribunal implementou uma rede sem fio corporativa para facilitar a conexão de dispositivos móveis e estações de trabalho dos funcionários. Após a configuração inicial, o setor de TI notou uma grande quantidade de tráfego desconhecido, perda de conectividade e tentativas de acesso não autorizado. Uma análise de segurança indicou que o problema estava relacionado a um ataque direcionado à rede sem fio. O ataque mais provável que foi utilizado é o de

(A) força bruta WPA2, que pode ser mitigado utilizando autenticação 802.1ax baseada em EAP-TLS.
(B) desautenticação (*Deauth Attack*), que pode ser mitigado utilizando 802.11w (proteção de gerenciamento de quadros).
(C) *Men-In-The-Middle* (MIM), que pode ser mitigado utilizando WANs isoladas para segmentos de rede.
(D) *sniffing* passivo, que pode ser mitigado utilizando ocultação do *Service Set Identifier* (SSID).
(E) negação de serviço (DoS) via *flooding* de pacotes, que pode ser mitigado utilizando implementação de filtros no *firewall*.
Gabarito: B
Comentário: perda de conectividade em rede sem fio aponta para *deauth*, e o par certo é o **802.11w**. Na A, 802.1**ax** é Wi-Fi 6; a autenticação seria 802.1**X**.

### FGV 2026 | MPE-ES, Agente Especializado, Analista de Segurança da Informação, questão 28

Em uma rede sem fio corporativa usada também para ramais VoIP, a equipe técnica decidiu empregar autenticação individualizada de usuários, mantendo criptografia adequada para proteção do tráfego na WLAN. Nesse contexto, assinale a opção que distingue corretamente as propriedades do EAP e do WPA2.

(A) O EAP é responsável por criptografar diretamente os quadros de dados transmitidos na WLAN; o WPA2 define mecanismos de proteção para redes sem fio baseados no IEEE 802.11i.
(B) O EAP é um protocolo de roteamento usado para encaminhar pacotes entre redes sem fio; o WPA2 pode empregar criptografia para proteger o tráfego transmitido na WLAN.
(C) O EAP pode ser utilizado em ambientes corporativos para autenticação de usuários; o WPA2 não oferece mecanismos de confidencialidade, atuando apenas na identificação do SSID da rede.
(D) O EAP possui uma estrutura que permite o uso de diferentes métodos de autenticação; o WPA2 utiliza mecanismos de segurança baseados no padrão IEEE 802.11i, com criptografia forte, como AES/CCMP.
(E) O EAP permite o uso de métodos variados de autenticação em redes de acesso; o WPA2 é utilizado exclusivamente para autenticação por endereço MAC, sem emprego de criptografia de dados.
Gabarito: D
Comentário: o EAP é uma **estrutura** com vários métodos. Quem protege os dados é o WPA2, com AES/CCMP. A letra A inverte os papéis.

### Inédita

Uma empresa quer que cada funcionário use credencial própria no Wi-Fi e que o acesso de quem for desligado seja bloqueado sem afetar os demais. A solução adequada é

(A) WEP com chave de 128 bits.
(B) WPA2-*Personal* com senha longa.
(C) rede aberta com SSID oculto.
(D) filtro por endereço MAC.
(E) WPA2 ou WPA3 *Enterprise*, com 802.1X e servidor RADIUS.
Gabarito: E
Comentário: credencial individual exige o modo *Enterprise*. No *Personal* (B), a senha é a mesma para todos.

### Inédita

O mecanismo do WPA3-*Personal* que substitui a troca baseada em senha pré-compartilhada do WPA2 e dificulta ataques de dicionário fora da rede é o

(A) SAE.
(B) TKIP.
(C) RC4.
(D) PEAP.
(E) CCMP.
Gabarito: A
Comentário: com o SAE, cada tentativa de senha precisa falar com a rede. O CCMP (E) é a criptografia, já presente no WPA2.

### Inédita

Na arquitetura 802.1X de uma rede sem fio corporativa, o ponto de acesso, que repassa as mensagens entre o dispositivo e o servidor RADIUS, exerce o papel de

(A) suplicante.
(B) autoridade certificadora.
(C) servidor de autenticação.
(D) autenticador.
(E) *resource owner*.
Gabarito: D
Comentário: o nome engana: o **autenticador** só repassa e abre a porta. Quem decide é o servidor; quem pede é o suplicante.
