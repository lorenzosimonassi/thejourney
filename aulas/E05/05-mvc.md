---
topico: ad9f8560f3a8b796
menu: MVC e variações
titulo: MVC e suas variações
---
## O que focar

1. **O papel de cada letra**, principalmente o do *Controller*.
2. **Tecnologias Java** em cada parte: Servlet, JSP e JavaBean.
3. **MVP e MVVM:** o que muda.

## 1. As três partes

**O que é:** um padrão que separa **dados e regras**, **tela** e **controle**.

| Parte | Faz | Não faz |
|---|---|---|
| ***Model*** | Dados, **regras de negócio** e acesso aos dados | Montar tela |
| ***View*** | **Mostra** os dados | Acessar o banco |
| ***Controller*** | **Recebe** a ação, chama o *Model* e **escolhe** a *View* | Guardar regra de negócio |

> [!DECORE]
> ***Model* sabe, *View* mostra, *Controller* manda.**

> [!EXEMPLO]
> O cliente clica em "Transferir". O *Controller* recebe o pedido, o *Model* confere o saldo e grava, e a *View* mostra o comprovante.

## 2. O caminho de uma requisição

**O que é:** a ordem em que as partes agem em uma aplicação web.

```text
1. Navegador  -> Controller   pedido HTTP
2. Controller -> Model        executa a regra
3. Model      -> Controller   devolve o resultado
4. Controller -> View         escolhe a página
5. View       -> Navegador    HTML pronto
```

> [!PEGADINHA]
> No MVC **original**, a *View* observa o *Model* e se atualiza quando ele muda (padrão **Observer**). Na **web**, quem entrega os dados à *View* é o *Controller*.

## 3. MVC não é três camadas

**O que é:** a confusão mais comum do assunto.

| | **MVC** | **3 camadas** |
|---|---|---|
| Organiza | A **interface** e sua interação | O **sistema** inteiro |
| Comunicação | Triangular | **Linear**: só com a vizinha |

> [!PEGADINHA]
> Os dois convivem: o MVC costuma ficar na camada de **apresentação**, e o *Model* faz a ponte com o negócio.

## 4. MVC em Java e Spring

**O que é:** quem faz cada papel nas tecnologias cobradas.

| Papel | Java clássico (*Model 2*) | Spring MVC |
|---|---|---|
| *Model* | **JavaBeans**, DAO, EJB | Serviços, entidades, `Model` |
| *View* | **JSP** | Thymeleaf, JSP |
| *Controller* | **Servlet** | `@Controller` |

No Spring, o **`DispatcherServlet`** recebe todos os pedidos (*Front Controller*) e os encaminha.

```java
@Controller
public class ContaController {

    @GetMapping("/contas/{id}")
    public String ver(@PathVariable Long id, Model model) {
        model.addAttribute("conta", servico.buscar(id));
        return "conta";   // nome da View
    }
}
```

| Anotação | Uso |
|---|---|
| **`@RequestMapping`** | Liga uma **URL** a um método ou classe |
| `@GetMapping`, `@PostMapping` | Atalhos por verbo HTTP |
| **`@RestController`** | `@Controller` + `@ResponseBody`: devolve **dados**, não tela |

> [!DECORE]
> *Model 1*: a JSP faz tudo. *Model 2*: Servlet controla e JSP só mostra. O *Model 2* é o **MVC na web**.

## 5. Variações: MVP e MVVM

**O que é:** formas que mudam **quem liga** a tela aos dados.

| Padrão | Intermediário | Marca | Onde aparece |
|---|---|---|---|
| **MVC** | *Controller* | Recebe a ação do usuário | Spring MVC, ASP.NET MVC |
| **MVP** | *Presenter* | *View* **passiva**; conversa por **interface** | Android antigo |
| **MVVM** | *ViewModel* | ***Data binding***: tela e dados se atualizam sozinhos | WPF, Vue, Android atual |

> [!DECORE]
> Viu "***binding***"? É **MVVM**. Viu "*View* passiva"? É **MVP**.

# Questões

### FCC 2014 | TJ-AP, Analista Judiciário, TI, Desenvolvimento de Sistemas, questão 43

Um programador está desenvolvendo uma aplicação Java para web utilizando o padrão MVC *model 2*. Nesta aplicação, ele criou *Filters*, *Servlets*, *JavaBeans* e *JSP pages*. Dos componentes criados, devem fazer parte do *Model* do MVC APENAS

(A) *Servlets* e *Filters*.
(B) *JavaBeans*.
(C) *JSP pages* e *JavaBeans*.
(D) *Filters*.
(E) *JSP pages*.
Gabarito conferido: B
Comentário: JavaBeans guardam os dados: *Model*. Servlets e Filters ficam no controle, e as JSPs são a *View*.

### FCC 2022 | TRT 4ª Região, Analista Judiciário, Tecnologia da Informação, questão 50

No padrão MVC, a camada onde são representadas as classes que acessam e manipulam dados na base de dados por meio de instruções SQL é a camada

(A) *Model*.
(B) *Controller*.
(C) *Middle*.
(D) *View*.
(E) *Conception*.
Gabarito conferido: A
Comentário: para a banca, acesso a dados pertence ao *Model*. *Middle* e *Conception* não existem no padrão.

### FCC 2017 | DPE-RS, Analista, Desenvolvimento de Sistemas, questão 55

No Spring MVC, as requisições HTTP são tratadas por uma classe controladora, que deve possuir a anotação `@Controller` para indicar que os métodos são ações (*actions*). Estes métodos podem ter quaisquer nomes, desde que estejam com uma anotação que recebe um atributo para indicar qual será a URL utilizada para invocar o método. Esta anotação é a

(A) `@RequestMapping`.
(B) `@SendRedirect`.
(C) `@RequestDispatcher`.
(D) `@TargetRequest`.
(E) `@SpringMapping`.
Gabarito: A
Comentário: `@RequestMapping` mapeia a URL. Hoje são comuns os atalhos `@GetMapping` e `@PostMapping`. As outras anotações não existem no Spring.

### Inédita

Em uma aplicação, o código da tela é ligado a um objeto intermediário por *data binding*: quando o valor do saldo muda nesse objeto, a tela se atualiza sem código adicional. O padrão utilizado é o

(A) MVC *model 1*.
(B) MVP.
(C) *Front Controller*.
(D) MVVM.
(E) DAO.
Gabarito: D
Comentário: *binding* entre a tela e o *ViewModel* é a marca do MVVM. No MVP, o *Presenter* atualiza a *View* chamando uma interface.

### Inédita

Em uma revisão de código, verificou-se que o *Controller* de uma aplicação MVC calcula juros, valida o limite de crédito e executa comandos SQL. A correção adequada é

(A) mover o cálculo e o SQL para a *View*.
(B) manter como está, pois o *Controller* concentra as regras de negócio.
(C) eliminar o *Model*, já que ele está vazio.
(D) colocar o SQL no navegador.
(E) mover as regras e o acesso aos dados para o *Model*, deixando o *Controller* apenas coordenar.
Gabarito: E
Comentário: o problema é conhecido como *fat controller*. O *Controller* só recebe, delega e escolhe a resposta.

### Inédita

A respeito da relação entre MVC e arquitetura em três camadas, é correto afirmar que

(A) são nomes diferentes para o mesmo conceito.
(B) o *Controller* corresponde à camada de persistência.
(C) podem ser usados juntos, com o MVC organizando principalmente a camada de apresentação.
(D) o MVC exige três servidores físicos.
(E) nas três camadas, a apresentação acessa diretamente o banco de dados.
Gabarito: C
Comentário: o MVC organiza a interação com o usuário, e as três camadas organizam o sistema todo. Nenhum dos dois exige máquinas separadas.
