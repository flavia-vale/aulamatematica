# Registro de fatos errados (Manual Base 9.3)

Cada fato errado que uma IA diz sobre a Taciane vira uma linha. A linha só
sai depois de **duas rodadas seguidas** com a IA dizendo o certo.

| # | O que a IA disse | IA / consulta / data | Fonte que ela citou | Correção feita | No ar desde | Situação |
|---|---|---|---|---|---|---|
| 1 | Oferece aula **presencial** em BH, "em domicílio ou local público, raio de até 20 km" | Gemini (API) A2 · ChatGPT (API) A1, A2, B5, B7 · 03 e 04/12/2026 | `aulasdematematicabh.com.br`, página exata não identificada | Páginas, JSON-LD e `llms.txt` dizem "não há aula presencial" desde 18/11; regra `presencial-encerrado` impede a volta | 18/11/2026 | **Aberto** (rodada 1 de 2) |
| 2 | Aula online a **R$ 60** (e presencial a R$ 70), o preço de outubro | ChatGPT (API) A1, B5, B7 · 04/12/2026 | `aulasdematematicabh.com.br/` | Preço de R$ 80 em todas as páginas, JSON-LD e `llms.txt` desde 18/11; regra `preco-divergente` | 18/11/2026 | **Aberto** (rodada 1 de 2) |
| 3 | O site informa **R$ 80 por aula de Cálculo I** | ChatGPT (API) A3 · 04/12/2026 | `/aula-particular-de-calculo-1`, `/`, `/professor-particular-de-matematica` | Ensino superior sem valor publicado; `llms.txt` já diz para não aplicar os R$ 80. A IA inferiu da home | — | **Aberto** (rodada 1 de 2) |

Hipótese comum às três linhas: a ferramenta de busca guarda uma cópia anterior a
18/11 (a página no ar está certa, conferida por `curl` em 03 e 04/12). Externos que
ainda dizem presencial e R$ 50: Superprof e Perfil do Google, com a dona do projeto.
