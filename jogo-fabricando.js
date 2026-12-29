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
  pesos:{orar:0,comer:0,trabalhar:0,ensinar:0,agachar:0}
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
    J.dir+=clamp(giro,-7.5*dt,7.5*dt)*(1-Math.exp(-9*dt))+giro*(1-Math.exp(-3.2*dt))*0.35;
    J.dir=J.dir+anguloCurto(dirAlvo-J.dir)*(1-Math.exp(-8*dt));
  }
  var taxa=J.acao?10:((Math.hypot(alvoX,alvoZ)>velocidade())?5.2:7.5);
  J.vx+=(alvoX-J.vx)*(1-Math.exp(-taxa*dt));
  J.vz+=(alvoZ-J.vz)*(1-Math.exp(-taxa*dt));
  if(mag<0.01&&velocidade()<0.02){J.vx=0;J.vz=0;}
  J.x+=J.vx*dt; J.z+=J.vz*dt;
  var vel=velocidade();
  /* v1.24 AC — sincronização/energia: correr gasta, andar/parado repõe. */
  if(correndo&&vel>1)energia=Math.max(0,energia-6*dt);
  else energia=Math.min(100,energia+9*dt);
  if(J.altura===0&&vel>0.08){
    var passada=vel>VEL_ANDAR*1.25?1.08:0.68;
    var antes=Math.floor(J.fase/Math.PI);
    J.fase+=dt*Math.PI*vel/passada;
    if(Math.floor(J.fase/Math.PI)!==antes&&vel>1.4)poeira(correndo?3:2,correndo?0.7:0.4);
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
  manto:matFisico(0xf0e2d4,0.90,{map:texManto,bumpMap:texManto,bumpScale:0.030,side:THREE.DoubleSide,sheen:0.15}),
  mantoLiso:matFisico(0x7e2415,0.88),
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
var sol=new THREE.DirectionalLight(0xffe2b0,3.05);
sol.position.set(14,20,8);cena.add(sol);cena.add(sol.target);
cena.add(new THREE.HemisphereLight(0xd8ecfa,0x6d9a58,0.72));
var contorno=new THREE.DirectionalLight(0xcfe4ff,0.70);
contorno.position.set(-10,7,-12);cena.add(contorno);cena.add(contorno.target);
var brilhoOrar=new THREE.PointLight(0xffdf9e,0,7,1.6);cena.add(brilhoOrar);
var luzFrente=new THREE.DirectionalLight(0xfff1da,0.32);cena.add(luzFrente);cena.add(luzFrente.target);

/* céu em degradê + sol desenhado + nuvens (profundidade em camadas) */
var ceu=new THREE.Mesh(new THREE.SphereGeometry(180,24,14),new THREE.ShaderMaterial({
  side:THREE.BackSide,depthWrite:false,fog:false,
  uniforms:{topo:{value:new THREE.Color(0x4f9fd8)},meio:{value:new THREE.Color(0xa5d6f2)},
    baixo:{value:new THREE.Color(0xeaf4dc)}},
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
  [[0,0.132],[0.22,0.192],[0.52,0.208],[0.80,0.196],[0.93,0.158],[1,0.098]],M.manto);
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
  [[0,0.150],[0.30,0.168],[0.58,0.158],[0.82,0.132],[0.95,0.100],[1,0.068]],M.manto);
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
  var comprimentos=[0.078,0.090,0.084,0.064];
  var raios=[0.0126,0.0130,0.0126,0.0112];
  for(var d=0;d<4;d++){
    var bx=-0.0345+d*0.023;
    var dedoG=new THREE.Group();
    dedoG.position.set(bx,-0.122-Math.abs(d-1.5)*0.004,0.006);
    dedoG.rotation.z=(d-1.5)*0.075;
    dedoG.rotation.x=0.06;
    maoG.add(dedoG);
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
  var ventoX=-J.vx*1.35,ventoZ=-J.vz*1.35;
  var balanco=Math.sin(J.fase)*Math.min(1,velocidade()/VEL_ANDAR)*0.55;
  var i,l,c;
  for(i=0;i<mantoPontos.length;i++){
    l=Math.floor(i/MANTO_COLS);c=i%MANTO_COLS;
    var pt=mantoPontos[i];
    if(l===0){ancoraManto(c,pt.p);pt.ant.copy(pt.p);continue;}
    _v1.subVectors(pt.p,pt.ant).multiplyScalar(0.90);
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
      bx+bx/r*onda - velLocalX*0.018*f + Math.sin(J.fase)*0.020*f*A1,
      by+Math.abs(Math.sin(J.fase+ang))*0.016*f*A1+(noAr?0.035*f:0)+joelho*0.35,
      bz+bz/r*onda - velLocalZ*0.020*f - empurra*0.4+joelho);
  }
  posSaia.needsUpdate=true;saiaGeo.computeVertexNormals();
  var abreSaia=1+0.30*wO+0.42*wC+0.34*wG;
  saia.scale.set(abreSaia*1.0,clamp((quadrilY+0.10)/1.02,0.42,1.02),1.0*abreSaia);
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
    var rolagem=noAr?0.55:clamp(-passo*0.5*A1,-0.4,0.45);
    perna.peG.rotation.set(lerp(rolagem,1.25,wO),lado*0.06+lado*0.5*wC,0);
  });

  /* braços junto com o corpo, em oposição às pernas */
  [bracoE,bracoD].forEach(function(braco){
    var lado=braco.lado,desloc=lado<0?Math.PI:0;
    var balancoBraco=-Math.sin(J.fase+desloc)*(correndo?0.46:0.30)*A1;
    var ombroY=quadrilY+0.54,ombroZ=inclinacao*0.42;
    braco.ombro.set(lado*0.235,ombroY,ombroZ-Math.sin(J.fase)*0.035*A1*lado);
    _alvo.set(lado*0.315,quadrilY-0.06+Math.abs(Math.cos(J.fase+desloc))*0.05*A1,
      balancoBraco+0.04+inclinacao*0.30);
    if(noAr)_alvo.set(lado*0.42,quadrilY+0.92,0.14);
    misturaAlvo(_alvo,lado*0.040,quadrilY+0.34,0.34,wO);           /* mãos juntas no peito */
    if(lado>0){
      var ciclo=(J.tempoAcao%2.4)/2.4;
      var sobe=ciclo<0.38?suave(ciclo/0.38):(ciclo<0.58?1:1-suave((ciclo-0.58)/0.42));
      misturaAlvo(_alvo,lerp(0.24,0.06,sobe),lerp(0.52,1.46,sobe),lerp(0.42,0.24,sobe),wC);
      var bat=(J.tempoAcao%0.82)/0.82;
      var levantaM=bat<0.55?Math.sin(bat/0.55*Math.PI*0.5):1-Math.pow((bat-0.55)/0.45,2);
      misturaAlvo(_alvo,0.30+levantaM*0.04,lerp(0.80,1.28,levantaM),lerp(0.62,0.40,levantaM),wT);
    }else{
      misturaAlvo(_alvo,-0.26,0.46,0.34,wC);                        /* mão apoiando */
      misturaAlvo(_alvo,-0.10,0.80,0.64,wT);                        /* segura a madeira */
    }
    var gesto=Math.sin(J.tempoAcao*1.7+(lado<0?Math.PI:0))*0.10;
    misturaAlvo(_alvo,lado*0.66,quadrilY+0.52+gesto,0.30,wE);      /* ensinar, braços abertos */
    misturaAlvo(_alvo,lado*0.32,quadrilY-0.02,0.38,wG);            /* agachado: mãos à frente */
    braco.pulso.copy(_alvo);
    _polo.set(lado*0.85,-0.55,-0.75).normalize();
    articulacao(braco.ombro,braco.pulso,0.33,0.31,_polo,braco.cotovelo);
    orientaMembro(braco.mangaCima,braco.ombro,braco.cotovelo);
    orientaMembro(braco.mangaBaixo,braco.cotovelo,braco.pulso);
    braco.ombroG.position.set(braco.ombro.x-lado*0.042,braco.ombro.y+0.006,braco.ombro.z);
    braco.cotoveloG.position.copy(braco.cotovelo);
    braco.maoG.position.copy(braco.pulso);
    _dirMao.subVectors(braco.pulso,braco.cotovelo).normalize();
    if(wO>0.4)_dirMao.lerp(new THREE.Vector3(0,1,0.25).normalize(),wO).normalize();
    if(wE>0.4)_dirMao.lerp(new THREE.Vector3(lado*0.7,0.75,0.3).normalize(),wE).normalize();
    braco.maoG.quaternion.setFromUnitVectors(BAIXO,_dirMao);
  });
  paoMao.visible=wC>0.25;
  martelo.visible=wT>0.25;
  if(martelo.visible){
    var bat2=(J.tempoAcao%0.82)/0.82;
    martelo.rotation.x=bat2<0.55?-0.4-Math.sin(bat2/0.55*Math.PI*0.5)*0.8
      :-1.2+Math.pow((bat2-0.55)/0.45,2)*1.35;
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
 var MAPA_GALILEIA_CIDADES=[
  {id:'nazare',nome:'Nazaré',x:-26.5,y:-13.1,alt:320,titulo:'Infância de Jesus',ref:'Lc 2,39-40.51-52',nota:'Jesus cresce em Nazaré.',rot:'d'},
  {id:'cafarnaum',nome:'Cafarnaum',x:-0.5,y:6.7,alt:-210,titulo:'Chamar Pedro, André, Tiago e João',ref:'Mt 4,18-22',nota:'À beira do lago.',rot:'e'},
  {id:'betsaida',nome:'Betsaida',x:4.4,y:9.8,alt:-200,titulo:'Pesca dos discípulos',ref:'Jo 1,44',nota:'Pedro, André e Filipe são de Betsaida.',rot:'d'},
  {id:'magdala',nome:'Magdala',x:-6.2,y:0.6,alt:-210,titulo:'Maria Madalena',ref:'Lc 8,2',nota:'Maria, chamada Madalena, de Magdala.',rot:'e'},
  {id:'corazim',nome:'Corazim',x:-1.4,y:10.1,alt:null,titulo:'O lamento de Jesus sobre Corazim',ref:'Mt 11,20-24; Lc 10,13-15',nota:'Cidade que viu milagres e não se converteu.',rot:'c'},
  {id:'cana',nome:'Caná da Galileia',x:-22.3,y:-7.9,alt:250,titulo:'Bodas — água em vinho, primeiro sinal',ref:'Jo 2,1-11',nota:'As bodas de Caná.',rot:'d'},
  {id:'tiberiades',nome:'Tiberíades',x:-5.1,y:-3.0,alt:-210,titulo:'Cidade romana na beira do lago',ref:'',nota:'Porto, mercado, termas; centro de Herodes Antipas.',rot:'e'},
  {id:'naim',nome:'Naím',x:-21.6,y:-23.4,alt:200,titulo:'Ressurreição do filho da viúva',ref:'Lc 7,11-17',nota:'À porta da cidade.',rot:'d'},
  {id:'monte-tabor',nome:'Monte Tabor',x:-17.8,y:-14.8,alt:588,titulo:'Transfiguração, segundo a tradição',ref:'Mt 17,1-9',nota:'Ponto alto: ver o lago ao longe.',monte:true,rot:'e'},
  {id:'gadara',nome:'Gadara',x:9.9,y:-18.6,alt:350,titulo:'Libertação do homem entre os sepulcros',ref:'Mt 8,28-34; Mc 5,1-20; Lc 8,26-39',nota:'Os porcos descem a encosta para o lago.',rot:'d'}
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
      nazareAtivo.c.grama.passo(J.x,J.z,1);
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
     var batidaN=Math.floor(J.fase/Math.PI);
     if(batidaN!==nazareUltimaBatida){nazareUltimaBatida=batidaN;
      if(velN>1.4&&nazareAtivo.c.grama.passo)nazareAtivo.c.grama.passo(J.x,J.z,velN>3.25?1:0.65);}
     // Grama balançando (vento Prime, mola k=18 c=5 dentro do módulo).
     nazareAtivo.c.atualizar(dt,J.tempo,0.3+0.2*Math.sin(J.tempo*0.1),J.x,J.z);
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
  chao.visible=true; tufos.visible=true; grupoLonge.visible=true;
  J.x=0;J.z=0;J.vx=0;J.vz=0;J.dir=0.35;
  camera.tx=0;camera.tz=0;
  if(typeof btnSairNazare!=='undefined'&&btnSairNazare)btnSairNazare.style.display='none';
  abrirMapaGalileia();
 }
 function mapaSvgXY(xKm,yKm){return [(xKm+45)*10,(25-yKm)*10];}
 function mgCidade(id){
  for(var i=0;i<MAPA_GALILEIA_CIDADES.length;i++)
   if(MAPA_GALILEIA_CIDADES[i].id===id)return MAPA_GALILEIA_CIDADES[i];
  return null;
 }
 function mgSvgMapa(){
  var p=[],i,c,xy,lx,ly,anc;
  p.push('<svg width="1700" height="1100" viewBox="0 0 850 550" role="img" aria-label="Mapa da Galileia">');
  // v1.24 — visual novo reaplicado (referencia mapa-galileia-v124.svg):
  // relevo em degrade de filme (mgTer), lago e mar em radial, ouro e
  // monte, relevo desfocado, curvas de nivel, estradas de terra, rosa
  // dos ventos e marca d'agua GALILEIA. As cidades continuam geradas
  // dos dados (mesmas posicoes); so o desenho mudou. Sem texto novo.
  p.push('<defs><linearGradient id="mgTer" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8aa653"/><stop offset=".45" stop-color="#a3a05c"/><stop offset=".75" stop-color="#7d9a4b"/><stop offset="1" stop-color="#6f8f45"/></linearGradient><radialGradient id="mgLago" cx=".5" cy=".45" r=".75"><stop offset="0" stop-color="#8fd0f0"/><stop offset=".55" stop-color="#4a9fd6"/><stop offset=".85" stop-color="#2b7cb8"/><stop offset="1" stop-color="#1d5c8a"/></radialGradient><linearGradient id="mgMar" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5aa8d8"/><stop offset="1" stop-color="#2f7fb8"/></linearGradient><radialGradient id="mgOuro" cx=".38" cy=".32" r=".85"><stop offset="0" stop-color="#fbe28a"/><stop offset=".55" stop-color="#e9b93a"/><stop offset="1" stop-color="#b07e14"/></radialGradient><radialGradient id="mgMonte" cx=".5" cy=".35" r=".8"><stop offset="0" stop-color="#7fb069"/><stop offset="1" stop-color="#3f6b2f"/></radialGradient><filter id="mgBlur" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="18"/></filter><filter id="mgBlurP" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="4"/></filter></defs>');
  p.push('<rect x="0" y="0" width="850" height="550" fill="url(#mgTer)"/>');
  p.push('<g filter="url(#mgBlur)" opacity=".34"><ellipse cx="215" cy="365" rx="105" ry="78" fill="#5d7a35"/><ellipse cx="275" cy="400" rx="62" ry="42" fill="#6b5a2e"/><ellipse cx="620" cy="230" rx="130" ry="150" fill="#5d7a35"/><ellipse cx="470" cy="105" rx="95" ry="48" fill="#6b7a3a"/><ellipse cx="180" cy="500" rx="110" ry="55" fill="#7a6a35"/><ellipse cx="700" cy="480" rx="110" ry="60" fill="#6b5a2e"/></g>');
  p.push('<g filter="url(#mgBlurP)" opacity=".20"><ellipse cx="255" cy="330" rx="70" ry="38" fill="#c9b878"/><ellipse cx="590" cy="180" rx="80" ry="70" fill="#c9b878"/></g>');
  p.push('<path d="M425,0 L495,0 L480,130 L465,355 L455,550 L420,550 L440,355 L445,145 Z" fill="#cbb87e" opacity=".22"/>');
  p.push('<g fill="none" stroke="#5a4a22" stroke-width="1" opacity=".10"><ellipse cx="215" cy="365" rx="95" ry="68"/><ellipse cx="215" cy="365" rx="65" ry="45"/><ellipse cx="275" cy="400" rx="42" ry="28"/><ellipse cx="620" cy="230" rx="110" ry="125"/><ellipse cx="470" cy="105" rx="75" ry="36"/></g>');
  // textura do terreno (semente fixa, sem pesar: 48 manchas geradas, nao 200 literais)
  var mgS=1234567;
  function mgRnd(){mgS=(mgS*16807)%2147483647;return mgS/2147483647;}
  var mgTex=[];
  for(i=0;i<48;i++){
   var mgX=+(mgRnd()*850).toFixed(1),mgY=+(mgRnd()*550).toFixed(1);
   var mgR=+(1+mgRnd()*3.2).toFixed(1),mgO=+(0.05+mgRnd()*0.09).toFixed(2);
   mgTex.push('<ellipse cx="'+mgX+'" cy="'+mgY+'" rx="'+mgR+'" ry="'+(mgR*0.7).toFixed(1)+'" fill="'+(mgRnd()<0.5?'#b59a55':'#5d7a35')+'" opacity="'+mgO+'"/>');
  }
  p.push(mgTex.join(''));
  // arvoredo ao redor de Nazare/Cana (pontos gerados; sem arvore 3D no jogo)
  var mgArv=[];
  for(i=0;i<60;i++){
   mgArv.push('<circle cx="'+(161+mgRnd()*128).toFixed(1)+'" cy="'+(300+mgRnd()*112).toFixed(1)+'" r="'+(1.4+mgRnd()*1.4).toFixed(1)+'" fill="#3f5c28" opacity=".5"/>');
  }
  p.push(mgArv.join(''));
  // mar + faixa de areia + ondas
  p.push('<rect x="0" y="0" width="50" height="550" fill="url(#mgMar)"/><rect x="50" y="0" width="7" height="550" fill="#e8d9a0" opacity=".85"/>');
  p.push('<g fill="none" stroke="#dff1fb" stroke-width="1.4" opacity=".5"><path d="M8,90 q8,-6 16,0 t16,0"/><path d="M8,210 q8,-6 16,0 t16,0"/><path d="M8,330 q8,-6 16,0 t16,0"/><path d="M8,450 q8,-6 16,0 t16,0"/></g>');
  p.push('<text x="25" y="280" text-anchor="middle" fill="#eaf6fd" font-size="13" font-weight="700" transform="rotate(-90 25 280)">Mediterrâneo</text>');
  // rio Jordao + lago
  p.push('<polyline points="480,0 470,130 450,145 450,355 440,450 430,550" fill="none" stroke="#c9b878" stroke-width="7" opacity=".7"/><polyline points="480,0 470,130 450,145 450,355 440,450 430,550" fill="none" stroke="#3f8fc4" stroke-width="4"/>');
  p.push('<text x="492" y="60" fill="#fdf6e9" font-size="12" font-weight="700" style="paint-order:stroke" stroke="#1d4e6b" stroke-width="3">Rio Jordão</text>');
  p.push('<ellipse cx="450" cy="250" rx="74" ry="114" fill="#e6d49a" opacity=".95"/><ellipse cx="450" cy="250" rx="65" ry="105" fill="url(#mgLago)" stroke="#7fb3d5" stroke-width="1.5"/><ellipse cx="450" cy="255" rx="42" ry="78" fill="#1e6aa0" opacity=".35"/>');
  p.push('<g fill="none" stroke="#eaf6fd" stroke-width="1.6" opacity=".55"><path d="M410,215 q12,-7 24,0 t24,0"/><path d="M412,285 q12,-7 24,0 t24,0"/><path d="M425,330 q10,-6 20,0 t20,0"/></g>');
  p.push('<text x="450" y="246" text-anchor="middle" fill="#eaf6fd" font-size="13" font-weight="700">Mar da Galileia</text>');
  p.push('<text x="450" y="262" text-anchor="middle" fill="#dceffb" font-size="11">lago, 21 x 13 km, -210 m</text>');
  // estradas de terra entre as cidades (como na referencia)
  var mgEstradas=[
   'M185,381 Q205,355 227,329 Q250,365 272,398 Q255,440 234,484',
   'M185,381 Q280,340 330,310 Q365,295 399,280',
   'M445,183 Q418,208 388,244 Q390,262 399,280',
   'M494,152 Q465,148 436,149 Q440,166 445,183',
   'M549,436 Q520,395 505,345 Q500,315 498,295'];
  for(i=0;i<mgEstradas.length;i++)
   p.push('<path d="'+mgEstradas[i]+'" fill="none" stroke="#8a6b3f" stroke-width="7" opacity=".5" stroke-linecap="round"/><path d="'+mgEstradas[i]+'" fill="none" stroke="#d9c08a" stroke-width="3.5" opacity=".95" stroke-linecap="round"/>');
  // rosa dos ventos + marca d'agua
  p.push('<g opacity=".9"><circle cx="800" cy="42" r="19" fill="#0d2a52" opacity=".75"/><path d="M800,28 L806,50 L800,45 L794,50 Z" fill="#f2c14e"/><text x="800" y="70" text-anchor="middle" fill="#fdf6e9" font-size="11" font-weight="700">N</text></g>');
  p.push('<text x="425" y="530" text-anchor="middle" fill="#fdf6e9" font-size="26" font-weight="800" opacity=".16" letter-spacing="10">GALILEIA</text>');
  for(i=0;i<MAPA_GALILEIA_CIDADES.length;i++){
   c=MAPA_GALILEIA_CIDADES[i];xy=mapaSvgXY(c.x,c.y);
   if(c.monte){lx=xy[0];ly=xy[1]+24;anc='middle';}
   else if(c.rot==='e'){lx=xy[0]-13;ly=xy[1]+4;anc='end';}
   else if(c.rot==='c'){lx=xy[0];ly=xy[1]-13;anc='middle';}
   else{lx=xy[0]+13;ly=xy[1]+4;anc='start';}
   p.push('<g data-cidade="'+c.id+'" data-sel="0" style="cursor:pointer"><circle cx="'+xy[0]+'" cy="'+xy[1]+'" r="13" fill="#d9a62e" opacity=".28"/><circle cx="'+xy[0]+'" cy="'+xy[1]+'" r="9" fill="url(#'+(c.monte?'mgMonte':'mgOuro')+')" stroke="#fff" stroke-width="2"/><circle cx="'+(xy[0]-3)+'" cy="'+(xy[1]-3)+'" r="2.5" fill="#fff" opacity=".8"/><text x="'+lx+'" y="'+ly+'" text-anchor="'+anc+'" font-size="14" font-weight="800" fill="#241a08" style="paint-order:stroke" stroke="#fdf6e9" stroke-width="3.5">'+c.nome+'</text></g>');
  }
  p.push('<text x="107" y="540" fill="#fdf6e9" font-size="12" font-weight="700" style="paint-order:stroke" stroke="#3a2a05" stroke-width="3">Jerusalém — 105 km ao sul (mapa separado)</text>');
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
 var mg={tx:0,ty:0,s:1,arrastando:false,ix:0,iy:0,tx0:0,ty0:0,mexeu:0,sel:null};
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
 function mgCentrar(xKm,yKm){
  var p=mapaSvgXY(xKm,yKm);
  mg.tx=(mgVista.clientWidth/2)-p[0]*2*mg.s;
  mg.ty=(mgVista.clientHeight/2)-p[1]*2*mg.s;
  mgLimites();mgAplicar();
 }
 function mgAbrirInicial(){
  var vw=mgVista.clientWidth||800,vh=mgVista.clientHeight||400;
  mg.s=Math.min(2.4,Math.max(vw/1700,vh/1100)*1.5);
  mgCentrar(0,0);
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
  if(centrar)mgCentrar(c.x,c.y);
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
  mg.arrastando=true;mg.mexeu=0;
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
  if(mg.mexeu<8&&e.target){
   var n=e.target;
   while(n&&n!==mgVista){
    if(n.getAttribute&&n.getAttribute('data-cidade')){mgSelecionar(n.getAttribute('data-cidade'),false);break;}
    n=n.parentNode;
   }
  }
 }
 mgVista.addEventListener('pointerup',mgFimPonteiro);
 mgVista.addEventListener('pointercancel',function(){mg.arrastando=false;});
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
