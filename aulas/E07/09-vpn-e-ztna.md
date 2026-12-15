---
topico: 8db54bcefed543d0
menu: VPN e ZTNA
titulo: VPN, IPsec, VPN-SSL e ZTNA
---
## O que focar

1. **AH × ESP** e **transporte × túnel.**
2. **VPN-SSL:** acesso remoto pelo navegador.
3. **VPN × ZTNA:** acesso à rede × acesso à aplicação.

## 1. O que é VPN

**O que é:** um **túnel protegido** sobre uma rede pública.

| Tipo | Liga | Exemplo |
|---|---|---|
| ***Site-to-site*** | **Rede a rede** | Matriz e filial |
| **Acesso remoto** | **Pessoa a rede** | Funcionário em casa |

> [!PEGADINHA]
> **MPLS** cria redes separadas no provedor, mas **não criptografa** por si só. VPN com IPsec criptografa.

## 2. IPsec

**O que é:** um conjunto de protocolos que protege a **camada de rede**.

| Protocolo | Faz | Sigilo? |
|---|---|---|
| **AH** | Integridade e autenticidade | **Não** |
| **ESP** | Integridade, autenticidade **e criptografia** | **Sim** |
| **IKE** | **Negocia** chaves e cria as associações de segurança (**SA**) | Prepara |

| Modo | Protege | Uso |
|---|---|---|
| **Transporte** | Só o **conteúdo**; o IP original aparece | Máquina a máquina |
| **Túnel** | O **pacote inteiro**, com **novo** cabeçalho IP | **Rede a rede** |

```text
Original:    [IP][dados]
Transporte:  [IP][ESP][dados cifrados]
Túnel:       [IP novo][ESP][IP original + dados cifrados]
```

> [!DECORE]
> **E**SP **e**sconde. **A**H só **a**utentica. **Túnel** esconde até o **IP interno**.

> [!EXEMPLO]
> "Sigilo, *anti-replay* e ocultar o endereço interno entre *gateways*": **ESP em modo túnel**.

## 3. VPN-SSL

**O que é:** a VPN que usa **TLS**, em geral na porta **443**.

| | **IPsec** | **VPN-SSL/TLS** |
|---|---|---|
| Camada | **Rede** | Acima do **transporte** |
| Precisa de | Cliente e configuração | Muitas vezes, só o **navegador** |
| Uso típico | Matriz e filial | **Acesso remoto** |

| Modo | Como é |
|---|---|
| **Portal** | Página web com os *links* liberados |
| **Túnel** | Instala um componente e leva mais tipos de tráfego |

**WireGuard** é um protocolo de VPN mais novo, simples e rápido, com criptografia moderna e código pequeno.

## 4. ZTNA

**O que é:** acesso **a cada aplicação**, depois de verificar a pessoa e o aparelho. É o *Zero Trust* aplicado ao acesso remoto.

| | **VPN tradicional** | **ZTNA** |
|---|---|---|
| Libera | A **rede** | Só a **aplicação** autorizada |
| Confiança | Entrou, está dentro | **Verifica sempre** |
| Movimento lateral | **Mais fácil** | **Difícil** |
| O que não é permitido | Pode ser visto | Fica **invisível** |

```text
VPN:   usuário ==> rede interna (vê muita coisa)
ZTNA:  usuário ==> verificação ==> só o sistema de crédito
```

> [!DECORE]
> VPN abre a porta do **prédio**. ZTNA abre só a porta da **sala**.

> [!PEGADINHA]
> **SASE** é mais amplo: junta rede (SD-WAN) e segurança na nuvem, e o **ZTNA é uma das partes**.

# Questões

### FGV 2026 | Dataprev, Analista de TI, Segurança Cibernética e Proteção de Dados, questão 41

Um técnico de segurança da informação foi encarregado de projetar a interconexão entre a filial recém-inaugurada e a matriz por meio de uma Rede Privada Virtual (VPN). O projeto estabelece os seguintes requisitos mandatórios de segurança para o tráfego que transitará pela rede pública (internet):

- Garantia de confidencialidade ponta a ponta dos dados trafegados entre os gateways;
- Proteção contra ataques de repetição (anti-replay) e garantia de integridade e autenticidade da origem;
- Ocultação do endereçamento IP interno da rede de origem e de destino durante o tráfego pela Internet.

Assinale a opção que indica o protocolo e o modo de operação da suíte IPSec a serem configurados nos roteadores de borda para atender a todos os requisitos estabelecidos.

(A) Authentication Header (AH), em modo Túnel.
(B) Authentication Header (AH), em modo Transporte.
(C) Encapsulating Security Payload (ESP), em modo Túnel.
(D) Encapsulating Security Payload (ESP), em modo Transporte.
(E) Internet Key Exchange (IKEv2), operando isoladamente sem uso de AH ou ESP.
Gabarito: C
Comentário: sigilo exige **ESP**, e esconder os IPs internos exige **túnel**. O AH (A) protege a integridade, mas não cifra.

### FCC 2022 | TRT 19ª Região, Analista Judiciário, Tecnologia da Informação, questão 52

O IPSec pode ser usado nos modos

(A) aplicação e rede e, para proteger a comunicação via rede, utiliza, principalmente, o cabeçalho de autenticação (AH) e a carga de dados de segurança (payload).
(B) aplicação e túnel e, para proteger a comunicação via rede, utiliza, principalmente, o protocolo Secure Sockets Layer (SSL) e a carga de empacotamento (ESP).
(C) transporte e túnel e, para proteger a comunicação via rede, utiliza, principalmente, o cabeçalho de autenticação (AH) e a carga de empacotamento (ESP).
(D) transporte e aplicação e, para proteger a comunicação via rede, utiliza, principalmente, o cabeçalho inter-rede (IR) e a carga de empacotamento (ESP).
(E) transporte e rede e, para proteger a comunicação via rede utiliza, principalmente, o cabeçalho inter-rede (IR), o protocolo Secure Sockets Layer (SSL) e a carga de dados de segurança (payload).
Gabarito: C
Comentário: dois modos (transporte e túnel) e dois protocolos (AH e ESP). As opções com "aplicação" ou SSL estão fora do IPsec.

### FCC 2022 | TRT 19ª Região, Analista Judiciário, Tecnologia da Informação, questão 40

Todo o tráfego entre um navegador web e um dispositivo SSL VPN é criptografado com o protocolo SSL ou

(A) IPSec.
(B) TLS.
(C) MPLS.
(D) SSH.
(E) OSPF.
Gabarito: B
Comentário: o TLS é o sucessor do SSL. O nome "VPN-SSL" ficou, mas hoje o protocolo usado é o TLS.

### FGV 2024 | TRF 1ª Região, Analista Judiciário, Segurança da Informação, questão 51

Parte de um setor administrativo de um órgão foi transferido fisicamente para outra localidade. Para permitir acesso seguro aos sistemas hospedados em ambos os locais, a equipe de Tecnologia da Informação (TI) configurou uma VPN (Virtual Private Network) baseada em IPsec (Internet Protocol Security). Ao estabelecer uma conexão IPSEC, as associações de segurança (Security Associations - SA) são criadas contendo as especificações de segurança definidas entre os dois dispositivos que participam da VPN. O componente IPSEC responsável por criar as SA é:

(A) Authentication Header Protocol;
(B) Encapsulating Security Payload Protocol;
(C) Internet Key Exchange;
(D) Security Association Database;
(E) Security Policy Database.
Gabarito: C
Comentário: quem **negocia e cria** as associações de segurança é o IKE. As bases D e E apenas as **armazenam**.

### FGV 2021 | Banestes, Analista em TI, Suporte e Infraestrutura, questão 45

Uma empresa *startup* precisa implementar uma conexão segura para apoiar o trabalho remoto (*home office*) de seus funcionários. Diante das diversas formas de implementação da segurança, o CIO (*Chief Information Officer*) elencou os seguintes critérios, que devem ser mandatórios:

- implementar a segurança em camadas mais baixas do modelo TCP (*Transmission Control Protocol*) / IP (*Internet Protocol*) de forma a não ter perda relevante de *performance* da rede;
- ser transparente aos usuários finais sem afetar suas aplicações;
- garantir o sigilo, a integridade e a autenticidade; e
- reduzir o *overhead* de gerenciamento de rede.

Baseado nos critérios definidos pelo CIO, a segurança da rede deve ser implementada por meio do uso do:

(A) IPSec (*Internet Protocol Security*) no formato AH (*Authentication Header*) no modo transporte instalado em um *firewall*;
(B) IPSec (*Internet Protocol Security*) no formato ESP (*Encapsulating Security Payload*) completo no modo túnel instalado em um roteador;
(C) SSL (*Secure Socket Layer*) rodando sob o HTTP (*Hypertext Transfer Protocol*) para garantir o tráfego seguro na Web;
(D) algoritmo de criptografia DES (*Data Encryption Standart*) antes de enviar pela rede ao destinatário;
(E) IPSec (*Internet Protocol Security*) no formato ESP (*Encapsulating Security Payload*) completo no modo transporte instalado em um *switch*.
Gabarito: B
Comentário: questão do **próprio Banestes**. Sigilo pede ESP, e transparência para o usuário pede túnel feito no roteador.

### Inédita

Em comparação com a VPN tradicional, o ZTNA

(A) concede acesso a toda a rede interna após a senha.
(B) dispensa a autenticação do usuário.
(C) elimina o uso de criptografia.
(D) depende de o usuário estar no prédio da empresa.
(E) concede acesso por aplicação, com verificação contínua de identidade e contexto.
Gabarito: E
Comentário: o alcance é a **aplicação**, não a rede. A letra A descreve o problema da VPN antiga.

### Inédita

Um prestador de serviço precisa acessar **apenas** o sistema de chamados do banco, pela internet. Com a VPN atual, ele enxergaria outros servidores. A mudança mais adequada é

(A) adotar ZTNA, publicando somente a aplicação autorizada.
(B) criar um usuário administrador para o prestador.
(C) trocar ESP por AH.
(D) usar MPLS sem criptografia.
(E) divulgar a senha do Wi-Fi interno.
Gabarito: A
Comentário: menor privilégio: só a aplicação necessária fica visível. Trocar ESP por AH (C) retiraria a criptografia.
