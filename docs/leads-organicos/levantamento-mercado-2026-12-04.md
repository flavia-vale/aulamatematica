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

**Lacuna que continua aberta:** não há medição de sazonalidade de dezembro a
março. Toda afirmação de calendário abaixo é **hipótese**. A coleta no Trends
por biblioteca foi bloqueada nesta sessão; ver "O que falta" no fim.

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
| 2 | **Recuperação e volta às aulas (jan–mar)** como frente sazonal | autocompletar por série; artigo já na pos. 5,9 | demanda de dependência e recuperação de verão existe em dez–fev | médio: 1–2 artigos por série | impressão e conversa de jan a mar |
| 3 | **Cálculo 1 no início do semestre (fev–mar)** | frases próprias no autocompletar; `calculo-1-ufmg-puc-minas` com 139 impr. e 4 cliques (2,88%) | início de semestre UFMG/PUC concentra a busca | baixo: o artigo e a página já existem | idem |
| 4 | **Admissão 2027 (CEFET, Coltec, Colégio Militar) como ativo de longo prazo** | 130 de 202 cliques; os três artigos têm resultado, edital e "próxima edição" | a demanda volta quando o edital sair; o ativo é o artigo que já ranqueia | quase zero agora, manter atualizado | impressão a partir de edital |
| 5 | **Deixar de investir em material gratuito** (`matemática 6 ano exercícios`, `como estudar matemática sozinho`) | autocompletar: pdf/gratuito; SC: 3 cliques em 155 impr. | volume alto sem intenção | — | confirma linha congelada |
| 6 | **Fora do site**: ficha do Google e indicação | `plano-maquina-de-alunos-2026-10-09.md` | o gargalo é o clique/confiança, não o conteúdo | depende da dona | conversa por impressão |

Frente 1 é a primeira porque é a única com dado de campo atual: posição já
conquistada, clique zero. As frentes 2 e 3 dependem da sazonalidade que ainda
não foi medida: antes de escrever artigo novo, medir (ver abaixo).

Regra do projeto: título e descrição **só mudam com dado do Search Console**; a
frente 1 tem o dado, e a decisão de mudar é da Flávia (o risco declarado é o
mesmo dos relatórios anteriores: uma amostra de 30 dias).

## 4. O que falta para decidir 2 e 3 (e como obter)

1. **Série mensal de 5 anos no Trends** para `recuperação de matemática`,
   `aula particular de matemática`, `cálculo 1`, `prova de recuperação`, com
   Brasil e MG. A coleta por `pytrends` foi bloqueada pelo classificador de
   permissões desta sessão (instalação de pacote); nada foi contornado.
   Alternativa sem instalação: a Flávia exporta no próprio Trends (5 anos,
   Brasil, uma consulta por vez, CSV) e coloca em `dados-2026-12-04/trends/`.
2. **Planejador de Palavras-chave com as sementes abaixo**, exportado com a
   coluna mensal marcada (os exports de 09/10 vieram sem ela).
   Sementes: `recuperação de matemática`, `aula particular de cálculo`,
   `aula de matemática online`, `reforço escolar matemática`,
   `quanto custa aula particular de matemática`.
3. **Cobertura (índice)** do Search Console e a planilha de conversas do
   WhatsApp: sem elas não dá para medir lead real por frente.

## 5. O que esta rodada não prova

- O autocompletar não traz volume; a ordem das sugestões não é ranking de busca.
- 202 cliques e 216 consultas visíveis: amostra pequena, e as consultas
  anonimizadas escondem a maior parte do clique.
- O calendário de dezembro a março é hipótese: é o que se sabe de calendário
  escolar e universitário, não o que se mediu neste site.
