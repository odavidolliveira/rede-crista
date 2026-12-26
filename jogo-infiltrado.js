// ===== Cidadão ou Infiltrado? (jogo animado multiplayer) =====
// Desenho do David (fotos do jogo casual): sala com jogadores em
// volta, palavra secreta no cartão de cima, rodadas de descrição,
// votação (Jesus chama, Deus no trono computa) e tela final
// revelando quem era cidadão e quem era
// infiltrado. Cidadãos recebem uma palavra da Bíblia; infiltrados
// recebem outra parecida. Descreva sem entregar a palavra, ouça os
// outros (microfone na sala) e vote em quem está infiltrado.
//
// Tela inicial de celular em pé: slogan em cima, 4 salas públicas
// padrão no meio para entrar direto (a primeira pessoa vira
// anfitriã) e botão Criar sala embaixo; código, convite e bots
// continuam logo depois.
// Sala por código via Supabase Realtime broadcast + presence, igual
// ao De dois em dois, sem SQL novo. 3 a 8 jogadores (8 = 6 cidadãos
// + 2 infiltrados; de 3 a 7 jogadores, só 1 infiltrado). Cada
// jogador tem 20 segundos por vez para falar 💬. Bots completam a
// sala e dá para jogar sozinho contra bots. Dois poderes secretos
// sorteados entre os cidadãos (nunca no infiltrado): Anjo 👼
// protege uma pessoa por votação (só com 4+ vivos) e Sacrifício 🐑
// morre junto e revela a palavra do infiltrado. No fim, cada jogador
// pode dar 👍 jogou bem ou 🚫 denunciar outro jogador (um voto por
// pessoa, nunca em si nem em bot); denunciar abre caixa de motivo
// (xingou, ofendeu, gritando...) e vai para o painel de
// moderação/criador avaliar. 10 denúncias de pessoas diferentes =
// 24h sem poder jogar, com cronômetro na tela de bloqueado.
// Microfone WebRTC com
// botão dentro do pause, igual ao Noé. Pause azul Continuar /
// amarelo Salvar / vermelho Avise o criador / preto Sair.
//
// API (quem chama é o index.html, igual aos outros jogos):
//   window.iniciarJogoInfiltrado(container, callbacks)
//   callbacks: obterProgresso(id), salvarProgresso(id,p),
//     mostrarVersiculo(ref, elemento), avisarCriador(info), aoSair(),
//     obterSupabase(), obterUsuario(), restaurarEstado (snapshot da
//     partida solo, para continuar onde estava, abrindo pausado).
// Progresso id 'infiltrado': {faseMaxima, concluiu (vitórias),
//   tentativas (partidas), pontos, vitoriasCidadao,
//   vitoriasInfiltrado, likesRecebidos}, merge pelo maior valor.
(function(){
'use strict';

var JOGO_ID='infiltrado';
var TITULO='Cidadão ou Infiltrado?';
var DESCRICAO='Descreva sua palavra da Bíblia sem entregá-la e descubra quem é o infiltrado.';
var FINAL_REF='Provérbios 12:22';

// Pares parecidos: [tema, palavra dos cidadãos, palavra dos
// infiltrados, dica cidadão 1, dica cidadão 2, dica infiltrado 1,
// dica infiltrado 2]. As dicas são o que os bots falam descrevendo.
var PARES=[
 ['Nomes da Bíblia','Moisés','Arão','Falou com Deus no monte','Abriu caminho no mar','Era irmão do líder','Fez um bezerro de ouro'],
 ['Nomes da Bíblia','Jacó','Esaú','Sonhou com uma escada pro céu','Teve muitos filhos','Era caçador','Vendeu algo por um prato de comida'],
 ['Nomes da Bíblia','Davi','Salomão','Tocava harpa','Venceu um gigante','Pediu sabedoria a Deus','Construiu o templo'],
 ['Nomes da Bíblia','Pedro','André','Andou sobre as águas','Negou três vezes','Era irmão de um pescador famoso','Levou o irmão até Jesus'],
 ['Nomes da Bíblia','Maria','Marta','Sentou aos pés de Jesus','Escolheu a melhor parte','Estava ocupada servindo','Reclamou que a irmã não ajudava'],
 ['Nomes da Bíblia','Rute','Noemi','Disse: o teu povo é o meu povo','Colheu espigas no campo','Perdeu o marido e os filhos','Voltou para Belém'],
 ['Nomes da Bíblia','Abraão','Isaque','Pai de muitas nações','Saiu da sua terra pela fé','Foi quase oferecido no monte','Era filho da promessa'],
 ['Nomes da Bíblia','José','Benjamim','Sonhava com feixes e estrelas','Foi vendido pelos irmãos','Era o caçula','A taça foi achada no saco dele'],
 ['Nomes da Bíblia','Elias','Eliseu','Foi levado num redemoinho','Orou e o fogo caiu do céu','Pediu porção dobrada','Fez o machado flutuar'],
 ['Nomes da Bíblia','Daniel','Jonas','Orava três vezes ao dia','Saiu vivo da cova dos leões','Fugiu de barco','Foi engolido por um grande peixe'],
 ['Nomes da Bíblia','Ester','Mardoqueu','Virou rainha','Arriscou a vida pelo povo','Não se curvava para Hamã','Criou a prima como filha'],
 ['Nomes da Bíblia','Adão','Eva','Foi formado do pó da terra','Deu nome aos animais','Foi enganada pela serpente','É chamada mãe de todos os viventes'],
 ['Nomes da Bíblia','Noé','Sem','Construiu uma arca enorme','Achou graça diante de Deus','Era filho do construtor da arca','Cobriu o pai com respeito'],
 ['Nomes da Bíblia','Samuel','Saul','Ouviu Deus chamar de noite','Ungiu dois reis','Era alto e bonito','Perdeu o reino por desobedecer'],
 ['Nomes da Bíblia','Sansão','Dalila','Tinha força nos cabelos','Derrubou as colunas do templo','Descobriu o segredo dele','Os filisteus pagaram a ela'],
 ['Nomes da Bíblia','Lázaro','Zaqueu','Jesus chamou ele para fora','Estava morto havia quatro dias','Subiu numa árvore','Era cobrador de impostos baixinho'],
 ['Nomes da Bíblia','Paulo','Barnabé','Caiu do cavalo no caminho','Escreveu muitas cartas','Era chamado filho da consolação','Apresentou o amigo aos apóstolos'],
 ['Nomes da Bíblia','Ana','Isabel','Orou chorando no templo','Pediu um filho a Deus','Era prima de Maria','O filho dela preparou o caminho'],
 ['Nomes da Bíblia','Gideão','Jefté','Pediu sinal com a lã','Venceu com 300 homens','Fez um voto apressado','Era juiz em Israel'],
 ['Nomes da Bíblia','Débora','Jael','Era juíza e profetisa','Cantou depois da vitória','Recebeu o general na tenda','Pegou uma estaca de tenda'],
 ['Quem é quem','Deus','Jesus','Criou o céu e a terra','É o Pai','Nasceu em Belém','Andou sobre as águas'],
 ['Céu','Anjo','Querubim','É mensageiro de Deus','Apareceu a Maria','Guardava a entrada do Éden','Tem asas e guarda lugares santos'],
 ['Céu','Serafim','Arcanjo','Tem seis asas','Clama: santo, santo, santo','É chefe dos anjos','Luta pelo povo de Deus'],
 ['Lugares','Belém','Nazaré','Cidade onde Jesus nasceu','Cidade de Davi','Cidade onde Jesus cresceu','Disseram: pode vir algo bom de lá?'],
 ['Lugares','Jerusalém','Betânia','Cidade do templo','Jesus chorou sobre ela','Aldeia de Marta e Maria','Fica perto do monte das Oliveiras'],
 ['Lugares','Rio Jordão','Mar Vermelho','Jesus foi batizado nele','Naamã mergulhou sete vezes','O povo passou a pé enxuto','As águas se abriram com o cajado'],
 ['Lugares','Arca','Tabernáculo','Flutuou sobre as águas','Guardou os animais de dois em dois','Era tenda de encontro no deserto','Tinha o Santo dos Santos'],
 ['Lugares','Templo','Sinagoga','Salomão construiu o primeiro','Tinha altar de sacrifícios','Lugar de leitura da Lei no sábado','Jesus ensinou em várias delas'],
 ['Coisas da Bíblia','Maná','Pão','Caía do céu de manhã','Comida no deserto','Jesus multiplicou cinco deles','Na Ceia, Jesus partiu'],
 ['Coisas da Bíblia','Cordeiro','Ovelha','Jesus é chamado assim de Deus','Sem defeito para o sacrifício','O pastor deixa as 99 por uma','Se perde e o pastor procura'],
 ['Coisas da Bíblia','Pomba','Corvo','Desceu sobre Jesus no batismo','Voltou com ramo de oliveira','Noé soltou primeiro','Alimentou Elias no ribeiro'],
 ['Coisas da Bíblia','Cruz','Coroa de espinhos','Jesus morreu nela','Simão ajudou a carregar','Puseram na cabeça de Jesus','Era zombaria dos soldados'],
 ['Coisas da Bíblia','Batismo','Santa Ceia','É nas águas','João fazia no rio','Tem pão e cálice','Jesus instituiu na última noite'],
 ['Coisas da Bíblia','Salmo','Provérbio','É canto de louvor','Davi escreveu muitos','É ditado de sabedoria','Salomão reuniu muitos deles'],
 ['Coisas da Bíblia','Funda','Espada','Davi usou contra o gigante','Gira e solta a pedra','Pedro cortou uma orelha com ela','Golias tinha uma grande'],
 ['Coisas da Bíblia','Harpa','Trombeta','Davi tocava para Saul','Instrumento de cordas','Tocou e os muros caíram','Anuncia a volta de Jesus'],
 ['Coisas da Bíblia','Azeite','Vinho','A viúva encheu as vasilhas','Unge reis e sacerdotes','Jesus transformou água nisso','Nas bodas de Caná faltou'],
 ['Coisas da Bíblia','Rede','Barco','Pescadores lançavam no lago','Veio cheia de peixes','Jesus dormiu num durante a tempestade','Pedro pescava com um'],
 ['Coisas da Bíblia','Semente','Trigo','Cai em vários solos','Cresce e vira planta','Separa do joio na colheita','Vira farinha e pão'],
 ['Coisas da Bíblia','Videira','Ramo','Jesus disse: eu sou a verdadeira','Dá uvas','Precisa estar ligado para frutificar','O Pai poda para dar mais fruto'],
 ['Coisas da Bíblia','Luz','Sal','Jesus disse: vocês são a do mundo','Não se esconde debaixo da vasilha','Tempera a comida','Se perder o sabor, não serve'],
 ['Coisas da Bíblia','Deserto','Monte','Jesus jejuou 40 dias lá','O povo andou 40 anos','Jesus orava sozinho lá em cima','Moisés recebeu a Lei num deles'],
 ['Coisas da Bíblia','Tábuas da Lei','Rolo','Eram duas de pedra','Dez mandamentos escritos','Jesus abriu um na sinagoga','Isaías foi lido num deles']
];

var BOTS=[
 {nome:'Maria',emoji:'🌸'},{nome:'João',emoji:'🐟'},
 {nome:'Ana',emoji:'🕊️'},{nome:'Lucas',emoji:'📜'},
 {nome:'Sara',emoji:'⭐'},{nome:'Tiago',emoji:'⚓'},
 {nome:'Lídia',emoji:'🧵'},{nome:'Elias',emoji:'🔥'}
];
var TEMPO_SORTEIO=3, TEMPO_PALAVRA=12, TEMPO_DESCRICAO=20,
    TEMPO_CHAMADA=3, TEMPO_VOTACAO=10, TEMPO_COMPUTANDO=5,
    TEMPO_RESULTADO=6;
var SLOGAN='Descubra quem está escondendo a verdade — com Jesus, '+
 'a Verdade liberta. ✝️';
// Salas públicas fixas da tela inicial: entrar direto, sem código.
// O código interno só nomeia o canal; na tela aparece o nome.
var SALAS_PADRAO=[
 {codigo:'PADRAO1',nome:'Sala Belém',emoji:'⭐'},
 {codigo:'PADRAO2',nome:'Sala Nazaré',emoji:'🏠'},
 {codigo:'PADRAO3',nome:'Sala Jerusalém',emoji:'🕊️'},
 {codigo:'PADRAO4',nome:'Sala Betânia',emoji:'🌿'}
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
function infiltradosPara(total){ return total>=8?2:1; }

var CSS_JI=[
'.ji-tela{position:fixed;inset:0;z-index:999;overflow:hidden;display:flex;flex-direction:column;font-family:Poppins,Noto Color Emoji,Segoe UI Emoji,Apple Color Emoji,Arial,sans-serif;background:linear-gradient(180deg,#7ec3f2 0%,#4a9fe0 45%,#2b6cb0 100%);color:#fff}',
'.ji-tela button,.ji-tela input,.ji-tela textarea{font-family:inherit;font-weight:600}',
'.ji-topo{display:flex;align-items:center;gap:8px;padding:10px 12px;flex:none}',
'.ji-topo h2{margin:0;font-size:19px;flex:1;text-shadow:0 2px 6px rgba(0,40,80,.45);min-width:0}',
'.ji-btn-redondo{width:46px;height:46px;flex:none;border-radius:50%;border:2px solid rgba(255,255,255,.7);background:rgba(255,255,255,.9);color:#123a5c;font-size:18px;cursor:pointer;line-height:1}',
'.ji-btn-redondo.ji-mic-ligado{background:#2e8a4f;color:#fff;border-color:#bff0cf}',
'.ji-btn-redondo.ji-falando{box-shadow:0 0 0 4px rgba(46,204,113,.85)}',
'.ji-corpo{flex:1;min-height:0;overflow:auto;padding:4px 12px 16px;box-sizing:border-box;-webkit-overflow-scrolling:touch}',
'.ji-cartao{background:rgba(255,255,255,.96);color:#173a5e;border-radius:18px;padding:16px;max-width:620px;margin:8px auto;box-shadow:0 10px 26px rgba(0,40,80,.35);box-sizing:border-box;overflow-wrap:break-word}',
'.ji-cartao h3{margin:2px 0 8px;font-size:22px;color:#123a5c}',
'.ji-tag{letter-spacing:2px;font-size:11.5px;font-weight:800;color:#b7791f;margin:0}',
'.ji-texto{font-size:15.5px;line-height:1.55}',
'.ji-objetivo{font-size:14px;color:#1a73c9;font-weight:bold;line-height:1.5}',
'.ji-palavra{font-size:clamp(30px,9vw,44px);font-weight:800;color:#1a5fb4;text-align:center;margin:10px 0 2px;line-height:1.15}',
'.ji-papel{text-align:center;font-weight:800;font-size:15px;margin:2px 0 8px}',
'.ji-papel.cidadao{color:#2e8a4f}.ji-papel.infiltrado{color:#c92b3a}',
'.ji-tempo{display:inline-flex;align-items:center;justify-content:center;width:52px;height:52px;border-radius:50%;border:4px solid #57b6f2;background:#eaf6ff;color:#1a5fb4;font-weight:800;font-size:16px;flex:none}',
'.ji-linha-palavra{display:flex;align-items:center;gap:12px}',
'.ji-linha-palavra .ji-cresce{flex:1;min-width:0}',
'.ji-jogadores{display:grid;grid-template-columns:repeat(4,1fr);gap:10px 6px;max-width:620px;margin:12px auto}',
'.ji-jogador{position:relative;text-align:center;min-width:0}',
'.ji-avatar{position:relative;width:58px;height:58px;margin:0 auto;border-radius:50%;background:linear-gradient(160deg,#fff,#dceeff);border:3px solid rgba(255,255,255,.9);display:flex;align-items:center;justify-content:center;font-size:29px;box-shadow:0 5px 12px rgba(0,40,80,.35)}',
'.ji-jogador.vez .ji-avatar{border-color:#ffd94d;box-shadow:0 0 0 4px rgba(255,217,77,.75),0 5px 12px rgba(0,40,80,.35)}',
'.ji-jogador.falando .ji-avatar{box-shadow:0 0 0 4px rgba(46,204,113,.9)}',
'.ji-jogador.fora{opacity:.45;filter:grayscale(.8)}',
'.ji-num{position:absolute;top:-5px;left:-5px;background:#2b6cb0;color:#fff;border:2px solid #fff;border-radius:50%;width:22px;height:22px;font-size:12px;font-weight:800;display:flex;align-items:center;justify-content:center}',
'.ji-nome{font-size:12px;font-weight:700;margin-top:4px;text-shadow:0 1px 4px rgba(0,40,80,.6);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.ji-selo{font-size:10.5px;font-weight:800;border-radius:999px;padding:1px 8px;display:inline-block;margin-top:2px}',
'.ji-selo.cidadao{background:#2e8a4f;color:#fff}.ji-selo.infiltrado{background:#c92b3a;color:#fff}',
'.ji-chat{max-width:620px;margin:8px auto;display:flex;flex-direction:column;gap:7px}',
'.ji-msg{background:rgba(10,35,60,.72);border-radius:14px;padding:9px 13px;font-size:14.5px;line-height:1.45;overflow-wrap:break-word}',
'.ji-msg b{color:#ffd94d}',
'.ji-msg.juiz{background:rgba(255,248,230,.96);color:#4a3319}.ji-msg.juiz b{color:#b7791f}',
'.ji-entrada{display:flex;gap:8px;max-width:620px;margin:8px auto}',
'.ji-entrada input{flex:1;min-width:0;border:0;border-radius:999px;padding:13px 16px;font-size:16px}',
'.ji-linha-botoes{display:flex;gap:10px;flex-wrap:wrap;margin-top:14px}',
'.ji-linha-botoes button{flex:1;min-width:min(140px,100%);border:0;border-radius:12px;padding:15px 16px;font-size:16px;font-weight:bold;cursor:pointer;color:#fff;overflow-wrap:break-word;white-space:normal}',
'.ji-azul{background:#1a73c9}.ji-vermelho{background:#c92b3a}.ji-amarelo{background:#e8b93d;color:#3a2c00!important}.ji-preto{background:#111}.ji-verde{background:#2e8a4f}.ji-cinza{background:#5b6b7c}',
'.ji-linha-botoes button:disabled{opacity:.55;cursor:default}',
'.ji-chips{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}',
'.ji-chip{border:2px solid #b9d6f2;background:#eaf6ff;color:#123a5c;border-radius:999px;padding:9px 16px;font-size:15px;cursor:pointer}',
'.ji-chip.ativo{background:#1a73c9;color:#fff;border-color:#1a73c9}',
'.ji-codigo{font-size:38px;font-weight:800;letter-spacing:6px;text-align:center;color:#1a5fb4;background:#eaf6ff;border:2px dashed #57b6f2;border-radius:16px;padding:12px;margin:10px 0}',
'.ji-entrada-codigo{width:100%;box-sizing:border-box;text-align:center;font-size:24px;letter-spacing:5px;text-transform:uppercase;border:2px solid #b9d6f2;border-radius:14px;padding:13px}',
'.ji-slogan{font-size:17px;line-height:1.5;font-weight:700;color:#123a5c}',
'.ji-salas-padrao{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0 4px}',
'.ji-sala-padrao{border:2px solid #b9d6f2;background:linear-gradient(160deg,#ffffff,#eaf6ff);color:#123a5c;border-radius:16px;padding:14px 10px;cursor:pointer;text-align:center;box-shadow:0 5px 12px rgba(0,40,80,.18);overflow-wrap:break-word}',
'.ji-sala-padrao:active{transform:scale(.98)}',
'.ji-sala-emoji{display:block;font-size:32px;line-height:1.15}',
'.ji-sala-nome{display:block;font-size:16px;font-weight:800;margin-top:4px}',
'.ji-sala-dentro{display:block;font-size:12.5px;font-weight:700;color:#1a73c9;margin-top:3px}',
'.ji-sala-entrar{display:inline-block;margin-top:8px;background:#2e8a4f;color:#fff;border-radius:999px;padding:6px 16px;font-size:14px;font-weight:800}',
'.ji-salas-abertas{display:flex;flex-direction:column;gap:9px;margin-top:10px}',
'.ji-sala-aberta{display:flex;align-items:center;gap:10px;width:100%;box-sizing:border-box;border:2px solid #b9d6f2;background:#eaf6ff;color:#123a5c;border-radius:14px;padding:12px;cursor:pointer;text-align:left;overflow-wrap:break-word}',
'.ji-sala-aberta .ji-cresce{flex:1;min-width:0}',
'.ji-sala-aberta b{display:block;font-size:15.5px}',
'.ji-sala-aberta span{font-size:12.5px;font-weight:700;color:#1a73c9}',
'.ji-sala-aberta .ji-sala-entrar{margin-top:0;flex:none}',
'.ji-votos{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-top:10px}',
'.ji-voto{border:2px solid #b9d6f2;background:#eaf6ff;color:#123a5c;border-radius:14px;padding:13px 10px;font-size:15.5px;cursor:pointer;overflow-wrap:break-word}',
'.ji-voto.escolhido{background:#c92b3a;border-color:#c92b3a;color:#fff}',
'.ji-voto:disabled{opacity:.55;cursor:default}',
'.ji-final-titulo{text-align:center;font-size:clamp(24px,7vw,34px);font-weight:800;margin:10px 0;text-shadow:0 3px 10px rgba(0,40,80,.55)}',
'.ji-revelados{display:grid;grid-template-columns:1fr 1fr;gap:10px;max-width:620px;margin:10px auto}',
'.ji-revelado{border-radius:16px;padding:12px;color:#fff;box-shadow:0 8px 18px rgba(0,40,80,.35);overflow-wrap:break-word}',
'.ji-revelado.cidadao{background:linear-gradient(140deg,#2b6cb0,#1a4a7a)}',
'.ji-revelado.infiltrado{background:linear-gradient(140deg,#d64550,#8f1d2c)}',
'.ji-revelado .ji-avatar{width:46px;height:46px;font-size:23px;margin:0}',
'.ji-tela.inimigo-venceu{background:linear-gradient(180deg,#5c0a12 0%,#a3121f 48%,#3d050a 100%)}',
'.ji-tela.cidadaos-venceram{background:linear-gradient(180deg,#8fd0ff 0%,#3f9be0 48%,#1a5fb4 100%)}',
'.ji-jesus-ovelhas{text-align:center;margin:12px auto 4px;max-width:620px;padding:16px 12px 10px;border-radius:20px;background:linear-gradient(180deg,rgba(255,255,255,.92),rgba(220,238,255,.88));color:#123a5c;box-shadow:0 10px 26px rgba(0,40,80,.35)}',
'.ji-jesus-cena{font-size:52px;line-height:1.2}',
'.ji-ovelha{display:inline-block;animation:ji-pula 1s ease-in-out infinite alternate}',
'.ji-ovelha:nth-child(3){animation-delay:.3s}.ji-ovelha:nth-child(4){animation-delay:.6s}',
'@keyframes ji-pula{from{transform:translateY(0)}to{transform:translateY(-8px)}}',
'.ji-cidadaos-rodada{display:flex;justify-content:center;gap:14px;flex-wrap:wrap;margin-top:10px}',
'.ji-cidadao-perfil{text-align:center;min-width:76px}',
'.ji-cidadao-perfil .ji-avatar{width:56px;height:56px;font-size:29px;border-color:#ffd94d}',
'.ji-cidadao-nome{font-weight:800;font-size:13.5px;margin-top:5px;color:#123a5c;overflow-wrap:break-word}',
'.ji-tronos{display:flex;justify-content:center;gap:18px;flex-wrap:wrap;margin:14px auto 6px;max-width:620px}',
'.ji-trono{position:relative;text-align:center;padding:26px 18px 14px;min-width:132px;border-radius:18px 18px 10px 10px;background:linear-gradient(180deg,#7a1020,#2b0208);border:3px solid #ffb347;box-shadow:0 0 26px rgba(255,90,0,.75),inset 0 0 24px rgba(255,60,0,.45)}',
'.ji-trono .ji-avatar{width:64px;height:64px;font-size:34px;margin:0 auto;border-color:#ffd94d;background:radial-gradient(circle,#fff3d6,#ffb347)}',
'.ji-trono-nome{font-weight:800;font-size:15px;margin-top:7px;text-shadow:0 2px 6px #000;overflow-wrap:break-word}',
'.ji-trono-base{font-size:30px;line-height:1.1;margin-top:2px}',
'.ji-chamas{position:absolute;left:0;right:0;top:-16px;font-size:26px;letter-spacing:4px;animation:ji-fogo .55s ease-in-out infinite alternate}',
'.ji-chamas.baixo{top:auto;bottom:-13px;animation-delay:.25s}',
'@keyframes ji-fogo{from{transform:scaleY(.86) translateY(2px);filter:brightness(.9)}to{transform:scaleY(1.14) translateY(-3px);filter:brightness(1.3)}}',
'.ji-aviso-voz{position:absolute;left:50%;transform:translateX(-50%);bottom:14px;z-index:9;width:max-content;max-width:92vw;box-sizing:border-box;background:rgba(10,35,60,.94);color:#fff;border-radius:999px;padding:9px 16px;font-size:13.5px;font-weight:700;text-align:center;box-shadow:0 8px 22px rgba(0,0,0,.4)}',
'.ji-painel{position:absolute;inset:0;z-index:8;display:flex;align-items:center;justify-content:center;background:rgba(5,25,45,.55);padding:16px;box-sizing:border-box}',
'.ji-caixa{background:rgba(13,32,54,.97);color:#eef4fb;border:1px solid rgba(255,255,255,.25);border-radius:18px;padding:20px 22px;max-width:620px;width:100%;max-height:94dvh;overflow:auto;overflow-wrap:break-word;box-shadow:0 18px 50px rgba(0,0,0,.5);box-sizing:border-box}',
'.ji-caixa h3{margin:4px 0 8px;font-size:23px;color:#fff}',
'.ji-caixa .ji-tag{color:#ffd94d}',
'.ji-caixa textarea{width:100%;box-sizing:border-box;border-radius:10px;padding:10px;font-size:16px}',
'.ji-slogan-topo{max-width:620px;margin:2px auto 8px;text-align:center;font-weight:700;font-size:14.5px;line-height:1.45;text-shadow:0 2px 6px rgba(0,40,80,.55)}',
'.ji-mesa{display:grid;grid-template-columns:1fr auto 1fr;gap:8px;align-items:center;max-width:620px;margin:12px auto}',
'.ji-coluna-assentos{display:flex;flex-direction:column;gap:10px}',
'.ji-centro-mesa{text-align:center;font-size:38px;line-height:1.25;padding:14px 6px;border-radius:50%;background:rgba(255,255,255,.22);border:2px dashed rgba(255,255,255,.65);min-width:74px}',
'.ji-centro-mesa span{display:block;font-size:11px;font-weight:800;letter-spacing:1px}',
'.ji-assento{border:0;background:transparent;color:#fff;cursor:pointer;padding:2px;font-family:inherit}',
'.ji-assento:disabled{cursor:default;opacity:.92}',
'.ji-assento.vazio .ji-avatar{background:rgba(255,255,255,.28);border-style:dashed;font-size:22px}',
'.ji-assento.meu .ji-avatar{border-color:#2ecc71;box-shadow:0 0 0 4px rgba(46,204,113,.8)}',
'.ji-assento .ji-nome{font-size:12px}',
'.ji-cena-juiz{text-align:center;padding:18px 12px;border-radius:20px;background:linear-gradient(180deg,rgba(255,248,230,.97),rgba(255,236,190,.94));color:#4a3319;box-shadow:0 10px 26px rgba(0,40,80,.35);margin:10px 0}',
'.ji-cena-juiz .ji-figura{font-size:64px;line-height:1.15;display:block}',
'.ji-cena-juiz .ji-fala{font-size:clamp(21px,6vw,30px);font-weight:800;margin-top:6px}',
'.ji-cena-juiz.vermelha{background:linear-gradient(180deg,#5c0a12,#a3121f);color:#fff}',
'.ji-luz-trono{display:block;font-size:34px;animation:ji-luz 1s ease-in-out infinite alternate}',
'@keyframes ji-luz{from{opacity:.45;transform:scale(.92)}to{opacity:1;transform:scale(1.12)}}',
'.ji-sorteando{font-size:52px;text-align:center;animation:ji-gira 1.1s ease-in-out infinite alternate}',
'@keyframes ji-gira{from{transform:rotate(-7deg) scale(.94)}to{transform:rotate(7deg) scale(1.06)}}',
'.ji-dancando{display:inline-block;animation:ji-danca .45s ease-in-out infinite alternate}',
'@keyframes ji-danca{from{transform:rotate(-10deg) translateY(0)}to{transform:rotate(10deg) translateY(-10px)}}',
'.ji-barra-pular{position:sticky;bottom:0;max-width:620px;margin:10px auto 0;padding:8px 0 2px}',
'.ji-barra-pular button{width:100%;border:0;border-radius:14px;padding:16px;font-size:17px;font-weight:800;color:#fff;background:#5b6b7c;cursor:pointer;box-shadow:0 8px 20px rgba(0,40,80,.4)}',
'.ji-poder-secreto{text-align:center;font-weight:800;font-size:14px;margin:2px 0 8px;color:#7c4a03;background:#fff3d6;border:2px dashed #e8b93d;border-radius:999px;padding:6px 12px}',
'.ji-palavra-revelada{max-width:620px;margin:8px auto;text-align:center;font-weight:800;font-size:17px;color:#fff;background:linear-gradient(135deg,#d64550,#8f1d2c);border:2px solid #ffd94d;border-radius:14px;padding:11px 14px;box-shadow:0 8px 20px rgba(0,40,80,.4);overflow-wrap:break-word}',
'.ji-poder-caixa{max-width:620px;margin:10px auto;background:rgba(255,248,230,.97);color:#4a3319;border:2px dashed #e8b93d;border-radius:16px;padding:14px;box-shadow:0 8px 20px rgba(0,40,80,.3);box-sizing:border-box}',
'.ji-poder-caixa h4{margin:0 0 6px;font-size:17px}',
'.ji-poder-caixa p{margin:0 0 8px;font-size:14px;line-height:1.5}',
'.ji-voto.protegido-escolhido{background:#2e8a4f;border-color:#2e8a4f;color:#fff}',
'.ji-sacrificio{width:100%;border:0;border-radius:14px;padding:15px;font-size:16px;font-weight:800;color:#fff;background:linear-gradient(135deg,#d64550,#8f1d2c);cursor:pointer;box-shadow:0 8px 20px rgba(0,40,80,.35)}',
'.ji-sacrificio.armado{background:linear-gradient(135deg,#8f1d2c,#5c0a12);outline:3px solid #ffd94d}',
'.ji-sacrificio:disabled{opacity:.55;cursor:default}',
'.ji-avaliacao-lista{display:flex;flex-direction:column;gap:9px;margin-top:10px}',
'.ji-avaliacao-linha{display:flex;align-items:center;gap:10px;background:#eaf6ff;border:2px solid #b9d6f2;border-radius:14px;padding:10px;box-sizing:border-box}',
'.ji-avaliacao-linha .ji-avatar{width:46px;height:46px;font-size:23px;margin:0;flex:none}',
'.ji-avaliacao-info{flex:1;min-width:0;overflow-wrap:break-word}',
'.ji-avaliacao-nome{font-weight:800;color:#123a5c}',
'.ji-avaliacao-sub{font-size:12.5px;font-weight:700;color:#1a73c9}',
'.ji-avaliacao-botoes{display:flex;gap:7px;flex:none}',
'.ji-avaliacao-botoes button{border:0;border-radius:999px;padding:11px 13px;font-size:14px;font-weight:800;cursor:pointer;color:#fff}',
'.ji-like{background:#2e8a4f}.ji-denunciar{background:#c92b3a}',
'.ji-avaliacao-botoes button:disabled{opacity:.5;cursor:default}',
'.ji-avaliacao-botoes button.escolhido{outline:3px solid #ffd94d;opacity:1}',
'.ji-bloqueio-tempo{font-size:clamp(34px,11vw,54px);font-weight:800;text-align:center;color:#c92b3a;margin:12px 0;font-variant-numeric:tabular-nums}',
'.ji-motivo-chips{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}',
'.ji-motivo-chips button{border:2px solid rgba(255,255,255,.45);background:rgba(255,255,255,.14);color:#fff;border-radius:999px;padding:8px 13px;font-size:14px;cursor:pointer}',
'@media (max-width:380px){.ji-avatar{width:50px;height:50px;font-size:25px}.ji-jogadores{gap:8px 4px}.ji-avaliacao-linha{align-items:flex-start}.ji-avaliacao-botoes{flex-direction:column}}',
'@media (prefers-reduced-motion: reduce){.ji-tela *{animation:none!important;transition:none!important}}'
].join('\n');

function injetarCss(){
 if(document.getElementById('jogo-infiltrado-css')) return;
 var style=document.createElement('style');
 style.id='jogo-infiltrado-css';
 style.textContent=CSS_JI;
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
  tentativas:p.tentativas||0,pontos:p.pontos||0,
  vitoriasCidadao:p.vitoriasCidadao||0,
  vitoriasInfiltrado:p.vitoriasInfiltrado||0,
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
// O servidor (RPCs no supabase.sql) guarda as avaliações: um voto
// por pessoa em cada partida, denúncia com motivo indo para o
// painel de moderação/criador, e 10 denúncias de pessoas diferentes
// bloqueiam o jogo por 24h. Antes do SQL rodar (ou sem internet),
// o jogo degrada honesto: botões desligados com aviso, sem fingir
// que denunciou nem que bloqueou ninguém.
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
 var cartao=el('div','ji-cartao');
 cartao.appendChild(el('p','ji-tag','CIDADÃO OU INFILTRADO?'));
 cartao.appendChild(el('h3','','🚫 Você está bloqueado'));
 cartao.appendChild(el('p','ji-texto',
  'Você recebeu 10 denúncias de jogadores diferentes, então '+
  'está bloqueado por 24 horas nos jogos multiplayer (este e '+
  'o De dois em dois junto). A moderação e o criador avaliam '+
  'os motivos no painel.'));
 var tempo=el('div','ji-bloqueio-tempo',
  formatarRestante(E.avaliacao.bloqueadoAte-Date.now()));
 tempo.id='ji-bloqueio-tempo';
 cartao.appendChild(tempo);
 cartao.appendChild(el('p','ji-texto',
  'Tempo restante do bloqueio. Na aba Jogos, os jogos de '+
  '1 jogador continuam liberados. 🙏'));
 linhaBotoes(cartao,[
  {texto:'Atualizar',classe:'ji-azul',fn:function(){
    verificarStatusAvaliacao().then(function(){ desenhar(); }); }},
  {texto:'Voltar',classe:'ji-preto',fn:function(){
    fecharInterno(true); }}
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
 caixa.appendChild(el('p','ji-tag','DENUNCIAR JOGADOR'));
 caixa.appendChild(el('h3','','🚫 Denunciar '+jogador.nome));
 caixa.appendChild(el('p','',
  'Conte o motivo: a denúncia vai para a moderação e o criador '+
  'avaliarem no painel. Com 10 denúncias de pessoas diferentes, '+
  'o jogador fica 24 horas sem poder jogar.'));
 var texto=document.createElement('textarea');
 texto.id='ji-denuncia-motivo'; texto.rows=4; texto.maxLength=300;
 texto.placeholder='Ex.: xingou, ofendeu, ficou gritando no jogo...';
 var chips=el('div','ji-motivo-chips');
 ['Xingou','Ofendeu','Gritando no jogo'].forEach(function(exemplo){
  var chip=el('button','',exemplo); chip.type='button';
  chip.onclick=function(){
   texto.value=exemplo;
   try{ texto.focus(); }catch(e){}
  };
  chips.appendChild(chip);
 });
 caixa.appendChild(chips);
 caixa.appendChild(texto);
 var erro=el('p',''); erro.id='ji-denuncia-erro';
 erro.style.color='#ffb3ab'; erro.style.fontWeight='700';
 caixa.appendChild(erro);
 linhaBotoes(caixa,[
  {texto:'Enviar denúncia',classe:'ji-vermelho',fn:function(){
    var motivo=texto.value.trim();
    if(motivo.length<3){
     erro.textContent='Escreva o motivo da denúncia.';
     try{ texto.focus(); }catch(e){}
     return;
    }
    fecharPainel();
    avaliarJogador(jogador,'denuncia',motivo);
   }},
  {texto:'Cancelar',classe:'ji-preto',fn:function(){
    fecharPainel(); }}
 ]);
 try{ texto.focus(); }catch(e){}
}
function desenharAvaliacaoFinal(corpo,publica){
 var cartao=el('div','ji-cartao');
 cartao.appendChild(el('h3','','⭐ Como foi jogar com cada um?'));
 cartao.appendChild(el('p','ji-texto',
  'Dê 👍 para quem jogou bem ou 🚫 denuncie quem desrespeitou. '+
  'Um voto por pessoa nesta partida. Denúncia pede o motivo e '+
  'vai para a moderação e o criador avaliarem no painel; com 10 '+
  'denúncias de pessoas diferentes, o jogador fica 24 horas sem '+
  'poder jogar.'));
 if(E.avaliacao.estado==='carregando')
  cartao.appendChild(el('p','ji-objetivo','Conferindo... 🙏'));
 else if(E.avaliacao.estado!=='pronto')
  cartao.appendChild(el('p','ji-objetivo',
   '👍/🚫 ainda está sendo ligado pelo criador. Por enquanto '+
   'ninguém é denunciado nem bloqueado por aqui.'));
 if(E.avaliacao.aviso)
  cartao.appendChild(el('p','ji-objetivo',E.avaliacao.aviso));
 if(E.avaliacao.erro)
  cartao.appendChild(el('p','ji-objetivo',E.avaliacao.erro));
 var lista=el('div','ji-avaliacao-lista');
 publica.jogadores.forEach(function(j){
  var linha=el('div','ji-avaliacao-linha');
  linha.appendChild(el('div','ji-avatar',j.emoji));
  var info=el('div','ji-avaliacao-info');
  info.appendChild(el('div','ji-avaliacao-nome',
   j.nome+(j.id===E.multi.meuId?' (você)':'')+(j.bot?' 🤖':'')));
  info.appendChild(el('div','ji-avaliacao-sub',
   (j.papel==='infiltrado'?'Infiltrado 🕵️':'Cidadão 🏠')+
   (j.bot?' · bot não recebe avaliação':
    j.id===E.multi.meuId?' · você não se avalia':'')));
  linha.appendChild(info);
  if(!j.bot&&j.id!==E.multi.meuId){
   var chave=chaveVotoAvaliacao(publica.id,j.id);
   var voto=E.avaliacao.votos[chave];
   var enviando=!!E.avaliacao.enviando[chave];
   var botoes=el('div','ji-avaliacao-botoes');
   var like=el('button','ji-like'+(voto==='like'?' escolhido':''),
    voto==='like'?'👍 Jogou bem ✓':'👍 Jogou bem');
   like.type='button';
   like.disabled=!!voto||enviando||E.avaliacao.estado!=='pronto'||
    !uuidValido(j.id);
   like.onclick=function(){ avaliarJogador(j,'like'); };
   var denunciar=el('button',
    'ji-denunciar'+(voto==='denuncia'?' escolhido':''),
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
function salvarSnapshot(){
 if(!E||E.multi.ativo||!E.partida||E.partida.fase==='fim') return;
 try{
  localStorage.setItem(CHAVE_SNAPSHOT,JSON.stringify({
   jogo:JOGO_ID,fase:0,salvoEm:Date.now(),
   estado:{partida:E.partida,segredo:E.segredo,totalSolo:E.totalSolo}
  }));
 }catch(e){}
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
  numero:numero||0,vivo:true,
  papel:null,palavra:null,pronto:false,votouEm:null,
  papelRevelado:null,botAcaoEm:0,botPoderEm:0,
  poder:null,poderUsado:false};
}
function comecarPartida(jogadores){
 jogadores=jogadores.slice().sort(function(a,b){
  return (a.numero||99)-(b.numero||99); });
 jogadores.forEach(function(j,i){ if(!j.numero) j.numero=i+1; });
 var total=jogadores.length;
 var par=escolher(PARES.filter(function(p){ return p!==E.ultimoPar; }));
 E.ultimoPar=par;
 // Tudo sorteado: o par, qual palavra do par fica com os cidadãos
 // (a outra vai para os infiltrados) e quem são os infiltrados.
 // Quem começa a falar também é sorteado a cada rodada em
 // iniciarRodadaDescricao (ordem embaralhada).
 var parInvertido=Math.random()<0.5;
 var palavraCidadao=parInvertido?par[2]:par[1];
 var palavraInfiltrado=parInvertido?par[1]:par[2];
 var qtdInf=infiltradosPara(total);
 var idsInf=embaralhar(jogadores.map(function(j){ return j.id; }))
  .slice(0,qtdInf);
 jogadores.forEach(function(j){
  j.vivo=true; j.pronto=!!j.bot; j.votouEm=null; j.papelRevelado=null;
  j.poder=null; j.poderUsado=false;
  if(idsInf.indexOf(j.id)>=0){ j.papel='infiltrado'; j.palavra=palavraInfiltrado; }
  else{ j.papel='cidadao'; j.palavra=palavraCidadao; }
 });
 // Dois poderes secretos, sorteados entre os cidadãos — NUNCA no
 // infiltrado, e em pessoas diferentes: Anjo 👼 e Sacrifício 🐑.
 var cidadaosSorteio=embaralhar(jogadores.filter(function(j){
  return j.papel==='cidadao'; }));
 if(cidadaosSorteio[0]) cidadaosSorteio[0].poder='anjo';
 if(cidadaosSorteio[1]) cidadaosSorteio[1].poder='sacrificio';
 E.partida={
  id:'p'+Date.now().toString(36)+Math.floor(Math.random()*1e6).toString(36),
  jogadores:jogadores,par:par,parInvertido:parInvertido,tema:par[0],
  palavraCidadao:palavraCidadao,palavraInfiltrado:palavraInfiltrado,
  fase:'sorteio',rodada:1,ordem:[],turno:0,
  descricoes:[],votos:{},eliminadoId:null,empate:false,
  protecaoId:null,sacrificioId:null,protegidoId:null,
  sacrificouId:null,palavraInfiltradoRevelada:false,
  vencedor:null,motivoFim:'',prazoFim:Date.now()+TEMPO_SORTEIO*1000,
  maxRodadas:total+2
 };
 E.progressoSalvoPartida=null;
 E.minhaProtecao=null; E.sacrificioArmado=false;
 E.meuSacrificioUsado=false;
 // meu segredo (anfitrião ou solo)
 var eu=jogadores.filter(function(j){ return j.id===E.multi.meuId; })[0];
 E.segredo=eu?{papel:eu.papel,palavra:eu.palavra,
  poder:eu.poder||null,poderUsado:!!eu.poderUsado}:null;
 // manda o segredo de cada humano da sala (só ele mostra na tela dele)
 if(E.multi.ativo){
  jogadores.forEach(function(j){
   if(!j.bot&&j.id!==E.multi.meuId){
    enviarMulti('segredo',{para:j.id,
     dados:codificarSegredo(j.papel,j.palavra,j.poder,j.poderUsado)});
   }
  });
 }
 publicarEstado();
 desenhar();
 salvarSnapshot();
}
function codificarSegredo(papel,palavra,poder,poderUsado){
 // Só para não ficar legível de relance no canal público; não é
 // criptografia de verdade (limite honesto do canal sem servidor).
 try{ return btoa(unescape(encodeURIComponent(
   papel+'|'+palavra+'|'+(poder||'')+'|'+(poderUsado?'1':'0'))))
  .split('').reverse().join(''); }catch(e){ return ''; }
}
function decodificarSegredo(dados){
 try{
  var texto=decodeURIComponent(escape(atob(
   String(dados||'').split('').reverse().join(''))));
  var partes=texto.split('|');
  if(partes.length<2) return null;
  // formato novo: papel|palavra|poder|usado (palavra não tem '|')
  if(partes.length>=4)
   return {papel:partes[0],palavra:partes[1],
    poder:partes[2]||null,poderUsado:partes[3]==='1'};
  return {papel:partes[0],palavra:partes.slice(1).join('|'),
   poder:null,poderUsado:false};
 }catch(e){ return null; }
}
function estadoPublico(){
 var p=E.partida;
 if(!p) return null;
 return {
  id:p.id,tema:p.tema,fase:p.fase,rodada:p.rodada,
  ordem:p.ordem.slice(),turno:p.turno,
  descricoes:p.descricoes.slice(),
  eliminadoId:p.eliminadoId,empate:p.empate,
  protegidoId:p.protegidoId||null,
  sacrificouId:p.sacrificouId||null,
  palavraInfiltradoRevelada:!!p.palavraInfiltradoRevelada,
  vencedor:p.vencedor,motivoFim:p.motivoFim,
  prazoSegundos:Math.max(0,Math.round((p.prazoFim-Date.now())/1000)),
  palavraCidadao:p.fase==='fim'?p.palavraCidadao:null,
  // a palavra do infiltrado só vai para a tela pública no fim ou
  // quando o sacrifício revela (a tela só mostra para cidadãos)
  palavraInfiltrado:(p.fase==='fim'||p.palavraInfiltradoRevelada)?
   p.palavraInfiltrado:null,
  jogadores:p.jogadores.map(function(j){
   return {id:j.id,nome:j.nome,emoji:j.emoji,bot:j.bot,numero:j.numero||0,vivo:j.vivo,
    pronto:j.pronto,votou:!!p.votos[j.id],
    papel:(p.fase==='fim'||j.papelRevelado)?j.papel:null};
  })
 };
}
function publicarEstado(){
 E.publica=estadoPublico();
 if(E.multi.ativo&&E.multi.host) enviarMulti('estado',E.publica);
}
function jogadorPartida(id){
 if(!E.partida) return null;
 return E.partida.jogadores.filter(function(j){ return j.id===String(id); })[0]||null;
}
function vivos(){ return E.partida.jogadores.filter(function(j){ return j.vivo; }); }
function turnoAtualId(){
 var p=E.partida;
 if(!p||p.fase!=='descricao') return null;
 return p.ordem[p.turno]||null;
}

function iniciarRodadaDescricao(){
 var p=E.partida;
 p.fase='descricao';
 // Começa aleatório; depois segue a ordem numérica dos assentos
 // (ex.: começou no 8, vem 1, 2, 3... até o 7), pulando quem saiu.
 var porNumero=vivos().slice().sort(function(a,b){
  return (a.numero||99)-(b.numero||99); });
 var inicio=porNumero.length?
  Math.floor(Math.random()*porNumero.length):0;
 p.ordem=porNumero.slice(inicio).concat(porNumero.slice(0,inicio))
  .map(function(j){ return j.id; });
 p.turno=0;
 p.votos={};
 p.eliminadoId=null; p.empate=false;
 p.protecaoId=null; p.sacrificioId=null;
 p.protegidoId=null; p.sacrificouId=null;
 prepararTurno();
 publicarEstado(); desenhar(); salvarSnapshot();
}
function prepararTurno(){
 var p=E.partida;
 p.prazoFim=Date.now()+TEMPO_DESCRICAO*1000;
 var atual=jogadorPartida(turnoAtualId());
 if(atual&&atual.bot)
  atual.botAcaoEm=Date.now()+1400+Math.random()*2200;
}
function registrarDescricao(id,texto){
 var p=E.partida;
 if(!p||p.fase!=='descricao'||turnoAtualId()!==String(id)) return false;
 var jogador=jogadorPartida(id);
 if(!jogador||!jogador.vivo) return false;
 texto=String(texto||'').trim().slice(0,140);
 if(!texto) texto='(ficou em silêncio 🤐)';
 p.descricoes.push({id:jogador.id,nome:jogador.nome,
  texto:texto,rodada:p.rodada});
 p.turno++;
 if(p.turno>=p.ordem.length){
  p.fase='chamada';
  p.votos={};
  p.prazoFim=Date.now()+TEMPO_CHAMADA*1000;
 }else prepararTurno();
 publicarEstado(); desenhar(); salvarSnapshot();
 return true;
}
function descricaoDoBot(jogador){
 var par=E.partida.par;
 // dicas seguem a palavra sorteada para cada papel
 var dicasCidadao=E.partida.parInvertido?[par[5],par[6]]:[par[3],par[4]];
 var dicasInfiltrado=E.partida.parInvertido?[par[3],par[4]]:[par[5],par[6]];
 var dicas=jogador.papel==='infiltrado'?dicasInfiltrado:dicasCidadao;
 var usadas=E.partida.descricoes.map(function(d){ return d.texto; });
 var livres=dicas.filter(function(d){ return usadas.indexOf(d)<0; });
 if(livres.length&&Math.random()<0.85) return escolher(livres);
 var vagas=['Tem a ver com '+E.partida.tema.toLowerCase(),
  'Aparece na Bíblia','Quem lê a Bíblia conhece',
  'Não vou entregar de bandeja 😄','Pensa bem que você lembra'];
 return escolher(vagas.filter(function(v){ return usadas.indexOf(v)<0; })
  .concat(vagas));
}
function registrarVoto(id,alvoId){
 var p=E.partida;
 if(!p||p.fase!=='votacao') return false;
 var jogador=jogadorPartida(id), alvo=jogadorPartida(alvoId);
 if(!jogador||!alvo||!jogador.vivo||!alvo.vivo||jogador.id===alvo.id)
  return false;
 p.votos[jogador.id]=alvo.id;
 var faltam=vivos().filter(function(j){ return !p.votos[j.id]; });
 if(!faltam.length) iniciarComputacao();
 else{ publicarEstado(); desenhar(); salvarSnapshot(); }
 return true;
}
function votoDoBot(jogador){
 var p=E.partida;
 var candidatos=vivos().filter(function(j){ return j.id!==jogador.id; });
 if(jogador.papel==='cidadao'){
  var infiltrados=candidatos.filter(function(j){
   return j.papel==='infiltrado'; });
  // bot cidadão desconfia bem, mas erra às vezes
  if(infiltrados.length&&Math.random()<0.55)
   return escolher(infiltrados).id;
 }else{
  var cidadaos=candidatos.filter(function(j){
   return j.papel==='cidadao'; });
  if(cidadaos.length) return escolher(cidadaos).id;
 }
 return escolher(candidatos).id;
}
// ===== Poderes secretos (só cidadãos, nunca o infiltrado) =====
// Anjo 👼: toda votação escolhe uma pessoa para proteger; se ela
// seria eliminada, não morre. Só funciona com 4+ vivos — com 3
// vivos para baixo, o poder do anjo não funciona mais.
function registrarProtecao(id,alvoId){
 var p=E.partida;
 if(!p||p.fase!=='votacao') return false;
 var jogador=jogadorPartida(id), alvo=jogadorPartida(alvoId);
 if(!jogador||!alvo||!jogador.vivo||!alvo.vivo) return false;
 if(jogador.papel!=='cidadao'||jogador.poder!=='anjo') return false;
 if(vivos().length<4) return false;
 p.protecaoId=alvo.id;
 publicarEstado(); desenhar(); salvarSnapshot();
 return true;
}
// Sacrifício 🐑 (uso único): ativa na votação; morre junto com o
// eliminado e revela a palavra do infiltrado para os cidadãos.
function registrarSacrificio(id){
 var p=E.partida;
 if(!p||p.fase!=='votacao') return false;
 var jogador=jogadorPartida(id);
 if(!jogador||!jogador.vivo) return false;
 if(jogador.papel!=='cidadao'||jogador.poder!=='sacrificio')
  return false;
 if(jogador.poderUsado||p.sacrificioId) return false;
 jogador.poderUsado=true;
 p.sacrificioId=jogador.id;
 publicarEstado(); desenhar(); salvarSnapshot();
 return true;
}
function protecaoDoBot(jogador){
 // bot anjo protege alguém vivo (às vezes ele mesmo), com uma
 // queda por cidadão — mas pode proteger o infiltrado sem saber
 var candidatos=vivos();
 var cidadaos=candidatos.filter(function(j){
  return j.papel==='cidadao'; });
 if(cidadaos.length&&Math.random()<0.65)
  return escolher(cidadaos).id;
 return escolher(candidatos).id;
}
function iniciarVotacao(){
 var p=E.partida;
 p.fase='votacao'; p.votos={};
 p.protecaoId=null; p.sacrificioId=null;
 p.protegidoId=null; p.sacrificouId=null;
 p.prazoFim=Date.now()+TEMPO_VOTACAO*1000;
 vivos().forEach(function(j){
  if(j.bot){
   j.botAcaoEm=Date.now()+800+Math.random()*6500;
   // bot com poder decide cedo na votação
   j.botPoderEm=Date.now()+600+Math.random()*3000;
  }
 });
 publicarEstado(); desenhar(); salvarSnapshot();
}
function iniciarComputacao(){
 var p=E.partida;
 if(!p||p.fase!=='votacao') return;
 p.fase='computando';
 p.prazoFim=Date.now()+TEMPO_COMPUTANDO*1000;
 publicarEstado(); desenhar(); salvarSnapshot();
}
function apurarVotos(){
 var p=E.partida;
 var contagem={};
 Object.keys(p.votos).forEach(function(id){
  contagem[p.votos[id]]=(contagem[p.votos[id]]||0)+1;
 });
 var maior=0, empatados=[];
 Object.keys(contagem).forEach(function(id){
  if(contagem[id]>maior){ maior=contagem[id]; empatados=[id]; }
  else if(contagem[id]===maior) empatados.push(id);
 });
 p.fase='resultado';
 p.prazoFim=Date.now()+TEMPO_RESULTADO*1000;
 p.protegidoId=null; p.sacrificouId=null;
 var vivosAntes=vivos().length;
 if(empatados.length!==1||maior===0){
  p.eliminadoId=null; p.empate=true;
 }else{
  p.empate=false;
  // Anjo 👼: protegido não morre (só vale com 4+ vivos)
  if(p.protecaoId===empatados[0]&&vivosAntes>=4){
   p.eliminadoId=null;
   p.protegidoId=empatados[0];
  }else{
   p.eliminadoId=empatados[0];
   var eliminado=jogadorPartida(p.eliminadoId);
   if(eliminado){ eliminado.vivo=false; eliminado.papelRevelado=eliminado.papel; }
  }
 }
 // Sacrifício 🐑: morre junto com o eliminado (mesmo em empate ou
 // com o alvo protegido) e a palavra do infiltrado aparece em
 // vermelho para os cidadãos até o fim da partida.
 if(p.sacrificioId){
  var sacrificante=jogadorPartida(p.sacrificioId);
  if(sacrificante&&sacrificante.vivo){
   sacrificante.vivo=false;
   sacrificante.papelRevelado=sacrificante.papel;
  }
  if(sacrificante){
   p.sacrificouId=sacrificante.id;
   p.palavraInfiltradoRevelada=true;
  }
 }
 publicarEstado(); desenhar(); salvarSnapshot();
}
function avancarDepoisDoResultado(){
 var p=E.partida;
 var infVivos=vivos().filter(function(j){ return j.papel==='infiltrado'; }).length;
 var cidVivos=vivos().filter(function(j){ return j.papel==='cidadao'; }).length;
 if(infVivos===0) return terminarPartida('cidadaos',
  'Os cidadãos acharam todos os infiltrados!');
 if(infVivos>=cidVivos) return terminarPartida('infiltrados',
  'Os infiltrados ficaram em número igual e tomaram a sala!');
 if(p.rodada>=p.maxRodadas) return terminarPartida('infiltrados',
  'Os infiltrados sobreviveram até o fim das rodadas!');
 p.rodada++;
 iniciarRodadaDescricao();
}
function terminarPartida(vencedor,motivo){
 var p=E.partida;
 p.fase='fim'; p.vencedor=vencedor; p.motivoFim=motivo;
 p.prazoFim=0;
 publicarEstado(); desenhar();
 limparSnapshotSeMeu();
 registrarProgressoFim();
}
function registrarProgressoFim(){
 var p=E.publica;
 if(!p||p.fase!=='fim'||!E.segredo) return;
 if(E.progressoSalvoPartida===p.id) return;
 E.progressoSalvoPartida=p.id;
 var eu=p.jogadores.filter(function(j){
  return j.id===E.multi.meuId; })[0];
 if(!eu||eu.bot) return;
 var venci=(p.vencedor==='cidadaos'&&E.segredo.papel==='cidadao')||
  (p.vencedor==='infiltrados'&&E.segredo.papel==='infiltrado');
 var prog=obterProgresso();
 prog.tentativas=(prog.tentativas||0)+1;
 prog.pontos=(prog.pontos||0)+(venci?10:3);
 if(venci){
  prog.concluiu=(prog.concluiu||0)+1;
  if(E.segredo.papel==='cidadao')
   prog.vitoriasCidadao=(prog.vitoriasCidadao||0)+1;
  else prog.vitoriasInfiltrado=(prog.vitoriasInfiltrado||0)+1;
 }
 salvarProgresso(prog);
}

// Relógio do anfitrião/solo: prazos, bots descrevendo e votando.
function tick(){
 if(!E) return;
 atualizarTempoTela();
 if(E.modo==='bloqueado'){
  var relogio=document.getElementById('ji-bloqueio-tempo');
  if(relogio) relogio.textContent=
   formatarRestante(E.avaliacao.bloqueadoAte-Date.now());
  if(!bloqueadoAgora()&&
     Date.now()-E.avaliacao.ultimaVerificacao>3000)
   verificarStatusAvaliacao();
  return;
 }
 // Se as 10 denúncias fecharem enquanto joga/espera na sala, o
 // bloqueio entra sem esperar reabrir o jogo (na tela final não
 // arranca a pessoa: aplicarStatusAvaliacao respeita o fim).
 if(E.avaliacao.estado==='pronto'&&
    Date.now()-E.avaliacao.ultimaVerificacao>30000)
  verificarStatusAvaliacao();
 if(E.pausado&&!E.multi.ativo) return;
 if(!E.partida||(E.multi.ativo&&!E.multi.host)) return;
 var p=E.partida, agora=Date.now();
 if(p.fase==='sorteio'){
  if(agora>=p.prazoFim){
   p.fase='palavra';
   p.prazoFim=Date.now()+TEMPO_PALAVRA*1000;
   publicarEstado(); desenhar(); salvarSnapshot();
  }
 }else if(p.fase==='palavra'){
  var faltam=p.jogadores.filter(function(j){ return !j.pronto; });
  if(!faltam.length||agora>=p.prazoFim) iniciarRodadaDescricao();
 }else if(p.fase==='descricao'){
  var atual=jogadorPartida(turnoAtualId());
  if(atual&&atual.bot&&agora>=atual.botAcaoEm)
   registrarDescricao(atual.id,descricaoDoBot(atual));
  else if(agora>=p.prazoFim&&atual)
   registrarDescricao(atual.id,'');
 }else if(p.fase==='votacao'){
  var votou=false;
  vivos().forEach(function(j){
   if(j.bot&&!p.votos[j.id]&&agora>=j.botAcaoEm){
    p.votos[j.id]=votoDoBot(j); votou=true;
   }
  });
  // bots com poder usam às vezes: anjo protege, sacrifício se
  // entrega quando está recebendo votos (ou raramente do nada)
  vivos().forEach(function(j){
   if(!j.bot||agora<(j.botPoderEm||0)) return;
   if(j.poder==='anjo'&&!p.protecaoId&&vivos().length>=4&&
      Math.random()<0.8){
    registrarProtecao(j.id,protecaoDoBot(j));
   }else if(j.poder==='sacrificio'&&!j.poderUsado&&
      !p.sacrificioId){
    var votosNele=Object.keys(p.votos).filter(function(id){
     return p.votos[id]===j.id; }).length;
    if((votosNele>=2&&Math.random()<0.7)||Math.random()<0.04)
     registrarSacrificio(j.id);
   }
  });
  var faltamVotos=vivos().filter(function(j){ return !p.votos[j.id]; });
  if(!faltamVotos.length||agora>=p.prazoFim) iniciarComputacao();
  else if(votou){ publicarEstado(); desenhar(); }
 }else if(p.fase==='chamada'){
  if(agora>=p.prazoFim) iniciarVotacao();
 }else if(p.fase==='computando'){
  if(agora>=p.prazoFim) apurarVotos();
 }else if(p.fase==='resultado'){
  if(agora>=p.prazoFim) avancarDepoisDoResultado();
 }
}
function atualizarTempoTela(){
 var tempo=document.getElementById('ji-tempo');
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
 if(total>=8) return '8 de 8 dentro · lotada';
 return total+' de 8 dentro';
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
   canal=cliente.channel('infiltrado-'+sala.codigo,{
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
    'ji-sala-padrao-'+sala.codigo+'-dentro');
   if(alvo) alvo.textContent=textoDentroSala(obs.total);
  };
  canal.on('presence',{event:'sync'},atualizar);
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
  canal=cliente.channel('infiltrado-salas-abertas',{
   config:{broadcast:{self:false},
    presence:{key:String(usuario.id)}}});
 }catch(e){ return E.diretorio; }
 E.diretorio.canal=canal;
 canal.on('presence',{event:'sync'},function(){
  if(E===sessao) atualizarDiretorioSalas();
 });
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
   tamanhoSala:p.tamanhoSala||8,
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
 var botao=document.getElementById('ji-botao-salas');
 if(botao) botao.textContent='🚪 Salas abertas online'+
  (salas.length?' ('+salas.length+')':'')+
  (E.mostrarSalasAbertas?' ▴':' ▾');
 var lista=document.getElementById('ji-salas-abertas');
 if(lista&&E.mostrarSalasAbertas) desenharListaSalasAbertas(lista);
}
function anunciarSalaAberta(){
 if(!E||!E.multi.ativo||!E.multi.host||E.multi.padrao) return;
 var diretorio=garantirDiretorioSalas();
 if(!diretorio||!diretorio.canal||!diretorio.conectado) return;
 try{
  diretorio.canal.track({codigo:E.multi.codigo,
   anfitriao:E.multi.meuNome,tamanhoSala:E.tamanhoSala,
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
  lista.appendChild(el('p','ji-texto',
   'Nenhuma sala aberta agora. Crie a sua aqui embaixo e ela '+
   'aparece nesta lista para os outros entrarem. 🙏'));
  return;
 }
 salas.forEach(function(sala){
  var botao=el('button','ji-sala-aberta');
  botao.type='button';
  var cresce=el('span','ji-cresce');
  cresce.appendChild(el('b','','🚪 Sala de '+sala.anfitriao));
  cresce.appendChild(el('span','',
   sala.dentro+' de '+sala.tamanhoSala+' dentro · '+
   (sala.fase==='lobby'?'esperando jogadores':'jogando agora')));
  botao.appendChild(cresce);
  botao.appendChild(el('span','ji-sala-entrar','Entrar'));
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
 E.multi.host=padrao?false:!!host;
 E.multi.codigo=codigo;
 E.multi.padrao=!!padrao;
 E.multi.nomeSala=padrao?padrao.nome:
  ((opcoes&&opcoes.nomeSala)||'');
 E.multi.entrouEm=Date.now();
 E.multi.sentado=false; E.multi.assento=0; E.multi.sentadoEm=0;
 E.multi.estadoPedidoPara=null;
 E.multi.meuId=String(usuario.id);
 E.multi.meuNome=usuario.nome||usuario.usuario||'Você';
 E.multi.presenca=[]; E.multi.conectado=false;
 garantirDiretorioSalas();
 E.partida=null; E.publica=null; E.segredo=null;
 E.modo='lobby'; E.avisoSala='Falando com o servidor da Rede... 🙏';
 desenhar();
 var canal;
 try{
  canal=cliente.channel('infiltrado-'+codigo,{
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
  E.publica=msg&&msg.payload;
  E.publicaRecebidaEm=Date.now();
  E.modo='partida';
  desenhar(); registrarProgressoFim();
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
  if(p.tamanhoSala) E.tamanhoSala=p.tamanhoSala;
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
 enviarMulti('lobby',{tamanhoSala:E.tamanhoSala,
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
   publicarEstado();
   var jogador=jogadorPartida(p.de);
   if(jogador&&!jogador.bot)
    enviarMulti('segredo',{para:jogador.id,
     dados:codificarSegredo(jogador.papel,jogador.palavra,
      jogador.poder,jogador.poderUsado)});
  }
  return;
 }
 if(!E.partida) return;
 if(p.tipo==='pronto'){
  var j=jogadorPartida(p.de);
  if(j){ j.pronto=true; publicarEstado(); desenhar(); }
 }else if(p.tipo==='descricao'){
  registrarDescricao(p.de,p.texto);
 }else if(p.tipo==='voto'){
  registrarVoto(p.de,p.alvo);
 }else if(p.tipo==='protecao'){
  registrarProtecao(p.de,p.alvo);
 }else if(p.tipo==='sacrificio'){
  registrarSacrificio(p.de);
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
  return p.sentado&&p.assento>=1&&p.assento<=8;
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
 var emojis=['😀','😎','🤠','🥸','😇','🤓','🦸','🧕'];
 var jogadores=sentadosDaSala().slice(0,E.tamanhoSala)
  .map(function(p){
   return novoJogador(p.id,p.nome,emojis[(p.assento-1)%8],
    false,p.assento);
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
 if(jogadores.length<3){
  E.avisoSala='Precisa de pelo menos 3 jogadores sentados. Ligue "completar com bots" ou espere mais gente sentar.';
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
 E.modo='partida';
 jogadores=embaralhar(jogadores);
 jogadores.forEach(function(j,i){ j.numero=i+1; });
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
 if(tipo==='pronto'){
  var j=jogadorPartida(E.multi.meuId);
  if(j){ j.pronto=true; publicarEstado(); desenhar(); salvarSnapshot(); }
 }else if(tipo==='descricao'){
  registrarDescricao(E.multi.meuId,extra&&extra.texto);
 }else if(tipo==='voto'){
  registrarVoto(E.multi.meuId,extra&&extra.alvo);
 }else if(tipo==='protecao'){
  registrarProtecao(E.multi.meuId,extra&&extra.alvo);
 }else if(tipo==='sacrificio'){
  registrarSacrificio(E.multi.meuId);
 }
}

// ===== Voz entre jogadores da sala (WebRTC, igual ao Noé) =====
var STUN_VOZ=[{urls:'stun:stun.l.google.com:19302'},
 {urls:'stun:stun1.l.google.com:19302'}];
function textoBotaoMicrofone(){
 return E&&E.voz.ligado?'🔇 Desligar microfone':'🎙️ Ativar microfone';
}
function avisarVoz(texto){
 var aviso=document.getElementById('ji-voz-aviso');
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
 var mic=document.getElementById('ji-microfone');
 if(!mic||!E) return;
 mic.style.display=E.multi.ativo?'':'none';
 mic.textContent=E.voz.ligado?'🎙️':'🔇';
 mic.classList.toggle('ji-mic-ligado',!!E.voz.ligado);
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
 var mic=document.getElementById('ji-microfone');
 if(mic) mic.classList.toggle('ji-falando',
  !!E.voz.falando[E.multi.meuId]);
 document.querySelectorAll('[data-ji-jogador]').forEach(function(elm){
  elm.classList.toggle('falando',
   !!E.voz.falando[elm.getAttribute('data-ji-jogador')]);
 });
}

// ===== Tela =====
function linhaBotoes(caixa,botoes){
 var linha=el('div','ji-linha-botoes');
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
function caixaJogador(publica,j){
 var turnoId=publica.fase==='descricao'?
  publica.ordem[publica.turno]:null;
 var caixa=el('div','ji-jogador'+(j.vivo?'':' fora')+
  (j.id===turnoId?' vez':''));
 caixa.setAttribute('data-ji-jogador',j.id);
 var avatar=el('div','ji-avatar',j.emoji);
 avatar.appendChild(el('span','ji-num',String(j.numero||'')));
 caixa.appendChild(avatar);
 caixa.appendChild(el('div','ji-nome',
  j.nome+(j.id===E.multi.meuId?' (você)':'')+(j.bot?' 🤖':'')));
 if(j.papel)
  caixa.appendChild(el('span','ji-selo '+j.papel,
   j.papel==='cidadao'?'Cidadão':'Infiltrado'));
 else if(publica.fase==='votacao'&&j.vivo)
  caixa.appendChild(el('span','ji-selo '+(j.votou?'cidadao':'infiltrado'),
   j.votou?'✓ votou':'votando...'));
 else if(publica.fase==='palavra'&&j.pronto)
  caixa.appendChild(el('span','ji-selo cidadao','✓ pronto'));
 return caixa;
}
function desenharJogadores(corpo,publica){
 // Mesa da sala: 4 jogadores de um lado, 4 do outro.
 var porNumero=publica.jogadores.slice().sort(function(a,b){
  return (a.numero||99)-(b.numero||99); });
 var mesa=el('div','ji-mesa');
 var esquerda=el('div','ji-coluna-assentos');
 var direita=el('div','ji-coluna-assentos');
 porNumero.forEach(function(j){
  ((j.numero||1)<=4?esquerda:direita).appendChild(
   caixaJogador(publica,j));
 });
 var centro=el('div','ji-centro-mesa');
 centro.appendChild(document.createTextNode('🕵️'));
 centro.appendChild(el('span','','RODADA '+publica.rodada));
 mesa.append(esquerda,centro,direita);
 corpo.appendChild(mesa);
}
function desenharAssentosLobby(corpo){
 // 4 assentos de cada lado; clicar num vazio senta, clicar no
 // seu levanta. Sala lotada: acompanha em tempo real e pode sair.
 var mesa=el('div','ji-mesa');
 var esquerda=el('div','ji-coluna-assentos');
 var direita=el('div','ji-coluna-assentos');
 for(var numero=1;numero<=8;numero++){
  (function(numero){
   var ocupante=E.multi.presenca.filter(function(p){
    return p.sentado&&p.assento===numero; })[0];
   var meu=!!(ocupante&&ocupante.id===E.multi.meuId);
   var fechado=numero>E.tamanhoSala;
   var botao=el('button','ji-assento'+
    (ocupante?'':' vazio')+(meu?' meu':''));
   botao.type='button';
   botao.disabled=!E.multi.conectado||fechado||
    (!!ocupante&&!meu);
   botao.setAttribute('aria-label',ocupante?
    ('Assento '+numero+': '+ocupante.nome+
     (meu?' (você, toque para levantar)':'')):
    ('Assento '+numero+' vazio, toque para sentar'));
   var avatar=el('div','ji-avatar',
    ocupante?'😀':(fechado?'🔒':'🪑'));
   avatar.appendChild(el('span','ji-num',String(numero)));
   botao.appendChild(avatar);
   botao.appendChild(el('div','ji-nome',
    ocupante?ocupante.nome+(meu?' (você)':'')+
     (ocupante.host?' 👑':'')+(ocupante.voz?' 🎙️':''):
    fechado?'fechado':'sentar'));
   botao.onclick=function(){ alternarAssento(numero); };
   (numero<=4?esquerda:direita).appendChild(botao);
  })(numero);
 }
 var centro=el('div','ji-centro-mesa');
 centro.appendChild(document.createTextNode('🕵️'));
 centro.appendChild(el('span','','SALA'));
 mesa.append(esquerda,centro,direita);
 corpo.appendChild(mesa);
}
function desenharChat(corpo,publica){
 var chat=el('div','ji-chat');
 publica.descricoes.slice(-14).forEach(function(d){
  var msg=el('div','ji-msg');
  var nome=el('b','',d.nome+': ');
  msg.append(nome,document.createTextNode(d.texto));
  chat.appendChild(msg);
 });
 corpo.appendChild(chat);
 return chat;
}
function desenhar(){
 if(!E||!E.corpo) return;
 var corpo=E.corpo;
 corpo.innerHTML='';
 var tela=document.getElementById('ji-tela');
 if(tela){
  var fim=E.modo==='partida'&&!!E.publica&&E.publica.fase==='fim';
  tela.classList.toggle('inimigo-venceu',
   fim&&E.publica.vencedor==='infiltrados');
  tela.classList.toggle('cidadaos-venceram',
   fim&&E.publica.vencedor==='cidadaos');
 }
 atualizarBotaoMicrofone();
 if(E.modo==='bloqueado') return desenharBloqueado(corpo);
 if(E.modo==='verificando'){
  var esperaStatus=el('div','ji-cartao');
  esperaStatus.appendChild(el('h3','','🕵️ '+TITULO));
  esperaStatus.appendChild(el('p','ji-texto','Conferindo... 🙏'));
  corpo.appendChild(esperaStatus);
  return;
 }
 if(E.modo==='inicio') return desenharInicio(corpo);
 if(E.modo==='lobby') return desenharLobby(corpo);
 return desenharPartida(corpo);
}
function desenharInicio(corpo){
 garantirObservadoresSalas();
 garantirDiretorioSalas();
 var cartao=el('div','ji-cartao');
 cartao.appendChild(el('p','ji-tag','JOGO ANIMADO · MULTIPLAYER'));
 cartao.appendChild(el('h3','','🕵️ '+TITULO));
 cartao.appendChild(el('p','ji-slogan',SLOGAN));
 cartao.appendChild(el('p','ji-texto',
  'Todo mundo recebe uma palavra da Bíblia. Os cidadãos recebem a '+
  'mesma palavra; os infiltrados recebem outra, parecida. Na sua vez, '+
  'descreva a sua palavra sem falar ela — por voz na sala ou '+
  'escrevendo. Depois todos votam: quem é o infiltrado?'));
 cartao.appendChild(el('p','ji-objetivo',
  '3 a 8 jogadores: com 8 são 6 cidadãos e 2 infiltrados; de 3 a 7, só 1 infiltrado. Cada um tem 20 segundos por vez para falar 💬. Dois cidadãos recebem poderes secretos: o Anjo 👼 protege alguém na votação e o Sacrifício 🐑 revela a palavra do infiltrado.'));
 if(E.avisoSala) cartao.appendChild(el('p','ji-objetivo',E.avisoSala));
 // 4 salas padrão no meio: entrar direto, sem código.
 cartao.appendChild(el('p','ji-texto',
  'Entre numa sala e jogue com quem já está lá:'));
 var grade=el('div','ji-salas-padrao');
 SALAS_PADRAO.forEach(function(sala){
  var botao=el('button','ji-sala-padrao');
  botao.type='button';
  botao.appendChild(el('span','ji-sala-emoji',sala.emoji));
  botao.appendChild(el('span','ji-sala-nome',sala.nome));
  var dentro=el('span','ji-sala-dentro',textoDentroSala(
   E.observadoresSalas&&E.observadoresSalas[sala.codigo]?
    E.observadoresSalas[sala.codigo].total:null));
  dentro.id='ji-sala-padrao-'+sala.codigo+'-dentro';
  botao.appendChild(dentro);
  botao.appendChild(el('span','ji-sala-entrar','Entrar'));
  botao.onclick=function(){ entrarNaSala(sala.codigo,false); };
  grade.appendChild(botao);
 });
 cartao.appendChild(grade);
 // Embaixo das padrão: salas criadas abertas online.
 var totalAbertas=(E.diretorio&&E.diretorio.salas.length)||0;
 linhaBotoes(cartao,[{
  texto:'🚪 Salas abertas online'+
   (totalAbertas?' ('+totalAbertas+')':'')+
   (E.mostrarSalasAbertas?' ▴':' ▾'),
  classe:'ji-azul',id:'ji-botao-salas',
  fn:function(){
   E.mostrarSalasAbertas=!E.mostrarSalasAbertas;
   garantirDiretorioSalas();
   atualizarDiretorioSalas();
   desenhar();
  }}]);
 if(E.mostrarSalasAbertas){
  var lista=el('div','ji-salas-abertas');
  lista.id='ji-salas-abertas';
  desenharListaSalasAbertas(lista);
  cartao.appendChild(lista);
 }
 // Criar sala embaixo: a sala criada aparece na lista de salas
 // abertas para os outros entrarem.
 linhaBotoes(cartao,[{
  texto:'➕ Criar sala',classe:'ji-verde',
  fn:function(){ entrarNaSala(gerarCodigoSala(),true); }}]);
 cartao.appendChild(el('p','ji-texto',
  'Salas padrão lotadas? Crie a sua sala: ela aparece na lista '+
  'de salas abertas e você também pode passar o código. Na sala '+
  'dá para conversar por microfone 🎙️'));
 var entrada=document.createElement('input');
 entrada.className='ji-entrada-codigo';
 entrada.id='ji-codigo-entrada';
 entrada.maxLength=5; entrada.placeholder='CÓDIGO';
 entrada.setAttribute('autocapitalize','characters');
 entrada.setAttribute('autocomplete','off');
 cartao.appendChild(entrada);
 linhaBotoes(cartao,[{
  texto:'Entrar com código',classe:'ji-amarelo',fn:function(){
   var codigo=(entrada.value||'').trim().toUpperCase();
   if(codigo.length<4){
    E.avisoSala='Digite o código da sala (5 letras e números) para entrar.';
    desenhar(); return;
   }
   entrarNaSala(codigo,false);
  }}]);
 if(E.callbacks.convidarAmigos) linhaBotoes(cartao,[
  {texto:'👥 Convidar amigos online',classe:'ji-azul',
   fn:function(){ E.callbacks.convidarAmigos(); }}
 ]);
 cartao.appendChild(el('p','ji-texto',
  'Jogar com bots: quantos jogadores?'));
 var chips=el('div','ji-chips');
 [3,4,5,6,7,8].forEach(function(n){
  var chip=el('button','ji-chip'+(E.totalSolo===n?' ativo':''),
   n+' jogadores');
  chip.type='button';
  chip.onclick=function(){ E.totalSolo=n; desenhar(); };
  chips.appendChild(chip);
 });
 cartao.appendChild(chips);
 linhaBotoes(cartao,[
  {texto:'🤖 Jogar com bots',classe:'ji-verde',
   fn:function(){ comecarPartidaSolo(); }}
 ]);
 corpo.appendChild(cartao);
}
function desenharLobby(corpo){
 corpo.appendChild(el('p','ji-slogan-topo',SLOGAN));
 var cartao=el('div','ji-cartao');
 cartao.appendChild(el('p','ji-tag',TITULO.toUpperCase()+' · SALA'));
 cartao.appendChild(el('h3','',
  E.multi.nomeSala?('🚪 '+E.multi.nomeSala):
  E.multi.host?'Sua sala está aberta':'Você entrou na sala'));
 if(E.avisoSala) cartao.appendChild(el('p','ji-objetivo',E.avisoSala));
 if(E.multi.padrao){
  cartao.appendChild(el('p','ji-texto',
   'Sala pública da Rede: quem entrar joga junto. '+
   (E.multi.host?'Você é o anfitrião 👑: quando estiver '+
    'pronto, comece a partida.':
    'O anfitrião 👑 começa a partida quando estiver pronto.')));
 }else{
  cartao.appendChild(el('p','ji-texto',
   'Sua sala está na lista de salas abertas online. Passe este '+
   'código para quem vai jogar com você:'));
  cartao.appendChild(el('div','ji-codigo',E.multi.codigo||'-----'));
 }
 var lista=E.multi.presenca;
 var sentados=sentadosDaSala();
 var lotada=!E.multi.sentado&&sentados.length>=E.tamanhoSala;
 cartao.appendChild(el('p','ji-objetivo',
  'Sentados ('+sentados.length+' de '+E.tamanhoSala+')'+
  (lista.length?' · na sala: '+lista.map(function(p){
    return p.nome+(p.host?' 👑':'')+(p.voz?' 🎙️':'')+
     (p.sentado?' 🪑'+p.assento:' 👀');
   }).join(' · '):' · conectando...')));
 if(lotada)
  cartao.appendChild(el('p','ji-objetivo',
   '👀 Sala lotada: você está acompanhando em tempo real. '+
   'Se um assento liberar, toque para sentar — ou saia e '+
   'crie outra sala.'));
 else if(!E.multi.sentado)
  cartao.appendChild(el('p','ji-texto',
   'Toque num assento vazio para sentar 🪑'));
 if(E.multi.host){
  cartao.appendChild(el('p','ji-texto','Tamanho da sala:'));
  var chips=el('div','ji-chips');
  [3,4,5,6,7,8].forEach(function(n){
   var chip=el('button','ji-chip'+(E.tamanhoSala===n?' ativo':''),
    n+' jogadores');
   chip.type='button';
   chip.onclick=function(){
    E.tamanhoSala=n; enviarLobby(); desenhar(); };
   chips.appendChild(chip);
  });
  cartao.appendChild(chips);
  var completar=el('button','ji-chip'+(E.completarBots?' ativo':''),
   (E.completarBots?'✓ ':'')+'Completar com bots 🤖');
  completar.type='button';
  completar.onclick=function(){
   E.completarBots=!E.completarBots; enviarLobby(); desenhar(); };
  var linha=el('div','ji-chips'); linha.appendChild(completar);
  cartao.appendChild(linha);
  linhaBotoes(cartao,[
   {texto:'▶ Começar a partida',classe:'ji-verde',
    desabilitado:!E.multi.conectado,
    fn:function(){ comecarPartidaSala(); }}
  ]);
 }else{
  cartao.appendChild(el('p','ji-texto',
   E.multi.hostId?
   'Esperando o anfitrião começar a partida... Aproveita e ativa '+
   'o microfone no pause ou no botão 🎙️ aí em cima.':
   'Procurando o anfitrião da sala... 🙏'));
 }
 if(E.callbacks.convidarAmigos) linhaBotoes(cartao,[
  {texto:'👥 Convidar amigos',classe:'ji-verde',
   fn:function(){ E.callbacks.convidarAmigos(E.multi.codigo); }}
 ]);
 linhaBotoes(cartao,[
  {texto:textoBotaoMicrofone(),classe:'ji-azul',
   fn:function(){ alternarMicrofone(); }},
  {texto:'Sair da sala',classe:'ji-preto',fn:function(){
    sairDaSala(); E.modo='inicio'; E.avisoSala=''; desenhar(); }}
 ]);
 corpo.appendChild(cartao);
 desenharAssentosLobby(corpo);
}
function desenharPartida(corpo){
 var publica=E.publica;
 if(!publica){
  var espera=el('div','ji-cartao');
  espera.appendChild(el('h3','','Entrando na partida...'));
  espera.appendChild(el('p','ji-texto',
   'Falando com a sala. Se demorar, volte e tente de novo. 🙏'));
  corpo.appendChild(espera);
  return;
 }
 if(publica.fase==='fim') return desenharFim(corpo,publica);
 corpo.appendChild(el('p','ji-slogan-topo',SLOGAN));
 // Sacrifício revelou: palavra do infiltrado em vermelho em cima,
 // permanente até o fim da partida — só cidadãos veem.
 if(publica.palavraInfiltradoRevelada&&publica.palavraInfiltrado&&
    E.segredo&&E.segredo.papel==='cidadao')
  corpo.appendChild(el('div','ji-palavra-revelada',
   '🕵️ Palavra do infiltrado: '+publica.palavraInfiltrado));
 var cartao=el('div','ji-cartao');
 var linha=el('div','ji-linha-palavra');
 var cresce=el('div','ji-cresce');
 cresce.appendChild(el('p','ji-tag',
  'TEMA: '+publica.tema.toUpperCase()+' · RODADA '+publica.rodada));
 if(publica.fase==='sorteio'){
  cresce.appendChild(el('div','ji-sorteando','🎲📜🎲'));
  cresce.appendChild(el('p','ji-papel','Sorteando palavras...'));
 }else if(E.segredo){
  cresce.appendChild(el('div','ji-palavra',E.segredo.palavra));
  cresce.appendChild(el('p','ji-papel '+E.segredo.papel,
   E.segredo.papel==='cidadao'?
    'Você é CIDADÃO 🏠':'Você é INFILTRADO 🕵️'));
  if(E.segredo.poder==='anjo')
   cresce.appendChild(el('p','ji-poder-secreto',
    '👼 Poder secreto: ANJO — proteja alguém na votação'));
  else if(E.segredo.poder==='sacrificio')
   cresce.appendChild(el('p','ji-poder-secreto',
    '🐑 Poder secreto: SACRIFÍCIO — revele a palavra do infiltrado'));
 }else{
  cresce.appendChild(el('div','ji-palavra','👀'));
  cresce.appendChild(el('p','ji-papel','Você está assistindo'));
 }
 linha.appendChild(cresce);
 var tempo=el('span','ji-tempo','–'); tempo.id='ji-tempo';
 linha.appendChild(tempo);
 cartao.appendChild(linha);
 var eu=publica.jogadores.filter(function(j){
  return j.id===E.multi.meuId; })[0];
 var vivoEu=!!(eu&&eu.vivo);
 if(publica.fase==='sorteio'){
  cartao.appendChild(el('p','ji-texto',
   'Sorteando palavras... 🎲 Cada um vai ver só a sua palavra '+
   'e o seu papel, na própria tela.'));
 }else if(publica.fase==='palavra'){
  cartao.appendChild(el('p','ji-texto',
   'Guarde sua palavra! Descreva sem falar ela. '+
   (E.segredo&&E.segredo.papel==='infiltrado'?
    'Sua palavra é parecida com a dos cidadãos: disfarce bem 🕵️':
    'Ache quem descrever diferente: é o infiltrado.')));
  if(vivoEu&&eu&&!eu.pronto)
   linhaBotoes(cartao,[{texto:'✓ Entendi, estou pronto',
    classe:'ji-verde',fn:function(){ acaoMinha('pronto'); }}]);
  else cartao.appendChild(el('p','ji-objetivo',
   'Esperando todo mundo ficar pronto...'));
 }else if(publica.fase==='descricao'){
  var turnoId=publica.ordem[publica.turno];
  var daVez=publica.jogadores.filter(function(j){
   return j.id===turnoId; })[0];
  cartao.appendChild(el('p','ji-objetivo',
   turnoId===E.multi.meuId?
    '🎤 Sua vez! Você tem 20 segundos: descreva sem falar a palavra, pule a vez ou ela passa sozinha.':
    '🎤 Vez de '+(daVez?daVez.nome:'...')+' descrever. Ouça bem!'));
 }else if(publica.fase==='chamada'){
  var cenaChamada=el('div','ji-cena-juiz');
  cenaChamada.appendChild(el('span','ji-figura','🙌✝️🙌'));
  cenaChamada.appendChild(el('div','ji-fala','Vamos à votação!'));
  cenaChamada.appendChild(el('p','ji-texto',
   'Todo mundo falou. Agora cada um vota em outro jogador: '+
   'quem é o infiltrado?'));
  cartao.appendChild(cenaChamada);
 }else if(publica.fase==='votacao'){
  cartao.appendChild(el('p','ji-objetivo',
   vivoEu?'🗳️ Você tem 10 segundos: vote em quem é o infiltrado!':
    '🗳️ Votação acontecendo... você já saiu, só assiste.'));
 }else if(publica.fase==='computando'){
  var cenaTrono=el('div','ji-cena-juiz');
  cenaTrono.appendChild(el('span','ji-luz-trono','✨☀️✨'));
  cenaTrono.appendChild(el('span','ji-figura','👑🪑'));
  cenaTrono.appendChild(el('div','ji-fala',
   'Deus está computando os votos...'));
  cartao.appendChild(cenaTrono);
 }else if(publica.fase==='resultado'){
  var eliminado=publica.jogadores.filter(function(j){
   return j.id===publica.eliminadoId; })[0];
  var protegido=publica.jogadores.filter(function(j){
   return j.id===publica.protegidoId; })[0];
  var sacrificou=publica.jogadores.filter(function(j){
   return j.id===publica.sacrificouId; })[0];
  if(sacrificou){
   var cenaSacrificio=el('div','ji-cena-juiz');
   cenaSacrificio.appendChild(el('span','ji-luz-trono','✨🔦✨'));
   cenaSacrificio.appendChild(el('span','ji-figura','🐑🔥'));
   cenaSacrificio.appendChild(el('div','ji-fala',
    'Sacrifício! 🐑'));
   cenaSacrificio.appendChild(el('p','ji-texto',
    sacrificou.nome+' se sacrificou no holocausto e revelou '+
    'a palavra do infiltrado para os cidadãos!'));
   if(eliminado)
    cenaSacrificio.appendChild(el('p','ji-texto',
     '🚪 '+eliminado.nome+' também foi eliminado e era '+
     (eliminado.papel==='infiltrado'?'INFILTRADO 🕵️':'CIDADÃO 🏠')+'!'));
   else if(protegido)
    cenaSacrificio.appendChild(el('p','ji-texto',
     '👼 '+protegido.nome+' foi protegido pelo anjo e não morreu.'));
   cartao.appendChild(cenaSacrificio);
  }else if(protegido){
   var cenaAnjo=el('div','ji-cena-juiz');
   cenaAnjo.appendChild(el('span','ji-figura','👼🛡️'));
   cenaAnjo.appendChild(el('div','ji-fala',
    'Protegida pelo anjo 👼'));
   cenaAnjo.appendChild(el('p','ji-texto',
    protegido.nome+' ia ser eliminado, mas o anjo protegeu. '+
    'Ninguém sabe quem é o anjo...'));
   cartao.appendChild(cenaAnjo);
  }else if(publica.empate||!eliminado){
   cartao.appendChild(el('p','ji-texto',
    '⚖️ Empate na votação: ninguém saiu desta vez!'));
  }else if(eliminado.papel==='infiltrado'){
   var cenaAcerto=el('div','ji-cena-juiz');
   var figura=el('span','ji-figura');
   figura.appendChild(el('span','ji-dancando','✝️'));
   cenaAcerto.appendChild(figura);
   cenaAcerto.appendChild(el('div','ji-fala','Acertei! ✝️'));
   cenaAcerto.appendChild(el('p','ji-texto',
    '🚪 '+eliminado.nome+' foi eliminado e era INFILTRADO 🕵️!'));
   cartao.appendChild(cenaAcerto);
  }else{
   var cenaAlma=el('div','ji-cena-juiz vermelha');
   cenaAlma.appendChild(el('span','ji-figura','😈'));
   cenaAlma.appendChild(el('div','ji-fala',
    'Ganhei mais uma alma 😈'));
   cenaAlma.appendChild(el('p','ji-texto',
    '🚪 '+eliminado.nome+' foi eliminado e era CIDADÃO 🏠!'));
   cartao.appendChild(cenaAlma);
  }
 }
 corpo.appendChild(cartao);
 desenharJogadores(corpo,publica);
 desenharChat(corpo,publica);
 if(publica.fase==='descricao'&&
    publica.ordem[publica.turno]===E.multi.meuId&&vivoEu){
  var entrada=el('div','ji-entrada');
  var campo=document.createElement('input');
  campo.id='ji-descricao';
  campo.maxLength=140;
  campo.placeholder='Descreva sem falar a palavra...';
  campo.value=E.rascunho||'';
  campo.addEventListener('input',function(){ E.rascunho=campo.value; });
  var enviar=el('button','ji-verde','Enviar');
  enviar.type='button';
  enviar.style.cssText='border:0;border-radius:999px;padding:13px 20px;color:#fff;cursor:pointer';
  var mandar=function(){
   var texto=campo.value.trim();
   if(!texto){ campo.focus(); return; }
   E.rascunho='';
   acaoMinha('descricao',{texto:texto});
  };
  enviar.onclick=mandar;
  campo.addEventListener('keydown',function(e){
   if(e.key==='Enter') mandar();
  });
  entrada.append(campo,enviar);
  corpo.appendChild(entrada);
  // Pular embaixo, onde ficava o botão de criar sala.
  var barraPular=el('div','ji-barra-pular');
  var pular=el('button','','Pular vez ⏭️');
  pular.type='button';
  pular.onclick=function(){
   E.rascunho='';
   acaoMinha('descricao',{texto:'(passou a vez ⏭️)'});
  };
  barraPular.appendChild(pular);
  corpo.appendChild(barraPular);
  setTimeout(function(){ try{ campo.focus(); }catch(e){} },60);
 }
 if(publica.fase==='votacao'&&vivoEu){
  var jaVotei=!!(eu&&eu.votou)||!!E.meuVoto;
  var votos=el('div','ji-votos');
  publica.jogadores.forEach(function(j){
   if(!j.vivo||j.id===E.multi.meuId) return;
   var botao=el('button','ji-voto'+
    (E.meuVoto===j.id?' escolhido':''),
    j.emoji+' '+j.nome+(j.bot?' 🤖':''));
   botao.type='button';
   botao.disabled=jaVotei;
   botao.onclick=function(){
    E.meuVoto=j.id;
    acaoMinha('voto',{alvo:j.id});
    desenhar();
   };
   votos.appendChild(botao);
  });
  corpo.appendChild(votos);
  // Poderes secretos na votação (só quem tem vê a sua caixa)
  var vivosAgora=publica.jogadores.filter(function(j){
   return j.vivo; }).length;
  if(E.segredo&&E.segredo.poder==='anjo'){
   var caixaAnjo=el('div','ji-poder-caixa');
   caixaAnjo.appendChild(el('h4','','👼 Seu poder de Anjo'));
   if(vivosAgora<4){
    caixaAnjo.appendChild(el('p','',
     'Com só '+vivosAgora+' vivos, o poder do anjo não '+
     'funciona mais. Ele só protege com 4 ou mais vivos.'));
   }else{
    caixaAnjo.appendChild(el('p','',
     'Escolha quem proteger nesta votação. Se essa pessoa for '+
     'a mais votada, ela não morre — e ninguém descobre que '+
     'você é o anjo.'));
    var protecoes=el('div','ji-votos');
    publica.jogadores.forEach(function(j){
     if(!j.vivo) return;
     var botaoP=el('button','ji-voto'+
      (E.minhaProtecao===j.id?' protegido-escolhido':''),
      '👼 '+j.emoji+' '+j.nome+
      (j.id===E.multi.meuId?' (você)':'')+(j.bot?' 🤖':''));
     botaoP.type='button';
     botaoP.onclick=function(){
      E.minhaProtecao=j.id;
      acaoMinha('protecao',{alvo:j.id});
      desenhar();
     };
     protecoes.appendChild(botaoP);
    });
    caixaAnjo.appendChild(protecoes);
    if(E.minhaProtecao){
     var protegidoNome=publica.jogadores.filter(function(j){
      return j.id===E.minhaProtecao; })[0];
     caixaAnjo.appendChild(el('p','',
      '👼 Protegendo '+(protegidoNome?protegidoNome.nome:'')+
      ' nesta votação. Toque em outro para trocar.'));
    }
   }
   corpo.appendChild(caixaAnjo);
  }
  if(E.segredo&&E.segredo.poder==='sacrificio'){
   var caixaSacrificio=el('div','ji-poder-caixa');
   caixaSacrificio.appendChild(el('h4','','🐑 Seu poder de Sacrifício'));
   var jaUsou=!!E.meuSacrificioUsado||!!E.segredo.poderUsado;
   if(jaUsou){
    caixaSacrificio.appendChild(el('p','',
     'Você já usou o sacrifício nesta partida. 🐑'));
   }else{
    caixaSacrificio.appendChild(el('p','',
     'Se achar que vai morrer, sacrifique-se: você morre junto '+
     'com o eliminado, mas a palavra do infiltrado aparece em '+
     'vermelho para todos os cidadãos até o fim da partida. '+
     'Uso único.'));
    var botaoS=el('button','ji-sacrificio'+
     (E.sacrificioArmado?' armado':''),
     E.sacrificioArmado?
      '🐑 Tem certeza? Toque de novo para se sacrificar':
      '🐑 Sacrificar-se e revelar a palavra');
    botaoS.type='button';
    botaoS.onclick=function(){
     if(!E.sacrificioArmado){
      E.sacrificioArmado=true; desenhar(); return;
     }
     E.sacrificioArmado=false;
     E.meuSacrificioUsado=true;
     acaoMinha('sacrificio');
     desenhar();
    };
    caixaSacrificio.appendChild(botaoS);
   }
   corpo.appendChild(caixaSacrificio);
  }
  if(jaVotei){
   var esperaVoto=el('div','ji-chat');
   esperaVoto.appendChild(el('div','ji-msg juiz',
    '🗳️ Voto registrado. Esperando os outros...'));
   corpo.appendChild(esperaVoto);
  }
 }
 if(publica.fase==='descricao'||publica.fase==='sorteio'||
    publica.fase==='palavra'||publica.fase==='chamada'){
  E.meuVoto=null; E.minhaProtecao=null; E.sacrificioArmado=false;
 }
 atualizarTempoTela();
 atualizarQuemFalando();
}
function desenharFim(corpo,publica){
 var infiltradoVenceu=publica.vencedor==='infiltrados';
 var titulo=el('div','ji-final-titulo',
  infiltradoVenceu?'O inimigo venceu 🔥':
   '🏠 Os cidadãos venceram!');
 corpo.appendChild(titulo);
 if(infiltradoVenceu){
  var tronos=el('div','ji-tronos');
  publica.jogadores.filter(function(j){
   return j.papel==='infiltrado';
  }).forEach(function(j){
   var trono=el('div','ji-trono');
   trono.appendChild(el('div','ji-chamas','🔥🔥🔥'));
   trono.appendChild(el('div','ji-avatar',j.emoji));
   trono.appendChild(el('div','ji-trono-nome',
    '👑 '+j.nome+(j.id===E.multi.meuId?' (você)':'')+
    (j.bot?' 🤖':'')));
   trono.appendChild(el('span','ji-selo infiltrado','Infiltrado'));
   trono.appendChild(el('div','ji-trono-base','🪑'));
   trono.appendChild(el('div','ji-chamas baixo','🔥🔥🔥'));
   tronos.appendChild(trono);
  });
  corpo.appendChild(tronos);
 }else{
  var cena=el('div','ji-jesus-ovelhas');
  var figuras=el('div','ji-jesus-cena');
  figuras.appendChild(el('span','ji-ovelha','🐑'));
  figuras.appendChild(document.createTextNode(' ✝️ '));
  figuras.appendChild(el('span','ji-ovelha','🐑'));
  figuras.appendChild(el('span','ji-ovelha','🐑'));
  cena.appendChild(figuras);
  cena.appendChild(el('div','ji-cidadao-nome','Jesus e as ovelhas'));
  var perfis=el('div','ji-cidadaos-rodada');
  publica.jogadores.filter(function(j){
   return j.papel!=='infiltrado';
  }).forEach(function(j){
   var perfil=el('div','ji-cidadao-perfil');
   perfil.appendChild(el('div','ji-avatar',j.emoji));
   perfil.appendChild(el('div','ji-cidadao-nome',
    j.nome+(j.id===E.multi.meuId?' (você)':'')+(j.bot?' 🤖':'')));
   perfil.appendChild(el('span','ji-selo cidadao','Cidadão'));
   perfis.appendChild(perfil);
  });
  cena.appendChild(perfis);
  corpo.appendChild(cena);
 }
 var cartao=el('div','ji-cartao');
 cartao.appendChild(el('p','ji-texto',publica.motivoFim||''));
 cartao.appendChild(el('p','ji-objetivo',
  'Palavra dos cidadãos: '+publica.palavraCidadao+
  ' · Palavra dos infiltrados: '+publica.palavraInfiltrado));
 corpo.appendChild(cartao);
 var grade=el('div','ji-revelados');
 publica.jogadores.forEach(function(j){
  var caixa=el('div','ji-revelado '+(j.papel||'cidadao'));
  caixa.appendChild(el('div','ji-avatar',j.emoji));
  caixa.appendChild(el('div','ji-nome',
   j.nome+(j.id===E.multi.meuId?' (você)':'')+(j.bot?' 🤖':'')));
  caixa.appendChild(el('span','ji-selo '+(j.papel||'cidadao'),
   j.papel==='infiltrado'?'Infiltrado':'Cidadão'));
  if(!j.vivo) caixa.appendChild(el('div','','🚪 eliminado'));
  grade.appendChild(caixa);
 });
 corpo.appendChild(grade);
 desenharAvaliacaoFinal(corpo,publica);
 desenharChat(corpo,publica);
 var acoes=el('div','ji-cartao');
 if(E.multi.ativo){
  if(E.multi.host)
   linhaBotoes(acoes,[{texto:'▶ Jogar de novo na sala',
    classe:'ji-verde',fn:function(){
     garantirPodeJogar(function(pode){
      if(!pode) return;
      E.partida=null; E.publica=null; E.segredo=null;
      E.modo='lobby'; anunciarSalaAberta(); desenhar();
     }); }}]);
  else acoes.appendChild(el('p','ji-texto',
   'Esperando o anfitrião chamar para outra partida...'));
  linhaBotoes(acoes,[{texto:'Sair da sala',classe:'ji-preto',
   fn:function(){ sairDaSala(); E.modo='inicio';
    E.partida=null; E.publica=null; E.segredo=null; desenhar(); }}]);
 }else{
  linhaBotoes(acoes,[
   {texto:'▶ Jogar de novo',classe:'ji-verde',
    fn:function(){ comecarPartidaSolo(); }},
   {texto:'Voltar',classe:'ji-preto',fn:function(){
     E.modo='inicio'; E.partida=null; E.publica=null;
     E.segredo=null; desenhar(); }}
  ]);
 }
 corpo.appendChild(acoes);
}

// ===== Pause / Avise o criador =====
function caixaPainel(){
 fecharPainel();
 var painel=document.getElementById('ji-painel');
 painel.style.display='flex';
 var caixa=el('div','ji-caixa');
 painel.appendChild(caixa);
 return caixa;
}
function fecharPainel(){
 var painel=document.getElementById('ji-painel');
 if(painel){ painel.style.display='none'; painel.innerHTML=''; }
}
function continuarDoPause(){
 E.pausado=false;
 if(!E.multi.ativo&&E.partida&&E.prazoCongelado!==null){
  E.partida.prazoFim=Date.now()+E.prazoCongelado;
  vivos().forEach(function(j){
   if(j.bot) j.botAcaoEm=Math.max(j.botAcaoEm,
    Date.now()+900);
  });
 }
 E.prazoCongelado=null;
 fecharPainel();
 desenhar();
}
function abrirPause(){
 if(!E.pausado){
  E.pausado=true;
  if(!E.multi.ativo&&E.partida&&E.partida.prazoFim)
   E.prazoCongelado=Math.max(0,E.partida.prazoFim-Date.now());
 }
 var caixa=caixaPainel();
 caixa.appendChild(el('p','ji-tag',TITULO.toUpperCase()+' · PAUSA'));
 caixa.appendChild(el('h3','','Pausa'));
 caixa.appendChild(el('p','',
  E.multi.ativo?
   'Na sala a partida continua para os outros enquanto você está aqui.':
   'A partida com bots está congelada até você continuar.'));
 linhaBotoes(caixa,[
  {texto:'Continuar',classe:'ji-azul',fn:function(){ continuarDoPause(); }},
  {texto:textoBotaoMicrofone(),classe:'ji-cinza',fn:function(){
    alternarMicrofone().then(function(){
     if(E&&E.pausado) abrirPause(); }); }},
  {texto:'Salvar',classe:'ji-amarelo',fn:function(){
    salvarProgresso(obterProgresso());
    salvarSnapshot();
    var c2=caixaPainel();
    c2.appendChild(el('h3','','Progresso salvo ✓'));
    c2.appendChild(el('p','',
     'Suas partidas e vitórias estão guardadas na sua conta.'));
    linhaBotoes(c2,[{texto:'Continuar',classe:'ji-azul',
     fn:function(){ continuarDoPause(); }}]);
   }},
  {texto:'Avise o criador',classe:'ji-vermelho',
   fn:function(){ abrirAvisoCriador(); }},
  {texto:'Sair',classe:'ji-preto',fn:function(){ fecharInterno(true); }}
 ]);
}
function abrirAvisoCriador(){
 var caixa=caixaPainel();
 caixa.appendChild(el('h3','','Avise o criador'));
 caixa.appendChild(el('p','','Jogo: '+TITULO));
 caixa.appendChild(el('p','',
  'Encontrou um problema neste jogo? Escreva aqui que o criador recebe.'));
 var texto=document.createElement('textarea');
 texto.id='ji-aviso-texto'; texto.rows=4;
 texto.placeholder='Digite o problema aqui...';
 caixa.appendChild(texto);
 var linha=el('div','ji-linha-botoes');
 var enviar=el('button','ji-vermelho','Enviar aviso'); enviar.type='button';
 enviar.onclick=function(){
  var msg=texto.value.trim();
  if(!msg){ texto.focus(); return; }
  enviar.disabled=true; enviar.textContent='Enviando...';
  enviarAvisoCriador(msg,function(ok){
   var c2=caixaPainel();
   c2.appendChild(el('h3','',ok?'Aviso enviado ✓':'Aviso guardado'));
   c2.appendChild(el('p','',
    ok?'Obrigado! O criador vai ver o problema neste jogo.'
      :'Sem conexão com o banco agora: o aviso ficou guardado neste aparelho e sobe depois.'));
   linhaBotoes(c2,[{texto:'Continuar',classe:'ji-azul',
    fn:function(){ abrirPause(); }}]);
  });
 };
 var voltar=el('button','ji-azul','Voltar'); voltar.type='button';
 voltar.onclick=function(){ abrirPause(); };
 linha.append(enviar,voltar);
 caixa.appendChild(linha);
 try{ texto.focus(); }catch(e){}
}
function enviarAvisoCriador(msg,cb){
 var info={jogoId:JOGO_ID,jogoTitulo:TITULO,faseIndice:0,
  faseTitulo:TITULO,referencia:FINAL_REF,mensagem:msg};
 if(E.callbacks.avisarCriador){
  try{
   var r=E.callbacks.avisarCriador(info);
   if(r&&r.then) r.then(function(ok){ cb(ok!==false); },
    function(){ cb(false); });
   else cb(r!==false);
  }catch(e){ cb(false); }
  return;
 }
 var conta=obterUsuario();
 var registro={fase:TITULO,referencia:FINAL_REF,mensagem:msg,
  usuario:conta?(conta.usuario||conta.nome||''):'',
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

// ===== Entrada / saída =====
function iniciarJogoInfiltrado(container,callbacks){
 fecharInterno(false);
 injetarCss();
 callbacks=callbacks||{};
 E={
  callbacks:callbacks,container:container,
  modo:'inicio',totalSolo:6,tamanhoSala:8,completarBots:true,
  avisoSala:'',rascunho:'',meuVoto:null,ultimoPar:null,
  minhaProtecao:null,sacrificioArmado:false,meuSacrificioUsado:false,
  partida:null,publica:null,publicaRecebidaEm:0,segredo:null,
  progressoSalvoPartida:null,pausado:false,prazoCongelado:null,
  avaliacao:{estado:'carregando',bloqueadoAte:0,likes:0,
   denuncias:0,votos:{},enviando:{},aviso:'',erro:'',
   ultimaVerificacao:0},
  progresso:null,timers:[],ouvintes:[],audio:null,
  observadoresSalas:{},mostrarSalasAbertas:false,timerEleicao:null,
  diretorio:{canal:null,conectado:false,salas:[],anunciando:false},
  multi:{ativo:false,host:true,codigo:'',canal:null,meuId:'eu',
   meuNome:'Você',presenca:[],conectado:false,hostId:null,
   padrao:false,nomeSala:'',entrouEm:0,estadoPedidoPara:null,
   sentado:false,assento:0,sentadoEm:0},
  voz:{ligado:false,pedindo:false,stream:null,pares:{},falando:{},
   analisadorLocal:null,timerNivel:0,timerAviso:0}
 };
 E.multi.meuNome=meuNome();
 var tela=el('div','ji-tela');
 tela.id='ji-tela';
 var topo=el('div','ji-topo');
 topo.appendChild(el('h2','','🕵️ '+TITULO));
 var mic=el('button','ji-btn-redondo','🔇');
 mic.id='ji-microfone'; mic.type='button';
 mic.style.display='none';
 mic.onclick=function(){ alternarMicrofone(); };
 var pause=el('button','ji-btn-redondo','❚❚');
 pause.id='ji-pause'; pause.type='button';
 pause.setAttribute('aria-label','Pausar');
 pause.onclick=function(){ abrirPause(); };
 topo.append(mic,pause);
 var corpo=el('div','ji-corpo'); corpo.id='ji-corpo';
 var painel=el('div','ji-painel'); painel.id='ji-painel';
 painel.style.display='none';
 var aviso=el('div','ji-aviso-voz'); aviso.id='ji-voz-aviso';
 aviso.style.display='none';
 tela.append(topo,corpo,painel,aviso);
 document.body.appendChild(tela);
 E.tela=tela; E.corpo=corpo;
 var aoEsconder=function(){
  if(document.visibilityState==='hidden') salvarSnapshot();
 };
 var aoFecharPagina=function(){ salvarSnapshot(); };
 document.addEventListener('visibilitychange',aoEsconder);
 window.addEventListener('pagehide',aoFecharPagina);
 E.ouvintes.push([document,'visibilitychange',aoEsconder],
  [window,'pagehide',aoFecharPagina]);
 E.tickTimer=setInterval(tick,400);
 var retorno={fechar:function(){ fecharInterno(false); },
  estado:function(){ return E; }};
 var clienteStatus=obterSupabase(), usuarioStatus=obterUsuario();
 if(clienteStatus&&usuarioStatus&&usuarioStatus.id&&
    clienteStatus.rpc){
  // Clicar em Jogar confere o bloqueio antes de abrir qualquer
  // sala/partida: bloqueado vê a tela com o cronômetro.
  E.modo='verificando';
  desenhar();
  verificarStatusAvaliacao().then(function(pode){
   if(!E||E.tela!==tela) return;
   if(!pode||bloqueadoAgora()){ mostrarBloqueado(); return; }
   seguirAbertura();
  });
  return retorno;
 }
 E.avaliacao.estado='indisponivel';
 seguirAbertura();
 return retorno;
 function seguirAbertura(){
 // Convite pra jogar: entra direto na sala do convite.
 if(callbacks.salaConvite&&callbacks.salaConvite.codigo){
  E.modo='inicio';
  desenhar();
  entrarNaSala(String(callbacks.salaConvite.codigo).toUpperCase(),
   !!callbacks.salaConvite.host);
  return;
 }
 // continuar partida solo de onde estava, abrindo pausado
 var restaurado=callbacks.restaurarEstado;
 if(restaurado&&restaurado.partida&&restaurado.partida.jogadores&&
    restaurado.partida.fase!=='fim'){
  E.partida=restaurado.partida;
  E.segredo=restaurado.segredo||null;
  // snapshot de antes dos poderes: completa os campos novos
  E.partida.jogadores.forEach(function(j){
   if(j.poder===undefined) j.poder=null;
   if(j.poderUsado===undefined) j.poderUsado=false;
  });
  if(E.partida.protecaoId===undefined){
   E.partida.protecaoId=null; E.partida.sacrificioId=null;
   E.partida.protegidoId=null; E.partida.sacrificouId=null;
   E.partida.palavraInfiltradoRevelada=false;
  }
  if(E.segredo&&E.segredo.poder===undefined){
   E.segredo.poder=null; E.segredo.poderUsado=false;
  }
  E.totalSolo=restaurado.totalSolo||E.partida.jogadores.length;
  // prazo novo ao voltar: o relógio não correu enquanto estava fora
  var tempoFase=E.partida.fase==='sorteio'?TEMPO_SORTEIO:
   E.partida.fase==='palavra'?TEMPO_PALAVRA:
   E.partida.fase==='descricao'?TEMPO_DESCRICAO:
   E.partida.fase==='chamada'?TEMPO_CHAMADA:
   E.partida.fase==='votacao'?TEMPO_VOTACAO:
   E.partida.fase==='computando'?TEMPO_COMPUTANDO:TEMPO_RESULTADO;
  E.partida.prazoFim=Date.now()+tempoFase*1000;
  E.partida.jogadores.forEach(function(j){
   if(j.bot) j.botAcaoEm=Date.now()+1800+Math.random()*2500;
  });
  E.modo='partida';
  E.publica=estadoPublico();
  desenhar();
  abrirPause();
 }else{ E.modo='inicio'; desenhar(); }
 }
}
function fecharInterno(avisarSaida){
 if(!E) return;
 var sessao=E;
 if(avisarSaida) limparSnapshotSeMeu();
 else salvarSnapshot();
 pararObservadoresSalas();
 pararDiretorioSalas();
 sairDaSala();
 clearInterval(sessao.tickTimer);
 sessao.timers.forEach(function(t){ clearTimeout(t); });
 sessao.ouvintes.forEach(function(o){
  o[0].removeEventListener(o[1],o[2],o[3]);
 });
 if(sessao.audio){ try{ sessao.audio.close(); }catch(e){} }
 if(sessao.tela&&sessao.tela.parentNode)
  sessao.tela.parentNode.removeChild(sessao.tela);
 E=null;
 if(avisarSaida&&sessao.callbacks.aoSair){
  try{ sessao.callbacks.aoSair(); }catch(e){}
 }
}

window.iniciarJogoInfiltrado=iniciarJogoInfiltrado;
window.fecharJogoInfiltrado=function(){ fecharInterno(false); };
window.JOGO_INFILTRADO_DADOS={id:JOGO_ID,titulo:TITULO,
 descricao:DESCRICAO,pares:PARES.length,salasPadrao:SALAS_PADRAO,
 infiltradosPara:infiltradosPara,
 iniciar:iniciarJogoInfiltrado,
 fechar:function(){ fecharInterno(false); },
 estado:function(){ return E; },
 avaliacao:{verificar:verificarStatusAvaliacao,
  avaliar:avaliarJogador,abrirDenuncia:abrirDenuncia,
  formatarRestante:formatarRestante,
  estado:function(){ return E?E.avaliacao:null; }},
 voz:{alternar:alternarMicrofone,sinal:receberSinalVoz,
  desligar:desligarVozTotal,
  estado:function(){ return E?E.voz:null; }}};
})();
