---
topico: b1c6a557dc61652f
menu: H2 Database
titulo: H2 Database
---
## O que focar

1. **O que é:** um banco relacional leve, escrito em **Java**.
2. **Os três modos:** em memória, embutido e servidor.
3. **Por que se usa em testes** automatizados.

## 1. O que é o H2

**O que é:** um banco de dados relacional de código aberto, escrito em Java. Vem em um único arquivo `.jar` pequeno, entende SQL e é acessado por **JDBC**.

> [!ATENCAO]
> H2 **não** é NoSQL. Ele tem tabelas, SQL e transações, como Oracle e PostgreSQL. A diferença é ser leve.

## 2. Os modos de uso

**O que é:** onde o banco roda e onde ficam os dados. O modo aparece na URL de conexão.

| Modo | URL | Onde roda | Os dados |
|---|---|---|---|
| **Em memória** | `jdbc:h2:mem:teste` | Dentro da aplicação | **Somem** ao fechar |
| **Embutido** | `jdbc:h2:~/teste` | Dentro da aplicação | Ficam em **arquivo** |
| **Servidor** | `jdbc:h2:tcp://localhost/~/teste` | Em um processo separado | Ficam em arquivo |

> [!DECORE]
> **mem** é memória. Só o caminho é arquivo. **tcp** é servidor.

> [!PEGADINHA]
> No modo **embutido**, só um processo abre o banco de cada vez. Para várias aplicações ao mesmo tempo, use o modo **servidor**.

Em memória, o banco é apagado quando a **última conexão** fecha. O parâmetro `DB_CLOSE_DELAY=-1` o mantém até a aplicação terminar.

## 3. H2 nos testes

**O que é:** o uso mais comum. Cada execução cria um banco limpo, testa e joga fora.

- **Rápido:** não acessa disco nem rede.
- **Isolado:** um teste não suja o outro.
- **Sem instalação:** basta a dependência no projeto.

No Spring Boot, basta incluir a dependência com escopo de teste e ele configura o banco em memória sozinho. Há também o **H2 Console**, uma tela web para consultar os dados.

> [!PEGADINHA]
> O `MODE=PostgreSQL` **imita** parte do comportamento de outro banco, mas não é igual. Passar no H2 não garante que vai funcionar no banco de produção.

# Questões

### Inédita

Uma equipe Java quer que os testes automatizados usem um banco de dados criado no início da execução e descartado ao final, sem gravar nada em disco. No H2, a URL de conexão adequada é

(A) `jdbc:h2:~/teste`
(B) `jdbc:h2:file:./teste`
(C) `jdbc:h2:tcp://localhost/~/teste`
(D) `jdbc:h2:mem:teste`
(E) `jdbc:h2:zip:teste.zip!/teste`
Gabarito: D
Comentário: `mem` mantém tudo na memória. As letras A e B gravam em arquivo, e a C fala com um servidor separado.

### Inédita

O H2 Database é corretamente descrito como um banco de dados

(A) NoSQL orientado a documentos, escrito em JavaScript.
(B) relacional, escrito em Java, que pode rodar embutido na aplicação.
(C) relacional, que exige um servidor dedicado para funcionar.
(D) chave-valor, mantido somente em memória.
(E) orientado a grafos, voltado a testes de desempenho.
Gabarito: B
Comentário: ele é relacional, leve e em Java. Roda dentro da aplicação ou como servidor, em memória ou em arquivo.

### Inédita

Um banco H2 foi aberto em modo embutido (`jdbc:h2:~/banco`) por uma aplicação em execução. Uma segunda aplicação, em outro processo, tenta abrir o mesmo banco pela mesma URL e recebe um erro. A solução indicada é

(A) usar o modo servidor, com uma URL `jdbc:h2:tcp:`, nas duas aplicações.
(B) usar o modo em memória, com uma URL `jdbc:h2:mem:`, nas duas aplicações.
(C) trocar o nome do usuário do banco na segunda aplicação.
(D) acrescentar `MODE=PostgreSQL` à URL da segunda aplicação.
(E) acrescentar `DB_CLOSE_DELAY=-1` à URL da primeira aplicação.
Gabarito: A
Comentário: o modo embutido trava o arquivo para um processo só. No modo servidor, várias aplicações se conectam por TCP. Em memória, cada aplicação teria o seu próprio banco, separado.

### Inédita

Sobre usar o H2 em memória nos testes de um sistema cuja produção roda em PostgreSQL, é correto afirmar que

(A) os testes ficam mais lentos, pois o H2 depende de rede.
(B) os dados dos testes ficam guardados entre uma execução e outra.
(C) pode haver diferença de comportamento, mesmo com o modo de compatibilidade.
(D) o modo de compatibilidade garante resultado idêntico ao do PostgreSQL.
(E) é preciso instalar o H2 como serviço em cada máquina.
Gabarito: C
Comentário: o modo de compatibilidade imita só parte do outro banco. Recursos próprios do PostgreSQL podem falhar ou se comportar de outro jeito.
