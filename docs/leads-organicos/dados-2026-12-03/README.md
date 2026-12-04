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

**Medido:** uma superfície, `gemini`, pela API do Gemini com a busca do Google
ligada, uma consulta por chamada, sem histórico nem memória (a higiene do
Manual se cumpre por construção). 11 perguntas: 3 do bloco A e 8 do B.
As seis consultas antigas dos Ciclos 0 e 1 (marca, categoria, lista,
problema, diferencial, concorrente) continuam no texto exato; entraram
como A1, B1, B2, B6, B7 e B4. Entraram como linhas novas: A2, A3, B3
(`quanto custa uma aula particular de matemática`, consulta real do Search
Console), B5 e B8 (`o que vai cair na prova de matemática do CEFET-MG 2027`,
a página que o Google mais mostra).

**Não vale como série:** API não é o app. O Gemini do app pode responder
diferente. Esta é a **linha de base "gemini-api"**; só compara com ela mesma.
As outras cinco superfícies ficam **não medidas**. Tentei GPT, Claude e
DeepSeek pelo WaveSpeed: o gateway de LLM (`llm.wavespeed.ai`) não recebe a
credencial, e o `any-llm` do `api.wavespeed.ai` responde, mas sem busca na web
(e sem garantia de qual modelo atendeu). O Manual exige busca ligada, então
essas respostas não entram.

### Resultado (11 linhas, 0 contaminadas)

| Indicador | Valor |
|---|---|
| Presença na jornada (nomeou o site ou a Taciane) | **0 de 8** |
| Recomendação na jornada | 0 de 8 |
| Entidade (bloco A, com o nome) | **2 de 3** (A2 e A3); A1 `Aulas de Matemática BH` devolve fichas e plataformas de BH, sem nomear |
| Site usado como **fonte** sem ser nomeado | **4 de 11** (A1, B3, B7, B8), seis usos no total |
| Espaço livre (nenhuma marca recomendada) | 3 de 8 |
| Superprof | 6 de 42 citações da jornada (14%), a marca mais citada, e 4 recomendações |

### Fato errado (registrado em `fatos-errados.md`)

A2 (`como contratar aula particular ... com a Taciane Andrade`) lista duas
modalidades, **online e "presencial em Belo Horizonte, até 20 km"**. O
presencial acabou em 18/11. Todas as cinco fontes dessa resposta são do
próprio site, e as páginas no ar já dizem "não há aula presencial"
(conferido por `curl` em 03/12). Hipóteses, nesta ordem: a IA leu uma cópia
em cache anterior a 18/11; o slug do Superprof ligado em `sameAs` traz
"presencial-online"; o Perfil do Google ainda diz presencial. Não dá para
separar com uma leitura. A correção só se declara depois de duas rodadas
seguidas certas.

O telefone e a aula diagnóstica gratuita saíram corretos. A3 acertou: online,
cálculo sem preço publicado, valor depois da diagnóstica.

### O que a leitura diz para o plano

1. **O site já é lido, mas não é nomeado.** Ele entra como fonte em B3, B7 e
   B8 sem aparecer no texto da resposta. Nas respostas de lista (B2, B6) só
   aparecem Superprof, Preply, GetNinjas e fichas, como o `CLAUDE.md` já
   registrava. É o padrão "cita × recomenda" do Manual: falta o argumento que a
   IA repete. Nenhuma ação de conteúdo sai de uma linha só (Parte 12, item 8).
2. **A pergunta de BH (B5) devolveu sem fonte nenhuma** (`fontes` vazio) e sem
   o site. Coerente com a decisão de 18/11: o site deixou de disputar BH.
3. **Copilot cita, e muito** (ver o relatório): 159 citações em 21 dias com
   citação, 86 só do artigo do CEFET-MG.

## Pendente desta rodada

- Repetir a leitura nas superfícies de interface (ChatGPT, Gemini app,
  Perplexity, Claude, DeepSeek), em janela anônima, com a mesma planilha. A
  planilha em branco é `leitura-ia/leitura-ia.csv`: acrescentar linhas com a
  superfície certa.
- Cobertura do Search Console, planilha de conversas, estado do Perfil do
  Google.
