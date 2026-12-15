---
topico: ef05d5a3d8b1127a
menu: PHP
titulo: PHP
---
## O que focar

1. **`->` × `::`:** a FCC cobra isso repetidamente.
2. **Funções de array:** `array_push`, `array_pop`, `array_shift`.
3. **Superglobais:** `$_GET`, `$_POST`, `$_SESSION`.

## 1. Sintaxe básica

**O que é:** linguagem interpretada que roda no **servidor** e gera páginas web.

- Toda variável começa com `$`.
- Texto se junta com **ponto**: `"Olá " . $nome`.
- Aspas duplas interpretam variáveis: `"Olá $nome"`. Aspas simples, não.
- `==` compara só o valor; `===` compara valor **e tipo**.

> [!PEGADINHA]
> `"10" == 10` é verdadeiro; `"10" === 10` é falso, porque os tipos são diferentes.

## 2. Arrays

**O que é:** no PHP, uma única estrutura serve de lista e de dicionário.

```php
$lista = ["Pix", "TED"];
$cliente = ["nome" => "Ana", "saldo" => 100];  // associativo
echo $cliente["nome"];
```

| Função | O que faz |
|---|---|
| `array_push` | Insere no **fim** |
| `array_pop` | Remove do **fim** |
| `array_unshift` | Insere no **início** |
| `array_shift` | Remove do **início** |

> [!DECORE]
> Pilha: `array_push` + `array_pop`. Fila: `array_push` + `array_shift`.

## 3. Superglobais

**O que é:** arrays prontos, acessíveis de qualquer parte do código.

| Variável | Contém |
|---|---|
| `$_GET` | Dados que vêm na URL |
| `$_POST` | Dados do corpo do formulário |
| `$_SESSION` | Dados da sessão; exige `session_start()` |
| `$_COOKIE` | Cookies do navegador |
| `$_SERVER` | Informações do servidor e da requisição |

> [!PEGADINHA]
> Nunca confie nesses dados. Valide a entrada, use `htmlspecialchars()` ao exibir e *prepared statements* no banco.

## 4. Orientação a objetos e PHP 8

**O que é:** classes com herança simples, interfaces e *traits*, que reaproveitam código entre classes.

| Símbolo | Uso |
|---|---|
| `->` | Acessa membro do **objeto**: `$cli->setNome("Ana")` |
| `::` | Acessa membro **estático**, constante ou a classe pai: `parent::calcular()` |

Novidades do PHP 8: tipos união (`int|string`), `match`, argumentos nomeados, promoção de propriedades no construtor e o operador `?->`.

> [!DECORE]
> O ponto, em PHP, **junta textos**. Alternativa que chama método com ponto está errada.

# Questões

### FCC 2021 | TJ-SC, Analista de Sistemas, questão 32

Considere o método abaixo, em uma classe PHP chamada `Cliente`.

```php
public function setNome($Nome) {
    $this->Nome = $Nome;
}
```

A partir de outra classe, um objeto na classe `Cliente` foi instanciado por meio da instrução `$cli = new Cliente;`. Para chamar o método acima e passar o nome `'Paulo'` como parâmetro, utiliza-se a instrução

(A) `$cli::setNome('Paulo');`
(B) `$cli->setNome('Paulo');`
(C) `$cli.nome('Paulo');`
(D) `$cli->send.setNome('Paulo');`
(E) `$cli.setNome('Paulo');`
Gabarito: B
Comentário: Método de **objeto** é chamado com `->`. O `::` é para membros estáticos, e o ponto só concatena textos.

### FCC 2025 | TRT 1ª Região, Analista Judiciário, Tecnologia da Informação, questão 35

Considere o seguinte trecho de código PHP que utiliza herança de classe. O código calcula o valor das férias de um trabalhador, incluindo o adicional de 1/3 sobre o salário.

```php
<?php

class FeriasBase {
    public function calcularFerias($salario, $dias) {
        return ($salario / 30) * $dias;
    }
}
class FeriasComBonus extends FeriasBase {
    public function calcularFeriasComBonus($salario, $dias) {
        $feriasBase = __I__;
        return $feriasBase + ($salario * 0.33);
    }
}
```

Para que o trecho de código acima possa ser executado em condições ideais, a lacuna **I** deve ser corretamente preenchida com:

(A) `FeriasBase::calcularFerias($salario, $dias)`
(B) `self::calcularFerias($salario, $dias)`
(C) `parent.calcularFerias($salario, $dias)`
(D) `$this.calcularFerias($salario, $dias)`
(E) `parent::calcularFerias($salario, $dias)`
Gabarito: E
Comentário: A forma própria de chamar o método da classe **pai** é `parent::`. C e D usam ponto, que não acessa membros. Na prática, A e B também funcionariam nesse código, mas a banca queria a palavra-chave da herança: na dúvida, vá na forma clássica.

### FCC 2017 | TRF 5ª Região, Analista Judiciário, Informática/Desenvolvimento, questão 31

Considere o fragmento de código PHP abaixo.

```php
<?php
$processos = array("Processo 1", "Processo 2", "Processo 3", "Processo 4");
__I__($processos, "Processo 5");
__II__($processos);
?>
```

Se o array `$processos` for tratado como pilha, para adicionar um elemento no topo da pilha e depois removê-lo utilizam-se nas lacunas **I** e **II**, respectivamente, os comandos

(A) `$ARRAY_PUSH` e `$ARRAY_SHIFT`.
(B) `array_push` e `array_pop`.
(C) `push` e `remove`.
(D) `array=>push` e `array=>pop`.
(E) `array_push` e `array_shift`.
Gabarito: B
Comentário: Na pilha, o último a entrar é o primeiro a sair: insere e remove no **fim**. `array_shift` remove do início, o que seria uma fila.

### Inédita

Em PHP 8, a expressão que resulta em `true` é

(A) `"5" === 5`
(B) `5 === 5.0`
(C) `"5" == 5`
(D) `null === false`
(E) `"a" == "b"`
Gabarito: C
Comentário: `==` converte os tipos antes de comparar. `===` exige o mesmo tipo: texto × inteiro (A), inteiro × float (B) e nulo × booleano (D) são tipos diferentes.

### Inédita

Um formulário HTML com `method="post"` envia o campo `agencia` para um script PHP. Para obter o valor enviado, o script deve usar

(A) `$_GET["agencia"]`
(B) `$_SESSION["agencia"]`
(C) `$POST->agencia`
(D) `$_POST["agencia"]`
(E) `request.getParameter("agencia")`
Gabarito: D
Comentário: O método do formulário define a superglobal: `post` → `$_POST`. A letra E é Java (servlet).
