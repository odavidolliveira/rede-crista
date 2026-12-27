// ===== De dois em dois (3D, Three.js) =====
// Jogo da arca de Noe (Genesis 6-9): a arca ja esta pronta, de madeira,
// e os animais vem de dois em dois. Sozinho ou com ate 4 jogadores numa
// sala por codigo (Supabase Realtime, canal publico, sem SQL), a familia
// de Noe leva cada animal ate a rampa antes de a chuva chegar. Mesmo
// padrao visual/estrutural de jogo-golias.js/jogo-davi.js: Three.js r128
// da cdnjs carregado sob demanda, low-poly, joystick no celular, camera
// 360 arrastando na metade direita, correr/pular, WASD/setas + espaco +
// Shift + E no PC, tela deitada, dispose completo ao sair.
//
// Quantidade de animais (definida pelo David): 7 por jogador —
// 1 jogador = 7 animais, 2 = 14, 3 = 21, 4 = 28. Eles vem em casais
// de dois em dois; com 7 (numero impar) sao 3 casais e mais um animal,
// e o total da fase e sempre exato: 7, 14, 21 ou 28 conforme quantos
// jogadores estao na sala quando a fase comeca (sozinho, sempre 7).
//
// API (quem chama e o index.html, igual ao iniciarJogoGolias):
//   window.iniciarJogoArca(container, callbacks)
//     container: elemento (ou id dele) onde a tela do jogo entra
//     callbacks (todos opcionais; sem eles usa os globais do index.html):
//       faseInicial: numero da fase (0..2). Sem ele: continua do
//         progresso (concluiu>0 comeca da fase 1; senao faseMaxima).
//       obterProgresso(id) -> {faseMaxima, concluiu, tentativas, pontos}
//       salvarProgresso(id, progresso)  // id 'arca'; o merge por maximo
//         continua sendo do salvarDadosDesafio no index.html
//       mostrarVersiculo(ref, elemento) // ex.: mostrarVersoDesafio
//       avisarCriador(info) -> bool/Promise<bool> // info: {jogoId,
//         jogoTitulo, faseIndice, faseTitulo, referencia, mensagem}
//         Sem ele: mesmo padrao do jogo-davi.js (fila local
//         'rc_avisos_criador' + tabela avisos_criador no Supabase).
//       aoSair()     // chamado ao sair/voltar
//       aoConcluir(id, progresso) // ao terminar a ultima fase
//       obterSupabase() -> cliente supabase-js ja criado (ou null).
//         Sem ele, tenta o global sb do index.html. Sem cliente, o jogo
//         avisa e deixa jogar sozinho (multiplayer precisa de internet
//         e de conta na Rede).
//       obterUsuario() -> {id, nome, usuario} ou null. Sem ele, tenta o
//         global contaAtual() do index.html.
//       restaurarEstado: o snapshot guardado (ou so o estado dele) para
//         continuar exatamente onde estava, abrindo pausado. Se a
//         partida era numa sala multiplayer, restaura sozinho com o
//         que ja tinha (animais entregues/carregando/posicao/tempo).
//   Continuar de onde parou: snapshot em localStorage na chave
//   'rc_jogo_em_andamento' = {jogo:'arca', fase, estado, salvoEm},
//   salvo a cada ~2s jogando e ao esconder/fechar a pagina. Sair pelo
//   botao Sair limpa o snapshot; completar a fase guarda a proxima
//   fase com estado:null; completar o jogo limpa. Intro/vitoria/final
//   sao faixa pequena no topo (cena limpa, Continuar pequeno).
//   Retorna {fechar:function(){}, estado:function(){}} ou null se o
//   container nao existir. window.fecharJogoArca() fecha sem aoSair.
//   window.JOGO_ARCA_DADOS expoe id/titulo/descricao/fases para o card.
// Progresso (id 'arca', so os 4 campos que o merge guarda): faseMaxima e
// o indice da PROXIMA fase; terminar a ultima fase soma concluiu e
// faseMaxima fica no ultimo indice; tentativas soma 1 quando o tempo
// acaba antes de todos os animais entrarem (painel gentil, tentar de
// novo — sem violencia). Se o Three.js nao baixar ou o WebGL falhar,
// mostra mensagem com Voltar (nunca quebra a pagina nem apaga progresso).
//
// Multiplayer: sala por codigo curto (5 letras/numeros). O anfitriao
// (host) e a autoridade: gera a semente e as posicoes dos animais,
// transmite o inicio, o tempo e as posicoes dos animais livres; todos
// transmitem a propria posicao/personagem/carregando a cada ~120ms e os
// eventos de pegar/entregar (primeiro que pega fica com o animal; o
// entregue some para todos e conta no contador compartilhado). Quem
// entra depois que a fase comecou recebe o estado atual do anfitriao e
// entra na fase. Se o anfitriao sair no meio, quem ficou assume a sala.
// Voz entre jogadores: botao de microfone (HUD, lobby e dentro do
// pause) com permissao do navegador; WebRTC par a par, sinalizacao
// pelo mesmo canal Realtime e STUN publico (sem TURN: algumas redes
// podem bloquear a voz, o jogo continua normal).
(function(){
'use strict';

var JOGO_ID='arca';
var TITULO='De dois em dois';
var DESCRICAO='A arca de madeira está pronta e os animais vêm de dois em dois. Escolha quem da família de Noé você vai ser, pegue cada animal com carinho — os pequenos no colo, os grandes puxando pela corda — e leve todos para dentro da arca antes de a chuva chegar. Dá para jogar sozinho ou com até 4 pessoas numa sala por código: são 7 animais por jogador.';
var FINAL_TITULO='Todos dentro da arca!';
var FINAL_TEXTO='Entraram de dois em dois, como Deus tinha ordenado a Noé — e o Senhor fechou a porta. Depois da chuva, Deus pôs o arco nas nuvens como sinal da sua aliança com a terra.';
var FINAL_REF='Gênesis 9:13';

// 3 fases: a mesma historia de Genesis 6-7, com desafio crescente.
// O total de animais NAO muda por fase: e 7 por jogador em todas.
// O que aperta e o tempo, a distancia dos animais e o susto deles.
var FASES=[
 {titulo:'Fase 1 — Os animais vêm',ref:'Gênesis 6:19-20',
  historia:'Deus disse a Noé para fazer uma arca de madeira e pôr nela de tudo o que vive: "De tudo o que vive, de toda a carne, dois de cada espécie meterás na arca". A arca já está pronta, grande e de madeira, esperando no campo. Os animais vêm vindo de dois em dois — leve cada um até a rampa, com calma: o céu ainda está claro e há tempo de sobra.',
  tempo:240,raioMin:9,raioMax:25,velAnimal:0.55,fuga:0,chuvaEm:0.12},
 {titulo:'Fase 2 — Dois em dois',ref:'Gênesis 7:8-9',
  historia:'"Dos animais limpos, e dos animais que não são limpos, e das aves, e de todo o réptil sobre a terra, entraram de dois em dois para Noé na arca, macho e fêmea, como Deus ordenara a Noé." Agora os animais estão mais espalhados pelo campo e as nuvens começam a se juntar. Não deixe nenhum casal para trás!',
  tempo:210,raioMin:11,raioMax:31,velAnimal:0.75,fuga:2.2,chuvaEm:0.18},
 {titulo:'Fase 3 — A chuva vem',ref:'Gênesis 7:11-12',
  historia:'"No ano seiscentos da vida de Noé, no segundo mês, aos dezessete dias do mês, naquele mesmo dia romperam-se todas as fontes do grande abismo, e as janelas dos céus se abriram. E houve chuva sobre a terra quarenta dias e quarenta noites." O vento aperta, as nuvens escurecem e a chuva está chegando: corra com cuidado, porque animal assustado foge de quem corre perto dele. Todos para dentro antes de a chuva cair!',
  tempo:180,raioMin:12,raioMax:37,velAnimal:0.95,fuga:3.4,chuvaEm:0.3}
];
// A familia de Noe (Genesis 6:10,18; 7:13). A Biblia nao da o nome da
// esposa de Noe nem das noras, entao o jogo tambem nao inventa nomes.
var PERSONAGENS=[
 {nome:'Noé',emoji:'🧔',tunica:'#7a5230',faixa:'#5b3a1e',cabelo:0xe8e2d4,
  barba:0xe8e2d4,veu:null,escala:1.02},
 {nome:'Esposa de Noé',emoji:'🌷',tunica:'#8e4a7a',faixa:'#6e355e',
  cabelo:0x4a3423,barba:null,veu:'#e8dcc8',escala:0.97},
 {nome:'Sem',emoji:'🧑',tunica:'#12568f',faixa:'#0d3f68',cabelo:0x241812,
  barba:0x241812,veu:null,escala:1},
 {nome:'Cam',emoji:'🧑',tunica:'#a03a2a',faixa:'#7a2a1e',cabelo:0x17100a,
  barba:0x17100a,veu:null,escala:1.04},
 {nome:'Jafé',emoji:'🧑',tunica:'#2e7a4f',faixa:'#1f5a39',cabelo:0x4a2e18,
  barba:0x4a2e18,veu:null,escala:1},
 {nome:'Nora de Sem',emoji:'🌼',tunica:'#c96a2c',faixa:'#9c4f1e',
  cabelo:0x2e1d12,barba:null,veu:'#f2e3c9',escala:0.96},
 {nome:'Nora de Cam',emoji:'🌻',tunica:'#5b4a9e',faixa:'#423573',
  cabelo:0x1c130c,barba:null,veu:'#e6ddf5',escala:0.96},
 {nome:'Nora de Jafé',emoji:'🌺',tunica:'#2a8a8a',faixa:'#1c6363',
  cabelo:0x3a2415,barba:null,veu:'#d9f0ee',escala:0.96}
];
// 14 especies: com 4 jogadores sao 28 animais = 14 casais, um de cada.
// pequeno=true vai no colo; grande vai puxando pela corda.
var TIPOS_ANIMAL=[
 {tipo:'ovelha',nome:'Ovelha',emoji:'🐑',pequeno:true,cor:0xf2ead8,
  cor2:0x8a7a68,escala:0.9,extra:'la'},
 {tipo:'coelho',nome:'Coelho',emoji:'🐰',pequeno:true,cor:0xb8b0a4,
  cor2:0xe8e0d4,escala:0.55,extra:'orelhas'},
 {tipo:'cavalo',nome:'Cavalo',emoji:'🐴',pequeno:false,cor:0x8a5a33,
  cor2:0x4a2e18,escala:1.15,extra:'crina'},
 {tipo:'galinha',nome:'Galinha',emoji:'🐔',pequeno:true,cor:0xf5f0e6,
  cor2:0xc92b3a,escala:0.5,extra:'crista'},
 {tipo:'cabra',nome:'Cabra',emoji:'🐐',pequeno:true,cor:0xd8cfc0,
  cor2:0x7a6a55,escala:0.85,extra:'chifres'},
 {tipo:'vaca',nome:'Vaca',emoji:'🐄',pequeno:false,cor:0xf0ece2,
  cor2:0x3a3a3a,escala:1.2,extra:'manchas'},
 {tipo:'pomba',nome:'Pomba',emoji:'🕊️',pequeno:true,cor:0xe8ecf2,
  cor2:0xb8c4d4,escala:0.45,extra:'asas'},
 {tipo:'leao',nome:'Leão',emoji:'🦁',pequeno:false,cor:0xd8a44a,
  cor2:0x8a5a1e,escala:1.1,extra:'juba'},
 {tipo:'tartaruga',nome:'Tartaruga',emoji:'🐢',pequeno:true,cor:0x6b9a4c,
  cor2:0x4a6b33,escala:0.6,extra:'casco'},
 {tipo:'camelo',nome:'Camelo',emoji:'🐫',pequeno:false,cor:0xc9a06a,
  cor2:0xa87f4a,escala:1.25,extra:'corcova'},
 {tipo:'veado',nome:'Veado',emoji:'🦌',pequeno:false,cor:0xa8743f,
  cor2:0xe8dcc8,escala:1.05,extra:'galhos'},
 {tipo:'elefante',nome:'Elefante',emoji:'🐘',pequeno:false,cor:0x9aa4b0,
  cor2:0x7c8794,escala:1.45,extra:'tromba'},
 {tipo:'girafa',nome:'Girafa',emoji:'🦒',pequeno:false,cor:0xe0b85c,
  cor2:0xa8742c,escala:1.3,extra:'pescoco'},
 {tipo:'burro',nome:'Burro',emoji:'🫏',pequeno:false,cor:0x9a8f82,
  cor2:0xe8e0d4,escala:1.05,extra:'orelhas'}
];

var THREE_CDN='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
// Mapa do campo: a arca fica ao norte (z=30), com a rampa descendo para
// o sul; o jogador comeca em z=-16. Frente do personagem = +z, como no
// jogo-golias.js. Lago a oeste, montes ao redor.
var Z_ARCA=30, Z_RAMPA=14.5, Z_PORTA=21.5, Z_JOGADOR=-16;
var LIMITE=42;
var ANIMAIS_POR_JOGADOR=7; // 1=7, 2=14, 3=21, 4=28 (definido pelo David)

var E=null; // estado da sessao ativa (uma por vez)

function el(tag,classe,texto){
 var e=document.createElement(tag);
 if(classe) e.className=classe;
 if(texto!==undefined) e.textContent=texto;
 return e;
}
function clamp(v,a,b){ return Math.max(a,Math.min(b,v)); }
function distancia(x1,z1,x2,z2){ return Math.hypot(x2-x1,z2-z1); }
function formatarTempo(seg){
 seg=Math.max(0,Math.ceil(seg));
 var m=Math.floor(seg/60), s=seg%60;
 return m+':'+(s<10?'0':'')+s;
}
// Gerador com semente: todos da sala sorteiam as mesmas posicoes.
function rngComSemente(semente){
 var a=(semente>>>0)||1;
 return function(){
  a|=0; a=(a+0x6D2B79F5)|0;
  var t=Math.imul(a^(a>>>15),1|a);
  t=(t+Math.imul(t^(t>>>7),61|t))^t;
  return ((t^(t>>>14))>>>0)/4294967296;
 };
}

// ===== CSS proprio (prefixo ja-, valores espelhados do .jg-/.jd-) =====
var CSS_JA=[
'.ja-tela{position:fixed;inset:0;z-index:999;overscroll-behavior:none;background:#79b5dd;overflow:hidden;touch-action:none;font-family:Poppins,Noto Color Emoji,Segoe UI Emoji,Apple Color Emoji,Arial,sans-serif}',
'.ja-tela button,.ja-tela textarea,.ja-tela input{font-family:inherit;font-weight:600}',
'.ja-3d{position:absolute;inset:0}.ja-3d canvas{display:block}',
'.ja-hud{position:absolute;top:0;left:0;right:0;z-index:3;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-start;gap:6px 10px;box-sizing:border-box;padding:10px 12px;pointer-events:none;color:#fff;text-shadow:0 1px 4px rgba(0,0,0,.65)}',
'.ja-hud-esq{display:flex;flex-direction:column;gap:2px;max-width:62%;min-width:0;overflow-wrap:break-word;opacity:1;transition:opacity .8s ease}',
'.ja-hud-esq.ja-oculta{opacity:0}',
'.ja-hud-esq b{font-size:15px}.ja-hud-esq span{font-size:12.5px}',
'.ja-hud-dir{display:flex;align-items:center;gap:10px;flex:none}',
'.ja-contador{background:rgba(10,30,50,.65);border:2px solid rgba(255,255,255,.8);border-radius:999px;padding:9px 16px;font-size:15.5px;font-weight:bold;max-width:46vw;box-sizing:border-box;text-align:center;overflow-wrap:break-word;line-height:1.3}',
'.ja-contador.ja-urgente{background:rgba(160,30,30,.8)}',
'#ja-microfone.ja-mic-ligado{background:#dff3e4;color:#14532d}',
'#ja-microfone.ja-falando{box-shadow:0 0 0 4px rgba(74,222,128,.85)}',
'.ja-voz-quem{position:absolute;top:74px;right:12px;z-index:4;background:rgba(10,30,50,.75);color:#fff;border:2px solid rgba(74,222,128,.9);border-radius:999px;padding:6px 14px;font-weight:bold;font-size:13px;max-width:70vw;overflow-wrap:break-word}',
'.ja-voz-aviso{position:absolute;bottom:18px;left:50%;transform:translateX(-50%);z-index:8;width:max-content;max-width:min(560px,92vw);box-sizing:border-box;background:rgba(255,255,255,.96);color:#4a3319;border-radius:18px;padding:10px 18px;font-weight:bold;font-size:14px;text-align:center;box-shadow:0 6px 20px rgba(0,0,0,.35)}',
'#ja-pause{pointer-events:auto;width:48px;height:48px;flex:none;border-radius:50%;border:1px solid rgba(20,30,45,.14);background:rgba(255,255,255,.97);color:#14181f;font-size:20px;line-height:1;cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,.22)}',
'.ja-pilula{pointer-events:none;display:flex;align-items:center;gap:10px;flex:none}',
'.ja-pilula-btn{pointer-events:auto;width:48px;height:48px;flex:none;border:1px solid rgba(20,30,45,.14);background:rgba(255,255,255,.97);color:#14181f;border-radius:50%;display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,.22)}',
'.ja-pilula-btn.desligado{opacity:.35}',
'.ja-pilula-btn:active{background:#eef2f6}',
'.ja-hud-esq{display:none!important}',
'.ja-contador{display:none!important}',


'.ja-fala{position:absolute;top:74px;left:50%;transform:translateX(-50%);z-index:3;width:max-content;max-width:min(620px,92vw);box-sizing:border-box;max-height:36vh;max-height:36dvh;overflow:auto;touch-action:pan-y;overscroll-behavior:contain;overflow-wrap:break-word;line-height:1.4;background:rgba(255,255,255,.95);color:#4a3319;border-radius:22px;padding:9px 18px;font-weight:bold;font-size:14.5px;text-align:center;box-shadow:0 6px 20px rgba(0,0,0,.3)}',
'.ja-joy{position:absolute;left:26px;bottom:26px;z-index:3;width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.16);border:2px solid rgba(255,255,255,.55);touch-action:none}',
'.ja-knob{position:absolute;left:50%;top:50%;width:58px;height:58px;border-radius:50%;background:rgba(255,255,255,.78);border:2px solid rgba(20,50,80,.5);transform:translate(-50%,-50%);pointer-events:none}',
'.ja-botoes{position:absolute;right:24px;bottom:30px;z-index:3;display:flex;flex-direction:column;gap:14px;align-items:flex-end}',
'.ja-botoes button{border:2px solid rgba(255,255,255,.75);border-radius:999px;padding:16px 24px;font-size:15.5px;font-weight:bold;color:#fff;background:rgba(10,30,50,.6);cursor:pointer;touch-action:none;max-width:62vw;overflow-wrap:break-word;white-space:normal}',
'#ja-acao{background:#1a73c9}',
'#ja-correr.ativo{background:#e8a33d}',
'.ja-virar{position:absolute;inset:0;z-index:5;display:none;align-items:center;justify-content:center;text-align:center;background:#10283f;color:#fff;padding:24px;box-sizing:border-box;overflow:auto;touch-action:pan-y;overflow-wrap:break-word}',
'.ja-painel{position:absolute;inset:0;z-index:6;display:flex;align-items:center;justify-content:center;background:rgba(5,15,28,.55);padding:16px;box-sizing:border-box}',
'.ja-caixa{background:#fff;color:#1c2733;border:1px solid rgba(20,30,45,.12);border-radius:22px;padding:20px 22px;max-width:660px;width:100%;max-height:94%;max-height:94dvh;overflow:auto;touch-action:pan-y;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;overflow-wrap:break-word;box-shadow:0 14px 40px rgba(0,0,0,.28);box-sizing:border-box}',
'.ja-caixa h3{margin:4px 0 8px;font-size:20px;color:#14181f}',
'.ja-tag{letter-spacing:2px;font-size:11.5px;font-weight:bold;color:#a87b00;margin:0}',
'.ja-ref{color:#5b6b7a;font-size:12.5px}',
'.ja-historia{font-size:15px;line-height:1.55}',
'.ja-objetivo{font-size:13px;color:#8a6500;font-weight:bold;line-height:1.5}',
'.ja-verso{font-family:Lora,Georgia,serif;background:#fdf6e0;border-left:4px solid #e8b93d;border-radius:8px;padding:12px 14px;margin:12px 0;line-height:1.65}',
'.ja-verso .ref{color:#8a6500;font-weight:bold;font-size:13px;margin:0 0 6px}',
'.ja-verso p{margin:6px 0}',
'.ja-linha-botoes{display:flex;gap:10px;flex-wrap:wrap;margin-top:16px}',
'.ja-linha-botoes button{flex:1;min-width:min(140px,100%);overflow-wrap:break-word;white-space:normal;border:0;border-radius:12px;padding:15px 16px;font-size:15px;font-weight:bold;cursor:pointer;color:#fff}',
'.ja-linha-botoes button:disabled{opacity:.45;cursor:default}',
'.ja-azul{background:#1a73c9}.ja-vermelho{background:#c92b3a}.ja-amarelo{background:#e8b93d;color:#3a2c00!important}.ja-preto{background:#111}.ja-verde{background:#2e8a4f}',
'.ja-caixa textarea{width:100%;box-sizing:border-box;border:1px solid rgba(20,30,45,.25);border-radius:12px;padding:10px;font-size:16px;color:#1c2733;background:#fff}',
'.ja-grade{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:12px 0}',
'@media (max-width:560px){.ja-grade{grid-template-columns:repeat(2,1fr)}}',
'.ja-carta{border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.07);color:#eef4fb;border-radius:14px;padding:12px 6px;font-size:13.5px;cursor:pointer;text-align:center;line-height:1.35;overflow-wrap:break-word;white-space:normal;min-width:0}',
'.ja-carta .ja-emoji{font-size:28px;display:block}',
'.ja-carta .ja-cor{display:inline-block;width:14px;height:14px;border-radius:50%;border:2px solid rgba(255,255,255,.8);vertical-align:-2px;margin-right:5px}',
'.ja-carta.ja-escolhido{border-color:#ffd94d;background:rgba(255,217,77,.18)}',
'.ja-opcoes{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}',
'.ja-opcoes button{flex:1;min-width:min(96px,100%);overflow-wrap:break-word;white-space:normal;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.07);color:#1c2733;border-radius:12px;padding:13px 8px;font-size:14.5px;cursor:pointer}',
'.ja-opcoes button.ja-escolhido{border-color:#ffd94d;background:rgba(255,217,77,.18)}',
'.ja-codigo{font-size:40px;font-weight:bold;letter-spacing:8px;text-align:center;color:#ffd94d;background:rgba(255,255,255,.08);border:2px dashed rgba(255,217,77,.6);border-radius:14px;padding:12px 6px;margin:12px 0}',
'.ja-entrada-codigo{width:100%;box-sizing:border-box;border-radius:12px;padding:14px;font-size:24px;font-weight:bold;letter-spacing:6px;text-align:center;text-transform:uppercase}',
'.ja-lista{list-style:none;margin:10px 0;padding:0}',
'.ja-lista li{background:rgba(255,255,255,.08);border-radius:10px;padding:10px 14px;margin:6px 0;font-size:14.5px}',
// Cutscene/intro limpa (pedido do David): faixa discreta no TOPO, texto
// pequeno e rolavel, cena 3D visivel embaixo, botoes pequenos em pilula
// (padrao do Ministerio de Jesus), nunca botaozao cobrindo a cena.
'.ja-painel-cena{background:transparent;align-items:flex-start;padding:8px;pointer-events:none}',
'.ja-caixa-cena{pointer-events:auto;display:flex;flex-direction:column;max-width:min(680px,96vw);max-height:min(38dvh,340px);padding:9px 13px;border-radius:14px;background:rgba(13,32,54,.92)}',
'.ja-cena-texto{overflow:auto;min-height:0;flex:1;touch-action:pan-y;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}',
'.ja-caixa-cena h3{margin:2px 0 4px;font-size:15px}',
'.ja-caixa-cena .ja-tag{font-size:11.5px;letter-spacing:1.5px}',
'.ja-caixa-cena .ja-ref{font-size:12.5px;margin:2px 0}',
'.ja-caixa-cena .ja-historia{font-size:15px;line-height:1.42;margin:5px 0}',
'.ja-caixa-cena .ja-objetivo{font-size:13px;line-height:1.4;margin:5px 0}',
'.ja-caixa-cena .ja-verso{padding:7px 10px;margin:7px 0;font-size:13px;line-height:1.45}',
'.ja-caixa-cena .ja-verso .ref{font-size:11.5px;margin:0 0 3px}',
'.ja-caixa-cena .ja-verso p{margin:3px 0}',
'.ja-caixa-cena .ja-arcoiris{height:32px;margin:6px auto 2px}',
'.ja-caixa-cena .ja-linha-botoes{margin-top:8px;justify-content:flex-end;flex:none}',
'.ja-caixa-cena .ja-linha-botoes button{flex:none;min-width:0;padding:9px 18px;font-size:15px;border-radius:999px;box-shadow:0 6px 18px rgba(0,0,0,.35)}',
'.ja-arcoiris{height:74px;border-radius:999px 999px 0 0;margin:14px auto 4px;max-width:420px;background:radial-gradient(ellipse at 50% 100%,transparent 52%,#7a4a9e 53%,#7a4a9e 60%,#1a73c9 61%,#1a73c9 68%,#2e8a4f 69%,#2e8a4f 76%,#ffd94d 77%,#ffd94d 84%,#e07a2c 85%,#e07a2c 92%,#c92b3a 93%,#c92b3a 100%)}'
].join('\n');
function injetarCss(){
 if(document.getElementById('jogo-arca-3d-css')) return;
 var estilo=document.createElement('style');
 estilo.id='jogo-arca-3d-css';
 estilo.textContent=CSS_JA;
 document.head.appendChild(estilo);
}

// ===== Three.js da CDN, so ao abrir (mesmo carregarThree do Golias) =====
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
 // 1 animal entregue = 1 ponto, toda vez (rejogar vale). Recálculo
 // inicial: 7 animais por fase já fechada; depois acumula.
 var fasesFeitas=(p.concluiu||0)>0?FASES.length:
  Math.min(FASES.length,Math.max(0,p.faseMaxima||0));
 return {faseMaxima:p.faseMaxima||0,concluiu:p.concluiu||0,
  tentativas:p.tentativas||0,
  pontos:p.pontosV3?(p.pontos||0):fasesFeitas*7,pontosV3:1};
}
function salvarProgresso(p){
 var limpo={faseMaxima:p.faseMaxima||0,concluiu:p.concluiu||0,
  tentativas:p.tentativas||0,pontos:p.pontos||0,pontosV3:1};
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
function obterSupabase(){
 try{
  if(E.callbacks.obterSupabase) return E.callbacks.obterSupabase()||null;
 }catch(e){}
 if(typeof sb!=='undefined'&&sb) return sb;
 return null;
}
function obterUsuario(){
 try{
  if(E.callbacks.obterUsuario) return E.callbacks.obterUsuario()||null;
 }catch(e){}
 try{
  if(typeof contaAtual==='function') return contaAtual()||null;
 }catch(e){}
 return null;
}

// ===== Bloqueio multiplayer por 24h =====
// 10 denúncias no Cidadão ou Infiltrado? bloqueiam os jogos
// multiplayer: aqui a sala (criar/entrar/convidar) não abre, mas
// jogar sozinho (1 jogador) continua liberado. Antes do SQL
// rodar, estado 'indisponivel' e nada bloqueia.
function formatarRestanteBloqueio(ms){
 var total=Math.max(0,Math.ceil(ms/1000));
 var h=Math.floor(total/3600), m=Math.floor(total%3600/60),
     seg=total%60;
 function dois(n){ return (n<10?'0':'')+n; }
 return dois(h)+':'+dois(m)+':'+dois(seg);
}
function bloqueadoMultiplayer(){
 return !!(E&&E.bloqueio&&E.bloqueio.estado==='pronto'&&
  E.bloqueio.bloqueadoAte>Date.now());
}
function textoBloqueioMultiplayer(){
 return '🚫 Bloqueado por 24 horas nos jogos multiplayer · faltam '+
  formatarRestanteBloqueio(E.bloqueio.bloqueadoAte-Date.now())+
  '. Você pode jogar sozinho (1 jogador).';
}
function verificarBloqueio(cb){
 cb=cb||function(){};
 var cliente=obterSupabase(), usuario=obterUsuario();
 if(!E){ cb(false); return; }
 if(!cliente||!usuario||!usuario.id||!cliente.rpc){
  E.bloqueio.estado='indisponivel'; cb(true); return;
 }
 var sessao=E, estava=bloqueadoMultiplayer(), promessa;
 try{ promessa=cliente.rpc('status_bloqueio_jogos'); }
 catch(e){ E.bloqueio.estado='indisponivel'; cb(true); return; }
 Promise.resolve(promessa).then(function(resp){
  if(E!==sessao){ cb(false); return; }
  if(!resp||resp.error||!resp.data){
   E.bloqueio.estado='indisponivel'; cb(true); return;
  }
  E.bloqueio.estado='pronto';
  E.bloqueio.bloqueadoAte=resp.data.bloqueado_ate?
   Date.parse(resp.data.bloqueado_ate)||0:0;
  E.bloqueio.ultimaVerificacao=Date.now();
  var agoraBloqueado=bloqueadoMultiplayer();
  if(agoraBloqueado&&E.multi.ativo){
   // Bloqueio fechou no meio da sala: sai da sala na hora.
   sairDaSala(); E.multi.ativo=false;
   mostrarSala(textoBloqueioMultiplayer());
  }else if(estava!==agoraBloqueado&&E.modo==='escolha'){
   mostrarEscolha();
  }
  cb(!agoraBloqueado);
 },function(){
  if(E===sessao) E.bloqueio.estado='indisponivel';
  cb(true);
 });
}
function garantirSalaLiberada(cb){
 if(bloqueadoMultiplayer()){
  mostrarSala(textoBloqueioMultiplayer()); cb(false); return;
 }
 verificarBloqueio(function(pode){
  if(!pode) mostrarSala(textoBloqueioMultiplayer());
  cb(pode);
 });
}

// ===== Continuar de onde parou (snapshot rc_jogo_em_andamento) =====
var CHAVE_SNAPSHOT='rc_jogo_em_andamento';
function numeroOk(v){ return typeof v==='number'&&isFinite(v); }
function arred(v){ return Math.round(v*100)/100; }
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
// So salva jogando (ou pausado no meio da partida): painel de fase
// completa/intro/escolha nunca sobrescreve o snapshot guardado.
function salvarSnapshot(){
 if(!E||!E.rodando||E.faseEncerrada) return;
 if(E.modo!=='jogando'&&E.modo!=='pausa') return;
 if(!E.animais.length||E.tempoRestante<=0) return;
 var entreguesIds=[];
 var animais=E.animais.map(function(a){
  if(a.estado==='entregue') entreguesIds.push(a.id);
  return {id:a.id,x:arred(a.x),z:arred(a.z),direcao:arred(a.direcao),
   estado:a.estado,
   dono:a.estado==='carregado'?(a.dono===E.multi.meuId?'eu':'outro'):null};
 });
 gravarSnapshot(E.fase,{
  v:1,fase:E.fase,personagem:E.personagem,
  numJogadores:Math.round(E.totalAnimais/ANIMAIS_POR_JOGADOR),
  totalAnimais:E.totalAnimais,semente:E.semente,multi:!!E.multi.ativo,
  x:arred(E.x),z:arred(E.z),direcao:arred(E.direcao),
  yaw:arred(E.yaw),pitch:arred(E.pitch),
  carregando:E.carregando,entregues:E.entregues,
  entreguesMeus:E.entreguesMeus||0,
  entreguesIds:entreguesIds,animais:animais,
  tempoRestante:Math.round(E.tempoRestante*10)/10});
}
function salvarSnapshotThrottle(){
 if(E&&Date.now()-(E.ultimoSnapshot||0)>=2000) salvarSnapshot();
}
// Completou a fase: proxima fase com estado:null; completou o jogo: limpa.
function snapshotFaseCompleta(){
 if(E.fase>=FASES.length-1) limparSnapshotSeMeu();
 else gravarSnapshot(Math.min(E.fase+1,FASES.length-1),null);
}
function ligarSnapshot(){
 ouvir(document,'visibilitychange',function(){
  if(document.visibilityState==='hidden') salvarSnapshot();
 });
 ouvir(window,'pagehide',function(){ salvarSnapshot(); });
}
// Aceita o snapshot inteiro {jogo,fase,estado} ou so o estado.
// Snapshot de outro jogo e ignorado (e nunca apagado aqui).
function lerRestaurar(callbacks){
 var r=callbacks.restaurarEstado;
 if(!r||typeof r!=='object') return null;
 if(r.jogo&&r.jogo!==JOGO_ID) return null;
 if('estado' in r||('fase' in r&&r.jogo===JOGO_ID))
  return {fase:numeroOk(r.fase)?clamp(Math.floor(r.fase),0,FASES.length-1):null,
   estado:(r.estado&&typeof r.estado==='object')?r.estado:null,
   tinhaEstado:r.estado!==null&&r.estado!==undefined};
 return {fase:numeroOk(r.fase)?clamp(Math.floor(r.fase),0,FASES.length-1):null,
  estado:r,tinhaEstado:true};
}
// Valida/normaliza o estado guardado; parcial/velho -> null (fallback
// para a escolha normal, sem quebrar e sem apagar o progresso).
function validarEstado(estado,fase){
 if(!estado||typeof estado!=='object') return null;
 var jogadores=1;
 if([7,14,21,28].indexOf(estado.totalAnimais)>=0)
  jogadores=estado.totalAnimais/ANIMAIS_POR_JOGADOR;
 else if(numeroOk(estado.numJogadores))
  jogadores=clamp(Math.floor(estado.numJogadores),1,4);
 var total=jogadores*ANIMAIS_POR_JOGADOR;
 var entreguesIds=[],vistos={};
 function marcarEntregue(id){
  if(numeroOk(id)&&id>=0&&id<total&&!vistos[id]){
   vistos[id]=true; entreguesIds.push(Math.floor(id));
  }
 }
 if(Array.isArray(estado.entreguesIds)) estado.entreguesIds.forEach(marcarEntregue);
 var animais={};
 if(Array.isArray(estado.animais)) estado.animais.forEach(function(a){
  if(!a||!numeroOk(a.id)||a.id<0||a.id>=total) return;
  animais[Math.floor(a.id)]=a;
  if(a.estado==='entregue') marcarEntregue(a.id);
 });
 if(entreguesIds.length>=total) return null; // ja estava completa
 var carregando=null;
 if(numeroOk(estado.carregando)&&estado.carregando>=0&&
    estado.carregando<total&&!vistos[Math.floor(estado.carregando)])
  carregando=Math.floor(estado.carregando);
 return {
  personagem:numeroOk(estado.personagem)?
   clamp(Math.floor(estado.personagem),0,PERSONAGENS.length-1):0,
  jogadores:jogadores,totalAnimais:total,
  semente:numeroOk(estado.semente)?estado.semente:Math.floor(Math.random()*1e9),
  x:numeroOk(estado.x)?clamp(estado.x,-LIMITE,LIMITE):0,
  z:numeroOk(estado.z)?clamp(estado.z,-LIMITE,Z_PORTA+0.4):Z_JOGADOR,
  direcao:numeroOk(estado.direcao)?estado.direcao:0,
  yaw:numeroOk(estado.yaw)?estado.yaw:0,
  pitch:numeroOk(estado.pitch)?clamp(estado.pitch,0.14,1.05):0.42,
  carregando:carregando,entreguesIds:entreguesIds,animais:animais,
  entreguesMeus:numeroOk(estado.entreguesMeus)?
   clamp(Math.floor(estado.entreguesMeus),0,total):0,
  tempoRestante:numeroOk(estado.tempoRestante)?
   clamp(estado.tempoRestante,0.5,FASES[fase].tempo):FASES[fase].tempo};
}
// Aplica o estado validado depois de montarFase e abre PAUSADO.
// Era sala multiplayer? Restaura sozinho: quem outro jogador carregava
// volta livre onde estava, nada fica preso num jogador que nao existe.
function aplicarEstadoRestaurado(estado){
 E.multi.ativo=false;
 E.numJogadores=estado.jogadores;
 E.x=estado.x; E.z=estado.z; E.y=alturaChao(estado.x,estado.z);
 E.vy=0; E.noChao=true; E.direcao=estado.direcao;
 E.yaw=estado.yaw; E.pitch=estado.pitch;
 E.tempoRestante=estado.tempoRestante;
 E.entreguesMeus=estado.entreguesMeus||0;
 E.animais.forEach(function(a){
  var salvo=estado.animais[a.id];
  if(a.estado==='entregue'){ a.modelo.grupo.visible=false; return; }
  if(salvo&&numeroOk(salvo.x)&&numeroOk(salvo.z)){
   a.x=clamp(salvo.x,-LIMITE+2,LIMITE-2);
   a.z=clamp(salvo.z,-LIMITE+2,15);
   a.alvoX=a.x; a.alvoZ=a.z; a.hostX=a.x; a.hostZ=a.z;
   if(numeroOk(salvo.direcao)){ a.direcao=salvo.direcao; a.hostDir=salvo.direcao; }
  }
  if(a.id===estado.carregando){
   a.estado='carregado'; a.dono=E.multi.meuId; E.carregando=a.id;
  }else if(a.estado==='carregado'){
   a.estado='livre'; a.dono=null; a.espera=2;
  }
 });
 if(E.carregando!==null&&
    (!E.animais[E.carregando]||E.animais[E.carregando].estado!=='carregado'))
  E.carregando=null;
 atualizarAnimais(0); // poe cada animal no lugar (colo/corda/campo)
 atualizarCamera(0);
 atualizarHud();
 atualizarBotaoAcao();
 abrirPause();
}

// ===== Abertura =====
function iniciarJogoArca(container,callbacks){
 var caixa=(typeof container==='string')?document.getElementById(container):container;
 if(!caixa) return null;
 if(E) fecharInterno(false); // uma sessao por vez
 injetarCss();
 callbacks=callbacks||{};
 var usuario=null;
 E={callbacks:callbacks,container:caixa,
    fase:0,modo:'carregando',rodando:true,
    personagem:0,numJogadores:1,totalAnimais:ANIMAIS_POR_JOGADOR,
    x:0,z:Z_JOGADOR,y:0,vy:0,noChao:true,passo:0,direcao:0,andando:false,
    correr:false,carregando:null,entregues:0,tempoRestante:0,tempoTotal:1,
    faseEncerrada:false,semente:1,animais:[],obstaculos:[],animados:[],
    yaw:0,pitch:0.42,distCam:12,camVelYaw:0,camVelPitch:0,
    teclas:{},joy:{x:0,y:0,ativo:false,id:null},
    cam:{id:null,ultimoX:0,ultimoY:0},
    tempo:0,ultimoQuadro:0,ultimoSegundoHud:-1,ultimoEnvioPos:0,
    ultimoEnvioAnimais:0,ultimoEnvioTempo:0,
    multi:{ativo:false,host:false,codigo:'',canal:null,meuId:'',
     meuNome:'',presenca:[],remotos:{},iniciou:false,conectado:false},
    renderer:null,scene:null,camera:null,grupoCena:null,grupoAnimais:null,
    jogador:null,corda:null,nuvens:[],chuva:null,particulas:[],
    audio:null,raf:0,timerHud:0,timerFala:0,timers:[],ouvintes:[],
    voz:{ligado:false,stream:null,pares:{},falando:{},
     timerNivel:0,timerAviso:0,pedindo:false,analisadorLocal:null},
    bloqueio:{estado:'desconhecido',bloqueadoAte:0,
     ultimaVerificacao:0},
    ultimoSnapshot:0};
 try{ usuario=obterUsuario(); }catch(e){}
 E.multi.meuId=(usuario&&usuario.id)?String(usuario.id):
  'jogador-'+Math.random().toString(36).slice(2,10);
 E.multi.meuNome=(usuario&&(usuario.nome||usuario.usuario))||'';
 // Convite pra jogar: entra direto na sala do convite (anfitriao
 // ou convidado), sem passar pela escolha. Personagem varia pelo
 // id para nao cair todo mundo de Noe.
 var salaConvite=callbacks.salaConvite||null;
 if(salaConvite&&salaConvite.codigo){
  var somaId=0, idTxt=String(E.multi.meuId);
  for(var ci=0;ci<idTxt.length;ci++) somaId+=idTxt.charCodeAt(ci);
  E.personagem=salaConvite.host?0:1+(somaId%7);
  E.numJogadores=4;
 }
 var faseInicial;
 if(typeof callbacks.faseInicial==='number') faseInicial=callbacks.faseInicial;
 else{
  var p=obterProgresso();
  faseInicial=p.concluiu>0?0:Math.min(p.faseMaxima,FASES.length-1);
 }
 E.fase=clamp(Math.floor(faseInicial)||0,0,FASES.length-1);
 // Continuar de onde parou: a fase do snapshot manda; estado valido
 // pula escolha/sala e abre pausado; estado:null/invalido segue o
 // fluxo normal (escolha) na fase guardada, sem quebrar.
 var restaurar=lerRestaurar(callbacks);
 var estadoRestaurado=null;
 if(restaurar){
  if(restaurar.fase!==null) E.fase=restaurar.fase;
  else if(restaurar.estado&&numeroOk(restaurar.estado.fase))
   E.fase=clamp(Math.floor(restaurar.estado.fase),0,FASES.length-1);
  if(restaurar.tinhaEstado){
   estadoRestaurado=validarEstado(restaurar.estado,E.fase);
   if(!estadoRestaurado) limparSnapshotSeMeu();
   else E.personagem=estadoRestaurado.personagem;
  }
 }
 montarOverlay();
 ligarControles();
 ligarSnapshot();
 mostrarPainelSimples('Carregando o mundo 3D...',
  'Preparando o campo, a arca de madeira e os animais. 🙏',[]);
 var sessao=E;
 carregarThree(function(){
  if(E!==sessao||!E.rodando) return;
  try{
   construirCena();
   if(estadoRestaurado){
    var carregados={};
    if(estadoRestaurado.carregando!==null)
     carregados[estadoRestaurado.carregando]=E.multi.meuId;
    montarFase(E.fase,{semente:estadoRestaurado.semente,
     jogadores:estadoRestaurado.jogadores,
     tempo:estadoRestaurado.tempoRestante,
     entreguesIds:estadoRestaurado.entreguesIds,
     carregados:carregados});
    aplicarEstadoRestaurado(estadoRestaurado);
   }else{
    montarFase(E.fase,{semente:Math.floor(Math.random()*1e9),
     jogadores:1,mostrarIntro:false});
    if(salaConvite&&salaConvite.codigo)
     entrarNaSala(String(salaConvite.codigo).toUpperCase(),!!salaConvite.host);
    else mostrarEscolha();
   }
  }catch(e){
   if(window.console) console.error(TITULO+':',e);
   mostrarErro('Não consegui abrir o 3D',
    'Seu aparelho não conseguiu montar o mundo 3D agora. Feche e tente de novo.');
  }
 },function(){
  if(E!==sessao||!E.rodando) return;
  mostrarErro('Sem internet para baixar o 3D',
   'O jogo em 3D precisa de internet na primeira abertura para baixar o motor do jogo. Conecte-se e tente de novo — depois ele fica guardado no aparelho.');
 });
 // Tela cheia + deitada ainda na cadeia do clique (padrao Davi/Jesus).
 try{
  var prom=E.tela.requestFullscreen&&E.tela.requestFullscreen();
  if(prom&&prom.catch) prom.catch(function(){});
 }catch(e){}
 setTimeout(function(){
  try{ if(screen.orientation&&screen.orientation.lock) screen.orientation.lock('landscape').catch(function(){}); }catch(e){}
 },350);
 redimensionar();
 verificarBloqueio();
 E.timerBloqueio=setInterval(function(){
  if(E) verificarBloqueio();
 },30000);
 E.timers.push(E.timerBloqueio);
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
 var pil=el('div','ja-pilula');
 var mic=el('button','ja-pilula-btn'); mic.type='button'; mic.id='ja-mic-topo';
 mic.setAttribute('aria-label',micRotulo); mic.title=micRotulo;
 mic.innerHTML=ICONE_MIC_LINHA; mic.onclick=function(){ micFn(mic); };
 var play=el('button','ja-pilula-btn'); play.type='button'; play.id='ja-play-topo';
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
 if(!narradorLigado()) void 0;
 pintarMicNarrador(btn);
}
function pintarMicNarrador(btn){
 if(!btn) return;
 btn.classList.toggle('desligado',!narradorLigado());
 btn.setAttribute('aria-pressed',narradorLigado()?'true':'false');
}

function montarOverlay(){
 var antigo=document.getElementById('jogo-arca-tela');
 if(antigo) antigo.remove();
 var tela=el('div','ja-tela'); tela.id='jogo-arca-tela';
 var camada=el('div','ja-3d'); camada.id='ja-3d';
 tela.appendChild(camada);
 var hud=el('div','ja-hud'); hud.id='ja-hud';
 var esq=el('div','ja-hud-esq'); esq.id='ja-hud-esq';
 esq.appendChild(el('b','')); esq.appendChild(el('span',''));
 var dir=el('div','ja-hud-dir');
 var contador=el('span','ja-contador','🐾 0/7'); contador.id='ja-contador';
 var relogio=el('span','ja-contador','⏳ 0:00'); relogio.id='ja-relogio';
 var pause=el('button','','≡'); pause.id='ja-pause'; pause.type='button';
 pause.setAttribute('aria-label','Pausar'); pause.title='Pausar';
 pause.onclick=function(){ if(E&&E.modo==='jogando') abrirPause(); };
 var pilula=pilulaTopo(function(){ alternarMicrofone(); },
  'Microfone: conversar com a sala');
 var mic=pilula.firstChild; mic.id='ja-microfone';
 mic.style.display='none';
 mic.setAttribute('aria-pressed','false');
 dir.append(contador,relogio,pilula,pause);
 hud.append(esq,dir);
 tela.appendChild(hud);
 var fala=el('div','ja-fala'); fala.id='ja-fala'; fala.style.display='none';
 tela.appendChild(fala);
 var quem=el('div','ja-voz-quem'); quem.id='ja-voz-quem';
 quem.style.display='none'; tela.appendChild(quem);
 var avisoVoz=el('div','ja-voz-aviso'); avisoVoz.id='ja-voz-aviso';
 avisoVoz.style.display='none'; tela.appendChild(avisoVoz);
 var joy=el('div','ja-joy'); joy.id='ja-joy';
 var knob=el('div','ja-knob'); knob.id='ja-knob'; joy.appendChild(knob);
 tela.appendChild(joy);
 var botoes=el('div','ja-botoes'); botoes.id='ja-botoes';
 var acao=el('button','',''); acao.id='ja-acao'; acao.type='button';
 acao.style.display='none';
 acao.addEventListener('pointerdown',function(e){
  e.preventDefault(); acaoBaixo();
 });
 var correr=el('button','','Correr'); correr.id='ja-correr'; correr.type='button';
 correr.addEventListener('pointerdown',function(e){
  e.preventDefault(); if(E){ E.correr=true; correr.classList.add('ativo'); }
 });
 ['pointerup','pointerleave','pointercancel'].forEach(function(ev){
  correr.addEventListener(ev,function(){
   if(E) E.correr=false; correr.classList.remove('ativo');
  });
 });
 var pular=el('button','','Pular'); pular.id='ja-pular'; pular.type='button';
 pular.addEventListener('pointerdown',function(e){ e.preventDefault(); pularJogador(); });
 botoes.append(acao,correr,pular);
 tela.appendChild(botoes);
 var virar=el('div','ja-virar'); virar.id='ja-virar';
 virar.innerHTML='<div><p style="font-size:44px;margin:0">📱↻</p><b>Vire o celular de lado</b><p>O jogo é em tela cheia, deitado, estilo Minecraft.</p></div>';
 tela.appendChild(virar);
 var painel=el('div','ja-painel'); painel.id='ja-painel'; painel.style.display='none';
 tela.appendChild(painel);
 E.container.appendChild(tela);
 E.tela=tela; E.camada=camada; E.painel=painel;
 atualizarVisibilidade();
}
function atualizarVisibilidade(){
 if(!E) return;
 var jogando=E.modo==='jogando';
 ['ja-hud','ja-joy','ja-botoes'].forEach(function(id){
  var n=document.getElementById(id);
  if(n) n.style.display=jogando?'':'none';
 });
 if(!jogando){
  var fala=document.getElementById('ja-fala');
  if(fala) fala.style.display='none';
 }
 if(E.painel) E.painel.style.display=jogando?'none':'flex';
}
function definirModo(modo){
 E.modo=modo;
 atualizarVisibilidade();
 if(modo==='jogando') mostrarObjetivoHud();
}
function mostrarObjetivoHud(){
 var esq=document.getElementById('ja-hud-esq');
 if(esq) esq.classList.remove('ja-oculta');
 clearTimeout(E.timerHud);
 // HUD limpo: nome da fase/objetivo some depois de 6s (padrao do Jesus);
 // contador de animais e relogio da chuva ficam sempre visiveis.
 E.timerHud=setTimeout(function(){
  var n=document.getElementById('ja-hud-esq');
  if(n) n.classList.add('ja-oculta');
 },6000);
}
function casaisCompletos(){
 var porCasal={};
 E.animais.forEach(function(a){
  if(a.estado==='entregue') porCasal[a.casal]=(porCasal[a.casal]||0)+1;
 });
 var n=0;
 for(var c in porCasal) if(porCasal[c]>=2) n++;
 return n;
}
function atualizarHud(){
 var fase=FASES[E.fase];
 var esq=document.getElementById('ja-hud-esq');
 if(esq){
  esq.children[0].textContent=fase.titulo;
  var objetivo=textoObjetivo();
  if(objetivo!==E.ultimoObjetivo){
   E.ultimoObjetivo=objetivo;
   esq.children[1].textContent=objetivo;
  }
 }
 var contador=document.getElementById('ja-contador');
 if(contador) contador.textContent='🐾 '+E.entregues+'/'+E.totalAnimais+
  ' · casais '+casaisCompletos();
 var relogio=document.getElementById('ja-relogio');
 if(relogio){
  relogio.textContent='🌧️ '+formatarTempo(E.tempoRestante);
  relogio.classList.toggle('ja-urgente',E.tempoRestante<=30&&E.modo==='jogando');
 }
}
function textoObjetivo(){
 if(E.carregando!==null){
  var a=E.animais[E.carregando];
  return 'Leve '+(a?a.emoji+' '+a.nome.toLowerCase():'o animal')+
   ' até a rampa da arca!';
 }
 var perto=animalPerto();
 if(perto) return 'Perto de você: '+perto.emoji+' '+perto.nome+
  '. Aperte o botão para pegar.';
 return 'Pegue os animais de dois em dois e leve para a arca: '+
  E.entregues+' de '+E.totalAnimais+' já entraram.';
}
function mostrarFala(texto,segundos){
 var fala=document.getElementById('ja-fala');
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
 var joy=document.getElementById('ja-joy');
 var knob=document.getElementById('ja-knob');
 function moverJoy(e){
  var r=joy.getBoundingClientRect();
  var dx=e.clientX-(r.left+r.width/2), dy=e.clientY-(r.top+r.height/2);
  var max=r.width/2-8, dist=Math.hypot(dx,dy);
  if(dist>max&&dist>0){ dx=dx/dist*max; dy=dy/dist*max; }
  knob.style.transform='translate(calc(-50% + '+dx+'px), calc(-50% + '+dy+'px))';
  E.joy.x=max?dx/max:0; E.joy.y=max?dy/max:0;
 }
 joy.addEventListener('pointerdown',function(e){
  e.preventDefault();
  try{ joy.setPointerCapture(e.pointerId); }catch(err){}
  E.joy.ativo=true; E.joy.id=e.pointerId; moverJoy(e);
 });
 joy.addEventListener('pointermove',function(e){
  if(E.joy.ativo&&e.pointerId===E.joy.id) moverJoy(e);
 });
 function soltarJoy(e){
  if(e.pointerId!==E.joy.id) return;
  E.joy.ativo=false; E.joy.x=0; E.joy.y=0;
  knob.style.transform='translate(-50%,-50%)';
 }
 joy.addEventListener('pointerup',soltarJoy);
 joy.addEventListener('pointercancel',soltarJoy);
 ouvir(window,'resize',redimensionar);
 ouvir(document,'keydown',teclaBaixo);
 ouvir(document,'keyup',teclaCima);
}
function ligarCamera(){
 var canvas=E.renderer.domElement;
 // Arrastar na metade direita gira a camera 360 ao redor do personagem;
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
  E.distCam=clamp(E.distCam+(e.deltaY>0?1.2:-1.2),7,19);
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
 if(k===' '&&E.modo==='jogando'&&!e.repeat) pularJogador();
 if(k==='e'&&E.modo==='jogando'&&!e.repeat) acaoBaixo();
 if(k==='escape'||k==='p'){
  if(E.modo==='jogando') abrirPause();
  else if(E.modo==='pausa') definirModo('jogando');
 }
}
function teclaCima(e){
 if(!E) return;
 var k=(e.key||'').toLowerCase();
 E.teclas[k]=false;
 if(k==='shift') E.correr=false;
}
function pularJogador(){
 if(E&&E.modo==='jogando'&&E.noChao){ E.vy=9.5; E.noChao=false; }
}
function redimensionar(){
 if(!E) return;
 E._modoRenderizado=null;
 var virar=document.getElementById('ja-virar');
 if(virar) virar.style.display=
  (window.innerHeight>window.innerWidth&&window.innerWidth<900)?'flex':'none';
 if(!E.renderer||!E.camera) return;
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
// Frente = +z. A familia de Noe se distingue pela cor da tunica/faixa,
// cabelo, barba (Noe e os filhos) e veu (esposa e noras).
function criarPessoa(personagem){
 var op=personagem||PERSONAGENS[0];
 var g=new THREE.Group();
 var pele=material(0xc98d5f);
 var cabelo=material(op.cabelo);
 var tunica=material(new THREE.Color(op.tunica).getHex());
 var faixa=material(new THREE.Color(op.faixa).getHex());
 function perna(lado){
  var pivo=new THREE.Group(); pivo.position.set(0.14*lado,0.82,0); g.add(pivo);
  peca(pivo,new THREE.CylinderGeometry(0.085,0.075,0.74,7),pele,0,-0.37,0);
  peca(pivo,new THREE.BoxGeometry(0.15,0.06,0.3),material(0x6b4a2e),0,-0.79,0.06);
  return pivo;
 }
 var pernaE=perna(-1), pernaD=perna(1);
 peca(g,new THREE.CylinderGeometry(0.27,0.46,1.08,10),tunica,0,1.02,0);
 peca(g,new THREE.CylinderGeometry(0.315,0.335,0.13,10),faixa,0,1.12,0);
 var faixaPeito=peca(g,new THREE.TorusGeometry(0.3,0.045,6,14),faixa,0,1.34,0);
 faixaPeito.rotation.x=Math.PI/2;
 function braco(lado){
  var pivo=new THREE.Group(); pivo.position.set(0.34*lado,1.42,0); g.add(pivo);
  var manga=peca(pivo,new THREE.CylinderGeometry(0.11,0.095,0.58,7),
   tunica,0.05*lado,-0.27,0);
  manga.rotation.z=0.18*lado;
  peca(pivo,new THREE.SphereGeometry(0.085,8,7),pele,0.11*lado,-0.6,0);
  return pivo;
 }
 var bracoE=braco(-1), bracoD=braco(1);
 peca(g,new THREE.SphereGeometry(0.2,12,10),pele,0,1.68,0);
 if(op.veu){
  // veu sobre a cabeca, caindo pelas costas e pelos ombros
  var veuMat=material(new THREE.Color(op.veu).getHex());
  var topoVeu=peca(g,new THREE.SphereGeometry(0.235,12,10),veuMat,0,1.74,-0.03);
  topoVeu.scale.set(1,0.95,1);
  var costas=peca(g,new THREE.BoxGeometry(0.44,0.85,0.1),veuMat,0,1.32,-0.2);
  costas.rotation.x=0.08;
  peca(g,new THREE.BoxGeometry(0.1,0.6,0.24),veuMat,-0.24,1.42,-0.02);
  peca(g,new THREE.BoxGeometry(0.1,0.6,0.24),veuMat,0.24,1.42,-0.02);
  var faixaVeu=peca(g,new THREE.TorusGeometry(0.215,0.035,6,14),faixa,0,1.8,0);
  faixaVeu.rotation.x=Math.PI/2-0.25;
 }else{
  var topo=peca(g,new THREE.SphereGeometry(0.215,12,10),cabelo,0,1.74,-0.035);
  topo.scale.set(1,0.92,1);
  peca(g,new THREE.BoxGeometry(0.13,0.52,0.2),cabelo,-0.19,1.44,-0.02);
  peca(g,new THREE.BoxGeometry(0.13,0.52,0.2),cabelo,0.19,1.44,-0.02);
 }
 if(op.barba!==null&&op.barba!==undefined){
  var barba=peca(g,new THREE.SphereGeometry(0.15,10,8),material(op.barba),0,1.5,0.1);
  barba.scale.set(0.95,1.3,0.75);
 }
 if(op.escala) g.scale.set(op.escala,op.escala,op.escala);
 return {grupo:g,bracoE:bracoE,bracoD:bracoD,pernaE:pernaE,pernaD:pernaD};
}
function animarPessoa(p,passo,andando,tempo,velocidade,segurando){
 if(!p) return;
 if(andando){
  var s=Math.sin(passo), amp=velocidade>1.4?1.05:0.85;
  p.pernaE.rotation.x=-s*amp; p.pernaD.rotation.x=s*amp;
  if(segurando==='colo'){
   p.bracoE.rotation.x=-1.15; p.bracoD.rotation.x=-1.15;
  }else if(segurando==='corda'){
   p.bracoE.rotation.x=s*0.6; p.bracoD.rotation.x=0.85; // mao atras, na corda
  }else{
   p.bracoE.rotation.x=s*0.75; p.bracoD.rotation.x=-s*0.75;
  }
 }else{
  var resp=Math.sin(tempo*1.8)*0.05;
  p.pernaE.rotation.x=0; p.pernaD.rotation.x=0;
  if(segurando==='colo'){
   p.bracoE.rotation.x=-1.15; p.bracoD.rotation.x=-1.15;
  }else if(segurando==='corda'){
   p.bracoE.rotation.x=resp; p.bracoD.rotation.x=0.85;
  }else{
   p.bracoE.rotation.x=resp; p.bracoD.rotation.x=-resp;
  }
 }
}
// Animal low-poly reconhecivel: corpo, cabeca, 4 patas que andam e o
// detalhe de cada especie (juba, tromba, pescoco, casco, crista...).
// Frente = +z. Retorna {grupo, pernas, cabecaY} para animar e amarrar.
function criarAnimal(def){
 var g=new THREE.Group();
 var cor=material(def.cor), cor2=material(def.cor2);
 var peleEscura=material(0x3a2c20);
 var corpoY=0.62, corpoR=0.42;
 if(def.extra==='casco'){ corpoY=0.34; corpoR=0.4; }
 if(def.extra==='crista'||def.extra==='asas'){ corpoY=0.42; corpoR=0.32; }
 if(def.extra==='orelhas'&&def.tipo==='coelho'){ corpoY=0.36; corpoR=0.3; }
 var corpo=peca(g,new THREE.SphereGeometry(corpoR,12,10),cor,0,corpoY,0);
 corpo.scale.set(0.92,0.88,1.3);
 var pernas=[];
 var alturaPerna=corpoY-0.08;
 [[-0.2,0.3],[0.2,0.3],[-0.2,-0.32],[0.2,-0.32]].forEach(function(p){
  var pivo=new THREE.Group();
  pivo.position.set(p[0]*(corpoR/0.42),corpoY-0.12,p[1]*(corpoR/0.42));
  g.add(pivo);
  peca(pivo,new THREE.CylinderGeometry(0.07,0.06,alturaPerna,6),
   def.extra==='la'?cor2:cor,0,-alturaPerna/2,0);
  pernas.push(pivo);
 });
 // cabeca na frente (+z), com pescoco quando a especie pede
 var cabecaY=corpoY+0.34, cabecaZ=corpoR*1.28;
 if(def.extra==='pescoco'){
  var pescoco=peca(g,new THREE.CylinderGeometry(0.13,0.17,1.5,8),cor,
   0,corpoY+0.72,corpoR*0.95);
  pescoco.rotation.x=-0.35;
  cabecaY=corpoY+1.5; cabecaZ=corpoR*1.28+0.28;
 }
 var cabeca=new THREE.Group();
 cabeca.position.set(0,cabecaY,cabecaZ);
 g.add(cabeca);
 var cranio=peca(cabeca,new THREE.SphereGeometry(0.24,11,9),
  def.extra==='la'?cor2:cor,0,0,0);
 cranio.scale.set(0.9,0.95,1.15);
 var focinho=peca(cabeca,new THREE.BoxGeometry(0.24,0.2,0.34),
  def.extra==='crista'||def.extra==='asas'?material(0xe8a33d):cor2,
  0,-0.06,0.26);
 if(def.extra==='crista'||def.extra==='asas'){
  focinho.scale.set(0.7,0.6,1);
  var bico=peca(cabeca,new THREE.ConeGeometry(0.09,0.26,7),
   material(0xe8a33d),0,-0.04,0.42);
  bico.rotation.x=Math.PI/2;
 }
 peca(cabeca,new THREE.SphereGeometry(0.045,7,6),peleEscura,-0.15,0.07,0.17);
 peca(cabeca,new THREE.SphereGeometry(0.045,7,6),peleEscura,0.15,0.07,0.17);
 // orelhas genericas (menos quem tem detalhe proprio na cabeca)
 if(['la','crista','asas','casco','juba'].indexOf(def.extra)<0){
  var tamOrelha=def.extra==='orelhas'?0.42:0.18;
  [-1,1].forEach(function(lado){
   var orelha=peca(cabeca,new THREE.ConeGeometry(0.07,tamOrelha,6),cor,
    0.14*lado,0.22+tamOrelha/2,-0.03);
   orelha.rotation.z=-0.18*lado;
  });
 }
 if(def.extra==='la'){
  // la fofa: bolotas pelo corpo e no topo da cabeca
  [[0,0.32,0.1],[-0.3,0.14,-0.15],[0.3,0.14,-0.15],[0,0.2,-0.42],
   [-0.26,0.26,0.3],[0.26,0.26,0.3]].forEach(function(p){
   peca(g,new THREE.SphereGeometry(0.27,9,8),cor,p[0],corpoY+p[1],p[2]);
  });
  peca(cabeca,new THREE.SphereGeometry(0.17,9,8),cor,0,0.2,-0.02);
 }
 if(def.extra==='juba'){
  var juba=peca(cabeca,new THREE.SphereGeometry(0.38,11,9),cor2,0,0,-0.1);
  juba.scale.set(1,1.05,0.62);
 }
 if(def.extra==='tromba'){
  var tromba=peca(cabeca,new THREE.CylinderGeometry(0.09,0.055,0.95,8),cor,
   0,-0.42,0.34);
  tromba.rotation.x=0.28;
  [-1,1].forEach(function(lado){
   var orelhaG=peca(cabeca,new THREE.SphereGeometry(0.3,9,8),cor2,
    0.3*lado,0.02,-0.06);
   orelhaG.scale.set(0.28,1,0.85);
   var presa=peca(cabeca,new THREE.ConeGeometry(0.045,0.42,6),
    material(0xf5efdd),0.16*lado,-0.24,0.4);
   presa.rotation.x=1.15;
  });
 }
 if(def.extra==='chifres'||def.extra==='galhos'){
  [-1,1].forEach(function(lado){
   var chifre=peca(cabeca,new THREE.CylinderGeometry(0.03,0.045,0.5,6),
    material(0xe8dcc8),0.17*lado,0.38,-0.04);
   chifre.rotation.z=-0.5*lado;
   if(def.extra==='galhos'){
    var galho=peca(cabeca,new THREE.CylinderGeometry(0.02,0.03,0.34,5),
     material(0xe8dcc8),0.3*lado,0.55,-0.04);
    galho.rotation.z=-1.05*lado;
   }
  });
 }
 if(def.extra==='crista'){
  peca(cabeca,new THREE.SphereGeometry(0.11,8,7),cor2,0,0.26,0.02)
   .scale.set(0.45,1,1.25);
  var raboG=peca(g,new THREE.ConeGeometry(0.2,0.55,7),cor2,0,corpoY+0.3,-0.42);
  raboG.rotation.x=-0.7;
 }
 if(def.extra==='asas'){
  [-1,1].forEach(function(lado){
   var asa=peca(g,new THREE.SphereGeometry(0.3,9,7),cor2,0.34*lado,corpoY+0.1,-0.05);
   asa.scale.set(0.3,0.75,1.25);
   asa.rotation.z=0.35*lado;
  });
  var raboP=peca(g,new THREE.BoxGeometry(0.3,0.06,0.42),cor2,0,corpoY+0.12,-0.5);
  raboP.rotation.x=0.35;
 }
 if(def.extra==='casco'){
  var casco=peca(g,new THREE.SphereGeometry(0.46,12,9),cor2,0,corpoY+0.12,-0.04);
  casco.scale.set(1,0.62,1.2);
  peca(g,new THREE.SphereGeometry(0.3,10,8),cor,0,corpoY+0.3,-0.04)
   .scale.set(1,0.55,1.15);
 }
 if(def.extra==='corcova'){
  peca(g,new THREE.SphereGeometry(0.3,10,8),cor,0,corpoY+0.42,0.16)
   .scale.set(0.8,1,1);
  peca(g,new THREE.SphereGeometry(0.3,10,8),cor,0,corpoY+0.42,-0.34)
   .scale.set(0.8,1,1);
  var pescocoC=peca(g,new THREE.CylinderGeometry(0.12,0.16,0.85,8),cor,
   0,corpoY+0.45,corpoR*1.05);
  pescocoC.rotation.x=-0.5;
 }
 if(def.extra==='crina'){
  var crina=peca(g,new THREE.BoxGeometry(0.12,0.62,0.85),cor2,
   0,corpoY+0.52,corpoR*0.72);
  crina.rotation.x=0.55;
 }
 if(def.extra==='manchas'){
  [[-0.3,0.16,0.1],[0.32,0.05,-0.28],[0.1,0.34,-0.05]].forEach(function(p){
   var mancha=peca(g,new THREE.SphereGeometry(0.24,9,7),cor2,
    p[0],corpoY+p[1],p[2]);
   mancha.scale.set(0.55,0.8,1);
  });
  [-1,1].forEach(function(lado){
   var chifreV=peca(cabeca,new THREE.ConeGeometry(0.05,0.3,6),
    material(0xe8dcc8),0.2*lado,0.2,-0.02);
   chifreV.rotation.z=-1.1*lado;
  });
 }
 if(def.extra==='pescoco'){
  // manchas da girafa e ossinhos na cabeca
  [[-0.28,0.2,0.15],[0.3,0.05,-0.3],[0,0.36,-0.1],[-0.2,0.1,-0.45]]
   .forEach(function(p){
    var mancha=peca(g,new THREE.SphereGeometry(0.2,8,7),cor2,
     p[0],corpoY+p[1],p[2]);
    mancha.scale.set(0.5,0.8,1);
   });
  [-1,1].forEach(function(lado){
   peca(cabeca,new THREE.CylinderGeometry(0.035,0.045,0.24,6),cor2,
    0.11*lado,0.3,-0.02);
  });
 }
 // rabo (quem nao tem rabo proprio acima)
 if(['crista','asas','casco'].indexOf(def.extra)<0){
  var rabo=peca(g,new THREE.CylinderGeometry(0.035,0.05,0.55,6),
   def.extra==='la'?cor:cor2,0,corpoY+0.08,-corpoR*1.32);
  rabo.rotation.x=0.55;
  if(def.extra==='orelhas'&&def.tipo==='coelho')
   peca(g,new THREE.SphereGeometry(0.13,8,7),material(0xffffff),
    0,corpoY+0.05,-corpoR*1.35);
 }
 g.scale.set(def.escala,def.escala,def.escala);
 return {grupo:g,pernas:pernas,cabecaY:(cabecaY+0.1)*def.escala};
}
function criarArvore(g,x,z,escala){
 var arvore=new THREE.Group(); arvore.position.set(x,0,z);
 peca(arvore,new THREE.CylinderGeometry(0.16,0.3,1.6,7),material(0x7a4a21),0,0.8,0);
 [[0,2.3,0,0.95],[-0.55,1.8,0.2,0.65],[0.55,1.9,-0.15,0.7]].forEach(function(c){
  peca(arvore,new THREE.IcosahedronGeometry(c[3],0),material(0x3f7a34),c[0],c[1],c[2]);
 });
 arvore.scale.set(escala,escala,escala);
 g.add(arvore);
 return arvore;
}
function criarColina(g,x,z,raio,altura,cor){
 var colina=peca(g,new THREE.SphereGeometry(raio,16,12),material(cor),x,0,z);
 colina.scale.set(1,altura/raio,1);
 colina.castShadow=false;
 return colina;
}
// A arca de madeira ja pronta e grande (Genesis 6:14-16): casco de
// tabuas com faixas, tres andares sugeridos pelas faixas, janela
// correndo no alto, telhado e a porta aberta com a rampa descendo.
function construirArca(g){
 var arca=new THREE.Group();
 arca.position.set(0,0,Z_ARCA);
 g.add(arca);
 var madeira=material(0x8a5f36), madeiraEscura=material(0x6b4423),
     madeiraClara=material(0xa87c4a);
 // casco em camadas de tabuas, estreitando para cima e nas pontas
 var camadas=[
  {y:1.1,largura:15,compr:17,cor:madeiraEscura},
  {y:3.1,largura:16.4,compr:18.6,cor:madeira},
  {y:5.1,largura:16,compr:18.2,cor:madeiraClara},
  {y:7.0,largura:15,compr:17,cor:madeira}
 ];
 camadas.forEach(function(c){
  peca(arca,new THREE.BoxGeometry(c.largura,2.05,c.compr),c.cor,0,c.y,0);
 });
 // faixas horizontais dos tres andares + tabuas verticais
 [2.15,4.15,6.1].forEach(function(y){
  peca(arca,new THREE.BoxGeometry(16.7,0.32,18.9),madeiraEscura,0,y,0);
 });
 for(var i=-7;i<=7;i+=2){
  peca(arca,new THREE.BoxGeometry(0.34,7.6,0.18),madeiraEscura,i,4.1,-9.36);
  peca(arca,new THREE.BoxGeometry(0.18,7.6,0.34),madeiraEscura,-8.36,4.1,i*1.2);
  peca(arca,new THREE.BoxGeometry(0.18,7.6,0.34),madeiraEscura,8.36,4.1,i*1.2);
 }
 // proa e popa inclinadas
 [-1,1].forEach(function(lado){
  var ponta=peca(arca,new THREE.BoxGeometry(13.5,6.4,3.4),madeira,
   0,3.9,lado*10.1);
  ponta.rotation.x=lado*0.42;
 });
 // janela corrida no alto (6:16), acesa por dentro
 var janelaMat=material(0xffd98a,{emissive:0xcc8f2e,emissiveIntensity:0.55});
 peca(arca,new THREE.BoxGeometry(15.3,0.95,0.16),janelaMat,0,8.35,-8.62);
 peca(arca,new THREE.BoxGeometry(0.16,0.95,17.3),janelaMat,-7.72,8.35,0);
 peca(arca,new THREE.BoxGeometry(0.16,0.95,17.3),janelaMat,7.72,8.35,0);
 for(var j=-6;j<=6;j+=2)
  peca(arca,new THREE.BoxGeometry(0.22,0.95,0.2),madeiraEscura,j,8.35,-8.62);
 // telhado de duas aguas com beiral
 [-1,1].forEach(function(lado){
  var agua=peca(arca,new THREE.BoxGeometry(9.6,0.32,19.6),madeiraEscura,
   lado*4.05,10.15,0);
  agua.rotation.z=-lado*0.42;
 });
 peca(arca,new THREE.BoxGeometry(0.7,0.5,19.6),madeiraEscura,0,11.85,0);
 // porta aberta na frente (sul) com batente e folha encostada
 peca(arca,new THREE.BoxGeometry(4.4,5.2,0.3),material(0x2a1c10),0,3.4,-9.42);
 peca(arca,new THREE.BoxGeometry(4.9,0.45,0.42),madeiraEscura,0,6.15,-9.42);
 peca(arca,new THREE.BoxGeometry(0.45,5.4,0.42),madeiraEscura,-2.42,3.4,-9.42);
 peca(arca,new THREE.BoxGeometry(0.45,5.4,0.42),madeiraEscura,2.42,3.4,-9.42);
 var folha=peca(arca,new THREE.BoxGeometry(2.1,5.0,0.18),madeiraClara,
  -3.6,3.3,-9.7);
 folha.rotation.y=0.5;
 // rampa de tabuas descendo da porta ate o campo
 var rampa=new THREE.Group();
 rampa.position.set(0,0,-(Z_ARCA-Z_RAMPA));
 arca.add(rampa);
 var comprimentoRampa=Z_PORTA-Z_RAMPA+2.2;
 for(var t=0;t<9;t++){
  var tabua=peca(rampa,new THREE.BoxGeometry(4.6,0.22,1.15),
   t%2?madeira:madeiraClara,0,0,0);
  var frac=t/8;
  tabua.position.set(0,0.25+frac*2.55,frac*comprimentoRampa);
  tabua.rotation.x=-Math.atan2(2.55,comprimentoRampa);
 }
 [-1,1].forEach(function(lado){
  var trilho=peca(rampa,new THREE.BoxGeometry(0.24,0.5,comprimentoRampa+0.6),
   madeiraEscura,lado*2.35,1.55,comprimentoRampa/2);
  trilho.rotation.x=-Math.atan2(2.55,comprimentoRampa);
 });
 // anel dourado no pe da rampa: e ali que se entrega o animal
 var anel=peca(g,new THREE.RingGeometry(2.5,3.0,36),
  new THREE.MeshBasicMaterial({color:0xffd94d,transparent:true,opacity:0.85,
   side:THREE.DoubleSide,depthWrite:false}),0,0.09,Z_RAMPA+1.6);
 anel.rotation.x=-Math.PI/2; anel.castShadow=false;
 E.anelEntrega=anel;
 var rotulo=textoSprite('Arca de Noé','#5b3a1e');
 rotulo.scale.set(5.2,1.3,1);
 rotulo.position.set(0,13.6,-4);
 arca.add(rotulo);
 return arca;
}
function construirCena(){
 var aparelhoFraco=(window.matchMedia&&window.matchMedia('(pointer:coarse)').matches&&Math.min(window.innerWidth,window.innerHeight)<600);
 if(!E.renderer){
  // WebGL pode falhar em aparelho antigo: quem chama mostra o erro.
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
  E.camera=new THREE.PerspectiveCamera(58,window.innerWidth/window.innerHeight,0.25,420);
  ligarCamera();
  redimensionar();
 }
 if(E.grupoCena){
  E.scene.remove(E.grupoCena);
  disporObjeto(E.grupoCena);
 }
 E.animados=[]; E.obstaculos=[]; E.nuvens=[]; E.particulas=[];
 var g=new THREE.Group();
 E.grupoCena=g;
 E.scene.add(g);
 E.scene.background=new THREE.Color('#a8d0f0');
 E.scene.fog=new THREE.Fog(0xa8d0f0,75,190);
 var ambiente=new THREE.HemisphereLight(0xcfe8ff,0x8a9a6a,0.85);
 g.add(ambiente);
 E.ambiente=ambiente;
 var sol=new THREE.DirectionalLight(0xfff2d8,1.25);
 sol.position.set(20,32,0);
 sol.castShadow=QUALIDADE.nivel<2;
 sol.shadow.mapSize.set(aparelhoFraco?512:1024,aparelhoFraco?512:1024);
 sol.shadow.camera.left=-34; sol.shadow.camera.right=34;
 sol.shadow.camera.top=44; sol.shadow.camera.bottom=-44;
 sol.shadow.camera.far=110;
 g.add(sol); g.add(sol.target);
 E.sol=sol;
 // sol no ceu e nuvens que escurecem conforme a chuva se aproxima
 var astro=peca(g,new THREE.SphereGeometry(2.6,16,12),
  new THREE.MeshBasicMaterial({color:0xffd94d,fog:false}),34,28,95);
 astro.castShadow=false;
 E.astro=astro;
 var rngNuvem=rngComSemente(12345);
 for(var ni=0;ni<11;ni++){
  var nuvem=new THREE.Group();
  nuvem.position.set(-60+rngNuvem()*120,23+rngNuvem()*9,-40+rngNuvem()*130);
  var matNuvem=material(0xffffff);
  [[0,0,0,3.1],[2.9,-0.3,0,2.2],[-2.9,-0.3,0,2.1],[1.2,0.5,0.6,1.9]]
   .forEach(function(c){
    var m=peca(nuvem,new THREE.SphereGeometry(c[3],10,8),matNuvem,c[0],c[1],c[2]);
    m.scale.set(1,0.45,0.7); m.castShadow=false;
   });
  g.add(nuvem);
  E.nuvens.push({grupo:nuvem,mat:matNuvem,vel:0.25+rngNuvem()*0.5});
 }
 // campo verde em faixas + caminho de terra ate a rampa
 for(var z=-52;z<64;z+=4){
  var faixa=peca(g,new THREE.BoxGeometry(150,0.1,4),
   material(((z/4)%2===0)?0x7fae5a:0x6b9a4c),0,-0.05,z+2);
  faixa.castShadow=false;
 }
 var caminho=peca(g,new THREE.BoxGeometry(4.2,0.12,34),material(0xcbb27a),0,0.01,-1);
 caminho.castShadow=false;
 // lago a oeste, com margem de areia
 var margem=peca(g,new THREE.CylinderGeometry(10.5,10.5,0.14,28),
  material(0xe2cf9e),-30,0.02,-8);
 margem.castShadow=false;
 var lago=peca(g,new THREE.CylinderGeometry(9,9,0.18,28),
  material(0x3f92c9,{transparent:true,opacity:0.88,roughness:0.35}),-30,0.05,-8);
 lago.castShadow=false;
 E.espumas=[];
 for(var ei=0;ei<8;ei++){
  var espuma=peca(g,new THREE.BoxGeometry(2.4,0.05,0.34),
   new THREE.MeshBasicMaterial({color:0xeaf6ff,transparent:true,opacity:0.7}),
   -36+ei*1.8,0.16,-13+((ei*29)%90)/10);
  espuma.castShadow=false;
  E.espumas.push(espuma);
 }
 // montes ao redor do campo
 criarColina(g,-52,18,30,12,0x6b9a4c);
 criarColina(g,52,14,30,12,0x5d9a45);
 criarColina(g,-40,58,28,11,0x77854c);
 criarColina(g,42,60,28,11,0x6b9a4c);
 criarColina(g,0,92,46,14,0x8a9a5b);
 criarColina(g,-18,-74,42,12,0x7fae5a);
 criarColina(g,34,-68,36,11,0x6b9a4c);
 // a arca de madeira, pronta e grande
 construirArca(g);
 // arvores e rochas (com colisao), longe do caminho e da rampa
 var rngCena=rngComSemente(777);
 var tentativas=0, postas=0;
 while(postas<26&&tentativas<300){
  tentativas++;
  var ax=-44+rngCena()*88, az=-42+rngCena()*84;
  if(Math.abs(ax)<8&&az>-20&&az<24) continue;       // caminho/rampa
  if(Math.abs(ax)<13&&az>14) continue;              // volta da arca
  if(distancia(ax,az,-30,-8)<12.5) continue;        // lago
  if(distancia(ax,az,0,Z_JOGADOR)<5) continue;
  var arvore=criarArvore(g,ax,az,1+rngCena()*0.7);
  E.obstaculos.push({x:ax,z:az,r:0.7});
  E.animados.push({tipo:'arvore',obj:arvore,fase:rngCena()*6});
  postas++;
 }
 for(var ri=0;ri<12;ri++){
  var rx=-40+rngCena()*80, rz=-38+rngCena()*76;
  if(Math.abs(rx)<6&&rz>-20&&rz<24) continue;
  if(Math.abs(rx)<12&&rz>14) continue;
  var rocha=peca(g,new THREE.IcosahedronGeometry(0.8,0),material(0x8d8d8d),rx,0.42,rz);
  rocha.scale.set(1.15,0.8,0.95); rocha.rotation.y=rx*rz;
  E.obstaculos.push({x:rx,z:rz,r:0.95});
 }
 // flores e tufos de capim para o campo nao ficar vazio
 for(var fi=0;fi<60;fi++){
  var fx=-42+rngCena()*84, fz=-40+rngCena()*80;
  if(Math.abs(fx)<3&&fz>-18&&fz<18) continue;
  var corFlor=[0xffd94d,0xffffff,0xe88ab0,0xb48ae0][fi%4];
  var flor=peca(g,new THREE.SphereGeometry(0.13,7,6),material(corFlor),fx,0.3,fz);
  flor.castShadow=false;
  peca(g,new THREE.CylinderGeometry(0.025,0.025,0.3,5),material(0x3f7a34),fx,0.15,fz)
   .castShadow=false;
 }
 // chuva leve (pontos caindo), aparece quando o tempo esta acabando
 var totalGotas=700;
 var posGotas=new Float32Array(totalGotas*3);
 for(var gi=0;gi<totalGotas;gi++){
  posGotas[gi*3]=-45+Math.random()*90;
  posGotas[gi*3+1]=Math.random()*26;
  posGotas[gi*3+2]=-45+Math.random()*90;
 }
 var geoChuva=new THREE.BufferGeometry();
 geoChuva.setAttribute('position',new THREE.BufferAttribute(posGotas,3));
 E.chuva=new THREE.Points(geoChuva,new THREE.PointsMaterial({
  color:0xcfe4ff,size:0.32,transparent:true,opacity:0}));
 E.chuva.visible=false;
 E.chuva.frustumCulled=false;
 g.add(E.chuva);
 // grupo dos animais (trocado a cada fase) e o jogador local
 E.grupoAnimais=new THREE.Group();
 g.add(E.grupoAnimais);
 criarJogadorLocal();
 // corda do animal grande (cilindro fino esticado mao -> pescoco)
 E.corda=peca(g,new THREE.CylinderGeometry(0.035,0.035,1,6),
  material(0x8a6a42),0,-10,0);
 E.corda.visible=false;
 atualizarCamera(0);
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
function criarJogadorLocal(){
 if(E.jogador){
  E.grupoCena.remove(E.jogador.grupo);
  disporObjeto(E.jogador.grupo);
 }
 var def=PERSONAGENS[E.personagem];
 E.jogador=criarPessoa(def);
 E.jogador.grupo.position.set(E.x,E.y,E.z);
 var rotulo=textoSprite(def.nome);
 rotulo.position.set(0,2.5,0);
 E.jogador.grupo.add(rotulo);
 E.grupoCena.add(E.jogador.grupo);
}
// Monta a fase: posicoes sorteadas pela semente (iguais para a sala
// inteira), total = 7 x jogadores. opcoes: {semente, jogadores, tempo,
// entreguesIds, carregados} — os dois ultimos para quem entra depois.
function montarFase(indice,opcoes){
 opcoes=opcoes||{};
 E.fase=indice;
 var fase=FASES[indice];
 var jogadores=clamp(opcoes.jogadores||1,1,4);
 E.totalAnimais=ANIMAIS_POR_JOGADOR*jogadores;
 E.semente=opcoes.semente||Math.floor(Math.random()*1e9);
 E.x=0; E.z=Z_JOGADOR; E.y=0; E.vy=0; E.noChao=true; E.passo=0;
 E.yaw=0; E.pitch=0.42; E.direcao=0; E.correr=false;
 E.teclas={}; E.joy.x=0; E.joy.y=0;
 E.carregando=null; E.entregues=0; E.entreguesMeus=0; E.faseEncerrada=false;
 E.tempoTotal=fase.tempo;
 E.tempoRestante=(typeof opcoes.tempo==='number')?opcoes.tempo:fase.tempo;
 E.ultimoSegundoHud=-1;
 // limpa os animais da fase anterior
 if(E.grupoAnimais){
  while(E.grupoAnimais.children.length){
   var filho=E.grupoAnimais.children[0];
   E.grupoAnimais.remove(filho);
   disporObjeto(filho);
  }
 }
 E.animais=[];
 var rng=rngComSemente(E.semente);
 // sorteia um ponto por casal; o par fica pertinho um do outro
 var pontosCasal=[];
 var totalCasais=Math.ceil(E.totalAnimais/2);
 for(var c=0;c<totalCasais;c++){
  var px=0,pz=0,ok=false,vezes=0;
  while(!ok&&vezes<80){
   vezes++;
   var ang=rng()*Math.PI*2;
   var raio=fase.raioMin+rng()*(fase.raioMax-fase.raioMin);
   px=Math.sin(ang)*raio;
   pz=-4+Math.cos(ang)*raio*0.9;
   ok=Math.abs(px)<LIMITE-3&&pz>-LIMITE+3&&pz<16&&
      !(Math.abs(px)<13&&pz>10)&&            // nao dentro da arca/rampa
      distancia(px,pz,-30,-8)>12&&           // nao dentro do lago
      distancia(px,pz,0,Z_JOGADOR)>6;
   if(ok) for(var q=0;q<pontosCasal.length;q++)
    if(distancia(px,pz,pontosCasal[q].x,pontosCasal[q].z)<6){ ok=false; break; }
  }
  pontosCasal.push({x:px,z:pz});
 }
 for(var i=0;i<E.totalAnimais;i++){
  var casal=Math.floor(i/2);
  var def=TIPOS_ANIMAL[casal%TIPOS_ANIMAL.length];
  var base=pontosCasal[casal];
  var lado=(i%2===0)?-0.9:0.9;
  var ax=clamp(base.x+lado+(rng()-0.5)*1.2,-LIMITE+2,LIMITE-2);
  var az=clamp(base.z+(rng()-0.5)*1.6,-LIMITE+2,15);
  var modelo=criarAnimal(def);
  modelo.grupo.position.set(ax,0,az);
  var dir=rng()*Math.PI*2;
  modelo.grupo.rotation.y=dir;
  E.grupoAnimais.add(modelo.grupo);
  E.animais.push({
   id:i,casal:casal,tipo:def.tipo,nome:def.nome,emoji:def.emoji,
   pequeno:def.pequeno,escala:def.escala,modelo:modelo,
   x:ax,z:az,y:0,direcao:dir,passo:rng()*6,
   estado:'livre',dono:null,pegoEm:0,
   alvoX:ax,alvoZ:az,espera:rng()*3,
   hostX:ax,hostZ:az,hostDir:dir,animEntrega:0
  });
 }
 // quem entra depois: aplica o que ja foi entregue/carregado na sala
 if(opcoes.entreguesIds) opcoes.entreguesIds.forEach(function(id){
  var a=E.animais[id];
  if(a&&a.estado!=='entregue'){
   a.estado='entregue'; a.modelo.grupo.visible=false; E.entregues++;
  }
 });
 if(opcoes.carregados) for(var cid in opcoes.carregados){
  var ca=E.animais[Number(cid)];
  if(ca&&ca.estado==='livre'){
   ca.estado='carregado'; ca.dono=opcoes.carregados[cid];
   if(ca.dono===E.multi.meuId) E.carregando=ca.id;
  }
 }
 if(E.corda) E.corda.visible=false;
 atualizarHud();
 atualizarBotaoAcao();
 atualizarCeu(0);
}
// Altura do chao: a rampa sobe ate a porta; o resto e plano.
function alturaChao(x,z){
 if(Math.abs(x)<2.7&&z>Z_RAMPA&&z<Z_PORTA+0.5)
  return clamp((z-Z_RAMPA)/(Z_PORTA-Z_RAMPA),0,1)*2.8;
 return 0;
}
function animalPerto(){
 var melhor=null,menor=2.6;
 E.animais.forEach(function(a){
  if(a.estado!=='livre') return;
  var d=distancia(E.x,E.z,a.x,a.z);
  if(d<menor){ menor=d; melhor=a; }
 });
 return melhor;
}
function pertoDaRampa(x,z){
 return Math.abs(x)<4.2&&z>Z_RAMPA-1.5&&z<Z_PORTA+1;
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
 // Na sala, pausar nao para o mundo dos outros: o tempo continua.
 var mundoAndando=E.modo==='jogando'||(E.modo==='pausa'&&E.multi.ativo);
 if(mundoAndando&&!E.faseEncerrada){
  if(E.modo==='jogando') atualizarMovimento(dt);
  atualizarAnimais(dt);
  atualizarTempo(dt);
  atualizarMulti(dt);
 }
 if(E.modo==='jogando'||(E.modo==='pausa'&&E.multi.ativo))
  salvarSnapshotThrottle();
 var cenaViva=E.modo==='jogando'||(E.modo==='pausa'&&E.multi.ativo);
 vigiarFps(agora,dt*1000,cenaViva);
 if(cenaViva||E._modoRenderizado!==E.modo){
  animarCena(dt);
  if(E.renderer&&E.scene&&E.camera) E.renderer.render(E.scene,E.camera);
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
 E.andando=mag>0.12;
 if(E.andando){
  if(mag>1){ frente/=mag; lado/=mag; mag=1; }
  // movimento relativo a camera; joystick nunca gira a camera
  var sen=Math.sin(E.yaw), cos=Math.cos(E.yaw);
  var dx=(sen*frente-cos*lado), dz=(cos*frente+sen*lado); // direita da tela = direita do personagem
  var vel=(E.correr?12.5:7.2)*mag;
  if(E.carregando!==null&&!E.animais[E.carregando].pequeno) vel*=0.82;
  E.x=clamp(E.x+dx*vel*dt,-LIMITE,LIMITE);
  E.z=clamp(E.z+dz*vel*dt,-LIMITE,Z_PORTA+0.4);
  E.passo+=dt*(E.correr?13:10)*mag;
  var alvo=Math.atan2(dx,dz);
  var dif=((alvo-E.direcao+Math.PI*3)%(Math.PI*2))-Math.PI;
  E.direcao+=dif*Math.min(1,dt*12);
 }
 var chao=alturaChao(E.x,E.z);
 if(!E.noChao){
  E.y+=E.vy*dt; E.vy-=28*dt;
  if(E.y<=chao){ E.y=chao; E.vy=0; E.noChao=true; }
 }else E.y=chao;
 // colisao com arvores/rochas: desliza ao redor
 E.obstaculos.forEach(function(o){
  var d=distancia(E.x,E.z,o.x,o.z), min=o.r+0.45;
  if(d>0.001&&d<min){
   E.x=o.x+(E.x-o.x)/d*min;
   E.z=o.z+(E.z-o.z)/d*min;
  }
 });
 // nao atravessa o casco da arca (a rampa no meio e o caminho)
 if(E.z>Z_PORTA-1.2&&Math.abs(E.x)>2.7) E.z=Z_PORTA-1.2;
 atualizarBotaoAcao();
}
function atualizarTempo(dt){
 if(E.modo!=='jogando'&&!(E.modo==='pausa'&&E.multi.ativo)) return;
 E.tempoRestante-=dt;
 var segundo=Math.ceil(E.tempoRestante);
 if(segundo!==E.ultimoSegundoHud){
  E.ultimoSegundoHud=segundo;
  atualizarHud();
  if(segundo===60) mostrarFala('As nuvens estão fechando... falta 1 minuto para a chuva!',4);
  if(segundo===30) mostrarFala('A chuva está chegando! Corre, mas sem assustar os animais!',4);
 }
 atualizarCeu(dt);
 if(E.tempoRestante<=0){
  if(!E.multi.ativo||E.multi.host){
   E.tempoRestante=0;
   enviarMulti('tempo-esgotado',{fase:E.fase});
   tempoEsgotado();
  }else if(E.tempoRestante<-3){ // anfitriao nao avisou: encerra aqui
   E.tempoRestante=0;
   tempoEsgotado();
  }
 }
}
// Ceu, nuvens, vento e chuva conforme o relogio da fase.
function atualizarCeu(dt){
 if(!E.scene) return;
 var fase=FASES[E.fase];
 var frac=clamp(1-E.tempoRestante/Math.max(1,E.tempoTotal),0,1);
 var escuro=clamp((frac-0.25)/0.75,0,1); // 0 claro -> 1 fechado
 var ceuClaro=new THREE.Color('#a8d0f0'), ceuEscuro=new THREE.Color('#54657a');
 var ceu=ceuClaro.clone().lerp(ceuEscuro,escuro);
 E.scene.background.copy(ceu);
 if(E.scene.fog) E.scene.fog.color.copy(ceu);
 if(E.sol) E.sol.intensity=1.25-escuro*0.7;
 if(E.ambiente) E.ambiente.intensity=0.85-escuro*0.3;
 if(E.astro) E.astro.material.color.setHex(escuro>0.6?0xd8d3c4:0xffd94d);
 var corNuvem=new THREE.Color(0xffffff).lerp(new THREE.Color(0x4d5866),escuro);
 E.nuvens.forEach(function(n){
  n.mat.color.copy(corNuvem);
  if(dt>0){
   n.grupo.position.x+=dt*n.vel*(1+escuro*2.4); // vento aperta no fim
   if(n.grupo.position.x>75) n.grupo.position.x=-75;
  }
 });
 // chuva leve no fim (mais cedo na fase 3)
 var chovendo=frac>1-fase.chuvaEm&&E.modo==='jogando';
 if(E.chuva){
  E.chuva.visible=chovendo;
  if(chovendo){
   E.chuva.material.opacity=clamp((frac-(1-fase.chuvaEm))/fase.chuvaEm,0,1)*0.75;
   var pos=E.chuva.geometry.attributes.position;
   for(var i=0;i<pos.count;i++){
    var y=pos.getY(i)-dt*17;
    if(y<0) y=26;
    pos.setY(i,y);
   }
   pos.needsUpdate=true;
  }
 }
}
function posicaoDeQuemCarrega(donoId){
 if(donoId===E.multi.meuId||!E.multi.ativo)
  return {x:E.x,z:E.z,y:E.y,direcao:E.direcao,andando:E.andando,passo:E.passo};
 var r=E.multi.remotos[donoId];
 if(r) return {x:r.x,z:r.z,y:r.y||0,direcao:r.direcao,andando:r.andando,passo:r.passo};
 return null;
}
function atualizarAnimais(dt){
 var fase=FASES[E.fase];
 var souAutoridade=!E.multi.ativo||E.multi.host;
 E.animais.forEach(function(a){
  var grupo=a.modelo.grupo;
  var andando=false;
  if(a.estado==='entregue'){
   if(a.animEntrega>0){
    // entra pela porta e some la dentro
    a.animEntrega+=dt;
    var t=clamp(a.animEntrega/1.1,0,1);
    grupo.position.set(a.x*(1-t),2.8*t+Math.abs(Math.sin(t*9))*0.08,
     a.z+(Z_PORTA+1.6-a.z)*t);
    grupo.rotation.y=Math.atan2(0-a.x,Z_PORTA+1.6-a.z);
    var esc=a.escala*(1-t*0.35);
    grupo.scale.set(esc,esc,esc);
    andando=true;
    if(t>=1){ a.animEntrega=0; grupo.visible=false; }
   }
  }else if(a.estado==='carregado'){
   var dono=posicaoDeQuemCarrega(a.dono);
   if(dono){
    if(a.pequeno){
     // no colo, visivel nos bracos, de frente para quem carrega
     var fx=Math.sin(dono.direcao), fz=Math.cos(dono.direcao);
     a.x=dono.x+fx*0.58; a.z=dono.z+fz*0.58;
     a.y=dono.y+1.02+Math.sin(E.tempo*3+a.id)*0.03;
     a.direcao=dono.direcao;
     grupo.position.set(a.x,a.y,a.z);
     grupo.rotation.y=a.direcao;
    }else{
     // grande: vem atras, puxado pela corda
     var bx=dono.x-Math.sin(dono.direcao)*2.3;
     var bz=dono.z-Math.cos(dono.direcao)*2.3;
     var d=distancia(a.x,a.z,bx,bz);
     if(d>0.15){
      var vel=Math.min(d,dt*(d>3.4?8.5:5.2));
      var dirAlvo=Math.atan2(bx-a.x,bz-a.z);
      var dif=((dirAlvo-a.direcao+Math.PI*3)%(Math.PI*2))-Math.PI;
      a.direcao+=dif*Math.min(1,dt*7);
      a.x+=(bx-a.x)/d*vel; a.z+=(bz-a.z)/d*vel;
      andando=d>0.5;
     }
     a.y=alturaChao(a.x,a.z);
     grupo.position.set(a.x,a.y+Math.abs(Math.sin(a.passo))*0.05,a.z);
     grupo.rotation.y=a.direcao;
    }
   }
  }else if(souAutoridade){
   // livre: vaga devagar pelo campo; foge um pouco de quem corre perto
   var fugindo=null;
   if(fase.fuga>0){
    var corredores=[];
    if(E.correr&&E.andando) corredores.push({x:E.x,z:E.z});
    for(var rid in E.multi.remotos){
     var r=E.multi.remotos[rid];
     if(r.correndo&&r.andando) corredores.push(r);
    }
    for(var ci=0;ci<corredores.length;ci++){
     if(distancia(a.x,a.z,corredores[ci].x,corredores[ci].z)<5){
      fugindo=corredores[ci]; break;
     }
    }
   }
   if(fugindo){
    var fdir=Math.atan2(a.x-fugindo.x,a.z-fugindo.z);
    a.direcao=fdir;
    a.x=clamp(a.x+Math.sin(fdir)*fase.fuga*dt,-LIMITE+2,LIMITE-2);
    a.z=clamp(a.z+Math.cos(fdir)*fase.fuga*dt,-LIMITE+2,15);
    andando=true;
   }else{
    a.espera-=dt;
    var da=distancia(a.x,a.z,a.alvoX,a.alvoZ);
    if(da<0.6||a.espera<-6){
     a.espera=1.5+Math.random()*3.5;
     var ang=Math.random()*Math.PI*2, raio=2+Math.random()*5;
     a.alvoX=clamp(a.x+Math.sin(ang)*raio,-LIMITE+3,LIMITE-3);
     a.alvoZ=clamp(a.z+Math.cos(ang)*raio,-LIMITE+3,14);
     if(Math.abs(a.alvoX)<12&&a.alvoZ>9) a.alvoZ=9;
     if(distancia(a.alvoX,a.alvoZ,-30,-8)<11) a.alvoX=-16;
    }else if(a.espera<0){
     var dirAlvo2=Math.atan2(a.alvoX-a.x,a.alvoZ-a.z);
     var dif2=((dirAlvo2-a.direcao+Math.PI*3)%(Math.PI*2))-Math.PI;
     a.direcao+=dif2*Math.min(1,dt*3);
     a.x+=Math.sin(a.direcao)*fase.velAnimal*dt;
     a.z+=Math.cos(a.direcao)*fase.velAnimal*dt;
     andando=true;
    }
   }
   grupo.position.set(a.x,Math.abs(Math.sin(a.passo))*0.04,a.z);
   grupo.rotation.y=a.direcao;
  }else{
   // convidado: segue a posicao que o anfitriao transmite, suave
   var dx=a.hostX-a.x, dz=a.hostZ-a.z;
   var distHost=Math.hypot(dx,dz);
   var passoLerp=Math.min(1,dt*4);
   a.x+=dx*passoLerp; a.z+=dz*passoLerp;
   var dif3=((a.hostDir-a.direcao+Math.PI*3)%(Math.PI*2))-Math.PI;
   a.direcao+=dif3*Math.min(1,dt*5);
   andando=distHost>0.25;
   grupo.position.set(a.x,Math.abs(Math.sin(a.passo))*0.04,a.z);
   grupo.rotation.y=a.direcao;
  }
  if(andando) a.passo+=dt*(a.pequeno?11:8);
  a.modelo.pernas.forEach(function(perna,idx){
   perna.rotation.x=andando?Math.sin(a.passo+(idx%2)*Math.PI)*0.7:0;
  });
 });
 atualizarCorda();
}
function atualizarCorda(){
 var a=(E.carregando!==null)?E.animais[E.carregando]:null;
 posicionarCorda(E.corda,{x:E.x,z:E.z,y:E.y,direcao:E.direcao},
  (a&&!a.pequeno&&a.estado==='carregado')?a:null);
}
function posicionarCorda(corda,dono,a){
 if(!corda) return;
 if(!a){ corda.visible=false; return; }
 // da mao direita (atras) ate o pescoco do animal
 var mao={x:dono.x+Math.cos(dono.direcao)*0.42-Math.sin(dono.direcao)*0.25,
  y:dono.y+0.95,
  z:dono.z-Math.sin(dono.direcao)*0.42-Math.cos(dono.direcao)*0.25};
 var pescoco={x:a.x+Math.sin(a.direcao)*0.55*a.escala,
  y:a.y+a.modelo.cabecaY*0.82,
  z:a.z+Math.cos(a.direcao)*0.55*a.escala};
 var meio={x:(mao.x+pescoco.x)/2,y:(mao.y+pescoco.y)/2-0.12,
  z:(mao.z+pescoco.z)/2};
 var comprimento=distancia(mao.x,mao.z,pescoco.x,pescoco.z);
 corda.visible=true;
 corda.position.set(meio.x,meio.y,meio.z);
 corda.scale.set(1,Math.max(0.1,comprimento),1);
 corda.rotation.set(0,0,0);
 corda.rotateY(Math.atan2(pescoco.x-mao.x,pescoco.z-mao.z));
 corda.rotateX(Math.PI/2-Math.atan2(pescoco.y-mao.y,comprimento));
}
function animarCena(dt){
 if(!E.jogador) return;
 if(E.cam.id===null&&(Math.abs(E.camVelYaw)>0.001||Math.abs(E.camVelPitch)>0.001)){
  E.yaw+=E.camVelYaw*dt;
  E.pitch=clamp(E.pitch+E.camVelPitch*dt,0.14,1.05);
  var freio=Math.pow(0.02,dt);
  E.camVelYaw*=freio; E.camVelPitch*=freio;
 }
 var segurando=null;
 if(E.carregando!==null)
  segurando=E.animais[E.carregando].pequeno?'colo':'corda';
 E.jogador.grupo.position.set(E.x,E.y,E.z);
 E.jogador.grupo.rotation.y=E.direcao;
 animarPessoa(E.jogador,E.passo,E.andando&&E.modo==='jogando',E.tempo,
  E.correr?1.8:1,segurando);
 if(E.andando&&E.modo==='jogando')
  E.jogador.grupo.position.y+=Math.abs(Math.cos(E.passo))*0.07;
 // jogadores remotos: interpolacao suave ate a ultima posicao recebida
 for(var rid in E.multi.remotos){
  var r=E.multi.remotos[rid];
  if(!r.modelo) continue;
  var t=Math.min(1,dt*9);
  r.x+=(r.alvoX-r.x)*t; r.z+=(r.alvoZ-r.z)*t; r.y+=(r.alvoY-r.y)*t;
  var dif=((r.alvoDir-r.direcao+Math.PI*3)%(Math.PI*2))-Math.PI;
  r.direcao+=dif*t;
  if(r.andando) r.passo+=dt*(r.correndo?13:10);
  r.modelo.grupo.position.set(r.x,r.y,r.z);
  r.modelo.grupo.rotation.y=r.direcao;
  var segRemoto=null;
  if(r.carregando!==null&&r.carregando!==undefined&&E.animais[r.carregando])
   segRemoto=E.animais[r.carregando].pequeno?'colo':'corda';
  animarPessoa(r.modelo,r.passo,r.andando,E.tempo,r.correndo?1.8:1,segRemoto);
  var animalRemoto=(r.carregando!==null&&r.carregando!==undefined)?
   E.animais[r.carregando]:null;
  posicionarCorda(r.corda,r,
   (animalRemoto&&!animalRemoto.pequeno&&animalRemoto.estado==='carregado')?
   animalRemoto:null);
 }
 if(E.anelEntrega){
  var pulso=1+Math.sin(E.tempo*2.6)*0.06;
  E.anelEntrega.scale.set(pulso,pulso,1);
  E.anelEntrega.material.opacity=(E.carregando!==null)?0.95:0.45;
 }
 if(E.espumas) E.espumas.forEach(function(espuma,i){
  espuma.position.x+=dt*(0.5+(i%3)*0.25);
  if(espuma.position.x>-21) espuma.position.x=-38;
 });
 var vento=FASES[E.fase].chuvaEm>0.25?0.05:0.02;
 E.animados.forEach(function(an){
  if(an.tipo==='arvore')
   an.obj.rotation.z=Math.sin(E.tempo*1.4+an.fase)*vento*(1+ (1-E.tempoRestante/Math.max(1,E.tempoTotal)));
 });
 // particulas de celebracao na porta
 for(var pi=E.particulas.length-1;pi>=0;pi--){
  var p=E.particulas[pi];
  p.vida-=dt;
  p.mesh.position.x+=p.vx*dt;
  p.mesh.position.y+=p.vy*dt;
  p.mesh.position.z+=p.vz*dt;
  p.vy-=7*dt;
  p.mesh.rotation.x+=dt*6; p.mesh.rotation.y+=dt*5;
  if(p.vida<=0){
   E.grupoCena.remove(p.mesh);
   disporObjeto(p.mesh);
   E.particulas.splice(pi,1);
  }
 }
 if(E.sol){
  E.sol.position.set(E.x+20,32,E.z+12);
  E.sol.target.position.set(E.x,0,E.z);
 }
 atualizarCamera(dt);
}
function atualizarCamera(dt){
 if(!E.camera) return;
 var sen=Math.sin(E.yaw), cos=Math.cos(E.yaw);
 var distH=E.distCam*Math.cos(E.pitch);
 var cx=E.x-sen*distH, cz=E.z-cos*distH;
 var cy=1.7+E.distCam*Math.sin(E.pitch);
 if(dt>0&&E.camera.position.lengthSq()>0){
  var t=Math.min(1,dt*7);
  E.camera.position.x+=(cx-E.camera.position.x)*t;
  E.camera.position.y+=(cy-E.camera.position.y)*t;
  E.camera.position.z+=(cz-E.camera.position.z)*t;
 }else E.camera.position.set(cx,cy,cz);
 E.camera.lookAt(E.x+sen*2,1.8,E.z+cos*2);
}
// Som simples de celebracao (WebAudio, sem arquivo). Falha em silencio.
function tocarSom(notas){
 // alarido desligado = silencio tambem na celebracao
 if(typeof alaridoLigado==='function'&&!alaridoLigado()) return;
 try{
  if(!E.audio){
   var AC=window.AudioContext||window.webkitAudioContext;
   if(!AC) return;
   E.audio=new AC();
  }
  if(E.audio.state==='suspended'){
   var promessa=E.audio.resume();
   if(promessa&&promessa.catch) promessa.catch(function(){});
  }
  var agora=E.audio.currentTime;
  notas.forEach(function(freq,i){
   var osc=E.audio.createOscillator();
   var ganho=E.audio.createGain();
   osc.type='sine'; osc.frequency.value=freq;
   ganho.gain.setValueAtTime(0.16,agora+i*0.13);
   ganho.gain.exponentialRampToValueAtTime(0.001,agora+i*0.13+0.34);
   osc.connect(ganho); ganho.connect(E.audio.destination);
   osc.start(agora+i*0.13); osc.stop(agora+i*0.13+0.36);
  });
 }catch(e){}
}
function celebrarNaPorta(){
 tocarSom([523,659,784]);
 var cores=[0xffd94d,0x2ecc71,0x1a73c9,0xe88ab0,0xff8a3d];
 for(var i=0;i<26;i++){
  var pedaco=peca(E.grupoCena,new THREE.BoxGeometry(0.16,0.16,0.03),
   material(cores[i%cores.length]),0,3.6,Z_PORTA-1);
  pedaco.castShadow=false;
  E.particulas.push({mesh:pedaco,vida:1.4+Math.random()*0.7,
   vx:(Math.random()-0.5)*5,vy:2.6+Math.random()*2.6,
   vz:-1-Math.random()*2.5});
 }
}

// ===== Pegar e entregar (botao contextual / tecla E) =====
function atualizarBotaoAcao(){
 var btn=document.getElementById('ja-acao');
 if(!btn||E.modo!=='jogando') return;
 var texto=null;
 if(E.carregando!==null){
  var a=E.animais[E.carregando];
  if(pertoDaRampa(E.x,E.z)) texto='Entregar '+a.emoji+' na arca';
 }else{
  var perto=animalPerto();
  if(perto) texto='Pegar '+perto.emoji+' '+perto.nome.toLowerCase();
 }
 btn.style.display=texto?'block':'none';
 if(texto) btn.textContent=texto;
 atualizarHud();
}
function acaoBaixo(){
 if(!E||E.modo!=='jogando'||E.faseEncerrada) return;
 if(E.carregando!==null){
  if(pertoDaRampa(E.x,E.z)) entregarAnimal(E.animais[E.carregando],true);
  return;
 }
 var perto=animalPerto();
 if(perto) pegarAnimal(perto,true);
}
function pegarAnimal(a,local){
 if(!a||a.estado!=='livre') return false;
 a.estado='carregado';
 a.dono=E.multi.meuId;
 a.pegoEm=Date.now();
 E.carregando=a.id;
 tocarSom([440,587]);
 mostrarFala(a.pequeno?
  'Você pegou '+a.emoji+' '+a.nome.toLowerCase()+' no colo. Leve até a rampa da arca!':
  'Você pegou a corda de '+a.emoji+' '+a.nome.toLowerCase()+'. Puxe com carinho até a rampa!',3.5);
 if(local) enviarMulti('pegar',{animal:a.id,por:E.multi.meuId,em:a.pegoEm});
 atualizarBotaoAcao();
 atualizarHud();
 return true;
}
function entregarAnimal(a,local){
 if(!a||a.estado!=='carregado') return;
 a.estado='entregue';
 a.animEntrega=0.0001;
 a.dono=null;
 if(E.carregando===a.id) E.carregando=null;
 E.entregues++;
 if(local){
  E.entreguesMeus=(E.entreguesMeus||0)+1;
  var p=obterProgresso();
  p.pontos=(p.pontos||0)+1; // cada animal entregue = +1, toda vez
  salvarProgresso(p);
  enviarMulti('entregar',{animal:a.id,por:E.multi.meuId,
   entregues:E.entregues});
 }
 celebrarNaPorta();
 var casais=casaisCompletos();
 mostrarFala(a.emoji+' '+a.nome+' entrou na arca! '+E.entregues+' de '+
  E.totalAnimais+' animais · '+casais+(casais===1?' casal completo.':' casais completos.'),3.5);
 atualizarBotaoAcao();
 atualizarHud();
 if(E.entregues>=E.totalAnimais&&!E.faseEncerrada){
  E.faseEncerrada=true;
  snapshotFaseCompleta();
  var sessao=E;
  var timer=setTimeout(function(){
   if(E===sessao&&E.rodando) mostrarVitoria();
  },1600);
  E.timers.push(timer);
 }
}
function tempoEsgotado(){
 if(E.faseEncerrada) return;
 E.faseEncerrada=true;
 // a chuva chegou: continuar depois e tentar esta fase de novo
 gravarSnapshot(E.fase,null);
 var p=obterProgresso();
 p.tentativas=(p.tentativas||0)+1;
 p=salvarProgresso(p);
 definirModo('tempo');
 var caixa=caixaPainel(true);
 var texto=caixaCenaTexto(caixa);
 texto.appendChild(el('h3','','A chuva chegou 🌧️'));
 texto.appendChild(el('p','ja-historia',
  'As primeiras gotas começaram a cair e ainda faltavam animais no campo — '+
  E.entregues+' de '+E.totalAnimais+' já estavam dentro da arca. '+
  'Não faz mal: Noé também teve que ter paciência e cuidado com cada animal. '+
  'Respire, olhe onde os casais estão e tente de novo.'));
 texto.appendChild(el('p','ja-ref',
  'Tentativas até aqui: '+(p.tentativas||0)+'.'));
 var botoes=[];
 if(!E.multi.ativo||E.multi.host){
  botoes.push({texto:'Tentar de novo',classe:'ja-azul',fn:function(){
   recomecarFase();
  }});
 }else{
  texto.appendChild(el('p','ja-objetivo',
   'Esperando o anfitrião da sala começar de novo...'));
 }
 botoes.push(botaoAviso(tempoEsgotadoDeNovo));
 botoes.push({texto:'Sair',classe:'ja-preto',fn:function(){ fecharInterno(true); }});
 linhaBotoes(caixa,botoes);
}
// Voltar do aviso sem somar tentativa outra vez.
function tempoEsgotadoDeNovo(){
 definirModo('tempo');
 var caixa=caixaPainel(true);
 var texto=caixaCenaTexto(caixa);
 texto.appendChild(el('h3','','A chuva chegou 🌧️'));
 texto.appendChild(el('p','ja-historia',
  'Ainda faltavam animais no campo. Tente de novo, com calma e cuidado.'));
 var botoes=[];
 if(!E.multi.ativo||E.multi.host)
  botoes.push({texto:'Tentar de novo',classe:'ja-azul',fn:function(){
   recomecarFase();
  }});
 botoes.push(botaoAviso(tempoEsgotadoDeNovo));
 botoes.push({texto:'Sair',classe:'ja-preto',fn:function(){ fecharInterno(true); }});
 linhaBotoes(caixa,botoes);
}
function recomecarFase(){
 var jogadores=E.multi.ativo?clamp(E.multi.presenca.length||1,1,4):1;
 var semente=Math.floor(Math.random()*1e9);
 montarFase(E.fase,{semente:semente,jogadores:jogadores});
 if(E.multi.ativo&&E.multi.host)
  enviarMulti('inicio',payloadInicio(semente,jogadores));
 comecarJogando();
}
function comecarJogando(){
 definirModo('jogando');
 atualizarHud();
 atualizarBotaoAcao();
 var fase=FASES[E.fase];
 mostrarFala(fase.titulo+': leve '+E.totalAnimais+
  ' animais para a arca, de dois em dois!',4.5);
}

// ===== Paineis (escolha, sala, intro, vitoria, final, pausa, aviso) =====
// cena=true: faixa pequena no topo, cena 3D limpa embaixo
// (intro/vitoria/final/tempo). Texto rolavel, botoes pequenos sempre
// acessiveis embaixo da faixa.
function caixaPainel(cena){
 E.painel.innerHTML='';
 E.painel.className='ja-painel'+(cena?' ja-painel-cena':'');
 var caixa=el('div','ja-caixa'+(cena?' ja-caixa-cena':''));
 E.painel.appendChild(caixa);
 return caixa;
}
function caixaCenaTexto(caixa){
 var texto=el('div','ja-cena-texto');
 caixa.appendChild(texto);
 return texto;
}
function linhaBotoes(caixa,botoes){
 var linha=el('div','ja-linha-botoes');
 botoes.forEach(function(b){
  var btn=el('button',b.classe||'ja-azul',b.texto);
  btn.type='button';
  if(b.desabilitado) btn.disabled=true;
  btn.onclick=b.fn;
  linha.appendChild(btn);
 });
 caixa.appendChild(linha);
 return linha;
}
function botaoAviso(voltarFn){
 return {texto:'Avise o criador',classe:'ja-vermelho',
  fn:function(){ abrirAvisoCriador(voltarFn); }};
}
function caixaVersiculo(caixa,ref){
 var versoBox=el('div','ja-verso');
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
 caixa.appendChild(el('p','ja-historia',texto));
 if(botoes&&botoes.length) linhaBotoes(caixa,botoes);
}
function mostrarErro(titulo,texto){
 mostrarPainelSimples(titulo,texto,
  [{texto:'Voltar',classe:'ja-azul',fn:function(){ fecharInterno(true); }}]);
}
// Escolha inicial: personagem da familia de Noe + quantos jogadores.
function mostrarEscolha(){
 definirModo('escolha');
 var caixa=caixaPainel();
 caixa.appendChild(el('p','ja-tag',TITULO.toUpperCase()+' · GÊNESIS 6-9'));
 caixa.appendChild(el('h3','','Quem você vai ser?'));
 caixa.appendChild(el('p','ja-historia',
  'A arca está pronta e os animais vêm de dois em dois. Escolha quem da '+
  'família de Noé você vai ser — a Bíblia não dá o nome da esposa de Noé '+
  'nem das noras (Gênesis 6:10,18; 7:13), então aqui elas também não têm nome inventado.'));
 var grade=el('div','ja-grade');
 PERSONAGENS.forEach(function(def,i){
  var carta=el('button','ja-carta'+(i===E.personagem?' ja-escolhido':''));
  carta.type='button';
  var emoji=el('span','ja-emoji',def.emoji);
  var cor=el('span','ja-cor');
  cor.style.background=def.tunica;
  carta.append(emoji,cor,document.createTextNode(def.nome));
  carta.onclick=function(){
   E.personagem=i;
   criarJogadorLocal();
   mostrarEscolha();
  };
  grade.appendChild(carta);
 });
 caixa.appendChild(grade);
 caixa.appendChild(el('b','','Quantos jogadores?'));
 caixa.appendChild(el('p','ja-ref',
  'São 7 animais por jogador: sozinho são 7 animais, com 2 pessoas são 14, '+
  'com 3 são 21 e com 4 são 28. Jogar junto precisa de internet e de conta na Rede.'));
 if(bloqueadoMultiplayer()){
  caixa.appendChild(el('p','ja-objetivo',
   textoBloqueioMultiplayer()));
  if(E.numJogadores>1) E.numJogadores=1;
 }
 var opcoes=el('div','ja-opcoes');
 [1,2,3,4].forEach(function(n){
  var btn=el('button',n===E.numJogadores?'ja-escolhido':'',
   n===1?'1 · Sozinho':n+' jogadores');
  btn.type='button';
  if(n>1&&bloqueadoMultiplayer()) btn.disabled=true;
  btn.onclick=function(){ E.numJogadores=n; mostrarEscolha(); };
  opcoes.appendChild(btn);
 });
 caixa.appendChild(opcoes);
 if(E.callbacks.convidarAmigos) linhaBotoes(caixa,[
  {texto:bloqueadoMultiplayer()?'🚫 Convidar bloqueado':
    '👥 Convidar amigos online',classe:'ja-verde',
   desabilitado:bloqueadoMultiplayer(),fn:function(){
   E.callbacks.convidarAmigos();
  }}
 ]);
 linhaBotoes(caixa,[
  {texto:E.numJogadores===1?'Continuar':'Continuar para a sala',
   classe:'ja-azul',fn:function(){
    if(E.numJogadores===1){
     E.multi.ativo=false;
     montarFase(E.fase,{semente:Math.floor(Math.random()*1e9),jogadores:1});
     mostrarIntro();
    }else mostrarSala();
   }},
  botaoAviso(mostrarEscolha),
  {texto:'Sair do jogo',classe:'ja-preto',fn:function(){ fecharInterno(true); }}
 ]);
}
function mostrarIntro(){
 var fase=FASES[E.fase];
 definirModo('intro');
 var caixa=caixaPainel(true);
 var texto=caixaCenaTexto(caixa);
 // Fase apresenta 1x na frente (David): nome + texto biblico + Continuar.
 texto.appendChild(el('h3','',fase.titulo));
 texto.appendChild(el('p','ja-historia',fase.historia));
 caixaVersiculo(texto,fase.ref);
 linhaBotoes(caixa,[
  {texto:'Continuar',classe:'ja-azul',fn:function(){ comecarJogando(); }}
 ]);
}
function mostrarVitoria(){
 snapshotFaseCompleta();
 // Mesma regra de progresso dos outros jogos: terminar a fase avanca
 // faseMaxima (ultima fase soma concluiu e faseMaxima fica no ultimo
 // indice). Pontos: 1 por animal entregue (já somados na entrega).
 var fase=FASES[E.fase];
 var ultima=E.fase>=FASES.length-1;
 var p=obterProgresso();
 if(ultima){ p.concluiu=(p.concluiu||0)+1; p.faseMaxima=FASES.length-1; }
 else p.faseMaxima=Math.max(p.faseMaxima||0,E.fase+1);
 p=salvarProgresso(p);
 tocarSom([523,659,784,1046]);
 if(ultima){
  mostrarFinal(p);
  if(E.callbacks.aoConcluir){
   try{ E.callbacks.aoConcluir(JOGO_ID,p); }catch(e){}
  }
  return;
 }
 definirModo('vitoria');
 var caixa=caixaPainel(true);
 var texto=caixaCenaTexto(caixa);
 texto.appendChild(el('h3','','Todos dentro! 🐾'));
 texto.appendChild(el('p','ja-historia',
  'Os '+E.totalAnimais+' animais entraram de dois em dois e a porta da arca '+
  'se fechou. Você venceu a '+fase.titulo.toLowerCase()+' com '+
  formatarTempo(E.tempoRestante)+' de sobra — mas as nuvens da próxima '+
  'fase estão mais escuras.'));
 caixaVersiculo(texto,'Gênesis 7:16');
 texto.appendChild(el('p','ja-ref',
  'Progresso salvo no seu perfil: fase '+(E.fase+2)+' liberada · ⭐ '+
  (p.pontos||0)+' pontos.'));
 var botoes=[];
 if(!E.multi.ativo){
  botoes.push({texto:'Próxima fase',classe:'ja-azul',fn:function(){
   montarFase(E.fase+1,{semente:Math.floor(Math.random()*1e9),jogadores:1});
   mostrarIntro();
  }});
 }else if(E.multi.host){
  botoes.push({texto:'Próxima fase com a sala',classe:'ja-azul',fn:function(){
   avancarFaseSala(E.fase+1);
  }});
 }else{
  texto.appendChild(el('p','ja-objetivo',
   'Esperando o anfitrião da sala começar a próxima fase...'));
 }
 botoes.push(botaoAviso(function(){ mostrarVitoriaDeNovo(p); }));
 botoes.push({texto:'Voltar aos jogos',classe:'ja-preto',
  fn:function(){ fecharInterno(true); }});
 linhaBotoes(caixa,botoes);
}
// Voltar do "Avise o criador" para a vitoria SEM salvar/concluir de novo.
function mostrarVitoriaDeNovo(p){
 definirModo('vitoria');
 var caixa=caixaPainel(true);
 var texto=caixaCenaTexto(caixa);
 texto.appendChild(el('h3','','Todos dentro! 🐾'));
 texto.appendChild(el('p','ja-historia',
  'Os animais entraram de dois em dois e a porta da arca se fechou.'));
 caixaVersiculo(texto,'Gênesis 7:16');
 var botoes=[];
 if(!E.multi.ativo){
  botoes.push({texto:'Próxima fase',classe:'ja-azul',fn:function(){
   montarFase(E.fase+1,{semente:Math.floor(Math.random()*1e9),jogadores:1});
   mostrarIntro();
  }});
 }else if(E.multi.host){
  botoes.push({texto:'Próxima fase com a sala',classe:'ja-azul',fn:function(){
   avancarFaseSala(E.fase+1);
  }});
 }
 botoes.push(botaoAviso(function(){ mostrarVitoriaDeNovo(p); }));
 botoes.push({texto:'Voltar aos jogos',classe:'ja-preto',
  fn:function(){ fecharInterno(true); }});
 linhaBotoes(caixa,botoes);
}
function mostrarFinal(p){
 p=p||obterProgresso();
 limparSnapshotSeMeu(); // completou o jogo
 definirModo('final');
 var caixa=caixaPainel(true);
 var texto=caixaCenaTexto(caixa);
 texto.appendChild(el('div','ja-arcoiris'));
 texto.appendChild(el('h3','',FINAL_TITULO+' 🌈'));
 texto.appendChild(el('p','ja-historia',FINAL_TEXTO));
 caixaVersiculo(texto,'Gênesis 7:16');
 caixaVersiculo(texto,FINAL_REF);
 texto.appendChild(el('p','ja-ref',
  'Progresso salvo no seu perfil: '+(p.concluiu||1)+' vez(es) completando o jogo · ⭐ '+
  (p.pontos||0)+' pontos · '+(p.tentativas||0)+' tentativa(s) em que a chuva chegou antes.'));
 var botoes=[];
 if(!E.multi.ativo){
  botoes.push({texto:'Jogar de novo',classe:'ja-azul',fn:function(){
   montarFase(0,{semente:Math.floor(Math.random()*1e9),jogadores:1});
   mostrarIntro();
  }});
 }else if(E.multi.host){
  botoes.push({texto:'Jogar de novo com a sala',classe:'ja-azul',fn:function(){
   avancarFaseSala(0);
  }});
 }else{
  texto.appendChild(el('p','ja-objetivo',
   'Esperando o anfitrião da sala decidir se jogam de novo...'));
 }
 botoes.push(botaoAviso(function(){ mostrarFinal(p); }));
 botoes.push({texto:'Voltar aos jogos',classe:'ja-preto',
  fn:function(){ fecharInterno(true); }});
 linhaBotoes(caixa,botoes);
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
function abrirPause(){
 var fase=FASES[E.fase];
 definirModo('pausa');
 var caixa=caixaPainel();
 caixa.appendChild(el('h3','','Pausado'));
 caixa.appendChild(el('p','ja-ref',fase.titulo+' · '+fase.ref+' · '+
  E.entregues+'/'+E.totalAnimais+' animais dentro'));
 if(E.multi.ativo)
  caixa.appendChild(el('p','ja-ref',
   'Você está numa sala com outras pessoas: o jogo e o relógio da chuva '+
   'continuam para todo mundo enquanto você está pausado.'));
 linhaBotoes(caixa,[
  {texto:'Continuar',classe:'ja-azul',fn:function(){ definirModo('jogando'); }},
  {texto:'Salvar',classe:'ja-amarelo',fn:function(){
    // guarda a fase atual como ponto de continuacao (o merge por maximo
    // do index nunca deixa o progresso voltar para tras)
    var p=obterProgresso();
    p.faseMaxima=Math.max(p.faseMaxima||0,E.fase);
    salvarProgresso(p);
    salvarSnapshot();
    mostrarPainelSimples('Progresso salvo ✓',
     'Sua jornada está guardada na sua conta: você continua da '+
     fase.titulo.toLowerCase()+'.',
     [{texto:'Continuar',classe:'ja-azul',
       fn:function(){ definirModo('jogando'); }}]);
 linhaBotoes(caixa,[botaoLouvorPause('ja-azul',abrirPause)]);
   }},
  botaoAviso(abrirPause),
  {texto:'Sair',classe:'ja-preto',fn:function(){ fecharInterno(true); }}
 ]);
 // Microfone dentro do pause (jogos multiplayer): ativar/desativar
 // sem sair da fase; na sala, os jogadores se ouvem.
 linhaBotoes(caixa,[
  {texto:textoBotaoMicrofone(),
   classe:E.voz.ligado?'ja-verde':'ja-azul',
   fn:function(){
    var sessao=E;
    Promise.resolve(alternarMicrofone()).then(function(){
     if(E===sessao&&E.modo==='pausa') abrirPause();
    });
   }}
 ]);
 if(!E.multi.ativo)
  caixa.appendChild(el('p','ja-ref',
   'O microfone é para conversar com os jogadores da sala: '+
   'entre numa sala com código para usar.'));
}
// Mesmo padrao do abrirAvisoCriador/enviarAvisoCriador do jogo-davi.js.
function abrirAvisoCriador(voltarFn){
 var fase=FASES[E.fase];
 definirModo('aviso');
 var caixa=caixaPainel();
 caixa.appendChild(el('h3','','Avise o criador'));
 caixa.appendChild(el('p','ja-ref',
  'Fase: '+TITULO+' — '+fase.titulo+' ('+fase.ref+')'));
 caixa.appendChild(el('p','',
  'Encontrou um problema nesta fase? Escreva aqui que o criador do jogo recebe.'));
 var texto=document.createElement('textarea');
 texto.id='ja-aviso-texto'; texto.rows=4;
 texto.placeholder='Digite o problema aqui...';
 caixa.appendChild(texto);
 var linha=el('div','ja-linha-botoes');
 var enviar=el('button','ja-vermelho','Enviar aviso'); enviar.type='button';
 enviar.onclick=function(){
  var msg=texto.value.trim();
  if(!msg){ texto.focus(); return; }
  enviar.disabled=true; enviar.textContent='Enviando...';
  enviarAvisoCriador(msg,function(ok){
   mostrarPainelSimples(ok?'Aviso enviado ✓':'Aviso guardado',
    ok?'Obrigado! O criador vai ver o problema nesta fase.'
      :'Sem conexão com o banco agora: o aviso ficou guardado neste aparelho e sobe depois.',
    [{texto:'Continuar',classe:'ja-azul',fn:voltarFn}]);
  });
 };
 var voltar=el('button','ja-azul','Voltar'); voltar.type='button';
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
 var conta=obterUsuario();
 var registro={fase:TITULO+' — '+fase.titulo,referencia:fase.ref,
  mensagem:msg,usuario:conta?(conta.usuario||conta.nome||''):'',
  criado_em:new Date().toISOString()};
 try{
  var fila=JSON.parse(localStorage.getItem('rc_avisos_criador')||'[]');
  fila.push(registro);
  localStorage.setItem('rc_avisos_criador',JSON.stringify(fila));
 }catch(e){}
 var cliente=obterSupabase();
 if(cliente&&conta&&conta.id){
  cliente.from('avisos_criador').insert({usuario_id:conta.id,fase:registro.fase,
   referencia:registro.referencia,mensagem:msg})
   .then(function(resp){ cb(!resp.error); },function(){ cb(false); });
 }else cb(false);
}

// ===== Multiplayer: sala por codigo (Supabase Realtime) =====
// Canal publico 'arca-<codigo>' com broadcast + presence, sem SQL.
// O anfitriao define semente/posicoes e transmite inicio, tempo e a
// posicao dos animais livres; todos transmitem a propria posicao e os
// eventos de pegar/entregar. Precisa de internet e de conta na Rede.
function gerarCodigoSala(){
 var letras='ABCDEFGHJKMNPQRSTUVWXYZ23456789';
 var codigo='';
 for(var i=0;i<5;i++) codigo+=letras[Math.floor(Math.random()*letras.length)];
 return codigo;
}
function mostrarSala(mensagem){
 definirModo('sala');
 var caixa=caixaPainel();
 var fase=FASES[E.fase];
 caixa.appendChild(el('p','ja-tag',TITULO.toUpperCase()+' · JOGAR JUNTO'));
 caixa.appendChild(el('h3','','Sala de até '+E.numJogadores+' jogadores'));
 caixa.appendChild(el('p','ja-historia',
  'Vocês vão jogar a '+fase.titulo.toLowerCase()+' juntos, cada um com um '+
  'personagem da família de Noé. São 7 animais por jogador na sala: '+
  'se começarem em '+E.numJogadores+', serão '+(ANIMAIS_POR_JOGADOR*E.numJogadores)+
  ' animais para levar à arca.'));
 if(mensagem) caixa.appendChild(el('p','ja-objetivo',mensagem));
 if(bloqueadoMultiplayer()){
  if(!mensagem) caixa.appendChild(el('p','ja-objetivo',
   textoBloqueioMultiplayer()));
  linhaBotoes(caixa,[
   {texto:'Jogar sozinho',classe:'ja-azul',fn:function(){ jogarSozinho(); }},
   {texto:'Voltar',classe:'ja-preto',fn:function(){ mostrarEscolha(); }}
  ]);
  return;
 }
 var usuario=obterUsuario();
 var cliente=obterSupabase();
 if(!cliente||!usuario||!usuario.id){
  caixa.appendChild(el('p','ja-objetivo',
   !cliente?
   'Não consegui falar com o servidor da Rede agora, então a sala não abre. '+
   'Jogar junto precisa de internet. Você pode jogar sozinho (7 animais) ou tentar de novo depois.':
   'Para jogar junto é preciso estar com a sua conta da Rede aberta neste aparelho. '+
   'Você pode jogar sozinho (7 animais) agora.'));
  linhaBotoes(caixa,[
   {texto:'Jogar sozinho',classe:'ja-azul',fn:function(){ jogarSozinho(); }},
   {texto:'Voltar',classe:'ja-preto',fn:function(){ mostrarEscolha(); }}
  ]);
  return;
 }
 caixa.appendChild(el('p','ja-ref',
  'Quem cria a sala recebe um código de 5 letras e números para passar '+
  'aos amigos. Quem entra digita o código aqui embaixo.'));
 var entrada=document.createElement('input');
 entrada.className='ja-entrada-codigo';
 entrada.id='ja-codigo-entrada';
 entrada.maxLength=5;
 entrada.placeholder='CÓDIGO';
 entrada.setAttribute('autocapitalize','characters');
 entrada.setAttribute('autocomplete','off');
 entrada.addEventListener('keydown',function(e){
  if(e.key==='Enter'){
   var codigo=(entrada.value||'').trim().toUpperCase();
   if(codigo.length>=4) entrarNaSala(codigo,false);
  }
 });
 caixa.appendChild(entrada);
 linhaBotoes(caixa,[
  {texto:'Criar sala',classe:'ja-verde',fn:function(){
   entrarNaSala(gerarCodigoSala(),true);
  }},
  {texto:'Entrar com código',classe:'ja-azul',fn:function(){
   var codigo=(entrada.value||'').trim().toUpperCase();
   if(codigo.length<4){
    mostrarSala('Digite o código da sala (5 letras e números) para entrar.');
    return;
   }
   entrarNaSala(codigo,false);
  }}
 ]);
 linhaBotoes(caixa,[
  {texto:'Jogar sozinho',classe:'ja-amarelo',fn:function(){ jogarSozinho(); }},
  {texto:'Voltar',classe:'ja-preto',fn:function(){ mostrarEscolha(); }}
 ]);
}
function jogarSozinho(){
 sairDaSala();
 E.multi.ativo=false;
 E.numJogadores=1;
 montarFase(E.fase,{semente:Math.floor(Math.random()*1e9),jogadores:1});
 mostrarIntro();
}
function entrarNaSala(codigo,host){
 garantirSalaLiberada(function(pode){
  if(pode) entrarNaSalaInterno(codigo,host);
 });
}
function entrarNaSalaInterno(codigo,host){
 var cliente=obterSupabase();
 var usuario=obterUsuario();
 if(!cliente||!usuario||!usuario.id){ mostrarSala(); return; }
 sairDaSala();
 E.multi.ativo=true;
 E.multi.host=host;
 E.multi.codigo=codigo;
 E.multi.meuId=String(usuario.id);
 E.multi.meuNome=usuario.nome||usuario.usuario||'';
 E.multi.presenca=[];
 E.multi.iniciou=false;
 E.multi.conectado=false;
 mostrarPainelSimples(host?'Criando a sala...':'Entrando na sala...',
  'Falando com o servidor da Rede. Isso precisa de internet. 🙏',[]);
 var canal;
 try{
  canal=cliente.channel('arca-'+codigo,{
   config:{broadcast:{self:false},presence:{key:E.multi.meuId}}
  });
 }catch(e){
  E.multi.ativo=false;
  mostrarSala('Não consegui abrir a sala agora. Tente de novo ou jogue sozinho.');
  return;
 }
 E.multi.canal=canal;
 var sessao=E;
 canal.on('presence',{event:'sync'},function(){
  if(E!==sessao||!E.multi.canal) return;
  atualizarPresenca();
 });
 canal.on('broadcast',{event:'inicio'},function(msg){
  if(E===sessao) receberInicio(msg&&msg.payload);
 });
 canal.on('broadcast',{event:'pos'},function(msg){
  if(E===sessao) receberPosicao(msg&&msg.payload);
 });
 canal.on('broadcast',{event:'pegar'},function(msg){
  if(E===sessao) receberPegar(msg&&msg.payload);
 });
 canal.on('broadcast',{event:'entregar'},function(msg){
  if(E===sessao) receberEntregar(msg&&msg.payload);
 });
 canal.on('broadcast',{event:'animais'},function(msg){
  if(E===sessao) receberAnimais(msg&&msg.payload);
 });
 canal.on('broadcast',{event:'tempo'},function(msg){
  if(E===sessao) receberTempo(msg&&msg.payload);
 });
 canal.on('broadcast',{event:'tempo-esgotado'},function(msg){
  if(E===sessao&&msg&&msg.payload&&msg.payload.fase===E.fase&&
     E.modo==='jogando') tempoEsgotado();
 });
 canal.on('broadcast',{event:'soltar'},function(msg){
  if(E===sessao) receberSoltar(msg&&msg.payload);
 });
 canal.on('broadcast',{event:'voz'},function(msg){
  if(E===sessao) receberSinalVoz(msg&&msg.payload);
 });
 var respondeu=false;
 var timerFalha=setTimeout(function(){
  if(E!==sessao||respondeu) return;
  respondeu=true;
  sairDaSala();
  E.multi.ativo=false;
  mostrarSala('A sala não respondeu (sem internet?). Tente de novo ou jogue sozinho.');
 },9000);
 E.timers.push(timerFalha);
 try{
  canal.subscribe(function(status){
   if(E!==sessao) return;
   if(status==='SUBSCRIBED'){
    respondeu=true;
    clearTimeout(timerFalha);
    E.multi.conectado=true;
    try{
     canal.track({id:E.multi.meuId,nome:E.multi.meuNome,
      personagem:E.personagem,host:E.multi.host,
      voz:!!(E.voz&&E.voz.ligado)});
    }catch(e){}
    atualizarBotaoMicrofone();
    anunciarSalaAbertaArca();
    if(E.callbacks.aoEntrarSala){
     try{ E.callbacks.aoEntrarSala(codigo); }catch(e){}
    }
    mostrarLobby();
   }else if(status==='CHANNEL_ERROR'||status==='TIMED_OUT'){
    if(respondeu) return;
    respondeu=true;
    clearTimeout(timerFalha);
    sairDaSala();
    E.multi.ativo=false;
    mostrarSala('Não consegui abrir a sala agora (precisa de internet). '+
     'Tente de novo ou jogue sozinho.');
   }
  });
 }catch(e){
  clearTimeout(timerFalha);
  sairDaSala();
  E.multi.ativo=false;
  mostrarSala('Não consegui abrir a sala agora. Tente de novo ou jogue sozinho.');
 }
}
// Anuncia a sala criada no Salao de Jogos (embaixo da grade da
// aba Jogos), igual aos outros multiplayer: canal de presence
// 'arca-salas-abertas', sem SQL. So o anfitriao anuncia.
function anunciarSalaAbertaArca(){
 if(!E||!E.multi.ativo||!E.multi.host) return;
 var cliente=obterSupabase(), usuario=obterUsuario();
 if(!cliente||!usuario||!usuario.id) return;
 if(!E.diretorioSalas){
  var sessao=E, canal;
  try{
   canal=cliente.channel('arca-salas-abertas',{
    config:{broadcast:{self:false},
     presence:{key:String(usuario.id)}}});
  }catch(e){ return; }
  E.diretorioSalas={canal:canal,conectado:false};
  if(canal.state==='joined'||canal.state==='joining'){
   // O Salao de Jogos ja assinou este canal: reaproveita, porque
   // assinar de novo nunca chama o callback de conectado.
   var esperaArca=0;
   var conferirArca=function(){
    if(E!==sessao||!E.diretorioSalas||
       E.diretorioSalas.canal!==canal) return;
    if(canal.state==='joined'){
     E.diretorioSalas.conectado=true;
     anunciarSalaAbertaArca();
    }else if(++esperaArca<20) setTimeout(conferirArca,500);
   };
   conferirArca();
   return;
  }
  try{
   canal.subscribe(function(status){
    if(E!==sessao) return;
    if(status==='SUBSCRIBED'){
     E.diretorioSalas.conectado=true;
     anunciarSalaAbertaArca();
    }
   });
  }catch(e){}
  return;
 }
 if(!E.diretorioSalas.conectado) return;
 try{
  E.diretorioSalas.canal.track({codigo:E.multi.codigo,
   anfitriao:E.multi.meuNome,tamanhoSala:4,nomeSala:'',
   pessoas:E.multi.presenca.map(function(p){ return p.nome; })
    .slice(0,10),
   dentro:Math.max(1,E.multi.presenca.length),
   fase:E.multi.iniciou?'partida':'lobby'});
 }catch(e){}
}
function retirarSalaAbertaArca(){
 if(!E||!E.diretorioSalas) return;
 var canal=E.diretorioSalas.canal;
 E.diretorioSalas=null;
 try{ if(canal.untrack) canal.untrack(); }catch(e){}
 var cliente=obterSupabase();
 try{
  if(cliente&&cliente.removeChannel) cliente.removeChannel(canal);
  else if(canal.unsubscribe) canal.unsubscribe();
 }catch(e){}
}
function sairDaSala(){
 if(!E||!E.multi) return;
 retirarSalaAbertaArca();
 desligarVozTotal(); // sair da sala/jogo desliga o microfone
 var canal=E.multi.canal;
 E.multi.canal=null;
 E.multi.conectado=false;
 E.multi.ativo=false;
 atualizarBotaoMicrofone();
 E.multi.iniciou=false;
 E.multi.presenca=[];
 for(var rid in E.multi.remotos) removerRemoto(rid);
 E.multi.remotos={};
 if(canal){
  try{ canal.untrack&&canal.untrack(); }catch(e){}
  var cliente=obterSupabase();
  try{
   if(cliente&&cliente.removeChannel) cliente.removeChannel(canal);
   else if(canal.unsubscribe) canal.unsubscribe();
  }catch(e){}
 }
}
function mostrarLobby(){
 if(!E.multi.ativo) return;
 definirModo('lobby');
 var caixa=caixaPainel();
 var fase=FASES[E.fase];
 caixa.appendChild(el('p','ja-tag',TITULO.toUpperCase()+' · SALA'));
 caixa.appendChild(el('h3','',E.multi.host?'Sua sala está aberta':'Você entrou na sala'));
 caixa.appendChild(el('p','ja-ref',
  'Passe este código para quem vai jogar com você (até '+
  E.numJogadores+' jogadores):'));
 caixa.appendChild(el('div','ja-codigo',E.multi.codigo));
 caixa.appendChild(el('p','ja-ref',
  fase.titulo+' · '+fase.ref+' · 7 animais por jogador na sala.'));
 var lista=el('ul','ja-lista'); lista.id='ja-lista-sala';
 caixa.appendChild(lista);
 preencherListaSala(lista);
 var botoes=[];
 if(E.multi.host){
  botoes.push({texto:'Começar a fase',classe:'ja-azul',
   desabilitado:!E.multi.presenca.length,fn:function(){
   comecarFaseSala();
  }});
  caixa.appendChild(el('p','ja-ref',
   'Você é o anfitrião: pode começar quando quiser, com quem já chegou. '+
   'Quem entrar depois entra na fase que já começou.'));
 }else{
  caixa.appendChild(el('p','ja-objetivo',
   'Esperando o anfitrião começar a fase...'));
 }
 botoes.push({texto:'Jogar sozinho',classe:'ja-amarelo',
  fn:function(){ jogarSozinho(); }});
 botoes.push({texto:'Sair da sala',classe:'ja-preto',fn:function(){
  sairDaSala(); E.multi.ativo=false; mostrarEscolha();
 }});
 linhaBotoes(caixa,botoes);
 if(E.callbacks.convidarAmigos) linhaBotoes(caixa,[
  {texto:'👥 Convidar amigos',classe:'ja-verde',fn:function(){
   E.callbacks.convidarAmigos(E.multi.codigo,
     Math.max(1,E.multi.presenca.length));
  }}
 ]);
 // Conversar por voz ja no lobby, para testar o microfone.
 linhaBotoes(caixa,[
  {texto:textoBotaoMicrofone(),
   classe:E.voz.ligado?'ja-verde':'ja-azul',
   fn:function(){
    var sessao=E;
    Promise.resolve(alternarMicrofone()).then(function(){
     if(E===sessao&&E.modo==='lobby') mostrarLobby();
    });
   }}
 ]);
 caixa.appendChild(el('p','ja-ref',
  'Com o microfone ligado, quem está na sala ouve você. '+
  'O navegador pede permissão antes.'));
}
function preencherListaSala(lista){
 lista=lista||document.getElementById('ja-lista-sala');
 if(!lista) return;
 lista.innerHTML='';
 var presenca=E.multi.presenca;
 if(!presenca.length){
  lista.appendChild(el('li','','Conectando...'));
  return;
 }
 presenca.forEach(function(p){
  var def=PERSONAGENS[p.personagem]||PERSONAGENS[0];
  var quem=(p.nome||def.nome)+' · '+def.emoji+' '+def.nome;
  if(p.id===E.multi.meuId) quem+=' (você)';
  if(p.host) quem+=' · anfitrião 👑';
  if(p.voz) quem+=' · 🎙️';
  lista.appendChild(el('li','',quem));
 });
}
function atualizarPresenca(){
 if(!E.multi.canal) return;
 var estado={};
 try{ estado=E.multi.canal.presenceState()||{}; }catch(e){}
 var lista=[];
 for(var chave in estado){
  var entradas=estado[chave]||[];
  if(entradas.length){
   var p=entradas[entradas.length-1];
   lista.push({id:String(p.id||chave),nome:p.nome||'',
    personagem:(typeof p.personagem==='number')?p.personagem:0,
    host:!!p.host,voz:!!p.voz});
  }
 }
 // eu sempre apareco na lista, mesmo se a presenca demorar
 if(!lista.some(function(p){ return p.id===E.multi.meuId; }))
  lista.push({id:E.multi.meuId,nome:E.multi.meuNome,
   personagem:E.personagem,host:E.multi.host,
      voz:!!(E.voz&&E.voz.ligado)});
 lista.sort(function(a,b){
  if(a.host!==b.host) return a.host?-1:1;
  return a.id<b.id?-1:1;
 });
 var idsAntes={};
 E.multi.presenca.forEach(function(p){ idsAntes[p.id]=true; });
 E.multi.presenca=lista;
 if(E.modo==='lobby'){
  var qtdAntes=Object.keys(idsAntes).length;
  if(lista.length!==qtdAntes) mostrarLobby();
  else preencherListaSala();
 }
 // cria/atualiza os personagens remotos; remove quem saiu
 var idsAgora={};
 lista.forEach(function(p){
  idsAgora[p.id]=true;
  if(p.id!==E.multi.meuId) garantirRemoto(p);
 });
 for(var rid in E.multi.remotos){
  if(!idsAgora[rid]){
   var saiu=E.multi.remotos[rid];
   // se quem saiu carregava um animal, ele volta para o campo
   if(E.multi.host&&saiu.carregando!==null&&saiu.carregando!==undefined){
    var a=E.animais[saiu.carregando];
    if(a&&a.estado==='carregado'&&a.dono===rid){
     a.estado='livre'; a.dono=null;
     a.x=saiu.x; a.z=saiu.z; a.alvoX=a.x; a.alvoZ=a.z; a.espera=2;
     enviarMulti('soltar',{animal:a.id,x:a.x,z:a.z});
    }
   }
   fecharParVoz(rid);
   removerRemoto(rid);
   if(E.modo==='jogando')
    mostrarFala((saiu.nome||'Um jogador')+' saiu da sala.',3.5);
  }
 }
 // anfitriao saiu no meio: quem ficou assume a sala e a fase continua
 var temHost=lista.some(function(p){ return p.host; });
 if(!temHost&&E.multi.ativo&&!E.multi.host&&lista.length){
  E.multi.host=true;
  try{
   E.multi.canal.track({id:E.multi.meuId,nome:E.multi.meuNome,
    personagem:E.personagem,host:true,
     voz:!!(E.voz&&E.voz.ligado)});
  }catch(e){}
  if(E.modo==='jogando')
   mostrarFala('O anfitrião saiu. Você assumiu a sala — a fase continua!',4);
  else if(E.modo==='lobby') mostrarLobby();
 }
 anunciarSalaAbertaArca();
 // quem chegou agora e meu microfone esta ligado: chama para a voz
 if(E.voz.ligado){
  lista.forEach(function(p){
   if(p.id!==E.multi.meuId&&!idsAntes[p.id]) chamarParaVoz(p.id);
  });
 }
 // quem entrou depois que a fase comecou recebe o estado atual
 if(E.multi.host&&E.multi.iniciou&&E.modo==='jogando'){
  lista.forEach(function(p){
   if(p.id!==E.multi.meuId&&!idsAntes[p.id]){
    var entreguesIds=[],carregados={};
    E.animais.forEach(function(a){
     if(a.estado==='entregue') entreguesIds.push(a.id);
     if(a.estado==='carregado') carregados[a.id]=a.dono;
    });
    enviarMulti('inicio',payloadInicio(E.semente,
     Math.round(E.totalAnimais/ANIMAIS_POR_JOGADOR),{
      para:p.id,tempo:E.tempoRestante,
      entreguesIds:entreguesIds,carregados:carregados}));
   }
  });
 }
}
function garantirRemoto(p){
 var r=E.multi.remotos[p.id];
 if(r){
  r.nome=p.nome||r.nome;
  if(r.personagem!==p.personagem){
   r.personagem=p.personagem;
   if(r.modelo){
    E.grupoCena.remove(r.modelo.grupo);
    disporObjeto(r.modelo.grupo);
    r.modelo=null;
   }
  }
 }
 if(!r){
  r={id:p.id,nome:p.nome||'',personagem:p.personagem,
   x:2,z:Z_JOGADOR,y:0,alvoX:2,alvoZ:Z_JOGADOR,alvoY:0,
   direcao:0,alvoDir:0,andando:false,correndo:false,passo:0,
   carregando:null,modelo:null};
  E.multi.remotos[p.id]=r;
 }
 if(!r.modelo&&E.grupoCena){
  var def=PERSONAGENS[r.personagem]||PERSONAGENS[0];
  r.modelo=criarPessoa(def);
  r.modelo.grupo.position.set(r.x,0,r.z);
  var rotulo=textoSprite((r.nome||def.nome)+' · '+def.nome);
  rotulo.position.set(0,2.5,0);
  r.modelo.grupo.add(rotulo);
  E.grupoCena.add(r.modelo.grupo);
  r.corda=peca(E.grupoCena,new THREE.CylinderGeometry(0.035,0.035,1,6),
   material(0x8a6a42),0,-10,0);
  r.corda.visible=false;
 }
 return r;
}
function removerRemoto(id){
 var r=E.multi.remotos[id];
 if(r&&r.modelo&&E.grupoCena){
  E.grupoCena.remove(r.modelo.grupo);
  disporObjeto(r.modelo.grupo);
 }
 if(r&&r.corda&&E.grupoCena){
  E.grupoCena.remove(r.corda);
  disporObjeto(r.corda);
 }
 delete E.multi.remotos[id];
}
function payloadInicio(semente,jogadores,extra){
 var payload={fase:E.fase,semente:semente,jogadores:jogadores,
  tempo:FASES[E.fase].tempo,hostId:E.multi.meuId};
 if(extra) for(var k in extra) payload[k]=extra[k];
 return payload;
}
function comecarFaseSala(){
 garantirSalaLiberada(function(pode){
  if(pode) comecarFaseSalaInterno();
 });
}
function comecarFaseSalaInterno(){
 var jogadores=clamp(E.multi.presenca.length||1,1,E.numJogadores);
 var semente=Math.floor(Math.random()*1e9);
 E.multi.iniciou=true;
 montarFase(E.fase,{semente:semente,jogadores:jogadores});
 enviarMulti('inicio',payloadInicio(semente,jogadores));
 comecarJogando();
}
function avancarFaseSala(novaFase){
 garantirSalaLiberada(function(pode){
  if(pode) avancarFaseSalaInterno(novaFase);
 });
}
function avancarFaseSalaInterno(novaFase){
 var jogadores=clamp(E.multi.presenca.length||1,1,4);
 var semente=Math.floor(Math.random()*1e9);
 E.multi.iniciou=true;
 montarFase(novaFase,{semente:semente,jogadores:jogadores});
 enviarMulti('inicio',payloadInicio(semente,jogadores));
 comecarJogando();
}
function receberInicio(payload){
 if(!payload||E.multi.host) return;
 if(payload.para&&payload.para!==E.multi.meuId) return;
 if(E.multi.iniciou&&!payload.para&&payload.fase===E.fase&&
    E.modo==='jogando') return;
 E.multi.iniciou=true;
 montarFase(clamp(payload.fase||0,0,FASES.length-1),{
  semente:payload.semente,jogadores:payload.jogadores||1,
  tempo:(typeof payload.tempo==='number')?payload.tempo:undefined,
  entreguesIds:payload.entreguesIds,carregados:payload.carregados});
 comecarJogando();
}
function enviarMulti(evento,payload){
 if(!E.multi.ativo||!E.multi.canal||!E.multi.conectado) return;
 try{
  var r=E.multi.canal.send({type:'broadcast',event:evento,payload:payload});
  if(r&&r.catch) r.catch(function(){});
 }catch(e){}
}
function atualizarMulti(dt){
 if(!E.multi.ativo||!E.multi.conectado) return;
 var agora=Date.now();
 // minha posicao/personagem/carregando a cada ~120ms
 if(agora-E.ultimoEnvioPos>=120){
  E.ultimoEnvioPos=agora;
  enviarMulti('pos',{id:E.multi.meuId,nome:E.multi.meuNome,
   personagem:E.personagem,
   x:Math.round(E.x*100)/100,z:Math.round(E.z*100)/100,
   y:Math.round(E.y*100)/100,
   direcao:Math.round(E.direcao*100)/100,
   andando:E.andando&&E.modo==='jogando',correndo:E.correr,
   carregando:E.carregando});
 }
 if(E.multi.host){
  // anfitriao transmite os animais livres e o relogio da chuva
  if(agora-E.ultimoEnvioAnimais>=450){
   E.ultimoEnvioAnimais=agora;
   var lista=[];
   E.animais.forEach(function(a){
    if(a.estado==='livre')
     lista.push([a.id,Math.round(a.x*10)/10,Math.round(a.z*10)/10,
      Math.round(a.direcao*100)/100]);
   });
   enviarMulti('animais',{lista:lista});
  }
  if(agora-E.ultimoEnvioTempo>=3000){
   E.ultimoEnvioTempo=agora;
   enviarMulti('tempo',{restante:Math.round(E.tempoRestante*10)/10});
  }
 }
}
function receberPosicao(p){
 if(!p||!p.id||p.id===E.multi.meuId) return;
 var r=garantirRemoto({id:String(p.id),nome:p.nome||'',
  personagem:(typeof p.personagem==='number')?p.personagem:0});
 r.alvoX=p.x||0; r.alvoZ=p.z||0; r.alvoY=p.y||0;
 r.alvoDir=p.direcao||0;
 r.andando=!!p.andando; r.correndo=!!p.correndo;
 r.carregando=(p.carregando===undefined)?null:p.carregando;
}
function receberPegar(p){
 if(!p||typeof p.animal!=='number') return;
 var a=E.animais[p.animal];
 if(!a||a.estado==='entregue') return;
 if(a.estado==='carregado'){
  // dois pegaram o mesmo animal ao mesmo tempo: quem pegou primeiro fica
  if(a.dono===E.multi.meuId&&p.em&&a.pegoEm&&p.em<a.pegoEm){
   E.carregando=null;
   a.dono=p.por;
   mostrarFala('Ops, outra pessoa pegou '+a.emoji+' '+a.nome.toLowerCase()+
    ' primeiro. Pegue outro animal!',3.5);
   atualizarBotaoAcao();
  }
  return;
 }
 a.estado='carregado';
 a.dono=p.por;
 a.pegoEm=p.em||Date.now();
 var r=E.multi.remotos[p.por];
 if(r) r.carregando=a.id;
}
function receberEntregar(p){
 if(!p||typeof p.animal!=='number') return;
 var a=E.animais[p.animal];
 if(!a||a.estado==='entregue'){
  if(p.entregues) E.entregues=Math.max(E.entregues,p.entregues);
  atualizarHud();
  return;
 }
 a.estado='entregue';
 a.animEntrega=0.0001;
 a.dono=null;
 if(E.carregando===a.id) E.carregando=null;
 E.entregues=Math.max(E.entregues+1,p.entregues||0);
 var r=E.multi.remotos[p.por];
 if(r) r.carregando=null;
 celebrarNaPorta();
 mostrarFala(a.emoji+' '+a.nome+' entrou na arca! '+E.entregues+' de '+
  E.totalAnimais+' animais.',3.5);
 atualizarHud();
 atualizarBotaoAcao();
 if(E.entregues>=E.totalAnimais&&!E.faseEncerrada){
  E.faseEncerrada=true;
  snapshotFaseCompleta();
  var sessao=E;
  var timer=setTimeout(function(){
   if(E===sessao&&E.rodando) mostrarVitoria();
  },1600);
  E.timers.push(timer);
 }
}
function receberSoltar(p){
 if(!p||typeof p.animal!=='number') return;
 var a=E.animais[p.animal];
 if(!a||a.estado!=='carregado') return;
 a.estado='livre'; a.dono=null;
 a.x=p.x||a.x; a.z=p.z||a.z;
 a.hostX=a.x; a.hostZ=a.z; a.alvoX=a.x; a.alvoZ=a.z; a.espera=2;
}
function receberAnimais(p){
 if(!p||!p.lista||E.multi.host) return;
 p.lista.forEach(function(item){
  var a=E.animais[item[0]];
  if(a&&a.estado==='livre'){
   a.hostX=item[1]; a.hostZ=item[2]; a.hostDir=item[3];
  }
 });
}
function receberTempo(p){
 if(!p||E.multi.host||typeof p.restante!=='number') return;
 // corrige o relogio pelo do anfitriao, sem pular de uma vez
 if(Math.abs(p.restante-E.tempoRestante)>1.5)
  E.tempoRestante=p.restante;
}

// ===== Voz entre jogadores da sala (WebRTC) =====
// Botao de microfone no HUD, no lobby e dentro do pause. Ligar pede
// permissao ao navegador (getUserMedia); desligar para a trilha na
// hora (ninguem ouve), mas continua ouvindo quem esta falando.
// Sinalizacao (oferta/resposta/ICE) vai pelo broadcast 'voz' do mesmo
// canal Realtime da sala; midia par a par com STUN publico, sem TURN:
// em algumas redes a voz pode nao conectar — aviso gentil e o jogo
// continua normal. Sair da sala/jogo desliga tudo.
var STUN_VOZ=[{urls:'stun:stun.l.google.com:19302'},
 {urls:'stun:stun1.l.google.com:19302'}];
function textoBotaoMicrofone(){
 return E&&E.voz.ligado?'🔇 Desligar microfone':'🎙️ Ativar microfone';
}
function avisarVoz(texto){
 var aviso=document.getElementById('ja-voz-aviso');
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
 var mic=document.getElementById('ja-microfone');
 if(!mic||!E) return;
 mic.style.display=E.multi.ativo?'':'none';
 mic.textContent=E.voz.ligado?'🎙️':'🔇';
 mic.classList.toggle('ja-mic-ligado',!!E.voz.ligado);
 mic.setAttribute('aria-pressed',E.voz.ligado?'true':'false');
 mic.setAttribute('aria-label',E.voz.ligado?
  'Desligar microfone':'Ativar microfone para conversar na sala');
 mic.title=E.voz.ligado?'Microfone ligado: a sala ouve você':
  'Microfone desligado: toque para conversar com a sala';
}
function anunciarPresencaVoz(){
 if(!E.multi.canal||!E.multi.conectado) return;
 try{
  E.multi.canal.track({id:E.multi.meuId,nome:E.multi.meuNome,
   personagem:E.personagem,host:E.multi.host,voz:!!E.voz.ligado});
 }catch(e){}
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
  avisarVoz('O microfone é para conversar na sala: entre numa sala '+
   'com código e ative por aqui. 🎙️');
  return Promise.resolve(false);
 }
 if(E.voz.pedindo) return Promise.resolve(false);
 var midia=navigator.mediaDevices;
 if(!midia||!midia.getUserMedia||typeof RTCPeerConnection==='undefined'){
  avisarVoz('Este aparelho/navegador não liberou microfone aqui. '+
   'Sem problema: o jogo continua normal. 🙏');
  return Promise.resolve(false);
 }
 E.voz.pedindo=true;
 var sessao=E;
 return midia.getUserMedia({audio:{echoCancellation:true,
   noiseSuppression:true,autoGainControl:true},video:false})
  .then(function(stream){
   if(E!==sessao){ pararStream(stream); return false; }
   E.voz.pedindo=false;
   E.voz.stream=stream;
   E.voz.analisadorLocal=null;
   E.voz.ligado=true;
   atualizarBotaoMicrofone();
   anunciarPresencaVoz();
   monitorarNivelVoz();
   // pares que ja existiam (eu so ouvindo): minha voz entra neles
   var trilhaNova=stream.getAudioTracks()[0];
   for(var idPar in E.voz.pares){
    var parExistente=E.voz.pares[idPar];
    if(parExistente.remetente&&trilhaNova){
     try{
      var trocaPar=parExistente.remetente.replaceTrack(trilhaNova);
      if(trocaPar&&trocaPar.catch) trocaPar.catch(function(){});
     }catch(e){}
    }
   }
   // chama quem ja esta na sala; quem chegar depois e chamado na
   // presenca. O menor id inicia a oferta (evita os dois ofertando).
   E.multi.presenca.forEach(function(p){
    if(p.id!==E.multi.meuId) chamarParaVoz(p.id);
   });
   avisarVoz('🎙️ Microfone ligado: quem está na sala ouve você.');
   return true;
  })
  .catch(function(){
   if(E===sessao) E.voz.pedindo=false;
   avisarVoz('Microfone não liberado (permissão negada ou sem '+
    'microfone). Sem problema: o jogo continua normal e você '+
    'ainda ouve quem ligar o dele. 🙏');
   return false;
  });
}
function pararStream(stream){
 if(!stream) return;
 try{
  stream.getTracks().forEach(function(t){ try{ t.stop(); }catch(e){} });
 }catch(e){}
}
function desligarMicrofone(){
 if(!E) return;
 E.voz.ligado=false;
 pararStream(E.voz.stream);
 E.voz.stream=null;
 E.voz.analisadorLocal=null;
 // tira minha voz dos pares, mas sigo ouvindo a sala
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
 atualizarQuemFalando();
 atualizarBotaoMicrofone();
 anunciarPresencaVoz();
 avisarVoz('🔇 Microfone desligado. Você ainda ouve a sala.');
}
function desligarVozTotal(){
 if(!E||!E.voz) return;
 if(E.multi.ativo&&E.multi.conectado)
  enviarSinalVoz(null,'tchau');
 E.voz.ligado=false;
 pararStream(E.voz.stream);
 E.voz.stream=null;
 E.voz.analisadorLocal=null;
 for(var id in E.voz.pares) fecharParVoz(id);
 E.voz.pares={};
 E.voz.falando={};
 clearInterval(E.voz.timerNivel);
 E.voz.timerNivel=0;
 atualizarQuemFalando();
 atualizarBotaoMicrofone();
}
function chamarParaVoz(id){
 if(!E.voz.ligado) return;
 if(String(E.multi.meuId)<String(id)){
  var par=garantirParVoz(id);
  if(par) ofertarVoz(id);
 }else{
  // o outro lado (menor id) inicia; aviso que estou pronto
  enviarSinalVoz(id,'pronto');
 }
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
  // so ouvindo por enquanto; ligar o mic depois reusa este par
  var trans=pc.addTransceiver('audio',{direction:'recvonly'});
  par.remetente=trans&&trans.sender;
 }
 pc.onicecandidate=function(ev){
  if(E!==sessao||!ev.candidate) return;
  var c=ev.candidate;
  enviarSinalVoz(id,'ice',{candidato:{
   candidate:c.candidate,sdpMid:c.sdpMid,
   sdpMLineIndex:c.sdpMLineIndex}});
 };
 pc.ontrack=function(ev){
  if(E!==sessao) return;
  var stream=(ev.streams&&ev.streams[0])||null;
  if(!stream&&typeof MediaStream!=='undefined'&&ev.track){
   stream=new MediaStream([ev.track]);
  }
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
   avisarVoz('A voz com um jogador não conectou nesta rede '+
    '(pode ser bloqueio da internet). O jogo continua normal. 🙏');
   fecharParVoz(id);
  }else if(pc.connectionState==='closed'){
   fecharParVoz(id);
  }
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
  if(local) enviarSinalVoz(id,'oferta',
   {sdp:{type:local.type,sdp:local.sdp}});
 }).catch(function(){ par.ofertando=false; });
}
function receberSinalVoz(p){
 if(!p||!p.de||p.de===E.multi.meuId) return;
 if(p.para&&p.para!==E.multi.meuId) return;
 var id=String(p.de);
 if(p.tipo==='tchau'){ fecharParVoz(id); return; }
 if(p.tipo==='pronto'){
  // outro ligou o mic e eu sou o menor id: eu inicio a oferta
  if(String(E.multi.meuId)<id){
   var parPronto=garantirParVoz(id);
   if(parPronto) ofertarVoz(id);
  }
  return;
 }
 if(p.tipo==='oferta'&&p.sdp){
  var par=garantirParVoz(id);
  if(!par) return;
  var pc=par.pc, sessao=E;
  // meu mic ligado mas o par nasceu so ouvindo: entra na conversa
  var precisaRenegociar=false;
  if(E.voz.ligado&&E.voz.stream&&par.remetente&&
     !par.remetente.track){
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
   .then(function(){ esvaziarFilaIce(parResp); })
   .catch(function(){});
  return;
 }
 if(p.tipo==='ice'&&p.candidato){
  var parIce=E.voz.pares[id];
  if(!parIce) return;
  if(parIce.pc.remoteDescription){
   parIce.pc.addIceCandidate(new RTCIceCandidate(p.candidato))
    .catch(function(){});
  }else{
   parIce.filaIce.push(p.candidato);
  }
 }
}
function esvaziarFilaIce(par){
 var fila=par.filaIce||[];
 par.filaIce=[];
 fila.forEach(function(candidato){
  try{
   par.pc.addIceCandidate(new RTCIceCandidate(candidato))
    .catch(function(){});
  }catch(e){}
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
// Indicador de quem esta falando: nivel do microfone local e de cada
// voz recebida (WebAudio), checado 5x por segundo.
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
function nomeJogadorVoz(id){
 if(id===E.multi.meuId) return 'Você';
 var p=E.multi.presenca.filter(function(x){ return x.id===id; })[0];
 if(p&&p.nome) return p.nome;
 var r=E.multi.remotos[id];
 if(r&&r.nome) return r.nome;
 return 'Jogador';
}
function atualizarQuemFalando(){
 var quem=document.getElementById('ja-voz-quem');
 var mic=document.getElementById('ja-microfone');
 if(!E) return;
 var falando=Object.keys(E.voz.falando).filter(function(id){
  return E.voz.falando[id];
 });
 if(mic) mic.classList.toggle('ja-falando',
  !!E.voz.falando[E.multi.meuId]);
 if(!quem) return;
 if(!falando.length){ quem.style.display='none'; return; }
 quem.textContent='🎙️ '+falando.map(nomeJogadorVoz).join(', ')+
  (falando.length===1?' está falando':' estão falando');
 quem.style.display='block';
}

// ===== Saida com dispose completo =====
function fecharInterno(avisarSaida){
 if(!E) return;
 var sessao=E;
 if(avisarSaida) limparSnapshotSeMeu(); // Sair voluntario
 else salvarSnapshot(); // fechou sem Sair: continua de onde estava
 sairDaSala();
 E=null;
 sessao.rodando=false;
 cancelAnimationFrame(sessao.raf);
 clearTimeout(sessao.timerHud);
 clearTimeout(sessao.timerFala);
 sessao.timers.forEach(function(t){ clearTimeout(t); });
 sessao.ouvintes.forEach(function(o){
  o[0].removeEventListener(o[1],o[2],o[3]);
 });
 if(sessao.audio){
  try{ sessao.audio.close(); }catch(e){}
 }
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

window.iniciarJogoArca=iniciarJogoArca;
window.fecharJogoArca=function(){ fecharInterno(false); };
window.JOGO_ARCA_DADOS={id:JOGO_ID,titulo:TITULO,descricao:DESCRICAO,
 finalTitulo:FINAL_TITULO,finalTexto:FINAL_TEXTO,finalRef:FINAL_REF,
 animaisPorJogador:ANIMAIS_POR_JOGADOR,
 fases:FASES.map(function(f){
  return {titulo:f.titulo,historia:f.historia,ref:f.ref,versiculo:f.ref};
 }),
 iniciar:iniciarJogoArca,
 sala:{entrar:entrarNaSala,mostrar:mostrarSala},
 bloqueio:{verificar:verificarBloqueio,
  bloqueado:bloqueadoMultiplayer,
  formatarRestante:formatarRestanteBloqueio,
  estado:function(){ return E?E.bloqueio:null; }},
 fechar:function(){ fecharInterno(false); },
 estado:function(){ return E; },
 voz:{alternar:alternarMicrofone,sinal:receberSinalVoz,
  desligar:desligarVozTotal,
  estado:function(){ return E?E.voz:null; }}};
})();
