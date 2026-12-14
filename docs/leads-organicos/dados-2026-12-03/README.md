# Rodada de dados de 03/12/2026 (Ciclo 2)

Método: Manual Base 9.2 (Search Console) e 9.3 (leitura de IA). Período do
Search Console: 03/09 a 01/12/2026 (3 meses; o site começou a ser medido em
03/09, então o recorte equivale ao acumulado). Contas pela soma da aba Países.

## O que há nesta pasta

| Pasta | Conteúdo |
|---|---|
| `search-console-site/` | Google, busca na web: Consultas, Páginas, Países, Dispositivos, Gráfico, Filtros |
| `search-console-ia-site/` | Google, a parte da busca com recursos de IA (Páginas, Países, Dispositivos, Gráfico) |
| `bing/` | Bing Webmaster: palavras-chave, páginas, países, dispositivos, série diária e **citações do Copilot** (`AIPerformanceOverviewStats`, `AIPageStatsReport`) |
| `leitura-ia/` | Leitura de IA no formato do Manual: `leitura-ia.csv` (validada por `npm run leitura-ia` do Bem Citado) e `gemini-respostas-brutas.json` (texto e fontes de cada resposta) |

Não vieram: relatório de Indexação (Cobertura), planilha de conversas do
WhatsApp, estado do Perfil do Google. Sem eles `pendencias-indexacao.md` não
foi atualizada e as perguntas 5 e 6 ficaram sem resposta.

## Leitura de IA: o que foi medido e o que não vale

**Medido:** duas superfícies por API, 11 perguntas cada (3 do bloco A, 8 do B),
uma consulta por chamada, sem histórico nem memória (a higiene do Manual se
cumpre por construção). 22 linhas, nenhuma contaminada.

| Superfície na planilha | Como foi consultada |
|---|---|
| `gemini` | `gemini-3.5-flash` pela API do Gemini, com a busca do Google (`googleSearch`) |
| `chatgpt` | `openai/gpt-5.4-mini` pelo gateway de LLM do WaveSpeed, com a ferramenta `web_search_preview` e uma instrução de sistema para sempre pesquisar (sem ela, a busca só disparava em 4 de 11 consultas, e sem busca a linha não vale) |

As seis consultas antigas dos Ciclos 0 e 1 continuam com o texto exato (A1, B1,
B2, B4, B6, B7). Linhas novas: A2, A3, B3 (`quanto custa uma aula particular de
matemática`, consulta real do Search Console), B5 e B8 (`o que vai cair na prova
de matemática do CEFET-MG 2027`, a página que o Google mais mostra). A
extração das colunas (citou, marcas, tom, fato errado) foi feita por um modelo
(`gemini-3.5-flash-lite`, temperatura 0); conferi à mão os textos dos fatos
errados e corrigi uma linha (ChatGPT A3). As respostas completas estão nos dois
`*-respostas-brutas.json`.

**Não vale como série de interface.** API não é o app: o ChatGPT e o Gemini dos
aplicativos podem responder diferente, e a instrução de sistema do GPT não
existe no app. Esta é a **linha de base "API"**; compara só com ela mesma. Faltam
Perplexity, Google IA, Claude e DeepSeek (não medidos). Os modelos do WaveSpeed
fora o GPT mini não têm busca na web e ficaram de fora.

### Resultado

| Indicador | Valor |
|---|---|
| Presença na jornada (nomeou a Taciane ou o site) | **2 de 16**: ChatGPT 2 de 8 (B5 e B7), Gemini 0 de 8 |
| Recomendação na jornada | 0 de 16 |
| Entidade (bloco A, com o nome) | 5 de 6 (ChatGPT 3 de 3, Gemini 2 de 3) |
| Site usado como **fonte** | 14 usos (Gemini 6, ChatGPT 8); a Superprof tem 11 |
| Perguntas em que a Taciane não aparece em nenhuma superfície | B1, B2, B3, B4, B6, B8 |
| Participação nas citações (jornada) | Superprof 15%; a Taciane 3% |
| **Fatos errados** | **6 de 22 respostas** (Gemini 1, ChatGPT 5) |

### Fatos errados (registrados em `fatos-errados.md`)

As duas IAs citam o próprio site como fonte e **repetem dados de antes de 18/11**:

- **Presencial e raio de 20 km:** Gemini A2; ChatGPT A2 ("Presencial em Belo
  Horizonte e região, num raio de até 20 km"), A1, B5 e B7 ("online e presencial").
- **Preço de R$ 60 online e R$ 70 presencial** (o preço de outubro): ChatGPT A1, B5 e B7.
- **R$ 80 aplicado ao Cálculo I:** ChatGPT A3. A página de Cálculo I não traz
  preço, e o `llms.txt` pede explicitamente para não aplicar os R$ 80 ao ensino
  superior. A IA inferiu da home e de `/professor-particular-de-matematica`.

A página no ar está certa: conferi por `curl` (nenhum "raio de", "presencial"
só como "não há", R$ 80) e os robôs de busca recebem o mesmo HTML. O defeito
está na **cópia que a ferramenta de busca guarda**. Hipóteses, não separáveis
com esta leitura: índice do Bing/Google anterior a 18/11 (o ChatGPT usa o índice
do Bing); `llms.txt` lido antes da mudança; Superprof e Perfil do Google, que
ainda dizem presencial e R$ 50, ocupando o mesmo espaço.

### O que a leitura diz para o plano

1. **O site já é lido e citado, mas com a versão velha.** Isso muda a prioridade:
   antes de pensar em conteúdo novo para as perguntas em aberto, fazer o Bing e o
   Google relerem as páginas de 18/11.
2. **Na pergunta de lista (B2, B6) só aparecem Superprof, Preply, GetNinjas e
   fichas**, como o `CLAUDE.md` já registrava. Nenhuma ação de conteúdo sai de uma
   linha só (Parte 12, item 8).
3. **B5 (BH):** o ChatGPT cita a Taciane como "online ou presencial", ou seja,
   coloca o site de volta no jogo de BH com dado vencido.
4. **Copilot cita, e muito:** 159 citações no Bing (ver o relatório), 86 do artigo
   do CEFET-MG.

## Pendente desta rodada

- Repetir a leitura nas superfícies de interface (ChatGPT, Gemini app,
  Perplexity, Google IA, Claude, DeepSeek), em janela anônima, com a mesma planilha. A
  planilha em branco é `leitura-ia/leitura-ia.csv`: acrescentar linhas com a
  superfície certa.
- Cobertura do Search Console, planilha de conversas, estado do Perfil do
  Google.
