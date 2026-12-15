---
topico: d8bd98d6785db1a7
menu: Estratégias de deploy
titulo: Blue/Green, Canary e Rolling Update
---
## O que focar

1. **Reconhecer pela descrição:** dois ambientes, porcentagem ou troca aos poucos.
2. **Rollback, custo e risco** de cada uma.
3. ***Deploy* × *release*** e *feature flags*.

## 1. O mapa

**O que é:** as formas de colocar uma versão nova no ar **sem derrubar** o serviço.

| Estratégia | Como funciona | Palavra-chave |
|---|---|---|
| ***Recreate*** | Desliga tudo e liga a nova | **Parada** |
| ***Rolling Update*** | Troca as instâncias **aos poucos** | **Gradual por instância** |
| ***Blue/Green*** | **Dois ambientes** iguais; vira o tráfego | **Troca de uma vez** |
| ***Canary*** | Libera para **poucos usuários** primeiro | **Porcentagem** |

> [!DECORE]
> **Dois ambientes** → *Blue/Green*. **5% dos usuários** → *Canary*. **Pod por pod** → *Rolling*.

## 2. Blue/Green

**O que é:** o azul está no ar e o verde recebe a versão nova. Testado o verde, o tráfego é **virado de uma vez**.

```text
ANTES    usuários --100%--> AZUL  (v1)
                            VERDE (v2)  em teste

DEPOIS   usuários           AZUL  (v1)  de reserva
                 --100%--> VERDE (v2)
```

| Vantagem | Desvantagem |
|---|---|
| ***Rollback* imediato**: basta virar de volta | **Dobro** de recursos durante a troca |
| Sem parada | Se houver defeito, atinge **todos** de uma vez |
| Testa no ambiente real antes | O **banco de dados** precisa servir às duas versões |

> [!PEGADINHA]
> *Blue/Green* **não** é gradual. Se o enunciado fala em aumentar aos poucos, é *Canary*.

## 3. Canary

**O que é:** a versão nova recebe uma **pequena parte** do tráfego. Se os números estiverem bons, a parte aumenta.

```text
v1 95%  |  v2  5%     observar erros e latência
v1 75%  |  v2 25%     observar
v1  0%  |  v2 100%    concluído
```

O nome vem dos canários levados às minas para avisar do gás.

| Vantagem | Desvantagem |
|---|---|
| Defeito atinge **poucos** | Exige **bom monitoramento** |
| Valida com usuários **reais** | Duas versões no ar por mais tempo |

> [!PEGADINHA]
> ***Canary* × teste A/B:** o *Canary* pergunta "a versão é **segura**?". O A/B pergunta "qual versão dá **mais resultado**?".

## 4. Rolling Update

**O que é:** as instâncias antigas são trocadas pelas novas, **algumas por vez**. É o **padrão do *Deployment*** no Kubernetes.

| Parâmetro | Controla |
|---|---|
| `maxUnavailable` | Quantos *pods* podem ficar **fora** |
| `maxSurge` | Quantos *pods* **a mais** podem existir |

```text
kubectl rollout status deployment/pix
kubectl rollout undo deployment/pix
```

> [!DECORE]
> *Rolling* **não** exige o dobro de recursos, mas o *rollback* é **mais lento** que no *Blue/Green*, pois também é feito aos poucos.

## 5. Comparação

**O que é:** a tabela para resolver questão de cenário.

| | **Rolling** | **Blue/Green** | **Canary** |
|---|---|---|---|
| Recursos extras | **Poucos** | **Muitos** | Poucos |
| *Rollback* | Moderado | **Imediato** | Rápido |
| Quem sente o defeito | Parte crescente | **Todos** | **Poucos** |
| Complexidade | Baixa | Média | **Alta** |

## 6. Deploy não é release

**O que é:** separar **instalar** o código de **liberar** a função para o usuário.

- ***Feature flag*:** uma chave liga e desliga a função **sem novo *deploy***.
- ***Dark launch* / *shadow*:** a versão nova recebe uma **cópia** do tráfego, e o usuário não vê a resposta.

> [!EXEMPLO]
> O Pix parcelado foi instalado na terça, desligado. Na sexta, o banco liga a chave para os funcionários. Na segunda, para todos. Deu problema? Desliga a chave.

# Questões

### Inédita

Um banco mantém dois ambientes de produção idênticos. A nova versão é instalada e testada no ambiente ocioso e, depois da validação, o balanceador direciona **todo** o tráfego para ele. O ambiente anterior fica de reserva. Essa estratégia é denominada

(A) *canary release*.
(B) *blue/green deployment*.
(C) *rolling update*.
(D) *recreate*.
(E) teste A/B.
Gabarito: B
Comentário: dois ambientes iguais e virada total são as marcas do *Blue/Green*. No *Canary*, o tráfego mudaria em porcentagens.

### Inédita

A nova versão do aplicativo foi liberada para 2% dos clientes. A equipe acompanha a taxa de erros e, se estiver normal, passará a 10%, 50% e 100%. Trata-se de

(A) *blue/green deployment*.
(B) *recreate*.
(C) *dark launch*.
(D) *canary release*.
(E) *rollback*.
Gabarito: D
Comentário: liberação em porcentagens crescentes, com observação. No *dark launch* (C), o usuário não veria a versão nova.

### Inédita

Em um *Deployment* do Kubernetes com 10 réplicas, sem configuração especial de estratégia, a atualização da imagem

(A) substitui os *pods* gradualmente, mantendo parte das réplicas em atendimento.
(B) encerra todos os *pods* e depois cria os novos.
(C) cria um *cluster* idêntico e vira o tráfego.
(D) envia 5% dos usuários para a nova versão e aguarda aprovação.
(E) exige a parada do *Control Plane*.
Gabarito: A
Comentário: o padrão é `RollingUpdate`. A letra B descreve `Recreate`, que precisa ser escolhida.

### Inédita

Um sistema crítico precisa que, em caso de defeito na nova versão, o retorno à anterior seja **praticamente instantâneo**, e há orçamento para manter infraestrutura duplicada durante a troca. A estratégia mais indicada é

(A) *recreate*.
(B) *rolling update*.
(C) implantação manual.
(D) teste A/B.
(E) *blue/green deployment*.
Gabarito: E
Comentário: a versão antiga continua pronta, e basta virar o tráfego. No *rolling*, a volta também é feita aos poucos.

### Inédita

O código de uma nova função foi implantado em produção, mas continua invisível aos usuários até que a equipe de negócio o ative por uma configuração, sem nova implantação. O recurso utilizado é

(A) *rollback*.
(B) *auto-scaling*.
(C) *feature flag*.
(D) *load balancer*.
(E) *snapshot*.
Gabarito: C
Comentário: a chave separa o *deploy* (instalar) do *release* (liberar).

### Inédita

Sobre o uso de *blue/green* em um sistema com banco de dados único, compartilhado pelos dois ambientes, é correto afirmar que

(A) o banco pode ter colunas renomeadas livremente antes da virada.
(B) as mudanças no esquema devem ser compatíveis com as duas versões da aplicação.
(C) a estratégia é impossível, pois exige dois bancos.
(D) o *rollback* da aplicação desfaz automaticamente as mudanças no banco.
(E) o tráfego deve ser dividido meio a meio por tempo indeterminado.
Gabarito: B
Comentário: se a mudança quebrar a versão antiga, não há volta. Por isso, primeiro se **acrescenta** a coluna nova e só depois se remove a antiga.
