// ===== Que Desenho É Esse? (jogo animado multiplayer) =====
// Padrao da Rede Crista (interface, sala, mesa, pause, layout):
// ver PADRAO-REDE-CRISTA.md na raiz do repo antes de mexer.
// Gartic bíblico do David: tema bíblico, objetos da Bíblia. O
// desenhista sorteado escolhe 1 palavra entre 4 opções e desenha
// em 1 minuto; os outros veem o desenho em tempo real e adivinham
// no chat. Dicas: letras vão aparecendo e parte do versículo onde
// o objeto aparece (com a palavra escondida). Pontos de quem
// acerta: em até 10s = 3 pontos, em até 20s = 2, acertou = 1,
// não acertou = 0; o desenhista ganha 1 por pessoa que acertar.
// De 2 a 10 jogadores, todos desenham uma vez, placar no fim.
// Salas padrão/criar/salas abertas/convidar/microfone no pause/
// like-denúncia-ban igual ao Cidadão ou Infiltrado? (mesma RPC de
// avaliação e mesmo bloqueio de 24h). Bots desenham simples e
// adivinham, para jogar sozinho. Celular de pé.
// API igual aos outros jogos: window.iniciarJogoDesenho(container,
// callbacks) com obterProgresso/salvarProgresso/mostrarVersiculo/
// avisarCriador/aoSair/obterSupabase/obterUsuario/restaurarEstado/
// salaConvite/convidarAmigos/aoEntrarSala.
// Progresso id 'desenho': {faseMaxima, concluiu (vitórias),
// tentativas (partidas), pontos, acertos, desenhos,
// likesRecebidos}, merge pelo maior valor.
(function(){
'use strict';

var JOGO_ID='desenho';
var TITULO='Que Desenho É Esse?';
var DESCRICAO='Desenhe objetos da Bíblia em 1 minuto e adivinhe o desenho dos amigos!';
var FINAL_REF='Habacuque 2:2';
var SLOGAN='Desenhe a Palavra e adivinhe com os amigos — “Escreve a visão, e torna-a bem legível”. ✝️';
var TEMPO_ESCOLHA=15, TEMPO_DESENHO=60, TEMPO_REVELACAO=6;

// Objetos bíblicos: [palavra, categoria, referência, parte do
// versículo onde aparece (dica, palavra escondida na tela),
// tipo de desenho simples do bot]
var PALAVRAS=[
 ['Arca de Noé','Objetos da Bíblia','Gênesis 6:14','Faze para ti uma ____ de madeira de gofer','arca'],
 ['Arca da Aliança','Objetos da Bíblia','Êxodo 25:10','Também farão uma ____ de madeira de acácia','arca'],
 ['Barco','Objetos da Bíblia','Mateus 8:23','E, entrando ele no ____, seus discípulos o seguiram','barco'],
 ['Rede de pesca','Objetos da Bíblia','Lucas 5:5','Sobre a tua palavra lançarei a ____','rede'],
 ['Peixe','Objetos da Bíblia','João 6:9','Cinco pães de cevada e dois ____','peixe'],
 ['Pão','Objetos da Bíblia','João 6:35','Eu sou o ____ da vida','pao'],
 ['Cálice','Objetos da Bíblia','Lucas 22:20','Este ____ é o novo testamento no meu sangue','calice'],
 ['Cruz','Objetos da Bíblia','Lucas 9:23','Tome cada dia a sua ____, e siga-me','cruz'],
 ['Coroa de espinhos','Objetos da Bíblia','Mateus 27:29','E, tecendo uma ____, puseram-na na cabeça dele','coroa'],
 ['Coroa','Objetos da Bíblia','Apocalipse 2:10','Dar-te-ei a ____ da vida','coroa'],
 ['Estrela','Objetos da Bíblia','Mateus 2:2','Vimos a sua ____ no oriente','estrela'],
 ['Manjedoura','Objetos da Bíblia','Lucas 2:7','E deitou-o numa ____, porque não havia lugar','manjedoura'],
 ['Tenda','Objetos da Bíblia','Hebreus 11:9','Habitou em ____ com Isaque e Jacó','tenda'],
 ['Altar','Objetos da Bíblia','Gênesis 8:20','E edificou Noé um ____ ao Senhor','altar'],
 ['Tábuas da Lei','Objetos da Bíblia','Êxodo 31:18','Deu a Moisés as duas ____ do testemunho','tabuas'],
 ['Cajado','Objetos da Bíblia','Êxodo 4:2','Que é isso na tua mão? E ele disse: um ____','cajado'],
 ['Funda','Objetos da Bíblia','1 Samuel 17:40','E a sua ____ na mão, e chegou-se ao filisteu','funda'],
 ['Pedra','Objetos da Bíblia','1 Samuel 17:49','E tirou dali uma ____, e com a funda a atirou','pedra'],
 ['Espada','Objetos da Bíblia','Hebreus 4:12','A palavra de Deus é mais cortante do que qualquer ____','espada'],
 ['Escudo','Objetos da Bíblia','Efésios 6:16','Tomando sobretudo o ____ da fé','escudo'],
 ['Trombeta','Objetos da Bíblia','Josué 6:5','Ao som da ____, o povo gritará','trombeta'],
 ['Harpa','Objetos da Bíblia','Salmos 33:2','Louvai ao Senhor com ____','harpa'],
 ['Candelabro','Objetos da Bíblia','Êxodo 25:31','Também farás um ____ de ouro puro','candelabro'],
 ['Lâmpada','Objetos da Bíblia','Salmos 119:105','____ para os meus pés é a tua palavra','lampada'],
 ['Azeite','Objetos da Bíblia','2 Reis 4:2','Tua serva não tem nada em casa, senão uma botija de ____','jarro'],
 ['Jarro','Objetos da Bíblia','João 4:28','Deixou, pois, a mulher o seu ____','jarro'],
 ['Cesta','Objetos da Bíblia','Mateus 14:20','Levantaram doze ____ cheias de pedaços','cesta'],
 ['Manto','Objetos da Bíblia','2 Reis 2:13','Tomou o ____ de Elias, que dele caíra','manto'],
 ['Sandálias','Objetos da Bíblia','Êxodo 3:5','Tira as ____ dos teus pés','sandalia'],
 ['Chave','Objetos da Bíblia','Mateus 16:19','E eu te darei as ____ do reino dos céus','chave'],
 ['Porta','Objetos da Bíblia','João 10:9','Eu sou a ____; se alguém entrar por mim, salvar-se-á','porta'],
 ['Escada','Objetos da Bíblia','Gênesis 28:12','E eis uma ____ posta na terra, cujo topo tocava nos céus','escada'],
 ['Poço','Objetos da Bíblia','João 4:6','Estava ali a fonte de Jacó; Jesus assentou-se junto do ____','poco'],
 ['Rolo','Objetos da Bíblia','Lucas 4:17','E foi-lhe dado o livro do profeta Isaías; e, abrindo o ____','rolo'],
 ['Moeda','Objetos da Bíblia','Mateus 22:19','Mostrai-me a ____ do tributo','moeda'],
 ['Anel','Objetos da Bíblia','Lucas 15:22','Ponde-lhe um ____ na mão','anel'],
 ['Semente','Objetos da Bíblia','Mateus 13:3','Eis que o semeador saiu a semear; e parte da ____ caiu','semente'],
 ['Videira','Objetos da Bíblia','João 15:1','Eu sou a ____ verdadeira, e meu Pai é o lavrador','videira'],
 ['Árvore','Objetos da Bíblia','Salmos 1:3','Pois será como a ____ plantada junto a ribeiros de águas','arvore'],
 ['Ovelha','Objetos da Bíblia','Lucas 15:4','Qual de vós, tendo cem ____ e perdendo uma','ovelha'],
 ['Pomba','Objetos da Bíblia','Mateus 3:16','Viu o Espírito de Deus descendo como ____','pomba'],
 ['Sol','Objetos da Bíblia','Salmos 19:4','Neles pôs uma tenda para o ____','sol'],
 ['Lua','Objetos da Bíblia','Salmos 136:9','A ____ e as estrelas para presidirem à noite','lua'],
 ['Nuvem','Objetos da Bíblia','Êxodo 13:21','O Senhor ia adiante deles, de dia numa coluna de ____','nuvem'],
 ['Arco-íris','Objetos da Bíblia','Gênesis 9:13','O meu ____ tenho posto na nuvem; este será por sinal da aliança','arcoiris'],
 ['Montanha','Objetos da Bíblia','Mateus 5:1','Jesus subiu a um ____, e assentou-se','montanha'],
 ['Rio','Objetos da Bíblia','Salmos 46:4','Há um ____ cujas correntes alegram a cidade de Deus','rio'],
 ['Casa','Objetos da Bíblia','Josué 24:15','Eu e a minha ____ serviremos ao Senhor','casa'],
 ['Templo','Objetos da Bíblia','João 2:19','Derribai este ____, e em três dias o levantarei','templo'],
 ['Trono','Objetos da Bíblia','Isaías 6:1','Vi ao Senhor assentado sobre um alto e sublime ____','trono'],
 ['Taça de ouro','Objetos da Bíblia','Apocalipse 5:8','____ de ouro cheias de incenso, que são as orações dos santos','calice'],
 ['Incenso','Objetos da Bíblia','Mateus 2:11','Ofereceram-lhe dádivas: ouro, ____ e mirra','jarro'],
 ['Mirra','Objetos da Bíblia','Mateus 2:11','Ofereceram-lhe dádivas: ouro, incenso e ____','jarro'],
 ['Ouro','Objetos da Bíblia','Mateus 2:11','Ofereceram-lhe dádivas: ____, incenso e mirra','moeda'],
 ['Vinho','Objetos da Bíblia','João 2:9','O mestre-sala provou a água feita ____','calice'],
 ['Mel','Objetos da Bíblia','Salmos 119:103','Mais doces do que o ____ à minha boca','jarro'],
 ['Leite','Objetos da Bíblia','Êxodo 3:8','Uma terra que mana ____ e mel','jarro'],
 ['Trigo','Objetos da Bíblia','Mateus 13:30','Ajuntai o ____ no meu celeiro','trigo'],
 ['Uva','Objetos da Bíblia','Números 13:23','Cortaram um ramo com um cacho de ____','videira'],
 ['Figueira','Objetos da Bíblia','Lucas 19:4','Subiu a uma ____ para o ver','arvore'],
 ['Palmeira','Objetos da Bíblia','Salmos 92:12','O justo florescerá como a ____','arvore'],
 ['Cedro','Objetos da Bíblia','Salmos 92:12','Crescerá como o ____ no Líbano','arvore'],
 ['Leão','Objetos da Bíblia','1 Pedro 5:8','O diabo anda em derredor, bramando como ____','leao'],
 ['Cordeiro','Objetos da Bíblia','João 1:29','Eis o ____ de Deus, que tira o pecado do mundo','ovelha'],
 ['Cavalo','Objetos da Bíblia','Apocalipse 19:11','E eis um ____ branco','cavalo'],
 ['Jumento','Objetos da Bíblia','Mateus 21:5','Eis que o teu Rei aí te vem, montado num ____','cavalo'],
 ['Camelo','Objetos da Bíblia','Mateus 19:24','É mais fácil passar um ____ pelo fundo de uma agulha','camelo'],
 ['Águia','Objetos da Bíblia','Isaías 40:31','Subirão com asas como ____','aguia'],
 ['Serpente','Objetos da Bíblia','Gênesis 3:1','Ora, a ____ era mais astuta que todas as alimárias','serpente'],
 ['Arco','Objetos da Bíblia','Gênesis 9:13','O meu ____ tenho posto na nuvem','arco'],
 ['Flecha','Objetos da Bíblia','Salmos 127:4','Como ____ na mão de um valente','flecha'],
 ['Lança','Objetos da Bíblia','1 Samuel 18:11','E Saul atirou a ____, dizendo: encravarei a Davi','lanca'],
 ['Capacete','Objetos da Bíblia','Efésios 6:17','Tomai também o ____ da salvação','capacete'],
 ['Cinto','Objetos da Bíblia','2 Reis 1:8','Um ____ de couro cingido aos lombos','cinto'],
 ['Véu','Objetos da Bíblia','Mateus 27:51','E eis que o ____ do templo se rasgou em dois','veu'],
 ['Túnica','Objetos da Bíblia','Gênesis 37:3','E fez-lhe uma ____ de várias cores','manto'],
 ['Toalha','Objetos da Bíblia','João 13:4','Tomando uma ____, cingiu-se','veu'],
 ['Bacia','Objetos da Bíblia','João 13:5','Depois deitou água numa ____','bacia'],
 ['Mesa','Objetos da Bíblia','Salmos 23:5','Preparas uma ____ perante mim','mesa'],
 ['Cadeira','Objetos da Bíblia','Mateus 23:2','Na ____ de Moisés estão assentados os escribas','cadeira'],
 ['Cama','Objetos da Bíblia','2 Reis 4:10','Ponhamos ali uma ____, e uma mesa, e uma cadeira','cama'],
 ['Navio','Objetos da Bíblia','Atos 27:41','Dando num lugar de dois mares, encalharam o ____','barco'],
 ['Âncora','Objetos da Bíblia','Hebreus 6:19','A qual temos como ____ da alma, segura e firme','ancora'],
 ['Vela','Objetos da Bíblia','Mateus 5:15','Nem se acende a ____ e se coloca debaixo do alqueire','vela'],
 ['Tesouro','Objetos da Bíblia','Mateus 6:21','Porque onde estiver o vosso ____, aí estará o vosso coração','tesouro'],
 ['Pérola','Objetos da Bíblia','Mateus 13:46','Achando uma ____ de grande valor, vendeu tudo','perola'],
 ['Diamante','Objetos da Bíblia','Ezequiel 3:9','Como ____, mais forte do que a pederneira, fiz a tua testa','perola'],
 ['Sal','Objetos da Bíblia','Mateus 5:13','Vós sois o ____ da terra','jarro'],
 ['Fogo','Objetos da Bíblia','Atos 2:3','E foram vistas línguas repartidas, como que de ____','fogo'],
 ['Vento','Objetos da Bíblia','João 3:8','O ____ sopra onde quer','vento'],
 ['Chuva','Objetos da Bíblia','Gênesis 7:12','E houve ____ sobre a terra quarenta dias','chuva'],
 ['Deserto','Objetos da Bíblia','Mateus 4:1','Então foi conduzido Jesus pelo Espírito ao ____','deserto'],
 ['Jardim','Objetos da Bíblia','Gênesis 2:8','E plantou o Senhor Deus um ____ no Éden','jardim'],
 ['Cidade','Objetos da Bíblia','Mateus 5:14','Não se pode esconder uma ____ edificada sobre um monte','cidade'],
 ['Muro','Objetos da Bíblia','Neemias 6:15','Acabou-se, pois, o ____ aos vinte e cinco de elul','muro'],
 ['Torre','Objetos da Bíblia','Gênesis 11:4','Edifiquemos uma cidade e uma ____ cujo cume toque nos céus','torre'],
 ['Fornalha','Objetos da Bíblia','Daniel 3:17','Nosso Deus nos pode livrar da ____ de fogo ardente','fornalha'],
 ['Cova dos leões','Objetos da Bíblia','Daniel 6:16','O teu Deus te livre da ____','cova']
];

var BOTS=[
 {nome:'Maria',emoji:'🌸'},{nome:'João',emoji:'🐟'},
 {nome:'Ana',emoji:'🕊️'},{nome:'Lucas',emoji:'📜'},
 {nome:'Sara',emoji:'⭐'},{nome:'Tiago',emoji:'⚓'},
 {nome:'Lídia',emoji:'🧵'},{nome:'Elias',emoji:'🔥'},
 {nome:'Rute',emoji:'🌾'},{nome:'Davi',emoji:'🎵'}
];
var EMOJIS_JOGADOR=['😀','😎','🤠','🥸','😇','🤓','🦸','🧕','😺','🦁'];
// Arte tematica do titulo (David, 27/12): gerada no estilo
// Canva, comprimida e embutida pra carregar junto do jogo.
var ARTE_TITULO='data:image/jpeg;base64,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';
// Icones desenhados da intro tematica (David, 27/12): sem emojis.
var ICONE_TEMA_MESA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l3-1L20 6a2.1 2.1 0 0 0-3-3L4 16z"/><path d="M14.5 6.5l3 3"/></svg>';
var ICONE_LUPA='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.8-3.8"/></svg>';
var ICONE_MAIS='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
var ICONE_JOGAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>';
var ICONE_ENGRENAGEM='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1"/></svg>';
var ICONE_PESSOAS='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.2"/><path d="M3.5 19c.7-3 2.8-4.5 5.5-4.5S13.8 16 14.5 19M16 5.4a3.2 3.2 0 010 5.9M17.8 14.7c1.5.6 2.4 1.9 2.8 4.3"/></svg>';
var ICONE_ESTRELA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6L12 16.7 6.6 19.6l1.1-6L3.2 9.4l6.1-.8z"/></svg>';
var ICONE_CASA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11l8-7 8 7M6 9.5V20h12V9.5M10 20v-5h4v5"/></svg>';
// Icones desenhados da tela final (David, 29/12/2026): sem emoji.
var ICONE_TROFEU='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4a1 1 0 0 0-1 1c0 2.8 1.8 4.6 4.4 4.9M17 6h3a1 1 0 0 1 1 1c0 2.8-1.8 4.6-4.4 4.9"/></svg>';
var ICONE_REPETIR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.3-5.6M20 3v5h-5"/></svg>';
var ICONE_CURTIR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11v9H4a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1zM7 11l4.2-7.2c1.7 0 2.8 1.1 2.8 2.8L13.4 10H20a1 1 0 0 1 1 1.2l-1.2 7A2 2 0 0 1 17.8 20H7"/></svg>';
var ICONE_DENUNCIAR='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/></svg>';
var ICONE_BOT='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="8" width="14" height="11" rx="3"/><path d="M12 8V4M9 4h6"/><circle cx="9.5" cy="13" r=".8"/><circle cx="14.5" cy="13" r=".8"/><path d="M9.5 16.5h5"/></svg>';
var ICONE_CONFIRMAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5"/></svg>';
function iconeFinal(svg,classe){
 var span=el('span','jdes-icone-final '+(classe||''));
 span.innerHTML=svg;
 return span;
}
function nomeFinal(jogador){
 var nome=el('span','jdes-nome-final');
 nome.appendChild(el('span','',primeiroNome(jogador.nome)));
 if(jogador.bot) nome.appendChild(iconeFinal(ICONE_BOT,'jdes-icone-bot'));
 return nome;
}
var ICONE_SETA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
var ICONE_CADEADO='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
var ICONE_LIXEIRA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/></svg>';
var ICONE_CADEADO_ABERTO='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 7.8-1.3"/></svg>';
var SALAS_PADRAO=[
 {codigo:'PADRAO1',nome:'Belém',icone:'estrela'},
 {codigo:'PADRAO2',nome:'Nazaré',icone:'casa'}
];
var CORES=['#1a1a1a','#c92b3a','#f97316','#e8b93d','#2e8a4f',
 '#1a73c9','#7c3aed','#ec4899','#8b5a2b','#ffffff'];
var LARGURAS=[4,9,16,26];

var E=null;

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
  .replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
}
function pontosPorTempo(segundosDecorridos){
 if(segundosDecorridos<=10) return 3;
 if(segundosDecorridos<=20) return 2;
 return 1;
}

var CSS_JD=[
'.jdes-tela{position:fixed;inset:0;z-index:999;overflow:hidden;overscroll-behavior:none;touch-action:manipulation;display:flex;flex-direction:column;font-family:Poppins,Noto Color Emoji,Segoe UI Emoji,Apple Color Emoji,Arial,sans-serif;background:linear-gradient(180deg,#06303a,#0b5563);color:#fff}',
'.jdes-tela button,.jdes-tela input,.jdes-tela textarea{font-family:inherit;font-weight:600;touch-action:manipulation}',
'.jdes-topo{display:flex;align-items:center;gap:8px;padding:10px 12px;flex:none}',
'.jdes-topo h2{margin:0;font-size:17px;flex:1;text-shadow:0 2px 6px rgba(90,45,0,.45);min-width:0}',
'.jdes-btn-redondo{width:46px;height:46px;flex:none;border-radius:50%;border:2px solid rgba(255,255,255,.7);background:rgba(255,255,255,.92);color:#5c3405;font-size:17px;cursor:pointer;line-height:1}',
'.jdes-btn-redondo.jdes-mic-ligado{background:#2e8a4f;color:#fff;border-color:#bff0cf}',
'.jdes-btn-redondo.jdes-falando{box-shadow:0 0 0 4px rgba(46,204,113,.85)}',
'.jdes-corpo{flex:1;min-height:0;overflow-y:auto;overflow-x:clip;overscroll-behavior:contain;padding:4px 12px calc(8px + env(safe-area-inset-bottom));box-sizing:border-box;-webkit-overflow-scrolling:touch}',
'.jdes-cartao{background:rgba(255,255,255,.97);color:#4a2c05;border-radius:18px;padding:16px;max-width:620px;margin:8px auto;box-shadow:0 10px 26px rgba(90,45,0,.35);box-sizing:border-box;overflow-wrap:break-word}',
'.jdes-cartao h3{margin:2px 0 8px;font-size:19px;color:#5c3405}',
'.jdes-tag{letter-spacing:2px;font-size:11.5px;font-weight:800;color:#b7791f;margin:0}',
'.jdes-texto{font-size:14.5px;line-height:1.55}',
'.jdes-objetivo{font-size:13.5px;color:#b45f06;font-weight:bold;line-height:1.5}',
'.jdes-slogan{font-size:15.5px;line-height:1.5;font-weight:700;color:#5c3405}',
'.jdes-slogan-topo{max-width:620px;margin:2px auto 8px;text-align:center;font-weight:700;font-size:13.5px;line-height:1.45;text-shadow:0 2px 6px rgba(90,45,0,.55)}',
'.jdes-tempo{display:inline-flex;align-items:center;justify-content:center;width:52px;height:52px;border-radius:50%;border:4px solid #f5a94b;background:#fff3df;color:#b45f06;font-weight:800;font-size:16px;flex:none}',
'.jdes-linha-topo{display:flex;align-items:center;gap:12px}',
'.jdes-linha-topo .jdes-cresce{flex:1;min-width:0}',
'.jdes-mascara{font-size:clamp(22px,6.5vw,32px);font-weight:800;letter-spacing:4px;color:#5c3405;text-align:center;margin:8px 0 2px;line-height:1.25;overflow-wrap:break-word}',
'.jdes-dica-versiculo{background:#fff8e6;border:2px dashed #e8b93d;border-radius:14px;padding:11px 14px;font-size:14px;line-height:1.55;color:#4a3319;margin:10px 0}',
'.jdes-dica-versiculo b{color:#b7791f}',
'.jdes-opcoes{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0}',
'.jdes-opcao{border:3px solid #f0c98a;background:linear-gradient(160deg,#fff,#fff3df);color:#5c3405;border-radius:16px;padding:18px 10px;font-size:15.5px;font-weight:800;cursor:pointer;box-shadow:0 5px 12px rgba(90,45,0,.18);overflow-wrap:break-word}',
'.jdes-opcao:active{transform:scale(.98)}',
'.jdes-quadro{max-width:620px;margin:8px auto;background:#fff;border-radius:18px;padding:8px;box-shadow:0 10px 26px rgba(90,45,0,.35);box-sizing:border-box}',
'.jdes-canvas{display:block;width:100%;height:auto;aspect-ratio:4/3;background:#fff;border-radius:12px;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}',
'.jdes-canvas.desenhando{cursor:crosshair}',
'.jdes-ferramentas{max-width:620px;margin:8px auto;background:rgba(255,255,255,.97);border-radius:16px;padding:10px;box-shadow:0 8px 20px rgba(90,45,0,.3);box-sizing:border-box}',
'.jdes-cores{display:flex;gap:7px;flex-wrap:wrap;justify-content:center}',
'.jdes-cor{width:38px;height:38px;border-radius:50%;border:3px solid #e5d5bd;cursor:pointer;padding:0}',
'.jdes-cor.ativo{border-color:#5c3405;box-shadow:0 0 0 3px #ffd94d}',
'.jdes-pinceis{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:10px}',
'.jdes-pincel{border:2px solid #f0c98a;background:#fff3df;color:#5c3405;border-radius:999px;padding:9px 15px;font-size:13.5px;font-weight:800;cursor:pointer}',
'.jdes-pincel.ativo{background:#b45f06;color:#fff;border-color:#b45f06}',
'.jdes-jogadores{display:flex;gap:8px;overflow-x:auto;max-width:620px;margin:10px auto;padding:4px 2px;-webkit-overflow-scrolling:touch}',
'.jdes-jogador{position:relative;text-align:center;min-width:66px;flex:none}',
'.jdes-avatar{position:relative;width:54px;height:54px;margin:0 auto;border-radius:50%;background:linear-gradient(160deg,#fff,#ffe8c7);border:3px solid rgba(255,255,255,.9);display:flex;align-items:center;justify-content:center;font-size:24px;box-shadow:0 5px 12px rgba(90,45,0,.35)}',
'.jdes-jogador.desenhando .jdes-avatar{border-color:#ffd94d;box-shadow:0 0 0 4px rgba(255,217,77,.8)}',
'.jdes-jogador.acertou .jdes-avatar{border-color:#2ecc71;box-shadow:0 0 0 4px rgba(46,204,113,.8)}',
'.jdes-jogador.falando .jdes-avatar{box-shadow:0 0 0 4px rgba(46,204,113,.9)}',
'.jdes-num{position:absolute;top:-5px;left:-5px;background:#b45f06;color:#fff;border:2px solid #fff;border-radius:50%;width:22px;height:22px;font-size:12px;font-weight:800;display:flex;align-items:center;justify-content:center}',
'.jdes-nome{font-size:12px;font-weight:700;margin-top:4px;text-shadow:0 1px 4px rgba(90,45,0,.6);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:76px}',
'.jdes-pontos{font-size:11px;font-weight:800;background:rgba(90,45,0,.75);color:#ffd94d;border-radius:999px;padding:1px 8px;display:inline-block;margin-top:2px}',
'.jdes-acertaram{display:flex;gap:10px;overflow-x:auto;max-width:620px;margin:8px auto 2px;padding:4px 2px;min-height:8px;-webkit-overflow-scrolling:touch}',
'.jdes-acertou-carinha{position:relative;text-align:center;flex:none;animation:jdes-pop .35s ease}',
'.jdes-acertou-carinha .jdes-avatar{border-color:#2ecc71;box-shadow:0 0 0 4px rgba(46,204,113,.85)}',
'.jdes-acertou-check{position:absolute;top:-7px;right:-7px;font-size:20px;filter:drop-shadow(0 2px 3px rgba(0,0,0,.4))}',
'@keyframes jdes-pop{0%{transform:scale(.4)}70%{transform:scale(1.18)}100%{transform:scale(1)}}',
'.jdes-chat{max-width:620px;margin:8px auto;display:flex;flex-direction:column;gap:7px;max-height:26vh;overflow-y:auto;padding-right:2px;-webkit-overflow-scrolling:touch}',
'.jdes-palpite-linha{display:flex;gap:8px;max-width:620px;margin:8px auto;position:sticky;bottom:0;padding:8px 0 calc(8px + env(safe-area-inset-bottom));background:linear-gradient(180deg,rgba(249,115,22,0),#f97316 35%);z-index:5}',
'.jdes-palpite{flex:1;min-width:0;border:0;border-radius:999px;padding:14px 16px;font-size:16px;box-shadow:0 6px 16px rgba(90,45,0,.35)}',
'.jdes-palpite-linha button{border:0;border-radius:999px;padding:14px 20px;font-size:16px;font-weight:800;cursor:pointer;color:#fff}',
'.jdes-teclado-aberto .jdes-quadro{max-width:min(620px,52vh)}',
'.jdes-teclado-aberto .jdes-chat{max-height:15vh}',
'.jdes-teclado-aberto .jdes-cartao{padding:10px 14px}',
'.jdes-msg{background:rgba(70,38,5,.78);border-radius:14px;padding:9px 13px;font-size:13.5px;line-height:1.45;overflow-wrap:break-word}',
'.jdes-msg b{color:#ffd94d}',
'.jdes-msg.acerto{background:rgba(20,90,45,.92)}',
'.jdes-msg.sistema{background:rgba(255,248,230,.97);color:#4a3319}.jdes-msg.sistema b{color:#b7791f}',
'.jdes-entrada{display:flex;gap:8px;max-width:620px;margin:8px auto;position:sticky;bottom:0;padding:6px 0}',
'.jdes-entrada input{flex:1;min-width:0;border:0;border-radius:999px;padding:14px 16px;font-size:16px;box-shadow:0 6px 16px rgba(90,45,0,.35)}',
'.jdes-linha-botoes{display:flex;gap:10px;flex-wrap:wrap;margin-top:14px}',
'.jdes-linha-botoes button{flex:1;min-width:min(140px,100%);border:0;border-radius:12px;padding:15px 16px;font-size:15px;font-weight:bold;cursor:pointer;color:#fff;overflow-wrap:break-word;white-space:normal}',
'.jdes-azul{background:#1a73c9}.jdes-vermelho{background:#c92b3a}.jdes-amarelo{background:#e8b93d;color:#3a2c00!important}.jdes-preto{background:#111}.jdes-verde{background:#2e8a4f}.jdes-cinza{background:#5b6b7c}',
'.jdes-linha-botoes button:disabled{opacity:.55;cursor:default}',
'.jdes-chips{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}',
'.jdes-chip{border:2px solid #f0c98a;background:#fff3df;color:#5c3405;border-radius:999px;padding:9px 16px;font-size:14px;cursor:pointer}',
'.jdes-chip.ativo{background:#b45f06;color:#fff;border-color:#b45f06}',
'.jdes-codigo{font-size:32px;font-weight:800;letter-spacing:6px;text-align:center;color:#b45f06;background:#fff3df;border:2px dashed #f5a94b;border-radius:16px;padding:12px;margin:10px 0}',
'.jdes-entrada-codigo{width:100%;box-sizing:border-box;text-align:center;font-size:20px;letter-spacing:5px;text-transform:uppercase;border:2px solid #f0c98a;border-radius:14px;padding:13px}',
'.jdes-pesquisar-painel{margin-top:4px}',
'.jdes-linha-botoes button.jdes-jogar-grande{padding:18px 16px;font-size:19px;border-radius:14px}',
'.jdes-tela:has(.jdes-sala-padrao-wrap) .jdes-topo{display:none}',
'.jdes-sala-padrao-wrap{max-width:620px;width:100%;margin:0 auto;box-sizing:border-box}',
'.jdes-sala-topo{display:flex;align-items:center;gap:10px;padding:8px 2px 2px}',
'.jdes-sala-btn{width:46px;height:46px;flex:none;border-radius:50%;border:0;background:rgba(255,255,255,.96);color:#8a4b12;font-size:22px;font-weight:900;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.25);line-height:1}',
'.jdes-sala-titulo{flex:1;min-width:0;text-align:center;line-height:1.2}',
'.jdes-sala-titulo b{display:block;font-size:21px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.jdes-sala-slogan{display:block;font-size:12px;font-weight:700;opacity:.92;margin-top:2px}',
'.jdes-sala-pill{display:flex;justify-content:center;margin:8px auto 2px}',
'.jdes-sala-pill span{background:rgba(255,255,255,.92);color:#8a4b12;border-radius:999px;padding:7px 16px;font-size:13.5px;font-weight:800;box-shadow:0 3px 10px rgba(0,0,0,.2);max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.jdes-tela .jdes-corpo .jdes-mesa-redonda{position:relative;aspect-ratio:1;width:min(100%,420px);margin:8px auto 2px;padding:0;box-sizing:border-box;border-radius:24px;background:linear-gradient(180deg,#06333d,#0b5563);border:1.5px solid rgba(232,197,106,.55);box-shadow:0 6px 14px rgba(4,18,38,.30)}',
'.jdes-tela .jdes-corpo .jdes-mesa-redonda .jdes-centro-mesa{position:absolute;left:50%;top:50%;width:54%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle at 35% 25%,#14606e,#08424e);border:3px solid #e8c56a;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;color:#f2d67e;min-width:0;padding:10px 4px;box-sizing:border-box}',
'.jdes-mesa-redonda .jdes-centro-mesa svg{width:36px;height:36px;fill:none;stroke:#f2d67e;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
'.jdes-mesa-redonda .jdes-centro-mesa span{font-size:11px;font-weight:900;letter-spacing:3px;color:#ffd54f}',
'.jdes-tela .jdes-corpo .jdes-mesa-redonda .jdes-assento{position:absolute;transform:translate(-50%,-50%);z-index:1;width:64px;background:transparent;border:0;color:#fff;padding:0;text-align:center;cursor:pointer;box-shadow:none;display:flex;flex-direction:column;align-items:center;gap:2px}',
'.jdes-mesa-redonda .jdes-assento:disabled{opacity:1;cursor:default}',
'.jdes-mesa-redonda .jdes-avatar{width:42px;height:42px;font-size:16px;font-weight:900;color:#0a1f3d;background:linear-gradient(180deg,#f2d67e,#c9a13b);border:2px solid #fff3d6;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 14px rgba(4,18,38,.35);margin:0 auto}',
'.jdes-mesa-redonda .jdes-assento.vazio .jdes-avatar{background:rgba(255,255,255,.10);border:1.5px dashed rgba(232,197,106,.75);color:#e8c56a;font-size:18px;box-shadow:none}',
'.jdes-mesa-redonda .jdes-assento.meu .jdes-avatar{outline:2px solid #e8c56a;outline-offset:2px}',
'.jdes-mesa-redonda .jdes-assento.anfitriao .jdes-avatar{box-shadow:0 0 0 2px #fff,0 6px 14px rgba(4,18,38,.35)}',
'.jdes-mesa-redonda .jdes-nome{color:#fff;font-size:10.5px;font-weight:700;max-width:64px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin:0 auto}',
'.jdes-mesa-redonda .jdes-avatar img{width:100%;height:100%;object-fit:cover;border-radius:50%;display:block}',
'.jdes-levantar-btn{display:block;width:100%;border:0;border-radius:14px;padding:13px 10px;margin-top:10px;background:rgba(255,255,255,.96);color:#123a6d;font-size:15px;font-weight:900;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.22)}',
'.jdes-levantar-btn:disabled{opacity:.65;cursor:default}',
'.jdes-assento-status{display:inline-block;margin-top:2px;border-radius:999px;padding:2px 10px;font-size:11px;font-weight:900;background:rgba(255,255,255,.88);color:#8a4b12}',
'.jdes-assento-status.pronto{background:#22b573;color:#fff}',
'.jdes-assento-status.fechado{background:rgba(0,0,0,.45);color:#fff}',
'.jdes-sala-acoes{max-width:620px;margin:8px auto 0;width:100%;box-sizing:border-box;display:flex;flex-direction:column;flex:1 1 auto;min-height:0}',
'.jdes-corpo:has(>.jdes-sala-acoes){display:flex;flex-direction:column}',
'.jdes-sala-dupla{display:flex;gap:10px}',
'.jdes-sala-dupla button{flex:1;min-width:0;border:0;border-radius:14px;padding:15px 10px;background:rgba(255,255,255,.96);color:#8a4b12;font-size:15px;font-weight:900;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.22);overflow-wrap:break-word}',
'.jdes-sala-dupla button.ativo{background:#d9f2e3;box-shadow:inset 0 0 0 2px #22b573}',
'.jdes-sala-dupla button:disabled{opacity:.65;cursor:default}',
'.jdes-iniciar-grande{display:block;width:100%;border:0;border-radius:16px;padding:19px 14px;margin-top:12px;background:linear-gradient(180deg,#ffd54f,#f2a81d);color:#5c3405;font-size:20px;font-weight:900;cursor:pointer;box-shadow:0 8px 20px rgba(0,0,0,.3)}',
'.jdes-iniciar-grande:disabled{opacity:.65;cursor:default}',
'.jdes-chat-sala{background:rgba(255,255,255,.97);color:#173a5e;border-radius:18px;padding:13px 14px;margin-top:auto;box-shadow:0 8px 20px rgba(0,0,0,.28);box-sizing:border-box}',
'.jdes-chat-sala h4{margin:0 0 8px;font-size:15px;color:#8a4b12}',
'.jdes-chat-sala-msgs{display:flex;flex-direction:column;gap:6px;max-height:132px;overflow:auto;-webkit-overflow-scrolling:touch}',
'.jdes-chat-sala-msg{background:#eef4fb;border-radius:12px;padding:7px 11px;font-size:13.5px;line-height:1.4;overflow-wrap:break-word;align-self:flex-start;max-width:92%}',
'.jdes-chat-sala-msg.minha{background:#fff3cf;align-self:flex-end}',
'.jdes-chat-sala-msg b{color:#d97b2b}',
'.jdes-chat-sala-vazio{font-size:13px;font-weight:700;color:#5b6b7f;text-align:center;padding:4px}',
'.jdes-chat-sala-barra{display:flex;gap:8px;align-items:center;margin-top:10px}',
'.jdes-chat-sala-barra input{flex:1;min-width:0;box-sizing:border-box;border:1px solid #cfd9e6;border-radius:999px;padding:12px 15px;font-size:16px;outline:0}',
'.jdes-chat-sala-enviar{width:46px;height:46px;flex:none;border:0;border-radius:50%;background:#d97b2b;color:#fff;font-size:17px;font-weight:900;cursor:pointer}',
'.jdes-chat-sala-aviso{font-size:12.5px;font-weight:800;color:#c92b3a;margin-top:7px}',
'.jdes-sala-info{text-align:center;font-size:13px;font-weight:800;margin:8px 4px 0;text-shadow:0 1px 5px rgba(0,0,0,.45)}',
'.jdes-sala-codigo{font-size:30px;font-weight:900;letter-spacing:6px;text-align:center;background:rgba(255,255,255,.94);color:#8a4b12;border:2px dashed #d4af37;border-radius:16px;padding:10px;margin:10px auto 0;max-width:320px}',
'.jdes-sala-tamanho{display:flex;gap:7px;flex-wrap:wrap;justify-content:center;margin-top:10px}',
'.jdes-sala-sair{display:block;margin:12px auto 2px;border:0;background:none;color:#fff;font-size:14px;font-weight:800;text-decoration:underline;cursor:pointer;padding:8px}',
'.jdes-mesa-redonda .jdes-avatar{width:42px;height:42px;font-size:16px;font-weight:900;color:#0a1f3d;background:linear-gradient(180deg,#f2d67e,#c9a13b);border:2px solid #fff3d6;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 14px rgba(4,18,38,.35);margin:0 auto}',
'.jdes-partida-padrao{display:flex;align-items:center;justify-content:space-between;gap:10px;max-width:620px;width:100%;margin:4px auto;box-sizing:border-box;font-weight:900;font-size:16px;text-shadow:0 1px 5px rgba(0,0,0,.4)}',
'.jdes-partida-padrao .jdes-tempo-grande{background:rgba(255,255,255,.94);color:#8a4b12;border-radius:999px;padding:6px 14px;font-size:16px;flex:none}',
'.jdes-quadro{max-width:620px;width:100%;margin:6px auto;box-sizing:border-box}',
'.jdes-quadro canvas{width:100%;height:auto;display:block;border-radius:14px;border:4px solid #d4af37;box-sizing:border-box;background:#fff}',
'.jdes-mascara{font-size:30px;font-weight:900;letter-spacing:6px;text-align:center}',
'.jdes-salas-padrao{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0 4px}',
'.jdes-sala-padrao{border:2px solid #f0c98a;background:linear-gradient(160deg,#ffffff,#fff3df);color:#5c3405;border-radius:16px;padding:14px 10px;cursor:pointer;text-align:center;box-shadow:0 5px 12px rgba(90,45,0,.18);overflow-wrap:break-word}',
'.jdes-sala-padrao:active{transform:scale(.98)}',
'.jdes-sala-emoji{display:block;font-size:28px;line-height:1.15}',
'.jdes-sala-nome{display:block;font-size:15px;font-weight:800;margin-top:4px}',
'.jdes-sala-dentro{display:block;font-size:12.5px;font-weight:700;color:#b45f06;margin-top:3px}',
'.jdes-sala-entrar{display:inline-block;margin-top:8px;background:#2e8a4f;color:#fff;border-radius:999px;padding:6px 16px;font-size:14px;font-weight:800}',
'.jdes-salas-abertas{display:flex;flex-direction:column;gap:9px;margin-top:10px}',
'.jdes-sala-aberta{display:flex;align-items:center;gap:10px;width:100%;box-sizing:border-box;border:2px solid #f0c98a;background:#fff3df;color:#5c3405;border-radius:14px;padding:12px;cursor:pointer;text-align:left;overflow-wrap:break-word}',
'.jdes-sala-aberta .jdes-cresce{flex:1;min-width:0}',
'.jdes-sala-aberta b{display:block;font-size:14.5px}',
'.jdes-sala-aberta span{font-size:12.5px;font-weight:700;color:#b45f06}',
'.jdes-sala-aberta .jdes-sala-entrar{margin-top:0;flex:none}',
'.jdes-senha-sala{margin-top:10px}',
'.jdes-senha-rotulo{font-size:13.5px;font-weight:800;margin:0 0 8px;text-align:center}',
'.jdes-senha-linha{display:flex;gap:8px}',
'.jdes-senha-campo{flex:1;min-width:0;box-sizing:border-box;border:2px solid rgba(212,175,55,.8);border-radius:14px;padding:13px 14px;font-size:16px}',
'.jdes-senha-linha button{border:0;border-radius:14px;padding:13px 18px;font-size:15px;font-weight:900;color:#fff;cursor:pointer}',
'.jdes-criar-sala{margin-top:10px;display:flex;flex-direction:column;gap:9px}',
'.jdes-trancar-btn{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;box-sizing:border-box;border:1.5px solid rgba(232,197,106,.8);background:rgba(255,255,255,.92);color:#173a5e;border-radius:14px;padding:13px 10px;font-size:14.5px;font-weight:900;cursor:pointer}',
'.jdes-trancar-btn svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;flex:none}',
'.jdes-trancar-btn.ativo{background:#fff3cf;box-shadow:inset 0 0 0 2px #d4af37}',
'.jdes-criar-confirmar{border:0;border-radius:14px;padding:15px 10px;font-size:16px;font-weight:900;color:#fff;cursor:pointer}',
'.jdes-tranca-lobby{margin-top:10px}',
'.jdes-tranca-lobby{flex:1;min-width:0;margin:0}',
'.jdes-tranca-lobby .jdes-trancar-btn{height:100%;min-height:50px}',
'.jdes-tranca-estado{display:flex;gap:8px;align-items:stretch}',
'.jdes-tranca-estado .jdes-trancar-btn{flex:1;min-width:0;padding:10px 6px;font-size:13px;white-space:nowrap}',
'.jdes-lixeira-btn{flex:none;width:44px;box-sizing:border-box;border:1.5px solid rgba(232,197,106,.8);background:rgba(255,255,255,.92);color:#b3261e;border-radius:14px;cursor:pointer;display:flex;align-items:center;justify-content:center}',
'.jdes-lixeira-btn svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:2.1;stroke-linecap:round;stroke-linejoin:round}',
'.jdes-tranca-painel{margin-top:10px}',
'.jdes-senha-linha .jdes-tranca-cancelar{background:rgba(255,255,255,.92);color:#173a5e}',
'.jdes-tranca-erro{font-size:12px;font-weight:800;color:#ffb4ab;margin:6px 2px 0;text-align:left}',
'.jdes-bots-btn{display:block;width:100%;box-sizing:border-box;border:0;border-radius:12px;padding:8px 10px;min-height:40px;margin-top:8px;margin-bottom:12px;background:rgba(255,255,255,.92);color:#173a5e;font-size:13.5px;font-weight:900;cursor:pointer}',
'.jdes-bots-btn.ativo{background:#d9f2e3;box-shadow:inset 0 0 0 2px #22b573}',
'.jdes-bots-btn:disabled{opacity:.65;cursor:default}',
'.jdes-sala-titulo b svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;vertical-align:-2px;margin-right:4px}',
'.jdes-sala-aberta .jdes-cadeado{display:inline-flex;flex:none}',
'.jdes-sala-aberta .jdes-cadeado svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round}',
'.jdes-sala-pill svg{width:13px;height:13px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;vertical-align:-2px;margin-right:4px}',
'.jdes-sala-btn svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;vertical-align:middle}',
'.jdes-mesa{display:grid;grid-template-columns:1fr auto 1fr;gap:8px;align-items:center;max-width:620px;margin:12px auto}',
'.jdes-coluna-assentos{display:flex;flex-direction:column;gap:10px}',
'.jdes-centro-mesa{text-align:center;font-size:30px;line-height:1.25;padding:14px 6px;border-radius:50%;background:rgba(255,255,255,.25);border:2px dashed rgba(255,255,255,.7);min-width:74px}',
'.jdes-centro-mesa span{display:block;font-size:11px;font-weight:800;letter-spacing:1px}',
'.jdes-assento{border:0;background:transparent;color:#fff;cursor:pointer;padding:2px;font-family:inherit}',
'.jdes-assento:disabled{cursor:default;opacity:.92}',
'.jdes-assento.vazio .jdes-avatar{background:rgba(255,255,255,.3);border-style:dashed;font-size:24px}',
'.jdes-assento.meu .jdes-avatar{border-color:#2ecc71;box-shadow:0 0 0 4px rgba(46,204,113,.8)}',
'.jdes-assento .jdes-nome{max-width:none}',
'.jdes-final-titulo{text-align:center;font-size:clamp(20px,6vw,28px);font-weight:800;margin:10px 0;text-shadow:0 3px 10px rgba(90,45,0,.55)}',
'.jdes-placar{display:flex;flex-direction:column;gap:9px;margin-top:10px}',
'.jdes-placar-linha{display:flex;align-items:center;gap:10px;background:#fff3df;border:2px solid #f0c98a;border-radius:14px;padding:10px;box-sizing:border-box}',
'.jdes-placar-linha.campeao{background:linear-gradient(140deg,#fff3d6,#ffe1a1);border-color:#e8b93d;box-shadow:0 6px 16px rgba(90,45,0,.25)}',
'.jdes-placar-linha .jdes-avatar{width:46px;height:46px;font-size:24px;margin:0;flex:none}',
'.jdes-placar-pos{font-size:17px;font-weight:800;color:#b45f06;min-width:34px;text-align:center}',
'.jdes-placar-info{flex:1;min-width:0;overflow-wrap:break-word}',
'.jdes-placar-nome{font-weight:800;color:#5c3405}',
'.jdes-placar-sub{font-size:12.5px;font-weight:700;color:#b45f06}',
'.jdes-placar-pontos{font-size:17px;font-weight:800;color:#5c3405;flex:none}',
'.jdes-avaliacao-lista{display:flex;flex-direction:column;gap:9px;margin-top:10px}',
'.jdes-avaliacao-linha{display:flex;align-items:center;gap:10px;background:#fff3df;border:2px solid #f0c98a;border-radius:14px;padding:10px;box-sizing:border-box}',
'.jdes-avaliacao-linha .jdes-avatar{width:46px;height:46px;font-size:24px;margin:0;flex:none}',
'.jdes-avaliacao-info{flex:1;min-width:0;overflow-wrap:break-word}',
'.jdes-avaliacao-nome{font-weight:800;color:#5c3405}',
'.jdes-avaliacao-sub{font-size:12.5px;font-weight:700;color:#b45f06}',
'.jdes-avaliacao-botoes{display:flex;gap:7px;flex:none}',
'.jdes-avaliacao-botoes button{border:0;border-radius:999px;padding:11px 13px;font-size:13px;font-weight:800;cursor:pointer;color:#fff}',
'.jdes-like{background:#2e8a4f}.jdes-denunciar{background:#c92b3a}',
'.jdes-avaliacao-botoes button:disabled{opacity:.5;cursor:default}',
'.jdes-avaliacao-botoes button.escolhido{outline:3px solid #ffd94d;opacity:1}',
'.jdes-icone-final{display:inline-flex;align-items:center;justify-content:center;flex:none;line-height:0}',
'.jdes-icone-final svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.1;stroke-linecap:round;stroke-linejoin:round}',
'.jdes-titulo-final,.jdes-titulo-avaliacao{display:flex;align-items:center;gap:9px}',
'.jdes-titulo-final .jdes-icone-final{color:#c98a12}.jdes-titulo-final .jdes-icone-final svg{width:30px;height:30px}',
'.jdes-titulo-avaliacao .jdes-icone-final{color:#e8a90c}.jdes-titulo-avaliacao .jdes-icone-final svg{width:26px;height:26px;fill:#ffd94d}',
'.jdes-texto .jdes-icone-final{vertical-align:-4px;margin:0 1px}.jdes-texto .jdes-icone-final svg{width:19px;height:19px}',
'.jdes-icone-curtir{color:#2e8a4f}.jdes-icone-denunciar{color:#c92b3a}',
'.jdes-nome-final{display:inline-flex;align-items:center;gap:6px;min-width:0}.jdes-icone-bot{color:#7a5a12}.jdes-icone-bot svg{width:20px;height:20px}',
'.jdes-placar-linha .jdes-avatar,.jdes-avaliacao-linha .jdes-avatar{font-size:19px;font-weight:900;color:#8a4b12}',
'.jdes-fim .jdes-linha-botoes button{display:flex;align-items:center;justify-content:center;gap:9px}',
'.jdes-fim .jdes-linha-botoes button svg{width:21px;height:21px;flex:none;fill:none;stroke:currentColor;stroke-width:2.3;stroke-linecap:round;stroke-linejoin:round}',
'.jdes-avaliacao-botoes button{display:inline-flex;align-items:center;justify-content:center;gap:6px}',
'.jdes-avaliacao-botoes button svg{width:17px;height:17px;flex:none;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}',
'.jdes-titulo-jogo{display:flex;align-items:center;gap:7px}.jdes-titulo-jogo>svg{width:21px;height:21px;flex:none;fill:none;stroke:currentColor;stroke-width:2.1;stroke-linecap:round;stroke-linejoin:round}',
'.jdes-bloqueio-tempo{font-size:clamp(34px,11vw,54px);font-weight:800;text-align:center;color:#c92b3a;margin:12px 0;font-variant-numeric:tabular-nums}',
'.jdes-motivo-chips{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}',
'.jdes-motivo-chips button{border:2px solid rgba(255,255,255,.45);background:rgba(255,255,255,.14);color:#fff;border-radius:999px;padding:8px 13px;font-size:14px;cursor:pointer}',
'.jdes-aviso-voz{position:absolute;left:50%;transform:translateX(-50%);bottom:14px;z-index:9;width:max-content;max-width:92vw;box-sizing:border-box;background:rgba(70,38,5,.95);color:#fff;border-radius:999px;padding:9px 16px;font-size:13.5px;font-weight:700;text-align:center;box-shadow:0 8px 22px rgba(0,0,0,.4)}',
'.jdes-painel-fundo{position:fixed;inset:0;z-index:1002;background:rgba(6,25,48,.62);display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box;overflow:hidden}',
'.jdes-caixa{background:rgba(43,26,8,.97);color:#fdf3e3;border:1px solid rgba(255,255,255,.25);border-radius:18px;padding:20px 22px;max-width:620px;width:100%;max-height:94dvh;overflow:auto;overflow-wrap:break-word;box-shadow:0 18px 50px rgba(0,0,0,.5);box-sizing:border-box}',
'.jdes-caixa h3{margin:4px 0 8px;font-size:20px;color:#fff}',
'.jdes-caixa .jdes-tag{color:#ffd94d}',
'.jdes-caixa textarea{width:100%;box-sizing:border-box;border-radius:10px;padding:10px;font-size:16px}',
'@media (max-width:380px){.jdes-avatar{width:48px;height:48px;font-size:24px}.jdes-avaliacao-linha{align-items:flex-start}.jdes-avaliacao-botoes{flex-direction:column}.jdes-opcoes{grid-template-columns:1fr}}',
// Revisao de tamanhos v1.66,
'.jdes-topo{padding:8px 12px}.jdes-btn-redondo{width:42px;height:42px}',
'.jdes-cartao{padding:13px}.jdes-msg{padding:7px 11px}.jdes-linha-botoes button{padding:13px 14px}.jdes-chip{padding:8px 14px}.jdes-caixa{padding:16px 18px}.jdes-opcao{padding:14px 10px}.jdes-sala-padrao{padding:12px 8px}.jdes-placar-linha,.jdes-avaliacao-linha{padding:8px}.jdes-avatar{width:48px;height:48px}',
'.jdes-titulo{flex:1;min-width:0;font-weight:800;font-size:16px;text-shadow:0 2px 6px rgba(90,45,0,.45)}',
'.jdes-subtitulo{display:block;font-size:11.5px;font-weight:700;opacity:.92}',
'.jdes-voltar,.jdes-microfone-topo,.jdes-musica-topo,.jdes-pausar-topo{width:42px;height:42px;flex:none;border-radius:50%;border:2px solid rgba(255,255,255,.7);background:rgba(255,255,255,.92);color:#5c3405;font-size:17px;cursor:pointer;line-height:1}',
'@media (prefers-reduced-motion: reduce){.jdes-tela *{animation:none!important;transition:none!important}}',
// Partida numa tela so, lousa proporcional e botoes grandes
'.jdes-topo{padding:8px 10px 4px;gap:7px}.jdes-titulo{font-size:15px;line-height:1.15}.jdes-subtitulo{font-size:10.5px}',
'.jdes-voltar,.jdes-microfone-topo,.jdes-musica-topo,.jdes-pausar-topo{width:48px;height:48px;font-size:19px}',
'.jdes-voltar{font-size:28px}',
'.jdes-voltar svg{width:22px;height:22px;display:block;margin:auto;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}',
'.jdes-corpo{padding:4px 10px calc(8px + env(safe-area-inset-bottom))}',
'.jdes-corpo:has(>.jdes-partida){overflow:hidden}',
'.jdes-partida{height:100%;max-width:620px;margin:0 auto;display:flex;flex-direction:column;gap:6px;overflow:hidden;box-sizing:border-box}',
'.jdes-partida .jdes-cartao{flex:none;width:100%;margin:0;padding:8px 12px;border-radius:14px}',
'.jdes-partida .jdes-tag{font-size:11px;letter-spacing:1.2px}',
'.jdes-partida .jdes-cartao h3{font-size:16.5px;margin:1px 0 2px}',
'.jdes-partida .jdes-texto,.jdes-partida .jdes-objetivo{font-size:13px;line-height:1.35;margin:2px 0}',
'.jdes-partida .jdes-mascara{font-size:clamp(19px,5.6vw,26px);margin:3px 0 0;letter-spacing:3px}',
'.jdes-partida .jdes-dica-versiculo,.jdes-partida .jdes-dica{font-size:12.5px;line-height:1.35;margin:4px 0 0;padding:6px 9px;background:#fff8e6;border:2px dashed #e8b93d;border-radius:10px}',
'.jdes-partida .jdes-opcoes{margin:6px 0 2px;gap:8px}.jdes-partida .jdes-opcao{min-height:58px;padding:10px 8px;font-size:15px}',
'.jdes-partida .jdes-acertaram{flex:none;width:100%;margin:0;padding:2px;min-height:0;gap:8px}',
'.jdes-partida .jdes-acertaram:empty{display:none}',
'.jdes-partida .jdes-acertou-carinha .jdes-avatar{width:36px;height:36px;font-size:19px;border-width:2px}',
'.jdes-partida .jdes-acertou-check{font-size:15px;top:-5px;right:-5px}',
'.jdes-partida .jdes-nome{font-size:10.5px;margin-top:2px;max-width:64px}',
'.jdes-partida .jdes-pontos{font-size:10px;padding:0 6px}',
'.jdes-partida .jdes-jogadores{flex:none;width:100%;margin:0;padding:2px;gap:6px}',
'.jdes-partida .jdes-jogador{min-width:52px}.jdes-partida .jdes-jogadores .jdes-avatar{width:40px;height:40px;font-size:20px;border-width:2px}',
'.jdes-partida .jdes-quadro{flex:1 1 auto;min-height:0;width:100%;margin:0;padding:6px;border-radius:14px;display:flex;align-items:center;justify-content:center;box-sizing:border-box}',
'.jdes-partida .jdes-canvas{width:min(100%,54dvh);height:auto;max-height:100%;margin:auto}',
'.jdes-partida.jdes-desenhando .jdes-canvas{width:min(100%,47dvh)}',
'.jdes-partida .jdes-chat{flex:1 1 64px;min-height:52px;width:100%;margin:0;max-height:none;gap:5px;overflow-y:auto}',
'.jdes-partida .jdes-msg{font-size:13px;line-height:1.35;padding:6px 10px;border-radius:11px}',
'.jdes-partida .jdes-palpite-linha{flex:none;width:100%;margin:0;padding:0;background:none;position:static}',
'.jdes-partida .jdes-palpite{height:54px;box-sizing:border-box;padding:12px 16px;font-size:16px}',
'.jdes-partida .jdes-palpite-linha button{min-width:104px;height:54px;padding:12px 18px;font-size:16px}',
'.jdes-partida .jdes-linha-botoes{flex:none;margin:0;gap:8px}',
'.jdes-partida .jdes-linha-botoes button{min-height:52px;padding:12px 14px;font-size:15px;border-radius:14px}',
'.jdes-partida .jdes-ferramentas{flex:none;width:100%;margin:0;padding:8px;border-radius:14px}',
'.jdes-partida .jdes-cores{gap:6px}.jdes-partida .jdes-cor{width:42px;height:42px}',
'.jdes-partida .jdes-pinceis{gap:6px;margin-top:7px}.jdes-partida .jdes-pincel{min-height:46px;padding:9px 13px;font-size:13.5px}',
'.jdes-teclado-aberto .jdes-partida .jdes-canvas{width:min(100%,40dvh)}',
'.jdes-teclado-aberto .jdes-partida .jdes-chat{flex-basis:44px;min-height:40px}',
'.jdes-teclado-aberto .jdes-partida .jdes-cartao{padding:6px 10px}',
'@media (max-height:640px){.jdes-partida .jdes-canvas{width:min(100%,46dvh)}.jdes-partida.jdes-desenhando .jdes-canvas{width:min(100%,40dvh)}.jdes-partida .jdes-texto{display:none}.jdes-partida .jdes-acertou-carinha .jdes-nome{display:none}}',
 // Lobby/inicio: botoes no alto, alinhados; regras nos tres pontinhos
 '.jdes-inicio{padding:12px;margin:4px auto}',
 '.jdes-inicio h3{font-size:18px;margin:0 0 2px}',
 '.jdes-inicio .jdes-slogan{font-size:13.5px;line-height:1.4;margin:0}',
 '.jdes-inicio .jdes-objetivo{margin:8px 0 0}',
 '.jdes-salas-padrao{display:flex;flex-direction:column;gap:8px;margin:10px 0 0}',
 '.jdes-sala-padrao{display:flex;align-items:center;gap:12px;width:100%;min-height:60px;padding:8px 12px;text-align:left;box-sizing:border-box}',
 '.jdes-sala-emoji{font-size:26px;flex:none;line-height:1}',
 '.jdes-sala-info{flex:1;min-width:0}',
 '.jdes-sala-nome{font-size:16px;margin-top:0}',
 '.jdes-sala-dentro{margin-top:1px}',
 '.jdes-sala-entrar{margin-top:0;flex:none;padding:9px 18px}',
 '.jdes-linha-botoes{align-items:stretch}',
 '.jdes-linha-botoes button{display:flex;align-items:center;justify-content:center;text-align:center}',
 '.jdes-inicio .jdes-linha-botoes{margin-top:8px;flex-wrap:nowrap}',
 '.jdes-inicio .jdes-linha-botoes button{flex:1 1 0;min-width:0;min-height:54px;padding:10px 8px;font-size:14.5px;border-radius:14px}',
 '.jdes-codigo-linha{display:flex;gap:8px;margin-top:8px;align-items:stretch}',
 '.jdes-codigo-linha .jdes-entrada-codigo{flex:1 1 0;min-width:0;height:54px;box-sizing:border-box;padding:10px}',
 '.jdes-codigo-linha button{flex:1 1 0;min-width:0;min-height:54px;border:0;border-radius:14px;padding:10px 8px;font-size:14.5px;font-weight:bold;cursor:pointer;display:flex;align-items:center;justify-content:center;text-align:center}',
 '.jdes-bots-rotulo{font-size:13.5px;font-weight:700;color:#5c3405;margin:12px 0 0}',
 '.jdes-inicio .jdes-chips{margin:6px 0 0;gap:6px}',
 '.jdes-inicio .jdes-chip{flex:1 1 0;min-width:0;min-height:42px;padding:8px 4px;font-size:13px;text-align:center}',
 '.jdes-menu-btn{width:48px;height:48px;flex:none;border-radius:50%;border:1px solid rgba(20,30,45,.14);background:rgba(255,255,255,.97);color:#14181f;font-size:22px;font-weight:800;cursor:pointer;line-height:1;box-shadow:0 4px 16px rgba(0,0,0,.22)}',
 '.jdes-menu-padrao{background:linear-gradient(180deg,#0a1f3d,#123a6d)!important;color:#fff;border:1px solid rgba(232,197,106,.45);border-radius:24px;padding:22px 18px;width:100%;max-width:420px;max-height:88dvh;overflow:auto;box-sizing:border-box;box-shadow:0 18px 44px rgba(0,0,0,.45)}',
'.jdes-menu-padrao h3{font-size:19px;margin:0 0 4px;color:#fff}',
'.jdes-menu-sub{color:#9db8dd;font-size:12px;font-weight:700;letter-spacing:1.6px;text-transform:uppercase;margin:0 0 16px}',
'.jdes-menu-item{display:flex;align-items:center;gap:12px;width:100%;box-sizing:border-box;text-align:left;cursor:pointer;border:1.5px solid rgba(232,197,106,.45);background:rgba(255,255,255,.07);color:#fff;border-radius:16px;padding:16px;margin:0 0 10px;font-size:16px;font-weight:800}',
'.jdes-menu-item svg{width:20px;height:20px;flex:none;fill:none;stroke:#f2d67e;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}',
'.jdes-menu-item.destaque{background:linear-gradient(180deg,#f2d67e,#c9a13b);color:#0a1f3d;border:0}',
'.jdes-menu-item.destaque svg{stroke:#0a1f3d}',
'.jdes-menu-item.sair{color:#ffb4ab}.jdes-menu-item.sair svg{stroke:#ffb4ab}',
'.jdes-menu-nota{color:#9db8dd;font-size:12.5px;line-height:1.5;margin:6px 2px 0}',
 '.jdes-regras-texto{font-size:14.5px;line-height:1.55;margin:8px 0}',
 // Alinhamento dos botoes da partida: fileiras certas, mesma altura
 '.jdes-partida .jdes-linha-botoes{flex-wrap:nowrap;align-items:stretch}',
 '.jdes-partida .jdes-linha-botoes button{flex:1 1 0;min-width:0}',
 '.jdes-partida .jdes-palpite-linha{align-items:stretch}',
 '.jdes-partida .jdes-ferramentas .jdes-pinceis{align-items:stretch}',
 '.jdes-partida .jdes-pincel{display:flex;align-items:center;justify-content:center}',
 // v1.67: palavra fixa do desenhista e lousa sem cobrir o resto.
 // A lousa grande transbordava do quadro e tapava o cartao da
 // palavra/rodada/tempo e as carinhas (prints do David).
 '.jdes-partida .jdes-quadro{position:relative;z-index:1;overflow:hidden}',
 '.jdes-partida .jdes-canvas{flex:0 1 auto;min-width:0;min-height:0;max-width:100%;max-height:100%;object-fit:contain}',
 '.jdes-partida .jdes-cartao,.jdes-partida .jdes-jogadores,.jdes-partida .jdes-acertaram,.jdes-partida .jdes-ferramentas,.jdes-partida .jdes-chat,.jdes-partida .jdes-linha-botoes,.jdes-partida .jdes-palpite-linha{position:relative;z-index:2}',
 '.jdes-palavra-fixa{background:linear-gradient(140deg,#fff3d6,#ffe1a1);border:2px solid #e8b93d;border-radius:12px;padding:7px 10px;margin:3px 0 2px;text-align:center;font-size:clamp(18px,5.4vw,24px);font-weight:800;color:#5c3405;line-height:1.2;overflow-wrap:break-word}',
 '.jdes-palavra-fixa small{display:block;font-size:11px;letter-spacing:1.6px;color:#b7791f;font-weight:800}',
 '.jdes-partida .jdes-jogadores,.jdes-partida .jdes-acertaram{background:rgba(255,255,255,.92);border-radius:14px;padding:5px 8px;box-sizing:border-box;box-shadow:0 6px 16px rgba(90,45,0,.25)}',
 '.jdes-partida .jdes-acertaram:empty{display:none;background:none;box-shadow:none}',
 '.jdes-partida .jdes-nome{color:#5c3405;text-shadow:none;max-width:84px}',
 '.jdes-partida .jdes-jogador{min-width:60px}',
 // v1.72 (prints do David): partida limpa e fixa. Sem titulo
 // grande, quem acertou so fotinha, lousa inteira sem cortar,
 // dica com espaco reservado (nao encolhe a tela) e botoes
 // menores. height:auto: inset:0 ja estica a tela toda; o
 // 100dvh deixava uma faixa embaixo onde o Salao aparecia.
 '.jdes-tela{height:auto}',
 '.jdes-em-partida .jdes-titulo{display:none}',
 '.jdes-em-partida .jdes-topo{padding:6px 10px 2px;justify-content:space-between}',
 '.jdes-em-partida .jdes-voltar,.jdes-em-partida .jdes-menu-btn{width:40px;height:40px;font-size:20px}',
 '.jdes-partida{gap:5px}',
 '.jdes-partida .jdes-cartao{padding:7px 11px}',
 '.jdes-partida .jdes-tag{font-size:10.5px}',
 '.jdes-partida .jdes-cartao h3{font-size:15px;display:inline;margin-left:6px}',
 '.jdes-partida .jdes-mascara{font-size:clamp(18px,5.2vw,24px);margin:1px 0 0}',
 '.jdes-partida .jdes-dica-espaco{min-height:42px;display:flex;align-items:center;box-sizing:border-box}',
 '.jdes-partida .jdes-dica-espaco:empty{border-color:transparent;background:transparent}',
 '.jdes-partida .jdes-acertaram,.jdes-partida .jdes-jogadores{min-height:46px;align-items:center;justify-content:center;overflow-x:auto;overflow-y:hidden}',
 '.jdes-partida .jdes-acertaram:empty{display:flex}',
 '.jdes-partida .jdes-acertou-carinha .jdes-avatar,.jdes-partida .jdes-jogadores .jdes-avatar{width:34px;height:34px;font-size:18px}',
 '.jdes-partida .jdes-jogador{min-width:40px}',
 '.jdes-partida .jdes-quadro{flex:1 1 auto;min-height:0;container-type:size}',
 '.jdes-partida .jdes-canvas{width:min(100%,50dvh);max-width:100%;max-height:100%;aspect-ratio:4/3}',
 '.jdes-partida .jdes-canvas{width:min(100cqw,133.33cqh)}',
 '.jdes-partida.jdes-desenhando .jdes-canvas{width:min(100%,46dvh)}',
 '.jdes-partida.jdes-desenhando .jdes-canvas{width:min(100cqw,133.33cqh)}',
 '.jdes-teclado-aberto .jdes-partida .jdes-canvas{width:min(100cqw,133.33cqh)}',
 '.jdes-partida .jdes-chat{flex:1 1 40px;min-height:36px}',
 '.jdes-partida .jdes-msg{font-size:12.5px;padding:5px 9px}',
 '.jdes-partida .jdes-palpite{height:46px;padding:10px 14px}',
 '.jdes-partida .jdes-palpite-linha button{min-width:88px;height:46px;padding:10px 14px;font-size:15px}',
 '.jdes-partida .jdes-linha-botoes button{min-height:44px;padding:9px 12px;font-size:14px}',
 '.jdes-partida .jdes-ferramentas{padding:7px}',
 '.jdes-partida .jdes-cor{width:34px;height:34px}',
 '.jdes-partida .jdes-pincel{min-height:40px;padding:7px 11px;font-size:13px}',
 '.jdes-palavra-fixa{padding:5px 10px;font-size:clamp(17px,5vw,22px)}',
// v1.76: lousa desenhava nada (canvas sem a classe/touch-action)
// e teclado empurrava a lousa: com teclado, some o resto e a
// lousa fica inteira acima dele, acompanhando o desenhista.
'.jdes-canvas{touch-action:none}',
'.jdes-teclado-aberto .jdes-partida .jdes-chat,.jdes-teclado-aberto .jdes-partida .jdes-jogadores,.jdes-teclado-aberto .jdes-partida .jdes-acertaram,.jdes-teclado-aberto .jdes-partida .jdes-dica-espaco,.jdes-teclado-aberto .jdes-partida .jdes-partida-padrao,.jdes-teclado-aberto .jdes-partida .jdes-linha-botoes{display:none}',
'.jdes-teclado-aberto .jdes-partida .jdes-quadro{flex:1 1 auto;min-height:0}',
'.jdes-teclado-aberto .jdes-partida .jdes-canvas{width:min(100cqw,133.33cqh);max-height:100%}'
].join('\n');

var CSS_LIMPO_SALA_PARTIDA=[
'.jdes-tela:has(.jdes-inicio-limpo) .jdes-topo,.jdes-tela:has(.jdes-sala-padrao-wrap) .jdes-topo{display:none}',
'.jdes-tela:has(.jdes-partida-limpa) .jdes-subtitulo{display:none}',
'.jdes-inicio-limpo{background:transparent;box-shadow:none;color:#fff;width:min(100%,520px);max-width:520px;margin:0 auto;padding:8px 2px 14px;box-sizing:border-box}',
'.jdes-inicio-limpo h3{text-align:center;font-size:29px;margin:6px 0 2px;line-height:1.15}',
'.jdes-inicio-limpo .jdes-slogan{text-align:center;opacity:.94;margin:0 8px 4px}',
'.jdes-inicio-topo-limpo{display:flex;justify-content:space-between;align-items:center}',
'.jdes-inicio-btn{width:44px;height:44px;border:0;border-radius:50%;background:rgba(255,255,255,.18);color:#fff;font-size:21px;font-weight:900;cursor:pointer;line-height:1;padding:0;touch-action:manipulation;display:flex;align-items:center;justify-content:center}',
'.jdes-inicio-limpo .jdes-salas-padrao{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:14px 0 12px}',
'.jdes-inicio-limpo .jdes-sala-padrao{min-height:118px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;border-radius:20px;padding:14px 8px}',
'.jdes-inicio-limpo .jdes-pesquisar-painel{background:rgba(255,255,255,.97);color:#173a5e;border-radius:18px;padding:14px;margin-top:12px;box-sizing:border-box}',
'.jdes-inicio-limpo .jdes-jogar-grande{width:100%;padding:20px 16px;font-size:21px;border-radius:16px}',
'.jdes-tela:has(.jdes-inicio-limpo){background:linear-gradient(180deg,#06303a,#0b5563)}',
'.jdes-inicio-limpo .jdes-inicio-btn{border:1.5px solid #f97316;background:rgba(255,255,255,.10);display:flex;align-items:center;justify-content:center}',
'.jdes-inicio-limpo .jdes-inicio-btn svg{width:22px;height:22px;fill:none;stroke:#fff;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;display:block;margin:auto}',
'.jdes-arte-titulo{display:block;width:100%;height:auto;border-radius:18px;border:2px solid #e8c56a;box-shadow:0 14px 30px rgba(0,0,0,.40);margin-top:12px;box-sizing:border-box}',
'.jdes-tarjeta-jogadores{display:flex;justify-content:center;margin-top:14px}',
'.jdes-tarjeta-jogadores span{display:inline-flex;align-items:center;gap:8px;background:rgba(255,255,255,.12);border:1.5px solid #f97316;color:#fff;border-radius:999px;padding:7px 16px;font-size:13.5px;font-weight:800}',
'.jdes-tarjeta-jogadores svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}',
'.jdes-inicio-limpo .jdes-salas-padrao{align-items:stretch}',
'.jdes-inicio-limpo .jdes-sala-padrao{min-height:150px;justify-content:flex-start;gap:0;background:linear-gradient(165deg,#ffffff,#f2ecdb);border:0;border-top:6px solid #b8860b;color:#0a1f3d;box-shadow:0 10px 22px rgba(0,0,0,.30);padding:18px 12px 14px}',
'.jdes-inicio-limpo .jdes-sala-padrao:nth-child(2){border-top-color:#4c7a3f}',
'.jdes-sala-icone{width:56px;height:56px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#fbf0d2}',
'.jdes-inicio-limpo .jdes-sala-padrao:nth-child(2) .jdes-sala-icone{background:#e6f0dd}',
'.jdes-sala-icone svg{width:29px;height:29px;fill:none;stroke:#b8860b;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
'.jdes-inicio-limpo .jdes-sala-padrao:nth-child(2) .jdes-sala-icone svg{stroke:#4c7a3f}',
'.jdes-inicio-limpo .jdes-sala-nome{font-size:19px;font-weight:900;margin-top:10px;color:#0a1f3d}',
'.jdes-inicio-limpo .jdes-sala-dentro{min-height:18px;font-size:12.5px;font-weight:800;color:#1b5fae;margin-top:3px}',
'.jdes-inicio-limpo .jdes-sala-entrar{margin-top:auto;width:100%;height:48px;border-radius:999px;background:linear-gradient(180deg,#c9971c,#b8860b);color:#fff;font-size:16px;font-weight:900;letter-spacing:.6px;display:flex;align-items:center;justify-content:center;gap:8px;text-align:center;box-shadow:0 7px 16px rgba(0,0,0,.28),inset 0 2px 0 rgba(255,255,255,.35);box-sizing:border-box}',
'.jdes-inicio-limpo .jdes-sala-padrao:nth-child(2) .jdes-sala-entrar{background:linear-gradient(180deg,#5d8f4c,#4c7a3f)}',
'.jdes-sala-entrar svg{width:16px;height:16px;fill:none;stroke:#fff;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}',
'.jdes-inicio-limpo .jdes-linha-botoes button{display:flex;align-items:center;justify-content:center;gap:9px;text-align:center}',
'.jdes-inicio-limpo .jdes-linha-botoes button svg{width:20px;height:20px;flex:none;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}',
'.jdes-inicio-limpo .jdes-btn-salas{background:#fff;color:#0a1f3d;border:2px solid #e8c56a;box-shadow:0 10px 22px rgba(0,0,0,.30)}',
'.jdes-inicio-limpo .jdes-btn-criar{background:rgba(255,255,255,.10);color:#fff;border:2px solid rgba(255,255,255,.75);box-shadow:0 10px 22px rgba(0,0,0,.30)}',
'.jdes-inicio-limpo .jdes-jogar-grande{background:linear-gradient(180deg,#fb923c,#ea580c);color:#fff;box-shadow:0 13px 28px rgba(0,0,0,.40),inset 0 2px 0 rgba(255,255,255,.45)}',
'.jdes-inicio-limpo .jdes-jogar-grande svg{fill:currentColor;stroke:none}',
'.jdes-inicio-limpo .jdes-pesquisar-painel{background:linear-gradient(165deg,#fffdf6,#f6efdc)}',
'.jdes-sala-padrao-wrap{max-width:520px}',
'.jdes-tela .jdes-corpo .jdes-mesa-redonda{width:min(100%,420px)}',
'.jdes-sala-info{text-align:center;margin:6px 0;font-size:13.5px;font-weight:800}',
'.jdes-sala-tamanho{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;margin:10px 0 2px}',
'.jdes-sala-tamanho-rotulo{width:100%;text-align:center;font-size:13.5px;font-weight:900}',
// Menu Cristao: botao padrao (David, 27/12/2026) — mesma
// esfera branca com tres pontinhos, canto superior direito,
// na intro, no lobby e na partida. Sem engrenagem/sol.
'.jdes-menu-cristao-btn{width:44px!important;height:44px!important;flex:none;border-radius:50%!important;border:1px solid rgba(20,30,45,.14)!important;background:rgba(255,255,255,.97)!important;color:#14181f!important;font-size:19px!important;font-weight:900;cursor:pointer;line-height:1;box-shadow:0 4px 16px rgba(0,0,0,.22);display:flex;align-items:center;justify-content:center;padding:0;margin-left:auto}',
'.jdes-inicio-topo-limpo .jdes-menu-cristao-btn,.jdes-sala-topo .jdes-menu-cristao-btn,.jdes-fim-menu{position:fixed;top:calc(8px + env(safe-area-inset-top));right:max(10px,calc(50% - 250px));z-index:1000}',
'.jdes-sala-topo{padding-right:56px}',
'.jdes-painel-fundo .jdes-caixa{max-height:100%}',
'.jdes-sala-topo{padding-left:56px}',
// Quantos jogadores (David, 27/12/2026): titulo uma vez e
// esferas so com o numero, alinhadas de 4 em 4 (sala de
// 10: 5 em cima, 5 embaixo), escolhida dourada.
'.jdes-sala-tamanho{display:grid;justify-content:center;gap:10px;margin:12px 0 2px}',
'.jdes-sala-tamanho-rotulo{grid-column:1/-1;text-align:center;font-size:13.5px;font-weight:900}',
'.jdes-sala-tamanho .jdes-chip{width:48px;height:48px;flex:none;padding:0;border-radius:50%;border:2px solid rgba(201,161,59,.8);background:rgba(255,255,255,.96);color:#0a1f3d;font-size:17px;font-weight:900;cursor:pointer;box-shadow:0 5px 14px rgba(0,0,0,.22),inset 0 2px 0 rgba(255,255,255,.65);display:flex;align-items:center;justify-content:center}',
'.jdes-sala-tamanho .jdes-chip.ativo{background:linear-gradient(180deg,#f2d67e,#c9a13b);color:#0a1f3d;border-color:#fff3c4;box-shadow:0 0 0 3px rgba(232,197,106,.45),0 7px 16px rgba(0,0,0,.28)}',
'.jdes-sala-dupla{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}',
'.jdes-sala-dupla button{padding:10px 8px;min-height:44px;font-size:14px;border-radius:14px}',
'.jdes-chat-sala{padding:10px 12px;margin-top:auto}',
'.jdes-chat-sala-msgs{max-height:96px}',
'.jdes-partida-limpa{width:min(100%,520px);margin-left:auto;margin-right:auto;box-sizing:border-box}',
'.jdes-partida-limpa .jdes-aviso{text-align:center;min-height:20px;margin:4px 0;font-weight:800}',
'.jdes-tela:has(.jdes-teclado-aberto) .jdes-topo{padding:2px 10px 0}.jdes-tela:has(.jdes-teclado-aberto) .jdes-menu-btn{width:38px!important;height:38px!important}',
'.jdes-partida-limpa .jdes-quadro{flex:1 1 auto;min-height:0}',
'.jdes-partida-limpa .jdes-palpite-linha{position:static;flex:none}',
'.jdes-partida-limpa .jdes-chat{max-height:18dvh}',

// David 27/12 noite: lousa maior pra quem desenha, menor pra
// quem assiste (chat/palpite visiveis), topo aproveitado, tempo
// e menu nos cantos, sem voltar na partida (sair pelo Menu
// Cristao), cores em fileira certinha sem orfas e ferramentas
// em grade simetrica embaixo da paleta.
'.jdes-em-partida .jdes-voltar{display:none}',
'.jdes-em-partida .jdes-topo{justify-content:flex-end;padding:4px 10px 0}',
'.jdes-em-partida .jdes-menu-btn{width:40px;height:40px}',
'.jdes-partida .jdes-tag{display:flex;align-items:center;justify-content:space-between;gap:8px}',
'.jdes-partida #jdes-tempo{flex:none;background:#0b5563;color:#fff;border-radius:999px;padding:3px 12px;font-size:14px;font-weight:900;letter-spacing:.4px}',
'.jdes-partida .jdes-cartao{padding:6px 10px}',
'.jdes-partida.jdes-desenhando .jdes-acertaram:empty{display:none}',
'.jdes-partida.jdes-desenhando .jdes-acertaram{min-height:0;padding:2px 8px}',
'.jdes-partida.jdes-desenhando .jdes-quadro{padding:4px}',
'.jdes-partida.jdes-desenhando .jdes-ferramentas{padding:6px 8px}',
'.jdes-partida .jdes-cores{display:grid;grid-template-columns:repeat(10,1fr);gap:4px;justify-items:center}',
'.jdes-partida .jdes-cor{width:min(34px,100%);height:auto;aspect-ratio:1;border-width:2px}',
'.jdes-partida .jdes-pinceis{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:6px}',
'.jdes-partida .jdes-pincel{min-height:38px;padding:6px 4px;font-size:12.5px;border-radius:12px;text-align:center}',
'.jdes-partida .jdes-acoes-lousa{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:6px}',
'.jdes-partida.jdes-desenhando .jdes-linha-botoes button{min-height:40px;padding:8px 10px;font-size:14px}',
'.jdes-partida:not(.jdes-desenhando) .jdes-quadro{flex:0 1 auto}',
'.jdes-partida:not(.jdes-desenhando) .jdes-canvas{width:min(100cqw,118cqh,46dvh)}',
'.jdes-partida:not(.jdes-desenhando) .jdes-chat{flex:1 1 72px;min-height:56px;max-height:none}',
'.jdes-avatar img{width:100%;height:100%;object-fit:cover;border-radius:50%;display:block}',
// David 27/12: conteudo mais alto na tela, topo aproveitado
// no padrao pedido antes (card colado no topo, menu no canto).
'.jdes-em-partida .jdes-topo{padding:2px 10px 0}',
'.jdes-em-partida .jdes-corpo{padding-top:2px}',
'.jdes-partida{gap:4px}',
// David 27/12: fileira de quem acertou o menor possivel, pra
// nao espremer a lousa/desenhista; vazia nem aparece.
'.jdes-partida .jdes-acertaram{min-height:0;padding:2px 6px;gap:4px;border-radius:10px}',
'.jdes-partida .jdes-acertaram:empty{display:none}',
'.jdes-partida .jdes-acertou-carinha .jdes-avatar{width:26px;height:26px;font-size:14px;border-width:2px;box-shadow:0 0 0 2px rgba(46,204,113,.85)}',
'.jdes-partida .jdes-acertou-check{font-size:11px;top:-4px;right:-4px}',
// Teclado aberto: chat continua visivel numa faixa pequena
// (ultimos palpites), lousa inteira e campo de palpite acima
// do teclado, sem esconder tudo.
'.jdes-teclado-aberto .jdes-partida .jdes-chat{display:flex;flex:0 1 38px;min-height:34px}',
'.jdes-teclado-aberto .jdes-partida .jdes-palpite-linha{flex:none}',
// David 27/12 noite: lousa espremida/sumida desde o comeco,
// pior ao clicar no palpite. Causa: quem assiste tinha o
// quadro com flex:0 e container-type:size, entao ele nascia
// com altura zero (so as faixas da foto) e o canvas, medido
// em cqh desse quadro, sumia junto. Nas fases de escolha e
// revelacao ate o desenhista caia nessa regra. Agora o
// quadro sempre cresce e fica com o espaco que sobra, em
// todas as fases; o chat e que encolhe, nunca a lousa.
'.jdes-partida .jdes-quadro,.jdes-partida:not(.jdes-desenhando) .jdes-quadro{flex:1 1 auto;min-height:150px}',
'.jdes-partida .jdes-canvas,.jdes-partida:not(.jdes-desenhando) .jdes-canvas,.jdes-partida.jdes-desenhando .jdes-canvas{width:min(100cqw,133.33cqh);height:auto;aspect-ratio:4/3;max-width:100%;max-height:100%}',
'.jdes-partida:not(.jdes-desenhando) .jdes-chat{flex:0 1 72px;min-height:44px}',
// Com o teclado aberto a tela acompanha o visualViewport e
// o campo fica no limite de baixo; a lousa mantem altura
// minima visivel acima dele, sem espremer nem sumir.
'.jdes-teclado-aberto .jdes-partida .jdes-quadro{flex:1 1 auto;min-height:120px}',
'.jdes-teclado-aberto .jdes-partida .jdes-canvas{width:min(100cqw,133.33cqh);max-height:100%}',
'.jdes-teclado-aberto .jdes-partida .jdes-palpite-linha{margin-top:auto}',
// David 29/12: topo modelo Infiltrado (cronometro em circulo
// a esquerda, Menu Cristao no canto direito, card colado no
// topo) e so a lousa, sem o excesso branco em volta dela.
// O espaco que sobra vai pro chat, pra mensagem nova (ex.:
// "liberou a dica") aparecer sozinha, sem clicar no chat.
'.jdes-tela:has(.jdes-partida-limpa) .jdes-topo{position:absolute;top:6px;right:max(8px,calc(50% - 252px));left:auto;padding:0;z-index:6}',
'.jdes-em-partida .jdes-corpo{padding-top:6px}',
'.jdes-partida .jdes-cartao{position:relative;padding:8px 62px}',
'.jdes-partida .jdes-tag{justify-content:center;text-align:center}',
'.jdes-partida #jdes-tempo{position:absolute;left:10px;top:10px;width:44px;height:44px;border-radius:50%;border:3px solid #57b6f2;background:#eaf6ff;color:#144a86;display:flex;align-items:center;justify-content:center;padding:0;font-size:14px;font-weight:900;box-sizing:border-box}',
'.jdes-partida .jdes-quadro,.jdes-partida:not(.jdes-desenhando) .jdes-quadro{flex:0 1 auto;width:100%;aspect-ratio:4/3;min-height:0;padding:0;background:transparent;box-shadow:none;container-type:normal}',
'.jdes-partida .jdes-canvas,.jdes-partida:not(.jdes-desenhando) .jdes-canvas,.jdes-partida.jdes-desenhando .jdes-canvas{width:100%;height:100%;max-width:100%;max-height:100%;aspect-ratio:auto;margin:0;box-sizing:border-box}',
'.jdes-partida:not(.jdes-desenhando) .jdes-chat{flex:1 1 auto;min-height:44px}',
'.jdes-partida .jdes-acertaram{background:transparent;box-shadow:none;padding:0}',
 // David 29/12: quem desenha nao via QUEM acertou (so carinha
 // pequena sem nome). Agora cada acerto e uma etiqueta com
 // fotinha + primeiro nome, visivel tambem pro desenhista.
 '.jdes-partida .jdes-acertou-carinha{display:flex;align-items:center;gap:5px;background:#e7f8ee;border:1.5px solid #2ecc71;border-radius:999px;padding:2px 9px 2px 2px}',
 '.jdes-partida .jdes-acertou-nome{font-size:12.5px;font-weight:900;color:#14532d;line-height:1;white-space:nowrap}',
 '.jdes-partida .jdes-acertou-check{background:#2ecc71;color:#fff;border-radius:50%;width:14px;height:14px;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:900;top:-4px;right:-4px}',
'.jdes-teclado-aberto .jdes-partida .jdes-quadro{min-height:0}',
// Lobby rolavel ate o fim (David, 27/12/2026): mesa,
// quantos jogadores, bots e chat alcancaveis rolando na
// vertical, sem rolagem horizontal.
'.jdes-corpo:has(>.jdes-sala-acoes){overflow-y:auto;overflow-x:clip;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}',
'.jdes-corpo:has(>.jdes-sala-acoes)>*{flex:none}',
'.jdes-corpo:has(>.jdes-sala-acoes)>.jdes-sala-acoes{flex:1 0 auto;min-height:0}',
];

// Teclado aberto (David 27/12): a tela fixa do jogo e a janela
// de chat acompanham a altura visivel (visualViewport), entao o
// campo de texto nao fica escondido atras do teclado nem a tela
// "levanta" com pulo. Um ouvinte so pra todos os jogos de sala.
function ligarTecladoVisualJogos(){
 if(window.__rcTecladoVisualJogos||!window.visualViewport) return;
 window.__rcTecladoVisualJogos=true;
 // Pause em todas as situacoes (David, 27/12/2026): o fundo
 // do painel tambem acompanha o teclado, senao o Menu Cristao
 // abre centrado na tela cheia e fica atras do teclado.
 var seletor='.ji-tela,.jdes-tela,.jstop-tela,.juno-tela,'+
  '.jsalve-tela,.jstop-chat-janela,.juno-chat-janela,'+
  '.jsalve-chat-janela,.jdes-painel-fundo,.jstop-painel-fundo,'+
  '.juno-painel-fundo,.jsalve-painel-fundo';
 function ajustar(){
  var vv=window.visualViewport;
  document.querySelectorAll(seletor).forEach(function(el){
   el.style.height=vv.height+'px';
   el.style.top=vv.offsetTop+'px';
   el.style.bottom='auto';
   el.style.left='0px';
   el.style.width='';
   el.style.right='0px';
  });
 }
 window.visualViewport.addEventListener('resize',ajustar);
 window.visualViewport.addEventListener('scroll',ajustar);
}
function injetarCss(){
 ligarTecladoVisualJogos();
 if(document.getElementById('jogo-desenho-css')) return;
 var style=document.createElement('style');
 style.id='jogo-desenho-css';
 style.textContent=CSS_JD+'\n'+CSS_LIMPO_SALA_PARTIDA.join('\n');
 (document.head||document.body).appendChild(style);
}

// ===== Progresso / usuário / supabase =====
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
  // redefinição: total antigo recalculado dos acertos registrados
  // (1 por acerto); daqui pra frente o placar 3/2/1 acumula por cima
  pontos:p.pontosV3?(p.pontos||0):(p.acertos||0),pontosV3:1,
  acertos:p.acertos||0,desenhos:p.desenhos||0,
  likesRecebidos:p.likesRecebidos||0};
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
   return c?{id:c.id||c.usuario,nome:c.nome||c.usuario,
    usuario:c.usuario,foto:c.foto||''}:null;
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
function primeiroNome(nome){
 // Padrao sempre (David, 27/12/2026): so o primeiro nome
 // em lobby/partida, uma linha. Nome completo fica no
 // title/denuncia quando precisa identificar.
 return String(nome||'').trim().split(/\s+/)[0]||'';
}

// ===== Avaliação do fim (👍/🚫) e bloqueio de 24h =====
// Mesma RPC do Cidadão ou Infiltrado? (avaliar_infiltrado /
// status_bloqueio_jogos): um voto por pessoa em cada partida,
// denúncia com motivo para o painel de moderação/criador, e 10
// denúncias de pessoas diferentes bloqueiam os jogos multiplayer
// por 24h. Antes do SQL rodar, degrada honesto: botões desligados
// com aviso, sem fingir que denunciou nem bloqueou ninguém.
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
 // 👍 recebidos contam no perfil/álbum (conquista), pelo maior valor
 var prog=obterProgresso();
 if(E.avaliacao.likes>(prog.likesRecebidos||0)){
  prog.likesRecebidos=E.avaliacao.likes;
  salvarProgresso(prog);
 }
 if(bloqueadoAgora()){
  var noFim=E.modo==='partida'&&E.publica&&E.publica.fase==='fim';
  // Na tela final deixa terminar de avaliar; o bloqueio aparece
  // ao tentar jogar de novo. Em qualquer outro lugar, sai já.
  if(!noFim&&E.modo!=='bloqueado') mostrarBloqueado();
 }else if(E.modo==='bloqueado'){
  E.modo='inicio'; desenhar();
 }
}
function verificarStatusAvaliacao(){
 // Resolve true se pode jogar. Sem cliente/conta/RPC (SQL ainda
 // não rodou), resolve true com estado 'indisponivel'.
 var cliente=obterSupabase(), usuario=obterUsuario();
 if(!E) return Promise.resolve(false);
 if(!cliente||!usuario||!usuario.id||!cliente.rpc){
  E.avaliacao.estado='indisponivel';
  return Promise.resolve(true);
 }
 var sessao=E;
 var promessa;
 try{ promessa=Promise.race([cliente.rpc('status_bloqueio_jogos'),
   new Promise(function(res){ setTimeout(function(){
    res({error:'tempo',data:null}); },3500); })]); }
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
 E.partida=null; E.publica=null; E.segredo=null;
 E.modo='bloqueado';
 fecharPainel();
 desenhar();
}
function desenharBloqueado(corpo){
 var cartao=el('div','jdes-cartao');
 cartao.appendChild(el('p','jdes-tag','QUE DESENHO É ESSE?'));
 cartao.appendChild(el('h3','','🚫 Você está bloqueado'));
 cartao.appendChild(el('p','jdes-texto',
  'Você recebeu 10 denúncias de jogadores diferentes, então '+
  'está bloqueado por 24 horas nos jogos multiplayer. A '+
  'moderação e o criador avaliam os motivos no painel.'));
 var tempo=el('div','jdes-bloqueio-tempo',
  formatarRestante(E.avaliacao.bloqueadoAte-Date.now()));
 tempo.id='jdes-bloqueio-tempo';
 cartao.appendChild(tempo);
 cartao.appendChild(el('p','jdes-texto',
  'Tempo restante do bloqueio. Na aba Jogos, os jogos de '+
  '1 jogador continuam liberados. 🙏'));
 linhaBotoes(cartao,[
  {texto:'Atualizar',classe:'jdes-azul',fn:function(){
    verificarStatusAvaliacao().then(function(){ desenhar(); }); }},
  {texto:'Voltar',classe:'jdes-preto',fn:function(){
    sairDoJogo(); }}
 ]);
 corpo.appendChild(cartao);
}
function chaveVotoAvaliacao(partidaId,alvoId){
 return partidaId+':'+alvoId;
}
function avaliarJogador(jogador,tipo,motivo){
 var publica=E.publica;
 if(!publica||publica.fase!=='fim'||!jogador||jogador.bot) return;
 if(jogador.id===E.multi.meuId||!uuidValido(jogador.id)) return;
 var chave=chaveVotoAvaliacao(publica.id,jogador.id);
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
 var sessao=E, partidaId=publica.id;
 var promessa;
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
   'Você marcou que '+jogador.nome+' jogou bem.':
   'Denúncia de '+jogador.nome+' registrada com o motivo. '+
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
 caixa.appendChild(el('p','jdes-tag','DENUNCIAR JOGADOR'));
 var tituloDenuncia=el('h3','jdes-titulo-avaliacao');
 tituloDenuncia.appendChild(iconeFinal(ICONE_DENUNCIAR,'jdes-icone-denunciar'));
 tituloDenuncia.appendChild(el('span','','Denunciar '+primeiroNome(jogador.nome)));
 caixa.appendChild(tituloDenuncia);
 caixa.appendChild(el('p','',
  'Conte o motivo: a denúncia vai para a moderação e o criador '+
  'avaliarem no painel. Com 10 denúncias de pessoas diferentes, '+
  'o jogador fica 24 horas sem poder jogar.'));
 var texto=document.createElement('textarea');
 texto.id='jdes-denuncia-motivo'; texto.rows=4; texto.maxLength=300;
 texto.placeholder='Ex.: xingou, ofendeu, gritando no jogo, desenho impróprio...';
 var chips=el('div','jdes-motivo-chips');
 ['Xingou','Ofendeu','Gritando no jogo','Desenho impróprio'].forEach(function(exemplo){
  var chip=el('button','',exemplo); chip.type='button';
  chip.onclick=function(){
   texto.value=exemplo;
   try{ texto.focus(); }catch(e){}
  };
  chips.appendChild(chip);
 });
 caixa.appendChild(chips);
 caixa.appendChild(texto);
 var erro=el('p',''); erro.id='jdes-denuncia-erro';
 erro.style.color='#ffb3ab'; erro.style.fontWeight='700';
 caixa.appendChild(erro);
 linhaBotoes(caixa,[
  {texto:'Enviar denúncia',classe:'jdes-vermelho',fn:function(){
    var motivo=texto.value.trim();
    if(motivo.length<3){
     erro.textContent='Escreva o motivo da denúncia.';
     try{ texto.focus(); }catch(e){}
     return;
    }
    fecharPainel();
    avaliarJogador(jogador,'denuncia',motivo);
   }},
  {texto:'Cancelar',classe:'jdes-preto',fn:function(){
    fecharPainel(); }}
 ]);
 try{ texto.focus(); }catch(e){}
}
function desenharAvaliacaoFinal(corpo,publica){
 var cartao=el('div','jdes-cartao');
 var titulo=el('h3','jdes-titulo-avaliacao');
 titulo.appendChild(iconeFinal(ICONE_ESTRELA));
 titulo.appendChild(el('span','','Como foi jogar com cada um?'));
 cartao.appendChild(titulo);
 var explicacao=el('p','jdes-texto');
 explicacao.appendChild(document.createTextNode('Dê '));
 explicacao.appendChild(iconeFinal(ICONE_CURTIR,'jdes-icone-curtir'));
 explicacao.appendChild(document.createTextNode(
  ' para quem jogou bem ou '));
 explicacao.appendChild(iconeFinal(ICONE_DENUNCIAR,'jdes-icone-denunciar'));
 explicacao.appendChild(document.createTextNode(
  ' denuncie quem desrespeitou. Um voto por pessoa nesta '+
  'partida. Denúncia pede o motivo e vai para a moderação e '+
  'o criador avaliarem no painel; com 10 denúncias de pessoas '+
  'diferentes, o jogador fica 24 horas sem poder jogar.'));
 cartao.appendChild(explicacao);
 if(E.avaliacao.estado==='carregando')
  cartao.appendChild(el('p','jdes-objetivo','Conferindo...'));
 else if(E.avaliacao.estado!=='pronto')
  cartao.appendChild(el('p','jdes-objetivo',
   'A avaliação ainda está sendo ligada pelo criador. Por '+
   'enquanto ninguém é denunciado nem bloqueado por aqui.'));
 if(E.avaliacao.aviso)
  cartao.appendChild(el('p','jdes-objetivo',E.avaliacao.aviso));
 if(E.avaliacao.erro)
  cartao.appendChild(el('p','jdes-objetivo',E.avaliacao.erro));
 var lista=el('div','jdes-avaliacao-lista');
 publica.jogadores.forEach(function(j){
  var linha=el('div','jdes-avaliacao-linha');
  linha.appendChild(avatarJogador(j,true));
  var info=el('div','jdes-avaliacao-info');
  var nome=el('div','jdes-avaliacao-nome');
  nome.appendChild(nomeFinal(j));
  info.appendChild(nome);
  info.appendChild(el('div','jdes-avaliacao-sub',
   ((j.pontos||0)+' pontos · '+(j.acertos||0)+' acertos')+
   (j.bot?' · bot não recebe avaliação':
    j.id===E.multi.meuId?' · você não se avalia':'')));
  linha.appendChild(info);
  if(!j.bot&&j.id!==E.multi.meuId){
   var chave=chaveVotoAvaliacao(publica.id,j.id);
   var voto=E.avaliacao.votos[chave];
   var enviando=!!E.avaliacao.enviando[chave];
   var botoes=el('div','jdes-avaliacao-botoes');
   var like=el('button','jdes-like'+(voto==='like'?' escolhido':''));
   like.type='button';
   like.innerHTML=ICONE_CURTIR;
   like.appendChild(el('span','',voto==='like'?'Jogou bem':'Jogou bem'));
   if(voto==='like') like.innerHTML+=ICONE_CONFIRMAR;
   like.disabled=!!voto||enviando||E.avaliacao.estado!=='pronto'||
    !uuidValido(j.id);
   like.onclick=function(){ avaliarJogador(j,'like'); };
   var denunciar=el('button',
    'jdes-denunciar'+(voto==='denuncia'?' escolhido':''));
   denunciar.type='button';
   denunciar.innerHTML=ICONE_DENUNCIAR;
   denunciar.appendChild(el('span','',
    voto==='denuncia'?'Denunciado':'Denunciar'));
   if(voto==='denuncia') denunciar.innerHTML+=ICONE_CONFIRMAR;
   denunciar.disabled=!!voto||enviando||
    E.avaliacao.estado!=='pronto'||!uuidValido(j.id);
   denunciar.onclick=function(){ abrirDenuncia(j); };
   botoes.append(like,denunciar);
   linha.appendChild(botoes);
  }
  lista.appendChild(linha);
 });
 cartao.appendChild(lista);
 corpo.appendChild(cartao);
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
   estado:{partida:E.partida,publica:E.publica,segredo:E.segredo,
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
  if(E.multi.host&&E.partida) publicarEstado(true);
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
 // Sem lobby piscando antes da partida restaurada: fica na
 // intro ate a sala abrir ja na partida (entrarNaSala confere
 // o bloqueio e entrarNaSalaInterno desenha o destino).
 entrarNaSala(String(sala.codigo).toUpperCase(),!!sala.host,
  {nomeSala:sala.nomeSala||'',restaurar:estado,
   salvoEm:snap.salvoEm||Date.now()});
 return true;
}
function limparSnapshotSeMeu(){
 try{
  var snap=JSON.parse(localStorage.getItem(CHAVE_SNAPSHOT)||'null');
  if(snap&&snap.jogo===JOGO_ID) localStorage.removeItem(CHAVE_SNAPSHOT);
 }catch(e){}
}

// ===== Partida (anfitrião manda; convidado recebe o estado público) =====
function novoJogador(id,nome,emoji,bot,numero){
 return {id:String(id),nome:nome,emoji:emoji,bot:!!bot,
  numero:numero||0,pontos:0,acertos:0,desenhos:0,
  botAcaoEm:0,botPalpiteEm:0};
}
function desenhistaAtual(){
 var p=E.partida; if(!p) return null;
 var id=p.ordem[p.turno];
 return p.jogadores.filter(function(j){ return j.id===id; })[0]||null;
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
  j.pontos=0; j.acertos=0; j.desenhos=0;
 });
 E.partida={
  id:'desenho-p'+Date.now().toString(36)+
   Math.floor(Math.random()*1e6).toString(36),
  jogadores:jogadores,
  ordem:embaralhar(jogadores.map(function(j){ return j.id; })),
  turno:0,fase:'escolha',palavraIdx:null,opcoes:[],
  tracos:[],palpites:[],acertaram:{},ganhosTurno:{},
  usadas:[],prazoFim:0,inicioDesenho:0,ordemLetras:[],
  dicaFormacao:false,dicaVersiculo:false,
  botTracos:[],botTracoIndice:0,ultimaPublicacao:0
 };
 E.progressoSalvoPartida=null;
 E.avisoPalpite='';
 prepararTurno();
}
function prepararTurno(){
 var p=E.partida;
 E.palpiteTocou=false; E.pediuSegredoTurno=null;
 p.fase='escolha';
 p.palavraIdx=null;
 p.tracos=[]; p.palpites=[]; p.acertaram={}; p.ganhosTurno={};
 p.inicioDesenho=0; p.ordemLetras=[];
 p.dicaFormacao=false; p.dicaVersiculo=false;
 p.botTracos=[]; p.botTracoIndice=0;
 // 4 opções de palavra: objetos bíblicos, sem repetir na partida
 var livres=PALAVRAS.map(function(_,i){ return i; })
  .filter(function(i){ return p.usadas.indexOf(i)<0; });
 if(livres.length<4){ p.usadas=[]; livres=PALAVRAS.map(function(_,i){ return i; }); }
 p.opcoes=embaralhar(livres).slice(0,4);
 p.prazoFim=Date.now()+TEMPO_ESCOLHA*1000;
 var desenhista=desenhistaAtual();
 if(desenhista&&desenhista.bot)
  desenhista.botAcaoEm=Date.now()+1600+Math.random()*1800;
 // meu segredo (anfitrião ou solo): só o desenhista vê as opções
 E.segredo=(desenhista&&desenhista.id===E.multi.meuId)?
  {opcoes:p.opcoes.slice(),palavra:null}:null;
 if(E.multi.ativo){
  p.jogadores.forEach(function(j){
   if(!j.bot&&j.id!==E.multi.meuId){
    enviarMulti('segredo',{para:j.id,dados:
     (desenhista&&j.id===desenhista.id)?
      codificarSegredo(p.opcoes,null):codificarSegredo(null,null)});
   }
  });
 }
 publicarEstado(true); desenhar(); salvarSnapshot();
}
function codificarSegredo(opcoes,palavraIdx){
 // Só para não ficar legível de relance no canal público; não é
 // criptografia de verdade (limite honesto do canal sem servidor).
 try{ return btoa(unescape(encodeURIComponent(JSON.stringify(
   {o:opcoes||null,p:palavraIdx})))).split('').reverse().join(''); }
 catch(e){ return ''; }
}
function decodificarSegredo(dados){
 try{
  var obj=JSON.parse(decodeURIComponent(escape(atob(
   String(dados||'').split('').reverse().join('')))));
  return {opcoes:obj.o||null,
   palavra:(obj.p===null||obj.p===undefined)?null:PALAVRAS[obj.p][0],
   palavraIdx:(obj.p===undefined?null:obj.p)};
 }catch(e){ return null; }
}
function escolherPalavra(id,idx){
 var p=E.partida;
 if(!p||p.fase!=='escolha') return false;
 var desenhista=desenhistaAtual();
 if(!desenhista||desenhista.id!==String(id)) return false;
 if(p.opcoes.indexOf(idx)<0) idx=p.opcoes[0];
 p.palavraIdx=idx;
 p.usadas.push(idx);
 p.fase='desenho';
 p.inicioDesenho=Date.now();
 p.prazoFim=Date.now()+TEMPO_DESENHO*1000;
 desenhista.desenhos=(desenhista.desenhos||0)+1;
 // ordem em que as letras da dica aparecem (sorteada)
 var palavra=PALAVRAS[idx][0];
 var posicoes=[];
 for(var i=0;i<palavra.length;i++)
  if(/[A-Za-zÀ-ÿ0-9]/.test(palavra[i])) posicoes.push(i);
 p.ordemLetras=embaralhar(posicoes);
 p.palpites.push({id:'sistema',nome:'🎨',tipo:'sistema',
  texto:primeiroNome(desenhista.nome)+' está desenhando... Adivinhem!'});
 // bots: desenho simples progressivo e palpites agendados
 if(desenhista.bot){
  p.botTracos=tracosDoBot(PALAVRAS[idx][4]);
  p.botTracoIndice=0;
  desenhista.botAcaoEm=Date.now()+900;
 }
 p.jogadores.forEach(function(j){
  if(j.bot&&j.id!==desenhista.id)
   j.botPalpiteEm=Date.now()+5000+Math.random()*9000;
 });
 if(E.segredo) E.segredo.palavra=palavra;
 if(E.multi.ativo){
  p.jogadores.forEach(function(j){
   if(!j.bot&&j.id!==E.multi.meuId){
    enviarMulti('segredo',{para:j.id,dados:
     j.id===desenhista.id?codificarSegredo(p.opcoes,idx):
      codificarSegredo(null,null)});
   }
  });
 }
 publicarEstado(true); desenhar(); salvarSnapshot();
 return true;
}
function mascaraPalavra(){
 var p=E.partida;
 if(!p||p.palavraIdx===null||p.palavraIdx===undefined) return '';
 var palavra=PALAVRAS[p.palavraIdx][0];
 if(p.fase==='revelacao'||p.fase==='fim') return palavra;
 // Formacao (lacunas) sempre visivel para quem adivinha; as
 // letras so aparecem depois que o desenhista libera a dica.
 var decorridos=p.dicaFormacao?(Date.now()-p.inicioDesenho)/1000:-1;
 var total=p.ordemLetras.length;
 var revelar=0;
 if(decorridos>=50) revelar=Math.ceil(total*0.55);
 else if(decorridos>=38) revelar=Math.ceil(total*0.38);
 else if(decorridos>=24) revelar=Math.ceil(total*0.22);
 else if(decorridos>=12) revelar=1;
 var visiveis={};
 p.ordemLetras.slice(0,revelar).forEach(function(i){ visiveis[i]=true; });
 var saida='';
 for(var i=0;i<palavra.length;i++){
  var c=palavra[i];
  if(c===' ') saida+='  ';
  else if(c==='-') saida+='-';
  else saida+=visiveis[i]?c:'_';
  if(i<palavra.length-1&&palavra[i+1]!==' ') saida+=' ';
 }
 return saida;
}
function dicaVersiculo(){
 var p=E.partida;
 if(!p||p.palavraIdx===null||p.palavraIdx===undefined) return null;
 if(p.fase==='revelacao'||p.fase==='fim')
  return {trecho:PALAVRAS[p.palavraIdx][3],
   ref:PALAVRAS[p.palavraIdx][2]};
 if(!p.dicaVersiculo) return null;
 return {trecho:PALAVRAS[p.palavraIdx][3],
  ref:PALAVRAS[p.palavraIdx][2]};
}
function estadoPublico(){
 var p=E.partida;
 if(!p) return null;
 var desenhista=desenhistaAtual();
 return {
  id:p.id,fase:p.fase,turno:p.turno,
  totalRodadas:p.ordem.length,
  desenhistaId:desenhista?desenhista.id:null,
  categoria:(p.palavraIdx!==null&&p.palavraIdx!==undefined)?
   PALAVRAS[p.palavraIdx][1]:'Objetos da Bíblia',
  mascara:p.fase==='desenho'||p.fase==='revelacao'?
   mascaraPalavra():'',
  dica:dicaVersiculo(),dicaFormacao:!!p.dicaFormacao,
  dicaVersiculoLiberada:!!p.dicaVersiculo,
  palavra:(p.fase==='revelacao'||p.fase==='fim')&&
   p.palavraIdx!==null&&p.palavraIdx!==undefined?
   PALAVRAS[p.palavraIdx][0]:null,
  ref:(p.fase==='revelacao'||p.fase==='fim')&&
   p.palavraIdx!==null&&p.palavraIdx!==undefined?
   PALAVRAS[p.palavraIdx][2]:null,
  tracos:p.tracos,
  palpites:p.palpites.slice(-30),
  acertaram:p.acertaram,
  ganhosTurno:p.ganhosTurno,
  prazoSegundos:Math.max(0,Math.round((p.prazoFim-Date.now())/1000)),
  jogadores:p.jogadores.map(function(j){
   return {id:j.id,nome:j.nome,emoji:j.emoji,bot:j.bot,
    numero:j.numero||0,pontos:j.pontos||0,
    acertos:j.acertos||0,desenhos:j.desenhos||0};
  })
 };
}
function publicarEstado(comTracos){
 E.publica=estadoPublico();
 if(E.multi.ativo&&E.multi.host){
  var copia=E.publica;
  if(!comTracos){
   copia={};
   for(var k in E.publica) if(k!=='tracos') copia[k]=E.publica[k];
  }
  enviarMulti('estado',copia);
 }
}
function distanciaTexto(a,b){
 var m=a.length,n=b.length;
 if(Math.abs(m-n)>3) return 99;
 var anterior=[],atual=[],i,j;
 for(j=0;j<=n;j++) anterior[j]=j;
 for(i=1;i<=m;i++){
  atual[0]=i;
  for(j=1;j<=n;j++){
   atual[j]=Math.min(anterior[j]+1,atual[j-1]+1,
    anterior[j-1]+(a[i-1]===b[j-1]?0:1));
  }
  anterior=atual.slice();
 }
 return anterior[n];
}
function registrarPalpite(id,texto){
 var p=E.partida;
 if(!p||p.fase!=='desenho') return false;
 var jogador=jogadorPartida(id);
 var desenhista=desenhistaAtual();
 if(!jogador||!desenhista||jogador.id===desenhista.id) return false;
 if(p.acertaram[jogador.id]!==undefined) return false;
 texto=String(texto||'').trim().slice(0,60);
 if(!texto) return false;
 var palavra=PALAVRAS[p.palavraIdx][0];
 var palpiteNorm=normalizar(texto), palavraNorm=normalizar(palavra);
 var acertou=palpiteNorm===palavraNorm||
  palpiteNorm===palavraNorm.replace(/s$/,'')||
  palavraNorm===palpiteNorm.replace(/s$/,'');
 if(acertou){
  var decorridos=Math.max(0,(Date.now()-p.inicioDesenho)/1000);
  var pontos=pontosPorTempo(decorridos);
  jogador.pontos=(jogador.pontos||0)+pontos;
  jogador.acertos=(jogador.acertos||0)+1;
  desenhista.pontos=(desenhista.pontos||0)+1;
  p.acertaram[jogador.id]=pontos;
  p.ganhosTurno[jogador.id]=pontos;
  p.ganhosTurno[desenhista.id]=(p.ganhosTurno[desenhista.id]||0)+1;
  p.palpites.push({id:jogador.id,nome:jogador.nome,tipo:'acerto',
   texto:'acertou em '+Math.round(decorridos)+'s! +'+pontos+
    (pontos===1?' ponto':' pontos')+' 🎉'});
  var faltam=p.jogadores.filter(function(j){
   return j.id!==desenhista.id&&p.acertaram[j.id]===undefined; });
  if(!faltam.length){ revelarTurno(); return true; }
 }else{
  p.palpites.push({id:jogador.id,nome:jogador.nome,
   tipo:'palpite',texto:texto});
  var quase=distanciaTexto(palpiteNorm,palavraNorm)<=2||
   (palpiteNorm.length>=4&&palavraNorm.indexOf(palpiteNorm)>=0);
  if(quase){
   if(jogador.id===E.multi.meuId&&!E.multi.ativo)
    E.avisoPalpite='Quase! 🔥 Você está pertinho...';
   else if(E.multi.ativo&&!jogador.bot)
    enviarMulti('aviso',{para:jogador.id,
     texto:'Quase! 🔥 Você está pertinho...'});
  }
 }
 publicarEstado(false); desenhar(); salvarSnapshot();
 return true;
}
function liberarDica(id,tipo){
 var p=E.partida;
 if(!p||p.fase!=='desenho') return false;
 var desenhista=desenhistaAtual();
 if(!desenhista||desenhista.id!==String(id)) return false;
 if(tipo==='formacao'){
  if(p.dicaFormacao) return false;
  p.dicaFormacao=true;
  p.palpites.push({id:'sistema',nome:'💡',tipo:'sistema',
   texto:primeiroNome(desenhista.nome)+' liberou a formação da palavra!'});
 }else if(tipo==='versiculo'){
  if(p.dicaVersiculo) return false;
  p.dicaVersiculo=true;
  p.palpites.push({id:'sistema',nome:'📖',tipo:'sistema',
   texto:primeiroNome(desenhista.nome)+' liberou a dica do versículo!'});
 }else return false;
 publicarEstado(false); desenhar(); salvarSnapshot();
 return true;
}
function revelarTurno(){
 var p=E.partida;
 if(!p||p.fase==='revelacao'||p.fase==='fim') return;
 p.fase='revelacao';
 p.prazoFim=Date.now()+TEMPO_REVELACAO*1000;
 publicarEstado(true); desenhar(); salvarSnapshot();
}
function avancarTurno(){
 var p=E.partida;
 p.turno++;
 if(p.turno>=p.ordem.length) return terminarPartida();
 prepararTurno();
}
function terminarPartida(){
 var p=E.partida;
 p.fase='fim'; p.prazoFim=0;
 publicarEstado(true); desenhar();
 limparSnapshotSeMeu();
 registrarProgressoFim();
}
function registrarProgressoFim(){
 var p=E.publica;
 if(!p||p.fase!=='fim') return;
 if(E.progressoSalvoPartida===p.id) return;
 var eu=p.jogadores.filter(function(j){
  return j.id===E.multi.meuId; })[0];
 if(!eu||eu.bot) return;
 var progAntes=obterProgresso();
 if(progAntes.ultimaPartidaPontuada===p.id){
  E.progressoSalvoPartida=p.id; return; // reconectar no fim nao dobra
 }
 E.progressoSalvoPartida=p.id;
 var maior=Math.max.apply(null,p.jogadores.map(function(j){
  return j.pontos||0; }));
 var venci=(eu.pontos||0)>=maior&&maior>0;
 var prog=obterProgresso();
 prog.tentativas=(prog.tentativas||0)+1;
 prog.pontos=(prog.pontos||0)+(eu.pontos||0);
 prog.acertos=(prog.acertos||0)+(eu.acertos||0);
 prog.desenhos=(prog.desenhos||0)+(eu.desenhos||0);
 if(venci) prog.concluiu=(prog.concluiu||0)+1;
 prog.ultimaPartidaPontuada=p.id;
 salvarProgresso(prog);
}
// Traço vindo do desenhista (hospedeiro guarda; todos desenham)
function registrarTraco(id,traco){
 var p=E.partida;
 if(!p||p.fase!=='desenho') return false;
 var desenhista=desenhistaAtual();
 if(!desenhista||desenhista.id!==String(id)) return false;
 if(!traco||!Array.isArray(traco.pontos)||!traco.pontos.length)
  return false;
 var limpo={id:String(traco.id||('t'+Date.now())),
  cor:String(traco.cor||'#1a1a1a').slice(0,9),
  largura:Math.max(2,Math.min(40,Number(traco.largura)||6)),
  borracha:!!traco.borracha,
  pontos:traco.pontos.slice(0,400).map(function(pt){
   return [Math.max(0,Math.min(1000,Number(pt[0])||0)),
    Math.max(0,Math.min(750,Number(pt[1])||0))];
  })};
 var existente=p.tracos.filter(function(t){
  return t.id===limpo.id; })[0];
 if(existente) existente.pontos=existente.pontos.concat(limpo.pontos)
  .slice(0,3000);
 else p.tracos.push(limpo);
 if(p.tracos.length>300) p.tracos=p.tracos.slice(-300);
 return true;
}
function desfazerTraco(id){
 var p=E.partida;
 if(!p||p.fase!=='desenho') return false;
 var desenhista=desenhistaAtual();
 if(!desenhista||desenhista.id!==String(id)) return false;
 p.tracos.pop();
 return true;
}
function limparTracos(id){
 var p=E.partida;
 if(!p||p.fase!=='desenho') return false;
 var desenhista=desenhistaAtual();
 if(!desenhista||desenhista.id!==String(id)) return false;
 p.tracos=[];
 return true;
}

// ===== Desenho simples dos bots =====
// Formas básicas por tipo de objeto, traço a traço, para o bot
// desenhar algo reconhecível sem biblioteca de imagens.
function tracoBot(cor,largura,pontos){
 return {id:'bot-'+Math.random().toString(36).slice(2,9),
  cor:cor,largura:largura||9,borracha:false,pontos:pontos};
}
function circuloBot(cx,cy,r,cor){
 var pontos=[];
 for(var i=0;i<=24;i++){
  var a=i/24*Math.PI*2;
  pontos.push([cx+Math.cos(a)*r,cy+Math.sin(a)*r*0.82]);
 }
 return tracoBot(cor,9,pontos);
}
function tracosDoBot(tipo){
 var preto='#1a1a1a',marrom='#8b5a2b',azul='#1a73c9',
     verde='#2e8a4f',vermelho='#c92b3a',amarelo='#e8b93d',
     laranja='#f97316',roxo='#7c3aed',rosa='#ec4899';
 var T=function(cor,pontos,largura){
  return tracoBot(cor,largura||9,pontos); };
 switch(tipo){
 case 'arca': return [
  T(marrom,[[180,470],[820,470],[740,610],[260,610],[180,470]]),
  T(marrom,[[260,470],[260,330],[740,330],[740,470]]),
  T(vermelho,[[220,330],[500,215],[780,330]]),
  T(azul,[[120,660],[260,625],[400,660],[540,625],[680,660],[820,625],[900,655]],11)];
 case 'barco': return [
  T(marrom,[[200,520],[800,520],[700,640],[300,640],[200,520]]),
  T(preto,[[500,520],[500,180]]),
  T(azul,[[500,200],[500,470],[690,470],[500,200]]),
  T(azul,[[110,690],[280,655],[450,690],[620,655],[790,690],[900,660]],11)];
 case 'rede': return [
  T(marrom,[[250,170],[750,170],[620,610],[380,610],[250,170]]),
  T(azul,[[330,170],[430,610]]),T(azul,[[500,170],[500,610]]),
  T(azul,[[670,170],[570,610]]),
  T(azul,[[225,320],[775,320]]),T(azul,[[300,470],[700,470]])];
 case 'peixe': return [
  T(azul,[[180,400],[420,240],[700,400],[420,560],[180,400]]),
  T(azul,[[700,400],[860,270],[860,530],[700,400]]),
  circuloBot(330,365,22,preto),
  T(azul,[[450,300],[450,500]])];
 case 'pao': return [
  T(laranja,[[230,500],[230,360],[360,275],[640,275],[770,360],[770,500],[230,500]]),
  T(marrom,[[360,350],[420,300]]),T(marrom,[[500,350],[560,300]]),
  T(marrom,[[640,350],[700,300]])];
 case 'calice': return [
  T(amarelo,[[330,180],[670,180],[640,380],[560,470],[440,470],[360,380],[330,180]]),
  T(amarelo,[[500,470],[500,600]]),
  T(amarelo,[[360,620],[640,620]]),
  T(vermelho,[[345,260],[655,260]],13)];
 case 'cruz': return [
  T(marrom,[[500,120],[500,680]],26),
  T(marrom,[[320,300],[680,300]],26)];
 case 'coroa': return [
  T(amarelo,[[240,560],[240,300],[380,440],[500,250],[620,440],[760,300],[760,560],[240,560]]),
  circuloBot(360,500,26,vermelho),circuloBot(500,500,26,azul),
  circuloBot(640,500,26,verde)];
 case 'estrela': return [
  T(amarelo,[[500,130],[590,360],[835,360],[640,505],[715,740],[500,590],[285,740],[360,505],[165,360],[410,360],[500,130]],11),
  circuloBot(500,450,42,laranja)];
 case 'manjedoura': return [
  T(marrom,[[240,380],[760,380],[660,540],[340,540],[240,380]]),
  T(marrom,[[340,540],[280,680]]),T(marrom,[[660,540],[720,680]]),
  T(amarelo,[[300,380],[420,300],[540,380],[660,300],[740,380]],11),
  circuloBot(500,330,52,rosa)];
 case 'tenda': return [
  T(verde,[[500,150],[850,640],[150,640],[500,150]]),
  T(preto,[[500,360],[640,640],[360,640],[500,360]]),
  T(marrom,[[150,640],[850,640]],11)];
 case 'altar': return [
  T(marrom,[[260,420],[740,420],[740,640],[260,640],[260,420]]),
  T(marrom,[[220,420],[780,420]],14),
  T(vermelho,[[500,180],[560,300],[500,390],[440,300],[500,180]],11),
  T(laranja,[[500,260],[535,330],[500,385],[465,330],[500,260]],9)];
 case 'tabuas': return [
  T(marrom,[[300,640],[300,300],[390,190],[480,300],[480,640],[300,640]]),
  T(marrom,[[520,640],[520,300],[610,190],[700,300],[700,640],[520,640]]),
  T(preto,[[345,380],[435,380]]),T(preto,[[345,470],[435,470]]),
  T(preto,[[565,380],[655,380]]),T(preto,[[565,470],[655,470]])];
 case 'cajado': return [
  T(marrom,[[520,680],[520,260],[520,180],[610,140],[670,210],[610,280],[545,250]],13),
  T(verde,[[300,680],[740,680]],11)];
 case 'funda': return [
  T(marrom,[[500,620],[420,300]]),T(marrom,[[500,620],[600,300]]),
  T(vermelho,[[390,300],[630,300]],13),
  circuloBot(510,270,42,'#5b6b7c')];
 case 'pedra': return [
  T('#5b6b7c',[[280,560],[330,360],[520,280],[720,380],[740,560],[280,560]],11),
  T(preto,[[420,420],[560,400]])];
 case 'espada': return [
  T(azul,[[500,110],[545,210],[545,500],[455,500],[455,210],[500,110]]),
  T(amarelo,[[350,520],[650,520]],16),
  T(marrom,[[500,520],[500,640]],16),
  circuloBot(500,665,28,amarelo)];
 case 'escudo': return [
  T(azul,[[500,140],[760,230],[760,430],[500,670],[240,430],[240,230],[500,140]]),
  T(amarelo,[[500,220],[500,580]],13),
  T(amarelo,[[340,350],[660,350]],13)];
 case 'trombeta': return [
  T(amarelo,[[220,400],[620,330],[620,470],[220,400]]),
  T(amarelo,[[620,250],[800,190],[800,610],[620,550],[620,250]]),
  T(amarelo,[[220,360],[220,440]],16)];
 case 'harpa': return [
  T(amarelo,[[340,150],[340,650],[700,650],[700,300],[340,150]]),
  T(marrom,[[430,230],[430,650]]),T(marrom,[[520,290],[520,650]]),
  T(marrom,[[610,340],[610,650]])];
 case 'candelabro': return [
  T(amarelo,[[500,650],[500,300]]),
  T(amarelo,[[500,430],[300,430],[300,300]]),
  T(amarelo,[[500,430],[700,430],[700,300]]),
  T(laranja,[[300,300],[300,240]],13),T(laranja,[[500,300],[500,220]],13),
  T(laranja,[[700,300],[700,240]],13),
  T(amarelo,[[370,660],[630,660]],14)];
 case 'lampada': return [
  T(amarelo,[[300,520],[700,520],[620,620],[380,620],[300,520]]),
  T(laranja,[[500,250],[560,380],[500,490],[440,380],[500,250]],11),
  T(amarelo,[[700,520],[800,470]],11)];
 case 'jarro': return [
  T(marrom,[[420,180],[580,180],[580,270],[680,400],[640,640],[360,640],[320,400],[420,270],[420,180]]),
  T(azul,[[350,470],[650,470]],11)];
 case 'cesta': return [
  T(marrom,[[250,380],[750,380],[680,650],[320,650],[250,380]]),
  T(marrom,[[340,380],[500,210],[660,380]]),
  T(laranja,[[330,500],[670,500]]),T(laranja,[[360,580],[640,580]])];
 case 'manto': return [
  T(roxo,[[380,160],[620,160],[720,650],[280,650],[380,160]]),
  T(amarelo,[[380,160],[500,300],[620,160]]),
  T(amarelo,[[310,580],[690,580]],11)];
 case 'sandalia': return [
  T(marrom,[[300,620],[760,620],[760,540],[520,500],[340,540],[300,620]]),
  T(marrom,[[430,540],[560,360],[690,540]]),
  T(marrom,[[560,360],[560,540]])];
 case 'chave': return [
  circuloBot(340,380,120,amarelo),
  T(amarelo,[[450,380],[820,380]],18),
  T(amarelo,[[700,380],[700,500]],16),
  T(amarelo,[[810,380],[810,540]],16)];
 case 'porta': return [
  T(marrom,[[320,680],[320,160],[680,160],[680,680]]),
  T(marrom,[[380,680],[380,230],[620,230],[620,680]]),
  circuloBot(570,460,24,amarelo)];
 case 'escada': return [
  T(marrom,[[260,680],[260,560],[420,560],[420,440],[580,440],[580,320],[740,320],[740,200]]),
  T(marrom,[[260,680],[740,680]])];
 case 'poco': return [
  T('#5b6b7c',[[280,470],[720,470],[680,660],[320,660],[280,470]]),
  T(marrom,[[330,470],[330,240],[670,240],[670,470]]),
  T(marrom,[[300,240],[700,240]],13),
  T(azul,[[500,240],[500,400]])];
 case 'rolo': return [
  T(marrom,[[300,220],[700,220],[700,580],[300,580],[300,220]]),
  circuloBot(300,400,70,marrom),circuloBot(700,400,70,marrom),
  T(preto,[[390,320],[610,320]]),T(preto,[[390,420],[610,420]]),
  T(preto,[[390,510],[540,510]])];
 case 'moeda': return [
  circuloBot(500,400,210,amarelo),
  circuloBot(500,400,160,laranja),
  T(amarelo,[[500,300],[500,500]],13)];
 case 'anel': return [
  circuloBot(500,470,170,amarelo),
  T(azul,[[500,140],[590,260],[500,340],[410,260],[500,140]])];
 case 'semente': return [
  T(marrom,[[220,640],[780,640]],14),
  T(verde,[[500,640],[500,420]],11),
  T(verde,[[500,470],[380,380],[300,430],[420,520],[500,470]]),
  T(verde,[[500,430],[620,340],[700,390],[580,480],[500,430]])];
 case 'videira': return [
  T(marrom,[[500,680],[500,300]],13),
  T(verde,[[500,380],[340,300],[300,420],[450,470],[500,380]]),
  T(verde,[[500,330],[660,250],[700,370],[550,420],[500,330]]),
  circuloBot(450,540,42,roxo),circuloBot(540,560,42,roxo),
  circuloBot(495,625,42,roxo)];
 case 'arvore': return [
  T(marrom,[[500,680],[500,430]],20),
  circuloBot(500,300,170,verde),
  circuloBot(360,380,110,verde),circuloBot(640,380,110,verde),
  circuloBot(450,300,24,vermelho),circuloBot(570,350,24,vermelho)];
 case 'ovelha': return [
  circuloBot(430,400,150,'#9aa7b4'),
  circuloBot(330,330,95,'#9aa7b4'),circuloBot(540,330,95,'#9aa7b4'),
  circuloBot(660,400,72,preto),
  T(preto,[[380,540],[380,660]],11),T(preto,[[520,540],[520,660]],11)];
 case 'pomba': return [
  T(azul,[[260,460],[470,330],[700,380],[760,300],[820,360],[720,470],[470,560],[300,540],[260,460]]),
  T(azul,[[470,430],[380,250],[620,300],[560,460]]),
  circuloBot(730,365,16,preto),
  T(verde,[[820,360],[900,420]])];
 case 'sol': return [
  circuloBot(500,390,150,amarelo),
  T(laranja,[[500,120],[500,200]],13),T(laranja,[[500,580],[500,660]],13),
  T(laranja,[[230,390],[310,390]],13),T(laranja,[[690,390],[770,390]],13),
  T(laranja,[[310,200],[370,260]],13),T(laranja,[[690,200],[630,260]],13),
  T(laranja,[[310,580],[370,520]],13),T(laranja,[[690,580],[630,520]],13)];
 case 'lua': return [
  T(amarelo,[[620,140],[430,250],[430,540],[620,660],[420,640],[280,500],[280,290],[420,150],[620,140]],13),
  T(amarelo,[[740,220],[760,290],[830,310],[760,330],[740,400],[720,330],[650,310],[720,290],[740,220]])];
 case 'nuvem': return [
  circuloBot(380,430,120,azul),circuloBot(540,370,150,azul),
  circuloBot(680,440,110,azul),
  T(azul,[[280,520],[780,520]],13)];
 case 'arcoiris': return [
  T(vermelho,[[220,640],[300,330],[500,220],[700,330],[780,640]],15),
  T(laranja,[[300,640],[370,400],[500,320],[630,400],[700,640]],15),
  T(amarelo,[[380,640],[440,470],[500,420],[560,470],[620,640]],15),
  T(verde,[[460,640],[500,520],[540,640]],15)];
 case 'montanha': return [
  T('#5b6b7c',[[140,650],[420,220],[560,420],[660,290],[880,650],[140,650]],11),
  T(azul,[[420,220],[470,300],[420,340],[375,300],[420,220]])];
 case 'rio': return [
  T(azul,[[200,220],[420,320],[300,450],[560,540],[760,640]],20),
  T(azul,[[330,190],[540,290],[430,420],[690,510],[880,600]],14),
  T(verde,[[140,650],[880,650]],11)];
 case 'casa': return [
  T(marrom,[[280,660],[280,380],[720,380],[720,660],[280,660]]),
  T(vermelho,[[220,390],[500,190],[780,390]]),
  T(marrom,[[450,660],[450,500],[560,500],[560,660]]),
  T(azul,[[330,450],[410,450],[410,530],[330,530],[330,450]])];
 case 'templo': return [
  T(amarelo,[[200,300],[500,170],[800,300]]),
  T(marrom,[[250,330],[250,620]]),T(marrom,[[400,330],[400,620]]),
  T(marrom,[[600,330],[600,620]]),T(marrom,[[750,330],[750,620]]),
  T(marrom,[[180,650],[820,650]],15)];
 case 'trono': return [
  T(roxo,[[340,650],[340,260],[430,160],[500,260],[570,160],[660,260],[660,650]]),
  T(amarelo,[[340,470],[660,470]],15),
  circuloBot(500,360,42,amarelo)];
 case 'trigo': return [
  T(amarelo,[[500,680],[500,260]],11),
  T(amarelo,[[500,330],[400,250]]),T(amarelo,[[500,330],[600,250]]),
  T(amarelo,[[500,430],[390,350]]),T(amarelo,[[500,430],[610,350]]),
  T(amarelo,[[500,530],[400,450]]),T(amarelo,[[500,530],[600,450]])];
 case 'leao': return [
  circuloBot(500,400,210,laranja),
  circuloBot(500,400,140,amarelo),
  circuloBot(450,370,20,preto),circuloBot(550,370,20,preto),
  T(preto,[[470,450],[530,450],[500,490],[470,450]])];
 case 'cavalo': return [
  T(marrom,[[300,470],[620,470],[700,330],[790,300],[760,420],[660,500],[660,660]]),
  T(marrom,[[340,500],[340,660]]),T(marrom,[[580,500],[580,660]]),
  T(preto,[[700,330],[620,470]]),circuloBot(745,350,15,preto)];
 case 'camelo': return [
  T(laranja,[[280,480],[420,360],[540,480],[640,360],[720,470],[800,420],[760,540],[640,540],[640,670]]),
  T(laranja,[[330,540],[330,670]]),T(laranja,[[560,540],[560,670]])];
 case 'aguia': return [
  T(marrom,[[500,430],[220,240],[300,520],[500,560],[700,520],[780,240],[500,430]]),
  circuloBot(500,360,62,'#ffffff'),
  T(amarelo,[[500,400],[545,460],[455,460],[500,400]])];
 case 'serpente': return [
  T(verde,[[220,600],[420,520],[300,400],[520,330],[760,400]],20),
  circuloBot(790,400,52,verde),
  T(vermelho,[[840,400],[920,380]],8),T(vermelho,[[840,400],[920,425]],8)];
 case 'arco': return [
  T(marrom,[[380,140],[620,400],[380,660]],13),
  T(preto,[[380,140],[380,660]]),
  T(vermelho,[[380,400],[780,400]],10),
  T(vermelho,[[780,400],[710,360]]),T(vermelho,[[780,400],[710,440]])];
 case 'flecha': return [
  T(marrom,[[240,620],[760,220]],11),
  T(preto,[[760,220],[650,230]]),T(preto,[[760,220],[750,330]]),
  T(vermelho,[[240,620],[330,600]]),T(vermelho,[[240,620],[260,530]])];
 case 'lanca': return [
  T(marrom,[[500,680],[500,260]],13),
  T('#5b6b7c',[[500,110],[555,270],[445,270],[500,110]])];
 case 'capacete': return [
  T('#5b6b7c',[[280,520],[300,320],[500,210],[700,320],[720,520]]),
  T(vermelho,[[500,210],[500,120]],16),
  T(amarelo,[[260,540],[740,540]],15)];
 case 'cinto': return [
  T(marrom,[[180,400],[820,400]],30),
  T(amarelo,[[430,340],[570,340],[570,460],[430,460],[430,340]],11)];
 case 'veu': return [
  T(roxo,[[300,150],[700,150],[740,660],[260,660],[300,150]]),
  T(amarelo,[[300,150],[700,150]],15),
  T(roxo,[[430,150],[400,660]]),T(roxo,[[570,150],[600,660]])];
 case 'bacia': return [
  T(azul,[[240,360],[760,360],[660,580],[340,580],[240,360]]),
  T(azul,[[290,430],[710,430]],11)];
 case 'mesa': return [
  T(marrom,[[200,360],[800,360]],20),
  T(marrom,[[280,380],[280,660]]),T(marrom,[[720,380],[720,660]]),
  circuloBot(500,300,55,amarelo)];
 case 'cadeira': return [
  T(marrom,[[340,160],[340,660]]),T(marrom,[[340,440],[680,440]]),
  T(marrom,[[680,440],[680,660]]),T(marrom,[[340,280],[620,280]])];
 case 'cama': return [
  T(marrom,[[180,560],[820,560]]),T(marrom,[[180,560],[180,340]]),
  T(azul,[[180,500],[820,500],[820,560],[180,560]]),
  T('#ffffff',[[220,430],[400,430],[400,500],[220,500],[220,430]])];
 case 'ancora': return [
  circuloBot(500,210,55,azul),
  T(azul,[[500,265],[500,620]],14),
  T(azul,[[360,360],[640,360]],13),
  T(azul,[[300,480],[340,620],[500,560],[660,620],[700,480]],13)];
 case 'vela': return [
  T('#ffffff',[[430,660],[430,360],[570,360],[570,660],[430,660]]),
  T(laranja,[[500,190],[550,290],[500,350],[450,290],[500,190]],11)];
 case 'tesouro': return [
  T(marrom,[[250,420],[750,420],[750,650],[250,650],[250,420]]),
  T(marrom,[[250,420],[330,300],[670,300],[750,420]]),
  T(amarelo,[[470,460],[530,460],[530,550],[470,550],[470,460]])];
 case 'perola': return [
  T(azul,[[240,520],[500,300],[760,520],[240,520]]),
  circuloBot(500,470,85,'#f3d9e8'),
  T(azul,[[240,520],[760,520],[680,640],[320,640],[240,520]])];
 case 'fogo': return [
  T(vermelho,[[500,140],[640,360],[580,600],[420,600],[360,360],[500,140]],13),
  T(laranja,[[500,320],[570,450],[530,590],[470,590],[430,450],[500,320]],11),
  T(amarelo,[[500,470],[535,540],[500,600],[465,540],[500,470]],9)];
 case 'vento': return [
  T(azul,[[180,300],[620,300],[700,240],[760,320],[680,390],[560,350]],13),
  T(azul,[[180,470],[520,470],[600,410],[660,480],[580,550],[470,520]],13)];
 case 'chuva': return [
  circuloBot(400,300,115,azul),circuloBot(580,270,135,azul),
  T(azul,[[300,500],[260,600]],11),T(azul,[[470,500],[430,600]],11),
  T(azul,[[640,500],[600,600]],11),T(azul,[[760,470],[720,570]],11)];
 case 'deserto': return [
  T(amarelo,[[120,600],[360,470],[620,600],[880,500]],15),
  circuloBot(770,230,80,laranja),
  T(verde,[[260,600],[260,420]],13),
  T(verde,[[260,500],[180,500],[180,430]]),
  T(verde,[[260,470],[340,470],[340,400]])];
 case 'jardim': return [
  T(verde,[[140,650],[860,650]],14),
  circuloBot(320,430,70,rosa),circuloBot(680,430,70,vermelho),
  T(verde,[[320,500],[320,650]]),T(verde,[[680,500],[680,650]]),
  circuloBot(500,300,90,amarelo)];
 case 'cidade': return [
  T('#5b6b7c',[[220,660],[220,340],[380,340],[380,660]]),
  T('#5b6b7c',[[420,660],[420,220],[600,220],[600,660]]),
  T('#5b6b7c',[[640,660],[640,400],[790,400],[790,660]]),
  T(amarelo,[[480,320],[540,320],[540,390],[480,390],[480,320]])];
 case 'muro': return [
  T(marrom,[[180,300],[820,300],[820,650],[180,650],[180,300]]),
  T(marrom,[[180,420],[820,420]]),T(marrom,[[180,540],[820,540]]),
  T(marrom,[[380,300],[380,420]]),T(marrom,[[620,420],[620,540]]),
  T(marrom,[[380,540],[380,650]])];
 case 'torre': return [
  T('#5b6b7c',[[360,670],[400,300],[600,300],[640,670],[360,670]]),
  T(vermelho,[[340,300],[500,150],[660,300]]),
  T(amarelo,[[460,430],[540,430],[540,530],[460,530],[460,430]])];
 case 'ponte': return [
  T(marrom,[[140,520],[860,520]],16),
  T(marrom,[[240,520],[500,340],[760,520]]),
  T(azul,[[140,650],[320,610],[500,650],[680,610],[860,650]],11)];
 case 'fornalha': return [
  T(marrom,[[300,670],[300,360],[700,360],[700,670],[300,670]]),
  T(marrom,[[260,360],[740,360]],15),
  T(vermelho,[[500,470],[570,560],[500,640],[430,560],[500,470]],11)];
 case 'cova': return [
  T(marrom,[[180,650],[330,430],[670,430],[820,650]]),
  circuloBot(500,560,85,laranja),
  circuloBot(465,540,15,preto),circuloBot(535,540,15,preto)];
 default: return [
  circuloBot(500,390,170,azul),
  T(vermelho,[[500,270],[500,510]],13),
  T(vermelho,[[380,390],[620,390]],13)];
 }
}
function palpiteDoBot(jogador){
 var p=E.partida;
 var palavra=PALAVRAS[p.palavraIdx][0];
 var decorridos=(Date.now()-p.inicioDesenho)/1000;
 var chance=decorridos<12?0.06:decorridos<24?0.2:
  decorridos<38?0.42:decorridos<50?0.65:0.85;
 if(Math.random()<chance) return palavra;
 var erradas=PALAVRAS.filter(function(w){
  return normalizar(w[0])!==normalizar(palavra); });
 return escolher(erradas)[0];
}

// Relógio do anfitrião/solo: prazos, bots desenhando e palpitando,
// dicas do bot e estado leve 1x por segundo (máscara/tempo).
function tick(){
 if(!E) return;
 atualizarTempoTela();
 if(E.modo==='partida') atualizarMascaraTela();
 if(E.modo==='bloqueado'){
  var relogio=document.getElementById('jdes-bloqueio-tempo');
  if(relogio) relogio.textContent=
   formatarRestante(E.avaliacao.bloqueadoAte-Date.now());
  if(!bloqueadoAgora()&&
     Date.now()-E.avaliacao.ultimaVerificacao>3000)
   verificarStatusAvaliacao();
  return;
 }
 if(E.avaliacao.estado==='pronto'&&
    Date.now()-E.avaliacao.ultimaVerificacao>30000)
  verificarStatusAvaliacao();
 if(E.pausado&&!E.multi.ativo) return;
 if(!E.partida||(E.multi.ativo&&!E.multi.host)) return;
 var p=E.partida, agora=Date.now();
 if(p.fase==='escolha'){
  var desenhista=desenhistaAtual();
  if(desenhista&&desenhista.bot&&agora>=desenhista.botAcaoEm)
   escolherPalavra(desenhista.id,escolher(p.opcoes));
  else if(agora>=p.prazoFim&&desenhista)
   escolherPalavra(desenhista.id,p.opcoes[0]);
 }else if(p.fase==='desenho'){
  var des=desenhistaAtual();
  // bot desenhando: um traço de cada vez, em tempo real
  if(des&&des.bot&&p.botTracoIndice<p.botTracos.length&&
     agora>=des.botAcaoEm){
   var traco=p.botTracos[p.botTracoIndice++];
   registrarTraco(des.id,traco);
   if(E.multi.ativo) enviarMulti('traco',{de:des.id,traco:traco});
   des.botAcaoEm=agora+2200+Math.random()*1800;
   desenharCanvas();
  }
  // bot desenhista libera as dicas clicando, como gente
  var decorridos=(agora-p.inicioDesenho)/1000;
  if(des&&des.bot&&!p.dicaFormacao&&decorridos>=12)
   liberarDica(des.id,'formacao');
  if(des&&des.bot&&!p.dicaVersiculo&&decorridos>=28)
   liberarDica(des.id,'versiculo');
  // bots palpitando
  var mudou=false;
  p.jogadores.forEach(function(j){
   if(!j.bot||!des||j.id===des.id) return;
   if(p.acertaram[j.id]!==undefined) return;
   if(agora>=(j.botPalpiteEm||0)){
    j.botPalpiteEm=agora+6000+Math.random()*9000;
    registrarPalpite(j.id,palpiteDoBot(j));
    mudou=true;
   }
  });
  if(agora>=p.prazoFim){ revelarTurno(); return; }
  if(!mudou&&agora-(p.ultimaPublicacao||0)>=1000){
   p.ultimaPublicacao=agora;
   publicarEstado(false);
   atualizarMascaraTela();
  }
 }else if(p.fase==='revelacao'){
  if(agora>=p.prazoFim) avancarTurno();
 }
}
function atualizarTempoTela(){
 var tempo=document.getElementById('jdes-tempo');
 if(!tempo||!E) return;
 var fim=0;
 if(E.partida&&(E.multi.host||!E.multi.ativo)) fim=E.partida.prazoFim;
 else if(E.publica&&E.publica.prazoSegundos&&E.publicaRecebidaEm)
  fim=E.publicaRecebidaEm+E.publica.prazoSegundos*1000;
 if(!fim){ tempo.textContent='–'; return; }
 if(E.pausado&&!E.multi.ativo&&E.prazoCongelado!==null){
  tempo.textContent=Math.ceil(E.prazoCongelado/1000)+'s';
  return;
 }
 tempo.textContent=Math.max(0,Math.ceil((fim-Date.now())/1000))+'s';
}
function atualizarMascaraTela(){
 // Dica liberada aparece sozinha na tela (David, 29/12): sem
 // precisar clicar no texto do chat pra ver. Atualiza mascara
 // e versiculo direto no lugar, sem redesenhar a tela toda
 // (nao atrapalha quem esta digitando o palpite).
 if(!E||!E.publica) return;
 var mascara=document.getElementById('jdes-mascara');
 if(mascara&&mascara.textContent!==(E.publica.mascara||''))
  mascara.textContent=E.publica.mascara||'';
 var dica=document.getElementById('jdes-dica-versiculo');
 if(dica&&E.publica.dica){
  var texto='📖 '+E.publica.dica.trecho+' — '+E.publica.dica.ref;
  if(dica.textContent!==texto) dica.textContent=texto;
 }
}

// ===== Sala multiplayer (Supabase Realtime broadcast + presence) =====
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
 return Math.min(total,10)+' dentro';
}
// Presença das 4 salas padrão, só para mostrar quantos estão dentro.
// Observa sem anunciar presença, para não contar como jogador.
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
   canal=cliente.channel('desenho-'+sala.codigo,{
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
    'jdes-sala-padrao-'+sala.codigo+'-dentro');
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
 if(!E||!E.observadoresSalas) return Promise.resolve();
 var cliente=obterSupabase();
 var remocoes=[];
 Object.keys(E.observadoresSalas).forEach(function(codigo){
  var canal=E.observadoresSalas[codigo].canal;
  if(!canal) return;
  try{
   if(cliente&&cliente.removeChannel)
    remocoes.push(cliente.removeChannel(canal));
   else if(canal.unsubscribe) canal.unsubscribe();
  }catch(e){}
 });
 E.observadoresSalas={};
 return Promise.all(remocoes).catch(function(){});
}
// Lista de salas criadas abertas online: o anfitrião anuncia a sala
// neste canal enquanto ela estiver aberta; quem está na tela inicial
// só observa e entra com um toque. As 4 padrão não entram na lista,
// porque já aparecem em cima.
function garantirDiretorioSalas(){
 if(!E) return null;
 if(!E.diretorio)
  E.diretorio={canal:null,conectado:false,salas:[],anunciando:false};
 if(E.diretorio.canal) return E.diretorio;
 var cliente=obterSupabase(), usuario=obterUsuario();
 if(!cliente||!usuario||!usuario.id) return E.diretorio;
 var sessao=E, canal;
 try{
  canal=cliente.channel('desenho-salas-abertas',{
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
   tamanhoSala:p.tamanhoSala||10,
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
 var botao=document.getElementById('jdes-botao-salas');
 if(botao) botao.innerHTML=ICONE_LUPA+'<span>Salas'+
  (salas.length?' ('+salas.length+')':'')+
  (E.mostrarSalasAbertas?' ▴':' ▾')+'</span>';
 var lista=document.getElementById('jdes-salas-abertas');
 if(lista&&E.mostrarSalasAbertas) desenharListaSalasAbertas(lista);
}
function anunciarSalaAberta(){
 // Anuncia tambem a sala padrao: e assim que o Salao de Jogos
 // (embaixo da grade) mostra todas as salas ao vivo.
 if(!E||!E.multi.ativo||!E.multi.host) return;
 var diretorio=garantirDiretorioSalas();
 if(!diretorio||!diretorio.canal||!diretorio.conectado) return;
 try{
  var anuncio={codigo:E.multi.codigo,
   trancada:!!E.salaTrancada,
   senhaHash:E.salaTrancada?(E.senhaHashSala||''):'',
   anfitriao:E.multi.meuNome,tamanhoSala:E.tamanhoSala,
   nomeSala:E.multi.nomeSala||'',
   pessoas:E.multi.presenca.map(function(p){ return p.nome; })
    .slice(0,10),
   dentro:Math.max(1,E.multi.presenca.length),fase:E.modo};
  // track igual gera sync e redesenho em loop (congelava a
  // tela): so anuncia quando algo muda, padrao do Stop.
  var assinaturaAnuncio=JSON.stringify(anuncio);
  if(diretorio.anunciando&&
     diretorio.assinaturaAnuncio===assinaturaAnuncio) return;
  diretorio.assinaturaAnuncio=assinaturaAnuncio;
  diretorio.canal.track(anuncio);
  diretorio.anunciando=true;
 }catch(e){}
}
function retirarSalaAberta(){
 if(!E||!E.diretorio||!E.diretorio.canal||
    !E.diretorio.anunciando) return;
 E.diretorio.anunciando=false;
 E.diretorio.assinaturaAnuncio=null;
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
 var caixa=el('div','jdes-senha-sala');
 caixa.appendChild(el('p','jdes-senha-rotulo',
  'Sala de '+sala.anfitriao+' está trancada. Digite a senha:'));
 var linha=el('div','jdes-senha-linha');
 var campo=document.createElement('input');
 campo.type='password'; campo.className='jdes-senha-campo';
 campo.placeholder='Senha da sala'; campo.maxLength=40;
 campo.setAttribute('autocomplete','off');
 var entrar=el('button','jdes-verde','Entrar');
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
 var painel=el('div','jdes-criar-sala');
 painel.appendChild(el('p','jdes-senha-rotulo',
  'Sua sala fica pública na lista Salas, sem código. '+
  'Quem quiser entrar toca na sua sala.'));
 var trancar=el('button','jdes-trancar-btn'+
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
  campo.type='password'; campo.className='jdes-senha-campo';
  campo.placeholder='Senha, mínimo 4';
  campo.maxLength=40; campo.value=E.criarSenha||'';
  campo.setAttribute('autocomplete','off');
  campo.oninput=function(){ E.criarSenha=campo.value; };
  painel.appendChild(campo);
 }
 var criar=el('button','jdes-verde jdes-criar-confirmar',
  E.criarTrancada?'Criar sala trancada':'Criar sala pública');
 criar.type='button';
 criar.onclick=function(){
  var senha=campo?campo.value:'';
  if(E.criarTrancada&&String(senha).length<4){
   E.avisoSala='Senha curta: mínimo 4, ou desligue a tranca.';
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
function desenharTrancaLobby(dupla,caixa){
 // Trancar sem quebrar (David, 27/12/2026): o botao fica na
 // fileira com Convidar; o campo de senha abre em linha
 // propria embaixo, largura cheia. Tirar a senha e a
 // lixeira pequena ao lado de "Sala trancada".
 var linha=el('div','jdes-tranca-lobby');
 if(!E.multi.host||E.multi.padrao){
  var estado=el('button','jdes-trancar-btn'+(E.salaTrancada?' ativo':''),'');
  estado.type='button'; estado.disabled=true;
  estado.innerHTML=(E.salaTrancada?ICONE_CADEADO:ICONE_CADEADO_ABERTO)+'<span>'+(E.salaTrancada?'Sala trancada':'Sala pública')+'</span>';
  linha.appendChild(estado); dupla.appendChild(linha); return;
 }
 if(E.salaTrancada){
  var estado2=el('button','jdes-trancar-btn ativo','');
  estado2.type='button'; estado2.disabled=true;
  estado2.innerHTML=ICONE_CADEADO+'<span>Sala trancada</span>';
  var lixeira=el('button','jdes-lixeira-btn','');
  lixeira.type='button';
  lixeira.innerHTML=ICONE_LIXEIRA;
  lixeira.title='Tirar a senha da sala';
  lixeira.setAttribute('aria-label','Tirar a senha da sala');
  lixeira.onclick=function(){
   E.salaTrancada=false; E.senhaHashSala='';
   anunciarSalaAberta(); desenhar(); };
  var filaEstado=el('div','jdes-tranca-estado');
  filaEstado.append(estado2,lixeira);
  linha.appendChild(filaEstado);
 }else{
  var trancar=el('button','jdes-trancar-btn'+(E.trancarAberto?' ativo':''),'');
  trancar.type='button';
  trancar.innerHTML=ICONE_CADEADO_ABERTO+'<span>Trancar</span>';
  trancar.onclick=function(){
   E.trancarAberto=!E.trancarAberto;
   E.trancaErro=false; desenhar(); };
  linha.appendChild(trancar);
 }
 dupla.appendChild(linha);
 if(!E.salaTrancada&&E.trancarAberto){
  var painel=el('div','jdes-tranca-painel');
  var campo=document.createElement('input');
  campo.type='password'; campo.className='jdes-senha-campo';
  campo.placeholder='Senha, mínimo 4';
  campo.maxLength=40; campo.value=E.trancarSenha||'';
  campo.setAttribute('autocomplete','off');
  campo.setAttribute('aria-label','Senha da sala, mínimo 4 caracteres');
  campo.oninput=function(){ E.trancarSenha=campo.value; };
  var confirmar=el('button','jdes-verde','Trancar');
  confirmar.type='button';
  function confirmarTranca(){
   if(String(campo.value).length<4){
    E.trancaErro=true; desenhar(); return;
   }
   E.salaTrancada=true;
   E.senhaHashSala=hashSenhaSala(campo.value);
   E.trancarAberto=false; E.trancarSenha=''; E.trancaErro=false;
   anunciarSalaAberta(); desenhar();
  }
  confirmar.onclick=confirmarTranca;
  campo.addEventListener('keydown',function(e){
   if(e.key==='Enter') confirmarTranca(); });
  var cancelar=el('button','jdes-tranca-cancelar','Cancelar');
  cancelar.type='button';
  cancelar.onclick=function(){
   E.trancarAberto=false; E.trancarSenha=''; E.trancaErro=false;
   desenhar(); };
  var fila=el('div','jdes-senha-linha');
  fila.append(campo,confirmar,cancelar);
  painel.appendChild(fila);
  if(E.trancaErro)
   painel.appendChild(el('p','jdes-tranca-erro','Senha curta: mínimo 4.'));
  caixa.appendChild(painel);
 }
}
function desenharListaSalasAbertas(lista){
 lista.innerHTML='';
 var salas=(E.diretorio&&E.diretorio.salas)||[];
 if(!salas.length){
  lista.appendChild(el('p','jdes-texto',
   'Nenhuma sala aberta agora. Crie a sua e ela '+
   'aparece nesta lista para os outros entrarem.'));
  return;
 }
 salas.forEach(function(sala){
  var botao=el('button','jdes-sala-aberta');
  botao.type='button';
  var cresce=el('span','jdes-cresce');
  cresce.appendChild(el('b','',sala.nomeSala||
   ('Sala de '+sala.anfitriao)));
  cresce.appendChild(el('span','',
   sala.dentro+' de '+sala.tamanhoSala+' dentro · '+
   (sala.trancada?'trancada · ':'')+
   (sala.fase==='lobby'?'esperando jogadores':'jogando agora')));
  botao.appendChild(cresce);
  if(sala.trancada){ var cad=el('span','jdes-cadeado');
   cad.innerHTML=ICONE_CADEADO; botao.appendChild(cad); }
  botao.appendChild(el('span','jdes-sala-entrar','Entrar'));
  botao.onclick=function(){ entrarSalaPublica(sala); };
  lista.appendChild(botao);
 });
}
function entrarNaSala(codigo,host,opcoes){
 // Clique repetido nao enfileira entradas (David, 27/12/2026):
 // uma entrada por vez; a trava solta quando a sala abre ou
 // quando o bloqueio barra.
 if(E.entrandoSala) return;
 E.entrandoSala=true;
 var _sessaoTrava=E; setTimeout(function(){ if(E===_sessaoTrava) E.entrandoSala=false; },6000);
 E.continuarPendente=null; E.salaEscolhida=null;
 garantirPodeJogar(function(pode){
  E.entrandoSala=false;
  if(pode) entrarNaSalaInterno(codigo,host,opcoes);
 });
}
function entrarSalaEscolhida(){
 var sala=E.salaEscolhida; if(!sala||!sala.codigo) return;
 entrarNaSala(String(sala.codigo).toUpperCase(),!!sala.host,
  {nomeSala:sala.nomeSala||'',trancada:!!sala.trancada});
}
function entrarNaSalaInterno(codigo,host,opcoes){
 var cliente=obterSupabase(), usuario=obterUsuario();
 if(!cliente||!usuario||!usuario.id){
  E.avisoSala=!cliente?
   'Não consegui falar com o servidor da Rede agora, então a sala não abre. Jogar junto precisa de internet. Você pode jogar com bots agora.':
   'Para jogar junto é preciso estar com a sua conta da Rede aberta neste aparelho. Você pode jogar com bots agora.';
  desenhar(); return;
 }
 if(!(opcoes&&opcoes._canaisLimpos)){
  // Causa do congelamento (matriz, igual ao Stop): os
  // observadores da intro assinam o MESMO canal da sala.
  // removeChannel e assincrono; criar o canal da sala na
  // mesma hora devolvia o canal ja assinado e
  // canal.on('broadcast') lancava erro sem protecao: lobby
  // visivel "Falando/conectando", toque morto, sem timer.
  // Espera a remocao (teto 1,5s) antes de entrar.
  var sessaoEntrada=E;
  E.avisoSala='Falando com o servidor da Rede... 🙏';
  desenhar();
  var limpezas=[];
  try{ limpezas.push(pararObservadoresSalas()); }catch(e){}
  try{ limpezas.push(sairDaSala()); }catch(e){}
  var seguirEntrada=function(){
   if(E!==sessaoEntrada) return;
   entrarNaSalaInterno(codigo,host,
    Object.assign({},opcoes,{_canaisLimpos:true}));
  };
  Promise.race([Promise.all(limpezas),
   new Promise(function(res){ setTimeout(res,1500); })])
   .then(seguirEntrada,seguirEntrada);
  return;
 }
 pararObservadoresSalas();
 sairDaSala();
 var padrao=salaPadraoPorCodigo(codigo);
 E.multi.ativo=true;
 // Sala padrão: ninguém é dono; a primeira pessoa vira anfitriã.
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
 E.multi.levantouManual=false;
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
  E.segredo=restaurar.segredo||null;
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
  E.partida=null; E.publica=null; E.segredo=null;
  E.modo='lobby';
 }
 E.avisoSala='Falando com o servidor da Rede... 🙏';
 desenhar();
 var canal;
 try{
  canal=cliente.channel('desenho-'+codigo,{
   config:{broadcast:{self:false},presence:{key:E.multi.meuId}}});
 }catch(e){
  E.multi.ativo=false; E.modo='inicio';
  E.avisoSala='Não consegui abrir a sala agora. Tente de novo ou jogue com bots.';
  desenhar(); return;
 }
 E.multi.canal=canal;
 var sessao=E, respondeu=false, ligouTudo=true;
 var ligarBroadcast=function(evento,fn){
  try{ canal.on('broadcast',{event:evento},fn); return true; }
  catch(e){ ligouTudo=false; return false; }
 };
 try{ canal.on('presence',{event:'sync'},function(){
  if(E===sessao&&E.multi.canal) atualizarPresenca();
 }); }catch(e){}
 ligouTudo=ligarBroadcast('estado',function(msg){
  if(E!==sessao||E.multi.host) return;
  var novo=msg&&msg.payload;
  if(!novo) return;
  // estado leve vem sem tracos: mantem os que ja chegaram ao vivo
  if(!novo.tracos&&E.publica&&E.publica.tracos&&
     E.publica.id===novo.id&&E.publica.turno===novo.turno)
   novo.tracos=E.publica.tracos;
  if(!novo.tracos) novo.tracos=[];
  E.publica=novo;
  E.publicaRecebidaEm=Date.now();
  E.modo='partida';
  desenhar(); registrarProgressoFim();
 });
 ligouTudo=ligarBroadcast('traco',function(msg){
  var p=msg&&msg.payload;
  if(E!==sessao||!p||!p.traco) return;
  if(E.multi.host){ registrarTraco(p.de,p.traco); }
  else{
   if(!E.publica) return;
   if(!E.publica.tracos) E.publica.tracos=[];
   var existente=E.publica.tracos.filter(function(t){
    return t.id===p.traco.id; })[0];
   if(existente) existente.pontos=existente.pontos
    .concat(p.traco.pontos||[]);
   else E.publica.tracos.push(p.traco);
  }
  desenharCanvas();
 });
 ligouTudo=ligarBroadcast('quadro',function(msg){
  var p=msg&&msg.payload;
  if(E!==sessao||!p) return;
  if(E.multi.host){
   if(p.tipo==='desfazer') desfazerTraco(p.de);
   else if(p.tipo==='limpar') limparTracos(p.de);
   publicarEstado(true);
  }else if(E.publica){
   if(!E.publica.tracos) E.publica.tracos=[];
   if(p.tipo==='desfazer') E.publica.tracos.pop();
   else if(p.tipo==='limpar') E.publica.tracos=[];
   desenharCanvas();
  }
 });
 ligouTudo=ligarBroadcast('aviso',function(msg){
  var p=msg&&msg.payload;
  if(E!==sessao||!p||p.para!==E.multi.meuId) return;
  E.avisoPalpite=p.texto||'';
  desenhar();
 });
 ligouTudo=ligarBroadcast('segredo',function(msg){
  var p=msg&&msg.payload;
  if(E!==sessao||!p||p.para!==E.multi.meuId) return;
  E.segredo=decodificarSegredo(p.dados);
  desenhar();
 });
 ligouTudo=ligarBroadcast('acao',function(msg){
  if(E!==sessao||!E.multi.host) return;
  receberAcao(msg&&msg.payload);
 });
 ligouTudo=ligarBroadcast('lobby',function(msg){
  var p=msg&&msg.payload;
  if(E!==sessao||E.multi.host||!p) return;
  if(p.de&&E.multi.hostId&&p.de!==E.multi.hostId) return;
  if(p.tamanhoSala) E.tamanhoSala=Math.max(2,Math.min(10,p.tamanhoSala));
  realocarSeForaDaMesa();
  if(typeof p.completarBots==='boolean') E.completarBots=p.completarBots;
  if(E.modo==='lobby') desenhar();
 });
 ligouTudo=ligarBroadcast('chat-sala',function(msg){
  if(E===sessao) receberChatSalaPadrao(msg&&msg.payload);
 });
 ligouTudo=ligarBroadcast('voz',function(msg){
  if(E===sessao) receberSinalVoz(msg&&msg.payload);
 });
 if(!ligouTudo){
  // Canal reaproveitado ja assinado: remove e tenta uma vez
  // com canal limpo; se falhar de novo, volta pra intro com
  // aviso claro. Nunca lobby congelado sem responder.
  if(opcoes&&opcoes._tentouCanal){
   sairDaSala(); E.modo='inicio';
   E.avisoSala='Não consegui abrir a sala agora. Tente de novo ou jogue com bots.';
   desenhar(); return;
  }
  var sessaoRetry=E;
  Promise.resolve(sairDaSala()).catch(function(){}).then(function(){
   if(E!==sessaoRetry) return;
   entrarNaSalaInterno(codigo,host,Object.assign({},opcoes,
    {_canaisLimpos:false,_tentouCanal:true}));
  });
  return;
 }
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
    sentarAutomatico();
    if(E.callbacks.aoEntrarSala){
     try{ E.callbacks.aoEntrarSala(codigo,!!E.multi.host); }catch(e){}
    }
    anunciarPresenca();
    atualizarBotaoMicrofone();
    desenhar();
    if(E.multi.host){ enviarLobby(); anunciarSalaAberta(); }
    else enviarMulti('acao',{tipo:'pedir-estado',de:E.multi.meuId});
    if(opcoes&&opcoes.restaurar){
     if(E.multi.host&&E.partida) publicarEstado(true);
     if(!E.multi.host&&E.modo==='partida'){
      // anfitriao nao voltou: nao fica preso numa partida morta;
      // volta pro lobby da mesma sala e pode comecar outra
      var timerSemHost=setTimeout(function(){
       if(E!==sessao||E.multi.host||E.modo!=='partida') return;
       if(E.multi.presenca.some(function(p){ return p.host; })) return;
       E.partida=null; E.publica=null; E.segredo=null;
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
 var dados={id:E.multi.meuId,nome:E.multi.meuNome,
   host:E.multi.host,voz:!!(E.voz&&E.voz.ligado),
   sentado:!!E.multi.sentado,assento:E.multi.assento||0,
   sentadoEm:E.multi.sentadoEm||0,
   entrouEm:E.multi.entrouEm||0,
   tamanhoSala:E.tamanhoSala,completarBots:E.completarBots};
 // track igual gera presence sync -> atualizarPresenca ->
 // anunciar de novo: loop de rede/redesenho congelando.
 var assinatura=JSON.stringify(dados);
 if(E._presencaAnunciada===assinatura) return;
 E._presencaAnunciada=assinatura;
 try{ E.multi.canal.track(dados); }catch(e){}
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
 // Dois clicaram no mesmo assento: fica quem sentou primeiro.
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
 // Dois anfitriões ao mesmo tempo (entraram juntos numa sala
 // padrão): fica o mais antigo, o outro volta a ser convidado.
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
  // anfitrião apareceu depois de mim: peço o estado da partida
  if(E.multi.conectado&&
     E.multi.estadoPedidoPara!==hostAtual.id){
   E.multi.estadoPedidoPara=hostAtual.id;
   enviarMulti('acao',{tipo:'pedir-estado',de:E.multi.meuId});
  }
 }
 // anfitrião saiu no meio da partida: a partida dele acaba; o mais
 // antigo da sala vira anfitrião e pode começar outra no lobby.
 if(hostAntes&&hostAntes!==E.multi.meuId&&
    !lista.some(function(p){ return p.id===hostAntes; })&&
    E.modo==='partida'&&E.publica&&E.publica.fase!=='fim'){
  E.partida=null; E.publica=null; E.segredo=null;
  E.modo='lobby';
  E.avisoSala='O anfitrião saiu e a partida acabou. Quem ficou pode começar outra aqui. 🙏';
 }
 // Sala sem anfitrião (sala padrão vazia ou anfitrião saiu do
 // lobby): depois de um instante, o mais antigo vira anfitrião.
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
 // quem chega depois pede o estado atual da partida
 realocarSeForaDaMesa();
 sentarAutomatico();
 if(E.multi.host&&E.partida) publicarEstado();
 if(E.multi.host) anunciarSalaAberta();
 if(E.modo==='lobby') desenhar();
 else atualizarQuemFalando();
}
function receberAcao(p){
 if(!p||!p.de) return;
 if(p.tipo==='pedir-estado'){
  if(E.partida){
   publicarEstado(true);
   var desenhista=desenhistaAtual();
   var jogador=jogadorPartida(p.de);
   if(jogador&&!jogador.bot)
    enviarMulti('segredo',{para:jogador.id,dados:
     desenhista&&jogador.id===desenhista.id?
      codificarSegredo(E.partida.opcoes,E.partida.palavraIdx):
      codificarSegredo(null,null)});
  }
  return;
 }
 if(!E.partida) return;
 if(p.tipo==='escolha') escolherPalavra(p.de,p.idx);
 else if(p.tipo==='palpite') registrarPalpite(p.de,p.texto);
 else if(p.tipo==='dica') liberarDica(p.de,p.dica);
}
function sairDaSala(){
 if(!E||!E.multi) return Promise.resolve();
 desligarVozTotal();
 retirarSalaAberta();
 if(E.timerEleicao){ clearTimeout(E.timerEleicao); E.timerEleicao=null; }
 var canal=E.multi.canal;
 E.multi.canal=null; E.multi.conectado=false; E.multi.ativo=false;
 E.multi.presenca=[]; E.multi.hostId=null;
 E.multi.padrao=false; E.multi.nomeSala='';
 E.multi.sentado=false; E.multi.assento=0; E.multi.sentadoEm=0;
 E.multi.estadoPedidoPara=null;
 E._presencaAnunciada=null;
 atualizarBotaoMicrofone();
 if(canal){
  try{ if(canal.untrack) canal.untrack(); }catch(e){}
  var cliente=obterSupabase();
  try{
   if(cliente&&cliente.removeChannel)
    return cliente.removeChannel(canal).catch(function(){});
   else if(canal.unsubscribe) canal.unsubscribe();
  }catch(e){}
 }
 return Promise.resolve();
}
function sentadosDaSala(){
 return E.multi.presenca.filter(function(p){
  return p.sentado&&p.assento>=1&&p.assento<=10;
 }).sort(function(a,b){ return a.assento-b.assento; });
}
// Quem entra na sala ja senta num lugar livre (David, 27/12):
// anfitriao e convidado, sem tocar em "sentar". Tocar no proprio
// lugar levanta (levantouManual) e nao senta de novo sozinho;
// tocar num lugar vazio troca de lugar.
// Anfitriao diminuiu a sala e meu lugar ficou fora da mesa:
// mudo pra primeira cadeira livre do novo tamanho, sem levantar
// (David, 27/12: tocar em "7 jogadores" nao fazia nada porque o
// clique era barrado em silencio quando alguem sentava acima).
function realocarSeForaDaMesa(){
 if(E.modo!=='lobby'||!E.multi.conectado||!E.multi.sentado||
    E.multi.assento<=E.tamanhoSala) return;
 for(var numero=1;numero<=E.tamanhoSala;numero++){
  var ocupado=E.multi.presenca.some(function(p){
   return p.id!==E.multi.meuId&&p.sentado&&p.assento===numero; });
  if(ocupado) continue;
  E.multi.assento=numero; E.multi.sentadoEm=Date.now();
  E.multi.levantouManual=false;
  anunciarPresenca();
  E.multi.presenca=E.multi.presenca.map(function(p){
   if(p.id!==E.multi.meuId) return p;
   return Object.assign({},p,{sentado:true,assento:numero,
    sentadoEm:E.multi.sentadoEm});
  });
  return;
 }
 E.multi.sentado=false; E.multi.assento=0; E.multi.sentadoEm=0;
 anunciarPresenca();
 E.multi.presenca=E.multi.presenca.map(function(p){
  if(p.id!==E.multi.meuId) return p;
  return Object.assign({},p,{sentado:false,assento:0});
 });
}
function sentarAutomatico(){
 if(E.modo!=='lobby'||!E.multi.conectado||E.multi.sentado||
    E.multi.levantouManual) return;
 for(var numero=1;numero<=E.tamanhoSala;numero++){
  var ocupado=E.multi.presenca.some(function(p){
   return p.id!==E.multi.meuId&&p.sentado&&p.assento===numero; });
  if(ocupado) continue;
  E.multi.sentado=true; E.multi.assento=numero;
  E.multi.sentadoEm=Date.now();
  anunciarPresenca();
  E.multi.presenca=E.multi.presenca.map(function(p){
   if(p.id!==E.multi.meuId) return p;
   return Object.assign({},p,{sentado:true,assento:numero,
    sentadoEm:E.multi.sentadoEm});
  });
  // ja aparece sentado sem esperar a volta da presenca
  if(!E.multi.presenca.some(function(p){
      return p.id===E.multi.meuId; }))
   E.multi.presenca.push({id:E.multi.meuId,nome:E.multi.meuNome,
    host:E.multi.host,voz:!!(E.voz&&E.voz.ligado),
    entrouEm:E.multi.entrouEm||0,sentado:true,assento:numero,
    sentadoEm:E.multi.sentadoEm,tamanhoSala:E.tamanhoSala,
    completarBots:E.completarBots});
  return;
 }
}
function alternarAssento(numero){
 if(E.modo!=='lobby'||!E.multi.conectado) return;
 if(E.multi.sentado&&E.multi.assento===numero){
  E.multi.sentado=false; E.multi.assento=0; E.multi.sentadoEm=0;
  E.multi.levantouManual=true;
 }else{
  var ocupado=E.multi.presenca.some(function(p){
   return p.id!==E.multi.meuId&&p.sentado&&p.assento===numero; });
  if(ocupado||numero>E.tamanhoSala) return;
  E.multi.sentado=true; E.multi.assento=numero;
  E.multi.sentadoEm=Date.now();
  E.multi.levantouManual=false;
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
    EMOJIS_JOGADOR[(p.assento-1)%10],false,p.assento);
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
 // anfitrião/solo aplica direto; convidado manda para o anfitrião
 if(E.multi.ativo&&!E.multi.host){
  var payload={tipo:tipo,de:E.multi.meuId};
  if(extra) for(var k in extra) payload[k]=extra[k];
  enviarMulti('acao',payload);
  return;
 }
 if(tipo==='escolha') escolherPalavra(E.multi.meuId,extra&&extra.idx);
 else if(tipo==='palpite') registrarPalpite(E.multi.meuId,extra&&extra.texto);
 else if(tipo==='dica') liberarDica(E.multi.meuId,extra&&extra.dica);
}
// ===== Voz entre jogadores da sala (WebRTC, igual ao Noé) =====
var STUN_VOZ=[{urls:'stun:stun.l.google.com:19302'},
 {urls:'stun:stun1.l.google.com:19302'}];
function textoBotaoMicrofone(){
 return E&&E.voz.ligado?'🔇 Desligar microfone':'🎙️ Ativar microfone';
}
function avisarVoz(texto){
 var aviso=document.getElementById('jdes-voz-aviso');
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
 var mic=document.getElementById('jdes-microfone-topo');
 if(!mic||!E) return;
 mic.textContent=E.voz.ligado?'🎙️':'🔇';
 mic.classList.toggle('jdes-mic-ligado',!!E.voz.ligado);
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
 var mic=document.getElementById('jdes-microfone-topo');
 if(mic) mic.classList.toggle('jdes-falando',
  !!E.voz.falando[E.multi.meuId]);
 document.querySelectorAll('[data-jdes-jogador]').forEach(function(elm){
  elm.classList.toggle('falando',
   !!E.voz.falando[elm.getAttribute('data-jdes-jogador')]);
 });
}


// ===== Tela =====
function linhaBotoes(caixa,botoes){
 var linha=el('div','jdes-linha-botoes');
 botoes.forEach(function(b){
  var botao=el('button',b.classe,b.icone?undefined:b.texto);
  if(b.icone) botao.innerHTML=b.icone+'<span></span>';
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
function atualizarBotaoMusicaDesenho(){
 var b=document.getElementById('jdes-musica-topo'); if(!b) return;
 var estado=null;
 try{ estado=window.RC_MIDIA?window.RC_MIDIA.estadoAtual():null; }catch(e){}
 b.textContent=estado&&estado.tocando?'⏸️':'🎵';
 b.style.opacity=estado?'1':'.55';
 b.title=estado?(estado.tocando?'Pausar o louvor':'Retomar o louvor'):
  'Nenhum louvor tocando';
}
function atualizarTituloTopo(){
 if(!E||!E.tituloJogo) return;
 var final=E.modo==='partida'&&E.publica&&E.publica.fase==='fim';
 if(final){
  E.tituloJogo.innerHTML=ICONE_TEMA_MESA;
  E.tituloJogo.appendChild(el('span','',TITULO));
 }else E.tituloJogo.textContent='🎨 '+TITULO;
}
function desenhar(){
 if(!E||!E.corpo) return;
 // David: "nao da pra desenhar" — palpite de bot/gente e
 // presenca chamavam desenhar() no meio do arrasto, o canvas
 // era trocado e o dedo perdia o traco (so ficava o pontinho).
 // Com o dedo na lousa, a tela espera soltar pra redesenhar.
 if(E.desenhandoAgora){ E.redesenharPendente=true;
  atualizarAcertaramAoVivo(); return; }
 if(E.tela) E.tela.classList.toggle('jdes-em-partida',
  E.modo==='partida'&&!!E.publica&&E.publica.fase!=='fim');
 atualizarTituloTopo();
 var corpo=E.corpo;
 var focoPalpite=document.activeElement&&
  document.activeElement.id==='jdes-palpite';
 var selPalpite=focoPalpite?
  [document.activeElement.selectionStart,
   document.activeElement.selectionEnd]:null;
 corpo.innerHTML='';
 atualizarBotaoMicrofone();
 atualizarBotaoMusicaDesenho();
 if(E.modo==='bloqueado') return desenharBloqueado(corpo);
 if(E.modo==='verificando'){
  var espera=el('div','jdes-cartao');
  espera.appendChild(el('h3','','🎨 '+TITULO));
  espera.appendChild(el('p','jdes-texto','Conferindo... 🙏'));
  corpo.appendChild(espera);
  return;
 }
 if(E.modo==='inicio') return desenharInicio(corpo);
 if(E.modo==='lobby') return desenharLobby(corpo);
 desenharPartida(corpo);
 if(focoPalpite){
  var campo=document.getElementById('jdes-palpite');
  if(campo){ try{ campo.focus({preventScroll:true});
   if(selPalpite) campo.setSelectionRange(selPalpite[0],selPalpite[1]);
  }catch(e){} }
 }
}
function desenharInicio(corpo){
 // Rede/canal nunca pode derrubar a tela: sem isso, um erro aqui
 // deixava o corpo vazio na primeira entrada.
 try{ garantirObservadoresSalas(); }catch(e){}
 try{ garantirDiretorioSalas(); }catch(e){}
 var cartao=el('div','jdes-cartao jdes-inicio jdes-inicio-limpo');
 var topoInicio=el('div','jdes-inicio-topo-limpo');
 var voltarInicio=el('button','jdes-inicio-btn');
 voltarInicio.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5L8 12l7 7"/></svg>';
 voltarInicio.type='button';
 voltarInicio.setAttribute('aria-label','Voltar');
 voltarInicio.onclick=function(){
  if(typeof sairDoJogo==='function') sairDoJogo();
  else fecharInterno(true); };
 var configInicio=el('button','jdes-inicio-btn');
 configInicio.textContent='⋮';
 configInicio.classList.add('jdes-menu-cristao-btn');
 configInicio.type='button';
 configInicio.setAttribute('aria-label',
  'Menu Cristão: microfone, louvor, regras e sair');
 configInicio.onclick=function(){ abrirMenu(); };
 topoInicio.append(voltarInicio,configInicio);
 cartao.appendChild(topoInicio);
 var arteTitulo=document.createElement('img');
 arteTitulo.className='jdes-arte-titulo';
 arteTitulo.src=ARTE_TITULO;
 arteTitulo.alt=TITULO;
 cartao.appendChild(arteTitulo);
 var tarjeta=el('div','jdes-tarjeta-jogadores');
 var tarjetaTexto=el('span');
 tarjetaTexto.innerHTML=ICONE_PESSOAS;
 tarjetaTexto.appendChild(document.createTextNode(
  '2 a 10 jogadores'));
 tarjeta.appendChild(tarjetaTexto);
 cartao.appendChild(tarjeta);
 // Explicacao/regras ficam nos tres pontinhos (⋮ > Regras):
 // aqui os botoes de sala vem logo no alto, sem rolar.
 if(E.avisoSala) cartao.appendChild(el('p','jdes-objetivo',E.avisoSala));
 var grade=el('div','jdes-salas-padrao');
 SALAS_PADRAO.forEach(function(sala){
  var botao=el('button','jdes-sala-padrao');
  botao.type='button';
  var iconeSala=el('span','jdes-sala-icone');
  iconeSala.innerHTML=sala.icone==='casa'?ICONE_CASA:ICONE_ESTRELA;
  botao.appendChild(iconeSala);
  var info=el('span','jdes-sala-info');
  info.appendChild(el('span','jdes-sala-nome',sala.nome));
  var dentro=el('span','jdes-sala-dentro',textoDentroSala(
   E.observadoresSalas&&E.observadoresSalas[sala.codigo]?
    E.observadoresSalas[sala.codigo].total:null));
  dentro.id='jdes-sala-padrao-'+sala.codigo+'-dentro';
  info.appendChild(dentro);
  botao.appendChild(info);
  var entrarSala=el('span','jdes-sala-entrar');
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
  classe:'jdes-azul jdes-btn-salas',id:'jdes-botao-salas',
  icone:ICONE_LUPA,
  fn:function(){
   E.mostrarSalasAbertas=!E.mostrarSalasAbertas;
   garantirDiretorioSalas();
   atualizarDiretorioSalas();
   desenhar();
  }},{
  texto:'Criar sala',classe:'jdes-verde jdes-btn-criar',
  icone:ICONE_MAIS,
  fn:function(){ E.criarSalaAberto=!E.criarSalaAberto;
   desenhar(); }}]);
 desenharPainelCriarSala(cartao);
 if(E.mostrarSalasAbertas){
  // Entrada padrao (David, 27/12): Pesquisar sala abre
  // lista + codigo + convidar + quantos jogadores.
  var painel=el('div','jdes-pesquisar-painel');
  var lista=el('div','jdes-salas-abertas');
  lista.id='jdes-salas-abertas';
  desenharListaSalasAbertas(lista);
  painel.appendChild(lista);
  desenharPainelSenhaSala(painel);
 if(E.callbacks.convidarAmigos) linhaBotoes(painel,[
  {texto:'Convidar amigos',classe:'jdes-azul',
   icone:ICONE_PESSOAS,
   fn:function(){ E.callbacks.convidarAmigos(); }}
 ]);
 painel.appendChild(el('p','jdes-bots-rotulo',
  'Jogar com bots — quantos?'));
 var chips=el('div','jdes-chips jdes-sala-tamanho');
 chips.style.gridTemplateColumns='repeat(5,48px)';
 [2,3,4,5,6,7,8,9,10].forEach(function(n){
  var chip=el('button','jdes-chip'+(E.totalSolo===n?' ativo':''),
   String(n));
  chip.type='button';
  chip.onclick=function(){ E.totalSolo=n; desenhar(); };
  chips.appendChild(chip);
 });
 painel.appendChild(chips);
  cartao.appendChild(painel);
 }
 linhaBotoes(cartao,[
  {texto:E.continuarPendente?'Continuar':
    E.salaEscolhida?'Entrar na sala':'Jogar',
   classe:'jdes-verde jdes-jogar-grande',
   icone:ICONE_JOGAR,
   fn:function(){
    if(E.continuarPendente) continuarSnapshotPendente();
    else if(E.salaEscolhida) entrarSalaEscolhida();
    else comecarPartidaSolo(); }}
 ]);
 // Baixar jogo (David, 27/12/2026): discreto, abaixo do
 // Jogar; botao compartilhado do index (cache offline).
 if(window.RC_BAIXAR_JOGO)
  cartao.appendChild(RC_BAIXAR_JOGO.criarBotao('desenho'));
 corpo.appendChild(cartao);
}
// Sala padrao (David, 27/12): voltar, slogan do jogo,
// configuracao e pilula da sala, igual nos jogos de mesa.
function sairSalaPadrao(){
 limparSnapshotSeMeu();
 E.salaEscolhida=null;
 if(E.callbacks.aoSairSala){ try{ E.callbacks.aoSairSala(); }catch(e){} }
 sairDaSala(); E.modo='inicio'; E.avisoSala=''; desenhar();
}
function desenharTopoSalaPadrao(corpo){
 var caixa=el('div','jdes-sala-padrao-wrap');
 var topo=el('div','jdes-sala-topo');
 // Sem voltar no lobby (David, 27/12/2026): ja tem Sair
 // no Menu Cristao, no canto superior direito.
 var nomeSalaTopo=E.multi.nomeSala?
  (E.multi.padrao?('Sala '+E.multi.nomeSala):E.multi.nomeSala):
  'Sua sala';
 var titulo=el('div','jdes-sala-titulo');
 titulo.appendChild(el('span','jdes-sala-slogan',TITULO));
 var nomeTopo=el('b');
 if(E.salaTrancada) nomeTopo.innerHTML=ICONE_CADEADO;
 nomeTopo.appendChild(document.createTextNode(nomeSalaTopo));
 titulo.appendChild(nomeTopo);
 var config=el('button','jdes-sala-btn');
 config.textContent='⋮';
 config.classList.add('jdes-menu-cristao-btn');
 config.type='button';
 config.setAttribute('aria-label',
  'Menu Cristão: microfone, louvor, regras e sair');
 config.onclick=function(){ abrirMenu(); };
 topo.append(titulo,config);
 caixa.appendChild(topo);
 corpo.appendChild(caixa);
}
function chatSalaPadrao(){
 if(!E.chatSala||E.chatSalaCodigo!==E.multi.codigo){
  E.chatSala=[]; E.chatSalaCodigo=E.multi.codigo;
  E.rascunhoChatSala=''; E.chatSalaAviso='';
 }
 return E.chatSala;
}
function ofensaChatSala(texto){
 if(typeof contemPalavrao==='function'){
  try{ return !!contemPalavrao(texto); }catch(e){}
 }
 var limpo=' '+String(texto||'').toLowerCase()
  .normalize('NFD').replace(/[\u0300-\u036f]/g,'')
  .replace(/[^a-z0-9]/g,'')+' ';
 return ['porra','caralho','merda','puta','foda',
  'buceta','cacete','babaca','otario','vagabunda',
  'piranha'].some(function(palavra){
   return limpo.indexOf(palavra)>=0; });
}
function receberChatSalaPadrao(p){
 if(!p||!p.id||p.de===E.multi.meuId) return;
 var presenca=E.multi.presenca.filter(function(x){
  return x.id===String(p.de); })[0];
 if(!presenca) return;
 var texto=String(p.texto||'').trim().slice(0,240);
 if(!texto||ofensaChatSala(texto)) return;
 var lista=chatSalaPadrao();
 if(lista.some(function(m){ return m.id===p.id; })) return;
 lista.push({id:String(p.id),de:String(p.de),
  nome:presenca.nome||'Jogador',texto:texto});
 if(lista.length>60) E.chatSala=lista.slice(-60);
 atualizarChatSalaPadrao();
}
function atualizarChatSalaPadrao(){
 var caixa=document.getElementById('jdes-chat-sala-msgs');
 if(!caixa||!E) return;
 caixa.innerHTML='';
 var msgs=chatSalaPadrao().slice(-8);
 if(!msgs.length) caixa.appendChild(el('div',
  'jdes-chat-sala-vazio',
  'Sem mensagens ainda.'));
 msgs.forEach(function(msg){
  var balao=el('div','jdes-chat-sala-msg'+
   (msg.de===E.multi.meuId?' minha':''));
  balao.appendChild(el('b','',primeiroNome(msg.nome)+': '));
  balao.appendChild(document.createTextNode(msg.texto));
  caixa.appendChild(balao);
 });
 caixa.scrollTop=caixa.scrollHeight;
 var aviso=document.getElementById('jdes-chat-sala-aviso');
 if(aviso) aviso.textContent=E.chatSalaAviso||'';
}
function desenharChatSalaPadrao(caixa){
 chatSalaPadrao();
 var cartao=el('div','jdes-chat-sala');
 /*limpo: chat da sala sem titulo*/
 var msgs=el('div','jdes-chat-sala-msgs');
 msgs.id='jdes-chat-sala-msgs';
 cartao.appendChild(msgs);
 var aviso=el('div','jdes-chat-sala-aviso');
 aviso.id='jdes-chat-sala-aviso';
 cartao.appendChild(aviso);
 var barra=el('div','jdes-chat-sala-barra');
 var campo=document.createElement('input');
 campo.id='jdes-chat-sala-campo'; campo.name='mensagem-sala';
 campo.type='text'; campo.maxLength=240;
 campo.placeholder='Escrever...';
 campo.setAttribute('autocomplete','off');
 campo.setAttribute('autocorrect','off');
 campo.setAttribute('spellcheck','false');
 campo.setAttribute('aria-autocomplete','none');
 campo.setAttribute('data-form-type','other');
 campo.setAttribute('enterkeyhint','send');
 campo.value=E.rascunhoChatSala||'';
 campo.oninput=function(){
  E.rascunhoChatSala=campo.value; };
 var enviar=el('button','jdes-chat-sala-enviar','➤');
 enviar.type='button';
 enviar.setAttribute('aria-label','Enviar mensagem');
 function mandar(){
  var texto=String(campo.value||'').trim().slice(0,240);
  if(!texto) return;
  if(ofensaChatSala(texto)){
   E.chatSalaAviso='Aqui é uma comunidade cristã: essa '+
    'mensagem tem palavra imprópria e não foi enviada. 🙏';
   atualizarChatSalaPadrao(); return;
  }
  E.chatSalaAviso='';
  var msg={id:E.multi.meuId+'-'+Date.now(),
   de:E.multi.meuId,texto:texto};
  chatSalaPadrao().push({id:msg.id,de:msg.de,
   nome:E.multi.meuNome||meuNome(),texto:texto});
  enviarMulti('chat-sala',msg);
  campo.value=''; E.rascunhoChatSala='';
  atualizarChatSalaPadrao();
 }
 enviar.onclick=mandar;
 campo.addEventListener('keydown',function(e){
  if(e.key==='Enter') mandar(); });
 // Sem microfone na caixa de texto (David, 27/12/2026):
 // ja tem no Menu Cristao, nao quebra o padrao aqui.
 barra.append(campo,enviar);
 cartao.appendChild(barra);
 caixa.appendChild(cartao);
 atualizarChatSalaPadrao();
}

function desenharAssentosLobby(corpo){
 // Clicar num lugar vazio senta,
 // clicar no seu levanta. Sala lotada: acompanha em tempo real.
 var mesa=el('div','jdes-mesa jdes-mesa-redonda');
 // Mesa padrao redonda (David, 27/12): painel quadrado
 // proporcional a tela, mesa de 54% no centro e lugares
 // em volta por angulo, de 2 a 10 sem sobrepor.
 for(var numero=1;numero<=E.tamanhoSala;numero++){
  (function(numero){
   var ocupante=E.multi.presenca.filter(function(p){
    return p.sentado&&p.assento===numero; })[0];
   var meu=!!(ocupante&&ocupante.id===E.multi.meuId);
   var fechado=numero>E.tamanhoSala;
   var botao=el('button','jdes-assento'+
    (ocupante?'':' vazio')+(meu?' meu':'')+
    (ocupante&&ocupante.host?' anfitriao':''));
   botao.type='button';
   botao.disabled=!E.multi.conectado||fechado||
    (!!ocupante&&!meu);
   botao.setAttribute('aria-label',ocupante?
    ('Assento '+numero+': '+ocupante.nome+
     (meu?' (você, toque para levantar)':'')):
    ('Assento '+numero+' vazio, toque para sentar'));
   var avatar=el('div','jdes-avatar');
   // Foto de perfil no meu assento da mesa, igual em todos
   // os jogos que sentam na mesa (David, 29/12/2026). A foto
   // dos outros nao trafega na presenca (data URI pesado):
   // fica a inicial dourada, como ja era.
   var fotoMesa='';
   if(meu){
    var uFoto=obterUsuario();
    fotoMesa=(uFoto&&uFoto.foto)||'';
    if(!fotoMesa&&typeof contaAtual==='function'){
     try{ var cFoto=contaAtual();
      fotoMesa=(cFoto&&cFoto.foto)||''; }catch(e){}
    }
   }
   if(fotoMesa&&/^data:image\//.test(fotoMesa)){
    var imgMesa=document.createElement('img');
    imgMesa.src=fotoMesa; imgMesa.alt='';
    avatar.appendChild(imgMesa);
   }else avatar.textContent=ocupante?
    String(ocupante.nome||'?').trim().charAt(0).toUpperCase():'+';
   botao.appendChild(avatar);
   botao.appendChild(el('div','jdes-nome',
    ocupante?primeiroNome(ocupante.nome):
    'sentar'));
   botao.dataset.assento=String(numero);
   botao.onclick=function(){ alternarAssento(numero); };
   var angulo=(-90+(numero-1)*360/Math.max(1,E.tamanhoSala))*Math.PI/180;
   botao.style.left=(50+41*Math.cos(angulo))+'%';
   botao.style.top=(50+41*Math.sin(angulo))+'%';
   mesa.appendChild(botao);
  })(numero);
 }
 var centro=el('div','jdes-centro-mesa');
  centro.innerHTML=ICONE_TEMA_MESA;
  centro.appendChild(el('span','','SALA'));
 mesa.appendChild(centro);
 corpo.appendChild(mesa);
}
function desenharLobby(corpo){
 desenharTopoSalaPadrao(corpo);
 desenharAssentosLobby(corpo);
 var caixa=el('div','jdes-sala-padrao-wrap jdes-sala-acoes');
 if(E.avisoSala)
  caixa.appendChild(el('p','jdes-sala-info',E.avisoSala));
 var sentados=sentadosDaSala();
 var lotada=!E.multi.sentado&&
  sentados.length>=E.tamanhoSala;
 caixa.appendChild(el('p','jdes-sala-info',
  sentados.length+' de '+E.tamanhoSala+' sentados'+
  (E.multi.presenca.length?'':' · conectando...')));
 if(lotada)
  caixa.appendChild(el('p','jdes-sala-info',
   'Sala lotada — aguardando um lugar.'));
 // Botao Levantar na sala (David, 29/12/2026): sentado,
 // levanta da mesa; em pe, o mesmo botao senta de novo no
 // primeiro lugar livre. Tocar no proprio assento tambem
 // levanta, como ja era.
 var levantar=el('button','jdes-levantar-btn',
  E.multi.sentado?'Levantar da mesa':'Sentar na mesa');
 levantar.type='button';
 levantar.disabled=!E.multi.conectado||
  (!E.multi.sentado&&lotada);
 levantar.onclick=function(){
  if(E.multi.sentado) alternarAssento(E.multi.assento);
  else{
   E.multi.levantouManual=false;
   sentarAutomatico(); desenhar();
  }
 };
 caixa.appendChild(levantar);
 var dupla=el('div','jdes-sala-dupla');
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
 caixa.appendChild(dupla);
 desenharTrancaLobby(dupla,caixa);
 var iniciar=el('button','jdes-iniciar-grande',
  E.multi.host?'Iniciar partida':
  (E.multi.hostId?'Aguardando o anfitrião...':
   'Procurando o anfitrião...'));
 iniciar.type='button';
 iniciar.disabled=!E.multi.host||!E.multi.conectado;
 iniciar.onclick=function(){ comecarPartidaSala(); };
 caixa.appendChild(iniciar);
 if(E.multi.host){
  var tamanho=el('div','jdes-sala-tamanho');
  tamanho.style.gridTemplateColumns='repeat(5,48px)';
  tamanho.appendChild(el('span','jdes-sala-tamanho-rotulo','Quantos jogadores'));
  [2,3,4,5,6,7,8,9,10].forEach(function(n){
   var chip=el('button','jdes-chip'+
    (E.tamanhoSala===n?' ativo':''),String(n));
   chip.type='button';
   chip.setAttribute('aria-label',n+' jogadores');
   chip.setAttribute('aria-pressed',
    E.tamanhoSala===n?'true':'false');
   chip.onclick=function(){
    if(!E.multi.host) return;
    var sentados=sentadosDaSala();
    var totalSentados=sentados.length+
     ((E.multi.sentado&&!sentados.some(function(x){
       return x.id===E.multi.meuId; }))?1:0);
    if(n<totalSentados){
     E.avisoSala='Tem '+totalSentados+' sentados: escolha '+
      totalSentados+' ou mais jogadores.';
     desenhar(); return;
    }
    E.avisoSala=''; E.tamanhoSala=n;
    realocarSeForaDaMesa(); enviarLobby(); desenhar(); };
   tamanho.appendChild(chip);
  });
  caixa.appendChild(tamanho);
 }
 bots.className='jdes-bots-btn'+(E.completarBots?' ativo':'');
 caixa.appendChild(bots);
 desenharChatSalaPadrao(caixa);
 /*limpo: sair pelo Menu Cristao do canto*/
 corpo.appendChild(caixa);
}

function avatarJogador(j,semEmoji){
 // Item 7 (David): no codigo so aparecia o emoji como
 // "fotinha" — foto de perfil nao vinha no callback nem na
 // presenca. A minha foto (conta local) aparece de verdade;
 // a dos outros nao trafega como data URI (pesado na
 // presenca/estado a cada segundo): fica o emoji do assento.
 var avatar=el('div','jdes-avatar');
 var foto='';
 if(j.id===E.multi.meuId){
  var u=obterUsuario();
  foto=(u&&u.foto)||'';
  if(!foto&&typeof contaAtual==='function'){
   try{ var c=contaAtual(); foto=(c&&c.foto)||''; }catch(e){}
  }
 }
 if(foto&&/^data:image\//.test(foto)){
  var img=document.createElement('img');
  img.src=foto; img.alt='';
  avatar.appendChild(img);
 }else avatar.textContent=semEmoji?
  String(primeiroNome(j.nome)||'?').trim().charAt(0).toUpperCase():j.emoji;
 avatar.title=j.nome+(j.id===E.multi.meuId?' (você)':'');
 return avatar;
}
function desenharJogadores(corpo,publica){
 var faixa=el('div','jdes-jogadores');
 // quem acertou fica em cima (primeiro), com ✅
 publica.jogadores.slice().sort(function(a,b){
  var aa=publica.acertaram&&publica.acertaram[a.id]!==undefined?0:1;
  var bb=publica.acertaram&&publica.acertaram[b.id]!==undefined?0:1;
  return aa-bb||(a.numero||99)-(b.numero||99);
 }).forEach(function(j){
  var caixa=el('div','jdes-jogador'+
   (j.id===publica.desenhistaId?' desenhando':'')+
   (publica.acertaram&&publica.acertaram[j.id]!==undefined?
    ' acertou':''));
  caixa.setAttribute('data-jdes-jogador',j.id);
  // So a fotinha (David, v1.72): sem nome, numero nem pontos
  // ocupando a tela da partida. Nome fica no title/aria.
  var avatar=avatarJogador(j);
  caixa.setAttribute('aria-label',avatar.title);
  if(publica.acertaram&&publica.acertaram[j.id]!==undefined)
   avatar.appendChild(el('span','jdes-acertou-check','✅'));
  caixa.appendChild(avatar);
  faixa.appendChild(caixa);
 });
 corpo.appendChild(faixa);
}
function preencherAcertaram(faixa,publica){
 faixa.innerHTML='';
 var acertaram=publica.jogadores.filter(function(j){
  return publica.acertaram&&publica.acertaram[j.id]!==undefined; });
 acertaram.forEach(function(j){
  var caixa=el('div','jdes-acertou-carinha');
  caixa.setAttribute('data-jdes-acertou',j.id);
  var avatar=avatarJogador(j);
  caixa.setAttribute('aria-label',avatar.title+' acertou');
  avatar.appendChild(el('span','jdes-acertou-check','\u2713'));
  caixa.appendChild(avatar);
  caixa.appendChild(el('span','jdes-acertou-nome',
   primeiroNome(j.nome)));
  faixa.appendChild(caixa);
 });
}
function desenharAcertaram(corpo,publica){
 // Etiquetas de quem ja acertou (fotinha + primeiro nome),
 // acima da lousa. O desenhista tambem ve quem acertou
 // (sem ver os chutes/comentarios).
 var faixa=el('div','jdes-acertaram');
 faixa.setAttribute('aria-label','Quem já acertou');
 preencherAcertaram(faixa,publica);
 corpo.appendChild(faixa);
}
function atualizarAcertaramAoVivo(){
 // Com o dedo na lousa a tela nao redesenha (senao o traco
 // cai), mas quem acertou aparece na hora: so a faixa de
 // etiquetas e refeita, sem tocar no canvas.
 if(!E||!E.publica||E.publica.fase!=='desenho') return;
 var faixa=document.querySelector('.jdes-partida .jdes-acertaram');
 if(faixa) preencherAcertaram(faixa,E.publica);
}
function desenharCanvas(){
 var canvas=document.getElementById('jdes-canvas');
 if(!canvas||!E.publica) return;
 var ctx=canvas.getContext&&canvas.getContext('2d');
 if(!ctx) return;
 ctx.fillStyle='#ffffff';
 ctx.fillRect(0,0,canvas.width,canvas.height);
 ctx.lineCap='round'; ctx.lineJoin='round';
 (E.publica.tracos||[]).forEach(function(traco){
  desenharTraco(ctx,traco);
 });
 if(E.tracoAtual) desenharTraco(ctx,E.tracoAtual);
}
function desenharTraco(ctx,traco){
 if(!traco.pontos||!traco.pontos.length) return;
 ctx.strokeStyle=traco.borracha?'#ffffff':(traco.cor||'#1a1a1a');
 ctx.lineWidth=traco.largura||6;
 ctx.beginPath();
 ctx.moveTo(traco.pontos[0][0],traco.pontos[0][1]);
 if(traco.pontos.length===1)
  ctx.lineTo(traco.pontos[0][0]+0.1,traco.pontos[0][1]+0.1);
 for(var i=1;i<traco.pontos.length;i++)
  ctx.lineTo(traco.pontos[i][0],traco.pontos[i][1]);
 ctx.stroke();
}
function ligarCanvas(canvas){
 // Desenho com o dedo sem a tela mover: um dedo so manda no traco,
 // pontos intermediarios (coalesced) entram todos, e so o segmento
 // novo e pintado (nada de redesenhar a lousa inteira a cada mexida).
 var desenhando=false, dedoId=null, ultimoEnvio=0, pontosPendentes=[];
 function posicao(ev){
  var r=canvas.getBoundingClientRect();
  var x=Math.round((ev.clientX-r.left)/r.width*1000);
  var y=Math.round((ev.clientY-r.top)/r.height*750);
  return [Math.max(0,Math.min(1000,x)),Math.max(0,Math.min(750,y))];
 }
 function pintarSegmento(de,para){
  var ctx=canvas.getContext&&canvas.getContext('2d');
  if(!ctx||!E.tracoAtual) return;
  ctx.lineCap='round'; ctx.lineJoin='round';
  ctx.strokeStyle=E.tracoAtual.borracha?'#ffffff':
   (E.tracoAtual.cor||'#1a1a1a');
  ctx.lineWidth=E.tracoAtual.largura||6;
  ctx.beginPath();
  ctx.moveTo(de[0],de[1]);
  ctx.lineTo(para[0]+(de[0]===para[0]?0.1:0),
   para[1]+(de[1]===para[1]?0.1:0));
  ctx.stroke();
 }
 function enviarPendentes(forcar){
  if(!E.tracoAtual||!pontosPendentes.length) return;
  var agora=Date.now();
  if(!forcar&&agora-ultimoEnvio<60) return;
  ultimoEnvio=agora;
  var lote={id:E.tracoAtual.id,cor:E.tracoAtual.cor,
   largura:E.tracoAtual.largura,borracha:E.tracoAtual.borracha,
   pontos:pontosPendentes};
  pontosPendentes=[];
  if(E.multi.ativo)
   enviarMulti('traco',{de:E.multi.meuId,traco:lote});
 }
 function acrescentar(ev){
  var pt=posicao(ev);
  var ultimo=E.tracoAtual.pontos[E.tracoAtual.pontos.length-1];
  var dx=pt[0]-ultimo[0], dy=pt[1]-ultimo[1];
  if(dx*dx+dy*dy<9) return;
  E.tracoAtual.pontos.push(pt);
  pontosPendentes.push(pt);
  pintarSegmento(ultimo,pt);
 }
 canvas.addEventListener('pointerdown',function(ev){
  if(!E||E.pausado||desenhando) return;
  ev.preventDefault();
  try{ canvas.setPointerCapture(ev.pointerId); }catch(e){}
  desenhando=true; dedoId=ev.pointerId;
  E.desenhandoAgora=true;
  ligarJanela();
  E.tracoAtual={id:'t'+Date.now().toString(36)+
    Math.random().toString(36).slice(2,7),
   cor:E.ferramenta.cor,largura:E.ferramenta.largura,
   borracha:E.ferramenta.borracha,pontos:[posicao(ev)]};
  pontosPendentes=[E.tracoAtual.pontos[0]];
  pintarSegmento(E.tracoAtual.pontos[0],E.tracoAtual.pontos[0]);
  enviarPendentes(true);
 });
 canvas.addEventListener('pointermove',function(ev){
  if(!desenhando||ev.pointerId!==dedoId||!E.tracoAtual) return;
  ev.preventDefault();
  var eventos=(ev.getCoalescedEvents&&ev.getCoalescedEvents())||[ev];
  if(!eventos.length) eventos=[ev];
  eventos.forEach(acrescentar);
  enviarPendentes(false);
 });
 function terminar(ev){
  if(!desenhando||(ev&&ev.pointerId!==undefined&&
   ev.pointerId!==dedoId)) return;
  desenhando=false; dedoId=null;
  // libera a tela ja: o redesenho pendente entra no fim
  desligarJanela();
  var tinhaPendente=E.redesenharPendente;
  E.desenhandoAgora=false; E.redesenharPendente=false;
  enviarPendentes(true);
  if(E.tracoAtual){
   if(E.multi.ativo&&!E.multi.host){
    if(E.publica){
     if(!E.publica.tracos) E.publica.tracos=[];
     E.publica.tracos.push(E.tracoAtual);
    }
   }else registrarTraco(E.multi.meuId,E.tracoAtual);
   E.tracoAtual=null;
   desenharCanvas();
   salvarSnapshot();
  }
  if(tinhaPendente) desenhar();
 }
 canvas.addEventListener('pointerup',terminar);
 canvas.addEventListener('pointercancel',terminar);
 canvas.addEventListener('lostpointercapture',terminar);
 // Reserva: se a captura do ponteiro cair no Android, o
 // arrasto continua ouvindo na janela ate soltar o dedo.
 // Ouvintes entram no pointerdown e saem no terminar, pra
 // nao acumular a cada redesenho da tela.
 function moverJanela(ev){
  if(desenhando&&ev.pointerId===dedoId&&
     ev.target!==canvas){
   ev.preventDefault();
   var eventos=(ev.getCoalescedEvents&&
    ev.getCoalescedEvents())||[ev];
   if(!eventos.length) eventos=[ev];
   eventos.forEach(acrescentar);
   enviarPendentes(false);
  }
 }
 function ligarJanela(){
  window.addEventListener('pointermove',moverJanela,
   {passive:false});
  window.addEventListener('pointerup',terminar);
  window.addEventListener('pointercancel',terminar);
 }
 function desligarJanela(){
  window.removeEventListener('pointermove',moverJanela);
  window.removeEventListener('pointerup',terminar);
  window.removeEventListener('pointercancel',terminar);
 }
 // Cinto e suspensorio: o gesto na lousa nunca rola nem da zoom.
 ['touchstart','touchmove'].forEach(function(tipo){
  canvas.addEventListener(tipo,function(ev){ ev.preventDefault(); },
   {passive:false});
 });
 canvas.addEventListener('contextmenu',function(ev){
  ev.preventDefault(); });
}
function desenharFerramentas(corpo){
 var caixa=el('div','jdes-ferramentas');
 var cores=el('div','jdes-cores');
 CORES.forEach(function(cor){
  var b=el('button','jdes-cor'+
   (!E.ferramenta.borracha&&E.ferramenta.cor===cor?' ativo':''));
  b.type='button'; b.style.background=cor;
  b.setAttribute('aria-label','Cor '+cor);
  b.onclick=function(){
   E.ferramenta.cor=cor; E.ferramenta.borracha=false; desenhar(); };
  cores.appendChild(b);
 });
 caixa.appendChild(cores);
 var pinceis=el('div','jdes-pinceis');
 LARGURAS.forEach(function(largura,i){
  var b=el('button','jdes-pincel'+
   (!E.ferramenta.borracha&&E.ferramenta.largura===largura?
    ' ativo':''),['Fino','Médio','Grosso','Bem grosso'][i]);
  b.type='button';
  b.onclick=function(){
   E.ferramenta.largura=largura; E.ferramenta.borracha=false;
   desenhar(); };
  pinceis.appendChild(b);
 });
 var acoes=el('div','jdes-acoes-lousa');
 var borracha=el('button','jdes-pincel'+
  (E.ferramenta.borracha?' ativo':''),'Borracha');
 borracha.type='button';
 borracha.onclick=function(){
  E.ferramenta.borracha=true;
  if(E.ferramenta.largura<16) E.ferramenta.largura=26;
  desenhar(); };
 acoes.appendChild(borracha);
 var desfazer=el('button','jdes-pincel','Desfazer');
 desfazer.type='button';
 desfazer.onclick=function(){
  if(E.multi.ativo&&!E.multi.host){
   enviarMulti('quadro',{de:E.multi.meuId,tipo:'desfazer'});
   if(E.publica) E.publica.tracos.pop();
  }else{
   desfazerTraco(E.multi.meuId);
   if(E.multi.ativo)
    enviarMulti('quadro',{de:E.multi.meuId,tipo:'desfazer'});
   publicarEstado(true);
  }
  desenharCanvas(); salvarSnapshot();
 };
 acoes.appendChild(desfazer);
 var limpar=el('button','jdes-pincel','Limpar');
 limpar.type='button';
 limpar.onclick=function(){
  if(E.multi.ativo&&!E.multi.host){
   enviarMulti('quadro',{de:E.multi.meuId,tipo:'limpar'});
   if(E.publica) E.publica.tracos=[];
  }else{
   limparTracos(E.multi.meuId);
   if(E.multi.ativo)
    enviarMulti('quadro',{de:E.multi.meuId,tipo:'limpar'});
   publicarEstado(true);
  }
  desenharCanvas(); salvarSnapshot();
 };
 acoes.appendChild(limpar);
 caixa.appendChild(pinceis);
 caixa.appendChild(acoes);
 corpo.appendChild(caixa);
}
function desenharChat(corpo,publica){
 var chat=el('div','jdes-chat');
 (publica.palpites||[]).slice(-16).forEach(function(d){
  var msg=el('div','jdes-msg'+
   (d.tipo==='acerto'?' acerto':d.tipo==='sistema'?' sistema':''));
  var nome=el('b','',primeiroNome(d.nome)+': ');
  msg.append(nome,document.createTextNode(d.texto));
  chat.appendChild(msg);
 });
 corpo.appendChild(chat);
 // Mensagem nova aparece sozinha (David, 29/12): rola pro fim
 // depois que a tela monta, sem precisar clicar no chat.
 var rolarFim=function(){ chat.scrollTop=chat.scrollHeight; };
 rolarFim();
 if(window.requestAnimationFrame)
  requestAnimationFrame(rolarFim);
 setTimeout(rolarFim,60);
 return chat;
}
function desenharPartida(corpo){
 var publica=E.publica;
 if(!publica){
  var espera=el('div','jdes-cartao');
  espera.appendChild(el('h3','','🎨 '+TITULO));
  espera.appendChild(el('p','jdes-texto','Entrando na partida... 🙏'));
  corpo.appendChild(espera);
  return;
 }
 var secao=el('div','jdes-partida jdes-partida-limpa'+
  (publica.desenhistaId===E.multi.meuId&&publica.fase==='desenho'?
   ' jdes-desenhando':''));
 corpo.appendChild(secao);
 corpo=secao;
 var eu=publica.jogadores.filter(function(j){
  return j.id===E.multi.meuId; })[0];
 var souDesenhista=publica.desenhistaId===E.multi.meuId;
 var desenhista=publica.jogadores.filter(function(j){
  return j.id===publica.desenhistaId; })[0];
 var jaAcertei=publica.acertaram&&
  publica.acertaram[E.multi.meuId]!==undefined;
 var cartao=el('div','jdes-cartao');
 if(publica.fase==='fim'){
  secao.className=''; // fim pode rolar (placar + avaliacao)
  desenharFim(corpo,publica);
  return;
 }
 var tagLinha=el('p','jdes-tag');
 tagLinha.appendChild(el('span','',
  'RODADA '+(publica.turno+1)+' DE '+publica.totalRodadas+
  (publica.categoria?' · '+publica.categoria.toUpperCase():'')));
 var tempo=el('span','','–'); tempo.id='jdes-tempo';
 tagLinha.appendChild(tempo);
 cartao.appendChild(tagLinha);
 if(publica.fase==='escolha'){
  cartao.appendChild(el('h3','',souDesenhista?
   '🎨 Sua vez de desenhar!':
   '🎨 '+(desenhista?desenhista.nome:'Alguém')+
    ' vai desenhar...'));
  if(souDesenhista&&E.segredo&&E.segredo.opcoes){
   cartao.appendChild(el('p','jdes-texto',
    'Escolha 1 objeto bíblico entre as 4 opções:'));
   var grade=el('div','jdes-opcoes');
   E.segredo.opcoes.forEach(function(idx){
    var b=el('button','jdes-opcao',PALAVRAS[idx][0]);
    b.type='button';
    b.onclick=function(){ acaoMinha('escolha',{idx:idx}); };
    grade.appendChild(b);
   });
   cartao.appendChild(grade);
  }else{
   cartao.appendChild(el('p','jdes-texto',
    'O desenhista está escolhendo 1 objeto bíblico entre 4 '+
    'opções. Prepare o palpite! 👀'));
  }
 }else if(publica.fase==='revelacao'){
  cartao.appendChild(el('h3','','✨ Era: '+publica.palavra));
  var dicaRev=el('p','jdes-dica jdes-dica-espaco',publica.dica?
   '📖 '+publica.dica.trecho+' — '+publica.dica.ref:'');
  cartao.appendChild(dicaRev);
  var nGanhos=publica.jogadores.filter(function(j){
   return publica.ganhosTurno&&publica.ganhosTurno[j.id]; }).length;
  cartao.appendChild(el('p','jdes-objetivo',nGanhos?
   '🎉 '+nGanhos+(nGanhos===1?' acertou':' acertaram')+'!':
   'Ninguém acertou desta vez. 🙏'));
 }else if(souDesenhista){
  // Palavra FIXA no topo durante toda a rodada (nao e aviso que
  // some): o desenhista sempre sabe o que tem que desenhar.
  var palavraDesenhar=(E.segredo&&E.segredo.palavra)||
   (E.partida&&E.partida.palavraIdx!==null&&
    E.partida.palavraIdx!==undefined?
    PALAVRAS[E.partida.palavraIdx][0]:'');
  if(!palavraDesenhar&&E.multi.ativo&&!E.multi.host&&
     E.pediuSegredoTurno!==publica.turno){
   // convidado desenhista sem o segredo (reconectou?): pede de novo
   E.pediuSegredoTurno=publica.turno;
   enviarMulti('acao',{tipo:'pedir-estado',de:E.multi.meuId});
  }
  var caixaPalavra=el('div','jdes-palavra-fixa');
  caixaPalavra.id='jdes-palavra-desenhar';
  caixaPalavra.appendChild(el('small','','🎨 DESENHE ESTA PALAVRA'));
  caixaPalavra.appendChild(document.createTextNode(
   palavraDesenhar?palavraDesenhar.toUpperCase():'...'));
  cartao.appendChild(caixaPalavra);
 }else{
  if(jaAcertei&&!souDesenhista)
   cartao.appendChild(el('span','jdes-objetivo',' ✅ Você acertou! 🎉'));
  var mascara=el('div','jdes-mascara',publica.mascara||'');
  mascara.id='jdes-mascara';
  if(publica.mascara) cartao.appendChild(mascara);
  // Espaco da dica sempre reservado: quando a dica chega, a
  // lousa nao encolhe nem a tela muda de tamanho (David).
  var dica=el('p','jdes-dica jdes-dica-espaco',publica.dica?
   '📖 '+publica.dica.trecho+' — '+publica.dica.ref:'');
  dica.id='jdes-dica-versiculo';
  cartao.appendChild(dica);
 }
 corpo.appendChild(cartao);
 if(publica.fase==='desenho'){
  var quem=el('div','jdes-partida-padrao');
  if(!souDesenhista){
   quem.appendChild(el('span','',
    (desenhista?desenhista.nome:'Alguém')+
     ' está desenhando'));
   corpo.appendChild(quem);
  }
 }
 // Quem acertou: fileira de carinhas com ✅ acima da lousa
 if(publica.fase==='desenho') desenharAcertaram(corpo,publica);
 else desenharJogadores(corpo,publica);
 // Lousa ao vivo
 var quadro=el('div','jdes-quadro');
 var canvas=document.createElement('canvas');
 canvas.id='jdes-canvas'; canvas.className='jdes-canvas';
 canvas.width=1000; canvas.height=750;
 canvas.setAttribute('aria-label',souDesenhista?
  'Quadro para desenhar':'Desenho ao vivo');
 quadro.appendChild(canvas);
 corpo.appendChild(quadro);
 desenharCanvas();
 if(publica.fase==='desenho'&&souDesenhista){
  ligarCanvas(canvas);
  // Desenhista NÃO vê comentários/palpites: no lugar deles
  // ficam as cores, ferramentas e botões de dica.
  desenharFerramentas(corpo);
  var dicas=el('div','jdes-linha-botoes');
  var bFormacao=el('button','jdes-azul',
   publica.dicaFormacao?'💡 Formação liberada ✓':
   '💡 Formação');
  bFormacao.type='button';
  bFormacao.disabled=!!publica.dicaFormacao;
  bFormacao.onclick=function(){
   acaoMinha('dica',{dica:'formacao'}); };
  var bVersiculo=el('button','jdes-amarelo',
   publica.dicaVersiculoLiberada?'📖 Versículo liberado ✓':
   '📖 Versículo');
  bVersiculo.type='button';
  bVersiculo.disabled=!!publica.dicaVersiculoLiberada;
  bVersiculo.onclick=function(){
   acaoMinha('dica',{dica:'versiculo'}); };
  dicas.append(bFormacao,bVersiculo);
  corpo.appendChild(dicas);
 }else{
  // Quem assiste: comentários embaixo + teclado para chutar
  var chat=desenharChat(corpo,publica);
  chat.scrollTop=chat.scrollHeight;
  if(publica.fase==='desenho'&&eu&&!jaAcertei){
   if(E.avisoPalpite)
    corpo.appendChild(el('p','jdes-objetivo',E.avisoPalpite));
   var form=el('div','jdes-palpite-linha');
   var campo=document.createElement('input');
   campo.id='jdes-palpite';
   campo.className='jdes-palpite';
   campo.maxLength=60;
   campo.placeholder='Seu palpite...';
   campo.name='palpite-jogo';
   campo.type='text';
   // Anti "senha salva" do Android/Chrome, o mais forte que a
   // pagina permite: atributos completos desde a criacao e campo
   // somente leitura ate o toque/foco (o gerenciador de senhas
   // nao oferece credencial em campo readonly; ao focar, libera
   // para digitar). Depois do primeiro toque na rodada, os
   // campos recriados nas atualizacoes ja nascem editaveis.
   campo.setAttribute('autocomplete','off');
   campo.setAttribute('autocorrect','off');
   campo.setAttribute('autocapitalize','none');
   campo.setAttribute('spellcheck','false');
   campo.setAttribute('aria-autocomplete','none');
   campo.setAttribute('data-form-type','other');
   campo.setAttribute('data-lpignore','true');
   campo.setAttribute('data-1p-ignore','true');
   campo.setAttribute('data-bwignore','true');
   campo.setAttribute('enterkeyhint','send');
   if(!E.palpiteTocou) campo.readOnly=true;
   function liberarChute(){
    E.palpiteTocou=true;
    if(campo.readOnly){
     setTimeout(function(){ campo.readOnly=false; },60);
    }
   }
   campo.addEventListener('pointerdown',liberarChute);
   campo.addEventListener('touchstart',liberarChute,{passive:true});
   campo.value=E.rascunhoPalpite||'';
   campo.oninput=function(){ E.rascunhoPalpite=campo.value; };
   campo.onfocus=function(){
    liberarChute();
    // teclado aberto: a lousa encolhe (CSS) e continua visivel
    if(E.corpo) E.corpo.classList.add('jdes-teclado-aberto');
   };
   campo.onblur=function(){
    // redesenho no meio da digitacao troca o campo e refoca:
    // so tira a classe se ninguem voltou pro palpite (sem pulo)
    setTimeout(function(){
     var atual=document.getElementById('jdes-palpite');
     if(E&&E.corpo&&document.activeElement!==atual)
      E.corpo.classList.remove('jdes-teclado-aberto');
    },120);
   };
   var enviar=el('button','jdes-verde','Chutar');
   enviar.type='button';
   function chutar(){
    var texto=(campo.value||'').trim();
    if(!texto) return;
    E.rascunhoPalpite=''; E.avisoPalpite='';
    acaoMinha('palpite',{texto:texto});
    if(E.multi.ativo&&!E.multi.host) desenhar();
   }
   enviar.onclick=chutar;
   campo.onkeydown=function(ev){
    if(ev.key==='Enter'){ ev.preventDefault(); chutar(); } };
   form.append(campo,enviar);
   corpo.appendChild(form);
  }
 }
 // David 27/12: sem Ativar microfone/Pausar embaixo da
 // partida — ja tem no Menu Cristao. O espaco fica pro
 // chat/palpites de quem assiste.
}
function desenharFim(corpo,publica){
 var ordenados=publica.jogadores.slice().sort(function(a,b){
  return (b.pontos||0)-(a.pontos||0)||
   (b.acertos||0)-(a.acertos||0); });
 var campeao=ordenados[0];
 var cartao=el('div','jdes-cartao jdes-fim');
 cartao.appendChild(el('p','jdes-tag','FIM DE JOGO'));
 var titulo=el('h3','jdes-titulo-final');
 titulo.appendChild(iconeFinal(ICONE_TROFEU));
 titulo.appendChild(el('span','',
  (campeao?primeiroNome(campeao.nome):'')+' venceu!'));
 cartao.appendChild(titulo);
 cartao.appendChild(el('p','jdes-texto',
  '“Escreve a visão, e torna-a bem legível sobre tábuas, '+
  'para que a possa ler quem passa correndo.” — '+FINAL_REF));
 var placar=el('div','jdes-placar');
 ordenados.forEach(function(j,i){
  var linha=el('div','jdes-placar-linha'+(i===0?' campeao':''));
  linha.appendChild(el('span','jdes-placar-pos',(i+1)+'º'));
  linha.appendChild(avatarJogador(j,true));
  var info=el('div','jdes-placar-info');
  var nome=el('div','jdes-placar-nome');
  nome.appendChild(nomeFinal(j));
  info.appendChild(nome);
  linha.appendChild(info);
  linha.appendChild(el('span','jdes-placar-pontos',
   (j.pontos||0)+' pts · '+(j.acertos||0)+' acertos'));
  placar.appendChild(linha);
 });
 cartao.appendChild(placar);
 var botoes=[];
 if(!E.multi.ativo||E.multi.host) botoes.push({
  texto:'Jogar de novo',icone:ICONE_REPETIR,classe:'jdes-verde',fn:function(){
   E.avaliacao.avaliados={};
   if(E.multi.ativo) comecarPartidaSala();
   else comecarPartidaSolo();
  }});
 // Sair do final em sala volta pra sala (David, 29/12/2026):
 // lobby da mesma sala, nunca aba Jogos. Sozinho com bots,
 // Sair fecha o jogo como antes.
 botoes.push(E.multi.ativo?
  {texto:'Voltar para a sala',classe:'jdes-preto',
   fn:function(){
    E.partida=null; E.publica=null; E.segredo=null;
    E.modo='lobby'; anunciarSalaAberta(); desenhar();
   }}:
  {texto:'Sair',classe:'jdes-preto',
   fn:function(){ sairDoJogo(); }});
 linhaBotoes(cartao,botoes);
 corpo.appendChild(cartao);
 desenharAvaliacaoFinal(corpo,publica);
}

// ===== Pause (cores padrão da Rede) =====
function caixaPainel(){
 fecharPainel();
 // Abrir o menu na intro tambem recentra (David, 27/12/2026):
 // o toque no pause pode fazer o navegador rolar de lado
 // depois do clique, entao confere de novo no proximo quadro.
 if(window.requestAnimationFrame)
  requestAnimationFrame(recentrarTelaJogo);
 var fundo=el('div','jdes-painel-fundo');
 fundo.id='jdes-painel';
 var caixa=el('div','jdes-caixa');
 fundo.appendChild(caixa);
 E.raiz.appendChild(fundo);
 if(window.visualViewport){ var vv=window.visualViewport;
  fundo.style.height=vv.height+'px';
  fundo.style.top=vv.offsetTop+'px'; fundo.style.bottom='auto'; }
 return caixa;
}
function recentrarTelaJogo(){
 // Intro, lobby e partida sempre centralizados (David,
 // 27/12/2026): sem rolagem horizontal residual no corpo/pagina
 // e a tela fixa nunca guarda deslocamento/largura da janela
 // visivel. Vale ao abrir e ao fechar o Menu Cristao/pause.
 if(E&&E.corpo) E.corpo.scrollLeft=0;
 document.querySelectorAll('.jdes-tela').forEach(function(t){
  t.style.left='0px'; t.style.width=''; t.style.right='0px';
 });
 if(document.documentElement) document.documentElement.scrollLeft=0;
 if(document.body) document.body.scrollLeft=0;
 if(window.scrollX) window.scrollTo(0,window.scrollY);
}
function fecharPainel(){
 recentrarTelaJogo();
 var painel=document.getElementById('jdes-painel');
 if(painel&&painel.parentNode)
  painel.parentNode.removeChild(painel);
}
function abrirRegras(){
 var caixa=caixaPainel();
 caixa.appendChild(el('p','jdes-tag',TITULO.toUpperCase()));
 caixa.appendChild(el('h3','','📖 Regras'));
 caixa.appendChild(el('p','jdes-regras-texto',
  'Tema bíblico: objetos da Bíblia! O desenhista escolhe 1 '+
  'palavra entre 4 opções e desenha em 1 minuto. Os outros '+
  'veem o desenho nascendo e adivinham no chat. O desenhista '+
  'pode liberar dicas clicando: a formação da palavra '+
  '(_ _ _ _ _ _) e parte do versículo onde o objeto aparece.'));
 caixa.appendChild(el('p','jdes-regras-texto',
  'De 2 a 10 jogadores, todos desenham uma vez — quem começa '+
  'é sorteado. Pontos: acertou em até 10s = 3 pontos, em até '+
  '20s = 2, acertou = 1, não acertou = 0. O desenhista ganha '+
  '1 ponto por pessoa que acertar.'));
 caixa.appendChild(el('p','jdes-regras-texto',
  'Entre numa sala e jogue com quem já está lá. Salas padrão '+
  'lotadas? Crie a sua sala: ela aparece na lista de salas '+
  'abertas e você também pode passar o código. Na sala dá '+
  'para conversar por microfone 🎙️'));
 caixa.appendChild(el('p','jdes-regras-texto',
  'Sem ninguém para jogar? Toque em Jogar. Em Pesquisar sala '+
  'dá para escolher quantos jogadores entram na partida.'));
 linhaBotoes(caixa,[{texto:'Fechar',classe:'jdes-azul',
  fn:function(){ fecharPainel(); }}]);
}
function abrirMenu(){
 // Menu Cristão (padrão escolhido pelo David, 27/12/2026):
 // painel azul-marinho sem colorido, itens alinhados com
 // ícone desenhado, só Continuar dourado em destaque.
 var caixa=caixaPainel();
 caixa.className+=' jdes-menu-padrao';
 caixa.appendChild(el('h3','','Menu'));
 caixa.appendChild(el('p','jdes-menu-sub',TITULO));
 var ICONES_MENU={
  continuar:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>',
  regras:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19a2 2 0 0 1 2-2h13"/></svg>',
  mic:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 19v3"/></svg>',
  louvor:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V6l10-2v11"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="15" r="2.5"/></svg>',
  salvar:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><path d="M17 21v-8H7v8M7 3v5h8"/></svg>',
  pausar:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14"/></svg>',
  baralho:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="13" height="15" rx="2"/><path d="M8 3h11a2 2 0 0 1 2 2v11"/></svg>',
  avise:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.5 2.9.7a2 2 0 0 1 1.6 2z"/></svg>',
  sair:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg>'
 };
 function item(icone,texto,tipo,fn){
  var b=el('button','jdes-menu-item'+(tipo?' '+tipo:''));
  b.type='button';
  b.innerHTML=ICONES_MENU[icone]||'';
  b.appendChild(el('span','',texto));
  b.onclick=fn; caixa.appendChild(b);
 }
 function textoMic(){ return textoBotaoMicrofone()
  .replace(/🎙️|🎤|🔇|🤐/g,'').trim(); }
 function textoLouvor(tocando){ return tocando?
  'Pausar o louvor':'Retomar o louvor'; }
 item('continuar','Continuar','destaque',function(){
  fecharPainel();
  if(E.pausado) continuarDoPause(); });
 item('regras','Regras','',function(){ abrirRegras(); });
 item('mic',textoMic(),'',function(){
  alternarMicrofone().then(function(){ if(E) abrirMenu(); });
 });
 var estadoMusica=null;
 try{ estadoMusica=window.RC_MIDIA?window.RC_MIDIA.estadoAtual():null; }
 catch(e){}
 item('louvor',textoLouvor(estadoMusica&&estadoMusica.tocando),'',function(){
   try{ if(window.RC_MIDIA) window.RC_MIDIA.alternarPausa(); }catch(e){}
   abrirMenu();
  });
 item('salvar','Salvar','',function(){
  salvarSnapshot(); salvarProgresso(obterProgresso());
  fecharPainel();
  if(E.pausado) continuarDoPause();
 });
 item('avise','Avise o criador','',function(){
  abrirAvisoCriador(); });
 item('sair','Sair','sair',function(){
  fecharPainel(); sairDoJogo(); });
 caixa.appendChild(el('p','jdes-menu-nota',
  (E.pausado?(E.multi.ativo?
   'A partida continua para os outros jogadores. ':
   'O tempo parou. Continue quando estiver pronto. '):'')+
  'O microfone só transmite para quem está na mesma sala. '+
  'O louvor pausa e continua daqui, sem sair do jogo.'));
}
function abrirPause(){
 // Pausar abre o proprio Menu Cristao (conjunto padrao, sem
 // painel duplicado nem botao Fechar repetindo o Continuar).
 if(!E||E.pausado){ if(E) abrirMenu(); return; }
 E.pausado=true;
 if(!E.multi.ativo&&E.partida)
  E.prazoCongelado=Math.max(0,E.partida.prazoFim-Date.now());
 abrirMenu();
}
function continuarDoPause(){
 if(!E) return;
 var congelado=E.prazoCongelado;
 E.pausado=false; E.prazoCongelado=null;
 if(!E.multi.ativo&&E.partida&&congelado!==null){
  var deslocamento=(Date.now()+congelado)-E.partida.prazoFim;
  E.partida.prazoFim=Date.now()+congelado;
  if(E.partida.inicioDesenho)
   E.partida.inicioDesenho+=deslocamento;
  E.partida.jogadores.forEach(function(j){
   if(j.botAcaoEm) j.botAcaoEm+=deslocamento;
   if(j.botPalpiteEm) j.botPalpiteEm+=deslocamento;
  });
 }
 desenhar();
}
function abrirAvisoCriador(){
 var caixa=caixaPainel();
 caixa.appendChild(el('h3','','📣 Avise o criador'));
 caixa.appendChild(el('p','jdes-texto',
  'Viu algo errado no jogo? Conte aqui que o criador lê. 🙏'));
 var campo=document.createElement('textarea');
 campo.className='jdes-texto-aviso';
 campo.maxLength=500;
 campo.placeholder='Ex.: a palavra tal está com versículo errado';
 caixa.appendChild(campo);
 linhaBotoes(caixa,[
  {texto:'Enviar aviso',classe:'jdes-vermelho',fn:function(){
    var texto=(campo.value||'').trim();
    if(!texto) return;
    caixa.innerHTML='';
    caixa.appendChild(el('h3','','📣 Avise o criador'));
    var retorno=el('p','jdes-texto','Enviando o aviso... 🙏');
    caixa.appendChild(retorno);
    enviarAvisoCriador(texto,function(ok){
     retorno.textContent=ok
      ?'Obrigado! O criador foi avisado. 🙏'
      :'Aviso guardado neste aparelho; sobe quando houver conexão. 🙏';
     linhaBotoes(caixa,[{texto:'Continuar',classe:'jdes-azul',
      fn:function(){ fecharPainel(); continuarDoPause(); }}]);
    });
   }},
  {texto:'Voltar',classe:'jdes-azul',fn:function(){
    abrirMenu(); }}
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
 if(E.ajustarAltura&&window.visualViewport){
  window.visualViewport.removeEventListener('resize',E.ajustarAltura);
  window.visualViewport.removeEventListener('scroll',E.ajustarAltura);
 }
 desligarVoltarOndeEstava();
 if(E.timer) clearInterval(E.timer);
 (E.timers||[]).forEach(function(t){ clearTimeout(t); });
 pararObservadoresSalas();
 pararDiretorioSalas();
 sairDaSala();
 E.desenhandoAgora=false;
 if(E.tela&&E.tela.parentNode)
  E.tela.parentNode.removeChild(E.tela);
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
 E.segredo=estado.segredo||null;
 // prazo novo para a fase restaurada
 var p=E.partida;
 var duracao=p.fase==='escolha'?TEMPO_ESCOLHA:
  p.fase==='revelacao'?TEMPO_REVELACAO:TEMPO_DESENHO;
 p.prazoFim=Date.now()+duracao*1000;
 if(p.fase==='desenho') p.inicioDesenho=Date.now();
 var desenhista=desenhistaAtual();
 if(desenhista&&desenhista.bot)
  desenhista.botAcaoEm=Date.now()+2500;
 p.jogadores.forEach(function(j,i){
  if(j.bot) j.botPalpiteEm=Date.now()+6000+i*4000; });
 if(p.fase==='desenho'&&desenhista&&desenhista.bot&&
    p.palavraIdx!==null&&p.palavraIdx!==undefined){
  p.botTracos=tracosDoBot(PALAVRAS[p.palavraIdx][4]);
  p.botTracoIndice=Math.min(p.botTracos.length,
   (p.tracos||[]).length);
 }
 E.modo='partida';
 E.pausado=true;
 E.prazoCongelado=duracao*1000;
 publicarEstado(true);
 desenhar();
 var caixa=caixaPainel();
 caixa.appendChild(el('h3','','🎨 Você voltou!'));
 caixa.appendChild(el('p','jdes-texto',
  'Sua partida estava pausada bem aqui. 🙏'));
 linhaBotoes(caixa,[
  {texto:'▶ Continuar',classe:'jdes-azul',fn:function(){
    fecharPainel(); continuarDoPause(); }},
  {texto:'🚪 Sair do jogo',classe:'jdes-preto',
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
function iniciarJogoDesenho(container,callbacks){
 fecharInterno();
 callbacks=callbacks||{};
 E={
  raiz:container,callbacks:callbacks,corpo:null,
  modo:'verificando',pausado:false,prazoCongelado:null,
  totalSolo:4,tamanhoSala:10,completarBots:true,
  partida:null,publica:null,publicaRecebidaEm:0,segredo:null,
  avisoSala:'',avisoPalpite:'',rascunhoPalpite:'',
  ferramenta:{cor:'#1a1a1a',largura:6,borracha:false},
  tracoAtual:null,progressoRegistrado:null,
  multi:{ativo:false,host:false,canal:null,codigo:null,
   padrao:false,nomeSala:null,meuId:'eu',meuNome:'Você',
   presenca:[],hostId:null,conectado:false,sentado:false,
   assento:0,sentadoEm:0,entrouEm:0,anunciada:false,
   ultimoAnuncioSala:0},
  voz:{ativa:false,stream:null,pares:{},falando:{},audioCtx:null},
  avaliacao:{estado:'desconhecido',bloqueadoAte:0,
   denuncias:0,avaliados:{},ultimaVerificacao:0},
  observadoresSalas:{},diretorio:null,
  mostrarSalasAbertas:false,timer:null,timers:[],timerEleicao:null
 };
 injetarCss();
 container.innerHTML='';
 var tela=el('div','jdes-tela');
 var topo=el('div','jdes-topo');
 var voltar=el('button','jdes-voltar');
 voltar.innerHTML='<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M15 5L8 12l7 7\"/></svg>';
 voltar.type='button';
 voltar.setAttribute('aria-label','Voltar');
 voltar.onclick=function(){ sairDoJogo(); };
 var titulo=el('div','jdes-titulo');
 var tituloJogo=el('span','jdes-titulo-jogo','🎨 '+TITULO);
 E.tituloJogo=tituloJogo;
 titulo.appendChild(tituloJogo);
 titulo.appendChild(el('span','jdes-subtitulo',
  'Objetos da Bíblia · 2 a 10 jogadores'));
 var menu=el('button','jdes-menu-btn jdes-menu-cristao-btn','⋮');
 menu.type='button'; menu.id='jdes-menu';
 menu.setAttribute('aria-label','Menu: regras, microfone, música, pausar e sair');
 menu.title='Menu';
 menu.onclick=function(){
  // Na partida o menu ja pausa (tempo congela no solo);
  // microfone e pausa moram no Menu Cristao.
  if(E.modo==='partida'&&E.publica&&E.publica.fase!=='fim')
   abrirPause();
  else abrirMenu();
 };
 topo.append(voltar,titulo,menu);
 var corpo=el('div','jdes-corpo');
 E.corpo=corpo;
 var avisoVoz=el('div','jdes-aviso-voz');
 avisoVoz.id='jdes-voz-aviso'; avisoVoz.style.display='none';
 E.tela=tela;
 tela.append(topo,corpo,avisoVoz);
 // Teclado aberto nao empurra a lousa pra fora: a tela do jogo
 // acompanha a altura visivel do aparelho (visualViewport).
 E.ajustarAltura=function(){
  if(!E||E.tela!==tela||!window.visualViewport) return;
  var vv=window.visualViewport;
  tela.style.height=vv.height+'px';
  tela.style.top=vv.offsetTop+'px';
  tela.style.bottom='auto';
  tela.style.left='0px';
  tela.style.width='';
  tela.style.right='0px';
  // pagina atras nao rola junto: sem efeito de levantar
  if(window.scrollY) window.scrollTo(0,0);
 };
 if(window.visualViewport){
  window.visualViewport.addEventListener('resize',E.ajustarAltura);
  window.visualViewport.addEventListener('scroll',E.ajustarAltura);
  E.ajustarAltura();
 }
 document.body.appendChild(tela);
 E.timer=setInterval(tick,250);
 ligarVoltarOndeEstava();
 verificarStatusAvaliacao();
 var snap=null;
 try{ snap=JSON.parse(localStorage.getItem(
  'rc_jogo_em_andamento')||'null'); }catch(e){}
 if(callbacks.salaPendente&&callbacks.salaPendente.codigo)
  E.salaEscolhida=callbacks.salaPendente;
 var convite=callbacks.salaConvite||null;
 if(convite){
  E.modo='inicio';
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
function fecharJogoDesenho(){
 // fechar por fora (trocar de aba etc.) mantém o snapshot para
 // voltar exatamente onde estava
 if(E) salvarSnapshot();
 fecharInterno();
}
window.iniciarJogoDesenho=iniciarJogoDesenho;
window.fecharJogoDesenho=fecharJogoDesenho;
window.JOGO_DESENHO_DADOS={
 id:JOGO_ID,titulo:TITULO,descricao:DESCRICAO,
 finalRef:FINAL_REF,palavras:PALAVRAS,
 tempoDesenho:TEMPO_DESENHO,pontosPorTempo:pontosPorTempo,
 normalizar:normalizar,tracosDoBot:tracosDoBot
};
})();
