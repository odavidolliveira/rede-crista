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
// Arte tematica do titulo (David, 27/12): gerada no estilo
// Canva, comprimida e embutida pra carregar junto do jogo.
var ARTE_TITULO='data:image/jpeg;base64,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';
// Icones desenhados da intro tematica (David, 27/12): sem emojis.
var ICONE_TEMA_MESA='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="9" height="13" rx="2" transform="rotate(-14 7 13)"/><rect x="12" y="5" width="9" height="13" rx="2" transform="rotate(14 16 11)"/><path d="M15.5 9.5l2 2M17.5 9.5l-2 2"/></svg>';
var ICONE_LUPA='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.8-3.8"/></svg>';
var ICONE_MAIS='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
var ICONE_JOGAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>';
var ICONE_ENGRENAGEM='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1"/></svg>';
var ICONE_PESSOAS='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.2"/><path d="M3.5 19c.7-3 2.8-4.5 5.5-4.5S13.8 16 14.5 19M16 5.4a3.2 3.2 0 010 5.9M17.8 14.7c1.5.6 2.4 1.9 2.8 4.3"/></svg>';
var ICONE_ESTRELA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6L12 16.7 6.6 19.6l1.1-6L3.2 9.4l6.1-.8z"/></svg>';
var ICONE_CASA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11l8-7 8 7M6 9.5V20h12V9.5M10 20v-5h4v5"/></svg>';
var ICONE_SETA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
var ICONE_CADEADO='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
var SALAS_PADRAO=[
 {codigo:'PADRAO1',nome:'Belém',icone:'estrela'},
 {codigo:'PADRAO2',nome:'Nazaré',icone:'casa'}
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
'.juno-tela .juno-corpo .juno-mesa-redonda{display:grid;grid-template-columns:64px 1fr 64px;grid-template-areas:". topo ." "esq centro dir" ". baixo .";gap:6px 8px;align-items:stretch;width:min(94vw,380px);margin:8px auto 2px;padding:14px 10px;box-sizing:border-box;border-radius:24px;background:linear-gradient(180deg,#3d0a14,#6d1226);border:1.5px solid rgba(232,197,106,.55);box-shadow:0 12px 26px rgba(4,18,38,.35)}',
'.juno-mesa-redonda .juno-coluna-assentos{display:flex;flex-direction:column;justify-content:space-around;align-items:center;gap:10px}',
'.juno-mesa-redonda .juno-coluna-esq{grid-area:esq}',
'.juno-mesa-redonda .juno-coluna-dir{grid-area:dir}',
'.juno-mesa-redonda .juno-ponta-assentos{display:flex;justify-content:center}',
'.juno-mesa-redonda .juno-ponta-topo{grid-area:topo}',
'.juno-mesa-redonda .juno-ponta-baixo{grid-area:baixo}',
'.juno-tela .juno-corpo .juno-mesa-redonda .juno-centro-mesa{grid-area:centro;border-radius:22px;background:radial-gradient(circle at 35% 25%,#7d1830,#4d0d1e);border:3px solid #e8c56a;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;color:#f2d67e;min-width:0;min-height:140px;padding:10px 4px;box-sizing:border-box}',
'.juno-mesa-redonda .juno-centro-mesa svg{width:36px;height:36px;fill:none;stroke:#f2d67e;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
'.juno-mesa-redonda .juno-centro-mesa span{font-size:11px;font-weight:900;letter-spacing:3px;color:#ffd54f}',
'.juno-tela .juno-corpo .juno-mesa-redonda .juno-assento{width:60px;background:transparent;border:0;color:#fff;padding:0;text-align:center;cursor:pointer;box-shadow:none;display:flex;flex-direction:column;align-items:center;gap:2px}',
'.juno-mesa-redonda .juno-assento:disabled{opacity:1;cursor:default}',
'.juno-mesa-redonda .juno-avatar{width:42px;height:42px;font-size:16px;font-weight:900;color:#0a1f3d;background:linear-gradient(180deg,#f2d67e,#c9a13b);border:2px solid #fff3d6;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 14px rgba(4,18,38,.35);margin:0 auto}',
'.juno-mesa-redonda .juno-assento.vazio .juno-avatar{background:rgba(255,255,255,.10);border:1.5px dashed rgba(232,197,106,.75);color:#e8c56a;font-size:18px;box-shadow:none}',
'.juno-mesa-redonda .juno-assento.meu .juno-avatar{outline:2px solid #e8c56a;outline-offset:2px}',
'.juno-mesa-redonda .juno-nome{color:#fff;font-size:10.5px;font-weight:700;max-width:58px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin:0 auto}',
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
'.juno-senha-sala{margin-top:10px}',
'.juno-senha-rotulo{font-size:13.5px;font-weight:800;margin:0 0 8px;text-align:center}',
'.juno-senha-linha{display:flex;gap:8px}',
'.juno-senha-campo{flex:1;min-width:0;box-sizing:border-box;border:2px solid rgba(212,175,55,.8);border-radius:14px;padding:13px 14px;font-size:16px}',
'.juno-senha-linha button{border:0;border-radius:14px;padding:13px 18px;font-size:15px;font-weight:900;color:#fff;cursor:pointer}',
'.juno-criar-sala{margin-top:10px;display:flex;flex-direction:column;gap:9px}',
'.juno-trancar-btn{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;box-sizing:border-box;border:1.5px solid rgba(232,197,106,.8);background:rgba(255,255,255,.92);color:#173a5e;border-radius:14px;padding:13px 10px;font-size:14.5px;font-weight:900;cursor:pointer}',
'.juno-trancar-btn svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;flex:none}',
'.juno-trancar-btn.ativo{background:#fff3cf;box-shadow:inset 0 0 0 2px #d4af37}',
'.juno-criar-confirmar{border:0;border-radius:14px;padding:15px 10px;font-size:16px;font-weight:900;color:#fff;cursor:pointer}',
'.juno-tranca-lobby{margin-top:10px}',
'.juno-tranca-lobby{flex:1;min-width:0;margin:0}',
'.juno-tranca-lobby .juno-trancar-btn{height:100%;min-height:50px}',
'.juno-bots-btn{display:block;width:100%;box-sizing:border-box;border:0;border-radius:14px;padding:13px 10px;margin-top:10px;background:rgba(255,255,255,.92);color:#173a5e;font-size:14.5px;font-weight:900;cursor:pointer}',
'.juno-bots-btn.ativo{background:#d9f2e3;box-shadow:inset 0 0 0 2px #22b573}',
'.juno-bots-btn:disabled{opacity:.65;cursor:default}',
'.juno-sala-titulo b svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;vertical-align:-2px;margin-right:4px}',
'.juno-sala-aberta .juno-cadeado{display:inline-flex;flex:none}',
'.juno-sala-aberta .juno-cadeado svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round}',
'.juno-sala-pill svg{width:13px;height:13px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;vertical-align:-2px;margin-right:4px}',
'.juno-sala-btn svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;vertical-align:middle}',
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
'.juno-tela:has(.juno-inicio-limpo){background:linear-gradient(180deg,#2b0a12,#5e1224)}',
'.juno-inicio-limpo .juno-inicio-btn{border:1.5px solid #e8c56a;background:rgba(255,255,255,.10);display:flex;align-items:center;justify-content:center}',
'.juno-inicio-limpo .juno-inicio-btn svg{width:22px;height:22px;fill:none;stroke:#fff;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}',
'.juno-arte-titulo{display:block;width:100%;height:auto;border-radius:18px;border:2px solid #e8c56a;box-shadow:0 14px 30px rgba(0,0,0,.40);margin-top:12px;box-sizing:border-box}',
'.juno-tarjeta-jogadores{display:flex;justify-content:center;margin-top:14px}',
'.juno-tarjeta-jogadores span{display:inline-flex;align-items:center;gap:8px;background:rgba(255,255,255,.12);border:1.5px solid #e8c56a;color:#fff;border-radius:999px;padding:7px 16px;font-size:13.5px;font-weight:800}',
'.juno-tarjeta-jogadores svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}',
'.juno-inicio-limpo .juno-salas-padrao{align-items:stretch}',
'.juno-inicio-limpo .juno-sala-padrao{min-height:150px;justify-content:flex-start;gap:0;background:linear-gradient(165deg,#ffffff,#f2ecdb);border:0;border-top:6px solid #b8860b;color:#0a1f3d;box-shadow:0 10px 22px rgba(0,0,0,.30);padding:18px 12px 14px}',
'.juno-inicio-limpo .juno-sala-padrao:nth-child(2){border-top-color:#4c7a3f}',
'.juno-sala-icone{width:56px;height:56px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#fbf0d2}',
'.juno-inicio-limpo .juno-sala-padrao:nth-child(2) .juno-sala-icone{background:#e6f0dd}',
'.juno-sala-icone svg{width:29px;height:29px;fill:none;stroke:#b8860b;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
'.juno-inicio-limpo .juno-sala-padrao:nth-child(2) .juno-sala-icone svg{stroke:#4c7a3f}',
'.juno-inicio-limpo .juno-sala-nome{font-size:19px;font-weight:900;margin-top:10px;color:#0a1f3d}',
'.juno-inicio-limpo .juno-sala-dentro{min-height:18px;font-size:12.5px;font-weight:800;color:#1b5fae;margin-top:3px}',
'.juno-inicio-limpo .juno-sala-entrar{margin-top:auto;width:100%;height:48px;border-radius:999px;background:linear-gradient(180deg,#c9971c,#b8860b);color:#fff;font-size:16px;font-weight:900;letter-spacing:.6px;display:flex;align-items:center;justify-content:center;gap:8px;text-align:center;box-shadow:0 7px 16px rgba(0,0,0,.28),inset 0 2px 0 rgba(255,255,255,.35);box-sizing:border-box}',
'.juno-inicio-limpo .juno-sala-padrao:nth-child(2) .juno-sala-entrar{background:linear-gradient(180deg,#5d8f4c,#4c7a3f)}',
'.juno-sala-entrar svg{width:16px;height:16px;fill:none;stroke:#fff;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}',
'.juno-inicio-limpo .juno-linha-botoes button{display:flex;align-items:center;justify-content:center;gap:9px;text-align:center}',
'.juno-inicio-limpo .juno-linha-botoes button svg{width:20px;height:20px;flex:none;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}',
'.juno-inicio-limpo .juno-btn-salas{background:#fff;color:#0a1f3d;border:2px solid #e8c56a;box-shadow:0 10px 22px rgba(0,0,0,.30)}',
'.juno-inicio-limpo .juno-btn-criar{background:rgba(255,255,255,.10);color:#fff;border:2px solid rgba(255,255,255,.75);box-shadow:0 10px 22px rgba(0,0,0,.30)}',
'.juno-inicio-limpo .juno-jogar-grande{background:linear-gradient(180deg,#e0483e,#b91c1c);color:#fff;box-shadow:0 13px 28px rgba(0,0,0,.40),inset 0 2px 0 rgba(255,255,255,.45)}',
'.juno-inicio-limpo .juno-jogar-grande svg{fill:currentColor;stroke:none}',
'.juno-inicio-limpo .juno-pesquisar-painel{background:linear-gradient(165deg,#fffdf6,#f6efdc)}',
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
  var botao=el('button',b.classe||'',b.icone?undefined:b.texto);
  if(b.icone) botao.innerHTML=b.icone+
   '<span></span>';
  if(b.icone) botao.lastChild.textContent=b.texto;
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
 if(!total||total<=0) return '';
 return Math.min(total,4)+' dentro';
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
   nomeSala:p.nomeSala||'',trancada:!!p.trancada,
   senhaHash:p.senhaHash||'',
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
 if(botao) botao.innerHTML=ICONE_LUPA+'<span>Salas'+
  (salas.length?' ('+salas.length+')':'')+
  (E.mostrarSalasAbertas?' ▴':' ▾')+'</span>';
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
   trancada:!!E.salaTrancada,
   senhaHash:E.salaTrancada?(E.senhaHashSala||''):'',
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

// Salas publicas sem codigo + tranca com senha (David,
// 27/12/2026): a sala criada aparece na lista Salas; entrar e
// tocar nela. Trancada pede senha (gate no cliente: o hash vai
// na presence do diretorio; nao e seguranca de servidor).
function hashSenhaSala(senha){
 var h=5381,t='rede-crista-sala:'+String(senha||'');
 for(var i=0;i<t.length;i++) h=((h<<5)+h+t.charCodeAt(i))>>>0;
 return 's'+h.toString(16);
}
function entrarSalaPublica(sala){
 if(sala.trancada){
  E.salaSenhaPendente=sala; E.mostrarSalasAbertas=true;
  E.avisoSala=''; desenhar(); return;
 }
 entrarNaSala(sala.codigo,false,
  {nomeSala:sala.nomeSala||('Sala de '+sala.anfitriao)});
}
function desenharPainelSenhaSala(painel){
 var sala=E.salaSenhaPendente; if(!sala) return;
 var caixa=el('div','juno-senha-sala');
 caixa.appendChild(el('p','juno-senha-rotulo',
  'Sala de '+sala.anfitriao+' está trancada. Digite a senha:'));
 var linha=el('div','juno-senha-linha');
 var campo=document.createElement('input');
 campo.type='password'; campo.className='juno-senha-campo';
 campo.placeholder='Senha da sala'; campo.maxLength=40;
 campo.setAttribute('autocomplete','off');
 var entrar=el('button','juno-verde','Entrar');
 entrar.type='button';
 function tentar(){
  if(hashSenhaSala(campo.value)!==sala.senhaHash){
   E.avisoSala='Senha errada. Confira e tente de novo.';
   desenhar(); return;
  }
  E.salaSenhaPendente=null;
  entrarNaSala(sala.codigo,false,{trancada:true,
   nomeSala:sala.nomeSala||('Sala de '+sala.anfitriao)});
 }
 entrar.onclick=tentar;
 campo.addEventListener('keydown',function(e){
  if(e.key==='Enter') tentar(); });
 linha.append(campo,entrar);
 caixa.appendChild(linha);
 painel.appendChild(caixa);
}
function desenharPainelCriarSala(cartao){
 if(!E.criarSalaAberto) return;
 var painel=el('div','juno-criar-sala');
 painel.appendChild(el('p','juno-senha-rotulo',
  'Sua sala fica pública na lista Salas, sem código. '+
  'Quem quiser entrar toca na sua sala.'));
 var trancar=el('button','juno-trancar-btn'+
  (E.criarTrancada?' ativo':''),'');
 trancar.type='button';
 trancar.innerHTML=ICONE_CADEADO+
  '<span>Trancar sala com senha</span>';
 trancar.onclick=function(){
  E.criarTrancada=!E.criarTrancada; desenhar(); };
 painel.appendChild(trancar);
 var campo=null;
 if(E.criarTrancada){
  campo=document.createElement('input');
  campo.type='password'; campo.className='juno-senha-campo';
  campo.placeholder='Crie uma senha (mínimo 4)';
  campo.maxLength=40; campo.value=E.criarSenha||'';
  campo.setAttribute('autocomplete','off');
  campo.oninput=function(){ E.criarSenha=campo.value; };
  painel.appendChild(campo);
 }
 var criar=el('button','juno-verde juno-criar-confirmar',
  E.criarTrancada?'Criar sala trancada':'Criar sala pública');
 criar.type='button';
 criar.onclick=function(){
  var senha=campo?campo.value:'';
  if(E.criarTrancada&&String(senha).length<4){
   E.avisoSala='Crie uma senha com pelo menos 4 caracteres, '+
    'ou desligue a tranca.';
   desenhar(); return;
  }
  E.salaTrancada=!!E.criarTrancada;
  E.senhaHashSala=E.salaTrancada?hashSenhaSala(senha):'';
  E.criarSalaAberto=false;
  entrarNaSala(gerarCodigoSala(),true,
   {trancada:E.salaTrancada,
    nomeSala:'Sala de '+(E.multi.meuNome||meuNome())});
 };
 painel.appendChild(criar);
 cartao.appendChild(painel);
}
function desenharTrancaLobby(caixa){
 if(!E.multi.host||E.multi.padrao){
  var estado=el('button','juno-trancar-btn'+(E.salaTrancada?' ativo':''),'');
  estado.type='button'; estado.disabled=true;
  estado.innerHTML=ICONE_CADEADO+'<span>'+(E.salaTrancada?'Sala trancada':'Sala pública')+'</span>';
  var linhaEstado=el('div','juno-tranca-lobby');
  linhaEstado.appendChild(estado); caixa.appendChild(linhaEstado); return;
 }
 var linha=el('div','juno-tranca-lobby');
 if(E.salaTrancada){
  var destrancar=el('button','juno-trancar-btn ativo','');
  destrancar.type='button';
  destrancar.innerHTML=ICONE_CADEADO+
   '<span>Destrancar</span>';
  destrancar.onclick=function(){
   E.salaTrancada=false; E.senhaHashSala='';
   anunciarSalaAberta(); desenhar(); };
  linha.appendChild(destrancar);
 }else if(E.trancarAberto){
  var campo=document.createElement('input');
  campo.type='password'; campo.className='juno-senha-campo';
  campo.placeholder='Crie uma senha (mínimo 4)';
  campo.maxLength=40;
  campo.setAttribute('autocomplete','off');
  var confirmar=el('button','juno-verde','Trancar');
  confirmar.type='button';
  confirmar.onclick=function(){
   if(String(campo.value).length<4){
    E.avisoSala='Crie uma senha com pelo menos 4 caracteres.';
    desenhar(); return;
   }
   E.salaTrancada=true;
   E.senhaHashSala=hashSenhaSala(campo.value);
   E.trancarAberto=false;
   anunciarSalaAberta(); desenhar();
  };
  var fila=el('div','juno-senha-linha');
  fila.append(campo,confirmar);
  linha.appendChild(fila);
 }else{
  var trancar=el('button','juno-trancar-btn','');
  trancar.type='button';
  trancar.innerHTML=ICONE_CADEADO+
   '<span>Trancar</span>';
  trancar.onclick=function(){
   E.trancarAberto=true; desenhar(); };
  linha.appendChild(trancar);
 }
 caixa.appendChild(linha);
}
function desenharListaSalasAbertas(lista){
 lista.innerHTML='';
 var salas=(E.diretorio&&E.diretorio.salas)||[];
 if(!salas.length){
  lista.appendChild(el('p','juno-texto',
   'Nenhuma sala aberta agora. Crie a sua e ela '+
   'aparece nesta lista para os outros entrarem.'));
  return;
 }
 salas.forEach(function(sala){
  var botao=el('button','juno-sala-aberta');
  botao.type='button';
  var cresce=el('span','juno-cresce');
  cresce.appendChild(el('b','',sala.nomeSala||
   ('Sala de '+sala.anfitriao)));
  cresce.appendChild(el('span','',
   sala.dentro+' de '+sala.tamanhoSala+' dentro · '+
   (sala.trancada?'trancada · ':'')+
   (sala.fase==='lobby'?'esperando jogadores':'jogando agora')));
  botao.appendChild(cresce);
  if(sala.trancada){ var cad=el('span','juno-cadeado');
   cad.innerHTML=ICONE_CADEADO; botao.appendChild(cad); }
  botao.appendChild(el('span','juno-sala-entrar','Entrar'));
  botao.onclick=function(){ entrarSalaPublica(sala); };
  lista.appendChild(botao);
 });
}
function entrarNaSala(codigo,host,opcoes){
 E.continuarPendente=null;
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
 E.salaTrancada=padrao?false:
  !!((opcoes&&opcoes.trancada)||(host&&E.salaTrancada));
 if(!host) E.senhaHashSala='';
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
 var configInicio=el('button','juno-inicio-btn');
 configInicio.innerHTML=ICONE_ENGRENAGEM;
 configInicio.type='button';
 configInicio.setAttribute('aria-label',
  'Configuração: microfone, louvor, regras e sair');
 configInicio.onclick=function(){ abrirMenu(); };
 topoInicio.append(voltarInicio,configInicio);
 cartao.appendChild(topoInicio);
 var arteTitulo=document.createElement('img');
 arteTitulo.className='juno-arte-titulo';
 arteTitulo.src=ARTE_TITULO;
 arteTitulo.alt=TITULO;
 cartao.appendChild(arteTitulo);
 var tarjeta=el('div','juno-tarjeta-jogadores');
 var tarjetaTexto=el('span');
 tarjetaTexto.innerHTML=ICONE_PESSOAS;
 tarjetaTexto.appendChild(document.createTextNode(
  '2 a 4 jogadores'));
 tarjeta.appendChild(tarjetaTexto);
 cartao.appendChild(tarjeta);
 if(E.avisoSala)
  cartao.appendChild(el('p','juno-objetivo',E.avisoSala));
 var grade=el('div','juno-salas-padrao');
 SALAS_PADRAO.forEach(function(sala){
  var botao=el('button','juno-sala-padrao');
  botao.type='button';
  var iconeSala=el('span','juno-sala-icone');
  iconeSala.innerHTML=sala.icone==='casa'?ICONE_CASA:ICONE_ESTRELA;
  botao.appendChild(iconeSala);
  botao.appendChild(el('span','juno-sala-nome',sala.nome));
  var dentro=el('span','juno-sala-dentro',textoDentroSala(
   E.observadoresSalas&&E.observadoresSalas[sala.codigo]?
    E.observadoresSalas[sala.codigo].total:null));
  dentro.id='juno-sala-padrao-'+sala.codigo+'-dentro';
  botao.appendChild(dentro);
  var entrarSala=el('span','juno-sala-entrar');
  entrarSala.innerHTML='<span>Entrar</span>'+ICONE_SETA;
  botao.appendChild(entrarSala);
  botao.onclick=function(){ entrarNaSala(sala.codigo,false); };
  grade.appendChild(botao);
 });
 cartao.appendChild(grade);
 var totalAbertas=(E.diretorio&&E.diretorio.salas.length)||0;
 linhaBotoes(cartao,[{
  texto:'Salas'+
   (totalAbertas?' ('+totalAbertas+')':'')+
   (E.mostrarSalasAbertas?' ▴':' ▾'),
  classe:'juno-azul juno-btn-salas',id:'juno-botao-salas',
  icone:ICONE_LUPA,
  fn:function(){
   E.mostrarSalasAbertas=!E.mostrarSalasAbertas;
   garantirDiretorioSalas();
   atualizarDiretorioSalas();
   desenhar();
  }},{
  texto:'Criar sala',classe:'juno-verde juno-btn-criar',
  icone:ICONE_MAIS,
  fn:function(){ E.criarSalaAberto=!E.criarSalaAberto;
   desenhar(); }}]);
 desenharPainelCriarSala(cartao);
 if(E.mostrarSalasAbertas){
  // Entrada padrao (David, 27/12): Pesquisar sala abre
  // lista + codigo + convidar + quantos jogadores.
  var painel=el('div','juno-pesquisar-painel');
  var lista=el('div','juno-salas-abertas');
  lista.id='juno-salas-abertas';
  desenharListaSalasAbertas(lista);
  painel.appendChild(lista);
  desenharPainelSenhaSala(painel);
 if(E.callbacks.convidarAmigos) linhaBotoes(painel,[
  {texto:'Convidar amigos',classe:'juno-azul',
   icone:ICONE_PESSOAS,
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
  {texto:E.continuarPendente?'Continuar':'Jogar',
   classe:'juno-verde juno-jogar-grande',
   icone:ICONE_JOGAR,
   fn:function(){
    if(E.continuarPendente) continuarSnapshotPendente();
    else comecarPartidaSolo(); }}
 ]);
 // Baixar jogo (David, 27/12/2026): discreto, abaixo do
 // Jogar; botao compartilhado do index (cache offline).
 if(window.RC_BAIXAR_JOGO)
  cartao.appendChild(RC_BAIXAR_JOGO.criarBotao('uno'));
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
 var nomeSalaTopo=E.multi.nomeSala?
  (E.multi.padrao?('Sala '+E.multi.nomeSala):E.multi.nomeSala):
  'Sua sala';
 var titulo=el('div','juno-sala-titulo');
 titulo.appendChild(el('span','juno-sala-slogan',TITULO));
 var nomeTopo=el('b');
 if(E.salaTrancada) nomeTopo.innerHTML=ICONE_CADEADO;
 nomeTopo.appendChild(document.createTextNode(nomeSalaTopo));
 titulo.appendChild(nomeTopo);
 var config=el('button','juno-sala-btn');
 config.innerHTML=ICONE_ENGRENAGEM;
 config.type='button';
 config.setAttribute('aria-label',
  'Configuração: microfone, louvor, regras e sair');
 config.onclick=function(){ abrirMenu(); };
 topo.append(voltar,titulo,config);
 caixa.appendChild(topo);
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
 var esquerda=el('div','juno-coluna-assentos juno-coluna-esq');
 var direita=el('div','juno-coluna-assentos juno-coluna-dir');
 var topo=el('div','juno-ponta-assentos juno-ponta-topo');
 var baixo=el('div','juno-ponta-assentos juno-ponta-baixo');
 // Mesa retangular (David, 27/12): 8=4x4 nas laterais,
 // 9=4x4+ponta de cima, 10=4x4+pontas; menores equilibrados.
 var distribuicao={1:'E',2:'ED',3:'EDT',4:'EEDD',5:'EEDDT',
  6:'EEEDDD',7:'EEEDDDT',8:'EEEEDDDD',9:'EEEEDDDDT',
  10:'EEEEDDDDTB'}[E.tamanhoSala]||'EEEEDDDDTB';
 for(var numero=1;numero<=E.tamanhoSala;numero++){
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
    ocupante?String(ocupante.nome||'?').trim().charAt(0).toUpperCase():'+');
   botao.appendChild(avatar);
   botao.appendChild(el('div','juno-nome',
    ocupante?ocupante.nome+(meu?' (você)':'')+
     (ocupante.host?' · anfitrião':''):
    'sentar'));
   botao.dataset.assento=String(numero);
   botao.onclick=function(){ alternarAssento(numero); };
   ({E:esquerda,D:direita,T:topo,B:baixo}[
    distribuicao.charAt(numero-1)]||esquerda).appendChild(botao);
  })(numero);
 }
 var centro=el('div','juno-centro-mesa');
  centro.innerHTML=ICONE_TEMA_MESA;
  centro.appendChild(el('span','','SALA'));
 mesa.append(topo,esquerda,centro,direita,baixo);
 corpo.appendChild(mesa);
}
function desenharLobby(corpo){
 desenharTopoSalaPadrao(corpo);
 desenharAssentosLobby(corpo);
 var caixa=el('div','juno-sala-padrao-wrap juno-sala-acoes');
 if(E.avisoSala)
  caixa.appendChild(el('p','juno-sala-info',E.avisoSala));
 if(!E.multi.padrao)
  caixa.appendChild(el('p','juno-sala-info',
   E.salaTrancada?'Sala trancada: só entra quem tem a senha.':
   'Sala pública: aparece na lista Salas.'));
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
 var dupla=el('div','juno-sala-dupla');
 var convidar=el('button','',
  'Convidar amigos');
 convidar.type='button';
 convidar.disabled=!E.callbacks.convidarAmigos;
 convidar.onclick=function(){
  if(E.callbacks.convidarAmigos)
   E.callbacks.convidarAmigos(E.multi.codigo,
    Math.max(1,E.multi.presenca.length));
 };
 var bots=el('button',E.completarBots?'ativo':'',
  'Completar com bots');
 bots.type='button';
 bots.disabled=!E.multi.host;
 bots.title=E.multi.host?'':
  'Só o anfitrião muda os bots';
 bots.onclick=function(){
  E.completarBots=!E.completarBots;
  enviarLobby(); desenhar(); };
 dupla.appendChild(convidar);
 desenharTrancaLobby(dupla);
 caixa.appendChild(dupla);
 var iniciar=el('button','juno-iniciar-grande',
  E.multi.host?'Iniciar partida':
  (E.multi.hostId?'Aguardando o anfitrião...':
   'Procurando o anfitrião...'));
 iniciar.type='button';
 iniciar.disabled=!E.multi.host||!E.multi.conectado;
 iniciar.onclick=function(){ comecarPartidaSala(); };
 caixa.appendChild(iniciar);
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
 bots.className='juno-bots-btn'+(E.completarBots?' ativo':'');
 caixa.appendChild(bots);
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
function continuarSnapshotPendente(){
 var snap=E.continuarPendente;
 E.continuarPendente=null;
 if(!snap){ comecarPartidaSolo(); return; }
 if(snap.estado&&snap.estado.sala&&
    restaurarSalaSnapshot(snap)) return;
 garantirPodeJogar(function(pode){
  if(!E) return;
  if(pode&&restaurarSnapshot(snap)) return;
  E.modo='inicio'; desenhar();
 });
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
    !!convite.host,{nomeSala:convite.nomeSala||'',
     trancada:!!convite.trancada});
  });
  return;
 }
 // Intro primeiro (David, 27/12/2026): jogo em andamento nao
 // abre sozinho nem pula a introducao. O snapshot fica
 // pendente e o botao principal vira Continuar.
 if(snap&&snap.jogo===JOGO_ID&&snap.estado&&
    Date.now()-(snap.salvoEm||0)<7*24*3600*1000){
  var estSnap=snap.estado;
  if((estSnap.sala&&estSnap.sala.codigo&&
      (estSnap.partida||estSnap.publica))||
     (estSnap.partida&&estSnap.partida.jogadores&&
      estSnap.partida.fase!=='fim'))
   E.continuarPendente=snap;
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

