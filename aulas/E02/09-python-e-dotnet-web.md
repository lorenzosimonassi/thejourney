---
topico: dfb614c4ae07aa15
menu: Python e .NET na web
titulo: Back-end web com Python e .NET
---
## O que focar

1. **WSGI × ASGI:** síncrono × assíncrono.
2. **Django × Flask × FastAPI.**
3. **ASP.NET Core:** atributos do controller, middleware e tempo de vida dos serviços.

## 1. WSGI e ASGI

**O que é:** padrões de conversa entre o **servidor** web e a **aplicação** Python. Com eles, qualquer servidor compatível roda qualquer framework compatível.

| | WSGI | ASGI |
|---|---|---|
| Modelo | **Síncrono** | **Assíncrono** (`async`/`await`) |
| WebSocket | Não | Sim |
| Servidores | Gunicorn, uWSGI | Uvicorn, Daphne, Hypercorn |
| Frameworks | Flask, Django | FastAPI, Django |

> [!DECORE]
> O **A** de ASGI é de *Asynchronous*.

> [!PEGADINHA]
> O Django funciona com os **dois**: nasceu em WSGI e ganhou suporte a ASGI na versão 3.

## 2. Frameworks Python

**O que é:** três opções com filosofias diferentes.

| Framework | Estilo | Destaque |
|---|---|---|
| **Django** | Completo | ORM, painel de administração e login prontos; padrão **MTV** |
| **Flask** | Microframework | O mínimo; o resto vem de extensões |
| **FastAPI** | Focado em APIs | Valida pelos tipos e gera a documentação **OpenAPI** |

```python
from fastapi import FastAPI
app = FastAPI()

@app.get("/contas/{id}")
async def buscar(id: int):
    return {"id": id}
```

> [!PEGADINHA]
> No **MTV** do Django, a *View* faz o papel do *controller*, e o *Template* faz o da tela.

## 3. ASP.NET Core Web API

**O que é:** o framework da Microsoft para APIs em C#. É **multiplataforma** e usa o servidor **Kestrel**.

```csharp
[ApiController]
[Route("api/[controller]")]
public class ContasController : ControllerBase {
    [HttpGet("{id}")]
    public ActionResult<Conta> Buscar(int id) {
        var conta = _repo.Buscar(id);
        return conta is null ? NotFound() : Ok(conta);
    }
}
```

| Atributo | De onde vem o dado |
|---|---|
| `[FromRoute]` | Do caminho |
| `[FromQuery]` | Depois do `?` |
| `[FromBody]` | Do corpo |

> [!EXEMPLO]
> `[controller]` é trocado pelo nome da classe sem o sufixo: `ContasController` responde em `api/contas`.

## 4. Middleware e injeção de dependência

**O que é:** o *middleware* é uma fila de etapas por onde passa cada requisição. A **ordem importa**: autenticar vem antes de autorizar.

| Registro | Uma instância por |
|---|---|
| `AddSingleton` | **Aplicação** inteira |
| `AddScoped` | **Requisição** |
| `AddTransient` | **Cada vez** que for pedida |

> [!DECORE]
> `UseAuthentication()` (quem é) vem antes de `UseAuthorization()` (o que pode).

> [!PEGADINHA]
> O `DbContext` do Entity Framework é registrado, por padrão, como **Scoped**.

# Questões

### Inédita

Em aplicações web Python, a diferença entre WSGI e ASGI é que

(A) o WSGI é usado só em produção e o ASGI, só em desenvolvimento.
(B) o WSGI aceita WebSocket e o ASGI aceita apenas HTTP.
(C) o ASGI oferece suporte a aplicações assíncronas e a WebSocket, enquanto o WSGI é síncrono.
(D) o ASGI é um framework e o WSGI, um banco de dados.
(E) ambos são servidores web desenvolvidos pela Microsoft.
Gabarito: C
Comentário: Os dois são **especificações** de interface, e não servidores. Uvicorn e Gunicorn é que são os servidores.

### Inédita

No ASP.NET Core, deseja-se que um serviço tenha uma única instância durante cada requisição HTTP, e que requisições diferentes recebam instâncias diferentes. O registro correto é

(A) `AddScoped`
(B) `AddSingleton`
(C) `AddTransient`
(D) `AddStatic`
(E) `AddRequest`
Gabarito: A
Comentário: *Scoped* acompanha o **escopo da requisição**. *Transient* criaria uma instância a cada uso, até dentro da mesma requisição.

### Inédita

Considere a classe abaixo, em ASP.NET Core.

```csharp
[ApiController]
[Route("api/[controller]")]
public class ClientesController : ControllerBase {
    [HttpGet("{id}")]
    public IActionResult Obter(int id) => Ok(id);
}
```

A requisição atendida pelo método `Obter` é

(A) `POST /api/clientes/7`
(B) `GET /api/ClientesController/7`
(C) `GET /clientes?id=7`
(D) `GET /api/controller/7`
(E) `GET /api/clientes/7`
Gabarito: E
Comentário: `[controller]` vira `clientes` (sem o sufixo), e `{id}` fica no **caminho**. O verbo vem de `HttpGet`.

### Inédita

Uma equipe Python precisa de um framework que já ofereça ORM, autenticação e painel administrativo integrados. A escolha mais adequada é

(A) Flask.
(B) Django.
(C) Uvicorn.
(D) NumPy.
(E) Kestrel.
Gabarito: B
Comentário: O Django vem "com pilhas incluídas". O Flask exige extensões para isso. Uvicorn e Kestrel são servidores.
