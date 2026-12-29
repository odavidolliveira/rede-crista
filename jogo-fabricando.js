// ===== Ministerio de Jesus — Fabricando (v1.15) =====
// COPIA DIRETA do artefato Personagem Jesus Test v9 (combo top) —
// o modelo 3D que David e Bill fizeram aqui, SEM adaptar.
// Artefato: ~/workspace/space-versions/personagem-jesus-test/v9/tree/index.html
// (v9, 29/12/2026: cabelo cobrindo o topo, faixa em diagonal com drapeado,
// nariz reto — "Nao mexer nos movimentos do Prime").
// Motor: Three.js r186, o arquivo assets/three.min.js DO ARTEFATO
// (sha256 9ff3d7a095dfd46012bbb01c48589fa0158e264d16c5a9ae262819def898df1b),
// copiado para three-r186.min.js. NAO e a versao antiga do motor: o Fabricando
// adaptado (v1.11–v1.14) usava a versao antiga da cdnjs, sem CapsuleGeometry/MeshPhysicalMaterial,
// e por isso cor, cabelo e fisica mudaram. Aqui nada disso foi trocado.
// Efeito filme (copia direta, sem adaptar): ACESFilmicToneMapping,
// exposure 1.06, SRGBColorSpace, sol quente 0xffe2b0 (3.05), luz de
// preenchimento do ceu (HemisphereLight), luz de contorno fria,
// nevoeiro, ceu em degrade com sol e nuvens, vinheta suave.
// Sem sombra no chao (shadowMap.enabled=false) — regra do Prime.
// Fisica 3D do artefato (numeros DELE, nao os do Prime 2D):
// andar 2.6 / correr 5.4, gravidade 8.8, pulo vy 3.45, buffer 0.15 s,
// coyote 0.12 s, mistura dos estados taxa 4.6, joystick 132x132 knob 58
// zona morta 0.12, zoom 0.6–2.4 (v1.24: zoom mais perto para ver o rosto de perto), camera 360 com inercia.
// v1.29: hora dourada em Nazare (nevoa quente, sol mais quente, contorno dourado no Jesus; restaura ao sair).
// Cores do artefato (texturas desenhadas, nao constantes planas):
// tunica creme #f7efdb/#f2e7cd, manto vermelho em degrade
// #641a0e/#8a2a17/#9c3520 com barra dourada #cfa13c, cabelo castanho,
// pele #cb925f, corda #8a6434, ouro #d9a62e.
// O que e COPIA DIRETA (bloco marcado abaixo, byte a byte):
//   - o <script> do artefato (sha256 cdb0496e45700dfac3ba859cc2b0538e7498feed4412f5e706c193e040ece106)
//   - o HTML do corpo do artefato (sha256 3239902a349938a65ddcf6f2e763e286c02ea19371af5f72c9861ebdd9d52727)
//   - o CSS do artefato (sha256 dffced1d3aad9ec256d8c3465eea27724726b89c7aae5982aba464ff8ed7d86d), com UMA mudanca
//     mecanica: cada seletor ganhou o prefixo "#jfab-v15 " para o CSS
//     nao vazar para a pagina da plataforma (o artefato sozinho usa
//     html,body{...}); nenhuma declaracao (valor) mudou — conferido
//     por diff das declaracoes.
// O que e INTEGRACAO com a plataforma (FORA do bloco, nao e o modelo):
//   - carregar o three-r186.min.js local (nao a versao antiga da cdnjs);
//   - montar a tela fixa e injetar o DOM do artefato nela;
//   - fechar a sessao (cancelar o loop, remover ouvintes, descartar o
//     renderer), botao Sair voltando para a grade, salvar/restaurar a
//     posicao, tela cheia/deitado. Nada disso toca no modelo, na luz,
//     na cor, no cabelo ou na fisica.
// Mapa: o artefato tem campo verde limpo (ceu, morros, grama) — NAO
// tem o Mapa 1 do Fabricando adaptado (50 oliveiras, caminho de terra,
// 1 montanha). Copiar direto significa que o cenario e o do artefato.
// Prime original trancado intacto, sha256
// 764197c7e508e84108145ead99f64185dce72c917f9fadb036634dc5a2ef0fbe.
// v1.15 — PREPARADA, NAO PUBLICADA (ate subir).
// v1.23 — PREPARADA, NAO PUBLICADA (ate subir). Integracao v1.23
// (FORA do bloco do artefato): Mapa da Galileia como introducao —
// ao clicar na capa do jogo, o Fabricando abre e ja cai no mapa
// (tela deitada, mapa grande para arrastar); cada cidade carrega
// individual quando o David mandar construir. NAZARÉ PRONTA (29/12):
// primeira cidade jogável, 720 m, grama, colinas, barrancos, precipício,
// 3 estradas-mãe e céu azul — arquivo cidade-nazare.js (cópia do Prime),
// baixado SÓ ao entrar em Nazaré, sem pesar o jogo. Sem árvore, sem
// bicho, sem estrutura ainda.
// NITIDEZ v1.24 (29/12/2026, David — "você não colocou nitidez não, se
//   colocou não tem"): a v1.23 só mexeu em TEXTURA (íris 512) e por isso
//   não apareceu — medido: rosto ~75 px na tela a 3,95 m, íris ~7 px
//   (11 px no zoom 1,7). Textura 512 num disco de 7 px não aparece.
//   Nitidez REAL aqui é GEOMETRIA: íris 0,0119→0,0148 (+24%), branco do
//   olho maior, pálpebra mais aberta, nariz mais para fora, narina maior,
//   boca com linha 0,0020→0,0030, rosto 48x36→64x48 segmentos, pele da
//   cabeça com mapa+bump (antes era cor lisa), zoom máximo 1,7→2,4
//   (rosto ~180 px, íris ~19 px de perto). Cabelo, corpo, roupa e
//   movimentos NÃO mexidos.
// NITIDEZ DO BONECO (29/12/2026, David — "só nitidez agora"): o bloco
// do artefato DEIXOU de ser cópia byte a byte do v9, por ordem dele:
// só íris (512, mais estrias, anel mais nítido), pele da cabeça
// (roughness 0.50→0.44) e contraste das linhas de nariz/olho/boca.
// NADA de geometria do rosto, cabelo ou movimento foi mexido.
// Novo hash do bloco: 544ea89648a6541a24376d14b3ec9b6e81554a0784b0641241b94b4f7f5e0fd6.
// v1.24 — PREPARADA, NAO PUBLICADA (ate subir). 3 correcoes do David
// na captura: sem o painel de texto embaixo (so nome da cidade +
// Entrar, quando toca numa cidade); botao do topo so "Voltar";
// "Arraste para ver as cidades" centralizado de verdade no topo.
// Versao 166, cache v166.
// v1.24 — ANDAR NA GRAMA + NITIDEZ REAL (29/12/2026, tarde, David):
//   grama de Nazare reage ao passo (abre e volta) e ao pe (amassa
//   debaixo dele); andar na ladeira inclina o corpo e freia na subida;
//   nitidez REAL do rosto (geometria maior, nao so textura — a v1.23
//   so mexeu na textura da iris e nao apareceu; ver NITIDEZ v1.24).
// Topo, deitado, luz, cabelo e fisica NAO tocados; o modelo só mudou
// na nitidez do rosto (ver acima), por ordem do David.
// v1.24 — ASSASSIN'S CREED (29/12/2026, David, vídeo do primeiro AC,
// 2007, Altair): só acrescentar, sem pesar, sem árvore, sem bicho, sem
// estrutura nova. Câmera AC em poseCamera (perto ao andar, ampla ao
// correr, abrindo devagar ao girar parado, plano amplo no precipício,
// cena de diálogo na praça); andar discreto + energia/sincronização
// em passoFisica (o artefato já inclina o corpo e abre braços/pernas
// ao correr — nada de animação nova); ladeira íngreme mais devagar,
// empurrão suave e pouso na grama no wrapper de Nazaré (fora do
// artefato); luz de filme no chão de Nazaré (fonte Prime, cor por
// vértice); bússola + barra de sincronização no topo (fora do artefato);
// mapa da Galileia com o visual novo reaplicado em mgSvgMapa().
// Rosto, cabelo, corpo, roupa e céu azul NÃO mexidos.
// v1.29 — JUNTA TUDO NUM PACOTE SÓ (29/12/2026, David: "Publica"):
//   (1) mapa da pintura real do Mapa Bíblico v1.28 — a pintura vai
//   EMBUTIDA neste arquivo (data URI), não como mapa-biblico.jpg
//   separado: o conector GitHub só empurra texto (UTF-8) e rejeita
//   binário, então o JPG não subiria; o arquivo mapa-biblico.jpg
//   fica na pasta v129 como fonte, e trocar o href pelo arquivo é
//   1 linha quando ele for subido pela web.
//   (2) física da roupa e dos movimentos v1.27 (mola, mão, pé, comer
//   na boca, martelo, grama no pé que bateu — jogo + cidade-nazare.js);
//   (3) personagem 3D v1.28 (luz do sonho, cabelo na frente até o
//   peito, manto mais largo, MANTO_AZUL=false guardado);
//   (4) hora dourada v1.29 em Nazaré (névoa/sol/contorno quentes,
//   restaura ao sair); (5) Canguru corrigido; (6) zoom fora do site;
//   (7) Entrar na cidade; Nazaré, nitidez e câmera AC intactos.
//   Merge por 3 vias a partir da base v1.26 (b2d851c0): mapa + física
//   + personagem sem conflito fora do cabeçalho (só comentários).
//   Versão 171, cache rede-crista-v171.
// v1.28 — PINTURA REAL DO MAPA BÍBLICO (29/12/2026, David: "Mapa do
// ministério de Jesus deve ser com aquele visual"): o fundo do mapa
// agora é a pintura de verdade (mapa-biblico.jpg, 800x1000, a
// IMAGEM_MAPA do jogo-mapa.js, sha256 49a052b7…), não vetor imitado
// (a v1.25 desenhava a capa em SVG — o David chamou de rascunho).
// A pintura é retrato e o mapa é paisagem: ela entra inteira, sem
// esticar (440x550, x=205), com azul-marinho nas laterais, como um
// quadro. As 6 cidades que já têm pin pintado ficam EM CIMA do pin
// pintado (só a área de toque invisível — pin e nome são os da
// pintura, nada duplicado); as 4 que não estão na pintura ganham pin
// dourado + etiqueta azul-marinho no mesmo estilo. Cidades no MESMO
// ponto certo (px,py medidos na pintura). Versão 170, cache v170.
// v1.27 — FÍSICA DA ROUPA E DOS MOVIMENTOS (29/12/2026, David: "melhorar
//   a física da roupa e dos movimentos", "mão, orar, sentido, pé",
//   "caminhando, correndo", "mão comer", "mão martelo trabalhando",
//   "física do solo ao andar", "física da grama"):
//   Roupa com mola (saia, manga, manto com rajada): a roupa atrasa
//   atrás do corpo, passa dele ao parar e assenta — antes a saia era
//   só seno do tempo, sem memória. Mão com pulso de mola e dedos que
//   fecham por ação (orar junto, comer segurando o pão, trabalhar
//   segurando o martelo, ensinar aberta). Orar: mãos chegam devagar.
//   Sentido: UM giro só, com limite (mais devagar correndo), sem os
//   3 termos somados que podiam passar do alvo. Pé com rolagem
//   calcanhar→ponta e cadência com inércia. Comer: a mão sobe até a
//   BOCA e para nela — antes era 1,46 fixo, que sentado passava da
//   cabeça (defeito real, medido: boca = quadril+0,77). Martelo com
//   mola, estala na batida. Solo/grama: a grama abre no PÉ que bateu
//   (E ou D) e fica amassada debaixo do pé plantado, com volta em
//   balanço e vento com direção (Prime, cidade-nazare.js).
//   Nada de geometria, rosto, cabelo, mapa ou botão foi mexido.
//   Versão continua 169, cache v169 (a v127 já era 169).
// v1.28 — DESENHO PELAS IMAGENS (29/12/2026, David: "deixar ele desenho
// com base nas imagens que temos"). Referências, SÓ como referência,
// nunca coladas como personagem: esboço 360 (jesus-360-esboco.webp),
// sonho do Sermão do Monte (sonho-sermao-do-monte.jpg) e opção azul
// (jesus-azul-claro.webp) — cópias em v128-personagem-3d/referencias/.
// O que mudou, só no desenho: (1) LUZ DO SONHO — sol baixo dourado
// (hora dourada, como no Sermão do Monte) e contorno mais forte para
// a túnica branca se separar do céu; sem sombra no chão (regra do
// Prime). (2) CABELO NA FRENTE — 2 mechas longas de cada lado caindo
// até o peito, como no esboço 360 (vista da frente). (3) MANTO MAIS
// LARGO — faixa diagonal e cauda ~10% mais largas, como o manto
// vermelho do esboço. (4) OPÇÃO AZUL GUARDADA — MANTO_AZUL=false:
// o vermelho do esboço continua; mudando para true o manto vira
// azul-claro sem barra dourada, como na opção azul (só com ordem
// do David). Física, movimentos, mapa, zoom e cidades NÃO mexidos.
(function(){
'use strict';
var sessao=null;
var THREE_ARTEFATO_SHA='9ff3d7a095dfd46012bbb01c48589fa0158e264d16c5a9ae262819def898df1b';
var ARTEFATO_JS_SHA='cdb0496e45700dfac3ba859cc2b0538e7498feed4412f5e706c193e040ece106';

var CSS_ARTEFATO="  #jfab-v15 *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}\n  #jfab-v15, #jfab-v15{margin:0;height:100%;overflow:hidden;background:#9fd3ee;\n    font-family:ui-rounded,\"SF Pro Rounded\",system-ui,-apple-system,\"Segoe UI\",sans-serif;\n    color:#10243e;user-select:none;-webkit-user-select:none;touch-action:none}\n  #jfab-v15 canvas.cena{position:fixed;inset:0;width:100%;height:100%;display:block}\n  #jfab-v15 .vinheta{position:fixed;inset:0;pointer-events:none;z-index:2;\n    background:radial-gradient(ellipse at 50% 42%,transparent 58%,rgba(20,40,60,.20) 100%)}\n\n  /* pause apenas ❚❚ — Menu Cristão original */\n  #jfab-v15 #btnPause{position:fixed;z-index:8;cursor:pointer;border:0;padding:0;\n    top:calc(12px + env(safe-area-inset-top,0px));left:14px;width:56px;height:56px;border-radius:50%;\n    background:#fff;box-shadow:0 4px 16px rgba(20,40,70,.35);\n    display:flex;align-items:center;justify-content:center;gap:6px}\n  #jfab-v15 #btnPause i{display:block;width:7px;height:24px;border-radius:4px;background:#123a6d}\n  #jfab-v15 #btnPause:active{transform:scale(.94)}\n\n  /* Personagens: 2D guardado / 3D prime */\n  #jfab-v15 .topo{position:fixed;z-index:7;left:50%;transform:translateX(-50%);\n    top:calc(10px + env(safe-area-inset-top,0px));display:flex;flex-direction:column;\n    align-items:center;gap:7px;pointer-events:none;width:min(94vw,520px)}\n  #jfab-v15 .segmento{pointer-events:auto;display:flex;background:rgba(13,38,71,.88);border:2px solid #d9a62e;\n    border-radius:999px;padding:3px;box-shadow:0 5px 18px rgba(20,40,70,.35)}\n  #jfab-v15 .segmento span{display:block;border:0;cursor:pointer;font-family:inherit;font-weight:800;font-size:13px;\n    color:#dcebfb;background:transparent;border-radius:999px;padding:8px 15px;min-height:38px;white-space:nowrap}\n  #jfab-v15 .segmento span{background:linear-gradient(180deg,#f2c14e,#d9a62e);color:#3a2a05;border-radius:999px}\n  #jfab-v15 .estado{background:rgba(13,38,71,.78);color:#fdf6e9;border-radius:999px;padding:6px 15px;\n    font-size:13px;font-weight:700;box-shadow:0 3px 12px rgba(20,40,70,.3);white-space:nowrap;\n    max-width:94vw;overflow:hidden;text-overflow:ellipsis}\n  #jfab-v15 .estado b{color:#f2c14e}\n  #jfab-v15 .situacoes{pointer-events:auto;display:flex;gap:6px;flex-wrap:wrap;justify-content:center;max-width:100%}\n  #jfab-v15 .situacoes button{border:1.5px solid rgba(217,166,46,.85);cursor:pointer;font-family:inherit;\n    background:rgba(253,248,238,.92);color:#5c4630;font-weight:800;font-size:11.5px;\n    border-radius:999px;padding:7px 11px;min-height:34px;white-space:nowrap}\n  #jfab-v15 .situacoes button[aria-pressed=true]{background:#123a6d;color:#fdf6e9}\n\n  #jfab-v15 .dica{position:fixed;left:50%;transform:translateX(-50%);z-index:6;pointer-events:none;\n    bottom:calc(162px + max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)));\n    background:rgba(13,38,71,.62);color:#fdf6e9;font-size:12px;font-weight:600;text-align:center;\n    padding:7px 14px;border-radius:999px;max-width:92vw;transition:opacity .6s}\n  #jfab-v15 .dica.off{opacity:0}\n\n  /* joystick 132×132, knob 58 — padrão da matriz */\n  #jfab-v15 .controles{position:fixed;left:0;right:0;z-index:7;display:flex;align-items:flex-end;\n    justify-content:space-between;padding:0 16px;pointer-events:none;\n    bottom:calc(24px + max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)))}\n  #jfab-v15 .joy{width:132px;height:132px;border-radius:50%;pointer-events:auto;position:relative;flex:none;\n    background:radial-gradient(circle at 50% 42%,rgba(255,255,255,.30),rgba(18,58,109,.28) 74%);\n    border:2px solid rgba(255,255,255,.65);box-shadow:0 8px 24px rgba(20,40,70,.35);touch-action:none}\n  #jfab-v15 .joy .bola{position:absolute;left:50%;top:50%;width:58px;height:58px;border-radius:50%;\n    transform:translate(-50%,-50%);pointer-events:none;will-change:transform;\n    background:radial-gradient(circle at 38% 32%,#ffffff,#e8eef4 70%,#c3d2e2);\n    box-shadow:0 5px 14px rgba(20,40,70,.45);border:2px solid rgba(217,166,46,.55)}\n\n  /* botões no mesmo espaço 132×132 do joystick */\n  #jfab-v15 .botoes{position:relative;width:132px;height:132px;flex:none;pointer-events:none}\n  #jfab-v15 .btn{position:absolute;border-radius:50%;cursor:pointer;pointer-events:auto;padding:2px;\n    border:2.5px solid #d9a62e;background:radial-gradient(circle at 38% 30%,#1d559c,#123a6d 78%);\n    color:#fdf6e9;font-family:inherit;font-weight:800;line-height:1.05;\n    box-shadow:0 6px 16px rgba(20,40,70,.4);display:flex;flex-direction:column;\n    align-items:center;justify-content:center;gap:1px;touch-action:none}\n  #jfab-v15 .btn svg{width:26px;height:26px;fill:none;stroke:#f2c14e;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}\n  #jfab-v15 .btn:active{transform:scale(.93)}\n  #jfab-v15 .btn.ativo{outline:3px solid #fff;outline-offset:2px;filter:brightness(1.25)}\n  #jfab-v15 #btnAcao{width:70px;height:70px;left:0;top:0;font-size:12.5px}\n  #jfab-v15 #btnOrar{width:52px;height:52px;right:0;top:0;font-size:10.5px}\n  #jfab-v15 #btnOrar svg{width:19px;height:19px}\n  #jfab-v15 #btnCorrer{width:52px;height:52px;left:0;bottom:0;font-size:10px}\n  #jfab-v15 #btnCorrer svg{width:19px;height:19px}\n  #jfab-v15 #btnPular{width:70px;height:70px;right:0;bottom:0;font-size:12.5px}\n\n  /* Menu Cristão original */\n  #jfab-v15 .veu{position:fixed;inset:0;z-index:20;background:rgba(8,24,46,.55);display:none;\n    align-items:center;justify-content:center;padding:18px}\n  #jfab-v15 .veu.aberto{display:flex}\n  #jfab-v15 .menu{background:linear-gradient(180deg,#143d73,#0d2a52);border:2px solid #d9a62e;border-radius:22px;\n    width:min(92vw,340px);max-height:92dvh;overflow:auto;padding:20px 18px 16px;color:#fdf6e9;\n    box-shadow:0 18px 50px rgba(0,0,0,.45);text-align:center}\n  #jfab-v15 .menu h2{margin:0 0 2px;font-size:21px;letter-spacing:.3px}\n  #jfab-v15 .menu p{margin:0 0 14px;font-size:12.5px;opacity:.85}\n  #jfab-v15 .menu .item{display:flex;align-items:center;gap:11px;width:100%;text-align:left;cursor:pointer;\n    border:1.5px solid rgba(217,166,46,.5);background:rgba(255,255,255,.07);color:#fdf6e9;\n    font-family:inherit;font-weight:800;font-size:15.5px;border-radius:14px;\n    padding:13px 15px;margin:0 0 9px;min-height:52px}\n  #jfab-v15 .menu .item svg{width:22px;height:22px;flex:none;fill:none;stroke:#f2c14e;stroke-width:2;\n    stroke-linecap:round;stroke-linejoin:round}\n  #jfab-v15 .menu .item.dourado{background:linear-gradient(180deg,#f2c14e,#d9a62e);color:#3a2a05;border-color:#f2c14e}\n  #jfab-v15 .menu .item.dourado svg{stroke:#3a2a05}\n  #jfab-v15 .menu .item.sair{opacity:.85}\n  #jfab-v15 .menu .nota{font-size:12.5px;line-height:1.5;background:rgba(255,255,255,.08);\n    border-radius:12px;padding:11px 13px;margin:2px 0 10px;text-align:left;display:none}\n  #jfab-v15 .menu .nota.visivel{display:block}\n  #jfab-v15 .menu .regras{text-align:left;font-size:13.5px;line-height:1.65;display:none}\n  #jfab-v15 .menu .regras.visivel{display:block}\n  #jfab-v15 .menu .regras b{color:#f2c14e}\n  #jfab-v15 #erro{position:fixed;inset:auto 12px 12px 12px;z-index:50;display:none;background:#7c1d12;color:#fff;\n    border-radius:14px;padding:13px 16px;font-size:13.5px;line-height:1.45}\n  @media (max-width:560px){\n    #jfab-v15 .topo{left:0;transform:none;width:100%;padding-left:76px;padding-right:8px;align-items:center}\n    #jfab-v15 .segmento span{font-size:11.5px;padding:8px 10px}\n    #jfab-v15 .situacoes button{font-size:11px;padding:7px 9px}\n    #jfab-v15 .dica{display:none}\n  }\n  @media (prefers-reduced-motion:reduce){#jfab-v15 .dica{transition:none}}\n";
var HTML_ARTEFATO="<canvas id=\"gl\" class=\"cena\" aria-label=\"Personagem Jesus Test em Full HD, boneco articulado em campo verde, câmera 360 graus\"></canvas>\n<div class=\"vinheta\"></div>\n\n<button id=\"btnPause\" aria-label=\"Pausar — abrir o Menu Cristão\"><i></i><i></i></button>\n\n<div class=\"topo\">\n  <div class=\"estado\" id=\"estado\"><b>Parado, respirando</b></div>\n  <div class=\"situacoes\" role=\"group\" aria-label=\"Situação para o botão Ação\">\n    <button data-situacao=\"campo\" aria-pressed=\"true\">Campo</button>\n    <button data-situacao=\"mesa\" aria-pressed=\"false\">Mesa</button>\n    <button data-situacao=\"bancada\" aria-pressed=\"false\">Bancada</button>\n    <button id=\"btnAgachar\" aria-pressed=\"false\">Agachar</button>\n  </div>\n</div>\n\n<div class=\"dica\" id=\"dica\">Arrastar gira 360° · pinça aproxima/afasta · joystick anda em relação à câmera</div>\n\n<div class=\"controles\">\n  <div class=\"joy\" id=\"joy\" role=\"slider\" aria-label=\"Joystick para andar\" aria-valuemin=\"-1\" aria-valuemax=\"1\" aria-valuenow=\"0\" tabindex=\"0\">\n    <div class=\"bola\" id=\"joyBola\"></div>\n  </div>\n  <div class=\"botoes\">\n    <button class=\"btn\" id=\"btnAcao\" aria-pressed=\"false\">\n      <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 6c-2-1.6-4.7-2-8-2v14c3.3 0 6 .4 8 2 2-1.6 4.7-2 8-2V4c-3.3 0-6 .4-8 2z\"/><path d=\"M12 6v14\"/></svg>\n      <span id=\"acaoRotulo\">Ação</span></button>\n    <button class=\"btn\" id=\"btnOrar\" aria-pressed=\"false\">\n      <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 3v13\"/><path d=\"M12 16c-3.5 0-6-2.4-6-6V5l3 3 3-4 3 4 3-3v5c0 3.6-2.5 6-6 6z\"/><path d=\"M8 21h8\"/></svg>\n      <span>Orar</span></button>\n    <button class=\"btn\" id=\"btnCorrer\" aria-pressed=\"false\">\n      <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 6l5 6-5 6M11 6l5 6-5 6M18 6l3 6-3 6\"/></svg>\n      <span>Correr</span></button>\n    <button class=\"btn\" id=\"btnPular\">\n      <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 20V6M5 12l7-7 7 7\"/></svg>\n      <span>Pular</span></button>\n  </div>\n</div>\n\n<div class=\"veu\" id=\"veu\">\n  <div class=\"menu\" role=\"dialog\" aria-label=\"Menu Cristão\">\n    <h2>Menu Cristão</h2>\n    <p>Ministério de Jesus · Personagem Jesus Test · em teste, fora da matriz</p>\n    <div id=\"menuItens\">\n      <button class=\"item dourado\" id=\"mContinuar\">\n        <svg viewBox=\"0 0 24 24\"><path d=\"M7 4l13 8-13 8z\"/></svg>Continuar</button>\n      <button class=\"item\" id=\"mRegras\">\n        <svg viewBox=\"0 0 24 24\"><path d=\"M12 6c-2-1.6-4.7-2-8-2v14c3.3 0 6 .4 8 2 2-1.6 4.7-2 8-2V4c-3.3 0-6 .4-8 2z\"/><path d=\"M12 6v14\"/></svg>Regras</button>\n      <button class=\"item\" id=\"mSalvar\">\n        <svg viewBox=\"0 0 24 24\"><path d=\"M5 3h11l3 3v15H5z\"/><path d=\"M8 3v5h7V3M8 21v-7h8v7\"/></svg>Salvar</button>\n      <button class=\"item\" id=\"mAvise\">\n        <svg viewBox=\"0 0 24 24\"><path d=\"M4 5h16v11H9l-5 4z\"/></svg>Avise o criador</button>\n      <button class=\"item sair\" id=\"mSair\">\n        <svg viewBox=\"0 0 24 24\"><path d=\"M15 4h5v16h-5M10 8l-4 4 4 4M6 12h11\"/></svg>Sair</button>\n    </div>\n    <div class=\"nota\" id=\"menuNota\"></div>\n    <div class=\"regras\" id=\"menuRegras\">\n      <p><b>Andar</b> no joystick 132×132, em relação à câmera. <b>Correr</b> segurando o botão.\n      <b>Pular</b> no botão ou Espaço. <b>Orar</b> ajoelha. <b>Ação</b> faz o necessário na situação:\n      no campo ensina de braços abertos, na mesa leva o item à boca, na bancada trabalha de carpinteiro.</p>\n      <p>Arrastar o dedo gira a câmera 360° em volta dele; pinça de dois dedos aproxima e afasta.\n      Teclado: WASD/setas, Shift corre, E ação, O orar, G agachar, C à boca, T trabalhar.</p>\n      <p>Boneco reconstruído a partir do Prime, em Full HD, ainda em teste.\n      Só entra na matriz depois de apurar, testar e o criador decidir.</p>\n      <button class=\"item dourado\" id=\"mVoltar\">\n        <svg viewBox=\"0 0 24 24\"><path d=\"M15 5l-7 7 7 7\"/></svg>Voltar</button>\n    </div>\n  </div>\n</div>\n<div id=\"erro\" role=\"alert\"></div>\n";

function el(tag,classe,texto){
 var e=document.createElement(tag);
 if(classe)e.className=classe;
 if(texto!=null)e.textContent=texto;
 return e;
}
function urlBaseScript(){
 var scripts=document.getElementsByTagName('script');
 for(var i=scripts.length-1;i>=0;i--){
  var s=scripts[i].src||'';
  if(s.indexOf('jogo-fabricando.js')>=0){
   var limpo=s.split('?')[0].split('#')[0];
   return limpo.slice(0,limpo.lastIndexOf('/')+1);
  }
 }
 return '';
}
function carregarThree186(cb,erro){
 if(window.THREE&&window.THREE.REVISION==='186'){cb();return;}
 var feito=false;
 var s=document.createElement('script');
 s.src=urlBaseScript()+'three-r186.min.js';s.async=true;
 s.onload=function(){if(!feito){feito=true;
  (window.THREE&&window.THREE.REVISION==='186')?cb():erro();}};
 s.onerror=function(){if(!feito){feito=true;erro();}};
 document.head.appendChild(s);
 setTimeout(function(){if(!feito){feito=true;erro();}},20000);
}

function iniciarJogoFabricando(container,callbacks){
 callbacks=callbacks||{};
 if(sessao&&sessao.fechar)sessao.fechar(true);
 var tela=el('div');
 tela.id='jfab-v15';
 tela.style.cssText='position:fixed;inset:0;z-index:999;overflow:hidden;background:#9fd3ee;touch-action:none;-webkit-tap-highlight-color:transparent';
 document.body.appendChild(tela);
 var carregando=el('div',null,'Carregando o modelo 3D…');
 carregando.style.cssText='position:absolute;inset:0;display:flex;flex-direction:column;gap:10px;align-items:center;justify-content:center;background:linear-gradient(#5ea9e6,#bfe3ff 55%,#8fbf6a);color:#08305e;font-weight:800;text-align:center;padding:20px;z-index:30';
 tela.appendChild(carregando);

 var S={tela:tela,carregando:carregando,callbacks:callbacks,fechado:false,
  restaurar:(callbacks&&callbacks.restaurarEstado)||null,raf:0,rafOriginal:null,
  ouvintes:[],intervalo:0,renderer:null,aoTeclaBaixo:null};
 sessao=S;

 function tentarDeitado(){
  try{
   var p=tela.requestFullscreen&&tela.requestFullscreen();
   var travar=function(){try{
    if(screen.orientation&&screen.orientation.lock)
     screen.orientation.lock('landscape').catch(function(){});
   }catch(e){}};
   if(p&&p.then)p.then(travar).catch(function(){});else travar();
  }catch(e){}
 }
 S.tentarDeitado=tentarDeitado;
 // Deitado pedido ja aqui, ainda dentro do toque que abriu o
 // jogo: depois do carregamento assincrono o gesto se perde e o
 // Chrome recusa o fullscreen, abrindo em pe (relato 29/12/2026).
 tentarDeitado();
 // Se mesmo assim abrir em pe (volta sem toque), o primeiro toque
 // na tela tenta de novo e aparece o botao de voltar deitado.
 var virar=el('button',null,'Toque para voltar deitado');
 virar.type='button';
 virar.style.cssText='position:absolute;left:50%;top:18%;transform:translateX(-50%);'
  +'z-index:25;display:none;border:2px solid #d9a62e;border-radius:999px;'
  +'background:rgba(13,38,71,.9);color:#fdf6e9;font:800 15px system-ui;'
  +'padding:12px 20px;cursor:pointer';
 virar.addEventListener('click',function(){tentarDeitado();});
 tela.appendChild(virar);S.virar=virar;
 function conferirDeitado(){
  if(S.fechado)return;
  virar.style.display=(window.innerHeight>window.innerWidth)?'block':'none';
 }
 S.conferirDeitado=conferirDeitado;
 ['resize','orientationchange','fullscreenchange'].forEach(function(t){
  window.addEventListener(t,conferirDeitado);
  S.ouvintes.push({alvo:window,tipo:t,fn:conferirDeitado});
 });
 document.addEventListener('visibilitychange',conferirDeitado);
 S.ouvintes.push({alvo:document,tipo:'visibilitychange',fn:conferirDeitado});
 tela.addEventListener('pointerdown',function(){
  if(window.innerHeight>window.innerWidth)tentarDeitado();
 });
 setTimeout(conferirDeitado,600);

 function salvarSnapshot(){
  try{
   if(!S.estadoJogo)return;
   var E=S.estadoJogo;
   localStorage.setItem('rc_jogo_em_andamento',JSON.stringify({
    jogo:'fabricando',fase:0,salvoEm:Date.now(),
    estado:{x:E.x,z:E.z,dir:E.dir,camYaw:E.camYaw,camPitch:E.camPitch,camZoom:E.camZoom}}));
   if(typeof window.marcarJogoAberto==='function')
    window.marcarJogoAberto('fabricando');
  }catch(e){}
 }
 S.salvarSnapshot=salvarSnapshot;

 function fechar(silencioso){
  if(S.fechado)return;S.fechado=true;
  if(S.intervalo)clearInterval(S.intervalo);
  if(S.intervaloAC)clearInterval(S.intervaloAC); /* v1.24 teste: bússola não ficava rodando depois de sair */
  if(S.raf)try{cancelAnimationFrame(S.raf);}catch(e){}
  if(S.rafOriginal)window.requestAnimationFrame=S.rafOriginal;
  S.ouvintes.forEach(function(o){
   try{o.alvo.removeEventListener(o.tipo,o.fn,o.opt);}catch(e){}
  });
  try{
   if(screen.orientation&&screen.orientation.unlock)
    screen.orientation.unlock();
  }catch(e){}
  try{
   if(document.fullscreenElement)document.exitFullscreen().catch(function(){});
  }catch(e){}
  if(S.renderer){try{S.renderer.dispose();}catch(e){}}
  tela.remove();
  if(sessao===S)sessao=null;
  if(!silencioso){
   try{localStorage.removeItem('rc_jogo_em_andamento');}catch(e){}
   if(callbacks.aoSair)callbacks.aoSair();
  }
 }
 S.fechar=fechar;

 carregarThree186(function(){
  if(S.fechado)return;
  try{executarArtefato(S);}
  catch(e){carregando.textContent='Não consegui montar o modelo 3D neste aparelho.';}
 },function(){
  if(S.fechado)return;
  carregando.textContent='Não carregou o motor 3D (Three.js r186). Confira a internet e tente de novo.';
 });
 return {fechar:function(){fechar(false);},
  estado:function(){return S.estadoJogo?{x:S.estadoJogo.x,z:S.estadoJogo.z}:null;}};
}

function executarArtefato(S){
 var tela=S.tela;
 var estilo=el('style');estilo.textContent=CSS_ARTEFATO;tela.appendChild(estilo);
 // Topo pedido pelo David (29/12/2026): sem o balao amarelo do
 // titulo; os botoes de teste (Campo/Mesa/Bancada/Agachar) sobem
 // para o lugar dele e o estado ("Ajoelhado, orando") fica bem no
 // cantinho superior direito, pequeno e longe dos botoes.
 // O estado sai de dentro do .topo: o .topo tem transform, e isso
 // prendia o position:fixed do estado ao bloco central dos botoes
 // (era o "aqui nao" da foto de 29/12/2026, estado colado no
 // Agachar). Fora do .topo, o fixed vale para a tela inteira.
 var estiloTopo=el('style');
 estiloTopo.textContent='#jfab-v15 .topo{top:calc(12px + env(safe-area-inset-top,0px))}'
  +'#jfab-v15 .estado{position:fixed;z-index:7;pointer-events:none;'
  +'top:calc(10px + env(safe-area-inset-top,0px));'
  +'right:calc(10px + env(safe-area-inset-right,0px));'
  +'font-size:11.5px;padding:5px 11px;max-width:42vw}';
 tela.appendChild(estiloTopo);
 var corpo=el('div');corpo.innerHTML=HTML_ARTEFATO;tela.appendChild(corpo);
 var elEstadoTopo=corpo.querySelector('.estado');
 if(elEstadoTopo)corpo.appendChild(elEstadoTopo);
 // Shim de sessao: registra o loop e os ouvintes de janela/documento
 // do artefato para poder parar tudo ao fechar. Nao toca no artefato.
 S.rafOriginal=window.requestAnimationFrame;
 window.requestAnimationFrame=function(cb){
  var id=S.rafOriginal.call(window,cb);S.raf=id;return id;
 };
 var addWin=window.addEventListener,addDoc=document.addEventListener;
 window.addEventListener=function(tipo,fn,opt){
  S.ouvintes.push({alvo:window,tipo:tipo,fn:fn,opt:opt});
  return addWin.call(window,tipo,fn,opt);
 };
 document.addEventListener=function(tipo,fn,opt){
  S.ouvintes.push({alvo:document,tipo:tipo,fn:fn,opt:opt});
  return addDoc.call(document,tipo,fn,opt);
 };
 try{

// ===== INICIO — COPIA DIRETA DO ARTEFATO Personagem Jesus Test v9 =====
// (script de ~/workspace/space-versions/personagem-jesus-test/v9/tree/index.html,
// linhas 186–2094, sem nenhuma alteracao. sha256 cdb0496e45700dfac3ba859cc2b0538e7498feed4412f5e706c193e040ece106)
"use strict";
window.addEventListener('error', function(e){
  var el=document.getElementById('erro');
  el.style.display='block';
  el.textContent='Algo travou no modelo: '+(e.message||'erro desconhecido')+'. Recarregue para testar de novo.';
});
function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
function lerp(a,b,t){return a+(b-a)*t;}
function suave(t){t=clamp(t,0,1);return t*t*(3-2*t);}
function aproxima(atual,alvo,taxa,dt){return atual+(alvo-atual)*(1-Math.exp(-taxa*dt));}
function anguloCurto(a){while(a>Math.PI)a-=Math.PI*2;while(a<-Math.PI)a+=Math.PI*2;return a;}

/* ================= estado / física (matriz: tudo por dt) ================= */
var J={
  x:0,z:0,vx:0,vz:0, altura:0,vy:0, dir:0.35, fase:0, tempo:0,
  acao:null, tempoAcao:0, amasso:0, coyote:0, bufferPulo:0,
  pesos:{orar:0,comer:0,trabalhar:0,ensinar:0,agachar:0},cadencia:0,giroVel:0,velAnt:0,ultimoPasso:null,pePlanta:null,inclinacaoCurva:0
};
var entrada={jx:0,jy:0,correr:false};
var energia=100,correrBloqueado=false; /* v1.24 AC: sincronização — correr gasta, andar/parado repõe */
var teclas={};
var pausado=false, modo='3d', situacao='campo';
var propPos={x:0,z:1.0,dir:0};           /* mesa/bancada da situação */
var camera={yaw:0.55,pitch:0.16,zoom:1,yawVel:0,pitchVel:0,tx:0,tz:0,ty:0.95,distAC:3.95};
var VEL_ANDAR=2.6, VEL_CORRER=5.4, GRAVIDADE=8.8, VY_PULO=3.45;

function velocidade(){return Math.hypot(J.vx,J.vz);}
function definirAcao(a){
  if(J.altura>0)return;
  J.acao=(J.acao===a)?null:a; J.tempoAcao=0; atualizarBotoes();
}
function pular(){
  if(pausado)return;
  if(J.altura===0||J.coyote>0){
    J.acao=null; J.vy=VY_PULO; J.altura=Math.max(J.altura,0.001);
    J.coyote=0; J.bufferPulo=0; poeira(10,0.7); atualizarBotoes();
  }else J.bufferPulo=0.15;
}
function acaoNecessaria(){
  if(situacao==='mesa'&&Math.hypot(J.x-propPos.x,J.z-propPos.z)<1.7)return'comer';
  if(situacao==='bancada'&&Math.hypot(J.x-propPos.x,J.z-propPos.z)<1.7)return'trabalhar';
  return'ensinar';
}
function executarAcao(){definirAcao(acaoNecessaria());}
function atualizarBotoes(){
  var nec=acaoNecessaria();
  document.getElementById('acaoRotulo').textContent=
    nec==='comer'?'Comer':(nec==='trabalhar'?'Trabalhar':'Ação');
  document.getElementById('btnAcao').classList.toggle('ativo',!!J.acao&&J.acao!=='orar');
  document.getElementById('btnAcao').setAttribute('aria-pressed',!!J.acao&&J.acao!=='orar');
  document.getElementById('btnOrar').classList.toggle('ativo',J.acao==='orar');
  var bAg=document.getElementById('btnAgachar');
  if(bAg){bAg.setAttribute('aria-pressed',J.acao==='agachar');}
  document.getElementById('btnOrar').setAttribute('aria-pressed',J.acao==='orar');
  document.getElementById('btnCorrer').classList.toggle('ativo',entrada.correr);
  document.getElementById('btnCorrer').setAttribute('aria-pressed',entrada.correr);
}
function selecionarSituacao(s){
  situacao=s;
  var botoes=document.querySelectorAll('.situacoes button[data-situacao]');
  for(var i=0;i<botoes.length;i++)
    botoes[i].setAttribute('aria-pressed',botoes[i].dataset.situacao===s);
  /* mesa/bancada entra na frente dele, na situação de teste */
  propPos.x=J.x+Math.sin(J.dir)*0.95; propPos.z=J.z+Math.cos(J.dir)*0.95; propPos.dir=J.dir;
  if(J.acao&&J.acao!=='orar'&&J.acao!==acaoNecessaria())J.acao=null;
  atualizarProp(); atualizarBotoes();
}
var botoesSit=document.querySelectorAll('.situacoes button[data-situacao]');
for(var bs=0;bs<botoesSit.length;bs++)(function(b){
  b.addEventListener('click',function(){selecionarSituacao(b.dataset.situacao);});
})(botoesSit[bs]);

function passoFisica(dt){
  J.tempo+=dt;
  var jx=entrada.jx, jy=entrada.jy;
  if(teclas['ArrowLeft']||teclas['a'])jx-=1;
  if(teclas['ArrowRight']||teclas['d'])jx+=1;
  if(teclas['ArrowUp']||teclas['w'])jy-=1;
  if(teclas['ArrowDown']||teclas['s'])jy+=1;
  var mag=Math.hypot(jx,jy);
  if(mag>1){jx/=mag;jy/=mag;mag=1;}
  if(mag>0.25&&J.acao){J.acao=null;atualizarBotoes();}
  if(energia<=0)correrBloqueado=true;
  if(energia>25)correrBloqueado=false;
  var correndo=(entrada.correr||teclas['Shift'])&&!correrBloqueado;
  var alvoX=0,alvoZ=0;
  if(!J.acao&&mag>0.01){
    var fx=-Math.sin(camera.yaw),fz=-Math.cos(camera.yaw);   /* para onde a câmera olha */
    var rx=Math.cos(camera.yaw),rz=-Math.sin(camera.yaw);    /* direita da tela */
    var dx=fx*(-jy)+rx*jx, dz=fz*(-jy)+rz*jx;
    var d=Math.hypot(dx,dz)||1;
    var vel=(correndo?VEL_CORRER:VEL_ANDAR)*mag;
    if(!correndo&&mag>0.01&&mag<0.4)vel*=0.85; /* v1.24 AC: andar discreto — passo curto, corpo contido */
    alvoX=dx/d*vel; alvoZ=dz/d*vel;
    var dirAlvo=Math.atan2(dx,dz);
    var giro=anguloCurto(dirAlvo-J.dir);
    /* v1.27 — sentido: UM giro só, com limite de velocidade de giro
       (mais devagar correndo, como no AC) e sem os 3 termos somados
       da v1.24, que podiam passar do alvo e balançar o corpo. */
    var giroMax=lerp(7.5,3.8,clamp(velocidade()/VEL_CORRER,0,1));
    var giroPasso=clamp(giro,-giroMax*dt,giroMax*dt);
    J.dir+=giroPasso;
    J.giroVel=aproxima(J.giroVel,giroPasso/Math.max(dt,0.001),6,dt);
    J.inclinacaoCurva=clamp(-J.giroVel*velocidade()*0.055,-0.18,0.18);
  }
  var taxa=J.acao?10:((Math.hypot(alvoX,alvoZ)>velocidade())?4.4:6.2); /* v1.27 — peso/inércia: arrancar custa mais (4.4), parar também não é instantâneo (6.2) */
  J.vx+=(alvoX-J.vx)*(1-Math.exp(-taxa*dt));
  J.vz+=(alvoZ-J.vz)*(1-Math.exp(-taxa*dt));
  if(mag<0.01&&velocidade()<0.02){J.vx=0;J.vz=0;}
  J.x+=J.vx*dt; J.z+=J.vz*dt;
  var vel=velocidade();
  /* v1.24 AC — sincronização/energia: correr gasta, andar/parado repõe. */
  if(correndo&&vel>1)energia=Math.max(0,energia-6*dt);
  else energia=Math.min(100,energia+9*dt);
  /* v1.27 — cadência com inércia: a frequência do passo não segue a
     velocidade na hora; ela persegue o alvo devagar (2,2/s), como
     perna de verdade ao arrancar e ao parar. */
  var passada=vel>VEL_ANDAR*1.25?1.08:0.68;
  var cadAlvo=(J.altura===0&&vel>0.08)?Math.PI*vel/passada:0;
  J.cadencia=aproxima(J.cadencia,cadAlvo,2.2,dt);
  if(J.altura===0&&vel>0.08){
    var antes=Math.floor(J.fase/Math.PI);
    J.fase+=J.cadencia*dt;
    if(Math.floor(J.fase/Math.PI)!==antes&&vel>1.4){
      poeira(correndo?3:2,correndo?0.7:0.4);
      /* pé que bateu no chão, na posição dele (não no centro do corpo):
         o solo/grama reage onde o pé pisou, com a força do passo. */
      var peBat=Math.floor(J.fase/Math.PI)%2===0?'D':'E';
      var sDB=Math.sin(J.dir),cDB=Math.cos(J.dir);
      var avB=Math.sin(J.fase)*0.33;
      var latB=(peBat==='D'?0.115:-0.115);
      J.ultimoPasso={x:J.x+sDB*avB+cDB*latB,z:J.z+cDB*avB-sDB*latB,
        forca:correndo?1:0.65,pe:peBat,t:J.tempo};
    }
  }
  if(J.bufferPulo>0)J.bufferPulo-=dt;
  if(J.altura>0||J.vy>0){
    J.altura+=J.vy*dt; J.vy-=GRAVIDADE*dt; J.coyote=0;
    if(J.altura<=0){
      J.altura=0;J.vy=0;J.amasso=1;poeira(12,0.85);
      if(J.bufferPulo>0)pular();
    }
  }else J.coyote=0.12;
  J.amasso=Math.max(0,J.amasso-dt/0.17);
  var nomes=['orar','comer','trabalhar','ensinar','agachar'];
  for(var i=0;i<nomes.length;i++)
    J.pesos[nomes[i]]=aproxima(J.pesos[nomes[i]],J.acao===nomes[i]?1:0,4.6,dt);
  if(J.acao)J.tempoAcao+=dt;
  if(J.acao==='trabalhar'&&J.pesos.trabalhar>0.7){
    var batida=Math.floor(J.tempoAcao/0.82);
    if(batida!==passoFisica._batida){passoFisica._batida=batida;if(J.tempoAcao>0.45)serragem();}
  }
  if(J.acao==='orar'&&J.pesos.orar>0.7)luzOrar(dt);
  atualizarEstado(vel,correndo);
}
var elEstado=document.getElementById('estado'), ultimoEstado='';
function atualizarEstado(vel,correndo){
  var nome;
  if(J.altura>0)nome=J.vy>0?'Pulando — subindo':'Pulando — caindo';
  else if(J.acao==='orar')nome='Ajoelhado, orando';
  else if(J.acao==='comer')nome='Sentado, levando o item à boca';
  else if(J.acao==='trabalhar')nome='Trabalhando de carpinteiro';
  else if(J.acao==='ensinar')nome='Ensinando, braços abertos';
  else if(J.acao==='agachar')nome='Agachado, joelhos dobrados';
  else if(vel>VEL_ANDAR*1.25)nome='Correndo';
  else if(vel>0.15)nome='Andando, perna a perna';
  else nome='Parado, respirando';
  if(nome!==ultimoEstado){
    ultimoEstado=nome;
    elEstado.innerHTML='<b>'+nome+'</b>';
  }
}
/* ================= controles da matriz ================= */
var dica=document.getElementById('dica');
function escondeDica(){dica.classList.add('off');}
setTimeout(escondeDica,9000);

/* joystick 132/58, zona morta 0,12 reescalada, nunca preso */
var joy=document.getElementById('joy'),joyBola=document.getElementById('joyBola');
var joyId=null,joyCx=0,joyCy=0,joyMax=52;
function joySoltar(){
  joyId=null;entrada.jx=0;entrada.jy=0;
  joyBola.style.transform='translate(-50%,-50%)';
  joy.setAttribute('aria-valuenow','0');
}
function joyMover(e){
  var dx=e.clientX-joyCx,dy=e.clientY-joyCy;
  var d=Math.hypot(dx,dy);
  if(d>joyMax){dx*=joyMax/d;dy*=joyMax/d;d=joyMax;}
  joyBola.style.transform='translate(calc(-50% + '+dx+'px), calc(-50% + '+dy+'px))';
  var nx=dx/joyMax,ny=dy/joyMax,m=Math.hypot(nx,ny);
  if(m<0.12){entrada.jx=0;entrada.jy=0;}
  else{var esc=((m-0.12)/0.88)/m;entrada.jx=nx*esc;entrada.jy=ny*esc;}
  joy.setAttribute('aria-valuenow',entrada.jx.toFixed(2));
}
joy.addEventListener('pointerdown',function(e){
  if(joyId!==null||pausado)return;escondeDica();
  var r=joy.getBoundingClientRect();
  joyCx=r.left+r.width/2;joyCy=r.top+r.height/2;joyMax=r.width/2-14;
  joyId=e.pointerId;try{joy.setPointerCapture(joyId);}catch(err){}
  joyMover(e);e.preventDefault();
});
joy.addEventListener('pointermove',function(e){if(e.pointerId===joyId)joyMover(e);});
function joyFim(e){if(e.pointerId===joyId)joySoltar();}
joy.addEventListener('pointerup',joyFim);
joy.addEventListener('pointercancel',joyFim);
joy.addEventListener('lostpointercapture',joyFim);

/* botões Ação / Orar / Correr (segurado) / Pular */
function botaoToque(id,fn){
  var el=document.getElementById(id),ultimoToque=0;
  function dispara(e){
    e.preventDefault();
    var agora=Date.now();
    if(pausado||agora-ultimoToque<650)return; /* um toque, uma ação */
    ultimoToque=agora;escondeDica();fn();
  }
  el.addEventListener('pointerdown',dispara);
  el.addEventListener('click',dispara);
}
botaoToque('btnAcao',executarAcao);
botaoToque('btnOrar',function(){definirAcao('orar');});
botaoToque('btnAgachar',function(){definirAcao('agachar');});
botaoToque('btnPular',pular);
var btnCorrer=document.getElementById('btnCorrer'),correrId=null;
btnCorrer.addEventListener('pointerdown',function(e){
  if(pausado||correrId!==null)return;escondeDica();
  correrId=e.pointerId;entrada.correr=true;atualizarBotoes();
  try{btnCorrer.setPointerCapture(correrId);}catch(err){}
  e.preventDefault();
});
function correrSoltar(e){
  if(e&&e.pointerId!==correrId)return;
  correrId=null;entrada.correr=false;atualizarBotoes();
}
btnCorrer.addEventListener('pointerup',correrSoltar);
btnCorrer.addEventListener('pointercancel',correrSoltar);
btnCorrer.addEventListener('lostpointercapture',correrSoltar);

/* câmera: 1 dedo gira 360°, 2 dedos pinça (zoom 0,6–2,4), roda do mouse */
var ponteiros={},pincaDist=0;
function ligaCamera(el){
  el.addEventListener('pointerdown',function(e){
    if(pausado)return;escondeDica();
    ponteiros[e.pointerId]={x:e.clientX,y:e.clientY};
    try{el.setPointerCapture(e.pointerId);}catch(err){}
    var ids=Object.keys(ponteiros);
    if(ids.length===2){
      var a=ponteiros[ids[0]],b=ponteiros[ids[1]];
      pincaDist=Math.hypot(a.x-b.x,a.y-b.y);
    }
    camera.yawVel=0;camera.pitchVel=0;
  });
  el.addEventListener('pointermove',function(e){
    var p=ponteiros[e.pointerId];if(!p)return;
    var dx=e.clientX-p.x,dy=e.clientY-p.y;
    p.x=e.clientX;p.y=e.clientY;
    var ids=Object.keys(ponteiros);
    if(ids.length===2){
      var a=ponteiros[ids[0]],b=ponteiros[ids[1]];
      var d=Math.hypot(a.x-b.x,a.y-b.y);
      if(pincaDist>0)camera.zoom=clamp(camera.zoom*d/pincaDist,0.6,2.4);
      pincaDist=d;
    }else if(ids.length===1){
      camera.yaw-=dx*0.0075;
      camera.pitch=clamp(camera.pitch+dy*0.005,0.06,1.15);
      camera.yawVel=-dx*0.0075*60;camera.pitchVel=dy*0.005*60;
    }
  });
  function fim(e){
    delete ponteiros[e.pointerId];
    if(Object.keys(ponteiros).length<2)pincaDist=0;
  }
  el.addEventListener('pointerup',fim);
  el.addEventListener('pointercancel',fim);
  el.addEventListener('lostpointercapture',fim);
  el.addEventListener('wheel',function(e){
    e.preventDefault();
    camera.zoom=clamp(camera.zoom*(e.deltaY<0?1.09:0.92),0.6,2.4);
  },{passive:false});
}
window.addEventListener('blur',function(){joySoltar();correrSoltar(null);teclas={};ponteiros={};});
document.addEventListener('visibilitychange',function(){
  if(document.hidden){joySoltar();correrSoltar(null);teclas={};ponteiros={};}
});

/* teclado */
window.addEventListener('keydown',function(e){
  var k=e.key.length===1?e.key.toLowerCase():e.key;
  teclas[k]=true;escondeDica();
  if(e.repeat)return;
  if(k===' '){e.preventDefault();pular();}
  else if(k==='e')executarAcao();
  else if(k==='o')definirAcao('orar');
  else if(k==='g')definirAcao('agachar');
  else if(k==='c'){selecionarSituacao('mesa');definirAcao('comer');}
  else if(k==='t'){selecionarSituacao('bancada');definirAcao('trabalhar');}
  else if(k==='Escape')alternarMenu();
});
window.addEventListener('keyup',function(e){
  teclas[e.key.length===1?e.key.toLowerCase():e.key]=false;
});

/* Menu Cristão original — pause apenas */
var veu=document.getElementById('veu'),menuNota=document.getElementById('menuNota');
function notaMenu(txt){menuNota.textContent=txt;menuNota.classList.add('visivel');}
function alternarMenu(forcar){
  pausado=(typeof forcar==='boolean')?forcar:!pausado;
  veu.classList.toggle('aberto',pausado);
  if(pausado){joySoltar();correrSoltar(null);teclas={};ponteiros={};}
  document.getElementById('menuRegras').classList.remove('visivel');
  document.getElementById('menuItens').style.display='block';
  menuNota.classList.remove('visivel');
}
document.getElementById('btnPause').addEventListener('click',function(){alternarMenu(true);});
document.getElementById('mContinuar').addEventListener('click',function(){alternarMenu(false);});
document.getElementById('mRegras').addEventListener('click',function(){
  document.getElementById('menuItens').style.display='none';
  menuNota.classList.remove('visivel');
  document.getElementById('menuRegras').classList.add('visivel');
});
document.getElementById('mVoltar').addEventListener('click',function(){
  document.getElementById('menuRegras').classList.remove('visivel');
  document.getElementById('menuItens').style.display='block';
});
document.getElementById('mSalvar').addEventListener('click',function(){
  notaMenu('Posição guardada nesta sessão de teste. Personagem Jesus Test segurado local, '+
    'sem entrar na matriz até apurar, testar e o criador decidir.');
});
document.getElementById('mAvise').addEventListener('click',function(){
  notaMenu('Anote o que viu no movimento — andar, correr, pular, orar, à boca, '+
    'trabalhar ou ensinar — e conte ao criador na conversa.');
});
document.getElementById('mSair').addEventListener('click',function(){
  J.x=0;J.z=0;J.vx=0;J.vz=0;J.altura=0;J.vy=0;J.acao=null;J.dir=0.35;
  camera.yaw=0.55;camera.pitch=0.16;camera.zoom=1;
  selecionarSituacao('campo');atualizarBotoes();alternarMenu(false);
});

/* partículas compartilhadas (poeira, serragem, luz) — sem sombra no chão */
var particulas=[];
function poeira(n,forca){
  for(var i=0;i<n;i++)particulas.push({x:J.x+(Math.random()-0.5)*0.45,y:0.04,
    z:J.z+(Math.random()-0.5)*0.45,vx:(Math.random()-0.5)*0.8*forca-J.vx*0.22,
    vy:Math.random()*0.5*forca,vz:(Math.random()-0.5)*0.8*forca-J.vz*0.22,
    vida:0,max:0.55+Math.random()*0.5,tam:0.05+Math.random()*0.09,cor:[0.85,0.78,0.60],tipo:'poeira'});
}
function serragem(){
  var fx=Math.sin(J.dir),fz=Math.cos(J.dir);
  for(var i=0;i<9;i++)particulas.push({x:J.x+fx*0.62,y:0.72,z:J.z+fz*0.62,
    vx:fx*(0.4+Math.random())+(Math.random()-0.5)*0.6,vy:0.8+Math.random()*1.2,
    vz:fz*(0.4+Math.random())+(Math.random()-0.5)*0.6,
    vida:0,max:0.5+Math.random()*0.4,tam:0.02+Math.random()*0.03,cor:[0.88,0.72,0.45],tipo:'grao'});
}
function luzOrar(dt){
  if(Math.random()<dt*13)particulas.push({x:J.x+(Math.random()-0.5)*1.1,y:0.15+Math.random()*0.4,
    z:J.z+(Math.random()-0.5)*1.1,vx:(Math.random()-0.5)*0.12,vy:0.35+Math.random()*0.4,
    vz:(Math.random()-0.5)*0.12,vida:0,max:1.6+Math.random(),
    tam:0.03+Math.random()*0.05,cor:[1,0.88,0.58],tipo:'luz'});
}
function passoParticulas(dt){
  for(var i=particulas.length-1;i>=0;i--){
    var p=particulas[i];p.vida+=dt;
    if(p.vida>p.max){particulas.splice(i,1);continue;}
    if(p.tipo==='grao')p.vy-=5.5*dt;
    if(p.tipo==='poeira'){var a=Math.pow(0.15,dt);p.vx*=a;p.vy*=a;p.vz*=a;}
    p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;
    if(p.y<0.015)p.y=0.015;
  }
}
/* ================= 3D prime — luz de filme, sem sombra no chão ================= */
var glCanvas=document.getElementById('gl');
var renderer=new THREE.WebGLRenderer({canvas:glCanvas,antialias:true});
renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2.25)); /* Full HD no celular */
renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=1.06;
if('outputColorSpace' in renderer)renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.shadowMap.enabled=false;   /* sem sombra embaixo dele, em nenhum movimento */
renderer.localClippingEnabled=true;
var cena=new THREE.Scene();
cena.fog=new THREE.Fog(0xd8ecf2,34,115);
var cam3d=new THREE.PerspectiveCamera(40,1,0.1,260);

function texturaCanvas(w,h,desenha){
  var c=document.createElement('canvas');c.width=w;c.height=h;
  desenha(c.getContext('2d'),w,h);
  var t=new THREE.CanvasTexture(c);
  if('colorSpace' in t)t.colorSpace=THREE.SRGBColorSpace;
  t.anisotropy=Math.min(16,renderer.capabilities.getMaxAnisotropy());
  t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;return t;
}
var texTunica=texturaCanvas(1024,1024,function(g,w,h){
  var gr=g.createLinearGradient(0,0,0,h);
  gr.addColorStop(0,'#f7efdb');gr.addColorStop(0.6,'#f2e7cd');gr.addColorStop(1,'#eadbb8');
  g.fillStyle=gr;g.fillRect(0,0,w,h);
  for(var x=0;x<w;x+=2){
    var v=Math.sin(x*0.038)*0.45+Math.sin(x*0.011+2.1)*0.40+Math.sin(x*0.093+0.7)*0.15;
    g.fillStyle='rgba(150,118,74,'+(0.05+Math.abs(v)*0.20)+')';g.fillRect(x,0,2,h);
    g.fillStyle='rgba(255,253,244,'+(0.02+Math.max(0,v)*0.07)+')';g.fillRect(x+1,0,1,h);
  }
  for(var i=0;i<4500;i++){g.fillStyle='rgba(150,128,88,'+(Math.random()*0.045)+')';
    g.fillRect(Math.random()*w,Math.random()*h,1.6,1.6);}
  for(var j=0;j<1100;j++){g.strokeStyle='rgba(190,168,122,'+(0.05+Math.random()*0.06)+')';
    var fx=Math.random()*w,fy=Math.random()*h;
    g.beginPath();g.moveTo(fx,fy);g.lineTo(fx+2,fy+9+Math.random()*16);g.stroke();}
});
texTunica.wrapS=texTunica.wrapT=THREE.RepeatWrapping;texTunica.repeat.set(2,1);
/* v1.28 OPCAO AZUL GUARDADA: false = manto vermelho do esboco (padrao);
   true = manto azul-claro sem barra dourada, como na opcao azul.
   So muda com ordem do David — nunca sozinho. */
var MANTO_AZUL=false;
var texManto=texturaCanvas(1024,1024,function(g,w,h){
  var gr=g.createLinearGradient(0,0,w,0);
  gr.addColorStop(0,'#641a0e');gr.addColorStop(0.30,'#8a2a17');
  gr.addColorStop(0.55,'#9c3520');gr.addColorStop(0.82,'#832713');gr.addColorStop(1,'#641a0e');
  g.fillStyle=gr;g.fillRect(0,0,w,h);
  for(var x=0;x<w;x+=3){
    var v=Math.sin(x*0.021+1)*0.55+Math.sin(x*0.0075)*0.45;
    g.fillStyle='rgba(52,8,4,'+(0.05+Math.abs(v)*0.17)+')';g.fillRect(x,0,2,h);
    g.fillStyle='rgba(255,178,138,'+(0.02+Math.max(0,v)*0.07)+')';g.fillRect(x+2,0,1,h);
  }
  [0,w-44].forEach(function(bx){
    g.fillStyle='#cfa13c';g.fillRect(bx,0,44,h);
    g.fillStyle='rgba(138,92,20,0.85)';g.fillRect(bx===0?42:bx,0,2,h);
    g.fillStyle='rgba(242,220,154,0.9)';g.fillRect(bx+6,0,2,h);g.fillRect(bx+36,0,2,h);
    g.fillStyle='rgba(122,76,12,0.92)';
    for(var y=9;y<h;y+=19){g.save();g.translate(bx+22,y);g.rotate(Math.PI/4);
      g.fillRect(-3.4,-3.4,6.8,6.8);g.restore();
      g.beginPath();g.arc(bx+22,y+9.5,1.8,0,7);g.fill();}
  });
});
texManto.wrapT=THREE.RepeatWrapping;
/* manto azul-claro da opcao azul: mesmo tecido, sem barra dourada */
var texMantoAzul=MANTO_AZUL?texturaCanvas(1024,1024,function(g,w,h){
  var gr=g.createLinearGradient(0,0,w,0);
  gr.addColorStop(0,'#6f9fd8');gr.addColorStop(0.30,'#8fb8e8');
  gr.addColorStop(0.55,'#a8c8ee');gr.addColorStop(0.82,'#7fa8dc');gr.addColorStop(1,'#6f9fd8');
  g.fillStyle=gr;g.fillRect(0,0,w,h);
  for(var x=0;x<w;x+=3){
    var v=Math.sin(x*0.021+1)*0.55+Math.sin(x*0.0075)*0.45;
    g.fillStyle='rgba(40,70,120,'+(0.05+Math.abs(v)*0.17)+')';g.fillRect(x,0,2,h);
    g.fillStyle='rgba(220,238,255,'+(0.02+Math.max(0,v)*0.07)+')';g.fillRect(x+2,0,1,h);
  }
}):null;
if(texMantoAzul)texMantoAzul.wrapT=THREE.RepeatWrapping;
var texCabelo=texturaCanvas(512,1024,function(g,w,h){
  g.fillStyle='#54331c';g.fillRect(0,0,w,h);
  var tons=['#3c2412','#4a2c16','#65401f','#75502a','#835c33'];
  for(var x=0;x<w;x+=2){
    g.strokeStyle=tons[(Math.random()*tons.length)|0];
    g.globalAlpha=0.55+Math.random()*0.4;g.lineWidth=1.6+Math.random();
    var ond=6+Math.random()*10,fase=Math.random()*6.28;
    g.beginPath();g.moveTo(x,-6);
    g.bezierCurveTo(x+Math.sin(fase)*ond,h*0.32,x-Math.sin(fase+1.4)*ond,h*0.64,x+Math.sin(fase+2.6)*ond*0.7,h+6);
    g.stroke();
  }
  g.globalAlpha=1;
  for(var i=0;i<340;i++){
    var fx=Math.random()*w;
    g.strokeStyle='rgba(178,124,70,'+(0.10+Math.random()*0.16)+')';g.lineWidth=1.2;
    g.beginPath();g.moveTo(fx,Math.random()*h*0.35);
    g.bezierCurveTo(fx+8,h*0.5,fx-8,h*0.75,fx+5,h);g.stroke();
  }
});
texCabelo.wrapS=texCabelo.wrapT=THREE.RepeatWrapping;texCabelo.repeat.set(2,1);
var texPele=texturaCanvas(512,512,function(g,w,h){
  g.fillStyle='#cb925f';g.fillRect(0,0,w,h);
  for(var i=0;i<260;i++){
    g.fillStyle='rgba('+(176+Math.random()*40|0)+','+(118+Math.random()*30|0)+',76,'+(0.05+Math.random()*0.08)+')';
    g.beginPath();g.ellipse(Math.random()*w,Math.random()*h,8+Math.random()*30,6+Math.random()*20,Math.random()*3,0,7);g.fill();
  }
});
texPele.wrapS=texPele.wrapT=THREE.RepeatWrapping;
var texGrama=texturaCanvas(1024,1024,function(g,w,h){
  g.fillStyle='#5d9447';g.fillRect(0,0,w,h);
  for(var i=0;i<420;i++){
    g.fillStyle='rgba('+(62+Math.random()*46|0)+','+(128+Math.random()*56|0)+',54,0.16)';
    g.beginPath();g.ellipse(Math.random()*w,Math.random()*h,20+Math.random()*64,12+Math.random()*34,Math.random()*3,0,7);g.fill();
  }
  for(var j=0;j<9000;j++){
    g.strokeStyle='rgba('+(44+Math.random()*66|0)+','+(118+Math.random()*78|0)+',44,0.5)';
    g.lineWidth=1.3;
    var x=Math.random()*w,y=Math.random()*h;
    g.beginPath();g.moveTo(x,y);g.lineTo(x+(Math.random()-0.5)*5,y-3-Math.random()*7);g.stroke();
  }
});
texGrama.wrapS=texGrama.wrapT=THREE.RepeatWrapping;texGrama.repeat.set(52,52);
var texSuave=texturaCanvas(64,64,function(g){
  var gr=g.createRadialGradient(32,32,2,32,32,30);
  gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(1,'rgba(255,255,255,0)');
  g.fillStyle=gr;g.fillRect(0,0,64,64);
});

function mat(cor,asp,extra){
  var m=new THREE.MeshStandardMaterial({color:cor,roughness:asp==null?0.85:asp,metalness:0});
  if(extra)for(var k in extra)m[k]=extra[k];
  return m;
}
function matFisico(cor,asp,extra){
  var m=new THREE.MeshPhysicalMaterial({color:cor,roughness:asp,metalness:0,
    sheen:0.55,sheenRoughness:0.6,sheenColor:new THREE.Color(0xffe9c4)});
  if(extra)for(var k in extra)m[k]=extra[k];
  return m;
}
var M={
  pele:mat(0xffffff,0.52,{map:texPele}), peleS:mat(0xb57e52,0.58),
  tunica:matFisico(0xffffff,0.92,{map:texTunica,bumpMap:texTunica,bumpScale:0.020}),
  tunicaS:matFisico(0xe9dcbc,0.92,{map:texTunica,bumpMap:texTunica,bumpScale:0.010}),
  manto:matFisico(0xf0e2d4,0.90,{map:MANTO_AZUL?texMantoAzul:texManto,bumpMap:MANTO_AZUL?texMantoAzul:texManto,bumpScale:0.030,side:THREE.DoubleSide,sheen:0.15}),
  mantoLiso:matFisico(MANTO_AZUL?0x6a9fd8:0x7e2415,0.88),
  ouro:mat(0xd9a62e,0.38,{metalness:0.55}),
  cabelo:matFisico(0xe6d6c4,0.78,{map:texCabelo,bumpMap:texCabelo,bumpScale:0.020,side:THREE.DoubleSide,sheen:0.25}),
  cabeloClaro:matFisico(0x9a7040,0.78,{map:texCabelo,side:THREE.DoubleSide,sheen:0.25}),
  cabeloEscuro:matFisico(0x5f4023,0.80,{map:texCabelo,side:THREE.DoubleSide,sheen:0.2}),
  cabeloLiso:mat(0x4e3018,0.72),
  corda:mat(0x8a6434,0.95), couro:mat(0x6e4520,0.9),
  madeira:mat(0x9a6b38,0.9), madeiraClara:mat(0xd9b47c,0.9),
  pao:mat(0xd9a45c,0.85), ferro:mat(0x6e6a63,0.45,{metalness:0.6}),
  olho:mat(0x4a2c17,0.3)
};

/* luz cinematográfica: sol quente, céu de preenchimento, contorno */
var sol=new THREE.DirectionalLight(0xffd28a,3.20);
sol.position.set(18,9,7); /* v1.28 sonho: sol baixo, hora dourada */cena.add(sol);cena.add(sol.target);
cena.add(new THREE.HemisphereLight(0xd8ecfa,0x6d9a58,0.72));
var contorno=new THREE.DirectionalLight(0xcfe4ff,0.95); /* v1.28 sonho: contorno forte, tunica branca separa do ceu */
contorno.position.set(-10,7,-12);cena.add(contorno);cena.add(contorno.target);
var brilhoOrar=new THREE.PointLight(0xffdf9e,0,7,1.6);cena.add(brilhoOrar);
var luzFrente=new THREE.DirectionalLight(0xfff1da,0.28); /* v1.28: menos luz plana na frente, mais modelado */cena.add(luzFrente);cena.add(luzFrente.target);

/* céu em degradê + sol desenhado + nuvens (profundidade em camadas) */
var ceu=new THREE.Mesh(new THREE.SphereGeometry(180,24,14),new THREE.ShaderMaterial({
  side:THREE.BackSide,depthWrite:false,fog:false,
  uniforms:{topo:{value:new THREE.Color(0x4f9fd8)},meio:{value:new THREE.Color(0xa5d6f2)},
    baixo:{value:new THREE.Color(0xf6e8c8)} /* v1.28 sonho: horizonte dourado */},
  vertexShader:'varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
  fragmentShader:'varying vec3 vP;uniform vec3 topo;uniform vec3 meio;uniform vec3 baixo;'+
    'void main(){float t=clamp(normalize(vP).y,0.0,1.0);'+
    'vec3 c=t<0.32?mix(baixo,meio,t/0.32):mix(meio,topo,(t-0.32)/0.68);'+
    'gl_FragColor=vec4(c,1.0);}'
}));
cena.add(ceu);
var grupoLonge=new THREE.Group();cena.add(grupoLonge);
(function(){
  var matMorro1=mat(0x77ab66,1),matMorro2=mat(0x5d9857,1);
  for(var i=0;i<16;i++){
    var a=i/16*Math.PI*2,r=78+((i*37)%23);
    var morro=new THREE.Mesh(new THREE.SphereGeometry(20+((i*53)%17),20,12),i%2?matMorro1:matMorro2);
    morro.scale.y=0.20+((i*29)%10)/55;
    morro.position.set(Math.sin(a)*r,-1.2,Math.cos(a)*r);
    grupoLonge.add(morro);
  }
  var matNuvem=new THREE.SpriteMaterial({map:texSuave,color:0xffffff,transparent:true,opacity:0.75,depthWrite:false,fog:false});
  for(var n=0;n<14;n++){
    var nuvem=new THREE.Sprite(matNuvem);
    var na=n/14*Math.PI*2+0.4;
    nuvem.position.set(Math.sin(na)*110,26+((n*41)%20),Math.cos(na)*110);
    nuvem.scale.set(34+((n*31)%22),10+((n*17)%6),1);
    grupoLonge.add(nuvem);
  }
  var solSprite=new THREE.Sprite(new THREE.SpriteMaterial({map:texSuave,color:0xfff0bc,
    transparent:true,opacity:0.95,depthWrite:false,fog:false}));
  solSprite.position.set(70,52,40);solSprite.scale.set(46,46,1);grupoLonge.add(solSprite);
})();

/* campo verde limpo, sem parede nem limite */
var chao=new THREE.Mesh(new THREE.CircleGeometry(120,48),
  new THREE.MeshStandardMaterial({map:texGrama,roughness:1}));
chao.rotation.x=-Math.PI/2;cena.add(chao);
/* campo verde limpo: só céu, morros suaves e grama, nada espalhado */
var tufos=new THREE.Group();cena.add(tufos);

/* partículas 3D (poeira, serragem, luz da oração) */
var MAXP=320,pGeo=new THREE.BufferGeometry();
var pPos=new Float32Array(MAXP*3),pCor=new Float32Array(MAXP*3);
pGeo.setAttribute('position',new THREE.BufferAttribute(pPos,3));
pGeo.setAttribute('color',new THREE.BufferAttribute(pCor,3));
var pontos=new THREE.Points(pGeo,new THREE.PointsMaterial({size:0.09,map:texSuave,
  vertexColors:true,transparent:true,opacity:0.75,depthWrite:false,sizeAttenuation:true}));
pontos.frustumCulled=false;cena.add(pontos);
function desenhaParticulas(){
  var n=Math.min(particulas.length,MAXP);
  for(var i=0;i<n;i++){
    var p=particulas[i],a=1-p.vida/p.max;
    pPos[i*3]=p.x;pPos[i*3+1]=p.y;pPos[i*3+2]=p.z;
    pCor[i*3]=p.cor[0]*a+ (1-a)*0.75;pCor[i*3+1]=p.cor[1]*a+(1-a)*0.85;pCor[i*3+2]=p.cor[2]*a+(1-a)*0.75;
  }
  pGeo.setDrawRange(0,n);
  pGeo.attributes.position.needsUpdate=true;
  pGeo.attributes.color.needsUpdate=true;
}
/* ===== personagem do esboço da Pasta Jesus, articulado =====
   proporção adulta, cabeça pequena; túnica creme longa até o tornozelo
   com dobras; mangas largas até o pulso, mão alongada; manto vermelho
   largo em diagonal com barra dourada e ponta longa; corda trançada
   com nó e borlas; cabelo castanho ondulado comprido, mechas dos lados
   do rosto até o peito; barba no queixo sem cobrir boca/nariz;
   sandálias de tiras só abaixo da barra. */
function membroGeo(r1,r2){
  var g=new THREE.CylinderGeometry(r2,r1,1,28,1);
  g.translate(0,-0.5,0);return g;
}
function esfera(r,material,sx,sy,sz){
  var m=new THREE.Mesh(new THREE.SphereGeometry(r,32,22),material);
  m.scale.set(sx||1,sy||1,sz||1);return m;
}
function capsula(r,comprimento,material){
  return new THREE.Mesh(new THREE.CapsuleGeometry(r,comprimento,5,12),material);
}
function tuboCurvo(pontos,raio,material){
  return new THREE.Mesh(new THREE.TubeGeometry(
    new THREE.CatmullRomCurve3(pontos),32,raio,10),material);
}
/* mecha de cabelo/barba: fita ondulada que afina na ponta, pendurada da origem */
function mechaFita(comprimento,largura,fase,material,curvaX,curvaZ,onda){
  var LIN=22,COL=5,pos=[],uv=[],idx=[];
  for(var i=0;i<=LIN;i++){
    var t=i/LIN;
    var cx=Math.sin(t*5.2+fase)*(onda==null?0.013:onda)*t+(curvaX||0)*t*t;
    var cz=(curvaZ||0)*t+Math.sin(t*4.1+fase*1.7)*0.006*t;
    var afina=t>0.80?Math.cos((t-0.80)/0.20*Math.PI/2)*0.82+0.18:1;
    var w=largura*(1-t*0.38)*afina;
    for(var j=0;j<=COL;j++){
      var u=j/COL,sv=u*2-1;
      pos.push(cx+sv*w/2,-t*comprimento+Math.abs(sv)*0.012*t,cz+(1-sv*sv)*0.009);
      uv.push(u*0.5,t*1.6);
    }
  }
  for(var a=0;a<LIN;a++)for(var b=0;b<COL;b++){
    var k=a*(COL+1)+b;idx.push(k,k+COL+1,k+1,k+1,k+COL+1,k+COL+2);
  }
  var g=new THREE.BufferGeometry();g.setIndex(idx);
  g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(pos),3));
  g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(uv),2));
  g.computeVertexNormals();
  return new THREE.Mesh(g,material);
}
/* dobras verticais esculpidas num lathe (tunica, saia, manga) */
function dobrasLathe(geo,amp,freq,ampBase){
  var pos=geo.attributes.position;
  for(var i=0;i<pos.count;i++){
    var x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);
    var r=Math.hypot(x,z);if(r<0.001)continue;
    var ang=Math.atan2(x,z);
    var f=ampBase==null?1:clamp((ampBase-y)/0.9,0.15,1);
    var d=(Math.sin(ang*freq)*0.62+Math.sin(ang*freq*2.7+1.3)*0.38)*amp*f;
    pos.setX(i,x+x/r*d);pos.setZ(i,z+z/r*d);
  }
  geo.computeVertexNormals();return geo;
}
/* manga solta: perfil de sino com dobras, da origem para baixo (comprimento 1) */
function mangaGeo(perfil,ampDobra){
  var pts=perfil.slice().reverse().map(function(q){return new THREE.Vector2(q[0],q[1]);});
  var g=new THREE.LatheGeometry(pts,56);
  var pos=g.attributes.position;
  for(var i=0;i<pos.count;i++){
    var x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);
    var r=Math.hypot(x,z);if(r<0.001)continue;
    var ang=Math.atan2(x,z),t=clamp(-y,0,1);
    var d=(Math.sin(ang*7+0.6)*0.6+Math.sin(ang*13)*0.4)*ampDobra*(0.35+t*0.85);
    pos.setX(i,x+x/r*d);pos.setZ(i,z+z/r*d);
    if(y<-0.97)pos.setY(i,y+Math.sin(ang*7+0.6)*0.018); /* barra ondulada */
  }
  g.computeVertexNormals();return g;
}
var raiz=new THREE.Group();cena.add(raiz);
var quadrilG=new THREE.Group();raiz.add(quadrilG);
var troncoG=new THREE.Group();quadrilG.add(troncoG);

/* saia da túnica: lathe com barra fluindo (vértices animados) */
var saiaGeo=(function(){
  var perfil=[[0.385,0.145],[0.376,0.26],[0.355,0.44],[0.315,0.62],[0.262,0.78],[0.218,0.90],[0.198,1.00]]
    .map(function(p){return new THREE.Vector2(p[0],p[1]);});
  return dobrasLathe(new THREE.LatheGeometry(perfil,64),0.016,13,1.0);
})();
var saiaBase=saiaGeo.attributes.position.array.slice();
var saia=new THREE.Mesh(saiaGeo,M.tunica);saia.scale.z=0.84;raiz.add(saia);
var barraSaia=new THREE.Mesh(new THREE.TorusGeometry(0.381,0.009,10,72),M.tunicaS);
barraSaia.rotation.x=Math.PI/2;barraSaia.position.y=0.152;saia.add(barraSaia);
/* tronco da túnica */
var peitoGeo=(function(){
  var perfil=[[0.184,0.0],[0.192,0.14],[0.204,0.30],[0.218,0.44],[0.222,0.52],[0.198,0.595],[0.148,0.65],[0.094,0.675]]
    .map(function(p){return new THREE.Vector2(p[0],p[1]);});
  return dobrasLathe(new THREE.LatheGeometry(perfil,64),0.009,17,null);
})();
var peito=new THREE.Mesh(peitoGeo,M.tunica);peito.scale.z=0.80;peito.position.y=-0.04;troncoG.add(peito);
var ombrosTunica=esfera(0.150,M.tunica,1.30,0.38,0.86);
ombrosTunica.position.y=0.545;troncoG.add(ombrosTunica);
/* decote em V com pele do peito e gola da tunica, como no esboco */
(function(){
  var g=new THREE.BufferGeometry();
  var v=new Float32Array([
    -0.070,0.622,0.132,  0.070,0.622,0.132,  0,0.548,0.178,
    -0.070,0.622,0.132,  0,0.548,0.178,     -0.028,0.584,0.168,
     0.070,0.622,0.132,  0.028,0.584,0.168,  0,0.548,0.178]);
  g.setAttribute('position',new THREE.BufferAttribute(v,3));g.computeVertexNormals();
  troncoG.add(new THREE.Mesh(g,M.pele));
  [-1,1].forEach(function(lado){
    var gola=tuboCurvo([new THREE.Vector3(lado*0.070,0.628,0.132),
      new THREE.Vector3(lado*0.038,0.584,0.170),
      new THREE.Vector3(lado*0.004,0.542,0.182)],0.006,M.tunicaS);
    troncoG.add(gola);
  });
})();
/* manto: faixa larga e plana em diagonal, barra dourada, cauda longa */
function fitaTecido(pontos,larguras,material,eixo){
  var curva=new THREE.CatmullRomCurve3(pontos);
  var N=64,COL=12,pos=[],uv=[],idx=[];
  var dica=eixo||new THREE.Vector3(1,0,0);
  function larguraEm(t){
    if(!Array.isArray(larguras[0]))return larguras[0]+(larguras[1]-larguras[0])*t;
    for(var i=0;i<larguras.length-1;i++){
      var a=larguras[i],b=larguras[i+1];
      if(t<=b[0])return a[1]+(b[1]-a[1])*((t-a[0])/Math.max(b[0]-a[0],0.001));
    }
    return larguras[larguras.length-1][1];
  }
  for(var i=0;i<=N;i++){
    var t=i/N,p=curva.getPoint(t),tan=curva.getTangent(t);
    var lado=dica.clone().addScaledVector(tan,-dica.dot(tan)).normalize();
    var normal=new THREE.Vector3().crossVectors(lado,tan).normalize();
    if(normal.z<0&&Math.abs(tan.z)<0.6)normal.negate();
    var meia=larguraEm(t)/2;
    for(var j=0;j<=COL;j++){
      var u=j/COL,sv=u*2-1;
      /* drapeado: dobras largas e macias correndo ao longo do tecido,
         bordas enrolando para trás, ondulação suave na barra */
      var dobra=(Math.sin(sv*2.55+t*4.1)*0.025+Math.sin(sv*5.1-t*6.8)*0.009
        +Math.sin(t*9.5+sv*1.4)*0.007)*(1-Math.abs(sv)*0.26)*(0.40+0.60*Math.sin(Math.min(t*1.12,1)*Math.PI))
        -sv*sv*0.017+Math.sin(t*12.0+sv*2.2)*0.011*Math.pow(Math.abs(sv),3)
        +Math.sin(sv*1.6-t*2.7)*0.010+(1-sv*sv)*0.004*Math.sin(t*Math.PI);
      var meiaOnd=meia*(1+Math.sin(t*10.5+1.2)*0.050+Math.sin(t*23.0)*0.018);
      var q=p.clone().addScaledVector(lado,sv*meiaOnd).addScaledVector(normal,dobra)
        .addScaledVector(tan,Math.sin(t*13.5+(sv>0?0:2.2))*0.013*Math.pow(Math.abs(sv),3)
          +Math.sin(t*6.0+sv*1.8)*0.006);
      pos.push(q.x,q.y,q.z);uv.push(u,t*2.4);
    }
  }
  for(var a=0;a<N;a++)for(var b=0;b<COL;b++){
    var k=a*(COL+1)+b;idx.push(k,k+COL+1,k+1,k+1,k+COL+1,k+COL+2);
  }
  var g=new THREE.BufferGeometry();g.setIndex(idx);
  g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(pos),3));
  g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(uv),2));
  g.computeVertexNormals();
  return new THREE.Mesh(g,material);
}
var faixa=fitaTecido([
  new THREE.Vector3(0.182,0.598,0.072),new THREE.Vector3(0.170,0.522,0.156),
  new THREE.Vector3(0.110,0.410,0.210),new THREE.Vector3(0.014,0.300,0.223),
  new THREE.Vector3(-0.080,0.194,0.227),new THREE.Vector3(-0.150,0.098,0.209),
  new THREE.Vector3(-0.186,0.016,0.186),new THREE.Vector3(-0.196,-0.036,0.170)],
  [[0,0.150],[0.22,0.212],[0.52,0.228],[0.80,0.214],[0.93,0.172],[1,0.106]],M.manto); /* v1.28 esboco: faixa ~10% mais larga */
troncoG.add(faixa);
/* drapeado do manto sobre o ombro, ligando frente e costas */
var drapeOmbro=fitaTecido([
  new THREE.Vector3(0.176,0.520,0.148),new THREE.Vector3(0.190,0.594,0.040),
  new THREE.Vector3(0.184,0.546,-0.106),new THREE.Vector3(0.158,0.428,-0.170)],
  [[0,0.142],[0.5,0.152],[1,0.140]],M.manto);
troncoG.add(drapeOmbro);
/* cauda do manto caindo na frente da perna, ponta até a panturrilha */
var caudaFrente=fitaTecido([
  new THREE.Vector3(0.198,0.135,0.198),new THREE.Vector3(0.238,-0.120,0.282),
  new THREE.Vector3(0.250,-0.330,0.312),new THREE.Vector3(0.226,-0.520,0.306),
  new THREE.Vector3(0.196,-0.655,0.290),new THREE.Vector3(0.180,-0.725,0.274)],
  [[0,0.168],[0.30,0.186],[0.58,0.176],[0.82,0.148],[0.95,0.112],[1,0.076]],M.manto); /* v1.28 esboco: cauda ~10% mais larga */
(function(){
  /* torce a cauda aos poucos e esculpe dobras ao longo do tecido:
     nunca uma placa vertical reta */
  var pos=caudaFrente.geometry.attributes.position;
  for(var i=0;i<pos.count;i++){
    var x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);
    var t=clamp((0.135-y)/0.86,0,1);
    var cx=0.198+Math.sin(t*2.5)*0.038-t*0.020;
    var cz=0.198+Math.sin(Math.min(t*1.25,1)*Math.PI)*0.112;
    var dx=x-cx,dz=z-cz;
    var ang=t*t*0.62+Math.sin(t*3.1)*0.08;
    var ca=Math.cos(ang),sa=Math.sin(ang);
    var dobra=Math.sin(dx*64.0+t*4.0)*0.011*(0.35+t)
      +Math.sin(dx*31.0-t*2.0)*0.008*t;
    pos.setXYZ(i,cx+dx*ca-dz*sa+Math.sin(t*7.5)*0.006*t,
      y+Math.sin(t*9.0+dx*18.0)*0.004*t,
      cz+dx*sa+dz*ca+dobra);
  }
  caudaFrente.geometry.computeVertexNormals();
})();
troncoG.add(caudaFrente);
/* volta do manto na cintura, por baixo da corda, ligando faixa e cauda */
var voltaCintura=fitaTecido([
  new THREE.Vector3(-0.196,0.028,0.176),new THREE.Vector3(-0.216,0.012,-0.018),
  new THREE.Vector3(0,0.002,-0.196),new THREE.Vector3(0.216,0.018,-0.018),
  new THREE.Vector3(0.202,0.048,0.184)],
  [[0,0.150],[0.5,0.142],[1,0.150]],M.manto,new THREE.Vector3(0,1,0));
troncoG.add(voltaCintura);
/* drapeado sobre o ombro */

/* corda trançada na cintura, nó e borlas com pêndulo */
var corda=new THREE.Mesh(new THREE.TorusGeometry(0.202,0.0125,12,72),M.corda);
corda.rotation.x=Math.PI/2;corda.scale.set(1,0.86,1);corda.position.y=0.078;troncoG.add(corda);
var corda2=new THREE.Mesh(new THREE.TorusGeometry(0.200,0.0085,10,72),M.corda);
corda2.rotation.x=Math.PI/2;corda2.scale.set(1,0.86,1);corda2.position.y=0.050;troncoG.add(corda2);
var no=esfera(0.034,M.corda,1.15,0.80,0.70);no.position.set(-0.062,0.062,0.185);troncoG.add(no);
var borlas=[];
[-0.028,0.028].forEach(function(dx){
  var g=new THREE.Group();g.position.set(-0.062+dx,0.052,0.212);troncoG.add(g);
  var fio=new THREE.Mesh(membroGeo(0.006,0.0075),M.corda);fio.scale.y=0.12;g.add(fio);
  var cabecaBorla=esfera(0.013,M.corda,1,0.8,1);cabecaBorla.position.y=-0.125;g.add(cabecaBorla);
  var borla=new THREE.Mesh(new THREE.ConeGeometry(0.023,0.085,20),M.corda);
  borla.rotation.x=Math.PI;borla.position.y=-0.168;g.add(borla);
  borlas.push({g:g,ang:0,vel:0});
});

/* ===== cabeça aperfeiçoada fiel ao esboço (só a cabeça) =====
   cabelo macio e ondulado repartido ao meio, caindo ao longo do rosto
   e dos ombros até o peito e o meio das costas, sem calota, sem
   terminar curto/volumoso e sem mechas projetadas para os lados;
   olhos amendoados serenos, simétricos, olhando para frente;
   barba curta seguindo a mandíbula, boca livre, nariz reto;
   pescoço suave; cabelo com física macia, atraso e peso.
   Corpo, roupa, mãos, pés e movimentos do Prime intactos. ===== */
var cabecaG=new THREE.Group();cabecaG.position.set(0,0.74,0.01);troncoG.add(cabecaG);
var pescocoG=new THREE.Group();cabecaG.add(pescocoG);
var cabecaInterna=new THREE.Group();cabecaInterna.position.set(0,0.030,0);cabecaG.add(cabecaInterna);
var HC=cabecaInterna;

/* --- materiais só da cabeça --- */
var texFios=texturaCanvas(512,1024,function(g,w,h){
  g.clearRect(0,0,w,h);
  /* sem base sólida: só fios individuais ondulados com vãos entre eles,
     para a mecha nunca virar placa retangular; centro mais denso,
     bordas e ponta em pluma de fios separados */
  var tons=['#452a14','#53341a','#5f3c1d','#6e4823','#7d552b','#8c6536','#966e3c'];
  for(var i=0;i<1600;i++){
    var x=w/2+(Math.random()+Math.random()-1)*w*0.54,ond=16+Math.random()*26,fase=Math.random()*6.28;
    g.strokeStyle=tons[(Math.random()*tons.length)|0];
    g.globalAlpha=0.94+Math.random()*0.06;g.lineWidth=2.6+Math.random()*3.8;
    g.beginPath();g.moveTo(x,-8);
    g.bezierCurveTo(x+Math.sin(fase)*ond,h*0.26,x-Math.sin(fase+1.6)*ond,h*0.52,
      x+Math.sin(fase+3.1)*ond*0.85,h*0.78);
    g.quadraticCurveTo(x-Math.sin(fase+4.2)*ond*0.6,h*0.92,x+Math.sin(fase+5.0)*ond*0.45,h+8);
    g.stroke();
  }
  for(var j=0;j<230;j++){
    var fx=2+Math.random()*(w-4),ff=Math.random()*6.28,fo=7+Math.random()*12;
    g.strokeStyle='rgba(216,168,102,'+(0.30+Math.random()*0.40)+')';g.lineWidth=1.1+Math.random()*1.2;
    g.beginPath();g.moveTo(fx,-8);
    g.bezierCurveTo(fx+Math.sin(ff)*fo,h*0.28,fx-Math.sin(ff+1.6)*fo,h*0.55,
      fx+Math.sin(ff+3.1)*fo*0.8,h*0.80);
    g.quadraticCurveTo(fx-Math.sin(ff+4.2)*fo*0.5,h*0.93,fx+4,h+8);
    g.stroke();
  }
  for(var k=0;k<70;k++){
    var dx=2+Math.random()*(w-4),df=Math.random()*6.28;
    g.strokeStyle='rgba(38,20,8,'+(0.35+Math.random()*0.35)+')';g.lineWidth=1.6+Math.random()*1.6;
    g.beginPath();g.moveTo(dx,-8);
    g.bezierCurveTo(dx+Math.sin(df)*11,h*0.3,dx-Math.sin(df+1.6)*11,h*0.6,dx+Math.sin(df+3)*8,h+8);
    g.stroke();
  }
  g.globalAlpha=1;
  /* bordas laterais e ponta desvanecem em pluma: nada de corte duro */
  g.globalCompositeOperation='destination-out';
  var lado=g.createLinearGradient(0,0,w,0);
  lado.addColorStop(0,'rgba(0,0,0,1)');lado.addColorStop(0.055,'rgba(0,0,0,0)');
  lado.addColorStop(0.945,'rgba(0,0,0,0)');lado.addColorStop(1,'rgba(0,0,0,1)');
  g.fillStyle=lado;g.fillRect(0,0,w,h);
  var ponta=g.createLinearGradient(0,h*0.74,0,h);
  ponta.addColorStop(0,'rgba(0,0,0,0)');ponta.addColorStop(1,'rgba(0,0,0,0.98)');
  g.fillStyle=ponta;g.fillRect(0,h*0.74,w,h*0.26);
  /* entalhes verticais na ponta: fios terminando em alturas diferentes */
  for(var e=0;e<48;e++){
    var ex=Math.random()*w,ey=h*(0.72+Math.random()*0.24);
    g.fillStyle='rgba(0,0,0,'+(0.55+Math.random()*0.45)+')';
    g.fillRect(ex,ey,2+Math.random()*5,h-ey);
  }
  var raiz=g.createLinearGradient(0,0,0,h*0.030);
  raiz.addColorStop(0,'rgba(0,0,0,0.16)');raiz.addColorStop(1,'rgba(0,0,0,0)');
  g.fillStyle=raiz;g.fillRect(0,0,w,h*0.030);
  g.globalCompositeOperation='source-over';
});
texFios.wrapS=texFios.wrapT=THREE.ClampToEdgeWrapping;
function matFios(cor){
  return new THREE.MeshStandardMaterial({color:cor,map:texFios,transparent:false,
    alphaTest:0.22,side:THREE.DoubleSide,roughness:0.58,metalness:0});
}
var fiosClaro=matFios(0xf7e8d2),fiosMedio=matFios(0xe9d2ae),
    fiosEscuro=matFios(0xcdb08a),fiosFundo=matFios(0xbfae94);
var matsFios=[fiosMedio,fiosClaro,fiosEscuro,fiosMedio,fiosClaro];
function matBarba(cor){
  return new THREE.MeshStandardMaterial({color:cor,map:texFios,transparent:false,
    alphaTest:0.20,side:THREE.DoubleSide,roughness:0.62,metalness:0});
}
var matsBarba=[matBarba(0xe8d0ac),matBarba(0xf2e0c2),matBarba(0xd8bc94),matBarba(0xe8d0ac),matBarba(0xf2e0c2)];
var peleCabeca=new THREE.MeshPhysicalMaterial({color:0xdcb088,roughness:0.38,metalness:0,
  map:texPele,bumpMap:texPele,bumpScale:0.006,
  sheen:0.38,sheenRoughness:0.55,sheenColor:new THREE.Color(0xffd9ae),
  clearcoat:0.07,clearcoatRoughness:0.65});
var peleCabecaS=mat(0xcf9a68,0.56);
var cabeloMassa=mat(0xe2cdb0,0.72,{map:texCabelo,bumpMap:texCabelo,bumpScale:0.020,side:THREE.DoubleSide});
var cabeloMassaEscura=mat(0xd3bda0,0.74,{map:texCabelo,bumpMap:texCabelo,bumpScale:0.018,side:THREE.DoubleSide});
/* íris desenhada: anel límbico, raios âmbar, pupila — olho definido */
var texIris=texturaCanvas(512,512,function(g,w,h){
  var cx=w/2,cy=h/2;
  var gr=g.createRadialGradient(cx,cy,16,cx,cy,252);
  gr.addColorStop(0,'#331c0a');gr.addColorStop(0.30,'#5f3a18');
  gr.addColorStop(0.55,'#96662e');gr.addColorStop(0.78,'#b98544');
  gr.addColorStop(0.93,'#6e4823');gr.addColorStop(1,'#38200e');
  g.fillStyle=gr;g.beginPath();g.arc(cx,cy,254,0,7);g.fill();
  for(var i=0;i<520;i++){
    var a=Math.random()*6.283,r0=52+Math.random()*44,r1=172+Math.random()*68;
    g.strokeStyle=Math.random()<0.5?'rgba(216,164,92,'+(0.25+Math.random()*0.5)+')'
      :'rgba(46,24,10,'+(0.3+Math.random()*0.45)+')';
    g.lineWidth=1.5+Math.random()*1.7;
    g.beginPath();
    g.moveTo(cx+Math.cos(a)*r0,cy+Math.sin(a)*r0);
    g.quadraticCurveTo(cx+Math.cos(a+0.06)*(r0+r1)/2,cy+Math.sin(a+0.06)*(r0+r1)/2,
      cx+Math.cos(a+0.03)*r1,cy+Math.sin(a+0.03)*r1);
    g.stroke();
  }
  g.strokeStyle='rgba(24,12,5,0.95)';g.lineWidth=10;
  g.beginPath();g.arc(cx,cy,240,0,7);g.stroke();
  g.fillStyle='#0d0603';g.beginPath();g.arc(cx,cy,46,0,7);g.fill();
});
/* --- mecha macia: fita ondulada em S que afina na ponta --- */
function mechaMacia(comprimento,largura,fase,material,curvaX,curvaZ,onda,arcoX,arcoZ){
  var LIN=22,COL=6,pos=[],uv=[],idx=[];
  for(var i=0;i<=LIN;i++){
    var t=i/LIN;
    var cx=Math.sin(t*6.4+fase)*onda*Math.pow(t,0.75)+(curvaX||0)*t*t
      +(arcoX||0)*Math.sin(t*Math.PI);
    var cz=(curvaZ||0)*t*t+Math.sin(t*4.6+fase*1.7)*onda*0.45*t
      +(arcoZ||0)*Math.sin(t*Math.PI);
    var perfil=0.40+0.62*Math.sin(Math.min(t*1.5,1)*Math.PI*0.55);
    var afina=t>0.36?Math.pow(Math.cos((t-0.36)/0.64*Math.PI/2),0.72)*0.90+0.10:1;
    var w=largura*perfil*afina;
    for(var j=0;j<=COL;j++){
      var u=j/COL,sv=u*2-1;
      /* torção ao longo do fio + seção curva: nunca uma placa plana */
      var torce=Math.sin(t*4.4+fase*1.3)*0.36;
      pos.push(cx+sv*w/2*Math.cos(torce),
        -t*comprimento+Math.abs(sv)*0.030*t*t*t,
        cz+sv*w/2*Math.sin(torce)*0.62+(1-sv*sv)*0.011-sv*sv*0.009);
      uv.push(u,1-t);
    }
  }
  for(var a=0;a<LIN;a++)for(var b=0;b<COL;b++){
    var k=a*(COL+1)+b;idx.push(k,k+COL+1,k+1,k+1,k+COL+1,k+COL+2);
  }
  var g=new THREE.BufferGeometry();g.setIndex(idx);
  g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(pos),3));
  g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(uv),2));
  g.computeVertexNormals();
  return new THREE.Mesh(g,material);
}
/* física do cabelo: raiz + ponta articulada, molas macias com atraso
   e peso; a ponta atrasa mais que a raiz e assenta ao parar */
var fisicaCabelo=[];
function registraFio(grupo,profundidade,fase,peso){
  fisicaCabelo.push({g:grupo,baseY:0,baseX:0,baseZ:0,ax:0,az:0,vx:0,vz:0,
    prof:profundidade,fase:fase,peso:peso||1});
}
function ajustaBase(grupo){
  var r=fisicaCabelo[fisicaCabelo.length-2];
  r.baseX=grupo.rotation.x;r.baseY=grupo.rotation.y;r.baseZ=grupo.rotation.z;
  r.ax=r.baseX;r.az=r.baseZ;
}
function fazMecha(comprimento,largura,fase,material,curvaX,curvaZ,onda,peso,arcoX,arcoZ){
  var grupo=new THREE.Group();
  var corte=0.52;
  var cima=mechaMacia(comprimento*corte,largura,fase,material,
    (curvaX||0)*0.35,(curvaZ||0)*0.35,onda*0.65,(arcoX||0)*0.55,(arcoZ||0)*0.8);
  grupo.add(cima);
  var ponta=new THREE.Group();
  ponta.position.set(Math.sin(corte*6.4+fase)*onda*0.61+(curvaX||0)*0.12+(arcoX||0)*0.55,
    -comprimento*corte,(curvaZ||0)*0.27+(arcoZ||0)*0.80);
  var baixo=mechaMacia(comprimento*(1-corte),largura*0.86,fase+2.2,material,
    (curvaX||0)*0.65,(curvaZ||0)*0.65,onda,(arcoX||0)*0.45,(arcoZ||0)*0.35);
  ponta.add(baixo);grupo.add(ponta);
  grupo.userData.ponta=ponta;
  registraFio(grupo,0.5,fase,peso);
  registraFio(ponta,1.45,fase+1.3,(peso||1)*0.92);
  return grupo;
}
/* mecha completa: fundo opaco estreito + fios com alfa por cima,
   silhueta macia abraçando a cabeça, sem projetar para os lados */
function mechaCompleta(comprimento,largura,fase,material,curvaX,curvaZ,onda,peso,arcoX,arcoZ){
  var grupo=new THREE.Group();
  var cima=fazMecha(comprimento,largura,fase,material,curvaX,curvaZ,onda,peso,arcoX,arcoZ);
  grupo.add(cima);
  grupo.userData.filhos=[cima];
  return grupo;
}
function ajustaBaseCompleta(grupo){
  grupo.userData.filhos.forEach(function(filho){
    filho.rotation.copy(grupo.rotation);
    var idx=fisicaCabelo.length;
    /* os dois registros de cada filha: raiz é o penúltimo do par */
    for(var i=idx-1;i>=0;i--){
      if(fisicaCabelo[i].g===filho){
        var r=fisicaCabelo[i];
        r.baseX=grupo.rotation.x;r.baseY=grupo.rotation.y;r.baseZ=grupo.rotation.z;
        r.ax=r.baseX;r.az=r.baseZ;
        break;
      }
    }
  });
  grupo.rotation.set(0,0,0);
}

/* --- pescoço afunilado que funde nos ombros, pomo de adão discreto --- */
(function(){
  var perfil=[[0.092,-0.175],[0.078,-0.125],[0.062,-0.070],[0.054,-0.020],
    [0.051,0.025],[0.054,0.062],[0.050,0.085]]
    .map(function(p){return new THREE.Vector2(p[0],p[1]);});
  var pescoco=new THREE.Mesh(new THREE.LatheGeometry(perfil,44),peleCabeca);
  pescoco.scale.z=0.88;pescoco.position.z=-0.004;pescocoG.add(pescoco);
  var pomo=esfera(0.014,peleCabeca,0.85,0.72,0.52);
  pomo.position.set(0,-0.014,0.043);pescocoG.add(pomo);
  [-1,1].forEach(function(lado){
    var trap=esfera(0.054,peleCabeca,1.35,0.44,0.78);
    trap.position.set(lado*0.080,-0.128,-0.012);
    trap.rotation.z=lado*-0.42;pescocoG.add(trap);
  });
  var sombra=esfera(0.054,mat(0x8a5a36,0.8,{transparent:true,opacity:0.16}),1.0,0.5,0.85);
  sombra.position.set(0,0.036,0.004);pescocoG.add(sombra);
})();

/* --- rosto oval esculpido: testa suave, maçãs, mandíbula que afina --- */
var rostoGeo=(function(){
  var g=new THREE.SphereGeometry(0.118,64,48),pos=g.attributes.position;
  function ss(a,b,x){var t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);}
  for(var i=0;i<pos.count;i++){
    var x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);
    var nx=x/0.118,ny=y/0.118,nz=z/0.118;
    var largura=0.90+0.055*Math.exp(-Math.pow((ny+0.04)/0.30,2))
      -0.24*ss(-0.22,-0.95,ny)+0.015*ss(0.45,0.95,ny);
    x*=largura;
    z*=0.94-0.05*ss(0,-0.9,ny);
    if(nz>0.15){
      z+=0.0038*Math.exp(-Math.pow((ny-0.32)/0.15,2))*nz;
      z-=0.0036*Math.exp(-Math.pow((Math.abs(nx)-0.33)/0.19,2))
        *Math.exp(-Math.pow((ny-0.17)/0.14,2))*nz;
      z+=0.0042*Math.exp(-Math.pow((Math.abs(nx)-0.56)/0.23,2))
        *Math.exp(-Math.pow((ny+0.04)/0.23,2))*nz;
      z-=0.0022*Math.exp(-Math.pow((ny+0.36)/0.12,2))*nz;
      if(ny<-0.74)z+=0.006*ss(-0.74,-1,ny)*nz;
      if(ny>0.40)z*=0.975;
    }
    if(ny<0)y*=1.08;
    pos.setXYZ(i,x,y,z);
  }
  g.computeVertexNormals();return g;
})();
var rosto=new THREE.Mesh(rostoGeo,peleCabeca);
rosto.scale.set(0.94,1.13,1);rosto.position.y=0.082;HC.add(rosto);
var luzTesta=esfera(0.030,mat(0xf2c896,0.5,{transparent:true,opacity:0.12}),1.35,0.85,0.35);
luzTesta.position.set(0,0.168,0.082);HC.add(luzTesta);
[-1,1].forEach(function(lado){
  var maca=esfera(0.026,mat(0xbc7448,0.7,{transparent:true,opacity:0.12}),1.1,0.7,0.36);
  maca.position.set(lado*0.054,0.056,0.074);maca.rotation.y=lado*0.55;HC.add(maca);
  var orelha=esfera(0.025,peleCabeca,0.36,0.86,0.60);
  orelha.position.set(lado*0.092,0.066,-0.004);HC.add(orelha);
  var orelhaInt=esfera(0.015,peleCabecaS,0.28,0.68,0.48);
  orelhaInt.position.set(lado*0.097,0.066,-0.002);HC.add(orelhaInt);
  var helix=tuboCurvo([new THREE.Vector3(lado*0.098,0.082,0.006),
    new THREE.Vector3(lado*0.101,0.066,-0.004),
    new THREE.Vector3(lado*0.097,0.050,-0.002)],0.0028,peleCabecaS);
  HC.add(helix);
});

/* --- nariz reto do esboço: glabela suave, ponte larga fundindo no
       rosto, dorso reto, ponta definida e arredondada, asas cheias,
       narinas escuras e legíveis, columela e sulcos alares --- */
(function(){
  var glabela=esfera(0.0135,peleCabeca,1.25,0.72,0.52);
  glabela.position.set(0,0.114,0.099);HC.add(glabela);
  var ponte=capsula(0.0126,0.042,peleCabeca);
  ponte.position.set(0,0.086,0.105);ponte.rotation.x=0.09;ponte.scale.set(0.92,1,0.82);HC.add(ponte);
  var dorso=esfera(0.0138,peleCabeca,0.86,1.72,0.60);
  dorso.position.set(0,0.076,0.110);dorso.rotation.x=0.08;HC.add(dorso);
  [-1,1].forEach(function(lado){
    var parede=esfera(0.0115,peleCabeca,0.62,1.85,0.62);
    parede.position.set(lado*0.0105,0.074,0.101);parede.rotation.x=0.08;
    parede.rotation.z=lado*0.10;HC.add(parede);
  });
  var supraponta=esfera(0.0118,peleCabeca,0.94,0.72,0.80);
  supraponta.position.set(0,0.056,0.110);HC.add(supraponta);
  var ponta=esfera(0.0155,peleCabeca,1.10,0.86,0.96);
  ponta.position.set(0,0.045,0.122);HC.add(ponta);
  var luzPonta=esfera(0.0062,mat(0xf4cf9e,0.42,{transparent:true,opacity:0.32}),1.10,0.68,0.48);
  luzPonta.position.set(0,0.051,0.125);HC.add(luzPonta);
  var luzPonte=esfera(0.0072,mat(0xf2c896,0.5,{transparent:true,opacity:0.06}),0.34,2.2,0.36);
  luzPonte.position.set(0,0.084,0.113);luzPonte.rotation.x=0.09;HC.add(luzPonte);
  var columela=esfera(0.0068,peleCabeca,0.78,1.20,0.78);
  columela.position.set(0,0.033,0.109);HC.add(columela);
  var baseSombra=esfera(0.0095,mat(0x9a6238,0.8,{transparent:true,opacity:0.38}),1.55,0.42,0.55);
  baseSombra.position.set(0,0.027,0.104);HC.add(baseSombra);
  [-1,1].forEach(function(lado){
    var asa=esfera(0.0112,peleCabeca,1.14,0.88,0.96);
    asa.position.set(lado*0.0162,0.038,0.107);asa.rotation.y=lado*0.38;HC.add(asa);
    var asaTopo=esfera(0.0078,peleCabeca,0.90,0.62,0.74);
    asaTopo.position.set(lado*0.0148,0.045,0.103);HC.add(asaTopo);
    var narina=esfera(0.0076,mat(0x1c0d04,0.92),1.38,0.62,0.72);
    narina.position.set(lado*0.0088,0.0318,0.1210);narina.rotation.z=lado*-0.28;HC.add(narina);
    var sulcoAlar=tuboCurvo([new THREE.Vector3(lado*0.0195,0.049,0.103),
      new THREE.Vector3(lado*0.0235,0.039,0.101),
      new THREE.Vector3(lado*0.0225,0.029,0.098)],0.0018,
      mat(0x85522c,0.8,{transparent:true,opacity:0.85}));
    HC.add(sulcoAlar);
    var sulco=tuboCurvo([new THREE.Vector3(lado*0.0205,0.035,0.100),
      new THREE.Vector3(lado*0.0255,0.020,0.098),
      new THREE.Vector3(lado*0.0280,0.006,0.095)],0.0016,
      mat(0x8f5a34,0.8,{transparent:true,opacity:0.70}));
    HC.add(sulco);
    var sombraLado=esfera(0.0105,mat(0xa87044,0.8,{transparent:true,opacity:0.28}),0.55,2.0,0.48);
    sombraLado.position.set(lado*0.0145,0.074,0.099);sombraLado.rotation.x=0.08;HC.add(sombraLado);
  });
  var filtro=esfera(0.0072,peleCabecaS,0.52,1.1,0.40);
  filtro.position.set(0,0.022,0.103);HC.add(filtro);
})();

/* --- olhos amendoados grandes e definidos, serenos, simétricos,
       olhando para frente: branco, íris desenhada centrada, pálpebras,
       linha de cílios, vinco e sobrancelha arqueada espelhada --- */
var olhos=[];
[-1,1].forEach(function(lado){
  var cx=lado*0.0395,cy=0.1080;
  var olhoG=new THREE.Group();olhoG.position.set(cx,cy,0);HC.add(olhoG);
  var cavidade=esfera(0.0200,mat(0xa87044,0.75,{transparent:true,opacity:0.25}),1.46,0.78,0.30);
  cavidade.position.set(0,0.001,0.094);cavidade.rotation.y=lado*-0.10;olhoG.add(cavidade);
  var branco=esfera(0.0196,mat(0xf6ecd8,0.24),1.42,0.74,0.42);
  branco.position.set(0,0,0.0985);branco.rotation.y=lado*-0.08;olhoG.add(branco);
  var iris=new THREE.Mesh(new THREE.CircleGeometry(0.0148,64),
    new THREE.MeshPhysicalMaterial({map:texIris,roughness:0.22,metalness:0,
      clearcoat:0.7,clearcoatRoughness:0.25}));
  iris.position.set(0,-0.0004,0.1078);olhoG.add(iris);
  var brilho=esfera(0.0034,mat(0xffffff,0.10),1,1,0.5);
  brilho.position.set(-0.0038,0.0040,0.1083);olhoG.add(brilho);
  var brilho2=esfera(0.0012,mat(0xffe9c4,0.16),1,1,0.5);
  brilho2.position.set(0.0042,-0.0032,0.1081);olhoG.add(brilho2);
  var caruncula=esfera(0.0032,mat(0xc98a72,0.55),1,0.75,0.5);
  caruncula.position.set(-lado*0.0215,-0.0012,0.100);olhoG.add(caruncula);
  /* pálpebra superior serena descendo sobre o topo da íris */
  var palpebra=esfera(0.0172,peleCabeca,1.52,0.34,0.36);
  palpebra.position.set(0,0.0152,0.0964);palpebra.rotation.y=lado*-0.08;olhoG.add(palpebra);
  var palpebraBaixo=esfera(0.0152,peleCabeca,1.42,0.30,0.30);
  palpebraBaixo.position.set(0,-0.0116,0.0968);palpebraBaixo.rotation.y=lado*-0.08;olhoG.add(palpebraBaixo);
  var vinco=tuboCurvo([new THREE.Vector3(-lado*0.023,0.0098,0.098),
    new THREE.Vector3(-lado*0.010,0.0138,0.102),
    new THREE.Vector3(lado*0.008,0.0142,0.101),
    new THREE.Vector3(lado*0.023,0.0094,0.094)],0.0014,
    mat(0x8a5630,0.8,{transparent:true,opacity:0.80}));
  olhoG.add(vinco);
  /* linha de cílios acompanhando a amêndoa, cantos afilados */
  var cilios=tuboCurvo([new THREE.Vector3(-lado*0.0272,0.0006,0.0995),
    new THREE.Vector3(-lado*0.0165,0.0078,0.1052),
    new THREE.Vector3(-lado*0.004,0.0106,0.1074),
    new THREE.Vector3(lado*0.010,0.0102,0.1060),
    new THREE.Vector3(lado*0.021,0.0066,0.1022),
    new THREE.Vector3(lado*0.0272,0.0010,0.0966)],0.0023,mat(0x2e1a0c,0.60));
  olhoG.add(cilios);
  var ciliosBaixo=tuboCurvo([new THREE.Vector3(-lado*0.020,-0.0046,0.100),
    new THREE.Vector3(0,-0.0082,0.1035),
    new THREE.Vector3(lado*0.020,-0.0042,0.0975)],0.0011,
    mat(0x5f3a20,0.8,{transparent:true,opacity:0.66}));
  olhoG.add(ciliosBaixo);
  olhos.push(olhoG);
  /* sobrancelha longa e arqueada, cheia na raiz e afilando na cauda */
  var sobraG=new THREE.Group();
  sobraG.position.set(cx,0.1275,0.1035);sobraG.rotation.y=lado*-0.20;HC.add(sobraG);
  var sobra=tuboCurvo([new THREE.Vector3(-lado*0.029,-0.0024,0.002),
    new THREE.Vector3(-lado*0.015,0.0026,0.004),
    new THREE.Vector3(lado*0.002,0.0058,0.003),
    new THREE.Vector3(lado*0.018,0.0020,0.000),
    new THREE.Vector3(lado*0.030,-0.0036,-0.004)],0.0044,mat(0x3a2412,0.66));
  sobra.scale.z=0.55;sobraG.add(sobra);
  var sobraFina=tuboCurvo([new THREE.Vector3(-lado*0.024,0.0018,0.001),
    new THREE.Vector3(-lado*0.008,0.0052,0.003),
    new THREE.Vector3(lado*0.010,0.0046,0.001),
    new THREE.Vector3(lado*0.025,-0.0008,-0.004)],0.0020,mat(0x6b4423,0.72));
  sobraFina.scale.z=0.5;sobraG.add(sobraFina);
});

/* --- boca serena e cheia, lábios naturais visíveis, arco do cupido,
       cantos definidos, livre da barba e do bigode --- */
(function(){
  var matLabioSup=mat(0x9e5240,0.48),matLabioInf=mat(0xbc7754,0.46);
  [-1,1].forEach(function(lado){
    var lobo=esfera(0.0146,matLabioSup,1.52,0.50,0.60);
    lobo.position.set(lado*0.0130,0.0134,0.0976);lobo.rotation.z=lado*-0.10;HC.add(lobo);
    var canto=esfera(0.0052,mat(0x8a4c38,0.58),1.05,0.62,0.60);
    canto.position.set(lado*0.0292,0.0104,0.0926);HC.add(canto);
    var vincoCanto=tuboCurvo([new THREE.Vector3(lado*0.0292,0.0104,0.0940),
      new THREE.Vector3(lado*0.0328,0.0062,0.0908)],0.0014,
      mat(0x7c4630,0.7,{transparent:true,opacity:0.68}));
    HC.add(vincoCanto);
  });
  var cupido=esfera(0.0062,matLabioSup,1.15,0.55,0.55);
  cupido.position.set(0,0.0152,0.0985);HC.add(cupido);
  var labioInf=esfera(0.0172,matLabioInf,1.70,0.66,0.62);
  labioInf.position.set(0,0.0018,0.0976);HC.add(labioInf);
  var luzLabio=esfera(0.0078,mat(0xd09672,0.42,{transparent:true,opacity:0.85}),1.5,0.40,0.40);
  luzLabio.position.set(0,0.0008,0.103);HC.add(luzLabio);
  var linha=tuboCurvo([new THREE.Vector3(-0.0292,0.0116,0.0946),
    new THREE.Vector3(-0.0145,0.0074,0.1016),
    new THREE.Vector3(-0.004,0.0094,0.1030),
    new THREE.Vector3(0.004,0.0094,0.1030),
    new THREE.Vector3(0.0145,0.0074,0.1016),
    new THREE.Vector3(0.0292,0.0116,0.0946)],0.0030,mat(0x4f2818,0.60));
  HC.add(linha);
  var sombraAbaixo=esfera(0.010,mat(0xa06a42,0.8,{transparent:true,opacity:0.22}),1.7,0.42,0.4);
  sombraAbaixo.position.set(0,-0.0075,0.094);HC.add(sombraAbaixo);
})();

/* --- bigode varrido em mechas finas ligando na barba, sem cobrir a boca --- */
[-1,1].forEach(function(lado){
  for(var f=0;f<3;f++){
    var bigode=fazMecha(0.028+f*0.005,0.013-f*0.0015,lado*(2.1+f*1.3),
      matsBarba[(f+1)%5],lado*0.012,0.004,0.0026,0.20);
    bigode.position.set(lado*(0.003+f*0.007),0.033-f*0.002,0.098-f*0.002);
    bigode.rotation.z=lado*(1.28-f*0.22);bigode.rotation.y=lado*-0.14;
    ajustaBase(bigode);HC.add(bigode);
  }
});

/* --- barba curta e cheia seguindo a mandíbula: linha da bochecha baixa,
       mechas finas em camadas descendo, queixo arredondado, costeletas
       ligando no cabelo, boca e nariz livres, sem bloco escuro --- */
(function(){
  var fundoGeo=new THREE.SphereGeometry(0.100,48,36);
  var pos=fundoGeo.attributes.position;
  for(var i=0;i<pos.count;i++){
    var x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);
    var teto=-0.048+Math.pow(Math.abs(x)/0.082,2)*0.078;
    if(z>-0.02&&y>teto){
      var f=0.78;pos.setXYZ(i,x*f,y*f-0.014,z*f);
    }
  }
  fundoGeo.computeVertexNormals();
  var fundo=new THREE.Mesh(fundoGeo,cabeloMassaEscura);
  fundo.scale.set(0.70,0.50,0.67);fundo.position.set(0,-0.033,-0.005);HC.add(fundo);
  for(var camada=0;camada<3;camada++){
    var n=23-camada*3;
    for(var k=0;k<n;k++){
      var a=(k/(n-1)-0.5)*2.30;
      var centro=Math.cos(a),ladoA=Math.sin(a);
      var comp=(0.028+centro*0.026+((k*29+camada*13)%7)*0.0018)*(1-camada*0.07);
      var mecha=fazMecha(comp,0.031-camada*0.002,k*1.37+camada*2.4,
        matsBarba[(k+camada)%5],ladoA*0.008,0.010,0.0034,0.24);
      mecha.position.set(ladoA*(0.068-camada*0.004),
        -0.042+Math.abs(ladoA)*0.054-camada*0.004,
        centro*(0.070-camada*0.003)+0.014+camada*0.006);
      mecha.rotation.y=a*0.80;mecha.rotation.x=0.10+centro*0.08;
      ajustaBase(mecha);HC.add(mecha);
    }
  }
  [-0.020,-0.010,0,0.010,0.020].forEach(function(dx,i){
    var ponta=fazMecha(0.058-Math.abs(dx)*0.55,0.029,i*2.2,matsBarba[i%5],dx*0.35,0.013,0.004,0.28);
    ponta.position.set(dx,-0.042,0.078-Math.abs(dx)*0.35);
    ponta.rotation.x=0.15;ajustaBase(ponta);HC.add(ponta);
  });
  [-1,1].forEach(function(lado){
    for(var f=0;f<4;f++){
      var cost=fazMecha(0.118-f*0.011,0.026,f*1.9+lado,matsBarba[f%5],
        lado*0.003,0.006,0.005,0.32);
      cost.position.set(lado*(0.088-f*0.004),0.078-f*0.008,0.034-f*0.013);
      cost.rotation.y=lado*(0.55-f*0.10);ajustaBase(cost);HC.add(cost);
    }
  });
})();

/* --- cabelo do esboço: risca ao meio, mechas macias e onduladas
       varrendo do topo e abraçando o rosto, caindo ao longo das
       bochechas e dos ombros até o peito e o meio das costas.
       Mechas estreitas em muitas camadas, pontas escalonadas em pluma,
       nenhuma placa grossa, nenhum fim curto e volumoso. --- */
(function(){
  /* casca de cabelo MAIOR que o rosto em toda a volta, cobrindo o topo
     inteiro sem nenhum vão de pele: abertura só na face, com linha do
     cabelo irregular e macia (testa alta no centro, têmporas abraçando,
     laterais descendo ao lado das orelhas, nuca baixa atrás).
     As mechas onduladas vão por cima e quebram qualquer ar de calota. */
  var cascaGeo=new THREE.SphereGeometry(0.119,52,38);
  var pos=cascaGeo.attributes.position;
  function ss2(a,b,x){var t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);}
  for(var i=0;i<pos.count;i++){
    var x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);
    var nx=x/0.119,ny=y/0.119,nz=z/0.119;
    /* altura da linha do cabelo conforme a direção: frente alta,
       lado médio, costas baixa */
    var linha;
    if(nz>=0)linha=-0.10+0.92*Math.pow(nz,1.35)+0.07*Math.max(0,1-Math.abs(nx)/0.38)*Math.pow(nz,2);
    else linha=-0.10+0.58*nz;
    if(nz>0.15)linha+=Math.sin(nx*15.0+nz*7.0)*0.028+Math.sin(nx*31.0)*0.012;
    /* abaixo da linha a casca mergulha para dentro da cabeça aos poucos */
    var emerge=ss2(linha-0.20,linha+0.045,ny);
    var escala=0.74+0.26*emerge;
    x*=escala;y*=escala;z*=escala;
    /* sulcos varrendo da risca ao meio para os lados */
    var sulco=(Math.sin(Math.atan2(nx,Math.max(ny,0.10))*11.0+nz*2.4)*0.0026
      +Math.sin(nx*26.0-nz*7.0+ny*4.0)*0.0013)*emerge;
    var r=Math.hypot(x,y,z)||1;
    x+=x/r*sulco;y+=y/r*sulco;z+=z/r*sulco;
    /* leve achatamento no topo, sem cúpula dura */
    if(ny>0.72)y-=0.0045*(ny-0.72)/0.28*emerge;
    pos.setXYZ(i,x,y,z);
  }
  cascaGeo.computeVertexNormals();
  var casca=new THREE.Mesh(cascaGeo,cabeloMassa);
  casca.scale.set(0.962,1.145,1.018);casca.position.set(0,0.088,-0.010);HC.add(casca);
  /* risca ao meio: sulco escuro e estreito entre as mechas, nunca pele */
  var risca=esfera(0.026,mat(0x33200f,0.85),0.15,0.10,2.10);
  risca.position.set(0,0.2175,0.006);risca.rotation.x=0.16;HC.add(risca);
})();
/* mechas varrendo da risca ao meio, da testa até a nuca */
[-1,1].forEach(function(lado){
  for(var f=0;f<11;f++){
    var t=f/10;
    var topo=mechaCompleta(0.46+((f*41)%9)*0.011,0.044,f*0.72+lado*0.7,matsFios[f%5],
      lado*-0.050,-0.012-t*0.018,0.027,0.78,lado*0.052,0.010);
    topo.position.set(lado*(0.004+t*0.036),0.224-t*t*0.040,0.052-t*0.138);
    topo.rotation.z=lado*(0.42-t*0.20);
    topo.rotation.y=lado*(0.08+t*0.60);
    ajustaBaseCompleta(topo);HC.add(topo);
  }
});
/* mechas da linha do cabelo emoldurando a testa e as têmporas */
[-1,1].forEach(function(lado){
  for(var f=0;f<7;f++){
    var t=f/6;
    var frente=mechaCompleta(0.43-t*0.020+((f*31)%7)*0.010,0.040,f*0.75+lado*0.5,
      matsFios[(f+2)%5],lado*-0.036,-0.010,0.028,0.85,lado*0.046,0.010);
    frente.position.set(lado*(0.054+t*0.040),0.210-t*0.048,0.046-t*0.038);
    frente.rotation.z=lado*(0.32-t*0.16);
    frente.rotation.y=lado*(0.05+t*0.45);
    ajustaBaseCompleta(frente);HC.add(frente);
  }
});
/* v1.28 ESBOCO 360 (vista da frente): 2 mechas longas de cada lado
   caindo das têmporas até o PEITO, emoldurando o rosto por fora das
   mechas da linha do cabelo — no esboço o cabelo da frente chega ao
   peito dos dois lados. Física igual às outras mechas. */
[-1,1].forEach(function(lado){
  for(var f=0;f<2;f++){
    var peito=mechaCompleta(0.50-f*0.02,0.042,f*1.1+lado*0.9,matsFios[(f+1)%5],
      lado*-0.030,-0.008,0.030,0.90,lado*0.040,0.012);
    peito.position.set(lado*(0.082+f*0.012),0.205-f*0.012,0.062-f*0.010);
    peito.rotation.z=lado*0.30;peito.rotation.y=lado*0.25;
    ajustaBaseCompleta(peito);HC.add(peito);
  }
});
/* laterais: muitas mechas estreitas em camadas ao redor da cabeça,
   da frente para trás, abraçando o rosto e caindo sobre os ombros */
var mechas=[];
[-1,1].forEach(function(lado){
  for(var camada=0;camada<2;camada++){
    for(var f=0;f<11;f++){
      var t=f/10;
      var phi=0.34+t*2.26;
      var grupo=mechaCompleta(0.395+((f*37+camada*17)%11)/10*0.095,
        0.033-(f%3)*0.002,f*0.85+lado*1.1+camada*1.7,matsFios[(f+camada)%5],
        0,-0.030-t*0.008,0.036,1,0,0.010-camada*0.004);
      grupo.position.set(
        lado*(0.090+camada*0.007)*Math.sin(phi),
        0.192-Math.sin(phi)*0.034-camada*0.010,
        0.095*Math.cos(phi)-0.012+camada*0.004);
      grupo.rotation.y=lado*phi*0.94;
      grupo.rotation.z=lado*0.02;
      ajustaBaseCompleta(grupo);HC.add(grupo);mechas.push(grupo);
    }
  }
  /* fios finos soltos por cima, quebrando qualquer silhueta reta */
  for(var s2=0;s2<7;s2++){
    var t2=s2/6,phi2=0.52+t2*1.95;
    var fino=fazMecha(0.42+((s2*53)%10)/10*0.075,0.015,s2*2.9+lado,
      matsFios[(s2+1)%5],0,-0.026-t2*0.008,0.020,0.85,0,0.012);
    fino.position.set(lado*0.100*Math.sin(phi2),0.184-Math.sin(phi2)*0.030,
      0.100*Math.cos(phi2)-0.010);
    fino.rotation.y=lado*phi2*0.94;
    fino.rotation.z=lado*0.015;
    ajustaBase(fino);HC.add(fino);mechas.push(fino);
  }
});
/* costas: mechas onduladas escalonadas até o meio das costas */
var cabeloCostas=new THREE.Group();
cabeloCostas.position.set(0,0.132,-0.098);HC.add(cabeloCostas);
(function(){
  for(var camada=0;camada<2;camada++){
    for(var i=0;i<12;i++){
      var x=(i/11-0.5)*(0.172-camada*0.018);
      var mecha=mechaCompleta(0.49+Math.cos(x*7)*0.035+((i*31+camada*13)%7)*0.011,
        0.040,i*0.85+camada*1.6,matsFios[(i+camada)%5],x*0.30,-0.018,0.026,1,0,0.011-camada*0.004);
      mecha.position.set(x,0.016-camada*0.014,-Math.abs(x)*0.24+camada*0.008);
      mecha.rotation.y=-x*1.25;
      ajustaBaseCompleta(mecha);cabeloCostas.add(mecha);
    }
  }
})();
/* estado da física da cabeça/pescoço/cabelo (molas com peso e atraso) */
var caudaFis={x:0,z:0,vx:0,vz:0};
var cabFis={x:0,y:0,z:0,vx:0,vy:0,vz:0,py:0,vpy:0,
  costasX:0.06,costasZ:0,velAnt:0,vyAnt:0};
/* v1.27 — física da roupa e da mão: molas com peso (k=18, c=5, a mesma
   do cabelo/grama do Prime), para a roupa e a mão atrasarem e
   assentarem em vez de seguirem o corpo na hora. */
var saiaFis={x:0,z:0,vx:0,vz:0};
var abreSaiaSuave=1;
var maoFisE={x:0,z:0,vx:0,vz:0,px:0,pz:0,curl:0.28};
var maoFisD={x:0,z:0,vx:0,vz:0,px:0,pz:0,curl:0.28};
var mangaFisE={x:0,z:0,vx:0,vz:0};
var mangaFisD={x:0,z:0,vx:0,vz:0};
var marteloFis={ang:-0.4,vel:0};
var peFisE={rol:0,vel:0};
var peFisD={rol:0,vel:0};
var orarMao=0;
var mantoVento={v:0,vel:0};
/* braços: manga larga até o pulso, mão alongada com dedos */
function fazBraco(lado){
  /* manga solta de sino com dobras, sem tubo e sem esfera de ombro destacada */
  var mangaCima=new THREE.Mesh(mangaGeo(
    [[0.058,0.04],[0.062,-0.20],[0.059,-0.48],[0.056,-0.78],[0.058,-1]],0.003),M.tunica);
  raiz.add(mangaCima);
  var ombroG=esfera(0.074,M.tunica,1.05,0.80,0.95);raiz.add(ombroG);
  var cotoveloG=esfera(0.052,M.tunica,1,0.9,1);raiz.add(cotoveloG);
  var mangaBaixo=new THREE.Mesh(mangaGeo(
    [[0.058,0.22],[0.060,0.02],[0.062,-0.26],[0.072,-0.56],[0.086,-0.83],[0.096,-1]],0.006),M.tunica);
  raiz.add(mangaBaixo);
  var maoG=new THREE.Group();raiz.add(maoG);
  /* boca larga da manga no pulso, com interior em sombra suave */
  var punho=new THREE.Mesh(new THREE.TorusGeometry(0.094,0.008,12,40),M.tunicaS);
  punho.rotation.x=Math.PI/2;punho.position.y=0.012;maoG.add(punho);
  var interior=new THREE.Mesh(new THREE.CircleGeometry(0.088,32),
    mat(0xbfae8e,0.95,{side:THREE.DoubleSide}));
  interior.rotation.x=Math.PI/2;interior.position.y=0.006;maoG.add(interior);
  /* mão alongada do esboço: pulso, palma com dorso e eminências,
     4 dedos separados em três falanges com juntas e unhas,
     polegar oposto em duas falanges — nada de bloco, nada escondido */
  var matUnha=mat(0xeccdb2,0.38);
  var pulso=new THREE.Mesh(membroGeo(0.027,0.030),M.pele);
  pulso.scale.y=0.075;pulso.scale.z=0.82;pulso.position.y=0.012;maoG.add(pulso);
  var palma=esfera(0.044,M.pele,0.80,1.32,0.40);
  palma.position.set(0,-0.072,0.002);maoG.add(palma);
  var dorsoMao=esfera(0.038,M.pele,0.86,1.22,0.36);
  dorsoMao.position.set(0,-0.068,0.012);maoG.add(dorsoMao);
  var tenar=esfera(0.026,M.pele,0.78,1.25,0.62);
  tenar.position.set(lado*-0.026,-0.062,0.010);tenar.rotation.z=lado*0.35;maoG.add(tenar);
  var hipotenar=esfera(0.022,M.pele,0.70,1.20,0.55);
  hipotenar.position.set(lado*0.028,-0.070,0.008);maoG.add(hipotenar);
  var dedos=[];
  var comprimentos=[0.078,0.090,0.084,0.064];
  var raios=[0.0126,0.0130,0.0126,0.0112];
  for(var d=0;d<4;d++){
    var bx=-0.0345+d*0.023;
    var dedoG=new THREE.Group();
    dedoG.position.set(bx,-0.122-Math.abs(d-1.5)*0.004,0.006);
    dedoG.rotation.z=(d-1.5)*0.075;
    dedoG.rotation.x=0.06;
    maoG.add(dedoG);dedos.push(dedoG);
    var junta=esfera(raios[d]*1.12,M.pele,1,0.9,0.92);dedoG.add(junta);
    var y=0,curva=0.05;
    var fracoes=[0.42,0.33,0.25];
    for(var seg=0;seg<3;seg++){
      var comp=comprimentos[d]*fracoes[seg];
      var falange=capsula(raios[d]*(1-seg*0.13),comp*0.82,M.pele);
      falange.scale.z=0.88;
      falange.position.set(0,y-comp/2,Math.sin(curva)*comp*0.4);
      falange.rotation.x=curva;
      dedoG.add(falange);
      if(seg<2){
        var junta2=esfera(raios[d]*(0.98-seg*0.12),M.pele,1,0.88,0.9);
        junta2.position.set(0,y-comp,Math.sin(curva)*comp*0.8);
        dedoG.add(junta2);
      }
      y-=comp;curva+=0.10;
    }
    var unha=esfera(0.0082,matUnha,0.82,1.25,0.34);
    unha.position.set(0,y+0.010,0.0105);
    unha.rotation.x=0.28;
    dedoG.add(unha);
    var pontaDedo=esfera(raios[d]*0.80,M.pele,0.95,1.05,0.9);
    pontaDedo.position.set(0,y+0.002,0.004);
    dedoG.add(pontaDedo);
  }
  /* polegar oposto, afastado da palma, com unha */
  var polegarG=new THREE.Group();
  polegarG.position.set(lado*-0.038,-0.058,0.014);
  polegarG.rotation.z=lado*-0.58;
  polegarG.rotation.x=-0.18;
  polegarG.rotation.y=lado*0.25;
  maoG.add(polegarG);
  var metacarpo=capsula(0.0150,0.032,M.pele);
  metacarpo.scale.z=0.85;metacarpo.position.y=-0.024;polegarG.add(metacarpo);
  var juntaP=esfera(0.0125,M.pele,1,0.9,0.9);juntaP.position.y=-0.050;polegarG.add(juntaP);
  var falangeP=capsula(0.0126,0.030,M.pele);
  falangeP.scale.z=0.86;falangeP.position.set(0,-0.072,0.004);falangeP.rotation.x=0.14;
  polegarG.add(falangeP);
  var unhaP=esfera(0.0088,matUnha,0.85,1.2,0.34);
  unhaP.position.set(0,-0.088,0.011);unhaP.rotation.x=0.3;polegarG.add(unhaP);
  return {lado:lado,mangaCima:mangaCima,mangaBaixo:mangaBaixo,maoG:maoG,ombroG:ombroG,cotoveloG:cotoveloG,
    dedos:dedos,polegar:polegarG,
    ombro:new THREE.Vector3(),cotovelo:new THREE.Vector3(),pulso:new THREE.Vector3()};
}
var bracoE=fazBraco(-1),bracoD=fazBraco(1);
/* pernas sob a barra + pés com sandálias de tiras */
var planoPerna=new THREE.Plane(new THREE.Vector3(0,-1,0),0.16);
var pelePerna=M.pele.clone();pelePerna.clippingPlanes=[planoPerna];
var pelePernaS=M.peleS.clone();pelePernaS.clippingPlanes=[planoPerna];
function fazPerna(lado){
  var coxa=new THREE.Mesh(membroGeo(0.054,0.042),pelePernaS);raiz.add(coxa);
  var canela=new THREE.Mesh(membroGeo(0.040,0.030),pelePerna);raiz.add(canela);
  var peG=new THREE.Group();raiz.add(peG);
  /* pé do esboço: calcanhar, arco, dorso que desce, antepé largo e
     5 dedos separados com unhas, sobre sola de couro com tiras
     cruzadas, poste entre os dedos e tira no tornozelo */
  var matUnhaPe=mat(0xeccdb2,0.4);
  var sola=esfera(0.084,M.couro,0.72,0.15,1.78);sola.position.set(0,-0.050,0.052);peG.add(sola);
  var solaFrente=esfera(0.060,M.couro,0.92,0.16,1.05);solaFrente.position.set(0,-0.046,0.128);peG.add(solaFrente);
  var calcanharSola=esfera(0.052,M.couro,0.82,0.20,0.95);calcanharSola.position.set(0,-0.052,-0.038);peG.add(calcanharSola);
  var calcanhar=esfera(0.044,M.pele,0.80,0.82,0.95);calcanhar.position.set(0,-0.012,-0.038);peG.add(calcanhar);
  var arco=esfera(0.058,M.pele,0.66,0.52,1.45);arco.position.set(0,-0.016,0.030);peG.add(arco);
  var dorsoPe=esfera(0.052,M.pele,0.72,0.46,1.30);
  dorsoPe.position.set(0,-0.020,0.072);dorsoPe.rotation.x=0.16;peG.add(dorsoPe);
  var antepe=esfera(0.052,M.pele,0.94,0.42,0.95);antepe.position.set(0,-0.030,0.118);peG.add(antepe);
  var tornozeloPele=esfera(0.040,M.pele,0.85,0.95,0.95);tornozeloPele.position.set(0,0.012,-0.012);peG.add(tornozeloPele);
  [-1,1].forEach(function(l2){
    var maleolo=esfera(0.014,M.pele,0.7,0.9,0.9);
    maleolo.position.set(l2*0.034,0.004,-0.010);peG.add(maleolo);
  });
  var dedosPe=[0.030,0.026,0.023,0.019,0.015];
  for(var d=0;d<5;d++){
    var ordem=lado>0?d:4-d;
    var comp=dedosPe[ordem];
    var raio=0.0145-ordem*0.0017;
    var dx=-0.038+d*0.019;
    var dedoG=new THREE.Group();
    dedoG.position.set(dx,-0.036,0.152-Math.abs(ordem-0.6)*0.004);
    dedoG.rotation.y=(d-2)*0.05;
    peG.add(dedoG);
    var fal1=capsula(raio,comp*0.55,M.pele);
    fal1.rotation.x=Math.PI/2-0.22;fal1.scale.y=1;
    fal1.position.set(0,0.001,comp*0.30);dedoG.add(fal1);
    var fal2=capsula(raio*0.86,comp*0.38,M.pele);
    fal2.rotation.x=Math.PI/2-0.38;
    fal2.position.set(0,-0.003,comp*0.78);dedoG.add(fal2);
    var unha=esfera(raio*0.72,matUnhaPe,0.85,0.34,1.15);
    unha.position.set(0,raio*0.72,comp*0.92);unha.rotation.x=-0.35;dedoG.add(unha);
  }
  /* tiras cruzadas de couro sobre o dorso + poste entre os dedos */
  [[-0.040,0.122,0.038,0.028],[0.040,0.122,-0.038,0.028],
   [-0.042,0.034,0.040,0.112],[0.042,0.034,-0.040,0.112]].forEach(function(q){
    var tira=tuboCurvo([
      new THREE.Vector3(q[0],-0.038,q[1]),
      new THREE.Vector3(q[0]*0.30,0.006,(q[1]+q[3])/2),
      new THREE.Vector3(q[2],-0.038,q[3])],0.0102,M.couro);
    peG.add(tira);
  });
  var tiraFrente=tuboCurvo([
    new THREE.Vector3(-0.044,-0.036,0.104),
    new THREE.Vector3(0,-0.008,0.122),
    new THREE.Vector3(0.044,-0.036,0.104)],0.0082,M.couro);
  peG.add(tiraFrente);
  var poste=new THREE.Mesh(membroGeo(0.0062,0.0062),M.couro);
  poste.position.set(lado*-0.019,-0.018,0.150);poste.scale.y=0.050;poste.rotation.x=0.42;peG.add(poste);
  var noPoste=esfera(0.009,M.couro,1,0.75,1);noPoste.position.set(lado*-0.019,-0.006,0.138);peG.add(noPoste);
  var tornozelo=new THREE.Mesh(new THREE.TorusGeometry(0.047,0.0085,10,30),M.couro);
  tornozelo.rotation.x=Math.PI/2-0.12;tornozelo.position.set(0,0.034,-0.010);peG.add(tornozelo);
  [-1,1].forEach(function(l2){
    var lateral=tuboCurvo([
      new THREE.Vector3(l2*0.044,-0.040,0.020),
      new THREE.Vector3(l2*0.047,-0.004,0.002),
      new THREE.Vector3(l2*0.045,0.030,-0.010)],0.0078,M.couro);
    peG.add(lateral);
  });
  return {lado:lado,coxa:coxa,canela:canela,peG:peG,
    quadril:new THREE.Vector3(),joelho:new THREE.Vector3(),tornozelo:new THREE.Vector3()};
}
var pernaE=fazPerna(-1),pernaD=fazPerna(1);

/* item na mão: pão (à boca) e martelo (trabalhar) */
var paoMao=new THREE.Group();
var paoCorpo=esfera(0.085,M.pao,1.25,0.78,0.9);paoMao.add(paoCorpo);
[-0.04,0,0.04].forEach(function(dx){
  var corte=new THREE.Mesh(new THREE.TorusGeometry(0.030,0.006,6,12,Math.PI),mat(0xa8743c,0.9));
  corte.position.set(dx,0.045,0.02);corte.rotation.z=0.6;paoMao.add(corte);
});
paoMao.position.set(0,-0.10,0.05);paoMao.visible=false;bracoD.maoG.add(paoMao);
var martelo=new THREE.Group();
var cabo=new THREE.Mesh(membroGeo(0.020,0.023),M.madeira);cabo.scale.y=0.34;martelo.add(cabo);
var cabecaMartelo=new THREE.Mesh(new THREE.BoxGeometry(0.20,0.085,0.085),M.ferro);
cabecaMartelo.position.y=-0.36;martelo.add(cabecaMartelo);
martelo.position.set(0,-0.06,0.02);martelo.visible=false;bracoD.maoG.add(martelo);

/* manto longo atrás: tecido com física (verlet), barra dourada */
var MANTO_COLS=13,MANTO_LINHAS=12;
var mantoPontos=[],mantoGeo=new THREE.BufferGeometry();
(function(){
  for(var l=0;l<MANTO_LINHAS;l++)for(var c=0;c<MANTO_COLS;c++){
    var mx=(c/(MANTO_COLS-1)-0.5)*0.44;
    var mz=-0.24+Math.sin(c*1.75)*0.030-l*0.005;
    mantoPontos.push({p:new THREE.Vector3(mx,1.5-l*0.130,mz),
      ant:new THREE.Vector3(mx,1.5-l*0.130,mz)});
  }
  var idx=[],uv=[];
  for(var l2=0;l2<MANTO_LINHAS;l2++)for(var c2=0;c2<MANTO_COLS;c2++)
    uv.push(c2/(MANTO_COLS-1),1-l2/(MANTO_LINHAS-1));
  for(var l3=0;l3<MANTO_LINHAS-1;l3++)for(var c3=0;c3<MANTO_COLS-1;c3++){
    var a=l3*MANTO_COLS+c3,b=a+1,d=a+MANTO_COLS,e=d+1;
    idx.push(a,d,b,b,d,e);
  }
  mantoGeo.setIndex(idx);
  mantoGeo.setAttribute('position',new THREE.BufferAttribute(new Float32Array(MANTO_COLS*MANTO_LINHAS*3),3));
  mantoGeo.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(uv),2));
})();
var mantoPano=new THREE.Mesh(mantoGeo,M.manto);
mantoPano.frustumCulled=false;cena.add(mantoPano);
var _v1=new THREE.Vector3(),_v2=new THREE.Vector3(),_v3=new THREE.Vector3();
var quadrilAtual=0.96;
function ancoraManto(c,saida){
  var t=c/(MANTO_COLS-1);
  saida.set(lerp(-0.252,0.182,t),quadrilAtual+lerp(0.572,0.452,t)-Math.sin(t*Math.PI)*0.018,
    -0.182-Math.sin(t*Math.PI)*0.046);
  return raiz.localToWorld(saida);
}
function simulaManto(dt){
  /* v1.27 — rajada de vento com mola (k=18, c=5): o manto não leva
     tranco quando o vento muda; a rajada vai e volta devagar. */
  var rajAlvo=Math.sin(J.tempo*0.45)*0.6+Math.sin(J.tempo*1.3)*0.3;
  mantoVento.vel+=((rajAlvo-mantoVento.v)*18-mantoVento.vel*5)*dt;
  mantoVento.v+=mantoVento.vel*dt;
  var ventoX=-J.vx*1.35+mantoVento.v*0.8,ventoZ=-J.vz*1.35+mantoVento.v*0.5;
  var balanco=Math.sin(J.fase)*Math.min(1,velocidade()/VEL_ANDAR)*0.55;
  var i,l,c;
  for(i=0;i<mantoPontos.length;i++){
    l=Math.floor(i/MANTO_COLS);c=i%MANTO_COLS;
    var pt=mantoPontos[i];
    if(l===0){ancoraManto(c,pt.p);pt.ant.copy(pt.p);continue;}
    var assentaM=clamp(J.pesos.orar+J.pesos.comer,0,1);
    _v1.subVectors(pt.p,pt.ant).multiplyScalar((l>=9?0.94:0.90)-0.02*assentaM); /* v1.27 — barra mais pesada (0,94) e manto assenta ao ajoelhar/sentar */
    if(_v1.length()>0.055)_v1.setLength(0.055);
    pt.ant.copy(pt.p);
    pt.p.add(_v1);
    pt.p.y-=9.8*dt*dt;
    pt.p.x+=(ventoX*2.6+Math.sin(J.dir)*balanco*2.2)*dt*dt;
    pt.p.z+=Math.sin(c*1.85+J.tempo*1.7+l*0.38)*1.15*dt*dt*(l/MANTO_LINHAS);
    pt.p.z+=(ventoZ*2.6+Math.cos(J.dir)*balanco*2.2)*dt*dt;
    if(J.altura>0)pt.p.y+=Math.max(0,-J.vy)*dt*dt*0.9;
    if(pt.p.y<0.035)pt.p.y=0.035;
  }
  var compV=0.129,compH=0.039;
  for(var iter=0;iter<3;iter++){
    for(l=0;l<MANTO_LINHAS;l++)for(c=0;c<MANTO_COLS;c++){
      var idx=l*MANTO_COLS+c;
      if(c<MANTO_COLS-1)restringe(idx,idx+1,compH-l*0.00045,l===0);
      if(l<MANTO_LINHAS-1)restringe(idx,idx+MANTO_COLS,compV,l===0);
    }
    for(c=0;c<MANTO_COLS;c++)ancoraManto(c,mantoPontos[c].p);
  }
  var pos=mantoGeo.attributes.position;
  for(i=0;i<mantoPontos.length;i++)
    pos.setXYZ(i,mantoPontos[i].p.x,mantoPontos[i].p.y,mantoPontos[i].p.z);
  pos.needsUpdate=true;mantoGeo.computeVertexNormals();
}
function restringe(a,b,comp,fixoA){
  var pa=mantoPontos[a].p,pb=mantoPontos[b].p;
  _v2.subVectors(pb,pa);
  var d=_v2.length()||0.0001,dif=(d-comp)/d;
  if(fixoA)pb.addScaledVector(_v2,-dif);
  else{pa.addScaledVector(_v2,dif*0.5);pb.addScaledVector(_v2,-dif*0.5);}
}

/* situações: mesa com pão / bancada de carpinteiro (só na situação) */
var mesaG=new THREE.Group(),bancadaG=new THREE.Group();
(function(){
  var tampo=new THREE.Mesh(new THREE.BoxGeometry(1.15,0.07,0.62),M.madeira);
  tampo.position.y=0.62;mesaG.add(tampo);
  [[-0.5,-0.24],[0.5,-0.24],[-0.5,0.24],[0.5,0.24]].forEach(function(p){
    var pe=new THREE.Mesh(new THREE.BoxGeometry(0.07,0.62,0.07),M.madeira);
    pe.position.set(p[0],0.31,p[1]);mesaG.add(pe);
  });
  var paoMesa=esfera(0.11,M.pao,1.3,0.75,0.95);paoMesa.position.set(-0.18,0.72,0);mesaG.add(paoMesa);
  var jarro=new THREE.Mesh(new THREE.CylinderGeometry(0.055,0.085,0.24,14),mat(0xb06a45,0.85));
  jarro.position.set(0.30,0.78,0.08);mesaG.add(jarro);
  var bancada=new THREE.Mesh(new THREE.BoxGeometry(1.25,0.09,0.55),M.madeira);
  bancada.position.y=0.68;bancadaG.add(bancada);
  [[-0.54,-0.2],[0.54,-0.2],[-0.54,0.2],[0.54,0.2]].forEach(function(p){
    var pe=new THREE.Mesh(new THREE.BoxGeometry(0.09,0.68,0.09),M.madeira);
    pe.position.set(p[0],0.34,p[1]);bancadaG.add(pe);
  });
  var madeira=new THREE.Mesh(new THREE.BoxGeometry(0.72,0.07,0.20),M.madeiraClara);
  madeira.position.set(0.05,0.76,0);bancadaG.add(madeira);
  mesaG.visible=false;bancadaG.visible=false;
  cena.add(mesaG);cena.add(bancadaG);
})();
function atualizarProp(){
  mesaG.visible=situacao==='mesa';
  bancadaG.visible=situacao==='bancada';
  [mesaG,bancadaG].forEach(function(g){
    g.position.set(propPos.x,0,propPos.z);
    g.rotation.y=propPos.dir+Math.PI;
  });
}
/* ===== movimentos: estados do mesmo boneco, por dt, com peso ===== */
var BAIXO=new THREE.Vector3(0,-1,0);
function orientaMembro(mesh,a,b){
  mesh.position.copy(a);
  _v3.subVectors(b,a);
  var len=Math.max(_v3.length(),0.001);
  mesh.scale.y=len;
  mesh.quaternion.setFromUnitVectors(BAIXO,_v3.normalize());
}
function articulacao(a,alvo,l1,l2,polo,saida){
  _v1.subVectors(alvo,a);
  var d=clamp(_v1.length(),0.05,l1+l2-0.015);
  _v1.normalize();
  var cosA=clamp((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1);
  var senA=Math.sqrt(1-cosA*cosA);
  _v2.copy(polo).addScaledVector(_v1,-polo.dot(_v1));
  if(_v2.lengthSq()<0.0001)_v2.set(0,0,-1);else _v2.normalize();
  saida.copy(a).addScaledVector(_v1,l1*cosA).addScaledVector(_v2,l1*senA);
  return saida;
}
function misturaAlvo(alvo,x,y,z,peso){
  if(peso<=0.001)return alvo;
  alvo.x=lerp(alvo.x,x,peso);alvo.y=lerp(alvo.y,y,peso);alvo.z=lerp(alvo.z,z,peso);
  return alvo;
}
var _alvo=new THREE.Vector3(),_polo=new THREE.Vector3(),_dirMao=new THREE.Vector3();
var piscar=0;
function pose3d(dt){
  var vel=velocidade();
  var correndo=vel>VEL_ANDAR*1.25;
  var A=clamp(vel/VEL_ANDAR,0,1.35);                 /* intensidade do passo */
  var A1=Math.min(1,A);
  var wO=J.pesos.orar,wC=J.pesos.comer,wT=J.pesos.trabalhar,wE=J.pesos.ensinar,wG=J.pesos.agachar;
  var noAr=J.altura>0;
  var respira=Math.sin(J.tempo*1.65)*0.008;
  var balancoY=noAr?0:Math.abs(Math.cos(J.fase))*(correndo?0.055:0.032)*A1;
  var quadrilY=0.96-balancoY+respira*(1-A1);
  quadrilY=lerp(quadrilY,0.45,wO);
  quadrilY=lerp(quadrilY,0.27,wC);
  quadrilY=lerp(quadrilY,0.90,wT);
  quadrilY=lerp(quadrilY,0.52,wG);        /* agachado: quadril baixo */
  quadrilY-=J.amasso*0.13;
  quadrilAtual=quadrilY;
  if(noAr)quadrilY+=0.03;
  var estica=1+(noAr?clamp(Math.abs(J.vy)*0.018,0,0.07):0)-J.amasso*0.09;

  raiz.position.set(J.x,J.altura,J.z);
  raiz.rotation.y=J.dir;
  quadrilG.position.y=quadrilY;
  quadrilG.rotation.set(0,Math.sin(J.fase)*0.10*A1,Math.sin(J.fase)*0.045*A1);
  quadrilG.scale.set(1+J.amasso*0.06,estica,1+J.amasso*0.06);
  var inclinacao=0.045+ (correndo?0.21:0.09)*A1 +0.52*wT+0.30*wO+0.10*wC+0.03*wE+0.38*wG
    +(noAr?-0.05*Math.sign(J.vy):0);
  troncoG.rotation.set(inclinacao,-Math.sin(J.fase)*0.13*A1,Math.sin(J.fase)*0.03*A1);
  troncoG.position.y=respira*0.6;
  /* cabeça e pescoço com peso: alvo é a pose do Prime, a mola dá o
     atraso e a suavidade; o pescoço acompanha uma parte, sem descolar */
  piscar+=dt;
  var olhoEsc=(piscar%3.7>3.58||wO>0.55)?0.12:1;
  olhos.forEach(function(o){o.scale.y=olhoEsc;});
  var dtF=clamp(dt,0.001,0.033);
  var alvoCabX=0.34*wO+0.30*wT-0.06*wC-0.05*wE+0.18*wG
    +Math.sin(J.fase*2)*0.018*A1+Math.sin(J.tempo*1.65)*0.012*(1-A1)*(1-wO);
  var alvoCabY=Math.sin(J.tempo*0.55)*0.16*wE+Math.sin(J.fase)*0.05*A1
    +(1-A1)*Math.sin(J.tempo*0.4)*0.022*(1-wO);
  var alvoCabZ=Math.sin(J.fase)*0.02*A1+Math.sin(J.tempo*0.9)*0.008*(1-A1);
  for(var passoF=0;passoF<2;passoF++){
    var hF=dtF/2;
    cabFis.vx+=((alvoCabX-cabFis.x)*44-cabFis.vx*9.0)*hF;cabFis.x+=cabFis.vx*hF;
    cabFis.vy+=((alvoCabY-cabFis.y)*40-cabFis.vy*8.6)*hF;cabFis.y+=cabFis.vy*hF;
    cabFis.vz+=((alvoCabZ-cabFis.z)*40-cabFis.vz*8.6)*hF;cabFis.z+=cabFis.vz*hF;
    cabFis.vpy+=((0-cabFis.py)*70-cabFis.vpy*8.5)*hF;cabFis.py+=cabFis.vpy*hF;
  }
  pescocoG.rotation.set(cabFis.x*0.30,cabFis.y*0.34,cabFis.z*0.30);
  cabecaInterna.rotation.set(cabFis.x*0.72,cabFis.y*0.70,cabFis.z*0.72);
  cabecaInterna.position.y=0.030+cabFis.py;
  /* cabelo macio com física: balança com atraso e peso ao andar, correr
     e pular, e se assenta com oscilação amortecida quando para */
  var ventoLocal=clamp(vel*0.070,0,0.40);
  var acel=clamp((vel-cabFis.velAnt)/dtF,-9,9);cabFis.velAnt=vel;
  var impulsoPulo=noAr?clamp(-J.vy*0.055,-0.26,0.42):0;
  if(!noAr&&cabFis.vyAnt<-1.2)cabFis.vpy+=0.16; /* pouso: cabeça e cabelo assentam */
  cabFis.vyAnt=J.vy;
  var alvoCostasX=0.06+ventoLocal*0.38+inclinacao*0.25+impulsoPulo*0.4;
  cabFis.costasX+=(alvoCostasX-cabFis.costasX)*Math.min(1,dtF*4.5);
  cabFis.costasZ+=(Math.sin(J.fase)*0.035*A1-cabFis.costasZ)*Math.min(1,dtF*4.5);
  cabeloCostas.rotation.x=cabFis.costasX;
  cabeloCostas.rotation.z=cabFis.costasZ;
  for(var fi=0;fi<fisicaCabelo.length;fi++){
    var fio=fisicaCabelo[fi];
    var balanco=Math.sin(J.fase*2+fio.fase)*0.045*A1
      +Math.sin(J.tempo*1.35+fio.fase*2.1)*0.010*(1-A1);
    var alvoX=fio.baseX+(ventoLocal+impulsoPulo+clamp(acel*0.028,-0.24,0.34)
      +balanco+cabFis.vx*0.045+J.amasso*0.35)*fio.prof*fio.peso;
    var alvoZ=fio.baseZ+(Math.sin(J.fase+fio.fase)*0.040*A1
      +Math.sin(J.tempo*1.1+fio.fase)*0.014*(1-A1)
      -cabFis.vy*0.085-cabFis.vz*0.05)*fio.prof*fio.peso;
    var rigidez=24/(fio.prof*fio.peso);
    var amort=2*Math.sqrt(rigidez)*0.40;
    for(var pf=0;pf<2;pf++){
      var hh=dtF/2;
      fio.vx+=((alvoX-fio.ax)*rigidez-fio.vx*amort)*hh;fio.ax+=fio.vx*hh;
      fio.vz+=((alvoZ-fio.az)*rigidez-fio.vz*amort)*hh;fio.az+=fio.vz*hh;
    }
    fio.g.rotation.x=fio.ax;
    fio.g.rotation.z=fio.az;
    fio.g.rotation.y=fio.baseY;
  }
  borlas.forEach(function(b,i){
    var alvo=clamp(vel*0.16,0,0.8)+Math.sin(J.fase+i*1.7)*0.22*A1+(noAr?-J.vy*0.08:0);
    b.vel+=((alvo-b.ang)*42-b.vel*5.5)*dt;
    b.ang+=b.vel*dt;
    b.g.rotation.x=-b.ang;
    b.g.rotation.z=Math.sin(J.fase+i)*0.10*A1;
  });
  var alvoCaudaX=-(clamp(vel*0.042,0,0.17)+Math.sin(J.fase)*0.020*A1
    +(noAr?clamp(-J.vy*0.030,-0.09,0.15):0)+clamp(acel*0.012,-0.08,0.10));
  var alvoCaudaZ=Math.sin(J.tempo*1.25)*0.012+Math.sin(J.fase)*0.022*A1
    -cabFis.vy*0.02;
  caudaFis.vx+=((alvoCaudaX-caudaFis.x)*26-caudaFis.vx*3.4)*dtF;
  caudaFis.x+=caudaFis.vx*dtF;
  caudaFis.vz+=((alvoCaudaZ-caudaFis.z)*22-caudaFis.vz*3.2)*dtF;
  caudaFis.z+=caudaFis.vz*dtF;
  caudaFrente.rotation.x=caudaFis.x;
  caudaFrente.rotation.z=caudaFis.z;
  caudaFrente.position.set(0,wO*0.20+wC*0.16,wO*0.05);
  planoPerna.constant=0.16+J.altura+Math.max(wO,wC,wG)*1.4;
  /* barra da túnica: física da roupa ao andar, correr e pular */
  var posSaia=saiaGeo.attributes.position;
  var velLocalZ=(J.vx*Math.sin(J.dir)+J.vz*Math.cos(J.dir));
  var velLocalX=(J.vx*Math.cos(J.dir)-J.vz*Math.sin(J.dir));
  /* v1.27 — saia com mola (k=18, c=5): a barra atrasa atrás do corpo
     ao arrancar, passa dele ao parar e assenta; não é só seno do tempo. */
  var alvoSaiaX=-velLocalX*0.020,alvoSaiaZ=-velLocalZ*0.022-(noAr?0.02:0);
  for(var sF=0;sF<2;sF++){var hs=dtF/2;
    saiaFis.vx+=((alvoSaiaX-saiaFis.x)*18-saiaFis.vx*5)*hs;saiaFis.x+=saiaFis.vx*hs;
    saiaFis.vz+=((alvoSaiaZ-saiaFis.z)*18-saiaFis.vz*5)*hs;saiaFis.z+=saiaFis.vz*hs;}
  for(var i=0;i<posSaia.count;i++){
    var bx=saiaBase[i*3],by=saiaBase[i*3+1],bz=saiaBase[i*3+2];
    var f=clamp((1.0-by)/0.9,0,1);f=f*f;
    var ang=Math.atan2(bx,bz);
    var onda=(Math.sin(ang*9+J.tempo*2.2+J.fase*1.4)*0.026+Math.sin(ang*9)*0.028)*f*(0.5+A1);
    var r=Math.hypot(bx,bz)||0.001;
    var empurra=f*(0.028*A1+ (noAr?0.05:0));
    var joelho=(Math.max(0,Math.sin(J.fase))*Math.exp(-Math.pow(bx-0.15,2)/0.030)
      +Math.max(0,-Math.sin(J.fase))*Math.exp(-Math.pow(bx+0.15,2)/0.030))
      *clamp(bz/r,0,1)*(0.35+0.65*f)*A1*0.17;
    posSaia.setXYZ(i,
      bx+bx/r*onda - velLocalX*0.018*f + Math.sin(J.fase)*0.020*f*A1 + saiaFis.x*f,
      by+Math.abs(Math.sin(J.fase+ang))*0.016*f*A1+(noAr?0.035*f:0)+joelho*0.35,
      bz+bz/r*onda - velLocalZ*0.020*f - empurra*0.4+joelho + saiaFis.z*f);
  }
  posSaia.needsUpdate=true;saiaGeo.computeVertexNormals();
  var abreSaia=1+0.30*wO+0.42*wC+0.34*wG;
  abreSaiaSuave=aproxima(abreSaiaSuave,abreSaia,3,dtF); /* v1.27 — a saia abre devagar ao ajoelhar/sentar, não de repente */
  saia.scale.set(abreSaiaSuave*1.0,clamp((quadrilY+0.10)/1.02,0.42,1.02),1.0*abreSaiaSuave);
  saia.position.y=0.01;
  barraSaia.visible=!noAr&&A1<0.3;

  /* pernas perna a perna, com joelho articulado */
  [pernaE,pernaD].forEach(function(perna){
    var lado=perna.lado,desloc=lado<0?Math.PI:0;
    var passo=Math.sin(J.fase+desloc);
    var passada=(correndo?0.52:0.33)*A1;
    var levanta=Math.max(0,Math.cos(J.fase+desloc))*(correndo?0.30:0.14)*A1;
    _alvo.set(lado*0.115,0.075+levanta,0.05+passo*passada);
    if(noAr)_alvo.set(lado*0.12,lado<0?0.32:0.26,lado<0?-0.15:0.10);
    misturaAlvo(_alvo,lado*0.14,0.06,-0.46,wO);                    /* ajoelhado, pés atrás */
    misturaAlvo(_alvo,-lado*0.17,0.06,0.36,wC);                   /* sentado, pernas cruzadas */
    misturaAlvo(_alvo,lado*0.15,0.075,lado<0?-0.10:0.16,wT);
    misturaAlvo(_alvo,lado*0.14,0.075,0.02,wE);
    misturaAlvo(_alvo,lado*0.21,0.07,0.16,wG);   /* agachado: pés no chão, joelho dobra */
    perna.quadril.set(lado*0.105,quadrilY-0.02,0);
    perna.tornozelo.copy(_alvo);
    _polo.set(lado*(0.35+0.85*wC),-0.25,1).normalize();
    articulacao(perna.quadril,perna.tornozelo,0.46,0.45,_polo,perna.joelho);
    orientaMembro(perna.coxa,perna.quadril,perna.joelho);
    orientaMembro(perna.canela,perna.joelho,perna.tornozelo);
    perna.peG.position.copy(perna.tornozelo);
    /* v1.27 — pé com rolagem calcanhar→ponta: no apoio o pé entra de
       calcanhar (+0,30), rola até a ponta (-0,45) e empurra; no balanço
       a ponta sobe (+0,25). A mola (k=60) tira o tranco da troca. */
    var cosP=Math.cos(J.fase+desloc);
    var alvoRol=noAr?0.55:(cosP<0?lerp(0.30,-0.45,clamp((1-passo)/2,0,1)):0.25+0.30*cosP);
    var peFis=perna.lado<0?peFisE:peFisD;
    peFis.vel+=((alvoRol-peFis.rol)*60-peFis.vel*9)*dtF;peFis.rol+=peFis.vel*dtF;
    var rolagem=peFis.rol;
    perna.peG.rotation.set(lerp(rolagem,1.25,wO),lado*0.06+lado*0.5*wC,lado*0.04+J.inclinacaoCurva*0.5);
    /* pé plantado no mundo, para a grama e o solo reagirem onde ele pisou */
    if(cosP<0&&!noAr){var lxP=perna.tornozelo.x,lzP=perna.tornozelo.z;
      J.pePlanta={x:J.x+lxP*Math.cos(J.dir)+lzP*Math.sin(J.dir),z:J.z-lxP*Math.sin(J.dir)+lzP*Math.cos(J.dir)};}
  });

  orarMao=aproxima(orarMao,wO,2.2,dtF); /* v1.27 — orar: as mãos chegam devagar, com reverência, não no mesmo ritmo do corpo */
  var bocaY=quadrilY+0.77; /* v1.27 — altura da boca (cabeça 0,74 + rosto): a mão do comer para AQUI, nunca acima */
  /* braços junto com o corpo, em oposição às pernas */
  [bracoE,bracoD].forEach(function(braco){
    var lado=braco.lado,desloc=lado<0?Math.PI:0;
    var balancoBraco=-Math.sin(J.fase+desloc)*(correndo?0.46:0.30)*A1;
    var ombroY=quadrilY+0.54,ombroZ=inclinacao*0.42;
    braco.ombro.set(lado*0.235,ombroY,ombroZ-Math.sin(J.fase)*0.035*A1*lado);
    _alvo.set(lado*0.315,quadrilY-0.06+Math.abs(Math.cos(J.fase+desloc))*0.05*A1,
      balancoBraco+0.04+inclinacao*0.30);
    if(noAr)_alvo.set(lado*0.42,quadrilY+0.92,0.14);
    misturaAlvo(_alvo,lado*0.040,quadrilY+0.34,0.34,orarMao);     /* mãos juntas no peito, chegando devagar */
    var bat=(J.tempoAcao%0.82)/0.82;
    var levantaM=bat<0.55?Math.sin(bat/0.55*Math.PI*0.5):1-Math.pow((bat-0.55)/0.45,2);
    if(lado>0){
      var ciclo=(J.tempoAcao%2.4)/2.4;
      var sobe=ciclo<0.38?suave(ciclo/0.38):(ciclo<0.58?1:1-suave((ciclo-0.58)/0.42));
      /* v1.27 — comer: a mão sobe até a boca (bocaY) e PARA nela; antes
         era 1,46 fixo — sentado (quadril 0,27) isso passava da cabeça. */
      misturaAlvo(_alvo,lerp(0.24,0.05,sobe),lerp(quadrilY+0.28,bocaY-0.03,sobe),lerp(0.42,0.26,sobe),wC);
      misturaAlvo(_alvo,0.30+levantaM*0.04,lerp(0.80,1.28,levantaM),lerp(0.62,0.40,levantaM),wT);
    }else{
      misturaAlvo(_alvo,-0.26,quadrilY+0.18,0.34,wC);               /* mão apoiando no colo */
      misturaAlvo(_alvo,-0.10,0.80+levantaM*0.03,0.64-levantaM*0.05,wT); /* segura a madeira e empurra contra a batida */
    }
    var gesto=Math.sin(J.tempoAcao*1.7+(lado<0?Math.PI:0))*0.10;
    misturaAlvo(_alvo,lado*0.66,quadrilY+0.52+gesto,0.30,wE);      /* ensinar, braços abertos */
    misturaAlvo(_alvo,lado*0.32,quadrilY-0.02,0.38,wG);            /* agachado: mãos à frente */
    if(lado>0&&wC>0.5)_alvo.y=Math.min(_alvo.y,bocaY); /* v1.27 — trava: a mão do comer nunca passa da boca */
    braco.pulso.copy(_alvo);
    _polo.set(lado*0.85,-0.55,-0.75).normalize();
    articulacao(braco.ombro,braco.pulso,0.33,0.31,_polo,braco.cotovelo);
    orientaMembro(braco.mangaCima,braco.ombro,braco.cotovelo);
    orientaMembro(braco.mangaBaixo,braco.cotovelo,braco.pulso);
    /* v1.27 — manga com atraso: a boca da manga balança atrás do braço */
    var mangaFis=braco.lado<0?mangaFisE:mangaFisD;
    var alvoMgX=clamp(-balancoBraco*0.35,-0.25,0.25);
    mangaFis.vx+=((alvoMgX-mangaFis.x)*18-mangaFis.vx*5)*dtF;mangaFis.x+=mangaFis.vx*dtF;
    braco.mangaBaixo.quaternion.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(mangaFis.x,0,mangaFis.z)));
    braco.ombroG.position.set(braco.ombro.x-lado*0.042,braco.ombro.y+0.006,braco.ombro.z);
    braco.cotoveloG.position.copy(braco.cotovelo);
    braco.maoG.position.copy(braco.pulso);
    _dirMao.subVectors(braco.pulso,braco.cotovelo).normalize();
    if(wO>0.4)_dirMao.lerp(new THREE.Vector3(0,1,0.25).normalize(),wO).normalize();
    if(wE>0.4)_dirMao.lerp(new THREE.Vector3(lado*0.7,0.75,0.3).normalize(),wE).normalize();
    braco.maoG.quaternion.setFromUnitVectors(BAIXO,_dirMao);
    /* v1.27 — mão com física: pulso com mola (atraso e peso), palmas
       que se viram ao orar, dedos que fecham por ação (orar junto,
       comer segurando o pão, trabalhar segurando o martelo, ensinar
       aberta, andar relaxada). */
    var maoFis=braco.lado<0?maoFisE:maoFisD;
    var maoVelX=(braco.pulso.x-maoFis.px)/Math.max(dtF,0.001),maoVelZ=(braco.pulso.z-maoFis.pz)/Math.max(dtF,0.001);
    maoFis.px=braco.pulso.x;maoFis.pz=braco.pulso.z;
    var alvoMx=clamp(-maoVelX*0.012,-0.20,0.20),alvoMz=clamp(-maoVelZ*0.012,-0.20,0.20);
    for(var mf=0;mf<2;mf++){var hm=dtF/2;
      maoFis.vx+=((alvoMx-maoFis.x)*18-maoFis.vx*5)*hm;maoFis.x+=maoFis.vx*hm;
      maoFis.vz+=((alvoMz-maoFis.z)*18-maoFis.vz*5)*hm;maoFis.z+=maoFis.vz*hm;}
    braco.maoG.quaternion.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(maoFis.x,0,maoFis.z)));
    if(wO>0.4)braco.maoG.quaternion.multiply(new THREE.Quaternion().setFromAxisAngle(_dirMao,braco.lado*-0.45*orarMao));
    var alvoCurl=wO>0.5?0.12:(wC>0.5?0.62:(wT>0.5?0.75:(wE>0.5?0.05:0.28+Math.sin(J.fase+desloc)*0.06*A1)));
    maoFis.curl=aproxima(maoFis.curl,alvoCurl,6,dtF);
    braco.dedos.forEach(function(dg,di){dg.rotation.x=0.06+maoFis.curl*0.55;dg.rotation.z=(di-1.5)*0.075+(wE>0.5?0.05:0);});
    braco.polegar.rotation.z=braco.lado*-0.58+maoFis.curl*0.18*braco.lado;
  });
  paoMao.visible=wC>0.25;
  martelo.visible=wT>0.25;
  if(martelo.visible){
    var bat2=(J.tempoAcao%0.82)/0.82;
    var alvoMart=bat2<0.55?-0.4-Math.sin(bat2/0.55*Math.PI*0.5)*0.8
      :-1.2+Math.pow((bat2-0.55)/0.45,2)*1.35;
    /* v1.27 — martelo com mola: a cabeça atrasa atrás da mão e estala
       na batida, em vez de seguir o ciclo na hora. */
    marteloFis.vel+=((alvoMart-marteloFis.ang)*60-marteloFis.vel*8)*dtF;
    marteloFis.ang+=marteloFis.vel*dtF;
    martelo.rotation.x=marteloFis.ang;
  }
  brilhoOrar.intensity=wO*14;
  brilhoOrar.position.set(J.x,1.5+J.altura,J.z);
  simulaManto(dt);
}

/* câmera distante com profundidade, inércia ao soltar */
function poseCamera(dt){
  if(Object.keys(ponteiros).length===0){
    camera.yaw+=camera.yawVel*dt;
    camera.pitch=clamp(camera.pitch+camera.pitchVel*dt,0.06,1.15);
    var freio=Math.exp(-3.4*dt);
    camera.yawVel*=freio;camera.pitchVel*=freio;
  }
  camera.tx=aproxima(camera.tx,J.x,5.5,dt);
  camera.tz=aproxima(camera.tz,J.z,5.5,dt);
  camera.ty=aproxima(camera.ty,0.94+J.altura*0.72,5.5,dt);
  /* v1.24 AC — cena de diálogo: enquadra Jesus de frente, devagar, sem travar o jogo */
  if(typeof cenaDialogo!=='undefined'&&cenaDialogo&&cenaDialogo.ativo){
    camera.yaw+=anguloCurto(cenaDialogo.yawAlvo-camera.yaw)*(1-Math.exp(-1.1*dt));
    camera.yawVel=0;camera.pitchVel=0;
  }
  var aspecto=window.innerWidth/Math.max(window.innerHeight,1);
  /* v1.24 AC — câmera perto ao andar (ombro), ampla ao correr (vende a
     escala de Nazaré), abrindo devagar ao girar parado; transição suave,
     sem corte, sem tremer. O zoom de pinça continua valendo por cima
     (divide a distância); o deitado só soma 0,4 m como antes. */
  var velC=velocidade();
  var distAlvo=3.95;
  /* girar parado: medir o giro de verdade (yaw muda no arrastar e na
     inércia); yawVel sozinho some em 0,5 s e a câmera mal abria. */
  if(!isFinite(camera.giroSuave))camera.giroSuave=0;
  var giroInst=Math.abs(anguloCurto(camera.yaw-(isFinite(camera._yawAnt)?camera._yawAnt:camera.yaw)))/Math.max(dt,0.001);
  camera._yawAnt=camera.yaw;
  camera.giroSuave=aproxima(camera.giroSuave,Math.min(giroInst,3),2,dt);
  if(typeof cenaDialogo!=='undefined'&&cenaDialogo&&cenaDialogo.ativo)distAlvo=4.8;
  else if(typeof vistaAmpla!=='undefined'&&vistaAmpla)distAlvo=5.6;
  else if(velC>VEL_ANDAR*1.25)distAlvo=5.1;
  else if(velC>0.15)distAlvo=3.5;
  else if(camera.giroSuave>0.5)distAlvo=4.6;
  if(!isFinite(camera.distAC))camera.distAC=3.95;
  camera.distAC=aproxima(camera.distAC,distAlvo,distAlvo>camera.distAC?1.6:2.8,dt);
  var dist=(aspecto<0.8?camera.distAC+0.4:camera.distAC)/camera.zoom;
  var cp=Math.cos(camera.pitch);
  cam3d.position.set(
    camera.tx+Math.sin(camera.yaw)*cp*dist,
    camera.ty+Math.sin(camera.pitch)*dist,
    camera.tz+Math.cos(camera.yaw)*cp*dist);
  cam3d.lookAt(camera.tx,camera.ty,camera.tz);
  /* mundo acompanha sem parede: céu, morros, campo e tufos seguem */
  ceu.position.copy(cam3d.position);
  grupoLonge.position.set(J.x,0,J.z);
  chao.position.set(J.x,0,J.z);
  tufos.position.set(Math.round(J.x/2)*2,0,Math.round(J.z/2)*2);
  sol.position.set(J.x+14,20,J.z+8);sol.target.position.set(J.x,1,J.z);
  luzFrente.position.copy(cam3d.position);luzFrente.position.y+=2.2;luzFrente.target.position.set(J.x,1.25,J.z);
  contorno.position.set(J.x-10,7,J.z-12);contorno.target.position.set(J.x,1.2,J.z);
}
function redimensiona(){
  var w=window.innerWidth,h=window.innerHeight;
  /* Full HD: buffer na densidade real da tela (até 2,75x), teto 2560x1440 */
  var pr=Math.min(window.devicePixelRatio||1,2.25);
  var teto=Math.sqrt(2560*1440/Math.max(w*h,1));
  renderer.setPixelRatio(Math.max(1,Math.min(pr,teto)));
  renderer.setSize(w,h,false);
  cam3d.aspect=w/h;cam3d.updateProjectionMatrix();
}
window.addEventListener('resize',redimensiona);
ligaCamera(glCanvas);
/* ================= laço principal ================= */
redimensiona();
selecionarSituacao('campo');
atualizarBotoes();
var ultimo=performance.now();
function quadro(agora){
  requestAnimationFrame(quadro);
  var dt=Math.min(0.05,(agora-ultimo)/1000);ultimo=agora;
  if(pausado)return;
  try{
    passoFisica(dt);
    passoParticulas(dt);
    pose3d(dt);
    poseCamera(dt);
    desenhaParticulas();
    renderer.render(cena,cam3d);
  }catch(err){
    var el=document.getElementById('erro');
    el.style.display='block';
    el.textContent='Algo travou no movimento: '+err.message;
    throw err;
  }
}
requestAnimationFrame(quadro);
// ===== FIM — COPIA DIRETA DO ARTEFATO =====

 }finally{
  window.addEventListener=addWin;
  document.addEventListener=addDoc;
 }
 // ---- integracao com a plataforma (fora do bloco do artefato) ----
 S.renderer=renderer;
 S.estadoJogo=function(){
  return {x:J.x,z:J.z,dir:J.dir,camYaw:camera.yaw,camPitch:camera.pitch,camZoom:camera.zoom};
 };
 // Restaurar posicao (snapshot da v1.15; o da v1.14 usava outros nomes).
 (function(){
  var r=S.restaurar;
  if(!r||typeof r!=='object')return;
  if(isFinite(r.x))J.x=r.x;
  if(isFinite(r.z))J.z=r.z;
  if(isFinite(r.dir))J.dir=r.dir;
  if(isFinite(r.camYaw))camera.yaw=r.camYaw;
  if(isFinite(r.camPitch))camera.pitch=clamp(r.camPitch,0.06,1.15);
  if(isFinite(r.camZoom))camera.zoom=clamp(r.camZoom,0.6,2.4);
 })();
 // Sair do Menu Cristao volta para a grade (o artefato sozinho so
 // reinicia a posicao; o botao dele continua fazendo isso antes).
 var mSair=document.getElementById('mSair');
 if(mSair)mSair.addEventListener('click',function(){S.fechar(false);});
 // Salvar a posicao a cada 2 s, para sair e voltar no mesmo lugar.
 S.intervalo=setInterval(function(){
  if(!S.fechado)S.salvarSnapshot();
 },2000);
 // v1.23 — Mapa da Galileia como introducao (só acrescentar).
 // Ao clicar na capa do jogo, o Fabricando abre e ja cai no mapa:
 // tela deitada, mapa grande para arrastar (efeito de mapa gigante),
 // cidades no ponto certo (dados Prime, mapa-galileia/mapa-mae:
 // x_km/y_km a partir do centro do Mar da Galileia; svg 10 px/km).
 // Cada cidade carrega individual: mgCarregarCidade(id) procura um
 // carregador em MAPA_GALILEIA_CARREGADORES; Nazaré já tem o dela
 // (cidade-nazare.js, baixado só ao entrar); as outras 9 ainda não
 // estão construídas — Entrar nelas só avisa. Nada do topo, do
 // deitado, do modelo 3D ou da física foi tocado. Botão Mapa no topo
 // reabre o mapa depois.
 // v1.28 — px,py = posição do pin dourado PINTADO, em % da pintura
 // (800x1000), medida na imagem com overlay 29/12/2026. O % do
 // jogo-mapa é ZONA DE TOQUE (botão transparente), não o centro do
 // pin: ele cai em cima do nome, não do pin — por isso não serve
 // aqui. x,y em km continuam guardados (geografia real, ponto
 // certo); pintado=true já tem pin+nome na imagem (só toque);
 // pintado=false ganha pin+etiqueta no estilo da pintura (posição
 // aproximada na pintura, interpolada da geografia real).
 var MAPA_GALILEIA_CIDADES=[
  {id:'nazare',nome:'Nazaré',x:-26.5,y:-13.1,alt:320,titulo:'Infância de Jesus',ref:'Lc 2,39-40.51-52',nota:'Jesus cresce em Nazaré.',rot:'d',px:21.25,py:58.8,pintado:true},
  {id:'cafarnaum',nome:'Cafarnaum',x:-0.5,y:6.7,alt:-210,titulo:'Chamar Pedro, André, Tiago e João',ref:'Mt 4,18-22',nota:'À beira do lago.',rot:'e',px:51,py:25.5,pintado:true},
  {id:'betsaida',nome:'Betsaida',x:4.4,y:9.8,alt:-200,titulo:'Pesca dos discípulos',ref:'Jo 1,44',nota:'Pedro, André e Filipe são de Betsaida.',rot:'d',px:77.25,py:16.2,pintado:true},
  {id:'magdala',nome:'Magdala',x:-6.2,y:0.6,alt:-210,titulo:'Maria Madalena',ref:'Lc 8,2',nota:'Maria, chamada Madalena, de Magdala.',rot:'e',px:51,py:63.8,pintado:true},
  {id:'corazim',nome:'Corazim',x:-1.4,y:10.1,alt:null,titulo:'O lamento de Jesus sobre Corazim',ref:'Mt 11,20-24; Lc 10,13-15',nota:'Cidade que viu milagres e não se converteu.',rot:'c',px:41,py:19,pintado:false},
  {id:'cana',nome:'Caná da Galileia',x:-22.3,y:-7.9,alt:250,titulo:'Bodas — água em vinho, primeiro sinal',ref:'Jo 2,1-11',nota:'As bodas de Caná.',rot:'d',px:21.6,py:38.2,pintado:true},
  {id:'tiberiades',nome:'Tiberíades',x:-5.1,y:-3.0,alt:-210,titulo:'Cidade romana na beira do lago',ref:'',nota:'Porto, mercado, termas; centro de Herodes Antipas.',rot:'e',px:77.75,py:61.2,pintado:true},
  {id:'naim',nome:'Naím',x:-21.6,y:-23.4,alt:200,titulo:'Ressurreição do filho da viúva',ref:'Lc 7,11-17',nota:'À porta da cidade.',rot:'b',px:30,py:84,pintado:false},
  {id:'monte-tabor',nome:'Monte Tabor',x:-17.8,y:-14.8,alt:588,titulo:'Transfiguração, segundo a tradição',ref:'Mt 17,1-9',nota:'Ponto alto: ver o lago ao longe.',monte:true,rot:'d',px:33,py:55,pintado:false},
  {id:'gadara',nome:'Gadara',x:9.9,y:-18.6,alt:350,titulo:'Libertação do homem entre os sepulcros',ref:'Mt 8,28-34; Mc 5,1-20; Lc 8,26-39',nota:'Os porcos descem a encosta para o lago.',rot:'c',px:88,py:82,pintado:false}
 ];
 var MAPA_GALILEIA_CARREGADORES={
  // Nazaré: primeira cidade jogável (cidade-nazare.js, cópia do Prime).
  // O arquivo NÃO vem junto com o jogo: só é baixado quando o David
  // entra em Nazaré (carregar individual, sem pesar o resto).
  nazare:function(){carregarNazare();}
 };
 // --- Nazaré dentro do jogo (só acrescentar, fora do artefato) ---------
 // O artefato vive dentro de um try, em strict mode: as FUNÇÕES dele
 // (pose3d, poseCamera, passoFisica) NÃO são visíveis aqui fora — só
 // os var (J, raiz, cam3d, cena, chao, renderer...). Por isso a cidade
 // NÃO reescreve a física: ela envolve o renderer.render (S.renderer),
 // que roda depois de pose3d/poseCamera a cada quadro, e soma a altura
 // do chão de Nazaré (NazarePrime.altura) ao Jesus, à câmera, às luzes
 // e às partículas, antes de desenhar. O artefato continua byte a byte.
 var nazareAtivo=null; // {np, c} quando dentro de Nazaré
 var vistaAmpla=false; // v1.24 AC: perto do precipício (z>295) a câmera abre em plano amplo
 var cenaDialogo={ativo:false,yawAlvo:0,tempo:0,parado:0,jaMostrou:false}; // v1.24 AC: cena ao olhar a praça
 var nazareAltAnt=0; // v1.24 AC: pouso (altura>0 → 0) para a grama amortecer a chegada
 var nazareFogAnt=null,nazareSolAnt=null,nazareContornoAnt=null; // v1.29: hora dourada (restaura ao sair)
 var nazareRenderOriginal=null, nazareUltimoTempo=0, nazareUltimaBatida=0;
 function carregarNazare(){
  if(nazareAtivo){nazareIrParaCentro();return;}
  if(window.NazarePrime){montarNazare();return;}
  var sc=document.createElement('script');
  sc.src='cidade-nazare.js';
  sc.onload=function(){
   if(window.NazarePrime)montarNazare();
   else{mgNota.textContent='Nazaré não carregou. Tente de novo.';mgNota.style.display='block';}
  };
  sc.onerror=function(){
   mgNota.textContent='Não consegui baixar o mapa de Nazaré. Confira a conexão e tente de novo.';
   mgNota.style.display='block';
  };
  document.head.appendChild(sc);
 }
 function montarNazare(){
  var NP=window.NazarePrime;
  var construido=NP.construir(THREE, cena, {texSuave:(typeof texSuave!=='undefined'?texSuave:null)});
  nazareAtivo={np:NP,c:construido};
  // v1.29 — hora dourada em Nazare (filme, como o AC): nevoa quente,
  // sol mais quente e contorno dourado no Jesus; restaura tudo ao sair.
  if(cena&&cena.fog){nazareFogAnt={cor:cena.fog.color.getHex(),perto:cena.fog.near,longe:cena.fog.far};cena.fog.color.setHex(0xe3cfa0);cena.fog.near=26;cena.fog.far=95;}
  if(typeof sol!=='undefined'&&sol){nazareSolAnt={cor:sol.color.getHex(),i:sol.intensity};sol.color.setHex(0xffc98a);sol.intensity=3.3;}
  if(typeof contorno!=='undefined'&&contorno){nazareContornoAnt={cor:contorno.color.getHex(),i:contorno.intensity};contorno.color.setHex(0xffd9a0);contorno.intensity=0.95;}
  chao.visible=false; tufos.visible=false; grupoLonge.visible=false;
  if(!nazareRenderOriginal&&S.renderer){
   nazareRenderOriginal=S.renderer.render.bind(S.renderer);
   var rend=S.renderer;
   rend.render=function(cenaRender,camRender){
    if(nazareAtivo){
     var agora=performance.now();
     var dt=nazareUltimoTempo?Math.min(0.05,(agora-nazareUltimoTempo)/1000):0.016;
     nazareUltimoTempo=agora;
     // v1.24 — andar NA GRAMA, nao no chao plano: antes o Jesus ficava
     // na altura do CENTRO dele (g=altura(J.x,J.z)) — numa ladeira um pe
     // afundava e o outro flutuava, e o corpo ficava reto. Agora:
     // (1) chao = media do chao debaixo dos DOIS pes (avanco do passo
     // + lateral 0,115 m); (2) corpo inclina na ladeira (ate +-0,12 rad);
     // (3) ladeira freia na subida e solta na descida (fator por segundo,
     // sem acumular — passoFisica volta a puxar para a velocidade alvo).
     var velN=Math.hypot(J.vx,J.vz);
     var A1N=Math.min(1,velN/2.6);
     var sD=Math.sin(J.dir),cD=Math.cos(J.dir);
     var avN=Math.sin(J.fase)*0.33*A1N;
     var gPeE=NP.altura(J.x+sD*avN-cD*0.115,J.z+cD*avN+sD*0.115);
     var gPeD=NP.altura(J.x-sD*avN+cD*0.115,J.z-cD*avN-sD*0.115);
     var g=(gPeE+gPeD)/2;
     var gF=NP.altura(J.x+sD*0.3,J.z+cD*0.3),gT=NP.altura(J.x-sD*0.3,J.z-cD*0.3);
     var gR=NP.altura(J.x+cD*0.23,J.z-sD*0.23),gL=NP.altura(J.x-cD*0.23,J.z+sD*0.23);
     raiz.rotation.x=clamp(Math.atan2(gF-gT,0.6)*0.55,-0.12,0.12);
     raiz.rotation.z=clamp(-Math.atan2(gR-gL,0.46)*0.55,-0.10,0.10);
     if(velN>0.05){
      // v1.24 AC — escalada leve: colina íngreme freia mais (fator até
      // 0,50, antes 0,65) e solta na descida; corpo já inclina (ver acima).
      var fatorL=clamp(1-((gF-gT)/0.6)*0.6,0.5,1.15);
      var multL=Math.pow(fatorL,dt*8);
      J.vx*=multL;J.vz*=multL;
     }
     // v1.24 AC — empurrão suave: devagar contra ladeira íngreme, ele
     // desvia de lado em vez de travar (só desvio, sem parede nova).
     if(velN>0.05&&velN<1.6&&NP.declive(J.x,J.z)>0.45){
      var gXN=(NP.altura(J.x+1,J.z)-NP.altura(J.x-1,J.z))/2;
      var gZN=(NP.altura(J.x,J.z+1)-NP.altura(J.x,J.z-1))/2;
      var gMN=Math.hypot(gXN,gZN)||1;
      if((J.vx*gXN+J.vz*gZN)/gMN>0.1){
       var latN=(J.vx*gZN-J.vz*gXN)/gMN;
       var ladoN=latN>=0?1:-1;
       J.vx+=(-gZN/gMN)*ladoN*0.35*dt*8;
       J.vz+=(gXN/gMN)*ladoN*0.35*dt*8;
      }
     }
     // v1.24 AC — salto encadeado, pouso na grama: ao pousar, a grama
     // alta abre no ponto do pé (como o feno do AC); o corpo já
     // amortece (J.amasso, no artefato). Limiar 0,005 m: a queda por
     // quadro no pouso é ~0,058 m, com 0,05 m o pouso quase nunca
     // era visto. O pulo seguinte já encadeia pelo buffer de pulo
     // do artefato (0,15 s).
     if(nazareAltAnt>0.005&&J.altura===0&&nazareAtivo.c.grama.passo)
      nazareAtivo.c.grama.passo(J.x,J.z,1,'D');
     nazareAltAnt=J.altura;
     // v1.24 AC — precipício ao sul (z>295): ponto de vista, a câmera
     // abre em plano amplo (ver poseCamera / vistaAmpla).
     vistaAmpla=nazareAtivo&&J.z>295;
     // v1.24 AC — cena de diálogo: parado em Nazaré, olhando para a
     // praça central (raio 120 m, de frente para o centro), por 3 s:
     // a câmera enquadra Jesus de frente por até 5 s, sem travar o
     // jogo (só enquadramento, sem texto, sem NPC).
     var distPraca=Math.hypot(J.x,J.z);
     var paraPraca=Math.atan2(-J.x,-J.z);
     var difPraca=paraPraca-J.dir;
     while(difPraca>Math.PI)difPraca-=Math.PI*2;
     while(difPraca<-Math.PI)difPraca+=Math.PI*2;
     var olhaPraca=Math.abs(difPraca)<0.7;
     if(velN<0.15&&distPraca<120&&olhaPraca&&!J.acao){
      cenaDialogo.parado+=dt;
      if(cenaDialogo.parado>3&&!cenaDialogo.jaMostrou){
       cenaDialogo.ativo=true;cenaDialogo.yawAlvo=J.dir;cenaDialogo.tempo=0;
      }
     }else cenaDialogo.parado=0;
     if(cenaDialogo.ativo){
      cenaDialogo.yawAlvo=J.dir;cenaDialogo.tempo+=dt;
      if(cenaDialogo.tempo>5||velN>0.3){cenaDialogo.ativo=false;cenaDialogo.jaMostrou=true;}
     }
     if(velN>0.5||distPraca>140)cenaDialogo.jaMostrou=false;
     // Jesus no chão de Nazaré (pose3d pôs y=J.altura, chão plano).
     raiz.position.y=g+J.altura;
     brilhoOrar.position.y=1.5+J.altura+g;
     // Câmera: poseCamera olhou para ty sem o chão; olhar de novo com o chão.
     cam3d.position.y+=g;
     cam3d.lookAt(camera.tx,camera.ty+g,camera.tz);
     sol.position.y=20+g; sol.target.position.set(J.x,g,J.z);
     luzFrente.position.y+=g; luzFrente.target.position.set(J.x,1.25+g,J.z);
     contorno.position.y=7+g; contorno.target.position.set(J.x,1.2+g,J.z);
     // Poeira/serragem/luz no chão de Nazaré (não enterradas no plano).
     var n=Math.min(particulas.length,MAXP);
     for(var i=0;i<n;i++)
      pPos[i*3+1]+=NP.altura(pPos[i*3],pPos[i*3+2]);
     pGeo.attributes.position.needsUpdate=true;
     // Limite do mapa: não sair de Nazaré andando.
     if(J.x>352){J.x=352;if(J.vx>0)J.vx=0;}
     if(J.x<-352){J.x=-352;if(J.vx<0)J.vx=0;}
     if(J.z>352){J.z=352;if(J.vz>0)J.vz=0;}
     if(J.z<-352){J.z=-352;if(J.vz<0)J.vz=0;}
     // v1.24 — grama reage ao passo e ao pe: a cada batida do passo
     // (J.fase cruza pi) a grama abre no ponto do pe e volta em ~1,6 s;
     // a grama debaixo do pe dele fica amassada enquanto ele esta ali
     // (atualizar recebe J.x,J.z). Sem isso a grama so balancava no vento.
     /* v1.27 — a grama abre no PÉ que bateu (J.ultimoPasso, com o pé
        E ou D), não no centro do corpo; e fica amassada debaixo do pé
        plantado (J.pePlanta), não debaixo do centro. */
     if(J.ultimoPasso&&J.ultimoPasso.t!==nazareUltimaBatida&&nazareAtivo.c.grama.passo){
      nazareUltimaBatida=J.ultimoPasso.t;
      if(velN>0.5)nazareAtivo.c.grama.passo(J.ultimoPasso.x,J.ultimoPasso.z,J.ultimoPasso.forca,J.ultimoPasso.pe);}
     // Grama balançando (vento Prime, mola k=18 c=5 dentro do módulo).
     nazareAtivo.c.atualizar(dt,J.tempo,0.3+0.2*Math.sin(J.tempo*0.1),
      J.pePlanta?J.pePlanta.x:J.x,J.pePlanta?J.pePlanta.z:J.z,J.vx,J.vz);
    }
    nazareRenderOriginal(cenaRender,camRender);
   };
  }
  nazareIrParaCentro();
  if(typeof btnSairNazare!=='undefined'&&btnSairNazare)btnSairNazare.style.display='inline-block';
 }
 function nazareIrParaCentro(){
  J.x=0;J.z=40;J.vx=0;J.vz=0;J.dir=0.35;
  camera.tx=0;camera.tz=40;camera.yaw=0.55;camera.pitch=0.16;
  fecharMapaGalileia();
 }
 function sairNazare(){
  if(!nazareAtivo)return;
  nazareAtivo.c.remover(cena);
  nazareAtivo=null;
  if(nazareRenderOriginal&&S.renderer){S.renderer.render=nazareRenderOriginal;nazareRenderOriginal=null;} /* v1.24 teste: desfaz o wrapper do render */
  vistaAmpla=false;cenaDialogo.ativo=false;cenaDialogo.parado=0; // v1.24 AC: desfaz o plano amplo e a cena
  raiz.rotation.x=0;raiz.rotation.z=0; // v1.24: desfaz a inclinacao da ladeira
  if(nazareFogAnt&&cena&&cena.fog){cena.fog.color.setHex(nazareFogAnt.cor);cena.fog.near=nazareFogAnt.perto;cena.fog.far=nazareFogAnt.longe;nazareFogAnt=null;} // v1.29: desfaz a hora dourada
  if(nazareSolAnt&&typeof sol!=='undefined'){sol.color.setHex(nazareSolAnt.cor);sol.intensity=nazareSolAnt.i;nazareSolAnt=null;}
  if(nazareContornoAnt&&typeof contorno!=='undefined'){contorno.color.setHex(nazareContornoAnt.cor);contorno.intensity=nazareContornoAnt.i;nazareContornoAnt=null;}
  chao.visible=true; tufos.visible=true; grupoLonge.visible=true;
  J.x=0;J.z=0;J.vx=0;J.vz=0;J.dir=0.35;
  camera.tx=0;camera.tz=0;
  if(typeof btnSairNazare!=='undefined'&&btnSairNazare)btnSairNazare.style.display='none';
  abrirMapaGalileia();
 }
 // v1.28 — a pintura (800x1000) entra inteira, sem esticar, em
 // 440x550 (escala 0,55) centrada em x=205, y=0. px,py são % da
 // pintura (0–100): sx=205+px*4,4, sy=py*5,5.
 function mgPinturaXY(px,py){return [205+px*4.4,py*5.5];}
 function mgCidade(id){
  for(var i=0;i<MAPA_GALILEIA_CIDADES.length;i++)
   if(MAPA_GALILEIA_CIDADES[i].id===id)return MAPA_GALILEIA_CIDADES[i];
  return null;
 }
 function mgSvgMapa(){
  var p=[],i,c,xy,lx,ly,anc;
  p.push('<svg width="1700" height="1100" viewBox="0 0 850 550" role="img" aria-label="Mapa da Galileia">');
  // v1.28 — A PINTURA REAL do Mapa Bíblico como fundo (David: "Mapa
  // do ministério de Jesus deve ser com aquele visual"): mapa-biblico.jpg
  // é a IMAGEM_MAPA do jogo-mapa.js (800x1000, sha256 49a052b7…), a mesma
  // pintura da capa MAPA BÍBLICO — Jornada da Fé. Não é vetor imitado
  // (a v1.25 desenhava a capa em SVG). A pintura é retrato e o mapa é
  // paisagem: ela entra inteira, sem esticar, em 440x550 (x=205), com
  // azul-marinho nas laterais, como um quadro na parede. O arquivo é
  // separado (165 KB) e NÃO vai dentro do jogo: carrega com o mapa e
  // fica no cache do navegador (rede primeiro, como os outros arquivos
  // do site) — o jogo-fabricando.js não pesa por causa dele.
  p.push('<defs><radialGradient id="mgOuro" cx=".38" cy=".32" r=".85"><stop offset="0" stop-color="#fbe28a"/><stop offset=".55" stop-color="#e9b93a"/><stop offset="1" stop-color="#a87a12"/></radialGradient></defs>');
  p.push('<rect x="0" y="0" width="850" height="550" fill="#0d2a52"/>');
  p.push('<image x="205" y="0" width="440" height="550" href="data:image/jpeg;base64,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" preserveAspectRatio="none" onerror="this.style.display=\'none\'"/>');
  p.push('<rect x="205" y="0" width="440" height="550" fill="none" stroke="#d9a62e" stroke-width="2"/>');
  for(i=0;i<MAPA_GALILEIA_CIDADES.length;i++){
   c=MAPA_GALILEIA_CIDADES[i];xy=mgPinturaXY(c.px,c.py);
   if(c.rot==='e'){lx=xy[0]-14;ly=xy[1]+5;anc='end';}
   else if(c.rot==='c'){lx=xy[0];ly=xy[1]-14;anc='middle';}
   else if(c.rot==='b'){lx=xy[0];ly=xy[1]+26;anc='middle';}
   else{lx=xy[0]+14;ly=xy[1]+5;anc='start';}
   var mgLarg=c.nome.length*8.6+12,mgRx=anc==='end'?lx-mgLarg:(anc==='middle'?lx-mgLarg/2:lx);
   if(c.pintado){
    // Cidade que JÁ tem pin dourado e nome pintados na imagem: só a
    // área de toque invisível em cima do pin pintado (o pin e o nome
    // são os da pintura — nada duplicado). Ao selecionar, o anel
    // vermelho do CSS ([data-sel="1"] circle) marca o pin.
    p.push('<g data-cidade="'+c.id+'" data-sel="0" style="cursor:pointer"><circle cx="'+xy[0]+'" cy="'+xy[1]+'" r="24" fill="rgba(242,193,78,0)" pointer-events="all"/></g>');
   }else{
    // Cidade que NÃO está na pintura: pin dourado + etiqueta
    // azul-marinho com nome em dourado, no MESMO estilo dos
    // pintados (posição aproximada na pintura, ver px,py).
    p.push('<g data-cidade="'+c.id+'" data-sel="0" style="cursor:pointer"><circle cx="'+xy[0]+'" cy="'+xy[1]+'" r="14" fill="#d9a62e" opacity=".3"/><circle cx="'+xy[0]+'" cy="'+xy[1]+'" r="10" fill="url(#mgOuro)" stroke="#fff8dc" stroke-width="2"/><circle cx="'+xy[0]+'" cy="'+xy[1]+'" r="3" fill="#3a2a05" opacity=".55"/><circle cx="'+(xy[0]-3)+'" cy="'+(xy[1]-3)+'" r="2.5" fill="#fff" opacity=".85"/><rect x="'+mgRx.toFixed(1)+'" y="'+(ly-14)+'" width="'+mgLarg.toFixed(1)+'" height="19" rx="9.5" fill="#0d2a52" opacity=".88" stroke="#d9a62e" stroke-width="1"/><text x="'+lx+'" y="'+ly+'" text-anchor="'+anc+'" font-size="14" font-weight="700" font-family="Georgia,serif" fill="#f7d774">'+c.nome+'</text></g>');
   }
  }
  p.push('</svg>');
  return p.join('');
 }
 var mapaOv=el('div');
 mapaOv.id='mapaGalileia';
 mapaOv.style.cssText='position:absolute;inset:0;z-index:35;display:none;flex-direction:column;background:#0d2a52;color:#fdf6e9;font-family:inherit';
 var mgEstilo=el('style');
 mgEstilo.textContent='#mapaGalileia [data-sel="1"] circle{stroke:#a31621;stroke-width:4}';
 mapaOv.appendChild(mgEstilo);
 var mgTopo=el('div');
 mgTopo.style.cssText='position:relative;display:flex;align-items:center;gap:10px;padding:10px 12px;flex:none';
 var mgTitulo=el('div',null,'Mapa da Galileia');
 mgTitulo.style.cssText='font-weight:800;font-size:17px;flex:none';
 var mgSub=el('div',null,'Arraste para ver as cidades');
 mgSub.style.cssText='position:absolute;left:0;right:0;top:50%;transform:translateY(-50%);text-align:center;font-size:11px;opacity:.8;pointer-events:none';
 var mgFechar=el('button',null,'Voltar');
 mgFechar.id='btnFecharMapaGalileia';mgFechar.type='button';
 mgFechar.style.cssText='flex:none;border:2px solid #d9a62e;border-radius:999px;background:linear-gradient(180deg,#f2c14e,#d9a62e);color:#3a2a05;font:800 13px inherit;padding:8px 14px;cursor:pointer';
 mgTopo.appendChild(mgTitulo);mgTopo.appendChild(mgSub);mgTopo.appendChild(mgFechar);
 mapaOv.appendChild(mgTopo);
 var mgVista=el('div');
 mgVista.style.cssText='position:relative;flex:1;overflow:hidden;background:#0d2a52;touch-action:none'; /* v1.24 teste: era #e8dfc8, o bege pálido aparecia ao arrastar/zoom */
 var mgMundo=el('div');
 mgMundo.style.cssText='position:absolute;left:0;top:0;width:1700px;height:1100px;will-change:transform';
 mgMundo.innerHTML=mgSvgMapa();
 mgVista.appendChild(mgMundo);
 var mgZoomMais=el('button',null,'+');
 mgZoomMais.type='button';mgZoomMais.setAttribute('aria-label','Aproximar o mapa');
 mgZoomMais.style.cssText='position:absolute;right:10px;bottom:52px;z-index:2;width:44px;height:44px;border-radius:50%;border:2px solid #d9a62e;background:#123a6d;color:#fdf6e9;font:800 22px inherit;cursor:pointer';
 var mgZoomMenos=el('button',null,'−');
 mgZoomMenos.type='button';mgZoomMenos.setAttribute('aria-label','Afastar o mapa');
 mgZoomMenos.style.cssText='position:absolute;right:10px;bottom:6px;z-index:2;width:44px;height:44px;border-radius:50%;border:2px solid #d9a62e;background:#123a6d;color:#fdf6e9;font:800 22px inherit;cursor:pointer';
 mgVista.appendChild(mgZoomMais);mgVista.appendChild(mgZoomMenos);
 mapaOv.appendChild(mgVista);
 var mgPainel=el('div');
 mgPainel.style.cssText='flex:none;background:#f4efe4;color:#2b2118;padding:10px 14px 12px;overflow:auto;display:none';
 var mgPainelTitulo=el('h3',null,'');
 mgPainelTitulo.style.cssText='margin:0 0 8px;font-size:16px';
 var mgBtnEntrar=el('button',null,'Entrar');
 mgBtnEntrar.id='btnEntrarCidade';mgBtnEntrar.type='button';
 mgBtnEntrar.style.cssText='display:none;border:2px solid #d9a62e;border-radius:999px;background:linear-gradient(180deg,#f2c14e,#d9a62e);color:#3a2a05;font:800 14px inherit;padding:10px 18px;cursor:pointer';
 var mgNota=el('p',null,'');
 mgNota.style.cssText='margin:8px 0 0;font-size:12.5px;line-height:1.45;display:none';
 mgPainel.appendChild(mgPainelTitulo);mgPainel.appendChild(mgBtnEntrar);mgPainel.appendChild(mgNota);
 mapaOv.appendChild(mgPainel);
 tela.appendChild(mapaOv);
 var mg={tx:0,ty:0,s:1,arrastando:false,ix:0,iy:0,tx0:0,ty0:0,mexeu:0,sel:null,alvoDown:null};
 function mgAplicar(){mgMundo.style.transform='translate('+mg.tx+'px,'+mg.ty+'px) scale('+mg.s+')';}
 function mgLimites(){
  var vw=mgVista.clientWidth||800,vh=mgVista.clientHeight||400;
  var w=1700*mg.s,h=1100*mg.s;
  if(w<=vw)mg.tx=(vw-w)/2;else mg.tx=Math.max(vw-w,Math.min(0,mg.tx));
  if(h<=vh)mg.ty=(vh-h)/2;else mg.ty=Math.max(vh-h,Math.min(0,mg.ty));
 }
 function mgZoom(ns,cx,cy){
  var os=mg.s;
  ns=Math.max(0.5,Math.min(2.4,ns));
  if(cx==null)cx=mgVista.clientWidth/2;
  if(cy==null)cy=mgVista.clientHeight/2;
  mg.tx=cx-(cx-mg.tx)*(ns/os);mg.ty=cy-(cy-mg.ty)*(ns/os);mg.s=ns;
  mgLimites();mgAplicar();
 }
 function mgCentrarSvg(sx,sy){
  mg.tx=(mgVista.clientWidth/2)-sx*2*mg.s;
  mg.ty=(mgVista.clientHeight/2)-sy*2*mg.s;
  mgLimites();mgAplicar();
 }
 function mgAbrirInicial(){
  var vw=mgVista.clientWidth||800,vh=mgVista.clientHeight||400;
  mg.s=Math.min(2.4,Math.max(vw/1700,vh/1100)*1.5);
  mgCentrarSvg(491,264); // v1.28: centro do lago na pintura (65%,48%)
 }
 function mgSelecionar(id,centrar){
  var c=mgCidade(id);if(!c)return;
  mg.sel=id;
  var pts=mgMundo.querySelectorAll('[data-cidade]');
  for(var i=0;i<pts.length;i++)
   pts[i].setAttribute('data-sel',pts[i].getAttribute('data-cidade')===id?'1':'0');
  mgPainelTitulo.textContent=c.nome;
  mgPainel.style.display='block';
  mgBtnEntrar.textContent='Entrar em '+c.nome;
  mgBtnEntrar.style.display='inline-block';
  mgNota.style.display='none';mgNota.textContent='';
  if(centrar){var pp=mgPinturaXY(c.px,c.py);mgCentrarSvg(pp[0],pp[1]);}
 }
 function mgCarregarCidade(id){
  var c=mgCidade(id);if(!c)return;
  var fn=MAPA_GALILEIA_CARREGADORES[id];
  if(typeof fn==='function'){fn();return;}
  mgNota.textContent=c.nome+' ainda não está construída. Ela vai carregar individual quando o David mandar construir — por enquanto, volte ao campo.';
  mgNota.style.display='block';
 }
 function abrirMapaGalileia(){
  mapaOv.style.display='flex';
  mgAbrirInicial();
 }
 function fecharMapaGalileia(){mapaOv.style.display='none';}
 S.abrirMapaGalileia=abrirMapaGalileia;
 S.fecharMapaGalileia=fecharMapaGalileia;
 S.carregarCidadeGalileia=mgCarregarCidade;
 mgFechar.addEventListener('click',function(){fecharMapaGalileia();});
 mgBtnEntrar.addEventListener('click',function(){if(mg.sel)mgCarregarCidade(mg.sel);});
 mgZoomMais.addEventListener('click',function(){mgZoom(mg.s+0.25);});
 mgZoomMenos.addEventListener('click',function(){mgZoom(mg.s-0.25);});
 mgVista.addEventListener('pointerdown',function(e){
  if(e.target&&e.target.tagName==='BUTTON')return;
  mg.arrastando=true;mg.mexeu=0;mg.alvoDown=e.target; // v1.26: guardar o alvo ANTES da captura (ver mgFimPonteiro)
  mg.ix=e.clientX;mg.iy=e.clientY;mg.tx0=mg.tx;mg.ty0=mg.ty;
  try{mgVista.setPointerCapture(e.pointerId);}catch(err){}
 });
 mgVista.addEventListener('pointermove',function(e){
  if(!mg.arrastando)return;
  var dx=e.clientX-mg.ix,dy=e.clientY-mg.iy;
  mg.mexeu=Math.max(mg.mexeu,Math.abs(dx)+Math.abs(dy));
  mg.tx=mg.tx0+dx;mg.ty=mg.ty0+dy;
  mgLimites();mgAplicar();
 });
 function mgFimPonteiro(e){
  if(!mg.arrastando)return;
  mg.arrastando=false;
  // v1.26 — BUG do toque na cidade (v1.23/v1.24/v1.25): o pointerdown faz
  // setPointerCapture em mgVista, e depois disso o pointerup chega com
  // e.target=mgVista (a captura redireciona o alvo para o elemento que
  // capturou). O while abaixo começava em e.target e parava logo
  // (n===mgVista), nunca achava o data-cidade — tocar na cidade não
  // abria o painel, o botão "Entrar em ..." nunca aparecia, e nada
  // entrava na cidade. Correção: usar o alvo guardado no pointerdown,
  // antes da captura (mg.alvoDown), e limpar depois de usar.
  var alvo=mg.alvoDown||e.target;
  mg.alvoDown=null;
  if(mg.mexeu<8&&alvo){
   var n=alvo;
   while(n&&n!==mgVista){
    if(n.getAttribute&&n.getAttribute('data-cidade')){mgSelecionar(n.getAttribute('data-cidade'),false);break;}
    n=n.parentNode;
   }
  }
 }
 mgVista.addEventListener('pointerup',mgFimPonteiro);
 mgVista.addEventListener('pointercancel',function(){mg.arrastando=false;mg.alvoDown=null;});
 function mgTecla(e){
  if(e&&e.key==='Escape'&&mapaOv.style.display!=='none')fecharMapaGalileia();
 }
 document.addEventListener('keydown',mgTecla);
 S.ouvintes.push({alvo:document,tipo:'keydown',fn:mgTecla});
 // Botão Mapa no topo, junto de Campo/Mesa/Bancada/Agachar — sem
 // data-situacao, para selecionarSituacao não mexer nele.
 var btnMapa=el('button',null,'Mapa');
 btnMapa.id='btnMapaGalileia';btnMapa.type='button';
 btnMapa.addEventListener('click',function(){abrirMapaGalileia();});
 var grupoSit=document.querySelector('#jfab-v15 .situacoes');
 if(grupoSit)grupoSit.appendChild(btnMapa);
 // v1.24 AC — interface mínima e diegética (fora do artefato, sem pesar):
 // bússola pequena no topo (N/S/L/O, gira com a câmera) e barra fina de
 // sincronização/energia no topo (dourada, sem texto). Não apaga nada do
 // que o David já mandou (Mesa, deitado, Mapa); a dica some como antes.
 var acBussola=el('div');
 acBussola.id='acBussola';
 acBussola.setAttribute('aria-label','Bússola');
 acBussola.style.cssText='position:absolute;right:12px;top:calc(12px + env(safe-area-inset-top,0px));z-index:8;width:46px;height:46px;border-radius:50%;background:rgba(13,38,71,.82);border:2px solid #d9a62e;box-shadow:0 4px 14px rgba(20,40,70,.35);pointer-events:none;overflow:hidden';
 var acRosa=el('div');
 acRosa.id='acRosa';
 acRosa.style.cssText='position:absolute;inset:0;will-change:transform';
 acRosa.innerHTML='<span style="position:absolute;left:50%;top:2px;transform:translateX(-50%);color:#f2c14e;font:800 12px inherit">N</span><span style="position:absolute;right:4px;top:50%;transform:translateY(-50%);color:#fdf6e9;font:800 11px inherit">L</span><span style="position:absolute;left:50%;bottom:2px;transform:translateX(-50%);color:#fdf6e9;font:800 11px inherit">S</span><span style="position:absolute;left:4px;top:50%;transform:translateY(-50%);color:#fdf6e9;font:800 11px inherit">O</span><span style="position:absolute;left:50%;top:50%;width:4px;height:4px;transform:translate(-50%,-50%);background:#f2c14e;border-radius:50%"></span>';
 acBussola.appendChild(acRosa);
 var acSinc=el('div');
 acSinc.id='acSinc';
 acSinc.setAttribute('aria-label','Sincronização');
 acSinc.style.cssText='position:absolute;left:50%;transform:translateX(-50%);top:calc(2px + env(safe-area-inset-top,0px));z-index:8;width:120px;height:4px;border-radius:99px;background:rgba(13,38,71,.55);pointer-events:none;overflow:hidden';
 var acSincFill=el('div');
 acSincFill.id='acSincFill';
 acSincFill.style.cssText='height:100%;width:100%;border-radius:99px;background:linear-gradient(90deg,#f2c14e,#d9a62e)';
 acSinc.appendChild(acSincFill);
 tela.appendChild(acBussola);tela.appendChild(acSinc);
 // A rosa gira com a câmera (norte = -z, para onde fica a crista):
 // heading = -yaw, por isso a rosa gira +yaw e a letra certa fica em cima.
 S.intervaloAC=setInterval(function(){
  if(S.fechado||!acRosa.isConnected)return;
  acRosa.style.transform='rotate('+camera.yaw+'rad)';
  acSincFill.style.width=Math.max(0,Math.min(100,energia))+'%';
 },100);
 // Sair de Nazaré: só aparece dentro da cidade; volta ao campo e ao mapa.
 var btnSairNazare=el('button',null,'Sair de Nazaré');
 btnSairNazare.id='btnSairNazare';btnSairNazare.type='button';
 btnSairNazare.style.display='none';
 btnSairNazare.addEventListener('click',function(){sairNazare();});
 if(grupoSit)grupoSit.appendChild(btnSairNazare);
 S.salvarSnapshot();
 if(S.carregando)S.carregando.remove();
 S.tentarDeitado();
 if(S.conferirDeitado)setTimeout(S.conferirDeitado,600);
 abrirMapaGalileia(); // v1.23 — a introdução é o mapa: ao clicar na capa, ele já vê a Galileia.
 window.__FABRICANDO__={artefato:'Personagem Jesus Test v9',three:'r186',
  estado:function(){return S.estadoJogo();},
  fechar:function(){S.fechar(false);}};
}

window.iniciarJogoFabricando=iniciarJogoFabricando;
window.JOGO_FABRICANDO_DADOS={titulo:'Ministério de Jesus',
 fabricando:true,artefato:'Personagem Jesus Test v9',three:'r186'};
})();
