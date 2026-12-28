# Padrão Rede Cristã

Documento do padrão visual e de comportamento da Rede Cristã, decidido pelo
David. **Leia antes de mexer em qualquer tela de jogo.** Cada item diz
**o quê**, **onde** aplicar e **por quê**. Esboço mostrado ao David é sempre
fiel ao que vai subir: mesma arte, proporção, botões e elementos.

**Referência do padrão certo: OvelhaDoku** (`jogo-ovelhadoku.js`) — layout
celular em pé, regras visuais sempre visíveis, poderes redondos embaixo,
pause no Menu Cristão, vitória enxuta. Ao caprichar outro jogo, compare com
ele e não quebre o que já está certo nele.

## Regras gerais do David

- **Analisar e reaproveitar primeiro**: código e artes já geradas antes de
  criar algo novo; criar só o caminho que falta (ex.: um botão ligando no
  que já existe).
- **Não remover design** de nenhuma aba fora do pedido. Fluidez só por
  baixo dos panos, sem mudar visual nem mecânica.
- **Segurar e subir junto**: mudanças ficam locais; publicar só quando o
  David mandar, numa atualização só (ele aprova a permissão do GitHub).
- **Nada forçado**: plataforma leve no A12; jogo só baixa se a pessoa tocar
  em **Baixar jogo**, pra jogar offline. Nada baixa sozinho.
- **Sem emojis** nas intros, lobby, menu e telas novas. Sem alertas nativos
  com OK: aviso dentro da tela; botão desabilitado quando vazio/inválido.
- **Só primeiro nome, padrão sempre**: mesa, partida, chat, avisos e final
  mostram só o primeiro nome, uma linha. Nome completo só em denúncia,
  `title` e aria-label (onde precisa identificar).

## Layout de tela (celular em pé primeiro)

- Modelo **celular em pé**; PC é adaptação proporcional, nunca arte de
  celular esticada (intro do PC tem arte larga própria).
- Conteúdo **mais alto na tela**, topo aproveitado, textos secundários
  pequenos, botões alinhados, nada desnecessário nem repetido.
- Nada estoura a largura: sem rolagem horizontal residual; grades com
  `minmax/1fr`, última fileira incompleta centralizada, lacunas/cartas
  encolhem conforme a quantidade em vez de cortar.
- **Caixa de texto no limite de baixo** sempre que houver caixa de texto,
  acompanhando o teclado (`visualViewport`): campo visível, conteúdo
  principal (lousa, temas, cartas) nunca espremido nem escondido.
- Tema de cada jogo é **leve, só no fundo** (gradiente nas cores da intro,
  sem imagem nova, blur ou partícula), pra ficar fluido no A12.

## Intro dos jogos

- **Jogo rápido/solo** (OvelhaDoku, Casais da Arca): arte temática vertical
  3:4 ocupando a largura, slogan dentro da arte, só **Jogar/Continuar**
  embaixo. Sem sala, sem selo Novo, sem tarjeta de nível/pontos.
- **Jogo de sala** (Infiltrado, Desenho, Stop, Uno, Salve a Ovelha e De
  dois em dois): arte temática larga no topo com referência do tema,
  tarjeta de jogadores alinhada, **2 salas padrão (Belém e Nazaré)**,
  **Salas / Criar sala / Jogar**. Entrar dentro das salas, texto
  centralizado; com gente, só "N dentro" curto.
- **Itens na intro** (David, 28/12/2026): jogo com itens/cartas/peças/
  poderes com efeito ganha botão **Itens** na intro, no mesmo padrão
  visual — **balão transparente sobre a arte** (sobreposto na borda de
  baixo da arte, centralizado), escrito **Itens** com ícone desenhado,
  fundo transparente e borda/texto no **tema do jogo** (Uno vinho/
  dourado, Infiltrado roxo, OvelhaDoku azul-marinho/dourado). Não fica
  solto entre arte e Jogar nem ao lado da tarjeta. Tocar abre
  a galeria dos itens; tocar num item/carta/peça abre a **bio** do que
  ele faz, com Voltar aos itens e Fechar. Mesmo caminho no Menu
  Cristão (extra **Itens**) e nas Regras, sem duplicar galeria/bio.
  Hoje: Uno (cartas do baralho), Infiltrado (Anjo/Sacrifício),
  OvelhaDoku (Dica/Leão/Ovelha) e Pedras da Fé (folha das pedras). Jogo novo com itens já nasce assim;
  jogo sem item com efeito não ganha o botão.
- Entrada **sempre pela intro** (exceto convite aceito): nenhum jogo entra
  direto na mesa, nenhuma etapa anterior pisca, intro abre na hora sem
  esperar rede. Salão de Jogos também passa pela intro com a sala
  escolhida ("Entrar na sala").

### Pedras da Fé — De glória em glória (nome e desenho do David, 28/12/2026)

- Nome do jogo: **Pedras da Fé**. Intro **solo igual OvelhaDoku**,
  no tema único da Rede Cristã e no mesmo padrão bonito dos demais
  jogos: arte temática vertical, slogan
  **"De glória em glória"**, Jogar/Continuar, Baixar jogo, sair e Menu
  Cristão. Arte aprovada:
  `~/workspace/projects/media-generation-arte-vertical-3-4-de-t-tulo-de-0-2635598e-d0fa-48c9-8a43-2ce15ddf5f70.webp`;
  capa aprovada:
  `~/workspace/projects/media-generation-capa-de-jogo-mobile-crist-o-bo-0-92354fc1-32ce-441c-94ca-5ade5ad908b1.webp`.
- **Imagem do botão Itens** (David, 28/12/2026): a folha completa das
  pedras aprovada é a referência visual dos itens, no mesmo estilo da
  matriz do Uno — botão **Itens** em balão transparente sobre a arte,
  galeria das pedras e, ao tocar numa pedra, **bio** do que ela faz.
  Arquivo de referência (fora do repo, não subir binário pelo conector):
  `~/workspace/projects/media-generation-folha-completa-de-pedras-ilust-0-6e6a52df-df64-47de-b90a-838d05a76968.webp`.
  Pedras recortadas leves da folha em `jogo-pedras.js`, sem mexer
  na ilustração; nada baixa forçado, só ao tocar em **Baixar jogo**.
  A mesma folha é a galeria do botão **Itens** (bio ao tocar).
- Pedras ilustradas com **número, nome e cor individual**:
  2 Semente rosa, 4 Broto verde claro, 8 Folha azul, 16 Ramo marrom,
  32 Oliveira preta, 64 Videira roxo, 128 Palmeira turquesa,
  256 Cedro laranja, 512 Árvore da Vida dourada, 1024 Noé,
  2048 Abraão, 4096 Moisés, 8192 Davi, 16384 Salomão, 32768 Elias,
  65536 João Batista, 131072 Jesus; Jesus + Jesus = **Deus** branco
  (não dobra mais); **Pomba do Espírito Santo** neutra, cai aleatório.
  Cores repetem nos personagens conforme a folha aprovada.
- Mecânica: peça **cai de cima sem parar**; **arrastar a pedra leve**
  pra escolher a coluna (só troca coluna/transform, sem redesenhar
  a grade no arrasto, pra não travar no A12), tocar na coluna ou
  setas também; sempre cai a **menor peça que tiver na grade** (enquanto tiver
  2 só cai 2; menor virou 4, só cai 4), fora a Pomba aleatória. Duas
  iguais juntam e **dobram**.
- Fases (cada uma recomeça grade vazia): **1** — 5 colunas, meta 512;
  **2** — 6 colunas, meta 1024; **3** — 7 colunas, meta 2048;
  **4 sem fim** — grade **8x8**, personagens continuando a dobrar.
- Poderes desenhados: Noé arrasta a pedra que quiser por cima; Moisés
  quebra uma do lado que quiser e ela some; Davi remove todas as peças
  Davi; Salomão dá 5 sequências; Elias cai fogo e elimina as dele;
  João Batista batiza 5 peças (com água, neutras); Jesus escolhe
  5 pedras no arrebatamento; Deus transforma todas em volta dele em
  Jesus e deixa o espaço dele vazio. Poder de Abraão e da Árvore da
  Vida ainda não definidos — não inventar sem o David.

### Quem Sou Eu Bíblico e Mapa Bíblico (David, 28/12/2026)

- Categorias do carrossel: **Jogando e aprendendo**, **Arcade** e
  **Manutenção**. Quem Sou Eu Bíblico (9º) e Mapa Bíblico (10º)
  nascem em **Jogando e aprendendo**.
- **Quem Sou Eu Bíblico** — slogan **"Descubra quem eu sou"**, intro
  solo igual OvelhaDoku, arte aprovada
  `~/workspace/projects/media-generation-arte-vertical-3-4-de-t-tulo-de-0-d1152bde-f8da-4b76-af9d-07cb39aa8cf7.webp`.
  **100 personagens ilustrados** (incluindo Lázaro e discípulos),
  **sombra se mexendo** na sala, pergunta bíblica com texto e
  referência; **fácil com 4 opções**, **difícil digitando**;
  narração lendo dica/opções com a **voz do narrador do jogo do
  Davi** (mesmo interruptor `rc_narrador_jogos`, ritmo e voz pt-BR;
  falas novas sem gravação própria usam esse caminho).
- **Mapa Bíblico** — slogan **"Jornada da Fé"**, capa pode ser um
  mapa: arte aprovada
  `~/workspace/projects/media-generation-capa-vertical-3-4-de-jogo-mobi-0-7a9d73ee-8e57-4588-8134-e0ff13a1e64e.webp`;
  no jogo, **desenho bonito do mapa da Galileia** aprovado
  `~/workspace/projects/media-generation-desenho-top-de-mapa-b-blico-da-0-6a9fec9c-ad3a-4c80-b720-f60ce03afd8b.webp`,
  **grande e arrastável** pra navegar por cima (**sem setas**;
  dois dedos aproximam), **5 perguntas por fase**, lugar acertado
  **fica aceso**, **nível sobe a cada 5 fases**, narração do
  narrador do Davi. Arrastar reaproveita o ajuste da capa do
  perfil (janela + camada-mundo só com `transform`, leve no A12).

### Jogos novos bugados — tela cheia/central (David, 28/12/2026)

- **Todos os novos** (Pedras da Fé, Quem Sou Eu Bíblico, Mapa
  Bíblico, Cartas Bíblicas, Fugindo do Egito, A Viúva e o Azeite)
  nasceram bugados de tela no A12: deslocada/cortada, marrom,
  tela cheia sem dar pra ver. Regra: conferir **antes de publicar**
  no tamanho do A12 pelo **caminho exato dos primários** abaixo —
  conteúdo inteiro visível ou rolando na vertical (nunca cortado
  pelo `overflow:hidden`), pause/Menu Cristão sempre visível.
- Quem Sou Eu: retrato encolhe pela altura da tela e o palco rola;
  Egito/Viúva: fullscreen deitado é só deles (joystick), com resize
  pós-lock. Solo em pé nunca força fullscreen.

### Caminho exato de entrada dos primários (David, 28/12/2026)

Primários certos: **OvelhaDoku** (`jogo-ovelhadoku.js`, `.jo-tela`)
e **Casais da Arca** (`jogo-memoria.js`, `.jm-tela` — não confundir
com `jogo-arca.js`, joystick em manutenção). Jogo novo nasce
copiando este caminho, sem inventar outro, pra não precisar testar
defeito no aparelho:

1. **Registro no `index.html`**: `ARQUIVOS_JOGOS[id]=['jogo-x.js',
   'iniciarJogoX']`; arquivo só carrega sob demanda ao tocar
   (`carregarJogoSobDemanda`, timeout 12s + 1 nova tentativa).
2. **Despacho igual pra todos**: intro → Jogar →
   `iniciarJogoX(document.getElementById('jogos-conteudo'),
   {faseInicial, restaurarEstado, obterProgresso,
   salvarProgresso, mostrarVersiculo, obterSupabase, obterUsuario,
   aoSair:renderizarJogoDavi})`, com `#jogos-conteudo` sem `hidden`
   antes (senão abre invisível).
3. **Início da função**: resolve container (string ou elemento),
   sem container retorna `null`; `if(E) fecharInterno(false)` (uma
   sessão por vez); `injetarCss()` uma vez; remove tela antiga pelo
   id `jogo-x-tela`.
4. **Tela montada direto no `document.body`** (nunca dentro do
   carrossel/`#jogos-conteudo`, que tem transform e desloca/corta),
   com CSS só `position:fixed;inset:0;z-index:999;
   overflow:hidden;overscroll-behavior:none;
   touch-action:manipulation;display:flex;flex-direction:column`
   (+ fundo/tema do jogo). **Sem `height:100dvh` junto do
   `inset:0`** (o inset já prende nos 4 lados; `100dvh` com barra
   do Chrome corta embaixo — era o defeito dos novos), sem
   `width/max-width/margin/transform` de conserto na tela.
5. **Conteúdo encolhe pela altura**, como a grade do OvelhaDoku
   (`width:min(94vw,520px,calc(100dvh - 330px))`) e a do Casais
   (`min(560px,100%,calc((100dvh - 242px)*proporção))`): palco
   `flex:1;min-height:0`, HUD/pause fixos no topo, painel/caixa
   com `max-height` + `overflow:auto` próprio. Exceção registrada:
   Quem Sou Eu mantém `overflow-y:auto` na tela como rede de
   segurança (retrato `min(190px,48vw,26dvh)`), porque dica +
   opções variam de altura.
6. **Classe da tela nas listas do `index.html`**: `body:has(...)`
   (esconde nav/header/player e trava rolagem) e trava central
   `left/right:0;width:auto;max-width:100vw;margin:0;
   transform:none` — jogo novo entra nas duas listas no mesmo
   commit, senão o fundo do app vaza/desloca.
7. **Sair**: `fecharInterno` remove a tela do `body`, limpa
   timers/listeners e chama `aoSair` uma vez; reentrar monta tela
   nova limpa (teste de entrada cobre capa → intro → partida →
   Menu Cristão → sair → reentrar → voltar nos 13 ativos).

Conferido e alinhado em 28/12/2026: Pedras, Quem Sou Eu, Mapa e
Cartas tiraram o `height:100dvh` (Cartas também os hacks de
largura) e ficaram só no `inset:0` dos primários; Egito/Viúva já
eram `inset:0` (fullscreen deitado só no joystick deles).

## Sala / lobby e mesa

- **Mesa redonda padrão**, proporcional à tela: painel quadrado
  `min(100%,420px)`, mesa central de 54% com ícone do jogo + "SALA",
  **só as cadeiras da sala** (4 mostra 4, 8 mostra 8, 10 mostra 10).
- **Sentar automático** ao conectar (anfitrião, convidado, Belém/Nazaré);
  tocar lugar vazio troca; tocar no próprio levanta e não senta sozinho.
- Salas criadas são **públicas, sem código**; opção de **trancar com
  senha** (cadeado aberto/fechado + "Sala pública/trancada"; tirar senha é
  lixeira pequena desenhada). Convite de amigo entra direto.
- **Quantos jogadores**: título escrito uma vez, só **esferas com número**,
  sempre alinhadas — 4 em 4 até 8; sala de 10: `1 2 3 4 5 / 6 7 8 9 10`;
  escolhida dourada. Tocar muda o tamanho na hora e realoca quem ficou
  fora; só barra se houver mais gente sentada que o número, com aviso.
- Convidar amigos e Trancar menores e finos; janela de convidar
  centralizada e alinhada. Lobby **rola na vertical até o fim** (mesa,
  esferas, bots, chat), sem rolar de lado. Chat da sala embaixo, microfone
  só no Menu Cristão (não na caixa de texto).
- Aba Jogos limpa: carrosséis **Jogando e aprendendo** (solo de
  ensino: Fugindo do Egito e A Viúva e o Azeite restaurados
  28/12/2026 — 2D leve em canvas, sem Three.js — Casais da
  Arca, OvelhaDoku, Pedras da Fé, Quem Sou Eu Bíblico e Mapa
  Bíblico), **Arcade** (jogos de sala: Infiltrado, Desenho,
  Stop, Uno, Salve a Ovelha) e **Manutenção** (5 de joystick
  pesados: capa/intro ficam,
  Jogar vira "Em manutenção", Baixar visível desabilitado),
  Salão de Jogos
  recolhido por padrão, capa
  lateral só centraliza (nunca abre), sem linha/letrinhas/pontos no topo.

## Pause / Menu Cristão (não pode bugar em nenhuma situação)

- Nome do padrão: **Menu Cristão**, em todo jogo. Painel azul-marinho tema
  único da rede, sem colorido, itens alinhados em lista com ícone
  desenhado, **só Continuar dourado** em destaque, Sair discreto.
- Ordem padrão: **Continuar → Regras → Microfone da sala (sala) → Louvor
  → Salvar → Avise o criador → Sair**. Extra só do jogo (Itens no Uno,
  Infiltrado, OvelhaDoku e Pedras da Fé; Chat no Salve). Sem Fechar/voltar duplicado:
  sair pelo menu.
- Botão padrão: **esfera branca com três pontinhos ⋮ no canto superior
  direito**, igual em intro, lobby, partida, final e chat — **sempre
  visível**, inclusive com teclado aberto e rolando o lobby (fixo no
  canto). Nos solos, pause no canto superior direito do HUD.
- Abrir/fechar **recentra sempre**: sem deslocamento, corte ou rolagem
  horizontal residual, no quadro seguinte ao toque também
  (`recentrarTelaJogo` + `requestAnimationFrame`).
- Painel **centralizado e dentro da tela**, acompanhando o teclado
  (`visualViewport` no fundo do painel): caixa com `max-height:100%` e
  rolagem interna; Continuar/Sair nunca atrás do teclado nem fora da tela.
- Pausa sem texto de regras no painel: regras só no item **Regras**
  (painel próprio com Voltar). Informação curta no topo: Menu, jogo,
  fase/nível e placar curto.

## Partida e final

- Sequência padrão enxuta: intro curta da fase, vitória curta; narrativa
  e versículo **uma vez só**, sem repetir nas duas telas.
- Vitória enxuta: só **Próxima/Próximo e Sair** (destaque dourado + Sair
  discreto), sem faixa de placar detalhada, versículo uma vez com Abrir
  na Bíblia quando houver.
- Vez indicada com **círculo/anel em volta da foto** (Infiltrado) ou luz
  em quem está na vez (Uno: JESUS! em 5s, descartar em 10s, sem explicar
  cada carta). Empate no Infiltrado: rodada de desempate só dos empatados
  descrevendo, resto vota entre eles. Na vez da pessoa, o chat já abre.
- Stop: placar só **líder e vice**; tema em balão bem exposto, textos
  secundários pequenos, botões só com texto.
- Desenho: lousa sempre visível e proporcional (maior pra quem desenha,
  menor pra quem assiste), ferramentas compactas embaixo, cores em
  fileira sem órfãs, foto de perfil verdadeira da conta local.
- OvelhaDoku (referência): faixa de **regras visuais sempre visível**
  (1 ovelha por cor / por linha e coluna / não se tocam, mini-grades),
  **X branco grande** preenchendo o quadrado, ovelha grande e visível no
  quadrado, **poderes em botões redondos grandes embaixo** com contador
  no canto. Toque 1x marca X, 2x tenta a ovelha.

## Voltar, progresso e fluidez

- **Sair do app e voltar permanece no jogo**: marcador local do jogo
  aberto; ao reabrir volta pra intro daquele jogo com Continuar/Entrar na
  sala, nunca cai na aba Jogos. Sair de verdade limpa o marcador.
- Pontos/fase/nível e jogo em andamento salvam até offline e sincronizam
  quando a internet volta; partida de sala online não continua offline.
- Abertura leve: scripts de jogo sob demanda (só ao tocar), capas dos
  jogos visíveis ao entrar na aba Jogos, carregamento com limite de tempo
  e erro claro com voltar — **nunca tela branca**. Sem animações infinitas
  decorativas pesadas; respeitar `prefers-reduced-motion`.
- **Capa preenche o card inteiro sem cortar** (David, 28/12/2026:
  "capas só Cartas preenche certo design"; Quem/Pedras com faixas
  pretas cima/baixo): toda capa em `capas-jogos.js` no quadro exato
  **288×475**, igual à do Cartas, e o tile do carrossel na mesma
  proporção com a cena em 100% — sem faixa reservada embaixo, selo
  vira etiqueta por cima da arte. Arte de outra proporção entra
  inteira (nunca cortada, nunca esticada) com o fundo preenchido pela
  própria arte ampliada, desfocada e colorida (sem faixa preta);
  `object-fit:cover` no quadro de mesma proporção preenche sem corte.
  Capa nova já nasce 288×475.
- Intro do app: só a arte nova (emblema cruz dourada e pomba), sem
  elemento antigo por cima, sem "CARREGANDO" fantasma, proporcional no
  PC. Ícone novo em todos os lugares; se o Android segurar o antigo,
  reinstalar troca.


## RedeChat

- **Celular**: lista com procura; pressionar a conversa aparece
  **Fixar** (fixada fica no topo, com alfinete). Conversa em tela
  cheia, barra de cima em cor padrão fixa (azul-marinho, não muda
  na edição/tema), seta voltar bem visível e menu ⋮ acompanhando
  a seta. Caixa de texto mais baixa, no limite de baixo da tela
  (safe-area + teclado).
- **Cor por cargo** no nome (lista e cabeçalho): pastor azul,
  pastora rosa, **criador dourado, moderador vermelho**; cargo
  escrito no cabeçalho junto do @. Só primeiro nome na lista e
  no cabeçalho (@ identifica).
- **Foto e áudio de verdade**: foto da câmera/galeria comprimida,
  áudio gravar/cancelar/enviar/ouvir; mídia fora do texto na
  tabela `mensagens_midias` (bloco no fim do `supabase.sql`,
  rodar uma vez no SQL Editor). Sem o bloco, o app avisa que
  falta ligar no banco — nunca finge que enviou.
- **Menu da conversa**: tema, bloquear/desbloquear e apagar
  conversa; na própria mensagem, ⋮ com **Editar** e **Apagar**.
- **Barra de escrever igual zap** (David, 28/12/2026):
  microfone **desenhado** branco no círculo (vira avião de
  enviar com texto), **emoji 🙏 mantido** ao lado da caixa.
- **Carta no chat aparece pra pessoa saber**: doação/pedido de
  troca vira cartão na conversa (figura, nome, raridade e
  botão Receber/Enviar uma de volta), a conversa rola até ele
  ao enviar/receber e a prévia na lista diz a ação e o nome da
  carta (ex.: "Pedido de troca de carta: Elias").
- **Áudio do chat sem travar** (David, 28/12/2026): gravar/
  enviar/ouvir áudio **pausa os demais sons da Rede** (louvor,
  rádio, YouTube, posts, narração); **Cancelar gravação funciona
  na hora** (desliga microfone e limpa a barra sem esperar o
  `onstop` do Android); áudio que não baixou não fica
  "Carregando áudio…" travado — vira **toque para carregar** e
  tenta de novo (com teto de espera). **Voltar do áudio**:
  terminou de ouvir/enviar/cancelar, o som da Rede **volta
  tocando só se estava tocando antes**; se não estava, **não
  toca** — vale também na **volta/abertura do app** (saiu
  tocando há pouco, volta tocando do mesmo segundo; saiu
  pausado, abre pausado esperando o play). Pausar na mão
  durante o áudio do chat não religa sozinho.
- **PC igual WhatsApp Web**: perfis/conversas à esquerda com
  barra de procurar, sem torre de botões e sem botões/menu no
  topo da lista; conversa à direita com a mesma barra padrão e
  caixa de texto padrão embaixo.

## Checklist obrigatório antes de publicar jogo

Nenhum jogo sobe sem conferir, no código e em simulação de entrada:
intro visível sem etapa anterior, sair da primeira interface,
Jogar/Continuar, Itens na intro quando o jogo tem itens/cartas/
peças/poderes (galeria → bio ao tocar), Baixar só ao tocar, mesa redonda só com as cadeiras
da sala, sentar automático, pause/Menu Cristão em intro, sala,
partida, final, chat e teclado sem deslocar/cortar/sumir, tamanho
celular em pé, estilo e slogan na arte, só primeiro nome, sair do
app e voltar permanece no jogo/fase, recipiente do jogo nunca
escondido ao montar, snapshot antigo/quebrado nunca congela a tela,
canal de sala criado uma vez só (intro não assina o canal da sala;
"N dentro" vem do diretório de salas) e toda espera de rede com
teto e erro claro com voltar. Jogo que congelar/invisível entra em
manutenção (capa/intro ficam) até passar no checklist inteiro e o
David mandar reativar.

## Onde fica o quê

- `index.html` — núcleo, abas, carrosséis, carregador de jogos, baixar
  offline, marcador de jogo aberto.
- `jogo-*.js` — um arquivo por jogo (IIFE, `iniciarJogoX` +
  `JOGO_X_DADOS`); Arcade: `jogo-memoria.js` (Casais da Arca),
  `jogo-infiltrado.js`, `jogo-ovelhadoku.js`, `jogo-desenho.js`,
  `jogo-stop.js`, `jogo-uno.js`, `jogo-salve.js`, `jogo-pedras.js`
  (Pedras da Fé), `jogo-egito.js` (Fugindo do Egito, restaurado),
  `jogo-viuva.js` (A Viúva e o Azeite, restaurado),
  `jogo-quemsoueu.js` (Quem Sou Eu Bíblico) e `jogo-mapa.js`
  (Mapa Bíblico), os dois em Jogando e aprendendo;
  manutenção inclui
  `jogo-arca.js` (De dois em dois, interface de salas).
- `biblia-365.js` — aba Bíblia no tema do esboço nas 3 cores (menininho
  azul, princesinha rosa, dark), diário, prova, certificado e camisa.
- `sw.js` / `manifest.webmanifest` — PWA, cache e ícone.

## Código matriz — por que não estava funcionando (David, 28/12/2026)

A matriz **existia**, mas não estava funcionando porque ela era só
documento: mexia-se no jogo sem reler a matriz, sem simular a entrada
e publicava-se direto. Resultado: jogo invisível 2x, Stop congelado
em 7 atualizações, Uno travado pelo mesmo caminho. A partir daqui a
matriz é **checklist obrigatório antes de publicar qualquer jogo** —
sem passar em todos os itens, não sobe; segura local e junta.

### Checklist obrigatório de publicação de jogo

1. **Entrada visível**: intro abre na hora, visível, sem etapa
   anterior piscando, sem entrar direto na mesa, **nunca tela
   branca/invisível**. Recipiente do jogo nunca escondido ao montar
   (o `hidden`/CSS do pai esconde o filho mesmo `position:fixed`).
2. **Voltar/seta**: seta da intro desenhada em SVG simétrica,
   **centralizada bem no meio do botão** (caractere `‹` renderiza
   torto conforme a fonte), 44px, toque fácil, volta de verdade
   (`aoSair`). Lobby/partida sem voltar duplicado: sair pelo
   **Menu Cristão**; final com Sair/Voltar no padrão.
3. **Pause/Menu Cristão**: ⋮ esfera branca canto superior direito
   **sempre visível** (intro, lobby, partida, final, chat, teclado,
   rolando), abrir/fechar recentra sem deslocar/cortar, painel
   dentro da tela acompanhando o teclado, só Continuar dourado.
4. **Jogar/baixar**: Jogar/Continuar e **Baixar jogo** só ao tocar,
   nada forçado; manutenção = capa/intro ficam, Jogar vira
   "Em manutenção" desabilitado, Baixar visível sem funcionar,
   convite/Salão/marcador/snapshot não entram na sala interditada.
5. **Mesa**: redonda padrão proporcional, só as cadeiras da sala,
   sentar automático, esferas de quantos jogadores alinhadas,
   só primeiro nome, caixa de texto no limite de baixo.
6. **Tela/estilo/slogan**: celular em pé primeiro, arte temática
   com slogan dentro, sem emojis na intro/lobby/menu, tema leve
   só no fundo, nada estoura a largura, conteúdo alto e alinhado.
7. **Canal observador (causa do congelamento)**: observador da
   intro **não pode congelar a entrada**. Se assinar o mesmo canal
   da sala, entrar espera a remoção (`removeChannel` é assíncrono,
   teto 1,5s), `canal.on('broadcast')` sempre protegido com uma
   nova tentativa em canal limpo e erro claro voltando pra intro —
   nunca lobby "Falando/conectando" com toque morto e sem timer.
   Presença/anúncio só fazem `track()` quando algo muda (track
   igual gera sync → redesenho → track: loop que congela).
8. **Snapshot/marcador**: sair do app e voltar permanece no jogo
   (intro com Continuar/Entrar na sala); snapshot antigo/quebrado
   é validado e descartado sem congelar; sair de verdade limpa.
9. **Cache**: jogo baixado antigo nunca manda pra sempre — só o
   cache da versão atual vale, baixado só offline sem cópia atual
   e a rede atualiza a cópia baixada; scripts locais com `?v=`
   da versão pra não misturar arquivo antigo com index novo.
10. **Simulação antes de subir**: entrada simulada de cada jogo
    tocado (intro → Belém/Nazaré → lobby sentado → iniciar →
    partida; solo: intro → partida → pause), incluindo canal já
    assinado, snapshot pendente e sala antiga. `node --check` em
    tudo que foi tocado. Sem simulação, não publica. Teste
    repetível dos 12 ativos (capa → intro → partida → sair →
    reentrar): `testes/entrada-7-arcade.js` (instruções no topo
    do arquivo). Sair tem que **remover a tela do jogo** e a
    biblioteca voltar com a capa — Desenho/Uno/Salve não
    removiam e a pessoa ficava presa no lobby morto
    (28/12/2026); Infiltrado e os solos já removiam.
11. **Segurar e juntar**: publicar só quando o David mandar, numa
    atualização só, conferindo a `main` antes (outro Muse pode
    ter publicado) e verificando versão/SW depois do merge.

**Referências certas**: OvelhaDoku (solo: regras visuais, layout,
pause, vitória enxuta) e Infiltrado (sala: intro, mesa, primeiro
nome, vez no círculo, chat na vez, desempate, final limpo). Jogo
novo ou correção nasce comparando com os dois.

## Cartas Bíblicas — Estilo Carta (batizado por David, 28/12/2026)

Nome do estilo visual: **Estilo Carta**. É o padrão de interface
colecionável da Rede Cristã, nascido nas Cartas Bíblicas e
reaproveitável onde houver carta/pacote/álbum. Não é jogo jogável
de partida: é colecionar e ensinar.

### Tela aprovada (referência fiel)

David aprovou com "Isso aqui exatamente..." a tela ilustrada do
jogador: `~/workspace/projects/media-generation-tela-ilustrada-de-celular-em-p-0-591f380b-d759-47a7-a513-b11abdd06831.webp`
Arte larga de apoio (pacotinhos/carta no mesmo estilo):
`~/workspace/projects/media-generation-arte-larga-de-t-tulo-de-jogo-m-0-8379ab29-b9e5-4b7f-ba85-0616828ec514.webp`

Esboço mostrado ao David tem que ser **ilustrado igual a essa
tela**, não desenho simples de caixas: ele aprova vendo se ficou
bonito, senão nem faz o jogo.

Estrutura da tela (celular em pé, modelo de jogo da matriz):
1. Topo padrão: voltar pra sair à esquerda, ⋮ Menu Cristão em
   esfera branca à direita.
2. Arte larga temática ocupando a largura: **CARTAS BÍBLICAS**,
   slogan dentro da arte **"Colecione e aprenda"**, Rede Cristã
   no topo da arte, cartas ilustradas bonitas dos lados.
3. Dois pacotes lado a lado, nome único em cada um:
   - **Comum** — pacote **azul**, cronômetro **12h**
     (`12:00:00` rodando), botão **Abrir** dourado embaixo.
   - **Especiais** — pacote **roxo**, cronômetro **24h**
     (`24:00:00` rodando), botão **Abrir** dourado embaixo;
     cartas Épica, Rara, Lendária etc.
   Cada pacote vem **4 cartas**. Sem botão desenhado no saquinho:
   tocar no pacote/botão Abrir mostra abrindo e revela as cartas.
4. Botão **Álbum** grande logo abaixo (só "Álbum", aproveitando
   o espaço que sobra quando os botões de sala saem).
5. **Baixar jogo** padrão embaixo, só baixa ao tocar.
Sem Salas/Criar sala/Jogar/quantos jogadores nessa versão: os
botões que saem fazem o resto descer e a arte ficar maior.

### Carta, pacote e álbum

- **Carta**: uma por vez no meio da tela, figura ilustrada bem
  desenhada no estilo da arte aprovada, **apenas o nome** em cima,
  selo **NOVA** quando é nova. Embaixo da figura: quem ele era,
  o que ele tinha que fazer (missão), poderes etc. e o versículo
  com caminho pra pesquisar. Sem força/número de poder de jogo:
  é pra ensinar. Nomes na sequência bíblica.
- **Pacote**: pacotinho top igual ao da arte (azul Comum, roxo
  Especiais), toque para abrir, mostra abrindo antes de revelar.
  Pacote **inteiro visível**, sem cortar o fim, e **sem escrita
  Comum/Especiais duplicada acima** — o nome já está no pacotinho
  (David, 28/12/2026, foto no A12).
- **Álbum colecionáveis**: só a página (Página N · x/9), grade de
  cartas com espaço vazio numerado do que falta, sem desenho do
  pacote; tocar numa carta abre a carta grande.
- **Setas**: botão seta próximo e seta voltar embaixo, na carta
  e no álbum. Em cima só o botão de pause/Menu Cristão (além do
  voltar padrão da intro).
- Carta leve: figura pequena/comprimida sem mudar o desenho,
  nada baixa forçado; só ao tocar em Baixar jogo.
- **Figura ilustrada de verdade** (David, 28/12/2026: "cartas não
  estão com ilustração, apenas desenho"; depois: ilustração do
  chat não agradou): cada cartinha com a **mesma pegada ilustrada
  bonita da entrada do app / Uno / Pedras 2048** — ilustração
  mobile vibrante azul-marinho/dourado, busto grande expressivo,
  sem pintura realista nem desenho genérico. Folhas v2 de
  personagens (4×5 + Besta/Anticristo em
  `~/workspace/projects/cartas-folhas-v2/`) comprimidas leves
  (800px, célula 200px) dentro do `jogo-cartas.js` sob demanda —
  recorte por `background-position`, sem baixar imagem por carta
  e sem desenho SVG genérico na carta/álbum/chat. No chat a
  figura é grande (148px), não iconezinho.

### Efeitos de botão do Estilo Carta

Efeito bonito sem pesar no A12: só `transform`/`opacity`, sem
redesenhar a tela, sem blur animado nem biblioteca.
- **Apertar**: botão/pacote encolhe leve (`scale(.97)`) e volta,
  com brilho dourado rápido passando (shine) no Abrir/Álbum.
- **Abrir pacote**: pacote balança/pulsa, rasga/abre com luz
  dourada e as 4 cartas saem uma a uma virando (flip) pra frente.
- **Carta nova**: selo NOVA entra com pop e brilho; carta rara/
  épica/lendária com aura na cor da raridade (roxo nas especiais).
- **Setas**: toque desliza a carta/página pro lado, sem pulo.
- **Cronômetro**: número tabular rodando sem mexer o layout;
  zerou, botão Abrir acende/pulsa chamando o toque.
- Pause/Menu Cristão por cima de tudo, sem bugar em nenhuma
  situação, como no resto da matriz.

### Lista das cartas por raridade (definida com David, 28/12/2026)

**Total: 100 cartas.** Nomes em sequência bíblica dentro de cada raridade; o número do álbum segue a sequência bíblica geral e a raridade entra como cor/selo da carta. Pacote **Comum azul (12h)** sorteia as Comuns; pacote **Especiais roxo (24h)** sorteia Raras, Seguidores, Divinas, Épicas e Lendárias (proposta a confirmar com David). Cada pacote vem 4 cartas. Carta de grupo (Fariseus, Coro dos Anjos) e de função (Soldado Romano, Centurião Romano) ensina quem eram e o papel na história, sem força.

**Lendárias (só estas 3) — 3 cartas:** Deus, Jesus, Espírito Santo.

**Divinas (anjos, querubins etc.) — 7 cartas:** Miguel, Gabriel, Anjo do Senhor, Querubim, Serafim, Anjo da Guarda, Coro dos Anjos.

**Épicas — 2 cartas:** Leviatã, Dragão do Apocalipse.

**Raras (profetas + função decisiva) — 26 cartas:** Débora, Samuel, Natã, Elias, Eliseu, Isaías, Jeremias, Ezequiel, Daniel, Oseias, Joel, Amós, Jonas, Miqueias, Habacuque, Zacarias (profeta), Malaquias, João Batista, Maria, mãe de Jesus, José, esposo de Maria, Isabel, Zacarias, pai de João, Simeão, Ana (profetisa), Nicodemos, José de Arimateia.

**Seguidores (os 12 apóstolos) — 12 cartas:** Pedro, André, Tiago Maior, João, Filipe, Bartolomeu (Natanael), Tomé, Mateus, Tiago Menor, Tadeu, Simão, o Zelote, Judas Iscariotes.

**Comuns — 50 cartas:** Adão, Eva, Abel, Noé, Abraão, Sara, Isaque, Rebeca, Jacó, Raquel, José do Egito, Faraó, Moisés, Arão, Miriã, Josué, Raabe, Rute, Saul (rei), Davi (rei), Salomão (rei), Acabe (rei), Jezabel (rainha), Ezequias (rei), Josias (rei), Nabucodonosor (rei), Ciro (rei), Ester (rainha), Neemias, Herodes, o Grande (rei), Herodes Antipas, Caifás, Pôncio Pilatos, Fariseus, Soldado Romano, Jairo, Marta, Maria, irmã de Lázaro, Lázaro, Zaqueu, Bartimeu, Mulher Samaritana, Centurião Romano, Maria Madalena, Cornélio, Paulo, Barnabé, Lídia, Priscila, Timóteo.

Reis e rainhas que David não tinha citado entraram nas Comuns: Faraó, Saul, Davi, Salomão, Acabe, Jezabel, Ezequias, Josias, Nabucodonosor, Ciro, Ester, Herodes, o Grande e Herodes Antipas — além de Pôncio Pilatos, Fariseus e Soldado Romano.

### Distribuição, eggs, troca e feed (David, 28/12/2026)

- **Cores das cartas:** Lendária dourada brilhando, Divina
  branca/luz, Épica roxa, Rara vermelha, Seguidor verde, Comum
  azul.
- **Distribuição:** repetida pode vir. Azul Comum: 4 comuns; a
  cada 10 pacotes abertos vem uma 5ª carta boa de presente.
  Roxo Especiais: 2 boas + 2 comuns; a cada 4 pacotes, as 4
  vêm boas. Boa = não comum, com peso por raridade (lendária a
  mais difícil).
- **Eggs na aba Bíblia:** selecionar o nome do livro acha a
  carta escondida, uma vez por conta: Deus em Gênesis, Leviatã
  em Jó, Jeremias no título do livro dele, Pilatos em Mateus,
  Besta e Anticristo em Apocalipse (um de cada vez que
  selecionar). Besta e Anticristo são 2 cartas secretas épicas
  além das 100 do álbum.
- **Pacote roxo na Igreja:** 1 por dia escondido na aba Igreja,
  em 7 lugares diferentes conforme o dia (topo, slogan, busca,
  carrossel, criar igreja, fim da lista, detalhe). Só procurar
  que ele está lá; pegar libera o pacote Especiais na hora.
- **Doar/trocar pelo chat:** botão Cartas no menu da conversa;
  três botões Doar / Trocar / Em breve (vender). A coleção passa
  em carrossel igual ao de jogos, seleciona e aperta Enviar.
  Doação vai direto. Troca tem 2 espaços com +: ninguém pega
  sem antes enviar uma de volta (a carta de quem oferece fica
  guardada na mensagem até a troca fechar).
- **Menu do chat** no estilo pause: painel azul-marinho, botão
  suave desenhado moderno **com rótulo embaixo do desenho**
  (Cartas em destaque dourado, Tema, Bloquear, Apagar) — só o
  desenho David não entendeu (28/12/2026).
- **Feed:** mensagem do sistema eterna das Cartas no topo da
  Comunidade, texto aprovado por David: "Cartas Bíblicas
  chegou! Colecione e aprenda. Pacote Comum a cada 12h,
  Especiais a cada 24h, 4 cartas por pacote. Complete o álbum,
  ache eggs na Bíblia e na Igreja, doe e troque pelo chat."
- Capa aprovada por David (Ok): arte vertical 3:4 Cartas
  Bíblicas / Colecione e aprenda, recortada leve na capa do
  carrossel; tela do jogador é a ilustrada aprovada.

## Playerzinho do louvor (David, 28/12/2026)
- Expandido: **nota musical** (clicar de novo recolhe), anterior,
  pause/play, próxima e **canguru 🦘 de pular anúncio** do
  YouTube no lugar do antigo botão de recolher. Pause, pular
  faixa e voltar continuam como estavam.

## Siga o Profeta — carro 2D (David, 28/12/2026)
- Esboço ilustrado aprovado por David ("Gostei do designe",
  moedas espalhadas, real ao que vai ver no jogo): personagem
  com seu carro, fundo temático estilo Mario, estrada de
  chão/barro com subida, rampa e lacunas pra saltar.
- **Acelerador/freio à direita** (acelera pra frente, freio pra
  trás); **setas à esquerda só inclinam no salto** (esquerda
  empina, direita afunda a frente, até 90°; no chão não
  empina). **Galão circular transparente de nitro** acima do
  acelerador, enchendo de água azul.
- **Mão de Deus** no canto esquerdo indicando com o dedo:
  "Siga o profeta — Fase N". **20 moedas** espalhadas por fase.
- Vida em **fluido vermelho sem números** (10 níveis): cair de
  altura tira 2, bater tira 1; se acabar, o carro quebra.
- **10 fases** seguindo profetas (Samuel a João Batista), com
  narração bíblica suave no início e no fim de cada fase.
  Pouso bonito após inclinar enche um pouco do nitro.
- Canvas 2D leve (DPR 1), deitado igual Egito/Viúva, arquivo
  sob demanda; capa/intro recortadas do esboço aprovado.
