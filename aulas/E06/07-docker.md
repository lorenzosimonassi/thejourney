---
topico: 29d3a56dd18191fa
menu: Docker
titulo: Contêineres, imagens e Docker
---
## O que focar

1. **Contêiner × máquina virtual.**
2. **Dockerfile:** `RUN` × `CMD` × `ENTRYPOINT`.
3. **Os componentes:** *daemon*, *registry*, Hub, Compose e Swarm.

## 1. Contêiner e máquina virtual

**O que é:** contêiner é a aplicação empacotada com **tudo de que precisa**, isolada, mas usando o **kernel do hospedeiro**.

```text
MÁQUINA VIRTUAL          CONTÊINER
App    App               App    App
SO     SO                libs   libs
Hipervisor               Docker Engine
Hardware                 SO do host (um kernel)
                         Hardware
```

| | **Máquina virtual** | **Contêiner** |
|---|---|---|
| Sistema operacional | **Próprio**, completo | **Compartilha** o kernel |
| Tamanho | Gigabytes | Megabytes |
| Início | Minutos | **Segundos** |
| Isolamento | **Mais forte** | Mais leve |

No Linux, o isolamento usa dois recursos do kernel:
- ***Namespaces*:** limitam o que o contêiner **vê**.
- ***Cgroups*:** limitam o quanto ele **consome**.

> [!DECORE]
> ***N**amespaces* = **n**ão vê os outros. ***C**groups* = **c**ontrola o **c**onsumo.

> [!PEGADINHA]
> Docker **não usa hipervisor** para isolar os contêineres nem dá um sistema operacional completo a cada um.

## 2. Imagem e contêiner

**O que é:** a imagem é o **molde**, somente leitura. O contêiner é o molde **em execução**.

- A imagem é feita em **camadas**, reaproveitadas entre imagens.
- O contêiner ganha uma **camada de escrita**, que **some** quando ele é removido.

> [!DECORE]
> Imagem : contêiner = **classe : objeto**.

## 3. Dockerfile

**O que é:** o arquivo com as **instruções para construir** a imagem.

```dockerfile
FROM eclipse-temurin:21-jre
WORKDIR /app
COPY target/app.jar app.jar
EXPOSE 8080
USER 1001
ENTRYPOINT ["java", "-jar", "app.jar"]
```

| Instrução | Quando age | Faz |
|---|---|---|
| `FROM` | Construção | Imagem **base** |
| **`RUN`** | **Construção** | Executa e grava o resultado na imagem |
| `COPY` | Construção | Copia arquivos |
| `ADD` | Construção | Copia e também **extrai `.tar`** e aceita URL |
| `EXPOSE` | Documentação | **Informa** a porta; não a publica |
| **`CMD`** | **Execução** | Comando **padrão**, fácil de trocar |
| **`ENTRYPOINT`** | **Execução** | Comando **fixo** |

> [!PEGADINHA]
> **`RUN`** roda ao **construir**. **`CMD`** roda ao **iniciar**. Com os dois, o `CMD` vira **argumento** do `ENTRYPOINT`.

***Multi-stage build***: uma etapa compila e outra, limpa, recebe só o resultado. A imagem final fica **menor e mais segura**.

## 4. Dados e rede

**O que é:** como guardar o que não pode sumir e como os contêineres conversam.

| Armazenamento | É |
|---|---|
| ***Volume*** | Gerenciado **pelo Docker**; o recomendado |
| ***Bind mount*** | Pasta **do hospedeiro** |
| ***tmpfs*** | Só na **memória** |

| Rede | Uso |
|---|---|
| **bridge** | A padrão, no mesmo hospedeiro |
| **host** | Usa a rede do hospedeiro |
| **overlay** | Entre **vários** hospedeiros |
| **none** | Sem rede |

> [!EXEMPLO]
> `-p 8080:80`: quem acessa a porta **8080 do hospedeiro** chega à **80 do contêiner**. A ordem é **fora : dentro**.

> [!PEGADINHA]
> Contêiner não inicia por **falta de permissão** em um volume montado? Corrige-se a permissão **na pasta do hospedeiro**. Rodar como *root* é um mau atalho.

## 5. Componentes e comandos

**O que é:** os nomes que a FCC pede para associar.

| Nome | Papel |
|---|---|
| ***Docker Daemon*** (`dockerd`) | Serviço que **recebe os comandos** |
| ***Docker Engine*** | O mecanismo que **cria** imagens e contêineres |
| ***Registry*** | Onde as imagens ficam, público ou privado |
| ***Docker Hub*** | O *registry* **público** mais conhecido |
| ***Docker Compose*** | **Vários contêineres** em um arquivo YAML, em **um** hospedeiro |
| ***Docker Swarm*** | ***Cluster*** de Docker |
| ***Docker Desktop*** | Aplicativo para Windows, Mac e Linux |

| Comando | Faz |
|---|---|
| `docker build` | Dockerfile → imagem |
| `docker run` | Cria **e inicia** um contêiner |
| `docker exec` | Executa algo em um contêiner **já rodando** |
| **`docker commit`** | Cria imagem a partir do **estado de um contêiner** |
| `docker push` / `pull` | Envia / baixa imagem |
| `docker ps -a` | Lista, inclusive os parados |

> [!DECORE]
> **Compose**: vários contêineres, **uma** máquina. **Swarm** e **Kubernetes**: **várias** máquinas.

> [!ATENCAO]
> **Podman** é uma alternativa **sem *daemon***, comum no Red Hat. As imagens seguem o padrão aberto **OCI** e servem nos dois.

# Questões

### FCC 2022 | TRT 19ª Região, Analista Judiciário, Tecnologia da Informação, questão 47

A fim de utilizar o Docker em sua organização, um Analista necessitou conhecer os principais componentes dessa plataforma, tais como:

I. *Software* que roda na máquina onde o Docker está instalado. Recebe comandos do cliente a partir de *Command Line Interfaces* ou API's REST.
II. Mecanismo usado para criar imagens e *containers*.
III. Coleção de imagens hospedadas e rotuladas que juntas permitem a criação do sistema de arquivos de um *container*. Pode ser público ou privado.
IV. Repositório usado para hospedar e baixar diversas imagens. Pode ser visto como uma plataforma de *Software as a Service* (SaaS) de compartilhamento e gerenciamento de imagens.

Os itens de I a IV correspondem, correta e respectivamente, a Docker

(A) Conteiner − Compose − Swarm − Image.
(B) Daemon − Image − Container − Registry.
(C) Engine − Swarm − Hub − Registry.
(D) Daemon − Engine − Registry − Hub.
(E) Conteiner − Engine − Compose − Hub.
Gabarito: D
Comentário: quem recebe comandos é o *daemon*, e o repositório em formato de SaaS é o Hub. Só isso já leva à D.

### FCC 2022 | TRT 22ª Região, Técnico Judiciário, Tecnologia da Informação, questão 29

O Docker tornou muito mais fácil para os desenvolvedores entender e usar a tecnologia de contêineres. Para isso, oferece diversos recursos ou ferramentas, dentre as quais encontram-se:

I. Ferramenta de *clustering* e *scheduling* para contêineres do Docker, que permite que os administradores e desenvolvedores de TI possam estabelecer e gerenciar um *cluster* de nós do Docker como um único sistema virtual.
II. Reúne instruções necessárias para construir uma imagem de contêiner.
III. Aplicativo para plataforma Mac ou Windows que permite criar e compartilhar microsserviços e *containerized applications*. Inclui diversas ferramentas como o cliente Docker, o Docker Compose, o Docker Content Trust, o Kubernetes e o Credential Helper.

Os itens I, II e III correspondem, correta e respectivamente, a

(A) Docherd – Docker Compose – Docker Hub.
(B) Docker Engine – Docker Compose – Docker Desktop.
(C) Docker Build – Docherd – Docker Swam.
(D) Docker Engine – Dockerfile – Docker Hub.
(E) Docker Swarm – Dockerfile – Docker Desktop.
Gabarito: E
Comentário: *cluster* é Swarm, instruções de construção são o Dockerfile e o aplicativo de mesa é o Desktop.

### FCC 2017 | DPE-RS, Analista, Desenvolvimento de Sistemas, questão 34

Considere, por hipótese, que a equipe de analistas da Defensoria Pública tenha optado pelo uso do Docker. Esta decisão foi motivada pelo fato de o Docker

(A) estar ganhando espaço como um gerenciador de máquinas virtuais no ambiente GNU/Linux e não ter bibliotecas próprias, mantendo as bibliotecas nativas utilizadas para gerenciar o LXC.
(B) não utilizar *Namespaces* do Linux, o que permite prover espaços de trabalho isolados para os contêineres. Desta forma, quando um contêiner é criado, automaticamente é criada uma camada de isolamento para grupos de processos.
(C) utilizar *hypervisors*, compatíveis com diversas plataformas, para executar máquinas virtuais que virtualizam *hardware* físico como parte de um desenvolvimento multiplataforma para testes e implementação de fluxo de trabalho.
(D) permitir portabilidade de contêineres. É possível criar uma imagem de toda a configuração e aplicativos instalados em um contêiner e transferi-lo para outro *host* que tenha um Docker previamente instalado.
(E) obter o mesmo desempenho da virtualização baseada em *hypervisor*, em que cada contêiner é executado em seu próprio sistema operacional, o que reduz a utilização de recursos de disco, embora os contêineres utilizem mais memória.
Gabarito: D
Comentário: portabilidade é o grande ganho. A, C e E confundem contêiner com máquina virtual, e a B nega os *namespaces*, que são a base do isolamento.

### FCC 2025 | TRT 1ª Região, Analista Judiciário, Tecnologia da Informação, questão 50

Durante o *deploy* de uma aplicação com Docker, os *logs* mostram que o contêiner não inicia devido à falta de permissões no sistema de arquivos. Nesse caso, a solução mais apropriada é

(A) reiniciar o Docker Daemon no servidor.
(B) configurar permissões adequadas no *host* para o volume montado.
(C) reconstruir a imagem Docker com um novo usuário *root*.
(D) alterar o diretório de *logs* para uma pasta temporária.
(E) usar o comando `docker exec` para corrigir permissões dentro do contêiner.
Gabarito: B
Comentário: o volume usa as permissões do hospedeiro. O `docker exec` (E) não serve, pois o contêiner nem chega a **iniciar**.

### FGV 2022 | TJDFT, Analista Judiciário, Suporte em Tecnologia da Informação, questão 56

A analista Sara modificou alguns arquivos do *container* Docker `TJSiteContainer` que se encontra em execução. Para criar uma imagem Docker a partir do estado atual de `TJSiteContainer`, a fim de persistirem as modificações efetuadas em seus arquivos, Sara deve utilizar o comando:

(A) `docker create`
(B) `docker diff`
(C) `docker export`
(D) `docker image save`
(E) `docker commit`
Gabarito: E
Comentário: de contêiner para imagem é `commit`. No dia a dia, prefira alterar o **Dockerfile**, que deixa a mudança registrada e repetível.

### Inédita

Em um Dockerfile, a instrução que executa um comando **durante a construção** da imagem, gravando o resultado em uma nova camada, é

(A) `RUN`
(B) `CMD`
(C) `ENTRYPOINT`
(D) `EXPOSE`
(E) `FROM`
Gabarito: A
Comentário: `CMD` e `ENTRYPOINT` agem quando o contêiner **inicia**. `EXPOSE` só documenta a porta.

### Inédita

Um contêiner de banco de dados foi removido e recriado, e todos os dados desapareceram. Para evitar a perda, deve-se

(A) aumentar a memória do contêiner.
(B) usar a instrução `EXPOSE`.
(C) armazenar os dados em um volume.
(D) trocar `CMD` por `ENTRYPOINT`.
(E) usar a rede *host*.
Gabarito: C
Comentário: a camada de escrita morre com o contêiner. O volume existe fora dele e é ligado ao novo.
