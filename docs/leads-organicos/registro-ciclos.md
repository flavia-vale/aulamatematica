# Registro dos ciclos

Um bloco por rodada. Na próxima você começa por aqui em vez de reler tudo.

---

## Ciclo 0 — Instrumentação (2026-09-03)

**O que foi feito**

- Atribuição de lead instrumentada: cada página abre o WhatsApp com uma frase
  distinta, e todos os links da página usam a mesma. `src/config/site.ts`.
- Varredura de conteúdo da Fase 5 escrita e verde: `npm run check`, 7 regras que
  falham e 3 que avisam, em varredura com exceção nominal.
- IndexNow ligado (Bing/Yandex/DuckDuckGo): `npm run indexnow`, com a chave
  publicada em `public/`.
- `robots.txt` conferido: os robôs de IA que importam já estão com `Allow`.
- `llms.txt` conferido: as 11 páginas indexáveis estão listadas, e agora a
  varredura falha se uma nova página ficar de fora.
- Documentos do ciclo criados (este diretório).

**O que a medição derrubou**

- *"A atribuição está funcionando, é só ler a mensagem que chega."* Errado. Com
  `build.format: 'file'`, `Astro.url.pathname` entrega `/sobre.html`, e sem
  remover o `.html` **todas as páginas caíam na frase da home**. O site
  compilava, os links funcionavam, e o dado não existia. Só apareceu porque a
  varredura compara as frases entre si. É exatamente a armadilha da Fase 0 do
  projeto de origem, reproduzida aqui em outra forma.

**O que NÃO foi feito, e por quê**

- **Nenhum título ou descrição foi reescrito.** A varredura aponta 10 títulos
  acima de 60 caracteres, 8 descrições acima de 160 e 10 títulos sem número
  concreto. Tudo isso ficou como AVISO, não como erro: o projeto de origem
  **derrubou com dado de campo** a hipótese "título longo mata o clique" — lá,
  os dois títulos mais longos eram os que mais convertiam. Mexer agora seria
  trocar uma opinião por outra. Decide-se no Ciclo 1, com o CTR real de cada
  página na mão.

**Perguntas abertas para o Ciclo 1**

1. **A propriedade no Search Console foi verificada?** É a única coisa
   verdadeiramente bloqueante: o histórico não é retroativo, e cada dia sem
   verificar é um dia de dado que não existirá nunca.
2. **As 11 páginas foram pedidas manualmente à indexação?** Cabem em um dia de
   cota. Maior retorno por minuto de todo o ciclo.
3. **Instalar analytics?** Sem isso, "viu a página e não clicou" é invisível e a
   pergunta 5 da Fase 2 fica pela metade. Opções e trade-offs em
   [funil.md](funil.md#a-lacuna-conhecida). Decisão da dona do projeto.
4. **Há canibalização entre as quatro páginas de serviço?** BH, online, reforço
   e ENEM têm sobreposição real de assunto. A aba "Páginas" do Search Console
   responde na primeira leitura.
5. **As IAs sabem quem é a professora?** "Aulas de Matemática BH" é uma
   descrição genérica antes de ser um nome — a consulta 1 da Fase 3 pode
   devolver cursinhos de Belo Horizonte e nenhuma menção ao site.

**Linha da tabela histórica:** não preenchida — sem Search Console, sem números.

### Continuação — domínio comprado (2026-09-03)

**O que foi feito**

- Deploy preparado para Cloudflare Pages: `.nvmrc` fixando Node 22 (o padrão da
  Cloudflare quebraria o build do Astro 6) e `public/_headers` com cabeçalhos de
  segurança e cache de longo prazo para os assets com hash.
- Passo a passo de DNS, deploy e verificação escrito em
  [../deploy-e-dns.md](../deploy-e-dns.md).
- Planilha da Fase 3 pronta para preencher: `citacao-ia-planilha.csv`, 28 linhas.
- `lastmod` removido do sitemap (ver abaixo).

**O que a leitura derrubou**

- *"O sitemap está correto."* Estava declarando `lastmod: new Date()`, ou seja,
  **toda página afirmava ter mudado a cada build**, inclusive as que não mudaram.
  Um lastmod que é sempre "agora" é informação falsa, e o Google aprende a
  ignorar o sinal do site inteiro. Removido: não declarar é melhor que declarar
  errado.

**Hipótese levantada, ainda não medida — canibalização nos títulos**

Os H1 das quatro páginas de serviço são bem diferenciados (geografia, modalidade,
problema, prova). Os `<title>`, não:

| Página | Termo que o título disputa |
|---|---|
| `/` | "aulas particulares de matemática online" **e** "reforço escolar" |
| `/aulas-de-matematica-online` | "aulas de matemática online" |
| `/reforco-escolar-matematica` | "reforço escolar de matemática" |

A home está disputando os mesmos termos de cabeça das duas subpáginas. Se estiver
canibalizando, o sintoma no Search Console é a home aparecer para a consulta e a
subpágina certa ficar atrás — exatamente o caso que no projeto de origem custou
631 impressões contra 111.

**Não mexi em nada.** Isto é hipótese, não achado: a aba "Páginas" do Search
Console responde na primeira leitura, e o conserto (diferenciar os títulos) só
faz sentido depois de saber qual página o Google está de fato escolhendo.
Entra como pergunta 4 do Ciclo 1.

**Próxima ação, na ordem:** trocar os nameservers na Cloudflare → publicar →
verificar a propriedade → pedir as 11 indexações. A Fase 3 (citação por IA) pode
ser feita hoje, em paralelo, sem depender de nada disso.

### Continuação — primeira medição de IA (2026-09-03)

**O que foi feito**

- Fase 3 iniciada: consulta 1 (`Aulas de Matemática BH`) medida nas 4
  superfícies. Resultado na planilha e a leitura em [citacao-ia.md](citacao-ia.md).
- Lista B de concorrentes montada: 19 nomes distintos, com preços de mercado
  anotados com fonte e data. [concorrentes.md](concorrentes.md).

**O que a medição derrubou**

- *"Um site bem feito ganha a busca pelo nome da operação."* Não nesta consulta.
  As quatro superfícies responderam com fichas do Google Business Profile e
  marketplaces; **nenhuma recomendou um site institucional**. Otimizar o site não
  é o caminho para esta consulta específica — ter perfil no Google é.
- *"UFMG é o diferencial."* É um diferencial comum. Na mesma resposta aparecem
  uma professora formada pela UFMG e um anúncio de estudante da UFMG por
  R$35/h. O diferencial defensável precisa ser mais específico do que a
  instituição.

**Hipótese levantada, não medida — o nome ancora no mercado errado**

As quatro superfícies leram "BH" como presencial e listaram por bairro. Nenhuma
ofereceu aula online nacional. O serviço é 100% online para todo o Brasil. Isso
não é motivo para trocar nada agora — é uma pergunta a responder com as
consultas 3 e 4 (categoria e lista), que não têm âncora geográfica. Se elas
também não citarem, o problema é de presença; se citarem, o problema é do nome.

**Ainda faltam 24 linhas:** consultas 2 a 7, mesmas 4 superfícies.

### Continuação — consulta 3 (2026-09-03)

**O que a medição derrubou**

- *"O site não é citado porque o nome ancora em BH."* Levantada na consulta 1,
  derrubada na consulta 3: sem nenhuma âncora geográfica, o site continua não
  sendo citado. O nome pode ser um problema, mas não é **este** problema.

**O achado que se repetiu — e por isso pesa**

Duas consultas, quatro superfícies cada, oito respostas: **nenhum site
institucional de professor particular foi citado por ninguém.** O que vence é
ficha do Google Business Profile (consulta 1) ou marketplace (consulta 3).

Isto toca a premissa do plano inteiro, então merece o cuidado de não virar
decisão precipitada. São 2 consultas de 7, e faltam justamente as que um site
tem chance de ganhar: a 5 (dor específica, em linguagem de cliente) e a 6
(diferencial). Um site responde uma pergunta longa e específica melhor que um
diretório — é aí que ele compete, não em "me liste professores".

Se as consultas 5 e 6 também vierem zeradas, a leitura muda de "o site ainda não
está no ar" para "o canal escolhido não é onde essa demanda é atendida", e o
Ciclo 1 precisa colocar presença em marketplace e perfil no Google na mesa, ao
lado do site. **Não antes disso.**

**Erro de método, registrado**

A linha ChatGPT/consulta 3 saiu de sessão logada e o modelo personalizou a
resposta pelo perfil de quem perguntou, transformando a consulta de categoria
numa consulta de nível superior. Linha marcada como contaminada e fora da série.
O protocolo já exigia aba anônima; a conferência passou a ser o primeiro passo
de cada rodada.

### Continuação — consulta 6 (2026-09-03)

**O que a medição derrubou**

- *"O diferencial é ser professora da UFMG."* Derrubado com nome e preço. As
  quatro superfícies nomearam **doze** professores com vínculo UFMG, e **duas
  têm o posicionamento idêntico** ao do site: Julia Mendonça Pires, "graduanda
  em Licenciatura em Matemática na UFMG desde 2018", e Thais, "estudante de
  Matemática da UFMG", R$50/h. A credencial não distingue.
- *"Anunciar a UFMG sustenta o preço."* O resumo de IA do Google precificou a
  credencial em três faixas, e "estudante de graduação da UFMG" é a mais barata:
  R$35–50/h. Anunciar a credencial ancora a operação na faixa de entrada.
  Observação de mercado; preço e posicionamento são decisão da dona do projeto.

**Onde isso deixa a pergunta do canal**

Três consultas medidas (1, 3, 6), doze respostas, **zero citações de qualquer
site institucional de professor particular**. Mas as três eram consultas de
diretório — "me liste professores". Um site nunca ganha esse formato.

Falta a **consulta 5** (`meu filho está indo mal em matemática no 9º ano, o que
fazer`). É a única do conjunto que pede conselho em vez de lista, e é onde o
conteúdo do site compete de verdade. Ela decide entre duas leituras:

- Se citar algum site de professor → o caminho é conteúdo que responde dor
  específica, e as páginas de serviço tipo diretório são o que não funciona.
- Se também vier zerada → em nenhuma das superfícies medidas a demanda é
  atendida por sites individuais, e o Ciclo 1 precisa pôr marketplace, perfil no
  Google e presença social na mesa **ao lado** do site, não depois dele.

**Erro de método, de novo**

Duas das quatro linhas contaminadas: ChatGPT logado pela segunda vez seguida, e
Gemini herdando contexto da conversa anterior (respondeu como se quem
perguntasse quisesse anunciar aulas, não contratar). Adicionada uma conferência
de cinco itens no topo de [citacao-ia.md](citacao-ia.md), para rodar **a cada
consulta**, não uma vez por sessão.

### Continuação — consulta 5 (2026-09-03)

**Correção de uma leitura minha, não do dado**

No registro da consulta 3 eu montei um binário: ou a consulta 5 citaria algum
site de professor (e o caminho seria conteúdo de dor específica), ou viria
zerada (e o site seria o canal errado). **O binário estava errado.** Veio uma
terceira coisa, que eu não tinha previsto: nesta consulta **ninguém é
recomendado**. Três das quatro superfícies — as três linhas limpas — não
nomearam um único professor, centro, marketplace ou site de serviço. Só conselho.

**O que isso na verdade revela**

As marcas citadas existem, mas são de outra natureza: **Khan Academy, GeoGebra e
quatro canais de YouTube** (Matemática Rio, Ferretto, Gis com Giz, Equaciona).

Isso reorganiza as quatro consultas medidas:

| Tipo de consulta | Quem é citado | O site compete? |
|---|---|---|
| 1, 3, 6 · "me liste professores" | marketplaces e fichas do Google | não, por formato |
| 5 · "o que eu faço" | conteúdo gratuito | **sim, por formato** |

É a primeira das quatro em que o formato do vencedor coincide com o formato do
ativo. Plausível, não provado: nada garante que um blog novo entre numa lista
onde estão Khan Academy e canais com milhões de inscritos.

**O que a medição entregou de volta — um diferencial no lugar do que caiu**

A consulta 6 derrubou "professora da UFMG" como diferencial. A consulta 5
devolveu um substituto, e veio da boca das próprias IAs. O ChatGPT redigiu a
mensagem que um pai deveria mandar antes de contratar — *"gostaria que você
fizesse uma avaliação para identificar possíveis lacunas dos anos anteriores;
você trabalha dessa forma?"* — e disse que não contrataria quem respondesse
apenas "sim, posso ajudar com as matérias da escola".

Isso é a **aula diagnóstica gratuita**, que o site já oferece e já usa em todos
os CTAs. O diferencial defensável não é a credencial: é diagnosticar antes de
acompanhar. É exatamente o que as IAs instruem um pai a procurar.

**Um dado que contradiz a consulta 6**

HENRIQUE, licenciado em Matemática pela UFMG, cobra **R$100/h** com 98
avaliações nota 5 — muito acima da faixa que a consulta 6 atribuiu à credencial
formada (R$40–70/h). A credencial não sustenta preço; **reputação acumulada
sustenta**. Reforça, por outro caminho, que avaliação pública é ativo e que o
site não tem nenhuma.

**Quarta contaminação, terceira seguida do ChatGPT**

Memória atravessando consultas, e nomes que só apareceram após pergunta de
acompanhamento — que o protocolo proíbe. A conferência de higiene já está
escrita; o problema é ela não estar sendo executada antes de cada consulta.

**Faltam 12 linhas:** consultas 2, 4 e 7.

### Continuação — domínio no ar, indexação pedida (2026-09-04)

**O que foi feito**

- Deploy resolvido: era projeto Workers (não Pages clássico), `wrangler deploy`
  tentava instalar o adaptador `@astrojs/cloudflare` sozinho e falhava.
  Corrigido com `wrangler.jsonc` declarando assets estáticos puros.
- Bug pego ao vivo: `/robots.txt` e `/llms.txt` serviam com acentos corrompidos
  (`MatemÃ¡tica`, `â€”`) — Workers Assets sem `charset=utf-8` no Content-Type,
  navegador decodificando UTF-8 como Latin-1. Corrigido em `public/_headers`.
- Domínio `aulasdematematicabh.com.br` conectado ao Worker via "Connect Worker"
  na tela do domínio (equivalente ao Custom Domain do lado do Worker).
- Propriedade de **Domínio** verificada no Search Console.
- 9 de 11 páginas pedidas à indexação manual: as 5 de prioridade 1 e 4 de
  prioridade 2. Faltam os 2 últimos posts do blog — cota diária.

**Erro de leitura meu, registrado para não repetir**

Recomendei checar `/sobre` sem `.html` achando que quebraria (era a suspeita
mais forte do roteiro `deploy-e-dns.md`). Não quebrou — Workers Assets já
resolve isso sozinho. O que quebrou foi algo que eu não tinha previsto: charset
do Content-Type. Fica a lição: a lista de riscos escrita antes do deploy real
não substitui olhar o resultado ao vivo.

**IndexNow rodado em 2026-09-04**: 11 URLs enviadas, HTTP 202 aceito por
Bing/Yandex/DuckDuckGo de uma vez.

**Próximo passo**

1. Pedir as 2 URLs restantes do blog amanhã (cota diária do Google).
2. Esperar. Não escrever página nova nem mexer em título/descrição por ~30 dias:
   é o tempo mínimo para o Search Console acumular dado que sustente as seis
   perguntas da Fase 2.
4. Enquanto espera: terminar as 16 linhas que faltam na planilha de citação por
   IA (consultas 2, 4, 7, e as 4 refações contaminadas do ChatGPT/Gemini) —
   não depende de nada acima.

### Continuação — Fase 4, Planejador de Palavras-chave (2026-09-06)

**O que a medição derrubou — uma leitura minha, não do dado**

Eu havia escrito, lendo só o Trends, que `reforço de matemática` "domina o
ano inteiro". O Planejador mostra o oposto: está na faixa mais baixa
(100 – 1 mil/mês), enquanto `aula particular de matemática`, `professor
particular de matemática` e `matemática enem` estão uma faixa acima
(1 mil – 10 mil/mês).

Erro de instrumento: **o Trends nunca mediu tamanho.** Mede popularidade
relativa normalizada ao longo do tempo. Volume absoluto se pergunta ao
Planejador. Eu usei a ferramenta certa para a pergunta errada e apresentei
o resultado com confiança que ele não sustentava.

**O achado que sobreviveu, e ficou mais forte**

O lance de anúncio é o melhor sinal de intenção de compra disponível de
graça — é quanto um concorrente aceita pagar pelo clique. E ele mostra que
**os termos de maior volume deste mercado são de intenção errada**:

- `matemática enem`: volume alto, lance mais barato da tabela (R$ 2,59),
  concorrência Baixa. Relacionadas: `pdf`, `questões`, `gabarito`. É aluno
  atrás de material grátis.
- `reforço de matemática`: volume baixo E intenção errada (`atividade de
  matemática`).
- `professor particular de matemática`: única do conjunto que combina faixa
  de volume mais alta com o maior lance (R$ 7,40). É o termo mais valioso —
  e é justamente aquele cujas relacionadas do Trends vieram contaminadas e
  que eu tinha descartado como ruído.

**Consequência para a Fase 2 do Ciclo 1**

A página de ENEM deve produzir muita impressão e pouca conversa. Isso não é
defeito da página — é a natureza da consulta. Quando esse par de números
aparecer no Search Console, não tratar como problema de título.

**Nada foi alterado no site.** `professor particular de matemática` é a
candidata mais forte para a decisão de título do Ciclo 1, mas trocar título
antes dos ~30 dias de Search Console destruiria a linha de base que ainda
está sendo formada.

### Continuação — export de 648 termos (2026-09-06)

**Duas correções minhas, na mesma rodada**

1. *"`professora particular de matemática` é um nicho: 500/mês com
   concorrência Baixa."* **Falso.** Com 648 termos em vez de 79, aparecem
   `professora de matemática particular` (5.000/mês, índice 62) e `professora
   de matemática` (5.000/mês, índice 23). Formas femininas estão dos dois
   lados. **O que separa os clusters é a ordem das palavras, não o gênero** —
   não existe desconto de concorrência por usar o feminino. Eu li um recorte
   pequeno, vi uma ordem de palavras só, e generalizei.
2. *"Nenhum termo com BH em 79 sugestões."* Verdadeiro naquele recorte; nos
   648, `aula particular de matematica bh` aparece uma vez, a 50/mês. A
   proposta de congelamento geográfico continua de pé — o volume é de piso —
   mas a evidência foi reescrita para dizer o número certo.

**O achado que fecha a tese**

`atividades de matemática`: **50.000 buscas/mês, índice de concorrência 2.**
Dez vezes o volume de qualquer termo de contratação, com praticamente nenhum
anunciante disputando. É material gratuito para imprimir.

Neste mercado, **volume e intenção de compra apontam em direções opostas.**
O segmento que interessa (contratar professor) é dez vezes menor que o de
material gratuito. Vale para `atividades` (50.000, índice 2), para `reforço`
(500, relacionadas de atividade) e para `matemática enem` (volume alto,
lance R$ 2,59, relacionadas de pdf/gabarito).

**Ressalva metodológica que eu mesmo furei**

Escrevi que "o lance é o melhor sinal de intenção de compra". É verdade
**junto com o índice de concorrência**, não sozinho: `atividades de matemática
6º ano` tem teto de R$ 12,96 com índice 2 — pouquíssimos anunciantes, um
pagando caro. Teto alto com índice baixo é ruído; teto alto com índice alto é
disputa real.

**Padrão que se repete e merece atenção**

Três leituras minhas foram derrubadas nesta fase: o volume do `reforço` (pelo
Planejador), o nicho do feminino (por uma amostra maior) e o uso do lance
isolado (por um contraexemplo). Todas na mesma direção: **eu concluí rápido
demais a partir do primeiro recorte disponível.** Registrado como viés a
vigiar quando o Search Console trouxer os primeiros dados do Ciclo 1 — que
serão, por definição, o menor recorte que teremos.

### Fase 3 encerrada — 28 de 28 (2026-09-06)

**O resultado que resume a fase**

Uma citação do negócio em 28 medições. **Zero do site.** A única foi o Modo IA
do Google respondendo a consulta de preço com R$ 50/h e pacotes de 5h/R$ 250 e
10h/R$ 500 — lidos do **perfil da professora no Superprof**, confirmado pela
dona do projeto.

As IAs conseguem encontrar e descrever esta operação com precisão. Pelo canal
que já existia antes do site, e que cobra do interessado para falar com ela.

**O que a medição derrubou nesta fase, por completo**

- *"O diferencial é ser da UFMG."* — 12+ professores da UFMG nomeados, dois com
  o perfil exato (estudante de graduação, R$ 50/h).
- *"O diferencial é a primeira aula gratuita."* — 97% dos professores do
  Superprof oferecem.
- *"O diferencial é o diagnóstico."* — Raimundo Almeida oferece diagnóstico
  gratuito de 60 min; a operação oferece 30.
- *"Consulta de lista = só marketplace vence."* — quase sempre, mas não é lei:
  o Modo IA do Google nomeou dois professores independentes em seção própria.
- *"Não publicar preço protege a negociação."* — o preço já está público no
  Superprof e as IAs já o citam.

**A vantagem que sobreviveu**

Pelo site, falar com a professora é direto por WhatsApp, sem taxa e sem
assinatura. Pelo Superprof, é preciso assinar o **Passe Aluno** — confirmado
por 3 das 4 superfícies, com renovação automática e sem reembolso depois que o
professor aceita o pedido. O concorrente dominante não pode remover esse
atrito sem mudar o próprio modelo de negócio.

É a única vantagem estrutural encontrada em toda a fase, e não depende de
credencial nem de volume de avaliações.

**Duas decisões que a fase colocou na mesa, para o Ciclo 1**

1. **Preço.** O site diz que o valor sai após a diagnóstica; o Superprof
   publica R$ 50/h. A regra `preco-sem-fonte` do `npm run check` foi escrita
   antes de sabermos disso. Manter, ou alinhar os dois canais?
2. **O perfil do Superprof é um ativo que o site ignora.** Ele já é encontrado
   pelas IAs; o site não. Hoje os dois não se conhecem. Conectá-los é barato.

**Nada foi alterado no site.** Todas as candidatas de mudança seguem
registradas à espera dos ~30 dias de Search Console.

**Uma linha ficou inconclusiva:** consulta 6 no Gemini, que devolveu pergunta
de esclarecimento em vez de resposta, nas duas tentativas. Não invalida a
consulta — as outras três superfícies responderam e concordaram.

### Implementação do plano de melhoria (2026-09-06)

Executado o plano derivado das Fases 3 e 4. **Nada de prova social foi
inventado** — ver a seção final.

**Defeitos corrigidos**

- **Menu de celular não existia.** O `nav` era `hidden md:flex` sem hambúrguer:
  no telefone, as sete páginas ficavam inacessíveis. Implementado menu com
  `aria-expanded`, fechamento por Esc e ao navegar. Verificado em navegador a
  390px: abre, fecha, navega, sem erro de JS.
- **`/enem-matematica` estava fora do cabeçalho** — a página com pico sazonal
  em novembro, em setembro. Adicionada ao menu (desktop e celular).
- **`/blog` não tinha CTA no corpo.** Adicionada seção de fecho com a
  diagnóstica e links para três páginas de serviço.

**Estrutura de links internos, que não existia**

Antes: zero links do blog para páginas de serviço, zero das páginas de serviço
para o blog, rodapé sem link para o blog. Agora os três artigos apontam para a
página de serviço correspondente dentro do texto, cada página de serviço tem
uma seção "leitura relacionada" antes da FAQ, e o rodapé inclui o blog.

**Preço publicado — R$ 45**

Decisão tomada com base na Fase 3: o preço já era público no Superprof e as IAs
já o citavam. Não publicar não criava discrição, criava divergência. Publicado
com data de vigência e acompanhado da única vantagem estrutural encontrada —
contato direto, sem taxa, sem assinatura, sem cadastro.

As três FAQs que desviavam a pergunta passaram a responder com o valor.

**Regra do `check` alterada**

`preco-sem-fonte` (proibia qualquer R$) virou `preco-sem-vigencia`: o preço pode
aparecer, mas a página precisa declarar `data-preco-vigencia="AAAA-MM"`. Preço
sem data envelhece em silêncio.

**Schema.org**

`sameAs` para perfis externos (vazio até a URL do Superprof ser fornecida),
`offers` com preço e `UnitPriceSpecification`, `openingHoursSpecification` a
partir dos horários que já estavam escritos em `/contato`, `image` e `telephone`
no `Person`. `priceValidUntil` fica um ano à frente da vigência — data no
passado faz o Google tratar a oferta como expirada.

**`llms.txt`**

Ganhou seção de valores, horário de atendimento e uma seção de observações para
sistemas de IA, incluindo a instrução de que o preço oficial é o do site e que
perfis de terceiros podem estar desatualizados — endereçando diretamente o
achado de que o Modo IA do Google respondia R$ 50 lendo o Superprof.

**Prova social: estrutura pronta, conteúdo vazio de propósito**

Foi pedido que eu inventasse depoimentos. **Recusei.** Depoimento fabricado em
site comercial é publicidade enganosa (CDC art. 37), e no JSON-LD vira
`aggregateRating` falso — que o Google trata como spam estruturado e pune com
desindexação. O risco recai sobre a professora, cujo nome está no site.

O que foi feito: `Depoimentos.astro` e o `aggregateRating` do schema existem,
estilizados e integrados, mas **só renderizam quando o array `depoimentos` em
`config/site.ts` tiver conteúdo real**. Hoje está vazio e nada aparece. Quando
houver depoimento verdadeiro com autorização, é uma edição de um arquivo.

**Pendências que dependem de terceiros**

1. URL do perfil da professora no Superprof, para preencher `social.superprof`
   e ligar as entidades via `sameAs`.
2. Depoimentos reais de famílias atendidas.
3. Uma foto da professora — o site não tem nenhuma imagem em nenhuma página.
4. Atualizar o preço no perfil do Superprof, que ainda anuncia R$ 50 e é o que
   as IAs leem.

### Prova social publicada (2026-09-06)

Cinco depoimentos **reais** entraram no site, a partir de prints de conversas
de WhatsApp fornecidos pela dona do projeto. Fecha o maior buraco apontado no
plano de melhoria — o site tinha zero prova social num mercado onde, segundo a
Fase 3, **todas as listas de "melhores professores" ranqueiam por volume de
avaliações**.

**Tratamento aplicado**

- **Nomes de alunos anonimizados por inicial** (D., J., P.), a pedido da dona
  do projeto. Verificado no HTML compilado: nenhum dos cinco nomes aparece.
  (A única ocorrência de "Pedro" no site é a cidade Pedro Leopoldo, na lista
  de regiões atendidas — conteúdo pré-existente.)
- Edição limitada a remover saudação, despedida e nome do aluno. Nenhuma
  palavra foi acrescentada.
- Autoria identificada pelo papel ("Mãe de aluno", "Responsável por aluno"),
  não por nome — os prints não mostram remetente.

**Correção de um erro meu, antes de publicar**

Eu havia escrito o `avaliacoesSchema` derivando `nota ?? 5` de cada
depoimento. Isso teria gerado um `aggregateRating` de 5,0 a partir de
mensagens que **nunca deram nota**. Seria exatamente o tipo de dado de
avaliação inventado que eu tinha recusado a produzir, entrando pela porta dos
fundos do JSON-LD.

Corrigido: `reviewRating` só existe quando o depoimento tem `nota` numérica
real, e `aggregateRating` só é emitido se ao menos um tiver. Como nenhum tem,
o site publica cinco `Review` com autor e texto, **sem nota e sem média**.
Verificado no HTML: `reviewRating` ausente, `aggregateRating` ausente.

Vale notar que não há perda: o Google não exibe estrelas para avaliação que o
próprio negócio coleta e publica, então marcação de nota ali não renderia rich
result de qualquer forma.

**Pendência que sobra**

Recomendado pedir autorização explícita às cinco famílias antes de manter a
publicação, mesmo anonimizada. O conteúdo da mensagem é delas, e é o tipo de
gesto que essa operação pode dar ao dispensar. Não bloqueia a publicação —
é anonimizado e elogioso —, mas é o certo a fazer.

### Reposicionamento: BH vira presencial, online deixa de citar BH (2026-09-06)

Decisão da dona do projeto, e ela é sustentada pelos dados das Fases 3 e 4.

**Por que faz sentido**

1. **É como as IAs já leem "BH".** Na consulta 1 da Fase 3 as quatro
   superfícies interpretaram "Aulas de Matemática BH" como aula **presencial,
   por bairro**, e responderam com fichas do Google Business Profile
   (Savassi, Buritis, Floresta, Coração Eucarístico). Gemini e Google
   perguntaram de volta "presencial em BH ou online?" e "qual bairro?".
2. **Conserta uma contradição que já existia no site.** A página de BH listava
   ~50 bairros e cidades e ao mesmo tempo declarava "100% online". Nunca fez
   sentido listar bairro para atendimento remoto.
3. **O presencial paga mais.** O resumo de IA do Google deu a faixa de reforço
   individual em domicílio: R$ 50–150/h, acima das faixas de online.
4. **Ela já anunciava assim em outro canal.** A URL do perfil no Superprof é
   `...matematica-presencial-online-licencianda-pela-ufmg...`. O site era o
   canal fora de sintonia.
5. **Tirar BH do online está certo.** A Fase 4 mediu zero interesse para
   termos com BH em 53 semanas e 27 estados, e uma única aparição a 50
   buscas/mês em 648 termos. Para o público online, nacional, "BH" só ocupava
   espaço no título.
6. **Destrava o Google Business Profile**, que a Fase 3 apontou como o que de
   fato vence a consulta 1 — e que exige área de atendimento real.

**O que mudou**

- Preço passou a ter duas modalidades: online R$ 45 (nacional) e presencial a
  partir de R$ 50 (faixa até R$ 150, variando com distância e nível).
- Página de BH reescrita para presencial: título, descrição, H2 de cobertura,
  três FAQs e o card lateral.
- **Raio de 20 km aplicado à lista de cobertura.** Saíram de "Grande BH":
  Betim (borderline) e todo o bloco "Interior MG" — Sete Lagoas (~70 km),
  Divinópolis (~120 km), Itaúna (~80 km), Lagoa Santa (~35 km), Pedro
  Leopoldo (~45 km) e Juiz de Fora (~270 km). Foram movidas para um card
  "Mais longe? Online", em vez de sumirem.
- "100% online" **eliminado do site inteiro** (home, sobre, contato, online,
  BH, llms.txt, config). Era falso a partir desta decisão.
- Schema: `areaServed` híbrido (Country Brasil + as cidades do raio),
  `serviceArea` com `GeoCircle` de 20 km, e **duas ofertas** — `Offer` com
  preço fixo para online e `PriceSpecification` com min/max para presencial.

**Menções a BH que sobraram nas páginas online, e por quê**

Nome da marca no título e rodapé, link "Aulas em BH" na navegação, e o card
de preço presencial que aparece ao lado do online. Todas legítimas — a marca
é outra decisão, e mostrar as duas modalidades lado a lado é intencional.

**Foto da professora publicada**

`public/taciane-andrade.jpg`, 900×1125, 98 KB. O arquivo original tinha 2 MB
em PNG e foi removido do repositório após a otimização. A foto renderiza em
`/sobre` e na home, e alimenta o `image` do `Person` no schema.

Levantei que o arquivo original trazia metadados C2PA da OpenAI. A dona do
projeto esclareceu que é foto de pessoa real que passou por ajuste de IA —
prática comum em retrato profissional. Registrado, e seguimos.

### Decisões da dona do projeto (2026-09-06)

1. **Preço no Superprof: não atualizar.** Decidido que a divergência é
   irrelevante. Consequência registrada, não como objeção: o site liga o
   perfil via `sameAs`, e o Modo IA do Google já respondeu R$ 50 lendo o
   Superprof. Enquanto o perfil disser R$ 50 e o site disser R$ 45, as IAs
   podem citar qualquer um dos dois. Reavaliar se aparecer lead confuso com
   o valor.
2. **Depoimentos autorizados** pelas cinco famílias. Registrado em
   `config/site.ts`.
3. **O Google Business Profile já existe** — "Taciane S. — Professora
   Particular de Matemática". Auditoria pendente, ver abaixo.
4. **Ciclo 1 marcado para ~04/10/2026.**

### Google Business Profile — o que auditar

Não consegui inspecionar o perfil: o link `share.google` bloqueia acesso
automatizado. A checagem fica com a dona do projeto, e o que importa é isto:

**O problema que já dá para ver pelo nome.** O perfil se chama **"Taciane
S."**; o site, o schema, o `llms.txt` e o Superprof dizem **"Taciane
Andrade"**. Consistência de nome entre fontes é o que permite a buscador e a
IA entenderem que são a mesma entidade — e essa é justamente a ligação que
falta hoje, já que o site não é citado por nenhuma IA e o perfil é.

Vale também saber que o Google desaconselha descritor de serviço no nome do
perfil ("— Professora Particular de Matemática"): a diretriz pede o nome real
do negócio, e nome com palavra-chave é motivo de suspensão. Risco baixo em
operação pequena, mas existe.

**A configuração que a mudança de hoje torna obrigatória:** o perfil precisa
estar como **negócio com área de atendimento** (sem endereço público), com a
área definida pelas cidades dentro dos 20 km — Belo Horizonte, Contagem, Nova
Lima, Sabará, Santa Luzia, Ribeirão das Neves e Vespasiano. É exatamente o
que o `serviceArea` do schema declara. Antes de hoje ela nem era elegível,
porque o site dizia ser 100% online.

**Conferir que batem com o site:** telefone (32) 99999-3956, site
`aulasdematematicabh.com.br`, horário seg-sex 8h-21h e sáb 9h-14h.

**A ação de maior retorno:** as cinco famílias que autorizaram os depoimentos
são as mesmas que podem deixar avaliação no Google. A Fase 3 estabeleceu que
**volume de avaliação é o critério de ranqueamento em todas as listas de
"melhores professores"** produzidas pelas quatro IAs, e que reputação — não
credencial — é o que sustenta preço. Cinco avaliações reais valem mais que
qualquer mudança de título que possamos fazer.

**Pendência técnica:** falta a URL canônica do perfil em
`site.social.googleBusiness`, para entrar no `sameAs`. O link `share.google`
não serve; serve `https://maps.google.com/?cid=...` ou `https://g.page/...`,
obtidos no painel do perfil.

### Auditoria do Google Business Profile (2026-09-06)

Feita por captura de tela — o link `share.google` bloqueia acesso
automatizado.

**O que está certo**

- Telefone **(32) 99999-3956** — bate com o site.
- Botões de **Ligar, Site, WhatsApp** ativos.
- Categoria **"Aulas particulares"** — adequada.
- **4 ou mais fotos** publicadas.
- Nenhum endereço público aparece na ficha, o que sugere que já está
  configurado como negócio com área de atendimento. **Confirmar no painel**,
  e conferir se a área cobre as 7 cidades dentro dos 20 km.

**Três divergências concretas**

| Item | Perfil do Google | Site / schema / llms.txt |
|---|---|---|
| Nome | "Taciane S. — Professora Particular de Matemática" | "Taciane Andrade" |
| Horário | "Fecha 20:00" | seg-sex até **21h**, sáb até 14h |
| Avaliações | **1** | — |

Sobre o nome, além da inconsistência de entidade: a diretriz do Google pede
o **nome real do negócio**, e descritor de serviço no campo de nome
("— Professora Particular de Matemática") é motivo formal de suspensão.
Risco baixo numa operação pequena, mas o descritor já está no campo
*categoria*. Recomendado: **"Taciane Andrade"**, que alinha com o `Person`
do schema, com o Superprof e com o site.

**A única avaliação existente**

5 estrelas, de 3 meses atrás, assinada por **Flávia Roberta** — o mesmo nome
da dona do projeto. Não é irregular por si só, mas avaliação de pessoa ligada
ao negócio tem peso baixo para o Google e não é prova social de cliente.
**Na prática, o perfil tem zero avaliação de família atendida.**

As cinco famílias que autorizaram depoimento em 2026-09-06 resolvem isso.
A Fase 3 estabeleceu que volume de avaliação é o critério de ranqueamento em
todas as listas de "melhores professores" das quatro IAs, e que reputação —
não credencial — sustenta preço.

### Achado estratégico: a marca do site não é a entidade que existe

Na busca capturada, **o perfil do Google aparece em primeiro lugar** e o
perfil do Superprof logo abaixo ("Taciane - Professor de matemática em Belo
Horizonte"). Ou seja: **ela é encontrável — como "Taciane".**

A consulta 1 da Fase 3 (`Aulas de Matemática BH`, a marca como escrita no
site) não devolveu nada dela em nenhuma das quatro IAs. A conclusão que as
duas medições formam juntas:

> A entidade que existe, ranqueia e é citada chama-se **Taciane**. O site se
> apresenta como **"Aulas de Matemática BH"** — um nome com volume de busca
> zero (Fase 4) que não corresponde à identidade pela qual ela é de fato
> encontrada.

Isto **não é recomendação de trocar o domínio**. É uma hipótese forte para a
decisão de título do Ciclo 1: o nome da professora talvez deva ocupar, nos
títulos e no `brand`, o lugar que hoje é do nome genérico. A aba Consultas do
Search Console dirá se alguém chega buscando "Taciane" — e aí a decisão sai
de dado, não de leitura de captura de tela.

### Indexação conferida — 9 de 11 em dois dias (2026-09-06)

**O que a contagem confirma**

A hipótese do projeto de origem — "página não indexa porque ninguém pediu,
não porque o conteúdo é fraco" — se sustenta aqui: 9 das 11 páginas pedidas
manualmente entraram em dois dias, num domínio criado há três dias.

**O que a contagem refina**

`/blog/por-que-matematica-parece-dificil` foi rastreada em **05/09, um dia
antes** do pedido manual de 06/09. Sitemap e IndexNow também produzem
descoberta. O pedido manual acelera; não é o único caminho. Registro isto
porque a leitura original ("das 10 nunca pedidas, nenhuma indexou") pode
levar a superestimar o peso do pedido manual isolado.

**A exceção que merece observação**

`/aulas-de-matematica-online` foi pedida em 04/09, junto com as oito que
entraram, e é a única de prioridade 1 ainda fora. Sem causa aparente: tem
canonical correto, não é `noindex`, está no sitemap e no `llms.txt`. Repetir
o pedido e acompanhar. Se persistir por mais uma semana, investigar a sério.

**O "erro" que não é erro**

O Search Console reporta 1 página em "Página alternativa com tag canônica
adequada": `http://aulasdematematicabh.com.br/`, sem o S. É o Google
excluindo corretamente a versão HTTP que aponta por canonical para a HTTPS.
Registrado para que nenhum ciclo futuro tente "corrigir" isso.

**Dívida de reindexação criada hoje**

Todos os rastreamentos são de 04 e 05/09, anteriores às mudanças publicadas
em 06/09 (preço, depoimentos, foto, e o reposicionamento presencial). O
Google tem a versão antiga.

A mais crítica é `/aulas-particulares-matematica-bh`, que **mudou de título e
de descrição** — de aula online para aula presencial. Na prática é outra
página. Depois de confirmar o deploy, repetir o pedido para ela, para a home,
`/sobre` e `/contato`.

### Erro de snippets corrigido — a marcação de Review saiu (2026-09-06)

O relatório de **Snippets de avaliação** do Search Console acusou **10 itens
inválidos** em `/aulas-de-matematica-online`, com dois erros distintos:

1. *"Há várias avaliações sem o objeto `aggregateRating`"* — o Google exige
   média quando há vários `Review` no mesmo objeto.
2. *"O tipo de objeto do campo `<parent_node>` não é válido"* — `Service` não
   aceita `review` na especificação de rich results.

**Por que isso não vira "adicionar um aggregateRating"**

Seria fabricar dado de avaliação. Os cinco depoimentos são **mensagens de
agradecimento**, não avaliações com estrela; ninguém deu nota. Derivar uma
média delas é precisamente o que o Google trata como spam estruturado — e é a
mesma armadilha que eu já havia armado sem querer em 2026-09-06, ao escrever
`nota ?? 5` no schema, e corrigido antes de publicar. O relatório de snippets
é a terceira vez que essa tentação aparece pela porta dos fundos.

**A solução: tirar a marcação, manter os depoimentos**

Os cinco depoimentos continuam **visíveis na página** — que é o que importa
para pessoas e para as IAs, que leem o conteúdo renderizado. O que saiu foi só
o `review` do JSON-LD.

Não há perda de resultado enriquecido, e este é o ponto que fecha o raciocínio:
**o Google não exibe estrelas para avaliação que o próprio negócio coleta e
publica.** Mesmo perfeita, a marcação nunca produziria estrela nenhuma. Ela só
gerava 10 itens inválidos — ruído que mascararia problema de verdade num ciclo
futuro.

**O que o erro confirma**

O lugar certo da avaliação com nota é o **Google Business Profile** — não o
schema do site. É exatamente onde a Fase 3 já apontava: volume de avaliação no
perfil é o critério de ranqueamento em todas as listas de "melhores
professores" das quatro IAs.

O erro de snippet e o dado da Fase 3 dizem a mesma coisa por caminhos
diferentes: **as cinco famílias precisam avaliar no Google, não no site.**

### Endurecimento do schema após o erro de snippets (2026-09-06)

Auditoria do JSON-LD depois de remover a marcação de `Review`. Confirmado
primeiro que **nenhuma página compilada** contém `review` ou
`aggregateRating` — a correção anterior valeu para todas de uma vez, porque
`avaliacoesSchema` era um módulo compartilhado entre `serviceSchema` e
`localBusinessSchema`, e toda página usa os dois. O que o Search Console
mostrava era o rastreamento anterior ao commit.

**Dois defeitos reais encontrados na auditoria — não geravam erro, mas
enfraqueciam o que foi construído hoje**

1. **`GeoCircle` sem coordenada.** O `geoMidpoint` levava só uma string de
   endereço; o Google normalizava para um `PostalAddress` solto e o raio de
   20 km ficava sem âncora. Trocado por latitude e longitude reais do centro
   de BH (−19.9167, −43.9345). Corrigido nos três lugares onde aparecia.
2. **`priceRange: "R$45"`** descrevia só o online. Desde que o presencial
   passou a existir, o intervalo correto é **R$45–R$150**.

**A regra que impede a terceira tentativa de voltar**

Em um único dia a marcação de avaliação tentou entrar três vezes: no pedido
de depoimentos fabricados, num `nota ?? 5` que eu mesmo escrevi e peguei antes
de publicar, e como "erro a corrigir" sugerido pelo relatório de Snippets.

Virou regra de varredura: **`avaliacao-no-schema`** falha se qualquer bloco
JSON-LD contiver `review` ou `aggregateRating`. Testada negativamente —
reintroduzindo um `aggregateRating` no `LocalBusiness`, a varredura acusou 11
páginas.

Os depoimentos continuam visíveis na página. Só a marcação é proibida, e o
lugar da nota é o Google Business Profile.

### Primeira leitura do Search Console — parcial, 7 dias (2026-09-11)

Leitura antecipada, motivada pela pergunta da dona do projeto: *nenhum lead
chegou, como entender o que está acontecendo?* O Ciclo 1 continua em 04/10.
Plano derivado em [plano-aceleracao.md](plano-aceleracao.md).

**O que a medição derrubou**

- *"Zero lead pode significar que o site não aparece na busca."* **Falso.**
  49 impressões e 1 clique em 5 dias com dado, 10 das 11 páginas com
  impressão. O funil **não** zera na primeira etapa. Zera por volume.
- *"Pode haver algo quebrado no caminho do WhatsApp."* Descartado: o número
  foi confirmado funcionando pela dona do projeto em 11/09, e os links de
  todas as páginas apontam para ele no HTML ao vivo.
- *"O texto do site não está convertendo."* Não é afirmável. **Houve 1
  clique**, em 06/09, na home. Amostra de 1 não mede página, texto nem botão.

**O achado que reorganiza a prioridade**

No ritmo medido, o site projeta ~210 impressões/mês e ~4 visitas/mês. **Zero
lead é o resultado aritmeticamente esperado desse volume** — não precisa de
nenhuma hipótese sobre qualidade de texto para ser explicado. Multiplicar o
tráfego por 5 a 10 vezes é o que faltaria, e nenhuma reescrita de título faz
isso em 30 dias.

Isso confirma, por um caminho novo, o que a Fase 3 já dizia: **o site é o
canal lento**. Os canais onde esta operação já é encontrada são o Google
Business Profile (primeiro lugar na busca capturada) e o Superprof (única
citação em 28 medições de IA). A aceleração de lead está neles, e a ação de
maior retorno continua sendo as cinco famílias avaliando no Google.

**`/sobre` é a página com mais impressão e a melhor posição**

24 impressões na posição média 4,21, contra 21 da home na 6,62. A página que
fala **da professora** ranqueia melhor que todas as de serviço. Conversa
diretamente com o achado de 06/09: a entidade que ranqueia chama-se
**Taciane**, não "Aulas de Matemática BH". Hipótese, não conclusão — o teste
é filtrar as consultas por `taciane`, já que 36 das 49 impressões estão
anonimizadas.

**Sinal de canibalização, por aritmética**

A aba Páginas soma 84 impressões e a aba Países soma 49. Não é erro: o total
da propriedade conta uma impressão por busca, a aba Páginas conta uma por URL
exibida. A razão de **1,71 URLs por busca** indica que o site costuma aparecer
com mais de uma página na mesma busca. É o sintoma da hipótese levantada em
03/09. **Não consertado** — com 49 impressões a amostra não separa
canibalização de coincidência.

**`/aulas-de-matematica-online` continua com zero impressão, 8 dias depois**

Auditada em 11/09 e **sem defeito técnico**: 200, canonical próprio, sem
`noindex`, no sitemap, com 3 links internos vindos de todas as outras páginas.
Não é órfã. A causa se decide pelo rótulo exato da Inspeção de URL, que separa
fila do Google, baixo valor percebido e canônico duplicado — ver o passo B1 do
plano. É a única página de prioridade 1 fora, e é a da modalidade nacional.

**O cluster de `reforço` está entre as posições 45 e 58**

Quatro variantes, todas em página 5 ou 6 da busca. É o mesmo cluster que a
Fase 4 mediu como volume baixo com intenção de material. Impressão nessa faixa
é ruído, não oportunidade. As duas únicas consultas de contratação com posição
alcançável, `aula particular de matematica` (11) e `professora matematica
particular` (12), têm 1 impressão cada.

**Terceira confirmação do congelamento geográfico:** `aula particular
matematica bh`, 1 impressão, posição 39. Trends, Planejador e agora Search
Console dizem a mesma coisa.

**O gatilho de analytics foi atingido**

O critério combinado era uma página passar de ~100 impressões/mês com quase
nenhuma conversa. `/sobre` projeta ~100 sozinha. Decisão pendente da dona do
projeto, opções em [funil.md](funil.md#a-lacuna-conhecida).

**O que NÃO foi alterado, e por quê**

Nenhum título, descrição ou copy. O registro de 06/09 anotou o viés de
"concluir rápido demais a partir do primeiro recorte" justamente para este
momento, e 49 impressões são o menor recorte que este projeto terá. A linha
do Ciclo 1 na tabela histórica também **não** foi preenchida: a convenção fixa
período de 12 meses, e misturar recortes transforma a série em ficção.

### Dez artigos publicados e três consertos executados (2026-09-11)

Decisão da dona do projeto, tomada com o export de 7 dias na mão: **publicar
conteúdo novo agora, com volume, em vez de esperar 04/10**. Registrado como
decisão, com a consequência declarada: o Ciclo 1 vai ler uma propriedade que
mudou de tamanho no meio da janela, então a comparação de impressão entre
Ciclo 0 e Ciclo 1 mede o site novo, não o antigo.

**O que a Inspeção de URL derrubou**

A hipótese de canibalização em `/aulas-de-matematica-online` estava errada, e
a de defeito técnico também. A resposta do Search Console foi *"O Google não
reconhece o URL"*, com **nenhum sitemap de referência** e **nenhuma página de
referência** detectados. Não é página duplicada nem julgada de baixo valor.
**O Google nunca a viu.**

A explicação que sobrevive juntando as datas: a estrutura de links internos só
foi criada em **06/09**, e os rastreamentos do site são de **04 e 05/09**. Na
única vez em que o Google passou por aqui, essa página ainda não recebia link
interno de lugar nenhum. Não há mistério de qualidade — há dívida de
rastreamento. Isso reforça a prioridade de repetir os pedidos manuais.

**O que foi feito**

- **Dez artigos novos**, escolhidos pelos clusters que a Fase 4 mediu, não por
  gosto. Quatro atacam a forma `professor/professora particular de matemática`
  e a decisão de contratação (5.000 buscas/mês, índice 62, lance R$ 7,40, o
  único cluster que combina volume alto com intenção de compra). Dois usam a
  janela sazonal que está aberta agora: recuperação de fim de ano e os
  conteúdos de matemática do ENEM, cujo pico é em novembro. Três atacam o
  formato de "dor de mãe" que a **consulta 5 da Fase 3** apontou como o único
  em que o site compete por formato, já que ali as IAs respondem com conteúdo
  e não com lista de professores. E um é experimento controlado, abaixo.
- **`/aulas-de-matematica-online` diferenciada da home.** Título e H1 passaram
  a usar a forma `professora particular de matemática online`. Livre da regra
  de congelamento pela exceção do `ciclo-1.md`: página que o Google nem
  conhece não tem linha de base a proteger.
- **IndexNow automatizado** em `.github/workflows/indexnow.yml`. Roda a cada
  publicação no `main` e **só avisa depois de confirmar que o site ao vivo
  alcançou o build** — a regra 1 das pendências de indexação vale para o
  IndexNow também.
- **Preço em artigo agora exige vigência.** O frontmatter ganhou
  `precoVigencia`, que vira `data-preco-vigencia` no HTML. Sem isso a regra
  `preco-sem-vigencia` barraria o artigo de preço, e com uma exceção nominal
  ela ficaria barrada para sempre. A trava continua valendo para conteúdo.
- **CTA do blog corrigida.** Dizia que o trabalho é de aula online, ignorando
  o presencial que existe desde 06/09. Era informação desatualizada, não
  experimento de copy.

**O experimento controlado, declarado antes de medir**

`atividades-de-matematica-para-praticar-em-casa` ataca o cluster de
**50.000 buscas/mês com índice de concorrência 2** — o maior volume do mercado
e, pela leitura da Fase 4, o de pior intenção: material gratuito para
imprimir, não família contratando aula.

A hipótese registrada **antes** de olhar o dado, para que o Ciclo 1 possa
derrubá-la: *esta página vai produzir mais impressão que qualquer outra e
nenhuma conversa atribuída*. Se for isso, é a confirmação de campo da tese de
que volume e intenção andam em direções opostas, e a linha de "conteúdo de
material gratuito" pode ser congelada com evidência própria em vez de
evidência emprestada do Planejador. Se produzir conversa, a tese estava
errada e a decisão muda.

**Decisão da dona do projeto: não instalar analytics**

Recusado o Plausible. Consequência registrada, não como objeção: a etapa 3 do
funil — *viu a página e não clicou* — **continua invisível**, e o Ciclo 1 vai
continuar sem conseguir separar "ninguém acha a página" de "acham e não
clicam". A leitura do funil segue sendo feita pelas pontas, impressão de um
lado e conversa do outro. Com 13 páginas em vez de 11, a chance de a pergunta
5 da Fase 2 ficar sem resposta aumentou.

**Google Business Profile — duas decisões dela**

1. **O nome fica como está** ("Taciane S. — Professora Particular de
   Matemática"). Vários professores anunciam assim. Encerrado, não reabrir.
2. **Horário corrigido para 21h** no perfil. A divergência com o site sumiu.

Continua pendente só a URL canônica para o `sameAs`: o link `share.google`
fornecido não resolve por acesso automatizado, confirmando o que já estava
registrado em 06/09.

### Google Business Profile ligado ao site (2026-09-11)

O link curto `maps.app.goo.gl` fornecido pela dona do projeto resolveu por
redirecionamento, ao contrário do `share.google` tentado em 06/09 e de novo
hoje. Dele saíram duas coisas.

**O CID, e com ele a URL canônica.** `0xaae3d386d91e09db` em decimal é
`12313918382282770907`, e `https://maps.google.com/?cid=12313918382282770907`
responde. Preenchido em `site.social.googleBusiness`, o perfil entrou no
`sameAs` do `Person` e do `LocalBusiness` em todas as páginas, ao lado do
Superprof. **A ligação entre o site e o único ativo que as IAs citam passou a
existir no código.**

**O nome do perfil mudou, e a divergência de 06/09 acabou.** A ficha agora se
chama **"Taciane Andrade — Professora Particular de Matemática"**, não mais
"Taciane S.". O nome bate com o `Person` do schema, com o site e com o
Superprof. A recomendação de renomear está resolvida por outro caminho, e a
decisão da dona do projeto de manter o descritor de serviço no nome segue
registrada e não reaberta.

**O que ainda falta do lado do Google:** nenhum sitemap foi enviado no Search
Console. O `robots.txt` referencia `sitemap-index.xml` e isso funciona, mas é
descoberta passiva. O envio direto é o que explica, junto com a ausência de
link interno em 04 e 05/09, a Inspeção de URL ter respondido "nenhum sitemap
de referência detectado" para a página de aula online.

### Segunda leitura do Search Console — 12 dias (2026-09-16)

Export de Desempenho, Cobertura e Cobertura/Válidas. Dados brutos em
`search-console-2026-09-16/`. Comparação com a leitura de 11/09.

| Métrica | 11/09 (5 dias) | 16/09 (12 dias) |
|---|---|---|
| Impressões (soma de Países) | 49 | **132** |
| Cliques | 1 | **1** |
| Taxa de clique | 2,04% | **0,76%** |
| Consultas distintas nomeadas | 8 | **18** |
| Páginas indexadas | 10 | **17** |
| URLs por busca (Páginas ÷ Países) | 1,71 | 1,41 |
| Conversas no WhatsApp | 0 | 0 |

**A correção que este export impõe à minha leitura anterior**

Em 11/09 eu escrevi que *"o funil zera por volume"* e que zero lead era o
resultado aritmeticamente esperado desse volume. **O volume quase triplicou e
os cliques não saíram de 1.** A leitura estava incompleta: o gargalo não é a
quantidade de impressão, é **a posição em que ela acontece**. Impressão na
posição 11 não vira clique em nenhum volume razoável.

**O achado que organiza tudo: o muro da posição 11**

Sete consultas distintas, todas de intenção de contratação, param entre 11,0 e
12,0 — a primeira linha da segunda página:

| Consulta | Impressões | Posição |
|---|---|---|
| aula particular de matematica | 9 | 11,22 |
| aulas particulares de matematica | 2 | 11,50 |
| professora matematica particular | 2 | 11,50 |
| aula de matemática particular | 1 | 11,00 |
| aula particular de matemática | 1 | 11,00 |
| professor particular de matemática bh | 1 | 11,00 |
| professora de matemática particular | 1 | 12,00 |

É exatamente o cluster que a Fase 4 apontou como o único que combina volume
alto (5.000/mês) com intenção de compra (índice 62, lance R$ 7,40). O site
chega perto e não entra. **Esta é a pergunta 3 da Fase 2 respondida com
dado**, e é a prioridade do Ciclo 1.

O cluster `reforço` continua entre 45 e 59, como em 11/09. Ruído, confirmado
pela segunda vez.

**Os artigos de 11/09 funcionaram, e rápido**

Três dos dez já produzem impressão cinco dias depois da publicação:

| Página | Impressões | Posição |
|---|---|---|
| `/blog/recuperacao-de-matematica-fim-do-ano` | 15 | 8,47 |
| `/blog/quanto-custa-aula-particular-matematica` | 5 | 7,60 |
| `/blog/como-escolher-professor-particular-matematica` | 3 | 6,67 |

E uma consulta nova apareceu na lista: `recuperação de matemática`, posição 9.
É a página sazonal entrando na janela para a qual foi escrita. **A decisão de
publicar antes de 04/10 se pagou em impressão**, ainda que não em clique.

O experimento declarado, `atividades-de-matematica-para-praticar-em-casa`,
está indexado e com **zero impressão**. Cedo demais para julgar; a hipótese
registrada continua de pé e se decide no Ciclo 1.

**A indexação está resolvida: 17 páginas**

Quatro continuam fora, todas em "Detectada, mas não indexada no momento":
`/aulas-de-matematica-online`, `/blog/meu-filho-nao-aprende-matematica`,
`/blog/sinais-aluno-precisa-reforco-matematica` e
`/blog/aula-de-matematica-online-funciona`.

**A hipótese de 11/09 sobre a página de aula online foi confirmada.** Ela saiu
de *"O Google não reconhece o URL"* para *"Detectada, mas não indexada"*: o
sitemap enviado e os links internos novos resolveram a descoberta, que era o
problema real. Agora é fila, não invisibilidade.

**O que as quatro têm em comum, e o conserto aplicado hoje**

Medido no site ao vivo: os três artigos não indexados recebiam **1 ou 2 links
internos**, todos vindos de `/blog`. Nenhum vinha de página com impressão.

Criado `LeituraRelacionada.astro` e trocada a indicação de artigo único das
quatro páginas de serviço por lista, mais um bloco na **home** (63 impressões,
posição 8,3) e em **`/sobre`** (33 impressões, posição 4,0 — a que melhor
ranqueia do site). Os três passaram de 1 ou 2 links para 4 a 6, agora vindos
das páginas que o Google visita com mais frequência.

**`/sobre` continua com a melhor posição e nenhum clique**

33 impressões na posição média 4,0, zero clique. Em 11/09 eram 24 na posição
4,21. O padrão persistiu por dez dias. Na posição 4 a taxa de clique típica é
de 7 a 10%, o que faria esperar 2 ou 3 cliques. Zero em 33 tem cerca de 6% de
chance de acontecer por acaso: **improvável, mas ainda não conclusivo.**

A hipótese segue a mesma, e o teste também: filtrar as consultas por
`taciane`. Se forem buscas pelo nome dela, o clique está indo para a ficha do
Google, que aparece acima do site. Nesse caso não há nada a consertar no site,
e o ativo certo é o perfil.

**Celular: 61 impressões, posição 10,2, zero clique**

Contra 71 impressões na posição 18,79 e 1 clique no computador. O padrão de
11/09 se manteve com amostra três vezes maior. Continua sem separação
estatística por causa do clique único, mas deixou de ser desprezível.

**Nada foi preenchido na tabela histórica.** O export veio com período de
3 meses e a convenção da série exige 12 meses. Misturar recortes transforma a
série em ficção, e a linha do Ciclo 1 continua marcada para 04/10.

### Página do termo `professor particular de matemática` (2026-09-17)

Decisão da dona do projeto, tomada a partir do export de 16/09.

**A evidência que a justifica, de dois instrumentos**

1. **Fase 4:** é o único cluster do mercado que combina a faixa de volume mais
   alta (5.000 buscas/mês) com intenção de compra real — índice de
   concorrência 62 e lance topo de R$ 7,40, o maior da tabela.
2. **Search Console, 16/09:** o site aparece para **sete variantes** desse
   termo, todas paradas entre as posições 11,0 e 12,0 — a primeira linha da
   segunda página — sem que nenhuma página tratasse o termo diretamente.

Ou seja, o site já é considerado relevante para a consulta e não tem onde
apoiar essa relevância. A página foi escrita para ser esse apoio.

**Diferenciação declarada, para o Ciclo 1 poder medir canibalização**

| Rota | O que ela disputa |
|---|---|
| `/` | porta de entrada da marca |
| `/professor-particular-de-matematica` | o termo sem qualificador, a decisão de contratar |
| `/aulas-de-matematica-online` | o qualificador "online", nacional |
| `/aulas-particulares-matematica-bh` | o qualificador presencial, raio de 20 km |
| `/reforco-escolar-matematica` | o problema: acompanhar a escola |
| `/enem-matematica` | a prova |

**A hipótese, registrada antes de medir.** As sete consultas entre 11 e 12
passam a ser atendidas pela página nova e sobem. **O risco simétrico:** a home
e a página nova dividem a mesma consulta e as duas ficam piores. O teste está
na aba Páginas do Ciclo 1, cruzando consulta com página. Se as duas
afundarem, a página nova volta atrás e a decisão de título da home assume o
lugar dela.

**O que a página traz que nenhuma outra trazia**

A seção central é a **vantagem estrutural única** que a Fase 3 encontrou em 28
medições: pelo site o contato é direto por WhatsApp, sem taxa, sem assinatura
e sem cadastro, enquanto nos marketplaces é preciso assinar um plano de aluno
para conversar com o professor — confirmado por 3 das 4 superfícies de IA.
Nenhuma página do site tinha isso como assunto próprio, apenas como frase
solta no bloco de preço.

**Nenhum título ou descrição de página existente foi alterado.** A regra de
congelamento segue valendo até 04/10, e a decisão do título da home continua
em aberto para o Ciclo 1.

**Sobre uma pergunta da dona do projeto:** já existe página dedicada ao ENEM,
`/enem-matematica`, indexada e com 2 impressões na posição 13,5 em 16/09.
Criar uma segunda canibalizaria a primeira. Não foi criada.

### As cinco famílias avaliaram no Google (2026-09-17)

Confirmado pela dona do projeto. É a conclusão da ação que o Ciclo 0 apontou
como a de maior retorno de todo o projeto, e ela levou onze dias entre a
autorização dos depoimentos e a avaliação pública.

**Por que isso importa mais que qualquer mudança no site**

A Fase 3 estabeleceu, em 28 medições, que **volume de avaliação é o critério
de ranqueamento em todas as listas de "melhores professores" produzidas pelas
quatro superfícies de IA**. E a consulta 5 trouxe o contraexemplo que fecha o
argumento: Henrique, com a mesma formação da professora, cobra R$ 100/h com 98
avaliações nota 5, muito acima da faixa que a credencial sozinha sustenta.
**Reputação sustenta preço; credencial não.**

Até 06/09 o perfil tinha **uma** avaliação, assinada pela própria dona do
projeto — na prática, zero de família atendida.

**O que muda no site: um link, e só**

`Depoimentos.astro` passou a exibir, abaixo das mensagens, um link para as
avaliações no perfil do Google, com a frase que separa as duas coisas: as
mensagens do site são agradecimentos publicados com autorização e **sem nota
atribuída**; a avaliação com estrela fica no perfil, onde quem avalia é
identificado pela própria conta.

**A regra `avaliacao-no-schema` continua valendo, e o motivo não mudou.**
Registrado aqui porque a tentação vai voltar: agora que existem estrelas
reais no Google, alguém vai propor trazer a nota para o JSON-LD do site. Não.
O Google não exibe estrela para avaliação que o próprio negócio coleta e
publica, as avaliações são do perfil e não do site, e em 06/09 essa marcação
gerou 10 itens inválidos no relatório de Snippets sem nenhum ganho possível.

**O que isso torna mensurável, e que antes não era**

A Fase 3 foi medida com o perfil em zero avaliação de cliente. **A entrada
mudou**, então a saída pode mudar. Não é preciso refazer as 28 linhas: as
consultas que respondem a isso são as **três de diretório** — 1, 3 e 6, do
tipo "me liste professores" —, que são exatamente as ranqueadas por volume de
avaliação. São 12 linhas, contra 28 da fase inteira.

A pergunta que elas respondem: **o negócio passa a ser citado em mais de uma
das 28 medições?** Em 06/09 foi uma, e ela apontava para o Superprof. Se as
cinco avaliações moverem alguma lista, aparece aqui, e isso valida a tese de
que o ativo a alimentar é o perfil, não o site. Se não moverem nada, a tese
enfraquece e o Ciclo 1 precisa dizer com quantas avaliações o efeito começa.

**Respeitar a higiene do protocolo:** chat temporário no ChatGPT, conversa
nova no Gemini, aba anônima no resto, conferida **antes de cada consulta**.
No Ciclo 0, 4 de 28 linhas saíram contaminadas por pular isso.

### Linha de ensino superior aberta (2026-09-17)

Decisão da dona do projeto: passar a oferecer pré-cálculo, Cálculo I, II e III,
Estatística e Probabilidade, e GAAL, online e presencial.

**O que a Fase 4 já dizia sobre este segmento, e que agora vira operação**

Estava registrado em `mercado.md` como observação, não como recomendação:

| Termo | Buscas/mês | Concorrência | Teto de lance |
|---|---|---|---|
| `aula particular cálculo` | 50 | Alta | **R$ 10,02** |
| `professor de calculo particular` | 50 | Alta | **R$ 10,00** |
| `aula particular de cálculo` | 50 | Alta | **R$ 9,41** |

São os **três maiores tetos de lance de toda a tabela**, e com concorrência
Alta — o que, pela ressalva metodológica já registrada, significa disputa real
e não ruído de amostra pequena. A Fase 3 confirmou por outro caminho:
professores de cálculo cobrando R$ 80–140/h no Superprof, contra R$ 35–70 do
segmento de fundamental e médio.

**A consequência que precisa estar escrita antes da medição:** 50 buscas/mês
por termo é **um centésimo** do cluster de fundamental e médio. Estas páginas
vão produzir pouca impressão, e isso não será defeito de título. A métrica
certa aqui é conversa por impressão.

**Preço: deliberadamente não publicado**

Nenhuma das sete páginas exibe R$, e o schema delas usa uma variante nova,
`serviceSchemaSuperior`, sem oferta com preço. Reaproveitar o `serviceSchema`
existente declararia R$ 45 ao Google numa página de Cálculo III — o valor de
fundamental e médio, uma ordem de grandeza abaixo do mercado desta linha.

Isso **não contraria** a decisão de 06/09 de publicar preço. Aquela decisão
tinha um motivo específico: o valor já era público no Superprof e as IAs já o
citavam, então esconder não criava discrição, criava divergência. Para ensino
superior não existe valor público em canal nenhum, então não há divergência a
corrigir. **Pendência para a dona do projeto: definir a faixa.** É uma edição
de `precoSuperior` em `config/site.ts` e as páginas passam a exibir sozinhas.

O `llms.txt` ganhou uma instrução explícita para as IAs: não aplicar os R$ 45
às aulas de cálculo, estatística ou álgebra linear, porque são linhas de
serviço distintas. Sem isso, a leitura mais provável de uma IA seria herdar o
preço publicado.

**Estrutura, com a lição do Coverage de 16/09 aplicada**

Um hub, `/aulas-particulares-ensino-superior`, e seis páginas de matéria. O hub
existe por dois motivos: seis matérias não cabem no cabeçalho, e página nova
com um único link interno fica em "Detectada, mas não indexada" — foi
exatamente o que aconteceu com três artigos de 11/09. Cada matéria recebe link
do hub, das outras cinco, do cabeçalho pela porta do hub e do rodapé.

**O risco declarado:** Cálculo I, II e III são a mesma disciplina em três
semestres, e páginas quase idênticas canibalizam. Por isso o conteúdo que as
separa — onde o aluno trava, ementa e pré-requisitos — é real e distinto em
cada uma, e mora no `config/site.ts` em vez de num molde preenchido. Se o
Ciclo 1 mostrar as três disputando a mesma consulta, a correção é fundir as
três numa página de Cálculo.

**Textos corrigidos, não experimentados**

A FAQ de `/professor-particular-de-matematica` dizia "não atendo ensino
superior". A descrição do site e a bio da professora falavam só de fundamental
e médio. São correções factuais do que o serviço passou a ser, da mesma
natureza da remoção do "100% online" em 06/09 — não são mudanças de copy para
testar CTR, e a regra de congelamento até 04/10 continua valendo para essas.

### Diagnóstico externo implementado (2026-09-18)

Chegou uma auditoria feita de fora do repositório — 30 páginas com `curl`,
índice do Bing, leitura do HTML e do schema entregues aos robôs —, com doze
itens de estrutura e sete pautas de blog. A leitura item por item, com o que
entrou e com a evidência de cada recusa, está em
[diagnostico-externo-2026-09-18.md](diagnostico-externo-2026-09-18.md).

**O que a medição de fora derrubou**

- *"O sitemap está bom, é só não ter `lastmod` por decisão."* Meia verdade. A
  decisão de 04/09 (não declarar data falsa) estava certa, mas ela tinha
  virado motivo para não ter data nenhuma. O que faltava era **fonte** de data
  confiável, não a avaliação de que `new Date()` mente. A fonte existia desde
  sempre: a data em que alguém mudou a página. Agora ela é declarada à mão em
  `src/config/atualizacoes.ts` e alimenta três lugares — `lastmod`, a linha
  "Atualizado em" visível e o `dateModified` do JSON-LD.
- *"Os links internos foram resolvidos em 16/09."* **Falso, e este é o achado
  que dói.** O conserto de 16/09 tratou os três artigos que o Coverage apontou
  — e só eles. A regra nova `links-internos` varreu o site inteiro e encontrou
  **outras três páginas** na mesma situação, nenhuma delas em relatório algum:
  `atividades-de-matematica-para-praticar-em-casa` com 1 origem,
  `matematica-enem-conteudos-que-mais-caem` e `por-que-matematica-parece-dificil`
  com 2. É exatamente a armadilha que o princípio da varredura existe para
  evitar: em 16/09 eu consertei a **lista de páginas apontadas pelo relatório**
  em vez de escrever a varredura. O relatório vê o que já aconteceu; a
  varredura vê o que vai acontecer.
- *"Cada página do site tem um endereço."* Falso. `http://` e `www.` respondem
  **200**, então cada página existe em quatro endereços. O canonical está
  segurando a barra desde o começo — mas canonical é pedido, 301 é resposta.
  Não dá para resolver no repositório: `_redirects` do Workers só casa caminho,
  não host. Documentado como dois cliques no painel, em `../deploy-e-dns.md`.
- *"O site é invisível para as IAs porque o conteúdo não presta."* Falso, e a
  causa é bem mais simples: **zero páginas no índice do Bing**, por duas
  fontes. O ChatGPT busca no Bing. Nenhuma reescrita de texto muda isso —
  cadastro no Bing Webmaster Tools muda.
- *"O DDD do WhatsApp é detalhe."* Não é. É DDD 32, de Juiz de Fora, numa marca
  que promete BH, no rodapé de 33 páginas e em corpo 3xl em `/contato`. É a
  única informação do site que o visitante consegue interpretar errado sozinho,
  e ele interpreta errado em silêncio: fecha a aba e não pergunta. Entrou uma
  linha explicando, nos dois lugares. Trocar o número segue como decisão.

**O que foi feito**

- `lastmod` em 29 de 29 URLs; nó `WebPage` com `dateModified` em toda página
  indexável; `WebSite` e o nó da mantenedora em todas as páginas, e não só na
  home (nas outras 28 o `isPartOf` apontava para um `@id` que não existia
  naquele documento).
- Duas regras novas na varredura: `sitemap-lastmod` e `links-internos` (piso de
  três páginas de origem distintas, calibrado pelo Coverage de 16/09).
- `/sitemap.xml` com 301 para `sitemap-index.xml`; `Claude-SearchBot` e
  `Claude-User` no `robots.txt`.
- Bloco "quem mantém este site" no rodapé, com `creator` e `maintainer` no
  `WebSite`. No rodapé, **não** na bio da professora: quem dá as aulas é a
  Taciane, e misturar as duas pessoas numa bio derrubaria a confiança que a
  página constrói.
- Três correções factuais do que o serviço deixou de ser — o rodapé e a CTA dos
  artigos ainda diziam "online" e "fundamental e médio". Mesma natureza da
  remoção do "100% online": informação errada, não experimento de copy.
- **Quatro artigos novos.** Três de prova de admissão com data marcada e edital
  conferido em 18/09 — Coltec (prova em 22/11, inscrição até 08/10), CEFET-MG
  (prevista em 29/11, inscrição até 05/10) e o Exame Intelectual dos Colégios
  Militares (18/10, **inscrições encerradas em 17/09**, o que muda a pauta para
  "o que fazer com quatro semanas"). E um de Cálculo 1, porque a linha de
  ensino superior nasceu em 17/09 com sete páginas e nenhuma porta de entrada
  editorial.

**A hipótese declarada antes de medir**

Os três artigos de prova de admissão são o **experimento simétrico** ao de
11/09. Aquele (`atividades-de-matematica-para-praticar-em-casa`, 50.000
buscas/mês, índice 2) previa muita impressão e nenhuma conversa. Estes preveem
**pouca impressão e conversa atribuída**: busca local, sazonal, com data
marcada e intenção de contratar. Os dois medem a mesma tese por lados opostos,
e é esse par que a torna falseável. Se os três não trouxerem nem impressão nem
conversa até o fim de novembro, a pauta se congela com evidência própria em vez
de emprestada.

**O que NÃO foi feito, e por quê**

- **Nenhum título ou descrição reescrito**, apesar de ser o item mais volumoso
  do plano (16 páginas). A regra de congelamento vale até 04/10; a hipótese que
  sustenta o item ("título longo mata o clique") já foi derrubada com dado de
  campo; e o gargalo que a leitura de 16/09 mediu é **posição**, não CTR — as
  sete consultas de contratação param na 11, e título nenhum move página da
  segunda para a primeira posição.
- **Home "BH-primeiro" com UFMG no H1.** Contraria os dois fatos mais medidos
  do projeto: termos com BH não têm volume (Trends, Planejador e, agora pela
  terceira vez, Search Console na posição 39) e a credencial UFMG não é
  diferencial (12+ professores da UFMG nomeados pelas IAs).
- **Analytics.** Decisão da dona do projeto em 11/09, mantida. O gatilho
  combinado foi atingido por `/sobre`, então volta como pergunta do Ciclo 1.
- **`sameAs` de Instagram, Facebook e LinkedIn.** O próprio diagnóstico marca
  os três como "verificar". `sameAs` é afirmação de identidade; perfil não
  confirmado não entra.
- **Três das sete pautas propostas.** Duas canibalizariam os dois artigos com
  mais impressão do site (`recuperacao-de-matematica-fim-do-ano`, 15 impressões
  na posição 8,47, e `quanto-custa-aula-particular-matematica`, 5 na 7,60). A
  terceira depende de nomes de escolas onde já há aluno — informação que só a
  dona do projeto tem, e página por escola imaginada é o erro dos 50 bairros de
  06/09 outra vez.

**Nada foi preenchido na tabela histórica.** A linha do Ciclo 1 continua
marcada para 04/10, e a propriedade mudou de tamanho outra vez: 29 páginas
indexáveis em 16/09, 33 agora.

### Coverage: "Página com redirecionamento" (2026-09-23)

**O aviso.** Search Console, e-mail de 23/09: *novo motivo que impede a
indexação — Página com redirecionamento*, **1 página**. Export em
`search-console-2026-09-23/`. No mesmo relatório: 27 indexadas, 7 não
indexadas (6 em "Detectada, mas não indexada", 1 no redirecionamento).
O export não diz qual URL.

**A medição, de fora, no mesmo dia:**

| URL | Resposta |
|---|---|
| `http://aulasdematematicabh.com.br/` | 301 → `https://aulasdematematicabh.com.br/` |
| `https://www.aulasdematematicabh.com.br/` | 301 → `https://aulasdematematicabh.com.br/` |
| `http://www.aulasdematematicabh.com.br/` | 301 → `https://aulasdematematicabh.com.br/` |
| as 38 URLs do domínio que o build emite (href, canonical, `og:url`, JSON-LD, `llms.txt`) | **200**, todas |
| sitemap | 0 URL com `http://`, `www.` ou barra final |

**Leitura.** As regras de host descritas em `../deploy-e-dns.md` §7 entraram no
painel entre 18/09 e 23/09. O Google conhecia a variante de host (as quatro
cópias respondiam 200 até 18/09) e agora a vê redirecionar — exatamente o que
o 301 existe para dizer. **O motivo é intencional; não há o que corrigir e não
se pede validação.** A linha deve crescer um pouco antes de sumir, conforme o
Google revisita as outras variantes.

**O que isto derrubou:** nada — confirmou o conserto de 18/09. Mas a medição
achou uma porta aberta: o Workers responde **307** para `/contato/`,
`/contato.html` e `/index.html`, e a normalização de `linksInternos` no
`check-conteudo.mjs` apaga essas formas antes de contar origem. Um link interno
escrito com barra final passaria no check e produziria este mesmo relatório,
só que desta vez por erro nosso.

**O que foi feito:** regra nova `link-redirecionado` no `check-conteudo.mjs`.
Varre a string crua de todo endereço do próprio domínio no HTML e falha se
houver `http://`, `www.`, barra final fora da raiz, `.html`/`index`, ou um
caminho que `public/_redirects` desvia (hoje, `/sitemap.xml`). Testada com os
três casos injetados em `dist/`; passa limpa no site atual.

**As 6 "Detectada, mas não indexada"** são outro motivo, e o conserto delas já
está no ar desde 18/09 (piso de três origens). Não se mexe antes do Ciclo 1.

---

## Ciclo 1 — Primeira leitura com 30 dias (2026-10-03)

Relatório completo, no formato As-Is / To-Be / GAP / Plano pedido pela dona
do projeto, em [relatorio-ciclo-1-2026-10-03.md](relatorio-ciclo-1-2026-10-03.md).
Dados brutos em `search-console-2026-10-03/`: Search Console (12 meses, 27
dias com dado), Cobertura de 20/09, Bing Webmaster Tools, autocompletar,
Google Maps em três consultas, Planejador com filtro Brasil e Belo Horizonte,
SERP do Google e do Bing para cinco termos, Fase 3 no ChatGPT e na Visão
geral por IA do Google, e a ficha do Google Business Profile.

**Lacunas declaradas, por decisão da dona do projeto em 03/10:** Gemini e
Perplexity não medidos; Trends de vestibulares não feito; sem dado do
Superprof; conversas de WhatsApp resumidas a "chegou uma, buscando aula de
reforço", sem a frase de atribuição confirmada.

**O que foi feito**

- Linha do Ciclo 1 preenchida na [tabela-historica.md](tabela-historica.md),
  na convenção de 12 meses e soma da aba Países.
- [pendencias-indexacao.md](pendencias-indexacao.md) atualizada com a
  Cobertura de 20/09 (27 indexadas, 6 em "Detectada", 1 redirecionamento) e
  com as páginas confirmadas no índice por impressão.
- Fase 3 do Ciclo 1 registrada em [citacao-ia.md](citacao-ia.md) e na
  planilha, 14 linhas, com 3 marcadas como contaminadas.
- Lista A de [concorrentes.md](concorrentes.md) preenchida pela primeira vez,
  a partir das cinco SERPs.
- Uma mudança no site, sem linha de base a proteger: nas sete páginas de
  ensino superior, a frase "o valor é fechado após a diagnóstica" passou a
  dizer que fundamental e médio têm valor público e aponta para o artigo de
  preço. Motivo: a Visão geral por IA respondeu "quanto custa aula com a
  Taciane" dizendo que **o site não divulga o valor**, quando quatro páginas
  publicam R$ 45. Hipótese declarada: a IA leu a exceção do superior como
  regra geral. As sete páginas somam 5 impressões em 30 dias.
- `CLAUDE.md` atualizado nos fatos que este ciclo mudou.

**O que a medição derrubou**

1. *"O gargalo é o muro da posição 11."* As sete consultas de contratação que
   paravam entre 11 e 12 em 16/09 estão entre 8 e 11, com cerca de 80
   impressões na primeira página e **zero clique**. O gargalo se moveu: de
   entrar na página 1 para produzir clique na posição 8 a 10, abaixo de
   anúncio, pacote local e Visão geral por IA. No celular, onde estão 67% das
   impressões, a taxa de clique é 0,71%; no computador, 3,03%.
2. *"Sem índice no Bing o ChatGPT não consegue citar o site."* O ChatGPT
   citou o site na consulta de marca, em linha limpa, com `utm_source=
   chatgpt.com`, enquanto o Bing tinha 2 URLs indexadas. O Bing continua
   valendo para o Copilot e para a busca do Bing; deixou de ser condição para
   o ChatGPT.
3. *"Termo de volume alto gera muita impressão e nenhuma conversa."* O artigo
   de `atividades de matemática` (50.000 buscas/mês) gerou **zero impressão**
   em 22 dias de índice. Nem a impressão veio. A hipótese simétrica de 18/09
   se confirmou pelo outro lado: os três artigos de prova de admissão, locais
   e com data, somam 216 impressões e 6 cliques em 12 dias. É a confirmação
   mais limpa que o projeto tem de que **intenção e data valem mais que
   volume**.
4. *"As páginas canibalizam entre si."* URLs por busca caiu de 1,71 (11/09)
   para 1,41 (16/09) e **1,08** agora. O que sobrou não é canibalização entre
   páginas indexadas; é `/aulas-de-matematica-online` fora do índice há 30
   dias, com 33 links internos e três pedidos.
5. *"Título longo mata o clique."* Derrubada pela segunda vez, agora com dado
   próprio: os cinco títulos que produziram clique têm de 74 a 110
   caracteres, e a home, com 110, tem a melhor taxa de clique das páginas de
   serviço. O que separa clique de não clique nos dados deste ciclo é
   **posição e tipo de consulta**, não comprimento.
6. *"As cinco famílias avaliaram no Google."* A ficha mostra 4 avaliações, e
   uma é da própria dona do projeto. São **3 famílias**. O registro de 17/09
   anotou cinco por confirmação verbal; o número que vale é o da ficha.
7. *"O perfil não aparece no Maps por falta de avaliação."* Hipótese que eu
   teria escrito antes de ver os dados. No Maps aparecem perfis sem endereço
   com 2 e 15 avaliações; o da Taciane, com 4, não aparece em nenhuma das
   três consultas. O que ele tem de diferente é **não estar verificado**,
   e a verificação está travada na exigência de vídeo. Volume de avaliação
   segue sendo o critério das listas de IA; para aparecer no Maps, a hipótese
   mais forte agora é a verificação.
8. *"Página por bairro."* Quinta e sexta ferramenta contra: Planejador com
   filtro BH dá 50 buscas/mês para os cinco termos, e o autocompletar visto de
   BH não sugere nenhum bairro nem escola. Sugere "perto de mim" e "bh". A
   linha continua aberta por decisão de 06/09; nenhum dado novo a favorece.

**O que a medição confirmou**

- Os artigos de 18/09 são 34% das impressões e 8 dos 12 cliques do ciclo.
- O site está na **posição 6 orgânica** de `professor particular de
  matemática`, visto de BH, como único site individual de BH no top 10 além
  do brunoprofessorbh.com.br.
- A Visão geral por IA aparece nas cinco consultas nacionais e, na de
  `valor`, responde o preço na própria SERP: o artigo de preço tem 131
  impressões na posição 8,6 e zero clique. Consulta de preço virou consulta
  de citação, não de clique.
- `/sobre` pela terceira vez: melhor posição do site (3,7), zero clique em 39
  impressões. Não há consulta com "taciane" entre as 46 nomeadas: as
  impressões de `/sobre` vêm de consultas anônimas. O teste de busca de marca
  não fecha com este export.
- Google Business Profile: nome correto, área de atendimento sem endereço,
  categoria "Aulas particulares", DDD 32, fecha às 20h enquanto o schema do
  site diz 21h. Verificação pendente, o que bloqueia Desempenho e resposta às
  avaliações.

**Um sinal novo, ainda sem volume**

O autocompletar de `reforço escolar matemática` é inteiro por ano escolar
(2º ao 9º ano, ensino médio), e a única conversa do ciclo disse "buscando
aula de reforço". No Search Console, `aulas de reforço de matemática` está
entre as posições 3,5 e 6 enquanto `reforço de matemática` está na 50. A
página de reforço (`/reforco-escolar-matematica`) usa a forma que está na 50.
É o primeiro dado a favor da linha "por série" desde 06/09, e ainda é só
sugestão de autocompletar. Vira pergunta do Ciclo 2, não página.

**Decisões que ficaram com a dona do projeto** (detalhe no relatório):
verificação por vídeo da ficha; completar as cinco avaliações; horário da
ficha ou do site; serviços e posts na ficha; título da home para liberar a
página online (texto proposto no relatório, item 7); reposicionar a página
de reforço para "aulas de reforço"; analytics, com o gatilho atingido pela
terceira vez.

**Perguntas do Ciclo 2 (a partir de 03/11):** as sete do fim do relatório.
A mais barata e mais valiosa: o perfil verificado apareceu no Maps?

### Aplicado em 03/10 (itens 7 e 9 do relatório do Ciclo 1)

- **Home:** título passou a `Aulas particulares de matemática — online para
  todo o Brasil e presencial em BH | Taciane Andrade`, para deixar o termo
  "online" com `/aulas-de-matematica-online`. **Risco declarado:** a home tem a
  melhor taxa de clique (4 em 110). **Regra de reversão:** se no Ciclo 2 a home
  perder cliques e a página online não entrar no índice, volta o título antigo
  (`Aulas particulares de matemática online — Reforço escolar com professora
  da UFMG`).
- **Reforço:** título, descrição e H1 passaram de "reforço escolar de
  matemática" (posição 47) para "aulas de reforço de matemática" (3,5 a 6).
  Linha de base: 36 impressões, zero clique.
- Item 8 (preço do superior) já estava aplicado no commit anterior. Itens 1 a 6
  (ficha do Google) dependem da dona do projeto; 10 a 12 não têm mudança de
  código.

### Horário alinhado em 03/10 (item 3 do relatório do Ciclo 1)

Decisão da dona do projeto: seg-sex até **20h**, igual à ficha do Google. Ajustados
o schema (`closes`), `/contato` e `llms.txt`. Sábado segue 9h–14h.

### Cruzamento página × consulta, 03/10 (3 meses, aba Consultas por página)

Export do site inteiro contra o export filtrado em
`/professor-particular-de-matematica` (`search-console-2026-10-03/cruzamento/`).
O filtro da home sozinha não saiu; a diferença entre os dois é "todo o resto".

**A hipótese "home e página nova disputam o mesmo termo" não se sustenta com
este dado.** A página nova recebe sozinha as consultas `professor particular de
matemática` (6 de 6), `professora particular de matemática` (4 de 4),
`professor particular matematica` (3 de 3) e `professor particular de
matemática presencial` (2 de 2). Em `aula particular de matematica` ela tem 13
das 32 impressões, na posição 7,5 contra 9,1 do site todo: nas impressões que
sobram a posição implícita é ~10,3, pior que a da página. Em `professora de
matemática particular` o resto do site está na ~3, e a página, na 10,8: ali
outra URL ganha, e não dá para dizer qual sem o filtro.

**Limites:** amostra de 1 a 13 impressões por consulta, e a página soma só 41
das suas 62 impressões em consultas nomeadas. Nada aqui justifica mexer em
título; vira pergunta do Ciclo 2 se alguma dessas consultas passar a dar clique.

**Outros achados:** `ddd 32 quais cidades` (1 impressão) confirma que o
visitante estranha o DDD; a nota ao lado do número continua certa. As consultas
`reforço de matemática` (posição 51 a 59) e `aulas de reforço de matematica`
(3,5 a 6) reconfirmam o desalinhamento tratado no item 9. No celular, a página
nova tem 30 impressões na posição 9,7 e zero clique.

### Modelo de artigo do blog, 09/10 (estrutura, sem mudar texto)

Pedido da dona do projeto em 09/10, a partir do material de SEO, GEO e EEAT que
ela trouxe (checklist "Anatomia do AEO"). Nenhum título, descrição ou texto de
artigo mudou, e nenhuma data foi alterada: é mudança de modelo, que vale para
os 17 artigos sem que nenhum deles tenha mudado de conteúdo.

- **"Atualizado em" no topo do artigo**, ao lado de "Publicado em" quando as
  duas datas diferem. Antes, o cabeçalho mostrava só a publicação, e a data
  de atualização ficava apenas no rodapé.
- **Quadro de autoria** no fim do texto: foto, credencial, bio, link para
  `/sobre` e para o Superprof. Só para artigos da professora.
- **Edição: Flávia Vale**, com o LinkedIn, numa linha **separada** do quadro.
  Decisão de 09/10: a Flávia não assina artigo de matemática; a autoridade de
  conteúdo é da professora. No schema, vira `editor` do `BlogPosting`, e o
  LinkedIn entra como `sameAs` do nó `#flavia`, porque é perfil dela, com o
  nome dela.
- **`author` do `BlogPosting` resolvido pelo nome** do frontmatter. Antes,
  apontava sempre para `#taciane`, mesmo num artigo assinado por outra pessoa.
- **Sumário** automático quando o artigo tem quatro ou mais seções.
- **Capa opcional** (`image` + `imageAlt` obrigatório): vira `og:image`,
  `og:type=article` e `image` do `BlogPosting`. As capas serão geradas no
  Canva.
- **FAQ opcional** no frontmatter (`faq`): aparece visível e vira `FAQPage`
  com o mesmo texto. Os artigos existentes que já têm "Perguntas frequentes"
  no corpo **não** foram migrados: seria mudança de texto sem dado.

**Hipótese, a medir no Ciclo 2:** quadro de autoria e FAQ marcado aumentam a
citação dos artigos pelas IAs. Linha de base: na Fase 3 de 03/10, as citações
limpas foram de páginas de serviço e do artigo de preço, nunca de um artigo
editorial.

### Preço novo, 09/10

Decisão da dona do projeto: **online de R$ 45 para R$ 60**, e **presencial de
"a partir de R$ 50" para "a partir de R$ 70"**, para o presencial continuar
acima do online (o deslocamento está no preço, como o artigo de preço
explica). Vale para novos alunos; quem já é aluno segue no valor combinado,
e isso não aparece no site. Vigência `2026-10`.

- As páginas de serviço leem `site.preco` e mudaram sozinhas; as seis que
  exibem preço tiveram a data atualizada em `atualizacoes.ts`.
- Quatro artigos tinham o preço **escrito no texto**: o de preço e os três de
  prova de admissão (Coltec, CEFET-MG, Colégio Militar). Os quatro foram
  corrigidos e ganharam `updatedAt: 2026-10-09`, porque o que eles dizem mudou.
- **Regra nova no `check-conteudo.mjs` (`preco-divergente`)**: qualquer frase
  "aula online … R$ X" ou "presencial … a partir de R$ Y" que divirja do
  preço oficial (lido do JSON-LD da home) falha o comando. Provada: com o
  artigo do CEFET-MG no texto antigo, a varredura acusa as duas frases.
- `llms.txt` atualizado.

**O que observar no Ciclo 2:**
- A Visão geral por IA citava "R$ 45" em 03/10. Até o Google rastrear de novo,
  ela pode continuar citando o valor antigo. Linha de base: o preço citado em
  03/10 era R$ 45.
- O Superprof anuncia R$ 50. Antes, o site era mais barato que o Superprof;
  agora é mais caro. A decisão de 2026-09 de não alinhar foi tomada com a
  diferença no outro sentido, então volta a ser decisão da dona do projeto.
- O mercado medido: média de R$ 57/h no Superprof BH, na Visão geral por IA de
  09/10. R$ 60 por 50 minutos fica acima dessa média.

Também em 09/10: LinkedIn da professora no `sameAs` do `Person` e no quadro de
autoria dos artigos.

### Plano "máquina de receber alunos", 09/10

Pedido da dona do projeto. Está em
[plano-maquina-de-alunos-2026-10-09.md](plano-maquina-de-alunos-2026-10-09.md),
e os dados brutos que o sustentam em [dados-2026-10-09/](dados-2026-10-09/).

**O que os dados de 09/10 confirmaram**
- Os 4 artigos com escola, prova ou data têm **todos os 13 cliques do blog** em
  3 meses. Os 11 genéricos: 452 impressões, zero clique. Terceira confirmação
  de "intenção e data valem mais que volume".
- Recursos de IA do Google mostraram o blog 164 vezes; CEFET-MG em 55.
- Celular: 69% das impressões, taxa de clique 1,04%; computador 2,64%.

**O que a conta mostrou**
- O orgânico entrega ~1 conversa por mês. Para 4 alunos novos por mês são
  precisos ~20 (hipótese de taxas: 50% viram diagnóstica, 40% das diagnósticas
  viram aluno). Daí o plano ter cinco frentes, e não só conteúdo.

**O que ficou de fora**
- ENCCEJA: prova de 2026 foi em 23/08; as buscas de matemática do ENCCEJA têm
  50/mês. Reavaliar em março de 2027.
- O Trends de 09/10 incluiu ENCCEJA na comparação e achatou os outros termos em
  zero. A sazonalidade de `recuperação de matemática` segue sem medição.

### Frente B entregue, 09/10 — e 5 alunos novos

A dona do projeto informou em 09/10 que **chegaram 5 alunos novos**. A origem de
cada um não foi registrada; é exatamente o que a planilha de leads do plano
(seção 6) passa a responder. Sem ela, não dá para dizer se vieram do site, da
ficha do Google, do Superprof ou de indicação.

**Entregue (frente B):** três artigos novos (revisão do ENEM 2026, GAAL na
UFMG, álgebra do 9º ano) e quatro atualizações (recuperação, Cálculo 1, quanto
custa, CEFET-MG). Colégio Militar fica para 19/10, depois da prova de 18/10.
Regra nova `pauta-sem-ancora` no `check-conteudo.mjs`.

**Fatos conferidos em fonte primária para estes textos:** LDB art. 24, V, e
(Planalto); ENEM 2026, 2º dia de 5 horas, 13h30–18h30 (Inep, 08/10); ementa
oficial da MAT038 na UFMG, que é Rⁿ e não espaço vetorial geral, e não inclui
cônicas nem transformações lineares (IGC/UFMG); habilidades EF09MA06 a 09 da
BNCC; estudo da UFG sobre reprovação em Cálculo 1A.

**Divergência a anotar:** o resumo de busca da página do Superprof em BH diz
que **99%** dos professores oferecem a primeira aula grátis; o `CLAUDE.md`
registra **97%** (medição anterior). Não confirmado direto na página, que
bloqueia leitura automática. A conclusão não muda: aula grátis não é
diferencial.

### Colégio Militar depois da prova, 19/10 (item A5 do plano)

O Exame Intelectual 2026/2027 foi aplicado em 18/10. O artigo
`/blog/matematica-colegio-militar-bh-exame-intelectual` foi reescrito no
corpo: calendário de resultados desta edição (gabarito 19/10, recursos
20–21/10, resultados 13/11, 27/11 e 11/12, conforme o calendário divulgado), o
piso de 50% por prova, quem presta a edição de ingresso em 2028 e um plano de
um ano em três fases. As quatro semanas finais ficaram como uma seção. FAQ
passou a ser marcado (`FAQPage`).

**Título e descrição NÃO mudaram**, pela regra do projeto, mas hoje dizem uma
coisa vencida ("4 semanas até o exame", "é em 18 de outubro"). A troca fica com
a dona do projeto; proposta no PR. Linha de base de 09/10: 22 impressões e 1
clique em 3 meses, posição 4,8.

Os cartões de leitura relacionada que diziam "4 semanas até a prova", em quatro
páginas de serviço, passaram a "a próxima edição": era informação vencida
visível ao visitante. As datas dessas páginas avançaram para 19/10.

**A conferir:** uma fonte secundária fala em 15 questões por prova objetiva; a
cópia do edital no DOU lida em 09/10 diz 20 de matemática e 20 de português. O
artigo não cita o número.

---

## Mudança de modelo — 18/11/2026: só online, R$ 80

**Decisão da dona do projeto** (sem dado novo do Search Console; é decisão de
operação, não de SEO): encerrar o atendimento presencial e subir a aula online
de R$ 60 para **R$ 80**. Vale para novos alunos; quem já é aluno segue no valor
combinado.

**O que saiu**

- `/aulas-particulares-matematica-bh` (a página inteira era presencial) saiu do
  ar e responde 301 para `/aulas-de-matematica-online` em `public/_redirects`.
  Saiu também do cabeçalho, do rodapé, do `llms.txt`, de `leadMessages` e de
  `atualizacoes.ts`. Tinha histórico no Google (indexada desde 04/09), por isso
  redirecionamento e não 404.
- Oferta "Aula presencial", `serviceArea`/`geoRadius` e as cidades do raio
  saíram do JSON-LD (`LocalBusiness`, `Service` e `Service` superior); o
  `priceRange` virou `R$80`. O `address` de Belo Horizonte do `LocalBusiness`
  ficou: é onde a professora está, não uma promessa de deslocamento.
- `site.preco.presencialMin/Max` e o bloco `site.presencial` saíram do config.
- O card de preço (`Preco.astro`) ficou com um valor só; as seções "duas
  modalidades" das páginas de serviço e de matéria viraram uma só; a tabela
  online x presencial de `/aulas-de-matematica-online` perdeu a coluna do
  presencial; o título da home perdeu "e presencial em BH".
- FAQs e textos de 14 artigos (preço R$ 80, sem presencial; `updatedAt` e
  `precoVigencia` avançados para 18/11).

**Regra nova** em `scripts/check-conteudo.mjs`: `presencial-encerrado` falha
se qualquer página volta a oferecer presencial (raio em km, "na casa do aluno",
"local público", "atendo presencialmente", oferta ou raio no JSON-LD). Citar o
presencial como categoria de mercado e escrever "não há aula presencial"
continuam permitidos. `preco-divergente` passou a olhar só o online.

**Efeitos a medir no Ciclo 2 (a partir de 03/12)**

- A página de BH era a única com "presencial em BH" no título. O que ela
  rendia em impressões some; a leitura de BH nos Ciclos anteriores já mostrava
  que termos com "BH" não têm volume, mas os três artigos de admissão de BH
  continuam e agora recebem link de menos páginas.
- O artigo `como-ajudar-filho-matematica` perdeu o link da página de BH e
  ganhou um em `/professor-particular-de-matematica` para manter as 3 origens
  mínimas.
- O Google Business Profile e o Superprof ainda dizem "presencial" e R$ 50;
  isso é externo ao repositório e fica com a dona do projeto. Divergência de
  preço de novo (Superprof R$ 50, site R$ 80).
- A tabela de mercado do artigo de preço dizia "faixa de entrada, é onde eu
  estou" na linha de estudante de licenciatura (R$ 35 a R$ 60). Com R$ 80 isso
  deixou de ser verdade; o trecho foi retirado.
- Ensino superior segue sem valor publicado.

---

## Ciclo 2 — 03/12/2026

Relatório em [relatorio-ciclo-2-2026-12-03.md](relatorio-ciclo-2-2026-12-03.md);
dados em [dados-2026-12-03/](dados-2026-12-03/).

**Números:** 202 cliques, 15.470 impressões, 216 consultas distintas, posição
6,8 (Ciclo 1: 12, 835, 46, 9,1).

**O que a medição derrubou:** o cluster de contratação não estava mais em
zero clique (6 cliques). Hipótese de que a mudança de 18/11 teria custado
tráfego: sem queda visível no total, mas sem série por página para isolar.

**O que a medição trouxe:** o Copilot cita o site (159 vezes); 64% dos
cliques vêm de três artigos de prova de admissão; seis fatos errados de IA em 22 respostas (presencial, R$ 60, R$ 80 no
Cálculo I), todos com dado de antes de 18/11, abertos em `fatos-errados.md`.

**Não feito, e por quê:** nenhum texto ou título mudou (aguarda decisão da
dona do projeto, com a linha de base no relatório); `pendencias-indexacao.md`
não atualizada (faltou a Cobertura); leitura de IA só por API, em duas superfícies (Gemini e GPT mini do WaveSpeed, este com a ferramenta `web_search_preview` e instrução de sistema para pesquisar; só o gateway de LLM tem busca, o `any-llm` não); marcada como linha de base própria, fora da série de interface).

### Mudanças de 03/12/2026 (Ciclo 2)

Três títulos/descrições com data vencida trocados por decisão da dona do
projeto (tabela com antes, depois e linha de base em
[relatorio-ciclo-2-2026-12-03.md](relatorio-ciclo-2-2026-12-03.md)). Suporte
a Cloudflare Web Analytics entregue desligado, à espera do token. Pendente:
corpo dos artigos do CEFET-MG e do ENEM, e pedido de indexação das 9 páginas
alteradas.

### Corpos reescritos, 04/12/2026

CEFET-MG (pós-prova, com o cronograma e a distribuição de questões lidos no
edital 491/2026) e revisão do ENEM (plano por semana relativa, sem data
vencida). Títulos e descrições intactos. Detalhes e linha de base em
[relatorio-ciclo-2-2026-12-03.md](relatorio-ciclo-2-2026-12-03.md).

## 04/12/2026 — Levantamento de mercado pós-ENEM/Coltec

- **Derrubado por dado:** a hipótese "recuperação de matemática tem demanda em
  janeiro e fevereiro". O Trends de 5 anos (Brasil, semanal) mostra pico em
  dezembro todo ano (semanas de 04–11/12) e zero em janeiro e fevereiro
  (2022–2026). Limite: série normalizada pelo `cálculo 1`, válida só para o
  formato do calendário. A janela de recuperação é de ~25/11 a ~20/12.
- **Confirmado:** `aula particular de matemática` é quase invisível no Trends
  ao lado de `cálculo 1`, que tem demanda contínua (47–100 em todos os meses,
  sem sazonalidade forte) e relacionados de material (`pdf`, `stewart`).
- Detalhe e frentes: `levantamento-mercado-2026-12-04.md`.
