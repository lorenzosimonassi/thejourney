---
topico: 414a170a0e5e485f
menu: Versionamento (SemVer)
titulo: Versionamento semântico
---
## O que focar

1. **Qual número muda** em cada situação.
2. **Zerar os números à direita.**
3. **Versão 0.x e pré-lançamento.**

## 1. MAJOR.MINOR.PATCH

**O que é:** uma convenção em que o número da versão **conta o que mudou**. Em `2.4.1`, o 2 é MAJOR, o 4 é MINOR e o 1 é PATCH.

| Parte | Aumenta quando | Quem usa precisa mudar algo? |
|---|---|---|
| **MAJOR** | A mudança **quebra** a compatibilidade | Sim |
| **MINOR** | Funcionalidade nova, **compatível** | Não |
| **PATCH** | **Correção** compatível | Não |

Ao aumentar uma parte, as da **direita voltam a zero**.

| De | Mudança | Para |
|---|---|---|
| `1.4.2` | Correção | `1.4.3` |
| `1.4.2` | Função nova compatível | `1.5.0` |
| `1.4.2` | Método público removido | `2.0.0` |

> [!DECORE]
> Quebrou → MAJOR. Acrescentou → MINOR. Corrigiu → PATCH.

> [!PEGADINHA]
> O tamanho da mudança não importa. Renomear **um** campo da API já quebra quem usa: é MAJOR.

## 2. Casos especiais

**O que é:** detalhes da especificação que viram alternativa.

- **`0.y.z`:** desenvolvimento inicial. Tudo pode mudar a qualquer momento.
- **`1.0.0`:** define a API pública.
- **Pré-lançamento:** `1.0.0-alpha`, `1.0.0-beta.2`, `1.0.0-rc.1`. Vem **antes** da versão final.
- **Metadados:** `1.0.0+20270221`. Não contam na ordem.
- **Versão publicada não se altera:** qualquer mudança exige um número novo.

> [!PEGADINHA]
> A comparação é **numérica**: `1.10.0` é maior que `1.9.0`.

> [!EXEMPLO]
> Ordem: `1.0.0-alpha` < `1.0.0-beta` < `1.0.0-rc.1` < `1.0.0`.

## 3. Faixas de versão

**O que é:** como as ferramentas usam o SemVer. No npm:

| Escrita | Aceita |
|---|---|
| `^1.4.2` | MINOR e PATCH: até antes de `2.0.0` |
| `~1.4.2` | Só PATCH: até antes de `1.5.0` |
| `1.4.2` | Exatamente essa |

> [!DECORE]
> `^` é mais **aberto** que `~`. Nenhum dos dois aceita um MAJOR novo.

# Questões

### Inédita

Uma biblioteca está na versão `3.7.4`. A equipe removeu um método público que era usado por outros sistemas. Segundo o versionamento semântico, a próxima versão deve ser

(A) `3.7.5`
(B) `3.8.0`
(C) `4.0.0`
(D) `4.7.4`
(E) `3.8.4`
Gabarito: C
Comentário: Remover algo público quebra a compatibilidade: MAJOR sobe e o restante **zera**. A letra D esquece de zerar.

### Inédita

Considere as alterações abaixo, feitas em sequência em uma API na versão `1.2.0`:

I. correção de um cálculo, sem mudar a interface;
II. inclusão de um novo *endpoint*, sem afetar os existentes.

Após as duas publicações, as versões serão, respectivamente,

(A) `1.2.1` e `1.3.0`.
(B) `1.2.1` e `1.3.1`.
(C) `1.3.0` e `2.0.0`.
(D) `1.2.1` e `1.2.2`.
(E) `1.3.0` e `1.3.1`.
Gabarito: A
Comentário: A correção leva a `1.2.1`. A funcionalidade nova aumenta MINOR e **zera** o PATCH: `1.3.0`.

### Inédita

De acordo com o SemVer, a ordem **crescente** de precedência está correta em

(A) `1.0.0`, `1.0.0-alpha`, `1.0.0-beta`.
(B) `1.0.0-rc.1`, `1.0.0-beta`, `1.0.0`.
(C) `1.10.0`, `1.9.0`, `2.0.0`.
(D) `2.0.0`, `1.9.9`, `1.0.0`.
(E) `1.0.0-alpha`, `1.0.0`, `1.10.0`.
Gabarito: E
Comentário: O pré-lançamento vem antes da versão final, e `1.10.0` é maior que `1.0.0`. Na letra C, `1.10.0` é **maior** que `1.9.0`, porque 10 > 9.

### Inédita

Em um projeto, a dependência foi declarada como `~2.3.1`. Essa declaração permite a atualização automática para

(A) `3.0.0`
(B) `2.3.9`
(C) `2.4.0`
(D) `2.2.0`
(E) `2.10.0`
Gabarito: B
Comentário: O til aceita só novos **PATCH**: de `2.3.1` até antes de `2.4.0`. Com `^2.3.1`, as letras C e E também seriam aceitas.
