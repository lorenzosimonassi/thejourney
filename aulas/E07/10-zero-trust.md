---
topico: d110d99a3c30272b
menu: Zero Trust
titulo: Defesa em profundidade e Zero Trust
---
## O que focar

1. **"Nunca confie, sempre verifique."** A frase entrega a resposta.
2. **Microssegmentação** e **movimento lateral**.
3. **Defesa em profundidade:** várias camadas, sem garantia total.

## 1. Defesa em profundidade

**O que é:** **várias camadas** de proteção. Se uma falha, a próxima segura.

```text
Pessoas      treinamento
Física       crachá, câmeras
Perímetro    firewall, DMZ
Rede         segmentação, IPS
Máquina      EDR, atualizações
Aplicação    MFA, código seguro
Dados        criptografia, backup
```

> [!EXEMPLO]
> Um castelo: fosso, muralha, portão, guardas e cofre. Ninguém confia só no fosso.

> [!PEGADINHA]
> Não promete impedir **totalmente** os ataques. Alternativa com "impossibilitar" ou "eliminar" costuma estar errada.

## 2. Zero Trust

**O que é:** **ninguém** é confiável só por estar dentro da rede. Cada acesso é verificado.

| | **Perímetro** (antigo) | ***Zero Trust*** |
|---|---|---|
| Lema | "Dentro é confiável" | "**Nunca confie, sempre verifique**" |
| Verifica | Na entrada | **A cada acesso** |
| Acesso | Amplo | **Mínimo** e temporário |
| Invasor que entrou | Anda livremente | Fica **contido** |

Três princípios:
1. **Verificar sempre:** identidade, aparelho e contexto.
2. **Menor privilégio.**
3. **Supor que já houve invasão** (*assume breach*).

> [!PEGADINHA]
> *Zero Trust* é **estratégia**, não um produto. MFA, IAM e segmentação são **partes** dela.

## 3. Microssegmentação

**O que é:** dividir a rede em pedaços **muito pequenos**, até por aplicação, com regras próprias.

| | **VLAN e sub-rede** | **Microssegmentação** |
|---|---|---|
| Divide por | Setor ou local | **Carga de trabalho** |
| Regra baseada em | Endereço IP | **Identidade e contexto** |

Ela impede o **movimento lateral**, que é o invasor pular de uma máquina para outra.

> [!DECORE]
> Enunciado com "**movimento lateral**" → resposta com **microssegmentação**.

## 4. A arquitetura do NIST

**O que é:** a **NIST SP 800-207** descreve quem decide e quem aplica.

```text
              PDP (decide)
        Policy Engine + Policy Administrator
                    |
usuário  -->  PEP (aplica)  -->  recurso
```

| Componente | Papel |
|---|---|
| ***Policy Engine*** (PE) | **Decide** se concede |
| ***Policy Administrator*** (PA) | **Comunica** a decisão: abre ou fecha a sessão |
| ***Policy Enforcement Point*** (PEP) | **Aplica**: libera ou bloqueia |

> [!DECORE]
> P**D**P **d**ecide. P**E**P **e**xecuta.

## 5. Como se adota

**O que é:** um caminho por etapas, sem trocar tudo de uma vez.

1. **Mapear** usuários, aparelhos, dados e fluxos.
2. **MFA** forte e identidade única.
3. Verificar a **saúde do aparelho**.
4. **Segmentar** os recursos mais críticos.
5. **Monitorar** continuamente e ajustar.

> [!ATENCAO]
> Ter *firewall* e VPN não contradiz o *Zero Trust*. O erro é confiar **apenas** neles.

# Questões

### FCC 2025 | Prefeitura de São Paulo, Analista de Planejamento e Desenvolvimento Organizacional, TIC, questão 49

Para defender uma Prefeitura contra ataques cibernéticos, uma Analista decidiu executar ações aplicando o princípio de "nunca confiar, sempre verificar", visando proteger os dados sensíveis dos cidadãos e garantir a continuidade dos serviços públicos, mediante a implementação

(A) da autenticação multifator (MFA) para todos os funcionários.
(B) da divisão da rede em segmentos menores para limitar o movimento lateral.
(C) da *Zero Trust Architecture* (ZTA), estabelecendo um sistema de monitoramento contínuo para detectar atividades suspeitas.
(D) de um sistema de gerenciamento de identidade e acesso (IAM).
(E) de sessões de treinamento para todos os funcionários sobre as melhores práticas de segurança cibernética.
Gabarito: C
Comentário: a frase é o lema do *Zero Trust*. A, B e D são boas medidas, mas apenas **partes** dele.

### FGV 2026 | TJ-RJ, Analista Judiciário, Analista de Segurança da Informação, questão 55

Uma corretora de valores, especializada em serviços financeiros digitais, buscou a implementação do modelo Zero Trust após sofrer um ataque de ransomware que explorou credenciais de um colaborador remoto. Com o objetivo de evitar novos ataques nesse sentido e se adequar aos princípios do modelo, a ação alinhada com o processo a ser executado pela corretora é:

(A) utilizar firewalls tradicionais para proteger o perímetro da rede;
(B) permitir acesso irrestrito à rede interna para dispositivos autenticados;
(C) confiar em VPNs como única camada de segurança para usuários remotos;
(D) conceder acesso baseado em função, sem considerar contexto ou comportamento;
(E) implementar microssegmentação para isolar recursos críticos e limitar movimentos laterais.
Gabarito: E
Comentário: conter o invasor é a meta. A letra D parece boa, mas ignora o **contexto**, que o *Zero Trust* exige.

### FGV 2026 | TJ-RJ, Analista Judiciário, Analista de Segurança da Informação, questão 60

A equipe de segurança da informação do TJRJ está implementando uma nova rede, alinhada aos princípios do modelo Zero Trust. Para segmentar a nova rede de forma a isolar granularmente diferentes aplicações e ambientes, a equipe deve empregar uma técnica de segmentação avançada, que permita a definição de políticas de segurança específicas para cada carga de trabalho. Dentre as técnicas de segmentação disponíveis, a mais apropriada para a nova rede do TJRJ é:

(A) a segmentação de rede por sub-redes, com firewalls dedicados para cada segmento de carga de trabalho;
(B) a microssegmentação, implementando políticas de firewall baseadas em identidade e contexto da carga de trabalho;
(C) a segmentação de rede baseada em VLANs, criando túneis criptografados para isolar o tráfego de diferentes cargas de trabalho;
(D) a segmentação de rede por sub-redes, utilizando roteadores com listas de controle de acesso para restringir o tráfego de cada carga de trabalho;
(E) a segmentação de rede baseada em VLANs, utilizando um sistema de gerenciamento centralizado para aplicar políticas de segurança a várias cargas de trabalho.
Gabarito: B
Comentário: "por carga de trabalho" e "granular" levam à **microssegmentação**. As demais dividem por sub-rede ou VLAN, que é mais grosseiro.

### FGV 2026 | TJ-RJ, Analista Judiciário, Analista de Segurança da Informação, questão 50

A Política de Segurança da Informação (PSI) do Poder Judiciário do Estado do Rio de Janeiro tem como objetivo geral garantir a confidencialidade, integridade, disponibilidade e autenticidade das informações e dos recursos de tecnologia da informação, visando à proteção do patrimônio informacional e à continuidade dos serviços prestados. Para cumprir os preceitos da PSI, a Secretaria Geral de Tecnologia da Informação e Comunicações (SGTEC) implementou uma estratégia de segurança que compreende a utilização de defesa em profundidade. A defesa em profundidade se caracteriza por:

(A) eliminar controles de segurança redundantes;
(B) fornecer privilégios administrativos aos magistrados;
(C) automatizar todos os processos de segurança, eliminando a intervenção humana;
(D) implementar firewall, segmentação de rede, realização de cópias de segurança e monitoramento contínuo;
(E) aumentar a complexidade da rede, criando barreiras que impossibilitem totalmente qualquer tipo de ataque.
Gabarito: D
Comentário: várias camadas combinadas. A letra E exagera com "impossibilitem totalmente", e a A elimina a redundância, que é a **essência** do modelo.

### Inédita

Na arquitetura *Zero Trust* da NIST SP 800-207, o componente que fica entre o usuário e o recurso e **aplica** a decisão, liberando ou bloqueando a conexão, é o

(A) *Policy Enforcement Point*.
(B) *Policy Engine*.
(C) *Policy Administrator*.
(D) *Resource Owner*.
(E) *Certificate Authority*.
Gabarito: A
Comentário: *enforcement* é aplicar. O *Policy Engine* (B) decide, e o *Administrator* (C) comunica a decisão.

### Inédita

Um funcionário autenticado, dentro do prédio, tenta abrir o sistema de cadastro em um *notebook* sem atualizações há um ano. Segundo o *Zero Trust*, o acesso deve ser

(A) liberado, pois ele está na rede interna.
(B) liberado, pois a senha está correta.
(C) liberado por prazo indeterminado.
(D) avaliado também pelo estado do aparelho, podendo ser negado ou limitado.
(E) liberado se o *firewall* de borda estiver ativo.
Gabarito: D
Comentário: estar dentro não basta. Identidade **e** aparelho **e** contexto entram na decisão.
