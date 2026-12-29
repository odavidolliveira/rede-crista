// ===== Casais da Arca (jogo de memória leve) =====
// Padrao da Rede Crista (interface, sala, mesa, pause, layout):
// ver PADRAO-REDE-CRISTA.md na raiz do repo antes de mexer.
// Desenho do David: a arca em cima, balançando sobre as águas, e
// embaixo o mar azul com as cartinhas. Clicar nas cartas e achar os
// animais iguais — os casais de dois em dois (dois leões, duas
// zebras...), como em Gênesis 6-7. Sem biblioteca externa: DOM + CSS,
// leve no celular. Pausa no Menu Cristao: painel curto
// azul-marinho, itens alinhados, so Continuar dourado. Sem
// historia/regras no painel da pausa (David, 27/12/2026):
// regras so no item Regras.
//
// API (quem chama é o index.html, igual aos outros jogos):
//   window.iniciarJogoMemoria(container, callbacks)
//     callbacks: faseInicial, obterProgresso(id), salvarProgresso(id,p),
//       mostrarVersiculo(ref, elemento), avisarCriador(info), aoSair(),
//       aoConcluir(id, progresso), obterSupabase(), obterUsuario(),
//       restaurarEstado: o snapshot guardado (ou so o estado dele) para
//         continuar exatamente onde estava, abrindo pausado.
//   Continuar de onde parou: snapshot em localStorage na chave
//   'rc_jogo_em_andamento' = {jogo:'memoria', fase, estado, salvoEm},
//   salvo a cada ~2s jogando e ao esconder/fechar a pagina. Sair pelo
//   botao Sair limpa o snapshot; completar a fase guarda a proxima
//   fase com estado:null; completar o jogo limpa. Intros/fim de fase
//   sao faixa pequena no topo (cena limpa, Continuar pequeno).
//   Retorna {fechar, estado} ou null. window.JOGO_MEMORIA_DADOS expõe
//   os dados do card. Progresso id 'memoria': {faseMaxima, concluiu,
//   tentativas, pontos}, o mesmo formato que o merge da conta guarda.
(function(){
'use strict';

var JOGO_ID='memoria';
var TITULO='Casais da Arca';
var DESCRICAO='Jogo de memória leve: a arca balança lá em cima e, no mar azul aqui embaixo, as cartinhas escondem os animais. Vire duas cartas e ache os casais iguais — dois leões, duas zebras — de dois em dois, como Deus mandou Noé fazer.';
var FINAL_TITULO='Todos os casais dentro da arca!';
var FINAL_TEXTO='De dois em dois entraram na arca, macho e fêmea, como Deus ordenou a Noé — e o Senhor fechou a porta. Depois da chuva, Deus pôs o arco nas nuvens como sinal da aliança.';
var FINAL_REF='Gênesis 7:9';

// Cada casal é personalizado: carta do macho e carta da fêmea
// (leão e leoa, galo e galinha, burro e mula, cachorro e cadela...),
// com selo ♂/♀ e lacinho nela. Animal sem feminino próprio no
// português (elefante, hipopótamo, zebra...) fica com o mesmo nome
// nos dois e só o laço marca a fêmea — nada de inventar nome errado.
var ANIMAIS=[
 {id:'leao',emoji:'🦁',macho:'Leão',femea:'Leoa'},
 {id:'zebra',emoji:'🦓',macho:'Zebra',femea:'Zebra'},
 {id:'elefante',emoji:'🐘',macho:'Elefante',femea:'Elefante'},
 {id:'girafa',emoji:'🦒',macho:'Girafa',femea:'Girafa'},
 {id:'ovelha',emoji:'🐑',macho:'Carneiro',femea:'Ovelha'},
 {id:'pomba',emoji:'🕊️',macho:'Pombo',femea:'Pomba'},
 {id:'cavalo',emoji:'🐴',macho:'Cavalo',femea:'Égua'},
 {id:'camelo',emoji:'🐫',macho:'Camelo',femea:'Camela'},
 {id:'urso',emoji:'🐻',macho:'Urso',femea:'Ursa'},
 {id:'coelho',emoji:'🐇',macho:'Coelho',femea:'Coelha'},
 {id:'tartaruga',emoji:'🐢',macho:'Tartaruga',femea:'Tartaruga'},
 {id:'galo',emoji:'🐓',macho:'Galo',femea:'Galinha'},
 {id:'macaco',emoji:'🐒',macho:'Macaco',femea:'Macaca'},
 {id:'porco',emoji:'🐷',macho:'Porco',femea:'Porca'},
 {id:'boi',emoji:'🐮',macho:'Boi',femea:'Vaca'},
 {id:'cabra',emoji:'🐐',macho:'Bode',femea:'Cabra'},
 {id:'pato',emoji:'🦆',macho:'Pato',femea:'Pata'},
 {id:'coruja',emoji:'🦉',macho:'Coruja',femea:'Coruja'},
 {id:'raposa',emoji:'🦊',macho:'Raposo',femea:'Raposa'},
 {id:'lobo',emoji:'🐺',macho:'Lobo',femea:'Loba'},
 {id:'tigre',emoji:'🐯',macho:'Tigre',femea:'Tigresa'},
 {id:'panda',emoji:'🐼',macho:'Panda',femea:'Panda'},
 {id:'borboleta',emoji:'🦋',macho:'Borboleta',femea:'Borboleta'},
 {id:'abelha',emoji:'🐝',macho:'Zangão',femea:'Abelha'},
 {id:'pinguim',emoji:'🐧',macho:'Pinguim',femea:'Pinguim'},
 {id:'hipopotamo',emoji:'🦛',macho:'Hipopótamo',femea:'Hipopótamo'},
 {id:'rinoceronte',emoji:'🦏',macho:'Rinoceronte',femea:'Rinoceronte'},
 {id:'canguru',emoji:'🦘',macho:'Canguru',femea:'Canguru'},
 {id:'esquilo',emoji:'🐿️',macho:'Esquilo',femea:'Esquilo'},
 {id:'morcego',emoji:'🦇',macho:'Morcego',femea:'Morcego'},
 {id:'jacare',emoji:'🐊',macho:'Jacaré',femea:'Jacaré'},
 {id:'aguia',emoji:'🦅',macho:'Águia',femea:'Águia'},
 {id:'cisne',emoji:'🦢',macho:'Cisne',femea:'Cisne'},
 {id:'peru',emoji:'🦃',macho:'Peru',femea:'Perua'},
 {id:'gato',emoji:'🐱',macho:'Gato',femea:'Gata'},
 {id:'cachorro',emoji:'🐶',macho:'Cachorro',femea:'Cadela'},
 {id:'rato',emoji:'🐭',macho:'Rato',femea:'Rata'},
 {id:'burro',emoji:'🫏',macho:'Burro',femea:'Mula'},
 {id:'foca',emoji:'🦭',macho:'Foca',femea:'Foca'},
 {id:'ourico',emoji:'🦔',macho:'Ouriço',femea:'Ouriço'}
];

var FASES=[
 {titulo:'Fase 1 — De dois em dois',ref:'Gênesis 6:19-20',casais:6,colunas:4,
  espiada:2600,
  historia:'Deus manda Noé fazer a arca e avisa: de todo ser vivente, dois de cada espécie entrarão na arca para conservar a vida. A arca já balança sobre as águas — agora ache os casais escondidos nas cartinhas do mar.',
  objetivo:'Vire duas cartas e ache os 6 casais: macho e fêmea de cada animal.'},
 {titulo:'Fase 2 — Entraram na arca',ref:'Gênesis 7:8-9',casais:8,colunas:4,
  espiada:1800,
  historia:'Os animais vêm vindo de dois em dois: aves, gado e tudo o que rasteja sobre a terra. Entraram com Noé na arca, macho e fêmea, como Deus ordenou. São mais casais desta vez — preste atenção onde cada um se esconde.',
  objetivo:'Ache os 8 casais de macho e fêmea, com menos tentativas.'},
 {titulo:'Fase 3 — O Senhor fechou a porta',ref:'Gênesis 7:16',casais:10,colunas:5,
  espiada:3600,
  historia:'A chuva vem vindo e a arca balança mais forte. Faltam os últimos casais: olhe bem as cartas antes de elas se esconderem. Quando todos entrarem, o Senhor fecha a porta.',
  objetivo:'Ache os 10 casais de macho e fêmea, depois da espiada.'}
];
// Fases 4 a 36 (David pediu mais niveis): os casais sobem de 11 ate
// 24 e depois ficam em 24, com especies novas entrando no baralho.
// As 3 primeiras ficam exatamente como eram (progresso/trofeus).
(function(){
 var capitulos=[
  ['A chuva caindo','Gênesis 7:12',
   'A chuva cai sobre a terra e as águas sobem, mas dentro da arca cada casal está guardado por Deus.'],
  ['As águas prevalecem','Gênesis 7:24',
   'As águas prevaleceram sobre a terra, e a arca flutua sobre elas com todos os casais dentro.'],
  ['Deus se lembra de Noé','Gênesis 8:1',
   'Deus fez passar um vento sobre a terra, e as águas começaram a baixar. Os casais esperam a hora de sair.'],
  ['A pomba volta','Gênesis 8:11',
   'A pomba voltou trazendo uma folha de oliveira: as águas estão baixando e a terra seca vem aí.'],
  ['Saiam da arca','Gênesis 8:16-17',
   'Deus manda Noé sair da arca com sua família e todos os animais, para povoarem a terra outra vez.'],
  ['A aliança e o arco','Gênesis 9:13',
   'Deus põe o arco nas nuvens como sinal da aliança com Noé e com todos os seres viventes.']];
 for(var n=4;n<=36;n++){
  var casais=Math.min(24,10+(n-3));
  var cap=capitulos[Math.min(capitulos.length-1,Math.floor((n-4)/6))];
  FASES.push({
   titulo:'Fase '+n+' — '+cap[0],ref:cap[1],casais:casais,
   colunas:casais<=10?5:6,
   espiada:Math.min(6500,1800+casais*180),
   historia:cap[2],
   objetivo:'Ache os '+casais+' casais de macho e fêmea, depois da espiada.'});
 }
})();

var E=null;

function el(tag,classe,texto){
 var e=document.createElement(tag);
 if(classe) e.className=classe;
 if(texto!==undefined) e.textContent=texto;
 return e;
}
function clamp(v,a,b){ return Math.max(a,Math.min(b,v)); }
function embaralhar(lista){
 var a=lista.slice();
 for(var i=a.length-1;i>0;i--){
  var j=Math.floor(Math.random()*(i+1));
  var t=a[i]; a[i]=a[j]; a[j]=t;
 }
 return a;
}
function formatarTempo(seg){
 seg=Math.max(0,Math.floor(seg));
 var m=Math.floor(seg/60), s=seg%60;
 return m+':'+(s<10?'0':'')+s;
}

var CSS_JM=[
'.jm-tela{position:fixed;inset:0;z-index:999;overflow:hidden;overscroll-behavior:none;touch-action:manipulation;display:flex;flex-direction:column;font-family:Poppins,Noto Color Emoji,Segoe UI Emoji,Apple Color Emoji,Arial,sans-serif;background:linear-gradient(180deg,#cfeafb 0%,#9fd2f0 19%,#3d8fc9 20%,#1f6dab 100%)}',
'.jm-tela button,.jm-tela textarea{font-family:inherit;font-weight:600;touch-action:manipulation}',
'.jm-ceu{position:relative;flex:none;height:15%;min-height:96px;overflow:hidden}',
'.jm-sol{position:absolute;top:8px;left:14px;font-size:24px;opacity:.85}',
'.jm-nuvem{position:absolute;font-size:20px;opacity:.7}',
'@keyframes jm-deriva{from{transform:translateX(-8px)}to{transform:translateX(26px)}}',
'.jm-arca-wrap{position:absolute;left:50%;bottom:6px;transform:translateX(-50%);text-align:center}',
'@keyframes jm-balanco{0%,100%{transform:translateX(-50%) rotate(-2.4deg) translateY(0)}50%{transform:translateX(-50%) rotate(2.4deg) translateY(-5px)}}',
'.jm-arca{width:clamp(124px,36vw,184px);line-height:0}.jm-arca svg{width:100%;height:auto;display:block}',
'.jm-dentro{position:absolute;left:50%;top:30%;transform:translateX(-50%);z-index:2;display:flex;flex-wrap:wrap;justify-content:center;gap:1px;width:52%;font-size:clamp(12.5px,3.4vw,17px);min-height:1.2em;text-shadow:0 1px 3px rgba(255,255,255,.8)}',
'.jm-ondas{position:absolute;left:-44px;right:0;bottom:-4px;height:26px;pointer-events:none;background:radial-gradient(circle at 14px -4px,transparent 15px,rgba(255,255,255,.55) 16px,transparent 17px);background-size:44px 26px;animation:jm-onda 3.2s linear infinite;will-change:transform}',
'@keyframes jm-onda{from{transform:translateX(0)}to{transform:translateX(44px)}}',
'.jm-hud{position:absolute;top:0;left:0;right:0;z-index:4;display:flex;justify-content:flex-end;align-items:center;box-sizing:border-box;padding:10px 12px;pointer-events:none;color:#123a5c}',
'.jm-hud-esq{display:flex;flex-direction:column;gap:2px;min-width:0;overflow-wrap:break-word;text-shadow:0 1px 3px rgba(255,255,255,.8)}',
'.jm-hud-esq b{font-size:15px}.jm-hud-esq span{font-size:12.5px;line-height:1.35;font-weight:600}',
'.jm-hud-dir{display:flex;align-items:center;gap:10px;justify-content:flex-end}.jm-fase-chip{font-size:12px;font-weight:700;color:#123a5c;background:rgba(255,255,255,.88);border:1.5px solid rgba(255,201,39,.8);border-radius:999px;padding:4px 11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}',
'.jm-btn-topo{pointer-events:auto;width:46px;height:46px;flex:none;border-radius:50%;border:1.5px solid rgba(18,58,92,.18);background:rgba(255,255,255,.97);color:#123a5c;cursor:pointer;line-height:0;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(8,45,80,.25);padding:0}.jm-btn-topo svg{width:21px;height:21px;display:block}',
'.jm-contador{background:rgba(255,255,255,.88);border:1.5px solid rgba(255,201,39,.8);border-radius:999px;padding:4px 11px;font-size:12.5px;font-weight:bold;color:#123a5c;box-sizing:border-box;text-align:center;line-height:1.3;white-space:nowrap;flex:none}',
'.jm-faixa{width:min(560px,100%);display:flex;align-items:center;gap:7px;box-sizing:border-box}',
'.jm-mar{position:relative;flex:1;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:10px 12px calc(14px + env(safe-area-inset-bottom));box-sizing:border-box}',
'.jm-grade{--jm-gap:clamp(7px,2vw,12px);display:flex;flex-wrap:wrap;justify-content:center;align-content:center;gap:var(--jm-gap);width:min(560px,100%);max-height:100%}.jm-grade-grande{--jm-gap:clamp(4px,1.4vw,8px)}.jm-grade-grande .jm-frente .jm-emoji{font-size:clamp(19px,5.6vw,34px)}.jm-grade-grande .jm-frente .jm-nome{font-size:clamp(8.5px,2.4vw,11px)}.jm-grade-grande .jm-verso{font-size:clamp(15px,4.4vw,22px)}.jm-grade-grande .jm-verso small{display:none}.jm-grade-grande .jm-sexo{font-size:12px}.jm-grade-grande .jm-laco{font-size:11px;right:16px}',
'.jm-carta{position:relative;flex:0 0 calc((100% - (var(--jm-colunas,4) - 1)*var(--jm-gap))/var(--jm-colunas,4));aspect-ratio:3/4;border:0;padding:0;background:transparent;cursor:pointer;perspective:600px;-webkit-tap-highlight-color:transparent}',
'.jm-carta:focus-visible{outline:3px solid #ffd94d;outline-offset:2px;border-radius:14px}',
'.jm-carta-inner{position:absolute;inset:0;transition:transform .38s ease;transform-style:preserve-3d}',
'.jm-carta.virada .jm-carta-inner{transform:rotateY(180deg)}',
'.jm-face{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;border-radius:14px;backface-visibility:hidden;-webkit-backface-visibility:hidden;box-sizing:border-box;overflow:hidden}',
'.jm-verso{background:linear-gradient(160deg,#3f9ad6,#1a5f9e);border:2px solid rgba(255,255,255,.75);box-shadow:0 5px 12px rgba(8,45,80,.4);color:#fff;font-size:clamp(20px,6vw,32px)}',
'.jm-verso small{font-size:clamp(10px,2.6vw,12px);font-weight:bold;letter-spacing:1px;opacity:.9}',
'.jm-frente{background:linear-gradient(170deg,#fffdf4,#ffefc4);border:2px solid #e8b93d;box-shadow:0 5px 12px rgba(8,45,80,.35);transform:rotateY(180deg)}',
'.jm-frente .jm-emoji{font-size:clamp(28px,9vw,52px);line-height:1.05}',
'.jm-frente .jm-nome{font-size:clamp(10.5px,3vw,13px);font-weight:bold;color:#6b4a2a;line-height:1.1;text-align:center;padding:0 2px}',
'.jm-sexo{position:absolute;top:4px;left:6px;font-size:15px;font-weight:bold;line-height:1}',
'.jm-sexo-m{color:#1a73c9}.jm-sexo-f{color:#d63384}',
'.jm-laco{position:absolute;top:2px;right:22px;font-size:15px;line-height:1}',
'.jm-carta{animation:jm-lancar .45s ease both}',
'@keyframes jm-lancar{from{opacity:0;transform:translateY(26px) rotate(-5deg) scale(.8)}to{opacity:1;transform:translateY(0) rotate(0) scale(1)}}',
'.jm-carta.achada{cursor:default}',
'.jm-carta.achada .jm-frente{background:linear-gradient(170deg,#eaffea,#c8f2c8);border-color:#2e8a4f;box-shadow:0 0 0 3px rgba(46,138,79,.45),0 5px 12px rgba(8,45,80,.3)}',
'.jm-carta.achada .jm-frente:after{content:"✓";position:absolute;top:3px;right:7px;color:#2e8a4f;font-weight:bold;font-size:15px}',
'.jm-fala{position:absolute;top:52px;left:50%;transform:translateX(-50%);z-index:5;width:max-content;max-width:min(620px,92vw);box-sizing:border-box;overflow-wrap:break-word;line-height:1.4;background:rgba(255,248,230,.97);color:#4a3319;border-radius:22px;padding:7px 15px;font-weight:bold;font-size:13px;text-align:center;box-shadow:0 6px 20px rgba(0,0,0,.3);pointer-events:none}',
'.jm-leaozao{position:absolute;inset:0;z-index:8;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;background:rgba(20,40,70,.35);pointer-events:none;text-align:center;padding:16px;box-sizing:border-box}',
'.jm-leaozao .jm-leao{font-size:clamp(150px,52vw,280px);line-height:1;animation:jm-rugir 1.6s ease-in-out 3}',
'@keyframes jm-rugir{0%,100%{transform:scale(1) rotate(-2deg)}30%{transform:scale(1.14) rotate(2deg)}55%{transform:scale(1.05) rotate(-1deg)}}',
'.jm-leaozao b{color:#fff;font-size:clamp(17px,5vw,24px);text-shadow:0 2px 8px rgba(0,0,0,.65);overflow-wrap:break-word}',
'.jm-painel{position:absolute;inset:0;z-index:7;overflow:hidden;display:flex;align-items:center;justify-content:center;background:rgba(5,25,45,.55);padding:16px;box-sizing:border-box}',
'.jm-caixa{background:rgba(13,32,54,.97);color:#eef4fb;border:1px solid rgba(255,255,255,.25);border-radius:18px;padding:20px 22px;max-width:660px;width:100%;max-height:min(94dvh,100%);overflow:auto;touch-action:pan-y;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;overflow-wrap:break-word;box-shadow:0 18px 50px rgba(0,0,0,.5);box-sizing:border-box}',
'.jm-caixa h3{margin:4px 0 8px;font-size:20px;color:#fff}',
'.jm-tag{letter-spacing:2px;font-size:11.5px;font-weight:bold;color:#ffd94d;margin:0}',
'.jm-ref2{color:#b9c9da;font-size:12.5px}',
'.jm-historia{font-size:15px;line-height:1.55}',
'.jm-objetivo{font-size:13px;color:#ffd94d;font-weight:bold;line-height:1.5}',
'.jm-verso-box{font-family:Lora,Georgia,serif;background:rgba(255,255,255,.07);border-left:4px solid #ffd94d;border-radius:8px;padding:12px 14px;margin:12px 0;line-height:1.65}',
'.jm-verso-box .ref{color:#ffd94d;font-weight:bold;font-size:13px;margin:0 0 6px}',
'.jm-linha-botoes{display:flex;gap:10px;flex-wrap:wrap;margin-top:16px;flex:none}',
'.jm-linha-botoes button{flex:1;min-width:min(140px,100%);overflow-wrap:break-word;white-space:normal;border:0;border-radius:12px;padding:15px 16px;font-size:15px;font-weight:bold;cursor:pointer;color:#fff}',
'.jm-azul{background:#1a73c9}.jm-vermelho{background:#c92b3a}.jm-amarelo{background:#e8b93d;color:#3a2c00!important}.jm-preto{background:#111}.jm-verde{background:#2e8a4f}',
'.jm-caixa textarea{width:100%;box-sizing:border-box;border-radius:10px;padding:10px;font-size:16px}',
// Menu Cristao (padrao escolhido pelo David, 27/12/2026): painel
// azul-marinho tema unico da rede, itens alinhados com icone
// desenhado, so Continuar dourado em destaque, sem colorido.
'.jm-menu-padrao{background:linear-gradient(180deg,#0a1f3d,#123a6d)!important;color:#fff;border:1px solid rgba(232,197,106,.45);border-radius:24px;padding:22px 18px;max-width:420px;box-shadow:0 18px 44px rgba(0,0,0,.45);width:100%;max-height:100%;overflow:auto;box-sizing:border-box}',
'.jm-menu-padrao h3{font-size:19px;margin:0 0 4px;color:#fff}',
'.jm-menu-sub{color:#9db8dd;font-size:12px;font-weight:700;letter-spacing:1.6px;text-transform:uppercase;margin:0 0 12px}',
'.jm-menu-info{color:#dbeafe;font-size:13.5px;font-weight:700;line-height:1.5;margin:0 0 4px}',
'.jm-menu-info:last-of-type{margin-bottom:16px}',
'.jm-menu-item{display:flex;align-items:center;gap:12px;width:100%;box-sizing:border-box;text-align:left;cursor:pointer;border:1.5px solid rgba(232,197,106,.45);background:rgba(255,255,255,.07);color:#fff;border-radius:16px;padding:16px;margin:0 0 10px;font-size:16px;font-weight:800}',
'.jm-menu-item svg{width:20px;height:20px;flex:none;fill:none;stroke:#f2d67e;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}',
'.jm-menu-item.destaque{background:linear-gradient(180deg,#f2d67e,#c9a13b);color:#0a1f3d;border:0}',
'.jm-menu-item.destaque svg{stroke:#0a1f3d}',
'.jm-menu-item.sair{color:#ffb4ab}.jm-menu-item.sair svg{stroke:#ffb4ab}',
'.jm-caixa-cena.jm-menu-padrao{max-width:min(420px,96vw);max-height:92dvh;padding:22px 18px}',
// Cutscene/intro limpa (pedido do David): faixa discreta no TOPO, texto
// pequeno e rolavel, cena visivel embaixo, Continuar pequeno (padrao
// do Ministerio de Jesus: pilula de 9px/18px, nao botaozao).
'.jm-painel-cena{background:transparent;align-items:flex-start;padding:8px;pointer-events:none}',
'.jm-caixa-cena{pointer-events:auto;display:flex;flex-direction:column;max-width:min(680px,96vw);max-height:min(38dvh,340px);padding:9px 13px;border-radius:14px;background:rgba(13,32,54,.92)}',
'.jm-cena-texto{overflow:auto;min-height:0;flex:1;touch-action:pan-y;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}',
'.jm-caixa-cena h3{margin:2px 0 4px;font-size:15px}',
'.jm-caixa-cena .jm-tag{font-size:11.5px;letter-spacing:1.5px}',
'.jm-caixa-cena .jm-ref2{font-size:12.5px;margin:2px 0}',
'.jm-caixa-cena .jm-historia{font-size:15px;line-height:1.42;margin:5px 0}',
'.jm-caixa-cena .jm-objetivo{font-size:13px;line-height:1.4;margin:5px 0}',
'.jm-caixa-cena .jm-verso-box{padding:7px 10px;margin:7px 0;font-size:13px;line-height:1.45}',
'.jm-caixa-cena .jm-verso-box .ref{font-size:11.5px;margin:0 0 3px}',
'.jm-caixa-cena .jm-linha-botoes{margin-top:8px;justify-content:flex-end;flex:none}',
'.jm-caixa-cena .jm-linha-botoes button{flex:none;min-width:0;padding:9px 18px;font-size:15px;border-radius:999px;box-shadow:0 6px 18px rgba(0,0,0,.35)}',
// Painel final de fase: mesmo padrao do OvelhaDoku - caixa bonita
// CENTRALIZADA, versiculo inteiro em destaque e botoes alinhados em
// grade, sem faixa no topo escondendo o versiculo.
'.jm-painel-final{background:rgba(5,25,45,.55);align-items:center;justify-content:center;padding:14px;pointer-events:auto}',
'.jm-caixa-final{width:100%;max-width:min(520px,100%);max-height:92dvh;overflow:auto;padding:18px 18px 16px;border-radius:22px;border:2px solid #bcd9ef;border-top:7px solid #e8b93d;background:linear-gradient(180deg,#ffffff,#eef6fd);color:#33506b;text-align:center;box-shadow:0 18px 44px rgba(5,25,45,.45)}',
'.jm-caixa-final .jm-cena-texto{overflow:visible;flex:none}',
'.jm-caixa-final .jm-tag{color:#5b84a8;font-size:11px}',
'.jm-caixa-final h3{font-size:23px;line-height:1.2;color:#123a5c;margin:5px 0 6px}',
'.jm-caixa-final .jm-historia{font-size:14.5px;line-height:1.45;margin:0 0 10px;color:#33506b}',
'.jm-caixa-final .jm-objetivo{display:inline-block;background:#e3f0fa;border:1px solid #bcd9ef;border-radius:999px;padding:6px 13px;font-size:12.5px;line-height:1.45;margin:0 0 4px;color:#2c5a7c}',
'.jm-caixa-final .jm-verso-box{background:#fff8e6;border:2px solid #e8b93d;border-left:7px solid #e8b93d;border-radius:14px;padding:13px 15px;margin:12px 0 2px;font-size:15.5px;line-height:1.6;color:#4a3319;text-align:left}',
'.jm-caixa-final .jm-verso-box .ref{color:#a86e00;font-size:13px;margin:0 0 5px;text-align:center}',
'.jm-caixa-final .jm-verso-box .verso{font-size:15.5px;line-height:1.6;margin:4px 0}',
'.jm-caixa-final .jm-verso-box .acoes{justify-content:center;margin-top:8px}',
'.jm-caixa-final .jm-verso-box .acoes button{border:1px solid #e8b93d;background:#fff;color:#a86e00;border-radius:999px;padding:7px 16px;font-size:13px;font-weight:800;cursor:pointer}',
'.jm-caixa-final .jm-linha-botoes{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-top:14px;justify-content:stretch}',
'.jm-caixa-final .jm-linha-botoes button{width:100%;min-width:0;min-height:52px;padding:12px 10px;font-size:15px;border-radius:14px;box-shadow:0 3px 0 rgba(18,58,92,.3)}',
'.jm-caixa-final .jm-linha-botoes button:first-child:nth-last-child(3){grid-column:1/-1}',
// Vitoria no tema unico da rede (David, 27/12/2026): painel
// azul-marinho Menu Cristao, versiculo uma vez, so Proxima e Sair.
'.jm-caixa-final.jm-menu-padrao{background:linear-gradient(180deg,#0a1f3d,#123a6d);border:1px solid rgba(232,197,106,.45);border-top:1px solid rgba(232,197,106,.45);color:#fff;text-align:left;max-width:min(420px,100%)}',
'.jm-caixa-final.jm-menu-padrao .jm-tag{color:#9db8dd}',
'.jm-caixa-final.jm-menu-padrao h3{color:#fff;font-size:21px}',
'.jm-caixa-final.jm-menu-padrao .jm-historia{color:#dbeafe}',
'.jm-caixa-final.jm-menu-padrao .jm-ganho{color:#f2d67e;font-size:13px;font-weight:800;margin:0 0 4px}',
'.jm-caixa-final.jm-menu-padrao>.jm-menu-item:first-of-type{margin-top:14px}',
'.jm-caixa-final.jm-menu-padrao>.jm-menu-item:last-of-type{margin-bottom:0}',
'.jm-tela.jm-em-cena .jm-hud,.jm-tela.jm-em-cena .jm-faixa{opacity:0}',
'@media (prefers-reduced-motion: reduce){.jm-arca-wrap,.jm-nuvem,.jm-ondas,.jm-carta,.jm-leaozao .jm-leao{animation:none}.jm-carta-inner{transition:none}}'
].join('\n');

function injetarCss(){
 ligarTecladoVisualSolo();
 if(document.getElementById('jogo-memoria-css')) return;
 var style=document.createElement('style');
 style.id='jogo-memoria-css';
 style.textContent=CSS_JM;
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
   Math.min(FASES.length,Math.max(0,p.faseMaxima||0))),
  trofeuLeao:p.trofeuLeao||0,trofeuElefante:p.trofeuElefante||0,
  trofeuPreguica:p.trofeuPreguica||0,pontosV3:1};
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

// ===== Continuar de onde parou (snapshot rc_jogo_em_andamento) =====
var CHAVE_SNAPSHOT='rc_jogo_em_andamento';
function numeroOk(v){ return typeof v==='number'&&isFinite(v); }
function gravarSnapshot(fase,estado){
 try{
  localStorage.setItem(CHAVE_SNAPSHOT,JSON.stringify(
   {jogo:JOGO_ID,fase:fase,estado:estado,salvoEm:Date.now()}));
  if(E) E.ultimoSnapshot=Date.now();
 }catch(e){}
}
function limparSnapshotSeMeu(){
 try{
  var atual=JSON.parse(localStorage.getItem(CHAVE_SNAPSHOT)||'null');
  if(atual&&atual.jogo===JOGO_ID) localStorage.removeItem(CHAVE_SNAPSHOT);
 }catch(e){}
}
// So salva jogando (ou pausado no meio da partida): painel de fase
// completa/intro nunca sobrescreve o snapshot da proxima fase.
function salvarSnapshot(){
 if(!E||E.fechado) return;
 if(E.modo!=='jogando'&&E.modo!=='pause') return;
 if(!E.cartas.length||E.achados>=FASES[E.fase].casais) return;
 var abertas=E.abertas;
 gravarSnapshot(E.fase,{
  v:1,fase:E.fase,
  cartas:E.cartas.map(function(c){
   return {animal:c.animal.id,sexo:c.sexo,achada:!!c.achada,
    // virada so a carta aberta esperando o par (a espiada nao conta)
    virada:!c.achada&&abertas.indexOf(c)>=0};
  }),
  achados:E.achados,tentativas:E.tentativas,
  segundos:E.segundos,tempoTotal:E.tempoTotal,casaisSomados:E.casaisSomados});
}
function salvarSnapshotThrottle(){
 if(E&&Date.now()-(E.ultimoSnapshot||0)>=2000) salvarSnapshot();
}
// Completou a fase: proxima fase com estado:null; completou o jogo: limpa.
function snapshotFaseCompleta(){
 if(E.fase>=FASES.length-1) limparSnapshotSeMeu();
 else gravarSnapshot(Math.min(E.fase+1,FASES.length-1),null);
}
function ligarSnapshot(){
 ouvir(document,'visibilitychange',function(){
  if(document.visibilityState==='hidden') salvarSnapshot();
 });
 ouvir(window,'pagehide',function(){ salvarSnapshot(); });
}
// Aceita o snapshot inteiro {jogo,fase,estado} ou so o estado.
// Snapshot de outro jogo e ignorado (e nunca apagado aqui).
function lerRestaurar(callbacks){
 var r=callbacks.restaurarEstado;
 if(!r||typeof r!=='object') return null;
 if(r.jogo&&r.jogo!==JOGO_ID) return null;
 if('estado' in r||'fase' in r&&r.jogo===JOGO_ID)
  return {fase:numeroOk(r.fase)?clamp(Math.floor(r.fase),0,FASES.length-1):null,
   estado:(r.estado&&typeof r.estado==='object')?r.estado:null,
   tinhaEstado:r.estado!==null&&r.estado!==undefined};
 return {fase:numeroOk(r.fase)?clamp(Math.floor(r.fase),0,FASES.length-1):null,
  estado:r,tinhaEstado:true};
}
// Valida/normaliza o estado guardado; parcial/velho -> null (fallback
// para a intro normal, sem quebrar e sem apagar o progresso).
function validarEstado(estado,fase){
 if(!estado||!Array.isArray(estado.cartas)) return null;
 var total=FASES[fase].casais*2;
 if(estado.cartas.length!==total) return null;
 var porAnimal={},cartas=[],i,c,animal;
 for(i=0;i<total;i++){
  c=estado.cartas[i];
  if(!c||typeof c!=='object') return null;
  animal=null;
  for(var j=0;j<ANIMAIS.length;j++)
   if(ANIMAIS[j].id===c.animal) animal=ANIMAIS[j];
  if(!animal||(c.sexo!=='m'&&c.sexo!=='f')) return null;
  porAnimal[animal.id]=porAnimal[animal.id]||{};
  if(porAnimal[animal.id][c.sexo]) return null; // macho/femea repetidos
  porAnimal[animal.id][c.sexo]=true;
  cartas.push({animal:animal,sexo:c.sexo,achada:!!c.achada,
   virada:!!c.virada&&!c.achada});
 }
 if(Object.keys(porAnimal).length!==FASES[fase].casais) return null;
 // casal achado so vale com as duas cartas; virada solta: no maximo uma
 var achadaPorAnimal={},viradas=0,achados=0;
 cartas.forEach(function(carta){
  if(carta.achada) achadaPorAnimal[carta.animal.id]=
   (achadaPorAnimal[carta.animal.id]||0)+1;
 });
 cartas.forEach(function(carta){
  if(carta.achada&&achadaPorAnimal[carta.animal.id]!==2){
   carta.achada=false; carta.virada=false;
  }
  if(carta.achada) achados++;
  if(carta.virada){ viradas++; if(viradas>1) carta.virada=false; }
 });
 achados=achados/2;
 if(achados>=FASES[fase].casais) return null; // ja estava completa
 return {cartas:cartas,achados:achados,
  tentativas:numeroOk(estado.tentativas)?Math.max(0,Math.floor(estado.tentativas)):0,
  segundos:numeroOk(estado.segundos)?Math.max(0,Math.floor(estado.segundos)):0,
  tempoTotal:numeroOk(estado.tempoTotal)?Math.max(0,Math.floor(estado.tempoTotal)):0,
  casaisSomados:numeroOk(estado.casaisSomados)?Math.max(0,Math.floor(estado.casaisSomados)):0};
}

// ===== Som leve (respeita o alarido desligado) =====
function tocarNotas(notas){
 try{
  if(typeof alaridoLigado==='function'&&!alaridoLigado()) return;
  var AC=window.AudioContext||window.webkitAudioContext;
  if(!AC) return;
  if(!E.audio) E.audio=new AC();
  if(E.audio.state==='suspended') E.audio.resume();
  var t0=E.audio.currentTime;
  notas.forEach(function(n,i){
   var osc=E.audio.createOscillator(), g=E.audio.createGain();
   osc.type='sine'; osc.frequency.value=n;
   g.gain.setValueAtTime(0.0001,t0+i*0.11);
   g.gain.exponentialRampToValueAtTime(0.14,t0+i*0.11+0.02);
   g.gain.exponentialRampToValueAtTime(0.0001,t0+i*0.11+0.22);
   osc.connect(g); g.connect(E.audio.destination);
   osc.start(t0+i*0.11); osc.stop(t0+i*0.11+0.25);
  });
 }catch(e){}
}

function rugirLeao(){
 try{
  if(typeof alaridoLigado==='function'&&!alaridoLigado()) return;
  var AC=window.AudioContext||window.webkitAudioContext;
  if(!AC) return;
  if(!E.audio) E.audio=new AC();
  if(E.audio.state==='suspended') E.audio.resume();
  var ctx=E.audio,t0=ctx.currentTime;
  var osc=ctx.createOscillator(),g=ctx.createGain(),f=ctx.createBiquadFilter();
  osc.type='sawtooth';
  osc.frequency.setValueAtTime(82,t0);
  osc.frequency.exponentialRampToValueAtTime(46,t0+1.5);
  f.type='lowpass'; f.frequency.value=420;
  g.gain.setValueAtTime(0.0001,t0);
  g.gain.exponentialRampToValueAtTime(0.32,t0+0.18);
  g.gain.setValueAtTime(0.32,t0+1.1);
  g.gain.exponentialRampToValueAtTime(0.0001,t0+1.7);
  osc.connect(f); f.connect(g); g.connect(ctx.destination);
  osc.start(t0); osc.stop(t0+1.75);
 }catch(e){}
}
function trombetearElefante(){
 try{
  if(typeof alaridoLigado==='function'&&!alaridoLigado()) return;
  var AC=window.AudioContext||window.webkitAudioContext;
  if(!AC) return;
  if(!E.audio) E.audio=new AC();
  if(E.audio.state==='suspended') E.audio.resume();
  var ctx=E.audio,t0=ctx.currentTime;
  var osc=ctx.createOscillator(),g=ctx.createGain(),f=ctx.createBiquadFilter();
  osc.type='sawtooth';
  // Tromba pra frente: o som sobe e treme, igual trombeta de elefante.
  osc.frequency.setValueAtTime(380,t0);
  osc.frequency.exponentialRampToValueAtTime(920,t0+0.55);
  osc.frequency.setValueAtTime(920,t0+0.8);
  osc.frequency.exponentialRampToValueAtTime(640,t0+1.5);
  var vib=ctx.createOscillator(),vg=ctx.createGain();
  vib.frequency.value=26; vg.gain.value=38;
  vib.connect(vg); vg.connect(osc.frequency);
  f.type='bandpass'; f.frequency.value=1100; f.Q.value=1.1;
  g.gain.setValueAtTime(0.0001,t0);
  g.gain.exponentialRampToValueAtTime(0.26,t0+0.12);
  g.gain.setValueAtTime(0.26,t0+1.15);
  g.gain.exponentialRampToValueAtTime(0.0001,t0+1.65);
  osc.connect(f); f.connect(g); g.connect(ctx.destination);
  osc.start(t0); vib.start(t0); osc.stop(t0+1.7); vib.stop(t0+1.7);
 }catch(e){}
}
function mostrarBichozao(emoji,titulo,tempoTotal,limite){
 var caixa=el('div','jm-leaozao'); caixa.id='jm-leaozao';
 caixa.appendChild(el('div','jm-leao',emoji));
 caixa.appendChild(el('b','',
  titulo+' Você completou em '+formatarTempo(tempoTotal)+
  (limite>=10?' — 10 minutos ou mais! 🦥':' — menos de '+limite+' minutos! 🎉')));
 E.tela.appendChild(caixa);
}

// ===== Montagem da tela =====
function iniciarJogoMemoria(container,callbacks){
 callbacks=callbacks||{};
 var alvo=typeof container==='string'?document.getElementById(container):container;
 if(!alvo) return null;
 if(E) fecharInterno(false);
 injetarCss();
 var antigo=document.getElementById('jogo-memoria-tela');
 if(antigo) antigo.remove();

 E={
  callbacks:callbacks,container:alvo,modo:'painel',modoAntesPause:'jogando',
  fase:0,cartas:[],abertas:[],travado:false,achados:0,tentativas:0,
  segundos:0,tempoTotal:0,casaisSomados:0,rodandoRelogio:false,intervalo:null,timers:[],audio:null,
  fechado:false,progresso:null,ouvintes:[],ultimoSnapshot:0
 };
 E.progresso=obterProgresso();
 var faseInicial=callbacks.faseInicial;
 if(typeof faseInicial!=='number'||isNaN(faseInicial)){
  faseInicial=E.progresso.concluiu>0?0:
   Math.min(E.progresso.faseMaxima,FASES.length-1);
 }
 E.fase=clamp(Math.floor(faseInicial),0,FASES.length-1);
 // Continuar de onde parou: a fase do snapshot manda; estado valido
 // abre pausado pronto para continuar, estado:null abre a intro da
 // fase guardada, estado invalido cai na intro sem quebrar.
 var restaurar=lerRestaurar(callbacks);
 var estadoRestaurado=null;
 if(restaurar){
  if(restaurar.fase!==null) E.fase=restaurar.fase;
  else if(restaurar.estado&&numeroOk(restaurar.estado.fase))
   E.fase=clamp(Math.floor(restaurar.estado.fase),0,FASES.length-1);
  if(restaurar.tinhaEstado){
   estadoRestaurado=validarEstado(restaurar.estado,E.fase);
   if(!estadoRestaurado) limparSnapshotSeMeu();
  }
 }

 montarOverlay();
 ligarTeclas();
 ligarSnapshot();
 prepararFase(E.fase,!estadoRestaurado,estadoRestaurado);
 return {fechar:function(){ fecharInterno(true); },
         estado:function(){ return E; }};
}

function montarOverlay(){
 var tela=el('div','jm-tela'); tela.id='jogo-memoria-tela';

 var ceu=el('div','jm-ceu');
 ceu.appendChild(el('div','jm-sol','☀️'));
 var nuvem1=el('div','jm-nuvem','☁️');
 nuvem1.style.left='6%'; nuvem1.style.top='16px';
 var nuvem2=el('div','jm-nuvem','☁️');
 nuvem2.style.left='56%'; nuvem2.style.top='10px';
 nuvem2.style.animationDelay='-12s';
 ceu.append(nuvem1,nuvem2);
 var arcaWrap=el('div','jm-arca-wrap');
 var dentro=el('div','jm-dentro'); dentro.id='jm-dentro';
 dentro.setAttribute('aria-label','Casais já dentro da arca');
 var arca=el('div','jm-arca');
 arca.innerHTML='<svg viewBox="0 0 320 170" role="img" aria-label="Arca de Noé de madeira">'+
 '<polygon points="78,62 160,22 242,62" fill="#6f421f" stroke="#4e2c12" stroke-width="4"/>'+
 '<rect x="88" y="60" width="144" height="58" fill="#a06a35" stroke="#6f421f" stroke-width="4"/>'+
 '<path d="M88 78h144M88 96h144" stroke="#7c5026" stroke-width="4"/>'+
 '<rect x="146" y="82" width="28" height="36" rx="3" fill="#5d3a1a"/>'+
 '<rect x="104" y="70" width="22" height="20" rx="3" fill="#ffe9a8" stroke="#6f421f" stroke-width="3"/>'+
 '<rect x="194" y="70" width="22" height="20" rx="3" fill="#ffe9a8" stroke="#6f421f" stroke-width="3"/>'+
 '<path d="M14 116h292l-30 42H44z" fill="#8a5a2b" stroke="#5d3a1a" stroke-width="4"/>'+
 '<path d="M28 130h264M42 144h236" stroke="#6f421f" stroke-width="4"/>'+
 '<path d="M80 116l8 42M140 116v42M200 116v42M248 116l-8 42" stroke="#6f421f" stroke-width="3"/>'+
 '</svg>';
 arca.setAttribute('aria-hidden','true');
 arcaWrap.append(dentro,arca);
 ceu.appendChild(arcaWrap);
 ceu.appendChild(el('div','jm-ondas'));
 tela.appendChild(ceu);

 var hud=el('div','jm-hud');
 var objetivoHud=el('span','jm-fase-chip'); objetivoHud.id='jm-hud-objetivo';
 var dir=el('div','jm-hud-dir');
 var contador=el('span','jm-contador','🐾 0/6');
 contador.id='jm-contador';
 var relogio=el('span','jm-contador','🕒 0:00 · 0 tent.');
 relogio.id='jm-relogio';
 var embaralharBtn=el('button','jm-btn-topo'); embaralharBtn.id='jm-embaralhar';
 embaralharBtn.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg>';
 embaralharBtn.type='button';
 embaralharBtn.setAttribute('aria-label','Desistir e embaralhar de novo');
 embaralharBtn.title='Desistir e embaralhar de novo';
 embaralharBtn.onclick=function(){
  if(E&&(E.modo==='jogando'||E.modo==='espiada')){
   prepararFase(E.fase,false);
   mostrarFala('Cartinhas embaralhadas de novo! 🔄',1600);
  }
 };
 var pause=el('button','jm-btn-topo'); pause.id='jm-pause'; pause.type='button';
 pause.innerHTML='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16" rx="1.2"/><rect x="14" y="4" width="4" height="16" rx="1.2"/></svg>';
 pause.setAttribute('aria-label','Pausar'); pause.title='Pausar';
 pause.onclick=function(){
  if(E&&(E.modo==='jogando'||E.modo==='espiada')) abrirPause();
 };
 dir.append(embaralharBtn,pause);
 hud.appendChild(dir);
 tela.appendChild(hud);

 var mar=el('div','jm-mar');
 // Contagem junto das cartas (David): faixa alinhada logo acima da grade.
 var faixa=el('div','jm-faixa'); faixa.id='jm-faixa';
 faixa.append(objetivoHud,contador,relogio);
 mar.appendChild(faixa);
 var grade=el('div','jm-grade'); grade.id='jm-grade';
 grade.setAttribute('aria-label','Cartinhas no mar: vire duas e ache o casal igual');
 mar.appendChild(grade);
 var fala=el('div','jm-fala'); fala.id='jm-fala'; fala.style.display='none';
 mar.appendChild(fala);
 tela.appendChild(mar);

 var painel=el('div','jm-painel'); painel.id='jm-painel';
 painel.style.display='none';
 tela.appendChild(painel);

 document.body.appendChild(tela);
 E.tela=tela;
}

function ouvir(alvo,tipo,fn,opcoes){
 alvo.addEventListener(tipo,fn,opcoes);
 E.ouvintes.push([alvo,tipo,fn,opcoes]);
}
function ligarTeclas(){
 ouvir(document,'keydown',function(ev){
  if(!E||E.fechado) return;
  if(ev.key==='Escape'||ev.key==='p'||ev.key==='P'){
   if(E.modo==='jogando'||E.modo==='espiada') abrirPause();
   else if(E.modo==='pause') continuarDoPause();
  }
 });
}
function agendar(fn,ms){
 var id=setTimeout(fn,ms);
 E.timers.push(id);
 return id;
}
function limparTimers(){
 E.timers.forEach(function(id){ clearTimeout(id); });
 E.timers=[];
}
function fecharInterno(avisarSaida){
 if(!E) return;
 if(avisarSaida) limparSnapshotSeMeu(); // Sair voluntario
 else salvarSnapshot(); // fechou sem Sair: continua de onde estava
 limparTimers();
 pararRelogio();
 E.ouvintes.forEach(function(o){
  try{ o[0].removeEventListener(o[1],o[2],o[3]); }catch(e){}
 });
 if(E.tela) E.tela.remove();
 var callbacks=E.callbacks;
 E=null;
 if(avisarSaida&&callbacks.aoSair){
  try{ callbacks.aoSair(); }catch(e){}
 }
}

// ===== Relógio / contadores =====
function iniciarRelogio(){
 if(E.intervalo) return;
 E.rodandoRelogio=true;
 E.intervalo=setInterval(function(){
  if(!E||!E.rodandoRelogio) return;
  E.segundos++;
  atualizarHud();
  salvarSnapshotThrottle();
 },1000);
}
function pararRelogio(){
 E.rodandoRelogio=false;
 if(E.intervalo){ clearInterval(E.intervalo); E.intervalo=null; }
}
function atualizarHud(){
 var fase=FASES[E.fase];
 var contador=document.getElementById('jm-contador');
 if(contador) contador.textContent='🐾 '+E.achados+'/'+fase.casais;
 var relogio=document.getElementById('jm-relogio');
 if(relogio) relogio.textContent='🕒 '+formatarTempo(E.segundos)+
  ' · '+E.tentativas+' tent.';
 var objetivo=document.getElementById('jm-hud-objetivo');
 if(objetivo) objetivo.textContent=fase.titulo;
}
function mostrarFala(texto,ms){
 var fala=document.getElementById('jm-fala');
 if(!fala) return;
 fala.textContent=texto;
 fala.style.display='block';
 agendar(function(){ if(fala) fala.style.display='none'; },ms||2200);
}

// ===== Fase / cartas =====
function prepararFase(indice,comIntro,estadoRestaurado){
 limparTimers();
 pararRelogio();
 E.fase=clamp(indice,0,FASES.length-1);
 E.abertas=[]; E.travado=false; E.achados=0; E.tentativas=0; E.segundos=0;
 var fase=FASES[E.fase];
 if(estadoRestaurado){
  // mesma ordem das cartas, achadas/virada, tentativas e relogio
  E.cartas=estadoRestaurado.cartas.map(function(c,i){
   return {animal:c.animal,sexo:c.sexo,indice:i,
    virada:c.virada,achada:c.achada,botao:null};
  });
  E.achados=estadoRestaurado.achados;
  E.tentativas=estadoRestaurado.tentativas;
  E.segundos=estadoRestaurado.segundos;
  E.tempoTotal=estadoRestaurado.tempoTotal;
  E.casaisSomados=estadoRestaurado.casaisSomados||0;
  E.cartas.forEach(function(c){ if(c.virada) E.abertas.push(c); });
 }else{
  var escolhidos=embaralhar(ANIMAIS).slice(0,fase.casais);
  var baralho=[];
  escolhidos.forEach(function(animal){
   baralho.push({animal:animal,sexo:'m'});
   baralho.push({animal:animal,sexo:'f'});
  });
  E.cartas=embaralhar(baralho).map(function(c,i){
   return {animal:c.animal,sexo:c.sexo,indice:i,virada:false,achada:false,botao:null};
  });
 }
 var dentro=document.getElementById('jm-dentro');
 if(dentro){
  dentro.textContent='';
  E.cartas.forEach(function(c){
   if(c.achada&&c.sexo==='m') dentro.textContent+=c.animal.emoji;
  });
 }
 montarGrade();
 E.cartas.forEach(function(c){ pintarCarta(c); });
 atualizarHud();
 if(estadoRestaurado){
  // abre PAUSADO, relogio parado, pronto para continuar
  E.modoAntesPause='jogando';
  abrirPause(true);
 }else if(comIntro) mostrarIntro();
 else comecarPartida();
}
function montarGrade(){
 var fase=FASES[E.fase];
 var grade=document.getElementById('jm-grade');
 grade.innerHTML='';
 grade.style.setProperty('--jm-colunas',fase.colunas);
 // Cartas cabem na altura do mar sem rolar a tela.
 var linhas=Math.ceil(E.cartas.length/fase.colunas);
 grade.style.width='min(560px,100%,calc((100dvh - 242px) * '+
  (fase.colunas*0.75/linhas).toFixed(3)+'))';
 var faixa=document.getElementById('jm-faixa');
 if(faixa) faixa.style.width=grade.style.width;
 grade.classList.toggle('jm-grade-grande',E.cartas.length>24);
 E.cartas.forEach(function(carta){
  var botao=el('button','jm-carta'); botao.type='button';
  botao.setAttribute('aria-label','Carta virada para baixo');
  var inner=el('span','jm-carta-inner');
  var verso=el('span','jm-face jm-verso');
  verso.appendChild(el('span','','🌊'));
  verso.appendChild(el('small','','ARCA'));
  var frente=el('span','jm-face jm-frente');
  var femea=carta.sexo==='f';
  frente.appendChild(el('span','jm-sexo '+(femea?'jm-sexo-f':'jm-sexo-m'),
   femea?'♀':'♂'));
  if(femea) frente.appendChild(el('span','jm-laco','🎀'));
  frente.appendChild(el('span','jm-emoji',carta.animal.emoji));
  frente.appendChild(el('span','jm-nome',
   femea?carta.animal.femea:carta.animal.macho));
  inner.append(verso,frente);
  botao.appendChild(inner);
  botao.style.animationDelay=(E.cartas.indexOf(carta)*35)+'ms';
  botao.onclick=function(){ virarCarta(carta); };
  carta.botao=botao;
  grade.appendChild(botao);
 });
}
function pintarCarta(carta){
 carta.botao.classList.toggle('virada',carta.virada||carta.achada);
 carta.botao.classList.toggle('achada',carta.achada);
 var nomeCarta=carta.sexo==='f'?carta.animal.femea:carta.animal.macho;
 carta.botao.setAttribute('aria-label',carta.achada
  ?('Casal achado: '+carta.animal.macho+' e '+carta.animal.femea)
  :(carta.virada?nomeCarta:'Carta virada para baixo'));
}
function comecarPartida(){
 fecharPainel();
 var fase=FASES[E.fase];
 if(fase.espiada>0){
  E.modo='espiada'; E.travado=true;
  E.cartas.forEach(function(c){ c.virada=true; pintarCarta(c); });
  mostrarFala('Olhe bem onde cada casal se esconde… 👀',fase.espiada);
  agendar(function(){
   if(!E||E.modo!=='espiada') return;
   E.cartas.forEach(function(c){ c.virada=false; pintarCarta(c); });
   E.travado=false; E.modo='jogando';
   iniciarRelogio();
   mostrarFala('Agora ache os casais! 🛶',1600);
  },fase.espiada);
 }else{
  E.modo='jogando';
  iniciarRelogio();
  mostrarFala('Ache os casais! 🛶',1600);
 }
}
function virarCarta(carta){
 if(!E||E.modo!=='jogando'||E.travado) return;
 if(carta.virada||carta.achada) return;
 if(!E.rodandoRelogio) iniciarRelogio();
 carta.virada=true;
 pintarCarta(carta);
 tocarNotas([660]);
 E.abertas.push(carta);
 if(E.abertas.length<2) return;
 E.tentativas++;
 atualizarHud();
 var a=E.abertas[0], b=E.abertas[1];
 E.abertas=[];
 if(a.animal.id===b.animal.id){
  a.achada=true; b.achada=true;
  pintarCarta(a); pintarCarta(b);
  E.achados++;
  atualizarHud();
  var dentro=document.getElementById('jm-dentro');
  if(dentro) dentro.textContent+=a.animal.emoji;
  tocarNotas([784,988]);
  var fase=FASES[E.fase];
  if(E.achados>=fase.casais){
   E.travado=true;
   pararRelogio();
   snapshotFaseCompleta();
   tocarNotas([523,659,784,1047]);
   mostrarFala('Todos os casais entraram! 🌈',1800);
   agendar(function(){ if(E) completarFase(); },1400);
  }else{
   mostrarFala((a.animal.macho===a.animal.femea
    ?'Casal de '+a.animal.macho.toLowerCase()
    :a.animal.macho+' e '+a.animal.femea)+' dentro da arca! '+a.animal.emoji,1700);
  }
 }else{
  E.travado=true;
  agendar(function(){
   if(!E) return;
   a.virada=false; b.virada=false;
   pintarCarta(a); pintarCarta(b);
   E.travado=false;
  },850);
 }
}

// ===== Painéis =====
// Pause em todas as situacoes (David, 27/12/2026): abrir/fechar
// recentra sem rolagem lateral residual e a tela acompanha o
// teclado (aviso ao criador), painel sempre dentro da tela.
function recentrarTelaJogo(){
 if(document.documentElement) document.documentElement.scrollLeft=0;
 if(document.body) document.body.scrollLeft=0;
 if(window.scrollX) window.scrollTo(0,window.scrollY);
 if(E&&E.tela){ E.tela.style.left='0px'; E.tela.style.right='0px';
  E.tela.style.width=''; }
}
function ligarTecladoVisualSolo(){
 if(window.__rcTecladoVisualSolo||!window.visualViewport) return;
 window.__rcTecladoVisualSolo=true;
 function ajustar(){
  var vv=window.visualViewport;
  document.querySelectorAll('.jm-tela,.jo-tela').forEach(function(el){
   el.style.height=vv.height+'px'; el.style.top=vv.offsetTop+'px';
   el.style.bottom='auto'; el.style.left='0px';
   el.style.width=''; el.style.right='0px';
  });
 }
 window.visualViewport.addEventListener('resize',ajustar);
 window.visualViewport.addEventListener('scroll',ajustar);
}
// cena=true: faixa pequena no topo, cena limpa embaixo (intro/fim de
// fase). O texto vai numa area rolavel e os botoes ficam sempre
// acessiveis embaixo da faixa, pequenos.
function caixaPainel(cena,extra){
 recentrarTelaJogo();
 if(window.requestAnimationFrame)
  requestAnimationFrame(recentrarTelaJogo);
 var painel=document.getElementById('jm-painel');
 painel.innerHTML='';
 painel.className='jm-painel'+(cena?' jm-painel-cena':'')+
  (extra?' jm-painel-'+extra:'');
 painel.style.display='flex';
 if(E.tela) E.tela.classList.toggle('jm-em-cena',!!cena);
 var caixa=el('div','jm-caixa'+(cena?' jm-caixa-cena':'')+
  (extra?' jm-caixa-'+extra:''));
 painel.appendChild(caixa);
 return caixa;
}
function caixaCenaTexto(caixa){
 var texto=el('div','jm-cena-texto');
 caixa.appendChild(texto);
 return texto;
}
function fecharPainel(){
 recentrarTelaJogo();
 var painel=document.getElementById('jm-painel');
 if(painel){ painel.style.display='none'; painel.innerHTML='';
  painel.className='jm-painel'; }
 if(E&&E.tela) E.tela.classList.remove('jm-em-cena');
}
function linhaBotoes(caixa,botoes){
 var linha=el('div','jm-linha-botoes');
 botoes.forEach(function(b){
  var botao=el('button',b.classe,b.texto); botao.type='button';
  botao.onclick=b.fn;
  linha.appendChild(botao);
 });
 caixa.appendChild(linha);
}
// Item do Menu Cristao: icone desenhado + texto, lista alinhada.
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
 var b=el('button','jm-menu-item'+(tipo?' '+tipo:''));
 b.type='button';
 b.innerHTML=ICONES_MENU_CRISTAO[icone]||'';
 b.appendChild(el('span','',texto));
 b.onclick=fn; caixa.appendChild(b);
 return b;
}
function caixaVersiculo(caixa,ref){
 var verso=el('div','jm-verso-box');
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
 E.modo='painel';
 var caixa=caixaPainel();
 if(menu) caixa.className+=' jm-menu-padrao';
 caixa.appendChild(el('h3','',titulo));
 caixa.appendChild(el('p','jm-historia',texto));
 if(ref) caixaVersiculo(caixa,ref);
 if(menu) botoes.forEach(function(b){
  itemMenuCristao(caixa,b.icone||'continuar',b.texto,b.tipo,b.fn);
 });
 else linhaBotoes(caixa,botoes);
}
function botaoAviso(voltarFn){
 return {texto:'Avise o criador',classe:'jm-vermelho',
  fn:function(){ abrirAvisoCriador(voltarFn); }};
}
function mostrarIntro(){
 E.modo='painel';
 var fase=FASES[E.fase];
 var caixa=caixaPainel(true);
 caixa.className+=' jm-menu-padrao';
 var texto=caixaCenaTexto(caixa);
 texto.appendChild(el('p','jm-menu-sub',
  TITULO+' · Fase '+(E.fase+1)+' de '+FASES.length));
 // Sequencia padrao enxuta: intro so titulo + objetivo + Continuar.
 // Historia e versiculo nao repetem aqui; o versiculo aparece uma
 // vez so, na vitoria.
 texto.appendChild(el('h3','',fase.titulo));
 texto.appendChild(el('p','jm-menu-info',fase.objetivo));
 itemMenuCristao(caixa,'continuar','Continuar','destaque',
  function(){ comecarPartida(); });
 itemMenuCristao(caixa,'avise','Avise o criador','',
  function(){ abrirAvisoCriador(function(){ mostrarIntro(); }); });
 itemMenuCristao(caixa,'sair','Sair','sair',
  function(){ fecharInterno(true); });
}
function continuarDoPause(){
 fecharPainel();
 if(E.modoAntesPause==='espiada'){
  // pausou na espiada: as cartas descem e o jogo comeca (sem travar)
  E.cartas.forEach(function(c){ c.virada=false; pintarCarta(c); });
  E.abertas=[]; E.travado=false;
 }
 E.modo='jogando';
 if(E.achados<FASES[E.fase].casais) iniciarRelogio();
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
function abrirRegrasPause(){
 var fase=FASES[E.fase];
 var caixa=caixaPainel();
 caixa.className+=' jm-menu-padrao';
 caixa.appendChild(el('h3','','Regras'));
 caixa.appendChild(el('p','jm-menu-sub',TITULO));
 caixa.appendChild(el('p','jm-menu-info',fase.titulo+' · '+fase.ref));
 caixa.appendChild(el('p','jm-historia',
  'Vire duas cartinhas e ache os casais, de dois em dois.'));
 itemMenuCristao(caixa,'voltar','Voltar','destaque',
  function(){ abrirPause(true); });
}
function abrirPause(preservar){
 if(!preservar){
  E.modoAntesPause=E.modo;
  pararRelogio();
 }
 E.modo='pause';
 var fase=FASES[E.fase];
 var caixa=caixaPainel();
 caixa.className+=' jm-menu-padrao';
 caixa.appendChild(el('h3','','Menu'));
 caixa.appendChild(el('p','jm-menu-sub',TITULO));
 caixa.appendChild(el('p','jm-menu-info',fase.titulo+' · '+fase.ref));
 caixa.appendChild(el('p','jm-menu-info',
  E.achados+' de '+fase.casais+' casais · '+E.tentativas+
  ' tentativas · '+formatarTempo(E.segundos)));
 itemMenuCristao(caixa,'continuar','Continuar','destaque',
  function(){ continuarDoPause(); });
 itemMenuCristao(caixa,'regras','Regras','',
  function(){ abrirRegrasPause(); });
 var louvor=botaoLouvorPause('',function(){ abrirPause(true); });
 itemMenuCristao(caixa,'louvor',louvor.texto,'',louvor.fn);
 itemMenuCristao(caixa,'salvar','Salvar','',function(){
  var p=obterProgresso();
  p.faseMaxima=Math.max(p.faseMaxima,E.fase);
  salvarProgresso(p);
  salvarSnapshot();
  mostrarPainelSimples('Progresso salvo',
   'Sua jornada está guardada na sua conta: você continua da '+
   fase.titulo.toLowerCase()+'.',
   [{texto:'Continuar',tipo:'destaque',fn:function(){
      continuarDoPause();
    }}],null,true);
 });
 itemMenuCristao(caixa,'avise','Avise o criador','',
  function(){ abrirAvisoCriador(function(){ abrirPause(true); }); });
 itemMenuCristao(caixa,'sair','Sair','sair',
  function(){ fecharInterno(true); });
}
function abrirAvisoCriador(voltarFn){
 E.modo='aviso';
 var fase=FASES[E.fase];
 var caixa=caixaPainel();
 caixa.className+=' jm-menu-padrao';
 caixa.appendChild(el('h3','','Avise o criador'));
 caixa.appendChild(el('p','jm-menu-sub',TITULO));
 caixa.appendChild(el('p','jm-menu-info',
  'Fase: '+TITULO+' — '+fase.titulo+' ('+fase.ref+')'));
 caixa.appendChild(el('p','',
  'Encontrou um problema nesta fase? Escreva aqui que o criador do jogo recebe.'));
 var texto=document.createElement('textarea');
 texto.id='jm-aviso-texto'; texto.rows=4;
 texto.placeholder='Digite o problema aqui...';
 caixa.appendChild(texto);
 var enviar=itemMenuCristao(caixa,'avise','Enviar aviso','destaque',null);
 enviar.onclick=function(){
  var msg=texto.value.trim();
  if(!msg){ texto.focus(); return; }
  enviar.disabled=true; enviar.textContent='Enviando...';
  enviarAvisoCriador(msg,function(ok){
   mostrarPainelSimples(ok?'Aviso enviado ✓':'Aviso guardado',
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

// ===== Conclusão de fase / final =====
function completarFase(){
 snapshotFaseCompleta();
 var ultima=E.fase>=FASES.length-1;
 E.tempoTotal+=E.segundos;
 E.casaisSomados=(E.casaisSomados||0)+FASES[E.fase].casais;
 var p=obterProgresso();
 p.tentativas=(p.tentativas||0)+1;
 E.ultimoGanhoPonto=1; // ganhar de novo conta de novo
 if(ultima){
  p.concluiu=(p.concluiu||0)+1;
  p.faseMaxima=FASES.length-1;
  var media=E.tempoTotal/Math.max(1,E.casaisSomados);
  if(media<7.5) p.trofeuLeao=1;
  if(media<5) p.trofeuElefante=1;
  if(media>=25) p.trofeuPreguica=1;
 }else p.faseMaxima=Math.max(p.faseMaxima||0,E.fase+1);
 p.pontos=(p.pontos||0)+1;
 salvarProgresso(p);
 if(ultima&&E.callbacks.aoConcluir){
  try{ E.callbacks.aoConcluir(JOGO_ID,p); }catch(e){}
 }
 var mediaFinal=E.tempoTotal/Math.max(1,E.casaisSomados);
 if(ultima&&(mediaFinal<7.5||mediaFinal>=25)){
  // Conquistas de tempo pela media por casal (mesma regua de quando
  // eram 3 fases: elefante <5s/casal, leao <7,5s, preguica >=25s).
  if(mediaFinal<5){
   mostrarBichozao('🐘','Memória de elefante!',E.tempoTotal,2);
   trombetearElefante();
  }else if(mediaFinal<7.5){
   mostrarBichozao('🦁','Rei da selva!',E.tempoTotal,3);
   rugirLeao();
  }else{
   mostrarBichozao('🦥','Preguiça!',E.tempoTotal,10);
  }
  agendar(function(){
   var leao=document.getElementById('jm-leaozao');
   if(leao) leao.remove();
   if(E) mostrarPainelFaseCompleta(true);
  },2800);
 }else mostrarPainelFaseCompleta(ultima);
}
function mostrarPainelFaseCompleta(ultima){
 var fase=FASES[E.fase];
 E.modo='painel';
 var caixa=caixaPainel(true,'final');
 caixa.className+=' jm-menu-padrao';
 var texto=caixaCenaTexto(caixa);
 texto.appendChild(el('p','jm-tag',
  TITULO.toUpperCase()+' · FASE '+(E.fase+1)+' DE '+FASES.length));
 texto.appendChild(el('h3','',ultima?FINAL_TITULO:'Você passou de fase!'));
 // Vitoria curta no tema unico (David, 27/12/2026): sem faixa de
 // placar detalhada, versiculo uma vez so e apenas Proxima e Sair.
 // Embaralhar continua na partida e Avise o criador no Menu Cristao.
 if(ultima) texto.appendChild(el('p','jm-historia',FINAL_TEXTO));
 texto.appendChild(el('p','jm-ganho','+1 ponto'));
 caixaVersiculo(texto,ultima?FINAL_REF:fase.ref);
 if(ultima){
  itemMenuCristao(caixa,'continuar','Jogar de novo','destaque',
   function(){ prepararFase(0,true); });
 }else{
  itemMenuCristao(caixa,'continuar','Próxima fase','destaque',
   function(){ prepararFase(E.fase+1,true); });
 }
 itemMenuCristao(caixa,'sair','Sair','sair',
  function(){ fecharInterno(true); });
}

window.iniciarJogoMemoria=iniciarJogoMemoria;
window.fecharJogoMemoria=function(){ fecharInterno(false); };
window.JOGO_MEMORIA_DADOS={
 id:JOGO_ID,titulo:TITULO,descricao:DESCRICAO,
 finalTitulo:FINAL_TITULO,finalTexto:FINAL_TEXTO,finalRef:FINAL_REF,
 fases:FASES.map(function(f){
  return {titulo:f.titulo,historia:f.historia,ref:f.ref,versiculo:f.ref};
 }),
 iniciar:iniciarJogoMemoria,
 fechar:function(){ fecharInterno(false); },
 estado:function(){ return E; }
};
})();
