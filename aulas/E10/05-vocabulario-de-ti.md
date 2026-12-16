---
topico: b70223ac5e847a63
menu: Vocabulário de TI
titulo: Vocabulário técnico de TI
---
## O que focar

1. **Verbos de obrigação:** `must`, `should` e `may` mudam a resposta.
2. **Termos por área:** nuvem, segurança, dados e software.
3. **Prefixos e sufixos** para deduzir palavra nova.

## 1. Deduzir a palavra

**O que é:** descobrir o sentido pelas **partes** da palavra, sem dicionário.

| Parte | Sentido | Exemplo |
|---|---|---|
| `un-`, `in-`, `dis-` | negação | `unavailable` = indisponível |
| `mis-` | errado | `misconfiguration` = configuração errada |
| `over-` / `under-` | demais / de menos | `overload` = sobrecarga |
| `re-` | de novo | `rebuild` = reconstruir |
| `-less` | **sem** | `serverless` = sem servidor para gerenciar |
| `-able`, `-ible` | que pode ser | `scalable` = escalável |
| `-ness`, `-ity` | vira substantivo | `availability` = disponibilidade |
| `-er`, `-or` | quem ou o que faz | `provider` = provedor |

> [!PEGADINHA]
> `-less` é "sem" e `-ful` é "com". `careless` é descuidado e `careful` é cuidadoso.

## 2. Verbos que mudam a resposta

**O que é:** mostram se algo é **obrigatório**, **recomendado** ou **possível**. Aparecem em normas e documentação.

| Verbo | Força | Tradução |
|---|---|---|
| `must`, `shall`, `have to` | **Obrigação** | deve, tem de |
| `must not` | **Proibição** | não pode |
| `should` | **Recomendação** | deveria |
| `may`, `might` | Possibilidade | pode, talvez |
| `may`, `can` | Permissão, capacidade | pode, consegue |
| `do not have to` | **Não é obrigatório** | não precisa |

> [!PEGADINHA]
> `must not` é **proibido**. `do not have to` é **opcional**. Parecem iguais e são bem diferentes.

## 3. Nuvem e DevOps

**O que é:** o vocabulário de infraestrutura moderna.

| Termo | Tradução |
|---|---|
| `on-premises` | na infraestrutura da própria empresa |
| `upfront cost` | custo inicial, antecipado |
| `pay as you go` | pagar pelo uso |
| `scale up` / `scale out` | aumentar a máquina / acrescentar máquinas |
| `deployment`, `rollout` | implantação |
| `rollback` | voltar à versão anterior |
| `downtime`, `outage` | tempo fora do ar, interrupção |
| `seamless` | sem interrupção perceptível |
| `workload` | carga de trabalho |

## 4. Segurança

**O que é:** termos de ataque, defesa e tratamento de dados.

| Termo | Tradução |
|---|---|
| `threat` / `vulnerability` | ameaça / vulnerabilidade |
| `breach`, `data leak` | violação, vazamento de dados |
| `to mitigate`, `to prevent` | reduzir, impedir |
| `encryption` | criptografia |
| `least privilege` | menor privilégio |
| `to spoof`, `to tamper with` | falsificar, adulterar |
| `compliance` | conformidade |
| `to grant` / `to revoke` | conceder / revogar |

## 5. Dados, APIs e software

**O que é:** o que mais aparece em documentação de desenvolvimento.

| Termo | Tradução |
|---|---|
| `to store`, `to retrieve` | armazenar, recuperar |
| `query` | consulta |
| `request` / `response` | requisição / resposta |
| `endpoint` | endereço de acesso da API; em segurança, o dispositivo do usuário |
| `deprecated` | obsoleto, ainda funciona |
| `legacy system` | sistema legado |
| `requirement` | requisito |
| `bug`, `flaw` / `fix`, `patch` | defeito / correção |
| `overhead` / `bottleneck` | custo adicional / gargalo |
| `throughput` / `latency` | vazão / atraso |
| `trade-off` | ganhar de um lado e perder do outro |

> [!DECORE]
> Verbo de duas palavras muda de sentido: `set up` (configurar), `shut down` (desligar), `roll back` (reverter), `carry out` (executar), `rely on` (depender de).

# Questões

### FCC 2022 | TJ-CE, Analista Judiciário, Ciência da Computação, Infraestrutura de TI, questão 12

No trecho *For any organization, **building and managing** its own IT infrastructure or data centers is a huge challenge* (1º parágrafo), o segmento sublinhado tem sentido equivalente, em português, a

(A) local e gerência.
(B) elaborar e gerir.
(C) desenvolvimento e coordenação.
(D) criar e administrar.
(E) construir e distribuir.
Gabarito: D
Comentário: *building* aqui é verbo (construir, criar), não o prédio, e *managing* é administrar. A banca escolheu a tradução que cabe em infraestrutura de TI. Na E, só a metade "construir" serve.

### Cesgranrio 2024 | BNDES, Analista, Análise de Sistemas, Cibersegurança, questão 33

In the fragment of paragraph 2 “regenerative firms seek to boost the health and vitality of people, places and the planet simultaneously”, the term “simultaneously” means

(A) at the same time
(B) with different methods
(C) during asymmetric periods
(D) in specific opportunities
(E) on a daily basis
Gabarito: A
Comentário: *simultaneously* é cognata: simultaneamente, ao mesmo tempo. *On a daily basis* é "diariamente".

### Cesgranrio 2024 | BNDES, Analista, Análise de Sistemas, Cibersegurança, questão 32

In the sentence of paragraph 1 “Regeneration goes beyond sustainability by creating a deeper and wider socioeconomic impact.”, the words “deeper” and “wider” are formed by the addition of a suffix.

The same suffix is found in

(A) delay
(B) water
(C) together
(D) stronger
(E) wired
Gabarito: D
Comentário: o `-er` de *deeper* faz a comparação: **mais** profundo. *Stronger* é mais forte. *Water* e *together* terminam em "er", mas ali não há sufixo.

### FGV 2024 | Dataprev, Analista de Processamento, questão 20

Considere o texto: *No word on pricing or availability, but this is a 1-pound printer we wouldn't mind adding to our travel bag.*

In the sentence “No word on pricing or availability, but this is a 1-pound printer we wouldn't mind adding to our travel bag”. The expression “... a 1-pound printer” taken from TEXT is referring to

(A) The weight of the printer.
(B) The price of the printer.
(C) The printer serial number.
(D) The printer stock availability.
(E) The printer sale.
Gabarito: A
Comentário: *pound* pode ser libra de **peso** ou de **dinheiro**. O texto diz que não há informação de preço e fala em pôr na mala: é peso, cerca de 450 g.

### Inédita

> Administrators **must** enable multi-factor authentication. Users **should** change their passwords if they suspect a breach. Guests **may** use the public network.

De acordo com o texto,

(A) ativar a autenticação multifator é opcional para os administradores.
(B) trocar a senha em caso de suspeita é proibido aos usuários.
(C) os visitantes são obrigados a usar a rede pública.
(D) ativar a autenticação multifator é obrigatório para os administradores.
(E) os visitantes não podem usar a rede pública.
Gabarito: D
Comentário: *must* obriga, *should* recomenda e *may* permite.

### Inédita

> The `/v1/accounts` endpoint is **deprecated** and will be removed next year. New applications must use `/v2/accounts`.

De acordo com o texto, o endpoint `/v1/accounts`

(A) já foi removido.
(B) é o recomendado para aplicações novas.
(C) ainda existe, mas não deve ser usado em aplicações novas.
(D) apresenta falha de segurança.
(E) será lançado no próximo ano.
Gabarito: C
Comentário: *deprecated* é obsoleto, mas ainda no ar. Ele *will be removed* só no ano que vem.

### Inédita

> A **misconfigured** storage bucket led to a **data breach**, and **unauthorized** users downloaded thousands of records.

O texto relata que

(A) um ataque de negação de serviço derrubou o armazenamento.
(B) uma configuração incorreta causou a violação de dados.
(C) usuários autorizados apagaram milhares de registros.
(D) uma falha de hardware corrompeu os dados.
(E) o armazenamento foi configurado por invasores.
Gabarito: B
Comentário: *mis-* indica erro e *un-* indica negação: configuração **errada** e usuários **não** autorizados.

### Inédita

> The team **rolled back** the release because the new version caused an **outage**.

A frase significa que a equipe

(A) adiou o lançamento porque a nova versão estava incompleta.
(B) acelerou a implantação para evitar uma interrupção.
(C) voltou à versão anterior porque a nova causou uma interrupção.
(D) publicou uma nova versão para corrigir um vazamento.
(E) desligou o sistema para fazer manutenção programada.
Gabarito: C
Comentário: *roll back* é reverter e *outage* é a interrupção do serviço.

### Inédita

> Customers **do not have to** install any software, but they **must not** share their access token.

De acordo com o texto, os clientes

(A) não precisam instalar software e estão proibidos de compartilhar o token.
(B) estão proibidos de instalar software e de compartilhar o token.
(C) não precisam instalar software nem proteger o token.
(D) devem instalar software e podem compartilhar o token.
(E) estão proibidos de instalar software, mas podem compartilhar o token.
Gabarito: A
Comentário: *do not have to* é "não precisa". *Must not* é proibição.
