---
topico: 8f2c3e0e3d21d011
menu: DevSecOps
titulo: Segurança em pipelines (DevSecOps)
---
## O que focar

1. ***Shift-left*:** segurança desde o começo. É a resposta mais provável.
2. **Qual ferramenta para qual problema:** SAST, SCA, DAST, imagem e segredos.
3. **Onde guardar senhas** e o que fazer se vazarem.

O módulo 4 explica SAST, DAST e pentest. Aqui o foco é **onde cada um entra na esteira**.

## 1. A ideia

**O que é:** colocar a segurança **dentro** do DevOps, como responsabilidade de **todos**, e não de um setor no fim do processo.

| Antes | Com DevSecOps |
|---|---|
| Auditoria **no fim** | Verificação **em cada etapa** |
| Equipe separada que bloqueia | Responsabilidade compartilhada |
| Teste manual e raro | **Automatizado** e contínuo |

> [!DECORE]
> ***Shift-left***: mover para a **esquerda** da linha do tempo, ou seja, para o **início**.

> [!PEGADINHA]
> Alternativa que deixa a segurança "apenas na fase final" ou "após a homologação" está errada.

## 2. O que entra em cada etapa

**O que é:** o mapa da segurança na esteira.

```text
Código      segredos (secret scanning), SAST
Build       SCA, SBOM
Imagem      varredura de vulnerabilidades, assinatura
Deploy      varredura de IaC, políticas
Homologação DAST, pentest
Produção    monitoramento, WAF
```

| Verificação | Procura | Exemplos |
|---|---|---|
| ***Secret scanning*** | **Senhas e chaves** no código | Gitleaks, TruffleHog |
| **SAST** | Falha no **seu código** | SonarQube, Semgrep |
| **SCA** | Falha em **bibliotecas** | Dependency-Check, Dependabot |
| **Varredura de imagem** | Falha nos **pacotes da imagem** | **Trivy**, **Clair**, Grype |
| **Varredura de IaC** | **Configuração** insegura | Checkov, Trivy |
| **DAST** | Falha na aplicação **rodando** | OWASP ZAP |

> [!DECORE]
> Meu código: **SAST**. Código dos outros: **SCA**. Aplicação no ar: **DAST**. Imagem: **Trivy** ou **Clair**.

## 3. Segredos

**O que é:** senhas, *tokens*, chaves e certificados. **Nunca** ficam no código nem na imagem.

| Onde guardar | Exemplo |
|---|---|
| **Cofre** | HashiCorp Vault, AWS Secrets Manager |
| Variável **protegida** do *pipeline* | GitLab CI/CD, GitHub Actions |
| **Credencial temporária** | OIDC: a esteira pede um *token* de curta duração |

> [!PEGADINHA]
> Apagar a senha em um novo *commit* **não resolve**: ela continua no **histórico**. É preciso **trocar** a senha imediatamente.

## 4. Imagens mais seguras

**O que é:** os cuidados com o contêiner que vai para produção.

- Imagem base **mínima** e atualizada.
- Rodar com usuário comum, **não como root**.
- Versão **fixa**, não `latest`.
- Sistema de arquivos **somente leitura**, quando possível.
- Imagem **assinada**, para provar a origem (Cosign).
- Varredura também **depois** da publicação, pois falhas novas surgem todo dia.

> [!EXEMPLO]
> A imagem passou limpa em março. Em abril, descobre-se uma falha no OpenSSL que ela contém. Sem nova varredura, ninguém fica sabendo.

## 5. Cadeia de suprimentos

**O que é:** proteger **tudo de que o software depende**: bibliotecas, imagens e a própria esteira.

| Conceito | O que é |
|---|---|
| **SBOM** | A **lista de ingredientes** do software, com versões |
| **CVE** | Identificador público de **uma vulnerabilidade** conhecida |
| **CVSS** | **Nota** de gravidade, de 0 a 10 |
| **SLSA** | Níveis de garantia sobre **como** o software foi construído |

> [!DECORE]
> **CVE** é o **nome** da falha. **CVSS** é a **nota**. **SBOM** é a lista de **ingredientes**.

> [!PEGADINHA]
> Não dá para bloquear tudo. O comum é **parar** a esteira em falhas críticas e **registrar** as menores, com prazo para correção.

# Questões

### FCC 2025 | TRT 6ª Região, Analista Judiciário, Tecnologia da Informação, questão 49

A equipe de desenvolvimento do Tribunal Regional do Trabalho está trabalhando em um novo produto de *software* que será implementado em um ambiente de nuvem. A organização utiliza práticas de DevOps e DevSecOps para acelerar o desenvolvimento e, ao mesmo tempo, melhorar a segurança desde as primeiras fases do ciclo de vida do *software*. Um dos principais desafios para a equipe é integrar testes de segurança contínuos sem impactar a velocidade de entrega, o que pode ser conseguido

(A) garantindo que a equipe de desenvolvimento seja treinada em práticas de DevSecOps, aplicando na fase de produção, testes IAST (*Interactive Agile Security Testing*), que combinam testes FAST e ZAST, usando *software* para monitorar a performance da aplicação.
(B) concentrando-se principalmente em automação de testes de performance e de funcionalidades, com foco em segurança após a fase de homologação, aplicando testes RAST (*Rapid Agile Security Testing*).
(C) criando uma equipe de segurança separada que realiza auditorias manuais de segurança em intervalos regulares, após cada fase do desenvolvimento.
(D) implementando verificações de segurança apenas na fase final do desenvolvimento, para garantir que todos os testes de segurança sejam realizados apenas uma vez.
(E) adotando a abordagem *Shift Left Security* e integrando ferramentas automatizadas de segurança diretamente nos *pipelines* de CI/CD, permitindo que vulnerabilidades sejam detectadas nas primeiras fases do desenvolvimento.
Gabarito: E
Comentário: cedo e automatizado. As siglas FAST, ZAST e RAST foram **inventadas** pela banca; IAST existe, mas o A é de *Application*.

### FCC 2025 | Prefeitura de São Paulo, Analista de Planejamento e Desenvolvimento Organizacional, TIC, questão 52

A Prefeitura de São Paulo está hipoteticamente desenvolvendo um sistema integrado de segurança urbana, chamado Segurança 360°, que conecta câmeras de vigilância, sensores de tráfego e dispositivos IoT em áreas públicas. O objetivo é monitorar em tempo real eventos críticos, como congestionamentos, atos de vandalismo e emergências médicas. Esse sistema manipula dados sensíveis, como informações de placas de veículos, padrões de movimento de pedestres e eventos registrados por câmeras. Para proteger o sistema contra ataques cibernéticos, a equipe técnica decidiu implementar uma arquitetura *Zero Trust* (ZTA) com práticas DevSecOps. Para viabilizar o sistema Segurança 360°, o consenso foi optar por

(A) armazenar dados de sensores IoT e câmeras em servidores centralizados, para facilitar a administração e garantir controle total de acesso, e utilizar *Virtual Private Networks* (VPNs) para controlar o acesso às redes e aos aplicativos.
(B) um modelo de segurança baseado na proteção de perímetro de rede, que estabelece alguns macroperímetros em torno de ativos protegidos, usa mecanismos de segurança como 2FA e possibilita o acesso a aplicativos e serviços com base em autorização por voz do usuário.
(C) priorizar o uso de *firewalls* de perímetro robustos e reduzir o foco em autenticação e controle granular para acelerar o tráfego entre dispositivos. Desta forma, os invasores ficam impedidos de comprometer as credenciais do usuário e obter acesso aos sistemas locais por trás do *firewall*.
(D) cancelar serviços que usam modelos de implantação híbridos ou multi-nuvem, dispositivos não gerenciados ou aplicativos de SaaS. Em todos esses casos, há recursos que estão fora do controle direto, inviabilizando soluções ZTA, uma vez que podem comprometer as políticas e práticas de segurança.
(E) implementar soluções que segmentam a rede para restringir o movimento lateral e conter os infiltradores, como ZTNA e *Cloud Security Access Broker* (CASB). Incluir MFA para todos os acessos, automação no *pipeline* CI/CD com *scanners* de vulnerabilidade e realizar monitoramento contínuo utilizando ferramentas SIEM.
Gabarito: E
Comentário: *Zero Trust* é "**nunca confie, sempre verifique**". As letras B e C apostam no **perímetro**, que é a ideia oposta.

### FGV 2024 | Dataprev, Analista de Processamento, questão 57

No contexto de soluções para gerenciamento de contêineres e virtualização, o *software* utilizado especificamente para análise de vulnerabilidades de imagens de contêiner é o

(A) Red Hat Clair.
(B) VMware vCenter Server.
(C) Kubernetes.
(D) VMware NSX.
(E) Docker
Gabarito: A
Comentário: o Clair analisa imagens em busca de falhas conhecidas, como o Trivy. vCenter gerencia máquinas virtuais e NSX trata de redes.

### Inédita

Um desenvolvedor enviou ao repositório um arquivo com a senha do banco de produção. Minutos depois, removeu o arquivo em um novo *commit*. A providência indispensável é

(A) nenhuma, pois o arquivo já foi removido.
(B) renomear o repositório.
(C) trocar imediatamente a senha exposta.
(D) executar um DAST.
(E) aumentar o tamanho da mesma senha no arquivo.
Gabarito: C
Comentário: a senha continua no histórico e deve ser considerada vazada. Depois da troca, a nova vai para um cofre de segredos.

### Inédita

Foi divulgada uma vulnerabilidade crítica em uma biblioteca de *logs* muito usada. Para saber rapidamente quais dos 200 sistemas do banco contêm essa biblioteca, inclusive como dependência indireta, o recurso mais útil é

(A) o relatório de teste de carga.
(B) o SBOM de cada sistema.
(C) o diagrama de casos de uso.
(D) o CVSS de cada sistema.
(E) o *backlog* do produto.
Gabarito: B
Comentário: a lista de componentes responde na hora. O CVSS (D) é a nota da falha, não diz quem a possui.

### Inédita

Associe cada verificação ao que ela examina:

1. SAST
2. SCA
3. DAST

( ) bibliotecas de terceiros
( ) aplicação em execução
( ) código-fonte próprio

A sequência correta, de cima para baixo, é

(A) 1, 2, 3.
(B) 1, 3, 2.
(C) 3, 2, 1.
(D) 2, 3, 1.
(E) 3, 1, 2.
Gabarito: D
Comentário: composição de terceiros é SCA (2), aplicação no ar é DAST (3) e código próprio é SAST (1).
