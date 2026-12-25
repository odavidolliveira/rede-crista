// ===== Ministério de Jesus — mundo aberto 3D de verdade =====
// Three.js (baixado da CDN ao abrir o jogo) com terreno, casas, arvores e
// personagens 3D articulados; joystick no celular deitado em tela cheia,
// camera orbital que gira arrastando o dedo na metade direita, missoes
// na ordem dos evangelhos, cutscenes com voz e versiculo, do batismo no
// Jordao ate a Santa Ceia. Textos conferidos com as referencias citadas.
(function(){
'use strict';
var MUNDO={largura:260,altura:180};
function missoesJesus(){
 // tipo: falar | coletar | entregar | ensinar | encontrar | atravessar
 return [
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
 {ano:2,titulo:'A multiplicação dos pães',ref:'João 6:1-14',tipo:'entregar',categoria:'milagre',inicio:[60,36],alvo:[56,32],itens:5,itemNome:'pão e peixe',entrega:[68,40],npc:'Multidão',cor:'#8a6d3b',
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
 {ano:3,titulo:'A viúva pobre',ref:'Marcos 12:41-44',tipo:'falar',categoria:'ajudar',inicio:[236,80],alvo:[242,84],npc:'Viúva pobre',cor:'#8a7a5a',
  objetivo:'Veja a viúva junto ao gazofilácio.',
  falas:[['Narrador','E veio uma pobre viúva, e lançou duas pequenas moedas.'],['Jesus','Em verdade vos digo que esta pobre viúva lançou mais do que todos os que lançaram no gazofilácio; porque ela, da sua pobreza, lançou tudo o que tinha.']],
  versiculo:'"Ela, da sua pobreza, lançou tudo o que tinha." — Marcos 12:44'},
 {ano:3,titulo:'O lava-pés',ref:'João 13:1-17',tipo:'entregar',categoria:'ajudar',inicio:[228,92],alvo:[222,88],itens:1,itemNome:'bacia com água',entrega:[234,96],npc:'Discípulos',cor:'#4a6b8a',noite:true,
  objetivo:'Pegue a bacia e lave os pés dos discípulos.',
  falas:[['Pedro','Senhor, tu lavas-me os pés a mim?'],['Jesus','Se eu te não lavar, não tens parte comigo.'],['Jesus','Se eu, vosso Senhor e Mestre, vos lavei os pés, vós deveis também lavar os pés uns aos outros.']],
  versiculo:'"Vós deveis também lavar os pés uns aos outros." — João 13:14'},
 {ano:3,titulo:'A Santa Ceia',ref:'Mateus 26:26-28; João 13:21-30',tipo:'falar',categoria:'nenhuma',inicio:[230,98],alvo:[238,100],npc:'Os doze',cor:'#7a2d2d',noite:true,final:true,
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
// Arvores frutiferas: figueiras e frutiferas perto das vilas, dos caminhos
// e do rio, longe dos pontos de missao e fora da agua. A fruta volta
// depois de um tempo; comer e vida (coracao), nao ponto.
var FRUTIFERAS=(function(){
 var lista=[];
 var bases=[[102,76],[120,80],[176,104],[206,118],[220,100],[238,76],[146,110],[134,42],[206,90],[70,55]];
 for(var i=0;i<90&&lista.length<26;i++){
  var base=bases[i%bases.length];
  var ang=semear(i+401)*Math.PI*2, dist=9+semear(i+411)*16;
  var x=Math.max(6,Math.min(254,base[0]+Math.cos(ang)*dist));
  var y=Math.max(6,Math.min(174,base[1]+Math.sin(ang)*dist));
  if(ehLago(x,y)||ehRio(x,y)) continue;
  var perto=false;
  lista.forEach(function(f){ if(Math.hypot(f.x-x,f.y-y)<11) perto=true; });
  missoesJesus().forEach(function(m){
   [m.inicio,m.alvo,m.entrega].forEach(function(pt){
    if(pt&&Math.hypot(pt[0]-x,pt[1]-y)<5.5) perto=true;
   });
  });
  if(perto) continue;
  lista.push({x:x,y:y,esc:0.95+semear(i+421)*0.5});
 }
 return lista;
})();
function semear(n){ var x=Math.sin(n*127.1)*43758.5453; return x-Math.floor(x); }
var DECOR=[];
for(var i=0;i<720;i++){
 var x=6+semear(i+1)*248, y=6+semear(i+101)*168;
 var tipo=semear(i+201)<0.55?'arvore':(semear(i+201)<0.8?'pedra':'arbusto');
 if(ehLago(x,y)||ehRio(x,y)) continue;
 if(ehDeserto(x,y)&&tipo==='arvore') tipo='pedra';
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
   pontos.push([m.alvo[0]+Math.cos(ang)*(4+i*1.6),m.alvo[1]+Math.sin(ang)*(3+i*1.2)]);
  }
 });
 [[102,76],[120,80],[176,104],[206,118],[220,100],[238,76],[146,110]].forEach(function(c,ci){
  var aceitas=0;
  for(var k=0;k<220&&aceitas<9;k++){
   var casa={x:c[0]-12+semear(ci*977+k*3)*24,
             y:c[1]-10+semear(ci*977+k*3+50)*20,
             esc:0.8+semear(ci*977+k*3+90)*0.7};
   if(ehLago(casa.x,casa.y)||ehRio(casa.x,casa.y)) continue;
   var longe=true;
   for(var pi=0;pi<pontos.length;pi++){
    if(Math.hypot(casa.x-pontos[pi][0],casa.y-pontos[pi][1])<3.0*casa.esc+1.6){ longe=false; break; }
   }
   if(!longe) continue;
   for(var oi=0;oi<CASAS.length;oi++){
    if(Math.hypot(CASAS[oi].x-casa.x,CASAS[oi].y-casa.y)<4.6){ longe=false; break; }
   }
   if(!longe) continue;
   CASAS.push(casa); aceitas++;
  }
 });
})();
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
// ===== Pontos e evolucao =====
// Missao +1; categoria soma por cima (ensinar/cura +3, milagre +2,
// ajudar/ovelha +5). Bonus secretos existem, mas o jogo nao os explica:
// so aparece o "+N" flutuando quando acontece. Descobrir faz parte.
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
// Pontos da escala antiga (centenas) viram o equivalente na nova escala:
// o que as missoes ja concluidas valeriam hoje. Depois disso, pontosV2=1.
function pontosNormalizados(p){
 if(!p) return 0;
 if(p.pontosV2) return Math.max(0,p.pontos||0);
 if(!(p.pontos>0)) return 0;
 var concluidas=p.concluiu>0?MISSOES.length:Math.min(MISSOES.length,p.faseMaxima||0);
 var total=0;
 for(var i=0;i<concluidas;i++) total+=1+(VALOR_CATEGORIA[MISSOES[i].categoria]||0);
 return total;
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
// Resgate de ovelha (missao ou livre): +5 e, sem explicar nada, bonus
// quando duas vidas sao salvas em curtissimo tempo.
function registrarResgateOvelha(){
 ganharPontos(5,'🐑');
 var agora=performance.now();
 if(J.ultimoResgateOvelha&&agora-J.ultimoResgateOvelha<5000){
  J.ultimoResgateOvelha=0;
  ganharPontos(2,'🐑🐑');
 }else J.ultimoResgateOvelha=agora;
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
 card.appendChild(el('p','muted',MISSOES.length+' missões • mundo aberto em 3D • vire o celular de lado para jogar'));
 var conta=(typeof contaAtual==='function')?contaAtual():null;
 var p=progressoJesus();
 var prog=el('p','muted');
 if(!conta) prog.textContent='Para jogar, entre na sua conta — assim seu progresso fica salvo.';
 else if(p.concluiu>0) prog.textContent='Você já completou a jornada '+p.concluiu+(p.concluiu===1?' vez':' vezes')+' · ⭐ '+pontosNormalizados(p)+' pontos · '+nivelDePontos(pontosNormalizados(p)).titulo+'. Pode jogar de novo.';
 else if(p.faseMaxima>0) prog.textContent='Sua jornada: missão '+(p.faseMaxima+1)+' de '+MISSOES.length+' · ⭐ '+pontosNormalizados(p)+' pontos · '+nivelDePontos(pontosNormalizados(p)).titulo+'.';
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
 var camada3d=el('div','jj-3d'); camada3d.id='jj-3d';
 tela.appendChild(camada3d);
 var canvas=document.createElement('canvas'); canvas.id='jj-canvas';
 tela.appendChild(canvas);
 var hud=el('div','jj-hud');
 hud.innerHTML='<button type="button" id="jj-musica-btn" aria-label="Ouvir louvores da minha pasta" title="Minha pasta de louvores">🎵</button>'
  +'<div class="jj-hud-esq"><b id="jj-missao"></b><span id="jj-objetivo"></span></div>'
  +'<div class="jj-hud-dir"><span id="jj-vidas"></span><span id="jj-pontos"></span>'
  +'<button type="button" id="jj-pause" aria-label="Pausar">❚❚</button></div>';
 tela.appendChild(hud);
 var bee=el('div','jj-bee'); bee.id='jj-bee'; bee.style.display='none'; tela.appendChild(bee);
 var flutuantes=el('div','jj-flutuantes'); flutuantes.id='jj-flutuantes'; tela.appendChild(flutuantes);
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
 var painelMusica=el('div','jj-musica-painel'); painelMusica.id='jj-musica-painel'; painelMusica.style.display='none';
 painelMusica.innerHTML='<div class="jj-musica-topo"><b>🎵 Minha pasta de louvores</b>'
  +'<button type="button" id="jj-musica-fechar" aria-label="Fechar">✕</button></div>'
  +'<div id="jj-yt-wrap" style="display:none"><div id="jj-yt"></div></div>'
  +'<div class="jj-musica-agora"><span id="jj-musica-titulo">Nenhuma música tocando</span>'
  +'<button type="button" id="jj-musica-playpause" aria-label="Pausar ou continuar">▶</button></div>'
  +'<div id="jj-musica-lista"></div>'
  +'<label class="jj-volume">🎵 Música <input type="range" id="jj-vol-musica" min="0" max="100" step="1"></label>'
  +'<label class="jj-volume">🗣️ Vozes do jogo <input type="range" id="jj-vol-vozes" min="0" max="100" step="1"></label>';
 tela.appendChild(painelMusica);
 document.body.appendChild(tela);
 return tela;
}
function abrirJogoJesus(missaoInicial){
 montarOverlay();
 J={missao:missaoInicial,x:0,y:0,yaw:0,pitch:0.55,distCam:14,direcao:0,passo:0,vidas:6,pontos:pontosNormalizados(progressoJesus()),
    rodando:true,pausado:false,cutscene:false,coletados:0,carregando:false,ovelhaSegue:false,
    lobos:[],itens:[],teclas:{},joy:{x:0,y:0,ativo:false,id:null},cam:{id:null,ultimoX:0,ultimoY:0},
    correr:false,invencivelAte:0,sermoesFeitos:{},ultimoQuadro:0,tempoMissao:0,pronto3d:false,
    altura:0,alturaAlvo:0,noTelhado:null,virado:1,andando:false,cena:null,orandoAte:0,ultimaOracao:-60000,oracoesFeitas:{},
    ovelhasLivres:[],tempoProximaOvelha:40,ultimoResgateOvelha:0,perdeuCoracaoMissao:false,morto:false,
    bonusSessao:{},ladoRio:0,dentroRio:false,ultimoGanhoMissao:null,
    frutasEstado:FRUTIFERAS.map(function(){ return {temFruta:true,voltaEm:0}; })};
 prepararMissao(missaoInicial,true);
 ligarControles();
 ligarMusica();
 mostrarPainel('<h3>Carregando o mundo 3D...</h3><p>Preparando a Galileia: lago, monte, vilas e o rio Jordão. 🙏</p>',[]);
 carregarThree(function(){
  if(!J||!J.rodando) return;
  try{
   construirMundo3D();
   J.pronto3d=true;
   ligarCamera3D();
   redimensionar();
   esconderPainel();
  }catch(e){
   if(window.console) console.error('Ministério de Jesus 3D:',e);
   mostrarPainel('<h3>Não consegui abrir o 3D</h3><p>Seu aparelho não conseguiu montar o mundo 3D agora. Feche e tente de novo.</p>',
    [{texto:'Voltar',classe:'jj-azul',fn:function(){ fecharJogoJesus(false); }}]);
  }
 },function(){
  if(!J||!J.rodando) return;
  mostrarPainel('<h3>Sem internet para baixar o 3D</h3><p>O jogo em 3D precisa de internet na primeira abertura para baixar o motor do jogo. Conecte-se e tente de novo — depois ele fica guardado no aparelho.</p>',
   [{texto:'Voltar',classe:'jj-azul',fn:function(){ fecharJogoJesus(false); }}]);
 });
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
 p.pontos=J.pontos; p.pontosV2=1;
 p.tentativas=(p.tentativas||0)+1;
 salvarProgressoJesus(p);
}
// posicionar=true so ao ABRIR o jogo (continuar jornada / Ano 1) e no
// retry apos perder os coracoes. Ao concluir uma missao e tocar Continuar,
// Jesus FICA onde esta e anda ate a proxima missao (sem teletransporte).
function prepararMissao(indice,posicionar){
 var m=MISSOES[indice];
 J.missao=indice;
 if(posicionar){
  J.x=m.inicio[0]; J.y=m.inicio[1];
  J.altura=0; J.alturaAlvo=0; J.noTelhado=null;
 }
 // camera e Jesus virados para o novo destino, para a caminhada comecar
 // ja olhando para o feixe dourado
 J.yaw=Math.atan2(m.alvo[0]-J.x,-(m.alvo[1]-J.y));
 J.direcao=Math.atan2(m.alvo[0]-J.x,m.alvo[1]-J.y);
 J.coletados=0; J.carregando=false; J.ovelhaSegue=false; J.tempoMissao=0;
 J.vidas=6; J.perdeuCoracaoMissao=false; J.morto=false;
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
 sincronizarMissao3D();
 if(!posicionar) mostrarAberturaMissao();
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
 if(ep) ep.textContent=J.pontos+' pts ⭐ '+nivelDePontos(J.pontos).titulo;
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
 var melhor=null,menor=4.4;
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
 // Acao da missao primeiro: o Ensinar livre da multidao nao pode roubar
 // o lugar do Pegar/Entregar/Falar quando os dois estao perto.
 if(m.tipo==='ensinar'&&distancia(J.x,J.y,m.alvo[0],m.alvo[1])<8)
  return {texto:'📖 Ensinar',fn:function(){ concluirMissao(); }};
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
   itemPerto.pego=true; J.coletados++; atualizarHud();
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
 var idxMultidao=pertoDaMultidao();
 if(idxMultidao>=0) return {texto:'📖 Ensinar',fn:function(){
  var sermao=SERMOES[idxMultidao%SERMOES.length];
  var primeira=!J.sermoesFeitos[idxMultidao];
  J.sermoesFeitos[idxMultidao]=true;
  mostrarCutscene(sermao.titulo,sermao.ref,sermao.falas,function(){
   var ensinadas=Object.keys(J.sermoesFeitos).length;
   if(ensinadas>=3&&!J.bonusSessao.tresMultidoes){
    J.bonusSessao.tresMultidoes=true; ganharPontos(2,'📖');
   }
   fecharPainelVoltar();
  },primeira?3:0,
   {multidao:true,audioBase:'s'+((idxMultidao%SERMOES.length)+1)});
 }};
 // fruta: abaixo das acoes de missao, da ovelha e do Ensinar livre
 // (nao rouba nenhum deles), acima de subir no telhado
 var frutiferaPerto=null;
 FRUTIFERAS.forEach(function(arvore,i){
  if(J.frutasEstado[i].temFruta&&distancia(J.x,J.y,arvore.x,arvore.y)<3.6)
   frutiferaPerto=i;
 });
 if(frutiferaPerto!==null) return {texto:'🍎 Apanhar fruta',fn:function(){
  apanharFruta(frutiferaPerto);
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
  function(){
   if(lugarDeOracao&&!J.bonusSessao.oracaoRetiro){
    J.bonusSessao.oracaoRetiro=true; ganharPontos(1,'🙏');
   }
   fecharPainelVoltar();
  },0,{oracao:true,audioBase:'o'+(indiceOracao+1)});
}
function quadro(agora){
 if(!J||!J.rodando) return;
 var dt=Math.min(0.05,(agora-(J.ultimoQuadro||agora))/1000||0.016);
 J.ultimoQuadro=agora;
 if(J.pronto3d&&!J.pausado&&!J.cutscene) atualizar(dt);
 if(J.pronto3d&&!J.cena) atualizarCena3D(dt);
 desenharOverlay2D();
 atualizarAcao();
 requestAnimationFrame(quadro);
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
  if(ehLago(x,y)||ehRio(x,y)) continue;
  var dentroDeCasa=false;
  for(var i=0;i<CASAS.length;i++)
   if(distancia(x,y,CASAS[i].x,CASAS[i].y)<3.2*CASAS[i].esc){ dentroDeCasa=true; break; }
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
 if(Math.random()<0.45&&J.lobos.length<5){
  J.lobos.push({x:primeira.x+6,y:primeira.y+4,vel:2.0,fase:0,livre:true,ovelhaRef:primeira});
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
 var frente=0, lado=0;
 if(J.teclas['arrowup']||J.teclas['w']) frente+=1;
 if(J.teclas['arrowdown']||J.teclas['s']) frente-=1;
 if(J.teclas['arrowleft']||J.teclas['a']) lado-=1;
 if(J.teclas['arrowright']||J.teclas['d']) lado+=1;
 if(J.joy.ativo){ frente+=-J.joy.y; lado+=J.joy.x; }
 var mag=Math.hypot(frente,lado);
 if(mag>1){ frente/=mag; lado/=mag; mag=1; }
 var vel=(J.correr?13:7.5)*(J.ovelhaSegue?0.85:1)*(naAguaDoRio(J.x,J.y)&&!J.noTelhado?0.72:1); // correnteza segura um pouco
 if(mag>0.08){
  // frente = direcao da camera; lado = direita da camera (joystick nao gira)
  var vetor=vetorMovimento(J.yaw,frente,lado);
  var vx=vetor.x*vel*dt;
  var vy=vetor.y*vel*dt;
  J.x=Math.max(3,Math.min(MUNDO.largura-3,J.x+vx));
  J.y=Math.max(3,Math.min(MUNDO.altura-3,J.y+vy));
  J.direcao=Math.atan2(vetor.x,vetor.y);
  J.passo+=dt*(J.correr?11:8);
  J.andando=true;
  if(lado>0.25) J.virado=1; else if(lado<-0.25) J.virado=-1;
 }else J.andando=false;
 // nao atravessa as casas (no telhado, anda por cima)
 if(!J.noTelhado){
  for(var ci=0;ci<CASAS.length;ci++){
   var casaCol=CASAS[ci];
   var dxCol=J.x-casaCol.x, dyCol=J.y-casaCol.y;
   var raioCol=1.95*casaCol.esc;
   var distCol=Math.hypot(dxCol,dyCol);
   if(distCol>0.01&&distCol<raioCol){
    J.x=casaCol.x+dxCol/distCol*raioCol;
    J.y=casaCol.y+dyCol/distCol*raioCol;
   }
  }
 }
 // altura: subir/descer do telhado com animacao
 J.altura+=(J.alturaAlvo-J.altura)*Math.min(1,dt*4);
 if(J.noTelhado&&distancia(J.x,J.y,J.noTelhado.x,J.noTelhado.y)>2.7*J.noTelhado.esc+0.5){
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
 atualizarOvelhasLivres(dt);
 var agoraFruta=performance.now(), frutaVoltou=false;
 J.frutasEstado.forEach(function(estado){
  if(!estado.temFruta&&agoraFruta>=estado.voltaEm){ estado.temFruta=true; frutaVoltou=true; }
 });
 if(frutaVoltou) sincronizarFrutiferas3D();
 // atravessar o Jordao andando na agua, de uma margem a outra
 var centroRio=206+Math.sin(J.y/22)*4;
 if(ehRio(J.x,J.y)){ J.dentroRio=true; }
 else{
  var ladoAgora=J.x<centroRio?-1:1;
  if(J.dentroRio&&J.ladoRio&&ladoAgora!==J.ladoRio&&!J.bonusSessao.atravessouJordao){
   J.bonusSessao.atravessouJordao=true; ganharPontos(1,'💧');
  }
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
 ytPlayer:null,ytPronto:false,ytPendente:null,ducking:false};
function salvarVolumes(){
 try{ localStorage.setItem('rc_jogo_volumes',JSON.stringify(VOL)); }catch(e){}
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
 if(destruir){ MUS.atual=null; MUS.tipo=null; MUS.aberto=false; }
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
 function usarPlayer(){
  if(!MUS.atual||MUS.atual.videoId!==videoId) return; // trocou de musica no caminho
  if(MUS.ytPlayer&&MUS.ytPronto){
   try{ MUS.ytPlayer.loadVideoById(videoId); aplicarVolumes(); }catch(e){}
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
     aplicarVolumes();
     var alvo=MUS.ytPendente||videoId; MUS.ytPendente=null;
     try{
      if(alvo!==videoId) ev.target.loadVideoById(alvo);
      else ev.target.playVideo();
     }catch(e){}
    },
    onStateChange:function(ev){
     // 1 = tocando, 2 = pausado, 0 = terminou
     MUS.tocando=(ev.data===1);
     atualizarPainelMusica();
    },
    onError:function(){ MUS.tocando=false; atualizarPainelMusica(); }
   }
  });
 });
}
function tocarMusica(item){
 if(!item) return;
 // tocar de novo na mesma musica pausa/continua
 if(MUS.atual&&chaveMusica(MUS.atual)===chaveMusica(item)&&(MUS.audioEl||MUS.ytPlayer)){
  alternarPlayPauseMusica();
  return;
 }
 pararMusica(false);
 MUS.atual=item;
 if(item.videoId){
  MUS.tipo='youtube';
  MUS.tocando=true; // ate o player dizer o contrario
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
   if(MUS.audioEl===audio){ MUS.tocando=false; atualizarPainelMusica(); }
  });
  audio.addEventListener('error',function(){
   if(MUS.audioEl===audio){ MUS.tocando=false; atualizarPainelMusica(); }
  });
  var promessa=audio.play();
  MUS.tocando=true;
  if(promessa&&promessa.catch) promessa.catch(function(){
   if(MUS.audioEl===audio){ MUS.tocando=false; atualizarPainelMusica(); }
  });
 }
 atualizarPainelMusica();
}
function alternarPlayPauseMusica(){
 if(!MUS.atual) return;
 if(MUS.tipo==='audio'&&MUS.audioEl){
  if(MUS.tocando){ MUS.audioEl.pause(); MUS.tocando=false; }
  else{
   var promessa=MUS.audioEl.play(); MUS.tocando=true;
   if(promessa&&promessa.catch) promessa.catch(function(){ MUS.tocando=false; atualizarPainelMusica(); });
  }
 }else if(MUS.tipo==='youtube'&&MUS.ytPlayer&&MUS.ytPronto){
  try{
   if(MUS.tocando){ MUS.ytPlayer.pauseVideo(); MUS.tocando=false; }
   else{ MUS.ytPlayer.playVideo(); MUS.tocando=true; }
  }catch(e){}
 }else if(MUS.tipo==='youtube'&&MUS.atual.videoId){
  tocarYoutube(MUS.atual.videoId); // player ainda carregando: tenta de novo no gesto
  MUS.tocando=true;
 }
 atualizarPainelMusica();
}
function atualizarPainelMusica(){
 var titulo=document.getElementById('jj-musica-titulo');
 if(titulo) titulo.textContent=MUS.atual?
  ((MUS.tocando?'🎶 ':'⏸ ')+MUS.atual.titulo):'Nenhuma música tocando';
 var btn=document.getElementById('jj-musica-playpause');
 if(btn) btn.textContent=MUS.tocando?'⏸':'▶';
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
  linha.onclick=function(e){ e.stopPropagation(); tocarMusica(item); };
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

function falarVoz(texto,quem){
 try{
  if(!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  var u=new SpeechSynthesisUtterance(texto);
  u.lang='pt-BR';
  u.volume=VOL.vozes;
  definirDucking(true);
  u.onend=function(){ if(!audioFalaAtual) definirDucking(false); };
  u.onerror=function(){ if(!audioFalaAtual) definirDucking(false); };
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
 }catch(e){ definirDucking(false); }
}
var audioFalaAtual=null;
function nomeArquivoVoz(base,indice){
 if(!base) return null;
 if(base.indexOf('oracao-')===0) return base;
 if(/^o[1-5]$/.test(base)&&indice===1) return 'oracao-narrador';
 return base+'-'+(indice+1);
}
// As vozes gravadas viajam em vozes.js (base64), carregado so ao abrir o jogo,
// porque a publicacao no GitHub aceita apenas arquivos de texto.
var vozesCarregando=null, urlsVoz={};
function carregarVozes(){
 if(window.VOZES_JOGO&&window.VOZES_JOGO['m32-4']) return Promise.resolve(true);
 if(vozesCarregando) return vozesCarregando;
 vozesCarregando=Promise.all([1,2,3,4,5,6,7].map(function(n){
  return new Promise(function(resolve){
   var sc=document.createElement('script');
   sc.src='vozes-'+n+'.js';
   sc.onload=function(){ resolve(true); };
   sc.onerror=function(){ resolve(false); };
   document.head.appendChild(sc);
  });
 })).then(function(){ return !!window.VOZES_JOGO; });
 return vozesCarregando;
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
function pararAudioFala(){
 if(audioFalaAtual){
  try{ audioFalaAtual.pause(); audioFalaAtual.removeAttribute('src'); audioFalaAtual.load(); }catch(e){}
  audioFalaAtual=null;
 }
}
// Toca o MP3 gerado da fala; se faltar/falhar, usa a voz do aparelho.
function tocarFala(base,indice,texto,quem,total){
 pararAudioFala();
 try{ if('speechSynthesis' in window) window.speechSynthesis.cancel(); }catch(e){}
 var chave=nomeArquivoVoz(base,indice);
 if(!chave||typeof Audio==='undefined'){ falarVoz(texto,quem); return; }
 var audio=new Audio();
 audio._chaveVoz=chave;
 audio.preload='auto';
 audio.volume=VOL.vozes;
 definirDucking(true);
 audio.addEventListener('ended',function(){ if(audioFalaAtual===audio) definirDucking(false); });
 audioFalaAtual=audio;
 var caiu=false;
 function reserva(){
  if(caiu||audioFalaAtual!==audio) return;
  caiu=true; audioFalaAtual=null;
  falarVoz(texto,quem);
 }
 audio.addEventListener('error',reserva);
 carregarVozes().then(function(ok){
  if(caiu||audioFalaAtual!==audio) return;
  var url=ok?urlVoz(chave):null;
  if(!url){ reserva(); return; }
  audio.src=url;
  var promessa=audio.play();
  if(promessa&&promessa.catch) promessa.catch(reserva);
 });
}
function pararVoz(){
 definirDucking(false);
 pararAudioFala();
 try{ if('speechSynthesis' in window) window.speechSynthesis.cancel(); }catch(e){}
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
 // a pasta de louvores sai da frente da cena (a musica continua tocando)
 if(typeof alternarPainelMusica==='function') alternarPainelMusica(false);
 var m=MISSOES[J.missao];
 var outro=null;
 falas.forEach(function(f){ if(!outro&&f[0]!=='Jesus'&&f[0]!=='Narrador') outro=f[0]; });
 J.cena={titulo:titulo,ref:ref,falas:falas,indice:0,inicio:performance.now(),
  falaInicio:performance.now(),outro:outro||(m?m.npc:null)||'Discípulo',
  cor:(m&&m.cor)||'#7a5a2e',multidao:!!opcoes.multidao,oracao:!!opcoes.oracao,comendo:!!opcoes.comendo,
  noite:!!(m&&m.noite)};
 var indice=0;
 function mostrarFala(){
  var fala=falas[indice];
  J.cena.indice=indice; J.cena.falaInicio=performance.now();
  tocarFala(opcoes.audioBase,indice,fala[1],fala[0],falas.length);
  var painel=document.getElementById('jj-painel'); if(!painel) return;
  painel.innerHTML='';
  painel.className='jj-painel jj-painel-cena';
  var caixa=el('div','jj-legenda');
  caixa.innerHTML='<div class="jj-legenda-info"><p class="jj-ano">🎬 '+titulo+' · '+ref+'</p>'
   +'<p class="jj-ref">Fala '+(indice+1)+' de '+falas.length+'</p></div>';
  var linha=el('div','jj-linha-botoes');
  var btn=el('button','jj-azul jj-btn-cena',indice<falas.length-1?'Continuar ▶':'Amém');
  btn.type='button';
  btn.onclick=function(){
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
 var valorCategoria=VALOR_CATEGORIA[m.categoria]||0;
 J.ultimoGanhoMissao={missao:1,categoria:m.categoria,valorCategoria:valorCategoria};
 ganharPontos(1);
 if(m.categoria==='ovelha') registrarResgateOvelha();
 else if(valorCategoria) ganharPontos(valorCategoria);
 if(!J.perdeuCoracaoMissao&&!J.bonusSessao.semDanoMissao){
  // bonus secreto: terminar a missao sem perder coracao (1x por sessao)
  J.bonusSessao.semDanoMissao=true; ganharPontos(1,'❤️');
 }
 mostrarCutscene(m.titulo,m.ref,m.falas,function(){
  var p=progressoJesus();
  p.faseMaxima=Math.max(p.faseMaxima||0,J.missao+1);
  p.pontos=J.pontos; p.pontosV2=1;
  if(m.final) p.concluiu=(p.concluiu||0)+1;
  salvarProgressoJesus(p);
  atualizarHud();
  mostrarFimDeFase(m);
 },0,{audioBase:'m'+String(J.missao+1).padStart(2,'0')});
}
function mostrarFimDeFase(m){
 pararVoz();
 J.cutscene=true;
 var ultima=!!m.final;
 var ganho=J.ultimoGanhoMissao||{missao:1,valorCategoria:0};
 var detalhe='+1 missão';
 if(ganho.valorCategoria) detalhe+=' · +'+ganho.valorCategoria+' '+(ROTULO_CATEGORIA[ganho.categoria]||'');
 detalhe+=' · Total: ⭐ '+J.pontos+' pts · '+nivelDePontos(J.pontos).titulo;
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
 estado.yaw+=dx*0.0055;
 estado.pitch=Math.max(0.16,Math.min(1.05,estado.pitch+dy*0.004));
 return estado;
}
function suave(a,b,x){ var t=Math.max(0,Math.min(1,(x-a)/(b-a))); return t*t*(3-2*t); }
function misturar(a,b,t){ return a+(b-a)*t; }
function alturaTerreno(x,z){
 var h=0.55*Math.sin(x*0.045+1.7)*Math.cos(z*0.05)
      +0.35*Math.sin(x*0.11+0.6)*Math.sin(z*0.09+2.0);
 // monte (Sermao do Monte / transfiguracao) e colina de Jerusalem
 var dm=Math.hypot(x-136,z-38);
 h+=11*Math.exp(-(dm*dm)/(2*17*17));
 var dj=Math.hypot(x-240,z-72);
 h+=3.2*Math.exp(-(dj*dj)/(2*20*20));
 var dgal=Math.hypot(x-96,z-92);
 h+=1.6*Math.exp(-(dgal*dgal)/(2*16*16));
 // dunas do deserto
 if(z>132){
  var td=suave(132,152,z);
  h=misturar(h,1.1+0.95*Math.sin(x*0.16+z*0.34)+0.4*Math.sin(x*0.05-z*0.2),td*0.85);
 }
 // depressao do Lago da Galileia
 var dl=Math.hypot((x-70)/46,(z-55)/29);
 if(dl<1.3) h=misturar(-2.5,h,suave(0.82,1.3,dl));
 // canal do Rio Jordao
 var dr=Math.abs(x-(206+Math.sin(z/22)*4));
 if(dr<8) h=misturar(-1.8,h,suave(2.6,8,dr));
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
 var dr=Math.abs(x-(206+Math.sin(z/22)*4));
 if(dr<6) h=Math.max(h,misturar(NIVEL_RIO-0.35,h,suave(3.4,6,dr)));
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
 ctx.font='bold 52px Arial';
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
function animarPessoa(p,passo,andando,tempo){
 if(andando){
  var s=Math.sin(passo);
  p.bracoE.rotation.x=s*0.75; p.bracoD.rotation.x=-s*0.75;
  p.pernaE.rotation.x=-s*0.85; p.pernaD.rotation.x=s*0.85;
  p.grupo.position.y+=Math.abs(Math.cos(passo))*0.07;
 }else{
  var resp=Math.sin(tempo*1.8)*0.05;
  p.bracoE.rotation.x=resp; p.bracoD.rotation.x=-resp;
  p.pernaE.rotation.x=0; p.pernaD.rotation.x=0;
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
function criarFrutifera3D(esc){
 var g=new THREE.Group();
 var tronco=new THREE.Mesh(new THREE.CylinderGeometry(0.24*esc,0.38*esc,2.4*esc,7),
  material(0x6b4a2e));
 tronco.position.y=1.2*esc; tronco.castShadow=true; g.add(tronco);
 var copaMat=material(0x3f7d3a,{flatShading:true});
 [[0,3.4,0,1.6],[-1.05,2.8,0.3,1.1],[1.05,2.8,-0.3,1.1],[0.2,2.75,0.95,1.0],[-0.2,2.75,-0.95,1.0]].forEach(function(c){
  var copa=new THREE.Mesh(new THREE.IcosahedronGeometry(c[3]*esc,0),copaMat);
  copa.position.set(c[0]*esc,c[1]*esc,c[2]*esc);
  copa.castShadow=true; g.add(copa);
 });
 // frutinhas vermelhas/douradas penduradas, bem visiveis
 var frutas=new THREE.Group();
 var coresFruta=[0xd93a2b,0xe85d26,0xf2b134];
 for(var i=0;i<14;i++){
  var ang=i/14*Math.PI*2, raio=(1.15+semear(i+501)*0.75)*esc;
  var fruta=new THREE.Mesh(new THREE.SphereGeometry(0.17*esc,8,7),
   material(coresFruta[i%3],{emissive:0x551100}));
  fruta.position.set(Math.cos(ang)*raio,(2.35+semear(i+511)*1.5)*esc,Math.sin(ang)*raio);
  fruta.castShadow=true;
  frutas.add(fruta);
 }
 g.add(frutas);
 g.userData.frutas=frutas;
 return g;
}
function sincronizarFrutiferas3D(){
 if(!T3||!T3.frutiferas||!J) return;
 T3.frutiferas.forEach(function(mesh,i){
  if(mesh.userData.frutas)
   mesh.userData.frutas.visible=!!(J.frutasEstado[i]&&J.frutasEstado[i].temFruta);
 });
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
function construirMundo3D(){
 var tela=document.getElementById('jj-3d');
 var renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
 renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));
 renderer.setSize(window.innerWidth,window.innerHeight);
 renderer.shadowMap.enabled=true;
 renderer.shadowMap.type=THREE.PCFSoftShadowMap;
 renderer.outputEncoding=THREE.sRGBEncoding;
 tela.appendChild(renderer.domElement);
 var scene=new THREE.Scene();
 scene.fog=new THREE.Fog(0xcfe4f2,70,190);
 var camera=new THREE.PerspectiveCamera(58,window.innerWidth/window.innerHeight,0.1,420);
 T3={renderer:renderer,scene:scene,camera:camera,tempo:0};
 // ceu em gradiente (domo com shader simples)
 var ceuMat=new THREE.ShaderMaterial({
  side:THREE.BackSide,depthWrite:false,fog:false,
  uniforms:{topo:{value:new THREE.Color(0x4fa8e0)},baixo:{value:new THREE.Color(0xd8eef8)}},
  vertexShader:'varying vec3 vP; void main(){ vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
  fragmentShader:'uniform vec3 topo; uniform vec3 baixo; varying vec3 vP;'
   +'void main(){ float t=clamp(normalize(vP).y*1.6+0.25,0.0,1.0); gl_FragColor=vec4(mix(baixo,topo,t),1.0); }'
 });
 scene.add(new THREE.Mesh(new THREE.SphereGeometry(380,20,14),ceuMat));
 T3.ceuMat=ceuMat;
 // luzes
 T3.ambiente=new THREE.HemisphereLight(0xcfe8ff,0x8a9a6a,0.85);
 scene.add(T3.ambiente);
 T3.sol=new THREE.DirectionalLight(0xfff2d8,1.25);
 T3.sol.castShadow=true;
 T3.sol.shadow.mapSize.set(1024,1024);
 T3.sol.shadow.camera.left=-42; T3.sol.shadow.camera.right=42;
 T3.sol.shadow.camera.top=42; T3.sol.shadow.camera.bottom=-42;
 T3.sol.shadow.camera.near=5; T3.sol.shadow.camera.far=190;
 T3.sol.shadow.bias=-0.0006;
 scene.add(T3.sol); scene.add(T3.sol.target);
 // sol e lua visiveis + estrelas
 T3.solDisco=new THREE.Mesh(new THREE.SphereGeometry(9,16,12),
  new THREE.MeshBasicMaterial({color:0xffd94d,fog:false}));
 T3.solDisco.position.set(190,150,-260); scene.add(T3.solDisco);
 T3.luaDisco=new THREE.Mesh(new THREE.SphereGeometry(7,16,12),
  new THREE.MeshBasicMaterial({color:0xf2ead8,fog:false}));
 T3.luaDisco.position.set(-170,160,-240); T3.luaDisco.visible=false; scene.add(T3.luaDisco);
 var posEstrelas=[];
 for(var e=0;e<500;e++){
  var ang=semear(e+3)*Math.PI*2, alt=0.25+semear(e+13)*1.2;
  posEstrelas.push(Math.cos(ang)*340*Math.cos(alt),Math.sin(alt)*340,Math.sin(ang)*340*Math.cos(alt));
 }
 var geoEstrelas=new THREE.BufferGeometry();
 geoEstrelas.setAttribute('position',new THREE.Float32BufferAttribute(posEstrelas,3));
 T3.estrelas=new THREE.Points(geoEstrelas,new THREE.PointsMaterial(
  {color:0xffffff,size:1.6,sizeAttenuation:false,fog:false,transparent:true,opacity:0.9}));
 T3.estrelas.visible=false; scene.add(T3.estrelas);
 // terreno com relevo e cor por vertice
 var segX=156, segZ=108;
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
 lago.scale.set(46,29,1);
 lago.position.set(70,NIVEL_LAGO,55);
 scene.add(lago); T3.lago=lago;
 // rio: fita seguindo a curva, com uv (u = largura, v = rio abaixo)
 var pontosRio=[],uvRio=[];
 for(var rz=0;rz<=MUNDO.altura;rz+=3){
  var centro=206+Math.sin(rz/22)*4;
  pontosRio.push([centro-3.7,rz],[centro+3.7,rz]);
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
  esp.scale.set(46,29,1);
  esp.position.set(70,NIVEL_LAGO+0.06,55);
  esp.userData.fase=fase;
  scene.add(esp); T3.espumas.push(esp);
 });
 T3.espuma=T3.espumas[0];
 // margens do rio: pedras e palmeiras acompanhando a curva
 (function(){
  var pedrasRio=[],palmeiraTroncosRio=[],palmeiraFolhasRio=[];
  for(var mz=4;mz<MUNDO.altura-2;mz+=4.5){
   var cen=206+Math.sin(mz/22)*4;
   [-1,1].forEach(function(lado){
    var px=cen+lado*(4.4+semear(mz*3+lado)*1.6);
    var pz=mz+(semear(mz*5+lado)-0.5)*3;
    pedrasRio.push(matriz(px,alturaTerreno(px,pz)+0.22,pz,
     semear(mz+lado)*3,semear(mz*2+lado)*3,0,
     0.55+semear(mz*7+lado)*0.6,0.45+semear(mz*11+lado)*0.4,0.55+semear(mz*13+lado)*0.6));
   });
   if(Math.floor(mz/4.5)%3===0){
    var ladoP=(Math.floor(mz/4.5)%2===0)?-1:1;
    var tx=cen+ladoP*(6.2+semear(mz*17)*2), tz=mz+1;
    var th=alturaTerreno(tx,tz), escP=0.95+semear(mz*19)*0.4;
    var giroP=semear(mz*23)*Math.PI*2, incP=0.14+semear(mz*29)*0.12;
    palmeiraTroncosRio.push(matriz(tx,th+1.9*escP,tz,incP,giroP,0,escP,escP,escP));
    var topoX=tx+Math.sin(incP)*3.6*escP*Math.cos(giroP);
    var topoZ=tz+Math.sin(incP)*3.6*escP*Math.sin(giroP);
    for(var f=0;f<7;f++){
     var ang=f/7*Math.PI*2+giroP;
     palmeiraFolhasRio.push(matriz(
      topoX+Math.cos(ang)*1.35*escP,th+3.95*escP,topoZ+Math.sin(ang)*1.35*escP,
      Math.sin(ang)*0.85,0,-Math.cos(ang)*0.85,
      0.34*escP,2.9*escP,0.1*escP));
    }
   }
  }
  instanciar(new THREE.DodecahedronGeometry(0.8,0),
   material(0x9aa0a6,{flatShading:true}),pedrasRio);
  instanciar(new THREE.CylinderGeometry(0.16,0.26,3.9,7),material(0x8a6d45),palmeiraTroncosRio);
  instanciar(new THREE.ConeGeometry(0.5,1,5),
   material(0x3e8a4a,{flatShading:true}),palmeiraFolhasRio);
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
 construirDecoracao3D();
 construirCasas3D();
 construirMultidoes3D();
 construirLugares3D();
 // barcos e figueiras grandes
 [[84,68,0.7],[64,44,2.4],[88,72,1.2]].forEach(function(b){
  var barco=criarBarco3D();
  barco.position.set(b[0],NIVEL_LAGO-0.15,b[1]);
  barco.rotation.y=b[2];
  scene.add(barco);
 });
 [[124,104],[212,110]].forEach(function(f){
  var fig=criarArvore3D(2.3,true);
  fig.position.set(f[0],alturaTerreno(f[0],f[1]),f[1]);
  scene.add(fig);
 });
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
 poco.position.set(176,alturaTerreno(176,104),104);
 scene.add(poco);
 // nuvens 3D andando (esferas achatadas instanciadas num grupo)
 T3.nuvens=new THREE.Group();
 var matNuvem=new THREE.MeshStandardMaterial({color:0xffffff,roughness:1,
  transparent:true,opacity:0.92,flatShading:true});
 var bolhasNuvem=[];
 for(var n=0;n<16;n++){
  var nx=semear(n+31)*300-20, ny=42+semear(n+41)*22, nz=semear(n+51)*220-20;
  var nr=3.5+semear(n+61)*4;
  bolhasNuvem.push(matriz(nx,ny,nz,0,0,0,nr*1.5,nr*0.55,nr));
  bolhasNuvem.push(matriz(nx+nr*1.2,ny-nr*0.12,nz,0,0,0,nr,nr*0.45,nr*0.8));
  bolhasNuvem.push(matriz(nx-nr*1.15,ny-nr*0.08,nz+1,0,0,0,nr*0.85,nr*0.42,nr*0.75));
 }
 var imNuvens=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),matNuvem,bolhasNuvem.length);
 bolhasNuvem.forEach(function(m,i){ imNuvens.setMatrixAt(i,m); });
 T3.nuvens.add(imNuvens);
 scene.add(T3.nuvens);
 // montanhas ao fundo, em volta do mundo
 var montanhas=[],coresMont=[];
 for(var mm=0;mm<44;mm++){
  var lado=mm%4, t=semear(mm+71);
  var mx,mz;
  if(lado===0){ mx=t*320-30; mz=-34-semear(mm+81)*30; }
  else if(lado===1){ mx=t*320-30; mz=MUNDO.altura+34+semear(mm+81)*30; }
  else if(lado===2){ mx=-34-semear(mm+81)*30; mz=t*240-30; }
  else{ mx=MUNDO.largura+34+semear(mm+81)*30; mz=t*240-30; }
  var mh=26+semear(mm+91)*30;
  montanhas.push(matriz(mx,mh/2-3,mz,0,semear(mm+101)*3,0,24+semear(mm+111)*20,mh,24+semear(mm+121)*20));
  coresMont.push(new THREE.Color().setHSL(0.58,0.22,0.42+semear(mm+131)*0.2));
 }
 instanciar(new THREE.ConeGeometry(1,1,6),
  new THREE.MeshStandardMaterial({roughness:1,flatShading:true}),montanhas,coresMont,false);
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
 T3.frutiferas=FRUTIFERAS.map(function(arvore){
  var mesh=criarFrutifera3D(arvore.esc);
  mesh.position.set(arvore.x,alturaChao(arvore.x,arvore.y),arvore.y);
  scene.add(mesh);
  return mesh;
 });
 sincronizarFrutiferas3D();
 T3.itensGrupo=new THREE.Group(); scene.add(T3.itensGrupo);
 T3.itensMeshes=[];
 // feixe de luz dourado do objetivo
 T3.marcador=new THREE.Group();
 var feixe=new THREE.Mesh(new THREE.CylinderGeometry(0.55,0.85,16,14,1,true),
  new THREE.MeshBasicMaterial({color:0xffd94d,transparent:true,opacity:0.32,
   blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));
 feixe.position.y=8; T3.marcador.add(feixe);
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
function criarArvore3D(esc,figueira){
 var g=new THREE.Group();
 var tronco=new THREE.Mesh(new THREE.CylinderGeometry(0.22*esc,0.34*esc,2.2*esc,7),
  material(0x6b4a2e));
 tronco.position.y=1.1*esc; tronco.castShadow=true; g.add(tronco);
 var copaMat=material(figueira?0x3f7d3a:0x4c8a44,{flatShading:true});
 [[0,3.1,0,1.45],[-0.95,2.55,0.3,1.0],[0.95,2.55,-0.3,1.0],[0.2,2.5,0.85,0.9]].forEach(function(c){
  var copa=new THREE.Mesh(new THREE.IcosahedronGeometry(c[3]*esc,0),copaMat);
  copa.position.set(c[0]*esc,c[1]*esc,c[2]*esc);
  copa.castShadow=true; g.add(copa);
 });
 return g;
}
function construirDecoracao3D(){
 var troncos=[],copas=[],coresCopa=[],pedras=[],arbustos=[],coresArb=[];
 var palmeiraTroncos=[],palmeiraFolhas=[];
 var gramas=[],flores=[],coresFlor=[];
 DECOR.forEach(function(d,i){
  var h=alturaTerreno(d.x,d.y);
  var giro=semear(i+401)*Math.PI*2;
  if(d.tipo==='arvore'){
   var pertoAgua=Math.hypot((d.x-70)/52,(d.y-55)/35)<1.25
    ||Math.abs(d.x-(206+Math.sin(d.y/22)*4))<11;
   if(pertoAgua){
    // palmeira: tronco inclinado + folhas em leque
    var inclinacao=0.16+semear(i+411)*0.14;
    palmeiraTroncos.push(matriz(d.x,h+1.9*d.esc,d.y,inclinacao,giro,0,d.esc,d.esc,d.esc));
    var topoX=d.x+Math.sin(giro)*0+Math.sin(inclinacao)*3.6*d.esc*Math.cos(giro);
    var topoZ=d.y+Math.sin(inclinacao)*3.6*d.esc*Math.sin(giro);
    for(var f=0;f<7;f++){
     var ang=f/7*Math.PI*2+giro;
     palmeiraFolhas.push(matriz(
      topoX+Math.cos(ang)*1.35*d.esc,h+3.95*d.esc,topoZ+Math.sin(ang)*1.35*d.esc,
      Math.sin(ang)*0.85,0,-Math.cos(ang)*0.85,
      0.34*d.esc,2.9*d.esc,0.1*d.esc));
    }
   }else{
    troncos.push(matriz(d.x,h+1.05*d.esc,d.y,0,giro,0,d.esc,d.esc,d.esc));
    copas.push(matriz(d.x,h+2.95*d.esc,d.y,0,giro,0,1.5*d.esc,1.35*d.esc,1.5*d.esc));
    copas.push(matriz(d.x+0.85*d.esc,h+2.4*d.esc,d.y+0.3,0,giro+1,0,1.0*d.esc,0.9*d.esc,1.0*d.esc));
    copas.push(matriz(d.x-0.85*d.esc,h+2.45*d.esc,d.y-0.3,0,giro+2,0,1.05*d.esc,0.92*d.esc,1.05*d.esc));
    var tom=0.3+semear(i+421)*0.1;
    coresCopa.push(new THREE.Color().setHSL(0.31,0.42,tom),
                   new THREE.Color().setHSL(0.33,0.45,tom+0.05),
                   new THREE.Color().setHSL(0.29,0.4,tom-0.03));
   }
  }else if(d.tipo==='pedra'){
   pedras.push(matriz(d.x,h+0.3*d.esc,d.y,giro,giro*2,0,0.95*d.esc,0.7*d.esc,0.85*d.esc));
  }else{
   arbustos.push(matriz(d.x,h+0.5*d.esc,d.y,0,giro,0,0.85*d.esc,0.65*d.esc,0.85*d.esc));
   coresArb.push(new THREE.Color().setHSL(0.32,0.4,0.3+semear(i+431)*0.12));
  }
 });
 // tufos de grama e flores espalhados (fora da agua e do deserto)
 for(var gi=0;gi<900;gi++){
  var gx=4+semear(gi+1001)*252, gz=4+semear(gi+1101)*172;
  if(ehLago(gx,gz)||ehRio(gx,gz)||ehDeserto(gx,gz)) continue;
  if(distCaminho(gx,gz)<2.4) continue;
  var gh=alturaTerreno(gx,gz);
  if(gi%4===0){
   flores.push(matriz(gx,gh+0.32,gz,0,0,0,0.13,0.13,0.13));
   coresFlor.push(new THREE.Color(['#e86a8a','#ffd94d','#ffffff','#c94f6d'][gi%4]));
  }else{
   gramas.push(matriz(gx,gh+0.3,gz,(semear(gi+1201)-0.5)*0.5,semear(gi+1301)*3,0,0.3,0.62,0.3));
  }
 }
 instanciar(new THREE.CylinderGeometry(0.2,0.34,2.1,7),material(0x6b4a2e),troncos);
 instanciar(new THREE.IcosahedronGeometry(1,0),
  new THREE.MeshStandardMaterial({roughness:1,flatShading:true}),copas,coresCopa);
 instanciar(new THREE.CylinderGeometry(0.16,0.26,3.9,7),material(0x8a6d45),palmeiraTroncos);
 instanciar(new THREE.ConeGeometry(0.5,1,5),
  material(0x3e8a4a,{flatShading:true}),palmeiraFolhas);
 instanciar(new THREE.DodecahedronGeometry(0.8,0),
  material(0x8d9299,{flatShading:true}),pedras);
 instanciar(new THREE.IcosahedronGeometry(1,0),
  new THREE.MeshStandardMaterial({roughness:1,flatShading:true}),arbustos,coresArb);
 instanciar(new THREE.ConeGeometry(0.5,1,5),material(0x5d9e4a,{flatShading:true}),gramas,false);
 instanciar(new THREE.SphereGeometry(1,7,6),material(0xffffff),flores,coresFlor,false);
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
 instanciar(new THREE.BoxGeometry(0.66,0.66,0.1),
  new THREE.MeshBasicMaterial({color:0xffd98a}),partes.janela,undefined,false);
 instanciar(new THREE.CylinderGeometry(0.09,0.09,0.7,6),material(0x6b4a2e),partes.viga);
 instanciar(new THREE.BoxGeometry(0.95,0.24,0.68),material(0xbfae8d),partes.degrau);
 instanciar(new THREE.CylinderGeometry(0.2,0.34,0.84,9),material(0xa85f3a),partes.jarro);
}
function construirMultidoes3D(){
 var tunicas=[],coresTunica=[],cabecas=[],cabelos=[];
 var cores=['#8a6d3b','#5b7a3a','#7a3b69','#3a6b8a','#a04a3a','#6b4a2e','#4a6b8a'];
 MULTIDOES.forEach(function(mult,mi){
  for(var k=0;k<14;k++){
   var x=mult[0]-4.2+semear(k*3+mult[0]+mi)*8.4;
   var z=mult[1]-2.8+semear(k*3+mult[1]+mi)*5.6;
   var h=alturaChao(x,z);
   var sentado=k%3!==0;
   var esc=0.92+semear(k+mi*20)*0.16;
   var giro=semear(k*7+mi)*Math.PI*2;
   tunicas.push(matriz(x,h+(sentado?0.5:0.85)*esc,z,0,giro,0,esc,(sentado?0.72:1.15)*esc,esc));
   coresTunica.push(new THREE.Color(cores[(k+mi)%cores.length]));
   cabecas.push(matriz(x,h+(sentado?1.18:1.78)*esc,z,0,giro,0,esc,esc,esc));
   cabelos.push(matriz(x-Math.sin(giro)*0.05,h+(sentado?1.26:1.86)*esc,z-Math.cos(giro)*0.05,0,giro,0,esc,esc,esc));
  }
 });
 instanciar(new THREE.CylinderGeometry(0.3,0.52,1.15,9),
  new THREE.MeshStandardMaterial({roughness:1}),tunicas,coresTunica);
 instanciar(new THREE.SphereGeometry(0.2,10,8),material(0xc98d5f),cabecas);
 instanciar(new THREE.SphereGeometry(0.215,10,8),material(0x3a2a1a),cabelos);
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
 var g=new THREE.Group();
 var pedra=material(0xe6dcc2);
 var plataforma=new THREE.Mesh(new THREE.BoxGeometry(20,1.4,15),material(0xcbbfa2));
 plataforma.position.y=0.7; plataforma.receiveShadow=true; plataforma.castShadow=true; g.add(plataforma);
 var predio=new THREE.Mesh(new THREE.BoxGeometry(13,5.5,9),pedra);
 predio.position.set(0,4.15,-1.5); predio.castShadow=true; g.add(predio);
 var teto=new THREE.Mesh(new THREE.BoxGeometry(14.2,0.7,10.2),material(0xb08d5c));
 teto.position.set(0,7.25,-1.5); teto.castShadow=true; g.add(teto);
 for(var i=0;i<6;i++){
  var coluna=new THREE.Mesh(new THREE.CylinderGeometry(0.42,0.48,5.6,10),pedra);
  coluna.position.set(-6.2+i*2.5,4.2,4.6); coluna.castShadow=true; g.add(coluna);
 }
 var porta=new THREE.Mesh(new THREE.BoxGeometry(2.2,4,0.25),material(0x4a3220));
 porta.position.set(0,3.4,3.05); g.add(porta);
 g.position.set(243,alturaTerreno(243,62),62);
 g.rotation.y=-0.35;
 T3.scene.add(g);
}
function aplicarAmbiente(noite){
 if(!T3) return;
 if(noite){
  T3.ceuMat.uniforms.topo.value.set(0x0a1730);
  T3.ceuMat.uniforms.baixo.value.set(0x2a3a5f);
  T3.scene.fog.color.set(0x1c2c47);
  T3.ambiente.intensity=0.42;
  T3.sol.intensity=0.5; T3.sol.color.set(0xbcd2ff);
  T3.solDisco.visible=false; T3.luaDisco.visible=true; T3.estrelas.visible=true;
  T3.nuvens.visible=false;
 }else{
  T3.ceuMat.uniforms.topo.value.set(0x4fa8e0);
  T3.ceuMat.uniforms.baixo.value.set(0xd8eef8);
  T3.scene.fog.color.set(0xcfe4f2);
  T3.ambiente.intensity=0.85;
  T3.sol.intensity=1.25; T3.sol.color.set(0xfff2d8);
  T3.solDisco.visible=true; T3.luaDisco.visible=false; T3.estrelas.visible=false;
  T3.nuvens.visible=true;
 }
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
 aplicarAmbiente(!!m.noite);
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
 // itens coletaveis brilhantes
 T3.itensMeshes.forEach(function(mesh){ T3.itensGrupo.remove(mesh); });
 T3.itensMeshes=[];
 J.itens.forEach(function(item){
  var grupo=new THREE.Group();
  var gema=new THREE.Mesh(new THREE.OctahedronGeometry(0.42),
   new THREE.MeshStandardMaterial({color:0xffd94d,emissive:0xb8860b,roughness:0.25}));
  gema.castShadow=true; grupo.add(gema);
  var halo=new THREE.Mesh(new THREE.RingGeometry(0.55,0.78,22),
   new THREE.MeshBasicMaterial({color:0xffe9a0,transparent:true,opacity:0.8,depthWrite:false}));
  halo.rotation.x=-Math.PI/2; halo.position.y=-0.75; grupo.add(halo);
  grupo.position.set(item.x,alturaChao(item.x,item.y)+1.05,item.y);
  grupo.userData.item=item;
  T3.itensGrupo.add(grupo);
  T3.itensMeshes.push(grupo);
 });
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
 animarPessoa(T3.jesus,J.passo,J.andando,t);
 T3.jesus.grupo.position.y=jesusY+(J.andando?Math.abs(Math.cos(J.passo))*0.07:0);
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
 // itens flutuando e girando
 T3.itensMeshes.forEach(function(grupo,i){
  var item=grupo.userData.item;
  grupo.visible=!item.pego;
  if(item.pego) return;
  grupo.rotation.y=t*2.2+i;
  grupo.position.y=alturaChao(item.x,item.y)+1.05+Math.sin(t*2.6+i*1.7)*0.16;
 });
 // marcador dourado no destino
 var destino=destinoAtual();
 if(destino){
  T3.marcador.visible=true;
  T3.marcador.position.set(destino[0],alturaChao(destino[0],destino[1]),destino[1]);
  T3.marcadorDiamante.rotation.y=t*2.4;
  T3.marcadorDiamante.position.y=3.4+Math.sin(t*2.8)*0.35;
 }else T3.marcador.visible=false;
 // agua viva: correnteza do rio, ondas do lago, espuma e respingos
 if(T3.aguaUniforms) T3.aguaUniforms.forEach(function(u){ u.uTempo.value=t; });
 T3.lago.position.y=NIVEL_LAGO+Math.sin(t*1.4)*0.04;
 if(T3.espumas) T3.espumas.forEach(function(esp){
  var onda=Math.sin(t*1.4+esp.userData.fase);
  esp.material.opacity=0.16+Math.abs(onda)*0.3;
  var escalaEspuma=1+onda*0.014;
  esp.scale.set(46*escalaEspuma,29*escalaEspuma,1);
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
  T3.nuvens.position.x=(t*1.15)%340-40;
 }
 // sol acompanha o jogador (sombra sempre nitida perto dele)
 T3.sol.position.set(J.x+55,85,J.y-38);
 T3.sol.target.position.set(J.x,0,J.y);
 T3.sol.target.updateMatrixWorld();
 // camera orbital atras de Jesus: distancia ~14, altura ~7-9
 var dist=J.distCam||14;
 var horiz=Math.cos(J.pitch)*dist;
 var frenteX=Math.sin(J.yaw), frenteZ=-Math.cos(J.yaw);
 var camX=J.x-frenteX*horiz;
 var camZ=J.y-frenteZ*horiz;
 var camY=jesusY+Math.sin(J.pitch)*dist+1.2;
 camY=Math.max(camY,alturaTerreno(
  Math.max(0,Math.min(MUNDO.largura,camX)),
  Math.max(0,Math.min(MUNDO.altura,camZ)))+1.4);
 T3.camera.position.set(camX,camY,camZ);
 T3.camera.lookAt(J.x+frenteX*2.2,jesusY+1.7,J.y+frenteZ*2.2);
 T3.renderer.render(T3.scene,T3.camera);
}
function desenharOverlay2D(){
 var canvas=document.getElementById('jj-canvas'); if(!canvas||!J) return;
 var ctx=canvas.getContext('2d');
 var W=canvas.width,H=canvas.height;
 ctx.clearRect(0,0,W,H);
 if(J.cena){ desenharCena(ctx,W,H); return; }
 var destino=destinoAtual();
 // seta na borda quando o objetivo esta atras/fora da tela
 if(destino){
  var ang=Math.atan2(destino[0]-J.x,-(destino[1]-J.y))-J.yaw;
  var normalizado=Math.atan2(Math.sin(ang),Math.cos(ang));
  if(Math.abs(normalizado)>0.85){
   ctx.save();
   ctx.translate(W/2,H*0.15); ctx.rotate(normalizado);
   ctx.fillStyle='#ffd94d';
   ctx.strokeStyle='#8a6d00'; ctx.lineWidth=2;
   ctx.beginPath(); ctx.moveTo(0,-H*0.038); ctx.lineTo(H*0.022,H*0.022); ctx.lineTo(-H*0.022,H*0.022);
   ctx.closePath(); ctx.fill(); ctx.stroke();
   ctx.restore();
  }
 }
 desenharMinimapa(ctx,W,H,destino);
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
 ctx.strokeStyle='rgba(120,190,240,.9)'; ctx.lineWidth=2.5;
 ctx.beginPath();
 for(var rz=0;rz<=MUNDO.altura;rz+=8){
  var pr=mp(206+Math.sin(rz/22)*4,rz);
  if(rz===0) ctx.moveTo(pr[0],pr[1]); else ctx.lineTo(pr[0],pr[1]);
 }
 ctx.stroke();
 if(destino){
  var pd=mp(destino[0],destino[1]);
  ctx.fillStyle='#ffd94d';
  ctx.beginPath(); ctx.arc(pd[0],pd[1],5+Math.sin(performance.now()/220)*1.4,0,Math.PI*2); ctx.fill();
 }
 var pj=mp(J.x,J.y);
 ctx.fillStyle='#ffffff';
 ctx.beginPath(); ctx.arc(pj[0],pj[1],4.5,0,Math.PI*2); ctx.fill();
 ctx.strokeStyle='#ffffff'; ctx.lineWidth=2;
 ctx.beginPath(); ctx.moveTo(pj[0],pj[1]);
 ctx.lineTo(pj[0]+Math.sin(J.yaw)*11,pj[1]-Math.cos(J.yaw)*11); ctx.stroke();
 ctx.restore();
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
 if(!cena.oracao&&!cena.comendo){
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
 if(cena.comendo) jesusX=W*0.42;
 desenharPessoa(ctx,jesusX,chaoY,escJesus,'#f5efe0',true,
  entrada<1?agora/110:0,{
   virado:1,
   gesto:entrada>=1&&quemFala==='Jesus'&&!cena.oracao&&!cena.comendo,
   falando:quemFala==='Jesus',
   ajoelhado:cena.oracao,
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
 // balao de fala com legenda aparecendo
 var texto=fala[1];
 var decorrido=(agora-cena.falaInicio)/1000;
 var letras=Math.min(texto.length,Math.floor(decorrido*26));
 var visivel=texto.slice(0,letras);
 var balaoLarg=Math.min(W*0.54,680);
 ctx.font=Math.round(H*0.03)+'px Arial';
 var linhas=[],linhaAtual='';
 visivel.split(' ').forEach(function(palavra){
  var teste=linhaAtual?linhaAtual+' '+palavra:palavra;
  if(ctx.measureText(teste).width>balaoLarg-36&&linhaAtual){ linhas.push(linhaAtual); linhaAtual=palavra; }
  else linhaAtual=teste;
 });
 if(linhaAtual) linhas.push(linhaAtual);
 if(!linhas.length) linhas=[''];
 var balaoAlt=H*0.068+linhas.length*H*0.038;
 var balaoX=quemFala==='Jesus'?Math.max(14,jesusX-balaoLarg*0.28)
  :(quemFala==='Narrador'?W/2-balaoLarg/2:Math.min(W-balaoLarg-14,outroX-balaoLarg*0.72));
 var balaoY=H*0.095;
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
'.jj-tela{position:fixed;inset:0;z-index:999;background:#79b5dd;overflow:hidden;touch-action:none;font-family:Arial,Segoe UI Emoji,Noto Color Emoji,Apple Color Emoji,sans-serif}',
'.jj-3d{position:absolute;inset:0}.jj-3d canvas{display:block}',
'#jj-canvas{position:absolute;inset:0;display:block;pointer-events:none;z-index:2}',
'.jj-hud{z-index:3}.jj-joy{z-index:3}.jj-botoes{z-index:3}.jj-bee{z-index:3}',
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
'.jj-painel-cena{background:transparent;align-items:flex-end;justify-content:center;pointer-events:none;padding:0 10px 8px}',
'.jj-legenda{pointer-events:none;display:flex;align-items:flex-end;gap:12px;background:transparent;border:0;padding:0;width:100%;color:#eef4fb;text-align:left;box-sizing:border-box}',
'.jj-legenda-info{pointer-events:none;flex:0 1 auto;min-width:0;background:rgba(10,22,38,.45);border-radius:999px;padding:4px 12px}',
'.jj-legenda-info .jj-ano{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.jj-legenda-info .jj-ref{margin:1px 0 0;font-size:12px}',
'.jj-legenda .jj-linha-botoes{margin:0 0 0 auto;flex:none}',
'.jj-legenda .jj-btn-cena{pointer-events:auto;flex:none;min-width:0;padding:9px 18px;font-size:14.5px;border-radius:999px;box-shadow:0 6px 18px rgba(0,0,0,.35)}',
'.jj-hud-esq{flex:1}',
'#jj-musica-btn{pointer-events:auto;flex:none;width:46px;height:46px;border-radius:50%;border:2px solid rgba(255,255,255,.8);background:rgba(10,30,50,.65);color:#fff;font-size:21px;cursor:pointer}',
'.jj-musica-painel{position:absolute;top:64px;left:12px;z-index:4;width:min(340px,86vw);max-height:76vh;overflow:auto;background:rgba(13,32,54,.96);color:#eef4fb;border:1px solid rgba(255,255,255,.28);border-radius:16px;padding:14px;box-sizing:border-box;box-shadow:0 16px 44px rgba(0,0,0,.5)}',
'.jj-musica-topo{display:flex;align-items:center;justify-content:space-between;gap:10px}',
'.jj-musica-topo b{font-size:15.5px}',
'#jj-musica-fechar{flex:none;width:34px;height:34px;border-radius:50%;border:1px solid rgba(255,255,255,.5);background:transparent;color:#fff;font-size:15px;cursor:pointer}',
'#jj-yt-wrap{margin-top:10px;border-radius:10px;overflow:hidden}#jj-yt-wrap iframe{display:block;width:100%}',
'.jj-musica-agora{display:flex;align-items:center;gap:10px;margin-top:10px;background:rgba(255,255,255,.08);border-radius:10px;padding:8px 10px}',
'#jj-musica-titulo{flex:1;font-size:13.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
'#jj-musica-playpause{flex:none;width:40px;height:40px;border-radius:50%;border:0;background:#1a73c9;color:#fff;font-size:16px;cursor:pointer}',
'#jj-musica-lista{display:flex;flex-direction:column;gap:6px;margin-top:10px;max-height:34vh;overflow:auto}',
'.jj-musica-item{display:flex;flex-direction:column;align-items:flex-start;gap:1px;text-align:left;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.06);color:#eef4fb;border-radius:10px;padding:9px 11px;cursor:pointer;font-size:14px}',
'.jj-musica-item.tocando{border-color:#ffd94d;background:rgba(255,217,77,.16)}',
'.jj-musica-autor{font-size:12px;color:#b9c9da}',
'.jj-musica-vazia{font-size:13.5px;color:#b9c9da;line-height:1.5;margin:4px 0}',
'.jj-volume{display:flex;align-items:center;gap:10px;margin-top:12px;font-size:14px;font-weight:bold}',
'.jj-volume input{flex:1;accent-color:#ffd94d;height:28px}',
'.jj-flutuantes{position:absolute;inset:0;z-index:7;pointer-events:none;overflow:hidden}',
'.jj-flutua{position:absolute;top:34%;transform:translateX(-50%);font-size:30px;font-weight:bold;color:#ffd94d;text-shadow:0 2px 8px rgba(0,0,0,.75);animation:jj-subir 1.6s ease-out forwards;white-space:nowrap}',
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
window.JOGO_JESUS_DADOS.apanharFruta=apanharFruta;
window.JOGO_JESUS_DADOS.musica={tocarMusica:tocarMusica,alternarPlayPauseMusica:alternarPlayPauseMusica,pararMusica:pararMusica,alternarPainelMusica:alternarPainelMusica,aplicarVolumes:aplicarVolumes,definirDucking:definirDucking,volumes:function(){ return VOL; },estado:function(){ return MUS; }};
window.renderizarCardJesus=renderizarCardJesus;
window.renderizarAvisosCriador=renderizarAvisosCriador;
renderizarCardJesus();
renderizarAvisosCriador();
setInterval(function(){ renderizarCardJesus(); renderizarAvisosCriador(); },8000);
})();
