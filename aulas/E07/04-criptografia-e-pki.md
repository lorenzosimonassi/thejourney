---
topico: ad9d63adbe8504e0
menu: Criptografia e PKI
titulo: Criptografia, hash, assinatura digital e ICP-Brasil
---
## O que focar

1. **Qual chave usar:** para sigilo e para assinatura.
2. **Algoritmo × tipo:** AES, RSA, ECC e SHA.
3. **ICP-Brasil:** quem é AC Raiz, AC e AR.

## 1. As três famílias

**O que é:** cada técnica garante uma coisa diferente.

| Técnica | Chaves | Serve para | Exemplos |
|---|---|---|---|
| **Simétrica** | **Uma**, igual para os dois | Sigilo com **rapidez** | **AES**, 3DES, ChaCha20 |
| **Assimétrica** | **Par**: pública e privada | Troca de chaves e **assinatura** | **RSA**, **ECC**, ElGamal |
| ***Hash*** | **Nenhuma** | **Integridade** | **SHA-256**, SHA-3 |

> [!PEGADINHA]
> **AES é simétrico. RSA é assimétrico.** A banca adora escrever "criptografia assimétrica AES".

**AES:** blocos de **128 bits** e chaves de **128, 192 ou 256**, com **10, 12 ou 14** rodadas. **DES** e **RC4** são obsoletos.

## 2. Qual chave usar

**O que é:** a dúvida que mais derruba. Alice escreve para Bob.

```text
SIGILO
Alice cifra com a PÚBLICA de Bob -> Bob abre com a PRIVADA de Bob

ASSINATURA
Alice assina com a PRIVADA de Alice -> todos conferem
                                       com a PÚBLICA de Alice
```

> [!DECORE]
> **Sigilo** usa as chaves do **destinatário**. **Assinatura** usa as do **remetente**. A privada **nunca** sai do dono.

## 3. Hash

**O que é:** uma "impressão digital" de **tamanho fixo**, **sem volta**.

| Algoritmo | Tamanho | Situação |
|---|---|---|
| **MD5** | 128 bits (32 dígitos hexadecimais) | **Quebrado** |
| **SHA-1** | 160 bits (40 dígitos) | **Quebrado** |
| **SHA-256** | 256 bits (64 dígitos) | Seguro |
| **SHA-3** | 224 a 512 bits | Seguro |

- Mudou **uma letra**, muda o resultado inteiro.
- **HMAC** = *hash* + **chave secreta**: integridade **e** autenticidade.

> [!ATENCAO]
> **Senha** não se guarda com SHA-256 puro, que é rápido demais. Usa-se **bcrypt**, **scrypt** ou **Argon2**, que são lentos de propósito, com ***salt***.

## 4. Assinatura digital

**O que é:** o *hash* do documento, protegido com a **chave privada** de quem assina.

```text
Assinar:   documento -> hash -> chave PRIVADA -> assinatura
Conferir:  assinatura -> chave PÚBLICA -> hash 1
           documento  -> hash 2
           hash 1 = hash 2 ? válida
```

Garante **autenticidade, integridade e não repúdio**.

> [!PEGADINHA]
> Assinatura digital **não garante sigilo**: o documento continua legível.

A **Lei nº 14.063/2020** define três assinaturas eletrônicas: **simples**, **avançada** e **qualificada**. A qualificada usa **certificado ICP-Brasil**.

## 5. Certificado e ICP-Brasil

**O que é:** o certificado liga uma **chave pública** a uma pessoa, empresa ou site. O padrão é o **X.509**.

```text
AC Raiz (ITI)
   |  assina
AC intermediária
   |  assina
Certificado do titular  <-- identidade conferida pela AR
```

| Entidade | Papel |
|---|---|
| **AC Raiz** | Topo da confiança; no Brasil, o **ITI** |
| **AC** | **Emite**, assina e **revoga** certificados |
| **AR** | **Confere a identidade** de quem pede; **não emite** |
| **LCR** e **OCSP** | Informam os certificados **revogados** |

| Tipo | Onde fica a chave | Validade |
|---|---|---|
| **A1** | No **computador** | 1 ano |
| **A3** | Em ***token*, cartão** ou nuvem certificada | Maior, até 5 anos |

> [!DECORE]
> A**R** **r**ecebe e confere. A**C** **c**ertifica.

## 6. Computação quântica

**O que é:** computadores quânticos grandes poderiam quebrar **RSA e ECC**. O **AES-256** resiste bem.

A **criptografia pós-quântica** usa problemas matemáticos novos em computadores **comuns**. Em 2024, o NIST publicou os primeiros padrões: **ML-KEM** (troca de chaves) e **ML-DSA** (assinatura).

> [!PEGADINHA]
> **Pós-quântica** roda em computador comum. **Quântica** (BB84) usa a física para trocar chaves e percebe a interceptação.

# Questões

### FGV 2024 | TRF 1ª Região, Analista Judiciário, Segurança da Informação, questão 46

O órgão XYZ está passando por um processo de transformação digital e adaptou vários processos que passaram a adotar assinatura digital em documentos nato digitais, eliminando tarefas de coleta física de assinaturas e posterior digitalização para armazenagem. Sobre o processo de assinatura digital, é correto afirmar que:

(A) o documento é codificado e decodificado por chaves simétricas;
(B) o documento é codificado por uma chave pública do certificado digital, recebe aplicação de uma função hash e é decodificado com a chave privada do certificado digital;
(C) o documento é codificado por uma chave secreta do certificado digital, recebe aplicação de uma função hash e é decodificado com a chave pública do certificado digital;
(D) é gerado um hash criptográfico do documento, cujo resultado é codificado pela chave secreta do certificado digital e decodificado pela chave pública;
(E) é gerado um hash criptográfico do documento, cujo resultado é codificado pela chave pública do certificado digital e decodificado também pela chave pública.
Gabarito: D
Comentário: assina-se o ***hash***, com a chave **privada** (a "secreta" do enunciado), e confere-se com a **pública**. A letra C erra ao cifrar o documento inteiro.

### FGV 2022 | TJDFT, Analista Judiciário, Suporte em Tecnologia da Informação, questão 34

Caio recebeu a tarefa de melhorar a segurança da rede local do Tribunal de Justiça. A demanda solicitada foi a implementação de um sistema de criptografia que atenda aos requisitos a seguir.

1. receber como entrada um bloco de texto sem formatação;
2. trabalhar com tamanhos de chaves diferentes;
3. movimentar o bloco para uma matriz quadrada onde são executadas suas operações;
4. relacionar o número de rodadas do algoritmo com o tamanho da chave.

Para cifrar as mensagens e atender aos critérios determinados, Caio deve utilizar o algoritmo criptográfico:

(A) RSA;
(B) AES;
(C) DES;
(D) 3DES;
(E) ELGAMAL.
Gabarito: B
Comentário: bloco, matriz, chaves de tamanhos diferentes e rodadas conforme a chave: **AES**. RSA e ElGamal são assimétricos, e o DES tem chave única de 56 bits.

### FCC 2022 | TRT 23ª Região, Analista Judiciário, Tecnologia da Informação, questão 31

Considere as informações abaixo.

I. O hash da palavra Tribunal foi gerado usando-se um algoritmo A e resultou em: 501dfbdf939974847dc5030a81c43bf94bd1d3bb
II. O hash da palavra Tribunal foi gerado usando-se um algoritmo B e resultou em: c9650cbdbd3efe4ff7a9bf4d4e00dba8f93c5f9378432860ee48c18e1a60fd6e
III. O hash da palavra tribunal foi gerado usando-se um algoritmo A e resultou em: 774221031074f47a2b15a9a7b6dbfc05f299f9d5

É correto afirmar que:

(A) O algoritmo A resultou em um hash de 40 dígitos hexadecimais, porque as duas palavras indicadas em I e em III tinham o mesmo número de caracteres; se fossem diferentes, o hash teria mais ou menos dígitos.
(B) Se um texto composto por várias linhas e muitos caracteres for submetido a um gerador de hash, somente o algoritmo B, utilizado em II, poderá ser utilizado.
(C) O algoritmo A, utilizado em I e em III, corresponde ao MD5.
(D) O algoritmo A, utilizado em I e em III, corresponde ao SHA-512.
(E) O algoritmo B, utilizado em II, que trabalha com 8 palavras de 32 bits, corresponde ao SHA-256.
Gabarito: E
Comentário: conte os dígitos: 64 hexadecimais × 4 = **256 bits**. O algoritmo A tem 40 dígitos, 160 bits: é o SHA-1. O tamanho do *hash* não depende do texto.

### FGV 2026 | MPE-ES, Agente Especializado, Analista de Segurança da Informação, questão 57

A integridade da identidade digital e a autenticidade de documentos em ambientes de rede dependem de uma arquitetura estruturada conhecida como Infraestrutura de Chaves Públicas (PKI – Public Key Infrastructure). Graças ao uso de certificados digitais e a uma hierarquia de confiança, é possível garantir que uma chave pública pertence, de fato, à entidade que a apresenta, evitando ataques de personificação. Com relação aos componentes desse ecossistema e o seu funcionamento, assinale a afirmativa correta.

(A) O certificado X.509 armazena, primordialmente, a chave simétrica do usuário, funcionando como um repositório público para simplificar a decifragem de informações.
(B) A Autoridade de Registro (AR) é a entidade responsável por assinar digitalmente o certificado final, substituindo a necessidade de uma Autoridade Certificadora (AC) em redes locais.
(C) A Autoridade Certificadora (AC) utiliza a sua própria chave pública para realizar a assinatura digital dos certificados dos usuários, garantindo que o conteúdo do documento seja criptografado e ilegível para terceiros.
(D) As Listas de Revogação de Certificados (Certificate Revocation List – CRL) armazenam todas as chaves privadas que já foram utilizadas em uma PKI, permitindo que qualquer usuário recupere sua chave em caso de perda.
(E) A confiança em um certificado digital baseia-se em uma "cadeia de confiança", onde a validade do certificado de um site é atestada pela assinatura digital de uma Autoridade Certificadora (AC) reconhecida pelo sistema ou navegador.
Gabarito: E
Comentário: cadeia de confiança. A AC assina com a chave **privada** dela (C erra), e a lista de revogação não guarda chaves (D erra).

### FGV 2026 | MPE-ES, Agente Especializado, Analista de Segurança da Informação, questão 58

As funções de resumo criptográfico, conhecidas como hashes, são ferramentas fundamentais para garantir a integridade de arquivos e o armazenamento seguro de credenciais. O hashing gera uma "impressão digital" única de um dado original, sendo amplamente aplicado em verificações de autenticidade e em sistemas de autenticação modernos. Sobre os principais algoritmos e mecanismos de hash, assinale a afirmativa correta.

(A) O SHA-1 é a variante do mecanismo SHA que tem a mais baixa resistência à colisão, o que significa que é impossível que dois arquivos diferentes gerem o mesmo hash.
(B) O HMAC (Hash-based Message Authentication Code) é um tipo de hash simples que dispensa o uso de chaves secretas, servindo apenas para verificar se um arquivo foi corrompido durante o download via HTTP.
(C) O algoritmo bcrypt foi especificamente projetado para o armazenamento de senhas, pois incorpora um recurso de salt e possui um fator de custo ajustável que o torna resistente a ataques de força bruta e rainbow tables.
(D) O SHA-3 foi a primeira variante SHA a empregar hashing triplo, tendo sido utilizado no protocolo SSL, mas acabou descontinuado devido às vulnerabilidades encontradas com o crescimento da capacidade das CPUs.
(E) O SHA-256 é considerado uma função criptográfica reversível, permitindo que o administrador de um banco de dados recupere a senha original de um usuário caso este a esqueça, sendo empregado também em protocolos TLS.
Gabarito: C
Comentário: *salt*, custo ajustável e lentidão proposital fazem do bcrypt um algoritmo para **senhas**. *Hash* não é reversível (E).

### FGV 2026 | TJ-RJ, Analista Judiciário, Analista de Segurança da Informação, questão 53

O Instituto Nacional de Tecnologia da Informação (ITI) é uma autarquia federal, vinculada ao Ministério da Gestão e da Inovação em Serviços Públicos, com a finalidade de ser a Autoridade Certificadora Raiz (AC Raiz) da Infraestrutura de Chaves Públicas Brasileira (ICP-Brasil). A cadeia de confiança no uso de certificados digitais é assegurada pelo(a):

(A) uso de tokens criptográficos conectados ao computador;
(B) envio da chave privada para a AC Raiz por uma conexão segura;
(C) hierarquia entre AC Raiz, AC Intermediária e certificados emitidos;
(D) estabelecimento da comunicação por meio de uma rede virtual privada;
(E) redundância gerada pelo armazenamento da chave privada em múltiplos servidores.
Gabarito: C
Comentário: a **hierarquia** sustenta a confiança. Desconfie de toda opção em que a chave privada é enviada ou copiada.

### FCC 2022 | TRT 4ª Região, Analista Judiciário, Tecnologia da Informação, questão 36

Analisando as características, vantagens e desvantagens da assinatura digital um Analista concluiu corretamente que

(A) a desvantagem da utilização de resumos criptográficos no processo de autenticação é a diminuição de desempenho, pois os algoritmos simétricos são muito lentos.
(B) a submissão de resumos criptográficos ao processo de cifragem com a chave privada aumenta o tempo de operação para gerar uma assinatura, pois os resumos são mais complexos, por serem criptografados, que o documento original.
(C) cada documento possui um valor único de resumo criptográfico e somente grandes alterações no documento resultam em um resumo diferente.
(D) na assinatura digital o documento não sofre qualquer alteração e o hash cifrado com a chave pública do signatário é enviado separado do documento, mas na mesma operação de envio.
(E) para comprovar uma assinatura digital é necessário inicialmente realizar duas operações: calcular o resumo criptográfico do documento e decifrar a assinatura com a chave pública do signatário.
Gabarito conferido: E
Comentário: calcula-se o *hash* do documento e compara-se com o que saiu da assinatura. A letra D troca a chave: quem assina usa a **privada**.

### FGV 2021 | Banestes, Analista em TI, Segurança da Informação, questão 49

Uma técnica de criptografia largamente empregada para garantir segurança em transações digitais, que utiliza uma chave pública para ciframento de dados e uma outra chave privada para deciframento desses dados previamente cifrados, é:

(A) DES;
(B) AES;
(C) RSA;
(D) SHA;
(E) MD5.
Gabarito: C
Comentário: cifrar com a pública e decifrar com a privada: assimétrica, portanto **RSA**. DES e AES são simétricos; SHA e MD5 são *hash*.

### Inédita

Um gerente quer enviar um arquivo sigiloso a um auditor usando criptografia assimétrica. Para que **somente o auditor** consiga ler, o gerente deve cifrar com a chave

(A) pública do auditor.
(B) privada do auditor.
(C) pública do próprio gerente.
(D) privada do próprio gerente.
(E) simétrica publicada na internet.
Gabarito: A
Comentário: sigilo usa as chaves do **destinatário**. Com a privada do gerente (D), qualquer pessoa abriria com a pública dele.

### Inédita

Na ICP-Brasil, a entidade responsável por conferir presencialmente ou por videoconferência a identidade de quem solicita o certificado, **sem emiti-lo**, é a

(A) AC Raiz.
(B) Autoridade de Registro.
(C) lista de certificados revogados.
(D) Autoridade Certificadora intermediária.
(E) ANPD.
Gabarito: B
Comentário: a AR confere e encaminha. Quem emite e assina o certificado é a AC.
