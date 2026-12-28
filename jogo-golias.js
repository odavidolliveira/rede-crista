// ===== Davi contra o Gigante (3D, Three.js) =====
// 3o jogo do Davi: jornada em 6 fases distintas por 1 Samuel 17 —
// o recado de Jese, o desafio no acampamento, a armadura de Saul, as
// cinco pedras do ribeiro, a aproximacao no vale e a funda. Cutscenes
// educativas antes/durante/depois apresentam a Palavra; multidoes dos
// dois lados do vale torcem e reagem, Golias cai PRA FRENTE com o
// rosto em terra (17:49). Na luta Davi da soco/chute, mas 2 golpes
// o derrubam.
// Mesmo padrao visual/estrutural de jogo-davi.js e
// jogo-jesus.js: Three.js r128 da cdnjs, low-poly, joystick no celular,
// camera 360 arrastando na metade direita, correr/pular, WASD/setas +
// espaco + Shift + E no PC, tela deitada, dispose completo ao sair.
//
// API (quem chama e o index.html, igual ao abrirJogoDavi3D):
//   window.iniciarJogoGolias(container, callbacks)
//     container: elemento (ou id dele) onde a tela do jogo entra
//     callbacks (todos opcionais; sem eles usa os globais do index.html):
//       faseInicial: numero da fase (0..5). Sem ele: continua do progresso
//         (concluiu>0 comeca da fase 1; senao faseMaxima), igual ao Davi.
//       obterProgresso(id) -> {faseMaxima, concluiu, tentativas, pontos}
//       salvarProgresso(id, progresso)  // id 'golias'; o merge por maximo
//         continua sendo do salvarDadosDesafio no index.html
//       mostrarVersiculo(ref, elemento) // ex.: mostrarVersoDesafio
//       avisarCriador(info) -> bool/Promise<bool> // info: {jogoId,
//         jogoTitulo, faseIndice, faseTitulo, referencia, mensagem}
//         Sem ele: mesmo padrao do jogo-davi.js (fila local
//         'rc_avisos_criador' + tabela avisos_criador no Supabase).
//       aoSair()     // chamado ao sair/voltar (ex.: renderizarJogoDavi)
//       aoConcluir(id, progresso) // ao derrubar o Golias da ultima fase
//       restaurarEstado: estado salvo do snapshot 'rc_jogo_em_andamento'
//         (ver abaixo); com ele a fase abre PAUSADA exatamente onde
//         estava. Sem ele (null/ausente), cutscene/intro normais.
// Continuar exatamente onde estava: snapshot continuo em localStorage
// 'rc_jogo_em_andamento' = {jogo:'golias', fase, estado, salvoEm}.
// Salva a cada ~2s dentro da fase (nunca no painel de vitoria/final/
// derrota), ao esconder a aba e no pagehide. Sair voluntario limpa o
// snapshot deste jogo; completar a fase aponta para a proxima
// (estado:null) e completar o jogo limpa. Fechar sem avisarSaida
// (app morto) mantem o snapshot.
//   Retorna {fechar:function(){}, estado:function(){}} ou null se o
//   container nao existir. window.fecharJogoGolias() fecha sem aoSair.
//   window.JOGO_GOLIAS_DADOS expoe id/titulo/descricao/fases para o card.
// Progresso (id 'golias'): faseMaxima e o indice da PROXIMA fase;
// derrubar o gigante da ultima fase soma concluiu e faseMaxima fica no
// ultimo indice; tentativas soma 1 a cada pedra atirada. O campo
// jornada6 marca o formato novo de 6 fases: progresso antigo (3 fases,
// mesma luta) e mapeado uma vez — faseMaxima 1 (luta em movimento)
// vira a fase 5 (o vale) e 2 (luta final) vira a fase 6 (a funda). Se o Three.js nao baixar ou o WebGL falhar, mostra
// mensagem com Voltar (nunca quebra a pagina nem apaga progresso).
(function(){
'use strict';

var JOGO_ID='golias';
var TITULO='Davi contra o Gigante';
var DESCRICAO='Do recado de Jessé à pedra na testa do gigante: leve comida aos irmãos no acampamento, ouça o desafio de Golias, prove a armadura de Saul, escolha cinco pedras lisas no ribeiro e desça ao vale só com o cajado e a funda.';
var FINAL_TITULO='O gigante caiu!';
var FINAL_TEXTO='Com uma funda e uma pedra, Davi venceu o filisteu — sem espada na mão. Todo o Israel viu que o Senhor não salva com espada nem com lança: a batalha é do Senhor.';
var FINAL_REF='1 Samuel 17:50';

// 6 fases distintas, na ordem de 1 Samuel 17 — cada uma com lugar,
// objetivo e mecanica proprios (nada de repetir a mesma luta).
// velEscudeiro/velGolias em unidades/s; miraVel = velocidade da mira
// oscilante; alvoRaio = raio do alvo na testa, em pixels da tela.
var FASES=[
 {tipo:'recado',titulo:'Fase 1 — O recado do pai',ref:'1 Samuel 17:17-20',
  historia:'Jessé manda Davi ao acampamento: "Toma um efa deste grão tostado e estes dez pães, e corre a levá-los a teus irmãos; e estes dez queijos, ao capitão de mil. E vê como estão teus irmãos". Davi se levanta de madrugada, deixa as ovelhas com um guarda e chega ao acampamento. Leve a comida aos irmãos e os queijos ao capitão.',
  fala:'"Toma um efa deste grão tostado e estes dez pães, e corre a levá-los a teus irmãos; e estes dez queijos, ao capitão de mil."',
  falaRef:'1 Samuel 17:17-18',rotuloFala:'Jessé manda',
  como:'Ande pelo acampamento com o joystick (no PC, W/A/S/D ou setas) e arraste a tela para girar a câmera. Chegue perto dos irmãos e do capitão e toque no botão de ação (E no PC) para entregar. Correr (Shift) e Pular (espaço) também funcionam.',
  vitoriaTitulo:'Comida entregue!',
  vitoriaTexto:'Davi chegou ao acampamento e entregou o que Jessé mandou. Mas, bem naquela hora, o gigante Golias saiu das fileiras dos filisteus e lançou o seu desafio — e Davi ouviu.',
  vitoriaRef:'1 Samuel 17:20-23',
  inicio:{x:0,z:-24},velEscudeiro:0,velGolias:0,miraVel:1.5,alvoRaio:46,vento:0,escudoNaMira:false},
 {tipo:'desafio',titulo:'Fase 2 — O desafio do gigante',ref:'1 Samuel 17:23-32',
  historia:'Golias desafia Israel, e todos os homens de Israel fogem dele, apavorados. Davi pergunta aos soldados: "Que farão ao homem que ferir este filisteu?" Eliabe, seu irmão mais velho, se ira contra ele. Mas as palavras de Davi chegam a Saul, e o rei o manda chamar. Ouça os soldados, fale com Eliabe e vá até Saul.',
  fala:'"Escolhei dentre vós um homem que desça contra mim. Se ele puder pelejar comigo e me ferir, seremos vossos servos; porém, se eu prevalecer contra ele e o ferir, sereis nossos servos."',
  falaRef:'1 Samuel 17:8-9',rotuloFala:'Golias desafia',
  como:'Ande pelo acampamento e fale com as pessoas na ordem: os soldados, Eliabe e, por fim, Saul. Chegue perto e toque no botão de ação (E no PC) para conversar.',
  vitoriaTitulo:'Diante do rei!',
  vitoriaTexto:'Davi chegou diante de Saul e disse: "Não desfaleça o coração de ninguém por causa dele; teu servo irá e pelejará contra este filisteu".',
  vitoriaRef:'1 Samuel 17:32',
  inicio:{x:-6,z:-24},velEscudeiro:0,velGolias:0,miraVel:1.5,alvoRaio:46,vento:0,escudoNaMira:false},
 {tipo:'armadura',titulo:'Fase 3 — A armadura de Saul',ref:'1 Samuel 17:33-40',
  historia:'Saul diz: "Tu não poderás ir contra este filisteu, pois és ainda moço". Davi conta como o Senhor o livrou do leão e do urso guardando as ovelhas. Saul então o veste com a sua armadura: capacete de bronze, couraça e espada. Davi tenta andar... e não consegue. Prove a armadura, tente andar com ela e tire-a, como Davi fez.',
  fala:'"O Senhor, que me livrou das garras do leão e das garras do urso, ele me livrará da mão deste filisteu."',
  falaRef:'1 Samuel 17:37',rotuloFala:'Davi responde a Saul',
  como:'Fale com Saul, vista a armadura no suporte e tente andar até a marca dourada — ela é pesada demais. Depois tire a armadura e pegue o cajado e a funda.',
  vitoriaTitulo:'Sem a armadura do rei!',
  vitoriaTexto:'Davi tirou a armadura: "Não posso andar com isto, pois nunca o experimentei". Ele tomou o cajado na mão e foi ao ribeiro — do jeito de pastor, confiando no Senhor.',
  vitoriaRef:'1 Samuel 17:39-40',
  inicio:{x:5,z:-22},velEscudeiro:0,velGolias:0,miraVel:1.5,alvoRaio:46,vento:0,escudoNaMira:false},
 {tipo:'pedras',titulo:'Fase 4 — As cinco pedras',ref:'1 Samuel 17:40',
  historia:'Davi escolheu para si cinco pedras lisas do ribeiro, e pôs no alforje de pastor que trazia, e tomou na mão a sua funda; e chegou-se ao filisteu. Desça ao ribeiro e pegue as cinco pedras lisas, uma por uma — elas aparecem no alforje.',
  fala:'"E escolheu para si cinco pedras lisas do ribeiro, e pôs no alforje de pastor que trazia."',
  falaRef:'1 Samuel 17:40',rotuloFala:'A Palavra',
  como:'Ande até cada pedra brilhando no ribeiro e toque no botão de ação (E no PC) para pegar. São cinco pedras lisas, uma por uma.',
  vitoriaTitulo:'Alforje cheio!',
  vitoriaTexto:'Cinco pedras lisas no alforje, cajado e funda na mão. Davi está pronto para descer ao vale ao encontro do gigante.',
  vitoriaRef:'1 Samuel 17:40',
  inicio:{x:0,z:-13},velEscudeiro:0,velGolias:0,miraVel:1.5,alvoRaio:46,vento:0,escudoNaMira:false},
 {tipo:'vale',titulo:'Fase 5 — O vale',ref:'1 Samuel 17:41-45',
  historia:'O filisteu vem vindo, e o escudeiro adiante dele. Golias olha para Davi, despreza-o e diz: "Sou eu algum cão, para que venhas a mim com paus?" Aproxime-se do gigante desviando do escudeiro — cuidado: 2 golpes derrubam Davi. Chegando perto, Davi responde em nome do Senhor.',
  fala:'"Sou eu algum cão, para que venhas a mim com paus? Vem a mim, e darei a tua carne às aves do céu e às bestas do campo."',
  falaRef:'1 Samuel 17:43-44',rotuloFala:'Golias despreza Davi',
  como:'Aproxime-se do gigante até a marca dourada, desviando do escudeiro que guarda a passagem. Corra (Shift), pule (espaço) e use 👊 soco (F) e 🦶 chute (G) para afastá-lo — mas desvie dos golpes: 2 derrubam Davi (❤️❤️).',
  vitoriaTitulo:'"Eu venho a ti em nome do Senhor!"',
  vitoriaTexto:'Davi respondeu ao gigante: "Tu vens a mim com espada, e com lança, e com escudo; porém eu venho a ti em nome do Senhor dos Exércitos". Agora, a funda!',
  vitoriaRef:'1 Samuel 17:45',
  inicio:{x:0,z:4},velEscudeiro:4.4,velGolias:1.4,miraVel:2.0,alvoRaio:40,vento:0,escudoNaMira:true},
 {tipo:'funda',titulo:'Fase 6 — A funda',ref:'1 Samuel 17:48-50',
  historia:'Quando o filisteu se levanta e vem ao encontro de Davi, Davi se apressa e corre para a linha de batalha. Ele mete a mão no alforje, tira uma pedra e a atira com a funda. Golias avança, o escudeiro cruza com o escudo e o vento do vale empurra a mira. Gire a funda e acerte a testa do gigante!',
  fala:'"Hoje mesmo o Senhor te entregará na minha mão... e toda a terra saberá que há Deus em Israel."',
  falaRef:'1 Samuel 17:46',rotuloFala:'Davi declara',
  como:'Segure o botão de ação (E no PC) para girar a funda e solte quando a mira estiver bem no meio da testa dele. Errar gasta uma pedra; acabaram, volte ao ribeiro e pegue mais cinco. Desvie da lança e da escudada: 2 golpes derrubam Davi (❤️❤️).',
  vitoriaTitulo:'O gigante caiu!',
  vitoriaTexto:'Com uma funda e uma pedra, Davi venceu o filisteu — sem espada na mão.',
  vitoriaRef:'1 Samuel 17:50',
  inicio:{x:0,z:8},velEscudeiro:5.4,velGolias:2.2,miraVel:2.6,alvoRaio:33,vento:24,escudoNaMira:true}
];
// Provocacoes de Golias durante o jogo (1 Samuel 17:8-10, 43-44).
var FALAS_GOLIAS=[
 'Golias: "Escolhei dentre vós um homem que desça contra mim!"',
 'Golias: "Se ele puder pelejar comigo e me ferir, seremos vossos servos."',
 'Golias: "Hoje desafio as tropas de Israel!"',
 'Golias: "Sou eu algum cão, para que venhas a mim com paus?"',
 'Golias: "Vem a mim, e darei a tua carne às aves do céu!"'
];
var FALAS_ERRO=[
 'Golias ri: "É só isso, pastorzinho?"',
 'A pedra passou raspando! Gire a funda e mire de novo.',
 'Quase! Espere a mira passar bem no meio da testa dele.',
 'Golias zomba: "Vem a mim!" Não desista — Davi tinha cinco pedras.'
];

var THREE_CDN='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
// Mapa do vale: Davi comeca ao sul (z=-24), o ribeiro cruza em z=0 e
// Golias espera ao norte (z=26), com os filisteus atras e Israel atras
// de Davi. Frente do personagem = +z, como no jogo-davi.js.
var Z_RIBEIRO=0, Z_GOLIAS=26, Z_DAVI=-24;
var LIMITE_X=25, LIMITE_Z_MIN=-30, LIMITE_Z_MAX=33;
var DIST_ATIRAR=15.5; // distancia maxima de Davi ao Golias para atirar
var TOTAL_PEDRAS=5;

var E=null; // estado da sessao ativa (uma por vez)

function el(tag,classe,texto){
 var e=document.createElement(tag);
 if(classe) e.className=classe;
 if(texto!==undefined) e.textContent=texto;
 return e;
}
function clamp(v,a,b){ return Math.max(a,Math.min(b,v)); }
function distancia(x1,z1,x2,z2){ return Math.hypot(x2-x1,z2-z1); }

// ===== CSS proprio (prefixo jg-, valores espelhados do .jd-/.jj-) =====
var CSS_JG=[
'.jg-tela{position:fixed;inset:0;z-index:999;overscroll-behavior:none;background:#79b5dd;overflow:hidden;touch-action:none;font-family:Poppins,Noto Color Emoji,Segoe UI Emoji,Apple Color Emoji,Arial,sans-serif}',
'.jg-tela button,.jg-tela textarea{font-family:inherit;font-weight:600}',
'.jg-3d{position:absolute;inset:0}.jg-3d canvas{display:block}',
'.jg-hud{position:absolute;top:0;left:0;right:0;z-index:3;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-start;gap:6px 10px;box-sizing:border-box;padding:10px 12px;pointer-events:none;color:#fff;text-shadow:0 1px 4px rgba(0,0,0,.65)}',
'.jg-hud-esq{display:flex;flex-direction:column;gap:2px;max-width:70%;min-width:0;overflow-wrap:break-word;opacity:1;transition:opacity .8s ease}',
'.jg-hud-esq.jg-oculta{opacity:0}',
'.jg-hud-esq b{font-size:15px}.jg-hud-esq span{font-size:12.5px}',
'.jg-hud-dir{display:flex;align-items:center;gap:10px;flex:none}',
'#jg-pedras,#jg-vidas{background:rgba(10,30,50,.65);border:2px solid rgba(255,255,255,.8);border-radius:999px;padding:9px 16px;font-size:17px;font-weight:bold}',
'.jg-golpes{display:flex;gap:12px}',
'.jg-golpes button{width:64px;height:64px;border-radius:50%!important;padding:0!important;font-size:26px!important}',
'.jg-cutscene{position:absolute;inset:0;z-index:7;pointer-events:none;display:none}',
'.jg-cutscene .barra{position:absolute;left:0;right:0;height:0;background:transparent}',
'.jg-cutscene .barra-cima{top:0}.jg-cutscene .barra-baixo{bottom:0}',
'.jg-cut-balao{position:absolute;top:10px;left:12px;width:min(560px,72vw);max-height:27vh;max-height:27dvh;display:flex;flex-direction:column;pointer-events:auto;background:rgba(8,22,38,.82);color:#fff;border-radius:12px;padding:8px 12px;box-sizing:border-box;box-shadow:0 6px 18px rgba(0,0,0,.35)}',
'.jg-cut-balao .quem{color:#ffd94d;font-weight:bold;font-size:11.5px;letter-spacing:1px;margin:0;flex:none;overflow-wrap:break-word}',
'.jg-cut-balao .texto{font-family:Lora,Georgia,serif;font-size:clamp(13px,3.4vw,14.5px);line-height:1.4;margin:2px 0 0;overflow:auto;min-height:0;touch-action:pan-y;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;overflow-wrap:break-word}',
'.jg-cut-balao .ref{color:#b9c9da;font-size:11.5px;margin:3px 0 0;flex:none;overflow-wrap:break-word}',
'.jg-cut-botoes{position:absolute;top:10px;right:12px;display:flex;gap:8px;pointer-events:auto}',
'.jg-cut-botoes button{border:0;border-radius:999px;padding:7px 14px;font-size:13.5px;font-weight:bold;color:#fff;background:#1a73c9;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.35)}',
'.jg-cut-botoes .pular{background:rgba(10,30,50,.6);padding:7px 11px;font-size:12.5px}',
'#jg-pause{pointer-events:auto;width:48px;height:48px;flex:none;border-radius:50%;border:1px solid rgba(20,30,45,.14);background:rgba(255,255,255,.97);color:#14181f;font-size:20px;line-height:1;cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,.22)}',
'.jg-pilula{pointer-events:none;display:flex;align-items:center;gap:10px;flex:none}',
'.jg-pilula-btn{pointer-events:auto;width:48px;height:48px;flex:none;border:1px solid rgba(20,30,45,.14);background:rgba(255,255,255,.97);color:#14181f;border-radius:50%;display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,.22)}',
'.jg-pilula-btn.desligado{opacity:.35}',
'.jg-pilula-btn:active{background:#eef2f6}',
'.jg-hud-esq{display:none!important}',
'.jg-hud-dir>span{display:none!important}',


'.jg-fala{position:absolute;top:74px;left:50%;transform:translateX(-50%);z-index:3;width:max-content;max-width:min(620px,92vw);box-sizing:border-box;max-height:36vh;max-height:36dvh;overflow:auto;touch-action:pan-y;overscroll-behavior:contain;overflow-wrap:break-word;line-height:1.4;background:rgba(255,255,255,.95);color:#5a1f1f;border-radius:22px;padding:9px 18px;font-weight:bold;font-size:14.5px;text-align:center;box-shadow:0 6px 20px rgba(0,0,0,.3)}',
'.jg-joy{position:absolute;left:26px;bottom:26px;z-index:3;width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.16);border:2px solid rgba(255,255,255,.55);touch-action:none}',
'.jg-knob{position:absolute;left:50%;top:50%;width:58px;height:58px;border-radius:50%;background:rgba(255,255,255,.78);border:2px solid rgba(20,50,80,.5);transform:translate(-50%,-50%);pointer-events:none;will-change:transform}',
'.jg-botoes{position:absolute;right:24px;bottom:30px;z-index:3;display:flex;flex-direction:column;gap:14px;align-items:flex-end}',
'.jg-botoes button{border:2px solid rgba(255,255,255,.75);border-radius:999px;padding:16px 24px;font-size:15.5px;font-weight:bold;color:#fff;background:rgba(10,30,50,.6);cursor:pointer;touch-action:none;max-width:62vw;overflow-wrap:break-word;white-space:normal}',
'#jg-acao{background:#1a73c9}',
'#jg-correr.ativo{background:#e8a33d}',
'.jg-mira{position:absolute;inset:0;z-index:4;pointer-events:none;display:none}',
'.jg-alvo{position:absolute;border:3px solid #ffd94d;border-radius:50%;transform:translate(-50%,-50%);box-shadow:0 0 0 2px rgba(0,0,0,.35),inset 0 0 18px rgba(255,217,77,.45)}',
'.jg-marcador{position:absolute;width:18px;height:18px;border-radius:50%;background:#ff4040;border:3px solid #fff;transform:translate(-50%,-50%);box-shadow:0 2px 8px rgba(0,0,0,.5)}',
'.jg-virar{position:absolute;inset:0;z-index:5;display:none;align-items:center;justify-content:center;text-align:center;background:#10283f;color:#fff;padding:24px;box-sizing:border-box;overflow:auto;touch-action:pan-y;overflow-wrap:break-word}',
'.jg-painel{position:absolute;inset:0;z-index:6;display:flex;align-items:center;justify-content:center;background:rgba(5,15,28,.55);padding:16px;box-sizing:border-box}',
'.jg-caixa{background:#fff;color:#1c2733;border:1px solid rgba(20,30,45,.12);border-radius:22px;padding:20px 22px;max-width:620px;width:100%;max-height:92%;max-height:92dvh;overflow:auto;touch-action:pan-y;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;overflow-wrap:break-word;box-shadow:0 14px 40px rgba(0,0,0,.28);box-sizing:border-box}',
'.jg-caixa h3{margin:4px 0 8px;font-size:20px;color:#14181f}',
'.jg-tag{letter-spacing:2px;font-size:11.5px;font-weight:bold;color:#a87b00;margin:0}',
'.jg-ref{color:#5b6b7a;font-size:12.5px}',
'.jg-historia{font-size:15px;line-height:1.55}',
'.jg-objetivo{font-size:13px;color:#8a6500;font-weight:bold;line-height:1.5}',
'.jg-fala-painel{font-family:Lora,Georgia,serif;font-style:italic;font-size:15.5px;line-height:1.55;color:#4a3a10;background:#fdf6e0;border-left:4px solid #c92b3a;border-radius:8px;padding:12px 14px;margin:12px 0}',
'.jg-fala-painel .ref{color:#ffd94d;font-weight:bold;font-style:normal;font-size:13px;margin:0 0 6px}',
'.jg-verso{font-family:Lora,Georgia,serif;background:#fdf6e0;border-left:4px solid #e8b93d;border-radius:8px;padding:12px 14px;margin:12px 0;line-height:1.65}',
'.jg-verso .ref{color:#8a6500;font-weight:bold;font-size:13px;margin:0 0 6px}',
'.jg-verso p{margin:6px 0}',
'.jg-linha-botoes{display:flex;gap:10px;flex-wrap:wrap;margin-top:16px}',
'.jg-linha-botoes button{flex:1;min-width:min(140px,100%);overflow-wrap:break-word;white-space:normal;border:0;border-radius:12px;padding:15px 16px;font-size:15px;font-weight:bold;cursor:pointer;color:#fff}',
'.jg-azul{background:#1a73c9}.jg-vermelho{background:#c92b3a}.jg-amarelo{background:#e8b93d;color:#3a2c00!important}.jg-preto{background:#111}',
'.jg-caixa textarea{width:100%;box-sizing:border-box;border:1px solid rgba(20,30,45,.25);border-radius:12px;padding:10px;font-size:16px;color:#1c2733;background:#fff}'
].join('\n');
function injetarCss(){
 if(document.getElementById('jogo-golias-3d-css')) return;
 var estilo=document.createElement('style');
 estilo.id='jogo-golias-3d-css';
 estilo.textContent=CSS_JG;
 document.head.appendChild(estilo);
}

// ===== Three.js da CDN, so ao abrir (mesmo carregarThree do Davi) =====
function carregarThree(cb,erro){
 if(window.THREE){ cb(); return; }
 var feito=false;
 var script=document.createElement('script');
 script.src=THREE_CDN;
 script.onload=function(){ if(!feito){ feito=true; cb(); } };
 script.onerror=function(){ if(!feito){ feito=true; erro(); } };
 document.head.appendChild(script);
 setTimeout(function(){ if(!feito&&!window.THREE){ feito=true; erro(); } },20000);
}

// ===== Progresso: callbacks do index, ou globais atuais como reserva =====
// So os 4 campos que o merge do index guarda (extras sao descartados la).
function obterProgresso(){
 var p=null;
 try{
  if(E.callbacks.obterProgresso) p=E.callbacks.obterProgresso(JOGO_ID);
  else if(typeof dadosJogoBiblico==='function') p=dadosJogoBiblico(JOGO_ID);
  else if(typeof dadosDesafio==='function'){
   var d=dadosDesafio(); p=(d.jogos&&d.jogos[JOGO_ID])||null;
  }
 }catch(e){}
 p=p||{};
 // 1 fase fechada = 1 ponto, toda vez que ganhar (rejogar vale).
 // Recálculo inicial: fases já fechadas viram pontos; depois acumula.
 return {faseMaxima:p.faseMaxima||0,concluiu:p.concluiu||0,
  tentativas:p.tentativas||0,
  pontos:p.pontosV3?(p.pontos||0):
   ((p.concluiu||0)>0?FASES.length:
   Math.min(FASES.length,Math.max(0,p.faseMaxima||0))),
  jornada6:p.jornada6?1:0,pontosV3:1};
}
// Progresso antigo era de 3 fases com a mesma luta repetida. Mapeia uma
// unica vez para a jornada de 6: quem estava na 2a luta entra no vale
// (fase 5) e quem estava na 3a entra direto na funda (fase 6), sem
// perder o lugar. O marcador jornada6 impede mapear de novo.
function mapearFaseAntiga(faseAntiga){
 if(faseAntiga>=2) return 5;
 if(faseAntiga===1) return 4;
 return 0;
}
function migrarProgressoAntigo(){
 var p=obterProgresso();
 if(p.jornada6) return p;
 p.jornada6=1;
 if(!(p.concluiu>0)) p.faseMaxima=mapearFaseAntiga(p.faseMaxima||0);
 salvarProgresso(p);
 return p;
}
function salvarProgresso(p){
 var limpo={faseMaxima:p.faseMaxima||0,concluiu:p.concluiu||0,
  tentativas:p.tentativas||0,pontos:p.pontos||0,jornada6:1,pontosV3:1};
 try{
  if(E.callbacks.salvarProgresso){ E.callbacks.salvarProgresso(JOGO_ID,limpo); return limpo; }
  if(typeof salvarJogoBiblico==='function'){ salvarJogoBiblico(JOGO_ID,limpo); return limpo; }
  if(typeof dadosDesafio==='function'&&typeof salvarDadosDesafio==='function'){
   var d=dadosDesafio(); d.jogos=d.jogos||{}; d.jogos[JOGO_ID]=limpo;
   salvarDadosDesafio(d);
  }
 }catch(e){}
 return limpo;
}
function mostrarVersiculo(ref,caixa){
 var fn=E.callbacks.mostrarVersiculo||
  (typeof mostrarVersoDesafio==='function'?mostrarVersoDesafio:null);
 if(!fn){ caixa.textContent='Leia em '+ref+' na aba Bíblia.'; return; }
 try{
  var r=fn(ref,caixa);
  if(r&&r.catch) r.catch(function(){
   if(caixa.textContent.indexOf('Carregando')===0)
    caixa.textContent='Leia em '+ref+' na aba Bíblia.';
  });
 }catch(e){ caixa.textContent='Leia em '+ref+' na aba Bíblia.'; }
}


// ===== Continuar exatamente onde estava (snapshot) =====
// Contrato com o app: localStorage 'rc_jogo_em_andamento' guarda
// {jogo:'golias', fase:<indice>, estado:{...}|null, salvoEm}.
// estado:null = fase concluida, continuar abre a proxima fase normal.
var CHAVE_EM_ANDAMENTO='rc_jogo_em_andamento';
function numValido(v,padrao,min,max){
 v=Number(v);
 if(!isFinite(v)) return padrao;
 return clamp(v,min,max);
}
function intValido(v,padrao,min,max){
 return Math.round(numValido(v,padrao,min,max));
}
function estadoSerializavel(){
 // Pausado logo apos restaurar: regrava a etapa original (cutscene/
 // gigante caindo) para nao perder onde estava se o app morrer aqui.
 if(E.modo==='pausa'&&E.estadoRetomarPendente)
  return E.estadoRetomarPendente;
 return {v:1,fase:E.fase,modo:E.modo,etapa:E.etapa,
  x:E.x,z:E.z,y:E.y,vy:E.vy,noChao:!!E.noChao,
  direcao:E.direcao,passo:E.passo,tempo:E.tempo,
  yaw:E.yaw,pitch:E.pitch,distCam:E.distCam,
  pedras:E.pedras,vidas:E.vidas,invulneravel:E.invulneravel,
  pedrasChaoPegas:E.pedrasChao.map(function(p){ return !!p.pega; }),
  golias:{x:E.golias.x,z:E.golias.z,caindo:E.golias.caindo,
   cambaleando:E.golias.cambaleando},
  escudeiro:{x:E.escudeiro.x,z:E.escudeiro.z,
   atordoado:E.escudeiro.atordoado},
  cutsceneMeioFeita:!!E.cutsceneMeioFeita,jornada6:1,
  objetivoIndice:E.objetivoIndice||0,comArmadura:!!E.comArmadura,
  samuel:{x:E.samuel.x,z:E.samuel.z,chegou:E.samuel.chegou},
  falaIndice:E.falaIndice,
  projetil:E.projetil?{t:E.projetil.t,de:E.projetil.de,
   para:E.projetil.para,acertou:!!E.projetil.acertou,
   noEscudo:!!E.projetil.noEscudo}:null,
  cutscene:E.cutscene?{origem:E.cutscene.origem||'intro',
   indice:E.cutscene.indice,passos:E.cutscene.passos}:null};
}
function podeSalvarSnapshot(){
 // Dentro da fase sim; vitoria/final/derrota/erro/aviso nao (senao
 // sobrescreveria o apontamento para a proxima fase ou o estado
 // anterior a queda de Davi).
 return !!(E&&E.rodando&&
  ['jogando','cutscene','intro','pausa'].indexOf(E.modo)>=0);
}
function salvarSnapshot(){
 if(!podeSalvarSnapshot()) return;
 try{
  localStorage.setItem(CHAVE_EM_ANDAMENTO,JSON.stringify({
   jogo:JOGO_ID,fase:E.fase,
   estado:estadoSerializavel(),salvoEm:Date.now()}));
  E.ultimoSnapshot=Date.now();
 }catch(e){}
}
function salvarSnapshotSeVenceu(){
 if(E&&Date.now()-(E.ultimoSnapshot||0)>=2000) salvarSnapshot();
}
function limparSnapshotSeDesteJogo(){
 try{
  var snap=JSON.parse(localStorage.getItem(CHAVE_EM_ANDAMENTO)||'null');
  if(snap&&snap.jogo===JOGO_ID)
   localStorage.removeItem(CHAVE_EM_ANDAMENTO);
 }catch(e){}
}
function marcarFaseCompletaSnapshot(){
 var ultima=FASES.length-1;
 if(E.fase>=ultima){ limparSnapshotSeDesteJogo(); return; }
 try{
  localStorage.setItem(CHAVE_EM_ANDAMENTO,JSON.stringify({
   jogo:JOGO_ID,fase:Math.min(E.fase+1,ultima),
   estado:null,salvoEm:Date.now()}));
  E.ultimoSnapshot=Date.now();
 }catch(e){}
}
function pontoValido(p,padrao){
 p=(p&&typeof p==='object')?p:{};
 return {x:numValido(p.x,padrao.x,-60,60),
  y:numValido(p.y,padrao.y,-10,40),
  z:numValido(p.z,padrao.z,-80,80)};
}
function retomarCutsceneRestaurada(c){
 var origens=['intro','meio','final'];
 var origem=origens.indexOf(c.origem)>=0?c.origem:'intro';
 var passos=null;
 if(Array.isArray(c.passos)){
  passos=c.passos.filter(function(p){
   return p&&typeof p.texto==='string'&&p.texto;
  }).map(function(p){
   var passo={cam:pontoValido(p.cam,{x:7.5,y:3.4,z:Z_GOLIAS-11}),
    olhar:pontoValido(p.olhar,{x:0,y:2,z:Z_GOLIAS}),
    quem:typeof p.quem==='string'?p.quem:'NARRADOR',
    texto:p.texto,ref:typeof p.ref==='string'?p.ref:''};
   if(p.acao==='samuel-chega') passo.acao='samuel-chega';
   return passo;
  });
 }
 if(!passos||!passos.length){
  // estado velho/parcial: cutscene de abertura da fase
  passos=passosCutsceneIntro(); origem='intro';
 }
 iniciarCutscene(passos,
  origem==='final'?mostrarVitoria:
  origem==='meio'?function(){ definirModo('jogando'); }:mostrarIntro,
  origem);
 E.cutscene.indice=intValido(c.indice,0,0,passos.length-1);
 mostrarPassoCutscene();
}
function aplicarEstadoRestaurado(est){
 // Estado parcial/velho nunca quebra: cada campo tem fallback.
 est=(est&&typeof est==='object')?est:{};
 E.x=numValido(est.x,0,-LIMITE_X,LIMITE_X);
 E.z=numValido(est.z,Z_DAVI,LIMITE_Z_MIN,LIMITE_Z_MAX);
 E.y=numValido(est.y,0,0,6);
 E.vy=numValido(est.vy,0,-30,15);
 E.noChao=est.noChao!==false&&E.y<=0;
 if(E.noChao){ E.y=0; E.vy=0; }
 E.direcao=numValido(est.direcao,0,-Math.PI*2,Math.PI*2);
 E.passo=numValido(est.passo,0,0,1e6);
 E.tempo=numValido(est.tempo,0,0,1e6);
 E.yaw=numValido(est.yaw,0,-Math.PI*2,Math.PI*2);
 E.pitch=numValido(est.pitch,0.4,0.14,1.05);
 E.distCam=numValido(est.distCam,11.5,7,18);
 E.teclas={}; E.joy.x=0; E.joy.y=0; E.joy.ativo=false;
 E.correr=false; E.empurrao=0; E.andando=false;
 E.camVelYaw=0; E.camVelPitch=0;
 E.girando=false; E.soco=0; E.chute=0; E.cooldownGolpe=0;
 if(['objetivo','pedras','aproximar','mirar'].indexOf(est.etapa)>=0)
  E.etapa=est.etapa;
 E.objetivoIndice=intValido(est.objetivoIndice,0,0,9);
 E.comArmadura=est.comArmadura===true;
 atualizarObjetivoVisual();
 E.pedras=intValido(est.pedras,0,0,TOTAL_PEDRAS);
 E.vidas=intValido(est.vidas,2,0,2);
 E.invulneravel=numValido(est.invulneravel,0,0,2);
 if(Array.isArray(est.pedrasChaoPegas))
  E.pedrasChao.forEach(function(p,i){
   p.pega=est.pedrasChaoPegas[i]===true;
   p.grupo.visible=!p.pega;
  });
 var g=(est.golias&&typeof est.golias==='object')?est.golias:{};
 E.golias.x=numValido(g.x,0,-12,12);
 E.golias.z=numValido(g.z,Z_GOLIAS,8,LIMITE_Z_MAX);
 E.golias.caindo=numValido(g.caindo,0,0,10);
 E.golias.cambaleando=numValido(g.cambaleando,0,0,3);
 E.golias.ataque=0; E.golias.cooldownAtaque=2;
 var esc=(est.escudeiro&&typeof est.escudeiro==='object')?
  est.escudeiro:{};
 E.escudeiro.x=numValido(esc.x,0,-14,14);
 E.escudeiro.z=numValido(esc.z,Z_GOLIAS-6.5,Z_GOLIAS-11,Z_GOLIAS-2);
 E.escudeiro.atordoado=numValido(esc.atordoado,0,0,4);
 E.escudeiro.ataque=0; E.escudeiro.cooldownAtaque=1.2;
 E.cutsceneMeioFeita=est.cutsceneMeioFeita===true;
 var sam=(est.samuel&&typeof est.samuel==='object')?est.samuel:{};
 E.samuel.x=numValido(sam.x,E.samuel.x,-40,0);
 E.samuel.z=numValido(sam.z,E.samuel.z,-40,10);
 E.samuel.chegou=numValido(sam.chegou,0,0,1);
 E.falaIndice=intValido(est.falaIndice,0,0,999);
 E.projetil=null;
 if(est.projetil&&typeof est.projetil==='object'&&
    E.golias.caindo===0){
  var pedra=peca(E.grupoCena,new THREE.SphereGeometry(0.13,9,8),
   material(0x9a9a9a),E.x,1.7,E.z);
  E.projetil={mesh:pedra,
   t:numValido(est.projetil.t,0,0,0.99),duracao:0.62,
   de:pontoValido(est.projetil.de,{x:E.x,y:1.75,z:E.z}),
   para:pontoValido(est.projetil.para,
    {x:E.golias.x,y:3.95,z:E.golias.z}),
   acertou:est.projetil.acertou===true,
   noEscudo:est.projetil.noEscudo===true};
 }
 if(E.pivoGolias) E.pivoGolias.position.set(E.golias.x,0,E.golias.z);
 if(E.golias.caindo>0) atualizarGolias(0); // ja caido no chao
 if(E.escudeiroObj)
  E.escudeiroObj.grupo.position.set(E.escudeiro.x,0,E.escudeiro.z);
 atualizarPedrasVisiveis();
 atualizarHud();
 E.estadoRetomarPendente=null; E.retomarAposPausa=null;
 var etapaDaFase=!(typeof est.fase==='number'&&est.fase!==E.fase&&
  mapearFaseAntiga(est.fase)!==E.fase);
 if(etapaDaFase&&est.modo==='cutscene'&&
    est.cutscene&&typeof est.cutscene==='object'){
  E.estadoRetomarPendente=est;
  var cutSalva=est.cutscene;
  E.retomarAposPausa=function(){ retomarCutsceneRestaurada(cutSalva); };
 }else if(etapaDaFase&&E.golias.caindo>0){
  // Pedra ja tinha derrubado o gigante: continuar leva a cutscene
  // final e a vitoria, sem ficar preso com ele caido.
  E.estadoRetomarPendente=est;
  E.retomarAposPausa=iniciarCutsceneFinal;
 }else if(etapaDaFase&&E.vidas<=0){
  E.estadoRetomarPendente=est;
  E.retomarAposPausa=mostrarDerrota;
 }
 atualizarCamera(0); // camera ja no lugar, sem viajar ate Davi
 abrirPause(true); // pronto para continuar, sem apagar progresso
}
function continuarDoPause(){
 if(!E) return;
 var retomar=E.retomarAposPausa;
 E.retomarAposPausa=null; E.estadoRetomarPendente=null;
 if(retomar) retomar(); else definirModo('jogando');
 salvarSnapshot();
}

// ===== Abertura =====
function iniciarJogoGolias(container,callbacks){
 var caixa=(typeof container==='string')?document.getElementById(container):container;
 if(!caixa) return null;
 if(E) fecharInterno(false); // uma sessao por vez
 injetarCss();
 callbacks=callbacks||{};
 E={callbacks:callbacks,container:caixa,
    fase:0,modo:'carregando',rodando:true,etapa:'objetivo',
    objetivoIndice:0,objetivos:[],npcs:[],comArmadura:false,
    x:0,z:Z_DAVI,y:0,vy:0,noChao:true,passo:0,direcao:0,andando:false,
    correr:false,empurrao:0,
    yaw:0,pitch:0.4,distCam:11.5,camVelYaw:0,camVelPitch:0,
    teclas:{},joy:{x:0,y:0,ativo:false,id:null},
    cam:{id:null,ultimoX:0,ultimoY:0},
    pedras:0,pedrasChao:[],obstaculos:[],
    vidas:2,invulneravel:0,soco:0,chute:0,cooldownGolpe:0,
    reacao:'normal',tempoReacao:0,cutscene:null,cutsceneMeioFeita:false,
    samuel:{x:-21.5,z:-13,chegou:0},torcida:[],fogueira:null,
    golias:{x:0,z:Z_GOLIAS,caindo:0,cambaleando:0,ataque:0,cooldownAtaque:2},
    escudeiro:{x:0,z:Z_GOLIAS-6.5,passo:0,atordoado:0,ataque:0,cooldownAtaque:1.2},
    girando:false,tempoGiro:0,miraDX:0,miraDY:0,projetil:null,arremesso:0,
    falaIndice:0,tempoFala:6,tempo:0,ultimoQuadro:0,
    renderer:null,scene:null,camera:null,grupoCena:null,
    davi:null,goliasObj:null,escudeiroObj:null,animados:[],agua:null,
    raf:0,timerHud:0,timers:[],ouvintes:[],
    restaurarPendente:(callbacks.restaurarEstado&&
     typeof callbacks.restaurarEstado==='object')?
     callbacks.restaurarEstado:null,
    retomarAposPausa:null,estadoRetomarPendente:null,ultimoSnapshot:0};
 aquecerVozes();
 var progresso=migrarProgressoAntigo();
 var faseInicial;
 if(typeof callbacks.faseInicial==='number'){
  faseInicial=callbacks.faseInicial;
  // o index passa a fase guardada: se ela ainda era do formato antigo
  // (sem marcador antes da migracao), o valor ja veio mapeado acima
  // quando bate com o progresso; reiniciar (0) continua sendo 0.
  if(faseInicial>0&&faseInicial<FASES.length&&
     mapearFaseAntiga(faseInicial)===progresso.faseMaxima&&
     faseInicial!==progresso.faseMaxima)
   faseInicial=progresso.faseMaxima;
 }else if(E.restaurarPendente&&
         typeof E.restaurarPendente.fase==='number'){
  faseInicial=E.restaurarPendente.fase;
  if(!E.restaurarPendente.jornada6)
   faseInicial=mapearFaseAntiga(faseInicial);
 }else{
  faseInicial=progresso.concluiu>0?0:
   Math.min(progresso.faseMaxima,FASES.length-1);
 }
 E.fase=clamp(Math.floor(faseInicial)||0,0,FASES.length-1);
 montarOverlay();
 ligarControles();
 mostrarPainelSimples('Carregando o mundo 3D...',
  'Preparando o vale de Elá, o ribeiro e o gigante. 🙏',[]);
 var sessao=E;
 carregarThree(function(){
  if(E!==sessao||!E.rodando) return;
  try{
   montarFase(E.fase);
  }catch(e){
   if(window.console) console.error('Davi contra o Gigante:',e);
   mostrarErro('Não consegui abrir o 3D',
    'Seu aparelho não conseguiu montar o mundo 3D agora. Feche e tente de novo.');
  }
 },function(){
  if(E!==sessao||!E.rodando) return;
  mostrarErro('Sem internet para baixar o 3D',
   'O jogo em 3D precisa de internet na primeira abertura para baixar o motor do jogo. Conecte-se e tente de novo — depois ele fica guardado no aparelho.');
 });
 // Tela cheia + deitada ainda na cadeia do clique (padrao Davi/Jesus).
 tentarDeitado();
 redimensionar();
 E.raf=requestAnimationFrame(quadro);
 return {fechar:function(){ fecharInterno(true); },
         estado:function(){ return E; }};
}


// Topo estilo pilula branca (print do David): circulo de pause de um
// lado e pilula com microfone + play do louvor do outro, icone de
// linha preto, borda fina e sombra suave.
var ICONE_MIC_LINHA='<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3"/></svg>';
var ICONE_PLAY_LINHA='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>';
var ICONE_PAUSA_LINHA='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M8 5v14M16 5v14"/></svg>';
function pilulaTopo(micFn,micRotulo,playFn){
 var pil=el('div','jg-pilula');
 var mic=el('button','jg-pilula-btn'); mic.type='button'; mic.id='jg-mic-topo';
 mic.setAttribute('aria-label',micRotulo); mic.title=micRotulo;
 mic.innerHTML=ICONE_MIC_LINHA; mic.onclick=function(){ micFn(mic); };
 var play=el('button','jg-pilula-btn'); play.type='button'; play.id='jg-play-topo';
 play.setAttribute('aria-label','Pausar ou retomar o louvor');
 play.title='Louvor: pausar ou retomar';
 function pintar(){
  var est=null;
  try{ est=window.RC_MIDIA?window.RC_MIDIA.estadoAtual():null; }catch(e){}
  play.innerHTML=est&&est.tocando?ICONE_PAUSA_LINHA:ICONE_PLAY_LINHA;
 }
 pintar();
 play.onclick=function(){
  if(playFn){ playFn(); return; }
  try{ if(window.RC_MIDIA) window.RC_MIDIA.alternarPausa(); }catch(e){}
  setTimeout(pintar,350);
 };
 pil.append(mic,play);
 return pil;
}
function alternarNarradorTopo(btn){
 try{ localStorage.setItem('rc_narrador_jogos',narradorLigado()?'0':'1'); }
 catch(e){}
 if(!narradorLigado()) pararVozCutscene();
 pintarMicNarrador(btn);
}
function pintarMicNarrador(btn){
 if(!btn) return;
 btn.classList.toggle('desligado',!narradorLigado());
 btn.setAttribute('aria-pressed',narradorLigado()?'true':'false');
}

function montarOverlay(){
 var antigo=document.getElementById('jogo-golias-tela');
 if(antigo) antigo.remove();
 var tela=el('div','jg-tela'); tela.id='jogo-golias-tela';
 var camada=el('div','jg-3d'); camada.id='jg-3d';
 tela.appendChild(camada);
 var hud=el('div','jg-hud'); hud.id='jg-hud';
 var esq=el('div','jg-hud-esq'); esq.id='jg-hud-esq';
 esq.appendChild(el('b','')); esq.appendChild(el('span',''));
 var dir=el('div','jg-hud-dir');
 var vidas=el('span','','❤️❤️'); vidas.id='jg-vidas';
 var pedras=el('span','','🪨 0/5'); pedras.id='jg-pedras';
 var pause=el('button','','≡'); pause.id='jg-pause'; pause.type='button';
 pause.setAttribute('aria-label','Pausar'); pause.title='Pausar';
 pause.onclick=function(){ if(E&&E.modo==='jogando') abrirPause(); };
 var pilula=pilulaTopo(alternarNarradorTopo,'Narrador: ligar ou desligar a voz');
 pintarMicNarrador(pilula.firstChild);
 dir.append(vidas,pedras,pilula,pause);
 hud.append(esq,dir);
 tela.appendChild(hud);
 var fala=el('div','jg-fala'); fala.id='jg-fala'; fala.style.display='none';
 tela.appendChild(fala);
 var mira=el('div','jg-mira'); mira.id='jg-mira';
 var alvo=el('div','jg-alvo'); alvo.id='jg-alvo';
 var marcador=el('div','jg-marcador'); marcador.id='jg-marcador';
 mira.append(alvo,marcador);
 tela.appendChild(mira);
 var joy=el('div','jg-joy'); joy.id='jg-joy';
 var knob=el('div','jg-knob'); knob.id='jg-knob'; joy.appendChild(knob);
 tela.appendChild(joy);
 var botoes=el('div','jg-botoes'); botoes.id='jg-botoes';
 var acao=el('button','',''); acao.id='jg-acao'; acao.type='button';
 acao.style.display='none';
 acao.addEventListener('pointerdown',function(e){
  e.preventDefault(); acaoBaixo();
 });
 ['pointerup','pointerleave','pointercancel'].forEach(function(ev){
  acao.addEventListener(ev,function(){ acaoCima(); });
 });
 var correr=el('button','','Correr'); correr.id='jg-correr'; correr.type='button';
 correr.addEventListener('pointerdown',function(e){
  e.preventDefault(); if(E){ E.correr=true; correr.classList.add('ativo'); }
 });
 ['pointerup','pointerleave','pointercancel'].forEach(function(ev){
  correr.addEventListener(ev,function(){
   if(E) E.correr=false; correr.classList.remove('ativo');
  });
 });
 var pular=el('button','','Pular'); pular.id='jg-pular'; pular.type='button';
 pular.addEventListener('pointerdown',function(e){ e.preventDefault(); pularDavi(); });
 var golpes=el('div','jg-golpes');
 var soco=el('button','','👊'); soco.id='jg-soco'; soco.type='button';
 soco.setAttribute('aria-label','Dar soco');
 soco.addEventListener('pointerdown',function(e){ e.preventDefault(); golpear('soco'); });
 var chute=el('button','','🦶'); chute.id='jg-chute'; chute.type='button';
 chute.setAttribute('aria-label','Dar chute');
 chute.addEventListener('pointerdown',function(e){ e.preventDefault(); golpear('chute'); });
 golpes.append(soco,chute);
 botoes.append(acao,golpes,correr,pular);
 tela.appendChild(botoes);
 // cutscene: faixas de cinema + balao discreto + Continuar/Pular
 var cut=el('div','jg-cutscene'); cut.id='jg-cutscene';
 var barraCima=el('div','barra barra-cima');
 var barraBaixo=el('div','barra barra-baixo');
 var balao=el('div','jg-cut-balao');
 var quem=el('p','quem'); quem.id='jg-cut-quem';
 var textoCut=el('p','texto'); textoCut.id='jg-cut-texto';
 var refCut=el('p','ref'); refCut.id='jg-cut-ref';
 balao.append(quem,textoCut,refCut);
 var cutBotoes=el('div','jg-cut-botoes');
 var continuarCut=el('button','','Continuar'); continuarCut.type='button';
 continuarCut.id='jg-cut-continuar';
 continuarCut.onclick=function(){ avancarCutscene(); };
 cutBotoes.append(continuarCut);
 cut.append(barraCima,barraBaixo,balao,cutBotoes);
 tela.appendChild(cut);
 var virar=el('div','jg-virar'); virar.id='jg-virar';
 virar.innerHTML='<div><button type="button" style="font:inherit;font-weight:800;font-size:19px;color:#10283f;background:linear-gradient(180deg,#ffe27a,#f5c542);border:0;border-radius:999px;padding:16px 26px;box-shadow:0 8px 24px rgba(0,0,0,.35)">Toque para voltar deitado</button><p style="margin:14px 0 0">Este jogo joga com o celular de lado.</p></div>';
 virar.onclick=function(){ tentarDeitado(); };
 tela.appendChild(virar);
 var painel=el('div','jg-painel'); painel.id='jg-painel'; painel.style.display='none';
 tela.appendChild(painel);
 E.container.appendChild(tela);
 E.tela=tela; E.camada=camada; E.painel=painel;
 atualizarVisibilidade();
}
function atualizarVisibilidade(){
 if(!E) return;
 var jogando=E.modo==='jogando';
 ['jg-hud','jg-joy','jg-botoes'].forEach(function(id){
  var n=document.getElementById(id);
  if(n) n.style.display=jogando?'':'none';
 });
 if(!jogando){
  var fala=document.getElementById('jg-fala');
  if(fala) fala.style.display='none';
  var mira=document.getElementById('jg-mira');
  if(mira) mira.style.display='none';
 }
 if(E.painel) E.painel.style.display=
  (jogando||E.modo==='cutscene')?'none':'flex';
 var golpes=document.querySelector('.jg-golpes');
 if(golpes) golpes.style.display=
  ['vale','funda'].indexOf(FASES[E.fase].tipo)>=0?'flex':'none';
 var cut=document.getElementById('jg-cutscene');
 if(cut) cut.style.display=E.modo==='cutscene'?'block':'none';
}
function definirModo(modo){
 E.modo=modo;
 atualizarVisibilidade();
 if(modo==='jogando') mostrarObjetivoHud();
}
function mostrarObjetivoHud(){
 var esq=document.getElementById('jg-hud-esq');
 if(esq) esq.classList.remove('jg-oculta');
 clearTimeout(E.timerHud);
 // HUD limpo: nome da fase/objetivo some depois de 6s (padrao do Jesus);
 // o contador de pedras fica sempre visivel.
 E.timerHud=setTimeout(function(){
  var n=document.getElementById('jg-hud-esq');
  if(n) n.classList.add('jg-oculta');
 },6000);
}
function atualizarHud(){
 var fase=FASES[E.fase];
 var esq=document.getElementById('jg-hud-esq');
 if(esq){
  esq.children[0].textContent=fase.titulo;
  esq.children[1].textContent=textoObjetivo();
 }
 var pedras=document.getElementById('jg-pedras');
 if(pedras){
  pedras.textContent='🪨 '+E.pedras+'/'+TOTAL_PEDRAS;
  pedras.style.display=
   ['pedras','vale','funda'].indexOf(fase.tipo)>=0?'':'none';
 }
 var vidas=document.getElementById('jg-vidas');
 if(vidas){
  vidas.textContent=E.vidas>=2?'❤️❤️':(E.vidas===1?'❤️🖤':'🖤🖤');
  vidas.style.display=
   ['vale','funda'].indexOf(fase.tipo)>=0?'':'none';
 }
}
function textoObjetivo(){
 var fase=FASES[E.fase];
 if(fase.tipo==='pedras'||E.etapa==='pedras')
  return 'Pegue as pedras lisas no ribeiro ('+E.pedras+' de '+TOTAL_PEDRAS+').';
 if(fase.tipo==='vale')
  return 'Aproxime-se do gigante, desviando do escudeiro!';
 if(fase.tipo==='funda'&&E.etapa==='aproximar')
  return 'Chegue perto do gigante para girar a funda!';
 if(fase.tipo==='funda')
  return 'Segure o botão para girar a funda e solte com a mira na testa dele!';
 var obj=E.objetivos[E.objetivoIndice];
 return obj?obj.objetivo:'';
}
// Objetivos encadeados das fases de acampamento: chegar perto da
// pessoa/marca e tocar no botao de acao (contextual, so na hora).
function montarObjetivos(){
 var tipo=FASES[E.fase].tipo;
 E.objetivoIndice=0;
 if(tipo==='recado') E.objetivos=[
  {x:-8,z:-27,acao:'Entregar aos irmãos',
   objetivo:'Leve o grão e os pães aos seus irmãos no acampamento.',
   fala:'Eliabe, Abinadabe e Samá recebem o grão tostado e os dez pães. Davi vê como os irmãos estão, como Jessé mandou.',
   ref:'1 Samuel 17:17-20'},
  {x:9,z:-27,acao:'Entregar os queijos',
   objetivo:'Agora leve os dez queijos ao capitão de mil.',
   fala:'Os dez queijos são entregues ao capitão de mil. Naquela hora, Golias sai das fileiras dos filisteus e lança o desafio...',
   ref:'1 Samuel 17:18,23'}];
 else if(tipo==='desafio') E.objetivos=[
  {x:0,z:-20,acao:'Ouvir os soldados',
   objetivo:'Ouça o que os soldados dizem sobre o gigante.',
   fala:'Os soldados contam: o rei dará grandes riquezas a quem ferir Golias, e a casa do seu pai ficará livre em Israel. Davi pergunta: "Quem é este filisteu incircunciso, para afrontar os exércitos do Deus vivo?"',
   ref:'1 Samuel 17:25-27'},
  {x:-9,z:-18,acao:'Falar com Eliabe',
   objetivo:'Eliabe, seu irmão mais velho, está chamando. Fale com ele.',
   fala:'Eliabe se ira: "Por que desceste aqui? E com quem deixaste aquelas poucas ovelhas no deserto? Eu conheço a tua presunção!" Davi responde: "Que fiz eu agora? Porventura não há razão para isso?"',
   ref:'1 Samuel 17:28-30'},
  {x:10,z:-18,acao:'Ir até Saul',
   objetivo:'As palavras de Davi chegaram a Saul. Vá até o rei.',
   fala:'Davi diante de Saul: "Não desfaleça o coração de ninguém por causa dele; teu servo irá e pelejará contra este filisteu."',
   ref:'1 Samuel 17:31-32'}];
 else if(tipo==='armadura') E.objetivos=[
  {x:10,z:-18,acao:'Falar com Saul',
   objetivo:'Saul quer ouvir por que Davi acha que pode enfrentar o gigante.',
   fala:'Davi conta: "Teu servo apascentava as ovelhas de seu pai; e veio um leão e um urso... O Senhor, que me livrou das garras do leão e do urso, ele me livrará da mão deste filisteu." Saul diz: "Vai, e o Senhor seja contigo."',
   ref:'1 Samuel 17:34-37'},
  {x:12.5,z:-15.5,acao:'Vestir a armadura',
   objetivo:'Saul oferece a armadura dele. Vista-a no suporte.',
   fala:'Saul veste Davi com a sua armadura: capacete de bronze na cabeça e uma couraça. Davi cinge a espada por cima.',
   ref:'1 Samuel 17:38',efeito:'vestir'},
  {x:2,z:-13,acao:'Não consigo andar assim',
   objetivo:'Tente andar até a marca dourada com a armadura do rei.',
   fala:'Davi tenta andar, mas não consegue: "Não posso andar com isto, pois nunca o experimentei." A armadura de Saul não serve para o pastor.',
   ref:'1 Samuel 17:39'},
  {x:12.5,z:-15.5,acao:'Tirar a armadura',
   objetivo:'Volte ao suporte e tire a armadura de Saul.',
   fala:'Davi tira a armadura de Saul. Ele vai como pastor, confiando no Senhor — não na armadura do rei.',
   ref:'1 Samuel 17:39',efeito:'tirar'},
  {x:8,z:-12,acao:'Pegar cajado e funda',
   objetivo:'Pegue o cajado e a funda para descer ao ribeiro.',
   fala:'Davi toma o cajado na mão e a funda. Agora, ao ribeiro escolher as pedras.',
   ref:'1 Samuel 17:40'}];
 else E.objetivos=[];
}
function objetivoPerto(){
 var obj=E.objetivos[E.objetivoIndice];
 if(!obj) return null;
 return distancia(E.x,E.z,obj.x,obj.z)<3?obj:null;
}
function atualizarObjetivoVisual(){
 // marca dourada no objetivo atual; armadura/comida visiveis em Davi
 if(E.marcaObjetivo){
  var obj=E.objetivos[E.objetivoIndice];
  var mostrar=!!obj&&['recado','desafio','armadura'].indexOf(FASES[E.fase].tipo)>=0;
  E.marcaObjetivo.visible=mostrar;
  if(mostrar) E.marcaObjetivo.position.set(obj.x,0.09,obj.z);
 }
 if(E.armaduraDavi) E.armaduraDavi.visible=!!E.comArmadura;
 if(E.suporteArmadura) E.suporteArmadura.visible=!E.comArmadura;
 if(E.sacoComida) E.sacoComida.visible=
  FASES[E.fase].tipo==='recado'&&E.objetivoIndice<2;
}
function avancarObjetivo(obj){
 if(obj.efeito==='vestir') E.comArmadura=true;
 if(obj.efeito==='tirar') E.comArmadura=false;
 mostrarFala(obj.fala+' ('+obj.ref+')',6);
 E.objetivoIndice++;
 atualizarObjetivoVisual();
 atualizarHud();
 mostrarObjetivoHud();
 atualizarBotaoAcao();
 if(E.objetivoIndice>=E.objetivos.length){
  var sessao=E;
  var timer=setTimeout(function(){
   if(E===sessao&&E.rodando&&E.modo==='jogando') completarFase();
  },2600);
  E.timers.push(timer);
 }
}
function mostrarFala(texto,segundos){
 var fala=document.getElementById('jg-fala');
 if(!fala) return;
 fala.textContent=texto;
 fala.style.display='block';
 fala.scrollTop=0;
 clearTimeout(E.timerFala);
 // nunca some antes de dar tempo de ler a fala inteira
 var duracao=Math.max(segundos||4,1+texto.length/18);
 E.timerFala=setTimeout(function(){ fala.style.display='none'; },
  duracao*1000);
}

// ===== Controles: joystick, camera 360, correr, pular, acao, pause =====
function ouvir(alvo,evento,fn,opcoes){
 alvo.addEventListener(evento,fn,opcoes);
 E.ouvintes.push([alvo,evento,fn,opcoes]);
}
function ligarControles(){
 var joy=document.getElementById('jg-joy');
 var knob=document.getElementById('jg-knob');
 // Joystick fluido (David, 28/12/2026): centro lido 1 vez no toque
 // (sem medir a tela a cada movimento = sem travar no A12), zona
 // morta 0,12 reescalada (sai do centro devagar, sem pulo).
 var joyCentro=null;
 function moverJoy(e){
  if(!joyCentro){ var r=joy.getBoundingClientRect();
   joyCentro={cx:r.left+r.width/2,cy:r.top+r.height/2,max:r.width/2-8}; }
  var dx=e.clientX-joyCentro.cx, dy=e.clientY-joyCentro.cy, max=joyCentro.max;
  var d=Math.hypot(dx,dy);
  if(d>max){ dx=dx/d*max; dy=dy/d*max; d=max; }
  var mag=max?d/max:0, suave=mag<0.12?0:(mag-0.12)/0.88;
  E.joy.x=d?dx/d*suave:0; E.joy.y=d?dy/d*suave:0;
  knob.style.transform='translate(calc(-50% + '+dx+'px),calc(-50% + '+dy+'px))';
 }
 joy.addEventListener('pointerdown',function(e){
  e.preventDefault();
  if(E.joy.ativo) return; joyCentro=null;
  try{ joy.setPointerCapture(e.pointerId); }catch(err){}
  E.joy.ativo=true; E.joy.id=e.pointerId; moverJoy(e);
 });
 joy.addEventListener('pointermove',function(e){
  if(E.joy.ativo&&e.pointerId===E.joy.id) moverJoy(e);
 });
 function soltarJoy(e){
  if(e.pointerId!==E.joy.id) return;
  E.joy.ativo=false; E.joy.id=null; E.joy.x=0; E.joy.y=0; joyCentro=null;
  knob.style.transform='translate(-50%,-50%)';
 }
 joy.addEventListener('pointerup',soltarJoy);
 joy.addEventListener('pointercancel',soltarJoy);
 joy.addEventListener('lostpointercapture',soltarJoy);
 ouvir(window,'pointerup',soltarJoy);
 ouvir(window,'pointercancel',soltarJoy);
 ouvir(window,'blur',function(){ soltarJoy({pointerId:E.joy.id}); });
 ouvir(document,'visibilitychange',function(){ if(document.hidden) soltarJoy({pointerId:E.joy.id}); });
 ouvir(window,'resize',redimensionar);
 ouvir(document,'visibilitychange',function(){
  if(document.hidden){ salvarSnapshot(); pararVozCutscene(); }
  else setTimeout(redimensionar,120);
 });
 ouvir(window,'pagehide',function(){ salvarSnapshot(); });
 ouvir(document,'keydown',teclaBaixo);
 ouvir(document,'keyup',teclaCima);
}
function ligarCamera(){
 var canvas=E.renderer.domElement;
 // Arrastar na metade direita gira a camera 360 ao redor de Davi;
 // o joystick (esquerda) so anda. Toques simultaneos por pointerId.
 canvas.addEventListener('pointerdown',function(e){
  if(!E||e.clientX<window.innerWidth*0.5) return;
  E.cam.id=e.pointerId; E.cam.ultimoX=e.clientX; E.cam.ultimoY=e.clientY;
 });
 canvas.addEventListener('pointermove',function(e){
  if(!E||E.cam.id!==e.pointerId) return;
  aplicarArrastoCamera(e.clientX-E.cam.ultimoX,e.clientY-E.cam.ultimoY);
  E.cam.ultimoX=e.clientX; E.cam.ultimoY=e.clientY;
 });
 function soltarCam(e){ if(E&&E.cam.id===e.pointerId) E.cam.id=null; }
 canvas.addEventListener('pointerup',soltarCam);
 canvas.addEventListener('pointercancel',soltarCam);
 canvas.addEventListener('wheel',function(e){
  if(!E) return;
  e.preventDefault();
  E.distCam=clamp(E.distCam+(e.deltaY>0?1.2:-1.2),7,18);
 },{passive:false});
}
function aplicarArrastoCamera(dx,dy){
 E.yaw+=dx*0.0052;
 E.pitch=clamp(E.pitch+dy*0.0038,0.14,1.05);
 E.camVelYaw=dx*0.0052*14;
 E.camVelPitch=dy*0.0038*14;
}
function teclaBaixo(e){
 if(!E||!E.rodando) return;
 var alvo=e.target;
 if(alvo&&(['INPUT','TEXTAREA','SELECT'].indexOf(alvo.tagName)>=0||alvo.isContentEditable)) return;
 var k=(e.key||'').toLowerCase();
 if(['arrowup','arrowdown','arrowleft','arrowright',' '].indexOf(k)>=0) e.preventDefault();
 E.teclas[k]=true;
 if(k==='shift') E.correr=true;
 if(k===' '&&E.modo==='jogando'&&!e.repeat) pularDavi();
 if(k==='e'&&E.modo==='jogando'&&!e.repeat) acaoBaixo();
 if(k==='f'&&E.modo==='jogando'&&!e.repeat) golpear('soco');
 if(k==='g'&&E.modo==='jogando'&&!e.repeat) golpear('chute');
 if(k==='escape'||k==='p'){
  if(E.modo==='jogando') abrirPause();
  else if(E.modo==='pausa') continuarDoPause();
 }
}
function teclaCima(e){
 if(!E) return;
 var k=(e.key||'').toLowerCase();
 E.teclas[k]=false;
 if(k==='shift') E.correr=false;
 if(k==='e') acaoCima();
}
function pularDavi(){
 if(E&&E.modo==='jogando'&&E.noChao&&!E.girando&&!E.comArmadura){
  E.vy=10; E.noChao=false;
 }
}
// SEGREDO (David, 28/12/2026): sair e voltar restaura o jogo
// SEM toque, e o Chrome so aceita tela cheia + travar deitado
// com gesto do usuario (ativacao transitoria). Sem gesto, o
// requestFullscreen e recusado, o lock nao pega e a tela fica
// em pe com o aviso de virar. Por isso o aviso e um BOTAO:
// o toque nele e o gesto que libera fullscreen e, na promessa
// dele (nunca em setTimeout solto), o lock landscape.
function tentarDeitado(){
 var tela=document.getElementById('jogo-golias-tela');
 function travar(){
  try{ if(screen.orientation&&screen.orientation.lock)
   screen.orientation.lock('landscape').catch(function(){}); }catch(e){}
  setTimeout(redimensionar,180); setTimeout(redimensionar,650);
 }
 try{
  var prom=!document.fullscreenElement&&tela&&
   tela.requestFullscreen&&tela.requestFullscreen();
  if(prom&&prom.then) prom.then(travar).catch(function(){});
  else travar();
 }catch(e){}
}
function redimensionar(){
 if(!E) return;
 E._modoRenderizado=null;
 var virar=document.getElementById('jg-virar');
 if(virar) virar.style.display=
  (window.innerHeight>window.innerWidth&&window.innerWidth<900)?'flex':'none';
 if(!E.renderer) return;
 var w=window.innerWidth,h=window.innerHeight;
 E.renderer.setSize(w,h);
 E.camera.aspect=w/h;
 E.camera.updateProjectionMatrix();
}

// ===== Cena 3D =====
function material(cor,extra){
 var op={color:cor,roughness:0.95,metalness:0};
 if(extra) for(var k in extra) op[k]=extra[k];
 return new THREE.MeshStandardMaterial(op);
}
function peca(pai,geo,mat,x,y,z){
 var mesh=new THREE.Mesh(geo,mat);
 mesh.position.set(x,y,z);
 mesh.castShadow=true; mesh.receiveShadow=true;
 pai.add(mesh);
 return mesh;
}
function textoSprite(texto,corTexto){
 var canvas=document.createElement('canvas');
 canvas.width=512; canvas.height=128;
 var ctx=null;
 try{ ctx=canvas.getContext('2d'); }catch(e){}
 if(!ctx) return new THREE.Group();
 ctx.fillStyle='rgba(255,255,255,.92)';
 ctx.beginPath();
 ctx.moveTo(42,8); ctx.lineTo(470,8); ctx.quadraticCurveTo(504,8,504,42);
 ctx.lineTo(504,86); ctx.quadraticCurveTo(504,120,470,120);
 ctx.lineTo(42,120); ctx.quadraticCurveTo(8,120,8,86);
 ctx.lineTo(8,42); ctx.quadraticCurveTo(8,8,42,8); ctx.closePath(); ctx.fill();
 ctx.fillStyle=corTexto||'#0b2f52';
 var tamFonte=Math.min(52,Math.floor(900/Math.max(8,texto.length)));
 ctx.font='bold '+tamFonte+'px Arial';
 while(tamFonte>18&&ctx.measureText(texto).width>452){
  tamFonte-=2; ctx.font='bold '+tamFonte+'px Arial';
 }
 ctx.textAlign='center'; ctx.textBaseline='middle';
 ctx.fillText(texto,256,68);
 var tex=new THREE.CanvasTexture(canvas);
 var sprite=new THREE.Sprite(new THREE.SpriteMaterial(
  {map:tex,transparent:true,depthWrite:false}));
 sprite.scale.set(2.6,0.65,1);
 return sprite;
}
// Personagem low-poly articulado no padrao do criarPessoa do jogo-davi.js.
// Frente = +z. Opcoes: tunica, cabelo, barba, escala, cajado, funda,
// alforje (sacola com as pedras visiveis), lanca, armadura (Golias:
// capacete de bronze, couraca de escamas, grevas e escudo entre os
// ombros — 1 Samuel 17:5-7), escudoGrande (o escudeiro, 17:7,41).
function criarPessoa(op){
 op=op||{};
 var g=new THREE.Group();
 var pele=material(0xc98d5f);
 var cabelo=material(op.cabelo!==undefined?op.cabelo:0x3a2a1a);
 var tunica=material(new THREE.Color(op.tunica||'#5b7a3a').getHex());
 var bronze=material(0xa87b2f,{metalness:0.55,roughness:0.4});
 var ferro=material(0xb8c0c8,{metalness:0.6,roughness:0.35});
 function perna(lado){
  var pivo=new THREE.Group(); pivo.position.set(0.14*lado,0.82,0); g.add(pivo);
  peca(pivo,new THREE.CylinderGeometry(0.085,0.075,0.74,7),pele,0,-0.37,0);
  if(op.armadura) // grevas de bronze nas pernas (17:6)
   peca(pivo,new THREE.CylinderGeometry(0.115,0.1,0.5,8),bronze,0,-0.42,0.02);
  peca(pivo,new THREE.BoxGeometry(0.15,0.06,0.3),material(0x6b4a2e),0,-0.79,0.06);
  return pivo;
 }
 var pernaE=perna(-1), pernaD=perna(1);
 peca(g,new THREE.CylinderGeometry(0.27,0.46,1.08,10),tunica,0,1.02,0);
 peca(g,new THREE.CylinderGeometry(0.315,0.335,0.13,10),material(0x7a5230),0,1.12,0);
 if(op.armadura){
  // couraca de escamas de bronze (17:5): tronco metalico com fileiras
  peca(g,new THREE.CylinderGeometry(0.34,0.42,0.78,12),bronze,0,1.22,0);
  for(var f=0;f<3;f++){
   var fileira=peca(g,new THREE.TorusGeometry(0.37-f*0.015,0.035,6,16),
    material(0x8a6424,{metalness:0.5,roughness:0.45}),0,1.02+f*0.22,0);
   fileira.rotation.x=Math.PI/2;
  }
  // escudo de bronze entre os ombros (17:6), nas costas
  var escudoCostas=peca(g,new THREE.CylinderGeometry(0.42,0.42,0.08,14),
   bronze,0,1.38,-0.34);
  escudoCostas.rotation.x=Math.PI/2;
  // espada na cintura (17:51, a espada do proprio Golias)
  var espada=new THREE.Group(); espada.position.set(-0.38,1.05,0.05);
  espada.rotation.z=0.5; g.add(espada);
  peca(espada,new THREE.BoxGeometry(0.07,0.75,0.02),ferro,0,-0.4,0);
  peca(espada,new THREE.BoxGeometry(0.2,0.05,0.05),material(0x5b3a1e),0,0,0);
 }
 function braco(lado){
  var pivo=new THREE.Group(); pivo.position.set(0.34*lado,1.42,0); g.add(pivo);
  var manga=peca(pivo,new THREE.CylinderGeometry(0.11,0.095,0.58,7),
   op.armadura?bronze:tunica,0.05*lado,-0.27,0);
  manga.rotation.z=0.18*lado;
  peca(pivo,new THREE.SphereGeometry(0.085,8,7),pele,0.11*lado,-0.6,0);
  return pivo;
 }
 var bracoE=braco(-1), bracoD=braco(1);
 peca(g,new THREE.SphereGeometry(0.2,12,10),pele,0,1.68,0);
 var topo=peca(g,new THREE.SphereGeometry(0.215,12,10),cabelo,0,1.74,-0.035);
 topo.scale.set(1,0.92,1);
 peca(g,new THREE.BoxGeometry(0.13,0.52,0.2),cabelo,-0.19,1.44,-0.02);
 peca(g,new THREE.BoxGeometry(0.13,0.52,0.2),cabelo,0.19,1.44,-0.02);
 if(op.barba!==false){
  var barba=peca(g,new THREE.SphereGeometry(0.15,10,8),cabelo,0,1.52,0.1);
  barba.scale.set(0.95,1.15,0.75);
 }
 if(op.armadura){
  // capacete de bronze (17:5) com crista
  var capacete=peca(g,new THREE.SphereGeometry(0.24,12,9),bronze,0,1.78,-0.02);
  capacete.scale.set(1,0.9,1);
  peca(g,new THREE.CylinderGeometry(0.26,0.27,0.07,12),bronze,0,1.72,0);
  peca(g,new THREE.BoxGeometry(0.05,0.16,0.44),material(0x8a2f2b),0,1.98,0);
 }
 if(op.cajado){
  var cajado=new THREE.Group();
  cajado.position.set(0.13,-0.6,0.05); bracoD.add(cajado);
  peca(cajado,new THREE.CylinderGeometry(0.035,0.04,1.9,7),material(0x7a4a21),0,0.25,0);
  var curva=peca(cajado,new THREE.TorusGeometry(0.17,0.035,7,12,Math.PI*1.25),
   material(0x7a4a21),0.14,1.2,0);
  curva.rotation.z=-0.4;
 }
 var funda=null,pedraFunda=null;
 if(op.funda){
  // funda visivel na mao esquerda: cordas + bolsa + pedra (some sem pedra)
  funda=new THREE.Group();
  funda.position.set(-0.13,-0.62,0.05); bracoE.add(funda);
  var corda=material(0x5b4030);
  var c1=peca(funda,new THREE.CylinderGeometry(0.018,0.018,0.55,5),corda,-0.07,-0.26,0);
  c1.rotation.z=0.25;
  var c2=peca(funda,new THREE.CylinderGeometry(0.018,0.018,0.55,5),corda,0.07,-0.26,0);
  c2.rotation.z=-0.25;
  peca(funda,new THREE.SphereGeometry(0.11,8,7),material(0x8a5a33),0,-0.55,0)
   .scale.set(1.25,0.7,0.9);
  pedraFunda=peca(funda,new THREE.SphereGeometry(0.07,8,7),
   material(0x9a9a9a),0,-0.5,0);
  pedraFunda.visible=false;
 }
 var pedrasAlforje=[];
 if(op.alforje){
  // alforje de pastor na cintura (17:40): as pedras aparecem dentro,
  // uma a uma, conforme Davi pega no ribeiro
  var alforje=new THREE.Group();
  alforje.position.set(0.34,0.95,0.12); g.add(alforje);
  peca(alforje,new THREE.BoxGeometry(0.34,0.36,0.2),material(0x8a5a33),0,0,0);
  peca(alforje,new THREE.BoxGeometry(0.36,0.1,0.22),material(0x6b4423),0,0.2,0);
  [[-0.09,0.05],[0.02,0.09],[0.1,0.03],[-0.04,-0.02],[0.07,-0.04]]
   .forEach(function(p){
    var pedra=peca(alforje,new THREE.SphereGeometry(0.075,8,7),
     material(0x9a9a9a),p[0],0.24,p[1]);
    pedra.visible=false;
    pedrasAlforje.push(pedra);
   });
 }
 if(op.lanca){
  var lanca=new THREE.Group();
  lanca.position.set(0.48,0,0.1); g.add(lanca);
  peca(lanca,new THREE.CylinderGeometry(0.035,0.035,2.5,6),material(0x6b4a2e),0,1.25,0);
  peca(lanca,new THREE.ConeGeometry(0.09,0.42,7),ferro,0,2.7,0);
 }
 if(op.lancaGigante){
  // a lanca de Golias: haste grossa como eixo de tear (17:7)
  var lg=new THREE.Group();
  lg.position.set(0.13,-0.6,0.05); bracoD.add(lg);
  peca(lg,new THREE.CylinderGeometry(0.055,0.065,3.1,7),material(0x5b4030),0,0.9,0);
  peca(lg,new THREE.ConeGeometry(0.13,0.55,7),ferro,0,2.7,0);
 }
 if(op.escudoGrande){
  // o paves do escudeiro, levado adiante dele (17:7,41)
  var escudo=new THREE.Group();
  escudo.position.set(0,1.05,0.48); g.add(escudo);
  var corpo=peca(escudo,new THREE.BoxGeometry(0.95,1.5,0.1),
   material(0x7a4a21),0,0,0);
  corpo.scale.set(1,1,1);
  peca(escudo,new THREE.BoxGeometry(0.99,0.14,0.12),bronze,0,0.72,0);
  peca(escudo,new THREE.BoxGeometry(0.99,0.14,0.12),bronze,0,-0.72,0);
  peca(escudo,new THREE.SphereGeometry(0.17,10,8),bronze,0,0,0.08);
 }
 if(op.escala) g.scale.set(op.escala,op.escala,op.escala);
 return {grupo:g,bracoE:bracoE,bracoD:bracoD,pernaE:pernaE,pernaD:pernaD,
  funda:funda,pedraFunda:pedraFunda,pedrasAlforje:pedrasAlforje};
}
function animarPessoa(p,passo,andando,tempo,velocidade){
 if(andando){
  var s=Math.sin(passo), amp=velocidade>1.4?1.05:0.85;
  p.pernaE.rotation.x=-s*amp; p.pernaD.rotation.x=s*amp;
  if(!E.girando||p!==E.davi){
   p.bracoE.rotation.x=s*0.75; p.bracoD.rotation.x=-s*0.75;
  }
 }else{
  var resp=Math.sin(tempo*1.8)*0.05;
  p.pernaE.rotation.x=0; p.pernaD.rotation.x=0;
  if(!E.girando||p!==E.davi){
   p.bracoE.rotation.x=resp; p.bracoD.rotation.x=-resp;
  }
 }
}
function criarArvore(g,x,z,escala){
 var arvore=new THREE.Group(); arvore.position.set(x,0,z);
 peca(arvore,new THREE.CylinderGeometry(0.16,0.3,1.6,7),material(0x7a4a21),0,0.8,0);
 [[0,2.3,0,0.95],[-0.55,1.8,0.2,0.65],[0.55,1.9,-0.15,0.7]].forEach(function(c){
  peca(arvore,new THREE.IcosahedronGeometry(c[3],0),material(0x3f7a34),c[0],c[1],c[2]);
 });
 arvore.scale.set(escala,escala,escala);
 g.add(arvore);
}
function criarTenda(g,x,z,giro,cor){
 var tenda=new THREE.Group(); tenda.position.set(x,0,z); tenda.rotation.y=giro;
 var cone=peca(tenda,new THREE.ConeGeometry(2.1,2.3,4),material(cor),0,1.15,0);
 cone.rotation.y=Math.PI/4;
 peca(tenda,new THREE.BoxGeometry(0.8,1.2,0.1),material(0x4a3a28),0,0.6,1.35);
 peca(tenda,new THREE.CylinderGeometry(0.04,0.04,1.1,6),material(0x6b4a2e),0,2.7,0);
 g.add(tenda);
}
function criarColina(g,x,z,raio,altura,cor){
 var colina=peca(g,new THREE.SphereGeometry(raio,16,12),material(cor),x,0,z);
 colina.scale.set(1,altura/raio,1);
 colina.castShadow=false;
 return colina;
}
// Torcedor simples (multidoes dos dois lados do vale, 1 Samuel 17:3):
// corpo, cabeca e bracos para cima torcendo — leve para caber dezenas.
function criarTorcedor(cor){
 var g=new THREE.Group();
 peca(g,new THREE.CylinderGeometry(0.2,0.38,0.95,8),
  material(new THREE.Color(cor).getHex()),0,0.75,0);
 peca(g,new THREE.SphereGeometry(0.18,9,8),material(0xc98d5f),0,1.42,0);
 var bracoE=new THREE.Group(); bracoE.position.set(-0.27,1.12,0); g.add(bracoE);
 peca(bracoE,new THREE.CylinderGeometry(0.06,0.055,0.55,6),material(0xc98d5f),0,0.26,0);
 var bracoD=new THREE.Group(); bracoD.position.set(0.27,1.12,0); g.add(bracoD);
 peca(bracoD,new THREE.CylinderGeometry(0.06,0.055,0.55,6),material(0xc98d5f),0,0.26,0);
 return {grupo:g,bracoE:bracoE,bracoD:bracoD};
}
// Samuel no monte com a fogueira: monte proprio a oeste do vale, ele
// chega andando na cutscene e fica observando/orando durante a luta.
var SAMUEL_X=-18.5, SAMUEL_Z=-12, SAMUEL_Y=2.55;
function criarSamuel(g){
 var monte=criarColina(g,SAMUEL_X,SAMUEL_Z,7.5,3.1,0x6b9a4c);
 monte.castShadow=false;
 // fogueira: pedras, troncos e chamas animadas
 var fog=new THREE.Group();
 fog.position.set(SAMUEL_X+1.5,SAMUEL_Y,SAMUEL_Z+0.6);
 g.add(fog);
 for(var i=0;i<7;i++){
  var ang=i/7*Math.PI*2;
  peca(fog,new THREE.IcosahedronGeometry(0.17,0),material(0x8d8d8d),
   Math.cos(ang)*0.55,0.1,Math.sin(ang)*0.55);
 }
 for(var t=0;t<3;t++){
  var tronco=peca(fog,new THREE.CylinderGeometry(0.07,0.08,0.95,6),
   material(0x5b3a1e),0,0.14,0);
  tronco.rotation.z=Math.PI/2; tronco.rotation.y=t*Math.PI/3;
 }
 var chamas=[];
 [[0,0.55,0,0.34,0xff7b1c],[0.14,0.42,0.1,0.24,0xffa51c],
  [-0.13,0.46,-0.08,0.26,0xffd94d]].forEach(function(c){
  var chama=peca(fog,new THREE.ConeGeometry(c[3],1.05,8),
   new THREE.MeshBasicMaterial({color:c[4],transparent:true,opacity:0.92}),
   c[0],c[1],c[2]);
  chama.castShadow=false;
  chamas.push(chama);
 });
 var luz=new THREE.PointLight(0xff9a3d,1.15,13);
 luz.position.set(0,1,0);
 fog.add(luz);
 E.fogueira={grupo:fog,chamas:chamas,luz:luz};
 var samuel=criarPessoa({tunica:'#e6d3ae',cabelo:0xd9d9d9,barba:true,cajado:true});
 samuel.grupo.position.set(E.samuel.x,SAMUEL_Y,E.samuel.z);
 samuel.grupo.rotation.y=1.15; // de frente para o vale
 g.add(samuel.grupo);
 var rotulo=textoSprite('Samuel');
 rotulo.position.set(0,2.5,0);
 samuel.grupo.add(rotulo);
 E.samuelObj=samuel;
}
function montarFase(indice){
 E.fase=indice;
 var faseNova=FASES[indice];
 E.x=faseNova.inicio.x; E.z=faseNova.inicio.z;
 E.y=0; E.vy=0; E.noChao=true; E.passo=0;
 E.yaw=0; E.pitch=0.4; E.direcao=0; E.correr=false; E.empurrao=0;
 E.teclas={}; E.joy.x=0; E.joy.y=0;
 E.comArmadura=false; E.completando=false;
 montarObjetivos();
 if(faseNova.tipo==='pedras'){ E.pedras=0; E.etapa='pedras'; }
 else if(faseNova.tipo==='vale'||faseNova.tipo==='funda'){
  E.pedras=TOTAL_PEDRAS; E.etapa='aproximar';
 }else{ E.pedras=0; E.etapa='objetivo'; }
 E.vidas=2; E.invulneravel=0; E.soco=0; E.chute=0; E.cooldownGolpe=0;
 E.reacao='normal'; E.tempoReacao=0; E.cutscene=null;
 E.cutsceneMeioFeita=false;
 E.girando=false; E.projetil=null;
 E.golias={x:0,z:Z_GOLIAS,caindo:0,cambaleando:0,ataque:0,cooldownAtaque:2};
 E.escudeiro={x:0,z:Z_GOLIAS-6.5,passo:0,atordoado:0,ataque:0,cooldownAtaque:1.2};
 E.falaIndice=0; E.tempoFala=7;
 construirCena();
 atualizarObjetivoVisual();
 atualizarHud();
 atualizarPedrasVisiveis();
 atualizarBotaoAcao();
 if(E.restaurarPendente){
  var estadoRestaurar=E.restaurarPendente;
  E.restaurarPendente=null;
  aplicarEstadoRestaurado(estadoRestaurar);
  return;
 }
 // cutscene educativa abrindo a fase; depois o painel da historia
 iniciarCutscene(passosCutsceneIntro(),mostrarIntro,'intro');
}
function criarNpc(g,nome,x,z,op){
 op=op||{};
 var npc=criarPessoa({tunica:op.tunica||'#7a5a33',
  cabelo:op.cabelo!==undefined?op.cabelo:0x3a2a1a,
  barba:op.barba,lanca:op.lanca,cajado:op.cajado,
  escala:op.escala||1});
 npc.grupo.position.set(x,0,z);
 npc.grupo.rotation.y=op.giro!==undefined?op.giro:Math.PI;
 g.add(npc.grupo);
 var rotulo=textoSprite(nome);
 rotulo.position.set(0,2.5,0);
 npc.grupo.add(rotulo);
 E.animados.push({tipo:'pessoa',obj:npc});
 E.npcs.push(npc);
 return npc;
}
function construirCena(){
 var aparelhoFraco=(window.matchMedia&&window.matchMedia('(pointer:coarse)').matches&&Math.min(window.innerWidth,window.innerHeight)<600);
 if(!E.renderer){
  E.renderer=new THREE.WebGLRenderer({antialias:!aparelhoFracoQ(),powerPreference:'high-performance'});
  /* Fluidez no celular (A12): renderizar em 2x com sombra suave
     derrubava o aparelho junto com o louvor. No toque, 1.25x e
     sombra simples mantem bonito e leve; PC segue como era. */
  aparelhoFraco=(window.matchMedia&&window.matchMedia('(pointer:coarse)').matches&&Math.min(window.innerWidth,window.innerHeight)<600);
  E.renderer.setPixelRatio(Math.min(aparelhoFraco?1:2,window.devicePixelRatio||1));
  E.renderer.shadowMap.enabled=true;
  E.renderer.shadowMap.type=aparelhoFraco?THREE.PCFShadowMap:THREE.PCFSoftShadowMap;
  E.renderer.outputEncoding=THREE.sRGBEncoding;
  E.camada.appendChild(E.renderer.domElement);
  E.scene=new THREE.Scene();
  E.camera=new THREE.PerspectiveCamera(58,window.innerWidth/window.innerHeight,0.25,400);
  ligarCamera();
  redimensionar();
 }
 if(E.grupoCena){
  E.scene.remove(E.grupoCena);
  disporObjeto(E.grupoCena);
 }
 E.animados=[]; E.obstaculos=[]; E.pedrasChao=[];
 var g=new THREE.Group();
 E.grupoCena=g;
 E.scene.add(g);
 E.scene.background=new THREE.Color('#a8d0f0');
 E.scene.fog=new THREE.Fog(0xa8d0f0,70,170);
 var ambiente=new THREE.HemisphereLight(0xcfe8ff,0x8a9a6a,0.85);
 g.add(ambiente);
 var sol=new THREE.DirectionalLight(0xfff2d8,1.25);
 sol.position.set(18,30,0);
 sol.castShadow=QUALIDADE.nivel<2;
 sol.shadow.mapSize.set(aparelhoFraco?512:1024,aparelhoFraco?512:1024);
 sol.shadow.camera.left=-30; sol.shadow.camera.right=30;
 sol.shadow.camera.top=40; sol.shadow.camera.bottom=-40;
 sol.shadow.camera.far=100;
 g.add(sol); g.add(sol.target);
 E.sol=sol;
 // ceu: sol e nuvens
 var astro=peca(g,new THREE.SphereGeometry(2.4,16,12),
  new THREE.MeshBasicMaterial({color:0xffd94d,fog:false}),30,26,90);
 astro.castShadow=false;
 [[-22,21,70],[10,24,95],[28,20,60],[-34,23,40],[0,26,-70]].forEach(function(n){
  var nuvem=new THREE.Group(); nuvem.position.set(n[0],n[1],n[2]);
  [[0,0,0,2.8],[2.6,-0.3,0,2],[-2.6,-0.3,0,1.9]].forEach(function(c){
   var m=peca(nuvem,new THREE.SphereGeometry(c[3],10,8),
    material(0xffffff),c[0],c[1],c[2]);
   m.scale.set(1,0.45,0.7); m.castShadow=false;
  });
  g.add(nuvem);
 });
 // chao do vale em faixas + caminho de terra ate o gigante
 for(var z=-40;z<52;z+=4){
  var faixa=peca(g,new THREE.BoxGeometry(110,0.1,4),
   material(((z/4)%2===0)?0x7fae5a:0x6b9a4c),0,-0.05,z+2);
  faixa.castShadow=false;
 }
 var caminho=peca(g,new THREE.BoxGeometry(3.6,0.12,58),material(0xcbb27a),0,0.01,4);
 caminho.castShadow=false;
 // os dois montes do vale (17:3): Israel de um lado, filisteus do outro
 criarColina(g,-38,-6,26,11,0x6b9a4c);
 criarColina(g,38,-6,26,11,0x5d9a45);
 criarColina(g,-34,44,24,10,0x77854c);
 criarColina(g,34,44,24,10,0x6b9a4c);
 criarColina(g,0,78,42,13,0x8a9a5b);
 criarColina(g,0,-72,42,12,0x7fae5a);
 // ribeiro cruzando o vale (17:40): margens de areia e agua animada
 var margem=peca(g,new THREE.BoxGeometry(64,0.14,7),material(0xe2cf9e),0,0.02,Z_RIBEIRO);
 margem.castShadow=false;
 var agua=peca(g,new THREE.BoxGeometry(64,0.16,4.4),
  material(0x3f92c9,{transparent:true,opacity:0.85,roughness:0.35}),0,0.05,Z_RIBEIRO);
 agua.castShadow=false;
 E.agua=agua;
 E.espumas=[];
 for(var ei=0;ei<14;ei++){
  var espuma=peca(g,new THREE.BoxGeometry(2.2,0.05,0.32),
   new THREE.MeshBasicMaterial({color:0xeaf6ff,transparent:true,opacity:0.75}),
   -28+ei*4.2,0.15,Z_RIBEIRO-1.6+((ei*37)%32)/10);
  espuma.castShadow=false;
  E.espumas.push(espuma);
 }
 // acampamentos: tendas e soldados de Israel (sul) e dos filisteus (norte)
 var i,x;
 for(i=0;i<5;i++){
  criarTenda(g,-16+i*8,-33-(i%2)*3,0.3*(i-2),0xe6d3ae);
  criarTenda(g,-16+i*8,40+(i%2)*3,Math.PI+0.3*(i-2),0xb8a077);
 }
 for(i=0;i<7;i++){
  x=-15+i*5;
  var soldadoI=criarPessoa({tunica:i%2?'#5b7a3a':'#7a5a33',lanca:true});
  soldadoI.grupo.position.set(x,0,-29.5);
  g.add(soldadoI.grupo);
  E.animados.push({tipo:'pessoa',obj:soldadoI});
  var soldadoF=criarPessoa({tunica:i%2?'#6b2d5b':'#8a2f2b',lanca:true});
  soldadoF.grupo.position.set(x,0,36.5);
  soldadoF.grupo.rotation.y=Math.PI;
  g.add(soldadoF.grupo);
  E.animados.push({tipo:'pessoa',obj:soldadoF});
 }
 // bandeiras dos dois exercitos
 [[-9,-30,0x12568f],[9,37,0x8a2f2b]].forEach(function(b){
  var poste=peca(g,new THREE.CylinderGeometry(0.06,0.08,4.2,7),
   material(0x7a4a21),b[0],2.1,b[1]);
  poste.castShadow=true;
  var pano=peca(g,new THREE.BoxGeometry(1.7,0.95,0.06),
   material(b[2]),b[0]+0.88,3.6,b[1]);
  E.animados.push({tipo:'bandeira',obj:pano});
 });
 // multidoes dos dois lados do vale (17:3): Israel no monte oeste,
 // filisteus no monte leste, torcendo e reagindo a luta
 E.torcida=[];
 var coresIsrael=['#12568f','#5b7a3a','#7a5a33','#2e6b8a'];
 var coresFilisteus=['#8a2f2b','#6b2d5b','#5a4a3a','#7a3a1a'];
 for(i=0;i<26;i++){
  var filaI=Math.floor(i/9), colI=i%9;
  var torI=criarTorcedor(coresIsrael[i%4]);
  var posI={x:-20.5-filaI*2.1+((i*37)%10)/6,y:1.55+filaI*0.85,
   z:-24+colI*4.6+((i*53)%10)/5};
  torI.grupo.position.set(posI.x,posI.y,posI.z);
  torI.grupo.rotation.y=1.35;
  g.add(torI.grupo);
  E.torcida.push({obj:torI,lado:'israel',baseY:posI.y,fase:i*0.73,x:posI.x,z:posI.z});
  var filaF=Math.floor(i/9), colF=i%9;
  var torF=criarTorcedor(coresFilisteus[i%4]);
  var posF={x:20.5+filaF*2.1-((i*41)%10)/6,y:1.55+filaF*0.85,
   z:-22+colF*4.8+((i*29)%10)/5};
  torF.grupo.position.set(posF.x,posF.y,posF.z);
  torF.grupo.rotation.y=-1.35;
  g.add(torF.grupo);
  E.torcida.push({obj:torF,lado:'filisteus',baseY:posF.y,fase:i*0.91+2,x:posF.x,z:posF.z});
 }
 // Samuel chega ao monte da fogueira (cutscene) e fica observando
 E.samuel={x:SAMUEL_X-5.5,z:SAMUEL_Z-3.5,chegou:0};
 criarSamuel(g);
 // arvores e rochas espalhadas (com colisao)
 [[-9,-16],[10,-12],[-13,-4],[14,6],[-11,12],[12,16],[-16,22],[17,26],
  [-8,-21],[8,-19],[19,-2],[-19,8]].forEach(function(p,idx){
  criarArvore(g,p[0],p[1],1+((idx*13)%10)/24);
  E.obstaculos.push({x:p[0],z:p[1],r:0.65});
 });
 [[-5,-9],[6,-14],[-7,8],[5,11],[-4,18],[7,21],[3,-18],[-3,15]]
  .forEach(function(p){
   var rocha=peca(g,new THREE.IcosahedronGeometry(0.8,0),material(0x8d8d8d),p[0],0.42,p[1]);
   rocha.scale.set(1.15,0.8,0.95); rocha.rotation.y=p[0]*p[1];
   E.obstaculos.push({x:p[0],z:p[1],r:0.95});
  });
 // anel dourado: de onde Davi atira (perto o bastante do gigante)
 var anel=peca(g,new THREE.RingGeometry(2.2,2.6,32),
  new THREE.MeshBasicMaterial({color:0xffd94d,transparent:true,opacity:0.8,
   side:THREE.DoubleSide,depthWrite:false}),0,0.08,Z_GOLIAS-DIST_ATIRAR+1.5);
 anel.rotation.x=-Math.PI/2; anel.castShadow=false;
 E.anelMira=anel;
 // as cinco pedras lisas no ribeiro, brilhando com anel
 gerarPedrasChao(g);
 // Golias: gigante de armadura de bronze, de frente para Davi
 var pivoGolias=new THREE.Group();
 pivoGolias.position.set(E.golias.x,0,E.golias.z);
 g.add(pivoGolias);
 var golias=criarPessoa({tunica:'#8a2f2b',cabelo:0x1f150c,armadura:true,
  lancaGigante:true,escala:2.25});
 golias.grupo.rotation.y=Math.PI;
 pivoGolias.add(golias.grupo);
 var rotuloGolias=textoSprite('Golias','#7a1f1a');
 rotuloGolias.scale.set(3.6,0.9,1);
 rotuloGolias.position.set(0,5.1,0);
 pivoGolias.add(rotuloGolias);
 E.pivoGolias=pivoGolias; E.goliasObj=golias;
 // o escudeiro, adiante do gigante com o paves (17:7,41)
 var escudeiro=criarPessoa({tunica:'#6b2d5b',escudoGrande:true,escala:1.05});
 escudeiro.grupo.position.set(E.escudeiro.x,0,E.escudeiro.z);
 escudeiro.grupo.rotation.y=Math.PI;
 g.add(escudeiro.grupo);
 var rotuloEsc=textoSprite('Escudeiro');
 rotuloEsc.position.set(0,2.6,0);
 escudeiro.grupo.add(rotuloEsc);
 E.escudeiroObj=escudeiro;
 // Davi: tunica azul, cabelo ruivo (16:12), cajado, funda e alforje
 var davi=criarPessoa({tunica:'#12568f',cabelo:0x8a3b1a,barba:false,
  cajado:true,funda:true,alforje:true,escala:0.92});
 davi.grupo.position.set(E.x,0,E.z);
 g.add(davi.grupo);
 var rotuloDavi=textoSprite('Davi');
 rotuloDavi.position.set(0,2.45,0);
 davi.grupo.add(rotuloDavi);
 E.davi=davi;
 // ===== Variacao de cena por fase (lugar proprio de cada uma) =====
 var tipo=FASES[E.fase].tipo;
 E.npcs=[];
 E.marcaObjetivo=null; E.armaduraDavi=null;
 E.suporteArmadura=null; E.sacoComida=null;
 // Samuel nao aparece no vale em 1 Samuel 17: fora da jornada
 if(E.samuelObj) E.samuelObj.grupo.visible=false;
 if(E.fogueira) E.fogueira.grupo.visible=false;
 // gigante/escudeiro so onde a historia os poe em cena
 var giganteEmCena=['desafio','pedras','vale','funda'].indexOf(tipo)>=0;
 if(E.pivoGolias) E.pivoGolias.visible=giganteEmCena;
 if(E.escudeiroObj) E.escudeiroObj.grupo.visible=giganteEmCena;
 // pedras do ribeiro so na fase das pedras e para repor na funda
 E.pedrasChao.forEach(function(pedra){
  pedra.grupo.visible=(tipo==='pedras'||tipo==='funda')&&!pedra.pega;
 });
 if(E.anelMira) E.anelMira.visible=
  tipo==='vale'||tipo==='funda';
 if(['recado','desafio','armadura'].indexOf(tipo)>=0){
  var marca=peca(g,new THREE.RingGeometry(1.5,1.9,32),
   new THREE.MeshBasicMaterial({color:0xffd94d,transparent:true,
    opacity:0.9,side:THREE.DoubleSide,depthWrite:false}),0,0.09,-24);
  marca.rotation.x=-Math.PI/2; marca.castShadow=false;
  E.marcaObjetivo=marca;
 }
 if(tipo==='recado'){
  criarNpc(g,'Eliabe',-9.2,-27.5,{tunica:'#5b7a3a',giro:2.6});
  criarNpc(g,'Abinadabe',-8,-28.3,{tunica:'#7a5a33',giro:3.1});
  criarNpc(g,'Samá',-6.8,-27.5,{tunica:'#2e6b8a',giro:-2.6});
  criarNpc(g,'Capitão de mil',9,-28,{tunica:'#12568f',lanca:true,giro:Math.PI});
  // saco de comida visivel nas costas de Davi ate entregar tudo
  var saco=new THREE.Group(); saco.position.set(0,1.05,-0.42);
  davi.grupo.add(saco);
  peca(saco,new THREE.SphereGeometry(0.34,10,8),material(0xcbb27a),0,0,0)
   .scale.set(1,1.15,0.8);
  peca(saco,new THREE.CylinderGeometry(0.12,0.18,0.22,8),
   material(0x8a5a33),0,0.42,0);
  E.sacoComida=saco;
 }
 if(tipo==='desafio'){
  criarNpc(g,'Soldados',-1.4,-20.5,{tunica:'#5b7a3a',lanca:true,giro:2.4});
  criarNpc(g,'Soldado',1.4,-20.5,{tunica:'#7a5a33',lanca:true,giro:-2.4});
  criarNpc(g,'Eliabe',-9,-18.8,{tunica:'#5b7a3a',giro:Math.PI});
  criarNpc(g,'Saul',10,-19,{tunica:'#6b2d5b',barba:true,escala:1.08,giro:Math.PI});
 }
 if(tipo==='armadura'){
  criarNpc(g,'Saul',10,-19,{tunica:'#6b2d5b',barba:true,escala:1.08,giro:Math.PI});
  // suporte com a armadura de Saul: capacete e couraca de bronze
  var suporte=new THREE.Group();
  suporte.position.set(12.5,0,-15.5); g.add(suporte);
  peca(suporte,new THREE.CylinderGeometry(0.07,0.09,1.7,7),
   material(0x6b4a2e),0,0.85,0);
  peca(suporte,new THREE.CylinderGeometry(0.34,0.44,0.8,12),
   material(0xa87b2f,{metalness:0.55,roughness:0.4}),0,1.15,0);
  var capaceteSup=peca(suporte,new THREE.SphereGeometry(0.26,12,9),
   material(0xa87b2f,{metalness:0.55,roughness:0.4}),0,1.85,0);
  capaceteSup.scale.set(1,0.9,1);
  var rotuloArm=textoSprite('Armadura de Saul');
  rotuloArm.position.set(0,2.6,0);
  suporte.add(rotuloArm);
  E.suporteArmadura=suporte;
  // a mesma armadura vestida em Davi (aparece ao vestir)
  var armDavi=new THREE.Group(); davi.grupo.add(armDavi);
  peca(armDavi,new THREE.CylinderGeometry(0.36,0.46,0.85,12),
   material(0xa87b2f,{metalness:0.55,roughness:0.4}),0,1.18,0);
  var capaceteDavi=peca(armDavi,new THREE.SphereGeometry(0.27,12,9),
   material(0xa87b2f,{metalness:0.55,roughness:0.4}),0,1.82,-0.02);
  capaceteDavi.scale.set(1,0.9,1);
  armDavi.visible=false;
  E.armaduraDavi=armDavi;
 }
 atualizarCamera(0);
}
function gerarPedrasChao(g){
 // (re)poe as pedras que faltam no ribeiro; sem grupo, usa a cena atual
 g=g||E.grupoCena;
 E.pedrasChao.forEach(function(p){
  if(p.grupo.parent) p.grupo.parent.remove(p.grupo);
  disporObjeto(p.grupo);
 });
 E.pedrasChao=[];
 var posicoes=[[-8,0.8],[-4,-1.1],[0,1.2],[4,-0.9],[8,0.6]];
 posicoes.forEach(function(p,i){
  var grupo=new THREE.Group();
  grupo.position.set(p[0],0,Z_RIBEIRO+p[1]);
  var pedra=peca(grupo,new THREE.SphereGeometry(0.34,10,8),
   material(0xb5b5b5,{roughness:0.5}),0,0.22,0);
  pedra.scale.set(1.15,0.72,0.95);
  var anel=peca(grupo,new THREE.RingGeometry(0.55,0.78,24),
   new THREE.MeshBasicMaterial({color:0xffd94d,transparent:true,opacity:0.9,
    side:THREE.DoubleSide,depthWrite:false}),0,0.2,0);
  anel.rotation.x=-Math.PI/2; anel.castShadow=false;
  g.add(grupo);
  E.pedrasChao.push({grupo:grupo,anel:anel,x:p[0],z:Z_RIBEIRO+p[1],
   pega:false,fase:i*1.3});
 });
}
function disporObjeto(raiz){
 raiz.traverse(function(obj){
  if(obj.geometry) obj.geometry.dispose();
  if(obj.material){
   (Array.isArray(obj.material)?obj.material:[obj.material]).forEach(function(mat){
    if(mat.map) mat.map.dispose();
    mat.dispose();
   });
  }
 });
}
function atualizarPedrasVisiveis(){
 if(!E.davi) return;
 E.davi.pedrasAlforje.forEach(function(pedra,i){
  pedra.visible=i<E.pedras;
 });
 if(E.davi.pedraFunda) E.davi.pedraFunda.visible=E.pedras>0;
 atualizarHud();
}

// ===== Loop =====

// ===== Qualidade adaptativa: UMA versao so (estrategia do David) =====
// Niveis bem separados, prontos pra virar Lite/Top um dia se o A12
// nao aguentar: 0 = bonito (PC/forte, como era); no aparelho fraco
// comeca leve (sem antialias, pixelRatio 1, sombra simples 512) e,
// se o fps ficar baixo, desce sozinho: 1 = resolucao 0.85x;
// 2 = sem sombra + nevoa mais perto (objeto longe some);
// 3 = resolucao 0.7x. PC nao desce: visual intacto.
var QUALIDADE={fraco:null,nivel:0,quadros:0,tempoMs:0,ultimo:0,comecou:0};
function aparelhoFracoQ(){
 if(QUALIDADE.fraco===null){
  try{ QUALIDADE.fraco=!!(window.matchMedia&&
   window.matchMedia('(pointer:coarse)').matches&&
   Math.min(window.innerWidth,window.innerHeight)<600);
  }catch(e){ QUALIDADE.fraco=false; }
 }
 return QUALIDADE.fraco;
}
function aplicarNivelQualidade(){
 if(!E||!E.renderer) return;
 var base=aparelhoFracoQ()?1:2;
 if(QUALIDADE.nivel>=3) base*=0.7;
 else if(QUALIDADE.nivel>=1) base*=0.85;
 E.renderer.setPixelRatio(Math.min(base,window.devicePixelRatio||1));
 E.renderer.setSize(window.innerWidth,window.innerHeight);
 if(QUALIDADE.nivel>=2){
  if(E.sol) E.sol.castShadow=false; // sombra so no essencial
  if(E.scene&&E.scene.fog){ E.scene.fog.near=34; E.scene.fog.far=88; }
 }
 E._modoRenderizado=null; // redesenha um quadro ja no nivel novo
}
function vigiarFps(agora,dtMs,cenaViva){
 if(!cenaViva||!aparelhoFracoQ()||document.hidden||
    !(dtMs>0)||dtMs>250){
  QUALIDADE.quadros=0; QUALIDADE.tempoMs=0; return;
 }
 if(!QUALIDADE.comecou) QUALIDADE.comecou=agora;
 if(agora-QUALIDADE.comecou<2500) return; // aquecimento
 QUALIDADE.quadros++; QUALIDADE.tempoMs+=dtMs;
 if(QUALIDADE.quadros<90) return;
 var media=QUALIDADE.tempoMs/QUALIDADE.quadros;
 QUALIDADE.quadros=0; QUALIDADE.tempoMs=0;
 if(media>30&&QUALIDADE.nivel<3&&agora-QUALIDADE.ultimo>4000){
  QUALIDADE.nivel++; QUALIDADE.ultimo=agora;
  aplicarNivelQualidade();
 }
}
function quadro(agora){
 if(!E||!E.rodando) return;
 E.raf=requestAnimationFrame(quadro);
 var dt=E.ultimoQuadro?Math.min(0.05,(agora-E.ultimoQuadro)/1000):0.016;
 E.ultimoQuadro=agora;
 E.tempo+=dt;
 if(E.modo==='jogando'){
  atualizarMovimento(dt);
  atualizarEtapa();
  atualizarGolias(dt);
  atualizarEscudeiro(dt);
  atualizarProjetil(dt);
  atualizarFalas(dt);
  atualizarCombate(dt);
 }
 if(E.modo==='cutscene'){
  atualizarCutscene(dt);
  atualizarGolias(dt);
 }
 salvarSnapshotSeVenceu();
 if(E.tempoReacao>0){ E.tempoReacao-=dt; if(E.tempoReacao<=0) E.reacao='normal'; }
 /* Fluidez: atras de pause/painel nao renderiza a cena a cada
    quadro (so um quadro ao trocar de modo, pro fundo certo). */
 var cenaViva=E.modo==='jogando'||E.modo==='cutscene'||E.modo==='evento';
 vigiarFps(agora,dt*1000,cenaViva);
 if(cenaViva||E._modoRenderizado!==E.modo){
  animarCena(dt);
  if(E.renderer&&E.scene) E.renderer.render(E.scene,E.camera);
  E._modoRenderizado=E.modo;
 }
}
function atualizarMovimento(dt){
 var frente=0,lado=0;
 if(E.teclas['w']||E.teclas['arrowup']) frente+=1;
 if(E.teclas['s']||E.teclas['arrowdown']) frente-=1;
 if(E.teclas['d']||E.teclas['arrowright']) lado+=1;
 if(E.teclas['a']||E.teclas['arrowleft']) lado-=1;
 if(E.joy.ativo||E.joy.x||E.joy.y){ frente+=-E.joy.y; lado+=E.joy.x; }
 var mag=Math.hypot(frente,lado);
 E.andando=mag>0.12&&!E.girando;
 if(E.andando){
  if(mag>1){ frente/=mag; lado/=mag; mag=1; }
  // movimento relativo a camera; joystick nunca gira a camera
  var sen=Math.sin(E.yaw), cos=Math.cos(E.yaw);
  var dx=(sen*frente-cos*lado), dz=(cos*frente+sen*lado); // direita da tela = direita do personagem
  var vel=(E.correr&&!E.comArmadura?13.5:7.6)*mag;
  if(E.comArmadura) vel*=0.34; // armadura de Saul: Davi mal anda
  if(Math.abs(E.z-Z_RIBEIRO)<2.2&&E.y<0.4) vel*=0.72; // agua do ribeiro
  E.x=clamp(E.x+dx*vel*dt,-LIMITE_X,LIMITE_X);
  E.z=clamp(E.z+dz*vel*dt,LIMITE_Z_MIN,LIMITE_Z_MAX);
  E.passo+=dt*(E.correr?13:10)*mag;
  var alvo=Math.atan2(dx,dz);
  var dif=((alvo-E.direcao+Math.PI*3)%(Math.PI*2))-Math.PI;
  E.direcao+=dif*Math.min(1,dt*12);
 }
 if(E.empurrao>0){
  E.empurrao-=dt;
  E.z=Math.max(LIMITE_Z_MIN,E.z-9*dt); // escudeiro empurra Davi de volta
 }
 if(!E.noChao){
  E.y+=E.vy*dt; E.vy-=28*dt;
  if(E.y<=0){ E.y=0; E.vy=0; E.noChao=true; }
 }
 // colisao com arvores/rochas: desliza ao redor
 E.obstaculos.forEach(function(o){
  var d=distancia(E.x,E.z,o.x,o.z), min=o.r+0.45;
  if(d>0.001&&d<min){
   E.x=o.x+(E.x-o.x)/d*min;
   E.z=o.z+(E.z-o.z)/d*min;
  }
 });
 // nao atravessa o gigante nem o escudeiro
 var dg=distancia(E.x,E.z,E.golias.x,E.golias.z);
 if(dg<2.4&&E.golias.caindo===0){
  E.x=E.golias.x+(E.x-E.golias.x)/(dg||1)*2.4;
  E.z=E.golias.z+(E.z-E.golias.z)/(dg||1)*2.4;
 }
}
function atualizarEtapa(){
 var tipo=FASES[E.fase].tipo;
 if(['recado','desafio','armadura'].indexOf(tipo)>=0){
  E.etapa='objetivo';
  // voltou do snapshot bem depois do ultimo objetivo: fecha a fase
  if(E.objetivos.length&&E.objetivoIndice>=E.objetivos.length)
   completarFase();
  atualizarBotaoAcao();
  return;
 }
 if(tipo==='pedras'){
  E.etapa='pedras';
  if(E.pedras>=TOTAL_PEDRAS) completarFase();
  atualizarBotaoAcao();
  return;
 }
 if(tipo==='vale'&&E.golias.caindo===0&&
    distancia(E.x,E.z,E.golias.x,E.golias.z)<=DIST_ATIRAR){
  E.etapa='mirar';
  if(!E.cutsceneMeioFeita){
   E.cutsceneMeioFeita=true;
   iniciarCutscene(passosCutsceneMeio(),completarFase,'meio');
  }else completarFase();
  return;
 }
 var nova;
 if(E.golias.caindo>0) nova='mirar';
 // na funda, se as pedras acabarem atirando, volta ao ribeiro pegar mais
 else if(E.pedras===0) nova='pedras';
 else if(distancia(E.x,E.z,E.golias.x,E.golias.z)>DIST_ATIRAR) nova='aproximar';
 else nova='mirar';
 if(nova!==E.etapa){
  E.etapa=nova;
  atualizarHud();
  mostrarObjetivoHud();
  if(nova==='mirar')
   mostrarFala('Davi: "Eu venho a ti em nome do Senhor dos Exércitos!"',4);
 }
 atualizarBotaoAcao();
}
function pedraPerto(){
 var melhor=null,menor=2.4;
 E.pedrasChao.forEach(function(p){
  if(p.pega) return;
  var d=distancia(E.x,E.z,p.x,p.z);
  if(d<menor){ menor=d; melhor=p; }
 });
 return melhor;
}
function atualizarBotaoAcao(){
 var btn=document.getElementById('jg-acao');
 if(!btn||E.modo!=='jogando') return;
 var texto=null;
 var obj=objetivoPerto();
 if(E.girando) texto='Soltar para atirar!';
 else if(obj) texto=obj.acao;
 else if(E.etapa==='pedras'&&pedraPerto()&&E.pedras<TOTAL_PEDRAS)
  texto='Pegar pedra';
 else if(E.etapa==='mirar'&&E.pedras>0&&!E.projetil&&E.golias.caindo===0)
  texto='Segurar: girar a funda';
 btn.style.display=texto?'block':'none';
 if(texto) btn.textContent=texto;
}
// Botao de acao (E no PC): pegar pedra no toque; segurar gira a funda,
// soltar atira.
function acaoBaixo(){
 if(!E||E.modo!=='jogando') return;
 var obj=objetivoPerto();
 if(obj){ avancarObjetivo(obj); return; }
 if(E.etapa==='pedras'){
  var pedra=pedraPerto();
  if(pedra&&E.pedras<TOTAL_PEDRAS){
   pedra.pega=true;
   pedra.grupo.visible=false;
   E.pedras++;
   atualizarPedrasVisiveis();
   if(E.pedras>=TOTAL_PEDRAS){
    if(FASES[E.fase].tipo==='pedras'){
     mostrarFala('Cinco pedras lisas no alforje. Agora, ao encontro do gigante!',4);
     atualizarHud(); atualizarBotaoAcao();
     var sessaoPedras=E;
     var timerPedras=setTimeout(function(){
      if(E===sessaoPedras&&E.rodando&&E.modo==='jogando') completarFase();
     },2200);
     E.timers.push(timerPedras);
     return;
    }
    E.etapa='aproximar';
    mostrarFala('Cinco pedras lisas no alforje. Agora, ao encontro do gigante!',4);
   }else{
    mostrarFala('Pedra lisa no alforje: '+E.pedras+' de '+TOTAL_PEDRAS+'.',2.5);
   }
   atualizarHud();
   mostrarObjetivoHud();
   atualizarBotaoAcao();
  }
  return;
 }
 if(FASES[E.fase].tipo==='funda'&&E.etapa==='mirar'&&E.pedras>0&&
    !E.projetil&&E.golias.caindo===0){
  E.girando=true;
  E.tempoGiro=0;
  // Davi encara o gigante enquanto gira a funda
  E.direcao=Math.atan2(E.golias.x-E.x,E.golias.z-E.z);
  atualizarBotaoAcao();
 }
}
function acaoCima(){
 if(!E||!E.girando) return;
 E.girando=false;
 atirarPedra();
 atualizarBotaoAcao();
}
function atualizarGolias(dt){
 var fase=FASES[E.fase], g=E.golias;
 if(g.caindo>0){
  // cambaleia e cai PRA FRENTE, com o rosto em terra, como esta
  // escrito (17:49): o pivo gira para o lado de Davi (-z)
  g.caindo+=dt;
  if(g.caindo<0.7&&E.pivoGolias)
   E.pivoGolias.rotation.z=Math.sin(E.tempo*15)*0.06*(1-g.caindo/0.7);
  var t=clamp((g.caindo-0.7)/1.15,0,1);
  var queda=t*t; // acelera caindo, igual corpo pesado
  if(E.pivoGolias){
   E.pivoGolias.rotation.x=-queda*Math.PI/2*0.97;
   E.pivoGolias.position.y=Math.sin(queda*Math.PI)*0.18;
   if(t>=1) E.pivoGolias.rotation.z=0;
  }
  if(E.goliasObj){ // bracos abertos na queda
   E.goliasObj.bracoE.rotation.x=-2.8*queda;
   E.goliasObj.bracoD.rotation.x=-2.8*queda;
  }
  return;
 }
 if(g.cambaleando>0){
  g.cambaleando-=dt;
  if(E.pivoGolias) E.pivoGolias.rotation.z=Math.sin(E.tempo*16)*0.05;
 }else if(E.pivoGolias) E.pivoGolias.rotation.z=0;
 if(fase.velGolias>0&&E.modo==='jogando'){
  // anda de um lado para o outro provocando; na fase da funda tambem
  // avanca ao encontro de Davi (17:41,48), parando a distancia de funda
  var alvoX=Math.sin(E.tempo*0.32*fase.velGolias)*6.5;
  var dx=alvoX-g.x;
  g.x+=clamp(dx,-fase.velGolias*dt,fase.velGolias*dt);
  if(fase.tipo==='funda'&&(E.etapa==='aproximar'||E.etapa==='mirar')){
   var d=distancia(E.x,E.z,g.x,g.z);
   if(d>10.5) g.z-=dt*0.85;
  }
 }
 if(E.pivoGolias) E.pivoGolias.position.set(g.x,0,g.z);
 // bracos: provoca com a lanca erguida, respira pesado
 if(E.goliasObj){
  if(g.ataque>0.35) // ergue a lanca bem alto antes de golpear
   E.goliasObj.bracoD.rotation.x=-3.1;
  else if(g.ataque>0) // desce a lanca de uma vez
   E.goliasObj.bracoD.rotation.x=-0.6;
  else
   E.goliasObj.bracoD.rotation.x=-2.5+Math.sin(E.tempo*1.6)*0.18;
  E.goliasObj.bracoE.rotation.x=Math.sin(E.tempo*1.6+1)*0.14;
  E.goliasObj.pernaE.rotation.x=0;
  E.goliasObj.pernaD.rotation.x=0;
 }
}
function atualizarEscudeiro(dt){
 var fase=FASES[E.fase], esc=E.escudeiro;
 if(['vale','funda'].indexOf(fase.tipo)<0) return; // parado ao lado do gigante
 var alvoX,alvoZ=E.golias.z-6.5;
 if(E.etapa==='aproximar'){
  // guarda a passagem: espelha Davi de um lado para o outro
  alvoX=clamp(E.x,-11,11);
 }else if(E.etapa==='mirar'&&fase.escudoNaMira){
  // cruza na frente do gigante com o paves erguido
  alvoX=E.golias.x+Math.sin(E.tempo*0.9)*4.2;
 }else{
  alvoX=E.golias.x+3.4; // ao lado do gigante, fora da mira
 }
 var dx=alvoX-esc.x, dz=alvoZ-esc.z;
 var d=Math.hypot(dx,dz);
 if(d>0.05&&esc.atordoado<=0){
  var passo=Math.min(d,fase.velEscudeiro*dt);
  esc.x+=dx/d*passo; esc.z+=dz/d*passo;
  esc.passo+=dt*9;
 }
 if(E.escudeiroObj){
  E.escudeiroObj.grupo.position.set(esc.x,0,esc.z);
  // atordoado: balanca com o paves abaixado; atacando: ergue o escudo
  E.escudeiroObj.grupo.rotation.z=esc.atordoado>0?
   Math.sin(E.tempo*9)*0.14:0;
  E.escudeiroObj.grupo.rotation.x=esc.ataque>0?-0.35:0;
  animarPessoa(E.escudeiroObj,esc.passo,d>0.4&&esc.atordoado<=0,E.tempo,1);
 }
}
// ===== Combate corpo a corpo =====
// Davi pode dar soco (F) e chute (G): afasta/atordoa o escudeiro e
// faz o gigante cambalear. Mas cuidado: Golias e o escudeiro atacam
// de perto — desviar importa, porque 2 golpes derrubam Davi.
function golpear(tipo){
 if(!E||E.modo!=='jogando'||E.girando||E.cooldownGolpe>0) return;
 E.cooldownGolpe=0.45;
 if(tipo==='soco') E.soco=0.32; else E.chute=0.4;
 E.direcao=Math.atan2(
  (distancia(E.x,E.z,E.escudeiro.x,E.escudeiro.z)<
   distancia(E.x,E.z,E.golias.x,E.golias.z)?E.escudeiro.x:E.golias.x)-E.x,
  (distancia(E.x,E.z,E.escudeiro.x,E.escudeiro.z)<
   distancia(E.x,E.z,E.golias.x,E.golias.z)?E.escudeiro.z:E.golias.z)-E.z);
 var dEsc=distancia(E.x,E.z,E.escudeiro.x,E.escudeiro.z);
 var dGol=distancia(E.x,E.z,E.golias.x,E.golias.z);
 if(dEsc<2.3){
  // acertou o escudeiro: ele cambaleia para tras e fica atordoado,
  // com o paves abaixado — janela para atirar
  var forca=tipo==='chute'?3.4:2.2;
  var ux=(E.escudeiro.x-E.x)/(dEsc||1), uz=(E.escudeiro.z-E.z)/(dEsc||1);
  E.escudeiro.x=clamp(E.escudeiro.x+ux*forca,-14,14);
  E.escudeiro.z=clamp(E.escudeiro.z+uz*forca,Z_GOLIAS-11,Z_GOLIAS-2);
  E.escudeiro.atordoado=tipo==='chute'?2.6:1.8;
  E.escudeiro.ataque=0;
  E.reacao='israel'; E.tempoReacao=2.2;
  mostrarFala(tipo==='chute'?
   'Chute no escudeiro! Ele caiu para trás com o escudo abaixado — atire agora!':
   'Soco no escudeiro! Ele ficou atordoado — aproveite e gire a funda!',3.2);
 }else if(dGol<3.6&&E.golias.caindo===0){
  E.golias.cambaleando=0.9;
  E.golias.ataque=0;
  E.golias.cooldownAtaque=Math.max(E.golias.cooldownAtaque,1.6);
  E.reacao='israel'; E.tempoReacao=2.2;
  mostrarFala('Davi acertou a perna do gigante! Golias cambaleou — mas cuidado com a lança dele!',3.2);
 }
}
function levarGolpe(quem){
 if(E.invulneravel>0||E.golias.caindo>0) return;
 E.vidas--;
 E.invulneravel=1.6;
 E.girando=false;
 E.empurrao=0.6;
 E.reacao='filisteus'; E.tempoReacao=2.4;
 atualizarHud();
 atualizarBotaoAcao();
 if(E.vidas<=0){
  mostrarFala('Davi caiu... mas o Senhor levanta quem confia nele. Tente de novo!',4);
  var sessao=E;
  var timer=setTimeout(function(){
   if(E===sessao&&E.rodando) mostrarDerrota();
  },1400);
  E.timers.push(timer);
 }else{
  mostrarFala(quem==='golias'?
   'A lança de Golias te acertou! Só resta 1 coração — desvie correndo e pulando!':
   'O escudeiro te acertou com o escudo! Só resta 1 coração — desvie dele!',3.8);
 }
}
function atualizarCombate(dt){
 if(['vale','funda'].indexOf(FASES[E.fase].tipo)<0) return;
 if(E.invulneravel>0) E.invulneravel-=dt;
 if(E.cooldownGolpe>0) E.cooldownGolpe-=dt;
 if(E.soco>0) E.soco-=dt;
 if(E.chute>0) E.chute-=dt;
 var esc=E.escudeiro, gol=E.golias;
 if(esc.atordoado>0) esc.atordoado-=dt;
 if(esc.cooldownAtaque>0) esc.cooldownAtaque-=dt;
 if(gol.cooldownAtaque>0) gol.cooldownAtaque-=dt;
 if(gol.caindo>0) return;
 // escudeiro: escudada de perto (telegrafa erguendo o paves)
 var dEsc=distancia(E.x,E.z,esc.x,esc.z);
 if(esc.ataque>0){
  esc.ataque-=dt;
  if(esc.ataque<=0&&dEsc<2.1&&E.y<0.9) levarGolpe('escudeiro');
 }else if(dEsc<1.9&&esc.atordoado<=0&&esc.cooldownAtaque<=0&&
          E.etapa!=='pedras'){
  esc.ataque=0.55; esc.cooldownAtaque=2.1;
  mostrarFala('O escudeiro ergueu o escudo! Desvie!',1.6);
 }
 // Golias: lancada quando Davi chega perto demais (telegrafa erguendo)
 var dGol=distancia(E.x,E.z,gol.x,gol.z);
 if(gol.ataque>0){
  gol.ataque-=dt;
  if(gol.ataque<=0&&dGol<5.2&&E.y<1.1) levarGolpe('golias');
 }else if(dGol<4.6&&gol.cooldownAtaque<=0&&E.etapa!=='pedras'){
  gol.ataque=0.8; gol.cooldownAtaque=3.0;
  mostrarFala('Golias ergueu a lança! Corra e desvie!',1.8);
 }
}
function mostrarDerrota(){
 definirModo('derrota');
 var caixa=caixaPainel();
 caixa.appendChild(el('h3','','Davi caiu no vale...'));
 caixa.appendChild(el('p','jg-historia',
  'Dois golpes derrubaram Davi desta vez. Mas a história não termina aqui: '+
  '"O Senhor é a minha força e o meu escudo; nele o meu coração confiou". '+
  'Levante, pegue as pedras de novo e desvie dos golpes do gigante e do escudeiro.'));
 caixaVersiculo(caixa,'Salmos 28:7');
 linhaBotoes(caixa,[
  {texto:'Tentar de novo',classe:'jg-azul',
   fn:function(){ montarFase(E.fase); }},
  botaoAviso(mostrarDerrota),
  {texto:'Voltar aos jogos',classe:'jg-preto',
   fn:function(){ fecharInterno(true); }}
 ]);
}
function atualizarFalas(dt){
 if(E.golias.caindo>0||E.girando) return;
 if(['desafio','vale','funda'].indexOf(FASES[E.fase].tipo)<0) return;
 E.tempoFala-=dt;
 if(E.tempoFala<=0){
  E.tempoFala=11;
  mostrarFala(FALAS_GOLIAS[E.falaIndice%FALAS_GOLIAS.length],4.5);
  E.falaIndice++;
 }
}
// Posicao da testa de Golias no mundo (o alvo da pedra, 17:49)
function posicaoTesta(){
 return {x:E.golias.x,y:3.95,z:E.golias.z-0.42};
}
function projetarNaTela(p){
 if(!E.camera) return null;
 var v=new THREE.Vector3(p.x,p.y,p.z).project(E.camera);
 if(v.z>1) return null;
 return {x:(v.x*0.5+0.5)*window.innerWidth,
         y:(-v.y*0.5+0.5)*window.innerHeight};
}
function atualizarMira(){
 var mira=document.getElementById('jg-mira');
 if(!mira) return;
 if(!E.girando){ mira.style.display='none'; return; }
 var fase=FASES[E.fase];
 var centro=projetarNaTela(posicaoTesta());
 if(!centro){ mira.style.display='none'; return; }
 mira.style.display='block';
 var alvo=document.getElementById('jg-alvo');
 var marcador=document.getElementById('jg-marcador');
 var raio=fase.alvoRaio;
 alvo.style.width=(raio*2)+'px'; alvo.style.height=(raio*2)+'px';
 alvo.style.left=centro.x+'px'; alvo.style.top=centro.y+'px';
 // a mira oscila em volta da testa; na funda o vento empurra de lado
 var t=E.tempoGiro*fase.miraVel;
 var ampX=raio*2.1, ampY=raio*1.55;
 E.miraDX=Math.sin(t)*ampX+(fase.vento?Math.sin(E.tempo*0.7)*fase.vento:0);
 E.miraDY=Math.cos(t*1.37)*ampY;
 marcador.style.left=(centro.x+E.miraDX)+'px';
 marcador.style.top=(centro.y+E.miraDY)+'px';
 var dentro=Math.hypot(E.miraDX,E.miraDY)<=raio;
 marcador.style.background=dentro?'#2ecc71':'#ff4040';
}
function atirarPedra(){
 var fase=FASES[E.fase];
 E.pedras--;
 atualizarPedrasVisiveis();
 // cada pedra atirada conta uma tentativa (padrao das escolhas do Davi)
 var p=obterProgresso();
 p.tentativas=(p.tentativas||0)+1;
 salvarProgresso(p);
 var testa=posicaoTesta();
 var erro=Math.hypot(E.miraDX,E.miraDY);
 // escudeiro bem na frente do gigante: a pedra bate no paves
 var escudoNaFrente=fase.escudoNaMira&&
  Math.abs(E.escudeiro.x-E.golias.x)<1.7&&E.escudeiro.z<E.golias.z;
 var escala=distancia(E.x,E.z,E.golias.x,E.golias.z)/260;
 var destino={
  x:testa.x+E.miraDX*escala,
  y:Math.max(0.3,testa.y-E.miraDY*escala),
  z:testa.z
 };
 var acertou=erro<=fase.alvoRaio&&!escudoNaFrente;
 if(escudoNaFrente&&erro<=fase.alvoRaio*1.6){
  destino={x:E.escudeiro.x,y:1.5,z:E.escudeiro.z-0.5};
  acertou=false;
 }
 var pedra=peca(E.grupoCena,new THREE.SphereGeometry(0.13,9,8),
  material(0x9a9a9a),E.x,1.7,E.z);
 E.projetil={mesh:pedra,t:0,duracao:0.62,
  de:{x:E.x+Math.sin(E.direcao)*0.5,y:1.75,z:E.z+Math.cos(E.direcao)*0.5},
  para:destino,acertou:acertou,noEscudo:escudoNaFrente&&erro<=fase.alvoRaio*1.6};
 E.arremesso=0.35; // braco da funda chicoteia para a frente
 atualizarHud();
}
function atualizarProjetil(dt){
 var pr=E.projetil;
 if(!pr) return;
 pr.t+=dt/pr.duracao;
 var t=Math.min(1,pr.t);
 pr.mesh.position.set(
  pr.de.x+(pr.para.x-pr.de.x)*t,
  pr.de.y+(pr.para.y-pr.de.y)*t+Math.sin(t*Math.PI)*1.1,
  pr.de.z+(pr.para.z-pr.de.z)*t);
 pr.mesh.rotation.x+=dt*22;
 if(pr.t<1) return;
 E.projetil=null;
 if(pr.acertou){
  // a pedra cravou na testa e o gigante caiu com o rosto em terra
  pr.mesh.position.set(pr.para.x,pr.para.y,pr.para.z);
  E.golias.caindo=0.0001;
  E.reacao='israel'; E.tempoReacao=6;
  mostrarFala('A pedra cravou na testa de Golias... e o gigante caiu!',4);
  var sessao=E;
  var timer=setTimeout(function(){
   if(E!==sessao||!E.rodando) return;
   iniciarCutsceneFinal();
  },2300);
  E.timers.push(timer);
 }else{
  if(pr.mesh.parent) pr.mesh.parent.remove(pr.mesh);
  disporObjeto(pr.mesh);
  E.golias.cambaleando=0.6;
  E.reacao='filisteus'; E.tempoReacao=2.4;
  if(pr.noEscudo)
   mostrarFala('A pedra bateu no escudo do escudeiro! Espere ele sair da frente.',4);
  else
   mostrarFala(FALAS_ERRO[Math.floor(Math.random()*FALAS_ERRO.length)],3.5);
  if(E.pedras<=0&&FASES[E.fase].tipo==='funda'){
   E.etapa='pedras';
   gerarPedrasChao();
   atualizarHud();
   mostrarObjetivoHud();
   var t2=setTimeout(function(){
    if(E&&E.rodando&&E.modo==='jogando')
     mostrarFala('As pedras acabaram. Volte ao ribeiro e pegue mais cinco!',4);
   },3600);
   E.timers.push(t2);
  }
  atualizarBotaoAcao();
 }
}
function iniciarCutsceneFinal(){
 // cutscene final: o gigante caido de rosto em terra, Israel
 // gritando e os filisteus fugindo (17:49-52)
 iniciarCutscene([
  {cam:{x:E.golias.x+8,y:3.6,z:E.golias.z-9},
   olhar:{x:E.golias.x,y:0.8,z:E.golias.z-2},
   quem:'A PALAVRA',
   texto:'"E Davi meteu a mão no alforje, e tomou dali uma pedra, e com a funda lha atirou, e feriu o filisteu na testa; e a pedra se lhe cravou na testa, e caiu com o rosto em terra."',
   ref:'1 Samuel 17:49'},
  {cam:{x:-13,y:6,z:-16},olhar:{x:0,y:1.5,z:8},
   quem:'NARRADOR',
   texto:'Vendo os filisteus que o seu valente estava morto, fugiram. E os homens de Israel gritaram e os perseguiram. Samuel, do monte, ergue as mãos: a batalha era do Senhor.',
   ref:'1 Samuel 17:51-52'}],
  mostrarVitoria,'final');
}
function animarCena(dt){
 if(!E.davi) return;
 if(E.cam.id===null&&(Math.abs(E.camVelYaw)>0.001||Math.abs(E.camVelPitch)>0.001)){
  E.yaw+=E.camVelYaw*dt;
  E.pitch=clamp(E.pitch+E.camVelPitch*dt,0.14,1.05);
  var freio=Math.pow(0.02,dt);
  E.camVelYaw*=freio; E.camVelPitch*=freio;
 }
 E.davi.grupo.position.set(E.x,E.y,E.z);
 E.davi.grupo.rotation.y=E.direcao;
 animarPessoa(E.davi,E.passo,E.andando&&E.modo==='jogando',E.tempo,
  E.correr?1.8:1);
 if(E.andando&&E.modo==='jogando')
  E.davi.grupo.position.y+=Math.abs(Math.cos(E.passo))*0.07;
 if(E.girando){
  // braco da funda girando por cima da cabeca, cada vez mais rapido
  E.tempoGiro+=dt;
  E.davi.bracoE.rotation.x-=dt*(10+Math.min(14,E.tempoGiro*7));
  E.davi.bracoD.rotation.x=0.5;
 }else if(E.arremesso>0){
  E.arremesso-=dt;
  E.davi.bracoE.rotation.x+=(-2.6-E.davi.bracoE.rotation.x)*Math.min(1,dt*18);
 }
 if(E.soco>0) // soco: braco direito estica para a frente
  E.davi.bracoD.rotation.x=-1.55*Math.sin((0.32-E.soco)/0.32*Math.PI);
 if(E.chute>0) // chute: perna direita sobe para a frente
  E.davi.pernaD.rotation.x=-1.5*Math.sin((0.4-E.chute)/0.4*Math.PI);
 atualizarMira();
 // pedras do ribeiro balancando e anel pulsando
 E.pedrasChao.forEach(function(p){
  if(p.pega) return;
  p.grupo.position.y=Math.sin(E.tempo*2.2+p.fase)*0.05;
  var pulso=1+Math.sin(E.tempo*3+p.fase)*0.14;
  p.anel.scale.set(pulso,pulso,1);
 });
 if(E.anelMira){
  var pulsoAnel=1+Math.sin(E.tempo*2.4)*0.05;
  E.anelMira.scale.set(pulsoAnel,pulsoAnel,1);
  E.anelMira.material.opacity=E.etapa==='aproximar'?0.85:0.3;
 }
 // agua correndo
 if(E.espumas) E.espumas.forEach(function(espuma,i){
  espuma.position.x+=dt*(1.6+(i%3)*0.5);
  if(espuma.position.x>30) espuma.position.x=-30;
 });
 E.animados.forEach(function(a){
  if(a.tipo==='pessoa') animarPessoa(a.obj,0,false,E.tempo,1);
  else if(a.tipo==='bandeira') a.obj.rotation.y=Math.sin(E.tempo*3.1)*0.25;
 });
 if(E.sol){
  E.sol.position.set(E.x+18,30,E.z+10);
  E.sol.target.position.set(E.x,0,E.z);
 }
 // Samuel no monte: andando na chegada, depois orando de cajado
 if(E.samuelObj){
  var andandoSamuel=E.samuel.chegou<1;
  var alturaSamuel=SAMUEL_Y-1.6*(1-E.samuel.chegou);
  E.samuelObj.grupo.position.set(E.samuel.x,alturaSamuel,E.samuel.z);
  animarPessoa(E.samuelObj,E.tempo*7,andandoSamuel,E.tempo,1);
  if(!andandoSamuel){ // maos erguidas orando pelo Davi
   E.samuelObj.bracoE.rotation.x=-2.4+Math.sin(E.tempo*1.4)*0.12;
   E.samuelObj.bracoD.rotation.x=-2.4+Math.cos(E.tempo*1.4)*0.12;
  }
 }
 // fogueira tremulando
 if(E.fogueira){
  E.fogueira.chamas.forEach(function(chama,i){
   var f=1+Math.sin(E.tempo*11+i*2.1)*0.22;
   chama.scale.set(f,1+Math.cos(E.tempo*13+i)*0.28,f);
   chama.rotation.y=E.tempo*(1.6+i*0.5);
  });
  E.fogueira.luz.intensity=1.05+Math.sin(E.tempo*12)*0.22;
 }
 // multidoes torcendo: pulam e erguem os bracos; reagem a luta
 if(E.torcida) E.torcida.forEach(function(t){
  var animado=1, pulo=0.14;
  if(E.reacao==='israel'&&t.lado==='israel'){ animado=2.6; pulo=0.42; }
  if(E.reacao==='filisteus'&&t.lado==='filisteus'){ animado=2.6; pulo=0.42; }
  if(E.reacao==='israel'&&t.lado==='filisteus'){ animado=0.25; pulo=0.03; }
  if(E.reacao==='filisteus'&&t.lado==='israel'){ animado=0.25; pulo=0.03; }
  t.obj.grupo.position.y=t.baseY+Math.abs(Math.sin(E.tempo*3.2*animado+t.fase))*pulo;
  var ergue=-2.5+Math.sin(E.tempo*4.4*animado+t.fase)*0.55;
  t.obj.bracoE.rotation.z=0.5; t.obj.bracoD.rotation.z=-0.5;
  t.obj.bracoE.rotation.x=ergue;
  t.obj.bracoD.rotation.x=ergue+Math.cos(E.tempo*4.4*animado+t.fase)*0.4;
 });
 // Davi piscando enquanto esta invulneravel depois de um golpe
 if(E.davi) E.davi.grupo.visible=
  !(E.invulneravel>0&&Math.floor(E.tempo*10)%2===0);
 if(E.modo!=='cutscene') atualizarCamera(dt);
}
function atualizarCamera(dt){
 if(!E.camera) return;
 var sen=Math.sin(E.yaw), cos=Math.cos(E.yaw);
 var distH=E.distCam*Math.cos(E.pitch);
 var cx=E.x-sen*distH, cz=E.z-cos*distH;
 var cy=1.6+E.distCam*Math.sin(E.pitch);
 if(dt>0&&E.camera.position.lengthSq()>0){
  var t=Math.min(1,dt*7);
  E.camera.position.x+=(cx-E.camera.position.x)*t;
  E.camera.position.y+=(cy-E.camera.position.y)*t;
  E.camera.position.z+=(cz-E.camera.position.z)*t;
 }else E.camera.position.set(cx,cy,cz);
 // girando a funda, o olhar sobe para o gigante (a testa e o alvo)
 if(E.girando){
  var testa=posicaoTesta();
  E.camera.lookAt(
   E.x+(testa.x-E.x)*0.55,1.7+(testa.y-1.7)*0.55,E.z+(testa.z-E.z)*0.55);
 }else{
  E.camera.lookAt(E.x+sen*2,1.7,E.z+cos*2);
 }
}

// ===== Cutscenes educativas (apresentam a Palavra) =====
// HUD limpo: faixas de cinema, balao discreto e Continuar no canto.
// Camera viaja entre os pontos de cada passo; Samuel chega ao monte
// no primeiro passo da fase 1.
function passosCutsceneIntro(){
 var fase=FASES[E.fase];
 if(fase.tipo==='recado') return [
  {cam:{x:-7,y:3.4,z:-15},olhar:{x:-4,y:1.4,z:-26},
   quem:'JESSÉ MANDA',
   texto:'"Toma um efa deste grão tostado e estes dez pães, e corre a levá-los a teus irmãos; e estes dez queijos, ao capitão de mil. E vê como estão teus irmãos."',
   ref:'1 Samuel 17:17-18'},
  {cam:{x:8,y:4.5,z:-14},olhar:{x:0,y:1.4,z:-26},
   quem:'NARRADOR',
   texto:'Davi se levanta de madrugada, deixa as ovelhas com um guarda e chega ao acampamento de Israel, no vale de Elá. Leve a comida aos irmãos e os queijos ao capitão.',
   ref:'1 Samuel 17:20'}];
 if(fase.tipo==='desafio') return [
  {cam:{x:7.5,y:3.4,z:Z_GOLIAS-11},olhar:{x:E.golias.x,y:3.2,z:E.golias.z},
   quem:'GOLIAS DESAFIA',
   texto:'"Escolhei dentre vós um homem que desça contra mim. Hoje desafio as tropas de Israel! Dai-me um homem, para que ambos pelejemos."',
   ref:'1 Samuel 17:8,10'},
  {cam:{x:-6,y:3.4,z:-12},olhar:{x:0,y:1.4,z:-21},
   quem:'NARRADOR',
   texto:'Ouvindo as palavras do filisteu, Saul e todo o Israel se espantam e temem muito. Mas Davi ouve o desafio e pergunta aos soldados o que farão ao homem que ferir este filisteu.',
   ref:'1 Samuel 17:11,26'}];
 if(fase.tipo==='armadura') return [
  {cam:{x:5,y:3,z:-11},olhar:{x:10,y:1.5,z:-18},
   quem:'SAUL',
   texto:'"Tu não poderás ir contra este filisteu para pelejar com ele, pois és ainda moço, e ele homem de guerra desde a sua mocidade."',
   ref:'1 Samuel 17:33'},
  {cam:{x:13,y:3,z:-9},olhar:{x:10,y:1.5,z:-17},
   quem:'DAVI CONTA',
   texto:'"Teu servo apascentava as ovelhas de seu pai; e veio um leão e um urso, e tomou um cordeiro do rebanho. E eu saí após ele, e o feri, e livrei o cordeiro da sua boca."',
   ref:'1 Samuel 17:34-35'}];
 if(fase.tipo==='pedras') return [
  {cam:{x:-6.5,y:3.2,z:-9},olhar:{x:0,y:1,z:Z_RIBEIRO},
   quem:'A PALAVRA',
   texto:'Davi tirou a armadura de Saul, tomou o cajado na mão e escolheu para si cinco pedras lisas do ribeiro, e pôs no alforje de pastor que trazia.',
   ref:'1 Samuel 17:39-40'},
  {cam:{x:7,y:3.4,z:-8},olhar:{x:0,y:0.8,z:Z_RIBEIRO},
   quem:'NARRADOR',
   texto:'Pegue as cinco pedras lisas no ribeiro, uma por uma. Elas vão aparecendo no alforje de Davi.',
   ref:'1 Samuel 17:40'}];
 if(fase.tipo==='vale') return [
  {cam:{x:7.5,y:3.4,z:Z_GOLIAS-11},olhar:{x:E.golias.x,y:3.2,z:E.golias.z},
   quem:'O FILISTEU VEM VINDO',
   texto:'O filisteu vem vindo, e o escudeiro adiante dele. Quando Golias olha e vê Davi, despreza-o, porque era moço, ruivo e de boa aparência.',
   ref:'1 Samuel 17:41-42'},
  {cam:{x:-5,y:3,z:-2},olhar:{x:0,y:1.5,z:10},
   quem:'NARRADOR',
   texto:'Aproxime-se do gigante desviando do escudeiro que guarda a passagem. Davi não vai com espada: vai em nome do Senhor.',
   ref:'1 Samuel 17:45'}];
 return [
  {cam:{x:6,y:3,z:E.golias.z-9},olhar:{x:E.golias.x,y:3.2,z:E.golias.z},
   quem:'DAVI DECLARA',
   texto:'"Hoje mesmo o Senhor te entregará na minha mão... e toda a terra saberá que há Deus em Israel. Porque do Senhor é a batalha."',
   ref:'1 Samuel 17:46-47'},
  {cam:{x:-5,y:2.8,z:1},olhar:{x:0,y:1.5,z:10},
   quem:'NARRADOR',
   texto:'O filisteu se levanta e vem ao encontro de Davi, e Davi se apressa e corre para a linha de batalha. Segure para girar a funda e solte na hora certa!',
   ref:'1 Samuel 17:48'}];
}
function passosCutsceneMeio(){
 return [
  {cam:{x:6,y:3,z:E.golias.z-9},olhar:{x:E.golias.x,y:3.2,z:E.golias.z},
   quem:'GOLIAS',texto:'"Vem a mim, e darei a tua carne às aves do céu e às bestas do campo."',
   ref:'1 Samuel 17:44'},
  {cam:{x:E.x-4.5,y:2.6,z:E.z-5},olhar:{x:E.x,y:1.5,z:E.z},
   quem:'DAVI RESPONDE',
   texto:'"Tu vens a mim com espada, e com lança, e com escudo; porém eu venho a ti em nome do Senhor dos Exércitos, o Deus dos exércitos de Israel, a quem tens afrontado."',
   ref:'1 Samuel 17:45'}];
}
// Voz do aparelho lendo a fala do balao, se houver e o alarido
// estiver ligado. Cuidados para nao cortar/repetir/trocar a fala:
// - limpa reticencias/travessao/referencia entre parenteses;
// - quebra em frases curtas enfileiradas (fala longa numa utterance
//   so e cortada no meio por alguns navegadores);
// - cancela a fala anterior e espera um instante antes de falar
//   (cancel+speak no mesmo instante derruba a fala nova no Android);
// - um token invalida falas velhas: avancar/pular/fechar nao deixa
//   a fala anterior voltar nem comecar atrasada;
// - prefere voz pt-BR (a primeira voz pt da lista pode ser pt-PT);
// - parar so cancela se quem esta falando e este jogo (nao corta
//   uma leitura comecada fora dele).
// Narrador dos jogos: interruptor no pause, lembrado no aparelho.
// Desligado, a voz cala mas o texto continua no balao.
function narradorLigado(){
 try{ return localStorage.getItem('rc_narrador_jogos')!=='0'; }
 catch(e){ return true; }
}
function botaoNarrador(){
 var b=el('button','',''); b.type='button';
 b.style.cssText='width:100%;border:0;border-radius:12px;padding:13px 16px;'+
  'font-size:15.5px;font-weight:bold;cursor:pointer;color:#123a5c;'+
  'background:#e8f2fb;margin-top:12px';
 function rotulo(){
  b.textContent=narradorLigado()
   ?'🔊 Narrador: ligado (toque para desligar)'
   :'🔇 Narrador: desligado (o texto continua no balão)';
 }
 rotulo();
 b.onclick=function(){
  try{ localStorage.setItem('rc_narrador_jogos',narradorLigado()?'0':'1'); }
  catch(e){}
  if(!narradorLigado()) pararVozCutscene();
  rotulo();
 };
 return b;
}
var vozTokenCutscene=0, vozAtivaCutscene=false;
// A lista de vozes do aparelho costuma vir vazia na primeira chamada
// (e a fala sai na voz padrao, robotica/estrangeira). Aquecer cedo e,
// se ainda nao houver voz pt, esperar o voiceschanged um instante
// antes de falar — sem atrasar a cutscene nem repetir a fala.
function aquecerVozes(){
 try{
  if(!('speechSynthesis' in window)) return;
  window.speechSynthesis.getVoices();
  if(window.speechSynthesis.addEventListener)
   window.speechSynthesis.addEventListener('voiceschanged',
    function(){}, {once:true});
 }catch(e){}
}
function melhorVozPt(){
 var vozes=[];
 try{ vozes=window.speechSynthesis.getVoices()||[]; }catch(e){}
 var voz=null,pontos=-1;
 for(var i=0;i<vozes.length;i++){
  if(!/^pt/i.test(vozes[i].lang||'')) continue;
  var nome=vozes[i].name||'';
  var p=/^pt[-_]BR$/i.test(vozes[i].lang||'')?4:0;
  // vozes naturais/neural do aparelho soam muito melhor
  if(/natural|neural|online|premium|enhanced/i.test(nome)) p+=4;
  if(/google|microsoft/i.test(nome)) p+=3;
  if(/francisca|ant[oô]nio|luciana|daniel|maria|felipe|fernanda/i
     .test(nome)) p+=2;
  // vozes compactas/antigas sao as roboticas
  if(/compact|espeak|festival|robot/i.test(nome)) p-=5;
  if(p>pontos){ pontos=p; voz=vozes[i]; }
 }
 return voz;
}

// ===== Voz de homem gravada nas cutscenes (pedido do David) =====
// Narrador = amostra 3 (grave ressonante); Davi/personagens =
// amostra 1 (grave e calma), tom ajustado na reproducao. LEVE:
// mp3 mono 24 kbps (~25 KB/fala) em arquivos por grupo de fases
// (vozes-*.js, base64 porque a publicacao aceita so texto); so o
// arquivo da fala atual entra na memoria e o anterior e liberado.
// Nada baixa ao abrir o jogo. Se o audio falhar, cai para a voz
// do aparelho (falarCutsceneAparelho). Narrador/alarido desligado
// = silencio, texto continua no balao.
var VOZES_GRAVADAS={"E Davi meteu a mão no alforje, e tomou dali uma pedra, e com a funda lha atirou, e feriu o filisteu na testa. e a pedra se lhe cravou na testa, e caiu com o rosto em terra.":["vozes-golias-2","golias-1",1],"Vendo os filisteus que o seu valente estava morto, fugiram. E os homens de Israel gritaram e os perseguiram. Samuel, do monte, ergue as mãos: a batalha era do Senhor.":["vozes-golias-2","golias-2",1],"Toma um efa deste grão tostado e estes dez pães, e corre a levá-los a teus irmãos. e estes dez queijos, ao capitão de mil. E vê como estão teus irmãos.":["vozes-golias-1","golias-3",1],"Davi se levanta de madrugada, deixa as ovelhas com um guarda e chega ao acampamento de Israel, no vale de Elá. Leve a comida aos irmãos e os queijos ao capitão.":["vozes-golias-1","golias-4",1],"Escolhei dentre vós um homem que desça contra mim. Hoje desafio as tropas de Israel! Dai-me um homem, para que ambos pelejemos.":["vozes-golias-1","golias-5",0.92],"Ouvindo as palavras do filisteu, Saul e todo o Israel se espantam e temem muito. Mas Davi ouve o desafio e pergunta aos soldados o que farão ao homem que ferir este filisteu.":["vozes-golias-1","golias-6",1],"Tu não poderás ir contra este filisteu para pelejar com ele, pois és ainda moço, e ele homem de guerra desde a sua mocidade.":["vozes-golias-1","golias-7",0.92],"Teu servo apascentava as ovelhas de seu pai. e veio um leão e um urso, e tomou um cordeiro do rebanho. E eu saí após ele, e o feri, e livrei o cordeiro da sua boca.":["vozes-golias-1","golias-8",1],"Davi tirou a armadura de Saul, tomou o cajado na mão e escolheu para si cinco pedras lisas do ribeiro, e pôs no alforje de pastor que trazia.":["vozes-golias-2","golias-9",1],"Pegue as cinco pedras lisas no ribeiro, uma por uma. Elas vão aparecendo no alforje de Davi.":["vozes-golias-2","golias-10",1],"O filisteu vem vindo, e o escudeiro adiante dele. Quando Golias olha e vê Davi, despreza-o, porque era moço, ruivo e de boa aparência.":["vozes-golias-2","golias-11",1],"Aproxime-se do gigante desviando do escudeiro que guarda a passagem. Davi não vai com espada: vai em nome do Senhor.":["vozes-golias-2","golias-12",1],"Hoje mesmo o Senhor te entregará na minha mão. e toda a terra saberá que há Deus em Israel. Porque do Senhor é a batalha.":["vozes-golias-2","golias-13",1],"O filisteu se levanta e vem ao encontro de Davi, e Davi se apressa e corre para a linha de batalha. Segure para girar a funda e solte na hora certa!":["vozes-golias-2","golias-14",1],"Vem a mim, e darei a tua carne às aves do céu e às bestas do campo.":["vozes-golias-2","golias-15",0.92],"Tu vens a mim com espada, e com lança, e com escudo. porém eu venho a ti em nome do Senhor dos Exércitos, o Deus dos exércitos de Israel, a quem tens afrontado.":["vozes-golias-2","golias-16",1]};
var audioGravado=null, arquivoVozAtual=null, carregandoVoz=null;
function limparTextoVoz(texto){
 return String(texto||'')
  .replace(/\s*\([^)]*\)\s*$/,'')
  .replace(/["\u201c\u201d\u00ab\u00bb]/g,'')
  .replace(/\ud83d\udc40\s*/g,'')
  .replace(/\.\.\./g,'. ').replace(/\u2026/g,'. ')
  .replace(/\s*[\u2014\u2013]\s*/g,', ')
  .replace(/;/g,'.')
  .replace(/\s+/g,' ').trim();
}
function liberarVozesGravadas(manterArquivo){
 if(!window.VOZES_CUTSCENE) return;
 Object.keys(window.VOZES_CUTSCENE).forEach(function(k){
  var entrada=null;
  for(var t in VOZES_GRAVADAS)
   if(VOZES_GRAVADAS[t][1]===k) entrada=VOZES_GRAVADAS[t];
  if(!entrada||entrada[0]!==manterArquivo)
   delete window.VOZES_CUTSCENE[k];
 });
 if(arquivoVozAtual!==manterArquivo) arquivoVozAtual=null;
}
function pararAudioGravado(){
 if(audioGravado){
  try{ audioGravado.pause(); audioGravado.removeAttribute('src');
   audioGravado.load(); }catch(e){}
  audioGravado=null;
 }
}
function carregarArquivoVoz(arquivo){
 if(arquivoVozAtual===arquivo&&window.VOZES_CUTSCENE)
  return Promise.resolve(true);
 if(carregandoVoz&&carregandoVoz.arquivo===arquivo)
  return carregandoVoz.promessa;
 liberarVozesGravadas(arquivo); // grupo anterior sai da memoria
 var promessa=new Promise(function(resolve){
  var sc=document.createElement('script');
  sc.src=arquivo+'.js?v='+(window.VERSAO_ARQUIVOS_JOGOS||137);
  sc.onload=function(){ arquivoVozAtual=arquivo; resolve(true); };
  sc.onerror=function(){ resolve(false); };
  document.head.appendChild(sc);
 }).then(function(ok){
  if(carregandoVoz&&carregandoVoz.arquivo===arquivo) carregandoVoz=null;
  return ok;
 });
 carregandoVoz={arquivo:arquivo,promessa:promessa};
 return promessa;
}
function falarCutscene(texto,quem){
 try{
  if(!texto) return;
  if(typeof alaridoLigado==='function'&&!alaridoLigado()) return;
  if(!narradorLigado()) return;
  var limpo=limparTextoVoz(texto);
  var entrada=VOZES_GRAVADAS[limpo];
  if(!entrada||typeof Audio==='undefined'){
   falarCutsceneAparelho(texto,quem); return;
  }
  pararVozCutscene(); // para fala anterior (audio e aparelho)
  var meuToken=++vozTokenCutscene;
  vozAtivaCutscene=true;
  var comecou=false, caiu=false;
  var espera=setTimeout(function(){ reserva(); },8000);
  function reserva(){
   if(caiu||comecou||meuToken!==vozTokenCutscene) return;
   caiu=true; clearTimeout(espera); pararAudioGravado();
   vozAtivaCutscene=false;
   falarCutsceneAparelho(texto,quem);
  }
  carregarArquivoVoz(entrada[0]).then(function(ok){
   if(meuToken!==vozTokenCutscene){ clearTimeout(espera); return; }
   var b64=ok&&window.VOZES_CUTSCENE&&window.VOZES_CUTSCENE[entrada[1]];
   if(!b64){ reserva(); return; }
   try{
    var bin=atob(b64), bytes=new Uint8Array(bin.length);
    for(var i=0;i<bin.length;i++) bytes[i]=bin.charCodeAt(i);
    var url=URL.createObjectURL(new Blob([bytes],{type:'audio/mpeg'}));
    var audio=new Audio(url);
    audioGravado=audio;
    audio.playbackRate=entrada[2]||1;
    try{ audio.preservesPitch=false; }catch(e){}
    audio.addEventListener('playing',function(){
     comecou=true; clearTimeout(espera); });
    audio.addEventListener('ended',function(){
     clearTimeout(espera);
     try{ URL.revokeObjectURL(url); }catch(e){}
     if(audioGravado===audio) audioGravado=null;
     if(meuToken===vozTokenCutscene) vozAtivaCutscene=false;
    });
    audio.addEventListener('error',function(){
     try{ URL.revokeObjectURL(url); }catch(e){}
     reserva();
    });
    var p=audio.play();
    if(p&&p.catch) p.catch(function(){ if(!comecou) reserva(); });
   }catch(e){ reserva(); }
  });
 }catch(e){ try{ falarCutsceneAparelho(texto,quem); }catch(e2){} }
}
function falarCutsceneAparelho(texto,quem){
 try{
  if(!('speechSynthesis' in window)||!texto) return;
  if(typeof alaridoLigado==='function'&&!alaridoLigado()) return;
  if(!narradorLigado()) return; // texto continua no balao
  var limpo=String(texto)
   .replace(/\s*\([^)]*\)\s*$/,'')
   .replace(/["“”«»*_#]/g,'')
   .replace(/\.\.\./g,'. ')
   .replace(/\s*[\u2014\u2013]\s*/g,', ')
   .replace(/\s+/g,' ').trim();
  if(!limpo) return;
  var frases=limpo.match(/[^.!?;]+[.!?;]*/g)||[limpo];
  var partes=[];
  frases.forEach(function(frase){
   frase=frase.trim();
   while(frase.length>90){
    var corte=frase.lastIndexOf(',',90);
    if(corte<35) corte=frase.lastIndexOf(' ',90);
    if(corte<35) corte=90;
    partes.push(frase.slice(0,corte+1).trim());
    frase=frase.slice(corte+1).trim();
   }
   if(frase) partes.push(frase);
  });
  var meuToken=++vozTokenCutscene;
  vozAtivaCutscene=true;
  window.speechSynthesis.cancel();
  var tentativas=0;
  function falarAgora(){
   if(meuToken!==vozTokenCutscene) return; // avancou/pulou: nao fala
   var voz=melhorVozPt();
   if(!voz&&tentativas<8){
    // vozes ainda carregando: espera um pouco em vez de falar feio
    tentativas++;
    setTimeout(falarAgora,90);
    return;
   }
   try{
    if(window.speechSynthesis.paused) window.speechSynthesis.resume();
    partes.forEach(function(parte,indice){
     var u=new SpeechSynthesisUtterance(parte);
     u.lang=(voz&&/^pt/i.test(voz.lang||''))?voz.lang:'pt-BR';
     u.rate=0.9; u.pitch=0.94; u.volume=1; // narrador voz suave (matriz)
     if(voz) u.voice=voz;
     if(indice===partes.length-1){
      u.onend=u.onerror=function(){
       if(meuToken===vozTokenCutscene) vozAtivaCutscene=false;
      };
     }
     window.speechSynthesis.speak(u);
    });
   }catch(e){ if(meuToken===vozTokenCutscene) vozAtivaCutscene=false; }
  }
  // cancel+speak no mesmo instante derruba a fala nova no Android
  setTimeout(falarAgora,70);
 }catch(e){}
}
function pararVozCutscene(){
 vozTokenCutscene++;
 pararAudioGravado();
 if(!vozAtivaCutscene) return;
 vozAtivaCutscene=false;
 try{
  if('speechSynthesis' in window) window.speechSynthesis.cancel();
 }catch(e){}
}
function iniciarCutscene(passos,aoTerminar,origem){
 E.cutscene={passos:passos,indice:0,tempo:0,aoTerminar:aoTerminar,
  origem:origem||'intro',
  deCam:E.camera?E.camera.position.clone():null};
 definirModo('cutscene');
 mostrarPassoCutscene();
}
function mostrarPassoCutscene(){
 var c=E.cutscene;
 if(!c) return;
 var passo=c.passos[c.indice];
 c.tempo=0;
 c.deCam=E.camera?E.camera.position.clone():null;
 var quem=document.getElementById('jg-cut-quem');
 var texto=document.getElementById('jg-cut-texto');
 var ref=document.getElementById('jg-cut-ref');
 var continuar=document.getElementById('jg-cut-continuar');
 if(quem) quem.textContent=passo.quem;
 if(texto){ texto.textContent=passo.texto; texto.scrollTop=0; }
 if(ref) ref.textContent='Está escrito em '+passo.ref;
 if(continuar) continuar.textContent=
  c.indice>=c.passos.length-1?'Continuar ▸':'Continuar ▸';
 falarCutscene(passo.texto,passo.quem);
}
function avancarCutscene(){
 var c=E.cutscene;
 if(!c) return;
 var agora=Date.now();
 if(agora-(c.ultimoAvanco||0)<350) return; // toque duplo nao pula fala
 c.ultimoAvanco=agora;
 if(c.indice>=c.passos.length-1){ terminarCutscene(false); return; }
 c.indice++;
 mostrarPassoCutscene();
}
function terminarCutscene(pulou){
 var c=E.cutscene;
 E.cutscene=null;
 pararVozCutscene();
 if(pulou&&E.samuel.chegou<1){ // Samuel termina de chegar mesmo pulando
  E.samuel.chegou=1; E.samuel.x=SAMUEL_X-0.4; E.samuel.z=SAMUEL_Z+0.4;
 }
 if(c&&c.aoTerminar) c.aoTerminar();
}
function atualizarCutscene(dt){
 var c=E.cutscene;
 if(!c||!E.camera) return;
 c.tempo+=dt;
 var passo=c.passos[c.indice];
 var t=clamp(c.tempo/2.4,0,1);
 var suave=t*t*(3-2*t);
 if(c.deCam){
  E.camera.position.set(
   c.deCam.x+(passo.cam.x-c.deCam.x)*suave,
   c.deCam.y+(passo.cam.y-c.deCam.y)*suave+Math.sin(E.tempo*0.5)*0.12,
   c.deCam.z+(passo.cam.z-c.deCam.z)*suave);
 }
 E.camera.lookAt(passo.olhar.x,passo.olhar.y,passo.olhar.z);
 if(passo.acao==='samuel-chega'&&E.samuel.chegou<1){
  // Samuel sobe o monte andando ate a fogueira
  E.samuel.chegou=clamp(E.samuel.chegou+dt/4.2,0,1);
  var s=E.samuel.chegou;
  E.samuel.x=(SAMUEL_X-5.5)+((SAMUEL_X-0.4)-(SAMUEL_X-5.5))*s;
  E.samuel.z=(SAMUEL_Z-3.5)+((SAMUEL_Z+0.4)-(SAMUEL_Z-3.5))*s;
 }
}

// ===== Paineis (intro, vitoria, final, pausa, aviso, erro) =====
function caixaPainel(){
 E.painel.innerHTML='';
 var caixa=el('div','jg-caixa');
 E.painel.appendChild(caixa);
 return caixa;
}
function linhaBotoes(caixa,botoes){
 var linha=el('div','jg-linha-botoes');
 botoes.forEach(function(b){
  var btn=el('button',b.classe||'jg-azul',b.texto);
  btn.type='button';
  btn.onclick=b.fn;
  linha.appendChild(btn);
 });
 caixa.appendChild(linha);
 return linha;
}
function botaoAviso(voltarFn){
 return {texto:'Avise o criador',classe:'jg-vermelho',
  fn:function(){ abrirAvisoCriador(voltarFn); }};
}
function caixaVersiculo(caixa,ref){
 var versoBox=el('div','jg-verso');
 versoBox.appendChild(el('p','ref','Está escrito em '+ref));
 var corpo=el('div','','Carregando o versículo…');
 versoBox.appendChild(corpo);
 caixa.appendChild(versoBox);
 mostrarVersiculo(ref,corpo);
}
function mostrarPainelSimples(titulo,texto,botoes){
 definirModo('painel');
 var caixa=caixaPainel();
 caixa.appendChild(el('h3','',titulo));
 caixa.appendChild(el('p','jg-historia',texto));
 if(botoes&&botoes.length) linhaBotoes(caixa,botoes);
}
function mostrarErro(titulo,texto){
 mostrarPainelSimples(titulo,texto,
  [{texto:'Voltar',classe:'jg-azul',fn:function(){ fecharInterno(true); }}]);
}
function mostrarIntro(){
 var fase=FASES[E.fase];
 definirModo('intro');
 var caixa=caixaPainel();
 // Fase apresenta 1x na frente (David): nome + texto biblico + Continuar.
 caixa.appendChild(el('h3','',fase.titulo));
 caixa.appendChild(el('p','jg-historia',fase.historia));
 var falaBox=el('div','jg-fala-painel');
 falaBox.appendChild(el('p','',fase.fala));
 falaBox.appendChild(el('p','ref','Está escrito em '+fase.falaRef));
 caixa.appendChild(falaBox);
 linhaBotoes(caixa,[
  {texto:'Continuar',classe:'jg-azul',fn:function(){ definirModo('jogando'); }}
 ]);
}
function completarFase(){
 // Fecha a fase atual (objetivos, pedras, vale ou gigante caido) e
 // mostra a vitoria dela, salvando o progresso. Uma vez so por fase.
 if(!E||E.completando) return;
 E.completando=true;
 mostrarVitoria();
}
function mostrarVitoria(){
 // Mesma regra de progresso dos outros jogos do Davi: completar a fase
 // avanca faseMaxima (ultima fase soma concluiu e faseMaxima fica no
 // ultimo indice). As tentativas ja somaram a cada pedra atirada.
 var fase=FASES[E.fase];
 var ultima=E.fase>=FASES.length-1;
 var p=obterProgresso();
 E.ultimoGanhoPonto=1; // ganhar de novo conta de novo
 if(ultima){ p.concluiu=(p.concluiu||0)+1; p.faseMaxima=FASES.length-1; }
 else p.faseMaxima=Math.max(p.faseMaxima||0,E.fase+1);
 p.pontos=(p.pontos||0)+1;
 p=salvarProgresso(p);
 marcarFaseCompletaSnapshot();
 if(ultima){
  mostrarFinal(p);
  if(E.callbacks.aoConcluir){
   try{ E.callbacks.aoConcluir(JOGO_ID,p); }catch(e){}
  }
  return;
 }
 definirModo('vitoria');
 var caixa=caixaPainel();
 caixa.appendChild(el('h3','',fase.vitoriaTitulo));
 caixa.appendChild(el('p','jg-historia',fase.vitoriaTexto));
 caixaVersiculo(caixa,fase.vitoriaRef);
 caixa.appendChild(el('p','jg-ref',
  '+1 ponto · '+
  '⭐ '+(p.pontos||0)+' pontos · fase '+(E.fase+2)+' de '+
  FASES.length+' liberada.'));
 linhaBotoes(caixa,[
  {texto:'Próxima fase',classe:'jg-azul',
   fn:function(){ montarFase(E.fase+1); }},
  botaoAviso(function(){ mostrarVitoriaDeNovo(p); }),
  {texto:'Voltar aos jogos',classe:'jg-preto',
   fn:function(){ fecharInterno(true); }}
 ]);
}
// Voltar do "Avise o criador" para a vitoria SEM salvar/concluir de novo.
function mostrarVitoriaDeNovo(p){
 var fase=FASES[E.fase];
 definirModo('vitoria');
 var caixa=caixaPainel();
 caixa.appendChild(el('h3','',fase.vitoriaTitulo));
 caixa.appendChild(el('p','jg-historia',fase.vitoriaTexto));
 caixaVersiculo(caixa,fase.vitoriaRef);
 linhaBotoes(caixa,[
  {texto:'Próxima fase',classe:'jg-azul',
   fn:function(){ montarFase(E.fase+1); }},
  botaoAviso(function(){ mostrarVitoriaDeNovo(p); }),
  {texto:'Voltar aos jogos',classe:'jg-preto',
   fn:function(){ fecharInterno(true); }}
 ]);
}
function mostrarFinal(p){
 p=p||obterProgresso();
 limparSnapshotSeDesteJogo(); // jogo completo: nada para continuar
 definirModo('final');
 var caixa=caixaPainel();
 caixa.appendChild(el('h3','',FINAL_TITULO));
 caixa.appendChild(el('p','jg-historia',FINAL_TEXTO));
 caixaVersiculo(caixa,FINAL_REF);
 caixa.appendChild(el('p','jg-ref',
  'Progresso salvo no seu perfil: '+(p.concluiu||1)+' vitória(s) · ⭐ '+
  (p.pontos||0)+' pontos · '+(p.tentativas||0)+' pedras atiradas.'));
 linhaBotoes(caixa,[
  {texto:'Jogar de novo',classe:'jg-azul',fn:function(){ montarFase(0); }},
  botaoAviso(function(){ mostrarFinal(p); }),
  {texto:'Voltar aos jogos',classe:'jg-preto',fn:function(){ fecharInterno(true); }}
 ]);
}

// Botao de louvor padrao (mesmo dos outros jogos): pausa/retoma o
// louvor do YouTube/pasta sem sair do jogo e sem puxar de aba.
function botaoLouvorPause(classe,reabrir){
 var estado=null;
 try{ estado=window.RC_MIDIA?window.RC_MIDIA.estadoAtual():null; }catch(e){}
 return {texto:estado&&estado.tocando?'⏸️ Pausar o louvor':'🎵 Retomar o louvor',
  classe:classe,fn:function(){
   try{ if(window.RC_MIDIA) window.RC_MIDIA.alternarPausa(); }catch(e){}
   if(reabrir) reabrir();
  }};
}
function abrirPause(voltou){
 var fase=FASES[E.fase];
 E.girando=false; // pausar no meio do giro cancela o arremesso
 definirModo('pausa');
 var caixa=caixaPainel();
 caixa.appendChild(el('h3','',voltou?'Você voltou! ⏸':'Pausado'));
 caixa.appendChild(el('p','jg-ref',fase.titulo+' · '+fase.ref));
 if(voltou) caixa.appendChild(el('p','jg-historia',
  'Continuando exatamente de onde você parou. '+
  'Toque em Continuar quando estiver pronto.'));
 caixa.appendChild(botaoNarrador());
 linhaBotoes(caixa,[
  {texto:'Continuar',classe:'jg-azul',fn:continuarDoPause},
  {texto:'Salvar',classe:'jg-amarelo',fn:function(){
    // guarda a fase atual como ponto de continuacao (o merge por maximo
    // do index nunca deixa o progresso voltar para tras)
    var p=obterProgresso();
    p.faseMaxima=Math.max(p.faseMaxima||0,E.fase);
    salvarProgresso(p);
    salvarSnapshot();
    mostrarPainelSimples('Progresso salvo ✓',
     'Sua jornada está guardada na sua conta: você continua da '+
     fase.titulo.toLowerCase()+'.',
     [{texto:'Continuar',classe:'jg-azul',
       fn:function(){ definirModo('jogando'); }}]);
 linhaBotoes(caixa,[botaoLouvorPause('jg-azul',function(){ abrirPause(voltou); })]);
   }},
  botaoAviso(abrirPause),
  {texto:'Sair',classe:'jg-preto',fn:function(){ fecharInterno(true); }}
 ]);
}
// Mesmo padrao do abrirAvisoCriador/enviarAvisoCriador do jogo-davi.js.
function abrirAvisoCriador(voltarFn){
 var fase=FASES[E.fase];
 definirModo('aviso');
 var caixa=caixaPainel();
 caixa.appendChild(el('h3','','Avise o criador'));
 caixa.appendChild(el('p','jg-ref',
  'Fase: '+TITULO+' — '+fase.titulo+' ('+fase.ref+')'));
 caixa.appendChild(el('p','',
  'Encontrou um problema nesta fase? Escreva aqui que o criador do jogo recebe.'));
 var texto=document.createElement('textarea');
 texto.id='jg-aviso-texto'; texto.rows=4;
 texto.placeholder='Digite o problema aqui...';
 caixa.appendChild(texto);
 var linha=el('div','jg-linha-botoes');
 var enviar=el('button','jg-vermelho','Enviar aviso'); enviar.type='button';
 enviar.onclick=function(){
  var msg=texto.value.trim();
  if(!msg){ texto.focus(); return; }
  enviar.disabled=true; enviar.textContent='Enviando...';
  enviarAvisoCriador(msg,function(ok){
   mostrarPainelSimples(ok?'Aviso enviado ✓':'Aviso guardado',
    ok?'Obrigado! O criador vai ver o problema nesta fase.'
      :'Sem conexão com o banco agora: o aviso ficou guardado neste aparelho e sobe depois.',
    [{texto:'Continuar',classe:'jg-azul',fn:voltarFn}]);
  });
 };
 var voltar=el('button','jg-azul','Voltar'); voltar.type='button';
 voltar.onclick=voltarFn;
 linha.append(enviar,voltar);
 caixa.appendChild(linha);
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
 var conta=(typeof contaAtual==='function')?contaAtual():null;
 var registro={fase:TITULO+' — '+fase.titulo,referencia:fase.ref,
  mensagem:msg,usuario:conta?(conta.usuario||conta.nome||''):'',
  criado_em:new Date().toISOString()};
 try{
  var fila=JSON.parse(localStorage.getItem('rc_avisos_criador')||'[]');
  fila.push(registro);
  localStorage.setItem('rc_avisos_criador',JSON.stringify(fila));
 }catch(e){}
 if(typeof MODO_NUVEM!=='undefined'&&MODO_NUVEM&&
    typeof sb!=='undefined'&&sb&&conta){
  sb.from('avisos_criador').insert({usuario_id:conta.id,fase:registro.fase,
   referencia:registro.referencia,mensagem:msg})
   .then(function(resp){ cb(!resp.error); },function(){ cb(false); });
 }else cb(false);
}

// ===== Saida com dispose completo =====
function fecharInterno(avisarSaida){
 if(!E) return;
 if(avisarSaida) limparSnapshotSeDesteJogo(); // sair de proposito
 var sessao=E;
 E=null;
 sessao.rodando=false;
 pararVozCutscene(); liberarVozesGravadas(null);
 cancelAnimationFrame(sessao.raf);
 clearTimeout(sessao.timerHud);
 clearTimeout(sessao.timerFala);
 sessao.timers.forEach(function(t){ clearTimeout(t); });
 sessao.ouvintes.forEach(function(o){
  o[0].removeEventListener(o[1],o[2],o[3]);
 });
 if(sessao.scene) disporObjeto(sessao.scene);
 if(sessao.renderer){
  try{ sessao.renderer.dispose(); }catch(e){}
  try{
   if(sessao.renderer.forceContextLoss) sessao.renderer.forceContextLoss();
  }catch(e){}
  if(sessao.renderer.domElement&&sessao.renderer.domElement.parentNode)
   sessao.renderer.domElement.parentNode.removeChild(sessao.renderer.domElement);
 }
 try{ if(document.fullscreenElement) document.exitFullscreen(); }catch(e){}
 try{
  if(screen.orientation&&screen.orientation.unlock) screen.orientation.unlock();
 }catch(e){}
 if(sessao.tela&&sessao.tela.parentNode)
  sessao.tela.parentNode.removeChild(sessao.tela);
 if(avisarSaida&&sessao.callbacks.aoSair){
  try{ sessao.callbacks.aoSair(); }catch(e){}
 }
}

window.iniciarJogoGolias=iniciarJogoGolias;
window.fecharJogoGolias=function(){ fecharInterno(false); };
window.JOGO_GOLIAS_DADOS={id:JOGO_ID,titulo:TITULO,descricao:DESCRICAO,
 finalTitulo:FINAL_TITULO,finalTexto:FINAL_TEXTO,finalRef:FINAL_REF,
 fases:FASES.map(function(f){
  return {titulo:f.titulo,historia:f.historia,ref:f.ref,versiculo:f.ref};
 }),
 iniciar:iniciarJogoGolias,
 fechar:function(){ fecharInterno(false); },
 estado:function(){ return E; }};
})();
