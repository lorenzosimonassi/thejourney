---
topico: f8015e509a2ae160
menu: IA no desenvolvimento
titulo: Uso responsável de assistentes de código com IA
---
## O que focar

1. **O que não pode ser enviado** a uma ferramenta externa.
2. **Revisão humana:** a responsabilidade é de quem entrega.
3. **Riscos:** código inseguro, invenção e licença.

Tema novo no edital, com poucas questões anteriores. As alternativas certas costumam ser as **equilibradas**: usar a ferramenta, com controle.

## 1. O que são os assistentes

**O que é:** ferramentas baseadas em modelos de linguagem que sugerem, explicam e testam código. Elas preveem o texto **mais provável**; não verificam se está certo.

**Ajudam em:** código repetitivo, rascunho de testes, explicação de código antigo e documentação.

> [!PEGADINHA]
> "Alucinação" é quando o modelo inventa algo convincente, como uma biblioteca que **não existe**. Compilar não prova que está correto.

## 2. Privacidade e sigilo

**O que é:** o que você cola na ferramenta pode sair da empresa, ser guardado ou usado para treinar modelos, conforme o contrato.

**Não envie para ferramenta não autorizada:**
- Código proprietário e regras de negócio sigilosas.
- Senhas, chaves e tokens.
- Dados pessoais de clientes (LGPD) e dados protegidos por **sigilo bancário**.

> [!EXEMPLO]
> Para pedir ajuda com um erro, troque os dados reais por **fictícios** e reproduza o problema em um trecho mínimo.

> [!DECORE]
> Use ferramentas **aprovadas pela instituição**, com contrato que trate de retenção e treinamento.

## 3. Segurança do código gerado

**O que é:** o modelo aprendeu com código público, que também tem falhas.

| Risco | Como controlar |
|---|---|
| SQL Injection, falta de validação | Revisão e SAST |
| Segredos escritos no código | *Secret scanning* |
| Biblioteca vulnerável ou inexistente | SCA e conferência na fonte oficial |
| Lógica errada | Testes automatizados |

> [!PEGADINHA]
> Código de IA passa pelo **mesmo processo** dos outros: revisão, testes e análise de segurança. Nunca por um caminho mais curto.

## 4. Autoria, licenças e responsabilidade

**O que é:** a sugestão pode repetir trechos de código com licença restritiva, e usar sem cuidado cria problema jurídico.

- **Licenças:** algumas, como a GPL, podem exigir que o código derivado também seja aberto.
- **Responsabilidade:** é da pessoa e da organização que usam, não da ferramenta.
- **Transparência:** registre o uso conforme a política interna.

> [!DECORE]
> A IA **sugere**. A pessoa **revisa, decide e responde**.

# Questões

### Inédita

Um analista do banco quer usar um assistente de IA público, não homologado, para corrigir uma rotina que processa dados de clientes. A conduta adequada é

(A) enviar o código completo com uma amostra real, para obter resposta mais precisa.
(B) enviar o código com as credenciais do ambiente de teste, por não ser produção.
(C) enviar os dados reais, desde que apague a conversa depois.
(D) não enviar código proprietário nem dados de clientes, e recorrer a ferramenta aprovada pela instituição.
(E) enviar tudo, pois a responsabilidade pelo sigilo passa a ser do fornecedor.
Gabarito: D
Comentário: Apagar a conversa (C) não garante que os dados não foram retidos. Credencial de teste (B) também é segredo. E a responsabilidade não se transfere (E).

### Inédita

Sobre código sugerido por assistentes de IA, é correto afirmar que ele

(A) dispensa testes, pois é gerado a partir de código já validado.
(B) deve passar por revisão humana, testes e análise de segurança antes da integração.
(C) é sempre livre de direitos de terceiros.
(D) está correto sempre que compila sem erros.
(E) não pode ser usado em nenhuma hipótese por instituições financeiras.
Gabarito: B
Comentário: Cuidado com os extremos: "dispensa", "sempre" e "em nenhuma hipótese". O uso é possível, **com controle**.

### Inédita

Um assistente de IA sugeriu importar um pacote que a desenvolvedora não conhecia. Ao pesquisar, ela descobriu que o pacote não existia no repositório oficial. O fenômeno e o risco associado são

(A) alucinação do modelo e possibilidade de um atacante publicar um pacote malicioso com aquele nome.
(B) *overfitting* e lentidão na compilação.
(C) refatoração e perda de histórico no Git.
(D) *boxing* e consumo de memória.
(E) consistência eventual e duplicidade de dados.
Gabarito: A
Comentário: O modelo **inventou** o nome. Atacantes exploram isso registrando pacotes com nomes que as IAs costumam inventar, um ataque à cadeia de suprimentos. Confira sempre a origem.

### Inédita

Uma sugestão de IA reproduziu trecho extenso de um projeto publicado sob licença GPL, e a equipe pretende incluí-lo em um sistema proprietário. O principal risco é

(A) de desempenho, pois código GPL é interpretado.
(B) de indisponibilidade, pois a GPL exige conexão com a internet.
(C) nenhum, pois código gerado por IA não tem autoria.
(D) apenas estético, resolvido com a troca dos nomes das variáveis.
(E) jurídico, pois a licença pode impor condições de distribuição ao código derivado.
Gabarito: E
Comentário: A GPL é uma licença *copyleft*: pode exigir que o trabalho derivado distribuído use a mesma licença. Trocar nomes (D) não muda a origem.
