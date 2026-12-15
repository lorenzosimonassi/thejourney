---
topico: 039c817e66b96d56
menu: Service Discovery
titulo: Service Discovery (descoberta de serviços)
---
## O que focar

1. **O papel do registro** (*Service Registry*).
2. **Pelo cliente × pelo servidor:** quem escolhe a instância.
3. **Eureka:** anotações e a porta **8761**.

## 1. O problema

**O que é:** na nuvem, as instâncias nascem, morrem e **mudam de endereço**. O *Service Discovery* descobre **onde** o serviço está **agora**.

> [!EXEMPLO]
> De manhã, o Pix tem 3 instâncias. No pico, tem 12, com outros IPs. Ninguém vai atualizar isso em um arquivo à mão.

## 2. O registro de serviços

**O que é:** o ***Service Registry*** é um banco com as instâncias disponíveis e seus endereços.

```text
1. Pix inicia     -> registra-se:     "estou em 10.0.0.7:8080"
2. Pix            -> envia sinal:     "continuo vivo"
3. Crédito        -> consulta:        "onde está o Pix?"
4. Registro       -> responde:        lista de instâncias
```

| Termo | Significa |
|---|---|
| ***Self-registration*** | O **próprio serviço** se registra |
| ***Third-party registration*** | **Outro componente** faz o registro |
| ***Heartbeat*** | Sinal periódico de vida |
| ***Health check*** | Verificação de que está **saudável** |

> [!DECORE]
> Parou de enviar *heartbeat*, **sai da lista**.

## 3. Pelo cliente ou pelo servidor

**O que é:** a diferença está em **quem consulta o registro e escolhe** a instância.

| | ***Client-side*** | ***Server-side*** |
|---|---|---|
| Quem consulta o registro | O **cliente** | O **balanceador** ou roteador |
| Quem balanceia | O **cliente** | O **balanceador** |
| Cliente | Mais complexo | Mais **simples** |
| Saltos na rede | Menos | **Um a mais** |
| Exemplo | **Eureka** + Spring Cloud LoadBalancer | **Kubernetes Service**, balanceador da nuvem |

> [!PEGADINHA]
> No *client-side*, **não há** balanceador no meio: o cliente recebe a lista e chama a instância **direto**.

> [!DECORE]
> Pergunte: **quem escolhe** a instância? A resposta dá o nome do padrão.

## 4. Eureka

**O que é:** o registro de serviços criado pela **Netflix** e usado com Spring Cloud. É o que a FCC mais cobra aqui.

| Item | Valor |
|---|---|
| Anotação do **servidor** | **`@EnableEurekaServer`** |
| Anotação do **cliente** | `@EnableEurekaClient` ou `@EnableDiscoveryClient` |
| Porta padrão por convenção | **8761** |
| Onde configurar | `application.properties` ou `application.yml` |

```java
@SpringBootApplication
@EnableEurekaServer
public class RegistroApplication {
    public static void main(String[] args) {
        SpringApplication.run(RegistroApplication.class, args);
    }
}
```

> [!ATENCAO]
> Nas versões atuais do Spring Cloud, a anotação do cliente deixou de ser necessária: basta ter a dependência. A `@EnableEurekaClient` foi até removida, mas ainda aparece em prova.

## 5. Outras ferramentas

**O que é:** alternativas que podem aparecer nas opções.

| Ferramenta | Marca |
|---|---|
| **Consul** | Registro com *health check* e configuração |
| **etcd** | Chave-valor; guarda o estado do **Kubernetes** |
| **ZooKeeper** | Coordenação de sistemas distribuídos |
| **DNS do Kubernetes** | Chama-se o serviço pelo **nome** |

> [!PEGADINHA]
> *Service Discovery* **encontra** o serviço. API *Gateway* **recebe e encaminha** o cliente externo. O *gateway* costuma **usar** o registro para saber para onde mandar.

# Questões

### FCC 2017 | DPE-RS, Analista, Desenvolvimento de Sistemas, questão 44

Considere que um Analista está escrevendo um código que chama um serviço que possui uma API REST. Para fazer a requisição, o código precisa saber o local da rede (endereço IP e porta) da instância do serviço. Mas as instâncias de serviços têm locais de rede atribuídos dinamicamente e o conjunto de instâncias de serviços também mudam dinamicamente em função de autoescalamento, falhas e *upgrades*. Consequentemente, o código do cliente necessita usar um mecanismo de localização de serviço, do lado do cliente, mais elaborado como o apresentado na figura abaixo.

*(Figura: o cliente consulta o Service Registry e chama diretamente uma das três instâncias, cada uma com IP e porta próprios. As três instâncias se registram no Service Registry.)*

Neste cenário é correto afirmar que o

(A) servidor solicita, através de uma *query*, um registro de serviço que é um banco de dados de instâncias de serviços disponíveis.
(B) servidor é responsável por determinar os locais de rede das instâncias de serviço e usar um *load-balancing algorithm* para selecionar uma das instâncias de serviço para fazer a requisição.
(C) *Netflix Eureka* pode ser utilizado como *Service Entry*, pois provê API REST para gerenciar registros de instâncias de serviço e requisitar instâncias disponíveis.
(D) cliente faz uma requisição de serviço através de uma *query* para o *load balancer*, que aciona o *Service Registry* e direciona cada requisição para uma instância de serviço disponível.
(E) *Asgard*/AWS do *Netflix Eureka* deve ser utilizado para balancear a carga de busca por serviços usando uma *Virtual Private Microservices Cloud* (VPMC).
Gabarito: C
Comentário: o Eureka faz o papel do registro. A e B trocam **cliente** por **servidor**, e a D descreve a descoberta pelo lado do servidor.

### FCC 2023 | TRT 15ª Região, Analista Judiciário, Tecnologia da Informação, questão 31

O Spring Eureka é uma implementação do padrão de registro de serviços que permite que os microsserviços se registrem automaticamente e se descubram uns aos outros. A porta padrão em que o servidor Eureka irá executar na aplicação Spring Boot e o arquivo em que essa porta é configurada são, respectivamente,

(A) 80 e `eureka-server.xml`
(B) 15000 e `application-server.yml`
(C) 8080 e `pom.xml`
(D) 8005 e `eureca-registry.xml`
(E) 8761 e `application.properties`
Gabarito: E
Comentário: 8761 é a porta do Eureka. O `pom.xml` (C) trata de dependências, não de portas.

### FCC 2022 | TRT 19ª Região, Analista Judiciário, Tecnologia da Informação, questão 32

Na classe principal de uma aplicação criada com Spring Boot, para fazer com que a aplicação atue como um cliente Eureka utiliza-se a anotação

(A) `@EurekaClient`
(B) `@EnableEurekaClient`
(C) `@EnableDiscoveryEurekaClient`
(D) `@EurekaDiscoveryClient`
(E) `@IsEurekaClient`
Gabarito: B
Comentário: segue o modelo `@Enable` + recurso. A opção C mistura duas anotações reais e não existe.

### FCC 2022 | TRT 23ª Região, Analista Judiciário, Tecnologia da Informação, questão 36

Considere o código fonte a seguir.

```java
public class Application {
    public static void main(String[] args) {
        new SpringApplicationBuilder(Application.class).web(true).run(args);
    }
}
```

Em condições ideais, para este código ser de um servidor Eureka mínimo, antes da declaração da classe devem ser colocadas as anotações

(A) `@EnableNetflixEureka` e `@EnableDiscoveryClient`
(B) `@EnableEurekaConfiguration` e `@EnableRegistryServer`
(C) `@SpringBootServer` e `@SpringBootEureka`
(D) `@SpringBootApplication` e `@EnableEurekaServer`
(E) `@EurekaDiscoveryClient` e `@EurekaServiceRegistry`
Gabarito: D
Comentário: uma anotação para ser aplicação Spring Boot e outra para ligar o **servidor** Eureka.

### Inédita

Em um *cluster* Kubernetes, um serviço chama outro pelo nome `http://pagamentos`, sem conhecer os *pods*. A plataforma recebe a chamada e a direciona a um *pod* saudável. Trata-se de descoberta

(A) do lado do servidor, pois a infraestrutura escolhe a instância.
(B) do lado do cliente, pois o cliente escolhe a instância.
(C) manual, por arquivo de configuração.
(D) por UDDI.
(E) por *broadcast* do cliente para todos os *pods*.
Gabarito: A
Comentário: quem chama não consulta registro nem escolhe *pod*. Se recebesse a lista e escolhesse, seria *client-side*.

### Inédita

Uma instância do serviço de cartões travou e deixou de enviar o sinal periódico ao registro. O comportamento esperado do *Service Registry* é

(A) reiniciar o banco de dados do serviço.
(B) continuar indicando a instância por tempo indeterminado.
(C) apagar todas as instâncias do serviço.
(D) bloquear os clientes que chamaram a instância.
(E) remover a instância da lista após um tempo sem *heartbeat*.
Gabarito: E
Comentário: sem sinal, o registro considera a instância indisponível e deixa de oferecê-la. As outras instâncias continuam na lista.
