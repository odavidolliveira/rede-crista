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
 // Jesus original fora da lista (v1.14): nenhum card dele na
 // grade. Antes este caminho reinseria um card vazio/escuro no
 // Arcade (1 de 6) mesmo guardado; David mandou pro reciclado
 // (29/12/2026). O jogo continua guardado e congelado.
 if(typeof window.RC_JOGO_FORA_DA_LISTA==='function'&&
    window.RC_JOGO_FORA_DA_LISTA('jesus')){
  document.querySelectorAll('#jogos .jogo-tile[data-jogo="jesus"]')
   .forEach(function(c){c.remove();});
  caixa.innerHTML='';caixa.dataset.rotulo='';return;
 }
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
 arte.appendChild(arteSvg);
 var titulo=el('h3','', 'Ministério de Jesus');
 var entrar=el('button','jogo-entrar');entrar.type='button';
 entrar.innerHTML='<span class="play-tri" aria-hidden="true"></span>'+rotulo;
 card.append(arte,titulo,entrar);
 if(existente&&existente.parentNode){card.style.cssText=existente.style.cssText;['selecionado','meio','fora-tela'].forEach(function(c){if(existente.classList.contains(c))card.classList.add(c);});existente.parentNode.replaceChild(card,existente);}
 else{var emManutencao=window.RC_JOGOS_EM_ATUALIZACAO&&window.RC_JOGOS_EM_ATUALIZACAO.jesus;
  var palco=document.getElementById(emManutencao?'jogos-manutencao-conteudo':'jogos-conteudo');
  if(palco&&palco.classList.contains('grade-jogos'))palco.insertBefore(card,palco.firstChild);
  else{caixa.style.display='none';caixa.appendChild(card);}}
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
// ===== Jesus fiel a imagem, detalhe por detalhe (David, 28/12/2026) =====
// "Ta indo bem, porem o personagem esta bug / nao fiel imagem
// reconstruido / pode reconstruir fiel imagem, detalhe por
// detalhe, pe, roupa, tudo, cara, rosto, detalhe": o boneco
// desenhado em formas no canvas nao e o Jesus do esboco. Agora o
// personagem E a propria imagem guardada na Pasta Jesus (folha
// 360 melhorada, 4 vistas: costas, perfil, frente, tres quartos),
// recortada com fundo transparente e embutida neste arquivo sob
// demanda (70KB, so baixa ao abrir/baixar o jogo). Rosto, barba,
// cabelo ondulado, tunica longa com dobras, manto vermelho com
// barra dourada, corda com borlas, mangas, maos e sandalias de
// tiras sao os da imagem, sem redesenho. Girar a camera mistura
// a vista mais perto (perfil/tres quartos espelhados pro outro
// lado), apertando de lado entre vistas pra volta 360 nao pular; andar/correr balanca o corpo
// no passo, pular inclina, ajoelhar abaixa, acoes balancam leve.
// Enquanto a imagem carrega (instante, data URI), cai no boneco
// de formas abaixo como reserva.
var JESUS_IMG_360=new Image();
JESUS_IMG_360.src='data:image/webp;base64,'+
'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'+
'YhO0lXMXR3uWBAAAAAAAAA==';
function desenharJesusImagem(ctx,x,y,alt,o){
 if(!JESUS_IMG_360.complete||!JESUS_IMG_360.naturalWidth)return false;
 var rel=(typeof o.angulo==='number')?o.angulo:0;
 var a=Math.abs(rel),sinal=rel<0?-1:1;
 // vistas: 0 costas, 1 perfil (olha pra esquerda), 2 frente,
 // 3 tres quartos. Espelho: perfil/tres quartos pro outro lado.
 var chaves=[[0,0,1],[Math.PI/2,1,-sinal],[3*Math.PI/4,3,sinal>0?1:-1],[Math.PI,2,1]];
 // Vista mais perto, sem fantasma de mistura: entre uma vista e
 // outra o corpo aperta de lado (efeito de virando) e troca no
 // meio do caminho ja apertado.
 var c0=chaves[0],dist=9;
 chaves.forEach(function(c){var d=Math.abs(a-c[0]);if(d<dist){dist=d;c0=c;}});
 var aperto=1-0.22*Math.min(1,dist/(Math.PI/4));
 var passo=o.passo||0,acao=o.acao||(o.orando?'ajoelhar':null);
 var balancoY=0,giro=0,escalaY=1;
 if(o.andando&&!acao){balancoY=-Math.abs(Math.sin(passo))*alt*(o.correndo?0.022:0.014);
  giro=Math.sin(passo)*(o.correndo?0.045:0.028);}
 else if(acao==='ajoelhar')escalaY=0.74;
 else if(acao==='comer')escalaY=0.82;
 else if(acao==='trabalhar'){giro=0.06+Math.sin(J.tempo*9)*0.02;escalaY=0.94;}
 else if(acao==='pegar'||acao==='entregar')giro=0.05;
 else if(o.ensinando||acao)balancoY=Math.sin(J.tempo*2.2)*alt*0.006;
 else balancoY=Math.sin(J.tempo*1.6)*alt*0.004; // respiro
 if(o.pulando)giro+=(o.inclinacao||0)*0.004;
 var altImg=alt*1.02*escalaY,largImg=altImg*(189/420)/escalaY;
 var celula=JESUS_IMG_360.naturalWidth/4;
 function vista(c){
  ctx.save();
  ctx.translate(x,y+balancoY);ctx.rotate(giro);ctx.scale(c[2]*aperto,1);
  ctx.drawImage(JESUS_IMG_360,c[1]*celula,0,celula,JESUS_IMG_360.naturalHeight,
   -largImg/2,-altImg,largImg,altImg);
  ctx.restore();
 }
 vista(c0);
 return true;
}
function desenharBoneco(ctx,x,y,alt,o){
 o=o||{};if(o.jesus&&desenharJesusImagem(ctx,x,y,alt,o))return;
 var u=alt/100;var passo=o.parado?0:(o.passo||0);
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
