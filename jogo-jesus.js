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
// Diferenca de angulo no caminho curto (-pi..pi): base do 360.
function difAngulo(a,b){var d=(a-b)%(Math.PI*2);if(d>Math.PI)d-=Math.PI*2;if(d<-Math.PI)d+=Math.PI*2;return d;}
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
 var arte=el('div','jogo-cena');arte.setAttribute('aria-hidden','true');
 var arteSvg=el('span','capa-jogo-arte');
 var imgCapa=(window.CAPAS_JOGOS_IMG||{}).jesus;
 if(imgCapa){var im=document.createElement('img');im.className='capa-jogo-img';im.src=imgCapa;im.alt='';im.loading='lazy';im.decoding='async';im.draggable=false;arteSvg.appendChild(im);}
 var entrar=el('button','jogo-entrar');entrar.type='button';
 entrar.innerHTML='<span class="play-tri" aria-hidden="true"></span>'+rotulo;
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
'.jj-canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none}',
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
'#jj-ensinar span{font-size:11px;letter-spacing:0;white-space:nowrap}',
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
'.jj-menu-item svg{width:20px;height:20px;flex:none;fill:none;stroke:#f2d67e;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}',
'.jj-menu-item.dourado svg{stroke:#10283f}',
'.jj-menu-item.sair{color:#ffb4ab}.jj-menu-item.sair svg{stroke:#ffb4ab}',
'.jj-aviso-texto{width:100%;box-sizing:border-box;border-radius:12px;border:1px solid rgba(217,164,65,.55);background:rgba(255,255,255,.08);color:#fff;font:inherit;padding:12px;margin:8px 0;resize:vertical}',
'.jj-aviso{position:absolute;left:50%;top:16%;transform:translateX(-50%);z-index:6;background:rgba(11,39,72,.88);border:2px solid #d9a441;color:#fff;font-weight:900;border-radius:999px;padding:8px 18px;display:none;white-space:nowrap}'
].join('\n');
function injetarCss(){if(document.getElementById('jj-css'))return;var s=document.createElement('style');s.id='jj-css';s.textContent=CSS_JJ;document.head.appendChild(s);}
var ICO_LIVRO='<svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5z" fill="#5b3a1e"/><path d="M7 5h10v14H7z" fill="#7a4a21"/><path d="M12 7v7M9 9.5h6" stroke="#f5c542" stroke-width="1.8" stroke-linecap="round"/></svg>';
var ICO_PINO='<svg width="15" height="19" viewBox="0 0 24 30" aria-hidden="true"><path d="M12 29S2 18.5 2 10a10 10 0 1 1 20 0c0 8.5-10 19-10 19z" fill="#f5b921"/><circle cx="12" cy="10" r="4" fill="#0b2748"/></svg>';
var ICO_CORRER='<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="15" cy="4" r="1.8" fill="#fff" stroke="none"/><path d="M13 7l-3 3 2 3-2 6M10 10l-4 2M12 13l4 2 1 5M10 19l-4 1"/></svg>';
var ICO_ORAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5c.9 1.8 1.5 3.8 1.5 6v6.2L12 16l-1.5-1.3V8.5c0-2.2.6-4.2 1.5-6z" fill="#f6cf9f"/><path d="M8.2 8.8C6.4 11 6 14 7.2 16.6L12 20l4.8-3.4c1.2-2.6.8-5.6-1-7.8l-2.3 4.4H10.5z" fill="#eebd8d"/><path d="M5.5 18.5l3.2 2M18.5 18.5l-3.2 2" stroke="#45a8ef" stroke-width="2.6" stroke-linecap="round"/></svg>';
var ICO_PULAR='<svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 8h-4.5v9h-5v-9H5z" fill="#fff"/></svg>';
var ICO_ENSINAR='<svg width="42" height="34" viewBox="0 0 48 38" aria-hidden="true"><path d="M24 8C19 4.5 11 3.5 4 5v27c7-1.5 15-.5 20 3 5-3.5 13-4.5 20-3V5c-7-1.5-15-.5-20 3z" fill="#fff"/><path d="M24 8v27" stroke="#b9d6ee" stroke-width="2.4"/></svg>';
var ICO_COMER='<svg width="30" height="24" viewBox="0 0 36 28" aria-hidden="true"><ellipse cx="18" cy="16" rx="15" ry="9" fill="#e0a458"/><path d="M9 12c2 2 4 2 6 0M17 10c2 2 4 2 6 0" stroke="#b97e3f" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>';
var ICO_TRABALHAR='<svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true"><path d="M13 3l8 8-3 3-8-8z" fill="#c9d4de"/><path d="M11 9L3 21l2.5 1L13 12z" fill="#b97e3f"/></svg>';
var ICO_FALAR='<svg width="30" height="26" viewBox="0 0 36 30" aria-hidden="true"><path d="M6 3h24a4 4 0 0 1 4 4v13a4 4 0 0 1-4 4H16l-8 6v-6H6a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4z" fill="#fff"/><circle cx="11" cy="13.5" r="2.4" fill="#0b5aa6"/><circle cx="18" cy="13.5" r="2.4" fill="#0b5aa6"/><circle cx="25" cy="13.5" r="2.4" fill="#0b5aa6"/></svg>';
var ICO_CURAR='<svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c1.2 2.4 1.2 4.8 0 7.2C10.8 7.8 10.8 5.4 12 3z" fill="#ffe27a"/><path d="M5 21c-1-5 1-9 5-11l2 2 2-2c4 2 6 6 5 11-2.4-1.6-4.7-2.4-7-2.4S7.4 19.4 5 21z" fill="#f6cf9f"/><path d="M12 12v6M9.5 15h5" stroke="#c0392b" stroke-width="2" stroke-linecap="round"/></svg>';
var ICO_PEGAR='<svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 21v-8.5A2.5 2.5 0 0 1 13 12V6.5a1.8 1.8 0 0 1 3.6 0V12a2.5 2.5 0 0 1 2.4 3.4c-.6 3.4-2.8 5.6-6.4 5.6H8z" fill="#f6cf9f"/><path d="M8 21H5.5v-7H8z" fill="#45a8ef"/></svg>';
var ICO_MOEDA='<svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="#f5b921" stroke="#b97e10" stroke-width="2"/><path d="M12 7v10M8.5 10h7" stroke="#8a5a00" stroke-width="2.2" stroke-linecap="round"/></svg>';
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
 // Campo verde limpo (David, 28/12/2026): sem missoes, sem
 // arvore, nada entra — personagem so, pra testar controle,
 // visao do jogador (3D visto de tras) e fisica.
 J.missao=indice;J.tema=temaMissao(MISSOES[indice]);
 J.x=0;J.y=0;J.passo=0;J.dir=1;J.altura=0;J.vy=0;J.orandoAte=0;J.ensinandoAte=0;J.acao=null;J.acaoAte=0;J.velX=0;J.velY=0;J.pousoAte=0;
 // 360 digitalizado (David, 28/12/2026): Jesus tem angulo proprio
 // no mundo (jesusAngulo) e a camera gira em volta dele
 // (camAngulo 0 = atras dele, olhando pro norte/-y; camAltura =
 // inclinacao do olhar). Arrastar o dedo gira 360; joystick anda
 // em relacao a camera; mapa livre, sem parede nem limite.
 J.jesusAngulo=-Math.PI/2;J.camAngulo=0;J.camAltura=0.42;
 J.camVel=0;J.arrasto=null;J.camZoom=1;J.dedos={};J.pinca=null;
 J.coletados=0;J.itemEntregue=false;J.enrolando=0;J.tempoMissao=0;
 J.alvo={x:0,y:-30};J.itens=[];J.moedasRegiao=[];J.seguidores=[];
 // Botao Acao contextual (David, 28/12/2026): no campo limpo
 // nao ha situacao nenhuma (nada entra), entao o botao fica
 // "Acao" e ensina. Quando o mapa/missao entrar, cada lugar
 // registra sua situacao em J.situacoes e o mesmo botao vira
 // a acao necessaria ali (Comer na mesa, Trabalhar na bancada,
 // Falar/Curar/Pegar perto de quem precisa...).
 J.situacoes=[];J.mapaMissao=false;J.botaoAcaoAtual=null;
 atualizarHud();atualizarBotaoAcao();
}
function pertoAlvo(){return Math.hypot(J.x-J.alvo.x,J.y-J.alvo.y)<3.4;}
function podeEnsinar(){
 var m=MISSOES[J.missao];
 if(m.itens&&J.coletados<m.itens)return false;
 return pertoAlvo();
}
function atualizarHud(){
 if(!J||!J.els)return;
 if(J.els.moedas)J.els.moedas.textContent=String(J.moedas);
}
var ICONES_MENU={
 continuar:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>',
 regras:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19a2 2 0 0 1 2-2h13"/></svg>',
 louvor:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V6l10-2v11"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="15" r="2.5"/></svg>',
 salvar:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><path d="M17 21v-8H7v8M7 3v5h8"/></svg>',
 avise:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.5 2.9.7a2 2 0 0 1 1.6 2z"/></svg>',
 sair:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg>',
 voltar:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>'};
// ----- painel / Menu Cristão -----
function mostrarPainel(html,botoes,classe){
 var p=J.els.painel;p.innerHTML='';var caixa=el('div','jj-caixa'+(classe?' '+classe:''));caixa.innerHTML=html;
 (botoes||[]).forEach(function(b){var btn=el('button','jj-menu-item'+(b.classe?' '+b.classe:''));btn.type='button';btn.innerHTML=ICONES_MENU[b.icone]||'';btn.appendChild(el('span','',b.texto));btn.onclick=b.fn;caixa.appendChild(btn);});
 p.appendChild(caixa);p.style.display='flex';
}
function esconderPainel(){J.els.painel.style.display='none';J.els.painel.innerHTML='';}
function soltarControles(){
 if(!J)return;J.joy.x=0;J.joy.y=0;J.joy.id=null;J.correr=false;J.velX=0;J.velY=0;
 if(J.els&&J.els.knob)J.els.knob.style.transform='translate(-50%,-50%)';
 if(J.els)J.els.botoes.forEach(function(b){b.classList.remove('ativo');});
}
// Solta tambem o arrasto da camera 360 (pause/sair/esconder):
// soltar so o joystick nunca mata o dedo que gira a camera.
function soltarTudo(){soltarControles();if(J){J.arrasto=null;J.camVel=0;J.dedos={};J.pinca=null;}}
function abrirPause(){
 if(!J||J.cutscene)return;
 J.pausado=true;soltarTudo();pararVoz();atualizarHud();
 // Menu carrega o original da matriz (David, 28/12/2026):
 // Continuar, Regras, Salvar, Avise o criador, Sair.
 // Comer/Trabalhar nao ficam no menu; Louvor/audio removidos
 // da tela do Jesus (David, 28/12/2026).
 mostrarPainel('<h3>Menu Cristão</h3><p class="jj-ref">Ministério de Jesus</p><p>Campo verde limpo · só o personagem</p>',[
  {texto:'Continuar',icone:'continuar',classe:'dourado',fn:function(){J.pausado=false;esconderPainel();atualizarHud();}},
  {texto:'Regras',icone:'regras',fn:function(){mostrarPainel('<h3>Regras</h3><p>Mapa livre: arraste o dedo na tela e a câmera gira 360° em volta do Jesus — costas, lado e frente. O joystick anda em relação à câmera: pra cima ele vai pra onde a câmera olha.</p><p>Correr acelera, Pular salta e Orar faz Jesus ajoelhar. O botão Ação é múltiplo: ele vira a ação necessária na situação — Comer, Trabalhar, Ensinar, Falar, Curar, Pegar — e sem situação perto, Ação ensina de braços abertos.</p>',[{texto:'Voltar',icone:'voltar',classe:'dourado',fn:abrirPause}]);}},
  {texto:'Salvar',icone:'salvar',fn:function(){salvarJogo();salvarSnapshot(true);abrirPause();aviso('Progresso salvo.');}},
  {texto:'Avise o criador',icone:'avise',fn:abrirAvisoJesus},
  {texto:'Sair',icone:'sair',classe:'sair',fn:function(){fecharJogoJesus(true);}}
 ]);
}
function abrirAvisoJesus(){
 var m=MISSOES[J.missao];
 mostrarPainel('<h3>Avise o criador</h3><p class="jj-ref">Ministério de Jesus</p><p>Encontrou um problema? Escreva aqui que o criador recebe.</p>',[]);
 var caixa=J.els.painel.querySelector('.jj-caixa');
 var texto=document.createElement('textarea');texto.className='jj-aviso-texto';texto.rows=4;texto.placeholder='Digite o problema aqui...';caixa.appendChild(texto);
 var enviar=el('button','jj-menu-item dourado');enviar.type='button';enviar.innerHTML=ICONES_MENU.avise;enviar.appendChild(el('span','','Enviar aviso'));
 enviar.onclick=function(){
  var msg=texto.value.trim();if(!msg){texto.focus();return;}
  enviar.disabled=true;
  var registro={fase:'Ministério de Jesus — campo verde limpo',referencia:m.ref,mensagem:msg,usuario:'',criado_em:new Date().toISOString()};
  try{var c=(typeof contaAtual==='function')?contaAtual():null;if(c)registro.usuario=c.usuario||c.nome||'';}catch(e){}
  try{var fila=JSON.parse(localStorage.getItem('rc_avisos_criador')||'[]');fila.push(registro);localStorage.setItem('rc_avisos_criador',JSON.stringify(fila));}catch(e){}
  var feito=function(ok){mostrarPainel('<h3>'+(ok?'Aviso enviado':'Aviso guardado')+'</h3><p>'+(ok?'Obrigado! O criador vai ver.':'Sem conexão agora: ficou guardado neste aparelho.')+'</p>',[{texto:'Continuar',icone:'continuar',classe:'dourado',fn:abrirPause}]);};
  try{
   var cliente=(typeof sb!=='undefined')?sb:null;
   var conta=(typeof contaAtual==='function')?contaAtual():null;
   if(cliente&&conta&&conta.id){cliente.from('avisos_criador').insert({usuario_id:conta.id,fase:registro.fase,referencia:registro.referencia,mensagem:msg}).then(function(r){feito(!r.error);},function(){feito(false);});}
   else feito(false);
  }catch(e){feito(false);}
 };
 caixa.appendChild(enviar);
 var voltar=el('button','jj-menu-item');voltar.type='button';voltar.innerHTML=ICONES_MENU.voltar;voltar.appendChild(el('span','','Voltar'));voltar.onclick=abrirPause;caixa.appendChild(voltar);
 try{texto.focus();}catch(e){}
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
 try{localStorage.setItem(CHAVE_EM_ANDAMENTO,JSON.stringify({jogo:'jesus',fase:J.missao,estado:{missao:J.missao,x:J.x,y:J.y,camAngulo:J.camAngulo,camAltura:J.camAltura,camZoom:J.camZoom,jesusAngulo:J.jesusAngulo,pontos:J.pontos,moedas:J.moedas,coletados:J.coletados,itensPegos:J.itens.map(function(i){return i.pego;})},salvoEm:agora}));}catch(e){}
 // Marcador do jogo aberto e JSON do index (id/em/dono/sala):
 // gravar texto puro aqui apagava o marcador e a volta ao app
 // nao sabia que o Jesus estava aberto (entrar na mao, David
 // 28/12/2026). Renova pelo caminho certo do index.
 try{if(typeof marcarJogoAberto==='function')marcarJogoAberto('jesus');}catch(e){}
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
function ensinar(){
 if(!J||J.pausado||J.cutscene||J.altura>0)return;
 J.acao='ensinar';J.acaoAte=performance.now()+2800;J.enrolando=0;
 falar('Vinde a mim, todos os que estais cansados, e eu vos aliviarei.','Jesus');
}
function trabalhar(){
 if(!J||J.pausado||J.cutscene||J.altura>0)return;
 J.acao='trabalhar';J.acaoAte=performance.now()+3200;J.enrolando=0;
 aviso('Jesus trabalha de carpinteiro');
}
// ----- Botao Acao: multiplas coisas, a necessaria na situacao
// (David, 28/12/2026: "ele vai ser multiplas coisas porque
// funciona com a acao necessaria") -----
// Um botao so, grande principal, no mesmo lugar/tamanho de
// sempre. O que muda e o rotulo, o icone desenhado e o que ele
// faz, conforme a situacao mais perto do Jesus:
//   mesa/pao -> Comer | bancada/madeira -> Trabalhar
//   multidao -> Ensinar | pessoa -> Falar | doente -> Curar
//   item no chao -> Pegar | entrega -> Entregar
//   missao com botao proprio (ex.: Mostrar a moeda) -> ele
// Sem situacao perto (campo verde limpo): fica "Acao" e
// Jesus ensina de bracos abertos. Comer/Trabalhar nao voltam
// pro menu nem viram botao fixo no HUD: aparecem so aqui,
// quando a situacao pede (oportunos, regra da matriz).
var ACOES_SITUACAO={
 ensinar:{rotulo:'Ensinar',icone:ICO_ENSINAR},
 comer:{rotulo:'Comer',icone:ICO_COMER},
 trabalhar:{rotulo:'Trabalhar',icone:ICO_TRABALHAR},
 falar:{rotulo:'Falar',icone:ICO_FALAR},
 curar:{rotulo:'Curar',icone:ICO_CURAR},
 pegar:{rotulo:'Pegar',icone:ICO_PEGAR},
 entregar:{rotulo:'Entregar',icone:ICO_PEGAR},
 moeda:{rotulo:'Moeda',icone:ICO_MOEDA}
};
function acaoNecessaria(){
 if(!J)return{acao:'ensinar',rotulo:'Ação',icone:ICO_ENSINAR};
 var melhor=null,menor=Infinity;
 (J.situacoes||[]).forEach(function(s){
  if(!s||!ACOES_SITUACAO[s.acao])return;
  var d=Math.hypot(J.x-s.x,J.y-s.y);
  if(d<=(s.raio||3.4)&&d<menor){menor=d;melhor=s;}
 });
 if(melhor){
  var def=ACOES_SITUACAO[melhor.acao];
  return{acao:melhor.acao,rotulo:melhor.rotulo||def.rotulo,
   icone:def.icone,situacao:melhor};
 }
 // Missao com botao proprio so vale no mapa da missao, nunca
 // no campo limpo (nada entra, alvo de teste nao dispara).
 var m=MISSOES[J.missao];
 if(J.mapaMissao&&m&&m.botaoAcao&&pertoAlvo()){
  return{acao:'missao',icone:ICO_MOEDA,
   rotulo:String(m.botaoAcao).replace(/^[^\p{L}]+/u,'')};
 }
 return{acao:'ensinar',rotulo:'Ação',icone:ICO_ENSINAR};
}
function atualizarBotaoAcao(){
 if(!J||!J.els||!J.els.ensinar)return;
 var nec=acaoNecessaria();
 var chave=nec.acao+'|'+nec.rotulo;
 if(J.botaoAcaoAtual===chave)return;
 J.botaoAcaoAtual=chave;
 var btn=J.els.ensinar;
 btn.innerHTML=nec.icone+'<span></span>';
 btn.querySelector('span').textContent=nec.rotulo;
 btn.setAttribute('aria-label',nec.rotulo);
 btn.title=nec.rotulo;
 btn.dataset.acao=nec.acao;
}
function acaoGenerica(tipo,avisoTexto,fala){
 if(!J||J.pausado||J.cutscene||J.altura>0)return;
 J.acao=tipo;J.acaoAte=performance.now()+2800;J.enrolando=0;
 if(avisoTexto)aviso(avisoTexto);
 if(fala)falar(fala,'Jesus');
}
function executarAcao(){
 if(!J||J.pausado||J.cutscene||J.altura>0)return;
 var nec=acaoNecessaria();
 if(nec.acao==='comer')comer();
 else if(nec.acao==='trabalhar')trabalhar();
 else if(nec.acao==='falar')
  acaoGenerica('falar',null,'Vinde a mim, todos os que estais cansados, e eu vos aliviarei.');
 else if(nec.acao==='curar')
  acaoGenerica('curar','Jesus cura','A tua fé te salvou. Vai em paz.');
 else if(nec.acao==='pegar')acaoGenerica('pegar','Jesus pega');
 else if(nec.acao==='entregar')acaoGenerica('entregar','Jesus entrega');
 else if(nec.acao==='missao')concluirMissao();
 else ensinar();
 if(nec.situacao&&typeof nec.situacao.aoUsar==='function')
  nec.situacao.aoUsar();
 atualizarBotaoAcao();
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
 if(h>w)soltarTudo();
}
// ----- mapa livre + camera 360 (David, 28/12/2026) -----
// Jesus digitalizado em 360 no codigo: ele tem angulo proprio
// no mundo e o boneco e desenhado pelo angulo relativo a camera
// (costas -> lado -> frente, continuo, sem trocar de desenho).
// Arrastar o dedo gira a camera em volta dele; o campo verde e
// um mapa livre de verdade: quadros de grama no mundo projetados
// em perspectiva, andando/virando com a camera, sem parede.
// Gancho da matriz: canvas 2D leve DPR 1, sem baixar motor,
// joystick/botoes/pause/menu originais intactos.
function projetar(dx,dy,W,H,horizonte){
 // dx,dy = ponto do mundo menos Jesus. Camera olha pra
 // (sin(cam),-cos(cam)); direita da camera e (cos(cam),sin(cam)).
 var sen=Math.sin(J.camAngulo),cos=Math.cos(J.camAngulo);
 var lado=dx*cos+dy*sen;          // direita (+) / esquerda (-)
 var frente=dx*sen-dy*cos;        // na frente da camera (+)
 var dist=13/(J.camZoom||1);      // camera afastada; pinca aproxima/afasta
 var prof=frente+dist;
 if(prof<1.2)return null;         // atras da camera: nao desenha
 var escala=(H*0.58)/prof;
 return{x:W/2+lado*escala,y:horizonte+(H*0.30)*dist/prof,escala:escala,frente:frente};
}
function desenhar(){
 var ctx=J.ctx,W=J.els.canvas.width,H=J.els.canvas.height;
 var horizonte=H*clamp(J.camAltura,0.24,0.58);
 // ceu
 var ceu=ctx.createLinearGradient(0,0,0,horizonte);
 ceu.addColorStop(0,'#2f9be8');ceu.addColorStop(1,'#cdeffb');
 ctx.fillStyle=ceu;ctx.fillRect(0,0,W,horizonte+1);
 // sol fixo no mundo: gira na tela quando a camera gira
 var solAng=difAngulo(-Math.PI/2-0.7,-Math.PI/2+J.camAngulo);
 if(Math.abs(solAng)<1.25){
  var solX=W/2+Math.tan(solAng)*W*0.55,solY=horizonte-H*0.24;
  var brilho=ctx.createRadialGradient(solX,solY,4,solX,solY,H*0.22);
  brilho.addColorStop(0,'rgba(255,244,190,.95)');brilho.addColorStop(0.25,'rgba(255,226,130,.55)');brilho.addColorStop(1,'rgba(255,226,130,0)');
  ctx.fillStyle=brilho;ctx.fillRect(solX-H*0.22,solY-H*0.22,H*0.44,H*0.44);
  ctx.fillStyle='#fff3b0';ctx.beginPath();ctx.arc(solX,solY,H*0.045,0,7);ctx.fill();
 }
 // nuvens presas no mundo (parallax do giro)
 ctx.fillStyle='rgba(255,255,255,.92)';
 for(var n=0;n<7;n++){
  var na=n/7*Math.PI*2+0.6;
  var nd=difAngulo(na,-Math.PI/2+J.camAngulo);
  if(Math.abs(nd)>1.3)continue;
  var nx=W/2+Math.tan(nd)*W*0.55,ny=horizonte-H*(0.13+semear(n*3+1)*0.17),ns=H*(0.035+semear(n*7+2)*0.03);
  ctx.beginPath();
  ctx.ellipse(nx,ny,ns*2.2,ns*0.72,0,0,7);
  ctx.ellipse(nx-ns*1.1,ny+ns*0.18,ns*1.25,ns*0.55,0,0,7);
  ctx.ellipse(nx+ns*1.15,ny+ns*0.15,ns*1.35,ns*0.6,0,0,7);
  ctx.fill();
 }
 // morros em 2 camadas girando com a camera (mais profundidade:
 // camada longe clara e lenta, camada perto mais escura)
 ctx.fillStyle='rgba(126,186,140,.75)';ctx.beginPath();ctx.moveTo(0,horizonte+1);
 for(var fx=0;fx<=W;fx+=Math.max(18,W/38)){
  var fa=J.camAngulo*0.55+(fx/W-0.5)*1.6;
  var fy=horizonte-H*(0.055+0.045*(0.5+0.5*Math.sin(fa*2+0.6))+0.02*Math.sin(fa*5));
  ctx.lineTo(fx,fy);
 }
 ctx.lineTo(W,horizonte+1);ctx.closePath();ctx.fill();
 ctx.fillStyle='#69b457';ctx.beginPath();ctx.moveTo(0,horizonte+1);
 for(var hx=0;hx<=W;hx+=Math.max(14,W/46)){
  var ha=J.camAngulo+(hx/W-0.5)*1.9;
  var hy=horizonte-H*(0.028+0.03*(0.5+0.5*Math.sin(ha*3+1.3))+0.018*Math.sin(ha*7));
  ctx.lineTo(hx,hy);
 }
 ctx.lineTo(W,horizonte+1);ctx.closePath();ctx.fill();
 // campo livre: quadros de grama do mundo em perspectiva.
 // Base longe primeiro; neblina clara mistura com a distancia.
 var campoBase=ctx.createLinearGradient(0,horizonte,0,H);
 campoBase.addColorStop(0,'#8fce63');campoBase.addColorStop(1,'#478a34');
 ctx.fillStyle=campoBase;ctx.fillRect(0,horizonte,W,H-horizonte);
 var TILE=5,RAIO=8;
 var cx0=Math.floor(J.x/TILE),cy0=Math.floor(J.y/TILE);
 var quadros=[];
 for(var ty=cy0-RAIO;ty<=cy0+RAIO;ty++)for(var tx=cx0-RAIO;tx<=cx0+RAIO;tx++){
  var wx=tx*TILE,wy=ty*TILE;
  var c=[projetar(wx-J.x,wy-J.y,W,H,horizonte),
         projetar(wx+TILE-J.x,wy-J.y,W,H,horizonte),
         projetar(wx+TILE-J.x,wy+TILE-J.y,W,H,horizonte),
         projetar(wx-J.x,wy+TILE-J.y,W,H,horizonte)];
  if(!c[0]||!c[1]||!c[2]||!c[3])continue;
  quadros.push({c:c,frente:(c[0].frente+c[2].frente)/2,par:((tx+ty)%2+2)%2,tx:tx,ty:ty});
 }
 quadros.sort(function(a,b){return b.frente-a.frente;});
 quadros.forEach(function(q){
  var neblina=clamp(q.frente/46,0,0.82);
  ctx.fillStyle=q.par?'rgba(255,255,255,'+(0.10*(1-neblina)).toFixed(3)+')':'rgba(20,70,20,'+(0.10*(1-neblina)).toFixed(3)+')';
  ctx.beginPath();ctx.moveTo(q.c[0].x,q.c[0].y);
  ctx.lineTo(q.c[1].x,q.c[1].y);ctx.lineTo(q.c[2].x,q.c[2].y);ctx.lineTo(q.c[3].x,q.c[3].y);
  ctx.closePath();ctx.fill();
  // tufinho de grama preso no quadro (sentir o mapa andando)
  if(q.frente>-2&&q.frente<36&&semear(q.tx*31+q.ty*57)>0.45){
   var gx=(q.c[0].x+q.c[2].x)/2,gy=(q.c[0].y+q.c[2].y)/2;
   var gs=clamp(q.c[0].escala*0.16,1,9);
   ctx.strokeStyle='rgba(31,92,38,'+(0.55*(1-neblina)).toFixed(3)+')';ctx.lineWidth=Math.max(1,gs*0.22);
   ctx.beginPath();
   ctx.moveTo(gx,gy);ctx.lineTo(gx-gs*0.5,gy-gs);
   ctx.moveTo(gx,gy);ctx.lineTo(gx,gy-gs*1.25);
   ctx.moveTo(gx,gy);ctx.lineTo(gx+gs*0.5,gy-gs);
   ctx.stroke();
  }
 });
 // Jesus no centro: tamanho pela altura da camera, corpo inteiro.
 // Angulo relativo: 0 = de costas pra camera, pi = de frente.
 var agora=performance.now();
 var alt=clamp(H*0.26,92,150)*(1.12-(J.camAltura-0.24)*0.55)*(J.camZoom||1); // camera longe; zoom da pinca
 var px=W/2,py=horizonte+H*0.30;
 var rel=difAngulo(J.jesusAngulo,-Math.PI/2+J.camAngulo);
 var acaoAtual=(J.acao&&agora<J.acaoAte)?J.acao:null;
 var squash=agora<J.pousoAte?0.88:1;
 ctx.fillStyle='rgba(0,0,0,.22)';
 var sombraEsc=1-clamp(J.altura*0.16,0,0.45);
 ctx.beginPath();ctx.ellipse(px,py+4,alt*0.19*sombraEsc,alt*0.045*sombraEsc,0,0,7);ctx.fill();
 desenharBoneco(ctx,px,py-J.altura*alt*0.26,alt*squash,{
  cor:'#fdf6e9',manto:'#c0392b',passo:J.passo,andando:J.andando,
  correndo:J.correr&&J.andando,pulando:J.altura>0,acao:acaoAtual,
  inclinacao:clamp(J.velLado*0.55,-6,6),jesus:true,semSombra:true,ensinando:acaoAtual==='ensinar'||acaoAtual==='falar'||acaoAtual==='curar',
  angulo:rel});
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
// Jesus do esboço salvo na matriz (David, 28/12/2026: "esse nao e
// ele" pro boneco curto anterior): proporcao adulta, tunica
// branca/creme LONGA ate o tornozelo com dobras, mangas largas ate
// o pulso, manto vermelho LARGO sobre o ombro em diagonal com
// barra dourada e ponta longa, corda trancada na cintura com nos e
// borlas, cabelo castanho ondulado comprido (costas ate o meio das
// costas; frente em mechas dos lados do rosto ate o peito), barba
// no queixo sem cobrir a boca, sandalias de tiras. Referencias:
// frente workspace/imagine_media/media-generation-esbo-o-ilustrado-s-do-personag-0-26a38ff6-c80f-41b5-b5cd-82f095997dd4.webp
// costas workspace/imagine_media/media-generation-esbo-o-ilustrado-s-do-personag-0-1b4033b8-742a-4259-8711-88d4ab0cf011.webp
// Fisica do andar: aceleracao/freio suaves, pernas e bracos em
// oposicao, tronco inclina correndo, roupa/cabelo balancam no passo.
// Estados: andar, correr, pular/pousar, ajoelhar (orar), comer
// (sentado, mao com pao ate a boca), trabalhar (carpinteiro,
// tronco curvado e martelo batendo), ensinar, parado respirando.
function desenharBoneco(ctx,x,y,alt,o){
 o=o||{};var u=alt/100;var passo=o.parado?0:(o.passo||0);
 var acao=o.acao||(o.orando?'ajoelhar':null);
 var correndo=!!o.correndo,pulando=!!o.pulando;
 var respiro=Math.sin(J.tempo*1.6+(o.passo||0))*0.7*u;
 var balanco=o.andando?Math.sin(passo)*(correndo?7:4.5)*u:respiro;
 var inclina=(o.andando?(correndo?4.5:2):0)*u+(acao==='trabalhar'?7*u:0)+(o.inclinacao||0)*u*0.6;
 var senta=acao==='comer'?24*u:0,ajoelha=acao==='ajoelhar'?20*u:0;
 var baixa=senta+ajoelha;
 // 360: rel 0 costas, pi/2 perfil, pi frente (continuo).
 var rel=(typeof o.angulo==='number')?o.angulo:0;
 var frenteF=(1-Math.cos(rel))/2,costasF=1-frenteF;
 var ladoF=Math.sin(rel),perfil=Math.abs(ladoF);
 var largura=0.62+0.38*Math.abs(Math.cos(rel));
 var pele='#e0a173',peleSombra='#c9855a',cabelo='#6e3f1d',cabeloClaro='#8a5427';
 ctx.save();ctx.translate(x,0);ctx.scale(largura,1);ctx.translate(-x,0);
 if(!o.semSombra){ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(x,y+3,(acao?30:24)*u,6*u,0,0,7);ctx.fill();}
 // --- tornozelos e sandalias de tiras (so abaixo da barra longa) ---
 var amp=(o.andando?(correndo?13:9)*u:0)*(0.35+0.65*perfil)/largura;
 var levE=(o.andando&&!acao&&!pulando)?Math.max(0,Math.cos(passo))*(correndo?6:4)*u:0;
 var levD=(o.andando&&!acao&&!pulando)?Math.max(0,-Math.cos(passo))*(correndo?6:4)*u:0;
 var peE=Math.sin(passo)*amp,peD=-Math.sin(passo)*amp;
 ctx.strokeStyle=pele;ctx.lineCap='round';ctx.lineWidth=5.5*u;
 var pes;
 if(acao==='ajoelhar')pes=[[-13,1,0],[13,1,0]];
 else if(acao==='comer')pes=[[-17,1,0],[17,1,0]];
 else if(pulando)pes=[[-9,10,0],[8,14,0]];
 else pes=[[-6+peE/u,2+levE/u,peE],[6+peD/u,2+levD/u,peD]];
 pes.forEach(function(p){
  ctx.beginPath();ctx.moveTo(x+(p[0]*0.55)*u,y-(acao?10:15)*u+baixa*0.25);
  ctx.lineTo(x+p[0]*u,y-p[1]*u-2*u);ctx.stroke();
  // sola + tiras da sandalia do esboco
  ctx.fillStyle='#6e4520';ctx.beginPath();
  ctx.ellipse(x+(p[0]+2)*u,y-p[1]*u+1.5*u,7.5*u,2.6*u,0,0,7);ctx.fill();
  ctx.strokeStyle='#7a4a21';ctx.lineWidth=1.7*u;
  ctx.beginPath();ctx.moveTo(x+(p[0]-3)*u,y-p[1]*u-4.5*u);ctx.lineTo(x+(p[0]+5)*u,y-p[1]*u-0.5*u);
  ctx.moveTo(x+(p[0]+4)*u,y-p[1]*u-4.5*u);ctx.lineTo(x+(p[0]-2)*u,y-p[1]*u-0.5*u);
  ctx.moveTo(x+(p[0]-4)*u,y-p[1]*u-6*u);ctx.lineTo(x+(p[0]+4)*u,y-p[1]*u-6*u);ctx.stroke();
  ctx.strokeStyle=pele;ctx.lineWidth=5.5*u;
 });
 // --- tunica longa ate o tornozelo, com dobras e barra fluindo ---
 var ombroY=y-79*u+baixa,cinturaY=y-56*u+baixa*0.8;
 var barraY=y-(acao?4:9)*u+baixa*0.15+(o.andando?Math.abs(Math.sin(passo))*1.6*u:0);
 var tecido=ctx.createLinearGradient(x-22*u,ombroY,x+22*u,barraY);
 tecido.addColorStop(0,'#fffaf0');tecido.addColorStop(0.55,o.cor||'#fdf6e9');tecido.addColorStop(1,'#e9dbc0');
 ctx.fillStyle=tecido;ctx.beginPath();
 ctx.moveTo(x-16*u+inclina,ombroY);
 ctx.quadraticCurveTo(x+inclina,ombroY-4*u,x+16*u+inclina,ombroY);
 ctx.quadraticCurveTo(x+18*u+inclina*0.6,cinturaY,x+21*u+balanco,barraY-6*u);
 ctx.quadraticCurveTo(x+12*u+balanco,barraY+1.5*u,x+balanco*0.8,barraY-1*u);
 ctx.quadraticCurveTo(x-12*u+balanco,barraY+1.5*u,x-21*u+balanco,barraY-6*u);
 ctx.quadraticCurveTo(x-18*u+inclina*0.6,cinturaY,x-16*u+inclina,ombroY);
 ctx.closePath();ctx.fill();
 // sombra lateral + dobras verticais suaves
 ctx.fillStyle='rgba(150,118,78,.16)';ctx.beginPath();
 ctx.moveTo(x+7*u+inclina,ombroY);ctx.lineTo(x+16*u+inclina,ombroY);
 ctx.quadraticCurveTo(x+18*u,cinturaY,x+21*u+balanco,barraY-6*u);
 ctx.quadraticCurveTo(x+12*u+balanco,barraY,x+6*u+balanco*0.8,barraY-2*u);
 ctx.quadraticCurveTo(x+9*u,cinturaY,x+7*u+inclina,ombroY);ctx.closePath();ctx.fill();
 ctx.strokeStyle='rgba(165,132,88,.4)';ctx.lineWidth=1.3*u;
 [-12,-6,1,8,14].forEach(function(dx,i){
  ctx.beginPath();ctx.moveTo(x+dx*u+inclina,ombroY+12*u);
  ctx.quadraticCurveTo(x+(dx*1.15)*u+balanco*0.6,(cinturaY+barraY)/2,
   x+(dx*1.45)*u+balanco,barraY-3*u-(i%2)*2*u);ctx.stroke();});
 // barra inferior da tunica
 ctx.strokeStyle='rgba(165,132,88,.5)';ctx.lineWidth=1.6*u;ctx.beginPath();
 ctx.moveTo(x-20*u+balanco,barraY-5*u);
 ctx.quadraticCurveTo(x+balanco*0.8,barraY+1*u,x+20*u+balanco,barraY-5*u);ctx.stroke();
 // --- manto vermelho largo: ombro -> diagonal -> ponta longa ---
 if(o.manto){
  var manto=ctx.createLinearGradient(x-20*u,ombroY,x+22*u,barraY);
  manto.addColorStop(0,'#d63a24');manto.addColorStop(0.55,o.manto);manto.addColorStop(1,'#8f1f14');
  ctx.fillStyle=manto;
  // faixa diagonal larga sobre o peito/costas
  ctx.beginPath();
  ctx.moveTo(x+5*u+inclina,ombroY-3*u);
  ctx.quadraticCurveTo(x+16*u+inclina,ombroY-5*u,x+19*u+inclina,ombroY+3*u);
  ctx.lineTo(x-8*u+balanco*0.5,cinturaY+7*u);
  ctx.quadraticCurveTo(x-17*u+balanco*0.5,cinturaY+8*u,x-18*u+balanco*0.5,cinturaY-1*u);
  ctx.closePath();ctx.fill();
  // ponta longa: de frente cai do lado do ombro; de costas desce
  // em diagonal pro lado oposto (igual aos dois esbocos)
  if(frenteF>0.03){ctx.globalAlpha=frenteF;ctx.beginPath();
   ctx.moveTo(x+12*u+inclina,ombroY);
   ctx.quadraticCurveTo(x+24*u+balanco*0.6,y-52*u+baixa*0.6,x+22*u+balanco,y-24*u);
   ctx.quadraticCurveTo(x+18*u+balanco,y-14*u,x+13*u+balanco*0.7,y-20*u);
   ctx.quadraticCurveTo(x+11*u,cinturaY,x+12*u+inclina,ombroY);
   ctx.closePath();ctx.fill();ctx.globalAlpha=1;}
  if(costasF>0.03){ctx.globalAlpha=costasF;ctx.beginPath();
   ctx.moveTo(x-10*u+balanco*0.5,cinturaY+2*u);
   ctx.quadraticCurveTo(x-22*u+balanco,y-40*u,x-23*u+balanco*1.2,y-22*u);
   ctx.quadraticCurveTo(x-16*u+balanco,y-17*u,x-11*u+balanco*0.7,y-26*u);
   ctx.quadraticCurveTo(x-8*u,cinturaY+6*u,x-10*u+balanco*0.5,cinturaY+2*u);
   ctx.closePath();ctx.fill();ctx.globalAlpha=1;}
  // dobras do manto + barra dourada na borda
  ctx.strokeStyle='rgba(90,14,8,.45)';ctx.lineWidth=1.4*u;
  [-2,4,10].forEach(function(dx){ctx.beginPath();
   ctx.moveTo(x+(dx+7)*u+inclina,ombroY+1*u);
   ctx.lineTo(x+(dx-9)*u+balanco*0.5,cinturaY+5*u);ctx.stroke();});
  ctx.strokeStyle='#d9a441';ctx.lineWidth=1.8*u;ctx.beginPath();
  ctx.moveTo(x+18*u+inclina,ombroY+2*u);
  ctx.lineTo(x-9*u+balanco*0.5,cinturaY+7*u);ctx.stroke();
  if(frenteF>0.03){ctx.globalAlpha=frenteF;ctx.beginPath();
   ctx.moveTo(x+13*u+balanco*0.7,y-21*u);
   ctx.quadraticCurveTo(x+12*u,cinturaY,x+13*u+inclina,ombroY+2*u);ctx.stroke();ctx.globalAlpha=1;}
 }
 // corda trancada na cintura, no e borlas
 ctx.strokeStyle='#8a5a2e';ctx.lineWidth=3.4*u;ctx.beginPath();
 ctx.moveTo(x-16*u+inclina*0.7,cinturaY);ctx.quadraticCurveTo(x,cinturaY+2.5*u,x+16*u+inclina*0.7,cinturaY);ctx.stroke();
 ctx.strokeStyle='rgba(70,42,16,.65)';ctx.lineWidth=1.2*u;
 for(var ci=-14;ci<=14;ci+=4){ctx.beginPath();
  ctx.moveTo(x+ci*u+inclina*0.7,cinturaY-1.4*u);ctx.lineTo(x+(ci+2)*u+inclina*0.7,cinturaY+2*u);ctx.stroke();}
 var noX=x+(frenteF>0.5?3:-3)*u+inclina*0.7;
 ctx.fillStyle='#8a5a2e';ctx.beginPath();ctx.arc(noX,cinturaY+1.5*u,2.6*u,0,7);ctx.fill();
 ctx.strokeStyle='#8a5a2e';ctx.lineWidth=2*u;
 [-1.6,1.6].forEach(function(dx){ctx.beginPath();
  ctx.moveTo(noX+dx*u,cinturaY+3*u);ctx.lineTo(noX+(dx*1.4)*u+balanco*0.25,cinturaY+11*u);ctx.stroke();
  ctx.fillStyle='#a9743f';ctx.beginPath();
  ctx.ellipse(noX+(dx*1.4)*u+balanco*0.25,cinturaY+13*u,1.7*u,2.8*u,0,0,7);ctx.fill();});
 // madeira do trabalho (carpinteiro) na frente
 if(acao==='trabalhar'){
  var impacto=Math.max(0,Math.sin(J.tempo*9));
  var treme=impacto>0.92?(impacto-0.92)*22*u:0;
  ctx.fillStyle='#b97e3f';ctx.fillRect(x+8*u,y-16*u+treme,44*u,9*u);
  ctx.fillStyle='#8a5a2e';ctx.fillRect(x+8*u,y-16*u+treme,44*u,3*u);
  ctx.fillStyle='#6b4a2e';ctx.fillRect(x+12*u,y-7*u,6*u,7*u);ctx.fillRect(x+42*u,y-7*u,6*u,7*u);
  if(impacto>0.85){ctx.fillStyle='rgba(224,184,120,.95)';
   for(var q=0;q<5;q++){ctx.beginPath();ctx.arc(x+(28+q*5)*u,y-(18+(impacto-0.85)*46+q*2)*u,1.9*u,0,7);ctx.fill();}}
 }
 // --- bracos com manga larga ate o pulso + maos ---
 var cabecaY=y-90*u+baixa+(acao==='ajoelhar'?4*u:0)+(acao==='trabalhar'?6*u:0);
 var maoE,maoD;
 if(o.ensinando){maoE=[x-32*u,y-82*u];maoD=[x+32*u,y-82*u];}
 else if(acao==='ajoelhar'){maoE=[x-2.5*u,cabecaY+24*u];maoD=[x+2.5*u,cabecaY+24*u];}
 else if(acao==='comer'){
  var sobe=(Math.sin(J.tempo*3.2)+1)/2;
  maoE=[x-20*u,y-36*u];maoD=[x+12*u-sobe*7*u,cabecaY+32*u-sobe*22*u];
 }
 else if(acao==='trabalhar'){
  var bate=Math.sin(J.tempo*9);
  maoE=[x+20*u,y-20*u];maoD=[x+32*u,y-36*u-bate*15*u];
 }
 else if(acao==='pegar'||acao==='entregar'){
  // mao da frente esticada pra baixo/frente (pegar ou entregar)
  maoE=[x-20*u,y-42*u];maoD=[x+24*u,y-26*u];
 }
 else if(pulando){maoE=[x-27*u,y-86*u];maoD=[x+27*u,y-86*u];}
 else{var ampB=o.andando?(correndo?8:5)*u:0;
  var balB=Math.sin(passo)*ampB*(0.35+1.4*perfil)*ladoF/largura;
  maoE=[x-21*u-Math.sin(passo)*ampB*0.4+balB,y-45*u+baixa];
  maoD=[x+21*u+Math.sin(passo)*ampB*0.4-balB,y-45*u+baixa];}
 function braco(ombroX,mao){
  var cotX=(ombroX+mao[0])/2+(ombroX<x?-3:3)*u,cotY=(ombroY+mao[1])/2+3*u;
  var manga=ctx.createLinearGradient(ombroX,ombroY,mao[0],mao[1]);
  manga.addColorStop(0,'#fffaf0');manga.addColorStop(1,'#e9dbc0');
  ctx.strokeStyle=manga;ctx.lineWidth=11*u;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(ombroX,ombroY+2*u);
  ctx.quadraticCurveTo(cotX,cotY,mao[0],mao[1]-2*u);ctx.stroke();
  ctx.strokeStyle='rgba(165,132,88,.55)';ctx.lineWidth=1.5*u;
  ctx.beginPath();ctx.moveTo(mao[0]-4.5*u,mao[1]-4*u);ctx.lineTo(mao[0]+4.5*u,mao[1]-4*u);ctx.stroke();
  // mao alongada com dedos sugeridos
  ctx.fillStyle=pele;ctx.beginPath();
  ctx.ellipse(mao[0],mao[1]+2.5*u,3.4*u,5*u,0,0,7);ctx.fill();
  ctx.strokeStyle=peleSombra;ctx.lineWidth=1*u;
  [-1.8,0,1.8].forEach(function(dx){ctx.beginPath();
   ctx.moveTo(mao[0]+dx*u,mao[1]+4*u);ctx.lineTo(mao[0]+dx*u,mao[1]+7*u);ctx.stroke();});
 }
 braco(x-15*u+inclina,maoE);braco(x+15*u+inclina,maoD);
 if(acao==='comer'){ctx.fillStyle='#e0a458';ctx.beginPath();ctx.ellipse(maoD[0]+4*u,maoD[1]-3*u,8*u,5.5*u,-0.4,0,7);ctx.fill();}
 if(acao==='trabalhar'){ctx.strokeStyle='#7a4a21';ctx.lineWidth=3.6*u;ctx.beginPath();ctx.moveTo(maoD[0],maoD[1]);ctx.lineTo(maoD[0]+11*u,maoD[1]+9*u);ctx.stroke();
  ctx.fillStyle='#8d99a6';ctx.fillRect(maoD[0]+7*u,maoD[1]+3*u,12*u,6.5*u);}
 // --- cabeca: cabelo ondulado comprido, rosto e barba do esboco ---
 if(o.veu){ctx.fillStyle=o.manto;ctx.beginPath();ctx.moveTo(x-13*u+inclina,cabecaY-8*u);ctx.quadraticCurveTo(x+inclina,cabecaY-19*u,x+13*u+inclina,cabecaY-8*u);ctx.lineTo(x+16*u,y-56*u+baixa);ctx.quadraticCurveTo(x,y-49*u+baixa,x-16*u,y-56*u+baixa);ctx.closePath();ctx.fill();}
 else{
  var giroX=ladoF*3.5*u;
  // massa de tras do cabelo: costas cheia ate o meio das costas,
  // frente vira mechas dos lados (rosto livre no meio)
  ctx.fillStyle=cabelo;ctx.beginPath();
  ctx.moveTo(x-10.5*u+inclina+giroX,cabecaY-6*u);
  ctx.quadraticCurveTo(x-11*u+inclina,cabecaY+12*u,x-9*u+inclina+balanco*0.4,y-63*u+baixa);
  ctx.quadraticCurveTo(x-5*u+inclina+balanco*0.4,y-58*u+baixa,x-2*u+inclina+balanco*0.4,y-63*u+baixa);
  ctx.quadraticCurveTo(x+inclina+balanco*0.4,y-59*u+baixa,x+3*u+inclina+balanco*0.4,y-63*u+baixa);
  ctx.quadraticCurveTo(x+7*u+inclina+balanco*0.4,y-58*u+baixa,x+9.5*u+inclina+balanco*0.4,y-64*u+baixa);
  ctx.quadraticCurveTo(x+11*u+inclina,cabecaY+12*u,x+10.5*u+inclina+giroX,cabecaY-6*u);
  ctx.quadraticCurveTo(x+inclina+giroX,cabecaY-13*u,x-10.5*u+inclina+giroX,cabecaY-6*u);
  ctx.closePath();
  ctx.globalAlpha=0.25+0.75*costasF;ctx.fill();ctx.globalAlpha=1;
  // rosto oval (aparece virando; perfil estreito com nariz)
  var rostoL=7.6*u*Math.max(frenteF,perfil*0.62);
  var rostoX=x+inclina+giroX+ladoF*3*u;
  if(rostoL>1*u){
   ctx.fillStyle=pele;ctx.beginPath();
   ctx.ellipse(rostoX,cabecaY+0.5*u,rostoL,9.5*u,0,0,7);ctx.fill();
   ctx.fillStyle='rgba(201,133,90,.35)';ctx.beginPath();
   ctx.ellipse(rostoX+rostoL*0.45,cabecaY+2*u,rostoL*0.5,8*u,0,0,7);ctx.fill();
   if(perfil>0.4){ctx.fillStyle=pele;ctx.beginPath();
    ctx.ellipse(rostoX+ladoF*(rostoL+1.2*u),cabecaY+1.5*u,2.2*u,3.6*u,0,0,7);ctx.fill();}
   // barba no queixo/mandibula + bigode, sem cobrir boca/nariz
   if(o.jesus&&frenteF>0.1){
    ctx.fillStyle=cabelo;ctx.beginPath();
    ctx.ellipse(rostoX,cabecaY+5.5*u,rostoL*0.8,5*u*frenteF+1.6*u,0,0.15*Math.PI,0.85*Math.PI);
    ctx.quadraticCurveTo(rostoX,cabecaY+11.5*u,rostoX-rostoL*0.8,cabecaY+5.5*u);
    ctx.closePath();ctx.fill();
    ctx.beginPath();ctx.ellipse(rostoX,cabecaY+4.6*u,rostoL*0.52,1.9*u,0,0,7);ctx.fill();
    ctx.strokeStyle='rgba(120,66,40,.85)';ctx.lineWidth=1.2*u;ctx.beginPath();
    ctx.moveTo(rostoX-rostoL*0.28,cabecaY+5.9*u);ctx.lineTo(rostoX+rostoL*0.28,cabecaY+5.9*u);ctx.stroke();
   }
   if(frenteF>0.42){
    ctx.fillStyle='#2b1d12';
    var olhoD=rostoL*0.42;
    ctx.beginPath();ctx.ellipse(rostoX-olhoD,cabecaY-1.6*u,1.25*u,0.85*u,0,0,7);ctx.fill();
    ctx.beginPath();ctx.ellipse(rostoX+olhoD,cabecaY-1.6*u,1.25*u,0.85*u,0,0,7);ctx.fill();
    ctx.strokeStyle='rgba(90,50,25,.8)';ctx.lineWidth=1.2*u;
    ctx.beginPath();ctx.moveTo(rostoX-olhoD-1.8*u,cabecaY-3.8*u);ctx.lineTo(rostoX-olhoD+1.8*u,cabecaY-4.1*u);
    ctx.moveTo(rostoX+olhoD-1.8*u,cabecaY-4.1*u);ctx.lineTo(rostoX+olhoD+1.8*u,cabecaY-3.8*u);ctx.stroke();
    ctx.beginPath();ctx.moveTo(rostoX,cabecaY-0.5*u);ctx.lineTo(rostoX-0.8*u,cabecaY+3.2*u);ctx.stroke();
   }else if(perfil>0.55){
    ctx.fillStyle='#2b1d12';ctx.beginPath();
    ctx.ellipse(rostoX+ladoF*rostoL*0.3,cabecaY-1.6*u,1.1*u,0.8*u,0,0,7);ctx.fill();
   }
  }
  // mechas da frente dos dois lados do rosto ate o peito
  if(frenteF>0.05){ctx.globalAlpha=frenteF;ctx.fillStyle=cabelo;
   [-1,1].forEach(function(s){ctx.beginPath();
    ctx.moveTo(x+inclina+giroX+s*6.5*u,cabecaY-8*u);
    ctx.quadraticCurveTo(x+inclina+s*11*u,cabecaY+6*u,x+inclina+s*9.5*u+balanco*0.35,y-66*u+baixa);
    ctx.quadraticCurveTo(x+inclina+s*6*u+balanco*0.35,y-62*u+baixa,x+inclina+s*6.8*u,y-68*u+baixa);
    ctx.quadraticCurveTo(x+inclina+s*7.5*u,cabecaY+2*u,x+inclina+giroX+s*5*u,cabecaY-7*u);
    ctx.closePath();ctx.fill();});
   ctx.globalAlpha=1;}
  // topo do cabelo com repartido no meio + ondas/fios
  ctx.fillStyle=cabelo;ctx.beginPath();
  ctx.moveTo(x-10*u+inclina+giroX,cabecaY-3*u);
  ctx.quadraticCurveTo(x-9*u+inclina+giroX,cabecaY-12*u,x+inclina+giroX,cabecaY-12.5*u);
  ctx.quadraticCurveTo(x+9*u+inclina+giroX,cabecaY-12*u,x+10*u+inclina+giroX,cabecaY-3*u);
  ctx.quadraticCurveTo(x+5*u+inclina+giroX,cabecaY-7.5*u,x+inclina+giroX,cabecaY-6.5*u);
  ctx.quadraticCurveTo(x-5*u+inclina+giroX,cabecaY-7.5*u,x-10*u+inclina+giroX,cabecaY-3*u);
  ctx.closePath();ctx.fill();
  ctx.strokeStyle='rgba(138,84,39,.75)';ctx.lineWidth=1.3*u;
  [-7,-3.5,3.5,7].forEach(function(dx){ctx.beginPath();
   ctx.moveTo(x+inclina+giroX+dx*0.55*u,cabecaY-11*u);
   ctx.quadraticCurveTo(x+inclina+dx*1.25*u,cabecaY+2*u,
    x+inclina+dx*1.15*u+balanco*0.35,y-65*u+baixa);ctx.stroke();});
 }
 ctx.restore();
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
  var vel=J.correr?10.5:6.2;
  // 360 + mapa livre: joystick anda em relacao a camera
  // (pra cima = pra onde a camera olha), diagonal normalizada,
  // acelera/freia suave. Jesus vira o corpo pro lado que anda
  // no caminho curto; camera livre nao gira sozinha atras dele.
  var mag=Math.hypot(jx,jy);if(mag>1){jx/=mag;jy/=mag;}
  var sen=Math.sin(J.camAngulo),cos=Math.cos(J.camAngulo);
  var alvoX=(jx*cos-jy*sen)*vel;   // direita da camera + frente
  var alvoY=(jx*sen+jy*cos)*vel;
  var suav=Math.min(1,dt*(J.correr?6.5:9));
  J.velX+=(alvoX-J.velX)*suav;
  J.velY+=(alvoY-J.velY)*suav;
  if(Math.abs(J.velX)<0.05&&!jx&&!jy)J.velX=0;
  if(Math.abs(J.velY)<0.05&&!jx&&!jy)J.velY=0;
  J.velLado=J.velX*cos+J.velY*sen; // inclinacao do tronco na tela
  J.andando=Math.hypot(J.velX,J.velY)>0.35;
  if(J.andando){
   J.x+=J.velX*dt;J.y+=J.velY*dt; // mapa livre: sem limite
   J.passo+=dt*Math.hypot(J.velX,J.velY)*(J.correr?1.5:1.7);
   var alvoAng=Math.atan2(J.velY,J.velX);
   var giro=difAngulo(alvoAng,J.jesusAngulo);
   var maxGiro=dt*(J.correr?7:9);
   J.jesusAngulo+=clamp(giro,-maxGiro,maxGiro);
   J.dir=Math.cos(J.jesusAngulo)<0?-1:1;J.enrolando=0;
  }else if(!J.acao)J.enrolando+=dt;
  // inercia do arrasto: camera desliza e para suave
  if(!J.arrasto&&Math.abs(J.camVel)>0.001){
   J.camAngulo+=J.camVel*dt;
   J.camVel*=Math.exp(-dt*3.2);
  }
  if(J.altura>0||J.vy>0){J.altura+=J.vy*dt;J.vy-=7.5*dt;
   if(J.altura<=0){J.altura=0;J.vy=0;J.pousoAte=performance.now()+160;}}
  atualizarBotaoAcao(); // rotulo/icone conforme a situacao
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
 var pause=el('button','jj-pause');pause.type='button';pause.id='jj-pause';
 pause.setAttribute('aria-label','Pausar');pause.title='Pausar';
 pause.innerHTML='<i></i><i></i>';tela.appendChild(pause);
 // Sem Louvor/audio no topo (David, 28/12/2026): so o pause.
 var joy=el('div','jj-joy');joy.id='jj-joy';var knob=el('div','jj-knob');joy.appendChild(knob);tela.appendChild(joy);
 var botoes=el('div','jj-botoes');
 botoes.innerHTML='<button type="button" class="jj-btn" id="jj-correr" aria-label="Correr">'+ICO_CORRER+'<span>Correr</span></button>'
  +'<button type="button" class="jj-btn" id="jj-orar" aria-label="Orar">'+ICO_ORAR+'<span>Orar</span></button>'
  +'<button type="button" class="jj-btn" id="jj-pular" aria-label="Pular">'+ICO_PULAR+'<span>Pular</span></button>'
  +'<button type="button" class="jj-btn" id="jj-ensinar" aria-label="Ação">'+ICO_ENSINAR+'<span>Ação</span></button>';
 tela.appendChild(botoes);
 var avisoEl=el('div','jj-aviso');tela.appendChild(avisoEl);
 var virar=el('div','jj-virar');
 virar.innerHTML='<div><button type="button">Toque para voltar deitado</button><p>Ministério de Jesus joga com o celular de lado.</p></div>';
 tela.appendChild(virar);
 var painel=el('div','jj-painel');painel.id='jj-painel';tela.appendChild(painel);
 document.body.appendChild(tela);
 return{tela:tela,canvas:canvas,pause:pause,joy:joy,knob:knob,
  correr:botoes.querySelector('#jj-correr'),orar:botoes.querySelector('#jj-orar'),
  pular:botoes.querySelector('#jj-pular'),ensinar:botoes.querySelector('#jj-ensinar'),
  botoes:[botoes.querySelector('#jj-correr'),botoes.querySelector('#jj-orar'),botoes.querySelector('#jj-pular'),botoes.querySelector('#jj-ensinar')],
  aviso:avisoEl,virar:virar,painel:painel};
}
function ligarControles(){
 var els=J.els;
 els.pause.onclick=function(){abrirPause();};
 els.ensinar.onclick=function(){executarAcao();};
 els.orar.onclick=function(){orar();};
 els.pular.addEventListener('pointerdown',function(e){e.preventDefault();pular();});
 function segurar(btn,fn){
  function ligar(e){e.preventDefault();try{btn.setPointerCapture(e.pointerId);}catch(err){}btn.classList.add('ativo');fn(true);}
  function desligar(e){if(e)e.preventDefault();btn.classList.remove('ativo');fn(false);}
  btn.addEventListener('pointerdown',ligar);btn.addEventListener('pointerup',desligar);
  btn.addEventListener('pointercancel',desligar);btn.addEventListener('lostpointercapture',desligar);
 }
 segurar(els.correr,function(v){if(J)J.correr=v;});
 // Camera 360 no dedo (David, 28/12/2026): arrastar na tela
 // gira em volta do Jesus (horizontal = volta completa,
 // vertical = sobe/desce o olhar), com inercia suave ao soltar.
 // Dedo proprio (pointerId): gira junto com joystick/botoes,
 // nunca rouba nem fica preso (solta em up/cancel/blur/pause).
 // Zoom dois dedos (David, 28/12/2026): pinca afasta/aproxima
 // a camera (0,6 longe ate 1,7 perto); 1 dedo continua girando.
 els.canvas.addEventListener('pointerdown',function(e){
  if(!J||J.pausado||J.cutscene)return;
  J.dedos[e.pointerId]={x:e.clientX,y:e.clientY};
  var ids=Object.keys(J.dedos);
  if(ids.length===2){
   var a=J.dedos[ids[0]],b=J.dedos[ids[1]];
   J.pinca={dist:Math.max(24,Math.hypot(a.x-b.x,a.y-b.y)),zoom:J.camZoom||1};
   J.arrasto=null;J.camVel=0;
   try{els.canvas.setPointerCapture(e.pointerId);}catch(err){}
   return;
  }
  if(J.arrasto)return;
  e.preventDefault();
  try{els.canvas.setPointerCapture(e.pointerId);}catch(err){}
  J.arrasto={id:e.pointerId,x:e.clientX,y:e.clientY,t:performance.now()};
  J.camVel=0;
 });
 els.canvas.addEventListener('pointermove',function(e){
  if(!J)return;
  if(J.dedos[e.pointerId]){J.dedos[e.pointerId].x=e.clientX;J.dedos[e.pointerId].y=e.clientY;}
  if(J.pinca){
   var ids2=Object.keys(J.dedos);
   if(ids2.length>=2){
    var a2=J.dedos[ids2[0]],b2=J.dedos[ids2[1]];
    var d2=Math.max(24,Math.hypot(a2.x-b2.x,a2.y-b2.y));
    J.camZoom=clamp(J.pinca.zoom*d2/J.pinca.dist,0.6,1.7);
    J.enrolando=0;
   }
   return;
  }
  if(!J.arrasto||J.arrasto.id!==e.pointerId)return;
  e.preventDefault();
  var agora=performance.now();
  var dx=e.clientX-J.arrasto.x,dy=e.clientY-J.arrasto.y;
  var dtm=Math.max(8,agora-J.arrasto.t)/1000;
  J.camAngulo+=dx*0.0082;                 // ~770px = volta 360
  J.camAltura=clamp(J.camAltura+dy*0.00065,0.24,0.58);
  J.camVel=clamp(dx*0.0082/dtm,-4.5,4.5); // inercia ao soltar
  J.arrasto.x=e.clientX;J.arrasto.y=e.clientY;J.arrasto.t=agora;
  J.enrolando=0;
 });
 function soltarArrasto(e){
  if(J){delete J.dedos[e.pointerId];if(Object.keys(J.dedos).length<2)J.pinca=null;}
  if(J&&J.arrasto&&J.arrasto.id===e.pointerId){
   if(performance.now()-J.arrasto.t>90)J.camVel=0; // parado: sem voo
   J.arrasto=null;
  }
 }
 els.canvas.addEventListener('wheel',function(e){if(!J||J.pausado)return;e.preventDefault();J.camZoom=clamp((J.camZoom||1)*(e.deltaY<0?1.08:0.93),0.6,1.7);},{passive:false});
 els.canvas.addEventListener('pointerup',soltarArrasto);
 els.canvas.addEventListener('pointercancel',soltarArrasto);
 els.canvas.addEventListener('lostpointercapture',soltarArrasto);
 window.addEventListener('pointerup',soltarArrasto);
 window.addEventListener('pointercancel',soltarArrasto);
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
 window.addEventListener('blur',soltarTudo);
 window.addEventListener('resize',redimensionar);
 window.addEventListener('orientationchange',redimensionar);
 document.addEventListener('visibilitychange',aoVisibilidade);
 window.addEventListener('pagehide',aoSairPagina);
 document.addEventListener('keydown',teclaBaixo);
 document.addEventListener('keyup',teclaCima);
 els.virar.onclick=function(){tentarDeitado();};
}
function aoVisibilidade(){if(document.hidden){salvarSnapshot(true);soltarTudo();}else redimensionar();}
function aoSairPagina(){salvarSnapshot(true);}
function teclaBaixo(e){
 if(!J)return;var k=e.key.toLowerCase();
 if(k==='arrowright'||k==='d')J.joy.x=1;else if(k==='arrowleft'||k==='a')J.joy.x=-1;
 else if(k==='arrowdown'||k==='s')J.joy.y=1;else if(k==='arrowup'||k==='w')J.joy.y=-1;
 else if(k==='shift')J.correr=true;
 else if(k===' '){e.preventDefault();pular();}
 else if(k==='q')J.camAngulo-=0.14;else if(k==='e')executarAcao();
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
    tempo:0,tempoMissao:0,enrolando:0,ultimoQuadro:0,ultimoSnapshot:0,orandoAte:0,ensinandoAte:0,acao:null,acaoAte:0,velX:0,velY:0,velLado:0,pousoAte:0,
    jesusAngulo:-Math.PI/2,camAngulo:0,camAltura:0.42,camVel:0,arrasto:null,camZoom:1,dedos:{},pinca:null};
 J.els=montarOverlay();J.ctx=J.els.canvas.getContext('2d');
 prepararRegiao(missaoInicial);
 if(estadoRestaurar&&typeof estadoRestaurar==='object'){
  if(isFinite(estadoRestaurar.x))J.x=clamp(estadoRestaurar.x,-100000,100000);
  if(isFinite(estadoRestaurar.y))J.y=clamp(estadoRestaurar.y,-100000,100000);
  if(isFinite(estadoRestaurar.camAngulo))J.camAngulo=estadoRestaurar.camAngulo;
  if(isFinite(estadoRestaurar.camAltura))J.camAltura=clamp(estadoRestaurar.camAltura,0.24,0.58);
  if(isFinite(estadoRestaurar.camZoom))J.camZoom=clamp(estadoRestaurar.camZoom,0.6,1.7);
  if(isFinite(estadoRestaurar.jesusAngulo))J.jesusAngulo=estadoRestaurar.jesusAngulo;
  if(isFinite(estadoRestaurar.pontos))J.pontos=Math.max(0,estadoRestaurar.pontos);
  if(isFinite(estadoRestaurar.moedas))J.moedas=Math.max(0,estadoRestaurar.moedas);
  if(Array.isArray(estadoRestaurar.itensPegos))J.itens.forEach(function(item,i){item.pego=!!estadoRestaurar.itensPegos[i];});
  J.coletados=J.itens.filter(function(i){return i.pego;}).length;
  J.seguidores.forEach(function(s){s.x=J.x+s.dx;s.y=J.y+s.dy;});
  atualizarHud();
 }
 ligarControles();redimensionar();tentarDeitado();
 setTimeout(redimensionar,150);setTimeout(redimensionar,600);
 aviso('Arraste o dedo: câmera 360°');
 requestAnimationFrame(function(t){quadro(t,minhaSessao);});
}
function fecharJogoJesus(salvar,opcoes){
 if(!J)return;
 if(salvar)salvarJogo();
 J.rodando=false;sessaoJesus++;pararVoz();soltarTudo();
 if(!(opcoes&&opcoes.manterSnapshot))limparSnapshot();
 window.removeEventListener('resize',redimensionar);
 window.removeEventListener('orientationchange',redimensionar);
 window.removeEventListener('blur',soltarTudo);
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
 acaoNecessaria:acaoNecessaria,executarAcao:executarAcao,
 snapshot:{salvar:salvarSnapshot,limpar:limparSnapshot,chave:CHAVE_EM_ANDAMENTO}};
window.abrirJogoJesus=abrirJogoJesus;
window.renderizarCardJesus=renderizarCardJesus;
window.renderizarAvisosCriador=renderizarAvisosCriador;
renderizarCardJesus();
try{var caixaGiro=document.getElementById('jogos-conteudo');
 if(caixaGiro&&caixaGiro.querySelector('.jogo-tile')&&typeof montarJogosGirando==='function')montarJogosGirando(caixaGiro);}catch(e){}
})();
