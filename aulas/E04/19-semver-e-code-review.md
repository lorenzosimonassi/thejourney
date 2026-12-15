---
topico: c29f1a13983c6837
menu: SemVer e code review
titulo: Versionamento semântico e revisão de código
---
## O que focar

1. **Qual número muda** em cada situação.
2. **Depreciar × remover** uma função.
3. **Code review:** o que é, o que procurar e os tipos de revisão.

O módulo 1 tem uma aula só de SemVer e outra de GitFlow. Aqui o foco é o uso no **processo** de software.

## 1. SemVer em um minuto

**O que é:** a convenção `MAJOR.MINOR.PATCH`, em que o número conta **o que mudou** para quem usa.

| Mudança | Sobe | `2.4.1` vira |
|---|---|---|
| **Quebra** a compatibilidade | **MAJOR** | `3.0.0` |
| Função nova **compatível** | **MINOR** | `2.5.0` |
| **Correção** compatível | **PATCH** | `2.4.2` |

> [!DECORE]
> Quebrou, acrescentou, corrigiu: **MAJOR, MINOR, PATCH**. O que está à direita **volta a zero**.

> [!PEGADINHA]
> Mudança grande por dentro, sem efeito para quem usa, **não** é MAJOR. O que importa é a **API pública**.

## 2. Situações que confundem

**O que é:** casos em que a resposta não é óbvia.

| Situação | Sobe |
|---|---|
| **Depreciar** uma função (avisar que vai sair) | **MINOR** |
| **Remover** a função depreciada | **MAJOR** |
| Campo **obrigatório** novo na requisição | **MAJOR** |
| Campo **opcional** novo | **MINOR** |
| Refatoração sem mudança para quem usa | Em geral, **PATCH** |
| Correção e função nova na mesma versão | **MINOR** (vale a maior) |

> [!EXEMPLO]
> `calcularTaxa()` será trocada por `calcularTarifa()`. Na `2.5.0`, as duas existem e a antiga é marcada como depreciada. Na `3.0.0`, a antiga sai. Quem usa teve tempo para se adaptar.

> [!PEGADINHA]
> Publicou uma versão com defeito? **Não altere** a versão publicada. Lance outra com a correção.

## 3. Revisão de código

**O que é:** outra pessoa lê a mudança **antes** de ela entrar no código principal.

| Serve para | Não serve para |
|---|---|
| Achar defeitos **cedo** | Avaliar o desempenho da pessoa |
| **Compartilhar** conhecimento | Substituir os testes |
| Manter o padrão da equipe | Discutir estilo que a ferramenta resolve |

O que procurar:
- O código **faz o que o requisito pede**?
- Há falha de **segurança** ou dado sensível exposto?
- Está **legível** e simples?
- Tem **testes**?
- Trata os **erros**?

> [!DECORE]
> Revisão é uma forma de **teste estático**: examina **sem executar**.

## 4. Tipos de revisão

**O que é:** do mais informal ao mais rigoroso.

| Tipo | Formalidade | Marca |
|---|---|---|
| **Revisão informal** | Baixa | Colega dá uma olhada |
| ***Walkthrough*** | Média | O **autor** conduz e explica |
| **Revisão técnica** | Média a alta | Especialistas avaliam a solução |
| **Inspeção** | **Alta** | Papéis definidos, **moderador**, lista de verificação e métricas |

> [!PEGADINHA]
> Na **inspeção**, quem conduz é o **moderador**. No ***walkthrough***, é o **autor**.

## 5. Boas práticas

**O que é:** o que torna a revisão rápida e útil.

- Mudanças **pequenas**, com um objetivo só.
- Descrição clara do **porquê**.
- **Automatizar** formatação e testes antes da revisão humana.
- Comentar o **código**, não a pessoa.
- O autor **não aprova** o próprio código.

> [!EXEMPLO]
> "Você fez errado" ajuda pouco. "Este laço consulta o banco a cada item; que tal buscar tudo de uma vez?" mostra o problema e um caminho.

# Questões

### Inédita

Uma API está na versão `4.2.3`. A equipe marcou uma operação como depreciada, mantendo-a em funcionamento, e acrescentou uma nova operação para substituí-la. Segundo o SemVer, a próxima versão deve ser

(A) `4.2.4`
(B) `4.3.0`
(C) `4.3.3`
(D) `5.0.0`
(E) `5.2.3`
Gabarito: B
Comentário: depreciar e acrescentar são compatíveis: sobe MINOR e o PATCH volta a zero. Só a **remoção** futura levará à `5.0.0`.

### Inédita

Depois de publicada a versão `1.6.0` de uma biblioteca, foi descoberto um defeito no cálculo de juros, cuja correção não altera a interface. De acordo com o SemVer, a equipe deve

(A) corrigir e publicar novamente como `1.6.0`.
(B) corrigir e publicar como `2.0.0`.
(C) corrigir e publicar como `1.7.0`.
(D) corrigir e publicar como `1.6.1`.
(E) remover a versão e voltar para `1.5.0`.
Gabarito: D
Comentário: correção compatível sobe PATCH. Uma versão publicada não pode ter o conteúdo alterado (A).

### Inédita

Em uma revisão formal de código, há papéis definidos, um moderador treinado que conduz a reunião, lista de verificação e registro de métricas dos defeitos. Essa técnica é denominada

(A) *walkthrough*.
(B) programação em par.
(C) inspeção.
(D) revisão informal.
(E) teste de aceitação.
Gabarito: C
Comentário: moderador, papéis e métricas são as marcas da inspeção, a mais formal. No *walkthrough*, quem conduz é o autor.

### Inédita

Sobre a prática de *code review*, é correto afirmar que

(A) é uma técnica estática, pois examina o código sem executá-lo.
(B) dispensa a criação de testes automatizados.
(C) é mais eficaz com grandes volumes de alterações em um único pedido.
(D) deve ser feita pelo próprio autor da mudança.
(E) tem como objetivo principal avaliar a produtividade do programador.
Gabarito: A
Comentário: ler sem executar é análise estática. A revisão **complementa** os testes (B) e funciona melhor com mudanças pequenas (C).

### Inédita

Uma nova versão de uma API passou a exigir um campo **obrigatório** que antes não existia na requisição. Os sistemas que já a utilizavam deixaram de funcionar. Segundo o SemVer, essa mudança deveria ter provocado o incremento

(A) de PATCH, pois só um campo foi alterado.
(B) de MINOR, pois houve acréscimo de informação.
(C) apenas dos metadados de *build*.
(D) de MINOR e PATCH ao mesmo tempo.
(E) de MAJOR, pois a compatibilidade foi quebrada.
Gabarito: E
Comentário: quem já usava parou de funcionar: quebra de compatibilidade. Se o campo fosse **opcional**, seria MINOR.
