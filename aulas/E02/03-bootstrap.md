---
topico: 3f5d3fa5cf295453
menu: Bootstrap 5
titulo: Bootstrap 5
---
## O que focar

1. **Grid de 12 colunas:** converter porcentagem em `col-*`.
2. **Breakpoints:** a partir de quantos pixels cada um vale.
3. **O que mudou no 5:** saiu o jQuery e entrou o `xxl`.

## 1. Sistema de grid

**O que é:** cada linha tem **12 colunas**. Você diz quantas cada bloco ocupa. Por baixo, é Flexbox.

A hierarquia é sempre **container → row → col**.

```html
<div class="container">
  <div class="row">
    <div class="col-12 col-md-4">Menu</div>
    <div class="col-12 col-md-8">Conteúdo</div>
  </div>
</div>
```

| Largura desejada | Colunas |
|---|---|
| 25% | 3 |
| 33% | 4 |
| 50% | 6 |
| 75% | 9 |
| 100% | 12 |

> [!DECORE]
> Porcentagem × 12 ÷ 100. Para 75%: 9 colunas.

> [!PEGADINHA]
> Se a soma passar de 12, o bloco excedente **desce para a linha de baixo**. Não dá erro.

## 2. Breakpoints

**O que é:** as larguras em que o layout muda. O Bootstrap é ***mobile-first***: cada classe vale daquele tamanho **para cima**.

| Prefixo | A partir de |
|---|---|
| *(nenhum)* | 0 |
| `sm` | 576px |
| `md` | 768px |
| `lg` | 992px |
| `xl` | 1200px |
| `xxl` | 1400px |

> [!EXEMPLO]
> `col-md-6` ocupa 100% no celular e 50% a partir de 768px, inclusive nas telas maiores.

## 3. Containers

**O que é:** a caixa que envolve o conteúdo e define a largura máxima.

| Classe | Largura |
|---|---|
| `container` | Fixa, muda a cada breakpoint |
| `container-fluid` | Sempre **100%** |
| `container-md` | 100% até `md`, depois fixa |

> [!DECORE]
> *Fluid* = fluido = ocupa tudo.

## 4. Classes utilitárias

**O que é:** classes prontas para um único ajuste, sem escrever CSS.

| Classe | Faz |
|---|---|
| `mt-3`, `p-2` | Margem no topo, espaçamento interno (escala de 0 a 5) |
| `ms-*`, `me-*` | Margem no **início** e no **fim** (*start*, *end*) |
| `d-flex`, `d-none` | Define o `display` |
| `d-none d-md-block` | Esconde no celular e mostra a partir de `md` |
| `text-center`, `fw-bold` | Texto |
| `bg-success`, `text-danger` | Cores |

> [!PEGADINHA]
> No Bootstrap 4, era `ml-*` e `mr-*`. No 5, virou `ms-*` e `me-*`.

## 5. O que mudou no Bootstrap 5

**O que é:** a lista que mais rende questão sobre versões.

- **Não depende mais de jQuery**: usa JavaScript puro.
- Novo breakpoint **`xxl`**.
- Fim do suporte ao Internet Explorer.
- Atributos `data-*` viraram `data-bs-*`: `data-bs-toggle="modal"`.
- Uso de variáveis CSS e *gutters* com `g-*`.

> [!PEGADINHA]
> O Bootstrap 5 ainda usa **Popper** em menus suspensos e dicas. O que saiu foi o jQuery.

# Questões

### FCC 2021 | TJ-SC, Analista de Sistemas, questão 30

Considere o trecho de uma página web abaixo, que utiliza Bootstrap.

```html
<div class="container-fluid">
   <div class="row">
     <div class="__I__ bg-success">
       TRIBUNAL DE JUSTIÇA DO ESTADO DE SANTA CATARINA
     </div>
     <div class="__II__ bg-warning">
       PODER JUDICIÁRIO DO ESTADO DE SANTA CATARINA
     </div>
   </div>
</div>
```

Para que, em dispositivos pequenos (largura de tela de 576 pixels a 767 pixels), a divisão da esquerda use 25% da largura da linha e a divisão da direita use 75%, as lacunas **I** e **II** devem ser preenchidas, correta e respectivamente, com os nomes de classe

(A) `col-sm-3` e `col-sm-9`
(B) `col-sm-25` e `col-sm-75`
(C) `col-small-25%` e `col-small-75%`
(D) `col-small-3` e `col-small-9`
(E) `column-small-25` e `column-small-75`
Gabarito: A
Comentário: A partir de 576px é `sm`. Em 12 colunas, 25% são **3** e 75% são **9**. O número da classe conta colunas, e não porcentagem.

### FCC 2019 | TJ-MA, Analista Judiciário, Analista de Sistemas – Desenvolvimento, questão 56

O Bootstrap 4 usa *flexbox* em vez de *float* para manipular o *layout* da página web. Sendo assim, para criar um contêiner *flexbox* e transformar contêineres filhos diretos em itens flexíveis (*flex*), usa-se nesse contêiner a classe:

(A) `flex-grow`
(B) `bg-flex`
(C) `d-flex`
(D) `flex-fill`
(E) `flex-stretch`
Gabarito conferido: C
Comentário: O `d-` vem de *display*: `d-flex`, `d-none`, `d-block`. Continua igual no Bootstrap 5. `flex-fill` vai nos **filhos**.

### Inédita

Uma página em Bootstrap 5 usa `<div class="col-12 col-sm-6 col-lg-3">` em quatro blocos da mesma linha. Em uma tela de 800 pixels de largura, aparecem por linha

(A) um bloco.
(B) quatro blocos.
(C) três blocos.
(D) dois blocos.
(E) doze blocos.
Gabarito: D
Comentário: Com 800px, vale `sm` (a partir de 576px), e `lg` só começa em 992px. `col-sm-6` é metade da linha: **dois** por linha.

### Inédita

Em relação à versão 4, o Bootstrap 5

(A) passou a exigir jQuery 3 para os componentes.
(B) removeu a dependência do jQuery e incluiu o breakpoint `xxl`.
(C) trocou o grid de 12 colunas por um de 16.
(D) abandonou o Flexbox e adotou `float`.
(E) voltou a dar suporte ao Internet Explorer 11.
Gabarito: B
Comentário: São as duas mudanças mais citadas. O grid continua com 12 colunas e baseado em Flexbox.
