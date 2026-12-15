---
topico: a33917ad41e99f75
menu: Low-code e no-code
titulo: Desenvolvimento low-code e no-code
---
## O que focar

1. **A diferença** entre os dois.
2. **Vantagens:** velocidade de entrega é a resposta mais provável.
3. **Riscos:** *Shadow IT*, *vendor lock-in* e falta de governança.

## 1. Os conceitos

**O que é:** plataformas para criar aplicações **montando peças visuais**, com pouco ou nenhum código.

| | ***Low-code*** | ***No-code*** |
|---|---|---|
| Código | **Pouco**, quando necessário | **Nenhum** |
| Quem usa | Desenvolvedores e usuários avançados | **Qualquer pessoa** da área de negócio |
| Personalização | Maior | **Menor** |
| Bom para | Sistemas com integrações e regras próprias | Formulários, fluxos e tarefas simples |

Quem cria soluções sem ser da TI é chamado de **desenvolvedor cidadão** (*citizen developer*).

> [!DECORE]
> **Low** = pouco código. **No** = nenhum. Quanto menos código, mais fácil de usar e **menos** flexível.

> [!EXEMPLO]
> O RH monta sozinho um formulário de férias com aprovação do gestor: **no-code**. A TI cria um app de vistoria com telas prontas e uma integração programada: **low-code**.

## 2. Vantagens

**O que é:** os ganhos normalmente associados a essas plataformas.

- **Rapidez** para desenvolver e entregar.
- Menos dependência da fila da TI.
- **Área de negócio** participa diretamente.
- Custo inicial menor.
- Facilidade para testar ideias e fazer protótipos.

> [!PEGADINHA]
> A questão pode oferecer "maior personalização" como vantagem do *no-code*. Está errado: a personalização é justamente a **limitação**.

## 3. Riscos

**O que é:** os problemas que aparecem quando o uso cresce sem controle.

| Risco | O que é |
|---|---|
| ***Shadow IT*** | Soluções usadas **sem o conhecimento** ou a aprovação da TI |
| ***Vendor lock-in*** | **Prisão ao fornecedor**: sair da plataforma é caro ou difícil |
| **Segurança e LGPD** | Dados pessoais expostos por configuração errada |
| **Desempenho e escala** | Limites impostos pela plataforma |
| **Manutenção** | Quem criou saiu, e ninguém sabe como funciona |

> [!DECORE]
> *Shadow IT* = **a TI não sabe**. *Lock-in* = **não consigo sair**.

## 4. Governança

**O que é:** as regras que permitem aproveitar a velocidade sem perder o controle.

- **Catálogo** das aplicações criadas, cada uma com um responsável.
- **Plataforma aprovada** pela TI, com controle de acesso.
- Regras sobre **quais dados** podem ser usados.
- Ambientes separados de desenvolvimento, teste e produção.
- **Capacitação** dos desenvolvedores cidadãos.
- **Plano de saída:** exportar dados e trocar de fornecedor.

> [!PEGADINHA]
> **Proibir** não é governar. Proibir tudo costuma **aumentar** o *Shadow IT*, porque as áreas buscam soluções por fora.

> [!ATENCAO]
> Feito sem código não quer dizer sem teste. A aplicação continua precisando de testes, controle de acesso e cópia de segurança.

# Questões

### FCC 2025 | TRT 15ª Região, Analista Judiciário, Tecnologia da Informação, questão 54

Um Tribunal Regional do Trabalho implementou uma plataforma *no-code* para permitir que diferentes departamentos criem seus próprios aplicativos de gestão de tarefas e projetos. Após seis meses de uso, a administração avaliou que os resultados obtidos no uso de plataformas *no-code* está em consonância com o que é frequentemente associado com

(A) o aumento da dependência da equipe de TI para manutenção de sistemas.
(B) a redução na capacidade de personalização das soluções.
(C) a maior complexidade na integração com sistemas existentes.
(D) a necessidade contínua de treinamento intensivo para todos os funcionários.
(E) a redução do tempo de desenvolvimento e entrega de soluções, permitindo uma resposta mais rápida às necessidades do negócio.
Gabarito: E
Comentário: velocidade é o benefício central. As letras B e C até podem ocorrer como limitação, mas a pergunta é sobre os **resultados** do uso, e a E é a associação mais direta.

### Inédita

O setor de cobrança de um banco contratou por conta própria uma ferramenta *no-code* e passou a guardar nela dados de clientes, sem informar a área de TI. Essa situação caracteriza

(A) *vendor lock-in*.
(B) *Shadow IT*.
(C) DevSecOps.
(D) *outsourcing*.
(E) *failover*.
Gabarito: B
Comentário: solução usada sem conhecimento da TI é *Shadow IT*. O risco cresce por envolver dados pessoais.

### Inédita

Após três anos usando uma plataforma *low-code*, uma empresa concluiu que migrar para outra exigiria refazer todas as aplicações, pois a plataforma não permite exportar o que foi criado. O risco que se concretizou é conhecido como

(A) *Shadow IT*.
(B) dívida de dados.
(C) *scope creep*.
(D) *vendor lock-in*.
(E) *overfitting*.
Gabarito: D
Comentário: ficar preso a um fornecedor pelo custo de saída é *vendor lock-in*. Avaliar a exportação antes de contratar reduz esse risco.

### Inédita

Na comparação entre *low-code* e *no-code*, é correto afirmar que

(A) o *low-code* permite complementar a solução com código quando os componentes visuais não bastam.
(B) o *no-code* oferece maior liberdade de personalização do que o *low-code*.
(C) o *no-code* é destinado somente a programadores experientes.
(D) o *low-code* proíbe a integração com outros sistemas.
(E) ambos dispensam testes e controle de acesso.
Gabarito: A
Comentário: "pouco código" significa que ele existe quando necessário. B e C invertem as características do *no-code*.

### Inédita

Para ampliar o uso de *no-code* pelas áreas de negócio **com governança**, um banco deve

(A) liberar qualquer ferramenta, sem registro, para ganhar velocidade.
(B) proibir o uso fora da área de TI.
(C) definir plataforma aprovada, catálogo de aplicações com responsáveis e regras de acesso a dados.
(D) concentrar todas as aplicações em contas pessoais dos funcionários.
(E) dispensar ambientes de teste, já que não há código.
Gabarito: C
Comentário: governar é permitir com regras. A letra A leva ao *Shadow IT*, e a B elimina o benefício buscado.
