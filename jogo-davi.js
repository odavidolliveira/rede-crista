// ===== Jogos de Davi em 3D de verdade (Three.js) =====
// "Deus escolhe Davi" (id 'escolhe') e "Davi fugindo de Saul" (id 'davi').
// MESMA jogatina, fases, textos, escolhas e progresso da versao anterior
// (canvas no index.html): andar pelo caminho ate a bandeira dourada e
// escolher entre 2 opcoes o que aconteceu na Biblia. So o visual muda:
// Three.js r128 da cdnjs, low-poly, joystick no celular, camera que gira
// arrastando na metade direita, WASD/setas + espaco no PC, dispose ao sair
// — o mesmo padrao do Ministerio de Jesus (jogo-jesus.js).
// "Davi fugindo de Saul" (pedido do David): cada fase abre com cutscene
// falando o texto biblico e, no momento certo, aparece um botao grande
// estilo God of War para apertar na hora (desviar da lanca, pular a
// janela de Mical, correr...). Errar ou demorar repete o momento, sem
// punir progresso. No jogo: botoes Desviar e Correr (segurar), alem do
// Pular; no PC, Q desvia e Shift corre. Cada cena e um lugar diferente
// (teletransporte entre cenas com cutscene). Adulao: Davi chega com os
// 400 seguindo. Ponta da capa jogavel: andar ate Saul dormindo e escolher
// arrancar a ponta da capa ou tentar matar Saul (errado: Saul acorda,
// puxa a espada e mata Davi; tenta de novo sem perder progresso). Certo:
// cutscene de 1 Samuel 24 e Davi sai mostrar a capa ao rei la fora, com
// cavalos e guerreiros procurando. Lanca e botija / mostrar de longe
// jogaveis do mesmo jeito (1 Samuel 26).
//
// API (quem chama e o index.html):
//   window.iniciarJogoDavi3D(idJogo, container, callbacks)
//     idJogo: 'escolhe' | 'davi'
//     container: elemento (ou id dele) onde a tela do jogo entra
//     callbacks (todos opcionais; sem eles usa os globais do index.html):
//       faseInicial: numero da fase (0..9). Sem ele: continua do progresso
//         (concluiu>0 comeca da fase 1; senao faseMaxima), igual ao atual.
//       obterProgresso(id) -> {faseMaxima, concluiu, tentativas}
//       salvarProgresso(id, progresso)  // mesmo formato de sempre; o merge
//         por maximo continua sendo do salvarDadosDesafio no index.html
//       mostrarVersiculo(ref, elemento) // ex.: mostrarVersoDesafio
//       avisarCriador(info) -> bool/Promise<bool> // info: {jogoId,
//         jogoTitulo, faseIndice, faseTitulo, referencia, mensagem}
//         Sem ele: mesmo padrao do jogo-jesus.js (fila local
//         'rc_avisos_criador' + tabela avisos_criador no Supabase).
//       aoSair()     // chamado ao sair/voltar (ex.: renderizarJogoDavi)
//       aoConcluir(id, progresso)
//       restaurarEstado: estado salvo do snapshot 'rc_jogo_em_andamento'
//         (ver abaixo); com ele a fase abre PAUSADA exatamente onde
//         estava. Sem ele (null/ausente), intro/cutscene normais.
// Continuar exatamente onde estava: snapshot continuo em localStorage
// 'rc_jogo_em_andamento' = {jogo:'davi'|'saul', fase, estado, salvoEm}
// ('davi' = Deus escolhe Davi/id 'escolhe'; 'saul' = fugindo/id 'davi').
// Salva a cada ~2s dentro da fase (nunca no painel de fase completa),
// ao esconder a aba e no pagehide. Sair voluntario limpa o snapshot
// deste jogo; completar a fase aponta para a proxima (estado:null) e
// completar o jogo limpa. Fechar sem avisarSaida (app morto) mantem.
//   Retorna {fechar:function(){}, estado:function(){}} ou null se o id ou
//   o container nao existirem. window.fecharJogoDavi3D() fecha sem aoSair.
// Se o Three.js nao baixar ou o WebGL falhar, mostra mensagem com Voltar
// (nunca quebra a pagina nem apaga progresso).
(function(){
'use strict';

// Dados das fases COPIADOS EXATOS do JOGOS_BIBLICOS do index.html
// (titulos, historias, perguntas, opcoes, consequencias, referencias,
// cenarios, npcs e extras). Se um texto mudar la, mudar aqui tambem —
// ou o index passa a ser a fonte unica e este bloco sai.
var JOGOS_BIBLICOS_DAVI={
 escolhe:{titulo:'Deus escolhe Davi',
  descricao:'O começo da história de Davi: o pastorzinho no campo, o leão e o urso, e Samuel chegando à casa de Jessé para ungir o rei que Deus escolheu.',
  finalTitulo:'Davi foi ungido rei!',
  finalTexto:'O menor da casa, o pastor de ovelhas, foi o escolhido de Deus. O homem vê o exterior, mas Deus vê o coração. A partir daquele dia, o Espírito do Senhor se apoderou de Davi.',
  finalRef:'1 Samuel 16:13',
  fases:[
  {titulo:'Fase 1 — O pastorzinho',cenario:'pasto',ref:'1 Samuel 16:11',
   historia:'Davi é o filho mais novo de Jessé. Enquanto os irmãos mais velhos ficam em casa, Davi passa os dias no campo, cuidando das ovelhas do pai. Ande pelo pasto até a bandeira.',
   pergunta:'Onde Davi estava enquanto a vida acontecia em casa?',
   extras:[['ovelha',-2.6,18],['ovelha',2.8,30],['ovelha',-3,42],['ovelha',2.4,48]],
   opcoes:[
    {texto:'Em casa, descansando, sem fazer nada',certa:false,consequencia:'Não era assim: Davi trabalhava no campo, cuidando das ovelhas do pai.'},
    {texto:'No campo, apascentando as ovelhas',certa:true,consequencia:'Isso mesmo: Davi era pastor e cuidava das ovelhas de Jessé.'}]},
  {titulo:'Fase 2 — O leão ataca',cenario:'pasto',ref:'1 Samuel 17:34-35',
   historia:'Um leão aparece no pasto e pega uma ovelha do rebanho! Davi está sozinho, só com o cajado e a funda. Ande até perto do leão e escolha o que ele fez.',
   pergunta:'O que Davi fez quando o leão pegou a ovelha?',
   extras:[['ovelha',-2.6,24],['ovelha',-3,44],['leao',2.2,50]],
   opcoes:[
    {texto:'Fugiu para o pai e os irmãos',certa:false,consequencia:'A ovelha se perde e o leão volta para pegar mais. Davi não fugiu.'},
    {texto:'Foi atrás do leão, livrou a ovelha e o matou',certa:true,consequencia:'Isso mesmo: Davi feriu o leão, livrou a ovelha da boca dele e o matou quando ele se levantou contra ele.'}]},
  {titulo:'Fase 3 — O urso também',cenario:'pasto',ref:'1 Samuel 17:36',
   historia:'Não foi só o leão: um urso também veio contra o rebanho. Davi já tinha vencido o leão com a ajuda de Deus. Ande até o urso e escolha.',
   pergunta:'O que aconteceu com o urso?',
   extras:[['ovelha',2.8,22],['ovelha',-2.8,40],['urso',-2.2,50]],
   opcoes:[
    {texto:'Davi deixou o urso levar as ovelhas',certa:false,consequencia:'O rebanho fica desprotegido. Davi protegeu as ovelhas também do urso.'},
    {texto:'Davi matou o urso, como fez com o leão',certa:true,consequencia:'Isso mesmo: Davi matou o leão e o urso, e depois diria que o Senhor o livrou das garras dos dois.'}]},
  {titulo:'Fase 4 — Samuel é enviado',cenario:'belem',ref:'1 Samuel 16:1-2',
   historia:'Deus rejeitou Saul como rei e manda o profeta Samuel a Belém, à casa de Jessé, porque escolheu um rei entre os filhos dele. Samuel tem medo de Saul. Ande até Samuel e escolha.',
   pergunta:'O que Samuel fez com a ordem de Deus?',
   npc:['Samuel','#f2ead8',false],
   opcoes:[
    {texto:'Ficou em Ramá, com medo de Saul',certa:false,consequencia:'Samuel tinha medo, mas obedeceu: Deus lhe disse como ir, levando uma novilha para o sacrifício.'},
    {texto:'Obedeceu e foi a Belém, à casa de Jessé',certa:true,consequencia:'Isso mesmo: Samuel fez como o Senhor disse e foi a Belém.'}]},
  {titulo:'Fase 5 — O filho forte',cenario:'belem',ref:'1 Samuel 16:6-7',
   historia:'Jessé apresenta os filhos. O primeiro, Eliabe, é alto e forte — cara de rei! Samuel pensa: "Certamente é este o ungido do Senhor". Ande até Eliabe e escolha.',
   pergunta:'Samuel ungiu Eliabe, o forte?',
   npc:['Eliabe','#7a4a21',false],npcAlto:true,
   opcoes:[
    {texto:'Sim, ungiu Eliabe na hora',certa:false,consequencia:'Deus disse não: "Não atentes para a sua aparência nem para a altura da sua estatura, porque eu o rejeitei".'},
    {texto:'Não: Deus vê o coração, não a aparência',certa:true,consequencia:'Isso mesmo: o homem vê o exterior, mas o Senhor vê o coração.'}]},
  {titulo:'Fase 6 — Nenhum dos sete',cenario:'belem',ref:'1 Samuel 16:10',
   historia:'Jessé faz passar sete filhos diante de Samuel, um por um. Todos fortes, todos apresentados — e Deus não escolhe nenhum deles. Ande até os irmãos e escolha.',
   pergunta:'Algum dos sete filhos foi o escolhido?',
   extras:[['pessoa',-2.6,46,'#5b7a3a'],['pessoa',2.6,48,'#7a3b69'],['pessoa',-3,52,'#8a5a33']],
   npc:['Samuel','#f2ead8',false],
   opcoes:[
    {texto:'Sim, Samuel ungiu o sétimo filho',certa:false,consequencia:'Nenhum dos sete foi escolhido. Samuel disse: "O Senhor não escolheu a estes".'},
    {texto:'Não, Deus não escolheu nenhum dos sete',certa:true,consequencia:'Isso mesmo: sete filhos passaram, e o Senhor não escolheu nenhum deles.'}]},
  {titulo:'Fase 7 — Falta um filho',cenario:'belem',ref:'1 Samuel 16:11',
   historia:'Samuel pergunta a Jessé: "Acabaram-se os jovens?" Jessé responde que ainda falta o menor — e ele está no campo, com as ovelhas. Ande e escolha o que Samuel mandou.',
   pergunta:'O que Samuel mandou fazer?',
   npc:['Jessé','#4a5a6b',false],
   opcoes:[
    {texto:'Ir embora, porque o rei não estava ali',certa:false,consequencia:'Samuel não desistiu: "Não nos assentaremos à mesa até que ele venha".'},
    {texto:'Mandar chamar o menor que estava no campo',certa:true,consequencia:'Isso mesmo: mandaram chamar Davi, que estava apascentando as ovelhas.'}]},
  {titulo:'Fase 8 — Davi chega',cenario:'belem',ref:'1 Samuel 16:12',
   historia:'Davi chega do campo: ruivo, de belos olhos e formoso de semblante. Não é o mais forte nem o mais velho — é o menor da casa. Ande até Samuel e escolha o que Deus disse.',
   pergunta:'O que o Senhor disse a Samuel quando Davi chegou?',
   npc:['Samuel','#f2ead8',false],
   opcoes:[
    {texto:'"Espera ele crescer mais um pouco"',certa:false,consequencia:'Deus não mandou esperar: "Levanta-te e unge-o, porque é este mesmo".'},
    {texto:'"Levanta-te e unge-o, porque é este mesmo"',certa:true,consequencia:'Isso mesmo: o escolhido de Deus era Davi, o pastorzinho.'}]},
  {titulo:'Fase 9 — A unção',cenario:'belem',ref:'1 Samuel 16:13',
   historia:'Samuel pega o chifre do azeite diante de todos os irmãos de Davi. É o momento de ungir o futuro rei de Israel. Ande até Samuel e escolha.',
   pergunta:'O que Samuel fez com o azeite?',
   extras:[['pessoa',-2.6,47,'#5b7a3a'],['pessoa',2.7,49,'#7a3b69']],
   npc:['Samuel','#f2ead8',false],
   opcoes:[
    {texto:'Guardou o azeite e foi embora',certa:false,consequencia:'Samuel ungiu Davi ali mesmo, no meio dos seus irmãos.'},
    {texto:'Ungiu Davi no meio dos seus irmãos',certa:true,consequencia:'Isso mesmo: Samuel tomou o chifre do azeite e ungiu Davi no meio dos seus irmãos.'}]},
  {titulo:'Fase 10 — O Espírito vem sobre Davi',cenario:'pasto',ref:'1 Samuel 16:13',
   historia:'Davi foi ungido rei, mas Saul ainda está no trono. Davi volta para as ovelhas e espera o tempo de Deus, sem tomar o reino na força. Ande pelo pasto e escolha o que aconteceu.',
   pergunta:'O que aconteceu com Davi a partir daquele dia?',
   extras:[['ovelha',-2.6,26],['ovelha',2.8,40],['ovelha',-3,50]],
   opcoes:[
    {texto:'Tomou o trono de Saul na força no mesmo dia',certa:false,consequencia:'Davi esperou o tempo de Deus. Ele não tomou o reino na força.'},
    {texto:'O Espírito do Senhor se apoderou de Davi',certa:true,consequencia:'Isso mesmo: desde aquele dia, o Espírito do Senhor se apoderou de Davi.'}]}
  ]},
 davi:{titulo:'Davi fugindo de Saul',
  descricao:'Saul quer matar Davi, e Davi foge — mas tem Saul nas mãos duas vezes e escolhe não se vingar. Cada cena é um lugar: cutscene da Palavra com botão para apertar na hora certa, Davi chegando a Adulão com os 400, a ponta da capa jogável na caverna (arrancar a capa ou tentar matar Saul?) e a lança e a botija no acampamento. Ande com joystick, 💨 Desviar e 🏃 Correr.',
  finalTitulo:'Você completou a fuga de Davi!',
  finalTexto:'Davi teve Saul nas mãos duas vezes — na caverna e no acampamento — e nas duas escolheu não se vingar: respeitou o ungido do Senhor e deixou o julgamento com Deus.',
  finalRef:'1 Samuel 26:24',
  fases:[
  {titulo:'Fase 1 — A lança no palácio',cenario:'palacio',ref:'1 Samuel 18:10-11',
   historia:'Saul está atormentado e Davi toca harpa para acalmá-lo. De repente, Saul pega a lança para encravar Davi na parede. Ande até a porta e escolha o que Davi fez.',
   pergunta:'O que Davi fez quando Saul lançou a lança?',
   npc:['Saul','#6b2d5b',true],
   opcoes:[
    {texto:'Ficou sentado tocando, sem se mexer',certa:false,consequencia:'A lança acerta Davi. No texto, ele se desviou duas vezes e escapou.'},
    {texto:'Desviou-se da lança e fugiu',certa:true,consequencia:'Isso mesmo: Davi se desviou e a lança fincou na parede.'}]},
  {titulo:'Fase 2 — A janela de Mical',cenario:'casa',ref:'1 Samuel 19:11-12',
   historia:'Saul manda mensageiros vigiarem a casa de Davi para matá-lo pela manhã. Mical, esposa de Davi, avisa do perigo. Ande até a casa e escolha a saída.',
   pergunta:'Como Davi escapou da casa vigiada?',
   npc:['Mical','#7a3b69',false],
   opcoes:[
    {texto:'Saiu pela porta, na frente dos mensageiros',certa:false,consequencia:'Os mensageiros pegam Davi na porta. Não foi assim que ele escapou.'},
    {texto:'Mical o desceu pela janela e ele fugiu',certa:true,consequencia:'Isso mesmo: Mical desceu Davi pela janela, e ele escapou e fugiu.'}]},
  {titulo:'Fase 3 — Refúgio com Samuel',cenario:'campo',ref:'1 Samuel 19:18',
   historia:'Davi escapou, mas Saul continua procurando por ele. Davi precisa de um lugar seguro e de direção de Deus. Ande pelo caminho e escolha para onde fugir.',
   pergunta:'Para onde Davi fugiu depois de escapar de Saul?',
   npc:['Samuel','#f2ead8',false],
   opcoes:[
    {texto:'Voltou sozinho para o palácio de Saul',certa:false,consequencia:'Saul prende Davi no palácio. Davi não voltou para as mãos de quem queria matá-lo.'},
    {texto:'Foi até Samuel, em Ramá, e contou tudo',certa:true,consequencia:'Isso mesmo: Davi fugiu para Samuel em Ramá e lhe contou tudo o que Saul tinha feito.'}]},
  {titulo:'Fase 4 — As flechas de Jônatas',cenario:'campo',ref:'1 Samuel 20:35-42',
   historia:'Jônatas, filho de Saul e grande amigo de Davi, combina um sinal com flechas no campo: se a flecha passar além do moço, é porque Saul quer matar Davi e ele deve fugir. Ande até Jônatas e escolha.',
   pergunta:'A flecha passou além do moço. O que isso significava?',
   npc:['Jônatas','#3a6b4f',false],
   opcoes:[
    {texto:'Que Davi podia voltar em paz para o palácio',certa:false,consequencia:'Era o contrário: a flecha além do moço era o sinal de perigo. Davi tinha que fugir.'},
    {texto:'Que Davi devia fugir, porque Saul queria matá-lo',certa:true,consequencia:'Isso mesmo: Davi se despediu de Jônatas chorando e fugiu, guardando a aliança entre os dois.'}]},
  {titulo:'Fase 5 — A caverna de Adulão',cenario:'caverna-fora',ref:'1 Samuel 22:1-2',
   historia:'Davi se esconde na caverna de Adulão. A família dele desce para ficar com ele — e também homens aflitos, endividados e amargurados de espírito, uns 400 homens seguindo Davi. Ande até a caverna com eles e escolha.',objetivo:'Chegue à caverna de Adulão com os 400 homens atrás de você.',
   pergunta:'Quem se juntou a Davi na caverna de Adulão?',
   extras:[['pessoa',-2.6,47,'#5b7a3a'],['pessoa',2.7,49,'#8a5a33']],
   opcoes:[
    {texto:'Ninguém: Davi ficou totalmente sozinho',certa:false,consequencia:'Davi não ficou sozinho: ajuntaram-se a ele uns quatrocentos homens, e ele se fez chefe deles.'},
    {texto:'A família e uns 400 homens aflitos',certa:true,consequencia:'Isso mesmo: todo homem aflito, endividado e amargurado se ajuntou a Davi na caverna.'}]},
  {titulo:'Fase 6 — Onde se esconder?',cenario:'caverna-fora',ref:'1 Samuel 24:3',
   historia:'Saul vem com três mil homens escolhidos procurar Davi no deserto de En-Gedi. Davi e seus homens estão por perto. Ande até o esconderijo e escolha onde ficar.',
   pergunta:'Onde Davi e seus homens estavam escondidos?',
   opcoes:[
    {texto:'Na margem aberta do Rio Jordão, à vista de todos',certa:false,consequencia:'Os homens de Saul veem Davi de longe e o capturam. No texto, ele estava escondido.'},
    {texto:'No fundo da caverna de En-Gedi',certa:true,consequencia:'Isso mesmo: Saul entrou na caverna sem saber que Davi e seus homens estavam no fundo dela.'}]},
  {titulo:'Fase 7 — A ponta da capa',cenario:'caverna-dentro',ref:'1 Samuel 24:4-7',
   historia:'Dentro da caverna, Saul está descansando, indefeso. Os homens de Davi dizem: "Hoje Deus entregou o seu inimigo nas suas mãos". Ande com cuidado até Saul dormindo: chegando perto, aparecem os botões — arrancar um pedaço da capa ou tentar matar Saul.',objetivo:'Ande com cuidado até Saul dormindo na caverna.',
   pergunta:'O que Davi fez com Saul na caverna?',
   npc:['Saul','#6b2d5b',true],dormindo:true,
   opcoes:[
    {texto:'Tentou matar o rei Saul',certa:false,consequencia:'Saul acorda, luta com Davi e o mata. Davi não levantou a mão contra o ungido do Senhor.'},
    {texto:'Cortou só a ponta da capa de Saul',certa:true,consequencia:'Isso mesmo: Davi cortou a ponta da capa e impediu seus homens de ferir Saul, o ungido do Senhor.'}]},
  {titulo:'Fase 8 — Mostrar a capa',cenario:'monte',ref:'1 Samuel 24:10-12',
   historia:'Saul sai da caverna sem saber de nada. Davi sai atrás, com a ponta da capa na mão: a prova de que pôde matar Saul e não matou. Lá fora estão o rei, os cavalos e os guerreiros procurando Davi. Ande até o rei e mostre a capa.',objetivo:'Saia da caverna, ande até o rei e mostre a ponta da capa.',
   pergunta:'O que Davi fez depois que Saul saiu da caverna?',
   npc:['Saul','#6b2d5b',true],
   opcoes:[
    {texto:'Atacou Saul pelas costas',certa:false,consequencia:'Os três mil homens de Saul cercam Davi. Não foi vingança que Davi escolheu.'},
    {texto:'Chamou Saul, mostrou a capa e poupou o rei',certa:true,consequencia:'Isso mesmo: Davi mostrou a ponta da capa — "se eu quisesse te matar, eu te matava" — e Saul reconheceu a justiça de Davi.'}]},
  {titulo:'Fase 9 — A lança e a botija',cenario:'acampamento',ref:'1 Samuel 26:7-12',
   historia:'De novo Saul persegue Davi. De noite, Davi desce ao acampamento com Abisai e encontra Saul dormindo, com a lança fincada na terra junto à cabeça e a botija de água ao lado. Ande até Saul: chegando perto, aparecem os botões.',objetivo:'Ande em silêncio até Saul dormindo no acampamento.',
   pergunta:'O que Davi fez no acampamento de Saul?',
   npc:['Saul','#6b2d5b',true],dormindo:true,
   extras:[['pessoa',-2.8,47,'#3a6b4f']],
   opcoes:[
    {texto:'Deixou Abisai matar Saul dormindo',certa:false,consequencia:'Davi não deixou: "Não o mates; quem estendeu a mão contra o ungido do Senhor e ficou inocente?"'},
    {texto:'Pegou só a lança e a botija de água',certa:true,consequencia:'Isso mesmo: Davi levou a lança e a botija que estavam junto à cabeça de Saul, e ninguém acordou.'}]},
  {titulo:'Fase 10 — Mostrar de longe',cenario:'monte',ref:'1 Samuel 26:22-24',
   historia:'Davi sobe ao monte, longe do acampamento, com a lança de Saul na mão. Lá embaixo estão o rei e os guerreiros. É a segunda prova de que pôde matar o rei e não matou. Ande até o alto e mostre a lança de longe.',objetivo:'Suba ao monte e mostre a lança de longe.',
   pergunta:'O que Davi fez com a lança de Saul?',
   npc:['Saul','#6b2d5b',true],
   opcoes:[
    {texto:'Jogou a lança contra Saul',certa:false,consequencia:'Davi não se vingou nem na segunda vez. Ele devolveu a lança e deixou o julgamento com Deus.'},
    {texto:'Mostrou a lança e mandou buscá-la, poupando o rei',certa:true,consequencia:'Isso mesmo: "Eis aqui a lança do rei; venha um dos moços e leve-a". Davi poupou Saul outra vez.'}]}
  ]}
};

var THREE_CDN='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
// Mesmas pedras/obstaculos e mesma chegada da versao anterior:
var PEDRAS_JOGO=[[-1,20],[1.2,38]];
var Z_BANDEIRA=55, Z_ESCOLHA=54, X_LIMITE=30;
// Mapa grande pra andar de verdade (David: "mapa que de pra andar",
// "mapa grande"): ao ar livre sao ~60 de largura x 57 de comprimento
// livres, nao um corredor. Palacio e dentro da caverna sao saloes
// largos (~28 x 57) com parede, tambem exploraveis a pe.
function cenarioAtual(){
 return (E&&E.jogo&&E.jogo.fases[E.fase])?E.jogo.fases[E.fase].cenario:'campo';
}
function limiteXAtual(){
 var c=cenarioAtual();
 return (c==='caverna-dentro'||c==='palacio')?14:X_LIMITE;
}
// ===== Easter eggs escondidos no mapa (David: "precisa ter que achar
// eggs no mapa", "pessoa tem que ser motivada a encontrar") =====
// Um por fase, longe do caminho e do objetivo, sem marca de longe:
// o nome/botao so aparece de perto (padrao do Ministerio de Jesus).
// Cada um vale +3 pontos uma unica vez, vai para o album (faltantes
// cinza com o nome, pra motivar) e sincroniza na conta sem dobrar.
// Deus escolhe Davi: 10 eggs. Davi fugindo de Saul: 12 (a caverna
// tem 3, pra valer bisbilhotar e explorar la dentro).
var EGGS_DAVI={
 escolhe:[
  {id:'ovelha-rosa',nome:'Ovelhinha rosa',emoji:'🐑',fase:0,x:-24,z:44,tipo:'ovelha-rosa',ref:'1 Samuel 16:11',texto:'Uma ovelhinha rosa escondida no pasto! Davi cuidava das ovelhas do pai no campo.'},
  {id:'leao-dormindo',nome:'Leão dormindo',emoji:'🦁',fase:1,x:25,z:12,tipo:'leao',ref:'1 Samuel 17:34-35',texto:'Um leão dormindo longe do rebanho. Davi livrou a ovelha da boca do leão.'},
  {id:'urso-escondido',nome:'Urso escondido',emoji:'🐻',fase:2,x:-25,z:14,tipo:'urso',ref:'1 Samuel 17:36',texto:'Um urso escondido entre as árvores. Davi também venceu o urso.'},
  {id:'novilha-sacrificio',nome:'Novilha do sacrifício',emoji:'🐄',fase:3,x:25,z:40,tipo:'novilha',ref:'1 Samuel 16:2',texto:'A novilha que Deus mandou Samuel levar para o sacrifício em Belém.'},
  {id:'harpa-davi',nome:'Harpa de Davi',emoji:'🎵',fase:4,x:-25,z:38,tipo:'harpa',ref:'1 Samuel 16:23',texto:'A harpa de Davi: quando ele tocava, Saul se acalmava.'},
  {id:'paes-queijos',nome:'Pães e queijos de Jessé',emoji:'🧀',fase:5,x:26,z:16,tipo:'paes',ref:'1 Samuel 17:17-18',texto:'Os pães e os dez queijos que Jessé mandou Davi levar aos irmãos.'},
  {id:'cajado-pastor',nome:'Cajado de pastor',emoji:'🦯',fase:6,x:-26,z:18,tipo:'cajado',ref:'1 Samuel 17:40',texto:'O cajado de pastor de Davi, que ele levava na mão.'},
  {id:'cinco-pedras',nome:'Cinco pedras lisas',emoji:'🪨',fase:7,x:25,z:44,tipo:'pedras',ref:'1 Samuel 17:40',texto:'As cinco pedras lisas do ribeiro que Davi pôs no alforje.'},
  {id:'chifre-azeite',nome:'Chifre do azeite',emoji:'🏺',fase:8,x:-24,z:46,tipo:'chifre',ref:'1 Samuel 16:13',texto:'O chifre do azeite com que Samuel ungiu Davi.'},
  {id:'noe-arca',nome:'Noé construindo a arca',emoji:'🛶',fase:9,x:24,z:28,tipo:'noe',ref:'Gênesis 6:14',texto:'Noé martelando a madeira da arca! Um segredo de outro tempo, escondido no pasto.'}
 ],
 davi:[
  {id:'harpa-palacio',nome:'Harpa no palácio',emoji:'🎵',fase:0,x:-11,z:44,tipo:'harpa',ref:'1 Samuel 18:10',texto:'A harpa que Davi tocava para acalmar Saul no palácio.'},
  {id:'corda-janela',nome:'Corda da janela de Mical',emoji:'🪢',fase:1,x:25,z:40,tipo:'corda',ref:'1 Samuel 19:12',texto:'A corda da janela por onde Mical desceu Davi para ele fugir.'},
  {id:'flecha-jonatas',nome:'Flecha de Jônatas',emoji:'🏹',fase:2,x:-25,z:16,tipo:'flecha',ref:'1 Samuel 20:35-36',texto:'Uma flecha de Jônatas no campo, do sinal combinado com Davi.'},
  {id:'manto-jonatas',nome:'Manto de Jônatas',emoji:'🧥',fase:3,x:25,z:18,tipo:'manto',ref:'1 Samuel 18:4',texto:'O manto que Jônatas tirou e deu a Davi, seu grande amigo.'},
  {id:'fogueira-adulao',nome:'Fogueira de Adulão',emoji:'🔥',fase:4,x:-24,z:42,tipo:'fogueira',ref:'1 Samuel 22:1-2',texto:'A fogueira dos 400 homens que se ajuntaram a Davi em Adulão.'},
  {id:'tocha-engedi',nome:'Tocha de En-Gedi',emoji:'🔦',fase:5,x:24,z:14,tipo:'tocha',ref:'1 Samuel 24:3',texto:'Uma tocha perto da caverna de En-Gedi, onde Davi se escondeu.'},
  {id:'morcego-caverna',nome:'Morcego da caverna',emoji:'🦇',fase:6,x:-11,z:16,tipo:'morcego',ref:'1 Samuel 24:3',texto:'Um morceguinho pendurado no fundo da caverna de En-Gedi.'},
  {id:'tocha-caverna',nome:'Tocha antiga da caverna',emoji:'🕯️',fase:6,x:11.5,z:34,tipo:'tocha',ref:'1 Samuel 24:3',texto:'Uma tocha antiga esquecida num canto da caverna.'},
  {id:'pedra-brilhante',nome:'Pedra brilhante da caverna',emoji:'💎',fase:6,x:-11.5,z:46,tipo:'brilhante',ref:'1 Samuel 24:3',texto:'Uma pedrinha brilhante escondida no fundo da caverna.'},
  {id:'escudo-guerreiro',nome:'Escudo de guerreiro',emoji:'🛡️',fase:7,x:-25,z:20,tipo:'escudo',ref:'1 Samuel 24:2',texto:'Um escudo dos guerreiros de Saul que procuravam Davi.'},
  {id:'botija-reserva',nome:'Botija reserva',emoji:'🏺',fase:8,x:25,z:14,tipo:'botija',ref:'1 Samuel 26:12',texto:'Uma botija de água do acampamento de Saul.'},
  {id:'lanca-reserva',nome:'Lança reserva',emoji:'🔱',fase:9,x:-25,z:44,tipo:'lanca',ref:'1 Samuel 26:22',texto:'Uma lança reserva no monte, longe do acampamento.'}
 ]};
function eggsDoJogo(){ return EGGS_DAVI[E.jogoId]||[]; }
function eggsAchados(){
 var p=obterProgresso();
 return Array.isArray(p.easterEggs)?p.easterEggs:[];
}
function eggsFaltam(){
 var achados=eggsAchados();
 return eggsDoJogo().filter(function(e){ return achados.indexOf(e.id)<0; }).length;
}
// Mesmos temas de cor por cenario do desenharCenaJogo antigo:
// [ceu, chao1, chao2, caminho]
var TEMAS={
 'pasto':['#a8d0f0','#6fae52','#5d9a45','#cbb27a'],
 'campo':['#a8d0f0','#7fae5a','#6b9a4c','#cbb27a'],
 'monte':['#a8d0f0','#8a9a5b','#77854c','#c2a878'],
 'belem':['#bcd9f2','#c9b48f','#b8a077','#a98f63'],
 'casa':['#bcd9f2','#a8bf7a','#96ad68','#cbb27a'],
 'palacio':['#e8dcc0','#c9b48f','#b89b6a','#8a2f2b'],
 'caverna-fora':['#a8d0f0','#9a8a6b','#87755a','#b8a077'],
 'caverna-dentro':['#2b2118','#4a3a28','#3d2f20','#5b4a33'],
 'acampamento':['#2e3a5c','#4a5a48','#3e4f3c','#6b7a5b']
};

// Cutscenes de "Davi fugindo de Saul": 3 falas curtas por fase, sempre
// nesta ordem para fazer sentido: (1) ponte — onde Davi esta e por que,
// ligando com a fase anterior (inclusive os trechos que o jogo pula);
// (2) a cena acontecendo, com quem fala visivel ao lado de Davi;
// (3) a tensao — e ai entra o botao de hora certa, que e o ato em si
// (nunca contar o desfecho antes do botao, nem repetir na fase o que o
// botao ja fez: nas fases 7-10 o botao e a preparacao, e o ato grande
// acontece jogando, chegando perto do rei).
var CUTSCENES_FUGA=[
 {passos:[
  {quem:'NARRADOR',texto:'Davi venceu Golias e o povo canta o nome dele. Saul fica com ciúmes e passa a olhar Davi como inimigo.',ref:'1 Samuel 18:7-9'},
  {quem:'NARRADOR',texto:'No palácio, Davi toca harpa para acalmar Saul. Mas Saul está com uma lança na mão, mirando Davi.',ref:'1 Samuel 18:10'},
  {quem:'SAUL',texto:'“Encravarei Davi na parede!”',ref:'1 Samuel 18:11'}],
  acao:{rotulo:'DESVIAR!',emoji:'💨',anim:'desviar',sucesso:'Isso! Davi se desviou — duas vezes! Agora corre para a porta e foge!'}},
 {passos:[
  {quem:'NARRADOR',texto:'Saul não desistiu: mandou mensageiros vigiarem a casa de Davi para matá-lo logo pela manhã.',ref:'1 Samuel 19:11'},
  {quem:'MICAL',texto:'“Se você não escapar esta noite, amanhã vão te matar.”',ref:'1 Samuel 19:11'},
  {quem:'NARRADOR',texto:'A porta está vigiada. A única saída é a janela — Mical vai descer Davi por ela.',ref:'1 Samuel 19:12'}],
  acao:{rotulo:'PULAR A JANELA!',emoji:'🪟',anim:'pular',sucesso:'Isso! Davi desceu pela janela, escapou e fugiu na noite!'}},
 {passos:[
  {quem:'NARRADOR',texto:'Davi escapou da casa, mas Saul continua atrás dele. Davi precisa de um lugar seguro e da direção de Deus.',ref:'1 Samuel 19:18'},
  {quem:'NARRADOR',texto:'Ele decide fugir para o profeta Samuel, em Ramá, e contar tudo o que Saul tinha feito.',ref:'1 Samuel 19:18'},
  {quem:'NARRADOR',texto:'Corre, Davi! Samuel está logo ali, no fim do caminho.',ref:'1 Samuel 19:18'}],
  acao:{rotulo:'CORRER!',emoji:'🏃',anim:'correr',sucesso:'Isso! Davi chegou a Samuel e contou tudo. Ali ele ficou a salvo.'}},
 {passos:[
  {quem:'NARRADOR',texto:'Saul quebrou a promessa e tentou matar Davi outra vez. Jônatas, filho de Saul e amigo de Davi, combina um sinal secreto no campo.',ref:'1 Samuel 20:35-38'},
  {quem:'JÔNATAS',texto:'“Se a flecha passar além do moço, fuja: é sinal de que meu pai quer te matar.”',ref:'1 Samuel 20:37-38'},
  {quem:'NARRADOR',texto:'Jônatas atira… e a flecha passa além do moço. É o sinal de perigo! Os dois se despedem chorando.',ref:'1 Samuel 20:38-42'}],
  acao:{rotulo:'FUGIR!',emoji:'🏃',anim:'correr',sucesso:'Isso! Davi fugiu, guardando a aliança com Jônatas.'}},
 {passos:[
  {quem:'NARRADOR',texto:'Davi passou por Nobe e por Gate, sempre fugindo de Saul. Agora ele se esconde na caverna de Adulão.',ref:'1 Samuel 21-22:1'},
  {quem:'NARRADOR',texto:'A família de Davi desce para ficar com ele. E vem mais gente: homens aflitos, endividados e amargurados de espírito.',ref:'1 Samuel 22:1-2'},
  {quem:'NARRADOR',texto:'São uns quatrocentos homens! Davi se torna o chefe deles. Recebe todo mundo, Davi!',ref:'1 Samuel 22:2'}],
  acao:{rotulo:'RECEBER OS 400!',emoji:'🙌',anim:'bracos',sucesso:'Isso! Leva os 400 para a caverna de Adulão.'}},
 {passos:[
  {quem:'NARRADOR',texto:'O tempo passou e Saul continua perseguindo Davi. Agora vem com três mil homens escolhidos procurá-lo no deserto de En-Gedi.',ref:'1 Samuel 24:2'},
  {quem:'NARRADOR',texto:'Davi e seus homens estão escondidos no fundo de uma caverna. De repente, Saul entra nela — sem saber que Davi está ali!',ref:'1 Samuel 24:3'},
  {quem:'NARRADOR',texto:'Silêncio total, Davi! Fica escondido e quietinho.',ref:'1 Samuel 24:3'}],
  acao:{rotulo:'ESCONDER!',emoji:'🙈',anim:'agachar',sucesso:'Isso! Saul entrou na caverna sem ver Davi. Chega perto dele com cuidado.'}},
 {passos:[
  {quem:'NARRADOR',texto:'Dentro da caverna, Saul está descansando, indefeso. Os homens de Davi sussurram: “Hoje Deus entregou o seu inimigo nas suas mãos!”',ref:'1 Samuel 24:4'},
  {quem:'DAVI',texto:'“O Senhor me guarde de fazer isso ao meu senhor, o ungido do Senhor.”',ref:'1 Samuel 24:6'},
  {quem:'NARRADOR',texto:'Davi não vai matar o rei. Ele se levanta devagarinho e chega perto de Saul dormindo…',ref:'1 Samuel 24:4-7'}],
  acao:{rotulo:'ANDAR DEVAGARINHO!',emoji:'🤫',anim:'agachar',sucesso:'Isso! Chegou perto sem acordar Saul. Agora escolhe o que fazer.'}},
 {passos:[
  {quem:'NARRADOR',texto:'Saul sai da caverna sem saber de nada. Davi ficou com a ponta da capa do rei na mão: a prova de que pôde matar Saul e não matou.',ref:'1 Samuel 24:8'},
  {quem:'NARRADOR',texto:'Lá fora estão Saul, os cavalos e os guerreiros. Davi sai atrás do rei, sem atacar — só para mostrar a capa.',ref:'1 Samuel 24:8'},
  {quem:'NARRADOR',texto:'Sai da caverna, Davi, e vai até o rei mostrar a prova.',ref:'1 Samuel 24:8-11'}],
  acao:{rotulo:'SAIR DA CAVERNA!',emoji:'🏃',anim:'correr',sucesso:'Isso! Agora anda até o rei e mostra a ponta da capa.'}},
 {passos:[
  {quem:'NARRADOR',texto:'Saul voltou a perseguir Davi. De noite, Davi desce ao acampamento com Abisai e encontra Saul dormindo, com a lança fincada na terra junto à cabeça.',ref:'1 Samuel 26:1-7'},
  {quem:'ABISAI',texto:'“Deus entregou o seu inimigo nas suas mãos! Deixa eu matá-lo com a própria lança!”',ref:'1 Samuel 26:8'},
  {quem:'DAVI',texto:'“Não o mates! Quem estendeu a mão contra o ungido do Senhor e ficou inocente?”',ref:'1 Samuel 26:9'}],
  acao:{rotulo:'ANDAR EM SILÊNCIO!',emoji:'🤫',anim:'agachar',sucesso:'Isso! Chega perto de Saul dormindo, sem acordar ninguém.'}},
 {passos:[
  {quem:'NARRADOR',texto:'Davi pegou só a lança e a botija de água de Saul e saiu do acampamento. Ninguém viu, ninguém acordou.',ref:'1 Samuel 26:12'},
  {quem:'NARRADOR',texto:'Agora Davi atravessa para o outro lado e sobe ao monte, bem longe, com a lança do rei na mão.',ref:'1 Samuel 26:13'},
  {quem:'NARRADOR',texto:'É a segunda prova de que Davi pôde matar o rei e não matou. Sobe ao alto do monte, Davi!',ref:'1 Samuel 26:13-22'}],
  acao:{rotulo:'SUBIR AO MONTE!',emoji:'🏃',anim:'correr',sucesso:'Isso! Do alto, mostra a lança de longe para Saul.'}}
];
// Tempos do botao de hora certa (janela generosa, para crianca tambem):
var QTE_PREPARO=1.0, QTE_JANELA=2.6, QTE_SUCESSO=1.2, QTE_FALHA=1.1;

var E=null; // estado da sessao ativa (uma por vez)

function el(tag,classe,texto){
 var e=document.createElement(tag);
 if(classe) e.className=classe;
 if(texto!==undefined) e.textContent=texto;
 return e;
}
function embaralhar(lista){
 var a=lista.slice();
 for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; }
 return a;
}
function clamp(v,a,b){ return Math.max(a,Math.min(b,v)); }

// ===== CSS proprio (prefixo jd-, valores espelhados do .jj- do Jesus) =====
var CSS_JD=[
'.jd-tela{position:fixed;inset:0;z-index:999;overscroll-behavior:none;background:#79b5dd;overflow:hidden;touch-action:none;font-family:Poppins,Noto Color Emoji,Segoe UI Emoji,Apple Color Emoji,Arial,sans-serif}',
'.jd-tela button,.jd-tela textarea{font-family:inherit;font-weight:600}',
'.jd-virar{position:absolute;inset:0;z-index:9;display:none;align-items:center;justify-content:center;text-align:center;background:#10283f;color:#fff;padding:24px;box-sizing:border-box}',
'.jd-3d{position:absolute;inset:0}.jd-3d canvas{display:block}',
'.jd-hud{position:absolute;top:0;left:0;right:0;z-index:3;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-start;gap:6px 10px;box-sizing:border-box;padding:10px 12px;pointer-events:none;color:#fff;text-shadow:0 1px 4px rgba(0,0,0,.65)}',
'.jd-hud-esq{display:flex;flex-direction:column;gap:2px;max-width:78%;min-width:0;overflow-wrap:break-word;opacity:1;transition:opacity .8s ease}',
'.jd-hud-esq.jd-oculta{opacity:0}',
'.jd-hud-esq b{font-size:15px}.jd-hud-esq span{font-size:12.5px}',
'.jd-hud-dir{display:flex;align-items:center;gap:10px;flex:none}',
'#jd-pause{pointer-events:auto;width:48px;height:48px;flex:none;border-radius:50%;border:1px solid rgba(20,30,45,.14);background:rgba(255,255,255,.97);color:#14181f;font-size:20px;line-height:1;cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,.22)}',
'.jd-pilula{pointer-events:none;display:flex;align-items:center;gap:10px;flex:none}',
'.jd-pilula-btn{pointer-events:auto;width:48px;height:48px;flex:none;border:1px solid rgba(20,30,45,.14);background:rgba(255,255,255,.97);color:#14181f;border-radius:50%;display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,.22)}',
'.jd-pilula-btn.desligado{opacity:.35}',
'.jd-pilula-btn:active{background:#eef2f6}',
'.jd-hud-esq{display:none!important}',


'.jd-joy{position:absolute;left:26px;bottom:26px;z-index:3;width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.16);border:2px solid rgba(255,255,255,.55);touch-action:none}',
'.jd-knob{position:absolute;left:50%;top:50%;width:58px;height:58px;border-radius:50%;background:rgba(255,255,255,.78);border:2px solid rgba(20,50,80,.5);transform:translate(-50%,-50%);pointer-events:none;will-change:transform}',
'.jd-botoes{position:absolute;right:24px;bottom:30px;z-index:3;display:flex;flex-direction:column;gap:14px;align-items:flex-end}',
'.jd-botoes button{border:2px solid rgba(255,255,255,.75);border-radius:999px;padding:16px 24px;font-size:15.5px;font-weight:bold;color:#fff;background:rgba(10,30,50,.6);cursor:pointer;touch-action:none;max-width:62vw;overflow-wrap:break-word;white-space:normal}',
'.jd-painel{position:absolute;inset:0;z-index:6;display:flex;align-items:center;justify-content:center;background:rgba(5,15,28,.55);padding:16px;box-sizing:border-box}',
'.jd-caixa{background:#fff;color:#1c2733;border:1px solid rgba(20,30,45,.12);border-radius:22px;padding:20px 22px;max-width:620px;width:100%;max-height:92%;max-height:92dvh;overflow:auto;touch-action:pan-y;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;overflow-wrap:break-word;box-shadow:0 14px 40px rgba(0,0,0,.28);box-sizing:border-box}',
'.jd-caixa h3{margin:4px 0 8px;font-size:20px;color:#14181f}',
'.jd-tag{letter-spacing:2px;font-size:11.5px;font-weight:bold;color:#a87b00;margin:0}',
'.jd-ref{color:#5b6b7a;font-size:12.5px}',
'.jd-historia{font-size:15px;line-height:1.55}',
'.jd-objetivo{font-size:13px;color:#8a6500;font-weight:bold}',
'.jd-pergunta{font-weight:bold;font-size:16.5px;line-height:1.45}',
'.jd-opcoes{display:grid;gap:10px;margin:14px 0 4px}',
'.jd-opcoes button{border:2px solid rgba(255,255,255,.35);border-radius:12px;padding:15px 16px;font-size:15px;font-weight:bold;cursor:pointer;color:#1c2733;background:#f2f5f8;text-align:left;overflow-wrap:break-word;white-space:normal}',
'.jd-resultado{font-weight:bold;line-height:1.55;border-radius:9px;padding:12px}',
'.jd-resultado.certo{background:#e6f4ea;color:#14532d}',
'.jd-resultado.errado{background:#fdecec;color:#7a1f1a}',
'.jd-verso{font-family:Lora,Georgia,serif;background:#fdf6e0;border-left:4px solid #e8b93d;border-radius:8px;padding:12px 14px;margin:12px 0;line-height:1.65}',
'.jd-verso .ref{color:#8a6500;font-weight:bold;font-size:13px;margin:0 0 6px}',
'.jd-verso p{margin:6px 0}',
'.jd-linha-botoes{display:flex;gap:10px;flex-wrap:wrap;margin-top:16px}',
'.jd-linha-botoes button{flex:1;min-width:min(140px,100%);overflow-wrap:break-word;white-space:normal;border:0;border-radius:12px;padding:15px 16px;font-size:15px;font-weight:bold;cursor:pointer;color:#fff}',
'.jd-azul{background:#1a73c9}.jd-vermelho{background:#c92b3a}.jd-amarelo{background:#e8b93d;color:#3a2c00!important}.jd-preto{background:#111}',
'.jd-caixa textarea{width:100%;box-sizing:border-box;border:1px solid rgba(20,30,45,.25);border-radius:12px;padding:10px;font-size:16px;color:#1c2733;background:#fff}',
'.jd-botoes button.ativo{background:#e8a33d}',
'#jd-desviar{background:rgba(26,115,201,.75)}',
'.jd-cutscene{position:absolute;inset:0;z-index:7;pointer-events:none;display:none}',
'.jd-cutscene .barra{position:absolute;left:0;right:0;height:0;background:transparent}',
'.jd-cutscene .barra-cima{top:0}.jd-cutscene .barra-baixo{bottom:0}',
'.jd-cut-balao{position:absolute;top:10px;left:12px;width:min(560px,72vw);max-height:27vh;max-height:27dvh;display:flex;flex-direction:column;pointer-events:auto;background:rgba(8,22,38,.82);color:#fff;border-radius:12px;padding:8px 12px;box-sizing:border-box;box-shadow:0 6px 18px rgba(0,0,0,.35)}',
'.jd-cut-balao .quem{color:#ffd94d;font-weight:bold;font-size:11.5px;letter-spacing:1px;margin:0;flex:none;overflow-wrap:break-word}',
'.jd-cut-balao .texto{font-family:Lora,Georgia,serif;font-size:clamp(13px,3.4vw,14.5px);line-height:1.4;margin:2px 0 0;overflow:auto;min-height:0;touch-action:pan-y;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;overflow-wrap:break-word}',
'.jd-cut-balao .ref{color:#b9c9da;font-size:11.5px;margin:3px 0 0;flex:none;overflow-wrap:break-word}',
'.jd-cut-botoes{position:absolute;top:10px;right:12px;display:flex;gap:8px;pointer-events:auto;z-index:2}',
'.jd-cut-botoes button{border:0;border-radius:999px;padding:7px 14px;font-size:13.5px;font-weight:bold;color:#fff;background:#1a73c9;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.35)}',
'.jd-cut-botoes .pular{background:rgba(10,30,50,.6);padding:7px 11px;font-size:12.5px}',
'.jd-qte-area{position:absolute;right:14px;bottom:26px;z-index:2;display:none;flex-direction:column;align-items:center;gap:8px;pointer-events:auto}',
'.jd-qte-feedback{color:#fff;font-weight:bold;font-size:clamp(14px,4vw,17px);line-height:1.3;text-shadow:0 2px 8px rgba(0,0,0,.85);text-align:center;max-width:min(240px,58vw);overflow-wrap:break-word;background:rgba(8,22,38,.55);border-radius:12px;padding:6px 10px}',
'.jd-qte-anel{width:122px;height:122px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:conic-gradient(#ffd94d calc(var(--jd-anel,100)*1%),rgba(255,255,255,.22) 0)}',
'.jd-qte{width:104px;height:104px;border-radius:50%;border:4px solid #fff;background:rgba(10,30,50,.82);color:#fff;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:10px;box-sizing:border-box;touch-action:none}',
'.jd-qte .emoji{font-size:30px;line-height:1}',
'.jd-qte .rotulo{font-size:13.5px;font-weight:bold;line-height:1.15;text-align:center}',
'.jd-qte.preparo{opacity:.75;transform:scale(.92)}',
'.jd-qte.agora{background:#c92b3a;animation:jd-qte-pulso .45s ease-in-out infinite alternate}',
'.jd-qte.sucesso{background:#1e8a49;animation:none}',
'.jd-qte.falha{background:#555;animation:jd-qte-treme .3s ease-in-out 2}',
'@keyframes jd-qte-pulso{from{transform:scale(1)}to{transform:scale(1.09)}}',
'@keyframes jd-qte-treme{0%,100%{transform:translateX(0)}25%{transform:translateX(-7px)}75%{transform:translateX(7px)}}',
'.jd-especial{position:absolute;left:50%;bottom:34px;transform:translateX(-50%);z-index:5;display:none;gap:12px;flex-wrap:wrap;justify-content:center;width:min(680px,94vw)}',
'.jd-especial button{flex:1;min-width:min(210px,100%);overflow-wrap:break-word;white-space:normal;border:3px solid #fff;border-radius:16px;padding:17px 18px;font-size:16px;font-weight:bold;color:#fff;cursor:pointer;box-shadow:0 10px 28px rgba(0,0,0,.45);touch-action:none}',
'.jd-especial .certo{background:#1e8a49}.jd-especial .errado{background:#c92b3a}.jd-especial .acao{background:#1a73c9}',
'.jd-legenda-evento{position:absolute;top:10px;left:12px;z-index:5;display:none;width:min(560px,72vw);max-height:27vh;max-height:27dvh;overflow:auto;touch-action:pan-y;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;overflow-wrap:break-word;background:rgba(8,22,38,.82);color:#fff;border-radius:12px;padding:8px 12px;box-sizing:border-box;text-align:left;font-family:Lora,Georgia,serif;font-size:clamp(13px,3.4vw,14.5px);line-height:1.4;box-shadow:0 6px 18px rgba(0,0,0,.35);cursor:pointer}',
'@media (prefers-reduced-motion:reduce){.jd-qte.agora,.jd-qte.falha{animation:none}}'
].join('\n');
function injetarCss(){
 if(document.getElementById('jogo-davi-3d-css')) return;
 var estilo=document.createElement('style');
 estilo.id='jogo-davi-3d-css';
 estilo.textContent=CSS_JD;
 document.head.appendChild(estilo);
}

// ===== Three.js da CDN, so ao abrir (mesmo carregarThree do Jesus) =====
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
function obterProgresso(){
 var p=null;
 try{
  if(E.callbacks.obterProgresso) p=E.callbacks.obterProgresso(E.jogoId);
  else if(typeof dadosJogoBiblico==='function') p=dadosJogoBiblico(E.jogoId);
  else if(typeof dadosDesafio==='function'){
   var d=dadosDesafio(); p=(d.jogos&&d.jogos[E.jogoId])||null;
  }
 }catch(e){}
 p=p||{};
 // copia: preserva campos extras (pontos etc.) sem mexer no objeto salvo
 var copia={};
 for(var k in p) copia[k]=p[k];
 copia.faseMaxima=p.faseMaxima||0;
 copia.concluiu=p.concluiu||0;
 copia.tentativas=p.tentativas||0;
 // 1 fase fechada = 1 ponto, toda vez que ganhar (rejogar vale).
 // Recálculo inicial: fases já fechadas viram pontos; depois acumula.
 var totalFases=(E.jogo&&E.jogo.fases)?E.jogo.fases.length:10;
 copia.pontos=p.pontosV3?(p.pontos||0):
  (copia.concluiu>0?totalFases:
  Math.min(totalFases,Math.max(0,copia.faseMaxima)));
 copia.pontosV3=1;
 copia.easterEggs=Array.isArray(p.easterEggs)?p.easterEggs.slice():[];
 return copia;
}
function salvarProgresso(p){
 try{
  if(E.callbacks.salvarProgresso){ E.callbacks.salvarProgresso(E.jogoId,p); return; }
  if(typeof salvarJogoBiblico==='function'){ salvarJogoBiblico(E.jogoId,p); return; }
  if(typeof dadosDesafio==='function'&&typeof salvarDadosDesafio==='function'){
   var d=dadosDesafio(); d.jogos=d.jogos||{}; d.jogos[E.jogoId]=p;
   salvarDadosDesafio(d);
  }
 }catch(e){}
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
// {jogo:'davi'|'saul', fase:<indice>, estado:{...}|null, salvoEm}.
// estado:null = fase concluida, continuar abre a proxima fase normal.
var CHAVE_EM_ANDAMENTO='rc_jogo_em_andamento';
function idSnapshot(){ return E.jogoId==='escolhe'?'davi':'saul'; }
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
 // evento) para nao perder onde estava se o app morrer no pause.
 if(E.modo==='pausa'&&E.estadoRetomarPendente)
  return E.estadoRetomarPendente;
 return {v:1,fase:E.fase,modo:E.modo,
  x:E.x,z:E.z,y:E.y,vy:E.vy,noChao:!!E.noChao,
  direcao:E.direcao,passo:E.passo,tempo:E.tempo,
  yaw:E.yaw,pitch:E.pitch,distCam:E.distCam,
  cutscenesVistas:Object.keys(E.cutscenesVistas).map(Number),
  lancaBotijaVisivel:E.objetosFase.lancaBotija?
   !!E.objetosFase.lancaBotija.visible:null,
  cutscene:E.cutscene?{origem:E.cutscene.origem||'fuga',
   indice:E.cutscene.indice,estadoQte:E.cutscene.estado,
   repeticoes:E.cutscene.repeticoes||0,
   passos:E.cutscene.dados.passos,
   acao:E.cutscene.dados.acao||null}:null,
  evento:E.eventoEspecial?{tipo:E.eventoEspecial.tipo}:null};
}
function podeSalvarSnapshot(){
 // Dentro da fase sim; painel de fase completa/final/erro/aviso nao
 // (senao sobrescreveria o apontamento para a proxima fase).
 return !!(E&&E.rodando&&
  ['jogando','cutscene','evento','intro','pausa','escolha']
   .indexOf(E.modo)>=0);
}
function salvarSnapshot(){
 if(!podeSalvarSnapshot()) return;
 try{
  localStorage.setItem(CHAVE_EM_ANDAMENTO,JSON.stringify({
   jogo:idSnapshot(),fase:E.fase,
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
  if(snap&&snap.jogo===idSnapshot())
   localStorage.removeItem(CHAVE_EM_ANDAMENTO);
 }catch(e){}
}
function marcarFaseCompletaSnapshot(){
 // Nao repetir fase concluida: aponta para a proxima com estado:null;
 // concluir o jogo inteiro limpa o snapshot.
 var ultima=E.jogo.fases.length-1;
 if(E.fase>=ultima){ limparSnapshotSeDesteJogo(); return; }
 try{
  localStorage.setItem(CHAVE_EM_ANDAMENTO,JSON.stringify({
   jogo:idSnapshot(),fase:Math.min(E.fase+1,ultima),
   estado:null,salvoEm:Date.now()}));
  E.ultimoSnapshot=Date.now();
 }catch(e){}
}
function aoTerminarDaOrigem(origem){
 if(origem==='capa-cortada') return function(){
  avancarProgressoEspecial(); montarFase(7);
 };
 if(origem==='lanca-pegada') return function(){
  avancarProgressoEspecial(); montarFase(9);
 };
 if(origem==='mostrar-capa'||origem==='mostrar-lanca')
  return function(){ responder(opcaoCertaDaFase()); };
 if(origem==='fuga') return function(){ definirModo('jogando'); };
 return mostrarIntro; // origem desconhecida
}
function retomarCutsceneRestaurada(c){
 var origens=['fuga','capa-cortada','mostrar-capa','lanca-pegada',
  'mostrar-lanca'];
 var origem=origens.indexOf(c.origem)>=0?c.origem:'fuga';
 var passos=null;
 // abertura da fase sempre com o texto atual (snapshot velho nao
 // ressuscita fala antiga); o indice salvo continua valendo
 if(origem==='fuga'&&E.jogoId==='davi'&&CUTSCENES_FUGA[E.fase]){
  iniciarCutscene(CUTSCENES_FUGA[E.fase],
   aoTerminarDaOrigem(origem),origem);
  E.cutscene.indice=intValido(c.indice,0,0,
   CUTSCENES_FUGA[E.fase].passos.length);
  E.cutscene.repeticoes=intValido(c.repeticoes,0,0,999);
  mostrarPassoCutscene();
  return;
 }
 if(Array.isArray(c.passos)){
  passos=c.passos.filter(function(p){
   return p&&typeof p.texto==='string'&&p.texto;
  }).map(function(p){
   return {quem:typeof p.quem==='string'?p.quem:'NARRADOR',
    texto:p.texto,ref:typeof p.ref==='string'?p.ref:''};
  });
 }
 var acao=null;
 if(c.acao&&typeof c.acao==='object'&&
    typeof c.acao.rotulo==='string'&&
    ['desviar','pular','correr','agachar','bracos']
     .indexOf(c.acao.anim)>=0)
  acao={rotulo:c.acao.rotulo,
   emoji:typeof c.acao.emoji==='string'?c.acao.emoji:'⭐',
   anim:c.acao.anim,
   sucesso:typeof c.acao.sucesso==='string'?c.acao.sucesso:'Isso!'};
 if(!passos||!passos.length){
  // estado velho/parcial: usa a cutscene da fase, se houver
  var daFase=(E.jogoId==='davi')?CUTSCENES_FUGA[E.fase]:null;
  if(daFase){ passos=daFase.passos; acao=daFase.acao; origem='fuga'; }
  else { definirModo('jogando'); return; }
 }
 iniciarCutscene({passos:passos,acao:acao},
  aoTerminarDaOrigem(origem),origem);
 E.cutscene.indice=intValido(c.indice,0,0,passos.length);
 E.cutscene.repeticoes=intValido(c.repeticoes,0,0,999);
 // mostrarPasso volta a fala salva; no QTE volta ao "Prepare-se"
 // (janela justa de novo, sem punir quem foi interrompido no meio).
 mostrarPassoCutscene();
}
function aplicarEstadoRestaurado(est){
 // Estado parcial/velho nunca quebra: cada campo tem fallback.
 est=(est&&typeof est==='object')?est:{};
 E.x=numValido(est.x,0,-limiteXAtual(),limiteXAtual());
 E.z=numValido(est.z,2,1,56);
 E.y=numValido(est.y,0,0,6);
 E.vy=numValido(est.vy,0,-30,15);
 E.noChao=est.noChao!==false&&E.y<=0;
 if(E.noChao){ E.y=0; E.vy=0; }
 E.direcao=numValido(est.direcao,0,-Math.PI*2,Math.PI*2);
 E.passo=numValido(est.passo,0,0,1e6);
 E.tempo=numValido(est.tempo,0,0,1e6);
 E.yaw=numValido(est.yaw,0,-Math.PI*2,Math.PI*2);
 E.pitch=numValido(est.pitch,0.42,0.18,1.0);
 E.distCam=numValido(est.distCam,11,7,18);
 E.teclas={}; E.joy.x=0; E.joy.y=0; E.joy.ativo=false;
 E.correndo=false; E.desvio=null; E.desvioRecarga=0;
 E.andando=false; E.camVelYaw=0; E.camVelPitch=0;
 if(Array.isArray(est.cutscenesVistas))
  est.cutscenesVistas.forEach(function(i){
   i=intValido(i,-1,0,E.jogo.fases.length-1);
   if(i>=0) E.cutscenesVistas[i]=true;
  });
 if(E.jogoId==='davi') E.cutscenesVistas[E.fase]=true;
 if(E.objetosFase.lancaBotija&&
    typeof est.lancaBotijaVisivel==='boolean')
  E.objetosFase.lancaBotija.visible=est.lancaBotijaVisivel;
 E.estadoRetomarPendente=null; E.retomarAposPausa=null;
 var etapaDaFase=!(typeof est.fase==='number'&&est.fase!==E.fase);
 if(etapaDaFase&&est.modo==='cutscene'&&
    est.cutscene&&typeof est.cutscene==='object'){
  E.estadoRetomarPendente=est;
  var cutSalva=est.cutscene;
  E.retomarAposPausa=function(){ retomarCutsceneRestaurada(cutSalva); };
 }else if(etapaDaFase&&est.modo==='evento'&&
    est.evento&&typeof est.evento==='object'){
  // A cena do evento recomeca do inicio (curta), na mesma etapa.
  var replay={ 'luta-saul':[6,function(){ escolherCapa(false); }],
   'cortar-capa':[6,function(){ escolherCapa(true); }],
   'impedir-abisai':[8,function(){ escolherLanca(false); }],
   'pegar-lanca':[8,function(){ escolherLanca(true); }] }[est.evento.tipo];
  if(replay&&replay[0]===E.fase){
   E.estadoRetomarPendente=est;
   E.retomarAposPausa=function(){
    definirModo('jogando'); replay[1]();
   };
  }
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
function iniciarJogoDavi3D(idJogo,container,callbacks){
 var jogo=JOGOS_BIBLICOS_DAVI&&JOGOS_BIBLICOS_DAVI[idJogo];
 var caixa=(typeof container==='string')?document.getElementById(container):container;
 if(!jogo||!caixa) return null;
 if(E) fecharInterno(false); // uma sessao por vez
 injetarCss();
 callbacks=callbacks||{};
 var faseInicial;
 E={jogoId:idJogo,jogo:jogo,callbacks:callbacks,container:caixa,
    fase:0,modo:'carregando',rodando:true,
    x:0,z:2,y:0,vy:0,noChao:true,passo:0,direcao:0,andando:false,
    yaw:0,pitch:0.42,distCam:11,camVelYaw:0,camVelPitch:0,
    teclas:{},joy:{x:0,y:0,ativo:false,id:null},
    cam:{id:null,ultimoX:0,ultimoY:0},
    renderer:null,scene:null,camera:null,grupoCena:null,
    davi:null,bandeira:null,animados:[],tempo:0,ultimoQuadro:0,
    raf:0,timerHud:0,ouvintes:[],
    correndo:false,desvio:null,desvioRecarga:0,
    cutscene:null,cutscenesVistas:{},cutAnim:null,eventoEspecial:null,
    multidao:[],patrulhas:[],npcFase:null,objetosFase:{},pularIntro:false,
    obstaculos:[],cenarioLonge:[],eggCena:null,ultimoCulling:0,
    restaurarPendente:(callbacks.restaurarEstado&&
     typeof callbacks.restaurarEstado==='object')?
     callbacks.restaurarEstado:null,
    retomarAposPausa:null,estadoRetomarPendente:null,ultimoSnapshot:0};
 if(typeof callbacks.faseInicial==='number') faseInicial=callbacks.faseInicial;
 else if(E.restaurarPendente&&
         typeof E.restaurarPendente.fase==='number')
  faseInicial=E.restaurarPendente.fase;
 else{
  var p=obterProgresso();
  faseInicial=p.concluiu>0?0:Math.min(p.faseMaxima,jogo.fases.length-1);
 }
 E.fase=clamp(Math.floor(faseInicial)||0,0,jogo.fases.length-1);
 montarOverlay();
 ligarControles();
 mostrarPainelSimples('Carregando o mundo 3D...',
  'Preparando o campo, as colinas e as ovelhas. 🙏',[]);
 var sessao=E;
 carregarThree(function(){
  if(E!==sessao||!E.rodando) return;
  try{
   montarFase(E.fase);
  }catch(e){
   if(window.console) console.error('Jogo de Davi 3D:',e);
   mostrarErro('Não consegui abrir o 3D',
    'Seu aparelho não conseguiu montar o mundo 3D agora. Feche e tente de novo.');
  }
 },function(){
  if(E!==sessao||!E.rodando) return;
  mostrarErro('Sem internet para baixar o 3D',
   'O jogo em 3D precisa de internet na primeira abertura para baixar o motor do jogo. Conecte-se e tente de novo — depois ele fica guardado no aparelho.');
 });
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
 var pil=el('div','jd-pilula');
 var mic=el('button','jd-pilula-btn'); mic.type='button'; mic.id='jd-mic-topo';
 mic.setAttribute('aria-label',micRotulo); mic.title=micRotulo;
 mic.innerHTML=ICONE_MIC_LINHA; mic.onclick=function(){ micFn(mic); };
 var play=el('button','jd-pilula-btn'); play.type='button'; play.id='jd-play-topo';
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
 var antigo=document.getElementById('jogo-davi-tela');
 if(antigo) antigo.remove();
 var tela=el('div','jd-tela'); tela.id='jogo-davi-tela';
 var camada=el('div','jd-3d'); camada.id='jd-3d';
 tela.appendChild(camada);
 var hud=el('div','jd-hud'); hud.id='jd-hud';
 var esq=el('div','jd-hud-esq'); esq.id='jd-hud-esq';
 esq.appendChild(el('b','')); esq.appendChild(el('span',''));
 var pause=el('button','','≡'); pause.id='jd-pause'; pause.type='button';
 pause.setAttribute('aria-label','Pausar'); pause.title='Pausar';
 pause.onclick=function(){ if(E&&E.modo==='jogando') abrirPause(); };
 var pilula=pilulaTopo(alternarNarradorTopo,'Narrador: ligar ou desligar a voz');
 pintarMicNarrador(pilula.firstChild);
 var dirTopo=el('div','jd-hud-dir'); dirTopo.append(pilula,pause);
 hud.append(esq,dirTopo);
 tela.appendChild(hud);
 var joy=el('div','jd-joy'); joy.id='jd-joy';
 var knob=el('div','jd-knob'); knob.id='jd-knob'; joy.appendChild(knob);
 tela.appendChild(joy);
 var botoes=el('div','jd-botoes'); botoes.id='jd-botoes';
 var pular=el('button','','Pular'); pular.id='jd-pular'; pular.type='button';
 pular.addEventListener('pointerdown',function(e){ e.preventDefault(); pularDavi(); });
 botoes.appendChild(pular);
 // Correr (segurar) nos DOIS jogos de andar: Deus escolhe Davi e
 // Fugindo de Saul. Desviar continua so do Fugindo.
 var correr=el('button','','🏃 Correr'); correr.id='jd-correr'; correr.type='button';
 function ligarCorrer(e){ e.preventDefault(); if(E){ E.correndo=true; correr.classList.add('ativo'); } }
 function desligarCorrer(){ if(E) E.correndo=false; correr.classList.remove('ativo'); }
 correr.addEventListener('pointerdown',ligarCorrer);
 correr.addEventListener('pointerup',desligarCorrer);
 correr.addEventListener('pointercancel',desligarCorrer);
 correr.addEventListener('pointerleave',desligarCorrer);
 botoes.appendChild(correr);
 if(E.jogoId==='davi'){
  var desviar=el('button','','💨 Desviar'); desviar.id='jd-desviar'; desviar.type='button';
  desviar.addEventListener('pointerdown',function(e){ e.preventDefault(); desviarDavi(); });
  botoes.appendChild(desviar);
 }
 tela.appendChild(botoes);
 // cutscene: faixas de cinema + balao do texto + botao de hora certa
 var cut=el('div','jd-cutscene'); cut.id='jd-cutscene';
 var barraCima=el('div','barra barra-cima');
 var barraBaixo=el('div','barra barra-baixo');
 var balao=el('div','jd-cut-balao');
 var quem=el('p','quem'); quem.id='jd-cut-quem';
 var textoCut=el('p','texto'); textoCut.id='jd-cut-texto';
 var refCut=el('p','ref'); refCut.id='jd-cut-ref';
 balao.append(quem,textoCut,refCut);
 var qteArea=el('div','jd-qte-area'); qteArea.id='jd-qte-area';
 var qteFeedback=el('div','jd-qte-feedback'); qteFeedback.id='jd-qte-feedback';
 var qteAnel=el('div','jd-qte-anel'); qteAnel.id='jd-qte-anel';
 var qte=el('button','jd-qte'); qte.id='jd-qte'; qte.type='button';
 var qteEmoji=el('span','emoji'); qteEmoji.id='jd-qte-emoji';
 var qteRotulo=el('span','rotulo'); qteRotulo.id='jd-qte-rotulo';
 qte.append(qteEmoji,qteRotulo);
 qte.addEventListener('pointerdown',function(e){ e.preventDefault(); apertarBotaoCutscene(); });
 qteAnel.appendChild(qte);
 qteArea.append(qteFeedback,qteAnel);
 var cutBotoes=el('div','jd-cut-botoes');
 var continuarCut=el('button','','Continuar'); continuarCut.type='button';
 continuarCut.id='jd-cut-continuar';
 continuarCut.onclick=function(){ avancarCutscene(); };
 cutBotoes.append(continuarCut);
 cut.append(barraCima,barraBaixo,balao,qteArea,cutBotoes);
 tela.appendChild(cut);
 var especial=el('div','jd-especial'); especial.id='jd-especial';
 tela.appendChild(especial);
 var legenda=el('div','jd-legenda-evento'); legenda.id='jd-legenda-evento';
 legenda.title='Toque para continuar';
 var legendaY=null;
 legenda.addEventListener('pointerdown',function(e){ legendaY=e.clientY; });
 legenda.addEventListener('click',function(e){
  // toque pula (e para a voz); arrastar para rolar a legenda, nao
  if(legendaY!==null&&Math.abs(e.clientY-legendaY)>8) return;
  if(E&&E.modo==='evento'&&E.eventoEspecial){
   pararVozCutscene();
   E.eventoEspecial.tempo=E.eventoEspecial.dur;
  }
 });
 tela.appendChild(legenda);
 var virar=el('div','jd-virar'); virar.id='jd-virar';
 virar.innerHTML='<div><button type="button" style="font:inherit;font-weight:800;font-size:19px;color:#10283f;background:linear-gradient(180deg,#ffe27a,#f5c542);border:0;border-radius:999px;padding:16px 26px;box-shadow:0 8px 24px rgba(0,0,0,.35)">Toque para voltar deitado</button><p style="margin:14px 0 0">Este jogo joga com o celular de lado.</p></div>';
 virar.onclick=function(){ tentarDeitado(); };
 tela.appendChild(virar);
 var painel=el('div','jd-painel'); painel.id='jd-painel'; painel.style.display='none';
 tela.appendChild(painel);
 E.container.appendChild(tela);
 E.tela=tela; E.camada=camada; E.painel=painel;
 atualizarVisibilidade();
}
function atualizarVisibilidade(){
 if(!E) return;
 var jogando=E.modo==='jogando';
 ['jd-hud','jd-joy','jd-botoes'].forEach(function(id){
  var n=document.getElementById(id);
  if(n) n.style.display=jogando?'':'none';
 });
 if(E.painel) E.painel.style.display=
  (jogando||E.modo==='cutscene'||E.modo==='evento')?'none':'flex';
 var legenda=document.getElementById('jd-legenda-evento');
 if(legenda) legenda.style.display=E.modo==='evento'?'block':'none';
 if(!jogando){ var esp=document.getElementById('jd-especial'); if(esp) esp.style.display='none'; }
 var cut=document.getElementById('jd-cutscene');
 if(cut) cut.style.display=E.modo==='cutscene'?'block':'none';
}
function definirModo(modo){
 E.modo=modo;
 atualizarVisibilidade();
 if(modo==='jogando'){
  var esq=document.getElementById('jd-hud-esq');
  if(esq) esq.classList.remove('jd-oculta');
  clearTimeout(E.timerHud);
  // HUD limpo: nome da fase some depois de 5s (padrao do Jesus)
  E.timerHud=setTimeout(function(){
   var n=document.getElementById('jd-hud-esq');
   if(n) n.classList.add('jd-oculta');
  },5000);
 }
}

// ===== Controles: joystick, camera arrastar, WASD/setas, pular, pause =====
function ouvir(alvo,evento,fn,opcoes){
 alvo.addEventListener(evento,fn,opcoes);
 E.ouvintes.push([alvo,evento,fn,opcoes]);
}
function ligarControles(){
 var joy=document.getElementById('jd-joy');
 var knob=document.getElementById('jd-knob');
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
 // Arrastar na metade direita gira a camera; joystick (esquerda) so anda.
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
 E.pitch=clamp(E.pitch+dy*0.0038,0.18,1.0);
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
 if(E.modo==='cutscene'){
  if((k===' '||k==='enter')&&!e.repeat){
   e.preventDefault(); avancarCutscene();
  }
  else if(k==='escape') terminarCutscene(true);
  return;
 }
 if(k===' '&&E.modo==='jogando') pularDavi();
 if(k==='q'&&E.modo==='jogando') desviarDavi();
 if(k==='escape'||k==='p'){
  if(E.modo==='jogando') abrirPause();
  else if(E.modo==='pausa') continuarDoPause();
 }
}
function teclaCima(e){ if(E) E.teclas[(e.key||'').toLowerCase()]=false; }
function pularDavi(){
 if(E&&E.modo==='jogando'&&E.noChao){ E.vy=10; E.noChao=false; }
}
function estaCorrendo(){
 return !!(E&&(E.correndo||E.teclas['shift']));
}
// Desviar: arranque rapido de lado (para o lado que o joystick aponta,
// senao para a direita da camera), com recarga curta. Nao gira a camera.
function desviarDavi(){
 if(!E||E.modo!=='jogando'||E.desvio||E.desvioRecarga>0) return;
 var sinal=(E.joy.x<-0.25||E.teclas['a']||E.teclas['arrowleft'])?-1:1;
 var sen=Math.sin(E.yaw), cos=Math.cos(E.yaw);
 E.desvio={tempo:0,dur:0.34,dirX:-cos*sinal,dirZ:sen*sinal,sinal:sinal};
 E.desvioRecarga=0.85;
}
// SEGREDO (David, 28/12/2026): sair e voltar restaura o jogo
// SEM toque, e o Chrome so aceita tela cheia + travar deitado
// com gesto do usuario (ativacao transitoria). Sem gesto, o
// requestFullscreen e recusado, o lock nao pega e a tela fica
// em pe com o aviso de virar. Por isso o aviso e um BOTAO:
// o toque nele e o gesto que libera fullscreen e, na promessa
// dele (nunca em setTimeout solto), o lock landscape.
function tentarDeitado(){
 var tela=document.getElementById('jogo-davi-tela');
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
 var virar=document.getElementById('jd-virar');
 if(virar) virar.style.display=
  (window.innerHeight>window.innerWidth&&window.innerWidth<900)?'flex':'none';
 if(!E||!E.renderer) return;
 E._modoRenderizado=null; // redesenha o fundo pausado no tamanho novo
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
// Personagem low-poly articulado no padrao do criarPessoa3D do Jesus.
// Frente = +z. Opcoes: tunica, cabelo, coroa, escala, cajado, funda, lanca.
function criarPessoa(op){
 op=op||{};
 var g=new THREE.Group();
 var pele=material(0xc98d5f);
 var cabelo=material(op.cabelo!==undefined?op.cabelo:0x3a2a1a);
 var tunica=material(new THREE.Color(op.tunica||'#5b7a3a').getHex());
 function perna(lado){
  var pivo=new THREE.Group(); pivo.position.set(0.14*lado,0.82,0); g.add(pivo);
  peca(pivo,new THREE.CylinderGeometry(0.085,0.075,0.74,7),pele,0,-0.37,0);
  peca(pivo,new THREE.BoxGeometry(0.15,0.06,0.3),material(0x6b4a2e),0,-0.79,0.06);
  return pivo;
 }
 var pernaE=perna(-1), pernaD=perna(1);
 peca(g,new THREE.CylinderGeometry(0.27,0.46,1.08,10),tunica,0,1.02,0);
 peca(g,new THREE.CylinderGeometry(0.315,0.335,0.13,10),material(0x7a5230),0,1.12,0);
 function braco(lado){
  var pivo=new THREE.Group(); pivo.position.set(0.34*lado,1.42,0); g.add(pivo);
  var manga=peca(pivo,new THREE.CylinderGeometry(0.11,0.095,0.58,7),tunica,0.05*lado,-0.27,0);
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
 if(op.coroa){
  var ouro=material(0xc9a227,{metalness:0.55,roughness:0.35});
  peca(g,new THREE.CylinderGeometry(0.23,0.23,0.16,10),ouro,0,1.92,0);
  [-0.16,0,0.16].forEach(function(dx){
   peca(g,new THREE.ConeGeometry(0.07,0.22,6),ouro,dx,2.1,0);
  });
 }
 if(op.cajado){
  // cajado visivel na mao direita, com a curva de pastor em cima
  var cajado=new THREE.Group();
  cajado.position.set(0.13,-0.6,0.05); bracoD.add(cajado);
  peca(cajado,new THREE.CylinderGeometry(0.035,0.04,1.9,7),material(0x7a4a21),0,0.25,0);
  var curva=peca(cajado,new THREE.TorusGeometry(0.17,0.035,7,12,Math.PI*1.25),
   material(0x7a4a21),0.14,1.2,0);
  curva.rotation.z=-0.4;
 }
 if(op.funda){
  // funda visivel na mao esquerda: cordas + bolsa com a pedra
  var funda=new THREE.Group();
  funda.position.set(-0.13,-0.62,0.05); bracoE.add(funda);
  var corda=material(0x5b4030);
  var c1=peca(funda,new THREE.CylinderGeometry(0.018,0.018,0.55,5),corda,-0.07,-0.26,0);
  c1.rotation.z=0.25;
  var c2=peca(funda,new THREE.CylinderGeometry(0.018,0.018,0.55,5),corda,0.07,-0.26,0);
  c2.rotation.z=-0.25;
  peca(funda,new THREE.SphereGeometry(0.11,8,7),material(0x8a5a33),0,-0.55,0)
   .scale.set(1.25,0.7,0.9);
  peca(funda,new THREE.SphereGeometry(0.07,8,7),material(0x8d8d8d),0,-0.5,0);
 }
 if(op.lanca){
  var lanca=new THREE.Group();
  lanca.position.set(0.48,0,0.1); g.add(lanca);
  peca(lanca,new THREE.CylinderGeometry(0.035,0.035,2.5,6),material(0x6b4a2e),0,1.25,0);
  peca(lanca,new THREE.ConeGeometry(0.09,0.42,7),
   material(0xb8c0c8,{metalness:0.6,roughness:0.35}),0,2.7,0);
 }
 if(op.chifre){
  // chifre do azeite na mao (Samuel na uncao)
  var chifre=peca(bracoD,new THREE.ConeGeometry(0.11,0.42,8),
   material(0xd9c49a),0.16,-0.72,0.12);
  chifre.rotation.z=2.6;
 }
 var espada=null;
 if(op.espada){
  // espada na mao direita (Saul puxa na luta da caverna); comeca escondida
  espada=new THREE.Group();
  espada.position.set(0.13,-0.62,0.08); bracoD.add(espada);
  peca(espada,new THREE.CylinderGeometry(0.035,0.04,0.3,6),material(0x5b3a1e),0,0.05,0);
  peca(espada,new THREE.BoxGeometry(0.3,0.06,0.08),
   material(0xc9a227,{metalness:0.55,roughness:0.35}),0,0.22,0);
  var lamina=peca(espada,new THREE.BoxGeometry(0.09,1.05,0.03),
   material(0xd7dee6,{metalness:0.65,roughness:0.3}),0,0.78,0);
  peca(espada,new THREE.ConeGeometry(0.065,0.24,4),
   material(0xd7dee6,{metalness:0.65,roughness:0.3}),0,1.42,0);
  espada.visible=!!op.espadaVisivel;
 }
 if(op.escudo){
  var escudo=peca(bracoE,new THREE.CylinderGeometry(0.42,0.42,0.08,14),
   material(0x8a6a3a,{metalness:0.3,roughness:0.5}),-0.22,-0.55,0.12);
  escudo.rotation.z=Math.PI/2;
  peca(bracoE,new THREE.SphereGeometry(0.11,8,7),
   material(0xc9a227,{metalness:0.55,roughness:0.35}),-0.28,-0.55,0.12);
 }
 if(op.capaPedaco){
  // ponta da capa de Saul na mao de Davi (prova para mostrar ao rei)
  var pedaco=peca(bracoD,new THREE.BoxGeometry(0.42,0.55,0.05),
   material(0x6b2d5b),0.18,-0.85,0.14);
  pedaco.rotation.z=0.25;
 }
 if(op.lancaNaMao){
  var lancaMao=new THREE.Group();
  lancaMao.position.set(0.16,-0.62,0.1); bracoD.add(lancaMao);
  peca(lancaMao,new THREE.CylinderGeometry(0.035,0.035,2.6,6),material(0x6b4a2e),0,0.7,0);
  peca(lancaMao,new THREE.ConeGeometry(0.09,0.42,7),
   material(0xb8c0c8,{metalness:0.6,roughness:0.35}),0,2.2,0);
 }
 if(op.escala) g.scale.set(op.escala,op.escala,op.escala);
 return {grupo:g,bracoE:bracoE,bracoD:bracoD,pernaE:pernaE,pernaD:pernaD,espada:espada};
}
function animarPessoa(p,passo,andando,tempo){
 if(andando){
  var s=Math.sin(passo);
  p.pernaE.rotation.x=-s*0.85; p.pernaD.rotation.x=s*0.85;
  p.bracoE.rotation.x=s*0.75; p.bracoD.rotation.x=-s*0.75;
 }else{
  var resp=Math.sin(tempo*1.8)*0.05;
  p.pernaE.rotation.x=0; p.pernaD.rotation.x=0;
  p.bracoE.rotation.x=resp; p.bracoD.rotation.x=-resp;
 }
}
function criarAnimal(tipo,semRotulo){
 var g=new THREE.Group();
 var cores={ovelha:[0xf4f1e8,0x3a3a3a],'ovelha-rosa':[0xf7a8c4,0xc25e86],novilha:[0xa86a3a,0x6b4a2e],leao:[0xc98a3a,0x8a5a1a],urso:[0x5b4030,0x3a2a1e]}[tipo]||[0xf4f1e8,0x3a3a3a];
 var pelo=material(cores[0]), escuro=material(cores[1]);
 var ehOvelha=tipo==='ovelha'||tipo==='ovelha-rosa'||tipo==='novilha';
 var alt=tipo==='urso'?0.95:0.72, larg=ehOvelha?0.95:1.25;
 [[-0.32,-0.22],[0.32,-0.22],[-0.32,0.22],[0.32,0.22]].forEach(function(p){
  peca(g,new THREE.CylinderGeometry(0.06,0.05,alt*0.75,6),escuro,
   p[0]*larg,alt*0.36,p[1]);
 });
 var corpo=peca(g,new THREE.SphereGeometry(0.55,10,8),pelo,0,alt,0);
 corpo.scale.set(larg,alt*0.85,0.85);
 if(ehOvelha){
  for(var i=0;i<5;i++){
   var tufo=peca(g,new THREE.IcosahedronGeometry(0.3,0),pelo,
    -0.4+i*0.2,alt+0.28,(i%2?0.18:-0.18));
   tufo.scale.set(1,0.8,1);
  }
 }
 if(tipo==='leao'){
  peca(g,new THREE.SphereGeometry(0.4,10,8),escuro,larg*0.62,alt+0.18,0);
 }
 var cabeca=peca(g,new THREE.SphereGeometry(0.24,10,8),
  ehOvelha?escuro:pelo,larg*0.68,alt+0.16,0);
 if(!ehOvelha){
  peca(g,new THREE.ConeGeometry(0.09,0.2,6),escuro,larg*0.6,alt+0.45,-0.14);
  peca(g,new THREE.ConeGeometry(0.09,0.2,6),escuro,larg*0.6,alt+0.45,0.14);
 }
 if(!semRotulo){
  var rotulo=textoSprite(tipo==='ovelha'?'Ovelha':(tipo==='leao'?'Leão':'Urso'));
  rotulo.position.set(0,alt+1.05,0);
  g.add(rotulo);
 }
 g.userData.cabeca=cabeca;
 return g;
}
function criarCavalo(cor){
 var g=new THREE.Group();
 var pelo=material(cor||0x7a4a2e), escuro=material(0x3a2a1a);
 [[-0.55,-0.28],[0.55,-0.28],[-0.55,0.28],[0.55,0.28]].forEach(function(p){
  peca(g,new THREE.CylinderGeometry(0.09,0.07,1.05,6),pelo,p[0],0.52,p[1]);
  peca(g,new THREE.BoxGeometry(0.2,0.09,0.16),escuro,p[0]+0.03,0.05,p[1]);
 });
 var corpo=peca(g,new THREE.SphereGeometry(0.72,12,9),pelo,0,1.25,0);
 corpo.scale.set(1.35,0.78,0.72);
 var pescoco=peca(g,new THREE.CylinderGeometry(0.24,0.34,0.95,8),pelo,0.95,1.65,0);
 pescoco.rotation.z=-0.7;
 var cabeca=peca(g,new THREE.BoxGeometry(0.72,0.3,0.32),pelo,1.42,1.98,0);
 cabeca.rotation.z=-0.35;
 peca(g,new THREE.ConeGeometry(0.09,0.3,6),pelo,1.18,2.28,-0.12);
 peca(g,new THREE.ConeGeometry(0.09,0.3,6),pelo,1.18,2.28,0.12);
 var crina=peca(g,new THREE.BoxGeometry(0.85,0.5,0.1),escuro,0.78,1.85,0);
 crina.rotation.z=-0.7;
 var rabo=peca(g,new THREE.CylinderGeometry(0.07,0.13,0.95,6),escuro,-1.02,1.05,0);
 rabo.rotation.z=0.45;
 peca(g,new THREE.BoxGeometry(0.62,0.14,0.66),material(0x8a2f2b),-0.05,1.72,0);
 peca(g,new THREE.BoxGeometry(0.5,0.16,0.5),material(0x6b4a2e),-0.05,1.85,0);
 g.userData.cabeca=cabeca;
 return g;
}
// Homem simples da multidao (poucas pecas: sao dezenas seguindo Davi,
// representando os uns 400 de Adulao sem pesar no celular).
function criarHomemMultidao(corTunica){
 var g=new THREE.Group();
 peca(g,new THREE.CylinderGeometry(0.24,0.42,1.15,7),
  material(new THREE.Color(corTunica).getHex()),0,0.78,0);
 peca(g,new THREE.SphereGeometry(0.19,8,7),material(0xc98d5f),0,1.56,0);
 var cabelo=peca(g,new THREE.SphereGeometry(0.2,8,7),material(0x3a2a1a),0,1.62,-0.03);
 cabelo.scale.set(1,0.9,1);
 var bracoE=peca(g,new THREE.CylinderGeometry(0.07,0.06,0.62,5),
  material(new THREE.Color(corTunica).getHex()),-0.34,1.02,0);
 bracoE.rotation.z=0.35;
 var bracoD=peca(g,new THREE.CylinderGeometry(0.07,0.06,0.62,5),
  material(new THREE.Color(corTunica).getHex()),0.34,1.02,0);
 bracoD.rotation.z=-0.35;
 return g;
}
function registrarCenario(grupo,x,z,raio){
 if(E){ E.cenarioLonge.push({obj:grupo,x:x,z:z});
  if(raio) E.obstaculos.push({x:x,z:z,r:raio}); }
}
function criarArvore(g,x,z,escala){
 var arvore=new THREE.Group(); arvore.position.set(x,0,z);
 peca(arvore,new THREE.CylinderGeometry(0.16,0.3,1.6,7),material(0x7a4a21),0,0.8,0);
 [[0,2.3,0,0.95],[-0.55,1.8,0.2,0.65],[0.55,1.9,-0.15,0.7]].forEach(function(c){
  peca(arvore,new THREE.IcosahedronGeometry(c[3],0),material(0x3f7a34),c[0],c[1],c[2]);
 });
 arvore.scale.set(escala,escala,escala);
 g.add(arvore);
 registrarCenario(arvore,x,z,0.75);
}
function criarCasa(g,x,z,giro){
 var casa=new THREE.Group(); casa.position.set(x,0,z); casa.rotation.y=giro;
 peca(casa,new THREE.BoxGeometry(3,2.1,2.6),material(0xe6d3ae),0,1.05,0);
 var telhado=peca(casa,new THREE.ConeGeometry(2.5,1.3,4),material(0x9c4a2f),0,2.75,0);
 telhado.rotation.y=Math.PI/4; telhado.scale.set(1,1,0.85);
 peca(casa,new THREE.BoxGeometry(0.7,1.3,0.1),material(0x5b3a1e),0,0.65,1.32);
 peca(casa,new THREE.BoxGeometry(0.55,0.55,0.1),material(0x3a4a5c),-0.9,1.35,1.32);
 g.add(casa);
 registrarCenario(casa,x,z,2.3);
}
function criarColina(g,x,z,raio,altura,cor){
 var colina=peca(g,new THREE.SphereGeometry(raio,14,10),material(cor),x,0,z);
 colina.scale.set(1,altura/raio,1);
 colina.castShadow=false;
}
// ===== Eggs na cena: objeto de verdade escondido, nome so de perto =====
function construirEggsCena(g){
 E.eggCena=[];
 var achados=eggsAchados();
 eggsDoJogo().filter(function(e){ return e.fase===E.fase; })
 .forEach(function(egg){
  var grupo=new THREE.Group();
  grupo.position.set(egg.x,0,egg.z);
  var madeira=material(0x7a4a21), ouro=material(0xc9a227,{metalness:0.45,roughness:0.35});
  var anim=null;
  if(egg.tipo==='ovelha-rosa'||egg.tipo==='leao'||egg.tipo==='urso'||egg.tipo==='novilha'){
   var animal=criarAnimal(egg.tipo,true);
   animal.rotation.y=egg.x>0?2.4:-2.4;
   grupo.add(animal);
   anim={tipo:'animal',obj:animal};
  }else if(egg.tipo==='noe'){
   // Noe martelando a madeira da arca em construcao (egg divertido,
   // fora da epoca de Davi): casco de tabuas + Noe com martelo
   var casco=new THREE.Group(); casco.position.set(1.6,0,0); grupo.add(casco);
   for(var ti=0;ti<4;ti++)
    peca(casco,new THREE.BoxGeometry(3.4,0.34,0.16),material(ti%2?0x8a5a33:0x7a4a21),0,0.35+ti*0.36,-0.7+ti*0.12);
   peca(casco,new THREE.BoxGeometry(3.4,0.3,1.5),material(0x6b4a2e),0,0.16,0);
   [-1.5,1.5].forEach(function(px){
    peca(casco,new THREE.BoxGeometry(0.18,1.9,0.18),madeira,px,0.95,-0.55);
   });
   var noe=criarPessoa({tunica:'#8a5a33',cabelo:0xd9d9d9});
   noe.grupo.position.set(-0.6,0,0.4);
   noe.grupo.rotation.y=1.2;
   grupo.add(noe.grupo);
   var martelo=new THREE.Group();
   martelo.position.set(0.13,-0.62,0.05); noe.bracoD.add(martelo);
   peca(martelo,new THREE.CylinderGeometry(0.035,0.035,0.62,6),madeira,0,0.2,0);
   peca(martelo,new THREE.BoxGeometry(0.3,0.16,0.16),material(0x5b5b5b),0,0.52,0);
   anim={tipo:'noe',obj:noe};
   E.obstaculos.push({x:egg.x+1.6,z:egg.z,r:2.1});
  }else if(egg.tipo==='harpa'){
   var arco=peca(grupo,new THREE.TorusGeometry(0.55,0.07,7,14,Math.PI),ouro,0,0.75,0);
   arco.rotation.z=-0.5;
   peca(grupo,new THREE.BoxGeometry(0.14,1.15,0.14),ouro,-0.5,0.58,0);
   [-0.25,0,0.25].forEach(function(cx){
    peca(grupo,new THREE.CylinderGeometry(0.015,0.015,0.95,4),
     material(0xf2ead8),cx,0.62,0);
   });
  }else if(egg.tipo==='paes'){
   peca(grupo,new THREE.CylinderGeometry(0.55,0.42,0.5,10),material(0xa86a3a),0,0.25,0);
   [[-0.25,0.55,0],[0.22,0.6,0.15],[0,0.72,-0.18]].forEach(function(b){
    var pao=peca(grupo,new THREE.SphereGeometry(0.24,9,7),material(0xe0b36a),b[0],b[1],b[2]);
    pao.scale.set(1.25,0.7,0.9);
   });
   peca(grupo,new THREE.BoxGeometry(0.42,0.2,0.42),material(0xf2d16b),0.55,0.12,0.4);
  }else if(egg.tipo==='cajado'){
   var caj=peca(grupo,new THREE.CylinderGeometry(0.04,0.045,1.9,7),madeira,0,0.95,0);
   caj.rotation.z=0.22;
   var curva=peca(grupo,new THREE.TorusGeometry(0.19,0.04,7,12,Math.PI*1.25),madeira,0.36,1.92,0);
   curva.rotation.z=-0.4;
  }else if(egg.tipo==='pedras'){
   [[-0.4,0],[ -0.2,0.25],[0,0],[0.22,0.25],[0.42,0]].forEach(function(pp){
    var pedra=peca(grupo,new THREE.SphereGeometry(0.17,9,7),material(0x9a9a9a),pp[0],0.13,pp[1]);
    pedra.scale.set(1,0.65,1);
   });
  }else if(egg.tipo==='chifre'){
   var ch=peca(grupo,new THREE.ConeGeometry(0.2,0.85,9),material(0xd9c49a),0,0.5,0);
   ch.rotation.z=0.5;
   peca(grupo,new THREE.CylinderGeometry(0.3,0.36,0.22,9),ouro,0,0.11,0);
  }else if(egg.tipo==='flecha'){
   var fl=peca(grupo,new THREE.CylinderGeometry(0.03,0.03,1.5,6),madeira,0,0.55,0);
   fl.rotation.z=0.9;
   var ponta=peca(grupo,new THREE.ConeGeometry(0.09,0.3,6),material(0xb8c0c8,{metalness:0.6,roughness:0.35}),0.72,0.98,0);
   ponta.rotation.z=-0.67;
   peca(grupo,new THREE.BoxGeometry(0.3,0.2,0.03),material(0xc92b3a),-0.68,0.16,0);
  }else if(egg.tipo==='manto'){
   var manto=peca(grupo,new THREE.BoxGeometry(0.95,1.25,0.1),material(0x3a6b4f),0,0.75,0);
   manto.rotation.x=0.18;
   peca(grupo,new THREE.BoxGeometry(1.15,0.12,0.12),madeira,0,1.42,0);
  }else if(egg.tipo==='fogueira'||egg.tipo==='tocha'){
   if(egg.tipo==='fogueira'){
    [-0.3,0.3].forEach(function(lx){
     var lenha=peca(grupo,new THREE.CylinderGeometry(0.09,0.09,0.95,6),madeira,lx,0.14,0);
     lenha.rotation.z=Math.PI/2; lenha.rotation.y=lx;
    });
   }else{
    peca(grupo,new THREE.CylinderGeometry(0.05,0.07,1.5,6),madeira,0,0.75,0);
   }
   var chamaEgg=peca(grupo,new THREE.ConeGeometry(0.26,0.75,8),
    new THREE.MeshBasicMaterial({color:0xff9a3d}),0,egg.tipo==='fogueira'?0.55:1.8,0);
   chamaEgg.castShadow=false;
   anim={tipo:'chama',obj:chamaEgg};
  }else if(egg.tipo==='corda'){
   var rolo=peca(grupo,new THREE.TorusGeometry(0.42,0.13,8,16),material(0xc9b48f),0,0.45,0);
   rolo.rotation.x=Math.PI/2.4;
   peca(grupo,new THREE.CylinderGeometry(0.05,0.05,1.1,6),material(0xc9b48f),0.5,0.3,0.3)
    .rotation.z=0.7;
  }else if(egg.tipo==='morcego'){
   var corpoM=peca(grupo,new THREE.SphereGeometry(0.24,9,7),material(0x3a2a4a),0,2.6,0);
   corpoM.scale.set(1,1.25,1);
   var asaE=peca(grupo,new THREE.BoxGeometry(0.85,0.05,0.42),material(0x4a3a5c),-0.55,2.72,0);
   var asaD=peca(grupo,new THREE.BoxGeometry(0.85,0.05,0.42),material(0x4a3a5c),0.55,2.72,0);
   anim={tipo:'morcego',asaE:asaE,asaD:asaD,obj:grupo};
  }else if(egg.tipo==='brilhante'){
   var cristal=peca(grupo,new THREE.OctahedronGeometry(0.42,0),
    material(0x7fd4f2,{metalness:0.3,roughness:0.2,emissive:0x1a5a73}),0,0.55,0);
   anim={tipo:'brilhante',obj:cristal};
  }else if(egg.tipo==='escudo'){
   var esc=peca(grupo,new THREE.CylinderGeometry(0.55,0.55,0.09,14),
    material(0x8a6a3a,{metalness:0.3,roughness:0.5}),0,0.65,0);
   esc.rotation.x=Math.PI/2.25;
   peca(grupo,new THREE.SphereGeometry(0.15,8,7),ouro,0,0.72,0.1);
  }else if(egg.tipo==='botija'){
   var bot=peca(grupo,new THREE.SphereGeometry(0.36,10,8),material(0xa86a3a),0,0.36,0);
   bot.scale.set(1,1.2,1);
   peca(grupo,new THREE.CylinderGeometry(0.12,0.16,0.3,8),material(0xa86a3a),0,0.85,0);
  }else if(egg.tipo==='lanca'){
   var lan=peca(grupo,new THREE.CylinderGeometry(0.04,0.04,2.6,6),madeira,0,1.3,0);
   lan.rotation.z=0.16;
   peca(grupo,new THREE.ConeGeometry(0.1,0.45,7),
    material(0xb8c0c8,{metalness:0.6,roughness:0.35}),0.42,2.72,0);
  }
  var jaTem=achados.indexOf(egg.id)>=0;
  var rotulo=textoSprite((jaTem?'✓ ':'')+egg.emoji+' '+egg.nome);
  rotulo.position.set(0,egg.tipo==='morcego'?3.5:2.15,0);
  rotulo.visible=false; // nome so de perto: nada de marca de longe
  grupo.add(rotulo);
  g.add(grupo);
  E.eggCena.push({egg:egg,grupo:grupo,rotulo:rotulo,anim:anim,achado:jaTem});
 });
}
function eggPerto(){
 if(!E||!E.eggCena) return null;
 for(var i=0;i<E.eggCena.length;i++){
  var item=E.eggCena[i];
  if(!item.achado&&Math.hypot(E.x-item.egg.x,E.z-item.egg.z)<=3.4)
   return item;
 }
 return null;
}
function pegarEgg(item){
 if(!item||item.achado||E.modo!=='jogando') return;
 var p=obterProgresso();
 p.easterEggs=Array.isArray(p.easterEggs)?p.easterEggs:[];
 if(p.easterEggs.indexOf(item.egg.id)>=0){ item.achado=true; return; }
 p.easterEggs.push(item.egg.id);
 p.pontos=(p.pontos||0)+3; // cada easter egg = +3, uma vez so
 salvarProgresso(p);
 item.achado=true;
 esconderBotoesEspeciais();
 var faltam=eggsDoJogo().filter(function(e){
  return p.easterEggs.indexOf(e.id)<0; }).length;
 iniciarEventoEspecial('egg',
  '🥚 Easter egg encontrado: '+item.egg.emoji+' '+item.egg.nome+' (+3 pontos!) '+
  item.egg.texto+' ('+item.egg.ref+') '+
  (faltam?('Ainda faltam '+faltam+' neste jogo — estão no seu álbum. 🙏')
         :'Você achou TODOS os eggs deste jogo! 🎉'),
  3.2,function(){ definirModo('jogando'); });
}
function montarFase(indice){
 E.fase=indice;
 E.x=0; E.z=2; E.y=0; E.vy=0; E.noChao=true; E.passo=0;
 E.yaw=0; E.pitch=0.42; E.direcao=0;
 E.teclas={}; E.joy.x=0; E.joy.y=0;
 E.correndo=false; E.desvio=null; E.desvioRecarga=0;
 E.cutscene=null; E.cutAnim=null; E.eventoEspecial=null;
 E.respondidoNestaFase=false; E.progressoEspecialNestaFase=false;
 E.multidao=[]; E.patrulhas=[]; E.npcFase=null; E.objetosFase={};
 E.obstaculos=[]; E.cenarioLonge=[]; E.eggCena=null;
 E.rotuloMultidao=null;
 construirCena();
 var fase=E.jogo.fases[indice];
 var esq=document.getElementById('jd-hud-esq');
 if(esq){
  esq.children[0].textContent=fase.titulo;
  esq.children[1].textContent=fase.objetivo||'Ande até a bandeira dourada.';
 }
 if(E.restaurarPendente){
  var estadoRestaurar=E.restaurarPendente;
  E.restaurarPendente=null;
  aplicarEstadoRestaurado(estadoRestaurar);
  return;
 }
 // Fugindo de Saul: cutscene com botao de hora certa abre a fase
 // (uma vez por fase nesta sessao; repetir a fase vai direto ao intro).
 if(E.jogoId==='davi'&&CUTSCENES_FUGA[indice]&&!E.cutscenesVistas[indice]){
  E.cutscenesVistas[indice]=true;
  // A cutscene ja contou a historia: direto pro jogo, sem repetir
  // a mesma missao no painel de intro (era historia 3x por fase).
  iniciarCutscene(CUTSCENES_FUGA[indice],
   function(){ definirModo('jogando'); },'fuga');
 }else if(E.pularIntro){ E.pularIntro=false; definirModo('jogando'); }
 else mostrarIntro();
}
function construirCena(){
 var fase=E.jogo.fases[E.fase];
 var cenario=fase.cenario;
 var tema=TEMAS[cenario]||TEMAS.campo;
 var noite=cenario==='acampamento'||cenario==='caverna-dentro';
 var aparelhoFraco=(window.matchMedia&&window.matchMedia('(pointer:coarse)').matches&&Math.min(window.innerWidth,window.innerHeight)<600);
 if(!E.renderer){
  aparelhoFraco=(window.matchMedia&&window.matchMedia('(pointer:coarse)').matches&&Math.min(window.innerWidth,window.innerHeight)<600);
  /* Fluidez no celular fraco (A12): sem antialias e pixelRatio 1 no
     toque; PC segue bonito como era. */
  E.renderer=new THREE.WebGLRenderer({antialias:!aparelhoFraco});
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
 // limpa a fase anterior com dispose (renderer/camera ficam)
 if(E.grupoCena){
  E.scene.remove(E.grupoCena);
  disporObjeto(E.grupoCena);
 }
 E.animados=[];
 var g=new THREE.Group();
 E.grupoCena=g;
 E.scene.add(g);
 E.scene.background=new THREE.Color(tema[0]);
 E.scene.fog=new THREE.Fog(new THREE.Color(tema[0]).getHex(),48,125);
 // luzes
 var ambiente=new THREE.HemisphereLight(noite?0x8aa0c8:0xcfe8ff,
  noite?0x3a4038:0x8a9a6a,noite?0.55:0.85);
 g.add(ambiente);
 var sol=new THREE.DirectionalLight(noite?0xbdd0f0:0xfff2d8,noite?0.55:1.25);
 sol.position.set(18,30,E.z+10);
 sol.castShadow=QUALIDADE.nivel<2;
 sol.shadow.mapSize.set(aparelhoFraco?512:1024,aparelhoFraco?512:1024);
 sol.shadow.camera.left=-25; sol.shadow.camera.right=25;
 sol.shadow.camera.top=35; sol.shadow.camera.bottom=-15;
 sol.shadow.camera.far=90;
 g.add(sol); g.add(sol.target);
 E.sol=sol;
 if(cenario==='caverna-dentro'){
  // caverna exploravel: tochas espalhadas pelo salao largo, pra
  // enxergar os cantos onde os eggs se escondem (3 luzes, leve)
  [[-6,14],[6,30],[-6,46]].forEach(function(t){
   var tocha=new THREE.PointLight(0xff9a3d,1.05,20);
   tocha.position.set(t[0],2.6,t[1]); g.add(tocha);
   peca(g,new THREE.CylinderGeometry(0.05,0.07,2.2,6),material(0x5b3a1e),t[0],1.1,t[1]);
   var chama=peca(g,new THREE.SphereGeometry(0.17,8,7),
    new THREE.MeshBasicMaterial({color:0xffb84d}),t[0],2.35,t[1]);
   chama.castShadow=false;
   E.obstaculos.push({x:t[0],z:t[1],r:0.45});
  });
 }
 // ceu: sol/lua, nuvens, estrelas
 if(cenario!=='caverna-dentro'&&cenario!=='palacio'){
  var astro=peca(g,new THREE.SphereGeometry(2.2,16,12),
   new THREE.MeshBasicMaterial({color:cenario==='acampamento'?0xf2e5bd:0xffd94d,fog:false}),
   26,24,95);
  astro.castShadow=false;
  if(cenario==='acampamento'){
   var pos=[];
   for(var i=0;i<220;i++) pos.push(-60+((i*173)%120),14+((i*57)%36),40+((i*97)%70));
   var geo=new THREE.BufferGeometry();
   geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
   g.add(new THREE.Points(geo,new THREE.PointsMaterial(
    {color:0xffffff,size:0.35,fog:false})));
  }else{
   [[-18,20,80],[8,23,92],[24,19,74],[-30,22,60]].forEach(function(n){
    var nuvem=new THREE.Group(); nuvem.position.set(n[0],n[1],n[2]);
    [[0,0,0,2.6],[2.4,-0.3,0,1.9],[-2.4,-0.3,0,1.8]].forEach(function(c){
     var m=peca(nuvem,new THREE.SphereGeometry(c[3],10,8),
      material(0xffffff),c[0],c[1],c[2]);
     m.scale.set(1,0.45,0.7); m.castShadow=false;
    });
    g.add(nuvem);
   });
  }
 }
 // chao em faixas (profundidade) + caminho, como na versao anterior
 for(var z=-12;z<84;z+=6){
  var faixa=peca(g,new THREE.BoxGeometry(150,0.1,6),
   material(new THREE.Color(((z/6)%2===0)?tema[1]:tema[2]).getHex()),0,-0.05,z+3);
  faixa.castShadow=false; faixa.receiveShadow=true;
 }
 // caminho central e transversal so como referencia de rumo: o mapa
 // e aberto, Davi anda pra onde quiser (nao e corredor)
 var caminho=peca(g,new THREE.BoxGeometry(3.4,0.14,84),
  material(new THREE.Color(tema[3]).getHex()),0,0.02,32);
 caminho.castShadow=false;
 if(cenario!=='caverna-dentro'&&cenario!=='palacio'){
  var transversal=peca(g,new THREE.BoxGeometry(62,0.12,3),
   material(new THREE.Color(tema[3]).getHex()),0,0.015,28);
  transversal.castShadow=false;
 }
 // colinas dos lados e ao fundo (campo/colinas do pedido)
 if(cenario!=='palacio'&&cenario!=='caverna-dentro'){
  criarColina(g,-44,28,20,6.5,0x6b9a4c);
  criarColina(g,46,44,22,7.5,0x5d9a45);
  criarColina(g,-34,76,18,5.5,0x7fae5a);
  criarColina(g,36,80,20,7.5,0x6b9a4c);
  criarColina(g,0,100,34,10,0x8a9a5b);
  criarColina(g,-48,-6,18,5,0x7fae5a);
  criarColina(g,48,-4,18,5.5,0x6b9a4c);
 }
 // Cenario espalhado pelo mapa aberto: varias fileiras dos DOIS
 // lados (x ~9/17/25), sem tapar comeco, objetivo nem o egg da fase.
 // Objetos longe somem (culling em animarCena) pra caber no A12.
 var eggsFase=eggsDoJogo().filter(function(e){ return e.fase===E.fase; });
 function longeDoEgg(x,z){
  return eggsFase.every(function(e){ return Math.hypot(x-e.x,z-e.z)>5; });
 }
 var posicoesCenario=[];
 if(cenario==='palacio'){
  [-12,-6,6,12].forEach(function(cx){
   [10,20,30,40,48].forEach(function(cz){ posicoesCenario.push([cx,cz]); });
  });
 }else if(cenario==='caverna-dentro'){
  [[-9,10],[9,20],[-12,26],[12,42],[-9,38],[9,50],[-12,50],[12,12]]
   .forEach(function(r){ posicoesCenario.push(r); });
 }else{
  var fileiras=[-25,-17,-9,9,17,25];
  fileiras.forEach(function(fx,fi){
   for(var fz=8+((fi*7)%9);fz<=50;fz+=11){
    if(Math.abs(fx)<12&&fz>44) continue; // nao tapar o objetivo
    if(!longeDoEgg(fx,fz)) continue;
    posicoesCenario.push([fx,fz]);
   }
  });
 }
 posicoesCenario.forEach(function(pos,indiceCenario){
  var ox=pos[0], oz=pos[1], lado=ox<0?-1:1;
  if(cenario==='pasto'||cenario==='campo'||cenario==='monte')
   criarArvore(g,ox,oz,0.9+((oz*13+indiceCenario*7)%10)/26);
  else if(cenario==='belem'||cenario==='casa')
   criarCasa(g,ox,oz,lado>0?-0.5:0.5);
  else if(cenario==='palacio'){
   var coluna=new THREE.Group(); coluna.position.set(ox,0,oz); g.add(coluna);
   peca(coluna,new THREE.CylinderGeometry(0.42,0.5,5.2,10),material(0xd9c49a),0,2.6,0);
   peca(coluna,new THREE.BoxGeometry(1.15,0.4,1.15),material(0xc9b48f),0,5.4,0);
   peca(coluna,new THREE.BoxGeometry(1.15,0.4,1.15),material(0xc9b48f),0,0.2,0);
   registrarCenario(coluna,ox,oz,0.85);
  }else if(cenario==='acampamento'){
   var tendaG=new THREE.Group(); tendaG.position.set(ox,0,oz); g.add(tendaG);
   var tenda=peca(tendaG,new THREE.ConeGeometry(1.9,2.1,4),material(0x8a7a5b),0,1.05,0);
   tenda.rotation.y=Math.PI/4;
   peca(tendaG,new THREE.BoxGeometry(0.7,1.1,0.1),material(0x4a3a28),0,0.55,-1.25);
   registrarCenario(tendaG,ox,oz,1.7);
  }else{
   var rocha=peca(g,new THREE.IcosahedronGeometry(1.25,0),material(0x8d7a5f),ox,0.8,oz);
   rocha.scale.set(1,0.85,1); rocha.rotation.y=oz;
   registrarCenario(rocha,ox,oz,1.35);
  }
 });
 // pedrinhas claras marcando as bordas do caminho: o rumo fica
 // legivel de longe, sem pesar (pecas simples, sem sombra)
 for(var mz=4;mz<=52;mz+=8){
  [-1.95,1.95].forEach(function(mx){
   var marca=peca(g,new THREE.IcosahedronGeometry(0.22,0),material(0xe8dcc0),mx,0.14,mz);
   marca.scale.set(1,0.6,1); marca.castShadow=false;
  });
 }
 if(cenario==='palacio'){
  // salao largo do palacio: fundo e laterais fechando o mapa
  peca(g,new THREE.BoxGeometry(34,8,1),material(0xe0cfa8),0,4,64);
  peca(g,new THREE.BoxGeometry(3,4.6,0.4),material(0x5b3a1e),0,2.3,63.4);
  [-15.5,15.5].forEach(function(x){
   peca(g,new THREE.BoxGeometry(2,8,84),material(0xdcc7a0),x,4,32);
  });
 }
 if(cenario==='caverna-fora'||cenario==='caverna-dentro'){
  var parede=peca(g,new THREE.BoxGeometry(38,9,3),material(0x9a7b55),0,4.5,66);
  parede.rotation.y=0.02;
  var boca=peca(g,new THREE.SphereGeometry(2.6,14,10),material(0x171008),0,2.1,64.2);
  boca.scale.set(1,0.95,0.45); boca.castShadow=false;
  criarColina(g,-11,64,8,4.5,0x87755a);
  criarColina(g,11,64,8,4.5,0x87755a);
  if(cenario==='caverna-dentro'){
   // salao largo da caverna: da pra andar livre e bisbilhotar os
   // cantos (eggs escondidos), com teto e estalactites
   [-16,16].forEach(function(x){
    peca(g,new THREE.BoxGeometry(3,9,84),material(0x4a3a28),x,4.5,32);
   });
   peca(g,new THREE.BoxGeometry(36,2,84),material(0x3d2f20),0,9.4,32);
   [[-8,12],[5,22],[-4,36],[9,44],[-10,50],[2,52]].forEach(function(t){
    var est=peca(g,new THREE.ConeGeometry(0.55,2.4,7),material(0x5b4a33),t[0],7.4,t[1]);
    est.rotation.x=Math.PI; est.castShadow=false;
   });
  }
 }
 // pedras-obstaculo (pular por cima, como antes)
 PEDRAS_JOGO.forEach(function(p){
  var pedra=peca(g,new THREE.IcosahedronGeometry(0.72,0),material(0x8d8d8d),p[0],0.42,p[1]);
  pedra.scale.set(1.15,0.8,0.95);
 });
 // extras da fase (ovelhas, leao, urso, pessoas) nas posicoes originais
 (fase.extras||[]).forEach(function(extra){
  if(extra[0]==='pessoa'){
   var pessoa=criarPessoa({tunica:extra[3]||'#5b7a3a'});
   pessoa.grupo.position.set(extra[1],0,extra[2]);
   pessoa.grupo.rotation.y=Math.PI; // olhando para Davi que vem
   g.add(pessoa.grupo);
   E.animados.push({tipo:'pessoa',obj:pessoa,base:0});
  }else{
   var animal=criarAnimal(extra[0]);
   animal.position.set(extra[1],0,extra[2]);
   animal.rotation.y=extra[1]>0?Math.PI+0.5:-0.5;
   g.add(animal);
   E.animados.push({tipo:'animal',obj:animal,base:extra[2],fase:extra[2]*0.7});
  }
 });
 // ovelhas ambiente no pasto/campo (visiveis, pastando)
 if(cenario==='pasto'||cenario==='campo'||cenario==='monte'){
  [[-12,14],[13,26],[-16,38],[15,44],[-20,24],[21,36]].forEach(function(p,i){
   var ov=criarAnimal('ovelha');
   ov.position.set(p[0],0,p[1]);
   ov.rotation.y=i*1.3;
   g.add(ov);
   E.animados.push({tipo:'animal',obj:ov,base:p[1],fase:i*1.7});
  });
 }
 // NPC da fase junto a bandeira (Saul, Samuel, Mical, Jonatas, Eliabe...)
 if(fase.npc){
  var nome=fase.npc[0];
  var npc=criarPessoa({tunica:fase.npc[1],coroa:!!fase.npc[2],
   escala:fase.npcAlto?1.22:1,
   lanca:nome==='Saul'&&!fase.dormindo,
   espada:nome==='Saul',espadaVisivel:nome==='Saul'&&!fase.dormindo,
   chifre:nome==='Samuel',
   cajado:nome==='Jessé'});
  E.npcFase=npc;
  var npcZ=(E.jogoId==='davi'&&E.fase===9)?55.5:53;
  npc.grupo.position.set(2.3,0,npcZ);
  npc.grupo.rotation.y=Math.PI; // de frente para Davi
  if(fase.dormindo){
   // Saul dormindo: deitado, com a capa e "Z z z" (como na versao anterior)
   npc.grupo.rotation.set(-Math.PI/2,0,0.5);
   npc.grupo.position.set(2.3,0.42,53);
   peca(g,new THREE.BoxGeometry(2.1,0.16,1.1),
    material(new THREE.Color(fase.npc[1]).getHex()),2.3,0.5,53.2);
   var zzz=textoSprite('Z z z','#0b2f52');
   zzz.position.set(1.4,1.6,52.4);
   g.add(zzz);
   if(E.jogoId==='davi'&&E.fase===8){
    // fase 9: lanca fincada na terra e botija junto a cabeca de Saul
    var lancaBotija=new THREE.Group(); g.add(lancaBotija);
    E.objetosFase.lancaBotija=lancaBotija;
    var lanca=new THREE.Group(); lanca.position.set(1.1,0,52.2); lancaBotija.add(lanca);
    peca(lanca,new THREE.CylinderGeometry(0.035,0.035,2.5,6),material(0x6b4a2e),0,1.25,0);
    peca(lanca,new THREE.ConeGeometry(0.09,0.42,7),
     material(0xb8c0c8,{metalness:0.6,roughness:0.35}),0,2.7,0);
    var botija=peca(lancaBotija,new THREE.SphereGeometry(0.26,10,8),material(0xa86a3a),0.7,0.26,52.6);
    botija.scale.set(1,1.2,1);
    peca(lancaBotija,new THREE.CylinderGeometry(0.09,0.12,0.24,8),material(0xa86a3a),0.7,0.62,52.6);
   }
  }
  g.add(npc.grupo);
  var rotuloNpc=textoSprite(nome);
  rotuloNpc.position.set(2.3,fase.dormindo?2.3:2.75*(fase.npcAlto?1.22:1),npcZ);
  g.add(rotuloNpc);
  if(!fase.dormindo) E.animados.push({tipo:'pessoa',obj:npc,base:0});
 }
 // ===== Cenas jogaveis do pedido do David =====
 if(E.jogoId==='davi'&&E.fase===4){
  // Adulao: Davi chega com os 400 seguindo (dezenas visiveis + rotulo)
  var coresMultidao=['#5b7a3a','#8a5a33','#7a3b69','#3a6b8f','#a86a3a','#6b4a2e'];
  for(var mi=0;mi<42;mi++){
   var homem=criarHomemMultidao(coresMultidao[mi%coresMultidao.length]);
   var fila=Math.floor(mi/7), coluna=mi%7;
   var desloc={x:(coluna-3)*0.95+((mi*37)%10)/22-0.22,z:2.6+fila*1.55,fase:mi*0.63};
   homem.position.set(desloc.x,0,2-desloc.z);
   g.add(homem);
   E.multidao.push({obj:homem,desloc:desloc});
  }
  var rotulo400=textoSprite('uns 400 homens');
  rotulo400.position.set(0,3.3,-4);
  g.add(rotulo400);
  E.rotuloMultidao=rotulo400;
  var rotuloCaverna=textoSprite('Caverna de Adulão');
  rotuloCaverna.position.set(0,5.6,62);
  g.add(rotuloCaverna);
 }
 if(E.jogoId==='davi'&&(E.fase===5||E.fase===6)){
  // homens de Davi esperando nas laterais (En-Gedi / fundo da caverna)
  for(var hi=0;hi<12;hi++){
   var ladoH=hi%2?1:-1;
   var homemH=criarHomemMultidao(hi%3?'#5b7a3a':'#8a5a33');
   homemH.position.set(ladoH*(6.5+(hi%3)*1.6),0,34+Math.floor(hi/2)*3.4);
   homemH.rotation.y=ladoH>0?-0.7:0.7;
   g.add(homemH);
  }
 }
 if(E.jogoId==='davi'&&E.fase===7){
  // Davi sai da caverna: boca da caverna atras do comeco
  var paredeSaida=peca(g,new THREE.BoxGeometry(20,8,2.5),material(0x9a7b55),0,4,-5);
  paredeSaida.rotation.y=-0.02;
  var bocaSaida=peca(g,new THREE.SphereGeometry(2.5,14,10),material(0x171008),0,2,-3.6);
  bocaSaida.scale.set(1,0.95,0.45); bocaSaida.castShadow=false;
  criarColina(g,-10,-4,7.5,4.2,0x87755a);
  criarColina(g,10,-4,7.5,4.2,0x87755a);
 }
 if(E.jogoId==='davi'&&(E.fase===7||E.fase===9)){
  // la fora: guerreiros de Saul procurando + cavalos
  var coresGuerra=['#6b2d5b','#4a3a5c','#5c3a2e','#3a4a6b'];
  for(var gi=0;gi<8;gi++){
   var ladoG=gi%2?1:-1;
   var guerreiro=criarPessoa({tunica:coresGuerra[gi%coresGuerra.length],
    lanca:true,escudo:true,escala:1.02});
   var baseG={x:ladoG*(8+(gi%3)*2.4),z:38+Math.floor(gi/2)*5.2};
   guerreiro.grupo.position.set(baseG.x,0,baseG.z);
   g.add(guerreiro.grupo);
   E.patrulhas.push({obj:guerreiro,baseX:baseG.x,baseZ:baseG.z,
    amp:1.7,vel:0.55+(gi%3)*0.14,fase:gi*1.31});
  }
  [[-14,46,0x7a4a2e],[15,50,0x4a3220],[-16,54,0x9a8a7a],[13,42,0x5b4030]]
   .forEach(function(cav,i){
    var cavalo=criarCavalo(cav[2]);
    cavalo.position.set(cav[0],0,cav[1]);
    cavalo.rotation.y=cav[0]>0?Math.PI-0.4:0.4;
    g.add(cavalo);
    E.animados.push({tipo:'cavalo',obj:cavalo,fase:i*1.9});
   });
  var rotuloGuerra=textoSprite('guerreiros de Saul');
  rotuloGuerra.position.set(-5.4,3.4,48);
  g.add(rotuloGuerra);
 }
 if(E.jogoId==='davi'&&E.fase===8){
  // Abisai ao lado de Davi + guerreiros dormindo no acampamento
  var abisai=criarPessoa({tunica:'#3a6b4f',espada:true,espadaVisivel:true});
  abisai.grupo.position.set(-2.1,0,50.5);
  abisai.grupo.rotation.y=0.5;
  g.add(abisai.grupo);
  E.objetosFase.abisai=abisai;
  var rotuloAbisai=textoSprite('Abisai');
  rotuloAbisai.position.set(-2.1,2.75,50.5);
  g.add(rotuloAbisai);
  E.animados.push({tipo:'pessoa',obj:abisai,base:0});
  for(var di=0;di<6;di++){
   var dorminhoco=criarHomemMultidao(di%2?'#4a3a5c':'#5c3a2e');
   dorminhoco.position.set((di%2?1:-1)*(4.4+(di%3)),0.35,40+Math.floor(di/2)*5);
   dorminhoco.rotation.set(-Math.PI/2,0,di*0.7);
   g.add(dorminhoco);
  }
 }
 // bandeira dourada: o objetivo (poste, pano ondulando, anel e feixe)
 var bandeira=new THREE.Group();
 bandeira.position.set(0,0,Z_BANDEIRA);
 peca(bandeira,new THREE.CylinderGeometry(0.07,0.09,3.4,8),material(0x7a4a21),0,1.7,0);
 var pano=peca(bandeira,new THREE.BoxGeometry(1.5,0.85,0.06),
  material(0xc9a227,{metalness:0.45,roughness:0.35,emissive:0x6b5200}),0.78,2.95,0);
 var anel=peca(bandeira,new THREE.RingGeometry(1.15,1.45,28),
  new THREE.MeshBasicMaterial({color:0xffd94d,transparent:true,opacity:0.85,
   side:THREE.DoubleSide,depthWrite:false}),0,0.06,0);
 anel.rotation.x=-Math.PI/2; anel.castShadow=false;
 var feixe=peca(bandeira,new THREE.CylinderGeometry(0.7,1.15,20,14,1,true),
  new THREE.MeshBasicMaterial({color:0xffd94d,transparent:true,opacity:0.2,
   side:THREE.DoubleSide,depthWrite:false,fog:false}),0,10,0);
 feixe.castShadow=false;
 g.add(bandeira);
 if(E.jogoId==='davi'&&(E.fase===6||E.fase===7||E.fase===8))
  bandeira.visible=false;
 E.bandeira={grupo:bandeira,pano:pano,anel:anel,feixe:feixe};
 construirEggsCena(g);
 // Davi: tunica azul da versao anterior, cabelo ruivo (1 Samuel 16:12),
 // cajado e funda visiveis nas maos, um pouco menor (o menor da casa)
 var davi=criarPessoa({tunica:'#12568f',cabelo:0x8a3b1a,barba:false,
  cajado:true,funda:true,escala:0.92,
  capaPedaco:E.jogoId==='davi'&&E.fase===7,
  lancaNaMao:E.jogoId==='davi'&&E.fase===9});
 davi.grupo.position.set(E.x,0,E.z);
 g.add(davi.grupo);
 var rotuloDavi=textoSprite('Davi');
 rotuloDavi.position.set(0,2.45,0);
 davi.grupo.add(rotuloDavi);
 E.davi=davi;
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
 if(E.modo==='jogando') atualizarMovimento(dt);
 if(E.modo==='cutscene') atualizarCutscene(dt);
 if(E.modo==='evento') atualizarEventoEspecial(dt);
 salvarSnapshotSeVenceu();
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
 E.andando=mag>0.12;
 if(E.andando){
  if(mag>1){ frente/=mag; lado/=mag; mag=1; }
  // movimento relativo a camera; joystick nunca gira a camera
  var sen=Math.sin(E.yaw), cos=Math.cos(E.yaw);
  var dx=(sen*frente-cos*lado), dz=(cos*frente+sen*lado); // direita da tela = direita do personagem
  var vel=8.5*mag*(estaCorrendo()?1.65:1);
  E.x=clamp(E.x+dx*vel*dt,-limiteXAtual(),limiteXAtual());
  E.z=clamp(E.z+dz*vel*dt,0,57);
  E.passo+=dt*11*mag*(estaCorrendo()?1.5:1);
  var alvo=Math.atan2(dx,dz);
  var dif=((alvo-E.direcao+Math.PI*3)%(Math.PI*2))-Math.PI;
  E.direcao+=dif*Math.min(1,dt*12);
 }
 if(!E.noChao){
  E.y+=E.vy*dt; E.vy-=28*dt;
  if(E.y<=0){ E.y=0; E.vy=0; E.noChao=true; }
 }
 if(E.desvioRecarga>0) E.desvioRecarga-=dt;
 if(E.desvio){
  E.desvio.tempo+=dt;
  var forcaDesvio=15*(1-E.desvio.tempo/E.desvio.dur);
  E.x=clamp(E.x+E.desvio.dirX*forcaDesvio*dt,-limiteXAtual(),limiteXAtual());
  E.z=clamp(E.z+E.desvio.dirZ*forcaDesvio*dt,0,57);
  if(E.desvio.tempo>=E.desvio.dur) E.desvio=null;
 }
 // pedras: empurra de volta, a menos que esteja pulando por cima
 PEDRAS_JOGO.forEach(function(p){
  if(Math.abs(E.x-p[0])<0.95&&Math.abs(E.z-p[1])<0.85&&E.y<0.75){
   E.z=(E.z<p[1])?p[1]-0.85:p[1]+0.85;
  }
 });
 // colisao simples com arvores/casas/colunas/rochas do mapa aberto:
 // empurra Davi pra fora do circulo, sem travar o andar
 (E.obstaculos||[]).forEach(function(o){
  var odx=E.x-o.x, odz=E.z-o.z, od=Math.hypot(odx,odz);
  if(od<o.r+0.45&&od>0.001){
   E.x=o.x+odx/od*(o.r+0.45);
   E.z=o.z+odz/od*(o.r+0.45);
  }
 });
 E.x=clamp(E.x,-limiteXAtual(),limiteXAtual());
 E.z=clamp(E.z,0,57);
 atualizarBotoesEspeciais();
 // chegada ao objetivo e por PERTO da bandeira (mapa aberto: ir ate
 // o fundo longe dela nao dispara a escolha)
 if(!faseEspecialSaul()&&
    (Math.hypot(E.x-0,E.z-Z_BANDEIRA)<=3.4||
     (E.z>=Z_ESCOLHA&&Math.abs(E.x)<=4)))
  mostrarEscolha();
}
function animarCena(dt){
 if(!E.davi) return;
 // inercia leve da camera ao soltar o arrasto (padrao do Jesus)
 if(E.cam.id===null&&(Math.abs(E.camVelYaw)>0.001||Math.abs(E.camVelPitch)>0.001)){
  E.yaw+=E.camVelYaw*dt;
  E.pitch=clamp(E.pitch+E.camVelPitch*dt,0.18,1.0);
  var freio=Math.pow(0.02,dt);
  E.camVelYaw*=freio; E.camVelPitch*=freio;
 }
 E.davi.grupo.position.set(E.x,E.y,E.z);
 E.davi.grupo.rotation.set(0,E.direcao,0);
 E.davi.grupo.scale.set(0.92,0.92,0.92);
 E.davi.bracoE.rotation.z=0; E.davi.bracoD.rotation.z=0;
 animarPessoa(E.davi,E.passo,
  (E.andando&&E.modo==='jogando')||!!(E.cutAnim&&E.cutAnim.anim==='correr'),
  E.tempo);
 if(E.andando&&E.modo==='jogando')
  E.davi.grupo.position.y+=Math.abs(Math.cos(E.passo))*0.07;
 if(E.desvio){
  var progDesvio=E.desvio.tempo/E.desvio.dur;
  E.davi.grupo.rotation.z=Math.sin(progDesvio*Math.PI)*0.85*E.desvio.sinal;
  E.davi.grupo.position.y+=Math.sin(progDesvio*Math.PI)*0.22;
 }
 if(E.cutAnim){
  var ca=E.cutAnim, tCa=clamp(ca.tempo/ca.dur,0,1), onda=Math.sin(tCa*Math.PI);
  if(ca.anim==='desviar'){
   E.davi.grupo.position.x+=onda*1.5;
   E.davi.grupo.rotation.z=onda*0.9;
  }else if(ca.anim==='pular'){
   E.davi.grupo.position.y+=onda*1.5;
   E.davi.grupo.position.z+=tCa*2.2;
   E.davi.grupo.rotation.x=-onda*0.35;
  }else if(ca.anim==='correr'){
   E.davi.grupo.position.z+=tCa*3.2;
   E.davi.grupo.position.y+=Math.abs(Math.cos(E.passo))*0.09;
  }else if(ca.anim==='agachar'){
   E.davi.grupo.scale.y=0.92*(1-onda*0.28);
   E.davi.grupo.rotation.x=onda*0.4;
  }else if(ca.anim==='bracos'){
   E.davi.bracoE.rotation.z=onda*2.6;
   E.davi.bracoD.rotation.z=-onda*2.6;
  }
 }
 if(E.bandeira){
  E.bandeira.pano.rotation.y=Math.sin(E.tempo*3.2)*0.28;
  E.bandeira.pano.scale.x=1+Math.sin(E.tempo*4.1)*0.06;
  var pulso=1+Math.sin(E.tempo*2.4)*0.08;
  E.bandeira.anel.scale.set(pulso,pulso,1);
 }
 // multidao de Adulao seguindo Davi em formacao, com balanco de marcha
 E.multidao.forEach(function(m){
  var alvoX=clamp(E.x+m.desloc.x,-limiteXAtual()+1,limiteXAtual()-1);
  var alvoZ=Math.max(-6,E.z-m.desloc.z);
  m.obj.position.x+=(alvoX-m.obj.position.x)*Math.min(1,dt*3.2);
  m.obj.position.z+=(alvoZ-m.obj.position.z)*Math.min(1,dt*3.2);
  var marchando=(E.andando&&E.modo==='jogando')?1:0.25;
  m.obj.position.y=Math.abs(Math.sin(E.tempo*7*marchando+m.desloc.fase))*0.09*marchando;
  m.obj.rotation.y=E.direcao;
 });
 if(E.rotuloMultidao)
  E.rotuloMultidao.position.set(E.x,3.3,Math.max(-4,E.z-5.5));
 // guerreiros de Saul patrulhando/procurando dos lados
 E.patrulhas.forEach(function(pt){
  var vai=Math.sin(E.tempo*pt.vel+pt.fase);
  pt.obj.grupo.position.x=pt.baseX;
  pt.obj.grupo.position.z=pt.baseZ+vai*pt.amp;
  pt.obj.grupo.rotation.y=Math.cos(E.tempo*pt.vel+pt.fase)>=0?0:Math.PI;
  animarPessoa(pt.obj,E.tempo*8,true,E.tempo);
 });
 if(E.eventoEspecial) animarEventoEspecial();
 E.animados.forEach(function(a){
  if(a.tipo==='cavalo'){
   if(a.obj.userData.cabeca)
    a.obj.userData.cabeca.rotation.z=-0.35+Math.sin(E.tempo*1.1+a.fase)*0.13;
  }
  else if(a.tipo==='pessoa') animarPessoa(a.obj,0,false,E.tempo);
  else if(a.obj.userData.cabeca)
   a.obj.userData.cabeca.position.y=
    (a.obj.userData.cabeca.position.y*0.9)+
    ((0.88+Math.sin(E.tempo*1.4+a.fase)*0.1)*0.1);
 });
 // cenario longe some (nevoa cobre): mapa grande sem pesar no A12
 if(E.tempo-(E.ultimoCulling||0)>0.3){
  E.ultimoCulling=E.tempo;
  (E.cenarioLonge||[]).forEach(function(c){
   c.obj.visible=Math.hypot(E.x-c.x,E.z-c.z)<52;
  });
 }
 // eggs: nome so de perto; animacao simples e leve (Noe martelando,
 // morcego batendo asa, chama tremendo, cristal girando)
 (E.eggCena||[]).forEach(function(item){
  var distEgg=Math.hypot(E.x-item.egg.x,E.z-item.egg.z);
  item.grupo.visible=distEgg<46;
  if(item.rotulo) item.rotulo.visible=distEgg<9.5;
  if(!item.grupo.visible||!item.anim) return;
  var a=item.anim;
  if(a.tipo==='noe')
   a.obj.bracoD.rotation.x=-0.9+Math.sin(E.tempo*5.2)*0.75;
  else if(a.tipo==='morcego'){
   var bater=Math.sin(E.tempo*7)*0.5;
   a.asaE.rotation.z=bater; a.asaD.rotation.z=-bater;
  }else if(a.tipo==='chama')
   a.obj.scale.set(1,1+Math.sin(E.tempo*9)*0.16,1);
  else if(a.tipo==='brilhante'){
   a.obj.rotation.y=E.tempo*1.6;
   a.obj.position.y=0.55+Math.sin(E.tempo*2.2)*0.1;
  }else if(a.tipo==='animal'&&a.obj.userData.cabeca)
   a.obj.userData.cabeca.position.y=0.88+Math.sin(E.tempo*1.3)*0.06;
 });
 if(E.sol){
  E.sol.position.set(E.x+18,30,E.z+10);
  E.sol.target.position.set(E.x,0,E.z);
 }
 atualizarCamera(dt);
}
function atualizarCamera(dt){
 if(!E.camera) return;
 if(E.modo==='evento'&&E.eventoEspecial&&E.eventoEspecial.tipo==='bisbilhotar'){
  // camera espia Saul dormindo de perto, por cima do ombro de Davi,
  // sem sair da caverna nem acordar o rei
  var bx=clamp(2.3-3.4,-13,13), by=2.2, bz=53-4.6;
  if(dt>0&&E.camera.position.lengthSq()>0){
   var tb=Math.min(1,dt*3.4);
   E.camera.position.x+=(bx-E.camera.position.x)*tb;
   E.camera.position.y+=(by-E.camera.position.y)*tb;
   E.camera.position.z+=(bz-E.camera.position.z)*tb;
  }else E.camera.position.set(bx,by,bz);
  E.camera.lookAt(2.3,0.7,53);
  return;
 }
 if(E.modo==='cutscene'){
  // camera de cinema de lado, olhando Davi (sem girar com o jogador)
  var alvoX=E.x+7.6, alvoY=3.4, alvoZ=E.z-6.2;
  if(dt>0&&E.camera.position.lengthSq()>0){
   var tc=Math.min(1,dt*3.2);
   E.camera.position.x+=(alvoX-E.camera.position.x)*tc;
   E.camera.position.y+=(alvoY-E.camera.position.y)*tc;
   E.camera.position.z+=(alvoZ-E.camera.position.z)*tc;
  }else E.camera.position.set(alvoX,alvoY,alvoZ);
  E.camera.lookAt(E.x+1.1,1.3,E.z+1.6);
  return;
 }
 var sen=Math.sin(E.yaw), cos=Math.cos(E.yaw);
 var naCaverna=E.jogo&&E.jogo.fases[E.fase]&&
  E.jogo.fases[E.fase].cenario==='caverna-dentro';
 // dentro da caverna a camera fica mais perto e sempre DENTRO dela:
 // girando 360 ela saia pela parede/teto e a imagem escondia a cena
 var distEfetiva=naCaverna?Math.min(E.distCam,8.5):E.distCam;
 var pitchEfetivo=naCaverna?clamp(E.pitch,0.18,0.72):E.pitch;
 var distH=distEfetiva*Math.cos(pitchEfetivo);
 var cx=E.x-sen*distH, cz=E.z-cos*distH;
 var cy=1.6+distEfetiva*Math.sin(pitchEfetivo);
 if(naCaverna){
  cx=clamp(cx,-13.5,13.5); cy=clamp(cy,1.1,7.6); cz=clamp(cz,-4,62);
 }else cy=Math.max(cy,1.2);
 if(dt>0&&E.camera.position.lengthSq()>0){
  var t=Math.min(1,dt*7);
  E.camera.position.x+=(cx-E.camera.position.x)*t;
  E.camera.position.y+=(cy-E.camera.position.y)*t;
  E.camera.position.z+=(cz-E.camera.position.z)*t;
 }else E.camera.position.set(cx,cy,cz);
 E.camera.lookAt(E.x+sen*2,1.7,E.z+cos*2);
}

// ===== Cutscene com botao de hora certa (estilo God of War) =====
// Falas do texto biblico no balao (com voz do aparelho, se houver e o
// alarido estiver ligado) e, no momento da acao, um botao grande:
// "Prepare-se..." -> "AGORA!" com anel encolhendo. Apertar na janela
// faz Davi agir; cedo/tarde demais repete o momento, sem punir nada.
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
var vozTokenCutscene=0, vozAtivaCutscene=false, vozesPreparadas=false;
function prepararVozes(){
 // pede a lista de vozes cedo: no Android ela chega atrasada, e sem
 // isso a primeira fala sai com a voz padrao (a mais robotica)
 try{
  if(!('speechSynthesis' in window)||vozesPreparadas) return;
  vozesPreparadas=true;
  window.speechSynthesis.getVoices();
  if(window.speechSynthesis.addEventListener)
   window.speechSynthesis.addEventListener('voiceschanged',function(){
    try{ window.speechSynthesis.getVoices(); }catch(e){}
   });
 }catch(e){}
}
function melhorVozPtBr(){
 var vozes=[];
 try{ vozes=window.speechSynthesis.getVoices()||[]; }catch(e){}
 var voz=null,pontos=-99;
 for(var i=0;i<vozes.length;i++){
  var v=vozes[i], lang=v.lang||'', nome=v.name||'';
  if(!/^pt/i.test(lang)) continue;
  var p=/^pt[-_]BR$/i.test(lang)?4:-3; // pt-PT so se nao houver pt-BR
  if(/natural|neural|premium|enhanced/i.test(nome)) p+=4;
  if(/google|microsoft|francisca|ant[oô]nio|luciana|daniel|maria/i.test(nome)) p+=3;
  if(v.localService) p+=1;
  if(/compact|espeak|robot/i.test(nome)) p-=6;
  if(p>pontos){ pontos=p; voz=v; }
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
var VOZES_GRAVADAS={"Davi é o filho mais novo de Jessé. Enquanto os irmãos mais velhos ficam em casa, Davi passa os dias no campo, cuidando das ovelhas do pai. Ande pelo pasto até a bandeira.":["vozes-escolhe-1","escolhe-1",1],"Um leão aparece no pasto e pega uma ovelha do rebanho! Davi está sozinho, só com o cajado e a funda. Ande até perto do leão e escolha o que ele fez.":["vozes-escolhe-1","escolhe-2",1],"Não foi só o leão: um urso também veio contra o rebanho. Davi já tinha vencido o leão com a ajuda de Deus. Ande até o urso e escolha.":["vozes-escolhe-1","escolhe-3",1],"Deus rejeitou Saul como rei e manda o profeta Samuel a Belém, à casa de Jessé, porque escolheu um rei entre os filhos dele. Samuel tem medo de Saul. Ande até Samuel e escolha.":["vozes-escolhe-1","escolhe-4",1],"Jessé apresenta os filhos. O primeiro, Eliabe, é alto e forte, cara de rei! Samuel pensa: Certamente é este o ungido do Senhor. Ande até Eliabe e escolha.":["vozes-escolhe-1","escolhe-5",1],"Jessé faz passar sete filhos diante de Samuel, um por um. Todos fortes, todos apresentados, e Deus não escolhe nenhum deles. Ande até os irmãos e escolha.":["vozes-escolhe-2","escolhe-6",1],"Samuel pergunta a Jessé: Acabaram-se os jovens? Jessé responde que ainda falta o menor, e ele está no campo, com as ovelhas. Ande e escolha o que Samuel mandou.":["vozes-escolhe-2","escolhe-7",1],"Davi chega do campo: ruivo, de belos olhos e formoso de semblante. Não é o mais forte nem o mais velho, é o menor da casa. Ande até Samuel e escolha o que Deus disse.":["vozes-escolhe-2","escolhe-8",1],"Samuel pega o chifre do azeite diante de todos os irmãos de Davi. É o momento de ungir o futuro rei de Israel. Ande até Samuel e escolha.":["vozes-escolhe-2","escolhe-9",1],"Davi foi ungido rei, mas Saul ainda está no trono. Davi volta para as ovelhas e espera o tempo de Deus, sem tomar o reino na força. Ande pelo pasto e escolha o que aconteceu.":["vozes-escolhe-2","escolhe-10",1],"Davi venceu Golias e o povo canta o nome dele. Saul fica com ciúmes e passa a olhar Davi como inimigo.":["vozes-fuga-1","fuga-1",1],"No palácio, Davi toca harpa para acalmar Saul. Mas Saul está com uma lança na mão, mirando Davi.":["vozes-fuga-1","fuga-2",1],"Encravarei Davi na parede!":["vozes-fuga-1","fuga-3",0.92],"Saul não desistiu: mandou mensageiros vigiarem a casa de Davi para matá-lo logo pela manhã.":["vozes-fuga-1","fuga-4",1],"Se você não escapar esta noite, amanhã vão te matar.":["vozes-fuga-1","fuga-5",1.07],"A porta está vigiada. A única saída é a janela, Mical vai descer Davi por ela.":["vozes-fuga-1","fuga-6",1],"Davi escapou da casa, mas Saul continua atrás dele. Davi precisa de um lugar seguro e da direção de Deus.":["vozes-fuga-1","fuga-7",1],"Ele decide fugir para o profeta Samuel, em Ramá, e contar tudo o que Saul tinha feito.":["vozes-fuga-1","fuga-8",1],"Corre, Davi! Samuel está logo ali, no fim do caminho.":["vozes-fuga-1","fuga-9",1],"Saul quebrou a promessa e tentou matar Davi outra vez. Jônatas, filho de Saul e amigo de Davi, combina um sinal secreto no campo.":["vozes-fuga-2","fuga-10",1],"Se a flecha passar além do moço, fuja: é sinal de que meu pai quer te matar.":["vozes-fuga-2","fuga-11",1],"Jônatas atira. e a flecha passa além do moço. É o sinal de perigo! Os dois se despedem chorando.":["vozes-fuga-2","fuga-12",1],"Davi passou por Nobe e por Gate, sempre fugindo de Saul. Agora ele se esconde na caverna de Adulão.":["vozes-fuga-2","fuga-13",1],"A família de Davi desce para ficar com ele. E vem mais gente: homens aflitos, endividados e amargurados de espírito.":["vozes-fuga-2","fuga-14",1],"São uns quatrocentos homens! Davi se torna o chefe deles. Recebe todo mundo, Davi!":["vozes-fuga-2","fuga-15",1],"O tempo passou e Saul continua perseguindo Davi. Agora vem com três mil homens escolhidos procurá-lo no deserto de En-Gedi.":["vozes-fuga-2","fuga-16",1],"Davi e seus homens estão escondidos no fundo de uma caverna. De repente, Saul entra nela, sem saber que Davi está ali!":["vozes-fuga-2","fuga-17",1],"Silêncio total, Davi! Fica escondido e quietinho.":["vozes-fuga-2","fuga-18",1],"Dentro da caverna, Saul está descansando, indefeso. Os homens de Davi sussurram: Hoje Deus entregou o seu inimigo nas suas mãos!":["vozes-fuga-3","fuga-19",1],"O Senhor me guarde de fazer isso ao meu senhor, o ungido do Senhor.":["vozes-fuga-3","fuga-20",1],"Davi não vai matar o rei. Ele se levanta devagarinho e chega perto de Saul dormindo.":["vozes-fuga-3","fuga-21",1],"Saul sai da caverna sem saber de nada. Davi ficou com a ponta da capa do rei na mão: a prova de que pôde matar Saul e não matou.":["vozes-fuga-3","fuga-22",1],"Lá fora estão Saul, os cavalos e os guerreiros. Davi sai atrás do rei, sem atacar, só para mostrar a capa.":["vozes-fuga-3","fuga-23",1],"Sai da caverna, Davi, e vai até o rei mostrar a prova.":["vozes-fuga-3","fuga-24",1],"Saul voltou a perseguir Davi. De noite, Davi desce ao acampamento com Abisai e encontra Saul dormindo, com a lança fincada na terra junto à cabeça.":["vozes-fuga-4","fuga-25",1],"Deus entregou o seu inimigo nas suas mãos! Deixa eu matá-lo com a própria lança!":["vozes-fuga-4","fuga-26",1],"Não o mates! Quem estendeu a mão contra o ungido do Senhor e ficou inocente?":["vozes-fuga-4","fuga-27",1],"Davi pegou só a lança e a botija de água de Saul e saiu do acampamento. Ninguém viu, ninguém acordou.":["vozes-fuga-4","fuga-28",1],"Agora Davi atravessa para o outro lado e sobe ao monte, bem longe, com a lança do rei na mão.":["vozes-fuga-4","fuga-29",1],"É a segunda prova de que Davi pôde matar o rei e não matou. Sobe ao alto do monte, Davi!":["vozes-fuga-4","fuga-30",1],"Davi cortou só a ponta da capa. Mesmo assim, o coração dele pesou: ele tinha tocado no manto do rei.":["vozes-fuga-3","fuga-31",1],"O Senhor me guarde de levantar a mão contra o meu senhor, o ungido do Senhor.":["vozes-fuga-3","fuga-32",1],"Davi conteve os seus homens e não deixou ninguém ferir Saul. Então Saul se levantou e saiu da caverna.":["vozes-fuga-3","fuga-33",1],"Meu senhor, ó rei! Olha a ponta da tua capa na minha mão: eu cortei a capa, mas não te matei.":["vozes-fuga-3","fuga-34",1],"Saul reconheceu a voz de Davi, levantou a voz e chorou.":["vozes-fuga-3","fuga-35",1],"É você, meu filho Davi? Você é mais justo do que eu: me pagou com bem, e eu te paguei com mal.":["vozes-fuga-3","fuga-36",0.92],"Vive o Senhor: Ele mesmo ferirá Saul, ou chegará o dia da morte dele. O Senhor me guarde de levantar a mão contra o ungido do Senhor.":["vozes-fuga-4","fuga-37",1],"Davi tomou a lança e a botija e eles se foram. Ninguém viu, ninguém soube, ninguém acordou: um sono profundo do Senhor tinha caído sobre todos.":["vozes-fuga-4","fuga-38",1],"Eis aqui a lança do rei! Venha um dos moços buscá-la. O Senhor pague a cada um a sua justiça e a sua lealdade.":["vozes-fuga-4","fuga-39",1],"Saul reconheceu a voz de Davi e entendeu: Davi tinha poupado a vida dele outra vez.":["vozes-fuga-4","fuga-40",1],"Pequei! Volta, meu filho Davi, não te farei mais mal. Bendito sejas: farás grandes coisas e prevalecerás.":["vozes-fuga-4","fuga-41",0.92],"Davi espia da sombra da caverna. Saul está dormindo, sem saber que Davi está ali no fundo. Os homens de Davi sussurram: Hoje Deus entregou o seu inimigo nas suas mãos!":["vozes-fuga-3","evento-bisbilhotar",1],"Saul acorda! Ele puxa a espada, luta com Davi e o mata. Não foi assim que aconteceu na Palavra: Davi não levantou a mão contra o ungido do Senhor.":["vozes-fuga-3","evento-luta-saul",1],"Davi se levanta devagarinho e corta só a ponta da capa de Saul.":["vozes-fuga-3","evento-cortar-capa",1],"Davi segura Abisai: Não o mates. porque quem estendeu a mão contra o ungido do Senhor e ficou inocente?":["vozes-fuga-4","evento-impedir-abisai",1],"Davi pega a lança fincada na terra e a botija de água que estavam junto à cabeça de Saul. e ninguém acorda.":["vozes-fuga-4","evento-pegar-lanca",1]};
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
  prepararVozes();
  // texto limpo para a voz: sem aspas/emoji/referencia, travessao vira
  // pausa curta. A fala vai INTEIRA numa utterance so (quebrar em
  // pedacinhos fazia a voz parar e recomecar, bem robotica).
  var limpo=String(texto)
   .replace(/\s*\([^)]*\)\s*$/,'')
   .replace(/["“”«»]/g,'')
   .replace(/\.\.\./g,'. ')
   .replace(/\s*[\u2014\u2013]\s*/g,', ')
   .replace(/;/g,'.')
   .replace(/\s+/g,' ').trim();
  if(!limpo) return;
  var meuToken=++vozTokenCutscene;
  vozAtivaCutscene=true;
  window.speechSynthesis.cancel();
  setTimeout(function(){
   if(meuToken!==vozTokenCutscene) return; // avancou/pulou: nao fala
   try{
    if(window.speechSynthesis.paused) window.speechSynthesis.resume();
    var u=new SpeechSynthesisUtterance(limpo);
    u.lang='pt-BR'; u.volume=1;
    // ritmo de conversa (0.88 era lento e arrastado); tom muda so um
    // pouquinho por personagem, sem virar desenho animado
    u.rate=0.9; u.pitch=0.94; // narrador voz suave (matriz)
    if(quem==='SAUL'){ u.rate=0.93; u.pitch=0.88; }
    else if(quem==='DAVI'){ u.pitch=0.96; }
    else if(quem==='MICAL'||quem==='JÔNATAS'){ u.pitch=1.06; }
    var voz=melhorVozPtBr();
    if(voz) u.voice=voz;
    u.onend=u.onerror=function(){
     if(meuToken===vozTokenCutscene) vozAtivaCutscene=false;
    };
    window.speechSynthesis.speak(u);
   }catch(e){ if(meuToken===vozTokenCutscene) vozAtivaCutscene=false; }
  },60);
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
function removerAtorCutscene(){
 if(E&&E.atorCutscene){
  if(E.grupoCena) E.grupoCena.remove(E.atorCutscene);
  disporObjeto(E.atorCutscene);
  E.atorCutscene=null;
 }
}
// Quem fala aparece na cena, ao lado de Davi e inteiro no quadro —
// antes a cutscene falava de Saul/Mical/Jonatas com Davi sozinho no
// comeco do caminho e o personagem a 50 metros, fora da camera
// (e as vezes atras de arvore). O ator e so da cutscene: some ao
// terminar, e o personagem de verdade continua no objetivo da fase.
function montarAtorCutscene(){
 removerAtorCutscene();
 if(!E||E.jogoId!=='davi'||!E.grupoCena) return;
 var fase=E.jogo.fases[E.fase];
 var nome=null,tunica='#6b2d5b',coroa=false,dormindo=false;
 if(fase.npc){ nome=fase.npc[0]; tunica=fase.npc[1]; coroa=!!fase.npc[2]; dormindo=!!fase.dormindo; }
 else if(E.fase===5){ nome='Saul'; coroa=true; } // Saul entra na caverna
 else return; // Adulao: os 400 ja estao atras de Davi
 var ator=criarPessoa({tunica:tunica,coroa:coroa,
  lanca:nome==='Saul'&&!dormindo,
  espada:nome==='Saul',espadaVisivel:nome==='Saul'&&!dormindo});
 var grupo=new THREE.Group();
 grupo.add(ator.grupo);
 var rotulo=textoSprite(nome);
 rotulo.position.set(0,dormindo?1.7:2.75,0);
 grupo.add(rotulo);
 // a direita de Davi, um pouco a frente, de frente para a camera
 grupo.position.set(E.x+2.7,0,E.z+2.3);
 if(dormindo){
  ator.grupo.rotation.set(-Math.PI/2,0,0.5);
  ator.grupo.position.y=0.42;
 }else ator.grupo.rotation.y=2.55;
 E.grupoCena.add(grupo);
 E.atorCutscene=grupo;
}
function iniciarCutscene(dados,aoTerminar,origem){
 E.cutscene={dados:dados,indice:0,tempo:0,estado:'fala',
  aoTerminar:aoTerminar,repeticoes:0,origem:origem||'fuga'};
 definirModo('cutscene');
 if(E.cutscene.origem==='fuga') montarAtorCutscene();
 mostrarPassoCutscene();
}
function mostrarPassoCutscene(){
 var c=E.cutscene;
 if(!c) return;
 c.tempo=0;
 var area=document.getElementById('jd-qte-area');
 var continuar=document.getElementById('jd-cut-continuar');
 if(c.indice<c.dados.passos.length){
  c.estado='fala';
  var passo=c.dados.passos[c.indice];
  var quem=document.getElementById('jd-cut-quem');
  var texto=document.getElementById('jd-cut-texto');
  var ref=document.getElementById('jd-cut-ref');
  if(quem) quem.textContent=passo.quem;
  if(texto){ texto.textContent=passo.texto; texto.scrollTop=0; }
  if(ref) ref.textContent='Está escrito em '+passo.ref;
  if(area) area.style.display='none';
  if(continuar) continuar.style.display='';
  falarCutscene(passo.texto,passo.quem);
 }else if(!c.dados.acao){
  terminarCutscene(false);
 }else{
  // momento do botao: balao some, botao grande entra em "Prepare-se"
  c.estado='preparo';
  var balao=document.querySelector('.jd-cut-balao');
  if(balao) balao.style.display='none';
  if(area) area.style.display='flex';
  if(continuar) continuar.style.display='none';
  pararVozCutscene();
  atualizarBotaoCutscene();
 }
}
function atualizarBotaoCutscene(){
 var c=E&&E.cutscene;
 if(!c||!c.dados.acao) return;
 var acao=c.dados.acao;
 var botao=document.getElementById('jd-qte');
 var anel=document.getElementById('jd-qte-anel');
 var feedback=document.getElementById('jd-qte-feedback');
 var emoji=document.getElementById('jd-qte-emoji');
 var rotulo=document.getElementById('jd-qte-rotulo');
 if(emoji) emoji.textContent=acao.emoji;
 if(rotulo) rotulo.textContent=acao.rotulo;
 if(botao) botao.className='jd-qte '+c.estado;
 if(feedback){
  feedback.textContent=
   c.estado==='preparo'?'Prepare-se... espera o AGORA!':
   c.estado==='agora'?'AGORA! Aperta o botão!':
   c.estado==='sucesso'?acao.sucesso:
   c.estado==='falha'?(c.motivoFalha||'Tenta de novo!'):'';
 }
 if(anel){
  var pct=100;
  if(c.estado==='agora') pct=Math.max(0,100*(1-c.tempo/QTE_JANELA));
  else if(c.estado==='preparo') pct=100*(c.tempo/QTE_PREPARO);
  else if(c.estado==='falha') pct=0;
  anel.style.setProperty('--jd-anel',pct.toFixed(1));
 }
}
function avancarCutscene(){
 var c=E&&E.cutscene;
 if(!c) return;
 var agora=Date.now();
 if(c.estado==='fala'&&agora-(c.ultimoAvanco||0)<350) return;
 c.ultimoAvanco=agora;
 if(c.estado==='fala'){
  pararVozCutscene();
  c.indice++;
  mostrarPassoCutscene();
 }else apertarBotaoCutscene();
}
function apertarBotaoCutscene(){
 var c=E&&E.cutscene;
 if(!c||!c.dados.acao) return;
 if(c.estado==='agora'){
  c.estado='sucesso'; c.tempo=0;
  E.cutAnim={anim:c.dados.acao.anim,tempo:0,dur:QTE_SUCESSO};
  if(c.dados.acao.anim==='correr') E.passo=0;
  atualizarBotaoCutscene();
 }else if(c.estado==='preparo'){
  falharMomentoCutscene('Cedo demais! Espera aparecer o AGORA! 😄');
 }
 // sucesso/falha: apertar nao faz nada, o momento se resolve sozinho
}
function falharMomentoCutscene(motivo){
 var c=E.cutscene;
 c.estado='falha'; c.tempo=0; c.motivoFalha=motivo; c.repeticoes++;
 atualizarBotaoCutscene();
}
function atualizarCutscene(dt){
 var c=E.cutscene;
 if(!c) return;
 c.tempo+=dt;
 if(E.cutAnim){
  E.cutAnim.tempo+=dt;
  if(c.dados.acao&&c.dados.acao.anim==='correr') E.passo+=dt*16;
 }
 if(c.estado==='preparo'){
  atualizarBotaoCutscene();
  if(c.tempo>=QTE_PREPARO){ c.estado='agora'; c.tempo=0; atualizarBotaoCutscene(); }
 }else if(c.estado==='agora'){
  atualizarBotaoCutscene();
  if(c.tempo>=QTE_JANELA)
   falharMomentoCutscene('Tarde demais! De novo — sem perder nada. 🙏');
 }else if(c.estado==='falha'){
  if(c.tempo>=QTE_FALHA){ c.estado='preparo'; c.tempo=0; atualizarBotaoCutscene(); }
 }else if(c.estado==='sucesso'){
  if(c.tempo>=QTE_SUCESSO) terminarCutscene(false);
 }
}
function terminarCutscene(pulou){
 var c=E&&E.cutscene;
 if(!c) return;
 E.cutscene=null; E.cutAnim=null;
 removerAtorCutscene();
 pararVozCutscene();
 var balao=document.querySelector('.jd-cut-balao');
 if(balao) balao.style.display='';
 var area=document.getElementById('jd-qte-area');
 if(area) area.style.display='none';
 if(c.aoTerminar) c.aoTerminar();
}


// ===== Cenas jogaveis: capa, mostrar a capa, lanca e botija, de longe =====
// Fases 7-10 do Fugindo de Saul nao terminam na bandeira: Davi anda ate
// o rei e os botoes aparecem na hora certa (contextuais, como o David
// pede). Errar a capa: Saul acorda, puxa a espada e mata Davi — tenta
// de novo SEM perder progresso (nada e salvo no erro).
function faseEspecialSaul(){
 return !!(E&&E.jogoId==='davi'&&E.fase>=6&&E.fase<=9);
}
function distanciaAteSaul(){
 var saulZ=E.fase===9?55.5:53;
 return Math.hypot(E.x-2.3,E.z-saulZ);
}
function pertoDoObjetivoEspecial(){
 if(!faseEspecialSaul()) return false;
 if(E.fase===9) return Math.hypot(E.x,E.z-52)<=6; // alto do monte, perto da bandeira
 return distanciaAteSaul()<=3.1;
}
function esconderBotoesEspeciais(){
 var esp=document.getElementById('jd-especial');
 if(esp){ esp.style.display='none'; esp.innerHTML=''; esp.dataset.chave=''; }
}
function podeBisbilhotar(){
 // Na caverna (fase 7 do Fugindo), de longe o bastante pra Saul nao
 // acordar e perto o bastante pra espiar: botao so na hora certa.
 return !!(E&&E.jogoId==='davi'&&E.fase===6&&E.modo==='jogando'&&
  distanciaAteSaul()>3.6&&distanciaAteSaul()<=15);
}
function bisbilhotar(){
 if(!podeBisbilhotar()) return;
 esconderBotoesEspeciais();
 iniciarEventoEspecial('bisbilhotar',
  '👀 Davi espia da sombra da caverna... Saul está dormindo, sem '+
  'saber que Davi está ali no fundo. Os homens de Davi sussurram: '+
  '“Hoje Deus entregou o seu inimigo nas suas mãos!” (1 Samuel 24:3-4)',
  3.6,function(){ definirModo('jogando'); });
}
function atualizarBotoesEspeciais(){
 var esp=document.getElementById('jd-especial');
 if(!esp) return;
 var botoes=[], chave='';
 if(E.modo==='jogando'&&pertoDoObjetivoEspecial()){
  chave='fase'+E.fase;
 }else if(E.modo==='jogando'&&eggPerto()){
  var item=eggPerto();
  chave='egg-'+item.egg.id;
  botoes=[{texto:'🥚 Pegar: '+item.egg.emoji+' '+item.egg.nome,classe:'acao',
   fn:function(){ pegarEgg(item); }}];
 }else if(podeBisbilhotar()){
  chave='bisbilhotar';
  botoes=[{texto:'👀 Bisbilhotar',classe:'acao',fn:bisbilhotar}];
 }else{
  if(esp.style.display!=='none') esconderBotoesEspeciais();
  return;
 }
 if(esp.dataset.chave===chave&&esp.style.display==='flex') return;
 esp.dataset.chave=chave;
 esp.innerHTML='';
 if(!botoes.length){
 if(E.fase===6) botoes=[
  {texto:'✂️ Arrancar um pedaço da capa',classe:'certo',
   fn:function(){ escolherCapa(true); }},
  {texto:'⚔️ Tentar matar Saul',classe:'errado',
   fn:function(){ escolherCapa(false); }}];
 else if(E.fase===7) botoes=[
  {texto:'🧥 Mostrar a ponta da capa ao rei',classe:'acao',
   fn:mostrarCapaAoRei}];
 else if(E.fase===8) botoes=[
  {texto:'🏺 Pegar a lança e a botija',classe:'certo',
   fn:function(){ escolherLanca(true); }},
  {texto:'⚔️ Deixar Abisai matar Saul',classe:'errado',
   fn:function(){ escolherLanca(false); }}];
 else botoes=[
  {texto:'📣 Mostrar a lança de longe',classe:'acao',
   fn:mostrarLancaDeLonge}];
 }
 botoes.forEach(function(b){
  var btn=el('button',b.classe,b.texto);
  btn.type='button';
  btn.addEventListener('pointerdown',function(e){
   e.preventDefault(); b.fn();
  });
  esp.appendChild(btn);
 });
 esp.style.display='flex';
}
// Avanca o progresso igual ao responder() (1 tentativa + faseMaxima),
// mas sem painel de resultado: a cena continua na proxima fase.
function avancarProgressoEspecial(){
 if(E.progressoEspecialNestaFase) return obterProgresso();
 E.progressoEspecialNestaFase=true;
 var p=obterProgresso();
 p.tentativas=(p.tentativas||0)+1;
 E.ultimoGanhoPonto=1; // ganhar de novo conta de novo
 p.faseMaxima=Math.max(p.faseMaxima||0,E.fase+1);
 p.pontos=(p.pontos||0)+1;
 salvarProgresso(p);
 marcarFaseCompletaSnapshot();
 return p;
}
function opcaoCertaDaFase(){
 var opcoes=E.jogo.fases[E.fase].opcoes;
 for(var i=0;i<opcoes.length;i++) if(opcoes[i].certa) return opcoes[i];
 return opcoes[0];
}
function iniciarEventoEspecial(tipo,legenda,dur,aoTerminar){
 esconderBotoesEspeciais();
 E.andando=false;
 // a legenda (e a voz) nunca sao cortadas no meio: o evento dura
 // pelo menos o tempo de ler/ouvir o texto; tocar na legenda pula
 var duracao=Math.max(dur,Math.min(7.5,1.2+legenda.length/16));
 E.eventoEspecial={tipo:tipo,tempo:0,dur:duracao,aoTerminar:aoTerminar};
 var caixa=document.getElementById('jd-legenda-evento');
 if(caixa){ caixa.textContent=legenda; caixa.scrollTop=0; }
 definirModo('evento');
 falarCutscene(legenda,'NARRADOR');
}
function atualizarEventoEspecial(dt){
 var ev=E.eventoEspecial;
 if(!ev) return;
 ev.tempo+=dt;
 if(ev.tempo>=ev.dur){
  var fim=ev.aoTerminar;
  E.eventoEspecial=null;
  if(fim) fim();
 }
}
function animarEventoEspecial(){
 var ev=E.eventoEspecial;
 if(!ev||!E.davi) return;
 var t=ev.tempo, onda=Math.sin(clamp(t/ev.dur,0,1)*Math.PI);
 if(ev.tipo==='cortar-capa'||ev.tipo==='pegar-lanca'){
  E.davi.grupo.scale.y=0.92*(1-onda*0.3);
  E.davi.grupo.rotation.x=onda*0.45;
  E.davi.bracoD.rotation.x=-onda*1.5;
 }else if(ev.tipo==='impedir-abisai'){
  E.davi.bracoE.rotation.z=onda*2.4;
  E.davi.bracoD.rotation.z=-onda*2.4;
 }else if(ev.tipo==='luta-saul'&&E.npcFase){
  var saul=E.npcFase;
  // Saul acorda e se levanta puxando a espada
  var levanta=clamp(t/0.8,0,1);
  saul.grupo.rotation.set(-Math.PI/2*(1-levanta),0,0.5*(1-levanta));
  saul.grupo.position.y=0.42*(1-levanta);
  saul.grupo.position.x=2.3-levanta*0.7;
  if(saul.espada) saul.espada.visible=t>0.45;
  if(t>0.8){
   var golpe=clamp((t-0.8)/0.7,0,1);
   saul.bracoD.rotation.x=-2.4*Math.sin(golpe*Math.PI);
   saul.grupo.position.x=1.6-golpe*0.55;
   saul.grupo.rotation.y=Math.PI+golpe*0.4;
  }
  // Davi cai com o golpe
  if(t>1.45){
   var queda=clamp((t-1.45)/0.6,0,1);
   E.davi.grupo.rotation.x=-queda*Math.PI/2;
   E.davi.grupo.position.y=queda*0.32;
  }
 }
}
function painelTentarDeNovo(titulo,texto){
 mostrarPainelSimples(titulo,texto,[
  {texto:'Tentar de novo',classe:'jd-azul',fn:function(){
    E.pularIntro=true;
    montarFase(E.fase);
   }},
  botaoAviso(function(){ painelTentarDeNovo(titulo,texto); }),
  {texto:'Sair do jogo',classe:'jd-preto',fn:function(){ fecharInterno(true); }}
 ]);
}
function escolherCapa(certa){
 if(E.modo!=='jogando') return;
 if(!certa){
  iniciarEventoEspecial('luta-saul',
   'Saul acorda! Ele puxa a espada, luta com Davi e o mata... '+
   'Não foi assim que aconteceu na Palavra: Davi não levantou a mão '+
   'contra o ungido do Senhor. (1 Samuel 24:6)',3.0,function(){
    painelTentarDeNovo('Saul matou Davi ⚔️',
     'Se Davi tentasse matar Saul, o rei acordava e lutava com ele. '+
     'Na Bíblia, Davi escolheu não se vingar. Tente de novo — '+
     'seu progresso não se perdeu. 🙏');
   });
  return;
 }
 iniciarEventoEspecial('cortar-capa',
  'Davi se levanta devagarinho e corta só a ponta da capa de Saul...',
  1.7,function(){
   iniciarCutscene({passos:[
    {quem:'NARRADOR',texto:'Davi cortou só a ponta da capa. Mesmo assim, o coração dele pesou: ele tinha tocado no manto do rei.',ref:'1 Samuel 24:5'},
    {quem:'DAVI',texto:'“O Senhor me guarde de levantar a mão contra o meu senhor, o ungido do Senhor.”',ref:'1 Samuel 24:6'},
    {quem:'NARRADOR',texto:'Davi conteve os seus homens e não deixou ninguém ferir Saul. Então Saul se levantou e saiu da caverna.',ref:'1 Samuel 24:7-8'}]},
    function(){
     avancarProgressoEspecial();
     montarFase(7); // teletransporte: Davi sai da caverna, rei la fora
    },'capa-cortada');
  });
}
function mostrarCapaAoRei(){
 if(E.modo!=='jogando') return;
 esconderBotoesEspeciais();
 E.andando=false;
 E.davi.bracoD.rotation.z=-2.6;
 iniciarCutscene({passos:[
  {quem:'DAVI',texto:'“Meu senhor, ó rei! Olha a ponta da tua capa na minha mão: eu cortei a capa, mas não te matei.”',ref:'1 Samuel 24:8-11'},
  {quem:'NARRADOR',texto:'Saul reconheceu a voz de Davi, levantou a voz e chorou.',ref:'1 Samuel 24:16'},
  {quem:'SAUL',texto:'“É você, meu filho Davi? Você é mais justo do que eu: me pagou com bem, e eu te paguei com mal.”',ref:'1 Samuel 24:16-17'}]},
  function(){ responder(opcaoCertaDaFase()); },'mostrar-capa');
}
function escolherLanca(certa){
 if(E.modo!=='jogando') return;
 if(!certa){
  iniciarEventoEspecial('impedir-abisai',
   'Davi segura Abisai: "Não o mates; porque quem estendeu a mão '+
   'contra o ungido do Senhor e ficou inocente?" (1 Samuel 26:9)',
   2.6,function(){
    painelTentarDeNovo('Davi não deixou ⚔️',
     'Abisai queria matar Saul dormindo, mas Davi não deixou: '+
     'o julgamento fica com Deus. Tente de novo — seu progresso '+
     'não se perdeu. 🙏');
   });
  return;
 }
 // ordem da Palavra: Davi impede Abisai falando, e so depois pega
 // a lanca e a botija e sai sem acordar ninguem
 iniciarCutscene({passos:[
  {quem:'DAVI',texto:'“Vive o Senhor: Ele mesmo ferirá Saul, ou chegará o dia da morte dele. O Senhor me guarde de levantar a mão contra o ungido do Senhor.”',ref:'1 Samuel 26:10-11'}]},
  function(){
   if(E.objetosFase.lancaBotija) E.objetosFase.lancaBotija.visible=false;
   iniciarEventoEspecial('pegar-lanca',
    'Davi pega a lança fincada na terra e a botija de água que '+
    'estavam junto à cabeça de Saul... e ninguém acorda.',
    1.7,function(){
     iniciarCutscene({passos:[
      {quem:'NARRADOR',texto:'Davi tomou a lança e a botija e eles se foram. Ninguém viu, ninguém soube, ninguém acordou: um sono profundo do Senhor tinha caído sobre todos.',ref:'1 Samuel 26:12'}]},
      function(){
       avancarProgressoEspecial();
       montarFase(9); // teletransporte: alto do monte, mostrar de longe
      },'lanca-pegada');
    });
  },'impedir-abisai');
}
function mostrarLancaDeLonge(){
 if(E.modo!=='jogando') return;
 esconderBotoesEspeciais();
 E.andando=false;
 iniciarCutscene({passos:[
  {quem:'DAVI',texto:'“Eis aqui a lança do rei! Venha um dos moços buscá-la. O Senhor pague a cada um a sua justiça e a sua lealdade.”',ref:'1 Samuel 26:22-23'},
  {quem:'NARRADOR',texto:'Saul reconheceu a voz de Davi e entendeu: Davi tinha poupado a vida dele outra vez.',ref:'1 Samuel 26:17-21'},
  {quem:'SAUL',texto:'“Pequei! Volta, meu filho Davi, não te farei mais mal. Bendito sejas: farás grandes coisas e prevalecerás.”',ref:'1 Samuel 26:21-25'}]},
  function(){ responder(opcaoCertaDaFase()); },'mostrar-lanca');
}

// ===== Paineis (intro, escolha, resultado, final, pausa, aviso, erro) =====
function caixaPainel(){
 E.painel.innerHTML='';
 var caixa=el('div','jd-caixa');
 E.painel.appendChild(caixa);
 return caixa;
}
function linhaBotoes(caixa,botoes){
 var linha=el('div','jd-linha-botoes');
 botoes.forEach(function(b){
  var btn=el('button',b.classe||'jd-azul',b.texto);
  btn.type='button';
  btn.onclick=b.fn;
  linha.appendChild(btn);
 });
 caixa.appendChild(linha);
 return linha;
}
function botaoAviso(voltarFn){
 return {texto:'Avise o criador',classe:'jd-vermelho',
  fn:function(){ abrirAvisoCriador(voltarFn); }};
}
function mostrarPainelSimples(titulo,texto,botoes){
 definirModo('painel');
 var caixa=caixaPainel();
 caixa.appendChild(el('h3','',titulo));
 caixa.appendChild(el('p','jd-historia',texto));
 if(botoes&&botoes.length) linhaBotoes(caixa,botoes);
}
function mostrarErro(titulo,texto){
 mostrarPainelSimples(titulo,texto,
  [{texto:'Voltar',classe:'jd-azul',fn:function(){ fecharInterno(true); }}]);
}
function mostrarIntro(){
 var fase=E.jogo.fases[E.fase];
 definirModo('intro');
 var caixa=caixaPainel();
 // Fase apresenta 1x na frente (David): nome + texto biblico + Continuar.
 caixa.appendChild(el('h3','',fase.titulo));
 caixa.appendChild(el('p','jd-historia',fase.historia));
 caixa.appendChild(el('p','jd-ref','Está escrito em '+fase.ref));
 if(E.jogoId==='escolhe') falarCutscene(fase.historia,'NARRADOR');
 linhaBotoes(caixa,[
  {texto:'Continuar',classe:'jd-azul',fn:function(){
    pararVozCutscene(); definirModo('jogando'); }}
 ]);
}
function mostrarEscolha(){
 var fase=E.jogo.fases[E.fase];
 definirModo('escolha');
 E.andando=false;
 var caixa=caixaPainel();
 caixa.appendChild(el('p','jd-pergunta',fase.pergunta));
 var lista=el('div','jd-opcoes');
 embaralhar(fase.opcoes).forEach(function(op){
  var b=el('button','',op.texto);
  b.type='button';
  b.onclick=function(){ responder(op); };
  lista.appendChild(b);
 });
 caixa.appendChild(lista);
 linhaBotoes(caixa,[botaoAviso(mostrarEscolha)]);
}
function responder(op){
 if(E.respondidoNestaFase) return; // passar uma vez so
 E.respondidoNestaFase=true;
 // Mesma regra de progresso da versao anterior (responderJogoBiblico):
 // toda escolha conta 1 tentativa; acertar avanca faseMaxima (ultima fase
 // soma concluiu e faseMaxima fica na ultima); errar so soma a tentativa.
 var jogo=E.jogo, fase=jogo.fases[E.fase];
 var p=obterProgresso();
 p.tentativas=(p.tentativas||0)+1;
 var ultima=E.fase>=jogo.fases.length-1;
 E.ultimoGanhoPonto=0;
 if(op.certa){
  E.ultimoGanhoPonto=1; // ganhar de novo conta de novo
  if(ultima){ p.concluiu=(p.concluiu||0)+1; p.faseMaxima=jogo.fases.length-1; }
  else p.faseMaxima=Math.max(p.faseMaxima||0,E.fase+1);
  p.pontos=(p.pontos||0)+1;
 }
 salvarProgresso(p);
 if(op.certa) marcarFaseCompletaSnapshot();
 definirModo('resultado');
 var caixa=caixaPainel();
 var msg=el('p','jd-resultado '+(op.certa?'certo':'errado'),
  (op.certa?'Você passou de fase! ':'Não foi assim... ')+op.consequencia+
  (op.certa?' +1 ponto · ⭐ '+p.pontos+' pontos':''));
 caixa.appendChild(msg);
 var versoBox=el('div','jd-verso');
 versoBox.appendChild(el('p','ref','Está escrito em '+fase.ref));
 var corpo=el('div','','Carregando o versículo…');
 versoBox.appendChild(corpo);
 caixa.appendChild(versoBox);
 mostrarVersiculo(fase.ref,corpo);
 var botoes=[];
 if(op.certa){
  var faseAtualResponder=E.fase;
  botoes.push({texto:ultima?'Ver o final':'Próxima fase',classe:'jd-azul',
   fn:function(){
    if(E.fase!==faseAtualResponder) return; // clique duplo nao repete
    if(ultima) mostrarFinal(p);
    else montarFase(faseAtualResponder+1);
   }});
 }else{
  botoes.push({texto:'Tentar de novo',classe:'jd-azul',
   fn:function(){ montarFase(E.fase); }});
 }
 botoes.push(botaoAviso(function(){ responderDeNovo(op,p); }));
 linhaBotoes(caixa,botoes);
 if(op.certa&&ultima&&E.callbacks.aoConcluir){
  try{ E.callbacks.aoConcluir(E.jogoId,p); }catch(e){}
 }
}
// Voltar do "Avise o criador" para o resultado SEM contar tentativa de novo.
function responderDeNovo(op,p){
 var fase=E.jogo.fases[E.fase];
 var ultima=E.fase>=E.jogo.fases.length-1;
 definirModo('resultado');
 var caixa=caixaPainel();
 caixa.appendChild(el('p','jd-resultado '+(op.certa?'certo':'errado'),
  (op.certa?'Você passou de fase! ':'Não foi assim... ')+op.consequencia));
 var versoBox=el('div','jd-verso');
 versoBox.appendChild(el('p','ref','Está escrito em '+fase.ref));
 var corpo=el('div','','Carregando o versículo…');
 versoBox.appendChild(corpo);
 caixa.appendChild(versoBox);
 mostrarVersiculo(fase.ref,corpo);
 var botoes=[];
 if(op.certa){
  var faseAtualResponder=E.fase;
  botoes.push({texto:ultima?'Ver o final':'Próxima fase',classe:'jd-azul',
   fn:function(){
    if(E.fase!==faseAtualResponder) return;
    if(ultima) mostrarFinal(p); else montarFase(faseAtualResponder+1);
   }});
 }else{
  botoes.push({texto:'Tentar de novo',classe:'jd-azul',
   fn:function(){ montarFase(E.fase); }});
 }
 botoes.push(botaoAviso(function(){ responderDeNovo(op,p); }));
 linhaBotoes(caixa,botoes);
}
function mostrarFinal(p){
 p=p||obterProgresso();
 limparSnapshotSeDesteJogo(); // jogo completo: nada para continuar
 definirModo('final');
 var caixa=caixaPainel();
 caixa.appendChild(el('h3','',E.jogo.finalTitulo));
 caixa.appendChild(el('p','jd-historia',E.jogo.finalTexto));
 var versoBox=el('div','jd-verso');
 versoBox.appendChild(el('p','ref','Está escrito em '+E.jogo.finalRef));
 var corpo=el('div','','Carregando o versículo…');
 versoBox.appendChild(corpo);
 caixa.appendChild(versoBox);
 mostrarVersiculo(E.jogo.finalRef,corpo);
 caixa.appendChild(el('p','jd-ref',
  'Progresso salvo no seu perfil: '+(p.concluiu||1)+' vitória(s) · ⭐ '+
  (p.pontos||0)+' pontos · '+(p.tentativas||0)+' escolhas feitas.'));
 linhaBotoes(caixa,[
  {texto:'Jogar de novo',classe:'jd-azul',fn:function(){ montarFase(0); }},
  botaoAviso(function(){ mostrarFinal(p); }),
  {texto:'Voltar aos jogos',classe:'jd-preto',fn:function(){ fecharInterno(true); }}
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
 var fase=E.jogo.fases[E.fase];
 definirModo('pausa');
 var caixa=caixaPainel();
 caixa.appendChild(el('h3','',voltou?'Você voltou! ⏸':'Pausado'));
 caixa.appendChild(el('p','jd-ref',fase.titulo+' · '+fase.ref));
 if(voltou) caixa.appendChild(el('p','jd-historia',
  'Continuando exatamente de onde você parou. '+
  'Toque em Continuar quando estiver pronto.'));
 caixa.appendChild(botaoNarrador());
 var salvo=el('p','jd-ref','');
 linhaBotoes(caixa,[
  {texto:'Continuar',classe:'jd-azul',fn:continuarDoPause},
  {texto:'Salvar',classe:'jd-amarelo',fn:function(){
    salvarProgresso(obterProgresso());
    salvarSnapshot();
    salvo.textContent='Progresso guardado ✓';
   }},
  botaoAviso(abrirPause),
  {texto:'Sair do jogo',classe:'jd-preto',fn:function(){ fecharInterno(true); }}
 ]);
 linhaBotoes(caixa,[botaoLouvorPause('jd-azul',function(){ abrirPause(voltou); })]);
 caixa.appendChild(salvo);
}
// Mesmo padrao do abrirAvisoCriador/enviarAvisoCriador do jogo-jesus.js.
function abrirAvisoCriador(voltarFn){
 var fase=E.jogo.fases[E.fase];
 definirModo('aviso');
 var caixa=caixaPainel();
 caixa.appendChild(el('h3','','Avise o criador'));
 caixa.appendChild(el('p','jd-ref',
  'Fase: '+E.jogo.titulo+' — '+fase.titulo+' ('+fase.ref+')'));
 caixa.appendChild(el('p','',
  'Encontrou um problema nesta fase? Escreva aqui que o criador do jogo recebe.'));
 var texto=document.createElement('textarea');
 texto.id='jd-aviso-texto'; texto.rows=4;
 texto.placeholder='Digite o problema aqui...';
 caixa.appendChild(texto);
 var linha=el('div','jd-linha-botoes');
 var enviar=el('button','jd-vermelho','Enviar aviso'); enviar.type='button';
 enviar.onclick=function(){
  var msg=texto.value.trim();
  if(!msg){ texto.focus(); return; }
  enviar.disabled=true; enviar.textContent='Enviando...';
  enviarAvisoCriador(msg,function(ok){
   mostrarPainelSimples(ok?'Aviso enviado ✓':'Aviso guardado',
    ok?'Obrigado! O criador vai ver o problema nesta fase.'
      :'Sem conexão com o banco agora: o aviso ficou guardado neste aparelho e sobe depois.',
    [{texto:'Continuar',classe:'jd-azul',fn:voltarFn}]);
  });
 };
 var voltar=el('button','jd-azul','Voltar'); voltar.type='button';
 voltar.onclick=voltarFn;
 linha.append(enviar,voltar);
 caixa.appendChild(linha);
 try{ texto.focus(); }catch(e){}
}
function enviarAvisoCriador(msg,cb){
 var fase=E.jogo.fases[E.fase];
 var info={jogoId:E.jogoId,jogoTitulo:E.jogo.titulo,faseIndice:E.fase,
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
 var registro={fase:E.jogo.titulo+' — '+fase.titulo,referencia:fase.ref,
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
 esconderBotoesEspeciais();
 var sessao=E;
 E=null;
 sessao.rodando=false;
 pararVozCutscene(); liberarVozesGravadas(null);
 cancelAnimationFrame(sessao.raf);
 clearTimeout(sessao.timerHud);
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

window.iniciarJogoDavi3D=iniciarJogoDavi3D;
window.fecharJogoDavi3D=function(){ fecharInterno(false); };
window.JOGO_DAVI_DADOS={jogos:JOGOS_BIBLICOS_DAVI,
 cutscenesFuga:CUTSCENES_FUGA,
 iniciar:iniciarJogoDavi3D,
 fechar:function(){ fecharInterno(false); },
 estado:function(){ return E; },
 pedras:PEDRAS_JOGO, eggs:EGGS_DAVI, limiteX:limiteXAtual,
 acoesEspeciais:{atualizarBotoes:atualizarBotoesEspeciais,
  escolherCapa:escolherCapa,escolherLanca:escolherLanca,
  mostrarCapa:mostrarCapaAoRei,mostrarLanca:mostrarLancaDeLonge,
  perto:pertoDoObjetivoEspecial}};
})();
