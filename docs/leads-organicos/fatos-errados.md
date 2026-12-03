# Registro de fatos errados (Manual Base 9.3)

Cada fato errado que uma IA diz sobre a Taciane vira uma linha. A linha só
sai depois de **duas rodadas seguidas** com a IA dizendo o certo.

| # | O que a IA disse | IA / consulta / data | Fonte que ela citou | Correção feita | No ar desde | Situação |
|---|---|---|---|---|---|---|
| 1 | Oferece aula **presencial** em BH e região, "em domicílio ou local público, raio de até 20 km" | Gemini (API, busca ligada) · `como contratar aula particular de matemática com a Taciane Andrade` · 03/12/2026 | Cinco usos de `aulasdematematicabh.com.br`; página não identificada (o Gemini devolve redirecionamento) | Páginas, JSON-LD e `llms.txt` dizem "não há aula presencial" desde 18/11; regra `presencial-encerrado` impede a volta | 18/11/2026 | **Aberto** (rodada 1 de 2). Externos que ainda dizem presencial e R$ 50: Superprof e Perfil do Google, com a dona do projeto |
