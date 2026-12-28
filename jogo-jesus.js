// ===== Ministério de Jesus — mundo aberto 3D de verdade =====
// Three.js (baixado da CDN ao abrir o jogo) com terreno, casas, arvores e
// personagens 3D articulados; joystick no celular deitado em tela cheia,
// camera orbital que gira arrastando o dedo na metade direita, missoes
// na ordem dos evangelhos, cutscenes com voz e versiculo, do batismo no
// Jordao ate a Santa Ceia. Textos conferidos com as referencias citadas.
(function(){
'use strict';
// Mapa ampliado de novo (David: "aumente o mapa, afaste as coisas"):
// coordenadas autorais 260x180 escaladas por UM fator unico, entao
// missoes, vilas, lago, rio e templo crescem juntos e tudo
// fica mais espacado. Velocidade de Jesus sobe na mesma proporcao.
var ESCALA_MAPA=1.7;
var MUNDO={largura:442,altura:306};
var LAGO={x:119,y:93.5,rx:78.2,ry:49.3}; // centro/raios do lago (70,55,46,29 x1.7)
var VEL_ANDAR=10.7, VEL_CORRER=19;
function escMapa(v){ return v*ESCALA_MAPA; }
function escPonto(p){ return [p[0]*ESCALA_MAPA,p[1]*ESCALA_MAPA]; }
function missoesJesus(){
 // tipo: falar | coletar | entregar | ensinar | encontrar | atravessar
 var lista=[
 // ---------- ANO 1 ----------
 {ano:1,titulo:'O batismo no Jordão',ref:'Mateus 3:13-17',tipo:'falar',categoria:'nenhuma',inicio:[196,96],alvo:[206,88],npc:'João Batista',cor:'#8a6d3b',
  objetivo:'Vá até João Batista, no rio Jordão.',
  falas:[['João Batista','Eu preciso ser batizado por ti, e tu vens a mim?'],['Jesus','Deixa por agora, porque assim nos convém cumprir toda a justiça.'],['Narrador','E eis uma voz dos céus, que dizia: Este é o meu Filho amado, em quem me comprazo.']],
  versiculo:'"Este é o meu Filho amado, em quem me comprazo." — Mateus 3:17'},
 {ano:1,titulo:'A tentação no deserto',ref:'Mateus 4:1-11',tipo:'coletar',categoria:'nenhuma',inicio:[150,140],alvo:[150,150],itens:3,itemNome:'"Está escrito"',perigo:2,
  objetivo:'No deserto, colete os 3 "Está escrito" e desvie das tentações.',
  falas:[['Jesus','Nem só de pão viverá o homem, mas de toda palavra que sai da boca de Deus.'],['Jesus','Também está escrito: Não tentarás o Senhor teu Deus.'],['Jesus','Vai-te, Satanás, porque está escrito: Ao Senhor teu Deus adorarás, e só a ele servirás.']],
  versiculo:'"Ao Senhor teu Deus adorarás, e só a ele servirás." — Mateus 4:10'},
 {ano:1,titulo:'Simão e André no barco',ref:'Mateus 4:18-20',tipo:'falar',categoria:'nenhuma',inicio:[96,84],alvo:[88,72],npc:'Simão e André',cor:'#3a6b8a',
  objetivo:'Chegue ao barco no lago e chame Simão e André.',
  falas:[['Jesus','Vinde após mim, e eu vos farei pescadores de homens.'],['Narrador','E eles, deixando logo as redes, seguiram-no.']],
  versiculo:'"Vinde após mim, e eu vos farei pescadores de homens." — Mateus 4:19'},
 {ano:1,titulo:'Tiago e João remendam as redes',ref:'Mateus 4:21-22',tipo:'falar',categoria:'nenhuma',inicio:[88,72],alvo:[76,64],npc:'Tiago e João',cor:'#5b7a3a',
  objetivo:'Chame Tiago e João, filhos de Zebedeu.',
  falas:[['Jesus','Segui-me.'],['Narrador','E eles, deixando logo o barco e seu pai, seguiram-no.']],
  versiculo:'"Deixando logo o barco e seu pai, seguiram-no." — Mateus 4:22'},
 {ano:1,titulo:'Filipe e Natanael debaixo da figueira',ref:'João 1:43-51',tipo:'encontrar',categoria:'nenhuma',inicio:[112,96],alvo:[124,104],npc:'Natanael',cor:'#7a5a2e',
  objetivo:'Encontre Natanael debaixo da figueira.',
  falas:[['Filipe','Achamos aquele de quem Moisés escreveu na lei: Jesus, o filho de José, de Nazaré.'],['Natanael','Pode vir alguma coisa boa de Nazaré?'],['Jesus','Eis aqui um verdadeiro israelita, em quem não há dolo. Antes que Filipe te chamasse, estando tu debaixo da figueira, te vi.'],['Natanael','Rabi, tu és o Filho de Deus; tu és o Rei de Israel.']],
  versiculo:'"Antes que Filipe te chamasse, estando tu debaixo da figueira, te vi." — João 1:48'},
 {ano:1,titulo:'As bodas de Caná',ref:'João 2:1-11',tipo:'entregar',categoria:'milagre',inicio:[118,84],alvo:[112,78],itens:3,itemNome:'talha de água',entrega:[126,76],npc:'Mestre-sala',cor:'#7a3b69',
  objetivo:'Encha as 3 talhas de água e leve ao mestre-sala da festa.',
  falas:[['Maria','Eles não têm vinho. Fazei tudo quanto ele vos disser.'],['Jesus','Enchei de água estas talhas. Agora tirai e levai ao mestre-sala.'],['Narrador','E o mestre-sala provou a água feita vinho. Este princípio de sinais fez Jesus em Caná da Galileia.']],
  versiculo:'"Este princípio de sinais fez Jesus em Caná da Galileia, e manifestou a sua glória." — João 2:11'},
 {ano:1,titulo:'Nicodemos à noite',ref:'João 3:1-21',tipo:'falar',categoria:'ensinar',inicio:[222,70],alvo:[230,64],npc:'Nicodemos',cor:'#4a4a6b',noite:true,
  objetivo:'Receba Nicodemos, que veio de noite.',
  falas:[['Nicodemos','Rabi, bem sabemos que és Mestre, vindo de Deus.'],['Jesus','Na verdade, na verdade te digo que aquele que não nascer de novo não pode ver o reino de Deus.'],['Jesus','Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito, para que todo aquele que nele crê não pereça, mas tenha a vida eterna.']],
  versiculo:'"Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito." — João 3:16'},
 {ano:1,titulo:'A samaritana no poço',ref:'João 4:5-30',tipo:'falar',categoria:'ensinar',inicio:[170,110],alvo:[176,104],npc:'Mulher samaritana',cor:'#a04a6b',
  objetivo:'Vá ao poço de Jacó e fale com a samaritana.',
  falas:[['Jesus','Dá-me de beber. Se tu conheceras o dom de Deus, tu lhe pedirias, e ele te daria água viva.'],['Jesus','Aquele que beber da água que eu lhe der nunca terá sede; porque a água que eu lhe der se fará nele uma fonte de água que salte para a vida eterna.'],['Mulher samaritana','Senhor, dá-me dessa água, para que eu não tenha sede.']],
  versiculo:'"A água que eu lhe der se fará nele uma fonte de água que salte para a vida eterna." — João 4:14'},
 {ano:1,titulo:'A pesca milagrosa',ref:'Lucas 5:1-11',tipo:'coletar',categoria:'milagre',inicio:[84,80],alvo:[70,62],itens:5,itemNome:'peixe',
  objetivo:'Lance a rede: colete os peixes no lago.',
  falas:[['Simão Pedro','Mestre, havendo trabalhado toda a noite, nada apanhamos; mas, sobre a tua palavra, lançarei a rede.'],['Narrador','E, fazendo assim, colheram uma grande quantidade de peixes, e rompia-se-lhes a rede.'],['Jesus','Não temas; de agora em diante serás pescador de homens.']],
  versiculo:'"Sobre a tua palavra, lançarei a rede." — Lucas 5:5'},
 {ano:1,titulo:'O paralítico pelo telhado',ref:'Marcos 2:1-12',tipo:'falar',categoria:'cura',inicio:[104,92],alvo:[110,88],npc:'Paralítico',cor:'#6b4a2e',
  objetivo:'Receba o paralítico descido pelo telhado.',
  falas:[['Jesus','Filho, perdoados estão os teus pecados.'],['Jesus','Para que saibais que o Filho do homem tem na terra poder para perdoar pecados: a ti te digo, levanta-te, toma o teu leito, e vai para tua casa.'],['Narrador','E ele se levantou, tomou o leito e saiu diante de todos.']],
  versiculo:'"Levanta-te, toma o teu leito, e vai para tua casa." — Marcos 2:11'},
 {ano:1,titulo:'O chamado de Mateus',ref:'Mateus 9:9-13',tipo:'falar',categoria:'nenhuma',inicio:[100,100],alvo:[94,104],npc:'Mateus',cor:'#2e5a6b',
  objetivo:'Chame Mateus na coletoria.',
  falas:[['Jesus','Segue-me.'],['Narrador','E ele, levantando-se, o seguiu.'],['Jesus','Não necessitam de médico os sãos, mas sim os doentes. Eu não vim a chamar os justos, mas os pecadores, ao arrependimento.']],
  versiculo:'"Eu não vim a chamar os justos, mas os pecadores, ao arrependimento." — Mateus 9:13'},
 {ano:1,titulo:'Os doze apóstolos',ref:'Mateus 10:1-4',tipo:'ensinar',categoria:'ensinar',inicio:[120,60],alvo:[128,52],
  objetivo:'Suba ao monte, junte a multidão e aperte Ensinar.',
  falas:[['Narrador','E, chamando os seus doze discípulos, deu-lhes poder sobre os espíritos imundos, para os expulsarem, e para curarem toda enfermidade.'],['Jesus','Não ireis pelo caminho dos gentios; mas ide antes às ovelhas perdidas da casa de Israel. E, indo, pregai, dizendo: É chegado o reino dos céus.']],
  versiculo:'"É chegado o reino dos céus." — Mateus 10:7'},
 // ---------- ANO 2 ----------
 {ano:2,titulo:'O Sermão do Monte',ref:'Mateus 5-7',tipo:'ensinar',categoria:'ensinar',inicio:[122,58],alvo:[132,46],
  objetivo:'A multidão espera no monte. Aperte Ensinar.',
  falas:[['Jesus','Bem-aventurados os pobres de espírito, porque deles é o reino dos céus. Bem-aventurados os que choram, porque eles serão consolados.'],['Jesus','Vós sois a luz do mundo. Assim resplandeça a vossa luz diante dos homens.'],['Jesus','Buscai primeiro o reino de Deus, e a sua justiça, e todas estas coisas vos serão acrescentadas.']],
  versiculo:'"Buscai primeiro o reino de Deus, e a sua justiça." — Mateus 6:33'},
 {ano:2,titulo:'O servo do centurião',ref:'Mateus 8:5-13',tipo:'falar',categoria:'cura',inicio:[108,78],alvo:[102,72],npc:'Centurião',cor:'#6b2d2d',
  objetivo:'Ouça o centurião em Cafarnaum.',
  falas:[['Centurião','Senhor, não sou digno de que entres debaixo do meu telhado, mas dize somente uma palavra, e o meu criado há de sarar.'],['Jesus','Em verdade vos digo que nem mesmo em Israel encontrei tanta fé. Vai, e como creste te seja feito.']],
  versiculo:'"Nem mesmo em Israel encontrei tanta fé." — Mateus 8:10'},
 {ano:2,titulo:'A tempestade acalmada',ref:'Marcos 4:35-41',tipo:'atravessar',categoria:'milagre',inicio:[92,66],alvo:[52,44],perigo:3,
  objetivo:'Atravesse o lago em meio à tempestade até o outro lado.',
  falas:[['Discípulos','Mestre, não se te dá que pereçamos?'],['Jesus','Cala-te, aquieta-te.'],['Narrador','E o vento se aquietou, e houve grande bonança. Por que sois tão tímidos? Ainda não tendes fé?']],
  versiculo:'"Cala-te, aquieta-te." — Marcos 4:39'},
 {ano:2,titulo:'A filha de Jairo',ref:'Marcos 5:21-43',tipo:'falar',categoria:'cura',inicio:[98,88],alvo:[104,94],npc:'Jairo',cor:'#3a5a3a',
  objetivo:'Vá com Jairo até a casa dele.',
  falas:[['Jairo','Minha filha está morrendo; rogo-te que venhas e lhe imponhas as mãos, para que sare, e viva.'],['Jesus','Não temas, crê somente. Talita cumi: Menina, a ti te digo, levanta-te.'],['Narrador','E logo a menina se levantou, e andava, pois já tinha doze anos.']],
  versiculo:'"Não temas, crê somente." — Marcos 5:36'},
 {ano:2,titulo:'A multiplicação dos pães',ref:'João 6:1-14',tipo:'entregar',categoria:'milagre',inicio:[58,32],alvo:[52,27],itens:5,itemNome:'pão e peixe',entrega:[63,31],npc:'Multidão',cor:'#8a6d3b',
  objetivo:'Recolha os pães e peixes e distribua à multidão.',
  falas:[['André','Está aqui um rapaz que tem cinco pães de cevada e dois peixinhos; mas que é isto para tantos?'],['Jesus','Fazei assentar os homens.'],['Narrador','E Jesus tomou os pães, e, havendo dado graças, repartiu-os. E comeram cerca de cinco mil homens.']],
  versiculo:'"E comeram cerca de cinco mil homens." — João 6:10'},
 {ano:2,titulo:'Andando sobre as águas',ref:'Mateus 14:22-33',tipo:'atravessar',categoria:'milagre',inicio:[56,44],alvo:[86,66],perigo:3,noite:true,
  objetivo:'Atravesse o mar andando sobre as águas até o barco.',
  falas:[['Discípulos','É um fantasma!'],['Jesus','Tende bom ânimo, sou eu, não temais.'],['Pedro','Senhor, salva-me!'],['Jesus','Homem de pouca fé, por que duvidaste?']],
  versiculo:'"Tende bom ânimo, sou eu, não temais." — Mateus 14:27'},
 {ano:2,titulo:'A transfiguração',ref:'Mateus 17:1-8',tipo:'falar',categoria:'milagre',inicio:[136,40],alvo:[142,30],npc:'Pedro, Tiago e João',cor:'#d9c98a',
  objetivo:'Suba ao alto monte com Pedro, Tiago e João.',
  falas:[['Narrador','E transfigurou-se diante deles; e o seu rosto resplandeceu como o sol, e as suas vestes se tornaram brancas como a luz.'],['Pedro','Senhor, bom é estarmos aqui.'],['Narrador','Eis uma voz da nuvem, que dizia: Este é o meu Filho amado, em quem me comprazo; escutai-o.']],
  versiculo:'"Este é o meu Filho amado, em quem me comprazo; escutai-o." — Mateus 17:5'},
 {ano:2,titulo:'O bom samaritano',ref:'Lucas 10:25-37',tipo:'entregar',categoria:'ajudar',inicio:[196,120],alvo:[188,126],itens:1,itemNome:'azeite e vinho',entrega:[202,132],npc:'Homem ferido',cor:'#7a4a21',
  objetivo:'Pegue o azeite e o vinho e socorra o homem ferido no caminho.',
  falas:[['Jesus','Certo homem descia de Jerusalém para Jericó, e caiu nas mãos dos salteadores. Um samaritano, que ia de viagem, chegou ao pé dele e, vendo-o, moveu-se de íntima compaixão.'],['Jesus','Qual, pois, destes três te parece que foi o próximo daquele que caiu nas mãos dos salteadores? Vai, e faze da mesma maneira.']],
  versiculo:'"Vai, e faze da mesma maneira." — Lucas 10:37'},
 {ano:2,titulo:'A ovelha perdida',ref:'Lucas 15:3-7',tipo:'encontrar',categoria:'ovelha',inicio:[140,96],alvo:[158,84],npc:'Ovelha perdida',cor:'#f2ead8',ovelha:true,
  objetivo:'Encontre a ovelha perdida guiado pelo "bééé" e carregue-a de volta.',
  falas:[['Jesus','Qual de vós, tendo cem ovelhas, e perdendo uma delas, não deixa no deserto as noventa e nove, e não vai após a perdida até que venha a achá-la?'],['Jesus','Achei a minha ovelha perdida. Digo-vos que assim haverá maior alegria no céu por um pecador que se arrepende.']],
  versiculo:'"Haverá maior alegria no céu por um pecador que se arrepende." — Lucas 15:7'},
 {ano:2,titulo:'O filho pródigo',ref:'Lucas 15:11-32',tipo:'falar',categoria:'ensinar',inicio:[146,108],alvo:[152,114],npc:'Pai do pródigo',cor:'#5a6b7a',
  objetivo:'Conte a parábola junto à casa do pai.',
  falas:[['Jesus','Um homem tinha dois filhos. O mais novo partiu para uma terra longínqua e ali desperdiçou os seus bens. Caindo em si, disse: Levantar-me-ei, e irei ter com meu pai.'],['Jesus','E, levantando-se, foi para seu pai; e, quando ainda estava longe, avistou-o seu pai, e moveu-se de íntima compaixão, e, correndo, lançou-se-lhe ao pescoço, e o beijou.'],['Jesus','Porque este meu filho estava morto, e reviveu; tinha-se perdido, e foi achado.']],
  versiculo:'"Este meu filho estava morto, e reviveu; tinha-se perdido, e foi achado." — Lucas 15:24'},
 {ano:2,titulo:'Os dez leprosos',ref:'Lucas 17:11-19',tipo:'falar',categoria:'cura',inicio:[182,96],alvo:[188,90],npc:'Dez leprosos',cor:'#9a8a6a',
  objetivo:'Ouça os dez leprosos no caminho.',
  falas:[['Dez leprosos','Jesus, Mestre, tem misericórdia de nós!'],['Jesus','Ide, e mostrai-vos aos sacerdotes.'],['Narrador','E aconteceu que, indo eles, ficaram limpos. E um deles, vendo que estava são, voltou, glorificando a Deus em alta voz.'],['Jesus','Não foram dez os limpos? E onde estão os nove? A tua fé te salvou.']],
  versiculo:'"A tua fé te salvou." — Lucas 17:19'},
 {ano:2,titulo:'O jovem rico',ref:'Marcos 10:17-27',tipo:'falar',categoria:'ensinar',inicio:[190,132],alvo:[196,138],npc:'Jovem rico',cor:'#7a2d5b',
  objetivo:'Ouça o jovem rico no caminho.',
  falas:[['Jovem rico','Bom Mestre, que farei para herdar a vida eterna?'],['Jesus','Falta-te uma coisa: vai, vende tudo quanto tens, e dá-o aos pobres, e terás um tesouro no céu; e vem, toma a cruz, e segue-me.'],['Jesus','Para os homens é impossível, mas não para Deus, porque para Deus todas as coisas são possíveis.']],
  versiculo:'"Para Deus todas as coisas são possíveis." — Marcos 10:27'},
 // ---------- ANO 3 ----------
 {ano:3,titulo:'Lázaro, vem para fora',ref:'João 11:1-44',tipo:'falar',categoria:'cura',inicio:[214,96],alvo:[220,102],npc:'Marta e Maria',cor:'#5b4a7a',
  objetivo:'Vá a Betânia, à casa de Marta e Maria.',
  falas:[['Marta','Senhor, se tu estivesses aqui, meu irmão não teria morrido.'],['Jesus','Eu sou a ressurreição e a vida; quem crê em mim, ainda que esteja morto, viverá.'],['Narrador','Jesus chorou. E clamou com grande voz: Lázaro, vem para fora! E o defunto saiu.']],
  versiculo:'"Eu sou a ressurreição e a vida." — João 11:25'},
 {ano:3,titulo:'Zaqueu na árvore',ref:'Lucas 19:1-10',tipo:'encontrar',categoria:'ajudar',inicio:[204,116],alvo:[212,110],npc:'Zaqueu',cor:'#2e7a5a',
  objetivo:'Encontre Zaqueu escondido na figueira brava.',
  falas:[['Jesus','Zaqueu, desce depressa, porque hoje me convém pousar em tua casa.'],['Zaqueu','Senhor, eis que eu dou aos pobres metade dos meus bens; e, se nalguma coisa tenho defraudado alguém, o restituo quadruplicado.'],['Jesus','Hoje veio a salvação a esta casa, porque o Filho do homem veio buscar e salvar o que se havia perdido.']],
  versiculo:'"O Filho do homem veio buscar e salvar o que se havia perdido." — Lucas 19:10'},
 {ano:3,titulo:'Bartimeu, o cego',ref:'Marcos 10:46-52',tipo:'falar',categoria:'cura',inicio:[200,124],alvo:[206,120],npc:'Bartimeu',cor:'#6b5a3a',
  objetivo:'Ouça Bartimeu à beira do caminho.',
  falas:[['Bartimeu','Jesus, Filho de Davi, tem misericórdia de mim!'],['Jesus','Que queres que te faça?'],['Bartimeu','Mestre, que eu tenha vista.'],['Jesus','Vai, a tua fé te salvou.']],
  versiculo:'"Vai, a tua fé te salvou." — Marcos 10:52'},
 {ano:3,titulo:'A entrada em Jerusalém',ref:'Mateus 21:1-11',tipo:'atravessar',categoria:'nenhuma',inicio:[216,84],alvo:[238,76],perigo:2,
  objetivo:'Entre em Jerusalém pelo caminho de palmas.',
  falas:[['Multidão','Hosana ao Filho de Davi! Bendito o que vem em nome do Senhor! Hosana nas alturas!'],['Narrador','E, entrando ele em Jerusalém, toda a cidade se alvoroçou, dizendo: Quem é este?']],
  versiculo:'"Bendito o que vem em nome do Senhor!" — Mateus 21:9'},
 {ano:3,titulo:'As mesas do templo',ref:'Mateus 21:12-13',tipo:'coletar',categoria:'nenhuma',inicio:[232,72],alvo:[240,66],itens:3,itemNome:'mesa dos cambistas',
  objetivo:'No templo, derrube as 3 mesas dos cambistas.',
  falas:[['Jesus','Está escrito: A minha casa será chamada casa de oração; mas vós a tendes convertido em covil de ladrões.']],
  versiculo:'"A minha casa será chamada casa de oração." — Mateus 21:13'},
 // Missao nova (Ano 3, entre Mesas e Viuva, ordem de Mt 21-22). Sem MP3
 // gravado: voz do aparelho (voz:null). As seguintes guardam a base de
 // voz antiga (m30/m31/m32) para nao trocar as falas gravadas.
 {ano:3,titulo:'O tributo a César',ref:'Mateus 22:15-22',tipo:'falar',categoria:'ensinar',inicio:[236,88],alvo:[245,80],npc:'Fariseus e herodianos',cor:'#4a4a6b',voz:null,moeda:true,botaoAcao:'🪙 Mostrar a moeda',
  objetivo:'Os fariseus e herodianos vêm com uma pergunta armadilha sobre o tributo a César.',
  falas:[['Fariseus e herodianos','Mestre, bem sabemos que és verdadeiro. É lícito pagar tributo a César ou não?'],
   ['Jesus','Mostrai-me a moeda do tributo. De quem é esta efígie e inscrição?'],
   ['Fariseus e herodianos','De César.'],
   ['Jesus','Dai, pois, a César o que é de César, e a Deus o que é de Deus.'],
   ['Narrador','E eles, ouvindo isto, admiraram-se; e, deixando-o, se retiraram.']],
  versiculo:'"Dai, pois, a César o que é de César, e a Deus o que é de Deus." — Mateus 22:21'},
 {ano:3,titulo:'A viúva pobre',ref:'Marcos 12:41-44',tipo:'falar',categoria:'ajudar',inicio:[236,80],alvo:[242,84],npc:'Viúva pobre',cor:'#8a7a5a',voz:'m30',
  objetivo:'Veja a viúva junto ao gazofilácio.',
  falas:[['Narrador','E veio uma pobre viúva, e lançou duas pequenas moedas.'],['Jesus','Em verdade vos digo que esta pobre viúva lançou mais do que todos os que lançaram no gazofilácio; porque ela, da sua pobreza, lançou tudo o que tinha.']],
  versiculo:'"Ela, da sua pobreza, lançou tudo o que tinha." — Marcos 12:44'},
 {ano:3,titulo:'O lava-pés',ref:'João 13:1-17',tipo:'entregar',categoria:'ajudar',inicio:[228,92],alvo:[222,88],itens:1,itemNome:'bacia com água',entrega:[234,96],npc:'Discípulos',cor:'#4a6b8a',noite:true,voz:'m31',
  objetivo:'Pegue a bacia e lave os pés dos discípulos.',
  falas:[['Pedro','Senhor, tu lavas-me os pés a mim?'],['Jesus','Se eu te não lavar, não tens parte comigo.'],['Jesus','Se eu, vosso Senhor e Mestre, vos lavei os pés, vós deveis também lavar os pés uns aos outros.']],
  versiculo:'"Vós deveis também lavar os pés uns aos outros." — João 13:14'},
 {ano:3,titulo:'A Santa Ceia',ref:'Mateus 26:26-28; João 13:21-30',tipo:'falar',categoria:'nenhuma',inicio:[230,98],alvo:[238,100],npc:'Os doze',cor:'#7a2d2d',noite:true,final:true,voz:'m32',
  objetivo:'Sente-se à mesa com os doze para a Santa Ceia.',
  falas:[['Jesus','Tomai, comei; isto é o meu corpo. Bebei dela todos; porque isto é o meu sangue, o sangue do novo testamento, que é derramado por muitos, para remissão dos pecados.'],['Jesus','Em verdade vos digo que um de vós me há de trair.'],['Judas','Porventura sou eu, Rabi?'],['Jesus','Tu o disseste. Judas, a quem você pertence? O que fazes, faze-o depressa.'],['Narrador','E Judas saiu logo. E era já noite. Fim da jornada dos 3 anos — até a Santa Ceia.']],
  versiculo:'"Isto é o meu sangue, o sangue do novo testamento." — Mateus 26:28'}
 ];
 lista.forEach(function(m){
  m.inicio=escPonto(m.inicio); m.alvo=escPonto(m.alvo);
  if(m.entrega) m.entrega=escPonto(m.entrega);
 });
 return lista;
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
LUGARES.forEach(function(l){ l.x=escMapa(l.x); l.y=escMapa(l.y); });
var MULTIDOES=[[132,48],[104,84],[54,24],[238,80],[120,88]].map(escPonto); // 3a na margem norte, fora do lago
var CAMINHOS=[[102,76,120,80],[120,80,176,104],[176,104,206,118],[206,118,220,100],
 [220,100,238,76],[102,76,134,42],[102,76,146,110],[146,110,176,104],[206,90,206,118],
 [70,55,102,76],[238,76,220,100],[150,140,196,96]];
CAMINHOS=CAMINHOS.map(function(c){
 return [escMapa(c[0]),escMapa(c[1]),escMapa(c[2]),escMapa(c[3])];
});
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
// Pontos de missao (inicio/alvo/entrega/itens): arvore nenhuma nasce em
// cima deles nem no meio do caminho, para nao esconder NPC/item/spawn.
var PONTOS_MISSAO=[];
missoesJesus().forEach(function(m,indice){
 PONTOS_MISSAO.push(m.inicio,m.alvo);
 if(m.entrega) PONTOS_MISSAO.push(m.entrega);
 if(m.itens) for(var i=0;i<m.itens;i++){
  var ang=(i/Math.max(1,m.itens))*Math.PI*2+indice;
  PONTOS_MISSAO.push([m.alvo[0]+Math.cos(ang)*(5.2+i*2),m.alvo[1]+Math.sin(ang)*(4+i*1.5)]);
 }
});
function longeDeMissao(x,y,dist){
 for(var i=0;i<PONTOS_MISSAO.length;i++)
  if(Math.hypot(x-PONTOS_MISSAO[i][0],y-PONTOS_MISSAO[i][1])<dist) return false;
 return true;
}
// Arvores frutiferas: figueiras e frutiferas perto das vilas, dos caminhos
// e do rio, longe dos pontos de missao e fora da agua. A fruta volta
// depois de um tempo; comer e vida (coracao), nao ponto.
var FRUTIFERAS=(function(){
 var lista=[];
 var bases=[[102,76],[120,80],[176,104],[206,118],[220,100],[238,76],[146,110],[134,42],[206,90],[70,55],[96,96],[228,92],[158,128]].map(escPonto);
 for(var i=0;i<2600&&lista.length<76;i++){
  var base=bases[i%bases.length];
  var ang=semear(i+401)*Math.PI*2, dist=10+semear(i+411)*30;
  var x=Math.max(6,Math.min(MUNDO.largura-6,base[0]+Math.cos(ang)*dist));
  var y=Math.max(6,Math.min(MUNDO.altura-6,base[1]+Math.sin(ang)*dist));
  if(naAguaOuMargem(x,y,2)) continue;
  var perto=false;
  lista.forEach(function(f){ if(Math.hypot(f.x-x,f.y-y)<11) perto=true; });
  if(!longeDeMissao(x,y,7)||distCaminho(x,y)<3.6) perto=true;
  if(perto) continue;
  lista.push({x:x,y:y,esc:0.95+semear(i+421)*0.5});
 }
 return lista;
})();
function semear(n){ var x=Math.sin(n*127.1)*43758.5453; return x-Math.floor(x); }
var DECOR=[];
for(var i=0;i<3200;i++){
 var x=6+semear(i+1)*(MUNDO.largura-12), y=6+semear(i+101)*(MUNDO.altura-12);
 var tipo=semear(i+201)<0.55?'arvore':(semear(i+201)<0.8?'pedra':'arbusto');
 if(naAguaOuMargem(x,y,1.8)) continue; // nada dentro d'agua nem na areia
 if(ehDeserto(x,y)&&tipo==='arvore') tipo='pedra';
 if(tipo==='arvore'&&(distCaminho(x,y)<3.8||!longeDeMissao(x,y,5))) continue;
 var colado=false; // respiro entre arvores/pedras: nada amontoado
 for(var dj=0;dj<DECOR.length;dj++){
  var minD=(tipo==='arvore'||DECOR[dj].tipo==='arvore')?4.6:2.8;
  if(Math.hypot(DECOR[dj].x-x,DECOR[dj].y-y)<minD){ colado=true; break; }
 }
 if(colado) continue;
 DECOR.push({x:x,y:y,tipo:tipo,esc:0.8+semear(i+301)*1.1});
}
// Casas das vilas: NUNCA em cima de ponto de missao (inicio/alvo/itens/
// entrega das 32) — senao Jesus nasce dentro da casa e trava (Cana), ou o
// NPC/item fica escondido dentro da parede. Sorteia candidatos ate achar
// 9 por vila longe dos pontos, umas das outras e fora da agua.
var CASAS=[];
(function(){
 var pontos=[];
 missoesJesus().forEach(function(m,indice){
  pontos.push(m.inicio,m.alvo);
  if(m.entrega) pontos.push(m.entrega);
  if(m.itens) for(var i=0;i<m.itens;i++){
   var ang=(i/Math.max(1,m.itens))*Math.PI*2+indice;
   pontos.push([m.alvo[0]+Math.cos(ang)*(5.2+i*2),m.alvo[1]+Math.sin(ang)*(4+i*1.5)]);
  }
 });
 [[102,76],[120,80],[176,104],[206,118],[220,100],[238,76],[146,110]].map(escPonto).forEach(function(c,ci){
  var aceitas=0;
  for(var k=0;k<1400&&aceitas<10;k++){
   var casa={x:c[0]-25+semear(ci*977+k*3)*50,
             y:c[1]-20+semear(ci*977+k*3+50)*40,
             esc:0.8+semear(ci*977+k*3+90)*0.7,
             giro:semear(ci*977+k*3+130)*Math.PI*2};
   // casa INTEIRA fora d'agua: retangulo girado + escada + margem de
   // areia (antes so o centro era checado e o canto entrava no lago)
   if(casaNaAgua(casa,2.4)) continue;
   var longe=true;
   for(var pi=0;pi<pontos.length;pi++){
    if(Math.hypot(casa.x-pontos[pi][0],casa.y-pontos[pi][1])<3.4*casa.esc+2.2){ longe=false; break; }
   }
   if(!longe) continue;
   for(var oi=0;oi<CASAS.length;oi++){
    // casas nao se encostam: sobra corredor p/ passar sem espremer
    if(distanciaAteCasa(casa.x,casa.y,CASAS[oi])<3.6*casa.esc+2){ longe=false; break; }
   }
   if(!longe) continue;
   CASAS.push(casa); aceitas++;
  }
 });
})();
// ===== Easter eggs: milagres secundarios escondidos =====
// Sem marcador no mapa, sem feixe de luz, sem aviso: quem anda pelo
// mapa encontra. Cada easter egg vale +3 pontos (David), uma vez
// cada um (colecao). Locais a >=6 de qualquer ponto de missao.
var EASTER_EGGS=[
 {id:'sogra-pedro',titulo:'A sogra de Pedro',ref:'Marcos 1:29-31',categoria:'cura',
  x:210.5,y:119.0,npc:'Sogra de Pedro',cor:'#a04a6b',botao:'💬 Falar com a sogra de Pedro',
  falas:[['Narrador','E, chegando Jesus à casa de Pedro, viu a sogra dele deitada, e com febre.'],
   ['Jesus','Levanta-te, a febre te deixou.'],
   ['Narrador','E tocou-lhe na mão, e a febre a deixou; e levantou-se, e serviu-os.']],
  versiculo:'"E tocou-lhe na mão, e a febre a deixou." — Marcos 1:31'},
 {id:'leproso',titulo:'O leproso',ref:'Marcos 1:40-42',categoria:'cura',
  x:219.7,y:198.8,npc:'O leproso',cor:'#9a8a6a',botao:'💬 Falar com o leproso',
  falas:[['O leproso','Se quiseres, bem podes limpar-me.'],
   ['Jesus','Quero, sê limpo.'],
   ['Narrador','E, tendo dito isto, logo a lepra desapareceu, e ficou limpo.']],
  versiculo:'"Quero, sê limpo." — Marcos 1:41'},
 {id:'fluxo-sangue',titulo:'A mulher do fluxo de sangue',ref:'Marcos 5:25-34',categoria:'cura',
  x:151.7,y:149.1,npc:'Mulher do fluxo de sangue',cor:'#7a3b69',botao:'💬 Falar com a mulher',
  falas:[['Mulher do fluxo de sangue','Se eu tão-somente tocar o seu vestido, sararei.'],
   ['Jesus','Filha, a tua fé te salvou; vai em paz, e sê curada deste teu mal.']],
  versiculo:'"A tua fé te salvou; vai em paz." — Marcos 5:34'},
 {id:'confissao-pedro',titulo:'A confissão de Pedro',ref:'Mateus 16:13-18',categoria:'ensinar',
  x:44.5,y:34.0,npc:'Pedro',cor:'#3a6b8a',botao:'💬 Falar com Pedro',
  falas:[['Jesus','E vós, quem dizeis que eu sou?'],
   ['Pedro','Tu és o Cristo, o Filho do Deus vivo.'],
   ['Jesus','Bem-aventurado és tu, Simão Barjonas; e sobre esta pedra edificarei a minha igreja.']],
  versiculo:'"Tu és o Cristo, o Filho do Deus vivo." — Mateus 16:16'},
 {id:'marta-maria',titulo:'Marta e Maria',ref:'Lucas 10:38-42',categoria:'ensinar',
  x:397.5,y:198.8,npc:'Marta e Maria',cor:'#5b4a7a',botao:'💬 Falar com Marta e Maria',
  falas:[['Marta','Senhor, não se te dá que minha irmã me deixe servir só?'],
   ['Jesus','Marta, Marta, estás ansiosa e afadigada com muitas coisas; Maria escolheu a boa parte, a qual não lhe será tirada.']],
  versiculo:'"Maria escolheu a boa parte." — Lucas 10:42'},
 {id:'cego-nascenca',titulo:'O cego de nascença',ref:'João 9:1-7',categoria:'cura',
  x:389.7,y:73.2,npc:'Cego de nascença',cor:'#6b5a3a',botao:'💬 Falar com o cego',
  falas:[['Jesus','Nem ele pecou nem seus pais; mas foi assim para que se manifestem nele as obras de Deus.'],
   ['Jesus','Vai, lava-te no tanque de Siloé.'],
   ['Narrador','Foi, pois, e lavou-se, e voltou vendo.']],
  versiculo:'"Foi, pois, e lavou-se, e voltou vendo." — João 9:7'},
 {id:'figueira-seca',titulo:'A figueira seca',ref:'Marcos 11:12-14,20-21',categoria:'milagre',
  x:380.5,y:134.7,npc:'Pedro',cor:'#3a6b8a',botao:'🌿 Olhar a figueira',
  falas:[['Narrador','Jesus teve fome. E, vendo de longe uma figueira que tinha folhas, foi ver se nela acharia alguma coisa; mas não achou senão folhas.'],
   ['Jesus','Nunca mais coma alguém fruto de ti.'],
   ['Pedro','Mestre, eis que a figueira que amaldiçoaste se secou.']],
  versiculo:'"Nunca mais coma alguém fruto de ti." — Marcos 11:14'},
 {id:'filho-viuva-naim',titulo:'O filho da viúva de Naim',ref:'Lucas 7:11-15',categoria:'cura',
  x:258.9,y:222.3,npc:'Viúva de Naim',cor:'#8a7a5a',botao:'💬 Falar com a viúva',
  falas:[['Narrador','Levavam um defunto, filho único de sua mãe, que era viúva.'],
   ['Jesus','Não chores. Jovem, a ti te digo: Levanta-te.'],
   ['Narrador','E o defunto assentou-se, e começou a falar. E entregou-o à sua mãe.']],
  versiculo:'"Jovem, a ti te digo: Levanta-te." — Lucas 7:14'},
 {id:'mao-ressequida',titulo:'O homem da mão ressequida',ref:'Marcos 3:1-5',categoria:'cura',
  x:219.7,y:120.3,npc:'Homem da mão ressequida',cor:'#5a6b7a',botao:'💬 Falar com o homem',
  falas:[['Jesus','Estende a tua mão.'],
   ['Narrador','E ele a estendeu, e a mão lhe foi restituída sã como a outra.']],
  versiculo:'"Estende a tua mão." — Marcos 3:5'},
 {id:'mulher-encurvada',titulo:'A mulher encurvada',ref:'Lucas 13:10-13',categoria:'cura',
  x:290.3,y:150.4,npc:'Mulher encurvada',cor:'#a04a3a',botao:'💬 Falar com a mulher',
  falas:[['Jesus','Mulher, estás livre da tua enfermidade.'],
   ['Narrador','E pôs as mãos sobre ela, e logo se endireitou, e glorificava a Deus.']],
  versiculo:'"Mulher, estás livre da tua enfermidade." — Lucas 13:12'},
 {id:'moeda-peixe',titulo:'A moeda na boca do peixe',ref:'Mateus 17:24-27',categoria:'milagre',
  x:133.4,y:154.3,npc:'Pedro',cor:'#3a6b8a',botao:'💬 Falar com Pedro',
  falas:[['Jesus','Vai ao mar, lança o anzol, e o primeiro peixe que subir, toma-o, e, abrindo-lhe a boca, acharás um estáter.'],
   ['Jesus','Toma-o, e dá-lho por mim e por ti.']],
  versiculo:'"Abrindo-lhe a boca, acharás um estáter." — Mateus 17:27'},
 {id:'dez-virgens',titulo:'As dez virgens',ref:'Mateus 25:1-13',categoria:'ensinar',
  x:426.3,y:164.8,npc:'Discípulos',cor:'#d9c98a',botao:'📖 Ouvir a parábola',noite:true,multidao:true,
  falas:[['Jesus','O reino dos céus será semelhante a dez virgens que, tomando as suas lâmpadas, saíram ao encontro do esposo.'],
   ['Jesus','Vigiai, pois, porque não sabeis o dia nem a hora em que o Filho do homem há de vir.']],
  versiculo:'"Vigiai, pois, porque não sabeis o dia nem a hora." — Mateus 25:13'},
 {id:'templo-tres-dias',titulo:'Destruí este templo',ref:'João 2:19-21',categoria:'ensinar',
  x:426.3,y:128.2,npc:'Judeus no templo',cor:'#6b4a2e',botao:'💬 Ouvir no pátio do templo',
  falas:[['Jesus','Destruí este templo, e em três dias o levantarei.'],
   ['Judeus no templo','Em quarenta e seis anos foi edificado este templo, e tu o levantarás em três dias?'],
   ['Narrador','Mas ele falava do templo do seu corpo.']],
  versiculo:'"Mas ele falava do templo do seu corpo." — João 2:21'}
];
// ===== NPCs ambientes: as vilas com vida =====
// Moradores andando entre pontos da vila, duplas conversando, criancas
// brincando, pescadores nos barcos e gente carregando jarro. De noite
// recolhem para perto das casas. Nao tem colisao com Jesus (desviam).
var VILAS_NPC=[
 {nome:'Cafarnaum',x:102,y:76},{nome:'Caná',x:120,y:80},{nome:'Sicar',x:176,y:104},
 {nome:'Jericó',x:206,y:118},{nome:'Betânia',x:220,y:100},{nome:'Jerusalém',x:238,y:76},
 {nome:'Vila',x:146,y:110}];
VILAS_NPC.forEach(function(v){ v.x=escMapa(v.x); v.y=escMapa(v.y); });
var CORES_NPC=['#8a6d3b','#5b7a3a','#7a3b69','#3a6b8a','#a04a3a','#6b4a2e','#4a6b8a','#7a5a2e','#2e7a5a'];
function casaDaVila(vila,indice){
 var candidatas=CASAS.filter(function(c){
  return Math.hypot(c.x-vila.x,c.y-vila.y)<16;
 }).sort(function(a,b){
  return Math.hypot(a.x-vila.x,a.y-vila.y)-Math.hypot(b.x-vila.x,b.y-vila.y);
 });
 return candidatas.length?candidatas[indice%candidatas.length]:null;
}
function pontoSecoLivre(x,y){
 if(x<5||y<5||x>MUNDO.largura-5||y>MUNDO.altura-5) return false;
 if(naAguaOuMargem(x,y,1.5)) return false;
 if(!longeDeMissao(x,y,2.6)) return false;
 for(var i=0;i<CASAS.length;i++)
  if(distanciaAteCasa(x,y,CASAS[i])<1.3) return false;
 return true;
}
function pontoLivreVila(vila,semente,raioMin,raioMax){
 for(var t=0;t<80;t++){
  var ang=semear(semente+t*3)*Math.PI*2;
  var raio=raioMin+semear(semente+t*3+1)*(raioMax-raioMin);
  var x=vila.x+Math.cos(ang)*raio, y=vila.y+Math.sin(ang)*raio;
  if(pontoSecoLivre(x,y)) return {x:x,y:y};
 }
 // varredura deterministica: nunca devolve ponto na agua/na casa
 for(var r=3;r<30;r+=1.5)
  for(var a=0;a<24;a++){
   var px=vila.x+Math.cos(a/24*Math.PI*2)*r;
   var py=vila.y+Math.sin(a/24*Math.PI*2)*r;
   if(pontoSecoLivre(px,py)) return {x:px,y:py};
  }
 return {x:vila.x,y:vila.y};
}
// Rota de NPC: cada trecho (ida e volta do ciclo) fora d'agua.
function rotaSecaVila(vila,semente,nPontos,raioMin,raioMax){
 var pontos=[];
 for(var p=0;p<nPontos;p++){
  var escolhido=null;
  for(var t=0;t<40&&!escolhido;t++){
   var cand=pontoLivreVila(vila,semente+p*131+t*17,raioMin,raioMax);
   var anterior=pontos[pontos.length-1];
   if(anterior&&segmentoNaAgua(anterior,cand,1)) continue;
   if(p===nPontos-1&&pontos.length&&segmentoNaAgua(cand,pontos[0],1)) continue;
   if(pontos.some(function(q){ return Math.hypot(q.x-cand.x,q.y-cand.y)<4; })) continue;
   escolhido=cand;
  }
  pontos.push(escolhido||pontoLivreVila(vila,semente+p*131,raioMin,raioMax));
 }
 return pontos;
}
var NPCS_AMBIENTE=(function(){
 var lista=[];
 function novoNpc(tipo,vila,indice,extra){
  var casa=casaDaVila(vila,indice);
  var casaPos=pontoAoLadoDaCasa(casa)||pontoLivreVila(vila,indice*77+5,4,9);
  var npc={tipo:tipo,vila:vila.nome,cor:CORES_NPC[(lista.length*3+indice)%CORES_NPC.length],
   esc:tipo==='crianca'?0.62:0.92+semear(lista.length*7+indice)*0.14,
   casa:casaPos,fase:semear(lista.length*11+indice)*6.28,
   acena:(lista.length+indice)%3===0};
  if(extra) for(var k in extra) npc[k]=extra[k];
  lista.push(npc);
  return npc;
 }
 VILAS_NPC.forEach(function(vila,vi){
  // dupla conversando (balaozinho de vez em quando)
  var pontoConversa=pontoLivreVila(vila,vi*101+7,4.5,9.5);
  var a=novoNpc('conversa',vila,0,{x:pontoConversa.x-0.75,y:pontoConversa.y});
  var b=novoNpc('conversa',vila,1,{x:pontoConversa.x+0.75,y:pontoConversa.y});
  a.parceiro=lista.indexOf(b); b.parceiro=lista.indexOf(a);
  // dois moradores andando pela vila
  for(var m=0;m<2;m++){
   var pontos=rotaSecaVila(vila,vi*211+m*37+3,4,4,14);
   novoNpc('morador',vila,m+2,{x:pontos[0].x,y:pontos[0].y,pontos:pontos});
  }
  // crianca correndo em volta
  var centro=null;
  for(var tc=0;tc<40&&!centro;tc++){
   var candC=pontoLivreVila(vila,vi*307+5+tc*19,3.5,8);
   // circulo inteiro da crianca (raio 2.8) fora d'agua
   if(!naAguaOuMargem(candC.x,candC.y,4.6)) centro=candC;
  }
  centro=centro||pontoLivreVila(vila,vi*307+5,3.5,8);
  novoNpc('crianca',vila,4,{x:centro.x+2.8,y:centro.y,centro:centro});
 });
 // pescadores nos barcos do lago (remando / lancando a rede)
 [[84,68],[88,72],[64,44]].map(escPonto).forEach(function(barco,i){ // no barco, no lago
  novoNpc('pescador',VILAS_NPC[0],i+5,{x:barco[0],y:barco[1],barco:true,
   direcaoBase:Math.atan2(escMapa(70)-barco[0],escMapa(55)-barco[1])});
 });
 // gente carregando jarro: vila <-> poco / margem
 // jarro: vila <-> poco/margem, sempre em terra seca (margem, nao agua)
 [[{x:288,y:168},{x:295.5,y:173.5},VILAS_NPC[2]],       // Sicar -> poco de Jaco
  [{x:183,y:140},{x:173,y:135},VILAS_NPC[0]],            // Cafarnaum -> margem do lago
  [{x:333,y:193},{x:331,y:202},VILAS_NPC[3]]].forEach(function(rota,i){ // Jerico -> margem do Jordao
  novoNpc('jarro',rota[2],i+8,{x:rota[0].x,y:rota[0].y,pontos:[rota[0],rota[1]]});
 });
 return lista;
})();
// ===== Religiosos andando pelo mapa =====
// Fariseus e escribas em dupla pelas vilas e Jerusalem, conversando
// entre si; quando Jesus passa perto, param e observam (vigilancia,
// sem acenar) e cochicham. Sacerdotes e levitas ficam no patio e na
// escadaria do Templo, cuidando do fogo do altar. Ambiente: sem
// colisao com Jesus, LOD como os outros NPCs, e de noite os fariseus
// recolhem para casa (sacerdotes ficam no templo).
var RELIGIOSOS=(function(){
 var lista=[];
 function rotaReligiosa(vila,semente){
  // rota seca e longe dos pontos de missao, com folga p/ dupla lado a lado
  for(var tentativa=0;tentativa<30;tentativa++){
   var pontos=rotaSecaVila(vila,semente+tentativa*101,3,4.5,14);
   if(pontos.every(function(p){ return longeDeMissao(p.x,p.y,4.2); })&&
      !rotaNaAgua(pontos,1.9)) return pontos;
  }
  return rotaSecaVila(vila,semente,3,4.5,14);
 }
 // duplas fariseu+escriba em TODAS as vilas (David nao encontrou):
 // Cafarnaum x2, Cana, Sicar, Jerico, Betania, Jerusalem x2 e a Vila
 [[0,'#f3ead2','#3a3f4a'],[0,'#e8e0cc','#2e3a4a'],[1,'#ddd2b8','#4a3a2e'],
  [2,'#efe6d2','#3f3348'],[3,'#e2d8c4','#2e3a4a'],[4,'#f3ead2','#4a3a2e'],
  [5,'#efe6d2','#3a3f4a'],[5,'#e8e0cc','#3f3348'],[6,'#ddd2b8','#2e3a4a']
 ].forEach(function(cfg,di){
  var vila=VILAS_NPC[cfg[0]];
  var pontos=rotaReligiosa(vila,di*997+11);
  ['fariseu','escriba'].forEach(function(tipo,mi){
   var casa=casaDaVila(vila,di*2+mi+3);
   lista.push({tipo:tipo,vila:vila.nome,dupla:di,desloc:mi===0?-0.75:0.75,
    cor:cfg[mi+1],pergaminho:tipo==='escriba'||di%2===0,
    x:pontos[0].x+(mi===0?-0.75:0.75),y:pontos[0].y,pontos:pontos,
    casa:pontoAoLadoDaCasa(casa)||pontoLivreVila(vila,di*57+mi*13+3,4,9),
    fase:di*1.7+mi*0.9,templo:false,alturaExtra:0});
  });
 });
 // sacerdotes e levitas no Templo (patio em 2 niveis, altar a oeste,
 // colunatas ao norte e escadaria ao sul; templo centrado em 243,62)
 [
  {tipo:'sacerdote',cor:'#f7f2e2',faixa:'#7a2d4a',alturaExtra:1.05,altar:true,
   pontos:[{x:395.3,y:112.2},{x:401.2,y:119.9}]},              // cuida do fogo do altar
  {tipo:'sacerdote',cor:'#f2ecda',faixa:'#5b2d6b',alturaExtra:1.05,
   pontos:[{x:401.2,y:119.9},{x:421.6,y:123.3}]},              // atravessa o patio
  {tipo:'levita',cor:'#efe8d4',faixa:'#2e5a8a',alturaExtra:0.55,
   pontos:[{x:421.6,y:139.4},{x:428.4,y:125.8}]},                  // escadaria leste
  {tipo:'levita',cor:'#f7f2e2',faixa:'#2e7a5a',alturaExtra:1.05,
   pontos:[{x:398.7,y:108.0},{x:414.8,y:102.0}]}               // colunatas
 ].forEach(function(cfg,i){
  lista.push({tipo:cfg.tipo,vila:'Templo',dupla:-1,desloc:0,cor:cfg.cor,
   faixa:cfg.faixa,pergaminho:false,altar:!!cfg.altar,
   x:cfg.pontos[0].x,y:cfg.pontos[0].y,pontos:cfg.pontos,
   casa:{x:cfg.pontos[0].x,y:cfg.pontos[0].y},
   fase:i*1.3+0.4,templo:true,alturaExtra:cfg.alturaExtra});
 });
 return lista;
})();
function ehLago(x,y){ var dx=(x-LAGO.x)/LAGO.rx,dy=(y-LAGO.y)/LAGO.ry; return dx*dx+dy*dy<1; }
function centroRio(y){ return 350.2+Math.sin(y/37.4)*6.8; }
function ehRio(x,y){ return Math.abs(x-centroRio(y))<5.4; }
function ehDeserto(x,y){ return y>231.2; }
function ehMonte(x,y){ var dx=x-231.8,dy=y-64.6; return dx*dx+dy*dy<1215; }
// ===== Nada dentro d'agua (relato do David) =====
// A checagem antiga era so do CENTRO do objeto/ponto: canto de casa,
// rota reta entre dois pontos secos e NPC ao lado da casa caiam dentro
// do lago/Jordao. Agora tudo que nasce ou anda usa margem segura.
function naAguaOuMargem(x,y,margem){
 margem=margem||0;
 var dx=(x-LAGO.x)/(LAGO.rx+margem), dy=(y-LAGO.y)/(LAGO.ry+margem);
 if(dx*dx+dy*dy<1) return true;
 return Math.abs(x-centroRio(y))<5.4+margem;
}
function segmentoNaAgua(a,b,margem){
 var d=Math.hypot(b.x-a.x,b.y-a.y), passos=Math.max(1,Math.ceil(d/0.5));
 for(var i=0;i<=passos;i++){
  var t=i/passos;
  if(naAguaOuMargem(a.x+(b.x-a.x)*t,a.y+(b.y-a.y)*t,margem)) return true;
 }
 return false;
}
function rotaNaAgua(pontos,margem){
 for(var i=0;i<pontos.length;i++)
  if(segmentoNaAgua(pontos[i],pontos[(i+1)%pontos.length],margem)) return true;
 return false;
}
// Casa inteira (parede, telhado, escada e jarro) fora d'agua + margem.
function casaNaAgua(casa,margem){
 var cos=Math.cos(casa.giro||0), sen=Math.sin(casa.giro||0);
 for(var lx=-3.45;lx<=2.65;lx+=0.55)
  for(var lz=-2.35;lz<=2.55;lz+=0.55){
   var x=casa.x+(lx*cos+lz*sen)*casa.esc;
   var y=casa.y+(-lx*sen+lz*cos)*casa.esc;
   if(naAguaOuMargem(x,y,margem)) return true;
  }
 return false;
}
// Ponto seco ao lado da casa (para NPC recolher a noite sem cair na agua
// nem dentro de outra casa).
function pontoAoLadoDaCasa(casa){
 if(!casa) return null;
 for(var i=0;i<12;i++){
  var ang=i/12*Math.PI*2, dist=3.1*casa.esc+1.1;
  var p={x:casa.x+Math.cos(ang)*dist,y:casa.y+Math.sin(ang)*dist};
  if(naAguaOuMargem(p.x,p.y,1.3)) continue;
  var dentro=false;
  for(var j=0;j<CASAS.length;j++)
   if(distanciaAteCasa(p.x,p.y,CASAS[j])<1.1){ dentro=true; break; }
  if(!dentro) return p;
 }
 return null;
}
window.JOGO_JESUS_DADOS={missoes:missoesJesus(),sermoes:SERMOES,lugares:LUGARES,multidoes:MULTIDOES};

var MISSOES=missoesJesus();
// Cada item de missao tem MODELO 3D proprio e nome: nada de pegar uma
// luz sem ver o que e. O botao e o objetivo nomeiam o item tambem.
function infoItem(m){
 var mapa={
  '"Está escrito"':{modelo:'pergaminho',nome:'Está escrito',pegar:'Pegar "Está escrito"',
   entregar:'Entregar os pergaminhos',contagem:'"Está escrito"',levar:'Leve os pergaminhos até '},
  'talha de água':{modelo:'talha',nome:'Talha de água',pegar:'Pegar talha',
   entregar:'Entregar as talhas',contagem:'Talhas',levar:'Leve as talhas até '},
  'peixe':{modelo:'peixe',nome:'Peixe',pegar:'Pegar peixe',
   entregar:'Entregar os peixes',contagem:'Peixes',levar:'Leve os peixes até '},
  'pão e peixe':{modelo:'cesta',nome:'Pães e peixes',pegar:'Pegar pães e peixes',
   entregar:'Entregar os pães',contagem:'Pães e peixes',levar:'Leve os pães e peixes até '},
  'azeite e vinho':{modelo:'jarro',nome:'Azeite e vinho',pegar:'Pegar azeite e vinho',
   entregar:'Entregar o azeite e o vinho',contagem:'Azeite e vinho',levar:'Leve o azeite e o vinho até '},
  'mesa dos cambistas':{modelo:'mesa',nome:'Mesa dos cambistas',pegar:'Derrubar mesa dos cambistas',
   entregar:'Entregar as mesas',contagem:'Mesas derrubadas',levar:'Leve as mesas até '},
  'bacia com água':{modelo:'bacia',nome:'Bacia com água',pegar:'Pegar bacia',
   entregar:'Entregar a bacia',contagem:'Bacia',levar:'Leve a bacia até '}
 };
 return mapa[m.itemNome]||{modelo:'saco',nome:m.itemNome||'Item',
  pegar:'Pegar '+(m.itemNome||'item'),entregar:'Entregar '+(m.itemNome||'item'),
  contagem:m.itemNome||'Itens',levar:'Leve até '};
}
function carregandoVisual(){
 if(!J) return false;
 var m=MISSOES[J.missao];
 return !!(m&&m.itens&&J.coletados>0&&!J.itemEntregue);
}
var J=null; // estado da partida
var sessaoJesus=0; // trava: um loop de render por vez, sem vazar entre partidas
// Migracao da missao nova dos impostos (inserida no indice 29, entre
// Mesas e Viuva): quem ja tinha passado desse ponto (faseMaxima>=29 na
// escala de 32 missoes) soma +1 e continua exatamente onde estava — a
// missao nova conta como feita para essa pessoa (pode ve-la rejogando do
// Ano 1). Quem ainda nao chegou joga a missao nova normalmente.
// missoes33=1 marca que a migracao ja foi aplicada (nunca soma 2x).
function migrarProgressoJesus(p){
 if(!p) return p;
 if(!p.missoes33){
  if((p.faseMaxima||0)>=29) p.faseMaxima=(p.faseMaxima||0)+1;
  p.missoes33=1;
 }
 if(!Array.isArray(p.easterEggs)) p.easterEggs=[];
 if(!Array.isArray(p.perguntas)) p.perguntas=[];
 if(!Array.isArray(p.sermoes)) p.sermoes=[];
 return p;
}
function progressoJesus(){
 var d=(typeof dadosDesafio==='function')?dadosDesafio():{};
 return migrarProgressoJesus((d.jogos&&d.jogos.jesus)||
  {faseMaxima:0,concluiu:0,tentativas:0,pontos:0});
}
function salvarProgressoJesus(p){
 if(typeof dadosDesafio!=='function') return;
 migrarProgressoJesus(p);
 var d=dadosDesafio(); d.jogos=d.jogos||{}; d.jogos.jesus=p;
 salvarDadosDesafio(d);
}
// ===== Relogio do dia: 24 min reais = 24 horas de jogo =====
// 1 minuto real = 1 hora no jogo (1s real = 1 min no jogo), em ciclo.
// Comeca as 8h ao abrir. O relogio PAUSA no pause e na cutscene (a cena
// nao muda de luz no meio) e durante missao noturna (fica 21h, o tempo
// da cena; retoma depois). Missao noturna ajusta o relogio para 21h.
function horaVisualAtual(){
 if(!J) return 8;
 var m=MISSOES[J.missao];
 if(m&&m.noite) return 21.5;
 return J.horaJogo;
}
function ehNoiteJogo(hora){ return hora>=19||hora<6; }
function formatarRelogio(hora){
 var h=Math.floor(hora)%24;
 var min=Math.floor((hora-Math.floor(hora))*60);
 var icone=(h>=6&&h<18)?'☀️':(h>=18&&h<19?'🌇':'🌙');
 return icone+' '+String(h).padStart(2,'0')+':'+String(min).padStart(2,'0');
}
function avancarRelogio(dt){
 if(!J) return;
 var m=MISSOES[J.missao];
 if(m&&m.noite) return; // tempo parado na cena noturna
 var horaAntes=J.horaJogo;
 J.horaJogo=(J.horaJogo+dt/60)%24; // dt segundos reais -> minutos de jogo
 if(J.horaJogo<horaAntes) J.diaJogo++; // virou a meia-noite: novo dia
 if(J.horaJogo>=11&&J.horaJogo<14) J.acampouNestaNoite=false; // novo dia, novo acampamento
 var minuto=Math.floor(J.horaJogo*60);
 if(minuto!==J.ultimoMinutoHud){ J.ultimoMinutoHud=minuto; atualizarRelogioHud(); }
}
function atualizarRelogioHud(){
 var er=document.getElementById('jj-relogio');
 if(er&&J) er.textContent=formatarRelogio(horaVisualAtual());
}
// ===== Pontos e evolucao =====
// Regra do David: 1 tarefa = 1 ponto, toda vez que ganhar (rejogar
// missao e vencer conta de novo). Extras so os que ele definiu:
// ensinar +3, curar +3, milagre +2 (vinho de Cana e milagre),
// salvar ovelha +5, ajudar +5, morrer -2. Sem bonus inventado.
var VALOR_CATEGORIA={ensinar:3,cura:3,milagre:2,ajudar:5,ovelha:5,nenhuma:0};
var ROTULO_CATEGORIA={ensinar:'ensinar',cura:'cura',milagre:'milagre',ajudar:'ajudar',ovelha:'ovelha salva'};
var NIVEIS_JESUS=[
 {pontos:0,titulo:'Aprendiz'},{pontos:10,titulo:'Discípulo'},
 {pontos:25,titulo:'Pescador de homens'},{pontos:45,titulo:'Servo'},
 {pontos:70,titulo:'Bom Pastor'},{pontos:100,titulo:'Mestre'}];
function nivelDePontos(pontos){
 var atual=NIVEIS_JESUS[0];
 NIVEIS_JESUS.forEach(function(n){ if(pontos>=n.pontos) atual=n; });
 return atual;
}
// Redefinicao da pontuacao (David): o total antigo e descartado e
// recalculado do que o progresso comprova — missoes fechadas com o
// extra da situacao, easter eggs achados, perguntas respondidas e
// multidoes ensinadas registradas. Extra antigo sem registro
// (ovelha livre salva, morte) nao e inventado. Depois, pontosV3=1
// e o total acumula normalmente (extras de situacao contam).
function pontosNormalizados(p){
 if(!p) return 0;
 if(p.pontosV3) return Math.max(0,p.pontos||0);
 var concluidas=p.concluiu>0?MISSOES.length:Math.min(MISSOES.length,p.faseMaxima||0);
 var total=0;
 for(var i=0;i<concluidas;i++) total+=1+(VALOR_CATEGORIA[MISSOES[i].categoria]||0);
 (p.easterEggs||[]).forEach(function(id){
  if(EASTER_EGGS.some(function(e){ return e.id===id; })) total+=3;
 });
 total+=(p.perguntas||[]).length;
 total+=(p.sermoes||[]).length*3;
 return total;
}
function salvarPontosJesus(){
 if(!J) return;
 var p=progressoJesus();
 p.pontos=J.pontos; p.pontosV2=1; p.pontosV3=1;
 p.easterEggs=J.easterEggsEncontrados.slice();
 p.perguntas=J.perguntasRespondidas.slice();
 p.sermoes=Object.keys(J.sermoesFeitos||{}).map(Number);
 salvarProgressoJesus(p);
}
function flutuarTexto(texto,classe){
 var caixa=document.getElementById('jj-flutuantes'); if(!caixa) return;
 var span=el('span','jj-flutua'+(classe?' '+classe:''),texto);
 span.style.left=(44+Math.random()*12)+'%';
 caixa.appendChild(span);
 setTimeout(function(){ if(span.parentNode) span.parentNode.removeChild(span); },1700);
}
function ganharPontos(n,icone){
 if(!J||!n) return;
 var nivelAntes=nivelDePontos(J.pontos);
 J.pontos=Math.max(0,J.pontos+n);
 flutuarTexto((icone?icone+' ':'')+(n>0?'+':'')+n,n<0?'jj-flutua-neg':'');
 var nivelDepois=nivelDePontos(J.pontos);
 if(nivelDepois.pontos>nivelAntes.pontos)
  flutuarTexto('⭐ Novo nível: '+nivelDepois.titulo,'jj-flutua-nivel');
 atualizarHud();
}
// Resgate de ovelha (missao ou livre): salvar ovelha = +5 (David).
function registrarResgateOvelha(){
 ganharPontos(5,'🐑');
 salvarPontosJesus();
}
// ===== Discipulos que seguem Jesus =====
// Chamou, passou a seguir: Pedro e Andre (missao 3), Tiago e Joao (4),
// Filipe e Natanael (5), Mateus (11) e os demais nos Doze (12). Deriva
// da missao atual (J.missao): abrir avancado ja vem com eles, recomecar
// do Ano 1 volta a zero. Sem campo novo no progresso.
var DISCIPULOS=[
 {nome:'Simão Pedro',cor:'#3a6b8a',missao:2},{nome:'André',cor:'#5b7a3a',missao:2},
 {nome:'Tiago',cor:'#7a5a2e',missao:3},{nome:'João',cor:'#a04a3a',missao:3},
 {nome:'Filipe',cor:'#4a6b8a',missao:4},{nome:'Natanael',cor:'#6b4a2e',missao:4},
 {nome:'Mateus',cor:'#2e5a6b',missao:10},
 {nome:'Tomé',cor:'#7a3b69',missao:11},{nome:'Tiago, filho de Alfeu',cor:'#8a6d3b',missao:11},
 {nome:'Tadeu',cor:'#2e7a5a',missao:11},{nome:'Simão, o Zelote',cor:'#6b2d2d',missao:11},
 {nome:'Judas Iscariotes',cor:'#3a3a3a',missao:11}];
function discipulosAtivos(){
 if(!J) return [];
 // assim que a cutscene do chamado encerra, ja segue (sem esperar a
 // proxima missao comecar)
 var ate=Math.max(J.missao,(J.ultimaMissaoConcluida||-1)+1);
 return DISCIPULOS.filter(function(d){ return ate>d.missao; });
}
// ===== Perguntas dos discipulos =====
// Cada discipulo que segue faz, andando, a pergunta que realmente fez a
// Jesus. O jogador clica na resposta: errou, Jesus nao fala (silencio,
// sem ponto, sem punicao) e a pergunta volta outro dia; acertou,
// cutscene com a resposta verdadeira e +1 ponto. So perguntas reais
// atribuiveis: Tiago filho de Alfeu, Tadeu e Simao Zelote nao tem
// pergunta registrada clara, entao nao perguntam. Mateus pergunta pelo
// Sermao do Monte que ele registrou (Mt 5:13-14).
var PERGUNTAS_DISCIPULOS=[
 {discipulo:'Simão Pedro',ref:'Mateus 18:21-22',
  pergunta:'Senhor, até quantas vezes pecará meu irmão contra mim, e eu lhe perdoarei? Até sete?',
  opcoes:['Não te digo que até sete, mas até setenta vezes sete.',
   'Até sete vezes, e depois basta.','Perdoa só se ele pedir desculpas primeiro.'],
  versiculo:'"Não te digo que até sete, mas até setenta vezes sete." — Mateus 18:22'},
 {discipulo:'André',ref:'João 6:9-11',
  pergunta:'Aqui está um rapaz que tem cinco pães de cevada e dois peixinhos; mas que é isto para tantos?',
  opcoes:['Fazei assentar os homens.','Manda a multidão embora para comprar comida.',
   'Guarda os pães só para nós, os discípulos.'],
  versiculo:'"E Jesus tomou os pães, e, havendo dado graças, repartiu-os." — João 6:11'},
 {discipulo:'Tiago',ref:'Lucas 9:54-56',
  pergunta:'Senhor, queres que digamos que desça fogo do céu e os consuma?',
  opcoes:['O Filho do Homem não veio para destruir as almas dos homens, mas para salvá-las.',
   'Sim, chamai o fogo do céu.','Ide embora e nunca mais volteis a esta aldeia.'],
  versiculo:'"O Filho do Homem não veio para destruir as almas dos homens, mas para salvá-las." — Lucas 9:56'},
 {discipulo:'João',ref:'Marcos 9:38-40',
  pergunta:'Mestre, vimos um que em teu nome expulsava demônios, e nós lho proibimos, porque não nos segue.',
  opcoes:['Não lho proibais; porque quem não é contra nós, é por nós.',
   'Fizestes bem em proibi-lo.','Trazei-o aqui para ser castigado.'],
  versiculo:'"Quem não é contra nós, é por nós." — Marcos 9:40'},
 {discipulo:'Filipe',ref:'João 14:8-9',
  pergunta:'Senhor, mostra-nos o Pai, e isso nos basta.',
  opcoes:['Quem me vê a mim, vê o Pai.','O Pai não pode ser visto por ninguém, nem por mim.',
   'Esperai até o fim dos tempos para ver o Pai.'],
  versiculo:'"Quem me vê a mim, vê o Pai." — João 14:9'},
 {discipulo:'Natanael',ref:'João 1:46-47',
  pergunta:'De Nazaré pode sair alguma coisa boa?',
  opcoes:['Eis aqui um verdadeiro israelita, em quem não há dolo. Vem e vê.',
   'De Nazaré, realmente, nada de bom pode sair.','Pergunta aos fariseus, eles sabem.'],
  versiculo:'"Eis aqui um verdadeiro israelita, em quem não há dolo." — João 1:47'},
 {discipulo:'Mateus',ref:'Mateus 5:13-14',
  pergunta:'Mestre, somos o sal da terra?',
  opcoes:['Vós sois o sal da terra. Vós sois a luz do mundo.',
   'Sois o sal, mas escondido, para ninguém ver.','O sal da terra são só os sacerdotes do templo.'],
  versiculo:'"Vós sois o sal da terra. Vós sois a luz do mundo." — Mateus 5:13-14'},
 {discipulo:'Tomé',ref:'João 14:5-6',
  pergunta:'Senhor, nós não sabemos para onde vais; como podemos saber o caminho?',
  opcoes:['Eu sou o caminho, e a verdade, e a vida.',
   'O caminho é difícil demais para vós.','Segui os fariseus, eles conhecem o caminho.'],
  versiculo:'"Eu sou o caminho, e a verdade, e a vida." — João 14:6'},
 {discipulo:'Judas Iscariotes',ref:'João 12:5-8',
  pergunta:'Por que não se vendeu este perfume por trezentos denários, e não se deu aos pobres?',
  opcoes:['Deixa-a; os pobres sempre os tendes convosco, mas a mim nem sempre me tendes.',
   'Tens razão, vende o perfume agora mesmo.','O perfume era meu, eu decido o que fazer.'],
  versiculo:'"Os pobres sempre os tendes convosco, mas a mim nem sempre me tendes." — João 12:8'}];
function estadoInicialDiscipulos(){
 return DISCIPULOS.map(function(d,i){
  // variacao individual: cada um anda solto, no seu ritmo e lugar
  return {nome:d.nome,cor:d.cor,missao:d.missao,x:0,y:0,passo:i*1.3,
   direcao:0,andando:false,ativo:false,
   atraso:2.7+semear(i*31+7)*1.6,          // distancia atras de Jesus
   ladoBase:(i%2===0?-1:1)*(1.2+semear(i*37+11)*1.7),
   fileira:Math.floor(i/2), fase:semear(i*41+13)*6.28,
   ritmo:0.84+semear(i*43+17)*0.36,        // cada um no seu ritmo
   // bem solto (David): distancia propria no rastro de Jesus e
   // desvio lateral que muda devagar — ninguem em fila/formacao
   distRastro:3.2+i*1.25+semear(i*47+19)*3.2,
   desvioBase:(semear(i*53+23)-0.5)*4.6};
 });
}
// Estado de sessao dos NPCs ambientes e dos soldados romanos (patrulha).
function estadoInicialNpcs(){
 return NPCS_AMBIENTE.map(function(n,i){
  var copia={}; for(var k in n) copia[k]=n[k];
  copia.indice=i; copia.passo=0; copia.direcao=0; copia.andando=false;
  copia.alvoIdx=0; copia.pausa=0; copia.olhandoJesus=false;
  copia.acenando=false; copia.lod=false; copia.recolhido=false;
  copia.anguloCrianca=0;
  return copia;
 });
}
var PATRULHAS_ROMANAS=[
 {pontos:[[231,86],[247,86]]},          // rua de Jerusalem
 {pontos:[[236,68],[251,76]]},          // perto do templo
 {pontos:[[224,94],[234,82]]},          // caminho Betania -> Jerusalem
 {pontos:[[192,110],[198,120]]},        // caminho de Jerico (margem seca)
 {pontos:[[90,104],[98,110]]}];         // posto de impostos (Cafarnaum)
PATRULHAS_ROMANAS.forEach(function(p){ p.pontos=p.pontos.map(escPonto); });
function estadoInicialSoldados(){
 var lista=[];
 PATRULHAS_ROMANAS.forEach(function(patrulha,pi){
  for(var s=0;s<2;s++){ // em dupla, marchando lado a lado
   lista.push({patrulha:pi,pontos:patrulha.pontos,desloc:s===0?-0.85:0.85,
    x:patrulha.pontos[0][0]+(s===0?-0.85:0.85),y:patrulha.pontos[0][1],
    alvoIdx:1,passo:pi*2,direcao:0,andando:false,pausa:0,lod:false});
  }
 });
 return lista;
}
function estadoInicialReligiosos(){
 return RELIGIOSOS.map(function(n,i){
  var copia={}; for(var k in n) copia[k]=n[k];
  copia.indice=i; copia.passo=0; copia.direcao=0; copia.andando=false;
  copia.alvoIdx=1; copia.pausa=0; copia.olhandoJesus=false;
  copia.cochichando=false; copia.conversando=false; copia.acenando=false;
  copia.cuidandoAltar=false; copia.lod=false; copia.recolhido=false;
  return copia;
 });
}
function el(tag,classe,texto){
 var e=document.createElement(tag);
 if(classe) e.className=classe;
 if(texto!==undefined) e.textContent=texto;
 return e;
}
function renderizarCardJesus(){
 var caixa=document.getElementById('jogo-jesus-conteudo'); if(!caixa) return;
 // Nao refazer o card a toa (o intervalo de 8s chamava isto e
 // trocava o card por baixo do dedo, perdendo o primeiro toque —
 // David, 2026-12-26). So o rotulo do botao muda no card; se nao
 // mudou e o card esta la, fica como esta.
 var p0=progressoJesus();
 var rotulo=(p0.faseMaxima>0&&!p0.concluiu?'Continuar a jornada':'Entrar');
 // jogos girando: a capa mora no palco das capas, nao mais aqui;
 // se ele ja existe em qualquer lugar da aba, nao duplica
 // Prefere a capa que ja esta no palco do carrossel; a que
 // espera escondida nesta caixa nao pode virar segunda capa
 // (David, 27/12/2026: Ministerio duplicado, 8 de 15).
 var existente=document.querySelector(
  '#jogos-conteudo .jogo-tile[data-jogo="jesus"],'+
  '#jogos-manutencao-conteudo .jogo-tile[data-jogo="jesus"]')||
  document.querySelector('#jogos .jogo-tile[data-jogo="jesus"]');
 if(caixa.dataset.rotulo===rotulo&&existente) return;
 caixa.dataset.rotulo=rotulo;
 caixa.innerHTML='';
 var card=el('article','jogo-tile cor-jesus');
 card.dataset.jogo='jesus';
 card.dataset.secao='3d';
 card.setAttribute('aria-label','Ministério de Jesus');
 var selo=el('span','jogo-selo popular','🔥 Popular'); card.appendChild(selo);
 var arte=el('div','jogo-cena'); arte.setAttribute('aria-hidden','true');
 // Capa ilustrada do Ministerio (David, 27/12/2026): mesma cena
 // SVG do aplicar-capas-jogos.py, no lugar dos emojis.
 var arteSvg=el('span','capa-jogo-arte');
 var imgCapaJesus=(window.CAPAS_JOGOS_IMG||{}).jesus;
 if(imgCapaJesus){
  var imgJesus=document.createElement('img');
  imgJesus.className='capa-jogo-img'; imgJesus.src=imgCapaJesus; imgJesus.alt='';
  imgJesus.loading='lazy'; imgJesus.decoding='async'; imgJesus.draggable=false;
  arteSvg.appendChild(imgJesus);
 }else arteSvg.innerHTML='<svg viewBox="0 0 148 150" preserveAspectRatio="xMidYMid meet">'
  +'<circle cx="74" cy="56" r="40" fill="rgba(255,243,196,.5)"/><path d="M74 14 v10 M40 28 l7 8 M108 28 l-7 8" stroke="#ffe9a8" stroke-width="4" stroke-linecap="round"/><path d="M69 26 h10 v18 h18 v10 H79 v50 h-10 V54 H51 V44 h18 Z" fill="#f5d67b"/><ellipse cx="40" cy="116" rx="17" ry="12" fill="#fff"/><circle cx="55" cy="110" r="7" fill="#fff"/><circle cx="57" cy="109" r="1.8" fill="#334155"/><path d="M34 126 v8 M47 126 v8" stroke="#e2e8f0" stroke-width="4"/><path d="M104 96 q12-14 26-12 q-4 12-16 16 q10 2 12 10 q-14 2-22-6 Z" fill="#fff"/>'
  +'<path d="M0 132 Q40 118 78 128 T148 124 V150 H0 Z" fill="rgba(0,0,0,.30)"/></svg>';
 arte.appendChild(arteSvg);
 card.appendChild(arte);
 card.appendChild(el('h3','','Ministério de Jesus'));
 // Card da grade: so desenho + titulo + botao (David, 2026-12-26).
 // Descricao e progresso ficam na tela do jogo.
 var entrar=el('button','jogo-entrar');
 entrar.innerHTML='<span class="play-tri" aria-hidden="true"></span>'+rotulo;
 entrar.type='button';
 // Sem onclick: quem abre a tela do jogo e o ouvinte unico da
 // Biblioteca no index.html (delegacao por data-jogo + toque),
 // que sobrevive ao card ser refeito. Quem entra no jogo e o
 // botao Jogar da tela dele.
 card.appendChild(entrar);
 if(existente&&existente.parentNode){
  // troca no mesmo lugar do palco, mantendo posicao do giro
  card.style.cssText=existente.style.cssText;
  ['selecionado','meio','fora-tela'].forEach(function(c){
   if(existente.classList.contains(c)) card.classList.add(c);
  });
  existente.parentNode.replaceChild(card,existente);
 }else{
  // Ministerio so no carrossel, igual aos outros (David,
  // 2026-12-26): nunca card de destaque acima do palco. Se o
  // palco ainda nao existe, a capa espera escondida na caixa e
  // o montarJogosGirando a traz pra dentro ao montar.
  var palco=document.getElementById('jogos-conteudo');
  if(palco&&palco.classList.contains('grade-jogos'))
   palco.insertBefore(card,palco.firstChild);
  else{ caixa.style.display='none'; caixa.appendChild(card); }
 }
}

// Topo estilo pilula branca (print do David): circulo de pause de um
// lado e pilula com microfone + play do louvor do outro, icone de
// linha preto, borda fina e sombra suave.
var ICONE_MIC_LINHA='<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3"/></svg>';
var ICONE_PLAY_LINHA='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>';
var ICONE_PAUSA_LINHA='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M8 5v14M16 5v14"/></svg>';
function pilulaTopo(micFn,micRotulo,playFn){
 var pil=el('div','jj-pilula');
 var mic=el('button','jj-pilula-btn'); mic.type='button'; mic.id='jj-mic-topo';
 mic.setAttribute('aria-label',micRotulo); mic.title=micRotulo;
 mic.innerHTML=ICONE_MIC_LINHA; mic.onclick=function(){ micFn(mic); };
 var play=el('button','jj-pilula-btn'); play.type='button'; play.id='jj-play-topo';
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
 if(!narradorLigado()) pararVoz();
 pintarMicNarrador(btn);
}
function pintarMicNarrador(btn){
 if(!btn) return;
 btn.classList.toggle('desligado',!narradorLigado());
 btn.setAttribute('aria-pressed',narradorLigado()?'true':'false');
}

function montarOverlay(){
 var antigo=document.getElementById('jogo-jesus-tela');
 if(antigo) antigo.remove();
 var tela=el('div','jj-tela'); tela.id='jogo-jesus-tela';
 var camada3d=el('div','jj-3d'); camada3d.id='jj-3d';
 tela.appendChild(camada3d);
 var canvas=document.createElement('canvas'); canvas.id='jj-canvas';
 tela.appendChild(canvas);
 var hud=el('div','jj-hud');
 hud.innerHTML='<button type="button" id="jj-pause" aria-label="Pausar" title="Pausar">≡</button>'
  +'<div class="jj-hud-esq"><b id="jj-missao"></b><span id="jj-objetivo"></span></div>'
  +'<div class="jj-hud-dir"><span id="jj-relogio" title="Hora do dia no jogo"></span><span id="jj-vidas"></span><span id="jj-pontos"></span></div>';
 var pilula=pilulaTopo(alternarNarradorTopo,'Narrador: ligar ou desligar a voz',
  function(){ var b=document.getElementById('jj-musica-btn'); if(b) b.click(); });
 pintarMicNarrador(pilula.firstChild);
 var playPilula=pilula.lastChild;
 playPilula.id='jj-musica-btn';
 playPilula.setAttribute('aria-label','Ouvir louvores da minha pasta');
 playPilula.title='Minha pasta de louvores';
 hud.querySelector('.jj-hud-dir').appendChild(pilula);
 tela.appendChild(hud);
 var bee=el('div','jj-bee'); bee.id='jj-bee'; bee.style.display='none'; tela.appendChild(bee);
 var flutuantes=el('div','jj-flutuantes'); flutuantes.id='jj-flutuantes'; tela.appendChild(flutuantes);
 var joy=el('div','jj-joy'); joy.id='jj-joy';
 var knob=el('div','jj-knob'); knob.id='jj-knob'; joy.appendChild(knob);
 tela.appendChild(joy);
 var botoes=el('div','jj-botoes');
 botoes.innerHTML='<button type="button" id="jj-acao" style="display:none"></button>'
  +'<button type="button" id="jj-orar">🙏 Orar</button>'
  +'<button type="button" id="jj-correr">Correr</button>'
  +'<button type="button" id="jj-pular">Pular</button>';
 tela.appendChild(botoes);
 var virar=el('div','jj-virar'); virar.id='jj-virar';
 virar.innerHTML='<div><button type="button" style="font:inherit;font-weight:800;font-size:19px;color:#10283f;background:linear-gradient(180deg,#ffe27a,#f5c542);border:0;border-radius:999px;padding:16px 26px;box-shadow:0 8px 24px rgba(0,0,0,.35)">Toque para voltar deitado</button><p style="margin:14px 0 0">Este jogo joga com o celular de lado.</p></div>';
 virar.onclick=function(){ tentarDeitado(); };
 tela.appendChild(virar);
 var painel=el('div','jj-painel'); painel.id='jj-painel'; painel.style.display='none';
 tela.appendChild(painel);
 var painelMusica=el('div','jj-musica-painel'); painelMusica.id='jj-musica-painel'; painelMusica.style.display='none';
 painelMusica.innerHTML='<div class="jj-musica-topo"><b>🎵 Minha pasta de louvores</b>'
  +'<button type="button" id="jj-musica-fechar" aria-label="Fechar">✕</button></div>'
  +'<div id="jj-yt-wrap" style="display:none"><div id="jj-yt"></div></div>'
  +'<div class="jj-musica-agora"><span id="jj-musica-titulo">Nenhuma música tocando</span>'
  +'<button type="button" id="jj-musica-anterior" aria-label="Anterior da pasta">⏮</button>'
  +'<button type="button" id="jj-musica-playpause" aria-label="Pausar ou continuar">▶</button>'
  +'<button type="button" id="jj-musica-proxima" aria-label="Próxima da pasta">⏭</button></div>'
  +'<div id="jj-musica-posicao" class="jj-musica-posicao"></div>'
  +'<div id="jj-musica-lista"></div>'
  +'<label class="jj-volume">🎵 Música <input type="range" id="jj-vol-musica" min="0" max="100" step="1"></label>'
  +'<label class="jj-volume">🗣️ Vozes do jogo <input type="range" id="jj-vol-vozes" min="0" max="100" step="1"></label>';
 tela.appendChild(painelMusica);
 document.body.appendChild(tela);
 return tela;
}
// ===== Continuar onde estava (snapshot local) =====
// Um unico slot compartilhado pelos jogos: {jogo:'jesus',fase:<missao>,
// estado:{...}|null,salvoEm:<ms>}. estado:null = comecar a fase do
// inicio (gravado ao concluir uma missao, apontando para a proxima).
// Salva com throttle de ~2s no loop e na hora em visibilitychange
// hidden/pagehide (app fechado/minimizado nao perde o lugar). Sair de
// verdade pelo jogador limpa o slot (se for deste jogo); fechar com
// {manterSnapshot:true} (ex.: erro ao montar o 3D) preserva.
var CHAVE_EM_ANDAMENTO='rc_jogo_em_andamento';
var ultimoSnapshotEm=0;
var ouvintesSnapshotLigados=false;
function numeroSnapshot(valor,padrao,min,max){
 var n=Number(valor);
 if(!isFinite(n)) return padrao;
 if(min!==undefined) n=Math.max(min,n);
 if(max!==undefined) n=Math.min(max,n);
 return n;
}
function chavesSnapshot(valor){ // aceita lista ou objeto {chave:true}
 if(Array.isArray(valor)) return valor.slice();
 if(valor&&typeof valor==='object')
  return Object.keys(valor).filter(function(k){ return valor[k]; });
 return [];
}
function coletarEstadoSnapshot(){
 if(!J) return null;
 var tentadas={};
 Object.keys(J.perguntasTentadas||{}).forEach(function(k){
  tentadas[k]=J.perguntasTentadas[k];
 });
 return {
  missao:J.missao,x:J.x,y:J.y,yaw:J.yaw,pitch:J.pitch,distCam:J.distCam,
  direcao:J.direcao,vidas:J.vidas,pontos:J.pontos,coletados:J.coletados,
  carregando:!!J.carregando,itemEntregue:!!J.itemEntregue,
  ovelhaSegue:!!J.ovelhaSegue,
  itensPegos:(J.itens||[]).map(function(item){ return !!item.pego; }),
  horaJogo:J.horaJogo,diaJogo:J.diaJogo,tempoMissao:J.tempoMissao,
  perdeuCoracaoMissao:!!J.perdeuCoracaoMissao,
  ultimaMissaoConcluida:J.ultimaMissaoConcluida,
  discipulosChamados:discipulosAtivos().map(function(d){ return d.nome; }),
  sermoesFeitos:Object.keys(J.sermoesFeitos||{}).map(Number),
  oracoesFeitas:Object.keys(J.oracoesFeitas||{}).map(Number),
  bonusSessao:chavesSnapshot(J.bonusSessao),
  easterEggs:(J.easterEggsEncontrados||[]).slice(),
  perguntasRespondidas:(J.perguntasRespondidas||[]).slice(),
  perguntasTentadas:tentadas,
  noTelhadoIndice:J.noTelhado?CASAS.indexOf(J.noTelhado):-1
 };
}
function salvarSnapshotJesus(forcar){
 // Na cutscene nao salva: vale o snapshot de logo antes dela (concluir
 // a missao grava o avanco; morrer idem, o retry recomeca a missao).
 // Missao ja concluida aguardando o Continuar tambem nao: o snapshot
 // de avanco (proxima missao, estado null) fica valendo.
 if(!J||!J.rodando||J.cutscene||J.morto) return false;
 if(J.ultimaMissaoConcluida>=J.missao) return false;
 var agora=Date.now();
 if(!forcar&&agora-ultimoSnapshotEm<(qualidadeFraca()?5000:2000)) return false;
 try{
  localStorage.setItem(CHAVE_EM_ANDAMENTO,JSON.stringify({
   jogo:'jesus',fase:J.missao,estado:coletarEstadoSnapshot(),salvoEm:agora}));
  ultimoSnapshotEm=agora;
  return true;
 }catch(e){ return false; }
}
function salvarSnapshotAvanco(proxima){
 if(proxima>=MISSOES.length){ limparSnapshotJesus(); return; }
 try{
  localStorage.setItem(CHAVE_EM_ANDAMENTO,JSON.stringify({
   jogo:'jesus',fase:proxima,estado:null,salvoEm:Date.now()}));
  ultimoSnapshotEm=Date.now(); // o loop nao sobrescreve o avanco ja
 }catch(e){}
}
function limparSnapshotJesus(){
 try{
  var salvo=JSON.parse(localStorage.getItem(CHAVE_EM_ANDAMENTO)||'null');
  if(salvo&&salvo.jogo==='jesus') localStorage.removeItem(CHAVE_EM_ANDAMENTO);
 }catch(e){}
}
function aoEsconderSnapshot(){
 if(document.hidden||document.visibilityState==='hidden')
  salvarSnapshotJesus(true);
 else setTimeout(redimensionar,120);
}
function aoSairDaPaginaSnapshot(){ salvarSnapshotJesus(true); }
function ligarOuvintesSnapshot(){
 if(ouvintesSnapshotLigados) return;
 ouvintesSnapshotLigados=true;
 document.addEventListener('visibilitychange',aoEsconderSnapshot);
 window.addEventListener('pagehide',aoSairDaPaginaSnapshot);
}
function desligarOuvintesSnapshot(){
 if(!ouvintesSnapshotLigados) return;
 ouvintesSnapshotLigados=false;
 document.removeEventListener('visibilitychange',aoEsconderSnapshot);
 window.removeEventListener('pagehide',aoSairDaPaginaSnapshot);
}
// Aplica o estado salvo sobre a missao ja preparada. Tudo validado com
// fallback: campo quebrado/ausente mantem o valor da missao nova, e
// estado de outra missao e ignorado inteiro (itens nao bateriam).
function aplicarEstadoRestaurado(estado){
 if(!J||!estado||typeof estado!=='object'||Array.isArray(estado)) return false;
 if(estado.missao!==undefined&&Number(estado.missao)!==J.missao) return false;
 var m=MISSOES[J.missao];
 J.x=numeroSnapshot(estado.x,J.x,0,MUNDO.largura);
 J.y=numeroSnapshot(estado.y,J.y,0,MUNDO.altura);
 J.yaw=numeroSnapshot(estado.yaw,J.yaw);
 J.pitch=numeroSnapshot(estado.pitch,J.pitch,0.18,1.0);
 J.distCam=numeroSnapshot(estado.distCam,J.distCam,8,22);
 J.direcao=numeroSnapshot(estado.direcao,J.direcao);
 J.vidas=Math.round(numeroSnapshot(estado.vidas,J.vidas,1,6));
 // pontos vêm da conta recalculada, nunca do snapshot antigo
 if(Array.isArray(estado.itensPegos)){
  J.coletados=0;
  J.itens.forEach(function(item,i){
   item.pego=!!estado.itensPegos[i];
   if(item.pego) J.coletados++;
  });
 }else{
  J.coletados=Math.round(numeroSnapshot(estado.coletados,0,0,m.itens||0));
  J.itens.forEach(function(item,i){ item.pego=i<J.coletados; });
 }
 J.itemEntregue=!!estado.itemEntregue&&!!m.itens;
 J.carregando=!J.itemEntregue&&!!estado.carregando&&m.tipo==='entregar';
 if(J.itemEntregue||J.carregando){ // carga completa nas maos/entregue
  J.coletados=m.itens||0;
  J.itens.forEach(function(item){ item.pego=true; });
 }
 J.ovelhaSegue=!!estado.ovelhaSegue&&!!m.ovelha;
 var hora=Number(estado.horaJogo);
 if(isFinite(hora)) J.horaJogo=((hora%24)+24)%24;
 J.diaJogo=Math.round(numeroSnapshot(estado.diaJogo,J.diaJogo,0,100000));
 J.tempoMissao=numeroSnapshot(estado.tempoMissao,0,0,86400);
 J.perdeuCoracaoMissao=!!estado.perdeuCoracaoMissao;
 J.ultimaMissaoConcluida=Math.round(numeroSnapshot(
  estado.ultimaMissaoConcluida,J.ultimaMissaoConcluida,-1,MISSOES.length-1));
 chavesSnapshot(estado.discipulosChamados).forEach(function(nome){
  DISCIPULOS.forEach(function(d){
   if(d.nome===nome)
    J.ultimaMissaoConcluida=Math.max(J.ultimaMissaoConcluida,d.missao);
  });
 });
 // a missao restaurada ainda nao foi concluida (senao o snapshot seria
 // o de avanco, estado null): nunca marca ela como feita
 J.ultimaMissaoConcluida=Math.min(J.ultimaMissaoConcluida,J.missao-1);
 // união com as multidões já ensinadas registradas na conta
 chavesSnapshot(estado.sermoesFeitos).forEach(function(k){
  var idx=Number(k);
  if(idx===Math.round(idx)&&idx>=0&&idx<MULTIDOES.length)
   J.sermoesFeitos[idx]=true;
 });
 J.oracoesFeitas={};
 chavesSnapshot(estado.oracoesFeitas).forEach(function(k){
  var idx=Number(k);
  if(idx===Math.round(idx)&&idx>=0&&idx<MISSOES.length)
   J.oracoesFeitas[idx]=true;
 });
 J.bonusSessao={};
 chavesSnapshot(estado.bonusSessao).forEach(function(k){
  if(typeof k==='string'&&k.length<60) J.bonusSessao[k]=true;
 });
 chavesSnapshot(estado.easterEggs).forEach(function(id){
  var valido=EASTER_EGGS.some(function(egg){ return egg.id===id; });
  if(valido&&J.easterEggsEncontrados.indexOf(id)<0)
   J.easterEggsEncontrados.push(id);
 });
 chavesSnapshot(estado.perguntasRespondidas).forEach(function(nome){
  if(typeof nome==='string'&&J.perguntasRespondidas.indexOf(nome)<0)
   J.perguntasRespondidas.push(nome);
 });
 if(estado.perguntasTentadas&&typeof estado.perguntasTentadas==='object'){
  Object.keys(estado.perguntasTentadas).forEach(function(k){
   var dia=Number(estado.perguntasTentadas[k]);
   if(isFinite(dia)) J.perguntasTentadas[k]=Math.round(dia);
  });
 }
 var telhado=CASAS[Math.round(numeroSnapshot(estado.noTelhadoIndice,-1))];
 if(telhado){
  J.noTelhado=telhado;
  J.altura=J.alturaAlvo=2.9*telhado.esc;
 }else{
  J.noTelhado=null; J.altura=0; J.alturaAlvo=0;
 }
 J.andando=false; J.camVelYaw=0; J.camVelPitch=0;
 atualizarHud();
 sincronizarMissao3D(); // se o 3D ja existe; senao ele monta ja assim
 return true;
}
function abrirJogoJesus(missaoInicial,estadoRestaurar){
 if(J) fecharJogoJesus(false,{manterSnapshot:true}); // uma sessao por vez
 var minhaSessao=++sessaoJesus;
 missaoInicial=Math.round(numeroSnapshot(missaoInicial,0,0,MISSOES.length-1));
 montarOverlay();
 // vozes NAO baixam na abertura: so o arquivo da fala, na hora dela
 J={missao:missaoInicial,x:0,y:0,yaw:0,pitch:0.5,distCam:13,camVelYaw:0,camVelPitch:0,vento:0,pedroAgua:null,direcao:0,passo:0,vidas:6,pontos:pontosNormalizados(progressoJesus()),
    rodando:true,pausado:false,cutscene:false,coletados:0,carregando:false,itemEntregue:false,ovelhaSegue:false,
    lobos:[],itens:[],teclas:{},joy:{x:0,y:0,ativo:false,id:null},cam:{id:null,ultimoX:0,ultimoY:0},
    correr:false,invencivelAte:0,ultimoQuadro:0,tempoMissao:0,pronto3d:false,
    sermoesFeitos:(function(){ var m={};
     (progressoJesus().sermoes||[]).forEach(function(i){ m[i]=true; });
     return m; })(),
    altura:0,alturaAlvo:0,noTelhado:null,virado:1,andando:false,cena:null,orandoAte:0,ultimaOracao:-60000,oracoesFeitas:{},
    ovelhasLivres:[],tempoProximaOvelha:40,ultimoResgateOvelha:0,perdeuCoracaoMissao:false,morto:false,
    bonusSessao:{},ladoRio:0,dentroRio:false,ultimoGanhoMissao:null,
    horaJogo:8,ultimoMinutoHud:-1,ultimaMissaoConcluida:-1,
    acampamentoPos:null,acampouNestaNoite:false,diaJogo:0,
    // recomecar do Ano 1 zera as perguntas respondidas
    perguntasRespondidas:missaoInicial===0?[]:(progressoJesus().perguntas||[]).slice(),
    perguntasTentadas:{},tempoProximaPergunta:30,
    easterEggsEncontrados:(progressoJesus().easterEggs||[]).slice(),
    npcsAmbiente:estadoInicialNpcs(),soldados:estadoInicialSoldados(),
    religiosos:estadoInicialReligiosos(),
    discipulos:estadoInicialDiscipulos(),
    frutasEstado:FRUTIFERAS.map(function(){ return {temFruta:true,voltaEm:0}; })};
 prepararMissao(missaoInicial,true);
 // Continuar onde estava: aplica o estado e ja abre PAUSADO no painel
 // de pause, pronto para o jogador tocar Continuar (o 3D monta atras;
 // ao montar, o painel de pause volta se ele ainda nao continuou).
 var restaurado=estadoRestaurar?aplicarEstadoRestaurado(estadoRestaurar):false;
 if(restaurado){ J.pausado=true; J.aguardandoPauseRestaurado=true; }
 ligarControles();
 ligarMusica();
 adotarMusicaDoLouvor(); // musica da pasta que tocava na aba Louvor
 ligarOuvintesSnapshot();
 if(restaurado) abrirPause();
 else mostrarPainel('<h3>Carregando o mundo 3D...</h3><p>Preparando a Galileia: lago, monte, vilas e o rio Jordão. 🙏</p>',[]);
 carregarThree(function(){
  if(!J||!J.rodando) return;
  construirMundo3D().then(function(){
   if(!J||!J.rodando) return;
   J.pronto3d=true;
   ligarCamera3D();
   redimensionar();
   if(J.aguardandoPauseRestaurado){
    J.aguardandoPauseRestaurado=false;
    J.pausado=true;
    abrirPause(); // painel de volta, ja com o mundo montado atras
   }else{
    esconderPainel();
    mostrarNomeMissao(5000);
   }
  }).catch(function(e){
   if(window.console) console.error('Ministério de Jesus 3D:',e);
   mostrarPainel('<h3>Não consegui abrir o 3D</h3><p>Seu aparelho não conseguiu montar o mundo 3D agora. Feche e tente de novo.</p>',
    [{texto:'Voltar',classe:'jj-azul',fn:function(){ fecharJogoJesus(false,{manterSnapshot:true}); }}]);
  });
 },function(){
  if(!J||!J.rodando) return;
  mostrarPainel('<h3>Sem internet para baixar o 3D</h3><p>O jogo em 3D precisa de internet na primeira abertura para baixar o motor do jogo. Conecte-se e tente de novo — depois ele fica guardado no aparelho.</p>',
   [{texto:'Voltar',classe:'jj-azul',fn:function(){ fecharJogoJesus(false,{manterSnapshot:true}); }}]);
 });
 var tela=document.getElementById('jogo-jesus-tela');
 tentarDeitado();
 redimensionar();
 requestAnimationFrame(function(t){ quadro(t,minhaSessao); });
}
// Chamadores: Sair do pause e Voltar ao app no fim da jornada (sair de
// verdade do jogador: limpa o snapshot) e Voltar dos erros de 3D
// (manterSnapshot, para poder continuar de onde estava ao tentar de
// novo). A musica da pasta e entregue ao app antes de parar, sempre,
// para continuar tocando na aba Louvor de onde parou aqui.
function fecharJogoJesus(salvar,opcoes){
 if(!J) return;
 if(salvar) salvarJogo();
 J.rodando=false;
 sessaoJesus++; // mata o loop desta partida na hora
 desligarOuvintesSnapshot();
 if(!(opcoes&&opcoes.manterSnapshot)) limparSnapshotJesus();
 esconderNomeMissao(); ultimoObjetivoHud=null;
 pararVoz();
 liberarVozesDe(-1); window.VOZES_JOGO={};
 entregarMusicaParaLouvor();
 pararMusica(true);
 window.removeEventListener('resize',redimensionar);
 document.removeEventListener('keydown',teclaBaixo);
 document.removeEventListener('keyup',teclaCima);
 destruirCena3D();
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
 p.pontos=J.pontos; p.pontosV2=1; p.pontosV3=1;
 p.easterEggs=J.easterEggsEncontrados.slice();
 p.perguntas=J.perguntasRespondidas.slice();
 p.sermoes=Object.keys(J.sermoesFeitos||{}).map(Number);
 p.tentativas=(p.tentativas||0)+1;
 salvarProgressoJesus(p);
}
// posicionar=true so ao ABRIR o jogo (continuar jornada / Ano 1) e no
// retry apos perder os coracoes. Ao concluir uma missao e tocar Continuar,
// Jesus FICA onde esta e anda ate a proxima missao (sem teletransporte).
function prepararMissao(indice,posicionar){
 var m=MISSOES[indice];
 J.missao=indice;
 if(m.noite&&!ehNoiteJogo(J.horaJogo)) J.horaJogo=21; // cena noturna: relogio vai p/ 21h
 if(posicionar){
  J.x=m.inicio[0]; J.y=m.inicio[1];
  J.altura=0; J.alturaAlvo=0; J.noTelhado=null;
 }
 // camera e Jesus virados para o novo destino, para a caminhada comecar
 // ja olhando para o objetivo
 J.yaw=Math.atan2(m.alvo[0]-J.x,-(m.alvo[1]-J.y));
 J.direcao=Math.atan2(m.alvo[0]-J.x,m.alvo[1]-J.y);
 J.coletados=0; J.carregando=false; J.itemEntregue=false; J.ovelhaSegue=false; J.tempoMissao=0;
 J.vidas=6; J.perdeuCoracaoMissao=false; J.morto=false;
 J.itens=[];
 if(m.itens){
  for(var i=0;i<m.itens;i++){
   var ang=(i/Math.max(1,m.itens))*Math.PI*2+indice;
   var ix=m.alvo[0]+Math.cos(ang)*(5.2+i*2), iy=m.alvo[1]+Math.sin(ang)*(4+i*1.5);
   if(m.titulo!=='A pesca milagrosa'){ // item de terra nao cai no lago/rio
    for(var ti=0;ti<16&&naAguaOuMargem(ix,iy,0.6);ti++){
     ang+=Math.PI/8;
     ix=m.alvo[0]+Math.cos(ang)*(5.2+i*2); iy=m.alvo[1]+Math.sin(ang)*(4+i*1.5);
    }
   }
   J.itens.push({x:ix,y:iy,pego:false});
  }
 }
 J.lobos=[];
 var nLobos=m.perigo||0;
 for(var k=0;k<nLobos;k++){
  if(!ehLago(m.alvo[0],m.alvo[1])) J.lobos.push({x:m.alvo[0]-18+k*15,y:m.alvo[1]+10-k*7,vel:2.7+indice*0.05,fase:k*2}); // lobo nao anda sobre o lago
 }
 atualizarHud();
 esconderPainel();
 sincronizarMissao3D();
 if(!posicionar) mostrarAberturaMissao();
 else mostrarNomeMissao(5000);
}
// Nome/objetivo da missao NAO fica permanente (pedido do David): aparece
// ao abrir/trocar de missao e quando o objetivo muda, fica alguns
// segundos e some com fade, deixando a visao limpa. Coracoes, pontos,
// relogio e pasta continuam fixos.
var timerNomeMissao=null;
var ultimoObjetivoHud=null;
function mostrarNomeMissao(ms){
 var esq=document.querySelector('.jj-hud-esq'); if(!esq) return;
 if(timerNomeMissao) clearTimeout(timerNomeMissao);
 esq.classList.remove('jj-missao-oculta');
 timerNomeMissao=setTimeout(function(){
  timerNomeMissao=null;
  var e=document.querySelector('.jj-hud-esq');
  if(e) e.classList.add('jj-missao-oculta');
 },ms||5000);
}
function esconderNomeMissao(){
 if(timerNomeMissao){ clearTimeout(timerNomeMissao); timerNomeMissao=null; }
 var esq=document.querySelector('.jj-hud-esq');
 if(esq) esq.classList.add('jj-missao-oculta');
}
function atualizarHud(){
 if(!J) return;
 var m=MISSOES[J.missao];
 var em=document.getElementById('jj-missao');
 var eo=document.getElementById('jj-objetivo');
 var ev=document.getElementById('jj-vidas');
 var ep=document.getElementById('jj-pontos');
 if(em) em.textContent='Ano '+m.ano+' · Missão '+(J.missao+1)+'/'+MISSOES.length+' — '+m.titulo;
 var textoObjetivo=objetivoAtual();
 if(eo) eo.textContent=textoObjetivo;
 if(ultimoObjetivoHud!==null&&textoObjetivo!==ultimoObjetivoHud&&!J.cutscene&&!J.pausado)
  mostrarNomeMissao(3500);
 ultimoObjetivoHud=textoObjetivo;
 if(ev) ev.textContent='❤️'.repeat(Math.max(0,J.vidas));
 if(ep) ep.textContent=J.pontos+' pts ⭐ '+nivelDePontos(J.pontos).titulo;
 atualizarRelogioHud();
}
function objetivoAtual(){
 var m=MISSOES[J.missao];
 var info=m.itens?infoItem(m):null;
 if(m.tipo==='coletar')
  return m.objetivo+' ('+info.contagem+': '+J.coletados+' de '+m.itens+')';
 if(m.tipo==='entregar'){
  if(!J.carregando)
   return m.objetivo+' ('+info.contagem+': '+J.coletados+' de '+m.itens+')';
  return info.levar+(m.npc||'o destino')+'. ('+info.contagem+': '+J.coletados+' de '+m.itens+')';
 }
 if(J.ovelhaSegue) return 'Carregue a ovelha de volta ao aprisco.';
 return m.objetivo;
}

// ===== Fluidez no celular fraco (A12 reiniciou jogando) =====
// Qualidade adaptativa: comeca leve no toque e, se o fps ficar baixo
// de verdade, desce degraus (resolucao -> sombra/decoracao -> mais
// resolucao). No PC comeca igual a antes e so desce se travar muito.
function aparelhoFracoJesus(){
 try{
  var toque=window.matchMedia&&window.matchMedia('(pointer:coarse)').matches;
  var mem=navigator.deviceMemory||0;
  return !!(toque&&(Math.min(window.innerWidth,window.innerHeight)<600||(mem&&mem<=3)));
 }catch(e){ return false; }
}
var QUALIDADE_JESUS={fraco:null,nivel:0,quadros:0,tempoMs:0,ultimoAjuste:0,comecouEm:0};
function qualidadeFraca(){
 if(QUALIDADE_JESUS.fraco===null) QUALIDADE_JESUS.fraco=aparelhoFracoJesus();
 return QUALIDADE_JESUS.fraco;
}
function pixelRatioJesus(){
 var base=qualidadeFraca()?1:2;
 if(QUALIDADE_JESUS.nivel>=3) base*=0.7;
 else if(QUALIDADE_JESUS.nivel>=1) base*=0.85;
 return Math.min(base,window.devicePixelRatio||1);
}
function aplicarQualidadeJesus(){
 if(!T3||!T3.renderer) return;
 T3.renderer.setPixelRatio(pixelRatioJesus());
 T3.renderer.setSize(window.innerWidth,window.innerHeight);
 if(QUALIDADE_JESUS.nivel>=2){
  if(T3.renderer.shadowMap.enabled){
   T3.renderer.shadowMap.enabled=false;
   T3.scene.traverse(function(obj){
    if(obj.material)(Array.isArray(obj.material)?obj.material:[obj.material])
     .forEach(function(mat){ mat.needsUpdate=true; });
   });
  }
  (T3.decorLeve||[]).forEach(function(im){ if(im) im.visible=false; });
 }
 if(J) J._renderPausado=false;
}
function vigiarFpsJesus(agora,dtMs){
 if(!J||!J.pronto3d||J.pausado||document.hidden||!(dtMs>0)||dtMs>250){
  QUALIDADE_JESUS.quadros=0; QUALIDADE_JESUS.tempoMs=0; return;
 }
 if(!QUALIDADE_JESUS.comecouEm) QUALIDADE_JESUS.comecouEm=agora;
 if(agora-QUALIDADE_JESUS.comecouEm<2500) return; // aquecimento da montagem
 QUALIDADE_JESUS.quadros++; QUALIDADE_JESUS.tempoMs+=dtMs;
 if(QUALIDADE_JESUS.quadros<90) return;
 var media=QUALIDADE_JESUS.tempoMs/QUALIDADE_JESUS.quadros;
 QUALIDADE_JESUS.quadros=0; QUALIDADE_JESUS.tempoMs=0;
 var limite=qualidadeFraca()?28:36;
 if(media>limite&&QUALIDADE_JESUS.nivel<3&&agora-QUALIDADE_JESUS.ultimoAjuste>4000){
  QUALIDADE_JESUS.nivel++; QUALIDADE_JESUS.ultimoAjuste=agora;
  aplicarQualidadeJesus();
 }
}
function raioAmbienteJesus(padrao){
 if(QUALIDADE_JESUS.nivel>=2) return Math.round(padrao*0.58);
 return qualidadeFraca()?Math.round(padrao*0.72):padrao;
}
// SEGREDO (David, 28/12/2026): sair e voltar restaura o jogo
// SEM toque, e o Chrome so aceita tela cheia + travar deitado
// com gesto do usuario (ativacao transitoria). Sem gesto, o
// requestFullscreen e recusado, o lock nao pega e a tela fica
// em pe com o aviso de virar. Por isso o aviso e um BOTAO:
// o toque nele e o gesto que libera fullscreen e, na promessa
// dele (nunca em setTimeout solto), o lock landscape.
function tentarDeitado(){
 var tela=document.getElementById('jogo-jesus-tela');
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
 if(J) J._renderPausado=false;
 var canvas=document.getElementById('jj-canvas'); if(!canvas) return;
 var dpr=Math.min(pixelRatioJesus(),1); // overlay 2D nao precisa de mais
 canvas.width=Math.round(window.innerWidth*dpr);
 canvas.height=Math.round(window.innerHeight*dpr);
 canvas.style.width=window.innerWidth+'px';
 canvas.style.height=window.innerHeight+'px';
 var virar=document.getElementById('jj-virar');
 if(virar) virar.style.display=(window.innerHeight>window.innerWidth&&window.innerWidth<900)?'flex':'none';
 if(T3){
  T3.renderer.setSize(window.innerWidth,window.innerHeight);
  T3.camera.aspect=window.innerWidth/window.innerHeight;
  T3.camera.updateProjectionMatrix();
 }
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
 var correr=document.getElementById('jj-correr');
 correr.addEventListener('pointerdown',function(e){ e.preventDefault(); J.correr=true; correr.classList.add('ativo'); });
 ['pointerup','pointerleave','pointercancel'].forEach(function(ev){
  correr.addEventListener(ev,function(){ J.correr=false; correr.classList.remove('ativo'); });
 });
 document.getElementById('jj-pause').onclick=function(){ abrirPause(); };
 document.getElementById('jj-pular').addEventListener('pointerdown',
  function(e){ e.preventDefault(); pularJesus(); });
 document.getElementById('jj-acao').onclick=function(){ acaoContextual(); };
 document.getElementById('jj-orar').onclick=function(){ orar(); };
 window.addEventListener('resize',redimensionar);
 document.addEventListener('keydown',teclaBaixo);
 document.addEventListener('keyup',teclaCima);
}
function ligarCamera3D(){
 if(!T3||!J) return;
 var canvas=T3.renderer.domElement;
 // Arrastar na METADE DIREITA gira a camera ao redor de Jesus (yaw+pitch),
 // sem mover o personagem. O joystick (esquerda) so move o personagem.
 // Cada toque tem seu pointerId: os dois funcionam ao mesmo tempo.
 canvas.addEventListener('pointerdown',function(e){
  if(!J||e.clientX<window.innerWidth*0.5) return;
  J.cam.id=e.pointerId; J.cam.ultimoX=e.clientX; J.cam.ultimoY=e.clientY;
 });
 canvas.addEventListener('pointermove',function(e){
  if(!J||J.cam.id!==e.pointerId) return;
  aplicarArrastoCamera(J,e.clientX-J.cam.ultimoX,e.clientY-J.cam.ultimoY);
  J.cam.ultimoX=e.clientX; J.cam.ultimoY=e.clientY;
 });
 function soltarCam(e){ if(J&&J.cam.id===e.pointerId) J.cam.id=null; }
 canvas.addEventListener('pointerup',soltarCam);
 canvas.addEventListener('pointercancel',soltarCam);
 canvas.addEventListener('wheel',function(e){
  if(!J) return;
  e.preventDefault();
  J.distCam=Math.max(8,Math.min(22,J.distCam+(e.deltaY>0?1.2:-1.2)));
 },{passive:false});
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
 if(k===' '&&!J.cutscene&&!J.pausado) pularJesus();
}
function pularJesus(){
 // pulinho padrao dos jogos de andar: so visual, nao muda missao,
 // agua, telhado nem posicao — Jesus pousa onde estava.
 if(!J||J.pausado||J.cutscene||J.noTelhado) return;
 if(!(J.puloT>0)) J.puloT=0.45;
}
function teclaCima(e){
 if(!J) return;
 var k=e.key.toLowerCase();
 J.teclas[k]=false;
 if(k==='shift') J.correr=false;
}
function distancia(x1,y1,x2,y2){ return Math.hypot(x2-x1,y2-y1); }
// ===== Colisao com as casas (retangulo girado, nao circulo) =====
// A casa desenhada e uma caixa 4,4 x 3,6 girada pelo giro dela; a
// colisao antiga era um circulo de raio 1,95*esc, entao os cantos e as
// pontas da casa ficavam FORA da colisao e Jesus atravessava a parede
// (relato do David). Agora: circulo do personagem contra o retangulo
// girado de cada casa, com empurrao para fora (desliza pela parede) e
// subpassos no movimento para nao tunelar correndo.
function localNaCasa(x,y,casa){
 var dx=x-casa.x, dy=y-casa.y;
 var cos=Math.cos(casa.giro||0), sen=Math.sin(casa.giro||0);
 return {lx:dx*cos-dy*sen, lz:dx*sen+dy*cos, cos:cos, sen:sen};
}
function distanciaAteCasa(x,y,casa){
 var l=localNaCasa(x,y,casa);
 var hx=2.25*casa.esc, hz=1.85*casa.esc;
 var qx=Math.max(-hx,Math.min(hx,l.lx)), qz=Math.max(-hz,Math.min(hz,l.lz));
 return Math.hypot(l.lx-qx,l.lz-qz);
}
function resolverColisaoCasas(p,raio){
 raio=raio||0.45;
 for(var passagem=0;passagem<5;passagem++){
  for(var i=0;i<CASAS.length;i++){
   var casa=CASAS[i];
   if(Math.abs(p.x-casa.x)>6*casa.esc+raio||Math.abs(p.y-casa.y)>6*casa.esc+raio) continue;
   var l=localNaCasa(p.x,p.y,casa);
   var hx=2.25*casa.esc, hz=1.85*casa.esc;
   var qx=Math.max(-hx,Math.min(hx,l.lx)), qz=Math.max(-hz,Math.min(hz,l.lz));
   var ddx=l.lx-qx, ddz=l.lz-qz, d=Math.hypot(ddx,ddz);
   var nlx=l.lx, nlz=l.lz;
   if(d>0.0001){
    if(d>=raio) continue;
    nlx=qx+ddx/d*raio; nlz=qz+ddz/d*raio;
   }else{
    // centro dentro da caixa: sai pelo lado de menor penetracao
    var px=hx-Math.abs(l.lx), pz=hz-Math.abs(l.lz);
    if(px<pz) nlx=(l.lx>=0?1:-1)*(hx+raio);
    else nlz=(l.lz>=0?1:-1)*(hz+raio);
   }
   p.x=casa.x+nlx*l.cos+nlz*l.sen;
   p.y=casa.y-nlx*l.sen+nlz*l.cos;
  }
 }
 return p;
}
function moverComColisao(p,dx,dy,raio){
 var maior=Math.max(Math.abs(dx),Math.abs(dy));
 var passos=Math.max(1,Math.ceil(maior/0.22));
 for(var i=0;i<passos;i++){
  p.x+=dx/passos; p.y+=dy/passos;
  p.x=Math.max(3,Math.min(MUNDO.largura-3,p.x));
  p.y=Math.max(3,Math.min(MUNDO.altura-3,p.y));
  resolverColisaoCasas(p,raio);
 }
 return p;
}
// No telhado anda por cima, mas preso dentro do retangulo do telhado:
// nao cai atravessando nem anda no ar alem da borda.
function prenderNoTelhado(p,casa){
 var l=localNaCasa(p.x,p.y,casa);
 var hx=2.3*casa.esc, hz=1.9*casa.esc;
 var nlx=Math.max(-hx,Math.min(hx,l.lx));
 var nlz=Math.max(-hz,Math.min(hz,l.lz));
 p.x=casa.x+nlx*l.cos+nlz*l.sen;
 p.y=casa.y-nlx*l.sen+nlz*l.cos;
}
function sairDoTelhado(casa){
 // desce para o chao ao lado da casa, nunca dentro da parede
 var l=localNaCasa(J.x,J.y,casa);
 var hx=2.25*casa.esc+0.85, hz=1.85*casa.esc+0.85;
 var nlx=l.lx, nlz=l.lz;
 if(Math.abs(l.lx)/(2.25*casa.esc)>Math.abs(l.lz)/(1.85*casa.esc))
  nlx=(l.lx>=0?1:-1)*hx;
 else nlz=(l.lz>=0?1:-1)*hz;
 J.x=casa.x+nlx*l.cos+nlz*l.sen;
 J.y=casa.y-nlx*l.sen+nlz*l.cos;
 resolverColisaoCasas(J,0.45);
}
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
 var melhor=null,menor=1.7;
 CASAS.forEach(function(c){
  var d=distanciaAteCasa(J.x,J.y,c);
  if(d<menor){ menor=d; melhor=c; }
 });
 return melhor;
}
function acaoAtual(){
 if(!J||J.pausado||J.cutscene) return null;
 var m=MISSOES[J.missao];
 if(J.noTelhado) return {texto:'⬇️ Descer',fn:function(){
  sairDoTelhado(J.noTelhado);
  J.noTelhado=null; J.alturaAlvo=0;
 }};
 // Acao da missao primeiro: o Ensinar livre da multidao nao pode roubar
 // o lugar do Pegar/Entregar/Falar quando os dois estao perto.
 if(m.tipo==='ensinar'&&distancia(J.x,J.y,m.alvo[0],m.alvo[1])<8)
  return {texto:'📖 Ensinar',fn:function(){ concluirMissao(); }};
 if(m.tipo==='entregar'&&J.carregando&&distancia(J.x,J.y,m.entrega[0],m.entrega[1])<3.6)
  return {texto:'🤲 '+infoItem(m).entregar,fn:function(){ concluirMissao(); }};
 if(m.tipo==='falar'&&distancia(J.x,J.y,m.alvo[0],m.alvo[1])<3.6)
  return {texto:m.botaoAcao||'💬 Falar',fn:function(){ concluirMissao(); }};
 if(m.tipo==='encontrar'&&!J.ovelhaSegue&&distancia(J.x,J.y,m.alvo[0],m.alvo[1])<3.4)
  return {texto:m.ovelha?'🐑 Carregar a ovelha':(m.botaoAcao||'💬 Falar'),fn:function(){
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
  if(itemPerto) return {texto:'✨ '+infoItem(m).pegar,fn:function(){
   itemPerto.pego=true; J.coletados++; atualizarHud(); sincronizarCarga3D();
   if(J.coletados>=m.itens){
    if(m.tipo==='coletar') concluirMissao();
    else if(m.tipo==='entregar'){ J.carregando=true; atualizarHud(); }
   }
  }};
 }
 var ovelhaLivrePerto=null;
 J.ovelhasLivres.forEach(function(ov){
  if(distancia(J.x,J.y,ov.x,ov.y)<3.2) ovelhaLivrePerto=ov;
 });
 if(ovelhaLivrePerto) return {texto:'🐑 Salvar a ovelha',fn:function(){
  salvarOvelhaLivre(ovelhaLivrePerto);
 }};
 // easter egg escondido: missao > ovelha > easter egg > Ensinar livre
 // > fruta > telhado. Sem marcador: so aparece o botao ao chegar perto.
 var eggPerto=easterEggPerto();
 if(eggPerto) return {texto:eggPerto.botao,fn:function(){
  encontrarEasterEgg(eggPerto);
 }};
 var idxMultidao=pertoDaMultidao();
 if(idxMultidao>=0) return {texto:'📖 Ensinar',fn:function(){
  var sermao=SERMOES[idxMultidao%SERMOES.length];
  J.sermoesFeitos[idxMultidao]=true;
  mostrarCutscene(sermao.titulo,sermao.ref,sermao.falas,function(){
   salvarPontosJesus(); // ensinar +3, toda vez
   fecharPainelVoltar();
  },3,
   {multidao:true,audioBase:'s'+((idxMultidao%SERMOES.length)+1)});
 }};
 // fruta: abaixo das acoes de missao, da ovelha e do Ensinar livre
 // (nao rouba nenhum deles), acima de subir no telhado
 var frutiferaPerto=null;
 FRUTIFERAS.forEach(function(arvore,i){
  if(J.frutasEstado[i].temFruta&&distancia(J.x,J.y,arvore.x,arvore.y)<3.6)
   frutiferaPerto=i;
 });
 if(frutiferaPerto!==null) return {texto:'🍎 Comer fruta',fn:function(){
  apanharFruta(frutiferaPerto);
 }};
 // Prioridade geral: Descer > missao > ovelha > easter egg > Ensinar
 // livre > Comer fruta > Acampar > Subir telhado. Botao so aparece no
 // momento certo, nenhum fica na tela a toa.
 if(podeAcampar()) return {texto:'🏕️ Acampar',fn:function(){
  acampar();
 }};
 var casa=casaPerto();
 if(casa) return {texto:'⬆️ Subir no telhado',fn:function(){
  J.noTelhado=casa; J.alturaAlvo=2.9*casa.esc;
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
 var joy=document.getElementById('jj-joy');
 if(joy) joy.style.display=livre?'block':'none';
 if(orarBtn) orarBtn.style.display=livre?'block':'none';
 if(correrBtn) correrBtn.style.display=livre?'block':'none';
 var acao=livre?acaoAtual():null;
 btn.style.display=acao?'block':'none';
 if(acao) btn.textContent=acao.texto;
}
// ===== Easter eggs: encontrar, pontuar, registrar =====
function easterEggPerto(){
 if(!J) return null;
 for(var i=0;i<EASTER_EGGS.length;i++){
  var egg=EASTER_EGGS[i];
  if(J.easterEggsEncontrados.indexOf(egg.id)>=0) continue;
  if(distancia(J.x,J.y,egg.x,egg.y)<2.6) return egg; // so bem perto
 }
 return null;
}
function encontrarEasterEgg(egg){
 if(!J||J.pausado||J.cutscene) return;
 if(J.easterEggsEncontrados.indexOf(egg.id)>=0) return;
 mostrarCutscene(egg.titulo,egg.ref,egg.falas,function(){
  J.easterEggsEncontrados.push(egg.id);
  ganharPontos(3,'🥚'); // cada easter egg paga 3 pontos
  flutuarTexto('🥚 Easter egg encontrado ('+J.easterEggsEncontrados.length+
   ' de '+EASTER_EGGS.length+')','jj-flutua-nivel');
  var p=progressoJesus();
  p.easterEggs=J.easterEggsEncontrados.slice();
  p.pontos=J.pontos; p.pontosV2=1; p.pontosV3=1;
  salvarProgressoJesus(p);
  sincronizarEasterEggs3D();
  fecharPainelVoltar();
 },0,{noite:!!egg.noite,multidao:!!egg.multidao,cor:egg.cor,outro:egg.npc});
 // sem audioBase: voz do aparelho, como as frutas
}
// ===== Vida dos NPCs ambientes + soldados + discipulos =====
// Atualiza so quem esta perto de Jesus (LOD): longe fica parado e, a
// noite, ja recolhido em casa. Ninguem bloqueia Jesus: sem colisao com
// ele, e quem esta no caminho desvia um passo para o lado.
function empurrarParaForaDasCasas(p){ resolverColisaoCasas(p,0.42); }
function andarPara(p,alvo,velocidade,dt){
 var dx=alvo.x-p.x,dy=alvo.y-p.y;
 var d=Math.hypot(dx,dy);
 if(d<0.35){ p.andando=false; return true; }
 var passo=Math.min(d,velocidade*dt);
 moverComColisao(p,dx/d*passo,dy/d*passo,0.42);
 p.direcao=Math.atan2(dx,dy);
 p.passo+=dt*(velocidade>2.4?10.5:7.5);
 p.andando=true;
 return distancia(p.x,p.y,alvo.x,alvo.y)<0.35;
}
function atualizarNpcsAmbiente(dt){
 if(!J||!J.npcsAmbiente) return;
 var hora=horaVisualAtual();
 var recolher=hora>=17||hora<6; // entardecer voltando, noite em casa
 J.npcsAmbiente.forEach(function(npc){
  var distJesus=distancia(J.x,J.y,npc.x,npc.y);
  npc.lod=distJesus>68;
  if(npc.lod){
   npc.andando=false; npc.olhandoJesus=false; npc.acenando=false;
   if(recolher){ npc.x=npc.casa.x; npc.y=npc.casa.y; npc.recolhido=true; }
   return;
  }
  npc.olhandoJesus=distJesus<7;
  npc.acenando=npc.olhandoJesus&&npc.acena&&npc.tipo!=='crianca';
  if(recolher){
   var chegou=andarPara(npc,npc.casa,npc.tipo==='crianca'?3:1.7,dt);
   npc.recolhido=chegou;
   if(chegou&&npc.olhandoJesus)
    npc.direcao=Math.atan2(J.x-npc.x,J.y-npc.y);
   return;
  }
  npc.recolhido=false;
  if(npc.olhandoJesus&&npc.tipo!=='crianca'){
   // para e olha para Jesus passar (acena se for dos que acenam)
   npc.andando=false;
   npc.direcao=Math.atan2(J.x-npc.x,J.y-npc.y);
   return;
  }
  if(npc.tipo==='conversa'){
   npc.andando=false;
   var parceiro=J.npcsAmbiente[npc.parceiro];
   if(parceiro) npc.direcao=Math.atan2(parceiro.x-npc.x,parceiro.y-npc.y);
  }else if(npc.tipo==='pescador'){
   npc.andando=false;
   npc.direcao=npc.direcaoBase||0;
   npc.passo+=dt*2.2; // gesto de remar / lancar a rede
  }else if(npc.tipo==='crianca'){
   npc.anguloCrianca+=dt*0.85;
   var alvo={x:npc.centro.x+Math.cos(npc.anguloCrianca)*2.8,
             y:npc.centro.y+Math.sin(npc.anguloCrianca)*2.8};
   andarPara(npc,alvo,3.1,dt);
  }else{ // morador e jarro: anda entre os pontos, parando as vezes
   if(npc.pausa>0){ npc.pausa-=dt; npc.andando=false; return; }
   var destino=npc.pontos[npc.alvoIdx%npc.pontos.length];
   if(andarPara(npc,destino,npc.tipo==='jarro'?1.9:1.45,dt)){
    npc.alvoIdx++;
    npc.pausa=1.5+((npc.indice*37+npc.alvoIdx*13)%35)/10;
   }
  }
  // desvia de Jesus em vez de bloquear o caminho dele
  if(distJesus<0.95){
   npc.x+=(npc.x-J.x)*dt*2.4; npc.y+=(npc.y-J.y)*dt*2.4;
  }
 });
}
function atualizarSoldados(dt){
 if(!J||!J.soldados) return;
 J.soldados.forEach(function(soldado){
  var distJesus=distancia(J.x,J.y,soldado.x,soldado.y);
  soldado.lod=distJesus>68;
  if(soldado.lod){ soldado.andando=false; return; }
  if(soldado.pausa>0){ soldado.pausa-=dt; soldado.andando=false; return; }
  var base=soldado.pontos[soldado.alvoIdx%soldado.pontos.length];
  var outro=soldado.pontos[(soldado.alvoIdx+1)%soldado.pontos.length];
  var dx=outro[0]-base[0],dy=outro[1]-base[1];
  var comp=Math.hypot(dx,dy)||1;
  // dupla lado a lado: deslocamento perpendicular a marcha
  var alvo={x:base[0]+(-dy/comp)*soldado.desloc,
            y:base[1]+(dx/comp)*soldado.desloc};
  if(andarPara(soldado,alvo,2.0,dt)){
   soldado.alvoIdx++;
   soldado.pausa=2.5; // para, vigia, e volta marchando
   soldado.direcao=Math.atan2(J.x-soldado.x,J.y-soldado.y);
  }
 });
}
function atualizarReligiosos(dt){
 if(!J||!J.religiosos) return;
 var hora=horaVisualAtual();
 var recolher=hora>=17||hora<6; // fariseus/escribas recolhem; templo fica
 J.religiosos.forEach(function(rel){
  var distJesus=distancia(J.x,J.y,rel.x,rel.y);
  rel.lod=distJesus>88; // fariseu nao some cedo: David nao os encontrava
  rel.acenando=false; // religioso nao acena: observa
  if(rel.lod){
   rel.andando=false; rel.olhandoJesus=false; rel.cochichando=false;
   rel.conversando=false; rel.cuidandoAltar=false;
   if(recolher&&!rel.templo){
    rel.x=rel.casa.x; rel.y=rel.casa.y; rel.recolhido=true;
   }
   return;
  }
  rel.olhandoJesus=distJesus<7.5;
  if(recolher&&!rel.templo){
   rel.cochichando=false; rel.conversando=false;
   var chegouCasa=andarPara(rel,rel.casa,1.7,dt);
   rel.recolhido=chegouCasa;
   if(chegouCasa&&rel.olhandoJesus)
    rel.direcao=Math.atan2(J.x-rel.x,J.y-rel.y);
   return;
  }
  rel.recolhido=false;
  if(rel.olhandoJesus){
   // para e observa Jesus passar; a dupla cochicha entre si
   rel.andando=false; rel.conversando=false; rel.cuidandoAltar=false;
   rel.cochichando=rel.dupla>=0;
   rel.direcao=Math.atan2(J.x-rel.x,J.y-rel.y);
   return;
  }
  rel.cochichando=false;
  if(rel.pausa>0){
   rel.pausa-=dt; rel.andando=false;
   rel.conversando=rel.dupla>=0;
   rel.cuidandoAltar=!!rel.altar;
   if(rel.dupla>=0){
    var parceiro=J.religiosos.filter(function(o){
     return o.dupla===rel.dupla&&o!==rel;
    })[0];
    if(parceiro) rel.direcao=Math.atan2(parceiro.x-rel.x,parceiro.y-rel.y);
   }else if(rel.altar){
    rel.direcao=Math.atan2(397.9-rel.x,114.8-rel.y); // virado para o altar
   }
   return;
  }
  rel.conversando=false; rel.cuidandoAltar=false;
  var base=rel.pontos[rel.alvoIdx%rel.pontos.length];
  var outro=rel.pontos[(rel.alvoIdx+1)%rel.pontos.length];
  var dx=outro.x-base.x,dy=outro.y-base.y;
  var comp=Math.hypot(dx,dy)||1;
  // dupla lado a lado, como os soldados, mas em passo solene
  var alvo={x:base.x+(-dy/comp)*rel.desloc,
            y:base.y+(dx/comp)*rel.desloc};
  if(andarPara(rel,alvo,rel.templo?1.25:1.35,dt)){
   rel.alvoIdx++;
   rel.pausa=rel.altar?5:2.8+((rel.indice*31+rel.alvoIdx*17)%25)/10;
  }
  // desvia de Jesus em vez de bloquear o caminho dele
  if(distJesus<0.95){
   rel.x+=(rel.x-J.x)*dt*2.4; rel.y+=(rel.y-J.y)*dt*2.4;
  }
 });
}
function ehMissaoTempestade(m){ return m&&m.titulo==='A tempestade acalmada'; }
function ehMissaoAguas(m){ return m&&m.titulo==='Andando sobre as águas'; }

// Rastro de Jesus: os discipulos seguem o caminho que ele fez, cada
// um a sua distancia e com seu desvio — andando separados, soltos,
// sem fila. O rastro e caminho valido (Jesus passou), entao ninguem
// atravessa casa/agua; o desvio lateral e recolhido se cair em agua.
function registrarRastroJesus(){
 if(!J) return;
 if(!J.rastroJesus) J.rastroJesus=[];
 var r=J.rastroJesus, ultimo=r[r.length-1];
 if(!ultimo||distancia(J.x,J.y,ultimo.x,ultimo.y)>0.8){
  r.push({x:J.x,y:J.y});
  if(r.length>240) r.splice(0,r.length-240);
 }
}
function alvoSoltoDiscipulo(discipulo,tempoAgora){
 var r=J.rastroJesus||[];
 var falta=discipulo.distRastro||6;
 var px=J.x, py=J.y, dirX=Math.sin(J.direcao), dirY=Math.cos(J.direcao);
 for(var i=r.length-1;i>0;i--){
  var a=r[i], b=r[i-1];
  var seg=distancia(a.x,a.y,b.x,b.y);
  if(seg>=falta){
   var t=seg>0?falta/seg:0;
   px=a.x+(b.x-a.x)*t; py=a.y+(b.y-a.y)*t;
   if(seg>0){ dirX=(a.x-b.x)/seg; dirY=(a.y-b.y)/seg; }
   falta=0; break;
  }
  falta-=seg; px=b.x; py=b.y;
 }
 if(falta>0){ // rastro curto (comeco): atras de Jesus, espalhado
  px=J.x-Math.sin(J.direcao)*falta;
  py=J.y-Math.cos(J.direcao)*falta;
 }
 // desvio lateral proprio, mudando bem devagar (cada um seu caminho)
 var desvio=(discipulo.desvioBase||0)+
  Math.sin(tempoAgora*0.14+discipulo.fase*2.3)*1.7;
 var alvo={x:px+dirY*desvio,y:py-dirX*desvio};
 if(naAguaOuMargem(alvo.x,alvo.y,0.6)){ alvo.x=px; alvo.y=py; }
 return alvo;
}
function atualizarDiscipulos(dt){
 if(!J||!J.discipulos) return;
 registrarRastroJesus();
 // fluidez: no aparelho fraco (ou qualidade adaptativa alta) os
 // discipulos atualizam em quadros alternados, com o dt acumulado —
 // metade do custo, mesmo andar solto.
 if(qualidadeFraca()||QUALIDADE_JESUS.nivel>=1){
  J._dtDiscipulos=(J._dtDiscipulos||0)+dt;
  J._quadroDiscipulos=!J._quadroDiscipulos;
  if(J._quadroDiscipulos&&dt<0.1) return;
  dt=J._dtDiscipulos; J._dtDiscipulos=0;
 }
 var ativos=discipulosAtivos();
 var frenteX=Math.sin(J.direcao),frenteY=Math.cos(J.direcao);
 var ladoX=Math.cos(J.direcao),ladoY=-Math.sin(J.direcao);
 var m=MISSOES[J.missao];
 var tempestade=ehMissaoTempestade(m), aguas=ehMissaoAguas(m);
 // vento/emocao: tempestade e aguas agitadas; fora disso, calma
 var ventoAlvo=(tempestade||aguas)&&ehLago(J.x,J.y)?1:0;
 J.vento+=(ventoAlvo-J.vento)*Math.min(1,dt*0.9);
 // Jesus entrou no lago (fora das missoes do barco): discipulos esperam
 // na margem — sobre as aguas, so Jesus (e Pedro, na missao dele).
 if(!ehLago(J.x,J.y)) J.margemDiscipulos={x:J.x,y:J.y};
 var baseFormacao=(ehLago(J.x,J.y)&&!tempestade&&!aguas&&J.margemDiscipulos)
  ?J.margemDiscipulos:J;
 J.discipulos.forEach(function(discipulo,i){
  var deveSeguir=ativos.indexOf(DISCIPULOS[i])>=0;
  if(!deveSeguir){ discipulo.ativo=false; discipulo.andando=false; return; }
  var lado=discipulo.ladoBase;
  var alvo, noBarco=false;
  discipulo.alturaExtra=0; discipulo.afundando=false; discipulo.comMedo=false;
  if(m&&m.final){
   var ang=i/12*Math.PI*2;
   alvo={x:m.alvo[0]+Math.cos(ang)*2.7,y:m.alvo[1]+Math.sin(ang)*2.7};
  }else if(tempestade){
   // todos no barco com Jesus, balancando na tempestade, com medo
   var angB=i/12*Math.PI*2;
   alvo={x:J.x+Math.cos(angB)*1.35,y:J.y+Math.sin(angB)*1.35};
   noBarco=true; discipulo.comMedo=J.vento>0.35;
  }else if(aguas&&i!==0){
   // os outros ficam no barco (no alvo), gritando de medo
   var angA=i/12*Math.PI*2;
   alvo={x:m.alvo[0]+Math.cos(angA)*1.35,y:m.alvo[1]+Math.sin(angA)*1.35};
   noBarco=true; discipulo.comMedo=true;
  }else if(aguas&&i===0){
   // Pedro: sai do barco, anda sobre as aguas, duvida e afunda
   var dJesus=distancia(J.x,J.y,m.alvo[0],m.alvo[1]);
   if(dJesus>20){
    alvo={x:m.alvo[0]-1.2,y:m.alvo[1]}; noBarco=true;
    J.pedroAgua='barco';
   }else if(dJesus>7.5){
    alvo={x:J.x+(m.alvo[0]-J.x)*0.45,y:J.y+(m.alvo[1]-J.y)*0.45};
    J.pedroAgua='andando';
   }else{
    alvo={x:J.x+(m.alvo[0]-J.x)*0.32,y:J.y+(m.alvo[1]-J.y)*0.32};
    J.pedroAgua='afundando';
    discipulo.afundando=true; discipulo.comMedo=true;
    discipulo.alturaExtra=-0.62+Math.sin(performance.now()/280)*0.08;
   }
  }else if(J.noTelhado){
   // espera embaixo, ao lado da casa
   alvo={x:J.noTelhado.x+ladoX*lado*2.2-frenteX*(1+discipulo.fileira*0.8),
         y:J.noTelhado.y+ladoY*lado*2.2-frenteY*(1+discipulo.fileira*0.8)};
   resolverColisaoCasas(alvo,0.6);
  }else{
   // BEM SOLTOS (David: "cada um andando separado melhor"): cada um
   // segue o rastro de Jesus a sua distancia, com desvio proprio —
   // sem fila, sem formacao, sem lugar fixo grudado.
   var tempoAgora=performance.now()/1000;
   alvo=alvoSoltoDiscipulo(discipulo,tempoAgora);
   if(baseFormacao!==J){
    // Jesus no lago: esperam espalhados na margem, sem entrar na agua
    var tentativasMargem=0;
    while(naAguaOuMargem(alvo.x,alvo.y,0.7)&&tentativasMargem<8){
     alvo.x+=(baseFormacao.x-alvo.x)*0.35+ladoX*0.6;
     alvo.y+=(baseFormacao.y-alvo.y)*0.35+ladoY*0.6;
     tentativasMargem++;
    }
    if(naAguaOuMargem(alvo.x,alvo.y,0.7)){ alvo.x=baseFormacao.x; alvo.y=baseFormacao.y; }
   }
  }
  discipulo.noBarco=noBarco;
  if(!discipulo.ativo){
   discipulo.x=alvo.x; discipulo.y=alvo.y; discipulo.ativo=true;
   resolverColisaoCasas(discipulo,0.42);
  }
  var d=distancia(discipulo.x,discipulo.y,alvo.x,alvo.y);
  if(d>38&&!noBarco){ // ficou longe demais: reaparece discreto atras
   discipulo.x=alvo.x; discipulo.y=alvo.y; d=0;
   resolverColisaoCasas(discipulo,0.42);
  }
  if(noBarco||(aguas&&i===0)){
   // no barco / sobre as aguas: acompanha a posicao sem andar no lago
   var k=Math.min(1,dt*(aguas&&i===0?1.6:5));
   discipulo.x+=(alvo.x-discipulo.x)*k;
   discipulo.y+=(alvo.y-discipulo.y)*k;
   discipulo.andando=aguas&&i===0&&J.pedroAgua==='andando';
   if(discipulo.andando) discipulo.passo+=dt*7;
   discipulo.direcao=Math.atan2(J.x-discipulo.x,J.y-discipulo.y);
   return;
  }
  // ritmo proprio: acompanha Jesus sem colar; longe acelera, perto
  // desacelera e se acomoda no lugar dele (sem travar colado)
  var velJesus=J.andando?(J.correr?VEL_CORRER:VEL_ANDAR):0;
  var velocidade=(d<0.55&&!J.andando)?0:Math.min(VEL_CORRER+4.5,
   Math.max(velJesus*discipulo.ritmo,Math.min(VEL_ANDAR+3.5,d*2.4)));
  if(velocidade<=0){ discipulo.andando=false; }
  else{
   var chegou=andarPara(discipulo,alvo,velocidade,dt);
   discipulo.andando=!chegou||J.andando; // sem piscar parado no meio do caminho
  }
  if(!discipulo.andando){
   var olharPara=(m&&m.final)?m.alvo:[J.x,J.y];
   discipulo.direcao=Math.atan2(olharPara[0]-discipulo.x,olharPara[1]-discipulo.y);
  }
 });
 // ninguem colado em ninguem: empurraozinho suave entre discipulos
 for(var a=0;a<J.discipulos.length;a++){
  var da=J.discipulos[a];
  if(!da.ativo||da.noBarco) continue;
  for(var b=a+1;b<J.discipulos.length;b++){
   var db=J.discipulos[b];
   if(!db.ativo||db.noBarco) continue;
   var dx=db.x-da.x, dy=db.y-da.y, dd=Math.hypot(dx,dy);
   if(dd>0.01&&dd<1.7){
    var empurra=(1.7-dd)*0.5;
    da.x-=dx/dd*empurra; da.y-=dy/dd*empurra;
    db.x+=dx/dd*empurra; db.y+=dy/dd*empurra;
   }
  }
  resolverColisaoCasas(da,0.42);
  if(baseFormacao!==J&&naAguaOuMargem(da.x,da.y,0.4)&&J.margemDiscipulos){
   da.x=J.margemDiscipulos.x; da.y=J.margemDiscipulos.y;
  }
 }
}
// Pergunta de discipulo andando: dispara em gameplay livre e seguro,
// ~30s depois de comecar a seguir (e de novo a cada ~45s). Errou:
// silencio — Jesus nao fala, sem ponto e sem punicao; a pergunta volta
// outro dia. Acertou: cutscene com a resposta verdadeira e +1 ponto.
function perguntaElegivel(){
 if(!J) return null;
 var seguindo=discipulosAtivos().map(function(d){ return d.nome; });
 for(var i=0;i<PERGUNTAS_DISCIPULOS.length;i++){
  var pergunta=PERGUNTAS_DISCIPULOS[i];
  if(seguindo.indexOf(pergunta.discipulo)<0) continue;
  if(J.perguntasRespondidas.indexOf(pergunta.discipulo)>=0) continue;
  if(J.perguntasTentadas[pergunta.discipulo]===J.diaJogo) continue;
  return pergunta;
 }
 return null;
}
function atualizarPerguntas(dt){
 if(!J||J.pausado||J.cutscene) return;
 J.tempoProximaPergunta-=dt;
 if(J.tempoProximaPergunta>0) return;
 var m=MISSOES[J.missao];
 var seguro=m.tipo!=='atravessar'&&!J.noTelhado&&
  !ehLago(J.x,J.y)&&!ehRio(J.x,J.y)&&
  J.lobos.every(function(lobo){
   return distancia(J.x,J.y,lobo.x,lobo.y)>16;
  });
 var pergunta=seguro?perguntaElegivel():null;
 if(!pergunta){ J.tempoProximaPergunta=10; return; }
 J.tempoProximaPergunta=45;
 mostrarPerguntaDiscipulo(pergunta);
}
function mostrarPerguntaDiscipulo(pergunta){
 J.pausado=true;
 hudEmCena(true);
 var opcoes=pergunta.opcoes.map(function(texto,i){
  return {texto:texto,certa:i===0};
 });
 // embaralha a ordem das respostas
 for(var i=opcoes.length-1;i>0;i--){
  var j=Math.floor(Math.random()*(i+1));
  var tmp=opcoes[i]; opcoes[i]=opcoes[j]; opcoes[j]=tmp;
 }
 mostrarPainel('<p class="jj-ano">💬 '+pergunta.discipulo+' pergunta</p>'
  +'<h3>'+pergunta.pergunta+'</h3>'
  +'<p class="jj-ref">O que Jesus respondeu? ('+pergunta.ref+')</p>',
  opcoes.map(function(opcao){
   return {texto:opcao.texto,classe:'jj-azul',fn:function(){
    responderPergunta(pergunta,opcao.certa);
   }};
  }));
}
function responderPergunta(pergunta,certa){
 if(!certa){
  // silencio: Jesus nao fala, sem cutscene, sem ponto, sem punicao.
  // A pergunta pode voltar outro dia.
  J.perguntasTentadas[pergunta.discipulo]=J.diaJogo;
  fecharPainelVoltar();
  return;
 }
 J.perguntasRespondidas.push(pergunta.discipulo);
 var p=progressoJesus();
 p.perguntas=J.perguntasRespondidas.slice();
 p.pontos=J.pontos+1; p.pontosV2=1; p.pontosV3=1;
 salvarProgressoJesus(p);
 mostrarCutscene(pergunta.discipulo+' pergunta',pergunta.ref,
  [[pergunta.discipulo,pergunta.pergunta],
   ['Jesus',pergunta.opcoes[0]],
   ['Narrador',pergunta.versiculo]],
  function(){
   ganharPontos(1,'💬');
   fecharPainelVoltar();
  },0,{cor:'#3a6b8a',outro:pergunta.discipulo});
 // sem audioBase: voz do aparelho
}
// Acampar: so ao entardecer/noite, em lugar seguro, 1x por noite.
function podeAcampar(){
 if(!J||J.pausado||J.cutscene||J.noTelhado||J.acampouNestaNoite) return false;
 var hora=horaVisualAtual();
 if(!(hora>=18||hora<5.5)) return false;
 var m=MISSOES[J.missao];
 if(m.tipo==='atravessar'||m.noite) return false; // nao atrapalha a missao
 if(ehLago(J.x,J.y)||ehRio(J.x,J.y)) return false;
 for(var i=0;i<J.lobos.length;i++)
  if(distancia(J.x,J.y,J.lobos[i].x,J.lobos[i].y)<14) return false;
 return true;
}
function acampar(){
 if(!podeAcampar()) return;
 J.acampouNestaNoite=true;
 J.acampamentoPos={x:J.x,y:J.y};
 if(T3&&T3.fogueira){
  T3.fogueira.visible=true;
  T3.fogueira.position.set(J.x,alturaChao(J.x,J.y),J.y);
 }
 var comDiscipulos=discipulosAtivos().length>0;
 mostrarCutscene('🏕️ Acampamento','Salmos 4:8',
  [['Narrador','A fogueira acendeu. '+(comDiscipulos
     ?'Jesus e os discípulos sentaram em volta, e a noite caiu em paz.'
     :'Jesus sentou junto à fogueira, e a noite caiu em paz.')],
   ['Jesus','Pai, em paz me deitarei e dormirei, porque só tu me fazes habitar em segurança.'],
   ['Narrador','E o amanhecer chegou, com as forças renovadas para o caminho.']],
  function(){
   J.horaJogo=6; // relogio salta para o amanhecer
   J.vidas=6;    // coracoes restaurados por completo
   flutuarTexto('☀️','jj-flutua-coracao');
   atualizarHud();
   fecharPainelVoltar();
  },0,{noite:true,acampamento:true});
}
function apanharFruta(indice){
 if(!J||J.pausado||J.cutscene) return;
 var estado=J.frutasEstado[indice];
 if(!estado||!estado.temFruta) return;
 estado.temFruta=false;
 estado.voltaEm=performance.now()+150000; // a fruta volta em 2,5 min
 sincronizarFrutiferas3D();
 mostrarCutscene('🍎 Jesus agradece ao Pai','Salmos 104:14-15',
  [['Jesus','Pai, obrigado pela fruta que a terra deu. Tu fazes crescer o alimento para o homem, e o fruto alegra o coração.'],
   ['Narrador','Jesus agradeceu, comeu a fruta e renovou as forças para o caminho.']],
  function(){
   if(J.vidas<6) J.vidas++;
   flutuarTexto('❤️','jj-flutua-coracao');
   atualizarHud();
   fecharPainelVoltar();
  },0,{comendo:true}); // sem audioBase: voz do aparelho (falarVoz)
}
function orar(){
 if(!J||J.pausado||J.cutscene) return;
 var agora=performance.now();
 if(agora-J.ultimaOracao<15000){
  mostrarCutscene('Jesus ora ao Pai','Lucas 5:16',
   [['Narrador','Ele, porém, retirava-se para os desertos, e ali orava.']],null,0,{oracao:true,audioBase:'oracao-cooldown'});
  return;
 }
 J.ultimaOracao=agora;
 var indiceOracao=Math.floor(Math.random()*ORACOES.length);
 var oracao=ORACOES[indiceOracao];
 var primeira=!J.oracoesFeitas[J.missao];
 J.oracoesFeitas[J.missao]=true;
 if(J.vidas<6){ J.vidas++; atualizarHud(); }
 var lugarDeOracao=ehMonte(J.x,J.y)||ehDeserto(J.x,J.y);
 mostrarCutscene('Jesus ora ao Pai',oracao.ref,
  [['Jesus',oracao.texto],['Narrador','E uma luz do céu desceu sobre ele, e o coração se encheu de paz.']],
  function(){ fecharPainelVoltar(); },
  0,{oracao:true,audioBase:'o'+(indiceOracao+1)});
}
function quadro(agora,sessao){
 if(!J||!J.rodando||sessao!==sessaoJesus) return;
 salvarSnapshotJesus(false); // throttle interno (5s no fraco, 2s no resto)
 var dtMs=J.ultimoQuadro?agora-J.ultimoQuadro:16;
 var dt=Math.min(0.05,(dtMs/1000)||0.016);
 J.ultimoQuadro=agora;
 vigiarFpsJesus(agora,dtMs);
 if(J.pronto3d&&!J.pausado&&!J.cutscene) atualizar(dt);
 /* Fluidez: pausado, a cena nao renderiza a cada quadro atras
    do painel (um quadro so ao pausar, pro fundo certo). */
 if(!J.pausado||J.cutscene||!J._renderPausado){
  if(J.pronto3d&&!J.cena) atualizarCena3D(dt);
  desenharOverlay2D();
  J._renderPausado=!!J.pausado&&!J.cutscene;
 }
 // botao de acao nao precisa de varredura + DOM a cada quadro
 if(agora-(J._acaoEm||0)>160){ J._acaoEm=agora; atualizarAcao(); }
 requestAnimationFrame(function(t){ quadro(t,sessao); });
}
// ===== Ovelhas perdidas livres pelo mapa =====
// De vez em quando uma ovelhinha aparece perto do caminho (as vezes duas,
// as vezes com um lobo rondando). Chegar perto e salvar vale pontos —
// o jogo nao anuncia nem explica, quem anda pelo mapa descobre.
function posicaoOvelhaLivre(pertoDe){
 for(var tent=0;tent<24;tent++){
  var ang=Math.random()*Math.PI*2;
  var dist=pertoDe?3.5+Math.random()*2:20+Math.random()*15;
  var base=pertoDe||J;
  var x=Math.max(5,Math.min(MUNDO.largura-5,base.x+Math.cos(ang)*dist));
  var y=Math.max(5,Math.min(MUNDO.altura-5,base.y+Math.sin(ang)*dist));
  if(naAguaOuMargem(x,y,1.4)) continue;
  var dentroDeCasa=false;
  for(var i=0;i<CASAS.length;i++)
   if(distanciaAteCasa(x,y,CASAS[i])<1.2){ dentroDeCasa=true; break; }
  if(!dentroDeCasa) return {x:x,y:y};
 }
 return null;
}
function gerarOvelhaLivre(forcarPar){
 if(!J||J.ovelhasLivres.length>=2) return null;
 if(MISSOES[J.missao].ovelha) return null; // nao durante a missao da ovelha
 var pos=posicaoOvelhaLivre(null);
 if(!pos) return null;
 var primeira={x:pos.x,y:pos.y,idade:0,fase:Math.random()*6};
 J.ovelhasLivres.push(primeira);
 // ocasionalmente vem uma segunda bem pertinho (e um lobo rondando)
 var par=forcarPar||Math.random()<0.35;
 if(par&&J.ovelhasLivres.length<2){
  var pos2=posicaoOvelhaLivre(primeira);
  if(pos2) J.ovelhasLivres.push({x:pos2.x,y:pos2.y,idade:0,fase:Math.random()*6});
 }
 if(Math.random()<0.45&&J.lobos.length<5&&
    !naAguaOuMargem(primeira.x+7,primeira.y+5,1)){
  J.lobos.push({x:primeira.x+7,y:primeira.y+5,vel:2.6,fase:0,livre:true,ovelhaRef:primeira});
 }
 sincronizarOvelhasLivres3D();
 return primeira;
}
function salvarOvelhaLivre(ov){
 var idx=J.ovelhasLivres.indexOf(ov);
 if(idx<0) return;
 J.ovelhasLivres.splice(idx,1);
 J.lobos=J.lobos.filter(function(l){ return l.ovelhaRef!==ov; });
 flutuarTexto('💛','jj-flutua-coracao');
 registrarResgateOvelha();
 if(!J.ovelhasLivres.length) J.tempoProximaOvelha=45+Math.random()*45;
 sincronizarOvelhasLivres3D();
 atualizarHud();
}
function atualizarOvelhasLivres(dt){
 // so em gameplay livre: atualizar() ja nao roda em cutscene/pause
 if(MISSOES[J.missao].ovelha) return;
 if(J.ovelhasLivres.length<2){
  J.tempoProximaOvelha-=dt;
  if(J.tempoProximaOvelha<=0){
   gerarOvelhaLivre(false);
   J.tempoProximaOvelha=45+Math.random()*45;
  }
 }
 for(var i=J.ovelhasLivres.length-1;i>=0;i--){
  var ov=J.ovelhasLivres[i];
  ov.idade+=dt; ov.fase+=dt;
  // some se ficar para tras demais; outra aparece mais adiante
  if(ov.idade>180||distancia(J.x,J.y,ov.x,ov.y)>85){
   J.ovelhasLivres.splice(i,1);
   J.lobos=J.lobos.filter(function(l){ return l.ovelhaRef!==ov; });
   sincronizarOvelhasLivres3D();
  }
 }
}
function atualizar(dt){
 var m=MISSOES[J.missao];
 J.tempoMissao+=dt;
 avancarRelogio(dt);
 atualizarNpcsAmbiente(dt);
 atualizarSoldados(dt);
 atualizarReligiosos(dt);
 atualizarDiscipulos(dt);
 atualizarPerguntas(dt);
 var frente=0, lado=0;
 if(J.teclas['arrowup']||J.teclas['w']) frente+=1;
 if(J.teclas['arrowdown']||J.teclas['s']) frente-=1;
 if(J.teclas['arrowleft']||J.teclas['a']) lado-=1;
 if(J.teclas['arrowright']||J.teclas['d']) lado+=1;
 if(J.joy.ativo){ frente+=-J.joy.y; lado+=J.joy.x; }
 var mag=Math.hypot(frente,lado);
 if(mag>1){ frente/=mag; lado/=mag; mag=1; }
 var vel=(J.correr?VEL_CORRER:VEL_ANDAR)*(J.ovelhaSegue?0.85:1)*(naAguaDoRio(J.x,J.y)&&!J.noTelhado?0.72:1); // correnteza segura um pouco
 if(mag>0.08){
  // frente = direcao da camera; lado = direita da camera (joystick nao gira)
  var vetor=vetorMovimento(J.yaw,frente,lado);
  var vx=vetor.x*vel*dt;
  var vy=vetor.y*vel*dt;
  if(J.noTelhado){
   J.x+=vx; J.y+=vy;
   prenderNoTelhado(J,J.noTelhado);
  }else moverComColisao(J,vx,vy,0.45);
  J.direcao=Math.atan2(vetor.x,vetor.y);
  J.passo+=dt*(J.correr?11:8);
  J.andando=true;
  if(lado>0.25) J.virado=1; else if(lado<-0.25) J.virado=-1;
 }else J.andando=false;
 // altura: subir/descer do telhado com animacao (no telhado fica preso
 // ao retangulo dele; so desce pelo botao Descer)
 J.altura+=(J.alturaAlvo-J.altura)*Math.min(1,dt*4);
 // lobos perseguem
 J.lobos.forEach(function(lobo){
  var d=distancia(lobo.x,lobo.y,J.x,J.y);
  if(d<26&&d>0.1&&!J.noTelhado){
   moverComColisao(lobo,(J.x-lobo.x)/d*lobo.vel*dt,(J.y-lobo.y)/d*lobo.vel*dt,0.4);
  }
  lobo.fase+=dt*7;
  if(d<1.7&&!J.noTelhado) machucar('Um lobo alcançou você!');
 });
 atualizarOvelhasLivres(dt);
 var agoraFruta=performance.now(), frutaVoltou=false;
 J.frutasEstado.forEach(function(estado){
  if(!estado.temFruta&&agoraFruta>=estado.voltaEm){ estado.temFruta=true; frutaVoltou=true; }
 });
 if(frutaVoltou) sincronizarFrutiferas3D();
 // atravessar o Jordao andando na agua, de uma margem a outra
 var centroRioAtual=centroRio(J.y);
 if(ehRio(J.x,J.y)){ J.dentroRio=true; }
 else{
  var ladoAgora=J.x<centroRioAtual?-1:1;
  // atravessar o Jordao nao pontua: so missao e extras do David
  J.dentroRio=false; J.ladoRio=ladoAgora;
 }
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
 J.vidas--; // cada golpe tira exatamente 1 coracao (de 6)
 J.perdeuCoracaoMissao=true;
 atualizarHud();
 if(J.vidas<=0&&!J.morto){
  J.morto=true;
  ganharPontos(-2);
  salvarPontosJesus();
  var m=MISSOES[J.missao];
  mostrarPainel('<h3>Você caiu no caminho</h3><p>'+motivo+'</p><p class="jj-ref">Mas o Bom Pastor não desiste: tente a missão de novo.</p>',
   [{texto:'Tentar de novo',classe:'jj-azul',fn:function(){ prepararMissao(J.missao,true); }}]);
 }
}


// ===== Musica da pasta de louvores dentro do jogo =====
// Botao no canto esquerdo de cima abre a pasta do jogador; a musica toca
// durante a gameplay (e no pause), com volume separado do volume das
// vozes. Na cutscene, a musica abaixa sozinha enquanto a fala toca.
var VOL=(function(){
 var padrao={musica:0.7,vozes:1};
 try{
  var salvo=JSON.parse(localStorage.getItem('rc_jogo_volumes')||'null');
  if(salvo){
   if(typeof salvo.musica==='number') padrao.musica=Math.max(0,Math.min(1,salvo.musica));
   if(typeof salvo.vozes==='number') padrao.vozes=Math.max(0,Math.min(1,salvo.vozes));
  }
 }catch(e){}
 return padrao;
})();
var MUS={aberto:false,atual:null,tipo:null,tocando:false,audioEl:null,
 ytPlayer:null,ytPronto:false,ytPendente:null,ducking:false,fila:[],indice:-1,
 tempoPendente:null,querTocando:true};
function salvarVolumes(){
 try{
  localStorage.setItem('rc_jogo_volumes',JSON.stringify(VOL));
  localStorage.setItem('rc_jogo_volumes_em',String(Date.now()));
 }catch(e){}
 // Volumes seguem a conta: o app sincroniza entre aparelhos.
 try{ if(typeof agendarSincronizacao==='function') agendarSincronizacao(); }catch(e){}
}
// A sincronização do app pode trazer volumes do outro aparelho.
function atualizarVolumesDoAparelho(){
 try{
  var salvo=JSON.parse(localStorage.getItem('rc_jogo_volumes')||'null');
  if(salvo){
   if(typeof salvo.musica==='number') VOL.musica=Math.max(0,Math.min(1,salvo.musica));
   if(typeof salvo.vozes==='number') VOL.vozes=Math.max(0,Math.min(1,salvo.vozes));
   aplicarVolumes();
  }
 }catch(e){}
}
function volumeMusicaEfetivo(){ return VOL.musica*(MUS.ducking?0.25:1); }
function aplicarVolumes(){
 var eff=volumeMusicaEfetivo();
 if(MUS.audioEl) MUS.audioEl.volume=eff;
 if(MUS.ytPlayer&&MUS.ytPronto&&MUS.ytPlayer.setVolume){
  try{ MUS.ytPlayer.setVolume(Math.round(eff*100)); }catch(e){}
 }
 if(audioFalaAtual) audioFalaAtual.volume=VOL.vozes;
 var sm=document.getElementById('jj-vol-musica');
 var sv=document.getElementById('jj-vol-vozes');
 if(sm) sm.value=String(Math.round(VOL.musica*100));
 if(sv) sv.value=String(Math.round(VOL.vozes*100));
}
function definirDucking(ligado){
 if(MUS.ducking===!!ligado) return;
 MUS.ducking=!!ligado;
 aplicarVolumes();
}
function chaveMusica(item){ return item?(item.videoId||item.audio||item.id||item.titulo):null; }
function registrarMidiaMusicaJogo(){
 if(!window.RC_MIDIA||!MUS.atual) return;
 var chave=MUS.atual.videoId?'louvor-youtube':'louvor-audio';
 window.RC_MIDIA.registrarPersonalizado(chave,{
  tipo:MUS.atual.videoId?'youtube':'audio',contexto:'Ministério de Jesus',
  titulo:MUS.atual.titulo||'Louvor',autor:MUS.atual.autor||'',
  videoId:MUS.atual.videoId||'',src:MUS.atual.audio||'',
  tempo:tempoAtualMusica(),tocando:!!MUS.tocando,
  dados:{daPasta:true,fila:(MUS.fila&&MUS.fila.length)?MUS.fila.slice():[MUS.atual],
   indice:MUS.indice>=0?MUS.indice:0,rotulo:'sua pasta'}
 },{
  play:function(){
   MUS.querTocando=true;
   if(MUS.tipo==='audio'&&MUS.audioEl){
    var promessa=MUS.audioEl.play(); MUS.tocando=true;
    if(promessa&&promessa.catch) promessa.catch(function(){});
   }else if(MUS.tipo==='youtube'){
    if(MUS.ytPlayer&&MUS.ytPronto&&MUS.ytPlayer.playVideo) MUS.ytPlayer.playVideo();
    else if(MUS.atual&&MUS.atual.videoId) tocarYoutube(MUS.atual.videoId);
    MUS.tocando=true;
   }
   atualizarPainelMusica();
  },
  pause:function(){
   if(MUS.tipo==='audio'&&MUS.audioEl) MUS.audioEl.pause();
   else if(MUS.tipo==='youtube'&&MUS.ytPlayer&&MUS.ytPlayer.pauseVideo)
    MUS.ytPlayer.pauseVideo();
   MUS.tocando=false; atualizarPainelMusica();
  },
  seek:function(tempo){
   tempo=Math.max(0,Number(tempo)||0);
   if(MUS.tipo==='audio'&&MUS.audioEl){
    try{ MUS.audioEl.currentTime=tempo; }catch(e){ MUS.tempoPendente=tempo; }
   }else if(MUS.tipo==='youtube'&&MUS.ytPlayer&&MUS.ytPronto&&MUS.ytPlayer.seekTo)
    MUS.ytPlayer.seekTo(tempo,true);
   else MUS.tempoPendente=tempo;
  },
  getTempo:function(){ return tempoAtualMusica(); },
  getDuracao:function(){
   try{
    if(MUS.tipo==='audio'&&MUS.audioEl&&isFinite(MUS.audioEl.duration))
     return MUS.audioEl.duration;
    if(MUS.tipo==='youtube'&&MUS.ytPlayer&&MUS.ytPlayer.getDuration)
     return MUS.ytPlayer.getDuration()||0;
   }catch(e){}
   return 0;
  },
  getTocando:function(){ return !!MUS.tocando; },
  estaNaTela:function(){ return !!document.getElementById('jogo-jesus-tela'); },
  recriar:function(){
   if(!MUS.atual) return false;
   tocarMusica(MUS.atual,MUS.fila,{tempo:tempoAtualMusica(),tocando:true});
   return true;
  }
 },{naoAplicarSalvo:true,
    aoAnterior:function(){ avancarMusica(-1); },
    aoProxima:function(){ avancarMusica(1); }});
 window.RC_MIDIA.ativar(chave,!!MUS.tocando);
 // O jogo assumiu a música: a suspensão do Louvor não bloqueia a
 // retomada exata dentro do próprio jogo.
 try{ window.RC_MIDIA.liberar('musica-pasta-jogo',false); }catch(e){}
}
function pararMusica(destruir){
 if(MUS.audioEl){
  try{ MUS.audioEl.pause(); MUS.audioEl.removeAttribute('src'); MUS.audioEl.load(); }catch(e){}
  MUS.audioEl=null;
 }
 if(MUS.ytPlayer){
  try{
   if(destruir&&MUS.ytPlayer.destroy) MUS.ytPlayer.destroy();
   else if(MUS.ytPlayer.stopVideo) MUS.ytPlayer.stopVideo();
  }catch(e){}
  if(destruir){ MUS.ytPlayer=null; MUS.ytPronto=false; MUS.ytPendente=null; }
 }
 MUS.tocando=false;
 if(destruir){ MUS.atual=null; MUS.tipo=null; MUS.aberto=false; MUS.fila=[]; MUS.indice=-1;
  MUS.tempoPendente=null; MUS.querTocando=true; }
 atualizarPainelMusica();
}
function carregarApiYoutube(cb){
 if(window.YT&&window.YT.Player){ cb(); return; }
 var anterior=window.onYouTubeIframeAPIReady;
 window.onYouTubeIframeAPIReady=function(){
  if(anterior) try{ anterior(); }catch(e){}
  cb();
 };
 if(!document.getElementById('jj-yt-api')){
  var sc=document.createElement('script');
  sc.id='jj-yt-api'; sc.src='https://www.youtube.com/iframe_api';
  document.head.appendChild(sc);
 }
}
function tocarYoutube(videoId){
 var wrap=document.getElementById('jj-yt-wrap');
 if(wrap) wrap.style.display='block';
 // Posicao adotada da aba Louvor (tempoPendente) entra como
 // startSeconds; se estava pausada la, cueVideoById deixa pausada no
 // ponto certo em vez de tocar sozinha.
 function carregarNoPlayer(player,alvo){
  var tempo=MUS.tempoPendente||0;
  MUS.tempoPendente=null;
  var pedido=tempo>0?{videoId:alvo,startSeconds:tempo}:alvo;
  if(MUS.querTocando) player.loadVideoById(pedido);
  else if(player.cueVideoById) player.cueVideoById(pedido);
  else{ player.loadVideoById(pedido); if(player.pauseVideo) player.pauseVideo(); }
 }
 function usarPlayer(){
  if(!MUS.atual||MUS.atual.videoId!==videoId) return; // trocou de musica no caminho
  if(MUS.ytPlayer&&MUS.ytPronto){
   try{ carregarNoPlayer(MUS.ytPlayer,videoId); aplicarVolumes(); }catch(e){}
   return;
  }
  MUS.ytPendente=videoId;
 }
 if(MUS.ytPlayer){ usarPlayer(); return; }
 carregarApiYoutube(function(){
  if(!document.getElementById('jj-yt')) return;
  MUS.ytPlayer=new window.YT.Player('jj-yt',{
   width:'100%',height:'120',videoId:videoId,
   playerVars:{autoplay:1,playsinline:1,rel:0,modestbranding:1},
   events:{
    onReady:function(ev){
     MUS.ytPronto=true;
     try{ if(ev.target.setPlaybackQuality) ev.target.setPlaybackQuality('small'); }catch(e){}
     aplicarVolumes();
     var alvo=MUS.ytPendente||videoId; MUS.ytPendente=null;
     try{
      if(alvo!==videoId) carregarNoPlayer(ev.target,alvo);
      else{
       // player nasceu com este video (autoplay): acerta a posicao e
       // o play/pause adotados
       var tempo=MUS.tempoPendente||0;
       MUS.tempoPendente=null;
       if(tempo>0&&ev.target.seekTo) ev.target.seekTo(tempo,true);
       if(MUS.querTocando) ev.target.playVideo();
       else if(ev.target.pauseVideo) ev.target.pauseVideo();
      }
     }catch(e){}
    },
    onStateChange:function(ev){
     // 1 = tocando, 2 = pausado, 0 = terminou -> proxima da pasta
     if(ev.data===0){ // louvor ate o fim: +1 ponto (se ouviu)
      try{ if(typeof concluirLouvorPontos==='function'&&ev.target.getDuration)
       concluirLouvorPontos(ev.target.getDuration()||0); }catch(e){}
      avancarMusica(1); return; }
     MUS.tocando=(ev.data===1);
     if(ev.data===1||ev.data===2) registrarMidiaMusicaJogo();
     atualizarPainelMusica();
    },
    onError:function(){ avancarMusica(1); } // video falhou: pula sem travar
   }
  });
 });
}
function avancarMusica(passo){
 var alvo=MUS.indice+passo;
 if(alvo<0) return;
 if(alvo>=MUS.fila.length){
  // Fim da pasta: para, sem loop.
  MUS.tocando=false;
  atualizarPainelMusica();
  return;
 }
 tocarMusica(MUS.fila[alvo],MUS.fila);
}
// opcoes (adocao da aba Louvor): {tempo:<segundos>,tocando:<bool>} —
// mesma faixa/fila, na mesma posicao, tocando so se estava tocando.
function tocarMusica(item,fila,opcoes){
 if(!item) return;
 if(fila&&fila.length){
  MUS.fila=fila.slice();
  MUS.indice=MUS.fila.findIndex(function(x){ return chaveMusica(x)===chaveMusica(item); });
  if(MUS.indice<0){ MUS.fila=[item]; MUS.indice=0; }
 }
 // tocar de novo na mesma musica pausa/continua (adocao nao: recarrega
 // no ponto adotado)
 if(!opcoes&&MUS.atual&&chaveMusica(MUS.atual)===chaveMusica(item)&&(MUS.audioEl||MUS.ytPlayer)){
  alternarPlayPauseMusica();
  return;
 }
 pararMusica(false);
 MUS.atual=item;
 var tempo=opcoes?Number(opcoes.tempo):0;
 MUS.tempoPendente=(isFinite(tempo)&&tempo>0)?tempo:null;
 MUS.querTocando=opcoes?!!opcoes.tocando:true;
 if(item.videoId){
  MUS.tipo='youtube';
  MUS.tocando=MUS.querTocando; // ate o player dizer o contrario
  tocarYoutube(item.videoId);
 }else if(item.audio){
  MUS.tipo='audio';
  var wrap=document.getElementById('jj-yt-wrap');
  if(wrap) wrap.style.display='none';
  var audio=new Audio(item.audio);
  audio.preload='auto';
  audio.volume=volumeMusicaEfetivo();
  MUS.audioEl=audio;
  audio.addEventListener('ended',function(){
   if(MUS.audioEl===audio){
    try{ if(typeof concluirLouvorPontos==='function')
     concluirLouvorPontos(audio.duration||0); }catch(e){}
    avancarMusica(1);
   }
  });
  audio.addEventListener('error',function(){
   if(MUS.audioEl===audio) avancarMusica(1); // falhou: pula para a proxima
  });
  if(MUS.tempoPendente){
   var tempoAlvo=MUS.tempoPendente;
   MUS.tempoPendente=null;
   var aplicarTempo=function(){
    if(MUS.audioEl!==audio) return;
    try{
     var destino=tempoAlvo;
     if(isFinite(audio.duration)&&audio.duration>0)
      destino=Math.min(destino,Math.max(0,audio.duration-0.25));
     audio.currentTime=destino;
    }catch(e){}
   };
   audio.addEventListener('loadedmetadata',aplicarTempo);
   aplicarTempo(); // alguns aparelhos ja aceitam o seek antes
  }
  audio.addEventListener('play',function(){
   if(MUS.audioEl===audio){ MUS.tocando=true; registrarMidiaMusicaJogo(); }
  });
  audio.addEventListener('pause',function(){
   if(MUS.audioEl===audio&&document.visibilityState==='visible'){
    MUS.tocando=false; registrarMidiaMusicaJogo();
   }
  });
  if(MUS.querTocando){
   var promessa=audio.play();
   MUS.tocando=true;
   if(promessa&&promessa.catch) promessa.catch(function(){
    if(MUS.audioEl===audio){ MUS.tocando=false; atualizarPainelMusica(); }
   });
  }else MUS.tocando=false; // adotada pausada, no ponto certo
 }
 registrarMidiaMusicaJogo();
 atualizarPainelMusica();
}
function alternarPlayPauseMusica(){
 if(!MUS.atual) return;
 if(MUS.tipo==='audio'&&MUS.audioEl){
  if(MUS.tocando){ MUS.audioEl.pause(); MUS.tocando=false; }
  else{
   var audioAtual=MUS.audioEl;
   var promessa=audioAtual.play(); MUS.tocando=true;
   if(promessa&&promessa.catch) promessa.catch(function(){
    if(MUS.audioEl===audioAtual){
     MUS.tocando=false; MUS.querTocando=false; atualizarPainelMusica();
    }
   });
  }
 }else if(MUS.tipo==='youtube'&&MUS.ytPlayer&&MUS.ytPronto){
  try{
   if(MUS.tocando){ MUS.ytPlayer.pauseVideo(); MUS.tocando=false; }
   else{ MUS.ytPlayer.playVideo(); MUS.tocando=true; }
  }catch(e){}
 }else if(MUS.tipo==='youtube'&&MUS.atual.videoId){
  MUS.querTocando=!MUS.tocando;
  tocarYoutube(MUS.atual.videoId); // player ainda carregando: tenta de novo no gesto
  MUS.tocando=MUS.querTocando;
 }
 MUS.querTocando=MUS.tocando;
 registrarMidiaMusicaJogo();
 atualizarPainelMusica();
}
// ===== Musica da pasta continua entre o jogo e a aba Louvor =====
// Ao sair, entrega fila/indice/tocando/tempo para o app continuar na
// aba Louvor; ao abrir, adota o que tocava la e pausa la (sem dobrar).
// As tres funcoes do app sao opcionais: sem elas, comportamento antigo.
function tempoAtualMusica(){
 try{
  if(MUS.tipo==='audio'&&MUS.audioEl&&isFinite(MUS.audioEl.currentTime))
   return Math.max(0,MUS.audioEl.currentTime);
  if(MUS.tipo==='youtube'&&MUS.ytPlayer&&MUS.ytPlayer.getCurrentTime){
   var t=Number(MUS.ytPlayer.getCurrentTime());
   if(isFinite(t)) return Math.max(0,t);
  }
 }catch(e){}
 return MUS.tempoPendente||0;
}
function entregarMusicaParaLouvor(){
 if(!MUS.atual) return false;
 if(typeof window.continuarMusicaPastaNoLouvor!=='function') return false;
 try{
  window.continuarMusicaPastaNoLouvor({
   fila:(MUS.fila&&MUS.fila.length)?MUS.fila.slice():[MUS.atual],
   indice:MUS.indice>=0?MUS.indice:0,
   tocando:!!MUS.tocando,
   tempo:tempoAtualMusica()
  });
  return true;
 }catch(e){ return false; }
}
function adotarMusicaDoLouvor(){
 if(typeof window.estadoMusicaPastaLouvor!=='function') return false;
 var estado=null;
 try{ estado=window.estadoMusicaPastaLouvor(); }catch(e){ return false; }
 if(!estado||!Array.isArray(estado.fila)||!estado.fila.length) return false;
 var indice=Math.round(numeroSnapshot(estado.indice,0,0,estado.fila.length-1));
 var item=estado.fila[indice];
 if(!item||!(item.videoId||item.audio)) return false;
 var tempo=Number(estado.tempo);
 if(!isFinite(tempo)||tempo<0) tempo=0;
 try{
  if(typeof window.pausarMusicaPastaLouvor==='function')
   window.pausarMusicaPastaLouvor();
 }catch(e){}
 tocarMusica(item,estado.fila,{tempo:tempo,tocando:!!estado.tocando});
 // tocarMusica procura o item na fila pela chave; garante o indice
 // adotado mesmo com faixas repetidas na pasta
 MUS.indice=indice;
 atualizarPainelMusica();
 return true;
}
function atualizarPainelMusica(){
 var titulo=document.getElementById('jj-musica-titulo');
 if(titulo) titulo.textContent=MUS.atual?
  ((MUS.tocando?'🎶 ':'⏸ ')+MUS.atual.titulo):'Nenhuma música tocando';
 var btn=document.getElementById('jj-musica-playpause');
 if(btn) btn.textContent=MUS.tocando?'⏸':'▶';
 var posicao=document.getElementById('jj-musica-posicao');
 if(posicao) posicao.textContent=(MUS.atual&&MUS.indice>=0&&MUS.fila.length)
  ? 'Tocando '+(MUS.indice+1)+' de '+MUS.fila.length+' da sua pasta, em sequência' : '';
 var btnAnt=document.getElementById('jj-musica-anterior');
 var btnProx=document.getElementById('jj-musica-proxima');
 if(btnAnt) btnAnt.disabled=MUS.indice<=0;
 if(btnProx) btnProx.disabled=MUS.indice<0||MUS.indice>=MUS.fila.length-1;
 var lista=document.getElementById('jj-musica-lista');
 if(!lista) return;
 lista.innerHTML='';
 var itens=[];
 try{ if(typeof minhaPastaLouvores==='function') itens=minhaPastaLouvores()||[]; }catch(e){}
 if(!itens.length){
  var vazio=el('p','jj-musica-vazia',
   'Sua pasta está vazia. Na aba Louvor, toque em "📁 Guardar" num louvor e ele aparece aqui para ouvir jogando. 🙏');
  lista.appendChild(vazio);
  return;
 }
 itens.forEach(function(item){
  var tocandoEsta=MUS.atual&&chaveMusica(MUS.atual)===chaveMusica(item);
  var linha=el('button','jj-musica-item'+(tocandoEsta?' tocando':''));
  linha.type='button';
  var nome=el('span','jj-musica-nome',(tocandoEsta?(MUS.tocando?'🎶 ':'⏸ '):'▶ ')+item.titulo);
  linha.appendChild(nome);
  if(item.autor) linha.appendChild(el('span','jj-musica-autor',item.autor));
  linha.onclick=function(e){ e.stopPropagation(); tocarMusica(item,itens); };
  lista.appendChild(linha);
 });
}
function alternarPainelMusica(forcar){
 var painel=document.getElementById('jj-musica-painel');
 if(!painel) return;
 MUS.aberto=(forcar!==undefined)?!!forcar:!MUS.aberto;
 painel.style.display=MUS.aberto?'block':'none';
 if(MUS.aberto){
  atualizarPainelMusica();
  aplicarVolumes();
  try{
   if(typeof carregarPastaNuvem==='function'){
    var promessa=carregarPastaNuvem();
    if(promessa&&promessa.then) promessa.then(function(){ atualizarPainelMusica(); });
   }
  }catch(e){}
 }
}
function ligarMusica(){
 var btn=document.getElementById('jj-musica-btn');
 var painel=document.getElementById('jj-musica-painel');
 if(!btn||!painel) return;
 // toques no painel/botao nunca viram joystick nem camera
 ['pointerdown','pointermove','pointerup','touchstart','touchmove','click'].forEach(function(ev){
  painel.addEventListener(ev,function(e){ e.stopPropagation(); });
  btn.addEventListener(ev,function(e){ e.stopPropagation(); });
 });
 btn.onclick=function(e){ e.stopPropagation(); alternarPainelMusica(); };
 var fechar=document.getElementById('jj-musica-fechar');
 if(fechar) fechar.onclick=function(e){ e.stopPropagation(); alternarPainelMusica(false); };
 var playPause=document.getElementById('jj-musica-playpause');
 if(playPause) playPause.onclick=function(e){ e.stopPropagation(); alternarPlayPauseMusica(); };
 var btnAnterior=document.getElementById('jj-musica-anterior');
 if(btnAnterior) btnAnterior.onclick=function(e){ e.stopPropagation(); avancarMusica(-1); };
 var btnProxima=document.getElementById('jj-musica-proxima');
 if(btnProxima) btnProxima.onclick=function(e){ e.stopPropagation(); avancarMusica(1); };
 var sm=document.getElementById('jj-vol-musica');
 if(sm) sm.addEventListener('input',function(){
  VOL.musica=Math.max(0,Math.min(1,Number(sm.value)/100));
  salvarVolumes(); aplicarVolumes();
 });
 var sv=document.getElementById('jj-vol-vozes');
 if(sv) sv.addEventListener('input',function(){
  VOL.vozes=Math.max(0,Math.min(1,Number(sv.value)/100));
  salvarVolumes(); aplicarVolumes();
 });
 aplicarVolumes();
 atualizarPainelMusica();
}

// ===== Voz das cutscenes: UMA fonte por fala, nunca repete =====
// Cada fala ganha um numero de geracao. So a geracao atual pode tocar;
// MP3 que ja comecou a tocar nunca cai para o TTS (era isso que fazia a
// voz repetir: o play() rejeitava/erro tardio e o TTS falava a mesma
// linha por cima do MP3). Avancar/fechar invalida a geracao e para tudo.
var geracaoVoz=0, audioFalaAtual=null, ttsAtual=null, ttsTimer=null;
function pararAudioFala(){
 if(audioFalaAtual){
  var antigo=audioFalaAtual;
  audioFalaAtual=null;
  antigo._descartado=true; // erro tardio do load() nao vira TTS
  if(antigo._vigia){ clearInterval(antigo._vigia); antigo._vigia=null; }
  if(antigo._esperaCarga){ clearTimeout(antigo._esperaCarga); antigo._esperaCarga=null; }
  try{ antigo.pause(); antigo.removeAttribute('src'); antigo.load(); }catch(e){}
 }
}
function pararVoz(){
 geracaoVoz++; // invalida qualquer fala pendente (MP3 carregando ou TTS)
 definirDucking(false);
 pararAudioFala();
 ttsAtual=null;
 if(ttsTimer){ clearTimeout(ttsTimer); ttsTimer=null; }
 try{ if('speechSynthesis' in window) window.speechSynthesis.cancel(); }catch(e){}
}
// Parte a fala em pedacos curtos para o TTS: o Chrome corta
// utterance longa no meio (~15s) e as vezes nem dispara onend,
// deixando a musica abaixada para sempre. Pedaco a pedaco, cada um
// com vigia de tempo, a fala inteira sai e o ducking sempre volta.
function pedacosFala(texto){
 var frases=String(texto).match(/[^.!?;:]+[.!?;:]*/g)||[String(texto)];
 var pedacos=[],atual='';
 frases.forEach(function(frase){
  frase=frase.trim(); if(!frase) return;
  while(frase.length>120){
   var corte=frase.lastIndexOf(' ',120);
   if(corte<40) corte=120;
   if(atual){ pedacos.push(atual); atual=''; }
   pedacos.push(frase.slice(0,corte).trim());
   frase=frase.slice(corte).trim();
  }
  if(atual&&(atual+' '+frase).length>120){ pedacos.push(atual); atual=frase; }
  else atual=atual?atual+' '+frase:frase;
 });
 if(atual) pedacos.push(atual);
 return pedacos.length?pedacos:[String(texto)];
}
function falarVoz(texto,quem,geracao,jaEsperouVozes){
 try{
  if(!('speechSynthesis' in window)||VOL.vozes<=0) return;
  if(geracao!==undefined&&geracao!==geracaoVoz) return;
  var synth=window.speechSynthesis;
  // Na primeira fala a lista de vozes pode vir vazia: sem esperar, o
  // aparelho le portugues com voz de outra lingua (ou nao le).
  if(!jaEsperouVozes&&synth.getVoices&&!synth.getVoices().length
   &&synth.addEventListener){
   var retomou=false;
   var retomar=function(){
    if(retomou) return; retomou=true;
    try{ synth.removeEventListener('voiceschanged',retomar); }catch(e){}
    falarVoz(texto,quem,geracao,true);
   };
   synth.addEventListener('voiceschanged',retomar);
   setTimeout(retomar,700);
   return;
  }
  synth.cancel();
  var pedacos=pedacosFala(texto),indicePedaco=0;
  definirDucking(true);
  function proximoPedaco(){
   if(geracao!==undefined&&geracao!==geracaoVoz) return;
   if(indicePedaco>=pedacos.length){
    ttsAtual=null; definirDucking(false); return;
   }
   var u=new SpeechSynthesisUtterance(pedacos[indicePedaco++]);
   u.lang='pt-BR';
   u.volume=VOL.vozes;
   u._geracao=geracao;
   var ehJesus=quem==='Jesus';
   u.rate=ehJesus?0.88:0.95;
   u.pitch=ehJesus?0.72:(quem==='Narrador'?0.85:0.92);
   var vozes=synth.getVoices().filter(function(v){ return /^pt/i.test(v.lang); });
   var nomesHomem=/daniel|ricardo|felipe|ant[oô]nio|jo[aã]o|pedro|carlos|paulo|male|homem/i;
   var escolhida=null;
   for(var i=0;i<vozes.length;i++){ if(nomesHomem.test(vozes[i].name)){ escolhida=vozes[i]; break; } }
   if(!escolhida&&vozes.length) escolhida=vozes[0];
   if(escolhida) u.voice=escolhida;
   ttsAtual=u;
   var avancou=false;
   function avancar(){
    if(avancou) return; avancou=true;
    if(ttsTimer){ clearTimeout(ttsTimer); ttsTimer=null; }
    if(ttsAtual===u) proximoPedaco();
   }
   u.onend=avancar;
   u.onerror=function(evento){
    // cancelamento nosso (avancar/fechar): quem parou ja cuidou do resto
    if(evento&&(evento.error==='canceled'||evento.error==='interrupted')){
     if(ttsTimer){ clearTimeout(ttsTimer); ttsTimer=null; }
     return;
    }
    avancar(); // erro num pedaco nao mata o resto da fala
   };
   // vigia: se o onend nunca vier, a fila anda mesmo assim
   ttsTimer=setTimeout(avancar,
    Math.max(4000,u.text.length/(10*u.rate)*1000+4000));
   synth.speak(u);
  }
  proximoPedaco();
 }catch(e){ definirDucking(false); }
}
function nomeArquivoVoz(base,indice){
 if(!base) return null;
 if(base.indexOf('oracao-')===0) return base;
 if(/^o[1-5]$/.test(base)&&indice===1) return 'oracao-narrador';
 return base+'-'+(indice+1);
}
// As vozes gravadas viajam em vozes-N.js (base64), carregadas so ao
// abrir o jogo, porque a publicacao no GitHub aceita apenas texto.
var vozesCarregando={}, urlsVoz={}, arquivosVozOk={};
// Cada vozes-N.js tem ~850 KB de base64: baixar/interpretar os 7 de
// uma vez (~6 MB) junto da montagem do mundo derrubava o A12. Agora
// so entra o arquivo da fala atual, e o anterior sai da memoria.
function arquivoDaVoz(chave){
 var m=/^m(\d+)-/.exec(chave||'');
 if(m){ var n=Number(m[1]);
  if(n<=7) return 1; if(n<=12) return 2; if(n<=18) return 3;
  if(n<=23) return 4; if(n<=28) return 5; return 6; }
 if(/^o[1-4]-/.test(chave||'')) return 6;
 return 7; // o5, oracoes e sermoes s1-s5
}
function liberarVozesDe(outroArquivo){
 if(!window.VOZES_JOGO) return;
 Object.keys(window.VOZES_JOGO).forEach(function(k){
  if(arquivoDaVoz(k)!==outroArquivo) delete window.VOZES_JOGO[k];
 });
 Object.keys(urlsVoz).forEach(function(k){
  if(arquivoDaVoz(k)!==outroArquivo){
   try{ URL.revokeObjectURL(urlsVoz[k]); }catch(e){}
   delete urlsVoz[k];
  }
 });
 Object.keys(arquivosVozOk).forEach(function(n){
  if(Number(n)!==outroArquivo) delete arquivosVozOk[n];
 });
}
function carregarVozes(chave){
 var arquivo=arquivoDaVoz(chave);
 if(arquivosVozOk[arquivo]) return Promise.resolve(true);
 if(vozesCarregando[arquivo]) return vozesCarregando[arquivo];
 liberarVozesDe(arquivo);
 vozesCarregando[arquivo]=new Promise(function(resolve){
  var sc=document.createElement('script');
  sc.src='vozes-'+arquivo+'.js';
  sc.onload=function(){ arquivosVozOk[arquivo]=true; resolve(true); };
  sc.onerror=function(){ resolve(false); };
  document.head.appendChild(sc);
 }).then(function(ok){
  delete vozesCarregando[arquivo];
  return ok&&!!window.VOZES_JOGO;
 });
 return vozesCarregando[arquivo];
}
function urlVoz(chave){
 if(urlsVoz[chave]) return urlsVoz[chave];
 var b64=window.VOZES_JOGO&&window.VOZES_JOGO[chave];
 if(!b64) return null;
 try{
  var bin=atob(b64), bytes=new Uint8Array(bin.length);
  for(var i=0;i<bin.length;i++) bytes[i]=bin.charCodeAt(i);
  urlsVoz[chave]=URL.createObjectURL(new Blob([bytes],{type:'audio/mpeg'}));
  return urlsVoz[chave];
 }catch(e){ return null; }
}
// Toca o MP3 gravado da fala; so cai para a voz do aparelho se o MP3
// NUNCA comecou a tocar. Exatamente uma fonte por linha.
function narradorLigado(){
 try{ return localStorage.getItem('rc_narrador_jogos')!=='0'; }
 catch(e){ return true; }
}
function tocarFala(base,indice,texto,quem,total){
 pararVoz(); // para a fala anterior (MP3 e TTS) e invalida pendencias
 if(!narradorLigado()) return; // narrador desligado: texto continua na faixa
 if(VOL.vozes<=0) return; // vozes no mudo: nem toca, nem abaixa a musica
 var geracao=geracaoVoz;
 var chave=nomeArquivoVoz(base,indice);
 if(!chave||typeof Audio==='undefined'){ falarVoz(texto,quem,geracao); return; }
 var audio=new Audio();
 audio._chaveVoz=chave;
 audio.preload='auto';
 audio.loop=false;
 audio.volume=VOL.vozes;
 var comecou=false, caiu=false;
 function limparVigias(){
  if(audio._vigia){ clearInterval(audio._vigia); audio._vigia=null; }
  if(audio._esperaCarga){ clearTimeout(audio._esperaCarga); audio._esperaCarga=null; }
 }
 function reserva(){
  // TTS so se o MP3 nunca tocou, a fala ainda e a atual e nao foi
  // descartada — senao a linha repetiria por cima do MP3.
  if(caiu||comecou||audio._descartado) return;
  if(geracao!==geracaoVoz||audioFalaAtual!==audio) return;
  caiu=true; audioFalaAtual=null; limparVigias();
  falarVoz(texto,quem,geracao);
 }
 // Se os vozes-N.js demorarem demais (rede lenta na 1a cutscene), a
 // fala nao fica muda esperando: cai para a voz do aparelho. O MP3
 // que chegar depois e ignorado pela geracao/reserva.
 audio._esperaCarga=setTimeout(function(){ if(!comecou) reserva(); },10000);
 audio.addEventListener('playing',function(){
  comecou=true;
  if(audio._esperaCarga){ clearTimeout(audio._esperaCarga); audio._esperaCarga=null; }
  if(audio._vigia) return;
  // Vigia de travamento: MP3 que para no meio (rede/decodificacao)
  // nao deixa a musica abaixada para sempre nem repete no TTS o que
  // ja foi ouvido: tenta retomar 1x e depois solta o ducking.
  var ultimoTempo=-1,paradoMs=0,tentouRetomar=false;
  audio._vigia=setInterval(function(){
   if(audioFalaAtual!==audio||audio._descartado){ limparVigias(); return; }
   if(audio.currentTime!==ultimoTempo){
    ultimoTempo=audio.currentTime; paradoMs=0; return;
   }
   paradoMs+=1000;
   if(paradoMs<7000) return;
   if(!tentouRetomar){
    tentouRetomar=true; paradoMs=0;
    var promessa=audio.play();
    if(promessa&&promessa.catch) promessa.catch(function(){});
   }else{
    limparVigias(); audioFalaAtual=null; definirDucking(false);
   }
  },1000);
 });
 audio.addEventListener('ended',function(){
  limparVigias();
  if(audioFalaAtual===audio){ audioFalaAtual=null; definirDucking(false); }
 });
 audio.addEventListener('error',reserva);
 audioFalaAtual=audio;
 definirDucking(true);
 carregarVozes(chave).then(function(ok){
  if(geracao!==geracaoVoz||audioFalaAtual!==audio||audio._descartado) return;
  var url=ok?urlVoz(chave):null;
  if(!url){ reserva(); return; }
  audio.src=url;
  var promessa=audio.play();
  if(promessa&&promessa.catch) promessa.catch(function(){
   // rejeicao depois de comecar a tocar nao e falha: nao repete no TTS
   if(!comecou&&audio.paused) reserva();
  });
 });
}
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
 var mostrarNome=!!(J&&J.mostrarNomeAoFechar);
 if(J){ J.pausado=false; J.cutscene=false; J.cena=null; J.mostrarNomeAoFechar=false;
  J.aguardandoPauseRestaurado=false; } // continuou: o 3D nao pausa de novo
 hudEmCena(false); // HUD volta; nome da missao so reaparece se for abertura
 pararVoz();
 if(mostrarNome) mostrarNomeMissao(5000);
}
function mostrarAberturaMissao(){
 var m=MISSOES[J.missao];
 J.cutscene=true;
 J.mostrarNomeAoFechar=true;
 mostrarPainel('<h3>'+m.titulo+'</h3><p>'+m.objetivo+'</p><p class="jj-ref">Está escrito em '+m.ref+'</p>',
  [{texto:'Continuar',classe:'jj-azul',fn:function(){ fecharPainelVoltar(); }}]);
}
// Cutscene limpa de cinema (pedido do David): durante a cena some TODO
// o HUD — coracoes, pontos, nome/objetivo da missao, relogio, botao da
// pasta, joystick, Orar/Correr/contextual/pausa e o balao bee. O
// overlay ja nao desenha em cena (desenharOverlay2D). So ficam a cena,
// o balao de fala discreto e o Continuar pequeno no canto. Ao fechar,
// a classe sai e o HUD volta exatamente como estava.
function hudEmCena(ligado){
 var tela=document.getElementById('jogo-jesus-tela');
 if(tela&&tela.classList) tela.classList.toggle('jj-em-cena',!!ligado);
 if(ligado) esconderNomeMissao(); // em cena some tudo e nao volta preso
}
function mostrarCutscene(titulo,ref,falas,aoTerminar,pontosBonus,opcoes){
 opcoes=opcoes||{};
 J.cutscene=true;
 hudEmCena(true);
 // a pasta de louvores sai da frente da cena (a musica continua tocando)
 if(typeof alternarPainelMusica==='function') alternarPainelMusica(false);
 var m=MISSOES[J.missao];
 var outro=null;
 falas.forEach(function(f){ if(!outro&&f[0]!=='Jesus'&&f[0]!=='Narrador') outro=f[0]; });
 J.cena={titulo:titulo,ref:ref,falas:falas,indice:0,inicio:performance.now(),
  falaInicio:performance.now(),outro:outro||(m?m.npc:null)||'Discípulo',
  cor:opcoes.cor||(m&&m.cor)||'#7a5a2e',multidao:!!opcoes.multidao,oracao:!!opcoes.oracao,comendo:!!opcoes.comendo,
  acampamento:!!opcoes.acampamento,
  noite:opcoes.noite!==undefined?!!opcoes.noite:!!((m&&m.noite)||ehNoiteJogo(J.horaJogo))};
 var indice=0, linhaTocada=-1, avancando=false;
 function mostrarFala(){
  if(linhaTocada===indice) return; // re-render nao repete a voz
  linhaTocada=indice;
  var fala=falas[indice];
  J.cena.indice=indice; J.cena.falaInicio=performance.now();
  J.cena.textoRevelado=true; // fala inteira ja visivel na faixa do topo
  tocarFala(opcoes.audioBase,indice,fala[1],fala[0],falas.length);
  var painel=document.getElementById('jj-painel'); if(!painel) return;
  painel.innerHTML='';
  painel.className='jj-painel jj-painel-cena';
  // Faixa discreta no TOPO (pedido do David): texto pequeno em cima,
  // tela limpa para ver a cena/Jesus; fala longa rola dentro da faixa.
  // Cutscene limpa (David): so texto biblico + referencia + Continuar.
  var caixa=el('div','jj-legenda');
  var textoFala=el('div','jj-legenda-fala');
  textoFala.appendChild(el('b','jj-legenda-quem',fala[0]+': '));
  textoFala.appendChild(document.createTextNode(fala[1]+' '));
  textoFala.appendChild(el('span','jj-legenda-conta','— '+ref));
  caixa.appendChild(textoFala);
  var linha=el('div','jj-linha-botoes');
  var btn=el('button','jj-azul jj-btn-cena','Continuar');
  btn.type='button';
  btn.onclick=function(){
   if(avancando||btn.disabled) return; // toque duplo nao pula/repete
   btn.disabled=true; avancando=true;
   setTimeout(function(){ avancando=false; },120);
   pararVoz();
   indice++;
   if(indice<falas.length) mostrarFala();
   else{
    pararVoz(); J.cena=null;
    painel.className='jj-painel';
    if(pontosBonus) ganharPontos(pontosBonus);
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
 if(m.itens){ J.itemEntregue=true; sincronizarCarga3D(); }
 var valorCategoria=VALOR_CATEGORIA[m.categoria]||0;
 // 1 tarefa = 1 ponto, toda vez: rejogar a missao e vencer conta
 // de novo, com o extra da situacao.
 J.ultimoGanhoMissao={missao:1,categoria:m.categoria,
  valorCategoria:valorCategoria};
 ganharPontos(1);
 if(m.categoria==='ovelha') registrarResgateOvelha();
 else if(valorCategoria) ganharPontos(valorCategoria);
 mostrarCutscene(m.titulo,m.ref,m.falas,function(){
  var p=progressoJesus();
  p.faseMaxima=Math.max(p.faseMaxima||0,J.missao+1);
  p.pontos=J.pontos; p.pontosV2=1; p.pontosV3=1;
  p.easterEggs=J.easterEggsEncontrados.slice();
  p.perguntas=J.perguntasRespondidas.slice();
  p.sermoes=Object.keys(J.sermoesFeitos||{}).map(Number);
  if(m.final) p.concluiu=(p.concluiu||0)+1;
  salvarProgressoJesus(p);
  // snapshot avanca para a proxima missao (estado null = do inicio
  // dela); na ultima, limpa — a jornada acabou
  if(m.final) limparSnapshotJesus();
  else salvarSnapshotAvanco(J.missao+1);
  // discipulo chamado nesta missao ja entra no grupo agora
  J.ultimaMissaoConcluida=J.missao;
  atualizarDiscipulos(0.016);
  atualizarHud();
  mostrarFimDeFase(m);
 },0,{audioBase:m.voz!==undefined?m.voz:'m'+String(J.missao+1).padStart(2,'0')});
}
function mostrarFimDeFase(m){
 pararVoz();
 hudEmCena(false);
 J.cutscene=true;
 var ultima=!!m.final;
 var ganho=J.ultimoGanhoMissao||{missao:1,valorCategoria:0};
 var detalhe='+1 missão';
 if(ganho.valorCategoria) detalhe+=' · +'+ganho.valorCategoria+' '+(ROTULO_CATEGORIA[ganho.categoria]||'');
 detalhe+=' · Total: ⭐ '+J.pontos+' pts · '+nivelDePontos(J.pontos).titulo;
 if(ultima) detalhe+=' · 🥚 Easter eggs: '+J.easterEggsEncontrados.length+' de '+EASTER_EGGS.length;
 mostrarPainel('<p class="jj-ano">'+(ultima?'FIM DA JORNADA':'MISSÃO CUMPRIDA')+'</p>'
  +'<h3>'+m.titulo+'</h3><p class="jj-versiculo">'+m.versiculo+'</p>'
  +'<p class="jj-ref">'+detalhe+'</p>',
  [{texto:ultima?'Voltar ao app':'Continuar',classe:'jj-azul',fn:function(){
     if(ultima){ fecharJogoJesus(true); }
     else{ J.cutscene=false; prepararMissao(J.missao+1); }
    }},
   {texto:'Avise o criador',classe:'jj-vermelho',fn:function(){ abrirAvisoCriador(); }}]);
}
function abrirPause(){
 if(!J||J.cutscene) return;
 hudEmCena(false);
 pararVoz();
 J.pausado=true;
 mostrarPainel('<h3>Pausado</h3><p class="jj-ref">'+MISSOES[J.missao].titulo+' · '+MISSOES[J.missao].ref+'</p>',
  [{texto:'Continuar',classe:'jj-azul',fn:function(){ fecharPainelVoltar(); }},
   {texto:'Salvar',classe:'jj-amarelo',fn:function(){
     salvarJogo();
     mostrarPainel('<h3>Progresso salvo ✓</h3><p>Sua jornada está guardada na sua conta.</p>',
      [{texto:'Continuar',classe:'jj-azul',fn:function(){ fecharPainelVoltar(); }}]);
    }},
   {texto:'Avise o criador',classe:'jj-vermelho',fn:function(){ abrirAvisoCriador(); }},
   {texto:narradorLigado()?'🔊 Narrador: ligado':'🔇 Narrador: desligado',
    classe:'jj-azul',fn:function(){
     try{ localStorage.setItem('rc_narrador_jogos',
       narradorLigado()?'0':'1'); }catch(e){}
     if(!narradorLigado()) pararVoz();
     abrirPause();
    }},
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

function corChao(x,y){
 var variacao=semear(Math.floor(x/2)*31+Math.floor(y/2)*17);
 if(ehLago(x,y)||ehRio(x,y))
  return variacao>0.5?'#3f92c9':'#3583ba';
 var dl=Math.hypot((x-LAGO.x)/81.6,(y-LAGO.y)/52.7);
 if((dl>0.98&&dl<1.14)||Math.abs(x-centroRio(y))<9) return '#e2cf9e';
 if(distCaminho(x,y)<2.1) return variacao>0.5?'#c9a96f':'#bd9c62';
 if(ehDeserto(x,y)) return Math.sin(y*0.55+x*0.12)>0.35?'#e3c07e':'#d9b878';
 if(ehMonte(x,y)) return variacao>0.5?'#7fae60':'#729e54';
 if(x>363&&y>89&&y<191) return variacao>0.5?'#d3ba8f':'#c9b18a';
 var base=((Math.floor(x/3)+Math.floor(y/3))%2===0);
 return base?(variacao>0.6?'#74b25a':'#69a854'):(variacao>0.6?'#639e4e':'#598f45');
}
// ===== Motor 3D de verdade (Three.js) =====
// O mundo usa as MESMAS coordenadas do mapa 2D (x 0..260, y 0..180 vira z),
// entao as 32 missoes continuam validas sem mudar nenhuma posicao.
// O Three.js e baixado da CDN so quando o jogo abre (nada de binario no repo).
var THREE_CDN='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
var T3=null; // cena 3D ativa {renderer,scene,camera,...}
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
// Movimento relativo a camera (funcao pura, testavel):
// frente/lado do joystick ou teclado -> vetor no mundo (x, y2d=z).
// O joystick NUNCA gira a camera; quem gira e o arrasto na metade direita.
function vetorMovimento(yaw,frente,lado){
 var sen=Math.sin(yaw), cos=Math.cos(yaw);
 return {x:sen*frente+cos*lado, y:-cos*frente+sen*lado};
}
// Arrasto de camera (funcao pura): so muda yaw/pitch, nunca a posicao.
function aplicarArrastoCamera(estado,dx,dy){
 estado.yaw+=dx*0.0052;
 estado.pitch=Math.max(0.18,Math.min(1.0,estado.pitch+dy*0.0038));
 // velocidade do arrasto guardada para a inercia leve ao soltar o dedo
 estado.camVelYaw=dx*0.0052*14;
 estado.camVelPitch=dy*0.0038*14;
 return estado;
}
function suave(a,b,x){ var t=Math.max(0,Math.min(1,(x-a)/(b-a))); return t*t*(3-2*t); }
function misturar(a,b,t){ return a+(b-a)*t; }
function alturaTerreno(x,z){
 var h=0.55*Math.sin(x*0.045+1.7)*Math.cos(z*0.05)
      +0.35*Math.sin(x*0.11+0.6)*Math.sin(z*0.09+2.0);
 // monte (Sermao do Monte / transfiguracao) e colina de Jerusalem
 var dm=Math.hypot(x-231.8,z-64.6);
 h+=11*Math.exp(-(dm*dm)/(2*29*29));
 var dj=Math.hypot(x-408,z-122.4);
 h+=3.2*Math.exp(-(dj*dj)/(2*34*34));
 var dgal=Math.hypot(x-163.2,z-156.4);
 h+=1.6*Math.exp(-(dgal*dgal)/(2*27*27));
 // dunas do deserto
 if(z>224.4){
  var td=suave(224.4,258.4,z);
  h=misturar(h,1.1+0.95*Math.sin(x*0.16+z*0.34)+0.4*Math.sin(x*0.05-z*0.2),td*0.85);
 }
 // depressao do Lago da Galileia
 var dl=Math.hypot((x-LAGO.x)/LAGO.rx,(z-LAGO.y)/LAGO.ry);
 if(dl<1.3) h=misturar(-2.5,h,suave(0.82,1.3,dl));
 // canal do Rio Jordao
 var dr=Math.abs(x-centroRio(z));
 if(dr<13.6) h=misturar(-1.8,h,suave(4.4,13.6,dr));
 // bordas do mundo sobem um pouco (montanhas ao fundo)
 var borda=Math.min(x,z,MUNDO.largura-x,MUNDO.altura-z);
 if(borda<9) h+=(9-borda)*0.55;
 return h;
}
var NIVEL_LAGO=-0.75, NIVEL_RIO=-0.62;
function alturaChao(x,z){
 var h=alturaTerreno(x,z);
 if(ehLago(x,z)) h=Math.max(h,NIVEL_LAGO); // anda sobre as aguas nas missoes do lago
 // Rio Jordao: atravessa andando NA agua, molhando ate a canela
 // (0,35 abaixo da superficie), com entrada suave pela margem.
 var dr=Math.abs(x-centroRio(z));
 if(dr<10.2) h=Math.max(h,misturar(NIVEL_RIO-0.35,h,suave(5.8,10.2,dr)));
 return h;
}
function naAguaDoRio(x,z){ return ehRio(x,z); }
function corTerreno(x,z){
 var c=new THREE.Color(corChao(x,z));
 var variacao=0.92+semear(Math.floor(x)*7+Math.floor(z)*13)*0.16;
 c.multiplyScalar(variacao);
 return c;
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
// --- ajudantes de construcao ---
function matriz(x,y,z,rx,ry,rz,sx,sy,sz){
 var m=new THREE.Matrix4();
 m.compose(new THREE.Vector3(x,y,z),
  new THREE.Quaternion().setFromEuler(new THREE.Euler(rx||0,ry||0,rz||0)),
  new THREE.Vector3(sx===undefined?1:sx,sy===undefined?1:sy,sz===undefined?1:sz));
 return m;
}
function instanciar(geo,mat,matrizes,cores,sombra){
 if(!matrizes.length) return null;
 var im=new THREE.InstancedMesh(geo,mat,matrizes.length);
 matrizes.forEach(function(m,i){
  im.setMatrixAt(i,m);
  if(cores) im.setColorAt(i,cores[i]);
 });
 if(cores&&im.instanceColor) im.instanceColor.needsUpdate=true;
 im.castShadow=sombra!==false;
 im.receiveShadow=true;
 T3.scene.add(im);
 return im;
}
function material(cor,extra){
 var op={color:cor,roughness:0.95,metalness:0};
 if(extra) for(var k in extra) op[k]=extra[k];
 return new THREE.MeshStandardMaterial(op);
}
function textoSprite(texto,fundo,corTexto,escalaX,escalaY){
 var canvas=document.createElement('canvas');
 canvas.width=512; canvas.height=128;
 var ctx=canvas.getContext('2d');
 ctx.fillStyle=fundo;
 var r=34;
 ctx.beginPath();
 ctx.moveTo(r,8); ctx.lineTo(512-r,8); ctx.quadraticCurveTo(504,8,504,r);
 ctx.lineTo(504,128-r); ctx.quadraticCurveTo(504,120,512-r,120);
 ctx.lineTo(r,120); ctx.quadraticCurveTo(8,120,8,128-r);
 ctx.lineTo(8,r); ctx.quadraticCurveTo(8,8,r,8); ctx.closePath(); ctx.fill();
 ctx.fillStyle=corTexto;
 var fonteSprite=Math.min(52,Math.floor(900/Math.max(8,texto.length)));
 ctx.font='bold '+fonteSprite+'px Arial';
 while(fonteSprite>10&&ctx.measureText(texto).width>468){
  fonteSprite-=2; ctx.font='bold '+fonteSprite+'px Arial';
 }
 ctx.textAlign='center'; ctx.textBaseline='middle';
 ctx.fillText(texto,256,68);
 var tex=new THREE.CanvasTexture(canvas);
 var sprite=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,depthWrite:false}));
 sprite.scale.set(escalaX,escalaY,1);
 return sprite;
}
// --- personagem 3D articulado (~1.8 de altura: pequeno no mapa) ---
function criarPessoa3D(corTunica,jesus){
 var g=new THREE.Group();
 var pele=material(0xc98d5f);
 var cabelo=material(jesus?0x4a2e1a:0x3a2a1a);
 var tunica=material(new THREE.Color(jesus?'#f5efe0':corTunica).getHex());
 function peca(geo,mat,x,y,z,pai){
  var mesh=new THREE.Mesh(geo,mat);
  mesh.position.set(x,y,z); mesh.castShadow=true;
  (pai||g).add(mesh);
  return mesh;
 }
 // pernas com pivo no quadril + pes/sandalias
 function perna(lado){
  var pivo=new THREE.Group(); pivo.position.set(0.14*lado,0.82,0); g.add(pivo);
  peca(new THREE.CylinderGeometry(0.085,0.075,0.74,7),pele,0,-0.37,0,pivo);
  peca(new THREE.BoxGeometry(0.15,0.06,0.3),material(0x6b4a2e),0,-0.79,0.06,pivo);
  return pivo;
 }
 var pernaE=perna(-1), pernaD=perna(1);
 // tunica afunilada + cinto
 peca(new THREE.CylinderGeometry(0.27,0.46,1.08,10),tunica,0,1.02,0);
 peca(new THREE.CylinderGeometry(0.315,0.335,0.13,10),material(0x7a5230),0,1.12,0);
 if(jesus){
  var faixa=peca(new THREE.BoxGeometry(0.2,1.06,0.06),material(0xb03a3a),0.1,1.04,0.3);
  faixa.rotation.z=0.32;
 }
 // bracos com pivo no ombro + maos
 function braco(lado){
  var pivo=new THREE.Group(); pivo.position.set(0.34*lado,1.42,0); g.add(pivo);
  var manga=peca(new THREE.CylinderGeometry(0.11,0.095,0.58,7),tunica,0.05*lado,-0.27,0,pivo);
  manga.rotation.z=0.18*lado;
  peca(new THREE.SphereGeometry(0.085,8,7),pele,0.11*lado,-0.6,0,pivo);
  return pivo;
 }
 var bracoE=braco(-1), bracoD=braco(1);
 // cabeca, cabelo comprido e barba (frente = +z)
 peca(new THREE.SphereGeometry(0.2,12,10),pele,0,1.68,0);
 var topo=peca(new THREE.SphereGeometry(0.215,12,10),cabelo,0,1.74,-0.035);
 topo.scale.set(1,0.92,1);
 peca(new THREE.BoxGeometry(0.13,0.52,0.2),cabelo,-0.19,1.44,-0.02);
 peca(new THREE.BoxGeometry(0.13,0.52,0.2),cabelo,0.19,1.44,-0.02);
 var barba=peca(new THREE.SphereGeometry(0.15,10,8),cabelo,0,1.52,0.1);
 barba.scale.set(0.95,1.15,0.75);
 return {grupo:g,bracoE:bracoE,bracoD:bracoD,pernaE:pernaE,pernaD:pernaD};
}
function animarPessoa(p,passo,andando,tempo,carregando){
 if(andando){
  var s=Math.sin(passo);
  p.pernaE.rotation.x=-s*0.85; p.pernaD.rotation.x=s*0.85;
  p.grupo.position.y+=Math.abs(Math.cos(passo))*0.07;
  if(carregando){ // bracos para a frente, segurando o item nas maos
   p.bracoE.rotation.x=-1.08+Math.sin(passo*2)*0.05;
   p.bracoD.rotation.x=-1.08+Math.cos(passo*2)*0.05;
  }else{
   p.bracoE.rotation.x=s*0.75; p.bracoD.rotation.x=-s*0.75;
  }
 }else{
  var resp=Math.sin(tempo*1.8)*0.05;
  p.pernaE.rotation.x=0; p.pernaD.rotation.x=0;
  if(carregando){
   p.bracoE.rotation.x=-1.08+resp; p.bracoD.rotation.x=-1.08-resp;
  }else{
   p.bracoE.rotation.x=resp; p.bracoD.rotation.x=-resp;
  }
 }
}
function criarOvelha3D(){
 // Ovelha bem visivel: corpo branco felpudo grande (~0,95 de altura),
 // cabeca escura, anel dourado no chao e icone flutuante — nada de ser
 // so a luz do ceu marcando um bicho que nao se ve.
 var g=new THREE.Group();
 var la=material(0xffffff,{flatShading:true});
 [[-0.4,0.62,0,0.42],[0,0.76,0,0.52],[0.42,0.62,0,0.42],[0,0.6,0.34,0.4],[0,0.6,-0.34,0.4],[0,0.95,0,0.38]].forEach(function(c){
  var m=new THREE.Mesh(new THREE.IcosahedronGeometry(c[3],0),la);
  m.position.set(c[0],c[1],c[2]); m.castShadow=true; g.add(m);
 });
 var cabeca=new THREE.Group(); cabeca.position.set(0.78,0.72,0); g.add(cabeca);
 var cab=new THREE.Mesh(new THREE.SphereGeometry(0.21,10,8),material(0x4a3a2e));
 cab.scale.set(1.3,0.95,0.9); cab.castShadow=true; cabeca.add(cab);
 [-0.16,0.16].forEach(function(z){
  var orelha=new THREE.Mesh(new THREE.SphereGeometry(0.1,7,6),material(0x4a3a2e));
  orelha.position.set(-0.08,0.1,z); orelha.scale.set(0.7,0.5,1.3); cabeca.add(orelha);
  var olho=new THREE.Mesh(new THREE.SphereGeometry(0.035,6,5),
   new THREE.MeshBasicMaterial({color:0x14100c}));
  olho.position.set(0.17,0.05,z*0.75); cabeca.add(olho);
 });
 var topete=new THREE.Mesh(new THREE.IcosahedronGeometry(0.17,0),la);
 topete.position.set(-0.05,0.2,0); cabeca.add(topete);
 [[-0.36,0.2],[0.36,0.2],[-0.36,-0.2],[0.36,-0.2]].forEach(function(p){
  var perna=new THREE.Mesh(new THREE.CylinderGeometry(0.055,0.05,0.52,6),material(0x4a3a2e));
  perna.position.set(p[0],0.26,p[1]); perna.castShadow=true; g.add(perna);
 });
 var rabo=new THREE.Mesh(new THREE.IcosahedronGeometry(0.18,0),la);
 rabo.position.set(-0.78,0.72,0); g.add(rabo);
 // anel dourado no chao sob ela (some quando vai no colo)
 var anel=new THREE.Mesh(new THREE.RingGeometry(0.95,1.2,26),
  new THREE.MeshBasicMaterial({color:0xffd94d,transparent:true,opacity:0.85,depthWrite:false}));
 anel.rotation.x=-Math.PI/2; anel.position.y=0.06; g.add(anel);
 // icone flutuante
 var icone=textoSprite('🐑','rgba(255,217,77,0.92)','#5a3d00',1.7,0.85);
 icone.position.set(0,2.05,0); g.add(icone);
 g.userData.cabeca=cabeca;
 g.userData.anel=anel;
 g.userData.icone=icone;
 return g;
}
function criarLobo3D(){
 var g=new THREE.Group();
 var pelo=material(0x5a5f66,{flatShading:true});
 var corpo=new THREE.Mesh(new THREE.SphereGeometry(0.5,10,8),pelo);
 corpo.scale.set(1.5,0.75,0.8); corpo.position.y=0.62; corpo.castShadow=true; g.add(corpo);
 var cab=new THREE.Mesh(new THREE.ConeGeometry(0.26,0.62,8),pelo);
 cab.rotation.z=-Math.PI/2; cab.position.set(0.85,0.82,0); cab.castShadow=true; g.add(cab);
 [-0.12,0.12].forEach(function(z){
  var orelha=new THREE.Mesh(new THREE.ConeGeometry(0.09,0.24,5),material(0x3c4046));
  orelha.position.set(0.62,1.08,z); g.add(orelha);
  var olho=new THREE.Mesh(new THREE.SphereGeometry(0.045,6,5),
   new THREE.MeshBasicMaterial({color:0xff3322}));
  olho.position.set(0.98,0.9,z); g.add(olho);
 });
 var cauda=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.1,0.7,6),pelo);
 cauda.rotation.z=1.0; cauda.position.set(-0.85,0.72,0); g.add(cauda);
 var pernas=[];
 [[-0.42,0.18],[0.42,0.18],[-0.42,-0.18],[0.42,-0.18]].forEach(function(p){
  var pivo=new THREE.Group(); pivo.position.set(p[0],0.5,p[1]); g.add(pivo);
  var perna=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.05,0.5,6),pelo);
  perna.position.y=-0.25; pivo.add(perna);
  pernas.push(pivo);
 });
 g.scale.set(1.18,1.18,1.18); // lobo grande o bastante para se ver de longe
 return {grupo:g,pernas:pernas};
}
// Soldado romano: armadura prata, capacete com crista vermelha, escudo
// retangular vermelho e lanca. Ambiente: patrulha, nao ataca ninguem.
function criarSoldado3D(){
 var g=new THREE.Group();
 var pele=material(0xc98d5f), prata=material(0xb8bec6,{metalness:0.55,roughness:0.45});
 var vermelho=material(0xa31621), couro=material(0x6b4a2e);
 function peca(geo,mat,x,y,z,pai){
  var mesh=new THREE.Mesh(geo,mat);
  mesh.position.set(x,y,z); mesh.castShadow=true;
  (pai||g).add(mesh); return mesh;
 }
 function perna(lado){
  var pivo=new THREE.Group(); pivo.position.set(0.14*lado,0.82,0); g.add(pivo);
  peca(new THREE.CylinderGeometry(0.085,0.075,0.74,7),pele,0,-0.37,0,pivo);
  peca(new THREE.BoxGeometry(0.15,0.07,0.32),couro,0,-0.79,0.06,pivo);
  return pivo;
 }
 var pernaE=perna(-1),pernaD=perna(1);
 peca(new THREE.CylinderGeometry(0.3,0.44,0.62,10),vermelho,0,0.78,0); // saia da tunica
 var couraca=peca(new THREE.CylinderGeometry(0.34,0.3,0.72,10),prata,0,1.28,0);
 couraca.scale.set(1,1,0.82);
 peca(new THREE.CylinderGeometry(0.33,0.33,0.12,10),couro,0,0.98,0); // cinto
 // ombreiras
 peca(new THREE.SphereGeometry(0.17,9,7),prata,-0.36,1.56,0);
 peca(new THREE.SphereGeometry(0.17,9,7),prata,0.36,1.56,0);
 function braco(lado){
  var pivo=new THREE.Group(); pivo.position.set(0.38*lado,1.5,0); g.add(pivo);
  peca(new THREE.CylinderGeometry(0.09,0.08,0.56,7),pele,0.04*lado,-0.26,0,pivo);
  peca(new THREE.SphereGeometry(0.08,8,7),pele,0.08*lado,-0.58,0,pivo);
  return pivo;
 }
 var bracoE=braco(-1),bracoD=braco(1);
 // escudo retangular vermelho no braco esquerdo, com raio dourado
 var escudo=peca(new THREE.BoxGeometry(0.62,1.05,0.09),vermelho,-0.52,0.95,0.18);
 escudo.rotation.y=0.25;
 var raio=peca(new THREE.BoxGeometry(0.1,0.8,0.04),
  material(0xf2c134,{emissive:0x664d00}),-0.55,0.98,0.25);
 raio.rotation.y=0.25; raio.rotation.z=0.3;
 // lanca na mao direita
 var lanca=new THREE.Group(); lanca.position.set(0.48,0,0.1); g.add(lanca);
 var haste=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.035,2.5,6),couro);
 haste.position.y=1.25; haste.castShadow=true; lanca.add(haste);
 var ponta=new THREE.Mesh(new THREE.ConeGeometry(0.09,0.42,7),prata);
 ponta.position.y=2.7; ponta.castShadow=true; lanca.add(ponta);
 // cabeca + capacete com crista vermelha
 peca(new THREE.SphereGeometry(0.2,12,10),pele,0,1.78,0);
 var capacete=peca(new THREE.SphereGeometry(0.24,12,9),prata,0,1.88,-0.02);
 capacete.scale.set(1,0.82,1);
 peca(new THREE.BoxGeometry(0.09,0.3,0.62),vermelho,0,2.12,-0.02); // crista
 peca(new THREE.BoxGeometry(0.4,0.16,0.06),prata,0,1.66,0.19);     // protege-bochecha
 g.userData.soldadoRomano=true;
 return {grupo:g,bracoE:bracoE,bracoD:bracoD,pernaE:pernaE,pernaD:pernaD};
}
// Religioso: fariseu/escriba de tunica longa com franjas e filaterio
// (alguns com pergaminho na mao) ou sacerdote/levita do Templo, de
// tunica branca, faixa colorida e turbante. Ambiente: anda, conversa
// e observa Jesus passar — nao acena.
function criarReligioso3D(rel){
 var pessoa=criarPessoa3D(rel.cor,false);
 var g=pessoa.grupo;
 var tunica=material(new THREE.Color(rel.cor).getHex());
 function peca(geo,mat,x,y,z){
  var mesh=new THREE.Mesh(geo,mat);
  mesh.position.set(x,y,z); mesh.castShadow=false; g.add(mesh); return mesh;
 }
 // tunica longa ate perto dos pes, por cima das pernas
 peca(new THREE.CylinderGeometry(0.3,0.54,1.34,10),tunica,0,0.8,0);
 // franjas longas na barra (borlas com cordao azul, Nm 15:38)
 var franjaMat=material(rel.templo?0xd9c98a:0x2e5a8a);
 for(var f=0;f<12;f++){
  var ang=f/12*Math.PI*2;
  peca(new THREE.BoxGeometry(0.055,0.3,0.055),franjaMat,
   Math.cos(ang)*0.53,0.02,Math.sin(ang)*0.53);
 }
 // faixa larga no peito: fariseu dourada, escriba escura (bem distinto)
 var faixaPeito=peca(new THREE.BoxGeometry(0.3,0.85,0.07),
  material(rel.tipo==='fariseu'?0xc9a227:0x2a2118),0,1.18,0.34);
 faixaPeito.rotation.z=0.18;
 // barba mais cheia e grisalha
 var barba=peca(new THREE.SphereGeometry(0.17,10,8),
  material(rel.tipo==='escriba'?0x6b625a:0x4a3a2e),0,1.5,0.11);
 barba.scale.set(0.95,1.3,0.78);
 if(rel.templo){
  // turbante branco com faixa colorida + faixa no peito
  var turbante=peca(new THREE.SphereGeometry(0.26,12,9),material(0xf7f2e2),0,1.86,-0.02);
  turbante.scale.set(1,0.78,1);
  peca(new THREE.CylinderGeometry(0.27,0.28,0.11,12),
   material(new THREE.Color(rel.faixa||'#7a2d4a').getHex()),0,1.78,0);
  var faixa=peca(new THREE.BoxGeometry(0.22,1.05,0.06),
   material(new THREE.Color(rel.faixa||'#7a2d4a').getHex()),0.08,1.05,0.32);
  faixa.rotation.z=0.3;
 }else{
  // filaterio na testa, com correia
  peca(new THREE.BoxGeometry(0.15,0.13,0.09),material(0x2a2118),0,1.82,0.18);
  var correia=peca(new THREE.CylinderGeometry(0.225,0.225,0.05,12,1,true),
   material(0x2a2118),0,1.82,0);
  correia.rotation.x=0.12;
  // manto por cima dos ombros
  var manto=peca(new THREE.CylinderGeometry(0.36,0.46,0.55,10),
   material(rel.tipo==='fariseu'?0xe8dcc0:0x3f4652),0,1.32,0);
  manto.scale.set(1,1,0.88);
 }
 if(rel.pergaminho){
  // rolo de pergaminho segurado na frente do corpo
  var rolo=new THREE.Group(); rolo.position.set(0,1.02,0.46); g.add(rolo);
  var corpoRolo=new THREE.Mesh(new THREE.CylinderGeometry(0.09,0.09,0.62,9),
   material(0xf0e2c0));
  corpoRolo.rotation.z=Math.PI/2; rolo.add(corpoRolo);
  [-0.34,0.34].forEach(function(x){
   var ponta=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.05,0.12,7),
    material(0x7a5230));
   ponta.rotation.z=Math.PI/2; ponta.position.x=x; rolo.add(ponta);
  });
  pessoa.pergaminhoMesh=rolo;
 }
 g.traverse(function(obj){ obj.castShadow=false; }); // leve no celular
 g.userData.religioso=rel.tipo;
 g.userData.pergaminho=!!rel.pergaminho;
 g.userData.franjas=true;
 g.userData.filaterio=!rel.templo;
 g.userData.turbante=!!rel.templo;
 return pessoa;
}
// Estandarte romano: poste, tecido vermelho SPQR e aguia dourada no topo.
function criarEstandarte3D(){
 var g=new THREE.Group();
 var poste=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.09,4.4,7),material(0x5a3d24));
 poste.position.y=2.2; poste.castShadow=true; g.add(poste);
 var travessa=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.05,1.7,6),material(0x5a3d24));
 travessa.rotation.z=Math.PI/2; travessa.position.y=3.95; g.add(travessa);
 var tecido=new THREE.Mesh(new THREE.BoxGeometry(1.55,1.25,0.06),material(0xa31621));
 tecido.position.y=3.25; tecido.castShadow=true; g.add(tecido);
 var placa=textoSprite('🦅 SPQR','rgba(163,22,33,0.96)','#ffd94d',1.9,0.95);
 placa.position.set(0,3.25,0.12); g.add(placa);
 var aguia=new THREE.Group(); aguia.position.y=4.55; g.add(aguia);
 var corpo=new THREE.Mesh(new THREE.SphereGeometry(0.17,9,7),
  material(0xf2c134,{emissive:0x664d00,metalness:0.4,roughness:0.4}));
 corpo.scale.set(0.8,1.15,0.8); aguia.add(corpo);
 [-1,1].forEach(function(lado){
  var asa=new THREE.Mesh(new THREE.BoxGeometry(0.72,0.07,0.3),
   material(0xf2c134,{emissive:0x664d00}));
  asa.position.set(0.42*lado,0.12,0); asa.rotation.z=0.45*lado; aguia.add(asa);
 });
 var cabeca=new THREE.Mesh(new THREE.ConeGeometry(0.1,0.28,7),
  material(0xf2c134,{emissive:0x664d00}));
 cabeca.rotation.x=Math.PI/2.4; cabeca.position.set(0,0.24,0.14); aguia.add(cabeca);
 g.userData.estandarteRomano=true;
 return g;
}
// Moeda do tributo: disco dourado grande com a efigie de Cesar.
function criarMoeda3D(){
 var g=new THREE.Group();
 var disco=new THREE.Mesh(new THREE.CylinderGeometry(0.52,0.52,0.1,22),
  material(0xf2c134,{emissive:0x775a00,metalness:0.55,roughness:0.35}));
 disco.rotation.x=Math.PI/2; disco.castShadow=true; g.add(disco);
 var rosto=new THREE.Mesh(new THREE.SphereGeometry(0.26,12,10),
  material(0xd9a41f,{emissive:0x553d00}));
 rosto.scale.set(0.82,1.05,0.4); rosto.position.z=0.07; g.add(rosto);
 var coroa=new THREE.Mesh(new THREE.CylinderGeometry(0.3,0.3,0.05,18),
  material(0x8a6d00));
 coroa.rotation.x=Math.PI/2; coroa.position.z=0.06; g.add(coroa);
 var nome=textoSprite('CÉSAR','rgba(90,60,0,0.92)','#ffe9b0',1.5,0.75);
 nome.position.y=0.95; g.add(nome);
 g.userData.moedaTributo=true;
 return g;
}
// ===== Arvores de verdade: tronco afunilando + galhos + copa =====
// Nada de palito com esfera no topo: tronco marrom com leve inclinacao,
// 3-5 galhos cilindricos saindo em angulos naturais e copa de 4-6
// esferas achatadas de verdes variados sobre as pontas dos galhos.
// A mesma receita serve para arvores comuns (instanciadas), figueiras
// grandes e frutiferas; palmeira tem tronco curvo segmentado e folhas
// em leque caindo. Geometrias/materiais reutilizados (cache).
var CACHE_GEO_ARVORE={},CACHE_MAT_ARVORE={};
function geoArvore(chave,criar){
 if(!CACHE_GEO_ARVORE[chave]) CACHE_GEO_ARVORE[chave]=criar();
 return CACHE_GEO_ARVORE[chave];
}
function matArvore(cor){
 if(!CACHE_MAT_ARVORE[cor]) CACHE_MAT_ARVORE[cor]=material(cor,{flatShading:true});
 return CACHE_MAT_ARVORE[cor];
}
var VERDES_COPA=[0x4c8a44,0x5d9e4a,0x3f7d3a,0x6aa854,0x548c3e,0x47853f];
// Receita local (relativa ao pe da arvore) de uma arvore comum/figueira.
function dadosArvore(esc,giro,semente,figueira){
 var inclinacao=(semear(semente+1)-0.5)*0.16;
 var tronco={x:Math.sin(inclinacao)*1.1*esc,y:1.15*esc,z:0,
  rx:inclinacao*0.6,ry:giro,rz:-inclinacao,
  sx:esc*(figueira?1.5:1),sy:esc,sz:esc*(figueira?1.5:1)};
 var nGalhos=figueira?5:3+Math.floor(semear(semente+2)*3); // 3 a 5
 var galhos=[],copas=[];
 for(var i=0;i<nGalhos;i++){
  var ang=giro+i/nGalhos*Math.PI*2+(semear(semente+10+i)-0.5)*0.7;
  var incl=0.62+semear(semente+20+i)*0.38; // abertura do galho
  var comp=(1.25+semear(semente+30+i)*0.6)*esc*(figueira?1.45:1);
  var baseY=(1.5+i*0.17)*esc;
  var dirX=Math.sin(incl)*Math.cos(ang),dirY=Math.cos(incl),dirZ=Math.sin(incl)*Math.sin(ang);
  galhos.push({x:dirX*comp/2,y:baseY+dirY*comp/2,z:dirZ*comp/2,
   rx:Math.sin(ang)*incl,ry:0,rz:-Math.cos(ang)*incl,
   sx:esc*(figueira?1.4:1),sy:comp/1.5,sz:esc*(figueira?1.4:1)});
  var copaEsc=(1.2+semear(semente+40+i)*0.55)*esc*(figueira?1.5:1);
  copas.push({x:dirX*comp,y:baseY+dirY*comp+0.32*esc,z:dirZ*comp,
   sx:copaEsc,sy:copaEsc*0.68,sz:copaEsc,
   cor:VERDES_COPA[Math.floor(semear(semente+50+i)*VERDES_COPA.length)]});
 }
 // copa do topo, sobre o tronco
 var topoEsc=(1.35+semear(semente+60)*0.4)*esc*(figueira?1.55:1);
 copas.push({x:tronco.x*1.6,y:(2.95+semear(semente+61)*0.35)*esc,z:0,
  sx:topoEsc,sy:topoEsc*0.7,sz:topoEsc,
  cor:VERDES_COPA[Math.floor(semear(semente+62)*VERDES_COPA.length)]});
 return {tronco:tronco,galhos:galhos,copas:copas};
}
// Receita local de palmeira: tronco curvo em 4 segmentos + leque caindo.
function dadosPalmeira(esc,giro,semente){
 var curva=(0.75+semear(semente+1)*0.55)*esc;
 var dirX=Math.cos(giro),dirZ=Math.sin(giro);
 var segmentos=[];
 for(var i=0;i<4;i++){
  var t=(i+0.5)/4, incl=0.3*t;
  segmentos.push({x:dirX*curva*t*t,y:(0.48+i*0.92)*esc,z:dirZ*curva*t*t,
   rx:Math.sin(giro)*incl,ry:0,rz:-Math.cos(giro)*incl,sx:esc,sy:esc,sz:esc});
 }
 var topo={x:dirX*curva,y:3.85*esc,z:dirZ*curva};
 var folhas=[];
 for(var f=0;f<9;f++){
  var ang=giro+f/9*Math.PI*2+(semear(semente+10+f)-0.5)*0.35;
  var caindo=f>=5; // fileira de baixo cai mais, como folha de verdade
  var inclF=caindo?1.42+semear(semente+20+f)*0.22:0.78+semear(semente+20+f)*0.25;
  var comp=(caindo?2.15:2.6)*esc*(0.9+semear(semente+30+f)*0.25);
  var dX=Math.sin(inclF)*Math.cos(ang),dY=Math.cos(inclF),dZ=Math.sin(inclF)*Math.sin(ang);
  folhas.push({x:topo.x+dX*comp*0.42,y:topo.y+dY*comp*0.42,z:topo.z+dZ*comp*0.42,
   rx:Math.sin(ang)*inclF,ry:0,rz:-Math.cos(ang)*inclF,
   sx:0.55*esc,sy:comp,sz:0.12*esc,
   cor:caindo?0x35703c:0x3e8a4a});
 }
 var tamaras=[];
 for(var k=0;k<3;k++){
  var angT=giro+k/3*Math.PI*2;
  tamaras.push({x:topo.x+Math.cos(angT)*0.3*esc,y:topo.y-0.32*esc,
   z:topo.z+Math.sin(angT)*0.3*esc,sx:0.3*esc,sy:0.42*esc,sz:0.3*esc});
 }
 return {segmentos:segmentos,folhas:folhas,tamaras:tamaras,topo:topo};
}
function matrizLocal(baseX,baseY,baseZ,parte){
 return matriz(baseX+parte.x,baseY+parte.y,baseZ+parte.z,
  parte.rx||0,parte.ry||0,parte.rz||0,parte.sx,parte.sy,parte.sz);
}
// Arvore montada como grupo (figueiras grandes e frutiferas).
function criarArvore3D(esc,figueira,semente){
 var dados=dadosArvore(esc,semear((semente||7)+3)*Math.PI*2,semente||7,figueira);
 var g=new THREE.Group();
 var tronco=new THREE.Mesh(
  geoArvore('tronco',function(){ return new THREE.CylinderGeometry(0.16,0.34,2.3,8); }),
  matArvore(0x6b4a2e));
 tronco.position.set(dados.tronco.x,dados.tronco.y,dados.tronco.z);
 tronco.rotation.x=dados.tronco.rx; tronco.rotation.y=dados.tronco.ry; tronco.rotation.z=dados.tronco.rz;
 tronco.scale.set(dados.tronco.sx,dados.tronco.sy,dados.tronco.sz);
 tronco.castShadow=true; g.add(tronco);
 dados.galhos.forEach(function(galho){
  var mesh=new THREE.Mesh(
   geoArvore('galho',function(){ return new THREE.CylinderGeometry(0.045,0.11,1.5,6); }),
   matArvore(0x5d4028));
  mesh.position.set(galho.x,galho.y,galho.z);
  mesh.rotation.x=galho.rx; mesh.rotation.y=galho.ry; mesh.rotation.z=galho.rz;
  mesh.scale.set(galho.sx,galho.sy,galho.sz);
  mesh.castShadow=true; g.add(mesh);
 });
 dados.copas.forEach(function(copa){
  var mesh=new THREE.Mesh(
   geoArvore('copa',function(){ return new THREE.IcosahedronGeometry(1,0); }),
   matArvore(copa.cor));
  mesh.position.set(copa.x,copa.y,copa.z);
  mesh.scale.set(copa.sx,copa.sy,copa.sz);
  mesh.castShadow=true; g.add(mesh);
 });
 g.userData.galhos=dados.galhos.length;
 g.userData.copas=dados.copas;
 g.userData.figueira=!!figueira;
 return g;
}
function criarFrutifera3D(esc,indice){
 // mesmo padrao novo: tronco + galhos + copa, frutinhas na borda da copa
 var g=criarArvore3D(esc*1.08,false,900+(indice||0)*13);
 var frutas=new THREE.Group();
 var coresFruta=[0xe02818,0xf26a1b,0xffc21c,0xd93a6b];
 var n=0;
 g.userData.copas.forEach(function(copa,ci){
  for(var i=0;i<4;i++){
   var ang=(ci*4+i)/Math.max(1,g.userData.copas.length*4)*Math.PI*2;
   var fruta=new THREE.Mesh(
    geoArvore('fruta',function(){ return new THREE.SphereGeometry(0.28,9,8); }),
    new THREE.MeshBasicMaterial({color:coresFruta[n%4]}));
   fruta.position.set(copa.x+Math.cos(ang)*copa.sx*0.78,
    copa.y-copa.sy*0.62,copa.z+Math.sin(ang)*copa.sz*0.78);
   fruta.scale.set(esc,esc,esc);
   fruta.castShadow=true;
   frutas.add(fruta); n++;
  }
 });
 g.add(frutas);
 g.userData.frutas=frutas;
 g.userData.totalFrutas=n;
 return g;
}
function sincronizarFrutiferas3D(){
 if(!T3||!T3.frutiferas||!J) return;
 T3.frutiferas.forEach(function(mesh,i){
  if(mesh.userData.frutas)
   mesh.userData.frutas.visible=!!(J.frutasEstado[i]&&J.frutasEstado[i].temFruta);
 });
}
// ===== Itens de missao com modelo proprio =====
// Talha, cesta de paes, peixe, jarro, bacia, pergaminho, mesa dos
// cambistas: cada um reconhecivel de longe, com nome flutuando e anel
// dourado. Ao pegar, o item vai para as MAOS de Jesus (pilha crescendo
// + contador), e some ao entregar. Geometrias/materiais reutilizados.
var CACHE_GEO_ITEM={},CACHE_MAT_ITEM={};
function geoItem(chave,criar){
 if(!CACHE_GEO_ITEM[chave]) CACHE_GEO_ITEM[chave]=criar();
 return CACHE_GEO_ITEM[chave];
}
function matItem(cor,extra){
 var chave=cor+'|'+(extra?JSON.stringify(extra):'');
 if(!CACHE_MAT_ITEM[chave]) CACHE_MAT_ITEM[chave]=material(cor,extra);
 return CACHE_MAT_ITEM[chave];
}
function pecaItem(grupo,geo,cor,x,y,z,sx,sy,sz,rx,ry,rz,extra){
 var mesh=new THREE.Mesh(geo,matItem(cor,extra));
 mesh.position.set(x,y,z);
 mesh.scale.set(sx===undefined?1:sx,sy===undefined?1:sy,sz===undefined?1:sz);
 mesh.rotation.x=rx||0; mesh.rotation.y=ry||0; mesh.rotation.z=rz||0;
 mesh.castShadow=true;
 grupo.add(mesh);
 return mesh;
}
function criarModeloItem3D(modelo){
 var g=new THREE.Group();
 var esfera=geoItem('esfera',function(){ return new THREE.SphereGeometry(0.5,14,11); });
 var cilindro=geoItem('cilindro',function(){ return new THREE.CylinderGeometry(0.5,0.5,1,14); });
 var caixa=geoItem('caixa',function(){ return new THREE.BoxGeometry(1,1,1); });
 var cone=geoItem('cone',function(){ return new THREE.ConeGeometry(0.5,1,10); });
 var disco=geoItem('disco',function(){ return new THREE.CircleGeometry(0.5,20); });
 var barro=0xa85f3a,barroEscuro=0x8a4a2c,madeira=0x7a5230,ouro=0xf2c134;
 if(modelo==='talha'){
  pecaItem(g,esfera,barro,0,0.62,0,1.08,1.28,1.08);                 // corpo bojudo
  pecaItem(g,cilindro,barroEscuro,0,0.86,0,1.06,0.16,1.06);          // faixa
  pecaItem(g,cilindro,barro,0,1.34,0,0.56,0.55,0.56);                // gargalo
  pecaItem(g,cilindro,barroEscuro,0,1.6,0,0.76,0.18,0.76);           // boca
  pecaItem(g,disco,0x3a8ac2,0,1.7,0,0.62,0.62,1,-Math.PI/2,0,0);    // agua
  pecaItem(g,caixa,barroEscuro,-0.6,1.08,0,0.15,0.6,0.15,0,0,0.35);  // alcas
  pecaItem(g,caixa,barroEscuro,0.6,1.08,0,0.15,0.6,0.15,0,0,-0.35);
 }else if(modelo==='cesta'){
  var corpoCesta=geoItem('cesta',function(){ return new THREE.CylinderGeometry(0.64,0.44,0.64,14); });
  pecaItem(g,corpoCesta,0xb08d5c,0,0.34,0,1,1,1);
  pecaItem(g,cilindro,0x8a6d45,0,0.68,0,1.34,0.16,1.34);             // borda
  pecaItem(g,cilindro,0x9a7a4e,0,0.34,0,1.12,0.12,1.12);             // trancado
  [[-0.32,0.84,0.1],[0.3,0.86,-0.08],[0,0.96,0.22]].forEach(function(pao){
   pecaItem(g,esfera,0xe0aa54,pao[0],pao[1],pao[2],0.64,0.4,0.46);   // paes
  });
  pecaItem(g,esfera,0x9fc6d8,0.08,1.02,-0.28,0.85,0.3,0.22,0,0.5,0); // peixinho
  pecaItem(g,cone,0x7fb2c9,-0.42,1.02,-0.42,0.36,0.45,0.1,0,0.5,Math.PI/2);
 }else if(modelo==='peixe'){
  pecaItem(g,esfera,0xa8c8dc,0,0.58,0,1.6,0.66,0.4);                 // corpo prateado
  pecaItem(g,cone,0x7fb2c9,-0.98,0.58,0,0.7,0.85,0.16,0,0,Math.PI/2); // cauda
  pecaItem(g,cone,0x7fb2c9,-0.05,0.98,0,0.5,0.55,0.14);              // barbatana
  pecaItem(g,esfera,0x14100c,0.58,0.7,0.19,0.13,0.13,0.13);          // olho
  pecaItem(g,caixa,0x7fb2c9,0.28,0.58,0,0.09,0.58,0.42);             // listras
  pecaItem(g,caixa,0x7fb2c9,-0.18,0.58,0,0.09,0.52,0.4);
 }else if(modelo==='jarro'){
  pecaItem(g,esfera,barro,0.18,0.54,0,0.9,1.05,0.9);                 // jarro do azeite
  pecaItem(g,cilindro,barro,0.18,1.12,0,0.44,0.46,0.44);
  pecaItem(g,cilindro,barroEscuro,0.18,1.38,0,0.58,0.15,0.58);
  pecaItem(g,disco,ouro,0.18,1.47,0,0.46,0.46,1,-Math.PI/2,0,0);     // azeite dourado
  pecaItem(g,caixa,barroEscuro,0.68,0.98,0,0.14,0.62,0.14,0,0,-0.4); // alca
  pecaItem(g,esfera,0x7a3b4a,-0.52,0.4,0.18,0.66,0.8,0.66);          // jarro do vinho
  pecaItem(g,cilindro,0x7a3b4a,-0.52,0.86,0.18,0.34,0.36,0.34);
  pecaItem(g,disco,0x8e2434,-0.52,1.06,0.18,0.36,0.36,1,-Math.PI/2,0,0); // vinho
 }else if(modelo==='bacia'){
  var corpoBacia=geoItem('bacia',function(){ return new THREE.CylinderGeometry(0.74,0.48,0.36,18); });
  pecaItem(g,corpoBacia,0xb08d5c,0,0.2,0,1,1,1);
  pecaItem(g,cilindro,0x8a6d45,0,0.42,0,1.54,0.13,1.54);             // borda larga
  pecaItem(g,disco,0x4fa8e0,0,0.5,0,1.3,1.3,1,-Math.PI/2,0,0);       // agua azul
  pecaItem(g,caixa,0xf5efe0,0.72,0.28,0.15,0.5,0.68,0.09,0,0,0.18);  // toalha
 }else if(modelo==='pergaminho'){
  pecaItem(g,caixa,0xf2e3c2,0,0.66,0.16,1.15,0.8,0.07,-0.12,0,0);   // folha aberta
  pecaItem(g,caixa,0x8a6d45,0,0.84,0.21,0.85,0.07,0.03,-0.12,0,0);  // linhas escritas
  pecaItem(g,caixa,0x8a6d45,0,0.66,0.22,0.7,0.07,0.03,-0.12,0,0);
  pecaItem(g,caixa,0x8a6d45,0,0.48,0.23,0.8,0.07,0.03,-0.12,0,0);
  pecaItem(g,cilindro,0xe8d5ae,0,0.34,-0.12,0.44,1.45,0.44,0,0,Math.PI/2); // rolinho
  pecaItem(g,esfera,0xd9c294,-0.74,0.34,-0.12,0.46,0.46,0.46);
  pecaItem(g,esfera,0xd9c294,0.74,0.34,-0.12,0.46,0.46,0.46);
  pecaItem(g,cilindro,0xb03a3a,0,0.34,-0.12,0.5,0.24,0.5,0,0,Math.PI/2); // faixa
 }else if(modelo==='mesa'){
  pecaItem(g,caixa,madeira,0,0.84,0,1.75,0.17,1.08);                  // tampo
  [[-0.74,-0.4],[0.74,-0.4],[-0.74,0.4],[0.74,0.4]].forEach(function(perna){
   pecaItem(g,caixa,0x5d4028,perna[0],0.4,perna[1],0.15,0.8,0.15);
  });
  [[-0.5,0.12],[0.05,-0.18],[0.52,0.16]].forEach(function(pilha,pi){
   for(var mi=0;mi<3-pi;mi++)
    pecaItem(g,cilindro,ouro,pilha[0],0.97+mi*0.08,pilha[1],0.36,0.07,0.36,
     0,0,0,{emissive:0x664d00});                                      // moedas douradas
  });
  pecaItem(g,esfera,0xc9a877,-0.62,1.12,-0.28,0.52,0.62,0.52);       // saco de moedas
  pecaItem(g,cone,0xb08d5c,-0.62,1.52,-0.28,0.4,0.42,0.4);
 }else if(modelo==='moedas'){
  for(var pi2=0;pi2<3;pi2++)
   for(var mi2=0;mi2<4-pi2;mi2++)
    pecaItem(g,cilindro,ouro,-0.34+pi2*0.34,0.08+mi2*0.09,(pi2%2)*0.2-0.1,
     0.38,0.08,0.38,0,0,0,{emissive:0x664d00});
  pecaItem(g,esfera,0xc9a877,0.42,0.34,-0.25,0.55,0.66,0.55);
  pecaItem(g,cone,0xb08d5c,0.42,0.78,-0.25,0.42,0.45,0.42);
 }else{ // saco generico bonito para qualquer item futuro
  pecaItem(g,esfera,0xc9a877,0,0.56,0,0.98,1.12,0.98);
  pecaItem(g,cilindro,0x8a6d45,0,1.08,0,0.64,0.18,0.64);
  pecaItem(g,cone,0xb08d5c,0,1.36,0,0.5,0.55,0.5);
 }
 g.userData.modelo=modelo;
 return g;
}
// Reconstroi o que Jesus carrega nas maos conforme quantos ja pegou:
// pilha crescendo (ate 3 visiveis) + contador "xN" flutuando.
function sincronizarCarga3D(){
 if(!T3||!T3.carga||!J) return;
 while(T3.carga.children.length){
  var filho=T3.carga.children[0];
  T3.carga.remove(filho);
  if(filho.userData&&filho.userData.contadorSprite&&filho.material){
   if(filho.material.map) filho.material.map.dispose();
   filho.material.dispose();
  }
 }
 var m=MISSOES[J.missao];
 var visivel=carregandoVisual();
 T3.carga.visible=visivel;
 T3.carga.userData.quantidade=visivel?J.coletados:0;
 T3.carga.userData.modelo=visivel?infoItem(m).modelo:null;
 if(!visivel) return;
 var info=infoItem(m);
 var modeloCarga=info.modelo==='mesa'?'moedas':info.modelo;
 var qtd=J.coletados;
 if(modeloCarga==='cesta'||modeloCarga==='jarro'||modeloCarga==='bacia'||modeloCarga==='moedas'){
  var unico=criarModeloItem3D(modeloCarga);
  var escUnico=modeloCarga==='cesta'?Math.min(0.98,0.74+qtd*0.05)
   :(modeloCarga==='bacia'?0.82:0.8);
  unico.scale.set(escUnico,escUnico,escUnico);
  unico.position.y=modeloCarga==='bacia'?0.12:0;
  T3.carga.add(unico);
 }else{
  var mostrar=Math.min(qtd,3);
  for(var i=0;i<mostrar;i++){
   var peca=criarModeloItem3D(modeloCarga);
   var escPeca=modeloCarga==='peixe'?0.58:0.54;
   peca.scale.set(escPeca,escPeca,escPeca);
   peca.position.set((i-(mostrar-1)/2)*0.44,i*0.2,(i%2)*0.08);
   peca.rotation.y=i*0.55;
   T3.carga.add(peca);
  }
 }
 if(qtd>1){
  var contador=textoSprite('×'+qtd,'rgba(255,217,77,0.95)','#5a3d00',1.15,0.58);
  contador.position.set(0,1.42,0.1);
  contador.userData.contadorSprite=true;
  T3.carga.add(contador);
 }
}
function criarBarco3D(){
 var g=new THREE.Group();
 var madeira=material(0x7a5230);
 var casco=new THREE.Mesh(new THREE.CylinderGeometry(1.5,0.7,4.6,8,1),madeira);
 casco.rotation.z=Math.PI/2; casco.scale.set(1,1,0.55);
 casco.position.y=0.35; casco.castShadow=true; g.add(casco);
 var borda=new THREE.Mesh(new THREE.BoxGeometry(4.7,0.22,1.9),material(0x8a6238));
 borda.position.y=0.78; borda.castShadow=true; g.add(borda);
 var mastro=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.09,3.6,7),material(0x5a3d24));
 mastro.position.y=2.4; mastro.castShadow=true; g.add(mastro);
 var velaGeo=new THREE.BufferGeometry();
 velaGeo.setAttribute('position',new THREE.Float32BufferAttribute(
  [0.08,4.05,0, 0.08,1.15,0, 2.1,1.25,0],3));
 velaGeo.computeVertexNormals();
 var vela=new THREE.Mesh(velaGeo,new THREE.MeshStandardMaterial(
  {color:0xf2ead8,side:THREE.DoubleSide,roughness:0.9}));
 vela.castShadow=true; g.add(vela);
 return g;
}
// --- construcao do mundo ---
function respiroMontagem(){
 return new Promise(function(resolve){ setTimeout(resolve,0); });
}
async function construirMundo3D(){
 var tela=document.getElementById('jj-3d');
 var aparelhoFraco=qualidadeFraca();
 /* Fluidez no celular (A12 reiniciou): sem antialias, resolucao 1x e
   sombra simples no fraco; qualidade adaptativa desce mais se travar. */
 var renderer=new THREE.WebGLRenderer({antialias:!aparelhoFraco});
 renderer.setPixelRatio(pixelRatioJesus());
 renderer.setSize(window.innerWidth,window.innerHeight);
 renderer.shadowMap.enabled=true;
 renderer.shadowMap.type=aparelhoFraco?THREE.PCFShadowMap:THREE.PCFSoftShadowMap;
 renderer.outputEncoding=THREE.sRGBEncoding;
 tela.appendChild(renderer.domElement);
 var scene=new THREE.Scene();
 // nevoa suave so BEM longe: horizonte nitido, montanhas definidas,
 // e o chao distante derrete no ceu como se o mapa nao tivesse fim
 scene.fog=new THREE.Fog(0xcfe4f2,aparelhoFraco?90:150,aparelhoFraco?430:680);
 var camera=new THREE.PerspectiveCamera(58,window.innerWidth/window.innerHeight,0.25,aparelhoFraco?760:1700);
 T3={renderer:renderer,scene:scene,camera:camera,tempo:0};
 // ceu em gradiente (domo com shader simples)
 var ceuMat=new THREE.ShaderMaterial({
  side:THREE.BackSide,depthWrite:false,fog:false,
  uniforms:{topo:{value:new THREE.Color(0x4fa8e0)},baixo:{value:new THREE.Color(0xd8eef8)}},
  vertexShader:'varying vec3 vP; void main(){ vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
  fragmentShader:'uniform vec3 topo; uniform vec3 baixo; varying vec3 vP;'
   +'void main(){ float t=clamp(normalize(vP).y*1.6+0.25,0.0,1.0); gl_FragColor=vec4(mix(baixo,topo,t),1.0); }'
 });
 // domo grande que acompanha a camera (ver loop): ceu limpo em qualquer
 // canto do mapa, sem borda nem corte no horizonte
 T3.ceu=new THREE.Mesh(new THREE.SphereGeometry(aparelhoFraco?620:950,aparelhoFraco?16:24,aparelhoFraco?10:14),ceuMat);
 scene.add(T3.ceu);
 T3.ceuMat=ceuMat;
 // luzes
 T3.ambiente=new THREE.HemisphereLight(0xcfe8ff,0x8a9a6a,0.85);
 scene.add(T3.ambiente);
 T3.sol=new THREE.DirectionalLight(0xfff2d8,1.25);
 T3.sol.castShadow=true;
 T3.sol.shadow.mapSize.set(aparelhoFraco?512:1024,aparelhoFraco?512:1024);
 var alcanceSombra=aparelhoFraco?34:42;
 T3.sol.shadow.camera.left=-alcanceSombra; T3.sol.shadow.camera.right=alcanceSombra;
 T3.sol.shadow.camera.top=alcanceSombra; T3.sol.shadow.camera.bottom=-alcanceSombra;
 T3.sol.shadow.camera.near=5; T3.sol.shadow.camera.far=190;
 T3.sol.shadow.bias=-0.0006;
 scene.add(T3.sol); scene.add(T3.sol.target);
 // sol e lua visiveis + estrelas
 T3.solDisco=new THREE.Mesh(new THREE.SphereGeometry(17,16,12),
  new THREE.MeshBasicMaterial({color:0xffd94d,fog:false}));
 scene.add(T3.solDisco);
 T3.luaDisco=new THREE.Mesh(new THREE.SphereGeometry(13,16,12),
  new THREE.MeshBasicMaterial({color:0xf2ead8,fog:false}));
 T3.luaDisco.visible=false; scene.add(T3.luaDisco);
 T3.solDir={x:0.4,y:0.5,z:-0.39}; T3.luaDir={x:-0.4,y:0.5,z:-0.39};
 var posEstrelas=[];
 for(var e=0;e<(aparelhoFraco?220:500);e++){
  var ang=semear(e+3)*Math.PI*2, alt=0.25+semear(e+13)*1.2;
  posEstrelas.push((aparelhoFraco?560:880)*Math.cos(ang)*Math.cos(alt),Math.sin(alt)*(aparelhoFraco?560:880),(aparelhoFraco?560:880)*Math.sin(ang)*Math.cos(alt));
 }
 var geoEstrelas=new THREE.BufferGeometry();
 geoEstrelas.setAttribute('position',new THREE.Float32BufferAttribute(posEstrelas,3));
 T3.estrelas=new THREE.Points(geoEstrelas,new THREE.PointsMaterial(
  {color:0xffffff,size:1.6,sizeAttenuation:false,fog:false,transparent:true,opacity:0.9}));
 T3.estrelas.visible=false; scene.add(T3.estrelas);
 await respiroMontagem();
 // terreno com relevo e cor por vertice
 var segX=aparelhoFraco?118:190, segZ=aparelhoFraco?82:132;
 var geoTerreno=new THREE.PlaneGeometry(MUNDO.largura,MUNDO.altura,segX,segZ);
 geoTerreno.rotateX(-Math.PI/2);
 var pos=geoTerreno.attributes.position;
 var cores=new Float32Array(pos.count*3);
 for(var i=0;i<pos.count;i++){
  var wx=pos.getX(i)+MUNDO.largura/2;
  var wz=pos.getZ(i)+MUNDO.altura/2;
  pos.setY(i,alturaTerreno(wx,wz));
  var c=corTerreno(wx,wz);
  cores[i*3]=c.r; cores[i*3+1]=c.g; cores[i*3+2]=c.b;
 }
 geoTerreno.setAttribute('color',new THREE.BufferAttribute(cores,3));
 geoTerreno.computeVertexNormals();
 var terreno=new THREE.Mesh(geoTerreno,new THREE.MeshStandardMaterial(
  {vertexColors:true,roughness:1,flatShading:true}));
 terreno.position.set(MUNDO.largura/2,0,MUNDO.altura/2);
 terreno.receiveShadow=true;
 scene.add(terreno);
 // chao sem fim: planalto enorme em volta do mapa, subindo em colinas
 // suaves ate derreter na nevoa do horizonte (nada de borda visivel).
 // Dentro do mapa fica bem abaixo do terreno; o canal do Jordao continua
 // cavado para o rio nao bater numa parede ao sair do mapa.
 var geoHorizonte=new THREE.PlaneGeometry(1700,1700,aparelhoFraco?56:120,aparelhoFraco?56:120);
 geoHorizonte.rotateX(-Math.PI/2);
 var posH=geoHorizonte.attributes.position;
 var coresH=new Float32Array(posH.count*3);
 var corGrama=new THREE.Color(0x6da653), corSeca=new THREE.Color(0xd9b878),
  corLonge=new THREE.Color(0x5d7f72), corTmp=new THREE.Color();
 for(var hi=0;hi<posH.count;hi++){
  var hx=posH.getX(hi)+MUNDO.largura/2, hz=posH.getZ(hi)+MUNDO.altura/2;
  var ox=Math.max(0,-hx,hx-MUNDO.largura), oz=Math.max(0,-hz,hz-MUNDO.altura);
  var fora=Math.hypot(ox,oz);
  var alvo=1.2+Math.min(16,fora*0.035)
   +(2.6*Math.sin(hx*0.016+1.3)*Math.cos(hz*0.014)
    +1.6*Math.sin(hx*0.045)*Math.sin(hz*0.04+2.0))*suave(30,170,fora);
  var hh=misturar(-4,alvo,suave(0,20,fora));
  var drH=Math.abs(hx-centroRio(hz));
  if(fora>0&&drH<17) hh=misturar(-2.2,hh,suave(6,17,drH));
  posH.setY(hi,hh);
  corTmp.copy(corGrama);
  if(hz>MUNDO.altura) corTmp.lerp(corSeca,suave(0,90,hz-MUNDO.altura)*0.85);
  if(hx>MUNDO.largura) corTmp.lerp(corSeca,suave(0,90,hx-MUNDO.largura)*0.55);
  corTmp.lerp(corLonge,suave(120,520,fora)*0.8);
  corTmp.multiplyScalar(0.93+semear(Math.floor(hx/9)*31+Math.floor(hz/9)*17)*0.14);
  coresH[hi*3]=corTmp.r; coresH[hi*3+1]=corTmp.g; coresH[hi*3+2]=corTmp.b;
 }
 geoHorizonte.setAttribute('color',new THREE.BufferAttribute(coresH,3));
 geoHorizonte.computeVertexNormals();
 var horizonte=new THREE.Mesh(geoHorizonte,new THREE.MeshStandardMaterial(
  {vertexColors:true,roughness:1,flatShading:true}));
 horizonte.position.set(MUNDO.largura/2,0,MUNDO.altura/2);
 scene.add(horizonte);
 // ===== Agua de verdade =====
 // Lago com ondas e espuma na areia; Rio Jordao com CORRENTEZA correndo
 // rio abaixo. Shader leve injetado no MeshPhongMaterial (mantem brilho
 // do sol, especular e fog): so padrao animado por tempo no fragmento.
 T3.aguaUniforms=[];
 function materialAgua(tipo){ // tipo: 0 = lago, 1 = rio
  var mat=new THREE.MeshPhongMaterial({color:tipo?0x2b86c8:0x2f7fc4,transparent:true,
   opacity:0.84,shininess:170,specular:0xd8f2ff});
  var uniforms={uTempo:{value:0},uTipo:{value:tipo}};
  T3.aguaUniforms.push(uniforms);
  mat.onBeforeCompile=function(shader){
   shader.uniforms.uTempo=uniforms.uTempo;
   shader.uniforms.uTipo=uniforms.uTipo;
   shader.vertexShader='varying vec2 vUvAgua;\n'+shader.vertexShader.replace(
    '#include <uv_vertex>','#include <uv_vertex>\n vUvAgua=uv;');
   shader.fragmentShader=('uniform float uTempo;\nuniform float uTipo;\nvarying vec2 vUvAgua;\n'
    +shader.fragmentShader).replace(
    '#include <color_fragment>',
    ['#include <color_fragment>',
     '{',
     ' float brilho=0.0; float espuma=0.0;',
     ' if(uTipo>0.5){',
     '  // rio: faixas de correnteza descendo (v cresce rio abaixo)',
     '  float fluxo=sin(vUvAgua.y*7.0-uTempo*3.4+sin(vUvAgua.x*14.0)*1.4);',
     '  float fluxo2=sin(vUvAgua.y*17.0-uTempo*5.2+vUvAgua.x*22.0);',
     '  brilho=smoothstep(0.55,1.0,fluxo)*0.16+smoothstep(0.8,1.0,fluxo2)*0.12;',
     '  float borda=min(vUvAgua.x,1.0-vUvAgua.x);',
     '  espuma=smoothstep(0.17,0.0,borda)*(0.45+0.55*(0.5+0.5*sin(vUvAgua.y*26.0-uTempo*4.6)));',
     '  float meio=1.0-abs(vUvAgua.x-0.5)*2.0;',
     '  diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*0.78,meio*0.55);',
     ' }else{',
     '  // lago: aneis de onda abrindo + espuma batendo na areia',
     '  vec2 pc=vUvAgua-0.5;',
     '  float raio=length(pc)*2.0;',
     '  float onda=sin(raio*26.0-uTempo*2.6+sin(atan(pc.y,pc.x)*5.0+uTempo*0.7)*1.3);',
     '  brilho=smoothstep(0.6,1.0,onda)*0.13;',
     '  espuma=smoothstep(0.84,1.0,raio)*(0.4+0.6*(0.5+0.5*sin(raio*46.0-uTempo*3.4)));',
     '  diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*0.82,smoothstep(0.2,0.0,raio)*0.5);',
     ' }',
     ' diffuseColor.rgb+=brilho;',
     ' diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.0),clamp(espuma,0.0,1.0)*0.75);',
     '}'
    ].join('\n'));
  };
  return mat;
 }
 T3.aguaMat=materialAgua(0);
 var lago=new THREE.Mesh(new THREE.CircleGeometry(1,48),T3.aguaMat);
 lago.rotation.x=-Math.PI/2;
 lago.scale.set(LAGO.rx,LAGO.ry,1);
 lago.position.set(LAGO.x,NIVEL_LAGO,LAGO.y);
 scene.add(lago); T3.lago=lago;
 // rio: fita seguindo a curva, com uv (u = largura, v = rio abaixo)
 var pontosRio=[],uvRio=[];
 for(var rz=-180;rz<=MUNDO.altura+180;rz+=3){ // rio continua alem do mapa
  var centro=centroRio(rz);
  pontosRio.push([centro-6.2,rz],[centro+6.2,rz]);
  uvRio.push(0,rz/4, 1,rz/4);
 }
 var idxRio=[];
 for(var r=0;r<pontosRio.length/2-1;r++){
  var a=r*2; idxRio.push(a,a+1,a+2, a+1,a+3,a+2);
 }
 var geoRio=new THREE.BufferGeometry();
 var posRio=[];
 pontosRio.forEach(function(p){ posRio.push(p[0],NIVEL_RIO,p[1]); });
 geoRio.setAttribute('position',new THREE.Float32BufferAttribute(posRio,3));
 geoRio.setAttribute('uv',new THREE.Float32BufferAttribute(uvRio,2));
 geoRio.setIndex(idxRio);
 geoRio.computeVertexNormals();
 T3.rio=new THREE.Mesh(geoRio,materialAgua(1));
 scene.add(T3.rio);
 // espuma pulsante na margem do lago (dois aneis em fases opostas)
 T3.espumas=[];
 [0,Math.PI].forEach(function(fase){
  var esp=new THREE.Mesh(new THREE.RingGeometry(0.95,1.0,48),
   new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.3,depthWrite:false}));
  esp.rotation.x=-Math.PI/2;
  esp.scale.set(LAGO.rx,LAGO.ry,1);
  esp.position.set(LAGO.x,NIVEL_LAGO+0.06,LAGO.y);
  esp.userData.fase=fase;
  scene.add(esp); T3.espumas.push(esp);
 });
 T3.espuma=T3.espumas[0];
 // margens do rio: pedras e palmeiras acompanhando a curva
 (function(){
  var pedrasRio=[],segmentosRio=[],folhasRio=[],coresFolhaRio=[],tamarasRio=[];
  var posicoesRio=[];
  for(var mz=4;mz<MUNDO.altura-2;mz+=4.5){
   var cen=centroRio(mz);
   [-1,1].forEach(function(lado){
    var px=cen+lado*(7.4+semear(mz*3+lado)*2.2);
    var pz=mz+(semear(mz*5+lado)-0.5)*3;
    pedrasRio.push(matriz(px,alturaTerreno(px,pz)+0.22,pz,
     semear(mz+lado)*3,semear(mz*2+lado)*3,0,
     0.55+semear(mz*7+lado)*0.6,0.45+semear(mz*11+lado)*0.4,0.55+semear(mz*13+lado)*0.6));
   });
   if(Math.floor(mz/4.5)%3===0){
    var ladoP=(Math.floor(mz/4.5)%2===0)?-1:1;
    var tx=cen+ladoP*(9.8+semear(mz*17)*3), tz=mz+1;
    if(distCaminho(tx,tz)<3.4||!longeDeMissao(tx,tz,4.4)) continue;
    var th=alturaTerreno(tx,tz), escP=0.95+semear(mz*19)*0.4;
    var giroP=semear(mz*23)*Math.PI*2;
    var pal=dadosPalmeira(escP,giroP,Math.floor(mz*3)+17);
    pal.segmentos.forEach(function(seg){ segmentosRio.push(matrizLocal(tx,th,tz,seg)); });
    pal.folhas.forEach(function(folha){
     folhasRio.push(matrizLocal(tx,th,tz,folha));
     coresFolhaRio.push(new THREE.Color(folha.cor));
    });
    pal.tamaras.forEach(function(tam){ tamarasRio.push(matrizLocal(tx,th,tz,tam)); });
    posicoesRio.push({x:tx,y:tz,tipo:'palmeira-rio'});
   }
  }
  instanciar(new THREE.DodecahedronGeometry(0.8,0),
   material(0x9aa0a6,{flatShading:true}),pedrasRio);
  instanciar(geoArvore('segmentoPalmeira',function(){ return new THREE.CylinderGeometry(0.13,0.2,1.05,7); }),
   matArvore(0x8a6d45),segmentosRio);
  instanciar(geoArvore('folhaPalmeira',function(){ return new THREE.ConeGeometry(0.5,1,6); }),
   new THREE.MeshStandardMaterial({roughness:1,flatShading:true}),folhasRio,coresFolhaRio);
  instanciar(geoArvore('tamara',function(){ return new THREE.SphereGeometry(0.5,8,7); }),
   matArvore(0xc97a2b),tamarasRio);
  T3.posicoesPalmeirasRio=posicoesRio;
 })();
 // aneis de respingo nos pes de Jesus andando na agua do rio
 T3.respingos=[];
 [0,0.5].forEach(function(fase){
  var anelAgua=new THREE.Mesh(new THREE.RingGeometry(0.42,0.58,22),
   new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,depthWrite:false}));
  anelAgua.rotation.x=-Math.PI/2;
  anelAgua.visible=false;
  anelAgua.userData.fase=fase;
  scene.add(anelAgua); T3.respingos.push(anelAgua);
 });
 await respiroMontagem();
 construirDecoracao3D();
 await respiroMontagem();
 construirCasas3D();
 await respiroMontagem();
 construirMultidoes3D();
 construirLugares3D();
 // barcos e figueiras grandes
 [[142.8,115.6,0.7],[108.8,74.8,2.4],[149.6,122.4,1.2]].forEach(function(b){
  var barco=criarBarco3D();
  barco.position.set(b[0],NIVEL_LAGO-0.15,b[1]);
  barco.rotation.y=b[2];
  scene.add(barco);
 });
 [[210.8,176.8],[360.4,187]].forEach(function(f,fi){
  var fig=criarArvore3D(2.3,true,77+fi*31);
  // tronco ao lado do ponto da missao; a copa larga cobre Natanael/Zaqueu
  fig.position.set(f[0]+1.6,alturaTerreno(f[0]+1.6,f[1]-1.1),f[1]-1.1);
  scene.add(fig);
 });
 await respiroMontagem();
 // templo de Jerusalem (plataforma + colunas) e poco de Sicar
 construirTemplo3D();
 var poco=new THREE.Group();
 var anel=new THREE.Mesh(new THREE.CylinderGeometry(1.15,1.3,0.85,12,1,true),material(0x9a8a72));
 anel.position.y=0.42; anel.castShadow=true; poco.add(anel);
 [-1.05,1.05].forEach(function(x){
  var poste=new THREE.Mesh(new THREE.CylinderGeometry(0.09,0.11,2.2,7),material(0x6b4a2e));
  poste.position.set(x,1.1,0); poste.castShadow=true; poco.add(poste);
 });
 var travessa=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.07,2.4,7),material(0x6b4a2e));
 travessa.rotation.z=Math.PI/2; travessa.position.y=2.15; poco.add(travessa);
 poco.position.set(299.2,alturaTerreno(299.2,176.8),176.8);
 scene.add(poco);
 // nuvens 3D andando (esferas achatadas instanciadas num grupo)
 T3.nuvens=new THREE.Group();
 var matNuvem=new THREE.MeshStandardMaterial({color:0xffffff,roughness:1,
  transparent:true,opacity:0.92,flatShading:true});
 var bolhasNuvem=[];
 for(var n=0;n<16;n++){
  var nx=semear(n+31)*(MUNDO.largura+280)-140, ny=56+semear(n+41)*30, nz=semear(n+51)*(MUNDO.altura+280)-140;
  var nr=3.5+semear(n+61)*4;
  bolhasNuvem.push(matriz(nx,ny,nz,0,0,0,nr*1.5,nr*0.55,nr));
  bolhasNuvem.push(matriz(nx+nr*1.2,ny-nr*0.12,nz,0,0,0,nr,nr*0.45,nr*0.8));
  bolhasNuvem.push(matriz(nx-nr*1.15,ny-nr*0.08,nz+1,0,0,0,nr*0.85,nr*0.42,nr*0.75));
 }
 var imNuvens=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),matNuvem,bolhasNuvem.length);
 bolhasNuvem.forEach(function(m,i){ imNuvens.setMatrixAt(i,m); });
 T3.nuvens.add(imNuvens);
 scene.add(T3.nuvens);
 // montanhas do horizonte: duas fileiras em volta do mundo, NITIDAS
 // (sem nevoa apagando) — fileira de tras alta e azulada com topo claro,
 // fileira da frente mais baixa e verde. De noite viram silhueta, no
 // por do sol pegam a luz laranja. Tudo instanciado: leve no celular.
 function fileiraMontanhas(quantas,distMin,distMax,altMin,altMax,larMin,larMax,matiz,sat,lumMin,lumMax,semente,topos){
  var mats=[],cores=[],matsTopo=[];
  for(var mm=0;mm<quantas;mm++){
   var lado=mm%4, t=(mm/quantas*4)%1+ (semear(mm+semente)-0.5)*0.06;
   var d=distMin+semear(mm+semente+10)*(distMax-distMin);
   var mx,mz;
   if(lado===0){ mx=t*(MUNDO.largura+2*d)-d; mz=-d; }
   else if(lado===1){ mx=t*(MUNDO.largura+2*d)-d; mz=MUNDO.altura+d; }
   else if(lado===2){ mx=-d; mz=t*(MUNDO.altura+2*d)-d; }
   else{ mx=MUNDO.largura+d; mz=t*(MUNDO.altura+2*d)-d; }
   var mh=altMin+semear(mm+semente+20)*(altMax-altMin);
   var ml=larMin+semear(mm+semente+30)*(larMax-larMin);
   var giro=semear(mm+semente+40)*3;
   mats.push(matriz(mx,mh/2-4,mz,0,giro,0,ml,mh,ml*(0.8+semear(mm+semente+50)*0.4)));
   cores.push(new THREE.Color().setHSL(matiz,sat,lumMin+semear(mm+semente+60)*(lumMax-lumMin)));
   if(topos){
    var hc=mh*0.36;
    matsTopo.push(matriz(mx,mh-4-hc/2,mz,0,giro,0,ml*0.37,hc,ml*0.37));
   }
  }
  var im=instanciar(new THREE.ConeGeometry(1,1,7),
   new THREE.MeshStandardMaterial({roughness:1,flatShading:true,fog:false}),mats,cores,false);
  if(im) im.receiveShadow=false;
  if(matsTopo.length){
   var imTopo=instanciar(new THREE.ConeGeometry(1,1,7),
    new THREE.MeshStandardMaterial({color:0xdfe8ee,roughness:0.9,flatShading:true,fog:false}),
    matsTopo,null,false);
   if(imTopo) imTopo.receiveShadow=false;
  }
 }
 fileiraMontanhas(56,175,265,58,108,58,98,0.58,0.3,0.4,0.52,71,true);
 fileiraMontanhas(46,72,122,30,58,32,54,0.36,0.34,0.29,0.4,271,false);
 // personagens e objetos dinamicos
 T3.jesus=criarPessoa3D('#f5efe0',true);
 scene.add(T3.jesus.grupo);
 T3.npc=null; T3.nomeNpc=null;
 T3.ovelha=criarOvelha3D(); T3.ovelha.visible=false; scene.add(T3.ovelha);
 T3.ovelhasLivres=[];
 for(var ol=0;ol<2;ol++){
  var ovMesh=criarOvelha3D(); ovMesh.visible=false;
  scene.add(ovMesh); T3.ovelhasLivres.push(ovMesh);
 }
 T3.lobos=[];
 for(var l=0;l<5;l++){
  var lobo=criarLobo3D(); lobo.grupo.visible=false;
  scene.add(lobo.grupo); T3.lobos.push(lobo);
 }
 T3.barcoMissao=criarBarco3D();
 T3.barcoMissao.visible=false;
 T3.barcoMissao.scale.set(1.5,1.5,1.5);
 scene.add(T3.barcoMissao);
 // rajadas de vento (pontos brancos correndo) p/ tempestade e aguas
 var posVento=[];
 for(var v=0;v<130;v++) posVento.push((semear(v+7)-0.5)*46,semear(v+17)*5+0.4,(semear(v+27)-0.5)*46);
 var geoVento=new THREE.BufferGeometry();
 geoVento.setAttribute('position',new THREE.Float32BufferAttribute(posVento,3));
 T3.ventoPontos=new THREE.Points(geoVento,new THREE.PointsMaterial(
  {color:0xffffff,size:0.32,transparent:true,opacity:0}));
 T3.ventoPontos.visible=false;
 scene.add(T3.ventoPontos);
 await respiroMontagem();
 T3.frutiferas=FRUTIFERAS.map(function(arvore,indiceFrutifera){
  var mesh=criarFrutifera3D(arvore.esc,indiceFrutifera);
  mesh.position.set(arvore.x,alturaChao(arvore.x,arvore.y),arvore.y);
  scene.add(mesh);
  return mesh;
 });
 sincronizarFrutiferas3D();
 construirNpcs3D();
 construirEasterEggs3D();
 // fogueira do acampamento (acende ao acampar, fica no local)
 T3.fogueira=(function(){
  var g=new THREE.Group();
  for(var l=0;l<6;l++){
   var lenha=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.09,1.15,6),
    material(0x5a3d24));
   var ang=l/6*Math.PI*2;
   lenha.position.set(Math.cos(ang)*0.32,0.16,Math.sin(ang)*0.32);
   lenha.rotation.z=Math.PI/2.4; lenha.rotation.y=-ang;
   lenha.castShadow=true; g.add(lenha);
   var pedraF=new THREE.Mesh(new THREE.DodecahedronGeometry(0.17,0),
    material(0x8d9299,{flatShading:true}));
   pedraF.position.set(Math.cos(ang+0.5)*0.78,0.12,Math.sin(ang+0.5)*0.78);
   g.add(pedraF);
  }
  var chama=new THREE.Mesh(new THREE.ConeGeometry(0.42,1.15,9),
   new THREE.MeshBasicMaterial({color:0xff8a2a,transparent:true,opacity:0.92}));
  chama.position.y=0.78; g.add(chama);
  var chamaClara=new THREE.Mesh(new THREE.ConeGeometry(0.24,0.78,8),
   new THREE.MeshBasicMaterial({color:0xffd94d,transparent:true,opacity:0.95}));
  chamaClara.position.y=0.72; g.add(chamaClara);
  var brilho=new THREE.Mesh(new THREE.SphereGeometry(1.5,12,9),
   new THREE.MeshBasicMaterial({color:0xffb84d,transparent:true,opacity:0.16,
    depthWrite:false}));
  brilho.position.y=0.8; g.add(brilho);
  g.userData.chama=chama;
  g.userData.fogueira=true;
  g.visible=false;
  scene.add(g);
  return g;
 })();
 T3.itensGrupo=new THREE.Group(); scene.add(T3.itensGrupo);
 T3.itensMeshes=[];
 // o que Jesus carrega nas maos (posicionado na frente dele a cada quadro)
 T3.carga=new THREE.Group();
 T3.carga.visible=false;
 T3.carga.userData={tipo:'carga-item',quantidade:0,modelo:null};
 scene.add(T3.carga);
 // Sem luz/feixe na missao (David pediu tirar): so o diamante
 // pequeno e o anel no chao marcam o objetivo, junto do nome da
 // missao que some e da seta discreta de borda. Nada de luz.
 T3.marcador=new THREE.Group();
 T3.marcadorDiamante=new THREE.Mesh(new THREE.OctahedronGeometry(0.55),
  new THREE.MeshStandardMaterial({color:0xffd94d,emissive:0xa87800,roughness:0.3}));
 T3.marcadorDiamante.position.y=3.4; T3.marcador.add(T3.marcadorDiamante);
 var anelMarc=new THREE.Mesh(new THREE.RingGeometry(1.15,1.5,26),
  new THREE.MeshBasicMaterial({color:0xffd94d,transparent:true,opacity:0.75,depthWrite:false}));
 anelMarc.rotation.x=-Math.PI/2; anelMarc.position.y=0.14; T3.marcador.add(anelMarc);
 scene.add(T3.marcador);
 sincronizarMissao3D();
 sincronizarOvelhasLivres3D();
}
function construirDecoracao3D(){
 // Arvores novas instanciadas por parte: 1 InstancedMesh para todos os
 // troncos, 1 para os galhos, 1 para as copas, 1 para os segmentos de
 // palmeira, 1 para as folhas e 1 para as tamaras — celular agradece.
 var troncos=[],galhos=[],copas=[],coresCopa=[],pedras=[],arbustos=[],coresArb=[];
 var palmeiraSegmentos=[],palmeiraFolhas=[],coresFolha=[],tamaras=[];
 var gramas=[],flores=[],coresFlor=[];
 var stats={comuns:0,palmeiras:0,palmeirasRio:0,posicoes:[]};
 function casaMuitoPerto(x,y){
  for(var i=0;i<CASAS.length;i++)
   if(Math.hypot(CASAS[i].x-x,CASAS[i].y-y)<4.2) return true;
  return false;
 }
 DECOR.forEach(function(d,i){
  var h=alturaTerreno(d.x,d.y);
  var giro=semear(i+401)*Math.PI*2;
  if(d.tipo==='arvore'){
   if(casaMuitoPerto(d.x,d.y)) return; // tronco nao atravessa telhado
   var pertoAgua=Math.hypot((d.x-LAGO.x)/88.4,(d.y-LAGO.y)/59.5)<1.25
    ||Math.abs(d.x-centroRio(d.y))<18;
   if(pertoAgua){
    // palmeira: tronco curvo segmentado + folhas em leque caindo
    var pal=dadosPalmeira(d.esc,giro,i*7+11);
    pal.segmentos.forEach(function(seg){
     palmeiraSegmentos.push(matrizLocal(d.x,h,d.y,seg));
    });
    pal.folhas.forEach(function(folha){
     palmeiraFolhas.push(matrizLocal(d.x,h,d.y,folha));
     coresFolha.push(new THREE.Color(folha.cor));
    });
    pal.tamaras.forEach(function(tam){
     tamaras.push(matrizLocal(d.x,h,d.y,tam));
    });
    stats.palmeiras++;
    stats.posicoes.push({x:d.x,y:d.y,tipo:'palmeira'});
   }else{
    // arvore comum: tronco afunilando + 3-5 galhos + copa achatada
    var arv=dadosArvore(d.esc,giro,i*7+5,false);
    troncos.push(matrizLocal(d.x,h,d.y,arv.tronco));
    arv.galhos.forEach(function(galho){
     galhos.push(matrizLocal(d.x,h,d.y,galho));
    });
    arv.copas.forEach(function(copa){
     copas.push(matrizLocal(d.x,h,d.y,copa));
     coresCopa.push(new THREE.Color(copa.cor));
    });
    stats.comuns++;
    stats.posicoes.push({x:d.x,y:d.y,tipo:'comum'});
   }
  }else if(d.tipo==='pedra'){
   pedras.push(matriz(d.x,h+0.3*d.esc,d.y,giro,giro*2,0,0.95*d.esc,0.7*d.esc,0.85*d.esc));
  }else{
   arbustos.push(matriz(d.x,h+0.5*d.esc,d.y,0,giro,0,0.85*d.esc,0.65*d.esc,0.85*d.esc));
   coresArb.push(new THREE.Color().setHSL(0.32,0.4,0.3+semear(i+431)*0.12));
  }
 });
 // tufos de grama e flores espalhados (fora da agua e do deserto)
 for(var gi=0;gi<(qualidadeFraca()?650:1400);gi++){
  var gx=4+semear(gi+1001)*(MUNDO.largura-8), gz=4+semear(gi+1101)*(MUNDO.altura-8);
  if(naAguaOuMargem(gx,gz,0.9)||ehDeserto(gx,gz)) continue;
  if(distCaminho(gx,gz)<2.4) continue;
  var gh=alturaTerreno(gx,gz);
  if(gi%4===0){
   flores.push(matriz(gx,gh+0.32,gz,0,0,0,0.13,0.13,0.13));
   coresFlor.push(new THREE.Color(['#e86a8a','#ffd94d','#ffffff','#c94f6d'][gi%4]));
  }else{
   gramas.push(matriz(gx,gh+0.3,gz,(semear(gi+1201)-0.5)*0.5,semear(gi+1301)*3,0,0.3,0.62,0.3));
  }
 }
 instanciar(geoArvore('tronco',function(){ return new THREE.CylinderGeometry(0.16,0.34,2.3,8); }),
  matArvore(0x6b4a2e),troncos);
 var imGalhos=instanciar(geoArvore('galho',function(){ return new THREE.CylinderGeometry(0.045,0.11,1.5,6); }),
  matArvore(0x5d4028),galhos,undefined,!qualidadeFraca());
 instanciar(geoArvore('copa',function(){ return new THREE.IcosahedronGeometry(1,0); }),
  new THREE.MeshStandardMaterial({roughness:1,flatShading:true}),copas,coresCopa);
 instanciar(geoArvore('segmentoPalmeira',function(){ return new THREE.CylinderGeometry(0.13,0.2,1.05,7); }),
  matArvore(0x8a6d45),palmeiraSegmentos);
 var imFolhas=instanciar(geoArvore('folhaPalmeira',function(){ return new THREE.ConeGeometry(0.5,1,6); }),
  new THREE.MeshStandardMaterial({roughness:1,flatShading:true}),palmeiraFolhas,coresFolha,!qualidadeFraca());
 instanciar(geoArvore('tamara',function(){ return new THREE.SphereGeometry(0.5,8,7); }),
  matArvore(0xc97a2b),tamaras,undefined,!qualidadeFraca());
 instanciar(new THREE.DodecahedronGeometry(0.8,0),
  material(0x8d9299,{flatShading:true}),pedras);
 var imArbustos=instanciar(new THREE.IcosahedronGeometry(1,0),
  new THREE.MeshStandardMaterial({roughness:1,flatShading:true}),arbustos,coresArb,!qualidadeFraca());
 var imGramas=instanciar(new THREE.ConeGeometry(0.5,1,5),material(0x5d9e4a,{flatShading:true}),gramas,false);
 var imFlores=instanciar(new THREE.SphereGeometry(1,7,6),material(0xffffff),flores,coresFlor,false);
 // decoracao miuda: primeira a sair se o fps apertar (qualidade adaptativa)
 T3.decorLeve=[imGalhos,imFolhas,imArbustos,imGramas,imFlores].filter(Boolean);
 stats.troncos=troncos.length; stats.galhos=galhos.length; stats.copas=copas.length;
 stats.segmentosPalmeira=palmeiraSegmentos.length;
 stats.folhasPalmeira=palmeiraFolhas.length; stats.tamaras=tamaras.length;
 stats.frutiferas=FRUTIFERAS.length;
 stats.palmeirasRio=(T3.posicoesPalmeirasRio||[]).length;
 stats.posicoes=stats.posicoes.concat(T3.posicoesPalmeirasRio||[]);
 T3.statsArvores=stats;
}
function construirCasas3D(){
 // cada parte da casa vira UM InstancedMesh para todas as casas (performance)
 var partes={parede:[],telhado:[],parapeito:[],porta:[],janela:[],viga:[],degrau:[],jarro:[]};
 var coresParede=[];
 CASAS.forEach(function(casa,ci){
  var h=alturaTerreno(casa.x,casa.y);
  casa.altura=h;
  casa.giro=semear(ci*7+3)*Math.PI*2;
  var base=matriz(casa.x,h,casa.y,0,casa.giro,0,casa.esc,casa.esc,casa.esc);
  function parte(nome,local){ partes[nome].push(base.clone().multiply(local)); }
  parte('parede',matriz(0,1.3,0));
  coresParede.push(new THREE.Color().setHSL(0.1,0.38,0.68+semear(ci+501)*0.14));
  parte('telhado',matriz(0,2.74,0));
  parte('parapeito',matriz(0,3.02,1.98)); parte('parapeito',matriz(0,3.02,-1.98));
  parte('parapeito',matriz(2.38,3.02,0,0,Math.PI/2,0));
  parte('parapeito',matriz(-2.38,3.02,0,0,Math.PI/2,0));
  parte('porta',matriz(-0.7,0.88,1.83));
  parte('janela',matriz(1.25,1.7,1.83));
  parte('janela',matriz(1.25,1.7,-1.83));
  for(var v=0;v<5;v++) parte('viga',matriz(-1.8+v*0.9,2.5,1.95,Math.PI/2,0,0));
  for(var d=0;d<5;d++) parte('degrau',matriz(-2.85,0.28+d*0.56,1.5-d*0.62));
  parte('jarro',matriz(0.25,0.42,2.15));
 });
 instanciar(new THREE.BoxGeometry(4.4,2.6,3.6),
  new THREE.MeshStandardMaterial({roughness:1}),partes.parede,coresParede);
 instanciar(new THREE.BoxGeometry(4.95,0.28,4.15),material(0xc9a877),partes.telhado);
 instanciar(new THREE.BoxGeometry(4.95,0.34,0.22),material(0xb08d5c),partes.parapeito);
 instanciar(new THREE.BoxGeometry(0.98,1.76,0.12),material(0x5a3d24),partes.porta);
 T3.janelasMat=new THREE.MeshBasicMaterial({color:0xffe2a8});
 instanciar(new THREE.BoxGeometry(0.66,0.66,0.1),
  T3.janelasMat,partes.janela,undefined,false);
 instanciar(new THREE.CylinderGeometry(0.09,0.09,0.7,6),material(0x6b4a2e),partes.viga,undefined,!qualidadeFraca());
 instanciar(new THREE.BoxGeometry(0.95,0.24,0.68),material(0xbfae8d),partes.degrau,undefined,!qualidadeFraca());
 instanciar(new THREE.CylinderGeometry(0.2,0.34,0.84,9),material(0xa85f3a),partes.jarro,undefined,!qualidadeFraca());
}
function matrizesMultidao(membro){
 var giro=membro.giro;
 return {
  tunica:matriz(membro.x,membro.h+(membro.sentado?0.5:0.85)*membro.esc,membro.z,
   0,giro,0,membro.esc,(membro.sentado?0.72:1.15)*membro.esc,membro.esc),
  cabeca:matriz(membro.x,membro.h+(membro.sentado?1.18:1.78)*membro.esc,membro.z,
   0,giro,0,membro.esc,membro.esc,membro.esc),
  cabelo:matriz(membro.x-Math.sin(giro)*0.05,
   membro.h+(membro.sentado?1.26:1.86)*membro.esc,
   membro.z-Math.cos(giro)*0.05,0,giro,0,membro.esc,membro.esc,membro.esc)};
}
function construirMultidoes3D(){
 var tunicas=[],coresTunica=[],cabecas=[],cabelos=[],membros=[];
 var cores=['#8a6d3b','#5b7a3a','#7a3b69','#3a6b8a','#a04a3a','#6b4a2e','#4a6b8a'];
 MULTIDOES.forEach(function(mult,mi){
  for(var k=0;k<14;k++){
   var x=mult[0], z=mult[1];
   for(var tm=0;tm<40;tm++){
    x=mult[0]-6+semear(k*3+mult[0]+mi+tm*7)*12;
    z=mult[1]-4+semear(k*3+mult[1]+mi+tm*11)*8;
    if(naAguaOuMargem(x,z,1.3)) continue;
    if(membros.some(function(o){ return o.multidao===mi&&
        Math.hypot(o.x-x,o.z-z)<1.35; })) continue;
    break;
   }
   var membro={x:x,z:z,h:alturaChao(x,z),sentado:k%3!==0,
    esc:0.92+semear(k+mi*20)*0.16,giro:semear(k*7+mi)*Math.PI*2,
    multidao:mi,olhandoJesus:false};
   membro.giroBase=membro.giro;
   membros.push(membro);
   var ms=matrizesMultidao(membro);
   tunicas.push(ms.tunica); cabecas.push(ms.cabeca); cabelos.push(ms.cabelo);
   coresTunica.push(new THREE.Color(cores[(k+mi)%cores.length]));
  }
 });
 T3.multidoes={membros:membros,
  tunicas:instanciar(new THREE.CylinderGeometry(0.3,0.52,1.15,9),
   new THREE.MeshStandardMaterial({roughness:1}),tunicas,coresTunica,!qualidadeFraca()),
  cabecas:instanciar(new THREE.SphereGeometry(0.2,10,8),material(0xc98d5f),cabecas,undefined,!qualidadeFraca()),
  cabelos:instanciar(new THREE.SphereGeometry(0.215,10,8),material(0x3a2a1a),cabelos,undefined,!qualidadeFraca())};
}
// A multidao se vira para Jesus quando ele chega perto do sermao.
function atualizarMultidoes3D(dt){
 if(!T3||!T3.multidoes||!J) return;
 var algumaPerto=false;
 for(var mi=0;mi<MULTIDOES.length;mi++)
  if(distancia(J.x,J.y,MULTIDOES[mi][0],MULTIDOES[mi][1])<42){ algumaPerto=true; break; }
 if(!algumaPerto) return; // longe: nem mexe nas matrizes
 var mudou=false;
 T3.multidoes.membros.forEach(function(membro,i){
  var mult=MULTIDOES[membro.multidao];
  var perto=distancia(J.x,J.y,mult[0],mult[1])<13;
  var alvo=perto?Math.atan2(J.x-membro.x,J.y-membro.z):membro.giroBase;
  var diferenca=anguloCurto(membro.giro,alvo);
  if(Math.abs(diferenca)>0.01){
   membro.giro+=diferenca*Math.min(1,dt*3.2);
   var ms=matrizesMultidao(membro);
   T3.multidoes.tunicas.setMatrixAt(i,ms.tunica);
   T3.multidoes.cabecas.setMatrixAt(i,ms.cabeca);
   T3.multidoes.cabelos.setMatrixAt(i,ms.cabelo);
   mudou=true;
  }
  membro.olhandoJesus=perto&&Math.abs(anguloCurto(membro.giro,alvo))<0.35;
 });
 if(mudou){
  [T3.multidoes.tunicas,T3.multidoes.cabecas,T3.multidoes.cabelos].forEach(function(im){
   if(im.instanceMatrix) im.instanceMatrix.needsUpdate=true;
  });
 }
}
function construirLugares3D(){
 var postes=[];
 LUGARES.forEach(function(l){
  var h=alturaTerreno(l.x,l.y);
  postes.push(matriz(l.x,h+1.5,l.y));
  var placa=textoSprite(l.nome,'rgba(58,38,20,0.92)','#ffe9b0',8.6,2.15);
  placa.position.set(l.x,h+3.6,l.y);
  T3.scene.add(placa);
 });
 instanciar(new THREE.CylinderGeometry(0.11,0.14,3,7),material(0x6b4a2e),postes);
}
function construirTemplo3D(){
 // Templo imponente, mas SEM colisao nova: o patio continua atravessavel
 // para as missoes de Jerusalem (mesas, tributo, viuva) nao travarem.
 var g=new THREE.Group();
 var pedra=material(0xe6dcc2), pedraEscura=material(0xcbbfa2);
 var dourado=material(0xf2c134,{emissive:0x775a00,metalness:0.45,roughness:0.4});
 function peca(geo,mat,x,y,z){
  var mesh=new THREE.Mesh(geo,mat);
  mesh.position.set(x,y,z); mesh.castShadow=!qualidadeFraca(); mesh.receiveShadow=true;
  g.add(mesh); return mesh;
 }
 // patio amplo em dois niveis
 peca(new THREE.BoxGeometry(27,0.7,23),pedraEscura,0,0.35,2.5);
 peca(new THREE.BoxGeometry(21,1.4,16),pedraEscura,0,0.7,0.5);
 // escadaria larga ao sul (para o patio)
 for(var d=0;d<4;d++)
  peca(new THREE.BoxGeometry(9-d*0.7,0.34,1.05),pedra,0,0.18+d*0.3,13.6-d*0.95);
 // predio principal + teto + frontao
 peca(new THREE.BoxGeometry(13,5.5,9),pedra,0,4.15,-2.5);
 peca(new THREE.BoxGeometry(14.4,0.75,10.4),material(0xb08d5c),0,7.28,-2.5);
 var frontao=peca(new THREE.CylinderGeometry(0.1,7.4,2.1,3),pedra,0,8.6,1.9);
 frontao.rotation.y=Math.PI; frontao.scale.set(1,1,0.32);
 // colunatas: frente (8) e laterais do patio (5 de cada lado)
 var colunas=0;
 for(var i=0;i<8;i++){
  peca(new THREE.CylinderGeometry(0.42,0.5,5.8,10),pedra,-8.75+i*2.5,4.3,3.6);
  peca(new THREE.BoxGeometry(1.05,0.42,1.05),pedraEscura,-8.75+i*2.5,7.35,3.6);
  colunas++;
 }
 [-11.5,11.5].forEach(function(xLado){
  for(var j=0;j<5;j++){
   peca(new THREE.CylinderGeometry(0.38,0.46,4.6,9),pedra,xLado,3.0,-3+j*3.4);
   peca(new THREE.BoxGeometry(4.6,0.4,0.9),material(0xb08d5c),xLado,5.45,3.8);
   colunas++;
  }
 });
 // porta dourada + veu roxo e carmesim atras das colunas
 peca(new THREE.BoxGeometry(2.7,4.5,0.3),dourado,0,3.65,2.05);
 peca(new THREE.BoxGeometry(5.6,4.9,0.18),material(0x5b2d6b),0,3.85,1.55);
 peca(new THREE.BoxGeometry(5.6,0.55,0.2),material(0xa31621),0,6.05,1.55);
 // altar no patio, com chifres e fogo
 peca(new THREE.BoxGeometry(2.6,1.25,2.6),pedraEscura,-6.5,1.95,8.2);
 [[-7.55,7.15],[-5.45,7.15],[-7.55,9.25],[-5.45,9.25]].forEach(function(p){
  peca(new THREE.ConeGeometry(0.2,0.62,7),pedra,p[0],2.85,p[1]);
 });
 var fogo=peca(new THREE.ConeGeometry(0.62,1.15,9),
  new THREE.MeshBasicMaterial({color:0xff8a2a}),-6.5,3.15,8.2);
 fogo.castShadow=false;
 // torres nos cantos, com ameias
 [-10.6,10.6].forEach(function(xTorre){
  peca(new THREE.BoxGeometry(3.1,9.2,3.1),pedra,xTorre,4.6,-5.5);
  peca(new THREE.BoxGeometry(3.7,0.55,3.7),pedraEscura,xTorre,9.45,-5.5);
  for(var a=0;a<4;a++)
   peca(new THREE.BoxGeometry(0.55,0.8,0.55),pedra,
    xTorre-1.35+(a%2)*2.7,10.05,-5.5-1.35+Math.floor(a/2)*2.7);
  peca(new THREE.BoxGeometry(0.7,1.25,0.14),
   new THREE.MeshBasicMaterial({color:0xffd98a}),xTorre,6.8,-3.9);
 });
 g.position.set(413.1,alturaTerreno(413.1,105.4),105.4);
 g.scale.set(1.54,1.46,1.54);
 g.rotation.y=-0.35;
 g.userData.templo={colunas:colunas,degraus:4,torres:2,altar:true,veu:true,
  portaDourada:true,patio:true};
 T3.templo=g;
 T3.scene.add(g);
}
// Ceu/luz por hora do dia, interpolando entre marcos: noite azul com
// estrelas, amanhecer dourado (6h), meio-dia claro, entardecer laranja
// (18h). Sol e lua atravessam o ceu; a sombra acompanha o sol.
var MARCOS_DIA=[
 {h:0, topo:0x0a1730,baixo:0x2a3a5f,fog:0x1c2c47,amb:0.42,sol:0.5, corSol:0xbcd2ff},
 {h:5, topo:0x0d1d38,baixo:0x33456b,fog:0x22334f,amb:0.45,sol:0.5, corSol:0xc4d6ff},
 {h:6, topo:0x3a6ba8,baixo:0xf2b879,fog:0xd9b48f,amb:0.62,sol:0.85,corSol:0xffc98a},
 {h:8, topo:0x4fa8e0,baixo:0xd8eef8,fog:0xcfe4f2,amb:0.85,sol:1.25,corSol:0xfff2d8},
 {h:12,topo:0x3f9fe0,baixo:0xe2f4fb,fog:0xd6ecf6,amb:0.92,sol:1.38,corSol:0xffffff},
 {h:17,topo:0x4a90cc,baixo:0xf0d9ae,fog:0xdcc39e,amb:0.8, sol:1.1, corSol:0xffe0ae},
 {h:18,topo:0x3a5a96,baixo:0xf28a4a,fog:0xc98a62,amb:0.62,sol:0.8, corSol:0xff9a4a},
 {h:19.5,topo:0x16264a,baixo:0x4a4a6b,fog:0x2c3852,amb:0.48,sol:0.55,corSol:0xc4cdea},
 {h:21,topo:0x0a1730,baixo:0x2a3a5f,fog:0x1c2c47,amb:0.42,sol:0.5, corSol:0xbcd2ff},
 {h:24,topo:0x0a1730,baixo:0x2a3a5f,fog:0x1c2c47,amb:0.42,sol:0.5, corSol:0xbcd2ff}];
function misturarCor(c1,c2,t){
 var r=Math.round(((c1>>16)&255)+(((c2>>16)&255)-((c1>>16)&255))*t);
 var g=Math.round(((c1>>8)&255)+(((c2>>8)&255)-((c1>>8)&255))*t);
 var b=Math.round((c1&255)+((c2&255)-(c1&255))*t);
 return (r<<16)|(g<<8)|b;
}
function aplicarHoraDoDia(hora){
 if(!T3) return;
 var a=MARCOS_DIA[0],b=MARCOS_DIA[MARCOS_DIA.length-1];
 for(var i=0;i<MARCOS_DIA.length-1;i++){
  if(hora>=MARCOS_DIA[i].h&&hora<=MARCOS_DIA[i+1].h){
   a=MARCOS_DIA[i]; b=MARCOS_DIA[i+1]; break;
  }
 }
 var t=(b.h-a.h)>0?(hora-a.h)/(b.h-a.h):0;
 T3.ceuMat.uniforms.topo.value.set(misturarCor(a.topo,b.topo,t));
 T3.ceuMat.uniforms.baixo.value.set(misturarCor(a.baixo,b.baixo,t));
 T3.scene.fog.color.set(misturarCor(a.fog,b.fog,t));
 T3.ambiente.intensity=misturar(a.amb,b.amb,t);
 T3.sol.intensity=misturar(a.sol,b.sol,t);
 T3.sol.color.set(misturarCor(a.corSol,b.corSol,t));
 var noite=ehNoiteJogo(hora);
 // sol nasce no leste (6h), a pino ao meio-dia, se poe no oeste (18h)
 var angSol=(hora-6)/12*Math.PI;
 var solAcima=Math.sin(angSol)>-0.06;
 T3.solDisco.visible=solAcima;
 // direcao no ceu; a posicao final acompanha a camera no loop, para o
 // sol/lua nunca sumirem alem do horizonte em nenhum canto do mapa
 T3.solDir={x:Math.cos(angSol)*0.92,y:Math.max(-0.03,Math.sin(angSol)*0.55),z:-0.39};
 T3.solDisco.material.color.set(hora>16.5||hora<7.5?0xffa04a:0xffd94d);
 // lua faz o caminho contrario a noite
 var angLua=((hora+24-18)%24)/12*Math.PI;
 T3.luaDisco.visible=noite||Math.sin(angLua)>0.25;
 T3.luaDir={x:Math.cos(angLua)*0.92,y:Math.max(-0.03,Math.sin(angLua)*0.53),z:-0.39};
 T3.estrelas.visible=noite;
 T3.nuvens.visible=!noite&&QUALIDADE_JESUS.nivel<2;
 if(T3.janelasMat)
  T3.janelasMat.color.set(noite?0xffc94d:0xd8e4ea); // janelas acesas a noite
 T3.horaVisual=hora;
 T3.anguloSol=angSol;
}
function aplicarAmbiente(noite){
 aplicarHoraDoDia(noite?21.5:(J?J.horaJogo:8));
}
function construirNpcs3D(){
 T3.npcsAmbiente=NPCS_AMBIENTE.map(function(npc){
  var pessoa=criarPessoa3D(npc.cor,false);
  pessoa.grupo.scale.set(npc.esc,npc.esc,npc.esc);
  pessoa.grupo.traverse(function(obj){ obj.castShadow=false; }); // leve no celular
  pessoa.grupo.position.set(npc.x,alturaChao(npc.x,npc.y),npc.y);
  pessoa.grupo.userData.npcAmbiente=npc.tipo;
  if(npc.tipo==='conversa'){
   var balao=textoSprite('💬','rgba(255,252,244,0.94)','#26303a',1.15,0.58);
   balao.position.y=2.35;
   pessoa.grupo.add(balao);
   pessoa.balao=balao;
  }
  if(npc.tipo==='jarro'){
   var jarro=criarModeloItem3D('jarro');
   jarro.scale.set(0.62,0.62,0.62);
   jarro.position.set(0,0.72,0.5);
   pessoa.grupo.add(jarro);
   pessoa.jarroMesh=jarro;
  }
  T3.scene.add(pessoa.grupo);
  return pessoa;
 });
 // soldados romanos patrulhando (ambiente, nao atacam)
 T3.soldados=estadoInicialSoldados().map(function(soldado){
  var mesh=criarSoldado3D();
  mesh.grupo.position.set(soldado.x,alturaChao(soldado.x,soldado.y),soldado.y);
  T3.scene.add(mesh.grupo);
  return mesh;
 });
 // religiosos andando: fariseus/escribas em dupla + sacerdotes no templo
 T3.religiosos=RELIGIOSOS.map(function(rel){
  var pessoa=criarReligioso3D(rel);
  pessoa.grupo.position.set(rel.x,alturaChao(rel.x,rel.y)+(rel.alturaExtra||0),rel.y);
  if(rel.dupla>=0){
   var balao=textoSprite('💬','rgba(255,252,244,0.94)','#26303a',1.15,0.58);
   balao.position.y=2.45; balao.visible=false;
   pessoa.grupo.add(balao);
   pessoa.balao=balao;
  }
  T3.scene.add(pessoa.grupo);
  return pessoa;
 });
 // estandartes romanos: Jerusalem (2) e posto de impostos
 T3.estandartes=[[425,136],[401.2,117.3],[149.6,183.6]].map(function(p){
  var estandarte=criarEstandarte3D();
  estandarte.position.set(p[0],alturaChao(p[0],p[1]),p[1]);
  estandarte.rotation.y=0.5;
  T3.scene.add(estandarte);
  return estandarte;
 });
 // posto de impostos perto de Cafarnaum: mesa, coletores, sacos, fila
 var posto=new THREE.Group();
 var mesaPosto=criarModeloItem3D('mesa');
 mesaPosto.scale.set(1.25,1.25,1.25);
 posto.add(mesaPosto);
 var sacos=criarModeloItem3D('moedas');
 sacos.position.set(1.5,0,0.4);
 posto.add(sacos);
 var coletores=[];
 [[-0.9,-1.15],[0.9,-1.15]].forEach(function(p,i){
  var coletor=criarPessoa3D(i?'#4a4a6b':'#6b2d2d',false);
  coletor.grupo.position.set(p[0],0,p[1]);
  coletor.grupo.rotation.y=0;
  posto.add(coletor.grupo); coletores.push(coletor);
 });
 var fila=[];
 for(var f=0;f<3;f++){
  var pessoaFila=criarPessoa3D(CORES_NPC[f*2],false);
  pessoaFila.grupo.position.set(-0.4+f*0.25,0,1.9+f*1.35);
  pessoaFila.grupo.rotation.y=Math.PI;
  posto.add(pessoaFila.grupo); fila.push(pessoaFila);
 }
 var placaPosto=textoSprite('Impostos','rgba(90,20,20,0.92)','#ffe9b0',3.6,0.9);
 placaPosto.position.set(0,2.9,0);
 posto.add(placaPosto);
 posto.position.set(149.6,alturaChao(149.6,183.6),183.6);
 posto.rotation.y=0.45;
 posto.userData.postoImpostos={coletores:coletores.length,fila:fila.length,
  mesa:true,sacosMoedas:true};
 T3.postoImpostos=posto;
 T3.scene.add(posto);
 // discipulos que seguem Jesus
 T3.discipulos=DISCIPULOS.map(function(discipulo){
  var pessoa=criarPessoa3D(discipulo.cor,false);
  pessoa.grupo.visible=false;
  pessoa.grupo.userData.discipulo=discipulo.nome;
  var nome=textoSprite(discipulo.nome,'rgba(10,25,40,0.66)','#ffffff',3.4,0.85);
  nome.position.y=2.35; nome.visible=false;
  pessoa.grupo.add(nome);
  pessoa.nomeMesh=nome;
  var balaoMedo=textoSprite(discipulo.nome==='Simão Pedro'?'😨 Senhor, salva-me!':'😨',
   'rgba(255,252,244,0.94)','#26303a',discipulo.nome==='Simão Pedro'?4.4:1.15,0.62);
  balaoMedo.position.y=2.5; balaoMedo.visible=false;
  pessoa.grupo.add(balaoMedo);
  pessoa.balaoMedo=balaoMedo;
  T3.scene.add(pessoa.grupo);
  return pessoa;
 });
}
function construirEasterEggs3D(){
 T3.easterEggs=EASTER_EGGS.map(function(egg,indice){
  var grupo=new THREE.Group();
  grupo.position.set(egg.x,alturaChao(egg.x,egg.y),egg.y);
  var item={egg:egg,grupo:grupo,fase:indice*1.37,direcaoBase:indice*0.8,achado:false};
  var pessoa=criarPessoa3D(egg.cor,false);
  grupo.add(pessoa.grupo);
  item.pessoa=pessoa;
  if(egg.id==='sogra-pedro'){
   var esteira=new THREE.Mesh(new THREE.BoxGeometry(0.95,0.12,2.1),
    material(0xb08d5c));
   esteira.position.y=0.08; grupo.add(esteira);
   pessoa.grupo.position.y=0.22;
  }
  if(egg.id==='marta-maria'||egg.id==='filho-viuva-naim'){
   var segunda=criarPessoa3D(egg.id==='marta-maria'?'#7a3b69':'#5a6b7a',false);
   segunda.grupo.position.set(1.45,0,0.35);
   segunda.grupo.rotation.y=-0.7;
   grupo.add(segunda.grupo);
   item.segunda=segunda;
   if(egg.id==='filho-viuva-naim'){
    item.jovem=segunda;
    var esquife=new THREE.Mesh(new THREE.BoxGeometry(0.95,0.22,2.2),
     material(0x7a5230));
    esquife.position.set(0,0.42,0); grupo.add(esquife);
    segunda.grupo.position.set(0,0.55,0);
    pessoa.grupo.position.set(-1.5,0,0.4);
   }
  }
  if(egg.id==='cego-nascenca'){
   var bengala=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.035,1.5,6),
    material(0x6b4a2e));
   bengala.position.set(0.5,0.72,0.32); bengala.rotation.z=0.24;
   grupo.add(bengala);
   item.bengala=bengala;
  }
  if(egg.id==='figueira-seca'){
   var figueira=criarArvore3D(1.7,true,431);
   figueira.position.set(-1.9,0,-0.8);
   grupo.add(figueira);
   item.figueira=figueira;
   item.copasFigueira=figueira.children.slice(1+figueira.userData.galhos);
   item.copasFigueira.forEach(function(copa){
    copa.userData.sx=copa.scale.x; copa.userData.sy=copa.scale.y;
    copa.userData.sz=copa.scale.z;
   });
   pessoa.grupo.position.set(1.2,0,0.5);
  }
  if(egg.id==='moeda-peixe'){
   var moeda=criarMoeda3D();
   moeda.scale.set(0.72,0.72,0.72);
   moeda.position.set(1.15,1.05,0.45);
   grupo.add(moeda);
   item.moedaEgg=moeda;
   var peixe=criarModeloItem3D('peixe');
   peixe.position.set(1.15,0.12,1.15);
   peixe.visible=false; // moeda e peixe so aparecem depois de achar
   grupo.add(peixe);
   item.peixeEgg=peixe;
   moeda.visible=false;
  }
  if(egg.id==='dez-virgens'){
   item.virgens=[];
   for(var v=0;v<4;v++){
    var virgem=criarPessoa3D(CORES_NPC[v+2],false);
    var ang=v/4*Math.PI*1.25-0.6;
    virgem.grupo.position.set(Math.cos(ang)*2.3,0,Math.sin(ang)*2.3+0.6);
    virgem.grupo.rotation.y=Math.atan2(-virgem.grupo.position.x,-virgem.grupo.position.z);
    var lampada=new THREE.Mesh(new THREE.SphereGeometry(0.14,8,7),
     new THREE.MeshBasicMaterial({color:0xffc94d}));
    lampada.position.set(0.42,0.95,0.3);
    virgem.grupo.add(lampada);
    grupo.add(virgem.grupo);
    item.virgens.push(virgem);
   }
  }
  var nome=textoSprite(egg.npc,'rgba(10,25,40,0.66)','#ffffff',
   Math.max(3,Math.min(5.6,egg.npc.length*0.34)),1.05);
  nome.position.y=2.55; nome.visible=false;
  grupo.add(nome);
  item.nomeMesh=nome;
  var coracao=textoSprite('💛','rgba(255,217,77,0.9)','#5a3d00',1.25,0.62);
  coracao.position.y=2.5; coracao.visible=false;
  grupo.add(coracao);
  item.coracao=coracao;
  T3.scene.add(grupo);
  return item;
 });
 sincronizarEasterEggs3D();
}
function sincronizarNpcs3D(dt){
 if(!T3||!T3.npcsAmbiente||!J) return;
 var t=T3.tempo;
 T3.npcsAmbiente.forEach(function(mesh,i){
  var npc=J.npcsAmbiente[i];
  var distJesus=distancia(J.x,J.y,npc.x,npc.y);
  mesh.grupo.visible=distJesus<raioAmbienteJesus(95);
  if(!mesh.grupo.visible) return;
  var baseY=alturaChao(npc.x,npc.y)+(npc.barco?0.55:0);
  mesh.grupo.position.set(npc.x,baseY,npc.y);
  var rot=mesh.grupo.rotation.y;
  mesh.grupo.rotation.y=rot+anguloCurto(rot,npc.direcao)*Math.min(1,dt*6);
  if(npc.lod){
   animarPessoa(mesh,0,false,t+npc.fase,npc.tipo==='jarro');
  }else if(npc.tipo==='pescador'&&!npc.recolhido){
   // remando / lancando a rede: bracos em gesto ritmado
   animarPessoa(mesh,0,false,t+npc.fase,false);
   var gesto=Math.sin(t*1.7+npc.fase);
   mesh.bracoE.rotation.x=-0.9+gesto*0.55;
   mesh.bracoD.rotation.x=-0.9+gesto*0.55;
  }else{
   animarPessoa(mesh,npc.passo,npc.andando,t+npc.fase,npc.tipo==='jarro'&&!npc.recolhido);
   mesh.grupo.position.y=baseY+(npc.andando?Math.abs(Math.cos(npc.passo))*0.06:0);
  }
  if(npc.acenando){ // acena para Jesus
   mesh.bracoD.rotation.x=-2.75+Math.sin(t*7+npc.fase)*0.4;
  }
  if(mesh.balao){
   mesh.balao.visible=!npc.recolhido&&distJesus<32&&
    ((t+npc.fase)%6)<2.6;
   mesh.balao.position.y=2.35+Math.sin(t*2.4+npc.fase)*0.08;
  }
  if(mesh.jarroMesh) mesh.jarroMesh.visible=!npc.recolhido;
 });
}
function sincronizarSoldados3D(dt){
 if(!T3||!T3.soldados||!J) return;
 T3.soldados.forEach(function(mesh,i){
  var soldado=J.soldados[i];
  mesh.grupo.visible=distancia(J.x,J.y,soldado.x,soldado.y)<raioAmbienteJesus(95);
  if(!mesh.grupo.visible) return;
  var baseY=alturaChao(soldado.x,soldado.y);
  mesh.grupo.position.set(soldado.x,baseY,soldado.y);
  var rot=mesh.grupo.rotation.y;
  mesh.grupo.rotation.y=rot+anguloCurto(rot,soldado.direcao)*Math.min(1,dt*6);
  animarPessoa(mesh,soldado.passo,soldado.andando&&!soldado.lod,T3.tempo+i,false);
  mesh.grupo.position.y=baseY+(soldado.andando?Math.abs(Math.cos(soldado.passo))*0.05:0);
  if(soldado.andando){ // braco da lanca firme marchando
   mesh.bracoD.rotation.x=-0.25;
  }
 });
}
function sincronizarReligiosos3D(dt){
 if(!T3||!T3.religiosos||!J) return;
 var t=T3.tempo;
 T3.religiosos.forEach(function(mesh,i){
  var rel=J.religiosos[i];
  var distJesus=distancia(J.x,J.y,rel.x,rel.y);
  mesh.grupo.visible=distJesus<raioAmbienteJesus(125);
  if(!mesh.grupo.visible) return;
  var baseY=alturaChao(rel.x,rel.y)+(rel.alturaExtra||0);
  mesh.grupo.position.set(rel.x,baseY,rel.y);
  var rot=mesh.grupo.rotation.y;
  mesh.grupo.rotation.y=rot+anguloCurto(rot,rel.direcao)*Math.min(1,dt*6);
  animarPessoa(mesh,rel.passo,rel.andando&&!rel.lod,t+rel.fase,!!rel.pergaminho);
  mesh.grupo.position.y=baseY+(rel.andando?Math.abs(Math.cos(rel.passo))*0.05:0);
  if(rel.cochichando&&!rel.pergaminho){
   // mao perto da boca, cochichando com o parceiro enquanto observa
   mesh.bracoD.rotation.x=-2.15+Math.sin(t*5+rel.fase)*0.12;
  }
  if(rel.cuidandoAltar){
   // bracos para a frente, mexendo no fogo do altar
   var gesto=Math.sin(t*2.6+rel.fase);
   mesh.bracoE.rotation.x=-1.15+gesto*0.28;
   mesh.bracoD.rotation.x=-1.15-gesto*0.28;
  }
  if(mesh.balao){
   mesh.balao.visible=!rel.recolhido&&distJesus<32&&
    (rel.cochichando||(rel.conversando&&((t+rel.fase)%6)<3.2));
   mesh.balao.position.y=2.45+Math.sin(t*2.4+rel.fase)*0.08;
  }
 });
}
function sincronizarDiscipulos3D(dt){
 if(!T3||!T3.discipulos||!J) return;
 T3.discipulos.forEach(function(mesh,i){
  var discipulo=J.discipulos[i];
  // somem durante a cutscene para nao atrapalhar a cena
  mesh.grupo.visible=discipulo.ativo&&!J.cena;
  if(mesh.nomeMesh)
   mesh.nomeMesh.visible=mesh.grupo.visible&&!J.andando&&
    distancia(J.x,J.y,discipulo.x,discipulo.y)<15;
  if(!mesh.grupo.visible) return;
  var baseY=alturaChao(discipulo.x,discipulo.y)+(discipulo.noBarco?0.62:0)
   +(discipulo.alturaExtra||0);
  mesh.grupo.position.set(discipulo.x,baseY,discipulo.y);
  if(mesh.balaoMedo) mesh.balaoMedo.visible=!!discipulo.comMedo&&
   distancia(J.x,J.y,discipulo.x,discipulo.y)<30;
  var rot=mesh.grupo.rotation.y;
  mesh.grupo.rotation.y=rot+anguloCurto(rot,discipulo.direcao)*Math.min(1,dt*8);
  animarPessoa(mesh,discipulo.passo,discipulo.andando,T3.tempo+i*0.7,false);
  mesh.grupo.position.y=baseY+(discipulo.andando?Math.abs(Math.cos(discipulo.passo))*0.06:0);
  if(discipulo.comMedo){ // bracos para cima, tremendo de medo
   mesh.bracoE.rotation.x=-2.7+Math.sin(T3.tempo*9+i)*0.25;
   mesh.bracoD.rotation.x=-2.7+Math.cos(T3.tempo*9+i)*0.25;
  }
  mesh.grupo.rotation.z=discipulo.noBarco?Math.sin(T3.tempo*2.1+i)*0.05*(1+(J.vento||0)*2):0;
 });
}
function sincronizarEasterEggs3D(){
 if(!T3||!T3.easterEggs||!J) return;
 T3.easterEggs.forEach(function(item){
  var achado=J.easterEggsEncontrados.indexOf(item.egg.id)>=0;
  item.achado=achado;
  if(item.pessoa){
   // sogra deitada -> levanta; encurvada -> endireita; mao -> levanta
   if(item.egg.id==='sogra-pedro')
    item.pessoa.grupo.rotation.x=achado?0:-1.32;
   if(item.egg.id==='mulher-encurvada')
    item.pessoa.grupo.rotation.x=achado?0:0.48;
   if(item.egg.id==='mao-ressequida'&&item.pessoa.bracoD)
    item.pessoa.bracoD.rotation.x=achado?-2.4:-0.15;
  }
  if(item.jovem){ // filho da viuva: deitado no esquife -> de pe
   item.jovem.grupo.rotation.x=achado?0:-1.32;
   item.jovem.grupo.position.y=achado?0:0.55;
   item.jovem.grupo.position.x=achado?1.5:0;
  }
  if(item.figueira&&item.copasFigueira){
   item.copasFigueira.forEach(function(copa){
    copa.material=matArvore(achado?0x8a6d45:0x4c8a44);
    var s=achado?0.45:1;
    copa.scale.set(copa.userData.sx*s,copa.userData.sy*s,copa.userData.sz*s);
   });
  }
  if(item.coracao) item.coracao.visible=achado;
  if(item.moedaEgg) item.moedaEgg.visible=achado;
  if(item.peixeEgg) item.peixeEgg.visible=achado;
 });
}
function atualizarEasterEggs3D(dt){
 if(!T3||!T3.easterEggs||!J) return;
 var t=T3.tempo;
 T3.easterEggs.forEach(function(item){
  var distJesus=distancia(J.x,J.y,item.egg.x,item.egg.y);
  item.grupo.visible=distJesus<raioAmbienteJesus(70); // longe nem desenha: nao denuncia
  if(!item.grupo.visible) return;
  if(item.nomeMesh) item.nomeMesh.visible=distJesus<6; // nome so de perto
  if(item.pessoa&&item.egg.id!=='sogra-pedro'){
   var alvo=distJesus<9?Math.atan2(J.x-item.egg.x,J.y-item.egg.y):item.direcaoBase;
   var rot=item.pessoa.grupo.rotation.y;
   item.pessoa.grupo.rotation.y=rot+anguloCurto(rot,alvo)*Math.min(1,dt*4);
   if(item.egg.id!=='mao-ressequida'||!item.achado)
    animarPessoa(item.pessoa,0,false,t+item.fase,false);
   if(item.achado&&distJesus<9&&item.pessoa.bracoE)
    item.pessoa.bracoE.rotation.x=-2.6+Math.sin(t*6+item.fase)*0.35; // agradecendo
  }
  if(item.segunda) animarPessoa(item.segunda,0,false,t+item.fase+2,false);
  if(item.coracao&&item.coracao.visible)
   item.coracao.position.y=2.5+Math.sin(t*2.6+item.fase)*0.15;
  if(item.moedaEgg&&item.moedaEgg.visible) item.moedaEgg.rotation.y=t*1.8;
 });
}
function sincronizarOvelhasLivres3D(){
 if(!T3||!T3.ovelhasLivres) return;
 T3.ovelhasLivres.forEach(function(mesh,i){
  var ov=J&&J.ovelhasLivres[i];
  mesh.visible=!!ov;
  if(!ov) return;
  mesh.userData.baseY=alturaChao(ov.x,ov.y);
  mesh.position.set(ov.x,mesh.userData.baseY,ov.y);
  if(mesh.userData.anel) mesh.userData.anel.visible=true;
  if(mesh.userData.icone) mesh.userData.icone.visible=true;
 });
}
function sincronizarMissao3D(){
 if(!T3||!J) return;
 var m=MISSOES[J.missao];
 aplicarHoraDoDia(horaVisualAtual());
 // moeda do tributo visivel ao lado dos fariseus (missao dos impostos)
 if(T3.moedaMissao){ T3.scene.remove(T3.moedaMissao); T3.moedaMissao=null; }
 if(m.moeda){
  T3.moedaMissao=criarMoeda3D();
  T3.moedaMissao.position.set(m.alvo[0]+1.35,
   alturaChao(m.alvo[0],m.alvo[1])+1.25,m.alvo[1]+0.5);
  T3.scene.add(T3.moedaMissao);
 }
 // NPC da missao (ou ovelha perdida)
 if(T3.npc){ T3.scene.remove(T3.npc.grupo); T3.npc=null; }
 if(T3.nomeNpc){ T3.scene.remove(T3.nomeNpc); T3.nomeNpc=null; }
 T3.ovelha.visible=false;
 var posNpc=null;
 if(m.npc&&m.tipo!=='entregar') posNpc=m.alvo;
 if(m.tipo==='entregar'&&m.entrega) posNpc=m.entrega;
 if(posNpc){
  if(m.ovelha){
   T3.ovelha.visible=true;
   T3.ovelha.userData.baseY=alturaChao(posNpc[0],posNpc[1]);
   T3.ovelha.position.set(posNpc[0],T3.ovelha.userData.baseY,posNpc[1]);
   if(T3.ovelha.userData.anel) T3.ovelha.userData.anel.visible=true;
   if(T3.ovelha.userData.icone) T3.ovelha.userData.icone.visible=true;
  }else{
   T3.npc=criarPessoa3D(m.cor||'#7a6a4a',false);
   var hNpc=alturaChao(posNpc[0],posNpc[1]);
   if(ehLago(posNpc[0],posNpc[1])) hNpc+=0.55; // de pe no barco
   T3.npc.grupo.position.set(posNpc[0],hNpc,posNpc[1]);
   T3.scene.add(T3.npc.grupo);
   T3.nomeNpc=textoSprite(m.npc,'rgba(10,25,40,0.72)','#ffffff',5.6,1.4);
   T3.nomeNpc.position.set(posNpc[0],hNpc+2.5,posNpc[1]);
   T3.scene.add(T3.nomeNpc);
  }
 }
 // itens da missao no chao: modelo reconhecivel + nome + anel dourado
 T3.itensMeshes.forEach(function(mesh){
  mesh.traverse(function(obj){
   if(obj.userData&&obj.userData.nomeItemSprite&&obj.material){
    if(obj.material.map) obj.material.map.dispose();
    obj.material.dispose();
   }
  });
  T3.itensGrupo.remove(mesh);
 });
 T3.itensMeshes=[];
 var info=infoItem(m);
 J.itens.forEach(function(item){
  var grupo=new THREE.Group();
  var modelo=criarModeloItem3D(info.modelo);
  modelo.position.y=info.modelo==='mesa'?0.03:0.14;
  grupo.add(modelo);
  var anel=new THREE.Mesh(geoItem('anel',function(){ return new THREE.RingGeometry(0.78,1.02,28); }),
   new THREE.MeshBasicMaterial({color:0xffd94d,transparent:true,opacity:0.85,depthWrite:false}));
  anel.rotation.x=-Math.PI/2; anel.position.y=0.07; grupo.add(anel);
  var larguraNome=Math.max(3.1,Math.min(5.4,info.nome.length*0.36));
  var nome=textoSprite(info.nome,'rgba(58,38,20,0.92)','#ffe9b0',larguraNome,larguraNome/4);
  nome.position.y=2.25;
  nome.userData.nomeItemSprite=true;
  grupo.add(nome);
  grupo.position.set(item.x,alturaChao(item.x,item.y),item.y);
  grupo.userData.item=item;
  grupo.userData.modelo=info.modelo;
  grupo.userData.nomeItem=info.nome;
  grupo.userData.modeloMesh=modelo;
  grupo.userData.anel=anel;
  grupo.userData.nomeMesh=nome;
  grupo.userData.baseModeloY=modelo.position.y;
  T3.itensGrupo.add(grupo);
  T3.itensMeshes.push(grupo);
 });
 sincronizarCarga3D();
}
function anguloCurto(a,b){
 var d=(b-a)%(Math.PI*2);
 if(d>Math.PI) d-=Math.PI*2;
 if(d<-Math.PI) d+=Math.PI*2;
 return d;
}
function atualizarCena3D(dt){
 if(!T3||!J) return;
 T3.tempo+=dt;
 var t=T3.tempo;
 var m=MISSOES[J.missao];
 // Jesus: posicao, altura (terreno/telhado), direcao suave e animacao
 var baseY=J.noTelhado?(J.noTelhado.altura||alturaTerreno(J.noTelhado.x,J.noTelhado.y))
                      :alturaChao(J.x,J.y);
 var jesusY=baseY+J.altura;
 T3.jesus.grupo.position.set(J.x,jesusY,J.y);
 if(J.direcao!==undefined){
  var atual=T3.jesus.grupo.rotation.y;
  T3.jesus.grupo.rotation.y=atual+anguloCurto(atual,J.direcao)*Math.min(1,dt*10);
 }
 animarPessoa(T3.jesus,J.passo,J.andando,t,carregandoVisual());
 var puloY=0;
 if(J.puloT>0){ J.puloT=Math.max(0,J.puloT-dt);
  puloY=Math.sin((0.45-J.puloT)/0.45*Math.PI)*0.85; }
 T3.jesus.grupo.position.y=jesusY+puloY+
  (J.andando?Math.abs(Math.cos(J.passo))*0.07:0);
 aplicarHoraDoDia(horaVisualAtual());
 sincronizarNpcs3D(dt);
 sincronizarSoldados3D(dt);
 sincronizarReligiosos3D(dt);
 sincronizarDiscipulos3D(dt);
 atualizarMultidoes3D(dt);
 atualizarEasterEggs3D(dt);
 if(T3.moedaMissao){
  T3.moedaMissao.rotation.y=t*1.9;
  T3.moedaMissao.position.y=alturaChao(m.alvo[0],m.alvo[1])+1.25+Math.sin(t*2.6)*0.12;
 }
 if(T3.fogueira){
  var acampado=!!J.acampamentoPos;
  T3.fogueira.visible=acampado;
  if(acampado){
   T3.fogueira.position.set(J.acampamentoPos.x,
    alturaChao(J.acampamentoPos.x,J.acampamentoPos.y),J.acampamentoPos.y);
   var chama=T3.fogueira.userData.chama;
   if(chama){
    var pulsoChama=1+Math.sin(t*11)*0.16+Math.sin(t*23)*0.08;
    chama.scale.set(pulsoChama,1+Math.sin(t*13)*0.22,pulsoChama);
    chama.rotation.y=t*2.4;
   }
  }
 }
 var invencivel=performance.now()<J.invencivelAte;
 T3.jesus.grupo.visible=!invencivel||Math.floor(performance.now()/140)%2===0;
 // NPC olha para Jesus e respira
 if(T3.npc){
  var angNpc=Math.atan2(J.x-T3.npc.grupo.position.x,J.y-T3.npc.grupo.position.z);
  var rotNpc=T3.npc.grupo.rotation.y;
  T3.npc.grupo.rotation.y=rotNpc+anguloCurto(rotNpc,angNpc)*Math.min(1,dt*4);
  animarPessoa(T3.npc,0,false,t+2);
 }
 // ovelha: no colo/ombros quando carregada; pastando quando espera
 if(J.ovelhaSegue){
  T3.ovelha.visible=true;
  if(T3.ovelha.userData.anel) T3.ovelha.userData.anel.visible=false;
  if(T3.ovelha.userData.icone) T3.ovelha.userData.icone.visible=false;
  var dir=T3.jesus.grupo.rotation.y;
  T3.ovelha.position.set(J.x-Math.sin(dir)*0.15,jesusY+1.28,J.y-Math.cos(dir)*0.15);
  T3.ovelha.rotation.y=dir+Math.PI/2;
  T3.ovelha.rotation.z=Math.sin(J.passo)*0.06;
  if(T3.ovelha.userData.cabeca) T3.ovelha.userData.cabeca.rotation.z=0;
 }else if(m.ovelha&&T3.ovelha.visible){
  T3.ovelha.rotation.y=Math.sin(t*0.45)*0.9;
  T3.ovelha.rotation.z=0;
  T3.ovelha.position.y=(T3.ovelha.userData.baseY||0)+Math.abs(Math.sin(t*2.2))*0.045;
  // pastando: a cabeca abaixa e levanta
  if(T3.ovelha.userData.cabeca)
   T3.ovelha.userData.cabeca.rotation.z=-0.55*(0.5+0.5*Math.sin(t*0.9));
  if(T3.ovelha.userData.icone)
   T3.ovelha.userData.icone.position.y=2.05+Math.sin(t*2.6)*0.14;
  if(T3.ovelha.userData.anel){
   var pulso=1+Math.sin(t*3.2)*0.09;
   T3.ovelha.userData.anel.scale.set(pulso,pulso,1);
  }
 }
 // ovelhas livres pastando (anel + icone, igual a da missao)
 if(T3.ovelhasLivres) T3.ovelhasLivres.forEach(function(mesh,i){
  var ov=J.ovelhasLivres[i];
  mesh.visible=!!ov;
  if(!ov) return;
  mesh.position.set(ov.x,(mesh.userData.baseY||alturaChao(ov.x,ov.y))+Math.abs(Math.sin(t*2.2+ov.fase))*0.045,ov.y);
  mesh.rotation.y=Math.sin(t*0.45+ov.fase)*0.9;
  if(mesh.userData.cabeca)
   mesh.userData.cabeca.rotation.z=-0.55*(0.5+0.5*Math.sin(t*0.9+ov.fase));
  if(mesh.userData.icone) mesh.userData.icone.position.y=2.05+Math.sin(t*2.6+ov.fase)*0.14;
  if(mesh.userData.anel){
   var pulsoL=1+Math.sin(t*3.2+ov.fase)*0.09;
   mesh.userData.anel.scale.set(pulsoL,pulsoL,1);
  }
 });
 // lobos
 T3.lobos.forEach(function(loboMesh,i){
  var lobo=J.lobos[i];
  loboMesh.grupo.visible=!!lobo;
  if(!lobo) return;
  loboMesh.grupo.position.set(lobo.x,alturaChao(lobo.x,lobo.y),lobo.y);
  loboMesh.grupo.rotation.y=Math.atan2(J.x-lobo.x,J.y-lobo.y)-Math.PI/2;
  loboMesh.pernas.forEach(function(perna,k){
   perna.rotation.x=Math.sin(lobo.fase+(k%2)*Math.PI)*0.7;
  });
 });
 // itens no chao: modelo balancando e girando devagar, anel pulsando
 T3.itensMeshes.forEach(function(grupo,i){
  var item=grupo.userData.item;
  grupo.visible=!item.pego;
  if(item.pego) return;
  grupo.position.y=alturaChao(item.x,item.y);
  var modeloMesh=grupo.userData.modeloMesh;
  if(modeloMesh){
   modeloMesh.rotation.y=t*1.35+i*1.3;
   modeloMesh.position.y=grupo.userData.baseModeloY+Math.sin(t*2.4+i*1.7)*0.09;
  }
  if(grupo.userData.anel){
   var pulsoItem=1+Math.sin(t*3.1+i)*0.1;
   grupo.userData.anel.scale.set(pulsoItem,pulsoItem,1);
  }
  if(grupo.userData.nomeMesh)
   grupo.userData.nomeMesh.position.y=2.25+Math.sin(t*2.1+i)*0.09;
 });
 // carga visivel nas maos, na frente do corpo, acompanhando a direcao
 if(T3.carga){
  var mostrandoCarga=carregandoVisual()&&T3.jesus.grupo.visible;
  T3.carga.visible=mostrandoCarga;
  if(mostrandoCarga){
   var dirCarga=T3.jesus.grupo.rotation.y;
   T3.carga.position.set(
    J.x+Math.sin(dirCarga)*0.58,
    jesusY+0.8+(J.andando?Math.abs(Math.cos(J.passo))*0.06:Math.sin(t*1.8)*0.02),
    J.y+Math.cos(dirCarga)*0.58);
   T3.carga.rotation.y=dirCarga;
  }
 }
 // marcador dourado no destino
 var destino=destinoAtual();
 if(destino){
  T3.marcador.visible=true;
  T3.marcador.position.set(destino[0],alturaChao(destino[0],destino[1]),destino[1]);
  T3.marcadorDiamante.rotation.y=t*2.4;
  T3.marcadorDiamante.position.y=3.4+Math.sin(t*2.8)*0.35;
 }else T3.marcador.visible=false;
 // agua viva: correnteza do rio, ondas do lago, espuma e respingos
 var vento=J.vento||0;
 T3.tempoAgua=(T3.tempoAgua||0)+dt*(1+vento*2.6);
 if(T3.aguaUniforms) T3.aguaUniforms.forEach(function(u){ u.uTempo.value=T3.tempoAgua; });
 T3.lago.position.y=NIVEL_LAGO+Math.sin(t*(1.4+vento*2.2))*(0.04+vento*0.16);
 if(T3.barcoMissao){
  var mostrarBarco=ehMissaoTempestade(m)||ehMissaoAguas(m);
  T3.barcoMissao.visible=mostrarBarco;
  if(mostrarBarco){
   var bx=ehMissaoTempestade(m)?J.x:m.alvo[0];
   var bz=ehMissaoTempestade(m)?J.y:m.alvo[1];
   T3.barcoMissao.position.set(bx,NIVEL_LAGO-0.1+Math.sin(t*2.3)*0.09*(1+vento*2.4),bz);
   T3.barcoMissao.rotation.z=Math.sin(t*1.9)*0.05*(1+vento*3.2);
   T3.barcoMissao.rotation.x=Math.cos(t*1.6)*0.04*(1+vento*3);
   T3.barcoMissao.rotation.y=ehMissaoTempestade(m)?J.direcao:0.7;
  }
 }
 if(T3.ventoPontos){
  T3.ventoPontos.visible=vento>0.04;
  if(T3.ventoPontos.visible){
   T3.ventoPontos.position.set(J.x+((t*17)%14)-7,jesusY+0.4,J.y);
   T3.ventoPontos.material.opacity=vento*0.75;
  }
 }
 if(T3.espumas) T3.espumas.forEach(function(esp){
  var onda=Math.sin(t*1.4+esp.userData.fase);
  esp.material.opacity=0.16+Math.abs(onda)*0.3+(J.vento||0)*0.3;
  var escalaEspuma=1+onda*0.014;
  esp.scale.set(LAGO.rx*escalaEspuma,LAGO.ry*escalaEspuma,1);
  esp.position.y=NIVEL_LAGO+0.06+Math.sin(t*1.4)*0.04;
 });
 if(T3.respingos){
  var molhando=naAguaDoRio(J.x,J.y)&&!J.noTelhado;
  T3.respingos.forEach(function(anelAgua){
   anelAgua.visible=molhando;
   if(!molhando) return;
   var ciclo=((t*0.9+anelAgua.userData.fase)%1);
   var escalaAnel=(J.andando?1:0.55)*(0.7+ciclo*1.7);
   anelAgua.scale.set(escalaAnel,escalaAnel,1);
   anelAgua.material.opacity=(J.andando?0.75:0.4)*(1-ciclo);
   anelAgua.position.set(J.x,NIVEL_RIO+0.07,J.y);
  });
 }
 if(T3.nuvens.visible){
  T3.nuvens.position.x=Math.sin(t*0.01)*34; // deriva devagar, sem sair do ceu
 }
 // sol acompanha o jogador e o arco do dia (sombra sempre nitida perto)
 var angSol=T3.anguloSol!==undefined?T3.anguloSol:1.2;
 var solAltura=Math.max(16,Math.sin(angSol)*88);
 T3.sol.position.set(J.x+Math.cos(angSol)*72,solAltura,J.y-38);
 T3.sol.target.position.set(J.x,0,J.y);
 T3.sol.target.updateMatrixWorld();
 // camera orbital atras de Jesus, SUAVE: inercia leve ao soltar o dedo,
 // posicao e alvo com amortecimento exponencial (sem tremor ao andar),
 // e aproxima sozinha quando casa/arvore/terreno ficaria no caminho.
 if(!J.cam.id&&(Math.abs(J.camVelYaw||0)>0.001||Math.abs(J.camVelPitch||0)>0.001)){
  J.yaw+=J.camVelYaw*dt;
  J.pitch=Math.max(0.18,Math.min(1.0,J.pitch+J.camVelPitch*dt));
  var freio=Math.exp(-dt*3.4);
  J.camVelYaw*=freio; J.camVelPitch*=freio;
 }
 var dist=J.distCam||13;
 var frenteX=Math.sin(J.yaw), frenteZ=-Math.cos(J.yaw);
 // obstaculo atras: encurta a distancia ate sair da casa/terreno
 var fracaoLivre=1;
 for(var amostra=1;amostra>=0.25;amostra-=0.125){
  var ax=J.x-frenteX*Math.cos(J.pitch)*dist*amostra;
  var az=J.y-frenteZ*Math.cos(J.pitch)*dist*amostra;
  var ay=jesusY+Math.sin(J.pitch)*dist*amostra+1.2;
  var bloqueado=ay<alturaTerreno(Math.max(0,Math.min(MUNDO.largura,ax)),
   Math.max(0,Math.min(MUNDO.altura,az)))+1.1;
  if(!bloqueado) for(var hc=0;hc<CASAS.length;hc++){
   if(distanciaAteCasa(ax,az,CASAS[hc])<0.7&&
      ay<(CASAS[hc].altura||0)+3.1*CASAS[hc].esc){ bloqueado=true; break; }
  }
  if(!bloqueado){ fracaoLivre=amostra; break; }
  fracaoLivre=0.25;
 }
 var horiz=Math.cos(J.pitch)*dist*fracaoLivre;
 var camX=J.x-frenteX*horiz;
 var camZ=J.y-frenteZ*horiz;
 var camY=jesusY+Math.sin(J.pitch)*dist*fracaoLivre+1.2;
 camY=Math.max(camY,alturaTerreno(
  Math.max(0,Math.min(MUNDO.largura,camX)),
  Math.max(0,Math.min(MUNDO.altura,camZ)))+1.4);
 var alvoX=J.x+frenteX*2.2, alvoY=jesusY+1.7, alvoZ=J.y+frenteZ*2.2;
 if(!T3.camSuave){
  T3.camSuave={x:camX,y:camY,z:camZ,ax:alvoX,ay:alvoY,az:alvoZ};
 }
 var kCam=1-Math.exp(-dt*6.5), kAlvo=1-Math.exp(-dt*9);
 var cs=T3.camSuave;
 cs.x+=(camX-cs.x)*kCam; cs.y+=(camY-cs.y)*kCam; cs.z+=(camZ-cs.z)*kCam;
 cs.ax+=(alvoX-cs.ax)*kAlvo; cs.ay+=(alvoY-cs.ay)*kAlvo; cs.az+=(alvoZ-cs.az)*kAlvo;
 T3.camera.position.set(cs.x,cs.y,cs.z);
 T3.camera.lookAt(cs.ax,cs.ay,cs.az);
 // ceu, estrelas, sol e lua acompanham a camera: horizonte sempre limpo
 if(T3.ceu) T3.ceu.position.copy(T3.camera.position);
 if(T3.estrelas) T3.estrelas.position.set(cs.x,0,cs.z);
 if(T3.solDisco&&T3.solDir) T3.solDisco.position.set(
  cs.x+T3.solDir.x*(qualidadeFraca()?540:850),T3.solDir.y*(qualidadeFraca()?540:850),cs.z+T3.solDir.z*(qualidadeFraca()?540:850));
 if(T3.luaDisco&&T3.luaDir) T3.luaDisco.position.set(
  cs.x+T3.luaDir.x*(qualidadeFraca()?540:850),T3.luaDir.y*(qualidadeFraca()?540:850),cs.z+T3.luaDir.z*(qualidadeFraca()?540:850));
 T3.renderer.render(T3.scene,T3.camera);
}
function desenharOverlay2D(){
 var canvas=document.getElementById('jj-canvas'); if(!canvas||!J) return;
 var ctx=canvas.getContext('2d');
 var W=canvas.width,H=canvas.height;
 if(J.cena){ ctx.clearRect(0,0,W,H); J._setaOverlay=null; desenharCena(ctx,W,H); return; }
 var destino=destinoAtual();
 // seta na borda quando o objetivo esta atras/fora da tela
 var chaveSeta=null;
 if(destino){
  var ang=Math.atan2(destino[0]-J.x,-(destino[1]-J.y))-J.yaw;
  var normalizado=Math.atan2(Math.sin(ang),Math.cos(ang));
  if(Math.abs(normalizado)>0.85) chaveSeta=Math.round(normalizado*24)+':'+W+'x'+H;
 }
 if(chaveSeta===J._setaOverlay) return; // nada mudou: nao limpa nem redesenha
 J._setaOverlay=chaveSeta;
 ctx.clearRect(0,0,W,H);
 if(chaveSeta){
   ctx.save();
   ctx.translate(W/2,H*0.15); ctx.rotate(normalizado);
   ctx.fillStyle='#ffd94d';
   ctx.strokeStyle='#8a6d00'; ctx.lineWidth=2;
   ctx.beginPath(); ctx.moveTo(0,-H*0.038); ctx.lineTo(H*0.022,H*0.022); ctx.lineTo(-H*0.022,H*0.022);
   ctx.closePath(); ctx.fill(); ctx.stroke();
   ctx.restore();
 }
 // sem minimapa e sem luz na missao (David): guia e a seta de borda
}
function destruirCena3D(){
 if(!T3) return;
 T3.scene.traverse(function(obj){
  if(obj.geometry) obj.geometry.dispose();
  if(obj.material){
   (Array.isArray(obj.material)?obj.material:[obj.material]).forEach(function(mat){
    if(mat.map) mat.map.dispose();
    mat.dispose();
   });
  }
 });
 T3.renderer.dispose();
 try{ if(T3.renderer.forceContextLoss) T3.renderer.forceContextLoss(); }catch(e){}
 if(T3.renderer.domElement&&T3.renderer.domElement.parentNode)
  T3.renderer.domElement.parentNode.removeChild(T3.renderer.domElement);
 T3=null;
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
 if(opcoes.comendo!==undefined&&opcoes.comendo<0){
  // agradecendo: maos juntas no peito, segurando a fruta
  maoEsq=[-esc*0.12,-alt*0.58]; maoDir=[esc*0.16,-alt*0.58];
 }else if(opcoes.comendo!==undefined){
  // comendo: mao direita sobe ate a boca em mordidas
  var mordida=Math.abs(Math.sin(performance.now()/420));
  maoEsq=[-esc*0.6,-alt*0.34];
  maoDir=[esc*0.3,-alt*(0.58+0.3*mordida)];
 }else if(ajoelhado||opcoes.orando){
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
 if(opcoes.comendo!==undefined){
  var progresso=opcoes.comendo<0?0:opcoes.comendo;
  var raioFruta=esc*0.19*(1-progresso*0.55);
  ctx.fillStyle='#d93a2b';
  ctx.beginPath(); ctx.arc(maoDir[0],maoDir[1]-esc*0.08,raioFruta,0,Math.PI*2); ctx.fill();
  if(progresso>0.15){ // mordida
   ctx.fillStyle='#f7e3b0';
   ctx.beginPath(); ctx.arc(maoDir[0]+raioFruta*0.62,maoDir[1]-esc*0.08-raioFruta*0.4,raioFruta*0.55,0,Math.PI*2); ctx.fill();
  }
  ctx.fillStyle='#3f7d3a';
  ctx.beginPath(); ctx.ellipse(maoDir[0]+esc*0.05,maoDir[1]-esc*0.08-raioFruta,esc*0.09,esc*0.045,-0.6,0,Math.PI*2); ctx.fill();
 }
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
// Retangulo arredondado sem depender de ctx.roundRect (Safari antigo
// nao tem: lancava erro a cada quadro e a cena congelava sem texto).
function caminhoArredondado(ctx,x,y,larg,alt,raio){
 raio=Math.min(raio,larg/2,alt/2);
 ctx.beginPath();
 ctx.moveTo(x+raio,y);
 ctx.lineTo(x+larg-raio,y); ctx.quadraticCurveTo(x+larg,y,x+larg,y+raio);
 ctx.lineTo(x+larg,y+alt-raio); ctx.quadraticCurveTo(x+larg,y+alt,x+larg-raio,y+alt);
 ctx.lineTo(x+raio,y+alt); ctx.quadraticCurveTo(x,y+alt,x,y+alt-raio);
 ctx.lineTo(x,y+raio); ctx.quadraticCurveTo(x,y,x+raio,y);
 ctx.closePath();
}
// Quebra o texto em linhas que CABEM na largura util, medindo com a
// MESMA fonte que sera desenhada (antes media em H*0.030 e desenhava
// em H*0.033: a linha saia ~10% mais larga e vazava do balao).
// Palavra maior que a linha e partida por letras. Cada linha guarda
// o deslocamento no texto inteiro, para a legenda "digitando" revelar
// sem mudar a quebra nem o tamanho do balao.
function quebrarLinhasBalao(ctx,texto,largUtil){
 var linhas=[],atual='',inicioAtual=0,pos=0;
 function fechar(){ linhas.push({texto:atual,inicio:inicioAtual}); atual=''; }
 texto.split(' ').forEach(function(palavra){
  var inicioPalavra=pos; pos+=palavra.length+1;
  var teste=atual?atual+' '+palavra:palavra;
  if(ctx.measureText(teste).width<=largUtil){ if(!atual) inicioAtual=inicioPalavra; atual=teste; return; }
  if(atual) fechar();
  inicioAtual=inicioPalavra;
  while(palavra.length>1&&ctx.measureText(palavra).width>largUtil){
   var corte=palavra.length-1;
   while(corte>1&&ctx.measureText(palavra.slice(0,corte)).width>largUtil) corte--;
   atual=palavra.slice(0,corte); fechar();
   inicioAtual+=corte; palavra=palavra.slice(corte);
  }
  atual=palavra;
 });
 if(atual||!linhas.length) fechar();
 return linhas;
}
// Medida da faixa de texto da cutscene (hoje desenhada no DOM, no
// topo, pequena e rolavel — ver .jj-legenda): fonte pequena e altura
// contida no topo, sem cobrir Jesus nem a cena. Mantida como funcao
// pura de medida para quem precisar estimar a faixa.
function layoutBalao(ctx,W,H,texto){
 var dpr=window.innerWidth?Math.max(1,Math.min(2,W/window.innerWidth)):1;
 var cssW=W/dpr,cssH=H/dpr;
 var largCSS=Math.min(cssW-20,880);
 var fonteCSS=Math.max(12,Math.min(13.5,cssH*0.038));
 var layout=null;
 while(true){
  var fonte=fonteCSS*dpr;
  ctx.font=fonte+'px Arial';
  var padX=12*dpr;
  var linhas=quebrarLinhasBalao(ctx,texto,largCSS*dpr-2*padX);
  var linhaAlt=fonte*1.38,nomeAlt=fonte*1.1;
  var alt=Math.min(H*0.3,fonte*0.5+nomeAlt+linhas.length*linhaAlt+fonte*0.4);
  layout={larg:largCSS*dpr,alt:alt,linhas:linhas,fonte:fonte,padX:padX,
   linhaAlt:linhaAlt,nomeAlt:nomeAlt,dpr:dpr};
  if(alt<=H*0.3||fonteCSS<=11) break;
  fonteCSS-=0.5;
 }
 return layout;
}
function desenharCena(ctx,W,H){
 var cena=J.cena; if(!cena) return false;
 var agora=performance.now();
 var t=(agora-cena.inicio)/1000;
 var fala=cena.falas[cena.indice]||['',''];
 var quemFala=fala[0];
 // fundo da cena: ceu, colinas, chao (no acampamento, a ultima fala ja
 // e o amanhecer clareando)
 var amanhecendo=cena.acampamento&&cena.indice>=cena.falas.length-1;
 var noiteCena=cena.noite&&!amanhecendo;
 var ceu=ctx.createLinearGradient(0,0,0,H);
 if(amanhecendo){ ceu.addColorStop(0,'#3a6ba8'); ceu.addColorStop(0.55,'#f2b879'); ceu.addColorStop(1,'#e8f3d8'); }
 else if(noiteCena){ ceu.addColorStop(0,'#0d1a33'); ceu.addColorStop(0.55,'#2a3a5f'); ceu.addColorStop(1,'#3a4a3a'); }
 else{ ceu.addColorStop(0,'#5fb2e8'); ceu.addColorStop(0.5,'#bfe6f7'); ceu.addColorStop(1,'#e8f3d8'); }
 ctx.fillStyle=ceu; ctx.fillRect(0,0,W,H);
 // sol com raios / lua e estrelas
 if(noiteCena){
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
  ctx.fillStyle=noiteCena?'rgba(28,44,60,.8)':camada[1];
  ctx.beginPath(); ctx.moveTo(0,H*camada[0]);
  for(var px=0;px<=W;px+=W/camada[2]){
   ctx.lineTo(px,H*camada[0]-Math.abs(Math.sin(px/W*5+ci*2))*H*0.09-semear(px+ci)*H*0.03);
  }
  ctx.lineTo(W,H); ctx.lineTo(0,H); ctx.closePath(); ctx.fill();
 });
 // chao com caminho de terra
 ctx.fillStyle=noiteCena?'#33502f':'#69a854';
 ctx.fillRect(0,H*0.68,W,H*0.32);
 ctx.fillStyle=noiteCena?'#4a3d28':'#c2a06b';
 ctx.beginPath();
 ctx.moveTo(W*0.3,H); ctx.lineTo(W*0.46,H*0.68); ctx.lineTo(W*0.58,H*0.68); ctx.lineTo(W*0.78,H);
 ctx.closePath(); ctx.fill();
 // arvores ao fundo
 for(var a=0;a<7;a++){
  var ax=W*(0.05+a*0.15)+Math.sin(a*7)*W*0.02, ay=H*0.7, ae=H*0.055*(0.8+semear(a+9)*0.6);
  ctx.fillStyle='#5a4028'; ctx.fillRect(ax-ae*0.08,ay-ae*1.1,ae*0.16,ae*1.1);
  ctx.fillStyle=noiteCena?'#24402a':'#4c8a44';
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
 if(cena.comendo){
  // a frutifera ao lado de Jesus
  var arvX=W*0.7, arvE=H*0.11;
  ctx.fillStyle='#5a4028'; ctx.fillRect(arvX-arvE*0.09,chaoY-arvE*1.7,arvE*0.18,arvE*1.7);
  ctx.fillStyle='#3f7d3a';
  [[0,-2.15,0.95],[-0.62,-1.7,0.68],[0.62,-1.7,0.68],[0,-1.55,0.72]].forEach(function(c){
   ctx.beginPath(); ctx.arc(arvX+c[0]*arvE,chaoY+c[1]*arvE,c[2]*arvE,0,Math.PI*2); ctx.fill();
  });
  ctx.fillStyle='#d93a2b';
  for(var fr=0;fr<9;fr++){
   var fang=fr/9*Math.PI*2;
   ctx.beginPath();
   ctx.arc(arvX+Math.cos(fang)*arvE*0.85,chaoY-arvE*(1.85+Math.sin(fang)*0.45),arvE*0.11,0,Math.PI*2);
   ctx.fill();
  }
 }
 if(cena.acampamento){
  // fogueira no meio, discipulos sentados em volta
  var fogoX=W*0.55;
  var brilhoFogo=ctx.createRadialGradient(fogoX,chaoY-H*0.05,8,fogoX,chaoY-H*0.05,H*0.34);
  brilhoFogo.addColorStop(0,'rgba(255,170,70,.55)');
  brilhoFogo.addColorStop(1,'rgba(255,170,70,0)');
  ctx.fillStyle=brilhoFogo; ctx.fillRect(fogoX-H*0.34,chaoY-H*0.4,H*0.68,H*0.42);
  ctx.strokeStyle='#5a3d24'; ctx.lineWidth=Math.max(3,H*0.012); ctx.lineCap='round';
  for(var lenha=0;lenha<5;lenha++){
   var lang=lenha/5*Math.PI;
   ctx.beginPath();
   ctx.moveTo(fogoX-Math.cos(lang)*H*0.055,chaoY+Math.sin(lang)*H*0.012);
   ctx.lineTo(fogoX+Math.cos(lang)*H*0.055,chaoY-Math.sin(lang)*H*0.012);
   ctx.stroke();
  }
  var chamaAlt=H*(0.11+Math.abs(Math.sin(agora/130))*0.035);
  ctx.fillStyle='#ff8a2a';
  ctx.beginPath();
  ctx.moveTo(fogoX-H*0.045,chaoY);
  ctx.quadraticCurveTo(fogoX-H*0.02,chaoY-chamaAlt*0.6,fogoX+Math.sin(agora/170)*H*0.012,chaoY-chamaAlt);
  ctx.quadraticCurveTo(fogoX+H*0.03,chaoY-chamaAlt*0.55,fogoX+H*0.045,chaoY);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle='#ffd94d';
  ctx.beginPath();
  ctx.moveTo(fogoX-H*0.022,chaoY);
  ctx.quadraticCurveTo(fogoX,chaoY-chamaAlt*0.55,fogoX+Math.sin(agora/150)*H*0.008,chaoY-chamaAlt*0.72);
  ctx.quadraticCurveTo(fogoX+H*0.02,chaoY-chamaAlt*0.4,fogoX+H*0.022,chaoY);
  ctx.closePath(); ctx.fill();
  var sentados=discipulosAtivos();
  sentados.forEach(function(discipulo,di){
   var ladoDisc=di%2===0?1:-1;
   var ordem=Math.floor(di/2);
   desenharPessoa(ctx,fogoX+ladoDisc*W*(0.11+ordem*0.055),chaoY+H*0.012,
    H*0.062,discipulo.cor,false,0,{virado:-ladoDisc,ajoelhado:true});
  });
 }
 if(!cena.oracao&&!cena.comendo&&!cena.acampamento){
  desenharPessoa(ctx,outroX,chaoY,escOutro,cena.cor,false,0,{
   virado:-1,
   gesto:quemFala===cena.outro,
   falando:quemFala===cena.outro
  });
  ctx.font='bold '+Math.round(H*0.028)+'px Arial'; ctx.textAlign='center';
  ctx.fillStyle='rgba(10,25,40,.72)';
  var largNome=ctx.measureText(cena.outro).width+22;
  largNome=Math.min(largNome,W-16);
  caminhoArredondado(ctx,Math.max(8,Math.min(W-largNome-8,outroX-largNome/2)),chaoY-escOutro*3.35,largNome,H*0.045,9); ctx.fill();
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
 if(cena.comendo) jesusX=W*0.42;
 if(cena.acampamento) jesusX=W*0.4;
 desenharPessoa(ctx,jesusX,chaoY,escJesus,'#f5efe0',true,
  entrada<1&&!cena.acampamento?agora/110:0,{
   virado:1,
   gesto:entrada>=1&&quemFala==='Jesus'&&!cena.oracao&&!cena.comendo&&!cena.acampamento,
   falando:quemFala==='Jesus',
   ajoelhado:cena.oracao||cena.acampamento,
   orando:cena.oracao,
   comendo:cena.comendo?(cena.indice===0?-1:Math.min(1,(agora-cena.falaInicio)/3200)):undefined
  });
 // poeira dourada no ar (efeito de imagem)
 ctx.fillStyle='rgba(255,225,150,.75)';
 for(var d=0;d<36;d++){
  var dx=(semear(d+61)*W+agora/60*(0.4+semear(d+71)))%W;
  var dy=H*0.25+((semear(d+81)*H*0.55+agora/90*(0.3+semear(d+91)))%(H*0.55));
  ctx.beginPath(); ctx.arc(dx,dy,1.6+semear(d+101)*2.2,0,Math.PI*2); ctx.fill();
 }
 // Sem balao grande no canvas (pedido do David): a fala vai na faixa
 // pequena do topo (DOM, .jj-legenda, rolavel se longa) e a cena fica
 // limpa para ver o que acontece.
 // faixas pretas de cinema entrando
 var faixa=Math.min(1,t/0.7)*H*0.04; // faixas finas: tela limpa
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
'.jj-tela{position:fixed;inset:0;z-index:999;overscroll-behavior:none;background:#79b5dd;overflow:hidden;touch-action:none;font-family:Poppins,Noto Color Emoji,Segoe UI Emoji,Apple Color Emoji,Arial,sans-serif}',
'.jj-tela button,.jj-tela input,.jj-tela textarea,.jj-tela select{font-family:inherit;font-weight:600}',
'.jj-3d{position:absolute;inset:0}.jj-3d canvas{display:block}',
'#jj-canvas{position:absolute;inset:0;display:block;pointer-events:none;z-index:2}',
'.jj-hud{z-index:3}.jj-joy{z-index:3}.jj-botoes{z-index:3}.jj-bee{z-index:3}',
'.jj-em-cena .jj-hud,.jj-em-cena .jj-joy,.jj-em-cena .jj-botoes,.jj-em-cena .jj-bee,.jj-em-cena .jj-flutuantes{display:none!important}',
'.jj-hud{position:absolute;top:0;left:0;right:0;display:flex;justify-content:space-between;align-items:flex-start;gap:10px;padding:10px 12px;pointer-events:none;color:#fff;text-shadow:0 1px 4px rgba(0,0,0,.65)}',
'.jj-hud-esq{display:flex;flex-direction:column;gap:2px;max-width:62%;opacity:1;transition:opacity .8s ease}',
'.jj-hud-esq.jj-missao-oculta{opacity:0}',
'.jj-hud-esq b{font-size:15px;overflow-wrap:anywhere}.jj-hud-esq span{font-size:12.5px;overflow-wrap:anywhere}',
'.jj-hud-dir{display:flex;align-items:center;gap:10px;font-weight:bold}',
'#jj-pause{pointer-events:auto;width:48px;height:48px;flex:none;border-radius:50%;border:1px solid rgba(20,30,45,.14);background:rgba(255,255,255,.97);color:#14181f;font-size:20px;line-height:1;cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,.22)}',
'.jj-pilula{pointer-events:none;display:flex;align-items:center;gap:10px;flex:none}',
'.jj-pilula-btn{pointer-events:auto;width:48px;height:48px;flex:none;border:1px solid rgba(20,30,45,.14);background:rgba(255,255,255,.97);color:#14181f;border-radius:50%;display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,.22)}',
'.jj-pilula-btn.desligado{opacity:.35}',
'.jj-pilula-btn:active{background:#eef2f6}',
'.jj-hud-esq{display:none!important}',
'.jj-hud-dir span{display:none!important}',


'.jj-bee{position:absolute;top:17%;left:50%;transform:translateX(-50%);background:rgba(255,255,255,.92);border-radius:999px;padding:4px 16px;font-weight:bold;color:#5a4310;pointer-events:none;max-width:92vw;text-align:center}',
'.jj-joy{position:absolute;left:26px;bottom:26px;width:132px;height:132px;border-radius:50%;background:rgba(255,255,255,.16);border:2px solid rgba(255,255,255,.55);touch-action:none}',
'.jj-knob{position:absolute;left:50%;top:50%;width:58px;height:58px;border-radius:50%;background:rgba(255,255,255,.78);border:2px solid rgba(20,50,80,.5);transform:translate(-50%,-50%);pointer-events:none}',
'.jj-botoes{position:absolute;right:24px;bottom:30px;display:flex;flex-direction:column;gap:14px;align-items:flex-end}',
'.jj-botoes button{border:2px solid rgba(255,255,255,.75);border-radius:999px;padding:16px 24px;font-size:15.5px;font-weight:bold;color:#fff;background:rgba(10,30,50,.6);cursor:pointer;touch-action:none}',
'#jj-acao{background:#1a73c9}',
'#jj-correr.ativo{background:#e8a33d}',
'.jj-virar{position:absolute;inset:0;z-index:5;display:none;align-items:center;justify-content:center;text-align:center;background:#10283f;color:#fff;padding:24px}',
'.jj-painel{position:absolute;inset:0;z-index:6;display:flex;align-items:center;justify-content:center;background:rgba(5,15,28,.55);padding:16px;box-sizing:border-box}',
'.jj-caixa{background:#fff;color:#1c2733;border:1px solid rgba(20,30,45,.12);border-radius:22px;padding:20px 22px;max-width:620px;width:100%;max-height:92%;overflow:auto;overflow-wrap:anywhere;box-shadow:0 14px 40px rgba(0,0,0,.28)}',
'.jj-caixa h3{margin:4px 0 8px;font-size:20px;color:#14181f}',
'.jj-ano{letter-spacing:2px;font-size:12px;font-weight:bold;color:#a87b00;margin:0}',
'.jj-ref{color:#5b6b7a;font-size:12.5px}',
'.jj-fala{font-size:16.5px;line-height:1.5}',
'.jj-versiculo{font-family:Lora,Noto Color Emoji,Segoe UI Emoji,Apple Color Emoji,Georgia,serif;font-style:italic;font-size:16.5px;line-height:1.5;color:#6b4e00}',
'.jj-linha-botoes{display:flex;gap:10px;flex-wrap:wrap;margin-top:16px}',
'.jj-linha-botoes button{flex:1;min-width:min(140px,100%);border:0;border-radius:12px;padding:15px 16px;font-size:15px;font-weight:bold;cursor:pointer;color:#fff;overflow-wrap:anywhere;white-space:normal}',
'.jj-azul{background:#1a73c9}.jj-vermelho{background:#c92b3a}.jj-amarelo{background:#e8b93d;color:#3a2c00!important}.jj-preto{background:#111}',
'#jj-orar{background:rgba(122,82,0,.78)}',
'.jj-painel-cena{background:transparent;align-items:flex-start;justify-content:center;pointer-events:none;padding:8px 10px 0}',
'.jj-legenda{pointer-events:none;display:flex;align-items:center;gap:6px 10px;background:rgba(10,22,38,.72);border:1px solid rgba(255,255,255,.18);border-radius:12px;padding:6px 8px 6px 12px;width:100%;max-width:min(96vw,880px);color:#eef4fb;text-align:left;box-sizing:border-box;box-shadow:0 6px 18px rgba(0,0,0,.3)}',
'.jj-legenda-info{pointer-events:none;flex:0 1 auto;min-width:0;display:flex;flex-direction:column;gap:1px;max-width:34%}',
'.jj-legenda-titulo{font-size:11px;font-weight:bold;letter-spacing:.4px;color:#ffd94d;line-height:1.3;overflow-wrap:anywhere}',
'.jj-legenda-conta{font-size:11px;color:#b9c9da;line-height:1.3;white-space:nowrap}',
'.jj-legenda-fala{pointer-events:auto;flex:1 1 auto;min-width:0;max-height:24vh;overflow-y:auto;-webkit-overflow-scrolling:touch;touch-action:pan-y;font-size:13px;line-height:1.38;overflow-wrap:anywhere;padding-right:2px}',
'.jj-legenda-quem{color:#ffe9b0}',
'.jj-legenda .jj-linha-botoes{margin:0;flex:none}',
'.jj-legenda .jj-btn-cena{pointer-events:auto;flex:none;min-width:0;min-height:40px;padding:8px 14px;font-size:13.5px;border-radius:999px;box-shadow:0 6px 18px rgba(0,0,0,.35)}',
'@media (max-width:640px){.jj-legenda-info{max-width:26%}.jj-legenda-titulo{font-size:10px}.jj-legenda-fala{font-size:13px;max-height:28vh}}',
'.jj-hud-esq{flex:1}',
'#jj-musica-btn{pointer-events:auto;flex:none;display:flex;align-items:center;justify-content:center;width:56px;height:56px;padding:0;border-radius:50%;border:3px solid #fff;background:radial-gradient(circle at 35% 30%,#4db2ff,#0b6fd6 65%,#084e9e);color:#fff;font-size:28px;line-height:1;cursor:pointer;box-shadow:0 4px 14px rgba(0,40,90,.55),0 0 0 2px rgba(11,111,214,.45)}',
'.jj-musica-painel{position:absolute;top:64px;right:12px;z-index:4;width:min(340px,86vw);max-height:76vh;overflow:auto;background:#fff;color:#1c2733;border:1px solid rgba(20,30,45,.12);border-radius:20px;padding:14px;box-sizing:border-box;box-shadow:0 14px 40px rgba(0,0,0,.28)}',
'.jj-musica-topo{display:flex;align-items:center;justify-content:space-between;gap:10px}',
'.jj-musica-topo b{font-size:14.5px}',
'#jj-musica-fechar{flex:none;width:34px;height:34px;border-radius:50%;border:1px solid rgba(20,30,45,.2);background:#fff;color:#14181f;font-size:15px;cursor:pointer}',
'#jj-yt-wrap{margin-top:10px;border-radius:10px;overflow:hidden}#jj-yt-wrap iframe{display:block;width:100%}',
'.jj-musica-agora{display:flex;align-items:center;gap:10px;margin-top:10px;background:#f2f5f8;border-radius:10px;padding:8px 10px}',
'#jj-musica-titulo{flex:1;font-size:13.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
'#jj-musica-playpause{flex:none;width:40px;height:40px;border-radius:50%;border:0;background:#1a73c9;color:#fff;font-size:16px;cursor:pointer}',
'#jj-musica-lista{display:flex;flex-direction:column;gap:6px;margin-top:10px;max-height:34vh;overflow:auto}',
'.jj-musica-item{display:flex;flex-direction:column;align-items:flex-start;gap:1px;text-align:left;border:1px solid rgba(20,30,45,.14);background:#fff;color:#1c2733;border-radius:10px;padding:9px 11px;cursor:pointer;font-size:13.5px}',
'.jj-musica-item.tocando{border-color:#ffd94d;background:rgba(255,217,77,.16)}',
'.jj-musica-autor{font-size:12px;color:#5b6b7a}',
'.jj-musica-vazia{font-size:13.5px;color:#5b6b7a;line-height:1.5;margin:4px 0}',
'.jj-volume{display:flex;align-items:center;gap:10px;margin-top:12px;font-size:14px;font-weight:bold}',
'.jj-musica-posicao{font-size:12px;opacity:.85;margin-top:4px}',
'.jj-musica-agora button:disabled{opacity:.35}',
'.jj-volume input{flex:1;accent-color:#ffd94d;height:28px}',
'.jj-flutuantes{position:absolute;inset:0;z-index:7;pointer-events:none;overflow:hidden}',
'.jj-flutua{position:absolute;top:34%;transform:translateX(-50%);font-size:30px;font-weight:bold;color:#ffd94d;text-shadow:0 2px 8px rgba(0,0,0,.75);animation:jj-subir 1.6s ease-out forwards;max-width:92vw;text-align:center;overflow-wrap:anywhere}',
'.jj-flutua-neg{color:#ff6b5e}',
'.jj-flutua-nivel{top:22%;font-size:24px;color:#ffe9a0;background:rgba(10,22,38,.55);border-radius:999px;padding:6px 18px}',
'.jj-flutua-coracao{font-size:26px}',
'@keyframes jj-subir{0%{opacity:0;margin-top:26px}18%{opacity:1}100%{opacity:0;margin-top:-64px}}'
].join('\n');
var estilo=document.createElement('style');
estilo.textContent=CSS_JJ;
document.head.appendChild(estilo);
window.JOGO_JESUS_DADOS.oracoes=ORACOES;
window.JOGO_JESUS_DADOS.vetorMovimento=vetorMovimento;
window.JOGO_JESUS_DADOS.aplicarArrastoCamera=aplicarArrastoCamera;
window.JOGO_JESUS_DADOS.alturaTerreno=alturaTerreno;
window.JOGO_JESUS_DADOS.alturaChao=alturaChao;
window.JOGO_JESUS_DADOS.casas=CASAS;
window.JOGO_JESUS_DADOS.estado=function(){ return J; };
window.JOGO_JESUS_DADOS.cena3d=function(){ return T3; };
window.JOGO_JESUS_DADOS.nomeArquivoVoz=nomeArquivoVoz;
window.JOGO_JESUS_DADOS.nivelDePontos=nivelDePontos;
window.JOGO_JESUS_DADOS.pontosNormalizados=pontosNormalizados;
window.JOGO_JESUS_DADOS.valorCategoria=VALOR_CATEGORIA;
window.JOGO_JESUS_DADOS.gerarOvelhaLivre=gerarOvelhaLivre;
window.JOGO_JESUS_DADOS.salvarOvelhaLivre=salvarOvelhaLivre;
window.JOGO_JESUS_DADOS.ganharPontos=ganharPontos;
window.JOGO_JESUS_DADOS.frutiferas=FRUTIFERAS;
window.JOGO_JESUS_DADOS.decor=DECOR;
window.JOGO_JESUS_DADOS.infoItem=infoItem;
window.JOGO_JESUS_DADOS.carregandoVisual=carregandoVisual;
window.JOGO_JESUS_DADOS.distCaminho=distCaminho;
window.JOGO_JESUS_DADOS.longeDeMissao=longeDeMissao;
window.JOGO_JESUS_DADOS.apanharFruta=apanharFruta;
window.JOGO_JESUS_DADOS.easterEggs=EASTER_EGGS;
window.JOGO_JESUS_DADOS.npcsAmbiente=NPCS_AMBIENTE;
window.JOGO_JESUS_DADOS.religiosos=RELIGIOSOS;
window.JOGO_JESUS_DADOS.discipulos=DISCIPULOS;
window.JOGO_JESUS_DADOS.discipulosAtivos=discipulosAtivos;
window.JOGO_JESUS_DADOS.patrulhasRomanas=PATRULHAS_ROMANAS;
window.JOGO_JESUS_DADOS.relogio={avancar:avancarRelogio,horaVisual:horaVisualAtual,
 formatar:formatarRelogio,ehNoite:ehNoiteJogo,aplicarHora:aplicarHoraDoDia};
window.JOGO_JESUS_DADOS.podeAcampar=podeAcampar;
window.JOGO_JESUS_DADOS.acampar=acampar;
window.JOGO_JESUS_DADOS.migrarProgresso=migrarProgressoJesus;
window.JOGO_JESUS_DADOS.acaoAtual=acaoAtual;
window.JOGO_JESUS_DADOS.hudEmCena=hudEmCena;
window.JOGO_JESUS_DADOS.mostrarNomeMissao=mostrarNomeMissao;
window.JOGO_JESUS_DADOS.esconderNomeMissao=esconderNomeMissao;
window.JOGO_JESUS_DADOS.mostrarCutscene=mostrarCutscene;
window.JOGO_JESUS_DADOS.fecharPainelVoltar=fecharPainelVoltar;
window.JOGO_JESUS_DADOS.tocarFala=tocarFala;
window.JOGO_JESUS_DADOS.qualidade={estado:QUALIDADE_JESUS,vigiarFps:vigiarFpsJesus,pixelRatio:pixelRatioJesus,raioAmbiente:raioAmbienteJesus};
window.JOGO_JESUS_DADOS.vozes={arquivoDaVoz:arquivoDaVoz,carregarVozes:carregarVozes};
window.JOGO_JESUS_DADOS.layoutBalao=layoutBalao;
window.JOGO_JESUS_DADOS.pedacosFala=pedacosFala;
window.JOGO_JESUS_DADOS.desenharCena=desenharCena;
window.JOGO_JESUS_DADOS.pararVoz=pararVoz;
window.JOGO_JESUS_DADOS.moverComColisao=moverComColisao;
window.JOGO_JESUS_DADOS.distanciaAteCasa=distanciaAteCasa;
window.JOGO_JESUS_DADOS.resolverColisaoCasas=resolverColisaoCasas;
window.JOGO_JESUS_DADOS.atualizarDiscipulos=atualizarDiscipulos;
window.JOGO_JESUS_DADOS.easterEggPerto=easterEggPerto;
window.JOGO_JESUS_DADOS.mundo=MUNDO;
window.JOGO_JESUS_DADOS.escalaMapa=ESCALA_MAPA;
window.JOGO_JESUS_DADOS.velocidades={andar:VEL_ANDAR,correr:VEL_CORRER};
window.JOGO_JESUS_DADOS.agua={ehLago:ehLago,ehRio:ehRio,centroRio:centroRio,
 naAguaOuMargem:naAguaOuMargem,segmentoNaAgua:segmentoNaAgua,
 rotaNaAgua:rotaNaAgua,casaNaAgua:casaNaAgua,lago:LAGO};
window.JOGO_JESUS_DADOS.abrirJogoJesus=abrirJogoJesus;
window.JOGO_JESUS_DADOS.fecharJogoJesus=fecharJogoJesus;
window.JOGO_JESUS_DADOS.perguntas=PERGUNTAS_DISCIPULOS;
window.JOGO_JESUS_DADOS.perguntaElegivel=perguntaElegivel;
window.JOGO_JESUS_DADOS.musica={tocarMusica:tocarMusica,avancarMusica:avancarMusica,alternarPlayPauseMusica:alternarPlayPauseMusica,pararMusica:pararMusica,alternarPainelMusica:alternarPainelMusica,aplicarVolumes:aplicarVolumes,definirDucking:definirDucking,volumes:function(){ return VOL; },estado:function(){ return MUS; },
 tempoAtual:tempoAtualMusica,entregarParaLouvor:entregarMusicaParaLouvor,adotarDoLouvor:adotarMusicaDoLouvor};
window.JOGO_JESUS_DADOS.snapshot={salvar:salvarSnapshotJesus,limpar:limparSnapshotJesus,
 coletar:coletarEstadoSnapshot,aplicar:aplicarEstadoRestaurado,chave:CHAVE_EM_ANDAMENTO};
window.abrirJogoJesus=abrirJogoJesus;
window.renderizarCardJesus=renderizarCardJesus;
window.renderizarAvisosCriador=renderizarAvisosCriador;
renderizarCardJesus();
// capa do Ministerio entra no palco dos jogos girando na hora,
// mesmo se a grade renderizou antes deste script carregar
try{
 var caixaGiro=document.getElementById('jogos-conteudo');
 if(caixaGiro&&caixaGiro.querySelector('.jogo-tile')&&
    typeof montarJogosGirando==='function') montarJogosGirando(caixaGiro);
}catch(e){}
renderizarAvisosCriador();
setInterval(function(){ renderizarCardJesus(); renderizarAvisosCriador(); },8000);
})();
