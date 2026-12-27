// ===== Stop Bíblico (jogo animado multiplayer) =====
// Desenho do David (2026-12-26): roleta pequena 3D gira sozinha
// no inicio de cada rodada e sai da tela; 8 temas biblicos sempre;
// resposta de uma palavra so, sem espaco; quem preenche tudo
// aperta STOP e trava todo mundo; o juiz confere tema por tema
// com contagem de 7. Acerto sozinho = 1 ponto; resposta repetida
// = 0,5 para cada um; apertar STOP primeiro 3x na partida = +1
// extra. De 2 a 10 jogadores, salas padrao/criar/abertas/codigo/
// convidar/microfone/chat em grupo e like-denuncia-bloqueio 24h
// igual ao Cidadao ou Infiltrado? e ao Que Desenho E Esse?
// (mesma RPC de avaliacao). Bots completam para jogar sozinho.
// Partida rapida: 5 rodadas, teto de 90s por rodada.
// API igual aos outros jogos: window.iniciarJogoStop(container,
// callbacks) com obterProgresso/salvarProgresso/mostrarVersiculo/
// avisarCriador/aoSair/obterSupabase/obterUsuario/restaurarEstado/
// salaConvite/convidarAmigos/aoEntrarSala.
// Progresso id 'stop': {faseMaxima, concluiu (vitorias),
// tentativas (partidas), pontos (pode ser fracionario .5),
// pontosV3, acertos, stops, likesRecebidos,
// ultimaPartidaPontuada}, merge pelo maior valor.
(function(){
'use strict';

var JOGO_ID='stop';
var TITULO='Stop Bíblico';
var DESCRICAO='A roleta sorteia a letra: preencha os 8 temas da Bíblia correndo e grite STOP!';
var FINAL_REF='Colossenses 3:23';
var SLOGAN='Preencha os 8 temas com a letra sorteada e aperte STOP antes de todo mundo! 🛑';
var TOTAL_RODADAS=5, TEMPO_RODADA=90, TEMPO_ROLETA=2.2;
// O juiz fica 25 segundos em cada tema, para dar tempo de ver
// as respostas de todo mundo (David, 2026-12-26). Quem ja leu
// aperta o botao Proximo e avanca na hora, para todos juntos.
var TEMPO_JUIZ_TEMA=25, TEMPO_COLETA=2.5;

var TEMAS=[
 {id:'nome',emoji:'👤',nome:'Nome bíblico'},
 {id:'local',emoji:'📍',nome:'Local'},
 {id:'tempo',emoji:'🕐',nome:'Tempo'},
 {id:'livro',emoji:'📖',nome:'Livro da Bíblia'},
 {id:'animal',emoji:'🐑',nome:'Animal'},
 {id:'objeto',emoji:'🏺',nome:'Objeto'},
 {id:'alimento',emoji:'🍇',nome:'Alimento ou planta'},
 {id:'virtude',emoji:'❤️',nome:'Virtude ou sentimento'}
];

// Banco de respostas conferido com a Biblia (uma palavra so).
// O juiz aceita o que esta aqui (sem acento/caixa, plural comum
// e variacoes da lista de sinonimos). Palavra fora do banco nao
// vale: e o limite honesto de um juiz automatico sem servidor.
var BANCO={
nome:'Adão Abel Abraão Absalão Acã Adonias Agar Ageu Aías Aimeleque Alexandre Amós Ana André Ananias Andrônico Apolo Aquila Arão Asafe Asenate Atalia Azarias Barnabé Bartolomeu Baruque Bate-Seba Beltesazar Benjamim Bezalel Boaz Caim Caifás Calebe Cefas Ciro Cláudia Cornélio Crispo Dalila Daniel Davi Débora Demétrio Dimas Dina Dionísio Dorcas Ebede-Meleque Efraim Elias Eliezer Eliseu Eliúde Enoque Epafrodito Esaú Esdras Ester Estêvão Eunice Eva Ezequias Ezequiel Febe Felipe Félix Filemom Filêto Gade Gamaliel Gedeão Gerson Golias Habacuque Hagar Hamã Hananias Herodes Herodias Hiram Hobabe Hulda Hur Ibzan Isaque Isaías Ismael Israel Issacar Itamar Jacó Jael Jairo Jasão Jazanias Jeconias Jedidias Jefte Jeoacaz Jeoaquim Jeosafá Jeremias Jeroboão Jessé Jesus Jezabel Joabe Joana João Joaquim Joás Joel Jonas Jônatas Jonatas José Josias Josué Jotão Jubal Judas Judite Júlio Labão Lameque Lázaro Léia Levi Lídia Ló Lucas Lúcio Macabeus Madalena Malaquias Manassés Manoá Maquir Mara Marcos Mardoqueu Maria Marta Mateus Matias Matusalém Melquisedeque Menaém Merabe Micaías Mical Miguel Miqueias Miriã Misael Moisés Mordecai Naamã Naasson Nabote Nabucodonosor Nadabe Naftali Naomi Natã Natanael Naum Neemias Nicodemos Noé Noemi Obadias Obede Oded Ogue Omri Onã Onésimo Onesíforo Orfa Oseias Otniel Paulo Pedro Pilatos Priscila Raabe Raquel Rebeca Recabe Roboão Rodes Rúben Rute Sadraque Salomão Salomé Samá Samuel Sansão Sara Sarai Saulo Sebna Sefanias Sem Senaqueribe Sete Silas Silvano Simeão Simão Sifrá Sofonias Susana Tabita Tadeu Tamar Teófilo Terá Tertulo Tiago Timóteo Tito Tobias Tomé Urias Uzias Vasti Zacarias Zaqueu Zebedeu Zedequias Zelofeade Zilpa Zípora Zorobabel'.split(' '),
local:'Afeca Ai Aijalom Alexandria Amom Antioquia Ararate Arimateia Asdode Ascalom Assíria Atenas Azoto Babilônia Basã Beer-Seba Belém Betânia Betel Betesda Betsaida Bete-Semes Bitínia Cafarnaum Canaã Caná Carmelo Cesareia Cilícia Corazim Corinto Creta Chipre Dã Damasco Decápolis Derbe Dofca Dotã Éden Edom Éfeso Efraim Egito Elam Emaús Endor En-Gedi Enom Esmirna Etiópia Eufrates Filadélfia Filipos Fenícia Frigia Galácia Galileia Gate Gaza Gerasa Gesur Getêmani Gibeá Gibeom Gileade Gilgal Golã Grécia Hamat Harã Hebrom Hermom Horebe Icônio Idumeia Israel Jafa Jarmute Jericó Jerusalém Jezreel Jope Jordão Judá Laodiceia Líbano Licaônia Lida Listra Lode Macedônia Macpela Mamre Maom Mara Maressa Megido Mênfis Meribá Midiã Mispa Mitilene Moabe Moria Nazaré Naim Naftali Neguebe Nínive Nobe Ofir Ofra Om Ono Pafos Palestina Panfília Patmos Pérgamo Pérsia Pisídia Ponto Rama Ramá Ramote Refidim Roma Samaria Sardes Sarepta Saron Seir Senaar Sicília Sídon Siló Sinai Síria Siquém Socó Sodoma Sucote Suném Susa Taanate Tabera Tabor Tadmor Tarso Tecoa Temã Tessalônica Tiatira Tiberíades Tiro Tofete Trôade Ur Uz Zife Ziclague Zoar'.split(' '),
tempo:'Amanhecer Amanhã Anoitecer Aurora Colheita Cedo Dia Entardecer Eternidade Hoje Inverno Jubileu Madrugada Manhã Meiodia Noite Novilúnio Ocaso Ontem Outono Páscoa Pentecostes Primavera Sábado Semana Tarde Tempo Verão Vigília'.split(' '),
livro:'Ageu Amós Apocalipse Atos Cantares Colossenses Crônicas Daniel Deuteronômio Eclesiastes Efésios Esdras Ester Êxodo Ezequiel Filemom Filipenses Gálatas Gênesis Habacuque Hebreus Isaías Jeremias Jó Joel Jonas Josué João Judas Juízes Lamentações Levítico Lucas Malaquias Marcos Mateus Miqueias Naum Neemias Números Obadias Oseias Pedro Provérbios Reis Romanos Rute Salmos Samuel Sofonias Tessalonicenses Tiago Tito Zacarias'.split(' '),
animal:'Abelha Águia Aranha Asno Avestruz Baleia Bezerro Bode Boi Burro Cabra Cachorro Camelo Carneiro Cavalo Cegonha Cobra Codorniz Coelho Cordeiro Coruja Corvo Dragão Escorpião Formiga Galinha Galo Gato Gavião Gralha Javali Jumento Lagarto Leão Lebre Leopardo Lobo Macaco Morcego Mula Novilha Onagro Ouriço Ovelha Pardal Pavão Peixe Pomba Pombo Porco Raposa Rato Serpente Touro Tartaruga Toupeira Urso Vaca Veado Vespa Víbora'.split(' '),
objeto:'Alforje Altar Ânfora Arca Arco Armadura Azeiteira Bacia Bandeira Barco Bolsa Botija Cajado Cálice Candelabro Capacete Carroça Cesto Chave Chicote Cinto Cinza Colher Coluna Corda Coroa Cortina Cruz Denário Dardo Enxada Escudo Espada Espelho Faca Foice Funda Grilhões Harpa Incensário Jarro Jugo Lâmpada Lança Lençol Machado Manto Manjedoura Martelo Mesa Moinho Navalha Navio Odre Ombreira Orla Panela Pedra Porta Prato Rede Remo Saco Sandália Selo Sino Tábuas Tambor Tenda Tigela Tinta Tocha Trombeta Trono Túnica Vaso Véu Vela Verga Vestido'.split(' '),
alimento:'Alho Amêndoa Azeite Azeitona Bolo Cebola Centeio Cevada Coentro Cominho Damasco Espelta Fava Figo Fruta Grão Hortelã Junco Lentilha Maçã Maná Mel Mirra Mostarda Nardo Noz Oliveira Ovo Pão Pepino Peixe Romã Semente Sicômoro Tâmara Trigo Uva Vinho'.split(' '),
virtude:'Alegria Amor Amizade Ânimo Benevolência Bondade Caridade Compaixão Confiança Consolo Coragem Dedicação Doçura Empatia Esperança Fé Fidelidade Generosidade Gentileza Gozo Gratidão Honra Humildade Integridade Júbilo Justiça Lealdade Longanimidade Mansidão Misericórdia Modéstia Nobreza Obediência Oração Ousadia Paciência Paz Perdão Perseverança Piedade Pureza Sabedoria Santidade Sinceridade Temor Temperança Ternura Verdade Zelo'.split(' ')
};
// Variacoes aceitas -> forma do banco (normalizadas).
var SINONIMOS={
 'meio-dia':'meiodia','meiodia':'meiodia',
 'jesuscristo':'jesus','cristo':'jesus',
 'cordeirinho':'cordeiro','ovelhinha':'ovelha',
 'azeitona':'azeitona','oliveiras':'oliveira',
 'tabua':'tabuas','tabuasdalei':'tabuas',
 'arcadenoe':'arca','arcadaalianca':'arca',
 'canticos':'cantares','cantaresdesalomao':'cantares',
 'lamentacoesdejeremias':'lamentacoes',
 'atosdosapostolos':'atos'
};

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
var FRASES_BOT=[
 'Essa letra tá puxada 😄','Já preenchi quase tudo!',
 'Alguém lembra de um local com essa letra? 👀',
 'Corre, corre! ⏱️','Boa sorte, gente! 🙏',
 'Eu travei num tema aqui 😅','STOP tá chegando...',
 'Que rodada boa!','Glória a Deus por esse jogo 🙌',
 'Pensando, pensando... 🤔','Quase lá!',
 'Não vale olhar o meu, hein 😄'
];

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
  .replace(/[^a-z0-9]/g,'').trim();
}
function formatarPontos(n){
 var v=Math.round((Number(n)||0)*2)/2;
 return String(v).replace('.',',');
}
// Banco normalizado por tema (montado uma vez).
var BANCO_NORM={};
TEMAS.forEach(function(tema){
 var conjunto={};
 (BANCO[tema.id]||[]).forEach(function(palavra){
  conjunto[normalizar(palavra)]=palavra;
 });
 BANCO_NORM[tema.id]=conjunto;
});
function respostasDoTemaLetra(temaId,letra){
 var l=normalizar(letra), saida=[];
 Object.keys(BANCO_NORM[temaId]).forEach(function(chave){
  if(chave.charAt(0)===l) saida.push(BANCO_NORM[temaId][chave]);
 });
 return saida;
}
// Letras que tem jogo de verdade nos 8 temas (sem K/W/X/Y e sem
// letra impossivel): pelo menos 1 resposta em cada tema.
var LETRAS_JOGAVEIS='ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')
 .filter(function(letra){
  return TEMAS.every(function(tema){
   return respostasDoTemaLetra(tema.id,letra).length>=1;
  });
 });
function validarResposta(temaId,letra,resposta){
 var chave=normalizar(resposta);
 if(!chave) return {vale:false,motivo:'vazio'};
 if(chave.charAt(0)!==normalizar(letra))
  return {vale:false,motivo:'letra'};
 var conjunto=BANCO_NORM[temaId]||{};
 var candidatos=[chave];
 if(SINONIMOS[chave]) candidatos.push(SINONIMOS[chave]);
 if(chave.length>3&&chave.slice(-1)==='s')
  candidatos.push(chave.slice(0,-1));
 if(chave.length>4&&chave.slice(-2)==='es')
  candidatos.push(chave.slice(0,-2));
 for(var i=0;i<candidatos.length;i++){
  if(conjunto[candidatos[i]])
   return {vale:true,canonica:candidatos[i],
    exibicao:conjunto[candidatos[i]]};
 }
 return {vale:false,motivo:'banco'};
}
// Pontua uma rodada: respostas = {jogadorId:[8 textos]}.
// Acerto sozinho = 1; repetido (mesma palavra canonica) = 0,5.
function pontuarRodada(letra,respostas,jogadores){
 var porTema=[];
 TEMAS.forEach(function(tema,indice){
  var contagem={}, linhas=[];
  jogadores.forEach(function(j){
   var texto=(respostas[j.id]||[])[indice]||'';
   var v=validarResposta(tema.id,letra,texto);
   linhas.push({id:j.id,nome:j.nome,emoji:j.emoji,bot:!!j.bot,
    resposta:String(texto||'').trim(),vale:v.vale,
    canonica:v.canonica||'',pontos:0});
   if(v.vale) contagem[v.canonica]=(contagem[v.canonica]||0)+1;
  });
  linhas.forEach(function(linha){
   if(linha.vale)
    linha.pontos=contagem[linha.canonica]>1?0.5:1;
  });
  porTema.push(linhas);
 });
 return porTema;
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

// ===== CSS (leve: transform/opacity, sem blur) =====
var CSS_STOP=[
'.jstop-tela{position:fixed;inset:0;z-index:999;overflow:hidden;overscroll-behavior:none;touch-action:manipulation;display:flex;flex-direction:column;font-family:Poppins,Noto Color Emoji,Segoe UI Emoji,Apple Color Emoji,Arial,sans-serif;background:linear-gradient(180deg,#123a6d,#1b5fae);color:#fff}',
'.jstop-tela button,.jstop-tela input,.jstop-tela textarea{font-family:inherit;font-weight:600;touch-action:manipulation}',
'.jstop-topo{display:flex;align-items:center;gap:8px;padding:10px 12px;flex:none}',
'.jstop-titulo{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.2}',
'.jstop-titulo b{font-size:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.jstop-subtitulo{font-size:11.5px;opacity:.85;font-weight:700}',
'.jstop-btn-redondo{width:44px;height:44px;flex:none;border-radius:50%;border:2px solid rgba(255,255,255,.7);background:rgba(255,255,255,.94);color:#123a6d;font-size:17px;cursor:pointer;line-height:1}',
'.jstop-btn-redondo.jstop-mic-ligado{background:#2e8a4f;color:#fff;border-color:#bff0cf}',
'.jstop-corpo{flex:1;min-height:0;display:flex;flex-direction:column;overflow:auto;overscroll-behavior:contain;padding:4px 12px 16px;box-sizing:border-box;-webkit-overflow-scrolling:touch}',
'.jstop-cartao{background:rgba(255,255,255,.97);color:#173a5e;border-radius:18px;padding:16px;max-width:620px;margin:8px auto;box-shadow:0 8px 20px rgba(4,25,50,.35);box-sizing:border-box;overflow-wrap:break-word}',
'.jstop-cartao h3{margin:2px 0 8px;font-size:19px;color:#123a6d}',
'.jstop-tag{letter-spacing:2px;font-size:11.5px;font-weight:800;color:#1b5fae;margin:0}',
'.jstop-texto{font-size:14.5px;line-height:1.55}',
'.jstop-objetivo{font-size:13.5px;color:#b45f06;font-weight:bold;line-height:1.5}',
'.jstop-slogan{font-size:15px;line-height:1.5;font-weight:700;color:#123a6d}',
'.jstop-slogan-topo{max-width:620px;margin:2px auto 8px;text-align:center;font-weight:700;font-size:13.5px;line-height:1.45}',
'.jstop-linha-botoes{display:flex;gap:10px;flex-wrap:wrap;margin-top:14px}',
'.jstop-linha-botoes button{flex:1;min-width:min(140px,100%);border:0;border-radius:12px;padding:15px 16px;font-size:15px;font-weight:bold;cursor:pointer;color:#fff;overflow-wrap:break-word;white-space:normal}',
'.jstop-azul{background:#1a73c9}.jstop-vermelho{background:#c92b3a}.jstop-amarelo{background:#f6c453;color:#5c3405!important}.jstop-preto{background:#111}.jstop-verde{background:#2e8a4f}.jstop-cinza{background:#5b6b7c}',
'.jstop-linha-botoes button:disabled{opacity:.55;cursor:default}',
'.jstop-chips{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}',
'.jstop-chip{border:2px solid #bcd3ee;background:#eef4fb;color:#123a6d;border-radius:999px;padding:9px 16px;font-size:14px;cursor:pointer}',
'.jstop-chip.ativo{background:#1b5fae;color:#fff;border-color:#1b5fae}',
'.jstop-codigo{font-size:32px;font-weight:800;letter-spacing:6px;text-align:center;color:#123a6d;background:#eef4fb;border:2px dashed #7fb0e0;border-radius:16px;padding:12px;margin:10px 0}',
'.jstop-entrada-codigo{flex:1;min-width:0;box-sizing:border-box;text-align:center;font-size:20px;letter-spacing:5px;text-transform:uppercase;border:2px solid #bcd3ee;border-radius:14px;padding:13px}',
'.jstop-codigo-linha{display:flex;gap:10px;margin-top:12px}',
'.jstop-codigo-linha button{border:0;border-radius:14px;padding:13px 16px;font-size:14.5px;font-weight:800;cursor:pointer}',
'.jstop-pesquisar-painel{margin-top:4px}',
'.jstop-linha-botoes button.jstop-jogar-grande{padding:18px 16px;font-size:19px;border-radius:14px}',
'.jstop-tela:has(.jstop-sala-padrao-wrap) .jstop-topo{display:none}',
'.jstop-sala-padrao-wrap{max-width:620px;width:100%;margin:0 auto;box-sizing:border-box}',
'.jstop-sala-topo{display:flex;align-items:center;gap:10px;padding:8px 2px 2px}',
'.jstop-sala-btn{width:46px;height:46px;flex:none;border-radius:50%;border:0;background:rgba(255,255,255,.96);color:#123a6d;font-size:22px;font-weight:900;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.25);line-height:1}',
'.jstop-sala-titulo{flex:1;min-width:0;text-align:center;line-height:1.2}',
'.jstop-sala-titulo b{display:block;font-size:21px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.jstop-sala-slogan{display:block;font-size:12px;font-weight:700;opacity:.92;margin-top:2px}',
'.jstop-sala-pill{display:flex;justify-content:center;margin:8px auto 2px}',
'.jstop-sala-pill span{background:rgba(255,255,255,.92);color:#123a6d;border-radius:999px;padding:7px 16px;font-size:13.5px;font-weight:800;box-shadow:0 3px 10px rgba(0,0,0,.2);max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.jstop-tela .jstop-corpo .jstop-mesa-redonda{position:relative;width:min(94vw,440px);aspect-ratio:1;margin:14px auto 8px;border-radius:50%;background:radial-gradient(circle at 50% 42%,#1b5fae 0,#123a6d 72%);border:6px solid #d4af37;box-shadow:inset 0 0 0 3px rgba(255,255,255,.35),inset 0 18px 34px rgba(0,0,0,.35),0 12px 28px rgba(0,0,0,.35);display:block}',
'.jstop-mesa-redonda .jstop-coluna-assentos{display:contents}',
'.jstop-tela .jstop-corpo .jstop-mesa-redonda .jstop-centro-mesa{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:36%;aspect-ratio:1;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(246,196,83,.65);display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:46px;line-height:1.1;color:#fff;min-width:0;padding:0}',
'.jstop-mesa-redonda .jstop-centro-mesa span{font-size:11px;font-weight:900;letter-spacing:3px;color:#ffd54f}',
'.jstop-tela .jstop-corpo .jstop-mesa-redonda .jstop-assento{position:absolute;transform:translate(-50%,-50%);width:82px;background:transparent;border:0;color:#fff;padding:2px;text-align:center;cursor:pointer;box-shadow:none}',
'.jstop-mesa-redonda .jstop-assento:disabled{opacity:1;cursor:default}',
'.jstop-mesa-redonda .jstop-avatar{width:58px;height:58px;font-size:28px;border:3px solid #fff;box-shadow:0 5px 14px rgba(0,0,0,.35)}',
'.jstop-mesa-redonda .jstop-assento.vazio .jstop-avatar{background:rgba(255,255,255,.16);border:2px dashed rgba(255,255,255,.85);color:#fff;font-size:30px;font-weight:900;box-shadow:none}',
'.jstop-mesa-redonda .jstop-assento.meu .jstop-avatar{border-color:#f6c453;box-shadow:0 0 0 3px rgba(246,196,83,.8)}',
'.jstop-mesa-redonda .jstop-nome{color:#fff;font-size:12.5px;font-weight:800;text-shadow:0 1px 5px rgba(0,0,0,.65);max-width:82px;margin:3px auto 0}',
'.jstop-assento-status{display:inline-block;margin-top:2px;border-radius:999px;padding:2px 10px;font-size:11px;font-weight:900;background:rgba(255,255,255,.88);color:#123a6d}',
'.jstop-assento-status.pronto{background:#22b573;color:#fff}',
'.jstop-assento-status.fechado{background:rgba(0,0,0,.45);color:#fff}',
'.jstop-sala-acoes{max-width:620px;margin:8px auto;width:100%;box-sizing:border-box}',
'.jstop-sala-dupla{display:flex;gap:10px}',
'.jstop-sala-dupla button{flex:1;min-width:0;border:0;border-radius:14px;padding:15px 10px;background:rgba(255,255,255,.96);color:#123a6d;font-size:15px;font-weight:900;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.22);overflow-wrap:break-word}',
'.jstop-sala-dupla button.ativo{background:#d9f2e3;box-shadow:inset 0 0 0 2px #22b573}',
'.jstop-sala-dupla button:disabled{opacity:.65;cursor:default}',
'.jstop-iniciar-grande{display:block;width:100%;border:0;border-radius:16px;padding:19px 14px;margin-top:12px;background:linear-gradient(180deg,#ffd54f,#f2a81d);color:#5c3405;font-size:20px;font-weight:900;cursor:pointer;box-shadow:0 8px 20px rgba(0,0,0,.3)}',
'.jstop-iniciar-grande:disabled{opacity:.65;cursor:default}',
'.jstop-chat-sala{background:rgba(255,255,255,.97);color:#173a5e;border-radius:18px;padding:13px 14px;margin-top:12px;box-shadow:0 8px 20px rgba(0,0,0,.28);box-sizing:border-box}',
'.jstop-chat-sala h4{margin:0 0 8px;font-size:15px;color:#123a6d}',
'.jstop-chat-sala-msgs{display:flex;flex-direction:column;gap:6px;max-height:132px;overflow:auto;-webkit-overflow-scrolling:touch}',
'.jstop-chat-sala-msg{background:#eef4fb;border-radius:12px;padding:7px 11px;font-size:13.5px;line-height:1.4;overflow-wrap:break-word;align-self:flex-start;max-width:92%}',
'.jstop-chat-sala-msg.minha{background:#fff3cf;align-self:flex-end}',
'.jstop-chat-sala-msg b{color:#1b5fae}',
'.jstop-chat-sala-vazio{font-size:13px;font-weight:700;color:#5b6b7f;text-align:center;padding:4px}',
'.jstop-chat-sala-barra{display:flex;gap:8px;align-items:center;margin-top:10px}',
'.jstop-chat-sala-barra input{flex:1;min-width:0;box-sizing:border-box;border:1px solid #cfd9e6;border-radius:999px;padding:12px 15px;font-size:16px;outline:0}',
'.jstop-chat-sala-enviar{width:46px;height:46px;flex:none;border:0;border-radius:50%;background:#1b5fae;color:#fff;font-size:17px;font-weight:900;cursor:pointer}',
'.jstop-chat-sala-mic{width:46px;height:46px;flex:none;border:1px solid #cfd9e6;border-radius:50%;background:#fff;font-size:19px;cursor:pointer;line-height:1}',
'.jstop-chat-sala-aviso{font-size:12.5px;font-weight:800;color:#c92b3a;margin-top:7px}',
'.jstop-sala-info{text-align:center;font-size:13px;font-weight:800;margin:8px 4px 0;text-shadow:0 1px 5px rgba(0,0,0,.45)}',
'.jstop-sala-codigo{font-size:30px;font-weight:900;letter-spacing:6px;text-align:center;background:rgba(255,255,255,.94);color:#123a6d;border:2px dashed #d4af37;border-radius:16px;padding:10px;margin:10px auto 0;max-width:320px}',
'.jstop-sala-tamanho{display:flex;gap:7px;flex-wrap:wrap;justify-content:center;margin-top:10px}',
'.jstop-sala-sair{display:block;margin:12px auto 2px;border:0;background:none;color:#fff;font-size:14px;font-weight:800;text-decoration:underline;cursor:pointer;padding:8px}',
'.jstop-mesa-redonda .jstop-assento[data-assento="1"]{left:16%;top:9%}',
'.jstop-mesa-redonda .jstop-assento[data-assento="2"]{left:11%;top:29%}',
'.jstop-mesa-redonda .jstop-assento[data-assento="3"]{left:10%;top:50%}',
'.jstop-mesa-redonda .jstop-assento[data-assento="4"]{left:11%;top:71%}',
'.jstop-mesa-redonda .jstop-assento[data-assento="5"]{left:16%;top:91%}',
'.jstop-mesa-redonda .jstop-assento[data-assento="6"]{left:84%;top:9%}',
'.jstop-mesa-redonda .jstop-assento[data-assento="7"]{left:89%;top:29%}',
'.jstop-mesa-redonda .jstop-assento[data-assento="8"]{left:90%;top:50%}',
'.jstop-mesa-redonda .jstop-assento[data-assento="9"]{left:89%;top:71%}',
'.jstop-mesa-redonda .jstop-assento[data-assento="10"]{left:84%;top:91%}',
'.jstop-tela .jstop-corpo .jstop-mesa-redonda .jstop-assento{width:70px}',
'.jstop-mesa-redonda .jstop-avatar{width:48px;height:48px;font-size:23px}',
'.jstop-partida-padrao{display:flex;align-items:center;justify-content:center;gap:16px;margin:6px auto 2px}',
'.jstop-letra-grande{width:84px;height:84px;border-radius:50%;background:radial-gradient(circle at 50% 38%,#ffffff,#dbeafe);color:#123a6d;border:5px solid #d4af37;display:flex;align-items:center;justify-content:center;font-size:48px;font-weight:900;box-shadow:0 8px 20px rgba(0,0,0,.32);line-height:1}',
'.jstop-partida-padrao .jstop-pill{font-size:17px;padding:9px 16px}',
'.jstop-grade{display:grid;grid-template-columns:1fr 1fr;gap:9px;width:100%;box-sizing:border-box}',
'.jstop-stop-btn{font-size:24px;padding:18px;border-radius:16px}',
'.jstop-salas-padrao{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0 4px}',
'.jstop-sala-padrao{border:2px solid #bcd3ee;background:linear-gradient(160deg,#ffffff,#eef4fb);color:#123a6d;border-radius:16px;padding:14px 10px;cursor:pointer;text-align:center;overflow-wrap:break-word}',
'.jstop-sala-padrao:active{transform:scale(.98)}',
'.jstop-sala-emoji{display:block;font-size:28px;line-height:1.15}',
'.jstop-sala-nome{display:block;font-size:15px;font-weight:800;margin-top:4px}',
'.jstop-sala-dentro{display:block;font-size:12.5px;font-weight:700;color:#1b5fae;margin-top:3px}',
'.jstop-sala-entrar{display:inline-block;margin-top:8px;background:#2e8a4f;color:#fff;border-radius:999px;padding:6px 16px;font-size:14px;font-weight:800}',
'.jstop-salas-abertas{display:flex;flex-direction:column;gap:9px;margin-top:10px}',
'.jstop-sala-aberta{display:flex;align-items:center;gap:10px;width:100%;box-sizing:border-box;border:2px solid #bcd3ee;background:#eef4fb;color:#123a6d;border-radius:14px;padding:12px;cursor:pointer;text-align:left;overflow-wrap:break-word}',
'.jstop-sala-aberta .jstop-cresce{flex:1;min-width:0;display:flex;flex-direction:column}',
'.jstop-sala-aberta .jstop-cresce span{font-size:12.5px;font-weight:700;color:#1b5fae}',
'.jstop-mesa{display:flex;gap:8px;max-width:620px;margin:8px auto;align-items:stretch}',
'.jstop-coluna-assentos{flex:1;display:flex;flex-direction:column;gap:8px;min-width:0}',
'.jstop-centro-mesa{flex:none;width:64px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:30px;background:rgba(255,255,255,.14);border:2px dashed rgba(255,255,255,.45);border-radius:18px}',
'.jstop-centro-mesa span{font-size:10px;font-weight:800;letter-spacing:2px}',
'.jstop-assento{border:2px solid rgba(255,255,255,.5);background:rgba(255,255,255,.94);color:#123a6d;border-radius:14px;padding:8px 4px;cursor:pointer;text-align:center;min-width:0}',
'.jstop-assento.vazio{background:rgba(255,255,255,.16);color:#fff;border-style:dashed}',
'.jstop-assento.meu{border-color:#f6c453;box-shadow:0 0 0 3px rgba(246,196,83,.65)}',
'.jstop-assento:disabled{opacity:.75;cursor:default}',
'.jstop-avatar{position:relative;width:46px;height:46px;margin:0 auto;border-radius:50%;background:linear-gradient(160deg,#fff,#dbeafe);border:3px solid rgba(255,255,255,.9);display:flex;align-items:center;justify-content:center;font-size:22px}',
'.jstop-num{position:absolute;top:-5px;left:-5px;background:#123a6d;color:#fff;border:2px solid #fff;border-radius:50%;width:20px;height:20px;font-size:11px;font-weight:800;display:flex;align-items:center;justify-content:center}',
'.jstop-nome{font-size:11.5px;font-weight:700;margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.jstop-bots-rotulo{font-weight:800;font-size:14px;margin:14px 0 2px;color:#123a6d}',
// Partida: uma tela so, sem rolar.
'.jstop-partida{flex:1;min-height:0;display:flex;flex-direction:column;padding:0 10px;box-sizing:border-box;max-width:620px;width:100%;margin:0 auto}',
'.jstop-linha-topo{display:flex;align-items:center;gap:6px;padding:8px 0;flex:none;font-size:12.5px;font-weight:800}',
'.jstop-pill{background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.4);border-radius:999px;padding:5px 10px;white-space:nowrap}',
'.jstop-letra-selo{background:#f6c453;color:#5c3405;border-radius:50%;width:32px;height:32px;flex:none;display:flex;align-items:center;justify-content:center;font-size:17px;font-weight:900}',
'.jstop-menu-btn{margin-left:auto;width:44px;height:44px;flex:none;border-radius:50%;border:1px solid rgba(20,30,45,.14);background:rgba(255,255,255,.97);color:#14181f;font-size:19px;font-weight:900;cursor:pointer;line-height:1;box-shadow:0 4px 16px rgba(0,0,0,.22)}',
'.jstop-roleta-caixa{flex:none;display:flex;flex-direction:column;align-items:center;gap:6px;padding:8px 0 2px}',
'.jstop-roleta{position:relative;width:92px;height:92px;border-radius:50%;background:conic-gradient(#f6c453 0 45deg,#e4572e 45deg 90deg,#2ea36b 90deg 135deg,#7b5ea7 135deg 180deg,#f6c453 180deg 225deg,#e4572e 225deg 270deg,#2ea36b 270deg 315deg,#7b5ea7 315deg 360deg);box-shadow:0 8px 18px rgba(4,25,50,.4),inset 0 0 0 5px #fff;transform:perspective(320px) rotateX(16deg);transition:transform 2s cubic-bezier(.15,.8,.25,1)}',
'.jstop-roleta-letra{position:absolute;inset:21px;background:#fff;color:#123a6d;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:34px;font-weight:900;box-shadow:inset 0 0 0 3px #f6c453}',
'.jstop-roleta-texto{font-size:13px;font-weight:800;opacity:.92}',
'.jstop-grade{flex:1;min-height:0;display:grid;grid-template-columns:1fr 1fr;gap:8px;align-content:start;padding:6px 0}',
'.jstop-campo{background:#fff;border-radius:13px;padding:7px 10px;box-sizing:border-box;border:3px solid transparent;min-width:0}',
'.jstop-campo small{display:block;color:#5b6b7f;font-size:10.5px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.jstop-campo input{width:100%;box-sizing:border-box;border:0;outline:0;padding:2px 0;font-size:16px;font-weight:800;color:#123a6d;background:transparent}',
'.jstop-campo input::placeholder{color:#9aa7b5;font-weight:600;font-size:13.5px}',
'.jstop-campo.foco{border-color:#f6c453}',
'.jstop-campo.erro{border-color:#e4572e}',
'.jstop-aviso{min-height:20px;flex:none;text-align:center;font-size:13px;font-weight:800;color:#ffe1a8;padding:2px 4px}',
'.jstop-baixo{flex:none;height:min(36dvh,320px);display:flex;flex-direction:column;gap:10px;padding:6px 0 calc(10px + env(safe-area-inset-bottom));box-sizing:border-box}',
'.jstop-stop-btn{flex:1;border:0;border-radius:22px;background:#d7263d;color:#fff;font-size:34px;font-weight:900;letter-spacing:2px;cursor:pointer;box-shadow:0 8px 18px rgba(4,25,50,.4)}',
'.jstop-stop-btn:disabled{opacity:.45;cursor:default}',
'.jstop-stop-btn:active:not(:disabled){transform:scale(.985)}',
'.jstop-chat-btn{flex:none;border:0;border-radius:999px;background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.45);color:#fff;padding:12px;font-size:14.5px;font-weight:800;cursor:pointer}',
'.jstop-recolher{display:none;flex:none;border:0;border-radius:999px;background:#f6c453;color:#5c3405;padding:11px 16px;font-size:14.5px;font-weight:900;cursor:pointer}',
'.jstop-teclado-aberto .jstop-baixo{height:auto}',
'.jstop-teclado-aberto .jstop-stop-btn,.jstop-teclado-aberto .jstop-chat-btn{display:none}',
'.jstop-teclado-aberto .jstop-recolher{display:block}',
'.jstop-teclado-aberto .jstop-campo{padding:4px 9px}',
'.jstop-placar{display:flex;gap:6px;overflow-x:auto;flex:none;padding:2px 0 6px;-webkit-overflow-scrolling:touch}',
'.jstop-placar-item{flex:none;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.35);border-radius:999px;padding:4px 10px;font-size:12px;font-weight:800;white-space:nowrap}',
'.jstop-placar-item.eu{border-color:#f6c453;color:#ffe1a8}',
'.jstop-juiz{flex:1;min-height:0;overflow:auto;padding:4px 0 10px;-webkit-overflow-scrolling:touch}',
'.jstop-juiz-tema{text-align:center;font-size:19px;font-weight:900;margin:4px 0}',
'.jstop-juiz-conta{text-align:center;font-size:13px;font-weight:800;opacity:.9;margin-bottom:8px}',
'.jstop-juiz-linha{display:flex;align-items:center;gap:9px;background:#fff;color:#123a6d;border-radius:13px;padding:9px 12px;margin-bottom:7px}',
'.jstop-juiz-linha .jstop-avatar{width:36px;height:36px;font-size:18px;flex:none;margin:0}',
'.jstop-juiz-info{flex:1;min-width:0}',
'.jstop-juiz-nome{font-size:12px;font-weight:800;color:#5b6b7f;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.jstop-juiz-resposta{font-size:16px;font-weight:900;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.jstop-juiz-pontos{flex:none;font-size:15px;font-weight:900}',
'.jstop-juiz-pontos.vale{color:#2e8a4f}.jstop-juiz-pontos.repetiu{color:#b45f06}.jstop-juiz-pontos.nao{color:#c92b3a}',
'.jstop-fim-lista{display:flex;flex-direction:column;gap:8px;margin:10px 0}',
'.jstop-fim-linha{display:flex;align-items:center;gap:10px;background:#eef4fb;border-radius:14px;padding:10px 12px;color:#123a6d}',
'.jstop-fim-linha.campeao{background:#fff3cf;border:2px solid #f6c453}',
'.jstop-fim-info{flex:1;min-width:0}',
'.jstop-fim-nome{font-weight:900;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.jstop-fim-sub{font-size:12px;font-weight:700;color:#5b6b7f}',
'.jstop-avaliacao-botoes{display:flex;flex-direction:column;gap:6px;flex:none}',
'.jstop-like,.jstop-denunciar{border:0;border-radius:999px;padding:8px 12px;font-size:12.5px;font-weight:800;cursor:pointer;color:#fff}',
'.jstop-like{background:#2e8a4f}.jstop-denunciar{background:#c92b3a}',
'.jstop-like:disabled,.jstop-denunciar:disabled{opacity:.55;cursor:default}',
'.jstop-bloqueio-tempo{font-size:34px;font-weight:900;text-align:center;color:#c92b3a;margin:10px 0}',
// v1.76: STOP nunca na frente das caixas (print do David):
// grade com 4 fileiras que encolhem, botao com altura fixa.
'.jstop-partida{height:100%;overflow:hidden}',
'.jstop-grade{grid-template-rows:repeat(4,minmax(0,1fr));align-content:stretch;overflow:hidden}',
'.jstop-campo{min-height:0;overflow:hidden;display:flex;flex-direction:column;justify-content:center}',
'.jstop-baixo{height:auto;flex:none}',
'.jstop-stop-btn{flex:none;min-height:62px;padding:12px;font-size:30px}',
'.jstop-letra-grande{width:66px;height:66px;font-size:38px;border-width:4px}',
'.jstop-aviso{min-height:16px;padding:0 4px}',
'@media (max-height:640px){.jstop-letra-grande{width:54px;height:54px;font-size:32px}.jstop-stop-btn{min-height:52px;font-size:26px}.jstop-chat-btn{padding:9px}}',
// Chat em grupo: janela branca ocupando a tela, teclado embaixo.
'.jstop-chat-janela{position:fixed;inset:0;z-index:1001;background:#fff;color:#173a5e;display:flex;flex-direction:column;font-family:Poppins,Noto Color Emoji,Segoe UI Emoji,Apple Color Emoji,Arial,sans-serif}',
'.jstop-chat-topo{display:flex;align-items:center;gap:8px;padding:12px 14px;border-bottom:1px solid #e3ebf5;flex:none}',
'.jstop-chat-topo b{flex:1;font-size:16px;color:#123a6d}',
'.jstop-chat-x{width:38px;height:38px;flex:none;border-radius:50%;border:0;background:#eef2f7;color:#123a6d;font-size:17px;font-weight:900;cursor:pointer}',
'.jstop-chat-msgs{flex:1;min-height:0;overflow:auto;padding:12px 14px;display:flex;flex-direction:column;gap:8px;-webkit-overflow-scrolling:touch}',
'.jstop-msg{background:#eef4fb;border-radius:14px;padding:8px 12px;font-size:14px;line-height:1.45;max-width:88%;overflow-wrap:break-word;align-self:flex-start}',
'.jstop-msg.minha{background:#fff3cf;align-self:flex-end}',
'.jstop-msg.sistema{background:#f2f2f2;color:#5b6b7f;align-self:center;font-size:12.5px;font-weight:700;text-align:center}',
'.jstop-msg-nome{border:0;background:none;padding:0;font-size:12px;font-weight:900;color:#1b5fae;cursor:pointer;display:block}',
'.jstop-msg.minha .jstop-msg-nome{color:#b45f06;cursor:default}',
'.jstop-chat-barra{display:flex;gap:8px;align-items:center;padding:10px 12px calc(10px + env(safe-area-inset-bottom));border-top:1px solid #e3ebf5;flex:none}',
'.jstop-chat-barra input{flex:1;min-width:0;border:1px solid #cfd9e6;border-radius:999px;padding:12px 15px;font-size:16px;outline:0}',
'.jstop-chat-enviar{width:44px;height:44px;flex:none;border:0;border-radius:50%;background:#1b5fae;color:#fff;font-size:17px;font-weight:900;cursor:pointer}',
'.jstop-chat-aviso{flex:none;text-align:center;font-size:12.5px;font-weight:800;color:#c92b3a;min-height:0;padding:0 12px}',
'.jstop-painel-fundo{position:fixed;inset:0;z-index:1002;background:rgba(6,25,48,.62);display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box}',
'.jstop-painel{background:#fff;color:#173a5e;border-radius:20px;padding:18px;max-width:480px;width:100%;max-height:88dvh;overflow:auto;box-sizing:border-box}',
'.jstop-painel h3{margin:2px 0 8px;color:#123a6d;font-size:19px}',
'.jstop-regras-texto{font-size:14.5px;line-height:1.6}',
'.jstop-menu-item{display:block;width:100%;border:0;border-radius:13px;padding:15px 16px;margin-top:9px;font-size:15.5px;font-weight:800;cursor:pointer;color:#fff;text-align:left}',
'.jstop-motivo-chips{display:flex;gap:7px;flex-wrap:wrap;margin:10px 0}',
'.jstop-motivo-chips button{border:2px solid #bcd3ee;background:#eef4fb;color:#123a6d;border-radius:999px;padding:8px 13px;font-size:13px;font-weight:800;cursor:pointer}',
'.jstop-painel textarea{width:100%;box-sizing:border-box;border:2px solid #bcd3ee;border-radius:14px;padding:12px;font-size:15px;font-family:inherit}',
'.jstop-aviso-voz{flex:none;margin:0 12px 10px;background:rgba(255,243,207,.97);color:#5c3405;border-radius:13px;padding:10px 13px;font-size:13.5px;font-weight:700;line-height:1.45}',
'@keyframes jstop-pop{0%{transform:scale(.5)}70%{transform:scale(1.15)}100%{transform:scale(1)}}',
'.jstop-pop{animation:jstop-pop .35s ease}'
];
var CSS_LIMPO_SALA_PARTIDA=[
'.jstop-tela:has(.jstop-inicio-limpo) .jstop-topo,.jstop-tela:has(.jstop-sala-padrao-wrap) .jstop-topo{display:none}',
'.jstop-tela:has(.jstop-partida-limpa) .jstop-subtitulo{display:none}',
'.jstop-inicio-limpo{background:transparent;box-shadow:none;color:#fff;width:min(100%,520px);max-width:520px;margin:0 auto;padding:8px 2px 14px;box-sizing:border-box}',
'.jstop-inicio-limpo h3{text-align:center;font-size:29px;margin:6px 0 2px;line-height:1.15}',
'.jstop-inicio-limpo .jstop-slogan{text-align:center;opacity:.94;margin:0 8px 4px}',
'.jstop-inicio-topo-limpo{display:flex;justify-content:space-between;align-items:center}',
'.jstop-inicio-btn{width:44px;height:44px;border:0;border-radius:50%;background:rgba(255,255,255,.18);color:#fff;font-size:21px;font-weight:900;cursor:pointer;line-height:1}',
'.jstop-inicio-limpo .jstop-salas-padrao{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:14px 0 12px}',
'.jstop-inicio-limpo .jstop-sala-padrao{min-height:118px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;border-radius:20px;padding:14px 8px}',
'.jstop-inicio-limpo .jstop-pesquisar-painel{background:rgba(255,255,255,.97);color:#173a5e;border-radius:18px;padding:14px;margin-top:12px;box-sizing:border-box}',
'.jstop-inicio-limpo .jstop-jogar-grande{width:100%;padding:20px 16px;font-size:21px;border-radius:16px}',
'.jstop-sala-padrao-wrap{max-width:520px}',
'.jstop-tela .jstop-corpo .jstop-mesa-redonda{width:min(94vw,420px)}',
'.jstop-sala-info{text-align:center;margin:6px 0;font-size:13.5px;font-weight:800}',
'.jstop-sala-tamanho{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;margin:10px 0 2px}',
'.jstop-sala-tamanho-rotulo{width:100%;text-align:center;font-size:13.5px;font-weight:900}',
'.jstop-sala-dupla{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}',
'.jstop-sala-dupla button{padding:15px 8px;font-size:15.5px;border-radius:14px}',
'.jstop-iniciar-grande{position:sticky;bottom:8px;z-index:3}',
'.jstop-chat-sala{padding:10px 12px;margin-top:12px}',
'.jstop-chat-sala-msgs{max-height:96px}',
'.jstop-partida-limpa{width:min(100%,520px);margin-left:auto;margin-right:auto;box-sizing:border-box}',
'.jstop-partida-limpa .jstop-aviso{text-align:center;min-height:20px;margin:4px 0;font-weight:800}',
'.jstop-partida-limpa .jstop-baixo{position:static;flex:none}',
'.jstop-partida-limpa .jstop-grade{gap:9px}',
'.jstop-partida-limpa .jstop-campo input{font-size:16px}',
'.jstop-partida-limpa .jstop-placar{justify-content:center}'
];
function injetarCss(){
 if(document.getElementById('jstop-css')) return;
 var style=document.createElement('style');
 style.id='jstop-css';
 style.textContent=CSS_STOP.join('\n')+'\n'+CSS_LIMPO_SALA_PARTIDA.join('\n');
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
  acertos:p.acertos||0,stops:p.stops||0,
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
 var linha=el('div','jstop-linha-botoes');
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
 var cartao=el('div','jstop-cartao');
 cartao.appendChild(el('p','jstop-tag','STOP BÍBLICO'));
 cartao.appendChild(el('h3','','🚫 Você está bloqueado'));
 cartao.appendChild(el('p','jstop-texto',
  'Você recebeu 10 denúncias de jogadores diferentes, então '+
  'está bloqueado por 24 horas nos jogos multiplayer. A '+
  'moderação e o criador avaliam os motivos no painel.'));
 var tempo=el('div','jstop-bloqueio-tempo',
  formatarRestante(E.avaliacao.bloqueadoAte-Date.now()));
 tempo.id='jstop-bloqueio-tempo';
 cartao.appendChild(tempo);
 cartao.appendChild(el('p','jstop-texto',
  'Tempo restante do bloqueio. Na aba Jogos, os jogos de '+
  '1 jogador continuam liberados. 🙏'));
 linhaBotoes(cartao,[
  {texto:'Atualizar',classe:'jstop-azul',fn:function(){
    verificarStatusAvaliacao().then(function(){ desenhar(); }); }},
  {texto:'Voltar',classe:'jstop-preto',fn:function(){
    sairDoJogo(); }}
 ]);
 corpo.appendChild(cartao);
}
function partidaIdAtual(){
 if(E.publica&&E.publica.id) return E.publica.id;
 if(E.partida&&E.partida.id) return E.partida.id;
 return 'stop-sala-'+(E.multi.codigo||'solo');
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
 caixa.appendChild(el('p','jstop-tag','DENUNCIAR JOGADOR'));
 caixa.appendChild(el('h3','','🚫 Denunciar '+jogador.nome));
 caixa.appendChild(el('p','',
  'Conte o motivo: a denúncia vai para a moderação e o criador '+
  'avaliarem no painel. Com 10 denúncias de pessoas diferentes, '+
  'o jogador fica 24 horas sem poder jogar.'));
 var texto=document.createElement('textarea');
 texto.id='jstop-denuncia-motivo'; texto.rows=4; texto.maxLength=300;
 texto.placeholder='Ex.: xingou, ofendeu, gritando no jogo...';
 var chips=el('div','jstop-motivo-chips');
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
 var erro=el('p',''); erro.id='jstop-denuncia-erro';
 erro.style.color='#c92b3a'; erro.style.fontWeight='700';
 caixa.appendChild(erro);
 linhaBotoes(caixa,[
  {texto:'Enviar denúncia',classe:'jstop-vermelho',fn:function(){
    var motivo=texto.value.trim();
    if(motivo.length<3){
     erro.textContent='Escreva o motivo da denúncia.';
     try{ texto.focus(); }catch(e){}
     return;
    }
    fecharPainel();
    avaliarJogador(jogador,'denuncia',motivo);
   }},
  {texto:'Cancelar',classe:'jstop-preto',fn:function(){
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
  {texto:'🚫 Denunciar',classe:'jstop-vermelho',fn:function(){
    abrirDenuncia(jogador); }},
  {texto:'Fechar',classe:'jstop-cinza',fn:function(){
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
   estado:{partida:E.partida,publica:E.publica,minhasRespostas:E.minhasRespostas,chat:E.chat,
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
  numero:numero||0,pontos:0,acertos:0,stops:0,
  botPlano:null,botStopEm:0,botChatEm:0};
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
  j.pontos=0; j.acertos=0; j.stops=0;
 });
 E.partida={
  id:'stop-p'+Date.now().toString(36)+
   Math.floor(Math.random()*100000).toString(36),
  jogadores:jogadores,rodada:0,letrasUsadas:[],letra:'',
  fase:'roleta',prazoFim:0,respostas:{},stopPor:null,
  juizTema:0,juizResultados:null,bonusDado:{},bonusAviso:'',
  chatBotEm:Date.now()+12000
 };
 E.chat=[]; E.chatNaoLidas=0;
 E.progressoRegistrado=null;
 E.modo='partida';
 proximaRodada();
}
function sortearLetra(){
 var livres=LETRAS_JOGAVEIS.filter(function(l){
  return E.partida.letrasUsadas.indexOf(l)<0; });
 if(!livres.length) livres=LETRAS_JOGAVEIS.slice();
 return escolher(livres);
}
function proximaRodada(){
 var p=E.partida; if(!p) return;
 p.rodada++;
 p.letra=sortearLetra();
 p.letrasUsadas.push(p.letra);
 p.fase='roleta';
 p.prazoFim=Date.now()+TEMPO_ROLETA*1000;
 p.respostas={}; p.stopPor=null;
 p.juizTema=0; p.juizResultados=null; p.bonusAviso='';
 E.minhasRespostas=['','','','','','','',''];
 E.respostasEnviadasRodada=0;
 E.aviso='';
 prepararBotsRodada();
 publicarEstado();
 desenhar();
}
function prepararBotsRodada(){
 var p=E.partida;
 p.jogadores.forEach(function(j){
  if(!j.bot) return;
  var plano=[], completo=true;
  TEMAS.forEach(function(tema){
   var opcoes=respostasDoTemaLetra(tema.id,p.letra);
   var sorteio=Math.random();
   if(sorteio<0.12){ plano.push(''); completo=false; }
   else if(sorteio<0.2){
    // erra de proposito: palavra de outra letra
    var outras=LETRAS_JOGAVEIS.filter(function(l){
     return l!==p.letra; });
    var erradas=respostasDoTemaLetra(tema.id,escolher(outras));
    plano.push(erradas.length?escolher(erradas):'');
    completo=false;
   }else if(sorteio<0.62){
    // a mais lembrada: repete com os outros (da 0,5)
    plano.push(opcoes[0]||'');
   }else plano.push(escolher(opcoes)||'');
  });
  j.botPlano=plano;
  // bot rapido pode dar STOP entre 28s e 75s se completou tudo
  j.botStopEm=completo?
   Date.now()+(28000+Math.random()*47000):0;
  j.botChatEm=Date.now()+6000+Math.random()*30000;
 });
}
function estadoPublico(){
 var p=E.partida; if(!p) return null;
 return {
  id:p.id,rodada:p.rodada,totalRodadas:TOTAL_RODADAS,
  letra:p.letra,fase:p.fase,
  prazoRestante:Math.max(0,(p.prazoFim-Date.now())/1000),
  stopPor:p.stopPor,
  stopPorNome:p.stopPor?
   ((jogadorPartida(p.stopPor)||{}).nome||''):'',
  bonusAviso:p.bonusAviso||'',
  juizTema:p.juizTema,
  juizResultados:p.fase==='juiz'||p.fase==='fim'?
   (p.juizResultados||[]).slice(0,p.juizTema+1):null,
  jogadores:p.jogadores.map(function(j){
   return {id:j.id,nome:j.nome,emoji:j.emoji,bot:j.bot,
    numero:j.numero,pontos:j.pontos,acertos:j.acertos,
    stops:j.stops};
  })
 };
}
function publicarEstado(){
 if(!E.partida) return;
 E.publica=estadoPublico();
 E.publicaRecebidaEm=Date.now();
 if(E.multi.ativo&&E.multi.host)
  enviarMulti('estado',E.publica);
 salvarSnapshot();
}
function prazoPublica(){
 if(!E.publica) return 0;
 if(E.partida&&(!E.multi.ativo||E.multi.host))
  return E.partida.prazoFim;
 return (E.publicaRecebidaEm||Date.now())+
  (E.publica.prazoRestante||0)*1000;
}
function registrarRespostas(id,respostas){
 var p=E.partida; if(!p) return;
 var jogador=jogadorPartida(id); if(!jogador||jogador.bot) return;
 var lista=[];
 for(var i=0;i<8;i++)
  lista.push(String((respostas||[])[i]||'').trim().slice(0,40));
 p.respostas[id]=lista;
}
function todasRespostasChegaram(){
 var p=E.partida;
 return p.jogadores.every(function(j){
  return j.bot||!!p.respostas[j.id]; });
}
function apertarStop(id){
 var p=E.partida;
 if(!p||p.fase!=='preenchendo') return false;
 var jogador=jogadorPartida(id); if(!jogador) return false;
 p.stopPor=id;
 jogador.stops=(jogador.stops||0)+1;
 if(jogador.stops>=3&&!p.bonusDado[id]){
  p.bonusDado[id]=1;
  jogador.pontos+=1;
  p.bonusAviso='🛑 '+jogador.nome+
   ' apertou STOP primeiro 3 vezes: +1 ponto extra!';
 }
 comecarColeta();
 return true;
}
function comecarColeta(){
 var p=E.partida; if(!p) return;
 p.fase='coleta';
 p.prazoFim=Date.now()+TEMPO_COLETA*1000;
 // minhas respostas (anfitriao/solo) ja entram
 if(!E.multi.ativo||E.multi.host)
  registrarRespostas(E.multi.meuId,E.minhasRespostas);
 publicarEstado();
 desenhar();
 if(todasRespostasChegaram()) comecarJuiz();
}
function comecarJuiz(){
 var p=E.partida; if(!p||p.fase==='juiz'||p.fase==='fim') return;
 // bots entram com o plano; quem nao respondeu fica vazio
 p.jogadores.forEach(function(j){
  if(j.bot) p.respostas[j.id]=(j.botPlano||[]).slice();
  else if(!p.respostas[j.id])
   p.respostas[j.id]=['','','','','','','',''];
 });
 p.juizResultados=pontuarRodada(p.letra,p.respostas,p.jogadores);
 // pontos entram de uma vez (o juiz so revela tema por tema)
 p.juizResultados.forEach(function(linhas){
  linhas.forEach(function(linha){
   var j=jogadorPartida(linha.id);
   if(j&&linha.vale){ j.pontos+=linha.pontos; j.acertos++; }
  });
 });
 p.fase='juiz'; p.juizTema=0;
 p.prazoFim=Date.now()+TEMPO_JUIZ_TEMA*1000;
 publicarEstado();
 desenhar();
}
function avancarJuiz(){
 var p=E.partida; if(!p||p.fase!=='juiz') return;
 if(p.juizTema<7){
  p.juizTema++;
  p.prazoFim=Date.now()+TEMPO_JUIZ_TEMA*1000;
  publicarEstado(); desenhar();
 }else if(p.rodada<TOTAL_RODADAS){
  proximaRodada();
 }else terminarPartida();
}
function terminarPartida(){
 var p=E.partida; if(!p) return;
 p.fase='fim'; p.prazoFim=0;
 publicarEstado();
 desenhar();
 registrarProgressoFim();
}
function campeoesDaPartida(publica){
 if(!publica||!publica.jogadores.length) return [];
 var maior=Math.max.apply(null,publica.jogadores.map(function(j){
  return j.pontos||0; }));
 return publica.jogadores.filter(function(j){
  return (j.pontos||0)===maior; });
}
function registrarProgressoFim(){
 var publica=E.publica;
 if(!publica||publica.fase!=='fim') return;
 if(E.progressoRegistrado===publica.id) return;
 var eu=publica.jogadores.filter(function(j){
  return j.id===E.multi.meuId; })[0];
 if(!eu) return; // espectador nao registra
 var prog=obterProgresso();
 if(prog.ultimaPartidaPontuada===publica.id){
  E.progressoRegistrado=publica.id;
  return; // reconexao/reabrir nao dobra os pontos
 }
 E.progressoRegistrado=publica.id;
 prog.tentativas=(prog.tentativas||0)+1;
 var campeoes=campeoesDaPartida(publica);
 if(campeoes.some(function(j){ return j.id===eu.id; })&&
    (eu.pontos||0)>0)
  prog.concluiu=(prog.concluiu||0)+1;
 prog.acertos=(prog.acertos||0)+(eu.acertos||0);
 prog.stops=(prog.stops||0)+(eu.stops||0);
 prog.pontos=Math.round(((prog.pontos||0)+(eu.pontos||0))*2)/2;
 prog.pontosV3=1;
 prog.ultimaPartidaPontuada=publica.id;
 salvarProgresso(prog);
 limparSnapshotSeMeu();
}
function tick(){
 if(!E||E.pausado) return;
 atualizarTempoTela();
 var agora=Date.now();
 if(E.modo==='bloqueado'){
  var tempo=document.getElementById('jstop-bloqueio-tempo');
  if(tempo)
   tempo.textContent=formatarRestante(
    E.avaliacao.bloqueadoAte-agora);
  if(!bloqueadoAgora()){ E.modo='inicio'; desenhar(); }
  return;
 }
 if(!E.partida||(E.multi.ativo&&!E.multi.host)) return;
 var p=E.partida;
 if(p.fase==='roleta'&&agora>=p.prazoFim){
  p.fase='preenchendo';
  p.prazoFim=agora+TEMPO_RODADA*1000;
  publicarEstado(); desenhar();
  return;
 }
 if(p.fase==='preenchendo'){
  var botStop=null;
  p.jogadores.forEach(function(j){
   if(j.bot&&j.botStopEm&&agora>=j.botStopEm) botStop=j;
  });
  if(botStop){ apertarStop(botStop.id); return; }
  if(agora>=p.prazoFim){ comecarColeta(); return; }
 }
 if(p.fase==='coleta'&&agora>=p.prazoFim){ comecarJuiz(); return; }
 if(p.fase==='juiz'&&agora>=p.prazoFim){ avancarJuiz(); return; }
 // bots conversam de vez em quando, sem entregar resposta
 if((p.fase==='preenchendo'||p.fase==='juiz')&&
    agora>=(p.chatBotEm||0)){
  p.chatBotEm=agora+18000+Math.random()*25000;
  var bots=p.jogadores.filter(function(j){ return j.bot; });
  if(bots.length&&Math.random()<0.75){
   var bot=escolher(bots);
   var frase=escolher(FRASES_BOT.filter(function(f){
    return f!==E.ultimaFraseBot; }));
   E.ultimaFraseBot=frase;
   adicionarMensagemChat({id:bot.id,nome:bot.nome,
    emoji:bot.emoji,bot:true,texto:frase},true);
  }
 }
}
function atualizarTempoTela(){
 var alvo=document.getElementById('jstop-tempo');
 if(alvo&&E.publica){
  var restante=Math.max(0,Math.ceil(
   (prazoPublica()-Date.now())/1000));
  var texto='⏱ '+restante+'s';
  if(alvo.textContent!==texto) alvo.textContent=texto;
 }
 var conta=document.getElementById('jstop-juiz-conta-num');
 if(conta&&E.publica&&E.publica.fase==='juiz'){
  var numero=Math.min(TEMPO_JUIZ_TEMA,Math.max(0,Math.ceil(
   (prazoPublica()-Date.now())/1000)));
  if(conta.textContent!==String(numero))
   conta.textContent=String(numero);
 }
}

// ===== Salas (padrao/criar/abertas/codigo), igual aos outros =====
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
   canal=cliente.channel('stop-'+sala.codigo,{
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
    'jstop-sala-padrao-'+sala.codigo+'-dentro');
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
  canal=cliente.channel('stop-salas-abertas',{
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
 var botao=document.getElementById('jstop-botao-salas');
 if(botao) botao.textContent='🔍 Pesquisar sala'+
  (salas.length?' ('+salas.length+')':'')+
  (E.mostrarSalasAbertas?' ▴':' ▾');
 var lista=document.getElementById('jstop-salas-abertas');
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
  lista.appendChild(el('p','jstop-texto',
   'Nenhuma sala aberta agora. Crie a sua aqui embaixo e ela '+
   'aparece nesta lista para os outros entrarem. 🙏'));
  return;
 }
 salas.forEach(function(sala){
  var botao=el('button','jstop-sala-aberta');
  botao.type='button';
  var cresce=el('span','jstop-cresce');
  cresce.appendChild(el('b','','🚪 Sala de '+sala.anfitriao));
  cresce.appendChild(el('span','',
   sala.dentro+' de '+sala.tamanhoSala+' dentro · '+
   (sala.fase==='lobby'?'esperando jogadores':'jogando agora')));
  botao.appendChild(cresce);
  botao.appendChild(el('span','jstop-sala-entrar','Entrar'));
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
  E.minhasRespostas=restaurar.minhasRespostas||E.minhasRespostas;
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
  canal=cliente.channel('stop-'+codigo,{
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
  var rodadaAntes=E.publica?E.publica.rodada:0;
  E.publica=novo;
  E.publicaRecebidaEm=Date.now();
  E.modo='partida';
  if(novo.rodada!==rodadaAntes&&novo.fase==='roleta'){
   E.minhasRespostas=['','','','','','','',''];
   E.respostasEnviadasRodada=0;
   E.aviso='';
  }
  if(novo.fase==='coleta'&&
     E.respostasEnviadasRodada!==novo.rodada){
   E.respostasEnviadasRodada=novo.rodada;
   enviarMulti('acao',{tipo:'respostas',de:E.multi.meuId,
    respostas:E.minhasRespostas});
  }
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
  if(p.tamanhoSala) E.tamanhoSala=Math.max(2,Math.min(10,p.tamanhoSala));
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
 if(p.tipo==='respostas'){
  registrarRespostas(p.de,p.respostas);
  if(E.partida.fase==='coleta'&&todasRespostasChegaram())
   comecarJuiz();
 }else if(p.tipo==='stop'){
  registrarRespostas(p.de,p.respostas);
  var respostas=p.respostas||[];
  var completou=respostas.length>=8&&respostas.every(function(r){
   return String(r||'').trim().length>0; });
  if(completou) apertarStop(p.de);
 }else if(p.tipo==='avancar-juiz'){
  avancarJuiz();
 }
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
 if(E.multi.ativo&&!E.multi.host){
  var payload={tipo:tipo,de:E.multi.meuId};
  if(extra) for(var k in extra) payload[k]=extra[k];
  enviarMulti('acao',payload);
  return;
 }
 if(tipo==='stop'){
  registrarRespostas(E.multi.meuId,E.minhasRespostas);
  apertarStop(E.multi.meuId);
 }else if(tipo==='avancar-juiz') avancarJuiz();
}

// ===== Chat em grupo da sala =====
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
  var botao=document.getElementById('jstop-chat-btn');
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
 var caixa=document.getElementById('jstop-chat-msgs');
 if(!caixa) return;
 caixa.innerHTML='';
 if(!E.chat.length)
  caixa.appendChild(el('div','jstop-msg sistema',
   'Sem mensagens ainda.'));
 E.chat.forEach(function(msg){
  var minha=msg.id===E.multi.meuId;
  var balao=el('div','jstop-msg'+(minha?' minha':''));
  var nome=el('button','jstop-msg-nome',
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
 var aviso=document.getElementById('jstop-chat-aviso');
 if(aviso) aviso.textContent=E.chatAviso||'';
}
function abrirChatJanela(){
 fecharChatJanela();
 E.chatAberto=true;
 E.chatNaoLidas=0;
 var janela=el('div','jstop-chat-janela');
 janela.id='jstop-chat-janela';
 var topo=el('div','jstop-chat-topo');
 topo.appendChild(el('b','','💬 Chat'));
 var fechar=el('button','jstop-chat-x','✕');
 fechar.type='button';
 fechar.setAttribute('aria-label','Fechar o chat e voltar aos temas');
 fechar.onclick=function(){ fecharChatJanela(); desenhar(); };
 topo.appendChild(fechar);
 var msgs=el('div','jstop-chat-msgs');
 msgs.id='jstop-chat-msgs';
 var aviso=el('div','jstop-chat-aviso');
 aviso.id='jstop-chat-aviso';
 var barra=el('div','jstop-chat-barra');
 var campo=document.createElement('input');
 campo.id='jstop-chat-campo';
 campo.className='jstop-chat-campo';
 campo.maxLength=240;
 campo.placeholder='Escrever mensagem...';
 campo.setAttribute('enterkeyhint','send');
 campoAntiSenha(campo,'mensagem-jogo');
 campo.value=E.rascunhoChat||'';
 campo.oninput=function(){ E.rascunhoChat=campo.value; };
 var enviar=el('button','jstop-chat-enviar','➤');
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
 var janela=document.getElementById('jstop-chat-janela');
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
 var aviso=document.getElementById('jstop-voz-aviso');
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
 var mic=document.getElementById('jstop-microfone-topo');
 if(!mic||!E) return;
 mic.textContent=E.voz.ligado?'🎙️':'🔇';
 mic.classList.toggle('jstop-mic-ligado',!!E.voz.ligado);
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
 var mic=document.getElementById('jstop-microfone-topo');
 if(mic) mic.classList.toggle('jstop-falando',
  !!E.voz.falando[E.multi.meuId]);
 document.querySelectorAll('[data-jstop-jogador]').forEach(function(elm){
  elm.classList.toggle('falando',
   !!E.voz.falando[elm.getAttribute('data-jstop-jogador')]);
 });
}


function atualizarBotaoMusicaStop(){
 var b=document.getElementById('jstop-musica-topo'); if(!b) return;
 var estado=null;
 try{ estado=window.RC_MIDIA?window.RC_MIDIA.estadoAtual():null; }catch(e){}
 b.textContent=estado&&estado.tocando?'⏸️':'🎵';
 b.style.opacity=estado?'1':'.55';
 b.title=estado?(estado.tocando?'Pausar o louvor':'Retomar o louvor'):
  'Nenhum louvor tocando';
}

// ===== Telas =====
// Regras aprovadas por David (2026-12-26), texto fiel.
var REGRAS_STOP=[
 'De 2 a 10 jogadores. Na mesa, um vê o outro; começou a '+
  'partida, cada um só vê a própria tela.',
 'A roleta gira sozinha no início de cada rodada, sorteia a '+
  'letra e sai da tela. A letra fica no topo.',
 'São 8 temas sempre: 👤 Nome bíblico, 📍 Local, 🕐 Tempo, '+
  '📖 Livro da Bíblia, 🐑 Animal, 🏺 Objeto, '+
  '🍇 Alimento ou planta e ❤️ Virtude ou sentimento.',
 'Preencha correndo: uma palavra só por tema, sem espaço, '+
  'começando com a letra sorteada. O filtro barra ofensa.',
 'Quem terminar aperta STOP! e trava todo mundo.',
 'As respostas aparecem tema por tema e o juiz fica 25 '+
  'segundos em cada um, para todo mundo ver: valeu ✅, '+
  'repetiu ou não valeu ❌. Quem já leu aperta Próximo e '+
  'avança na hora, para todos juntos.',
 'Acerto sozinho = 1 ponto. Dois ou mais com a mesma '+
  'resposta = 0,5 ponto para cada um.',
 'Quem apertar STOP primeiro 3 vezes na partida ganha '+
  '+1 ponto extra.',
 'São 5 rodadas. Se ninguém der STOP, a rodada trava '+
  'sozinha em 90 segundos.',
 'Nos três pontinhos ⋮: 🎤 microfone da sala, 🎵 áudio do '+
  'louvor, 📖 regras e 🚪 sair.'
];
function desenhar(){
 if(!E||!E.corpo) return;
 var corpo=E.corpo;
 corpo.innerHTML='';
 // na partida o topo e so a linha enxuta (rodada/pontos/letra/⋮)
 var topoFixo=document.getElementById('jstop-topo-fixo');
 if(topoFixo) topoFixo.style.display=
  E.modo==='partida'?'none':'';
 atualizarBotaoMicrofone();
 atualizarBotaoMusicaStop();
 if(E.modo==='bloqueado'){ desenharBloqueado(corpo); return; }
 if(E.modo==='verificando'){
  var espera=el('div','jstop-cartao');
  espera.appendChild(el('h3','','🛑 '+TITULO));
  espera.appendChild(el('p','jstop-texto','Conferindo... 🙏'));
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
 var cartao=el('div','jstop-cartao jstop-inicio-limpo');
 var topoInicio=el('div','jstop-inicio-topo-limpo');
 var voltarInicio=el('button','jstop-inicio-btn','‹');
 voltarInicio.type='button';
 voltarInicio.setAttribute('aria-label','Voltar');
 voltarInicio.onclick=function(){
  if(typeof sairDoJogo==='function') sairDoJogo();
  else fecharInterno(true); };
 var configInicio=el('button','jstop-inicio-btn','⚙️');
 configInicio.type='button';
 configInicio.setAttribute('aria-label',
  'Configuração: microfone, louvor, regras e sair');
 configInicio.onclick=function(){ abrirMenu(); };
 topoInicio.append(voltarInicio,configInicio);
 cartao.appendChild(topoInicio);
 cartao.appendChild(el('h3','','🛑 '+TITULO));
 cartao.appendChild(el('p','jstop-slogan',SLOGAN));
 if(E.avisoSala)
  cartao.appendChild(el('p','jstop-objetivo',E.avisoSala));
 var grade=el('div','jstop-salas-padrao');
 SALAS_PADRAO.forEach(function(sala){
  var botao=el('button','jstop-sala-padrao');
  botao.type='button';
  botao.appendChild(el('span','jstop-sala-emoji',sala.emoji));
  botao.appendChild(el('span','jstop-sala-nome',sala.nome));
  var dentro=el('span','jstop-sala-dentro',textoDentroSala(
   E.observadoresSalas&&E.observadoresSalas[sala.codigo]?
    E.observadoresSalas[sala.codigo].total:null));
  dentro.id='jstop-sala-padrao-'+sala.codigo+'-dentro';
  botao.appendChild(dentro);
  botao.appendChild(el('span','jstop-sala-entrar','Entrar'));
  botao.onclick=function(){ entrarNaSala(sala.codigo,false); };
  grade.appendChild(botao);
 });
 cartao.appendChild(grade);
 var totalAbertas=(E.diretorio&&E.diretorio.salas.length)||0;
 linhaBotoes(cartao,[{
  texto:'🔍 Pesquisar sala'+
   (totalAbertas?' ('+totalAbertas+')':'')+
   (E.mostrarSalasAbertas?' ▴':' ▾'),
  classe:'jstop-azul',id:'jstop-botao-salas',
  fn:function(){
   E.mostrarSalasAbertas=!E.mostrarSalasAbertas;
   garantirDiretorioSalas();
   atualizarDiretorioSalas();
   desenhar();
  }},{
  texto:'➕ Criar sala',classe:'jstop-verde',
  fn:function(){ entrarNaSala(gerarCodigoSala(),true); }}]);
 if(E.mostrarSalasAbertas){
  // Entrada padrao (David, 27/12): Pesquisar sala abre
  // lista + codigo + convidar + quantos jogadores.
  var painel=el('div','jstop-pesquisar-painel');
  var lista=el('div','jstop-salas-abertas');
  lista.id='jstop-salas-abertas';
  desenharListaSalasAbertas(lista);
  painel.appendChild(lista);
 var entrada=document.createElement('input');
 entrada.className='jstop-entrada-codigo';
 entrada.id='jstop-codigo-entrada';
 entrada.maxLength=5; entrada.placeholder='CÓDIGO';
 entrada.setAttribute('autocapitalize','characters');
 entrada.setAttribute('autocomplete','off');
 var linhaCodigo=el('div','jstop-codigo-linha');
 linhaCodigo.appendChild(entrada);
 var bCodigo=el('button','jstop-amarelo','Entrar com código');
 bCodigo.type='button';
 bCodigo.onclick=function(){
  var codigo=(entrada.value||'').trim().toUpperCase();
  if(codigo.length<4){
   E.avisoSala='Digite o código da sala (5 letras e números) '+
    'para entrar.';
   desenhar(); return;
  }
  entrarNaSala(codigo,false);
 };
 linhaCodigo.appendChild(bCodigo);
 painel.appendChild(linhaCodigo);
 if(E.callbacks.convidarAmigos) linhaBotoes(painel,[
  {texto:'👥 Convidar amigos',classe:'jstop-azul',
   fn:function(){ E.callbacks.convidarAmigos(); }}
 ]);
 painel.appendChild(el('p','jstop-bots-rotulo',
  'Jogar com bots — quantos?'));
 var chips=el('div','jstop-chips');
 [2,3,4,5,6,7,8,9,10].forEach(function(n){
  var chip=el('button','jstop-chip'+(E.totalSolo===n?' ativo':''),
   String(n));
  chip.type='button';
  chip.onclick=function(){ E.totalSolo=n; desenhar(); };
  chips.appendChild(chip);
 });
 painel.appendChild(chips);
  cartao.appendChild(painel);
 }
 linhaBotoes(cartao,[
  {texto:'▶ Jogar',classe:'jstop-verde jstop-jogar-grande',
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
 var caixa=el('div','jstop-sala-padrao-wrap');
 var topo=el('div','jstop-sala-topo');
 var voltar=el('button','jstop-sala-btn','‹');
 voltar.type='button';
 voltar.setAttribute('aria-label','Voltar, sair da sala');
 voltar.onclick=function(){ sairSalaPadrao(); };
 var titulo=el('div','jstop-sala-titulo');
 titulo.appendChild(el('b','',TITULO));
 titulo.appendChild(el('span','jstop-sala-slogan',SLOGAN));
 var config=el('button','jstop-sala-btn','⚙️');
 config.type='button';
 config.setAttribute('aria-label',
  'Configuração: microfone, louvor, regras e sair');
 config.onclick=function(){ abrirMenu(); };
 topo.append(voltar,titulo,config);
 caixa.appendChild(topo);
 var nome=E.multi.nomeSala||
  (E.multi.codigo?('Sala '+E.multi.codigo):'Sua sala');
 var pilula=el('div','jstop-sala-pill');
 pilula.appendChild(el('span','',
  '👥 '+nome+' · aguardando a galera'));
 caixa.appendChild(pilula);
 corpo.appendChild(caixa);
}
function mensagensChatSalaPadrao(){
 return (E.chat||[]).slice(-8);
}
function atualizarChatSalaPadrao(){
 var caixa=document.getElementById('jstop-chat-sala-msgs');
 if(!caixa||!E) return;
 caixa.innerHTML='';
 var msgs=mensagensChatSalaPadrao();
 if(!msgs.length) caixa.appendChild(el('div',
  'jstop-chat-sala-vazio',
  'Sem mensagens ainda.'));
 msgs.forEach(function(msg){
  var balao=el('div','jstop-chat-sala-msg'+
   (msg.id===E.multi.meuId?' minha':''));
  balao.appendChild(el('b','',
   (msg.nome||'Jogador')+': '));
  balao.appendChild(document.createTextNode(msg.texto||''));
  caixa.appendChild(balao);
 });
 caixa.scrollTop=caixa.scrollHeight;
 var aviso=document.getElementById('jstop-chat-sala-aviso');
 if(aviso) aviso.textContent=E.chatAviso||'';
}
function desenharChatSalaPadrao(caixa){
 var cartao=el('div','jstop-chat-sala');
 /*limpo: chat da sala sem titulo*/
 var msgs=el('div','jstop-chat-sala-msgs');
 msgs.id='jstop-chat-sala-msgs';
 cartao.appendChild(msgs);
 var aviso=el('div','jstop-chat-sala-aviso');
 aviso.id='jstop-chat-sala-aviso';
 cartao.appendChild(aviso);
 var barra=el('div','jstop-chat-sala-barra');
 var campo=document.createElement('input');
 campo.id='jstop-chat-sala-campo';
 campo.maxLength=240; campo.placeholder='Escrever...';
 campo.setAttribute('enterkeyhint','send');
 campoAntiSenha(campo,'mensagem-sala');
 campo.value=E.rascunhoChat||'';
 campo.oninput=function(){ E.rascunhoChat=campo.value; };
 var enviar=el('button','jstop-chat-sala-enviar','➤');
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
 var mic=el('button','jstop-chat-sala-mic',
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
 var mesa=el('div','jstop-mesa jstop-mesa-redonda');
 var esquerda=el('div','jstop-coluna-assentos');
 var direita=el('div','jstop-coluna-assentos');
 for(var numero=1;numero<=10;numero++){
  (function(numero){
   var ocupante=E.multi.presenca.filter(function(p){
    return p.sentado&&p.assento===numero; })[0];
   var meu=!!(ocupante&&ocupante.id===E.multi.meuId);
   var fechado=numero>E.tamanhoSala;
   var botao=el('button','jstop-assento'+
    (ocupante?'':' vazio')+(meu?' meu':''));
   botao.type='button';
   botao.disabled=!E.multi.conectado||fechado||
    (!!ocupante&&!meu);
   botao.setAttribute('aria-label',ocupante?
    ('Assento '+numero+': '+ocupante.nome+
     (meu?' (você, toque para levantar)':'')):
    ('Assento '+numero+' vazio, toque para sentar'));
   var avatar=el('div','jstop-avatar',
    ocupante?EMOJIS_JOGADOR[(numero-1)%10]:
    (fechado?'🔒':'+'));
   avatar.appendChild(el('span','jstop-num',String(numero)));
   botao.appendChild(avatar);
   botao.appendChild(el('div','jstop-nome',
    ocupante?ocupante.nome+(meu?' (você)':'')+
     (ocupante.host?' 👑':'')+(ocupante.voz?' 🎙️':''):
    fechado?'fechado':'aguardando'));
   botao.dataset.assento=String(numero);
   botao.appendChild(el('span','jstop-assento-status'+
    (ocupante?' pronto':fechado?' fechado':''),
    ocupante?'✓ pronto':fechado?'fechado':'+ sentar'));
   botao.onclick=function(){ alternarAssento(numero); };
   (numero<=5?esquerda:direita).appendChild(botao);
  })(numero);
 }
 var centro=el('div','jstop-centro-mesa');
 centro.appendChild(document.createTextNode('🛑'));
 centro.appendChild(el('span','','MESA'));
 mesa.append(esquerda,centro,direita);
 corpo.appendChild(mesa);
}
function desenharLobby(corpo){
 desenharTopoSalaPadrao(corpo);
 desenharAssentosLobby(corpo);
 var caixa=el('div','jstop-sala-padrao-wrap jstop-sala-acoes');
 if(E.avisoSala)
  caixa.appendChild(el('p','jstop-sala-info',E.avisoSala));
 if(!E.multi.padrao&&E.multi.codigo){
  caixa.appendChild(el('p','jstop-sala-info',
   'Código da sala:'));
  caixa.appendChild(el('div','jstop-sala-codigo',
   E.multi.codigo));
 }
 var sentados=sentadosDaSala();
 var lotada=!E.multi.sentado&&
  sentados.length>=E.tamanhoSala;
 caixa.appendChild(el('p','jstop-sala-info',
  sentados.length+' de '+E.tamanhoSala+' sentados'+
  (E.multi.presenca.length?'':' · conectando...')));
 if(lotada)
  caixa.appendChild(el('p','jstop-sala-info',
   'Sala lotada — aguardando um lugar.'));
 /*limpo: o lugar vazio ja diz + sentar*/
 if(E.multi.host){
  var tamanho=el('div','jstop-sala-tamanho');
  tamanho.appendChild(el('span','jstop-sala-tamanho-rotulo','Quantos participantes?'));
  [2,3,4,5,6,7,8,9,10].forEach(function(n){
   var chip=el('button','jstop-chip'+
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
 var dupla=el('div','jstop-sala-dupla');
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
 var iniciar=el('button','jstop-iniciar-grande',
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

function euPublica(publica){
 return publica.jogadores.filter(function(j){
  return j.id===E.multi.meuId; })[0]||null;
}
function desenharPlacar(caixa,publica){
 var placar=el('div','jstop-placar');
 publica.jogadores.slice().sort(function(a,b){
  return (b.pontos||0)-(a.pontos||0)||
   (a.numero||99)-(b.numero||99);
 }).forEach(function(j){
  var item=el('span','jstop-placar-item'+
   (j.id===E.multi.meuId?' eu':''),
   j.emoji+' '+j.nome+' ⭐ '+formatarPontos(j.pontos));
  item.setAttribute('data-jstop-jogador',j.id);
  placar.appendChild(item);
 });
 caixa.appendChild(placar);
}
function desenharPartida(corpo){
 var publica=E.publica;
 if(!publica){
  var espera=el('div','jstop-cartao');
  espera.appendChild(el('h3','','🛑 '+TITULO));
  espera.appendChild(el('p','jstop-texto',
   'Entrando na partida... 🙏'));
  corpo.appendChild(espera);
  return;
 }
 if(publica.fase==='fim'){ desenharFim(corpo,publica); return; }
 var caixa=el('div','jstop-partida jstop-partida-limpa'+
  (E.tecladoAberto?' jstop-teclado-aberto':''));
 caixa.id='jstop-partida';
 var eu=euPublica(publica);
 var topo=el('div','jstop-linha-topo');
 topo.appendChild(el('span','jstop-pill',
  'Rodada '+publica.rodada+'/'+publica.totalRodadas));
 topo.appendChild(el('span','jstop-pill',
  '⭐ '+formatarPontos(eu?eu.pontos:0)));
 var tempo=el('span','jstop-pill','⏱ --s');
 tempo.id='jstop-tempo';
 var menu=el('button','jstop-menu-btn','⋮');
 menu.type='button';
 menu.setAttribute('aria-label',
  'Menu: microfone, louvor, regras e sair');
 menu.onclick=function(){ abrirMenu(); };
 topo.appendChild(menu);
 caixa.appendChild(topo);
 desenharPlacar(caixa,publica);
 if(publica.fase!=='roleta'){
  var letraCaixa=el('div','jstop-partida-padrao');
  letraCaixa.appendChild(el('div','jstop-letra-grande',
   publica.letra));
  letraCaixa.appendChild(tempo);
  caixa.appendChild(letraCaixa);
 }else topo.appendChild(tempo);
 if(publica.fase==='roleta') desenharRoleta(caixa,publica);
 else if(publica.fase==='juiz') desenharJuiz(caixa,publica);
 else desenharPreenchendo(caixa,publica);
 corpo.appendChild(caixa);
 atualizarTempoTela();
}
function desenharRoleta(caixa,publica){
 var wrap=el('div','jstop-roleta-caixa');
 var roleta=el('div','jstop-roleta');
 roleta.id='jstop-roleta';
 var letraEl=el('div','jstop-roleta-letra','?');
 letraEl.id='jstop-roleta-letra';
 roleta.appendChild(letraEl);
 wrap.appendChild(roleta);
 wrap.appendChild(el('div','jstop-roleta-texto',
  'Girando...'));
 caixa.appendChild(wrap);
 // gira sozinha, a letra aparece no meio; depois a roleta sai
 var sessao=E, rodada=publica.rodada;
 requestAnimationFrame(function(){
  if(E!==sessao) return;
  var r=document.getElementById('jstop-roleta');
  if(r) r.style.transform=
   'perspective(320px) rotateX(16deg) rotate('+
   (720+Math.floor(Math.random()*360))+'deg)';
 });
 var i=0;
 var giro=setInterval(function(){
  if(E!==sessao||!E.publica||E.publica.rodada!==rodada||
     E.publica.fase!=='roleta'){
   clearInterval(giro); return;
  }
  var alvo=document.getElementById('jstop-roleta-letra');
  if(!alvo){ clearInterval(giro); return; }
  i++;
  var restante=prazoPublica()-Date.now();
  alvo.textContent=restante<450?publica.letra:
   LETRAS_JOGAVEIS[i%LETRAS_JOGAVEIS.length];
 },110);
 E.timers.push(giro);
 /*limpo: os 8 temas ja estao na tela*/
}
function respostasCompletas(){
 return E.minhasRespostas.every(function(r){
  return String(r||'').trim().length>0; });
}
function atualizarBotaoStop(){
 var botao=document.getElementById('jstop-stop-btn');
 if(botao) botao.disabled=!respostasCompletas()||
  !E.publica||E.publica.fase!=='preenchendo';
}
function mostrarAviso(texto){
 E.aviso=texto;
 var alvo=document.getElementById('jstop-aviso');
 if(alvo) alvo.textContent=texto;
}
function desenharPreenchendo(caixa,publica){
 var grade=el('div','jstop-grade');
 TEMAS.forEach(function(tema,indice){
  var caixaCampo=el('div','jstop-campo'+
   (E.campoFoco===indice&&E.tecladoAberto?' foco':''));
  caixaCampo.id='jstop-caixa-'+indice;
  caixaCampo.appendChild(el('small','',
   tema.emoji+' '+tema.nome));
  var campo=document.createElement('input');
  campo.id='jstop-campo-'+indice;
  campo.maxLength=30;
  campo.placeholder='Escrever...';
  campo.setAttribute('autocapitalize','words');
  campo.setAttribute('enterkeyhint','next');
  campoAntiSenha(campo,'resposta-jogo');
  campo.value=E.minhasRespostas[indice]||'';
  campo.disabled=publica.fase!=='preenchendo';
  campo.onfocus=function(){
   E.campoFoco=indice; E.tecladoAberto=true;
   var partida=document.getElementById('jstop-partida');
   if(partida) partida.classList.add('jstop-teclado-aberto');
   document.querySelectorAll('.jstop-campo').forEach(
    function(c){ c.classList.remove('foco'); });
   caixaCampo.classList.add('foco');
  };
  campo.onblur=function(){
   setTimeout(function(){
    var ativo=document.activeElement;
    if(!ativo||
       String(ativo.id||'').indexOf('jstop-campo-')!==0){
     E.tecladoAberto=false;
     var partida=document.getElementById('jstop-partida');
     if(partida)
      partida.classList.remove('jstop-teclado-aberto');
    }
   },80);
  };
  campo.oninput=function(){
   var valor=campo.value;
   // uma palavra so: espaco nao entra (filtro trava)
   if(/\s/.test(valor)){
    valor=valor.replace(/\s+/g,'');
    campo.value=valor;
    mostrarAviso('Uma palavra só, sem espaço! ✋');
   }
   if(valor&&contemOfensa(valor)){
    valor=''; campo.value='';
    mostrarAviso('Essa palavra não pode aqui. 🙏');
   }
   E.minhasRespostas[indice]=valor;
   var letraErrada=!!valor&&
    normalizar(valor).charAt(0)!==normalizar(publica.letra);
   caixaCampo.classList.toggle('erro',letraErrada);
   if(letraErrada)
    mostrarAviso('Tem que começar com a letra '+
     publica.letra+'!');
   else if(E.aviso&&E.aviso.indexOf('começar com')>=0)
    mostrarAviso('');
   atualizarBotaoStop();
   salvarSnapshot();
  };
  campo.onkeydown=function(ev){
   if(ev.key==='Enter'){
    ev.preventDefault();
    // avanca pra proxima caixinha vazia
    for(var passo=1;passo<=8;passo++){
     var prox=(indice+passo)%8;
     if(!String(E.minhasRespostas[prox]||'').trim()){
      var alvo=document.getElementById('jstop-campo-'+prox);
      if(alvo){ try{ alvo.focus(); }catch(e){} }
      return;
     }
    }
    try{ campo.blur(); }catch(e){}
   }
  };
  caixaCampo.appendChild(campo);
  grade.appendChild(caixaCampo);
 });
 caixa.appendChild(grade);
 var aviso=el('div','jstop-aviso',E.aviso||'');
 aviso.id='jstop-aviso';
 caixa.appendChild(aviso);
 if(publica.fase==='coleta')
  aviso.textContent='🛑 STOP! '+
   (publica.stopPorNome?
    publica.stopPorNome+' apertou primeiro. ':'')+
   'O juiz vai conferir...';
 var baixo=el('div','jstop-baixo');
 var stop=el('button','jstop-stop-btn','STOP!');
 stop.type='button'; stop.id='jstop-stop-btn';
 stop.disabled=!respostasCompletas()||
  publica.fase!=='preenchendo';
 stop.onclick=function(){
  if(!respostasCompletas()){
   mostrarAviso('Preencha os 8 temas para apertar STOP!');
   return;
  }
  E.tecladoAberto=false;
  acaoMinha('stop',{respostas:E.minhasRespostas});
  if(E.multi.ativo&&!E.multi.host)
   mostrarAviso('🛑 STOP! Esperando o juiz...');
 };
 baixo.appendChild(stop);
 var chatBtn=el('button','jstop-chat-btn',
  '💬 Chat'+(E.chatNaoLidas?' ('+E.chatNaoLidas+')':''));
 chatBtn.type='button'; chatBtn.id='jstop-chat-btn';
 chatBtn.onclick=function(){ abrirChatJanela(); };
 baixo.appendChild(chatBtn);
 var recolher=el('button','jstop-recolher','⌄ Recolher');
 recolher.type='button'; recolher.id='jstop-recolher';
 recolher.onclick=function(){
  E.tecladoAberto=false;
  if(document.activeElement) document.activeElement.blur();
  var partida=document.getElementById('jstop-partida');
  if(partida) partida.classList.remove('jstop-teclado-aberto');
 };
 baixo.appendChild(recolher);
 caixa.appendChild(baixo);
}
function desenharJuiz(caixa,publica){
 var tema=TEMAS[publica.juizTema];
 var juiz=el('div','jstop-juiz');
 juiz.appendChild(el('div','jstop-juiz-tema',
  tema.emoji+' '+tema.nome+' · letra '+publica.letra));
 var conta=el('div','jstop-juiz-conta');
 conta.appendChild(document.createTextNode(
  'Veja as respostas · próximo tema em '));
 var numero=el('span','',String(TEMPO_JUIZ_TEMA));
 numero.id='jstop-juiz-conta-num';
 conta.appendChild(numero);
 conta.appendChild(document.createTextNode('s'));
 juiz.appendChild(conta);
 if(publica.stopPorNome)
  juiz.appendChild(el('div','jstop-juiz-conta',
   '🛑 '+publica.stopPorNome+' apertou STOP primeiro'));
 if(publica.bonusAviso)
  juiz.appendChild(el('div','jstop-juiz-conta',
   publica.bonusAviso));
 var linhas=(publica.juizResultados||[])[publica.juizTema]||[];
 linhas.forEach(function(linha){
  var item=el('div','jstop-juiz-linha');
  item.appendChild(el('div','jstop-avatar',linha.emoji));
  var info=el('div','jstop-juiz-info');
  info.appendChild(el('div','jstop-juiz-nome',
   linha.nome+(linha.id===E.multi.meuId?' (você)':'')+
   (linha.bot?' 🤖':'')));
  info.appendChild(el('div','jstop-juiz-resposta',
   linha.resposta||'— vazio —'));
  item.appendChild(info);
  item.appendChild(el('div','jstop-juiz-pontos '+
   (linha.vale?(linha.pontos===1?'vale':'repetiu'):'nao'),
   linha.vale?(linha.pontos===1?'✅ +1':'🔁 +0,5'):'❌ 0'));
  juiz.appendChild(item);
 });
 caixa.appendChild(juiz);
 var baixo=el('div','jstop-baixo');
 baixo.style.height='auto';
 linhaBotoes(baixo,[
  {texto:publica.juizTema<7?'Próximo tema ▶':
    (publica.rodada<publica.totalRodadas?
     'Próxima rodada ▶':'Ver o campeão 🏆'),
   classe:'jstop-verde',
   fn:function(){ acaoMinha('avancar-juiz'); }},
  {texto:'💬 Chat',classe:'jstop-azul',
   fn:function(){ abrirChatJanela(); }}
 ]);
 caixa.appendChild(baixo);
}
function desenharFim(corpo,publica){
 registrarProgressoFim();
 var cartao=el('div','jstop-cartao');
 cartao.appendChild(el('p','jstop-tag','FIM DA PARTIDA'));
 var campeoes=campeoesDaPartida(publica);
 var euCampeao=campeoes.some(function(j){
  return j.id===E.multi.meuId; });
 cartao.appendChild(el('h3','',euCampeao?
  '🏆 Você é o campeão do Stop Bíblico!':
  '🏆 Campeão: '+campeoes.map(function(j){
   return j.nome; }).join(' e ')));
 cartao.appendChild(el('p','jstop-texto',
  '“E tudo quanto fizerdes, fazei-o de todo o coração, como '+
  'ao Senhor.” — Colossenses 3:23'));
 if(E.avaliacao.aviso)
  cartao.appendChild(el('p','jstop-objetivo',E.avaliacao.aviso));
 if(E.avaliacao.erro)
  cartao.appendChild(el('p','jstop-objetivo',E.avaliacao.erro));
 var lista=el('div','jstop-fim-lista');
 publica.jogadores.slice().sort(function(a,b){
  return (b.pontos||0)-(a.pontos||0)||
   (a.numero||99)-(b.numero||99);
 }).forEach(function(j){
  var campeao=campeoes.some(function(c){ return c.id===j.id; });
  var linha=el('div','jstop-fim-linha'+(campeao?' campeao':''));
  linha.appendChild(el('div','jstop-avatar',
   campeao?'🏆':j.emoji));
  var info=el('div','jstop-fim-info');
  info.appendChild(el('div','jstop-fim-nome',
   j.nome+(j.id===E.multi.meuId?' (você)':'')+(j.bot?' 🤖':'')));
  info.appendChild(el('div','jstop-fim-sub',
   '⭐ '+formatarPontos(j.pontos)+' pontos · '+
   (j.acertos||0)+' acertos · 🛑 '+(j.stops||0)+' STOPs'));
  linha.appendChild(info);
  if(!j.bot&&j.id!==E.multi.meuId){
   var chave=chaveVotoAvaliacao(publica.id,j.id);
   var voto=E.avaliacao.votos[chave];
   var enviando=!!E.avaliacao.enviando[chave];
   var botoes=el('div','jstop-avaliacao-botoes');
   var like=el('button','jstop-like',
    voto==='like'?'👍 Jogou bem ✓':'👍 Jogou bem');
   like.type='button';
   like.disabled=!!voto||enviando||
    E.avaliacao.estado!=='pronto'||!uuidValido(j.id);
   like.onclick=function(){ avaliarJogador(j,'like'); };
   var denunciar=el('button','jstop-denunciar',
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
  cartao.appendChild(el('p','jstop-objetivo',
   '👍/🚫 ainda está sendo ligado pelo criador. Por enquanto '+
   'ninguém é denunciado nem bloqueado por aqui.'));
 linhaBotoes(cartao,[
  {texto:'🔁 Jogar de novo',classe:'jstop-verde',fn:function(){
    if(E.multi.ativo){
     E.partida=null; E.publica=null; E.modo='lobby';
     anunciarSalaAberta(); desenhar();
    }else comecarPartidaSolo();
   }},
  {texto:'💬 Chat',classe:'jstop-azul',
   fn:function(){ abrirChatJanela(); }},
  {texto:'🚪 Sair',classe:'jstop-preto',fn:function(){
    sairDoJogo(); }}
 ]);
 corpo.appendChild(cartao);
}
// ===== Painel (menu ⋮ / regras / aviso ao criador) =====
function caixaPainel(){
 fecharPainel();
 var fundo=el('div','jstop-painel-fundo');
 fundo.id='jstop-painel';
 fundo.setAttribute('role','dialog');
 var caixa=el('div','jstop-painel');
 fundo.appendChild(caixa);
 fundo.onclick=function(ev){
  if(ev.target===fundo) fecharPainel(); };
 E.raiz.appendChild(fundo);
 return caixa;
}
function fecharPainel(){
 var painel=document.getElementById('jstop-painel');
 if(painel&&painel.parentNode)
  painel.parentNode.removeChild(painel);
}
function abrirMenu(){
 // Tres pontinhos do David: microfone, louvor, regras, sair.
 var caixa=caixaPainel();
 caixa.appendChild(el('h3','','⏸️ Pausado'));
 function item(texto,classe,fn){
  var b=el('button','jstop-menu-item '+classe,texto);
  b.type='button'; b.onclick=fn; caixa.appendChild(b);
 }
 item('▶ Continuar','jstop-azul',function(){ fecharPainel(); });
 item('💾 Salvar','jstop-amarelo',function(){
  salvarProgresso(obterProgresso()); salvarSnapshot();
  fecharPainel();
 });
 item(textoBotaoMicrofone(),'jstop-azul',function(){
  alternarMicrofone().then(function(){ if(E) abrirMenu(); });
 });
 var estadoMusica=null;
 try{ estadoMusica=window.RC_MIDIA?
  window.RC_MIDIA.estadoAtual():null; }catch(e){}
 item(estadoMusica&&estadoMusica.tocando?
   '⏸️ Pausar o louvor':'🎵 Retomar o louvor',
  'jstop-amarelo',function(){
   try{ if(window.RC_MIDIA) window.RC_MIDIA.alternarPausa(); }
   catch(e){}
   atualizarBotaoMusicaStop();
   abrirMenu();
  });
 item('📖 Regras','jstop-azul',function(){ abrirRegras(); });
 item('📣 Avise o criador','jstop-vermelho',function(){
  abrirAvisoCriador(); });
 item('🚪 Sair','jstop-preto',function(){
  fecharPainel(); sairDoJogo(); });
 item('Fechar','jstop-cinza',function(){ fecharPainel(); });
 caixa.appendChild(el('p','jstop-texto',
  'O microfone só transmite para quem está na mesma sala. '+
  'O louvor pausa e continua daqui, sem sair do jogo.'));
}
function abrirRegras(){
 var caixa=caixaPainel();
 caixa.appendChild(el('p','jstop-tag',TITULO.toUpperCase()));
 caixa.appendChild(el('h3','','📖 Regras'));
 REGRAS_STOP.forEach(function(regra){
  caixa.appendChild(el('p','jstop-regras-texto','• '+regra));
 });
 linhaBotoes(caixa,[{texto:'Entendi ✓',classe:'jstop-verde',
  fn:function(){ fecharPainel(); }}]);
}
function abrirAvisoCriador(){
 var caixa=caixaPainel();
 caixa.appendChild(el('h3','','📣 Avise o criador'));
 caixa.appendChild(el('p','jstop-texto',
  'Achou alguma resposta errada no juiz, ou algo quebrado? '+
  'Conte aqui que o criador lê. 🙏'));
 var campo=document.createElement('textarea');
 campo.maxLength=500;
 campo.placeholder=
  'Ex.: a palavra tal devia valer no tema Local';
 caixa.appendChild(campo);
 linhaBotoes(caixa,[
  {texto:'Enviar aviso',classe:'jstop-vermelho',fn:function(){
    var texto=(campo.value||'').trim();
    if(!texto) return;
    fecharPainel();
    mostrarAviso('Enviando o aviso... 🙏');
    enviarAvisoCriador(texto,function(ok){
     mostrarAviso(ok?'Obrigado! O criador foi avisado. 🙏'
      :'Aviso guardado neste aparelho; sobe quando houver conexão. 🙏');
    });
   }},
  {texto:'Fechar',classe:'jstop-preto',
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
 E.minhasRespostas=estado.minhasRespostas||
  ['','','','','','','',''];
 E.chat=estado.chat||[];
 // prazo novo para a fase restaurada, sem punir a pausa
 var p=E.partida;
 var duracao=p.fase==='roleta'?TEMPO_ROLETA:
  p.fase==='juiz'?TEMPO_JUIZ_TEMA:
  p.fase==='coleta'?TEMPO_COLETA:TEMPO_RODADA;
 p.prazoFim=Date.now()+duracao*1000;
 p.jogadores.forEach(function(j,i){
  if(j.bot){
   j.botStopEm=j.botPlano&&j.botPlano.every(function(r){
    return !!r; })?Date.now()+30000+i*7000:0;
   j.botChatEm=Date.now()+8000+i*5000;
  }
 });
 p.chatBotEm=Date.now()+15000;
 E.modo='partida';
 E.pausado=true;
 publicarEstado();
 desenhar();
 var caixa=caixaPainel();
 caixa.appendChild(el('h3','','🛑 Você voltou!'));
 caixa.appendChild(el('p','jstop-texto',
  'Sua partida estava pausada bem aqui. 🙏'));
 linhaBotoes(caixa,[
  {texto:'▶ Continuar',classe:'jstop-verde',fn:function(){
    fecharPainel();
    E.pausado=false;
    E.partida.prazoFim=Date.now()+duracao*1000;
    publicarEstado(); desenhar();
   }},
  {texto:'🚪 Sair do jogo',classe:'jstop-preto',
   fn:function(){ fecharPainel(); sairDoJogo(); }}
 ]);
 return true;
}
function iniciarJogoStop(container,callbacks){
 fecharInterno();
 callbacks=callbacks||{};
 E={
  raiz:container,callbacks:callbacks,corpo:null,
  modo:'verificando',pausado:false,
  totalSolo:4,tamanhoSala:10,completarBots:true,
  partida:null,publica:null,publicaRecebidaEm:0,
  avisoSala:'',aviso:'',minhasRespostas:['','','','','','','',''],
  campoFoco:null,tecladoAberto:false,campoTocou:false,
  chat:[],chatNaoLidas:0,chatAberto:false,rascunhoChat:'',
  chatAviso:'',progressoRegistrado:null,
  respostasEnviadasRodada:0,ultimaFraseBot:null,audio:null,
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
 var tela=el('div','jstop-tela');
 var topo=el('div','jstop-topo'); topo.id='jstop-topo-fixo';
 var voltar=el('button','jstop-btn-redondo','‹');
 voltar.type='button';
 voltar.setAttribute('aria-label','Voltar');
 voltar.onclick=function(){ sairDoJogo(); };
 var titulo=el('div','jstop-titulo');
 titulo.appendChild(el('b','','🛑 '+TITULO));
 titulo.appendChild(el('span','jstop-subtitulo',
  '8 temas da Bíblia · 2 a 10 jogadores'));
 var mic=el('button','jstop-btn-redondo','🔇');
 mic.type='button'; mic.id='jstop-microfone-topo';
 mic.setAttribute('aria-label',
  'Ativar microfone para conversar na sala');
 mic.onclick=function(){ alternarMicrofone(); };
 var musica=el('button','jstop-btn-redondo','🎵');
 musica.type='button'; musica.id='jstop-musica-topo';
 musica.setAttribute('aria-label','Pausar ou retomar o louvor');
 musica.onclick=function(){
  try{ if(window.RC_MIDIA) window.RC_MIDIA.alternarPausa(); }
  catch(e){}
  atualizarBotaoMusicaStop();
 };
 var menu=el('button','jstop-btn-redondo','⋮');
 menu.type='button'; menu.id='jstop-menu';
 menu.setAttribute('aria-label',
  'Menu: microfone, louvor, regras e sair');
 menu.onclick=function(){ abrirMenu(); };
 topo.append(voltar,titulo,mic,musica,menu);
 var corpo=el('div','jstop-corpo');
 E.corpo=corpo;
 var avisoVoz=el('div','jstop-aviso-voz');
 avisoVoz.id='jstop-voz-aviso'; avisoVoz.style.display='none';
 tela.append(topo,corpo,avisoVoz);
 container.appendChild(tela);
 E.timer=setInterval(tick,250);
 ligarVoltarOndeEstava();
 verificarStatusAvaliacao();
 atualizarBotaoMusicaStop();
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
function fecharJogoStop(){
 // fechar por fora (trocar de aba etc.) mantém o snapshot para
 // voltar exatamente onde estava
 if(E) salvarSnapshot();
 fecharInterno();
}
window.iniciarJogoStop=iniciarJogoStop;
window.fecharJogoStop=fecharJogoStop;
window.JOGO_STOP_DADOS={
 id:JOGO_ID,titulo:TITULO,descricao:DESCRICAO,
 finalRef:FINAL_REF,temas:TEMAS,regras:REGRAS_STOP,
 letras:LETRAS_JOGAVEIS,banco:BANCO,
 normalizar:normalizar,validarResposta:validarResposta,
 pontuarRodada:pontuarRodada,contemOfensa:contemOfensa,
 totalRodadas:TOTAL_RODADAS,tempoRodada:TEMPO_RODADA
};
})();
