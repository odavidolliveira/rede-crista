// ===== OvelhaDoku (quebra-cabeça estilo Sudoku) =====
// Padrao da Rede Crista (interface, sala, mesa, pause, layout):
// ver PADRAO-REDE-CRISTA.md na raiz do repo antes de mexer.
// Desenho do David: grade de cores igual ao jogo dos gatos —
// 1 ovelha por cor, 1 por linha e coluna, ovelhas não podem se
// tocar (nem na diagonal). Slogan: "Encontre as ovelhas perdidas".
// Toque 1x no quadrado marca X e toque 1x (sem pressa) no X
// desmarca, sem perder vida. Só o toque 2x seguido no mesmo
// quadrado tenta pôr a ovelha (só a carinha 🐑, sem corpinho) —
// e só perde vida se tentar assim e errar (decisão do David,
// 2026-12-26). Achou: só a ovelha aparece,
// com "Beeeee" — quem marca os X é o jogador (decisão do David,
// 2026-12-26: nada de X automático completando a resposta).
// 3 vidas em
// cabecinhas de ovelha, que vão saindo quando erra. Níveis de 1
// até 9999, grade crescendo de 5x5 até 10x10, sempre com solução
// única. Musiquinha durante o jogo, mudando a cada 10 fases.
// Pausa no Menu Cristao: painel curto azul-marinho, itens
// alinhados, so Continuar dourado. Sem regras no painel da
// pausa (David, 27/12/2026): regras so no item Regras.
//
// API (quem chama é o index.html, igual aos outros jogos):
//   window.iniciarJogoOvelhaDoku(container, callbacks)
//     callbacks: faseInicial (nível-1), obterProgresso(id),
//       salvarProgresso(id,p), mostrarVersiculo(ref, elemento),
//       avisarCriador(info), aoSair(), obterSupabase(),
//       obterUsuario(), restaurarEstado (snapshot).
//   Snapshot 'rc_jogo_em_andamento' = {jogo:'ovelhadoku', fase,
//   estado, salvoEm}; sair pelo botão limpa, completar o nível
//   guarda o próximo. Progresso id 'ovelhadoku': {faseMaxima,
//   concluiu, tentativas, pontos, semErro, poderes, poderesRev}.
// Pontuação simples (David): passar de nível = 1 ponto, toda vez
// nível (repetir não pontua). Nada de +100 por ovelha nem bônus de
// tempo/vidas: tempo e vidas são só informação. Inventário de
// poderes tem revisão (poderesRev): poder usado continua usado ao
// atualizar/reabrir/trocar de aparelho; +3 de cada a cada 10 níveis.
(function(){
'use strict';

var JOGO_ID='ovelhadoku';
var TITULO='OvelhaDoku';
var SLOGAN='Encontre as ovelhas perdidas';
var DESCRICAO='Um quebra-cabeça de ovelhas: 1 por cor, 1 por linha e coluna, sem se tocar. Encontre as ovelhas perdidas!';
var NIVEL_MAXIMO=9999;
var CORES=['#8b7fd4','#f2d06b','#7fc97f','#4fae9b','#5b7fb8',
 '#6fc3e7','#a98a68','#d98a4b','#c97fa8','#f2a7bb'];
var E=null;
// Janela do toque duplo: 2 toques seguidos no mesmo quadrado
// dentro dela tentam abrir a ovelha; fora dela, é toque simples
// (marcar/desmarcar X, sem perder vida).
var JANELA_TOQUE_DUPLO=400;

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
function tamanhoDoNivel(nivel){
 if(nivel<=2) return 5;
 if(nivel<=4) return 6;
 if(nivel<=7) return 7;
 if(nivel<=11) return 8;
 if(nivel<=19) return 9;
 return 10;
}

// ===== Gerador com solução única =====
// Sorteia a solução (permutação sem encostar), cresce as regiões
// de cores a partir de cada ovelha de forma equilibrada e depois
// "repara": enquanto houver outra solução, muda a cor de uma casa
// dessa outra solução para a cor vizinha, até sobrar só uma.
// Solver em bitmask com MRV (linha com menos candidatas primeiro).
// Se passar do prazo (celular lento, grade 10), usa o banco de
// reserva virado/espelhado — também de solução única.
var BANCO_RESERVA={"9":[{"s":"648135720","r":"333111000/311111222/333441112/334445555/744445556/744555556/775555666/777555666/877775666"},{"s":"860724153","r":"221111110/222444111/244455333/224555333/444555773/466557777/668777777/688877877/688888887"},{"s":"257031846","r":"000000111/000001112/000444122/354441126/554466116/554466666/577777886/577777788/777777888"},{"s":"861530247","r":"244433300/222433100/224433330/444443333/444477788/566477778/566477778/567778878/667778888"},{"s":"407136852","r":"111100000/133142222/133345522/333344566/338445566/388877566/888877576/888887777/888888777"},{"s":"586402713","r":"444330001/443333221/455332222/445533666/455553666/755556666/755588866/775888666/788888888"},{"s":"481753602","r":"222200111/222220031/222223033/222233333/722544333/722556633/727755666/777778886/788888866"},{"s":"183726405","r":"000000222/000222231/000222233/002222233/404446553/444666558/444466858/766666888/777688888"}],"10":[{"s":"3927518604","r":"2000001111/2020000001/2020200011/2222203331/2552244436/2522556436/2555566666/2555557666/8555597777/8888999997"},{"s":"5380792641","r":"3333000222/3331100222/3333110224/3336114444/3336144445/3336655545/3366655555/6336777555/6666887755/6999988777"},{"s":"9736851420","r":"2222111110/2222222111/2622222231/6622253334/6667255344/6667754444/6677755554/6677775554/6887775544/9887775544"},{"s":"7968415302","r":"2222000001/5200000011/5202222031/5222223331/5444463331/5544463111/4444663311/8447766611/8999999661/8999999661"},{"s":"4790628531","r":"3330001112/3330444112/3333444462/3555444466/5555554666/5555777776/5555776666/9599777676/9998777776/9999996666"},{"s":"9357204618","r":"1111111220/4411212223/4411222223/4412277323/4442773333/5547777733/5566677739/8866777799/8866799999/8666999999"},{"s":"7904285136","r":"2244433001/2244433351/2224433355/2224333555/2444333355/2277733359/2777866559/2777886669/7788888669/8888889999"},{"s":"9730864251","r":"3333333310/3333111110/3332221110/3333554414/3633554444/3633555544/3666654444/6678884448/7778884448/7988888888"}]};

function sortearSolucao(n){
 var sol=[];
 function bt(r,usadas){
  if(r===n) return true;
  var cols=embaralhar(Array.from({length:n},function(_,i){return i;}));
  for(var k=0;k<cols.length;k++){
   var c=cols[k];
   if(usadas[c]) continue;
   if(r>0&&Math.abs(c-sol[r-1])<=1) continue;
   sol.push(c); usadas[c]=true;
   if(bt(r+1,usadas)) return true;
   sol.pop(); usadas[c]=false;
  }
  return false;
 }
 bt(0,Array(n).fill(false));
 return sol;
}
function crescerRegioes(n,sol){
 var reg=[],r,c;
 for(r=0;r<n;r++){ reg.push(Array(n).fill(-1)); }
 sol.forEach(function(col,linha){ reg[linha][col]=linha; });
 var tamanhos=Array(n).fill(1), faltam=n*n-n;
 while(faltam>0){
  var cand=[];
  for(r=0;r<n;r++)for(c=0;c<n;c++)if(reg[r][c]<0){
   var viz={};
   [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){
    var rr=r+d[0],cc=c+d[1];
    if(rr>=0&&rr<n&&cc>=0&&cc<n&&reg[rr][cc]>=0) viz[reg[rr][cc]]=true;
   });
   Object.keys(viz).forEach(function(x){ cand.push([r,c,+x]); });
  }
  cand.sort(function(a,b){ return tamanhos[a[2]]-tamanhos[b[2]]; });
  var min=tamanhos[cand[0][2]];
  var pool=cand.filter(function(x){ return tamanhos[x[2]]<=min+1; });
  var escolha=pool[Math.floor(Math.random()*pool.length)];
  reg[escolha[0]][escolha[1]]=escolha[2];
  tamanhos[escolha[2]]++; faltam--;
 }
 return reg;
}
function contarBits(x){ var k=0; while(x){ x&=x-1; k++; } return k; }
function acharSolucoes(n,reg,limite){
 limite=limite||2;
 var TODAS=(1<<n)-1, linhaRegiaoCols=[],r,c,g;
 for(r=0;r<n;r++){
  var arr=Array(n).fill(0);
  for(c=0;c<n;c++) arr[reg[r][c]]|=1<<c;
  linhaRegiaoCols.push(arr);
 }
 var achadas=[],sol=Array(n).fill(-1);
 function bt(colocadas,colsUsadas,regsUsadas){
  if(achadas.length>=limite) return;
  if(colocadas===n){ achadas.push(sol.slice()); return; }
  var melhor=-1,melhorMascara=0,melhorQtd=99;
  for(var linha=0;linha<n;linha++){
   if(sol[linha]>=0) continue;
   var proibidas=colsUsadas;
   for(g=0;g<n;g++) if((regsUsadas>>g)&1) proibidas|=linhaRegiaoCols[linha][g];
   [linha-1,linha+1].forEach(function(vizinha){
    if(vizinha>=0&&vizinha<n&&sol[vizinha]>=0){
     var cv=sol[vizinha];
     proibidas|=1<<cv;
     if(cv>0) proibidas|=1<<(cv-1);
     if(cv<n-1) proibidas|=1<<(cv+1);
    }
   });
   var mascara=TODAS&~proibidas, qtd=contarBits(mascara);
   if(qtd===0) return;
   if(qtd<melhorQtd){
    melhor=linha; melhorMascara=mascara; melhorQtd=qtd;
    if(qtd===1) break;
   }
  }
  var masc=melhorMascara;
  while(masc){
   var bit=masc&-masc; masc^=bit;
   var col=31-Math.clz32(bit);
   sol[melhor]=col;
   bt(colocadas+1,colsUsadas|bit,regsUsadas|(1<<reg[melhor][col]));
   sol[melhor]=-1;
   if(achadas.length>=limite) return;
  }
 }
 bt(0,0,0);
 return achadas;
}
function regiaoConectada(n,reg,regiao,excluir){
 var celulas=[],r,c;
 for(r=0;r<n;r++)for(c=0;c<n;c++)
  if(reg[r][c]===regiao&&!(excluir&&excluir[0]===r&&excluir[1]===c))
   celulas.push([r,c]);
 if(!celulas.length) return false;
 var vistas={},fila=[celulas[0]];
 vistas[celulas[0][0]+','+celulas[0][1]]=true;
 while(fila.length){
  var atual=fila.pop();
  [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){
   var rr=atual[0]+d[0],cc=atual[1]+d[1],k=rr+','+cc;
   if(rr>=0&&rr<n&&cc>=0&&cc<n&&reg[rr][cc]===regiao&&
      !(excluir&&excluir[0]===rr&&excluir[1]===cc)&&!vistas[k]){
    vistas[k]=true; fila.push([rr,cc]);
   }
  });
 }
 return Object.keys(vistas).length===celulas.length;
}
function reparar(n,sol,reg,prazo){
 for(var iter=0;iter<300;iter++){
  if(prazo&&Date.now()>prazo) return -3;
  var sols=acharSolucoes(n,reg,2);
  if(sols.length===1) return iter;
  var alt=null;
  for(var i=0;i<sols.length;i++)
   if(sols[i].some(function(c,r){ return c!==sol[r]; })) alt=sols[i];
  if(!alt) alt=sols[0];
  var movimentos=[];
  for(var r=0;r<n;r++){
   var c=alt[r];
   if(c===sol[r]) continue;
   var doadora=reg[r][c];
   [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){
    var rr=r+d[0],cc=c+d[1];
    if(rr<0||rr>=n||cc<0||cc>=n) return;
    var alvo=reg[rr][cc];
    if(alvo===doadora) return;
    if(regiaoConectada(n,reg,doadora,[r,c]))
     movimentos.push([r,c,alvo]);
   });
  }
  if(!movimentos.length) return -1;
  var m=movimentos[Math.floor(Math.random()*movimentos.length)];
  reg[m[0]][m[1]]=m[2];
 }
 return -2;
}
function puzzleDoBanco(n){
 var lista=BANCO_RESERVA[n]||BANCO_RESERVA[9];
 var item=lista[Math.floor(Math.random()*lista.length)];
 var solBase=item.s.split('').map(Number);
 var regBase=item.r.split('/').map(function(linha){
  return linha.split('').map(Number);
 });
 // Vira/espelha (8 jeitos): continua solução única.
 var variante=Math.floor(Math.random()*8);
 function mapear(r,c){
  var a=r,b=c;
  if(variante&1) b=n-1-b;
  if(variante&2) a=n-1-a;
  if(variante&4){ var t=a; a=b; b=t; }
  return [a,b];
 }
 var reg=[],sol=Array(n).fill(-1),r,c;
 for(r=0;r<n;r++) reg.push(Array(n).fill(-1));
 for(r=0;r<n;r++)for(c=0;c<n;c++){
  var destino=mapear(r,c);
  reg[destino[0]][destino[1]]=regBase[r][c];
 }
 for(r=0;r<n;r++){
  var d2=mapear(r,solBase[r]);
  sol[d2[0]]=d2[1];
 }
 return {solucao:sol,regioes:reg};
}
function gerarPuzzle(n){
 var inicio=Date.now();
 for(var tentativa=0;tentativa<80;tentativa++){
  var sol=sortearSolucao(n);
  var reg=crescerRegioes(n,sol);
  if(reparar(n,sol,reg,inicio+500)>=0&&acharSolucoes(n,reg,2).length===1)
   return {solucao:sol,regioes:reg};
  if(Date.now()-inicio>500) break;
 }
 return puzzleDoBanco(n);
}

// ===== CSS =====
var CSS_JO=[
'.jo-tela{position:fixed;inset:0;z-index:999;overflow:hidden;overscroll-behavior:none;touch-action:manipulation;display:flex;flex-direction:column;align-items:center;font-family:Poppins,Noto Color Emoji,Segoe UI Emoji,Apple Color Emoji,Arial,sans-serif;background:linear-gradient(180deg,#e9f5ee,#d7ecdf 55%,#c3e2d2);color:#23483a;padding:10px 12px 14px;box-sizing:border-box}',
'.jo-tela button,.jo-tela textarea{font-family:inherit;font-weight:600;touch-action:manipulation}',
'.jo-slogan{margin:2px 0 0;font-size:clamp(17px,5vw,23px);font-weight:800;color:#7a5a36;text-align:center;line-height:1.15}',
'.jo-slogan .jo-pastor{display:block;font-size:13px;font-weight:600;color:#9a7c55;margin-top:2px}',
'.jo-hud{width:min(560px,100%);display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:2px}',
'.jo-hud .jo-num{display:flex;align-items:center;justify-content:center;gap:5px;min-height:48px;box-sizing:border-box;background:rgba(255,251,243,.85);border:1px solid #ecdcc2;border-radius:999px;padding:5px 12px}',
'.jo-hud .jo-num small{font-size:11.5px;color:#9a7c55;font-weight:700}',
'.jo-hud .jo-num b{font-size:16px;color:#6b4a2a;line-height:1.1}',
'.jo-vidas{display:flex;gap:2px;font-size:21px;line-height:1;justify-content:center;align-items:center;min-height:48px;min-width:72px}',
// Progresso visual do nivel (pedido do David): uma carinha para cada
// cor da grade no topo - apagada ate achar a ovelha daquela cor,
// acende colorida quando acha. Nao confundir com as 3 vidinhas.
'.jo-carinhas{display:flex;gap:4px;justify-content:center;width:min(560px,100%);margin-top:6px}',
'.jo-carinha{flex:1;max-width:44px;height:34px;border-radius:999px;display:flex;align-items:center;justify-content:center;font-size:clamp(15px,4.6vw,20px);line-height:1;opacity:.38;filter:grayscale(1);box-shadow:inset 0 0 0 2px rgba(255,255,255,.65);box-sizing:border-box}',
'.jo-carinha.achada{opacity:1;filter:none;box-shadow:inset 0 0 0 2px rgba(255,255,255,.9),0 3px 8px rgba(90,60,35,.3)}',
'.jo-carinha.acendeu{animation:jo-pulinho .55s ease}',
'.jo-vida{display:inline-block}',
'.jo-vida.saindo{animation:jo-vida-sai .9s ease-in forwards}',
'@keyframes jo-vida-sai{0%{transform:translateY(0) rotate(0);opacity:1}35%{transform:translateY(-14px) rotate(-14deg);opacity:1}100%{transform:translate(46px,-34px) rotate(24deg) scale(.6);opacity:0}}',
'.jo-pause{width:48px;height:48px;flex:none;border-radius:50%;border:1px solid rgba(20,30,45,.14);background:rgba(255,255,255,.97);color:#14181f;font-size:20px;line-height:1;cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,.22)}',
// Faixa de regras visuais sempre na partida (exemplo dos gatos
// que o David mostrou, 27/12/2026): 3 cartoes compactos acima
// da grade, mini-grade com X e ovelhinha, no padrao da rede.
'.jo-regras{width:min(560px,100%);display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;margin-top:7px}',
'.jo-regra{background:rgba(255,255,255,.94);border:1px solid rgba(201,161,59,.55);border-radius:13px;padding:6px 7px;display:flex;align-items:center;gap:7px;font-size:11.5px;font-weight:800;line-height:1.22;color:#123a6d;box-shadow:0 3px 10px rgba(10,31,61,.08);box-sizing:border-box;min-width:0}',
'.jo-regra .jo-mini{flex:none;display:grid;grid-template-columns:repeat(3,12px);gap:1.5px}',
'.jo-regra .jo-mini i{width:12px;height:12px;border-radius:2.5px;background:#e3d3b8;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:9px;line-height:1;color:#5b4632;overflow:hidden}',
'.jo-regra .jo-mini i.x{font-weight:900}',
'.jo-palco{flex:1;min-height:0;width:100%;display:flex;align-items:center;justify-content:center;padding:7px 0 4px;box-sizing:border-box}',
'.jo-grade{background:#fffdf7;border-radius:20px;padding:8px;box-shadow:0 10px 26px rgba(122,90,54,.22);display:grid;gap:3px;width:min(94vw,520px,calc(100dvh - 330px));min-width:250px;aspect-ratio:1;box-sizing:border-box}',
'.jo-casa{border:0;border-radius:16%;padding:0;cursor:pointer;display:flex;align-items:center;justify-content:center;line-height:1;-webkit-tap-highlight-color:transparent;position:relative;overflow:hidden}',
'.jo-casa:focus-visible{outline:3px solid #7a5a36;outline-offset:1px}',
// X do exemplo que o David mostrou: branco, grande e grosso,
// preenchendo o quadrado e visivel em qualquer cor.
'.jo-casa .jo-x{display:flex;align-items:center;justify-content:center;width:100%;height:100%;font-weight:900;color:#fff;font-size:clamp(24px,9vw,48px);line-height:1;-webkit-text-stroke:2px #fff;text-shadow:0 2px 3px rgba(60,40,18,.35)}',
'.jo-casa .jo-x-leao{color:rgba(255,255,255,.86);-webkit-text-stroke-color:rgba(255,255,255,.86)}',
'.jo-casa .jo-x-erro{color:#fff;-webkit-text-stroke:2.5px #d92b2b;text-shadow:0 2px 4px rgba(120,10,10,.45)}',
// Ovelha colocada bem visivel (David, 27/12/2026): opacidade
// cheia (sem herdar o apagado das carinhas do topo), disco
// claro atras e contorno/sombra pra destacar em qualquer cor.
'.jo-casa .jo-carinha{font-size:clamp(30px,10.5vw,58px);display:flex;align-items:center;justify-content:center;width:98%;height:98%;max-width:none;opacity:1;filter:none;background:radial-gradient(circle at 50% 42%,#ffffff 0%,rgba(255,253,247,.97) 66%,rgba(255,244,214,.92) 100%);border-radius:24%;box-shadow:inset 0 0 0 2px rgba(255,255,255,.95),inset 0 0 0 4px rgba(122,90,54,.25),0 3px 7px rgba(60,40,18,.35)}',
'.jo-casa.achada .jo-carinha{animation:jo-pulinho .55s ease}',
'@keyframes jo-pulinho{0%{transform:translateY(0) scale(.6)}45%{transform:translateY(-22%) scale(1.18) rotate(-5deg)}70%{transform:translateY(0) scale(.94)}100%{transform:translateY(0) scale(1)}}',
'.jo-casa.treme{animation:jo-treme .4s ease}',
'.jo-casa.desmarcando{opacity:.55}',
'.jo-casa.espiando{box-shadow:inset 0 0 0 3px #ffd94d,0 0 22px 6px rgba(255,217,77,.95);filter:brightness(1.35)}',
'.jo-casa .jo-espiada{font-size:clamp(20px,7.2vw,40px);display:inline-block;opacity:.92;filter:drop-shadow(0 0 8px rgba(255,217,77,1))}',
'.jo-poder.armado{outline:4px solid #ffd94d;background:#fff3c9}',
'@keyframes jo-treme{0%,100%{transform:translateX(0)}25%{transform:translateX(-4px)}55%{transform:translateX(4px)}80%{transform:translateX(-2px)}}',
// Poderes do exemplo: botoes redondos grandes alinhados
// embaixo, icone grande e contador em selo no canto.
'.jo-acoes{width:min(560px,100%);display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;align-items:center;justify-items:center;margin-top:6px;padding-bottom:4px;box-sizing:border-box}',
'.jo-acoes button{border:0;cursor:pointer;box-shadow:0 4px 12px rgba(122,90,54,.22)}',
'.jo-poder{position:relative;width:min(100%,78px);aspect-ratio:1;border-radius:50%!important;background:#fffdf7;color:#7a5a36;font-size:32px!important;line-height:1;padding:0!important;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0;box-sizing:border-box}',
'.jo-poder:disabled{opacity:.42;cursor:default}',
'.jo-poder .jo-badge{position:absolute;top:-2px;right:-2px;background:#e23b3b;color:#fff;border-radius:999px;min-width:25px;height:25px;padding:0 5px;font-size:13px;font-weight:900;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 6px rgba(0,0,0,.25);box-sizing:border-box}',
'.jo-poder small{font-size:10.5px;line-height:1.05;font-weight:800;color:#9a7c55;white-space:nowrap}',
'.jo-limpar{background:#fffdf7;color:#7a5a36;width:min(100%,78px);aspect-ratio:1;border-radius:50%;padding:6px!important;font-size:13px;font-weight:900;line-height:1.15;display:flex;align-items:center;justify-content:center;text-align:center;box-sizing:border-box}',
'.jo-fala{position:absolute;top:56px;left:50%;transform:translateX(-50%);z-index:6;width:max-content;max-width:min(620px,92vw);box-sizing:border-box;overflow-wrap:break-word;line-height:1.4;background:rgba(255,248,230,.97);color:#4a3319;border-radius:22px;padding:9px 18px;font-weight:bold;font-size:14.5px;text-align:center;box-shadow:0 6px 20px rgba(0,0,0,.28);pointer-events:none}',
'.jo-painel{position:absolute;inset:0;z-index:7;overflow:hidden;display:flex;align-items:center;justify-content:center;background:rgba(60,42,22,.5);padding:16px;box-sizing:border-box}',
'.jo-itens-intro{position:fixed;z-index:10000;background:rgba(5,25,45,.72)}',
'.jo-itens-grade{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:14px}',
'.jo-item-carta{min-height:124px;border:1.5px solid rgba(232,197,106,.55);border-radius:18px;background:rgba(255,255,255,.08);color:#fff;padding:14px 8px;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:9px;text-align:center;touch-action:manipulation}',
'.jo-item-carta svg{width:40px;height:40px;fill:none;stroke:#f2d67e;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}',
'.jo-item-carta b{font-size:16px}.jo-item-carta span{font-size:12px;color:#dbe7f7;font-weight:700}',
'.jo-item-bio-icone{display:flex;justify-content:center;margin:12px 0}.jo-item-bio-icone svg{width:72px;height:72px;fill:none;stroke:#f2d67e;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}',
'.jo-item-bio-nome{text-align:center;font-size:22px;font-weight:900;margin:2px 0;color:#fff}',
'.jo-item-bio-qtd{text-align:center;font-size:12.5px;font-weight:800;color:#dbe7f7;margin:2px 0 10px}',
'@media (max-width:380px){.jo-itens-grade{gap:7px}.jo-item-carta{min-height:112px;padding:10px 5px}.jo-item-carta b{font-size:14px}}',
'.jo-caixa{background:rgba(43,32,20,.97);color:#f7ead9;border:1px solid rgba(255,255,255,.22);border-radius:18px;padding:20px 22px;max-width:660px;width:100%;max-height:min(94dvh,100%);overflow:auto;touch-action:pan-y;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;overflow-wrap:break-word;box-shadow:0 18px 50px rgba(0,0,0,.5);box-sizing:border-box}',
'.jo-caixa h3{margin:4px 0 8px;font-size:20px;color:#fff}',
'.jo-tag{letter-spacing:2px;font-size:11.5px;font-weight:bold;color:#ffd94d;margin:0}',
'.jo-ref2{color:#d8c3a5;font-size:12.5px}',
'.jo-historia{font-size:15px;line-height:1.55}',
'.jo-objetivo{font-size:13px;color:#ffd94d;font-weight:bold;line-height:1.5}',
'.jo-verso-box{font-family:Lora,Georgia,serif;background:rgba(255,255,255,.07);border-left:4px solid #ffd94d;border-radius:8px;padding:12px 14px;margin:12px 0;line-height:1.65}',
'.jo-verso-box .ref{color:#ffd94d;font-weight:bold;font-size:13px;margin:0 0 6px}',
'.jo-linha-botoes{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px;flex:none}',
'.jo-linha-botoes button{width:100%;min-width:0;min-height:52px;overflow-wrap:break-word;white-space:normal;border:0;border-radius:12px;padding:12px 10px;font-size:15px;font-weight:bold;cursor:pointer;color:#fff;display:flex;align-items:center;justify-content:center;text-align:center;box-sizing:border-box}',
'.jo-linha-botoes button:only-child{grid-column:1/-1}',
'.jo-azul{background:#1a73c9}.jo-vermelho{background:#c92b3a}.jo-amarelo{background:#e8b93d;color:#3a2c00!important}.jo-preto{background:#111}.jo-verde{background:#2e8a4f}',
'.jo-caixa textarea{width:100%;box-sizing:border-box;border-radius:10px;padding:10px;font-size:16px}',
// Menu Cristao (padrao escolhido pelo David, 27/12/2026): painel
// azul-marinho tema unico da rede, itens alinhados com icone
// desenhado, so Continuar dourado em destaque, sem colorido.
'.jo-menu-padrao{background:linear-gradient(180deg,#0a1f3d,#123a6d)!important;color:#fff;border:1px solid rgba(232,197,106,.45);border-radius:24px;padding:22px 18px;max-width:420px;box-shadow:0 18px 44px rgba(0,0,0,.45);width:100%;max-height:100%;overflow:auto;box-sizing:border-box}',
'.jo-menu-padrao h3{font-size:19px;margin:0 0 4px;color:#fff}',
'.jo-menu-sub{color:#9db8dd;font-size:12px;font-weight:700;letter-spacing:1.6px;text-transform:uppercase;margin:0 0 12px}',
'.jo-menu-info{color:#dbeafe;font-size:13.5px;font-weight:700;line-height:1.5;margin:0 0 4px}',
'.jo-menu-info:last-of-type{margin-bottom:16px}',
'.jo-menu-item{display:flex;align-items:center;gap:12px;width:100%;box-sizing:border-box;text-align:left;cursor:pointer;border:1.5px solid rgba(232,197,106,.45);background:rgba(255,255,255,.07);color:#fff;border-radius:16px;padding:16px;margin:0 0 10px;font-size:16px;font-weight:800}',
'.jo-menu-item svg{width:20px;height:20px;flex:none;fill:none;stroke:#f2d67e;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}',
'.jo-menu-item.destaque{background:linear-gradient(180deg,#f2d67e,#c9a13b);color:#0a1f3d;border:0}',
'.jo-menu-item.destaque svg{stroke:#0a1f3d}',
'.jo-menu-item.sair{color:#ffb4ab}.jo-menu-item.sair svg{stroke:#ffb4ab}',
'.jo-painel-cena{background:transparent;align-items:flex-start;padding:8px;pointer-events:none}',
'.jo-caixa-cena{pointer-events:auto;display:flex;flex-direction:column;max-width:min(680px,96vw);max-height:min(42dvh,360px);padding:9px 13px;border-radius:14px;background:rgba(43,32,20,.93);overflow:hidden}',
// Painel final (vitoria/derrota): caixa bonita CENTRALIZADA, versiculo
// inteiro em destaque como recompensa da fase e botoes alinhados em
// grade. Nada de faixa grudada no topo nem versiculo escondido atras
// dos botoes (pedido do David vendo o print do nivel 4).
'.jo-painel-final{background:rgba(60,42,22,.55);align-items:center;justify-content:center;padding:14px;pointer-events:auto}',
'.jo-caixa-final{width:100%;max-width:min(520px,100%);max-height:92dvh;overflow:auto;padding:18px 18px 16px;border-radius:22px;border:2px solid #ecd9ae;border-top:7px solid #7fb069;background:linear-gradient(180deg,#fffdf7,#fdf3df);color:#5b4632;text-align:center;box-shadow:0 18px 44px rgba(60,42,22,.45)}',
'.jo-caixa-final .jo-cena-texto{overflow:visible;flex:none}',
'.jo-caixa-final .jo-tag{color:#9a7c55;font-size:11px}',
'.jo-caixa-final h3{font-size:23px;line-height:1.2;color:#6b4a2a;margin:5px 0 6px}',
'.jo-caixa-final .jo-historia{font-size:14.5px;line-height:1.45;margin:0 0 10px;color:#7a5a36}',
'.jo-caixa-final .jo-objetivo{display:inline-block;background:#f3e8cf;border:1px solid #ecd9ae;border-radius:999px;padding:6px 13px;font-size:12.5px;line-height:1.45;margin:0 0 4px;color:#7a5a36}',
'.jo-caixa-final .jo-verso-box{background:#fff8e6;border:2px solid #e8b93d;border-left:7px solid #e8b93d;border-radius:14px;padding:13px 15px;margin:12px 0 2px;font-size:15.5px;line-height:1.6;color:#4a3319;text-align:left}',
'.jo-caixa-final .jo-verso-box .ref{color:#a86e00;font-size:13px;margin:0 0 5px;text-align:center}',
'.jo-caixa-final .jo-verso-box .verso{font-size:15.5px;line-height:1.6;margin:4px 0}',
'.jo-caixa-final .jo-verso-box .acoes{justify-content:center;margin-top:8px}',
'.jo-caixa-final .jo-verso-box .acoes button{border:1px solid #e8b93d;background:#fff;color:#a86e00;border-radius:999px;padding:7px 16px;font-size:13px;font-weight:800;cursor:pointer}',
'.jo-caixa-final .jo-linha-botoes{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-top:14px;justify-content:stretch}',
'.jo-caixa-final .jo-linha-botoes button{width:100%;min-width:0;min-height:52px;padding:12px 10px;font-size:15px;border-radius:14px;box-shadow:0 3px 0 rgba(90,60,35,.3)}',
'.jo-caixa-final .jo-linha-botoes button:first-child:nth-last-child(3){grid-column:1/-1}',
// Vitoria no tema unico da rede (David, 27/12/2026): painel
// azul-marinho Menu Cristao, versiculo uma vez, so Proximo e Sair.
'.jo-caixa-final.jo-menu-padrao{background:linear-gradient(180deg,#0a1f3d,#123a6d);border:1px solid rgba(232,197,106,.45);border-top:1px solid rgba(232,197,106,.45);color:#fff;text-align:left;max-width:min(420px,100%)}',
'.jo-caixa-final.jo-menu-padrao .jo-tag{color:#9db8dd}',
'.jo-caixa-final.jo-menu-padrao h3{color:#fff;font-size:21px}',
'.jo-caixa-final.jo-menu-padrao .jo-historia{color:#dbeafe}',
'.jo-caixa-final.jo-menu-padrao .jo-ganho{color:#f2d67e;font-size:13px;font-weight:800;margin:0 0 4px}',
'.jo-caixa-final.jo-menu-padrao>.jo-menu-item:first-of-type{margin-top:14px}',
'.jo-caixa-final.jo-menu-padrao>.jo-menu-item:last-of-type{margin-bottom:0}',
'.jo-cena-texto{overflow:auto;min-height:0;flex:1;touch-action:pan-y;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}',
'.jo-caixa-cena h3{margin:2px 0 4px;font-size:15px}',
'.jo-caixa-cena .jo-tag{font-size:11.5px;letter-spacing:1.5px}',
'.jo-caixa-cena .jo-ref2{font-size:12.5px;margin:2px 0}',
'.jo-caixa-cena .jo-historia{font-size:15px;line-height:1.42;margin:5px 0}',
'.jo-caixa-cena .jo-objetivo{font-size:13px;line-height:1.4;margin:5px 0}',
'.jo-caixa-cena .jo-verso-box{padding:7px 10px;margin:7px 0;font-size:13px;line-height:1.45}',
'.jo-caixa-cena .jo-verso-box .ref{font-size:11.5px;margin:0 0 3px}',
'.jo-caixa-cena .jo-linha-botoes{margin-top:8px;flex:none}',
'.jo-caixa-cena .jo-linha-botoes button{min-height:48px;padding:10px 12px;font-size:15px;border-radius:12px;box-shadow:0 6px 18px rgba(0,0,0,.35)}',
'@media (max-width:420px){.jo-regras{gap:5px}.jo-regra{font-size:10px;padding:5px;gap:5px}.jo-regra .jo-mini{grid-template-columns:repeat(3,10px)}.jo-regra .jo-mini i{width:10px;height:10px;font-size:8px}.jo-vidas{font-size:24px;min-width:82px}.jo-hud .jo-num{min-width:62px}}',
'@media (prefers-reduced-motion: reduce){.jo-casa.achada .jo-carinha,.jo-casa.treme,.jo-vida.saindo{animation:none}}'
].join('\n');

function injetarCss(){
 ligarTecladoVisualSolo();
 if(document.getElementById('jogo-ovelhadoku-css')) return;
 var style=document.createElement('style');
 style.id='jogo-ovelhadoku-css';
 style.textContent=CSS_JO;
 (document.head||document.body).appendChild(style);
}

// ===== Progresso / usuário / supabase =====
// Poderes embaixo igual ao exemplo: 💡 lâmpada, 🦁 leão e
// 🐑 ovelha. Começa com 3 de cada e a cada 10 níveis completos
// ganha mais 3 de cada.
function normalizarPoderes(poderes){
 poderes=poderes||{};
 function qtd(v){ return numeroOk(v)?clamp(Math.floor(v),0,9999):3; }
 return {dica:qtd(poderes.dica),leao:qtd(poderes.leao!==undefined?poderes.leao:poderes.farejar),
  ovelha:qtd(poderes.ovelha!==undefined?poderes.ovelha:poderes.vida)};
}
function salvarPoderesProgresso(){
 // Cada mexida no inventário sobe a revisão: no merge da conta,
 // quem mexeu por último manda — poder usado não ressuscita.
 E.poderesRev=(E.poderesRev||0)+1;
 var p=obterProgresso();
 p.poderes={dica:E.poderes.dica,leao:E.poderes.leao,
  ovelha:E.poderes.ovelha};
 p.poderesRev=E.poderesRev;
 salvarProgresso(p);
}
function pontosDoProgresso(p){
 // Recálculo inicial: níveis já passados viram pontos. Depois o
 // total acumula: passar de nível vale +1 toda vez, repetido ou não.
 if(p.pontosV3) return Math.max(0,p.pontos||0);
 return (p.concluiu||0)>0?NIVEL_MAXIMO:
  Math.min(NIVEL_MAXIMO,Math.max(0,p.faseMaxima||0));
}
function obterProgresso(){
 var p=null;
 if(E.callbacks.obterProgresso){
  try{ p=E.callbacks.obterProgresso(JOGO_ID); }catch(e){}
 }else if(typeof dadosJogoBiblico==='function'){
  try{ p=dadosJogoBiblico(JOGO_ID); }catch(e){}
 }
 p=p||{};
 return {faseMaxima:p.faseMaxima||0,concluiu:p.concluiu||0,
  tentativas:p.tentativas||0,pontos:pontosDoProgresso(p),
  semErro:p.semErro||0,poderes:normalizarPoderes(p.poderes),
  poderesRev:p.poderesRev||0,pontosV3:1};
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

// ===== Snapshot: voltar exatamente onde estava =====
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
function salvarSnapshot(){
 if(!E||E.fechado) return;
 if(E.modo!=='jogando'&&E.modo!=='pause') return;
 if(E.achadas>=E.n||E.vidas<=0) return;
 gravarSnapshot(E.nivel-1,{
  v:1,nivel:E.nivel,n:E.n,regioes:E.regioes,solucao:E.solucao,
  marcas:E.marcas,vidas:E.vidas,
  segundos:E.segundos,erros:E.erros,achadas:E.achadas});
}
function salvarSnapshotThrottle(){
 if(E&&Date.now()-(E.ultimoSnapshot||0)>=2000) salvarSnapshot();
}
function lerRestaurar(callbacks){
 var r=callbacks.restaurarEstado;
 if(!r||typeof r!=='object') return null;
 if(r.jogo&&r.jogo!==JOGO_ID) return null;
 if('estado' in r||('fase' in r&&r.jogo===JOGO_ID))
  return {fase:numeroOk(r.fase)?clamp(Math.floor(r.fase),0,NIVEL_MAXIMO-1):null,
   estado:(r.estado&&typeof r.estado==='object')?r.estado:null,
   tinhaEstado:r.estado!==null&&r.estado!==undefined};
 return {fase:numeroOk(r.nivel)?clamp(Math.floor(r.nivel)-1,0,NIVEL_MAXIMO-1):null,
  estado:r,tinhaEstado:true};
}
function validarEstado(estado){
 if(!estado||!numeroOk(estado.nivel)) return null;
 var nivel=clamp(Math.floor(estado.nivel),1,NIVEL_MAXIMO);
 var n=tamanhoDoNivel(nivel);
 if(estado.n!==n) return null;
 if(!Array.isArray(estado.regioes)||estado.regioes.length!==n) return null;
 if(!Array.isArray(estado.solucao)||estado.solucao.length!==n) return null;
 if(!Array.isArray(estado.marcas)||estado.marcas.length!==n) return null;
 var cols={},regs={},r,c;
 for(r=0;r<n;r++){
  if(!Array.isArray(estado.regioes[r])||estado.regioes[r].length!==n) return null;
  if(!Array.isArray(estado.marcas[r])||estado.marcas[r].length!==n) return null;
  c=estado.solucao[r];
  if(!numeroOk(c)||c<0||c>=n||cols[c]) return null;
  cols[c]=true;
  var reg=estado.regioes[r][c];
  if(!numeroOk(reg)||reg<0||reg>=n||regs[reg]) return null;
  regs[reg]=true;
  if(r>0&&Math.abs(c-estado.solucao[r-1])<=1) return null;
  for(var cc=0;cc<n;cc++){
   var rv=estado.regioes[r][cc], mv=estado.marcas[r][cc];
   if(!numeroOk(rv)||rv<0||rv>=n) return null;
   if([0,1,2,3,4].indexOf(mv)<0) return null;
   if(mv===2&&estado.solucao[r]!==cc) return null; // ovelha fora do lugar
  }
 }
 var achadas=0;
 estado.marcas.forEach(function(linha){
  linha.forEach(function(m){ if(m===2) achadas++; });
 });
 if(achadas>=n) return null;
 var vidas=numeroOk(estado.vidas)?clamp(Math.floor(estado.vidas),0,3):3;
 if(vidas<=0) return null;
 return {nivel:nivel,n:n,regioes:estado.regioes,solucao:estado.solucao,
  marcas:estado.marcas,vidas:vidas,
  // poderes/pontos de snapshot antigo são ignorados: inventário e
  // pontos vêm da conta, nunca de uma foto velha da partida.
  poderes:null,pontos:0,
  segundos:numeroOk(estado.segundos)?Math.max(0,Math.floor(estado.segundos)):0,
  erros:numeroOk(estado.erros)?Math.max(0,Math.floor(estado.erros)):0,
  achadas:achadas};
}

// ===== Sons: "Beeeee", rugido e musiquinha =====
// Musiquinha durante o jogo, mudando a cada 10 fases (10 trilhas
// geradas no aparelho, girando). Respeita o alarido desligado.
var TRILHAS=[
 {bpm:92,onda:'triangle',raiz:60,padrao:[0,4,7,4,9,7,4,2]},
 {bpm:100,onda:'sine',raiz:62,padrao:[0,2,4,7,4,2,0,-1]},
 {bpm:84,onda:'triangle',raiz:57,padrao:[0,3,7,10,7,3,5,3]},
 {bpm:108,onda:'sine',raiz:65,padrao:[0,4,7,12,7,4,9,7]},
 {bpm:76,onda:'triangle',raiz:55,padrao:[0,7,4,7,9,7,4,2]},
 {bpm:96,onda:'sine',raiz:59,padrao:[0,2,5,4,2,0,2,4]},
 {bpm:88,onda:'triangle',raiz:64,padrao:[0,5,4,2,0,2,4,7]},
 {bpm:104,onda:'sine',raiz:58,padrao:[0,3,5,8,5,3,2,0]},
 {bpm:80,onda:'triangle',raiz:62,padrao:[0,4,2,4,7,9,7,4]},
 {bpm:112,onda:'sine',raiz:60,padrao:[0,7,12,7,9,12,9,7]}
];
function alaridoOk(){
 try{ return typeof alaridoLigado!=='function'||alaridoLigado(); }
 catch(e){ return true; }
}
function contextoAudio(){
 var AC=window.AudioContext||window.webkitAudioContext;
 if(!AC) return null;
 if(!E.audio) E.audio=new AC();
 if(E.audio.state==='suspended'){
  var pr=E.audio.resume();
  if(pr&&pr.catch) pr.catch(function(){});
 }
 return E.audio;
}
function pararMusica(){
 if(!E||!E.musica) return;
 clearInterval(E.musica.timer);
 E.musica.osciladores.forEach(function(o){
  try{ o.stop(); }catch(e){}
 });
 E.musica=null;
}
function tocarMusica(){
 pararMusica();
 if(!E||E.fechado||!alaridoOk()) return;
 var ctx=contextoAudio(); if(!ctx) return;
 var trilha=TRILHAS[Math.floor((E.nivel-1)/10)%TRILHAS.length];
 var mestre=ctx.createGain();
 mestre.gain.setValueAtTime(0.0001,ctx.currentTime);
 mestre.gain.exponentialRampToValueAtTime(0.5,ctx.currentTime+0.8);
 mestre.connect(ctx.destination);
 var passo=60/trilha.bpm/2;
 var m={timer:null,osciladores:[],trilha:trilha};
 E.musica=m;
 var freq=function(midi){ return 440*Math.pow(2,(midi-69)/12); };
 function nota(midi,quando,dur,onda,vol){
  var o=ctx.createOscillator(),g=ctx.createGain();
  o.type=onda; o.frequency.value=freq(midi);
  g.gain.setValueAtTime(0.0001,quando);
  g.gain.exponentialRampToValueAtTime(vol,quando+0.05);
  g.gain.exponentialRampToValueAtTime(0.0001,quando+dur);
  o.connect(g); g.connect(mestre);
  o.start(quando); o.stop(quando+dur+0.05);
  m.osciladores.push(o);
  o.onended=function(){
   var i=m.osciladores.indexOf(o);
   if(i>=0) m.osciladores.splice(i,1);
  };
 }
 var proximoLoop=ctx.currentTime+0.1;
 function agendar(){
  if(!E||E.musica!==m) return;
  if(!alaridoOk()){ pararMusica(); return; }
  while(proximoLoop<ctx.currentTime+0.7){
   trilha.padrao.forEach(function(semitom,i){
    nota(trilha.raiz+12+semitom,proximoLoop+i*passo*2,passo*1.8,
     trilha.onda,0.055);
   });
   // Baixo suave acompanhando.
   [0,-5].forEach(function(semitom,i){
    nota(trilha.raiz-12+semitom,proximoLoop+i*passo*8,passo*7.4,
     'sine',0.04);
   });
   proximoLoop+=passo*16;
  }
 }
 agendar();
 m.timer=setInterval(agendar,250);
}
function balir(){
 // "Beeeee" da ovelhinha achada: tremidinha na voz.
 try{
  if(!alaridoOk()) return;
  var ctx=contextoAudio(); if(!ctx) return;
  var t0=ctx.currentTime;
  var osc=ctx.createOscillator(),g=ctx.createGain(),
      f=ctx.createBiquadFilter();
  osc.type='sawtooth';
  osc.frequency.setValueAtTime(620,t0);
  osc.frequency.exponentialRampToValueAtTime(760,t0+0.12);
  osc.frequency.setValueAtTime(760,t0+0.34);
  osc.frequency.exponentialRampToValueAtTime(540,t0+0.55);
  var vib=ctx.createOscillator(),vg=ctx.createGain();
  vib.frequency.value=27; vg.gain.value=55;
  vib.connect(vg); vg.connect(osc.frequency);
  f.type='bandpass'; f.frequency.value=1150; f.Q.value=1.4;
  g.gain.setValueAtTime(0.0001,t0);
  g.gain.exponentialRampToValueAtTime(0.16,t0+0.06);
  g.gain.setValueAtTime(0.16,t0+0.4);
  g.gain.exponentialRampToValueAtTime(0.0001,t0+0.6);
  osc.connect(f); f.connect(g); g.connect(ctx.destination);
  osc.start(t0); vib.start(t0);
  osc.stop(t0+0.65); vib.stop(t0+0.65);
 }catch(e){}
}
function rugir(){
 // Errou: rugido de leão.
 try{
  if(!alaridoOk()) return;
  var ctx=contextoAudio(); if(!ctx) return;
  var t0=ctx.currentTime;
  var osc=ctx.createOscillator(),g=ctx.createGain(),
      f=ctx.createBiquadFilter();
  osc.type='sawtooth';
  osc.frequency.setValueAtTime(96,t0);
  osc.frequency.exponentialRampToValueAtTime(52,t0+0.9);
  f.type='lowpass'; f.frequency.value=460;
  g.gain.setValueAtTime(0.0001,t0);
  g.gain.exponentialRampToValueAtTime(0.3,t0+0.14);
  g.gain.setValueAtTime(0.3,t0+0.62);
  g.gain.exponentialRampToValueAtTime(0.0001,t0+1.0);
  osc.connect(f); f.connect(g); g.connect(ctx.destination);
  osc.start(t0); osc.stop(t0+1.05);
  // Ruído de garganta por cima.
  if(ctx.createBuffer){
   var dur=0.9,buffer=ctx.createBuffer(1,ctx.sampleRate*dur,ctx.sampleRate);
   var dados=buffer.getChannelData(0);
   for(var i=0;i<dados.length;i++)
    dados[i]=(Math.random()*2-1)*(1-i/dados.length);
   var fonte=ctx.createBufferSource(); fonte.buffer=buffer;
   var nf=ctx.createBiquadFilter(); nf.type='lowpass'; nf.frequency.value=520;
   var ng=ctx.createGain();
   ng.gain.setValueAtTime(0.0001,t0);
   ng.gain.exponentialRampToValueAtTime(0.14,t0+0.12);
   ng.gain.exponentialRampToValueAtTime(0.0001,t0+0.95);
   fonte.connect(nf); nf.connect(ng); ng.connect(ctx.destination);
   fonte.start(t0);
  }
 }catch(e){}
}
function tocarNotas(notas){
 try{
  if(!alaridoOk()) return;
  var ctx=contextoAudio(); if(!ctx) return;
  var t0=ctx.currentTime;
  notas.forEach(function(n,i){
   var osc=ctx.createOscillator(),g=ctx.createGain();
   osc.type='sine'; osc.frequency.value=n;
   g.gain.setValueAtTime(0.0001,t0+i*0.11);
   g.gain.exponentialRampToValueAtTime(0.13,t0+i*0.11+0.02);
   g.gain.exponentialRampToValueAtTime(0.0001,t0+i*0.11+0.24);
   osc.connect(g); g.connect(ctx.destination);
   osc.start(t0+i*0.11); osc.stop(t0+i*0.11+0.27);
  });
 }catch(e){}
}

// ===== Montagem da tela =====
function iniciarJogoOvelhaDoku(container,callbacks){
 callbacks=callbacks||{};
 var alvo=typeof container==='string'?document.getElementById(container):container;
 if(!alvo) return null;
 if(E) fecharInterno(false);
 injetarCss();
 var antigo=document.getElementById('jogo-ovelhadoku-tela');
 if(antigo) antigo.remove();

 E={
  callbacks:callbacks,container:alvo,modo:'painel',modoAntesPause:'jogando',
  nivel:1,n:5,regioes:[],solucao:[],marcas:[],achadas:0,
  vidas:3,poderes:{dica:3,leao:3,ovelha:3},poderesRev:0,pontos:0,segundos:0,erros:0,
  intervalo:null,timers:[],audio:null,musica:null,
  fechado:false,progresso:null,ouvintes:[],ultimoSnapshot:0,dicaArmada:false,
  casas:[],restaurado:false,ultimoToqueCasa:null,toquePendente:null
 };
 E.progresso=obterProgresso();
 E.poderes=normalizarPoderes(E.progresso.poderes);
 E.poderesRev=E.progresso.poderesRev||0;
 E.pontos=E.progresso.pontos||0;
 var faseInicial=callbacks.faseInicial;
 if(typeof faseInicial!=='number'||isNaN(faseInicial))
  faseInicial=Math.min(E.progresso.faseMaxima,NIVEL_MAXIMO-1);
 E.nivel=clamp(Math.floor(faseInicial)+1,1,NIVEL_MAXIMO);

 var restaurar=lerRestaurar(callbacks);
 var estadoRestaurado=null;
 if(restaurar&&restaurar.tinhaEstado){
  estadoRestaurado=validarEstado(restaurar.estado);
  if(estadoRestaurado) E.nivel=estadoRestaurado.nivel;
  else limparSnapshotSeMeu();
 }else if(restaurar&&restaurar.fase!==null){
  E.nivel=clamp(restaurar.fase+1,1,NIVEL_MAXIMO);
 }

 montarOverlay();
 ligarTeclas();
 ligarSnapshot();
 prepararNivel(E.nivel,estadoRestaurado);
 return {fechar:function(){ fecharInterno(true); },
         estado:function(){ return E; }};
}

function miniGrade(tipo){
 var mini=el('span','jo-mini');
 mini.setAttribute('aria-hidden','true');
 for(var i=0;i<9;i++){
  var cel=el('i');
  var r=Math.floor(i/3),c=i%3;
  if(tipo==='cor'){
   // Mesma cor com X: so uma ovelha naquela cor.
   cel.style.background=['#b7a6e3','#b7a6e3','#f2d06b',
    '#b7a6e3','#b7a6e3','#f2d06b','#b8d8a8','#b8d8a8','#8fc7e8'][i];
   if(i===0||i===1||i===3){ cel.className='x'; cel.textContent='✕'; }
   if(i===4) cel.textContent='🐑';
  }else if(tipo==='linha'){
   cel.style.background=['#f2d06b','#f2d06b','#8fc7e8',
    '#f2d06b','#fff3c9','#8fc7e8','#b8d8a8','#b8d8a8','#8fc7e8'][i];
   if(r===1||c===1){ cel.className='x'; cel.textContent='✕'; }
   if(i===4) cel.textContent='🐑';
  }else{
   cel.style.background=['#f2d06b','#f2d06b','#8fc7e8',
    '#b8d8a8','#fff3c9','#8fc7e8','#b8d8a8','#e8a8b8','#e8a8b8'][i];
   if(i===4) cel.textContent='🐑';
   else{ cel.className='x'; cel.textContent='✕'; }
  }
  mini.appendChild(cel);
 }
 return mini;
}
function montarOverlay(){
 var tela=el('div','jo-tela'); tela.id='jogo-ovelhadoku-tela';

 var hud=el('div','jo-hud');
 var numNivel=el('div','jo-num');
 numNivel.appendChild(el('small','','Nível'));
 var nivelValor=el('b','','1'); nivelValor.id='jo-nivel';
 numNivel.appendChild(nivelValor);
 var vidas=el('div','jo-vidas'); vidas.id='jo-vidas';
 vidas.setAttribute('aria-label','Vidas');
 var numTempo=el('div','jo-num');
 numTempo.appendChild(el('small','','Tempo'));
 var tempoValor=el('b','','0:00'); tempoValor.id='jo-tempo';
 numTempo.appendChild(tempoValor);
 var pause=el('button','jo-pause','❚❚'); pause.id='jo-pause';
 pause.type='button';
 pause.setAttribute('aria-label','Pausar'); pause.title='Pausar';
 pause.onclick=function(){
  if(E&&E.modo==='jogando') abrirPause();
 };
 hud.append(numNivel,vidas,numTempo,pause);
 tela.appendChild(hud);

 var carinhas=el('div','jo-carinhas'); carinhas.id='jo-carinhas';
 carinhas.setAttribute('aria-label','Ovelhas achadas por cor');
 tela.appendChild(carinhas);

 // Faixa de regras visuais sempre visivel acima da grade
 // (exemplo que o David mostrou): 3 cartoes com mini-grade.
 // Toque 1x/2x continua no item Regras da pausa.
 var regras=el('div','jo-regras');
 regras.setAttribute('aria-label',
  'Regras: 1 ovelha por cor, 1 ovelha por linha e coluna, ovelhas não se tocam');
 [['cor','1 ovelha por cor'],
  ['linha','1 ovelha por linha e coluna'],
  ['toque','Ovelhas não se tocam']].forEach(function(par){
  var cartao=el('div','jo-regra');
  cartao.appendChild(miniGrade(par[0]));
  cartao.appendChild(el('span','',par[1]));
  regras.appendChild(cartao);
 });
 tela.appendChild(regras);

 var palco=el('div','jo-palco');
 var grade=el('div','jo-grade'); grade.id='jo-grade';
 grade.setAttribute('aria-label',
  'Grade do OvelhaDoku: toque 1 vez para marcar ou desmarcar X, toque 2 vezes seguidas para tentar pôr a ovelha');
 palco.appendChild(grade);
 tela.appendChild(palco);

 var acoes=el('div','jo-acoes');
 function botaoPoder(id,emoji,nome,fn){
  var b=el('button','jo-poder',emoji); b.id=id; b.type='button';
  b.setAttribute('aria-label',nome);
  b.title=nome;
  var badge=el('span','jo-badge','3'); badge.id=id+'-badge';
  b.appendChild(badge);
  b.appendChild(el('small','',nome));
  b.onclick=fn;
  return b;
 }
 var dica=botaoPoder('jo-dica','💡','Dica',function(){ usarDica(); });
 var leao=botaoPoder('jo-leao','🦁','Leão',function(){ usarLeao(); });
 var vida=botaoPoder('jo-ovelha','🐑','Ovelha',function(){ usarOvelha(); });
 var limpar=el('button','jo-limpar','Limpar X'); limpar.type='button';
 limpar.onclick=function(){
  if(!E||E.modo!=='jogando') return;
  esquecerToquesCasa();
  var limpou=false;
  E.marcas.forEach(function(linha){
   linha.forEach(function(m,c,arr){
    if(m===1){ arr[c]=0; limpou=true; }
   });
  });
  if(limpou){ pintarGrade(); salvarSnapshot(); }
 };
 acoes.append(dica,leao,vida,limpar);
 tela.appendChild(acoes);

 var fala=el('div','jo-fala'); fala.id='jo-fala';
 fala.style.display='none';
 tela.appendChild(fala);

 var painel=el('div','jo-painel'); painel.id='jo-painel';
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
   if(E.modo==='jogando') abrirPause();
   else if(E.modo==='pause') continuarDoPause();
  }
 });
}
function ligarSnapshot(){
 ouvir(document,'visibilitychange',function(){
  if(document.visibilityState==='hidden'){
   salvarSnapshot();
   pararMusica();
  }else if(E&&E.modo==='jogando'){
   tocarMusica();
  }
 });
 ouvir(window,'pagehide',function(){ salvarSnapshot(); });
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
// Toque simples x duplo (David, 2026-12-26): 1 toque marca ou
// desmarca o X sem perder vida; só 2 toques seguidos no mesmo
// quadrado tentam abrir a ovelha. No X que já estava marcado, o
// 1º toque espera a janela do duplo: se vier o 2º, tenta abrir;
// se não vier, desmarca sozinho, sem rugido nem X vermelho.
function cancelarToquePendente(){
 if(E&&E.toquePendente){
  clearTimeout(E.toquePendente.timer);
  E.toquePendente=null;
 }
}
function esquecerToquesCasa(){
 if(!E) return;
 cancelarToquePendente();
 E.ultimoToqueCasa=null;
}
function resolverToquePendente(){
 if(!E||!E.toquePendente) return;
 var pendente=E.toquePendente;
 cancelarToquePendente();
 E.ultimoToqueCasa=null;
 if(E.marcas[pendente.r]&&E.marcas[pendente.r][pendente.c]===1){
  E.marcas[pendente.r][pendente.c]=0;
  pintarCasa(pendente.r,pendente.c);
  salvarSnapshot();
 }
}
function fecharInterno(avisarSaida){
 if(!E) return;
 resolverToquePendente();
 esquecerToquesCasa();
 if(avisarSaida) limparSnapshotSeMeu();
 else salvarSnapshot();
 pararMusica();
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

// ===== Relógio / HUD =====
function iniciarRelogio(){
 pararRelogio();
 E.intervalo=setInterval(function(){
  if(!E||E.modo!=='jogando') return;
  E.segundos++;
  pintarHud();
  salvarSnapshotThrottle();
 },1000);
}
function pararRelogio(){
 if(E&&E.intervalo){ clearInterval(E.intervalo); E.intervalo=null; }
}
function pintarHud(){
 var nivel=document.getElementById('jo-nivel');
 if(nivel) nivel.textContent=String(E.nivel);
 var pontos=document.getElementById('jo-pontos');
 if(pontos) pontos.textContent=String(E.pontos);
 var tempo=document.getElementById('jo-tempo');
 if(tempo) tempo.textContent=formatarTempo(E.segundos);
 [['jo-dica',E.poderes.dica],['jo-leao',E.poderes.leao],
  ['jo-ovelha',E.poderes.ovelha]].forEach(function(par){
  var botao=document.getElementById(par[0]);
  var badge=document.getElementById(par[0]+'-badge');
  if(badge) badge.textContent=String(par[1]);
  if(botao) botao.disabled=par[1]<=0||E.modo!=='jogando'||
   false;
 });
 pintarVidas(false);
 pintarCarinhas();
}
function pintarCarinhas(){
 var caixa=document.getElementById('jo-carinhas');
 if(!caixa||!E.regioes||!E.regioes.length) return;
 // Uma carinha por cor/regiao do nivel (5x5=5 ... 10x10=10).
 if(caixa.children.length!==E.n){
  caixa.innerHTML='';
  for(var i=0;i<E.n;i++){
   var carinha=el('span','jo-carinha','🐑');
   carinha.style.background=CORES[i%CORES.length];
   caixa.appendChild(carinha);
  }
  E.carinhasAchadas={};
 }
 var achadas={};
 for(var r=0;r<E.n;r++)
  for(var c=0;c<E.n;c++)
   if(E.marcas[r]&&E.marcas[r][c]===2) achadas[E.regioes[r][c]]=true;
 var antes=E.carinhasAchadas||{};
 for(var j=0;j<E.n;j++){
  var item=caixa.children[j];
  var achou=!!achadas[j];
  item.classList.toggle('achada',achou);
  if(achou&&!antes[j]&&E.modo==='jogando'){
   item.classList.remove('acendeu');
   void item.offsetWidth; // reinicia o pulinho
   item.classList.add('acendeu');
  }
 }
 E.carinhasAchadas=achadas;
 caixa.setAttribute('aria-label',
  'Ovelhas achadas: '+E.achadas+' de '+E.n);
}
function pintarVidas(animarSaida){
 var caixa=document.getElementById('jo-vidas');
 if(!caixa) return;
 if(!animarSaida&&E.vidaSaindoAte&&Date.now()<E.vidaSaindoAte) return;
 var atuais=caixa.children.length;
 if(!animarSaida||atuais<=E.vidas){
  caixa.innerHTML='';
  for(var i=0;i<E.vidas;i++)
   caixa.appendChild(el('span','jo-vida','🐑'));
  caixa.setAttribute('aria-label',E.vidas+' vidas');
  return;
 }
 // Perdeu vida: a cabecinha vai saindo.
 var ultima=caixa.children[caixa.children.length-1];
 if(ultima){
  E.vidaSaindoAte=Date.now()+920;
  ultima.className='jo-vida saindo';
  agendar(function(){
   if(E) pintarVidas(false);
  },920);
 }
 caixa.setAttribute('aria-label',E.vidas+' vidas');
}
function mostrarFala(texto,ms){
 var fala=document.getElementById('jo-fala');
 if(!fala) return;
 fala.textContent=texto;
 fala.style.display='';
 agendar(function(){
  if(fala) fala.style.display='none';
 },ms||2200);
}

// ===== Grade =====
function prepararNivel(nivel,estadoRestaurado){
 esquecerToquesCasa();
 E.carinhasAchadas={};
 E.dicaArmada=false;
 pararRelogio();
 pararMusica();
 E.nivel=clamp(Math.floor(nivel),1,NIVEL_MAXIMO);
 E.n=tamanhoDoNivel(E.nivel);
 if(estadoRestaurado){
  E.regioes=estadoRestaurado.regioes;
  E.solucao=estadoRestaurado.solucao;
  E.marcas=estadoRestaurado.marcas;
  E.vidas=estadoRestaurado.vidas;
  // inventário e pontos da conta (não do snapshot)
  var progAtual=obterProgresso();
  E.poderes=normalizarPoderes(progAtual.poderes);
  E.poderesRev=progAtual.poderesRev||0;
  E.pontos=progAtual.pontos||0;
  E.segundos=estadoRestaurado.segundos;
  E.erros=estadoRestaurado.erros;
  E.achadas=estadoRestaurado.achadas;
  E.restaurado=true;
 }else{
  var puzzle=gerarPuzzle(E.n);
  E.regioes=puzzle.regioes;
  E.solucao=puzzle.solucao;
  E.marcas=Array.from({length:E.n},function(){
   return Array(E.n).fill(0);
  });
  E.vidas=3; // poderes e pontos sao da conta: nao resetam por nivel
  E.segundos=0; E.erros=0; E.achadas=0;
  E.restaurado=false;
 }
 montarGrade();
 pintarHud();
 // Entrada direta pra jogar (David, 27/12/2026): nada de painel
 // de regras/versiculo ao entrar no nivel - muita coisa pra ler.
 // Regras so no item Regras do Menu Cristao.
 comecarPartida();
}
function montarGrade(){
 var grade=document.getElementById('jo-grade');
 if(!grade) return;
 grade.innerHTML='';
 grade.style.gridTemplateColumns='repeat('+E.n+',1fr)';
 grade.style.gridTemplateRows='repeat('+E.n+',1fr)';
 E.casas=[];
 for(var r=0;r<E.n;r++){
  E.casas.push([]);
  for(var c=0;c<E.n;c++){
   (function(linha,coluna){
    var casa=el('button','jo-casa');
    casa.type='button';
    casa.style.background=CORES[E.regioes[linha][coluna]%CORES.length];
    casa.dataset.linha=linha;
    casa.dataset.coluna=coluna;
    casa.onclick=function(){ tocarCasa(linha,coluna); };
    grade.appendChild(casa);
    E.casas[linha].push(casa);
   })(r,c);
  }
 }
 pintarGrade();
}
function pintarCasa(r,c){
 var casa=E.casas[r]&&E.casas[r][c];
 if(!casa) return;
 var marca=E.marcas[r][c];
 casa.innerHTML='';
 casa.classList.remove('desmarcando');
 casa.classList.toggle('achada',marca===2);
 if(marca===1){
  casa.appendChild(el('span','jo-x','✕'));
  casa.setAttribute('aria-label',
   'Linha '+(r+1)+', coluna '+(c+1)+': marcado X. Toque 1 vez para desmarcar, ou 2 vezes seguidas para tentar pôr a ovelha');
 }else if(marca===2){
  casa.appendChild(el('span','jo-carinha','🐑'));
  casa.setAttribute('aria-label',
   'Linha '+(r+1)+', coluna '+(c+1)+': ovelha encontrada');
 }else if(marca===3){
  casa.appendChild(el('span','jo-x jo-x-leao','✕'));
  casa.setAttribute('aria-label',
   'Linha '+(r+1)+', coluna '+(c+1)+': já riscado com X, aqui não tem ovelha');
 }else if(marca===4){
  casa.appendChild(el('span','jo-x jo-x-erro','✕'));
  casa.setAttribute('aria-label',
   'Linha '+(r+1)+', coluna '+(c+1)+': errou aqui, X vermelho');
 }else{
  casa.setAttribute('aria-label',
   'Linha '+(r+1)+', coluna '+(c+1)+': toque 1 vez para marcar X, ou 2 vezes seguidas para tentar pôr a ovelha');
 }
}
function pintarGrade(){
 for(var r=0;r<E.n;r++)
  for(var c=0;c<E.n;c++) pintarCasa(r,c);
}
function colocarOvelha(r,c,porDica){
 // Só a ovelha aparece (pulinho + "Beeeee" no balir): nenhum X
 // automático em volta/linha/coluna/cor — quem risca é o
 // jogador. Vale igual pro poder da cabecinha 🐑.
 E.marcas[r][c]=2;
 E.achadas++;
 pintarGrade();
 pintarHud();
 balir();
 salvarSnapshot();
 if(E.achadas>=E.n) completarNivel();
}
function tentarOvelha(r,c){
 // Só chega aqui no toque 2x seguido: acertou, a ovelha
 // aparece; errou, perde vida + X vermelho + rugido.
 esquecerToquesCasa();
 if(E.solucao[r]===c){
  colocarOvelha(r,c,false);
  if(E&&E.modo==='jogando')
   mostrarFala('Beeeee! Achou uma ovelha perdida 🐑 ('+
    E.achadas+' de '+E.n+')',2000);
 }else{
  E.marcas[r][c]=4; // errou: fica X vermelho na casa
  E.erros++;
  E.vidas--;
  pintarCasa(r,c);
  pintarVidas(true); // cabecinha vai saindo
  pintarHud();
  rugir();
  var casaErro=E.casas[r][c];
  casaErro.classList.remove('treme');
  void casaErro.offsetWidth;
  casaErro.classList.add('treme');
  salvarSnapshot();
  if(E.vidas<=0) perderNivel();
  else mostrarFala('🦁 O leão rugiu! Não era aí. Restam '+
   E.vidas+(E.vidas===1?' vida':' vidas')+'.',2600);
 }
}
function tocarCasa(r,c){
 if(!E||E.modo!=='jogando') return;
 var agora=Date.now();
 // Tocou em outro quadrado: o toque simples anterior se
 // confirma (desmarca o X) e não conta como duplo neste.
 if(E.toquePendente&&(E.toquePendente.r!==r||E.toquePendente.c!==c))
  resolverToquePendente();
 else if(E.ultimoToqueCasa&&(E.ultimoToqueCasa.r!==r||
   E.ultimoToqueCasa.c!==c))
  E.ultimoToqueCasa=null;
 if(E.dicaArmada){
  resolverToquePendente();
  E.ultimoToqueCasa=null;
  var marca=E.marcas[r][c];
  // 💡 Lâmpada: clareia o quadrado selecionado pra ver o que
  // tem embaixo, sem pôr a ovelha nem marcar X.
  if(marca===2||marca===3||marca===4){
   mostrarFala('💡 Escolha um quadrado ainda escondido.',2200);
   return;
  }
  E.dicaArmada=false;
  E.poderes.dica--;
  salvarPoderesProgresso();
  var casaEspia=E.casas[r][c];
  var temOvelha=E.solucao[r]===c;
  casaEspia.innerHTML='';
  casaEspia.classList.add('espiando');
  casaEspia.appendChild(el('span','jo-espiada',temOvelha?'🐑':'💨'));
  tocarNotas(temOvelha?[784,988]:[440,392]);
  mostrarFala(temOvelha
   ?'💡 Clareou: tem uma ovelha aí embaixo! 🐑'
   :'💡 Clareou: aí embaixo não tem ovelha.',2600);
  pintarHud();
  agendar(function(){
   if(!E) return;
   casaEspia.classList.remove('espiando');
   pintarCasa(r,c);
  },1800);
  salvarSnapshot();
  return;
 }
 var marca=E.marcas[r][c];
 if(marca===2||marca===3||marca===4){
  // Ovelha achada, X do leão e X vermelho de erro: toque não
  // faz nada (erro não desmarca).
  E.ultimoToqueCasa=null;
  return;
 }
 if(marca===0){
  // Toque simples em quadrado vazio: marca X. Se o 2º toque
  // vier seguido neste mesmo quadrado, vira tentativa.
  E.marcas[r][c]=1;
  E.ultimoToqueCasa={r:r,c:c,quando:agora};
  pintarCasa(r,c);
  tocarNotas([520]);
  salvarSnapshot();
  return;
 }
 // marca===1: X meu. Só tenta abrir a ovelha no toque 2x
 // seguido — seja o 2º toque logo após marcar, seja o 2º toque
 // logo após tocar num X que já estava marcado. Toque simples
 // (depois de um tempo) só desmarca, sem perder vida.
 if(E.toquePendente&&E.toquePendente.r===r&&E.toquePendente.c===c){
  tentarOvelha(r,c);
  return;
 }
 if(E.ultimoToqueCasa&&E.ultimoToqueCasa.r===r&&
    E.ultimoToqueCasa.c===c&&
    agora-E.ultimoToqueCasa.quando<=JANELA_TOQUE_DUPLO){
  tentarOvelha(r,c);
  return;
 }
 E.ultimoToqueCasa=null;
 var pendente={r:r,c:c,quando:agora,timer:null};
 E.toquePendente=pendente;
 if(E.casas[r]&&E.casas[r][c])
  E.casas[r][c].classList.add('desmarcando');
 pendente.timer=agendar(function(){
  if(!E||E.toquePendente!==pendente) return;
  E.toquePendente=null;
  if(E.marcas[r]&&E.marcas[r][c]===1){
   E.marcas[r][c]=0;
   pintarCasa(r,c);
   tocarNotas([392]);
   salvarSnapshot();
  }
 },JANELA_TOQUE_DUPLO);
}
function usarDica(){
 // 💡 Lâmpada: arma o poder; o próximo quadrado tocado clareia
 // pra ver o que tem embaixo.
 if(!E||E.modo!=='jogando'||E.poderes.dica<=0) return;
 resolverToquePendente();
 E.ultimoToqueCasa=null;
 E.dicaArmada=!E.dicaArmada;
 var botao=document.getElementById('jo-dica');
 if(botao) botao.classList.toggle('armado',E.dicaArmada);
 mostrarFala(E.dicaArmada
  ?'💡 Toque num quadrado pra clarear e ver o que tem embaixo.'
  :'💡 Lâmpada guardada.',2600);
 tocarNotas(E.dicaArmada?[988]:[659]);
}
function usarLeao(){
 // 🦁 Poder do leão: risca 3 X onde não tem ovelha.
 if(!E||E.modo!=='jogando'||E.poderes.leao<=0) return;
 resolverToquePendente();
 E.ultimoToqueCasa=null;
 var candidatas=[];
 for(var r=0;r<E.n;r++)for(var c=0;c<E.n;c++)
  if(E.marcas[r][c]===0&&E.solucao[r]!==c) candidatas.push([r,c]);
 if(!candidatas.length){
  mostrarFala('🦁 O leão não achou casa nova pra riscar.',2200);
  return;
 }
 E.poderes.leao--;
 salvarPoderesProgresso();
 embaralhar(candidatas).slice(0,3).forEach(function(par){
  E.marcas[par[0]][par[1]]=3;
 });
 pintarGrade();
 pintarHud();
 rugir();
 mostrarFala('🦁 O leão riscou 3 X onde não tem ovelha!',2200);
 salvarSnapshot();
}
function usarOvelha(){
 // 🐑 Poder da cabecinha: desvenda uma ovelha perdida.
 if(!E||E.modo!=='jogando'||E.poderes.ovelha<=0) return;
 resolverToquePendente();
 E.ultimoToqueCasa=null;
 var faltando=[];
 for(var r=0;r<E.n;r++)
  if(E.marcas[r][E.solucao[r]]!==2) faltando.push(r);
 if(!faltando.length) return;
 E.poderes.ovelha--;
 salvarPoderesProgresso();
 var linha=faltando[Math.floor(Math.random()*faltando.length)];
 colocarOvelha(linha,E.solucao[linha],true);
 if(E.modo==='jogando')
  mostrarFala('🐑 A cabecinha desvendou uma ovelha perdida! Beeeee',2400);
 pintarHud();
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
function caixaPainel(cena,extra){
 recentrarTelaJogo();
 if(window.requestAnimationFrame)
  requestAnimationFrame(recentrarTelaJogo);
 var painel=document.getElementById('jo-painel');
 painel.innerHTML='';
 painel.className='jo-painel'+(cena?' jo-painel-cena':'')+
  (extra?' jo-painel-'+extra:'');
 painel.style.display='flex';
 var caixa=el('div','jo-caixa'+(cena?' jo-caixa-cena':'')+
  (extra?' jo-caixa-'+extra:''));
 painel.appendChild(caixa);
 return caixa;
}
function caixaCenaTexto(caixa){
 var texto=el('div','jo-cena-texto');
 caixa.appendChild(texto);
 return texto;
}
function fecharPainel(){
 recentrarTelaJogo();
 var painel=document.getElementById('jo-painel');
 if(painel){
  painel.style.display='none';
  painel.innerHTML='';
  painel.className='jo-painel';
 }
}
function linhaBotoes(caixa,botoes){
 var linha=el('div','jo-linha-botoes');
 botoes.forEach(function(b){
  var botao=el('button',b.classe,b.texto);
  botao.type='button';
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
 itens:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="13" height="15" rx="2"/><path d="M8 3h11a2 2 0 0 1 2 2v11"/></svg>',
 voltar:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>'
};
function itemMenuCristao(caixa,icone,texto,tipo,fn){
 var b=el('button','jo-menu-item'+(tipo?' '+tipo:''));
 b.type='button';
 b.innerHTML=ICONES_MENU_CRISTAO[icone]||'';
 b.appendChild(el('span','',texto));
 b.onclick=fn; caixa.appendChild(b);
 return b;
}
function caixaVersiculo(caixa,ref){
 var verso=el('div','jo-verso-box');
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
 if(menu) caixa.className+=' jo-menu-padrao';
 caixa.appendChild(el('h3','',titulo));
 caixa.appendChild(el('p','jo-historia',texto));
 if(ref) caixaVersiculo(caixa,ref);
 if(menu) botoes.forEach(function(b){
  itemMenuCristao(caixa,b.icone||'continuar',b.texto,b.tipo,b.fn);
 });
 else linhaBotoes(caixa,botoes);
}
function botaoAviso(voltarFn){
 return {texto:'Avise o criador',classe:'jo-vermelho',
  fn:function(){ abrirAvisoCriador(voltarFn); }};
}
function comecarPartida(){
 esquecerToquesCasa();
 fecharPainel();
 E.modo='jogando';
 pintarHud();
 iniciarRelogio();
 tocarMusica();
 salvarSnapshot();
}
function continuarDoPause(){
 fecharPainel();
 E.modo='jogando';
 pintarHud();
 iniciarRelogio();
 tocarMusica();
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
// Itens (David, 28/12/2026): poderes em galeria, mesmo
// caminho da intro solo, das regras e do Menu Cristao;
// tocar num item abre a bio com o efeito real dele.
var ITENS_OVELHADOKU=[
 {id:'dica',nome:'Dica',resumo:'Clareia um quadrado',
  qtd:'Começa com 3 · +3 a cada 10 níveis',
  icone:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 1 4 10c-.7.6-1 1.2-1 2H9c0-.8-.3-1.4-1-2a6 6 0 0 1 4-10z"/></svg>',
  texto:'Toque em Dica e depois num quadrado: ele clareia e mostra se tem uma ovelha escondida embaixo, sem pôr a ovelha nem marcar X. Gasta 1 dica ao clarear.'},
 {id:'leao',nome:'Leão',resumo:'Risca 3 X',
  qtd:'Começa com 3 · +3 a cada 10 níveis',
  icone:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="6"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/></svg>',
  texto:'O leão risca até 3 X em quadrados onde não tem ovelha, ajudando a fechar cores, linhas e colunas. Gasta 1 poder do leão.'},
 {id:'ovelha',nome:'Ovelha',resumo:'Desvenda uma ovelha',
  qtd:'Começa com 3 · +3 a cada 10 níveis',
  icone:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="10" r="4"/><circle cx="15" cy="10" r="4"/><circle cx="12" cy="14" r="5"/><path d="M9 19v2M15 19v2"/></svg>',
  texto:'A cabecinha desvenda uma ovelha perdida do nível e já coloca ela no quadrado certo. Gasta 1 poder da ovelha.'}
];
function preencherItens(caixa,fecharFn){
 caixa.innerHTML='';
 caixa.className='jo-caixa jo-menu-padrao';
 caixa.appendChild(el('p','jo-tag',TITULO.toUpperCase()));
 caixa.appendChild(el('h3','','Itens'));
 caixa.appendChild(el('p','jo-historia',
  'Os poderes do jogo. Toque num item pra ver o que ele faz.'));
 var grade=el('div','jo-itens-grade');
 ITENS_OVELHADOKU.forEach(function(item){
  var carta=el('button','jo-item-carta');
  carta.type='button';
  carta.innerHTML=item.icone;
  carta.appendChild(el('b','',item.nome));
  carta.appendChild(el('span','',item.resumo));
  carta.setAttribute('aria-label','Ver o que faz: '+item.nome);
  carta.onclick=function(){ preencherBioItem(caixa,item,fecharFn); };
  grade.appendChild(carta);
 });
 caixa.appendChild(grade);
 itemMenuCristao(caixa,'voltar','Fechar','',fecharFn);
}
function preencherBioItem(caixa,item,fecharFn){
 caixa.innerHTML='';
 caixa.className='jo-caixa jo-menu-padrao';
 caixa.appendChild(el('p','jo-tag','ITENS'));
 var icone=el('div','jo-item-bio-icone');
 icone.innerHTML=item.icone;
 caixa.appendChild(icone);
 caixa.appendChild(el('div','jo-item-bio-nome',item.nome));
 caixa.appendChild(el('p','jo-item-bio-qtd',item.qtd));
 caixa.appendChild(el('p','jo-historia',item.texto));
 itemMenuCristao(caixa,'voltar','Voltar aos itens','destaque',
  function(){ preencherItens(caixa,fecharFn); });
 itemMenuCristao(caixa,'sair','Fechar','',fecharFn);
}
function abrirItens(voltarFn){
 var caixa=caixaPainel();
 preencherItens(caixa,function(){
  if(voltarFn) voltarFn(); else fecharPainel();
 });
}
function abrirItensIntro(){
 // Intro solo mora no index, antes do jogo abrir: painel
 // proprio, sem depender da sessao/partida.
 injetarCss();
 var antigo=document.getElementById('jo-itens-intro');
 if(antigo) antigo.remove();
 var painel=el('div','jo-painel jo-itens-intro');
 painel.id='jo-itens-intro';
 painel.setAttribute('role','dialog');
 painel.setAttribute('aria-label','Itens do OvelhaDoku');
 var caixa=el('div','jo-caixa jo-menu-padrao');
 painel.appendChild(caixa);
 painel.onclick=function(ev){
  if(ev.target===painel) painel.remove();
 };
 document.body.appendChild(painel);
 preencherItens(caixa,function(){ painel.remove(); });
}
function abrirRegrasPause(){
 var caixa=caixaPainel();
 caixa.className+=' jo-menu-padrao';
 caixa.appendChild(el('h3','','Regras'));
 caixa.appendChild(el('p','jo-menu-sub',TITULO));
 caixa.appendChild(el('p','jo-menu-info','Nível '+E.nivel+' · Lucas 15:4-6'));
 caixa.appendChild(el('p','jo-historia',
  '1 ovelha por cor, linha e coluna, sem encostar em outra.'));
 caixa.appendChild(el('p','jo-historia',
  'Toque 1 vez: marca ou desmarca X. Toque 2 vezes: tenta a ovelha.'));
 itemMenuCristao(caixa,'itens','Itens','',
  function(){ abrirItens(function(){ abrirRegrasPause(); }); });
 itemMenuCristao(caixa,'voltar','Voltar','destaque',
  function(){ abrirPause(true); });
}
function abrirPause(preservar){
 resolverToquePendente();
 E.ultimoToqueCasa=null;
 if(!preservar){
  E.modoAntesPause=E.modo;
  pararRelogio();
  pararMusica();
 }
 E.modo='pause';
 salvarSnapshot();
 var caixa=caixaPainel();
 caixa.className+=' jo-menu-padrao';
 caixa.appendChild(el('h3','','Menu'));
 caixa.appendChild(el('p','jo-menu-sub',TITULO));
 caixa.appendChild(el('p','jo-menu-info','Nível '+E.nivel+' · Lucas 15:4-6'));
 caixa.appendChild(el('p','jo-menu-info',
  E.achadas+' de '+E.n+' ovelhas · '+E.vidas+' vidas · '+
  formatarTempo(E.segundos)));
 itemMenuCristao(caixa,'continuar','Continuar','destaque',
  function(){ continuarDoPause(); });
 itemMenuCristao(caixa,'regras','Regras','',
  function(){ abrirRegrasPause(); });
 itemMenuCristao(caixa,'itens','Itens','',
  function(){ abrirItens(function(){ abrirPause(true); }); });
 var louvor=botaoLouvorPause('',function(){ abrirPause(true); });
 itemMenuCristao(caixa,'louvor',louvor.texto,'',louvor.fn);
 itemMenuCristao(caixa,'salvar','Salvar','',function(){
  var p=obterProgresso();
  p.faseMaxima=Math.max(p.faseMaxima,E.nivel-1);
  salvarProgresso(p);
  salvarSnapshot();
  mostrarPainelSimples('Progresso salvo',
   'Sua jornada está guardada na sua conta: você continua do nível '+
   E.nivel+', exatamente onde estava.',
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
 var caixa=caixaPainel();
 caixa.className+=' jo-menu-padrao';
 caixa.appendChild(el('h3','','Avise o criador'));
 caixa.appendChild(el('p','jo-menu-sub',TITULO));
 caixa.appendChild(el('p','jo-menu-info',
  'Fase: '+TITULO+' — Nível '+E.nivel+' (Lucas 15:4-6)'));
 caixa.appendChild(el('p','',
  'Encontrou um problema neste nível? Escreva aqui que o criador do jogo recebe.'));
 var texto=document.createElement('textarea');
 texto.id='jo-aviso-texto'; texto.rows=4;
 texto.placeholder='Digite o problema aqui...';
 caixa.appendChild(texto);
 var enviar=itemMenuCristao(caixa,'avise','Enviar aviso','destaque',null);
 enviar.type='button';
 enviar.onclick=function(){
  var msg=texto.value.trim();
  if(!msg){ texto.focus(); return; }
  enviar.disabled=true; enviar.textContent='Enviando...';
  enviarAvisoCriador(msg,function(ok){
   mostrarPainelSimples(ok?'Aviso enviado ✓':'Aviso guardado',
    ok?'Obrigado! O criador vai ver o problema neste nível.'
      :'Sem conexão com o banco agora: o aviso ficou guardado neste aparelho e sobe depois.',
    [{texto:'Continuar',tipo:'destaque',fn:voltarFn}],null,true);
  });
 };
 itemMenuCristao(caixa,'voltar','Voltar','',voltarFn);
 try{ texto.focus(); }catch(e){}
}
function enviarAvisoCriador(msg,cb){
 var info={jogoId:JOGO_ID,jogoTitulo:TITULO,faseIndice:E.nivel-1,
  faseTitulo:'Nível '+E.nivel,referencia:'Lucas 15:4-6',mensagem:msg};
 if(E.callbacks.avisarCriador){
  try{
   var r=E.callbacks.avisarCriador(info);
   if(r&&r.then) r.then(function(ok){ cb(ok!==false); },function(){ cb(false); });
   else cb(r!==false);
  }catch(e){ cb(false); }
  return;
 }
 var conta=obterUsuario();
 var registro={fase:TITULO+' — Nível '+E.nivel,referencia:'Lucas 15:4-6',
  mensagem:msg,usuario:conta?(conta.usuario||conta.nome||''):'',
  criado_em:new Date().toISOString()};
 try{
  var fila=JSON.parse(localStorage.getItem('rc_avisos_criador')||'[]');
  fila.push(registro);
  localStorage.setItem('rc_avisos_criador',JSON.stringify(fila));
 }catch(e){}
 var cliente=obterSupabase();
 if(cliente&&conta&&conta.id){
  cliente.from('avisos_criador').insert({usuario_id:conta.id,
   fase:registro.fase,referencia:registro.referencia,mensagem:msg})
   .then(function(resp){ cb(!resp.error); },function(){ cb(false); });
 }else cb(false);
}

// ===== Fim de nível =====
function completarNivel(){
 esquecerToquesCasa();
 pararRelogio();
 pararMusica();
 var ultimo=E.nivel>=NIVEL_MAXIMO;
 var p=obterProgresso();
 // 1 tarefa = 1 ponto, toda vez que passar (rejogar vale).
 // Poderes +3 só ao chegar num nível múltiplo de 10 pela 1ª vez.
 var nivelNovo=!(p.concluiu>0)&&E.nivel>(p.faseMaxima||0);
 var ganhoPonto=1;
 E.ultimoGanhoPonto=ganhoPonto;
 p.tentativas=(p.tentativas||0)+1;
 if(E.erros===0) p.semErro=(p.semErro||0)+1;
 var ganhouPoderes=E.nivel%10===0&&nivelNovo;
 if(ganhouPoderes){
  E.poderes.dica+=3; E.poderes.leao+=3; E.poderes.ovelha+=3;
  E.poderesRev=(E.poderesRev||0)+1;
 }
 p.poderes={dica:E.poderes.dica,leao:E.poderes.leao,
  ovelha:E.poderes.ovelha};
 p.poderesRev=E.poderesRev||0;
 if(ultimo){
  p.concluiu=(p.concluiu||0)+1;
  p.faseMaxima=NIVEL_MAXIMO-1;
  limparSnapshotSeMeu();
 }else{
  p.faseMaxima=Math.max(p.faseMaxima||0,E.nivel);
  gravarSnapshot(E.nivel,null); // próximo nível (fase = nível atual)
 }
 p.pontos=(p.pontos||0)+1;
 E.pontos=p.pontos;
 pintarHud();
 salvarProgresso(p);
 tocarNotas([523,659,784,1047]);
 E.modo='painel';
 var caixa=caixaPainel(true,'final');
 caixa.className+=' jo-menu-padrao';
 var texto=caixaCenaTexto(caixa);
 texto.appendChild(el('p','jo-tag',
  TITULO.toUpperCase()+' · NÍVEL '+E.nivel+' DE '+NIVEL_MAXIMO));
 texto.appendChild(el('h3','',
  ultimo?'Todas as ovelhas achadas!':'Você achou todas!'));
 texto.appendChild(el('p','jo-historia',
  ultimo
   ?'Nível 9999 completo! Como o pastor da parábola, você procurou cada ovelha perdida — e o céu se alegra por cada uma que volta.'
   :'As '+E.n+' ovelhas perdidas foram encontradas.'));
 // Vitoria curta no tema unico (David, 27/12/2026): sem faixa de
 // placar detalhada, versiculo uma vez so e apenas Proximo e Sair.
 // Avise o criador continua no Menu Cristao.
 texto.appendChild(el('p','jo-ganho',
  '+1 ponto'+(ganhouPoderes?' · +3 de cada poder':'')));
 caixaVersiculo(texto,'Lucas 15:6');
 if(ultimo){
  itemMenuCristao(caixa,'continuar','Jogar de novo','destaque',
   function(){ prepararNivel(E.nivel,null); });
 }else{
  itemMenuCristao(caixa,'continuar','Próximo nível','destaque',
   function(){ prepararNivel(E.nivel+1,null); });
 }
 itemMenuCristao(caixa,'sair','Sair','sair',
  function(){ fecharInterno(true); });
}
function completarNivelPainelDeNovo(){
 // Volta do aviso sem somar progresso de novo: só o painel.
 E.modo='painel';
 var ultimo=E.nivel>=NIVEL_MAXIMO;
 var caixa=caixaPainel(true,'final');
 caixa.className+=' jo-menu-padrao';
 var texto=caixaCenaTexto(caixa);
 texto.appendChild(el('p','jo-tag',
  TITULO.toUpperCase()+' · NÍVEL '+E.nivel+' DE '+NIVEL_MAXIMO));
 texto.appendChild(el('h3','',
  ultimo?'Todas as ovelhas achadas!':'Você achou todas!'));
 caixaVersiculo(texto,'Lucas 15:6');
 if(ultimo){
  itemMenuCristao(caixa,'continuar','Jogar de novo','destaque',
   function(){ prepararNivel(E.nivel,null); });
 }else{
  itemMenuCristao(caixa,'continuar','Próximo nível','destaque',
   function(){ prepararNivel(E.nivel+1,null); });
 }
 itemMenuCristao(caixa,'sair','Sair','sair',
  function(){ fecharInterno(true); });
}
function perderNivel(){
 esquecerToquesCasa();
 pararRelogio();
 pararMusica();
 E.modo='painel';
 // Sem vidas: o snapshot volta para o começo deste nível.
 gravarSnapshot(E.nivel-1,null);
 var caixa=caixaPainel(true,'final');
 var texto=caixaCenaTexto(caixa);
 texto.appendChild(el('p','jo-tag',
  TITULO.toUpperCase()+' · NÍVEL '+E.nivel));
 texto.appendChild(el('h3','','O leão espantou o rebanho 🦁'));
 texto.appendChild(el('p','jo-historia',
  'As 3 cabecinhas de ovelha foram embora. Não desanime: '+
  'o bom Pastor não desiste de nenhuma.'));
 texto.appendChild(el('p','jo-objetivo',
  'Ovelhas achadas: '+E.achadas+' de '+E.n+
  ' · Tempo: '+formatarTempo(E.segundos)));
 caixaVersiculo(texto,'João 10:11');
 linhaBotoes(caixa,[
  {texto:'Tentar de novo',classe:'jo-azul',
   fn:function(){ prepararNivel(E.nivel,null); }},
  botaoAviso(function(){ perderNivelPainelDeNovo(); }),
  {texto:'Sair',classe:'jo-preto',
   fn:function(){ fecharInterno(true); }}
 ]);
}
function perderNivelPainelDeNovo(){
 E.modo='painel';
 var caixa=caixaPainel(true,'final');
 var texto=caixaCenaTexto(caixa);
 texto.appendChild(el('p','jo-tag',
  TITULO.toUpperCase()+' · NÍVEL '+E.nivel));
 texto.appendChild(el('h3','','O leão espantou o rebanho 🦁'));
 texto.appendChild(el('p','jo-historia',
  'Tente o nível de novo: o bom Pastor não desiste de nenhuma.'));
 caixaVersiculo(texto,'João 10:11');
 linhaBotoes(caixa,[
  {texto:'Tentar de novo',classe:'jo-azul',
   fn:function(){ prepararNivel(E.nivel,null); }},
  {texto:'Sair',classe:'jo-preto',
   fn:function(){ fecharInterno(true); }}
 ]);
}

window.iniciarJogoOvelhaDoku=iniciarJogoOvelhaDoku;
window.abrirItensOvelhaDoku=abrirItensIntro;
window.fecharJogoOvelhaDoku=function(){ fecharInterno(false); };
window.JOGO_OVELHADOKU_DADOS={
 id:JOGO_ID,titulo:TITULO,descricao:DESCRICAO,slogan:SLOGAN,
 nivelMaximo:NIVEL_MAXIMO,
 iniciar:iniciarJogoOvelhaDoku,
 fechar:function(){ fecharInterno(false); },
 estado:function(){ return E; },
 gerarPuzzle:gerarPuzzle,
 acharSolucoes:acharSolucoes,
 tamanhoDoNivel:tamanhoDoNivel
};
})();
