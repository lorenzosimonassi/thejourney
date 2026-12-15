---
topico: 0d10fe8908c6e920
menu: Testes: visão geral
titulo: Testes de software: visão geral
---
## O que focar

1. **Três perguntas diferentes:** em que nível, o que se testa e com que visão do código.
2. **Erro, defeito e falha.**
3. **Reteste × regressão** e os ambientes de teste.

Esta aula é o mapa. As quatro seguintes detalham cada grupo.

## 1. O mapa dos testes

**O que é:** um mesmo teste pode ser classificado de três formas ao mesmo tempo.

| Pergunta | Classificação | Opções |
|---|---|---|
| Em que **nível**? | Nível | Unitário, integração, sistema, aceitação |
| **O que** é verificado? | Tipo | Funcional, não funcional |
| **Vê o código**? | Técnica | Caixa-preta, caixa-branca |

> [!EXEMPLO]
> Testar o método `calcularJuros()` conhecendo os seus `if`: nível **unitário**, tipo **funcional**, técnica **caixa-branca**.

> [!PEGADINHA]
> "Teste de caixa-preta" não é um nível, e "teste de sistema" não é uma técnica. Misturar as classificações é armadilha comum.

## 2. Erro, defeito e falha

**O que é:** três palavras parecidas que formam uma sequência.

| Termo | O que é | Onde está |
|---|---|---|
| **Erro** (engano) | Ação **humana** | Na pessoa |
| **Defeito** (*bug*) | Imperfeição **no produto** | No código ou documento |
| **Falha** | Comportamento errado **visto na execução** | No sistema funcionando |

> [!DECORE]
> A pessoa comete um **erro** → que gera um **defeito** → que pode causar uma **falha**.

> [!PEGADINHA]
> Nem todo defeito causa falha: se aquele trecho nunca for executado, ninguém percebe.

## 3. Princípios do teste

**O que é:** as ideias gerais aceitas sobre testar (ISTQB).

1. Teste mostra a **presença** de defeitos, **não a ausência**.
2. Teste **exaustivo** (tudo) é impossível.
3. Testar **cedo** economiza tempo e dinheiro.
4. Defeitos se **agrupam** em poucos módulos.
5. Repetir sempre os mesmos testes perde a eficácia.
6. O teste **depende do contexto**.
7. **Ausência de erros é ilusão:** sistema sem defeito, mas que não serve ao usuário, fracassou.

> [!PEGADINHA]
> "Os testes **garantem** que o software não tem defeitos" está sempre errado.

## 4. Reteste, regressão e testes estáticos

**O que é:** termos que a banca troca com frequência.

| Termo | Significa |
|---|---|
| **Reteste** (confirmação) | Repetir o teste que **falhou**, após a correção |
| **Regressão** | Verificar se a mudança **não quebrou** o resto |
| **Fumaça** (*smoke*) | Verificação rápida do essencial |
| **Teste estático** | Examina **sem executar**: revisão, análise de código |
| **Teste dinâmico** | **Executa** o software |

> [!DECORE]
> Re**teste** olha **o defeito** corrigido. Re**gressão** olha **o resto**.

## 5. Ambientes

**O que é:** lugares separados para cada etapa, para que um teste não afete clientes reais.

| Ambiente | Quem usa |
|---|---|
| **Desenvolvimento** | Programadores |
| **Teste / homologação** | Testadores e usuários, o mais **parecido com produção** possível |
| **Produção** | Clientes |

> [!ATENCAO]
> Dados reais de clientes não devem ir para o ambiente de teste sem proteção. Use dados fictícios ou **anonimizados**, por causa da LGPD.

# Questões

### FCC 2019 | TJ-MA, Analista Judiciário, Analista de Sistemas – Desenvolvimento, questão 47

A norma ABNT NBR ISO/IEC 27002:2013 tem uma seção que trata da segurança de operações, cujo objetivo é garantir a operação segura e correta dos recursos de processamento da informação. Nesta seção, no que tange ao desenvolvimento, teste e produção de *software*, recomenda-se que

(A) *softwares* em desenvolvimento e *softwares* em produção sejam sempre executados no mesmo sistema, processador, domínio ou diretório.
(B) ambientes de desenvolvimento, teste e produção sejam separados para reduzir os riscos de acessos ou modificações não autorizadas no ambiente de produção.
(C) compiladores, editores e outras ferramentas de desenvolvimento sejam completamente acessíveis aos sistemas operacionais.
(D) usuários tenham um único perfil para sistemas de testes e em produção, para garantir que todos os aspectos desejados sejam testados.
(E) dados sensíveis sejam copiados e utilizados nos ambientes de teste, independente dos controles, para obter maior precisão nos resultados dos testes.
Gabarito conferido: B
Comentário: separar os ambientes protege a produção. As outras invertem a recomendação, como copiar dados sensíveis sem controle (E).

### Inédita

Um programador interpretou mal uma regra e escreveu `>` em vez de `>=`. Em produção, um cliente com saldo exatamente igual ao valor do saque teve a operação recusada. O engano do programador, a instrução incorreta e a recusa indevida são, respectivamente,

(A) erro, defeito e falha.
(B) falha, erro e defeito.
(C) defeito, falha e erro.
(D) erro, falha e defeito.
(E) defeito, erro e falha.
Gabarito: A
Comentário: a pessoa erra, o código fica com defeito e a execução apresenta a falha.

### Inédita

Após corrigir um defeito no cálculo do IOF, a equipe executou novamente os testes das demais funções do sistema, que não foram alteradas, para confirmar que continuam funcionando. Esse teste é denominado

(A) teste de confirmação.
(B) teste alfa.
(C) teste de estresse.
(D) teste de regressão.
(E) teste estático.
Gabarito: D
Comentário: verificar o que **não** mudou é regressão. Repetir o teste do próprio IOF seria confirmação, ou reteste (A).

### Inédita

Sobre os princípios do teste de software, é correto afirmar que

(A) um conjunto de testes sem falhas prova que o software não tem defeitos.
(B) é recomendável testar todas as combinações possíveis de entradas.
(C) começar a testar cedo reduz o custo das correções.
(D) os defeitos se distribuem igualmente entre os módulos.
(E) o teste só deve ser feito depois que todo o sistema estiver pronto.
Gabarito: C
Comentário: quanto mais cedo se acha o defeito, mais barata a correção. Testes mostram presença, não ausência (A), e teste exaustivo é impossível (B).

### Inédita

Durante uma revisão por pares, dois analistas leram a especificação e o código de um módulo, sem executá-lo, e encontraram três defeitos. Essa atividade é um exemplo de

(A) teste dinâmico de caixa-preta.
(B) teste de aceitação.
(C) teste de carga.
(D) teste de fumaça.
(E) teste estático.
Gabarito: E
Comentário: examinar sem executar é teste estático. Revisões e ferramentas de análise de código entram nesse grupo.
