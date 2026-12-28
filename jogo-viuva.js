// ===== A Viúva e o Azeite (2D leve, canvas) =====
// Jogo educativo de 2 Reis 4:1-7, todo dentro da casa da viuva: o
// cobrador vem cobrar e sai, ela ora no quarto, sai para falar com
// Eliseu, pega 10 vasilhas emprestadas e volta para casa; fechou a
// porta, vem a cutscene do azeite enchendo as vasilhas.
// Sem biblioteca externa e sem mapa grande: um cenario so, a casa,
// pensado para rodar leve no celular. Joystick para andar, botao de
// acao contextual, WASD/setas + E/espaco no PC e Menu Cristao
// padrao da matriz (continuar dourado, regras, louvor, salvar,
// avise o criador e sair), restaurado 28/12/2026.
//
// API (quem chama e o index.html, igual aos outros jogos):
//   window.iniciarJogoViuva(container, callbacks)
//     callbacks: faseInicial, obterProgresso(id), salvarProgresso(id,p),
//       mostrarVersiculo(ref, elemento), avisarCriador(info), aoSair(),
//       aoConcluir(id, progresso), obterSupabase(), obterUsuario().
//   Retorna {fechar, estado} ou null. window.JOGO_VIUVA_DADOS expoe os
//   dados do card. Progresso id 'viuva': {faseMaxima, concluiu,
//   tentativas, pontos}, o mesmo formato que o merge da conta guarda.
(function(){
'use strict';

var JOGO_ID='viuva';
var TITULO='A Viúva e o Azeite';
var DESCRICAO='Dentro da casa da viúva: o cobrador vem cobrar a dívida e ameaça levar os dois filhos. Com uma só botija de azeite em casa, ela recebe a palavra de Eliseu, ora no quarto, sai para falar com Eliseu, pega 10 vasilhas emprestadas e volta para casa; depois fecha a porta e o azeite enche todas — e o azeite não acaba até encher a última vasilha.';
var FINAL_TITULO='A dívida foi paga!';
var FINAL_TEXTO='Ela vendeu o azeite, pagou a dívida e ainda viveu do que sobrou com os filhos. O pouco que havia em casa, entregue a Deus, foi suficiente — porque o azeite só parou quando não havia mais vasilha.';
var FINAL_REF='2 Reis 4:7';
var TOTAL_VASILHAS=10;

var FASES=[
 {titulo:'Fase 1 — O cobrador vem',ref:'2 Reis 4:1-4',
  historia:'O marido morreu, a dívida ficou, e o credor vem à casa cobrar, ameaçando levar os dois filhos para serem servos. Depois que ele sai, a viúva ora no quarto, sai de casa e clama a Eliseu. Em casa só há uma botija de azeite — e Eliseu manda pedir emprestadas muitas vasilhas vazias aos vizinhos.',
  objetivo:'Ore no quarto, saia para falar com Eliseu e guarde as vasilhas.'},
 {titulo:'Fase 2 — Fechar a porta e derramar',ref:'2 Reis 4:5-6',
  historia:'As vasilhas emprestadas estão dentro de casa. Como Eliseu ordenou, a viúva fecha a porta sobre si e sobre os filhos e começa a derramar o azeite da botija — e ele não acaba, vasilha após vasilha.',
  objetivo:'Feche a porta e veja o azeite encher as vasilhas.'},
 {titulo:'Fase 3 — Pagar a dívida',ref:'2 Reis 4:7',
  historia:'Todas as vasilhas estão cheias, e o azeite só parou quando não havia mais nenhuma. Eliseu diz: "Vai, vende o azeite, e paga a tua dívida; e tu e teus filhos vivei do resto." Leve as vasilhas cheias até a porta, uma por vez.',
  objetivo:'Venda as vasilhas cheias na porta e pague o cobrador.'}
];

// Posicoes fixas da casa (mundo logico 1000x620, camera parada).
var PORTA={x:500,y:528};
var MESA={x:400,y:306};
var ORACAO={x:772,y:330};
var GUARDAR=[
 {x:145,y:196},{x:228,y:196},{x:145,y:266},{x:228,y:266},
 {x:145,y:336},{x:228,y:336},{x:145,y:406},{x:228,y:406},
 {x:145,y:476},{x:228,y:476}
];
// Vasilhas emprestadas do lado de fora, junto as casas dos vizinhos:
// ela pega 10, uma por vez, e volta para casa com cada uma.
var VASILHAS_FORA=[
 {x:150,y:430},{x:250,y:452},{x:350,y:430},{x:660,y:430},
 {x:760,y:452},{x:860,y:430},{x:180,y:528},{x:320,y:540},
 {x:700,y:540},{x:850,y:528}
];
var CORES_VASILHA=['#b5651d','#8a5a33','#c98a3a','#9c4a2f','#a8743f','#7a4a21'];

var E=null;

function el(tag,classe,texto){
 var e=document.createElement(tag);
 if(classe) e.className=classe;
 if(texto!==undefined) e.textContent=texto;
 return e;
}
function clamp(v,a,b){ return Math.max(a,Math.min(b,v)); }
function distancia(x1,y1,x2,y2){ return Math.hypot(x2-x1,y2-y1); }
function interpolar(a,b,t){ return a+(b-a)*clamp(t,0,1); }

var CSS_JV=[
'.jv-tela{position:fixed;inset:0;z-index:999;overscroll-behavior:none;background:#2b1d12;overflow:hidden;touch-action:none;font-family:Poppins,Noto Color Emoji,Segoe UI Emoji,Apple Color Emoji,Arial,sans-serif}',
'.jv-tela button,.jv-tela textarea{font-family:inherit;font-weight:600}',
'.jv-canvas{position:absolute;inset:0;display:block}',
'.jv-virar{position:absolute;inset:0;z-index:8;display:none;align-items:center;justify-content:center;text-align:center;background:#10283f;color:#fff;padding:24px;box-sizing:border-box}',
'.jv-hud{position:absolute;top:0;left:0;right:0;z-index:9;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-start;gap:6px 10px;box-sizing:border-box;padding:10px 12px;pointer-events:none;color:#fff;text-shadow:0 1px 4px rgba(0,0,0,.7)}',
'.jv-hud-esq{display:flex;flex-direction:column;gap:2px;max-width:64%;min-width:0;overflow-wrap:break-word}',
'.jv-hud-esq b{font-size:15px}.jv-hud-esq span{font-size:12.5px;line-height:1.35}',
'.jv-hud-dir{display:flex;align-items:center;gap:10px;flex:none}',
'.jv-contador{background:rgba(43,29,18,.72);border:2px solid rgba(255,217,77,.85);border-radius:999px;padding:9px 16px;font-size:15.5px;font-weight:bold;max-width:42vw;box-sizing:border-box;text-align:center;overflow-wrap:break-word;line-height:1.3}',
'#jv-pause{pointer-events:auto;width:52px;height:52px;flex:none;border-radius:50%;border:2px solid #d9a441;background:#fff;color:#0b2748;font-size:19px;font-weight:900;line-height:1;cursor:pointer;box-shadow:0 5px 14px rgba(0,0,0,.3);display:flex;align-items:center;justify-content:center;gap:5px;padding:0}',
'#jv-pause i{display:block;width:6px;height:20px;border-radius:3px;background:#0b2748}',
'.jv-pilula{pointer-events:none;display:flex;align-items:center;gap:8px;flex:none}',
'.jv-pilula-btn{pointer-events:auto;width:52px;height:52px;flex:none;border:2px solid #d9a441;background:radial-gradient(circle at 35% 28%,#1d4e7e,#0b2748 75%);color:#f5c542;border-radius:50%;display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer;box-shadow:0 5px 14px rgba(0,0,0,.3)}',
'.jv-pilula-btn.desligado{opacity:.45;filter:grayscale(.6)}',
'.jv-pilula-btn:active{filter:brightness(1.35)}',
'.jv-hud-esq{display:none!important}',
'.jv-contador{display:none!important}',


'.jv-fala{position:absolute;top:78px;left:50%;transform:translateX(-50%);z-index:3;width:max-content;max-width:min(620px,92vw);box-sizing:border-box;max-height:36vh;max-height:36dvh;overflow:auto;touch-action:pan-y;overscroll-behavior:contain;overflow-wrap:break-word;line-height:1.4;background:rgba(255,248,230,.96);color:#4a3319;border-radius:22px;padding:9px 18px;font-weight:bold;font-size:14.5px;text-align:center;box-shadow:0 6px 20px rgba(0,0,0,.3)}',
'.jv-joy{position:absolute;left:16px;bottom:16px;z-index:3;width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.16);border:2px solid rgba(255,255,255,.85);touch-action:none}',
'.jv-knob{position:absolute;left:50%;top:50%;width:58px;height:58px;border-radius:50%;background:rgba(255,255,255,.55);border:2px solid rgba(255,255,255,.9);transform:translate(-50%,-50%);pointer-events:none;will-change:transform}',
/* Botoes no novo modelo do Ministerio de Jesus (David, 28/12/2026):
   circulos desenhados azul-marinho/borda dourada a direita, principal
   grande azul embaixo; mesma geometria 132x132 do joystick. */
'.jv-botoes{position:absolute;right:16px;bottom:16px;z-index:3;width:132px;height:132px}',
'.jv-botoes button{position:absolute;border-radius:50%;border:3px solid #d9a441;background:radial-gradient(circle at 35% 28%,#1d4e7e,#0b2748 75%);color:#fff;font-family:inherit;font-weight:900;box-shadow:0 7px 18px rgba(0,0,0,.35);cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;padding:4px;touch-action:none;box-sizing:border-box;text-align:center;line-height:1.05}',
'.jv-botoes button svg{display:block;flex:none;width:20px;height:auto}',
'#jv-acao svg{width:24px}',
'.jv-botoes button .jv-btn-rotulo{display:block;max-width:100%;overflow-wrap:break-word}',
'.jv-botoes button.ativo,.jv-botoes button:active{filter:brightness(1.35)}',
'.jv-botoes button:disabled{opacity:.45;filter:grayscale(.6);cursor:default}',
'#jv-correr{right:0;top:0;width:52px;height:52px;font-size:11px}',
'#jv-ajuda{right:60px;top:27px;width:52px;height:52px;font-size:11px}',
'#jv-pular{right:65px;bottom:0;width:52px;height:52px;font-size:11px}',
'#jv-acao{right:0;bottom:0;width:73px;height:73px;font-size:13px;background:radial-gradient(circle at 35% 28%,#3d9be9,#0d5fa8 75%)}',
'.jv-dialogo{position:absolute;left:50%;top:74px;transform:translateX(-50%);z-index:6;width:min(560px,94vw);max-height:36vh;max-height:36dvh;flex-direction:column;background:rgba(20,32,54,.88);color:#eef4fb;border:1px solid rgba(255,217,77,.55);border-radius:14px;padding:10px 14px;box-sizing:border-box;box-shadow:0 10px 30px rgba(0,0,0,.4)}',
'.jv-dialogo .jv-falante{color:#ffd94d;font-weight:bold;font-size:12px;letter-spacing:1px;margin:0 0 3px;text-transform:uppercase;flex:none;overflow-wrap:break-word}',
'.jv-dialogo .jv-texto{font-size:clamp(13.5px,3.8vw,15px);line-height:1.45;margin:0;overflow:auto;min-height:0;touch-action:pan-y;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;overflow-wrap:break-word}',
'.jv-dialogo .jv-ref{color:#5b6b7a;font-size:12px;margin:4px 0 0;flex:none;overflow-wrap:break-word}',
'.jv-dialogo .jv-linha-botoes{margin-top:8px}',
'.jv-dialogo .jv-linha-botoes{justify-content:flex-end}',
'.jv-dialogo .jv-linha-botoes button{flex:0 0 auto;min-width:0;padding:7px 14px;font-size:15px;border-radius:999px}',
'.jv-painel{position:absolute;inset:0;z-index:10;display:flex;align-items:center;justify-content:center;background:rgba(5,15,28,.55);padding:16px;box-sizing:border-box}',
'.jv-caixa{background:#fff;color:#1c2733;border:1px solid rgba(20,30,45,.12);border-radius:22px;padding:20px 22px;max-width:660px;width:100%;max-height:94%;max-height:94dvh;overflow:auto;touch-action:pan-y;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;overflow-wrap:break-word;box-shadow:0 14px 40px rgba(0,0,0,.28);box-sizing:border-box}',
'.jv-caixa h3{margin:4px 0 8px;font-size:20px;color:#14181f}',
'.jv-tag{letter-spacing:2px;font-size:11.5px;font-weight:bold;color:#a87b00;margin:0}',
'.jv-ref2{color:#b9c9da;font-size:12.5px}',
'.jv-historia{font-size:15px;line-height:1.55}',
'.jv-objetivo{font-size:13px;color:#8a6500;font-weight:bold;line-height:1.5}',
'.jv-verso{font-family:Lora,Georgia,serif;background:#fdf6e0;border-left:4px solid #e8b93d;border-radius:8px;padding:12px 14px;margin:12px 0;line-height:1.65}',
'.jv-verso .ref{color:#8a6500;font-weight:bold;font-size:13px;margin:0 0 6px}',
'.jv-linha-botoes{display:flex;gap:10px;flex-wrap:wrap;margin-top:16px;flex:none}',
'.jv-linha-botoes button{flex:1;min-width:min(140px,100%);overflow-wrap:break-word;white-space:normal;border:0;border-radius:12px;padding:15px 16px;font-size:15px;font-weight:bold;cursor:pointer;color:#fff}',
'.jv-azul{background:#1a73c9}.jv-vermelho{background:#c92b3a}.jv-amarelo{background:#e8b93d;color:#3a2c00!important}.jv-preto{background:#111}.jv-verde{background:#2e8a4f}',
'.jv-caixa textarea{width:100%;box-sizing:border-box;border:1px solid rgba(20,30,45,.25);border-radius:12px;padding:10px;font-size:16px;color:#1c2733;background:#fff}',
'.jv-menu-padrao{background:linear-gradient(180deg,#0a1f3d,#123a6d)!important;color:#fff;border:1px solid rgba(232,197,106,.45);border-radius:24px;padding:22px 18px;max-width:420px;box-shadow:0 18px 44px rgba(0,0,0,.45);width:100%;max-height:100%;overflow:auto;box-sizing:border-box}',
'.jv-menu-padrao h3{font-size:19px;margin:0 0 4px;color:#fff}',
'.jv-menu-sub{color:#9db8dd;font-size:12px;font-weight:700;letter-spacing:1.6px;text-transform:uppercase;margin:0 0 12px}',
'.jv-menu-info{color:#dbeafe;font-size:13.5px;font-weight:700;line-height:1.5;margin:0 0 4px}',
'.jv-menu-info:last-of-type{margin-bottom:16px}',
'.jv-menu-padrao .jv-historia{color:#dbeafe}',
'.jv-menu-item{display:flex;align-items:center;gap:12px;width:100%;box-sizing:border-box;text-align:left;cursor:pointer;border:1.5px solid rgba(232,197,106,.45);background:rgba(255,255,255,.07);color:#fff;border-radius:16px;padding:16px;margin:0 0 10px;font-size:16px;font-weight:800}',
'.jv-menu-item svg{width:20px;height:20px;flex:none;fill:none;stroke:#f2d67e;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}',
'.jv-menu-item.destaque{background:linear-gradient(180deg,#f2d67e,#c9a13b);color:#0a1f3d;border:0}',
'.jv-menu-item.destaque svg{stroke:#0a1f3d}',
'.jv-menu-item.sair{color:#ffb4ab}.jv-menu-item.sair svg{stroke:#ffb4ab}',
'.jv-menu-item:disabled{opacity:.55;cursor:default}'
].join('\n');

function injetarCss(){
 if(document.getElementById('jogo-viuva-css')) return;
 var style=document.createElement('style');
 style.id='jogo-viuva-css';
 style.textContent=CSS_JV;
 (document.head||document.body).appendChild(style);
}

// ===== Progresso / usuario / supabase (callbacks ou globais) =====
function obterProgresso(){
 var p=null;
 if(E.callbacks.obterProgresso){
  try{ p=E.callbacks.obterProgresso(JOGO_ID); }catch(e){}
 }else if(typeof dadosJogoBiblico==='function'){
  try{ p=dadosJogoBiblico(JOGO_ID); }catch(e){}
 }
 p=p||{};
 // 1 fase fechada = 1 ponto, toda vez que ganhar (rejogar vale).
 // Recálculo inicial: fases já fechadas viram pontos; depois acumula.
 return {faseMaxima:p.faseMaxima||0,concluiu:p.concluiu||0,
  tentativas:p.tentativas||0,
  pontos:p.pontosV3?(p.pontos||0):
   ((p.concluiu||0)>0?FASES.length:
   Math.min(FASES.length,Math.max(0,p.faseMaxima||0))),pontosV3:1};
}
function salvarProgresso(p){
 E.progresso=p;
 if(E.callbacks.salvarProgresso){
  try{ E.callbacks.salvarProgresso(JOGO_ID,p); }catch(e){}
 }else if(typeof salvarJogoBiblico==='function'){
  try{ salvarJogoBiblico(JOGO_ID,p); }catch(e){}
 }
}
function obterUsuario(){
 if(E.callbacks.obterUsuario){
  try{ return E.callbacks.obterUsuario(); }catch(e){ return null; }
 }
 if(typeof contaAtual==='function'){
  try{
   var c=contaAtual();
   return c?{id:c.id||c.usuario,nome:c.nome||c.usuario,usuario:c.usuario}:null;
  }catch(e){}
 }
 return null;
}
function obterSupabase(){
 if(E.callbacks.obterSupabase){
  try{ return E.callbacks.obterSupabase(); }catch(e){ return null; }
 }
 return (typeof sb!=='undefined')?sb:null;
}

// ===== Montagem da tela =====
function iniciarJogoViuva(container,callbacks){
 callbacks=callbacks||{};
 var alvo=typeof container==='string'?document.getElementById(container):container;
 if(!alvo) return null;
 if(E) fecharInterno(false);
 injetarCss();
 var antigo=document.getElementById('jogo-viuva-tela');
 if(antigo) antigo.remove();

 E={
  callbacks:callbacks,container:alvo,modo:'cutscene',modoAntesPause:'jogando',
  fase:0,etapa:'',tempo:0,ultimoQuadro:0,raf:0,fechado:false,
  jogador:{x:360,y:410,dir:1,passo:0,andando:false,ajoelhada:false},
  filhos:[{x:292,y:348,dir:1},{x:452,y:348,dir:-1}],
  cobrador:{x:PORTA.x,y:612,visivel:false,dir:-1},
  eliseu:{x:680,y:486,visivel:false,dir:-1},cena:'casa',posicaoCena:null,
  vizinho:{x:PORTA.x-64,y:548,visivel:false},
  carregando:null,guardadas:0,cheias:0,vendidas:0,moedas:0,
  ajuda:null,pegadas:[],proximoFilho:0,
  entregaPronta:false,entregaTimer:0,portaAberta:true,orou:false,
  enchendo:0,nivelAtual:0,derramando:false,dividaPaga:false,
  joy:{x:0,y:0,ativo:false,id:null},teclas:{},
  acaoSegurando:false,cutscene:null,falaAte:0,progresso:null,
  reduzido:!!(window.matchMedia&&
   window.matchMedia('(prefers-reduced-motion: reduce)').matches),
  ouvintes:[]
 };
 E.progresso=obterProgresso();
 var faseInicial=callbacks.faseInicial;
 if(typeof faseInicial!=='number'||isNaN(faseInicial)){
  faseInicial=E.progresso.concluiu>0?0:
   Math.min(E.progresso.faseMaxima,FASES.length-1);
 }
 E.fase=clamp(Math.floor(faseInicial),0,FASES.length-1);

 montarOverlay();
 ligarEntradas();
 tentarDeitado();
 redimensionar();
 // volta do snapshot sem toque: a rotacao assenta depois; confere
 // de novo para o botao de deitar aparecer se ficar em pe
 setTimeout(redimensionar,150); setTimeout(redimensionar,600);
 setTimeout(redimensionar,1400);
 if(callbacks.restaurarEstado){
  prepararFase(E.fase,false);
  restaurarEstadoViuva(callbacks.restaurarEstado);
 }else prepararFase(E.fase,true);
 E.ultimoQuadro=(window.performance&&performance.now)?performance.now():Date.now();
 E.raf=requestAnimationFrame(quadro);
 return {fechar:function(){ fecharInterno(true); },
         estado:function(){ return E; }};
}


// Topo no novo modelo do Ministerio de Jesus (David, 28/12/2026):
// pause apenas (circulo branco ❚❚ borda dourada) e microfone +
// play do louvor em circulos azul-marinho/dourado, icone desenhado.
var ICONE_MIC_LINHA='<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3"/></svg>';
var ICONE_PLAY_LINHA='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>';
var ICONE_PAUSA_LINHA='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M8 5v14M16 5v14"/></svg>';
// Icones desenhados dos botoes: Correr/Pular reaproveitados do
// Ministerio de Jesus; Ajuda (filhos) e Acao (vasilha de azeite)
// desenhados no mesmo traco, sem emoji.
var ICONE_CORRER_JV='<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="15" cy="4" r="1.8" fill="#fff" stroke="none"/><path d="M13 7l-3 3 2 3-2 6M10 10l-4 2M12 13l4 2 1 5M10 19l-4 1"/></svg>';
var ICONE_PULAR_JV='<svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 8h-4.5v9h-5v-9H5z" fill="#fff"/></svg>';
var ICONE_AJUDA_JV='<svg width="34" height="28" viewBox="0 0 34 28" aria-hidden="true"><circle cx="11" cy="6" r="4" fill="#f2c79b"/><path d="M4 26v-6a7 7 0 0 1 14 0v6z" fill="#3d9be9"/><circle cx="24" cy="8" r="3.4" fill="#e8b184"/><path d="M18.5 26v-5a5.5 5.5 0 0 1 11 0v5z" fill="#f5c542"/></svg>';
var ICONE_ACAO_JV='<svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true"><path d="M12 3h10l-1.6 4.6C24.6 9.8 27 13.4 27 18a10 10 0 1 1-20 0c0-4.6 2.4-8.2 6.6-10.4z" fill="#fff"/><path d="M17 13.5c2.4 3.2 3.6 5.4 3.6 7.4a3.6 3.6 0 1 1-7.2 0c0-2 1.2-4.2 3.6-7.4z" fill="#f5b921"/></svg>';
function pilulaTopo(micFn,micRotulo,playFn){
 var pil=el('div','jv-pilula');
 var mic=el('button','jv-pilula-btn'); mic.type='button'; mic.id='jv-mic-topo';
 mic.setAttribute('aria-label',micRotulo); mic.title=micRotulo;
 mic.innerHTML=ICONE_MIC_LINHA; mic.onclick=function(){ micFn(mic); };
 var play=el('button','jv-pilula-btn'); play.type='button'; play.id='jv-play-topo';
 play.setAttribute('aria-label','Pausar ou retomar o louvor');
 play.title='Louvor: pausar ou retomar';
 function pintar(){
  var est=null;
  try{ est=window.RC_MIDIA?window.RC_MIDIA.estadoAtual():null; }catch(e){}
  play.innerHTML=est&&est.tocando?ICONE_PAUSA_LINHA:ICONE_PLAY_LINHA;
 }
 pintar();
 play.onclick=function(){
  if(playFn){ playFn(); return; }
  try{ if(window.RC_MIDIA) window.RC_MIDIA.alternarPausa(); }catch(e){}
  setTimeout(pintar,350);
 };
 pil.append(mic,play);
 return pil;
}
function alternarNarradorTopo(btn){
 try{ localStorage.setItem('rc_narrador_jogos',narradorLigado()?'0':'1'); }
 catch(e){}
 if(!narradorLigado()) pararVozCutscene();
 pintarMicNarrador(btn);
}
function pintarMicNarrador(btn){
 if(!btn) return;
 btn.classList.toggle('desligado',!narradorLigado());
 btn.setAttribute('aria-pressed',narradorLigado()?'true':'false');
}

function montarOverlay(){
 var tela=el('div','jv-tela'); tela.id='jogo-viuva-tela';
 var canvas=document.createElement('canvas');
 canvas.className='jv-canvas'; canvas.id='jv-canvas';
 canvas.setAttribute('aria-label','Casa da viúva: ande com o joystick e use o botão de ação');
 tela.appendChild(canvas);

 var hud=el('div','jv-hud'); hud.id='jv-hud';
 var esq=el('div','jv-hud-esq');
 var tituloHud=el('b','',TITULO); tituloHud.id='jv-hud-titulo';
 var objetivoHud=el('span',''); objetivoHud.id='jv-hud-objetivo';
 esq.append(tituloHud,objetivoHud);
 var dir=el('div','jv-hud-dir');
 var contador=el('span','jv-contador','0/'+TOTAL_VASILHAS);
 contador.id='jv-contador';
 var pause=el('button',''); pause.id='jv-pause'; pause.type='button';
 pause.innerHTML='<i></i><i></i>';
 pause.setAttribute('aria-label','Pausar'); pause.title='Pausar';
 pause.onclick=function(){
  if(E&&E.modo!=='pause'&&E.modo!=='aviso'&&E.modo!=='painel')
   abrirPause();
 };
 var pilula=pilulaTopo(alternarNarradorTopo,'Narrador: ligar ou desligar a voz');
 pintarMicNarrador(pilula.firstChild);
 dir.append(contador,pilula,pause);
 hud.append(esq,dir);
 tela.appendChild(hud);

 var fala=el('div','jv-fala'); fala.id='jv-fala'; fala.style.display='none';
 tela.appendChild(fala);

 var joy=el('div','jv-joy'); joy.id='jv-joy';
 joy.setAttribute('aria-label','Joystick para andar pela casa');
 var knob=el('div','jv-knob'); knob.id='jv-knob';
 joy.appendChild(knob);
 tela.appendChild(joy);

 var botoes=el('div','jv-botoes'); botoes.id='jv-botoes';
 var acao=el('button',''); acao.id='jv-acao'; acao.type='button';
 acao.innerHTML=ICONE_ACAO_JV+'<span class="jv-btn-rotulo">Ação</span>';
 acao.setAttribute('aria-label','Ação');
 var ajuda=el('button',''); ajuda.id='jv-ajuda';
 ajuda.innerHTML=ICONE_AJUDA_JV+'<span class="jv-btn-rotulo">Ajuda</span>';
 ajuda.type='button'; ajuda.style.display='none';
 ajuda.setAttribute('aria-label','Pedir ajuda aos filhos para buscar uma vasilha');
 ajuda.title='Pedir ajuda aos filhos';
 ajuda.onclick=function(){ pedirAjudaFilhos(); };
 var correr=el('button',''); correr.id='jv-correr'; correr.type='button';
 correr.innerHTML=ICONE_CORRER_JV+'<span class="jv-btn-rotulo">Correr</span>';
 correr.setAttribute('aria-label','Correr');
 function ligarCorrerViuva(e){ e.preventDefault();
  try{ correr.setPointerCapture(e.pointerId); }catch(err){}
  if(E){ E.correndo=true; correr.classList.add('ativo'); } }
 function desligarCorrerViuva(){ if(E) E.correndo=false; correr.classList.remove('ativo'); }
 correr.addEventListener('pointerdown',ligarCorrerViuva);
 correr.addEventListener('pointerup',desligarCorrerViuva);
 correr.addEventListener('pointercancel',desligarCorrerViuva);
 correr.addEventListener('lostpointercapture',desligarCorrerViuva);
 correr.addEventListener('pointerleave',desligarCorrerViuva);
 var pular=el('button',''); pular.id='jv-pular'; pular.type='button';
 pular.innerHTML=ICONE_PULAR_JV+'<span class="jv-btn-rotulo">Pular</span>';
 pular.setAttribute('aria-label','Pular');
 pular.addEventListener('pointerdown',function(e){
  e.preventDefault(); pularViuva(); });
 botoes.append(ajuda,correr,pular,acao);
 tela.appendChild(botoes);

 var dialogo=el('div','jv-dialogo'); dialogo.id='jv-dialogo';
 dialogo.style.display='none';
 tela.appendChild(dialogo);

 var painel=el('div','jv-painel'); painel.id='jv-painel';
 painel.style.display='none';
 tela.appendChild(painel);

 var virar=el('div','jv-virar'); virar.id='jv-virar';
 virar.innerHTML='<div><button type="button" style="font:inherit;font-weight:800;font-size:19px;color:#10283f;background:linear-gradient(180deg,#ffe27a,#f5c542);border:0;border-radius:999px;padding:16px 26px;box-shadow:0 8px 24px rgba(0,0,0,.35)">Toque para voltar deitado</button><p style="margin:14px 0 0">Este jogo joga com o celular de lado.</p></div>';
 virar.onclick=function(){ tentarDeitado(); };
 tela.appendChild(virar);

 document.body.appendChild(tela);
 E.tela=tela; E.canvas=canvas;
 try{ E.ctx=canvas.getContext('2d'); }catch(e){ E.ctx=null; }
}

function ouvir(alvo,tipo,fn,opcoes){
 alvo.addEventListener(tipo,fn,opcoes);
 E.ouvintes.push([alvo,tipo,fn,opcoes]);
}
function ligarEntradas(){
 var joy=document.getElementById('jv-joy');
 var knob=document.getElementById('jv-knob');
 // Joystick fluido (David, 28/12/2026): centro lido 1 vez no toque
 // (sem medir a tela a cada movimento = sem travar no A12), zona
 // morta 0,12 reescalada (sai do centro devagar, sem pulo).
 var joyCentro=null;
 function moverJoy(ev){
  if(!joyCentro){ var r=joy.getBoundingClientRect();
   joyCentro={cx:r.left+r.width/2,cy:r.top+r.height/2,max:r.width/2-8}; }
  var dx=ev.clientX-joyCentro.cx, dy=ev.clientY-joyCentro.cy, max=joyCentro.max;
  var d=Math.hypot(dx,dy);
  if(d>max){ dx=dx/d*max; dy=dy/d*max; d=max; }
  var mag=max?d/max:0, suave=mag<0.12?0:(mag-0.12)/0.88;
  E.joy.x=d?dx/d*suave:0; E.joy.y=d?dy/d*suave:0;
  knob.style.transform='translate(calc(-50% + '+dx+'px),calc(-50% + '+dy+'px))';
 }
 ouvir(joy,'pointerdown',function(ev){
  ev.preventDefault();
  if(E.joy.ativo) return; joyCentro=null; E.joy.ativo=true; E.joy.id=ev.pointerId;
  try{ joy.setPointerCapture(ev.pointerId); }catch(e){}
  moverJoy(ev);
 });
 ouvir(joy,'pointermove',function(ev){
  if(E.joy.ativo&&ev.pointerId===E.joy.id) moverJoy(ev);
 });
 function soltarJoy(ev){
  if(ev.pointerId!==E.joy.id) return;
  E.joy.ativo=false; E.joy.id=null; E.joy.x=0; E.joy.y=0; joyCentro=null;
  knob.style.transform='translate(-50%,-50%)';
 }
 ouvir(joy,'pointerup',soltarJoy);
 ouvir(joy,'lostpointercapture',soltarJoy);
 ouvir(window,'pointerup',soltarJoy);
 ouvir(window,'pointercancel',soltarJoy);
 ouvir(window,'blur',function(){soltarJoy({pointerId:E.joy.id});});
 ouvir(document,'visibilitychange',function(){ if(document.hidden) soltarJoy({pointerId:E.joy.id}); });
 ouvir(joy,'pointercancel',soltarJoy);

 var acao=document.getElementById('jv-acao');
 ouvir(acao,'pointerdown',function(ev){
  ev.preventDefault(); apertarAcao();
 });
 function soltarAcao(){ E.acaoSegurando=false; }
 ouvir(acao,'pointerup',soltarAcao);
 ouvir(acao,'pointerleave',soltarAcao);
 ouvir(acao,'pointercancel',soltarAcao);

 ouvir(window,'resize',redimensionar);
 ouvir(window,'orientationchange',function(){setTimeout(redimensionar,120);setTimeout(redimensionar,500);});
 ouvir(document,'fullscreenchange',function(){setTimeout(redimensionar,120);setTimeout(redimensionar,500);});
 ouvir(document,'visibilitychange',function(){
  if(document.hidden){ pararVozCutscene(); salvarSnapshotViuva(); }
  else{ setTimeout(redimensionar,120); setTimeout(redimensionar,600); }
 });
 ouvir(window,'pagehide',function(){ salvarSnapshotViuva(); });
 ouvir(document,'keydown',function(ev){
  var alvo=ev.target;
  if(alvo&&(['INPUT','TEXTAREA','SELECT'].indexOf(alvo.tagName)>=0||
   alvo.isContentEditable)) return;
  var k=ev.key.toLowerCase();
  if(['arrowleft','arrowright','arrowup','arrowdown',' '].indexOf(k)>=0)
   ev.preventDefault();
  if(k==='escape'||k==='p'){
   if(E.modo==='pause') voltarDoPause();
   else if(E.modo!=='aviso'&&E.modo!=='painel') abrirPause();
   return;
  }
  E.teclas[k]=true;
  if((k==='e'||k===' ')&&!ev.repeat) apertarAcao();
  if(k==='h'&&!ev.repeat) pedirAjudaFilhos();
 });
 ouvir(document,'keyup',function(ev){
  var k=ev.key.toLowerCase();
  E.teclas[k]=false;
  if(k==='e'||k===' ') E.acaoSegurando=false;
 });
}
// SEGREDO (David, 28/12/2026): sair e voltar restaura o jogo
// SEM toque, e o Chrome so aceita tela cheia + travar deitado
// com gesto do usuario (ativacao transitoria). Sem gesto, o
// requestFullscreen e recusado, o lock nao pega e a tela fica
// em pe com o aviso de virar. Por isso o aviso e um BOTAO:
// o toque nele e o gesto que libera fullscreen e, na promessa
// dele (nunca em setTimeout solto), o lock landscape.
function tentarDeitado(){
 var tela=document.getElementById('jogo-viuva-tela');
 function travar(){
  try{ if(screen.orientation&&screen.orientation.lock)
   screen.orientation.lock('landscape').catch(function(){}); }catch(e){}
  setTimeout(redimensionar,180); setTimeout(redimensionar,650);
 }
 try{
  var prom=!document.fullscreenElement&&tela&&
   tela.requestFullscreen&&tela.requestFullscreen();
  if(prom&&prom.then) prom.then(travar).catch(function(){});
  else travar();
 }catch(e){}
}
function redimensionar(){
 if(!E||!E.canvas) return;
 E._modoDesenhado=null;
 var dpr=Math.min(((window.matchMedia&&window.matchMedia('(pointer:coarse)').matches&&Math.min(window.innerWidth,window.innerHeight)<600))?1:1.5,window.devicePixelRatio||1);
 var vv=window.visualViewport; E.largura=Math.round((vv&&vv.width)||window.innerWidth||360); E.altura=Math.round((vv&&vv.height)||window.innerHeight||640);
 E.canvas.width=Math.round(E.largura*dpr);
 E.canvas.height=Math.round(E.altura*dpr);
 E.canvas.style.width=E.largura+'px';
 E.canvas.style.height=E.altura+'px';
 E.dpr=dpr;
 // A casa inteira cabe na tela: sem camera andando, sem mapa grande.
 var virar=document.getElementById('jv-virar');
 if(virar) virar.style.display=
  (E.largura<E.altura&&E.largura<900)?'flex':'none';
 E.escala=Math.min(E.largura/1000,E.altura/620); if(!isFinite(E.escala)||E.escala<=0)E.escala=0.36;
 E.ox=(E.largura-1000*E.escala)/2;
 E.oy=(E.altura-620*E.escala)/2;
}

// ===== Fases e cutscenes (tudo dentro da casa) =====
function prepararFase(indice,comCutscene){
 E.fase=indice;
 E.jogador={x:360,y:410,dir:1,passo:0,andando:false,ajoelhada:false};
 E.filhos=[{x:292,y:348,dir:1},{x:452,y:348,dir:-1}];
 E.cobrador={x:PORTA.x,y:612,visivel:false,dir:-1};
 E.eliseu={x:680,y:486,visivel:false,dir:-1};
 E.cena='casa'; E.posicaoCena=null;
 E.vizinho={x:PORTA.x-64,y:548,visivel:false};
 E.carregando=null; E.acaoSegurando=false; E.derramando=false;
 E.ajuda=null; E.pegadas=[]; E.proximoFilho=0;
 E.nivelAtual=0; E.enchendo=0;
 if(indice===0){
  E.guardadas=0; E.cheias=0; E.vendidas=0; E.moedas=0;
  E.portaAberta=true; E.orou=false; E.dividaPaga=false;
  E.etapa='orar'; E.entregaPronta=false; E.entregaTimer=0;
 }else if(indice===1){
  E.guardadas=TOTAL_VASILHAS; E.cheias=0; E.vendidas=0;
  E.portaAberta=true; E.orou=true;
  E.etapa='fechar-porta'; E.entregaPronta=false;
 }else{
  E.guardadas=TOTAL_VASILHAS; E.cheias=TOTAL_VASILHAS; E.vendidas=0;
  E.moedas=0; E.portaAberta=true; E.orou=true; E.dividaPaga=false;
  E.etapa='pegar-cheia'; E.entregaPronta=false;
  E.cobrador.visivel=true; E.cobrador.x=PORTA.x+74; E.cobrador.y=548;
  E.vizinho.visivel=true; E.vizinho.x=PORTA.x-74; E.vizinho.y=548;
 }
 atualizarHud(true);
 if(comCutscene) iniciarCutscene(cutsceneDaFase(indice),function(){
  definirModo('jogando');
 });
 else definirModo('jogando');
}

function cutsceneDaFase(indice){
 if(indice===0) return [{apresenta:true,falante:FASES[indice].titulo,ref:FASES[indice].ref,texto:FASES[indice].historia},
  {id:'casa',falante:'Na casa da viúva',ref:'2 Reis 4:1',
   texto:'O marido morreu e a dívida ficou. Na casa, só a viúva, os dois filhos — e uma botija de azeite.'},
  {id:'cobrador-entra',falante:'Toc, toc...',ref:'2 Reis 4:1',
   texto:'Alguém bate à porta. É o credor, vindo cobrar o que o marido devia.'},
  {id:'cobrador-cobra',falante:'O credor',ref:'2 Reis 4:1',
   texto:'"A dívida venceu. Se não pagar, levarei os seus dois filhos para serem servos."'},
  {id:'viuva-responde',falante:'A viúva',ref:'2 Reis 4:1',
   texto:'"Meu marido temia ao Senhor, e o credor veio para levar os meus dois filhos para serem servos. E eu não tenho nada em casa, senão uma botija de azeite."'},
  {id:'cobrador-sai',falante:'O credor sai',ref:'2 Reis 4:1',
   texto:'O credor vai embora, mas a ameaça fica. Antes de sair para clamar a Eliseu, a viúva vai orar no quarto.'},
  {id:'filho-medo',falante:'O filho mais novo',ref:'2 Reis 4:1',
   texto:'"Mãe, ele vai levar a gente embora?"'},
  {id:'viuva-fe',falante:'A viúva',ref:'2 Reis 4:1',
   texto:'"Não, meu filho. O Senhor, a quem o pai de vocês servia, não vai nos desamparar."'},
  {id:'ir-orar',falante:'A viúva',ref:'Salmos 62:8',
   texto:'"Derramai perante ele o vosso coração; Deus é o nosso refúgio." Ande pela casa até o quarto e ore.'}
 ];
 if(indice===1) return [{apresenta:true,falante:FASES[indice].titulo,ref:FASES[indice].ref,texto:FASES[indice].historia},
  {id:'vasilhas-prontas',falante:'Dentro de casa',ref:'2 Reis 4:5',
   texto:'As vasilhas emprestadas estão guardadas na sala e os filhos ajudam a mãe. Agora feche a porta, como Eliseu ordenou, e derrame.'},
  {id:'filho-vasilhas',falante:'O filho mais velho',ref:'2 Reis 4:5',
   texto:'"Mãe, a gente traz as vasilhas pra senhora. Pode derramar!"'},
  {id:'filho-novo-vasilhas',falante:'O filho mais novo',ref:'2 Reis 4:5',
   texto:'"Eu também ajudo, mãe! Não vou deixar o credor levar a gente."'}
 ];
 return [{apresenta:true,falante:FASES[indice].titulo,ref:FASES[indice].ref,texto:FASES[indice].historia},
  {id:'vender',falante:'A palavra de Eliseu',ref:'2 Reis 4:7',
   texto:'"Vai, vende o azeite, e paga a tua dívida; e tu e teus filhos vivei do resto." O comprador e o credor esperam junto à porta.'}
 ];
}

// Voz do aparelho lendo a fala do balao, se houver e o alarido
// estiver ligado. Cuidados para nao cortar/repetir/trocar a fala:
// - limpa reticencias/travessao/referencia entre parenteses;
// - quebra em frases curtas enfileiradas (fala longa numa utterance
//   so e cortada no meio por alguns navegadores);
// - cancela a fala anterior e espera um instante antes de falar
//   (cancel+speak no mesmo instante derruba a fala nova no Android);
// - um token invalida falas velhas: avancar/pular/fechar nao deixa
//   a fala anterior voltar nem comecar atrasada;
// - prefere voz pt-BR (a primeira voz pt da lista pode ser pt-PT);
// - parar so cancela se quem esta falando e este jogo (nao corta
//   uma leitura comecada fora dele).
// Narrador dos jogos: interruptor no pause, lembrado no aparelho.
// Desligado, a voz cala mas o texto continua no balao.
function narradorLigado(){
 try{ return localStorage.getItem('rc_narrador_jogos')!=='0'; }
 catch(e){ return true; }
}
function botaoNarrador(){
 var b=el('button','',''); b.type='button';
 b.style.cssText='width:100%;border:0;border-radius:12px;padding:13px 16px;'+
  'font-size:15.5px;font-weight:bold;cursor:pointer;color:#123a5c;'+
  'background:#e8f2fb;margin-top:12px';
 function rotulo(){
  b.textContent=narradorLigado()
   ?'Narrador: ligado (toque para desligar)'
   :'Narrador: desligado (o texto continua no balão)';
 }
 rotulo();
 b.onclick=function(){
  try{ localStorage.setItem('rc_narrador_jogos',narradorLigado()?'0':'1'); }
  catch(e){}
  if(!narradorLigado()) pararVozCutscene();
  rotulo();
 };
 return b;
}
var vozTokenCutscene=0, vozAtivaCutscene=false;

// ===== Voz de homem gravada nas cutscenes (pedido do David) =====
// Narrador = amostra 3 (grave ressonante); Davi/personagens =
// amostra 1 (grave e calma), tom ajustado na reproducao. LEVE:
// mp3 mono 24 kbps (~25 KB/fala) em arquivos por grupo de fases
// (vozes-*.js, base64 porque a publicacao aceita so texto); so o
// arquivo da fala atual entra na memoria e o anterior e liberado.
// Nada baixa ao abrir o jogo. Se o audio falhar, cai para a voz
// do aparelho (falarCutsceneAparelho). Narrador/alarido desligado
// = silencio, texto continua no balao.
var VOZES_GRAVADAS={"O marido morreu e a dívida ficou. Na casa, só a viúva, os dois filhos, e uma botija de azeite.":["vozes-viuva-1","viuva-1",1],"Alguém bate à porta. É o credor, vindo cobrar o que o marido devia.":["vozes-viuva-1","viuva-2",1],"A dívida venceu. Se não pagar, levarei os seus dois filhos para serem servos.":["vozes-viuva-1","viuva-3",1],"Meu marido temia ao Senhor, e o credor veio para levar os meus dois filhos para serem servos. E eu não tenho nada em casa, senão uma botija de azeite.":["vozes-viuva-1","viuva-4",1.07],"O credor vai embora, mas a ameaça fica. Antes de sair para clamar a Eliseu, a viúva vai orar no quarto.":["vozes-viuva-1","viuva-5",1],"Derramai perante ele o vosso coração. Deus é o nosso refúgio. Ande pela casa até o quarto e ore.":["vozes-viuva-1","viuva-6",1.07],"As vasilhas emprestadas estão guardadas na sala e os filhos ajudam a mãe. Agora feche a porta, como Eliseu ordenou, e derrame.":["vozes-viuva-2","viuva-7",1],"Vai, vende o azeite, e paga a tua dívida. e tu e teus filhos vivei do resto. O comprador e o credor esperam junto à porta.":["vozes-viuva-2","viuva-8",1],"A viúva se ajoelha no quarto e derrama o coração diante de Deus: a dívida, os filhos e a botija quase vazia.":["vozes-viuva-1","viuva-9",1],"Ela se levanta em paz. Agora vai sair de casa e clamar ao profeta Eliseu.":["vozes-viuva-1","viuva-10",1.07],"A viúva sai de casa e encontra o profeta Eliseu. Ela clama a ele, contando tudo.":["vozes-viuva-1","viuva-11",1],"Que te hei de fazer? Dize-me que é o que tens em casa.":["vozes-viuva-1","viuva-12",1],"A tua serva não tem nada em casa, senão uma botija de azeite.":["vozes-viuva-1","viuva-13",1.07],"Vai, pede emprestadas vasilhas a todos os teus vizinhos, vasilhas vazias, não poucas. Depois entra, fecha a porta sobre ti e sobre teus filhos, e derrama o azeite em todas aquelas vasilhas.":["vozes-viuva-1","viuva-14",1],"Ela volta com a palavra do profeta e vai de vizinho em vizinho: são 10 vasilhas vazias para pegar e levar para casa.":["vozes-viuva-1","viuva-15",1],"Ela fecha a porta sobre si e sobre os filhos. O filho traz uma vasilha, e ela começa a derramar da botija, e o azeite não acaba.":["vozes-viuva-2","viuva-16",1],"Traz-me ainda uma vasilha. Uma enche, outra vem, outra enche, o azeite continua correndo da botija pequena.":["vozes-viuva-2","viuva-17",1],"Traz-me ainda uma vasilha., Não há mais vasilha nenhuma. Então o azeite parou. As 10 vasilhas estão cheias!":["vozes-viuva-2","viuva-18",1],"A viúva entrega o valor ao credor, junto à porta. Os filhos estão livres, ninguém vai levá-los.":["vozes-viuva-2","viuva-19",1],"Paga a tua dívida. e tu e teus filhos vivei do resto. Sobrou azeite para viver.":["vozes-viuva-2","viuva-20",1]};
var audioGravado=null, arquivoVozAtual=null, carregandoVoz=null;
function limparTextoVoz(texto){
 return String(texto||'')
  .replace(/\s*\([^)]*\)\s*$/,'')
  .replace(/["\u201c\u201d\u00ab\u00bb]/g,'')
  .replace(/\ud83d\udc40\s*/g,'')
  .replace(/\.\.\./g,'. ').replace(/\u2026/g,'. ')
  .replace(/\s*[\u2014\u2013]\s*/g,', ')
  .replace(/;/g,'.')
  .replace(/\s+/g,' ').trim();
}
function liberarVozesGravadas(manterArquivo){
 if(!window.VOZES_CUTSCENE) return;
 Object.keys(window.VOZES_CUTSCENE).forEach(function(k){
  var entrada=null;
  for(var t in VOZES_GRAVADAS)
   if(VOZES_GRAVADAS[t][1]===k) entrada=VOZES_GRAVADAS[t];
  if(!entrada||entrada[0]!==manterArquivo)
   delete window.VOZES_CUTSCENE[k];
 });
 if(arquivoVozAtual!==manterArquivo) arquivoVozAtual=null;
}
function pararAudioGravado(){
 if(audioGravado){
  try{ audioGravado.pause(); audioGravado.removeAttribute('src');
   audioGravado.load(); }catch(e){}
  audioGravado=null;
 }
}
function carregarArquivoVoz(arquivo){
 if(arquivoVozAtual===arquivo&&window.VOZES_CUTSCENE)
  return Promise.resolve(true);
 if(carregandoVoz&&carregandoVoz.arquivo===arquivo)
  return carregandoVoz.promessa;
 liberarVozesGravadas(arquivo); // grupo anterior sai da memoria
 var promessa=new Promise(function(resolve){
  var sc=document.createElement('script');
  sc.src=arquivo+'.js?v='+(window.VERSAO_ARQUIVOS_JOGOS||137);
  sc.onload=function(){ arquivoVozAtual=arquivo; resolve(true); };
  sc.onerror=function(){ resolve(false); };
  document.head.appendChild(sc);
 }).then(function(ok){
  if(carregandoVoz&&carregandoVoz.arquivo===arquivo) carregandoVoz=null;
  return ok;
 });
 carregandoVoz={arquivo:arquivo,promessa:promessa};
 return promessa;
}
function falarCutscene(texto,quem){
 try{
  if(!texto) return;
  if(typeof alaridoLigado==='function'&&!alaridoLigado()) return;
  if(!narradorLigado()) return;
  var limpo=limparTextoVoz(texto);
  // Personagem falando = voz propria no aparelho (a gravada e uma
  // voz so); narrador segue a voz suave da matriz.
  if(perfilVoz(quem).personagem){
   falarCutsceneAparelho(texto,quem); return;
  }
  var entrada=VOZES_GRAVADAS[limpo];
  if(!entrada||typeof Audio==='undefined'){
   falarCutsceneAparelho(texto,quem); return;
  }
  pararVozCutscene(); // para fala anterior (audio e aparelho)
  var meuToken=++vozTokenCutscene;
  vozAtivaCutscene=true;
  var comecou=false, caiu=false;
  var espera=setTimeout(function(){ reserva(); },8000);
  function reserva(){
   if(caiu||comecou||meuToken!==vozTokenCutscene) return;
   caiu=true; clearTimeout(espera); pararAudioGravado();
   vozAtivaCutscene=false;
   falarCutsceneAparelho(texto,quem);
  }
  carregarArquivoVoz(entrada[0]).then(function(ok){
   if(meuToken!==vozTokenCutscene){ clearTimeout(espera); return; }
   var b64=ok&&window.VOZES_CUTSCENE&&window.VOZES_CUTSCENE[entrada[1]];
   if(!b64){ reserva(); return; }
   try{
    var bin=atob(b64), bytes=new Uint8Array(bin.length);
    for(var i=0;i<bin.length;i++) bytes[i]=bin.charCodeAt(i);
    var url=URL.createObjectURL(new Blob([bytes],{type:'audio/mpeg'}));
    var audio=new Audio(url);
    audioGravado=audio;
    audio.playbackRate=entrada[2]||1;
    try{ audio.preservesPitch=false; }catch(e){}
    audio.addEventListener('playing',function(){
     comecou=true; clearTimeout(espera); });
    audio.addEventListener('ended',function(){
     clearTimeout(espera);
     try{ URL.revokeObjectURL(url); }catch(e){}
     if(audioGravado===audio) audioGravado=null;
     if(meuToken===vozTokenCutscene) vozAtivaCutscene=false;
    });
    audio.addEventListener('error',function(){
     try{ URL.revokeObjectURL(url); }catch(e){}
     reserva();
    });
    var p=audio.play();
    if(p&&p.catch) p.catch(function(){ if(!comecou) reserva(); });
   }catch(e){ reserva(); }
  });
 }catch(e){ try{ falarCutsceneAparelho(texto,quem); }catch(e2){} }
}
// Perfis de voz aprovados por David ouvindo as amostras
// (28/12/2026): narrador suave da matriz (rate 0.9, pitch 0.94,
// Francisca/Luciana/Maria/Fernanda) e cada personagem com a sua:
// viuva feminina quente e profunda, profeta Eliseu masculino
// grave e caloroso, filhos jovens e animados, credor grave e
// rouco, comprador comum. Parece 3-4 narradores, nao um so.
function perfilVoz(quem){
 var q=String(quem||'').toLowerCase();
 // Voz crianca colocada (David): cada menino com a sua, bem
 // diferente da narradora e da mae — mais novo mais agudo.
 if(/filho mais novo|menino mais novo/.test(q))
  return {personagem:1,rate:1.08,pitch:1.58,feminina:1};
 if(/filho|menino|criança|crianca/.test(q))
  return {personagem:1,rate:1.02,pitch:1.3,feminina:1};
 if(/viúva|viuva/.test(q)&&!/casa|levanta/.test(q))
  return {personagem:1,rate:0.88,pitch:0.98,feminina:1};
 if(/credor|cobrador/.test(q)&&!/sai/.test(q))
  return {personagem:1,rate:0.84,pitch:0.62,masculina:1};
 if(/eliseu/.test(q)&&!/palavra/.test(q))
  return {personagem:1,rate:0.84,pitch:0.76,masculina:1};
 if(/comprador|vizinho/.test(q))
  return {personagem:1,rate:0.95,pitch:0.9,masculina:1};
 return {personagem:0,rate:0.9,pitch:0.94,feminina:1}; // narrador matriz
}
function falarCutsceneAparelho(texto,quem){
 try{
  if(!('speechSynthesis' in window)||!texto) return;
  if(typeof alaridoLigado==='function'&&!alaridoLigado()) return;
  if(!narradorLigado()) return; // texto continua no balao
  var limpo=String(texto)
   .replace(/["“”«»]/g,'')
   .replace(/\s*\([^)]*\)\s*$/,'')
   .replace(/\.\.\./g,'. ')
   .replace(/\s*[\u2014\u2013]\s*/g,', ')
   .replace(/\s+/g,' ').trim();
  if(!limpo) return;
  var frases=limpo.match(/[^.!?;]+[.!?;]*/g)||[limpo];
  var partes=[];
  frases.forEach(function(frase){
   frase=frase.trim();
   while(frase.length>90){
    var corte=frase.lastIndexOf(',',90);
    if(corte<35) corte=frase.lastIndexOf(' ',90);
    if(corte<35) corte=90;
    partes.push(frase.slice(0,corte+1).trim());
    frase=frase.slice(corte+1).trim();
   }
   if(frase) partes.push(frase);
  });
  var meuToken=++vozTokenCutscene;
  vozAtivaCutscene=true;
  try{ window.speechSynthesis.getVoices(); }catch(e){}
  window.speechSynthesis.cancel();
  setTimeout(function(){
   if(meuToken!==vozTokenCutscene) return; // avancou/pulou: nao fala
   try{
    if(window.speechSynthesis.paused) window.speechSynthesis.resume();
    var vozes=window.speechSynthesis.getVoices()||[];
    // prefere voz natural pt-BR do aparelho (Google/Microsoft/nomes
    // conhecidos); senao a primeira pt-BR, senao qualquer pt
    var perfil=perfilVoz(quem);
    var voz=null,i,pontos=-1;
    for(i=0;i<vozes.length;i++){
     if(!/^pt/i.test(vozes[i].lang||'')) continue;
     var nome=vozes[i].name||'';
     var p=/^pt[-_]BR$/i.test(vozes[i].lang||'')?2:0;
     if(/natural|google|microsoft/i.test(nome)) p+=2;
     if(perfil.feminina&&
        /francisca|luciana|maria|fernanda|camila|vitoria|vitória/i.test(nome)) p+=4;
     if(perfil.masculina&&
        /ant[oô]nio|daniel|ricardo|felipe|thiago|jo[aã]o/i.test(nome)) p+=4;
     if(p>pontos){ pontos=p; voz=vozes[i]; }
    }
    partes.forEach(function(parte,indice){
     var u=new SpeechSynthesisUtterance(parte);
     u.lang='pt-BR'; u.rate=perfil.rate; u.pitch=perfil.pitch; u.volume=1;
     if(voz) u.voice=voz;
     if(indice===partes.length-1){
      u.onend=u.onerror=function(){
       if(meuToken===vozTokenCutscene) vozAtivaCutscene=false;
      };
     }
     window.speechSynthesis.speak(u);
    });
   }catch(e){ if(meuToken===vozTokenCutscene) vozAtivaCutscene=false; }
  },70);
 }catch(e){}
}
function pararVozCutscene(){
 vozTokenCutscene++;
 pararAudioGravado();
 if(!vozAtivaCutscene) return;
 vozAtivaCutscene=false;
 try{
  if('speechSynthesis' in window) window.speechSynthesis.cancel();
 }catch(e){}
}
function iniciarCutscene(passos,aoTerminar){
 E.cutscene={passos:passos,indice:0,tempo:0,aoTerminar:aoTerminar};
 definirModo('cutscene');
 mostrarPassoCutscene();
}
function mostrarPassoCutscene(){
 var dialogo=document.getElementById('jv-dialogo');
 if(!dialogo||!E.cutscene) return;
 var passo=E.cutscene.passos[E.cutscene.indice];
 E.cutscene.tempo=0;
 dialogo.innerHTML='';
 dialogo.appendChild(el('p','jv-falante',passo.falante));
 dialogo.appendChild(el('p','jv-texto',passo.texto));
 if(passo.ref) dialogo.appendChild(el('p','jv-ref','Está escrito em '+passo.ref));
 var linha=el('div','jv-linha-botoes');
 var continuar=el('button','jv-azul','Continuar');
 continuar.type='button';
 continuar.onclick=avancarCutscene;
 linha.appendChild(continuar);
 dialogo.appendChild(linha);
 dialogo.style.display='flex';
 var textoDialogo=dialogo.querySelector('.jv-texto');
 if(textoDialogo) textoDialogo.scrollTop=0;
 atualizarControlesVisiveis();
 falarCutscene(passo.texto,passo.falante);
}
function avancarCutscene(){
 if(!E.cutscene) return;
 var agora=Date.now();
 if(agora-(E.cutscene.ultimoAvanco||0)<350) return; // toque duplo nao pula
 E.cutscene.ultimoAvanco=agora;
 pararVozCutscene();
 E.cutscene.indice++;
 if(E.cutscene.indice>=E.cutscene.passos.length){
  var fim=E.cutscene.aoTerminar;
  E.cutscene=null;
  document.getElementById('jv-dialogo').style.display='none';
  if(fim) fim();
 }else mostrarPassoCutscene();
}
// Posicoes dos atores durante a cutscene (a casa e o cenario).
function atoresCutscene(){
 var passo=E.cutscene?E.cutscene.passos[E.cutscene.indice]:null;
 var t=E.reduzido?1:clamp((E.cutscene?E.cutscene.tempo:0)/1.8,0,1);
 var c=E.cobrador;
 c.visivel=false;
 E.eliseu.visivel=false;
 E.cena='casa';
 E.posicaoCena=null;
 if(!passo) return;
 var pid=passo.id||''; // apresentacao da fase nao tem id
 if(passo.cena==='fora'){
  E.cena='fora';
  E.eliseu.visivel=true;
  if(pid==='sai-casa'){
   E.posicaoCena={x:interpolar(500,590,t),y:interpolar(438,486,t),dir:1};
   E.eliseu.x=680; E.eliseu.y=486;
  }else if(pid==='volta-casa'){
   E.posicaoCena={x:interpolar(590,500,t),y:interpolar(486,438,t),dir:-1};
   E.eliseu.x=interpolar(680,880,t); E.eliseu.y=486;
  }else{
   E.posicaoCena={x:590,y:486,dir:1};
   E.eliseu.x=680; E.eliseu.y=486;
  }
  return;
 }
 if(pid.indexOf('enche-')===0){
  E.posicaoCena={x:MESA.x-118,y:MESA.y+66,dir:1};
  return;
 }
 if(pid==='orando'||pid==='depois-oracao'){
  E.posicaoCena={x:ORACAO.x,y:ORACAO.y,dir:-1,
   ajoelhada:pid==='orando'};
  return;
 }
 if(pid==='cobrador-entra'){
  c.visivel=true;
  c.x=interpolar(PORTA.x,PORTA.x,t);
  c.y=interpolar(612,452,t);
  E.portaAberta=t>0.25;
 }else if(pid==='cobrador-cobra'||pid==='viuva-responde'){
  c.visivel=true; c.x=PORTA.x; c.y=452; E.portaAberta=true;
 }else if(pid==='cobrador-sai'){
  c.visivel=true;
  c.x=PORTA.x;
  c.y=interpolar(452,612,t);
  E.portaAberta=t<0.8;
 }else if(pid==='ir-orar'){
  E.portaAberta=true;
 }
}

function definirModo(modo){
 E.modo=modo;
 atualizarControlesVisiveis();
}
function atualizarControlesVisiveis(){
 var jogando=E&&E.modo==='jogando';
 // HUD (mic/louvor/Menu Cristao) sempre visivel: cutscene,
 // partida e final; joystick/botoes so jogando.
 var hud=document.getElementById('jv-hud');
 if(hud) hud.style.display='';
 ['jv-joy','jv-botoes'].forEach(function(id){
  var e=document.getElementById(id);
  if(e) e.style.display=jogando?'':'none';
 });
 if(!jogando){
  var bAjuda=document.getElementById('jv-ajuda');
  if(bAjuda) bAjuda.style.display='none';
 }
 var dialogo=document.getElementById('jv-dialogo');
 if(dialogo&&E&&E.modo!=='cutscene') dialogo.style.display='none';
}
function falar(texto){
 var fala=document.getElementById('jv-fala');
 if(!fala) return;
 fala.textContent=texto;
 fala.style.display='block';
 fala.scrollTop=0;
 // nunca some antes de dar tempo de ler a fala inteira
 E.falaAte=E.tempo+Math.max(2.6,1+texto.length/18);
}

// ===== Paineis, pause e aviso ao criador =====
function recentrarTelaJogo(){
 if(document.documentElement) document.documentElement.scrollLeft=0;
 if(document.body) document.body.scrollLeft=0;
 if(window.scrollX) window.scrollTo(0,window.scrollY);
 if(E&&E.tela){ E.tela.style.left='0px'; E.tela.style.right='0px';
  E.tela.style.width=''; }
}
function ligarTecladoVisualViuva(){
 if(window.__rcTecladoVisualViuva||!window.visualViewport) return;
 window.__rcTecladoVisualViuva=true;
 function ajustar(){
  var vv=window.visualViewport;
  document.querySelectorAll('.jv-tela').forEach(function(el){
   el.style.height=vv.height+'px'; el.style.top=vv.offsetTop+'px';
   el.style.bottom='auto'; el.style.left='0px';
   el.style.width=''; el.style.right='0px';
  });
 }
 window.visualViewport.addEventListener('resize',ajustar);
 window.visualViewport.addEventListener('scroll',ajustar);
}
function caixaPainel(){
 recentrarTelaJogo(); ligarTecladoVisualViuva();
 if(window.requestAnimationFrame)
  requestAnimationFrame(recentrarTelaJogo);
 var painel=document.getElementById('jv-painel');
 painel.innerHTML='';
 var caixa=el('div','jv-caixa');
 painel.appendChild(caixa);
 painel.style.display='flex';
 return caixa;
}
function fecharPainel(){
 recentrarTelaJogo();
 var painel=document.getElementById('jv-painel');
 if(painel){ painel.style.display='none'; painel.innerHTML=''; }
}
function linhaBotoes(caixa,botoes){
 var linha=el('div','jv-linha-botoes');
 botoes.forEach(function(b){
  var botao=el('button',b.classe||'jv-azul',b.texto);
  botao.type='button';
  botao.onclick=b.fn;
  linha.appendChild(botao);
 });
 caixa.appendChild(linha);
 return linha;
}
function caixaVersiculo(caixa,ref){
 var verso=el('div','jv-verso');
 verso.appendChild(el('p','ref','Está escrito em '+ref));
 var corpo=el('div','','Carregando o versículo…');
 verso.appendChild(corpo);
 caixa.appendChild(verso);
 var fnVerso=E.callbacks.mostrarVersiculo||
  (typeof mostrarVersoDesafio==='function'?mostrarVersoDesafio:null);
 if(!fnVerso){ corpo.textContent='Leia em '+ref+' na aba Bíblia.'; return; }
 try{
  var r=fnVerso(ref,corpo);
  if(r&&r.catch) r.catch(function(){
   if(corpo.textContent.indexOf('Carregando')===0)
    corpo.textContent='Leia em '+ref+' na aba Bíblia.';
  });
 }catch(e){ corpo.textContent='Leia em '+ref+' na aba Bíblia.'; }
}
function mostrarPainelSimples(titulo,texto,botoes,ref,menu){
 definirModo('painel');
 var caixa=caixaPainel();
 if(menu) caixa.className+=' jv-menu-padrao';
 caixa.appendChild(el('h3','',titulo));
 caixa.appendChild(el('p','jv-historia',texto));
 if(ref) caixaVersiculo(caixa,ref);
 if(menu) botoes.forEach(function(b){
  itemMenuCristao(caixa,b.icone||'continuar',b.texto,b.tipo,b.fn);
 });
 else linhaBotoes(caixa,botoes);
}
var ICONES_MENU_CRISTAO={
 continuar:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>',
 regras:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19a2 2 0 0 1 2-2h13"/></svg>',
 louvor:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V6l10-2v11"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="15" r="2.5"/></svg>',
 salvar:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><path d="M17 21v-8H7v8M7 3v5h8"/></svg>',
 avise:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.5 2.9.7a2 2 0 0 1 1.6 2z"/></svg>',
 sair:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg>',
 voltar:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>'
};
function itemMenuCristao(caixa,icone,texto,tipo,fn){
 var b=el('button','jv-menu-item'+(tipo?' '+tipo:''));
 b.type='button';
 b.innerHTML=ICONES_MENU_CRISTAO[icone]||'';
 b.appendChild(el('span','',texto));
 b.onclick=fn; caixa.appendChild(b);
 return b;
}
function botaoAviso(voltarFn){
 return {texto:'Avise o criador',classe:'jv-vermelho',
  fn:function(){ abrirAvisoCriador(voltarFn); }};
}

// Botao de louvor padrao (mesmo dos outros jogos): pausa/retoma o
// louvor do YouTube/pasta sem sair do jogo e sem puxar de aba.
function botaoLouvorPause(classe,reabrir){
 var estado=null;
 try{ estado=window.RC_MIDIA?window.RC_MIDIA.estadoAtual():null; }catch(e){}
 return {texto:estado&&estado.tocando?'Pausar o louvor':'Retomar o louvor',
  classe:classe,fn:function(){
   try{ if(window.RC_MIDIA) window.RC_MIDIA.alternarPausa(); }catch(e){}
   if(reabrir) reabrir();
  }};
}
function voltarDoPause(){
 fecharPainel();
 definirModo(E.modoAntesPause==='cutscene'?'cutscene':'jogando');
 if(E.modo==='cutscene') mostrarPassoCutscene();
}
function abrirRegrasPause(){
 var fase=FASES[E.fase];
 var caixa=caixaPainel();
 caixa.className+=' jv-menu-padrao';
 caixa.appendChild(el('h3','','Regras'));
 caixa.appendChild(el('p','jv-menu-sub',TITULO));
 caixa.appendChild(el('p','jv-menu-info',fase.titulo+' · '+fase.ref));
 caixa.appendChild(el('p','jv-historia',
  'Ande pela casa da viúva com o joystick e ore no quarto. '+
  'Saia, ouça Eliseu e pegue as 10 vasilhas emprestadas, uma '+
  'por vez; os filhos podem ajudar carregando devagarinho. '+
  'Volte para casa, feche a porta e veja o azeite encher '+
  'tudo: ele só para quando não há mais vasilha nenhuma. '+
  'Cada fase fechada vale 1 ponto.'));
 itemMenuCristao(caixa,'voltar','Voltar','destaque',
  function(){ abrirPause(true); });
}
function abrirPause(preservar){
 pararVozCutscene(); // pausou: a voz para; ao voltar, a fala e relida
 if(!preservar) E.modoAntesPause=E.modo;
 definirModo('pause');
 var fase=FASES[E.fase];
 var caixa=caixaPainel();
 caixa.className+=' jv-menu-padrao';
 caixa.appendChild(el('h3','','Menu'));
 caixa.appendChild(el('p','jv-menu-sub',TITULO));
 caixa.appendChild(el('p','jv-menu-info',fase.titulo+' · '+fase.ref));
 caixa.appendChild(el('p','jv-menu-info',objetivoAtual()));
 itemMenuCristao(caixa,'continuar','Continuar','destaque',voltarDoPause);
 itemMenuCristao(caixa,'regras','Regras','',
  function(){ abrirRegrasPause(); });
 var louvor=botaoLouvorPause('jv-azul',function(){ abrirPause(true); });
 itemMenuCristao(caixa,'louvor',louvor.texto,'',louvor.fn);
 itemMenuCristao(caixa,'salvar','Salvar','',function(){
  var p=obterProgresso();
  p.faseMaxima=Math.max(p.faseMaxima,E.fase);
  salvarProgresso(p); salvarSnapshotViuva();
  mostrarPainelSimples('Progresso guardado',
   'Sua jornada está guardada: você continua da '+
   fase.titulo.toLowerCase()+', exatamente onde parou.',
   [{texto:'Continuar',tipo:'destaque',fn:voltarDoPause}],null,true);
 });
 itemMenuCristao(caixa,'avise','Avise o criador','',function(){
  abrirAvisoCriador(function(){ abrirPause(true); });
 });
 itemMenuCristao(caixa,'sair','Sair','sair',
  function(){ fecharInterno(true); });
}
function abrirAvisoCriador(voltarFn){
 definirModo('aviso');
 var fase=FASES[E.fase];
 var caixa=caixaPainel();
 caixa.className+=' jv-menu-padrao';
 caixa.appendChild(el('h3','','Avise o criador'));
 caixa.appendChild(el('p','jv-menu-sub',TITULO));
 caixa.appendChild(el('p','jv-menu-info',
  'Fase: '+TITULO+' — '+fase.titulo+' ('+fase.ref+')'));
 caixa.appendChild(el('p','jv-historia',
  'Encontrou um problema nesta fase? Escreva aqui que o criador do jogo recebe.'));
 var texto=document.createElement('textarea');
 texto.id='jv-aviso-texto'; texto.rows=4;
 texto.placeholder='Digite o problema aqui...';
 caixa.appendChild(texto);
 var enviar=itemMenuCristao(caixa,'avise','Enviar aviso','destaque',null);
 enviar.onclick=function(){
  var msg=texto.value.trim();
  if(!msg){ texto.focus(); return; }
  enviar.disabled=true;
  var rotulo=enviar.querySelector('span');
  if(rotulo) rotulo.textContent='Enviando...';
  enviarAvisoCriador(msg,function(ok){
   mostrarPainelSimples(ok?'Aviso enviado':'Aviso guardado',
    ok?'Obrigado! O criador vai ver o problema nesta fase.'
      :'Sem conexão com o banco agora: o aviso ficou guardado neste aparelho e sobe depois.',
    [{texto:'Continuar',tipo:'destaque',fn:voltarFn}],null,true);
  });
 };
 itemMenuCristao(caixa,'voltar','Voltar','',voltarFn);
 try{ texto.focus(); }catch(e){}
}
function enviarAvisoCriador(msg,cb){
 var fase=FASES[E.fase];
 var info={jogoId:JOGO_ID,jogoTitulo:TITULO,faseIndice:E.fase,
  faseTitulo:fase.titulo,referencia:fase.ref,mensagem:msg};
 if(E.callbacks.avisarCriador){
  try{
   var r=E.callbacks.avisarCriador(info);
   if(r&&r.then) r.then(function(ok){ cb(ok!==false); },function(){ cb(false); });
   else cb(r!==false);
  }catch(e){ cb(false); }
  return;
 }
 var conta=obterUsuario();
 var registro={fase:TITULO+' — '+fase.titulo,referencia:fase.ref,
  mensagem:msg,usuario:conta?(conta.usuario||conta.nome||''):'',
  criado_em:new Date().toISOString()};
 try{
  var fila=JSON.parse(localStorage.getItem('rc_avisos_criador')||'[]');
  fila.push(registro);
  localStorage.setItem('rc_avisos_criador',JSON.stringify(fila));
 }catch(e){}
 var cliente=obterSupabase();
 if(cliente&&conta&&conta.id){
  cliente.from('avisos_criador').insert({usuario_id:conta.id,fase:registro.fase,
   referencia:registro.referencia,mensagem:msg})
   .then(function(resp){ cb(!resp.error); },function(){ cb(false); });
 }else cb(false);
}

// ===== Conclusao de fase / final =====
// ===== Continuar onde estava: snapshot continuo + ao sair do app.
// Sair pelo botao limpa; app fechado/escondido mantem e o app reabre
// o jogo pausado exatamente aqui (fase, etapa, posicao, vasilhas).
function salvarSnapshotViuva(){
 if(!E||E.fechado) return;
 if(E.modo!=='jogando'&&E.modo!=='cutscene') return;
 try{
  localStorage.setItem('rc_jogo_em_andamento',JSON.stringify({
   jogo:JOGO_ID,fase:E.fase,salvoEm:Date.now(),
   estado:{etapa:E.etapa,cena:E.cena,
    jogador:{x:E.jogador.x,y:E.jogador.y,dir:E.jogador.dir},
    guardadas:E.guardadas,pegadas:E.pegadas,carregando:E.carregando,
    cheias:E.cheias,vendidas:E.vendidas,moedas:E.moedas,
    portaAberta:E.portaAberta,orou:E.orou,dividaPaga:E.dividaPaga,
    ajuda:E.ajuda,proximoFilho:E.proximoFilho}
  }));
 }catch(e){}
}
function limparSnapshotViuva(){
 try{
  var snap=JSON.parse(localStorage.getItem('rc_jogo_em_andamento')||'null');
  if(snap&&snap.jogo===JOGO_ID)
   localStorage.removeItem('rc_jogo_em_andamento');
 }catch(e){}
}
function restaurarEstadoViuva(estado){
 if(!estado||typeof estado!=='object'){ definirModo('jogando'); return; }
 var etapas=['orar','sair','pegar-fora','voltar-casa','guardar',
  'sair-buscar','fechar-porta','pegar-cheia','vender','pagar'];
 if(etapas.indexOf(estado.etapa)>=0) E.etapa=estado.etapa;
 if(estado.cena==='casa'||estado.cena==='fora') E.cena=estado.cena;
 if(estado.jogador&&isFinite(estado.jogador.x)&&isFinite(estado.jogador.y)){
  E.jogador.x=clamp(estado.jogador.x,112,888);
  E.jogador.y=clamp(estado.jogador.y,158,532);
  E.jogador.dir=estado.jogador.dir<0?-1:1;
 }
 ['guardadas','cheias','vendidas','proximoFilho'].forEach(function(k){
  if(isFinite(estado[k]))
   E[k]=clamp(Math.floor(estado[k]),0,TOTAL_VASILHAS);
 });
 if(isFinite(estado.moedas)) E.moedas=Math.max(0,Math.floor(estado.moedas));
 if(Array.isArray(estado.pegadas))
  E.pegadas=estado.pegadas.filter(function(n){
   return isFinite(n)&&n>=0&&n<TOTAL_VASILHAS;
  }).slice(0,TOTAL_VASILHAS);
 E.carregando=(isFinite(estado.carregando)&&estado.carregando>=0&&
  estado.carregando<TOTAL_VASILHAS)?Math.floor(estado.carregando):null;
 E.ajuda=(estado.ajuda&&estado.ajuda.etapa)?estado.ajuda:null;
 if(typeof estado.portaAberta==='boolean') E.portaAberta=estado.portaAberta;
 E.orou=!!estado.orou; E.dividaPaga=!!estado.dividaPaga;
 atualizarHud(true);
 definirModo('jogando');
 abrirPause(); // voltou: pausado, pronto pra continuar
}
function completarFase(){
 var ultima=E.fase>=FASES.length-1;
 var p=obterProgresso();
 p.tentativas=(p.tentativas||0)+1;
 E.ultimoGanhoPonto=1; // ganhar de novo conta de novo
 if(ultima){
  p.concluiu=(p.concluiu||0)+1;
  p.faseMaxima=FASES.length-1;
 }else p.faseMaxima=Math.max(p.faseMaxima||0,E.fase+1);
 p.pontos=(p.pontos||0)+1;
 salvarProgresso(p);
 try{
  if(ultima) limparSnapshotViuva();
  else localStorage.setItem('rc_jogo_em_andamento',JSON.stringify({
   jogo:JOGO_ID,fase:E.fase+1,estado:null,salvoEm:Date.now()}));
 }catch(e){}
 if(ultima&&E.callbacks.aoConcluir){
  try{ E.callbacks.aoConcluir(JOGO_ID,p); }catch(e){}
 }
 mostrarPainelFaseCompleta(ultima);
}
function mostrarPainelFaseCompleta(ultima){
 var fase=FASES[E.fase];
 var p=obterProgresso();
 definirModo('painel');
 var caixa=caixaPainel();
 caixa.appendChild(el('p','jv-tag',
  TITULO.toUpperCase()+' · FASE '+(E.fase+1)+' DE '+FASES.length));
 caixa.appendChild(el('h3','',ultima?FINAL_TITULO:'Você passou de fase!'));
 if(ultima) caixa.appendChild(el('p','jv-historia',FINAL_TEXTO));
 caixa.appendChild(el('p','jv-objetivo',
  '+1 ponto · '+
  p.pontos+' pontos'));
 caixaVersiculo(caixa,ultima?FINAL_REF:fase.ref);
 if(ultima){
  caixa.appendChild(el('p','jv-objetivo',
   'Progresso salvo no seu perfil: '+p.concluiu+' vitória(s) · '+
   p.tentativas+' fases concluídas.'));
  linhaBotoes(caixa,[
   {texto:'Jogar de novo',classe:'jv-azul',fn:function(){
     fecharPainel(); prepararFase(0,true);
    }},
   {texto:'Sair',classe:'jv-preto',fn:function(){
     fecharInterno(true);
    }}
  ]);
 }else{
  linhaBotoes(caixa,[
   {texto:'Próxima fase',classe:'jv-azul',fn:function(){
     fecharPainel(); prepararFase(E.fase+1,true);
    }},
   {texto:'Sair',classe:'jv-preto',fn:function(){ fecharInterno(true); }}
  ]);
 }
}
function completarFasePainelFinal(){
 // Reabre o painel final depois do aviso, sem somar outra vitoria.
 var p=obterProgresso();
 definirModo('painel');
 var caixa=caixaPainel();
 caixa.appendChild(el('h3','',FINAL_TITULO));
 caixa.appendChild(el('p','jv-historia',FINAL_TEXTO));
 caixaVersiculo(caixa,FINAL_REF);
 caixa.appendChild(el('p','jv-objetivo',
  'Progresso salvo no seu perfil: '+p.concluiu+' vitória(s).'));
 linhaBotoes(caixa,[
  {texto:'Jogar de novo',classe:'jv-azul',fn:function(){
    fecharPainel(); prepararFase(0,true);
   }},
  {texto:'Sair',classe:'jv-preto',fn:function(){
    fecharInterno(true);
   }}
 ]);
}

// ===== Jogatina dentro da casa =====
function objetivoAtual(){
 if(E.fase===0){
  if(E.etapa==='orar') return 'Ande pela casa até o quarto e ore junto à cama.';
  if(E.etapa==='sair') return 'Saia de casa para clamar a Eliseu.';
  if(E.etapa==='pegar-fora'){
   var prox=proximaVasilha();
   if(prox===null)
    return 'Espere seu filho trazer a última vasilha.';
   return 'Pegue uma vasilha emprestada ('+(prox+1)+' de '+TOTAL_VASILHAS+').'+
    (E.ajuda?' Seu filho está trazendo outra.':'');
  }
  if(E.etapa==='voltar-casa') return 'Volte para casa com a vasilha.';
  if(E.etapa==='sair-buscar') return 'Saia para buscar outra vasilha.';
  if(E.carregando) return 'Leve a vasilha até o canto marcado na sala.';
  return 'Guarde as vasilhas dentro de casa.';
 }
 if(E.fase===1){
  if(E.etapa==='fechar-porta') return 'Feche a porta da casa, como Eliseu ordenou.';
  return 'Feche a porta para o azeite começar a encher.';
 }
 if(E.etapa==='pegar-cheia') return 'Pegue uma vasilha cheia no canto da sala.';
 if(E.etapa==='vender') return 'Leve a vasilha cheia até a porta para vender.';
 return 'Pague o cobrador junto à porta.';
}
function contadorAtual(){
 if(E.fase===0) return 'Vasilhas '+E.guardadas+'/'+TOTAL_VASILHAS;
 if(E.fase===1) return 'Cheias '+E.cheias+'/'+TOTAL_VASILHAS;
 return 'Vendidas '+E.vendidas+'/'+TOTAL_VASILHAS;
}
function atualizarHud(forcar){
 var titulo=document.getElementById('jv-hud-titulo');
 var objetivo=document.getElementById('jv-hud-objetivo');
 var contador=document.getElementById('jv-contador');
 var textoTitulo=TITULO+' · '+FASES[E.fase].titulo;
 var textoObjetivo=objetivoAtual();
 var textoContador=contadorAtual();
 if(titulo&&(forcar||titulo.textContent!==textoTitulo))
  titulo.textContent=textoTitulo;
 if(objetivo&&(forcar||objetivo.textContent!==textoObjetivo))
  objetivo.textContent=textoObjetivo;
 if(contador&&(forcar||contador.textContent!==textoContador))
  contador.textContent=textoContador;
 var bAjuda=document.getElementById('jv-ajuda');
 if(bAjuda) bAjuda.style.display=ajudaDisponivel()?'':'none';
 var acao=document.getElementById('jv-acao');
 if(acao){
  var interacao=interacaoAtual();
  var rotulo=interacao?interacao.rotulo:'Ação';
  var rotuloEl=acao.querySelector('.jv-btn-rotulo');
  if(rotuloEl&&rotuloEl.textContent!==rotulo) rotuloEl.textContent=rotulo;
  if(acao.getAttribute('aria-label')!==rotulo)
   acao.setAttribute('aria-label',rotulo);
  acao.disabled=!interacao;
 }
}
function pontoInteracao(){
 if(E.fase===0){
  if(E.etapa==='orar') return ORACAO;
  if(E.etapa==='sair'||E.etapa==='sair-buscar') return {x:PORTA.x,y:500};
  if(E.etapa==='pegar-fora'){
   var prox=proximaVasilha();
   return prox===null?null:VASILHAS_FORA[prox];
  }
  if(E.etapa==='voltar-casa') return {x:500,y:448};
  if(E.carregando) return GUARDAR[E.guardadas];
  return null;
 }
 if(E.fase===1){
  if(E.etapa==='fechar-porta') return {x:PORTA.x,y:500};
  return {x:MESA.x,y:MESA.y+72};
 }
 if(E.etapa==='pegar-cheia') return GUARDAR[E.vendidas];
 if(E.etapa==='vender') return {x:PORTA.x-42,y:500};
 return {x:PORTA.x+42,y:500};
}
function interacaoAtual(){
 if(!E||E.modo!=='jogando') return null;
 var ponto=pontoInteracao();
 if(!ponto) return null;
 var perto=distancia(E.jogador.x,E.jogador.y,ponto.x,ponto.y)<=86;
 if(!perto) return null;
 var rotulo='Ação';
 if(E.fase===0){
  rotulo=E.etapa==='orar'?'Orar':
   E.etapa==='sair'?'Sair de casa':
   E.etapa==='pegar-fora'?'Pegar vasilha':
   E.etapa==='voltar-casa'?'Entrar em casa':
   E.etapa==='sair-buscar'?'Sair buscar vasilha':
   'Guardar vasilha';
 }
 else if(E.fase===1){
  rotulo='Fechar a porta';
 }else{
  rotulo=E.etapa==='pegar-cheia'?'Pegar vasilha cheia':
   E.etapa==='vender'?'Vender vasilha':'Pagar a dívida';
 }
 return {ponto:ponto,rotulo:rotulo};
}
function apertarAcao(){
 if(!E||E.modo!=='jogando') return;
 E.acaoSegurando=true;
 var interacao=interacaoAtual();
 if(!interacao) return;
 if(E.fase===0){
  if(E.etapa==='orar'){
   E.jogador.ajoelhada=true;
   iniciarCutscene([
    {id:'orando',falante:'Orando no quarto',ref:'Salmos 62:8',
     texto:'A viúva se ajoelha no quarto e derrama o coração diante de Deus: a dívida, os filhos e a botija quase vazia.'},
    {id:'depois-oracao',falante:'A viúva se levanta',ref:'2 Reis 4:1',
     texto:'Ela se levanta em paz. Agora vai sair de casa e clamar ao profeta Eliseu.'}
   ],function(){
    E.jogador.ajoelhada=false;
    E.orou=true;
    E.etapa='sair';
    definirModo('jogando');
    falar('Saia de casa para falar com Eliseu. 🚪');
   });
   return;
  }
  if(E.etapa==='sair'){
   iniciarCutscene([
    {id:'sai-casa',cena:'fora',falante:'Fora de casa',ref:'2 Reis 4:1',
     texto:'A viúva sai de casa e encontra o profeta Eliseu. Ela clama a ele, contando tudo.'},
    {id:'eliseu-pergunta',cena:'fora',falante:'Eliseu',ref:'2 Reis 4:2',
     texto:'"Que te hei de fazer? Dize-me que é o que tens em casa."'},
    {id:'viuva-botija',cena:'fora',falante:'A viúva',ref:'2 Reis 4:2',
     texto:'"A tua serva não tem nada em casa, senão uma botija de azeite."'},
    {id:'eliseu-instrucao',cena:'fora',falante:'Eliseu',ref:'2 Reis 4:3-4',
     texto:'"Vai, pede emprestadas vasilhas a todos os teus vizinhos, vasilhas vazias, não poucas. Depois entra, fecha a porta sobre ti e sobre teus filhos, e derrama o azeite em todas aquelas vasilhas."'},
    {id:'volta-casa',cena:'fora',falante:'De volta para casa',ref:'2 Reis 4:3',
     texto:'Ela volta com a palavra do profeta e vai de vizinho em vizinho: são 10 vasilhas vazias para pegar e levar para casa.'}
   ],function(){
    E.etapa='pegar-fora';
    E.cena='fora';
    E.jogador.x=590; E.jogador.y=486; E.jogador.dir=1;
    E.portaAberta=true;
    definirModo('jogando');
    falar('Pegue 10 vasilhas emprestadas, uma por vez.');
   });
   return;
  }
  if(E.etapa==='pegar-fora'&&!E.carregando){
   var indicePego=proximaVasilha();
   if(indicePego===null) return;
   E.pegadas[indicePego]=true;
   E.carregando={cheia:false,indice:indicePego,
    cor:CORES_VASILHA[indicePego%CORES_VASILHA.length]};
   E.etapa='voltar-casa';
   falar('Uma por vez, com cuidado. Volte para casa.');
  }else if(E.etapa==='voltar-casa'&&E.carregando){
   E.cena='casa';
   E.jogador.x=PORTA.x; E.jogador.y=486;
   E.etapa='guardar';
   falar('Guarde a vasilha no canto da sala.');
  }else if(E.etapa==='guardar'&&E.carregando){
   E.carregando=null;
   E.guardadas++;
   falar(E.guardadas>=TOTAL_VASILHAS?
    'As 10 vasilhas estão dentro de casa!':
    'Guardada! Faltam '+(TOTAL_VASILHAS-E.guardadas)+'.');
   if(E.guardadas>=TOTAL_VASILHAS){ completarFase(); return; }
   E.etapa='sair-buscar';
  }else if(E.etapa==='sair-buscar'){
   E.cena='fora';
   E.jogador.x=500; E.jogador.y=486; E.jogador.dir=1;
   E.etapa='pegar-fora';
   falar('Pegue a próxima vasilha emprestada.');
  }
 }else if(E.fase===1){
  if(E.etapa==='fechar-porta'){
   E.portaAberta=false;
   E.etapa='enchendo';
   iniciarCutscene([
    {id:'enche-1',falante:'A porta se fecha',ref:'2 Reis 4:5',
     texto:'Ela fecha a porta sobre si e sobre os filhos. O filho traz uma vasilha, e ela começa a derramar da botija — e o azeite não acaba.'},
    {id:'enche-2',falante:'A viúva',ref:'2 Reis 4:6',
     texto:'"Traz-me ainda uma vasilha."'},
    {id:'filho-azeite',falante:'O filho mais velho',ref:'2 Reis 4:5-6',
     texto:'"Mãe, olha! Encheu outra — e a botija continua cheia!" Uma enche, outra vem, outra enche: o azeite continua correndo.'},
    {id:'enche-3',falante:'A viúva',ref:'2 Reis 4:6',
     texto:'"Traz-me ainda uma vasilha."'},
    {id:'filho-sem-vasilha',falante:'O filho mais novo',ref:'2 Reis 4:6',
     texto:'"Não há mais vasilha nenhuma, mãe!"'},
    {id:'enche-fim',falante:'Não há mais vasilha',ref:'2 Reis 4:6',
     texto:'Então o azeite parou. As 10 vasilhas estão cheias!'}
   ],function(){
    E.cheias=TOTAL_VASILHAS;
    E.nivelAtual=0;
    completarFase();
   });
   return;
  }
 }else{
  if(E.etapa==='pegar-cheia'&&!E.carregando){
   E.carregando={cheia:true,cor:CORES_VASILHA[E.vendidas%CORES_VASILHA.length]};
   E.etapa='vender';
   falar('Cheia até a boca! Leve até a porta.');
  }else if(E.etapa==='vender'&&E.carregando){
   E.carregando=null;
   E.vendidas++;
   E.moedas+=10;
   falar('Vendida! 🪙 '+E.moedas+' moedas juntadas.');
   if(E.vendidas>=TOTAL_VASILHAS){
    E.etapa='pagar';
    falar('Agora pague o cobrador. A dívida tem fim!');
   }else E.etapa='pegar-cheia';
  }else if(E.etapa==='pagar'){
   E.dividaPaga=true;
   iniciarCutscene([
    {id:'comprador',falante:'O comprador',ref:'2 Reis 4:7',
     texto:'"Azeite puro, do melhor! Levo todas as vasilhas."'},
    {id:'pagando',falante:'A dívida paga',ref:'2 Reis 4:7',
     texto:'A viúva entrega o valor ao credor, junto à porta. Os filhos estão livres — ninguém vai levá-los.'},
    {id:'credor-fim',falante:'O credor',ref:'2 Reis 4:7',
     texto:'"Está paga. A dívida acabou — os meninos ficam com a mãe."'},
    {id:'sobrou',falante:'E ainda sobrou',ref:'2 Reis 4:7',
     texto:'"Paga a tua dívida; e tu e teus filhos vivei do resto." Sobrou azeite para viver.'}
   ],function(){ completarFase(); });
   return;
  }
 }
 atualizarHud(true);
}

// ===== Ajuda dos filhos: um deles busca uma vasilha em paralelo,
// devagarinho (mais lento que a viuva, nao tao devagar), carregando
// a vasilha visivel ate guardar no canto da sala. A mae continua o
// fluxo dela; cada vasilha tem dono (pegadas), ninguem pega a mesma.
function proximaVasilha(){
 for(var i=0;i<TOTAL_VASILHAS;i++) if(!E.pegadas[i]) return i;
 return null;
}
function ajudaDisponivel(){
 return !!(E&&E.modo==='jogando'&&E.fase===0&&!E.ajuda&&
  ['pegar-fora','voltar-casa','sair-buscar','guardar'].indexOf(E.etapa)>=0&&
  proximaVasilha()!==null);
}
function pedirAjudaFilhos(){
 if(!ajudaDisponivel()) return;
 var indice=proximaVasilha();
 E.pegadas[indice]=true; // reserva: a mae pega a proxima
 var filho=E.proximoFilho%2;
 E.proximoFilho++;
 if(E.cena==='fora'){
  // O filho sai pela porta da casa.
  E.ajuda={filho:filho,indice:indice,cena:'fora',etapa:'buscar',
   x:PORTA.x,y:486,dir:1,passo:0,andando:true,carregando:false};
 }else{
  var casa=E.filhos[filho];
  E.ajuda={filho:filho,indice:indice,cena:'casa',etapa:'sair-casa',
   x:casa.x,y:casa.y,dir:1,passo:0,andando:true,carregando:false};
 }
 // Sem mensagem ao pedir ajuda (David, 28/12/2026): o filho
 // simplesmente vai buscar; nada de aviso "devagarinho".
 atualizarHud(true);
}
function atualizarAjuda(dt){
 var a=E.ajuda;
 if(!a) return;
 var alvo;
 if(a.etapa==='sair-casa') alvo={x:PORTA.x,y:486};
 else if(a.etapa==='buscar') alvo=VASILHAS_FORA[a.indice];
 else if(a.etapa==='voltar') alvo={x:PORTA.x,y:486};
 else alvo=GUARDAR[Math.min(E.guardadas,TOTAL_VASILHAS-1)];
 var dx=alvo.x-a.x, dy=alvo.y-a.y;
 var d=Math.hypot(dx,dy);
 // Devagarinho: a viuva anda a 238; o filho, a 190 (175 carregando).
 var velocidade=a.carregando?175:190;
 a.andando=d>10;
 if(a.andando){
  var passo=Math.min(d,velocidade*dt);
  a.x+=dx/d*passo; a.y+=dy/d*passo;
  if(Math.abs(dx)>4) a.dir=dx>0?1:-1;
  a.passo+=dt*8;
  return;
 }
 a.andando=false;
 if(a.etapa==='sair-casa'){
  a.cena='fora'; a.x=PORTA.x; a.y=486; a.etapa='buscar';
 }else if(a.etapa==='buscar'){
  a.carregando=true; a.etapa='voltar';
 }else if(a.etapa==='voltar'){
  a.cena='casa'; a.x=PORTA.x; a.y=486; a.etapa='guardar';
 }else{
  E.ajuda=null;
  E.guardadas++;
  if(E.guardadas>=TOTAL_VASILHAS){
   falar('Seu filho guardou a última vasilha!');
   completarFase();
   return;
  }
  falar('Seu filho guardou a vasilha! Faltam '+
   (TOTAL_VASILHAS-E.guardadas)+'.');
  atualizarHud(true);
 }
}
function colidirCasa(p){
 if(E.cena==='fora'){
  p.x=clamp(p.x,64,936);
  p.y=clamp(p.y,392,566);
  return;
 }
 p.x=clamp(p.x,112,888);
 p.y=clamp(p.y,158,532);
 // Parede do quarto (x=625), com a porta do quarto no meio.
 if(Math.abs(p.x-625)<24&&!(p.y>332&&p.y<408)){
  p.x=p.x<625?601:649;
 }
 // Mesa da sala e cama do quarto: nao atravessa.
 [[MESA.x-78,MESA.y-42,MESA.x+78,MESA.y+42],
  [688,150,884,238]].forEach(function(r){
  if(p.x>r[0]-18&&p.x<r[2]+18&&p.y>r[1]-14&&p.y<r[3]+20){
   var empurros=[
    [Math.abs(p.x-(r[0]-18)),'x',r[0]-18],
    [Math.abs(p.x-(r[2]+18)),'x',r[2]+18],
    [Math.abs(p.y-(r[1]-14)),'y',r[1]-14],
    [Math.abs(p.y-(r[3]+20)),'y',r[3]+20]
   ].sort(function(a,b){ return a[0]-b[0]; });
   p[empurros[0][1]]=empurros[0][2];
  }
 });
}
function atualizar(dt){
 E.tempo+=dt;
 if(E.puloT>0) E.puloT=Math.max(0,E.puloT-dt);
 var fala=document.getElementById('jv-fala');
 if(fala&&E.tempo>E.falaAte) fala.style.display='none';
 if(E.modo==='cutscene'&&E.cutscene){
  E.cutscene.tempo+=dt;
  atoresCutscene();
  return;
 }
 if(E.modo!=='jogando') return;

 // Andar: joystick ou teclado.
 var dx=E.joy.x, dy=E.joy.y;
 if(E.teclas['arrowleft']||E.teclas['a']) dx-=1;
 if(E.teclas['arrowright']||E.teclas['d']) dx+=1;
 if(E.teclas['arrowup']||E.teclas['w']) dy-=1;
 if(E.teclas['arrowdown']||E.teclas['s']) dy+=1;
 var d=Math.hypot(dx,dy);
 E.jogador.andando=d>0.18;
 if(E.jogador.andando){
  var velocidade=(E.correndo||E.teclas['shift'])?385:238; // correr segurando o botao/Shift
  E.jogador.x+=dx/d*Math.min(1,d)*velocidade*dt;
  E.jogador.y+=dy/d*Math.min(1,d)*velocidade*dt;
  if(Math.abs(dx)>0.12) E.jogador.dir=dx>0?1:-1;
  E.jogador.passo+=dt*((E.correndo||E.teclas['shift'])?13:9);
  colidirCasa(E.jogador);
 }

 atualizarAjuda(dt);
 if(E.tempo-(E.ultimoSnapshot||0)>=2){
  E.ultimoSnapshot=E.tempo;
  salvarSnapshotViuva();
 }
 atualizarHud(false);
}
function quadro(agora){
 if(!E||E.fechado) return;
 var dt=clamp((agora-E.ultimoQuadro)/1000,0,0.05);
 E.ultimoQuadro=agora;
 try{ atualizar(dt); }catch(e){}
 /* Atras de pause/painel, desenha um quadro so (fundo certo). */
 if(E.modo==='jogando'||E.modo==='cutscene'||E._modoDesenhado!==E.modo){
  try{ desenhar(); E._modoDesenhado=E.modo; }
  catch(e){ E._modoDesenhado=null; }
 }
 E.raf=requestAnimationFrame(quadro);
}
function fecharInterno(chamarAoSair){
 if(!E) return;
 if(chamarAoSair) limparSnapshotViuva(); // saiu porque quis
 var callbacks=E.callbacks;
 pararVozCutscene(); liberarVozesGravadas(null);
 E.fechado=true;
 if(E.raf) cancelAnimationFrame(E.raf);
 E.ouvintes.forEach(function(o){
  try{ o[0].removeEventListener(o[1],o[2],o[3]); }catch(e){}
 });
 try{ if(document.fullscreenElement) document.exitFullscreen(); }catch(e){}
 try{ if(screen.orientation&&screen.orientation.unlock)
  screen.orientation.unlock(); }catch(e){}
 if(E.tela) E.tela.remove();
 E=null;
 if(chamarAoSair&&callbacks.aoSair){
  try{ callbacks.aoSair(); }catch(e){}
 }
}

// ===== Desenho 2D leve (casa por dentro e rua em frente) =====
function ret(ctx,x,y,l,a,cor){ ctx.fillStyle=cor; ctx.fillRect(x,y,l,a); }
function circulo(ctx,x,y,r,cor){
 ctx.fillStyle=cor; ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2); ctx.fill();
}
function texto(ctx,txt,x,y,cor,tamanho,negrito){
 ctx.fillStyle=cor;
 ctx.font=(negrito?'bold ':'')+(tamanho||15)+'px Poppins,Arial,sans-serif';
 ctx.textAlign='center';
 ctx.fillText(txt,x,y);
 ctx.textAlign='left';
}
function desenharVasilha(ctx,x,y,escala,cor,nivel){
 var l=34*escala,a=42*escala;
 ctx.fillStyle='rgba(0,0,0,.18)';
 ctx.beginPath(); ctx.ellipse(x,y+3,l*0.55,6*escala,0,0,Math.PI*2); ctx.fill();
 ctx.fillStyle=cor;
 ctx.beginPath();
 ctx.moveTo(x-l*0.28,y-a);
 ctx.lineTo(x+l*0.28,y-a);
 ctx.bezierCurveTo(x+l*0.62,y-a*0.72,x+l*0.55,y-a*0.18,x+l*0.3,y);
 ctx.lineTo(x-l*0.3,y);
 ctx.bezierCurveTo(x-l*0.55,y-a*0.18,x-l*0.62,y-a*0.72,x-l*0.28,y-a);
 ctx.closePath(); ctx.fill();
 ctx.fillStyle='rgba(255,255,255,.22)';
 ctx.beginPath(); ctx.ellipse(x-l*0.18,y-a*0.55,l*0.13,a*0.3,0.25,0,Math.PI*2); ctx.fill();
 ret(ctx,x-l*0.34,y-a-6*escala,l*0.68,8*escala,'#6e4520');
 if(nivel>0){
  var altura=a*0.82*clamp(nivel,0,1);
  ctx.fillStyle='#e8b93d';
  ctx.beginPath();
  ctx.ellipse(x,y-4*escala-altura,l*0.3,5*escala,0,0,Math.PI*2);
  ctx.fill();
  if(nivel>=1) circulo(ctx,x,y-a-8*escala,4*escala,'#ffd94d');
 }
}
function desenharPessoa(ctx,x,y,o){
 o=o||{};
 var esc=o.escala||1;
 var balanco=(o.andando&&!E.reduzido)?Math.sin(o.passo||0)*5*esc:0;
 var respiro=E.reduzido?0:Math.sin(E.tempo*2.2+x*0.01)*1.6*esc;
 var baseY=y+(o.ajoelhada?16*esc:0);
 ctx.fillStyle='rgba(0,0,0,.22)';
 ctx.beginPath(); ctx.ellipse(x,y+4,26*esc,7*esc,0,0,Math.PI*2); ctx.fill();
 // Pernas / vestido
 if(o.vestido){
  ctx.fillStyle=o.roupa;
  ctx.beginPath();
  ctx.moveTo(x-15*esc,baseY-58*esc);
  ctx.lineTo(x+15*esc,baseY-58*esc);
  ctx.lineTo(x+27*esc+balanco*0.4,baseY);
  ctx.lineTo(x-27*esc-balanco*0.4,baseY);
  ctx.closePath(); ctx.fill();
 }else{
  ctx.strokeStyle=o.calca||'#4a3a28';
  ctx.lineWidth=10*esc; ctx.lineCap='round';
  ctx.beginPath(); ctx.moveTo(x,baseY-42*esc);
  ctx.lineTo(x-13*esc+balanco,baseY); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x,baseY-42*esc);
  ctx.lineTo(x+13*esc-balanco,baseY); ctx.stroke();
  ret(ctx,x-17*esc,baseY-72*esc,34*esc,36*esc,o.roupa);
 }
 if(o.vestido) ret(ctx,x-16*esc,baseY-76*esc,32*esc,24*esc,o.roupa);
 ret(ctx,x-17*esc,baseY-56*esc,34*esc,7*esc,o.faixa||'#6e4520');
 // Bracos
 ctx.strokeStyle='#c98a54'; ctx.lineWidth=8*esc; ctx.lineCap='round';
 var maoY=o.ajoelhada?baseY-34*esc:baseY-38*esc;
 ctx.beginPath(); ctx.moveTo(x-14*esc,baseY-70*esc);
 ctx.lineTo(x-27*esc-balanco*0.5,maoY); ctx.stroke();
 ctx.beginPath(); ctx.moveTo(x+14*esc,baseY-70*esc);
 ctx.lineTo(x+27*esc+balanco*0.5,maoY); ctx.stroke();
 // Cabeca, cabelo/veu/barba
 var cabY=baseY-92*esc+respiro;
 circulo(ctx,x,cabY,17*esc,'#c98a54');
 if(o.veu){
  ctx.fillStyle=o.veu;
  ctx.beginPath(); ctx.arc(x,cabY-2*esc,19*esc,Math.PI*0.95,Math.PI*2.05); ctx.fill();
  ret(ctx,x-19*esc,cabY-4*esc,8*esc,34*esc,o.veu);
  ret(ctx,x+11*esc,cabY-4*esc,8*esc,34*esc,o.veu);
 }else{
  ctx.fillStyle=o.cabelo||'#3a2a1a';
  ctx.beginPath(); ctx.arc(x,cabY-4*esc,17*esc,Math.PI,Math.PI*2); ctx.fill();
 }
 if(o.barba){
  ctx.fillStyle=o.barba;
  ctx.beginPath();
  ctx.moveTo(x-13*esc,cabY+4*esc);
  ctx.lineTo(x+13*esc,cabY+4*esc);
  ctx.lineTo(x,cabY+34*esc);
  ctx.closePath(); ctx.fill();
 }
 circulo(ctx,x-6*esc,cabY,2.2*esc,'#2b1d12');
 circulo(ctx,x+6*esc,cabY,2.2*esc,'#2b1d12');
 if(o.rotulo) texto(ctx,o.rotulo,x,cabY-28*esc,'#fff8e6',15,true);
}
function desenharMarcador(ctx,ponto){
 if(!ponto||E.modo!=='jogando') return;
 var pulso=E.reduzido?0:Math.sin(E.tempo*5)*4;
 ctx.strokeStyle='#ffd94d'; ctx.lineWidth=4;
 ctx.beginPath();
 ctx.ellipse(ponto.x,ponto.y+8,34+pulso,12+pulso*0.35,0,0,Math.PI*2);
 ctx.stroke();
 texto(ctx,'▼',ponto.x,ponto.y-58-pulso,'#ffd94d',24,true);
}
function posicaoJogadora(){
 if(E.modo==='cutscene'&&E.posicaoCena) return E.posicaoCena;
 return E.jogador;
}
function pularViuva(){
 if(!E||E.modo!=='jogando') return;
 if(!(E.puloT>0)) E.puloT=0.45;
}
function desenharJogadora(ctx){
 var p=posicaoJogadora();
 desenharPessoa(ctx,p.x,p.y-(E.puloT>0?Math.sin((0.45-E.puloT)/0.45*Math.PI)*34:0),{
  roupa:'#7a4a7a',faixa:'#5b355e',veu:'#e8dcc8',vestido:true,
  dir:p.dir,passo:E.jogador.passo,andando:E.jogador.andando,
  ajoelhada:!!p.ajoelhada||!!E.jogador.ajoelhada,
  rotulo:E.modo==='cutscene'?'Viúva':''
 });
 if(E.carregando){
  desenharVasilha(ctx,p.x+(p.dir||1)*30,p.y-34,0.92,
   E.carregando.cor,E.carregando.cheia?1:0);
 }
}
function desenharFilho(ctx,i,x,y,passo,andando,carregando,rotulo){
 desenharPessoa(ctx,x,y,{
  roupa:i===0?'#2e7a4f':'#12568f',cabelo:'#241812',escala:0.78,
  passo:passo,andando:andando,rotulo:rotulo||''
 });
 if(carregando){
  desenharVasilha(ctx,x+24,y-26,0.8,
   CORES_VASILHA[carregando.indice%CORES_VASILHA.length],0);
 }
}
function desenharFilhos(ctx){
 E.filhos.forEach(function(f,i){
  var a=E.ajuda;
  if(a&&a.filho===i){
   if(a.cena!=='casa') return; // esta la fora buscando
   desenharFilho(ctx,i,a.x,a.y,a.passo,a.andando,
    a.carregando?a:null,'Filho');
   return;
  }
  var x=f.x,y=f.y;
  if(E.fase===1&&E.modo==='cutscene'){
   x=i===0?MESA.x+112:MESA.x+178;
   y=MESA.y+66;
  }
  desenharPessoa(ctx,x,y,{
   roupa:i===0?'#2e7a4f':'#12568f',cabelo:'#241812',escala:0.78,
   rotulo:E.modo==='cutscene'?'Filho':''
  });
 });
}
function desenharCasa(ctx){
 // Parede do fundo e chao de tabuas.
 ret(ctx,0,0,1000,620,'#241708');
 ret(ctx,72,82,856,492,'#e8d3ae');
 ret(ctx,72,82,856,150,'#f0deb8');
 ret(ctx,72,232,856,342,'#b98a5a');
 ctx.strokeStyle='rgba(110,69,32,.35)'; ctx.lineWidth=2;
 for(var y=258;y<574;y+=34){
  ctx.beginPath(); ctx.moveTo(72,y); ctx.lineTo(928,y); ctx.stroke();
 }
 // Telhado visto por dentro / viga.
 ret(ctx,52,58,896,30,'#7a4a21');
 ret(ctx,72,88,856,14,'#5b3a1e');
 // Janelas com luz.
 [[238,128],[742,128]].forEach(function(j){
  ret(ctx,j[0]-52,j[1]-38,104,82,'#bfe3f5');
  ret(ctx,j[0]-52,j[1]-38,104,10,'#7a4a21');
  ret(ctx,j[0]-5,j[1]-38,10,82,'#7a4a21');
  circulo(ctx,j[0]+28,j[1]-14,13,'#ffd94d');
 });
 texto(ctx,'Sala',350,126,'#7a4a21',17,true);
 texto(ctx,'Quarto',772,126,'#7a4a21',17,true);
 // Tapetes.
 ctx.fillStyle='#8e4a4a';
 ctx.beginPath(); ctx.ellipse(390,452,190,54,0,0,Math.PI*2); ctx.fill();
 ctx.fillStyle='#a85a5a';
 ctx.beginPath(); ctx.ellipse(390,452,150,38,0,0,Math.PI*2); ctx.fill();
 ctx.fillStyle='#5b6b9e';
 ctx.beginPath(); ctx.ellipse(ORACAO.x,ORACAO.y+22,104,34,0,0,Math.PI*2); ctx.fill();
 // Parede do quarto com porta no meio.
 ret(ctx,617,102,16,232,'#d9c49a');
 ret(ctx,617,408,16,166,'#d9c49a');
 ret(ctx,610,326,30,10,'#7a4a21');
 ret(ctx,610,402,30,10,'#7a4a21');
 // Cama do quarto.
 ret(ctx,688,176,196,62,'#7a4a21');
 ret(ctx,696,184,180,44,'#e8e2d4');
 ret(ctx,696,202,180,26,'#5b6b9e');
 ret(ctx,706,188,48,24,'#fff8e6');
 // Prateleira e lamparina.
 ret(ctx,108,150,150,10,'#7a4a21');
 desenharVasilha(ctx,140,150,0.62,'#8a5a33',0);
 desenharVasilha(ctx,196,150,0.52,'#b5651d',0);
 circulo(ctx,560,176,10,'#ffd94d');
 ret(ctx,554,184,12,22,'#6e4520');
 // Mesa com a botija de azeite.
 ret(ctx,MESA.x-86,MESA.y-34,172,18,'#7a4a21');
 ret(ctx,MESA.x-72,MESA.y-16,14,58,'#5b3a1e');
 ret(ctx,MESA.x+58,MESA.y-16,14,58,'#5b3a1e');
 desenharVasilha(ctx,MESA.x-38,MESA.y-34,0.78,'#8a5a33',1);
 texto(ctx,'botija',MESA.x-38,MESA.y-92,'#6e4520',13,true);
 // Vasilhas guardadas / cheias no canto da sala.
 for(var i=0;i<TOTAL_VASILHAS;i++){
  var pos=GUARDAR[i];
  var mostrar=false,nivel=0;
  if(E.fase===0){ mostrar=i<E.guardadas; }
  else if(E.fase===1){
   if(E.modo==='cutscene'&&E.cutscene&&
      (E.cutscene.passos[E.cutscene.indice].id||'').indexOf('enche-')===0){
    mostrar=false; // na cutscene elas ficam enfileiradas junto a mesa
   }else{ mostrar=true; nivel=i<E.cheias?1:0; }
  }else{
   mostrar=i>=E.vendidas&&!(E.carregando&&i===E.vendidas);
   nivel=1;
  }
  if(mostrar) desenharVasilha(ctx,pos.x,pos.y,0.9,
   CORES_VASILHA[i%CORES_VASILHA.length],nivel);
 }
 // Cutscene do azeite: 10 vasilhas enfileiradas enchendo.
 if(E.modo==='cutscene'&&E.cutscene){
  var passo=E.cutscene.passos[E.cutscene.indice];
  if((passo.id||'').indexOf('enche-')===0){
   var etapaNum=parseInt(passo.id.slice(6),10);
   var t=E.reduzido?1:clamp(E.cutscene.tempo/2.4,0,1);
   var cheiasVisiveis=(etapaNum-1)*3.4+t*3.4;
   for(var j=0;j<TOTAL_VASILHAS;j++){
    var vx=210+j*58, vy=438;
    var nivelJ=clamp(cheiasVisiveis-j,0,1);
    desenharVasilha(ctx,vx,vy,0.92,
     CORES_VASILHA[j%CORES_VASILHA.length],nivelJ);
    if(nivelJ>0&&nivelJ<1){
     ctx.strokeStyle='#e8b93d'; ctx.lineWidth=5; ctx.lineCap='round';
     ctx.beginPath();
     ctx.moveTo(MESA.x-38,MESA.y-72);
     ctx.quadraticCurveTo((MESA.x+vx)/2,360,vx,vy-44);
     ctx.stroke();
    }
   }
   texto(ctx,'o azeite não acaba',500,386,'#fff8e6',20,true);
  }
  if(passo.id==='orando'){
   ctx.fillStyle='rgba(255,217,77,.20)';
   ctx.beginPath();
   ctx.moveTo(742,92); ctx.lineTo(802,92);
   ctx.lineTo(852,392); ctx.lineTo(692,392);
   ctx.closePath(); ctx.fill();
   texto(ctx,'🙏',ORACAO.x,ORACAO.y-118,'#ffd94d',30,true);
  }
 }
 // Porta da frente (embaixo, no meio).
 ret(ctx,452,500,96,74,'#5b3a1e');
 if(E.portaAberta){
  ctx.fillStyle='#8a5a33';
  ctx.beginPath();
  ctx.moveTo(452,500); ctx.lineTo(408,524);
  ctx.lineTo(408,596); ctx.lineTo(452,574);
  ctx.closePath(); ctx.fill();
  ret(ctx,462,508,76,66,'#3a2a18');
 }else{
  ret(ctx,458,506,84,68,'#8a5a33');
  ctx.strokeStyle='#5b3a1e'; ctx.lineWidth=3;
  [478,500,522].forEach(function(x){
   ctx.beginPath(); ctx.moveTo(x,506); ctx.lineTo(x,574); ctx.stroke();
  });
  circulo(ctx,528,542,6,'#ffd94d');
 }
 texto(ctx,'porta',500,494,'#fff8e6',13,true);
 // Pessoas da casa.
 desenharFilhos(ctx);
 if(E.vizinho.visivel&&E.fase===2){
  desenharPessoa(ctx,E.vizinho.x,E.vizinho.y,{
   roupa:'#2e7a4f',cabelo:'#241812',barba:'#241812',rotulo:'Comprador'});
 }
 if(E.cobrador.visivel){
  desenharPessoa(ctx,E.cobrador.x,E.cobrador.y,{
   roupa:'#3a3a44',faixa:'#17171c',cabelo:'#17100a',barba:'#17100a',
   escala:1.06,rotulo:'Credor'});
  ret(ctx,E.cobrador.x+24,E.cobrador.y-64,20,28,'#e8dcc8');
 }
 desenharJogadora(ctx);
 desenharMarcador(ctx,pontoInteracao());
}
function desenharCasaFachada(ctx,x,y,larg,cor,rotulo){
 ret(ctx,x-larg/2,y-120,larg,120,cor);
 ctx.fillStyle='#9c4a2f';
 ctx.beginPath();
 ctx.moveTo(x-larg/2-18,y-120);
 ctx.lineTo(x,y-178);
 ctx.lineTo(x+larg/2+18,y-120);
 ctx.closePath(); ctx.fill();
 ret(ctx,x-24,y-72,48,72,'#5b3a1e');
 ret(ctx,x-larg/2+22,y-96,42,42,'#bfe3f5');
 ret(ctx,x+larg/2-64,y-96,42,42,'#bfe3f5');
 if(rotulo) texto(ctx,rotulo,x,y-190,'#4a3319',15,true);
}
function desenharFora(ctx){
 ret(ctx,0,0,1000,620,'#a8d0f0');
 circulo(ctx,884,76,34,'#ffd94d');
 ctx.fillStyle='rgba(255,255,255,.92)';
 [[150,76],[420,58],[680,88]].forEach(function(n){
  ctx.beginPath();
  ctx.arc(n[0],n[1],26,0,Math.PI*2);
  ctx.arc(n[0]+32,n[1]+6,20,0,Math.PI*2);
  ctx.fill();
 });
 ret(ctx,0,330,1000,290,'#7fae5a');
 ret(ctx,0,452,1000,168,'#cbb27a');
 ctx.strokeStyle='rgba(122,74,33,.35)'; ctx.lineWidth=3;
 for(var x=30;x<1000;x+=74){
  ctx.beginPath(); ctx.moveTo(x,620); ctx.lineTo(x+44,452); ctx.stroke();
 }
 // Casa da viuva no meio e casas dos vizinhos dos lados.
 desenharCasaFachada(ctx,150,452,190,'#e6d3ae','');
 desenharCasaFachada(ctx,850,452,190,'#dfc9a8','');
 desenharCasaFachada(ctx,500,452,250,'#f0deb8','Casa da viúva');
 // Arvores.
 [[70,470],[930,470],[300,486],[716,486]].forEach(function(a){
  ret(ctx,a[0]-7,a[1]-54,14,54,'#7a4a21');
  circulo(ctx,a[0],a[1]-82,42,'#3f7a34');
  circulo(ctx,a[0]-30,a[1]-58,28,'#4c8a3e');
  circulo(ctx,a[0]+30,a[1]-58,28,'#4c8a3e');
 });
 // Vasilhas emprestadas esperando junto aos vizinhos.
 if(E.fase===0&&(E.etapa==='pegar-fora'||E.ajuda)){
  var proxRua=proximaVasilha();
  for(var i=0;i<TOTAL_VASILHAS;i++){
   var esperandoFilho=E.ajuda&&E.ajuda.indice===i&&!E.ajuda.carregando;
   if(E.pegadas[i]&&!esperandoFilho) continue;
   var pos=VASILHAS_FORA[i];
   desenharPessoa(ctx,pos.x+34,pos.y,{
    roupa:['#12568f','#2e7a4f','#a03a2a','#5b4a9e'][i%4],
    cabelo:'#241812',escala:0.92,
    rotulo:(i===proxRua||esperandoFilho)?'Vizinha':''});
   desenharVasilha(ctx,pos.x,pos.y,0.95,
    CORES_VASILHA[i%CORES_VASILHA.length],0);
  }
 }
 if(E.ajuda&&E.ajuda.cena==='fora'){
  desenharFilho(ctx,E.ajuda.filho,E.ajuda.x,E.ajuda.y,E.ajuda.passo,
   E.ajuda.andando,E.ajuda.carregando?E.ajuda:null,'Filho');
 }
 if(E.eliseu.visivel){
  desenharPessoa(ctx,E.eliseu.x,E.eliseu.y,{
   roupa:'#6b4a2a',faixa:'#4a3319',cabelo:'#e8e2d4',barba:'#e8e2d4',
   escala:1.04,rotulo:'Eliseu'});
 }
 desenharJogadora(ctx);
 desenharMarcador(ctx,pontoInteracao());
}
function desenhar(){
 if(!E||!E.canvas) return;
 if(!E.ctx){ try{ E.ctx=E.canvas.getContext('2d'); }catch(e){} }
 if(!E.ctx) return;
 var ctx=E.ctx;
 ctx.setTransform(1,0,0,1,0,0);
 ctx.fillStyle='#241708';
 ctx.fillRect(0,0,E.canvas.width,E.canvas.height);
 if(!isFinite(E.escala)||E.escala<=0||!isFinite(E.ox)||!isFinite(E.oy))redimensionar();
 ctx.setTransform(E.dpr*E.escala,0,0,E.dpr*E.escala,
  E.dpr*E.ox,E.dpr*E.oy);
 if(E.cena==='fora') desenharFora(ctx);
 else desenharCasa(ctx);
}

window.iniciarJogoViuva=iniciarJogoViuva;
window.fecharJogoViuva=function(){ fecharInterno(false); };
window.JOGO_VIUVA_DADOS={
 id:JOGO_ID,titulo:TITULO,descricao:DESCRICAO,
 finalTitulo:FINAL_TITULO,finalTexto:FINAL_TEXTO,finalRef:FINAL_REF,
 fases:FASES.map(function(f){
  return {titulo:f.titulo,historia:f.historia,ref:f.ref,versiculo:f.ref};
 }),
 iniciar:iniciarJogoViuva,
 fechar:function(){ fecharInterno(false); },
 estado:function(){ return E; }
};
})();
