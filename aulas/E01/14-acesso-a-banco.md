---
topico: 73d62ab2547d4ed2
menu: Acesso a banco de dados
titulo: Acesso a banco de dados
---
## O que focar

1. **JDBC:** `Connection`, `PreparedStatement`, `ResultSet` e `rs.next()`.
2. **SQL Injection** e como o *prepared statement* evita.
3. **Qual tecnologia é de qual linguagem:** JDBC, ADO.NET, PDO, DB-API.

## 1. Quem é quem

**O que é:** cada linguagem tem uma API padrão de acesso. O **driver** é a peça que traduz essa API para um banco específico.

| Linguagem | Acesso direto | ORM popular |
|---|---|---|
| **Java** | JDBC | Hibernate (implementa a JPA) |
| **C#** | ADO.NET | Entity Framework |
| **PHP** | PDO | Doctrine, Eloquent |
| **Python** | DB-API | SQLAlchemy, Django ORM |

> [!DECORE]
> **JPA é a especificação**; **Hibernate é uma implementação** dela.

## 2. JDBC

**O que é:** a API do Java para conversar com bancos relacionais.

```java
String sql = "SELECT nome FROM cliente WHERE cpf = ?";
try (Connection con = DriverManager.getConnection(url, user, senha);
     PreparedStatement ps = con.prepareStatement(sql)) {
    ps.setString(1, cpf);              // o primeiro ? é o 1
    ResultSet rs = ps.executeQuery();
    while (rs.next()) {
        System.out.println(rs.getString("nome"));
    }
}
```

| Método | Para quê | Devolve |
|---|---|---|
| `executeQuery` | `SELECT` | `ResultSet` |
| `executeUpdate` | `INSERT`, `UPDATE`, `DELETE` | Número de linhas |

> [!PEGADINHA]
> O `ResultSet` começa **antes** da primeira linha. É o `next()` que avança e devolve `false` no fim.

## 3. SQL Injection

**O que é:** o invasor digita SQL em um campo, e o sistema executa. Acontece quando o texto é **concatenado** na consulta.

```java
// vulnerável
"SELECT * FROM usuario WHERE login = '" + login + "'"
// com login = ' OR '1'='1 a consulta traz todo mundo
```

No *prepared statement*, o SQL vai com **parâmetros** (`?`), e o valor é tratado sempre como dado, nunca como comando.

> [!PEGADINHA]
> Usar `PreparedStatement` e ainda assim **concatenar** o valor no texto não protege nada.

## 4. ADO.NET, PDO e ORM

**O que é:** os equivalentes nas outras linguagens e a camada que evita escrever SQL à mão.

- **ADO.NET:** `SqlConnection`, `SqlCommand`, `SqlDataReader` (lê conectado) e `DataSet` (dados em memória, **desconectado**, em `System.Data`).
- **PDO:** `query()` para consultas, `exec()` para comandos (devolve as linhas afetadas) e `prepare()` + `execute()` com parâmetros.
- **ORM:** mapeia **classe ↔ tabela** e **objeto ↔ linha**.

> [!EXEMPLO]
> No Hibernate, `hibernate.hbm2ddl.auto` com valor `update` ajusta as tabelas conforme as entidades.

> [!DECORE]
> **DataReader** lê conectado, só para frente. **DataSet** trabalha desconectado.

# Questões

### FCC 2017 | TRF 5ª Região, Analista Judiciário, Informática/Desenvolvimento, questão 29

Considere no método Java abaixo que `rs` é um objeto do tipo `ResultSet` e `st` do tipo `Statement`.

```java
public ArrayList consultar(String n) {
    ArrayList<Cliente> lista = new ArrayList<Cliente>();
    String sql = "select * from cliente where nome like '%" + n + "%'";
    try {
        rs = st.executeQuery(sql);
        __I__ {
            Cliente cli = new Cliente();
            cli.setId(rs.getString("id"));
            cli.setEmail(rs.getString("email"));
            lista.add(cli);
        }
        return lista;
    } catch (SQLException ex) {
        return null;
    }
}
```

Este método recebe um valor na variável `n` e busca este valor na tabela `cliente` de um banco de dados aberto e em condições ideais, guardando os registros resultantes no objeto `rs`. Para percorrer o `rs` até o final, ou seja, todos os seus registros, a lacuna **I** deverá ser preenchida por

(A) `while (!rs.eof())`
(B) `while (rs.next())`
(C) `for(lista=0;lista<rs.length();lista++)`
(D) `while (lista<=rs.length())`
(E) `for(Object lista:rs)`
Gabarito: B
Comentário: `next()` avança uma linha e devolve `false` quando acaba. Repare que esse código da prova é vulnerável a SQL Injection, porque concatena `n` na consulta.

### FCC 2021 | TJ-SC, Analista de Sistemas, questão 28

ADO.NET é um conjunto de classes do .NET Framework desenvolvidas para facilitar o acesso das aplicações às bases de dados. Um desenvolvedor que deseja utilizar classes da ADO.NET que representam tabelas, colunas, linhas e que deseja utilizar a classe `DataSet` deve fazer por meio do *namespace*

(A) `System.Command`.
(B) `System.Data`.
(C) `System.Odbc`.
(D) `System.Sql`.
(E) `System.DataBase`.
Gabarito: B
Comentário: `DataSet`, `DataTable`, `DataRow` e `DataColumn` ficam em `System.Data`.

### FCC 2017 | DPE-RS, Analista, Desenvolvimento de Sistemas, questão 53

Considere o fragmento de código abaixo, em um ambiente PHP em condições ideais.

```php
<?php
$dbh = new PDO('odbc:dados', 'rod167', 'a4BCz98');
$linhas = __I__("DELETE FROM dpers WHERE processo = '1234567'");
print("$linhas linhas deletadas.\n");
?>
```

Para que o comando `DELETE` possa ser executado corretamente, a lacuna **I** deve ser preenchida com

(A) `self::$dbh->execute`
(B) `$dbh->update`
(C) `$dbh->exec`
(D) `PDO::exec`
(E) `PDO::query`
Gabarito: C
Comentário: `exec` roda um comando e devolve o **número de linhas afetadas**, que é o que o `print` usa. É chamado no objeto, com `->`. `query` serve para consultas e devolve um conjunto de resultados.

### FCC 2025 | TRT 15ª Região, Analista Judiciário, Tecnologia da Informação, questão 37

Uma equipe de desenvolvimento está implementando uma aplicação Java com persistência de dados utilizando o Hibernate como *Object Relational Mapping* (ORM). Durante o desenvolvimento, a equipe precisa garantir a geração automática de tabelas no banco de dados com base nas entidades Java mapeadas. No arquivo XML de configuração do Hibernate, a propriedade que garante a geração automática do esquema de banco de dados durante o desenvolvimento é a

(A) `<property name="hibernate.dialect" value="org.hibernate.dialect.MySQLDialect.Auto"/>`
(B) `<property name="hibernate.create_sql" value="auto"/>`
(C) `<property name="hibernate.hbm2ddl.auto" value="update"/>`
(D) `<property name="hibernate.connection.url.auto" value="jdbc:mysql://localhost:3306/db"/>`
(E) `<property name="hibernate.id.new_generator_mappings" value="auto"/>`
Gabarito: C
Comentário: Leia `hbm2ddl` como "mapeamento do Hibernate **para DDL**". DDL é o SQL que cria e altera tabelas.

### Inédita

Para evitar SQL Injection em uma consulta Java que recebe o CPF digitado pelo usuário, a medida correta é

(A) trocar `executeQuery` por `executeUpdate`.
(B) concatenar o CPF entre aspas simples em um `Statement`.
(C) aumentar o tamanho da coluna no banco.
(D) capturar `SQLException` e ignorá-la.
(E) usar `PreparedStatement` com `?` e `setString`.
Gabarito: E
Comentário: Com parâmetros, o valor nunca é interpretado como comando. A letra B é justamente a forma vulnerável.
