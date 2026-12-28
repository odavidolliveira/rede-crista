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
- **Design fiel de verdade (David, 28/12/2026)**: imagem/esboço
  bonito mostrado ao David tem que ser a **mesma coisa jogando**
  — mesmo cenário, personagem, HUD, botões, cores e proporção
  na tela do A12. Nada de imagem bonitona de vitrine e jogo
  diferente ao abrir: se a implementação não alcança o esboço,
  avisar antes e mostrar o esboço do que realmente vai rodar.
  Jogo em Manutenção continua sendo testado pelo criador (abaixo)
  justamente pra conferir essa fidelidade antes de liberar.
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
- **Salve a Ovelha — sozinho visível** (David, 28/12/2026): a escolha
  **Sozinho ou com bots — quantos jogadores?** (esferas 1–4) e o botão
  **Jogar sozinho** ficam visíveis na intro, fora do painel Salas.
  Sala pendente/Continuar não toma o caminho solo: **Entrar na sala** ou
  **Continuar** pode vir primeiro, mas **Jogar sozinho** continua ao lado;
  tocar nele limpa a sala pendente e começa solo/com bots, sem cair direto
  na sala.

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
  setas também. Duas iguais juntam e **dobram**.
- **Sorteio da pedra (correção da gafe, David 28/12/2026):** cair
  sempre a menor da grade foi **removido** — a pedra pousava em cima
  da igual, dobrava e já trocava pra próxima: não acumulava, nunca
  usava a grade (foto fase 3: duas 32 e grade vazia; fase 4: nem uma
  linha enchia) e a fase terminava sozinha arrastando + Descer.
  Agora cai pedra **sorteada numa faixa abaixo da maior da grade**
  (maior−6 até maior−3, pesos 35/30/20/15; no começo 2 ou 4), fora a
  Pomba aleatória: acumula, **tela bem cheia**, pede planejamento de
  coluna e **Deus difícil**. Simulação: mesma coluna nunca fecha a
  fase 1 (grade enche); jogando bem, fase 1 ~150 pedras, Jesus ~450
  e Deus ~500 na fase 4. Pintura da grade é **incremental** (casa só
  troca imagem quando muda; nascer não redesenha) pra não travar.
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
  narração lendo dica/opções com a **voz suave padrão da Rede**
  (abaixo; mesmo interruptor `rc_narrador_jogos`).
  **Ilustração de verdade** (David, 28/12/2026: desenho genérico
  fraco não serve): os 100 personagens com retrato ilustrado no
  padrão Cartas/entrada do app — 66 reaproveitam as folhas v2 das
  Cartas Bíblicas e os 34 que faltavam têm folhas próprias no mesmo
  estilo (`~/workspace/projects/quem-folhas/`), comprimidas leves
  dentro do arquivo sob demanda; sombra se mexendo na pergunta,
  revelação ilustrada ao responder.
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
  **Fase nova apaga os lugares acesos** e vem com **textos novos e
  possibilidades novas** (David, 28/12/2026, fase 2 repetiu e não
  tinha mais pra onde ir): ordem dos 5 lugares embaralhada por
  fase e pergunta diferente a cada fase (10 textos por lugar).
  Os **nomes já estão pintados nas placas do desenho** — nada de
  nome escrito por cima da arte; o toque é na placa pintada e o
  acerto acende brilho dourado em volta dela.

### Voz dos personagens — narrador + narradores secundários (David, 28/12/2026)

- David ouviu as opções (grave, jovem, suave) e **aprovou a voz
  suave** como narrador padrão de **todos os jogos** da Rede.
- Padrão do narrador: `rate 0.9`, `pitch 0.94`, preferência por
  vozes suaves pt-BR do aparelho (Francisca/Luciana/Maria/
  Fernanda; depois natural/neural/Google/Microsoft), sem baixar
  nada.
- Fala em **frases curtas** (caminho do Fugindo do Egito, partes de
  até ~90 caracteres) pra não travar nem cortar no Android/A12;
  mesmo interruptor `rc_narrador_jogos` em todo jogo com narração.
- **Não é um narrador só lendo tudo** (David, 28/12/2026): jogo
  com história/personagens tem **narradores secundários** — cada
  personagem fala com a **sua voz**, diferente da do narrador e
  da dos outros, pra parecer **3-4 narradores** no jogo (foi o que
  o David viu/ouviu na Viúva: narrador + viúva + credor/Eliseu/
  filhos). A fala do personagem **nunca** sai na voz do narrador
  nem numa voz gravada única lendo todo mundo.
- Perfis de personagem (voz do aparelho, preferindo feminina/
  masculina pt-BR conforme o personagem; referência da Viúva,
  amostras ouvidas e aprovadas por David em 28/12/2026):
  **Voz de mulher** (viúva) feminina quente e profunda
  `rate 0.88, pitch 0.98`; credor grave e rouco
  `rate 0.84, pitch 0.62` masculina; **Voz do profeta**
  (Eliseu) masculino grave e caloroso `rate 0.84, pitch 0.76`;
  **Voz criança**
  (filhos) jovem e animada `rate 1.05, pitch 1.38`; homem
  comum `rate 0.95, pitch 0.9` masculina.
  Personagem novo entra num perfil desses (ou variação perto),
  nunca no perfil do narrador.
- Narrativa de jogo de história **inclui falas dos personagens**
  (não só o narrador contando): pelo menos o protagonista e um
  secundário falando, além do narrador — 3 vozes no mínimo
  quando a história tem quem fale.
- Egg **não** tem narração (David, 28/12/2026): só aviso visual
  curto + som.

### Modelo construído — joystick, física, pulo e articulação (David, 28/12/2026)

Arquivado bonitinho pra qualquer um que leia o código entender o
funcionamento e desenvolver jogo novo com base no modelo que já
está construído, sem reinventar nem repetir os bugs que o David
viu (andando pro lado errado, joystick preso, mãe de Moisés
voando igual foguete, pulo que não pulava o buraco). Referências
vivas: **Fugindo do Egito** (`jogo-egito.js`, plataforma de fase
andando pra frente) e **A Viúva e o Azeite** (`jogo-viuva.js`,
andar pela casa). Jogo novo de joystick nasce copiando daqui.

**Onde o joystick existe**

- Só em jogo **deitado/de virar tela** (Egito, Viúva e os 5 de
  manutenção; o Carro usa botões, sem joystick). Jogo em pé nunca
  ganha joystick nem trava orientação (ver "Segredo: sair e
  voltar deitado" abaixo).
- Padrão visual/tamanho (Egito/Viúva): joystick analógico
  transparente no canto inferior esquerdo, ~132px, knob ~58px;
  botões de ação desenhados (sem emoji) no canto inferior
  direito. Dois dedos ao mesmo tempo funcionam: joystick e botão
  têm `pointerId` próprio, um não rouba o toque do outro.
- **Joystick nunca fica preso** (bug que o David viu): solta e
  zera (`x=0, y=0`, knob no centro) em `pointerup`,
  `pointercancel` e `lostpointercapture` no próprio joystick e
  na janela, no `blur` da janela, ao pausar/abrir Menu Cristão,
  ao sair do modo jogando e ao fechar o jogo. Botão de ação idem:
  `pointerup`/`pointercancel`/`pointerleave` desliga.
- `setPointerCapture` no `pointerdown` e só move quem tem o
  `pointerId` guardado; movimento limitado ao raio do joystick
  (`x/y` entre -1 e 1), knob só com `transform` (leve no A12).

**Convenção de sinais — nunca andar pro lado errado**

- Leitura do dedo: `dx = clientX - centroX`, `dy = clientY -
  centroY`, limitado ao raio; `joy.x = dx/max`, `joy.y = dy/max`.
  Ou seja: **`joy.x > 0` = direita, `joy.x < 0` = esquerda;
  `joy.y > 0` = baixo, `joy.y < 0` = cima** (sinal da tela, onde
  o y cresce pra baixo). Não inverter sinal na leitura nem no
  uso: foi sinal trocado que fez personagem andar/voar pro lado
  errado.
- Direção do corpo sai do mesmo sinal do movimento:
  `dir = entrada > 0 ? 1 : -1` (Egito; na Viúva só troca com
  `|dx| > 0.12`, pra não piscar virando). O personagem é
  **desenhado olhando pra direita** (olho, nariz, cajado e bebê
  no lado `+x`) e o desenho espelha com `ctx.scale(dir, 1)`.
  Se anda pra direita olhando pra esquerda, o erro está no
  desenho/`dir`, nunca "consertar" invertendo o joystick.
- Teclado espelha o mesmo sinal (seta/A = -1, seta/D = +1,
  cima/W = `dy` negativo, baixo/S = `dy` positivo), pra PC e
  celular andarem igual.
- Zona morta ~0,18: dedo quase no centro não anda nem treme.
  Fora dela é analógico de verdade — empurrar pouco anda devagar
  (`entrada = joy.x` multiplica a velocidade), empurrar tudo
  anda na velocidade cheia.

**Andar na fase (física do jogador)**

- Tudo por `dt` (segundos desde o quadro anterior, teto
  `dt <= 0,05`): posição anda `velocidade * dt`, nunca por
  quadro fixo — senão o jogo acelera/trava conforme o aparelho.
- Egito (plataforma): andando **195px/s**, correndo (botão
  Correr/Shift) **300px/s**, agachado 35% disso. `j.x` preso nos
  limites da fase (e a mãe para na beira do rio); câmera segue
  suave mirando o jogador a 38% da largura
  (`camX += (alvo - camX) * min(1, dt*7)`), sem tranco.
- Viúva (casa): andando **238px/s**, correndo **385px/s**, nos
  dois eixos; diagonal normalizada (`dx/d`, `dy/d` vezes
  `min(1, d)`) pra não andar mais rápido na diagonal. Colisão
  com móvel/parede empurra de volta pelo menor caminho
  (`colidirCasa`), sem atravessar nem ficar preso dentro.
- Objetivo/fim de fase confere depois de andar, no mesmo
  `atualizar(dt)`; snapshot salva a cada ~2s andando.

**Pulo e gravidade — o conserto (plataforma, modelo Egito)**

- No mundo da plataforma, **`j.y` é altura acima do chão**
  (`y = 0` no chão, positivo subindo) — o contrário do y da
  tela. A conversão acontece **só no desenho**
  (`yTela = CHAO_Y - j.y`). Misturar os dois sinais foi o
  "efeito arrebatamento": a mãe subia igual foguete.
- Pular: `vy = 770` (positivo = sobe) e `noChao = false`.
  Gravidade puxa pra baixo: `vy -= 1380 * dt`, com teto de
  queda `vy >= -900`; `j.y += vy * dt`. Altura do pulo
  ~215px, tempo no ar ~1,1s: alcança **~218px andando e
  ~335px correndo** — por isso buraco/espinho tem no máximo
  **220px** (antes o pulo alcançava ~149px e o buraco tinha
  até 280px: impossível, David viu).
- Pouso: descendo (`vy <= 0`) e `j.y <= altura do chão`
  (chão normal ou topo de bloco) → `j.y = chão`, `vy = 0`,
  `noChao = true` e grava o ponto seguro (`seguroX`).
  Sobre buraco não tem chão (`chaoEm` falso): continua caindo
  e, passando de `y < -260`, volta ao ponto seguro sem perder
  ponto. Espinho no chão idem: volta pra antes dele.
- Bater a cabeça subindo (`vy > 0`) em bloco quebra o bloco e
  `vy = -60` (começa a cair). Pisar em inimigo caindo
  (`vy < 0` por cima) derruba o inimigo e quica `vy = 420`.
  Bater só acerta inimigo **na frente** (`sign(dx) === dir`).
- Folga de toque no A12: **coyote** (pular até 0,12s depois de
  sair da borda ainda pula) e **buffer** (apertar Pular até
  0,15s antes de pousar pula ao pousar). Sem isso o pulo
  "não responde" no dedo.
- Combo não confunde com pulo: joystick pra baixo
  (`joy.y > 0,55`) + Pular é o sinal do cajado (cobra), não
  pula; agachar só no chão. Botão de ação dispara no
  `pointerdown` (pular/bater na hora), segurar só vale pra
  correr/agachar — soltar sempre desliga.
- Viúva não tem plataforma: o Pular dela é visual (0,45s,
  sobe ~34px em curva seno e volta), sem mudar posição nem
  colisão da casa. Não copiar gravidade pra jogo de casa, nem
  pulo visual pra jogo de plataforma.

**Articulação do personagem (andar desenhado)**

- `passo` só acumula andando (`dt*9` andando, `dt*13`
  correndo); parado, o corpo para junto — nada de perna
  mexendo no lugar.
- Balanço `sin(passo)`: pernas em oposição (`+balanço` /
  `-balanço`), braços ao contrário das pernas, barra do
  vestido balança junto na Viúva. Amplitude pequena (5–7px):
  articulação visível sem virar boneco de posto.
- Estados mudam a articulação, não o desenho inteiro:
  agachado baixa o corpo, atacando estende o braço da frente,
  braços pra cima no louvor/praga, ajoelhada na oração,
  carregando vasilha/bebê no lado da frente (`dir`).
- Sombra elíptica no chão embaixo do personagem (na Viúva ela
  fica no chão enquanto o corpo sobe no pulo visual); respiro
  leve parado; `prefers-reduced-motion` zera balanço/respiro.
- Personagem ilustrado (túnica com degradê/dobras, rosto,
  cabelo/barba/véu com volume) desenhado em canvas leve, sem
  baixar imagem e sem biblioteca — articulação é conta, não
  arquivo pesado, pra fluir no A12.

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
   Menu Cristão → sair → reentrar → voltar nos 14 ativos).

Conferido e alinhado em 28/12/2026: Pedras, Quem Sou Eu, Mapa e
Cartas tiraram o `height:100dvh` (Cartas também os hacks de
largura) e ficaram só no `inset:0` dos primários; Egito/Viúva já
eram `inset:0` (fullscreen deitado só no joystick deles).

## Sala / lobby e mesa

- **Mesa redonda padrão**, proporcional à tela: painel quadrado
  `min(100%,420px)`, mesa central de 54% com ícone do jogo + "SALA",
  **só as cadeiras da sala** (4 mostra 4, 8 mostra 8, 10 mostra 10).
- **Sentar direto na mesa ao entrar na sala** (sentar automático):
  escolheu a sala na intro (Belém/Nazaré, Salas, Criar sala ou
  convite), já senta numa cadeira livre sem precisar tocar em
  cadeira nenhuma — vale pra anfitrião e convidado. Isso não
  pula a intro: entrada é sempre pela intro (acima); o "direto"
  é não ficar em pé esperando toque depois de entrar. Tocar
  lugar vazio troca de cadeira; tocar no próprio levanta e não
  senta sozinho de novo.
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
  Arca, OvelhaDoku, Pedras da Fé, Quem Sou Eu Bíblico, Mapa
  Bíblico, Cartas Bíblicas e Siga o Profeta), **Arcade** (jogos
  de sala: Infiltrado, Desenho,
  Stop, Uno, Salve a Ovelha) e **Manutenção** (5 de joystick
  pesados: capa/intro ficam,
  Jogar vira "Em manutenção", Baixar visível desabilitado),
  Salão de Jogos
  recolhido por padrão, capa
  lateral só centraliza (nunca abre), sem linha/letrinhas/pontos no topo.

- **Pulo do Egito pulável de verdade (David, 28/12/2026)**: buraco/
  espinho no máximo 220px, pulo alcança andando (~218px) e sobra
  correndo, com folga de toque (coyote na borda + buffer antes de
  pousar). Antes o pulo andando alcançava ~149px e o buraco tinha
  até 280px: impossível pular.
- **Mãe de Moisés não cruza o rio (David, 28/12/2026)**: ela para
  na beira, solta o cesto e a fase finaliza ali — nada de andar em
  cima da água até o fim do mapa.
- **Fases do Egito em tamanho ideal (David, 28/12/2026)**: 9.500–
  13.000px (andando ~1min, correndo ~40s por fase); antes 18–26 mil
  era comprida demais. Personagem ilustrado (sombra, túnica com
  degradê/dobras, rosto/cabelo/barba com volume) e narrador sempre
  na voz suave da matriz.
- **Egg sem narração (David, 28/12/2026)**: easter egg não é
  narrado nem anunciado na história; só aviso visual curto + som.
- **Mão de Deus ao enrolar (David, 28/12/2026)**: no Egito, 10s sem
  andar faz a mão de Deus nas nuvens aparecer indicando o caminho
  (mesma arte do Siga o Profeta), em todas as fases; andou, some.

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

### Fluidez, estilo, capa, imagens e itens — modelo conferido (David, 28/12/2026)

Conferência da matriz pra ninguém pesar o app nem quebrar o
visual mexendo "pra fluir": fluidez é **só por baixo dos panos**,
sem remover design de nenhuma aba, sem mudar visual nem
mecânica fora do pedido.

- **Fluidez no A12**: jogo (`jogo-*.js`) **não** entra na abertura
  nem no cache essencial do SW — carrega sob demanda ao tocar e
  só baixa pra offline se tocar em **Baixar jogo**. As **capas**
  são a exceção de propósito: `capas-jogos.js` vem na abertura
  pra foto bonita já estar na grade ao entrar em Jogos, sem
  esperar carregar nem trocar desenho; por isso capa é leve e
  comprimida, e não se pendura imagem pesada nela. Tela parada
  (pause/mapa/painel) não redesenha atrás; grade/lista redesenha
  só a casa que mudou; efeito só com `transform`/`opacity`, sem
  blur animado, partícula infinita nem biblioteca nova; canvas
  2D leve com DPR contido no celular fraco.
- **Estilo**: ilustração bonita na pegada da entrada do app
  (azul-marinho/dourado, busto grande expressivo nas cartas/
  personagens), tema próprio de cada jogo dentro do padrão da
  rede, slogan dentro da arte, **sem emoji** no lugar de desenho
  e sem desenho genérico fraco onde o David pediu ilustração.
  Esboço mostrado é fiel ao que vai subir; visual novo só depois
  do aval dele.
- **Capa**: quadro exato **288×475**, preenche o card inteiro sem
  faixa preta, sem cortar nem esticar a arte, **logotipo Rede
  Cristã no topo** sem cobrir o título e sem duplicar quem já
  traz na arte (detalhe nos dois itens abaixo). Capa nova já
  nasce assim, leve, e entra em `capas-jogos.js` no mesmo pacote.
- **Imagens**: analisar e **reaproveitar** arte já gerada antes
  de criar (folhas das Cartas servem Quem Sou Eu, por exemplo);
  comprimir **sem mexer no desenho** — sem mudar visual, corte
  ou filtro, e sem borrar a ponto de ficar ruim no celular.
  Personagem/carta em folha única comprimida dentro do arquivo
  do jogo sob demanda, recorte por `background-position`: nada
  de baixar imagem por carta/personagem, nada forçado na
  abertura. Imagem nova pesada não entra no cache essencial.
- **Itens**: jogo com item/carta/peça/poder com efeito tem botão
  **Itens** em balão transparente sobre a arte da intro, galeria
  reaproveitando o que o jogo já tem e **bio ao tocar**, mesmo
  caminho no Menu Cristão e nas Regras, sem duplicar galeria.
  Jogo sem item com efeito não ganha o botão. Item novo nasce
  com ilustração no estilo, bio do efeito real e entrada na
  galeria — item sem bio não entra.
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
- **Logotipo Rede Cristã no topo de toda capa** (David, 28/12/2026:
  a maioria das capas não tinha o logotipo; colocar em cima e dar uma
  atualizada nas capas da aba Jogos): capa sem logotipo ganha faixa
  azul-marinho/dourada no topo com o emblema (livro + cruz) e
  "REDE CRISTÃ", arte inteira abaixo da faixa sem cobrir o título do
  jogo; capa que já traz o logotipo na arte (Quem Sou Eu, Mapa,
  Cartas) fica como está, sem duplicar. Capa nova já nasce com o
  logotipo no topo.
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
narrador na voz suave e personagens com narradores secundários
próprios (3 vozes no mínimo em jogo de história), joystick só em
jogo de virar tela e nunca preso (solta em up/cancel/blur/pause),
sinais do joystick/física/pulo/articulação pelo modelo construído
(nunca andar pro lado errado, pulo alcança o buraco), sentar
direto na mesa ao entrar na sala (sem pular a intro), carta nova
com selo NOVA só na primeira vez da conta,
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
   "Em manutenção" desabilitado pro público, Baixar visível sem
   funcionar, convite/Salão/marcador/snapshot não entram na sala
   interditada — **exceto a conta do criador**, que acessa,
   joga e baixa em Manutenção pra testar (acesso interno).
5. **Mesa**: redonda padrão proporcional, só as cadeiras da sala,
   sentar direto/automático ao entrar na sala (sem tocar em
   cadeira e sem pular a intro), esferas de quantos jogadores
   alinhadas, só primeiro nome, caixa de texto no limite de baixo.
6. **Tela/estilo/slogan**: celular em pé primeiro, arte temática
   com slogan dentro, sem emojis na intro/lobby/menu, tema leve
   só no fundo, nada estoura a largura, conteúdo alto e alinhado.
   Capa 288×475 preenchendo o card com logotipo no topo, imagens
   reaproveitadas/comprimidas sem mexer no desenho dentro do
   arquivo sob demanda, itens com galeria + bio quando o jogo
   tem item com efeito, e fluidez só por baixo dos panos (nada
   pesado na abertura além das capas, efeito só
   `transform`/`opacity`).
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
    repetível dos 14 ativos (capa → intro → partida → sair →
    reentrar): `testes/entrada-7-arcade.js` (instruções no topo
    do arquivo). Sair tem que **remover a tela do jogo** e a
    biblioteca voltar com a capa — Desenho/Uno/Salve não
    removiam e a pessoa ficava presa no lobby morto
    (28/12/2026); Infiltrado e os solos já removiam.
11. **Segurar e juntar**: publicar só quando o David mandar, numa
    atualização só, conferindo a `main` antes (outro Muse pode
    ter publicado) e verificando versão/SW depois do merge.
    Versão oficial: hoje nasceu a **v1.0** pro público (141
    atualizações de construção até chegar nela); daqui pra
    frente a sequência pública segue da v1.0, e número do SW
    é interno e nunca vira nome de versão. Jogo com bug é
    **congelado em Manutenção** até corrigir pela matriz.
12. **Estilo Mario/carro**: jogo lateral novo segue o modelo
    construído do Siga o Profeta (formação da fase, `chaoEm`
    único, rampa colada em toda lacuna 150–225px, moedas na
    altura do personagem pegando a maioria, sem comando fica
    parado, seta só inclina no ar até 90°, nitro/vida fluida,
    mão de Deus na placa, narrador suave) — simulação com robô
    terminando as fases antes de subir.

## Versão oficial — v1.0 nasceu hoje (David, 28/12/2026)

Foram **141 atualizações para a construção do site** até chegar
aqui: recalculando desde o começo são 141 atualizações, e a
numeração antiga (v1.64–v1.99 e o SW interno) era só contagem
de construção, **não versão pro público** — ela ainda não estava
no ar pro público. **Decisão do David: hoje começa de fato a
versão oficial, a v1.0**, liberada pro público: testes
finalizados e matriz pronta para a criação de jogos sem bugs.
A sequência pública segue daqui pra frente a partir da v1.0;
o número do SW/cache (ex.: `rede-crista-v112`) é **interno e
independente** e nunca vira nome de versão. Antes de publicar,
conferir na matriz qual é a próxima versão e anunciar só esse
número.

**Jogo com bug é congelado**: jogo que estiver com bug entra em
**Manutenção** e fica em manutenção (capa/intro ficam, Jogar/
Baixar desabilitados) até ser corrigido seguindo a matriz e
passar no teste de entrada; só então volta ativo. Da v1.0 pra
frente segue assim: jogo novo nasce pela matriz sem bug, e o
que bugar congela em Manutenção em vez de ficar quebrado pro
público.

**Acesso interno do criador (David, 28/12/2026)**: em
Manutenção é congelado **pro público**, não pro criador. A conta
`@odavidolliveira` (`ehCriador()` no index) entra, joga, baixa e
retoma snapshot dos jogos em Manutenção pra testar design e
correção; programação interna é `jogoBloqueadoManutencao(id)`
(manutenção **e** não-criador) em todos os caminhos de entrada
(carrossel, intro, Jogar, Baixar, Salão, arquivo do jogo como o
`emAtualizacao()` do De dois em dois). O jogo **continua no
carrossel Manutenção** e convite pro público segue fechado
(ninguém entra por convite num jogo congelado). Conta comum e
visitante veem capa/intro com Jogar/Baixar "Em manutenção"
desabilitados, igual antes.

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
  selo **NOVA** quando é nova. Embaixo da figura, as **3 opções
  com destaque e textos alinhados** (David, 28/12/2026): cada uma
  em caixinha própria com borda dourada, rótulo dourado em coluna
  fixa e texto começando sempre no mesmo ponto — **Quem era**,
  **Missão** e **O que fez** (não é "Poder"). Depois o versículo:
  **clicar no versículo abre a caixa de texto pra ler junto** com
  a carta (David, 28/12/2026), sem sair pra aba Bíblia — dentro
  da caixa fica o Abrir na Bíblia. Sem força/número de poder:
  é pra ensinar. Nomes na sequência bíblica.
- **Carta nova de verdade**: selo **NOVA** só quando a conta
  ainda não tinha aquela carta (quantidade 0 antes de abrir/
  receber); repetida pode vir, mas vem **sem** selo NOVA.
  Carta nova entrando no jogo nasce completa: nome na lista da
  raridade e na sequência bíblica, figura ilustrada na folha,
  Quem era/Missão/O que fez, versículo e entrada na distribuição
  (ou egg, se for secreta além das 100) — nunca carta sem
  ilustração nem fora do álbum sem ser secreta.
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
- **Canguru com cronômetro (David, 28/12/2026):** anúncio
  pulável libera após **5s** — até lá o canguru fica **sem
  cor com cronômetro em cima** (5s, 4s, 3s...); zerou, o
  cronômetro sai, o canguru **acende a cor** e clicar pula.
  Anúncio que não pula (bumper de até 6s, ou salto pro fim
  que o player não aceita) fica sem cor contando o tempo
  restante. Sem anúncio, canguru sem cor e sem clique falso.
  A API do YouTube não tem pular oficial: pular é detectar o
  anúncio pelo `video_id` diferente do louvor, acelerar e
  buscar o fim, com nova tentativa; se não pegar, volta sem
  cor contando o restante (não fingir que pulou).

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
- Correção do David no A12 (28/12/2026): design fiel ao esboço
  aprovado (jipe aberto, vila, oliveiras, rampa de madeira,
  moedas com estrela, botões desenhados sem emoji); **mão de
  Deus realista saindo das nuvens apontando** (recorte do
  esboço) sobre a placa da fase; **sem acelerar o carro fica
  parado** (não desce sozinho na ladeira); moedas na altura do
  carro e em arco baixo sobre a lacuna, pra pegar a maioria;
  toda lacuna tem rampa de madeira colada antes, largura
  contida e pouso nivelado, pra pular certinho. Narrador na
  voz suave da matriz.
- HUD sem escrita nos botões (David, 28/12/2026): acelerador,
  freio e nitro só com ícone desenhado bonito, sem
  ACELERAR/FREIO/NITRO escritos; **vida menor, centralizada,
  em 5 espaços** de fluido vermelho (bater tira meio espaço,
  cair tira um); **pause apenas** no padrão bonito (círculo
  branco, borda dourada, ❚❚ centralizado); moedas mostram
  **apenas o total** na pílula dourada. Mapa e carro mais
  realistas no canvas leve: casas de pedra com telha e
  janela acesa, colinas com textura, sulcos de roda,
  pedras/rachaduras, sombras, feixe do farol, porta com
  maçaneta, lama e profeta com rosto/barba detalhados.
- Sair e voltar (snapshot) no Carro: fullscreen na tela do
  jogo e trava deitado depois; se o Chrome recusar sem toque,
  mostra "Toque para voltar deitado" e pausa em pé, nunca
  joga em pé cortado.

### Modelo construído — jogo estilo Mario (carro/plataforma lateral)

Estilo inventado com o David e já corrigido no A12: jogo novo
nesse estilo (andar/correr de lado, fase comprida, rampa,
lacuna, moeda) nasce copiando esta formação do Siga o Profeta
(`jogo-carro.js`), não inventando física do zero.

**Formação da fase (gerarFase, determinística por fase):**
- Terreno é uma linha de pontos a cada 170px, altura variando
  suave (clamp -150..120), comprimento 5200 + 450 por fase;
  começo e fim planos (500px) pra largar/chegar sem cair.
  Mesma fase = mesmo terreno sempre (semente fixa por fase),
  pra snapshot/continuar cair no mesmo lugar.
- `chaoEm(x)` é a verdade do chão: devolve a altura do solo
  naquele x ou `null` dentro de lacuna. Física e desenho leem
  só dele — nunca duas contas de chão diferentes.
- Lacuna: 2 + fase/2 por fase, largura contida 150–225px
  (mais que isso não pula certinho), **rampa de madeira
  colada antes de toda lacuna** (252px, sobe 92px em curva
  seno) e trecho nivelado antes/depois (pouso na mesma altura
  da saída). Lacuna sem rampa ou com outro lado mais alto =
  bug que o David já viu, não repetir.
- Moedas: 20 por fase espalhadas pelo comprimento inteiro,
  fileira na altura do carro (~84px acima do chão) e arco
  baixo sobre a lacuna seguindo a trajetória do salto;
  coleta com ímã leve (70×82px). Moeda alta demais = só 6 de
  20 na fase 1, já corrigido: tem que dar pra pegar a maioria
  (robô de teste pega 17–19/20 sem perder vida).
- Visual estilo Mario bíblico: céu, nuvens, montanhas em
  camadas (parallax), vila, oliveiras, estrada de chão/barro
  com grama, terra com estratos, placa de madeira com cruz
  antes da lacuna, bandeira de chegada. Canvas 2D leve
  (DPR 1), desenho por código, sem baixar imagem pesada;
  personagem/veículo ilustrado no canvas (jipe aberto,
  profeta dirigindo, bandeirinha com cruz, poeira).

**Física (passo(dt), tudo por dt com teto):**
- No chão: acelerar +640px/s², freio/ré -540, nitro +950
  (consome 38/s), arrasto leve, ladeira empurra só com
  velocidade (|vx|>30: -sin(inclinação)*380). Velocidade
  clamp -330..780. **Sem comando = parado**: freio de mão
  suave zera vx e o carro NÃO desce sozinho na ladeira
  (correção do David; carro andando sem acelerar é bug).
- Inclinação do chão sai de `chaoEm(x±42)` (atan2) e o carro
  gira suave até ela; subida íngreme batendo rápido
  (|inclinação|>1,05 e |vx|>330) tira 1 de vida.
- Sair do chão: borda/lacuna com vx>170 vira salto com
  vy=-clamp(vx*0,58, 300, 480) — é a rampa que lança; crista
  em velocidade também lança. No ar: gravidade 1280px/s²,
  acelerar/freio ainda empurram pouco (±170), nitro +620.
- Setas só no ar: esquerda empina, direita afunda a frente,
  velocidade angular ±5,2 rad/s², clamp ±3,4, ângulo até
  ±90°; no chão seta não faz nada (desenho do David).
- Pouso: compara ângulo com a inclinação do chão — de teto
  (diferença >1,35) tira 1 e freia; queda de >330px ou
  vy>980 tira 2; giro bonito no ar (>0,7 rad) pousando certo
  enche +22 de nitro. Cair na lacuna tira 2 e volta pra
  antes dela, parado. Vida = fluido vermelho 10 níveis sem
  número; zerou, quebra e tenta de novo.
- Nitro: galão circular transparente acima do acelerador
  enchendo azul; enche sozinho devagar (3,2/s), +4 por moeda,
  +22 pouso bonito; começa 35. Controles dois dedos com
  `pointerId` próprio (setas esquerda, pedais direita),
  soltam em up/cancel/pause/sair — nunca preso, igual joystick.
- HUD do esboço: mão de Deus realista nas nuvens + placa
  "Siga o profeta — Fase N" no canto esquerdo, vida fluida,
  moedas 0/20, pause ⋮; narrador voz suave da matriz no
  início/fim com referência; snapshot guarda fase/x/moedas/
  vida/nitro e sair/voltar permanece (deitado pelo segredo
  acima, código de deitar só em jogo de virar tela).

## Segredo: sair e voltar deitado (David, 28/12/2026)

- **O problema:** sair do app e voltar restaura o jogo deitado
  (snapshot) **sem toque nenhum**, e o Chrome só aceita
  `requestFullscreen` + `screen.orientation.lock('landscape')`
  com **gesto do usuário** (ativação transitória). Sem gesto o
  fullscreen é recusado, o lock não pega e o jogo abre **em pé**
  com o aviso "Vire o celular de lado" — foi o que o David viu
  no Fugindo do Egito. Não é bug do snapshot nem do resize:
  é regra do navegador, não tem como forçar sem toque.
- **A solução (todos os jogos deitados):** o aviso de virar é um
  **botão "Toque para voltar deitado"** — o toque nele é o gesto
  que libera: fullscreen na tela do jogo e, **na promessa dele**
  (nunca em `setTimeout` solto de 350ms, que perde o gesto e o
  lock), travar `landscape`, depois recalcular o tamanho.
  Entrando pelo toque em Jogar o mesmo caminho já deita direto.
- Vale pra **todos os deitados**: Siga o Profeta, Fugindo do
  Egito, A Viúva e o Azeite e os de joystick em manutenção
  (Ministério de Jesus, Deus escolhe Davi/Fugindo de Saul,
  Davi contra o Gigante, De dois em dois). Jogo deitado novo
  nasce com `tentarDeitado()` + botão, nunca só com texto.
- Voltar do fundo sem fechar o app: fullscreen também cai;
  no `visibilitychange` visível recalcula e o botão reaparece
  se estiver em pé. Em pé o jogo não anda cortado atrás do aviso.
- **Deitar é SÓ dos jogos de virar tela (David, 28/12/2026):**
  `tentarDeitado()`/fullscreen/`orientation.lock('landscape')`
  só existem nos jogos deitados (joystick/carro: Egito, Viúva,
  Siga o Profeta e os 5 em manutenção). Jogo em pé (solo, sala,
  cartas) **nunca** trava orientação nem força fullscreen —
  senão todos voltam virados/dobrados ao sair e voltar. Ao sair
  de jogo deitado, `exitFullscreen` + `orientation.unlock()`
  sempre, pra não prender o resto do app deitado.

## A Viúva e o Azeite — tela marrom e vozes (David, 28/12/2026)

- **Tela marrom (causa):** o passo de apresentação da fase não
  tem `id`; `atoresCutscene`/`desenharCasa` liam `passo.id.indexOf`
  sem guarda, o quadro quebrava antes de desenhar e a tela
  congelava no fundo marrom. Regra: passo de cutscene sem `id`
  é normal — sempre `(passo.id||'')`; e o loop do quadro nunca
  morre por erro de um quadro (try/catch + próximo rAF sempre).
- **Voltar em pé:** botão "Toque para voltar deitado" aparece
  sempre que largura < altura (conferido de novo 150/600/1400ms
  após entrar/voltar, porque a rotação assenta depois), acima
  do diálogo.
- **Vozes dos personagens:** não é um narrador só lendo tudo.
  Narrador = voz suave da matriz; cada personagem fala com a
  sua voz no aparelho, nos perfis das amostras que David ouviu
  e aprovou (28/12/2026) — **Voz de mulher** (viúva) feminina
  quente e profunda (rate 0.88, pitch 0.98), profeta Eliseu
  masculino grave e caloroso (0.84/0.76), **Voz criança**
  (filhos) jovem e animada (1.05/1.38),
  credor grave e rouco (0.84/0.62), comprador comum (0.9) —
  preferindo voz feminina/masculina pt-BR conforme o
  personagem. Parece 3-4 narradores.
  Narrativa com falas dos filhos, da viúva respondendo, do
  comprador e do credor no fim.
- **Pedir ajuda sem mensagem:** ao tocar em "Pedir ajuda aos
  filhos", não aparece aviso nenhum ("filho vai devagarinho"
  saiu — David, 28/12/2026); o filho simplesmente vai buscar
  a vasilha.
- **Botões no novo modelo Jesus** (David, 28/12/2026): saiu a
  coluna de pílulas; botões circulares desenhados (sem emoji)
  azul-marinho/borda dourada à direita, na mesma geometria
  212×212 do Ministério de Jesus — **Correr** (topo, ícone
  reaproveitado), **Ajuda** (filhos, no lugar do Orar; rótulo
  completo "Pedir ajuda aos filhos" no aria/title), **Pular**
  (ícone reaproveitado) e **Ação grande azul** embaixo (vasilha
  de azeite desenhada; rótulo contextual Orar/Pegar/Guardar/
  Vender/Pagar dentro do círculo, sem apagar o ícone).
  **Pause apenas** ❚❚ branco/dourado no topo direito (saiu o
  ⋮); microfone do narrador e play do louvor seguem no topo,
  em círculos azul-marinho/dourado. Joystick padrão 132/58
  igual ao Jesus. Mecânica intacta; botão segurado nunca preso
  (`lostpointercapture` incluso).

- **Siga o Profeta:** mão de Deus **sem texto/placa**, só a mão nas nuvens apontando (David, 28/12/2026).

## Fugindo do Egito — botões modelo Jesus, narração só bíblica (David, 28/12/2026)

- **Botões no novo modelo Jesus:** saíram as pílulas azuis;
  círculos desenhados sem emoji azul-marinho/borda dourada à
  direita, geometria 212×212 — **Correr** (topo), **Cobra**
  (só assusta, **ninguém bate em pessoa**: saiu o Bater; pular
  por cima também só assusta e o sujeito foge; na fase do
  hebreu, Moisés defende sem bater e o egípcio foge), **Cima**
  (opção ir pra cima: segurar Cima ou joystick pra cima +
  Pular = pulo alto pra subir nos tijolinhos; segurando no ar
  cai mais devagar; agachar continua no joystick pra baixo) e
  **Pular grande azul** embaixo.
  **Pause apenas** ❚❚ branco/dourado no topo direito (saiu o
  ⋮); microfone do narrador e play do louvor em círculos
  azul-marinho/dourado. Joystick padrão 132/58. Botão nunca
  preso (`lostpointercapture` incluso).
- **Narração: não narra tudo, apenas o texto bíblico.** Voz só
  nas falas das cutscenes (texto com referência) e no texto
  final bíblico. Objetivo, história durante a fase e avisos de
  jogo (caiu no buraco, espinhos, empurrão, tijolinho, egg) são
  **só visuais**, sem voz.
- **Buraco de verdade:** fosso fundo escuro com parede de terra,
  borda quebrada e pedrinhas nas beiradas — dá pra ver de longe
  que ali não tem chão (antes era retângulo chapado no piso).
  Cair volta pra **antes do buraco** (110px), não pra beirinha.
- **Mapa desenhado:** interior com parede de blocos, faixa
  azul/dourada com hieróglifos, colunas com capitel de lótus,
  base e sombra, tocha com suporte e chama; fora, nuvens,
  palmeiras e casas com janelas; piso com faixa e juntas.
- **Fundo estilo Mario andando + vida no cenário:** parallax
  em camadas com velocidades diferentes (nuvens, colinas,
  pirâmides, casas/palmeiras e primeiro plano de grama mais
  rápido) pra ver o fundo andando ao caminhar; **vida no
  cenário em 5 espaços** de fluido vermelho no topo
  centralizado (buraco/espinhos tiram um espaço, empurrão
  meio; acabou, recomeça a fase; vida guardada no snapshot).
  Narração com voz **apenas do texto bíblico** (`voz` do
  objetivo quando o texto da caixa traz instrução de jogo).
- **Personagens maiores e ilustrados:** altura escala o boneco
  inteiro (Moisés 98, mãe 94 com véu, egípcios 94 com nemes
  listrado azul/dourado, Faraó 100, seguidores 88), rosto com
  olho/brilho, sobrancelha, boca e orelha. Canvas leve, sem
  baixar imagem.

## Ministério de Jesus — mapa por missão + boneco reutilizável (David, 28/12/2026)

- **Filha de Jairo sem caixa de diálogo grande** (David,
  28/12/2026): ao concluir, caixa **pequena** só com título,
  referência, versículo e pontos; as falas saem na voz dos
  personagens, sem painel grande cobrindo a tela.
- **Pause apenas melhorado e card menor** (David, 28/12/2026):
  pause ❚❚ maior (56px), borda dourada grossa e barras
  redondas; card da missão **diminuído** (não gigante, não
  cobre a tela). **Moedas seguem espalhadas** pelo caminho da
  região. Física não mexida nesta rodada.

Desenho do David: **mapa por missão** fica mais leve e mais fácil
que mundo gigante. Primeira coisa a montar é o jogo em si:
**boneco de Jesus + movimentos dele**, guardando tudo na matriz
pra reutilizar a programação depois (Maria, João, discípulos,
NPCs e os outros jogos de joystick nascem do mesmo boneco).
Esboço fiel aprovado antes de montar — tela deitada, Jesus de
costas caminhando com Maria e João, vila de pedra, monte, lago,
tarjeta da missão no topo, joystick transparente à esquerda e
botões desenhados à direita (Ensinar grande azul, Orar, Correr,
Pular), relógio/moedas/louvor/pause no topo, azul-marinho e
dourado, sem emoji.

**Mapa por missão (leve no A12)**

- Nada de mundo gigante inteiro na memória: cada missão é uma
  **região pequena própria** (vila/monte/lago/rio/deserto daquela
  história), montada só ao entrar nela e desmontada ao sair.
  Reaproveitar as missões que já existem em `jogo-jesus.js`
  (`missoesJesus()`: título, referência, objetivo, falas,
  versículo) — o que muda é o mapa, não a história.
- Região pequena = poucos objetos: casas/árvores/pedras repetidas
  por instância ou geometria compartilhada, distância de desenho
  curta com névoa dourada escondendo o fim, sombra falsa/barata,
  resolução dinâmica (DPR baixo no A12) e efeitos como truque
  leve: folha/pássaro/água em planos animados e partículas
  poucas, nunca física pesada de cada folha.
- Entrar na missão baixa/monta só aquela região (regra da
  plataforma leve: nada forçado); terminar volta pro mapa de
  missões/checkpoints. Save individual por conta, sair e voltar
  permanece na missão (snapshot + segredo de voltar deitado).
- HUD do esboço é o padrão: tarjeta da missão alinhada no topo
  esquerdo, relógio/moedas/louvor/pause no topo direito,
  joystick padrão da matriz à esquerda (nunca preso, sinais do
  modelo construído), botões de ação desenhados à direita com o
  botão principal da missão maior (Ensinar/Orar conforme a
  missão). Menu Cristão no pause, narrador voz suave + vozes dos
  personagens (3-4 narradores), mão de Deus se enrolar.

**Boneco de Jesus — modelo reutilizável (montar primeiro)**

- Um boneco articulado só, em hierarquia: quadril → tronco →
  cabeça (cabelo/barba), ombro → cotovelo → mão dos dois lados,
  quadril → joelho → pé das duas pernas, túnica/manto por cima
  balançando com o passo. Personagem novo = mesmo boneco trocando
  cor da túnica, cabelo/barba, altura e acessório (cajado, rede,
  véu) — nunca montar outro do zero.
- Movimentos são **estados** do mesmo boneco, por `dt`:
  parado respirando, andar, correr (passo mais largo/rápido,
  tronco inclina), pular e pousar, subir ladeira inclinando,
  orar (ajoelha, mãos juntas, cabeça baixa), ensinar (braços
  abertos pra multidão), falar gesticulando, carregar/segurar.
  Pernas e braços em oposição com `sin(passo)` igual à
  articulação do modelo construído; roupa balança no mesmo ritmo.
- Câmera atrás do Jesus (terceira pessoa, como o esboço),
  seguindo suave e girando arrastando o dedo na metade direita;
  joystick move em relação à câmera, corpo vira pro lado que
  anda (sinal nunca invertido — modelo construído).
- Maria e João acompanham seguindo o caminho do Jesus com atraso
  (mesmo boneco, outros parâmetros), sem travar no cenário.
- Ordem de construção combinada: 1) esboço aprovado, 2) boneco +
  movimentos numa região de teste (Sermão do Monte), 3) missão
  completa com objetivo/Ensinar/narração, 4) só então as outras
  missões reusando boneco e região. Jogo continua em Manutenção
  até passar no teste de entrada e no A12 sem travar — bug
  congela em Manutenção (regra da v1.0).

### Jesus aprovado + física/movimentos (David, 28/12/2026)

David aprovou o **Jesus de fundo branco** (roupa melhor, mais
perto da foto do jogo que ele queria): **assim deve ser ele no
jogo** — túnica branca/creme com dobras, manto vermelho sobre o
ombro com barra dourada, faixa na cintura, cabelo castanho
comprido, barba e sandálias. O boneco reutilizável veste isso;
personagem novo troca cor/manto/véu no mesmo boneco.

**Física do andar e movimentos** (estados do mesmo boneco, por
`dt`, canvas leve DPR 1):

- **Andar**: joystick analógico com aceleração e freio suaves
  (nunca desliza nem trava seco), pernas e braços em oposição
  com `sin(passo)`, túnica/manto/cabelo balançando no passo,
  tronco inclina leve; Maria e João acompanham no mesmo ritmo.
- **Correr**: botão segurado — velocidade e passo maiores,
  tronco inclina mais, braços/pernas com amplitude maior.
- **Pular**: gravidade de verdade, pernas recolhidas e braços
  pra cima no ar, pouso com amasso curto (squash).
- **Ajoelhar** (botão Orar): os dois joelhos no chão, pés pra
  trás, mãos juntas e cabeça baixa, narrador/personagem fala.
- **Comer** (botão Comer): sentado de pernas cruzadas, mão com
  pão indo até a boca repetindo.
- **Trabalhar** (botão Trabalhar): carpinteiro — tronco curvado,
  uma mão segura a madeira, a outra bate o martelo com serragem.
- Ajoelhar/comer/trabalhar param o corpo na ação (joystick não
  arrasta no meio); pular cancela a ação. Botões Comer/Trabalhar
  desenhados sem emoji, azul-marinho/borda dourada, na mesma
  geometria dos botões do modelo Jesus. Teclas: O ajoelha,
  C come, T trabalha, espaço pula, Shift corre.

### Esboço leve aprovado e montado (David, 28/12/2026)

David aprovou o esboço que roda no celular fraco e mandou montar
com os botões **exatamente como a imagem**, guardando na matriz
com base nos códigos:

1. **Botões exatamente os da imagem** — desenhados (sem emoji),
   azul-marinho com borda dourada, à direita: **Correr** (topo),
   **Orar**, **Pular** e **Ensinar grande azul** embaixo. Ensinar
   só acende perto do alvo (e com os itens coletados).
2. **Botão pause apenas** — círculo branco com ❚❚ no topo
   direito, abrindo o Menu Cristão; nenhum outro botão de pause
   ou menu duplicado na tela.
3. **Moedas ok** — pílula azul-marinho/dourada com moeda ★ e
   total no topo direito; moedas espalhadas na região valem +5,
   missão concluída +10.
4. **Card de missão idêntico** — tarjeta azul-marinho/dourada no
   topo esquerdo com círculo do livro com cruz sobreposto,
   título da missão e, embaixo, objetivo com pino dourado.
5. **Joystick padrão** da matriz à esquerda: transparente
   132px, knob 58px, analógico com zona morta 0,18, sinais do
   modelo construído e nunca preso.

Montado segurado em Manutenção (público congelado, criador
testa): canvas 2D leve DPR 1 sem Three.js nem baixar motor,
região pequena por missão (vila/monte/lago/rio/deserto/noite
pelo tema da história), boneco articulado reutilizável
(Jesus de costas com manto vermelho, Maria de véu azul e João
acompanhando), narrador voz suave + vozes dos personagens,
mão de Deus ao enrolar 10s, snapshot sair/voltar e botão
"Toque para voltar deitado" (deitar só em jogo de virar tela).
