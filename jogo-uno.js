// ===== Uno de Jesus (jogo animado multiplayer) =====
// Desenho do David (2026-12-26): 2 a 4 jogadores, mesa um em
// cada lado; cores azul peixe, vermelha coracao, amarela
// anjinho e rosa ovelha (sem verde); carta branca da Pomba
// joga em cima de qualquer cor e escolhe a proxima; carta
// preta troca a cor e manda o proximo comprar +4; com 1 carta
// grita "JESUS!" (janela de 8s pra gritar; nao gritou = compra 2).
// Especiais do David, sem repeticao nas cores: cada cor tem
// 2 cartas especiais com poderes DIFERENTES (ocupam o lugar
// do 9 e do 10, sem numero): rosa troca de maos / da 1 do
// monte, vermelha Vida (rouba 1) / da 1 da mao, amarela
// Cobra +2 / espia a mao, azul Peixe na Rede (bloqueia) /
// volta o sentido. Mais branca Pomba, preta corvo +4, neutra
// Versiculo e roxa Satanas, 2 copias de cada.
// Baralho dele: 48 cartas = numeros 1 a 8 nas 4 cores (32)
// + especiais 16 (4 cores x 2 poderes + 4 x 2 copias).
// Comeca com 6 cartas cada um.
// Padroes declarados: mesma cor/numero/especial; coringa,
// neutra e roxa jogam em qualquer cor;
// sem carta compra 1 e pode jogar a comprada; +4 sem empilhar;
// vencer = +1 ponto no perfil. Salas padrao/criar/abertas/
// codigo/convidar (banner 10s)/Salao/microfone/chat em grupo e
// like-denuncia-bloqueio 24h igual aos outros multiplayer.
// API: window.iniciarJogoUno(container, callbacks) igual Stop.
// Progresso id 'uno': {faseMaxima, concluiu (vitorias),
// tentativas, pontos, pontosV3, gritos, likesRecebidos,
// ultimaPartidaPontuada}.
(function(){
'use strict';

var JOGO_ID='uno';
var TITULO='Uno de Jesus';
var DESCRICAO='Cartas coloridas da Bíblia: azul peixe, vermelha coração, amarela anjinho e rosa ovelha. Ficou com uma carta? Grita JESUS!';
var FINAL_REF='Filipenses 4:13';
var SLOGAN='Jogue a mesma cor ou o mesmo número. Ficou com 1 carta? Grita JESUS! ✝️';
var MIN_JOGADORES=2, MAX_JOGADORES=4, CARTAS_INICIAIS=6;
// Janela generosa pro grito (David: o tempo era curto demais).
var JANELA_GRITO_MS=8000;

var CORES=[
 {id:'azul',nome:'Azul',emoji:'🐠'},
 {id:'vermelha',nome:'Vermelha',emoji:'♥'},
 {id:'amarela',nome:'Amarela',emoji:'😇'},
 {id:'rosa',nome:'Rosa',emoji:'🐑'}
];
function corPorId(id){
 return CORES.filter(function(c){ return c.id===id; })[0]||null;
}
// ===== Cartas especiais do David (sem repetir poder) =====
// Especial colorida e so a cor com o desenho do especial,
// sem numero. coringa:true joga em qualquer cor;
// escolheCor:true abre a escolha da proxima cor;
// precisaAlvo:true pede um jogador antes de jogar.
var VERSICULOS_UNO=[
 {texto:'Tudo posso naquele que me fortalece.',ref:'Filipenses 4:13'},
 {texto:'Lâmpada para os meus pés é a tua palavra, e luz para o meu caminho.',ref:'Salmos 119:105'},
 {texto:'O Senhor é o meu pastor; nada me faltará.',ref:'Salmos 23:1'},
 {texto:'Vinde a mim, todos os que estais cansados e oprimidos, e eu vos aliviarei.',ref:'Mateus 11:28'},
 {texto:'Confia no Senhor de todo o teu coração.',ref:'Provérbios 3:5'},
 {texto:'Entrega o teu caminho ao Senhor; confia nele, e ele tudo fará.',ref:'Salmos 37:5'},
 {texto:'Deus é o nosso refúgio e fortaleza, socorro bem presente na angústia.',ref:'Salmos 46:1'},
 {texto:'Eu sou o bom pastor; o bom pastor dá a vida pelas ovelhas.',ref:'João 10:11'},
 {texto:'Alegrai-vos na esperança, sede pacientes na tribulação, perseverai na oração.',ref:'Romanos 12:12'},
 {texto:'O amor é paciente, o amor é bondoso.',ref:'1 Coríntios 13:4'},
 {texto:'Não temas, porque eu sou contigo; não te assombres, porque eu sou teu Deus.',ref:'Isaías 41:10'},
 {texto:'Sê forte e corajoso; não temas, nem te espantes, porque o Senhor, teu Deus, é contigo.',ref:'Josué 1:9'},
 {texto:'Assim brilhe a vossa luz diante dos homens.',ref:'Mateus 5:16'},
 {texto:'O meu socorro vem do Senhor, que fez o céu e a terra.',ref:'Salmos 121:2'},
 {texto:'Ele não está aqui; ressuscitou!',ref:'Mateus 28:6'},
 {texto:'As misericórdias do Senhor renovam-se cada manhã. Grande é a tua fidelidade.',ref:'Lamentações 3:23'}
];
var ESPECIAIS={
 pomba:{nome:'Pomba',curto:'Pomba',cor:'branca',emoji:'🕊️',rotulo:'🕊️',
  quantidade:2,efeito:'troca-cor',coringa:true,escolheCor:true,
  descricao:'Carta branca da Pomba: joga em cima de qualquer cor e escolhe a próxima cor.'},
 preta:{nome:'Corvo +4',curto:'Corvo +4',cor:'preta',emoji:'🐦‍⬛',rotulo:'+4',
  quantidade:2,efeito:'troca-cor-compra4',coringa:true,escolheCor:true,
  descricao:'Carta preta do corvo: além de trocar a cor, manda o próximo comprar +4 e perder a vez.'},
 rosa:{nome:'Troca de mãos',curto:'Troca mãos',cor:'rosa',emoji:'🐑',rotulo:'🔄',
  quantidade:1,efeito:'troca-maos',precisaAlvo:true,
  descricao:'Carta rosa da ovelha 🔄: escolha um jogador e troque a mão inteira com ele.'},
 'rosa-monte':{nome:'Presente do monte',curto:'Presente',cor:'rosa',emoji:'🎁',rotulo:'🎁',
  quantidade:1,efeito:'dar-do-monte',precisaAlvo:true,
  descricao:'Carta rosa do presente 🎁: escolha um jogador e dê 1 carta do monte pra ele.'},
 vermelha:{nome:'Vida',curto:'Vida',cor:'vermelha',emoji:'♥',rotulo:'Vida',
  quantidade:1,efeito:'vida',precisaAlvo:true,
  descricao:'Carta vermelha Vida: escolha um jogador e remova 1 carta dele, sem ver. Você decide ficar com ela ou devolver no monte.'},
 'vermelha-dar':{nome:'Dar uma carta',curto:'Dar carta',cor:'vermelha',emoji:'💝',rotulo:'Dar',
  quantidade:1,efeito:'dar-carta',precisaAlvo:true,precisaCartaDada:true,
  descricao:'Carta vermelha de dar 💝: escolha um jogador e dê 1 carta da sua mão pra ele. Se só restar 1 carta na sua mão, ela não pode ser dada: você compra 1 do monte.'},
 amarela:{nome:'Cobra +2',curto:'Cobra +2',cor:'amarela',emoji:'🐍',rotulo:'+2',
  quantidade:1,efeito:'cobra',
  descricao:'Carta amarela da Cobra: o próximo compra +2 e perde a vez.'},
 'amarela-espia':{nome:'Espia a mão',curto:'Espia',cor:'amarela',emoji:'👀',rotulo:'Espia',
  quantidade:1,efeito:'espia',precisaAlvo:true,
  descricao:'Carta amarela de espiar 👀: escolha um jogador e veja a mão dele, só você.'},
 azul:{nome:'Peixe na Rede',curto:'Rede',cor:'azul',emoji:'🐠',rotulo:'🕸️',
  quantidade:1,efeito:'rede',
  descricao:'Carta azul do Peixe na Rede: bloqueia o próximo jogador, que perde a vez.'},
 'azul-volta':{nome:'Volta o sentido',curto:'Volta',cor:'azul',emoji:'↩️',rotulo:'↩️',
  quantidade:1,efeito:'volta-sentido',
  descricao:'Carta azul de voltar ↩️: o sentido da mesa inverte. Com 2 jogadores, o próximo perde a vez e você joga de novo.'},
 versiculo:{nome:'Versículo',curto:'Versículo',cor:'neutra',emoji:'📖',rotulo:'📖',
  quantidade:2,efeito:'versiculo',coringa:true,
  descricao:'Carta neutra do Versículo: aparece um versículo para você ler, e a vez passa sem efeito. A cor da mesa continua a mesma.'},
 satanas:{nome:'Satanás +1',curto:'Satanás +1',cor:'roxa',emoji:'😈',rotulo:'+1',
  quantidade:2,efeito:'satanas',coringa:true,
  descricao:'Carta roxa do Satanás: todos os outros jogadores compram +1 carta. A cor da mesa continua a mesma.'}
};
// Grito pendente guarda o prazo: [{id,ate}]. Formato antigo
// (lista de ids, snapshot da v1.67) ganha janela nova inteira.
function listaPendenteGrito(partida){
 var bruto=partida.pendenteGrito;
 var lista=Array.isArray(bruto)?bruto:(bruto?[bruto]:[]);
 return lista.map(function(item){
  if(item&&typeof item==='object')
   return {id:String(item.id),ate:item.ate||0};
  return {id:String(item),ate:Date.now()+JANELA_GRITO_MS};
 }).filter(function(item){ return item.id; });
}
// Quem ficou com 1 carta por efeito alheio tambem pode (e
// deve) gritar JESUS!; bot grita quase sempre. A penalidade
// so cai depois da janela de 8s, mesmo se o proximo jogar
// rapido (David pediu mais segundos pra gritar).
function marcarUmCarta(partida,jogador){
 if(!jogador||jogador.mao.length!==1||jogador.gritou) return;
 if(jogador.bot&&Math.random()<0.85){ jogador.gritou=true; return; }
 jogador.gritou=false;
 var pendentes=listaPendenteGrito(partida);
 if(!pendentes.some(function(item){ return item.id===jogador.id; }))
  pendentes.push({id:jogador.id,ate:Date.now()+JANELA_GRITO_MS});
 partida.pendenteGrito=pendentes;
}
// Ninguem vence por efeito dos outros: zerou a mao sem jogar
// a ultima carta, compra 1 e o jogo segue.
function naoZeraPorEfeito(partida,jogador,ctx){
 if(jogador&&jogador.mao.length===0){
  comprarCartas(partida,jogador,1);
  ctx.avisoExtra=(ctx.avisoExtra?ctx.avisoExtra+' ':'')+
   jogador.nome+' ficou sem carta e comprou 1 do monte.';
 }
 marcarUmCarta(partida,jogador);
}
// Recebeu carta e saiu do 1: nao esta mais em JESUS.
function saiuDoUm(partida,jogador){
 if(!jogador||jogador.mao.length<=1) return;
 jogador.gritou=false;
 partida.pendenteGrito=listaPendenteGrito(partida).filter(
  function(item){ return item.id!==jogador.id; });
}
// Efeitos: ctx {partida,jogador,corEscolhida,alvoId,cartaDadaId}
// e devolvem {avanco:n} e/ou
// {pendente:'vida'|'versiculo'|'espia'}.
var EFEITOS_ESPECIAIS={
 'troca-cor':function(ctx){
  ctx.partida.corAtual=ctx.corEscolhida;
  return {avanco:1};
 },
 'troca-cor-compra4':function(ctx){
  ctx.partida.corAtual=ctx.corEscolhida;
  var vitima=jogadorNaPosicao(ctx.partida,1);
  comprarCartas(ctx.partida,vitima,4);
  ctx.avisoExtra='🐦‍⬛ '+vitima.nome+' comprou 4 cartas e perdeu a vez!';
  return {avanco:2};
 },
 'troca-maos':function(ctx){
  var alvo=jogadorPartida(ctx.alvoId);
  var minha=ctx.jogador.mao;
  ctx.jogador.mao=alvo.mao;
  alvo.mao=minha;
  if(ctx.jogador.mao.length>1) ctx.jogador.gritou=false;
  if(alvo.mao.length>1) alvo.gritou=false;
  ctx.avisoExtra='🐑 '+ctx.jogador.nome+' trocou a mão inteira com '+alvo.nome+'!';
  naoZeraPorEfeito(ctx.partida,alvo,ctx);
  return {avanco:1};
 },
 'vida':function(ctx){
  var alvo=jogadorPartida(ctx.alvoId);
  var indice=Math.floor(Math.random()*alvo.mao.length);
  var removida=alvo.mao.splice(indice,1)[0];
  ctx.partida.pendenteVida={de:ctx.jogador.id,alvoId:alvo.id,
   carta:removida,
   botEm:ctx.jogador.bot?Date.now()+1000:0};
  ctx.avisoExtra='♥ '+ctx.jogador.nome+' removeu 1 carta de '+alvo.nome+'...';
  naoZeraPorEfeito(ctx.partida,alvo,ctx);
  return {avanco:1,pendente:'vida'};
 },
 'cobra':function(ctx){
  var vitima=jogadorNaPosicao(ctx.partida,1);
  comprarCartas(ctx.partida,vitima,2);
  ctx.avisoExtra='🐍 A Cobra pegou '+vitima.nome+': comprou +2 e perdeu a vez!';
  return {avanco:2};
 },
 'rede':function(ctx){
  var vitima=jogadorNaPosicao(ctx.partida,1);
  ctx.avisoExtra='🕸️ '+vitima.nome+' caiu na rede e perdeu a vez!';
  return {avanco:2};
 },
 'dar-do-monte':function(ctx){
  var alvo=jogadorPartida(ctx.alvoId);
  comprarCartas(ctx.partida,alvo,1);
  saiuDoUm(ctx.partida,alvo);
  ctx.avisoExtra='🎁 '+ctx.jogador.nome+' deu 1 carta do monte pra '+alvo.nome+'!';
  return {avanco:1};
 },
 'dar-carta':function(ctx){
  // so restou 1 carta alem da especial jogada: ela nao pode
  // ser dada (ninguem zera a mao dando carta); compra 1.
  if(ctx.jogador.mao.length<=1){
   comprarCartas(ctx.partida,ctx.jogador,1);
   ctx.avisoExtra='💝 '+ctx.jogador.nome+' só tinha 1 carta e comprou 1 do monte.';
   return {avanco:1};
  }
  var alvo=jogadorPartida(ctx.alvoId);
  var indice=-1;
  ctx.jogador.mao.forEach(function(c,i){
   if(c.id===ctx.cartaDadaId) indice=i; });
  var dada=ctx.jogador.mao.splice(indice,1)[0];
  alvo.mao.push(dada);
  saiuDoUm(ctx.partida,alvo);
  ctx.avisoExtra='💝 '+ctx.jogador.nome+' deu 1 carta da mão pra '+alvo.nome+'!';
  return {avanco:1};
 },
 'espia':function(ctx){
  var alvo=jogadorPartida(ctx.alvoId);
  ctx.partida.pendenteEspia={de:ctx.jogador.id,alvoId:alvo.id,
   alvoNome:alvo.nome,cartas:alvo.mao.slice(),
   botEm:ctx.jogador.bot?Date.now()+1000:0};
  ctx.avisoExtra='👀 '+ctx.jogador.nome+' está espiando a mão de '+alvo.nome+'...';
  return {avanco:1,pendente:'espia'};
 },
 'volta-sentido':function(ctx){
  ctx.partida.sentido*=-1;
  if(ctx.partida.jogadores.length===2){
   ctx.avisoExtra='↩️ '+ctx.jogador.nome+' voltou o sentido: o próximo perdeu a vez e joga de novo!';
   return {avanco:2};
  }
  ctx.avisoExtra='↩️ '+ctx.jogador.nome+' voltou o sentido da mesa!';
  return {avanco:1};
 },
 'versiculo':function(ctx){
  var usados=ctx.partida.versiculosUsados||[];
  var livres=VERSICULOS_UNO.map(function(v,i){ return i; })
   .filter(function(i){ return usados.indexOf(i)<0; });
  if(!livres.length){ usados=[]; livres=VERSICULOS_UNO.map(function(v,i){ return i; }); }
  var indice=escolher(livres);
  usados.push(indice);
  ctx.partida.versiculosUsados=usados;
  var v=VERSICULOS_UNO[indice];
  ctx.partida.pendenteVersiculo={de:ctx.jogador.id,
   texto:v.texto,ref:v.ref,
   botEm:ctx.jogador.bot?Date.now()+1000:0};
  ctx.avisoExtra='📖 '+ctx.jogador.nome+' tirou a carta do Versículo.';
  return {avanco:1,pendente:'versiculo'};
 },
 'satanas':function(ctx){
  ctx.partida.jogadores.forEach(function(j){
   if(j.id!==ctx.jogador.id) comprarCartas(ctx.partida,j,1);
  });
  ctx.avisoExtra='😈 Satanás! Todos os outros compraram +1 carta!';
  return {avanco:1};
 }
};

var BOTS=[
 {nome:'Maria',emoji:'🌸'},{nome:'João',emoji:'🐟'},
 {nome:'Ana',emoji:'🕊️'},{nome:'Lucas',emoji:'📜'},
 {nome:'Sara',emoji:'⭐'},{nome:'Tiago',emoji:'⚓'},
 {nome:'Lídia',emoji:'🧵'},{nome:'Elias',emoji:'🔥'}
];
var EMOJIS_JOGADOR=['😀','😎','🤠','🥸'];
var SALAS_PADRAO=[
 {codigo:'PADRAO1',nome:'Sala Belém',emoji:'⭐'},
 {codigo:'PADRAO2',nome:'Sala Nazaré',emoji:'🏠'},
 {codigo:'PADRAO3',nome:'Sala Jerusalém',emoji:'🕊️'},
 {codigo:'PADRAO4',nome:'Sala Betânia',emoji:'🌿'}
];
var FRASES_BOT=[
 'Essa cor não me ajuda 😄','Quase lá, gente! 🙏',
 'Quem tem a Pomba aí? 🕊️','Boa jogada!',
 'Minha mão tá pesada hoje 😅','JESUS! ✝️',
 'Glória a Deus por esse jogo 🙌','Pensando, pensando... 🤔',
 'Não vale espiar minha carta, hein 😄','Que mesa boa!'
];
var E=null;
var seqCarta=0;
function novaCarta(cor,tipo,valor,especial){
 seqCarta++;
 return {id:'c'+seqCarta+'-'+Math.floor(Math.random()*1e6),
  cor:cor,tipo:tipo,valor:(valor===undefined?null:valor),
  especial:especial||null};
}
function montarBaralho(){
 var baralho=[];
 CORES.forEach(function(cor){
  for(var n=1;n<=8;n++)
   baralho.push(novaCarta(cor.id,'numero',n));
 });
 Object.keys(ESPECIAIS).forEach(function(chave){
  var esp=ESPECIAIS[chave];
  for(var i=0;i<(esp.quantidade||1);i++)
   baralho.push(novaCarta(esp.cor,'especial',null,chave));
 });
 return embaralhar(baralho);
}
function topoDescarte(partida){
 return partida.descarte[partida.descarte.length-1]||null;
}
function podeJogar(carta,partida){
 if(!carta||!partida) return false;
 var esp=carta.especial?ESPECIAIS[carta.especial]:null;
 if(esp&&esp.coringa) return true;
 if(carta.cor===partida.corAtual) return true;
 var topo=topoDescarte(partida);
 if(!topo) return true;
 if(carta.tipo==='numero'&&topo.tipo==='numero'&&
    carta.valor===topo.valor) return true;
 if(carta.tipo==='especial'&&topo.tipo==='especial'&&
    carta.especial===topo.especial) return true;
 return false;
}
function jogadorNaPosicao(partida,passos){
 var n=partida.jogadores.length;
 var idx=((partida.vez+partida.sentido*passos)%n+n)%n;
 return partida.jogadores[idx];
}
function comprarCartas(partida,jogador,quantidade){
 var compradas=[];
 for(var i=0;i<quantidade;i++){
  if(!partida.monte.length){
   if(partida.descarte.length<=1) break;
   var topo=partida.descarte.pop();
   partida.monte=embaralhar(partida.descarte);
   partida.descarte=[topo];
  }
  var carta=partida.monte.pop();
  jogador.mao.push(carta);
  compradas.push(carta);
 }
 if(jogador.mao.length>1){
  jogador.gritou=false;
  partida.pendenteGrito=listaPendenteGrito(partida).filter(
   function(item){ return item.id!==jogador.id; });
 }
 return compradas;
}

function el(tag,classe,texto){
 var e=document.createElement(tag);
 if(classe) e.className=classe;
 if(texto!==undefined) e.textContent=texto;
 return e;
}
function embaralhar(lista){
 var a=lista.slice();
 for(var i=a.length-1;i>0;i--){
  var j=Math.floor(Math.random()*(i+1));
  var t=a[i]; a[i]=a[j]; a[j]=t;
 }
 return a;
}
function escolher(lista){ return lista[Math.floor(Math.random()*lista.length)]; }
function normalizar(texto){
 return String(texto||'').toLowerCase()
  .normalize('NFD').replace(/[\u0300-\u036f]/g,'')
  .replace(/[^a-z0-9]/g,'').trim();
}
function contemOfensa(texto){
 if(typeof contemPalavrao==='function'){
  try{ return !!contemPalavrao(texto); }catch(e){}
 }
 var limpo=' '+normalizar(texto)+' ';
 return ['porra','caralho','merda','puta','foda','buceta',
  'cacete','babaca','otario','vagabunda','piranha']
  .some(function(p){ return limpo.indexOf(p)>=0; });
}

var CSS_UNO=[
'.juno-tela{position:fixed;inset:0;z-index:999;overflow:hidden;overscroll-behavior:none;touch-action:manipulation;display:flex;flex-direction:column;font-family:Poppins,Noto Color Emoji,Segoe UI Emoji,Apple Color Emoji,Arial,sans-serif;background:linear-gradient(180deg,#123a6d,#1b5fae);color:#fff}',
'.juno-tela button,.juno-tela input,.juno-tela textarea{font-family:inherit;font-weight:600;touch-action:manipulation}',
'.juno-topo{display:flex;align-items:center;gap:8px;padding:10px 12px;flex:none}',
'.juno-titulo{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.2}',
'.juno-titulo b{font-size:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.juno-subtitulo{font-size:11.5px;opacity:.85;font-weight:700}',
'.juno-btn-redondo{width:44px;height:44px;flex:none;border-radius:50%;border:2px solid rgba(255,255,255,.7);background:rgba(255,255,255,.94);color:#123a6d;font-size:17px;cursor:pointer;line-height:1}',
'.juno-btn-redondo.juno-mic-ligado{background:#2e8a4f;color:#fff;border-color:#bff0cf}',
'.juno-corpo{flex:1;min-height:0;display:flex;flex-direction:column;overflow:auto;overscroll-behavior:contain;padding:4px 12px 16px;box-sizing:border-box;-webkit-overflow-scrolling:touch}',
'.juno-cartao{background:rgba(255,255,255,.97);color:#173a5e;border-radius:18px;padding:16px;max-width:620px;margin:8px auto;box-shadow:0 8px 20px rgba(4,25,50,.35);box-sizing:border-box;overflow-wrap:break-word}',
'.juno-cartao h3{margin:2px 0 8px;font-size:19px;color:#123a6d}',
'.juno-tag{letter-spacing:2px;font-size:11.5px;font-weight:800;color:#1b5fae;margin:0}',
'.juno-texto{font-size:14.5px;line-height:1.55}',
'.juno-objetivo{font-size:13.5px;color:#b45f06;font-weight:bold;line-height:1.5}',
'.juno-slogan{font-size:15px;line-height:1.5;font-weight:700;color:#123a6d}',
'.juno-slogan-topo{max-width:620px;margin:2px auto 8px;text-align:center;font-weight:700;font-size:13.5px;line-height:1.45}',
'.juno-linha-botoes{display:flex;gap:10px;flex-wrap:wrap;margin-top:14px}',
'.juno-linha-botoes button{flex:1;min-width:min(140px,100%);border:0;border-radius:12px;padding:15px 16px;font-size:15px;font-weight:bold;cursor:pointer;color:#fff;overflow-wrap:break-word;white-space:normal}',
'.juno-azul{background:#1a73c9}.juno-vermelho{background:#c92b3a}.juno-amarelo{background:#f6c453;color:#5c3405!important}.juno-preto{background:#111}.juno-verde{background:#2e8a4f}.juno-cinza{background:#5b6b7c}',
'.juno-linha-botoes button:disabled{opacity:.55;cursor:default}',
'.juno-chips{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}',
'.juno-chip{border:2px solid #bcd3ee;background:#eef4fb;color:#123a6d;border-radius:999px;padding:9px 16px;font-size:14px;cursor:pointer}',
'.juno-chip.ativo{background:#1b5fae;color:#fff;border-color:#1b5fae}',
'.juno-codigo{font-size:32px;font-weight:800;letter-spacing:6px;text-align:center;color:#123a6d;background:#eef4fb;border:2px dashed #7fb0e0;border-radius:16px;padding:12px;margin:10px 0}',
'.juno-entrada-codigo{flex:1;min-width:0;box-sizing:border-box;text-align:center;font-size:20px;letter-spacing:5px;text-transform:uppercase;border:2px solid #bcd3ee;border-radius:14px;padding:13px}',
'.juno-codigo-linha{display:flex;gap:10px;margin-top:12px}',
'.juno-codigo-linha button{border:0;border-radius:14px;padding:13px 16px;font-size:14.5px;font-weight:800;cursor:pointer}',
'.juno-pesquisar-painel{margin-top:4px}',
'.juno-linha-botoes button.juno-jogar-grande{padding:18px 16px;font-size:19px;border-radius:14px}',
'.juno-tela:has(.juno-sala-padrao-wrap) .juno-topo{display:none}',
'.juno-sala-padrao-wrap{max-width:620px;width:100%;margin:0 auto;box-sizing:border-box}',
'.juno-sala-topo{display:flex;align-items:center;gap:10px;padding:8px 2px 2px}',
'.juno-sala-btn{width:46px;height:46px;flex:none;border-radius:50%;border:0;background:rgba(255,255,255,.96);color:#0b2f52;font-size:22px;font-weight:900;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.25);line-height:1}',
'.juno-sala-titulo{flex:1;min-width:0;text-align:center;line-height:1.2}',
'.juno-sala-titulo b{display:block;font-size:21px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.juno-sala-slogan{display:block;font-size:12px;font-weight:700;opacity:.92;margin-top:2px}',
'.juno-sala-pill{display:flex;justify-content:center;margin:8px auto 2px}',
'.juno-sala-pill span{background:rgba(255,255,255,.92);color:#0b2f52;border-radius:999px;padding:7px 16px;font-size:13.5px;font-weight:800;box-shadow:0 3px 10px rgba(0,0,0,.2);max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.juno-tela .juno-corpo .juno-mesa-redonda{position:relative;width:min(94vw,440px);aspect-ratio:1;margin:14px auto 8px;border-radius:50%;background:radial-gradient(circle at 50% 42%,#124a82 0,#0b2f52 72%);border:6px solid #d4af37;box-shadow:inset 0 0 0 3px rgba(255,255,255,.35),inset 0 18px 34px rgba(0,0,0,.35),0 12px 28px rgba(0,0,0,.35);display:block}',
'.juno-mesa-redonda .juno-coluna-assentos{display:contents}',
'.juno-tela .juno-corpo .juno-mesa-redonda .juno-centro-mesa{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:36%;aspect-ratio:1;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(246,196,83,.65);display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:46px;line-height:1.1;color:#fff;min-width:0;padding:0}',
'.juno-mesa-redonda .juno-centro-mesa span{font-size:11px;font-weight:900;letter-spacing:3px;color:#ffd54f}',
'.juno-tela .juno-corpo .juno-mesa-redonda .juno-assento{position:absolute;transform:translate(-50%,-50%);width:82px;background:transparent;border:0;color:#fff;padding:2px;text-align:center;cursor:pointer;box-shadow:none}',
'.juno-mesa-redonda .juno-assento:disabled{opacity:1;cursor:default}',
'.juno-mesa-redonda .juno-avatar{width:58px;height:58px;font-size:28px;border:3px solid #fff;box-shadow:0 5px 14px rgba(0,0,0,.35)}',
'.juno-mesa-redonda .juno-assento.vazio .juno-avatar{background:rgba(255,255,255,.16);border:2px dashed rgba(255,255,255,.85);color:#fff;font-size:30px;font-weight:900;box-shadow:none}',
'.juno-mesa-redonda .juno-assento.meu .juno-avatar{border-color:#f6c453;box-shadow:0 0 0 3px rgba(246,196,83,.8)}',
'.juno-mesa-redonda .juno-nome{color:#fff;font-size:12.5px;font-weight:800;text-shadow:0 1px 5px rgba(0,0,0,.65);max-width:82px;margin:3px auto 0}',
'.juno-assento-status{display:inline-block;margin-top:2px;border-radius:999px;padding:2px 10px;font-size:11px;font-weight:900;background:rgba(255,255,255,.88);color:#0b2f52}',
'.juno-assento-status.pronto{background:#22b573;color:#fff}',
'.juno-assento-status.fechado{background:rgba(0,0,0,.45);color:#fff}',
'.juno-sala-acoes{max-width:620px;margin:8px auto;width:100%;box-sizing:border-box}',
'.juno-sala-dupla{display:flex;gap:10px}',
'.juno-sala-dupla button{flex:1;min-width:0;border:0;border-radius:14px;padding:15px 10px;background:rgba(255,255,255,.96);color:#0b2f52;font-size:15px;font-weight:900;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.22);overflow-wrap:break-word}',
'.juno-sala-dupla button.ativo{background:#d9f2e3;box-shadow:inset 0 0 0 2px #22b573}',
'.juno-sala-dupla button:disabled{opacity:.65;cursor:default}',
'.juno-iniciar-grande{display:block;width:100%;border:0;border-radius:16px;padding:19px 14px;margin-top:12px;background:linear-gradient(180deg,#ffd54f,#f2a81d);color:#5c3405;font-size:20px;font-weight:900;cursor:pointer;box-shadow:0 8px 20px rgba(0,0,0,.3)}',
'.juno-iniciar-grande:disabled{opacity:.65;cursor:default}',
'.juno-chat-sala{background:rgba(255,255,255,.97);color:#173a5e;border-radius:18px;padding:13px 14px;margin-top:12px;box-shadow:0 8px 20px rgba(0,0,0,.28);box-sizing:border-box}',
'.juno-chat-sala h4{margin:0 0 8px;font-size:15px;color:#0b2f52}',
'.juno-chat-sala-msgs{display:flex;flex-direction:column;gap:6px;max-height:132px;overflow:auto;-webkit-overflow-scrolling:touch}',
'.juno-chat-sala-msg{background:#eef4fb;border-radius:12px;padding:7px 11px;font-size:13.5px;line-height:1.4;overflow-wrap:break-word;align-self:flex-start;max-width:92%}',
'.juno-chat-sala-msg.minha{background:#fff3cf;align-self:flex-end}',
'.juno-chat-sala-msg b{color:#124a82}',
'.juno-chat-sala-vazio{font-size:13px;font-weight:700;color:#5b6b7f;text-align:center;padding:4px}',
'.juno-chat-sala-barra{display:flex;gap:8px;align-items:center;margin-top:10px}',
'.juno-chat-sala-barra input{flex:1;min-width:0;box-sizing:border-box;border:1px solid #cfd9e6;border-radius:999px;padding:12px 15px;font-size:16px;outline:0}',
'.juno-chat-sala-enviar{width:46px;height:46px;flex:none;border:0;border-radius:50%;background:#124a82;color:#fff;font-size:17px;font-weight:900;cursor:pointer}',
'.juno-chat-sala-mic{width:46px;height:46px;flex:none;border:1px solid #cfd9e6;border-radius:50%;background:#fff;font-size:19px;cursor:pointer;line-height:1}',
'.juno-chat-sala-aviso{font-size:12.5px;font-weight:800;color:#c92b3a;margin-top:7px}',
'.juno-sala-info{text-align:center;font-size:13px;font-weight:800;margin:8px 4px 0;text-shadow:0 1px 5px rgba(0,0,0,.45)}',
'.juno-sala-codigo{font-size:30px;font-weight:900;letter-spacing:6px;text-align:center;background:rgba(255,255,255,.94);color:#0b2f52;border:2px dashed #d4af37;border-radius:16px;padding:10px;margin:10px auto 0;max-width:320px}',
'.juno-sala-tamanho{display:flex;gap:7px;flex-wrap:wrap;justify-content:center;margin-top:10px}',
'.juno-sala-sair{display:block;margin:12px auto 2px;border:0;background:none;color:#fff;font-size:14px;font-weight:800;text-decoration:underline;cursor:pointer;padding:8px}',
'.juno-mesa-redonda .juno-assento[data-assento="1"]{left:18%;top:18%}',
'.juno-mesa-redonda .juno-assento[data-assento="2"]{left:18%;top:82%}',
'.juno-mesa-redonda .juno-assento[data-assento="3"]{left:82%;top:18%}',
'.juno-mesa-redonda .juno-assento[data-assento="4"]{left:82%;top:82%}',
'.juno-mesa-jogo{display:grid;grid-template-columns:78px 1fr 78px;grid-template-rows:auto auto 1fr auto auto auto auto;align-items:center}',
'.juno-mesa-jogo .juno-linha-topo{grid-column:1/-1;grid-row:1}',
'.juno-oponentes{display:contents}',
'.juno-oponente{padding:2px 0}',
'.juno-oponentes.q1 .juno-oponente:nth-child(1){grid-column:2;grid-row:2}',
'.juno-oponentes.q2 .juno-oponente:nth-child(1){grid-column:1;grid-row:3}',
'.juno-oponentes.q2 .juno-oponente:nth-child(2){grid-column:3;grid-row:3}',
'.juno-oponentes.q3 .juno-oponente:nth-child(1){grid-column:1;grid-row:3}',
'.juno-oponentes.q3 .juno-oponente:nth-child(2){grid-column:2;grid-row:2}',
'.juno-oponentes.q3 .juno-oponente:nth-child(3){grid-column:3;grid-row:3}',
'.juno-mesa-jogo .juno-centro{grid-column:2;grid-row:3;width:min(64vw,310px);aspect-ratio:1;margin:4px auto;border-radius:50%;border:5px solid #d4af37;padding:8px}',
'.juno-mesa-jogo .juno-aviso{grid-column:1/-1}',
'.juno-mesa-jogo .juno-mao{grid-column:1/-1}',
'.juno-mesa-jogo .juno-acoes{grid-column:1/-1}',
'.juno-oponente .juno-avatar{width:50px;height:50px;font-size:24px;border-color:#fff}',
'.juno-oponente.vez .juno-avatar{border-color:#f6c453}',
'.juno-carta .juno-carta-oval{position:absolute;left:50%;top:50%;width:78%;height:66%;transform:translate(-50%,-50%) rotate(-18deg);background:rgba(255,255,255,.92);border-radius:50%;pointer-events:none}',
'.juno-carta .juno-carta-valor{position:relative;z-index:2;color:#173a5e;text-shadow:none}',
'.juno-carta .juno-carta-simbolo{position:relative;z-index:2}',
'.juno-cor-amarela .juno-carta-valor{color:#8a5a00}',
'.juno-verso-rede{font-size:11px;font-weight:900;letter-spacing:.4px}',
'.juno-salas-padrao{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0 4px}',
'.juno-sala-padrao{border:2px solid #bcd3ee;background:linear-gradient(160deg,#ffffff,#eef4fb);color:#123a6d;border-radius:16px;padding:14px 10px;cursor:pointer;text-align:center;overflow-wrap:break-word}',
'.juno-sala-padrao:active{transform:scale(.98)}',
'.juno-sala-emoji{display:block;font-size:28px;line-height:1.15}',
'.juno-sala-nome{display:block;font-size:15px;font-weight:800;margin-top:4px}',
'.juno-sala-dentro{display:block;font-size:12.5px;font-weight:700;color:#1b5fae;margin-top:3px}',
'.juno-sala-entrar{display:inline-block;margin-top:8px;background:#2e8a4f;color:#fff;border-radius:999px;padding:6px 16px;font-size:14px;font-weight:800}',
'.juno-salas-abertas{display:flex;flex-direction:column;gap:9px;margin-top:10px}',
'.juno-sala-aberta{display:flex;align-items:center;gap:10px;width:100%;box-sizing:border-box;border:2px solid #bcd3ee;background:#eef4fb;color:#123a6d;border-radius:14px;padding:12px;cursor:pointer;text-align:left;overflow-wrap:break-word}',
'.juno-sala-aberta .juno-cresce{flex:1;min-width:0;display:flex;flex-direction:column}',
'.juno-sala-aberta .juno-cresce span{font-size:12.5px;font-weight:700;color:#1b5fae}',
'.juno-mesa{display:flex;gap:8px;max-width:620px;margin:8px auto;align-items:stretch}',
'.juno-coluna-assentos{flex:1;display:flex;flex-direction:column;gap:8px;min-width:0}',
'.juno-centro-mesa{flex:none;width:64px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:30px;background:rgba(255,255,255,.14);border:2px dashed rgba(255,255,255,.45);border-radius:18px}',
'.juno-centro-mesa span{font-size:10px;font-weight:800;letter-spacing:2px}',
'.juno-assento{border:2px solid rgba(255,255,255,.5);background:rgba(255,255,255,.94);color:#123a6d;border-radius:14px;padding:8px 4px;cursor:pointer;text-align:center;min-width:0}',
'.juno-assento.vazio{background:rgba(255,255,255,.16);color:#fff;border-style:dashed}',
'.juno-assento.meu{border-color:#f6c453;box-shadow:0 0 0 3px rgba(246,196,83,.65)}',
'.juno-assento:disabled{opacity:.75;cursor:default}',
'.juno-avatar{position:relative;width:46px;height:46px;margin:0 auto;border-radius:50%;background:linear-gradient(160deg,#fff,#dbeafe);border:3px solid rgba(255,255,255,.9);display:flex;align-items:center;justify-content:center;font-size:22px}',
'.juno-num{position:absolute;top:-5px;left:-5px;background:#123a6d;color:#fff;border:2px solid #fff;border-radius:50%;width:20px;height:20px;font-size:11px;font-weight:800;display:flex;align-items:center;justify-content:center}',
'.juno-nome{font-size:11.5px;font-weight:700;margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.juno-bots-rotulo{font-weight:800;font-size:14px;margin:14px 0 2px;color:#123a6d}',
// Partida: uma tela so, sem rolar.
'.juno-partida{flex:1;min-height:0;display:flex;flex-direction:column;padding:0 10px;box-sizing:border-box;max-width:620px;width:100%;margin:0 auto}',
'.juno-linha-topo{display:flex;align-items:center;gap:6px;padding:8px 0;flex:none;font-size:12.5px;font-weight:800}',
'.juno-pill{background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.4);border-radius:999px;padding:5px 10px;white-space:nowrap}',
'.juno-letra-selo{background:#f6c453;color:#5c3405;border-radius:50%;width:32px;height:32px;flex:none;display:flex;align-items:center;justify-content:center;font-size:17px;font-weight:900}',
'.juno-menu-btn{margin-left:auto;width:44px;height:44px;flex:none;border-radius:50%;border:1px solid rgba(20,30,45,.14);background:rgba(255,255,255,.97);color:#14181f;font-size:19px;font-weight:900;cursor:pointer;line-height:1;box-shadow:0 4px 16px rgba(0,0,0,.22)}',
'.juno-roleta-caixa{flex:none;display:flex;flex-direction:column;align-items:center;gap:6px;padding:8px 0 2px}',
'.juno-roleta{position:relative;width:92px;height:92px;border-radius:50%;background:conic-gradient(#f6c453 0 45deg,#e4572e 45deg 90deg,#2ea36b 90deg 135deg,#7b5ea7 135deg 180deg,#f6c453 180deg 225deg,#e4572e 225deg 270deg,#2ea36b 270deg 315deg,#7b5ea7 315deg 360deg);box-shadow:0 8px 18px rgba(4,25,50,.4),inset 0 0 0 5px #fff;transform:perspective(320px) rotateX(16deg);transition:transform 2s cubic-bezier(.15,.8,.25,1)}',
'.juno-roleta-letra{position:absolute;inset:21px;background:#fff;color:#123a6d;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:34px;font-weight:900;box-shadow:inset 0 0 0 3px #f6c453}',
'.juno-roleta-texto{font-size:13px;font-weight:800;opacity:.92}',
'.juno-grade{flex:1;min-height:0;display:grid;grid-template-columns:1fr 1fr;gap:8px;align-content:start;padding:6px 0}',
'.juno-campo{background:#fff;border-radius:13px;padding:7px 10px;box-sizing:border-box;border:3px solid transparent;min-width:0}',
'.juno-campo small{display:block;color:#5b6b7f;font-size:10.5px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.juno-campo input{width:100%;box-sizing:border-box;border:0;outline:0;padding:2px 0;font-size:16px;font-weight:800;color:#123a6d;background:transparent}',
'.juno-campo input::placeholder{color:#9aa7b5;font-weight:600;font-size:13.5px}',
'.juno-campo.foco{border-color:#f6c453}',
'.juno-campo.erro{border-color:#e4572e}',
'.juno-aviso{min-height:20px;flex:none;text-align:center;font-size:13px;font-weight:800;color:#ffe1a8;padding:2px 4px}',
'.juno-baixo{flex:none;height:min(36dvh,320px);display:flex;flex-direction:column;gap:10px;padding:6px 0 calc(10px + env(safe-area-inset-bottom));box-sizing:border-box}',
'.juno-stop-btn{flex:1;border:0;border-radius:22px;background:#d7263d;color:#fff;font-size:34px;font-weight:900;letter-spacing:2px;cursor:pointer;box-shadow:0 8px 18px rgba(4,25,50,.4)}',
'.juno-stop-btn:disabled{opacity:.45;cursor:default}',
'.juno-stop-btn:active:not(:disabled){transform:scale(.985)}',
'.juno-chat-btn{flex:none;border:0;border-radius:999px;background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.45);color:#fff;padding:12px;font-size:14.5px;font-weight:800;cursor:pointer}',
'.juno-recolher{display:none;flex:none;border:0;border-radius:999px;background:#f6c453;color:#5c3405;padding:11px 16px;font-size:14.5px;font-weight:900;cursor:pointer}',
'.juno-teclado-aberto .juno-baixo{height:auto}',
'.juno-teclado-aberto .juno-stop-btn,.juno-teclado-aberto .juno-chat-btn{display:none}',
'.juno-teclado-aberto .juno-recolher{display:block}',
'.juno-teclado-aberto .juno-campo{padding:4px 9px}',
'.juno-placar{display:flex;gap:6px;overflow-x:auto;flex:none;padding:2px 0 6px;-webkit-overflow-scrolling:touch}',
'.juno-placar-item{flex:none;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.35);border-radius:999px;padding:4px 10px;font-size:12px;font-weight:800;white-space:nowrap}',
'.juno-placar-item.eu{border-color:#f6c453;color:#ffe1a8}',
'.juno-juiz{flex:1;min-height:0;overflow:auto;padding:4px 0 10px;-webkit-overflow-scrolling:touch}',
'.juno-juiz-tema{text-align:center;font-size:19px;font-weight:900;margin:4px 0}',
'.juno-juiz-conta{text-align:center;font-size:13px;font-weight:800;opacity:.9;margin-bottom:8px}',
'.juno-juiz-linha{display:flex;align-items:center;gap:9px;background:#fff;color:#123a6d;border-radius:13px;padding:9px 12px;margin-bottom:7px}',
'.juno-juiz-linha .juno-avatar{width:36px;height:36px;font-size:18px;flex:none;margin:0}',
'.juno-juiz-info{flex:1;min-width:0}',
'.juno-juiz-nome{font-size:12px;font-weight:800;color:#5b6b7f;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.juno-juiz-resposta{font-size:16px;font-weight:900;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.juno-juiz-pontos{flex:none;font-size:15px;font-weight:900}',
'.juno-juiz-pontos.vale{color:#2e8a4f}.juno-juiz-pontos.repetiu{color:#b45f06}.juno-juiz-pontos.nao{color:#c92b3a}',
'.juno-fim-lista{display:flex;flex-direction:column;gap:8px;margin:10px 0}',
'.juno-fim-linha{display:flex;align-items:center;gap:10px;background:#eef4fb;border-radius:14px;padding:10px 12px;color:#123a6d}',
'.juno-fim-linha.campeao{background:#fff3cf;border:2px solid #f6c453}',
'.juno-fim-info{flex:1;min-width:0}',
'.juno-fim-nome{font-weight:900;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.juno-fim-sub{font-size:12px;font-weight:700;color:#5b6b7f}',
'.juno-avaliacao-botoes{display:flex;flex-direction:column;gap:6px;flex:none}',
'.juno-like,.juno-denunciar{border:0;border-radius:999px;padding:8px 12px;font-size:12.5px;font-weight:800;cursor:pointer;color:#fff}',
'.juno-like{background:#2e8a4f}.juno-denunciar{background:#c92b3a}',
'.juno-like:disabled,.juno-denunciar:disabled{opacity:.55;cursor:default}',
'.juno-bloqueio-tempo{font-size:34px;font-weight:900;text-align:center;color:#c92b3a;margin:10px 0}',
// Chat em grupo: janela branca ocupando a tela, teclado embaixo.
'.juno-chat-janela{position:fixed;inset:0;z-index:1001;background:#fff;color:#173a5e;display:flex;flex-direction:column;font-family:Poppins,Noto Color Emoji,Segoe UI Emoji,Apple Color Emoji,Arial,sans-serif}',
'.juno-chat-topo{display:flex;align-items:center;gap:8px;padding:12px 14px;border-bottom:1px solid #e3ebf5;flex:none}',
'.juno-chat-topo b{flex:1;font-size:16px;color:#123a6d}',
'.juno-chat-x{width:38px;height:38px;flex:none;border-radius:50%;border:0;background:#eef2f7;color:#123a6d;font-size:17px;font-weight:900;cursor:pointer}',
'.juno-chat-msgs{flex:1;min-height:0;overflow:auto;padding:12px 14px;display:flex;flex-direction:column;gap:8px;-webkit-overflow-scrolling:touch}',
'.juno-msg{background:#eef4fb;border-radius:14px;padding:8px 12px;font-size:14px;line-height:1.45;max-width:88%;overflow-wrap:break-word;align-self:flex-start}',
'.juno-msg.minha{background:#fff3cf;align-self:flex-end}',
'.juno-msg.sistema{background:#f2f2f2;color:#5b6b7f;align-self:center;font-size:12.5px;font-weight:700;text-align:center}',
'.juno-msg-nome{border:0;background:none;padding:0;font-size:12px;font-weight:900;color:#1b5fae;cursor:pointer;display:block}',
'.juno-msg.minha .juno-msg-nome{color:#b45f06;cursor:default}',
'.juno-chat-barra{display:flex;gap:8px;align-items:center;padding:10px 12px calc(10px + env(safe-area-inset-bottom));border-top:1px solid #e3ebf5;flex:none}',
'.juno-chat-barra input{flex:1;min-width:0;border:1px solid #cfd9e6;border-radius:999px;padding:12px 15px;font-size:16px;outline:0}',
'.juno-chat-enviar{width:44px;height:44px;flex:none;border:0;border-radius:50%;background:#1b5fae;color:#fff;font-size:17px;font-weight:900;cursor:pointer}',
'.juno-chat-aviso{flex:none;text-align:center;font-size:12.5px;font-weight:800;color:#c92b3a;min-height:0;padding:0 12px}',
'.juno-painel-fundo{position:fixed;inset:0;z-index:1002;background:rgba(6,25,48,.62);display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box}',
'.juno-painel{background:#fff;color:#173a5e;border-radius:20px;padding:18px;max-width:480px;width:100%;max-height:88dvh;overflow:auto;box-sizing:border-box}',
'.juno-painel h3{margin:2px 0 8px;color:#123a6d;font-size:19px}',
'.juno-regras-texto{font-size:14.5px;line-height:1.6}',
'.juno-menu-item{display:block;width:100%;border:0;border-radius:13px;padding:15px 16px;margin-top:9px;font-size:15.5px;font-weight:800;cursor:pointer;color:#fff;text-align:left}',
'.juno-motivo-chips{display:flex;gap:7px;flex-wrap:wrap;margin:10px 0}',
'.juno-motivo-chips button{border:2px solid #bcd3ee;background:#eef4fb;color:#123a6d;border-radius:999px;padding:8px 13px;font-size:13px;font-weight:800;cursor:pointer}',
'.juno-painel textarea{width:100%;box-sizing:border-box;border:2px solid #bcd3ee;border-radius:14px;padding:12px;font-size:15px;font-family:inherit}',
'.juno-aviso-voz{flex:none;margin:0 12px 10px;background:rgba(255,243,207,.97);color:#5c3405;border-radius:13px;padding:10px 13px;font-size:13.5px;font-weight:700;line-height:1.45}',
'@keyframes juno-pop{0%{transform:scale(.5)}70%{transform:scale(1.15)}100%{transform:scale(1)}}',
'.juno-pop{animation:juno-pop .35s ease}',
'.juno-tela{background:linear-gradient(180deg,#123a6b,#0d2a4d)}',
'.juno-mesa-jogo{flex:1;min-height:0;display:flex;flex-direction:column;max-width:620px;width:100%;margin:0 auto;padding:0 10px;box-sizing:border-box}',
'.juno-oponentes{display:flex;justify-content:space-between;gap:8px;flex:none;padding:2px 4px}',
'.juno-oponente{flex:1;min-width:0;text-align:center;padding:6px 2px;border-radius:14px;border:2px solid transparent}',
'.juno-oponente.vez{border-color:#f6c453;background:rgba(246,196,83,.16)}',
'.juno-oponente .juno-avatar{width:42px;height:42px;font-size:20px}',
'.juno-oponente .juno-nome{color:#fff}',
'.juno-cartas-count{display:inline-block;background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.4);border-radius:999px;padding:1px 9px;font-size:11.5px;font-weight:800;margin-top:2px}',
'.juno-centro{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;gap:14px;position:relative}',
'.juno-mesa-wrap{position:relative;flex:none;padding:16px}',
'.juno-sentido{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:118px;line-height:1;color:#ffd54f;opacity:.95;pointer-events:none;animation:juno-gira 14s linear infinite;will-change:transform}',
'.juno-sentido.invertido{animation-direction:reverse;color:#7ee2a8}',
'@keyframes juno-gira{to{transform:rotate(360deg)}}',
'.juno-efeito{position:fixed;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;pointer-events:none;background:rgba(4,18,38,.45);animation:juno-efeito-fade 1.4s ease forwards}',
'.juno-efeito-caixa{background:linear-gradient(160deg,#fff8e1,#ffe1a8);color:#123a6d;border:3px solid #f6c453;border-radius:22px;padding:16px 20px;max-width:86vw;text-align:center;box-shadow:0 14px 34px rgba(0,0,0,.5);animation:juno-pop .35s ease}',
'.juno-efeito-icone{font-size:56px;line-height:1.1}',
'.juno-efeito-quem{font-size:17px;font-weight:900;margin-top:4px}',
'.juno-efeito-texto{font-size:15px;font-weight:800;line-height:1.35;margin-top:2px}',
'@keyframes juno-efeito-fade{0%,78%{opacity:1}100%{opacity:0;visibility:hidden}}',
'.juno-carta{position:relative;width:72px;height:104px;flex:none;border-radius:12px;border:4px solid #fff;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;font-weight:900;box-shadow:0 6px 14px rgba(0,0,0,.35);padding:4px;cursor:default;overflow:hidden;opacity:1;background-color:#1565c0}',
'.juno-carta:disabled{opacity:1}',
'.juno-carta .juno-carta-valor{font-size:34px;line-height:1;text-shadow:0 2px 3px rgba(0,0,0,.35)}',
'.juno-carta .juno-carta-simbolo{font-size:19px;line-height:1.25}',
'.juno-carta .juno-carta-canto{position:absolute;top:3px;left:6px;font-size:12px;font-weight:900;z-index:3}',
'.juno-especial{border-color:#f6c453;box-shadow:0 6px 14px rgba(0,0,0,.4),0 0 0 2px #8a6a1f,inset 0 0 0 2px rgba(246,196,83,.9)}',
'.juno-especial-camada{position:absolute;inset:3px;border:2px solid rgba(246,196,83,.95);border-radius:8px;background:radial-gradient(circle at 50% 30%,rgba(255,255,255,.5),rgba(255,255,255,0) 58%),linear-gradient(160deg,rgba(255,255,255,.28),rgba(255,255,255,0) 45%);pointer-events:none;z-index:1}',
'.juno-especial-icone{font-size:30px;line-height:1.15;z-index:2;filter:drop-shadow(0 2px 3px rgba(0,0,0,.45))}',
'.juno-especial-nome{z-index:2;margin-top:3px;max-width:96%;background:#0b2f52;color:#ffd54f;border:1.5px solid #f6c453;border-radius:999px;padding:2px 6px;font-size:11px;font-weight:900;line-height:1.15;text-align:center;white-space:nowrap}',
'.juno-mao .juno-especial-icone{font-size:25px}',
'.juno-mao .juno-especial-nome{font-size:10px;padding:2px 5px}',
'.juno-carta .juno-carta-canto.juno-canto-especial{top:4px;left:4px;width:22px;height:22px;border-radius:50%;background:#0b2f52;border:1.5px solid #f6c453;display:flex;align-items:center;justify-content:center;font-size:12px}',
'.juno-cor-azul{background:linear-gradient(160deg,#2196f3,#1565c0)}',
'.juno-cor-vermelha{background:linear-gradient(160deg,#ef5350,#c62828)}',
'.juno-cor-amarela{background:linear-gradient(160deg,#ffca28,#f9a825);color:#5d4037}',
'.juno-cor-rosa{background:linear-gradient(160deg,#f06292,#d81b60)}',
'.juno-cor-branca{background:linear-gradient(160deg,#ffffff,#e8eef7);color:#123a6d}',
'.juno-cor-preta{background:linear-gradient(160deg,#37474f,#10151a)}',
'.juno-cor-neutra{background:linear-gradient(160deg,#fff8e1,#efdcb2);color:#5d4037}',
'.juno-cor-roxa{background:linear-gradient(160deg,#8e24aa,#4a148c)}',
'.juno-versiculo{font-size:19px;line-height:1.55;font-style:italic;color:#123a6d;background:#fff8e1;border:2px solid #e8cf8f;border-radius:16px;padding:16px;margin:10px 0}',
'.juno-alvo-btn{display:block;width:100%;border:2px solid #bcd3ee;background:#eef4fb;color:#123a6d;border-radius:14px;padding:14px;margin-top:9px;font-size:15.5px;font-weight:800;cursor:pointer;text-align:left}',
'.juno-monte{cursor:pointer;text-align:center}',
'.juno-verso{background:linear-gradient(180deg,#092d54,#1763a6);border-color:#c9a227;padding:5px 3px}',
'.juno-verso-moldura{position:absolute;inset:4px;border:1.5px solid rgba(201,162,39,.8);border-radius:8px;pointer-events:none}',
'.juno-verso-icone{width:42px;height:42px;flex:none;z-index:1}',
'.juno-verso-rede{font-size:10.5px;font-weight:800;color:#f2f8ff;line-height:1.15;text-align:center;z-index:1;white-space:nowrap}',
'.juno-monte-count{display:inline-block;background:#0b2f52;color:#ffd54f;border:1.5px solid #c9a227;border-radius:999px;padding:1px 7px;font-size:10px;font-weight:900;line-height:1.35;margin-top:3px;white-space:nowrap;z-index:1}',
'.juno-monte:disabled{opacity:1;filter:brightness(.82) saturate(.85);cursor:default}',
'.juno-cor-atual{display:flex;flex-direction:column;align-items:center;gap:4px;font-size:12px;font-weight:800}',
'.juno-cor-selo{width:40px;height:40px;border-radius:50%;border:3px solid #fff;display:flex;align-items:center;justify-content:center;font-size:18px;box-shadow:0 4px 10px rgba(0,0,0,.3)}',
'.juno-mao{flex:none;display:flex;justify-content:flex-start;align-items:flex-end;overflow-x:auto;overflow-y:hidden;padding:20px 10px 10px;-webkit-overflow-scrolling:touch;min-height:120px;box-sizing:border-box}',
'.juno-mao .juno-carta{width:58px;height:86px;margin-left:-13px;transition:transform .15s ease;transform:rotate(var(--juno-giro,0deg));transform-origin:50% 100%}',
'.juno-mao .juno-carta:first-child{margin-left:auto}',
'.juno-mao .juno-carta:last-child{margin-right:auto}',
'.juno-mao .juno-carta .juno-carta-valor{font-size:26px}',
'.juno-mao .juno-carta.jogavel{transform:translateY(-14px) rotate(var(--juno-giro,0deg));cursor:pointer;box-shadow:0 10px 18px rgba(0,0,0,.45),0 0 0 3px #f6c453;z-index:30!important}',
'.juno-mao .juno-carta:not(.jogavel){opacity:1;filter:brightness(.8) saturate(.82)}',
'.juno-acoes{flex:none;display:flex;gap:10px;padding:4px 2px calc(12px + env(safe-area-inset-bottom))}',
'.juno-jesus-btn{flex:1;border:0;border-radius:999px;padding:14px;background:#ffd54f;color:#4e342e;font-size:17px;font-weight:900;cursor:pointer}',
'.juno-jesus-btn:disabled{opacity:.45;cursor:default}',
'.juno-jesus-btn.pulsando{animation:juno-pop .5s ease infinite alternate}',
'.juno-acao-btn{flex:1;border:0;border-radius:999px;padding:14px;background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.45);color:#fff;font-size:14.5px;font-weight:800;cursor:pointer}',
'.juno-acao-btn:disabled{opacity:.45;cursor:default}',
'.juno-cores-escolha{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}',
'.juno-cartas-grade{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin:12px 0}',
'.juno-cartas-grade .juno-carta{width:58px;height:86px}',
'.juno-cartas-grade button.juno-carta{cursor:pointer}',
'.juno-cor-opcao{border:3px solid #fff;border-radius:16px;padding:16px 8px;font-size:15px;font-weight:900;cursor:pointer;color:#fff}',
'@keyframes juno-pop{0%{transform:scale(1)}100%{transform:scale(1.06)}}',

'.juno-centro{background:radial-gradient(ellipse at 50% 42%,#1d6fb8 0,#124a82 55%,#0b2f52 100%);border:2px solid rgba(246,196,83,.55);border-radius:26px;box-shadow:inset 0 0 0 4px rgba(11,47,82,.55),inset 0 10px 26px rgba(0,0,0,.35);margin:2px 0;padding:10px 6px}',
'.juno-mesa-wrap{padding:20px}',
'.juno-mesa-wrap .juno-carta{width:86px;height:122px;animation:juno-carta-mesa .22s ease}',
'@keyframes juno-carta-mesa{0%{transform:scale(1.22) rotate(-4deg)}100%{transform:scale(1) rotate(0)}}',
'.juno-brilho-azul .juno-carta{box-shadow:0 0 14px 3px rgba(33,150,243,.8),0 8px 16px rgba(0,0,0,.4)}',
'.juno-brilho-vermelha .juno-carta{box-shadow:0 0 14px 3px rgba(239,83,80,.8),0 8px 16px rgba(0,0,0,.4)}',
'.juno-brilho-amarela .juno-carta{box-shadow:0 0 14px 3px rgba(255,202,40,.8),0 8px 16px rgba(0,0,0,.4)}',
'.juno-brilho-rosa .juno-carta{box-shadow:0 0 14px 3px rgba(240,98,146,.8),0 8px 16px rgba(0,0,0,.4)}',
'.juno-oponente.vez .juno-avatar{box-shadow:0 0 0 3px #f6c453,0 0 10px 2px rgba(246,196,83,.7)}',
'@keyframes juno-anel{0%{transform:scale(1)}100%{transform:scale(1.09)}}',
'.juno-proximo{display:block;font-size:11px;font-weight:900;color:#ffd54f;min-height:14px}',
'.juno-leque{display:flex;justify-content:center;height:20px;margin-top:2px}',
'.juno-leque i{display:block;width:13px;height:19px;margin-left:-6px;border-radius:3px;border:1.5px solid #c9a227;background:linear-gradient(180deg,#092d54,#1763a6);transform-origin:50% 100%}',
'.juno-leque i:first-child{margin-left:0}',
'.juno-mao{padding:26px 10px 12px;min-height:132px}',
'.juno-mao .juno-carta{width:64px;height:94px}',
'.juno-mao .juno-carta.jogavel{transform:translateY(-10px) rotate(var(--juno-giro,0deg))}',
'.juno-mao .juno-carta.levantada{transform:translateY(-28px) rotate(0deg) scale(1.07);box-shadow:0 16px 24px rgba(0,0,0,.5),0 0 0 4px #ffd54f,0 0 22px 4px rgba(246,196,83,.75);z-index:40!important}',
'.juno-aviso.destaque{background:#c92b3a;color:#fff;border-radius:12px;padding:7px 10px;animation:juno-pop .4s ease}',
'.juno-efeito-caixa{min-width:min(280px,86vw)}',
'.juno-efeito-avatar{width:58px;height:58px;margin:0 auto 2px;border-radius:50%;background:linear-gradient(160deg,#fff,#dbeafe);border:3px solid #f6c453;display:flex;align-items:center;justify-content:center;font-size:30px}',
'.juno-efeito-troca-cor .juno-efeito-icone,.juno-efeito-troca-cor-compra4 .juno-efeito-icone{animation:juno-voa .9s ease-in-out}',
'@keyframes juno-voa{0%{transform:translate(-46px,16px) rotate(-10deg)}55%{transform:translate(20px,-22px) rotate(8deg)}100%{transform:translate(0,0)}}',
'.juno-efeito-troca-maos .juno-efeito-icone,.juno-efeito-volta-sentido .juno-efeito-icone{animation:juno-gira-icone .9s ease-in-out}',
'@keyframes juno-gira-icone{0%{transform:rotate(0) scale(.8)}100%{transform:rotate(360deg) scale(1)}}',
'.juno-efeito-satanas .juno-efeito-caixa{background:linear-gradient(160deg,#4a148c,#7b1fa2);color:#fff;border-color:#ce93d8}',
'.juno-efeito-satanas .juno-efeito-quem,.juno-efeito-satanas .juno-efeito-texto{color:#fff}',
'.juno-efeito-satanas .juno-efeito-icone,.juno-efeito-cobra .juno-efeito-icone{animation:juno-treme .4s ease-in-out 2}',
'@keyframes juno-treme{0%,100%{transform:translateX(0)}25%{transform:translateX(-7px) rotate(-5deg)}75%{transform:translateX(7px) rotate(5deg)}}',
'.juno-efeito-rede .juno-efeito-icone,.juno-efeito-espia .juno-efeito-icone,.juno-efeito-vida .juno-efeito-icone,.juno-efeito-dar-carta .juno-efeito-icone,.juno-efeito-dar-do-monte .juno-efeito-icone,.juno-efeito-versiculo .juno-efeito-icone{animation:juno-pulsa-icone .9s ease-in-out}',
'@keyframes juno-pulsa-icone{0%{transform:scale(.6)}45%{transform:scale(1.3)}100%{transform:scale(1)}}',
'.juno-efeito-grito .juno-efeito-caixa{background:linear-gradient(160deg,#fff8e1,#ffd54f)}',
'.juno-efeito-grito .juno-efeito-icone{animation:juno-pulsa-icone .9s ease-in-out}',
'.juno-podio{text-align:center;margin:4px 0 2px}',
'.juno-podio .juno-avatar{width:78px;height:78px;font-size:42px;border:4px solid #f6c453;box-shadow:0 0 12px 3px rgba(246,196,83,.7);animation:juno-pop .5s ease}',
'.juno-podio-nome{font-size:19px;font-weight:900;color:#123a6d;margin-top:5px}',
// v1.76: cartas ilustradas do esboco aprovado (SVG leve):
// azul peixe, vermelha coracao, amarela anjo, rosa ovelha,
// Pomba branca sem numero. Numero nos cantos, arte no centro.
'.juno-carta-arte{position:relative;z-index:2;width:46px;height:46px;filter:drop-shadow(0 2px 3px rgba(0,0,0,.3))}',
'.juno-mao .juno-carta-arte{width:40px;height:40px}',
'.juno-carta-canto-baixo{position:absolute;bottom:3px;right:6px;font-size:12px;font-weight:900;z-index:3;transform:rotate(180deg)}',
'.juno-especial .juno-carta-arte{width:42px;height:42px}',
'.juno-verso-rede{white-space:normal;width:92%;font-size:10px}'


];

// Sons leves gerados no aparelho (sem arquivo). Se o som
// estiver desligado nas configuracoes, nao toca nada.
function somDesligadoUno(){
 try{
  if(window.RC_SOM_DESLIGADO) return true;
  var chaves=['rc_som','rc_sons','som','sons','alarido'];
  for(var i=0;i<chaves.length;i++){
   var v=localStorage.getItem(chaves[i]);
   if(v==='off'||v==='0'||v==='desligado'||v==='false') return true;
  }
 }catch(e){}
 return false;
}
function tocarSomUno(tipo){
 if(somDesligadoUno()) return;
 try{
  var AC=window.AudioContext||window.webkitAudioContext;
  if(!AC) return;
  if(!E) return;
  if(!E.audioUno) E.audioUno=new AC();
  var ctx=E.audioUno;
  if(ctx.state==='suspended') ctx.resume();
  var notas={carta:[520],poder:[660,880],grito:[784,988,1175],
   vitoria:[523,659,784,1047],penalidade:[330,262]}[tipo]||[520];
  notas.forEach(function(freq,i){
   var osc=ctx.createOscillator(), ganho=ctx.createGain();
   var t=ctx.currentTime+i*0.11;
   osc.type='sine'; osc.frequency.value=freq;
   ganho.gain.setValueAtTime(0.0001,t);
   ganho.gain.exponentialRampToValueAtTime(0.12,t+0.02);
   ganho.gain.exponentialRampToValueAtTime(0.0001,t+0.16);
   osc.connect(ganho); ganho.connect(ctx.destination);
   osc.start(t); osc.stop(t+0.18);
  });
  if(navigator.vibrate&&(tipo==='poder'||tipo==='grito'))
   navigator.vibrate(35);
 }catch(e){}
}

var CSS_LIMPO_SALA_PARTIDA=[
'.juno-tela:has(.juno-inicio-limpo) .juno-topo,.juno-tela:has(.juno-sala-padrao-wrap) .juno-topo{display:none}',
'.juno-tela:has(.juno-partida-limpa) .juno-subtitulo{display:none}',
'.juno-inicio-limpo{background:transparent;box-shadow:none;color:#fff;width:min(100%,520px);max-width:520px;margin:0 auto;padding:8px 2px 14px;box-sizing:border-box}',
'.juno-inicio-limpo h3{text-align:center;font-size:29px;margin:6px 0 2px;line-height:1.15}',
'.juno-inicio-limpo .juno-slogan{text-align:center;opacity:.94;margin:0 8px 4px}',
'.juno-inicio-topo-limpo{display:flex;justify-content:space-between;align-items:center}',
'.juno-inicio-btn{width:44px;height:44px;border:0;border-radius:50%;background:rgba(255,255,255,.18);color:#fff;font-size:21px;font-weight:900;cursor:pointer;line-height:1}',
'.juno-inicio-limpo .juno-salas-padrao{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:14px 0 12px}',
'.juno-inicio-limpo .juno-sala-padrao{min-height:118px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;border-radius:20px;padding:14px 8px}',
'.juno-inicio-limpo .juno-pesquisar-painel{background:rgba(255,255,255,.97);color:#173a5e;border-radius:18px;padding:14px;margin-top:12px;box-sizing:border-box}',
'.juno-inicio-limpo .juno-jogar-grande{width:100%;padding:20px 16px;font-size:21px;border-radius:16px}',
'.juno-sala-padrao-wrap{max-width:520px}',
'.juno-tela .juno-corpo .juno-mesa-redonda{width:min(94vw,420px)}',
'.juno-sala-info{text-align:center;margin:6px 0;font-size:13.5px;font-weight:800}',
'.juno-sala-tamanho{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;margin:10px 0 2px}',
'.juno-sala-tamanho-rotulo{width:100%;text-align:center;font-size:13.5px;font-weight:900}',
'.juno-sala-dupla{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}',
'.juno-sala-dupla button{padding:15px 8px;font-size:15.5px;border-radius:14px}',
'.juno-iniciar-grande{position:sticky;bottom:8px;z-index:3}',
'.juno-chat-sala{padding:10px 12px;margin-top:12px}',
'.juno-chat-sala-msgs{max-height:96px}',
'.juno-partida-limpa{width:min(100%,520px);margin-left:auto;margin-right:auto;box-sizing:border-box}',
'.juno-partida-limpa .juno-aviso{text-align:center;min-height:20px;margin:4px 0;font-weight:800}',
'.juno-partida-limpa .juno-mao{justify-content:safe center}',
'.juno-partida-limpa .juno-acoes{display:flex;gap:10px;align-items:stretch}',
'.juno-partida-limpa .juno-jesus-btn{flex:1;padding:16px 10px;font-size:19px}'
];
function injetarCss(){
 if(document.getElementById('juno-css')) return;
 var style=document.createElement('style');
 style.id='juno-css';
 style.textContent=CSS_UNO.join('\n')+'\n'+CSS_LIMPO_SALA_PARTIDA.join('\n');
 (document.head||document.body).appendChild(style);
}

// ===== Progresso / usuario / supabase =====
function obterProgresso(){
 var p=null;
 if(E.callbacks.obterProgresso){
  try{ p=E.callbacks.obterProgresso(JOGO_ID); }catch(e){}
 }else if(typeof dadosJogoBiblico==='function'){
  try{ p=dadosJogoBiblico(JOGO_ID); }catch(e){}
 }
 p=p||{};
 return {faseMaxima:p.faseMaxima||0,concluiu:p.concluiu||0,
  tentativas:p.tentativas||0,
  pontos:p.pontosV3?(p.pontos||0):0,pontosV3:1,
  gritos:p.gritos||0,
  likesRecebidos:p.likesRecebidos||0,
  ultimaPartidaPontuada:p.ultimaPartidaPontuada||null};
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
function meuNome(){
 var u=obterUsuario();
 return (u&&(u.nome||u.usuario))||'Você';
}
function linhaBotoes(caixa,botoes){
 var linha=el('div','juno-linha-botoes');
 botoes.forEach(function(b){
  var botao=el('button',b.classe||'',b.texto);
  botao.type='button';
  if(b.id) botao.id=b.id;
  if(b.desabilitado) botao.disabled=true;
  botao.onclick=b.fn;
  linha.appendChild(botao);
 });
 caixa.appendChild(linha);
 return linha;
}

// ===== Avaliacao (👍/🚫) e bloqueio de 24h =====
// Mesma RPC do Cidadao ou Infiltrado? (avaliar_infiltrado /
// status_bloqueio_jogos): um voto por pessoa em cada partida,
// denuncia com motivo para o painel de moderacao/criador, e 10
// denuncias de pessoas diferentes bloqueiam os jogos multiplayer
// por 24h. Denunciar tambem pelo nome no chat, no meio do jogo.
function uuidValido(id){
 return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
  .test(String(id||''));
}
function formatarRestante(ms){
 var total=Math.max(0,Math.ceil(ms/1000));
 var h=Math.floor(total/3600), m=Math.floor(total%3600/60),
     seg=total%60;
 function dois(n){ return (n<10?'0':'')+n; }
 return dois(h)+':'+dois(m)+':'+dois(seg);
}
function bloqueadoAgora(){
 return !!(E&&E.avaliacao&&E.avaliacao.bloqueadoAte>Date.now());
}
function aplicarStatusAvaliacao(dados){
 if(!E||!dados||typeof dados!=='object') return;
 E.avaliacao.estado='pronto';
 E.avaliacao.bloqueadoAte=dados.bloqueado_ate?
  Date.parse(dados.bloqueado_ate)||0:0;
 E.avaliacao.likes=Number(dados.likes)||0;
 E.avaliacao.denuncias=Number(dados.denuncias)||0;
 E.avaliacao.ultimaVerificacao=Date.now();
 var prog=obterProgresso();
 if(E.avaliacao.likes>(prog.likesRecebidos||0)){
  prog.likesRecebidos=E.avaliacao.likes;
  salvarProgresso(prog);
 }
 if(bloqueadoAgora()){
  var noFim=E.modo==='partida'&&E.publica&&E.publica.fase==='fim';
  if(!noFim&&E.modo!=='bloqueado') mostrarBloqueado();
 }else if(E.modo==='bloqueado'){
  E.modo='inicio'; desenhar();
 }
}
function verificarStatusAvaliacao(){
 var cliente=obterSupabase(), usuario=obterUsuario();
 if(!E) return Promise.resolve(false);
 if(!cliente||!usuario||!usuario.id||!cliente.rpc){
  E.avaliacao.estado='indisponivel';
  return Promise.resolve(true);
 }
 var sessao=E, promessa;
 try{ promessa=cliente.rpc('status_bloqueio_jogos'); }
 catch(e){
  E.avaliacao.estado='indisponivel';
  return Promise.resolve(true);
 }
 return Promise.resolve(promessa).then(function(resp){
  if(E!==sessao) return false;
  if(!resp||resp.error||!resp.data){
   E.avaliacao.estado='indisponivel';
   return true;
  }
  aplicarStatusAvaliacao(resp.data);
  return !bloqueadoAgora();
 },function(){
  if(E===sessao) E.avaliacao.estado='indisponivel';
  return true;
 });
}
function garantirPodeJogar(cb){
 if(!E) return;
 if(bloqueadoAgora()){ mostrarBloqueado(); cb(false); return; }
 verificarStatusAvaliacao().then(function(pode){
  if(!E) return;
  if(!pode||bloqueadoAgora()){ mostrarBloqueado(); cb(false); }
  else cb(true);
 });
}
function mostrarBloqueado(){
 if(!E) return;
 pararObservadoresSalas();
 pararDiretorioSalas();
 sairDaSala();
 limparSnapshotSeMeu();
 E.partida=null; E.publica=null;
 fecharChatJanela();
 E.modo='bloqueado';
 fecharPainel();
 desenhar();
}
function desenharBloqueado(corpo){
 var cartao=el('div','juno-cartao');
 cartao.appendChild(el('p','juno-tag','UNO DE JESUS'));
 cartao.appendChild(el('h3','','🚫 Você está bloqueado'));
 cartao.appendChild(el('p','juno-texto',
  'Você recebeu 10 denúncias de jogadores diferentes, então '+
  'está bloqueado por 24 horas nos jogos multiplayer. A '+
  'moderação e o criador avaliam os motivos no painel.'));
 var tempo=el('div','juno-bloqueio-tempo',
  formatarRestante(E.avaliacao.bloqueadoAte-Date.now()));
 tempo.id='juno-bloqueio-tempo';
 cartao.appendChild(tempo);
 cartao.appendChild(el('p','juno-texto',
  'Tempo restante do bloqueio. Na aba Jogos, os jogos de '+
  '1 jogador continuam liberados. 🙏'));
 linhaBotoes(cartao,[
  {texto:'Atualizar',classe:'juno-azul',fn:function(){
    verificarStatusAvaliacao().then(function(){ desenhar(); }); }},
  {texto:'Voltar',classe:'juno-preto',fn:function(){
    sairDoJogo(); }}
 ]);
 corpo.appendChild(cartao);
}
function partidaIdAtual(){
 if(E.publica&&E.publica.id) return E.publica.id;
 if(E.partida&&E.partida.id) return E.partida.id;
 return 'uno-sala-'+(E.multi.codigo||'solo');
}
function chaveVotoAvaliacao(partidaId,alvoId){
 return partidaId+':'+alvoId;
}
function avaliarJogador(jogador,tipo,motivo){
 if(!jogador||jogador.bot) return;
 if(jogador.id===E.multi.meuId||!uuidValido(jogador.id)) return;
 var partidaId=partidaIdAtual();
 var chave=chaveVotoAvaliacao(partidaId,jogador.id);
 if(E.avaliacao.votos[chave]||E.avaliacao.enviando[chave]) return;
 if(E.avaliacao.estado!=='pronto'){
  E.avaliacao.erro='A avaliação ainda está sendo ligada. '+
   'Tente de novo depois que o criador ligar o recurso.';
  desenhar(); return;
 }
 var cliente=obterSupabase();
 if(!cliente||!cliente.rpc) return;
 E.avaliacao.enviando[chave]=true;
 E.avaliacao.erro='';
 desenhar();
 var sessao=E, promessa;
 try{
  promessa=cliente.rpc('avaliar_infiltrado',{
   p_alvo:jogador.id,p_tipo:tipo,p_partida:partidaId,
   p_motivo:tipo==='denuncia'?String(motivo||'').trim():null});
 }catch(e){ promessa=Promise.reject(e); }
 Promise.resolve(promessa).then(function(resp){
  if(E!==sessao) return;
  delete E.avaliacao.enviando[chave];
  if(!resp||resp.error){
   E.avaliacao.erro='Não consegui registrar agora. '+
    'Confira a internet e tente de novo.';
   desenhar(); return;
  }
  var dados=resp.data||{};
  E.avaliacao.votos[chave]=dados.tipo||tipo;
  E.avaliacao.aviso=(dados.tipo||tipo)==='like'?
   '👍 Você marcou que '+jogador.nome+' jogou bem.':
   '🚫 Denúncia de '+jogador.nome+' registrada com o motivo. '+
   'Vai para a moderação e o criador avaliarem no painel.';
  desenhar();
 },function(){
  if(E!==sessao) return;
  delete E.avaliacao.enviando[chave];
  E.avaliacao.erro='Não consegui registrar agora. '+
   'Confira a internet e tente de novo.';
  desenhar();
 });
}
function abrirDenuncia(jogador){
 var caixa=caixaPainel();
 caixa.appendChild(el('p','juno-tag','DENUNCIAR JOGADOR'));
 caixa.appendChild(el('h3','','🚫 Denunciar '+jogador.nome));
 caixa.appendChild(el('p','',
  'Conte o motivo: a denúncia vai para a moderação e o criador '+
  'avaliarem no painel. Com 10 denúncias de pessoas diferentes, '+
  'o jogador fica 24 horas sem poder jogar.'));
 var texto=document.createElement('textarea');
 texto.id='juno-denuncia-motivo'; texto.rows=4; texto.maxLength=300;
 texto.placeholder='Ex.: xingou, ofendeu, gritando no jogo...';
 var chips=el('div','juno-motivo-chips');
 ['Xingou','Ofendeu','Gritando no jogo','Trapaceando'].forEach(function(exemplo){
  var chip=el('button','',exemplo); chip.type='button';
  chip.onclick=function(){
   texto.value=exemplo;
   try{ texto.focus(); }catch(e){}
  };
  chips.appendChild(chip);
 });
 caixa.appendChild(chips);
 caixa.appendChild(texto);
 var erro=el('p',''); erro.id='juno-denuncia-erro';
 erro.style.color='#c92b3a'; erro.style.fontWeight='700';
 caixa.appendChild(erro);
 linhaBotoes(caixa,[
  {texto:'Enviar denúncia',classe:'juno-vermelho',fn:function(){
    var motivo=texto.value.trim();
    if(motivo.length<3){
     erro.textContent='Escreva o motivo da denúncia.';
     try{ texto.focus(); }catch(e){}
     return;
    }
    fecharPainel();
    avaliarJogador(jogador,'denuncia',motivo);
   }},
  {texto:'Cancelar',classe:'juno-preto',fn:function(){
    fecharPainel(); }}
 ]);
 try{ texto.focus(); }catch(e){}
}
// Clicar no nome no chat abre a opcao de denunciar (David).
function abrirOpcoesJogador(jogador){
 if(!jogador||jogador.bot||jogador.id===E.multi.meuId) return;
 var caixa=caixaPainel();
 caixa.appendChild(el('h3','',(jogador.emoji||'😀')+' '+jogador.nome));
 linhaBotoes(caixa,[
  {texto:'🚫 Denunciar',classe:'juno-vermelho',fn:function(){
    abrirDenuncia(jogador); }},
  {texto:'Fechar',classe:'juno-cinza',fn:function(){
    fecharPainel(); }}
 ]);
}

// ===== Snapshot da partida solo (continuar onde estava) =====
var CHAVE_SNAPSHOT='rc_jogo_em_andamento';
function dadosSalaSnapshot(){
 if(!E||!E.multi.ativo||!E.multi.codigo) return null;
 return {codigo:E.multi.codigo,host:!!E.multi.host,
  padrao:!!E.multi.padrao,nomeSala:E.multi.nomeSala||'',
  sentado:!!E.multi.sentado,assento:E.multi.assento||0,
  tamanhoSala:E.tamanhoSala,completarBots:E.completarBots};
}
function salvarSnapshot(){
 // Solo E multiplayer (David, 2026-12-26: bloquear a tela ou
 // trocar de app nao pode tirar a pessoa do jogo). Na sala, guarda
 // a sala/assento e a partida (anfitriao) ou o estado publico +
 // segredo (convidado), para reabrir ja dentro, onde estava.
 if(!E||(!E.partida&&!E.publica)) return;
 if(E.partida&&E.partida.fase==='fim') return;
 if(E.publica&&E.publica.fase==='fim'&&!E.partida) return;
 try{
  localStorage.setItem(CHAVE_SNAPSHOT,JSON.stringify({
   jogo:JOGO_ID,fase:0,salvoEm:Date.now(),
   estado:{partida:E.partida,publica:E.publica,chat:E.chat,
    totalSolo:E.totalSolo,sala:dadosSalaSnapshot()}
  }));
 }catch(e){}
}
function deslocarPrazos(delta){
 // O relogio da partida nao corre enquanto a pessoa esta fora
 // (tela bloqueada/outro app): prazos andam junto com a volta.
 if(!E||!E.partida||!(delta>0)) return;
 var p=E.partida;
 if(p.prazoFim) p.prazoFim+=delta;
 if(p.inicioDesenho) p.inicioDesenho+=delta;
 if(p.chatBotEm) p.chatBotEm+=delta;
 (p.pendenteGrito||[]).forEach(function(g){ if(g.ate) g.ate+=delta; });
 if(p.pendenteVida&&p.pendenteVida.botEm) p.pendenteVida.botEm+=delta;
 (p.jogadores||[]).forEach(function(j){
  Object.keys(j).forEach(function(k){
   if(/Em$/.test(k)&&typeof j[k]==='number'&&j[k]>0) j[k]+=delta;
  });
 });
}
function voltarOndeEstava(){
 if(!E) return;
 var delta=E.escondidoEm?Date.now()-E.escondidoEm:0;
 E.escondidoEm=0;
 if(delta>0&&(!E.multi.ativo||E.multi.host)) deslocarPrazos(delta);
 salvarSnapshot();
 if(E.multi.ativo&&E.multi.canal){
  // reconecta na sala: anuncia presenca de novo; anfitriao
  // republica a partida, convidado pede o estado atual
  anunciarPresenca();
  if(E.multi.host&&E.partida) publicarEstado();
  else if(!E.multi.host)
   enviarMulti('acao',{tipo:'pedir-estado',de:E.multi.meuId});
 }
 if(typeof agendarBot==='function'&&E.partida&&
    (!E.multi.ativo||E.multi.host)&&!E.pausado) agendarBot();
 desenhar();
}
function ligarVoltarOndeEstava(){
 if(!E||E.ouvintesVoltar) return;
 var aoEsconder=function(){
  if(document.visibilityState==='hidden'&&E){
   E.escondidoEm=Date.now(); salvarSnapshot();
  }
 };
 var aoMostrar=function(){
  if(document.visibilityState==='visible') voltarOndeEstava();
 };
 var aoFechar=function(){ if(E){ E.escondidoEm=Date.now(); salvarSnapshot(); } };
 document.addEventListener('visibilitychange',aoEsconder);
 document.addEventListener('visibilitychange',aoMostrar);
 window.addEventListener('pagehide',aoFechar);
 window.addEventListener('pageshow',aoMostrar);
 E.ouvintesVoltar=[[document,'visibilitychange',aoEsconder],
  [document,'visibilitychange',aoMostrar],
  [window,'pagehide',aoFechar],[window,'pageshow',aoMostrar]];
}
function desligarVoltarOndeEstava(){
 if(E&&E.ouvintesVoltar){
  E.ouvintesVoltar.forEach(function(o){
   o[0].removeEventListener(o[1],o[2]); });
  E.ouvintesVoltar=null;
 }
}
function restaurarSalaSnapshot(snap){
 var estado=(snap&&snap.estado)||{};
 var sala=estado.sala;
 if(!sala||!sala.codigo) return false;
 if(!estado.partida&&!estado.publica) return false;
 E.modo='lobby'; desenhar();
 garantirPodeJogar(function(pode){
  if(!E) return;
  if(!pode){ desenhar(); return; }
  entrarNaSala(String(sala.codigo).toUpperCase(),!!sala.host,
   {nomeSala:sala.nomeSala||'',restaurar:estado,
    salvoEm:snap.salvoEm||Date.now()});
 });
 return true;
}
function limparSnapshotSeMeu(){
 try{
  var snap=JSON.parse(localStorage.getItem(CHAVE_SNAPSHOT)||'null');
  if(snap&&snap.jogo===JOGO_ID) localStorage.removeItem(CHAVE_SNAPSHOT);
 }catch(e){}
}

// ===== Partida (anfitriao manda; convidado recebe o estado) =====
function novoJogador(id,nome,emoji,bot,numero){
 return {id:String(id),nome:nome,emoji:emoji,bot:!!bot,
  numero:numero||0,mao:[],gritou:false,botAgirEm:0,botChatEm:0};
}
function jogadorPartida(id){
 if(!E.partida) return null;
 return E.partida.jogadores.filter(function(j){
  return j.id===String(id); })[0]||null;
}
function comecarPartida(jogadores){
 jogadores=jogadores.slice().sort(function(a,b){
  return (a.numero||99)-(b.numero||99); });
 jogadores.forEach(function(j,i){
  if(!j.numero) j.numero=i+1;
  j.mao=[]; j.gritou=false; j.botAgirEm=0;
 });
 var monte=montarBaralho();
 for(var rodada=0;rodada<CARTAS_INICIAIS;rodada++)
  jogadores.forEach(function(j){ j.mao.push(monte.pop()); });
 // primeira carta da mesa: numero (sem especial abrindo o jogo)
 var primeira=null, resto=[];
 while(monte.length){
  var c=monte.pop();
  if(c.tipo==='numero'&&!primeira) primeira=c;
  else resto.push(c);
 }
 monte=embaralhar(resto);
 E.partida={
  id:'uno-p'+Date.now().toString(36)+
   Math.floor(Math.random()*100000).toString(36),
  jogadores:jogadores,monte:monte,descarte:[primeira],
  corAtual:primeira.cor,vez:Math.floor(Math.random()*jogadores.length),
  sentido:1,fase:'jogando',vencedorId:null,
  aviso:'',ultimaCartaId:primeira.id,
  comprouNaVez:null,pendenteGrito:null,pendenteVida:null,
  pendenteVersiculo:null,pendenteEspia:null,versiculosUsados:[],pendenteAvanco:1,
  pendenteNomeEspecial:'',
  chatBotEm:Date.now()+14000
 };
 E.chat=[]; E.chatNaoLidas=0;
 E.progressoRegistrado=null;
 E.modo='partida';
 E.partida.aviso='Começou! Vez de '+
  E.partida.jogadores[E.partida.vez].nome+'.';
 agendarBot();
 publicarEstado();
 desenhar();
 salvarSnapshot();
}
function estadoPublico(){
 var p=E.partida;
 if(!p) return null;
 var maos={};
 p.jogadores.forEach(function(j){ maos[j.id]=j.mao; });
 return {id:p.id,fase:p.fase,corAtual:p.corAtual,vez:p.vez,
  sentido:p.sentido,vencedorId:p.vencedorId,aviso:p.aviso,
  efeitoVisual:p.efeitoVisual||null,
  topo:topoDescarte(p),monteCount:p.monte.length,
  ultimaCartaId:p.ultimaCartaId,comprouNaVez:p.comprouNaVez,
  pendenteGrito:p.pendenteGrito,pendenteVida:p.pendenteVida||null,
  pendenteVersiculo:p.pendenteVersiculo||null,
  pendenteEspia:p.pendenteEspia||null,maos:maos,
  jogadores:p.jogadores.map(function(j){
   return {id:j.id,nome:j.nome,emoji:j.emoji,bot:!!j.bot,
    numero:j.numero,cartas:j.mao.length,gritou:!!j.gritou};
  })};
}
function publicarEstado(){
 E.publica=estadoPublico();
 if(E.multi.ativo&&E.multi.host&&E.partida)
  enviarMulti('estado',E.publica);
}
function registrarProgressoFim(){
 var publica=E.publica;
 if(!publica||publica.fase!=='fim') return;
 if(E.progressoRegistrado===publica.id) return;
 var eu=publica.jogadores.filter(function(j){
  return j.id===E.multi.meuId; })[0];
 if(!eu) return; // espectador nao pontua
 E.progressoRegistrado=publica.id;
 var prog=obterProgresso();
 if(prog.ultimaPartidaPontuada===publica.id) return;
 prog.tentativas=(prog.tentativas||0)+1;
 if(publica.vencedorId===E.multi.meuId){
  prog.concluiu=(prog.concluiu||0)+1;
  prog.pontos=(prog.pontos||0)+1; // vencer = 1 ponto
 }
 prog.ultimaPartidaPontuada=publica.id;
 salvarProgresso(prog);
 limparSnapshotSeMeu();
}
// Penalidade do grito: quem ficou com 1 carta e nao gritou
// JESUS! dentro da janela de 8s compra 2. Antes do prazo
// nada acontece, mesmo se o proximo ja tiver jogado.
function aplicarPenalidadeGrito(){
 // Devolve o texto da penalidade para quem chamou juntar ao aviso
 // da jogada: sozinho em p.aviso ele era sobrescrito e sumia.
 var p=E.partida;
 if(!p||!p.pendenteGrito) return '';
 var agora=Date.now();
 var pendentes=listaPendenteGrito(p);
 var textos=[];
 p.pendenteGrito=pendentes.filter(function(item){
  if(item.ate>agora) return true; // ainda tem tempo pra gritar
  var jogador=jogadorPartida(item.id);
  if(jogador&&!jogador.gritou&&jogador.mao.length===1){
   comprarCartas(p,jogador,2);
   textos.push(jogador.nome+
    ' esqueceu de gritar JESUS! e comprou 2 cartas. 😅');
  }
  return false;
 });
 return textos.join(' ');
}
// Maior prazo de grito ainda aberto (bots esperam a janela).
function gritoAbertoAte(){
 var p=E.partida;
 if(!p||!p.pendenteGrito) return 0;
 var maior=0;
 listaPendenteGrito(p).forEach(function(item){
  if(item.ate>maior) maior=item.ate; });
 return maior;
}
function avancarVez(passos){
 var p=E.partida, n=p.jogadores.length;
 p.vez=((p.vez+p.sentido*(passos||1))%n+n)%n;
 p.comprouNaVez=null;
 agendarBot();
}
function agendarBot(){
 var p=E.partida;
 if(!p||p.fase!=='jogando') return;
 var atual=p.jogadores[p.vez];
 if(atual&&atual.bot){
  var agirEm=Date.now()+900+Math.random()*1100;
  // Bot espera a janela do grito fechar antes de jogar, pra
  // dar tempo de a pessoa apertar JESUS! com calma.
  var gritoAte=gritoAbertoAte();
  if(gritoAte>agirEm) agirEm=gritoAte+350;
  atual.botAgirEm=agirEm;
 }
}
function terminarPartida(vencedor){
 var p=E.partida;
 p.fase='fim'; p.vencedorId=vencedor.id; p.pendenteGrito=null;
 p.aviso='🏆 '+vencedor.nome+' venceu o Uno de Jesus!';
 publicarEstado();
 desenhar();
 registrarProgressoFim();
 if(E.multi.host) anunciarSalaAberta();
}
function finalizarJogada(jogador,avanco,avisoExtra,nomeEspecial){
 var p=E.partida;
 if(jogador.mao.length===0){
  publicarEstado();
  terminarPartida(jogador);
  return true;
 }
 if(jogador.mao.length===1&&!jogador.gritou){
  if(jogador.bot&&Math.random()<0.85){
   jogador.gritou=true;
   p.aviso=(avisoExtra?avisoExtra+' ':'')+
    jogador.nome+' gritou JESUS! ✝️';
  }else{
   marcarUmCarta(p,jogador);
   p.aviso=(avisoExtra?avisoExtra+' ':'')+
    jogador.nome+' ficou com 1 carta... 👀';
  }
 }else if(avisoExtra) p.aviso=avisoExtra;
 else p.aviso=jogador.nome+' jogou '+(nomeEspecial||'uma carta')+'.';
 avancarVez(avanco||1);
 publicarEstado();
 desenhar();
 salvarSnapshot();
 return true;
}
function marcarEfeito(jogador,emoji,texto,tipo){
 if(!E.partida||!texto) return;
 E.partida.efeitoVisual={id:Date.now()+'-'+Math.random().toString(36).slice(2,7),
  emoji:emoji||'✨',tipo:tipo||'poder',
  quemEmoji:jogador?jogador.emoji:'',
  quem:(jogador?jogador.emoji+' '+jogador.nome:''),texto:texto};
}
function jogarCarta(jogadorId,cartaId,corEscolhida,alvoId,cartaDadaId){
 var p=E.partida;
 if(!p||p.fase!=='jogando') return false;
 if(p.pendenteVida||p.pendenteVersiculo||p.pendenteEspia) return false;
 var jogador=p.jogadores[p.vez];
 if(!jogador||jogador.id!==String(jogadorId)) return false;
 var indice=-1;
 jogador.mao.forEach(function(c,i){ if(c.id===cartaId) indice=i; });
 if(indice<0) return false;
 var carta=jogador.mao[indice];
 if(!podeJogar(carta,p)) return false;
 if(p.comprouNaVez&&p.comprouNaVez!==carta.id) return false;
 var esp=carta.especial?ESPECIAIS[carta.especial]:null;
 var precisaCor=!!(esp&&esp.escolheCor);
 if(precisaCor&&!corPorId(corEscolhida)) return false;
 var alvo=null;
 // dar-carta com so 2 cartas na mao (a especial + 1) nao pede
 // alvo nem carta: a ultima nao pode ser dada, compra 1.
 var darSemEscolha=!!(esp&&esp.efeito==='dar-carta'&&
  jogador.mao.length<=2);
 if(esp&&esp.precisaAlvo&&!darSemEscolha){
  alvo=jogadorPartida(alvoId);
  if(!alvo||alvo.id===jogador.id||!alvo.mao.length) return false;
 }
 if(esp&&esp.precisaCartaDada&&!darSemEscolha){
  var dadaValida=jogador.mao.some(function(c){
   return c.id===cartaDadaId&&c.id!==carta.id; });
  if(!dadaValida) return false;
 }
 var avisoPenalidade=aplicarPenalidadeGrito();
 jogador.mao.splice(indice,1);
 p.descarte.push(carta);
 p.ultimaCartaId=carta.id;
 p.comprouNaVez=null;
 if(!precisaCor&&corPorId(carta.cor)) p.corAtual=carta.cor;
 var avisoExtra='', avanco=1, pendente=null;
 if(esp&&EFEITOS_ESPECIAIS[esp.efeito]){
  var ctx={partida:p,jogador:jogador,corEscolhida:corEscolhida,
   alvoId:alvo?alvo.id:null,cartaDadaId:cartaDadaId||null,
   avisoExtra:''};
  var resultado=EFEITOS_ESPECIAIS[esp.efeito](ctx)||{};
  avanco=resultado.avanco||1;
  pendente=resultado.pendente||null;
  avisoExtra=ctx.avisoExtra||'';
 }
 if(esp) marcarEfeito(jogador,esp.emoji,
  avisoExtra||(jogador.nome+' jogou '+esp.nome+'!'),esp.efeito);
 var nome=esp?(esp.emoji+' '+esp.nome):
  (corPorId(carta.cor).emoji+' '+carta.valor);
 if(pendente){
  p.pendenteAvanco=avanco;
  p.pendenteNomeEspecial=nome;
  p.aviso=(avisoPenalidade?avisoPenalidade+' ':'')+
   (avisoExtra||(jogador.nome+' jogou '+nome+'.'));
  publicarEstado();
  desenhar();
  salvarSnapshot();
  return true;
 }
 return finalizarJogada(jogador,avanco,
  (avisoPenalidade?avisoPenalidade+' ':'')+avisoExtra,nome);
}
// Vermelha Vida: quem jogou decide ficar com a carta removida
// ou devolver no monte (embaralhada de volta, sem virar a
// carta da mesa).
function decidirVida(jogadorId,decisao){
 var p=E.partida;
 if(!p||!p.pendenteVida) return false;
 if(p.pendenteVida.de!==String(jogadorId)) return false;
 var jogador=jogadorPartida(jogadorId);
 var alvo=jogadorPartida(p.pendenteVida.alvoId);
 var carta=p.pendenteVida.carta;
 p.pendenteVida=null;
 var avisoExtra;
 if(decisao==='ficar'){
  jogador.mao.push(carta);
  if(jogador.mao.length>1) jogador.gritou=false;
  avisoExtra='♥ '+jogador.nome+' ficou com a carta removida de '+(alvo?alvo.nome:'')+'.';
 }else{
  p.monte.push(carta);
  p.monte=embaralhar(p.monte);
  avisoExtra='♥ '+jogador.nome+' devolveu a carta removida no monte.';
 }
 marcarEfeito(jogador,'♥',avisoExtra,'vida');
 return finalizarJogada(jogador,p.pendenteAvanco||1,
  avisoExtra,p.pendenteNomeEspecial);
}
// Neutra Versiculo: leu, apertou Continuar, a vez passa sem
// efeito e a cor da mesa continua a mesma.
function continuarVersiculo(jogadorId){
 var p=E.partida;
 if(!p||!p.pendenteVersiculo) return false;
 if(p.pendenteVersiculo.de!==String(jogadorId)) return false;
 var jogador=jogadorPartida(jogadorId);
 var ref=p.pendenteVersiculo.ref;
 p.pendenteVersiculo=null;
 return finalizarJogada(jogador,p.pendenteAvanco||1,
  '📖 '+jogador.nome+' leu '+ref+' e passou a vez.',
  p.pendenteNomeEspecial);
}
// Amarela Espia: viu a mao do outro, apertou Continuar, a
// vez passa. So quem jogou ve as cartas na caixinha.
function continuarEspia(jogadorId){
 var p=E.partida;
 if(!p||!p.pendenteEspia) return false;
 if(p.pendenteEspia.de!==String(jogadorId)) return false;
 var jogador=jogadorPartida(jogadorId);
 var alvoNome=p.pendenteEspia.alvoNome;
 p.pendenteEspia=null;
 return finalizarJogada(jogador,p.pendenteAvanco||1,
  '👀 '+jogador.nome+' espiou a mão de '+alvoNome+' e passou a vez.',
  p.pendenteNomeEspecial);
}
function comprarNaVez(jogadorId){
 var p=E.partida;
 if(!p||p.fase!=='jogando'||p.pendenteVida||p.pendenteVersiculo||p.pendenteEspia) return false;
 var jogador=p.jogadores[p.vez];
 if(!jogador||jogador.id!==String(jogadorId)) return false;
 if(p.comprouNaVez) return false;
 var avisoPenalidade=aplicarPenalidadeGrito();
 var compradas=comprarCartas(p,jogador,1);
 if(!compradas.length){ avancarVez(1); }
 else if(podeJogar(compradas[0],p)){
  p.comprouNaVez=compradas[0].id;
  p.aviso=(avisoPenalidade?avisoPenalidade+' ':'')+
   jogador.nome+' comprou uma carta — pode jogar ela ou passar.';
  agendarBot();
 }else{
  p.aviso=(avisoPenalidade?avisoPenalidade+' ':'')+
   jogador.nome+' comprou uma carta e passou a vez.';
  avancarVez(1);
 }
 publicarEstado();
 desenhar();
 salvarSnapshot();
 return true;
}
function passarVez(jogadorId){
 var p=E.partida;
 if(!p||p.fase!=='jogando'||!p.comprouNaVez) return false;
 var jogador=p.jogadores[p.vez];
 if(!jogador||jogador.id!==String(jogadorId)) return false;
 var avisoPenalidade=aplicarPenalidadeGrito();
 p.aviso=(avisoPenalidade?avisoPenalidade+' ':'')+
  jogador.nome+' passou a vez.';
 avancarVez(1);
 publicarEstado();
 desenhar();
 salvarSnapshot();
 return true;
}
function gritarJesus(jogadorId){
 var p=E.partida;
 if(!p||p.fase!=='jogando') return false;
 var jogador=jogadorPartida(jogadorId);
 if(!jogador||jogador.mao.length!==1||jogador.gritou) return false;
 jogador.gritou=true;
 p.pendenteGrito=listaPendenteGrito(p).filter(
  function(item){ return item.id!==jogador.id; });
 p.aviso=jogador.nome+' gritou JESUS! ✝️';
 marcarEfeito(jogador,'✝️',jogador.nome+' gritou JESUS!','grito');
 if(jogador.id===E.multi.meuId){
  var prog=obterProgresso();
  prog.gritos=(prog.gritos||0)+1;
  salvarProgresso(prog);
 }
 publicarEstado();
 desenhar();
 return true;
}
function corMaisNaMao(jogador){
 var contagem={};
 jogador.mao.forEach(function(c){
  if(corPorId(c.cor)) contagem[c.cor]=(contagem[c.cor]||0)+1;
 });
 var melhor='azul', maior=-1;
 CORES.forEach(function(cor){
  if((contagem[cor.id]||0)>maior){
   maior=contagem[cor.id]||0; melhor=cor.id;
  }
 });
 return melhor;
}
function agirBot(bot){
 var p=E.partida;
 if(!p||p.fase!=='jogando') return;
 if(p.jogadores[p.vez]!==bot) return;
 var jogaveis=bot.mao.filter(function(c){
  return podeJogar(c,p)&&(!p.comprouNaVez||p.comprouNaVez===c.id);
 });
 if(!jogaveis.length){
  if(p.comprouNaVez) passarVez(bot.id);
  else comprarNaVez(bot.id);
  return;
 }
 // sensato: numero primeiro, especial colorida depois,
 // branca/preta guarda para quando precisar
 function peso(c){
  if(c.tipo==='numero') return 0;
  var esp=ESPECIAIS[c.especial];
  if(esp&&(esp.escolheCor||c.especial==='satanas')) return 2;
  return 1;
 }
 jogaveis.sort(function(a,b){ return peso(a)-peso(b); });
 var escolhida=jogaveis[0];
 var espEscolhida=escolhida.especial?ESPECIAIS[escolhida.especial]:null;
 var alvoId=null, cartaDadaId=null;
 if(espEscolhida&&espEscolhida.precisaAlvo&&
    !(espEscolhida.efeito==='dar-carta'&&bot.mao.length<=2)){
  // mira em quem tem menos cartas (mais perto de vencer):
  // troca/rouba/espia dele, ou empurra carta pra ele
  var alvos=p.jogadores.filter(function(j){
   return j.id!==bot.id&&j.mao.length; })
   .sort(function(a,b){ return a.mao.length-b.mao.length; });
  if(alvos.length) alvoId=alvos[0].id;
 }
 if(espEscolhida&&espEscolhida.precisaCartaDada&&bot.mao.length>2){
  // da a carta menos util: numero que nao casa, o maior;
  // guarda especial e coringa
  var candidatas=bot.mao.filter(function(c){
   return c.id!==escolhida.id; });
  candidatas.sort(function(a,b){
   function custo(c){
    if(c.tipo==='especial')
     return ESPECIAIS[c.especial]&&ESPECIAIS[c.especial].coringa?3:2;
    return podeJogar(c,p)?1:0;
   }
   return custo(a)-custo(b)||
    (b.valor||0)-(a.valor||0);
  });
  if(candidatas.length) cartaDadaId=candidatas[0].id;
 }
 jogarCarta(bot.id,escolhida.id,corMaisNaMao(bot),alvoId,cartaDadaId);
}
function tick(){
 if(!E) return;
 if(E.modo==='bloqueado'){
  var tempo=document.getElementById('juno-bloqueio-tempo');
  if(tempo) tempo.textContent=
   formatarRestante(E.avaliacao.bloqueadoAte-Date.now());
  if(!bloqueadoAgora()) verificarStatusAvaliacao();
  return;
 }
 if(E.pausado||!E.partida) return;
 if(E.multi.ativo&&!E.multi.host) return;
 var p=E.partida;
 if(p.fase!=='jogando') return;
 var textoPenalidade=aplicarPenalidadeGrito();
 if(textoPenalidade){
  p.aviso=textoPenalidade;
  publicarEstado();
  desenhar();
  salvarSnapshot();
 }
 if(p.pendenteVida){
  var decider=jogadorPartida(p.pendenteVida.de);
  if(decider&&decider.bot&&Date.now()>=(p.pendenteVida.botEm||0)){
   var alvoVida=jogadorPartida(p.pendenteVida.alvoId);
   var cartaVida=p.pendenteVida.carta;
   // fica se a carta e especial ou se devolver ajudaria quem
   // ja esta com pouca carta; senao devolve no monte
   var ficar=cartaVida.tipo==='especial'||
    (alvoVida&&alvoVida.mao.length<=1);
   decidirVida(decider.id,ficar?'ficar':'devolver');
  }
  return;
 }
 if(p.pendenteVersiculo){
  var leitor=jogadorPartida(p.pendenteVersiculo.de);
  if(leitor&&leitor.bot&&Date.now()>=(p.pendenteVersiculo.botEm||0))
   continuarVersiculo(leitor.id);
  return;
 }
 if(p.pendenteEspia){
  var espiao=jogadorPartida(p.pendenteEspia.de);
  if(espiao&&espiao.bot&&Date.now()>=(p.pendenteEspia.botEm||0))
   continuarEspia(espiao.id);
  return;
 }
 var atual=p.jogadores[p.vez];
 if(atual&&atual.bot&&atual.botAgirEm&&
    Date.now()>=atual.botAgirEm){
  atual.botAgirEm=0;
  agirBot(atual);
 }
 if(Date.now()>=(p.chatBotEm||0)){
  p.chatBotEm=Date.now()+16000+Math.random()*14000;
  var bots=p.jogadores.filter(function(j){ return j.bot; });
  if(bots.length&&Math.random()<0.6){
   var bot=escolher(bots);
   adicionarMensagemChat({id:bot.id,nome:bot.nome,
    emoji:bot.emoji,bot:true,
    texto:escolher(FRASES_BOT)},true);
  }
 }
}
function gerarCodigoSala(){
 var letras='ABCDEFGHJKMNPQRSTUVWXYZ23456789', codigo='';
 for(var i=0;i<5;i++) codigo+=letras[Math.floor(Math.random()*letras.length)];
 return codigo;
}
function enviarMulti(evento,payload){
 if(!E.multi.canal||!E.multi.conectado) return;
 try{
  var r=E.multi.canal.send({type:'broadcast',event:evento,payload:payload});
  if(r&&r.catch) r.catch(function(){});
 }catch(e){}
}
function salaPadraoPorCodigo(codigo){
 return SALAS_PADRAO.filter(function(s){
  return s.codigo===codigo; })[0]||null;
}
function textoDentroSala(total){
 if(total===null||total===undefined) return 'sala pública · entrar direto';
 if(total<=0) return 'ninguém dentro ainda';
 if(total>=4) return '4 de 4 dentro · lotada';
 return total+' de 4 dentro';
}
function garantirObservadoresSalas(){
 if(!E||E.modo!=='inicio') return;
 var cliente=obterSupabase(), usuario=obterUsuario();
 if(!cliente||!usuario||!usuario.id) return;
 if(!E.observadoresSalas) E.observadoresSalas={};
 var sessao=E;
 SALAS_PADRAO.forEach(function(sala){
  if(E.observadoresSalas[sala.codigo]) return;
  var obs={canal:null,total:null};
  E.observadoresSalas[sala.codigo]=obs;
  var canal;
  try{
   canal=cliente.channel('uno-'+sala.codigo,{
    config:{broadcast:{self:false},
     presence:{key:'observador-'+String(usuario.id)+'-'+sala.codigo}}});
  }catch(e){ return; }
  obs.canal=canal;
  var atualizar=function(){
   if(E!==sessao) return;
   var estado={};
   try{ estado=canal.presenceState()||{}; }catch(e){}
   obs.total=Object.keys(estado).filter(function(chave){
    return (estado[chave]||[]).length; }).length;
   var alvo=document.getElementById(
    'juno-sala-padrao-'+sala.codigo+'-dentro');
   if(alvo) alvo.textContent=textoDentroSala(obs.total);
  };
  try{ canal.on('presence',{event:'sync'},atualizar); }
  catch(e){ atualizar(); } // canal ja assinado: so le o estado
  try{
   canal.subscribe(function(status){
    if(E!==sessao) return;
    if(status==='SUBSCRIBED') atualizar();
   });
  }catch(e){}
 });
}
function pararObservadoresSalas(){
 if(!E||!E.observadoresSalas) return;
 var cliente=obterSupabase();
 Object.keys(E.observadoresSalas).forEach(function(codigo){
  var canal=E.observadoresSalas[codigo].canal;
  if(!canal) return;
  try{
   if(cliente&&cliente.removeChannel) cliente.removeChannel(canal);
   else if(canal.unsubscribe) canal.unsubscribe();
  }catch(e){}
 });
 E.observadoresSalas={};
}
function garantirDiretorioSalas(){
 if(!E) return null;
 if(!E.diretorio)
  E.diretorio={canal:null,conectado:false,salas:[],anunciando:false};
 if(E.diretorio.canal) return E.diretorio;
 var cliente=obterSupabase(), usuario=obterUsuario();
 if(!cliente||!usuario||!usuario.id) return E.diretorio;
 var sessao=E, canal;
 try{
  canal=cliente.channel('uno-salas-abertas',{
   config:{broadcast:{self:false},
    presence:{key:String(usuario.id)}}});
 }catch(e){ return E.diretorio; }
 E.diretorio.canal=canal;
 // O Salao de Jogos (aba Jogos) ja assina este mesmo canal de
 // salas abertas, e o Supabase devolve o canal ja assinado:
 // registrar presence de novo lanca erro. Era esse erro, sem
 // protecao, que matava a montagem da tela e deixava o corpo
 // vazio na primeira entrada (sair e entrar de novo funcionava
 // porque a saida removia o canal compartilhado).
 try{
  canal.on('presence',{event:'sync'},function(){
   if(E===sessao) atualizarDiretorioSalas();
  });
 }catch(e){
  // Canal compartilhado ja assinado: reaproveita como esta.
  var espera=0;
  var conferir=function(){
   if(E!==sessao||!E.diretorio||E.diretorio.canal!==canal) return;
   if(canal.state==='joined'){
    E.diretorio.conectado=true;
    atualizarDiretorioSalas(); anunciarSalaAberta();
    // Sem o sync proprio, confere a presence de tempos em tempos.
    E.diretorio.timer=setInterval(function(){
     if(E===sessao) atualizarDiretorioSalas();
    },4000);
    if(E.timers) E.timers.push(E.diretorio.timer);
   }else if(++espera<20) setTimeout(conferir,500);
  };
  conferir();
  return E.diretorio;
 }
 try{
  canal.subscribe(function(status){
   if(E!==sessao) return;
   if(status==='SUBSCRIBED'){
    E.diretorio.conectado=true;
    atualizarDiretorioSalas();
    anunciarSalaAberta();
   }else if(status==='CHANNEL_ERROR'||status==='TIMED_OUT'){
    E.diretorio.conectado=false;
   }
  });
 }catch(e){}
 return E.diretorio;
}
function atualizarDiretorioSalas(){
 if(!E||!E.diretorio||!E.diretorio.canal) return;
 var estado={};
 try{ estado=E.diretorio.canal.presenceState()||{}; }catch(e){}
 var salas=[];
 Object.keys(estado).forEach(function(chave){
  var entradas=estado[chave]||[];
  if(!entradas.length) return;
  var p=entradas[entradas.length-1];
  if(!p.codigo||salaPadraoPorCodigo(p.codigo)) return;
  salas.push({codigo:String(p.codigo),
   anfitriao:p.anfitriao||'Jogador',
   tamanhoSala:p.tamanhoSala||4,
   dentro:p.dentro||1,
   fase:p.fase||'lobby'});
 });
 salas.sort(function(a,b){
  if((a.fase==='lobby')!==(b.fase==='lobby'))
   return a.fase==='lobby'?-1:1;
  if(a.dentro!==b.dentro) return b.dentro-a.dentro;
  return a.anfitriao<b.anfitriao?-1:1;
 });
 E.diretorio.salas=salas;
 var botao=document.getElementById('juno-botao-salas');
 if(botao) botao.textContent='🔍 Pesquisar sala'+
  (salas.length?' ('+salas.length+')':'')+
  (E.mostrarSalasAbertas?' ▴':' ▾');
 var lista=document.getElementById('juno-salas-abertas');
 if(lista&&E.mostrarSalasAbertas) desenharListaSalasAbertas(lista);
}
function anunciarSalaAberta(){
 // Anuncia tambem a sala padrao: e assim que o Salao de Jogos
 // (embaixo da grade) mostra todas as salas ao vivo.
 if(!E||!E.multi.ativo||!E.multi.host) return;
 var diretorio=garantirDiretorioSalas();
 if(!diretorio||!diretorio.canal||!diretorio.conectado) return;
 try{
  diretorio.canal.track({codigo:E.multi.codigo,
   anfitriao:E.multi.meuNome,tamanhoSala:E.tamanhoSala,
   nomeSala:E.multi.nomeSala||'',
   pessoas:E.multi.presenca.map(function(p){ return p.nome; })
    .slice(0,10),
   dentro:Math.max(1,E.multi.presenca.length),fase:E.modo});
  diretorio.anunciando=true;
 }catch(e){}
}
function retirarSalaAberta(){
 if(!E||!E.diretorio||!E.diretorio.canal||
    !E.diretorio.anunciando) return;
 E.diretorio.anunciando=false;
 try{ if(E.diretorio.canal.untrack) E.diretorio.canal.untrack(); }
 catch(e){}
}
function pararDiretorioSalas(){
 if(!E||!E.diretorio) return;
 retirarSalaAberta();
 var canal=E.diretorio.canal;
 if(E.diretorio.timer) clearInterval(E.diretorio.timer);
 E.diretorio={canal:null,conectado:false,salas:[],anunciando:false};
 if(!canal) return;
 var cliente=obterSupabase();
 try{
  if(cliente&&cliente.removeChannel) cliente.removeChannel(canal);
  else if(canal.unsubscribe) canal.unsubscribe();
 }catch(e){}
}
function desenharListaSalasAbertas(lista){
 lista.innerHTML='';
 var salas=(E.diretorio&&E.diretorio.salas)||[];
 if(!salas.length){
  lista.appendChild(el('p','juno-texto',
   'Nenhuma sala aberta agora. Crie a sua aqui embaixo e ela '+
   'aparece nesta lista para os outros entrarem. 🙏'));
  return;
 }
 salas.forEach(function(sala){
  var botao=el('button','juno-sala-aberta');
  botao.type='button';
  var cresce=el('span','juno-cresce');
  cresce.appendChild(el('b','','🚪 Sala de '+sala.anfitriao));
  cresce.appendChild(el('span','',
   sala.dentro+' de '+sala.tamanhoSala+' dentro · '+
   (sala.fase==='lobby'?'esperando jogadores':'jogando agora')));
  botao.appendChild(cresce);
  botao.appendChild(el('span','juno-sala-entrar','Entrar'));
  botao.onclick=function(){ entrarNaSala(sala.codigo,false); };
  lista.appendChild(botao);
 });
}
function entrarNaSala(codigo,host,opcoes){
 garantirPodeJogar(function(pode){
  if(pode) entrarNaSalaInterno(codigo,host,opcoes);
 });
}
function entrarNaSalaInterno(codigo,host,opcoes){
 var cliente=obterSupabase(), usuario=obterUsuario();
 if(!cliente||!usuario||!usuario.id){
  E.avisoSala=!cliente?
   'Não consegui falar com o servidor da Rede agora, então a sala não abre. Jogar junto precisa de internet. Você pode jogar com bots agora.':
   'Para jogar junto é preciso estar com a sua conta da Rede aberta neste aparelho. Você pode jogar com bots agora.';
  desenhar(); return;
 }
 pararObservadoresSalas();
 sairDaSala();
 var padrao=salaPadraoPorCodigo(codigo);
 E.multi.ativo=true;
 E.multi.host=(padrao&&!(opcoes&&opcoes.restaurar))?false:!!host;
 E.multi.codigo=codigo;
 E.multi.padrao=!!padrao;
 E.multi.nomeSala=padrao?padrao.nome:
  ((opcoes&&opcoes.nomeSala)||'');
 E.multi.entrouEm=Date.now();
 var salaRestaurar=(opcoes&&opcoes.restaurar&&
   opcoes.restaurar.sala)||null;
 E.multi.sentado=!!(salaRestaurar&&salaRestaurar.sentado);
 E.multi.assento=salaRestaurar?(salaRestaurar.assento||0):0;
 E.multi.sentadoEm=E.multi.sentado?Date.now():0;
 E.multi.estadoPedidoPara=null;
 E.multi.meuId=String(usuario.id);
 E.multi.meuNome=usuario.nome||usuario.usuario||'Você';
 E.multi.presenca=[]; E.multi.conectado=false;
 garantirDiretorioSalas();
 var restaurar=(opcoes&&opcoes.restaurar)||null;
 if(restaurar){
  // Voltou pra mesma sala/partida onde estava (tela bloqueada,
  // outro app, pagina recarregada): anfitriao retoma a partida
  // com o prazo deslocado; convidado ve o estado salvo e pede
  // o atual ao anfitriao ao conectar.
  E.partida=restaurar.partida||null;
  E.publica=restaurar.publica||null;
  E.chat=restaurar.chat||[];
  E.totalSolo=restaurar.totalSolo||E.totalSolo;
  if(restaurar.sala){
   if(restaurar.sala.tamanhoSala)
    E.tamanhoSala=restaurar.sala.tamanhoSala;
   if(typeof restaurar.sala.completarBots==='boolean')
    E.completarBots=restaurar.sala.completarBots;
  }
  if(E.partida)
   deslocarPrazos(Date.now()-((opcoes&&opcoes.salvoEm)||Date.now()));
  E.publicaRecebidaEm=Date.now();
  E.modo=(E.partida||E.publica)?'partida':'lobby';
 }else{
  E.partida=null; E.publica=null;
  E.modo='lobby';
 }
 E.avisoSala='Falando com o servidor da Rede... 🙏';
 desenhar();
 var canal;
 try{
  canal=cliente.channel('uno-'+codigo,{
   config:{broadcast:{self:false},presence:{key:E.multi.meuId}}});
 }catch(e){
  E.multi.ativo=false; E.modo='inicio';
  E.avisoSala='Não consegui abrir a sala agora. Tente de novo ou jogue com bots.';
  desenhar(); return;
 }
 E.multi.canal=canal;
 var sessao=E, respondeu=false;
 canal.on('presence',{event:'sync'},function(){
  if(E===sessao&&E.multi.canal) atualizarPresenca();
 });
 canal.on('broadcast',{event:'estado'},function(msg){
  if(E!==sessao||E.multi.host) return;
  var novo=msg&&msg.payload;
  if(!novo) return;
  E.publica=novo;
  E.publicaRecebidaEm=Date.now();
  E.modo='partida';
  desenhar();
  registrarProgressoFim();
 });
 canal.on('broadcast',{event:'chat'},function(msg){
  var p=msg&&msg.payload;
  if(E!==sessao||!p||p.id===E.multi.meuId) return;
  adicionarMensagemChat(p,false);
 });
 canal.on('broadcast',{event:'acao'},function(msg){
  if(E!==sessao||!E.multi.host) return;
  receberAcao(msg&&msg.payload);
 });
 canal.on('broadcast',{event:'lobby'},function(msg){
  var p=msg&&msg.payload;
  if(E!==sessao||E.multi.host||!p) return;
  if(p.de&&E.multi.hostId&&p.de!==E.multi.hostId) return;
  if(p.tamanhoSala) E.tamanhoSala=Math.max(2,Math.min(4,p.tamanhoSala));
  if(typeof p.completarBots==='boolean') E.completarBots=p.completarBots;
  if(E.modo==='lobby') desenhar();
 });
 canal.on('broadcast',{event:'voz'},function(msg){
  if(E===sessao) receberSinalVoz(msg&&msg.payload);
 });
 var timerFalha=setTimeout(function(){
  if(E!==sessao||respondeu) return;
  respondeu=true; sairDaSala(); E.modo='inicio';
  E.avisoSala='A sala não respondeu (sem internet?). Tente de novo ou jogue com bots.';
  desenhar();
 },9000);
 E.timers.push(timerFalha);
 try{
  canal.subscribe(function(status){
   if(E!==sessao) return;
   if(status==='SUBSCRIBED'){
    respondeu=true; clearTimeout(timerFalha);
    E.multi.conectado=true; E.avisoSala='';
    if(E.callbacks.aoEntrarSala){
     try{ E.callbacks.aoEntrarSala(codigo); }catch(e){}
    }
    anunciarPresenca();
    atualizarBotaoMicrofone();
    desenhar();
    if(E.multi.host){ enviarLobby(); anunciarSalaAberta(); }
    else enviarMulti('acao',{tipo:'pedir-estado',de:E.multi.meuId});
    if(opcoes&&opcoes.restaurar){
     if(E.multi.host&&E.partida) publicarEstado();
     if(!E.multi.host&&E.modo==='partida'){
      // anfitriao nao voltou: nao fica preso numa partida morta;
      // volta pro lobby da mesma sala e pode comecar outra
      var timerSemHost=setTimeout(function(){
       if(E!==sessao||E.multi.host||E.modo!=='partida') return;
       if(E.multi.presenca.some(function(p){ return p.host; })) return;
       E.partida=null; E.publica=null;
       E.modo='lobby';
       E.avisoSala='O anfitrião saiu enquanto você estava fora e a partida acabou. Quem ficou pode começar outra aqui. 🙏';
       limparSnapshotSeMeu();
       atualizarPresenca(); desenhar();
      },5000);
      E.timers.push(timerSemHost);
     }
    }
   }else if(status==='CHANNEL_ERROR'||status==='TIMED_OUT'){
    if(respondeu) return;
    respondeu=true; clearTimeout(timerFalha);
    sairDaSala(); E.modo='inicio';
    E.avisoSala='Não consegui abrir a sala agora (precisa de internet). Tente de novo ou jogue com bots.';
    desenhar();
   }
  });
 }catch(e){
  clearTimeout(timerFalha); sairDaSala(); E.modo='inicio';
  E.avisoSala='Não consegui abrir a sala agora. Tente de novo ou jogue com bots.';
  desenhar();
 }
}
function anunciarPresenca(){
 if(!E.multi.canal||!E.multi.conectado) return;
 try{
  E.multi.canal.track({id:E.multi.meuId,nome:E.multi.meuNome,
   host:E.multi.host,voz:!!(E.voz&&E.voz.ligado),
   sentado:!!E.multi.sentado,assento:E.multi.assento||0,
   sentadoEm:E.multi.sentadoEm||0,
   entrouEm:E.multi.entrouEm||0,
   tamanhoSala:E.tamanhoSala,completarBots:E.completarBots});
 }catch(e){}
}
function enviarLobby(){
 if(!E.multi.host) return;
 enviarMulti('lobby',{de:E.multi.meuId,tamanhoSala:E.tamanhoSala,
  completarBots:E.completarBots});
 anunciarPresenca();
 anunciarSalaAberta();
}
function maisAntigoDaSala(lista){
 return lista.slice().sort(function(a,b){
  if((a.entrouEm||0)!==(b.entrouEm||0))
   return (a.entrouEm||0)-(b.entrouEm||0);
  return a.id<b.id?-1:1;
 })[0]||null;
}
function atualizarPresenca(){
 var estado={};
 try{ estado=E.multi.canal.presenceState()||{}; }catch(e){}
 var lista=[];
 Object.keys(estado).forEach(function(chave){
  var entradas=estado[chave]||[];
  if(entradas.length){
   var p=entradas[entradas.length-1];
   lista.push({id:String(p.id||chave),nome:p.nome||'Jogador',
    host:!!p.host,voz:!!p.voz,entrouEm:p.entrouEm||0,
    sentado:!!p.sentado,assento:p.assento||0,
    sentadoEm:p.sentadoEm||0,
    tamanhoSala:p.tamanhoSala,completarBots:p.completarBots});
  }
 });
 lista.sort(function(a,b){
  if(a.host!==b.host) return a.host?-1:1;
  return a.nome<b.nome?-1:1;
 });
 var hostAntes=E.multi.hostId;
 E.multi.presenca=lista;
 if(E.multi.sentado&&E.multi.assento){
  var conflito=lista.some(function(p){
   return p.id!==E.multi.meuId&&p.sentado&&
    p.assento===E.multi.assento&&
    ((p.sentadoEm||0)<(E.multi.sentadoEm||0)||
     ((p.sentadoEm||0)===(E.multi.sentadoEm||0)&&
      p.id<E.multi.meuId));
  });
  if(conflito){
   E.multi.sentado=false; E.multi.assento=0; E.multi.sentadoEm=0;
   anunciarPresenca();
  }
 }
 var anfitrioes=lista.filter(function(p){ return p.host; });
 if(anfitrioes.length>1&&E.modo==='lobby'){
  var vencedor=maisAntigoDaSala(anfitrioes);
  if(E.multi.host&&vencedor.id!==E.multi.meuId){
   E.multi.host=false;
   anunciarPresenca();
   retirarSalaAberta();
  }
  anfitrioes=[vencedor];
 }
 var hostAtual=anfitrioes[0]||null;
 E.multi.hostId=hostAtual?hostAtual.id:null;
 if(hostAtual&&E.timerEleicao){
  clearTimeout(E.timerEleicao); E.timerEleicao=null;
 }
 if(!E.multi.host&&hostAtual){
  if(hostAtual.tamanhoSala) E.tamanhoSala=hostAtual.tamanhoSala;
  if(typeof hostAtual.completarBots==='boolean')
   E.completarBots=hostAtual.completarBots;
  if(E.multi.conectado&&
     E.multi.estadoPedidoPara!==hostAtual.id){
   E.multi.estadoPedidoPara=hostAtual.id;
   enviarMulti('acao',{tipo:'pedir-estado',de:E.multi.meuId});
  }
 }
 if(hostAntes&&hostAntes!==E.multi.meuId&&
    !lista.some(function(p){ return p.id===hostAntes; })&&
    E.modo==='partida'&&E.publica&&E.publica.fase!=='fim'){
  E.partida=null; E.publica=null;
  fecharChatJanela();
  E.modo='lobby';
  E.avisoSala='O anfitrião saiu e a partida acabou. Quem ficou pode começar outra aqui. 🙏';
 }
 if(!hostAtual&&lista.length&&E.modo==='lobby'&&
    !E.timerEleicao){
  var sessao=E;
  E.timerEleicao=setTimeout(function(){
   if(E!==sessao) return;
   E.timerEleicao=null;
   if(E.modo!=='lobby'||E.multi.host) return;
   if(E.multi.presenca.some(function(p){ return p.host; }))
    return;
   var escolhido=maisAntigoDaSala(E.multi.presenca);
   if(escolhido&&escolhido.id===E.multi.meuId){
    E.multi.host=true;
    anunciarPresenca();
    enviarLobby();
    desenhar();
   }
  },900);
  E.timers.push(E.timerEleicao);
 }
 if(E.multi.host&&E.partida) publicarEstado();
 if(E.multi.host) anunciarSalaAberta();
 if(E.modo==='lobby') desenhar();
 else atualizarQuemFalando();
}

function receberAcao(p){
 if(!p||!p.de) return;
 if(p.tipo==='pedir-estado'){
  if(E.partida) publicarEstado();
  return;
 }
 if(p.tipo==='chat'){
  var jogador=jogadorPartida(p.de);
  var presenca=E.multi.presenca.filter(function(x){
   return x.id===String(p.de); })[0];
  var msg={id:String(p.de),
   nome:(jogador&&jogador.nome)||(presenca&&presenca.nome)||'Jogador',
   emoji:(jogador&&jogador.emoji)||'😀',bot:false,
   texto:String(p.texto||'').slice(0,240)};
  if(msg.texto&&!contemOfensa(msg.texto)){
   adicionarMensagemChat(msg,false);
   enviarMulti('chat',msg);
  }
  return;
 }
 if(!E.partida) return;
 if(p.tipo==='jogar') jogarCarta(p.de,p.cartaId,p.corEscolhida,p.alvoId,p.cartaDadaId);
 else if(p.tipo==='comprar') comprarNaVez(p.de);
 else if(p.tipo==='passar') passarVez(p.de);
 else if(p.tipo==='gritar') gritarJesus(p.de);
 else if(p.tipo==='vida-decisao') decidirVida(p.de,p.decisao);
 else if(p.tipo==='versiculo-continuar') continuarVersiculo(p.de);
 else if(p.tipo==='espia-continuar') continuarEspia(p.de);
}

function sairDaSala(){
 if(!E||!E.multi) return;
 desligarVozTotal();
 retirarSalaAberta();
 if(E.timerEleicao){ clearTimeout(E.timerEleicao); E.timerEleicao=null; }
 var canal=E.multi.canal;
 E.multi.canal=null; E.multi.conectado=false; E.multi.ativo=false;
 E.multi.presenca=[]; E.multi.hostId=null;
 E.multi.padrao=false; E.multi.nomeSala='';
 E.multi.sentado=false; E.multi.assento=0; E.multi.sentadoEm=0;
 E.multi.estadoPedidoPara=null;
 atualizarBotaoMicrofone();
 if(canal){
  try{ if(canal.untrack) canal.untrack(); }catch(e){}
  var cliente=obterSupabase();
  try{
   if(cliente&&cliente.removeChannel) cliente.removeChannel(canal);
   else if(canal.unsubscribe) canal.unsubscribe();
  }catch(e){}
 }
}
function sentadosDaSala(){
 return E.multi.presenca.filter(function(p){
  return p.sentado&&p.assento>=1&&p.assento<=4;
 }).sort(function(a,b){ return a.assento-b.assento; });
}
function alternarAssento(numero){
 if(E.modo!=='lobby'||!E.multi.conectado) return;
 if(E.multi.sentado&&E.multi.assento===numero){
  E.multi.sentado=false; E.multi.assento=0; E.multi.sentadoEm=0;
 }else{
  var ocupado=E.multi.presenca.some(function(p){
   return p.id!==E.multi.meuId&&p.sentado&&p.assento===numero; });
  if(ocupado||numero>E.tamanhoSala) return;
  E.multi.sentado=true; E.multi.assento=numero;
  E.multi.sentadoEm=Date.now();
 }
 anunciarPresenca();
 // mostra na hora, sem esperar a volta da presenca
 E.multi.presenca=E.multi.presenca.map(function(p){
  if(p.id!==E.multi.meuId) return p;
  return Object.assign({},p,{sentado:E.multi.sentado,
   assento:E.multi.assento});
 });
 desenhar();
}
function comecarPartidaSala(){
 garantirPodeJogar(function(pode){
  if(pode) comecarPartidaSalaInterno();
 });
}
function comecarPartidaSalaInterno(){
 if(!E.multi.host) return;
 var jogadores=sentadosDaSala().slice(0,E.tamanhoSala)
  .map(function(p){
   return novoJogador(p.id,p.nome,
    EMOJIS_JOGADOR[(p.assento-1)%4],false,p.assento);
  });
 if(!jogadores.some(function(j){ return j.id===E.multi.meuId; })){
  E.avisoSala='Sente num assento para começar a partida. 🪑';
  desenhar(); return;
 }
 if(E.completarBots){
  var ocupados=jogadores.map(function(j){ return j.numero; });
  var bots=embaralhar(BOTS), bi=0;
  for(var assento=1;assento<=E.tamanhoSala&&bi<bots.length;assento++){
   if(ocupados.indexOf(assento)>=0) continue;
   jogadores.push(novoJogador('bot-'+bots[bi].nome,bots[bi].nome,
    bots[bi].emoji,true,assento));
   bi++;
  }
 }
 if(jogadores.length<2){
  E.avisoSala='Precisa de pelo menos 2 jogadores sentados. Ligue "completar com bots" ou espere mais gente sentar.';
  desenhar(); return;
 }
 E.modo='partida'; E.avisoSala='';
 anunciarSalaAberta();
 comecarPartida(jogadores);
}
function comecarPartidaSolo(){
 garantirPodeJogar(function(pode){
  if(pode) comecarPartidaSoloInterno();
 });
}
function comecarPartidaSoloInterno(){
 pararObservadoresSalas();
 pararDiretorioSalas();
 sairDaSala();
 E.multi.ativo=false; E.multi.host=true;
 E.multi.meuId='eu'; E.multi.meuNome=meuNome();
 var jogadores=[novoJogador('eu',E.multi.meuNome,'😀',false)];
 embaralhar(BOTS).slice(0,E.totalSolo-1).forEach(function(b){
  jogadores.push(novoJogador('bot-'+b.nome,b.nome,b.emoji,true));
 });
 jogadores=embaralhar(jogadores);
 jogadores.forEach(function(j,i){ j.numero=i+1; });
 E.modo='partida';
 comecarPartida(jogadores);
}

function acaoMinha(tipo,extra){
 if(E.multi.ativo&&!E.multi.host){
  var payload={tipo:tipo,de:E.multi.meuId};
  if(extra) for(var k in extra) payload[k]=extra[k];
  enviarMulti('acao',payload);
  return;
 }
 if(tipo==='jogar')
  jogarCarta(E.multi.meuId,extra.cartaId,extra.corEscolhida,extra.alvoId,extra.cartaDadaId);
 else if(tipo==='vida-decisao') decidirVida(E.multi.meuId,extra.decisao);
 else if(tipo==='versiculo-continuar') continuarVersiculo(E.multi.meuId);
 else if(tipo==='espia-continuar') continuarEspia(E.multi.meuId);
 else if(tipo==='comprar') comprarNaVez(E.multi.meuId);
 else if(tipo==='passar') passarVez(E.multi.meuId);
 else if(tipo==='gritar') gritarJesus(E.multi.meuId);
}

function adicionarMensagemChat(msg,ehBotDoAnfitriao){
 if(!E) return;
 msg.em=Date.now();
 E.chat.push(msg);
 if(E.chat.length>120) E.chat=E.chat.slice(-120);
 if(ehBotDoAnfitriao&&E.multi.ativo&&E.multi.host)
  enviarMulti('chat',msg);
 if(E.chatAberto) desenharMensagensChat();
 else if(E.modo!=='lobby'){
  E.chatNaoLidas=(E.chatNaoLidas||0)+1;
  var botao=document.getElementById('juno-chat-btn');
  if(botao) botao.textContent='💬 Chat'+
   (E.chatNaoLidas?' ('+E.chatNaoLidas+')':'');
 }
 atualizarChatSalaPadrao();
}
function enviarMensagemChat(texto){
 texto=String(texto||'').trim().slice(0,240);
 if(!texto) return false;
 if(contemOfensa(texto)){
  E.chatAviso='Aqui é uma comunidade cristã: essa mensagem '+
   'tem palavra imprópria e não foi enviada. 🙏';
  return false;
 }
 E.chatAviso='';
 var eu=E.publica?E.publica.jogadores.filter(function(j){
  return j.id===E.multi.meuId; })[0]:null;
 var msg={id:E.multi.meuId,nome:E.multi.meuNome||meuNome(),
  emoji:(eu&&eu.emoji)||'😀',bot:false,texto:texto};
 adicionarMensagemChat(msg,false);
 if(E.multi.ativo&&E.multi.host) enviarMulti('chat',msg);
 else if(E.multi.ativo)
  enviarMulti('acao',{tipo:'chat',de:E.multi.meuId,texto:texto});
 else{
  // solo: um bot responde de vez em quando
  if(Math.random()<0.45&&E.partida){
   var bots=E.partida.jogadores.filter(function(j){ return j.bot; });
   if(bots.length){
    var bot=escolher(bots), sessao=E;
    var timer=setTimeout(function(){
     if(E!==sessao||!E.partida) return;
     adicionarMensagemChat({id:bot.id,nome:bot.nome,
      emoji:bot.emoji,bot:true,
      texto:escolher(FRASES_BOT)},false);
    },900+Math.random()*1600);
    E.timers.push(timer);
   }
  }
 }
 return true;
}
function campoAntiSenha(campo,nomeNeutro){
 campo.name=nomeNeutro;
 campo.type='text';
 campo.setAttribute('autocomplete','off');
 campo.setAttribute('autocorrect','off');
 campo.setAttribute('spellcheck','false');
 campo.setAttribute('aria-autocomplete','none');
 campo.setAttribute('data-form-type','other');
 campo.setAttribute('data-lpignore','true');
 campo.setAttribute('data-1p-ignore','true');
 campo.setAttribute('data-bwignore','true');
 if(!E.campoTocou) campo.readOnly=true;
 function liberar(){
  E.campoTocou=true;
  if(campo.readOnly)
   setTimeout(function(){ campo.readOnly=false; },60);
 }
 campo.addEventListener('pointerdown',liberar);
 campo.addEventListener('touchstart',liberar,{passive:true});
 return liberar;
}
function desenharMensagensChat(){
 var caixa=document.getElementById('juno-chat-msgs');
 if(!caixa) return;
 caixa.innerHTML='';
 if(!E.chat.length)
  caixa.appendChild(el('div','juno-msg sistema',
   'Sem mensagens ainda.'));
 E.chat.forEach(function(msg){
  var minha=msg.id===E.multi.meuId;
  var balao=el('div','juno-msg'+(minha?' minha':''));
  var nome=el('button','juno-msg-nome',
   (msg.emoji||'😀')+' '+msg.nome+(msg.bot?' 🤖':'')+
   (minha?' (você)':''));
  nome.type='button';
  nome.title=minha||msg.bot?'':'Toque para denunciar';
  nome.onclick=function(){
   if(!minha&&!msg.bot)
    abrirOpcoesJogador({id:msg.id,nome:msg.nome,
     emoji:msg.emoji,bot:false});
  };
  balao.appendChild(nome);
  balao.appendChild(document.createTextNode(msg.texto));
  caixa.appendChild(balao);
 });
 caixa.scrollTop=caixa.scrollHeight;
 var aviso=document.getElementById('juno-chat-aviso');
 if(aviso) aviso.textContent=E.chatAviso||'';
}
function abrirChatJanela(){
 fecharChatJanela();
 E.chatAberto=true;
 E.chatNaoLidas=0;
 var janela=el('div','juno-chat-janela');
 janela.id='juno-chat-janela';
 var topo=el('div','juno-chat-topo');
 topo.appendChild(el('b','','💬 Chat'));
 var fechar=el('button','juno-chat-x','✕');
 fechar.type='button';
 fechar.setAttribute('aria-label','Fechar o chat e voltar à mesa');
 fechar.onclick=function(){ fecharChatJanela(); desenhar(); };
 topo.appendChild(fechar);
 var msgs=el('div','juno-chat-msgs');
 msgs.id='juno-chat-msgs';
 var aviso=el('div','juno-chat-aviso');
 aviso.id='juno-chat-aviso';
 var barra=el('div','juno-chat-barra');
 var campo=document.createElement('input');
 campo.id='juno-chat-campo';
 campo.className='juno-chat-campo';
 campo.maxLength=240;
 campo.placeholder='Escrever mensagem...';
 campo.setAttribute('enterkeyhint','send');
 campoAntiSenha(campo,'mensagem-jogo');
 campo.value=E.rascunhoChat||'';
 campo.oninput=function(){ E.rascunhoChat=campo.value; };
 var enviar=el('button','juno-chat-enviar','➤');
 enviar.type='button';
 enviar.setAttribute('aria-label','Enviar mensagem');
 function mandar(){
  if(enviarMensagemChat(campo.value)){
   campo.value=''; E.rascunhoChat='';
  }
  desenharMensagensChat();
  try{ campo.focus(); }catch(e){}
 }
 enviar.onclick=mandar;
 campo.onkeydown=function(ev){
  if(ev.key==='Enter'){ ev.preventDefault(); mandar(); }
 };
 barra.append(campo,enviar);
 janela.append(topo,msgs,aviso,barra);
 E.raiz.appendChild(janela);
 desenharMensagensChat();
}
function fecharChatJanela(){
 E.chatAberto=false;
 var janela=document.getElementById('juno-chat-janela');
 if(janela&&janela.parentNode)
  janela.parentNode.removeChild(janela);
}

// ===== Voz entre jogadores da sala (WebRTC, igual aos outros) =====
var STUN_VOZ=[{urls:'stun:stun.l.google.com:19302'},
 {urls:'stun:stun1.l.google.com:19302'}];
function textoBotaoMicrofone(){
 return E&&E.voz.ligado?'🎤 Microfone ligado ✓':'🎤 Microfone da sala';
}
function avisarVoz(texto){
 var aviso=document.getElementById('juno-voz-aviso');
 if(!aviso||!E) return;
 aviso.textContent=texto;
 aviso.style.display='block';
 clearTimeout(E.voz.timerAviso);
 var sessao=E;
 E.voz.timerAviso=setTimeout(function(){
  if(E===sessao) aviso.style.display='none';
 },5200);
}
function atualizarBotaoMicrofone(){
 var mic=document.getElementById('juno-microfone-topo');
 if(!mic||!E) return;
 mic.textContent=E.voz.ligado?'🎙️':'🔇';
 mic.classList.toggle('juno-mic-ligado',!!E.voz.ligado);
 mic.setAttribute('aria-pressed',E.voz.ligado?'true':'false');
 mic.setAttribute('aria-label',E.voz.ligado?
  'Desligar microfone':'Ativar microfone para conversar na sala');
}
function enviarSinalVoz(para,tipo,extra){
 var payload={de:E.multi.meuId,para:para||null,tipo:tipo,
  nome:E.multi.meuNome};
 if(extra) for(var k in extra) payload[k]=extra[k];
 enviarMulti('voz',payload);
}
function alternarMicrofone(){
 if(!E) return Promise.resolve(false);
 if(E.voz.ligado){ desligarMicrofone(); return Promise.resolve(false); }
 if(!E.multi.ativo||!E.multi.conectado){
  avisarVoz('O microfone é para conversar na sala: entre numa sala com código e ative por aqui. 🎙️');
  return Promise.resolve(false);
 }
 if(E.voz.pedindo) return Promise.resolve(false);
 var midia=navigator.mediaDevices;
 if(!midia||!midia.getUserMedia||typeof RTCPeerConnection==='undefined'){
  avisarVoz('Este aparelho/navegador não liberou microfone aqui. Sem problema: o jogo continua normal. 🙏');
  return Promise.resolve(false);
 }
 E.voz.pedindo=true;
 var sessao=E;
 return midia.getUserMedia({audio:{echoCancellation:true,
   noiseSuppression:true,autoGainControl:true},video:false})
  .then(function(stream){
   if(E!==sessao){ pararStream(stream); return false; }
   E.voz.pedindo=false; E.voz.stream=stream;
   E.voz.analisadorLocal=null; E.voz.ligado=true;
   atualizarBotaoMicrofone(); anunciarPresenca(); monitorarNivelVoz();
   var trilhaNova=stream.getAudioTracks()[0];
   for(var idPar in E.voz.pares){
    var parExistente=E.voz.pares[idPar];
    if(parExistente.remetente&&trilhaNova){
     try{
      var troca=parExistente.remetente.replaceTrack(trilhaNova);
      if(troca&&troca.catch) troca.catch(function(){});
     }catch(e){}
    }
   }
   E.multi.presenca.forEach(function(p){
    if(p.id!==E.multi.meuId) chamarParaVoz(p.id);
   });
   avisarVoz('🎙️ Microfone ligado: quem está na sala ouve você.');
   desenhar();
   return true;
  })
  .catch(function(){
   if(E===sessao) E.voz.pedindo=false;
   avisarVoz('Microfone não liberado (permissão negada ou sem microfone). Sem problema: o jogo continua normal e você ainda ouve quem ligar o dele. 🙏');
   return false;
  });
}
function pararStream(stream){
 if(!stream) return;
 try{ stream.getTracks().forEach(function(t){
  try{ t.stop(); }catch(e){} }); }catch(e){}
}
function desligarMicrofone(){
 if(!E) return;
 E.voz.ligado=false;
 pararStream(E.voz.stream); E.voz.stream=null;
 E.voz.analisadorLocal=null;
 for(var id in E.voz.pares){
  var par=E.voz.pares[id];
  if(par.remetente){
   try{
    var r=par.remetente.replaceTrack(null);
    if(r&&r.catch) r.catch(function(){});
   }catch(e){}
  }
 }
 E.voz.falando[E.multi.meuId]=false;
 atualizarQuemFalando(); atualizarBotaoMicrofone(); anunciarPresenca();
 avisarVoz('🔇 Microfone desligado. Você ainda ouve a sala.');
 desenhar();
}
function desligarVozTotal(){
 if(!E||!E.voz) return;
 if(E.multi.ativo&&E.multi.conectado) enviarSinalVoz(null,'tchau');
 E.voz.ligado=false;
 pararStream(E.voz.stream); E.voz.stream=null;
 E.voz.analisadorLocal=null;
 for(var id in E.voz.pares) fecharParVoz(id);
 E.voz.pares={}; E.voz.falando={};
 clearInterval(E.voz.timerNivel); E.voz.timerNivel=0;
 atualizarQuemFalando(); atualizarBotaoMicrofone();
}
function chamarParaVoz(id){
 if(!E.voz.ligado) return;
 if(String(E.multi.meuId)<String(id)){
  if(garantirParVoz(id)) ofertarVoz(id);
 }else enviarSinalVoz(id,'pronto');
}
function garantirParVoz(id){
 var par=E.voz.pares[id];
 if(par) return par;
 if(typeof RTCPeerConnection==='undefined') return null;
 var pc;
 try{ pc=new RTCPeerConnection({iceServers:STUN_VOZ}); }
 catch(e){ return null; }
 par={pc:pc,remetente:null,audio:null,analisador:null,
  filaIce:[],ofertando:false};
 E.voz.pares[id]=par;
 var sessao=E;
 if(E.voz.ligado&&E.voz.stream){
  E.voz.stream.getAudioTracks().forEach(function(trilha){
   par.remetente=pc.addTrack(trilha,E.voz.stream);
  });
 }else if(pc.addTransceiver){
  var trans=pc.addTransceiver('audio',{direction:'recvonly'});
  par.remetente=trans&&trans.sender;
 }
 pc.onicecandidate=function(ev){
  if(E!==sessao||!ev.candidate) return;
  var c=ev.candidate;
  enviarSinalVoz(id,'ice',{candidato:{candidate:c.candidate,
   sdpMid:c.sdpMid,sdpMLineIndex:c.sdpMLineIndex}});
 };
 pc.ontrack=function(ev){
  if(E!==sessao) return;
  var stream=(ev.streams&&ev.streams[0])||null;
  if(!stream&&typeof MediaStream!=='undefined'&&ev.track)
   stream=new MediaStream([ev.track]);
  if(!stream) return;
  if(!par.audio){
   par.audio=document.createElement('audio');
   par.audio.autoplay=true;
   par.audio.setAttribute('playsinline','');
   par.audio.style.display='none';
   if(E.tela) E.tela.appendChild(par.audio);
  }
  par.audio.srcObject=stream;
  var tocando=par.audio.play&&par.audio.play();
  if(tocando&&tocando.catch) tocando.catch(function(){});
  par.analisador=criarAnalisadorVoz(stream);
  monitorarNivelVoz();
 };
 pc.onconnectionstatechange=function(){
  if(E!==sessao) return;
  if(pc.connectionState==='failed'){
   avisarVoz('A voz com um jogador não conectou nesta rede (pode ser bloqueio da internet). O jogo continua normal. 🙏');
   fecharParVoz(id);
  }else if(pc.connectionState==='closed') fecharParVoz(id);
 };
 return par;
}
function ofertarVoz(id){
 var par=garantirParVoz(id);
 if(!par||par.ofertando) return;
 var pc=par.pc;
 if(pc.signalingState&&pc.signalingState!=='stable') return;
 par.ofertando=true;
 var sessao=E;
 pc.createOffer().then(function(oferta){
  return pc.setLocalDescription(oferta);
 }).then(function(){
  par.ofertando=false;
  if(E!==sessao) return;
  var local=pc.localDescription;
  if(local) enviarSinalVoz(id,'oferta',{sdp:{type:local.type,sdp:local.sdp}});
 }).catch(function(){ par.ofertando=false; });
}
function receberSinalVoz(p){
 if(!p||!p.de||p.de===E.multi.meuId) return;
 if(p.para&&p.para!==E.multi.meuId) return;
 var id=String(p.de);
 if(p.tipo==='tchau'){ fecharParVoz(id); return; }
 if(p.tipo==='pronto'){
  if(String(E.multi.meuId)<id&&garantirParVoz(id)) ofertarVoz(id);
  return;
 }
 if(p.tipo==='oferta'&&p.sdp){
  var par=garantirParVoz(id);
  if(!par) return;
  var pc=par.pc, sessao=E, precisaRenegociar=false;
  if(E.voz.ligado&&E.voz.stream&&par.remetente&&!par.remetente.track){
   var trilha=E.voz.stream.getAudioTracks()[0];
   if(trilha){
    try{
     var troca=par.remetente.replaceTrack(trilha);
     if(troca&&troca.catch) troca.catch(function(){});
    }catch(e){}
    precisaRenegociar=true;
   }
  }
  pc.setRemoteDescription(new RTCSessionDescription(p.sdp))
   .then(function(){ return pc.createAnswer(); })
   .then(function(resposta){ return pc.setLocalDescription(resposta); })
   .then(function(){
    if(E!==sessao) return;
    esvaziarFilaIce(par);
    var local=pc.localDescription;
    if(local) enviarSinalVoz(id,'resposta',
     {sdp:{type:local.type,sdp:local.sdp}});
    if(precisaRenegociar) ofertarVoz(id);
   }).catch(function(){});
  return;
 }
 if(p.tipo==='resposta'&&p.sdp){
  var parResp=E.voz.pares[id];
  if(!parResp) return;
  parResp.pc.setRemoteDescription(new RTCSessionDescription(p.sdp))
   .then(function(){ esvaziarFilaIce(parResp); }).catch(function(){});
  return;
 }
 if(p.tipo==='ice'&&p.candidato){
  var parIce=E.voz.pares[id];
  if(!parIce) return;
  if(parIce.pc.remoteDescription)
   parIce.pc.addIceCandidate(new RTCIceCandidate(p.candidato))
    .catch(function(){});
  else parIce.filaIce.push(p.candidato);
 }
}
function esvaziarFilaIce(par){
 var fila=par.filaIce||[];
 par.filaIce=[];
 fila.forEach(function(candidato){
  try{ par.pc.addIceCandidate(new RTCIceCandidate(candidato))
   .catch(function(){}); }catch(e){}
 });
}
function fecharParVoz(id){
 if(!E||!E.voz) return;
 var par=E.voz.pares[id];
 if(!par) return;
 delete E.voz.pares[id];
 delete E.voz.falando[id];
 try{ par.pc.onicecandidate=null; par.pc.ontrack=null;
  par.pc.onconnectionstatechange=null; }catch(e){}
 try{ par.pc.close(); }catch(e){}
 if(par.audio){
  try{ par.audio.pause(); par.audio.srcObject=null; }catch(e){}
  if(par.audio.parentNode) par.audio.parentNode.removeChild(par.audio);
 }
 atualizarQuemFalando();
}
function criarAnalisadorVoz(stream){
 try{
  if(!E.audio){
   var AC=window.AudioContext||window.webkitAudioContext;
   if(!AC) return null;
   E.audio=new AC();
  }
  if(E.audio.state==='suspended'){
   var promessa=E.audio.resume();
   if(promessa&&promessa.catch) promessa.catch(function(){});
  }
  var fonte=E.audio.createMediaStreamSource(stream);
  var analisador=E.audio.createAnalyser();
  analisador.fftSize=512;
  fonte.connect(analisador);
  return analisador;
 }catch(e){ return null; }
}
function nivelAnalisador(analisador){
 if(!analisador) return 0;
 var dados=new Uint8Array(analisador.fftSize||512);
 analisador.getByteTimeDomainData(dados);
 var soma=0;
 for(var i=0;i<dados.length;i++){
  var v=(dados[i]-128)/128;
  soma+=v*v;
 }
 return Math.sqrt(soma/dados.length);
}
function monitorarNivelVoz(){
 if(!E||E.voz.timerNivel) return;
 var sessao=E;
 E.voz.timerNivel=setInterval(function(){
  if(E!==sessao){ clearInterval(sessao.voz.timerNivel); return; }
  var mudou=false;
  var meuNivel=(E.voz.ligado&&E.voz.stream)?
   nivelAnalisador(E.voz.analisadorLocal||
    (E.voz.analisadorLocal=criarAnalisadorVoz(E.voz.stream))):0;
  var euFalando=meuNivel>0.045;
  if(!!E.voz.falando[E.multi.meuId]!==euFalando){
   E.voz.falando[E.multi.meuId]=euFalando; mudou=true;
  }
  for(var id in E.voz.pares){
   var falando=nivelAnalisador(E.voz.pares[id].analisador)>0.045;
   if(!!E.voz.falando[id]!==falando){
    E.voz.falando[id]=falando; mudou=true;
   }
  }
  if(mudou) atualizarQuemFalando();
 },200);
}
function atualizarQuemFalando(){
 if(!E) return;
 var mic=document.getElementById('juno-microfone-topo');
 if(mic) mic.classList.toggle('juno-falando',
  !!E.voz.falando[E.multi.meuId]);
 document.querySelectorAll('[data-juno-jogador]').forEach(function(elm){
  elm.classList.toggle('falando',
   !!E.voz.falando[elm.getAttribute('data-juno-jogador')]);
 });
}


function atualizarBotaoMusicaUno(){
 var b=document.getElementById('juno-musica-topo'); if(!b) return;
 var estado=null;
 try{ estado=window.RC_MIDIA?window.RC_MIDIA.estadoAtual():null; }catch(e){}
 b.textContent=estado&&estado.tocando?'⏸️':'🎵';
 b.style.opacity=estado?'1':'.55';
 b.title=estado?(estado.tocando?'Pausar o louvor':'Retomar o louvor'):
  'Nenhum louvor tocando';
}

// ===== Telas =====
var REGRAS_UNO=[
 'De 2 a 4 jogadores, um em cada lado da mesa. Cada um recebe 6 cartas. O baralho tem 48 cartas: números de 1 a 8 nas 4 cores e 16 especiais. Cada cor tem 2 especiais com poderes diferentes, sem repetir, no lugar do 9 e do 10.',
 'Na sua vez, jogue uma carta da mesma cor ou do mesmo número da carta da mesa. Carta especial da mesma cor também vale, e especial igual casa com especial igual.',
 'Cores: azul peixe 🐠, vermelha coração ♥, amarela anjinho 😇 e rosa ovelha 🐑.',
 '🤍 Branca da Pomba 🕊️: joga em cima de qualquer cor e você escolhe a próxima cor.',
 '⚫ Preta do corvo 🐦‍⬛: além de trocar a cor, manda o próximo comprar +4 e perder a vez. Não empilha.',
 '🩷 Rosa da ovelha 🔄: escolha um jogador e troque a mão inteira com ele.',
 '🩷 Rosa do presente 🎁: escolha um jogador e dê 1 carta do monte pra ele.',
 '♥ Vermelha Vida: escolha um jogador e remova 1 carta dele, sem ver. Você decide ficar com ela ou devolver no monte. Se ele ficar sem carta por isso, compra 1 — ninguém vence pelo efeito dos outros.',
 '♥ Vermelha de dar 💝: escolha um jogador e dê 1 carta da sua mão pra ele. Se só restar 1 carta na sua mão, ela não pode ser dada: você compra 1 do monte.',
 '😇 Amarela da Cobra 🐍: o próximo compra +2 e perde a vez.',
 '😇 Amarela de espiar 👀: escolha um jogador e veja a mão dele, só você.',
 '🐠 Azul do Peixe na Rede 🕸️: bloqueia o próximo jogador, que perde a vez.',
 '🐠 Azul de voltar ↩️: o sentido da mesa inverte. Com 2 jogadores, o próximo perde a vez e você joga de novo.',
 '📖 Neutra do Versículo: joga em qualquer cor, aparece um versículo para você ler e a vez passa sem efeito. A cor da mesa continua a mesma.',
 '😈 Roxa do Satanás: joga em qualquer cor e todos os outros compram +1 carta. A cor da mesa continua a mesma.',
 'Sem carta para jogar? Compre 1 do monte: se servir, pode jogar a comprada; senão, passa a vez.',
 'Ficou com 1 carta? Você tem 8 segundos para apertar o botão JESUS! ✝️ — o robô espera esse tempo. Não gritou nos 8 segundos, compra 2 cartas.',
 'Quem zerar a mão jogando a última carta vence a partida e ganha +1 ponto no perfil.',
 'Nos três pontinhos ⋮: 🎤 microfone da sala, 🎵 áudio do louvor, 📖 regras e 🚪 sair.',
 'No fim da partida, dê 👍 para quem jogou bem ou 🚫 denuncie quem desrespeitou. Clicar no nome no chat também abre a denúncia.'
];
function desenhar(){
 if(!E||!E.corpo) return;
 var corpo=E.corpo;
 corpo.innerHTML='';
 var topoFixo=document.getElementById('juno-topo-fixo');
 if(topoFixo) topoFixo.style.display=
  E.modo==='partida'?'none':'';
 atualizarBotaoMicrofone();
 atualizarBotaoMusicaUno();
 if(E.modo==='bloqueado'){ desenharBloqueado(corpo); return; }
 if(E.modo==='verificando'){
  var espera=el('div','juno-cartao');
  espera.appendChild(el('h3','','🃏 '+TITULO));
  espera.appendChild(el('p','juno-texto','Conferindo... 🙏'));
  corpo.appendChild(espera);
  return;
 }
 if(E.modo==='inicio'){ desenharInicio(corpo); return; }
 if(E.modo==='lobby'){ desenharLobby(corpo); return; }
 desenharPartida(corpo);
}
function desenharInicio(corpo){
 // Rede/canal nunca pode derrubar a tela: sem isso, um erro aqui
 // deixava o corpo vazio na primeira entrada.
 try{ garantirObservadoresSalas(); }catch(e){}
 try{ garantirDiretorioSalas(); }catch(e){}
 var cartao=el('div','juno-cartao juno-inicio-limpo');
 var topoInicio=el('div','juno-inicio-topo-limpo');
 var voltarInicio=el('button','juno-inicio-btn','‹');
 voltarInicio.type='button';
 voltarInicio.setAttribute('aria-label','Voltar');
 voltarInicio.onclick=function(){
  if(typeof sairDoJogo==='function') sairDoJogo();
  else fecharInterno(true); };
 var configInicio=el('button','juno-inicio-btn','⚙️');
 configInicio.type='button';
 configInicio.setAttribute('aria-label',
  'Configuração: microfone, louvor, regras e sair');
 configInicio.onclick=function(){ abrirMenu(); };
 topoInicio.append(voltarInicio,configInicio);
 cartao.appendChild(topoInicio);
 cartao.appendChild(el('h3','','🃏 '+TITULO));
 cartao.appendChild(el('p','juno-slogan',SLOGAN));
 if(E.avisoSala)
  cartao.appendChild(el('p','juno-objetivo',E.avisoSala));
 var grade=el('div','juno-salas-padrao');
 SALAS_PADRAO.forEach(function(sala){
  var botao=el('button','juno-sala-padrao');
  botao.type='button';
  botao.appendChild(el('span','juno-sala-emoji',sala.emoji));
  botao.appendChild(el('span','juno-sala-nome',sala.nome));
  var dentro=el('span','juno-sala-dentro',textoDentroSala(
   E.observadoresSalas&&E.observadoresSalas[sala.codigo]?
    E.observadoresSalas[sala.codigo].total:null));
  dentro.id='juno-sala-padrao-'+sala.codigo+'-dentro';
  botao.appendChild(dentro);
  botao.appendChild(el('span','juno-sala-entrar','Entrar'));
  botao.onclick=function(){ entrarNaSala(sala.codigo,false); };
  grade.appendChild(botao);
 });
 cartao.appendChild(grade);
 var totalAbertas=(E.diretorio&&E.diretorio.salas.length)||0;
 linhaBotoes(cartao,[{
  texto:'🔍 Pesquisar sala'+
   (totalAbertas?' ('+totalAbertas+')':'')+
   (E.mostrarSalasAbertas?' ▴':' ▾'),
  classe:'juno-azul',id:'juno-botao-salas',
  fn:function(){
   E.mostrarSalasAbertas=!E.mostrarSalasAbertas;
   garantirDiretorioSalas();
   atualizarDiretorioSalas();
   desenhar();
  }},{
  texto:'➕ Criar sala',classe:'juno-verde',
  fn:function(){ entrarNaSala(gerarCodigoSala(),true); }}]);
 if(E.mostrarSalasAbertas){
  // Entrada padrao (David, 27/12): Pesquisar sala abre
  // lista + codigo + convidar + quantos jogadores.
  var painel=el('div','juno-pesquisar-painel');
  var lista=el('div','juno-salas-abertas');
  lista.id='juno-salas-abertas';
  desenharListaSalasAbertas(lista);
  painel.appendChild(lista);
 var entrada=document.createElement('input');
 entrada.className='juno-entrada-codigo';
 entrada.id='juno-codigo-entrada';
 entrada.maxLength=5; entrada.placeholder='CÓDIGO';
 entrada.setAttribute('autocapitalize','characters');
 entrada.setAttribute('autocomplete','off');
 var linhaCodigo=el('div','juno-codigo-linha');
 linhaCodigo.appendChild(entrada);
 var bCodigo=el('button','juno-amarelo','Entrar com código');
 bCodigo.type='button';
 bCodigo.onclick=function(){
  var codigo=(entrada.value||'').trim().toUpperCase();
  if(codigo.length<4){
   E.avisoSala='Digite o código da sala (5 letras e números) para entrar.';
   desenhar(); return;
  }
  entrarNaSala(codigo,false);
 };
 linhaCodigo.appendChild(bCodigo);
 painel.appendChild(linhaCodigo);
 if(E.callbacks.convidarAmigos) linhaBotoes(painel,[
  {texto:'👥 Convidar amigos',classe:'juno-azul',
   fn:function(){ E.callbacks.convidarAmigos(); }}
 ]);
 painel.appendChild(el('p','juno-bots-rotulo',
  'Jogar com bots — quantos?'));
 var chips=el('div','juno-chips');
 [2,3,4].forEach(function(n){
  var chip=el('button','juno-chip'+(E.totalSolo===n?' ativo':''),
   String(n));
  chip.type='button';
  chip.onclick=function(){ E.totalSolo=n; desenhar(); };
  chips.appendChild(chip);
 });
 painel.appendChild(chips);
  cartao.appendChild(painel);
 }
 linhaBotoes(cartao,[
  {texto:'▶ Jogar',classe:'juno-verde juno-jogar-grande',
   fn:function(){ comecarPartidaSolo(); }}
 ]);
 corpo.appendChild(cartao);
}
// Sala padrao (David, 27/12): voltar, slogan do jogo,
// configuracao e pilula da sala, igual nos jogos de mesa.
function sairSalaPadrao(){
 if(typeof fecharChatJanela==='function') fecharChatJanela();
 limparSnapshotSeMeu();
 sairDaSala(); E.modo='inicio'; E.avisoSala=''; desenhar();
}
function desenharTopoSalaPadrao(corpo){
 var caixa=el('div','juno-sala-padrao-wrap');
 var topo=el('div','juno-sala-topo');
 var voltar=el('button','juno-sala-btn','‹');
 voltar.type='button';
 voltar.setAttribute('aria-label','Voltar, sair da sala');
 voltar.onclick=function(){ sairSalaPadrao(); };
 var titulo=el('div','juno-sala-titulo');
 titulo.appendChild(el('b','',TITULO));
 titulo.appendChild(el('span','juno-sala-slogan',SLOGAN));
 var config=el('button','juno-sala-btn','⚙️');
 config.type='button';
 config.setAttribute('aria-label',
  'Configuração: microfone, louvor, regras e sair');
 config.onclick=function(){ abrirMenu(); };
 topo.append(voltar,titulo,config);
 caixa.appendChild(topo);
 var nome=E.multi.nomeSala||
  (E.multi.codigo?('Sala '+E.multi.codigo):'Sua sala');
 var pilula=el('div','juno-sala-pill');
 pilula.appendChild(el('span','',
  '👥 '+nome+' · aguardando a galera'));
 caixa.appendChild(pilula);
 corpo.appendChild(caixa);
}
function mensagensChatSalaPadrao(){
 return (E.chat||[]).slice(-8);
}
function atualizarChatSalaPadrao(){
 var caixa=document.getElementById('juno-chat-sala-msgs');
 if(!caixa||!E) return;
 caixa.innerHTML='';
 var msgs=mensagensChatSalaPadrao();
 if(!msgs.length) caixa.appendChild(el('div',
  'juno-chat-sala-vazio',
  'Sem mensagens ainda.'));
 msgs.forEach(function(msg){
  var balao=el('div','juno-chat-sala-msg'+
   (msg.id===E.multi.meuId?' minha':''));
  balao.appendChild(el('b','',
   (msg.nome||'Jogador')+': '));
  balao.appendChild(document.createTextNode(msg.texto||''));
  caixa.appendChild(balao);
 });
 caixa.scrollTop=caixa.scrollHeight;
 var aviso=document.getElementById('juno-chat-sala-aviso');
 if(aviso) aviso.textContent=E.chatAviso||'';
}
function desenharChatSalaPadrao(caixa){
 var cartao=el('div','juno-chat-sala');
 /*limpo: chat da sala sem titulo*/
 var msgs=el('div','juno-chat-sala-msgs');
 msgs.id='juno-chat-sala-msgs';
 cartao.appendChild(msgs);
 var aviso=el('div','juno-chat-sala-aviso');
 aviso.id='juno-chat-sala-aviso';
 cartao.appendChild(aviso);
 var barra=el('div','juno-chat-sala-barra');
 var campo=document.createElement('input');
 campo.id='juno-chat-sala-campo';
 campo.maxLength=240; campo.placeholder='Escrever...';
 campo.setAttribute('enterkeyhint','send');
 campoAntiSenha(campo,'mensagem-sala');
 campo.value=E.rascunhoChat||'';
 campo.oninput=function(){ E.rascunhoChat=campo.value; };
 var enviar=el('button','juno-chat-sala-enviar','➤');
 enviar.type='button';
 enviar.setAttribute('aria-label','Enviar mensagem');
 function mandar(){
  if(enviarMensagemChat(campo.value)){
   campo.value=''; E.rascunhoChat='';
  }
  atualizarChatSalaPadrao();
 }
 enviar.onclick=mandar;
 campo.addEventListener('keydown',function(e){
  if(e.key==='Enter') mandar(); });
 var mic=el('button','juno-chat-sala-mic',
  E.voz&&E.voz.ligado?'🎙️':'🎤');
 mic.type='button';
 mic.setAttribute('aria-label',textoBotaoMicrofone());
 mic.onclick=function(){
  alternarMicrofone().then(function(){ if(E) desenhar(); }); };
 barra.append(campo,enviar,mic);
 cartao.appendChild(barra);
 caixa.appendChild(cartao);
 atualizarChatSalaPadrao();
}

function desenharAssentosLobby(corpo){
 var mesa=el('div','juno-mesa juno-mesa-redonda');
 var esquerda=el('div','juno-coluna-assentos');
 var direita=el('div','juno-coluna-assentos');
 for(var numero=1;numero<=4;numero++){
  (function(numero){
   var ocupante=E.multi.presenca.filter(function(p){
    return p.sentado&&p.assento===numero; })[0];
   var meu=!!(ocupante&&ocupante.id===E.multi.meuId);
   var fechado=numero>E.tamanhoSala;
   var botao=el('button','juno-assento'+
    (ocupante?'':' vazio')+(meu?' meu':''));
   botao.type='button';
   botao.disabled=!E.multi.conectado||fechado||
    (!!ocupante&&!meu);
   botao.setAttribute('aria-label',ocupante?
    ('Assento '+numero+': '+ocupante.nome+
     (meu?' (você, toque para levantar)':'')):
    ('Assento '+numero+' vazio, toque para sentar'));
   var avatar=el('div','juno-avatar',
    ocupante?EMOJIS_JOGADOR[(numero-1)%4]:
    (fechado?'🔒':'+'));
   avatar.appendChild(el('span','juno-num',String(numero)));
   botao.appendChild(avatar);
   botao.appendChild(el('div','juno-nome',
    ocupante?ocupante.nome+(meu?' (você)':'')+
     (ocupante.host?' 👑':'')+(ocupante.voz?' 🎙️':''):
    fechado?'fechado':'aguardando'));
   botao.dataset.assento=String(numero);
   botao.appendChild(el('span','juno-assento-status'+
    (ocupante?' pronto':fechado?' fechado':''),
    ocupante?'✓ pronto':fechado?'fechado':'+ sentar'));
   botao.onclick=function(){ alternarAssento(numero); };
   (numero<=2?esquerda:direita).appendChild(botao);
  })(numero);
 }
 var centro=el('div','juno-centro-mesa');
 centro.appendChild(document.createTextNode('🃏'));
 centro.appendChild(el('span','','MESA'));
 mesa.append(esquerda,centro,direita);
 corpo.appendChild(mesa);
}
function desenharLobby(corpo){
 desenharTopoSalaPadrao(corpo);
 desenharAssentosLobby(corpo);
 var caixa=el('div','juno-sala-padrao-wrap juno-sala-acoes');
 if(E.avisoSala)
  caixa.appendChild(el('p','juno-sala-info',E.avisoSala));
 if(!E.multi.padrao&&E.multi.codigo){
  caixa.appendChild(el('p','juno-sala-info',
   'Código da sala:'));
  caixa.appendChild(el('div','juno-sala-codigo',
   E.multi.codigo));
 }
 var sentados=sentadosDaSala();
 var lotada=!E.multi.sentado&&
  sentados.length>=E.tamanhoSala;
 caixa.appendChild(el('p','juno-sala-info',
  sentados.length+' de '+E.tamanhoSala+' sentados'+
  (E.multi.presenca.length?'':' · conectando...')));
 if(lotada)
  caixa.appendChild(el('p','juno-sala-info',
   'Sala lotada — aguardando um lugar.'));
 /*limpo: o lugar vazio ja diz + sentar*/
 if(E.multi.host){
  var tamanho=el('div','juno-sala-tamanho');
  tamanho.appendChild(el('span','juno-sala-tamanho-rotulo','Quantos participantes?'));
  [2,3,4].forEach(function(n){
   var chip=el('button','juno-chip'+
    (E.tamanhoSala===n?' ativo':''),n+' jogadores');
   chip.type='button';
   chip.onclick=function(){
    if(!E.multi.host) return;
    var maiorAssento=sentadosDaSala().reduce(function(m,x){return Math.max(m,x.assento||0);},0);
    if(n<maiorAssento) return;
    E.tamanhoSala=n; enviarLobby(); desenhar(); };
   tamanho.appendChild(chip);
  });
  caixa.appendChild(tamanho);
 }
 var dupla=el('div','juno-sala-dupla');
 var convidar=el('button','',
  '👥 Convidar');
 convidar.type='button';
 convidar.disabled=!E.callbacks.convidarAmigos;
 convidar.onclick=function(){
  if(E.callbacks.convidarAmigos)
   E.callbacks.convidarAmigos(E.multi.codigo,
    Math.max(1,E.multi.presenca.length));
 };
 var bots=el('button',E.completarBots?'ativo':'',
  '🤖 Completar com bots');
 bots.type='button';
 bots.disabled=!E.multi.host;
 bots.title=E.multi.host?'':
  'Só o anfitrião muda os bots';
 bots.onclick=function(){
  E.completarBots=!E.completarBots;
  enviarLobby(); desenhar(); };
 dupla.append(convidar,bots);
 caixa.appendChild(dupla);
 var iniciar=el('button','juno-iniciar-grande',
  E.multi.host?'▶ Iniciar partida':
  (E.multi.hostId?'⏳ Aguardando o anfitrião...':
   '⏳ Procurando o anfitrião...'));
 iniciar.type='button';
 iniciar.disabled=!E.multi.host||!E.multi.conectado;
 iniciar.onclick=function(){ comecarPartidaSala(); };
 caixa.appendChild(iniciar);
 desenharChatSalaPadrao(caixa);
 /*limpo: sair pelo voltar do topo da sala*/
 corpo.appendChild(caixa);
}

// Arte ilustrada das cartas (esboco aprovado pelo David):
// peixe de um rabo so, ovelha sem asa, pomba branca.
function arteCarta(tipo){
 var svg={
 peixe:'<path d="M6 32 Q24 14 42 32 Q24 50 6 32Z" fill="#bfe3ff" stroke="#1565c0" stroke-width="3"/><path d="M8 32 L2 20 L2 44Z" fill="#64b5f6" stroke="#1565c0" stroke-width="3" stroke-linejoin="round"/><circle cx="36" cy="28" r="3.4" fill="#123a6d"/><path d="M24 24 Q28 32 24 40" fill="none" stroke="#1565c0" stroke-width="2.6"/>',
 coracao:'<path d="M32 54 C10 38 6 26 12 17 C18 8 30 10 32 19 C34 10 46 8 52 17 C58 26 54 38 32 54Z" fill="#e53935" stroke="#8e1414" stroke-width="3" stroke-linejoin="round"/><ellipse cx="22" cy="21" rx="5" ry="3.4" fill="rgba(255,255,255,.55)" transform="rotate(-24 22 21)"/>',
 anjo:'<ellipse cx="14" cy="34" rx="10" ry="6" fill="#fff" stroke="#c9a227" stroke-width="2.4" transform="rotate(-32 14 34)"/><ellipse cx="50" cy="34" rx="10" ry="6" fill="#fff" stroke="#c9a227" stroke-width="2.4" transform="rotate(32 50 34)"/><path d="M32 34 L20 58 L44 58Z" fill="#fff" stroke="#c9a227" stroke-width="2.6" stroke-linejoin="round"/><circle cx="32" cy="26" r="10" fill="#ffd9b3" stroke="#c98a4b" stroke-width="2.4"/><path d="M22 24 Q24 13 32 13 Q40 13 42 24 Q36 18 32 18 Q28 18 22 24Z" fill="#8a5a2b"/><ellipse cx="32" cy="9" rx="9" ry="3.4" fill="none" stroke="#f2b705" stroke-width="3"/><circle cx="28.5" cy="26" r="1.6" fill="#333"/><circle cx="35.5" cy="26" r="1.6" fill="#333"/><path d="M28 31 Q32 34 36 31" fill="none" stroke="#333" stroke-width="2" stroke-linecap="round"/>',
 ovelha:'<rect x="20" y="44" width="5" height="12" rx="2" fill="#8a6a4a"/><rect x="39" y="44" width="5" height="12" rx="2" fill="#8a6a4a"/><circle cx="22" cy="34" r="11" fill="#fff" stroke="#d8c9b8" stroke-width="2.4"/><circle cx="34" cy="28" r="13" fill="#fff" stroke="#d8c9b8" stroke-width="2.4"/><circle cx="44" cy="36" r="10" fill="#fff" stroke="#d8c9b8" stroke-width="2.4"/><ellipse cx="47" cy="30" rx="8" ry="9" fill="#f3d9c2" stroke="#c98a4b" stroke-width="2.4"/><ellipse cx="39" cy="26" rx="5" ry="3" fill="#f3d9c2" stroke="#c98a4b" stroke-width="2" transform="rotate(-30 39 26)"/><circle cx="45" cy="29" r="1.7" fill="#333"/><circle cx="51" cy="29" r="1.7" fill="#333"/><path d="M45 35 Q48 37 51 35" fill="none" stroke="#333" stroke-width="1.8" stroke-linecap="round"/><circle cx="47" cy="20" r="6" fill="#fff" stroke="#d8c9b8" stroke-width="2.2"/>',
 pomba:'<path d="M14 42 Q30 50 44 40 L56 34 L47 31 Q48 20 38 16 Q30 26 20 28 Q12 34 14 42Z" fill="#fff" stroke="#7aa7c7" stroke-width="2.8" stroke-linejoin="round"/><path d="M26 34 Q22 18 34 8 Q36 22 34 34Z" fill="#eef6fd" stroke="#7aa7c7" stroke-width="2.6" stroke-linejoin="round"/><circle cx="45" cy="27" r="1.8" fill="#333"/><path d="M52 32 L60 30 L53 37Z" fill="#f2a81d"/><path d="M14 42 L5 48 M17 45 L9 53" stroke="#7aa7c7" stroke-width="3" stroke-linecap="round"/><path d="M56 30 Q60 24 62 20" fill="none" stroke="#2e8a4f" stroke-width="2.4"/><ellipse cx="60" cy="23" rx="4" ry="2.2" fill="#43a047" transform="rotate(-40 60 23)"/>',
 corvo:'<path d="M16 44 Q30 52 44 42 L56 36 L46 32 Q46 20 34 16 Q26 26 18 30 Q12 38 16 44Z" fill="#263238" stroke="#000" stroke-width="2.6" stroke-linejoin="round"/><path d="M28 36 Q24 20 36 10 Q38 24 36 36Z" fill="#37474f" stroke="#000" stroke-width="2.4" stroke-linejoin="round"/><circle cx="43" cy="27" r="2" fill="#ffd54f"/><path d="M52 34 L61 32 L53 39Z" fill="#f2a81d"/><path d="M16 44 L6 50 M20 47 L12 55" stroke="#263238" stroke-width="3.4" stroke-linecap="round"/>',
 cobra:'<path d="M12 50 Q30 38 22 28 Q16 20 28 16 Q42 12 44 22" fill="none" stroke="#2e8a4f" stroke-width="8" stroke-linecap="round"/><circle cx="46" cy="22" r="8" fill="#43a047" stroke="#1b5e20" stroke-width="2.6"/><circle cx="44" cy="20" r="1.7" fill="#fff"/><path d="M53 24 L61 22 M61 22 L58 18 M61 22 L58 26" stroke="#e53935" stroke-width="2.4" fill="none" stroke-linecap="round"/>',
 presente:'<rect x="12" y="26" width="40" height="30" rx="4" fill="#f06292" stroke="#ad1457" stroke-width="3"/><rect x="9" y="18" width="46" height="11" rx="4" fill="#ec407a" stroke="#ad1457" stroke-width="3"/><rect x="28" y="18" width="8" height="38" fill="#ffd54f"/><circle cx="24" cy="13" r="6" fill="none" stroke="#f2b705" stroke-width="3.4"/><circle cx="40" cy="13" r="6" fill="none" stroke="#f2b705" stroke-width="3.4"/>',
 vida:'<path d="M32 54 C10 38 6 26 12 17 C18 8 30 10 32 19 C34 10 46 8 52 17 C58 26 54 38 32 54Z" fill="#e53935" stroke="#8e1414" stroke-width="3" stroke-linejoin="round"/><path d="M18 32 L27 32 L31 24 L36 40 L40 32 L47 32" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>',
 dar:'<path d="M32 50 C16 38 12 29 17 22 C21 16 30 18 32 24 C34 18 43 16 47 22 C52 29 48 38 32 50Z" fill="#f48fb1" stroke="#ad1457" stroke-width="3" stroke-linejoin="round"/><path d="M10 52 Q22 44 32 52 Q42 44 54 52 L54 59 L10 59Z" fill="#ffd9b3" stroke="#c98a4b" stroke-width="2.6" stroke-linejoin="round"/>',
 espia:'<path d="M4 32 Q32 8 60 32 Q32 56 4 32Z" fill="#fff" stroke="#5c3405" stroke-width="3"/><circle cx="32" cy="32" r="11" fill="#8a5a2b"/><circle cx="32" cy="32" r="5" fill="#222"/><circle cx="35" cy="28" r="2.4" fill="#fff"/>',
 rede:'<path d="M8 14 Q32 30 56 14 L50 44 Q32 56 14 44Z" fill="rgba(191,227,255,.65)" stroke="#1565c0" stroke-width="2.8" stroke-linejoin="round"/><path d="M18 20 L22 48 M32 24 L32 52 M46 20 L42 48 M12 30 Q32 42 52 30" fill="none" stroke="#1565c0" stroke-width="2"/><path d="M20 38 Q30 30 40 38 Q30 46 20 38Z" fill="#64b5f6" stroke="#1565c0" stroke-width="2.4"/><circle cx="36" cy="36" r="1.8" fill="#123a6d"/>',
 volta:'<path d="M20 14 L8 26 L20 38" fill="none" stroke="#1565c0" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 26 L38 26 Q52 26 52 40 Q52 54 38 54 L24 54" fill="none" stroke="#1565c0" stroke-width="7" stroke-linecap="round"/>',
 troca:'<path d="M14 22 L44 22 M38 13 L47 22 L38 31" fill="none" stroke="#ad1457" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M50 44 L20 44 M26 35 L17 44 L26 53" fill="none" stroke="#1565c0" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>',
 livro:'<path d="M32 16 Q20 8 8 12 L8 52 Q20 48 32 56 Q44 48 56 52 L56 12 Q44 8 32 16Z" fill="#fff8e1" stroke="#8a6a1f" stroke-width="3" stroke-linejoin="round"/><path d="M32 16 L32 56" stroke="#8a6a1f" stroke-width="2.6"/><path d="M14 22 Q22 19 27 22 M14 31 Q22 28 27 31 M37 22 Q42 19 50 22 M37 31 Q42 28 50 31" fill="none" stroke="#b7791f" stroke-width="2.4" stroke-linecap="round"/><path d="M32 26 L32 40 M26 31 L38 31" stroke="#c9a227" stroke-width="3.4" stroke-linecap="round"/>',
 satanas:'<path d="M18 16 Q12 4 22 8 Q20 14 24 18 M46 16 Q52 4 42 8 Q44 14 40 18" fill="#4a148c"/><circle cx="32" cy="34" r="19" fill="#c62828" stroke="#6a0f0f" stroke-width="3"/><circle cx="25" cy="31" r="2.6" fill="#fff"/><circle cx="39" cy="31" r="2.6" fill="#fff"/><path d="M22 43 Q32 37 42 43" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>'
 };
 var corpo=svg[tipo]||svg.peixe;
 return '<svg class="juno-carta-arte" viewBox="0 0 64 64" aria-hidden="true">'+corpo+'</svg>';
}
function tipoArteCarta(carta){
 if(!carta.especial)
  return {azul:'peixe',vermelha:'coracao',amarela:'anjo',rosa:'ovelha'}[carta.cor]||'peixe';
 return {pomba:'pomba',preta:'corvo',rosa:'troca','rosa-monte':'presente',
  vermelha:'vida','vermelha-dar':'dar',amarela:'cobra',
  'amarela-espia':'espia',azul:'rede','azul-volta':'volta',
  versiculo:'livro',satanas:'satanas'}[carta.especial]||'pomba';
}

function elementoCarta(carta,extraClasse){
 var esp=carta.especial?ESPECIAIS[carta.especial]:null;
 var corInfo=corPorId(carta.cor);
 var valor=esp?esp.rotulo:String(carta.valor);
 var simbolo=esp?esp.emoji:(corInfo?corInfo.emoji:'');
 var elm=el('button','juno-carta juno-cor-'+carta.cor+
  (esp?' juno-especial':'')+
  (extraClasse?' '+extraClasse:''));
 elm.type='button';
 if(esp){
  // Camada visual do poder: moldura dourada + brilho, arte
  // ilustrada grande e nome do efeito em faixa, legivel na mao.
  // Pomba branca sem numero, como o David aprovou.
  elm.appendChild(el('span','juno-especial-camada'));
  var arteEsp=el('span','juno-especial-icone');
  arteEsp.innerHTML=arteCarta(tipoArteCarta(carta));
  elm.appendChild(arteEsp);
  elm.appendChild(el('span','juno-especial-nome',
   esp.curto||esp.nome));
 }else{
  elm.appendChild(el('span','juno-carta-oval'));
  elm.appendChild(el('span','juno-carta-canto',valor));
  var arteNum=el('span','juno-carta-simbolo');
  arteNum.innerHTML=arteCarta(tipoArteCarta(carta));
  elm.appendChild(arteNum);
  elm.appendChild(el('span','juno-carta-canto-baixo',valor));
 }
 elm.setAttribute('aria-label',
  (esp?esp.nome+' — '+esp.descricao:
   'Carta '+corInfo.nome.toLowerCase()+' '+simbolo+' '+carta.valor));
 return elm;
}
// Verso unico de todas as cartas (David): o mesmo icone do
// app / placa de entrada da Rede Cristã (cruz dourada no
// circulo, fundo azul #092d54->#1763a6 do icone.svg),
// recriado em SVG inline leve, inteiro com margem e opaco.
function preencherVerso(elm){
 elm.classList.add('juno-verso');
 elm.appendChild(el('span','juno-verso-moldura'));
 var icone=document.createElementNS(
  'http://www.w3.org/2000/svg','svg');
 icone.setAttribute('viewBox','0 0 512 512');
 icone.setAttribute('class','juno-verso-icone');
 icone.setAttribute('aria-hidden','true');
 icone.innerHTML=
  '<circle cx="256" cy="256" r="196" fill="none" '+
  'stroke="#c9a227" stroke-width="22"/>'+
  '<rect x="236" y="130" width="40" height="252" fill="#d4af37"/>'+
  '<rect x="176" y="184" width="160" height="40" fill="#d4af37"/>';
 elm.appendChild(icone);
 elm.appendChild(el('span','juno-verso-rede','Uno de Jesus'));
 return elm;
}
function abrirEscolhaCor(carta){
 var caixa=caixaPainel();
 var esp=ESPECIAIS[carta.especial];
 caixa.appendChild(el('h3','',esp.emoji+' '+esp.nome));
 caixa.appendChild(el('p','juno-texto',
  esp.descricao+' Escolha a próxima cor:'));
 var grade=el('div','juno-cores-escolha');
 CORES.forEach(function(cor){
  var b=el('button','juno-cor-opcao juno-cor-'+cor.id,
   cor.emoji+' '+cor.nome);
  b.type='button';
  b.onclick=function(){
   fecharPainel();
   acaoMinha('jogar',{cartaId:carta.id,corEscolhida:cor.id});
  };
  grade.appendChild(b);
 });
 caixa.appendChild(grade);
 linhaBotoes(caixa,[{texto:'Cancelar',classe:'juno-cinza',
  fn:function(){ fecharPainel(); }}]);
}
function abrirEscolhaAlvo(carta){
 var caixa=caixaPainel();
 var esp=ESPECIAIS[carta.especial];
 caixa.appendChild(el('h3','',esp.emoji+' '+esp.nome));
 caixa.appendChild(el('p','juno-texto',
  esp.descricao+' Escolha o jogador:'));
 (E.publica?E.publica.jogadores:[]).forEach(function(j){
  if(j.id===E.multi.meuId||!j.cartas) return;
  var b=el('button','juno-alvo-btn',
   j.emoji+' '+j.nome+' · 🃏 '+j.cartas+
   (j.cartas===1?' carta':' cartas'));
  b.type='button';
  b.onclick=function(){
   if(esp.precisaCartaDada){ abrirEscolhaCartaDada(carta,j); return; }
   fecharPainel();
   acaoMinha('jogar',{cartaId:carta.id,alvoId:j.id});
  };
  caixa.appendChild(b);
 });
 linhaBotoes(caixa,[{texto:'Cancelar',classe:'juno-cinza',
  fn:function(){ fecharPainel(); }}]);
}
function abrirEscolhaCartaDada(carta,alvo){
 var caixa=caixaPainel();
 var esp=ESPECIAIS[carta.especial];
 caixa.appendChild(el('h3','',esp.emoji+' '+esp.nome));
 caixa.appendChild(el('p','juno-texto',
  'Escolha a carta da sua mão que vai pra '+alvo.nome+':'));
 var grade=el('div','juno-cartas-grade');
 var minhaMao=(E.publica&&E.publica.maos&&
  E.publica.maos[E.multi.meuId])||[];
 minhaMao.forEach(function(c){
  if(c.id===carta.id) return;
  var elm=elementoCarta(c);
  elm.onclick=function(){
   fecharPainel();
   acaoMinha('jogar',{cartaId:carta.id,alvoId:alvo.id,
    cartaDadaId:c.id});
  };
  grade.appendChild(elm);
 });
 caixa.appendChild(grade);
 linhaBotoes(caixa,[{texto:'Cancelar',classe:'juno-cinza',
  fn:function(){ fecharPainel(); }}]);
}
function abrirEspia(pendente){
 var chave='espia-'+pendente.de+'-'+pendente.alvoId+'-'+
  (pendente.cartas||[]).length;
 if(E.painelPendenteChave===chave&&
    document.getElementById('juno-painel')) return;
 E.painelPendenteChave=chave;
 var caixa=caixaPainel();
 caixa.appendChild(el('h3','','👀 Mão de '+pendente.alvoNome));
 caixa.appendChild(el('p','juno-texto',
  'Só você está vendo. Guarde bem esse segredo! 🤫'));
 var grade=el('div','juno-cartas-grade');
 (pendente.cartas||[]).forEach(function(c){
  var elm=elementoCarta(c);
  elm.disabled=true;
  grade.appendChild(elm);
 });
 caixa.appendChild(grade);
 linhaBotoes(caixa,[
  {texto:'Continuar ✓',classe:'juno-verde',fn:function(){
    E.painelPendenteChave=null; fecharPainel();
    acaoMinha('espia-continuar'); }}
 ]);
}
function abrirDecisaoVida(pendente){
 var chave='vida-'+pendente.carta.id;
 if(E.painelPendenteChave===chave&&
    document.getElementById('juno-painel')) return;
 E.painelPendenteChave=chave;
 var caixa=caixaPainel();
 caixa.appendChild(el('h3','','♥ Carta removida'));
 caixa.appendChild(el('p','juno-texto',
  'Você removeu esta carta. Fica com ela ou devolve no monte?'));
 var centro=el('div','juno-centro');
 centro.style.flex='none';
 var cartaElm=elementoCarta(pendente.carta);
 cartaElm.disabled=true;
 centro.appendChild(cartaElm);
 caixa.appendChild(centro);
 linhaBotoes(caixa,[
  {texto:'♥ Ficar com ela',classe:'juno-verde',fn:function(){
    E.painelPendenteChave=null; fecharPainel();
    acaoMinha('vida-decisao',{decisao:'ficar'}); }},
  {texto:'↩️ Devolver no monte',classe:'juno-azul',fn:function(){
    E.painelPendenteChave=null; fecharPainel();
    acaoMinha('vida-decisao',{decisao:'devolver'}); }}
 ]);
}
function abrirVersiculo(pendente){
 var chave='versiculo-'+pendente.ref+'-'+pendente.de;
 if(E.painelPendenteChave===chave&&
    document.getElementById('juno-painel')) return;
 E.painelPendenteChave=chave;
 var caixa=caixaPainel();
 caixa.appendChild(el('h3','','📖 Carta do Versículo'));
 var versiculo=el('div','juno-versiculo',
  '“'+pendente.texto+'”');
 caixa.appendChild(versiculo);
 caixa.appendChild(el('p','juno-texto','— '+pendente.ref));
 caixa.appendChild(el('p','juno-texto',
  'Leia com calma. Depois a vez passa, sem efeito. 🙏'));
 linhaBotoes(caixa,[
  {texto:'Continuar ✓',classe:'juno-verde',fn:function(){
    E.painelPendenteChave=null; fecharPainel();
    acaoMinha('versiculo-continuar'); }}
 ]);
}
function desenharPartida(corpo){
 var publica=E.publica;
 if(!publica){
  var espera=el('div','juno-cartao');
  espera.appendChild(el('h3','','🃏 '+TITULO));
  espera.appendChild(el('p','juno-texto','Entrando na partida... 🙏'));
  corpo.appendChild(espera);
  return;
 }
 if(publica.fase==='fim'){ desenharFim(corpo,publica); return; }
 var eu=publica.jogadores.filter(function(j){
  return j.id===E.multi.meuId; })[0]||null;
 var minhaMao=(publica.maos&&publica.maos[E.multi.meuId])||[];
 var vezJogador=publica.jogadores[publica.vez];
 var minhaVez=!!(eu&&vezJogador&&vezJogador.id===eu.id);
 var aguardando=!!(publica.pendenteVida||publica.pendenteVersiculo||publica.pendenteEspia);
 if(publica.pendenteVida&&publica.pendenteVida.de===E.multi.meuId)
  abrirDecisaoVida(publica.pendenteVida);
 if(publica.pendenteVersiculo&&
    publica.pendenteVersiculo.de===E.multi.meuId)
  abrirVersiculo(publica.pendenteVersiculo);
 if(publica.pendenteEspia&&
    publica.pendenteEspia.de===E.multi.meuId)
  abrirEspia(publica.pendenteEspia);
 var caixa=el('div','juno-mesa-jogo juno-partida-limpa');
 // topo enxuto: pontos do perfil + sentido + menu
 var linhaTopo=el('div','juno-linha-topo');
 var prog=obterProgresso();
 /*limpo: sem pill de pontos na partida*/
 if(eu) linhaTopo.appendChild(el('span','juno-pill',
  '🃏 '+minhaMao.length));
 var menu=el('button','juno-menu-btn','⏸️');
 menu.type='button'; menu.id='juno-menu-partida';
 menu.setAttribute('aria-label','Menu: microfone, louvor, regras e sair');
 menu.onclick=function(){ abrirMenu(); };
 linhaTopo.appendChild(menu);
 caixa.appendChild(linhaTopo);
 // oponentes em volta da mesa (topo/laterais)
 var oponentes=el('div','juno-oponentes');
 var ordem=[];
 if(eu){
  var idxEu=publica.jogadores.indexOf(eu);
  for(var k=1;k<publica.jogadores.length;k++)
   ordem.push(publica.jogadores[
    (idxEu+k)%publica.jogadores.length]);
 }else ordem=publica.jogadores.slice();
 var proximoJogador=publica.jogadores[
  ((publica.vez+publica.sentido)%publica.jogadores.length+
   publica.jogadores.length)%publica.jogadores.length];
 oponentes.className+=' q'+Math.min(3,ordem.length);
 ordem.forEach(function(j){
  var item=el('div','juno-oponente'+
   (vezJogador&&j.id===vezJogador.id?' vez':''));
  item.setAttribute('data-juno-jogador',j.id);
  item.appendChild(el('div','juno-avatar',j.emoji));
  item.appendChild(el('div','juno-nome',
   j.nome+
   (E.voz.falando[j.id]?' 🎙️':'')));
  item.appendChild(el('span','juno-cartas-count',
   '🃏 '+j.cartas+(j.cartas===1&&j.gritou?' · JESUS! ✝️':'')));
  var leque=el('div','juno-leque');
  var mini=Math.min(j.cartas||0,6);
  for(var mi=0;mi<mini;mi++){
   var versoMini=document.createElement('i');
   versoMini.style.transform='rotate('+((mi-(mini-1)/2)*9)+'deg)';
   leque.appendChild(versoMini);
  }
  item.appendChild(leque);
  item.appendChild(el('span','juno-proximo',
   proximoJogador&&j.id===proximoJogador.id&&
   !(vezJogador&&j.id===vezJogador.id)?'➤ próximo':''));
  oponentes.appendChild(item);
 });
 caixa.appendChild(oponentes);
 // centro: monte + carta da mesa + cor atual
 var centro=el('div','juno-centro');
 var monte=el('button','juno-carta juno-monte');
 monte.type='button'; monte.id='juno-monte';
 preencherVerso(monte);
 monte.appendChild(el('span','juno-monte-count',
  publica.monteCount+' cartas'));
 monte.disabled=!(minhaVez&&!publica.comprouNaVez&&!aguardando);
 monte.setAttribute('aria-label','Comprar uma carta do monte');
 monte.onclick=function(){ acaoMinha('comprar'); };
 centro.appendChild(monte);
 if(publica.topo){
  var mesaWrap=el('div','juno-mesa-wrap juno-brilho-'+publica.corAtual);
  var sent=el('div','juno-sentido'+(publica.sentido>0?'':' invertido'),
   publica.sentido>0?'↻':'↺');
  sent.id='juno-sentido';
  sent.setAttribute('aria-label',publica.sentido>0?
   'Sentido da mesa: horário':'Sentido da mesa: anti-horário');
  mesaWrap.appendChild(sent);
  var topoElm=elementoCarta(publica.topo);
  topoElm.disabled=true;
  topoElm.id='juno-carta-mesa';
  mesaWrap.appendChild(topoElm);
  centro.appendChild(mesaWrap);
 }
 var corAtual=corPorId(publica.corAtual);
 var corCaixa=el('div','juno-cor-atual');
 var selo=el('div','juno-cor-selo juno-cor-'+publica.corAtual,
  corAtual?corAtual.emoji:'');
 corCaixa.appendChild(selo);
 corCaixa.appendChild(el('span','',
  corAtual?corAtual.nome:''));
 centro.appendChild(corCaixa);
 caixa.appendChild(centro);
 var aviso=el('div','juno-aviso'+
  ((publica.aviso||'').indexOf('esqueceu de gritar')>=0?
   ' destaque':''),publica.aviso||'');
 aviso.id='juno-aviso-partida';
 caixa.appendChild(aviso);
 if(eu){
  var vezTexto=el('div','juno-aviso',
   minhaVez?(publica.comprouNaVez?
    'Jogue a carta comprada ou passe.':
    'Sua vez.'):
   'Vez de '+(vezJogador?vezJogador.nome:'')+'...');
  caixa.appendChild(vezTexto);
 }
 // minha mao em leque
 var mao=el('div','juno-mao');
 mao.id='juno-minha-mao';
 var partidaFake={descarte:[publica.topo],corAtual:publica.corAtual};
 if(!minhaVez||aguardando) E.cartaLevantada=null;
 if(E.cartaLevantada&&!minhaMao.some(function(c){
   return c.id===E.cartaLevantada; })) E.cartaLevantada=null;
 minhaMao.forEach(function(carta,indiceMao){
  var jogavel=minhaVez&&!aguardando&&podeJogar(carta,partidaFake)&&
   (!publica.comprouNaVez||publica.comprouNaVez===carta.id);
  var elm=elementoCarta(carta,(jogavel?'jogavel':'')+
   (jogavel&&E.cartaLevantada===carta.id?' levantada':''));
  elm.dataset.cartaId=carta.id;
  var meio=(minhaMao.length-1)/2;
  elm.style.setProperty('--juno-giro',
   ((indiceMao-meio)*3.5)+'deg');
  elm.style.zIndex=String(indiceMao+1);
  elm.disabled=!jogavel;
  elm.onclick=function(){
   E.cartaLevantada=null;
   var esp=carta.especial?ESPECIAIS[carta.especial]:null;
   if(esp&&esp.escolheCor) abrirEscolhaCor(carta);
   else if(esp&&esp.efeito==='dar-carta'&&minhaMao.length<=2)
    acaoMinha('jogar',{cartaId:carta.id});
   else if(esp&&esp.precisaAlvo) abrirEscolhaAlvo(carta);
   else acaoMinha('jogar',{cartaId:carta.id});
  };
  mao.appendChild(elm);
 });
 caixa.appendChild(mao);
 // acoes: JESUS! + passar + chat
 var acoes=el('div','juno-acoes');
 var podeGritar=!!(eu&&minhaMao.length===1&&!eu.gritou);
 var jesus=el('button','juno-jesus-btn'+
  (podeGritar?' pulsando':''),'JESUS! ✝️');
 jesus.type='button'; jesus.id='juno-jesus-btn';
 jesus.disabled=!podeGritar;
 jesus.onclick=function(){ acaoMinha('gritar'); };
 if(E.gritoTimer){ clearInterval(E.gritoTimer); E.gritoTimer=null; }
 if(podeGritar){
  var pendenteEu=listaPendenteGrito(publica).filter(function(item){
   return item.id===E.multi.meuId; })[0];
  var atualizarGrito=function(){
   if(!document.body.contains(jesus)){
    clearInterval(E.gritoTimer); E.gritoTimer=null; return;
   }
   var resta=pendenteEu&&pendenteEu.ate?
    Math.max(0,Math.ceil((pendenteEu.ate-Date.now())/1000)):8;
   jesus.textContent='JESUS! ✝️ '+resta+'s';
  };
  atualizarGrito();
  E.gritoTimer=setInterval(atualizarGrito,500);
 }
 acoes.appendChild(jesus);
 if(minhaVez&&publica.comprouNaVez){
  var passar=el('button','juno-acao-btn','Passar a vez');
  passar.type='button'; passar.id='juno-passar-btn';
  passar.onclick=function(){ acaoMinha('passar'); };
  acoes.appendChild(passar);
 }
 var chat=el('button','juno-acao-btn',
  '💬 Chat'+(E.chatNaoLidas?' ('+E.chatNaoLidas+')':''));
 chat.type='button'; chat.id='juno-chat-btn';
 chat.onclick=function(){ abrirChatJanela(); };
 acoes.appendChild(chat);
 caixa.appendChild(acoes);
 corpo.appendChild(caixa);
 // efeito de poder: aparece 1x por jogada especial (id novo),
 // tambem pra quem recebe o estado no multiplayer
 if(publica.topo&&E.ultimoTopoUno&&
    E.ultimoTopoUno!==publica.topo.id) tocarSomUno('carta');
 if(publica.topo) E.ultimoTopoUno=publica.topo.id;
 var ef=publica.efeitoVisual;
 if(ef&&ef.id&&E.efeitoVisto!==ef.id){
  E.efeitoVisto=ef.id;
  tocarSomUno(ef.tipo==='grito'?'grito':'poder');
  var ov=el('div','juno-efeito juno-efeito-'+(ef.tipo||'poder'));
  ov.id='juno-efeito-poder';
  var cx=el('div','juno-efeito-caixa');
  if(ef.quemEmoji)
   cx.appendChild(el('div','juno-efeito-avatar',ef.quemEmoji));
  cx.appendChild(el('div','juno-efeito-icone',ef.emoji||'✨'));
  if(ef.quem) cx.appendChild(el('div','juno-efeito-quem',ef.quem));
  cx.appendChild(el('div','juno-efeito-texto',ef.texto||''));
  ov.appendChild(cx);
  corpo.appendChild(ov);
  setTimeout(function(){ if(ov.parentNode) ov.parentNode.removeChild(ov); },1500);
 }
}
function desenharFim(corpo,publica){
 registrarProgressoFim();
 var cartao=el('div','juno-cartao');
 cartao.appendChild(el('p','juno-tag','FIM DA PARTIDA'));
 var campeao=publica.jogadores.filter(function(j){
  return j.id===publica.vencedorId; })[0];
 var euCampeao=publica.vencedorId===E.multi.meuId;
 cartao.appendChild(el('h3','',euCampeao?
  '🏆 Você venceu o Uno de Jesus! +1 ponto ⭐':
  '🏆 Campeão: '+(campeao?campeao.nome:'')));
 if(E.somFimUno!==publica.id){
  E.somFimUno=publica.id; tocarSomUno('vitoria');
 }
 var podio=el('div','juno-podio');
 podio.appendChild(el('div','juno-avatar',
  campeao?campeao.emoji:'🏆'));
 podio.appendChild(el('div','juno-podio-nome',
  '🏆 '+(campeao?campeao.nome:'')));
 cartao.appendChild(podio);
 cartao.appendChild(el('p','juno-texto',
  '“Tudo posso naquele que me fortalece.” — Filipenses 4:13'));
 if(E.avaliacao.aviso)
  cartao.appendChild(el('p','juno-objetivo',E.avaliacao.aviso));
 if(E.avaliacao.erro)
  cartao.appendChild(el('p','juno-objetivo',E.avaliacao.erro));
 var lista=el('div','juno-fim-lista');
 publica.jogadores.slice().sort(function(a,b){
  return (a.cartas||0)-(b.cartas||0)||
   (a.numero||99)-(b.numero||99);
 }).forEach(function(j){
  var ehCampeao=j.id===publica.vencedorId;
  var linha=el('div','juno-fim-linha'+(ehCampeao?' campeao':''));
  linha.appendChild(el('div','juno-avatar',ehCampeao?'🏆':j.emoji));
  var info=el('div','juno-fim-info');
  info.appendChild(el('div','juno-fim-nome',
   j.nome+(j.id===E.multi.meuId?' (você)':'')+(j.bot?' 🤖':'')));
  info.appendChild(el('div','juno-fim-sub',
   ehCampeao?'⭐ +1 ponto no perfil':
   '🃏 ficou com '+j.cartas+(j.cartas===1?' carta':' cartas')));
  linha.appendChild(info);
  if(!j.bot&&j.id!==E.multi.meuId){
   var chave=chaveVotoAvaliacao(publica.id,j.id);
   var voto=E.avaliacao.votos[chave];
   var enviando=!!E.avaliacao.enviando[chave];
   var botoes=el('div','juno-avaliacao-botoes');
   var like=el('button','juno-like',
    voto==='like'?'👍 Jogou bem ✓':'👍 Jogou bem');
   like.type='button';
   like.disabled=!!voto||enviando||
    E.avaliacao.estado!=='pronto'||!uuidValido(j.id);
   like.onclick=function(){ avaliarJogador(j,'like'); };
   var denunciar=el('button','juno-denunciar',
    voto==='denuncia'?'🚫 Denunciado ✓':'🚫 Denunciar');
   denunciar.type='button';
   denunciar.disabled=!!voto||enviando||
    E.avaliacao.estado!=='pronto'||!uuidValido(j.id);
   denunciar.onclick=function(){ abrirDenuncia(j); };
   botoes.append(like,denunciar);
   linha.appendChild(botoes);
  }
  lista.appendChild(linha);
 });
 cartao.appendChild(lista);
 if(E.avaliacao.estado!=='pronto')
  cartao.appendChild(el('p','juno-objetivo',
   '👍/🚫 ainda está sendo ligado pelo criador. Por enquanto ninguém é denunciado nem bloqueado por aqui.'));
 linhaBotoes(cartao,[
  {texto:'🔁 Jogar de novo',classe:'juno-verde',fn:function(){
    if(E.multi.ativo){
     E.partida=null; E.publica=null; E.modo='lobby';
     anunciarSalaAberta(); desenhar();
    }else comecarPartidaSolo();
   }},
  {texto:'💬 Chat',classe:'juno-azul',
   fn:function(){ abrirChatJanela(); }},
  {texto:'🚪 Sair',classe:'juno-preto',fn:function(){
    sairDoJogo(); }}
 ]);
 corpo.appendChild(cartao);
}
function mostrarAviso(texto){
 if(!E) return;
 E.avisoSala=texto;
 desenhar();
}
function caixaPainel(){
 fecharPainel();
 var fundo=el('div','juno-painel-fundo');
 fundo.id='juno-painel';
 fundo.setAttribute('role','dialog');
 var caixa=el('div','juno-painel');
 fundo.appendChild(caixa);
 fundo.onclick=function(ev){
  if(ev.target===fundo) fecharPainel(); };
 E.raiz.appendChild(fundo);
 return caixa;
}
function fecharPainel(){
 var painel=document.getElementById('juno-painel');
 if(painel&&painel.parentNode)
  painel.parentNode.removeChild(painel);
}
function abrirMenu(){
 // Tres pontinhos do David: microfone, louvor, regras, sair.
 var caixa=caixaPainel();
 caixa.appendChild(el('h3','','⏸️ Pausado'));
 function item(texto,classe,fn){
  var b=el('button','juno-menu-item '+classe,texto);
  b.type='button'; b.onclick=fn; caixa.appendChild(b);
 }
 item('▶ Continuar','juno-azul',function(){ fecharPainel(); });
 item('💾 Salvar','juno-amarelo',function(){
  salvarProgresso(obterProgresso()); salvarSnapshot();
  fecharPainel();
 });
 item(textoBotaoMicrofone(),'juno-azul',function(){
  alternarMicrofone().then(function(){ if(E) abrirMenu(); });
 });
 var estadoMusica=null;
 try{ estadoMusica=window.RC_MIDIA?
  window.RC_MIDIA.estadoAtual():null; }catch(e){}
 item(estadoMusica&&estadoMusica.tocando?
   '⏸️ Pausar o louvor':'🎵 Retomar o louvor',
  'juno-amarelo',function(){
   try{ if(window.RC_MIDIA) window.RC_MIDIA.alternarPausa(); }
   catch(e){}
   atualizarBotaoMusicaUno();
   abrirMenu();
  });
 item('📖 Regras','juno-azul',function(){ abrirRegras(); });
 item('📣 Avise o criador','juno-vermelho',function(){
  abrirAvisoCriador(); });
 item('🚪 Sair','juno-preto',function(){
  fecharPainel(); sairDoJogo(); });
 item('Fechar','juno-cinza',function(){ fecharPainel(); });
 caixa.appendChild(el('p','juno-texto',
  'O microfone só transmite para quem está na mesma sala. '+
  'O louvor pausa e continua daqui, sem sair do jogo.'));
}
function abrirRegras(){
 var caixa=caixaPainel();
 caixa.appendChild(el('p','juno-tag',TITULO.toUpperCase()));
 caixa.appendChild(el('h3','','📖 Regras'));
 REGRAS_UNO.forEach(function(regra){
  caixa.appendChild(el('p','juno-regras-texto','• '+regra));
 });
 linhaBotoes(caixa,[{texto:'Entendi ✓',classe:'juno-verde',
  fn:function(){ fecharPainel(); }}]);
}
function abrirAvisoCriador(){
 var caixa=caixaPainel();
 caixa.appendChild(el('h3','','📣 Avise o criador'));
 caixa.appendChild(el('p','juno-texto',
  'Achou alguma carta ou regra errada, ou algo quebrado? '+
  'Conte aqui que o criador lê. 🙏'));
 var campo=document.createElement('textarea');
 campo.maxLength=500;
 campo.placeholder=
  'Ex.: a carta tal não devia ter valido';
 caixa.appendChild(campo);
 linhaBotoes(caixa,[
  {texto:'Enviar aviso',classe:'juno-vermelho',fn:function(){
    var texto=(campo.value||'').trim();
    if(!texto) return;
    fecharPainel();
    mostrarAviso('Enviando o aviso... 🙏');
    enviarAvisoCriador(texto,function(ok){
     mostrarAviso(ok?'Obrigado! O criador foi avisado. 🙏'
      :'Aviso guardado neste aparelho; sobe quando houver conexão. 🙏');
    });
   }},
  {texto:'Fechar',classe:'juno-preto',
   fn:function(){ fecharPainel(); }}
 ]);
}
function enviarAvisoCriador(texto,cb){
 // Mesmas colunas do Ministerio de Jesus (tabela avisos_criador:
 // usuario_id/fase/referencia/mensagem). So confirma sucesso se
 // o banco aceitar; sem banco, fica guardado neste aparelho.
 var usuario=obterUsuario();
 var registro={fase:TITULO,referencia:'',mensagem:texto,
  usuario:usuario?(usuario.usuario||usuario.nome||''):'',
  criado_em:new Date().toISOString()};
 try{
  var fila=[];
  try{ fila=JSON.parse(localStorage.getItem(
   'rc_avisos_criador')||'[]'); }catch(e){}
  fila.push(registro);
  localStorage.setItem('rc_avisos_criador',JSON.stringify(fila));
 }catch(e){}
 var cliente=obterSupabase();
 if(cliente&&usuario){
  try{
   cliente.from('avisos_criador').insert({
    usuario_id:usuario.id,fase:registro.fase,
    referencia:registro.referencia,mensagem:texto
   }).then(function(resp){ if(cb) cb(!resp.error); },
    function(){ if(cb) cb(false); });
   return;
  }catch(e){}
 }
 if(cb) cb(false);
}
// ===== Entrada e saída =====
function fecharInterno(){
 if(!E) return;
 desligarVoltarOndeEstava();
 if(E.timer) clearInterval(E.timer);
 (E.timers||[]).forEach(function(t){
  clearTimeout(t); clearInterval(t); });
 fecharChatJanela();
 fecharPainel();
 pararObservadoresSalas();
 pararDiretorioSalas();
 sairDaSala();
 E=null;
}
function sairDoJogo(){
 if(!E) return;
 var aoSair=E.callbacks.aoSair;
 limparSnapshotSeMeu();
 fecharInterno();
 if(aoSair) aoSair();
}

function restaurarSnapshot(snap){
 var estado=snap.estado||{};
 if(!estado.partida||!estado.partida.jogadores) return false;
 E.totalSolo=estado.totalSolo||E.totalSolo;
 E.multi.ativo=false; E.multi.host=true;
 E.multi.meuId='eu'; E.multi.meuNome=meuNome();
 E.partida=estado.partida;
 E.chat=estado.chat||[];
 E.modo='partida';
 E.pausado=true;
 publicarEstado();
 desenhar();
 var caixa=caixaPainel();
 caixa.appendChild(el('h3','','🃏 Você voltou!'));
 caixa.appendChild(el('p','juno-texto',
  'Sua partida estava pausada bem aqui. 🙏'));
 linhaBotoes(caixa,[
  {texto:'▶ Continuar',classe:'juno-verde',fn:function(){
    fecharPainel();
    E.pausado=false;
    agendarBot();
    publicarEstado(); desenhar();
   }},
  {texto:'🚪 Sair do jogo',classe:'juno-preto',
   fn:function(){ fecharPainel(); sairDoJogo(); }}
 ]);
 return true;
}
function iniciarJogoUno(container,callbacks){
 fecharInterno();
 callbacks=callbacks||{};
 E={
  raiz:container,callbacks:callbacks,corpo:null,tela:null,
  modo:'verificando',pausado:false,
  totalSolo:4,tamanhoSala:4,completarBots:true,
  partida:null,publica:null,publicaRecebidaEm:0,
  avisoSala:'',aviso:'',campoTocou:false,
  chat:[],chatNaoLidas:0,chatAberto:false,rascunhoChat:'',
  chatAviso:'',progressoRegistrado:null,audio:null,
  multi:{ativo:false,host:false,canal:null,codigo:null,
   padrao:false,nomeSala:'',meuId:'eu',meuNome:'Você',
   presenca:[],hostId:null,conectado:false,sentado:false,
   assento:0,sentadoEm:0,entrouEm:0,estadoPedidoPara:null},
  voz:{ligado:false,pedindo:false,stream:null,pares:{},
   falando:{},analisadorLocal:null,timerAviso:null,
   timerNivel:null},
  avaliacao:{estado:'desconhecido',bloqueadoAte:0,likes:0,
   denuncias:0,votos:{},enviando:{},aviso:'',erro:'',
   ultimaVerificacao:0},
  observadoresSalas:{},diretorio:null,
  mostrarSalasAbertas:false,timer:null,timers:[],
  timerEleicao:null
 };
 injetarCss();
 container.innerHTML='';
 var tela=el('div','juno-tela');
 E.tela=tela;
 var topo=el('div','juno-topo'); topo.id='juno-topo-fixo';
 var voltar=el('button','juno-btn-redondo','‹');
 voltar.type='button';
 voltar.setAttribute('aria-label','Voltar');
 voltar.onclick=function(){ sairDoJogo(); };
 var titulo=el('div','juno-titulo');
 titulo.appendChild(el('b','','🃏 '+TITULO));
 titulo.appendChild(el('span','juno-subtitulo',
  'Cartas da Bíblia · 2 a 4 jogadores'));
 var mic=el('button','juno-btn-redondo','🔇');
 mic.type='button'; mic.id='juno-microfone-topo';
 mic.setAttribute('aria-label',
  'Ativar microfone para conversar na sala');
 mic.onclick=function(){ alternarMicrofone(); };
 var musica=el('button','juno-btn-redondo','🎵');
 musica.type='button'; musica.id='juno-musica-topo';
 musica.setAttribute('aria-label','Pausar ou retomar o louvor');
 musica.onclick=function(){
  try{ if(window.RC_MIDIA) window.RC_MIDIA.alternarPausa(); }
  catch(e){}
  atualizarBotaoMusicaUno();
 };
 var menu=el('button','juno-btn-redondo','⋮');
 menu.type='button'; menu.id='juno-menu';
 menu.setAttribute('aria-label',
  'Menu: microfone, louvor, regras e sair');
 menu.onclick=function(){ abrirMenu(); };
 topo.append(voltar,titulo,mic,musica,menu);
 var corpo=el('div','juno-corpo');
 E.corpo=corpo;
 var avisoVoz=el('div','juno-aviso-voz');
 avisoVoz.id='juno-voz-aviso'; avisoVoz.style.display='none';
 tela.append(topo,corpo,avisoVoz);
 container.appendChild(tela);
 E.timer=setInterval(tick,250);
 ligarVoltarOndeEstava();
 verificarStatusAvaliacao();
 atualizarBotaoMusicaUno();
 var snap=null;
 try{ snap=JSON.parse(localStorage.getItem(
  CHAVE_SNAPSHOT)||'null'); }catch(e){}
 var convite=callbacks.salaConvite||null;
 if(convite){
  E.modo='lobby';
  desenhar();
  garantirPodeJogar(function(pode){
   if(!E) return;
   if(!pode){ desenhar(); return; }
   entrarNaSala(String(convite.codigo||convite).toUpperCase(),
    !!convite.host);
  });
  return;
 }
 if(snap&&snap.jogo===JOGO_ID&&snap.estado&&snap.estado.sala&&
    Date.now()-(snap.salvoEm||0)<7*24*3600*1000&&
    restaurarSalaSnapshot(snap)) return;
 if(snap&&snap.jogo===JOGO_ID&&snap.estado&&
    Date.now()-(snap.salvoEm||0)<7*24*3600*1000){
  garantirPodeJogar(function(pode){
   if(!E) return;
   if(pode&&restaurarSnapshot(snap)) return;
   E.modo='inicio'; desenhar();
  });
  desenhar();
  return;
 }
 E.modo='inicio';
 desenhar();
}
function fecharJogoUno(){
 if(E) salvarSnapshot();
 fecharInterno();
}
window.iniciarJogoUno=iniciarJogoUno;
window.fecharJogoUno=fecharJogoUno;
window.JOGO_UNO_DADOS={
 id:JOGO_ID,titulo:TITULO,descricao:DESCRICAO,
 finalRef:FINAL_REF,cores:CORES,especiais:ESPECIAIS,
 regras:REGRAS_UNO,versiculos:VERSICULOS_UNO,montarBaralho:montarBaralho,
 podeJogar:podeJogar,contemOfensa:contemOfensa,
 minJogadores:MIN_JOGADORES,maxJogadores:MAX_JOGADORES,
 cartasIniciais:CARTAS_INICIAIS
};
})();

