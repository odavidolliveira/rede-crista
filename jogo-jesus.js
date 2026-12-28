// ===== Ministério de Jesus — leve, mapa por missão =====
(function(){
'use strict';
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
 return lista;
}
var SERMOES=[
 {titulo:'Sermão: a luz do mundo',ref:'Mateus 5:14-16',falas:[['Jesus','Vós sois a luz do mundo; não se pode esconder uma cidade edificada sobre um monte.'],['Jesus','Assim resplandeça a vossa luz diante dos homens, para que vejam as vossas boas obras e glorifiquem a vosso Pai, que está nos céus.']]},
 {titulo:'Sermão: o Pai Nosso',ref:'Mateus 6:9-13',falas:[['Jesus','Pai nosso, que estás nos céus, santificado seja o teu nome. Venha o teu reino, seja feita a tua vontade, assim na terra como no céu.'],['Jesus','O pão nosso de cada dia nos dá hoje; e perdoa-nos as nossas dívidas, assim como nós perdoamos aos nossos devedores.']]},
 {titulo:'Sermão: a casa sobre a rocha',ref:'Mateus 7:24-27',falas:[['Jesus','Todo aquele que escuta estas minhas palavras, e as pratica, assemelhá-lo-ei ao homem prudente, que edificou a sua casa sobre a rocha.'],['Jesus','E desceu a chuva, e correram rios, e assopraram ventos, e combateram aquela casa, e não caiu, porque estava edificada sobre a rocha.']]},
 {titulo:'Sermão: o semeador',ref:'Mateus 13:3-9',falas:[['Jesus','Eis que o semeador saiu a semear. E, quando semeava, uma parte da semente caiu ao pé do caminho.'],['Jesus','E outra caiu em boa terra, e deu fruto: um a cem, outro a sessenta, e outro a trinta. Quem tem ouvidos para ouvir, ouça.']]},
 {titulo:'Sermão: vinde a mim',ref:'Mateus 11:28-30',falas:[['Jesus','Vinde a mim, todos os que estais cansados e oprimidos, e eu vos aliviarei.'],['Jesus','Tomai sobre vós o meu jugo, e aprendei de mim, que sou manso e humilde de coração; e encontrareis descanso para as vossas almas.']]}
];

// ===== Ministério de Jesus LEVE — mapa por missão (David, 28/12/2026) =====
// Esboço aprovado que roda no celular fraco: canvas 2D leve (DPR 1),
// região pequena por missão montada ao entrar e desmontada ao sair,
// sem Three.js, sem baixar motor, sem mundo gigante na memória.
// HUD idêntico ao esboço: card da missão (livro + título + objetivo
// com pino) no topo esquerdo; pause (só ele) + moedas + Louvor no
// topo direito; joystick padrão transparente à esquerda; botões
// desenhados à direita exatamente como a imagem: Correr, Orar,
// Pular e Ensinar grande azul. Guardado na matriz com base nos
// códigos (PADRAO-REDE-CRISTA.md). Segue em Manutenção: público
// congelado, criador entra pra testar.
var MISSOES=missoesJesus();
var VALOR_CATEGORIA={ensinar:3,cura:3,milagre:2,ajudar:5,ovelha:5,nenhuma:0};
var J=null, sessaoJesus=0;
var CHAVE_EM_ANDAMENTO='rc_jogo_em_andamento';
function el(tag,classe,texto){var e=document.createElement(tag);if(classe)e.className=classe;if(texto!==undefined)e.textContent=texto;return e;}
function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
function semear(n){var x=Math.sin(n*127.1)*43758.5453;return x-Math.floor(x);}
// ----- progresso (mesmo caminho de sempre) -----
function migrarProgressoJesus(p){if(!p)return p;if(!p.missoes33){if((p.faseMaxima||0)>=29)p.faseMaxima=(p.faseMaxima||0)+1;p.missoes33=1;}['easterEggs','perguntas','sermoes'].forEach(function(k){if(!Array.isArray(p[k]))p[k]=[];});return p;}
function progressoJesus(){var d=(typeof dadosDesafio==='function')?dadosDesafio():{};return migrarProgressoJesus((d.jogos&&d.jogos.jesus)||{faseMaxima:0,concluiu:0,tentativas:0,pontos:0});}
function salvarProgressoJesus(p){if(typeof dadosDesafio!=='function')return;migrarProgressoJesus(p);var d=dadosDesafio();d.jogos=d.jogos||{};d.jogos.jesus=p;salvarDadosDesafio(d);}
function pontosNormalizados(p){if(!p)return 0;if(p.pontosV3)return Math.max(0,p.pontos||0);var c=p.concluiu>0?MISSOES.length:Math.min(MISSOES.length,p.faseMaxima||0),t=0;for(var i=0;i<c;i++)t+=1+(VALOR_CATEGORIA[MISSOES[i].categoria]||0);t+=(p.perguntas||[]).length+(p.sermoes||[]).length*3;return t;}
function renderizarCardJesus(){
 var caixa=document.getElementById('jogo-jesus-conteudo');if(!caixa)return;
 var p0=progressoJesus();
 var rotulo=(p0.faseMaxima>0&&!p0.concluiu?'Continuar a jornada':'Entrar');
 var existente=document.querySelector('#jogos-conteudo .jogo-tile[data-jogo="jesus"],#jogos-manutencao-conteudo .jogo-tile[data-jogo="jesus"]')||document.querySelector('#jogos .jogo-tile[data-jogo="jesus"]');
 if(caixa.dataset.rotulo===rotulo&&existente)return;
 caixa.dataset.rotulo=rotulo;caixa.innerHTML='';
 var card=el('article','jogo-tile cor-jesus');card.dataset.jogo='jesus';card.dataset.secao='3d';
 card.setAttribute('aria-label','Ministério de Jesus');
 card.appendChild(el('span','jogo-selo popular','Popular'));
 var arte=el('div','jogo-cena');arte.setAttribute('aria-hidden','true');
 var arteSvg=el('span','capa-jogo-arte');
 var imgCapa=(window.CAPAS_JOGOS_IMG||{}).jesus;
 if(imgCapa){var im=document.createElement('img');im.className='capa-jogo-img';im.src=imgCapa;im.alt='';im.loading='lazy';im.decoding='async';im.draggable=false;arteSvg.appendChild(im);}
 arte.appendChild(arteSvg);card.appendChild(arte);
 card.appendChild(el('h3','','Ministério de Jesus'));
 var entrar=el('button','jogo-entrar');entrar.type='button';
 entrar.innerHTML='<span class="play-tri" aria-hidden="true"></span>'+rotulo;
 card.appendChild(entrar);
 if(existente&&existente.parentNode){card.style.cssText=existente.style.cssText;['selecionado','meio','fora-tela'].forEach(function(c){if(existente.classList.contains(c))card.classList.add(c);});existente.parentNode.replaceChild(card,existente);}
 else{var palco=document.getElementById('jogos-conteudo');if(palco&&palco.classList.contains('grade-jogos'))palco.insertBefore(card,palco.firstChild);else{caixa.style.display='none';caixa.appendChild(card);}}
}
function renderizarAvisosCriador(){}
// ----- narrador voz suave da matriz + vozes dos personagens -----
function narradorLigado(){try{return localStorage.getItem('rc_narrador_jogos')!=='0';}catch(e){return true;}}
function pararVoz(){try{if(window.speechSynthesis)speechSynthesis.cancel();}catch(e){}}
function perfilVoz(quem){
 if(quem==='Narrador')return{rate:0.9,pitch:0.94,fem:true};
 if(quem==='Jesus')return{rate:0.88,pitch:0.82,fem:false};
 if(/Maria|Marta|viúva|Viuva|samaritana|Mulher|Ana|Isabel/i.test(quem))return{rate:0.92,pitch:1.12,fem:true};
 if(/Discípulos|Multidão|Dez|Fariseus/i.test(quem))return{rate:0.95,pitch:1.0,fem:false};
 return{rate:0.92,pitch:0.9,fem:false};
}
function falar(texto,quem){
 if(!narradorLigado()||!window.speechSynthesis||!texto)return;
 var perfil=perfilVoz(quem||'Narrador');
 var partes=String(texto).match(/[^.!?]+[.!?]?/g)||[texto];
 partes.forEach(function(parte){
  parte=parte.trim();if(!parte)return;
  while(parte.length>110){var corte=parte.lastIndexOf(' ',110);if(corte<40)corte=110;falarParte(parte.slice(0,corte),perfil);parte=parte.slice(corte).trim();}
  if(parte)falarParte(parte,perfil);
 });
}
function falarParte(texto,perfil){
 try{
  var u=new SpeechSynthesisUtterance(texto);u.lang='pt-BR';u.rate=perfil.rate;u.pitch=perfil.pitch;
  var vozes=speechSynthesis.getVoices().filter(function(v){return /^pt/i.test(v.lang);});
  var suaves=['Francisca','Luciana','Maria','Fernanda'];
  var escolhida=null;
  if(perfil.fem){for(var i=0;i<suaves.length&&!escolhida;i++)escolhida=vozes.filter(function(v){return v.name.indexOf(suaves[i])>=0;})[0];}
  if(!escolhida)escolhida=vozes[0];
  if(escolhida)u.voice=escolhida;
  speechSynthesis.speak(u);
 }catch(e){}
}
// ----- CSS do HUD idêntico ao esboço -----
var CSS_JJ=[
'.jj-tela{position:fixed;inset:0;z-index:999;overflow:hidden;background:#79c7f2;font-family:inherit;touch-action:none;-webkit-user-select:none;user-select:none}',
'.jj-canvas{position:absolute;inset:0;width:100%;height:100%;display:block}',
'.jj-card{position:absolute;top:10px;left:76px;z-index:5;max-width:min(30vw,320px);display:flex;align-items:center;gap:10px;background:rgba(5,18,32,.74);border-radius:16px;padding:8px 16px 8px 12px;color:#fff;box-shadow:0 6px 18px rgba(0,0,0,.35)}',
'.jj-card-livro{flex:none;display:flex;align-items:center;justify-content:center}',
'.jj-card-textos{min-width:0}',
'.jj-card h2{margin:0;font-size:clamp(14px,2.1vw,19px);line-height:1.15;font-weight:900;letter-spacing:.2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.jj-card-obj{margin:2px 0 0;color:#fff;font-weight:600;font-size:clamp(11px,1.7vw,14px);display:flex;align-items:center;gap:5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.jj-card-obj svg{flex:none;width:11px;height:14px}',
'.jj-topo-dir{position:absolute;top:10px;right:10px;z-index:5;display:flex;gap:8px;align-items:center}',
'.jj-pause{position:absolute;top:10px;left:10px;z-index:6;width:56px;height:56px;flex:none;border-radius:50%;border:0;background:radial-gradient(circle at 35% 28%,#ffffff,#eef2f6 80%);color:#10283f;box-shadow:0 5px 14px rgba(0,0,0,.35);cursor:pointer;display:flex;align-items:center;justify-content:center;gap:7px;padding:0;touch-action:none}',
'.jj-pause:active{filter:brightness(1.05);transform:scale(.96)}',
'.jj-pause i{display:block;width:8px;height:24px;border-radius:4px;background:#10283f}',
'.jj-pilula{display:flex;align-items:center;gap:6px;background:linear-gradient(180deg,#12365e,#0b2748);border:2px solid #d9a441;border-radius:999px;color:#fff;font-weight:900;font-size:16px;padding:6px 14px 6px 8px;box-shadow:0 5px 14px rgba(0,0,0,.3)}',
'.jj-moeda-ico{width:25px;height:25px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ffe27a,#f5b921 70%);border:2px solid #b97e10;color:#8a5a00;display:flex;align-items:center;justify-content:center;font-size:16px}',
'button.jj-pilula{cursor:pointer;font-family:inherit;padding-left:16px}',
'.jj-joy{position:absolute;left:14px;bottom:14px;width:132px;height:132px;border-radius:50%;border:3px solid rgba(255,255,255,.55);background:radial-gradient(circle at 50% 42%,rgba(255,255,255,.20),rgba(255,255,255,.07) 72%);box-shadow:inset 0 0 22px rgba(255,255,255,.18),0 4px 14px rgba(0,0,0,.18);z-index:5;touch-action:none}',
'.jj-knob{position:absolute;left:50%;top:50%;width:58px;height:58px;border-radius:50%;background:radial-gradient(circle at 38% 30%,rgba(255,255,255,.92),rgba(255,255,255,.48) 78%);border:2px solid rgba(255,255,255,.85);box-shadow:0 3px 10px rgba(0,0,0,.22);transform:translate(-50%,-50%);pointer-events:none;will-change:transform}',
'.jj-botoes{position:absolute;right:14px;bottom:14px;z-index:5;width:132px;height:132px}',
'.jj-btn{position:absolute;border-radius:50%;border:3px solid #e3b34d;background:radial-gradient(circle at 35% 26%,#1476c6,#073d73 78%);color:#fff;font-family:inherit;font-weight:900;box-shadow:0 6px 15px rgba(0,0,0,.38),inset 0 2px 5px rgba(255,255,255,.28);cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0;padding:0;touch-action:none;text-shadow:0 1px 2px rgba(0,0,0,.5)}',
'.jj-btn svg{display:block;width:19px;height:19px}',
'#jj-ensinar svg{width:28px;height:23px}',
'.jj-btn.ativo{filter:brightness(1.35)}',
'.jj-btn:disabled{opacity:.72}',
'#jj-correr{left:0;bottom:0;width:52px;height:52px;font-size:10px}',
'#jj-orar{right:0;top:0;width:52px;height:52px;font-size:10px}',
'#jj-pular{right:0;bottom:0;width:70px;height:70px;font-size:12px}',
'#jj-pular svg{width:27px;height:27px}',
'#jj-ensinar{left:0;top:0;width:70px;height:70px;font-size:12px;background:radial-gradient(circle at 35% 26%,#45a8ef,#0b5aa6 78%)}',
'.jj-logo{position:absolute;top:6px;left:50%;transform:translateX(-50%);z-index:4;max-width:24vw;color:#fff;text-align:center;text-shadow:0 1px 4px rgba(0,0,0,.55);pointer-events:none;line-height:1.05}',
'.jj-logo svg{width:22px;height:17px}',
'.jj-logo b{display:block;font-size:13px;letter-spacing:.3px;white-space:nowrap}',
'.jj-logo small{display:block;font-size:8px;letter-spacing:2.5px;font-weight:800;white-space:nowrap}',
'.jj-pilula.relogio{font-size:13px;padding:4px 10px 4px 6px;gap:4px}',
'.jj-pilula.branca{background:linear-gradient(180deg,#ffffff,#e8eef5);border-color:#c8d4e0;color:#10283f;padding:6px 14px 6px 8px;font-size:15px}',
'.jj-pilula button{background:none;border:0;color:inherit;font:inherit;font-weight:900;cursor:pointer;display:flex;align-items:center;gap:6px;padding:2px}',
'.jj-chat{position:absolute;left:14px;bottom:154px;z-index:6;width:min(230px,36vw)}',
'.jj-chat-balao{display:inline-block;max-width:100%;box-sizing:border-box;background:rgba(5,18,32,.78);border-radius:18px;color:#fff;font-weight:700;font-size:12px;padding:5px 10px;box-shadow:0 4px 10px rgba(0,0,0,.30);overflow-wrap:break-word}',
'.jj-chat-balao b{color:#7cc7ff}',
'.jj-virar{position:absolute;inset:0;z-index:20;display:none;align-items:center;justify-content:center;background:rgba(8,25,45,.72);text-align:center;color:#fff}',
'.jj-virar button{font:inherit;font-weight:900;font-size:19px;color:#10283f;background:linear-gradient(180deg,#ffe27a,#f5c542);border:0;border-radius:999px;padding:16px 26px;box-shadow:0 8px 24px rgba(0,0,0,.35);cursor:pointer}',
'.jj-painel{position:absolute;inset:0;z-index:30;display:none;align-items:center;justify-content:center;background:rgba(6,18,34,.55);padding:16px;box-sizing:border-box}',
'.jj-caixa{background:linear-gradient(180deg,#10283f,#0b1f33);border:2px solid #d9a441;border-radius:18px;color:#fff;max-width:520px;width:100%;max-height:92%;overflow:auto;padding:20px;box-sizing:border-box;box-shadow:0 14px 40px rgba(0,0,0,.5)}',
'.jj-caixa.pequena{max-width:380px;padding:14px 16px}',
'.jj-caixa.pequena h3{font-size:18px;margin:0 0 4px}',
'.jj-caixa.pequena p{margin:4px 0;font-size:14px}',
'.jj-caixa h3{margin:0 0 8px;font-size:22px}',
'.jj-caixa p{margin:6px 0;line-height:1.45}',
'.jj-ref{color:#f5d67b;font-weight:700}',
'.jj-fala{margin:10px 0;padding:10px 12px;background:rgba(255,255,255,.07);border-left:3px solid #d9a441;border-radius:8px}',
'.jj-fala b{color:#f5d67b}',
'.jj-menu-item{display:flex;align-items:center;gap:12px;width:100%;text-align:left;background:rgba(255,255,255,.06);border:1px solid rgba(217,164,65,.45);color:#fff;border-radius:12px;padding:13px 14px;margin:8px 0;font:inherit;font-weight:800;font-size:16px;cursor:pointer;box-sizing:border-box}',
'.jj-menu-item.dourado{background:linear-gradient(180deg,#ffe27a,#f5c542);color:#10283f;border-color:#b97e10}',
'.jj-aviso{position:absolute;left:50%;top:16%;transform:translateX(-50%);z-index:6;background:rgba(11,39,72,.88);border:2px solid #d9a441;color:#fff;font-weight:900;border-radius:999px;padding:8px 18px;display:none;white-space:nowrap}'
].join('\n');
function injetarCss(){if(document.getElementById('jj-css'))return;var s=document.createElement('style');s.id='jj-css';s.textContent=CSS_JJ;document.head.appendChild(s);}
var ICO_LIVRO='<svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5z" fill="#5b3a1e"/><path d="M7 5h10v14H7z" fill="#7a4a21"/><path d="M12 7v7M9 9.5h6" stroke="#f5c542" stroke-width="1.8" stroke-linecap="round"/></svg>';
var ICO_LIVRO_ABERTO='<svg width="34" height="28" viewBox="0 0 48 38" aria-hidden="true"><path d="M24 8C19 4.5 11 3.5 4 5v27c7-1.5 15-.5 20 3 5-3.5 13-4.5 20-3V5c-7-1.5-15-.5-20 3z" fill="#f3e2c2"/><path d="M24 8v27" stroke="#c9a86a" stroke-width="2.4"/><path d="M9 11c4-.6 8 0 11 1.6M9 17c4-.6 8 0 11 1.6M28 12.6c3-1.6 7-2.2 11-1.6M28 18.6c3-1.6 7-2.2 11-1.6" stroke="#b98d4f" stroke-width="1.8" fill="none" stroke-linecap="round"/></svg>';
var ICO_PINO='<svg width="15" height="19" viewBox="0 0 24 30" aria-hidden="true"><path d="M12 29S2 18.5 2 10a10 10 0 1 1 20 0c0 8.5-10 19-10 19z" fill="#f5b921"/><circle cx="12" cy="10" r="4" fill="#0b2748"/></svg>';
var ICO_CORRER='<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="15" cy="4" r="1.8" fill="#fff" stroke="none"/><path d="M13 7l-3 3 2 3-2 6M10 10l-4 2M12 13l4 2 1 5M10 19l-4 1"/></svg>';
var ICO_ORAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5c.9 1.8 1.5 3.8 1.5 6v6.2L12 16l-1.5-1.3V8.5c0-2.2.6-4.2 1.5-6z" fill="#f6cf9f"/><path d="M8.2 8.8C6.4 11 6 14 7.2 16.6L12 20l4.8-3.4c1.2-2.6.8-5.6-1-7.8l-2.3 4.4H10.5z" fill="#eebd8d"/><path d="M5.5 18.5l3.2 2M18.5 18.5l-3.2 2" stroke="#45a8ef" stroke-width="2.6" stroke-linecap="round"/></svg>';
var ICO_PULAR='<svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 8h-4.5v9h-5v-9H5z" fill="#fff"/></svg>';
var ICO_ENSINAR='<svg width="42" height="34" viewBox="0 0 48 38" aria-hidden="true"><path d="M24 8C19 4.5 11 3.5 4 5v27c7-1.5 15-.5 20 3 5-3.5 13-4.5 20-3V5c-7-1.5-15-.5-20 3z" fill="#fff"/><path d="M24 8v27" stroke="#b9d6ee" stroke-width="2.4"/></svg>';
var ICO_COMER='<svg width="30" height="24" viewBox="0 0 36 28" aria-hidden="true"><ellipse cx="18" cy="16" rx="15" ry="9" fill="#e0a458"/><path d="M9 12c2 2 4 2 6 0M17 10c2 2 4 2 6 0" stroke="#b97e3f" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>';
var ICO_TRABALHAR='<svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true"><path d="M13 3l8 8-3 3-8-8z" fill="#c9d4de"/><path d="M11 9L3 21l2.5 1L13 12z" fill="#b97e3f"/></svg>';
var ICO_MIC='<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="#10283f"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3" stroke="#10283f" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>';
var ICO_RELOGIO='<svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="#fff" stroke="#e3b34d" stroke-width="2.4"/><path d="M12 7v5l3.5 2" stroke="#10283f" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>';
var ICO_POMBA='<svg width="26" height="20" viewBox="0 0 32 24" aria-hidden="true"><path d="M6 16c5 1 9-1 12-5-1-4 1-8 5-10-1 3 0 5 2 6l4-1-3 4c1 6-4 11-11 11-4 0-8-2-9-5z" fill="#fff"/></svg>';
var ICO_NOTA='<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V5l11-2v13" fill="none" stroke="#f5c542" stroke-width="2.2" stroke-linejoin="round"/><circle cx="6.5" cy="18" r="2.8" fill="#f5c542"/><circle cx="17.5" cy="16" r="2.8" fill="#f5c542"/></svg>';
// ----- região por missão -----
function temaMissao(m){
 var t=(m.titulo+' '+m.objetivo).toLowerCase();
 if(m.noite)return{ceu:['#16294d','#2c4a7c'],chao:'#3d6b35',chao2:'#2f5529',monte:'#33513f',noite:true};
 if(/deserto|tentação/.test(t))return{ceu:['#8fd4f7','#dff3fd'],chao:'#e3c07a',chao2:'#d3ab5c',monte:'#c99a52',deserto:true};
 if(/lago|barco|peixe|águas|tempestade|rede/.test(t))return{ceu:['#3fa9e8','#bfe8fb'],chao:'#63b04a',chao2:'#4c9440',monte:'#5d9c58',lago:true};
 if(/monte|sermão|transfiguração/.test(t))return{ceu:['#2f9be8','#bfe8fb'],chao:'#6fbb4e',chao2:'#55a03f',monte:'#69b457',lago:true};
 if(/templo|jerusalém|mesas|tributo|gazofilácio|viúva/.test(t))return{ceu:['#57b6ec','#d6f0fd'],chao:'#cbb27f',chao2:'#b89c66',monte:'#a98f5f',vila:true};
 if(/rio|jordão|batismo/.test(t))return{ceu:['#3fa9e8','#bfe8fb'],chao:'#63b04a',chao2:'#4c9440',monte:'#5d9c58',rio:true};
 return{ceu:['#2f9be8','#bfe8fb'],chao:'#6fbb4e',chao2:'#55a03f',monte:'#69b457',vila:true,lago:true};
}
function prepararRegiao(indice){
 var m=MISSOES[indice];
 J.missao=indice;J.tema=temaMissao(m);
 J.x=0;J.y=0;J.passo=0;J.dir=1;J.altura=0;J.vy=0;J.orandoAte=0;J.ensinandoAte=0;J.acao=null;J.acaoAte=0;J.velX=0;J.velY=0;J.pousoAte=0;
 J.coletados=0;J.itemEntregue=false;J.enrolando=0;J.tempoMissao=0;
 // alvo da região pequena: caminho curto até o ponto da missão
 var dx=m.alvo[0]-m.inicio[0],dy=m.alvo[1]-m.inicio[1];
 var dist=clamp(Math.hypot(dx,dy),14,30);
 var ang=Math.atan2(dy,dx);
 J.alvo={x:Math.cos(ang)*dist,y:Math.sin(ang)*dist*0.55};
 if(Math.abs(J.alvo.y)<4)J.alvo.y=J.alvo.y<0?-4:4;
 J.itens=[];
 if(m.itens){for(var i=0;i<m.itens;i++){var f=(i+1)/(m.itens+1);J.itens.push({x:J.alvo.x*f+(semear(indice*10+i)-0.5)*6,y:J.alvo.y*f+(semear(indice*20+i)-0.5)*7,pego:false});}}
 J.moedasRegiao=[];
 for(var k=0;k<12;k++){var f2=(k+1)/13;var lado=(k%2?1:-1)*(2.2+semear(indice*50+k)*3.4);
  J.moedasRegiao.push({x:J.alvo.x*f2+lado*0.7+(semear(indice*30+k)-0.5)*4,y:J.alvo.y*f2+lado+(semear(indice*40+k)-0.5)*4,pega:false});}
 J.seguidores=[]; // só 1 personagem: Jesus distante, corpo inteiro (David)
 atualizarHud();
}
function pertoAlvo(){return Math.hypot(J.x-J.alvo.x,J.y-J.alvo.y)<3.4;}
function podeEnsinar(){
 var m=MISSOES[J.missao];
 if(m.itens&&J.coletados<m.itens)return false;
 return pertoAlvo();
}
function atualizarHud(){
 if(!J||!J.els)return;
 var m=MISSOES[J.missao];
 J.els.titulo.textContent=m.titulo;
 var obj=m.objetivo;
 if(m.itens&&J.coletados<m.itens)obj='Colete '+(m.itemNome||'os itens')+': '+J.coletados+'/'+m.itens;
 else if(podeEnsinar())obj='Aperte Ensinar';
 J.els.objetivo.textContent=obj;
 J.els.moedas.textContent=String(J.moedas).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
 if(J.els.relogio){var seg=Math.floor(J.tempoMissao||0);J.els.relogio.textContent=Math.floor(seg/60)+':'+('0'+(seg%60)).slice(-2);}
 J.els.ensinar.disabled=!podeEnsinar()||J.pausado||J.cutscene;
}
// ----- painel / Menu Cristão -----
function mostrarPainel(html,botoes,classe){
 var p=J.els.painel;p.innerHTML='';var caixa=el('div','jj-caixa'+(classe?' '+classe:''));caixa.innerHTML=html;
 (botoes||[]).forEach(function(b){var btn=el('button','jj-menu-item'+(b.classe?' '+b.classe:''),b.texto);btn.type='button';btn.onclick=b.fn;caixa.appendChild(btn);});
 p.appendChild(caixa);p.style.display='flex';
}
function esconderPainel(){J.els.painel.style.display='none';J.els.painel.innerHTML='';}
function soltarControles(){
 if(!J)return;J.joy.x=0;J.joy.y=0;J.joy.id=null;J.correr=false;J.velX=0;J.velY=0;
 if(J.els&&J.els.knob)J.els.knob.style.transform='translate(-50%,-50%)';
 if(J.els)J.els.botoes.forEach(function(b){b.classList.remove('ativo');});
}
function abrirPause(){
 if(!J||J.cutscene)return;
 J.pausado=true;soltarControles();pararVoz();atualizarHud();
 var m=MISSOES[J.missao];
 mostrarPainel('<h3>Menu Cristão</h3><p class="jj-ref">'+m.titulo+' · '+m.ref+'</p><p>Missão '+(J.missao+1)+' de '+MISSOES.length+' · Ano '+m.ano+'</p>',[
  {texto:'Continuar',classe:'dourado',fn:function(){J.pausado=false;esconderPainel();atualizarHud();}},
  {texto:'Regras',fn:function(){mostrarPainel('<h3>Regras</h3><p>Ande com o joystick até o ponto da missão, colete os itens e moedas do caminho e aperte <b>Ensinar</b> quando acender.</p><p>Correr acelera, Pular salta, Orar faz Jesus ajoelhar, Comer faz Jesus comer o pão e Trabalhar faz Jesus trabalhar de carpinteiro. Maria e João acompanham você.</p>',[{texto:'Voltar',classe:'dourado',fn:abrirPause}]);}},
  {texto:'Narrador: '+(narradorLigado()?'ligado':'desligado'),fn:function(){try{localStorage.setItem('rc_narrador_jogos',narradorLigado()?'0':'1');}catch(e){}if(!narradorLigado())pararVoz();abrirPause();}},
  {texto:'Louvor',fn:function(){try{if(window.RC_MIDIA)window.RC_MIDIA.alternarPausa();}catch(e){}abrirPause();}},
  {texto:'Comer',fn:function(){J.pausado=false;esconderPainel();comer();}},
  {texto:'Trabalhar',fn:function(){J.pausado=false;esconderPainel();trabalhar();}},
  {texto:'Salvar',fn:function(){salvarJogo();salvarSnapshot(true);abrirPause();aviso('Progresso salvo.');}},
  {texto:'Sair',fn:function(){fecharJogoJesus(true);}}
 ]);
}
function salvarJogo(){
 if(!J)return;var p=progressoJesus();
 p.faseMaxima=Math.max(p.faseMaxima||0,J.missao);
 p.pontos=J.pontos;p.pontosV2=1;p.pontosV3=1;p.moedas=J.moedas;
 p.tentativas=(p.tentativas||0)+1;salvarProgressoJesus(p);
}
function salvarSnapshot(forcar){
 if(!J||!J.rodando)return;
 var agora=Date.now();if(!forcar&&agora-(J.ultimoSnapshot||0)<2000)return;J.ultimoSnapshot=agora;
 try{localStorage.setItem(CHAVE_EM_ANDAMENTO,JSON.stringify({jogo:'jesus',fase:J.missao,estado:{missao:J.missao,x:J.x,y:J.y,pontos:J.pontos,moedas:J.moedas,coletados:J.coletados,itensPegos:J.itens.map(function(i){return i.pego;})},salvoEm:agora}));}catch(e){}
 try{localStorage.setItem('rc_jogo_aberto','jesus');}catch(e){}
}
function limparSnapshot(){try{var s=JSON.parse(localStorage.getItem(CHAVE_EM_ANDAMENTO)||'null');if(s&&s.jogo==='jesus')localStorage.removeItem(CHAVE_EM_ANDAMENTO);}catch(e){}}
function concluirMissao(){
 if(!J||J.cutscene||!podeEnsinar())return;
 var m=MISSOES[J.missao];
 J.cutscene=true;J.ensinandoAte=performance.now()+2600;soltarControles();atualizarHud();
 var ganho=1+(VALOR_CATEGORIA[m.categoria]||0);J.pontos+=ganho;J.moedas+=10;
 // Filha de Jairo (David, 28/12/2026): nao colocar caixa de
 // dialogo grande — caixa pequena so com titulo, referencia,
 // versiculo e pontos; as falas saem na voz dos personagens.
 var caixaPequena=/filha de Jairo/i.test(m.titulo);
 var html='<h3>'+m.titulo+'</h3><p class="jj-ref">'+m.ref+'</p>';
 if(!caixaPequena)m.falas.forEach(function(f){html+='<div class="jj-fala"><b>'+f[0]+'</b><br>'+f[1]+'</div>';});
 html+='<p class="jj-ref">'+m.versiculo+'</p><p>+' +ganho+' ponto'+(ganho>1?'s':'')+' · +10 moedas</p>';
 var ultima=J.missao>=MISSOES.length-1;
 mostrarPainel(html,[{texto:ultima?'Voltar ao app':'Continuar',classe:'dourado',fn:function(){
   pararVoz();J.cutscene=false;esconderPainel();
   var p=progressoJesus();
   if(ultima){p.concluiu=(p.concluiu||0)+1;p.faseMaxima=MISSOES.length-1;}
   else p.faseMaxima=Math.max(p.faseMaxima||0,J.missao+1);
   p.pontos=J.pontos;p.pontosV2=1;p.pontosV3=1;p.moedas=J.moedas;salvarProgressoJesus(p);
   if(ultima){fecharJogoJesus(false);return;}
   prepararRegiao(J.missao+1);salvarSnapshot(true);
   falar(MISSOES[J.missao].objetivo,'Narrador');
 }}],caixaPequena?'pequena':null);
 m.falas.forEach(function(f){falar(f[1],f[0]);});
 atualizarHud();
}
function orar(){
 if(!J||J.pausado||J.cutscene||J.altura>0)return;
 J.acao='ajoelhar';J.acaoAte=performance.now()+2600;
 J.orandoAte=J.acaoAte;J.enrolando=0;
 falar('Pai nosso, que estás nos céus, santificado seja o teu nome.','Jesus');
}
function comer(){
 if(!J||J.pausado||J.cutscene||J.altura>0)return;
 J.acao='comer';J.acaoAte=performance.now()+2800;J.enrolando=0;
 aviso('Jesus come o pão');
}
function trabalhar(){
 if(!J||J.pausado||J.cutscene||J.altura>0)return;
 J.acao='trabalhar';J.acaoAte=performance.now()+3200;J.enrolando=0;
 aviso('Jesus trabalha de carpinteiro');
}
function pular(){
 if(!J||J.pausado||J.cutscene||J.altura>0)return;
 J.acao=null;J.acaoAte=0;J.orandoAte=0;J.vy=3.6;J.enrolando=0;
}
// ----- deitado (segredo da matriz: só jogo de virar tela) -----
function tentarDeitado(){
 if(!J||!J.els)return;
 var tela=J.els.tela;
 try{
  var p=tela.requestFullscreen?tela.requestFullscreen():null;
  var travar=function(){try{if(screen.orientation&&screen.orientation.lock)screen.orientation.lock('landscape').catch(function(){});}catch(e){}redimensionar();};
  if(p&&p.then)p.then(travar).catch(function(){redimensionar();});else travar();
 }catch(e){redimensionar();}
}
function redimensionar(){
 if(!J||!J.els)return;
 var w=window.innerWidth,h=window.innerHeight;
 J.els.canvas.width=w;J.els.canvas.height=h; // DPR 1: leve no A12
 J.els.virar.style.display=(h>w&&w<900)?'flex':'none';
 if(h>w)soltarControles();
}
// ----- desenho leve estilo esboço (conceito da foto, design bonito) -----
// Câmera mais distante (David, 28/12/2026): personagem menor na
// tela, mais cenário aparecendo em volta; HUD/tela gamer intactos.
function desenhar(){
 var ctx=J.ctx,W=J.els.canvas.width,H=J.els.canvas.height,t=J.tema;
 // profundidade estilo Assassin's Creed (David): camadas longe
 // mexem pouco, perto mexem mais; secundários ficam parados no
 // mundo (não andam com Jesus), só Jesus é controlado.
 var camX=clamp(J.x,-24,24),camY=clamp(J.y,-16,16);
 var ceu=ctx.createLinearGradient(0,0,0,H*0.62);ceu.addColorStop(0,t.ceu[0]);ceu.addColorStop(0.65,t.ceu[1]);ceu.addColorStop(1,t.noite?'#3a5a86':'#eaf7ff');
 ctx.fillStyle=ceu;ctx.fillRect(0,0,W,H);
 if(!t.noite){ // sol com brilho suave no alto
  var sol=ctx.createRadialGradient(W*0.72,H*0.13,6,W*0.72,H*0.13,H*0.42);
  sol.addColorStop(0,'rgba(255,246,200,.95)');sol.addColorStop(0.18,'rgba(255,236,160,.55)');sol.addColorStop(1,'rgba(255,236,160,0)');
  ctx.fillStyle=sol;ctx.fillRect(0,0,W,H*0.62);
  ctx.fillStyle='#fff3c4';ctx.beginPath();ctx.arc(W*0.72,H*0.13,17,0,7);ctx.fill();
 }
 // passarinhos longe voando (vida no céu, leve)
 ctx.strokeStyle=t.noite?'rgba(220,230,245,.7)':'rgba(40,80,120,.75)';ctx.lineWidth=2;ctx.lineCap='round';
 for(var pv=0;pv<5;pv++){var px=((pv*0.19*W+J.tempo*(9+pv*2))%(W+80))-40,py=H*(0.14+pv*0.035)+Math.sin(J.tempo*2+pv)*3,asa=5+Math.sin(J.tempo*7+pv*2)*2.4;
  ctx.beginPath();ctx.moveTo(px-8,py+asa*0.4);ctx.quadraticCurveTo(px-3,py-asa,px,py);ctx.quadraticCurveTo(px+3,py-asa,px+8,py+asa*0.4);ctx.stroke();}
 // nuvens low-poly
 ctx.fillStyle=t.noite?'rgba(220,230,245,.85)':'rgba(255,255,255,.95)';
 [[0.14,0.24,54],[0.36,0.16,38],[0.62,0.27,46],[0.86,0.15,64],[0.95,0.3,34]].forEach(function(n,i){
  var x=((n[0]*W+J.tempo*4*(i+1))%(W+220))-110-camX*1.4,y=n[1]*H-camY*0.5,s=n[2];
  ctx.fillStyle=t.noite?'rgba(160,180,210,.5)':'rgba(170,205,235,.55)'; // sombra da nuvem
  ctx.beginPath();ctx.ellipse(x,y+s*0.22,s*0.92,s*0.3,0,0,7);ctx.fill();
  ctx.fillStyle=t.noite?'rgba(220,230,245,.85)':'rgba(255,255,255,.95)';
  ctx.beginPath();
  ctx.ellipse(x,y,s,s*0.34,0,0,7);
  ctx.arc(x-s*0.45,y-s*0.16,s*0.42,0,7);ctx.arc(x,y-s*0.34,s*0.52,0,7);ctx.arc(x+s*0.48,y-s*0.14,s*0.4,0,7);
  ctx.fill();
 });
 if(t.noite){ctx.fillStyle='#f7ead0';ctx.beginPath();ctx.arc(W*0.84,H*0.16,24,0,7);ctx.fill();}
 // montanhas longe em camadas (profundidade) + monte da missão
 ctx.save();ctx.translate(-camX*2.6,-camY*0.9);
 var longe=ctx.createLinearGradient(0,H*0.3,0,H*0.55);
 longe.addColorStop(0,t.noite?'#33527a':'#9dc3e2');longe.addColorStop(1,t.noite?'#27405e':'#6f9cc4');
 ctx.fillStyle=longe;
 ctx.beginPath();ctx.moveTo(0,H*0.55);ctx.quadraticCurveTo(W*0.1,H*0.4,W*0.22,H*0.5);ctx.quadraticCurveTo(W*0.3,H*0.44,W*0.4,H*0.55);ctx.closePath();ctx.fill();
 ctx.beginPath();ctx.moveTo(W*0.56,H*0.54);ctx.lineTo(W*0.74,H*0.32);ctx.lineTo(W*0.92,H*0.54);ctx.closePath();ctx.fill();
 ctx.beginPath();ctx.moveTo(W*0.78,H*0.54);ctx.lineTo(W*0.93,H*0.38);ctx.lineTo(W*1.04,H*0.54);ctx.closePath();ctx.fill();
 ctx.fillStyle='rgba(255,255,255,.35)'; // luz na encosta das montanhas
 ctx.beginPath();ctx.moveTo(W*0.74,H*0.32);ctx.lineTo(W*0.92,H*0.54);ctx.lineTo(W*0.74,H*0.54);ctx.closePath();ctx.fill();
 var monteG=ctx.createLinearGradient(0,H*0.24,0,H*0.58);
 monteG.addColorStop(0,t.monte);monteG.addColorStop(1,t.chao2);
 ctx.fillStyle=monteG;
 ctx.beginPath();ctx.moveTo(W*0.18,H*0.58);ctx.quadraticCurveTo(W*0.33,H*0.3,W*0.48,H*0.255);
 ctx.quadraticCurveTo(W*0.63,H*0.3,W*0.76,H*0.58);ctx.closePath();ctx.fill();
 ctx.fillStyle='rgba(255,255,220,.16)'; // sol batendo no monte
 ctx.beginPath();ctx.moveTo(W*0.48,H*0.255);ctx.quadraticCurveTo(W*0.63,H*0.3,W*0.76,H*0.58);
 ctx.lineTo(W*0.48,H*0.58);ctx.closePath();ctx.fill();
 ctx.fillStyle='rgba(0,0,0,.07)'; // textura leve da encosta
 for(var tx=0;tx<26;tx++){var txx=W*(0.26+semear(tx*3+J.missao)*0.44),tyy=H*(0.34+semear(tx*11+J.missao)*0.2);
  ctx.beginPath();ctx.ellipse(txx,tyy,7+semear(tx)*12,2.6,0,0,7);ctx.fill();}
 if(!t.noite&&!t.deserto){
  // cruz no topo do monte + multidao sentada, igual a foto
  var cx=W*0.48,cy=H*0.26;
  ctx.strokeStyle='#7a4a21';ctx.lineWidth=5;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(cx,cy+2);ctx.lineTo(cx,cy-34);ctx.moveTo(cx-12,cy-24);ctx.lineTo(cx+12,cy-24);ctx.stroke();
  ctx.fillStyle='rgba(90,64,40,.9)';
  for(var md=0;md<9;md++){var mx2=cx+(md-4)*13+(semear(md*7+J.missao)-0.5)*6,my2=cy+6+Math.abs(md-4)*2.2;
   ctx.beginPath();ctx.arc(mx2,my2,3.4,0,7);ctx.fill();
   ctx.beginPath();ctx.ellipse(mx2,my2+5,4.6,3.4,0,0,7);ctx.fill();}
 }
 // trilha subindo o monte + arvorezinhas, igual ao esboco
 ctx.strokeStyle='rgba(217,168,105,.85)';ctx.lineWidth=4;ctx.lineCap='round';
 ctx.beginPath();ctx.moveTo(W*0.5,H*0.56);ctx.quadraticCurveTo(W*0.55,H*0.48,W*0.5,H*0.42);
 ctx.quadraticCurveTo(W*0.46,H*0.36,W*0.48,H*0.29);ctx.stroke();
 ctx.fillStyle=t.noite?'#2c4a34':'#3d7a34';
 for(var am=0;am<16;am++){var ax=W*(0.24+semear(am*3+J.missao)*0.4),ay=H*(0.34+semear(am*7+J.missao)*0.2);
  ctx.beginPath();ctx.arc(ax,ay,5+semear(am)*6,0,7);ctx.fill();}
 ctx.restore();
 // chão com faixas de perspectiva e tufos (textura leve, sem pesar)
 var chao=ctx.createLinearGradient(0,H*0.5,0,H);chao.addColorStop(0,t.chao);chao.addColorStop(1,t.chao2);
 ctx.fillStyle=chao;ctx.fillRect(0,H*0.5,W,H*0.5);
 ctx.fillStyle='rgba(255,255,255,.05)';
 for(var fx=0;fx<6;fx++){var fy=H*(0.55+fx*fx*0.016);ctx.fillRect(0,fy,W,3+fx*2.2);}
 ctx.strokeStyle=t.deserto?'rgba(150,104,52,.5)':'rgba(30,90,35,.45)';ctx.lineWidth=2;ctx.lineCap='round';
 for(var tf=0;tf<42;tf++){var tfx=((W*semear(tf*19+J.missao)-camX*7)%W+W)%W,tfy=H*(0.58+semear(tf*29+J.missao)*0.4),tfs=4+(tfy/H-0.55)*14;
  ctx.beginPath();ctx.moveTo(tfx,tfy);ctx.lineTo(tfx-3,tfy-tfs);ctx.moveTo(tfx+3,tfy);ctx.lineTo(tfx+5,tfy-tfs*0.85);ctx.stroke();}
 // lago/rio à direita com barcos (camada média da profundidade)
 ctx.save();ctx.translate(-camX*4.5,-camY*1.4);
 if(t.lago||t.rio){
  ctx.fillStyle='#e8d9ae'; // margem de areia
  ctx.beginPath();ctx.moveTo(W*0.645,H*0.53);ctx.lineTo(W,H*0.505);ctx.lineTo(W,H*0.82);ctx.quadraticCurveTo(W*0.78,H*0.76,W*0.645,H*0.61);ctx.closePath();ctx.fill();
  var agua=ctx.createLinearGradient(0,H*0.5,0,H*0.82);
  agua.addColorStop(0,t.noite?'#2a639c':'#5fc2f2');agua.addColorStop(0.5,t.noite?'#1d4e7e':'#2e9be6');agua.addColorStop(1,t.noite?'#163c63':'#1f7fc4');
  ctx.fillStyle=agua;
  ctx.beginPath();ctx.moveTo(W*0.66,H*0.52);ctx.lineTo(W,H*0.5);ctx.lineTo(W,H*0.8);ctx.quadraticCurveTo(W*0.79,H*0.74,W*0.66,H*0.6);ctx.closePath();ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.75)'; // brilho do sol na água
  for(var br=0;br<14;br++){var brx=W*(0.7+semear(br*7+J.missao)*0.28),bry=H*(0.54+semear(br*13+J.missao)*0.22);
   var cintila=0.35+0.65*Math.abs(Math.sin(J.tempo*1.8+br*1.7));
   ctx.globalAlpha=cintila*0.7;ctx.beginPath();ctx.ellipse(brx,bry,7+semear(br)*10,1.6,0,0,7);ctx.fill();}
  ctx.globalAlpha=1;
  for(var jr=0;jr<9;jr++){var jx=W*(0.68+jr*0.035),jy=H*(0.6+((jr*37)%10)*0.012);
   ctx.strokeStyle='#3d7a34';ctx.lineWidth=2.4;ctx.beginPath();
   ctx.moveTo(jx,jy);ctx.lineTo(jx-3,jy-16);ctx.moveTo(jx+4,jy);ctx.lineTo(jx+6,jy-20);ctx.stroke();
   if(jr%3===0)desenharPedra(ctx,jx+14,jy+4,13);}
  ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=2;
  for(var o=0;o<4;o++){ctx.beginPath();ctx.moveTo(W*(0.74+o*0.06),H*(0.58+o*0.045));ctx.lineTo(W*(0.8+o*0.06),H*(0.58+o*0.045));ctx.stroke();}
  desenharBarco(ctx,W*0.78,H*0.56,44);desenharBarco(ctx,W*0.88,H*0.53,34);
  // pier de madeira + vasos de barro na margem, igual a foto
  ctx.fillStyle='#a9743f';ctx.fillRect(W*0.83,H*0.68,W*0.13,7);
  ctx.strokeStyle='rgba(110,72,36,.8)';ctx.lineWidth=2;
  for(var tb=1;tb<5;tb++){ctx.beginPath();ctx.moveTo(W*0.83+W*0.13*tb/5,H*0.68);ctx.lineTo(W*0.83+W*0.13*tb/5,H*0.68+7);ctx.stroke();}
  ctx.fillStyle='#7a4a21';ctx.fillRect(W*0.845,H*0.68+7,5,12);ctx.fillRect(W*0.935,H*0.68+7,5,12);
  ctx.fillStyle='#b06a35';
  [[0.965,15],[0.985,11]].forEach(function(v){var vx=W*v[0],vy=H*0.72;
   ctx.beginPath();ctx.moveTo(vx-v[1]*0.5,vy);ctx.quadraticCurveTo(vx-v[1]*0.75,vy-v[1]*0.7,vx-v[1]*0.32,vy-v[1]);ctx.lineTo(vx+v[1]*0.32,vy-v[1]);ctx.quadraticCurveTo(vx+v[1]*0.75,vy-v[1]*0.7,vx+v[1]*0.5,vy);ctx.closePath();ctx.fill();});
 }
 ctx.restore();
 // caminho de terra até o alvo (perspectiva simples)
 // câmera mais distante: escala menor, mais mundo na tela
 var proj=function(x,y){var esc=1/(1+Math.max(0,(J.y-y))*0.038);return{x:W/2+(x-J.x)*20*esc,y:H*0.7+(y-J.y)*11.5*esc,esc:esc};};
 var ini=proj(J.x,J.y+7),fim=proj(J.alvo.x,J.alvo.y);
 var terra=ctx.createLinearGradient(0,fim.y,0,H);
 terra.addColorStop(0,t.deserto?'#d9b06a':'#e5bc7d');terra.addColorStop(1,t.deserto?'#c99a52':'#cf9a58');
 ctx.fillStyle=terra;
 ctx.beginPath();ctx.moveTo(ini.x-W*0.13,H);ctx.lineTo(fim.x-15,fim.y+8);ctx.lineTo(fim.x+15,fim.y+8);ctx.lineTo(ini.x+W*0.13,H);ctx.closePath();ctx.fill();
 ctx.strokeStyle='rgba(150,104,52,.55)';ctx.lineWidth=3;
 ctx.beginPath();ctx.moveTo(ini.x-W*0.13,H);ctx.lineTo(fim.x-15,fim.y+8);ctx.moveTo(ini.x+W*0.13,H);ctx.lineTo(fim.x+15,fim.y+8);ctx.stroke();
 // pedrinhas na beira do caminho
 ctx.fillStyle='rgba(255,244,214,.8)';
 for(var pb=0;pb<12;pb++){var pf2=pb/12,bx=ini.x+(fim.x-ini.x)*pf2,by=H-(H-fim.y)*pf2,bw=(W*0.13*(1-pf2)+15*pf2);
  ctx.beginPath();ctx.ellipse(bx-bw-4,by,3.4*(1-pf2)+1.4,2*(1-pf2)+0.9,0,0,7);ctx.fill();
  ctx.beginPath();ctx.ellipse(bx+bw+4,by,3.4*(1-pf2)+1.4,2*(1-pf2)+0.9,0,0,7);ctx.fill();}
 ctx.fillStyle='rgba(150,104,52,.5)';
 for(var pc=0;pc<10;pc++){var pf=pc/10;ctx.beginPath();
  ctx.ellipse(ini.x+(fim.x-ini.x)*pf+(semear(pc*13+J.missao)-0.5)*W*0.09*(1-pf),H-(H-fim.y)*pf,5*(1-pf)+2,2.6*(1-pf)+1,0,0,7);ctx.fill();}
 // vila à esquerda (camada perto: mexe mais que o fundo)
 ctx.save();ctx.translate(-camX*8,-camY*2.2);
 if(t.vila){desenharCasa(ctx,-W*0.01,H*0.4,Math.min(190,W*0.19));desenharCasa(ctx,W*0.16,H*0.44,Math.min(130,W*0.13));desenharArvore(ctx,W*0.31,H*0.62,Math.min(150,H*0.3));
  // cerca de madeira + muro de pedra a esquerda do caminho (foto)
  ctx.strokeStyle='#8a5a2e';ctx.lineWidth=4;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(W*0.27,H*0.66);ctx.lineTo(W*0.36,H*0.62);ctx.moveTo(W*0.27,H*0.7);ctx.lineTo(W*0.36,H*0.66);ctx.stroke();
  [0.28,0.315,0.35].forEach(function(fx){ctx.beginPath();ctx.moveTo(W*fx,H*0.6+(fx-0.28)*H*0.35);ctx.lineTo(W*fx,H*0.71+(fx-0.28)*H*0.35);ctx.stroke();});
  ctx.fillStyle='#b9ac93';
  for(var mu=0;mu<7;mu++){var mux=W*(0.02+mu*0.035),muy=H*(0.82-mu*0.012);
   ctx.beginPath();ctx.roundRect(mux,muy,W*0.034,H*0.045,5);ctx.fill();
   ctx.beginPath();ctx.roundRect(mux+W*0.008,muy-H*0.04,W*0.034,H*0.045,5);ctx.fill();}
  // arvore grande em primeiro plano, tronco e copa no canto (foto)
  ctx.fillStyle='#6b4a2e';
  ctx.beginPath();ctx.moveTo(W*0.055,H*0.78);ctx.quadraticCurveTo(W*0.075,H*0.45,W*0.1,H*0.3);
  ctx.lineTo(W*0.135,H*0.3);ctx.quadraticCurveTo(W*0.13,H*0.5,W*0.15,H*0.78);ctx.closePath();ctx.fill();
  ctx.strokeStyle='#6b4a2e';ctx.lineWidth=9;
  ctx.beginPath();ctx.moveTo(W*0.11,H*0.38);ctx.quadraticCurveTo(W*0.2,H*0.3,W*0.27,H*0.26);ctx.stroke();
  ctx.beginPath();ctx.moveTo(W*0.1,H*0.34);ctx.quadraticCurveTo(W*0.04,H*0.28,0,H*0.24);ctx.stroke();
  ctx.fillStyle='#4c9440';
  [[0.02,0.16,0.13],[0.13,0.1,0.15],[0.25,0.14,0.12],[0.08,0.22,0.11],[0.2,0.2,0.1]].forEach(function(c){
   ctx.beginPath();ctx.arc(W*c[0],H*c[1],W*c[2]*0.62,0,7);ctx.fill();});
  ctx.fillStyle='rgba(255,255,255,.15)';
  [[0.1,0.08,0.09],[0.22,0.11,0.07]].forEach(function(c){
   ctx.beginPath();ctx.arc(W*c[0],H*c[1],W*c[2]*0.62,0,7);ctx.fill();});
 }
 ctx.restore();
 // árvores/pedras/flores da região (poucos objetos)
 var objetos=[];
 for(var i=0;i<14;i++){
  var ox=J.alvo.x*semear(J.missao*100+i)+(semear(i*7+J.missao)-0.5)*22;
  var oy=J.alvo.y*semear(J.missao*200+i)+(semear(i*13+J.missao)-0.5)*16;
  if(Math.hypot(ox-J.alvo.x,oy-J.alvo.y)<4)continue;
  objetos.push({x:ox,y:oy,tipo:i%3,s:0.8+semear(i+J.missao)*0.7});
 }
 objetos.sort(function(a,b){return a.y-b.y;});
 objetos.forEach(function(o){var p=proj(o.x,o.y);if(p.y<H*0.48||p.y>H+40)return;
  if(o.tipo===0&&!t.deserto)desenharArvore(ctx,p.x,p.y,54*p.esc*o.s);
  else if(o.tipo===1)desenharPedra(ctx,p.x,p.y,22*p.esc*o.s);
  else desenharFlor(ctx,p.x,p.y,10*p.esc*o.s);});
 // itens e moedas
 J.itens.forEach(function(item){if(item.pego)return;var p=proj(item.x,item.y);var sobe=Math.sin(J.tempo*3+item.x)*4;
  ctx.fillStyle='rgba(245,197,66,.35)';ctx.beginPath();ctx.arc(p.x,p.y-16*p.esc+sobe,17*p.esc,0,7);ctx.fill();
  ctx.fillStyle='#f5c542';ctx.beginPath();ctx.arc(p.x,p.y-16*p.esc+sobe,8*p.esc,0,7);ctx.fill();
  ctx.fillStyle='#8a5a00';ctx.font='900 '+Math.max(10,13*p.esc)+'px sans-serif';ctx.textAlign='center';ctx.fillText('✦',p.x,p.y-12*p.esc+sobe);});
 J.moedasRegiao.forEach(function(moeda){if(moeda.pega)return;var p=proj(moeda.x,moeda.y);var sobe=Math.sin(J.tempo*3.4+moeda.x*2)*3;
  ctx.fillStyle='#f5b921';ctx.strokeStyle='#b97e10';ctx.lineWidth=2;ctx.beginPath();ctx.arc(p.x,p.y-16*p.esc+sobe,12*p.esc,0,7);ctx.fill();ctx.stroke();
  ctx.fillStyle='#8a5a00';ctx.font='900 '+Math.max(9,11*p.esc)+'px sans-serif';ctx.textAlign='center';ctx.fillText('✚',p.x,p.y-10*p.esc+sobe);});
 // secundários parados no mundo: não andam com Jesus, ficam no
 // lugar deles e a câmera passa por eles (profundidade)
 [[-15,-7,'#c9a86a'],[13,-11,'#7a9a5b'],[-11,5,'#a04a6b'],[17,1,'#3a6b8a']].forEach(function(sec,si2){
  var ps=proj(sec[0],sec[1]);if(ps.y<H*0.46||ps.y>H+30||ps.x<-40||ps.x>W+40)return;
  desenharBoneco(ctx,ps.x,ps.y,62*ps.esc,{cor:sec[2],manto:'#6b4a2e',passo:si2*1.7,parado:true,frente:si2%2===0});});
 // alvo: NPC/multidão + luz
 var pa=proj(J.alvo.x,J.alvo.y);
 ctx.fillStyle='rgba(255,226,122,'+(0.25+Math.sin(J.tempo*3)*0.1)+')';
 ctx.beginPath();ctx.ellipse(pa.x,pa.y+4,44*pa.esc,13*pa.esc,0,0,7);ctx.fill();
 var m=MISSOES[J.missao];
 if(m.tipo==='ensinar'){for(var c=0;c<6;c++)desenharBoneco(ctx,pa.x+(c-2.5)*24*pa.esc,pa.y+((c%2)*8)*pa.esc,54*pa.esc,{cor:['#c9a86a','#8a6d3b','#5b7a3a','#7a3b69','#3a6b8a','#a04a3a'][c],manto:'#6b4a2e',passo:c,parado:true});}
 else desenharBoneco(ctx,pa.x,pa.y,72*pa.esc,{cor:m.cor||'#c9a86a',manto:'#6b4a2e',passo:0,parado:true,frente:true});
 if(m.npc){ctx.fillStyle='rgba(11,39,72,.85)';var rotulo=m.npc;ctx.font='800 13px sans-serif';var larg=ctx.measureText(rotulo).width+18;
  ctx.beginPath();ctx.roundRect(pa.x-larg/2,pa.y-92*pa.esc,larg,22,11);ctx.fill();
  ctx.fillStyle='#fff';ctx.textAlign='center';ctx.fillText(rotulo,pa.x,pa.y-77*pa.esc);}
 // só Jesus: 1 personagem, distante, corpo inteiro na tela (foto)
 var agora=performance.now();
 var altJesus=clamp(H*0.26,92,148); // câmera mais distante
 // flores e tufos de grama no primeiro plano (foto)
 for(var fl=0;fl<16;fl++){var flx=((W*semear(fl*17+J.missao)-camX*15)%W+W)%W,fly=H*(0.84+semear(fl*23+J.missao)*0.14);
  if(Math.abs(flx-W/2)<W*0.13)continue;
  desenharFlor(ctx,flx,fly,7+semear(fl)*5);}
 var pj=proj(J.x,J.y);
 var acaoAtual=(J.acao&&agora<J.acaoAte)?J.acao:null;
 var squash=agora<J.pousoAte?0.88:1;
 desenharBoneco(ctx,pj.x,pj.y-J.altura*38,altJesus*squash,{cor:'#fdf6e9',manto:'#c0392b',passo:J.passo,andando:J.andando,correndo:J.correr&&J.andando,pulando:J.altura>0,acao:acaoAtual,ensinando:agora<J.ensinandoAte,jesus:true});
 // vinheta suave nas bordas: profundidade sem escurecer o jogo
 var vin=ctx.createRadialGradient(W/2,H*0.55,H*0.42,W/2,H*0.55,W*0.72);
 vin.addColorStop(0,'rgba(0,0,0,0)');vin.addColorStop(1,t.noite?'rgba(4,10,24,.34)':'rgba(20,50,20,.18)');
 ctx.fillStyle=vin;ctx.fillRect(0,0,W,H);
 // mão de Deus se enrolar 10s
 if(J.enrolando>10&&!J.pausado&&!J.cutscene){
  var mx=W*0.16,my=H*0.3+Math.sin(J.tempo*2.4)*6;
  ctx.fillStyle='rgba(255,255,255,.95)';
  [[0,0,44],[-38,10,32],[38,10,34]].forEach(function(n){ctx.beginPath();ctx.ellipse(mx+n[0],my+n[1],n[2],n[2]*0.55,0,0,7);ctx.fill();});
  ctx.fillStyle='#f2c79b';ctx.strokeStyle='#d9a441';ctx.lineWidth=2;
  ctx.beginPath();ctx.roundRect(mx-8,my+8,58,24,12);ctx.fill();ctx.stroke();
  ctx.beginPath();ctx.moveTo(mx+50,my+14);ctx.lineTo(mx+82,my+20);ctx.lineTo(mx+50,my+28);ctx.closePath();ctx.fill();ctx.stroke();
 }
}
function desenharCasa(ctx,x,y,s){
 ctx.fillStyle='rgba(0,0,0,.16)';ctx.beginPath();ctx.ellipse(x+s*0.5,y+s*0.66,s*0.58,s*0.08,0,0,7);ctx.fill();
 var parede=ctx.createLinearGradient(x,y,x+s,y);parede.addColorStop(0,'#f7edd6');parede.addColorStop(1,'#e2d0ab');
 ctx.fillStyle=parede;ctx.fillRect(x,y,s,s*0.62);
 ctx.strokeStyle='rgba(160,140,105,.45)';ctx.lineWidth=2; // pedras da parede
 for(var li=1;li<4;li++){ctx.beginPath();ctx.moveTo(x,y+s*0.155*li);ctx.lineTo(x+s,y+s*0.155*li);ctx.stroke();
  for(var bj=0;bj<4;bj++){var bx2=x+s*((bj+(li%2)*0.5)/4);ctx.beginPath();ctx.moveTo(bx2,y+s*0.155*(li-1));ctx.lineTo(bx2,y+s*0.155*li);ctx.stroke();}}
 var telha=ctx.createLinearGradient(0,y-s*0.36,0,y+6);telha.addColorStop(0,'#e08a4a');telha.addColorStop(1,'#b85a28');
 ctx.fillStyle=telha;ctx.beginPath();ctx.moveTo(x-10,y+5);ctx.lineTo(x+s*0.5,y-s*0.36);ctx.lineTo(x+s+10,y+5);ctx.closePath();ctx.fill();
 ctx.fillStyle='rgba(0,0,0,.14)';ctx.beginPath();ctx.moveTo(x+s*0.5,y-s*0.36);ctx.lineTo(x+s+10,y+5);ctx.lineTo(x+s*0.5,y+5);ctx.closePath();ctx.fill();
 ctx.strokeStyle='rgba(140,70,30,.6)';
 for(var te=1;te<6;te++){ctx.beginPath();ctx.moveTo(x+s*te/6-6,y+2);ctx.lineTo(x+s*0.5+(s*te/6-s*0.5)*0.4,y-s*0.3);ctx.stroke();}
 ctx.fillStyle='#7a4a21';ctx.beginPath();ctx.moveTo(x+s*0.42,y+s*0.62);ctx.lineTo(x+s*0.42,y+s*0.34);
 ctx.quadraticCurveTo(x+s*0.505,y+s*0.24,x+s*0.59,y+s*0.34);ctx.lineTo(x+s*0.59,y+s*0.62);ctx.closePath();ctx.fill();
 ctx.strokeStyle='rgba(60,36,16,.7)';ctx.lineWidth=2;
 ctx.beginPath();ctx.moveTo(x+s*0.505,y+s*0.27);ctx.lineTo(x+s*0.505,y+s*0.62);ctx.stroke();
 ctx.fillStyle='#ffd98a';ctx.beginPath();ctx.arc(x+s*0.555,y+s*0.47,s*0.014+1.4,0,7);ctx.fill();
 ctx.fillStyle='#ffe9b0';ctx.fillRect(x+s*0.72,y+s*0.26,s*0.13,s*0.16); // janela acesa
 ctx.strokeStyle='#7a4a21';ctx.strokeRect(x+s*0.72,y+s*0.26,s*0.13,s*0.16);
 ctx.beginPath();ctx.moveTo(x+s*0.785,y+s*0.26);ctx.lineTo(x+s*0.785,y+s*0.42);ctx.stroke();
 ctx.fillStyle='#a85a2e';ctx.beginPath();ctx.moveTo(x+s*0.2,y+s*0.62);ctx.lineTo(x+s*0.24,y+s*0.52);ctx.lineTo(x+s*0.32,y+s*0.52);ctx.lineTo(x+s*0.34,y+s*0.62);ctx.closePath();ctx.fill();
 ctx.fillStyle='#3d7a34';ctx.beginPath();ctx.arc(x+s*0.27,y+s*0.5,s*0.055,0,7);ctx.fill();
 // pergola de madeira + barril ao lado da porta (foto)
 ctx.strokeStyle='#8a5a2e';ctx.lineWidth=Math.max(2,s*0.02);
 ctx.beginPath();ctx.moveTo(x+s*0.36,y+s*0.24);ctx.lineTo(x+s*0.66,y+s*0.24);
 ctx.moveTo(x+s*0.38,y+s*0.24);ctx.lineTo(x+s*0.38,y+s*0.62);
 ctx.moveTo(x+s*0.64,y+s*0.24);ctx.lineTo(x+s*0.64,y+s*0.62);ctx.stroke();
 ctx.fillStyle='#a9743f';ctx.beginPath();ctx.ellipse(x+s*0.84,y+s*0.55,s*0.07,s*0.085,0,0,7);ctx.fill();
 ctx.strokeStyle='rgba(110,72,36,.8)';ctx.lineWidth=2;
 ctx.beginPath();ctx.moveTo(x+s*0.775,y+s*0.52);ctx.lineTo(x+s*0.905,y+s*0.52);
 ctx.moveTo(x+s*0.775,y+s*0.59);ctx.lineTo(x+s*0.905,y+s*0.59);ctx.stroke();
}
function desenharArvore(ctx,x,y,s){
 ctx.fillStyle='rgba(0,0,0,.16)';ctx.beginPath();ctx.ellipse(x,y+3,s*0.42,s*0.07,0,0,7);ctx.fill();
 ctx.fillStyle='#6b4a2e';
 ctx.beginPath();ctx.moveTo(x-s*0.07,y);ctx.quadraticCurveTo(x-s*0.04,y-s*0.3,x-s*0.02,y-s*0.46);
 ctx.lineTo(x+s*0.05,y-s*0.46);ctx.quadraticCurveTo(x+s*0.06,y-s*0.28,x+s*0.09,y);ctx.closePath();ctx.fill();
 ctx.strokeStyle='#6b4a2e';ctx.lineWidth=Math.max(2,s*0.045);ctx.lineCap='round';
 ctx.beginPath();ctx.moveTo(x,y-s*0.4);ctx.quadraticCurveTo(x-s*0.2,y-s*0.55,x-s*0.3,y-s*0.62);ctx.stroke();
 ctx.beginPath();ctx.moveTo(x+s*0.02,y-s*0.42);ctx.quadraticCurveTo(x+s*0.22,y-s*0.56,x+s*0.32,y-s*0.6);ctx.stroke();
 var copas=[[0,-0.78,0.44,'#4c9440'],[-0.3,-0.6,0.32,'#57a544'],[0.3,-0.62,0.33,'#63b04a'],[-0.14,-0.92,0.3,'#6fbb4e'],[0.16,-0.9,0.28,'#57a544']];
 copas.forEach(function(c){ctx.fillStyle=c[3];ctx.beginPath();ctx.arc(x+c[0]*s,y+c[1]*s,c[2]*s,0,7);ctx.fill();});
 ctx.fillStyle='rgba(255,255,220,.28)';
 [[-0.18,-0.98,0.16],[0.08,-1.02,0.13],[-0.36,-0.7,0.11]].forEach(function(c){
  ctx.beginPath();ctx.arc(x+c[0]*s,y+c[1]*s,c[2]*s,0,7);ctx.fill();});
 ctx.fillStyle='rgba(0,0,0,.12)';
 ctx.beginPath();ctx.ellipse(x+s*0.12,y-s*0.52,s*0.34,s*0.12,0,0,7);ctx.fill();
}
function desenharPedra(ctx,x,y,s){ctx.fillStyle='#8d99a6';ctx.beginPath();ctx.moveTo(x-s,y);ctx.lineTo(x-s*0.4,y-s*0.8);ctx.lineTo(x+s*0.5,y-s*0.7);ctx.lineTo(x+s,y);ctx.closePath();ctx.fill();ctx.fillStyle='rgba(255,255,255,.25)';ctx.beginPath();ctx.moveTo(x-s*0.4,y-s*0.8);ctx.lineTo(x+s*0.5,y-s*0.7);ctx.lineTo(x,y);ctx.closePath();ctx.fill();}
function desenharFlor(ctx,x,y,s){ctx.strokeStyle='#3d7a34';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y-s);ctx.stroke();ctx.fillStyle='#fff';for(var i=0;i<5;i++){var a=i/5*Math.PI*2;ctx.beginPath();ctx.arc(x+Math.cos(a)*s*0.42,y-s+Math.sin(a)*s*0.42,s*0.34,0,7);ctx.fill();}ctx.fillStyle='#f5b921';ctx.beginPath();ctx.arc(x,y-s,s*0.3,0,7);ctx.fill();}
function desenharBarco(ctx,x,y,s){
 ctx.fillStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.ellipse(x,y+s*0.46,s*0.95,s*0.12,0,0,7);ctx.fill(); // reflexo
 var casco=ctx.createLinearGradient(0,y,0,y+s*0.36);casco.addColorStop(0,'#a9743f');casco.addColorStop(1,'#6b4a2e');
 ctx.fillStyle=casco;ctx.beginPath();ctx.moveTo(x-s,y);ctx.lineTo(x+s,y);ctx.lineTo(x+s*0.65,y+s*0.34);ctx.lineTo(x-s*0.65,y+s*0.34);ctx.closePath();ctx.fill();
 ctx.strokeStyle='rgba(60,36,16,.6)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x-s*0.88,y+s*0.14);ctx.lineTo(x+s*0.88,y+s*0.14);ctx.stroke();
 ctx.strokeStyle='#6b4a2e';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y-s*0.95);ctx.stroke();
 var vela=ctx.createLinearGradient(x,y-s*0.95,x+s*0.6,y);vela.addColorStop(0,'#fffaf0');vela.addColorStop(1,'#ecd9ae');
 ctx.fillStyle=vela;ctx.beginPath();ctx.moveTo(x,y-s*0.95);ctx.quadraticCurveTo(x+s*0.42,y-s*0.5,x+s*0.58,y-s*0.12);ctx.lineTo(x,y-s*0.12);ctx.closePath();ctx.fill();
 ctx.fillStyle='rgba(180,140,80,.35)';ctx.beginPath();ctx.moveTo(x,y-s*0.95);ctx.quadraticCurveTo(x+s*0.2,y-s*0.5,x+s*0.26,y-s*0.12);ctx.lineTo(x,y-s*0.12);ctx.closePath();ctx.fill();
}
// Boneco articulado reutilizável (matriz): mesmo boneco, parâmetros
// trocam túnica/manto/véu; movimentos são estados por passo/tempo.
// Jesus aprovado fundo branco (David, 28/12/2026): túnica branca/
// creme com dobras, manto vermelho sobre o ombro com barra dourada,
// faixa na cintura, cabelo castanho comprido, barba, sandálias.
// Física do andar: aceleração/freio suaves, pernas e braços em
// oposição, tronco inclina correndo, roupa/cabelo balançam no passo.
// Estados: andar, correr, pular/pousar, ajoelhar (orar), comer
// (sentado, mão com pão até a boca), trabalhar (carpinteiro,
// tronco curvado e martelo batendo), ensinar, parado respirando.
function desenharBoneco(ctx,x,y,alt,o){
 o=o||{};var u=alt/100;var passo=o.parado?0:(o.passo||0);
 var acao=o.acao||(o.orando?'ajoelhar':null);
 var correndo=!!o.correndo, pulando=!!o.pulando;
 var balanco=o.andando?Math.sin(passo)*(correndo?14:10)*u:Math.sin(J.tempo*1.6+(o.passo||0))*1.2*u;
 var inclina=(o.andando?(correndo?7:3):0)*u+(acao==='trabalhar'?10*u:0);
 var senta=acao==='comer'?26*u:0, ajoelha=acao==='ajoelhar'?22*u:0;
 var baixa=senta+ajoelha;
 ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(x,y+3,(acao?30:26)*u,7*u,0,0,7);ctx.fill();
 // pernas em oposição + sandálias (ajoelhado: dobradas no chão;
 // comendo: cruzadas; pulando: recolhidas)
 ctx.strokeStyle='#e8b184';ctx.lineWidth=8*u;ctx.lineCap='round';
 var amp=o.andando?(correndo?18:13)*u:0;
 var peE=Math.sin(passo)*amp,peD=-Math.sin(passo)*amp;
 if(acao==='ajoelhar'){
  ctx.beginPath();ctx.moveTo(x-8*u,y-16*u);ctx.lineTo(x-10*u,y-3*u);ctx.lineTo(x-20*u,y-2*u);ctx.stroke();
  ctx.beginPath();ctx.moveTo(x+8*u,y-16*u);ctx.lineTo(x+10*u,y-3*u);ctx.lineTo(x+20*u,y-2*u);ctx.stroke();
 }else if(acao==='comer'){
  ctx.beginPath();ctx.moveTo(x-10*u,y-14*u);ctx.lineTo(x+16*u,y-3*u);ctx.stroke();
  ctx.beginPath();ctx.moveTo(x+10*u,y-14*u);ctx.lineTo(x-16*u,y-3*u);ctx.stroke();
 }else if(pulando){
  ctx.beginPath();ctx.moveTo(x-7*u,y-30*u);ctx.lineTo(x-14*u,y-10*u);ctx.stroke();
  ctx.beginPath();ctx.moveTo(x+7*u,y-30*u);ctx.lineTo(x+12*u,y-14*u);ctx.stroke();
 }else{
  ctx.beginPath();ctx.moveTo(x-7*u,y-34*u);ctx.lineTo(x-7*u+peE,y-3*u);ctx.stroke();
  ctx.beginPath();ctx.moveTo(x+7*u,y-34*u);ctx.lineTo(x+7*u+peD,y-3*u);ctx.stroke();
 }
 ctx.fillStyle='#7a4a21';
 var sE=acao?[-20,20]:[-7+peE/u+3,7+peD/u+3];
 if(pulando)sE=[-14,12];
 ctx.beginPath();ctx.ellipse(x+sE[0]*u,y-(pulando?9:2)*u,7*u,3*u,0,0,7);ctx.fill();
 ctx.beginPath();ctx.ellipse(x+sE[1]*u,y-(pulando?13:2)*u,7*u,3*u,0,0,7);ctx.fill();
 // túnica balançando com o passo (Jesus: branca/creme com dobras)
 var topoY=y-72*u+baixa, baseY=y-24*u+baixa*0.35;
 var tecido=ctx.createLinearGradient(x-20*u,topoY,x+20*u,baseY);
 tecido.addColorStop(0,o.cor||'#fff');tecido.addColorStop(1,o.jesus?'#e8d9b8':(o.cor||'#fff'));
 ctx.fillStyle=tecido;
 ctx.beginPath();ctx.moveTo(x-17*u+inclina,topoY);ctx.lineTo(x+17*u+inclina,topoY);
 ctx.lineTo(x+22*u+balanco*0.5,baseY);ctx.lineTo(x-22*u+balanco*0.5,baseY);ctx.closePath();ctx.fill();
 ctx.fillStyle='rgba(0,0,0,.08)';ctx.beginPath();ctx.moveTo(x+inclina,topoY);ctx.lineTo(x+17*u+inclina,topoY);ctx.lineTo(x+22*u+balanco*0.5,baseY);ctx.lineTo(x+balanco*0.5,baseY);ctx.closePath();ctx.fill();
 if(o.jesus){
  ctx.strokeStyle='rgba(160,130,90,.45)';ctx.lineWidth=1.6*u;
  [-10,-4,4,10].forEach(function(dx){ctx.beginPath();ctx.moveTo(x+(dx)*u+inclina,topoY+8*u);ctx.lineTo(x+dx*1.25*u+balanco*0.5,baseY-3*u);ctx.stroke();});
  // faixa na cintura
  ctx.fillStyle='#8a5a2e';ctx.fillRect(x-16*u+inclina*0.7,y-46*u+baixa*0.8,32*u,5*u);
 }
 // manto diagonal (Jesus vermelho barra dourada, Maria azul, João verde)
 if(o.manto){ctx.fillStyle=o.manto;ctx.beginPath();ctx.moveTo(x-15*u+inclina,y-74*u+baixa);ctx.lineTo(x-2*u+inclina,y-76*u+baixa);ctx.lineTo(x+18*u+balanco*0.4,y-28*u+baixa*0.35);ctx.lineTo(x+4*u+balanco*0.4,y-25*u+baixa*0.35);ctx.closePath();ctx.fill();
  if(o.jesus){ctx.strokeStyle='#d9a441';ctx.lineWidth=2*u;ctx.beginPath();ctx.moveTo(x-2*u+inclina,y-76*u+baixa);ctx.lineTo(x+18*u+balanco*0.4,y-28*u+baixa*0.35);ctx.stroke();}}
 // madeira do trabalho (carpinteiro) na frente
 if(acao==='trabalhar'){
  ctx.fillStyle='#b97e3f';ctx.fillRect(x+8*u,y-16*u,44*u,9*u);
  ctx.fillStyle='#8a5a2e';ctx.fillRect(x+8*u,y-16*u,44*u,3*u);
  var serragem=Math.max(0,Math.sin(J.tempo*9));
  ctx.fillStyle='rgba(224,184,120,.9)';
  for(var q=0;q<4;q++){ctx.beginPath();ctx.arc(x+(30+q*5)*u,y-(18+serragem*8+q*2)*u,1.8*u,0,7);ctx.fill();}
 }
 // braços por estado
 ctx.strokeStyle=o.cor||'#fff';ctx.lineWidth=10*u;
 var maoE,maoD,cabecaY=y-86*u+baixa+(acao==='ajoelhar'?5*u:0)+(acao==='trabalhar'?8*u:0);
 if(o.ensinando){maoE=[x-34*u,y-84*u];maoD=[x+34*u,y-84*u];}
 else if(acao==='ajoelhar'){maoE=[x-3*u,cabecaY+26*u];maoD=[x+3*u,cabecaY+26*u];}
 else if(acao==='comer'){
  var sobe=(Math.sin(J.tempo*3.2)+1)/2;
  maoE=[x-22*u,y-34*u];maoD=[x+14*u-sobe*8*u,cabecaY+34*u-sobe*24*u];
 }
 else if(acao==='trabalhar'){
  var bate=Math.sin(J.tempo*9);
  maoE=[x+22*u,y-18*u];maoD=[x+34*u,y-34*u-bate*16*u];
 }
 else if(pulando){maoE=[x-28*u,y-88*u];maoD=[x+28*u,y-88*u];}
 else{var ampB=o.andando?(correndo?11:7)*u:0;
  maoE=[x-24*u-Math.sin(passo)*ampB,y-40*u+baixa];maoD=[x+24*u+Math.sin(passo)*ampB,y-40*u+baixa];}
 ctx.beginPath();ctx.moveTo(x-15*u+inclina,y-70*u+baixa);ctx.lineTo(maoE[0],maoE[1]);ctx.stroke();
 ctx.beginPath();ctx.moveTo(x+15*u+inclina,y-70*u+baixa);ctx.lineTo(maoD[0],maoD[1]);ctx.stroke();
 ctx.fillStyle='#e8b184';
 ctx.beginPath();ctx.arc(maoE[0],maoE[1],5.5*u,0,7);ctx.fill();
 ctx.beginPath();ctx.arc(maoD[0],maoD[1],5.5*u,0,7);ctx.fill();
 // pão na mão comendo / martelo trabalhando
 if(acao==='comer'){ctx.fillStyle='#e0a458';ctx.beginPath();ctx.ellipse(maoD[0]+4*u,maoD[1]-3*u,9*u,6*u,-0.4,0,7);ctx.fill();}
 if(acao==='trabalhar'){ctx.strokeStyle='#7a4a21';ctx.lineWidth=4*u;ctx.beginPath();ctx.moveTo(maoD[0],maoD[1]);ctx.lineTo(maoD[0]+12*u,maoD[1]+10*u);ctx.stroke();
  ctx.fillStyle='#8d99a6';ctx.fillRect(maoD[0]+8*u,maoD[1]+4*u,13*u,7*u);}
 // cabeça/cabelo (de costas) ou véu
 if(o.veu){ctx.fillStyle=o.manto;ctx.beginPath();ctx.moveTo(x-15*u+inclina,cabecaY-10*u);ctx.quadraticCurveTo(x+inclina,cabecaY-22*u,x+15*u+inclina,cabecaY-10*u);ctx.lineTo(x+18*u,y-52*u+baixa);ctx.quadraticCurveTo(x,y-44*u+baixa,x-18*u,y-52*u+baixa);ctx.closePath();ctx.fill();}
 else{
  ctx.fillStyle='#e8b184';ctx.beginPath();ctx.arc(x+inclina,cabecaY,13*u,0,7);ctx.fill();
  ctx.fillStyle=o.jesus?'#6b3d1e':'#4a2f18';
  var cabeloBaixo=o.jesus?y-58*u+baixa:y-66*u+baixa;
  ctx.beginPath();ctx.arc(x+inclina,cabecaY-4*u,14*u,Math.PI,0);
  ctx.lineTo(x+14*u+inclina+balanco*0.3,cabeloBaixo);ctx.quadraticCurveTo(x+inclina,cabeloBaixo+7*u,x-14*u+inclina+balanco*0.3,cabeloBaixo);ctx.closePath();ctx.fill();
  if(o.jesus){ctx.strokeStyle='rgba(43,29,18,.5)';ctx.lineWidth=1.5*u;
   [-8,0,8].forEach(function(dx){ctx.beginPath();ctx.moveTo(x+dx*u+inclina,cabecaY-15*u);ctx.quadraticCurveTo(x+dx*1.2*u+inclina+balanco*0.3,cabecaY+4*u,x+dx*u+inclina+balanco*0.3,cabeloBaixo-2*u);ctx.stroke();});}
  if(o.frente){ctx.fillStyle='#6b3d1e';ctx.beginPath();ctx.ellipse(x+inclina,cabecaY+12*u,9*u,11*u,0,0,Math.PI);ctx.fill();
   ctx.fillStyle='#2b1d12';ctx.beginPath();ctx.arc(x-5*u+inclina,cabecaY-1*u,1.7*u,0,7);ctx.arc(x+5*u+inclina,cabecaY-1*u,1.7*u,0,7);ctx.fill();}
 }
}
// ----- loop / movimento (sinais do modelo construído) -----
function quadro(t,minhaSessao){
 if(!J||!J.rodando||minhaSessao!==sessaoJesus)return;
 var dt=Math.min(0.05,J.ultimoQuadro?(t-J.ultimoQuadro)/1000:0.016);J.ultimoQuadro=t;
 if(!J.pausado&&!J.cutscene&&window.innerWidth>=window.innerHeight){
  J.tempo+=dt;J.tempoMissao+=dt;
  if(Math.floor(J.tempoMissao)!==J.ultimoSegundo){J.ultimoSegundo=Math.floor(J.tempoMissao);atualizarHud();}
  var jx=J.joy.x,jy=J.joy.y;
  if(J.acao&&performance.now()>=J.acaoAte){J.acao=null;J.orandoAte=0;}
  if(J.acao){jx=0;jy=0;} // ajoelhar/comer/trabalhar: corpo parado na ação
  var vel=J.correr?8.6:5.2;
  // física do andar: acelera e freia suave, nunca desliza nem trava seco
  var suav=Math.min(1,dt*(J.correr?7:9));
  J.velX+=(jx*vel-J.velX)*suav;
  J.velY+=(jy*vel*0.72-J.velY)*suav;
  if(Math.abs(J.velX)<0.05&&!jx)J.velX=0;
  if(Math.abs(J.velY)<0.05&&!jy)J.velY=0;
  J.andando=Math.hypot(J.velX,J.velY)>0.35;
  if(J.andando){
   J.x=clamp(J.x+J.velX*dt,-34,34);J.y=clamp(J.y+J.velY*dt,-22,22);
   J.passo+=dt*Math.hypot(J.velX,J.velY)*(J.correr?1.55:1.75);
   J.dir=J.velX<-0.3?-1:(J.velX>0.3?1:J.dir);J.enrolando=0;
  }else if(!J.acao)J.enrolando+=dt;
  if(J.altura>0||J.vy>0){J.altura+=J.vy*dt;J.vy-=7.5*dt;
   if(J.altura<=0){J.altura=0;J.vy=0;J.pousoAte=performance.now()+160;}}
  J.seguidores.forEach(function(s){
   var tx=J.x+s.dx,ty=J.y+s.dy,d=Math.hypot(tx-s.x,ty-s.y);
   if(d>0.25){var v=Math.min(d,vel*0.94*dt);s.x+=(tx-s.x)/d*v;s.y+=(ty-s.y)/d*v;s.passo+=dt*(J.correr?12:8.5);}
  });
  var mudou=false;
  J.itens.forEach(function(item){if(!item.pego&&Math.hypot(J.x-item.x,J.y-item.y)<2.1){item.pego=true;J.coletados++;mudou=true;aviso('Pegou: '+(MISSOES[J.missao].itemNome||'item'));}});
  J.moedasRegiao.forEach(function(moeda){if(!moeda.pega&&Math.hypot(J.x-moeda.x,J.y-moeda.y)<2){moeda.pega=true;J.moedas+=5;mudou=true;aviso('+5 moedas');}});
  var pode=podeEnsinar();if(mudou||J.andando||pode!==J.podiaEnsinar){J.podiaEnsinar=pode;atualizarHud();}
  salvarSnapshot(false);
 }
 try{desenhar();}catch(e){if(window.console)console.error('Ministério leve:',e);}
 requestAnimationFrame(function(tt){quadro(tt,minhaSessao);});
}
// Fala da foto (David, 28/12/2026): balao pequeno aparece 15s
// e some, sem botao de escrever.
function mostrarChat(quem,texto){
 if(!J||!J.els||!J.els.chatBalao)return;
 J.els.chatBalao.innerHTML='<b></b> <span></span>';
 J.els.chatBalao.querySelector('b').textContent=quem+':';
 J.els.chatBalao.querySelector('span').textContent=texto;
 J.els.chatBalao.style.display='block';
 clearTimeout(J.chatTimer);
 J.chatTimer=setTimeout(function(){if(J&&J.els)J.els.chatBalao.style.display='none';},15000);
}
function aviso(texto){
 var a=J.els.aviso;a.textContent=texto;a.style.display='block';
 clearTimeout(J.avisoTimer);J.avisoTimer=setTimeout(function(){a.style.display='none';},1600);
}
// ----- montar / abrir / fechar -----
function montarOverlay(){
 var antigo=document.getElementById('jogo-jesus-tela');if(antigo)antigo.remove();
 injetarCss();
 var tela=el('div','jj-tela');tela.id='jogo-jesus-tela';
 var canvas=el('canvas','jj-canvas');canvas.id='jj-canvas';tela.appendChild(canvas);
 var card=el('div','jj-card');
 var livro=el('span','jj-card-livro');livro.innerHTML=ICO_LIVRO_ABERTO;card.appendChild(livro);
 var textos=el('div','jj-card-textos');
 var titulo=el('h2');textos.appendChild(titulo);
 var objetivo=el('div','jj-card-obj');objetivo.innerHTML=ICO_PINO;
 var objetivoTexto=el('span');objetivo.appendChild(objetivoTexto);textos.appendChild(objetivo);
 card.appendChild(textos);
 tela.appendChild(card);
 var pause=el('button','jj-pause');pause.type='button';pause.id='jj-pause';
 pause.setAttribute('aria-label','Pausar');pause.title='Pausar';
 pause.innerHTML='<i></i><i></i>';tela.appendChild(pause);
 var logo=el('div','jj-logo');logo.innerHTML=ICO_POMBA+'<b>Ministério de Jesus</b><small>REDE CRISTÃ</small>';tela.appendChild(logo);
 var dir=el('div','jj-topo-dir');
 var pilulaRelogio=el('span','jj-pilula relogio');pilulaRelogio.innerHTML=ICO_RELOGIO;
 var relogio=el('span','', '0:00');pilulaRelogio.appendChild(relogio);dir.appendChild(pilulaRelogio);
 var pilulaMoedas=el('span','jj-pilula');
 var moedaIco=el('span','jj-moeda-ico','✚');pilulaMoedas.appendChild(moedaIco);
 var moedas=el('span');pilulaMoedas.appendChild(moedas);dir.appendChild(pilulaMoedas);
 var pilulaLouvor=el('span','jj-pilula branca');
 var mic=el('button');mic.type='button';mic.id='jj-mic';mic.innerHTML=ICO_MIC;
 mic.setAttribute('aria-label','Narrador: ligar ou desligar');pilulaLouvor.appendChild(mic);
 var louvor=el('button');louvor.type='button';louvor.id='jj-louvor';
 louvor.textContent='Louvor';louvor.setAttribute('aria-label','Louvor: pausar ou retomar');
 pilulaLouvor.appendChild(louvor);dir.appendChild(pilulaLouvor);tela.appendChild(dir);
 var chat=el('div','jj-chat');
 var chatBalao=el('div','jj-chat-balao');chat.appendChild(chatBalao);
 tela.appendChild(chat);
 var joy=el('div','jj-joy');joy.id='jj-joy';var knob=el('div','jj-knob');joy.appendChild(knob);tela.appendChild(joy);
 var botoes=el('div','jj-botoes');
 botoes.innerHTML='<button type="button" class="jj-btn" id="jj-correr" aria-label="Correr">'+ICO_CORRER+'<span>Correr</span></button>'
  +'<button type="button" class="jj-btn" id="jj-orar" aria-label="Orar">'+ICO_ORAR+'<span>Orar</span></button>'
  +'<button type="button" class="jj-btn" id="jj-pular" aria-label="Pular">'+ICO_PULAR+'<span>Pular</span></button>'
  +'<button type="button" class="jj-btn" id="jj-ensinar" aria-label="Ensinar">'+ICO_ENSINAR+'<span>Ensinar</span></button>';
 tela.appendChild(botoes);
 var avisoEl=el('div','jj-aviso');tela.appendChild(avisoEl);
 var virar=el('div','jj-virar');
 virar.innerHTML='<div><button type="button">Toque para voltar deitado</button><p>Ministério de Jesus joga com o celular de lado.</p></div>';
 tela.appendChild(virar);
 var painel=el('div','jj-painel');painel.id='jj-painel';tela.appendChild(painel);
 document.body.appendChild(tela);
 return{tela:tela,canvas:canvas,titulo:titulo,objetivo:objetivoTexto,moedas:moedas,relogio:relogio,pause:pause,louvor:louvor,mic:mic,chatBalao:chatBalao,joy:joy,knob:knob,
  correr:botoes.querySelector('#jj-correr'),orar:botoes.querySelector('#jj-orar'),
  pular:botoes.querySelector('#jj-pular'),ensinar:botoes.querySelector('#jj-ensinar'),
  botoes:[botoes.querySelector('#jj-correr'),botoes.querySelector('#jj-orar'),botoes.querySelector('#jj-pular'),botoes.querySelector('#jj-ensinar')],
  aviso:avisoEl,virar:virar,painel:painel};
}
function ligarControles(){
 var els=J.els;
 els.pause.onclick=function(){abrirPause();};
 els.louvor.onclick=function(){try{if(window.RC_MIDIA)window.RC_MIDIA.alternarPausa();}catch(e){}};
 els.mic.onclick=function(){try{localStorage.setItem('rc_narrador_jogos',narradorLigado()?'0':'1');}catch(e){}if(!narradorLigado())pararVoz();aviso('Narrador '+(narradorLigado()?'ligado':'desligado'));};
 els.ensinar.onclick=function(){concluirMissao();};
 els.orar.onclick=function(){orar();};
 els.pular.addEventListener('pointerdown',function(e){e.preventDefault();pular();});
 function segurar(btn,fn){
  function ligar(e){e.preventDefault();try{btn.setPointerCapture(e.pointerId);}catch(err){}btn.classList.add('ativo');fn(true);}
  function desligar(e){if(e)e.preventDefault();btn.classList.remove('ativo');fn(false);}
  btn.addEventListener('pointerdown',ligar);btn.addEventListener('pointerup',desligar);
  btn.addEventListener('pointercancel',desligar);btn.addEventListener('lostpointercapture',desligar);
 }
 segurar(els.correr,function(v){if(J)J.correr=v;});
 // joystick padrão da matriz: analógico, zona morta, nunca preso
 var joyCentro=null;
 function moverJoy(e){
  if(!joyCentro){var r=els.joy.getBoundingClientRect();joyCentro={cx:r.left+r.width/2,cy:r.top+r.height/2,raio:r.width/2};}
  var dx=(e.clientX-joyCentro.cx)/joyCentro.raio,dy=(e.clientY-joyCentro.cy)/joyCentro.raio;
  var d=Math.hypot(dx,dy);if(d>1){dx/=d;dy/=d;d=1;}
  var suave=d<0.12?0:(d-0.12)/0.88;
  J.joy.x=d?dx/d*suave:0;J.joy.y=d?dy/d*suave:0;
  els.knob.style.transform='translate(calc(-50% + '+(dx*34)+'px),calc(-50% + '+(dy*34)+'px))';
 }
 els.joy.addEventListener('pointerdown',function(e){e.preventDefault();if(J.joy.id!==null)return;joyCentro=null;try{els.joy.setPointerCapture(e.pointerId);}catch(err){}J.joy.id=e.pointerId;moverJoy(e);});
 els.joy.addEventListener('pointermove',function(e){if(J&&J.joy.id===e.pointerId)moverJoy(e);});
 function soltarJoy(e){if(J&&J.joy.id===e.pointerId){joyCentro=null;soltarControles();}}
 els.joy.addEventListener('pointerup',soltarJoy);
 els.joy.addEventListener('pointercancel',soltarJoy);
 els.joy.addEventListener('lostpointercapture',soltarJoy);
 window.addEventListener('pointerup',soltarJoy);
 window.addEventListener('pointercancel',soltarJoy);
 window.addEventListener('blur',soltarControles);
 window.addEventListener('resize',redimensionar);
 window.addEventListener('orientationchange',redimensionar);
 document.addEventListener('visibilitychange',aoVisibilidade);
 window.addEventListener('pagehide',aoSairPagina);
 document.addEventListener('keydown',teclaBaixo);
 document.addEventListener('keyup',teclaCima);
 els.virar.onclick=function(){tentarDeitado();};
}
function aoVisibilidade(){if(document.hidden){salvarSnapshot(true);soltarControles();}else redimensionar();}
function aoSairPagina(){salvarSnapshot(true);}
function teclaBaixo(e){
 if(!J)return;var k=e.key.toLowerCase();
 if(k==='arrowright'||k==='d')J.joy.x=1;else if(k==='arrowleft'||k==='a')J.joy.x=-1;
 else if(k==='arrowdown'||k==='s')J.joy.y=1;else if(k==='arrowup'||k==='w')J.joy.y=-1;
 else if(k==='shift')J.correr=true;
 else if(k===' '){e.preventDefault();pular();}
 else if(k==='o')orar();else if(k==='c')comer();else if(k==='t')trabalhar();
 else if(k==='escape'||k==='p'){if(J.pausado){J.pausado=false;esconderPainel();}else abrirPause();}
}
function teclaCima(e){
 if(!J)return;var k=e.key.toLowerCase();
 if(['arrowright','d','arrowleft','a'].indexOf(k)>=0)J.joy.x=0;
 if(['arrowdown','s','arrowup','w'].indexOf(k)>=0)J.joy.y=0;
 if(k==='shift')J.correr=false;
}
function abrirJogoJesus(missaoInicial,estadoRestaurar){
 if(J)fecharJogoJesus(false,{manterSnapshot:true});
 var minhaSessao=++sessaoJesus;
 missaoInicial=clamp(Math.round(Number(missaoInicial)||0),0,MISSOES.length-1);
 var p=progressoJesus();
 J={missao:missaoInicial,x:0,y:0,passo:0,dir:1,altura:0,vy:0,andando:false,
    pontos:pontosNormalizados(p),moedas:p.moedas||0,coletados:0,itens:[],moedasRegiao:[],
    seguidores:[],alvo:{x:16,y:6},tema:temaMissao(MISSOES[missaoInicial]),
    joy:{x:0,y:0,id:null},correr:false,pausado:false,cutscene:false,rodando:true,
    tempo:0,tempoMissao:0,enrolando:0,ultimoQuadro:0,ultimoSnapshot:0,orandoAte:0,ensinandoAte:0,acao:null,acaoAte:0,velX:0,velY:0,pousoAte:0};
 J.els=montarOverlay();J.ctx=J.els.canvas.getContext('2d');
 prepararRegiao(missaoInicial);
 if(estadoRestaurar&&typeof estadoRestaurar==='object'){
  if(isFinite(estadoRestaurar.x))J.x=clamp(estadoRestaurar.x,-34,34);
  if(isFinite(estadoRestaurar.y))J.y=clamp(estadoRestaurar.y,-22,22);
  if(isFinite(estadoRestaurar.pontos))J.pontos=Math.max(0,estadoRestaurar.pontos);
  if(isFinite(estadoRestaurar.moedas))J.moedas=Math.max(0,estadoRestaurar.moedas);
  if(Array.isArray(estadoRestaurar.itensPegos))J.itens.forEach(function(item,i){item.pego=!!estadoRestaurar.itensPegos[i];});
  J.coletados=J.itens.filter(function(i){return i.pego;}).length;
  J.seguidores.forEach(function(s){s.x=J.x+s.dx;s.y=J.y+s.dy;});
  atualizarHud();
 }
 ligarControles();redimensionar();tentarDeitado();
 setTimeout(redimensionar,150);setTimeout(redimensionar,600);
 falar(MISSOES[J.missao].titulo+'. '+MISSOES[J.missao].objetivo,'Narrador');
 requestAnimationFrame(function(t){quadro(t,minhaSessao);});
}
function fecharJogoJesus(salvar,opcoes){
 if(!J)return;
 if(salvar)salvarJogo();
 J.rodando=false;sessaoJesus++;pararVoz();soltarControles();
 if(!(opcoes&&opcoes.manterSnapshot))limparSnapshot();
 window.removeEventListener('resize',redimensionar);
 window.removeEventListener('orientationchange',redimensionar);
 window.removeEventListener('blur',soltarControles);
 document.removeEventListener('visibilitychange',aoVisibilidade);
 window.removeEventListener('pagehide',aoSairPagina);
 document.removeEventListener('keydown',teclaBaixo);
 document.removeEventListener('keyup',teclaCima);
 try{if(document.fullscreenElement)document.exitFullscreen();}catch(e){}
 try{if(screen.orientation&&screen.orientation.unlock)screen.orientation.unlock();}catch(e){}
 if(J.els&&J.els.tela)J.els.tela.remove();
 J=null;renderizarCardJesus();
 // Sair pelo Menu Cristao volta pra biblioteca (padrao da matriz),
 // nao fica preso na intro debaixo da tela gamer.
 if(salvar&&typeof window.fecharTelaJogo==='function'){
  try{window.fecharTelaJogo(true);}catch(e){}
 }
}
window.JOGO_JESUS_DADOS={missoes:MISSOES,sermoes:SERMOES,abrirJogoJesus:abrirJogoJesus,
 fecharJogoJesus:fecharJogoJesus,estado:function(){return J;},
 migrarProgresso:migrarProgressoJesus,pontosNormalizados:pontosNormalizados,
 valorCategoria:VALOR_CATEGORIA,pararVoz:pararVoz,
 snapshot:{salvar:salvarSnapshot,limpar:limparSnapshot,chave:CHAVE_EM_ANDAMENTO}};
window.abrirJogoJesus=abrirJogoJesus;
window.renderizarCardJesus=renderizarCardJesus;
window.renderizarAvisosCriador=renderizarAvisosCriador;
renderizarCardJesus();
try{var caixaGiro=document.getElementById('jogos-conteudo');
 if(caixaGiro&&caixaGiro.querySelector('.jogo-tile')&&typeof montarJogosGirando==='function')montarJogosGirando(caixaGiro);}catch(e){}
})();
