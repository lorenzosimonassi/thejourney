---
topico: eb2d91780c30184e
menu: Testes automatizados
titulo: Testes unitários e de integração
---
## O que focar

1. **Unitário × integração × funcional:** reconhecer pela descrição.
2. **JUnit:** `@Test` e `assertEquals`.
3. **Mock × stub × fake.**

## 1. Tipos de teste

**O que é:** cada tipo olha o sistema de uma distância diferente.

| Teste | O que verifica | Sinal na questão |
|---|---|---|
| **Unitário** | Uma parte **isolada**, como um método | "unidade", "isoladamente" |
| **Integração** | Se os módulos funcionam **juntos** | "interface entre módulos" |
| **Funcional** | Se atende à **especificação** | "requisitos", "regra de negócio" |
| **Aceitação** | Se o **cliente** aprova | "usuário final", "homologação" |
| **Regressão** | Se o que funcionava **continua** funcionando | "após uma alteração" |
| **Fumaça** (*smoke*) | Se o básico está de pé | "rápido", "antes dos demais" |

> [!PEGADINHA]
> A banca costuma trocar os papéis: "teste **unitário** verifica a comunicação entre módulos" está errado. Isso é integração.

> [!DECORE]
> **Caixa branca:** conhece o código. **Caixa preta:** só entradas e saídas.

## 2. Pirâmide de testes

**O que é:** a proporção recomendada entre os testes.

1. **Base: unitários.** Muitos, rápidos e baratos.
2. **Meio: integração.** Em menor número.
3. **Topo: ponta a ponta** (interface). Poucos, lentos e caros.

> [!EXEMPLO]
> Muitos testes de tela e quase nenhum unitário formam a pirâmide invertida, um problema conhecido: a suíte fica lenta e frágil.

## 3. JUnit

**O que é:** o framework de testes de unidade mais usado em Java.

```java
@Test
void deveSomar() {
    assertEquals(5, calc.somar(2, 3));   // esperado, obtido
}
```

| Anotação (JUnit 5) | Roda |
|---|---|
| `@Test` | É o teste |
| `@BeforeEach` / `@AfterEach` | Antes e depois de **cada** teste |
| `@BeforeAll` / `@AfterAll` | Uma vez, antes e depois de **todos** |

> [!PEGADINHA]
> A ordem é `assertEquals(esperado, obtido)`. Se forem diferentes, o teste **falha**; isso não é erro de compilação.

## 4. Dublês de teste

**O que é:** objetos que substituem as dependências reais, para o teste ser rápido e previsível.

| Dublê | O que faz |
|---|---|
| **Stub** | Devolve respostas prontas |
| **Mock** | Também **verifica** se foi chamado como esperado |
| **Fake** | Implementação simplificada que funciona, como um banco em memória |

> [!DECORE]
> Stub **responde**. Mock **confere**. Fake **funciona de verdade**, só que simples. O H2 em memória é um fake clássico.

# Questões

### FCC 2023 | TRT 15ª Região, Analista Judiciário, Tecnologia da Informação, questão 53

Suponha que um Analista de um tribunal está realizando testes de software e estudou os seguintes textos:

I. Verifica se diferentes módulos ou serviços usados pelo seu aplicativo funcionam bem juntos. Envolve testar diferentes módulos de um aplicativo de software como um grupo. Um aplicativo de software é composto de diferentes submódulos que trabalham juntos para diferentes funcionalidades. A execução desses tipos de testes tem um custo maior, uma vez que exigem que várias partes do aplicativo estejam ativas e em execução.

II. Verifica os recursos, funcionalidades e usabilidade de negócios críticos. Garante que os recursos e funcionalidades do software estejam se comportando como esperado sem qualquer falha. Valida principalmente toda a aplicação em relação às especificações mencionadas no documento *Software Requirement Specification* (SRS), (especificação de requisitos de software).

Os tipos de teste relatados nos textos acima são, correta e respectivamente,

(A) Unitário e Funcional.
(B) Funcional e Integração.
(C) Unitário e Integração.
(D) Integração e Funcional.
(E) Funcional e Unitário.
Gabarito: D
Comentário: "Módulos funcionam bem **juntos**" é integração. "Em relação às **especificações**" é funcional.

### FCC 2017 | DPE-RS, Analista, Desenvolvimento de Sistemas, questão 57

Considere a classe Java abaixo.

```java
public class Teste {
    public double calculo(double a, double b, double c){
        return (a+b)/c;
    }
}
```

Considere que em uma classe JUnit para testar o método `calculo` da classe `Teste.java`, foi criado o método `testCalculo` mostrado abaixo.

```java
@Test
public void testCalculo() {
    System.out.println("calculo");
    double x = 10.0;
    double y = 8.0;
    double z = 1.0;
    Teste instance = new Teste();
    double e = 15.0;
    double r = instance.calculo(x, y, z);
    assertEquals(e, r, 0.0);
}
```

Considerando que os testes estejam sendo realizados em um ambiente Java em condições ideais, pode-se afirmar corretamente que o teste implementado no método `testCalculo`

(A) será aprovado, pois o método `assertEquals` contém todos os parâmetros necessários para a realização do teste.
(B) será reprovado, pois as variáveis de parâmetros passadas para o método `calculo` devem ter os mesmos nomes das que estão no método a ser testado.
(C) não irá executar, pois o método `assertEquals` precisa de mais um parâmetro que se refere à mensagem que será exibida caso o teste falhe.
(D) irá falhar, pois o método `testCalculo` precisa ser anotado com `@JUnit`, não com `@Test`.
(E) irá falhar, pois a variável `e` deveria conter o valor 18.0 e não 15.0, como está.
Gabarito: E
Comentário: (10 + 8) / 1 = **18**, mas o esperado foi definido como 15. O terceiro parâmetro de `assertEquals` é a tolerância para números reais.

### FCC 2025 | TRT 15ª Região, Analista Judiciário, Tecnologia da Informação, questão 57

Maria é uma analista de TI em um Tribunal Regional do Trabalho. Ela está implementando um novo sistema para gerenciamento de processos trabalhistas e quer realizar testes no código do sistema para garantir que todas as funcionalidades atendam aos requisitos corretamente antes de lançar o sistema em produção e decidiu utilizar o JUnit que

(A) é um *framework* utilizado para testes de desempenho e carga em aplicativos Java.
(B) é um *framework* de teste de unidade para Java que facilita a criação e execução de testes automatizados.
(C) permite a geração automática de relatórios de cobertura de código sem precisar de ferramentas adicionais.
(D) é especificamente projetado para testar interfaces de usuário em aplicações Java Swing.
(E) é uma ferramenta que permite a execução paralela de testes de integração distribuídos.
Gabarito: B
Comentário: Guarde os pares: JUnit → unidade; JMeter → carga (A); JaCoCo → cobertura (C); Selenium → interface web.

### Inédita

Em um teste unitário do serviço de transferências, o repositório real foi trocado por um objeto que, além de simular a resposta, permite **verificar se o método `salvar` foi chamado exatamente uma vez**. Esse objeto é um

(A) *stub*.
(B) *fake*.
(C) *mock*.
(D) *driver*.
(E) *log*.
Gabarito: C
Comentário: Verificar **a interação** é o papel do *mock*. O *stub* só devolveria uma resposta pronta.
