// ===== Salve a Ovelha (forca biblica multiplayer) =====
// Desenho aprovado por David (2026-12-26): 1 a 4 jogadores,
// palavra biblica sorteada, tema + dica de versiculo na tela,
// teclado de letras A-Z na tela; cada erro o leao anda um
// passo pra ovelhinha (6 erros = leao pega); quem completar
// a palavra salva a ovelha e ganha +1 ponto no perfil.
// Padroes declarados: 5 palavras por partida com placar;
// acertou a letra joga de novo, errou passa a vez; solo puro
// (1 jogador) ou com bots; salas padrao/criar/abertas/codigo/
// convidar (banner 10s)/Salao/microfone/chat em grupo e
// like-denuncia-bloqueio 24h igual aos outros multiplayer.
// API: window.iniciarJogoSalve(container, callbacks).
// Progresso id 'salve': {faseMaxima, concluiu (partidas
// vencidas), tentativas, pontos, pontosV3, salvas (ovelhas
// salvas = palavras completadas), likesRecebidos,
// ultimaPartidaPontuada, palavrasPontuadas}.
(function(){
'use strict';

var JOGO_ID='salve';
var TITULO='Salve a Ovelha';
var DESCRICAO='A palavra da Bíblia está escondida e o leão vem chegando: acerte as letras e salve a ovelhinha!';
var FINAL_REF='Lucas 15:6';
var SLOGAN='Acerte as letras da palavra da Bíblia antes que o leão pegue a ovelhinha! 🐑';
var MIN_JOGADORES=1, MAX_JOGADORES=4;
var PALAVRAS_POR_PARTIDA=5, ERROS_MAXIMOS=6;

// Banco de palavras conferido com a Biblia: [palavra, tema,
// dica de versiculo com a palavra escondida, referencia].
var BANCO=[
 // Nome biblico
 ['MOISÉS','👤 Nome bíblico','E ___ estendeu a mão sobre o mar, e o Senhor fez retirar o mar.','Êxodo 14:21'],
 ['DAVI','👤 Nome bíblico','Disse ___ ao filisteu: tu vens a mim com espada, e com lança.','1 Samuel 17:45'],
 ['JESUS','👤 Nome bíblico','___ chorou.','João 11:35'],
 ['MARIA','👤 Nome bíblico','E ___ guardava todas estas coisas, conferindo-as em seu coração.','Lucas 2:19'],
 ['PEDRO','👤 Nome bíblico','Tu és ___, e sobre esta pedra edificarei a minha igreja.','Mateus 16:18'],
 ['PAULO','👤 Nome bíblico','Eu, ___, vos rogo pela mansidão e benignidade de Cristo.','2 Coríntios 10:1'],
 ['ABRAÃO','👤 Nome bíblico','E creu ___ no Senhor, e foi-lhe imputado isto por justiça.','Gênesis 15:6'],
 ['JACÓ','👤 Nome bíblico','E ficou ___ só; e lutou com ele um homem, até que a alva subia.','Gênesis 32:24'],
 ['JOSÉ','👤 Nome bíblico','E ___ sonhou um sonho, e contou-o a seus irmãos.','Gênesis 37:5'],
 ['RUTE','👤 Nome bíblico','Disse porém ___: não me instes para que te deixe.','Rute 1:16'],
 ['ESTER','👤 Nome bíblico','E o rei pôs a coroa real na cabeça de ___, e a fez rainha.','Ester 2:17'],
 ['DANIEL','👤 Nome bíblico','E ___ propôs no seu coração não se contaminar com a porção do manjar do rei.','Daniel 1:8'],
 ['JONAS','👤 Nome bíblico','E o Senhor preparou um grande peixe, para que tragasse a ___.','Jonas 1:17'],
 ['NOÉ','👤 Nome bíblico','___ porém achou graça aos olhos do Senhor.','Gênesis 6:8'],
 ['SANSÃO','👤 Nome bíblico','Então o Espírito do Senhor se apossou de ___, e ele despedaçou o leão.','Juízes 14:6'],
 ['SALOMÃO','👤 Nome bíblico','E deu Deus a ___ sabedoria, e muitíssimo entendimento.','1 Reis 4:29'],
 ['ELIAS','👤 Nome bíblico','E ___ subiu ao céu num redemoinho.','2 Reis 2:11'],
 ['ISAÍAS','👤 Nome bíblico','Então disse ___: eis-me aqui, envia-me a mim.','Isaías 6:8'],
 ['JEREMIAS','👤 Nome bíblico','Veio a palavra do Senhor a ___, dizendo: antes que te formasse no ventre, te conheci.','Jeremias 1:4'],
 ['MATEUS','👤 Nome bíblico','Jesus viu um homem, chamado ___, sentado na coletoria.','Mateus 9:9'],
 ['LUCAS','👤 Nome bíblico','Saúda-vos ___, o médico amado.','Colossenses 4:14'],
 ['JOÃO','👤 Nome bíblico','E ___ deu testemunho, dizendo: eu vi o Espírito descer do céu como pomba.','João 1:32'],
 ['TIAGO','👤 Nome bíblico','___, servo de Deus, e do Senhor Jesus Cristo, às doze tribos.','Tiago 1:1'],
 ['ANDRÉ','👤 Nome bíblico','E ___, irmão de Simão Pedro, era um dos dois que ouviram aquilo de João.','João 1:40'],
 ['FELIPE','👤 Nome bíblico','E ___ correndo, ouviu que lia o profeta Isaías.','Atos 8:30'],
 ['TOMÉ','👤 Nome bíblico','Disse-lhe ___: Senhor, nós não sabemos para onde vais.','João 14:5'],
 ['MARTA','👤 Nome bíblico','___ porém andava distraída em muitos serviços.','Lucas 10:40'],
 ['LÁZARO','👤 Nome bíblico','E, tendo dito isto, clamou com grande voz: ___, vem para fora.','João 11:43'],
 ['ZAQUEU','👤 Nome bíblico','E eis que havia ali um homem chamado ___, e era este um chefe dos publicanos.','Lucas 19:2'],
 ['NICODEMOS','👤 Nome bíblico','E havia um homem, dos fariseus, chamado ___, príncipe dos judeus.','João 3:1'],
 ['BARNABÉ','👤 Nome bíblico','Porque ___ era homem bom e cheio do Espírito Santo e de fé.','Atos 11:24'],
 ['TIMÓTEO','👤 Nome bíblico','A ___, meu verdadeiro filho na fé: graça, misericórdia e paz.','1 Timóteo 1:2'],
 ['LÍDIA','👤 Nome bíblico','E uma certa mulher, chamada ___, vendedora de púrpura, da cidade de Tiatira.','Atos 16:14'],
 ['SARA','👤 Nome bíblico','Pela fé também a mesma ___ recebeu a virtude de conceber.','Hebreus 11:11'],
 ['REBECA','👤 Nome bíblico','E ___ levantou os seus olhos, e viu a Isaque.','Gênesis 24:64'],
 ['RAQUEL','👤 Nome bíblico','E ___ era de formoso semblante e formosa à vista.','Gênesis 29:17'],
 ['ANA','👤 Nome bíblico','Então orou ___ e disse: o meu coração se regozija no Senhor.','1 Samuel 2:1'],
 ['SAMUEL','👤 Nome bíblico','E ___ crescia, e o Senhor era com ele.','1 Samuel 3:19'],
 ['SAUL','👤 Nome bíblico','E ___ temia a Davi, porque o Senhor era com ele.','1 Samuel 18:12'],
 ['GOLIAS','👤 Nome bíblico','Então saiu do arraial dos filisteus um homem guerreiro, cujo nome era ___, de Gate.','1 Samuel 17:4'],
 ['ADÃO','👤 Nome bíblico','E chamou o Senhor Deus a ___, e disse-lhe: onde estás?','Gênesis 3:9'],
 ['EVA','👤 Nome bíblico','E chamou Adão o nome de sua mulher ___.','Gênesis 3:20'],
 // Local
 ['BELÉM','📍 Local','E tu, ___, terra de Judá, de modo nenhum és a menor entre as capitais de Judá.','Mateus 2:6'],
 ['NAZARÉ','📍 Local','E, chegando, habitou numa cidade chamada ___.','Mateus 2:23'],
 ['JERUSALÉM','📍 Local','E, quando se aproximou de ___, vendo a cidade, chorou sobre ela.','Lucas 19:41'],
 ['BETÂNIA','📍 Local','E estava enfermo um certo Lázaro, de ___, aldeia de Maria e de Marta.','João 11:1'],
 ['GALILEIA','📍 Local','E Jesus percorria toda a ___, ensinando nas suas sinagogas.','Mateus 4:23'],
 ['JORDÃO','📍 Local','E Jesus, sendo batizado, saiu logo da água do ___.','Mateus 3:16'],
 ['EGITO','📍 Local','Do ___ chamei o meu Filho.','Mateus 2:15'],
 ['CANÁ','📍 Local','E ao terceiro dia fizeram-se umas bodas em ___ da Galileia.','João 2:1'],
 ['JERICÓ','📍 Local','E, entrando Jesus em ___, ia passando.','Lucas 19:1'],
 ['SAMARIA','📍 Local','E era-lhe necessário passar por ___.','João 4:4'],
 ['ANTIOQUIA','📍 Local','E em ___ foram os discípulos, pela primeira vez, chamados cristãos.','Atos 11:26'],
 ['CORINTO','📍 Local','E, depois disto, partiu Paulo de Atenas, e chegou a ___.','Atos 18:1'],
 ['ÉFESO','📍 Local','E chegou a ___, e deixou-os ali.','Atos 18:19'],
 ['ROMA','📍 Local','E assim chegamos a ___.','Atos 28:14'],
 ['ATENAS','📍 Local','E, enquanto Paulo os esperava em ___, o seu espírito se comovia.','Atos 17:16'],
 ['DAMASCO','📍 Local','E, indo no caminho, chegou perto de ___, e subitamente o cercou um resplendor de luz do céu.','Atos 9:3'],
 ['HEBROM','📍 Local','E vieram todos os homens de Israel a Davi, a ___.','1 Crônicas 11:1'],
 ['SINAÍ','📍 Local','E desceu o Senhor sobre o monte ___, sobre o cume do monte.','Êxodo 19:20'],
 ['ARARATE','📍 Local','E repousou a arca sobre os montes de ___.','Gênesis 8:4'],
 ['BABILÔNIA','📍 Local','Junto aos rios de ___, ali nos assentamos e choramos.','Salmos 137:1'],
 ['NÍNIVE','📍 Local','Levanta-te, vai à grande cidade de ___, e clama contra ela.','Jonas 1:2'],
 ['CAFARNAUM','📍 Local','E Jesus entrou em ___, e um centurião chegou junto dele.','Mateus 8:5'],
 ['CESAREIA','📍 Local','E havia em ___ um homem por nome Cornélio.','Atos 10:1'],
 ['TÁRSIS','📍 Local','E Jonas se levantou para fugir para ___, de diante da face do Senhor.','Jonas 1:3'],
 // Objeto
 ['ARCA','🏺 Objeto','Faze para ti uma ___ da madeira de gofer.','Gênesis 6:14'],
 ['FUNDA','🏺 Objeto','E Davi tomou o seu cajado na mão... e a sua ___ na mão.','1 Samuel 17:40'],
 ['CAJADO','🏺 Objeto','A tua vara e o teu ___ me consolam.','Salmos 23:4'],
 ['LÂMPADA','🏺 Objeto','___ para os meus pés é tua palavra, e luz para o meu caminho.','Salmos 119:105'],
 ['ALFORJE','🏺 Objeto','E Davi pôs as cinco pedras lisas no ___ de pastor.','1 Samuel 17:40'],
 ['REDE','🏺 Objeto','E eles, deixando logo as ___s, seguiram-no.','Mateus 4:20'],
 ['BARCO','🏺 Objeto','E, entrando ele no ___, seus discípulos o seguiram.','Mateus 8:23'],
 ['CRUZ','🏺 Objeto','E, levando ele às costas a sua ___, saiu para o lugar chamado Calvário.','João 19:17'],
 ['COROA','🏺 Objeto','E, tecendo uma ___ de espinhos, puseram-lha na cabeça.','Mateus 27:29'],
 ['MANJEDOURA','🏺 Objeto','E deu à luz o seu filho primogênito... e deitou-o numa ___.','Lucas 2:7'],
 ['VASILHA','🏺 Objeto','Vai, pede para ti ___s emprestadas a todos os teus vizinhos.','2 Reis 4:3'],
 ['CÂNTARO','🏺 Objeto','Deixou pois a mulher o seu ___, e foi à cidade.','João 4:28'],
 ['ESPADA','🏺 Objeto','Toma também... a ___ do Espírito, que é a palavra de Deus.','Efésios 6:17'],
 ['ESCUDO','🏺 Objeto','Tomando sobretudo o ___ da fé, com o qual podereis apagar todos os dardos inflamados do maligno.','Efésios 6:16'],
 ['LANÇA','🏺 Objeto','E Saul atirou a ___, dizendo: encravarei a Davi na parede.','1 Samuel 18:11'],
 ['TÚNICA','🏺 Objeto','E, vestindo-o com uma ___ de escarlate... zombaram dele.','Mateus 27:28'],
 ['SANDÁLIA','🏺 Objeto','Não sou digno de desatar a correia da sua ___.','João 1:27'],
 ['PERGAMINHO','🏺 Objeto','E vi na destra do que estava assentado sobre o trono um livro... selado com sete selos. Dica: o livro enrolado é o ___.','Apocalipse 5:1'],
 ['ALTAR','🏺 Objeto','E Noé edificou um ___ ao Senhor.','Gênesis 8:20'],
 ['INCENSO','🏺 Objeto','E abriram os seus tesouros, ofertaram-lhe dádivas: ouro, ___ e mirra.','Mateus 2:11'],
 ['MIRRA','🏺 Objeto','Ofertaram-lhe dádivas: ouro, incenso e ___.','Mateus 2:11'],
 ['OURO','🏺 Objeto','Ofertaram-lhe dádivas: ___, incenso e mirra.','Mateus 2:11'],
 ['TABERNÁCULO','🏺 Objeto','E me farão um santuário, e habitarei no meio deles. Dica: a tenda do Senhor é o ___.','Êxodo 25:8'],
 // Animal
 ['OVELHA','🐑 Animal','Qual de vós é o homem que, tendo cem ___s, e perdendo uma delas, não deixa as noventa e nove?','Lucas 15:4'],
 ['CORDEIRO','🐑 Animal','Eis o ___ de Deus, que tira o pecado do mundo.','João 1:29'],
 ['LEÃO','🦁 Animal','Eis aqui o ___ da tribo de Judá, a raiz de Davi, venceu.','Apocalipse 5:5'],
 ['POMBA','🕊️ Animal','E viu o Espírito de Deus descendo como ___ e pousando sobre ele.','Mateus 3:16'],
 ['PEIXE','🐠 Animal','E preparou o Senhor um grande ___, para que tragasse a Jonas.','Jonas 1:17'],
 ['BURRO','🐴 Animal','Eis que o teu rei vem a ti, manso, e assentado sobre uma jumenta, e um jumentinho. Dica: o animal é o ___.','Mateus 21:5'],
 ['CAVALO','🐴 Animal','E olhei, e eis um ___ branco; e o que estava assentado sobre ele tinha um arco.','Apocalipse 6:2'],
 ['CAMELO','🐫 Animal','É mais fácil passar um ___ pelo fundo de uma agulha do que entrar um rico no reino de Deus.','Mateus 19:24'],
 ['CORVO','🐦‍⬛ Animal','E os ___s lhe traziam pão e carne pela manhã.','1 Reis 17:6'],
 ['SERPENTE','🐍 Animal','Ora, a ___ era mais astuta que todas as alimárias do campo.','Gênesis 3:1'],
 ['LOBO','🐺 Animal','Eis que vos envio como ovelhas ao meio de ___s.','Mateus 10:16'],
 ['RAPOSA','🦊 Animal','As ___s têm covis, e as aves do céu têm ninhos.','Mateus 8:20'],
 ['ÁGUIA','🦅 Animal','Mas os que esperam no Senhor renovarão as suas forças, subirão com asas como ___s.','Isaías 40:31'],
 ['PARDAL','🐦 Animal','Não se vendem dois ___es por um ceitil?','Mateus 10:29'],
 ['GALO','🐓 Animal','Antes que o ___ cante, três vezes me negarás.','Mateus 26:34'],
 ['BOI','🐂 Animal','Não atarás a boca ao ___ quando trilhar.','Deuteronômio 25:4'],
 ['CABRA','🐐 Animal','E porá as ovelhas à sua direita, mas os ___s à esquerda.','Mateus 25:33'],
 ['NOVILHA','🐄 Animal','E tomou uma ___ de três anos... e partiu-os pelo meio.','Gênesis 15:9'],
 ['JUMENTO','🫏 Animal','E achando Jesus um ___inho, assentou-se sobre ele.','João 12:14'],
 ['URSO','🐻 Animal','O teu servo feriu assim o leão como o ___.','1 Samuel 17:36'],
 // Virtude ou sentimento
 ['FÉ','❤️ Virtude ou sentimento','Ora, a ___ é o firme fundamento das coisas que se esperam.','Hebreus 11:1'],
 ['AMOR','❤️ Virtude ou sentimento','O ___ é sofredor, é benigno; o ___ não é invejoso.','1 Coríntios 13:4'],
 ['PAZ','❤️ Virtude ou sentimento','Deixo-vos a ___; a minha ___ vos dou.','João 14:27'],
 ['ALEGRIA','❤️ Virtude ou sentimento','Mas o fruto do Espírito é: amor, ___, paz.','Gálatas 5:22'],
 ['BONDADE','❤️ Virtude ou sentimento','Mas o fruto do Espírito é: amor, alegria, paz, longanimidade, benignidade, ___.','Gálatas 5:22'],
 ['PACIÊNCIA','❤️ Virtude ou sentimento','Sede pacientes na tribulação. Dica: a virtude de esperar sem murmurar é a ___.','Romanos 12:12'],
 ['MANSIDÃO','❤️ Virtude ou sentimento','Bem-aventurados os mansos, porque eles herdarão a terra. Dica: a virtude dos mansos é a ___.','Mateus 5:5'],
 ['HUMILDADE','❤️ Virtude ou sentimento','Deus resiste aos soberbos, mas dá graça aos humildes. Dica: a virtude contrária ao orgulho é a ___.','Tiago 4:6'],
 ['ESPERANÇA','❤️ Virtude ou sentimento','Ora, o Deus de ___ vos encha de todo o gozo e paz em crença.','Romanos 15:13'],
 ['GRAÇA','❤️ Virtude ou sentimento','Porque pela ___ sois salvos, por meio da fé.','Efésios 2:8'],
 ['MISERICÓRDIA','❤️ Virtude ou sentimento','Bem-aventurados os misericordiosos, porque eles alcançarão ___.','Mateus 5:7'],
 ['PERDÃO','❤️ Virtude ou sentimento','E perdoa-nos as nossas dívidas, assim como nós perdoamos aos nossos devedores. Dica: isso é pedir ___.','Mateus 6:12'],
 ['JUSTIÇA','❤️ Virtude ou sentimento','Bem-aventurados os que têm fome e sede de ___, porque eles serão fartos.','Mateus 5:6'],
 ['SANTIDADE','❤️ Virtude ou sentimento','Segui a paz com todos, e a ___, sem a qual ninguém verá o Senhor.','Hebreus 12:14'],
 ['OBEDIÊNCIA','❤️ Virtude ou sentimento','Eis que o obedecer é melhor do que o sacrificar. Dica: a virtude é a ___.','1 Samuel 15:22'],
 ['GRATIDÃO','❤️ Virtude ou sentimento','Em tudo dai graças, porque esta é a vontade de Deus. Dica: dar graças é ___.','1 Tessalonicenses 5:18'],
 // Livro da Biblia
 ['GÊNESIS','📖 Livro da Bíblia','No princípio criou Deus os céus e a terra. (___ 1:1)','Gênesis 1:1'],
 ['ÊXODO','📖 Livro da Bíblia','E estes são os nomes dos filhos de Israel, que entraram no Egito com Jacó. (___ 1:1)','Êxodo 1:1'],
 ['SALMOS','📖 Livro da Bíblia','Bem-aventurado o homem que não anda segundo o conselho dos ímpios. (___ 1:1)','Salmos 1:1'],
 ['PROVÉRBIOS','📖 Livro da Bíblia','O temor do Senhor é o princípio do conhecimento. (___ 1:7)','Provérbios 1:7'],
 ['ATOS','📖 Livro da Bíblia','Fiz o primeiro tratado, ó Teófilo, acerca de tudo o que Jesus começou a fazer e a ensinar. (___ 1:1)','Atos 1:1'],
 ['ROMANOS','📖 Livro da Bíblia','Porque não me envergonho do evangelho de Cristo. (___ 1:16)','Romanos 1:16'],
 ['HEBREUS','📖 Livro da Bíblia','Havendo Deus antigamente falado muitas vezes aos pais, pelos profetas, a nós falou-nos nestes últimos dias pelo Filho. (___ 1:1)','Hebreus 1:1'],
 ['APOCALIPSE','📖 Livro da Bíblia','Revelação de Jesus Cristo, a qual Deus lhe deu. (___ 1:1)','Apocalipse 1:1'],
 ['LEVÍTICO','📖 Livro da Bíblia','E chamou o Senhor a Moisés, e falou com ele da tenda da congregação. (___ 1:1)','Levítico 1:1'],
 ['NÚMEROS','📖 Livro da Bíblia','E falou o Senhor a Moisés no deserto de Sinai, na tenda da congregação. (___ 1:1)','Números 1:1'],
 ['DEUTERONÔMIO','📖 Livro da Bíblia','Estas são as palavras que Moisés falou a todo o Israel. (___ 1:1)','Deuteronômio 1:1'],
 ['JOSUÉ','📖 Livro da Bíblia','E sucedeu, depois da morte de Moisés, servo do Senhor, que falou o Senhor a Josué. (___ 1:1)','Josué 1:1'],
 ['JUÍZES','📖 Livro da Bíblia','E sucedeu, depois da morte de Josué, que os filhos de Israel perguntaram ao Senhor. (___ 1:1)','Juízes 1:1'],
 ['REIS','📖 Livro da Bíblia','E sendo o rei Davi já velho e entrado em dias, cobriam-no de vestes, porém não se aquentava. (1 ___ 1:1)','1 Reis 1:1'],
 ['CRÔNICAS','📖 Livro da Bíblia','Adão, Sete, Enos, Cainã, Maalaleel, Jerede. (1 ___ 1:1)','1 Crônicas 1:1'],
 ['ESDRAS','📖 Livro da Bíblia','E, no primeiro ano de Ciro, rei da Pérsia, para que se cumprisse a palavra do Senhor. (___ 1:1)','Esdras 1:1'],
 ['NEEMIAS','📖 Livro da Bíblia','As palavras de Neemias, filho de Hacalias. (___ 1:1)','Neemias 1:1'],
 ['JÓ','📖 Livro da Bíblia','Havia um homem na terra de Uz, cujo nome era Jó. (___ 1:1)','Jó 1:1'],
 ['ECLESIASTES','📖 Livro da Bíblia','Palavras do Pregador, filho de Davi, rei em Jerusalém. (___ 1:1)','Eclesiastes 1:1'],
 ['LAMENTAÇÕES','📖 Livro da Bíblia','Como se assenta solitária aquela cidade, antes tão populosa! (___ 1:1)','Lamentações 1:1'],
 ['EZEQUIEL','📖 Livro da Bíblia','E aconteceu no trigésimo ano... que se abriram os céus, e eu vi visões de Deus. (___ 1:1)','Ezequiel 1:1'],
 ['OSEIAS','📖 Livro da Bíblia','Palavra do Senhor que foi dita a Oseias, filho de Beeri. (___ 1:1)','Oseias 1:1'],
 ['JOEL','📖 Livro da Bíblia','Palavra do Senhor que foi dirigida a Joel, filho de Petuel. (___ 1:1)','Joel 1:1'],
 ['AMÓS','📖 Livro da Bíblia','Palavras de Amós, que foi entre os pastores de Tecoa. (___ 1:1)','Amós 1:1'],
 ['MIQUEIAS','📖 Livro da Bíblia','Palavra do Senhor que veio a Miqueias, o morastita. (___ 1:1)','Miqueias 1:1'],
 ['NAUM','📖 Livro da Bíblia','Peso de Nínive. Livro da visão de Naum, o elcosita. (___ 1:1)','Naum 1:1'],
 ['HABACUQUE','📖 Livro da Bíblia','O peso que viu o profeta Habacuque. (___ 1:1)','Habacuque 1:1'],
 ['SOFONIAS','📖 Livro da Bíblia','Palavra do Senhor, que veio a Sofonias. (___ 1:1)','Sofonias 1:1'],
 ['AGEU','📖 Livro da Bíblia','No ano segundo do rei Dario, no sexto mês, veio a palavra do Senhor, por intermédio do profeta Ageu. (___ 1:1)','Ageu 1:1'],
 ['ZACARIAS','📖 Livro da Bíblia','No oitavo mês do segundo ano de Dario, veio a palavra do Senhor ao profeta Zacarias. (___ 1:1)','Zacarias 1:1'],
 ['MALAQUIAS','📖 Livro da Bíblia','Peso da palavra do Senhor contra Israel, pelo ministério de Malaquias. (___ 1:1)','Malaquias 1:1']
];
var LETRAS='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
// Arte propria gerada p/ o jogo (sem marca d'agua), fundo
// transparente, leve p/ A12: leao 16,9 KB + ovelha 10,1 KB
// em webp, embutidos em data URI (publicacao so aceita texto).
var IMG_LEAO='data:image/webp;base64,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';
var IMG_OVELHA='data:image/webp;base64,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';

var FREQUENCIA_LETRAS='AEOSRINDMUTCLPVGHQBFZJXKWY';
var BOTS=[
 {nome:'Maria',emoji:'🌸'},{nome:'João',emoji:'🐟'},
 {nome:'Ana',emoji:'🕊️'},{nome:'Lucas',emoji:'📜'},
 {nome:'Sara',emoji:'⭐'},{nome:'Tiago',emoji:'⚓'},
 {nome:'Lídia',emoji:'🧵'},{nome:'Elias',emoji:'🔥'}
];
var EMOJIS_JOGADOR=['😀','😎','🤠','🥸'];
var SALAS_PADRAO=[
 {codigo:'PADRAO1',nome:'Sala Belém',emoji:'⭐'},
 {codigo:'PADRAO2',nome:'Sala Nazaré',emoji:'🏠'},
 {codigo:'PADRAO3',nome:'Sala Jerusalém',emoji:'🕊️'},
 {codigo:'PADRAO4',nome:'Sala Betânia',emoji:'🌿'}
];
var FRASES_BOT=[
 'Essa letra eu acho que tem! 🤔','Corre, ovelhinha! 🐑',
 'O leão tá chegando... 🦁','Boa letra!',
 'Pensa na dica do versículo 📖','Glória a Deus! 🙌',
 'Será que tem essa letra?','Não deixa o leão pegar ela!',
 'Quase lá, gente! 🙏','Que palavra é essa, meu Deus 😄'
];
var E=null;
function el(tag,classe,texto){
 var e=document.createElement(tag);
 if(classe) e.className=classe;
 if(texto!==undefined) e.textContent=texto;
 return e;
}
function embaralhar(lista){
 var a=lista.slice();
 for(var i=a.length-1;i>0;i--){
  var j=Math.floor(Math.random()*(i+1));
  var t=a[i]; a[i]=a[j]; a[j]=t;
 }
 return a;
}
function escolher(lista){ return lista[Math.floor(Math.random()*lista.length)]; }
function normalizar(texto){
 return String(texto||'').toLowerCase()
  .normalize('NFD').replace(/[\u0300-\u036f]/g,'')
  .replace(/[^a-z0-9]/g,'').trim();
}
function contemOfensa(texto){
 if(typeof contemPalavrao==='function'){
  try{ return !!contemPalavrao(texto); }catch(e){}
 }
 var limpo=' '+normalizar(texto)+' ';
 return ['porra','caralho','merda','puta','foda','buceta',
  'cacete','babaca','otario','vagabunda','piranha']
  .some(function(p){ return limpo.indexOf(p)>=0; });
}

var CSS_SALVE=[
'.jsalve-tela{position:fixed;inset:0;z-index:999;overflow:hidden;overscroll-behavior:none;touch-action:manipulation;display:flex;flex-direction:column;font-family:Poppins,Noto Color Emoji,Segoe UI Emoji,Apple Color Emoji,Arial,sans-serif;background:linear-gradient(180deg,#123a6d,#1b5fae);color:#fff}',
'.jsalve-tela button,.jsalve-tela input,.jsalve-tela textarea{font-family:inherit;font-weight:600;touch-action:manipulation}',
'.jsalve-topo{display:flex;align-items:center;gap:8px;padding:10px 12px;flex:none}',
'.jsalve-titulo{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.2}',
'.jsalve-titulo b{font-size:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.jsalve-subtitulo{font-size:11.5px;opacity:.85;font-weight:700}',
'.jsalve-btn-redondo{width:44px;height:44px;flex:none;border-radius:50%;border:2px solid rgba(255,255,255,.7);background:rgba(255,255,255,.94);color:#123a6d;font-size:17px;cursor:pointer;line-height:1}',
'.jsalve-btn-redondo.jsalve-mic-ligado{background:#2e8a4f;color:#fff;border-color:#bff0cf}',
'.jsalve-corpo{flex:1;min-height:0;display:flex;flex-direction:column;overflow:auto;overscroll-behavior:contain;padding:4px 12px 16px;box-sizing:border-box;-webkit-overflow-scrolling:touch}',
'.jsalve-cartao{background:rgba(255,255,255,.97);color:#173a5e;border-radius:18px;padding:16px;max-width:620px;margin:8px auto;box-shadow:0 8px 20px rgba(4,25,50,.35);box-sizing:border-box;overflow-wrap:break-word}',
'.jsalve-cartao h3{margin:2px 0 8px;font-size:19px;color:#123a6d}',
'.jsalve-tag{letter-spacing:2px;font-size:11.5px;font-weight:800;color:#1b5fae;margin:0}',
'.jsalve-texto{font-size:14.5px;line-height:1.55}',
'.jsalve-objetivo{font-size:13.5px;color:#b45f06;font-weight:bold;line-height:1.5}',
'.jsalve-slogan{font-size:15px;line-height:1.5;font-weight:700;color:#123a6d}',
'.jsalve-slogan-topo{max-width:620px;margin:2px auto 8px;text-align:center;font-weight:700;font-size:13.5px;line-height:1.45}',
'.jsalve-linha-botoes{display:flex;gap:10px;flex-wrap:wrap;margin-top:14px}',
'.jsalve-linha-botoes button{flex:1;min-width:min(140px,100%);border:0;border-radius:12px;padding:15px 16px;font-size:15px;font-weight:bold;cursor:pointer;color:#fff;overflow-wrap:break-word;white-space:normal}',
'.jsalve-azul{background:#1a73c9}.jsalve-vermelho{background:#c92b3a}.jsalve-amarelo{background:#f6c453;color:#5c3405!important}.jsalve-preto{background:#111}.jsalve-verde{background:#2e8a4f}.jsalve-cinza{background:#5b6b7c}',
'.jsalve-linha-botoes button:disabled{opacity:.55;cursor:default}',
'.jsalve-chips{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}',
'.jsalve-chip{border:2px solid #bcd3ee;background:#eef4fb;color:#123a6d;border-radius:999px;padding:9px 16px;font-size:14px;cursor:pointer}',
'.jsalve-chip.ativo{background:#1b5fae;color:#fff;border-color:#1b5fae}',
'.jsalve-codigo{font-size:32px;font-weight:800;letter-spacing:6px;text-align:center;color:#123a6d;background:#eef4fb;border:2px dashed #7fb0e0;border-radius:16px;padding:12px;margin:10px 0}',
'.jsalve-entrada-codigo{flex:1;min-width:0;box-sizing:border-box;text-align:center;font-size:20px;letter-spacing:5px;text-transform:uppercase;border:2px solid #bcd3ee;border-radius:14px;padding:13px}',
'.jsalve-codigo-linha{display:flex;gap:10px;margin-top:12px}',
'.jsalve-codigo-linha button{border:0;border-radius:14px;padding:13px 16px;font-size:14.5px;font-weight:800;cursor:pointer}',
'.jsalve-pesquisar-painel{margin-top:4px}',
'.jsalve-linha-botoes button.jsalve-jogar-grande{padding:18px 16px;font-size:19px;border-radius:14px}',
'.jsalve-tela:has(.jsalve-sala-padrao-wrap) .jsalve-topo{display:none}',
'.jsalve-sala-padrao-wrap{max-width:620px;width:100%;margin:0 auto;box-sizing:border-box}',
'.jsalve-sala-topo{display:flex;align-items:center;gap:10px;padding:8px 2px 2px}',
'.jsalve-sala-btn{width:46px;height:46px;flex:none;border-radius:50%;border:0;background:rgba(255,255,255,.96);color:#14532d;font-size:22px;font-weight:900;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.25);line-height:1}',
'.jsalve-sala-titulo{flex:1;min-width:0;text-align:center;line-height:1.2}',
'.jsalve-sala-titulo b{display:block;font-size:21px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.jsalve-sala-slogan{display:block;font-size:12px;font-weight:700;opacity:.92;margin-top:2px}',
'.jsalve-sala-pill{display:flex;justify-content:center;margin:8px auto 2px}',
'.jsalve-sala-pill span{background:rgba(255,255,255,.92);color:#14532d;border-radius:999px;padding:7px 16px;font-size:13.5px;font-weight:800;box-shadow:0 3px 10px rgba(0,0,0,.2);max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.jsalve-tela .jsalve-corpo .jsalve-mesa-redonda{position:relative;width:min(94vw,440px);aspect-ratio:1;margin:14px auto 8px;border-radius:50%;background:radial-gradient(circle at 50% 42%,#2e8a4f 0,#14532d 72%);border:6px solid #d4af37;box-shadow:inset 0 0 0 3px rgba(255,255,255,.35),inset 0 18px 34px rgba(0,0,0,.35),0 12px 28px rgba(0,0,0,.35);display:block}',
'.jsalve-mesa-redonda .jsalve-coluna-assentos{display:contents}',
'.jsalve-tela .jsalve-corpo .jsalve-mesa-redonda .jsalve-centro-mesa{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:36%;aspect-ratio:1;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(246,196,83,.65);display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:46px;line-height:1.1;color:#fff;min-width:0;padding:0}',
'.jsalve-mesa-redonda .jsalve-centro-mesa span{font-size:11px;font-weight:900;letter-spacing:3px;color:#ffd54f}',
'.jsalve-tela .jsalve-corpo .jsalve-mesa-redonda .jsalve-assento{position:absolute;transform:translate(-50%,-50%);width:82px;background:transparent;border:0;color:#fff;padding:2px;text-align:center;cursor:pointer;box-shadow:none}',
'.jsalve-mesa-redonda .jsalve-assento:disabled{opacity:1;cursor:default}',
'.jsalve-mesa-redonda .jsalve-avatar{width:58px;height:58px;font-size:28px;border:3px solid #fff;box-shadow:0 5px 14px rgba(0,0,0,.35)}',
'.jsalve-mesa-redonda .jsalve-assento.vazio .jsalve-avatar{background:rgba(255,255,255,.16);border:2px dashed rgba(255,255,255,.85);color:#fff;font-size:30px;font-weight:900;box-shadow:none}',
'.jsalve-mesa-redonda .jsalve-assento.meu .jsalve-avatar{border-color:#f6c453;box-shadow:0 0 0 3px rgba(246,196,83,.8)}',
'.jsalve-mesa-redonda .jsalve-nome{color:#fff;font-size:12.5px;font-weight:800;text-shadow:0 1px 5px rgba(0,0,0,.65);max-width:82px;margin:3px auto 0}',
'.jsalve-assento-status{display:inline-block;margin-top:2px;border-radius:999px;padding:2px 10px;font-size:11px;font-weight:900;background:rgba(255,255,255,.88);color:#14532d}',
'.jsalve-assento-status.pronto{background:#22b573;color:#fff}',
'.jsalve-assento-status.fechado{background:rgba(0,0,0,.45);color:#fff}',
'.jsalve-sala-acoes{max-width:620px;margin:8px auto;width:100%;box-sizing:border-box}',
'.jsalve-sala-dupla{display:flex;gap:10px}',
'.jsalve-sala-dupla button{flex:1;min-width:0;border:0;border-radius:14px;padding:15px 10px;background:rgba(255,255,255,.96);color:#14532d;font-size:15px;font-weight:900;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.22);overflow-wrap:break-word}',
'.jsalve-sala-dupla button.ativo{background:#d9f2e3;box-shadow:inset 0 0 0 2px #22b573}',
'.jsalve-sala-dupla button:disabled{opacity:.65;cursor:default}',
'.jsalve-iniciar-grande{display:block;width:100%;border:0;border-radius:16px;padding:19px 14px;margin-top:12px;background:linear-gradient(180deg,#ffd54f,#f2a81d);color:#5c3405;font-size:20px;font-weight:900;cursor:pointer;box-shadow:0 8px 20px rgba(0,0,0,.3)}',
'.jsalve-iniciar-grande:disabled{opacity:.65;cursor:default}',
'.jsalve-chat-sala{background:rgba(255,255,255,.97);color:#173a5e;border-radius:18px;padding:13px 14px;margin-top:12px;box-shadow:0 8px 20px rgba(0,0,0,.28);box-sizing:border-box}',
'.jsalve-chat-sala h4{margin:0 0 8px;font-size:15px;color:#14532d}',
'.jsalve-chat-sala-msgs{display:flex;flex-direction:column;gap:6px;max-height:132px;overflow:auto;-webkit-overflow-scrolling:touch}',
'.jsalve-chat-sala-msg{background:#eef4fb;border-radius:12px;padding:7px 11px;font-size:13.5px;line-height:1.4;overflow-wrap:break-word;align-self:flex-start;max-width:92%}',
'.jsalve-chat-sala-msg.minha{background:#fff3cf;align-self:flex-end}',
'.jsalve-chat-sala-msg b{color:#2e8a4f}',
'.jsalve-chat-sala-vazio{font-size:13px;font-weight:700;color:#5b6b7f;text-align:center;padding:4px}',
'.jsalve-chat-sala-barra{display:flex;gap:8px;align-items:center;margin-top:10px}',
'.jsalve-chat-sala-barra input{flex:1;min-width:0;box-sizing:border-box;border:1px solid #cfd9e6;border-radius:999px;padding:12px 15px;font-size:16px;outline:0}',
'.jsalve-chat-sala-enviar{width:46px;height:46px;flex:none;border:0;border-radius:50%;background:#2e8a4f;color:#fff;font-size:17px;font-weight:900;cursor:pointer}',
'.jsalve-chat-sala-mic{width:46px;height:46px;flex:none;border:1px solid #cfd9e6;border-radius:50%;background:#fff;font-size:19px;cursor:pointer;line-height:1}',
'.jsalve-chat-sala-aviso{font-size:12.5px;font-weight:800;color:#c92b3a;margin-top:7px}',
'.jsalve-sala-info{text-align:center;font-size:13px;font-weight:800;margin:8px 4px 0;text-shadow:0 1px 5px rgba(0,0,0,.45)}',
'.jsalve-sala-codigo{font-size:30px;font-weight:900;letter-spacing:6px;text-align:center;background:rgba(255,255,255,.94);color:#14532d;border:2px dashed #d4af37;border-radius:16px;padding:10px;margin:10px auto 0;max-width:320px}',
'.jsalve-sala-tamanho{display:flex;gap:7px;flex-wrap:wrap;justify-content:center;margin-top:10px}',
'.jsalve-sala-sair{display:block;margin:12px auto 2px;border:0;background:none;color:#fff;font-size:14px;font-weight:800;text-decoration:underline;cursor:pointer;padding:8px}',
'.jsalve-mesa-redonda .jsalve-assento[data-assento="1"]{left:18%;top:18%}',
'.jsalve-mesa-redonda .jsalve-assento[data-assento="2"]{left:18%;top:82%}',
'.jsalve-mesa-redonda .jsalve-assento[data-assento="3"]{left:82%;top:18%}',
'.jsalve-mesa-redonda .jsalve-assento[data-assento="4"]{left:82%;top:82%}',
'.jsalve-partida-padrao{display:flex;justify-content:center;margin:4px auto 0}',
'.jsalve-partida-padrao span{background:rgba(255,255,255,.94);color:#14532d;border-radius:999px;padding:6px 16px;font-size:14px;font-weight:900;box-shadow:0 3px 10px rgba(0,0,0,.22)}',
'.jsalve-cena{max-width:620px;width:100%;margin:6px auto;box-sizing:border-box}',
'.jsalve-palavra{display:flex;justify-content:center;gap:6px;flex-wrap:wrap}',
'.jsalve-lacuna{font-size:30px;font-weight:900;min-width:34px;text-align:center}',
'.jsalve-teclado{display:grid;grid-template-columns:repeat(7,1fr);gap:7px;max-width:620px;width:100%;margin:8px auto;box-sizing:border-box}',
'.jsalve-letra{padding:13px 0;font-size:17px;font-weight:900;border-radius:11px}',
'.jsalve-letra.certa{background:#22b573;color:#fff}',
'.jsalve-letra.errada{background:#c92b3a;color:#fff;text-decoration:line-through}',
'.jsalve-salas-padrao{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0 4px}',
'.jsalve-sala-padrao{border:2px solid #bcd3ee;background:linear-gradient(160deg,#ffffff,#eef4fb);color:#123a6d;border-radius:16px;padding:14px 10px;cursor:pointer;text-align:center;overflow-wrap:break-word}',
'.jsalve-sala-padrao:active{transform:scale(.98)}',
'.jsalve-sala-emoji{display:block;font-size:28px;line-height:1.15}',
'.jsalve-sala-nome{display:block;font-size:15px;font-weight:800;margin-top:4px}',
'.jsalve-sala-dentro{display:block;font-size:12.5px;font-weight:700;color:#1b5fae;margin-top:3px}',
'.jsalve-sala-entrar{display:inline-block;margin-top:8px;background:#2e8a4f;color:#fff;border-radius:999px;padding:6px 16px;font-size:14px;font-weight:800}',
'.jsalve-salas-abertas{display:flex;flex-direction:column;gap:9px;margin-top:10px}',
'.jsalve-sala-aberta{display:flex;align-items:center;gap:10px;width:100%;box-sizing:border-box;border:2px solid #bcd3ee;background:#eef4fb;color:#123a6d;border-radius:14px;padding:12px;cursor:pointer;text-align:left;overflow-wrap:break-word}',
'.jsalve-sala-aberta .jsalve-cresce{flex:1;min-width:0;display:flex;flex-direction:column}',
'.jsalve-sala-aberta .jsalve-cresce span{font-size:12.5px;font-weight:700;color:#1b5fae}',
'.jsalve-mesa{display:flex;gap:8px;max-width:620px;margin:8px auto;align-items:stretch}',
'.jsalve-coluna-assentos{flex:1;display:flex;flex-direction:column;gap:8px;min-width:0}',
'.jsalve-centro-mesa{flex:none;width:64px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:30px;background:rgba(255,255,255,.14);border:2px dashed rgba(255,255,255,.45);border-radius:18px}',
'.jsalve-centro-mesa span{font-size:10px;font-weight:800;letter-spacing:2px}',
'.jsalve-assento{border:2px solid rgba(255,255,255,.5);background:rgba(255,255,255,.94);color:#123a6d;border-radius:14px;padding:8px 4px;cursor:pointer;text-align:center;min-width:0}',
'.jsalve-assento.vazio{background:rgba(255,255,255,.16);color:#fff;border-style:dashed}',
'.jsalve-assento.meu{border-color:#f6c453;box-shadow:0 0 0 3px rgba(246,196,83,.65)}',
'.jsalve-assento:disabled{opacity:.75;cursor:default}',
'.jsalve-avatar{position:relative;width:46px;height:46px;margin:0 auto;border-radius:50%;background:linear-gradient(160deg,#fff,#dbeafe);border:3px solid rgba(255,255,255,.9);display:flex;align-items:center;justify-content:center;font-size:22px}',
'.jsalve-num{position:absolute;top:-5px;left:-5px;background:#123a6d;color:#fff;border:2px solid #fff;border-radius:50%;width:20px;height:20px;font-size:11px;font-weight:800;display:flex;align-items:center;justify-content:center}',
'.jsalve-nome{font-size:11.5px;font-weight:700;margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.jsalve-bots-rotulo{font-weight:800;font-size:14px;margin:14px 0 2px;color:#123a6d}',
// Partida: uma tela so, sem rolar.
'.jsalve-partida{flex:1;min-height:0;display:flex;flex-direction:column;padding:0 10px;box-sizing:border-box;max-width:620px;width:100%;margin:0 auto}',
'.jsalve-linha-topo{display:flex;align-items:center;gap:6px;padding:8px 0;flex:none;font-size:12.5px;font-weight:800}',
'.jsalve-pill{background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.4);border-radius:999px;padding:5px 10px;white-space:nowrap}',
'.jsalve-letra-selo{background:#f6c453;color:#5c3405;border-radius:50%;width:32px;height:32px;flex:none;display:flex;align-items:center;justify-content:center;font-size:17px;font-weight:900}',
'.jsalve-menu-btn{margin-left:auto;width:44px;height:44px;flex:none;border-radius:50%;border:1px solid rgba(20,30,45,.14);background:rgba(255,255,255,.97);color:#14181f;font-size:19px;font-weight:900;cursor:pointer;line-height:1;box-shadow:0 4px 16px rgba(0,0,0,.22)}',
'.jsalve-roleta-caixa{flex:none;display:flex;flex-direction:column;align-items:center;gap:6px;padding:8px 0 2px}',
'.jsalve-roleta{position:relative;width:92px;height:92px;border-radius:50%;background:conic-gradient(#f6c453 0 45deg,#e4572e 45deg 90deg,#2ea36b 90deg 135deg,#7b5ea7 135deg 180deg,#f6c453 180deg 225deg,#e4572e 225deg 270deg,#2ea36b 270deg 315deg,#7b5ea7 315deg 360deg);box-shadow:0 8px 18px rgba(4,25,50,.4),inset 0 0 0 5px #fff;transform:perspective(320px) rotateX(16deg);transition:transform 2s cubic-bezier(.15,.8,.25,1)}',
'.jsalve-roleta-letra{position:absolute;inset:21px;background:#fff;color:#123a6d;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:34px;font-weight:900;box-shadow:inset 0 0 0 3px #f6c453}',
'.jsalve-roleta-texto{font-size:13px;font-weight:800;opacity:.92}',
'.jsalve-grade{flex:1;min-height:0;display:grid;grid-template-columns:1fr 1fr;gap:8px;align-content:start;padding:6px 0}',
'.jsalve-campo{background:#fff;border-radius:13px;padding:7px 10px;box-sizing:border-box;border:3px solid transparent;min-width:0}',
'.jsalve-campo small{display:block;color:#5b6b7f;font-size:10.5px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.jsalve-campo input{width:100%;box-sizing:border-box;border:0;outline:0;padding:2px 0;font-size:16px;font-weight:800;color:#123a6d;background:transparent}',
'.jsalve-campo input::placeholder{color:#9aa7b5;font-weight:600;font-size:13.5px}',
'.jsalve-campo.foco{border-color:#f6c453}',
'.jsalve-campo.erro{border-color:#e4572e}',
'.jsalve-aviso{min-height:20px;flex:none;text-align:center;font-size:13px;font-weight:800;color:#ffe1a8;padding:2px 4px}',
'.jsalve-baixo{flex:none;height:min(36dvh,320px);display:flex;flex-direction:column;gap:10px;padding:6px 0 calc(10px + env(safe-area-inset-bottom));box-sizing:border-box}',
'.jsalve-stop-btn{flex:1;border:0;border-radius:22px;background:#d7263d;color:#fff;font-size:34px;font-weight:900;letter-spacing:2px;cursor:pointer;box-shadow:0 8px 18px rgba(4,25,50,.4)}',
'.jsalve-stop-btn:disabled{opacity:.45;cursor:default}',
'.jsalve-stop-btn:active:not(:disabled){transform:scale(.985)}',
'.jsalve-chat-btn{flex:none;border:0;border-radius:999px;background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.45);color:#fff;padding:12px;font-size:14.5px;font-weight:800;cursor:pointer}',
'.jsalve-recolher{display:none;flex:none;border:0;border-radius:999px;background:#f6c453;color:#5c3405;padding:11px 16px;font-size:14.5px;font-weight:900;cursor:pointer}',
'.jsalve-teclado-aberto .jsalve-baixo{height:auto}',
'.jsalve-teclado-aberto .jsalve-stop-btn,.jsalve-teclado-aberto .jsalve-chat-btn{display:none}',
'.jsalve-teclado-aberto .jsalve-recolher{display:block}',
'.jsalve-teclado-aberto .jsalve-campo{padding:4px 9px}',
'.jsalve-placar{display:flex;gap:6px;overflow-x:auto;flex:none;padding:2px 0 6px;-webkit-overflow-scrolling:touch}',
'.jsalve-placar-item{flex:none;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.35);border-radius:999px;padding:4px 10px;font-size:12px;font-weight:800;white-space:nowrap}',
'.jsalve-placar-item.eu{border-color:#f6c453;color:#ffe1a8}',
'.jsalve-juiz{flex:1;min-height:0;overflow:auto;padding:4px 0 10px;-webkit-overflow-scrolling:touch}',
'.jsalve-juiz-tema{text-align:center;font-size:19px;font-weight:900;margin:4px 0}',
'.jsalve-juiz-conta{text-align:center;font-size:13px;font-weight:800;opacity:.9;margin-bottom:8px}',
'.jsalve-juiz-linha{display:flex;align-items:center;gap:9px;background:#fff;color:#123a6d;border-radius:13px;padding:9px 12px;margin-bottom:7px}',
'.jsalve-juiz-linha .jsalve-avatar{width:36px;height:36px;font-size:18px;flex:none;margin:0}',
'.jsalve-juiz-info{flex:1;min-width:0}',
'.jsalve-juiz-nome{font-size:12px;font-weight:800;color:#5b6b7f;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.jsalve-juiz-resposta{font-size:16px;font-weight:900;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.jsalve-juiz-pontos{flex:none;font-size:15px;font-weight:900}',
'.jsalve-juiz-pontos.vale{color:#2e8a4f}.jsalve-juiz-pontos.repetiu{color:#b45f06}.jsalve-juiz-pontos.nao{color:#c92b3a}',
'.jsalve-fim-lista{display:flex;flex-direction:column;gap:8px;margin:10px 0}',
'.jsalve-fim-linha{display:flex;align-items:center;gap:10px;background:#eef4fb;border-radius:14px;padding:10px 12px;color:#123a6d}',
'.jsalve-fim-linha.campeao{background:#fff3cf;border:2px solid #f6c453}',
'.jsalve-fim-info{flex:1;min-width:0}',
'.jsalve-fim-nome{font-weight:900;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.jsalve-fim-sub{font-size:12px;font-weight:700;color:#5b6b7f}',
'.jsalve-avaliacao-botoes{display:flex;flex-direction:column;gap:6px;flex:none}',
'.jsalve-like,.jsalve-denunciar{border:0;border-radius:999px;padding:8px 12px;font-size:12.5px;font-weight:800;cursor:pointer;color:#fff}',
'.jsalve-like{background:#2e8a4f}.jsalve-denunciar{background:#c92b3a}',
'.jsalve-like:disabled,.jsalve-denunciar:disabled{opacity:.55;cursor:default}',
'.jsalve-bloqueio-tempo{font-size:34px;font-weight:900;text-align:center;color:#c92b3a;margin:10px 0}',
// Chat em grupo: janela branca ocupando a tela, teclado embaixo.
'.jsalve-chat-janela{position:fixed;inset:0;z-index:1001;background:#fff;color:#173a5e;display:flex;flex-direction:column;font-family:Poppins,Noto Color Emoji,Segoe UI Emoji,Apple Color Emoji,Arial,sans-serif}',
'.jsalve-chat-topo{display:flex;align-items:center;gap:8px;padding:12px 14px;border-bottom:1px solid #e3ebf5;flex:none}',
'.jsalve-chat-topo b{flex:1;font-size:16px;color:#123a6d}',
'.jsalve-chat-x{width:38px;height:38px;flex:none;border-radius:50%;border:0;background:#eef2f7;color:#123a6d;font-size:17px;font-weight:900;cursor:pointer}',
'.jsalve-chat-msgs{flex:1;min-height:0;overflow:auto;padding:12px 14px;display:flex;flex-direction:column;gap:8px;-webkit-overflow-scrolling:touch}',
'.jsalve-msg{background:#eef4fb;border-radius:14px;padding:8px 12px;font-size:14px;line-height:1.45;max-width:88%;overflow-wrap:break-word;align-self:flex-start}',
'.jsalve-msg.minha{background:#fff3cf;align-self:flex-end}',
'.jsalve-msg.sistema{background:#f2f2f2;color:#5b6b7f;align-self:center;font-size:12.5px;font-weight:700;text-align:center}',
'.jsalve-msg-nome{border:0;background:none;padding:0;font-size:12px;font-weight:900;color:#1b5fae;cursor:pointer;display:block}',
'.jsalve-msg.minha .jsalve-msg-nome{color:#b45f06;cursor:default}',
'.jsalve-chat-barra{display:flex;gap:8px;align-items:center;padding:10px 12px calc(10px + env(safe-area-inset-bottom));border-top:1px solid #e3ebf5;flex:none}',
'.jsalve-chat-barra input{flex:1;min-width:0;border:1px solid #cfd9e6;border-radius:999px;padding:12px 15px;font-size:16px;outline:0}',
'.jsalve-chat-enviar{width:44px;height:44px;flex:none;border:0;border-radius:50%;background:#1b5fae;color:#fff;font-size:17px;font-weight:900;cursor:pointer}',
'.jsalve-chat-aviso{flex:none;text-align:center;font-size:12.5px;font-weight:800;color:#c92b3a;min-height:0;padding:0 12px}',
'.jsalve-painel-fundo{position:fixed;inset:0;z-index:1002;background:rgba(6,25,48,.62);display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box}',
'.jsalve-painel{background:#fff;color:#173a5e;border-radius:20px;padding:18px;max-width:480px;width:100%;max-height:88dvh;overflow:auto;box-sizing:border-box}',
'.jsalve-painel h3{margin:2px 0 8px;color:#123a6d;font-size:19px}',
'.jsalve-regras-texto{font-size:14.5px;line-height:1.6}',
'.jsalve-menu-item{display:block;width:100%;border:0;border-radius:13px;padding:15px 16px;margin-top:9px;font-size:15.5px;font-weight:800;cursor:pointer;color:#fff;text-align:left}',
'.jsalve-motivo-chips{display:flex;gap:7px;flex-wrap:wrap;margin:10px 0}',
'.jsalve-motivo-chips button{border:2px solid #bcd3ee;background:#eef4fb;color:#123a6d;border-radius:999px;padding:8px 13px;font-size:13px;font-weight:800;cursor:pointer}',
'.jsalve-painel textarea{width:100%;box-sizing:border-box;border:2px solid #bcd3ee;border-radius:14px;padding:12px;font-size:15px;font-family:inherit}',
'.jsalve-aviso-voz{flex:none;margin:0 12px 10px;background:rgba(255,243,207,.97);color:#5c3405;border-radius:13px;padding:10px 13px;font-size:13.5px;font-weight:700;line-height:1.45}',
'@keyframes jsalve-pop{0%{transform:scale(.5)}70%{transform:scale(1.15)}100%{transform:scale(1)}}',
'.jsalve-pop{animation:jsalve-pop .35s ease}',
'.jsalve-tela{background:linear-gradient(180deg,#123a6b,#0d2a4d)}',
'.jsalve-mesa-jogo{flex:1;min-height:0;display:flex;flex-direction:column;max-width:620px;width:100%;margin:0 auto;padding:0 10px;box-sizing:border-box}',
'.jsalve-oponentes{display:flex;justify-content:space-between;gap:8px;flex:none;padding:2px 4px}',
'.jsalve-oponente{flex:1;min-width:0;text-align:center;padding:6px 2px;border-radius:14px;border:2px solid transparent}',
'.jsalve-oponente.vez{border-color:#f6c453;background:rgba(246,196,83,.16)}',
'.jsalve-oponente .jsalve-avatar{width:42px;height:42px;font-size:20px}',
'.jsalve-oponente .jsalve-nome{color:#fff}',
'.jsalve-cartas-count{display:inline-block;background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.4);border-radius:999px;padding:1px 9px;font-size:11.5px;font-weight:800;margin-top:2px}',
'.jsalve-centro{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;gap:22px}',
'.jsalve-carta{position:relative;width:72px;height:104px;flex:none;border-radius:12px;border:4px solid #fff;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;font-weight:900;box-shadow:0 6px 14px rgba(0,0,0,.35);padding:0;cursor:default}',
'.jsalve-carta .jsalve-carta-valor{font-size:34px;line-height:1;text-shadow:0 2px 3px rgba(0,0,0,.35)}',
'.jsalve-carta .jsalve-carta-simbolo{font-size:19px;line-height:1.25}',
'.jsalve-carta .jsalve-carta-canto{position:absolute;top:3px;left:6px;font-size:12px;font-weight:900}',
'.jsalve-cor-azul{background:linear-gradient(160deg,#2196f3,#1565c0)}',
'.jsalve-cor-vermelha{background:linear-gradient(160deg,#ef5350,#c62828)}',
'.jsalve-cor-amarela{background:linear-gradient(160deg,#ffca28,#f9a825);color:#5d4037}',
'.jsalve-cor-rosa{background:linear-gradient(160deg,#f06292,#d81b60)}',
'.jsalve-cor-branca{background:linear-gradient(160deg,#ffffff,#e8eef7);color:#123a6d}',
'.jsalve-cor-preta{background:linear-gradient(160deg,#37474f,#10151a)}',
'.jsalve-cor-neutra{background:linear-gradient(160deg,#fff8e1,#efdcb2);color:#5d4037}',
'.jsalve-cor-roxa{background:linear-gradient(160deg,#8e24aa,#4a148c)}',
'.jsalve-versiculo{font-size:19px;line-height:1.55;font-style:italic;color:#123a6d;background:#fff8e1;border:2px solid #e8cf8f;border-radius:16px;padding:16px;margin:10px 0}',
'.jsalve-alvo-btn{display:block;width:100%;border:2px solid #bcd3ee;background:#eef4fb;color:#123a6d;border-radius:14px;padding:14px;margin-top:9px;font-size:15.5px;font-weight:800;cursor:pointer;text-align:left}',
'.jsalve-monte{cursor:pointer;text-align:center}',
'.jsalve-verso{background:radial-gradient(circle at 50% 38%,#2e7fc2 0,#1565c0 55%,#0d3f7d 100%);border-color:#f6c453}',
'.jsalve-verso-moldura{position:absolute;inset:5px;border:2px solid rgba(246,196,83,.85);border-radius:9px;pointer-events:none}',
'.jsalve-verso-peixes{font-size:17px;line-height:1.1;letter-spacing:2px}',
'.jsalve-verso-jesus{font-size:19px;font-weight:900;letter-spacing:2px;color:#fff;text-shadow:0 2px 4px rgba(0,0,0,.45);line-height:1.15}',
'.jsalve-verso-cruz{font-size:13px;color:#f6c453;line-height:1.1}',
'.jsalve-monte:disabled{opacity:.55;cursor:default}',
'.jsalve-cor-atual{display:flex;flex-direction:column;align-items:center;gap:4px;font-size:12px;font-weight:800}',
'.jsalve-cor-selo{width:40px;height:40px;border-radius:50%;border:3px solid #fff;display:flex;align-items:center;justify-content:center;font-size:18px;box-shadow:0 4px 10px rgba(0,0,0,.3)}',
'.jsalve-mao{flex:none;display:flex;justify-content:flex-start;align-items:flex-end;overflow-x:auto;overflow-y:hidden;padding:18px 8px 8px;-webkit-overflow-scrolling:touch;min-height:118px;box-sizing:border-box}',
'.jsalve-mao .jsalve-carta{width:58px;height:86px;margin-left:-16px;transition:transform .15s ease}',
'.jsalve-mao .jsalve-carta:first-child{margin-left:0}',
'.jsalve-mao .jsalve-carta .jsalve-carta-valor{font-size:26px}',
'.jsalve-mao .jsalve-carta.jogavel{transform:translateY(-14px);cursor:pointer;box-shadow:0 10px 18px rgba(0,0,0,.45),0 0 0 3px #f6c453}',
'.jsalve-mao .jsalve-carta:not(.jogavel){opacity:.72}',
'.jsalve-acoes{flex:none;display:flex;gap:10px;padding:4px 2px calc(12px + env(safe-area-inset-bottom))}',
'.jsalve-jesus-btn{flex:1;border:0;border-radius:999px;padding:14px;background:#ffd54f;color:#4e342e;font-size:17px;font-weight:900;cursor:pointer}',
'.jsalve-jesus-btn:disabled{opacity:.45;cursor:default}',
'.jsalve-jesus-btn.pulsando{animation:jsalve-pop .5s ease infinite alternate}',
'.jsalve-acao-btn{flex:1;border:0;border-radius:999px;padding:14px;background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.45);color:#fff;font-size:14.5px;font-weight:800;cursor:pointer}',
'.jsalve-acao-btn:disabled{opacity:.45;cursor:default}',
'.jsalve-cores-escolha{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}',
'.jsalve-cartas-grade{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin:12px 0}',
'.jsalve-cartas-grade .jsalve-carta{width:58px;height:86px}',
'.jsalve-cartas-grade button.jsalve-carta{cursor:pointer}',
'.jsalve-cor-opcao{border:3px solid #fff;border-radius:16px;padding:16px 8px;font-size:15px;font-weight:900;cursor:pointer;color:#fff}',
'@keyframes jsalve-pop{0%{transform:scale(1)}100%{transform:scale(1.06)}}'
,
'.jsalve-tela{background:linear-gradient(180deg,#7ec8e3 0,#a8ddb5 55%,#5da85f 100%)}',
'.jsalve-cena{flex:none;margin:4px 0 2px}',
'.jsalve-trilha{position:relative;height:104px;border-radius:16px;background:linear-gradient(180deg,rgba(255,255,255,.55),rgba(255,255,255,.12) 60%,rgba(46,125,50,.35));overflow:hidden}',
'.jsalve-trilha:after{content:"";position:absolute;left:0;right:0;bottom:10px;height:4px;background:repeating-linear-gradient(90deg,rgba(255,255,255,.75) 0 14px,transparent 14px 28px)}',
'.jsalve-leao{position:absolute;bottom:6px;width:150px;max-width:44%;transition:left .7s ease;animation:jsalve-caminha .45s ease-in-out infinite alternate;filter:drop-shadow(0 4px 4px rgba(0,0,0,.25))}',
'.jsalve-ovelha{position:absolute;bottom:6px;right:2%;width:104px;max-width:32%;transition:right .7s ease,transform .7s ease;animation:jsalve-caminha .38s ease-in-out infinite alternate-reverse;filter:drop-shadow(0 4px 4px rgba(0,0,0,.2))}',
'.jsalve-ovelha.escapou{right:-34%;animation-duration:.22s}',
'.jsalve-ovelha.pega{animation:none;transform:rotate(-8deg)}',
'@keyframes jsalve-caminha{0%{transform:translateY(0)}100%{transform:translateY(-4px)}}',
'.jsalve-passos{display:flex;justify-content:center;gap:10px;font-size:13px;padding:2px 0}',
'.jsalve-passo{opacity:.45}.jsalve-passo.feito{opacity:1}',
'.jsalve-dica{flex:none;background:rgba(255,255,255,.94);color:#173a5e;border-radius:14px;padding:8px 12px;margin:4px 0}',
'.jsalve-tema{font-size:11px;font-weight:900;letter-spacing:1px;color:#2e7d32}',
'.jsalve-dica-texto{margin:2px 0;font-size:13.5px;line-height:1.4;font-style:italic}',
'.jsalve-dica-ref{font-size:11.5px;font-weight:800;color:#5b6b7f}',
'.jsalve-palavra{flex:none;display:flex;justify-content:center;flex-wrap:wrap;gap:5px;padding:6px 0 2px}',
'.jsalve-lacuna{min-width:26px;text-align:center;font-size:24px;font-weight:900;color:#123a6d;background:rgba(255,255,255,.92);border-radius:8px;padding:3px 2px;border-bottom:4px solid #f6c453}',
'.jsalve-lacuna.vazia{color:#9aa7b5}',
'.jsalve-teclado{flex:none;display:grid;grid-template-columns:repeat(9,1fr);gap:5px;padding:6px 0 2px}',
'.jsalve-letra{border:0;border-radius:10px;padding:11px 0;font-size:15px;font-weight:900;background:#fff;color:#123a6d;cursor:pointer;box-shadow:0 2px 5px rgba(4,25,50,.25)}',
'.jsalve-letra:disabled{cursor:default}',
'.jsalve-letra.certa{background:#2e8a4f;color:#fff;opacity:1}',
'.jsalve-letra.errada{background:#c92b3a;color:#fff;opacity:.55;text-decoration:line-through}',
'.jsalve-teclado .jsalve-letra:not(:disabled):active{transform:scale(.94)}',
'.jsalve-aviso{color:#123a6d;text-shadow:0 1px 0 rgba(255,255,255,.6)}',
'.jsalve-pill{background:rgba(18,58,109,.75)}',
'.jsalve-oponente .jsalve-nome{color:#123a6d;font-weight:800}',
'.jsalve-cartas-count{background:rgba(18,58,109,.75);color:#fff}',
'.jsalve-oponente.vez{border-color:#f6c453;background:rgba(255,255,255,.55)}'

];
var CSS_LIMPO_SALA_PARTIDA=[
'.jsalve-tela:has(.jsalve-inicio-limpo) .jsalve-topo,.jsalve-tela:has(.jsalve-sala-padrao-wrap) .jsalve-topo{display:none}',
'.jsalve-tela:has(.jsalve-partida-limpa) .jsalve-subtitulo{display:none}',
'.jsalve-inicio-limpo{background:transparent;box-shadow:none;color:#fff;width:min(100%,520px);max-width:520px;margin:0 auto;padding:8px 2px 14px;box-sizing:border-box}',
'.jsalve-inicio-limpo h3{text-align:center;font-size:29px;margin:6px 0 2px;line-height:1.15}',
'.jsalve-inicio-limpo .jsalve-slogan{text-align:center;opacity:.94;margin:0 8px 4px}',
'.jsalve-inicio-topo-limpo{display:flex;justify-content:space-between;align-items:center}',
'.jsalve-inicio-btn{width:44px;height:44px;border:0;border-radius:50%;background:rgba(255,255,255,.18);color:#fff;font-size:21px;font-weight:900;cursor:pointer;line-height:1}',
'.jsalve-inicio-limpo .jsalve-salas-padrao{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:14px 0 12px}',
'.jsalve-inicio-limpo .jsalve-sala-padrao{min-height:118px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;border-radius:20px;padding:14px 8px}',
'.jsalve-inicio-limpo .jsalve-pesquisar-painel{background:rgba(255,255,255,.97);color:#173a5e;border-radius:18px;padding:14px;margin-top:12px;box-sizing:border-box}',
'.jsalve-inicio-limpo .jsalve-jogar-grande{width:100%;padding:20px 16px;font-size:21px;border-radius:16px}',
'.jsalve-sala-padrao-wrap{max-width:520px}',
'.jsalve-tela .jsalve-corpo .jsalve-mesa-redonda{width:min(94vw,420px)}',
'.jsalve-sala-info{text-align:center;margin:6px 0;font-size:13.5px;font-weight:800}',
'.jsalve-sala-tamanho{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;margin:10px 0 2px}',
'.jsalve-sala-tamanho-rotulo{width:100%;text-align:center;font-size:13.5px;font-weight:900}',
'.jsalve-sala-dupla{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}',
'.jsalve-sala-dupla button{padding:15px 8px;font-size:15.5px;border-radius:14px}',
'.jsalve-iniciar-grande{position:sticky;bottom:8px;z-index:3}',
'.jsalve-chat-sala{padding:10px 12px;margin-top:12px}',
'.jsalve-chat-sala-msgs{max-height:96px}',
'.jsalve-partida-limpa{width:min(100%,520px);margin-left:auto;margin-right:auto;box-sizing:border-box}',
'.jsalve-partida-limpa .jsalve-aviso{text-align:center;min-height:20px;margin:4px 0;font-weight:800}',
'.jsalve-partida-limpa .jsalve-teclado{max-width:520px}',
'.jsalve-partida-limpa .jsalve-lacuna{font-size:30px}',
'.jsalve-partida-limpa .jsalve-oponentes{justify-content:center}'
];
function injetarCss(){
 if(document.getElementById('jsalve-css')) return;
 var style=document.createElement('style');
 style.id='jsalve-css';
 style.textContent=CSS_SALVE.join('\n')+'\n'+CSS_LIMPO_SALA_PARTIDA.join('\n');
 (document.head||document.body).appendChild(style);
}

// ===== Progresso / usuario / supabase =====
function obterProgresso(){
 var p=null;
 if(E.callbacks.obterProgresso){
  try{ p=E.callbacks.obterProgresso(JOGO_ID); }catch(e){}
 }else if(typeof dadosJogoBiblico==='function'){
  try{ p=dadosJogoBiblico(JOGO_ID); }catch(e){}
 }
 p=p||{};
 return {faseMaxima:p.faseMaxima||0,concluiu:p.concluiu||0,
  tentativas:p.tentativas||0,
  pontos:p.pontosV3?(p.pontos||0):0,pontosV3:1,
  salvas:p.salvas||0,
  palavrasPontuadas:Array.isArray(p.palavrasPontuadas)?p.palavrasPontuadas:[],
  likesRecebidos:p.likesRecebidos||0,
  ultimaPartidaPontuada:p.ultimaPartidaPontuada||null};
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
  try{
   var c=contaAtual();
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
function meuNome(){
 var u=obterUsuario();
 return (u&&(u.nome||u.usuario))||'Você';
}
function linhaBotoes(caixa,botoes){
 var linha=el('div','jsalve-linha-botoes');
 botoes.forEach(function(b){
  var botao=el('button',b.classe||'',b.texto);
  botao.type='button';
  if(b.id) botao.id=b.id;
  if(b.desabilitado) botao.disabled=true;
  botao.onclick=b.fn;
  linha.appendChild(botao);
 });
 caixa.appendChild(linha);
 return linha;
}

// ===== Avaliacao (👍/🚫) e bloqueio de 24h =====
// Mesma RPC do Cidadao ou Infiltrado? (avaliar_infiltrado /
// status_bloqueio_jogos): um voto por pessoa em cada partida,
// denuncia com motivo para o painel de moderacao/criador, e 10
// denuncias de pessoas diferentes bloqueiam os jogos multiplayer
// por 24h. Denunciar tambem pelo nome no chat, no meio do jogo.
function uuidValido(id){
 return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
  .test(String(id||''));
}
function formatarRestante(ms){
 var total=Math.max(0,Math.ceil(ms/1000));
 var h=Math.floor(total/3600), m=Math.floor(total%3600/60),
     seg=total%60;
 function dois(n){ return (n<10?'0':'')+n; }
 return dois(h)+':'+dois(m)+':'+dois(seg);
}
function bloqueadoAgora(){
 return !!(E&&E.avaliacao&&E.avaliacao.bloqueadoAte>Date.now());
}
function aplicarStatusAvaliacao(dados){
 if(!E||!dados||typeof dados!=='object') return;
 E.avaliacao.estado='pronto';
 E.avaliacao.bloqueadoAte=dados.bloqueado_ate?
  Date.parse(dados.bloqueado_ate)||0:0;
 E.avaliacao.likes=Number(dados.likes)||0;
 E.avaliacao.denuncias=Number(dados.denuncias)||0;
 E.avaliacao.ultimaVerificacao=Date.now();
 var prog=obterProgresso();
 if(E.avaliacao.likes>(prog.likesRecebidos||0)){
  prog.likesRecebidos=E.avaliacao.likes;
  salvarProgresso(prog);
 }
 if(bloqueadoAgora()){
  var noFim=E.modo==='partida'&&E.publica&&E.publica.fase==='fim';
  if(!noFim&&E.modo!=='bloqueado') mostrarBloqueado();
 }else if(E.modo==='bloqueado'){
  E.modo='inicio'; desenhar();
 }
}
function verificarStatusAvaliacao(){
 var cliente=obterSupabase(), usuario=obterUsuario();
 if(!E) return Promise.resolve(false);
 if(!cliente||!usuario||!usuario.id||!cliente.rpc){
  E.avaliacao.estado='indisponivel';
  return Promise.resolve(true);
 }
 var sessao=E, promessa;
 try{ promessa=cliente.rpc('status_bloqueio_jogos'); }
 catch(e){
  E.avaliacao.estado='indisponivel';
  return Promise.resolve(true);
 }
 return Promise.resolve(promessa).then(function(resp){
  if(E!==sessao) return false;
  if(!resp||resp.error||!resp.data){
   E.avaliacao.estado='indisponivel';
   return true;
  }
  aplicarStatusAvaliacao(resp.data);
  return !bloqueadoAgora();
 },function(){
  if(E===sessao) E.avaliacao.estado='indisponivel';
  return true;
 });
}
function garantirPodeJogar(cb){
 if(!E) return;
 if(bloqueadoAgora()){ mostrarBloqueado(); cb(false); return; }
 verificarStatusAvaliacao().then(function(pode){
  if(!E) return;
  if(!pode||bloqueadoAgora()){ mostrarBloqueado(); cb(false); }
  else cb(true);
 });
}
function mostrarBloqueado(){
 if(!E) return;
 pararObservadoresSalas();
 pararDiretorioSalas();
 sairDaSala();
 limparSnapshotSeMeu();
 E.partida=null; E.publica=null;
 fecharChatJanela();
 E.modo='bloqueado';
 fecharPainel();
 desenhar();
}
function desenharBloqueado(corpo){
 var cartao=el('div','jsalve-cartao');
 cartao.appendChild(el('p','jsalve-tag','SALVE A OVELHA'));
 cartao.appendChild(el('h3','','🚫 Você está bloqueado'));
 cartao.appendChild(el('p','jsalve-texto',
  'Você recebeu 10 denúncias de jogadores diferentes, então '+
  'está bloqueado por 24 horas nos jogos multiplayer. A '+
  'moderação e o criador avaliam os motivos no painel.'));
 var tempo=el('div','jsalve-bloqueio-tempo',
  formatarRestante(E.avaliacao.bloqueadoAte-Date.now()));
 tempo.id='jsalve-bloqueio-tempo';
 cartao.appendChild(tempo);
 cartao.appendChild(el('p','jsalve-texto',
  'Tempo restante do bloqueio. Na aba Jogos, os jogos de '+
  '1 jogador continuam liberados. 🙏'));
 linhaBotoes(cartao,[
  {texto:'Atualizar',classe:'jsalve-azul',fn:function(){
    verificarStatusAvaliacao().then(function(){ desenhar(); }); }},
  {texto:'Voltar',classe:'jsalve-preto',fn:function(){
    sairDoJogo(); }}
 ]);
 corpo.appendChild(cartao);
}
function partidaIdAtual(){
 if(E.publica&&E.publica.id) return E.publica.id;
 if(E.partida&&E.partida.id) return E.partida.id;
 return 'salve-sala-'+(E.multi.codigo||'solo');
}
function chaveVotoAvaliacao(partidaId,alvoId){
 return partidaId+':'+alvoId;
}
function avaliarJogador(jogador,tipo,motivo){
 if(!jogador||jogador.bot) return;
 if(jogador.id===E.multi.meuId||!uuidValido(jogador.id)) return;
 var partidaId=partidaIdAtual();
 var chave=chaveVotoAvaliacao(partidaId,jogador.id);
 if(E.avaliacao.votos[chave]||E.avaliacao.enviando[chave]) return;
 if(E.avaliacao.estado!=='pronto'){
  E.avaliacao.erro='A avaliação ainda está sendo ligada. '+
   'Tente de novo depois que o criador ligar o recurso.';
  desenhar(); return;
 }
 var cliente=obterSupabase();
 if(!cliente||!cliente.rpc) return;
 E.avaliacao.enviando[chave]=true;
 E.avaliacao.erro='';
 desenhar();
 var sessao=E, promessa;
 try{
  promessa=cliente.rpc('avaliar_infiltrado',{
   p_alvo:jogador.id,p_tipo:tipo,p_partida:partidaId,
   p_motivo:tipo==='denuncia'?String(motivo||'').trim():null});
 }catch(e){ promessa=Promise.reject(e); }
 Promise.resolve(promessa).then(function(resp){
  if(E!==sessao) return;
  delete E.avaliacao.enviando[chave];
  if(!resp||resp.error){
   E.avaliacao.erro='Não consegui registrar agora. '+
    'Confira a internet e tente de novo.';
   desenhar(); return;
  }
  var dados=resp.data||{};
  E.avaliacao.votos[chave]=dados.tipo||tipo;
  E.avaliacao.aviso=(dados.tipo||tipo)==='like'?
   '👍 Você marcou que '+jogador.nome+' jogou bem.':
   '🚫 Denúncia de '+jogador.nome+' registrada com o motivo. '+
   'Vai para a moderação e o criador avaliarem no painel.';
  desenhar();
 },function(){
  if(E!==sessao) return;
  delete E.avaliacao.enviando[chave];
  E.avaliacao.erro='Não consegui registrar agora. '+
   'Confira a internet e tente de novo.';
  desenhar();
 });
}
function abrirDenuncia(jogador){
 var caixa=caixaPainel();
 caixa.appendChild(el('p','jsalve-tag','DENUNCIAR JOGADOR'));
 caixa.appendChild(el('h3','','🚫 Denunciar '+jogador.nome));
 caixa.appendChild(el('p','',
  'Conte o motivo: a denúncia vai para a moderação e o criador '+
  'avaliarem no painel. Com 10 denúncias de pessoas diferentes, '+
  'o jogador fica 24 horas sem poder jogar.'));
 var texto=document.createElement('textarea');
 texto.id='jsalve-denuncia-motivo'; texto.rows=4; texto.maxLength=300;
 texto.placeholder='Ex.: xingou, ofendeu, gritando no jogo...';
 var chips=el('div','jsalve-motivo-chips');
 ['Xingou','Ofendeu','Gritando no jogo','Trapaceando'].forEach(function(exemplo){
  var chip=el('button','',exemplo); chip.type='button';
  chip.onclick=function(){
   texto.value=exemplo;
   try{ texto.focus(); }catch(e){}
  };
  chips.appendChild(chip);
 });
 caixa.appendChild(chips);
 caixa.appendChild(texto);
 var erro=el('p',''); erro.id='jsalve-denuncia-erro';
 erro.style.color='#c92b3a'; erro.style.fontWeight='700';
 caixa.appendChild(erro);
 linhaBotoes(caixa,[
  {texto:'Enviar denúncia',classe:'jsalve-vermelho',fn:function(){
    var motivo=texto.value.trim();
    if(motivo.length<3){
     erro.textContent='Escreva o motivo da denúncia.';
     try{ texto.focus(); }catch(e){}
     return;
    }
    fecharPainel();
    avaliarJogador(jogador,'denuncia',motivo);
   }},
  {texto:'Cancelar',classe:'jsalve-preto',fn:function(){
    fecharPainel(); }}
 ]);
 try{ texto.focus(); }catch(e){}
}
// Clicar no nome no chat abre a opcao de denunciar (David).
function abrirOpcoesJogador(jogador){
 if(!jogador||jogador.bot||jogador.id===E.multi.meuId) return;
 var caixa=caixaPainel();
 caixa.appendChild(el('h3','',(jogador.emoji||'😀')+' '+jogador.nome));
 linhaBotoes(caixa,[
  {texto:'🚫 Denunciar',classe:'jsalve-vermelho',fn:function(){
    abrirDenuncia(jogador); }},
  {texto:'Fechar',classe:'jsalve-cinza',fn:function(){
    fecharPainel(); }}
 ]);
}

// ===== Snapshot da partida solo (continuar onde estava) =====
var CHAVE_SNAPSHOT='rc_jogo_em_andamento';
function dadosSalaSnapshot(){
 if(!E||!E.multi.ativo||!E.multi.codigo) return null;
 return {codigo:E.multi.codigo,host:!!E.multi.host,
  padrao:!!E.multi.padrao,nomeSala:E.multi.nomeSala||'',
  sentado:!!E.multi.sentado,assento:E.multi.assento||0,
  tamanhoSala:E.tamanhoSala,completarBots:E.completarBots};
}
function salvarSnapshot(){
 // Solo E multiplayer (David, 2026-12-26: bloquear a tela ou
 // trocar de app nao pode tirar a pessoa do jogo). Na sala, guarda
 // a sala/assento e a partida (anfitriao) ou o estado publico +
 // segredo (convidado), para reabrir ja dentro, onde estava.
 if(!E||(!E.partida&&!E.publica)) return;
 if(E.partida&&E.partida.fase==='fim') return;
 if(E.publica&&E.publica.fase==='fim'&&!E.partida) return;
 try{
  localStorage.setItem(CHAVE_SNAPSHOT,JSON.stringify({
   jogo:JOGO_ID,fase:0,salvoEm:Date.now(),
   estado:{partida:E.partida,publica:E.publica,chat:E.chat,
    totalSolo:E.totalSolo,sala:dadosSalaSnapshot()}
  }));
 }catch(e){}
}
function deslocarPrazos(delta){
 // O relogio da partida nao corre enquanto a pessoa esta fora
 // (tela bloqueada/outro app): prazos andam junto com a volta.
 if(!E||!E.partida||!(delta>0)) return;
 var p=E.partida;
 if(p.prazoFim) p.prazoFim+=delta;
 if(p.inicioDesenho) p.inicioDesenho+=delta;
 if(p.chatBotEm) p.chatBotEm+=delta;
 (p.pendenteGrito||[]).forEach(function(g){ if(g.ate) g.ate+=delta; });
 if(p.pendenteVida&&p.pendenteVida.botEm) p.pendenteVida.botEm+=delta;
 (p.jogadores||[]).forEach(function(j){
  Object.keys(j).forEach(function(k){
   if(/Em$/.test(k)&&typeof j[k]==='number'&&j[k]>0) j[k]+=delta;
  });
 });
}
function voltarOndeEstava(){
 if(!E) return;
 var delta=E.escondidoEm?Date.now()-E.escondidoEm:0;
 E.escondidoEm=0;
 if(delta>0&&(!E.multi.ativo||E.multi.host)) deslocarPrazos(delta);
 salvarSnapshot();
 if(E.multi.ativo&&E.multi.canal){
  // reconecta na sala: anuncia presenca de novo; anfitriao
  // republica a partida, convidado pede o estado atual
  anunciarPresenca();
  if(E.multi.host&&E.partida) publicarEstado();
  else if(!E.multi.host)
   enviarMulti('acao',{tipo:'pedir-estado',de:E.multi.meuId});
 }
 if(typeof agendarBot==='function'&&E.partida&&
    (!E.multi.ativo||E.multi.host)&&!E.pausado) agendarBot();
 desenhar();
}
function ligarVoltarOndeEstava(){
 if(!E||E.ouvintesVoltar) return;
 var aoEsconder=function(){
  if(document.visibilityState==='hidden'&&E){
   E.escondidoEm=Date.now(); salvarSnapshot();
  }
 };
 var aoMostrar=function(){
  if(document.visibilityState==='visible') voltarOndeEstava();
 };
 var aoFechar=function(){ if(E){ E.escondidoEm=Date.now(); salvarSnapshot(); } };
 document.addEventListener('visibilitychange',aoEsconder);
 document.addEventListener('visibilitychange',aoMostrar);
 window.addEventListener('pagehide',aoFechar);
 window.addEventListener('pageshow',aoMostrar);
 E.ouvintesVoltar=[[document,'visibilitychange',aoEsconder],
  [document,'visibilitychange',aoMostrar],
  [window,'pagehide',aoFechar],[window,'pageshow',aoMostrar]];
}
function desligarVoltarOndeEstava(){
 if(E&&E.ouvintesVoltar){
  E.ouvintesVoltar.forEach(function(o){
   o[0].removeEventListener(o[1],o[2]); });
  E.ouvintesVoltar=null;
 }
}
function restaurarSalaSnapshot(snap){
 var estado=(snap&&snap.estado)||{};
 var sala=estado.sala;
 if(!sala||!sala.codigo) return false;
 if(!estado.partida&&!estado.publica) return false;
 E.modo='lobby'; desenhar();
 garantirPodeJogar(function(pode){
  if(!E) return;
  if(!pode){ desenhar(); return; }
  entrarNaSala(String(sala.codigo).toUpperCase(),!!sala.host,
   {nomeSala:sala.nomeSala||'',restaurar:estado,
    salvoEm:snap.salvoEm||Date.now()});
 });
 return true;
}
function limparSnapshotSeMeu(){
 try{
  var snap=JSON.parse(localStorage.getItem(CHAVE_SNAPSHOT)||'null');
  if(snap&&snap.jogo===JOGO_ID) localStorage.removeItem(CHAVE_SNAPSHOT);
 }catch(e){}
}

// ===== Partida (anfitriao manda; convidado recebe o estado) =====
function novoJogador(id,nome,emoji,bot,numero){
 return {id:String(id),nome:nome,emoji:emoji,bot:!!bot,
  numero:numero||0,pontosPartida:0,salvasPartida:0,
  botAgirEm:0,botChatEm:0};
}
function jogadorPartida(id){
 if(!E.partida) return null;
 return E.partida.jogadores.filter(function(j){
  return j.id===String(id); })[0]||null;
}
function letraBase(ch){
 return String(ch||'').normalize('NFD')
  .replace(/[\u0300-\u036f]/g,'').toUpperCase();
}
function letrasDaPalavra(palavra){
 return String(palavra||'').split('').map(letraBase);
}
function palavraCompleta(partida){
 return letrasDaPalavra(partida.palavra).every(function(l){
  return partida.certas.indexOf(l)>=0; });
}
function sortearPalavras(){
 return embaralhar(BANCO).slice(0,PALAVRAS_POR_PARTIDA);
}
function novaRodada(partida,indice){
 var item=partida.fila[indice];
 partida.rodada=indice+1;
 partida.palavra=item[0];
 partida.tema=item[1];
 partida.dica=item[2];
 partida.referencia=item[3];
 partida.certas=[];
 partida.erradas=[];
 partida.erros=0;
 partida.fase='jogando';
 partida.ultimaPalavra=null;
 partida.proximaEm=0;
}
function comecarPartida(jogadores){
 jogadores=jogadores.slice().sort(function(a,b){
  return (a.numero||99)-(b.numero||99); });
 jogadores.forEach(function(j,i){
  if(!j.numero) j.numero=i+1;
  j.pontosPartida=0; j.salvasPartida=0; j.botAgirEm=0;
 });
 E.partida={
  id:'salve-p'+Date.now().toString(36)+
   Math.floor(Math.random()*100000).toString(36),
  jogadores:jogadores,fila:sortearPalavras(),
  vez:Math.floor(Math.random()*jogadores.length),
  fase:'jogando',vencedorId:null,aviso:'',
  rodada:1,palavra:'',tema:'',dica:'',referencia:'',
  certas:[],erradas:[],erros:0,ultimaPalavra:null,
  proximaEm:0,chatBotEm:Date.now()+14000
 };
 novaRodada(E.partida,0);
 E.chat=[]; E.chatNaoLidas=0;
 E.progressoRegistrado=null;
 E.modo='partida';
 E.partida.aviso='Começou! Palavra 1 de '+PALAVRAS_POR_PARTIDA+
  '. Vez de '+E.partida.jogadores[E.partida.vez].nome+'.';
 agendarBot();
 publicarEstado();
 desenhar();
 salvarSnapshot();
}
function estadoPublico(){
 var p=E.partida;
 if(!p) return null;
 return {id:p.id,fase:p.fase,vez:p.vez,
  vencedorId:p.vencedorId,aviso:p.aviso,
  rodada:p.rodada,totalRodadas:PALAVRAS_POR_PARTIDA,
  // a palavra so aparece inteira quando a rodada resolve;
  // durante o jogo vai so o desenho das lacunas
  palavraRevelada:(p.fase==='intervalo'||p.fase==='fim')
   ?p.palavra:null,
  lacunas:letrasDaPalavra(p.palavra).map(function(l,i){
   return p.certas.indexOf(l)>=0?p.palavra[i]:'_'; }),
  tema:p.tema,dica:p.dica,referencia:p.referencia,
  certas:p.certas.slice(),erradas:p.erradas.slice(),
  erros:p.erros,errosMaximos:ERROS_MAXIMOS,
  ultimaPalavra:p.ultimaPalavra||null,
  jogadores:p.jogadores.map(function(j){
   return {id:j.id,nome:j.nome,emoji:j.emoji,bot:!!j.bot,
    numero:j.numero,pontosPartida:j.pontosPartida||0,
    salvasPartida:j.salvasPartida||0};
  })};
}
function publicarEstado(){
 E.publica=estadoPublico();
 if(E.multi.ativo&&E.multi.host&&E.partida)
  enviarMulti('estado',E.publica);
 registrarPalavraSalva();
}
// Quem completou a palavra ganha +1 ponto no perfil, na hora,
// 1x por palavra (chave partida+rodada guardada no progresso:
// reconectar/reabrir nao dobra). Solo tambem vale.
function registrarPalavraSalva(){
 var publica=E.publica;
 if(!publica||!publica.ultimaPalavra) return;
 var ultima=publica.ultimaPalavra;
 if(!ultima.salvou||ultima.salvadorId!==E.multi.meuId) return;
 var eu=publica.jogadores.filter(function(j){
  return j.id===E.multi.meuId; })[0];
 if(!eu) return;
 var chave=publica.id+':'+ultima.rodada;
 var prog=obterProgresso();
 var ja=prog.palavrasPontuadas||[];
 if(ja.indexOf(chave)>=0) return;
 ja.push(chave);
 prog.palavrasPontuadas=ja.slice(-60);
 prog.salvas=(prog.salvas||0)+1;
 prog.pontos=(prog.pontos||0)+1; // palavra completada = 1 ponto
 salvarProgresso(prog);
}
function registrarProgressoFim(){
 var publica=E.publica;
 if(!publica||publica.fase!=='fim') return;
 if(E.progressoRegistrado===publica.id) return;
 var eu=publica.jogadores.filter(function(j){
  return j.id===E.multi.meuId; })[0];
 if(!eu) return; // espectador nao pontua
 E.progressoRegistrado=publica.id;
 registrarPalavraSalva();
 var prog=obterProgresso();
 if(prog.ultimaPartidaPontuada===publica.id) return;
 prog.tentativas=(prog.tentativas||0)+1;
 if(publica.vencedorId===E.multi.meuId)
  prog.concluiu=(prog.concluiu||0)+1;
 prog.ultimaPartidaPontuada=publica.id;
 salvarProgresso(prog);
 limparSnapshotSeMeu();
}
function avancarVez(){
 var p=E.partida, n=p.jogadores.length;
 p.vez=(p.vez+1)%n;
 agendarBot();
}
function agendarBot(){
 var p=E.partida;
 if(!p||p.fase!=='jogando') return;
 var atual=p.jogadores[p.vez];
 if(atual&&atual.bot)
  atual.botAgirEm=Date.now()+600+Math.random()*800;
}
function rugidoLeao(){
 try{
  if(typeof alaridoLigado==='function'&&!alaridoLigado()) return;
 }catch(e){}
 var AC=window.AudioContext||window.webkitAudioContext;
 if(!AC) return;
 try{
  if(!E.audio) E.audio=new AC();
  var ctx=E.audio;
  if(ctx.state==='suspended') ctx.resume();
  var t=ctx.currentTime;
  var osc=ctx.createOscillator(), ganho=ctx.createGain();
  osc.type='sawtooth';
  osc.frequency.setValueAtTime(140,t);
  osc.frequency.exponentialRampToValueAtTime(62,t+0.55);
  ganho.gain.setValueAtTime(0.0001,t);
  ganho.gain.exponentialRampToValueAtTime(0.16,t+0.08);
  ganho.gain.exponentialRampToValueAtTime(0.0001,t+0.6);
  osc.connect(ganho); ganho.connect(ctx.destination);
  osc.start(t); osc.stop(t+0.65);
 }catch(e){}
}
function resolverRodada(salvador){
 var p=E.partida;
 var salvou=!!salvador;
 if(salvou){
  salvador.pontosPartida=(salvador.pontosPartida||0)+1;
  salvador.salvasPartida=(salvador.salvasPartida||0)+1;
 }
 p.ultimaPalavra={rodada:p.rodada,palavra:p.palavra,
  salvou:salvou,salvadorId:salvador?salvador.id:null,
  salvadorNome:salvador?salvador.nome:null};
 p.aviso=salvou
  ?('🐑 '+salvador.nome+' completou '+p.palavra+
    ' e salvou a ovelha! +1 ponto ⭐')
  :('🦁 O leão pegou a ovelha... a palavra era '+p.palavra+'.');
 if(p.rodada>=PALAVRAS_POR_PARTIDA){
  terminarPartida();
  return;
 }
 p.fase='intervalo';
 p.proximaEm=Date.now()+3200;
 publicarEstado();
 desenhar();
 salvarSnapshot();
}
function terminarPartida(){
 var p=E.partida;
 p.fase='fim';
 var ordenados=p.jogadores.slice().sort(function(a,b){
  return (b.pontosPartida||0)-(a.pontosPartida||0)||
   (a.numero||99)-(b.numero||99); });
 var campeao=ordenados[0];
 p.vencedorId=campeao?campeao.id:null;
 p.aviso='🏆 '+(campeao?campeao.nome:'')+
  ' venceu o Salve a Ovelha!';
 publicarEstado();
 desenhar();
 registrarProgressoFim();
 if(E.multi.host) anunciarSalaAberta();
}
function proximaRodada(){
 var p=E.partida;
 if(!p||p.fase!=='intervalo') return;
 novaRodada(p,p.rodada); // rodada atual (1-based) = proximo indice
 // a vez passa para o jogador seguinte ao que fechou a anterior
 avancarVez();
 p.aviso='Palavra '+p.rodada+' de '+PALAVRAS_POR_PARTIDA+
  '. Vez de '+p.jogadores[p.vez].nome+'.';
 agendarBot();
 publicarEstado();
 desenhar();
 salvarSnapshot();
}
function escolherLetra(jogadorId,letra){
 var p=E.partida;
 if(!p||p.fase!=='jogando') return false;
 var jogador=p.jogadores[p.vez];
 if(!jogador||jogador.id!==String(jogadorId)) return false;
 letra=letraBase(letra);
 if(LETRAS.indexOf(letra)<0) return false;
 if(p.certas.indexOf(letra)>=0||p.erradas.indexOf(letra)>=0)
  return false;
 if(letrasDaPalavra(p.palavra).indexOf(letra)>=0){
  p.certas.push(letra);
  if(palavraCompleta(p)){ resolverRodada(jogador); return true; }
  p.aviso='✅ '+jogador.nome+' acertou a letra '+letra+
   '! Joga de novo.';
  agendarBot();
 }else{
  p.erradas.push(letra);
  p.erros++;
  rugidoLeao();
  if(p.erros>=ERROS_MAXIMOS){ resolverRodada(null); return true; }
  p.aviso='🦁 Não tem '+letra+'... o leão andou um passo! '+
   'Faltam '+(ERROS_MAXIMOS-p.erros)+' erros.';
  avancarVez();
 }
 publicarEstado();
 desenhar();
 salvarSnapshot();
 return true;
}
function agirBot(bot){
 var p=E.partida;
 if(!p||p.fase!=='jogando') return;
 if(p.jogadores[p.vez]!==bot) return;
 var usadas=p.certas.concat(p.erradas);
 // sensato: candidatos do banco com mesmo tema, tamanho e
 // desenho das lacunas, sem as letras erradas; escolhe a
 // letra mais comum entre eles. As vezes (25%) chuta uma
 // letra comum qualquer — robô também erra.
 var lacunas=letrasDaPalavra(p.palavra).map(function(l){
  return p.certas.indexOf(l)>=0?l:null; });
 var candidatos=BANCO.filter(function(item){
  if(item[1]!==p.tema) return false;
  var letras=letrasDaPalavra(item[0]);
  if(letras.length!==lacunas.length) return false;
  for(var i=0;i<letras.length;i++){
   if(lacunas[i]&&letras[i]!==lacunas[i]) return false;
   if(!lacunas[i]&&p.certas.indexOf(letras[i])>=0) return false;
   if(p.erradas.indexOf(letras[i])>=0) return false;
  }
  return true;
 });
 var letra=null;
 if(candidatos.length&&Math.random()>=0.25){
  var contagem={};
  candidatos.forEach(function(item){
   var vistas={};
   letrasDaPalavra(item[0]).forEach(function(l){
    if(usadas.indexOf(l)>=0||vistas[l]) return;
    vistas[l]=1;
    contagem[l]=(contagem[l]||0)+1;
   });
  });
  var melhor=-1;
  Object.keys(contagem).forEach(function(l){
   if(contagem[l]>melhor){ melhor=contagem[l]; letra=l; }
  });
 }
 if(!letra){
  for(var i=0;i<FREQUENCIA_LETRAS.length;i++){
   if(usadas.indexOf(FREQUENCIA_LETRAS[i])<0){
    letra=FREQUENCIA_LETRAS[i]; break;
   }
  }
 }
 if(letra) escolherLetra(bot.id,letra);
}
function tick(){
 if(!E) return;
 if(E.modo==='bloqueado'){
  var tempo=document.getElementById('jsalve-bloqueio-tempo');
  if(tempo) tempo.textContent=
   formatarRestante(E.avaliacao.bloqueadoAte-Date.now());
  if(!bloqueadoAgora()) verificarStatusAvaliacao();
  return;
 }
 if(E.pausado||!E.partida) return;
 if(E.multi.ativo&&!E.multi.host) return;
 var p=E.partida;
 if(p.fase==='intervalo'){
  if(Date.now()>=(p.proximaEm||0)) proximaRodada();
  return;
 }
 if(p.fase!=='jogando') return;
 var atual=p.jogadores[p.vez];
 if(atual&&atual.bot&&atual.botAgirEm&&
    Date.now()>=atual.botAgirEm){
  atual.botAgirEm=0;
  agirBot(atual);
 }
 if(Date.now()>=(p.chatBotEm||0)){
  p.chatBotEm=Date.now()+16000+Math.random()*14000;
  var bots=p.jogadores.filter(function(j){ return j.bot; });
  if(bots.length&&Math.random()<0.6){
   var bot=escolher(bots);
   adicionarMensagemChat({id:bot.id,nome:bot.nome,
    emoji:bot.emoji,bot:true,
    texto:escolher(FRASES_BOT)},true);
  }
 }
}
function gerarCodigoSala(){
 var letras='ABCDEFGHJKMNPQRSTUVWXYZ23456789', codigo='';
 for(var i=0;i<5;i++) codigo+=letras[Math.floor(Math.random()*letras.length)];
 return codigo;
}
function enviarMulti(evento,payload){
 if(!E.multi.canal||!E.multi.conectado) return;
 try{
  var r=E.multi.canal.send({type:'broadcast',event:evento,payload:payload});
  if(r&&r.catch) r.catch(function(){});
 }catch(e){}
}
function salaPadraoPorCodigo(codigo){
 return SALAS_PADRAO.filter(function(s){
  return s.codigo===codigo; })[0]||null;
}
function textoDentroSala(total){
 if(total===null||total===undefined) return 'sala pública · entrar direto';
 if(total<=0) return 'ninguém dentro ainda';
 if(total>=4) return '4 de 4 dentro · lotada';
 return total+' de 4 dentro';
}
function garantirObservadoresSalas(){
 if(!E||E.modo!=='inicio') return;
 var cliente=obterSupabase(), usuario=obterUsuario();
 if(!cliente||!usuario||!usuario.id) return;
 if(!E.observadoresSalas) E.observadoresSalas={};
 var sessao=E;
 SALAS_PADRAO.forEach(function(sala){
  if(E.observadoresSalas[sala.codigo]) return;
  var obs={canal:null,total:null};
  E.observadoresSalas[sala.codigo]=obs;
  var canal;
  try{
   canal=cliente.channel('salve-'+sala.codigo,{
    config:{broadcast:{self:false},
     presence:{key:'observador-'+String(usuario.id)+'-'+sala.codigo}}});
  }catch(e){ return; }
  obs.canal=canal;
  var atualizar=function(){
   if(E!==sessao) return;
   var estado={};
   try{ estado=canal.presenceState()||{}; }catch(e){}
   obs.total=Object.keys(estado).filter(function(chave){
    return (estado[chave]||[]).length; }).length;
   var alvo=document.getElementById(
    'jsalve-sala-padrao-'+sala.codigo+'-dentro');
   if(alvo) alvo.textContent=textoDentroSala(obs.total);
  };
  try{ canal.on('presence',{event:'sync'},atualizar); }
  catch(e){ atualizar(); } // canal ja assinado: so le o estado
  try{
   canal.subscribe(function(status){
    if(E!==sessao) return;
    if(status==='SUBSCRIBED') atualizar();
   });
  }catch(e){}
 });
}
function pararObservadoresSalas(){
 if(!E||!E.observadoresSalas) return;
 var cliente=obterSupabase();
 Object.keys(E.observadoresSalas).forEach(function(codigo){
  var canal=E.observadoresSalas[codigo].canal;
  if(!canal) return;
  try{
   if(cliente&&cliente.removeChannel) cliente.removeChannel(canal);
   else if(canal.unsubscribe) canal.unsubscribe();
  }catch(e){}
 });
 E.observadoresSalas={};
}
function garantirDiretorioSalas(){
 if(!E) return null;
 if(!E.diretorio)
  E.diretorio={canal:null,conectado:false,salas:[],anunciando:false};
 if(E.diretorio.canal) return E.diretorio;
 var cliente=obterSupabase(), usuario=obterUsuario();
 if(!cliente||!usuario||!usuario.id) return E.diretorio;
 var sessao=E, canal;
 try{
  canal=cliente.channel('salve-salas-abertas',{
   config:{broadcast:{self:false},
    presence:{key:String(usuario.id)}}});
 }catch(e){ return E.diretorio; }
 E.diretorio.canal=canal;
 // O Salao de Jogos (aba Jogos) ja assina este mesmo canal de
 // salas abertas, e o Supabase devolve o canal ja assinado:
 // registrar presence de novo lanca erro. Era esse erro, sem
 // protecao, que matava a montagem da tela e deixava o corpo
 // vazio na primeira entrada (sair e entrar de novo funcionava
 // porque a saida removia o canal compartilhado).
 try{
  canal.on('presence',{event:'sync'},function(){
   if(E===sessao) atualizarDiretorioSalas();
  });
 }catch(e){
  // Canal compartilhado ja assinado: reaproveita como esta.
  var espera=0;
  var conferir=function(){
   if(E!==sessao||!E.diretorio||E.diretorio.canal!==canal) return;
   if(canal.state==='joined'){
    E.diretorio.conectado=true;
    atualizarDiretorioSalas(); anunciarSalaAberta();
    // Sem o sync proprio, confere a presence de tempos em tempos.
    E.diretorio.timer=setInterval(function(){
     if(E===sessao) atualizarDiretorioSalas();
    },4000);
    if(E.timers) E.timers.push(E.diretorio.timer);
   }else if(++espera<20) setTimeout(conferir,500);
  };
  conferir();
  return E.diretorio;
 }
 try{
  canal.subscribe(function(status){
   if(E!==sessao) return;
   if(status==='SUBSCRIBED'){
    E.diretorio.conectado=true;
    atualizarDiretorioSalas();
    anunciarSalaAberta();
   }else if(status==='CHANNEL_ERROR'||status==='TIMED_OUT'){
    E.diretorio.conectado=false;
   }
  });
 }catch(e){}
 return E.diretorio;
}
function atualizarDiretorioSalas(){
 if(!E||!E.diretorio||!E.diretorio.canal) return;
 var estado={};
 try{ estado=E.diretorio.canal.presenceState()||{}; }catch(e){}
 var salas=[];
 Object.keys(estado).forEach(function(chave){
  var entradas=estado[chave]||[];
  if(!entradas.length) return;
  var p=entradas[entradas.length-1];
  if(!p.codigo||salaPadraoPorCodigo(p.codigo)) return;
  salas.push({codigo:String(p.codigo),
   anfitriao:p.anfitriao||'Jogador',
   tamanhoSala:p.tamanhoSala||4,
   dentro:p.dentro||1,
   fase:p.fase||'lobby'});
 });
 salas.sort(function(a,b){
  if((a.fase==='lobby')!==(b.fase==='lobby'))
   return a.fase==='lobby'?-1:1;
  if(a.dentro!==b.dentro) return b.dentro-a.dentro;
  return a.anfitriao<b.anfitriao?-1:1;
 });
 E.diretorio.salas=salas;
 var botao=document.getElementById('jsalve-botao-salas');
 if(botao) botao.textContent='🔍 Pesquisar sala'+
  (salas.length?' ('+salas.length+')':'')+
  (E.mostrarSalasAbertas?' ▴':' ▾');
 var lista=document.getElementById('jsalve-salas-abertas');
 if(lista&&E.mostrarSalasAbertas) desenharListaSalasAbertas(lista);
}
function anunciarSalaAberta(){
 // Anuncia tambem a sala padrao: e assim que o Salao de Jogos
 // (embaixo da grade) mostra todas as salas ao vivo.
 if(!E||!E.multi.ativo||!E.multi.host) return;
 var diretorio=garantirDiretorioSalas();
 if(!diretorio||!diretorio.canal||!diretorio.conectado) return;
 try{
  diretorio.canal.track({codigo:E.multi.codigo,
   anfitriao:E.multi.meuNome,tamanhoSala:E.tamanhoSala,
   nomeSala:E.multi.nomeSala||'',
   pessoas:E.multi.presenca.map(function(p){ return p.nome; })
    .slice(0,10),
   dentro:Math.max(1,E.multi.presenca.length),fase:E.modo});
  diretorio.anunciando=true;
 }catch(e){}
}
function retirarSalaAberta(){
 if(!E||!E.diretorio||!E.diretorio.canal||
    !E.diretorio.anunciando) return;
 E.diretorio.anunciando=false;
 try{ if(E.diretorio.canal.untrack) E.diretorio.canal.untrack(); }
 catch(e){}
}
function pararDiretorioSalas(){
 if(!E||!E.diretorio) return;
 retirarSalaAberta();
 var canal=E.diretorio.canal;
 if(E.diretorio.timer) clearInterval(E.diretorio.timer);
 E.diretorio={canal:null,conectado:false,salas:[],anunciando:false};
 if(!canal) return;
 var cliente=obterSupabase();
 try{
  if(cliente&&cliente.removeChannel) cliente.removeChannel(canal);
  else if(canal.unsubscribe) canal.unsubscribe();
 }catch(e){}
}
function desenharListaSalasAbertas(lista){
 lista.innerHTML='';
 var salas=(E.diretorio&&E.diretorio.salas)||[];
 if(!salas.length){
  lista.appendChild(el('p','jsalve-texto',
   'Nenhuma sala aberta agora. Crie a sua aqui embaixo e ela '+
   'aparece nesta lista para os outros entrarem. 🙏'));
  return;
 }
 salas.forEach(function(sala){
  var botao=el('button','jsalve-sala-aberta');
  botao.type='button';
  var cresce=el('span','jsalve-cresce');
  cresce.appendChild(el('b','','🚪 Sala de '+sala.anfitriao));
  cresce.appendChild(el('span','',
   sala.dentro+' de '+sala.tamanhoSala+' dentro · '+
   (sala.fase==='lobby'?'esperando jogadores':'jogando agora')));
  botao.appendChild(cresce);
  botao.appendChild(el('span','jsalve-sala-entrar','Entrar'));
  botao.onclick=function(){ entrarNaSala(sala.codigo,false); };
  lista.appendChild(botao);
 });
}
function entrarNaSala(codigo,host,opcoes){
 garantirPodeJogar(function(pode){
  if(pode) entrarNaSalaInterno(codigo,host,opcoes);
 });
}
function entrarNaSalaInterno(codigo,host,opcoes){
 var cliente=obterSupabase(), usuario=obterUsuario();
 if(!cliente||!usuario||!usuario.id){
  E.avisoSala=!cliente?
   'Não consegui falar com o servidor da Rede agora, então a sala não abre. Jogar junto precisa de internet. Você pode jogar com bots agora.':
   'Para jogar junto é preciso estar com a sua conta da Rede aberta neste aparelho. Você pode jogar com bots agora.';
  desenhar(); return;
 }
 pararObservadoresSalas();
 sairDaSala();
 var padrao=salaPadraoPorCodigo(codigo);
 E.multi.ativo=true;
 E.multi.host=(padrao&&!(opcoes&&opcoes.restaurar))?false:!!host;
 E.multi.codigo=codigo;
 E.multi.padrao=!!padrao;
 E.multi.nomeSala=padrao?padrao.nome:
  ((opcoes&&opcoes.nomeSala)||'');
 E.multi.entrouEm=Date.now();
 var salaRestaurar=(opcoes&&opcoes.restaurar&&
   opcoes.restaurar.sala)||null;
 E.multi.sentado=!!(salaRestaurar&&salaRestaurar.sentado);
 E.multi.assento=salaRestaurar?(salaRestaurar.assento||0):0;
 E.multi.sentadoEm=E.multi.sentado?Date.now():0;
 E.multi.estadoPedidoPara=null;
 E.multi.meuId=String(usuario.id);
 E.multi.meuNome=usuario.nome||usuario.usuario||'Você';
 E.multi.presenca=[]; E.multi.conectado=false;
 garantirDiretorioSalas();
 var restaurar=(opcoes&&opcoes.restaurar)||null;
 if(restaurar){
  // Voltou pra mesma sala/partida onde estava (tela bloqueada,
  // outro app, pagina recarregada): anfitriao retoma a partida
  // com o prazo deslocado; convidado ve o estado salvo e pede
  // o atual ao anfitriao ao conectar.
  E.partida=restaurar.partida||null;
  E.publica=restaurar.publica||null;
  E.chat=restaurar.chat||[];
  E.totalSolo=restaurar.totalSolo||E.totalSolo;
  if(restaurar.sala){
   if(restaurar.sala.tamanhoSala)
    E.tamanhoSala=restaurar.sala.tamanhoSala;
   if(typeof restaurar.sala.completarBots==='boolean')
    E.completarBots=restaurar.sala.completarBots;
  }
  if(E.partida)
   deslocarPrazos(Date.now()-((opcoes&&opcoes.salvoEm)||Date.now()));
  E.publicaRecebidaEm=Date.now();
  E.modo=(E.partida||E.publica)?'partida':'lobby';
 }else{
  E.partida=null; E.publica=null;
  E.modo='lobby';
 }
 E.avisoSala='Falando com o servidor da Rede... 🙏';
 desenhar();
 var canal;
 try{
  canal=cliente.channel('salve-'+codigo,{
   config:{broadcast:{self:false},presence:{key:E.multi.meuId}}});
 }catch(e){
  E.multi.ativo=false; E.modo='inicio';
  E.avisoSala='Não consegui abrir a sala agora. Tente de novo ou jogue com bots.';
  desenhar(); return;
 }
 E.multi.canal=canal;
 var sessao=E, respondeu=false;
 canal.on('presence',{event:'sync'},function(){
  if(E===sessao&&E.multi.canal) atualizarPresenca();
 });
 canal.on('broadcast',{event:'estado'},function(msg){
  if(E!==sessao||E.multi.host) return;
  var novo=msg&&msg.payload;
  if(!novo) return;
  E.publica=novo;
  E.publicaRecebidaEm=Date.now();
  E.modo='partida';
  desenhar();
  registrarProgressoFim();
 });
 canal.on('broadcast',{event:'chat'},function(msg){
  var p=msg&&msg.payload;
  if(E!==sessao||!p||p.id===E.multi.meuId) return;
  adicionarMensagemChat(p,false);
 });
 canal.on('broadcast',{event:'acao'},function(msg){
  if(E!==sessao||!E.multi.host) return;
  receberAcao(msg&&msg.payload);
 });
 canal.on('broadcast',{event:'lobby'},function(msg){
  var p=msg&&msg.payload;
  if(E!==sessao||E.multi.host||!p) return;
  if(p.de&&E.multi.hostId&&p.de!==E.multi.hostId) return;
  if(p.tamanhoSala) E.tamanhoSala=Math.max(1,Math.min(4,p.tamanhoSala));
  if(typeof p.completarBots==='boolean') E.completarBots=p.completarBots;
  if(E.modo==='lobby') desenhar();
 });
 canal.on('broadcast',{event:'voz'},function(msg){
  if(E===sessao) receberSinalVoz(msg&&msg.payload);
 });
 var timerFalha=setTimeout(function(){
  if(E!==sessao||respondeu) return;
  respondeu=true; sairDaSala(); E.modo='inicio';
  E.avisoSala='A sala não respondeu (sem internet?). Tente de novo ou jogue com bots.';
  desenhar();
 },9000);
 E.timers.push(timerFalha);
 try{
  canal.subscribe(function(status){
   if(E!==sessao) return;
   if(status==='SUBSCRIBED'){
    respondeu=true; clearTimeout(timerFalha);
    E.multi.conectado=true; E.avisoSala='';
    if(E.callbacks.aoEntrarSala){
     try{ E.callbacks.aoEntrarSala(codigo); }catch(e){}
    }
    anunciarPresenca();
    atualizarBotaoMicrofone();
    desenhar();
    if(E.multi.host){ enviarLobby(); anunciarSalaAberta(); }
    else enviarMulti('acao',{tipo:'pedir-estado',de:E.multi.meuId});
    if(opcoes&&opcoes.restaurar){
     if(E.multi.host&&E.partida) publicarEstado();
     if(!E.multi.host&&E.modo==='partida'){
      // anfitriao nao voltou: nao fica preso numa partida morta;
      // volta pro lobby da mesma sala e pode comecar outra
      var timerSemHost=setTimeout(function(){
       if(E!==sessao||E.multi.host||E.modo!=='partida') return;
       if(E.multi.presenca.some(function(p){ return p.host; })) return;
       E.partida=null; E.publica=null;
       E.modo='lobby';
       E.avisoSala='O anfitrião saiu enquanto você estava fora e a partida acabou. Quem ficou pode começar outra aqui. 🙏';
       limparSnapshotSeMeu();
       atualizarPresenca(); desenhar();
      },5000);
      E.timers.push(timerSemHost);
     }
    }
   }else if(status==='CHANNEL_ERROR'||status==='TIMED_OUT'){
    if(respondeu) return;
    respondeu=true; clearTimeout(timerFalha);
    sairDaSala(); E.modo='inicio';
    E.avisoSala='Não consegui abrir a sala agora (precisa de internet). Tente de novo ou jogue com bots.';
    desenhar();
   }
  });
 }catch(e){
  clearTimeout(timerFalha); sairDaSala(); E.modo='inicio';
  E.avisoSala='Não consegui abrir a sala agora. Tente de novo ou jogue com bots.';
  desenhar();
 }
}
function anunciarPresenca(){
 if(!E.multi.canal||!E.multi.conectado) return;
 try{
  E.multi.canal.track({id:E.multi.meuId,nome:E.multi.meuNome,
   host:E.multi.host,voz:!!(E.voz&&E.voz.ligado),
   sentado:!!E.multi.sentado,assento:E.multi.assento||0,
   sentadoEm:E.multi.sentadoEm||0,
   entrouEm:E.multi.entrouEm||0,
   tamanhoSala:E.tamanhoSala,completarBots:E.completarBots});
 }catch(e){}
}
function enviarLobby(){
 if(!E.multi.host) return;
 enviarMulti('lobby',{de:E.multi.meuId,tamanhoSala:E.tamanhoSala,
  completarBots:E.completarBots});
 anunciarPresenca();
 anunciarSalaAberta();
}
function maisAntigoDaSala(lista){
 return lista.slice().sort(function(a,b){
  if((a.entrouEm||0)!==(b.entrouEm||0))
   return (a.entrouEm||0)-(b.entrouEm||0);
  return a.id<b.id?-1:1;
 })[0]||null;
}
function atualizarPresenca(){
 var estado={};
 try{ estado=E.multi.canal.presenceState()||{}; }catch(e){}
 var lista=[];
 Object.keys(estado).forEach(function(chave){
  var entradas=estado[chave]||[];
  if(entradas.length){
   var p=entradas[entradas.length-1];
   lista.push({id:String(p.id||chave),nome:p.nome||'Jogador',
    host:!!p.host,voz:!!p.voz,entrouEm:p.entrouEm||0,
    sentado:!!p.sentado,assento:p.assento||0,
    sentadoEm:p.sentadoEm||0,
    tamanhoSala:p.tamanhoSala,completarBots:p.completarBots});
  }
 });
 lista.sort(function(a,b){
  if(a.host!==b.host) return a.host?-1:1;
  return a.nome<b.nome?-1:1;
 });
 var hostAntes=E.multi.hostId;
 E.multi.presenca=lista;
 if(E.multi.sentado&&E.multi.assento){
  var conflito=lista.some(function(p){
   return p.id!==E.multi.meuId&&p.sentado&&
    p.assento===E.multi.assento&&
    ((p.sentadoEm||0)<(E.multi.sentadoEm||0)||
     ((p.sentadoEm||0)===(E.multi.sentadoEm||0)&&
      p.id<E.multi.meuId));
  });
  if(conflito){
   E.multi.sentado=false; E.multi.assento=0; E.multi.sentadoEm=0;
   anunciarPresenca();
  }
 }
 var anfitrioes=lista.filter(function(p){ return p.host; });
 if(anfitrioes.length>1&&E.modo==='lobby'){
  var vencedor=maisAntigoDaSala(anfitrioes);
  if(E.multi.host&&vencedor.id!==E.multi.meuId){
   E.multi.host=false;
   anunciarPresenca();
   retirarSalaAberta();
  }
  anfitrioes=[vencedor];
 }
 var hostAtual=anfitrioes[0]||null;
 E.multi.hostId=hostAtual?hostAtual.id:null;
 if(hostAtual&&E.timerEleicao){
  clearTimeout(E.timerEleicao); E.timerEleicao=null;
 }
 if(!E.multi.host&&hostAtual){
  if(hostAtual.tamanhoSala) E.tamanhoSala=hostAtual.tamanhoSala;
  if(typeof hostAtual.completarBots==='boolean')
   E.completarBots=hostAtual.completarBots;
  if(E.multi.conectado&&
     E.multi.estadoPedidoPara!==hostAtual.id){
   E.multi.estadoPedidoPara=hostAtual.id;
   enviarMulti('acao',{tipo:'pedir-estado',de:E.multi.meuId});
  }
 }
 if(hostAntes&&hostAntes!==E.multi.meuId&&
    !lista.some(function(p){ return p.id===hostAntes; })&&
    E.modo==='partida'&&E.publica&&E.publica.fase!=='fim'){
  E.partida=null; E.publica=null;
  fecharChatJanela();
  E.modo='lobby';
  E.avisoSala='O anfitrião saiu e a partida acabou. Quem ficou pode começar outra aqui. 🙏';
 }
 if(!hostAtual&&lista.length&&E.modo==='lobby'&&
    !E.timerEleicao){
  var sessao=E;
  E.timerEleicao=setTimeout(function(){
   if(E!==sessao) return;
   E.timerEleicao=null;
   if(E.modo!=='lobby'||E.multi.host) return;
   if(E.multi.presenca.some(function(p){ return p.host; }))
    return;
   var escolhido=maisAntigoDaSala(E.multi.presenca);
   if(escolhido&&escolhido.id===E.multi.meuId){
    E.multi.host=true;
    anunciarPresenca();
    enviarLobby();
    desenhar();
   }
  },900);
  E.timers.push(E.timerEleicao);
 }
 if(E.multi.host&&E.partida) publicarEstado();
 if(E.multi.host) anunciarSalaAberta();
 if(E.modo==='lobby') desenhar();
 else atualizarQuemFalando();
}

function receberAcao(p){
 if(!p||!p.de) return;
 if(p.tipo==='pedir-estado'){
  if(E.partida) publicarEstado();
  return;
 }
 if(p.tipo==='chat'){
  var jogador=jogadorPartida(p.de);
  var presenca=E.multi.presenca.filter(function(x){
   return x.id===String(p.de); })[0];
  var msg={id:String(p.de),
   nome:(jogador&&jogador.nome)||(presenca&&presenca.nome)||'Jogador',
   emoji:(jogador&&jogador.emoji)||'😀',bot:false,
   texto:String(p.texto||'').slice(0,240)};
  if(msg.texto&&!contemOfensa(msg.texto)){
   adicionarMensagemChat(msg,false);
   enviarMulti('chat',msg);
  }
  return;
 }
 if(!E.partida) return;
 if(p.tipo==='letra') escolherLetra(p.de,p.letra);
}

function sairDaSala(){
 if(!E||!E.multi) return;
 desligarVozTotal();
 retirarSalaAberta();
 if(E.timerEleicao){ clearTimeout(E.timerEleicao); E.timerEleicao=null; }
 var canal=E.multi.canal;
 E.multi.canal=null; E.multi.conectado=false; E.multi.ativo=false;
 E.multi.presenca=[]; E.multi.hostId=null;
 E.multi.padrao=false; E.multi.nomeSala='';
 E.multi.sentado=false; E.multi.assento=0; E.multi.sentadoEm=0;
 E.multi.estadoPedidoPara=null;
 atualizarBotaoMicrofone();
 if(canal){
  try{ if(canal.untrack) canal.untrack(); }catch(e){}
  var cliente=obterSupabase();
  try{
   if(cliente&&cliente.removeChannel) cliente.removeChannel(canal);
   else if(canal.unsubscribe) canal.unsubscribe();
  }catch(e){}
 }
}
function sentadosDaSala(){
 return E.multi.presenca.filter(function(p){
  return p.sentado&&p.assento>=1&&p.assento<=4;
 }).sort(function(a,b){ return a.assento-b.assento; });
}
function alternarAssento(numero){
 if(E.modo!=='lobby'||!E.multi.conectado) return;
 if(E.multi.sentado&&E.multi.assento===numero){
  E.multi.sentado=false; E.multi.assento=0; E.multi.sentadoEm=0;
 }else{
  var ocupado=E.multi.presenca.some(function(p){
   return p.id!==E.multi.meuId&&p.sentado&&p.assento===numero; });
  if(ocupado||numero>E.tamanhoSala) return;
  E.multi.sentado=true; E.multi.assento=numero;
  E.multi.sentadoEm=Date.now();
 }
 anunciarPresenca();
 // mostra na hora, sem esperar a volta da presenca
 E.multi.presenca=E.multi.presenca.map(function(p){
  if(p.id!==E.multi.meuId) return p;
  return Object.assign({},p,{sentado:E.multi.sentado,
   assento:E.multi.assento});
 });
 desenhar();
}
function comecarPartidaSala(){
 garantirPodeJogar(function(pode){
  if(pode) comecarPartidaSalaInterno();
 });
}
function comecarPartidaSalaInterno(){
 if(!E.multi.host) return;
 var jogadores=sentadosDaSala().slice(0,E.tamanhoSala)
  .map(function(p){
   return novoJogador(p.id,p.nome,
    EMOJIS_JOGADOR[(p.assento-1)%4],false,p.assento);
  });
 if(!jogadores.some(function(j){ return j.id===E.multi.meuId; })){
  E.avisoSala='Sente num assento para começar a partida. 🪑';
  desenhar(); return;
 }
 if(E.completarBots){
  var ocupados=jogadores.map(function(j){ return j.numero; });
  var bots=embaralhar(BOTS), bi=0;
  for(var assento=1;assento<=E.tamanhoSala&&bi<bots.length;assento++){
   if(ocupados.indexOf(assento)>=0) continue;
   jogadores.push(novoJogador('bot-'+bots[bi].nome,bots[bi].nome,
    bots[bi].emoji,true,assento));
   bi++;
  }
 }
 if(jogadores.length<1){
  E.avisoSala='Sente num assento para começar a partida. 🪑';
  desenhar(); return;
 }
 E.modo='partida'; E.avisoSala='';
 anunciarSalaAberta();
 comecarPartida(jogadores);
}
function comecarPartidaSolo(){
 garantirPodeJogar(function(pode){
  if(pode) comecarPartidaSoloInterno();
 });
}
function comecarPartidaSoloInterno(){
 pararObservadoresSalas();
 pararDiretorioSalas();
 sairDaSala();
 E.multi.ativo=false; E.multi.host=true;
 E.multi.meuId='eu'; E.multi.meuNome=meuNome();
 var jogadores=[novoJogador('eu',E.multi.meuNome,'😀',false)];
 embaralhar(BOTS).slice(0,E.totalSolo-1).forEach(function(b){
  jogadores.push(novoJogador('bot-'+b.nome,b.nome,b.emoji,true));
 });
 jogadores=embaralhar(jogadores);
 jogadores.forEach(function(j,i){ j.numero=i+1; });
 E.modo='partida';
 comecarPartida(jogadores);
}

function acaoMinha(tipo,extra){
 if(E.multi.ativo&&!E.multi.host){
  var payload={tipo:tipo,de:E.multi.meuId};
  if(extra) for(var k in extra) payload[k]=extra[k];
  enviarMulti('acao',payload);
  return;
 }
 if(tipo==='letra') escolherLetra(E.multi.meuId,extra.letra);
}

function adicionarMensagemChat(msg,ehBotDoAnfitriao){
 if(!E) return;
 msg.em=Date.now();
 E.chat.push(msg);
 if(E.chat.length>120) E.chat=E.chat.slice(-120);
 if(ehBotDoAnfitriao&&E.multi.ativo&&E.multi.host)
  enviarMulti('chat',msg);
 if(E.chatAberto) desenharMensagensChat();
 else if(E.modo!=='lobby'){
  E.chatNaoLidas=(E.chatNaoLidas||0)+1;
  var botao=document.getElementById('jsalve-chat-btn');
  if(botao) botao.textContent='💬 Chat'+
   (E.chatNaoLidas?' ('+E.chatNaoLidas+')':'');
 }
 atualizarChatSalaPadrao();
}
function enviarMensagemChat(texto){
 texto=String(texto||'').trim().slice(0,240);
 if(!texto) return false;
 if(contemOfensa(texto)){
  E.chatAviso='Aqui é uma comunidade cristã: essa mensagem '+
   'tem palavra imprópria e não foi enviada. 🙏';
  return false;
 }
 E.chatAviso='';
 var eu=E.publica?E.publica.jogadores.filter(function(j){
  return j.id===E.multi.meuId; })[0]:null;
 var msg={id:E.multi.meuId,nome:E.multi.meuNome||meuNome(),
  emoji:(eu&&eu.emoji)||'😀',bot:false,texto:texto};
 adicionarMensagemChat(msg,false);
 if(E.multi.ativo&&E.multi.host) enviarMulti('chat',msg);
 else if(E.multi.ativo)
  enviarMulti('acao',{tipo:'chat',de:E.multi.meuId,texto:texto});
 else{
  // solo: um bot responde de vez em quando
  if(Math.random()<0.45&&E.partida){
   var bots=E.partida.jogadores.filter(function(j){ return j.bot; });
   if(bots.length){
    var bot=escolher(bots), sessao=E;
    var timer=setTimeout(function(){
     if(E!==sessao||!E.partida) return;
     adicionarMensagemChat({id:bot.id,nome:bot.nome,
      emoji:bot.emoji,bot:true,
      texto:escolher(FRASES_BOT)},false);
    },900+Math.random()*1600);
    E.timers.push(timer);
   }
  }
 }
 return true;
}
function campoAntiSenha(campo,nomeNeutro){
 campo.name=nomeNeutro;
 campo.type='text';
 campo.setAttribute('autocomplete','off');
 campo.setAttribute('autocorrect','off');
 campo.setAttribute('spellcheck','false');
 campo.setAttribute('aria-autocomplete','none');
 campo.setAttribute('data-form-type','other');
 campo.setAttribute('data-lpignore','true');
 campo.setAttribute('data-1p-ignore','true');
 campo.setAttribute('data-bwignore','true');
 if(!E.campoTocou) campo.readOnly=true;
 function liberar(){
  E.campoTocou=true;
  if(campo.readOnly)
   setTimeout(function(){ campo.readOnly=false; },60);
 }
 campo.addEventListener('pointerdown',liberar);
 campo.addEventListener('touchstart',liberar,{passive:true});
 return liberar;
}
function desenharMensagensChat(){
 var caixa=document.getElementById('jsalve-chat-msgs');
 if(!caixa) return;
 caixa.innerHTML='';
 if(!E.chat.length)
  caixa.appendChild(el('div','jsalve-msg sistema',
   'Sem mensagens ainda.'));
 E.chat.forEach(function(msg){
  var minha=msg.id===E.multi.meuId;
  var balao=el('div','jsalve-msg'+(minha?' minha':''));
  var nome=el('button','jsalve-msg-nome',
   (msg.emoji||'😀')+' '+msg.nome+(msg.bot?' 🤖':'')+
   (minha?' (você)':''));
  nome.type='button';
  nome.title=minha||msg.bot?'':'Toque para denunciar';
  nome.onclick=function(){
   if(!minha&&!msg.bot)
    abrirOpcoesJogador({id:msg.id,nome:msg.nome,
     emoji:msg.emoji,bot:false});
  };
  balao.appendChild(nome);
  balao.appendChild(document.createTextNode(msg.texto));
  caixa.appendChild(balao);
 });
 caixa.scrollTop=caixa.scrollHeight;
 var aviso=document.getElementById('jsalve-chat-aviso');
 if(aviso) aviso.textContent=E.chatAviso||'';
}
function abrirChatJanela(){
 fecharChatJanela();
 E.chatAberto=true;
 E.chatNaoLidas=0;
 var janela=el('div','jsalve-chat-janela');
 janela.id='jsalve-chat-janela';
 var topo=el('div','jsalve-chat-topo');
 topo.appendChild(el('b','','💬 Chat'));
 var fechar=el('button','jsalve-chat-x','✕');
 fechar.type='button';
 fechar.setAttribute('aria-label','Fechar o chat e voltar à mesa');
 fechar.onclick=function(){ fecharChatJanela(); desenhar(); };
 topo.appendChild(fechar);
 var msgs=el('div','jsalve-chat-msgs');
 msgs.id='jsalve-chat-msgs';
 var aviso=el('div','jsalve-chat-aviso');
 aviso.id='jsalve-chat-aviso';
 var barra=el('div','jsalve-chat-barra');
 var campo=document.createElement('input');
 campo.id='jsalve-chat-campo';
 campo.className='jsalve-chat-campo';
 campo.maxLength=240;
 campo.placeholder='Escrever mensagem...';
 campo.setAttribute('enterkeyhint','send');
 campoAntiSenha(campo,'mensagem-jogo');
 campo.value=E.rascunhoChat||'';
 campo.oninput=function(){ E.rascunhoChat=campo.value; };
 var enviar=el('button','jsalve-chat-enviar','➤');
 enviar.type='button';
 enviar.setAttribute('aria-label','Enviar mensagem');
 function mandar(){
  if(enviarMensagemChat(campo.value)){
   campo.value=''; E.rascunhoChat='';
  }
  desenharMensagensChat();
  try{ campo.focus(); }catch(e){}
 }
 enviar.onclick=mandar;
 campo.onkeydown=function(ev){
  if(ev.key==='Enter'){ ev.preventDefault(); mandar(); }
 };
 barra.append(campo,enviar);
 janela.append(topo,msgs,aviso,barra);
 E.raiz.appendChild(janela);
 desenharMensagensChat();
}
function fecharChatJanela(){
 E.chatAberto=false;
 var janela=document.getElementById('jsalve-chat-janela');
 if(janela&&janela.parentNode)
  janela.parentNode.removeChild(janela);
}

// ===== Voz entre jogadores da sala (WebRTC, igual aos outros) =====
var STUN_VOZ=[{urls:'stun:stun.l.google.com:19302'},
 {urls:'stun:stun1.l.google.com:19302'}];
function textoBotaoMicrofone(){
 return E&&E.voz.ligado?'🎤 Microfone ligado ✓':'🎤 Microfone da sala';
}
function avisarVoz(texto){
 var aviso=document.getElementById('jsalve-voz-aviso');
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
 var mic=document.getElementById('jsalve-microfone-topo');
 if(!mic||!E) return;
 mic.textContent=E.voz.ligado?'🎙️':'🔇';
 mic.classList.toggle('jsalve-mic-ligado',!!E.voz.ligado);
 mic.setAttribute('aria-pressed',E.voz.ligado?'true':'false');
 mic.setAttribute('aria-label',E.voz.ligado?
  'Desligar microfone':'Ativar microfone para conversar na sala');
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
  avisarVoz('O microfone é para conversar na sala: entre numa sala com código e ative por aqui. 🎙️');
  return Promise.resolve(false);
 }
 if(E.voz.pedindo) return Promise.resolve(false);
 var midia=navigator.mediaDevices;
 if(!midia||!midia.getUserMedia||typeof RTCPeerConnection==='undefined'){
  avisarVoz('Este aparelho/navegador não liberou microfone aqui. Sem problema: o jogo continua normal. 🙏');
  return Promise.resolve(false);
 }
 E.voz.pedindo=true;
 var sessao=E;
 return midia.getUserMedia({audio:{echoCancellation:true,
   noiseSuppression:true,autoGainControl:true},video:false})
  .then(function(stream){
   if(E!==sessao){ pararStream(stream); return false; }
   E.voz.pedindo=false; E.voz.stream=stream;
   E.voz.analisadorLocal=null; E.voz.ligado=true;
   atualizarBotaoMicrofone(); anunciarPresenca(); monitorarNivelVoz();
   var trilhaNova=stream.getAudioTracks()[0];
   for(var idPar in E.voz.pares){
    var parExistente=E.voz.pares[idPar];
    if(parExistente.remetente&&trilhaNova){
     try{
      var troca=parExistente.remetente.replaceTrack(trilhaNova);
      if(troca&&troca.catch) troca.catch(function(){});
     }catch(e){}
    }
   }
   E.multi.presenca.forEach(function(p){
    if(p.id!==E.multi.meuId) chamarParaVoz(p.id);
   });
   avisarVoz('🎙️ Microfone ligado: quem está na sala ouve você.');
   desenhar();
   return true;
  })
  .catch(function(){
   if(E===sessao) E.voz.pedindo=false;
   avisarVoz('Microfone não liberado (permissão negada ou sem microfone). Sem problema: o jogo continua normal e você ainda ouve quem ligar o dele. 🙏');
   return false;
  });
}
function pararStream(stream){
 if(!stream) return;
 try{ stream.getTracks().forEach(function(t){
  try{ t.stop(); }catch(e){} }); }catch(e){}
}
function desligarMicrofone(){
 if(!E) return;
 E.voz.ligado=false;
 pararStream(E.voz.stream); E.voz.stream=null;
 E.voz.analisadorLocal=null;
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
 atualizarQuemFalando(); atualizarBotaoMicrofone(); anunciarPresenca();
 avisarVoz('🔇 Microfone desligado. Você ainda ouve a sala.');
 desenhar();
}
function desligarVozTotal(){
 if(!E||!E.voz) return;
 if(E.multi.ativo&&E.multi.conectado) enviarSinalVoz(null,'tchau');
 E.voz.ligado=false;
 pararStream(E.voz.stream); E.voz.stream=null;
 E.voz.analisadorLocal=null;
 for(var id in E.voz.pares) fecharParVoz(id);
 E.voz.pares={}; E.voz.falando={};
 clearInterval(E.voz.timerNivel); E.voz.timerNivel=0;
 atualizarQuemFalando(); atualizarBotaoMicrofone();
}
function chamarParaVoz(id){
 if(!E.voz.ligado) return;
 if(String(E.multi.meuId)<String(id)){
  if(garantirParVoz(id)) ofertarVoz(id);
 }else enviarSinalVoz(id,'pronto');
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
  var trans=pc.addTransceiver('audio',{direction:'recvonly'});
  par.remetente=trans&&trans.sender;
 }
 pc.onicecandidate=function(ev){
  if(E!==sessao||!ev.candidate) return;
  var c=ev.candidate;
  enviarSinalVoz(id,'ice',{candidato:{candidate:c.candidate,
   sdpMid:c.sdpMid,sdpMLineIndex:c.sdpMLineIndex}});
 };
 pc.ontrack=function(ev){
  if(E!==sessao) return;
  var stream=(ev.streams&&ev.streams[0])||null;
  if(!stream&&typeof MediaStream!=='undefined'&&ev.track)
   stream=new MediaStream([ev.track]);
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
   avisarVoz('A voz com um jogador não conectou nesta rede (pode ser bloqueio da internet). O jogo continua normal. 🙏');
   fecharParVoz(id);
  }else if(pc.connectionState==='closed') fecharParVoz(id);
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
  if(local) enviarSinalVoz(id,'oferta',{sdp:{type:local.type,sdp:local.sdp}});
 }).catch(function(){ par.ofertando=false; });
}
function receberSinalVoz(p){
 if(!p||!p.de||p.de===E.multi.meuId) return;
 if(p.para&&p.para!==E.multi.meuId) return;
 var id=String(p.de);
 if(p.tipo==='tchau'){ fecharParVoz(id); return; }
 if(p.tipo==='pronto'){
  if(String(E.multi.meuId)<id&&garantirParVoz(id)) ofertarVoz(id);
  return;
 }
 if(p.tipo==='oferta'&&p.sdp){
  var par=garantirParVoz(id);
  if(!par) return;
  var pc=par.pc, sessao=E, precisaRenegociar=false;
  if(E.voz.ligado&&E.voz.stream&&par.remetente&&!par.remetente.track){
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
   .then(function(){ esvaziarFilaIce(parResp); }).catch(function(){});
  return;
 }
 if(p.tipo==='ice'&&p.candidato){
  var parIce=E.voz.pares[id];
  if(!parIce) return;
  if(parIce.pc.remoteDescription)
   parIce.pc.addIceCandidate(new RTCIceCandidate(p.candidato))
    .catch(function(){});
  else parIce.filaIce.push(p.candidato);
 }
}
function esvaziarFilaIce(par){
 var fila=par.filaIce||[];
 par.filaIce=[];
 fila.forEach(function(candidato){
  try{ par.pc.addIceCandidate(new RTCIceCandidate(candidato))
   .catch(function(){}); }catch(e){}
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
function atualizarQuemFalando(){
 if(!E) return;
 var mic=document.getElementById('jsalve-microfone-topo');
 if(mic) mic.classList.toggle('jsalve-falando',
  !!E.voz.falando[E.multi.meuId]);
 document.querySelectorAll('[data-jsalve-jogador]').forEach(function(elm){
  elm.classList.toggle('falando',
   !!E.voz.falando[elm.getAttribute('data-jsalve-jogador')]);
 });
}


function atualizarBotaoMusicaSalve(){
 var b=document.getElementById('jsalve-musica-topo'); if(!b) return;
 var estado=null;
 try{ estado=window.RC_MIDIA?window.RC_MIDIA.estadoAtual():null; }catch(e){}
 b.textContent=estado&&estado.tocando?'⏸️':'🎵';
 b.style.opacity=estado?'1':'.55';
 b.title=estado?(estado.tocando?'Pausar o louvor':'Retomar o louvor'):
  'Nenhum louvor tocando';
}

// ===== Telas =====
var REGRAS_SALVE=[
 'De 1 a 4 jogadores. Uma palavra da Bíblia fica escondida, com o tema e uma dica de versículo na tela.',
 'Na sua vez, toque numa letra do teclado da tela. Acertou? A letra aparece e você joga de novo.',
 'Errou? O leão 🦁 anda um passo pra ovelhinha 🐑 e a vez passa. Com 6 erros, o leão pega a ovelha.',
 'Quem completar a palavra salva a ovelha e ganha +1 ponto no perfil. Jogando sozinho também vale.',
 'São 5 palavras por partida. No fim, quem salvou mais ovelhas vence.',
 'Acento não atrapalha: a letra A vale para Á, Ã e Â.',
 'Nos três pontinhos ⋮: 🎤 microfone da sala, 🎵 áudio do louvor, 📖 regras e 🚪 sair.',
 'No fim da partida, dê 👍 para quem jogou bem ou 🚫 denuncie quem desrespeitou. Clicar no nome no chat também abre a denúncia.'
];
function desenhar(){
 if(!E||!E.corpo) return;
 var corpo=E.corpo;
 corpo.innerHTML='';
 var topoFixo=document.getElementById('jsalve-topo-fixo');
 if(topoFixo) topoFixo.style.display=
  E.modo==='partida'?'none':'';
 atualizarBotaoMicrofone();
 atualizarBotaoMusicaSalve();
 if(E.modo==='bloqueado'){ desenharBloqueado(corpo); return; }
 if(E.modo==='verificando'){
  var espera=el('div','jsalve-cartao');
  espera.appendChild(el('h3','','🐑 '+TITULO));
  espera.appendChild(el('p','jsalve-texto','Conferindo... 🙏'));
  corpo.appendChild(espera);
  return;
 }
 if(E.modo==='inicio'){ desenharInicio(corpo); return; }
 if(E.modo==='lobby'){ desenharLobby(corpo); return; }
 desenharPartida(corpo);
}
function desenharInicio(corpo){
 // Rede/canal nunca pode derrubar a tela: sem isso, um erro aqui
 // deixava o corpo vazio na primeira entrada.
 try{ garantirObservadoresSalas(); }catch(e){}
 try{ garantirDiretorioSalas(); }catch(e){}
 var cartao=el('div','jsalve-cartao jsalve-inicio-limpo');
 var topoInicio=el('div','jsalve-inicio-topo-limpo');
 var voltarInicio=el('button','jsalve-inicio-btn','‹');
 voltarInicio.type='button';
 voltarInicio.setAttribute('aria-label','Voltar');
 voltarInicio.onclick=function(){
  if(typeof sairDoJogo==='function') sairDoJogo();
  else fecharInterno(true); };
 var configInicio=el('button','jsalve-inicio-btn','⚙️');
 configInicio.type='button';
 configInicio.setAttribute('aria-label',
  'Configuração: microfone, louvor, regras e sair');
 configInicio.onclick=function(){ abrirMenu(); };
 topoInicio.append(voltarInicio,configInicio);
 cartao.appendChild(topoInicio);
 cartao.appendChild(el('h3','','🐑 '+TITULO));
 cartao.appendChild(el('p','jsalve-slogan',SLOGAN));
 if(E.avisoSala)
  cartao.appendChild(el('p','jsalve-objetivo',E.avisoSala));
 var grade=el('div','jsalve-salas-padrao');
 SALAS_PADRAO.forEach(function(sala){
  var botao=el('button','jsalve-sala-padrao');
  botao.type='button';
  botao.appendChild(el('span','jsalve-sala-emoji',sala.emoji));
  botao.appendChild(el('span','jsalve-sala-nome',sala.nome));
  var dentro=el('span','jsalve-sala-dentro',textoDentroSala(
   E.observadoresSalas&&E.observadoresSalas[sala.codigo]?
    E.observadoresSalas[sala.codigo].total:null));
  dentro.id='jsalve-sala-padrao-'+sala.codigo+'-dentro';
  botao.appendChild(dentro);
  botao.appendChild(el('span','jsalve-sala-entrar','Entrar'));
  botao.onclick=function(){ entrarNaSala(sala.codigo,false); };
  grade.appendChild(botao);
 });
 cartao.appendChild(grade);
 var totalAbertas=(E.diretorio&&E.diretorio.salas.length)||0;
 linhaBotoes(cartao,[{
  texto:'🔍 Pesquisar sala'+
   (totalAbertas?' ('+totalAbertas+')':'')+
   (E.mostrarSalasAbertas?' ▴':' ▾'),
  classe:'jsalve-azul',id:'jsalve-botao-salas',
  fn:function(){
   E.mostrarSalasAbertas=!E.mostrarSalasAbertas;
   garantirDiretorioSalas();
   atualizarDiretorioSalas();
   desenhar();
  }},{
  texto:'➕ Criar sala',classe:'jsalve-verde',
  fn:function(){ entrarNaSala(gerarCodigoSala(),true); }}]);
 if(E.mostrarSalasAbertas){
  // Entrada padrao (David, 27/12): Pesquisar sala abre
  // lista + codigo + convidar + quantos jogadores.
  var painel=el('div','jsalve-pesquisar-painel');
  var lista=el('div','jsalve-salas-abertas');
  lista.id='jsalve-salas-abertas';
  desenharListaSalasAbertas(lista);
  painel.appendChild(lista);
 var entrada=document.createElement('input');
 entrada.className='jsalve-entrada-codigo';
 entrada.id='jsalve-codigo-entrada';
 entrada.maxLength=5; entrada.placeholder='CÓDIGO';
 entrada.setAttribute('autocapitalize','characters');
 entrada.setAttribute('autocomplete','off');
 var linhaCodigo=el('div','jsalve-codigo-linha');
 linhaCodigo.appendChild(entrada);
 var bCodigo=el('button','jsalve-amarelo','Entrar com código');
 bCodigo.type='button';
 bCodigo.onclick=function(){
  var codigo=(entrada.value||'').trim().toUpperCase();
  if(codigo.length<4){
   E.avisoSala='Digite o código da sala (5 letras e números) para entrar.';
   desenhar(); return;
  }
  entrarNaSala(codigo,false);
 };
 linhaCodigo.appendChild(bCodigo);
 painel.appendChild(linhaCodigo);
 if(E.callbacks.convidarAmigos) linhaBotoes(painel,[
  {texto:'👥 Convidar amigos',classe:'jsalve-azul',
   fn:function(){ E.callbacks.convidarAmigos(); }}
 ]);
 painel.appendChild(el('p','jsalve-bots-rotulo',
  'Jogar com bots — quantos?'));
 var chips=el('div','jsalve-chips');
 [1,2,3,4].forEach(function(n){
  var chip=el('button','jsalve-chip'+(E.totalSolo===n?' ativo':''),
   String(n));
  chip.type='button';
  chip.onclick=function(){ E.totalSolo=n; desenhar(); };
  chips.appendChild(chip);
 });
 painel.appendChild(chips);
  cartao.appendChild(painel);
 }
 linhaBotoes(cartao,[
  {texto:'▶ Jogar',classe:'jsalve-verde jsalve-jogar-grande',
   fn:function(){ comecarPartidaSolo(); }}
 ]);
 corpo.appendChild(cartao);
}
// Sala padrao (David, 27/12): voltar, slogan do jogo,
// configuracao e pilula da sala, igual nos jogos de mesa.
function sairSalaPadrao(){
 if(typeof fecharChatJanela==='function') fecharChatJanela();
 limparSnapshotSeMeu();
 sairDaSala(); E.modo='inicio'; E.avisoSala=''; desenhar();
}
function desenharTopoSalaPadrao(corpo){
 var caixa=el('div','jsalve-sala-padrao-wrap');
 var topo=el('div','jsalve-sala-topo');
 var voltar=el('button','jsalve-sala-btn','‹');
 voltar.type='button';
 voltar.setAttribute('aria-label','Voltar, sair da sala');
 voltar.onclick=function(){ sairSalaPadrao(); };
 var titulo=el('div','jsalve-sala-titulo');
 titulo.appendChild(el('b','',TITULO));
 titulo.appendChild(el('span','jsalve-sala-slogan',SLOGAN));
 var config=el('button','jsalve-sala-btn','⚙️');
 config.type='button';
 config.setAttribute('aria-label',
  'Configuração: microfone, louvor, regras e sair');
 config.onclick=function(){ abrirMenu(); };
 topo.append(voltar,titulo,config);
 caixa.appendChild(topo);
 var nome=E.multi.nomeSala||
  (E.multi.codigo?('Sala '+E.multi.codigo):'Sua sala');
 var pilula=el('div','jsalve-sala-pill');
 pilula.appendChild(el('span','',
  '👥 '+nome+' · aguardando a galera'));
 caixa.appendChild(pilula);
 corpo.appendChild(caixa);
}
function mensagensChatSalaPadrao(){
 return (E.chat||[]).slice(-8);
}
function atualizarChatSalaPadrao(){
 var caixa=document.getElementById('jsalve-chat-sala-msgs');
 if(!caixa||!E) return;
 caixa.innerHTML='';
 var msgs=mensagensChatSalaPadrao();
 if(!msgs.length) caixa.appendChild(el('div',
  'jsalve-chat-sala-vazio',
  'Sem mensagens ainda.'));
 msgs.forEach(function(msg){
  var balao=el('div','jsalve-chat-sala-msg'+
   (msg.id===E.multi.meuId?' minha':''));
  balao.appendChild(el('b','',
   (msg.nome||'Jogador')+': '));
  balao.appendChild(document.createTextNode(msg.texto||''));
  caixa.appendChild(balao);
 });
 caixa.scrollTop=caixa.scrollHeight;
 var aviso=document.getElementById('jsalve-chat-sala-aviso');
 if(aviso) aviso.textContent=E.chatAviso||'';
}
function desenharChatSalaPadrao(caixa){
 var cartao=el('div','jsalve-chat-sala');
 /*limpo: chat da sala sem titulo*/
 var msgs=el('div','jsalve-chat-sala-msgs');
 msgs.id='jsalve-chat-sala-msgs';
 cartao.appendChild(msgs);
 var aviso=el('div','jsalve-chat-sala-aviso');
 aviso.id='jsalve-chat-sala-aviso';
 cartao.appendChild(aviso);
 var barra=el('div','jsalve-chat-sala-barra');
 var campo=document.createElement('input');
 campo.id='jsalve-chat-sala-campo';
 campo.maxLength=240; campo.placeholder='Escrever...';
 campo.setAttribute('enterkeyhint','send');
 campoAntiSenha(campo,'mensagem-sala');
 campo.value=E.rascunhoChat||'';
 campo.oninput=function(){ E.rascunhoChat=campo.value; };
 var enviar=el('button','jsalve-chat-sala-enviar','➤');
 enviar.type='button';
 enviar.setAttribute('aria-label','Enviar mensagem');
 function mandar(){
  if(enviarMensagemChat(campo.value)){
   campo.value=''; E.rascunhoChat='';
  }
  atualizarChatSalaPadrao();
 }
 enviar.onclick=mandar;
 campo.addEventListener('keydown',function(e){
  if(e.key==='Enter') mandar(); });
 var mic=el('button','jsalve-chat-sala-mic',
  E.voz&&E.voz.ligado?'🎙️':'🎤');
 mic.type='button';
 mic.setAttribute('aria-label',textoBotaoMicrofone());
 mic.onclick=function(){
  alternarMicrofone().then(function(){ if(E) desenhar(); }); };
 barra.append(campo,enviar,mic);
 cartao.appendChild(barra);
 caixa.appendChild(cartao);
 atualizarChatSalaPadrao();
}

function desenharAssentosLobby(corpo){
 var mesa=el('div','jsalve-mesa jsalve-mesa-redonda');
 var esquerda=el('div','jsalve-coluna-assentos');
 var direita=el('div','jsalve-coluna-assentos');
 for(var numero=1;numero<=4;numero++){
  (function(numero){
   var ocupante=E.multi.presenca.filter(function(p){
    return p.sentado&&p.assento===numero; })[0];
   var meu=!!(ocupante&&ocupante.id===E.multi.meuId);
   var fechado=numero>E.tamanhoSala;
   var botao=el('button','jsalve-assento'+
    (ocupante?'':' vazio')+(meu?' meu':''));
   botao.type='button';
   botao.disabled=!E.multi.conectado||fechado||
    (!!ocupante&&!meu);
   botao.setAttribute('aria-label',ocupante?
    ('Assento '+numero+': '+ocupante.nome+
     (meu?' (você, toque para levantar)':'')):
    ('Assento '+numero+' vazio, toque para sentar'));
   var avatar=el('div','jsalve-avatar',
    ocupante?EMOJIS_JOGADOR[(numero-1)%4]:
    (fechado?'🔒':'+'));
   avatar.appendChild(el('span','jsalve-num',String(numero)));
   botao.appendChild(avatar);
   botao.appendChild(el('div','jsalve-nome',
    ocupante?ocupante.nome+(meu?' (você)':'')+
     (ocupante.host?' 👑':'')+(ocupante.voz?' 🎙️':''):
    fechado?'fechado':'aguardando'));
   botao.dataset.assento=String(numero);
   botao.appendChild(el('span','jsalve-assento-status'+
    (ocupante?' pronto':fechado?' fechado':''),
    ocupante?'✓ pronto':fechado?'fechado':'+ sentar'));
   botao.onclick=function(){ alternarAssento(numero); };
   (numero<=2?esquerda:direita).appendChild(botao);
  })(numero);
 }
 var centro=el('div','jsalve-centro-mesa');
 centro.appendChild(document.createTextNode('🐑'));
 centro.appendChild(el('span','','MESA'));
 mesa.append(esquerda,centro,direita);
 corpo.appendChild(mesa);
}
function desenharLobby(corpo){
 desenharTopoSalaPadrao(corpo);
 desenharAssentosLobby(corpo);
 var caixa=el('div','jsalve-sala-padrao-wrap jsalve-sala-acoes');
 if(E.avisoSala)
  caixa.appendChild(el('p','jsalve-sala-info',E.avisoSala));
 if(!E.multi.padrao&&E.multi.codigo){
  caixa.appendChild(el('p','jsalve-sala-info',
   'Código da sala:'));
  caixa.appendChild(el('div','jsalve-sala-codigo',
   E.multi.codigo));
 }
 var sentados=sentadosDaSala();
 var lotada=!E.multi.sentado&&
  sentados.length>=E.tamanhoSala;
 caixa.appendChild(el('p','jsalve-sala-info',
  sentados.length+' de '+E.tamanhoSala+' sentados'+
  (E.multi.presenca.length?'':' · conectando...')));
 if(lotada)
  caixa.appendChild(el('p','jsalve-sala-info',
   'Sala lotada — aguardando um lugar.'));
 /*limpo: o lugar vazio ja diz + sentar*/
 if(E.multi.host){
  var tamanho=el('div','jsalve-sala-tamanho');
  tamanho.appendChild(el('span','jsalve-sala-tamanho-rotulo','Quantos participantes?'));
  [1,2,3,4].forEach(function(n){
   var chip=el('button','jsalve-chip'+
    (E.tamanhoSala===n?' ativo':''),n+' jogadores');
   chip.type='button';
   chip.onclick=function(){
    if(!E.multi.host) return;
    var maiorAssento=sentadosDaSala().reduce(function(m,x){return Math.max(m,x.assento||0);},0);
    if(n<maiorAssento) return;
    E.tamanhoSala=n; enviarLobby(); desenhar(); };
   tamanho.appendChild(chip);
  });
  caixa.appendChild(tamanho);
 }
 var dupla=el('div','jsalve-sala-dupla');
 var convidar=el('button','',
  '👥 Convidar');
 convidar.type='button';
 convidar.disabled=!E.callbacks.convidarAmigos;
 convidar.onclick=function(){
  if(E.callbacks.convidarAmigos)
   E.callbacks.convidarAmigos(E.multi.codigo,
    Math.max(1,E.multi.presenca.length));
 };
 var bots=el('button',E.completarBots?'ativo':'',
  '🤖 Completar com bots');
 bots.type='button';
 bots.disabled=!E.multi.host;
 bots.title=E.multi.host?'':
  'Só o anfitrião muda os bots';
 bots.onclick=function(){
  E.completarBots=!E.completarBots;
  enviarLobby(); desenhar(); };
 dupla.append(convidar,bots);
 caixa.appendChild(dupla);
 var iniciar=el('button','jsalve-iniciar-grande',
  E.multi.host?'▶ Iniciar partida':
  (E.multi.hostId?'⏳ Aguardando o anfitrião...':
   '⏳ Procurando o anfitrião...'));
 iniciar.type='button';
 iniciar.disabled=!E.multi.host||!E.multi.conectado;
 iniciar.onclick=function(){ comecarPartidaSala(); };
 caixa.appendChild(iniciar);
 desenharChatSalaPadrao(caixa);
 /*limpo: sair pelo voltar do topo da sala*/
 corpo.appendChild(caixa);
}

function desenharPartida(corpo){
 var publica=E.publica;
 if(!publica){
  var espera=el('div','jsalve-cartao');
  espera.appendChild(el('h3','','🐑 '+TITULO));
  espera.appendChild(el('p','jsalve-texto','Entrando na partida... 🙏'));
  corpo.appendChild(espera);
  return;
 }
 if(publica.fase==='fim'){ desenharFim(corpo,publica); return; }
 registrarPalavraSalva();
 var eu=publica.jogadores.filter(function(j){
  return j.id===E.multi.meuId; })[0]||null;
 var vezJogador=publica.jogadores[publica.vez];
 var minhaVez=!!(eu&&vezJogador&&vezJogador.id===eu.id&&
  publica.fase==='jogando');
 var caixa=el('div','jsalve-mesa-jogo jsalve-partida-limpa');
 // topo enxuto: palavra x/5 + pontos + menu
 var linhaTopo=el('div','jsalve-linha-topo');
 var prog=obterProgresso();
 linhaTopo.appendChild(el('span','jsalve-pill',
  '🐑 Palavra '+publica.rodada+'/'+publica.totalRodadas));
 /*limpo: sem pill de pontos na partida*/
 var menu=el('button','jsalve-menu-btn','⋮');
 menu.type='button'; menu.id='jsalve-menu-partida';
 menu.setAttribute('aria-label','Menu: microfone, louvor, regras e sair');
 menu.onclick=function(){ abrirMenu(); };
 linhaTopo.appendChild(menu);
 caixa.appendChild(linhaTopo);
 // jogadores e placar da partida
 var oponentes=el('div','jsalve-oponentes');
 publica.jogadores.forEach(function(j){
  var item=el('div','jsalve-oponente'+
   (vezJogador&&j.id===vezJogador.id&&publica.fase==='jogando'
    ?' vez':''));
  item.setAttribute('data-jsalve-jogador',j.id);
  item.appendChild(el('div','jsalve-avatar',j.emoji));
  item.appendChild(el('div','jsalve-nome',
   j.nome+(j.id===E.multi.meuId?' (você)':'')+
   (E.voz.falando[j.id]?' 🎙️':'')));
  item.appendChild(el('span','jsalve-cartas-count',
   '🐑 '+j.salvasPartida+' · ⭐ '+j.pontosPartida));
  oponentes.appendChild(item);
 });
 caixa.appendChild(oponentes);
 // cena: o leao anda um passo a cada erro
 var cena=el('div','jsalve-cena');
 cena.id='jsalve-cena';
 var trilha=el('div','jsalve-trilha');
 var pct=Math.min(100,(publica.erros/publica.errosMaximos)*82);
 var leao=document.createElement('img');
 leao.className='jsalve-leao'; leao.id='jsalve-leao';
 leao.src=IMG_LEAO; leao.alt='Leão de verdade caminhando';
 leao.style.left='calc('+pct+'% )';
 trilha.appendChild(leao);
 var ovelha=document.createElement('img');
 var escapou=publica.fase==='intervalo'&&publica.ultimaPalavra&&
  publica.ultimaPalavra.salvou;
 var pega=publica.fase==='intervalo'&&publica.ultimaPalavra&&
  !publica.ultimaPalavra.salvou;
 ovelha.className='jsalve-ovelha'+(escapou?' escapou':pega?' pega':'');
 ovelha.id='jsalve-ovelha';
 ovelha.src=IMG_OVELHA;
 ovelha.alt='Ovelhinha de verdade caminhando, fugindo do leão';
 trilha.appendChild(ovelha);
 cena.appendChild(trilha);
 var passos=el('div','jsalve-passos');
 for(var i=0;i<publica.errosMaximos;i++)
  passos.appendChild(el('span',
   'jsalve-passo'+(i<publica.erros?' feito':''),
   i<publica.erros?'🐾':'·'));
 cena.appendChild(passos);
 caixa.appendChild(cena);
 var errosCaixa=el('div','jsalve-partida-padrao');
 errosCaixa.appendChild(el('span','',
  '🦁 Erros: '+publica.erros+' de '+publica.errosMaximos));
 caixa.appendChild(errosCaixa);
 // tema + dica de versiculo
 var dicaCaixa=el('div','jsalve-dica');
 dicaCaixa.appendChild(el('span','jsalve-tema',publica.tema));
 dicaCaixa.appendChild(el('p','jsalve-dica-texto',
  '📖 '+publica.dica));
 dicaCaixa.appendChild(el('span','jsalve-dica-ref',
  publica.referencia));
 caixa.appendChild(dicaCaixa);
 // lacunas da palavra
 var palavraCaixa=el('div','jsalve-palavra');
 palavraCaixa.id='jsalve-palavra';
 var mostrar=(publica.fase==='intervalo'&&publica.palavraRevelada)
  ?publica.palavraRevelada.split(''):publica.lacunas;
 mostrar.forEach(function(ch){
  palavraCaixa.appendChild(el('span',
   'jsalve-lacuna'+(ch==='_'?' vazia':''),ch));
 });
 caixa.appendChild(palavraCaixa);
 var aviso=el('div','jsalve-aviso',publica.aviso||'');
 aviso.id='jsalve-aviso-partida';
 caixa.appendChild(aviso);
 if(eu&&publica.fase==='jogando'){
  caixa.appendChild(el('div','jsalve-aviso',
   minhaVez?'Sua vez.':
   'Vez de '+(vezJogador?vezJogador.nome:'')+'...'));
 }
 // teclado de letras na tela
 var teclado=el('div','jsalve-teclado');
 teclado.id='jsalve-teclado';
 LETRAS.split('').forEach(function(letra){
  var certa=publica.certas.indexOf(letra)>=0;
  var errada=publica.erradas.indexOf(letra)>=0;
  var b=el('button','jsalve-letra'+
   (certa?' certa':errada?' errada':''),letra);
  b.type='button';
  b.dataset.letra=letra;
  b.disabled=!minhaVez||certa||errada;
  b.setAttribute('aria-label','Letra '+letra+
   (certa?' (certa)':errada?' (errada)':''));
  b.onclick=function(){ acaoMinha('letra',{letra:letra}); };
  teclado.appendChild(b);
 });
 caixa.appendChild(teclado);
 var acoes=el('div','jsalve-acoes');
 var chat=el('button','jsalve-acao-btn',
  '💬 Chat'+(E.chatNaoLidas?' ('+E.chatNaoLidas+')':''));
 chat.type='button'; chat.id='jsalve-chat-btn';
 chat.onclick=function(){ abrirChatJanela(); };
 acoes.appendChild(chat);
 caixa.appendChild(acoes);
 corpo.appendChild(caixa);
}
function desenharFim(corpo,publica){
 registrarProgressoFim();
 var cartao=el('div','jsalve-cartao');
 cartao.appendChild(el('p','jsalve-tag','FIM DA PARTIDA'));
 var campeao=publica.jogadores.filter(function(j){
  return j.id===publica.vencedorId; })[0];
 var euCampeao=publica.vencedorId===E.multi.meuId;
 cartao.appendChild(el('h3','',euCampeao?
  '🏆 Você venceu o Salve a Ovelha!':
  '🏆 Campeão: '+(campeao?campeao.nome:'')));
 cartao.appendChild(el('p','jsalve-texto',
  '“Alegrai-vos comigo, porque já achei a minha ovelha perdida.” — Lucas 15:6'));
 if(publica.ultimaPalavra)
  cartao.appendChild(el('p','jsalve-objetivo',
   publica.ultimaPalavra.salvou
    ?('🐑 Última palavra: '+publica.ultimaPalavra.palavra+
      ' — salva por '+publica.ultimaPalavra.salvadorNome+'!')
    :('🦁 Última palavra: '+publica.ultimaPalavra.palavra+
      ' — o leão pegou a ovelha.')));
 if(E.avaliacao.aviso)
  cartao.appendChild(el('p','jsalve-objetivo',E.avaliacao.aviso));
 if(E.avaliacao.erro)
  cartao.appendChild(el('p','jsalve-objetivo',E.avaliacao.erro));
 var lista=el('div','jsalve-fim-lista');
 publica.jogadores.slice().sort(function(a,b){
  return (b.pontosPartida||0)-(a.pontosPartida||0)||
   (a.numero||99)-(b.numero||99);
 }).forEach(function(j){
  var ehCampeao=j.id===publica.vencedorId;
  var linha=el('div','jsalve-fim-linha'+(ehCampeao?' campeao':''));
  linha.appendChild(el('div','jsalve-avatar',ehCampeao?'🏆':j.emoji));
  var info=el('div','jsalve-fim-info');
  info.appendChild(el('div','jsalve-fim-nome',
   j.nome+(j.id===E.multi.meuId?' (você)':'')+(j.bot?' 🤖':'')));
  info.appendChild(el('div','jsalve-fim-sub',
   '🐑 '+j.salvasPartida+
   (j.salvasPartida===1?' ovelha salva':' ovelhas salvas')+
   ' · ⭐ '+j.pontosPartida+
   (j.pontosPartida===1?' ponto':' pontos')));
  linha.appendChild(info);
  if(!j.bot&&j.id!==E.multi.meuId){
   var chave=chaveVotoAvaliacao(publica.id,j.id);
   var voto=E.avaliacao.votos[chave];
   var enviando=!!E.avaliacao.enviando[chave];
   var botoes=el('div','jsalve-avaliacao-botoes');
   var like=el('button','jsalve-like',
    voto==='like'?'👍 Jogou bem ✓':'👍 Jogou bem');
   like.type='button';
   like.disabled=!!voto||enviando||
    E.avaliacao.estado!=='pronto'||!uuidValido(j.id);
   like.onclick=function(){ avaliarJogador(j,'like'); };
   var denunciar=el('button','jsalve-denunciar',
    voto==='denuncia'?'🚫 Denunciado ✓':'🚫 Denunciar');
   denunciar.type='button';
   denunciar.disabled=!!voto||enviando||
    E.avaliacao.estado!=='pronto'||!uuidValido(j.id);
   denunciar.onclick=function(){ abrirDenuncia(j); };
   botoes.append(like,denunciar);
   linha.appendChild(botoes);
  }
  lista.appendChild(linha);
 });
 cartao.appendChild(lista);
 if(E.avaliacao.estado!=='pronto')
  cartao.appendChild(el('p','jsalve-objetivo',
   '👍/🚫 ainda está sendo ligado pelo criador. Por enquanto ninguém é denunciado nem bloqueado por aqui.'));
 linhaBotoes(cartao,[
  {texto:'🔁 Jogar de novo',classe:'jsalve-verde',fn:function(){
    if(E.multi.ativo){
     E.partida=null; E.publica=null; E.modo='lobby';
     anunciarSalaAberta(); desenhar();
    }else comecarPartidaSolo();
   }},
  {texto:'💬 Chat',classe:'jsalve-azul',
   fn:function(){ abrirChatJanela(); }},
  {texto:'🚪 Sair',classe:'jsalve-preto',fn:function(){
    sairDoJogo(); }}
 ]);
 corpo.appendChild(cartao);
}
function mostrarAviso(texto){
 if(!E) return;
 E.avisoSala=texto;
 desenhar();
}
function caixaPainel(){
 fecharPainel();
 var fundo=el('div','jsalve-painel-fundo');
 fundo.id='jsalve-painel';
 fundo.setAttribute('role','dialog');
 var caixa=el('div','jsalve-painel');
 fundo.appendChild(caixa);
 fundo.onclick=function(ev){
  if(ev.target===fundo) fecharPainel(); };
 E.raiz.appendChild(fundo);
 return caixa;
}
function fecharPainel(){
 var painel=document.getElementById('jsalve-painel');
 if(painel&&painel.parentNode)
  painel.parentNode.removeChild(painel);
}
function abrirMenu(){
 // Tres pontinhos do David: microfone, louvor, regras, sair.
 var caixa=caixaPainel();
 caixa.appendChild(el('h3','','⏸️ Pausado'));
 function item(texto,classe,fn){
  var b=el('button','jsalve-menu-item '+classe,texto);
  b.type='button'; b.onclick=fn; caixa.appendChild(b);
 }
 item('▶ Continuar','jsalve-azul',function(){ fecharPainel(); });
 item('💾 Salvar','jsalve-amarelo',function(){
  salvarProgresso(obterProgresso()); salvarSnapshot();
  fecharPainel();
 });
 item(textoBotaoMicrofone(),'jsalve-azul',function(){
  alternarMicrofone().then(function(){ if(E) abrirMenu(); });
 });
 var estadoMusica=null;
 try{ estadoMusica=window.RC_MIDIA?
  window.RC_MIDIA.estadoAtual():null; }catch(e){}
 item(estadoMusica&&estadoMusica.tocando?
   '⏸️ Pausar o louvor':'🎵 Retomar o louvor',
  'jsalve-amarelo',function(){
   try{ if(window.RC_MIDIA) window.RC_MIDIA.alternarPausa(); }
   catch(e){}
   atualizarBotaoMusicaSalve();
   abrirMenu();
  });
 item('📖 Regras','jsalve-azul',function(){ abrirRegras(); });
 item('📣 Avise o criador','jsalve-vermelho',function(){
  abrirAvisoCriador(); });
 item('🚪 Sair','jsalve-preto',function(){
  fecharPainel(); sairDoJogo(); });
 item('Fechar','jsalve-cinza',function(){ fecharPainel(); });
 caixa.appendChild(el('p','jsalve-texto',
  'O microfone só transmite para quem está na mesma sala. '+
  'O louvor pausa e continua daqui, sem sair do jogo.'));
}
function abrirRegras(){
 var caixa=caixaPainel();
 caixa.appendChild(el('p','jsalve-tag',TITULO.toUpperCase()));
 caixa.appendChild(el('h3','','📖 Regras'));
 REGRAS_SALVE.forEach(function(regra){
  caixa.appendChild(el('p','jsalve-regras-texto','• '+regra));
 });
 linhaBotoes(caixa,[{texto:'Entendi ✓',classe:'jsalve-verde',
  fn:function(){ fecharPainel(); }}]);
}
function abrirAvisoCriador(){
 var caixa=caixaPainel();
 caixa.appendChild(el('h3','','📣 Avise o criador'));
 caixa.appendChild(el('p','jsalve-texto',
  'Achou alguma palavra ou dica errada, ou algo quebrado? '+
  'Conte aqui que o criador lê. 🙏'));
 var campo=document.createElement('textarea');
 campo.maxLength=500;
 campo.placeholder=
  'Ex.: a palavra tal não devia ter valido';
 caixa.appendChild(campo);
 linhaBotoes(caixa,[
  {texto:'Enviar aviso',classe:'jsalve-vermelho',fn:function(){
    var texto=(campo.value||'').trim();
    if(!texto) return;
    fecharPainel();
    mostrarAviso('Enviando o aviso... 🙏');
    enviarAvisoCriador(texto,function(ok){
     mostrarAviso(ok?'Obrigado! O criador foi avisado. 🙏'
      :'Aviso guardado neste aparelho; sobe quando houver conexão. 🙏');
    });
   }},
  {texto:'Fechar',classe:'jsalve-preto',
   fn:function(){ fecharPainel(); }}
 ]);
}
function enviarAvisoCriador(texto,cb){
 // Mesmas colunas do Ministerio de Jesus (tabela avisos_criador:
 // usuario_id/fase/referencia/mensagem). So confirma sucesso se
 // o banco aceitar; sem banco, fica guardado neste aparelho.
 var usuario=obterUsuario();
 var registro={fase:TITULO,referencia:'',mensagem:texto,
  usuario:usuario?(usuario.usuario||usuario.nome||''):'',
  criado_em:new Date().toISOString()};
 try{
  var fila=[];
  try{ fila=JSON.parse(localStorage.getItem(
   'rc_avisos_criador')||'[]'); }catch(e){}
  fila.push(registro);
  localStorage.setItem('rc_avisos_criador',JSON.stringify(fila));
 }catch(e){}
 var cliente=obterSupabase();
 if(cliente&&usuario){
  try{
   cliente.from('avisos_criador').insert({
    usuario_id:usuario.id,fase:registro.fase,
    referencia:registro.referencia,mensagem:texto
   }).then(function(resp){ if(cb) cb(!resp.error); },
    function(){ if(cb) cb(false); });
   return;
  }catch(e){}
 }
 if(cb) cb(false);
}
// ===== Entrada e saída =====
function fecharInterno(){
 if(!E) return;
 desligarVoltarOndeEstava();
 if(E.timer) clearInterval(E.timer);
 (E.timers||[]).forEach(function(t){
  clearTimeout(t); clearInterval(t); });
 fecharChatJanela();
 fecharPainel();
 pararObservadoresSalas();
 pararDiretorioSalas();
 sairDaSala();
 E=null;
}
function sairDoJogo(){
 if(!E) return;
 var aoSair=E.callbacks.aoSair;
 limparSnapshotSeMeu();
 fecharInterno();
 if(aoSair) aoSair();
}

function restaurarSnapshot(snap){
 var estado=snap.estado||{};
 if(!estado.partida||!estado.partida.jogadores) return false;
 E.totalSolo=estado.totalSolo||E.totalSolo;
 E.multi.ativo=false; E.multi.host=true;
 E.multi.meuId='eu'; E.multi.meuNome=meuNome();
 E.partida=estado.partida;
 E.chat=estado.chat||[];
 E.modo='partida';
 E.pausado=true;
 publicarEstado();
 desenhar();
 var caixa=caixaPainel();
 caixa.appendChild(el('h3','','🐑 Você voltou!'));
 caixa.appendChild(el('p','jsalve-texto',
  'Sua partida estava pausada bem aqui. 🙏'));
 linhaBotoes(caixa,[
  {texto:'▶ Continuar',classe:'jsalve-verde',fn:function(){
    fecharPainel();
    E.pausado=false;
    agendarBot();
    publicarEstado(); desenhar();
   }},
  {texto:'🚪 Sair do jogo',classe:'jsalve-preto',
   fn:function(){ fecharPainel(); sairDoJogo(); }}
 ]);
 return true;
}
function iniciarJogoSalve(container,callbacks){
 fecharInterno();
 callbacks=callbacks||{};
 E={
  raiz:container,callbacks:callbacks,corpo:null,tela:null,
  modo:'verificando',pausado:false,
  totalSolo:4,tamanhoSala:4,completarBots:true,
  partida:null,publica:null,publicaRecebidaEm:0,
  avisoSala:'',aviso:'',campoTocou:false,
  chat:[],chatNaoLidas:0,chatAberto:false,rascunhoChat:'',
  chatAviso:'',progressoRegistrado:null,audio:null,
  multi:{ativo:false,host:false,canal:null,codigo:null,
   padrao:false,nomeSala:'',meuId:'eu',meuNome:'Você',
   presenca:[],hostId:null,conectado:false,sentado:false,
   assento:0,sentadoEm:0,entrouEm:0,estadoPedidoPara:null},
  voz:{ligado:false,pedindo:false,stream:null,pares:{},
   falando:{},analisadorLocal:null,timerAviso:null,
   timerNivel:null},
  avaliacao:{estado:'desconhecido',bloqueadoAte:0,likes:0,
   denuncias:0,votos:{},enviando:{},aviso:'',erro:'',
   ultimaVerificacao:0},
  observadoresSalas:{},diretorio:null,
  mostrarSalasAbertas:false,timer:null,timers:[],
  timerEleicao:null
 };
 injetarCss();
 container.innerHTML='';
 var tela=el('div','jsalve-tela');
 E.tela=tela;
 var topo=el('div','jsalve-topo'); topo.id='jsalve-topo-fixo';
 var voltar=el('button','jsalve-btn-redondo','‹');
 voltar.type='button';
 voltar.setAttribute('aria-label','Voltar');
 voltar.onclick=function(){ sairDoJogo(); };
 var titulo=el('div','jsalve-titulo');
 titulo.appendChild(el('b','','🐑 '+TITULO));
 titulo.appendChild(el('span','jsalve-subtitulo',
  'Forca bíblica · 1 a 4 jogadores'));
 var mic=el('button','jsalve-btn-redondo','🔇');
 mic.type='button'; mic.id='jsalve-microfone-topo';
 mic.setAttribute('aria-label',
  'Ativar microfone para conversar na sala');
 mic.onclick=function(){ alternarMicrofone(); };
 var musica=el('button','jsalve-btn-redondo','🎵');
 musica.type='button'; musica.id='jsalve-musica-topo';
 musica.setAttribute('aria-label','Pausar ou retomar o louvor');
 musica.onclick=function(){
  try{ if(window.RC_MIDIA) window.RC_MIDIA.alternarPausa(); }
  catch(e){}
  atualizarBotaoMusicaSalve();
 };
 var menu=el('button','jsalve-btn-redondo','⋮');
 menu.type='button'; menu.id='jsalve-menu';
 menu.setAttribute('aria-label',
  'Menu: microfone, louvor, regras e sair');
 menu.onclick=function(){ abrirMenu(); };
 topo.append(voltar,titulo,mic,musica,menu);
 var corpo=el('div','jsalve-corpo');
 E.corpo=corpo;
 var avisoVoz=el('div','jsalve-aviso-voz');
 avisoVoz.id='jsalve-voz-aviso'; avisoVoz.style.display='none';
 tela.append(topo,corpo,avisoVoz);
 container.appendChild(tela);
 E.timer=setInterval(tick,250);
 ligarVoltarOndeEstava();
 verificarStatusAvaliacao();
 atualizarBotaoMusicaSalve();
 var snap=null;
 try{ snap=JSON.parse(localStorage.getItem(
  CHAVE_SNAPSHOT)||'null'); }catch(e){}
 var convite=callbacks.salaConvite||null;
 if(convite){
  E.modo='lobby';
  desenhar();
  garantirPodeJogar(function(pode){
   if(!E) return;
   if(!pode){ desenhar(); return; }
   entrarNaSala(String(convite.codigo||convite).toUpperCase(),
    !!convite.host);
  });
  return;
 }
 if(snap&&snap.jogo===JOGO_ID&&snap.estado&&snap.estado.sala&&
    Date.now()-(snap.salvoEm||0)<7*24*3600*1000&&
    restaurarSalaSnapshot(snap)) return;
 if(snap&&snap.jogo===JOGO_ID&&snap.estado&&
    Date.now()-(snap.salvoEm||0)<7*24*3600*1000){
  garantirPodeJogar(function(pode){
   if(!E) return;
   if(pode&&restaurarSnapshot(snap)) return;
   E.modo='inicio'; desenhar();
  });
  desenhar();
  return;
 }
 E.modo='inicio';
 desenhar();
}
function fecharJogoSalve(){
 if(E) salvarSnapshot();
 fecharInterno();
}
window.iniciarJogoSalve=iniciarJogoSalve;
window.fecharJogoSalve=fecharJogoSalve;
window.JOGO_SALVE_DADOS={
 id:JOGO_ID,titulo:TITULO,descricao:DESCRICAO,
 finalRef:FINAL_REF,regras:REGRAS_SALVE,banco:BANCO,
 contemOfensa:contemOfensa,letraBase:letraBase,
 minJogadores:MIN_JOGADORES,maxJogadores:MAX_JOGADORES,
 palavrasPorPartida:PALAVRAS_POR_PARTIDA,
 errosMaximos:ERROS_MAXIMOS
};
})();

