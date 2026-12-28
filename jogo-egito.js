// ===== Fugindo do Egito (2D leve, canvas, estilo Mario) =====
// Jogo ditado pelo David (2026-12-26/27): Moisés anda, pula buraco
// e espinhos, quebra tijolinhos, ouve a narração durante a fase e
// vive a história de Êxodo até o Mar Vermelho. Sem biblioteca e sem
// imagem pesada: tudo desenhado no canvas, leve no A12 (DPR 1).
//
// API (quem chama é o index.html, igual aos outros jogos):
//   window.iniciarJogoEgito(container, callbacks)
//     callbacks: faseInicial, restaurarEstado, obterProgresso(id),
//       salvarProgresso(id,p), mostrarVersiculo(ref, elemento),
//       avisarCriador(info), aoSair(), aoConcluir(id, progresso),
//       obterSupabase(), obterUsuario().
//   Retorna {fechar, estado}. window.JOGO_EGITO_DADOS expõe o card.
//   Progresso id 'egito': {faseMaxima, concluiu, tentativas, pontos,
//   pontosV3, eggs[]} — 1 fase = 1 ponto, rejogar conta de novo;
//   easter egg = +3 uma vez (extra definido pelo David).
(function(){
'use strict';

var JOGO_ID='egito';
var TITULO='Fugindo do Egito';
var DESCRICAO='Ande com Moisés estilo Mario: pule buracos e espinhos, quebre tijolinhos, ouça a Bíblia enquanto joga e atravesse o Mar Vermelho.';
var FINAL_TITULO='Parabéns, você completou a fuga do Egito!';
var FINAL_TEXTO='O povo atravessou o mar em seco, e as águas voltaram sobre os egípcios. Israel viu o grande poder do Senhor e creu nele e em Moisés, seu servo.';
var FINAL_REF='Êxodo 14:31';

// Etapas = capítulos; fases ficam dentro da etapa (David).
var ETAPAS=[
 {nome:'Etapa 1 — O chamado',ref:'Êxodo 2–3'},
 {nome:'Etapa 2 — Os sinais de Deus',ref:'Êxodo 4–5'},
 {nome:'Etapa 3 — As dez pragas',ref:'Êxodo 7–12'},
 {nome:'Etapa 4 — A fuga',ref:'Êxodo 12–14'}
];

// objetivo: {x (fração da fase), falante, texto, ref, efeito, acao}
// efeito: 'cesto','palacio','egipcio','cajado','sarça','cobra',
//   'arao','anciao','farao','praga:<nome>','libera','carruagem','mar'
// narracao: [fração, texto] falado durante a fase, sem parar o jogo.
function F(etapa,titulo,ref,cenario,historia,objetivo,extra){
 extra=extra||{};
 return {etapa:etapa,titulo:titulo,ref:ref,cenario:cenario,
  historia:historia,objetivo:objetivo,
  personagem:extra.personagem||'moises',
  cajado:!!extra.cajado,poder:!!extra.poder,
  comprimento:extra.comprimento||11000,
  hostil:!!extra.hostil,seguidores:extra.seguidores||0,
  objetivos:extra.objetivos||[],narracao:extra.narracao||[],
  egg:extra.egg||null};
}
var FASES=[
 // ===== Etapa 1: Moisés sem poder nenhum =====
 F(0,'Fase 1 — O cestinho no rio','Êxodo 2:2-3','rio',
  'Faraó mandou matar os bebês hebreus. A mãe de Moisés escondeu o filho por três meses e, não podendo mais escondê-lo, pôs o menino num cesto e o deixou no rio Nilo, confiando em Deus.',
  'Ande com a mãe de Moisés até a beira do rio.',
  {personagem:'mae',comprimento:10000,egg:{id:'cestinho',x:.62,nome:'Cestinho de Moisés'},
   narracao:[[.02,'O comunicado do Faraó chegou: todo menino hebreu devia morrer. Mas a mãe de Moisés escondeu o filho, porque viu que ele era formoso. Está escrito em Êxodo, capítulo 2.'],
    [.45,'Ela preparou um cesto, vedou com betume e piche, pôs o menino dentro e o levou ao rio. A irmã dele ficou de longe, para saber o que aconteceria.']],
   objetivos:[{x:.97,falante:'Narrador',ref:'Êxodo 2:3',efeito:'cesto',
    texto:'Na beira do rio, a mãe põe o cesto na água e solta. O rio leva Moisés... e Deus guarda cada centímetro do caminho.'}]}),
 F(0,'Fase 2 — Criado no palácio','Êxodo 2:5-10','palacio',
  'A filha do Faraó desceu ao rio, viu o cesto, abriu e teve compaixão do menino que chorava. Moisés foi criado no palácio como filho dela — mas nunca esqueceu o povo dele.',
  'Ande pelo palácio até crescer.',
  {comprimento:10000,
   narracao:[[.02,'A filha do Faraó achou o cesto entre os juncos. Abriu, viu o menino chorando e disse: este é dos filhos dos hebreus.'],
    [.5,'Moisés cresceu no palácio, aprendendo tudo do Egito. Mas o coração dele era do povo de Deus.']],
   objetivos:[{x:.97,falante:'Narrador',ref:'Êxodo 2:10',efeito:'palacio',
    texto:'Moisés já é homem feito. Um dia, ele sai para ver os irmãos hebreus trabalhando debaixo do chicote...'}]}),
 F(0,'Fase 3 — O egípcio e o hebreu','Êxodo 2:11-12','cidade',
  'Moisés viu um egípcio maltratando um hebreu, um dos seus irmãos, e foi defender o irmão. No jogo, ninguém bate em pessoa: o egípcio se assusta e foge. Mas Faraó soube do caso e quis matar Moisés.',
  'Atravesse a cidade e defenda o hebreu: chegue perto, sem bater em ninguém.',
  {comprimento:12000,hostil:true,
   narracao:[[.02,'Pule os buracos e os espinhos, quebre os tijolinhos e siga pela cidade. Moisés está indo ver os irmãos.','Moisés cresceu, saiu aos seus irmãos e viu o trabalho deles. Está escrito em Êxodo, capítulo 2.'],
    [.55,'Ali na frente: um egípcio maltratando um hebreu. Chegue perto para defender o irmão, sem bater em ninguém.','Moisés viu um egípcio ferindo um hebreu, um dos seus irmãos.']],
   objetivos:[{x:.9,falante:'Narrador',ref:'Êxodo 2:12',efeito:'egipcio',
    texto:'Moisés defende o hebreu e o egípcio foge assustado. Mas Faraó soube de tudo e procurou matar Moisés. É hora de fugir!',
    voz:'Moisés defendeu o hebreu, um dos seus irmãos. Faraó soube do caso e procurou matar Moisés, mas ele fugiu para a terra de Midiã.'}]}),
 F(0,'Fase 4 — Fuga para Midiã','Êxodo 2:15','deserto',
  'Moisés fugiu da presença de Faraó e foi morar na terra de Midiã. Sentou-se junto a um poço, longe de casa, longe do palácio — mas não longe de Deus.',
  'Fuja pelo deserto até o poço de Midiã.',
  {comprimento:12000,hostil:true,egg:{id:'arca',x:.5,nome:'Arca de Noé ao fundo'},
   narracao:[[.02,'Moisés foge pelo deserto. Atrás dele, o Egito. Na frente, só areia — e o plano de Deus.'],
    [.55,'Moisés cresceu no palácio, mas o coração dele estava com o povo de Deus.']],
   objetivos:[{x:.97,falante:'Narrador',ref:'Êxodo 2:15',efeito:'cut',
    texto:'Moisés chega a Midiã e senta junto ao poço. Ali ele defende as filhas do sacerdote Jetro e é recebido na casa dele.'}]}),
 F(0,'Fase 5 — Pastor em Midiã','Êxodo 2:21-3:1','campo',
  'Moisés casou com Zípora e virou pastor das ovelhas de Jetro. Um dia, guiando o rebanho para o outro lado do deserto, chegou ao monte Horebe — o monte de Deus.',
  'Ande com as ovelhas até o monte Horebe.',
  {comprimento:11000,
   narracao:[[.02,'Agora Moisés é pastor. É aqui que ele ganha o cajado — e vai andar sempre com ele.','Moisés apascentava o rebanho de Jetro e chegou ao monte de Deus, Horebe.'],
    [.5,'Quarenta anos de deserto ensinaram Moisés a ouvir. Deus estava preparando o libertador.']],
   objetivos:[{x:.35,falante:'Narrador',ref:'Êxodo 3:1',efeito:'cajado',
    texto:'Moisés pega o cajado de pastor. Guarde bem esse cajado: Deus vai usá-lo para libertar um povo inteiro.'},
    {x:.97,falante:'Narrador',ref:'Êxodo 3:1',efeito:'cut',
    texto:'O rebanho chega ao monte Horebe. Ali na frente, algo estranho: uma sarça pegando fogo...'}]}),
 F(0,'Fase 6 — A sarça ardente','Êxodo 3:2-5','sarça',
  'O Anjo do Senhor apareceu a Moisés numa chama de fogo no meio de uma sarça. A sarça ardia, mas não se consumia. Deus chamou: Moisés, Moisés! E ele respondeu: Eis-me aqui.',
  'Ande até a sarça que pega fogo e não queima.',
  {cajado:true,comprimento:10000,egg:{id:'sarça',x:.7,nome:'Sarça ardente'},
   narracao:[[.02,'A sarça está pegando fogo, mas não queima. Moisés se aproxima para ver essa grande visão.'],
    [.55,'Deus chama do meio da sarça: tira as sandálias dos pés, porque o lugar em que estás é terra santa.']],
   objetivos:[{x:.95,falante:'Deus',ref:'Êxodo 3:10',efeito:'sarça',
    texto:'Vem, pois, agora, e eu te enviarei a Faraó, para que tires o meu povo do Egito. Etapa 1 concluída: o pastor virou chamado. O cajado continua na mão — e agora quem manda é Deus.',
    voz:'Vem, pois, agora, e eu te enviarei a Faraó, para que tires do Egito o meu povo, os filhos de Israel.'}]}),
 // ===== Etapa 2: os poderes são de Deus =====
 F(1,'Fase 7 — O cajado vira cobra','Êxodo 4:2-5','caverna',
  'Moisés disse: mas eles não vão crer em mim. Deus perguntou: o que é isso na tua mão? Um cajado. Lança-o no chão — e o cajado virou cobra. Os poderes são de Deus; Moisés só obedece.',
  'Aprenda o sinal: segure o joystick para baixo e aperte Pular.',
  {cajado:true,poder:true,comprimento:10000,
   narracao:[[.02,'Na caverna, Deus ensina o primeiro sinal. Segure o joystick para baixo e aperte Pular: Moisés joga o cajado para frente e ele vira cobra!','Deus perguntou a Moisés: o que é isso na tua mão? Ele respondeu: um cajado.'],
    [.55,'A cobra assusta quem vem atacar Moisés, e o sujeito sai correndo para o outro lado.','Lança o cajado no chão. Ele o lançou, e o cajado se tornou em cobra.']],
   objetivos:[{x:.5,falante:'Deus',ref:'Êxodo 4:3',efeito:'cobra',acao:'cobra',
    texto:'Isso! O cajado virou cobra. Daqui para frente, quando alguém atacar Moisés, aperte Cobra para assustar, sem bater em ninguém.',
    voz:'Lança o cajado no chão. Ele o lançou, e o cajado se tornou em cobra. E Moisés fugiu dela.'},
    {x:.97,falante:'Narrador',ref:'Êxodo 4:6-7',efeito:'cut',
    texto:'Deus mostrou outro sinal: a mão de Moisés ficou leprosa e depois foi curada. E ainda prometeu: a água do rio viraria sangue. Sinais de Deus, não de Moisés.'}]}),
 F(1,'Fase 8 — Volta ao Egito','Êxodo 4:18-23','deserto',
  'Moisés pegou a família, montou no jumento e voltou para o Egito com o cajado de Deus na mão. No caminho, Deus ia falando o que dizer a Faraó: Israel é meu filho primogênito; deixa o meu filho ir.',
  'Atravesse o deserto de volta ao Egito.',
  {cajado:true,poder:true,comprimento:13000,hostil:true,
   narracao:[[.02,'A volta é longa. Enquanto Moisés anda, Deus explica: Faraó vai endurecer o coração, mas o povo vai sair.'],
    [.5,'Se alguém vier atacar, você já sabe: para baixo e Pular, e a cobra assusta o sujeito.','Deus disse: quando voltares ao Egito, faze diante de Faraó os sinais que pus na tua mão.']],
   objetivos:[{x:.97,falante:'Narrador',ref:'Êxodo 4:23',efeito:'cut',
    texto:'O Egito aparece no horizonte. Deus manda dizer a Faraó: deixa o meu povo ir, para que me sirva.'}]}),
 F(1,'Fase 9 — Encontra Arão','Êxodo 4:27-28','cidade',
  'Deus disse a Arão: vai ao encontro de Moisés no deserto. Arão foi, encontrou o irmão no monte de Deus e o beijou. Moisés contou tudo o que Deus tinha falado.',
  'Ande até encontrar Arão.',
  {cajado:true,poder:true,comprimento:11000,
   narracao:[[.02,'Arão, irmão de Moisés, vem ao encontro dele. Deus já tinha preparado o ajudante.']],
   objetivos:[{x:.6,falante:'Narrador',ref:'Êxodo 4:28',efeito:'arao',
    texto:'Moisés conta tudo a Arão: as palavras de Deus e os sinais. Agora Arão segue com ele.'},
    {x:.97,falante:'Narrador',ref:'Êxodo 4:29',efeito:'cut',
    texto:'Os dois chegam ao Egito. Agora é juntar os anciãos de Israel.'}]}),
 F(1,'Fase 10 — Reúne os anciãos','Êxodo 4:29-31','cidade',
  'Moisés e Arão juntaram todos os anciãos dos filhos de Israel. Arão falou as palavras de Deus e Moisés fez os sinais diante do povo. O povo creu e se inclinou em adoração.',
  'Junte os anciãos, um a um, seguindo a mãozinha de Deus.',
  {cajado:true,poder:true,comprimento:12000,
   narracao:[[.02,'Vai juntando os anciãos pelo caminho. A mãozinha de Deus aponta para onde ir.','Moisés e Arão juntaram todos os anciãos dos filhos de Israel, e o povo creu.']],
   objetivos:[{x:.3,falante:'Narrador',ref:'Êxodo 4:29',efeito:'anciao',
    texto:'Primeiro ancião reunido. Continue: tem mais anciãos na frente.',
    voz:'Moisés e Arão juntaram todos os anciãos dos filhos de Israel.'},
    {x:.55,falante:'Narrador',ref:'Êxodo 4:30',efeito:'anciao',
     texto:'Arão fala as palavras que Deus disse a Moisés, e os sinais são feitos diante do povo.'},
    {x:.8,falante:'Narrador',ref:'Êxodo 4:31',efeito:'anciao',
     texto:'O povo creu! Ouvindo que Deus visitava os filhos de Israel, inclinaram-se e adoraram.'},
    {x:.97,falante:'Narrador',ref:'Êxodo 5:1',efeito:'cut',
     texto:'Todos reunidos. Agora Moisés e Arão vão ao castelo do Faraó.'}]}),
 F(1,'Fase 11 — Porta do castelo','Êxodo 5:1','cidade',
  'Depois disso, Moisés e Arão entraram e disseram a Faraó: assim diz o Senhor, Deus de Israel: deixa ir o meu povo, para que me celebre uma festa no deserto.',
  'Ande até a porta do castelo do Faraó.',
  {cajado:true,poder:true,comprimento:11000,seguidores:4,
   narracao:[[.02,'Arão e os anciãos vêm atrás. O castelo do Faraó está logo ali na frente.','Moisés e Arão disseram a Faraó: assim diz o Senhor, Deus de Israel, deixa ir o meu povo.']],
   objetivos:[{x:.97,falante:'Narrador',ref:'Êxodo 5:1',efeito:'cut',
    texto:'Chegaram ao castelo. Etapa 2 concluída: sinais aprendidos, povo reunido. Agora é diante do Faraó.',
    voz:'Assim diz o Senhor, Deus de Israel: deixa ir o meu povo, para que me celebre uma festa no deserto.'}]}),
 // ===== Etapa 3: as dez pragas =====
 F(2,'Fase 12 — Diante do Faraó','Êxodo 7:10-13','castelo',
  'Moisés e Arão entraram diante de Faraó. Arão lançou o cajado no chão e ele virou cobra. Os magos do Egito fizeram o mesmo — mas a cobra de Arão engoliu as cobras deles. Mesmo assim, Faraó endureceu o coração.',
  'Ande pelo castelo até o Faraó e faça o sinal da cobra.',
  {cajado:true,poder:true,comprimento:11000,
   narracao:[[.02,'Dentro do castelo, Moisés e Arão andam até o trono. Chegando perto do Faraó, faça o sinal: para baixo e Pular.','Arão lançou o cajado diante de Faraó e dos seus servos, e ele se tornou em cobra.']],
   objetivos:[{x:.9,falante:'Faraó',ref:'Êxodo 7:13',efeito:'farao',acao:'cobra',
    texto:'A cobra de Arão engoliu as dos magos! Mas Faraó endureceu o coração e mandou Moisés voltar. Saia do castelo: Deus vai falar no meio da cidade.',
    voz:'A vara de Arão engoliu as varas dos magos. Todavia, o coração de Faraó se endureceu, e não os ouviu.'}]}),
 F(2,'Fase 13 — Sangue e rãs','Êxodo 7:20; 8:6','cidade',
  'Moisés avisou o Faraó, voltou à cidade, levantou o cajado sobre o rio e a água virou sangue. Depois vieram as rãs: subiram do rio e cobriram a terra do Egito, com o povo correndo.',
  'Faça acontecer: cajado no rio, depois as rãs na cidade.',
  {cajado:true,poder:true,comprimento:13000,egg:{id:'pomba',x:.45,nome:'Pomba branca'},
   narracao:[[.02,'Primeira praga: Moisés estende o cajado sobre o Nilo e a água vira sangue. Os peixes morrem e o rio fede.'],
    [.55,'Segunda praga: rãs por todo lado! Nas casas, nas camas, nos fornos. O povo corre sem saber para onde.']],
   objetivos:[{x:.35,falante:'Narrador',ref:'Êxodo 7:20',efeito:'praga:sangue',
    texto:'A água do rio virou sangue! Faraó chamou os magos, endureceu o coração e mandou Moisés voltar.'},
    {x:.8,falante:'Narrador',ref:'Êxodo 8:6',efeito:'praga:ras',
     texto:'As rãs cobriram o Egito! Faraó prometeu deixar o povo ir, mas quando as rãs morreram, voltou atrás.'}]}),
 F(2,'Fase 14 — Piolhos e moscas','Êxodo 8:17; 8:24','cidade',
  'Arão feriu o pó da terra com o cajado e o pó virou piolhos: todo mundo se coçando. Depois veio uma grande nuvem de moscas sobre o Egito inteiro — menos onde morava o povo de Deus.',
  'Atravesse a cidade das pragas.',
  {cajado:true,poder:true,comprimento:13000,
   narracao:[[.02,'Terceira praga: piolhos em gente e animal. Todo mundo passa se coçando. Os magos disseram: isto é o dedo de Deus.'],
    [.55,'Quarta praga: moscas em nuvem, enchendo as casas dos egípcios. Na terra de Gósen, onde Israel morava, nenhuma mosca.']],
   objetivos:[{x:.35,falante:'Narrador',ref:'Êxodo 8:17',efeito:'praga:piolhos',
    texto:'O pó virou piolhos! Até os magos reconheceram: é o dedo de Deus. Mas Faraó não ouviu.'},
    {x:.8,falante:'Narrador',ref:'Êxodo 8:24',efeito:'praga:moscas',
     texto:'A nuvem de moscas cobriu o Egito. Faraó negociou, mas não deixou o povo ir de verdade.'}]}),
 F(2,'Fase 15 — Peste e feridas','Êxodo 9:6; 9:10','cidade',
  'A mão do Senhor veio sobre o gado do Egito com uma peste gravíssima, e os animais apareceram doentes. Depois, Moisés lançou cinza para o céu e viraram feridas em homens e animais.',
  'Atravesse a cidade das pragas.',
  {cajado:true,poder:true,comprimento:13000,
   narracao:[[.02,'Quinta praga: peste nos animais do Egito. Do gado de Israel, nem um morreu.'],
    [.55,'Sexta praga: feridas e úlceras em todo mundo. Nem os magos conseguiam ficar de pé diante de Moisés.']],
   objetivos:[{x:.35,falante:'Narrador',ref:'Êxodo 9:6',efeito:'praga:peste',
    texto:'A peste caiu sobre os animais do Egito. Faraó mandou conferir: do gado de Israel, nenhum morreu. Mesmo assim, não deixou ir.'},
    {x:.8,falante:'Narrador',ref:'Êxodo 9:10',efeito:'praga:feridas',
     texto:'As feridas apareceram em homens e animais. O coração de Faraó continuou duro.'}]}),
 F(2,'Fase 16 — Chuva de pedra e gafanhotos','Êxodo 9:23; 10:13','cidade',
  'Moisés estendeu o cajado para o céu e veio chuva de pedra com fogo no meio, como nunca houve no Egito. Depois, um vento oriental trouxe gafanhotos que cobriram a terra e comeram tudo o que restava.',
  'Atravesse a cidade das pragas.',
  {cajado:true,poder:true,comprimento:13000,egg:{id:'cordeiro',x:.6,nome:'Cordeiro escondido'},
   narracao:[[.02,'Sétima praga: chuva de pedra pesada, com trovões e fogo correndo pela terra. Quem ouviu o aviso recolheu gente e gado.'],
    [.55,'Oitava praga: gafanhotos sem conta, cobrindo o sol e comendo toda a planta que a pedra tinha deixado.']],
   objetivos:[{x:.35,falante:'Narrador',ref:'Êxodo 9:23',efeito:'praga:pedra',
    texto:'A chuva de pedra destruiu o campo. Faraó confessou o pecado, mas quando a chuva parou, endureceu de novo.'},
    {x:.8,falante:'Narrador',ref:'Êxodo 10:13',efeito:'praga:gafanhotos',
     texto:'Os gafanhotos comeram tudo. Faraó pediu perdão, Deus mandou vento e levou os gafanhotos para o mar — e Faraó voltou atrás outra vez.'}]}),
 F(2,'Fase 17 — Trevas e o primogênito','Êxodo 10:22; 12:29','cidade',
  'Moisés estendeu a mão para o céu e houve trevas espessas por três dias; ninguém via ninguém. Na última noite, à meia-noite, morreu todo primogênito do Egito — e não havia casa sem um morto.',
  'Atravesse a cidade na noite da última praga.',
  {cajado:true,poder:true,comprimento:13000,
   narracao:[[.02,'Nona praga: trevas que se podem apalpar, por três dias. Mas nas casas dos filhos de Israel havia luz.'],
    [.55,'Décima praga, a última: à meia-noite, toda casa do Egito perdeu o primogênito. O choro foi grande naquela noite.']],
   objetivos:[{x:.35,falante:'Narrador',ref:'Êxodo 10:22',efeito:'praga:trevas',
    texto:'Trevas por três dias no Egito inteiro. Faraó ainda tentou negociar — e expulsou Moisés da presença dele.'},
    {x:.85,falante:'Narrador',ref:'Êxodo 12:29',efeito:'praga:primogenito',
     texto:'À meia-noite aconteceu a última praga. Faraó chamou Moisés e Arão de noite e disse: levantai-vos, saí do meio do meu povo!'}]}),
 // ===== Etapa 4: a fuga =====
 F(3,'Fase 18 — O povo sai do Egito','Êxodo 12:31-32','deserto',
  'Faraó liberou o povo! Israel saiu do Egito às pressas, com a massa ainda sem fermentar. Moisés leva geral para o deserto, guiado pela coluna de nuvem de dia e de fogo à noite.',
  'Leve o povo pelo deserto, seguindo a coluna.',
  {cajado:true,poder:true,comprimento:13000,seguidores:8,
   narracao:[[.02,'Faraó liberou! O povo saindo, Moisés levando geral para o deserto. A coluna de nuvem vai na frente, mostrando o caminho.','Faraó chamou Moisés e Arão de noite e disse: levantai-vos e saí do meio do meu povo.'],
    [.55,'Seiscentos mil homens a pé, fora as crianças. Deus não levou o povo pelo caminho curto: foi pelo deserto, rumo ao Mar Vermelho.']],
   objetivos:[{x:.97,falante:'Narrador',ref:'Êxodo 13:21',efeito:'cut',
    texto:'O povo acampa junto ao mar. Coluna de nuvem de dia, coluna de fogo à noite: Deus não sai da frente.'}]}),
 F(3,'Fase 19 — Faraó volta atrás','Êxodo 14:5-9','deserto',
  'Faraó voltou atrás: que fizemos, deixando Israel ir? Ele aparelhou as carruagens e perseguiu o povo com todo o exército. Israel levantou os olhos e viu os egípcios vindo — e teve muito medo.',
  'Corra! O exército em carruagem vem atrás.',
  {cajado:true,poder:true,comprimento:13000,seguidores:8,hostil:true,
   narracao:[[.02,'Cutscene: Faraó voltou atrás e mandou o exército em carruagem atrás do povo. Corre, Moisés!','Faraó aparelhou as carruagens e tomou consigo todo o povo, e perseguiu os filhos de Israel.'],
    [.55,'O povo grita de medo, mas Moisés diz: não temais; estai quietos e vede o livramento do Senhor.']],
   objetivos:[{x:.97,falante:'Moisés',ref:'Êxodo 14:13',efeito:'carruagem',
    texto:'O Senhor pelejará por vós, e vós vos calareis. O mar está na frente, o exército atrás... e Deus manda marchar.'}]}),
 F(3,'Fase 20 — O Mar Vermelho','Êxodo 14:21-22','mar',
  'Moisés estendeu a mão sobre o mar, e o Senhor fez o mar se retirar com um forte vento oriental toda aquela noite. As águas foram divididas e Israel passou pelo meio do mar em seco, com as águas como muro à direita e à esquerda.',
  'Atravesse o mar entre as paredes de água.',
  {cajado:true,poder:true,comprimento:9500,seguidores:8,
   egg:{id:'tabuas',x:.5,nome:'Tábuas da Lei escondidas'},
   narracao:[[.02,'Moisés estende o cajado e o mar se abre! Parede de água inteira dos dois lados, peixes nadando dentro dela. Atravessa com o povo.','Moisés estendeu a mão sobre o mar, e as águas foram divididas. Israel passou pelo meio do mar em seco.'],
    [.55,'O chão é seco no meio do mar. Atrás, as carruagens do Egito entram também... mas Deus está cuidando de tudo.']],
   objetivos:[{x:.97,falante:'Narrador',ref:'Êxodo 14:28',efeito:'mar',
    texto:'O povo subiu do outro lado, saindo das águas. Então o mar voltou e caiu sobre os egípcios, com cavalos e carruagens. Não ficou nem um deles.'}]})
];

var E=null;
function el(tag,classe,texto){
 var e=document.createElement(tag);
 if(classe) e.className=classe;
 if(texto!==undefined) e.textContent=texto;
 return e;
}
function clamp(v,a,b){ return Math.max(a,Math.min(b,v)); }

var CSS_JE=[
'.je-tela{position:fixed;inset:0;z-index:999;overscroll-behavior:none;background:#0d2b4d;overflow:hidden;touch-action:none;font-family:Poppins,Noto Color Emoji,Segoe UI Emoji,Apple Color Emoji,Arial,sans-serif}',
'.je-tela button,.je-tela textarea{font-family:inherit;font-weight:600}',
'.je-canvas{position:absolute;inset:0;display:block}',
'.je-virar{position:absolute;inset:0;z-index:9;display:none;align-items:center;justify-content:center;text-align:center;background:#10283f;color:#fff;padding:24px;box-sizing:border-box}',
'.je-topo{position:absolute;top:10px;right:12px;z-index:11;display:flex;align-items:center;gap:10px}',
'.je-topo-btn{width:52px;height:52px;flex:none;border:2px solid #d9a441;background:radial-gradient(circle at 35% 28%,#1d4e7e,#0b2748 75%);color:#f5c542;border-radius:50%;display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer;box-shadow:0 5px 14px rgba(0,0,0,.3);font-size:20px;line-height:1}',
'#je-pause{background:#fff;color:#0b2748;gap:5px}',
'#je-pause i{display:block;width:6px;height:20px;border-radius:3px;background:#0b2748}',
'.je-topo-btn.desligado{opacity:.45;filter:grayscale(.6)}',
'.je-topo-btn:active{filter:brightness(1.35)}',
'.je-narracao{position:absolute;top:10px;left:12px;z-index:3;width:max-content;max-width:min(600px,calc(100vw - 200px));box-sizing:border-box;background:rgba(13,43,77,.82);color:#fff;border:1px solid rgba(255,217,77,.6);border-radius:18px;padding:7px 14px;font-size:13.5px;line-height:1.4;text-align:center;pointer-events:none}',
'.je-joy{position:absolute;left:16px;bottom:16px;z-index:3;width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.16);border:2px solid rgba(255,255,255,.85);touch-action:none}',
'.je-knob{position:absolute;left:50%;top:50%;width:58px;height:58px;border-radius:50%;background:rgba(255,255,255,.55);border:2px solid rgba(255,255,255,.9);transform:translate(-50%,-50%);pointer-events:none;will-change:transform}',
'.je-maozinha{position:absolute;left:14px;top:84px;z-index:3;width:132px;display:none;pointer-events:none;filter:drop-shadow(0 4px 14px rgba(0,0,0,.4))}',
'.je-maozinha img{width:100%;display:block;border-radius:18px;animation:jeMaoAponta 1s ease-in-out infinite alternate}',
'@keyframes jeMaoAponta{from{transform:translateX(0)}to{transform:translateX(10px)}}',
/* Botoes no novo modelo do Ministerio de Jesus (David, 28/12/2026):
   circulos desenhados azul-marinho/borda dourada a direita, Pular
   grande azul embaixo; mesma geometria 132x132 do joystick. */
'.je-botoes{position:absolute;right:16px;bottom:16px;z-index:3;width:132px;height:132px}',
'.je-botoes button{position:absolute;border-radius:50%;border:3px solid #d9a441;background:radial-gradient(circle at 35% 28%,#1d4e7e,#0b2748 75%);color:#fff;font-family:inherit;font-weight:900;box-shadow:0 7px 18px rgba(0,0,0,.35);cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;padding:4px;touch-action:none;box-sizing:border-box;text-align:center;line-height:1.05}',
'.je-botoes button svg{display:block;flex:none;width:20px;height:auto}',
'.je-botoes button[data-acao=pular] svg{width:24px}',
'.je-botoes button.ativo,.je-botoes button:active{filter:brightness(1.35)}',
'.je-botoes button[data-acao=correr]{right:0;top:0;width:52px;height:52px;font-size:11px}',
'.je-botoes button[data-acao=cobra]{right:60px;top:27px;width:52px;height:52px;font-size:11px}',
'.je-botoes button[data-acao=cima]{right:65px;bottom:0;width:52px;height:52px;font-size:11px}',
'.je-vida{position:absolute;left:50%;top:12px;transform:translateX(-50%);z-index:4;width:min(280px,34vw);height:20px;display:flex;gap:4px;padding:3px;box-sizing:border-box;background:linear-gradient(180deg,rgba(13,44,92,.92),rgba(6,25,55,.92));border:2px solid #f5c542;border-radius:999px;box-shadow:0 4px 14px rgba(0,0,0,.35);pointer-events:none}',
'.je-vida span{flex:1;border-radius:999px;background:rgba(255,255,255,.16);overflow:hidden}',
'.je-vida i{display:block;height:100%;width:100%;border-radius:999px;background:linear-gradient(180deg,#ffb4b4,#f43f5e 45%,#be123c);transition:width .25s}',
'.je-botoes button[data-acao=pular]{right:0;bottom:0;width:73px;height:73px;font-size:13px;background:radial-gradient(circle at 35% 28%,#3d9be9,#0d5fa8 75%)}',
'.je-dialogo{position:absolute;left:50%;top:74px;transform:translateX(-50%);z-index:6;width:min(560px,94vw);max-height:38vh;flex-direction:column;background:rgba(13,43,77,.92);color:#eef4fb;border:1px solid rgba(255,217,77,.55);border-radius:14px;padding:10px 14px;box-sizing:border-box;box-shadow:0 10px 30px rgba(0,0,0,.4)}',
'.je-dialogo .je-falante{color:#ffd94d;font-weight:bold;font-size:12px;letter-spacing:1px;margin:0 0 3px;text-transform:uppercase}',
'.je-dialogo .je-texto{font-size:clamp(13.5px,3.8vw,15px);line-height:1.45;margin:0;overflow:auto}',
'.je-dialogo .je-ref{color:#b9c9da;font-size:12px;margin:4px 0 0}',
'.je-painel{position:absolute;inset:0;z-index:10;display:flex;align-items:center;justify-content:center;background:rgba(5,15,28,.55);padding:16px;box-sizing:border-box}',
'.je-caixa{background:#fff;color:#1c2733;border-radius:22px;padding:20px 22px;max-width:660px;width:100%;max-height:94dvh;overflow:auto;touch-action:pan-y;box-shadow:0 14px 40px rgba(0,0,0,.28);box-sizing:border-box}',
'.je-caixa h3{margin:4px 0 8px;font-size:20px;color:#14181f}',
'.je-tag{letter-spacing:2px;font-size:11.5px;font-weight:bold;color:#a87b00;margin:0}',
'.je-ref2{color:#5b6b7a;font-size:12.5px}',
'.je-historia{font-size:15px;line-height:1.55}',
'.je-objetivo{font-size:13px;color:#8a6500;font-weight:bold;line-height:1.5}',
'.je-verso{font-family:Lora,Georgia,serif;background:#fdf6e0;border-left:4px solid #e8b93d;border-radius:8px;padding:12px 14px;margin:12px 0;line-height:1.65}',
'.je-verso .ref{color:#8a6500;font-weight:bold;font-size:13px;margin:0 0 6px}',
'.je-linha-botoes{display:flex;gap:10px;flex-wrap:wrap;margin-top:16px}',
'.je-linha-botoes button{flex:1;min-width:min(140px,100%);border:0;border-radius:12px;padding:15px 16px;font-size:15px;font-weight:bold;cursor:pointer;color:#fff}',
'.je-azul{background:#1a73c9}.je-vermelho{background:#c92b3a}.je-amarelo{background:#e8b93d;color:#3a2c00!important}.je-preto{background:#111}.je-verde{background:#2e8a4f}',
'.je-caixa textarea{width:100%;box-sizing:border-box;border:1px solid rgba(20,30,45,.25);border-radius:12px;padding:10px;font-size:16px;color:#1c2733;background:#fff}',
'.je-mapa{position:absolute;inset:0;z-index:6;background:linear-gradient(180deg,#7ec3ee,#f6d98a);overflow:auto;touch-action:pan-y;padding:18px;box-sizing:border-box;text-align:center}',
'.je-mapa h2{margin:2px 0 4px;color:#0d2b4d;font-size:26px}',
'.je-mapa p{margin:0 0 12px;color:#274b73;font-size:13.5px}',
'.je-trilha{display:flex;align-items:flex-start;justify-content:center;gap:0;flex-wrap:wrap;margin:10px auto;max-width:900px}',
'.je-checkpoint{background:none;border:0;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:4px;width:150px;padding:4px}',
'.je-checkpoint .bola{width:64px;height:64px;border-radius:50%;background:#fff;border:4px solid #a87b00;display:flex;align-items:center;justify-content:center;font-size:30px;box-shadow:0 6px 18px rgba(0,0,0,.25)}',
'.je-checkpoint.travado{opacity:.45;cursor:default}',
'.je-checkpoint b{color:#0d2b4d;font-size:13px;line-height:1.25}',
'.je-checkpoint span{color:#274b73;font-size:11.5px}',
'.je-pontinhos{align-self:center;color:#0d2b4d;font-size:22px;letter-spacing:6px;padding-bottom:34px}',
'.je-fases-mapa{display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin:8px auto;max-width:900px}',
'.je-fases-mapa button{border:2px solid #a87b00;background:#fff;color:#0d2b4d;border-radius:999px;padding:8px 14px;font-size:13px;cursor:pointer}',
'.je-fases-mapa button.travada{opacity:.45;cursor:default}',
'.je-start{position:absolute;inset:0;z-index:6;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:linear-gradient(180deg,rgba(13,43,77,.88),rgba(13,43,77,.96));color:#fff;text-align:center;padding:20px;box-sizing:border-box}',
'.je-start h2{margin:0;font-size:34px;color:#ffd94d}',
'.je-start p{margin:0;max-width:560px;line-height:1.5;font-size:15px}',
'.je-start button{border:0;border-radius:999px;background:#2e8a4f;color:#fff;font-size:22px;font-weight:bold;padding:18px 54px;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,.35)}',
'.je-menu-padrao{background:linear-gradient(180deg,#0a1f3d,#123a6d)!important;color:#fff;border:1px solid rgba(232,197,106,.45);border-radius:24px;padding:22px 18px;max-width:420px;box-shadow:0 18px 44px rgba(0,0,0,.45);width:100%;max-height:100%;overflow:auto;box-sizing:border-box}',
'.je-menu-padrao h3{font-size:19px;margin:0 0 4px;color:#fff}',
'.je-menu-sub{color:#9db8dd;font-size:12px;font-weight:700;letter-spacing:1.6px;text-transform:uppercase;margin:0 0 12px}',
'.je-menu-info{color:#dbeafe;font-size:13.5px;font-weight:700;line-height:1.5;margin:0 0 4px}',
'.je-menu-info:last-of-type{margin-bottom:16px}',
'.je-menu-padrao .je-historia{color:#dbeafe}',
'.je-menu-item{display:flex;align-items:center;gap:12px;width:100%;box-sizing:border-box;text-align:left;cursor:pointer;border:1.5px solid rgba(232,197,106,.45);background:rgba(255,255,255,.07);color:#fff;border-radius:16px;padding:16px;margin:0 0 10px;font-size:16px;font-weight:800}',
'.je-menu-item svg{width:20px;height:20px;flex:none;fill:none;stroke:#f2d67e;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}',
'.je-menu-item.destaque{background:linear-gradient(180deg,#f2d67e,#c9a13b);color:#0a1f3d;border:0}',
'.je-menu-item.destaque svg{stroke:#0a1f3d}',
'.je-menu-item.sair{color:#ffb4ab}.je-menu-item.sair svg{stroke:#ffb4ab}',
'.je-menu-item:disabled{opacity:.55;cursor:default}'
].join('\n');
function injetarCss(){
 ligarTecladoVisualEgito();
 if(document.getElementById('jogo-egito-css')) return;
 var style=document.createElement('style');
 style.id='jogo-egito-css'; style.textContent=CSS_JE;
 (document.head||document.body).appendChild(style);
}

// ===== Progresso (mesmo formato dos outros jogos) =====
function obterProgresso(){
 var p=null;
 if(E.callbacks.obterProgresso){
  try{ p=E.callbacks.obterProgresso(JOGO_ID); }catch(e){}
 }else if(typeof dadosJogoBiblico==='function'){
  try{ p=dadosJogoBiblico(JOGO_ID); }catch(e){}
 }
 p=p||{};
 return {faseMaxima:p.faseMaxima||0,concluiu:p.concluiu||0,
  tentativas:p.tentativas||0,pontos:p.pontos||0,pontosV3:1,
  eggs:Array.isArray(p.eggs)?p.eggs.slice():[]};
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
  try{ var c=contaAtual();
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
function faseLiberada(i){
 var p=E.progresso||obterProgresso();
 return i<=(p.faseMaxima||0)||(p.concluiu||0)>0;
}

// ===== Voz do aparelho (mesma do jogo do Davi/Viúva) =====
var vozToken=0,vozAtiva=false;
function narradorLigado(){
 try{ return localStorage.getItem('rc_narrador_jogos')!=='0'; }
 catch(e){ return true; }
}
function falar(texto){
 try{
  if(!('speechSynthesis' in window)||!texto) return;
  if(typeof alaridoLigado==='function'&&!alaridoLigado()) return;
  if(!narradorLigado()) return;
  var limpo=String(texto).replace(/\s*[—–]\s*/g,', ')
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
  var meuToken=++vozToken; vozAtiva=true;
  window.speechSynthesis.cancel();
  setTimeout(function(){
   if(meuToken!==vozToken) return;
   try{
    if(window.speechSynthesis.paused) window.speechSynthesis.resume();
    var vozes=window.speechSynthesis.getVoices()||[];
    var voz=null,i,pontos=-1;
    for(i=0;i<vozes.length;i++){
     if(!/^pt/i.test(vozes[i].lang||'')) continue;
     var nome=vozes[i].name||'';
     var p=/^pt[-_]BR$/i.test(vozes[i].lang||'')?4:-3;
     if(/natural|neural|premium|enhanced/i.test(nome)) p+=4;
     if(/francisca|luciana|maria|fernanda|camila|vitoria|vitória|helena/i.test(nome)) p+=6;
     if(/antonio|antônio|daniel|felipe|ricardo|jorge|masculin|male/i.test(nome)) p-=6;
     else if(/google|microsoft/i.test(nome)) p+=3;
     if(vozes[i].localService) p+=1;
     if(/compact|espeak|robot/i.test(nome)) p-=6;
     if(p>pontos){ pontos=p; voz=vozes[i]; }
    }
    partes.forEach(function(parte,indice){
     var u=new SpeechSynthesisUtterance(parte);
     u.lang='pt-BR'; u.rate=0.9; u.pitch=0.94; u.volume=1; // voz suave (David)
     if(voz) u.voice=voz;
     if(indice===partes.length-1){
      u.onend=u.onerror=function(){
       if(meuToken===vozToken) vozAtiva=false;
      };
     }
     window.speechSynthesis.speak(u);
    });
   }catch(e){ if(meuToken===vozToken) vozAtiva=false; }
  },70);
 }catch(e){}
}
function pararVoz(){
 vozToken++;
 if(!vozAtiva) return;
 vozAtiva=false;
 try{ if('speechSynthesis' in window) window.speechSynthesis.cancel(); }
 catch(e){}
}
// Narracao (David, 28/12/2026): nao narra tudo, apenas o texto
// biblico. A narracao da fase (historia de Exodo andando) FALA o
// texto biblico na voz suave; quando a caixa traz instrucao de
// jogo, o 3o item da entrada e o texto biblico falado. Objetivo
// e avisos de jogo (buraco, espinhos, empurrao, tijolinho, egg)
// sao so visuais, sem voz. Cutscene e texto final tambem falam.
function narrar(texto){
 if(!E||!E.narracaoEl) return;
 E.narracaoEl.textContent=texto;
 E.narracaoEl.style.display='block';
 E.narracaoAte=E.tempo+Math.max(4,texto.length/14);
}
function narrarBiblico(texto,textoFalado){
 narrar(texto);
 falar(textoFalado||texto);
}

// ===== Sons leves no aparelho =====
var audioCtx=null;
function som(freq,dur,tipo){
 try{
  if(typeof alaridoLigado==='function'&&!alaridoLigado()) return;
  var AC=window.AudioContext||window.webkitAudioContext;
  if(!AC) return;
  if(!audioCtx) audioCtx=new AC();
  if(audioCtx.state==='suspended') audioCtx.resume();
  var o=audioCtx.createOscillator(),g=audioCtx.createGain();
  o.type=tipo||'sine'; o.frequency.value=freq;
  g.gain.setValueAtTime(.12,audioCtx.currentTime);
  g.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+dur);
  o.connect(g); g.connect(audioCtx.destination);
  o.start(); o.stop(audioCtx.currentTime+dur);
 }catch(e){}
}
function musiquinhaIntro(){
 [392,440,494,587].forEach(function(f,i){
  setTimeout(function(){ som(f,.28,'triangle'); },i*180);
 });
}

// ===== Montagem da tela =====
var ICONE_MIC='<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3"/></svg>';
var ICONE_PLAY='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>';
var ICONE_PAUSA='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M8 5v14M16 5v14"/></svg>';

function iniciarJogoEgito(container,callbacks){
 callbacks=callbacks||{};
 var alvo=typeof container==='string'?document.getElementById(container):container;
 if(!alvo) return null;
 if(E) fecharInterno(false);
 injetarCss();
 var antigo=document.getElementById('jogo-egito-tela');
 if(antigo) antigo.remove();
 E={callbacks:callbacks,container:alvo,modo:'mapa',modoAntesPause:'jogando',
  fase:0,tempo:0,ultimoQuadro:0,raf:0,fechado:false,progresso:null,
  jogador:{x:120,y:0,vy:0,dir:1,passo:0,noChao:true,agachado:false,
   atacando:0,seguroX:120},
  camX:0,objetivoIdx:0,narracaoIdx:0,pragasAtivas:{},seguidores:0,
  blocos:[],buracos:[],espinhos:[],inimigos:[],cobra:null,animacao:null,
  joy:{x:0,y:0,ativo:false,id:null},teclas:{},botoes:{},vida:10,danoAte:0,
  ultimoMovimento:0,maozinhaAte:0,snapshotEm:0,
  reduzido:!!(window.matchMedia&&
   window.matchMedia('(prefers-reduced-motion: reduce)').matches),
  ouvintes:[]};
 E.progresso=obterProgresso();
 var faseInicial=callbacks.faseInicial;
 if(typeof faseInicial!=='number'||isNaN(faseInicial)){
  faseInicial=E.progresso.concluiu>0?0:
   Math.min(E.progresso.faseMaxima,FASES.length-1);
 }
 E.fase=clamp(Math.floor(faseInicial),0,FASES.length-1);
 montarOverlay();
 ligarEntradas();
 tentarDeitado();
 redimensionar();
 prepararFase(E.fase);
 if(callbacks.restaurarEstado){
  restaurarEstado(callbacks.restaurarEstado);
 }else mostrarMapa();
 E.ultimoQuadro=(window.performance&&performance.now)?performance.now():Date.now();
 E.raf=requestAnimationFrame(quadro);
 return {fechar:function(){ fecharInterno(true); },
         estado:function(){ return E; }};
}

function montarOverlay(){
 var tela=el('div','je-tela'); tela.id='jogo-egito-tela';
 var canvas=document.createElement('canvas'); canvas.className='je-canvas';
 var virar=el('div','je-virar'); virar.innerHTML='<div><button type="button" style="font:inherit;font-weight:800;font-size:19px;color:#10283f;background:linear-gradient(180deg,#ffe27a,#f5c542);border:0;border-radius:999px;padding:16px 26px;box-shadow:0 8px 24px rgba(0,0,0,.35)">Toque para voltar deitado</button><p style="margin:14px 0 0">Este jogo joga com o celular de lado.</p></div>';
 virar.onclick=function(){ tentarDeitado(); };
 var narracao=el('div','je-narracao'); narracao.style.display='none';
 var topo=el('div','je-topo');
 var mic=el('button','je-topo-btn'); mic.type='button';
 mic.setAttribute('aria-label','Narrador ligado ou desligado');
 mic.title='Narrador'; mic.innerHTML=ICONE_MIC;
 if(!narradorLigado()) mic.classList.add('desligado');
 mic.onclick=function(){
  try{ localStorage.setItem('rc_narrador_jogos',narradorLigado()?'0':'1'); }
  catch(e){}
  mic.classList.toggle('desligado',!narradorLigado());
  if(!narradorLigado()) pararVoz();
 };
 var play=el('button','je-topo-btn'); play.type='button';
 play.setAttribute('aria-label','Pausar ou retomar o louvor');
 play.title='Louvor: pausar ou retomar';
 function pintarPlay(){
  var est=null;
  try{ est=window.RC_MIDIA?window.RC_MIDIA.estadoAtual():null; }catch(e){}
  play.innerHTML=est&&est.tocando?ICONE_PAUSA:ICONE_PLAY;
 }
 pintarPlay();
 play.onclick=function(){
  try{ if(window.RC_MIDIA) window.RC_MIDIA.alternarPausa(); }catch(e){}
  setTimeout(pintarPlay,350);
 };
 var pause=el('button','je-topo-btn'); pause.type='button';
 pause.id='je-pause'; pause.innerHTML='<i></i><i></i>';
 pause.setAttribute('aria-label','Pausar'); pause.title='Pausar';
 pause.onclick=function(){
  if(E.modo!=='pause'&&E.modo!=='aviso'&&E.modo!=='painel') abrirPause();
 };
 topo.append(mic,play,pause);
 var joy=el('div','je-joy'); var knob=el('div','je-knob');
 joy.appendChild(knob);
 var maozinha=el('div','je-maozinha');
 var maoImg=el('img'); maoImg.alt='Mão de Deus indicando o caminho';
 maoImg.src='data:image/webp;base64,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';
 maozinha.appendChild(maoImg);
 var vida=el('div','je-vida'); vida.setAttribute('aria-label','Vida');
 var vidaSegs=[];
 for(var vs=0;vs<5;vs++){ var esp=el('span'); var fl=el('i');
  esp.appendChild(fl); vida.appendChild(esp); vidaSegs.push(fl); }
 var botoes=el('div','je-botoes');
 // Icones desenhados no modelo Jesus: Correr/Pular reaproveitados;
 // Cobra (assustar, sem bater em pessoa) e Cima (ir pra cima).
 var iconesBotao={
  correr:'<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="15" cy="4" r="1.8" fill="#fff" stroke="none"/><path d="M13 7l-3 3 2 3-2 6M10 10l-4 2M12 13l4 2 1 5M10 19l-4 1"/></svg>',
  cobra:'<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" aria-hidden="true"><path d="M4 19c4 0 4-3 8-3s4-3 4-6"/><circle cx="17" cy="7" r="2.6" fill="#fff" stroke="none"/><path d="M19.5 5.5L22 4M19.5 8.5L22 10"/></svg>',
  cima:'<svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 8h-4.5v9h-5v-9H5z" fill="#fff"/></svg>',
  pular:'<svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 8h-4.5v9h-5v-9H5z" fill="#fff"/></svg>'};
 [['cobra','Cobra'],['pular','Pular'],['cima','Cima'],['correr','Correr']]
 .forEach(function(par){
  var b=el('button',''); b.type='button'; b.dataset.acao=par[0];
  b.innerHTML=iconesBotao[par[0]]+'<span>'+par[1]+'</span>';
  b.setAttribute('aria-label',par[1]); b.title=par[1];
  botoes.appendChild(b);
 });
 var dialogo=el('div','je-dialogo'); dialogo.style.display='none';
 var painel=el('div','je-painel'); painel.style.display='none';
 var mapa=el('div','je-mapa'); mapa.style.display='none';
 var start=el('div','je-start'); start.style.display='none';
 tela.append(canvas,virar,narracao,vida,topo,joy,maozinha,botoes,dialogo,
  painel,mapa,start);
 document.body.appendChild(tela);
 E.tela=tela; E.canvas=canvas; E.ctx=canvas.getContext('2d');
 E.virar=virar; E.narracaoEl=narracao; E.joyEl=joy; E.knob=knob;
 E.maozinhaEl=maozinha; E.botoesEl=botoes; E.dialogo=dialogo;
 E.vidaEl=vida; E.vidaSegs=vidaSegs;
 E.painel=painel; E.mapaEl=mapa; E.startEl=start; E.pauseBtn=pause;
}
function ouvir(alvo,tipo,fn,opcoes){
 alvo.addEventListener(tipo,fn,opcoes);
 E.ouvintes.push([alvo,tipo,fn,opcoes]);
}
function ligarEntradas(){
 ouvir(window,'resize',redimensionar);
 ouvir(window,'orientationchange',function(){setTimeout(redimensionar,120);setTimeout(redimensionar,500);});
 ouvir(document,'fullscreenchange',function(){setTimeout(redimensionar,120);setTimeout(redimensionar,500);});
 ouvir(document,'visibilitychange',function(){
  if(document.hidden) salvarSnapshot();
  else setTimeout(redimensionar,120);
 });
 ouvir(window,'pagehide',salvarSnapshot);
 ouvir(document,'keydown',function(ev){
  if(!E||E.fechado) return;
  var k=ev.key.toLowerCase();
  E.teclas[k]=true;
  if(k===' '||k==='arrowup'||k==='w'){ ev.preventDefault(); acaoPular(); }
  if(k==='e'||k==='j') acaoCobra();
  if(k==='escape'||k==='p'){
   if(E.modo==='pause') voltarDoPause();
   else if(E.modo!=='aviso'&&E.modo!=='painel') abrirPause();
  }
 });
 ouvir(document,'keyup',function(ev){
  if(E) E.teclas[ev.key.toLowerCase()]=false;
 });
 // Joystick analógico igual ao dos outros jogos: 132px, knob 58px.
 var joy=E.joyEl;
 // Joystick fluido (David, 28/12/2026): centro lido 1 vez no toque
 // (sem medir a tela a cada movimento = sem travar no A12), zona
 // morta 0,12 reescalada (sai do centro devagar, sem pulo).
 var joyCentro=null;
 function moverJoy(ev){
  if(!joyCentro){ var r=joy.getBoundingClientRect();
   joyCentro={cx:r.left+r.width/2,cy:r.top+r.height/2,max:r.width/2-10}; }
  var dx=ev.clientX-joyCentro.cx, dy=ev.clientY-joyCentro.cy, max=joyCentro.max;
  var d=Math.hypot(dx,dy);
  if(d>max){ dx=dx/d*max; dy=dy/d*max; d=max; }
  var mag=max?d/max:0, suave=mag<0.12?0:(mag-0.12)/0.88;
  E.joy.x=d?dx/d*suave:0; E.joy.y=d?dy/d*suave:0;
  E.knob.style.transform='translate(calc(-50% + '+dx+'px),calc(-50% + '+dy+'px))';
 }
 ouvir(joy,'pointerdown',function(ev){
  ev.preventDefault();
  if(E.joy.ativo) return; joyCentro=null; E.joy.ativo=true; E.joy.id=ev.pointerId;
  try{ joy.setPointerCapture(ev.pointerId); }catch(e){}
  moverJoy(ev);
 });
 ouvir(joy,'pointermove',function(ev){
  if(E.joy.ativo&&ev.pointerId===E.joy.id) moverJoy(ev);
 });
 function soltarJoy(ev){
  if(ev.pointerId!==E.joy.id) return;
  E.joy.ativo=false; E.joy.id=null; E.joy.x=0; E.joy.y=0; joyCentro=null;
  E.knob.style.transform='translate(-50%,-50%)';
 }
 ouvir(joy,'pointerup',soltarJoy);
 ouvir(joy,'pointercancel',soltarJoy);
 ouvir(joy,'lostpointercapture',soltarJoy);
 ouvir(window,'pointerup',soltarJoy);
 ouvir(window,'pointercancel',soltarJoy);
 ouvir(window,'blur',function(){ soltarJoy({pointerId:E.joy.id}); });
 ouvir(document,'visibilitychange',function(){ if(document.hidden) soltarJoy({pointerId:E.joy.id}); });
 Array.prototype.forEach.call(E.botoesEl.children,function(b){
  var acao=b.dataset.acao;
  ouvir(b,'pointerdown',function(ev){
   ev.preventDefault();
   try{ b.setPointerCapture(ev.pointerId); }catch(e){}
   E.botoes[acao]=true; b.classList.add('ativo');
   if(acao==='pular') acaoPular();
   if(acao==='cobra') acaoCobra();
  });
  ['pointerup','pointercancel','pointerleave','lostpointercapture']
  .forEach(function(tipo){
   ouvir(b,tipo,function(){
    E.botoes[acao]=false; b.classList.remove('ativo');
   });
  });
 });
}
// SEGREDO (David, 28/12/2026): sair e voltar restaura o jogo
// SEM toque, e o Chrome so aceita tela cheia + travar deitado
// com gesto do usuario (ativacao transitoria). Sem gesto, o
// requestFullscreen e recusado, o lock nao pega e a tela fica
// em pe com o aviso de virar. Por isso o aviso e um BOTAO:
// o toque nele e o gesto que libera fullscreen e, na promessa
// dele (nunca em setTimeout solto), o lock landscape.
function tentarDeitado(){
 var tela=document.getElementById('jogo-egito-tela');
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
 if(!E||!E.canvas) return;
 var coarse=window.matchMedia&&
  window.matchMedia('(pointer:coarse)').matches;
 var dpr=Math.min((coarse&&Math.min(window.innerWidth,window.innerHeight)<600)
  ?1:1.5,window.devicePixelRatio||1);
 E.largura=window.innerWidth; E.altura=window.innerHeight; E.dpr=dpr;
 E.canvas.width=Math.round(E.largura*dpr);
 E.canvas.height=Math.round(E.altura*dpr);
 E.canvas.style.width=E.largura+'px';
 E.canvas.style.height=E.altura+'px';
 E.escala=E.altura/540;
 E.visaoLargura=E.largura/E.escala;
 if(E.virar) E.virar.style.display=
  (E.altura>E.largura&&E.largura<900)?'flex':'none';
}
function definirModo(modo){
 E.modo=modo;
 var jogando=modo==='jogando'||modo==='cutscene';
 E.joyEl.style.display=jogando?'block':'none';
 if(E.vidaEl) E.vidaEl.style.display=jogando?'flex':'none';
 E.botoesEl.style.display=jogando?'grid':'none';
 if(!jogando){ E.maozinhaEl.style.display='none';
  E.joy.ativo=false; E.joy.id=null; E.joy.x=0; E.joy.y=0;
  if(E.knob) E.knob.style.transform='translate(-50%,-50%)';
  E.botoes={}; }
}

// ===== Mapa de checkpoints + intro START =====
function mostrarMapa(){
 pararVoz();
 definirModo('mapa');
 E.dialogo.style.display='none'; E.painel.style.display='none';
 E.startEl.style.display='none';
 var mapa=E.mapaEl; mapa.innerHTML=''; mapa.style.display='block';
 mapa.appendChild(el('h2','','Fugindo do Egito'));
 mapa.appendChild(el('p','',
  'Clique num checkpoint para começar a jornada. Cada etapa tem suas fases — 1 fase = 1 ponto.'));
 var trilha=el('div','je-trilha');
 var icones=['1','2','3','4'];
 ETAPAS.forEach(function(etapa,ei){
  if(ei>0) trilha.appendChild(el('div','je-pontinhos','•••'));
  var primeira=FASES.findIndex(function(f){ return f.etapa===ei; });
  var liberado=faseLiberada(primeira);
  var b=el('button','je-checkpoint'+(liberado?'':' travado'));
  b.type='button';
  var bola=el('div','bola',icones[ei]);
  b.append(bola,el('b','',etapa.nome),el('span','',etapa.ref));
  if(liberado) b.onclick=function(){ mostrarStart(primeira); };
  trilha.appendChild(b);
 });
 mapa.appendChild(trilha);
 var fasesEl=el('div','je-fases-mapa');
 FASES.forEach(function(f,i){
  var liberada=faseLiberada(i);
  var b=el('button',liberada?'':'travada',
   (i+1)+'. '+f.titulo.replace(/^Fase \d+ — /,''));
  b.type='button';
  if(liberada) b.onclick=function(){ mostrarStart(i); };
  fasesEl.appendChild(b);
 });
 mapa.appendChild(fasesEl);
 var sair=el('button','','Sair');
 sair.type='button';
 sair.style.cssText='border:0;border-radius:999px;background:#111;color:#fff;padding:13px 34px;font-size:15px;cursor:pointer;margin-top:8px';
 sair.onclick=function(){ fecharInterno(true); };
 mapa.appendChild(sair);
}
function mostrarStart(fase){
 E.fase=fase;
 prepararFase(fase);
 definirModo('start');
 E.mapaEl.style.display='none';
 var s=E.startEl; s.innerHTML=''; s.style.display='flex';
 var f=FASES[fase];
 s.appendChild(el('p','',ETAPAS[f.etapa].nome+' · '+f.ref));
 s.appendChild(el('h2','',f.titulo));
 s.appendChild(el('p','',f.historia));
 s.appendChild(el('p','',f.objetivo));
 var b=el('button','','Jogar'); b.type='button';
 b.onclick=function(){
  s.style.display='none';
  musiquinhaIntro();
  definirModo('jogando');
  E.ultimoMovimento=E.tempo;
  narrar(f.objetivo);
  salvarSnapshot();
 };
 s.appendChild(b);
 var voltar=el('button','','← Mapa'); voltar.type='button';
 voltar.style.cssText='background:none;border:0;color:#b9c9da;font-size:14px;padding:6px;cursor:pointer;box-shadow:none';
 voltar.onclick=mostrarMapa;
 s.appendChild(voltar);
}

// ===== Preparação da fase (obstáculos determinísticos) =====
function rngSemente(semente){
 var s=semente%2147483647; if(s<=0) s+=2147483646;
 return function(){ s=s*16807%2147483647; return (s-1)/2147483646; };
}
function prepararFase(fase){
 var f=FASES[fase];
 E.fase=fase;
 E.jogador={x:120,y:0,vy:0,dir:1,passo:0,noChao:true,agachado:false,
  atacando:0,seguroX:120};
 E.camX=0; E.objetivoIdx=0; E.narracaoIdx=0; E.vida=10; E.danoAte=0;
 pintarVida();
 E.pragasAtivas={}; E.seguidores=f.seguidores||0;
 E.cobra=null; E.animacao=null; E.ultimoMovimento=E.tempo;
 var rnd=rngSemente(1234+fase*777);
 var protegidos=[0,600,f.comprimento-700,f.comprimento];
 f.objetivos.forEach(function(o){
  protegidos.push(o.x*f.comprimento-420,o.x*f.comprimento+420);
 });
 function livre(x,largura){
  for(var i=0;i<protegidos.length;i+=2){
   if(x+largura>protegidos[i]&&x<protegidos[i+1]) return false;
  }
  return true;
 }
 E.buracos=[]; E.espinhos=[]; E.blocos=[]; E.inimigos=[];
 var semObstaculo=f.cenario==='mar'||f.personagem==='mae';
 if(!semObstaculo){
  var x=1600;
  while(x<f.comprimento-1600){
   var sorte=rnd();
   if(sorte<.3){
    var larg=130+rnd()*90; // pulável andando (David 28/12: não dava pra pular)
    if(livre(x,larg)) E.buracos.push({x:x,largura:larg});
    x+=larg+900+rnd()*900;
   }else if(sorte<.55){
    var larg2=110+rnd()*110;
    if(livre(x,larg2)) E.espinhos.push({x:x,largura:larg2});
    x+=larg2+900+rnd()*900;
   }else if(sorte<.85){
    // Fileira de tijolinhos: quebrar pode revelar coisa escondida.
    var n=3+Math.floor(rnd()*3),altura=105+rnd()*35; // topo 157-192: pulo normal (215) sobe sem combo
    for(var i=0;i<n;i++){
     E.blocos.push({id:fase+'-'+E.blocos.length,x:x+i*56,y:altura,
      quebrado:false,premio:rnd()<.22});
    }
    x+=n*56+800+rnd()*900;
   }else x+=700+rnd()*700;
  }
 }
 if(f.hostil){
  var xi=2600;
  while(xi<f.comprimento-1400){
   if(livre(xi,60)) E.inimigos.push({x:xi,dir:-1,estado:'anda',
    passo:rnd()*6,vel:42+rnd()*30});
   xi+=2400+rnd()*1600;
  }
 }
 E.eggFase=null;
 if(f.egg&&E.progresso.eggs.indexOf(f.egg.id)<0){
  E.eggFase={id:f.egg.id,nome:f.egg.nome,x:f.egg.x*f.comprimento,
   coletado:false};
 }
}
function chaoEm(x){
 var f=FASES[E.fase];
 if(x<0||x>f.comprimento+400) return false;
 for(var i=0;i<E.buracos.length;i++){
  var b=E.buracos[i];
  if(x>b.x&&x<b.x+b.largura) return false;
 }
 return true;
}
function pintarVida(){
 if(!E||!E.vidaSegs) return;
 E.vidaSegs.forEach(function(seg,i){
  seg.style.width=(clamp(E.vida-i*2,0,2)/2*100)+'%';
 });
}
function perderVida(n){
 if(!E||E.tempo<(E.danoAte||0)) return;
 E.danoAte=E.tempo+1;
 E.vida=Math.max(0,E.vida-n); pintarVida();
 if(E.vida<=0){
  narrar('A vida acabou! Recomeçando a fase com calma.');
  var fase=E.fase; prepararFase(fase); definirModo('jogando');
  E.ultimoMovimento=E.tempo;
 }
}
function objetivoAtual(){
 var f=FASES[E.fase];
 var o=f.objetivos[E.objetivoIdx];
 return o?f.objetivo+' (objetivo '+(E.objetivoIdx+1)+' de '+
  f.objetivos.length+')':f.objetivo;
}

// ===== Ações =====
function agachando(){
 return E.teclas['arrowdown']||E.teclas['s']||E.joy.y>.55;
}
// Opção ir pra cima (David): botão Cima ou joystick pra cima
// segurado + Pular = pulo alto, pra subir nos tijolinhos e
// plataformas; segurando no ar, cai mais devagar.
function querendoCima(){
 return !!(E.botoes.cima||E.joy.y<-.55||E.teclas['w']);
}
function acaoPular(){
 if(!E||E.modo!=='jogando') return;
 var f=FASES[E.fase];
 // Combo do David: joystick para baixo + Pular = cajado vira cobra.
 if(agachando()&&f.poder){ lancarCobra(); return; }
 // Folga de toque no A12: pular logo depois da borda (coyote) ou
 // apertar um instante antes de pousar (buffer) também pula.
 if(E.jogador.noChao||E.tempo<=(E.coyoteAte||0))
  executarPulo(querendoCima());
 else E.puloBufferAte=E.tempo+.15;
}
function executarPulo(alto){
 E.jogador.vy=alto?950:770; E.jogador.noChao=false;
 E.coyoteAte=0; E.puloBufferAte=0;
 som(520,.12,'square');
}
// Sem bater em pessoa (David): o botão é Cobra — só assusta,
// o sujeito sai correndo. Antes do cajado, avisa sem voz.
function acaoCobra(){
 if(!E||E.modo!=='jogando') return;
 var f=FASES[E.fase];
 if(!f.poder){
  narrar('A cobra vem depois da sarça ardente. Por enquanto, pule e siga.');
  return;
 }
 lancarCobra();
}
function lancarCobra(){
 var j=E.jogador; j.atacando=.32;
 E.cobra={x:j.x+j.dir*40,dir:j.dir,tempo:0};
 som(880,.18,'sawtooth');
 E.inimigos.forEach(function(inimigo){
  if(inimigo.estado==='anda'&&Math.abs(inimigo.x-j.x)<520){
   inimigo.estado='foge';
   inimigo.dir=inimigo.x>=j.x?1:-1;
  }
 });
 var o=FASES[E.fase].objetivos[E.objetivoIdx];
 if(o&&o.acao==='cobra'&&
    Math.abs(o.x*FASES[E.fase].comprimento-j.x)<320){
  setTimeout(function(){ if(E&&E.modo==='jogando') dispararObjetivo(o); },450);
 }
}

// ===== Objetivos / cutscenes =====
function dispararObjetivo(o){
 var f=FASES[E.fase];
 E.objetivoIdx++;
 var efeito=o.efeito||'cut';
 if(efeito.indexOf('praga:')===0){
  E.pragasAtivas[efeito.slice(6)]=E.tempo;
  E.jogador.bracosAte=E.tempo+1.6;
  som(180,.5,'triangle');
 }
 if(efeito==='cajado') f.cajado=true;
 if(efeito==='arao') E.seguidores=Math.max(E.seguidores,1);
 if(efeito==='anciao') E.seguidores++;
 if(efeito==='egipcio') som(140,.35,'triangle');
 if(efeito==='cesto'||efeito==='mar'||efeito==='carruagem'||
    efeito==='sarça'){
  E.animacao={tipo:efeito,tempo:0};
 }
 mostrarCutscene(o);
 salvarSnapshot();
}
function mostrarCutscene(o){
 definirModo('cutscene');
 E.narracaoEl.style.display='none'; // um texto por vez na tela
 var d=E.dialogo; d.innerHTML='';
 d.appendChild(el('p','je-falante',o.falante||'Narrador'));
 d.appendChild(el('p','je-texto',o.texto));
 if(o.ref) d.appendChild(el('p','je-ref','Está escrito em '+o.ref));
 var linha=el('div','je-linha-botoes');
 var continuar=el('button','je-azul','Continuar');
 continuar.type='button';
 continuar.onclick=function(){
  pararVoz(); // pulou a fala: a voz para junto (igual ao jogo do Davi)
  d.style.display='none';
  E.animacao=null;
  definirModo('jogando');
  E.ultimoMovimento=E.tempo;
  E.maozinhaAte=E.tempo+3; // mãozinha aponta pra frente: go, go, go
  salvarSnapshot();
 };
 linha.appendChild(continuar);
 d.appendChild(linha);
 d.style.display='flex';
 falar(o.voz||o.texto); // narração apenas do texto bíblico
}

// ===== Atualização =====
function atualizar(dt){
 var f=FASES[E.fase],j=E.jogador;
 if(E.narracaoEl.style.display!=='none'&&E.tempo>E.narracaoAte){
  E.narracaoEl.style.display='none';
 }
 if(E.modo!=='jogando'){
  if(E.animacao) E.animacao.tempo+=dt;
  return;
 }
 var entrada=0;
 if(E.joy.ativo&&Math.abs(E.joy.x)>.18) entrada=E.joy.x;
 if(E.teclas['arrowleft']||E.teclas['a']) entrada=-1;
 if(E.teclas['arrowright']||E.teclas['d']) entrada=1;
 var correndo=E.botoes.correr||E.teclas['shift'];
 j.agachado=agachando()&&j.noChao;
 var velocidade=(correndo?300:195)*(j.agachado?.35:1);
 if(entrada!==0){
  j.x+=entrada*velocidade*dt;
  j.dir=entrada>0?1:-1;
  j.passo+=dt*(correndo?13:9);
  E.ultimoMovimento=E.tempo;
 }
 // Mãe de Moisés para na beira: não anda em cima do rio nem cruza.
 j.x=clamp(j.x,30,f.personagem==='mae'?f.comprimento*.972:
  f.comprimento+260);
 // Gravidade e chão (buraco = cai e volta ao ponto seguro).
 if(j.noChao) E.coyoteAte=E.tempo+.12;
 var gravidade=(!j.noChao&&j.vy>0&&querendoCima())?920:1380;
 var yAntes=j.y;
 j.vy=Math.max(-900,j.vy-gravidade*dt); j.y+=j.vy*dt;
 var alturaChao=0;
 E.blocos.forEach(function(bloco){
  if(bloco.quebrado) return;
  if(j.x>bloco.x-24&&j.x<bloco.x+80){
   var topo=bloco.y+52;
   // Andar por cima igual Mario (David): pouso varrido — caindo
   // rapido nao atravessa o tijolinho nem perde a janela de
   // pouso; em pe em cima, continua em cima andando.
   if(j.vy<=0&&yAntes>=topo-6&&j.y<=topo+8)
    alturaChao=Math.max(alturaChao,topo);
   // Bateu a cabeça no tijolinho: quebra. So quando a cabeca
   // cruza a base por baixo (pular do lado nao quebra nem trava).
   if(j.vy>0&&yAntes+96<=bloco.y+12&&j.y+96>bloco.y&&
      j.x>bloco.x-6&&j.x<bloco.x+58){
    bloco.quebrado=true; j.vy=-60;
    som(300,.1,'square');
    if(bloco.premio){
     narrar('Achou uma coisa escondida no tijolinho! 🕊️');
     som(990,.25,'sine');
    }
   }
  }
 });
 if(alturaChao>0&&j.vy<=0&&j.y<=alturaChao){
  j.y=alturaChao; j.vy=0; j.noChao=true;
 }else if(j.y<=0){
  if(chaoEm(j.x)){ j.y=0; j.vy=0; j.noChao=true; j.seguroX=j.x; }
  else if(j.y<-260){
   // Buraco mais perto atras dele (caindo correndo pode passar
   // da borda de la): volta pra antes DELE, nunca pra frente.
   var buraco=null;
   E.buracos.forEach(function(b){
    if(b.x<=j.x+40&&(!buraco||b.x>buraco.x)) buraco=b;
   });
   j.x=buraco?Math.max(60,buraco.x-170):j.seguroX;
   j.seguroX=j.x; j.y=0; j.vy=0; j.noChao=true;
   // Camera salta junto: sem isso o buraco ficava do lado dele
   // na tela, como se ja tivesse passado (teleporte visual).
   E.camX=clamp(j.x-E.visaoLargura*.38,0,
    Math.max(0,f.comprimento+400-E.visaoLargura));
   perderVida(2);
   if(E.modo==='jogando') narrar('Caiu no buraco! Volta aqui e pula com calma.');
  }else j.noChao=false;
 }else j.noChao=false;
 if(j.noChao&&E.tempo<=(E.puloBufferAte||0))
  executarPulo(querendoCima());
 // Espinhos: volta ao ponto seguro, sem perder ponto.
 if(j.noChao&&j.y===0){
  for(var i=0;i<E.espinhos.length;i++){
   var esp=E.espinhos[i];
   if(j.x>esp.x+8&&j.x<esp.x+esp.largura-8){
    j.x=Math.max(60,esp.x-120); j.seguroX=j.x;
    E.camX=clamp(j.x-E.visaoLargura*.38,0,
     Math.max(0,f.comprimento+400-E.visaoLargura));
    perderVida(2);
    if(E.modo==='jogando') narrar('Espinhos! Pule por cima deles.');
    som(200,.15,'square');
    break;
   }
  }
 }
 if(j.atacando>0) j.atacando-=dt;
 // Inimigos vêm andando; pisar em cima também afasta.
 E.inimigos.forEach(function(inimigo){
  if(inimigo.estado==='caiu') return;
  var dx=j.x-inimigo.x;
  if(inimigo.estado==='foge'){
   inimigo.x+=inimigo.dir*300*dt; inimigo.passo+=dt*14;
   return;
  }
  if(Math.abs(dx)<620){
   inimigo.dir=dx>0?1:-1;
   inimigo.x+=inimigo.dir*inimigo.vel*dt;
   inimigo.passo+=dt*8;
  }
  if(Math.abs(dx)<42&&j.y<50){
   if(j.vy<0&&j.y>26){ // pulou por cima: assusta e foge, sem bater
    inimigo.estado='foge'; inimigo.dir=inimigo.x>=j.x?1:-1;
    j.vy=420; som(700,.12,'square');
   }else{
    j.x=inimigo.x+(dx>=0?70:-70);
    perderVida(1);
    narrar(f.poder?'O egípcio te empurrou! Aperte Cobra para assustar.':'O egípcio te empurrou! Pule por cima dele.');
   }
  }
 });
 if(E.cobra){
  E.cobra.tempo+=dt;
  E.cobra.x+=E.cobra.dir*340*dt;
  if(E.cobra.tempo>1.4) E.cobra=null;
 }
 // Narração durante a fase.
 while(E.narracaoIdx<f.narracao.length&&
       j.x>=f.narracao[E.narracaoIdx][0]*f.comprimento){
  narrarBiblico(f.narracao[E.narracaoIdx][1],
   f.narracao[E.narracaoIdx][2]);
  E.narracaoIdx++;
 }
 // Objetivo alcançado (os de ação esperam o botão e seguram o
 // jogador ali perto, para ninguém passar e travar no fim).
 var o=f.objetivos[E.objetivoIdx];
 if(o&&o.acao) j.x=Math.min(j.x,o.x*f.comprimento+180);
 if(o&&!o.acao&&j.x>=o.x*f.comprimento) dispararObjetivo(o);
 // Easter egg escondido: +3 uma vez.
 if(E.eggFase&&!E.eggFase.coletado&&
    Math.abs(j.x-E.eggFase.x)<55){
  E.eggFase.coletado=true;
  var p=obterProgresso();
  if(p.eggs.indexOf(E.eggFase.id)<0){
   p.eggs.push(E.eggFase.id); p.pontos=(p.pontos||0)+3;
   salvarProgresso(p);
  }
  // Egg sem narração (David): aviso só visual, sem voz.
  E.narracaoEl.textContent='🥚 '+E.eggFase.nome+'! +3 pontos.';
  E.narracaoEl.style.display='block';
  E.narracaoAte=E.tempo+4;
  som(1175,.3,'sine');
 }
 // Mão de Deus: player enrolou 10s sem andar, aparece nas nuvens
 // indicando para onde ir (todas as fases).
 if(E.tempo-E.ultimoMovimento>10){
  var alvoX=o?o.x*f.comprimento:f.comprimento;
  E.maozinhaEl.style.display='block';
  E.maozinhaEl.style.transform=alvoX>=j.x?'':'scaleX(-1)';
 }else E.maozinhaEl.style.display='none';
 // Câmera segue, layout fixo.
 var alvoCam=clamp(j.x-E.visaoLargura*.38,0,
  Math.max(0,f.comprimento+400-E.visaoLargura));
 E.camX+=(alvoCam-E.camX)*Math.min(1,dt*7);
 // Fim da fase: bandeira depois do último objetivo.
 if((j.x>=f.comprimento||f.personagem==='mae')&&
    E.objetivoIdx>=f.objetivos.length){
  completarFase();
  return;
 }
 if(E.tempo-E.snapshotEm>2){ E.snapshotEm=E.tempo; salvarSnapshot(); }
}
function quadro(agora){
 if(!E||E.fechado) return;
 var dt=Math.min(.05,(agora-E.ultimoQuadro)/1000||0);
 E.ultimoQuadro=agora; E.tempo+=dt;
 atualizar(dt);
 // Fluidez A12: mapa/start cobrem o canvas e pause/aviso/
 // painel sao tela parada — desenha uma vez e nao gasta
 // quadro redesenhando atras do painel.
 var parado=E.modo==='mapa'||E.modo==='start'||
  E.modo==='pause'||E.modo==='aviso'||E.modo==='painel';
 if(!parado||E.modoDesenhado!==E.modo){
  desenhar(); E.modoDesenhado=E.modo;
 }
 E.raf=requestAnimationFrame(quadro);
}

// ===== Snapshot: voltar exatamente onde estava =====
function salvarSnapshot(){
 if(!E||E.fechado) return;
 if(E.modo!=='jogando'&&E.modo!=='cutscene') return;
 try{
  localStorage.setItem('rc_jogo_em_andamento',JSON.stringify({
   jogo:JOGO_ID,fase:E.fase,salvoEm:Date.now(),
   estado:{x:E.jogador.x,dir:E.jogador.dir,
    objetivoIdx:E.objetivoIdx,narracaoIdx:E.narracaoIdx,
    seguidores:E.seguidores,pragasAtivas:E.pragasAtivas,vida:E.vida,
    blocosQuebrados:E.blocos.filter(function(b){ return b.quebrado; })
     .map(function(b){ return b.id; }),
    eggColetado:!!(E.eggFase&&E.eggFase.coletado)}
  }));
 }catch(e){}
}
function limparSnapshot(){
 try{
  var snap=JSON.parse(localStorage.getItem('rc_jogo_em_andamento')||'null');
  if(snap&&snap.jogo===JOGO_ID)
   localStorage.removeItem('rc_jogo_em_andamento');
 }catch(e){}
}
function restaurarEstado(estado){
 if(!estado||typeof estado!=='object'){ mostrarMapa(); return; }
 var faseAtual=FASES[E.fase];
 if(isFinite(estado.x))
  E.jogador.x=clamp(estado.x,30,faseAtual.comprimento);
 if(estado.dir) E.jogador.dir=estado.dir<0?-1:1;
 E.jogador.seguroX=E.jogador.x;
 if(isFinite(estado.objetivoIdx))
  E.objetivoIdx=clamp(Math.floor(estado.objetivoIdx),0,
   faseAtual.objetivos.length);
 if(isFinite(estado.narracaoIdx))
  E.narracaoIdx=clamp(Math.floor(estado.narracaoIdx),0,
   faseAtual.narracao.length);
 if(isFinite(estado.seguidores))
  E.seguidores=clamp(Math.floor(estado.seguidores),0,60);
 if(estado.pragasAtivas) E.pragasAtivas=estado.pragasAtivas;
 if(isFinite(estado.vida)) E.vida=clamp(estado.vida,1,10);
 pintarVida();
 if(Array.isArray(estado.blocosQuebrados)){
  E.blocos.forEach(function(b){
   if(estado.blocosQuebrados.indexOf(b.id)>=0) b.quebrado=true;
  });
 }
 if(estado.eggColetado&&E.eggFase) E.eggFase.coletado=true;
 E.camX=clamp(E.jogador.x-E.visaoLargura*.38,0,
  Math.max(0,FASES[E.fase].comprimento-E.visaoLargura));
 definirModo('jogando');
 abrirPause(); // voltou: pausado, exatamente onde estava
}

// ===== Painéis / pause padrão / aviso ao criador =====
function recentrarTelaJogo(){
 if(document.documentElement) document.documentElement.scrollLeft=0;
 if(document.body) document.body.scrollLeft=0;
 if(window.scrollX) window.scrollTo(0,window.scrollY);
 if(E&&E.tela){ E.tela.style.left='0px'; E.tela.style.right='0px';
  E.tela.style.width=''; }
}
function ligarTecladoVisualEgito(){
 if(window.__rcTecladoVisualEgito||!window.visualViewport) return;
 window.__rcTecladoVisualEgito=true;
 function ajustar(){
  var vv=window.visualViewport;
  document.querySelectorAll('.je-tela').forEach(function(el){
   el.style.height=vv.height+'px'; el.style.top=vv.offsetTop+'px';
   el.style.bottom='auto'; el.style.left='0px';
   el.style.width=''; el.style.right='0px';
  });
 }
 window.visualViewport.addEventListener('resize',ajustar);
 window.visualViewport.addEventListener('scroll',ajustar);
}
function caixaPainel(){
 recentrarTelaJogo();
 if(window.requestAnimationFrame)
  requestAnimationFrame(recentrarTelaJogo);
 var painel=E.painel; painel.innerHTML='';
 var caixa=el('div','je-caixa');
 painel.appendChild(caixa);
 painel.style.display='flex';
 return caixa;
}
function fecharPainel(){
 recentrarTelaJogo();
 E.painel.style.display='none'; E.painel.innerHTML='';
}
function linhaBotoes(caixa,botoes){
 var linha=el('div','je-linha-botoes');
 botoes.forEach(function(b){
  var botao=el('button',b.classe||'je-azul',b.texto);
  botao.type='button'; botao.onclick=b.fn;
  linha.appendChild(botao);
 });
 caixa.appendChild(linha);
 return linha;
}
function caixaVersiculo(caixa,ref){
 var verso=el('div','je-verso');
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
 definirModo('painel');
 var caixa=caixaPainel();
 if(menu) caixa.className+=' je-menu-padrao';
 caixa.appendChild(el('h3','',titulo));
 caixa.appendChild(el('p','je-historia',texto));
 if(ref) caixaVersiculo(caixa,ref);
 if(menu) botoes.forEach(function(b){
  itemMenuCristao(caixa,b.icone||'continuar',b.texto,b.tipo,b.fn);
 });
 else linhaBotoes(caixa,botoes);
}
var ICONES_MENU_CRISTAO={
 continuar:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>',
 regras:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19a2 2 0 0 1 2-2h13"/></svg>',
 louvor:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V6l10-2v11"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="15" r="2.5"/></svg>',
 salvar:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><path d="M17 21v-8H7v8M7 3v5h8"/></svg>',
 avise:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.5 2.9.7a2 2 0 0 1 1.6 2z"/></svg>',
 mapa:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z"/><circle cx="12" cy="10" r="2.6"/></svg>',
 sair:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg>',
 voltar:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>'
};
function itemMenuCristao(caixa,icone,texto,tipo,fn){
 var b=el('button','je-menu-item'+(tipo?' '+tipo:''));
 b.type='button';
 b.innerHTML=ICONES_MENU_CRISTAO[icone]||'';
 b.appendChild(el('span','',texto));
 b.onclick=fn; caixa.appendChild(b);
 return b;
}
function botaoLouvorPause(reabrir){
 var estado=null;
 try{ estado=window.RC_MIDIA?window.RC_MIDIA.estadoAtual():null; }catch(e){}
 return {texto:estado&&estado.tocando?'Pausar o louvor':'Retomar o louvor',
  classe:'je-azul',fn:function(){
   try{ if(window.RC_MIDIA) window.RC_MIDIA.alternarPausa(); }catch(e){}
   if(reabrir) reabrir();
  }};
}
function voltarDoPause(){
 fecharPainel();
 var anterior=E.modoAntesPause;
 definirModo(anterior==='cutscene'||anterior==='mapa'||
  anterior==='start'?anterior:'jogando');
 E.ultimoMovimento=E.tempo;
 if(E.modo==='cutscene'){
  var o=FASES[E.fase].objetivos[E.objetivoIdx-1];
  if(o) falar(o.voz||o.texto);
 }
}
function abrirRegrasPause(){
 var fase=FASES[E.fase];
 var caixa=caixaPainel();
 caixa.className+=' je-menu-padrao';
 caixa.appendChild(el('h3','','Regras'));
 caixa.appendChild(el('p','je-menu-sub',TITULO));
 caixa.appendChild(el('p','je-menu-info',fase.titulo+' · '+fase.ref));
 caixa.appendChild(el('p','je-historia',
  'Ande com o joystick e use Pular, Cima, Cobra e Correr. '+
  'Segure Cima (ou joystick pra cima) e aperte Pular para ir pra cima, subindo nos tijolinhos. '+
  'Ninguém bate em pessoa: a Cobra só assusta e o sujeito foge. '+
  'A vida fica no cenário, em 5 espaços. '+
  'Cumpra o objetivo da fase e chegue na bandeira: 1 fase = 1 ponto.'));
 itemMenuCristao(caixa,'voltar','Voltar','destaque',
  function(){ abrirPause(true); });
}
function abrirPause(preservar){
 pararVoz(); // pausou: a voz para; ao voltar, a fala e relida
 if(!preservar) E.modoAntesPause=E.modo;
 definirModo('pause');
 var fase=FASES[E.fase];
 var caixa=caixaPainel();
 caixa.className+=' je-menu-padrao';
 caixa.appendChild(el('h3','','Menu'));
 caixa.appendChild(el('p','je-menu-sub',TITULO));
 caixa.appendChild(el('p','je-menu-info',fase.titulo+' · '+fase.ref));
 caixa.appendChild(el('p','je-menu-info',objetivoAtual()));
 itemMenuCristao(caixa,'continuar','Continuar','destaque',voltarDoPause);
 itemMenuCristao(caixa,'regras','Regras','',
  function(){ abrirRegrasPause(); });
 itemMenuCristao(caixa,'mapa','Mapa de fases','',function(){
  fecharPainel(); mostrarMapa();
 });
 var louvor=botaoLouvorPause(function(){ abrirPause(true); });
 itemMenuCristao(caixa,'louvor',louvor.texto,'',louvor.fn);
 itemMenuCristao(caixa,'salvar','Salvar','',function(){
  var p=obterProgresso();
  p.faseMaxima=Math.max(p.faseMaxima,E.fase);
  salvarProgresso(p); salvarSnapshot();
  mostrarPainelSimples('Progresso guardado',
   'Sua jornada esta guardada: voce continua da '+
   fase.titulo.toLowerCase()+', exatamente onde parou.',
   [{texto:'Continuar',tipo:'destaque',fn:voltarDoPause}],null,true);
 });
 itemMenuCristao(caixa,'avise','Avise o criador','',function(){
  abrirAvisoCriador(function(){ abrirPause(true); });
 });
 itemMenuCristao(caixa,'sair','Sair','sair',
  function(){ fecharInterno(true); });
}
function abrirAvisoCriador(voltarFn){
 definirModo('aviso');
 var fase=FASES[E.fase];
 var caixa=caixaPainel();
 caixa.className+=' je-menu-padrao';
 caixa.appendChild(el('h3','','Avise o criador'));
 caixa.appendChild(el('p','je-menu-sub',TITULO));
 caixa.appendChild(el('p','je-menu-info',
  'Fase: '+TITULO+' — '+fase.titulo+' ('+fase.ref+')'));
 caixa.appendChild(el('p','je-historia',
  'Encontrou um problema nesta fase? Escreva aqui que o criador do jogo recebe.'));
 var texto=document.createElement('textarea');
 texto.id='je-aviso-texto'; texto.rows=4;
 texto.placeholder='Digite o problema aqui...';
 caixa.appendChild(texto);
 var enviar=itemMenuCristao(caixa,'avise','Enviar aviso','destaque',null);
 enviar.onclick=function(){
  var msg=texto.value.trim();
  if(!msg){ texto.focus(); return; }
  enviar.disabled=true;
  var rotulo=enviar.querySelector('span');
  if(rotulo) rotulo.textContent='Enviando...';
  enviarAvisoCriador(msg,function(ok){
   mostrarPainelSimples(ok?'Aviso enviado':'Aviso guardado',
    ok?'Obrigado! O criador vai ver o problema nesta fase.'
      :'Sem conexao com o banco agora: o aviso ficou guardado neste aparelho e sobe depois.',
    [{texto:'Continuar',tipo:'destaque',fn:voltarFn}],null,true);
  });
 };
 itemMenuCristao(caixa,'voltar','Voltar','',voltarFn);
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
  cliente.from('avisos_criador').insert({usuario_id:conta.id,
   fase:registro.fase,referencia:registro.referencia,mensagem:msg})
   .then(function(resp){ cb(!resp.error); },function(){ cb(false); });
 }else cb(false);
}

// ===== Conclusão de fase / final =====
function completarFase(){
 var ultima=E.fase>=FASES.length-1;
 var p=obterProgresso();
 p.tentativas=(p.tentativas||0)+1;
 p.pontos=(p.pontos||0)+1; // 1 fase = 1 ponto, rejogar conta de novo
 if(ultima){
  p.concluiu=(p.concluiu||0)+1;
  p.faseMaxima=FASES.length-1;
  limparSnapshot();
 }else{
  p.faseMaxima=Math.max(p.faseMaxima||0,E.fase+1);
  try{
   localStorage.setItem('rc_jogo_em_andamento',JSON.stringify({
    jogo:JOGO_ID,fase:E.fase+1,estado:null,salvoEm:Date.now()}));
  }catch(e){}
 }
 salvarProgresso(p);
 if(ultima&&E.callbacks.aoConcluir){
  try{ E.callbacks.aoConcluir(JOGO_ID,p); }catch(e){}
 }
 som(784,.3,'triangle');
 setTimeout(function(){ som(1047,.4,'triangle'); },200);
 mostrarPainelFaseCompleta(ultima,p);
}
function mostrarPainelFaseCompleta(ultima,p){
 var fase=FASES[E.fase];
 pararVoz();
 definirModo('painel');
 var caixa=caixaPainel();
 caixa.appendChild(el('p','je-tag',
  TITULO.toUpperCase()+' · FASE '+(E.fase+1)+' DE '+FASES.length));
 caixa.appendChild(el('h3','',ultima?FINAL_TITULO:'Você passou de fase!'));
 if(ultima) caixa.appendChild(el('p','je-historia',FINAL_TEXTO));
 caixa.appendChild(el('p','je-objetivo',
  '+1 ponto · ⭐ '+p.pontos+' pontos'));
 caixaVersiculo(caixa,ultima?FINAL_REF:fase.ref);
 if(ultima){
  falar(FINAL_TEXTO); // so o texto biblico, sem o titulo
  linhaBotoes(caixa,[
   {texto:'Jogar de novo',classe:'je-verde',fn:function(){
     fecharPainel(); mostrarMapa();
    }},
   {texto:'Sair',classe:'je-preto',fn:function(){ fecharInterno(true); }}
  ]);
 }else{
  linhaBotoes(caixa,[
   {texto:'Próxima fase',classe:'je-verde',fn:function(){
     fecharPainel(); mostrarStart(E.fase+1);
    }},
   {texto:'Sair',classe:'je-preto',fn:function(){ fecharInterno(true); }}
  ]);
 }
}
function fecharInterno(limpar){
 if(!E||E.fechado) return;
 E.fechado=true;
 pararVoz();
 if(E.raf) cancelAnimationFrame(E.raf);
 E.ouvintes.forEach(function(o){
  try{ o[0].removeEventListener(o[1],o[2],o[3]); }catch(e){}
 });
 if(limpar) limparSnapshot();
 try{ if(document.fullscreenElement) document.exitFullscreen(); }catch(e){}
 try{ if(screen.orientation&&screen.orientation.unlock)
  screen.orientation.unlock(); }catch(e){}
 if(E.tela&&E.tela.parentNode) E.tela.remove();
 var aoSair=E.callbacks&&E.callbacks.aoSair;
 E=null;
 if(aoSair){ try{ aoSair(); }catch(e){} }
}

// ===== Desenho 2D leve (tudo no canvas, sem imagem) =====
var CHAO_Y=472;
function sx(wx){ return wx-E.camX; }
function desenhar(){
 if(!E||!E.ctx) return;
 var ctx=E.ctx;
 ctx.setTransform(E.dpr*E.escala,0,0,E.dpr*E.escala,0,0);
 var f=FASES[E.fase];
 desenharFundo(ctx,f);
 desenharChao(ctx,f);
 desenharObjetos(ctx,f);
 desenharNpcs(ctx,f);
 desenharSeguidores(ctx,f);
 desenharJogador(ctx,f);
 desenharPragas(ctx,f);
 if(E.animacao) desenharAnimacao(ctx,f);
}
function ret(ctx,x,y,l,a,cor){ ctx.fillStyle=cor; ctx.fillRect(x,y,l,a); }
function circulo(ctx,x,y,r,cor){
 ctx.fillStyle=cor; ctx.beginPath(); ctx.arc(x,y,r,0,6.2832); ctx.fill();
}
function desenharFundo(ctx,f){
 var larg=E.visaoLargura;
 var ceus={rio:['#8fd0f2','#e8f6ff'],palacio:['#f2d492','#fff3d6'],
  cidade:['#8fd0f2','#f6e3ae'],deserto:['#a8dcf5','#fbe7b0'],
  campo:['#8fd0f2','#e6f7d9'],'sarça':['#f5c98a','#fbe7b0'],
  caverna:['#3a2c22','#5a4632'],castelo:['#e8cf9a','#f7ead0'],
  mar:['#1a6fb8','#3fa7e0']};
 var cores=ceus[f.cenario]||ceus.cidade;
 var grad=ctx.createLinearGradient(0,0,0,540);
 grad.addColorStop(0,cores[0]); grad.addColorStop(1,cores[1]);
 ctx.fillStyle=grad; ctx.fillRect(0,0,larg,540);
 if(f.cenario==='mar'){
  // Parede de água inteira, de fora a fora, sem fresta (David):
  // o fundo todo é água, com peixes nadando dentro dela.
  ctx.fillStyle='rgba(10,80,150,.55)';
  ctx.fillRect(0,0,larg,CHAO_Y);
  ctx.fillStyle='rgba(255,255,255,.35)';
  for(var i=0;i<14;i++){
   var bx=((i*173-E.camX*.6)%(larg+80)+larg+80)%(larg+80)-40;
   var by=(i*67+E.tempo*22)%CHAO_Y;
   circulo(ctx,bx,CHAO_Y-by,3+(i%3)*2,'rgba(255,255,255,.35)');
  }
  for(var p=0;p<9;p++){
   var px=((p*211-E.camX*.85+E.tempo*(18+p*4))%(larg+160)+larg+160)%(larg+160)-80;
   var py=70+(p*47)%330+Math.sin(E.tempo*2+p)*8;
   desenharPeixe(ctx,px,py,p%2?1:-1,
    ['#ffb347','#ff7b7b','#ffe066','#7be0a3'][p%4]);
  }
  return;
 }
 if(f.cenario==='caverna'||f.cenario==='castelo'||f.cenario==='palacio'){
  // Interior desenhado (David: mapa): parede de blocos com faixa
  // azul/dourada, hieroglifos simples, colunas com capitel e base,
  // tocha com suporte — parallax leve, sem baixar imagem.
  var interior=f.cenario!=='caverna';
  if(interior){
   ret(ctx,0,0,larg,34,'#123a6d');
   ret(ctx,0,34,larg,7,'#d9a441');
   ctx.fillStyle='rgba(255,217,77,.9)';
   for(var hx=18-(E.camX*.2%64);hx<larg;hx+=64){
    circulo(ctx,hx,17,5,'rgba(255,217,77,.9)');
    ret(ctx,hx+16,9,4,16,'rgba(255,217,77,.75)');
    ret(ctx,hx+30,12,12,4,'rgba(255,217,77,.75)');
   }
   // Blocos da parede atras das colunas.
   ctx.strokeStyle='rgba(146,110,52,.35)'; ctx.lineWidth=2;
   for(var by=84;by<CHAO_Y;by+=64){
    ctx.beginPath(); ctx.moveTo(0,by); ctx.lineTo(larg,by); ctx.stroke();
   }
   for(var bx=-(E.camX*.35%128);bx<larg;bx+=128){
    ctx.beginPath(); ctx.moveTo(bx,64); ctx.lineTo(bx,CHAO_Y); ctx.stroke();
   }
  }
  var passo=260,desloc=-(E.camX*.35%passo);
  for(var cx=desloc-passo;cx<larg+passo;cx+=passo){
   var colCor=f.cenario==='caverna'?'#4a3828':'#e3c078';
   var colEsc=f.cenario==='caverna'?'#5a4632':'#b8933d';
   ret(ctx,cx+6,74,44,CHAO_Y-98,'rgba(90,60,20,.25)'); // sombra
   ret(ctx,cx,66,44,CHAO_Y-90,colCor);
   ret(ctx,cx,66,12,CHAO_Y-90,'rgba(255,255,255,.28)');
   ret(ctx,cx+34,66,10,CHAO_Y-90,'rgba(90,60,20,.28)');
   // Capitel de lotus + base.
   ctx.fillStyle=colEsc;
   ctx.beginPath();
   ctx.moveTo(cx-10,66); ctx.lineTo(cx+2,42); ctx.lineTo(cx+14,58);
   ctx.lineTo(cx+22,40); ctx.lineTo(cx+30,58); ctx.lineTo(cx+42,42);
   ctx.lineTo(cx+54,66); ctx.closePath(); ctx.fill();
   ret(ctx,cx-8,CHAO_Y-26,60,12,colEsc);
   ret(ctx,cx-14,CHAO_Y-14,72,14,colEsc);
   if(interior){
    // Tocha com suporte na parede entre as colunas.
    var tx=cx+130,trem=E.reduzido?0:Math.sin(E.tempo*7+cx)*2;
    circulo(ctx,tx,118+trem,26,'rgba(255,170,60,.22)');
    ret(ctx,tx-3,126,6,34,'#6b4a2a');
    ret(ctx,tx-9,120,18,10,'#8a5a33');
    ctx.fillStyle='#ff9f2e';
    ctx.beginPath();
    ctx.moveTo(tx-10,122); ctx.quadraticCurveTo(tx-4,96+trem,tx,88+trem);
    ctx.quadraticCurveTo(tx+5,98+trem,tx+10,122);
    ctx.closePath(); ctx.fill();
    circulo(ctx,tx,112+trem,6,'#ffd94d');
   }
  }
  return;
 }
 // Céu aberto: sol, nuvens, pirâmides/templos e cidade 2D ao fundo.
 circulo(ctx,larg-110,74,34,'#ffd94d');
 circulo(ctx,larg-110,74,46,'rgba(255,217,77,.25)');
 ctx.fillStyle='rgba(255,255,255,.92)';
 for(var nu=0;nu<4;nu++){
  var nx=((nu*337-E.camX*.12+E.tempo*5)%(larg+240)+larg+240)%(larg+240)-120;
  var ny=52+nu*30;
  circulo(ctx,nx,ny,24,'rgba(255,255,255,.92)');
  circulo(ctx,nx+28,ny+4,18,'rgba(255,255,255,.92)');
  circulo(ctx,nx-28,ny+5,17,'rgba(255,255,255,.92)');
 }
 // Colinas ao fundo (parallax Mario: cada camada anda numa
 // velocidade — nuvens devagar, colinas no meio, casas mais
 // rápido e o primeiro plano mais rápido ainda).
 ctx.fillStyle='rgba(120,170,110,.55)';
 ctx.beginPath(); ctx.moveTo(0,CHAO_Y);
 for(var hx2=0;hx2<=larg;hx2+=60)
  ctx.lineTo(hx2,CHAO_Y-70-Math.abs(Math.sin((hx2+E.camX*.3)*.006))*90);
 ctx.lineTo(larg,CHAO_Y); ctx.closePath(); ctx.fill();
 ctx.strokeStyle='rgba(60,70,90,.7)'; ctx.lineWidth=2.5; ctx.lineCap='round';
 for(var pass=0;pass<5;pass++){
  var pax=((pass*271-E.camX*.18+E.tempo*26)%(larg+120)+larg+120)%(larg+120)-60;
  var pay=64+(pass*37)%110+Math.sin(E.tempo*3+pass)*4;
  var asa=E.reduzido?0:Math.sin(E.tempo*9+pass*2)*5;
  ctx.beginPath();
  ctx.moveTo(pax-11,pay+asa); ctx.quadraticCurveTo(pax-4,pay-5,pax,pay);
  ctx.quadraticCurveTo(pax+4,pay-5,pax+11,pay+asa); ctx.stroke();
 }
 var passo2=520,desloc2=-(E.camX*.22%passo2);
 for(var px2=desloc2-passo2;px2<larg+passo2;px2+=passo2){
  ctx.fillStyle='rgba(217,185,106,.8)';
  ctx.beginPath();
  ctx.moveTo(px2,CHAO_Y); ctx.lineTo(px2+150,CHAO_Y-190);
  ctx.lineTo(px2+300,CHAO_Y); ctx.closePath(); ctx.fill();
  ret(ctx,px2+330,CHAO_Y-120,90,120,'rgba(201,162,90,.85)');
  ret(ctx,px2+345,CHAO_Y-150,60,30,'rgba(168,123,0,.85)');
 }
 var passo3=300,desloc3=-(E.camX*.45%passo3);
 for(var cx3=desloc3-passo3;cx3<larg+passo3;cx3+=passo3){
  ret(ctx,cx3,CHAO_Y-86,120,86,'rgba(232,207,154,.95)');
  ret(ctx,cx3+14,CHAO_Y-112,92,26,'rgba(201,162,90,.95)');
  ret(ctx,cx3+48,CHAO_Y-52,26,52,'rgba(120,84,40,.9)');
  ret(ctx,cx3+18,CHAO_Y-66,20,20,'rgba(90,60,20,.55)');
  ret(ctx,cx3+82,CHAO_Y-66,20,20,'rgba(90,60,20,.55)');
  // Palmeira entre as casas.
  var px3=cx3+168;
  ctx.strokeStyle='#7a5a2a'; ctx.lineWidth=8; ctx.lineCap='round';
  ctx.beginPath(); ctx.moveTo(px3,CHAO_Y);
  ctx.quadraticCurveTo(px3+10,CHAO_Y-70,px3+26,CHAO_Y-118); ctx.stroke();
  ctx.strokeStyle='#3d8a3a'; ctx.lineWidth=6;
  for(var fo=-2;fo<=2;fo++){
   ctx.beginPath(); ctx.moveTo(px3+26,CHAO_Y-118);
   ctx.quadraticCurveTo(px3+26+fo*26,CHAO_Y-142,
    px3+26+fo*44,CHAO_Y-112+Math.abs(fo)*8); ctx.stroke();
  }
  circulo(ctx,px3+20,CHAO_Y-112,6,'#a87b00');
  circulo(ctx,px3+32,CHAO_Y-110,6,'#a87b00');
 }
 if(f.cenario==='rio'){
  ret(ctx,0,CHAO_Y-6,larg,10,'#3fa7e0');
 }
 // Coluna de nuvem/fogo guiando na fuga.
 if(E.fase===17||E.fase===18){
  var colX=sx(E.jogador.x+520);
  ctx.fillStyle='rgba(255,255,255,.85)';
  for(var n=0;n<5;n++) circulo(ctx,colX+Math.sin(n*2)*16,90+n*52,34-n*3,'rgba(255,255,255,.8)');
  circulo(ctx,colX,330,16,'#ff9f2e');
 }
 // Arca de Noé ao fundo, uma única vez (easter egg da fase 4).
 if(E.fase===3){
  var arcaX=sx(.5*f.comprimento);
  if(arcaX>-260&&arcaX<larg+60){
   ctx.fillStyle='rgba(107,74,42,.75)';
   ctx.beginPath();
   ctx.moveTo(arcaX,CHAO_Y-70); ctx.lineTo(arcaX+190,CHAO_Y-70);
   ctx.lineTo(arcaX+160,CHAO_Y-30); ctx.lineTo(arcaX+30,CHAO_Y-30);
   ctx.closePath(); ctx.fill();
   ret(ctx,arcaX+55,CHAO_Y-112,84,44,'rgba(138,90,51,.75)');
  }
 }
}
function desenharPeixe(ctx,x,y,dir,cor){
 ctx.save(); ctx.translate(x,y); ctx.scale(dir,1);
 ctx.fillStyle=cor;
 ctx.beginPath(); ctx.ellipse(0,0,17,8,0,0,6.2832); ctx.fill();
 ctx.beginPath(); ctx.moveTo(-15,0); ctx.lineTo(-26,-8);
 ctx.lineTo(-26,8); ctx.closePath(); ctx.fill();
 circulo(ctx,9,-2,2,'#123');
 ctx.restore();
}
function desenharChao(ctx,f){
 var larg=E.visaoLargura;
 var inicio=Math.max(0,E.camX-60),fim=E.camX+larg+60;
 // Segmentos de chão cortados pelos buracos; calçada/terra alternam.
 var cortes=[[inicio,fim]];
 E.buracos.forEach(function(b){
  var novos=[];
  cortes.forEach(function(seg){
   if(b.x>seg[0]) novos.push([seg[0],Math.min(seg[1],b.x)]);
   if(b.x+b.largura<seg[1]) novos.push([Math.max(seg[0],b.x+b.largura),seg[1]]);
  });
  cortes=novos;
 });
 cortes.forEach(function(seg){
  for(var x=seg[0];x<seg[1];x+=160){
   var bloco=Math.floor(x/160);
   var calcada=f.cenario==='cidade'||f.cenario==='castelo'||
    f.cenario==='palacio'||bloco%3===0;
   var largSeg=Math.min(160,seg[1]-x);
   ret(ctx,sx(x),CHAO_Y,largSeg,540-CHAO_Y,
    f.cenario==='mar'?'#e8d9a8':calcada?'#c9b896':'#d9b96a');
   // Faixa de cima + junta dos blocos: piso desenhado, nao chapado.
   ret(ctx,sx(x),CHAO_Y,largSeg,9,'rgba(255,244,200,.75)');
   ret(ctx,sx(x),CHAO_Y+34,largSeg,3,'rgba(120,84,40,.35)');
   ret(ctx,sx(x),CHAO_Y,3,540-CHAO_Y,'rgba(120,84,40,.35)');
  }
 });
 // Buraco de verdade (David): fosso fundo escuro com parede de
 // terra, borda quebrada e pedrinhas — da pra ver de longe que
 // ali nao tem chao (antes era um retangulo chapado no piso).
 E.buracos.forEach(function(b){
  if(b.x+b.largura<inicio||b.x>fim) return;
  var bx=sx(b.x);
  var gradBur=ctx.createLinearGradient(0,CHAO_Y,0,540);
  gradBur.addColorStop(0,'#4a3319'); gradBur.addColorStop(.35,'#2b1d0e');
  gradBur.addColorStop(1,'#120b05');
  ctx.fillStyle=gradBur;
  ctx.fillRect(bx,CHAO_Y,b.largura,540-CHAO_Y);
  // Parede de terra dos dois lados do fosso.
  ctx.fillStyle='rgba(146,104,52,.9)';
  ctx.beginPath();
  ctx.moveTo(bx,CHAO_Y); ctx.lineTo(bx+16,CHAO_Y+26);
  ctx.lineTo(bx+10,540); ctx.lineTo(bx,540); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(bx+b.largura,CHAO_Y); ctx.lineTo(bx+b.largura-16,CHAO_Y+26);
  ctx.lineTo(bx+b.largura-10,540); ctx.lineTo(bx+b.largura,540);
  ctx.closePath(); ctx.fill();
  // Borda quebrada com pedrinhas nas beiradas.
  ctx.fillStyle='#8a6a3a';
  [[bx-8,7],[bx+4,5],[bx+b.largura-12,6],[bx+b.largura+2,7]]
  .forEach(function(pedra){
   ctx.beginPath();
   ctx.moveTo(pedra[0],CHAO_Y+2); ctx.lineTo(pedra[0]+pedra[1],CHAO_Y-6);
   ctx.lineTo(pedra[0]+pedra[1]*2,CHAO_Y+2); ctx.closePath(); ctx.fill();
  });
 });
 // Primeiro plano estilo Mario: tufos e pedrinhas na frente
 // do chão, andando mais rápido que a câmera ao caminhar.
 for(var fg=0;fg<26;fg++){
  var fx=((fg*113-E.camX*1.14)%(larg+90)+larg+90)%(larg+90)-45;
  if(fg%3===0){
   ctx.fillStyle='rgba(90,66,38,.85)';
   ctx.beginPath(); ctx.ellipse(fx,532,13,6,0,0,7); ctx.fill();
  }else{
   ctx.strokeStyle=f.cenario==='deserto'?'rgba(150,116,52,.9)':'rgba(62,130,52,.9)';
   ctx.lineWidth=3.5; ctx.lineCap='round';
   ctx.beginPath();
   ctx.moveTo(fx,540); ctx.lineTo(fx-7,518);
   ctx.moveTo(fx+5,540); ctx.lineTo(fx+6,514);
   ctx.moveTo(fx+10,540); ctx.lineTo(fx+18,520);
   ctx.stroke();
  }
 }
 // Espinhos.
 E.espinhos.forEach(function(esp){
  if(esp.x+esp.largura<inicio||esp.x>fim) return;
  ctx.fillStyle='#5b6b7a';
  for(var x=esp.x;x<esp.x+esp.largura;x+=22){
   ctx.beginPath();
   ctx.moveTo(sx(x),CHAO_Y); ctx.lineTo(sx(x+11),CHAO_Y-34);
   ctx.lineTo(sx(x+22),CHAO_Y); ctx.closePath(); ctx.fill();
  }
 });
}
function desenharObjetos(ctx,f){
 var inicio=E.camX-80,fim=E.camX+E.visaoLargura+80;
 // Tijolinhos dourados.
 E.blocos.forEach(function(bloco){
  if(bloco.quebrado||bloco.x+56<inicio||bloco.x>fim) return;
  var x=sx(bloco.x),y=CHAO_Y-bloco.y-52;
  ret(ctx,x,y,52,52,'#e8b93d');
  ret(ctx,x,y,52,8,'#a87b00'); ret(ctx,x,y+22,52,5,'#c9971f');
  ret(ctx,x+24,y,5,52,'#c9971f');
  ctx.fillStyle='#7a5a00'; ctx.font='bold 24px Arial';
  ctx.textAlign='center'; ctx.fillText('?',x+26,y+37);
 });
 // Easter egg escondido, discreto.
 if(E.eggFase&&!E.eggFase.coletado){
  var ex=sx(E.eggFase.x);
  if(ex>-60&&ex<E.visaoLargura+60){
   var flutua=E.reduzido?0:Math.sin(E.tempo*3)*5;
   ctx.font='30px Arial'; ctx.textAlign='center';
   ctx.fillText('🥚',ex,CHAO_Y-54+flutua);
  }
 }
 // Bandeira do fim da fase.
 var fx=sx(f.comprimento);
 if(fx>-80&&fx<E.visaoLargura+80){
  ret(ctx,fx,CHAO_Y-150,6,150,'#7a5a2a');
  ctx.fillStyle='#2e8a4f';
  ctx.beginPath(); ctx.moveTo(fx+6,CHAO_Y-150);
  ctx.lineTo(fx+66,CHAO_Y-132); ctx.lineTo(fx+6,CHAO_Y-114);
  ctx.closePath(); ctx.fill();
  ctx.font='26px Arial'; ctx.textAlign='center';
  ctx.fillText('✝️',fx+30,CHAO_Y-160);
 }
 // Sarça pegando fogo.
 if(f.cenario==='sarça'){
  var sarX=sx(.95*f.comprimento);
  if(sarX>-120&&sarX<E.visaoLargura+120){
   ctx.strokeStyle='#4a3319'; ctx.lineWidth=7;
   for(var g=-2;g<=2;g++){
    ctx.beginPath(); ctx.moveTo(sarX,CHAO_Y);
    ctx.quadraticCurveTo(sarX+g*22,CHAO_Y-70,sarX+g*38,CHAO_Y-118);
    ctx.stroke();
   }
   for(var ch=0;ch<7;ch++){
    var trem=E.reduzido?0:Math.sin(E.tempo*9+ch*2)*5;
    circulo(ctx,sarX-42+ch*14,CHAO_Y-92-Math.abs(ch-3)*-9+trem,
     17,'rgba(255,140,40,.85)');
    circulo(ctx,sarX-42+ch*14,CHAO_Y-104+trem,10,'rgba(255,217,77,.9)');
   }
  }
 }
 // Rio no fim da fase 1.
 if(f.cenario==='rio'){
  var rioX=sx(.975*f.comprimento);
  ret(ctx,rioX,CHAO_Y-4,E.visaoLargura,540-CHAO_Y+4,'#2e8fd0');
  ctx.fillStyle='rgba(255,255,255,.5)';
  for(var o=0;o<6;o++)
   ret(ctx,rioX+20+o*70,CHAO_Y+16+(o%3)*16,42,4,'rgba(255,255,255,.5)');
 }
 // Cobra do poder.
 if(E.cobra){
  var cobraX=sx(E.cobra.x),cobraY=CHAO_Y-16;
  ctx.strokeStyle='#2e8a4f'; ctx.lineWidth=9; ctx.lineCap='round';
  ctx.beginPath();
  for(var s=0;s<=4;s++){
   var px=cobraX-E.cobra.dir*s*20;
   var py=cobraY+Math.sin(E.tempo*14+s*1.6)*7;
   if(s===0) ctx.moveTo(px,py); else ctx.lineTo(px,py);
  }
  ctx.stroke();
  circulo(ctx,cobraX+E.cobra.dir*8,cobraY-8,9,'#2e8a4f');
  ctx.fillStyle='#c92b3a';
  ctx.fillRect(cobraX+E.cobra.dir*16,cobraY-10,12,3);
 }
}
function desenharPessoa(ctx,x,yBase,dir,passo,roupa,pele,opcoes){
 opcoes=opcoes||{};
 // Personagem maior e ilustrado (David): altura escala o boneco
 // inteiro (cabeca, tunica, bracos), nao so estica a tunica.
 var alt=78,esc=(opcoes.altura||96)/78;
 var balanco=opcoes.parado||E.reduzido?0:Math.sin(passo)*11;
 var agachado=opcoes.agachado?16:0;
 ctx.save(); ctx.translate(x,yBase); ctx.scale(dir*esc,esc);
 // Sombra no chão (ilustrado, sem pesar).
 ctx.fillStyle='rgba(60,40,10,.28)';
 ctx.beginPath(); ctx.ellipse(0,-2,24,6,0,0,6.2832); ctx.fill();
 // Pernas articuladas e sandália visíveis (Moisés quebrado,
 // David 28/12/2026: túnica até o chão escondia perna/pé e o
 // boneco deslizava sem andar). Barra da túnica no joelho;
 // vestido longo só na mãe (véu).
 var barra=opcoes.veu?-8:-30;
 ctx.strokeStyle=pele; ctx.lineWidth=9; ctx.lineCap='round';
 [balanco,-balanco].forEach(function(pe){
  ctx.beginPath(); ctx.moveTo(0,-36+agachado);
  ctx.lineTo(pe*.55,-19+agachado*.5); // joelho
  ctx.lineTo(pe,-4); ctx.stroke();
 });
 ctx.fillStyle='#8a5a33';
 ctx.fillRect(balanco-4,-6,16,5);
 ctx.fillRect(-balanco-4,-6,16,5);
 // Túnica ilustrada: degradê leve, gola, dobras e barra bordada.
 var grad=ctx.createLinearGradient(-15,0,17,0);
 grad.addColorStop(0,'rgba(0,0,0,.16)');
 grad.addColorStop(.5,'rgba(255,255,255,.07)');
 grad.addColorStop(1,'rgba(0,0,0,.24)');
 ctx.fillStyle=roupa;
 ctx.beginPath();
 ctx.moveTo(-16,barra); ctx.quadraticCurveTo(-14,-alt+30+agachado,-10,-alt+20+agachado);
 ctx.quadraticCurveTo(0,-alt+14+agachado,12,-alt+20+agachado);
 ctx.quadraticCurveTo(16,-alt+32+agachado,18,barra);
 ctx.quadraticCurveTo(0,barra+6,-16,barra); ctx.closePath(); ctx.fill();
 ctx.fillStyle=grad; ctx.fill();
 ctx.strokeStyle='rgba(0,0,0,.22)'; ctx.lineWidth=2; ctx.stroke();
 ctx.strokeStyle='rgba(0,0,0,.18)';
 [-7,0,7].forEach(function(dx){
  ctx.beginPath(); ctx.moveTo(dx,-alt+42+agachado);
  ctx.quadraticCurveTo(dx+balanco*.25,barra+14,dx+balanco*.45,barra+2); ctx.stroke();
 });
 ret(ctx,-15,barra-5,32,5,'#d9a441');
 ret(ctx,-13,-alt+38+agachado,28,7,'#a87b00');
 circulo(ctx,1,-alt+41+agachado,4,'#ffd94d');
 // Braços.
 ctx.strokeStyle=pele; ctx.lineWidth=7;
 var bracoY=-alt+30+agachado;
 if(opcoes.bracosCima){
  ctx.beginPath(); ctx.moveTo(8,bracoY); ctx.lineTo(24,bracoY-34); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-8,bracoY); ctx.lineTo(-24,bracoY-34); ctx.stroke();
 }else if(opcoes.atacando){
  ctx.beginPath(); ctx.moveTo(8,bracoY); ctx.lineTo(34,bracoY+6); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-8,bracoY); ctx.lineTo(-18,bracoY+24); ctx.stroke();
 }else if(opcoes.cajado){
  // Mão da frente segura o cajado (não flutua longe do corpo).
  ctx.beginPath(); ctx.moveTo(8,bracoY);
  ctx.lineTo(20,bracoY+22); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-8,bracoY);
  ctx.lineTo(-16-balanco*.6,bracoY+26); ctx.stroke();
 }else{
  ctx.beginPath(); ctx.moveTo(8,bracoY);
  ctx.lineTo(16+balanco*.6,bracoY+26); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-8,bracoY);
  ctx.lineTo(-16-balanco*.6,bracoY+26); ctx.stroke();
 }
 // Cabeça ilustrada: rosto, olho, nariz, cabelo e barba com volume.
 circulo(ctx,0,-alt+10+agachado,13,pele);
 ctx.fillStyle='rgba(255,255,255,.35)';
 ctx.beginPath(); ctx.ellipse(4,-alt+5+agachado,7,9,-.4,0,6.2832); ctx.fill();
 circulo(ctx,6,-alt+9+agachado,2.1,'#241610'); // olho
 circulo(ctx,6.7,-alt+8.2+agachado,.7,'#fff');
 ctx.strokeStyle='rgba(36,22,16,.8)'; ctx.lineWidth=1.7;
 ctx.beginPath(); ctx.moveTo(2.5,-alt+5+agachado);
 ctx.lineTo(9,-alt+4.4+agachado); ctx.stroke(); // sobrancelha
 ctx.strokeStyle='rgba(120,60,40,.75)'; ctx.lineWidth=1.5;
 ctx.beginPath(); ctx.moveTo(7,-alt+17+agachado);
 ctx.quadraticCurveTo(10,-alt+18.4+agachado,12.4,-alt+17+agachado);
 ctx.stroke(); // boca
 circulo(ctx,-4,-alt+11+agachado,3.2,pele); // orelha
 ctx.strokeStyle='rgba(90,50,20,.65)'; ctx.lineWidth=1.6;
 ctx.beginPath(); ctx.moveTo(11,-alt+10+agachado);
 ctx.lineTo(13,-alt+14+agachado); ctx.stroke(); // nariz
 // Cabelo atrás e no topo, sem cobrir o rosto (olho/nariz/boca
 // aparecem); barba só no queixo, abaixo da boca.
 ctx.fillStyle=opcoes.cabelo||'#3a2a18';
 ctx.beginPath(); ctx.arc(-2,-alt+7+agachado,13.5,2.7,5.9);
 ctx.quadraticCurveTo(-17,-alt+24+agachado,-13,-alt+34+agachado);
 ctx.quadraticCurveTo(-9,-alt+20+agachado,-8,-alt+8+agachado);
 ctx.quadraticCurveTo(-4,-alt-4+agachado,4,-alt-3+agachado);
 ctx.quadraticCurveTo(10,-alt+1+agachado,11,-alt+5+agachado);
 ctx.quadraticCurveTo(4,-alt+1+agachado,-2,-alt+2+agachado);
 ctx.closePath(); ctx.fill();
 if(opcoes.barba){
  ctx.beginPath();
  ctx.moveTo(-2,-alt+18+agachado);
  ctx.quadraticCurveTo(4,-alt+21+agachado,11,-alt+20+agachado);
  ctx.quadraticCurveTo(11,-alt+28+agachado,7,-alt+34+agachado);
  ctx.quadraticCurveTo(2,-alt+36+agachado,-1,-alt+30+agachado);
  ctx.quadraticCurveTo(-4,-alt+23+agachado,-2,-alt+18+agachado);
  ctx.fill();
 }
 if(opcoes.cajado){
  // Cajado na mão: haste passa pelo punho e a mão fecha por cima.
  var maoX=opcoes.atacando?34:20,maoY=bracoY+(opcoes.atacando?6:22);
  var topoX=opcoes.atacando?52:20;
  ctx.strokeStyle='#7a5a2a'; ctx.lineWidth=5;
  ctx.beginPath();
  ctx.moveTo(opcoes.atacando?26:20,-3);
  ctx.lineTo(topoX,-alt-14+agachado);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(topoX,-alt-18+agachado,7.5,0,6.2832); ctx.stroke();
  circulo(ctx,maoX,maoY,5,pele);
 }
 if(opcoes.bebe){
  circulo(ctx,22,bracoY+16,9,'#f2c49b');
  ret(ctx,10,bracoY+20,26,16,'#fff3d6');
 }
 if(opcoes.veu){
  // Veu da mae de Moises caindo pelos ombros.
  ctx.fillStyle=opcoes.veu;
  ctx.beginPath();
  ctx.arc(-1,-alt+7+agachado,15,3.4,6.1);
  ctx.quadraticCurveTo(-19,-alt+34+agachado,-13,-alt+44+agachado);
  ctx.quadraticCurveTo(-8,-alt+26+agachado,-7,-alt+8+agachado);
  ctx.quadraticCurveTo(2,-alt-6+agachado,11,-alt+2+agachado);
  ctx.quadraticCurveTo(15,-alt+16+agachado,13,-alt+30+agachado);
  ctx.quadraticCurveTo(9,-alt+18+agachado,8,-alt+6+agachado);
  ctx.closePath(); ctx.fill();
  ret(ctx,-13,-alt-4+agachado,26,5,'#d9a441');
 }
 if(opcoes.nemes){
  // Nemes egipcio: pano listrado azul/dourado dos soldados.
  ctx.fillStyle='#12568f';
  ctx.beginPath();
  ctx.moveTo(-14,-alt+2+agachado); ctx.lineTo(14,-alt+2+agachado);
  ctx.lineTo(17,-alt+30+agachado); ctx.lineTo(8,-alt+30+agachado);
  ctx.lineTo(7,-alt+12+agachado); ctx.lineTo(-7,-alt+12+agachado);
  ctx.lineTo(-8,-alt+30+agachado); ctx.lineTo(-17,-alt+30+agachado);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle='#d9a441'; ctx.lineWidth=2.4;
  [-11,-5,1,7,12].forEach(function(dx){
   ctx.beginPath(); ctx.moveTo(dx,-alt+3+agachado);
   ctx.lineTo(dx*1.25,-alt+29+agachado); ctx.stroke();
  });
  ret(ctx,-14,-alt-3+agachado,28,6,'#d9a441');
 }
 if(opcoes.coroa){
  ctx.fillStyle='#ffd94d';
  ctx.beginPath();
  ctx.moveTo(-13,-alt-2+agachado); ctx.lineTo(-13,-alt-18+agachado);
  ctx.lineTo(-5,-alt-8+agachado); ctx.lineTo(2,-alt-20+agachado);
  ctx.lineTo(9,-alt-8+agachado); ctx.lineTo(14,-alt-18+agachado);
  ctx.lineTo(14,-alt-2+agachado); ctx.closePath(); ctx.fill();
 }
 ctx.restore();
}
function desenharJogador(ctx,f){
 var j=E.jogador;
 var x=sx(j.x),y=CHAO_Y-j.y;
 if(f.personagem==='mae'){
  desenharPessoa(ctx,x,y,j.dir,j.passo,'#7a4a7a','#c98a5a',
   {bebe:true,cabelo:'#241610',veu:'#5b3a6b',altura:94,
    agachado:j.agachado});
 }else{
  desenharPessoa(ctx,x,y,j.dir,j.passo,'#12568f','#c98a5a',
   {altura:98,cajado:f.cajado||E.fase>=4,barba:E.fase>=4,
    atacando:j.atacando>0,agachado:j.agachado,
    bracosCima:E.tempo<(j.bracosAte||0)});
 }
}
function desenharSeguidores(ctx,f){
 var j=E.jogador;
 var total=Math.min(E.seguidores,10);
 for(var i=0;i<total;i++){
  var fx=j.x-(i+1)*64;
  if(fx<40) continue;
  var roupa=i===0&&E.fase>=8?'#2e7a4f':
   ['#8a5a33','#7a4a7a','#a83a3a','#3a6b8a'][i%4];
  desenharPessoa(ctx,sx(fx),CHAO_Y,1,j.passo-i*.7,roupa,'#c98a5a',
   {altura:88,barba:i<4});
 }
}
function desenharNpcs(ctx,f){
 // Egípcios hostis.
 E.inimigos.forEach(function(inimigo){
  var x=sx(inimigo.x);
  if(x<-90||x>E.visaoLargura+90) return;
  if(inimigo.estado==='caiu'){
   ctx.save(); ctx.translate(x,CHAO_Y-8); ctx.rotate(1.35);
   desenharPessoa(ctx,0,0,1,0,'#a83a3a','#a86a42',
    {parado:true,nemes:true,altura:94});
   ctx.restore();
  }else{
   desenharPessoa(ctx,x,CHAO_Y,inimigo.dir,inimigo.passo,
    '#a83a3a','#a86a42',{nemes:true,altura:94});
  }
 });
 // NPC do objetivo atual: Arão, ancião, Faraó no trono, egípcio.
 var o=f.objetivos[E.objetivoIdx];
 if(o){
  var ox=sx(o.x*f.comprimento);
  if(ox>-140&&ox<E.visaoLargura+140){
   if(o.efeito==='farao'){
    ret(ctx,ox+16,CHAO_Y-132,74,132,'#a87b00');
    ret(ctx,ox+8,CHAO_Y-148,90,24,'#ffd94d');
    desenharPessoa(ctx,ox+52,CHAO_Y-34,-1,0,'#7a1f2b','#a86a42',
     {parado:true,coroa:true,nemes:true,altura:100});
   }else if(o.efeito==='anciao'||o.efeito==='arao'){
    desenharPessoa(ctx,ox,CHAO_Y,-1,0,
     o.efeito==='arao'?'#2e7a4f':'#6b4a2a','#c98a5a',
     {parado:true,barba:true,cabelo:'#ddd',altura:94});
    ctx.font='22px Arial'; ctx.textAlign='center';
    ctx.fillText('❗',ox,CHAO_Y-104);
   }else if(o.efeito==='egipcio'){
    desenharPessoa(ctx,ox,CHAO_Y,-1,E.tempo*6,'#a83a3a','#a86a42',
     {nemes:true,altura:94});
    desenharPessoa(ctx,ox+64,CHAO_Y,-1,0,'#8a7a5a','#c98a5a',
     {parado:true,agachado:true});
    ctx.font='22px Arial'; ctx.textAlign='center';
    ctx.fillText('❗',ox,CHAO_Y-104);
   }
  }
 }
 // Ovelhas no campo do pastor.
 if(f.cenario==='campo'){
  for(var i=0;i<6;i++){
   var ovx=sx(900+i*2600+Math.sin(E.tempo+i)*30);
   if(ovx<-70||ovx>E.visaoLargura+70) continue;
   circulo(ctx,ovx,CHAO_Y-24,20,'#fff');
   circulo(ctx,ovx+20,CHAO_Y-30,10,'#4a3319');
   ret(ctx,ovx-12,CHAO_Y-14,5,14,'#4a3319');
   ret(ctx,ovx+8,CHAO_Y-14,5,14,'#4a3319');
  }
 }
}
function desenharPragas(ctx,f){
 var larg=E.visaoLargura,t=E.tempo;
 Object.keys(E.pragasAtivas).forEach(function(nome){
  var i,x,y;
  if(nome==='sangue'){
   ret(ctx,0,CHAO_Y-4,larg,540-CHAO_Y+4,'rgba(160,20,30,.75)');
  }else if(nome==='ras'){
   ctx.font='30px Arial'; ctx.textAlign='center';
   for(i=0;i<10;i++){
    x=((i*149-E.camX*.8)%(larg+80)+larg+80)%(larg+80)-40;
    y=CHAO_Y-14-Math.abs(Math.sin(t*5+i))*36;
    ctx.fillText('🐸',x,y);
   }
  }else if(nome==='piolhos'||nome==='moscas'||nome==='gafanhotos'){
   ctx.font=nome==='gafanhotos'?'26px Arial':'15px Arial';
   ctx.textAlign='center';
   for(i=0;i<22;i++){
    x=((i*97-E.camX*.7+t*(30+i*3))%(larg+60)+larg+60)%(larg+60)-30;
    y=60+(i*53)%330+Math.sin(t*6+i)*16;
    ctx.fillText(nome==='gafanhotos'?'🦗':'🪰',x,y);
   }
  }else if(nome==='peste'){
   ctx.font='34px Arial'; ctx.textAlign='center';
   for(i=0;i<5;i++){
    x=((i*263-E.camX*.8)%(larg+120)+larg+120)%(larg+120)-60;
    ctx.fillText('🐄',x,CHAO_Y-8);
    ctx.fillText('💀',x+26,CHAO_Y-52);
   }
  }else if(nome==='feridas'){
   ctx.font='24px Arial'; ctx.textAlign='center';
   for(i=0;i<8;i++){
    x=((i*181-E.camX*.8)%(larg+80)+larg+80)%(larg+80)-40;
    ctx.fillText('🤕',x,CHAO_Y-64);
   }
  }else if(nome==='pedra'){
   ctx.fillStyle='rgba(230,240,255,.9)';
   for(i=0;i<36;i++){
    x=((i*89-E.camX*.5+t*260)%(larg+60)+larg+60)%(larg+60)-30;
    y=(i*71+t*520)%CHAO_Y;
    circulo(ctx,x,y,5,'rgba(230,240,255,.9)');
   }
  }else if(nome==='trevas'){
   ret(ctx,0,0,larg,540,'rgba(4,6,18,.78)');
   var jx=sx(E.jogador.x);
   var luz=ctx.createRadialGradient(jx,CHAO_Y-60,20,jx,CHAO_Y-60,190);
   luz.addColorStop(0,'rgba(255,230,160,.5)');
   luz.addColorStop(1,'rgba(255,230,160,0)');
   ctx.fillStyle=luz; ctx.fillRect(0,0,larg,540);
  }else if(nome==='primogenito'){
   ret(ctx,0,0,larg,540,'rgba(20,10,40,.45)');
   circulo(ctx,larg-120,80,30,'#f5f0dc');
  }
 });
}
function desenharAnimacao(ctx,f){
 var a=E.animacao,t=a.tempo,larg=E.visaoLargura;
 if(a.tipo==='cesto'){
  var cx=sx(.97*f.comprimento)+Math.min(320,t*70);
  ret(ctx,cx,CHAO_Y+22,58,26,'#b5651d');
  ret(ctx,cx+4,CHAO_Y+14,50,12,'#d9a05a');
  circulo(ctx,cx+29,CHAO_Y+12,10,'#f2c49b');
 }else if(a.tipo==='carruagem'){
  for(var i=0;i<3;i++){
   var x=sx(E.jogador.x-620+i*170)+Math.min(420,t*150);
   desenharCarruagem(ctx,x,CHAO_Y);
  }
 }else if(a.tipo==='mar'){
  // Água voltando sobre os egípcios com cavalos.
  var onda=Math.min(larg,t*260);
  ret(ctx,0,0,onda,CHAO_Y,'rgba(20,110,190,.65)');
  desenharCarruagem(ctx,onda-190,CHAO_Y-30);
  desenharCarruagem(ctx,onda-360,CHAO_Y-70);
  ctx.fillStyle='rgba(255,255,255,.8)';
  for(var e=0;e<10;e++)
   circulo(ctx,onda-20-e*36,60+e*38,14,'rgba(255,255,255,.55)');
 }else if(a.tipo==='sarça'){
  var jx=sx(E.jogador.x);
  var luz=ctx.createRadialGradient(jx,CHAO_Y-90,10,jx,CHAO_Y-90,260);
  luz.addColorStop(0,'rgba(255,220,130,.65)');
  luz.addColorStop(1,'rgba(255,220,130,0)');
  ctx.fillStyle=luz; ctx.fillRect(0,0,larg,540);
 }
}
function desenharCarruagem(ctx,x,yBase){
 ctx.fillStyle='#6b4a2a';
 ctx.beginPath(); ctx.ellipse(x+52,yBase-44,34,18,0,0,6.2832); ctx.fill();
 circulo(ctx,x+88,yBase-62,13,'#6b4a2a');
 ret(ctx,x+76,yBase-72,26,10,'#4a3319');
 ctx.strokeStyle='#4a3319'; ctx.lineWidth=6; ctx.lineCap='round';
 [[34,-26,22,0],[48,-26,42,0],[66,-26,78,0],[78,-26,92,0]]
 .forEach(function(p){
  ctx.beginPath(); ctx.moveTo(x+p[0],yBase+p[1]);
  ctx.lineTo(x+p[2],yBase+p[3]); ctx.stroke();
 });
 ret(ctx,x-52,yBase-58,56,38,'#a83a3a');
 circulo(ctx,x-24,yBase-16,17,'#3a2a18');
 circulo(ctx,x-24,yBase-16,7,'#d9b96a');
 desenharPessoa(ctx,x-24,yBase-20,1,0,'#7a1f2b','#a86a42',
  {parado:true,altura:66});
}

// ===== API pública =====
window.iniciarJogoEgito=iniciarJogoEgito;
window.fecharJogoEgito=function(){ fecharInterno(true); };
window.JOGO_EGITO_DADOS={
 id:JOGO_ID,titulo:TITULO,descricao:DESCRICAO,
 etapas:ETAPAS,
 fases:FASES.map(function(f){
  return {titulo:f.titulo,ref:f.ref,etapa:f.etapa};
 }),
 iniciar:iniciarJogoEgito
};
})();
