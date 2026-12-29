// ===== Siga o Profeta (carro 2D) =====
// Padrao da Rede Crista: ver PADRAO-REDE-CRISTA.md.
// Desenho do David (28/12/2026), esboco aprovado: personagem com
// seu carro, moedas espalhadas (20 por fase), acelerador/freio a
// direita, setas a esquerda so inclinam no salto (empina/afunda,
// ate 90 graus; no chao nao empina), galao circular transparente
// de nitro enchendo azul acima do acelerador, fundo tematico
// estilo Mario com estrada de chao/barro, subida, rampa e
// lacunas, mao de Deus no canto esquerdo indicando a fase,
// vida em fluido vermelho sem numeros, 5 espacos (queda tira 2,
// batida tira 1), 10 fases com narracao biblica. Canvas 2D leve,
// DPR 1 no celular, arquivo sob demanda.
(function(){
'use strict';
var JOGO_ID='carro',TITULO='Siga o Profeta',SLOGAN='Acelere na fé';
var DESCRICAO='Acelere, salte as lacunas, colete as 20 moedas e siga o profeta em 10 fases.';
var FASES=[
 {profeta:'Samuel',lugar:'Ramá',ref:'1 Samuel 3:10',inicio:'Samuel ouviu a voz de Deus ainda menino e respondeu: fala, Senhor, que o teu servo ouve.',fim:'Quem ouve a Deus encontra o caminho. Samuel cresceu e o Senhor era com ele.'},
 {profeta:'Elias',lugar:'Monte Carmelo',ref:'1 Reis 18:39',inicio:'Elias orou no monte Carmelo e o fogo do Senhor desceu diante de todo o povo.',fim:'O povo se prostrou e disse: o Senhor é Deus, o Senhor é Deus.'},
 {profeta:'Eliseu',lugar:'Rio Jordão',ref:'2 Reis 2:14',inicio:'Eliseu pegou a capa de Elias, tocou as águas do Jordão e elas se abriram.',fim:'O mesmo Deus de Elias caminhava com Eliseu.'},
 {profeta:'Isaías',lugar:'Jerusalém',ref:'Isaías 6:8',inicio:'Isaías ouviu a voz do Senhor e respondeu: eis-me aqui, envia-me a mim.',fim:'Deus envia quem se dispõe com o coração limpo.'},
 {profeta:'Jeremias',lugar:'Anatote',ref:'Jeremias 1:7',inicio:'Jeremias era jovem, mas Deus disse: não digas que és criança; irás aonde eu te enviar.',fim:'Deus pôs as palavras na boca de Jeremias.'},
 {profeta:'Ezequiel',lugar:'Rio Quebar',ref:'Ezequiel 37:10',inicio:'Ezequiel profetizou aos ossos secos e o fôlego de vida entrou neles.',fim:'O Espírito de Deus levanta o que parecia acabado.'},
 {profeta:'Daniel',lugar:'Babilônia',ref:'Daniel 6:22',inicio:'Daniel orava três vezes ao dia, mesmo longe de casa, e Deus fechou a boca dos leões.',fim:'Daniel saiu da cova sem nenhum ferimento, porque confiou em Deus.'},
 {profeta:'Jonas',lugar:'Nínive',ref:'Jonas 3:5',inicio:'Jonas anunciou a palavra em Nínive e a cidade inteira se arrependeu.',fim:'Deus é misericordioso com quem se volta para Ele.'},
 {profeta:'Miqueias',lugar:'Moresete',ref:'Miqueias 6:8',inicio:'Miqueias ensinou: pratica a justiça, ama a misericórdia e anda humildemente com Deus.',fim:'Esse é o caminho que o Senhor pede.'},
 {profeta:'João Batista',lugar:'Rio Jordão',ref:'Mateus 3:3',inicio:'João Batista preparou o caminho do Senhor, anunciando Jesus no deserto.',fim:'Depois de João veio Jesus, o Cordeiro de Deus.'}
];
var CORES_CARRO=['#d62828','#1d4ed8','#15803d','#7c3aed','#ea580c','#0f766e','#be123c','#0369a1','#a16207','#4338ca'];
var E=null,vozToken=0,vozAtiva=false;
// Aquece a lista de vozes: sem isso a primeira narracao pode sair na voz padrao feia do aparelho.
try{if('speechSynthesis' in window){window.speechSynthesis.getVoices();if(window.speechSynthesis.addEventListener)window.speechSynthesis.addEventListener('voiceschanged',function(){try{window.speechSynthesis.getVoices();}catch(e){}});}}catch(e){}
function el(tag,classe,texto){var n=document.createElement(tag);if(classe)n.className=classe;if(texto!=null)n.textContent=texto;return n;}
function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
function narradorLigado(){try{return localStorage.getItem('rc_narrador_jogos')!=='0';}catch(e){return true;}}
function melhorVozPtBr(){var vozes=[];try{vozes=window.speechSynthesis.getVoices()||[];}catch(e){}var voz=null,pontos=-99;for(var i=0;i<vozes.length;i++){var v=vozes[i],lang=v.lang||'',nome=v.name||'';if(!/^pt/i.test(lang))continue;var p=/^pt[-_]BR$/i.test(lang)?4:-3;if(/natural|neural|premium|enhanced/i.test(nome))p+=4;if(/francisca|luciana|maria|fernanda|camila|vitoria|vitória|helena/i.test(nome))p+=6;if(/antonio|antônio|daniel|felipe|ricardo|jorge|masculin|male/i.test(nome))p-=6;else if(/google|microsoft/i.test(nome))p+=3;if(v.localService)p+=1;if(/compact|espeak|robot/i.test(nome))p-=6;if(p>pontos){pontos=p;voz=v;}}return voz;}
function narrar(texto){try{if(!texto||!narradorLigado()||!('speechSynthesis' in window))return;if(typeof alaridoLigado==='function'&&!alaridoLigado())return;var limpo=String(texto).replace(/["“”«»]/g,'').replace(/\s*[—–]\s*/g,', ').replace(/;/g,'.').replace(/\s+/g,' ').trim();if(!limpo)return;var frases=limpo.match(/[^.!?;]+[.!?;]*/g)||[limpo];var partes=[];frases.forEach(function(frase){frase=frase.trim();while(frase.length>90){var corte=frase.lastIndexOf(',',90);if(corte<35)corte=frase.lastIndexOf(' ',90);if(corte<35)corte=90;partes.push(frase.slice(0,corte+1).trim());frase=frase.slice(corte+1).trim();}if(frase)partes.push(frase);});var meu=++vozToken;vozAtiva=true;window.speechSynthesis.getVoices();window.speechSynthesis.cancel();setTimeout(function(){if(meu!==vozToken||!E)return;try{if(window.speechSynthesis.paused)window.speechSynthesis.resume();var voz=melhorVozPtBr();partes.forEach(function(parte,indice){var u=new SpeechSynthesisUtterance(parte);u.lang='pt-BR';u.volume=1;u.rate=0.9;u.pitch=0.94;if(voz)u.voice=voz;if(indice===partes.length-1)u.onend=u.onerror=function(){if(meu===vozToken)vozAtiva=false;};window.speechSynthesis.speak(u);});}catch(e){vozAtiva=false;}},60);}catch(e){}}
function pararNarracao(){vozToken++;if(!vozAtiva)return;vozAtiva=false;try{if('speechSynthesis' in window)window.speechSynthesis.cancel();}catch(e){}}
function obterProgresso(){try{if(E&&E.cb&&E.cb.obterProgresso)return E.cb.obterProgresso(JOGO_ID)||{};}catch(e){}return{};}
function salvarProgresso(p){try{if(E&&E.cb&&E.cb.salvarProgresso)E.cb.salvarProgresso(JOGO_ID,p);}catch(e){}}
function gravarSnapshot(){if(!E||E.modo==='fim')return;try{localStorage.setItem('rc_jogo_em_andamento',JSON.stringify({jogo:JOGO_ID,fase:E.fase,salvoEm:Date.now(),estado:{fase:E.fase,x:Math.round(E.carro.x),moedas:E.moedasPegadas,vida:E.vida,nitro:Math.round(E.nitro)}}));}catch(e){}}
function limparSnapshot(){try{var s=JSON.parse(localStorage.getItem('rc_jogo_em_andamento')||'null');if(s&&s.jogo===JOGO_ID)localStorage.removeItem('rc_jogo_em_andamento');}catch(e){}}
function avisar(msg){if(!E||!E.aviso)return;E.aviso.textContent=msg;E.aviso.classList.add('mostra');clearTimeout(E.avisoTimer);E.avisoTimer=setTimeout(function(){if(E&&E.aviso)E.aviso.classList.remove('mostra');},2200);}
function enviarAviso(msg,cb){try{var sb=E&&E.cb&&E.cb.obterSupabase?E.cb.obterSupabase():null;var u=E&&E.cb&&E.cb.obterUsuario?E.cb.obterUsuario():null;if(!sb||!u){cb(false);return;}sb.from('avisos_criador').insert({usuario_id:u.id,jogo:JOGO_ID,mensagem:msg}).then(function(r){cb(!r.error);},function(){cb(false);});}catch(e){cb(false);}}
function injetarCss(){if(document.getElementById('jcarro-css'))return;var s=el('style');s.id='jcarro-css';s.textContent=
'.jcarro-tela{position:fixed;inset:0;z-index:999;overflow:hidden;overscroll-behavior:none;touch-action:none;display:flex;flex-direction:column;background:#7ec8f7;font-family:inherit}'+
'.jcarro-palco{position:relative;flex:1;min-height:0}'+
'.jcarro-canvas{position:absolute;inset:0;width:100%;height:100%;display:block}'+
'.jcarro-hud{position:absolute;top:0;left:0;right:0;display:flex;align-items:flex-start;gap:8px;padding:8px 10px;pointer-events:none;z-index:5}'+
'.jcarro-mao{color:#fff;max-width:30vw;text-align:center;filter:drop-shadow(0 4px 10px rgba(0,0,0,.35))}'+
/* Mao de Deus sem texto (David, 28/12/2026): so a mao nas nuvens
   apontando, sem placa 'Siga o profeta / Fase N' embaixo. */
'.jcarro-mao .mao-img{display:block;width:158px;max-width:28vw;height:auto;margin:-8px auto 0;border-radius:0 0 46% 46%}'+
'.jcarro-vida{position:absolute;left:50%;top:12px;transform:translateX(-50%);width:min(300px,36vw);height:20px;display:flex;gap:4px;padding:3px;box-sizing:border-box;background:linear-gradient(180deg,rgba(13,44,92,.95),rgba(6,25,55,.95));border:2px solid #f5c542;border-radius:999px;box-shadow:0 4px 14px rgba(0,0,0,.35),inset 0 2px 6px rgba(0,0,0,.6)}'+
'.jcarro-vida span{flex:1;border-radius:999px;background:rgba(255,255,255,.14);overflow:hidden;box-shadow:inset 0 1px 3px rgba(0,0,0,.65)}'+'.jcarro-vida i{display:block;height:100%;width:100%;border-radius:999px;background:linear-gradient(180deg,#ffb4b4,#f43f5e 45%,#be123c);box-shadow:inset 0 2px 2px rgba(255,255,255,.55);transition:width .25s}'+
'.jcarro-moedas{margin-left:auto;background:linear-gradient(180deg,rgba(13,44,92,.96),rgba(6,25,55,.96));border:2px solid #f5c542;border-radius:999px;color:#fff;font-weight:900;padding:4px 16px 4px 5px;display:flex;align-items:center;gap:8px;font-size:20px;font-variant-numeric:tabular-nums;box-shadow:0 5px 16px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.35)}'+
'.jcarro-moedas .moeda{width:30px;height:30px;border-radius:50%;background:radial-gradient(circle at 32% 28%,#fffbe6,#fde68a 38%,#f59e0b 72%,#b45309);border:2px solid #92400e;display:grid;place-items:center;color:#92400e;font-size:15px;box-shadow:inset 0 0 0 3px rgba(255,243,176,.75),0 2px 6px rgba(0,0,0,.35)}'+
'.jcarro-pause{pointer-events:auto;width:54px;height:54px;border-radius:50%;border:3px solid #f5c542;background:radial-gradient(circle at 35% 28%,#ffffff,#e8eef7 72%,#cbd5e1);color:#0a1f3d;padding:0;display:grid;place-items:center;cursor:pointer;flex:none;box-shadow:0 6px 18px rgba(0,0,0,.35),inset 0 1px 0 #fff;-webkit-tap-highlight-color:transparent}'+'.jcarro-pause svg{display:block}'+
'.jcarro-controles{position:absolute;left:0;right:0;bottom:0;display:flex;justify-content:space-between;align-items:flex-end;padding:0 14px calc(14px + env(safe-area-inset-bottom));z-index:5;pointer-events:none}'+
'.jcarro-lado{display:flex;gap:12px;align-items:flex-end;pointer-events:none}'+
'.jcarro-btn{pointer-events:auto;border:2px solid rgba(255,255,255,.85);color:#fff;font-weight:900;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;box-shadow:0 6px 16px rgba(0,0,0,.35);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px}'+
'.jcarro-btn.ativo{filter:brightness(1.35);transform:scale(.94)}'+
'.jcarro-seta{width:84px;height:84px;border-radius:50%;background:radial-gradient(circle at 35% 26%,rgba(38,84,150,.95),rgba(6,25,55,.96) 72%);border:3px solid rgba(245,197,66,.95);box-shadow:0 8px 20px rgba(0,0,0,.4),inset 0 2px 0 rgba(255,255,255,.35)}'+
'.jcarro-btn svg{display:block;filter:drop-shadow(0 2px 3px rgba(0,0,0,.45))}'+
'.jcarro-pedal{width:80px;height:106px;border-radius:20px;border:3px solid rgba(255,255,255,.9);box-shadow:0 9px 22px rgba(0,0,0,.42),inset 0 2px 0 rgba(255,255,255,.45),inset 0 -10px 18px rgba(0,0,0,.28)}'+
'.jcarro-pedal .icone{font-size:34px;line-height:1}'+
'.jcarro-freio{background:linear-gradient(180deg,rgba(38,84,150,.96),rgba(10,31,61,.97))}'+
'.jcarro-acelerar{background:linear-gradient(180deg,rgba(74,222,128,.97),rgba(22,163,74,.97) 55%,rgba(21,128,61,.97))}'+
'.jcarro-nitro{width:94px;height:94px;border-radius:50%;background:radial-gradient(circle at 35% 26%,rgba(186,230,253,.5),rgba(6,25,55,.55) 72%);border:3px solid rgba(245,197,66,.95);position:relative;overflow:hidden;margin-right:2px;box-shadow:0 8px 20px rgba(0,0,0,.4),inset 0 2px 0 rgba(255,255,255,.4)}'+
'.jcarro-nitro .liquido{position:absolute;left:0;right:0;bottom:0;height:0%;background:linear-gradient(180deg,rgba(125,211,252,.95),rgba(2,132,199,.95));transition:height .15s}'+
'.jcarro-nitro .galao{position:relative;z-index:1;line-height:1}'+

'.jcarro-aviso{position:absolute;left:50%;top:74px;transform:translateX(-50%);background:rgba(6,25,55,.94);color:#fff;border:2px solid #f5c542;border-radius:999px;padding:7px 16px;font-weight:800;opacity:0;pointer-events:none;transition:opacity .2s;z-index:6;max-width:92vw;text-align:center}'+
'.jcarro-aviso.mostra{opacity:1}'+
'.jcarro-virar{position:absolute;inset:0;z-index:30;display:none;align-items:center;justify-content:center;background:rgba(3,12,28,.72);padding:22px;text-align:center}'+
'.jcarro-virar.mostra{display:flex}'+
'.jcarro-virar button{border:2px solid #f5c542;border-radius:22px;background:linear-gradient(180deg,#0d2c5c,#061937);color:#fff;padding:22px 24px;font:inherit;font-size:22px;font-weight:900;line-height:1.25;box-shadow:0 16px 42px rgba(0,0,0,.45);cursor:pointer}'+
'.jcarro-virar small{display:block;color:#ffe08a;font-size:15px;margin-top:8px}'+
'.jcarro-painel{position:absolute;inset:0;z-index:20;background:rgba(3,12,28,.55);display:flex;align-items:center;justify-content:center;padding:16px}'+
'.jcarro-caixa{background:#0a1f3d;border:2px solid #f5c542;border-radius:22px;color:#fff;width:min(94vw,400px);max-height:92%;overflow:auto;padding:18px;box-shadow:0 18px 50px rgba(0,0,0,.5)}'+
'.jcarro-caixa h3{margin:0 0 2px;font-size:24px;text-align:center}'+
'.jcarro-tag{text-align:center;color:#f5c542;font-weight:800;margin:0 0 10px}'+
'.jcarro-info,.jcarro-texto{text-align:center;color:#dbeafe;line-height:1.45}'+
'.jcarro-item{display:flex;align-items:center;gap:10px;width:100%;margin:8px 0;padding:13px 14px;border-radius:14px;border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.08);color:#fff;font-size:16px;font-weight:800;cursor:pointer;text-align:left}'+
'.jcarro-item.destaque{background:linear-gradient(180deg,#fbbf24,#d97706);color:#3a2703;border-color:#fde68a}'+
'.jcarro-item.sair{color:#fca5a5}'+
'.jcarro-caixa textarea{width:100%;box-sizing:border-box;border-radius:12px;border:1px solid rgba(255,255,255,.35);background:rgba(255,255,255,.1);color:#fff;padding:10px;font:inherit}'+
'@media (max-height:480px){.jcarro-mao .mao-img{width:118px}.jcarro-vida{width:min(240px,34vw);height:17px;top:10px}.jcarro-seta{width:68px;height:68px}.jcarro-pedal{width:68px;height:88px}.jcarro-nitro{width:78px;height:78px}.jcarro-pause{width:48px;height:48px}.jcarro-moedas{font-size:17px}}';
document.head.appendChild(s);}
// ===== Terreno da fase (deterministico, leve) =====
function gerarFase(fase){
 var rng=fase*7919+104729;
 function sorteio(){rng=(rng*1103515245+12345)%2147483648;return rng/2147483648;}
 var comprimento=5200+fase*450,passo=170,pontos=[],y=0;
 for(var x=0;x<=comprimento+passo;x+=passo){
  if(x>500&&x<comprimento-500)y=clamp(y+(sorteio()-0.48)*72,-150,120);
  pontos.push({x:x,y:y});
 }
 function yBaseEm(x){
  for(var j=0;j<pontos.length-1;j++){var a=pontos[j],b=pontos[j+1];
   if(x>=a.x&&x<=b.x)return a.y+(b.y-a.y)*((x-a.x)/(b.x-a.x));}
  return pontos[pontos.length-1].y;
 }
 // Lacunas pulaveis certinho: largura contida, rampa de madeira
 // colada antes de cada uma e pouso nivelado com a saida.
 var lacunas=[];var nLac=2+Math.floor(fase/2);
 for(var l=0;l<nLac;l++){
  var lx=1550+l*((comprimento-2700)/Math.max(1,nLac))+sorteio()*220;
  lacunas.push({x:lx,largura:Math.min(225,150+fase*7+sorteio()*32),y:0});
 }
 lacunas.forEach(function(lac){
  lac.y=yBaseEm(lac.x-430);
  pontos.forEach(function(pt){
   if(pt.x>=lac.x-460&&pt.x<=lac.x+lac.largura+560)pt.y=lac.y;
  });
 });
 var rampas=lacunas.map(function(lac){return{x:lac.x-252,largura:252,altura:92,daLacuna:true};});
 var nExtras=1+Math.floor(fase/4);
 for(var r=0;r<nExtras;r++){
  var rx=900+r*((comprimento-1800)/nExtras)+sorteio()*300;
  var perto=lacunas.some(function(lac){return Math.abs(rx-lac.x)<620;});
  if(!perto)rampas.push({x:rx,largura:240,altura:84,daLacuna:false});
 }
 function chaoEm(x){
  for(var i=0;i<lacunas.length;i++)if(x>lacunas[i].x&&x<lacunas[i].x+lacunas[i].largura)return null;
  var base=yBaseEm(x);
  for(var k=0;k<rampas.length;k++){
   var rp=rampas[k];
   if(x>=rp.x&&x<=rp.x+rp.largura){
    var t=(x-rp.x)/rp.largura;
    base-=Math.sin(t*Math.PI*0.5)*rp.altura;
   }
  }
  return base;
 }
 // 20 moedas espalhadas e alcancaveis: fileira na altura do carro,
 // arco baixo sobre a lacuna seguindo o salto da rampa.
 var moedas=[];
 for(var m=0;m<20;m++){
  var mx=620+(comprimento-1080)*(m/19)+(sorteio()-0.5)*70,my=null;
  for(var q=0;q<lacunas.length;q++){
   var lac2=lacunas[q];
   if(mx>lac2.x-190&&mx<lac2.x+lac2.largura+190){
    var t2=clamp((mx-(lac2.x-190))/(lac2.largura+380),0,1);
    my=lac2.y-118-Math.sin(t2*Math.PI)*78;
   }
  }
  if(my==null){
   var chao=chaoEm(mx);
   my=(chao==null?0:chao)-84-(m%5===2?38:0)-sorteio()*16;
  }
  moedas.push({x:mx,y:my,pegada:false});
 }
 return{comprimento:comprimento,pontos:pontos,rampas:rampas,lacunas:lacunas,moedas:moedas,chaoEm:chaoEm};
}
// ===== Painel / Menu Cristao =====
function fecharPainel(){if(E&&E.painel){E.painel.remove();E.painel=null;}}
function caixaPainel(){fecharPainel();var p=el('div','jcarro-painel');var c=el('div','jcarro-caixa');p.appendChild(c);E.tela.appendChild(p);E.painel=p;return c;}
var ICONES={continuar:'M8 5v14l11-7z',regras:'M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z',narrador:'M4 10v4h4l6 5V5l-6 5z',louvor:'M9 18V6l10-2v11',salvar:'M5 4h11l3 3v13H5z',avise:'M4 6h16v12H4z',sair:'M14 4h5v16h-5M4 12h10M10 7l5 5-5 5',voltar:'M9 6L4 11l5 5M4 11h10a6 6 0 0 1 6 6',proxima:'M5 12h13M13 6l6 6-6 6',repetir:'M20 12a8 8 0 1 1-2.3-5.6M20 4v5h-5'};
function itemMenu(caixa,icone,texto,classe,fn){var b=el('button','jcarro-item '+(classe||''));b.type='button';b.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(ICONES[icone]||ICONES.continuar)+'"/></svg>';b.appendChild(el('span','',texto));b.onclick=fn;caixa.appendChild(b);return b;}
function abrirRegras(){var caixa=caixaPainel();caixa.appendChild(el('h3','','Regras'));caixa.appendChild(el('p','jcarro-tag',TITULO+' · '+SLOGAN));
 ['Acelerador e freio à direita: acelerar vai pra frente, freio vai pra trás.',
  'Setas à esquerda só inclinam o carro no salto: esquerda empina, direita afunda a frente, até 90°. No chão não empina.',
  'Galão circular transparente acima do acelerador: enche de azul; toque pra usar o nitro.',
  'Colete as 20 moedas espalhadas de cada fase e chegue à bandeira.',
  'A vida é o fluido vermelho em 5 espaços, sem números: cair de altura tira um espaço, bater tira meio. Se acabar, o carro quebra.',
  'São 10 fases seguindo os profetas, com narração bíblica no início e no fim.']
 .forEach(function(t){caixa.appendChild(el('p','jcarro-texto',t));});
 itemMenu(caixa,'voltar','Voltar','destaque',function(){abrirPause(true);});}
function abrirPause(preservar){
 if(!E)return;
 if(!preservar){E.modoAntesPause=E.modo;pararNarracao();soltarControles();}
 E.modo='pause';gravarSnapshot();
 var caixa=caixaPainel();caixa.appendChild(el('h3','','Menu'));caixa.appendChild(el('p','jcarro-tag',TITULO+' · '+SLOGAN));
 caixa.appendChild(el('p','jcarro-info','Fase '+(E.fase+1)+' de 10 · '+FASES[E.fase].profeta+' · Moedas '+E.moedasPegadas+'/20'));
 itemMenu(caixa,'continuar','Continuar','destaque',function(){fecharPainel();E.modo=E.modoAntesPause==='fim'?'fim':'jogando';E.ultimoTempo=0;});
 itemMenu(caixa,'regras','Regras','',abrirRegras);
 itemMenu(caixa,'narrador',narradorLigado()?'Narrador: ligado':'Narrador: desligado','',function(){try{localStorage.setItem('rc_narrador_jogos',narradorLigado()?'0':'1');}catch(e){}if(!narradorLigado())pararNarracao();abrirPause(true);});
 var estado=null;try{estado=window.RC_MIDIA?window.RC_MIDIA.estadoAtual():null;}catch(e){}
 itemMenu(caixa,'louvor',estado&&estado.tocando?'Pausar o louvor':'Retomar o louvor','',function(){try{if(window.RC_MIDIA)window.RC_MIDIA.alternarPausa();}catch(e){}abrirPause(true);});
 itemMenu(caixa,'salvar','Salvar','',function(){var p=obterProgresso();p.faseMaxima=Math.max(p.faseMaxima||0,E.fase);salvarProgresso(p);gravarSnapshot();avisar('Progresso salvo.');abrirPause(true);});
 itemMenu(caixa,'avise','Avise o criador','',function(){abrirAviso(function(){abrirPause(true);});});
 itemMenu(caixa,'sair','Sair','sair',function(){fecharInterno(true);});
}
function abrirAviso(voltarFn){var caixa=caixaPainel();caixa.appendChild(el('h3','','Avise o criador'));caixa.appendChild(el('p','jcarro-tag',TITULO+' · '+SLOGAN));
 caixa.appendChild(el('p','jcarro-texto','Encontrou um problema? Escreva aqui que o criador recebe.'));
 var texto=document.createElement('textarea');texto.rows=4;texto.placeholder='Digite o problema aqui...';caixa.appendChild(texto);
 var enviar=itemMenu(caixa,'avise','Enviar aviso','destaque',function(){var msg=texto.value.trim();if(!msg){texto.focus();return;}enviar.disabled=true;enviarAviso(msg,function(ok){var c2=caixaPainel();c2.appendChild(el('h3','',ok?'Aviso enviado':'Aviso guardado'));c2.appendChild(el('p','jcarro-texto',ok?'Obrigado! O criador vai ver.':'Sem conexão agora: ficou guardado neste aparelho.'));itemMenu(c2,'continuar','Continuar','destaque',voltarFn);});});
 itemMenu(caixa,'voltar','Voltar','',voltarFn);}
function soltarControles(){if(!E)return;Object.keys(E.controles).forEach(function(k){E.controles[k]=false;});if(E.botoes)Object.keys(E.botoes).forEach(function(k){E.botoes[k].classList.remove('ativo');});}
function fecharInterno(chamarAoSair){
 if(!E)return;var cb=E.cb;
 pararNarracao();soltarControles();
 if(E.raf)cancelAnimationFrame(E.raf);
 document.removeEventListener('keydown',E.teclas);
 document.removeEventListener('keyup',E.teclas);
 try{if(document.fullscreenElement)document.exitFullscreen().catch(function(){});}catch(e){}
 try{if(screen.orientation&&screen.orientation.unlock)screen.orientation.unlock();}catch(e){}
 document.removeEventListener('visibilitychange',E.visibilidade);
 window.removeEventListener('resize',E.redimensionar);
 window.removeEventListener('orientationchange',E.mudouOrientacao);
 document.removeEventListener('fullscreenchange',E.mudouOrientacao);
 if(window.visualViewport)window.visualViewport.removeEventListener('resize',E.redimensionar);
 window.removeEventListener('blur',E.soltarJanela);
 if(E.tela)E.tela.remove();
 E=null;
 if(chamarAoSair){limparSnapshot();if(cb&&cb.aoSair)cb.aoSair();}
}
// ===== Fisica =====
function iniciarFase(fase,retomar){
 E.fase=clamp(fase,0,9);
 E.terreno=gerarFase(E.fase);
 E.carro={x:180,y:(E.terreno.chaoEm(180)||0)-34,vx:0,vy:0,angulo:0,velAngular:0,noChao:true,quedaMax:0,giroAr:0};
 E.moedasPegadas=0;E.vida=10;E.nitro=35;E.modo='jogando';E.tempoDano=0;E.ultimoTempo=0;E.cameraX=0;
 if(retomar&&retomar.x>180){
  E.carro.x=clamp(retomar.x,180,E.terreno.comprimento-200);
  var chao=E.terreno.chaoEm(E.carro.x);
  E.carro.y=(chao==null?0:chao)-34;
  E.moedasPegadas=clamp(retomar.moedas||0,0,20);
  E.vida=clamp(retomar.vida||10,1,10);
  E.nitro=clamp(retomar.nitro==null?35:retomar.nitro,0,100);
  var restantes=E.moedasPegadas;
  E.terreno.moedas.forEach(function(m){if(restantes>0&&m.x<E.carro.x){m.pegada=true;restantes--;}});
  E.moedasPegadas-=restantes;
 }
 atualizarHud();gravarSnapshot();
 narrar('Siga o profeta. '+(E.fase===0?SLOGAN+'. ':'')+'Fase '+(E.fase+1)+'. '+FASES[E.fase].profeta+', em '+FASES[E.fase].lugar+'. '+FASES[E.fase].inicio);
}
function atualizarHud(){
 if(!E)return;
 E.hudMoedas.textContent=String(E.moedasPegadas);
 if(E.hudVida)E.hudVida.forEach(function(seg,i){seg.style.width=(clamp(E.vida-i*2,0,2)/2*100)+'%';});
 E.hudNitro.style.height=clamp(E.nitro,0,100)+'%';
}
function dano(n,motivo){
 if(!E||E.tempoDano>0||E.modo!=='jogando')return;
 E.vida-=n;E.tempoDano=0.9;atualizarHud();
 if(E.vida<=0){E.vida=0;atualizarHud();fimDeFase(false,'O carro quebrou. '+motivo);}
 else avisar(motivo);
}
function fimDeFase(venceu,motivo){
 if(!E||E.modo==='fim')return;
 E.modo='fim';soltarControles();pararNarracao();
 var p=obterProgresso();
 if(venceu){
  p.faseMaxima=Math.max(p.faseMaxima||0,Math.min(9,E.fase+1));
  p.pontos=(p.pontos||0)+1+E.moedasPegadas;
  if(E.fase>=9)p.concluiu=(p.concluiu||0)+1;
  salvarProgresso(p);limparSnapshot();
  narrar(FASES[E.fase].fim+' Referência: '+FASES[E.fase].ref+'.');
 }
 var caixa=caixaPainel();
 caixa.appendChild(el('h3','',venceu?(E.fase>=9?'Jornada completa!':'Fase completa!'):'Carro quebrado'));
 caixa.appendChild(el('p','jcarro-tag',FASES[E.fase].profeta+' · '+FASES[E.fase].lugar));
 caixa.appendChild(el('p','jcarro-texto',venceu?FASES[E.fase].fim:motivo));
 caixa.appendChild(el('p','jcarro-info','Moedas '+E.moedasPegadas+'/20 · '+FASES[E.fase].ref));
 if(venceu&&E.fase<9)itemMenu(caixa,'proxima','Próxima fase','destaque',function(){fecharPainel();iniciarFase(E.fase+1,null);});
 if(venceu&&E.fase>=9)itemMenu(caixa,'repetir','Jogar de novo','destaque',function(){fecharPainel();iniciarFase(0,null);});
 if(!venceu)itemMenu(caixa,'repetir','Tentar de novo','destaque',function(){fecharPainel();iniciarFase(E.fase,null);});
 itemMenu(caixa,'sair','Sair','sair',function(){fecharInterno(true);});
}
function passo(dt){
 var c=E.carro,ctl=E.controles,terreno=E.terreno;
 E.tempoDano=Math.max(0,E.tempoDano-dt);
 var chaoAntes=terreno.chaoEm(c.x);
 var inclinacao=chaoAntes==null?0:Math.atan2((terreno.chaoEm(c.x+42)==null?chaoAntes:terreno.chaoEm(c.x+42))-(terreno.chaoEm(c.x-42)==null?chaoAntes:terreno.chaoEm(c.x-42)),84);
 if(c.noChao){
  var semComando=!ctl.acelerar&&!ctl.freio&&!(ctl.nitro&&E.nitro>0);
  if(semComando){
   // Sem acelerar o carro fica parado: freio de mao suave, sem
   // descer sozinho na ladeira.
   c.vx-=c.vx*Math.min(1,dt*3.4);
   if(Math.abs(c.vx)<16)c.vx=0;
  }else{
   if(ctl.acelerar)c.vx+=640*dt;
   if(ctl.freio)c.vx-=540*dt;
   if(ctl.nitro&&E.nitro>0){c.vx+=950*dt;E.nitro=Math.max(0,E.nitro-38*dt);}
   c.vx-=c.vx*0.32*dt;
   if(Math.abs(c.vx)>30)c.vx-=Math.sin(inclinacao)*380*dt;
  }
  c.vx=clamp(c.vx,-330,780);
  c.x+=c.vx*dt;
  var chao=terreno.chaoEm(c.x);
  if(chao==null){
   c.noChao=false;c.vy=c.vx>170?-clamp(c.vx*0.58,300,480):0;c.quedaMax=c.y;c.giroAr=0;
  }else{
   var alvoY=chao-34;
   if(alvoY-c.y>46){c.noChao=false;c.vy=0;c.quedaMax=c.y;c.giroAr=0;}
   else{
    if(c.y-alvoY>24&&c.vx>190){c.noChao=false;c.vy=-clamp(Math.abs(c.vx)*0.56,290,470);c.quedaMax=c.y;c.giroAr=0;}
    else{c.y=alvoY;c.vy=0;c.angulo+=(inclinacao-c.angulo)*Math.min(1,dt*10);c.velAngular=0;}
   }
  }
  // Parede de subida ingreme: bater tira 1.
  if(c.noChao&&Math.abs(inclinacao)>1.05&&Math.abs(c.vx)>330){dano(1,'Bateu na subida!');c.vx*=0.25;}
 }else{
  c.vy+=1280*dt;
  if(ctl.acelerar)c.vx+=170*dt;
  if(ctl.freio)c.vx-=170*dt;
  c.vx=clamp(c.vx,-360,820);
  if(ctl.nitro&&E.nitro>0){c.vx+=620*dt;E.nitro=Math.max(0,E.nitro-38*dt);}
  // Setas so no ar: esquerda empina, direita afunda a frente.
  if(ctl.esquerda)c.velAngular-=5.2*dt;
  if(ctl.direita)c.velAngular+=5.2*dt;
  c.velAngular=clamp(c.velAngular,-3.4,3.4);
  c.angulo=clamp(c.angulo+c.velAngular*dt,-Math.PI/2,Math.PI/2);
  c.giroAr+=Math.abs(c.velAngular*dt);
  c.x+=c.vx*dt;c.y+=c.vy*dt;
  c.quedaMax=Math.min(c.quedaMax,c.y);
  var chao2=terreno.chaoEm(c.x);
  if(chao2!=null&&c.y>=chao2-34&&c.vy>=0){
   var alturaQueda=(chao2-34)-c.quedaMax;
   var diferenca=Math.abs(((c.angulo-inclinacao+Math.PI*3)%(Math.PI*2))-Math.PI);
   c.y=chao2-34;c.noChao=true;
   if(diferenca>1.35){dano(1,'Pousou de teto!');c.vx*=0.3;}
   else if(alturaQueda>330||c.vy>980)dano(2,'Caiu de muito alto!');
   else if(c.giroAr>0.7){E.nitro=clamp(E.nitro+22,0,100);avisar('Pouso bonito! Nitro encheu.');}
   c.vy=0;c.velAngular=0;c.angulo=inclinacao;
  }
  if(c.y>760){ // caiu na lacuna
   dano(2,'Caiu na lacuna!');
   if(E.modo==='jogando'){
    var volta=c.x-260;
    while(volta>180&&terreno.chaoEm(volta)==null)volta-=60;
    c.x=Math.max(180,volta);c.y=(terreno.chaoEm(c.x)||0)-34;c.vx=0;c.vy=0;c.angulo=0;c.noChao=true;
   }
  }
 }
 c.x=clamp(c.x,70,terreno.comprimento+160);
 if(c.x<=72&&c.vx<0)c.vx=0;
 E.nitro=clamp(E.nitro+dt*3.2,0,100);
 terreno.moedas.forEach(function(m){
  if(!m.pegada&&Math.abs(m.x-c.x)<70&&Math.abs(m.y-c.y)<82){
   m.pegada=true;E.moedasPegadas++;E.nitro=clamp(E.nitro+4,0,100);atualizarHud();gravarSnapshot();
  }
 });
 if(c.x>=terreno.comprimento-40)fimDeFase(true,'');
 atualizarHud();
}
// ===== Desenho (canvas leve, design do esboco aprovado) =====
function nuvem(ctx,x,y,esc,cor){
 ctx.fillStyle=cor;ctx.beginPath();
 ctx.ellipse(x,y,66*esc,25*esc,0,0,7);ctx.ellipse(x+46*esc,y+5*esc,48*esc,20*esc,0,0,7);
 ctx.ellipse(x-50*esc,y+7*esc,44*esc,18*esc,0,0,7);ctx.ellipse(x+6*esc,y-15*esc,42*esc,22*esc,0,0,7);
 ctx.fill();
}
function oliveira(ctx,x,chao,esc){
 ctx.fillStyle='rgba(30,45,20,.28)';ctx.beginPath();ctx.ellipse(x+16*esc,chao+4*esc,58*esc,10*esc,0,0,7);ctx.fill();
 ctx.strokeStyle='#5b3a1e';ctx.lineCap='round';
 ctx.lineWidth=11*esc;ctx.beginPath();ctx.moveTo(x,chao);ctx.quadraticCurveTo(x+8*esc,chao-44*esc,x-4*esc,chao-78*esc);ctx.stroke();
 ctx.lineWidth=6*esc;ctx.beginPath();ctx.moveTo(x-2*esc,chao-58*esc);ctx.lineTo(x-34*esc,chao-86*esc);
 ctx.moveTo(x+2*esc,chao-64*esc);ctx.lineTo(x+36*esc,chao-92*esc);ctx.stroke();
 var copas=[[-38,-96,34],[0,-116,42],[40,-98,34],[-14,-84,30],[22,-82,28]];
 copas.forEach(function(c,i){
  var g=ctx.createRadialGradient(x+(c[0]-10)*esc,chao+(c[1]-12)*esc,4,x+c[0]*esc,chao+c[1]*esc,c[2]*esc);
  g.addColorStop(0,i%2?'#7fae4c':'#5d9440');g.addColorStop(1,'#2e5d27');
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(x+c[0]*esc,chao+c[1]*esc,c[2]*esc,0,7);ctx.fill();
 });
 ctx.fillStyle='rgba(255,255,220,.5)';
 for(var i=0;i<9;i++){ctx.beginPath();ctx.arc(x+((i*37)%76-38)*esc,chao-(82+(i*23)%44)*esc,3*esc,0,7);ctx.fill();}
 ctx.fillStyle='rgba(20,50,22,.45)';
 for(var j=0;j<12;j++){ctx.beginPath();ctx.arc(x+((j*29)%84-42)*esc,chao-(74+(j*19)%52)*esc,4*esc,0,7);ctx.fill();}
 ctx.fillStyle='#31491f';
 for(var k=0;k<7;k++){ctx.beginPath();ctx.ellipse(x+((k*41)%70-35)*esc,chao-(88+(k*17)%36)*esc,3*esc,4.5*esc,0.4,0,7);ctx.fill();}
}
function desenhar(){
 if(!E||!E.terreno||!E.carro)return;
 var ctx=E.ctx,W=E.largura,H=E.altura,c=E.carro;
 var escala=clamp(Math.min(W/980,H/560),0.52,1.15);
 var camX=clamp(c.x-W/escala*0.38,0,Math.max(0,E.terreno.comprimento-W/escala+300));
 var camY=clamp(c.y-H/escala*0.58,-430,260);
 E.cameraX=camX;
 var ceu=ctx.createLinearGradient(0,0,0,H);
 ceu.addColorStop(0,'#0f8fe8');ceu.addColorStop(0.5,'#57bdf5');ceu.addColorStop(1,'#dff3ff');
 ctx.fillStyle=ceu;ctx.fillRect(0,0,W,H);
 var sol=ctx.createRadialGradient(W*0.86,H*0.13,4,W*0.86,H*0.13,90);
 sol.addColorStop(0,'rgba(255,248,200,.98)');sol.addColorStop(0.35,'rgba(255,236,160,.75)');sol.addColorStop(1,'rgba(255,236,160,0)');
 ctx.fillStyle=sol;ctx.fillRect(W*0.86-95,H*0.13-95,190,190);
 for(var n=0;n<7;n++){
  var nx=((n*430-camX*0.16)%(W+380)+(W+380))%(W+380)-190,ny=40+(n%3)*46;
  nuvem(ctx,nx,ny+7,1,'rgba(190,220,245,.55)');
  nuvem(ctx,nx,ny,1,'rgba(255,252,240,.95)');
 }
 // Montanhas em camadas
 [[0.14,'#7fb2c9',0.34],[0.24,'#4d8a72',0.26],[0.36,'#356b4a',0.18]].forEach(function(camada){
  ctx.fillStyle=camada[1];ctx.beginPath();ctx.moveTo(0,H*0.78);
  for(var mx=0;mx<=W;mx+=70)
   ctx.lineTo(mx,H*0.78-Math.abs(Math.sin((mx+camX*camada[0])*0.0055+camada[0]*9))*H*camada[2]-H*0.04);
  ctx.lineTo(W,H);ctx.lineTo(0,H);ctx.closePath();ctx.fill();
 });
 // Textura nas colinas: pontinhos de arvores ao fundo
 for(var tv=0;tv<90;tv++){
  var tx=((tv*97-camX*0.3)%(W+80)+(W+80))%(W+80)-40;
  var ty=H*0.56+((tv*53)%Math.max(40,H*0.2));
  ctx.fillStyle=tv%3?'rgba(24,74,42,.5)':'rgba(74,140,74,.55)';
  ctx.beginPath();ctx.arc(tx,ty,3+(tv%4),0,7);ctx.fill();
 }
 // Vila biblica ao fundo
 for(var v=0;v<8;v++){
  var vx=((v*330-camX*0.34)%(W+320)+(W+320))%(W+320)-160,vy=H*0.6+(v%3)*15,vh=30+(v%4)*7;
  ctx.fillStyle='rgba(60,45,25,.25)';ctx.beginPath();ctx.ellipse(vx+26,vy+3,34,6,0,0,7);ctx.fill();
  var parede=ctx.createLinearGradient(vx,vy-vh,vx+46,vy);
  parede.addColorStop(0,'rgba(246,226,188,.98)');parede.addColorStop(1,'rgba(206,172,122,.98)');
  ctx.fillStyle=parede;ctx.fillRect(vx,vy-vh,46,vh);
  ctx.strokeStyle='rgba(150,116,72,.55)';ctx.lineWidth=1;
  for(var pedra=1;pedra<4;pedra++){ctx.beginPath();ctx.moveTo(vx,vy-vh+pedra*vh/4);ctx.lineTo(vx+46,vy-vh+pedra*vh/4);ctx.stroke();}
  var telhado=ctx.createLinearGradient(vx,vy-vh-17,vx,vy-vh);
  telhado.addColorStop(0,'rgba(196,116,62,.98)');telhado.addColorStop(1,'rgba(146,78,38,.98)');
  ctx.fillStyle=telhado;ctx.beginPath();
  ctx.moveTo(vx-5,vy-vh);ctx.lineTo(vx+23,vy-vh-17);ctx.lineTo(vx+51,vy-vh);ctx.closePath();ctx.fill();
  ctx.strokeStyle='rgba(110,56,26,.6)';
  for(var telha=1;telha<5;telha++){ctx.beginPath();ctx.moveTo(vx-5+telha*11,vy-vh);ctx.lineTo(vx+8+telha*7,vy-vh-12);ctx.stroke();}
  ctx.fillStyle='rgba(90,58,30,.95)';ctx.beginPath();
  ctx.moveTo(vx+17,vy);ctx.lineTo(vx+17,vy-11);ctx.quadraticCurveTo(vx+22,vy-18,vx+28,vy-11);ctx.lineTo(vx+28,vy);ctx.closePath();ctx.fill();
  ctx.fillStyle='rgba(255,214,120,.95)';ctx.fillRect(vx+5,vy-vh+9,8,9);ctx.fillRect(vx+33,vy-vh+9,8,9);
  ctx.strokeStyle='rgba(90,58,30,.8)';ctx.strokeRect(vx+5,vy-vh+9,8,9);ctx.strokeRect(vx+33,vy-vh+9,8,9);
  if(v%3===0){ctx.fillStyle='rgba(222,196,152,.96)';ctx.fillRect(vx+52,vy-vh-16,17,vh+16);
   ctx.fillStyle='rgba(150,84,44,.96)';ctx.beginPath();ctx.moveTo(vx+49,vy-vh-16);
   ctx.lineTo(vx+60,vy-vh-30);ctx.lineTo(vx+72,vy-vh-16);ctx.closePath();ctx.fill();}
 }
 ctx.save();ctx.scale(escala,escala);ctx.translate(-camX,-camY+H/escala*0.16);
 var x0=Math.max(0,camX-90),x1=Math.min(E.terreno.comprimento+260,camX+W/escala+90);
 // Terra/barro com profundidade, estratos e pedras
 var terra=ctx.createLinearGradient(0,-160,0,760);
 terra.addColorStop(0,'#a06a35');terra.addColorStop(0.35,'#7c4f26');terra.addColorStop(1,'#4a2e16');
 function faixaChao(desloc,cor,largura){
  ctx.lineWidth=largura;ctx.strokeStyle=cor;ctx.lineCap='round';ctx.beginPath();var traco=false;
  for(var x=x0;x<=x1;x+=16){var ch=E.terreno.chaoEm(x);
   if(ch==null){traco=false;continue;}
   if(!traco){ctx.moveTo(x,ch+desloc);traco=true;}else ctx.lineTo(x,ch+desloc);}
  ctx.stroke();
 }
 var comecou=false,ultimoX=x0,inicioX=x0;
 for(var x=x0;x<=x1;x+=16){
  var chao=E.terreno.chaoEm(x);
  if(chao==null){
   if(comecou){ctx.lineTo(ultimoX,780);ctx.lineTo(inicioX,780);ctx.closePath();ctx.fillStyle=terra;ctx.fill();comecou=false;}
   continue;
  }
  if(!comecou){ctx.beginPath();ctx.moveTo(x,chao);comecou=true;inicioX=x;}
  else ctx.lineTo(x,chao);
  ultimoX=x;
 }
 if(comecou){ctx.lineTo(ultimoX,780);ctx.lineTo(inicioX,780);ctx.closePath();ctx.fillStyle=terra;ctx.fill();}
 [46,96,156,228].forEach(function(d,i){faixaChao(d,'rgba(46,28,12,'+(0.34-i*0.05)+')',9);});
 faixaChao(10,'rgba(74,46,22,.5)',6);   // sulco da roda
 faixaChao(26,'rgba(74,46,22,.4)',6);   // sulco da roda
 faixaChao(-4,'#d9a35c',17);       // estrada de chao
 faixaChao(-8,'rgba(255,226,170,.55)',4);
 faixaChao(-13,'#58a83c',8);       // grama na borda
 faixaChao(-18,'#7cc24f',3);
 // Pedrinhas e tufos de grama deterministas
 for(var pd=0;pd<70;pd++){
  var px=pd*149+((pd*67)%90);if(px<x0||px>x1)continue;
  var pchao=E.terreno.chaoEm(px);if(pchao==null)continue;
  if(pd%3===0){ctx.strokeStyle='#4e9b35';ctx.lineWidth=3;ctx.beginPath();
   ctx.moveTo(px,pchao-12);ctx.lineTo(px-6,pchao-28);ctx.moveTo(px+4,pchao-12);ctx.lineTo(px+5,pchao-31);
   ctx.moveTo(px+8,pchao-12);ctx.lineTo(px+15,pchao-26);ctx.stroke();}
  else{var py=pchao+16+(pd%4)*22,pr=9+(pd%3)*4;
   ctx.fillStyle='rgba(46,28,12,.45)';ctx.beginPath();ctx.ellipse(px+3,py+4,pr,5,0,0,7);ctx.fill();
   var pedraG=ctx.createRadialGradient(px-pr*0.3,py-3,2,px,py,pr);
   pedraG.addColorStop(0,'#c9b18c');pedraG.addColorStop(1,'#7d6242');
   ctx.fillStyle=pedraG;ctx.beginPath();ctx.ellipse(px,py,pr,6,0,0,7);ctx.fill();
   if(pd%5===0){ctx.strokeStyle='rgba(46,28,12,.5)';ctx.lineWidth=2;ctx.beginPath();
    ctx.moveTo(px-16,py+18);ctx.lineTo(px-4,py+26);ctx.lineTo(px+8,py+22);ctx.lineTo(px+18,py+30);ctx.stroke();}}
 }
 // Rampas de madeira do esboco (tabuas + suporte)
 E.terreno.rampas.forEach(function(rp){
  if(rp.x+rp.largura<x0||rp.x>x1)return;
  var base=E.terreno.chaoEm(rp.x+rp.largura+6);
  var yBase=(base==null?E.terreno.chaoEm(rp.x):base);
  if(yBase==null)return;
  var topo=yBase-rp.altura;
  ctx.strokeStyle='#6b4423';ctx.lineWidth=13;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(rp.x+rp.largura-16,topo+8);ctx.lineTo(rp.x+rp.largura-16,yBase+66);ctx.stroke();
  ctx.lineWidth=9;ctx.beginPath();ctx.moveTo(rp.x+rp.largura-16,yBase+60);
  ctx.lineTo(rp.x+44,yBase-8);ctx.stroke();
  for(var t=0;t<=6;t++){
   var tx=rp.x+(rp.largura/6)*t,ty=yBase-Math.sin((t/6)*Math.PI*0.5)*rp.altura;
   ctx.save();ctx.translate(tx,ty);ctx.rotate(-Math.atan2(rp.altura,rp.largura)*0.9);
   ctx.fillStyle=t%2?'#b97e3c':'#c98d47';ctx.strokeStyle='#7c4f26';ctx.lineWidth=2;
   ctx.fillRect(-24,-9,48,15);ctx.strokeRect(-24,-9,48,15);
   ctx.strokeStyle='rgba(124,79,38,.65)';ctx.beginPath();ctx.moveTo(-20,-3);ctx.lineTo(20,-3);ctx.stroke();
   ctx.restore();
  }
 });
 // Placa de madeira com cruz antes da lacuna
 E.terreno.lacunas.forEach(function(lac){
  var sx=lac.x-330;if(sx<x0||sx>x1)return;
  var schao=E.terreno.chaoEm(sx);if(schao==null)return;
  ctx.fillStyle='#6b4423';ctx.fillRect(sx-5,schao-96,10,96);
  ctx.fillStyle='#9a6732';ctx.strokeStyle='#5f3c1a';ctx.lineWidth=3;
  ctx.beginPath();ctx.moveTo(sx-42,schao-104);ctx.lineTo(sx+34,schao-104);ctx.lineTo(sx+54,schao-88);
  ctx.lineTo(sx+34,schao-72);ctx.lineTo(sx-42,schao-72);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle='#ffe9b0';ctx.font='900 26px sans-serif';ctx.textAlign='center';
  ctx.fillText('✝',sx-2,schao-78);
 });
 // Oliveiras e arbustos com flores
 for(var a=0;a<30;a++){
  var ax=a*330+((a*137)%170);if(ax<x0-90||ax>x1+90)continue;
  var achao=E.terreno.chaoEm(ax);if(achao==null)continue;
  if(a%2===0)oliveira(ctx,ax,achao-8,0.82+(a%3)*0.14);
  else{
   ctx.fillStyle='rgba(30,45,20,.28)';ctx.beginPath();ctx.ellipse(ax+10,achao+2,44,8,0,0,7);ctx.fill();
   ctx.fillStyle='#2e6b2e';ctx.beginPath();
   ctx.arc(ax,achao-26,30,0,7);ctx.arc(ax+28,achao-18,22,0,7);ctx.arc(ax-28,achao-18,22,0,7);ctx.fill();
   ctx.fillStyle='#5da244';ctx.beginPath();ctx.arc(ax-8,achao-38,20,0,7);ctx.fill();
   ctx.fillStyle='#fff7d6';
   for(var f=0;f<6;f++){ctx.beginPath();ctx.arc(ax-24+(f*17)%52,achao-16-(f*11)%26,3.2,0,7);ctx.fill();}
  }
 }
 // Bandeira da chegada
 var fx=E.terreno.comprimento-40,fchao=E.terreno.chaoEm(fx)||0;
 ctx.fillStyle='#5b3a1e';ctx.fillRect(fx,fchao-196,9,196);
 var bandeira=ctx.createLinearGradient(fx,fchao-196,fx+110,fchao-120);
 bandeira.addColorStop(0,'#ffe08a');bandeira.addColorStop(1,'#e8a812');
 ctx.fillStyle=bandeira;ctx.beginPath();ctx.moveTo(fx+9,fchao-196);
 ctx.quadraticCurveTo(fx+62,fchao-182,fx+112,fchao-160);
 ctx.quadraticCurveTo(fx+60,fchao-140,fx+9,fchao-122);ctx.closePath();ctx.fill();
 ctx.fillStyle='#0a1f3d';ctx.font='900 27px sans-serif';ctx.textAlign='left';ctx.fillText('✝',fx+26,fchao-146);
 // Moedas douradas com estrela, igual esboco
 E.terreno.moedas.forEach(function(m){
  if(m.pegada||m.x<x0-60||m.x>x1+60)return;
  var brilho=0.74+Math.abs(Math.sin(Date.now()/260+m.x))*0.26;
  ctx.save();ctx.translate(m.x,m.y+Math.sin(Date.now()/380+m.x)*4);ctx.scale(brilho,1);
  var ouro=ctx.createRadialGradient(-8,-9,3,0,0,26);
  ouro.addColorStop(0,'#fff3b0');ouro.addColorStop(0.55,'#fbbf24');ouro.addColorStop(1,'#d97706');
  ctx.fillStyle=ouro;ctx.strokeStyle='#92400e';ctx.lineWidth=4;
  ctx.beginPath();ctx.arc(0,0,25,0,7);ctx.fill();ctx.stroke();
  ctx.strokeStyle='rgba(146,64,14,.75)';ctx.lineWidth=2;
  ctx.beginPath();ctx.arc(0,0,18,0,7);ctx.stroke();
  ctx.fillStyle='#b45309';ctx.beginPath();
  for(var pt=0;pt<8;pt++){
   var ang=pt*Math.PI/4-Math.PI/2,raio=pt%2?6:14;
   var vx2=Math.cos(ang)*raio,vy2=Math.sin(ang)*raio;
   if(pt===0)ctx.moveTo(vx2,vy2);else ctx.lineTo(vx2,vy2);
  }
  ctx.closePath();ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.9)';ctx.beginPath();ctx.arc(-9,-11,4,0,7);ctx.fill();
  ctx.restore();
 });
 desenharCarro(ctx);
 ctx.restore();
}
function desenharCarro(ctx){
 var c=E.carro,cor=CORES_CARRO[E.fase];
 // Poeira atras quando anda
 if(c.noChao&&Math.abs(c.vx)>130){
  ctx.fillStyle='rgba(216,183,140,.5)';
  for(var d=0;d<5;d++){
   var dx=c.x-88-d*24-Math.sign(c.vx)*((Date.now()/9+d*17)%26);
   ctx.beginPath();ctx.arc(dx,c.y+30-d*5,9+d*4,0,7);ctx.fill();
  }
 }
 ctx.save();ctx.translate(c.x,c.y);ctx.rotate(c.angulo);
 ctx.fillStyle='rgba(30,20,8,.32)';ctx.beginPath();ctx.ellipse(2,62,96,13,0,0,7);ctx.fill();
 var feixe=ctx.createLinearGradient(96,-24,240,8);
 feixe.addColorStop(0,'rgba(255,243,176,.4)');feixe.addColorStop(1,'rgba(255,243,176,0)');
 ctx.fillStyle=feixe;ctx.beginPath();ctx.moveTo(96,-32);ctx.lineTo(244,-6);ctx.lineTo(244,34);ctx.lineTo(96,-14);ctx.closePath();ctx.fill();
 // Bandeirinha azul com cruz dourada
 ctx.strokeStyle='#5b3a1e';ctx.lineWidth=5;ctx.lineCap='round';
 ctx.beginPath();ctx.moveTo(-74,-30);ctx.lineTo(-82,-112);ctx.stroke();
 var pano=ctx.createLinearGradient(-82,-112,-128,-72);
 pano.addColorStop(0,'#1d4ed8');pano.addColorStop(1,'#0b2a63');
 ctx.fillStyle=pano;ctx.beginPath();ctx.moveTo(-82,-112);
 ctx.quadraticCurveTo(-108,-100,-130,-92);ctx.quadraticCurveTo(-106,-82,-82,-72);ctx.closePath();ctx.fill();
 ctx.fillStyle='#f5c542';ctx.font='900 24px sans-serif';ctx.fillText('✝',-112,-82);
 // Caixote atras
 ctx.fillStyle='#a9743a';ctx.strokeStyle='#6b4423';ctx.lineWidth=3;
 ctx.fillRect(-104,-34,34,44);ctx.strokeRect(-104,-34,34,44);
 ctx.beginPath();ctx.moveTo(-104,-34);ctx.lineTo(-70,10);ctx.moveTo(-70,-34);ctx.lineTo(-104,10);ctx.stroke();
 // Santo antonio (roll bar)
 ctx.strokeStyle='#334155';ctx.lineWidth=8;
 ctx.beginPath();ctx.moveTo(-58,-36);ctx.quadraticCurveTo(-62,-96,-30,-100);
 ctx.quadraticCurveTo(4,-102,8,-40);ctx.stroke();
 // Carroceria jipe aberta, duas cores com brilho
 var corpo=ctx.createLinearGradient(0,-84,0,36);
 corpo.addColorStop(0,cor);corpo.addColorStop(0.55,cor);corpo.addColorStop(1,'#101c33');
 ctx.fillStyle=corpo;ctx.strokeStyle='rgba(6,25,55,.7)';ctx.lineWidth=4;
 ctx.beginPath();
 ctx.moveTo(-86,20);ctx.lineTo(-82,-26);ctx.quadraticCurveTo(-80,-42,-56,-44);
 ctx.lineTo(-16,-46);ctx.lineTo(4,-78);ctx.quadraticCurveTo(10,-88,28,-86);
 ctx.lineTo(54,-80);ctx.lineTo(78,-42);ctx.quadraticCurveTo(100,-34,98,-10);
 ctx.lineTo(94,20);ctx.quadraticCurveTo(92,32,72,32);ctx.lineTo(-64,32);
 ctx.quadraticCurveTo(-86,32,-86,20);ctx.closePath();ctx.fill();ctx.stroke();
 ctx.fillStyle='#123a7d';ctx.fillRect(-84,-8,178,15);
 ctx.fillStyle='rgba(255,255,255,.34)';ctx.fillRect(-76,-40,150,9);
 ctx.fillStyle='#f5c542';ctx.fillRect(-84,8,178,4);
 // Para-brisa e grade
 ctx.fillStyle='rgba(191,230,255,.92)';ctx.strokeStyle='#334155';ctx.lineWidth=4;
 ctx.beginPath();ctx.moveTo(6,-80);ctx.lineTo(30,-84);ctx.lineTo(46,-52);ctx.lineTo(14,-50);ctx.closePath();ctx.fill();ctx.stroke();
 ctx.fillStyle='rgba(255,255,255,.65)';ctx.beginPath();ctx.moveTo(16,-78);ctx.lineTo(26,-80);ctx.lineTo(18,-52);ctx.lineTo(11,-52);ctx.closePath();ctx.fill();
 ctx.fillStyle='#e2e8f0';ctx.fillRect(84,-38,13,34);
 ctx.strokeStyle='#64748b';ctx.lineWidth=2;
 for(var g=0;g<4;g++){ctx.beginPath();ctx.moveTo(87+g*3,-36);ctx.lineTo(87+g*3,-6);ctx.stroke();}
 // Profeta dirigindo: turbante, barba, tunica
 ctx.fillStyle='#8a5a33';ctx.fillRect(-52,-50,40,38);
 ctx.fillStyle='#f7f0dc';ctx.beginPath();ctx.moveTo(-54,-14);ctx.lineTo(-48,-52);
 ctx.lineTo(-14,-52);ctx.lineTo(-8,-14);ctx.closePath();ctx.fill();
 ctx.fillStyle='#1d4ed8';ctx.beginPath();ctx.moveTo(-48,-52);ctx.lineTo(-30,-52);
 ctx.lineTo(-20,-14);ctx.lineTo(-38,-14);ctx.closePath();ctx.fill();
 ctx.fillStyle='#f2c49b';ctx.beginPath();ctx.arc(-30,-70,19,0,7);ctx.fill();
 ctx.fillStyle='#4a2c14';ctx.beginPath();ctx.arc(-27,-56,14,0.15*Math.PI,0.95*Math.PI);ctx.fill();
 ctx.fillStyle='#fff7e6';ctx.beginPath();ctx.arc(-32,-80,20,Math.PI,0);
 ctx.lineTo(-10,-58);ctx.lineTo(-20,-58);ctx.lineTo(-24,-78);ctx.lineTo(-42,-78);
 ctx.lineTo(-44,-56);ctx.lineTo(-54,-56);ctx.closePath();ctx.fill();
 ctx.strokeStyle='#c99700';ctx.lineWidth=5;ctx.beginPath();ctx.arc(-32,-80,19,Math.PI*1.05,Math.PI*1.95);ctx.stroke();
 ctx.fillStyle='#123a7d';ctx.fillRect(-52,-88,40,8);
 ctx.fillStyle='#2b1a0c';ctx.beginPath();ctx.arc(-19,-70,2.6,0,7);ctx.fill();
 ctx.fillStyle='#e8b184';ctx.beginPath();ctx.ellipse(-12,-64,4,6,0.3,0,7);ctx.fill();
 ctx.beginPath();ctx.arc(-44,-68,5,0,7);ctx.fill();
 ctx.strokeStyle='rgba(74,44,20,.8)';ctx.lineWidth=2;
 for(var fio=0;fio<5;fio++){ctx.beginPath();ctx.moveTo(-38+fio*5,-52);ctx.quadraticCurveTo(-36+fio*5,-44,-34+fio*5,-40);ctx.stroke();}
 ctx.strokeStyle='#f7f0dc';ctx.lineWidth=15;ctx.lineCap='round';
 ctx.beginPath();ctx.moveTo(-34,-44);ctx.quadraticCurveTo(-16,-46,-2,-50);ctx.stroke();
 ctx.strokeStyle='#f2c49b';ctx.lineWidth=11;ctx.lineCap='round';
 ctx.beginPath();ctx.moveTo(-26,-40);ctx.quadraticCurveTo(-4,-44,12,-50);ctx.stroke();
 ctx.strokeStyle='#1f2937';ctx.lineWidth=6;ctx.beginPath();ctx.arc(18,-52,16,0,7);ctx.stroke();
 ctx.beginPath();ctx.moveTo(18,-52);ctx.lineTo(18,-36);ctx.moveTo(18,-52);ctx.lineTo(4,-60);ctx.stroke();
 // Porta com contorno, macaneta, estribo e lama da estrada
 ctx.strokeStyle='rgba(6,25,55,.55)';ctx.lineWidth=3;
 ctx.strokeRect(-58,-42,62,68);
 ctx.fillStyle='#e2e8f0';ctx.fillRect(-14,-30,16,5);
 ctx.fillStyle='#1f2937';ctx.fillRect(-62,28,84,8);
 ctx.fillStyle='rgba(101,67,33,.75)';
 [[-70,22,7],[-38,27,5],[18,25,6],[66,22,8],[82,14,5]].forEach(function(lama){ctx.beginPath();ctx.ellipse(lama[0],lama[1],lama[2],lama[2]*0.55,0,0,7);ctx.fill();});
 // Cruz dourada na porta e farol aceso
 ctx.fillStyle='#f5c542';ctx.font='900 29px sans-serif';ctx.fillText('✝',-6,20);
 var farol=ctx.createRadialGradient(90,-24,2,90,-24,30);
 farol.addColorStop(0,'rgba(255,243,176,.95)');farol.addColorStop(1,'rgba(255,243,176,0)');
 ctx.fillStyle=farol;ctx.fillRect(58,-56,64,64);
 ctx.fillStyle='#fff3b0';ctx.beginPath();ctx.arc(90,-24,12,0,7);ctx.fill();
 ctx.strokeStyle='#b45309';ctx.lineWidth=3;ctx.stroke();
 // Para-lamas e rodas com sulcos
 [-52,54].forEach(function(wx){
  ctx.strokeStyle='#101c33';ctx.lineWidth=11;ctx.beginPath();ctx.arc(wx,34,34,Math.PI*1.02,Math.PI*1.98);ctx.stroke();
  ctx.fillStyle='#141a24';ctx.beginPath();ctx.arc(wx,36,29,0,7);ctx.fill();
  ctx.strokeStyle='#2c3646';ctx.lineWidth=5;
  var giro=(c.x/29)%(Math.PI*2);
  for(var sulco=0;sulco<8;sulco++){
   var ang=giro+sulco*Math.PI/4;
   ctx.beginPath();ctx.moveTo(wx+Math.cos(ang)*21,36+Math.sin(ang)*21);
   ctx.lineTo(wx+Math.cos(ang)*28,36+Math.sin(ang)*28);ctx.stroke();
  }
  ctx.fillStyle='#e8dcc3';ctx.beginPath();ctx.arc(wx,36,16,0,7);ctx.fill();
  ctx.strokeStyle='#8a6d3b';ctx.lineWidth=4;
  ctx.beginPath();ctx.moveTo(wx+Math.cos(giro)*14,36+Math.sin(giro)*14);
  ctx.lineTo(wx-Math.cos(giro)*14,36-Math.sin(giro)*14);ctx.stroke();
  ctx.fillStyle='#123a7d';ctx.beginPath();ctx.arc(wx,36,7,0,7);ctx.fill();
  ctx.fillStyle='#f5c542';
  for(var parafuso=0;parafuso<5;parafuso++){var pa=giro+parafuso*Math.PI*2/5;
   ctx.beginPath();ctx.arc(wx+Math.cos(pa)*11,36+Math.sin(pa)*11,2.2,0,7);ctx.fill();}
 });
 ctx.restore();
}
function loop(tempo){
 if(!E)return;
 E.raf=requestAnimationFrame(loop);
 if(E.modo!=='jogando'||E.emPe){E.ultimoTempo=tempo;desenhar();return;}
 if(!E.ultimoTempo)E.ultimoTempo=tempo;
 var dt=clamp((tempo-E.ultimoTempo)/1000,0,0.033);E.ultimoTempo=tempo;
 passo(dt);desenhar();
}
function atualizarOrientacao(){
 if(!E)return;
 var vv=window.visualViewport;
 var larg=(vv&&vv.width)||window.innerWidth||0,alt=(vv&&vv.height)||window.innerHeight||0;
 E.emPe=!!(larg&&alt&&alt>larg);
 if(E.virar)E.virar.classList.toggle('mostra',E.emPe);
 if(E.emPe)soltarControles();
}
function tentarDeitado(){
 if(!E||!E.tela)return;
 function travar(){
  try{if(screen.orientation&&screen.orientation.lock)screen.orientation.lock('landscape').catch(function(){});}catch(e){}
  setTimeout(function(){atualizarOrientacao();redimensionar();},180);
  setTimeout(function(){atualizarOrientacao();redimensionar();},650);
 }
 try{
  var prom=!document.fullscreenElement&&E.tela.requestFullscreen&&E.tela.requestFullscreen();
  if(prom&&prom.then)prom.then(travar).catch(function(){setTimeout(travar,350);});
  else setTimeout(travar,60);
 }catch(e){setTimeout(travar,350);}
}
function redimensionar(){
 if(!E||!E.canvas)return;
 atualizarOrientacao();
 var r=E.palco.getBoundingClientRect();
 E.largura=Math.max(320,Math.round(r.width));E.altura=Math.max(240,Math.round(r.height));
 E.canvas.width=E.largura;E.canvas.height=E.altura; // DPR 1: leve no A12
 desenhar();
}
function ligarBotao(botao,chave){
 E.botoes[chave]=botao;
 function ligar(ev){ev.preventDefault();try{botao.setPointerCapture(ev.pointerId);}catch(e){}E.controles[chave]=true;botao.classList.add('ativo');}
 function desligar(ev){if(ev)ev.preventDefault();E.controles[chave]=false;botao.classList.remove('ativo');}
 botao.addEventListener('pointerdown',ligar);
 botao.addEventListener('pointerup',desligar);
 botao.addEventListener('pointercancel',desligar);
 botao.addEventListener('lostpointercapture',desligar);
 botao.addEventListener('contextmenu',function(ev){ev.preventDefault();});
}
function iniciarJogoCarro(container,callbacks){
 var cont=typeof container==='string'?document.getElementById(container):container;
 if(!cont)return null;
 if(E)fecharInterno(false);
 injetarCss();
 var antiga=document.getElementById('jogo-carro-tela');if(antiga)antiga.remove();
 E={cb:callbacks||{},fase:0,modo:'jogando',modoAntesPause:'jogando',controles:{esquerda:false,direita:false,acelerar:false,freio:false,nitro:false},botoes:{},moedasPegadas:0,vida:10,nitro:35,tempoDano:0,ultimoTempo:0,raf:0,painel:null};
 var tela=el('div','jcarro-tela');tela.id='jogo-carro-tela';E.tela=tela;
 var palco=el('div','jcarro-palco');E.palco=palco;
 var canvas=el('canvas','jcarro-canvas');E.canvas=canvas;E.ctx=canvas.getContext('2d');palco.appendChild(canvas);
 // HUD igual esboco: mao de Deus, vida fluida, moedas, pause
 var hud=el('div','jcarro-hud');
 var mao=el('div','jcarro-mao');
 var maoImg=el('img','mao-img');maoImg.alt='Mão de Deus apontando o caminho';
 maoImg.src='data:image/webp;base64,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';mao.appendChild(maoImg);
 hud.appendChild(mao);
 var vida=el('div','jcarro-vida');vida.setAttribute('aria-label','Vida');E.hudVida=[];
 for(var seg=0;seg<5;seg++){var espaco=el('span');var fluido=el('i');espaco.appendChild(fluido);vida.appendChild(espaco);E.hudVida.push(fluido);}
 hud.appendChild(vida);
 var moedas=el('div','jcarro-moedas');moedas.appendChild(el('span','moeda','✦'));E.hudMoedas=el('span','','0');moedas.appendChild(E.hudMoedas);hud.appendChild(moedas);
 var pause=el('button','jcarro-pause');pause.id='jcarro-pause';pause.type='button';pause.setAttribute('aria-label','Menu Cristão');
 pause.innerHTML='<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><rect x="5" y="4" width="5" height="16" rx="2.5" fill="currentColor"/><rect x="14" y="4" width="5" height="16" rx="2.5" fill="currentColor"/></svg>';
 pause.onclick=function(){if(E&&(E.modo==='jogando'||E.modo==='fim'))abrirPause(false);};
 hud.appendChild(pause);palco.appendChild(hud);
 E.aviso=el('div','jcarro-aviso');palco.appendChild(E.aviso);
 E.virar=el('div','jcarro-virar');
 var btnVirar=el('button','','Toque para voltar deitado');
 btnVirar.type='button';btnVirar.appendChild(el('small','','Siga o Profeta joga com o celular de lado'));
 btnVirar.onclick=function(){tentarDeitado();};
 E.virar.appendChild(btnVirar);palco.appendChild(E.virar);
 // Controles igual esboco
 var controles=el('div','jcarro-controles');
 var esquerda=el('div','jcarro-lado');
 var btnEsq=el('button','jcarro-btn jcarro-seta');btnEsq.innerHTML='<svg viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="M14 8v12h12"/><path d="M14 20a14 14 0 1 1-3 12"/></svg>';btnEsq.type='button';btnEsq.setAttribute('aria-label','Empinar no salto');
 var btnDir=el('button','jcarro-btn jcarro-seta');btnDir.innerHTML='<svg viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="M34 8v12H22"/><path d="M34 20a14 14 0 1 0 3 12"/></svg>';btnDir.type='button';btnDir.setAttribute('aria-label','Afundar a frente no salto');
 esquerda.appendChild(btnEsq);esquerda.appendChild(btnDir);controles.appendChild(esquerda);
 var direita=el('div','jcarro-lado');
 var nitro=el('button','jcarro-btn jcarro-nitro');nitro.type='button';nitro.setAttribute('aria-label','Nitro');
 E.hudNitro=el('span','liquido');nitro.appendChild(E.hudNitro);
 var galao=el('span','galao');galao.innerHTML='<svg viewBox="0 0 48 56" width="46" height="54"><rect x="17" y="3" width="14" height="7" rx="2" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/><rect x="11" y="10" width="26" height="42" rx="7" fill="rgba(186,230,253,.35)" stroke="#e2e8f0" stroke-width="3"/><path d="M24 24c5 7 8 10.5 8 15a8 8 0 1 1-16 0c0-4.5 3-8 8-15z" fill="#38bdf8"/></svg>';nitro.appendChild(galao);
 var freio=el('button','jcarro-btn jcarro-pedal jcarro-freio');freio.type='button';freio.setAttribute('aria-label','Freio');
 var icFreio=el('span','icone');icFreio.innerHTML='<svg viewBox="0 0 48 48" width="52" height="52"><polygon points="15,4 33,4 44,15 44,33 33,44 15,44 4,33 4,15" fill="#dc2626" stroke="#fff" stroke-width="3"/><rect x="11" y="20" width="26" height="8" rx="2" fill="#fff"/></svg>';freio.appendChild(icFreio);
 var acelerar=el('button','jcarro-btn jcarro-pedal jcarro-acelerar');acelerar.type='button';acelerar.setAttribute('aria-label','Acelerar');
 var icAcel=el('span','icone');icAcel.innerHTML='<svg viewBox="0 0 48 48" width="52" height="52" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M10 26L24 12l14 14"/><path d="M10 40L24 26l14 14"/></svg>';acelerar.appendChild(icAcel);
 direita.appendChild(nitro);direita.appendChild(freio);direita.appendChild(acelerar);
 controles.appendChild(direita);palco.appendChild(controles);
 tela.appendChild(palco);
 document.body.appendChild(tela);
 ligarBotao(btnEsq,'esquerda');ligarBotao(btnDir,'direita');
 ligarBotao(nitro,'nitro');ligarBotao(freio,'freio');ligarBotao(acelerar,'acelerar');
 E.teclas=function(ev){
  if(!E)return;
  var mapa={ArrowLeft:'esquerda',ArrowRight:'direita',ArrowUp:'acelerar',ArrowDown:'freio',' ':'nitro'};
  if(ev.key==='Escape'&&E.modo==='jogando'){abrirPause(false);return;}
  var chave=mapa[ev.key];if(!chave||E.modo!=='jogando')return;
  ev.preventDefault();E.controles[chave]=ev.type==='keydown';
  if(E.botoes[chave])E.botoes[chave].classList.toggle('ativo',ev.type==='keydown');
 };
 document.addEventListener('keydown',E.teclas);
 document.addEventListener('keyup',E.teclas);
 E.visibilidade=function(){if(!E)return;if(document.hidden){gravarSnapshot();soltarControles();pararNarracao();}else{atualizarOrientacao();setTimeout(redimensionar,120);}E.ultimoTempo=0;};
 document.addEventListener('visibilitychange',E.visibilidade);
 E.redimensionar=function(){redimensionar();};
 window.addEventListener('resize',E.redimensionar);
 E.mudouOrientacao=function(){setTimeout(redimensionar,120);setTimeout(redimensionar,500);};
 window.addEventListener('orientationchange',E.mudouOrientacao);
 document.addEventListener('fullscreenchange',E.mudouOrientacao);
 if(window.visualViewport)window.visualViewport.addEventListener('resize',E.redimensionar);
 E.soltarJanela=function(){soltarControles();};
 window.addEventListener('blur',E.soltarJanela);
 // Paisagem igual Egito/Viuva: fullscreen na tela do jogo e so
 // depois trava deitado. Na volta do snapshot (sem toque) o
 // Chrome pode recusar; ai fica o botao "Toque para voltar
 // deitado" por cima, em vez de jogar em pe cortado.
 tentarDeitado();
 var faseInicial=clamp((callbacks&&callbacks.faseInicial)||0,0,9);
 var restaurar=callbacks&&callbacks.restaurarEstado;
 var retomar=null;
 if(restaurar&&restaurar.jogo===JOGO_ID&&restaurar.estado){faseInicial=clamp(restaurar.estado.fase||0,0,9);retomar=restaurar.estado;}
 redimensionar();
 iniciarFase(faseInicial,retomar);
 setTimeout(redimensionar,350);setTimeout(redimensionar,900);
 E.raf=requestAnimationFrame(loop);
 return{fechar:function(){fecharInterno(true);},estado:function(){return E;}};
}
window.iniciarJogoCarro=iniciarJogoCarro;
window.fecharJogoCarro=function(){fecharInterno(false);};
window.JOGO_CARRO_DADOS={id:JOGO_ID,titulo:TITULO,descricao:DESCRICAO,slogan:SLOGAN,fases:FASES,iniciar:iniciarJogoCarro,fechar:function(){fecharInterno(false);},estado:function(){return E;}};
})();
