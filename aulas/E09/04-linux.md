---
topico: dc374286073bc79f
menu: Linux
titulo: Linux (Red Hat e Oracle Linux)
---
## O que focar

1. **`systemctl`, `dnf` e `journalctl`:** o trio do dia a dia.
2. **SELinux:** os três modos.
3. **Permissões** em número (`chmod 754`).

## 1. Instalação e inicialização

**O que é:** Red Hat (RHEL) e Oracle Linux são quase iguais. O Oracle Linux é compatível com o RHEL.

| Item | Detalhe |
|---|---|
| **Anaconda** | Programa de instalação |
| **Kickstart** | Arquivo de respostas para instalar **sem perguntas** |
| **UEK** | Kernel próprio do Oracle Linux |
| **XFS** | Sistema de arquivos padrão desde o RHEL 7 |

```text
Firmware (UEFI) -> GRUB2 -> kernel -> systemd -> serviços
```

> [!PEGADINHA]
> O **GRUB** carrega o kernel (boot). O **systemd** é o primeiro processo (PID 1) e cuida dos **serviços**.

## 2. Comandos essenciais

**O que é:** os que a prova pede pelo nome.

| Quero… | Comando |
|---|---|
| Listar com detalhes, ocultos ou inode | `ls -l`, `ls -a`, `ls -i` |
| Buscar texto, sem ligar para maiúsculas | `grep -i erro arquivo` |
| Buscar arquivo | `find /var -name "*.log"` |
| Acompanhar um log ao vivo | `tail -f arquivo` |
| Espaço no disco, inodes | `df -h`, `df -i` |
| Tamanho de uma pasta | `du -sh` |
| Processos | `ps aux`, `top`, `kill -9 PID` |
| Uso de CPU e memória | `mpstat`, `vmstat`, `free -h` |
| Portas abertas | `ss -tulpn` |

> [!ATENCAO]
> "No space left on device" com espaço livre no `df -h`? Acabaram os **inodes**. Confirme com `df -i`.

## 3. Permissões

**O que é:** três grupos (dono, grupo, outros) e três direitos.

| Direito | Valor |
|---|---|
| **r** (ler) | 4 |
| **w** (escrever) | 2 |
| **x** (executar) | 1 |

```text
chmod 754 script.sh
7 = dono   (4+2+1) rwx
5 = grupo  (4+1)   r-x
4 = outros (4)     r--
```

`chown ana:ti arquivo` muda o dono e o grupo.

## 4. Pacotes

**O que é:** instalar programas. Há a ferramenta de **baixo nível** e a de **alto nível**.

| | Família Red Hat | Família Debian |
|---|---|---|
| **Baixo nível** (não busca dependências) | `rpm` | `dpkg` |
| **Alto nível** (resolve dependências) | **`dnf`** (antes, `yum`) | `apt` |

- `dnf install nginx`, `dnf update`, `dnf remove nginx`
- `rpm -qa` lista os instalados. `rpm -ivh pacote.rpm` instala um arquivo local.

> [!PEGADINHA]
> `rpm -i` **falha** se faltar dependência, mesmo que ela esteja no repositório. Quem consulta o repositório é o `dnf`.

## 5. systemd

**O que é:** quem inicia e controla os serviços.

| Comando | Efeito |
|---|---|
| `systemctl start nginx` | Liga **agora** |
| `systemctl enable nginx` | Liga **nos próximos boots** |
| `systemctl enable --now nginx` | As duas coisas |
| `systemctl status nginx` | Mostra a situação |
| `systemctl daemon-reload` | Relê os arquivos de unidade alterados |
| `journalctl -u nginx` | Logs daquele serviço |

> [!DECORE]
> **start** é agora. **enable** é sempre que ligar. Um não faz o outro.

## 6. SELinux

**O que é:** controle de acesso **obrigatório** (MAC). Mesmo o root fica limitado pela política.

| Modo | Bloqueia? | Registra? |
|---|---|---|
| **Enforcing** | Sim | Sim |
| **Permissive** | **Não** | Sim |
| **Disabled** | Não | Não |

- `getenforce` mostra o modo. `setenforce 0` muda para *permissive* **até reiniciar**.
- A mudança permanente fica em `/etc/selinux/config`.

**Usuários do SELinux**, do mais restrito ao mais livre:

| Usuário | Pode |
|---|---|
| `guest_u` | Só terminal, sem rede |
| `xguest_u` | Tela gráfica e **web só pelo navegador** |
| `user_u` | Uso comum, sem `su` nem `sudo` |
| `staff_u` | Uso comum, com `sudo` |
| `sysadm_u` | Administração |

# Questões

### FGV 2024 | TJ-MS, Analista de Sistemas Computacionais, Analista de Infraestrutura de Redes, questão 26

No Red Hat Enterprise Linux 9.0, o modo como o SELinux atua como se estivesse aplicando as políticas de segurança sem, no entanto, negar nenhuma operação é o modo:

(A) autorizativo;
(B) coercitivo;
(C) desativado;
(D) passivo;
(E) permissivo.
Gabarito: E
Comentário: permissivo registra o que seria negado, mas não nega. É o modo usado para testar a política antes de aplicar de verdade.

### FGV 2026 | Dataprev, Analista de Processamento, questão 63

Um script de provisionamento instala pacotes usando diretamente "rpm -i" (Red Hat/CentOS) e "dpkg -i" (Debian), a partir de arquivos já baixados localmente. Em ambas as famílias, a instalação falha por dependências não satisfeitas, mesmo essas dependências estando disponíveis nos repositórios configurados.

Assinale a opção que apresenta a causa da falha e a forma correta de resolvê-la.

(A) Os repositórios configurados estão com o cache de metadados desatualizado; basta atualizá-lo antes de cada instalação para que rpm e dpkg resolvam as dependências automaticamente.
(B) Os formatos RPM e DEB não suportam declaração de dependências entre pacotes; a única solução é instalar cada dependência manualmente, uma a uma, antes do pacote principal.
(C) O script está sendo executado sem privilégios de superusuário; executando-o como root, tanto rpm quanto dpkg passam a localizar e instalar as dependências ausentes automaticamente.
(D) rpm e dpkg são ferramentas de baixo nível, que instalam apenas o pacote informado sem consultar repositórios; o script deve usar os gerenciadores de alto nível (dnf e apt), que resolvem dependências consultando os repositórios.
(E) Há incompatibilidade entre a versão dos pacotes baixados e o kernel do servidor; a resolução de dependências só ocorre quando pacote e kernel pertencem à mesma versão do sistema operacional.
Gabarito: D
Comentário: rpm e dpkg instalam só o arquivo informado. Quem consulta os repositórios e traz as dependências são dnf e apt.

### FGV 2026 | Dataprev, Analista de TI, Arquitetura, Engenharia e Sustentação Tecnológica, questão 64

Durante uma rotina de manutenção, o administrador de um servidor de produção com Red Hat Enterprise Linux constatou que uma aplicação crítica havia parado de gravar seus registros de auditoria, retornando a mensagem "No space left on device". Ao verificar o espaço em disco com o comando df -h, ele observou que o sistema de arquivos /var ainda apresentava 42% de espaço livre em blocos. Uma checagem complementar revelou que o número de arquivos criados na partição havia atingido o limite máximo suportado pelo sistema de arquivos. Sobre o caso apresentado, assinale a afirmativa correta.

(A) A partição /var foi montada em modo somente leitura após uma falha de energia não tratada.
(B) O serviço de log estava configurado para gravar em um volume remoto (NFS) que se tornou inacessível.
(C) O sistema operacional atingiu o limite de descritores de arquivo (file descriptors) abertos simultaneamente.
(D) O usuário responsável pelo processo da aplicação ultrapassou sua cota (quota) individual de espaço em disco.
(E) O sistema de arquivos esgotou sua tabela de inodes, impedindo a criação de novos arquivos, mesmo havendo blocos de dados livres.
Gabarito: E
Comentário: cada arquivo gasta um inode. Com milhões de arquivos pequenos, os inodes acabam antes do espaço. O comando `df -i` mostra isso.

### FCC 2025 | TRT 1ª Região, Analista Judiciário, Tecnologia da Informação, questão 43

Considere três situações comuns em ambientes Linux relacionados a instalação, configuração e administração de pacotes e serviços.

I. Instalar um pacote específico chamado nginx e garantir que ele seja iniciado automaticamente na inicialização do sistema.
II. Verificar o status de um serviço chamado firewalld e reiniciá-lo.
III. Monitorar o arquivo de log do sistema /var/log/messages, filtrando apenas as linhas que contêm a palavra "error" (independentemente de maiúsculas ou minúsculas).

Em condições ideais e com as devidas permissões, uma Analista criou a sequência correta de comandos que resolvem as tarefas I, II e III, que é:

(A) `dnf install nginx` ; `systemctl enable nginx` ; `systemctl status firewalld` ; `systemctl restart firewalld` ; `tail -f /var/log/messages | grep -i error`
(B) `rpm -ivh nginx.rpm` ; `systemctl nginx start` ; `service status firewalld` ; `service restart firewalld` ; `egrep 'error|ERROR' /var/log/messages`
(C) `yum install nginx` ; `chkconfig nginx on` ; `systemctl check firewalld` ; `systemctl restart firewalld` ; `egrep 'error|ERROR' /var/log/messages`
(D) `dnf install nginx` ; `systemctl enable nginx` ; `systemctl status firewalld` ; `service restart firewalld` ; `tail -f /var/log/messages | grep -all error`
(E) `apt-get install nginx` ; `systemctl enable nginx` ; `chkconfig status firewalld` ; `systemctl restart firewalld` ; `grep -f /var/log/messages error`
Gabarito: A
Comentário: `enable` garante o início no boot, `status` e `restart` cuidam do firewalld, e `tail -f` com `grep -i` filtra o log ao vivo. Na letra D, `grep -all` não existe.

### FCC 2022 | TRT 22ª Região, Técnico Judiciário, Tecnologia da Informação, questão 31

Em uma máquina com o sistema operacional Linux funcionando em condições ideais e com as devidas permissões, um Técnico foi solicitado a realizar as tarefas abaixo:

I. Verificar o número inode de um arquivo com o nome trtcontatos.pdf.
II. Verificar os arquivos com seus números inode do diretório corrente.

Os comandos corretos para realizar as tarefas I e II são, respectivamente,

(A) ls -n trtcontatos.pdf e ls -ln
(B) ls -i trtcontatos.pdf e ls -li
(C) ls -a trtcontatos.pdf e ls -al
(D) stats -r trtcontatos.pdf e stats -rt
(E) stats -i trtcontatos.pdf e stats -il
Gabarito: B
Comentário: a opção `-i` mostra o inode. `ls -li` junta o formato detalhado com o inode de todos os arquivos da pasta.

### FGV 2024 | Dataprev, Analista de Processamento, questão 47

Em relação à administração de sistemas operacionais da família Linux, como Red Hat, Debian e CentOS, o componente responsável por gerenciar o processo de inicialização (boot) do sistema é o

(A) Cron
(B) systemd
(C) init.d
(D) Gnome
(E) GRUB
Gabarito: E
Comentário: o GRUB é o carregador que inicia o kernel. O systemd entra depois, para subir os serviços. O enunciado fala do boot em si.

### FGV 2022 | TJDFT, Analista Judiciário, Suporte em Tecnologia da Informação, questão 53

O analista José gerencia o servidor LServer que executa RHEL (Red Hat Enterprise Linux). O servidor LServer possui o sistema de controle de acesso nativo do RHEL, o SELinux (Security-Enhanced Linux), habilitado no modo Enforcing. José precisa mapear o usuário local user10 do LServer para um dos usuários SELinux nativos do RHEL de forma que o SELinux restrinja os direitos de acesso do user10 ao mínimo necessário. O user10 prescinde de qualquer acesso como superusuário, mas necessita efetuar login no ambiente gráfico. O acesso à rede do user10 se dá apenas com o uso de navegadores web. Portanto, José deve mapear user10 para o usuário SELinux:

(A) user_u;
(B) staff_u;
(C) sysadm_u;
(D) system_u;
(E) xguest_u.
Gabarito: E
Comentário: tela gráfica com acesso à rede só pelo navegador é a descrição do `xguest_u`. O `user_u` permite mais do que o mínimo necessário.

### FCC 2025 | TRT 6ª Região, Analista Judiciário, Tecnologia da Informação, questão 50

Uma Analista configurou um ambiente para monitorar o uso de recursos do sistema, em um servidor Oracle Linux instalado e funcionando em condições ideais. O monitoramento do uso dos recursos do sistema é útil para detectar problemas que possam afetar negativamente o desempenho do sistema. Para isso, com as devidas permissões, ela utilizou o comando:

(A) `stress --cpu 8 && ps --ef | grep stress` Esse comando gera oito processos vinculados ao processamento e exibe o consumo de memória de todos os processos stress em execução.
(B) `mpstat -P ALL 2 5` O comando imprime estatísticas de utilização de CPU para cada CPU, 5 vezes, com um intervalo de 2 segundos entre cada coleta. O mpstat também imprime a utilização média de CPU para o período especificado.
(C) `vmstat` O comando gera seis diferentes relatórios. Cada um detalha os dados das 6 seções: procs, memory, swap, io, system, cpu.
(D) `vmstat -t 7 4` A opção -t exibe uma tabela com vários contadores de eventos e estatísticas de memória. A opção de contagem informa ao vmstat o número de relatórios a serem executados (7) e a opção de atraso (4) indica o intervalo de tempo entre cada relatório.
(E) `mpstat` A primeira linha exibe a versão do kernel Linux, o nome do host, a hora atual, a arquitetura e o número de CPUs do sistema. As linhas subsequentes mostram o tempo gasto no atendimento a interrupções de hardware e de software.
Gabarito: B
Comentário: `mpstat -P ALL 2 5` mostra cada CPU, a cada 2 segundos, 5 vezes. Na letra D os números estão trocados: primeiro vem o intervalo, depois a contagem.

### FCC 2018 | TRT 6ª Região, Analista Judiciário, Tecnologia da Informação, questão 68

Os sistemas de arquivos padrão utilizados no Red Hat Enterprise Linux (RHEL) 5, 6 e 7 são, correta e respectivamente,

(A) ext4, ext4 e xfs.
(B) ext3, ext4 e xfs.
(C) ext3, ext3 e ext4.
(D) ext4, xfs e xfs.
(E) ext3, ext4 e ext4.
Gabarito: B
Comentário: a evolução foi ext3 no RHEL 5, ext4 no 6 e XFS no 7. O XFS segue como padrão nas versões seguintes.

### FGV 2026 | Dataprev, Analista de TI, Arquitetura, Engenharia e Sustentação Tecnológica, questão 68

Considere o script Bash a seguir, denominado processa.sh, armazenado em um servidor Linux e com permissão de execução.

```bash
#!/bin/bash
total=0
for item in "$*"; do
  total=$((total + 1))
done
if [ $# -eq 3 ]; then
  total=$((total + 20))
fi
[ "$1" = "srv01" ]
echo "$total-$#-$?"
```

Em um terminal Linux, um administrador executou a seguinte linha de comando:

```bash
./processa.sh srv01 srv02 srv03
```

A saída exibida no terminal, após a execução do script, será

(A) 21-3-0
(B) 21-3-1
(C) 23-3-0
(D) 23-1-1
(E) 20-3-0
Gabarito: A
Comentário: entre aspas, `"$*"` vira um texto só, então o laço roda uma vez (total 1). Com três argumentos, soma 20 e dá 21. O teste final é verdadeiro, então `$?` vale 0.

### Inédita

Em um servidor Oracle Linux, o arquivo `fechamento.sh` deve permitir que o dono leia, altere e execute, que o grupo apenas leia e execute, e que os demais usuários não tenham acesso algum.

O comando correto é

(A) `chmod 774 fechamento.sh`
(B) `chmod 640 fechamento.sh`
(C) `chown 750 fechamento.sh`
(D) `chmod 750 fechamento.sh`
(E) `chmod 057 fechamento.sh`
Gabarito: D
Comentário: dono 4+2+1 = 7, grupo 4+1 = 5 e outros 0. O `chown` muda o dono, não as permissões.
