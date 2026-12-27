// ===== Que Desenho É Esse? (jogo animado multiplayer) =====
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
var SALAS_PADRAO=[
 {codigo:'PADRAO1',nome:'Sala Belém',emoji:'⭐'},
 {codigo:'PADRAO2',nome:'Sala Nazaré',emoji:'🏠'},
 {codigo:'PADRAO3',nome:'Sala Jerusalém',emoji:'🕊️'},
 {codigo:'PADRAO4',nome:'Sala Betânia',emoji:'🌿'}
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
'.jdes-tela{position:fixed;inset:0;z-index:999;overflow:hidden;overscroll-behavior:none;touch-action:manipulation;display:flex;flex-direction:column;font-family:Poppins,Noto Color Emoji,Segoe UI Emoji,Apple Color Emoji,Arial,sans-serif;background:linear-gradient(180deg,#ffd98a 0%,#f5a94b 45%,#d97b2b 100%);color:#fff}',
'.jdes-tela button,.jdes-tela input,.jdes-tela textarea{font-family:inherit;font-weight:600;touch-action:manipulation}',
'.jdes-topo{display:flex;align-items:center;gap:8px;padding:10px 12px;flex:none}',
'.jdes-topo h2{margin:0;font-size:17px;flex:1;text-shadow:0 2px 6px rgba(90,45,0,.45);min-width:0}',
'.jdes-btn-redondo{width:46px;height:46px;flex:none;border-radius:50%;border:2px solid rgba(255,255,255,.7);background:rgba(255,255,255,.92);color:#5c3405;font-size:17px;cursor:pointer;line-height:1}',
'.jdes-btn-redondo.jdes-mic-ligado{background:#2e8a4f;color:#fff;border-color:#bff0cf}',
'.jdes-btn-redondo.jdes-falando{box-shadow:0 0 0 4px rgba(46,204,113,.85)}',
'.jdes-corpo{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;padding:4px 12px 16px;box-sizing:border-box;-webkit-overflow-scrolling:touch}',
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
'.jdes-tela .jdes-corpo .jdes-mesa-redonda{position:relative;width:min(94vw,440px);aspect-ratio:1;margin:14px auto 8px;border-radius:50%;background:radial-gradient(circle at 50% 42%,#d97b2b 0,#8a4b12 72%);border:6px solid #d4af37;box-shadow:inset 0 0 0 3px rgba(255,255,255,.35),inset 0 18px 34px rgba(0,0,0,.35),0 12px 28px rgba(0,0,0,.35);display:block}',
'.jdes-mesa-redonda .jdes-coluna-assentos{display:contents}',
'.jdes-tela .jdes-corpo .jdes-mesa-redonda .jdes-centro-mesa{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:36%;aspect-ratio:1;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(246,196,83,.65);display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:46px;line-height:1.1;color:#fff;min-width:0;padding:0}',
'.jdes-mesa-redonda .jdes-centro-mesa span{font-size:11px;font-weight:900;letter-spacing:3px;color:#ffd54f}',
'.jdes-tela .jdes-corpo .jdes-mesa-redonda .jdes-assento{position:absolute;transform:translate(-50%,-50%);width:82px;background:transparent;border:0;color:#fff;padding:2px;text-align:center;cursor:pointer;box-shadow:none}',
'.jdes-mesa-redonda .jdes-assento:disabled{opacity:1;cursor:default}',
'.jdes-mesa-redonda .jdes-avatar{width:58px;height:58px;font-size:28px;border:3px solid #fff;box-shadow:0 5px 14px rgba(0,0,0,.35)}',
'.jdes-mesa-redonda .jdes-assento.vazio .jdes-avatar{background:rgba(255,255,255,.16);border:2px dashed rgba(255,255,255,.85);color:#fff;font-size:30px;font-weight:900;box-shadow:none}',
'.jdes-mesa-redonda .jdes-assento.meu .jdes-avatar{border-color:#f6c453;box-shadow:0 0 0 3px rgba(246,196,83,.8)}',
'.jdes-mesa-redonda .jdes-nome{color:#fff;font-size:12.5px;font-weight:800;text-shadow:0 1px 5px rgba(0,0,0,.65);max-width:82px;margin:3px auto 0}',
'.jdes-assento-status{display:inline-block;margin-top:2px;border-radius:999px;padding:2px 10px;font-size:11px;font-weight:900;background:rgba(255,255,255,.88);color:#8a4b12}',
'.jdes-assento-status.pronto{background:#22b573;color:#fff}',
'.jdes-assento-status.fechado{background:rgba(0,0,0,.45);color:#fff}',
'.jdes-sala-acoes{max-width:620px;margin:8px auto;width:100%;box-sizing:border-box}',
'.jdes-sala-dupla{display:flex;gap:10px}',
'.jdes-sala-dupla button{flex:1;min-width:0;border:0;border-radius:14px;padding:15px 10px;background:rgba(255,255,255,.96);color:#8a4b12;font-size:15px;font-weight:900;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.22);overflow-wrap:break-word}',
'.jdes-sala-dupla button.ativo{background:#d9f2e3;box-shadow:inset 0 0 0 2px #22b573}',
'.jdes-sala-dupla button:disabled{opacity:.65;cursor:default}',
'.jdes-iniciar-grande{display:block;width:100%;border:0;border-radius:16px;padding:19px 14px;margin-top:12px;background:linear-gradient(180deg,#ffd54f,#f2a81d);color:#5c3405;font-size:20px;font-weight:900;cursor:pointer;box-shadow:0 8px 20px rgba(0,0,0,.3)}',
'.jdes-iniciar-grande:disabled{opacity:.65;cursor:default}',
'.jdes-chat-sala{background:rgba(255,255,255,.97);color:#173a5e;border-radius:18px;padding:13px 14px;margin-top:12px;box-shadow:0 8px 20px rgba(0,0,0,.28);box-sizing:border-box}',
'.jdes-chat-sala h4{margin:0 0 8px;font-size:15px;color:#8a4b12}',
'.jdes-chat-sala-msgs{display:flex;flex-direction:column;gap:6px;max-height:132px;overflow:auto;-webkit-overflow-scrolling:touch}',
'.jdes-chat-sala-msg{background:#eef4fb;border-radius:12px;padding:7px 11px;font-size:13.5px;line-height:1.4;overflow-wrap:break-word;align-self:flex-start;max-width:92%}',
'.jdes-chat-sala-msg.minha{background:#fff3cf;align-self:flex-end}',
'.jdes-chat-sala-msg b{color:#d97b2b}',
'.jdes-chat-sala-vazio{font-size:13px;font-weight:700;color:#5b6b7f;text-align:center;padding:4px}',
'.jdes-chat-sala-barra{display:flex;gap:8px;align-items:center;margin-top:10px}',
'.jdes-chat-sala-barra input{flex:1;min-width:0;box-sizing:border-box;border:1px solid #cfd9e6;border-radius:999px;padding:12px 15px;font-size:16px;outline:0}',
'.jdes-chat-sala-enviar{width:46px;height:46px;flex:none;border:0;border-radius:50%;background:#d97b2b;color:#fff;font-size:17px;font-weight:900;cursor:pointer}',
'.jdes-chat-sala-mic{width:46px;height:46px;flex:none;border:1px solid #cfd9e6;border-radius:50%;background:#fff;font-size:19px;cursor:pointer;line-height:1}',
'.jdes-chat-sala-aviso{font-size:12.5px;font-weight:800;color:#c92b3a;margin-top:7px}',
'.jdes-sala-info{text-align:center;font-size:13px;font-weight:800;margin:8px 4px 0;text-shadow:0 1px 5px rgba(0,0,0,.45)}',
'.jdes-sala-codigo{font-size:30px;font-weight:900;letter-spacing:6px;text-align:center;background:rgba(255,255,255,.94);color:#8a4b12;border:2px dashed #d4af37;border-radius:16px;padding:10px;margin:10px auto 0;max-width:320px}',
'.jdes-sala-tamanho{display:flex;gap:7px;flex-wrap:wrap;justify-content:center;margin-top:10px}',
'.jdes-sala-sair{display:block;margin:12px auto 2px;border:0;background:none;color:#fff;font-size:14px;font-weight:800;text-decoration:underline;cursor:pointer;padding:8px}',
'.jdes-mesa-redonda .jdes-assento[data-assento="1"]{left:16%;top:9%}',
'.jdes-mesa-redonda .jdes-assento[data-assento="2"]{left:11%;top:29%}',
'.jdes-mesa-redonda .jdes-assento[data-assento="3"]{left:10%;top:50%}',
'.jdes-mesa-redonda .jdes-assento[data-assento="4"]{left:11%;top:71%}',
'.jdes-mesa-redonda .jdes-assento[data-assento="5"]{left:16%;top:91%}',
'.jdes-mesa-redonda .jdes-assento[data-assento="6"]{left:84%;top:9%}',
'.jdes-mesa-redonda .jdes-assento[data-assento="7"]{left:89%;top:29%}',
'.jdes-mesa-redonda .jdes-assento[data-assento="8"]{left:90%;top:50%}',
'.jdes-mesa-redonda .jdes-assento[data-assento="9"]{left:89%;top:71%}',
'.jdes-mesa-redonda .jdes-assento[data-assento="10"]{left:84%;top:91%}',
'.jdes-tela .jdes-corpo .jdes-mesa-redonda .jdes-assento{width:70px}',
'.jdes-mesa-redonda .jdes-avatar{width:48px;height:48px;font-size:23px}',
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
'.jdes-bloqueio-tempo{font-size:clamp(34px,11vw,54px);font-weight:800;text-align:center;color:#c92b3a;margin:12px 0;font-variant-numeric:tabular-nums}',
'.jdes-motivo-chips{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}',
'.jdes-motivo-chips button{border:2px solid rgba(255,255,255,.45);background:rgba(255,255,255,.14);color:#fff;border-radius:999px;padding:8px 13px;font-size:14px;cursor:pointer}',
'.jdes-aviso-voz{position:absolute;left:50%;transform:translateX(-50%);bottom:14px;z-index:9;width:max-content;max-width:92vw;box-sizing:border-box;background:rgba(70,38,5,.95);color:#fff;border-radius:999px;padding:9px 16px;font-size:13.5px;font-weight:700;text-align:center;box-shadow:0 8px 22px rgba(0,0,0,.4)}',
'.jdes-painel{position:absolute;inset:0;z-index:8;display:flex;align-items:center;justify-content:center;background:rgba(60,32,2,.55);padding:16px;box-sizing:border-box}',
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
'.jdes-tela{height:100dvh}',
'.jdes-topo{padding:8px 10px 4px;gap:7px}.jdes-titulo{font-size:15px;line-height:1.15}.jdes-subtitulo{font-size:10.5px}',
'.jdes-voltar,.jdes-microfone-topo,.jdes-musica-topo,.jdes-pausar-topo{width:48px;height:48px;font-size:19px}',
'.jdes-voltar{font-size:28px}',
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
 '.jdes-menu-item{display:block;width:100%;text-align:left;border:0;border-radius:12px;padding:14px 16px;margin-top:9px;font-size:15px;font-weight:700;color:#fff;cursor:pointer;box-sizing:border-box}',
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
'.jdes-inicio-btn{width:44px;height:44px;border:0;border-radius:50%;background:rgba(255,255,255,.18);color:#fff;font-size:21px;font-weight:900;cursor:pointer;line-height:1}',
'.jdes-inicio-limpo .jdes-salas-padrao{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:14px 0 12px}',
'.jdes-inicio-limpo .jdes-sala-padrao{min-height:118px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;border-radius:20px;padding:14px 8px}',
'.jdes-inicio-limpo .jdes-pesquisar-painel{background:rgba(255,255,255,.97);color:#173a5e;border-radius:18px;padding:14px;margin-top:12px;box-sizing:border-box}',
'.jdes-inicio-limpo .jdes-jogar-grande{width:100%;padding:20px 16px;font-size:21px;border-radius:16px}',
'.jdes-sala-padrao-wrap{max-width:520px}',
'.jdes-tela .jdes-corpo .jdes-mesa-redonda{width:min(94vw,420px)}',
'.jdes-sala-info{text-align:center;margin:6px 0;font-size:13.5px;font-weight:800}',
'.jdes-sala-tamanho{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;margin:10px 0 2px}',
'.jdes-sala-tamanho-rotulo{width:100%;text-align:center;font-size:13.5px;font-weight:900}',
'.jdes-sala-dupla{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}',
'.jdes-sala-dupla button{padding:15px 8px;font-size:15.5px;border-radius:14px}',
'.jdes-iniciar-grande{position:sticky;bottom:8px;z-index:3}',
'.jdes-chat-sala{padding:10px 12px;margin-top:12px}',
'.jdes-chat-sala-msgs{max-height:96px}',
'.jdes-partida-limpa{width:min(100%,520px);margin-left:auto;margin-right:auto;box-sizing:border-box}',
'.jdes-partida-limpa .jdes-aviso{text-align:center;min-height:20px;margin:4px 0;font-weight:800}',
'.jdes-tela:has(.jdes-teclado-aberto) .jdes-topo{display:none}',
'.jdes-partida-limpa .jdes-quadro{flex:1 1 auto;min-height:0}',
'.jdes-partida-limpa .jdes-palpite-linha{position:static;flex:none}',
'.jdes-partida-limpa .jdes-chat{max-height:18dvh}'
];
function injetarCss(){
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
 caixa.appendChild(el('p','jdes-tag','DENUNCIAR JOGADOR'));
 caixa.appendChild(el('h3','','🚫 Denunciar '+jogador.nome));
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
 cartao.appendChild(el('h3','','⭐ Como foi jogar com cada um?'));
 cartao.appendChild(el('p','jdes-texto',
  'Dê 👍 para quem jogou bem ou 🚫 denuncie quem desrespeitou. '+
  'Um voto por pessoa nesta partida. Denúncia pede o motivo e '+
  'vai para a moderação e o criador avaliarem no painel; com 10 '+
  'denúncias de pessoas diferentes, o jogador fica 24 horas sem '+
  'poder jogar.'));
 if(E.avaliacao.estado==='carregando')
  cartao.appendChild(el('p','jdes-objetivo','Conferindo... 🙏'));
 else if(E.avaliacao.estado!=='pronto')
  cartao.appendChild(el('p','jdes-objetivo',
   '👍/🚫 ainda está sendo ligado pelo criador. Por enquanto '+
   'ninguém é denunciado nem bloqueado por aqui.'));
 if(E.avaliacao.aviso)
  cartao.appendChild(el('p','jdes-objetivo',E.avaliacao.aviso));
 if(E.avaliacao.erro)
  cartao.appendChild(el('p','jdes-objetivo',E.avaliacao.erro));
 var lista=el('div','jdes-avaliacao-lista');
 publica.jogadores.forEach(function(j){
  var linha=el('div','jdes-avaliacao-linha');
  linha.appendChild(el('div','jdes-avatar',j.emoji));
  var info=el('div','jdes-avaliacao-info');
  info.appendChild(el('div','jdes-avaliacao-nome',
   j.nome+(j.id===E.multi.meuId?' (você)':'')+(j.bot?' 🤖':'')));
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
   var like=el('button','jdes-like'+(voto==='like'?' escolhido':''),
    voto==='like'?'👍 Jogou bem ✓':'👍 Jogou bem');
   like.type='button';
   like.disabled=!!voto||enviando||E.avaliacao.estado!=='pronto'||
    !uuidValido(j.id);
   like.onclick=function(){ avaliarJogador(j,'like'); };
   var denunciar=el('button',
    'jdes-denunciar'+(voto==='denuncia'?' escolhido':''),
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
  texto:desenhista.nome+' está desenhando... Adivinhem!'});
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
   texto:desenhista.nome+' liberou a formação da palavra!'});
 }else if(tipo==='versiculo'){
  if(p.dicaVersiculo) return false;
  p.dicaVersiculo=true;
  p.palpites.push({id:'sistema',nome:'📖',tipo:'sistema',
   texto:desenhista.nome+' liberou a dica do versículo!'});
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
 var mascara=document.getElementById('jdes-mascara');
 if(mascara&&E.publica) mascara.textContent=E.publica.mascara||'';
 var dica=document.getElementById('jdes-dica-versiculo');
 if(dica&&E.publica&&E.publica.dica&&!dica.textContent)
  desenhar();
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
 if(total===null||total===undefined) return 'sala pública · entrar direto';
 if(total<=0) return 'ninguém dentro ainda';
 if(total>=10) return '10 de 10 dentro · lotada';
 return total+' de 10 dentro';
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
 if(botao) botao.textContent='🔍 Pesquisar sala'+
  (salas.length?' ('+salas.length+')':'')+
  (E.mostrarSalasAbertas?' ▴':' ▾');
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
  lista.appendChild(el('p','jdes-texto',
   'Nenhuma sala aberta agora. Crie a sua aqui embaixo e ela '+
   'aparece nesta lista para os outros entrarem. 🙏'));
  return;
 }
 salas.forEach(function(sala){
  var botao=el('button','jdes-sala-aberta');
  botao.type='button';
  var cresce=el('span','jdes-cresce');
  cresce.appendChild(el('b','','🚪 Sala de '+sala.anfitriao));
  cresce.appendChild(el('span','',
   sala.dentro+' de '+sala.tamanhoSala+' dentro · '+
   (sala.fase==='lobby'?'esperando jogadores':'jogando agora')));
  botao.appendChild(cresce);
  botao.appendChild(el('span','jdes-sala-entrar','Entrar'));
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
 // Sala padrão: ninguém é dono; a primeira pessoa vira anfitriã.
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
 var sessao=E, respondeu=false;
 canal.on('presence',{event:'sync'},function(){
  if(E===sessao&&E.multi.canal) atualizarPresenca();
 });
 canal.on('broadcast',{event:'estado'},function(msg){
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
 canal.on('broadcast',{event:'traco'},function(msg){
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
 canal.on('broadcast',{event:'quadro'},function(msg){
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
 canal.on('broadcast',{event:'aviso'},function(msg){
  var p=msg&&msg.payload;
  if(E!==sessao||!p||p.para!==E.multi.meuId) return;
  E.avisoPalpite=p.texto||'';
  desenhar();
 });
 canal.on('broadcast',{event:'segredo'},function(msg){
  var p=msg&&msg.payload;
  if(E!==sessao||!p||p.para!==E.multi.meuId) return;
  E.segredo=decodificarSegredo(p.dados);
  desenhar();
 });
 canal.on('broadcast',{event:'acao'},function(msg){
  if(E!==sessao||!E.multi.host) return;
  receberAcao(msg&&msg.payload);
 });
 canal.on('broadcast',{event:'lobby'},function(msg){
  var p=msg&&msg.payload;
  if(E!==sessao||E.multi.host||!p) return;
  if(p.de&&E.multi.hostId&&p.de!==E.multi.hostId) return;
  if(p.tamanhoSala) E.tamanhoSala=Math.max(2,Math.min(10,p.tamanhoSala));
  if(typeof p.completarBots==='boolean') E.completarBots=p.completarBots;
  if(E.modo==='lobby') desenhar();
 });
 canal.on('broadcast',{event:'chat-sala'},function(msg){
  if(E===sessao) receberChatSalaPadrao(msg&&msg.payload);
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
  return p.sentado&&p.assento>=1&&p.assento<=10;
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
  var botao=el('button',b.classe,b.texto); botao.type='button';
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
function desenhar(){
 if(!E||!E.corpo) return;
 if(E.tela) E.tela.classList.toggle('jdes-em-partida',
  E.modo==='partida'&&!!E.publica&&E.publica.fase!=='fim');
 var corpo=E.corpo;
 var focoPalpite=document.activeElement&&
  document.activeElement.id==='jdes-palpite';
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
  if(campo){ try{ campo.focus(); }catch(e){} }
 }
}
function desenharInicio(corpo){
 // Rede/canal nunca pode derrubar a tela: sem isso, um erro aqui
 // deixava o corpo vazio na primeira entrada.
 try{ garantirObservadoresSalas(); }catch(e){}
 try{ garantirDiretorioSalas(); }catch(e){}
 var cartao=el('div','jdes-cartao jdes-inicio jdes-inicio-limpo');
 var topoInicio=el('div','jdes-inicio-topo-limpo');
 var voltarInicio=el('button','jdes-inicio-btn','‹');
 voltarInicio.type='button';
 voltarInicio.setAttribute('aria-label','Voltar');
 voltarInicio.onclick=function(){
  if(typeof sairDoJogo==='function') sairDoJogo();
  else fecharInterno(true); };
 var configInicio=el('button','jdes-inicio-btn','⚙️');
 configInicio.type='button';
 configInicio.setAttribute('aria-label',
  'Configuração: microfone, louvor, regras e sair');
 configInicio.onclick=function(){ abrirMenu(); };
 topoInicio.append(voltarInicio,configInicio);
 cartao.appendChild(topoInicio);
 cartao.appendChild(el('h3','','🎨 '+TITULO));
 cartao.appendChild(el('p','jdes-slogan',SLOGAN));
 // Explicacao/regras ficam nos tres pontinhos (⋮ > Regras):
 // aqui os botoes de sala vem logo no alto, sem rolar.
 if(E.avisoSala) cartao.appendChild(el('p','jdes-objetivo',E.avisoSala));
 var grade=el('div','jdes-salas-padrao');
 SALAS_PADRAO.forEach(function(sala){
  var botao=el('button','jdes-sala-padrao');
  botao.type='button';
  botao.appendChild(el('span','jdes-sala-emoji',sala.emoji));
  var info=el('span','jdes-sala-info');
  info.appendChild(el('span','jdes-sala-nome',sala.nome));
  var dentro=el('span','jdes-sala-dentro',textoDentroSala(
   E.observadoresSalas&&E.observadoresSalas[sala.codigo]?
    E.observadoresSalas[sala.codigo].total:null));
  dentro.id='jdes-sala-padrao-'+sala.codigo+'-dentro';
  info.appendChild(dentro);
  botao.appendChild(info);
  botao.appendChild(el('span','jdes-sala-entrar','Entrar'));
  botao.onclick=function(){ entrarNaSala(sala.codigo,false); };
  grade.appendChild(botao);
 });
 cartao.appendChild(grade);
 var totalAbertas=(E.diretorio&&E.diretorio.salas.length)||0;
 linhaBotoes(cartao,[{
  texto:'🔍 Pesquisar sala'+
   (totalAbertas?' ('+totalAbertas+')':'')+
   (E.mostrarSalasAbertas?' ▴':' ▾'),
  classe:'jdes-azul',id:'jdes-botao-salas',
  fn:function(){
   E.mostrarSalasAbertas=!E.mostrarSalasAbertas;
   garantirDiretorioSalas();
   atualizarDiretorioSalas();
   desenhar();
  }},{
  texto:'➕ Criar sala',classe:'jdes-verde',
  fn:function(){ entrarNaSala(gerarCodigoSala(),true); }}]);
 if(E.mostrarSalasAbertas){
  // Entrada padrao (David, 27/12): Pesquisar sala abre
  // lista + codigo + convidar + quantos jogadores.
  var painel=el('div','jdes-pesquisar-painel');
  var lista=el('div','jdes-salas-abertas');
  lista.id='jdes-salas-abertas';
  desenharListaSalasAbertas(lista);
  painel.appendChild(lista);
 var entrada=document.createElement('input');
 entrada.className='jdes-entrada-codigo';
 entrada.id='jdes-codigo-entrada';
 entrada.maxLength=5; entrada.placeholder='CÓDIGO';
 entrada.setAttribute('autocapitalize','characters');
 entrada.setAttribute('autocomplete','off');
 var linhaCodigo=el('div','jdes-codigo-linha');
 linhaCodigo.appendChild(entrada);
 var bCodigo=el('button','jdes-amarelo','Entrar com código');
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
  {texto:'👥 Convidar amigos',classe:'jdes-azul',
   fn:function(){ E.callbacks.convidarAmigos(); }}
 ]);
 painel.appendChild(el('p','jdes-bots-rotulo',
  'Jogar com bots — quantos?'));
 var chips=el('div','jdes-chips');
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
  {texto:'▶ Jogar',classe:'jdes-verde jdes-jogar-grande',
   fn:function(){ comecarPartidaSolo(); }}
 ]);
 corpo.appendChild(cartao);
}
// Sala padrao (David, 27/12): voltar, slogan do jogo,
// configuracao e pilula da sala, igual nos jogos de mesa.
function sairSalaPadrao(){
 limparSnapshotSeMeu();
 sairDaSala(); E.modo='inicio'; E.avisoSala=''; desenhar();
}
function desenharTopoSalaPadrao(corpo){
 var caixa=el('div','jdes-sala-padrao-wrap');
 var topo=el('div','jdes-sala-topo');
 var voltar=el('button','jdes-sala-btn','‹');
 voltar.type='button';
 voltar.setAttribute('aria-label','Voltar, sair da sala');
 voltar.onclick=function(){ sairSalaPadrao(); };
 var titulo=el('div','jdes-sala-titulo');
 titulo.appendChild(el('b','',TITULO));
 titulo.appendChild(el('span','jdes-sala-slogan',SLOGAN));
 var config=el('button','jdes-sala-btn','⚙️');
 config.type='button';
 config.setAttribute('aria-label',
  'Configuração: microfone, louvor, regras e sair');
 config.onclick=function(){ abrirMenu(); };
 topo.append(voltar,titulo,config);
 caixa.appendChild(topo);
 var nome=E.multi.nomeSala||
  (E.multi.codigo?('Sala '+E.multi.codigo):'Sua sala');
 var pilula=el('div','jdes-sala-pill');
 pilula.appendChild(el('span','',
  '👥 '+nome+' · aguardando a galera'));
 caixa.appendChild(pilula);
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
  balao.appendChild(el('b','',msg.nome+': '));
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
 var mic=el('button','jdes-chat-sala-mic',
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
 // 5 assentos de cada lado (máximo 10); clicar num vazio senta,
 // clicar no seu levanta. Sala lotada: acompanha em tempo real.
 var mesa=el('div','jdes-mesa jdes-mesa-redonda');
 var esquerda=el('div','jdes-coluna-assentos');
 var direita=el('div','jdes-coluna-assentos');
 for(var numero=1;numero<=10;numero++){
  (function(numero){
   var ocupante=E.multi.presenca.filter(function(p){
    return p.sentado&&p.assento===numero; })[0];
   var meu=!!(ocupante&&ocupante.id===E.multi.meuId);
   var fechado=numero>E.tamanhoSala;
   var botao=el('button','jdes-assento'+
    (ocupante?'':' vazio')+(meu?' meu':''));
   botao.type='button';
   botao.disabled=!E.multi.conectado||fechado||
    (!!ocupante&&!meu);
   botao.setAttribute('aria-label',ocupante?
    ('Assento '+numero+': '+ocupante.nome+
     (meu?' (você, toque para levantar)':'')):
    ('Assento '+numero+' vazio, toque para sentar'));
   var avatar=el('div','jdes-avatar',
    ocupante?EMOJIS_JOGADOR[(numero-1)%10]:(fechado?'🔒':'+'));
   avatar.appendChild(el('span','jdes-num',String(numero)));
   botao.appendChild(avatar);
   botao.appendChild(el('div','jdes-nome',
    ocupante?ocupante.nome+(meu?' (você)':'')+
     (ocupante.host?' 👑':'')+(ocupante.voz?' 🎙️':''):
    fechado?'fechado':'aguardando'));
   botao.dataset.assento=String(numero);
   botao.appendChild(el('span','jdes-assento-status'+
    (ocupante?' pronto':fechado?' fechado':''),
    ocupante?'✓ pronto':fechado?'fechado':'+ sentar'));
   botao.onclick=function(){ alternarAssento(numero); };
   (numero<=5?esquerda:direita).appendChild(botao);
  })(numero);
 }
 var centro=el('div','jdes-centro-mesa');
 centro.appendChild(document.createTextNode('🎨'));
 centro.appendChild(el('span','','SALA'));
 mesa.append(esquerda,centro,direita);
 corpo.appendChild(mesa);
}
function desenharLobby(corpo){
 desenharTopoSalaPadrao(corpo);
 desenharAssentosLobby(corpo);
 var caixa=el('div','jdes-sala-padrao-wrap jdes-sala-acoes');
 if(E.avisoSala)
  caixa.appendChild(el('p','jdes-sala-info',E.avisoSala));
 if(!E.multi.padrao&&E.multi.codigo){
  caixa.appendChild(el('p','jdes-sala-info',
   'Código da sala:'));
  caixa.appendChild(el('div','jdes-sala-codigo',
   E.multi.codigo));
 }
 var sentados=sentadosDaSala();
 var lotada=!E.multi.sentado&&
  sentados.length>=E.tamanhoSala;
 caixa.appendChild(el('p','jdes-sala-info',
  sentados.length+' de '+E.tamanhoSala+' sentados'+
  (E.multi.presenca.length?'':' · conectando...')));
 if(lotada)
  caixa.appendChild(el('p','jdes-sala-info',
   'Sala lotada — aguardando um lugar.'));
 /*limpo: o lugar vazio ja diz + sentar*/
 if(E.multi.host){
  var tamanho=el('div','jdes-sala-tamanho');
  tamanho.appendChild(el('span','jdes-sala-tamanho-rotulo','Quantos participantes?'));
  [2,3,4,5,6,7,8,9,10].forEach(function(n){
   var chip=el('button','jdes-chip'+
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
 var dupla=el('div','jdes-sala-dupla');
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
 var iniciar=el('button','jdes-iniciar-grande',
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
  var avatar=el('div','jdes-avatar',j.emoji);
  avatar.title=j.nome+(j.id===E.multi.meuId?' (você)':'');
  caixa.setAttribute('aria-label',avatar.title);
  if(publica.acertaram&&publica.acertaram[j.id]!==undefined)
   avatar.appendChild(el('span','jdes-acertou-check','✅'));
  caixa.appendChild(avatar);
  faixa.appendChild(caixa);
 });
 corpo.appendChild(faixa);
}
function desenharAcertaram(corpo,publica){
 // Fileira de carinhas de quem ja acertou, acima da lousa,
 // com o check junto da carinha. O desenhista tambem ve as
 // carinhas (sem ver os chutes/comentarios).
 var acertaram=publica.jogadores.filter(function(j){
  return publica.acertaram&&publica.acertaram[j.id]!==undefined; });
 var faixa=el('div','jdes-acertaram');
 faixa.setAttribute('aria-label','Quem já acertou');
 acertaram.forEach(function(j){
  var caixa=el('div','jdes-acertou-carinha');
  caixa.setAttribute('data-jdes-acertou',j.id);
  var avatar=el('div','jdes-avatar',j.emoji);
  avatar.title=j.nome+(j.id===E.multi.meuId?' (você)':'');
  caixa.setAttribute('aria-label',avatar.title+' acertou');
  avatar.appendChild(el('span','jdes-acertou-check','✅'));
  caixa.appendChild(avatar);
  faixa.appendChild(caixa);
 });
 corpo.appendChild(faixa);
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
 }
 canvas.addEventListener('pointerup',terminar);
 canvas.addEventListener('pointercancel',terminar);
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
 var borracha=el('button','jdes-pincel'+
  (E.ferramenta.borracha?' ativo':''),'Borracha');
 borracha.type='button';
 borracha.onclick=function(){
  E.ferramenta.borracha=true;
  if(E.ferramenta.largura<16) E.ferramenta.largura=26;
  desenhar(); };
 pinceis.appendChild(borracha);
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
 pinceis.appendChild(desfazer);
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
 pinceis.appendChild(limpar);
 caixa.appendChild(pinceis);
 corpo.appendChild(caixa);
}
function desenharChat(corpo,publica){
 var chat=el('div','jdes-chat');
 (publica.palpites||[]).slice(-16).forEach(function(d){
  var msg=el('div','jdes-msg'+
   (d.tipo==='acerto'?' acerto':d.tipo==='sistema'?' sistema':''));
  var nome=el('b','',d.nome+': ');
  msg.append(nome,document.createTextNode(d.texto));
  chat.appendChild(msg);
 });
 corpo.appendChild(chat);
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
 cartao.appendChild(el('p','jdes-tag',
  'RODADA '+(publica.turno+1)+' DE '+publica.totalRodadas+
  (publica.categoria?' · '+publica.categoria.toUpperCase():'')+
  ' · ⏱️ '));
 var tempo=el('span','','–'); tempo.id='jdes-tempo';
 cartao.querySelector('.jdes-tag').appendChild(tempo);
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
  quem.appendChild(el('span','',souDesenhista?
   'Você está desenhando':
   (desenhista?desenhista.nome:'Alguém')+
    ' está desenhando'));
  corpo.appendChild(quem);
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
    if(E.corpo) E.corpo.classList.remove('jdes-teclado-aberto');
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
 if(!(publica.fase==='desenho'&&souDesenhista))
  linhaBotoes(corpo,[
   {texto:textoBotaoMicrofone(),classe:'jdes-azul',
    fn:function(){ alternarMicrofone(); }},
   {texto:'⏸️ Pausar',classe:'jdes-preto',
    fn:function(){ abrirPause(); }}
  ]);
}
function desenharFim(corpo,publica){
 var ordenados=publica.jogadores.slice().sort(function(a,b){
  return (b.pontos||0)-(a.pontos||0)||
   (b.acertos||0)-(a.acertos||0); });
 var campeao=ordenados[0];
 var cartao=el('div','jdes-cartao jdes-fim');
 cartao.appendChild(el('p','jdes-tag','FIM DE JOGO'));
 cartao.appendChild(el('h3','','🏆 '+
  (campeao?campeao.nome:'')+' venceu!'));
 cartao.appendChild(el('p','jdes-texto',
  '“Escreve a visão, e torna-a bem legível sobre tábuas, '+
  'para que a possa ler quem passa correndo.” — '+FINAL_REF));
 var placar=el('div','jdes-placar');
 ordenados.forEach(function(j,i){
  var linha=el('div','jdes-placar-linha'+(i===0?' campeao':''));
  linha.appendChild(el('span','jdes-posicao',(i+1)+'º'));
  linha.appendChild(el('span','',j.emoji+' '+j.nome+
   (j.id===E.multi.meuId?' (você)':'')+(j.bot?' 🤖':'')));
  linha.appendChild(el('span','jdes-placar-pontos',
   (j.pontos||0)+' pts · '+(j.acertos||0)+' acertos'));
  placar.appendChild(linha);
 });
 cartao.appendChild(placar);
 var botoes=[];
 if(!E.multi.ativo||E.multi.host) botoes.push({
  texto:'🔄 Jogar de novo',classe:'jdes-verde',fn:function(){
   E.avaliacao.avaliados={};
   if(E.multi.ativo) comecarPartidaSala();
   else comecarPartidaSolo();
  }});
 botoes.push({texto:'Sair',classe:'jdes-preto',
  fn:function(){ sairDoJogo(); }});
 linhaBotoes(cartao,botoes);
 corpo.appendChild(cartao);
 desenharAvaliacaoFinal(corpo,publica);
}

// ===== Pause (cores padrão da Rede) =====
function caixaPainel(){
 fecharPainel();
 var fundo=el('div','jdes-painel-fundo');
 fundo.id='jdes-painel';
 var caixa=el('div','jdes-painel');
 fundo.appendChild(caixa);
 E.raiz.appendChild(fundo);
 return caixa;
}
function fecharPainel(){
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
 // Tres pontinhos: regras, microfone, musica, pausar e sair.
 var caixa=caixaPainel();
 caixa.appendChild(el('h3','','⋮ Menu'));
 function item(texto,classe,fn){
  var b=el('button','jdes-menu-item '+classe,texto);
  b.type='button'; b.onclick=fn; caixa.appendChild(b);
 }
 item('📖 Regras','jdes-azul',function(){ abrirRegras(); });
 item(textoBotaoMicrofone(),'jdes-cinza',function(){
  alternarMicrofone().then(function(){ if(E) abrirMenu(); });
 });
 var estadoMusica=null;
 try{ estadoMusica=window.RC_MIDIA?window.RC_MIDIA.estadoAtual():null; }
 catch(e){}
 item(estadoMusica&&estadoMusica.tocando?
   '⏸️ Pausar o louvor':'🎵 Retomar o louvor','jdes-azul',function(){
   try{ if(window.RC_MIDIA) window.RC_MIDIA.alternarPausa(); }catch(e){}
   abrirMenu();
  });
 item('❚❚ Pausar','jdes-amarelo',function(){ abrirPause(); });
 item('🚪 Sair do jogo','jdes-preto',function(){
  fecharPainel(); sairDoJogo(); });
 item('Fechar menu','jdes-cinza',function(){ fecharPainel(); });
}
function abrirPause(){
 if(!E||E.pausado) return;
 E.pausado=true;
 if(!E.multi.ativo&&E.partida)
  E.prazoCongelado=Math.max(0,E.partida.prazoFim-Date.now());
 var caixa=caixaPainel();
 caixa.appendChild(el('h3','','⏸️ Pausado'));
 caixa.appendChild(el('p','jdes-texto',E.multi.ativo?
  'A partida continua para os outros jogadores.':
  'O tempo parou. Continue quando estiver pronto. 🙏'));
 linhaBotoes(caixa,[
  {texto:'▶ Continuar',classe:'jdes-azul',fn:function(){
    fecharPainel(); continuarDoPause(); }},
  {texto:textoBotaoMicrofone(),classe:'jdes-azul',
   fn:function(){ alternarMicrofone(); abrirPauseDeNovo(); }},
  {texto:'💾 Salvar',classe:'jdes-amarelo',fn:function(){
    salvarSnapshot();
    var p=obterProgresso();
    salvarProgresso(p);
    fecharPainel(); continuarDoPause();
   }},
  {texto:'📣 Avise o criador',classe:'jdes-vermelho',
   fn:function(){ abrirAvisoCriador(); }},
  {texto:'🚪 Sair do jogo',classe:'jdes-preto',
   fn:function(){ fecharPainel(); sairDoJogo(); }}
 ]);
}
function abrirPauseDeNovo(){
 // atualiza o texto do botão de microfone dentro do pause
 var painel=document.getElementById('jdes-painel');
 if(painel) painel.parentNode.removeChild(painel);
 E.pausado=false;
 abrirPause();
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
    fecharPainel(); E.pausado=false; abrirPause(); }}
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
 var voltar=el('button','jdes-voltar','‹');
 voltar.type='button';
 voltar.setAttribute('aria-label','Voltar');
 voltar.onclick=function(){ sairDoJogo(); };
 var titulo=el('div','jdes-titulo');
 titulo.appendChild(el('span','','🎨 '+TITULO));
 titulo.appendChild(el('span','jdes-subtitulo',
  'Objetos da Bíblia · 2 a 10 jogadores'));
 var menu=el('button','jdes-menu-btn','⋮');
 menu.type='button'; menu.id='jdes-menu';
 menu.setAttribute('aria-label','Menu: regras, microfone, música, pausar e sair');
 menu.title='Menu';
 menu.onclick=function(){ abrirMenu(); };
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
  tela.style.height=window.visualViewport.height+'px';
  tela.style.top=window.visualViewport.offsetTop+'px';
 };
 if(window.visualViewport){
  window.visualViewport.addEventListener('resize',E.ajustarAltura);
  window.visualViewport.addEventListener('scroll',E.ajustarAltura);
  E.ajustarAltura();
 }
 container.appendChild(tela);
 E.timer=setInterval(tick,250);
 ligarVoltarOndeEstava();
 verificarStatusAvaliacao();
 var snap=null;
 try{ snap=JSON.parse(localStorage.getItem(
  'rc_jogo_em_andamento')||'null'); }catch(e){}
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
