---
topico: 05411f03818ee81c
menu: Sobrecarga × sobrescrita
titulo: Sobrecarga e sobrescrita
---
## O que focar

1. **Não trocar os nomes.** É a pegadinha mais comum do tema.
2. **O que conta na assinatura:** nome e parâmetros, nunca o retorno.
3. **Quando cada uma é resolvida:** compilação × execução.

## 1. A diferença

**O que é:** duas formas de ter métodos com o **mesmo nome**.

| | Sobrecarga (*overloading*) | Sobrescrita (*overriding*) |
|---|---|---|
| Onde | Na mesma classe (ou com métodos herdados) | Entre classe pai e filha |
| Parâmetros | **Diferentes** | **Iguais** |
| Precisa de herança? | Não | **Sim** |
| Resolvida na | Compilação | Execução |
| Polimorfismo | Estático | Dinâmico |

> [!DECORE]
> Sobre**carga**: carrega mais **parâmetros**. Sobre**scrita**: **escreve** por cima do método do pai.

## 2. Sobrecarga

**O que é:** oferecer várias versões do mesmo método, escolhidas pelos argumentos.

```java
double tarifa(double valor) { ... }
double tarifa(double valor, boolean vip) { ... }   // quantidade diferente
double tarifa(int parcelas) { ... }                // tipo diferente
```

> [!PEGADINHA]
> Mudar **só o tipo de retorno** não é sobrecarga: em Java, dá erro de compilação. Mudar só o nome do parâmetro também não vale.

## 3. Sobrescrita

**O que é:** a subclasse troca a implementação de um método herdado, mantendo a assinatura.

```java
class Conta {
    double taxa() { return 10; }
}
class ContaVip extends Conta {
    @Override
    double taxa() { return super.taxa() / 2; }   // aproveita a do pai
}
```

**Regras em Java**
- O acesso não pode ficar **mais restrito**: `public` não vira `protected`.
- Não pode lançar exceção *checked* **mais ampla** que a do pai.
- Métodos `final`, `static` e `private` não são sobrescritos.

> [!PEGADINHA]
> `@Override` é **opcional** em Java: só pede ao compilador para conferir. No C#, `override` é **obrigatório** para sobrescrever.

> [!EXEMPLO]
> `super.metodo()` executa a versão do pai. É útil para **acrescentar** algo sem repetir o código.

# Questões

### FCC 2025 | TRT 15ª Região, Analista Judiciário, Tecnologia da Informação, questão 28

Considere o seguinte trecho de código em Java.

```java
class BancoDeDados {
    void conectar(String url) throws Exception {
        if (url == null || url.isEmpty()) {
            throw new Exception("URL inválida.");
        }
        System.out.println("Conectado ao banco: " + url);
    }
}

class ConsultaProcesso extends BancoDeDados {
    @Override
    void conectar(String url) throws Exception {
        System.out.println("Conexão validada.");
        __I__
    }
}
```

Com base nos conceitos de herança e sobrescrita e sabendo que o código será executado em condições ideais, a lacuna **I** deve ser corretamente preenchida com

(A) `super.conectar("");`
(B) `super.conectar(url);`
(C) `this.conectar("jdbc:padrao");`
(D) `System.out.println("Conexão concluída.");`
(E) `throw new Exception("Conexão não implementada.");`
Gabarito: B
Comentário: `super.conectar(url)` reaproveita a lógica do pai com a URL recebida. A letra A passaria texto vazio e cairia na exceção. A C chamaria o próprio método sem parar, em recursão infinita.

### Inédita

Considere as assinaturas abaixo, todas na mesma classe Java.

I. `void pagar(double valor)`
II. `boolean pagar(double valor)`
III. `void pagar(double valor, String codigo)`
IV. `void pagar(int parcelas)`

Em relação ao método **I**, são sobrecargas válidas APENAS

(A) II.
(B) II e III.
(C) III e IV.
(D) II e IV.
(E) III.
Gabarito: C
Comentário: III muda a **quantidade** e IV muda o **tipo** dos parâmetros. II só muda o retorno, o que impede a compilação.

### Inédita

Em Java, um método `public` da superclasse foi redefinido na subclasse com o mesmo nome e os mesmos parâmetros, porém como `protected`. O resultado é

(A) sobrecarga válida, pois o modificador faz parte da assinatura.
(B) sobrescrita válida, pois o acesso é livre na subclasse.
(C) ocultação do método, sem erro.
(D) exceção em tempo de execução ao chamar o método.
(E) erro de compilação, pois a sobrescrita não pode reduzir a visibilidade.
Gabarito: E
Comentário: Quem usa o tipo do pai espera um método público. Reduzir o acesso quebraria esse contrato, e o compilador impede.

### Inédita

A escolha de qual versão de um método **sobrecarregado** será chamada ocorre

(A) em tempo de compilação, com base nos argumentos.
(B) em tempo de execução, com base no objeto instanciado.
(C) em tempo de execução, com base no tipo de retorno.
(D) na carga da classe, com base no pacote.
(E) apenas quando existe herança.
Gabarito: A
Comentário: A sobrecarga é polimorfismo **estático**. A letra B descreve a sobrescrita.
