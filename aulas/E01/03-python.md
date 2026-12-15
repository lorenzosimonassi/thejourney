---
topico: 7618f0ad562267b1
menu: Python
titulo: Python
---
## O que focar

1. **Listas, tuplas, conjuntos e dicionários:** quem é mutável e quem aceita repetição.
2. **Saída de código curto**, com fatiamento e *comprehension*.
3. **Exceções:** em Python é `except`, não `catch`.

## 1. A linguagem

**O que é:** uma linguagem interpretada, de tipagem **dinâmica** (o tipo é do valor, não da variável) e **forte** (não mistura tipos sozinha).

- O bloco é definido pela **indentação**, sem chaves.
- `"2" + 3` gera `TypeError`: a tipagem é forte.
- `/` é divisão real: `7 / 2` dá `3.5`. `//` é divisão inteira: `7 // 2` dá `3`. `**` é potência.

> [!PEGADINHA]
> Tipagem dinâmica **não** é tipagem fraca. Python é dinâmico **e** forte.

## 2. Estruturas de dados

**O que é:** quatro coleções prontas. Quase toda questão conceitual sai desta tabela.

| Tipo | Exemplo | Muda? | Repete? | Acesso |
|---|---|---|---|---|
| `list` | `[1, 2, 2]` | Sim | Sim | Por índice |
| `tuple` | `(1, 2, 2)` | **Não** | Sim | Por índice |
| `set` | `{1, 2}` | Sim | **Não** | Sem índice |
| `dict` | `{"a": 1}` | Sim | Chave não | Por chave |

> [!PEGADINHA]
> `{}` cria um **dicionário** vazio. Conjunto vazio é `set()`.

## 3. Fatiamento e comprehension

**O que é:** jeitos curtos de pegar partes de uma lista ou montar uma nova.

```python
L = [10, 20, 30, 40]
L[1:3]    # [20, 30]  o fim NÃO entra
L[-1]     # 40        último elemento
L[::-1]   # [40, 30, 20, 10]
[x * 2 for x in L if x > 20]   # [60, 80]
```

> [!DECORE]
> `[inicio:fim:passo]`: o início entra, o fim **fica de fora**.

## 4. Funções, classes e erros

**O que é:** a base para ler um programa maior.

```python
class Conta:
    def __init__(self, saldo):   # construtor
        self.saldo = saldo

try:
    x = 10 / 0
except ZeroDivisionError:
    print("divisão por zero")
else:
    print("sem erro")
finally:
    print("sempre roda")
```

- `self` é o próprio objeto, equivalente ao `this`.
- Python aceita **herança múltipla**: `class C(A, B):`.

> [!PEGADINHA]
> Passar uma lista para uma função permite alterar a lista **original**, porque ela é mutável.

# Questões

### FGV 2018 | Banestes, Analista em TI, Desenvolvimento de Sistemas, questão 53

Considere o código Python 2.7 a seguir.

```python
def ABC(L, n):
    while True:
        if len(L) >= n:
            return L
        else:
            L.append(len(L) ** 2)
print ABC([20],10)
```

O resultado da execução desse código é:

(A) `[1, 4, 9, 16, 25, 36, 49, 64]`
(B) `[1, 4, 9, 16, 25, 36, 49, 64, 81]`
(C) `[20, 1, 4, 9, 16, 25, 36, 49, 64]`
(D) `[20, 1, 4, 9, 16, 25, 36, 49, 64, 81]`
(E) `[20, 4, 9, 16, 25, 36, 49, 64, 81]`
Gabarito conferido: D
Comentário: A lista já começa com `[20]`, de tamanho 1. Cada volta acrescenta o tamanho atual ao quadrado: 1, 4, 9… até ter **10** elementos. São o 20 mais nove quadrados, de 1 a 81.

### Inédita

Considere o código Python 3 abaixo.

```python
v = [5, 8, 12, 3, 9]
r = [x for x in v[1:4] if x % 2 == 0]
print(r)
```

A saída será

(A) `[8, 12]`
(B) `[8, 12, 3]`
(C) `[5, 3, 9]`
(D) `[12]`
(E) `[8, 12, 9]`
Gabarito: A
Comentário: `v[1:4]` pega os índices 1, 2 e 3: `[8, 12, 3]`. O filtro mantém só os pares: `[8, 12]`.

### Inédita

Sobre as estruturas de dados nativas do Python, é correto afirmar que

(A) a `tuple` pode ter seus elementos alterados após a criação.
(B) o `set` mantém elementos duplicados na ordem de inserção.
(C) o `dict` associa chaves únicas a valores.
(D) a `list` é imutável e, por isso, pode ser usada como chave de dicionário.
(E) a expressão `{}` cria um conjunto vazio.
Gabarito: C
Comentário: No `dict`, a chave é única. A tupla é imutável (A), o conjunto não repete (B), a lista é mutável e por isso não serve de chave (D), e `{}` é um dicionário vazio (E).

### Inédita

Em Python, a execução da expressão `"Saldo: " + 100` resulta em

(A) `Saldo: 100`, por conversão implícita.
(B) `Saldo: `, pois o número é ignorado.
(C) erro de sintaxe, detectado antes da execução.
(D) `TypeError`, pois a linguagem tem tipagem forte.
(E) `NaN`, pois um dos operandos não é numérico.
Gabarito: D
Comentário: Python não converte `int` em `str` sozinho. O certo seria `"Saldo: " + str(100)` ou uma *f-string*. A sintaxe está correta; o erro só surge na **execução**.
