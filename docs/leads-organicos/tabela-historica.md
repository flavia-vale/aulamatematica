# Tabela histórica

Uma linha por rodada, uma coluna vazia esperando a próxima. É o formato inteiro
do acompanhamento — não crie outro relatório.

**Convenção de contagem, fixada e imutável:** todos os números vêm da **soma da
aba "Países"** do Search Console, período de 12 meses. O painel-resumo mostra
número diferente porque inclui linhas sem país atribuído. Misturar as duas entre
meses transforma a série em ficção.

| Métrica | Ciclo 0 (linha de base) | Ciclo 1 | Ciclo 2 | Próximo |
|---|---|---|---|---|
| Cliques | — | 12 | **202** | |
| Impressões | — | 835 | **15.470** | |
| Taxa de clique | — | 1,44% | 1,31% | |
| Posição média | — | 9,1 | 6,8 | |
| **Consultas distintas** | — | **46** | **216** | |
| Páginas com impressão | — | 24 de 33 | 35 de 35² | |
| Páginas indexadas / total | 0 / 12 | 27 / 33 | não coletado | |
| Conversas no WhatsApp | — | 1 | não informado | |
| Conversas → diagnóstica | — | não informado | | |
| Diagnóstica → pagante | — | não informado | | |
| Superfícies de IA que citam (de 4) | 0 | 2 de 2 medidas¹ | 0 de 1 por nome; site é fonte em 4 de 11³ | |

¹ Ciclo 1 mediu só ChatGPT e Google Visão geral por IA; Gemini e Perplexity
ficaram de fora por decisão da dona do projeto. O Ciclo 0 mediu as quatro.

**Ciclo 1 (2026-10-03):** período de 12 meses no Search Console, que na
prática cobre 03/09 a 29/09. Soma da aba Países. Páginas indexadas pela
Cobertura de 20/09, última data do export; o total de 33 exclui `/404`.
Detalhe em [relatorio-ciclo-1-2026-10-03.md](relatorio-ciclo-1-2026-10-03.md).

² Mais a página de BH, que tem 340 impressões e 6 cliques e hoje responde 301.
O total de URLs no sitemap é 35.

³ Gemini pela API com busca ligada (uma superfície, linha de base própria),
fora da série de interface. Detalhe em
[dados-2026-12-03/README.md](dados-2026-12-03/README.md).

**Ciclo 2 (2026-12-03):** 03/09 a 01/12, soma da aba Países. Relatório em
[relatorio-ciclo-2-2026-12-03.md](relatorio-ciclo-2-2026-12-03.md). Os números
do Ciclo 2 cobrem o acumulado desde 03/09 e os do Ciclo 1 cobriam 03/09 a
29/09: a comparação é de acumulado, não de mês contra mês.

Ciclo 0 está vazio porque o Search Console ainda não foi verificado — e o
histórico dele **não é retroativo**. Cada dia sem verificar é um dia de dado
que não existirá nunca.

## Como ler esta tabela

**A linha que mais importa é "consultas distintas".** É quantas buscas
diferentes trazem alguém até o site. No projeto de origem ela quadruplicou
enquanto o número de páginas quase não mudou — as mesmas páginas passaram a
responder mais perguntas.

**Taxa de clique caindo enquanto tudo mais sobe não é piora.** É o site passando
a aparecer em muito mais buscas, inclusive onde não é a melhor resposta. No
projeto de origem a CTR caiu de 3,63% para 3,07% enquanto os cliques iam de 40
para 177. Olhar a CTR isolada teria produzido a conclusão oposta e errada.
