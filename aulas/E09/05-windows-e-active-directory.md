---
topico: 18a7b6c91a9ac8a4
menu: Windows e AD
titulo: Windows 11, Windows Server e Active Directory
---
## O que focar

1. **Active Directory:** domínio, árvore, floresta, OU e GPO.
2. **PowerShell:** padrão Verbo-Substantivo e o *pipeline*.
3. **Windows 11:** requisitos de segurança.

## 1. Windows 11

**O que é:** a versão de estação de trabalho. A grande mudança foi **exigir hardware seguro**.

| Requisito | Para quê |
|---|---|
| **TPM 2.0** | Chip que guarda chaves com segurança |
| **UEFI com Secure Boot** | Só inicia sistema confiável |
| **CPU de 64 bits** | Não existe versão de 32 bits |
| 4 GB de RAM, 64 GB de disco | Mínimo para instalar |

- **BitLocker:** cifra o disco.
- **Windows Hello:** entra com rosto, digital ou PIN.

## 2. Windows Server 2019 e 2022

**O que é:** a versão para servidores. O sistema de arquivos padrão é o **NTFS**.

| Escolha | Opções |
|---|---|
| **Edição** | *Standard* (poucas máquinas virtuais) ou *Datacenter* (ilimitadas) |
| **Instalação** | *Server Core* (sem tela gráfica) ou *Desktop Experience* |

**Novidades do 2022:** servidor *secured-core*, **TLS 1.3** ligado por padrão e criptografia SMB mais forte.

- **WSUS:** centraliza as **atualizações** das máquinas.
- **Windows Admin Center:** administra servidores pelo navegador.

> [!DECORE]
> **Server Core** tem menos componentes: menos atualizações e **menor superfície de ataque**.

## 3. Estrutura do Active Directory

**O que é:** o catálogo central de usuários, computadores e grupos da rede.

```text
Floresta   (limite de segurança)
  Árvore   (domínios com nome em sequência)
    Domínio   banco.local
      OU   Agencias
        usuários, computadores
```

| Termo | O que é |
|---|---|
| **Controlador de domínio (DC)** | Servidor que guarda o AD e autentica |
| **OU** | Pasta para organizar e **delegar** administração |
| **Catálogo global** | Índice parcial de **toda a floresta** |
| **Site** | Local físico, usado para controlar a **replicação** |

**Protocolos:** **LDAP** consulta, **Kerberos** autentica e **DNS** localiza os controladores.

Para criar um DC: **adicionar a função AD DS** e depois **promover** o servidor. O antigo `dcpromo` saiu de uso.

> [!PEGADINHA]
> AD é o **serviço** de diretório. LDAP é o **protocolo** que conversa com ele. O AD usa os dois: LDAP e Kerberos.

## 4. GPO

**O que é:** regras aplicadas a usuários e computadores, como papel de parede, senha e bloqueio de USB.

```text
Ordem:  Local -> Site -> Domínio -> OU
```

Em caso de conflito, vale **a última aplicada**: a da **OU mais próxima** do objeto.

> [!DECORE]
> **LSDOU**. O comando `gpupdate /force` aplica as regras na hora.

## 5. Detalhes que caem

**O que é:** nomes próprios do AD cobrados por definição.

| Nome | Papel |
|---|---|
| **KCC** | Monta **sozinho** a topologia de replicação |
| **AdminSDHolder** | Modelo de permissões dos **grupos protegidos**. Reaplicado a cada hora |
| **FSMO** | Cinco papéis únicos, como o **Emulador de PDC** e o **Mestre de esquema** |
| **Krbtgt** | Conta que assina os tíquetes Kerberos |

## 6. PowerShell

**O que é:** o terminal do Windows em que os comandos devolvem **objetos**, não texto.

```powershell
Get-Service | Where-Object {$_.Status -eq "Stopped"}
Get-ChildItem C:\logs -Recurse
New-ADUser -Name "Ana"
```

- Formato **Verbo-Substantivo**: `Get-`, `Set-`, `New-`, `Remove-`.
- `|` passa o resultado adiante. `$_` é o **item atual**.
- Comparação por letras: `-eq` (igual), `-lt` (menor), `-gt` (maior).

> [!PEGADINHA]
> Sinais como `<` e `==` **não** comparam no PowerShell. Opção com eles está errada.

# Questões

### FGV 2024 | TJ-RR, Analista Judiciário, Infraestrutura de Tecnologia da Informação, questão 48

A última versão do sistema operacional Windows foi lançada em 2021. Batizada de Windows 11, ela apresenta diversos avanços quando comparada à sua versão anterior, o Windows 10. Entre tais avanços destaca-se

(A) a especificação de requisitos mínimos de hardware para que todas as proteções de segurança nativas possam ser usadas.
(B) o suporte para arquitetura ARM 32.
(C) o sistema de armazenamento unificado WinFS para a busca e organização de dados e arquivos, em substituição ao NTFS.
(D) a tecnologia plug-and-play, que permite a instalação de placas PCI sem a necessidade de configuração manual de jumpers.
(E) o suporte para a arquitetura PowerPC.
Gabarito: A
Comentário: o Windows 11 passou a exigir TPM 2.0 e Secure Boot para usar as proteções nativas. Plug-and-play existe desde o Windows 95, e o WinFS nunca foi lançado.

### FGV 2024 | Dataprev, Analista de Processamento, questão 46

Em um ambiente de rede corporativa, um administrador de sistemas foi incumbido de configurar um novo servidor usando o Windows Server 2019 para melhorar o desempenho da autenticação de usuários no domínio. O servidor foi configurado como um Controlador de Domínio (Domain Controller) e o serviço de Diretório Ativo (Active Directory Domain Services - AD DS) foi instalado e configurado corretamente. A etapa essencial para configurar um servidor Windows Server 2019 como Controlador de Domínio é

(A) configurar zonas reversas antes de promover o servidor a controlador de domínio.
(B) promover o servidor a controlador de domínio através da ferramenta "dcpromo.exe".
(C) executar a função de acionamento de funções e recursos e selecionar o Active Directory Domain Services (AD DS).
(D) desativar obrigatoriamente o firewall do Windows para permitir a correta comunicação com os dispositivos cliente.
(E) configurar necessariamente o servidor como membro de um grupo de trabalho antes de promover a um controlador de domínio.
Gabarito: C
Comentário: primeiro se adiciona a função AD DS pelo assistente de funções e recursos, depois se promove o servidor. O `dcpromo.exe` foi descontinuado.

### FGV 2024 | Dataprev, Analista de Processamento, questão 48

Em relação aos serviços de diretório, como o Active Directory e o LDAP, assinale a opção correta.

(A) O Active Directory utiliza o protocolo LDAP apenas para autenticação de usuários, enquanto os demais serviços de diretório utilizam protocolos proprietários.
(B) O Active Directory é um serviço de diretório que depende exclusivamente de servidores Unix para funcionar, utilizando a estrutura de arquivos local como repositório de dados.
(C) O LDAP é um protocolo amplamente utilizado em serviços de diretório, e é responsável pela estrutura hierárquica de objetos que permite a organização e a consulta de recursos na rede.
(D) Tanto o Active Directory quanto o LDAP são serviços de diretório com estruturas próprias e independentes, que não podem interagir entre si.
(E) O Active Directory não oferece suporte ao protocolo LDAP, uma vez que utiliza exclusivamente o protocolo Kerberos para todos os seus serviços de autenticação e autorização.
Gabarito: C
Comentário: o LDAP é o protocolo padrão de consulta a diretórios organizados em hierarquia. O Active Directory o utiliza, junto com o Kerberos.

### FCC 2022 | TRT 14ª Região, Analista Judiciário, Tecnologia da Informação, questão 48

As Unidades Organizacionais (UOs) no Active Directory podem ser usadas para formar uma hierarquia de contêineres dentro de um domínio. O controle sobre uma UO e os objetos dentro dela determinados

(A) pelas listas de controle de acesso na UO e pelos objetos na UO.
(B) pelo mecanismo de consulta e pelo índice.
(C) pelo serviço de replicação que distribui dados de diretório em uma rede.
(D) por um catálogo global que contém informações sobre cada objeto no diretório.
(E) pelo catálogo local de máquina cliente Windows.
Gabarito: A
Comentário: quem pode mexer em cada objeto é definido pelas listas de controle de acesso (ACL) da OU e dos objetos. O catálogo global serve para busca.

### FGV 2022 | TJDFT, Analista Judiciário, Suporte em Tecnologia da Informação, questão 55

O analista João administra o domínio Active Directory ad.tj.dft e precisa atribuir novas permissões ao usuário administrador RaizSD_u. O usuário RaizSD_u é membro de um grupo protegido do Active Directory. Sendo assim, para que esta alteração de permissões persista ao longo do tempo, João deve adicionar as novas permissões no objeto de ad.tj.dft:

(A) AdminSDHolder;
(B) IIS_IUSRS;
(C) rootDSE;
(D) Krbtgt;
(E) Replicator.
Gabarito: A
Comentário: a cada hora, o AD copia as permissões do AdminSDHolder para os membros de grupos protegidos. Mudar direto no usuário seria desfeito.

### FGV 2024 | TJ-MS, Analista de Sistemas Computacionais, Analista de Suporte de TI, questão 37

O analista Pedrão está conduzindo uma revisão meticulosa das configurações de replicação do Active Directory (AD) no TJMS, com o objetivo primordial de assegurar a máxima eficiência da rede. Em seu foco, está a seleção de uma estratégia que refine a replicação entre diferentes locais, dando especial atenção àqueles com limitações significativas de largura de banda. A abordagem recomendada para Pedrão implementar, visando à otimização da replicação entre sites no Active Directory, é:

(A) impor a replicação de dados em tempo real em todos os controladores de domínio, desconsiderando as restrições de largura de banda existentes;
(B) recorrer ao serviço de topologia de replicação de diretório (KCC), que é capaz de criar, de maneira autônoma, uma topologia de replicação eficiente e bem ajustada;
(C) suspender completamente a replicação entre diferentes sites, limitando toda a replicação de dados ao âmbito de um único site;
(D) estabelecer manualmente uma rota exclusiva de replicação, conectando diretamente os controladores de domínio mais próximos uns dos outros, sem levar em consideração a estrutura dos sites;
(E) elevar a prioridade de replicação para todos os objetos, com o intuito de promover uma replicação imediata e assim maximizar o uso da largura de banda disponível.
Gabarito: B
Comentário: o KCC monta e ajusta a topologia de replicação sozinho. Replicar tudo em tempo real ou com prioridade alta pioraria o link lento.

### FGV 2021 | Banestes, Analista em TI, Suporte e Infraestrutura, questão 56

No seu notebook rodando Windows 10, João pretende remover alguns arquivos presentes na pasta C:\xpto e, recursivamente, as respectivas subpastas em todos os níveis. Devem ser removidos somente os arquivos cuja última alteração tenha ocorrido há mais de 14 dias. Por meio da PowerShell, o script adequado para essa remoção é:

(A) Remove-Item | Get-ChildItem –Path "C:\xpto" -Recurse | Where-Object {($_.LastWriteTime -< (Get-Date).AddDays(-14))}
(B) Remove-Item –Path "C:\xpto" -Recurse | Where-Object {($_.LastWriteTime -lt (Get-Date).AddDays(14))}
(C) Remove –Path "C:\xpto" -Recurse | Where-Object {($_.LastWriteTime -lt (Get-Date).AddDays(-14))}
(D) Get-ChildItem From "C:\xpto" -Recurse | Where-Object {($_.LastWriteTime -lt (Get-Date).AddDays(-14))} > Litter
(E) Get-ChildItem –Path "C:\xpto" -Recurse | Where-Object {($_.LastWriteTime -lt (Get-Date).AddDays(-14))} | Remove-Item
Gabarito: E
Comentário: lista os arquivos, filtra os alterados há mais de 14 dias e só então remove. `-lt` é "menor que" e `AddDays(-14)` volta 14 dias.

### FCC 2025 | TRT 6ª Região, Analista Judiciário, Tecnologia da Informação, questão 51

Uma equipe de Analistas configurou o ambiente de rede do Tribunal Regional do Trabalho no Windows Server 2019, instalado e funcionando em condições ideais. Eles precisam configurar o Active Directory para centralizar a administração de usuários e computadores. Um dos administradores, com as devidas permissões, deseja criar uma nova Unidade Organizacional (OU) chamada "Judicial" dentro do Active Directory, para organizar os recursos de maneira estruturada. O comando PowerShell para isso é:

(A) `New-ADComputer -Name "Judicial" -Path "OU=Judicial,DC=tribunal,DC=jus"`
(B) `Get-ADOU -Identity "OU=Judicial,DC=tribunal,DC=jus"`
(C) `New-ADGroup -Name "Judicial" -GroupScope Global -Path "OU=Users,DC=tribunal,DC=jus"`
(D) `New-ADOrganizationalUnit -Name "Judicial" -Path "DC=tribunal,DC=jus"`
(E) `Set-ADUser -Identity "Judicial" -OrganizationalUnit "OU=Judicial,DC=tribunal,DC=jus"`
Gabarito: D
Comentário: o padrão é Verbo-Substantivo, e criar uma OU é `New-ADOrganizationalUnit`. O `-Path` indica onde ela nasce, no domínio tribunal.jus.

### FCC 2022 | TRT 14ª Região, Analista Judiciário, Tecnologia da Informação, questão 53

A solução para servidores Microsoft que permite o gerenciamento centralizado e a automação de atualizações aos computadores da rede é o

(A) Windows update
(B) Microsoft Update health tools
(C) Windows Defender
(D) Security Response Center
(E) Windows Server Update Services
Gabarito: E
Comentário: o WSUS baixa, aprova e distribui as atualizações para a rede. O Windows Update comum atualiza cada máquina por conta própria.

### Inédita

Uma GPO ligada ao domínio define o papel de parede padrão do banco. Outra, ligada à OU "Diretoria", define um papel de parede diferente. Nenhuma está marcada como imposta, e não há bloqueio de herança.

Um usuário da OU "Diretoria" verá o papel de parede

(A) do domínio, pois ele é aplicado por último.
(B) da política local, que sempre prevalece.
(C) do site, por ser o nível mais alto.
(D) da OU, pois a última GPO aplicada prevalece.
(E) padrão do Windows, pois GPOs em conflito se anulam.
Gabarito: D
Comentário: a ordem é Local, Site, Domínio e OU. A da OU chega por último e vence. Só uma GPO imposta no domínio mudaria isso.

### Inédita

O banco vai implantar dezenas de controladores de domínio com Windows Server 2022. A segurança pediu a menor superfície de ataque e o mínimo de atualizações. A administração será toda remota.

A opção de instalação mais adequada é

(A) Windows 11 Enterprise.
(B) Desktop Experience.
(C) Windows Server com WSUS instalado em cada servidor.
(D) instalação com IIS e Área de Trabalho Remota habilitados.
(E) Server Core.
Gabarito: E
Comentário: o Server Core vem sem a interface gráfica. Menos componentes significam menos falhas e menos atualizações, e ele é feito para gestão remota.
