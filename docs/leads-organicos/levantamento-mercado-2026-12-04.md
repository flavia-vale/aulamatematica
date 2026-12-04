# Levantamento de mercado — onde atacar depois do ENEM e do Coltec (04/12/2026)

Pergunta: encerrada a temporada de admissão e de ENEM, onde o site pode
conseguir mais conversas com famílias e alunos? Método: Manual Base 2.2 (N1,
dado antes de estratégia). Fontes desta rodada e o que cada uma pode afirmar:

| Fonte | Data | O que prova | O que não prova |
|---|---|---|---|
| Search Console, 3 meses (`dados-2026-12-03/`) | 03/12 | o que o site já aparece fazendo | demanda que o site não captura |
| Autocompletar do Google, 30 sementes (`dados-2026-12-04/autocompletar-2026-12-04.json`) | 04/12 | frase real e variações que existem | volume (ordem de sugestão não é volume) |
| Planejador e Trends de 09/10 | 09/10 | volume anual e intenção | sazonalidade: os exports vieram sem série mensal e o Trends achatado pelo ENCCEJA |
| Leitura de IA (Gemini e GPT mini, API) | 03/12 | o que as IAs repetem do site | série comparável com a interface |

**Lacuna que continuava aberta:** sazonalidade de dezembro a março. As
afirmações de calendário da seção 3 são hipótese; a seção 4 testa as duas. Atualização do mesmo dia: a Flávia
exportou o Trends de 5 anos; ver seções 4 e 5.

## 1. O que o Search Console diz (3 meses, 15.470 impressões, 202 cliques)

- **Admissão deu 130 dos 202 cliques** (dois artigos: CEFET-MG 84, Coltec 42).
  É demanda com data que acabou. Em consultas, o bloco de admissão tem 682
  impressões nas consultas visíveis; os 202 cliques de página superam os 10
  de consulta porque o Google anonimiza a maioria das consultas.
- **Contratação direta é o bloco que sobra:** 43 consultas, 396 impressões
  visíveis, 5 cliques. Posição 8–10 em `aula particular de matematica`
  (123 impressões, 2 cliques), `professor particular de matemática` (46 + 11).
- **Preço:** 17 consultas, 121 impressões, zero clique, posição 8–10
  (`quanto custa uma aula particular de matemática` 40 impr., pos. 9,05).
  O artigo `quanto-custa-aula-particular-matematica` tem 1.407 impressões, pos.
  7,97 e **4 cliques (0,28%)**: é a maior página sem clique do site.
- **Recuperação:** `recuperacao-de-matematica-fim-do-ano` tem 1.139 impressões,
  pos. 5,93, **6 cliques (0,53%)**. Posição boa, clique fraco: o problema é o
  que aparece no resultado (título e descrição), não o ranking.
- **Superior:** 14 consultas, 132 impressões, 1 clique. `gaal` 45 impressões
  pos. 7,8; `gaal matemática` 38. Volume baixo, como previsto; o artigo
  `gaal-ufmg-por-que-reprova-como-estudar` tem 623 impressões e 4 cliques.
- **`reforço escolar matemática` e `reforço de matemática` estão na posição 53–54**
  (13 e 26 impressões): a página de reforço (`/reforco-escolar-matematica`,
  pos. 25) não compete no termo principal.
- **Ruído a ignorar:** `aula particular matematica bh` (43 impressões, pos. 36):
  termo BH sem volume e sem página que o atenda desde 18/11 (decisão da dona do
  projeto: só online). Não é falha.

## 2. O que o autocompletar acrescenta (frase real, sem volume)

Lido nas 30 sementes. Só entra o que muda uma decisão.

- **Quem compra digita preço e "online"**: `aula particular de matemática valor`,
  `... perto de mim`, `... online`, `... ensino fundamental`, `... ensino médio`.
  `quanto custa uma hora de aula particular de matemática` e
  `quanto cobrar aula particular de matemática` (esta última é do professor,
  não do comprador: não é lead).
- **Recuperação e reforço vêm por série**: `recuperação de matemática 5/6/7/9 ano`,
  `prova de recuperação matemática 7/8/5 ano`, `reforço escolar matemática 5/6/7/8 ano`.
  Muitos pedem `pdf` ou `gratuito`: é busca por material. Os sem "pdf" e com
  série são o gancho de contratação.
- **Cálculo tem frase própria**: `aula particular de calculo 1/2/3`,
  `... diferencial e integral`, `aula de cálculo 1 engenharia`,
  `aula de reforço calculo 1`. Para `gaal`, `álgebra linear` e `pré-cálculo` o
  autocompletar quase não devolve nada: volume mínimo, confirma o que já se
  media.
- **`professor particular de matemática` + cidade** (rj, curitiba, porto
  alegre, bh): o termo regional puxa. O site não tem página para isso e o
  CLAUDE.md já derrubou "página por cidade" para o modelo online; fica
  registrado como evidência de intenção local, não como ação.
- **Série escolar domina o resto**: `matemática 6 ano`, `matemática 9 ano`
  geram só `exercícios`, `pdf`, `resumo`: material gratuito, mesmo achado do
  `atividades de matemática` (50.000 buscas, intenção baixa).
- `prova de matemática colégio militar 6 ano` aparece: a próxima rodada de
  admissão tem demanda por série, não só por colégio.

## 3. Frentes candidatas (ordem por evidência, não por volume)

| # | Frente | Evidência | Hipótese declarada | Custo | O que mede |
|---|---|---|---|---|---|
| 1 | **Converter o que já está na posição 6–8 e não clica**: `quanto-custa...` (1.407 impr.), `recuperacao...fim-do-ano` (1.139 impr.), `professor-particular...` (17 cliques/561 impr.) | SC 03/12: posição ≤ 8, CTR 0,3–0,5% | título/descrição fracos para o clique, não o ranking | baixo: título e descrição de 2 páginas | clique/impressão em 30 dias |
| 2 | ~~Recuperação em jan–mar~~ → **recuperação até ~20/12** (Trends: janeiro e fevereiro zero) | autocompletar por série; artigo na pos. 5,9; pico de dezembro 5 anos seguidos | a janela é agora, não em janeiro | baixo: título e descrição do artigo existente | clique/impressão até 20/12 |
| 3 | **Cálculo 1** (demanda contínua, sem pico) | frases próprias no autocompletar; artigo com 139 impr. e 4 cliques (2,88%); Trends plano | não há janela; vale pelo nível estável | baixo | conversa por impressão |
| 4 | **Admissão 2027 (CEFET, Coltec, Colégio Militar) como ativo de longo prazo** | 130 de 202 cliques; os três artigos têm resultado, edital e "próxima edição" | a demanda volta quando o edital sair; o ativo é o artigo que já ranqueia | quase zero agora, manter atualizado | impressão a partir de edital |
| 5 | **Deixar de investir em material gratuito** (`matemática 6 ano exercícios`, `como estudar matemática sozinho`) | autocompletar: pdf/gratuito; SC: 3 cliques em 155 impr. | volume alto sem intenção | — | confirma linha congelada |
| 6 | **Fora do site**: ficha do Google e indicação | `plano-maquina-de-alunos-2026-10-09.md` | o gargalo é o clique/confiança, não o conteúdo | depende da dona | conversa por impressão |

Frente 1 é a primeira porque é a única com dado de campo atual: posição já
conquistada, clique zero. A sazonalidade foi medida na seção 4: a frente 2 virou
urgente (janela até ~20/12) e a 3 perdeu o pico.

Regra do projeto: título e descrição **só mudam com dado do Search Console**; a
frente 1 tem o dado, e a decisão de mudar é da Flávia (o risco declarado é o
mesmo dos relatórios anteriores: uma amostra de 30 dias).

## 4. Trends de 5 anos (exportado pela Flávia em 04/12, `dados-2026-12-04/upload/`)

Uma consulta com os três termos juntos, Brasil, 04/12/2021 a 04/12/2026, série
semanal. Limite do método: o Trends normaliza os três pelo maior (`cálculo 1`),
então `recuperação` e `aula particular` aparecem em escala 0–35 e com muitos
zeros. Serve para o **formato** do calendário, não para volume.

| Termo | Formato da série | Leitura |
|---|---|---|
| `recuperação de matemática` | Pico em dezembro **todo ano**: semanas de 04–11/12 valem 23–34, novembro 6–11, e **janeiro e fevereiro zero** (2022 a 2026) | A janela é de 25/11 a ~20/12 e **está aberta agora**. A hipótese de recuperação em janeiro e fevereiro **foi derrubada** |
| `aula particular de matemática` | Praticamente zero em todas as semanas (máx. 11, uma vez em 02/2026) | Termo genérico quase invisível ao lado de `cálculo 1`: confirma o piso já medido |
| `cálculo 1` | Contínuo: 47–100 em todos os meses; janeiro 47, março 100, setembro 99, novembro 98, dezembro 57. Média das últimas 52 semanas 69 contra 62 nas 52 anteriores | **Sem sazonalidade forte.** Demanda de base, levemente acima do ano anterior, com leve queda em dez–jan |

Termos relacionados (Top):
- `recuperação de matemática`: `prova de matemática`, `prova de recuperação`,
  `avaliação de recuperação`, `atividade de matemática`. É busca por prova e
  material; `como passar na recuperação de matemática` sobe 110%.
- `aula particular de matemática`: `professor particular de matemática` e
  `professor de matemática` (100), `aula particular de matematica` (47). O
  resto são enunciados de exercício colados na busca: ruído.
- `cálculo 1`: `cálculo 1 pdf` (96), `cálculo stewart`, `james stewart`,
  `integral`, `limite`. Quem busca quer livro e material, não professor. O
  resto também é enunciado de exercício.

## 5. O que muda nas frentes (por causa do Trends)

- **Frente 2 passa de "recuperação em jan–mar" a "recuperação agora".** A janela
  fecha por volta de 20/12. O artigo `recuperacao-de-matematica-fim-do-ano` está
  na posição 5,9 com 0,53% de clique: se título e descrição forem mudados, é
  nesta semana e na próxima. Depois de 20/12 a mudança fica para o ano seguinte
  (a série mostra que o pico se repete).
- **Frente 3 (Cálculo 1 em fev–mar) perde a premissa de pico.** A demanda é
  contínua, então não há urgência de calendário; o argumento a favor é só o
  nível estável. Mantém prioridade baixa e custo baixo.
- O Trends não mede o que o Search Console mostra: ranquear em `cálculo 1 pdf`
  traria visita de material, não lead. Meta de cálculo continua sendo a
  consulta de contratação (`aula particular de cálculo`), de volume pequeno.

## 6. O que ainda falta

1. **Planejador com a coluna mensal** (sementes: `recuperação de matemática`,
   `aula particular de cálculo`, `aula de matemática online`, `reforço escolar
   matemática`, `quanto custa aula particular de matemática`). Dá o volume que
   o Trends não dá.
2. **Trends de `recuperação de matemática` sozinho**, para tirar a escala do
   `cálculo 1` e confirmar o pico de dezembro.
3. **Cobertura (índice)** do Search Console e a planilha de conversas do
   WhatsApp: sem elas não dá para medir lead real por frente.

## 7. O que esta rodada não prova

- O autocompletar não traz volume; a ordem das sugestões não é ranking de busca.
- 202 cliques e 216 consultas visíveis: amostra pequena, e as consultas
  anonimizadas escondem a maior parte do clique.
- O Trends mede interesse relativo, normalizado pelo maior termo da consulta.
