# Padrão Rede Cristã

Documento do padrão visual e de comportamento da Rede Cristã, decidido pelo
David. **Leia antes de mexer em qualquer tela de jogo.** Cada item diz
**o quê**, **onde** aplicar e **por quê**. Esboço mostrado ao David é sempre
fiel ao que vai subir: mesma arte, proporção, botões e elementos.

**Referência do padrão certo: OvelhaDoku** (`jogo-ovelhadoku.js`) — layout
celular em pé, regras visuais sempre visíveis, poderes redondos embaixo,
pause no Menu Cristão, vitória enxuta. Ao caprichar outro jogo, compare com
ele e não quebre o que já está certo nele.

## Estado atual (atualizar a cada pacote)

- **Publicado: v1.29 oficial** (29/12/2026): junta tudo num pacote só (David: "Publica") — mapa do Ministério com a **pintura real do Mapa Bíblico** (v1.28, 800×1000, a pintura do jogo-mapa, sem esticar, pins medidos na pintura; a pintura vai **embutida no `jogo-fabricando.js` como data URI** — o conector GitHub só empurra texto e rejeita o JPG binário; `mapa-biblico.jpg` fica na pasta v129 como fonte e vira arquivo separado com 1 linha de troca quando subido pela web); **física da roupa e dos movimentos** (v1.27: roupa/mão/pé com mola, orar devagar, comer travado na boca, martelo com mola, grama no pé que bateu — `jogo-fabricando.js` + `cidade-nazare.js`); **personagem 3D** (v1.28: luz do sonho/hora dourada, cabelo na frente até o peito, manto mais largo, `MANTO_AZUL=false` guardado); **hora dourada em Nazaré** (v1.29: névoa/sol/contorno quentes dentro de Nazaré, restaura tudo ao sair); botão **Canguru** corrigido (recarrega o louvor na posição salva); **zoom fora do site** (só dentro do jogo, na intro do mapa e na pinça da câmera); botão **Entrar na cidade** corrigido (toque seleciona, painel aparece, "Entrar em Nazaré" entra); Nazaré, nitidez e câmera AC intactos. Merge por 3 vias a partir da base v1.26, sem conflito fora do cabeçalho. Versão 171, cache `rede-crista-v171`. **Publicado com 6 arquivos** num só commit.
- **Preparada: v1.28 (NÃO publicada)** (29/12/2026): mapa do Ministério de Jesus com a **pintura real do Mapa Bíblico** (David: "Mapa do ministério de Jesus deve ser com aquele visual") — o fundo do mapa de entrada agora é a pintura de verdade (`mapa-biblico.jpg`, 800×1000, a `IMAGEM_MAPA` do `jogo-mapa.js`), não vetor imitado (a v1.25 desenhava a capa em SVG — o David chamou de rascunho). A pintura entra inteira, sem esticar (440×550, x=205), com azul-marinho nas laterais; as 6 cidades que já têm pin pintado ficam em cima do pin pintado (só a área de toque, sem duplicar pin nem nome); Corazim, Naím, Monte Tabor e Gadara ganham pin dourado + etiqueta no mesmo estilo. Cidades no mesmo ponto certo, arrastar/zoom intactos, nada do 3D, da física ou de Nazaré tocado. Base v1.27 (Canguru + zoom fora do site + mapa da capa + Entrar na cidade). **NÃO inclui a física da roupa/movimentos** — trabalho paralelo, ainda em andamento na v127, fora deste pacote. Versão 170, cache `rede-crista-v170`. **Publicar com 7 arquivos** (os 6 de sempre + `mapa-biblico.jpg`).
- **Preparada: v1.27 (NÃO publicada)** (29/12/2026): junta tudo — v1.26 (zoom sai do site + botão Entrar na cidade) + **botão Canguru corrigido** (pular anúncio do YouTube no play música: recarrega o louvor na posição salva, em vez de seekTo que o anúncio ignora; a posição do louvor não é mais poluída pelo tempo do anúncio). Versão 169, cache `rede-crista-v169`. **Física da roupa e dos movimentos também nesta v1.27:** roupa/mão/pé com mola, orar devagar, comer travado na boca (defeito real: 1,46 fixo passava da cabeça sentado), martelo com mola, grama no pé que bateu. **Não subir nenhuma pasta anterior separada: v125, v125-sem-zoom-abas e v126 estão juntadas aqui.**
- **Preparada: v1.26 (NÃO publicada, juntada na v1.27)** (29/12/2026): zoom sai do site — só funciona dentro do jogo, na intro do mapa para selecionar a cidade (zoom +/− do mapa e pinça 0,6–2,4 na câmera do personagem, mantidos). No resto do site não aumenta nem levanta mais nada: abas do menu inferior (já sem zoom na v1.25), botão Jogar sem pulsar, capas de livro/filme sem levantar no hover, carrosséis sem encolher os cartões de lado, easter eggs sem aumentar, painel do sino e opções de tema sem abrir aumentando. Junta as duas v1.25 preparadas e não publicadas (mapa da capa + sem zoom nas abas). **Botão Entrar na cidade corrigido:** tocar na cidade não abria o painel porque o `setPointerCapture` do arrastar redirecionava o alvo do `pointerup` para `mgVista` — agora o alvo é guardado no `pointerdown` e o toque seleciona a cidade, o painel aparece e "Entrar em Nazaré" entra na cidade. Versão 168, cache `rede-crista-v168`.
- **Publicado: v1.24 oficial** (29/12/2026): mapa da Galileia com visual novo — terreno verde-oliva com relevo, lago com profundidade, Jordão com margem, estradas-mãe de terra, bússola e nomes com halo; cidades no MESMO ponto, arrastar e zoom intactos; texto embaixo removido, botão só "Voltar", "Arraste para ver as cidades" centralizado. **Andar na grama + nitidez real**: íris maior, rosto 64×48, zoom até 2,4, pé assenta na ladeira, corpo inclina, grama abre no passo. **Assassin's Creed**: câmera perto ao andar e ampla ao correr/no precipício, andar discreto, energia/sincronização, bússola e barra fina, cena de diálogo. Versão 166, cache `rede-crista-v166`.
- **Publicado: v1.23 oficial** (29/12/2026): Fabricando abre no
  **Mapa da Galileia como introdução** — ao clicar na capa do jogo,
  ele já cai no mapa (tela deitada, mapa grande para arrastar, com
  zoom +/−, cidades no ponto certo, dados Prime `mapa-galileia/mapa-mae`);
  tocar numa cidade mostra o que aconteceu lá e o botão Entrar; cada
  cidade carrega individual (`MAPA_GALILEIA_CARREGADORES`).
  **Nazaré jogável**: primeira cidade, 720 m, grama, colinas,
  barrancos, precipício, 3 estradas-mãe e céu azul, em
  `cidade-nazare.js` (cópia do Prime, baixado só ao entrar); botão
  Mapa no topo reabre o mapa, Voltar ao campo volta ao campo 3D,
  Sair de Nazaré descarrega a cidade. **Nitidez do rosto**: só íris,
  pele da cabeça e contraste de nariz/olho/boca — o bloco do artefato
  deixou de ser cópia byte a byte do v9 (hash novo `544ea896…`).
  Versão 165, cache `rede-crista-v165`.
- **Publicado: v1.22 oficial — fluidez geral e liberação
  de dados na matriz** (29/12/2026): análise organizada por gaveta,
  abertura, aba, carrossel, movimento/ação e sob demanda,
  com script que roda sempre fora do site
  (`~/workspace/projects/rede-crista-testes/fluidez-geral.js`)
  e protocolo em **Fluidez geral — script, etapas e
  protocolo** abaixo. Medido: abertura local **3.818 KB**
  (index 2.263 KB + capas 1.130 KB, exceção de propósito +
  scripts de aba), **381 KB liberáveis** movendo script de
  aba (Igreja, selos, Bíblia 365, Enem, Cursos) para sob
  demanda em rodada própria, sem remover design; nenhum
  duplicado, nenhum arquivo sem referência, jogos fora da
  abertura e do cache essencial (1.735 KB), carrosséis com
  snap e toque suave, sintaxe verde nos 59 arquivos e nos
  24 scripts da página. Nada do app mudou nesta rodada;
  liberar os 381 KB é decisão/rodada separada, com teste
  aba por aba e no A12.
- **Publicado: v1.21 oficial** (29/12/2026): no Fabricando,
  a descrição do que o Jesus está fazendo ("Parado,
  respirando", "Ajoelhado, orando") fica **bem no cantinho
  superior direito**, pequena e longe dos botões de cima;
  entrou na matriz a pasta **Modelo — Sistema de Jogos 3D
  (esboço Prime)**, com botão/descrição da ação, botões em
  cima, joystick, botões do personagem, pause, câmera 360°,
  zoom e saída/volta deitado só no mobile (PC não tem esse
  sistema), para criar e articular jogo 3D a partir do
  modelo Prime sem trabalhar direto nele.
- **Publicado: v1.20 oficial** (29/12/2026): Fabricando sem
  o balão amarelo do título — botões de teste
  (Campo/Mesa/Bancada/Agachar) no lugar dele e estado
  ("Ajoelhado, orando") pequeno no cantinho superior
  direito; sair e voltar entra **deitado** (deitado pedido
  já no toque de entrada, botão "Toque para voltar deitado"
  se abrir em pé, e o Fabricando entrou no marcador de jogo
  aberto para a volta cair nele); **capa nova do Infiltrado**
  aprovada postada junto (título casado, selo do molde).
- **Publicado: v1.19 oficial** (29/12/2026): pacote dos
  testes nos jogos junto — molde de capa transparente na
  matriz (selo atual sempre no mesmo local, título no lugar
  marcado), intro nova do Siga o Profeta com slogan
  **Acelere na fé**, 2048 fluido com setas maiores, Casais
  da Arca mostrando as cartas antes de esconder, pasta
  **Funcionamento de jogo** (sair/voltar modelo Arca),
  botão Itens do OvelhaDoku baixinho no limite do slogan,
  voz suave da matriz no Quem Sou Eu, Mapa e Siga o
  Profeta (voz feia eliminada), botão enquadrar no Mapa,
  artes novas dos pacotes das Cartas (azul Comum e roxa
  Especiais) e texto preto no botão Abrir na Bíblia,
  Infiltrado com botão Desistir, poder desenhado funcional
  sem emoji, mensagens só no diário e final limpo, Que
  Desenho sem emoji, só a lousa, topo modelo Infiltrado,
  dica liberada automática e quem desenha vê quem acertou,
  sair do final volta para a sala nos jogos de sala e
  botão **Levantar da mesa** com foto de perfil no assento
  nos jogos de mesa. Contagem **7** Jogando e aprendendo +
  **5** Arcade + **1** Manutenção (Fabricando, só criador).

- **Publicado: v1.18 oficial** (29/12/2026): **capas v10
  aprovadas postadas todas** — só o **título/nome bonito
  casado na arte** da capa que já estava no ar, igual ao
  exemplo do Stop, **sem slogan pintado na capa** e sem
  título escrito à mão; selo Rede Cristã integrado no topo
  (livro + cruz dourado, sem círculo). Foram 11 capas:
  Casais, OvelhaDoku, Quem Sou Eu, Mapa, Cartas, Siga o
  Profeta, Desenho, Stop, Uno, Salve e Jesus; Pedras 2048
  e Infiltrado mantidas como aprovadas. A **capa do Jesus
  entrou no Fabricando** (Manutenção, só criador entra).
  Contagem **7** Jogando e aprendendo + **5** Arcade + **1**
  Manutenção. Padrão completo em **Modelo — Sistema de
  Capas**.

- **Segurado local, sem publicar — certificado modelo novo**
  (29/12/2026): modelo atualizado aprovado por enquanto
  aplicado nos certificados da **Bíblia em 365 dias** e do
  **Enem bíblico**: vertical **HD full 2400×3000**, papel
  creme, margem dupla azul-marinho/dourada com cantos
  ornamentados, **selo da Rede** (cruz dourada com pomba) no
  topo e no selo com fita, letras elegantes em serifada,
  assinatura elegante com floreio dourado e data. Sem emoji,
  sem título acima, baixar sem emoji e sem compartilhar.
  Mesmo desenho nos dois; só mudam conquista, narrativa,
  slogan e versículo. Baixar testado local (PNG válido);
  ainda sem teste no aparelho.

- **Segurado local, sem publicar — card vazio do Arcade no
  reciclado** (29/12/2026): a foto mostrou Arcade **1 de 6**
  com card vazio/escuro na frente. Causa: `jogo-jesus.js`
  (`renderizarCardJesus`) reinseria o card do Jesus original
  no Arcade mesmo ele estando fora da lista, e o card ia sem
  arte/título/botão dentro. Correção segurada: Jesus fora da
  lista não monta card em carrossel nenhum; a grade remove
  qualquer card fora da lista (e Fabricando fora do criador)
  ao montar o giro. Contagem conferida: **7** Jogando e
  aprendendo, **5** Arcade, **1** Manutenção (Fabricando, só
  criador). O card vazio foi para o reciclado como registro
  sem arquivo; o jogo do Jesus original continua guardado e
  congelado, nada apagado.

- **Segurado local, sem publicar — gavetas, reciclado e alerta**
  (29/12/2026): auditoria contou **97 arquivos** no repo
  (26.724.960 bytes). **9 arquivos sem referência** saíram do
  app para o reciclado fora do repo
  (`~/workspace/projects/rede-crista-reciclado/`, manifesto com
  tamanho e hash): `vozes-1.js` até `vozes-7.js` e os ícones
  duplicados `icone.svg`/`icone-maskable.svg`, total
  **6.134.231 bytes**. Nada foi apagado definitivo. O teste de
  entrada saiu da pasta do site para
  `~/workspace/projects/rede-crista-testes/` porque ele executa
  os jogos numa simulação (`runScripts` + `eval`) e era o
  suspeito mais forte do alerta de risco; o site não carrega
  esse teste. Jogos **não** vão para reciclagem: 19 arquivos
  `jogo-*.js`, 20 registros — 12 ativos + 1 Manutenção listado
  (Fabricando, só criador) + 7 fora da lista guardados e
  congelados. Ver **Gavetas da Rede** abaixo.

- **Publicado: v1.16 oficial** (29/12/2026): pacote das abas junto — capas reserva sem Jesus repetido, sem mensagem de sistema das Cartas na Comunidade, textos da Igreja, Bíblia com narrador suave e só 2 botões, Bíblia 365 limpa, certificado no layout do código e camisa Arte em breve com + do criador, Louvor sem textos e player alinhado sem emoji, Cursos limpo com setas só no PC, Desafios/Enem com descrição curta e Perfil com ícones desenhados sem emoji. Fabricando v1.15 e Manutenção só com ele, só criador, intactos. Histórico completo em
- **Subiu na v1.16** (29/12/2026): **Escola
  Bíblica/Cursos limpa**: sem subtítulo da aba e sem explicação
  dos **Cursos em vídeo**; botões **Devocional de hoje** e
  **Devocional das 6h** com texto menor, mesma largura/altura e
  alinhados; setas do carrossel de cursos **só no PC**
  (mouse), alinhadas uma de cada lado — no celular passa o
  dedo.
- **Subiu na v1.16** (29/12/2026): **aba Bíblia —
  voz do narrador e botão de ler** melhorados: leitura do
  capítulo e do versículo/trecho selecionado na **voz suave
  padrão** (`rate 0.9`, `pitch 0.94`), frases curtas e
  versículo sendo lido aceso na tela. No capítulo aberto ficam
  **só 2 botões alinhados e centralizados**: **Recolher texto**
  (sobe/recolhe o texto aberto; vira **Mostrar texto**) e
  **Ativar narrador**/**Desativar narrador**. Sem botão
  **Parar de ler** duplicado. Ver Voz dos personagens.
- **Subiu na v1.16** (29/12/2026): **aba Bíblia
  limpa**: navegação do capítulo **Anterior / Livros /
  Próximo** só em texto, sem caixa de botão; Bíblia 365 **sem
  etiqueta NOVO**, sem a explicação dos 66 livros e sem a
  explicação do calendário.

- **Publicado: v1.10 oficial** (29/12/2026). Histórico completo em
  "Versão oficial" abaixo. Número do SW/cache é interno, nunca é
  nome de versão.
- **Preparado na v1.12 (não subiu)**: **Aprimoramento de movimento** (David,
  29/12/2026): só os movimentos do Personagem Jesus Test, com base
  no Prime congelado — andar perna a perna com pé levantando na
  ponta, correr, pular (segurar Pular agacha, soltar pula), ajoelhar
  para orar, agachar, levantar a mão (mão direita sobe primeiro ao
  ensinar), levar à boca (mão pára na boca, sem agachar), trabalhar
  e ensinar; movimento macio e fluido, transição ~280 ms, aceleração
  e freio leves, respiro visível 1,2% que não zera andando, roupa
  solta e cabelo de trás com mola macia (k 18, c 5), tudo casando com
  a física, peso e inércia estilo Assassin's Creed / filme, sem
  duplicar, sem fantasma ao girar 360°, sem sombra, só 1 Jesus.
  Aparência v9 intacta, Prime guardado intacto, nada dele mexido.
  SW interno `rede-crista-v145`. **Falhas conhecidas, sem esconder**:
  mechas da frente/laterais do cabelo continuam estáticas (só o
  cabelo de trás tem física); a v9 NÃO foi aprovada no teste (o David
  avaliou o Test em 55% e pediu mais lapidação); movimento só
  confirmado no teste do celular do David, como criador.
- **Subiu junto na v1.13**: **Jesus limpo + só Jesus Fabricando em Manutenção** (David,
  29/12/2026): o `jogo-fabricando.js` passa a ser o código único limpo — 1 só
  `criarJesus`, 1 só Jesus na cena, sem imagem por cima, sem seguidores, sem
  sombra, `suave()` única, `rndChao`/`rndMundo`, campo morto removido; o
  modelo antigo/duplicado (v1.9, simples) já tinha saído na v1.11 e não volta.
  Em Manutenção fica só o Fabricando: saíram da lista `escolhe, golias, davi,
  jesus, arca, egito, viuva` — reativados, arquivos guardados, nada apagado
  (o Jesus original, `jogo-jesus.js`, não foi apagado). SW interno
  `rede-crista-v146`. **Falhas conhecidas, sem esconder**: a v9 NÃO foi
  aprovada no teste (o David avaliou o Test em 55% e pediu mais lapidação);
  mechas da frente/laterais do cabelo continuam estáticas; nada conferido em
  captura do jogo rodando. **Atenção do David antes de subir**: tirar o
  `jesus` original da Manutenção reativa o jogo antigo pro público — ele
  estava congelado por bug. **Forma A, por ordem do David (29/12/2026, "Pública")**: os 7 jogos saíram de `JOGOS_EM_ATUALIZACAO` e voltaram ativos pro público — incluindo o `jesus` original, que estava congelado por bug, e `egito`/`viuva`, bugados no teste do David. Eles voltam sem correção.
- **Subiu junto na v1.14**: **Os 7 fora da plataforma — só Jesus Fabricando na lista** (David,
  29/12/2026, "Man, remover da plataforma"): os 7 (`escolhe, golias, davi, jesus, arca, egito, viuva`)
  voltam a ficar congelados em `JOGOS_EM_ATUALIZACAO` (a v1.13 tinha reativado eles — forma A) e somem
  da plataforma com `JOGOS_FORA_DA_LISTA` (forma B): não aparecem na grade, em nenhum carrossel
  (Manutenção, Arcade, Jogando e aprendendo), no card do Jesus original nem no Salão de Jogos (a `arca`
  tinha sala padrão no Salão). Os arquivos `.js` continuam no repositório, nada apagado, nada apagado
  da matriz, o Jesus original (`jogo-jesus.js`) não foi apagado, o criador continua entrando pra testar
  (jogo em Manutenção libera o criador). Na plataforma ficam só Jesus Fabricando em Manutenção e os 12
  ativos listados. SW interno `rede-crista-v147`. **Falhas conhecidas, sem esconder**: a v9 NÃO foi
  aprovada no teste (o David avaliou o Test em 55% e pediu mais lapidação); mechas da frente/laterais
  do cabelo continuam estáticas; nada conferido em captura do jogo rodando.
- **Subiu junto na v1.15**: **Modelo 3D direto do artefato — Personagem Jesus Test v9, sem adaptar** (David,
  29/12/2026, "não tá efeito filme lá" / "copie direto, sem adaptar"): o `jogo-fabricando.js` passa a ser
  a cópia direta do artefato Personagem Jesus Test v9 (combo top) — script, HTML e CSS copiados byte a byte,
  sem reescrever para a versão antiga do motor; o motor passa a ser o Three.js r186 do artefato
  (`three-r186.min.js`, arquivo novo no repositório), não a versão antiga da cdnjs. Efeito filme do
  artefato: ACESFilmicToneMapping, exposição 1.06, SRGBColorSpace, sol quente, luz de preenchimento do céu,
  luz de contorno, nevoeiro, céu em degradê com sol e nuvens, vinheta suave; sem sombra no chão (regra do
  Prime). Física 3D do artefato: andar 2.6 / correr 5.4, gravidade 8.8, pulo vy 3.45, buffer 0.15 s,
  coyote 0.12 s, mistura dos estados taxa 4.6, joystick 132×132 knob 58 zona morta 0.12, zoom 0.6–1.7,
  câmera 360° com inércia. O cenário passa a ser o campo verde limpo do artefato (céu, morros, grama) — o
  Mapa 1 adaptado (50 oliveiras, caminho de terra, 1 montanha) sai junto com a adaptação. Na plataforma
  continuam só Jesus Fabricando em Manutenção e os 12 ativos listados; os 7 fora da lista continuam fora.
  SW interno `rede-crista-v148`. **Falhas conhecidas, sem esconder**: a v9 NÃO foi aprovada no teste (o
  David avaliou o Test em 55% e pediu mais lapidação); o vermelho do manto no artefato é textura em
  degradê, não a constante 0xa31621 da adaptação; nada conferido em captura do jogo rodando; abrir
  Davi/Golias/Arca na mesma sessão depois do Fabricando faz eles reutilizarem o motor r186 (o loader
  deles reaproveita `window.THREE`) — o único uso incompatível conhecido é `outputEncoding`/`sRGBEncoding`,
  que no r186 vira atribuição sem efeito: o jogo abre, mas a cor pode ficar levemente diferente;
  recarregar a página volta à versão antiga. Prime guardado intacto.
- **Subiu junto na v1.11**: **Jesus Test v9 no Fabricando** (David,
  29/12/2026): a aparência do Personagem Jesus Test v9 entrou no
  `jogo-fabricando.js` (só `criarJesus` mudou; poses, física Prime,
  joystick, botões, câmera e Mapa 1 intactos) — rosto oval esculpido,
  pescoço afunilado, nariz em grupo (ponte + dorso + ponta + asas +
  narinas + columela), olhos amendoados com íris âmbar, pálpebras,
  cílios e sobrancelhas, boca serena livre da barba, bigode e barba
  em mechas, cabelo com casca maior que a cabeça cobrindo o topo
  inteiro sem mancha careca + mechas onduladas até o peito/meio das
  costas com risca ao meio, túnica em lathe com dobras verticais até
  o tornozelo, mangas largas de sino, faixa vermelha com barra
  dourada e cauda longa até a panturrilha, corda com 2 voltas, nó e
  borlas, mãos com palma alongada e 4 dedos em falanges com unhas e
  polegar oposto, pés com 5 dedos e sandálias de tiras. Gramado do
  Mapa 1 bem mais verde, como no teste (grama #5d9447 do Test).
  Prime guardado intacto, nada dele mexido. SW interno
  `rede-crista-v144`.
  **Falhas conhecidas, sem esconder**: ainda é boneco 3D estilizado,
  não fotorrealista; cabelo e rosto confirmados só em captura do jogo
  rodando — o teste no celular do David confirma. A v9 NÃO foi
  aprovada no teste (o David avaliou o Test em 55% e pediu mais
  lapidação); se alguma mecha, dobra ou feição parecer errada no jogo
  rodando, corrige-se esse item, não se baixa o padrão.
- **Subiu junto na v1.10**: **Combo top — Jesus atual com o ajuste Prime
  no Fabricando** (David, 29/12/2026: "Solta logo mano" — postar agora
  com o que temos, v8, sem esperar a v9): o ajuste Prime que já estava
  na pasta entrou no `jogo-fabricando.js` — pulo vy 3,6 / gravidade 7,5,
  pouso com squash 0,88 por 160 ms, controle no ar 60%, buffer de pulo
  120 ms, mistura entre estados ~280 ms, respiro 1,2% que não zera
  andando, roupa em 4 peças com atraso, **sem sombra** embaixo do Jesus,
  faixa **vermelha** com barra dourada (o azul claro fica só como opção
  guardada). Mapa 1, joystick 132×132 em cima na frente, tela limpa,
  só 1 Jesus, só criador em Manutenção. Prime guardado intacto, nada
  dele mexido. SW interno `rede-crista-v143`.
  **Falhas conhecidas, sem esconder (Jesus Test v8; a correção v9 vira
  outra atualização depois, não travou esta)**: careca no topo (mancha
  clara no meio do cabelo, vista nos prints do David), cabelo em
  placas / mechas rígidas escuras, olhos pequenos e pouco definidos,
  barba parecendo bloco escuro, nariz com pouca leitura, faixa torta
  e dura. No Fabricando, o topo é esfera de cabelo cobrindo o rosto
  por construção, mas não foi conferido em captura do jogo rodando:
  o teste no celular do David confirma.
- **Subiu junto na v1.7**: **Jesus fiel à
  imagem, detalhe por detalhe** (David, 28/12/2026: "tá indo
  bem, porém o personagem está bug; não fiel imagem
  reconstruído; pode reconstruir fiel imagem, detalhe por
  detalhe, pé, roupa, tudo, cara, rosto, detalhe, cabelo,
  barba, detalhe"): o personagem agora é a própria imagem da
  folha 360 guardada na Pasta Jesus (4 vistas recortadas com
  fundo transparente, embutidas no `jogo-jesus.js` sob demanda),
  sem redesenho em formas — rosto/barba/cabelo/roupa/pé da
  imagem. Ver Pasta Jesus. SW local `rede-crista-v141`.
  **Cinema —
  Filmes e séries / The Chosen** na matriz (David,
  28/12/2026): hoje nosso play leva pra web — filme/série de
  player de fora sai do app pra web oficial em nova aba
  (The Chosen em `watch.thechosen.tv`), Rede aberta atrás,
  sem Play Store; YouTube segue dentro. Código já fazia
  assim; rodada só registrou o padrão, sem mudar design.
- **Subiu junto na v1.8**: **Personagens — 2D e 3D separados**
  (David, 28/12/2026): seção nova **Personagens** na matriz,
  separada da Pasta Jesus — **2D guardado** (canvas 2D, imagem
  360 da Pasta Jesus) e **3D prime com base no código matriz**
  (Pasta Jesus e Tela gamer), só movimentos do personagem
  (andar, correr, pular, ajoelhar para orar, levar o item até
  a boca, trabalhar, ensinar), **sem sombra** embaixo do Jesus.
  Só a matriz nesta rodada: nenhum código mudou, o patch de
  física do Prime não foi aplicado no jogo. Ver Personagens.
- **Subiu junto na v1.6**: Jesus refeito pelo
  **esboço salvo na Pasta Jesus** — o boneco curto anterior "não é
  ele" (David, 28/12/2026); agora proporção adulta, túnica longa
  até o tornozelo, mangas largas, manto vermelho largo com ponta
  longa, corda com borlas, cabelo ondulado comprido e barba do
  esboço (ver Pasta Jesus), botões **Ação/Orar/Correr/Pular**
  (**Ação** grande principal — era Ensinar, David renomeou;
  **Ação é múltipla**: vira a ação necessária na situação —
  Comer/Trabalhar/Ensinar/Falar/Curar/Pegar — sem Trabalhar
  fixo no HUD) e **sem
  Louvor/áudio** na tela do Jesus (fora pílula e microfone),
  **câmera mais afastada e mais profundidade** (Jesus menor de
  corpo inteiro, mais campo/morros em camadas) e **zoom de dois
  dedos** (pinça afasta/aproxima). **Esboço 360 guardado**
  na Pasta Jesus e **modelo controle/botões/câmera/
  personagem 3D** registrado nela. **Pente fino na rede
  inteira + visitas** (David, 28/12/2026): visitante vê intro
  de sala/Cartas e não baixa jogo sem conta; Salão não anuncia
  sala em Manutenção; chat/comentários/Pasta trazem os mais
  novos (não travam nas 500/2000 antigas); push desliga de
  verdade no sino e ao sair; marcador de carta não se digita
  e troca cancelada fecha dos dois lados; intro não pré-baixa
  jogo; baixar inclui vozes gravadas; textos das intros certos
  com o jogo de hoje; erro de conta em português; só primeiro
  nome nos avisos; duplo toque não duplica; workflow gera os
  PNG do ícone; **lixo fora do código**: `vozes-1..7.js`
  órfãos e ícones SVG duplicados sem nenhuma referência
  (5,9 MB que não carregam; apagar os arquivos no GitHub
  ficou pendente, um por um), cache
  essencial sem duplicar a página nem devocionais. **Matriz
  sempre separada e organizada pra busca rápida** (David,
  28/12/2026): um assunto por seção, título exato e índice por
  categoria/palavra de busca no começo. **Sair e voltar pro
  app permanece no jogo, sem entrar na mão** (David,
  28/12/2026): solo com snapshot reabre direto na partida onde
  estava (posição/câmera restauradas); causa era o Jesus
  gravando o marcador `rc_jogo_aberto` em texto puro, apagando
  o JSON, e o snapshot solo de joystick barrado de reabrir
  sozinho. Jogo de sala segue pela intro/Continuar e
  Manutenção pro público segue congelada na intro (criador
  entra). SW interno `rede-crista-v140`.
- **Subiu junto na v1.5**: regra da
  **Pasta Jesus da matriz de jogos**, **campo verde limpo do
  Jesus** (sem missões, sem árvore, nada entra no cenário,
  menu original da matriz sem Comer/Trabalhar, botão principal
  Trabalhar) e **Jesus digitalizado em 360° no mapa livre**:
  arrastar o dedo gira a câmera em volta do jogador (costas →
  lado → frente no mesmo boneco), joystick anda em relação à
  câmera, campo sem parede nem limite (ver Pasta Jesus) e
  **botão sem quadrado nem seleção de texto** em toda a rede
  (regra global no CSS do `index.html`; ver Regras gerais).
  SW interno `rede-crista-v137`. Correção do HUD antigo do Jesus (arquivo de jogo com
  query de versão e match exato no SW, pra chegar na primeira
  abertura), logo inteiro, sem lápis, fala menor, Louvor sem
  play, cronômetro mais pequeno, design mais bonito, câmera
  mais distante com profundidade e **só 1 Jesus jogando**
  (física/câmera nele; na foto são três, um de cada lado, mas
  secundário não anda com ele nem é controlado) subiram juntos
  na v1.4. SW interno `rede-crista-v134`.
- **Jogos: 20 no total — 12 ativos listados + 1 em Manutenção listado + 7 fora da lista (guardados, congelados).**
  - Ativos listados: Casais da Arca, OvelhaDoku, Pedras da Fé, Quem Sou Eu
    Bíblico, Mapa Bíblico, Cartas Bíblicas, Siga o Profeta
    (Jogando e aprendendo); Infiltrado, Desenho, Stop, Uno, Salve a Ovelha
    (Arcade).
  - Fora da lista (guardados, congelados em Manutenção, criador entra pra
    testar; arquivos `.js` no repositório, nada apagado): Fugindo do Egito,
    A Viúva e o Azeite, Ministério de Jesus (o original), Deus escolhe Davi,
    Davi contra o Gigante, Davi fugindo de Saul, De dois em dois.
  - Manutenção (público congelado, criador `@odavidolliveira`
    entra pra testar): só Jesus Fabricando (Ministério de Jesus,
    campo verde) aparece na lista. Os outros 7 voltaram a ficar congelados
    na v1.14 (a v1.13 tinha reativado eles — ver "Estado atual" e
    "Versão oficial") e saíram da grade com `JOGOS_FORA_DA_LISTA`.
- Jogo com bug congela em Manutenção até corrigir pela matriz,
  passar no teste de entrada e no A12.

## Como usar esta matriz (preferência da matriz)

1. **A matriz manda**: jogo novo ou corrigido nasce copiando o
   padrão guardado aqui (entrada, intro, capa, botão, joystick,
   voz, pause), nunca inventando outro caminho.
2. **Foto/esboço aprovado pelo David é referência fiel**: mesmo
   tamanho, desenho, escrita, cores e proporção jogando no A12.
   Se não alcança, avisar antes e mostrar o que realmente roda.
3. **Reaproveitar primeiro**: código, arte, boneco, voz e botão
   que já existem; criar só o caminho que falta.
4. **Segurar e subir junto**: nada publica sem o David mandar;
   antes de subir, checklist obrigatório + teste de entrada dos
   jogos ativos + conferir a `main` (outro Muse pode ter subido).
5. Regra nova decidida com o David entra **nesta matriz no mesmo
   pacote**, na seção do assunto — não solta no fim do arquivo.
   Se a regra nova muda uma antiga, corrigir a antiga no lugar
   (nada de duas regras brigando). Padrão do Ministério de
   Jesus salva sempre na **Pasta Jesus** (seção dele abaixo).
6. **Sempre separado e organizado pra busca rápida** (David,
   28/12/2026): separar por **aba, item, função, sistema, jogo,
   personagem e assunto** — cada um com sua própria seção/pasta,
   título claro e palavra que o David usa (ex.: **Pasta Jesus**,
   **Tela gamer**, **Botões**, **Modelo do site hoje atual**).
   Nada misturado nem regra repetida em dois lugares: detalhe
   mora numa seção só; as outras só apontam pra ela. Seção nova
   ou renomeada entra no **Índice — busca rápida** abaixo no
   mesmo pacote, na sua categoria, pra achar com Ctrl+F sem
   ler a matriz inteira.

## Gavetas da Rede — versão, padrão, contagem e blindagem (David, 29/12/2026)

A Rede fica organizada em gavetas para achar rápido, sem
pesar o app e sem misturar usado com guardado. Cada arquivo
novo entra numa gaveta só, com versão oficial do pacote,
padrão da seção dele nesta matriz e contagem atualizada no
mesmo pacote. Arquivo sem referência não fica solto no site:
vai para o reciclado fora do repo, com manifesto, sem apagar
definitivo. Jogo nunca vai para reciclagem.

| Gaveta | O que guarda | Contagem 29/12/2026 | Regra |
|---|---|---:|---|
| 01 Site e abas | `index.html`, abas, capas, player, igreja, Bíblia, cursos | 11 arquivos | aba pesada carrega sob demanda; design não sai sem pedido |
| 02 Jogos usados | 12 ativos + Fabricando em Manutenção + motor 3D dele | 13 registros, 14 arquivos | capa → intro → partida → sair → reentrar; só baixa ao tocar |
| 03 Jogos guardados blindados | 7 fora da lista, congelados | 7 registros, 6 arquivos | não aparecem na grade; público não entra; criador testa; nada apagado |
| 04 Personagem | Jesus 2D, 3D e Ajuste, Pasta Jesus | 3 pastas rotuladas fora do repo | Prime intacto; ajuste só em cópia |
| 05 Vozes usadas | narrador suave e vozes dos jogos guardados | 10 arquivos `vozes-*.js` nomeados | só com o jogo que usa, sob demanda |
| 06 Conteúdo sob demanda | cinema, comunicados, devocionais, fundos, livros, natal | 31 arquivos | só carrega ao abrir a aba, data ou livro |
| 07 Sistema e publicação | matriz, SW, manifest, workflow, Supabase, ícones e telas de entrada usados | 15 arquivos | versão oficial separada do cache interno; publicar só com ordem |
| 08 Reciclado fora do app | sem referência ou duplicado | 9 arquivos, 6.134.231 bytes | manifesto com hash; voltar só com referência e registro |
| 09 Testes fora do site | teste de entrada que executa jogos e script de fluidez geral | 2 arquivos | fora da pasta do site; não carrega no app; fluidez roda antes de publicar |

- **Blindagem dos jogos**: arquivo de jogo guardado continua
  no repo mesmo fora da lista. Tirar da grade não é apagar.
  Reativar é tirar o id de `JOGOS_FORA_DA_LISTA` e conferir
  capa, intro, pause, sair e reentrar antes de publicar.
- **Contagem manda**: mudou arquivo, gaveta ou registro,
  atualizar esta tabela e o Estado atual no mesmo pacote.
- **Alerta de risco**: não foi achado vírus nem executável
  escondido. O alerta pesa porque a pasta é código que roda:
  `index.html` grande, muitos jogos, service worker/push,
  Supabase de CDN, imagens embutidas e o teste que executava
  os jogos com `runScripts`/`eval`. O teste foi isolado fora
  do site. O workflow de publicação só gera os PNG do ícone
  a partir dos `.png.b64` e sobe o site; ele fica na gaveta 07.
- **Fluidez das abas**: abertura carrega núcleo, capas e os
  scripts das abas principais; jogos, cinema, comunicados,
  devocionais, fundos do versículo, livros e vozes nomeadas
  ficam sob demanda. Reciclado fora do repo não pesa abertura,
  busca nem pacote de publicação.

## Modelo — sistemas da Rede Cristã (David, 28/12/2026)

Modelo-mestre pra jogo novo nascer certo: cada sistema abaixo
resume o caminho e aponta a seção detalhada nesta matriz.
Jogo novo copia o modelo inteiro do seu tipo; não mistura
caminho de outro tipo nem inventa etapa.

### Modelo — Jogos Arcade

- Carrossel **Arcade** = jogos de sala/multiplayer rápidos:
  **Infiltrado, Desenho, Stop Bíblico, Uno de Jesus e Salve
  a Ovelha** (arquivos em "Onde fica o quê").
- Todo Arcade segue: **capa → introdução de sala → sala/mesa
  → partida → final**, com pause/Menu Cristão em todas as
  telas e só primeiro nome.
- Referência de sala certa: **Infiltrado** (intro, mesa,
  primeiro nome, pause). Não quebrar o que está certo nele.
- Arcade novo nasce copiando esse caminho + checklist de
  publicação inteiro (canal observador incluso) antes de subir.

### Modelo — Jogos Multiplayer (multijogador)

- Multiplayer é o **sistema de sala** (abaixo): sala pública
  sem código, trancar com senha, convite de amigo entrando
  direto, bots quando o jogo tiver, chat da sala embaixo.
- Entrada sempre pela intro; escolheu a sala, **senta direto**
  em cadeira livre (sentar automático), sem tocar em cadeira.
- Vez indicada na foto/nome (anel/luz), placar enxuto, final
  curto com Próxima/Sair. Partida online não continua offline;
  sair e voltar permanece na sala/jogo pelo marcador.
- Canal da sala nunca congela a entrada: observador da intro
  não trava, espera de rede tem teto e erro claro com voltar
  (detalhe no checklist, item 7).

### Modelo — Sistema de Capas

- Capa de foto bonita **já visível ao entrar em Jogos**, sem
  esperar carregar nem trocar desenho: `capas-jogos.js` na
  abertura é a exceção leve; o jogo em si só baixa ao tocar.
- **Tamanho da capa**: quadro exato **288×475** no card
  (proporção 0,606); arquivo de trabalho em **576×950**
  (2×, para não ficar desfocado no celular) e comprimido
  leve ao entrar em `capas-jogos.js`. O tile do carrossel
  segue a mesma proporção, cena em 100%.
- **Objetivo**: capa bonita e nítida já visível ao entrar
  em Jogos, com o tema e a jogatina do jogo reconhecíveis
  de olhar, **só o título/nome bonito casado na arte**
  (igual ao Stop), **sem slogan pintado na capa**, sem
  título escrito à mão e com o **selo Rede Cristã
  integrado no topo** (livro + cruz dourado, sem círculo). Contagem: **7** Jogando e
  aprendendo + **5** Arcade + **1** Manutenção (só o
  criador usando).
- **Referência**: a arte de cena salva de cada jogo (a que
  está no ar em `capas-jogos.js`) é a referência; capa se
  refaz **a partir dela**, mesma cena/cores/tema, ajustando
  o enquadramento para o quadro da capa. Os 5 do Arcade
  seguem o mesmo padrão de tema (cena rica preenchendo o
  quadro) e são o modelo de enquadramento para os outros.
- **Enquadramento**: cena preenche o quadro inteiro, de
  cima a baixo, sem faixa preta, **sem sobra desfocada em
  cima ou embaixo**, sem esticar e sem recorte apertado que
  corte cabeça/assunto ou amplie a arte até borrar. Arte de
  outra proporção é refeita/reenquadrada na proporção da
  capa; **nunca** completar com a própria arte ampliada e
  desfocada (era o defeito de Mapa/Pedras/Quem Sou Eu no
  ar, 29/12/2026). Tirar o título é estender a cena, não
  cortar a faixa do título e dar zoom no resto.
- **Capas v10 aprovadas e publicadas na v1.18**
  (29/12/2026): esboço em
  `workspace/projects/capas-v10-titulo/`, 11 capas trocadas
  em `capas-jogos.js` (320×528, cache/query subindo junto):
  Casais da Arca, OvelhaDoku, Quem Sou Eu Bíblico, Mapa
  Bíblico, Cartas Bíblicas, Siga o Profeta, Que Desenho É
  Esse?, Stop Bíblico, Uno de Jesus, Salve a Ovelha e
  Ministério de Jesus. Pedras 2048 e Infiltrado não foram
  mexidas. Regra corrigida pelo David: **só o título/nome
  casado com a capa que já está no ar**; slogan fica na
  intro, não vai pintado na capa; slogan/título escrito à
  mão sai de todas. Selo redondo feio saiu; selo integrado
  igual ao exemplo das Cartas. A capa do Jesus também é a
  capa do Fabricando em Manutenção (só criador entra).
  Esboços rejeitados não são referência. Desenho reserva
  de capa que não carregou é o do próprio jogo, nunca o do
  Jesus.
- **Molde de capa salvo** (David, 29/12/2026: "Isso salva
  na matriz"), em `workspace/projects/capas-molde/`:
  `molde-capa-transparente.png` é o molde final **576×950**
  (card **288×475**), com **fundo transparente** — nunca
  branco —, só a moldura dourada fina da margem padrão e o
  **selo atual já no lugar** por cima da cena.
  `molde-capa-exemplo-titulo.png` é o mesmo molde com
  **TÍTULO DO JOGO** marcando onde o título fica; é só
  exemplo e não entra na capa de verdade. Prévias:
  `previa-molde-escura.jpg` e `previa-molde.jpg`; detalhe e
  passo a passo no `README.md` da mesma pasta.
- **Selo do molde**: é o selo atual das capas v10, **sem
  mudar desenho e sempre no mesmo local**: canto superior
  direito, **x 461–559, y 26–161** no arquivo 576×950,
  livro aberto com cruz dourada em cima e REDE CRISTÃ
  embaixo, dourado, sem círculo, sem caixa e sem faixa.
  Não mover, não redesenhar, não trocar de canto e não
  repetir: a cena entra sem selo e o molde põe o dele.
- **Título no molde**: zona **x 36–448, y 30–300**, parte
  de cima da capa, sem invadir o canto do selo. Só o
  título/nome do jogo, grande e bonito, casado na arte no
  jeito de cada jogo (igual ao Stop), sem caixa de texto,
  sem título escrito à mão e **sem slogan pintado** —
  slogan fica na intro. Margem de segurança
  **x 28–548, y 24–926**; rodapé central
  **x 188–388, y 842–918** livre para o selo Novo do
  carrossel. Quem for fazer capa nova gera/refaz a cena
  já pensando nesse quadro, coloca o molde transparente
  por cima sem mover o selo e só então comprime leve para
  `capas-jogos.js`, subindo cache/query junto ao publicar.

### Modelo — Sistema de Introdução

- Entrada **sempre pela intro** (exceto convite aceito):
  nenhum jogo entra direto na mesa/partida, intro abre na
  hora sem esperar rede, sem etapa anterior piscando.
- **Solo/rápido**: arte vertical 3:4 com slogan dentro da
  arte, só **Jogar/Continuar** embaixo (+ Baixar jogo, sair,
  Menu Cristão e Itens quando tiver item com efeito).
- **Sala/multiplayer**: arte larga no topo, tarjeta alinhada,
  **Belém/Nazaré**, **Salas / Criar sala / Jogar** (+ Baixar).
- Sem emojis, sem foto/moldura/caixa/segundo título na intro;
  botão **Itens** em balão transparente sobre a arte quando
  o jogo tem item com efeito (galeria + bio ao tocar). No
  **OvelhaDoku**, Itens fica dentro da arte, bem baixinho no
  limite da faixa do slogan (detalhe em "Intro dos jogos").
- Manutenção: capa/intro ficam, Jogar/Baixar viram
  "Em manutenção" desabilitados pro público; criador entra.
  Detalhe em "Intro dos jogos".

### Modelo — Sistema de Sala

- **Mesa redonda padrão** proporcional à tela, só as
  cadeiras da sala (4 mostra 4, 8 mostra 8, 10 mostra 10),
  sentar automático ao entrar, trocar de cadeira tocando
  lugar vazio, levantar tocando no próprio. Na sala tem
  **botão Levantar da mesa** visível (David, 29/12/2026):
  sentado, ele levanta; em pé, o mesmo botão vira
  **Sentar na mesa** e senta no primeiro lugar livre (sem
  sentar sozinho depois de levantar na mão). No meu
  assento da mesa vai a **foto de perfil de verdade**,
  igual em todos os jogos que sentam na mesa (Stop,
  Infiltrado, Desenho, Uno e Salve a Ovelha); a foto dos
  outros não trafega na presença (data URI pesado), fica a
  inicial dourada, e lugar vazio é o + de sentar.
- Quantos jogadores: título uma vez, **esferas com número**
  alinhadas (até 8 em 4+4; 10 em 5+5; Uno 2–4 numa fileira),
  escolhida dourada; mudar realoca quem ficou fora.
- Sala criada **pública sem código**; privacidade só
  **trancar com senha**. Convidar amigos e Trancar menores
  e finos; lobby rola na vertical até o fim, sem rolar de
  lado; chat da sala embaixo, caixa de texto no limite de
  baixo, microfone só no Menu Cristão.
- Detalhe em "Sala / lobby e mesa".

### Modelo — Sistema de Jogo

- Um arquivo por jogo (`jogo-*.js`, IIFE,
  `window.iniciarJogoX(container, callbacks)` +
  `window.JOGO_X_DADOS`, retorna `{fechar, estado}`), sob
  demanda ao tocar; **Baixar jogo** só ao tocar, pra offline.
- Caminho de entrada dos primários (OvelhaDoku/Casais da
  Arca): tela no `document.body`, `position:fixed; inset:0`
  sem `100dvh` junto, conteúdo encolhendo pela altura,
  classe nas listas `body:has`/trava central, sair remove a
  tela e chama `aoSair` uma vez, reentrar funciona.
- Celular em pé primeiro; deitado/fullscreen **só** em jogo
  de virar a tela (joystick/carro/Jesus), com botão "Toque
  para voltar deitado" ao sair e voltar.
- Partida enxuta, vitória curta (Próxima/Sair), progresso
  salvo até offline e sincronizado; sair e voltar permanece
  no jogo. Fluidez só por baixo dos panos, sem remover
  design. Jogo com bug congela em **Manutenção**.
- Detalhe em "Caminho exato de entrada dos primários",
  "Partida e final" e "Voltar, progresso e fluidez".

### Modelo — Vozes

- **Narrador** de todos os jogos: **voz suave** aprovada,
  `rate 0.9`, `pitch 0.94`, frases curtas, mesmo
  interruptor em todo jogo com narração.
- Jogo de história: **narradores secundários** — cada
  personagem com sua voz (**Voz de mulher**, **Voz do
  profeta**, **Voz criança**, credor grave, homem comum),
  parecendo 3–4 narradores; fala de personagem nunca sai
  na voz do narrador. Egg sem narração.
- Detalhe e perfis em "Voz dos personagens".

### Modelo — Botão Pause

- **Menu Cristão** em todo jogo: painel azul-marinho, itens
  alinhados com ícone desenhado, **só Continuar dourado**,
  ordem Continuar → Regras → Microfone da sala → Louvor →
  Salvar → Avise o criador → Sair (extra só do jogo).
- Botão padrão: **⋮ em esfera branca** no canto superior
  direito, igual em intro/lobby/partida/final/chat, sempre
  visível inclusive com teclado aberto.
- **Exceção ação/deitados** (Jesus, Egito, Viúva, Carro):
  **pause apenas** ❚❚ em círculo branco/borda dourada, sem
  ⋮ nem botão duplicado.
- Pause **não pode bugar em nenhuma situação**: abrir/fechar
  recentra sempre, painel centralizado dentro da tela
  acompanhando o teclado. Detalhe em "Pause / Menu Cristão"
  e "Botões — padrão armazenado pra todos".

### Modelo — Sistema de Jogos 3D (esboço Prime) (David, 29/12/2026)

Pasta-mestre dos jogos 3D de personagem controlado. Jogo 3D
novo nasce copiando este sistema inteiro — botão, descrição
da ação, botões em cima, joystick, botões do personagem,
pause, câmera 360°, zoom e saída/volta deitado no mobile —
e articulando o personagem a partir do **modelo Prime**.
Referência viva hoje: **Ministério de Jesus Fabricando**
(`jogo-fabricando.js`, em Manutenção, só o criador entra
para testar). Detalhe do boneco/movimentos continua em
**Personagens — 2D e 3D separados**; detalhe do jogo Jesus
continua na **Pasta Jesus**; enquadramento geral continua
em **Tela gamer — personagem controlado**. Esta pasta junta
o sistema para ninguém montar jogo 3D solto de outro jeito.

- **Esboço Prime — criar e articular a partir dele**: o
  Prime fica **guardado e intacto**; nunca trabalhar direto
  nele. Copiar/estudar o Prime e ajustar só em pasta
  secundária/de teste. O esboço que manda é a folha 360 do
  mesmo Jesus (costas, perfil, frente, três quartos) em
  `workspace/imagine_media/media-generation-esbo-o-360-melhorado-imagem-to-0-6c6d5b3f-87dc-4e9a-b8d3-7d3216a319b9.webp`,
  com frente
  `workspace/imagine_media/media-generation-esbo-o-ilustrado-s-do-personag-0-26a38ff6-c80f-41b5-b5cd-82f095997dd4.webp`
  e costas
  `workspace/imagine_media/media-generation-esbo-o-ilustrado-s-do-personag-0-1b4033b8-742a-4259-8711-88d4ab0cf011.webp`.
  Tela e botões de referência em fundo branco:
  `workspace/imagine_media/tela-padrao-fundo-branco.png` e
  `workspace/imagine_media/botoes-padrao-fundo-branco.png`.
  Pastas do personagem só rotuladas **2D**, **3D** e
  **Ajuste** em `workspace/projects/jesus/`.
- **Articulação do modelo Prime**: um boneco só, articulado
  em hierarquia (quadril → tronco → cabeça; ombro →
  cotovelo → mão; quadril → joelho → pé), com roupa/cabelo
  acompanhando o corpo. Movimentos são **estados do mesmo
  boneco**, por `dt`, com mistura suave entre poses: parado
  respirando, andar perna a perna, correr, pular/pousar,
  agachar, ajoelhar/orar, levar à boca, trabalhar,
  ensinar e falar. Personagem novo troca túnica, manto,
  véu, cabelo/barba, altura e voz no mesmo boneco; não
  inventa outro esqueleto nem outra física. Só **1
  personagem controlado**; secundário fica parado no mundo
  e não anda grudado nele. **Sem sombra** embaixo do Jesus.
  Fidelidade é voltar ao esboço Prime detalhe por detalhe,
  sem redesenhar outro personagem por cima.
- **Botão — descrição da ação**: o que o personagem está
  fazendo aparece em pílula pequena azul-marinho/dourada,
  **bem no cantinho superior direito** da tela (ex.:
  "Parado, respirando", "Ajoelhado, orando"), longe dos
  botões de cima e sem bloquear toque. Não volta o balão
  amarelo de título na tela de jogar. A descrição muda
  junto com o estado real do boneco; não é texto fixo.
- **Botões em cima**: no topo centro, no lugar onde ficava
  o balão amarelo, ficam os botões de situação/teste do
  Fabricando — **Campo**, **Mesa**, **Bancada** e
  **Agachar** — em pílulas alinhadas, escolhida
  azul-marinho e as outras creme com borda dourada. Eles
  trocam a situação que o botão **Ação** enxerga; não são
  título, não viram caixa grande e não empurram a
  descrição da ação para o meio.
- **Joystick**: embaixo à esquerda, transparente
  **132×132**, knob **58**, zona morta **0,12** reescalada.
  Anda **em relação à câmera**: cima é frente, longe da
  câmera; baixo vem para a câmera; esquerda/direita nunca
  invertidas. O corpo vira para o lado que anda pelo
  caminho curto. Nunca preso: solta e zera em
  `pointerup`, `pointercancel`, `lostpointercapture`,
  blur, esconder a página, pause/Menu Cristão e sair.
  Segundo dedo não rouba o primeiro.
- **Botões do personagem**: embaixo à direita, na mesma
  caixa **132×132** do joystick e com a mesma margem.
  São **3 a 4 botões**, nunca 5 no HUD: **Ação** grande
  70px superior esquerdo, **Orar** pequeno 52px superior
  direito, **Correr** pequeno 52px inferior esquerdo e
  **Pular** grande 70px inferior direito. Círculos azuis
  sólidos com borda dourada, ícone desenhado + nome, sem
  emoji. **Ação é múltipla/contextual**: muda rótulo,
  ícone e efeito conforme a situação perto (mesa/pão →
  Comer/levar à boca; bancada/madeira → Trabalhar;
  multidão → Ensinar; pessoa → Falar; doente → Curar;
  item → Pegar; entrega → Entregar; sem situação, fica
  Ação e ensina de braços abertos). Correr é segurado;
  Orar ajoelha; Pular tem gravidade, buffer/coyote e
  pouso com amasso. Ação extra não vira botão fixo nem
  entra escondida no menu.
- **Pause**: em cima à esquerda, **pause apenas** ❚❚ em
  círculo branco puro, sem ⋮ e sem botão duplicado,
  abrindo o **Menu Cristão** original (só Continuar
  dourado). Abrir o pause solta joystick, correr, câmera
  e teclas; fechar volta para a mesma partida. Pause não
  pode bugar em nenhuma situação.
- **Câmera 360°**: terceira pessoa distante, corpo inteiro
  e profundidade. Arrastar **1 dedo** na cena gira a
  câmera **360° em volta do personagem**; arrastar para
  cima/baixo sobe e desce o olhar, com inércia suave ao
  soltar. A câmera é livre e **não gira sozinha atrás**
  dele. Joystick e botões têm dedo próprio e não brigam
  com a câmera.
- **Zoom**: **pinça de 2 dedos** aproxima e afasta a
  câmera entre **0,6** (longe) e **1,7** (perto), sem
  pular quando o segundo dedo entra ou sai. Posição,
  direção, câmera e zoom ficam no snapshot para sair e
  voltar no mesmo lugar.
- **Saída e volta deitado — sistema só mobile**: jogo 3D
  de virar a tela pede fullscreen + deitado **já no toque
  que abre o jogo**, porque depois do carregamento o
  Chrome pode recusar e abrir em pé. Se sair para outro
  app e voltar sem toque, o marcador/snapshot reabre o
  mesmo jogo; se abrir em pé, aparece **"Toque para
  voltar deitado"** e o primeiro toque na tela tenta
  deitar de novo. Ao sair de verdade, desfaz fullscreen e
  destrava a orientação. Esse sistema é **só do celular**:
  **PC não tem isso** — no PC não forçar deitado, não
  travar orientação e não fingir que o botão de voltar
  deitado é o caminho; teclado/mouse, quando existirem,
  são só apoio e não substituem joystick, botões, câmera
  no dedo e pinça do mobile. Código de deitar só entra em
  jogo de virar a tela; jogo em pé nunca recebe esse
  código, senão todos voltam virados.
- **Conferência do sistema 3D antes de publicar**: capa →
  intro → partida deitada → joystick nas quatro direções
  sem inverter/prender → Ação/Orar/Correr/Pular →
  botões de cima e descrição no cantinho → câmera 360° →
  pinça de zoom → pause/Menu Cristão → sair para outro
  app e voltar deitado no mesmo lugar → sair de verdade
  e reentrar. Bugou, congela em Manutenção: público não
  abre e só o criador testa.

## Modelo do site hoje atual (David, 28/12/2026)

Foto do site como ele está hoje — **publicado v1.15 oficial**
(ver "Estado atual"). É o modelo
que manda: tela/aba nova nasce copiando este desenho, não
inventando outro. Mudou o site, atualizar esta seção no mesmo
pacote.

- **O que é**: PWA estática no GitHub Pages
  (`odavidolliveira.github.io/rede-crista`), sem
  framework/build; `index.html` monolítico + arquivos `.js`
  sob demanda; Supabase (Auth/Postgres/Realtime/RPC/push);
  `manifest.webmanifest` + `sw.js` (cache interno, query de
  versão nos arquivos de jogo pra correção chegar na primeira
  abertura). Leve no A12: nada baixa sozinho, jogo só ao tocar
  em **Baixar jogo**.
- **Abas de hoje**: Início/Comunidade, Bíblia, Igreja, Círculo,
  Conversas (RedeChat), Louvor, Jogos, Cursos, Desafio,
  Filmes, Livros e Perfil — menu inferior deslizando, nome
  Rede Cristã em todas as abas, celular em pé primeiro.
- **Comunidade**: feed com postar, sem mensagem de sistema
  das Cartas (removida a pedido em 29/12/2026, segurada),
  impróprio moderado; **Bíblia**: busca,
  versículo do dia, diário/prova/certificado, ouvir capítulo,
  versículo selecionável pra copiar; certificado (365 e Enem)
  no modelo novo aprovado por enquanto em 29/12/2026
  (vertical HD full 2400×3000, papel creme, margem dupla
  azul-marinho/dourada, selo da Rede com cruz dourada e
  pomba, letras serifadas elegantes e assinatura com
  floreio), sem título acima,
  baixar sem emoji e
  sem botão compartilhar; camisa 2027 sem preço e sem texto
  explicativo na tela, por enquanto só "Arte em breve" para
  quem vê e botão + só para o criador adicionar a arte depois
  (imagem adicionada expande com X e setas estilo carta,
  guardada neste aparelho) — tudo segurado em 29/12/2026;
  **Igreja**: lista com km,
  cadastro de ministério/igreja com texto simples de convite,
  Feed/Anúncios/Ovelhas explicados em frase curta (textos
  melhorados em 29/12/2026, segurados), sem postar exemplo; **RedeChat**: foto/áudio, menu com
  rótulos (Cartas/Tema/Bloquear/Apagar), microfone igual zap,
  áudio pausa os demais sons; **Louvor**: playerzinho com
  canguru de pular anúncio (cronômetro, acende ao zerar).
- **Jogos hoje: 20 — 12 ativos listados + 1 em Manutenção listado + 7 fora da lista** (lista no
  canguru de pular anúncio (cronômetro, acende ao zerar), sem
  subtítulo e sem texto explicando a playlist em sequência
  (removidos em 29/12/2026, segurados); player só título e
  nome do cantor/autor suave (sem linha da playlist), botões
  Guardar/Em avaliação menores sem emoji alinhados ao player,
  controles alinhados ao centro e as duas pastas só com o
  título (sem quantidade), título menor no tamanho de botão
  padrão e cabeçalhos alinhados (29/12/2026, segurado);
  **Desafios**: descrição do carrossel padrão de uma linha só
  e cartão do Enem bíblico só com o básico da descrição
  (29/12/2026, segurado); **Perfil**: lista Diário, Álbum de
  conquistas, Meu círculo, Minhas publicações, Meus cursos e
  Meus louvores com ícone desenhado branco no quadrado
  colorido, sem emoji (29/12/2026, segurado).
- **Jogos hoje: 19 — 12 ativos + 7 em Manutenção** (lista no
  "Estado atual"), carrosséis **Jogando e aprendendo / Arcade /
  Manutenção**, capa de foto 288×475 com logotipo já visível,
  entrada sempre pela intro, Menu Cristão/pause apenas,
  narrador voz suave + vozes dos personagens, sair e voltar
  permanece no jogo, bug congela em Manutenção e só o criador
  `@odavidolliveira` entra pra testar. Modelo de cada sistema
  na seção "Modelo — sistemas da Rede Cristã" acima; Jesus na
  **Pasta Jesus**; personagem controlado em "Tela gamer".
- **Visual de hoje**: azul-marinho/dourado, sem emojis nas
  telas novas, só primeiro nome, botão sem quadrado nem
  seleção de texto, sem alert com OK, esboço fiel ao que sobe.
- **Ritmo de hoje**: segurar tudo local e subir junto numa
  versão oficial só quando o David mandar (v1.0 → v1.1 →
  v1.2 → v1.3 → v1.4 → v1.5 → v1.6 → **v1.7**; próxima = pacote
  segurado),
  conferindo a `main` antes (edição paralela) e teste de
  entrada verde antes de publicar.

## Índice — busca rápida (separado por aba, item e função)

Procurar com Ctrl+F pelo nome em negrito ou pela palavra depois
do travessão. Cada item abaixo é uma seção própria nesta matriz;
detalhe não se repete fora da seção dele.

### Site, abas e estado

- **Estado atual** — publicado, segurado, pacote, versão
- **Gavetas da Rede** — gaveta, contagem, blindagem, reciclado, alerta
- **Como usar esta matriz** — matriz manda, reaproveitar, segurar
- **Modelo do site hoje atual** — abas, site inteiro, foto de hoje
- **Regras gerais do David** — design, primeiro nome, botão sem quadrado
- **Layout de tela** — celular em pé, tamanho, tela
- **RedeChat** — aba Conversas, chat, áudio, foto, menu do chat
- **Playerzinho do louvor** — aba Louvor, canguru, pular anúncio
- **Cinema — Filmes e séries / The Chosen** — aba Cinema,
  play leva pra web, sai do app, watch.thechosen.tv
- **Versão oficial** — v1.0, v1.1, histórico, próxima versão

### Sistemas e funções

- **Modelo — Jogos Arcade** — carrossel Arcade, sala rápida
- **Modelo — Jogos Multiplayer** — multijogador, sala, convite
- **Modelo — Sistema de Capas** — capa, foto, logotipo, 288×475
- **Modelo — Sistema de Introdução** — intro solo, intro de sala
- **Modelo — Sistema de Sala** — mesa redonda, sentar automático
- **Modelo — Sistema de Jogo** — arquivo do jogo, baixar, offline
- **Modelo — Vozes** — narrador suave, voz dos personagens
- **Modelo — Botão Pause** — pause apenas, Menu Cristão
- **Modelo — Sistema de Jogos 3D (esboço Prime)** — pasta 3D,
  botão, descrição da ação, botões em cima, joystick, botões
  do personagem, pause, câmera 360°, zoom, sair e voltar
  deitado só mobile, PC não tem, criar/articular pelo Prime
- **Intro dos jogos** — Jogar, Continuar, Belém, Nazaré, Itens
- **Sala / lobby e mesa** — cadeiras, esferas, quantos jogadores
- **Pause / Menu Cristão** — Continuar dourado, Sair, não bugar
- **Partida e final** — vitória, Próxima, final curto
- **Voltar, progresso e fluidez** — sair e voltar sem pausa, snapshot,
  Funcionamento de jogo (modelo Casais da Arca), leve
- **Fluidez, estilo, capa, imagens e itens** — A12, arte, item, bio
- **Fluidez geral — script, etapas e protocolo** — liberação
  de dados, abertura, aba, carrossel, movimento, rodar sempre
- **Voz dos personagens** — voz de mulher, profeta, criança, credor
- **Botões — padrão armazenado pra todos** — botão, enquadramento, Ação
- **Segredo: sair e voltar deitado** — fullscreen, virar tela, landscape

### Jogos — um por um

- **Pedras da Fé** — pedra, Pomba, Deus, poder
- **Quem Sou Eu Bíblico** — sombra, 100 personagens, dica
- **Mapa Bíblico** — mapa arrastável, lugar aceso, pergunta
- **Cartas Bíblicas** — pacote, álbum, raridade, troca, egg
- **Siga o Profeta** — carro, moeda, nitro, mão de Deus
- **Modelo construído — jogo estilo Mario** — plataforma, lacuna, rampa
- **A Viúva e o Azeite** — viúva, filhos, vasilha, tela marrom
- **Fugindo do Egito** — Moisés, buraco, tijolinho, cobra
- **Ministério de Jesus** — Jesus, mapa por missão, Manutenção

### Personagem, controle e câmera

- **Pasta Jesus — matriz de jogos** — tudo do Jesus num lugar só
- **Personagens — batizado Estilo Jesus Aprovado** — boneco, roupa
- **Personagens — 2D e 3D separados** — modelo 2D guardado, modelo
  3D prime com base no código matriz, só movimentos, sem sombra
- **Jesus aprovado + física/movimentos** — andar, correr, pular, orar
- **Esboço leve aprovado e montado** — esboço que roda no A12
- **HUD fiel à foto** — topo, cronômetro, moedas, fala, joystick
- **Tela gamer — personagem controlado** — código-fonte, 360°, câmera
- **Modelo construído — joystick, física, pulo e articulação** —
  joystick preso, fluido, direção, articulação
- **Jogos novos bugados — tela cheia/central** — invisível, central
- **Caminho exato de entrada dos primários** — OvelhaDoku, Casais, entrada

### Arquivos, código e publicação

- **Onde fica o quê** — arquivo, `jogo-*.js`, caminho
- **Código matriz** — por que não funcionava, código-fonte
- **Checklist obrigatório antes de publicar jogo** — conferir antes
- **Checklist obrigatório de publicação de jogo** — teste de entrada,
  cache, segurar, subir junto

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
- **Botão sem quadrado nem seleção de texto (David, 28/12/2026)**: tocar
  em qualquer botão da rede (abas, chat, jogos, menu — tudo) não pode
  fazer o efeito de quadrado do navegador nem selecionar o texto do
  botão como se fosse copiar. Regra global no topo do CSS do
  `index.html` (jogos abrem na mesma página, então vale pra eles
  também): `button, a, [role="button"], [onclick], summary, label` e
  inputs de botão com `-webkit-tap-highlight-color:transparent`,
  `user-select:none` e `-webkit-touch-callout:none`; `:focus` sem
  `:focus-visible` sem `outline` (foco pelo teclado continua visível).
  Botão novo não precisa repetir isso na classe dele. Texto comum,
  versículo da Bíblia (`.verso`, copiar é de propósito) e campo de
  escrever continuam selecionáveis/editáveis.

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
  solto entre arte e Jogar nem ao lado da tarjeta. **OvelhaDoku**
  (David, 29/12/2026): o botão fica **dentro da arte, bem baixinho
  no limite da faixa do slogan** (abaixo de "Encontre as ovelhas
  perdidas.", encostando no limite de baixo da arte), sem pendurar
  para fora da borda. Tocar abre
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

## Pedras da Fé — De glória em glória (nome e desenho do David, 28/12/2026)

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

## Quem Sou Eu Bíblico e Mapa Bíblico (David, 28/12/2026)

- Categorias do carrossel: **Jogando e aprendendo**, **Arcade** e
  **Manutenção**. Quem Sou Eu Bíblico (9º) e Mapa Bíblico (10º)
  nascem em **Jogando e aprendendo**.

### Quem Sou Eu Bíblico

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

### Mapa Bíblico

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

## Voz dos personagens — narrador + narradores secundários (David, 28/12/2026)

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
  **Voz criança** (filhos/meninos) colocada de verdade nas falas
  deles, cada menino com a sua: mais velho `rate 1.02, pitch 1.3`,
  mais novo mais agudo `rate 1.08, pitch 1.58` (David reclamou
  que a voz dos meninos não estava colocada: fala de menino sai
  no perfil dele, nunca no do narrador/mãe, e diálogo com menino
  é passo próprio dele, não texto do narrador); homem
  comum `rate 0.95, pitch 0.9` masculina.
  Personagem novo entra num perfil desses (ou variação perto),
  nunca no perfil do narrador.
- Narrativa de jogo de história **inclui falas dos personagens**
  (não só o narrador contando): pelo menos o protagonista e um
  secundário falando, além do narrador — 3 vozes no mínimo
  quando a história tem quem fale.
- Egg **não** tem narração (David, 28/12/2026): só aviso visual
  curto + som.
- **Aba Bíblia — botão de ler** (David, 29/12/2026): o narrador
  da Bíblia é a mesma **voz suave padrão** dos jogos
  (`vozNarradorSuave`, `rate 0.9`, `pitch 0.94`, preferência
  Francisca/Luciana/Maria/Fernanda e vozes naturais pt-BR do
  aparelho, lista de vozes aquecida no `voiceschanged`).
  No capítulo aberto ficam **só 2 botões alinhados e
  centralizados** (David, 29/12/2026): **Recolher texto**, que
  recolhe/sobe o texto aberto e vira **Mostrar texto**, e
  **Ativar narrador**, que lê o capítulo inteiro em frases
  curtas e vira **Desativar narrador** para parar. Sem botão
  **Parar de ler** duplicado. Tocar num versículo abre
  **Ouvir** no menu da seleção e lê só aquele
  versículo/trecho, com a referência antes. O versículo que
  está sendo lido fica aceso (`.verso.lendo`). Trocar de
  capítulo para a leitura anterior. A Biblioteca (Livros) usa
  a mesma voz suave. A navegação do capítulo (**Anterior /
  Livros / Próximo**) é **só texto**, sem caixa de botão
  (`.navcap-texto`, David, 29/12/2026). A Bíblia 365 não tem
  etiqueta **NOVO** nem textos de explicação (66 livros e
  calendário), só o título e os botões (David, 29/12/2026).

## Modelo construído — joystick, física, pulo e articulação (David, 28/12/2026)

Arquivado bonitinho pra qualquer um que leia o código entender o
funcionamento e desenvolver jogo novo com base no modelo que já
está construído, sem reinventar nem repetir os bugs que o David
viu (andando pro lado errado, joystick preso, mãe de Moisés
voando igual foguete, pulo que não pulava o buraco). Referências
vivas: **Fugindo do Egito** (`jogo-egito.js`, plataforma de fase
andando pra frente) e **A Viúva e o Azeite** (`jogo-viuva.js`,
andar pela casa). Jogo novo de joystick nasce copiando daqui.

**Onde o joystick existe**

- Só em jogo **deitado/de virar tela** (Jesus, Egito, Viúva e os
  demais de joystick em Manutenção; o Carro usa botões, sem
  joystick). Jogo em pé nunca
  ganha joystick nem trava orientação (ver "Segredo: sair e
  voltar deitado" abaixo).
- Padrão visual/tamanho (David, 28/12/2026, corrigido por ele:
  "os botões precisa ser do tamanho do joystick"): **joystick
  manda no tamanho** — 132×132, knob 58px, e o **lado dos botões
  encolhe até igualar** (caixa 132×132, círculos proporcionais:
  pequenos 50–52px, grandes azuis 70–73px), alinhados na
  mesma margem inferior. Nunca o contrário (joystick crescer até
  os botões). **São 3 a 4 botões** (David, 28/12/2026) ocupando
  esse mesmo espaço 132×132 do joystick: Jesus segue a foto
  padrão (2 grandes em diagonal + 2 pequenos em diagonal);
  Egito/Viúva = principal grande azul + 3 pequenos;
  3 = principal grande azul + 2 pequenos, mesma caixa, sem
  espalhar nem crescer. Nunca 5 no HUD: ação extra vai pro
  Menu Cristão ou vira rótulo contextual do principal. Joystick analógico transparente no canto
  inferior esquerdo;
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
- **Joystick fluido, nunca preso (David, 28/12/2026, reforço)**:
  centro/raio lidos **uma vez no toque** e guardados — nunca
  `getBoundingClientRect` a cada `pointermove` (isso travava no
  A12). Segundo dedo no joystick **não rouba** o primeiro
  (`if(ativo) return`). Solta também no `visibilitychange`
  escondido. Zona morta **0,12 reescalada**: abaixo dela zero,
  acima cresce suave de 0 a 1 (sem pulo ao sair do centro).
  Knob com `pointer-events:none` + `will-change:transform`.
  Vale nos 6: Jesus, Egito, Viúva, Arca, Davi e Golias — Arca/
  Davi/Golias não tinham soltar na janela/blur e prendiam.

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

## Jogos novos bugados — tela cheia/central (David, 28/12/2026)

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

## Caminho exato de entrada dos primários (David, 28/12/2026)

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
   Menu Cristão → sair → reentrar → voltar nos jogos ativos).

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
- **Botão Levantar na sala** (David, 29/12/2026), em todos os
  jogos de mesa (Stop, Infiltrado, Desenho, Uno e Salve a
  Ovelha): botão visível no lobby, abaixo da contagem de
  sentados e antes de Convidar/Trancar. Sentado, diz
  **Levantar da mesa** e levanta na hora (mesmo caminho de
  tocar no próprio assento, `levantouManual`, sem sentar
  sozinho de novo); em pé, diz **Sentar na mesa** e senta no
  primeiro lugar livre, desabilitado se a sala estiver lotada
  ou ainda conectando. **Foto na mesa**: o meu assento mostra
  a foto de perfil de verdade (redonda, preenchendo o círculo
  do assento), igual nos cinco jogos; sem foto, fica a inicial
  dourada. A foto dos outros não vai na presença (data URI
  pesado pra rede do celular), então os outros assentos seguem
  com a inicial dourada e o nome embaixo, só primeiro nome.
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
- Aba Jogos limpa: carrosséis **Jogando e aprendendo** (Casais da
  Arca, OvelhaDoku, Pedras da Fé, Quem Sou Eu Bíblico, Mapa
  Bíblico, Cartas Bíblicas e Siga o Profeta), **Arcade** (jogos
  de sala: Infiltrado, Desenho, Stop, Uno, Salve a Ovelha) e
  **Manutenção** (1 jogo congelado pro público — só Fabricando — lista no
  "Estado atual" no topo: capa/intro ficam, Jogar vira
  "Em manutenção", Baixar visível desabilitado; criador entra).
  Os 7 fora da lista (v1.14) não aparecem em nenhum carrossel nem
  no Salão de Jogos; seguem congelados, criador entra pra testar.
  Salão de Jogos recolhido por padrão, capa lateral só
  centraliza (nunca abre), sem linha/letrinhas/pontos no topo.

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
  **Exceção dos jogos de ação/deitados** (Jesus, Egito, Viúva,
  Carro): **pause apenas** ❚❚ em círculo branco/borda dourada,
  sem ⋮ nem botão duplicado (ver "Botões — padrão armazenado").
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
  descrevendo, resto vota entre eles. Na vez da pessoa, o campo de
  escrever a pista já abre. **Mensagens fora da tela** (29/12/2026): as
  pistas não aparecem na partida nem no final, só pelo **diário de
  dicas** (livrinho por rodada); **tela final sem mensagens e sem
  ícones de diário/chat**. **Botão de poder desenhado, sem emoji**:
  tocar no Sacrifício antes da votação prepara (2 toques) e ele entra
  sozinho na votação; na votação, 2 toques confirmam. **Botão Desistir** no Menu Cristão
  (partida/lobby) e na intro com Continuar pendente: abandona
  partida/sala de vez, limpa snapshot e marcador da sala e volta pra
  intro limpa — sair e voltar não carrega outra sala guardada.
- Stop: placar só **líder e vice**; tema em balão bem exposto, textos
  secundários pequenos, botões só com texto.
- Desenho: lousa sempre visível e proporcional (maior pra quem desenha,
  menor pra quem assiste), ferramentas compactas embaixo, cores em
  fileira sem órfãs, foto de perfil verdadeira da conta local. **Tela final sem emoji**
  (29/12/2026): troféu, repetir, estrela, curtir, denunciar, bot e
  confirmar são **ícones desenhados**; placar e avaliação usam foto
  verdadeira ou inicial do nome no avatar, nunca o emoji do jogador.
  **Topo modelo Infiltrado** (29/12/2026): cronômetro em círculo à
  esquerda, Menu Cristão no canto direito, card colado no topo.
  **Só a lousa, sem excesso branco em volta** (quadro transparente
  na proporção 4/3 da lousa); o espaço que sobra vai pro chat.
  **Dica liberada aparece sozinha** (máscara e versículo atualizam
  no lugar e o chat rola pro fim ao montar), sem clicar no chat.
  **Quem desenha vê quem acertou** (29/12/2026): cada acerto vira
  etiqueta acima da lousa com fotinha + **primeiro nome** e check
  desenhado (sem emoji); a faixa atualiza **na hora, mesmo com o
  dedo na lousa**, sem redesenhar a tela nem derrubar o traço.
- OvelhaDoku (referência): faixa de **regras visuais sempre visível**
  (1 ovelha por cor / por linha e coluna / não se tocam, mini-grades),
  **X branco grande** preenchendo o quadrado, ovelha grande e visível no
  quadrado, **poderes em botões redondos grandes embaixo** com contador
  no canto. Toque 1x marca X, 2x tenta a ovelha.

## Voltar, progresso e fluidez

- **Sair do app e voltar permanece no jogo, sem entrar na mão**
  (David, 28/12/2026): marcador local do jogo aberto (JSON
  `rc_jogo_aberto`, nunca texto puro por cima dele); solo com
  snapshot de partida reabre **direto na partida onde estava**
  (posição/câmera restauradas), sem tocar Jogar/Continuar. Sem
  snapshot (estava na intro/lobby) volta pra intro daquele jogo;
  jogo de sala volta com Continuar/Entrar na sala; Manutenção pro
  público continua congelada na intro (criador entra direto).
  Nunca cai na aba Jogos. Sair de verdade limpa o marcador.
- Pontos/fase/nível e jogo em andamento salvam até offline e sincronizam
  quando a internet volta; partida de sala online não continua offline.

### Funcionamento de jogo — sair, navegar nos apps e voltar (modelo Casais da Arca)

Conferido no aparelho em 29/12/2026: no Casais da Arca, sair da Rede,
navegar entre os aplicativos do celular e voltar cai **exatamente no
jogo, sem pausa e sem entrar na mão**. Esse é o padrão de funcionamento
para todo jogo solo. O efeito vem de três peças juntas — não remover
nenhuma ao mexer num jogo:

1. **Não pausar ao esconder.** `visibilitychange` (hidden) e `pagehide`
   **só salvam**; nunca abrem Menu Cristão/pause, nunca fecham a tela e
   nunca reiniciam a partida. Se o Android mantém a página viva, a volta
   é a mesma tela no mesmo estado, sem tocar em nada. (O relógio do
   Casais é `setInterval` de 1s: escondido, o navegador segura o timer,
   então o tempo não corre enquanto está em outro app.)
2. **Snapshot contínuo da partida** em `rc_jogo_em_andamento`
   (`{jogo, fase, estado, salvoEm}`, dono carimbado pelo index): o jogo
   salva a cada ~2s jogando (throttle) e de novo ao esconder/fechar a
   página. Só salva jogando ou pausado no meio da partida — intro e
   painel de fase completa nunca sobrescrevem. O estado guarda a partida
   inteira para reconstruir igual (no Casais: ordem das cartas, achadas,
   carta virada esperando o par, achados, tentativas e segundos).
   Snapshot é validado ao restaurar; quebrado/velho/outra conta é
   descartado sem congelar e sem apagar o progresso.
3. **Marcador do jogo aberto** `rc_jogo_aberto` (JSON `{id, em, donoId,
   sala}`), renovado ao esconder a página se a tela do jogo está aberta.
   Se o Android matar/recarregar a página em outro app, a reabertura lê
   marcador + snapshot e volta direto pra partida restaurada, sem cair
   na aba Jogos e sem tocar Jogar/Continuar. Sem snapshot (estava na
   intro/lobby) volta pra intro daquele jogo; jogo de sala volta com
   Continuar/Entrar na sala; Manutenção pro público segue congelada na
   intro (criador entra). Se a pessoa já foi pra outra aba, não arranca
   ela de lá. Sair de verdade pelo botão do jogo limpa marcador e
   snapshot (saiu porque quis).

Ressalva conferida no código (29/12/2026): quando a página é
recarregada, o Casais restaura a partida igual, mas ainda abre o Menu
Cristão pausado (`abrirPause(true)` em `jogo-memoria.js`). O padrão
aprovado é voltar **sem pausa** também nesse caminho; ao mexer nisso,
restaurar já jogando, com o relógio retomando do segundo guardado.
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
- **Capa**: quadro exato **288×475** (arquivo 576×950),
  preenche o card inteiro sem faixa preta e sem sobra
  desfocada, com **só o título/nome do jogo casado na arte**
  na zona do molde e o **selo atual sempre no mesmo local**
  (canto superior direito), sem slogan pintado. Padrão,
  tamanho, objetivo, referência e molde transparente em
  **Modelo — Sistema de Capas**. Capa nova já nasce assim,
  leve, e entra em `capas-jogos.js` no mesmo pacote.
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
  vira etiqueta por cima da arte. **Correção 29/12/2026**: completar
  com a própria arte ampliada e desfocada ficou feio e desenquadrado
  (sobra em cima e embaixo em Mapa/Pedras/Quem Sou Eu); isso está
  proibido. Arte de outra proporção é refeita a partir da referência
  salva, estendendo a cena até preencher o quadro nítido, com só o
  título/nome casado na arte e sem recorte apertado com zoom. Capa
  nova já nasce 288×475 (arquivo 576×950), pelo molde salvo.
- **Selo Rede Cristã em toda capa** (David, 29/12/2026): é o selo
  atual das capas v10, sem mudar desenho e sempre no mesmo local,
  canto superior direito do molde transparente
  (`workspace/projects/capas-molde/molde-capa-transparente.png`),
  por cima da cena que preenche o quadro inteiro; sem faixa no
  topo, sem círculo e sem duplicar selo que já venha na arte.
  Título do jogo fica na zona x 36–448, y 30–300 do molde, sem
  invadir o canto do selo e sem slogan pintado. Capa nova já
  nasce assim.
- Intro do app: só a arte nova (emblema cruz dourada e pomba), sem
  elemento antigo por cima, sem "CARREGANDO" fantasma, proporcional no
  PC. Ícone novo em todos os lugares; se o Android segurar o antigo,
  reinstalar troca.

### Fluidez geral — script, etapas e protocolo (David, 29/12/2026)

Fluxo organizado para maximizar tempo e análise: um script
só confere a fluidez geral inteira, sempre do mesmo jeito,
antes de publicar e quando algo travar. Ele mora **fora do
site** (gaveta 09), não pesa o app e não executa o app —
só lê, mede e compila sintaxe.

- **Script**: `~/workspace/projects/rede-crista-testes/fluidez-geral.js`
  - Rodar: `node ~/workspace/projects/rede-crista-testes/fluidez-geral.js`
  - Guardar relatório: acrescentar
    `--md ~/workspace/projects/rede-crista-testes/relatorio-fluidez-AAAA-MM-DD.md`
  - `--json` para comparar número com a rodada anterior.
  - Sai com erro só em sintaxe quebrada, jogo/motor 3D na
    abertura ou conteúdo sob demanda no cache essencial.
    O resto é aviso com número: decide-se com calma, sem
    remover design de aba nenhuma.
- **Etapas, sempre nesta ordem**:
  1. **Dados** — inventário por gaveta, duplicado exato e
     arquivo sem referência. Sem referência não apaga: vai
     para o reciclado com manifesto, e jogo nunca recicla.
  2. **Abertura** — peso local ao abrir (index + scripts da
     página) e o **liberável**: script que só serve uma aba
     carrega ao abrir a aba, igual a jogo sob demanda.
     Capas ficam na abertura (exceção de propósito).
  3. **Abas** — cada aba do menu: o que ela monta ao abrir
     em `abrir(id)` e qual arquivo dela já vem na abertura.
     Aba monta uma vez e mostra; voltar não remonta tudo.
  4. **Carrosséis** — fileira que rola de lado tem
     `scroll-snap` e rolagem suave de toque; grade de Jogos
     gira com `transform`, sem redesenhar card parado.
  5. **Movimento e ação** — animação infinita, `transition`
     nomeando a propriedade (nunca `all`), sem blur animado,
     timer/rAF só com a tela viva, listener de rolagem
     passivo e `prefers-reduced-motion` respeitado.
  6. **Sob demanda** — jogo, voz, livro, comunicado e fundo
     fora da abertura e do cache essencial do SW; só baixa
     ao tocar/entrar. Cache essencial enxuto e contado.
  7. **Sintaxe** — compila todo `.js` e os scripts inline
     do index, sem rodar. Depois vêm o teste de entrada
     (capa → intro → partida → sair → reentrar) e o A12.
- **Quando rodar**: antes de toda publicação; ao criar aba,
  jogo, capa ou carrossel novo; ao relato de travamento; e
  na liberação de dados de cada pacote, comparando com o
  relatório anterior (abertura e liberável não sobem sem
  motivo registrado aqui).
- **Ordem de conserto** (só por baixo dos panos): primeiro
  tirar peso da abertura (sob demanda), depois redesenho
  repetido (só a casa que mudou), depois animação/timer
  escondido, por último comprimir imagem sem mexer no
  desenho. Visual e mecânica só mudam com pedido dele.
- **Registro**: número novo entra no Estado atual e nesta
  seção no mesmo pacote; relatório datado fica na gaveta 09
  fora do repo. Segurar continua segurar: rodar o script
  não publica nada.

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

Um checklist só, pra não ter duas listas brigando: o
**"Checklist obrigatório de publicação de jogo"** numerado, na
seção "Código matriz" abaixo. Nenhum jogo sobe sem passar nele
inteiro — sem passar, segura local e junta.

## Onde fica o quê

- `index.html` — núcleo, abas, carrosséis, `ARQUIVOS_JOGOS`
  (registro sob demanda), `JOGOS_EM_ATUALIZACAO` (Manutenção) +
  `jogoBloqueadoManutencao(id)` (criador entra), baixar offline,
  marcador de jogo aberto.
- `jogo-*.js` — um arquivo por jogo (IIFE, `iniciarJogoX` +
  `JOGO_X_DADOS`), sob demanda ao tocar:
  - Jogando e aprendendo: `jogo-memoria.js` (Casais da Arca),
    `jogo-ovelhadoku.js`, `jogo-pedras.js`, `jogo-quemsoueu.js`,
    `jogo-mapa.js`, `jogo-cartas.js`, `jogo-carro.js`
    (Siga o Profeta).
  - Arcade: `jogo-infiltrado.js`, `jogo-desenho.js`,
    `jogo-stop.js`, `jogo-uno.js`, `jogo-salve.js`.
  - Manutenção: `jogo-jesus.js` (Ministério de Jesus),
    `jogo-davi.js` (Deus escolhe Davi / Davi fugindo de Saul),
    `jogo-golias.js` (Davi contra o Gigante), `jogo-arca.js`
    (De dois em dois — não confundir com Casais da Arca),
    `jogo-egito.js` (Fugindo do Egito), `jogo-viuva.js`
    (A Viúva e o Azeite).
- `capas-jogos.js` — capas 288×475 com logotipo, na abertura pra
  foto já estar na grade (exceção leve; jogo não entra junto).
- `biblia-365.js` — aba Bíblia no tema do esboço nas 3 cores
  (menininho azul, princesinha rosa, dark), diário, prova,
  certificado e camisa.
- `sw.js` / `manifest.webmanifest` — PWA, cache e ícone.
- `~/workspace/projects/rede-crista-testes/entrada-7-arcade.js` — teste repetível de entrada dos
  jogos ativos (instruções no topo do arquivo).
- `PADRAO-REDE-CRISTA.md` — esta matriz.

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
   **Menu Cristão**; final com Sair/Voltar no padrão. **Jogo de
   sala: o botão de sair da tela final volta para a sala**
   (lobby da mesma sala, "Voltar para a sala"), nunca para a
   aba Jogos (David, 29/12/2026); sair de verdade continua no
   Menu Cristão. Sozinho com bots, Sair fecha o jogo.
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
   cadeira e sem pular a intro), **botão Levantar da mesa** no
   lobby (em pé vira Sentar na mesa, sem sentar sozinho depois
   de levantar na mão), **foto de perfil no meu assento** igual
   em todos os jogos de mesa (outros com inicial dourada),
   esferas de quantos jogadores alinhadas, só primeiro nome,
   caixa de texto no limite de baixo.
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
   sem entrar na mão (solo com snapshot reabre direto na partida;
   intro só sem snapshot ou jogo de sala); marcador é JSON e
   nenhum jogo grava texto puro por cima dele; snapshot
   antigo/quebrado é validado e descartado sem congelar; sair de
   verdade limpa.
9. **Cache**: jogo baixado antigo nunca manda pra sempre — só o
   cache da versão atual vale, baixado só offline sem cópia atual
   e a rede atualiza a cópia baixada; scripts locais com `?v=`
   da versão pra não misturar arquivo antigo com index novo.
   Arquivo de jogo sob demanda também vai com `?v=` =
   `VERSAO_ARQUIVOS_JOGOS` (número do cache do SW, subir junto
   a cada pacote) e o SW casa a URL exata, sem `ignoreSearch`:
   sem isso a primeira abertura depois de atualizar servia o
   jogo velho do cache (HUD antigo do Jesus, David 28/12/2026).
10. **Simulação antes de subir**: entrada simulada de cada jogo
    tocado (intro → Belém/Nazaré → lobby sentado → iniciar →
    partida; solo: intro → partida → pause), incluindo canal já
    assinado, snapshot pendente e sala antiga. `node --check` em
    tudo que foi tocado. Sem simulação, não publica. Teste
    repetível dos jogos ativos (12 hoje) (capa → intro → partida → sair →
    reentrar): `~/workspace/projects/rede-crista-testes/entrada-7-arcade.js` (instruções no topo
    do arquivo). Sair tem que **remover a tela do jogo** e a
    biblioteca voltar com a capa — Desenho/Uno/Salve não
    removiam e a pessoa ficava presa no lobby morto
    (28/12/2026); Infiltrado e os solos já removiam.
11. **Segurar e juntar**: publicar só quando o David mandar, numa
    atualização só, conferindo a `main` antes (outro Muse pode
    ter publicado) e verificando versão/SW depois do merge.
    Versão oficial: a sequência pública nasceu na **v1.0**
    (141 atualizações de construção até chegar nela) e segue
    v1.1, v1.2… — conferir a atual no "Estado atual" no topo;
    número do SW é interno e nunca vira nome de versão. Jogo
    com bug é **congelado em Manutenção** até corrigir pela
    matriz.
12. **Espera de rede**: toda espera tem teto e erro claro com
    voltar — nunca toque morto, tela branca nem "carregando"
    pra sempre. Snapshot antigo/quebrado é validado e
    descartado sem congelar.
13. **Estilo Mario/carro**: jogo lateral novo segue o modelo
    construído do Siga o Profeta (formação da fase, `chaoEm`
    único, rampa colada em toda lacuna 150–225px, moedas na
    altura do personagem pegando a maioria, sem comando fica
    parado, seta só inclina no ar até 90°, nitro/vida fluida,
    mão de Deus sem texto, vida em 5 espaços, só o total de moedas, narrador suave) — simulação com robô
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

**Histórico das versões oficiais** (atualizar a cada publicação):

- **v1.0 — 28/12/2026**: primeira oficial, depois de 141
  atualizações de construção. 14 ativos, 5 em Manutenção.
- **v1.1 — 28/12/2026**: Ministério de Jesus leve por missão +
  acesso interno do criador em Manutenção.
- **v1.2 — 28/12/2026**: Jesus aprovado (roupa, física,
  movimentos), Viúva/Egito/Carro melhorados.
- **v1.3 — 28/12/2026**: tela gamer no Ministério de Jesus
  (HUD fiel à foto: pause + descrição, logo, cronômetro,
  moedas, Louvor, fala da Maria, joystick e 4 botões no mesmo
  espaço 132×132), Egito/Viúva em Manutenção, Moisés e vozes
  dos meninos corrigidos, joystick fluido nunca preso, matriz
  top com Modelo — sistemas e Tela gamer — personagem
  controlado.
- **v1.4 — 28/12/2026**: Jesus sem HUD antigo do cache, logo
  inteiro, sem lápis, fala menor, Louvor sem play, cronômetro
  mais pequeno, design mais bonito, câmera distante com
  profundidade e só 1 Jesus jogando (na foto são três, um de
  cada lado; secundário parado no mundo, não controlado).
- **v1.5 — 28/12/2026**: Pasta Jesus na matriz, campo verde
  limpo do Jesus (sem missões/árvore, menu original sem
  Comer/Trabalhar), Jesus digitalizado em 360° no mapa livre
  (arrastar o dedo gira a câmera, joystick em relação à
  câmera) e botão sem quadrado nem seleção de texto em toda
  a rede.
- **v1.6 — 28/12/2026**: Jesus refeito pelo esboço salvo na
  Pasta Jesus (proporção adulta, túnica longa, manto vermelho
  largo), botões Ação/Orar/Correr/Pular com **Ação múltipla**
  (a ação necessária na situação), sem Louvor/áudio no Jesus,
  câmera mais afastada com profundidade e zoom de dois dedos,
  esboço 360 e modelo controle/botões/câmera/personagem 3D na
  Pasta Jesus, **pente fino na rede inteira + visitas**
  (visitante vê intro, chat/comentários trazem os mais novos,
  push desliga de verdade, intro não pré-baixa jogo, lixo
  órfão fora do código), matriz separada por aba/item/função
  pra busca rápida, com o Modelo do site hoje atual, e **sair
  e voltar pro app permanece no jogo, sem entrar na mão**
  (solo com snapshot reabre direto na partida).
- **v1.7 — 28/12/2026**: **Jesus fiel à imagem, detalhe por
  detalhe** — personagem é a própria imagem da folha 360 da
  Pasta Jesus (4 vistas recortadas, fundo transparente,
  embutidas no `jogo-jesus.js` sob demanda), sem redesenho em
  formas; cara/rosto, barba, cabelo, roupa, pé e sandálias da
  imagem. **Cinema — Filmes e séries / The Chosen** na matriz:
  play de player de fora sai do app pra web oficial em nova
  aba, YouTube segue dentro. SW interno `rede-crista-v141`.
- **v1.8 — 28/12/2026**: **Personagens — 2D e 3D separados** na
  matriz: seção nova **Personagens**, separada da Pasta Jesus —
  **2D guardado** (canvas 2D DPR 1, imagem 360 da Pasta Jesus) e
  **3D prime com base no código matriz** (Pasta Jesus e Tela
  gamer), só movimentos do personagem (andar, correr, pular,
  ajoelhar para orar, levar o item até a boca, trabalhar,
  ensinar), **sem sombra** embaixo do Jesus. Só a matriz nesta
  rodada: nenhum código mudou, o patch de física do Prime não
  foi aplicado no jogo. SW interno `rede-crista-v141` (sem
  mudança).
- **v1.9 — 29/12/2026**: **Ministério de Jesus — Fabricando**:
  entrada duplicada só do criador em Manutenção, sem capa de
  foto (só cor, escrito Fabricando e o nome do jogo), Mapa 1
  (50 oliveiras, 1 montanha, caminho de terra, céu azul, sol e
  nuvens) com o Jesus aprimorado dos ajustes novos e botão
  Ação múltipla (Comer/Trabalhar/Ensinar). Prime guardado
  intacto. SW interno `rede-crista-v142`.
- **v1.10 — 29/12/2026**: **Combo top — Jesus atual com o ajuste Prime
  no Fabricando**: pulo vy 3,6 / gravidade 7,5, squash 0,88 por 160 ms,
  controle no ar 60%, buffer 120 ms, mistura ~280 ms, respiro que não
  zera andando, roupa em 4 peças com atraso, sem sombra embaixo do
  Jesus, faixa vermelha com barra dourada (azul só como opção
  guardada), Mapa 1, joystick 132×132 em cima na frente, tela limpa,
  só 1 Jesus, só criador em Manutenção. Postado agora com o Jesus
  Test v8, sem esperar a v9 (David, 29/12/2026); a v9 vira outra
  atualização depois. Falhas conhecidas registradas no "Estado atual"
  acima (careca, cabelo em placas, olhos, barba, nariz, faixa).
  Prime guardado intacto. SW interno `rede-crista-v143`.
- **v1.12 — 29/12/2026 (preparada, NÃO publicada)**: **Aprimoramento de movimento + código único limpo**: só os movimentos
  do Personagem Jesus Test, com base no Prime congelado — andar perna a
  perna com pé na ponta, correr, pular com agachar (segurar Pular, soltar
  pula), ajoelhar para orar, agachar, levantar a mão ao ensinar, levar à
  boca, trabalhar e ensinar; transição ~280 ms, aceleração e freio leves,
  respiro visível 1,2% que não zera andando, roupa e cabelo de trás com
  mola macia (k 18, c 5), peso e inércia estilo Assassin's Creed / filme,
  sem sombra, só 1 Jesus. Aparência v9 intacta, Prime intacto. SW interno
  `rede-crista-v145`. Falhas conhecidas registradas no "Estado atual" acima
  (mechas da frente/laterais do cabelo estáticas; movimento só confirmado
  no teste do celular do David).
- **v1.13 — 29/12/2026 (publicada, oficial)**: **Jesus limpo + só Jesus Fabricando em Manutenção**: o `jogo-fabricando.js` passa a ser o código único limpo (v1.12: 1 só `criarJesus`, 1 só Jesus na cena, sem imagem por cima, sem seguidores, sem sombra, `suave()` única, `rndChao`/`rndMundo`, campo morto removido); o modelo antigo/duplicado (v1.9, simples) já tinha saído na v1.11 e não volta. Em Manutenção fica só o Fabricando: saíram da lista `escolhe, golias, davi, jesus, arca, egito, viuva` — reativados, arquivos guardados, nada apagado (o Jesus original, `jogo-jesus.js`, não foi apagado). **Atenção do David antes de subir**: tirar o `jesus` original da Manutenção reativa o jogo antigo pro público — ele estava congelado por bug. **Forma A, por ordem do David (29/12/2026, "Pública")**: os 7 voltaram ativos pro público, incluindo o `jesus` original bugado, sem correção. SW interno `rede-crista-v146`. Falhas conhecidas herdadas: v9 NÃO foi aprovada (55%); mechas da frente/laterais estáticas; nada conferido em captura do jogo rodando. Prime guardado intacto.
- **v1.14 — 29/12/2026 (publicada, oficial)**: **Os 7 fora da plataforma — só Jesus Fabricando na lista**: os 7 (`escolhe, golias, davi, jesus, arca, egito, viuva`) voltam a ficar congelados em `JOGOS_EM_ATUALIZACAO` (a v1.13 tinha reativado eles, forma A) e somem da plataforma com `JOGOS_FORA_DA_LISTA` (forma B): grade, carrosséis (Manutenção, Arcade, Jogando e aprendendo), card do Jesus original e Salão de Jogos (a `arca` tinha sala padrão no Salão). Arquivos `.js` guardados, nada apagado, nada apagado da matriz, Jesus original não apagado, criador continua entrando pra testar. Na plataforma ficam só Jesus Fabricando em Manutenção e os 12 ativos listados. SW interno `rede-crista-v147`. Falhas conhecidas herdadas: v9 NÃO foi aprovada (55%); mechas da frente/laterais estáticas; nada conferido em captura do jogo rodando. Prime guardado intacto.
- **v1.15 — 29/12/2026 (publicada, oficial)**: **Modelo 3D direto do artefato — Personagem Jesus Test v9, sem adaptar**: o `jogo-fabricando.js` passa a ser a cópia direta do artefato (script, HTML e CSS byte a byte); motor Three.js r186 do artefato (`three-r186.min.js`, arquivo novo), com efeito filme (ACESFilmicToneMapping, exposição 1.06, SRGBColorSpace, sol quente, luz de céu e de contorno, nevoeiro, céu em degradê, vinheta), sem sombra no chão; física 3D do artefato (andar 2.6 / correr 5.4, gravidade 8.8, pulo vy 3.45, buffer 0.15 s, coyote 0.12 s, mistura taxa 4.6); cenário campo verde limpo do artefato (o Mapa 1 adaptado sai). Na plataforma continuam só Jesus Fabricando em Manutenção e os 12 ativos listados; os 7 fora da lista continuam fora. SW interno `rede-crista-v148`. Falhas conhecidas herdadas: v9 NÃO foi aprovada (55%); vermelho do manto é textura em degradê, não 0xa31621; nada conferido em captura do jogo rodando. Prime guardado intacto.
- **v1.16 — 29/12/2026 (publicada, oficial)**: pacote das abas junto (Comunidade, Igreja, Bíblia, Louvor, Cursos, Desafios, Perfil).
- **v1.17 — 29/12/2026 (publicada, oficial)**: capas grandes, slogan em cima sem título (2048 aprovada), gavetas/reciclado, card vazio do Arcade fora, certificado HD novo, Louvor 5 botões alinhados. SW interno `rede-crista-v159`.
- **v1.18 — 29/12/2026 (publicada, oficial)**: capas v10 aprovadas postadas todas, só título casado na capa do ar sem slogan pintado, selo integrado e capa do Jesus no Fabricando. SW interno `rede-crista-v160`.
- **v1.19 — 29/12/2026 (publicada, oficial)**: pacote dos testes nos jogos junto (molde de capa, intro Siga o Profeta, 2048 fluido, Casais espiada, Funcionamento de jogo, Itens baixinho, voz suave Quem Sou Eu/Mapa/Siga, artes pacotes Cartas, Infiltrado Desistir/poder/diário, Que Desenho limpo, sair do final volta pra sala, Levantar da mesa com foto). SW interno `rede-crista-v161`.
- **v1.20 — 29/12/2026 (publicada, oficial)**: Fabricando sem balão amarelo, botões de teste em cima, descrição da ação no cantinho, sair e voltar deitado e capa nova do Infiltrado. SW interno `rede-crista-v162`.
- **v1.21 — 29/12/2026 (publicada, oficial)**: descrição da ação bem no cantinho superior direito, longe dos botões de cima, e pasta **Modelo — Sistema de Jogos 3D (esboço Prime)** na matriz. SW interno `rede-crista-v163`.
- **v1.22 — 29/12/2026 (publicada, oficial)**: só matriz — seção **Fluidez geral — script, etapas e protocolo**, com análise/liberação de dados organizada por gaveta, abertura, aba, carrossel, movimento/ação e sob demanda; script fora do site roda sempre antes de publicar. Nada do app mudou; SW interno continua `rede-crista-v163`.
- **v1.29 — 29/12/2026 (publicada)**: junta tudo num pacote só (David: "Publica"). Base v1.26 (b2d851c0) + mapa da pintura real v1.28 (só `mgSvgMapa()`/`mgPinturaXY`/cidades; a pintura, 800×1000 sha256 `49a052b7…`, vai **embutida no jogo como data URI** — o `push-files` do conector GitHub rejeita arquivo binário (`mapa-biblico.jpg is not UTF-8`), então o JPG não subiu como arquivo separado; ele fica em `v129/mapa-biblico.jpg` como fonte e a troca para arquivo é 1 linha no href) + física da roupa/movimentos v1.27 (jogo + `cidade-nazare.js` 431b4142…, grama com segundo passo e vento com direção) + personagem 3D v1.28 (sol baixo dourado 0xffd28a/3.20 em (18,9,7), contorno 0.95, 2 mechas até o peito, manto +10%, `MANTO_AZUL=false`) + hora dourada v1.29 em Nazaré (névoa 0xe3cfa0 26–95 m, sol 0xffc98a/3.3, contorno 0xffd9a0/0.95, restaura ao sair). Merge por 3 vias (`git merge-file`): 1 conflito só, no cabeçalho de comentários, resolvido mantendo os 3 blocos; hora dourada aplicada por âncora (4 inserções). Canguru (5 hunks, `loadVideoById`), zoom fora do site e Entrar na cidade (alvo guardado no `pointerdown`) vindos da v1.27/v1.26. Cidades com km intactos (conferido contra a v1.28-mapa). Verificações: `node --check` OK nos 2 js; data URI decodificado confere sha256 `49a052b7…` com o JPG. Versão 171, cache `rede-crista-v171`. Publicado com **6 arquivos** num só commit.
- **v1.28 — 29/12/2026 (preparada, NÃO publicada)**: mapa do Ministério de Jesus com a pintura real do Mapa Bíblico (David: "Mapa do ministério de Jesus deve ser com aquele visual"). Só `mgSvgMapa()` + posições das cidades mudaram em `jogo-fabricando.js`: o fundo agora é a pintura de verdade (`mapa-biblico.jpg`, 800×1000, a `IMAGEM_MAPA` do `jogo-mapa.js`, sha256 `49a052b7…`), arquivo separado de 165 KB (não embutido no jogo); a pintura entra inteira, sem esticar (440×550, x=205), com azul-marinho nas laterais. As 6 cidades com pin pintado (Nazaré, Cafarnaum, Betsaida, Caná, Magdala, Tiberíades) ficam em cima do pin pintado — só a área de toque invisível, sem duplicar pin nem nome; Corazim, Naím, Monte Tabor e Gadara ganham pin dourado + etiqueta azul-marinho no mesmo estilo (posição aproximada na pintura). Posições medidas na pintura com overlay (o % do jogo-mapa é zona de toque, não o centro do pin); x,y em km intactos. Abertura centra no lago da pintura; arrastar, zoom, botão só "Voltar", topo centralizado, entrar em Nazaré, física, nitidez e câmera AC intactos. Teste com o código real extraído: **27 PASS, 0 FAIL**; preview conferido de olho 2 vezes (2 etiquetas movidas para não tapar os nomes pintados). Base v1.27 (Canguru + zoom fora do site + mapa da capa + Entrar na cidade); **não inclui a física da roupa/movimentos** (paralela, fora deste pacote). Versão 170, cache `rede-crista-v170`. Publicar com **7 arquivos** (os 6 de sempre + `mapa-biblico.jpg`).
- **v1.27 — 29/12/2026 (preparada, NÃO publicada)**: junta tudo num pacote só (David: "Faz o que precisa"). Base v1.26 (mapa da Galileia estilo capa do Mapa Bíblico, zoom fora do site — só dentro do jogo, na intro do mapa — e botão Entrar na cidade corrigido) + correção do Canguru portada da v125 para o `index.html` (os 5 hunks do bloco `criarYoutube`, byte a byte iguais aos da v125: `pularAnuncio` recarrega o louvor com `loadVideoById` na posição salva; `ultimoTempoVideo` gravado só quando não é anúncio; `getTempo` não devolve o tempo do anúncio). A mesma correção foi aplicada também em `v125-sem-zoom-abas/index.html`. Teste com player do YouTube simulado, código real extraído: **17/17 PASS** na v127 e na v125-sem-zoom-abas (a v126 antiga faz 12/17). Física da roupa/movimentos: teste `/tmp/teste_v127_fisica.js`, **38 PASS, 0 FAIL**. Versão 169, cache `rede-crista-v169`.
- **v1.26 — 29/12/2026 (preparada, NÃO publicada, juntada na v1.27)**: zoom sai do site (David: "só pode funcionar dentro do jogo, na intro do mapa para selecionar cidade"). Só `index.html` mudou (41 linhas): botão Jogar sem o pulsar `jogoStartPulsa` (scale 1,06); capas de livro e de filme sem levantar/aumentar no hover; carrosséis (cursos, círculo, capas, botões) sem o `scale` dos cartões de lado — só deslizam e giram em 3D; painel do sino e opções de tema sem abrir com scale; easter eggs (claquete, coração, estrela, troféu, livro, animal) sem scale, só girar/deslizar/sumir; `salao-card`, bolinha de tema e item do menu do chat sem encolher ao apertar. Zoom mantido só dentro do jogo: zoom +/− do mapa da Galileia e pinça 0,6–2,4 na câmera do personagem. Junta as duas v1.25 (mapa da capa + sem zoom nas abas). Versão 168, cache `rede-crista-v168`.
- **v1.25 (sem zoom nas abas) — 29/12/2026 (preparada, NÃO publicada, juntada na v1.26)**: sem efeito zoom nas abas (David: ao navegar no web, o efeito zoom nas abas aparece). Removido só nas abas do menu inferior: `nav button.active .emoji-nav` não tem mais `translateY` (-16/-13/-10/-6px) nem aumento de `font-size` (23/20/19/17px), e a transição do ícone não anima mais `transform`; o círculo azul, a borda, a sombra e a cor da aba ativa continuam. Versão 167, cache `rede-crista-v167`.
- **v1.25 — 29/12/2026 (preparada, NÃO publicada)**: mapa da Galileia refeito no estilo da capa do Mapa Bíblico (`ref-capa-mapa-biblico.jpg`): só `mgSvgMapa()` mudou — moldura dupla dourada sobre azul-marinho, relevo suave dourado/verde, lago azul profundo com barco a vela e título MAR DA GALILEIA em dourado, Jordão com margem de areia, Mediterrâneo com etiqueta, bússola dourada, estradas de terra com linha central, nomes das cidades em dourado com serifa sobre fundo azul-marinho (legível em qualquer renderizador), olival e ciprestes em Nazaré/Caná. Cidades no MESMO ponto, resto do jogo byte a byte igual à v1.24. Versão 167, cache `rede-crista-v167`.
- **v1.24 — 29/12/2026 (publicada, oficial)**: só o visual do mapa da Galileia (o David: "Esse mapa tá feio"). `mgSvgMapa()` refeito: terreno em degradê verde-oliva/terra seca, relevo borrado (colinas de Nazaré, Tabor, Golã, norte), curvas de nível, textura semeada, olivais em Nazaré/Caná, lago em degradê com margem de areia e ondas, Jordão com margem, Mediterrâneo com ondas, 5 estradas-mãe de terra, bússola, marca d'água GALILEIA, marcadores dourados com brilho e nomes com halo; rótulo do Monte Tabor abaixo do ponto (não encosta em Nazaré); estrada de Gadara termina na margem do lago. Painel embaixo agora azul-noite com título dourado (era bege). Cidades no MESMO ponto (`mapaSvgXY` e `MAPA_GALILEIA_CIDADES` intactos), arrastar/zoom intactos, nada do 3D, da física ou de Nazaré tocado. Versão 166, cache `rede-crista-v166`.
- **v1.23 — 29/12/2026 (publicada, oficial)**: Fabricando abre no **Mapa da Galileia como introdução** — ao clicar na capa do jogo, ele já cai no mapa (tela deitada, mapa grande para arrastar, com zoom +/−, cidades no ponto certo, dados Prime `mapa-galileia/mapa-mae`); tocar numa cidade mostra o que aconteceu lá e o botão Entrar; cada cidade carrega individual (`MAPA_GALILEIA_CARREGADORES`). **Nazaré jogável** (29/12, tarde): primeira cidade, 720 m, grama, colinas, barrancos, precipício, 3 estradas-mãe e céu azul, em `cidade-nazare.js` (cópia do Prime, baixado só ao entrar); botão Mapa no topo reabre o mapa, Voltar ao campo volta ao campo 3D, Sair de Nazaré descarrega a cidade. **Nitidez do rosto** (29/12, tarde, por ordem do David): só íris, pele da cabeça e contraste de nariz/olho/boca — o bloco do artefato deixou de ser cópia byte a byte do v9 (hash novo `544ea896…`). Só `jogo-fabricando.js` + `cidade-nazare.js`, versão e cache. SW interno `rede-crista-v165`.
- **v1.11 — 29/12/2026**: **Jesus Test v9 no Fabricando**: aparência do
  Personagem Jesus Test v9 portada para o `jogo-fabricando.js` (só
  `criarJesus` + paleta do gramado; poses, física Prime, joystick,
  botões, câmera e Mapa 1 intactos) — rosto esculpido, nariz em grupo,
  olhos amendoados com íris, cabelo em mechas sem careca, túnica em
  lathe com dobras, faixa vermelha com barra dourada e cauda longa,
  corda com 2 voltas e borlas, mãos com dedos e pés com sandálias de
  tiras; gramado bem mais verde (grama #5d9447 do Test). Falhas
  conhecidas registradas no "Estado atual" acima (ainda é boneco 3D
  estilizado, não fotorrealista; cabelo/rosto só confirmados em
  captura do jogo rodando, no teste do David). Prime guardado intacto.
  SW interno `rede-crista-v144`.
- Próxima: pacote segurado novo — só quando o David mandar
  subir junto.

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
- **Artes dos pacotes** (aprovadas por David, 29/12/2026:
  "Perfeito"): arte própria inteira de cada pacote, criada do
  zero com margem — **azul Comum** (estrela, cruz, Bíblia aberta)
  e **roxa Especiais** (coroa, pomba), mesma composição, só muda
  cor e símbolo. Nada de recorte da capa (ficou feio). Originais
  768×1216 em `~/workspace/projects/cartas-pacotes-artes/`
  (`pacote-comum.jpg`, `pacote-especiais.jpg`); no jogo vão
  embutidas leves (336×532) em `PAC_AZUL`/`PAC_ROXO` do
  `jogo-cartas.js` sob demanda.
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
- **Feed:** sem mensagem do sistema das Cartas na
  Comunidade (removida a pedido em 29/12/2026, segurada no
  pacote local, sem publicar).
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
- **Player da aba Louvor — 5 alinhados (David, 29/12/2026,
  segurado):** numa fileira só, menor e alinhado com o play:
  **pasta desenhada** (guardar na minha pasta, só o desenho,
  sem texto), anterior, play, próxima e **pasta desenhada +
  escrita pequena e elegante** (Pasta da Rede): a escrita fica
  no novo lugar mostrando o estado — **rede**, **em avaliação**
  ou **na rede** — em letra pequena, sem emoji e sem fileira
  de ações embaixo. Guardado/já na rede acende a cor do botão;
  o nome completo fica no title/aria-label.

## Cinema — Filmes e séries / The Chosen (David, 28/12/2026)

- **Aba**: Cinema (Filmes). **Item**: filme/série na fileira.
  **Função**: tocar na capa abre o detalhe na Rede; tocar no
  **play** assiste.
- **Hoje nosso play leva pra web** (David, 28/12/2026):
  filme/série com player de fora **sai do app pra web** —
  abre o player oficial em nova aba e a Rede Cristã continua
  aberta atrás. Não manda pra Play Store nem obriga instalar
  app pra assistir.
- **The Chosen**: temporadas/episódios e **Os 3 Reis** levam
  direto pra web oficial `watch.thechosen.tv` (episódio certo
  no link), grátis, com áudio/legenda em português no player
  deles. Aviso curto embaixo do play diz isso, sem alert.
- Filme do YouTube segue tocando dentro da Rede (fachada com
  play, player só nasce no toque, leve no A12); só sai pra
  web quem é de player oficial de fora (ex.: The Chosen,
  Madalena). Não remover capa, fileira nem design da aba.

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
- **Mão de Deus** no canto esquerdo indicando com o dedo,
  **sem texto/placa** (só a mão nas nuvens). **20 moedas**
  espalhadas por fase; HUD mostra **apenas o total**.
- Vida em **fluido vermelho sem números, 5 espaços** menores e
  centralizados: cair tira um espaço, bater tira meio; se
  acabar, o carro quebra.
- **10 fases** seguindo profetas (Samuel a João Batista), com
  narração bíblica suave no início e no fim de cada fase.
  Pouso bonito após inclinar enche um pouco do nitro.
- Canvas 2D leve (DPR 1), deitado igual Egito/Viúva, arquivo
  sob demanda; capa/intro recortadas do esboço aprovado.
- Correção do David no A12 (28/12/2026): design fiel ao esboço
  aprovado (jipe aberto, vila, oliveiras, rampa de madeira,
  moedas com estrela, botões desenhados sem emoji); **mão de
  Deus realista saindo das nuvens apontando** (recorte do
  esboço), sem placa de texto; **sem acelerar o carro fica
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
  enche +22 de nitro. Cair na lacuna volta pra antes dela,
  parado. Vida = fluido vermelho em 5 espaços sem número
  (cair tira um, bater meio); zerou, quebra e tenta de novo.
- Nitro: galão circular transparente acima do acelerador
  enchendo azul; enche sozinho devagar (3,2/s), +4 por moeda,
  +22 pouso bonito; começa 35. Controles dois dedos com
  `pointerId` próprio (setas esquerda, pedais direita),
  soltam em up/cancel/pause/sair — nunca preso, igual joystick.
- HUD atual: mão de Deus realista nas nuvens **sem texto** no
  canto esquerdo, vida fluida em 5 espaços centralizada, só o
  total de moedas, **pause apenas** ❚❚; narrador voz suave no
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
- Vale pra **todos os deitados**: Siga o Profeta e os 7 em
  Manutenção (Ministério de Jesus, Deus escolhe Davi, Davi
  fugindo de Saul, Davi contra o Gigante, De dois em dois,
  Fugindo do Egito, A Viúva e o Azeite). Jogo deitado novo
  nasce com `tentarDeitado()` + botão, nunca só com texto.
- Voltar do fundo sem fechar o app: fullscreen também cai;
  no `visibilitychange` visível recalcula e o botão reaparece
  se estiver em pé. Em pé o jogo não anda cortado atrás do aviso.
- **Deitar é SÓ dos jogos de virar tela (David, 28/12/2026):**
  `tentarDeitado()`/fullscreen/`orientation.lock('landscape')`
  só existem nos jogos deitados (joystick/carro: Siga o
  Profeta e os jogos de joystick (na v1.13 só Fabricando segue em Manutenção). Jogo em pé (solo, sala,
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
  quente e profunda (rate 0.88, pitch 0.98), **Voz do profeta**
  (Eliseu) masculino grave e caloroso (0.84/0.76), **Voz
  criança** (filhos) colocada nas falas deles, cada menino com
  a sua: mais velho (1.02/1.3), mais novo mais agudo
  (1.08/1.58),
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
  azul-marinho/borda dourada à direita, geometria
  132×132, do tamanho do joystick (família dos círculos do Jesus) — **Correr** (topo, ícone
  reaproveitado), **Ajuda** (filhos, no lugar do Orar; rótulo
  completo "Pedir ajuda aos filhos" no aria/title), **Pular**
  (ícone reaproveitado) e **Ação grande azul** embaixo (vasilha
  de azeite desenhada; rótulo contextual Orar/Pegar/Guardar/
  Vender/Pagar dentro do círculo, sem apagar o ícone).
  **Pause apenas** ❚❚ branco/dourado no topo direito (saiu o
  ⋮); microfone do narrador e play do louvor seguem no topo,
  em círculos azul-marinho/dourado. Joystick 132×132, knob 58, e botões do tamanho dele,
  igual à regra da matriz. Mecânica intacta; botão segurado nunca preso
  (`lostpointercapture` incluso).

## Botões — padrão armazenado pra todos (David, 28/12/2026)

- David: botões bugados em todos — padrão guardado aqui e
  conferido jogo a jogo. **Pause apenas** nos jogos de ação/
  deitados (Jesus, Egito, Viúva, Carro): círculo branco borda
  dourada com ❚❚ desenhado e centralizado, sem ⋮ nem botão
  duplicado, abrindo o Menu Cristão. Nos demais, ⋮ em esfera
  branca do Menu Cristão. Pause sempre visível e recentrando,
  em toda situação (intro, partida, cutscene, teclado, volta).
- **Foto padrão do Jesus — Sermão do Monte** (David,
  28/12/2026: "Esse é padrão"): caixa 132×132 no canto direito,
  do tamanho do joystick (botões encolhem até ele, nunca o
  contrário), círculos azuis sólidos com borda dourada,
  alinhados nos 4 cantos da caixa: **Ensinar** 70px grande no
  canto superior esquerdo (livro aberto), **Orar** 52px pequeno
  no superior direito (mãos orando), **Correr** 52px pequeno no
  inferior esquerdo (corredor) e **Pular** 70px grande no
  inferior direito (seta pra cima). Ícone desenhado + nome
  embaixo do ícone, sem emoji. Grandes em diagonal
  (Ensinar/Pular), pequenos em diagonal (Orar/Correr).
  **Enquadramento da foto**: conjunto quadrado 132×132, bordas
  externas dos 4 círculos alinhadas, respiro de 10px entre
  grande e pequeno nos dois sentidos, sem encostar nem sobrar
  faixa vazia de um lado só.
- **Botões aprovados assim** (David, 28/12/2026, apontando o
  canto dos botões do esboço padrão): disposição da imagem —
  **Ensinar** grande azul à esquerda, **Orar** pequeno à direita
  dele, **Correr** pequeno e **Pular** grande embaixo, alinhados
  nos cantos da caixa do tamanho do joystick. Referência:
  `workspace/imagine_media/media-generation-edite-a-primeira-imagem-manten-0-86e40dad-ee88-4120-a99b-7585032058a8.webp`.
  Não desalinhar nem mudar tamanhos/posições sem novo esboço
  aprovado por David.
- **Botão de ação desenhado** (sem emoji), azul-marinho/borda
  dourada no modelo Jesus; geometria do esboço aprovado não
  muda sem o David aprovar outro esboço. **São 3 a 4 botões**
  no espaço do joystick (caixa 132×132): principal grande azul
  + 2 ou 3 pequenos. Ação extra fora do esboço não vai pro
  Menu Cristão (menu é o original da matriz): vira botão
  oportuno que aparece conforme a situação no mapa, sem
  poluir o HUD; nunca um 5º botão na caixa.
- **Salvar/armazenar sempre com retorno visível** ("Progresso
  salvo/guardado") e snapshot junto: tocar em Salvar nunca pode
  parecer que não fez nada. Sair e voltar permanece no jogo.
- Botão segurado **nunca preso**: solta em `pointerup`,
  `pointercancel`, `lostpointercapture`, `blur`, pause e sair;
  joystick analógico 132/58 com botões do tamanho dele (caixa 132×132), zona morta 0,12 reescalada.
- Jesus fiel ao esboço preparado: card de missão menor (não
  gigante), moedas espalhadas pela região, só Jesus de costas,
  distante e de corpo inteiro (câmera mais distante), casas de
  pedra/telha à esquerda, árvore grande, monte arredondado com
  trilha, lago com barcos à direita, caminho de terra no meio,
  Ensinar grande azul (desabilitado sem apagar pra cinza).

## Fugindo do Egito — botões modelo Jesus, narração só bíblica (David, 28/12/2026)

- **Botões no novo modelo Jesus:** saíram as pílulas azuis;
  círculos desenhados sem emoji azul-marinho/borda dourada à
  direita, geometria 132×132 do tamanho do joystick
  (família dos círculos do Jesus) — **Correr** (topo), **Cobra**
  (só assusta, **ninguém bate em pessoa**: saiu o Bater; pular
  por cima também só assusta e o sujeito foge; na fase do
  hebreu, Moisés defende sem bater e o egípcio foge), **Cima**
  (opção ir pra cima: segurar Cima ou joystick pra cima +
  Pular = pulo alto pra subir nos tijolinhos; segurando no ar
  cai mais devagar; agachar continua no joystick pra baixo) e
  **Pular grande azul** embaixo.
  **Pause apenas** ❚❚ branco/dourado no topo direito (saiu o
  ⋮); microfone do narrador e play do louvor em círculos
  azul-marinho/dourado. Joystick 132×132, knob 58, botões do tamanho dele. Botão nunca
  preso (`lostpointercapture` incluso).
- **Narração: não narra tudo, apenas o texto bíblico — e o
  texto bíblico FALA** (David: Moisés sem narração bíblica era
  bug). A narração da fase andando fala a história de Êxodo na
  voz suave (`narrarBiblico`); entrada cuja caixa traz instrução
  de jogo guarda o texto bíblico falado no 3º item. Cutscene e
  texto final também falam. Objetivo e avisos de jogo (caiu no
  buraco, espinhos, empurrão, tijolinho, egg) são **só visuais**.
- **Buraco de verdade:** fosso fundo escuro com parede de terra,
  borda quebrada e pedrinhas nas beiradas — dá pra ver de longe
  que ali não tem chão (antes era retângulo chapado no piso).
  Cair volta pra **antes do buraco** (170px, buraco mais perto
  atrás, nunca pra frente) **com a câmera saltando junto** —
  sem o salto, o buraco aparecia do lado dele como se já tivesse
  passado (teleporte visual, David). Espinhos idem.
- **Andar por cima dos tijolinhos igual Mario, bem feito:**
  fileira baixa (topo 157–192, pulo normal de 215 sobe sem
  combo), pouso **varrido** (caindo rápido não atravessa nem
  perde a janela), em pé em cima continua andando, cabeçada só
  quando a cabeça cruza a base por baixo (pular do lado não
  quebra nem trava).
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
- **Moisés quebrado (David, 28/12/2026)**: túnica até o chão
  escondia perna/pé e o boneco deslizava sem andar, barba/cabelo
  cobriam o rosto e o cajado flutuava longe da mão. Conserto no
  `desenharPessoa` do Egito: barra da túnica no joelho (vestido
  longo só na mãe), perna articulada com joelho e sandália
  visíveis e passo com amplitude, cabelo atrás/no topo sem cobrir
  olho/nariz/boca, barba só no queixo e cajado segurado na mão da
  frente (haste passa pelo punho, mão fecha por cima).

## Ministério de Jesus — mapa por missão + boneco reutilizável (David, 28/12/2026)

### Pasta Jesus — matriz de jogos (David, 28/12/2026)

**Salvar sempre na Pasta Jesus.** Tudo que for entrando no
padrão do Ministério de Jesus fica guardado nesta seção da
matriz de jogos — é a pasta dele: botão, HUD, joystick,
pause/menu, descrição da missão, cronômetro, moedas, Louvor,
fala, câmera, profundidade, tamanho do personagem, mapa,
design/cenário, boneco, roupa, física, movimentos, vozes,
esboço/foto aprovada e regra nova decidida com o David.

- Padrão novo do Jesus **não fica solto** em outra parte do
  arquivo nem só na conversa: entra aqui, na Pasta Jesus, no
  mesmo pacote segurado em que foi criado/aprovado.
- Se o padrão novo muda um antigo, **corrigir o antigo no
  lugar dentro da Pasta Jesus** (nada de duas regras brigando
  nem regra velha escondida em outra seção).
- Referência aprovada (foto/esboço/fundo branco) entra citada
  aqui com o caminho do arquivo, pra achar depois sem caçar.
- Ao mexer no Jesus, **ler a Pasta Jesus inteira primeiro** e
  montar copiando dela; ao terminar, conferir se tudo que
  entrou no padrão foi salvo nela antes de segurar/publicar.

- **Campo verde limpo, personagem só** (David, 28/12/2026):
  removidas as missões da tela de jogar, árvore e tudo do
  cenário — **nada entra, só o Jesus** num campo verde limpo
  (céu + grama, faixas suaves em perspectiva só pra sentir o
  movimento). Sem card de missão, logo, cronômetro, moedas,
  fala, NPC, item nem moeda espalhada. Fica só: pause apenas
  ❚❚, joystick 132×132 e os 4 botões no mesmo espaço
  (**Ação** grande principal com livro aberto — botão que era
  Ensinar, renomeado por David — Orar, Correr,
  Pular — David, 28/12/2026). **Sem Louvor/áudio** na tela do
  Jesus: fora a pílula Louvor e o microfone do topo e o item
  Louvor do menu. Testar controle, visão e física.
- **Jesus do esboço salvo — esse é ele** (David, 28/12/2026,
  olhando o boneco curto da v1.5: "Precisa fazer Jesus do esboço
  salvo na matriz, esse não é ele"): o personagem nasce do esboço
  fundo branco guardado aqui — frente
  `workspace/imagine_media/media-generation-esbo-o-ilustrado-s-do-personag-0-26a38ff6-c80f-41b5-b5cd-82f095997dd4.webp`
  e costas
  `workspace/imagine_media/media-generation-esbo-o-ilustrado-s-do-personag-0-1b4033b8-742a-4259-8711-88d4ab0cf011.webp`.
  Proporção adulta (cabeça pequena no corpo), **túnica
  branca/creme longa até o tornozelo** com dobras e barra fluindo
  (nunca curta no joelho com perna de fora), **mangas largas até
  o pulso** com mão alongada, **manto vermelho largo** sobre o
  ombro em diagonal com barra dourada e **ponta longa** (frente
  cai do lado do ombro; costas desce em diagonal), **corda
  trançada na cintura com nó e borlas**, cabelo castanho
  ondulado comprido (costas até o meio das costas; frente em
  mechas dos lados do rosto até o peito, rosto livre), barba no
  queixo sem cobrir boca/nariz e sandálias de tiras só abaixo da
  barra. Mesmo boneco gira 360° (costas → perfil → frente) e os
  estados (andar/correr/pular/ajoelhar/comer/trabalhar) vestem
  esse desenho — corrigir o boneco é voltar a este esboço.
  **Esboço 360 melhorado (imagem top)**: folha com as 4 vistas
  do mesmo Jesus (costas, perfil, frente, três quartos) em
  `workspace/imagine_media/media-generation-esbo-o-360-melhorado-imagem-to-0-6c6d5b3f-87dc-4e9a-b8d3-7d3216a319b9.webp`
  — referência do giro 360 no código.
- **Jesus digitalizado em 360° + mapa livre + câmera no dedo**
  (David, 28/12/2026): teste de personagem e câmera 360 pra
  subir na nova versão. Jesus tem **ângulo próprio no mundo**
  e o mesmo boneco articulado é desenhado pelo ângulo relativo
  à câmera, contínuo: **costas → perfil → frente** (largura
  encolhe no perfil, rosto/barba aparecem virando, cabelo das
  costas some, passada/braços viram pra frente no perfil) —
  digitalizado no código, sem trocar de desenho nem baixar
  imagem/motor. **Arrastar o dedo na tela gira 360° em volta
  do jogador** (horizontal = volta completa, vertical = sobe/
  desce o olhar, inércia suave ao soltar, dedo próprio junto
  com joystick/botões, nunca preso). **Mapa livre**: campo
  verde sem parede nem limite, quadros de grama do mundo
  projetados em perspectiva (sol/nuvens/morros presos no
  mundo giram com a câmera); **joystick anda em relação à
  câmera** (pra cima = pra onde a câmera olha) e Jesus vira o
  corpo pro lado que anda no caminho curto; câmera livre não
  gira sozinha atrás dele. Ângulos salvos no snapshot (sair e
  voltar permanece). Gancho na matriz alinhado ao que já
  temos: canvas 2D DPR 1, joystick/botões/pause e **menu
  padrão original** intactos, Comer/Trabalhar oportunos fora
  do menu.
- **Controle matriz, visão do jogador** (David, 28/12/2026):
  Jesus no centro, corpo inteiro e **distante — câmera afastada**
  (ele achou muito perto ainda: Jesus menor, mais campo na
  frente e em volta, morros em 2 camadas e quadros de grama até
  mais longe com neblina suave = mais profundidade).
  **Zoom dois dedos**: pinça afasta/aproxima a câmera (0,6 longe
  até 1,7 perto, salvo no snapshot; roda do mouse no PC faz o
  mesmo); 1 dedo continua girando 360° sem brigar com a pinça; física: diagonal
  normalizada (nunca mais rápido de lado), aceleração/freio
  suaves, correr mais rápido, pulo com gravidade e sombra que
  fica no chão encolhendo, pouso com amasso. Joystick nunca
  preso (padrão da matriz).
- **Menu original da matriz no Jesus** (David, 28/12/2026):
  o pause carrega o Menu Cristão original — **Continuar
  (dourado) → Regras → Salvar → Avise o criador → Sair**
  (Louvor/áudio removidos da tela do Jesus, David 28/12/2026),
  itens com ícone desenhado. **Comer/Trabalhar não ficam no
  menu nem no HUD**: são ações oportunas do personagem; no
  campo limpo o botão principal é **Ação** (Orar, Correr,
  Pular nos outros).
- **Botão Ação — múltiplas coisas, a necessária na situação**
  (David, 28/12/2026: "ele vai ser múltiplas coisas porque
  funciona com a ação necessária"): **um botão só**, grande
  principal, mesmo lugar/tamanho de sempre (caixa 132×132 do
  joystick). O que muda é **rótulo, ícone desenhado e o que
  ele faz**, conforme a situação mais perto do Jesus: mesa/
  pão → **Comer**, bancada/madeira → **Trabalhar**, multidão
  → **Ensinar**, pessoa → **Falar**, doente → **Curar**, item
  no chão → **Pegar**, entrega → **Entregar**, missão com
  botão próprio (ex.: Mostrar a moeda) → esse botão. **Sem
  situação perto** (campo verde limpo, nada entra): fica
  **Ação** e Jesus ensina de braços abertos. Comer/Trabalhar
  **não voltam pro menu nem viram botão fixo**: aparecem só
  no Ação quando a situação pede. No código: situações do
  mapa registradas em `J.situacoes` (`{acao,x,y,raio}`),
  `acaoNecessaria()` escolhe a mais perto dentro do raio,
  botão atualiza a cada quadro e tocar executa a ação
  necessária (tecla E idem). Missão com botão próprio só
  dispara no mapa da missão (`J.mapaMissao`), nunca no campo
  limpo. Ação nova entra no registro `ACOES_SITUACAO` com
  ícone desenhado (sem emoji) e estado do boneco.
- **Esboço 360 guardado na Pasta Jesus** (David,
  28/12/2026): folha 360 melhorada (imagem top, 4 vistas do
  mesmo Jesus — costas, perfil, frente, três quartos) em
  `workspace/imagine_media/media-generation-esbo-o-360-melhorado-imagem-to-0-6c6d5b3f-87dc-4e9a-b8d3-7d3216a319b9.webp`,
  junto dos esboços frente/costas citados acima. É a
  referência do personagem 3D digitalizado no código:
  corrigir o boneco é voltar a estes esboços guardados.
- **Jesus fiel à imagem, detalhe por detalhe** (David,
  28/12/2026, testando a v1.6: "tá indo bem, porém o
  personagem está bug"; "não fiel imagem reconstruído";
  "pode reconstruir fiel imagem"; "detalhe por detalhe";
  "pé, roupa, tudo"; "cara, rosto, detalhe"; "cabelo, barba,
  detalhe"): boneco desenhado em formas no canvas **não é** o
  Jesus do esboço e não volta. O personagem é a **própria
  imagem** da folha 360 guardada acima: as 4 vistas (costas,
  perfil, frente, três quartos) recortadas com fundo
  transparente e embutidas em `jogo-jesus.js`
  (`JESUS_IMG_360`/`desenharJesusImagem`, ~70KB, só baixa ao
  abrir/baixar o jogo — nada forçado). Cara/rosto, barba,
  cabelo ondulado, túnica longa com dobras, manto vermelho
  com barra dourada, corda com borlas, mangas, mãos, pés e
  sandálias de tiras são os da imagem, sem redesenho. Girar a
  câmera mostra a vista mais perto (perfil/três quartos
  espelhados pro outro lado), apertando de lado entre vistas
  pra volta 360 não pular nem deixar fantasma de mistura;
  andar/correr balança o corpo no passo, pular inclina,
  ajoelhar abaixa, comer/trabalhar/ensinar balançam leve.
  Boneco de formas (`desenharBoneco`) fica só de reserva
  enquanto a imagem carrega e pros outros personagens.
  Corrigir o personagem é voltar a esta imagem, detalhe por
  detalhe — nunca redesenhar por cima.
- **Modelo — controle, botões, câmera e personagem 3D**
  (David, 28/12/2026, guardado na Pasta Jesus): o conjunto
  que já funciona e nasce copiado nos jogos de personagem
  controlado. **Controle**: joystick analógico transparente
  132×132 (knob 58) à esquerda, zona morta 0,12 reescalada,
  sinais do modelo construído, dois dedos com `pointerId`
  próprio e **nunca preso** (solta em up/cancel/lostcapture/
  janela/blur/esconder/pause/sair). **Botões**: 3 a 4 na caixa
  132×132 à direita, mesmo espaço do joystick, círculos
  azuis sólidos com borda dourada, ícone desenhado + nome,
  sem emoji, grandes em diagonal — **Ação** (múltipla,
  contextual) e **Pular** grandes, **Orar** e **Correr**
  pequenos; pause apenas ❚❚ abrindo o Menu Cristão
  original, sem botão duplicado. **Câmera 3D**: terceira
  pessoa distante (corpo inteiro, mais mundo na tela),
  arrastar 1 dedo gira **360° em volta do jogador** (vertical
  sobe/desce o olhar, inércia suave), **pinça de 2 dedos**
  afasta/aproxima (zoom salvo no snapshot), joystick anda
  **em relação à câmera**, corpo vira pro lado que anda no
  caminho curto, câmera livre não gira sozinha atrás dele.
  **Personagem 3D**: boneco articulado reutilizável do
  esboço 360 guardado, ângulo próprio no mundo desenhado
  contínuo costas → perfil → frente no canvas 2D leve
  (DPR 1, sem baixar motor/imagem), física do andar/correr/
  pular e movimentos como estados (ajoelhar, comer,
  trabalhar, ensinar, falar, curar, pegar). Mapa livre sem
  parede; sair e voltar permanece **sem entrar na mão**
  (snapshot com posição/ângulos/zoom reabre direto na partida;
  o snapshot renova o marcador JSON pelo `marcarJogoAberto` do
  index, nunca grava texto puro em `rc_jogo_aberto`); bug
  congela em Manutenção com o criador testando.
  **Isso é código-fonte guardado na matriz**: o modelo mora
  em `jogo-jesus.js` (controle em `ligarControles`, botões em
  `montarOverlay`/`ACOES_SITUACAO`/`acaoNecessaria`/
  `executarAcao`, câmera 360 em `quadro`/`projetar`,
  personagem em `desenharBoneco`) e a regra dele mora aqui,
  na Pasta Jesus — jogo novo de personagem controlado nasce
  copiando esse código-fonte e este modelo, sem reinventar.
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
- Câmera em volta do Jesus (terceira pessoa, 360°): arrastar
  o dedo na tela gira a câmera em volta do jogador; joystick
  move em relação à câmera, corpo vira pro lado que anda
  (sinal nunca invertido — modelo construído).
- Maria e João acompanham seguindo o caminho do Jesus com atraso
  (mesmo boneco, outros parâmetros), sem travar no cenário.
- Ordem de construção combinada: 1) esboço aprovado, 2) boneco +
  movimentos numa região de teste (Sermão do Monte), 3) missão
  completa com objetivo/Ensinar/narração, 4) só então as outras
  missões reusando boneco e região. Jogo continua em Manutenção
  até passar no teste de entrada e no A12 sem travar — bug
  congela em Manutenção (regra da v1.0).

### Personagens — batizado Estilo Jesus Aprovado (David, 28/12/2026)

David batizou assim na matriz: **Personagens Estilo Jesus
Aprovado**. Todo personagem de jogo de história/joystick nasce
nesse estilo — boneco articulado reutilizável, roupa bíblica
com dobras/manto/faixa/sandálias, cabelo e barba com volume,
física do andar e movimentos (andar, correr, pular, ajoelhar,
comer, trabalhar) como estados do mesmo boneco. Personagem
novo não inventa outro desenho: troca cor da túnica, manto,
véu, cabelo, altura e voz no mesmo boneco batizado.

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
- **Levar o item até a boca** (NÃO comer — David, 28/12/2026):
  sentado de pernas cruzadas, a mão leva o item até a boca e
  volta; não mastiga, não come de verdade. Rótulo que o jogador
  vê: "À boca".
- **Trabalhar** (botão Trabalhar): carpinteiro — tronco curvado,
  uma mão segura a madeira, a outra bate o martelo com serragem.
- Ajoelhar/comer/trabalhar param o corpo na ação (joystick não
  arrasta no meio); pular cancela a ação. Comer/Trabalhar
  **não ficam no Menu Cristão** (menu original da matriz):
  são ações oportunas do personagem conforme a situação —
  no campo verde limpo, Ação é o botão principal
  (HUD com Ação, Orar, Correr, Pular; Ação é múltipla —
  vira a ação necessária na situação e, sem situação,
  ensina de braços abertos; ver Pasta Jesus). Teclas: E ação,
  O ajoelha, C come, T trabalha, espaço pula, Shift corre.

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
   132×132, knob 58px, botões do tamanho dele (caixa 132×132),
   analógico com zona morta 0,12 reescalada, sinais do
   modelo construído e nunca preso.

Montado segurado em Manutenção (público congelado, criador
testa): canvas 2D leve DPR 1 sem Three.js nem baixar motor,
região pequena por missão (vila/monte/lago/rio/deserto/noite
pelo tema da história), boneco articulado reutilizável
(Jesus de costas com manto vermelho, Maria de véu azul e João
acompanhando), narrador voz suave + vozes dos personagens,
mão de Deus ao enrolar 10s, snapshot sair/voltar e botão
"Toque para voltar deitado" (deitar só em jogo de virar tela).

### HUD fiel à foto + Manutenção Viúva/Egito — preferência da matriz (David, 28/12/2026)

**Preferência da matriz**: o que está guardado aqui manda. Jogo
novo ou corrigido nasce copiando o padrão da matriz (botão,
joystick, pause, voz, capa, entrada), não inventando outro.
Esboço/foto aprovada pelo David é a referência fiel: tamanho,
desenho e escrita iguais jogando.

**Ministério de Jesus — HUD idêntico à foto "Fabricando"**:

1. **Botão fiel — foto padrão Sermão do Monte** (David:
   "Esse é padrão"): desenho e escrita da foto, no tamanho do
   joystick (caixa 132×132; botões encolhem até o joystick,
   nunca o contrário), círculos azuis sólidos com borda dourada
   alinhados nos 4 cantos: **Ensinar** grande 70px superior
   esquerdo (livro aberto), **Orar** pequeno 52px superior
   direito (mãos orando), **Correr** pequeno 52px inferior
   esquerdo e **Pular** grande 70px inferior direito (seta).
   Ícone + nome dentro, sem emoji.
2. **Botão estudar/design mantido** — o conjunto da foto fica:
   microfone + **Louvor** em pílula branca no topo direito
   (microfone liga/desliga o narrador, Louvor pausa/retoma).
3. **Descrição da foto** — pílula escura translúcida
   arredondada no topo esquerdo, ao lado do pause, sem borda
   dourada e sem caixa separada embaixo: livro aberto creme à
   esquerda, título da missão em negrito branco e, logo
   abaixo dentro da mesma pílula, pino dourado pequeno +
   objetivo ("Suba ao monte e aperte Ensinar").
4. **Topo da foto, nesta ordem** — pílulas azul-marinho com
   borda dourada no topo direito: **cronômetro mais pequeno**
   (relógio branco com aro dourado + 0:00 contando o tempo da
   missão; menor que as outras pílulas — David, 28/12/2026),
   **moedas** (moeda dourada com cruz + total, só o total) e
   pílula branca **microfone + Louvor** (sem play, só a
   palavra Louvor).
5. **Joystick da foto** — círculo grande transparente à
   esquerda, 132×132, aro branco suave com brilho interno e
   knob claro 58 no centro; lado dos botões do mesmo tamanho
   (132×132). Nunca preso, mais fluido (ver modelo joystick).
6. **Botão menu/pause da foto** — círculo branco puro ❚❚
   (barras azul-marinho, **sem borda dourada**) no topo
   esquerdo, antes da descrição da missão, abrindo o Menu
   Cristão, sem botão duplicado.
7. **Fala da foto** — pílula escura arredondada **menor/
   pequena** logo acima do joystick (joystick no lugar, sem
   mexer): nome em azul claro + fala em branco, sem borda
   dourada. Fica **15 segundos** e some, **sem lápis** e sem
   caixa de escrever. Sem fala fixa da Maria: só Jesus na
   tela (David, 28/12/2026).
8. Logo "Ministério de Jesus / REDE CRISTÃ" com pomba
   desenhada no topo centro, igual à foto.
9. **Visual completo da foto "Fabricando"** (David,
   28/12/2026) — cenário jogando igual à foto, desenho leve:
   nuvens fofinhas, monte verde central com **cruz e multidão
   no topo** e trilha subindo, casas de pedra com telha,
   pérgula e barril à esquerda, **árvore grande em primeiro
   plano** no canto esquerdo, muro de pedra e cerca de
   madeira, caminho de terra central, lago à direita com
   barcos de vela, **pier de madeira e vasos de barro**,
   moedas douradas **com cruz** espalhadas, flores no
   primeiro plano. **Só 1 personagem: Jesus distante, de
   corpo inteiro, de costas no centro** (sem Maria/João
   seguidores), câmera mais distante mostrando mais cenário. Temas noite/deserto mantêm o clima próprio sem
   cruz no monte.
10. **Design mais bonito + câmera mais distante** (David,
    28/12/2026, conceito certo): sol com brilho e passarinhos,
    nuvens com sombra, montanhas em camadas com luz na
    encosta, monte com degradê/textura, chão com faixas de
    perspectiva e tufos, lago com degradê/margem de areia/
    brilho cintilante na água, caminho com degradê e
    pedrinhas na beira, casas de pedra com janela acesa e
    porta em arco, árvore com copa em camadas, barco com
    reflexo e vela sombreada, túnica com degradê e vinheta
    suave nas bordas. Tudo canvas leve DPR 1, sem baixar
    imagem/motor. Câmera distante: Jesus menor (~1/4 da
    altura), corpo inteiro, mais mundo na tela; HUD intacto.
    **Profundidade estilo Assassin's Creed**: camadas longe
    (nuvens/montanhas/monte) mexem pouco ao andar, lago e
    vila mexem médio, tufos/flores do primeiro plano mexem
    mais; **secundários parados no mundo, não andam com
    Jesus** — ficam no lugar deles e a câmera passa por eles
    (alvo da missão idem); **só 1 Jesus jogando** — física e
    câmera nele. Na foto são três, um de cada lado dele, mas
    secundário não anda com Jesus nem é controlado.

**Manutenção — Viúva e Moisés (Egito)**: David mandou colocar
**A Viúva e o Azeite** e **Fugindo do Egito** em Manutenção
(bugados no teste dele). Entraram em `JOGOS_EM_ATUALIZACAO`
(`egito:1, viuva:1`): capa/intro ficam no carrossel
Manutenção, público vê "Em manutenção" e não joga/baixa,
criador (@odavidolliveira) entra pra testar. Ativos passam a
12; Manutenção passa a 7 (Jesus, os 3 de Davi, De dois em
dois, Egito e Viúva). Só voltam quando corrigidos pela matriz
e aprovados no teste de entrada + A12.

### Tela gamer — personagem controlado (David, 28/12/2026)

**É este o código que consigo construir.** Quando o David
procurar **"tela gamer"** ou **"personagem controlado"**, é
esta seção: o modelo pronto pra montar qualquer jogo em que a
pessoa controla um personagem andando na tela (Jesus, Moisés,
Viúva e os próximos). Jogo novo de personagem controlado nasce
copiando daqui, sem inventar outra tela.

**Referências aprovadas (fundo branco, fiéis ao código):**

- Tela inteira deitada: `workspace/imagine_media/tela-padrao-fundo-branco.png`
- Só os botões: `workspace/imagine_media/botoes-padrao-fundo-branco.png`

**Enquadramento — um em cada canto, celular deitado:**

- **Topo esquerdo:** botão menu/pause branco puro ❚❚ +
  descrição da missão em pílula escura (título + objetivo).
- **Topo centro:** logo do jogo / REDE CRISTÃ.
- **Topo direito, nesta ordem:** cronômetro **mais pequeno**,
  moedas (só o total) e microfone + Louvor em pílula branca
  (sem play, só a palavra Louvor).
- **Embaixo à esquerda:** fala do personagem em pílula escura
  **menor/pequena** (15s e some, **sem lápis**) e, abaixo
  dela, o **joystick** transparente 132×132, knob 58,
  analógico, fluido e nunca preso.
- **Embaixo à direita:** **3 a 4 botões** ocupando o mesmo
  espaço do joystick (caixa 132×132, mesma margem): principal
  grande azul + pequenos, círculos azuis sólidos com borda
  dourada, ícone + nome, sem emoji, bordas alinhadas nos 4
  cantos da caixa. No Jesus: Ensinar grande superior esquerdo,
  Orar pequeno superior direito, Correr pequeno inferior
  esquerdo, Pular grande inferior direito. Ação extra não vira
  5º botão nem entra no Menu Cristão (original da matriz):
  aparece como botão oportuno conforme a situação no mapa.

**Personagem controlado — o que o modelo já sabe fazer:**

- Boneco articulado reutilizável (Estilo Jesus Aprovado):
  roupa com dobras e balanço, cabelo/barba ou véu, sandálias;
  trocar cor/manto/véu faz Maria, João e NPCs do mesmo boneco.
- Física do andar: aceleração e freio suaves, pernas/braços em
  oposição, tronco inclina leve; correr mais rápido e com mais
  amplitude; pular com gravidade, pernas recolhidas e pouso
  com amasso curto. Sinais do modelo construído (joystick,
  física, pulo, articulação) valem aqui.
- Movimentos como estados do mesmo boneco: parado respirando,
  andar, correr, pular, ajoelhar/orar, levar o item até a boca
  (não comer), trabalhar, ensinar de braços abertos e falar
  gesticulando. Detalhe do boneco e dos movimentos: ver
  **Personagens — 2D e 3D separados**.
- Mapa por missão/região pequena montada ao entrar e desmontada
  ao sair (leve no A12, canvas 2D DPR 1, sem baixar motor);
  cenário desenhado fiel à foto aprovada, moedas espalhadas.
  No Jesus: só 1 personagem, distante e de corpo inteiro,
  **digitalizado em 360° no mapa livre** — arrastar o dedo
  gira a câmera em volta do jogador (costas/lado/frente no
  mesmo boneco), joystick em relação à câmera, campo sem
  limite (Pasta Jesus).
- Vozes: narrador voz suave + voz de cada personagem (mulher,
  profeta, criança, credor, homem comum); narração só do texto
  bíblico, egg sem narração.
- Pause apenas ❚❚ abrindo o Menu Cristão, sair e voltar
  permanece no jogo (snapshot), botão "Toque para voltar
  deitado" só em jogo de virar tela.
- Bugou, congela em Manutenção: público não joga, criador
  (@odavidolliveira) entra pra testar até corrigir pela matriz.

## Personagens — 2D e 3D separados (David, 28/12/2026)

**Publicado na matriz na v1.8 (28/12/2026).** Seção nova, separada
da Pasta Jesus. A Pasta Jesus continua sendo a pasta do jogo
Ministério de Jesus (botão, HUD, joystick, pause/menu, missão,
câmera, mapa, vozes, esboço). Esta seção guarda SÓ o boneco e os
movimentos — e os outros jogos de personagem controlado copiam
daqui, sem reinventar. Detalhe de personagem mora aqui, numa
seção só; Pasta Jesus e Tela gamer só apontam pra cá.

**Um boneco, vários personagens.** O boneco articulado reutilizável
(Estilo Jesus Aprovado) veste Jesus, Maria, João, discípulos e
NPCs: troca cor da túnica, manto, véu, cabelo, altura e voz no
mesmo boneco. Personagem novo não inventa outro desenho nem
outro código de movimento: nasce copiando daqui.

### Personagens — modelo 2D (guardado)

**Esta versão é 2D.** O personagem é desenhado em **canvas 2D
(DPR 1, sem motor 3D, sem Three.js, sem baixar motor)**. O "3D"
que aparece na matriz e no código é só o efeito: câmera 360° em
volta do boneco e vistas costas / perfil / frente — o desenho
continua sendo 2D. Guardar e rotular como **modelo 2D**, não
como modelo 3D de motor. Não prometer motor 3D, não trocar o
canvas 2D por motor 3D neste Prime.

**Jesus é a própria imagem, detalhe por detalhe.** O Jesus do jogo
não é redesenhado por cima. Ele é a própria imagem da folha 360
guardada na Pasta Jesus — 4 vistas recortadas com fundo
transparente (costas, perfil, frente, três quartos), embutidas
no `jogo-jesus.js` como `JESUS_IMG_360` / `desenharJesusImagem`
(~70 KB, só baixa ao abrir / baixar o jogo). Cara, rosto, barba,
cabelo ondulado, túnica longa com dobras, manto vermelho com
barra dourada, corda com borlas, mangas, mãos, pés e sandálias
de tiras são os da imagem, sem redesenho. Corrigir o personagem
é voltar a esta imagem, detalhe por detalhe. O boneco de formas
(`desenharBoneco`) fica só de reserva enquanto a imagem carrega
e para os outros personagens.

**Só 1 Jesus controlado.** No campo verde limpo, só 1 Jesus joga.
Secundários (Maria, João) não andam com ele nem são controlados;
ficam parados no mundo, e a câmera passa por eles. Nunca duplicar
o personagem na tela.

#### Modelo 2D — física e movimentos (Prime, em teste)

Todos os movimentos são estados do mesmo boneco, por `dt`, leves
em canvas 2D DPR 1, sem motor externo. Um estado por vez, com
prioridade fixa: pular cancela a ação; ação para o corpo; depois
andar / correr; depois parado respirando. A troca de estado tem
mistura suave (~180 ms) para o corpo não "pular" de uma pose
para outra.

- **Andar — perna a perna:** joystick analógico, aceleração e
  freio suaves (nunca desliza nem trava seco), pernas em oposição
  com `sin(passo)` — uma perna de cada vez, esquerda e direita
  alternando — braços em oposição às pernas, tronco inclina leve,
  túnica / manto / cabelo balançando no passo. Velocidade andar
  6,2 (v1.7).
- **Correr:** botão segurado — velocidade 10,5 (v1.7), passo maior,
  tronco inclina mais, braços e pernas com amplitude maior.
- **Ajoelhar para orar (botão Orar):** os dois joelhos no chão,
  pés para trás, mãos juntas e cabeça baixa. Desce em ~180 ms,
  segura, levanta em ~180 ms. Não é só achatar o boneco: no
  modelo 2D da imagem, a escala desce para 0,74 com mistura; no
  boneco de formas, os joelhos e as mãos têm pose própria.
- **Pular:** gravidade de verdade (`vy` 3,6, gravidade 7,5 —
  v1.7), pernas recolhidas e braços para cima no ar, pouso com
  amasso curto (squash 0,88, 160 ms — v1.7). No Prime, em teste:
  controle no ar a 60% (peso, estilo Assassin's Creed) e buffer
  de pulo de 120 ms.
- **Levar o item até a boca (NÃO comer):** sentado de pernas
  cruzadas, a mão leva o item até a boca e volta, uma vez por
  ciclo. Não mastiga, não engole, não come de verdade. A chave
  interna continua `comer` por compatibilidade, mas o rótulo
  que o jogador vê é "À boca" e o aviso é "Jesus leva à boca".
- **Trabalhar (carpinteiro):** tronco curvado, uma mão segura a
  madeira, a outra bate o martelo com serragem. No Prime, em
  teste: o martelo tem ritmo próprio e só bate durante a ação.
- **Ensinar / Ação conforme a situação:** Ação é múltipla e
  contextual — um botão só, que vira Levar à boca, Trabalhar,
  Ensinar, Falar, Curar, Pegar ou Entregar conforme a situação
  mais perto; sem situação perto, fica "Ação" e Jesus ensina de
  braços abertos.

#### Física da roupa 2D (Prime, em teste)

A roupa não é desenhada de novo: túnica, manto vermelho com barra
dourada, cabelo e corda com borlas balançam por transformação da
imagem inteira (balanço, giro, aperto lateral), com mola +
amortecimento por `dt`. O tecido chega depois do pé (fase
atrasada) e reage à aceleração e ao pouso. Clamp pequeno (±0,03)
para a imagem nunca distorcer: a roupa balança, o Jesus não
entorta. Na v1.7, a roupa balançava só com `sin(passo)`; no Prime,
ela tem inércia própria — por isso o movimento fica com peso,
estilo Assassin's Creed, sem parecer robótico.

#### Girar 360° sem fantasma (modelo 2D)

Girar a câmera mostra a vista mais perto (costas, perfil, frente,
três quartos espelhados para o outro lado). Entre uma vista e
outra, o corpo aperta de lado (até 0,78) e troca no meio do
caminho já apertado — sem mistura de duas vistas, sem fantasma.
No Prime, em teste: histerese de 0,08 rad na troca de vista,
para a vista não trocar a cada quadro quando a câmera para
exatamente no meio entre duas vistas.

### Personagens — modelo 3D (Prime, em teste, com base no código matriz)

Além da versão 2D guardada acima, o modelo 3D tem base no código
matriz do jogo — Pasta Jesus e Tela gamer. É o "3D" da matriz,
não um motor 3D: personagem articulado em 360° (costas, perfil,
frente, três quartos), câmera 360° em volta do jogador,
profundidade em camadas (longe mexe pouco, perto mexe mais) e
física como na matriz (andar, correr, pular, ajoelhar, levar à
boca, trabalhar, ensinar). Tudo em canvas 2D DPR 1, sem
Three.js, sem redesenhar a imagem do esboço por cima. Testado
no espaço Física do Jesus, com os dois modelos lado a lado.

**Honesto — pendência de fidelidade (28/12/2026):** o modelo 3D
Prime ainda é estilizado, em teste — no teste ele ficou simples
e cartunesco, com rosto redesenhado e cabelo/barba em blocos, e
ainda não é fotorrealista nem próximo a filme. A fidelidade
detalhe por detalhe depende da imagem do esboço (folha 360 da
Pasta Jesus): reconstruir o 3D a partir dessa imagem, sem
redesenhar por cima, é o próximo passo — não prometer que já
está fiel. O alvo visual continua sendo próximo a filme:
movimento natural e realista como em filme, luz e profundidade,
sem parecer desenho travado ou jogo simples.

### Sem sombra (David, 28/12/2026)

**Sem sombra embaixo do Jesus, em nenhum movimento** — nem parado,
nem andando, nem correndo, nem pulando, nem ajoelhando, nem
levando à boca, nem trabalhando, nem ensinando. Consequência
honesta: sem sombra, o pulo perde o sinal de altura que a
sombra dava; a altura continua visível pelo próprio corpo
subindo e pelo pouso com amasso. Se o David sentir falta do
sinal de altura, a volta da sombra é decisão dele, numa próxima
rodada — não volta sozinha.

### O que fica na Pasta Jesus e o que fica em Personagens

- **Pasta Jesus:** o jogo — botão, HUD, joystick, pause / Menu
  Cristão, descrição da missão, cronômetro, moedas, fala, câmera,
  profundidade, tamanho do personagem, mapa, cenário, vozes,
  esboço / foto aprovada e regra nova decidida com o David.
- **Personagens (esta seção):** o boneco — imagem fiel, proporção,
  roupa, física, movimentos, estados, vista 360 e física da
  roupa. Detalhe de personagem mora aqui, numa seção só; a Pasta
  Jesus e a Tela gamer só apontam para cá.
- **Tela gamer — personagem controlado:** o enquadramento e o
  modelo de tela (cantos, joystick, botões, pause, snapshot).
  Continua como está; o item "Personagem controlado" aponta para
  Personagens.

### O que NÃO muda neste Prime

- Não redesenha Jesus por cima da imagem. Não troca a imagem 360.
- Não duplica personagem. Não remove design, botão, HUD, joystick,
  pause ou Menu Cristão.
- Não muda missão, texto bíblico, voz, save, snapshot ou cache
  (SW `rede-crista-v141`, `VERSAO_ARQUIVOS_JOGOS=141` — versão
  só quando o David mandar subir).
- Não muda velocidade (6,2 / 10,5), `vy` (3,6), gravidade (7,5),
  zoom (0,6–1,7) ou joystick (132×132, knob 58, zona morta 0,12).
- Não troca canvas 2D DPR 1 por motor 3D. O modelo é 2D, e o 3D
  é o modelo com base no código matriz, ainda em teste.
- **Só a matriz nesta rodada (v1.8):** nenhum arquivo de código
  mudou e o patch de física do Prime não foi aplicado no jogo.
