# Plano de melhorias: 23/12/2026

Dados: Search Console de 22/09 a 21/12 ([dados-2026-12-23/](dados-2026-12-23/)),
comparado com o export de 03/12; leitura das 35 páginas do site; regras do
Manual Base 1.4 do Bem Citado. A etapa 1 foi feita no
mesmo dia, depois das respostas da Flávia (seção 5).

## 1. O Google derrubou o site?

**Até 21/12, os dados não mostram isso.** A queda é grande, mas se explica
pelo fim das provas e das aulas. A resposta firme depende de uma semana que
ainda não fechou (seção 6).

A atualização principal do Google foi de 02/12 a 18/12. Impressões por semana:

| Semana (ter a seg) | Cliques | Impressões | Posição | O que aconteceu |
|---|---|---|---|---|
| 27/10 a 02/11 | 6 | 965 | 7,5 | |
| 10/11 a 16/11 | 25 | 1.788 | 6,8 | |
| 17/11 a 23/11 | 39 | 3.363 | 6,4 | prova do Coltec em 22/11 |
| 24/11 a 30/11 | 51 | 4.262 | 6,6 | prova do CEFET-MG em 29/11 |
| 01/12 a 07/12 | 19 | 2.371 | 6,9 | começa a atualização |
| 08/12 a 14/12 | 17 | 2.588 | 6,8 | |
| 15/12 a 21/12 | 10 | 1.522 | 7,3 | fim das aulas; atualização acaba em 18/12 |

**A favor de "é calendário":**

1. **A queda está nas páginas de prova.** CEFET-MG tinha 5.397 impressões e 84
   cliques até 01/12; de 02 a 21/12 fez cerca de 570 a 720 impressões e 1 a 4
   cliques. O Coltec foi de 3.610 e 42 para cerca de 400 a 460 e 1 a 3.
2. **As páginas que vendem aula cresceram durante a atualização:**

| Página | Impressões por dia até 01/12 | De 02 a 21/12 | Posição |
|---|---|---|---|
| `/professor-particular-de-matematica` | ~7 | ~17 a 20 | 8,8 → 8,2 a 8,5 |
| `/blog/quanto-custa-aula-particular-matematica` | ~16 | ~28 a 35 | 8,0 → 7,5 a 7,7 |

   A primeira fez **10 dos 36 cliques** de 02 a 21/12, contra 17 de 202 no
   período anterior. É o melhor sinal da rodada.
3. **A parte de IA do Google caiu junto, não mais.** Foi 17% das impressões na
   semana de 24/11 e 19% na de 15/12.

**O que ainda preocupa:**

- As posições de CEFET-MG (6,4 → 7,2 a 7,8) e Coltec (5,9 → 6,7 a 7,0) pioraram.
  Pode ser a atualização ou só a mudança das buscas depois da prova.
- Alguns artigos genéricos também: "por que matemática parece difícil" (7,3 →
  8,3 a 8,5) e "conteúdos que mais caem no ENEM" (8,6 → 10 a 11). São poucas
  impressões.
- De 19 a 21/12 foram 347 impressões. Nos mesmos dias da semana, de 14 a 16/11
  (antes das provas), foram 775. Férias explicam parte; quanto, não se sabe.

**Como a conta foi feita:** os dois exports se sobrepõem, então o período de
02 a 21/12 sai por diferença, corrigido com os exports de setembro. Por isso
aparecem faixas. Não há série diária por página: a semana depois de 18/12 não
pode ser separada por página.

**O pico não volta em janeiro.** As buscas de CEFET-MG e Coltec 2027 acabaram.
Comparar janeiro com novembro vai parecer queda e não será.

## 2. O que encontrei no site

| # | Problema | Onde | Prova |
|---|---|---|---|
| A | **Texto vencido no ar** | Coltec | O primeiro parágrafo diz que as inscrições "vão até 8 de outubro" e que "quem começa agora tem cerca de nove semanas". A prova foi em 22/11. É a 2ª página do site em cliques |
| B | **Texto vencido no ar** | CEFET-MG | Diz que o resultado "sai em 10 de dezembro" e o final "em 15 de dezembro" |
| C | **Página não responde a quem chega** | Recuperação | Virou a mais vista em dezembro (~2.700 impressões, 17 cliques, 0,6%), mas abre com "setembro e outubro" e plano de 8 semanas. As buscas são de quem tem dias: "eu tenho até dia 10 (...) da pra recuperar?" |
| D | **Seis páginas quase iguais** | Pré-cálculo, Cálculo I, II e III, Estatística, GAAL | 69% a 72% do texto igual. O limite do nosso manual é 50%. Juntas, somam 41 impressões em 3 meses. É o maior risco diante das regras do Google contra página em série |
| E | **Título principal com palavras grudadas** | As mesmas seis | O código entrega "Aula particular deCálculo I." |
| F | **Quase nenhuma prova própria** | Site todo | A única foto é o retrato da Taciane, que passou por ajuste de IA. Não há foto de aula, lousa, vídeo nem exercício resolvido por ela |
| G | **O convite chega tarde nos artigos** | 20 artigos | No celular, o primeiro convite dentro do texto do Coltec está a 89% da página, e é genérico: "Gostou do texto?". Antes dele só há o botão do topo e o flutuante |
| H | **Não sabemos se alguém vira aluno** | Medição | O analytics não está ligado (nenhum script no ar) e a planilha de conversas nunca veio |
| I | Artigos que se sobrepõem | 4 para pais, 3 de ENEM mais a página de serviço | "Meu filho não aprende", "8 sinais" e "como ajudar seu filho" somam 101 impressões em 3 meses |

**O que está certo e não deve ser mexido:** endereço único, redirecionamentos,
sitemap, datas, robôs liberados, dados estruturados sem nota inventada, preço
igual em todo lugar. `npm run check` passa sem erros.

As buscas do tipo "hushed algebra near me" (e outras em inglês, sem sentido) são
ruído. Não pedem ação.

## 3. O plano

**Feito em 23/12 (itens 1 a 5 e parte do 17):** Coltec, CEFET-MG e Colégio Militar sem
texto vencido (este último foi achado pela regra nova); títulos das seis páginas
do superior sem palavras grudadas; `llms.txt`; regras `data-vencida` e
`h1-grudado`; 1º ao 5º ano na home, `/sobre`, reforço, professor particular e
artigo de preço. No CEFET-MG, os dias de matrícula e da lista de espera ficaram
de fora: o site da Copeve não respondeu.

Ordem: corrigir o que está errado, medir, provar que existe uma professora de
verdade e só depois pensar em página nova. **Nenhuma página nova até a leitura
de fevereiro.**

### Etapa 1: até 30/12, erros de fato

Correção de fato não precisa esperar a leitura da atualização (Manual 9.8).
**Títulos e descrições não mudam nesta etapa.**

| # | O que fazer | Quem |
|---|---|---|
| 1 | Coltec: trocar a abertura e o plano para depois da prova. Incluir o resultado final previsto no edital (11/12) e um plano para quem presta a próxima, contado em semanas antes da prova e sem data fixa | Claude |
| 2 | CEFET-MG: passar as datas para o passado e incluir matrícula e lista de espera, **depois de conferir na Copeve**. Fonte secundária: confirmação de interesse até 29/01, matrícula de 25 a 29/01, 2ª chamada em 02/02. O site da Copeve estava fora do ar em 23/12 | Claude; Flávia confere |
| 3 | Corrigir o título principal grudado nas seis páginas do superior | Claude |
| 4 | `llms.txt`: tirar "plano de preparação até 22/11/2026" do Coltec | Claude |
| 5 | Criar a regra `data-vencida` no `npm run check`. O problema já apareceu em cinco artigos; sem trava, volta | Claude |
| 6 | Pedir indexação de Coltec e CEFET-MG depois de publicar | Flávia |

### Etapa 2: até 10/01, enxergar o aluno

| # | O que fazer | Quem |
|---|---|---|
| 7 | Ligar o Cloudflare Web Analytics e me mandar o `token`. Sem cookie, sem aviso na tela. Ele mostra visitas por página; para contar cliques no WhatsApp será preciso outra solução | Flávia, ~5 min |
| 8 | Planilha de conversas desde novembro: data, frase com que a pessoa chegou, assunto, fez diagnóstica, virou aluno. Aproximado serve | Taciane |
| 9 | Colocar um convite no meio dos cinco artigos com mais visitas, com a situação do leitor. Exemplo no CEFET-MG: "Mande a prova corrigida. Em 30 minutos eu digo quais lacunas fechar antes do 1º ano". Mesma frase de WhatsApp da página | Claude |

### Etapa 3: de 05/01 a 31/01, prova própria

É o que mais protege da atualização de janeiro. **Depende da Taciane: cerca de 2
horas, uma vez só.**

| # | Material | Onde entra |
|---|---|---|
| 10 | 3 fotos simples de celular, sem filtro nem IA: a lousa digital numa aula, o caderno de erros, ela trabalhando. Sem rosto de aluno | Professor particular, aula online, `/sobre` |
| 11 | 1 vídeo de 60 a 90 segundos: "como é a aula diagnóstica" | Professor particular, home |
| 12 | 6 exercícios resolvidos à mão, um por matéria do superior, com o erro que o aluno mais comete | As seis páginas do superior |
| 13 | Áudio de 5 minutos: "o que eu digo a quem tem uma semana para a recuperação" | Artigo de recuperação |

Com esse material:

| # | O que fazer | Meta |
|---|---|---|
| 14 | **Seis páginas do superior:** tirar os blocos repetidos (depoimentos, dúvidas comuns e "outras matérias" ficam só na página geral) e incluir o exercício de cada uma | Menos de 50% de texto igual, de preferência menos de 30% |
| 15 | Trazer a regra `pagina-parecida` do Bem Citado: aviso em 30%, erro em 50%. Só depois do item 14, senão o `check` trava | Regra ativa |
| 16 | **Recuperação (feito em 23/12):** reescrever para qualquer época, com quatro caminhos: tenho 3 dias, 1 semana, 1 mês, 2 meses. Trocar o título, que promete "8 semanas" | Taxa de clique acima de 0,6% na próxima temporada |
| 17 | **Preço:** responder "valor aula particular 1º ao 5º ano" (16 impressões em dezembro, busca nova). Trocar "2026" por "2027" só se os preços do mercado forem conferidos de novo | Sair de 0,25% de cliques |
| 18 | **Professor particular:** foto, vídeo e o passo a passo da primeira aula. Não mexer no título: a página está subindo | Manter a posição e passar de 3% de cliques |

### Etapa 4: fevereiro e março, volta às aulas

| Quando | O que fazer |
|---|---|
| 01 a 05/02 | **Ciclo 3**, com a leitura de IA. Conferir se os três fatos errados sumiram |
| Até 15/02 | GAAL e Cálculo 1 revisados para o começo do semestre da UFMG (data a confirmar no calendário oficial). "gaal" foi a busca de maior volume de 02 a 21/12: 83 impressões, posição 7,4 |
| Fevereiro | Decidir sobre os artigos do item I: juntar com redirecionamento só se continuarem parados. Nada de apagar em massa |
| Março | Coltec, CEFET-MG e Colégio Militar para a próxima seleção, **nas mesmas páginas**. O ano no título só muda quando houver edital |

### Fora do site

O perfil do Google é a porta de "perto de mim". Em 03/10 ele não aparecia no Maps
e a verificação por vídeo parecia pendente. **Em 23/12 a Flávia
informou que ele está verificado.** Próximo passo: repetir as três buscas de 03/10 no
Maps e pedir avaliação às famílias atuais.

## 4. O que não fazer

- Não trocar títulos agora por causa da queda.
- Não criar página por ano escolar, bairro ou variação de busca.
- Não trocar "2026" por "2027" em massa na virada.
- Não apagar artigos em massa.
- Não escrever mais FAQ para "ganhar IA": o destaque de FAQ saiu do Google em
  maio de 2026.

## 5. Decisões da Flávia

**Respostas de 23/12:** preço do superior: R$ 60 (confirmado e publicado); atende do 1º ao 5º ano: sim; perfil do Google verificado: sim.

Os R$ 60 só foram publicados depois da confirmação, porque ficavam abaixo dos R$ 80 do fundamental e
médio, e o artigo de preço diz que o superior custa mais (R$ 80 a R$ 140 no
mercado). Valem nas sete páginas do
superior, no artigo de preço, no JSON-LD e no `llms.txt`.

1. **Preço do ensino superior.** Sem ele, as seis páginas terminam em "o valor sai
   depois". Se a linha não for prioridade em 2027, a alternativa ao item 14 é
   juntar as seis na página geral. **Recomendo manter e diferenciar:** são
   disciplinas diferentes, e o anunciante paga caro por esses termos.
2. **A Taciane atende do 1º ao 5º ano?** A home diz "6º ano até o 3º do médio",
   mas o artigo de recuperação orienta 4º e 5º ano. Isso define o item 17.
3. **Quantos alunos novos cabem na agenda em fevereiro?** É o teto de tudo.

**Mudança de 23/12:** o preço do fundamental e médio voltou de R$ 80 para R$ 60, por
decisão da Flávia. O do superior
foi confirmado em seguida e publicado no mesmo valor, R$ 60.

## 6. Como saber se foi o Google

**Primeira leitura, a partir de 28/12.** No Search Console, Desempenho, exportar
duas vezes:

1. Comparar **19 a 25/12** com **25/11 a 01/12**, sem filtro.
2. A mesma comparação com filtro de página "não corresponde à regex":
   `cefet|coltec|militar|enem|recuperacao`. **É este que responde**, porque tira
   as páginas que caem por calendário.

| Se, no export 2 | Leitura | Ação |
|---|---|---|
| A posição ficar parecida (até 2 lugares) | Férias | Seguir o plano |
| A posição cair muito em várias páginas | A atualização pesou | Etapa 3 vem primeiro; reler as que caíram com as 9 perguntas do Manual 6.8 |

O Natal baixa as impressões: **olhar a posição, não o volume.**

**Segunda leitura, no Ciclo 3.** O Google anunciou outra atualização para
janeiro, sem dia. Se ela estiver em andamento, esperar uma semana depois do fim
antes de concluir. Correção de erro continua normal.

## 7. O que este plano não sabe

- Quantas conversas e alunos o site trouxe desde outubro.
- Quantas das 35 páginas estão indexadas: o relatório de Indexação não veio.
- Que busca leva a qual página: o cruzamento não foi exportado.
- Se o perfil do Google, já verificado, aparece no Maps.

## Fontes

- [Painel de atualizações do Google](https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history) e
  [Search Engine Land, fim da atualização de dezembro](https://searchengineland.com/google-december-2026-core-update-rollout-is-now-complete-504537)
- [Google, regras contra conteúdo em escala](https://developers.google.com/search/docs/essentials/spam-policies)
- Edital Coltec 1944/2026, Anexo I ([cópia](https://www.blogdovestibular.com/wp-content/uploads/2026/09/edital-coltec-ufmg-2027.pdf))
- [Datas do CEFET-MG 2027, fonte secundária](https://www.spesedu.com.br/cefet-mg-tecnico-2027)
- Manual Base 1.4 e padrão v2, seção 11, no repositório do Bem Citado
