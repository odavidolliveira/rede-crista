// ===== Siga o Profeta (carro 2D) =====
// Padrao da Rede Crista: ver PADRAO-REDE-CRISTA.md.
// Desenho do David (28/12/2026), esboco aprovado: personagem com
// seu carro, moedas espalhadas (20 por fase), acelerador/freio a
// direita, setas a esquerda so inclinam no salto (empina/afunda,
// ate 90 graus; no chao nao empina), galao circular transparente
// de nitro enchendo azul acima do acelerador, fundo tematico
// estilo Mario com estrada de chao/barro, subida, rampa e
// lacunas, mao de Deus no canto esquerdo indicando a fase,
// vida em fluido vermelho sem numeros (10 niveis: queda tira 2,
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
function el(tag,classe,texto){var n=document.createElement(tag);if(classe)n.className=classe;if(texto!=null)n.textContent=texto;return n;}
function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
function narradorLigado(){try{return localStorage.getItem('rc_narrador_jogos')!=='0';}catch(e){return true;}}
function melhorVozPtBr(){var vozes=[];try{vozes=window.speechSynthesis.getVoices()||[];}catch(e){}var voz=null,pontos=-99;for(var i=0;i<vozes.length;i++){var v=vozes[i],lang=v.lang||'',nome=v.name||'';if(!/^pt/i.test(lang))continue;var p=/^pt[-_]BR$/i.test(lang)?4:-3;if(/natural|neural|premium|enhanced/i.test(nome))p+=4;if(/francisca|luciana|maria|fernanda/i.test(nome))p+=5;else if(/google|microsoft/i.test(nome))p+=3;if(v.localService)p+=1;if(/compact|espeak|robot/i.test(nome))p-=6;if(p>pontos){pontos=p;voz=v;}}return voz;}
function narrar(texto){try{if(!texto||!narradorLigado()||!('speechSynthesis' in window))return;if(typeof alaridoLigado==='function'&&!alaridoLigado())return;var limpo=String(texto).replace(/["“”«»]/g,'').replace(/\s*[—–]\s*/g,', ').replace(/;/g,'.').replace(/\s+/g,' ').trim();if(!limpo)return;var meu=++vozToken;vozAtiva=true;window.speechSynthesis.getVoices();window.speechSynthesis.cancel();setTimeout(function(){if(meu!==vozToken||!E)return;try{if(window.speechSynthesis.paused)window.speechSynthesis.resume();var u=new SpeechSynthesisUtterance(limpo);u.lang='pt-BR';u.volume=1;u.rate=0.9;u.pitch=0.94;var voz=melhorVozPtBr();if(voz)u.voice=voz;u.onend=u.onerror=function(){if(meu===vozToken)vozAtiva=false;};window.speechSynthesis.speak(u);}catch(e){vozAtiva=false;}},60);}catch(e){}}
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
'.jcarro-mao{background:rgba(6,25,55,.92);border:2px solid #f5c542;border-radius:16px;color:#fff;padding:6px 10px 7px;max-width:31vw;box-shadow:0 4px 14px rgba(0,0,0,.35)}'+
'.jcarro-mao .dedo{display:block;font-size:24px;line-height:1}'+
'.jcarro-mao b{display:block;font-size:15px;line-height:1.1}'+
'.jcarro-mao small{display:inline-block;background:#f5c542;color:#3a2703;font-weight:800;border-radius:999px;padding:1px 8px;margin-top:3px;font-size:12px}'+
'.jcarro-vida{flex:1;height:26px;margin-top:4px;background:rgba(6,25,55,.9);border:2px solid #f5c542;border-radius:999px;overflow:hidden;box-shadow:inset 0 2px 6px rgba(0,0,0,.6)}'+
'.jcarro-vida i{display:block;height:100%;width:100%;border-radius:999px;background:linear-gradient(180deg,#ff8a8a,#e11d48 55%,#9f1239);transition:width .25s}'+
'.jcarro-moedas{background:rgba(6,25,55,.92);border:2px solid #f5c542;border-radius:999px;color:#fff;font-weight:900;padding:5px 12px 5px 7px;display:flex;align-items:center;gap:6px;font-size:17px}'+
'.jcarro-moedas .moeda{width:24px;height:24px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff7cc,#fbbf24 55%,#b45309);border:2px solid #92400e;display:grid;place-items:center;color:#92400e;font-size:13px}'+
'.jcarro-pause{pointer-events:auto;width:46px;height:46px;border-radius:50%;border:2px solid #f5c542;background:rgba(6,25,55,.94);color:#fff;font-size:24px;font-weight:900;line-height:1;cursor:pointer;flex:none}'+
'.jcarro-controles{position:absolute;left:0;right:0;bottom:0;display:flex;justify-content:space-between;align-items:flex-end;padding:0 14px calc(14px + env(safe-area-inset-bottom));z-index:5;pointer-events:none}'+
'.jcarro-lado{display:flex;gap:12px;align-items:flex-end;pointer-events:none}'+
'.jcarro-btn{pointer-events:auto;border:2px solid rgba(255,255,255,.85);color:#fff;font-weight:900;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;box-shadow:0 6px 16px rgba(0,0,0,.35);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px}'+
'.jcarro-btn.ativo{filter:brightness(1.35);transform:scale(.94)}'+
'.jcarro-seta{width:76px;height:76px;border-radius:50%;background:rgba(6,25,55,.78);font-size:38px}'+
'.jcarro-pedal{width:78px;height:104px;border-radius:18px;font-size:13px;letter-spacing:.4px}'+
'.jcarro-pedal .icone{font-size:34px;line-height:1}'+
'.jcarro-freio{background:linear-gradient(180deg,rgba(30,58,95,.92),rgba(10,31,61,.94))}'+
'.jcarro-acelerar{background:linear-gradient(180deg,rgba(34,197,94,.95),rgba(21,128,61,.95))}'+
'.jcarro-nitro{width:92px;height:92px;border-radius:50%;background:rgba(6,25,55,.45);position:relative;overflow:hidden;font-size:12px;margin-right:2px}'+
'.jcarro-nitro .liquido{position:absolute;left:0;right:0;bottom:0;height:0%;background:linear-gradient(180deg,rgba(125,211,252,.95),rgba(2,132,199,.95));transition:height .15s}'+
'.jcarro-nitro .galao{position:relative;z-index:1;font-size:34px;line-height:1}'+
'.jcarro-nitro .rotulo{position:relative;z-index:1;background:rgba(6,25,55,.9);border-radius:6px;padding:1px 7px}'+
'.jcarro-aviso{position:absolute;left:50%;top:74px;transform:translateX(-50%);background:rgba(6,25,55,.94);color:#fff;border:2px solid #f5c542;border-radius:999px;padding:7px 16px;font-weight:800;opacity:0;pointer-events:none;transition:opacity .2s;z-index:6;max-width:92vw;text-align:center}'+
'.jcarro-aviso.mostra{opacity:1}'+
'.jcarro-painel{position:absolute;inset:0;z-index:20;background:rgba(3,12,28,.55);display:flex;align-items:center;justify-content:center;padding:16px}'+
'.jcarro-caixa{background:#0a1f3d;border:2px solid #f5c542;border-radius:22px;color:#fff;width:min(94vw,400px);max-height:92%;overflow:auto;padding:18px;box-shadow:0 18px 50px rgba(0,0,0,.5)}'+
'.jcarro-caixa h3{margin:0 0 2px;font-size:24px;text-align:center}'+
'.jcarro-tag{text-align:center;color:#f5c542;font-weight:800;margin:0 0 10px}'+
'.jcarro-info,.jcarro-texto{text-align:center;color:#dbeafe;line-height:1.45}'+
'.jcarro-item{display:flex;align-items:center;gap:10px;width:100%;margin:8px 0;padding:13px 14px;border-radius:14px;border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.08);color:#fff;font-size:16px;font-weight:800;cursor:pointer;text-align:left}'+
'.jcarro-item.destaque{background:linear-gradient(180deg,#fbbf24,#d97706);color:#3a2703;border-color:#fde68a}'+
'.jcarro-item.sair{color:#fca5a5}'+
'.jcarro-caixa textarea{width:100%;box-sizing:border-box;border-radius:12px;border:1px solid rgba(255,255,255,.35);background:rgba(255,255,255,.1);color:#fff;padding:10px;font:inherit}'+
'@media (max-height:480px){.jcarro-seta{width:62px;height:62px;font-size:30px}.jcarro-pedal{width:66px;height:86px}.jcarro-nitro{width:76px;height:76px}.jcarro-mao b{font-size:13px}}';
document.head.appendChild(s);}
// ===== Terreno da fase (deterministico, leve) =====
function gerarFase(fase){
 var rng=fase*7919+104729;
 function sorteio(){rng=(rng*1103515245+12345)%2147483648;return rng/2147483648;}
 var comprimento=5200+fase*450,passo=170,pontos=[],y=0;
 for(var x=0;x<=comprimento+passo;x+=passo){
  if(x>500&&x<comprimento-500)y=clamp(y+(sorteio()-0.48)*95,-190,150);
  pontos.push({x:x,y:y});
 }
 // Rampas: trechos curtos e inclinados pra saltar.
 var rampas=[];var nRampas=3+Math.floor(fase/3);
 for(var r=0;r<nRampas;r++){
  var rx=1100+r*((comprimento-2000)/nRampas)+sorteio()*260;
  rampas.push({x:rx,largura:230,altura:120+sorteio()*50});
 }
 // Lacunas pra saltar (nunca no comeco nem no fim).
 var lacunas=[];var nLac=2+Math.floor(fase/2);
 for(var l=0;l<nLac;l++){
  var lx=1500+l*((comprimento-2600)/Math.max(1,nLac))+sorteio()*300;
  lacunas.push({x:lx,largura:170+fase*14+sorteio()*60});
 }
 function chaoEm(x){
  for(var i=0;i<lacunas.length;i++)if(x>lacunas[i].x&&x<lacunas[i].x+lacunas[i].largura)return null;
  var base=0;
  for(var j=0;j<pontos.length-1;j++){
   var a=pontos[j],b=pontos[j+1];
   if(x>=a.x&&x<=b.x){base=a.y+(b.y-a.y)*((x-a.x)/(b.x-a.x));break;}
   base=b.y;
  }
  for(var k=0;k<rampas.length;k++){
   var rp=rampas[k];
   if(x>=rp.x&&x<=rp.x+rp.largura){
    var t=(x-rp.x)/rp.largura;
    base-=Math.sin(t*Math.PI*0.5)*rp.altura;
   }
  }
  return base;
 }
 // 20 moedas espalhadas: arcos sobre lacunas/rampas e fileiras na estrada.
 var moedas=[];
 for(var m=0;m<20;m++){
  var mx=650+(comprimento-1150)*(m/19)+(sorteio()-0.5)*90;
  var chao=chaoEm(mx);
  var my=(chao==null?-40:chao)-95-((m%4===1||m%4===2)?85:0)-sorteio()*35;
  moedas.push({x:mx,y:my,pegada:false});
 }
 return{comprimento:comprimento,pontos:pontos,rampas:rampas,lacunas:lacunas,moedas:moedas,chaoEm:chaoEm};
}
// ===== Painel / Menu Cristao =====
function fecharPainel(){if(E&&E.painel){E.painel.remove();E.painel=null;}}
function caixaPainel(){fecharPainel();var p=el('div','jcarro-painel');var c=el('div','jcarro-caixa');p.appendChild(c);E.tela.appendChild(p);E.painel=p;return c;}
var ICONES={continuar:'M8 5v14l11-7z',regras:'M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z',narrador:'M4 10v4h4l6 5V5l-6 5z',louvor:'M9 18V6l10-2v11',salvar:'M5 4h11l3 3v13H5z',avise:'M4 6h16v12H4z',sair:'M14 4h5v16h-5M4 12h10M10 7l5 5-5 5',voltar:'M9 6L4 11l5 5M4 11h10a6 6 0 0 1 6 6',proxima:'M5 12h13M13 6l6 6-6 6',repetir:'M20 12a8 8 0 1 1-2.3-5.6M20 4v5h-5'};
function itemMenu(caixa,icone,texto,classe,fn){var b=el('button','jcarro-item '+(classe||''));b.type='button';b.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(ICONES[icone]||ICONES.continuar)+'"/></svg>';b.appendChild(el('span','',texto));b.onclick=fn;caixa.appendChild(b);return b;}
function abrirRegras(){var caixa=caixaPainel();caixa.appendChild(el('h3','','Regras'));caixa.appendChild(el('p','jcarro-tag',TITULO));
 ['Acelerador e freio à direita: acelerar vai pra frente, freio vai pra trás.',
  'Setas à esquerda só inclinam o carro no salto: esquerda empina, direita afunda a frente, até 90°. No chão não empina.',
  'Galão circular transparente acima do acelerador: enche de azul; toque pra usar o nitro.',
  'Colete as 20 moedas espalhadas de cada fase e chegue à bandeira.',
  'A vida é o fluido vermelho, sem números: cair de altura tira 2, bater tira 1. Se acabar, o carro quebra.',
  'São 10 fases seguindo os profetas, com narração bíblica no início e no fim.']
 .forEach(function(t){caixa.appendChild(el('p','jcarro-texto',t));});
 itemMenu(caixa,'voltar','Voltar','destaque',function(){abrirPause(true);});}
function abrirPause(preservar){
 if(!E)return;
 if(!preservar){E.modoAntesPause=E.modo;pararNarracao();soltarControles();}
 E.modo='pause';gravarSnapshot();
 var caixa=caixaPainel();caixa.appendChild(el('h3','','Menu'));caixa.appendChild(el('p','jcarro-tag',TITULO));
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
function abrirAviso(voltarFn){var caixa=caixaPainel();caixa.appendChild(el('h3','','Avise o criador'));caixa.appendChild(el('p','jcarro-tag',TITULO));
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
 narrar('Siga o profeta. Fase '+(E.fase+1)+'. '+FASES[E.fase].profeta+', em '+FASES[E.fase].lugar+'. '+FASES[E.fase].inicio);
}
function atualizarHud(){
 if(!E)return;
 E.hudFase.textContent='Fase '+(E.fase+1);
 E.hudProfeta.textContent='Siga o profeta: '+FASES[E.fase].profeta;
 E.hudMoedas.textContent=E.moedasPegadas+'/20';
 E.hudVida.style.width=(clamp(E.vida,0,10)*10)+'%';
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
  if(ctl.acelerar)c.vx+=620*dt;
  if(ctl.freio)c.vx-=520*dt;
  if(ctl.nitro&&E.nitro>0){c.vx+=950*dt;E.nitro=Math.max(0,E.nitro-38*dt);}
  c.vx-=c.vx*0.55*dt;
  c.vx-=Math.sin(inclinacao)*520*dt;
  c.vx=clamp(c.vx,-330,760);
  c.x+=c.vx*dt;
  var chao=terreno.chaoEm(c.x);
  if(chao==null){
   c.noChao=false;c.vy=Math.min(0,c.vx*Math.tan(inclinacao)*0.9);c.quedaMax=c.y;c.giroAr=0;
  }else{
   var alvoY=chao-34;
   if(alvoY-c.y>46){c.noChao=false;c.vy=0;c.quedaMax=c.y;c.giroAr=0;}
   else{
    if(c.y-alvoY>26&&c.vx>240){c.noChao=false;c.vy=-Math.abs(c.vx)*0.42;c.quedaMax=c.y;c.giroAr=0;}
    else{c.y=alvoY;c.vy=0;c.angulo+=(inclinacao-c.angulo)*Math.min(1,dt*10);c.velAngular=0;}
   }
  }
  // Parede de subida ingreme: bater tira 1.
  if(c.noChao&&Math.abs(inclinacao)>1.05&&Math.abs(c.vx)>330){dano(1,'Bateu na subida!');c.vx*=0.25;}
 }else{
  c.vy+=1450*dt;
  if(ctl.acelerar)c.vx+=120*dt;
  if(ctl.freio)c.vx-=120*dt;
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
   if(diferenca>1.15){dano(1,'Pousou de teto!');c.vx*=0.3;}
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
  if(!m.pegada&&Math.abs(m.x-c.x)<58&&Math.abs(m.y-c.y)<64){
   m.pegada=true;E.moedasPegadas++;E.nitro=clamp(E.nitro+4,0,100);atualizarHud();gravarSnapshot();
  }
 });
 if(c.x>=terreno.comprimento-40)fimDeFase(true,'');
 atualizarHud();
}
// ===== Desenho (canvas leve, estilo do esboco) =====
function desenhar(){
 if(!E||!E.terreno||!E.carro)return;
 var ctx=E.ctx,W=E.largura,H=E.altura,c=E.carro;
 var escala=clamp(Math.min(W/980,H/560),0.52,1.15);
 var camX=clamp(c.x-W/escala*0.38,0,Math.max(0,E.terreno.comprimento-W/escala+300));
 var camY=clamp(c.y-H/escala*0.58,-430,260);
 E.cameraX=camX;
 // Ceu
 var ceu=ctx.createLinearGradient(0,0,0,H);ceu.addColorStop(0,'#1e9bf0');ceu.addColorStop(0.55,'#7ec8f7');ceu.addColorStop(1,'#dff3ff');
 ctx.fillStyle=ceu;ctx.fillRect(0,0,W,H);
 // Sol e nuvens (parallax leve)
 ctx.fillStyle='rgba(255,236,170,.95)';ctx.beginPath();ctx.arc(W*0.84,H*0.14,34,0,7);ctx.fill();
 ctx.fillStyle='rgba(255,255,255,.92)';
 for(var n=0;n<7;n++){
  var nx=((n*430-camX*0.18)%(W+360)+(W+360))%(W+360)-180,ny=34+(n%3)*44;
  ctx.beginPath();ctx.ellipse(nx,ny,72,24,0,0,7);ctx.ellipse(nx+44,ny+6,52,19,0,0,7);ctx.ellipse(nx-48,ny+8,46,17,0,0,7);ctx.fill();
 }
 // Montanhas e vila ao fundo
 ctx.fillStyle='#5b8f6e';
 ctx.beginPath();ctx.moveTo(0,H*0.72);
 for(var mx=0;mx<=W;mx+=80)ctx.lineTo(mx,H*0.72-Math.abs(Math.sin((mx+camX*0.25)*0.006))*H*0.3);
 ctx.lineTo(W,H);ctx.lineTo(0,H);ctx.closePath();ctx.fill();
 ctx.fillStyle='rgba(214,178,124,.95)';
 for(var v=0;v<9;v++){
  var vx=((v*310-camX*0.32)%(W+300)+(W+300))%(W+300)-150,vy=H*0.58+(v%3)*16;
  ctx.fillRect(vx,vy,44,34);ctx.beginPath();ctx.moveTo(vx-4,vy);ctx.lineTo(vx+22,vy-18);ctx.lineTo(vx+48,vy);ctx.closePath();ctx.fillStyle='rgba(160,96,52,.95)';ctx.fill();ctx.fillStyle='rgba(214,178,124,.95)';
 }
 ctx.save();ctx.scale(escala,escala);ctx.translate(-camX,-camY+H/escala*0.16);
 // Chao de terra/barro com grama, rampas e lacunas
 var x0=Math.max(0,camX-80),x1=Math.min(E.terreno.comprimento+240,camX+W/escala+80);
 ctx.beginPath();var comecou=false,ultimoX=x0;
 for(var x=x0;x<=x1;x+=18){
  var chao=E.terreno.chaoEm(x);
  if(chao==null){
   if(comecou){ctx.lineTo(ultimoX,760);ctx.lineTo(x-18,760);ctx.closePath();ctx.fillStyle='#8a5a33';ctx.fill();comecou=false;}
   continue;
  }
  if(!comecou){ctx.beginPath();ctx.moveTo(x,chao);comecou=true;}
  else ctx.lineTo(x,chao);
  ultimoX=x;
 }
 if(comecou){ctx.lineTo(ultimoX,760);ctx.lineTo(x0,760);ctx.closePath();ctx.fillStyle='#8a5a33';ctx.fill();}
 // Faixa de grama/estrada de chao por cima
 ctx.lineWidth=15;ctx.strokeStyle='#c98d4e';ctx.lineCap='round';ctx.beginPath();var traco=false;
 for(var x2=x0;x2<=x1;x2+=18){var ch2=E.terreno.chaoEm(x2);if(ch2==null){traco=false;continue;}if(!traco){ctx.moveTo(x2,ch2-3);traco=true;}else ctx.lineTo(x2,ch2-3);}
 ctx.stroke();
 ctx.lineWidth=7;ctx.strokeStyle='#4caf50';ctx.beginPath();traco=false;
 for(var x3=x0;x3<=x1;x3+=18){var ch3=E.terreno.chaoEm(x3);if(ch3==null){traco=false;continue;}if(!traco){ctx.moveTo(x3,ch3-10);traco=true;}else ctx.lineTo(x3,ch3-10);}
 ctx.stroke();
 // Arvores e pedras espalhadas
 for(var a=0;a<26;a++){
  var ax=a*360+((a*137)%180);if(ax<x0-80||ax>x1+80)continue;
  var achao=E.terreno.chaoEm(ax);if(achao==null)continue;
  ctx.fillStyle='#6b4423';ctx.fillRect(ax-5,achao-58,10,52);
  ctx.fillStyle='#2e7d32';ctx.beginPath();ctx.arc(ax,achao-82,38,0,7);ctx.arc(ax-30,achao-62,26,0,7);ctx.arc(ax+30,achao-62,26,0,7);ctx.fill();
 }
 // Bandeira da chegada
 var fx=E.terreno.comprimento-40,fchao=E.terreno.chaoEm(fx)||0;
 ctx.fillStyle='#5b3a1e';ctx.fillRect(fx,fchao-190,8,190);
 ctx.fillStyle='#f5c542';ctx.beginPath();ctx.moveTo(fx+8,fchao-190);ctx.lineTo(fx+104,fchao-158);ctx.lineTo(fx+8,fchao-124);ctx.closePath();ctx.fill();
 ctx.fillStyle='#0a1f3d';ctx.font='900 25px sans-serif';ctx.fillText('✝',fx+24,fchao-146);
 // Moedas espalhadas
 E.terreno.moedas.forEach(function(m){
  if(m.pegada||m.x<x0-60||m.x>x1+60)return;
  var brilho=0.72+Math.abs(Math.sin(Date.now()/260+m.x))*0.28;
  ctx.save();ctx.translate(m.x,m.y+Math.sin(Date.now()/380+m.x)*4);ctx.scale(brilho,1);
  ctx.fillStyle='#fbbf24';ctx.strokeStyle='#b45309';ctx.lineWidth=4;
  ctx.beginPath();ctx.arc(0,0,24,0,7);ctx.fill();ctx.stroke();
  ctx.fillStyle='#b45309';ctx.font='900 25px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('✦',0,1);
  ctx.restore();
 });
 desenharCarro(ctx);
 ctx.restore();
}
function desenharCarro(ctx){
 var c=E.carro,cor=CORES_CARRO[E.fase];
 ctx.save();ctx.translate(c.x,c.y);ctx.rotate(c.angulo);
 // Bandeirinha
 ctx.strokeStyle='#5b3a1e';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(-72,-34);ctx.lineTo(-78,-104);ctx.stroke();
 ctx.fillStyle='#123a7d';ctx.beginPath();ctx.moveTo(-78,-104);ctx.lineTo(-122,-88);ctx.lineTo(-78,-70);ctx.closePath();ctx.fill();
 ctx.fillStyle='#f5c542';ctx.font='900 22px sans-serif';ctx.fillText('✝',-104,-78);
 // Carroceria
 ctx.fillStyle=cor;ctx.strokeStyle='rgba(6,25,55,.65)';ctx.lineWidth=4;
 ctx.beginPath();
 ctx.moveTo(-82,18);ctx.lineTo(-78,-22);ctx.quadraticCurveTo(-76,-38,-52,-40);
 ctx.lineTo(-18,-42);ctx.lineTo(2,-72);ctx.quadraticCurveTo(8,-82,24,-80);
 ctx.lineTo(52,-74);ctx.lineTo(76,-38);ctx.quadraticCurveTo(96,-30,94,-8);
 ctx.lineTo(90,18);ctx.quadraticCurveTo(88,30,70,30);ctx.lineTo(-62,30);
 ctx.quadraticCurveTo(-82,30,-82,18);ctx.closePath();ctx.fill();ctx.stroke();
 ctx.fillStyle='rgba(255,255,255,.28)';ctx.fillRect(-70,-34,140,10);
 ctx.fillStyle='#0a1f3d';ctx.fillRect(-8,-76,48,34);
 ctx.fillStyle='#bfe6ff';ctx.fillRect(-2,-72,36,26);
 // Personagem (profeta dirigindo)
 ctx.fillStyle='#f2c49b';ctx.beginPath();ctx.arc(-30,-66,19,0,7);ctx.fill();
 ctx.fillStyle='#fff7e6';ctx.beginPath();ctx.arc(-32,-76,20,Math.PI,0);ctx.lineTo(-12,-52);ctx.lineTo(-50,-52);ctx.closePath();ctx.fill();
 ctx.fillStyle='#1d4ed8';ctx.fillRect(-50,-82,38,8);
 ctx.fillStyle='#4a2c14';ctx.beginPath();ctx.arc(-24,-52,13,0,Math.PI);ctx.fill();
 ctx.fillStyle='#123a7d';ctx.fillRect(-52,-48,42,34);
 ctx.strokeStyle='#f2c49b';ctx.lineWidth=10;ctx.lineCap='round';
 ctx.beginPath();ctx.moveTo(-24,-38);ctx.lineTo(10,-46);ctx.stroke();
 ctx.strokeStyle='#222';ctx.lineWidth=6;ctx.beginPath();ctx.arc(16,-48,15,0,7);ctx.stroke();
 // Cruz dourada na porta e farol
 ctx.fillStyle='#f5c542';ctx.font='900 28px sans-serif';ctx.fillText('✝',-4,18);
 ctx.fillStyle='#fff3b0';ctx.beginPath();ctx.arc(88,-22,11,0,7);ctx.fill();ctx.strokeStyle='#b45309';ctx.lineWidth=3;ctx.stroke();
 // Rodas
 [-50,52].forEach(function(wx){
  ctx.fillStyle='#17202b';ctx.beginPath();ctx.arc(wx,34,27,0,7);ctx.fill();
  ctx.fillStyle='#e8dcc3';ctx.beginPath();ctx.arc(wx,34,15,0,7);ctx.fill();
  ctx.fillStyle='#123a7d';ctx.beginPath();ctx.arc(wx,34,7,0,7);ctx.fill();
  ctx.strokeStyle='#8a6d3b';ctx.lineWidth=4;
  var giro=(c.x/27)%(Math.PI*2);
  ctx.beginPath();ctx.moveTo(wx+Math.cos(giro)*13,34+Math.sin(giro)*13);ctx.lineTo(wx-Math.cos(giro)*13,34-Math.sin(giro)*13);ctx.stroke();
 });
 ctx.restore();
}
function loop(tempo){
 if(!E)return;
 E.raf=requestAnimationFrame(loop);
 if(E.modo!=='jogando'){E.ultimoTempo=tempo;desenhar();return;}
 if(!E.ultimoTempo)E.ultimoTempo=tempo;
 var dt=clamp((tempo-E.ultimoTempo)/1000,0,0.033);E.ultimoTempo=tempo;
 passo(dt);desenhar();
}
function redimensionar(){
 if(!E||!E.canvas)return;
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
 mao.appendChild(el('span','dedo','☝️'));
 E.hudProfeta=el('b','','Siga o profeta');mao.appendChild(E.hudProfeta);
 E.hudFase=el('small','','Fase 1');mao.appendChild(E.hudFase);
 hud.appendChild(mao);
 var vida=el('div','jcarro-vida');E.hudVida=el('i');vida.appendChild(E.hudVida);hud.appendChild(vida);
 var moedas=el('div','jcarro-moedas');moedas.appendChild(el('span','moeda','✦'));E.hudMoedas=el('span','','0/20');moedas.appendChild(E.hudMoedas);hud.appendChild(moedas);
 var pause=el('button','jcarro-pause','⋮');pause.id='jcarro-pause';pause.type='button';pause.setAttribute('aria-label','Menu Cristão');
 pause.onclick=function(){if(E&&(E.modo==='jogando'||E.modo==='fim'))abrirPause(false);};
 hud.appendChild(pause);palco.appendChild(hud);
 E.aviso=el('div','jcarro-aviso');palco.appendChild(E.aviso);
 // Controles igual esboco
 var controles=el('div','jcarro-controles');
 var esquerda=el('div','jcarro-lado');
 var btnEsq=el('button','jcarro-btn jcarro-seta','↩');btnEsq.type='button';btnEsq.setAttribute('aria-label','Empinar no salto');
 var btnDir=el('button','jcarro-btn jcarro-seta','↪');btnDir.type='button';btnDir.setAttribute('aria-label','Afundar a frente no salto');
 esquerda.appendChild(btnEsq);esquerda.appendChild(btnDir);controles.appendChild(esquerda);
 var direita=el('div','jcarro-lado');
 var nitro=el('button','jcarro-btn jcarro-nitro');nitro.type='button';nitro.setAttribute('aria-label','Nitro');
 E.hudNitro=el('span','liquido');nitro.appendChild(E.hudNitro);
 nitro.appendChild(el('span','galao','🫙'));nitro.appendChild(el('span','rotulo','NITRO'));
 var freio=el('button','jcarro-btn jcarro-pedal jcarro-freio');freio.type='button';freio.setAttribute('aria-label','Freio');
 freio.appendChild(el('span','icone','⛔'));freio.appendChild(el('span','','FREIO'));
 var acelerar=el('button','jcarro-btn jcarro-pedal jcarro-acelerar');acelerar.type='button';acelerar.setAttribute('aria-label','Acelerar');
 acelerar.appendChild(el('span','icone','⏫'));acelerar.appendChild(el('span','','ACELERAR'));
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
 E.visibilidade=function(){if(!E)return;if(document.hidden){gravarSnapshot();soltarControles();pararNarracao();}E.ultimoTempo=0;};
 document.addEventListener('visibilitychange',E.visibilidade);
 E.redimensionar=function(){redimensionar();};
 window.addEventListener('resize',E.redimensionar);
 E.soltarJanela=function(){soltarControles();};
 window.addEventListener('blur',E.soltarJanela);
 // Paisagem igual Egito/Viuva (joystick deitado): tenta sem travar se recusar.
 try{if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(function(){});}catch(e){}
 try{if(screen.orientation&&screen.orientation.lock)screen.orientation.lock('landscape').catch(function(){});}catch(e){}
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
