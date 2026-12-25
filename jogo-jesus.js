// ===== Ministério de Jesus — mapa aberto estilo Minecraft =====
// Mundo aberto em canvas (projecao 3D propria, sem biblioteca): joystick no
// celular deitado em tela cheia, camera que gira arrastando o dedo, missoes
// na ordem dos evangelhos, cutscenes com voz e versiculo, do batismo no
// Jordao ate a Santa Ceia. Textos conferidos com as referencias citadas.
(function(){
'use strict';
var MUNDO={largura:260,altura:180};
function missoesJesus(){
 // tipo: falar | coletar | entregar | ensinar | encontrar | atravessar
 return [
 // ---------- ANO 1 ----------
 {ano:1,titulo:'O batismo no Jordão',ref:'Mateus 3:13-17',tipo:'falar',inicio:[196,96],alvo:[206,88],npc:'João Batista',cor:'#8a6d3b',
  objetivo:'Vá até João Batista, no rio Jordão.',
  falas:[['João Batista','Eu preciso ser batizado por ti, e tu vens a mim?'],['Jesus','Deixa por agora, porque assim nos convém cumprir toda a justiça.'],['Narrador','E eis uma voz dos céus, que dizia: Este é o meu Filho amado, em quem me comprazo.']],
  versiculo:'"Este é o meu Filho amado, em quem me comprazo." — Mateus 3:17'},
 {ano:1,titulo:'A tentação no deserto',ref:'Mateus 4:1-11',tipo:'coletar',inicio:[150,140],alvo:[150,150],itens:3,itemNome:'"Está escrito"',perigo:2,
  objetivo:'No deserto, colete os 3 "Está escrito" e desvie das tentações.',
  falas:[['Jesus','Nem só de pão viverá o homem, mas de toda palavra que sai da boca de Deus.'],['Jesus','Também está escrito: Não tentarás o Senhor teu Deus.'],['Jesus','Vai-te, Satanás, porque está escrito: Ao Senhor teu Deus adorarás, e só a ele servirás.']],
  versiculo:'"Ao Senhor teu Deus adorarás, e só a ele servirás." — Mateus 4:10'},
 {ano:1,titulo:'Simão e André no barco',ref:'Mateus 4:18-20',tipo:'falar',inicio:[96,84],alvo:[88,72],npc:'Simão e André',cor:'#3a6b8a',
  objetivo:'Chegue ao barco no lago e chame Simão e André.',
  falas:[['Jesus','Vinde após mim, e eu vos farei pescadores de homens.'],['Narrador','E eles, deixando logo as redes, seguiram-no.']],
  versiculo:'"Vinde após mim, e eu vos farei pescadores de homens." — Mateus 4:19'},
 {ano:1,titulo:'Tiago e João remendam as redes',ref:'Mateus 4:21-22',tipo:'falar',inicio:[88,72],alvo:[76,64],npc:'Tiago e João',cor:'#5b7a3a',
  objetivo:'Chame Tiago e João, filhos de Zebedeu.',
  falas:[['Jesus','Segui-me.'],['Narrador','E eles, deixando logo o barco e seu pai, seguiram-no.']],
  versiculo:'"Deixando logo o barco e seu pai, seguiram-no." — Mateus 4:22'},
 {ano:1,titulo:'Filipe e Natanael debaixo da figueira',ref:'João 1:43-51',tipo:'encontrar',inicio:[112,96],alvo:[124,104],npc:'Natanael',cor:'#7a5a2e',
  objetivo:'Encontre Natanael debaixo da figueira.',
  falas:[['Filipe','Achamos aquele de quem Moisés escreveu na lei: Jesus, o filho de José, de Nazaré.'],['Natanael','Pode vir alguma coisa boa de Nazaré?'],['Jesus','Eis aqui um verdadeiro israelita, em quem não há dolo. Antes que Filipe te chamasse, estando tu debaixo da figueira, te vi.'],['Natanael','Rabi, tu és o Filho de Deus; tu és o Rei de Israel.']],
  versiculo:'"Antes que Filipe te chamasse, estando tu debaixo da figueira, te vi." — João 1:48'},
 {ano:1,titulo:'As bodas de Caná',ref:'João 2:1-11',tipo:'entregar',inicio:[118,84],alvo:[112,78],itens:3,itemNome:'talha de água',entrega:[126,76],npc:'Mestre-sala',cor:'#7a3b69',
  objetivo:'Encha as 3 talhas de água e leve ao mestre-sala da festa.',
  falas:[['Maria','Eles não têm vinho. Fazei tudo quanto ele vos disser.'],['Jesus','Enchei de água estas talhas. Agora tirai e levai ao mestre-sala.'],['Narrador','E o mestre-sala provou a água feita vinho. Este princípio de sinais fez Jesus em Caná da Galileia.']],
  versiculo:'"Este princípio de sinais fez Jesus em Caná da Galileia, e manifestou a sua glória." — João 2:11'},
 {ano:1,titulo:'Nicodemos à noite',ref:'João 3:1-21',tipo:'falar',inicio:[222,70],alvo:[230,64],npc:'Nicodemos',cor:'#4a4a6b',noite:true,
  objetivo:'Receba Nicodemos, que veio de noite.',
  falas:[['Nicodemos','Rabi, bem sabemos que és Mestre, vindo de Deus.'],['Jesus','Na verdade, na verdade te digo que aquele que não nascer de novo não pode ver o reino de Deus.'],['Jesus','Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito, para que todo aquele que nele crê não pereça, mas tenha a vida eterna.']],
  versiculo:'"Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito." — João 3:16'},
 {ano:1,titulo:'A samaritana no poço',ref:'João 4:5-30',tipo:'falar',inicio:[170,110],alvo:[176,104],npc:'Mulher samaritana',cor:'#a04a6b',
  objetivo:'Vá ao poço de Jacó e fale com a samaritana.',
  falas:[['Jesus','Dá-me de beber. Se tu conheceras o dom de Deus, tu lhe pedirias, e ele te daria água viva.'],['Jesus','Aquele que beber da água que eu lhe der nunca terá sede; porque a água que eu lhe der se fará nele uma fonte de água que salte para a vida eterna.'],['Mulher samaritana','Senhor, dá-me dessa água, para que eu não tenha sede.']],
  versiculo:'"A água que eu lhe der se fará nele uma fonte de água que salte para a vida eterna." — João 4:14'},
 {ano:1,titulo:'A pesca milagrosa',ref:'Lucas 5:1-11',tipo:'coletar',inicio:[84,80],alvo:[70,62],itens:5,itemNome:'peixe',
  objetivo:'Lance a rede: colete os peixes no lago.',
  falas:[['Simão Pedro','Mestre, havendo trabalhado toda a noite, nada apanhamos; mas, sobre a tua palavra, lançarei a rede.'],['Narrador','E, fazendo assim, colheram uma grande quantidade de peixes, e rompia-se-lhes a rede.'],['Jesus','Não temas; de agora em diante serás pescador de homens.']],
  versiculo:'"Sobre a tua palavra, lançarei a rede." — Lucas 5:5'},
 {ano:1,titulo:'O paralítico pelo telhado',ref:'Marcos 2:1-12',tipo:'falar',inicio:[104,92],alvo:[110,88],npc:'Paralítico',cor:'#6b4a2e',
  objetivo:'Receba o paralítico descido pelo telhado.',
  falas:[['Jesus','Filho, perdoados estão os teus pecados.'],['Jesus','Para que saibais que o Filho do homem tem na terra poder para perdoar pecados: a ti te digo, levanta-te, toma o teu leito, e vai para tua casa.'],['Narrador','E ele se levantou, tomou o leito e saiu diante de todos.']],
  versiculo:'"Levanta-te, toma o teu leito, e vai para tua casa." — Marcos 2:11'},
 {ano:1,titulo:'O chamado de Mateus',ref:'Mateus 9:9-13',tipo:'falar',inicio:[100,100],alvo:[94,104],npc:'Mateus',cor:'#2e5a6b',
  objetivo:'Chame Mateus na coletoria.',
  falas:[['Jesus','Segue-me.'],['Narrador','E ele, levantando-se, o seguiu.'],['Jesus','Não necessitam de médico os sãos, mas sim os doentes. Eu não vim a chamar os justos, mas os pecadores, ao arrependimento.']],
  versiculo:'"Eu não vim a chamar os justos, mas os pecadores, ao arrependimento." — Mateus 9:13'},
 {ano:1,titulo:'Os doze apóstolos',ref:'Mateus 10:1-4',tipo:'ensinar',inicio:[120,60],alvo:[128,52],
  objetivo:'Suba ao monte, junte a multidão e aperte Ensinar.',
  falas:[['Narrador','E, chamando os seus doze discípulos, deu-lhes poder sobre os espíritos imundos, para os expulsarem, e para curarem toda enfermidade.'],['Jesus','Não ireis pelo caminho dos gentios; mas ide antes às ovelhas perdidas da casa de Israel. E, indo, pregai, dizendo: É chegado o reino dos céus.']],
  versiculo:'"É chegado o reino dos céus." — Mateus 10:7'},
 // ---------- ANO 2 ----------
 {ano:2,titulo:'O Sermão do Monte',ref:'Mateus 5-7',tipo:'ensinar',inicio:[122,58],alvo:[132,46],
  objetivo:'A multidão espera no monte. Aperte Ensinar.',
  falas:[['Jesus','Bem-aventurados os pobres de espírito, porque deles é o reino dos céus. Bem-aventurados os que choram, porque eles serão consolados.'],['Jesus','Vós sois a luz do mundo. Assim resplandeça a vossa luz diante dos homens.'],['Jesus','Buscai primeiro o reino de Deus, e a sua justiça, e todas estas coisas vos serão acrescentadas.']],
  versiculo:'"Buscai primeiro o reino de Deus, e a sua justiça." — Mateus 6:33'},
 {ano:2,titulo:'O servo do centurião',ref:'Mateus 8:5-13',tipo:'falar',inicio:[108,78],alvo:[102,72],npc:'Centurião',cor:'#6b2d2d',
  objetivo:'Ouça o centurião em Cafarnaum.',
  falas:[['Centurião','Senhor, não sou digno de que entres debaixo do meu telhado, mas dize somente uma palavra, e o meu criado há de sarar.'],['Jesus','Em verdade vos digo que nem mesmo em Israel encontrei tanta fé. Vai, e como creste te seja feito.']],
  versiculo:'"Nem mesmo em Israel encontrei tanta fé." — Mateus 8:10'},
 {ano:2,titulo:'A tempestade acalmada',ref:'Marcos 4:35-41',tipo:'atravessar',inicio:[92,66],alvo:[52,44],perigo:3,
  objetivo:'Atravesse o lago em meio à tempestade até o outro lado.',
  falas:[['Discípulos','Mestre, não se te dá que pereçamos?'],['Jesus','Cala-te, aquieta-te.'],['Narrador','E o vento se aquietou, e houve grande bonança. Por que sois tão tímidos? Ainda não tendes fé?']],
  versiculo:'"Cala-te, aquieta-te." — Marcos 4:39'},
 {ano:2,titulo:'A filha de Jairo',ref:'Marcos 5:21-43',tipo:'falar',inicio:[98,88],alvo:[104,94],npc:'Jairo',cor:'#3a5a3a',
  objetivo:'Vá com Jairo até a casa dele.',
  falas:[['Jairo','Minha filha está morrendo; rogo-te que venhas e lhe imponhas as mãos, para que sare, e viva.'],['Jesus','Não temas, crê somente. Talita cumi: Menina, a ti te digo, levanta-te.'],['Narrador','E logo a menina se levantou, e andava, pois já tinha doze anos.']],
  versiculo:'"Não temas, crê somente." — Marcos 5:36'},
 {ano:2,titulo:'A multiplicação dos pães',ref:'João 6:1-14',tipo:'entregar',inicio:[60,36],alvo:[56,32],itens:5,itemNome:'pão e peixe',entrega:[68,40],npc:'Multidão',cor:'#8a6d3b',
  objetivo:'Recolha os pães e peixes e distribua à multidão.',
  falas:[['André','Está aqui um rapaz que tem cinco pães de cevada e dois peixinhos; mas que é isto para tantos?'],['Jesus','Fazei assentar os homens.'],['Narrador','E Jesus tomou os pães, e, havendo dado graças, repartiu-os. E comeram cerca de cinco mil homens.']],
  versiculo:'"E comeram cerca de cinco mil homens." — João 6:10'},
 {ano:2,titulo:'Andando sobre as águas',ref:'Mateus 14:22-33',tipo:'atravessar',inicio:[56,44],alvo:[86,66],perigo:3,noite:true,
  objetivo:'Atravesse o mar andando sobre as águas até o barco.',
  falas:[['Discípulos','É um fantasma!'],['Jesus','Tende bom ânimo, sou eu, não temais.'],['Pedro','Senhor, salva-me!'],['Jesus','Homem de pouca fé, por que duvidaste?']],
  versiculo:'"Tende bom ânimo, sou eu, não temais." — Mateus 14:27'},
 {ano:2,titulo:'A transfiguração',ref:'Mateus 17:1-8',tipo:'falar',inicio:[136,40],alvo:[142,30],npc:'Pedro, Tiago e João',cor:'#d9c98a',
  objetivo:'Suba ao alto monte com Pedro, Tiago e João.',
  falas:[['Narrador','E transfigurou-se diante deles; e o seu rosto resplandeceu como o sol, e as suas vestes se tornaram brancas como a luz.'],['Pedro','Senhor, bom é estarmos aqui.'],['Narrador','Eis uma voz da nuvem, que dizia: Este é o meu Filho amado, em quem me comprazo; escutai-o.']],
  versiculo:'"Este é o meu Filho amado, em quem me comprazo; escutai-o." — Mateus 17:5'},
 {ano:2,titulo:'O bom samaritano',ref:'Lucas 10:25-37',tipo:'entregar',inicio:[196,120],alvo:[188,126],itens:1,itemNome:'azeite e vinho',entrega:[202,132],npc:'Homem ferido',cor:'#7a4a21',
  objetivo:'Pegue o azeite e o vinho e socorra o homem ferido no caminho.',
  falas:[['Jesus','Certo homem descia de Jerusalém para Jericó, e caiu nas mãos dos salteadores. Um samaritano, que ia de viagem, chegou ao pé dele e, vendo-o, moveu-se de íntima compaixão.'],['Jesus','Qual, pois, destes três te parece que foi o próximo daquele que caiu nas mãos dos salteadores? Vai, e faze da mesma maneira.']],
  versiculo:'"Vai, e faze da mesma maneira." — Lucas 10:37'},
 {ano:2,titulo:'A ovelha perdida',ref:'Lucas 15:3-7',tipo:'encontrar',inicio:[140,96],alvo:[158,84],npc:'Ovelha perdida',cor:'#f2ead8',ovelha:true,
  objetivo:'Encontre a ovelha perdida guiado pelo "bééé" e carregue-a de volta.',
  falas:[['Jesus','Qual de vós, tendo cem ovelhas, e perdendo uma delas, não deixa no deserto as noventa e nove, e não vai após a perdida até que venha a achá-la?'],['Jesus','Achei a minha ovelha perdida. Digo-vos que assim haverá maior alegria no céu por um pecador que se arrepende.']],
  versiculo:'"Haverá maior alegria no céu por um pecador que se arrepende." — Lucas 15:7'},
 {ano:2,titulo:'O filho pródigo',ref:'Lucas 15:11-32',tipo:'falar',inicio:[146,108],alvo:[152,114],npc:'Pai do pródigo',cor:'#5a6b7a',
  objetivo:'Conte a parábola junto à casa do pai.',
  falas:[['Jesus','Um homem tinha dois filhos. O mais novo partiu para uma terra longínqua e ali desperdiçou os seus bens. Caindo em si, disse: Levantar-me-ei, e irei ter com meu pai.'],['Jesus','E, levantando-se, foi para seu pai; e, quando ainda estava longe, avistou-o seu pai, e moveu-se de íntima compaixão, e, correndo, lançou-se-lhe ao pescoço, e o beijou.'],['Jesus','Porque este meu filho estava morto, e reviveu; tinha-se perdido, e foi achado.']],
  versiculo:'"Este meu filho estava morto, e reviveu; tinha-se perdido, e foi achado." — Lucas 15:24'},
 {ano:2,titulo:'Os dez leprosos',ref:'Lucas 17:11-19',tipo:'falar',inicio:[182,96],alvo:[188,90],npc:'Dez leprosos',cor:'#9a8a6a',
  objetivo:'Ouça os dez leprosos no caminho.',
  falas:[['Dez leprosos','Jesus, Mestre, tem misericórdia de nós!'],['Jesus','Ide, e mostrai-vos aos sacerdotes.'],['Narrador','E aconteceu que, indo eles, ficaram limpos. E um deles, vendo que estava são, voltou, glorificando a Deus em alta voz.'],['Jesus','Não foram dez os limpos? E onde estão os nove? A tua fé te salvou.']],
  versiculo:'"A tua fé te salvou." — Lucas 17:19'},
 {ano:2,titulo:'O jovem rico',ref:'Marcos 10:17-27',tipo:'falar',inicio:[190,132],alvo:[196,138],npc:'Jovem rico',cor:'#7a2d5b',
  objetivo:'Ouça o jovem rico no caminho.',
  falas:[['Jovem rico','Bom Mestre, que farei para herdar a vida eterna?'],['Jesus','Falta-te uma coisa: vai, vende tudo quanto tens, e dá-o aos pobres, e terás um tesouro no céu; e vem, toma a cruz, e segue-me.'],['Jesus','Para os homens é impossível, mas não para Deus, porque para Deus todas as coisas são possíveis.']],
  versiculo:'"Para Deus todas as coisas são possíveis." — Marcos 10:27'},
 // ---------- ANO 3 ----------
 {ano:3,titulo:'Lázaro, vem para fora',ref:'João 11:1-44',tipo:'falar',inicio:[214,96],alvo:[220,102],npc:'Marta e Maria',cor:'#5b4a7a',
  objetivo:'Vá a Betânia, à casa de Marta e Maria.',
  falas:[['Marta','Senhor, se tu estivesses aqui, meu irmão não teria morrido.'],['Jesus','Eu sou a ressurreição e a vida; quem crê em mim, ainda que esteja morto, viverá.'],['Narrador','Jesus chorou. E clamou com grande voz: Lázaro, vem para fora! E o defunto saiu.']],
  versiculo:'"Eu sou a ressurreição e a vida." — João 11:25'},
 {ano:3,titulo:'Zaqueu na árvore',ref:'Lucas 19:1-10',tipo:'encontrar',inicio:[204,116],alvo:[212,110],npc:'Zaqueu',cor:'#2e7a5a',
  objetivo:'Encontre Zaqueu escondido na figueira brava.',
  falas:[['Jesus','Zaqueu, desce depressa, porque hoje me convém pousar em tua casa.'],['Zaqueu','Senhor, eis que eu dou aos pobres metade dos meus bens; e, se nalguma coisa tenho defraudado alguém, o restituo quadruplicado.'],['Jesus','Hoje veio a salvação a esta casa, porque o Filho do homem veio buscar e salvar o que se havia perdido.']],
  versiculo:'"O Filho do homem veio buscar e salvar o que se havia perdido." — Lucas 19:10'},
 {ano:3,titulo:'Bartimeu, o cego',ref:'Marcos 10:46-52',tipo:'falar',inicio:[200,124],alvo:[206,120],npc:'Bartimeu',cor:'#6b5a3a',
  objetivo:'Ouça Bartimeu à beira do caminho.',
  falas:[['Bartimeu','Jesus, Filho de Davi, tem misericórdia de mim!'],['Jesus','Que queres que te faça?'],['Bartimeu','Mestre, que eu tenha vista.'],['Jesus','Vai, a tua fé te salvou.']],
  versiculo:'"Vai, a tua fé te salvou." — Marcos 10:52'},
 {ano:3,titulo:'A entrada em Jerusalém',ref:'Mateus 21:1-11',tipo:'atravessar',inicio:[216,84],alvo:[238,76],perigo:2,
  objetivo:'Entre em Jerusalém pelo caminho de palmas.',
  falas:[['Multidão','Hosana ao Filho de Davi! Bendito o que vem em nome do Senhor! Hosana nas alturas!'],['Narrador','E, entrando ele em Jerusalém, toda a cidade se alvoroçou, dizendo: Quem é este?']],
  versiculo:'"Bendito o que vem em nome do Senhor!" — Mateus 21:9'},
 {ano:3,titulo:'As mesas do templo',ref:'Mateus 21:12-13',tipo:'coletar',inicio:[232,72],alvo:[240,66],itens:3,itemNome:'mesa dos cambistas',
  objetivo:'No templo, derrube as 3 mesas dos cambistas.',
  falas:[['Jesus','Está escrito: A minha casa será chamada casa de oração; mas vós a tendes convertido em covil de ladrões.']],
  versiculo:'"A minha casa será chamada casa de oração." — Mateus 21:13'},
 {ano:3,titulo:'A viúva pobre',ref:'Marcos 12:41-44',tipo:'falar',inicio:[236,80],alvo:[242,84],npc:'Viúva pobre',cor:'#8a7a5a',
  objetivo:'Veja a viúva junto ao gazofilácio.',
  falas:[['Narrador','E veio uma pobre viúva, e lançou duas pequenas moedas.'],['Jesus','Em verdade vos digo que esta pobre viúva lançou mais do que todos os que lançaram no gazofilácio; porque ela, da sua pobreza, lançou tudo o que tinha.']],
  versiculo:'"Ela, da sua pobreza, lançou tudo o que tinha." — Marcos 12:44'},
 {ano:3,titulo:'O lava-pés',ref:'João 13:1-17',tipo:'entregar',inicio:[228,92],alvo:[222,88],itens:1,itemNome:'bacia com água',entrega:[234,96],npc:'Discípulos',cor:'#4a6b8a',noite:true,
  objetivo:'Pegue a bacia e lave os pés dos discípulos.',
  falas:[['Pedro','Senhor, tu lavas-me os pés a mim?'],['Jesus','Se eu te não lavar, não tens parte comigo.'],['Jesus','Se eu, vosso Senhor e Mestre, vos lavei os pés, vós deveis também lavar os pés uns aos outros.']],
  versiculo:'"Vós deveis também lavar os pés uns aos outros." — João 13:14'},
 {ano:3,titulo:'A Santa Ceia',ref:'Mateus 26:26-28; João 13:21-30',tipo:'falar',inicio:[230,98],alvo:[238,100],npc:'Os doze',cor:'#7a2d2d',noite:true,final:true,
  objetivo:'Sente-se à mesa com os doze para a Santa Ceia.',
  falas:[['Jesus','Tomai, comei; isto é o meu corpo. Bebei dela todos; porque isto é o meu sangue, o sangue do novo testamento, que é derramado por muitos, para remissão dos pecados.'],['Jesus','Em verdade vos digo que um de vós me há de trair.'],['Judas','Porventura sou eu, Rabi?'],['Jesus','Tu o disseste. Judas, a quem você pertence? O que fazes, faze-o depressa.'],['Narrador','E Judas saiu logo. E era já noite. Fim da jornada dos 3 anos — até a Santa Ceia.']],
  versiculo:'"Isto é o meu sangue, o sangue do novo testamento." — Mateus 26:28'}
 ];
}
var SERMOES=[
 {titulo:'Sermão: a luz do mundo',ref:'Mateus 5:14-16',falas:[['Jesus','Vós sois a luz do mundo; não se pode esconder uma cidade edificada sobre um monte.'],['Jesus','Assim resplandeça a vossa luz diante dos homens, para que vejam as vossas boas obras e glorifiquem a vosso Pai, que está nos céus.']]},
 {titulo:'Sermão: o Pai Nosso',ref:'Mateus 6:9-13',falas:[['Jesus','Pai nosso, que estás nos céus, santificado seja o teu nome. Venha o teu reino, seja feita a tua vontade, assim na terra como no céu.'],['Jesus','O pão nosso de cada dia nos dá hoje; e perdoa-nos as nossas dívidas, assim como nós perdoamos aos nossos devedores.']]},
 {titulo:'Sermão: a casa sobre a rocha',ref:'Mateus 7:24-27',falas:[['Jesus','Todo aquele que escuta estas minhas palavras, e as pratica, assemelhá-lo-ei ao homem prudente, que edificou a sua casa sobre a rocha.'],['Jesus','E desceu a chuva, e correram rios, e assopraram ventos, e combateram aquela casa, e não caiu, porque estava edificada sobre a rocha.']]},
 {titulo:'Sermão: o semeador',ref:'Mateus 13:3-9',falas:[['Jesus','Eis que o semeador saiu a semear. E, quando semeava, uma parte da semente caiu ao pé do caminho.'],['Jesus','E outra caiu em boa terra, e deu fruto: um a cem, outro a sessenta, e outro a trinta. Quem tem ouvidos para ouvir, ouça.']]},
 {titulo:'Sermão: vinde a mim',ref:'Mateus 11:28-30',falas:[['Jesus','Vinde a mim, todos os que estais cansados e oprimidos, e eu vos aliviarei.'],['Jesus','Tomai sobre vós o meu jugo, e aprendei de mim, que sou manso e humilde de coração; e encontrareis descanso para as vossas almas.']]}
];
var LUGARES=[
 {nome:'Lago da Galileia',x:70,y:55},{nome:'Cafarnaum',x:102,y:76},{nome:'Monte',x:134,y:42},
 {nome:'Deserto',x:150,y:150},{nome:'Rio Jordão',x:206,y:90},{nome:'Jericó',x:206,y:118},
 {nome:'Betânia',x:220,y:100},{nome:'Jerusalém',x:238,y:76},{nome:'Caná',x:120,y:80},{nome:'Sicar',x:176,y:104}
];
var MULTIDOES=[[132,48],[104,84],[64,38],[238,80],[120,88]];
function semear(n){ var x=Math.sin(n*127.1)*43758.5453; return x-Math.floor(x); }
var DECOR=[];
for(var i=0;i<720;i++){
 var x=6+semear(i+1)*248, y=6+semear(i+101)*168;
 var tipo=semear(i+201)<0.55?'arvore':(semear(i+201)<0.8?'pedra':'arbusto');
 if(ehLago(x,y)||ehRio(x,y)) continue;
 if(ehDeserto(x,y)&&tipo==='arvore') tipo='pedra';
 DECOR.push({x:x,y:y,tipo:tipo,esc:0.8+semear(i+301)*1.1});
}
var CASAS=[];
[[102,76],[120,80],[176,104],[206,118],[220,100],[238,76],[146,110]].forEach(function(c,ci){
 for(var k=0;k<9;k++) CASAS.push({x:c[0]-9+semear(ci*20+k)*18,y:c[1]-7+semear(ci*20+k+50)*14,esc:0.8+semear(ci*20+k+90)*0.7});
});
function ehLago(x,y){ var dx=(x-70)/46,dy=(y-55)/29; return dx*dx+dy*dy<1; }
function ehRio(x,y){ return Math.abs(x-(206+Math.sin(y/22)*4))<3.2; }
function ehDeserto(x,y){ return y>136; }
function ehMonte(x,y){ var dx=x-136,dy=y-38; return dx*dx+dy*dy<420; }
window.JOGO_JESUS_DADOS={missoes:missoesJesus(),sermoes:SERMOES,lugares:LUGARES,multidoes:MULTIDOES};

var MISSOES=missoesJesus();
var J=null; // estado da partida
function progressoJesus(){
 var d=(typeof dadosDesafio==='function')?dadosDesafio():{};
 return (d.jogos&&d.jogos.jesus)||{faseMaxima:0,concluiu:0,tentativas:0,pontos:0};
}
function salvarProgressoJesus(p){
 if(typeof dadosDesafio!=='function') return;
 var d=dadosDesafio(); d.jogos=d.jogos||{}; d.jogos.jesus=p;
 salvarDadosDesafio(d);
}
function el(tag,classe,texto){
 var e=document.createElement(tag);
 if(classe) e.className=classe;
 if(texto!==undefined) e.textContent=texto;
 return e;
}
function renderizarCardJesus(){
 var caixa=document.getElementById('jogo-jesus-conteudo'); if(!caixa) return;
 caixa.innerHTML='';
 var card=el('div','card jogo-card');
 card.appendChild(el('h3','','Ministério de Jesus'));
 card.appendChild(el('p','muted','Você já imaginou andar com Jesus? Nesta jornada, você acompanha os 3 anos do ministério dele: o batismo no Jordão, o chamado dos discípulos, os milagres, as multidões no monte e a noite da Santa Ceia. Explore a Galileia, ouça as palavras de Jesus e viva cada momento como ele aconteceu.'));
 card.appendChild(el('p','muted',MISSOES.length+' missões • mapa aberto • vire o celular de lado para jogar'));
 var conta=(typeof contaAtual==='function')?contaAtual():null;
 var p=progressoJesus();
 var prog=el('p','muted');
 if(!conta) prog.textContent='Para jogar, entre na sua conta — assim seu progresso fica salvo.';
 else if(p.concluiu>0) prog.textContent='Você já completou a jornada '+p.concluiu+(p.concluiu===1?' vez':' vezes')+' · '+p.pontos+' pontos. Pode jogar de novo.';
 else if(p.faseMaxima>0) prog.textContent='Sua jornada: missão '+(p.faseMaxima+1)+' de '+MISSOES.length+' · '+p.pontos+' pontos.';
 else prog.textContent='';
 if(prog.textContent) card.appendChild(prog);
 var acoes=el('div','acoes');
 var jogar=el('button','',p.faseMaxima>0&&!p.concluiu?'Continuar a jornada':'Jogar: Ministério de Jesus');
 jogar.onclick=function(){
  if(!(typeof contaAtual==='function'&&contaAtual())){ if(typeof irParaPerfil==='function') irParaPerfil(); return; }
  abrirJogoJesus(p.concluiu>0?0:Math.min(p.faseMaxima,MISSOES.length-1));
 };
 acoes.appendChild(jogar);
 if(p.faseMaxima>0){
  var reiniciar=el('button','secundario','Começar do Ano 1');
  reiniciar.onclick=function(){ abrirJogoJesus(0); };
  acoes.appendChild(reiniciar);
 }
 card.appendChild(acoes);
 caixa.appendChild(card);
}
function montarOverlay(){
 var antigo=document.getElementById('jogo-jesus-tela');
 if(antigo) antigo.remove();
 var tela=el('div','jj-tela'); tela.id='jogo-jesus-tela';
 var canvas=document.createElement('canvas'); canvas.id='jj-canvas';
 tela.appendChild(canvas);
 var hud=el('div','jj-hud');
 hud.innerHTML='<div class="jj-hud-esq"><b id="jj-missao"></b><span id="jj-objetivo"></span></div>'
  +'<div class="jj-hud-dir"><span id="jj-vidas"></span><span id="jj-pontos"></span>'
  +'<button type="button" id="jj-pause" aria-label="Pausar">❚❚</button></div>';
 tela.appendChild(hud);
 var bee=el('div','jj-bee'); bee.id='jj-bee'; bee.style.display='none'; tela.appendChild(bee);
 var joy=el('div','jj-joy'); joy.id='jj-joy';
 var knob=el('div','jj-knob'); knob.id='jj-knob'; joy.appendChild(knob);
 tela.appendChild(joy);
 var botoes=el('div','jj-botoes');
 botoes.innerHTML='<button type="button" id="jj-acao" style="display:none"></button>'
  +'<button type="button" id="jj-orar">🙏 Orar</button>'
  +'<button type="button" id="jj-correr">Correr</button>';
 tela.appendChild(botoes);
 var virar=el('div','jj-virar'); virar.id='jj-virar';
 virar.innerHTML='<div><p style="font-size:44px;margin:0">📱↻</p><b>Vire o celular de lado</b><p>O jogo é em tela cheia, deitado, estilo Minecraft.</p></div>';
 tela.appendChild(virar);
 var painel=el('div','jj-painel'); painel.id='jj-painel'; painel.style.display='none';
 tela.appendChild(painel);
 document.body.appendChild(tela);
 return tela;
}
function abrirJogoJesus(missaoInicial){
 montarOverlay();
 J={missao:missaoInicial,x:0,y:0,yaw:0,passo:0,vidas:5,pontos:progressoJesus().pontos||0,
    rodando:true,pausado:false,cutscene:false,coletados:0,carregando:false,ovelhaSegue:false,
    lobos:[],itens:[],teclas:{},joy:{x:0,y:0,ativo:false,id:null},cam:{id:null,ultimoX:0},
    correr:false,invencivelAte:0,sermoesFeitos:{},ultimoQuadro:0,tempoMissao:0,
    altura:0,alturaAlvo:0,noTelhado:null,virado:1,andando:false,cena:null,orandoAte:0,ultimaOracao:0,oracoesFeitas:{}};
 prepararMissao(missaoInicial,true);
 ligarControles();
 var tela=document.getElementById('jogo-jesus-tela');
 try{
  var prom=tela.requestFullscreen&&tela.requestFullscreen();
  if(prom&&prom.catch) prom.catch(function(){});
 }catch(e){}
 setTimeout(function(){
  try{ if(screen.orientation&&screen.orientation.lock) screen.orientation.lock('landscape').catch(function(){}); }catch(e){}
 },350);
 redimensionar();
 requestAnimationFrame(quadro);
}
function fecharJogoJesus(salvar){
 if(!J) return;
 if(salvar) salvarJogo();
 J.rodando=false;
 pararVoz();
 try{ if(document.fullscreenElement) document.exitFullscreen(); }catch(e){}
 try{ if(screen.orientation&&screen.orientation.unlock) screen.orientation.unlock(); }catch(e){}
 var tela=document.getElementById('jogo-jesus-tela');
 if(tela) tela.remove();
 J=null;
 renderizarCardJesus();
}
function salvarJogo(){
 if(!J) return;
 var p=progressoJesus();
 p.faseMaxima=Math.max(p.faseMaxima||0,J.missao);
 p.pontos=Math.max(p.pontos||0,J.pontos);
 p.tentativas=(p.tentativas||0)+1;
 salvarProgressoJesus(p);
}
function prepararMissao(indice,primeira){
 var m=MISSOES[indice];
 J.missao=indice; J.x=m.inicio[0]; J.y=m.inicio[1];
 J.yaw=Math.atan2(m.alvo[0]-m.inicio[0],-(m.alvo[1]-m.inicio[1]));
 J.coletados=0; J.carregando=false; J.ovelhaSegue=false; J.tempoMissao=0;
 J.vidas=5;
 J.itens=[];
 if(m.itens){
  for(var i=0;i<m.itens;i++){
   var ang=(i/Math.max(1,m.itens))*Math.PI*2+indice;
   J.itens.push({x:m.alvo[0]+Math.cos(ang)*(4+i*1.6),y:m.alvo[1]+Math.sin(ang)*(3+i*1.2),pego:false});
  }
 }
 J.lobos=[];
 var nLobos=m.perigo||0;
 for(var k=0;k<nLobos;k++){
  J.lobos.push({x:m.alvo[0]-14+k*12,y:m.alvo[1]+8-k*6,vel:2.1+indice*0.04,fase:k*2});
 }
 atualizarHud();
 esconderPainel();
 if(!primeira) mostrarAberturaMissao();
}
function atualizarHud(){
 if(!J) return;
 var m=MISSOES[J.missao];
 var em=document.getElementById('jj-missao');
 var eo=document.getElementById('jj-objetivo');
 var ev=document.getElementById('jj-vidas');
 var ep=document.getElementById('jj-pontos');
 if(em) em.textContent='Ano '+m.ano+' · Missão '+(J.missao+1)+'/'+MISSOES.length+' — '+m.titulo;
 if(eo) eo.textContent=objetivoAtual();
 if(ev) ev.textContent='❤️'.repeat(Math.max(0,J.vidas));
 if(ep) ep.textContent=J.pontos+' pts';
}
function objetivoAtual(){
 var m=MISSOES[J.missao];
 if(m.tipo==='coletar') return m.objetivo+' ('+J.coletados+'/'+m.itens+')';
 if(m.tipo==='entregar'){
  if(!J.carregando) return m.objetivo+' ('+J.coletados+'/'+m.itens+')';
  return 'Leve até '+(m.npc||'o destino')+'.';
 }
 if(J.ovelhaSegue) return 'Carregue a ovelha de volta ao aprisco (marcador dourado).';
 return m.objetivo;
}

function redimensionar(){
 var canvas=document.getElementById('jj-canvas'); if(!canvas) return;
 var dpr=Math.min(2,window.devicePixelRatio||1);
 canvas.width=Math.round(window.innerWidth*dpr);
 canvas.height=Math.round(window.innerHeight*dpr);
 canvas.style.width=window.innerWidth+'px';
 canvas.style.height=window.innerHeight+'px';
 var virar=document.getElementById('jj-virar');
 if(virar) virar.style.display=(window.innerHeight>window.innerWidth&&window.innerWidth<900)?'flex':'none';
}
function ligarControles(){
 var tela=document.getElementById('jogo-jesus-tela');
 var joy=document.getElementById('jj-joy');
 var knob=document.getElementById('jj-knob');
 function moverJoy(e){
  var r=joy.getBoundingClientRect();
  var cx=r.left+r.width/2, cy=r.top+r.height/2;
  var dx=e.clientX-cx, dy=e.clientY-cy;
  var max=r.width/2-8;
  var dist=Math.hypot(dx,dy);
  if(dist>max){ dx=dx/dist*max; dy=dy/dist*max; }
  knob.style.transform='translate(calc(-50% + '+dx+'px), calc(-50% + '+dy+'px))';
  J.joy.x=dx/max; J.joy.y=dy/max;
 }
 joy.addEventListener('pointerdown',function(e){
  e.preventDefault(); joy.setPointerCapture(e.pointerId);
  J.joy.ativo=true; J.joy.id=e.pointerId; moverJoy(e);
 });
 joy.addEventListener('pointermove',function(e){ if(J.joy.ativo&&e.pointerId===J.joy.id) moverJoy(e); });
 function soltarJoy(e){
  if(e.pointerId!==J.joy.id) return;
  J.joy.ativo=false; J.joy.x=0; J.joy.y=0;
  knob.style.transform='translate(-50%,-50%)';
 }
 joy.addEventListener('pointerup',soltarJoy);
 joy.addEventListener('pointercancel',soltarJoy);
 var canvas=document.getElementById('jj-canvas');
 canvas.addEventListener('pointerdown',function(e){
  if(e.clientX<window.innerWidth*0.42) return;
  J.cam.id=e.pointerId; J.cam.ultimoX=e.clientX;
 });
 canvas.addEventListener('pointermove',function(e){
  if(J.cam.id!==e.pointerId) return;
  J.yaw+=(e.clientX-J.cam.ultimoX)*0.006;
  J.cam.ultimoX=e.clientX;
 });
 function soltarCam(e){ if(J.cam.id===e.pointerId) J.cam.id=null; }
 canvas.addEventListener('pointerup',soltarCam);
 canvas.addEventListener('pointercancel',soltarCam);
 var correr=document.getElementById('jj-correr');
 correr.addEventListener('pointerdown',function(e){ e.preventDefault(); J.correr=true; correr.classList.add('ativo'); });
 ['pointerup','pointerleave','pointercancel'].forEach(function(ev){
  correr.addEventListener(ev,function(){ J.correr=false; correr.classList.remove('ativo'); });
 });
 document.getElementById('jj-pause').onclick=function(){ abrirPause(); };
 document.getElementById('jj-acao').onclick=function(){ acaoContextual(); };
 document.getElementById('jj-orar').onclick=function(){ orar(); };
 window.addEventListener('resize',redimensionar);
 document.addEventListener('keydown',teclaBaixo);
 document.addEventListener('keyup',teclaCima);
}
function teclaBaixo(e){
 if(!J||!J.rodando) return;
 var k=e.key.toLowerCase();
 if(['arrowup','arrowdown','arrowleft','arrowright',' '].indexOf(k)>=0) e.preventDefault();
 J.teclas[k]=true;
 if(k==='escape'||k==='p'){ if(J.pausado) fecharPainelVoltar(); else if(!J.cutscene) abrirPause(); }
 if((k==='e'||k==='enter')&&!J.cutscene&&!J.pausado) acaoContextual();
 if(k==='o'&&!J.cutscene&&!J.pausado) orar();
 if(k==='shift') J.correr=true;
}
function teclaCima(e){
 if(!J) return;
 var k=e.key.toLowerCase();
 J.teclas[k]=false;
 if(k==='shift') J.correr=false;
}
function distancia(x1,y1,x2,y2){ return Math.hypot(x2-x1,y2-y1); }
function pertoDaMultidao(){
 for(var i=0;i<MULTIDOES.length;i++){
  if(distancia(J.x,J.y,MULTIDOES[i][0],MULTIDOES[i][1])<7) return i;
 }
 return -1;
}
var ORACOES=[
 {ref:'Lucas 5:16',texto:'Pai, eu me retiro para orar a ti. Renova as minhas forças para cumprir a tua vontade.'},
 {ref:'Mateus 6:9-10',texto:'Pai nosso, que estás nos céus, santificado seja o teu nome. Venha o teu reino, seja feita a tua vontade.'},
 {ref:'Lucas 11:1',texto:'Pai, ensina-nos a orar. Que o teu nome seja glorificado em tudo o que eu fizer.'},
 {ref:'João 17:1',texto:'Pai, é chegada a hora: glorifica a teu Filho, para que também o teu Filho te glorifique a ti.'},
 {ref:'Marcos 1:35',texto:'Pai, de madrugada eu te busco. Guia os meus passos hoje, para pregar nas aldeias vizinhas.'}
];
function casaPerto(){
 var melhor=null,menor=3.4;
 CASAS.forEach(function(c){
  var d=distancia(J.x,J.y,c.x,c.y);
  if(d<menor){ menor=d; melhor=c; }
 });
 return melhor;
}
function acaoAtual(){
 if(!J||J.pausado||J.cutscene) return null;
 var m=MISSOES[J.missao];
 if(J.noTelhado) return {texto:'⬇️ Descer',fn:function(){
  J.noTelhado=null; J.alturaAlvo=0;
 }};
 if(m.tipo==='ensinar'&&distancia(J.x,J.y,m.alvo[0],m.alvo[1])<8)
  return {texto:'📖 Ensinar',fn:function(){ concluirMissao(); }};
 var idxMultidao=pertoDaMultidao();
 if(idxMultidao>=0) return {texto:'📖 Ensinar',fn:function(){
  var sermao=SERMOES[idxMultidao%SERMOES.length];
  var primeira=!J.sermoesFeitos[idxMultidao];
  J.sermoesFeitos[idxMultidao]=true;
  mostrarCutscene(sermao.titulo,sermao.ref,sermao.falas,null,primeira?50:0,{multidao:true});
 }};
 if(m.tipo==='entregar'&&J.carregando&&distancia(J.x,J.y,m.entrega[0],m.entrega[1])<3.6)
  return {texto:'🤲 Entregar',fn:function(){ concluirMissao(); }};
 if(m.tipo==='falar'&&distancia(J.x,J.y,m.alvo[0],m.alvo[1])<3.6)
  return {texto:'💬 Falar',fn:function(){ concluirMissao(); }};
 if(m.tipo==='encontrar'&&!J.ovelhaSegue&&distancia(J.x,J.y,m.alvo[0],m.alvo[1])<3.4)
  return {texto:m.ovelha?'🐑 Carregar a ovelha':'💬 Falar',fn:function(){
   if(m.ovelha){ J.ovelhaSegue=true; atualizarHud(); }
   else concluirMissao();
  }};
 if(J.ovelhaSegue&&distancia(J.x,J.y,m.inicio[0],m.inicio[1])<3.8)
  return {texto:'🐑 Entregar a ovelha',fn:function(){ concluirMissao(); }};
 if(m.itens&&!J.carregando){
  var itemPerto=null;
  J.itens.forEach(function(item){
   if(!item.pego&&distancia(J.x,J.y,item.x,item.y)<2.8) itemPerto=item;
  });
  if(itemPerto) return {texto:'✨ Pegar '+(m.itemNome||'item'),fn:function(){
   itemPerto.pego=true; J.coletados++; J.pontos+=25; atualizarHud();
   if(J.coletados>=m.itens){
    if(m.tipo==='coletar') concluirMissao();
    else if(m.tipo==='entregar'){ J.carregando=true; atualizarHud(); }
   }
  }};
 }
 var casa=casaPerto();
 if(casa) return {texto:'⬆️ Subir no telhado',fn:function(){
  J.noTelhado=casa; J.alturaAlvo=2.3;
  J.x=casa.x; J.y=casa.y;
 }};
 return null;
}
function acaoContextual(){
 var acao=acaoAtual();
 if(acao) acao.fn();
}
function atualizarAcao(){
 var btn=document.getElementById('jj-acao'); if(!btn||!J) return;
 var orarBtn=document.getElementById('jj-orar');
 var correrBtn=document.getElementById('jj-correr');
 var livre=!J.pausado&&!J.cutscene;
 if(orarBtn) orarBtn.style.display=livre?'block':'none';
 if(correrBtn) correrBtn.style.display=livre?'block':'none';
 var acao=livre?acaoAtual():null;
 btn.style.display=acao?'block':'none';
 if(acao) btn.textContent=acao.texto;
}
function orar(){
 if(!J||J.pausado||J.cutscene) return;
 var agora=performance.now();
 if(agora-J.ultimaOracao<15000){
  mostrarCutscene('Jesus ora ao Pai','Lucas 5:16',
   [['Narrador','Ele, porém, retirava-se para os desertos, e ali orava.']],null,0,{oracao:true});
  return;
 }
 J.ultimaOracao=agora;
 var oracao=ORACOES[Math.floor(Math.random()*ORACOES.length)];
 var primeira=!J.oracoesFeitas[J.missao];
 J.oracoesFeitas[J.missao]=true;
 if(J.vidas<5){ J.vidas++; atualizarHud(); }
 mostrarCutscene('Jesus ora ao Pai',oracao.ref,
  [['Jesus',oracao.texto],['Narrador','E uma luz do céu desceu sobre ele, e o coração se encheu de paz.']],
  null,primeira?10:0,{oracao:true});
}
function quadro(agora){
 if(!J||!J.rodando) return;
 var dt=Math.min(0.05,(agora-(J.ultimoQuadro||agora))/1000||0.016);
 J.ultimoQuadro=agora;
 if(!J.pausado&&!J.cutscene) atualizar(dt);
 desenhar();
 atualizarAcao();
 requestAnimationFrame(quadro);
}
function atualizar(dt){
 var m=MISSOES[J.missao];
 J.tempoMissao+=dt;
 var frente=0, lado=0;
 if(J.teclas['arrowup']||J.teclas['w']) frente+=1;
 if(J.teclas['arrowdown']||J.teclas['s']) frente-=1;
 if(J.teclas['arrowleft']||J.teclas['a']) lado-=1;
 if(J.teclas['arrowright']||J.teclas['d']) lado+=1;
 if(J.joy.ativo){ frente+=-J.joy.y; lado+=J.joy.x; }
 var mag=Math.hypot(frente,lado);
 if(mag>1){ frente/=mag; lado/=mag; mag=1; }
 var vel=(J.correr?13:7.5)*(J.ovelhaSegue?0.85:1);
 if(mag>0.08){
  var sen=Math.sin(J.yaw), cos=Math.cos(J.yaw);
  // frente = direcao da camera; lado = direita da camera
  var vx=(sen*frente+cos*lado)*vel*dt;
  var vy=(-cos*frente+sen*lado)*vel*dt;
  J.x=Math.max(3,Math.min(MUNDO.largura-3,J.x+vx));
  J.y=Math.max(3,Math.min(MUNDO.altura-3,J.y+vy));
  J.passo+=dt*(J.correr?11:8);
  J.andando=true;
  if(lado>0.25) J.virado=1; else if(lado<-0.25) J.virado=-1;
 }else J.andando=false;
 // altura: subir/descer do telhado com animacao
 J.altura+=(J.alturaAlvo-J.altura)*Math.min(1,dt*4);
 if(J.noTelhado&&distancia(J.x,J.y,J.noTelhado.x,J.noTelhado.y)>3.1){
  J.noTelhado=null; J.alturaAlvo=0; // pulou do telhado
 }
 // lobos perseguem
 J.lobos.forEach(function(lobo){
  var d=distancia(lobo.x,lobo.y,J.x,J.y);
  if(d<26&&d>0.1){
   lobo.x+=(J.x-lobo.x)/d*lobo.vel*dt;
   lobo.y+=(J.y-lobo.y)/d*lobo.vel*dt;
  }
  lobo.fase+=dt*7;
  if(d<1.7&&!J.noTelhado) machucar('Um lobo alcançou você!');
 });
 // espinhos no deserto e nas margens
 if(ehDeserto(J.x,J.y)&&Math.sin(J.x*2.7)*Math.cos(J.y*2.3)>0.93) machucar('Espinhos no caminho!');
 if(m.tipo==='atravessar'&&distancia(J.x,J.y,m.alvo[0],m.alvo[1])<3.2) concluirMissao();
 // balao do bee
 var bee=document.getElementById('jj-bee');
 if(bee){
  if(m.tipo==='encontrar'&&!J.ovelhaSegue){
   var d2=distancia(J.x,J.y,m.alvo[0],m.alvo[1]);
   var forca=Math.max(0,1-d2/70);
   bee.style.display='block';
   bee.textContent=m.ovelha?'🐑 bééé':'👀';
   bee.style.fontSize=(14+forca*26)+'px';
   bee.style.opacity=String(0.35+forca*0.65);
  }else bee.style.display='none';
 }
}
function machucar(motivo){
 var agora=performance.now();
 if(agora<J.invencivelAte||J.cutscene||J.pausado) return;
 J.invencivelAte=agora+1600;
 J.vidas--;
 atualizarHud();
 if(J.vidas<=0){
  var m=MISSOES[J.missao];
  mostrarPainel('<h3>Você caiu no caminho</h3><p>'+motivo+'</p><p class="jj-ref">Mas o Bom Pastor não desiste: tente a missão de novo.</p>',
   [{texto:'Tentar de novo',classe:'jj-azul',fn:function(){ J.pontos=Math.max(0,J.pontos-50); prepararMissao(J.missao); }}]);
 }
}

function falarVoz(texto,quem){
 try{
  if(!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  var u=new SpeechSynthesisUtterance(texto);
  u.lang='pt-BR';
  var ehJesus=quem==='Jesus';
  u.rate=ehJesus?0.88:0.95;
  u.pitch=ehJesus?0.72:(quem==='Narrador'?0.85:0.92);
  var vozes=window.speechSynthesis.getVoices().filter(function(v){ return /^pt/i.test(v.lang); });
  var nomesHomem=/daniel|ricardo|felipe|ant[oô]nio|jo[aã]o|pedro|carlos|paulo|male|homem/i;
  var escolhida=null;
  for(var i=0;i<vozes.length;i++){ if(nomesHomem.test(vozes[i].name)){ escolhida=vozes[i]; break; } }
  if(!escolhida&&vozes.length) escolhida=vozes[0];
  if(escolhida) u.voice=escolhida;
  window.speechSynthesis.speak(u);
 }catch(e){}
}
function pararVoz(){ try{ if('speechSynthesis' in window) window.speechSynthesis.cancel(); }catch(e){} }
function mostrarPainel(html,botoes){
 var painel=document.getElementById('jj-painel'); if(!painel) return;
 painel.innerHTML=''; painel.className='jj-painel';
 var caixa=el('div','jj-caixa');
 caixa.innerHTML=html;
 var linha=el('div','jj-linha-botoes');
 (botoes||[]).forEach(function(b){
  var btn=el('button',b.classe||'',b.texto);
  btn.type='button';
  btn.onclick=b.fn;
  linha.appendChild(btn);
 });
 caixa.appendChild(linha);
 painel.appendChild(caixa);
 painel.style.display='flex';
}
function esconderPainel(){
 var painel=document.getElementById('jj-painel');
 if(painel){ painel.style.display='none'; painel.innerHTML=''; }
}
function fecharPainelVoltar(){
 esconderPainel();
 if(J){ J.pausado=false; J.cutscene=false; J.cena=null; }
 pararVoz();
}
function mostrarAberturaMissao(){
 var m=MISSOES[J.missao];
 J.cutscene=true;
 mostrarPainel('<p class="jj-ano">ANO '+m.ano+' · MISSÃO '+(J.missao+1)+' DE '+MISSOES.length+'</p>'
  +'<h3>'+m.titulo+'</h3><p class="jj-ref">'+m.ref+'</p><p>'+m.objetivo+'</p>',
  [{texto:'Começar',classe:'jj-azul',fn:function(){ fecharPainelVoltar(); }}]);
}
function mostrarCutscene(titulo,ref,falas,aoTerminar,pontosBonus,opcoes){
 opcoes=opcoes||{};
 J.cutscene=true;
 var m=MISSOES[J.missao];
 var outro=null;
 falas.forEach(function(f){ if(!outro&&f[0]!=='Jesus'&&f[0]!=='Narrador') outro=f[0]; });
 J.cena={titulo:titulo,ref:ref,falas:falas,indice:0,inicio:performance.now(),
  falaInicio:performance.now(),outro:outro||(m?m.npc:null)||'Discípulo',
  cor:(m&&m.cor)||'#7a5a2e',multidao:!!opcoes.multidao,oracao:!!opcoes.oracao,
  noite:!!(m&&m.noite)};
 var indice=0;
 function mostrarFala(){
  var fala=falas[indice];
  J.cena.indice=indice; J.cena.falaInicio=performance.now();
  falarVoz(fala[1],fala[0]);
  var painel=document.getElementById('jj-painel'); if(!painel) return;
  painel.innerHTML='';
  painel.className='jj-painel jj-painel-cena';
  var caixa=el('div','jj-legenda');
  caixa.innerHTML='<p class="jj-ano">🎬 '+titulo+' · '+ref+'</p>'
   +'<p class="jj-ref">'+(indice+1)+' de '+falas.length+'</p>';
  var linha=el('div','jj-linha-botoes');
  var btn=el('button','jj-azul',indice<falas.length-1?'Continuar ▶':'Amém');
  btn.type='button';
  btn.onclick=function(){
   indice++;
   if(indice<falas.length) mostrarFala();
   else{
    pararVoz(); J.cena=null;
    painel.className='jj-painel';
    if(pontosBonus){ J.pontos+=pontosBonus; atualizarHud(); }
    if(aoTerminar) aoTerminar();
    else fecharPainelVoltar();
   }
  };
  linha.appendChild(btn); caixa.appendChild(linha);
  painel.appendChild(caixa);
  painel.style.display='flex';
 }
 mostrarFala();
}
function concluirMissao(){
 if(J.cutscene) return;
 var m=MISSOES[J.missao];
 var bonusTempo=Math.max(0,Math.round(120-J.tempoMissao));
 J.pontos+=100+bonusTempo;
 mostrarCutscene(m.titulo,m.ref,m.falas,function(){
  var p=progressoJesus();
  p.faseMaxima=Math.max(p.faseMaxima||0,J.missao+1);
  p.pontos=Math.max(p.pontos||0,J.pontos);
  if(m.final) p.concluiu=(p.concluiu||0)+1;
  salvarProgressoJesus(p);
  atualizarHud();
  mostrarFimDeFase(m,bonusTempo);
 });
}
function mostrarFimDeFase(m,bonusTempo){
 J.cutscene=true;
 var ultima=!!m.final;
 mostrarPainel('<p class="jj-ano">'+(ultima?'FIM DA JORNADA':'MISSÃO CUMPRIDA')+'</p>'
  +'<h3>'+m.titulo+'</h3><p class="jj-versiculo">'+m.versiculo+'</p>'
  +'<p class="jj-ref">+100 pontos da missão'+(bonusTempo?' · +'+bonusTempo+' pelo tempo':'' )+' · Total: '+J.pontos+' pts</p>',
  [{texto:ultima?'Voltar ao app':'Continuar',classe:'jj-azul',fn:function(){
     if(ultima){ fecharJogoJesus(true); }
     else{ J.cutscene=false; prepararMissao(J.missao+1); }
    }},
   {texto:'Avise o criador',classe:'jj-vermelho',fn:function(){ abrirAvisoCriador(); }}]);
}
function abrirPause(){
 if(!J||J.cutscene) return;
 J.pausado=true;
 mostrarPainel('<h3>Pausado</h3><p class="jj-ref">'+MISSOES[J.missao].titulo+' · '+MISSOES[J.missao].ref+'</p>',
  [{texto:'Continuar',classe:'jj-azul',fn:function(){ fecharPainelVoltar(); }},
   {texto:'Salvar',classe:'jj-amarelo',fn:function(){
     salvarJogo();
     mostrarPainel('<h3>Progresso salvo ✓</h3><p>Sua jornada está guardada na sua conta.</p>',
      [{texto:'Continuar',classe:'jj-azul',fn:function(){ fecharPainelVoltar(); }}]);
    }},
   {texto:'Avise o criador',classe:'jj-vermelho',fn:function(){ abrirAvisoCriador(); }},
   {texto:'Sair',classe:'jj-preto',fn:function(){ fecharJogoJesus(true); }}]);
}
function abrirAvisoCriador(){
 var m=MISSOES[J.missao];
 J.pausado=true;
 var painel=document.getElementById('jj-painel'); if(!painel) return;
 painel.innerHTML='';
 var caixa=el('div','jj-caixa');
 caixa.innerHTML='<h3>Avise o criador</h3><p class="jj-ref">Missão: '+m.titulo+' ('+m.ref+')</p>'
  +'<p>Encontrou um problema nesta fase? Escreva aqui que o criador do jogo recebe.</p>';
 var texto=document.createElement('textarea');
 texto.id='jj-aviso-texto'; texto.rows=4;
 texto.placeholder='Digite o problema aqui...';
 texto.style.cssText='width:100%;box-sizing:border-box;border-radius:10px;padding:10px;font-size:16px';
 caixa.appendChild(texto);
 var linha=el('div','jj-linha-botoes');
 var enviar=el('button','jj-vermelho','Enviar aviso'); enviar.type='button';
 enviar.onclick=function(){
  var msg=texto.value.trim();
  if(!msg){ texto.focus(); return; }
  enviar.disabled=true; enviar.textContent='Enviando...';
  enviarAvisoCriador(m,msg,function(ok){
   mostrarPainel(ok?'<h3>Aviso enviado ✓</h3><p>Obrigado! O criador vai ver o problema nesta fase.</p>'
                   :'<h3>Aviso guardado</h3><p>Sem conexão com o banco agora: o aviso ficou guardado neste aparelho e sobe depois.</p>',
    [{texto:'Continuar',classe:'jj-azul',fn:function(){ fecharPainelVoltar(); }}]);
  });
 };
 var voltar=el('button','jj-azul','Voltar'); voltar.type='button';
 voltar.onclick=function(){ fecharPainelVoltar(); };
 linha.append(enviar,voltar);
 caixa.appendChild(linha);
 painel.appendChild(caixa);
 painel.style.display='flex';
 texto.focus();
}
function enviarAvisoCriador(m,msg,cb){
 var conta=(typeof contaAtual==='function')?contaAtual():null;
 var registro={fase:m.titulo,referencia:m.ref,mensagem:msg,
  usuario:conta?(conta.usuario||conta.nome||''):'' ,criado_em:new Date().toISOString()};
 try{
  var fila=JSON.parse(localStorage.getItem('rc_avisos_criador')||'[]');
  fila.push(registro);
  localStorage.setItem('rc_avisos_criador',JSON.stringify(fila));
 }catch(e){}
 if(typeof MODO_NUVEM!=='undefined'&&MODO_NUVEM&&typeof sb!=='undefined'&&sb&&conta){
  sb.from('avisos_criador').insert({usuario_id:conta.id,fase:registro.fase,referencia:registro.referencia,mensagem:msg})
   .then(function(resp){ cb(!resp.error); },function(){ cb(false); });
 }else cb(false);
}

function projetar(x,y,altura){
 var canvas=document.getElementById('jj-canvas');
 var W=canvas.width,H=canvas.height;
 var dx=x-J.x, dy=y-J.y;
 var sen=Math.sin(J.yaw), cos=Math.cos(J.yaw);
 var frente=dx*sen-dy*cos;
 var lado=dx*cos+dy*sen;
 if(frente<0.6) return null;
 var f=H*1.15;
 return {x:W/2+lado/frente*f, y:H*0.46+(11-(altura||0))/frente*f*0.62,
         escala:f/frente, frente:frente};
}
var CAMINHOS=[[102,76,120,80],[120,80,176,104],[176,104,206,118],[206,118,220,100],
 [220,100,238,76],[102,76,134,42],[102,76,146,110],[146,110,176,104],[206,90,206,118],
 [70,55,102,76],[238,76,220,100],[150,140,196,96]];
function distCaminho(x,y){
 var menor=1e9;
 CAMINHOS.forEach(function(c){
  var dx=c[2]-c[0],dy=c[3]-c[1];
  var t=Math.max(0,Math.min(1,((x-c[0])*dx+(y-c[1])*dy)/(dx*dx+dy*dy)));
  var d=Math.hypot(x-(c[0]+dx*t),y-(c[1]+dy*t));
  if(d<menor) menor=d;
 });
 return menor;
}
function corChao(x,y){
 var variacao=semear(Math.floor(x/2)*31+Math.floor(y/2)*17);
 if(ehLago(x,y)||ehRio(x,y))
  return variacao>0.5?'#3f92c9':'#3583ba';
 var dl=Math.hypot((x-70)/48,(y-55)/31);
 if((dl>0.98&&dl<1.14)||Math.abs(x-(206+Math.sin(y/22)*4))<5.4) return '#e2cf9e';
 if(distCaminho(x,y)<2.1) return variacao>0.5?'#c9a96f':'#bd9c62';
 if(ehDeserto(x,y)) return Math.sin(y*0.55+x*0.12)>0.35?'#e3c07e':'#d9b878';
 if(ehMonte(x,y)) return variacao>0.5?'#7fae60':'#729e54';
 if(x>214&&y>52&&y<112) return variacao>0.5?'#d3ba8f':'#c9b18a';
 var base=((Math.floor(x/3)+Math.floor(y/3))%2===0);
 return base?(variacao>0.6?'#74b25a':'#69a854'):(variacao>0.6?'#639e4e':'#598f45');
}
function desenhar(){
 var canvas=document.getElementById('jj-canvas'); if(!canvas||!J) return;
 var ctx=canvas.getContext('2d');
 var W=canvas.width,H=canvas.height;
 if(J.cena){ desenharCena(ctx,W,H); return; }
 var m=MISSOES[J.missao];
 var noite=!!m.noite;
 var ceu=ctx.createLinearGradient(0,0,0,H*0.55);
 if(noite){ ceu.addColorStop(0,'#0d1a33'); ceu.addColorStop(1,'#2a3a5f'); }
 else{ ceu.addColorStop(0,'#6db9e8'); ceu.addColorStop(1,'#cfeaf7'); }
 ctx.fillStyle=ceu; ctx.fillRect(0,0,W,H*0.55);
 // sol ou lua
 ctx.fillStyle=noite?'#f2ead8':'#ffd94d';
 ctx.beginPath(); ctx.arc(W*0.82,H*0.14,H*0.045,0,Math.PI*2); ctx.fill();
 if(noite){
  ctx.fillStyle='rgba(255,255,255,.85)';
  for(var s=0;s<70;s++){ ctx.fillRect(semear(s+7)*W,semear(s+77)*H*0.4,2,2); }
 }
 // nuvens andando
 if(!noite){
  ctx.fillStyle='rgba(255,255,255,.85)';
  for(var nv=0;nv<6;nv++){
   var nx=((semear(nv+31)*1.35+performance.now()/110000*(0.5+nv*0.1)+J.yaw*0.06)%1.35-0.17)*W;
   var ny=H*(0.07+semear(nv+41)*0.18), nr=H*(0.03+semear(nv+51)*0.028);
   ctx.beginPath();
   ctx.arc(nx,ny,nr,0,Math.PI*2); ctx.arc(nx+nr*1.15,ny+nr*0.15,nr*0.75,0,Math.PI*2);
   ctx.arc(nx-nr*1.05,ny+nr*0.2,nr*0.62,0,Math.PI*2); ctx.fill();
  }
 }
 // colinas e montanhas suaves em camadas, com paralaxe da camera
 [[0.5,noite?'#16263f':'#8fb6d4',0.16,3.2],[0.53,noite?'#1c2c47':'#6f9e7d',0.11,4.6]].forEach(function(camada){
  ctx.fillStyle=camada[1];
  ctx.beginPath(); ctx.moveTo(0,H*camada[0]);
  for(var px=0;px<=W;px+=Math.max(8,W/90)){
   var alt=H*camada[0]-Math.abs(Math.sin(px/W*camada[3]+J.yaw*1.4))*H*camada[2]
    -semear(Math.floor(px/40)+Math.floor(J.yaw*2))*H*0.02;
   ctx.lineTo(px,alt);
  }
  ctx.lineTo(W,H*0.56); ctx.lineTo(0,H*0.56); ctx.closePath(); ctx.fill();
 });
 // chao em grade projetada
 var sen=Math.sin(J.yaw), cos=Math.cos(J.yaw);
 var passo=3, alcance=72;
 var celulas=[];
 for(var gx=-alcance;gx<=alcance;gx+=passo){
  for(var gz=2;gz<=alcance;gz+=passo){
   var wx=J.x+sen*gz+cos*gx;
   var wy=J.y-cos*gz+sen*gx;
   if(wx<0||wy<0||wx>MUNDO.largura||wy>MUNDO.altura) continue;
   celulas.push({gx:gx,gz:gz,wx:wx,wy:wy});
  }
 }
 celulas.sort(function(a,b){ return b.gz-a.gz; });
 celulas.forEach(function(c){
  function canto(ox,oz){
   var wx=J.x+sen*(c.gz+oz)+cos*(c.gx+ox);
   var wy=J.y-cos*(c.gz+oz)+sen*(c.gx+ox);
   return projetar(wx,wy,0);
  }
  var p1=canto(0,0),p2=canto(passo,0),p3=canto(passo,passo),p4=canto(0,passo);
  if(!p1||!p2||!p3||!p4) return;
  ctx.fillStyle=corChao(c.wx,c.wy);
  ctx.beginPath();
  ctx.moveTo(p1.x,p1.y); ctx.lineTo(p2.x,p2.y); ctx.lineTo(p3.x,p3.y); ctx.lineTo(p4.x,p4.y);
  ctx.closePath(); ctx.fill();
 });
 // objetos ordenados por profundidade
 var objetos=[];
 DECOR.forEach(function(d){
  if(distancia(d.x,d.y,J.x,J.y)<70) objetos.push({x:d.x,y:d.y,tipo:d.tipo,esc:d.esc});
 });
 CASAS.forEach(function(c){
  if(distancia(c.x,c.y,J.x,J.y)<70) objetos.push({x:c.x,y:c.y,tipo:'casa',esc:c.esc});
 });
 MULTIDOES.forEach(function(mult){
  for(var k=0;k<10;k++){
   objetos.push({x:mult[0]-3+semear(k*3+mult[0])*6,y:mult[1]-2+semear(k*3+mult[1])*4,
    tipo:'pessoa',cor:['#8a6d3b','#5b7a3a','#7a3b69','#3a6b8a','#a04a3a'][k%5],esc:0.92});
  }
 });
 LUGARES.forEach(function(l){ objetos.push({x:l.x,y:l.y,tipo:'placa',nome:l.nome,esc:1}); });
 // barco no lago
 objetos.push({x:84,y:68,tipo:'barco',esc:1.4});
 objetos.push({x:64,y:44,tipo:'barco',esc:1.4});
 // figueira do Natanael / Zaqueu
 objetos.push({x:124,y:104,tipo:'figueira',esc:1.6});
 objetos.push({x:212,y:110,tipo:'figueira',esc:1.6});
 if(m.npc&&m.tipo!=='entregar') objetos.push({x:m.alvo[0],y:m.alvo[1],tipo:m.ovelha?'ovelha':'pessoa',cor:m.cor,nome:m.npc,esc:1.05});
 if(m.tipo==='entregar'&&m.entrega) objetos.push({x:m.entrega[0],y:m.entrega[1],tipo:'pessoa',cor:m.cor,nome:m.npc,esc:1.05});
 J.itens.forEach(function(item){ if(!item.pego) objetos.push({x:item.x,y:item.y,tipo:'item',esc:0.8}); });
 J.lobos.forEach(function(lobo){ objetos.push({x:lobo.x,y:lobo.y,tipo:'lobo',esc:1,fase:lobo.fase}); });
 if(J.ovelhaSegue) objetos.push({x:J.x,y:J.y,tipo:'ovelha-ombros',esc:0.9});
 objetos.forEach(function(o){
  var p=projetar(o.x,o.y,0);
  o.proj=p; o.frente=p?p.frente:-1;
 });
 objetos=objetos.filter(function(o){ return o.proj&&o.frente<72; });
 objetos.sort(function(a,b){ return b.frente-a.frente; });
 objetos.forEach(function(o){ desenharObjeto(ctx,o); });
 // marcador do objetivo
 var destino=destinoAtual();
 if(destino){
  var pd=projetar(destino[0],destino[1],4.6+Math.sin(performance.now()/280)*0.5);
  if(pd){
   ctx.fillStyle='#ffd94d';
   ctx.strokeStyle='#8a6d00'; ctx.lineWidth=Math.max(2,pd.escala*0.05);
   var r=Math.max(7,pd.escala*0.55);
   ctx.beginPath();
   ctx.moveTo(pd.x,pd.y+r); ctx.lineTo(pd.x-r*0.7,pd.y-r*0.6); ctx.lineTo(pd.x+r*0.7,pd.y-r*0.6);
   ctx.closePath(); ctx.fill(); ctx.stroke();
  }else{
   // seta na borda apontando para o objetivo
   var ang=Math.atan2(destino[0]-J.x,-(destino[1]-J.y))-J.yaw;
   ctx.save();
   ctx.translate(W/2,H*0.16); ctx.rotate(ang);
   ctx.fillStyle='#ffd94d';
   ctx.beginPath(); ctx.moveTo(0,-H*0.035); ctx.lineTo(H*0.02,H*0.02); ctx.lineTo(-H*0.02,H*0.02);
   ctx.closePath(); ctx.fill(); ctx.restore();
  }
 }
 desenharJesus(ctx,W,H);
 // minimapa
 desenharMinimapa(ctx,W,H,destino);
}
function destinoAtual(){
 var m=MISSOES[J.missao];
 if(J.ovelhaSegue) return m.inicio;
 if(m.tipo==='entregar'&&J.carregando) return m.entrega;
 if((m.tipo==='coletar'||m.tipo==='entregar')&&J.itens.length){
  var melhor=null,menor=1e9;
  J.itens.forEach(function(item){
   if(item.pego) return;
   var d=distancia(J.x,J.y,item.x,item.y);
   if(d<menor){ menor=d; melhor=[item.x,item.y]; }
  });
  if(melhor) return melhor;
 }
 return m.alvo;
}
function desenharMinimapa(ctx,W,H,destino){
 var tam=Math.min(W,H)*0.24, x0=W-tam-14, y0=H*0.14;
 ctx.save();
 ctx.globalAlpha=0.88;
 ctx.fillStyle='rgba(16,34,52,.82)';
 ctx.strokeStyle='rgba(255,255,255,.65)'; ctx.lineWidth=2;
 ctx.beginPath(); ctx.roundRect(x0,y0,tam,tam*0.72,10); ctx.fill(); ctx.stroke();
 function mp(x,y){ return [x0+x/MUNDO.largura*tam,y0+y/MUNDO.altura*tam*0.72]; }
 var lago=mp(70,55);
 ctx.fillStyle='#3a8ac2';
 ctx.beginPath(); ctx.ellipse(lago[0],lago[1],tam*0.17,tam*0.11,0,0,Math.PI*2); ctx.fill();
 if(destino){
  var pd=mp(destino[0],destino[1]);
  ctx.fillStyle='#ffd94d';
  ctx.beginPath(); ctx.arc(pd[0],pd[1],5,0,Math.PI*2); ctx.fill();
 }
 var pj=mp(J.x,J.y);
 ctx.fillStyle='#ffffff';
 ctx.beginPath(); ctx.arc(pj[0],pj[1],4.5,0,Math.PI*2); ctx.fill();
 ctx.strokeStyle='#ffffff'; ctx.lineWidth=2;
 ctx.beginPath(); ctx.moveTo(pj[0],pj[1]);
 ctx.lineTo(pj[0]+Math.sin(J.yaw)*11,pj[1]-Math.cos(J.yaw)*11); ctx.stroke();
 ctx.restore();
}

function sombraPessoa(ctx,x,y,esc,alturaSombra){
 ctx.fillStyle='rgba(30,40,20,.30)';
 ctx.beginPath();
 ctx.ellipse(x+esc*0.18,y+(alturaSombra||0),esc*0.66,esc*0.18,0,0,Math.PI*2);
 ctx.fill();
}
function desenharPessoa(ctx,x,y,esc,cor,jesus,passo,opcoes){
 opcoes=opcoes||{};
 var virado=opcoes.virado||1;
 var alt=esc*2.6;
 var andando=!!passo;
 var balanco=andando?Math.sin(passo)*esc*0.22:0;
 var sobeDesce=andando?Math.abs(Math.sin(passo))*esc*0.07:0;
 var gesto=opcoes.gesto?Math.sin(performance.now()/260)*esc*0.16:0;
 var ajoelhado=!!opcoes.ajoelhado;
 if(!opcoes.semSombra) sombraPessoa(ctx,x,y,esc,opcoes.alturaSombra||0);
 ctx.save();
 ctx.translate(x,y-sobeDesce);
 ctx.scale(virado,1);
 var baseTunica=ajoelhado?-alt*0.34:0;
 // pernas e sandalias (aparecem andando)
 if(!ajoelhado){
  ctx.strokeStyle='#b57a4e'; ctx.lineWidth=Math.max(2,esc*0.17); ctx.lineCap='round';
  ctx.beginPath();
  ctx.moveTo(-esc*0.16,-alt*0.34); ctx.lineTo(-esc*0.16+balanco,-esc*0.06);
  ctx.moveTo(esc*0.16,-alt*0.34); ctx.lineTo(esc*0.16-balanco,-esc*0.06);
  ctx.stroke();
  ctx.fillStyle='#6b4a2e';
  ctx.beginPath(); ctx.ellipse(-esc*0.16+balanco,-esc*0.03,esc*0.17,esc*0.06,0,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(esc*0.16-balanco,-esc*0.03,esc*0.17,esc*0.06,0,0,Math.PI*2); ctx.fill();
 }else{
  ctx.fillStyle=jesus?'#e8dcc0':cor;
  ctx.beginPath(); ctx.ellipse(0,-esc*0.1,esc*0.55,esc*0.2,0,0,Math.PI*2); ctx.fill();
 }
 // tunica com volume: lado claro e lado sombra
 var corTunica=jesus?'#f5efe0':cor;
 ctx.fillStyle=corTunica;
 ctx.beginPath();
 ctx.moveTo(-esc*0.54,baseTunica);
 ctx.quadraticCurveTo(-esc*0.42,-alt*0.42,-esc*0.34,-alt*0.72);
 ctx.lineTo(esc*0.34,-alt*0.72);
 ctx.quadraticCurveTo(esc*0.42,-alt*0.42,esc*0.54,baseTunica);
 ctx.quadraticCurveTo(0,baseTunica+esc*0.1,-esc*0.54,baseTunica);
 ctx.closePath(); ctx.fill();
 ctx.fillStyle='rgba(90,60,30,.20)';
 ctx.beginPath();
 ctx.moveTo(esc*0.08,-alt*0.72);
 ctx.quadraticCurveTo(esc*0.42,-alt*0.42,esc*0.54,baseTunica);
 ctx.quadraticCurveTo(esc*0.3,baseTunica+esc*0.05,esc*0.14,baseTunica);
 ctx.closePath(); ctx.fill();
 // dobras da tunica
 ctx.strokeStyle='rgba(120,90,50,.35)'; ctx.lineWidth=Math.max(1,esc*0.045);
 ctx.beginPath();
 ctx.moveTo(-esc*0.2,-alt*0.6); ctx.quadraticCurveTo(-esc*0.26,-alt*0.3,-esc*0.3,baseTunica-esc*0.04);
 ctx.moveTo(esc*0.02,-alt*0.62); ctx.quadraticCurveTo(0,-alt*0.3,-esc*0.02,baseTunica-esc*0.04);
 ctx.stroke();
 if(jesus){
  ctx.fillStyle='#b03a3a';
  ctx.beginPath();
  ctx.moveTo(-esc*0.1,-alt*0.72); ctx.lineTo(esc*0.22,-alt*0.72);
  ctx.lineTo(esc*0.34,baseTunica); ctx.lineTo(esc*0.05,baseTunica);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.18)';
  ctx.fillRect(-esc*0.02,-alt*0.72,esc*0.07,alt*0.72+baseTunica);
 }
 // cinto
 ctx.fillStyle='#7a5230';
 ctx.fillRect(-esc*0.37,-alt*0.5,esc*0.74,esc*0.11);
 // bracos: andando balancam, falando gesticulam, orando levantam
 var maoEsq,maoDir;
 if(ajoelhado||opcoes.orando){
  maoEsq=[-esc*0.62,-alt*0.92+gesto]; maoDir=[esc*0.62,-alt*0.92-gesto];
 }else if(opcoes.gesto){
  maoEsq=[-esc*0.72,-alt*0.62+gesto]; maoDir=[esc*0.72,-alt*0.78-gesto];
 }else{
  maoEsq=[-esc*0.6,-alt*0.34+balanco]; maoDir=[esc*0.6,-alt*0.34-balanco];
 }
 ctx.strokeStyle=jesus?'#e8dcc0':cor; ctx.lineWidth=Math.max(2,esc*0.21); ctx.lineCap='round';
 ctx.beginPath();
 ctx.moveTo(-esc*0.34,-alt*0.66);
 ctx.quadraticCurveTo(-esc*0.55,-alt*0.52,maoEsq[0],maoEsq[1]);
 ctx.moveTo(esc*0.34,-alt*0.66);
 ctx.quadraticCurveTo(esc*0.55,-alt*0.52,maoDir[0],maoDir[1]);
 ctx.stroke();
 ctx.fillStyle='#c98d5f';
 ctx.beginPath(); ctx.arc(maoEsq[0],maoEsq[1],esc*0.11,0,Math.PI*2); ctx.fill();
 ctx.beginPath(); ctx.arc(maoDir[0],maoDir[1],esc*0.11,0,Math.PI*2); ctx.fill();
 // cabeca com rosto, cabelo e barba
 var cabY=-alt*0.88+(ajoelhado?esc*0.12:0);
 ctx.fillStyle='#c98d5f';
 ctx.beginPath(); ctx.arc(0,cabY,esc*0.3,0,Math.PI*2); ctx.fill();
 ctx.fillStyle='rgba(255,220,180,.45)';
 ctx.beginPath(); ctx.arc(-esc*0.1,cabY-esc*0.08,esc*0.16,0,Math.PI*2); ctx.fill();
 ctx.fillStyle=jesus?'#4a2e1a':'#3a2a1a';
 ctx.beginPath(); ctx.arc(0,cabY-esc*0.07,esc*0.32,Math.PI*0.95,Math.PI*2.05); ctx.fill();
 ctx.fillRect(-esc*0.33,cabY-esc*0.12,esc*0.15,esc*0.58);
 ctx.fillRect(esc*0.18,cabY-esc*0.12,esc*0.15,esc*0.58);
 ctx.beginPath(); ctx.arc(0,cabY+esc*0.13,esc*0.21,0.15*Math.PI,0.85*Math.PI); ctx.fill();
 if(esc>13){
  ctx.fillStyle='#2a1a10';
  ctx.beginPath(); ctx.arc(-esc*0.11,cabY-esc*0.02,Math.max(1.2,esc*0.035),0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc(esc*0.11,cabY-esc*0.02,Math.max(1.2,esc*0.035),0,Math.PI*2); ctx.fill();
  ctx.strokeStyle='rgba(90,50,25,.7)'; ctx.lineWidth=Math.max(1,esc*0.03);
  ctx.beginPath(); ctx.moveTo(0,cabY+esc*0.02); ctx.lineTo(esc*0.03,cabY+esc*0.1); ctx.stroke();
  // boca: mexe quando esta falando
  var abre=opcoes.falando?(0.04+Math.abs(Math.sin(performance.now()/90))*0.07):0.025;
  ctx.fillStyle='#7a3b2e';
  ctx.beginPath(); ctx.ellipse(0,cabY+esc*0.17,esc*0.07,esc*abre,0,0,Math.PI*2); ctx.fill();
 }
 ctx.restore();
}
function desenharCasaEpoca(ctx,x,y,esc,semente){
 // casa da epoca: pedra e barro, telhado plano com parapeito, escada externa
 var larg=esc*2.5, altParede=esc*1.55;
 ctx.fillStyle='rgba(30,40,20,.28)';
 ctx.beginPath(); ctx.ellipse(x+esc*0.35,y,larg*0.58,esc*0.3,0,0,Math.PI*2); ctx.fill();
 // parede lateral (profundidade)
 ctx.fillStyle='#b89a6e';
 ctx.beginPath();
 ctx.moveTo(x+larg/2,y); ctx.lineTo(x+larg/2+esc*0.55,y-esc*0.32);
 ctx.lineTo(x+larg/2+esc*0.55,y-altParede-esc*0.32); ctx.lineTo(x+larg/2,y-altParede);
 ctx.closePath(); ctx.fill();
 // parede da frente com pedras
 ctx.fillStyle='#e0cda3';
 ctx.fillRect(x-larg/2,y-altParede,larg,altParede);
 ctx.strokeStyle='rgba(140,110,70,.45)'; ctx.lineWidth=Math.max(1,esc*0.035);
 for(var f=1;f<4;f++){
  ctx.beginPath();
  ctx.moveTo(x-larg/2,y-altParede+f*altParede/4);
  ctx.lineTo(x+larg/2,y-altParede+f*altParede/4);
  ctx.stroke();
 }
 for(var v=0;v<7;v++){
  var vx=x-larg/2+semear(semente+v)*larg;
  var vy=y-altParede+semear(semente+v+20)*altParede*0.8;
  ctx.beginPath(); ctx.moveTo(vx,vy); ctx.lineTo(vx,vy+altParede/4); ctx.stroke();
 }
 // telhado plano com parapeito e vigas
 ctx.fillStyle='#cbb287';
 ctx.beginPath();
 ctx.moveTo(x-larg/2-esc*0.14,y-altParede);
 ctx.lineTo(x-larg/2+esc*0.4,y-altParede-esc*0.42);
 ctx.lineTo(x+larg/2+esc*0.68,y-altParede-esc*0.42);
 ctx.lineTo(x+larg/2+esc*0.14,y-altParede);
 ctx.closePath(); ctx.fill();
 ctx.fillStyle='#a8895c';
 ctx.fillRect(x-larg/2-esc*0.14,y-altParede-esc*0.2,larg+esc*0.28,esc*0.2);
 ctx.fillStyle='#6b4a2e';
 for(var b=0;b<5;b++) ctx.fillRect(x-larg/2+esc*0.25+b*larg/5,y-altParede+esc*0.02,esc*0.13,esc*0.2);
 // porta de madeira e janelinha
 ctx.fillStyle='#5a3d24';
 ctx.beginPath();
 ctx.moveTo(x-esc*0.3,y); ctx.lineTo(x-esc*0.3,y-esc*0.95);
 ctx.quadraticCurveTo(x,y-esc*1.12,x+esc*0.3,y-esc*0.95);
 ctx.lineTo(x+esc*0.3,y); ctx.closePath(); ctx.fill();
 ctx.strokeStyle='rgba(30,18,8,.6)'; ctx.lineWidth=Math.max(1,esc*0.04);
 ctx.beginPath(); ctx.moveTo(x,y-esc*1.02); ctx.lineTo(x,y); ctx.stroke();
 ctx.fillStyle='#3a2c1a';
 ctx.fillRect(x+larg*0.24,y-altParede+esc*0.32,esc*0.42,esc*0.42);
 ctx.fillStyle='rgba(255,220,150,.75)';
 ctx.fillRect(x+larg*0.24+esc*0.05,y-altParede+esc*0.37,esc*0.32,esc*0.32);
 // escada externa para o telhado
 ctx.strokeStyle='#8a6d45'; ctx.lineWidth=Math.max(2,esc*0.09);
 ctx.beginPath();
 ctx.moveTo(x-larg/2-esc*0.62,y); ctx.lineTo(x-larg/2-esc*0.1,y-altParede-esc*0.1);
 ctx.moveTo(x-larg/2-esc*0.3,y); ctx.lineTo(x-larg/2+esc*0.18,y-altParede-esc*0.1);
 ctx.stroke();
 ctx.lineWidth=Math.max(1.5,esc*0.06);
 for(var d=1;d<5;d++){
  var t=d/5;
  ctx.beginPath();
  ctx.moveTo(x-larg/2-esc*0.62+esc*0.52*t,y-(altParede+esc*0.1)*t);
  ctx.lineTo(x-larg/2-esc*0.3+esc*0.48*t,y-(altParede+esc*0.1)*t);
  ctx.stroke();
 }
 // jarro de barro ao lado da porta
 ctx.fillStyle='#a85f3a';
 ctx.beginPath();
 ctx.ellipse(x+esc*0.62,y-esc*0.24,esc*0.24,esc*0.3,0,0,Math.PI*2); ctx.fill();
 ctx.fillRect(x+esc*0.5,y-esc*0.62,esc*0.24,esc*0.16);
}
function desenharObjeto(ctx,o){
 var p=o.proj, esc=p.escala*0.3*(o.esc||1);
 if(esc<1.2) return;
 var x=p.x,y=p.y;
 if(o.tipo==='arvore'||o.tipo==='figueira'){
  ctx.fillStyle='#6b4a2e';
  ctx.fillRect(x-esc*0.12,y-esc*1.5,esc*0.24,esc*1.5);
  ctx.fillStyle=o.tipo==='figueira'?'#3f7d3a':'#4c8a44';
  [[0,-2.1,0.95],[-0.55,-1.7,0.7],[0.55,-1.7,0.7]].forEach(function(c){
   ctx.beginPath(); ctx.arc(x+c[0]*esc,y+c[1]*esc,esc*c[2],0,Math.PI*2); ctx.fill();
  });
 }else if(o.tipo==='pedra'){
  ctx.fillStyle='#8d9299';
  ctx.beginPath(); ctx.ellipse(x,y-esc*0.35,esc*0.75,esc*0.45,0,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='#a7adb5';
  ctx.beginPath(); ctx.ellipse(x-esc*0.2,y-esc*0.55,esc*0.4,esc*0.28,0,0,Math.PI*2); ctx.fill();
 }else if(o.tipo==='arbusto'){
  ctx.fillStyle='#55854a';
  ctx.beginPath(); ctx.arc(x,y-esc*0.4,esc*0.55,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='#c94f6d';
  ctx.beginPath(); ctx.arc(x-esc*0.25,y-esc*0.55,esc*0.09,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc(x+esc*0.3,y-esc*0.35,esc*0.09,0,Math.PI*2); ctx.fill();
 }else if(o.tipo==='casa'){
  desenharCasaEpoca(ctx,x,y,esc,Math.floor(o.x*3+o.y));
 }else if(o.tipo==='barco'){
  ctx.fillStyle='#7a5230';
  ctx.beginPath();
  ctx.moveTo(x-esc*1.3,y-esc*0.35); ctx.lineTo(x+esc*1.3,y-esc*0.35);
  ctx.lineTo(x+esc*0.9,y+esc*0.15); ctx.lineTo(x-esc*0.9,y+esc*0.15);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle='#5a3d24'; ctx.lineWidth=Math.max(2,esc*0.09);
  ctx.beginPath(); ctx.moveTo(x,y-esc*0.35); ctx.lineTo(x,y-esc*1.7); ctx.stroke();
  ctx.fillStyle='#f2ead8';
  ctx.beginPath();
  ctx.moveTo(x,y-esc*1.7); ctx.lineTo(x+esc*0.85,y-esc*0.45); ctx.lineTo(x,y-esc*0.45);
  ctx.closePath(); ctx.fill();
 }else if(o.tipo==='pessoa'){
  desenharPessoa(ctx,x,y,esc,o.cor||'#7a6a4a',false,0,{virado:Math.sin(o.x*3)>0?1:-1});
  if(o.nome&&esc>14){
   ctx.font='bold '+Math.max(11,esc*0.42)+'px Arial';
   ctx.textAlign='center';
   ctx.fillStyle='rgba(0,0,0,.55)';
   var larg=ctx.measureText(o.nome).width+12;
   ctx.beginPath(); ctx.roundRect(x-larg/2,y-esc*3.25,larg,esc*0.62,7); ctx.fill();
   ctx.fillStyle='#fff';
   ctx.fillText(o.nome,x,y-esc*2.82);
  }
 }else if(o.tipo==='ovelha'||o.tipo==='ovelha-ombros'){
  var oy=o.tipo==='ovelha-ombros'?y-esc*2.5:y;
  ctx.fillStyle='#f7f3e8';
  [[-0.35,-0.55,0.42],[0,-0.72,0.5],[0.38,-0.55,0.42]].forEach(function(c){
   ctx.beginPath(); ctx.arc(x+c[0]*esc,oy+c[1]*esc,esc*c[2],0,Math.PI*2); ctx.fill();
  });
  ctx.fillStyle='#4a3a2e';
  ctx.beginPath(); ctx.ellipse(x+esc*0.62,oy-esc*0.62,esc*0.24,esc*0.18,0,0,Math.PI*2); ctx.fill();
  if(o.tipo==='ovelha'){
   ctx.strokeStyle='#4a3a2e'; ctx.lineWidth=Math.max(2,esc*0.09);
   ctx.beginPath();
   ctx.moveTo(x-esc*0.3,oy-esc*0.25); ctx.lineTo(x-esc*0.3,oy);
   ctx.moveTo(x+esc*0.3,oy-esc*0.25); ctx.lineTo(x+esc*0.3,oy);
   ctx.stroke();
  }
 }else if(o.tipo==='lobo'){
  var salto=Math.abs(Math.sin(o.fase||0))*esc*0.22;
  ctx.fillStyle='#5a5f66';
  ctx.beginPath(); ctx.ellipse(x,y-esc*0.55-salto,esc*0.72,esc*0.36,0,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(x+esc*0.72,y-esc*0.78-salto,esc*0.3,esc*0.24,0,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='#3c4046';
  ctx.beginPath();
  ctx.moveTo(x+esc*0.55,y-esc*0.98-salto); ctx.lineTo(x+esc*0.68,y-esc*1.28-salto); ctx.lineTo(x+esc*0.8,y-esc*0.98-salto);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle='#4a4f56'; ctx.lineWidth=Math.max(2,esc*0.11);
  ctx.beginPath();
  ctx.moveTo(x-esc*0.45,y-esc*0.3-salto); ctx.lineTo(x-esc*0.55,y);
  ctx.moveTo(x+esc*0.45,y-esc*0.3-salto); ctx.lineTo(x+esc*0.55,y);
  ctx.stroke();
  ctx.fillStyle='#e33';
  ctx.beginPath(); ctx.arc(x+esc*0.82,y-esc*0.82-salto,Math.max(1.5,esc*0.06),0,Math.PI*2); ctx.fill();
 }else if(o.tipo==='item'){
  var flutua=Math.sin(performance.now()/300+x)*esc*0.14;
  ctx.fillStyle='rgba(255,217,77,.35)';
  ctx.beginPath(); ctx.arc(x,y-esc*0.8+flutua,esc*0.62,0,Math.PI*2); ctx.fill();
  ctx.font=Math.round(esc*1.05)+'px Arial';
  ctx.textAlign='center';
  ctx.fillText('✨',x,y-esc*0.45+flutua);
 }else if(o.tipo==='placa'){
  if(esc<10) return;
  ctx.fillStyle='#6b4a2e';
  ctx.fillRect(x-esc*0.06,y-esc*1.15,esc*0.12,esc*1.15);
  ctx.font='bold '+Math.max(10,esc*0.4)+'px Arial';
  ctx.textAlign='center';
  var larg2=ctx.measureText(o.nome).width+14;
  ctx.fillStyle='rgba(58,38,20,.88)';
  ctx.beginPath(); ctx.roundRect(x-larg2/2,y-esc*1.72,larg2,esc*0.6,6); ctx.fill();
  ctx.fillStyle='#ffe9b0';
  ctx.fillText(o.nome,x,y-esc*1.3);
 }
}
function desenharJesus(ctx,W,H){
 var esc=H*0.042;
 var invencivel=performance.now()<J.invencivelAte;
 if(invencivel&&Math.floor(performance.now()/120)%2===0) ctx.globalAlpha=0.45;
 var sobe=J.altura*H*0.028;
 desenharPessoa(ctx,W/2,H*0.94-sobe,esc,'#f5efe0',true,
  J.andando?J.passo:0,{virado:J.virado,alturaSombra:sobe});
 ctx.globalAlpha=1;
}
function desenharCena(ctx,W,H){
 var cena=J.cena; if(!cena) return false;
 var agora=performance.now();
 var t=(agora-cena.inicio)/1000;
 var fala=cena.falas[cena.indice]||['',''];
 var quemFala=fala[0];
 // fundo da cena: ceu, colinas, chao
 var ceu=ctx.createLinearGradient(0,0,0,H);
 if(cena.noite){ ceu.addColorStop(0,'#0d1a33'); ceu.addColorStop(0.55,'#2a3a5f'); ceu.addColorStop(1,'#3a4a3a'); }
 else{ ceu.addColorStop(0,'#5fb2e8'); ceu.addColorStop(0.5,'#bfe6f7'); ceu.addColorStop(1,'#e8f3d8'); }
 ctx.fillStyle=ceu; ctx.fillRect(0,0,W,H);
 // sol com raios / lua e estrelas
 if(cena.noite){
  ctx.fillStyle='#f2ead8';
  ctx.beginPath(); ctx.arc(W*0.84,H*0.2,H*0.045,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.9)';
  for(var s=0;s<90;s++) ctx.fillRect(semear(s+7)*W,semear(s+77)*H*0.45,2.2,2.2);
 }else{
  var solX=W*0.84,solY=H*0.2;
  var brilho=ctx.createRadialGradient(solX,solY,10,solX,solY,H*0.42);
  brilho.addColorStop(0,'rgba(255,230,150,.95)');
  brilho.addColorStop(0.25,'rgba(255,215,110,.45)');
  brilho.addColorStop(1,'rgba(255,215,110,0)');
  ctx.fillStyle=brilho; ctx.fillRect(0,0,W,H*0.75);
  ctx.fillStyle='#ffd94d';
  ctx.beginPath(); ctx.arc(solX,solY,H*0.05,0,Math.PI*2); ctx.fill();
  // nuvens andando
  ctx.fillStyle='rgba(255,255,255,.88)';
  for(var n=0;n<5;n++){
   var nx=((semear(n+31)*1.3+agora/90000*(0.5+n*0.12))%1.3-0.15)*W;
   var ny=H*(0.1+semear(n+41)*0.2), nr=H*(0.035+semear(n+51)*0.03);
   ctx.beginPath();
   ctx.arc(nx,ny,nr,0,Math.PI*2); ctx.arc(nx+nr*1.1,ny+nr*0.15,nr*0.75,0,Math.PI*2);
   ctx.arc(nx-nr*1.05,ny+nr*0.2,nr*0.65,0,Math.PI*2); ctx.fill();
  }
 }
 // colinas em camadas (profundidade)
 [[0.58,'rgba(110,150,110,.55)',26],[0.64,'rgba(90,135,85,.75)',18]].forEach(function(camada,ci){
  ctx.fillStyle=cena.noite?'rgba(28,44,60,.8)':camada[1];
  ctx.beginPath(); ctx.moveTo(0,H*camada[0]);
  for(var px=0;px<=W;px+=W/camada[2]){
   ctx.lineTo(px,H*camada[0]-Math.abs(Math.sin(px/W*5+ci*2))*H*0.09-semear(px+ci)*H*0.03);
  }
  ctx.lineTo(W,H); ctx.lineTo(0,H); ctx.closePath(); ctx.fill();
 });
 // chao com caminho de terra
 ctx.fillStyle=cena.noite?'#33502f':'#69a854';
 ctx.fillRect(0,H*0.68,W,H*0.32);
 ctx.fillStyle=cena.noite?'#4a3d28':'#c2a06b';
 ctx.beginPath();
 ctx.moveTo(W*0.3,H); ctx.lineTo(W*0.46,H*0.68); ctx.lineTo(W*0.58,H*0.68); ctx.lineTo(W*0.78,H);
 ctx.closePath(); ctx.fill();
 // arvores ao fundo
 for(var a=0;a<7;a++){
  var ax=W*(0.05+a*0.15)+Math.sin(a*7)*W*0.02, ay=H*0.7, ae=H*0.055*(0.8+semear(a+9)*0.6);
  ctx.fillStyle='#5a4028'; ctx.fillRect(ax-ae*0.08,ay-ae*1.1,ae*0.16,ae*1.1);
  ctx.fillStyle=cena.noite?'#24402a':'#4c8a44';
  ctx.beginPath(); ctx.arc(ax,ay-ae*1.5,ae*0.75,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc(ax-ae*0.5,ay-ae*1.15,ae*0.5,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc(ax+ae*0.5,ay-ae*1.15,ae*0.5,0,Math.PI*2); ctx.fill();
 }
 var chaoY=H*0.88;
 // multidao sentada ouvindo (sermao)
 if(cena.multidao){
  var cores=['#8a6d3b','#5b7a3a','#7a3b69','#3a6b8a','#a04a3a','#6b4a2e'];
  for(var k=0;k<14;k++){
   var mx=W*(0.58+(k%7)*0.058), my=H*(0.8+Math.floor(k/7)*0.07);
   desenharPessoa(ctx,mx,my,H*0.038,cores[k%6],false,0,
    {virado:-1,ajoelhado:k%3===0});
  }
 }
 // personagem da cena, frente a frente
 var outroX=cena.multidao?W*0.52:W*0.66;
 var escOutro=H*0.085;
 if(!cena.oracao){
  desenharPessoa(ctx,outroX,chaoY,escOutro,cena.cor,false,0,{
   virado:-1,
   gesto:quemFala===cena.outro,
   falando:quemFala===cena.outro
  });
  ctx.font='bold '+Math.round(H*0.028)+'px Arial'; ctx.textAlign='center';
  ctx.fillStyle='rgba(10,25,40,.72)';
  var largNome=ctx.measureText(cena.outro).width+22;
  ctx.beginPath(); ctx.roundRect(outroX-largNome/2,chaoY-escOutro*3.35,largNome,H*0.045,9); ctx.fill();
  ctx.fillStyle='#fff'; ctx.fillText(cena.outro,outroX,chaoY-escOutro*3.35+H*0.032);
 }
 // Jesus entra andando e depois fala gesticulando / ora ajoelhado
 var entrada=Math.min(1,t/1.5);
 var jesusX=W*(0.08+0.26*(1-Math.pow(1-entrada,3)));
 var escJesus=H*0.092;
 if(cena.oracao){
  // feixe de luz descendo sobre Jesus
  var luz=ctx.createLinearGradient(0,0,0,chaoY);
  luz.addColorStop(0,'rgba(255,240,180,.0)');
  luz.addColorStop(1,'rgba(255,240,180,.55)');
  ctx.fillStyle=luz;
  ctx.beginPath();
  ctx.moveTo(W*0.42,0); ctx.lineTo(W*0.58,0);
  ctx.lineTo(W*0.66,chaoY); ctx.lineTo(W*0.34,chaoY);
  ctx.closePath(); ctx.fill();
  jesusX=W*0.5;
 }
 desenharPessoa(ctx,jesusX,chaoY,escJesus,'#f5efe0',true,
  entrada<1?agora/110:0,{
   virado:1,
   gesto:entrada>=1&&quemFala==='Jesus'&&!cena.oracao,
   falando:quemFala==='Jesus',
   ajoelhado:cena.oracao,
   orando:cena.oracao
  });
 // poeira dourada no ar (efeito de imagem)
 ctx.fillStyle='rgba(255,225,150,.75)';
 for(var d=0;d<36;d++){
  var dx=(semear(d+61)*W+agora/60*(0.4+semear(d+71)))%W;
  var dy=H*0.25+((semear(d+81)*H*0.55+agora/90*(0.3+semear(d+91)))%(H*0.55));
  ctx.beginPath(); ctx.arc(dx,dy,1.6+semear(d+101)*2.2,0,Math.PI*2); ctx.fill();
 }
 // balao de fala com legenda aparecendo
 var texto=fala[1];
 var decorrido=(agora-cena.falaInicio)/1000;
 var letras=Math.min(texto.length,Math.floor(decorrido*26));
 var visivel=texto.slice(0,letras);
 var balaoLarg=Math.min(W*0.62,760);
 ctx.font=Math.round(H*0.033)+'px Arial';
 var linhas=[],linhaAtual='';
 visivel.split(' ').forEach(function(palavra){
  var teste=linhaAtual?linhaAtual+' '+palavra:palavra;
  if(ctx.measureText(teste).width>balaoLarg-36&&linhaAtual){ linhas.push(linhaAtual); linhaAtual=palavra; }
  else linhaAtual=teste;
 });
 if(linhaAtual) linhas.push(linhaAtual);
 if(!linhas.length) linhas=[''];
 var balaoAlt=H*0.075+linhas.length*H*0.042;
 var balaoX=quemFala==='Jesus'?Math.max(14,jesusX-balaoLarg*0.28)
  :(quemFala==='Narrador'?W/2-balaoLarg/2:Math.min(W-balaoLarg-14,outroX-balaoLarg*0.72));
 var balaoY=H*0.13;
 ctx.fillStyle='rgba(255,252,244,.96)';
 ctx.strokeStyle='rgba(120,90,40,.5)'; ctx.lineWidth=2;
 ctx.beginPath(); ctx.roundRect(balaoX,balaoY,balaoLarg,balaoAlt,16); ctx.fill(); ctx.stroke();
 // rabinho do balao
 var raboX=quemFala==='Jesus'?jesusX:(quemFala==='Narrador'?W/2:outroX);
 ctx.fillStyle='rgba(255,252,244,.96)';
 ctx.beginPath();
 ctx.moveTo(raboX-13,balaoY+balaoAlt-2);
 ctx.lineTo(raboX+13,balaoY+balaoAlt-2);
 ctx.lineTo(raboX,balaoY+balaoAlt+H*0.045);
 ctx.closePath(); ctx.fill();
 ctx.textAlign='left';
 ctx.fillStyle='#8a6d00';
 ctx.font='bold '+Math.round(H*0.026)+'px Arial';
 ctx.fillText(quemFala,balaoX+18,balaoY+H*0.04);
 ctx.fillStyle='#26303a';
 ctx.font=Math.round(H*0.033)+'px Arial';
 linhas.forEach(function(linha,li){
  ctx.fillText(linha,balaoX+18,balaoY+H*0.04+(li+1)*H*0.042);
 });
 // faixas pretas de cinema entrando
 var faixa=Math.min(1,t/0.7)*H*0.075;
 ctx.fillStyle='#000';
 ctx.fillRect(0,0,W,faixa); ctx.fillRect(0,H-faixa,W,faixa);
 // vinheta
 var vin=ctx.createRadialGradient(W/2,H/2,H*0.42,W/2,H/2,W*0.72);
 vin.addColorStop(0,'rgba(0,0,0,0)'); vin.addColorStop(1,'rgba(0,0,0,.34)');
 ctx.fillStyle=vin; ctx.fillRect(0,0,W,H);
 return true;
}
function renderizarAvisosCriador(){
 var caixa=document.getElementById('avisos-criador'); if(!caixa) return;
 var conta=(typeof contaAtual==='function')?contaAtual():null;
 if(!conta||conta.usuario!=='odavidolliveira'){ caixa.innerHTML=''; return; }
 caixa.innerHTML='<div class="card"><h3>Avisos do criador 🎮</h3><p class="muted">Problemas que os jogadores avisaram nas fases do jogo Ministério de Jesus.</p><div id="avisos-criador-lista"><p class="muted">Carregando...</p></div></div>';
 var lista=document.getElementById('avisos-criador-lista');
 function mostrar(itens){
  if(!itens.length){ lista.innerHTML='<p class="muted">Nenhum aviso ainda. 🙏</p>'; return; }
  lista.innerHTML='';
  itens.forEach(function(a){
   var p=el('p','');
   p.innerHTML='<b></b> <span class="muted"></span><br><span></span>';
   p.querySelector('b').textContent=a.fase||'Fase';
   p.querySelector('.muted').textContent=(a.referencia||'')+' · '+(a.criado_em?new Date(a.criado_em).toLocaleString('pt-BR'):'');
   p.querySelectorAll('span')[1].textContent=a.mensagem||'';
   lista.appendChild(p);
  });
 }
 if(typeof MODO_NUVEM!=='undefined'&&MODO_NUVEM&&typeof sb!=='undefined'&&sb){
  sb.from('avisos_criador').select('fase,referencia,mensagem,criado_em').order('criado_em',{ascending:false}).limit(50)
   .then(function(resp){
    if(resp.error){
     lista.innerHTML='<p class="muted">Falta rodar o SQL dos avisos no Supabase (arquivo que o Muse te passou). Avisos guardados neste aparelho:</p>';
     var locais=[]; try{ locais=JSON.parse(localStorage.getItem('rc_avisos_criador')||'[]'); }catch(e){}
     var sub=el('div',''); lista.appendChild(sub);
     if(locais.length){ var tmp=lista; lista=sub; mostrar(locais.slice().reverse()); lista=tmp; }
    }else mostrar(resp.data||[]);
   },function(){ mostrar([]); });
 }else{
  var locais2=[]; try{ locais2=JSON.parse(localStorage.getItem('rc_avisos_criador')||'[]'); }catch(e){}
  mostrar(locais2.slice().reverse());
 }
}
var CSS_JJ=[
'.jj-tela{position:fixed;inset:0;z-index:999;background:#79b5dd;overflow:hidden;touch-action:none;font-family:Arial,'Segoe UI Emoji','Noto Color Emoji','Apple Color Emoji',sans-serif}',
'#jj-canvas{position:absolute;inset:0;display:block}',
'.jj-hud{position:absolute;top:0;left:0;right:0;display:flex;justify-content:space-between;align-items:flex-start;gap:10px;padding:10px 12px;pointer-events:none;color:#fff;text-shadow:0 1px 4px rgba(0,0,0,.65)}',
'.jj-hud-esq{display:flex;flex-direction:column;gap:2px;max-width:62%}',
'.jj-hud-esq b{font-size:16px}.jj-hud-esq span{font-size:13.5px}',
'.jj-hud-dir{display:flex;align-items:center;gap:10px;font-weight:bold}',
'#jj-pause{pointer-events:auto;width:46px;height:46px;border-radius:50%;border:2px solid rgba(255,255,255,.8);background:rgba(10,30,50,.65);color:#fff;font-size:17px;cursor:pointer}',
'.jj-bee{position:absolute;top:17%;left:50%;transform:translateX(-50%);background:rgba(255,255,255,.92);border-radius:999px;padding:4px 16px;font-weight:bold;color:#5a4310;pointer-events:none}',
'.jj-joy{position:absolute;left:26px;bottom:26px;width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.16);border:2px solid rgba(255,255,255,.55);touch-action:none}',
'.jj-knob{position:absolute;left:50%;top:50%;width:58px;height:58px;border-radius:50%;background:rgba(255,255,255,.78);border:2px solid rgba(20,50,80,.5);transform:translate(-50%,-50%);pointer-events:none}',
'.jj-botoes{position:absolute;right:24px;bottom:30px;display:flex;flex-direction:column;gap:14px;align-items:flex-end}',
'.jj-botoes button{border:2px solid rgba(255,255,255,.75);border-radius:999px;padding:16px 24px;font-size:17px;font-weight:bold;color:#fff;background:rgba(10,30,50,.6);cursor:pointer;touch-action:none}',
'#jj-acao{background:#1a73c9}',
'#jj-correr.ativo{background:#e8a33d}',
'.jj-virar{position:absolute;inset:0;z-index:5;display:none;align-items:center;justify-content:center;text-align:center;background:#10283f;color:#fff;padding:24px}',
'.jj-painel{position:absolute;inset:0;z-index:6;display:flex;align-items:center;justify-content:center;background:rgba(5,15,28,.55);padding:16px;box-sizing:border-box}',
'.jj-caixa{background:rgba(13,32,54,.96);color:#eef4fb;border:1px solid rgba(255,255,255,.25);border-radius:18px;padding:20px 22px;max-width:620px;width:100%;max-height:92%;overflow:auto;box-shadow:0 18px 50px rgba(0,0,0,.5)}',
'.jj-caixa h3{margin:4px 0 8px;font-size:23px;color:#fff}',
'.jj-ano{letter-spacing:2px;font-size:12px;font-weight:bold;color:#ffd94d;margin:0}',
'.jj-ref{color:#b9c9da;font-size:13.5px}',
'.jj-fala{font-size:19px;line-height:1.5}',
'.jj-versiculo{font-size:19px;line-height:1.5;color:#ffe9b0}',
'.jj-linha-botoes{display:flex;gap:10px;flex-wrap:wrap;margin-top:16px}',
'.jj-linha-botoes button{flex:1;min-width:140px;border:0;border-radius:12px;padding:15px 16px;font-size:16.5px;font-weight:bold;cursor:pointer;color:#fff}',
'.jj-azul{background:#1a73c9}.jj-vermelho{background:#c92b3a}.jj-amarelo{background:#e8b93d;color:#3a2c00!important}.jj-preto{background:#111}',
'#jj-orar{background:rgba(122,82,0,.78)}',
'.jj-painel-cena{background:transparent;align-items:flex-end;justify-content:center;pointer-events:none;padding-bottom:9vh}',
'.jj-legenda{pointer-events:auto;background:rgba(10,22,38,.82);border:1px solid rgba(255,217,77,.55);border-radius:16px;padding:12px 18px;max-width:560px;width:100%;color:#eef4fb;text-align:center}',
'.jj-legenda .jj-linha-botoes{margin-top:8px}'
].join('\n');
var estilo=document.createElement('style');
estilo.textContent=CSS_JJ;
document.head.appendChild(estilo);
window.renderizarCardJesus=renderizarCardJesus;
window.renderizarAvisosCriador=renderizarAvisosCriador;
renderizarCardJesus();
renderizarAvisosCriador();
setInterval(function(){ renderizarCardJesus(); renderizarAvisosCriador(); },8000);
})();
