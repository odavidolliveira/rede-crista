// ===== Salve a Ovelha (forca biblica multiplayer) =====
// Padrao da Rede Crista (interface, sala, mesa, pause, layout):
// ver PADRAO-REDE-CRISTA.md na raiz do repo antes de mexer.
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
// Arte tematica do titulo (David, 27/12): gerada no estilo
// Canva, comprimida e embutida pra carregar junto do jogo.
var ARTE_TITULO='data:image/jpeg;base64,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';
// Icones desenhados da intro tematica (David, 27/12): sem emojis.
var ICONE_TEMA_MESA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 15a3.5 3.5 0 0 1-.6-6.9A4.5 4.5 0 0 1 15 6.6a3.8 3.8 0 0 1 2.4 6.9c-.5 1-1.4 1.5-2.4 1.5H9c-.8 0-1.5-.4-2-1z"/><circle cx="18.6" cy="10.5" r="2.2"/><path d="M9 15v3.5M14.5 15v3.5"/></svg>';
var ICONE_LUPA='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.8-3.8"/></svg>';
var ICONE_MAIS='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
var ICONE_JOGAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>';
var ICONE_ENGRENAGEM='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1"/></svg>';
var ICONE_PESSOAS='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.2"/><path d="M3.5 19c.7-3 2.8-4.5 5.5-4.5S13.8 16 14.5 19M16 5.4a3.2 3.2 0 010 5.9M17.8 14.7c1.5.6 2.4 1.9 2.8 4.3"/></svg>';
var ICONE_ESTRELA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6L12 16.7 6.6 19.6l1.1-6L3.2 9.4l6.1-.8z"/></svg>';
var ICONE_CASA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11l8-7 8 7M6 9.5V20h12V9.5M10 20v-5h4v5"/></svg>';
var ICONE_SETA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
var ICONE_CADEADO='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
var ICONE_LIXEIRA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/></svg>';
var ICONE_CADEADO_ABERTO='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 7.8-1.3"/></svg>';
var SALAS_PADRAO=[
 {codigo:'PADRAO1',nome:'Belém',icone:'estrela'},
 {codigo:'PADRAO2',nome:'Nazaré',icone:'casa'}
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
'.jsalve-tela{position:fixed;inset:0;z-index:999;overflow:hidden;overscroll-behavior:none;touch-action:manipulation;display:flex;flex-direction:column;font-family:Poppins,Noto Color Emoji,Segoe UI Emoji,Apple Color Emoji,Arial,sans-serif;background:linear-gradient(180deg,#0a1f3d,#123a6d);color:#fff}',
'.jsalve-tela button,.jsalve-tela input,.jsalve-tela textarea{font-family:inherit;font-weight:600;touch-action:manipulation}',
'.jsalve-topo{display:flex;align-items:center;gap:8px;padding:10px 12px;flex:none}',
'.jsalve-titulo{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.2}',
'.jsalve-titulo b{font-size:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.jsalve-subtitulo{font-size:11.5px;opacity:.85;font-weight:700}',
'.jsalve-btn-redondo{width:44px;height:44px;flex:none;border-radius:50%;border:2px solid rgba(255,255,255,.7);background:rgba(255,255,255,.94);color:#123a6d;font-size:17px;cursor:pointer;line-height:1}',
'.jsalve-btn-redondo svg{width:22px;height:22px;display:block;margin:auto;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}',
'.jsalve-btn-redondo.jsalve-mic-ligado{background:#2e8a4f;color:#fff;border-color:#bff0cf}',
'.jsalve-corpo{flex:1;min-height:0;display:flex;flex-direction:column;overflow-y:auto;overflow-x:clip;overscroll-behavior:contain;padding:4px 12px calc(8px + env(safe-area-inset-bottom));box-sizing:border-box;-webkit-overflow-scrolling:touch}',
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
'.jsalve-tela .jsalve-corpo .jsalve-mesa-redonda{position:relative;aspect-ratio:1;width:min(100%,420px);margin:8px auto 2px;padding:0;box-sizing:border-box;border-radius:24px;background:linear-gradient(180deg,#0a1f3d,#123a6d);border:1.5px solid rgba(232,197,106,.55);box-shadow:0 6px 14px rgba(4,18,38,.30)}',
'.jsalve-tela .jsalve-corpo .jsalve-mesa-redonda .jsalve-centro-mesa{position:absolute;left:50%;top:50%;width:54%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle at 35% 25%,#16406f,#0d2c56);border:3px solid #e8c56a;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;color:#f2d67e;min-width:0;padding:10px 4px;box-sizing:border-box}',
'.jsalve-mesa-redonda .jsalve-centro-mesa svg{width:36px;height:36px;fill:none;stroke:#f2d67e;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
'.jsalve-mesa-redonda .jsalve-centro-mesa span{font-size:11px;font-weight:900;letter-spacing:3px;color:#ffd54f}',
'.jsalve-tela .jsalve-corpo .jsalve-mesa-redonda .jsalve-assento{position:absolute;transform:translate(-50%,-50%);z-index:1;width:64px;background:transparent;border:0;color:#fff;padding:0;text-align:center;cursor:pointer;box-shadow:none;display:flex;flex-direction:column;align-items:center;gap:2px}',
'.jsalve-mesa-redonda .jsalve-assento:disabled{opacity:1;cursor:default}',
'.jsalve-mesa-redonda .jsalve-avatar{width:42px;height:42px;font-size:16px;font-weight:900;color:#0a1f3d;background:linear-gradient(180deg,#f2d67e,#c9a13b);border:2px solid #fff3d6;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 14px rgba(4,18,38,.35);margin:0 auto}',
'.jsalve-mesa-redonda .jsalve-assento.vazio .jsalve-avatar{background:rgba(255,255,255,.10);border:1.5px dashed rgba(232,197,106,.75);color:#e8c56a;font-size:18px;box-shadow:none}',
'.jsalve-mesa-redonda .jsalve-assento.meu .jsalve-avatar{outline:2px solid #e8c56a;outline-offset:2px}',
'.jsalve-mesa-redonda .jsalve-assento.anfitriao .jsalve-avatar{box-shadow:0 0 0 2px #fff,0 6px 14px rgba(4,18,38,.35)}',
'.jsalve-mesa-redonda .jsalve-nome{color:#fff;font-size:10.5px;font-weight:700;max-width:64px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin:0 auto}',
'.jsalve-mesa-redonda .jsalve-avatar img{width:100%;height:100%;object-fit:cover;border-radius:50%;display:block}',
'.jsalve-levantar-btn{display:block;width:100%;border:0;border-radius:14px;padding:13px 10px;margin-top:10px;background:rgba(255,255,255,.96);color:#123a6d;font-size:15px;font-weight:900;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.22)}',
'.jsalve-levantar-btn:disabled{opacity:.65;cursor:default}',
'.jsalve-assento-status{display:inline-block;margin-top:2px;border-radius:999px;padding:2px 10px;font-size:11px;font-weight:900;background:rgba(255,255,255,.88);color:#14532d}',
'.jsalve-assento-status.pronto{background:#22b573;color:#fff}',
'.jsalve-assento-status.fechado{background:rgba(0,0,0,.45);color:#fff}',
'.jsalve-sala-acoes{max-width:620px;margin:8px auto 0;width:100%;box-sizing:border-box;display:flex;flex-direction:column;flex:1 1 auto;min-height:0}',
'.jsalve-sala-dupla{display:flex;gap:10px}',
'.jsalve-sala-dupla button{flex:1;min-width:0;border:0;border-radius:14px;padding:15px 10px;background:rgba(255,255,255,.96);color:#14532d;font-size:15px;font-weight:900;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.22);overflow-wrap:break-word}',
'.jsalve-sala-dupla button.ativo{background:#d9f2e3;box-shadow:inset 0 0 0 2px #22b573}',
'.jsalve-sala-dupla button:disabled{opacity:.65;cursor:default}',
'.jsalve-iniciar-grande{display:block;width:100%;border:0;border-radius:16px;padding:19px 14px;margin-top:12px;background:linear-gradient(180deg,#ffd54f,#f2a81d);color:#5c3405;font-size:20px;font-weight:900;cursor:pointer;box-shadow:0 8px 20px rgba(0,0,0,.3)}',
'.jsalve-iniciar-grande:disabled{opacity:.65;cursor:default}',
'.jsalve-chat-sala{background:rgba(255,255,255,.97);color:#173a5e;border-radius:18px;padding:13px 14px;margin-top:auto;box-shadow:0 8px 20px rgba(0,0,0,.28);box-sizing:border-box}',
'.jsalve-chat-sala h4{margin:0 0 8px;font-size:15px;color:#14532d}',
'.jsalve-chat-sala-msgs{display:flex;flex-direction:column;gap:6px;max-height:132px;overflow:auto;-webkit-overflow-scrolling:touch}',
'.jsalve-chat-sala-msg{background:#eef4fb;border-radius:12px;padding:7px 11px;font-size:13.5px;line-height:1.4;overflow-wrap:break-word;align-self:flex-start;max-width:92%}',
'.jsalve-chat-sala-msg.minha{background:#fff3cf;align-self:flex-end}',
'.jsalve-chat-sala-msg b{color:#2e8a4f}',
'.jsalve-chat-sala-vazio{font-size:13px;font-weight:700;color:#5b6b7f;text-align:center;padding:4px}',
'.jsalve-chat-sala-barra{display:flex;gap:8px;align-items:center;margin-top:10px}',
'.jsalve-chat-sala-barra input{flex:1;min-width:0;box-sizing:border-box;border:1px solid #cfd9e6;border-radius:999px;padding:12px 15px;font-size:16px;outline:0}',
'.jsalve-chat-sala-enviar{width:46px;height:46px;flex:none;border:0;border-radius:50%;background:#2e8a4f;color:#fff;font-size:17px;font-weight:900;cursor:pointer}',
'.jsalve-chat-sala-aviso{font-size:12.5px;font-weight:800;color:#c92b3a;margin-top:7px}',
'.jsalve-sala-info{text-align:center;font-size:13px;font-weight:800;margin:8px 4px 0;text-shadow:0 1px 5px rgba(0,0,0,.45)}',
'.jsalve-sala-codigo{font-size:30px;font-weight:900;letter-spacing:6px;text-align:center;background:rgba(255,255,255,.94);color:#14532d;border:2px dashed #d4af37;border-radius:16px;padding:10px;margin:10px auto 0;max-width:320px}',
'.jsalve-sala-tamanho{display:flex;gap:7px;flex-wrap:wrap;justify-content:center;margin-top:10px}',
'.jsalve-sala-sair{display:block;margin:12px auto 2px;border:0;background:none;color:#fff;font-size:14px;font-weight:800;text-decoration:underline;cursor:pointer;padding:8px}',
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
'.jsalve-senha-sala{margin-top:10px}',
'.jsalve-senha-rotulo{font-size:13.5px;font-weight:800;margin:0 0 8px;text-align:center}',
'.jsalve-senha-linha{display:flex;gap:8px}',
'.jsalve-senha-campo{flex:1;min-width:0;box-sizing:border-box;border:2px solid rgba(212,175,55,.8);border-radius:14px;padding:13px 14px;font-size:16px}',
'.jsalve-senha-linha button{border:0;border-radius:14px;padding:13px 18px;font-size:15px;font-weight:900;color:#fff;cursor:pointer}',
'.jsalve-criar-sala{margin-top:10px;display:flex;flex-direction:column;gap:9px}',
'.jsalve-trancar-btn{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;box-sizing:border-box;border:1.5px solid rgba(232,197,106,.8);background:rgba(255,255,255,.92);color:#173a5e;border-radius:14px;padding:13px 10px;font-size:14.5px;font-weight:900;cursor:pointer}',
'.jsalve-trancar-btn svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;flex:none}',
'.jsalve-trancar-btn.ativo{background:#fff3cf;box-shadow:inset 0 0 0 2px #d4af37}',
'.jsalve-criar-confirmar{border:0;border-radius:14px;padding:15px 10px;font-size:16px;font-weight:900;color:#fff;cursor:pointer}',
'.jsalve-tranca-lobby{margin-top:10px}',
'.jsalve-tranca-lobby{flex:1;min-width:0;margin:0}',
'.jsalve-tranca-lobby .jsalve-trancar-btn{height:100%;min-height:50px}',
'.jsalve-tranca-estado{display:flex;gap:8px;align-items:stretch}',
'.jsalve-tranca-estado .jsalve-trancar-btn{flex:1;min-width:0;padding:10px 6px;font-size:13px;white-space:nowrap}',
'.jsalve-lixeira-btn{flex:none;width:44px;box-sizing:border-box;border:1.5px solid rgba(232,197,106,.8);background:rgba(255,255,255,.92);color:#b3261e;border-radius:14px;cursor:pointer;display:flex;align-items:center;justify-content:center}',
'.jsalve-lixeira-btn svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:2.1;stroke-linecap:round;stroke-linejoin:round}',
'.jsalve-tranca-painel{margin-top:10px}',
'.jsalve-senha-linha .jsalve-tranca-cancelar{background:rgba(255,255,255,.92);color:#173a5e}',
'.jsalve-tranca-erro{font-size:12px;font-weight:800;color:#ffb4ab;margin:6px 2px 0;text-align:left}',
'.jsalve-bots-btn{display:block;width:100%;box-sizing:border-box;border:0;border-radius:12px;padding:8px 10px;min-height:40px;margin-top:8px;margin-bottom:12px;background:rgba(255,255,255,.92);color:#173a5e;font-size:13.5px;font-weight:900;cursor:pointer}',
'.jsalve-bots-btn.ativo{background:#d9f2e3;box-shadow:inset 0 0 0 2px #22b573}',
'.jsalve-bots-btn:disabled{opacity:.65;cursor:default}',
'.jsalve-sala-titulo b svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;vertical-align:-2px;margin-right:4px}',
'.jsalve-sala-aberta .jsalve-cadeado{display:inline-flex;flex:none}',
'.jsalve-sala-aberta .jsalve-cadeado svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round}',
'.jsalve-sala-pill svg{width:13px;height:13px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;vertical-align:-2px;margin-right:4px}',
'.jsalve-sala-btn svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;vertical-align:middle}',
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
'.jsalve-painel-fundo{position:fixed;inset:0;z-index:1002;background:rgba(6,25,48,.62);display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box;overflow:hidden}',
'.jsalve-painel{background:#fff;color:#173a5e;border-radius:20px;padding:18px;max-width:480px;width:100%;max-height:88dvh;overflow:auto;box-sizing:border-box}',
'.jsalve-painel h3{margin:2px 0 8px;color:#123a6d;font-size:19px}',
'.jsalve-regras-texto{font-size:14.5px;line-height:1.6}',
'.jsalve-menu-padrao{background:linear-gradient(180deg,#0a1f3d,#123a6d)!important;color:#fff;border:1px solid rgba(232,197,106,.45);border-radius:24px;padding:22px 18px;width:100%;max-width:420px;max-height:88dvh;overflow:auto;box-sizing:border-box;box-shadow:0 18px 44px rgba(0,0,0,.45)}',
'.jsalve-menu-padrao h3{font-size:19px;margin:0 0 4px;color:#fff}',
'.jsalve-menu-sub{color:#9db8dd;font-size:12px;font-weight:700;letter-spacing:1.6px;text-transform:uppercase;margin:0 0 16px}',
'.jsalve-menu-item{display:flex;align-items:center;gap:12px;width:100%;box-sizing:border-box;text-align:left;cursor:pointer;border:1.5px solid rgba(232,197,106,.45);background:rgba(255,255,255,.07);color:#fff;border-radius:16px;padding:16px;margin:0 0 10px;font-size:16px;font-weight:800}',
'.jsalve-menu-item svg{width:20px;height:20px;flex:none;fill:none;stroke:#f2d67e;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}',
'.jsalve-menu-item.destaque{background:linear-gradient(180deg,#f2d67e,#c9a13b);color:#0a1f3d;border:0}',
'.jsalve-menu-item.destaque svg{stroke:#0a1f3d}',
'.jsalve-menu-item.sair{color:#ffb4ab}.jsalve-menu-item.sair svg{stroke:#ffb4ab}',
'.jsalve-menu-nota{color:#9db8dd;font-size:12.5px;line-height:1.5;margin:6px 2px 0}',
'.jsalve-motivo-chips{display:flex;gap:7px;flex-wrap:wrap;margin:10px 0}',
'.jsalve-motivo-chips button{border:2px solid #bcd3ee;background:#eef4fb;color:#123a6d;border-radius:999px;padding:8px 13px;font-size:13px;font-weight:800;cursor:pointer}',
'.jsalve-painel textarea{width:100%;box-sizing:border-box;border:2px solid #bcd3ee;border-radius:14px;padding:12px;font-size:15px;font-family:inherit}',
'.jsalve-aviso-voz{flex:none;margin:0 12px 10px;background:rgba(255,243,207,.97);color:#5c3405;border-radius:13px;padding:10px 13px;font-size:13.5px;font-weight:700;line-height:1.45}',
'@keyframes jsalve-pop{0%{transform:scale(.5)}70%{transform:scale(1.15)}100%{transform:scale(1)}}',
'.jsalve-pop{animation:jsalve-pop .35s ease}',
'.jsalve-tela{background:linear-gradient(180deg,#0a1f3d,#123a6d)}',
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
'.jsalve-tela{background:linear-gradient(180deg,#0a1f3d,#123a6d)}',
'.jsalve-cena{flex:none;margin:4px 0 2px}',
'.jsalve-trilha{position:relative;height:104px;border-radius:16px;background:linear-gradient(180deg,rgba(255,255,255,.55),rgba(255,255,255,.12) 60%,rgba(46,125,50,.35));overflow:hidden}',
'.jsalve-trilha:after{content:"";position:absolute;left:0;right:0;bottom:10px;height:4px;background:repeating-linear-gradient(90deg,rgba(255,255,255,.75) 0 14px,transparent 14px 28px)}',
'.jsalve-leao{position:absolute;bottom:6px;width:150px;max-width:44%;transition:left .7s ease;animation:jsalve-caminha .45s ease-in-out infinite alternate}',
'.jsalve-ovelha{position:absolute;bottom:6px;right:2%;width:104px;max-width:32%;transition:right .7s ease,transform .7s ease;animation:jsalve-caminha .38s ease-in-out infinite alternate-reverse}',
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
'.jsalve-aviso{color:#fff}',
'.jsalve-pill{background:rgba(255,255,255,.18)}',
'.jsalve-oponente .jsalve-nome{color:#fff;font-weight:800}',
'.jsalve-cartas-count{background:rgba(255,255,255,.18);color:#fff}',
'.jsalve-oponente.vez{border-color:#f6c453;background:rgba(255,255,255,.55)}'

];
var CSS_LIMPO_SALA_PARTIDA=[
'@media (prefers-reduced-motion: reduce){.jsalve-tela *{animation:none!important;transition:none!important}}',
'.jsalve-tela:has(.jsalve-inicio-limpo) .jsalve-topo,.jsalve-tela:has(.jsalve-sala-padrao-wrap) .jsalve-topo{display:none}',
'.jsalve-tela:has(.jsalve-partida-limpa) .jsalve-subtitulo{display:none}',
'.jsalve-inicio-limpo{background:transparent;box-shadow:none;color:#fff;width:min(100%,520px);max-width:520px;margin:0 auto;padding:8px 2px 14px;box-sizing:border-box}',
'.jsalve-inicio-limpo h3{text-align:center;font-size:29px;margin:6px 0 2px;line-height:1.15}',
'.jsalve-inicio-limpo .jsalve-slogan{text-align:center;opacity:.94;margin:0 8px 4px}',
'.jsalve-inicio-topo-limpo{display:flex;justify-content:space-between;align-items:center}',
'.jsalve-inicio-btn{width:44px;height:44px;border:0;border-radius:50%;background:rgba(255,255,255,.18);color:#fff;font-size:21px;font-weight:900;cursor:pointer;line-height:1;padding:0;touch-action:manipulation;display:flex;align-items:center;justify-content:center}',
'.jsalve-inicio-limpo .jsalve-salas-padrao{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:14px 0 12px}',
'.jsalve-inicio-limpo .jsalve-sala-padrao{min-height:118px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;border-radius:20px;padding:14px 8px}',
'.jsalve-inicio-limpo .jsalve-pesquisar-painel{background:rgba(255,255,255,.97);color:#173a5e;border-radius:18px;padding:14px;margin-top:12px;box-sizing:border-box}',
'.jsalve-inicio-limpo .jsalve-jogar-grande{width:100%;padding:20px 16px;font-size:21px;border-radius:16px}',
'.jsalve-tela:has(.jsalve-inicio-limpo){background:linear-gradient(180deg,#0a1f3d,#123a6d)}',
'.jsalve-inicio-limpo .jsalve-inicio-btn{border:1.5px solid #c9a13b;background:rgba(255,255,255,.10);display:flex;align-items:center;justify-content:center}',
'.jsalve-inicio-limpo .jsalve-inicio-btn svg{width:22px;height:22px;fill:none;stroke:#fff;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;display:block;margin:auto}',
'.jsalve-arte-titulo{display:block;width:100%;height:auto;border-radius:18px;border:2px solid #e8c56a;box-shadow:0 14px 30px rgba(0,0,0,.40);margin-top:12px;box-sizing:border-box}',
'.jsalve-tarjeta-jogadores{display:flex;justify-content:center;margin-top:14px}',
'.jsalve-tarjeta-jogadores span{display:inline-flex;align-items:center;gap:8px;background:rgba(255,255,255,.12);border:1.5px solid #c9a13b;color:#fff;border-radius:999px;padding:7px 16px;font-size:13.5px;font-weight:800}',
'.jsalve-tarjeta-jogadores svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}',
'.jsalve-inicio-limpo .jsalve-salas-padrao{align-items:stretch}',
'.jsalve-inicio-limpo .jsalve-sala-padrao{min-height:150px;justify-content:flex-start;gap:0;background:linear-gradient(165deg,#ffffff,#f2ecdb);border:0;border-top:6px solid #b8860b;color:#0a1f3d;box-shadow:0 10px 22px rgba(0,0,0,.30);padding:18px 12px 14px}',
'.jsalve-inicio-limpo .jsalve-sala-padrao:nth-child(2){border-top-color:#4c7a3f}',
'.jsalve-sala-icone{width:56px;height:56px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#fbf0d2}',
'.jsalve-inicio-limpo .jsalve-sala-padrao:nth-child(2) .jsalve-sala-icone{background:#e6f0dd}',
'.jsalve-sala-icone svg{width:29px;height:29px;fill:none;stroke:#b8860b;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
'.jsalve-inicio-limpo .jsalve-sala-padrao:nth-child(2) .jsalve-sala-icone svg{stroke:#4c7a3f}',
'.jsalve-inicio-limpo .jsalve-sala-nome{font-size:19px;font-weight:900;margin-top:10px;color:#0a1f3d}',
'.jsalve-inicio-limpo .jsalve-sala-dentro{min-height:18px;font-size:12.5px;font-weight:800;color:#1b5fae;margin-top:3px}',
'.jsalve-inicio-limpo .jsalve-sala-entrar{margin-top:auto;width:100%;height:48px;border-radius:999px;background:linear-gradient(180deg,#c9971c,#b8860b);color:#fff;font-size:16px;font-weight:900;letter-spacing:.6px;display:flex;align-items:center;justify-content:center;gap:8px;text-align:center;box-shadow:0 7px 16px rgba(0,0,0,.28),inset 0 2px 0 rgba(255,255,255,.35);box-sizing:border-box}',
'.jsalve-inicio-limpo .jsalve-sala-padrao:nth-child(2) .jsalve-sala-entrar{background:linear-gradient(180deg,#5d8f4c,#4c7a3f)}',
'.jsalve-sala-entrar svg{width:16px;height:16px;fill:none;stroke:#fff;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}',
'.jsalve-inicio-limpo .jsalve-linha-botoes button{display:flex;align-items:center;justify-content:center;gap:9px;text-align:center}',
'.jsalve-inicio-limpo .jsalve-linha-botoes button svg{width:20px;height:20px;flex:none;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}',
'.jsalve-inicio-limpo .jsalve-btn-salas{background:#fff;color:#0a1f3d;border:2px solid #e8c56a;box-shadow:0 10px 22px rgba(0,0,0,.30)}',
'.jsalve-inicio-limpo .jsalve-btn-criar{background:rgba(255,255,255,.10);color:#fff;border:2px solid rgba(255,255,255,.75);box-shadow:0 10px 22px rgba(0,0,0,.30)}',
'.jsalve-inicio-limpo .jsalve-jogar-grande{background:linear-gradient(180deg,#f2d67e,#c9a13b);color:#0a1f3d;box-shadow:0 13px 28px rgba(0,0,0,.40),inset 0 2px 0 rgba(255,255,255,.45)}',
'.jsalve-inicio-limpo .jsalve-jogar-grande svg{fill:currentColor;stroke:none}',
'.jsalve-inicio-limpo .jsalve-pesquisar-painel{background:linear-gradient(165deg,#fffdf6,#f6efdc)}',
'.jsalve-inicio-limpo .jsalve-solo-escolha{background:linear-gradient(165deg,#fffdf6,#f6efdc);color:#173a5e;border:2px solid #e8c56a;border-radius:18px;padding:12px 14px 14px;margin-top:12px;box-shadow:0 10px 22px rgba(0,0,0,.30);box-sizing:border-box}',
'.jsalve-inicio-limpo .jsalve-solo-escolha .jsalve-bots-rotulo{margin:0;text-align:center}',
'.jsalve-inicio-limpo .jsalve-solo-escolha .jsalve-chips{justify-content:center;margin:10px 0 0}',
'.jsalve-inicio-limpo .jsalve-jogar-sozinho{background:rgba(255,255,255,.10);color:#fff;border:2px solid rgba(255,255,255,.75);box-shadow:0 10px 22px rgba(0,0,0,.30)}',
'.jsalve-sala-padrao-wrap{max-width:520px}',
'.jsalve-tela .jsalve-corpo .jsalve-mesa-redonda{width:min(100%,420px)}',
'.jsalve-sala-info{text-align:center;margin:6px 0;font-size:13.5px;font-weight:800}',
'.jsalve-sala-tamanho{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;margin:10px 0 2px}',
'.jsalve-sala-tamanho-rotulo{width:100%;text-align:center;font-size:13.5px;font-weight:900}',
// Menu Cristao: botao padrao (David, 27/12/2026) — mesma
// esfera branca com tres pontinhos, canto superior direito,
// na intro, no lobby e na partida. Sem engrenagem/sol.
'.jsalve-menu-cristao-btn{width:44px!important;height:44px!important;flex:none;border-radius:50%!important;border:1px solid rgba(20,30,45,.14)!important;background:rgba(255,255,255,.97)!important;color:#14181f!important;font-size:19px!important;font-weight:900;cursor:pointer;line-height:1;box-shadow:0 4px 16px rgba(0,0,0,.22);display:flex;align-items:center;justify-content:center;padding:0;margin-left:auto}',
'.jsalve-inicio-topo-limpo .jsalve-menu-cristao-btn,.jsalve-sala-topo .jsalve-menu-cristao-btn,.jsalve-fim-menu{position:fixed;top:calc(8px + env(safe-area-inset-top));right:max(10px,calc(50% - 250px));z-index:1000}',
'.jsalve-sala-topo{padding-right:56px}',
'.jsalve-painel-fundo .jsalve-painel{max-height:100%}',
'.jsalve-sala-topo{padding-left:56px}',
// Quantos jogadores (David, 27/12/2026): titulo uma vez e
// esferas so com o numero, alinhadas de 4 em 4 (sala de
// 10: 5 em cima, 5 embaixo), escolhida dourada.
'.jsalve-sala-tamanho{display:grid;justify-content:center;gap:10px;margin:12px 0 2px}',
'.jsalve-sala-tamanho-rotulo{grid-column:1/-1;text-align:center;font-size:13.5px;font-weight:900}',
'.jsalve-sala-tamanho .jsalve-chip{width:48px;height:48px;flex:none;padding:0;border-radius:50%;border:2px solid rgba(201,161,59,.8);background:rgba(255,255,255,.96);color:#0a1f3d;font-size:17px;font-weight:900;cursor:pointer;box-shadow:0 5px 14px rgba(0,0,0,.22),inset 0 2px 0 rgba(255,255,255,.65);display:flex;align-items:center;justify-content:center}',
'.jsalve-sala-tamanho .jsalve-chip.ativo{background:linear-gradient(180deg,#f2d67e,#c9a13b);color:#0a1f3d;border-color:#fff3c4;box-shadow:0 0 0 3px rgba(232,197,106,.45),0 7px 16px rgba(0,0,0,.28)}',
'.jsalve-sala-dupla{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}',
'.jsalve-sala-dupla button{padding:10px 8px;min-height:44px;font-size:14px;border-radius:14px}',
'.jsalve-chat-sala{padding:10px 12px;margin-top:auto}',
'.jsalve-chat-sala-msgs{max-height:96px}',
'.jsalve-partida-limpa{width:min(100%,520px);margin-left:auto;margin-right:auto;box-sizing:border-box}',
'.jsalve-partida-limpa .jsalve-aviso{text-align:center;min-height:20px;margin:4px 0;font-weight:800}',
'.jsalve-partida-limpa .jsalve-teclado{max-width:520px}',
'.jsalve-partida-limpa .jsalve-lacuna{font-size:30px}',
'.jsalve-partida-limpa .jsalve-linha-topo{padding:2px 0 4px;justify-content:space-between}',
'.jsalve-partida-limpa .jsalve-oponentes{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:6px;padding:0}',
'.jsalve-partida-limpa .jsalve-oponente{padding:5px 2px;border-radius:14px}',
'.jsalve-partida-limpa .jsalve-oponente.vez{border-color:#f2d67e;background:rgba(242,214,126,.16);box-shadow:0 0 0 1.5px #f2d67e}',
'.jsalve-partida-limpa .jsalve-oponente .jsalve-nome{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:12px;line-height:1.2;min-height:15px;display:block;text-align:center}',
'.jsalve-partida-limpa .jsalve-cartas-count{display:inline-block;white-space:nowrap;font-size:11.5px;padding:3px 8px;border-radius:999px}',
'.jsalve-partida-limpa .jsalve-cena{margin:2px 0 0}',
'.jsalve-partida-limpa .jsalve-trilha{height:92px}',
'.jsalve-partida-limpa .jsalve-passos{display:none}',
'.jsalve-partida-limpa .jsalve-partida-padrao{margin:4px auto 0;position:relative;z-index:2}',
'.jsalve-partida-limpa .jsalve-partida-padrao span{padding:3px 10px;font-size:11.5px}',
'.jsalve-partida-limpa .jsalve-dica{border:1.5px solid #e8c56a;border-radius:16px;padding:9px 13px;margin:7px 0 4px;box-shadow:0 6px 16px rgba(4,18,38,.25)}',
'.jsalve-partida-limpa .jsalve-tema{display:inline-block;background:#e6f0dd;color:#2e7d32;border-radius:999px;padding:2px 10px;letter-spacing:.6px;text-transform:uppercase}',
'.jsalve-partida-limpa .jsalve-dica-texto{font-size:14.5px;margin:5px 0 2px}',
'.jsalve-partida-limpa .jsalve-dica-ref{display:block;text-align:right}',
'.jsalve-partida-limpa .jsalve-palavra{flex-wrap:nowrap;width:100%;box-sizing:border-box;gap:6px;padding:5px 0 1px}',
'.jsalve-partida-limpa .jsalve-lacuna{flex:1 1 0;width:auto;max-width:34px;height:44px;min-width:0;display:flex;align-items:center;justify-content:center;font-size:clamp(15px,calc((100vw - 72px)/var(--jsalve-lacunas,8)*.72),26px);border-radius:10px;padding:0;box-sizing:border-box}',
'.jsalve-partida-limpa .jsalve-lacuna.vazia{background:rgba(255,255,255,.35);color:#fff}',
'.jsalve-partida-limpa .jsalve-aviso{min-height:18px;margin:3px 0 1px;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.jsalve-partida-limpa .jsalve-teclado{display:flex;flex-wrap:wrap;justify-content:center;gap:5px;padding:4px 0 8px}',
'.jsalve-partida-limpa .jsalve-letra{flex:0 0 calc((100% - 40px)/9);padding:13px 0;font-size:16px}',
// Lobby rolavel ate o fim (David, 27/12/2026): mesa,
// quantos jogadores, bots e chat alcancaveis rolando na
// vertical, sem rolagem horizontal.
'.jsalve-corpo:has(>.jsalve-sala-acoes){overflow-y:auto;overflow-x:clip;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}',
'.jsalve-corpo:has(>.jsalve-sala-acoes)>*{flex:none}',
'.jsalve-corpo:has(>.jsalve-sala-acoes)>.jsalve-sala-acoes{flex:1 0 auto;min-height:0}'
];

// Teclado aberto (David 27/12): a tela fixa do jogo e a janela
// de chat acompanham a altura visivel (visualViewport), entao o
// campo de texto nao fica escondido atras do teclado nem a tela
// "levanta" com pulo. Um ouvinte so pra todos os jogos de sala.
function ligarTecladoVisualJogos(){
 if(window.__rcTecladoVisualJogos||!window.visualViewport) return;
 window.__rcTecladoVisualJogos=true;
 // Pause em todas as situacoes (David, 27/12/2026): o fundo
 // do painel tambem acompanha o teclado, senao o Menu Cristao
 // abre centrado na tela cheia e fica atras do teclado.
 var seletor='.ji-tela,.jdes-tela,.jstop-tela,.juno-tela,'+
  '.jsalve-tela,.jstop-chat-janela,.juno-chat-janela,'+
  '.jsalve-chat-janela,.jdes-painel-fundo,.jstop-painel-fundo,'+
  '.juno-painel-fundo,.jsalve-painel-fundo';
 function ajustar(){
  var vv=window.visualViewport;
  document.querySelectorAll(seletor).forEach(function(el){
   el.style.height=vv.height+'px';
   el.style.top=vv.offsetTop+'px';
   el.style.bottom='auto';
   el.style.left='0px';
   el.style.width='';
   el.style.right='0px';
  });
 }
 window.visualViewport.addEventListener('resize',ajustar);
 window.visualViewport.addEventListener('scroll',ajustar);
}
function injetarCss(){
 ligarTecladoVisualJogos();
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
   return c?{id:c.id||c.usuario,nome:c.nome||c.usuario,usuario:c.usuario,foto:c.foto||''}:null;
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
function primeiroNome(nome){
 // Padrao sempre (David, 27/12/2026): so o primeiro nome
 // em lobby/partida, uma linha. Nome completo fica no
 // title/denuncia quando precisa identificar.
 return String(nome||'').trim().split(/\s+/)[0]||'';
}
function linhaBotoes(caixa,botoes){
 var linha=el('div','jsalve-linha-botoes');
 botoes.forEach(function(b){
  var botao=el('button',b.classe||'',b.icone?undefined:b.texto);
  if(b.icone) botao.innerHTML=b.icone+
   '<span></span>';
  if(b.icone) botao.lastChild.textContent=b.texto;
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
 try{ promessa=Promise.race([cliente.rpc('status_bloqueio_jogos'),
   new Promise(function(res){ setTimeout(function(){
    res({error:'tempo',data:null}); },3500); })]); }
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
 // Sem lobby piscando antes da partida restaurada: fica na
 // intro ate a sala abrir ja na partida (entrarNaSala confere
 // o bloqueio e entrarNaSalaInterno desenha o destino).
 entrarNaSala(String(sala.codigo).toUpperCase(),!!sala.host,
  {nomeSala:sala.nomeSala||'',restaurar:estado,
   salvoEm:snap.salvoEm||Date.now()});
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
  '. Vez de '+primeiroNome(E.partida.jogadores[E.partida.vez].nome)+'.';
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
  ?('🐑 '+primeiroNome(salvador.nome)+' completou '+p.palavra+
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
 p.aviso='🏆 '+(campeao?primeiroNome(campeao.nome):'')+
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
  '. Vez de '+primeiroNome(p.jogadores[p.vez].nome)+'.';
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
  p.aviso='✅ '+primeiroNome(jogador.nome)+' acertou '+letra+'!';
  agendarBot();
 }else{
  p.erradas.push(letra);
  p.erros++;
  rugidoLeao();
  if(p.erros>=ERROS_MAXIMOS){ resolverRodada(null); return true; }
  p.aviso='🦁 Não tem '+letra+'. Faltam '+
   (ERROS_MAXIMOS-p.erros)+'.';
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
 if(!total||total<=0) return '';
 return Math.min(total,4)+' dentro';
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
 if(!E||!E.observadoresSalas) return Promise.resolve();
 var cliente=obterSupabase();
 var remocoes=[];
 Object.keys(E.observadoresSalas).forEach(function(codigo){
  var canal=E.observadoresSalas[codigo].canal;
  if(!canal) return;
  try{
   if(cliente&&cliente.removeChannel)
    remocoes.push(cliente.removeChannel(canal));
   else if(canal.unsubscribe) canal.unsubscribe();
  }catch(e){}
 });
 E.observadoresSalas={};
 return Promise.all(remocoes).catch(function(){});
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
   nomeSala:p.nomeSala||'',trancada:!!p.trancada,
   senhaHash:p.senhaHash||'',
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
 if(botao) botao.innerHTML=ICONE_LUPA+'<span>Salas'+
  (salas.length?' ('+salas.length+')':'')+
  (E.mostrarSalasAbertas?' ▴':' ▾')+'</span>';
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
  var anuncio={codigo:E.multi.codigo,
   trancada:!!E.salaTrancada,
   senhaHash:E.salaTrancada?(E.senhaHashSala||''):'',
   anfitriao:E.multi.meuNome,tamanhoSala:E.tamanhoSala,
   nomeSala:E.multi.nomeSala||'',
   pessoas:E.multi.presenca.map(function(p){ return p.nome; })
    .slice(0,10),
   dentro:Math.max(1,E.multi.presenca.length),fase:E.modo};
  // track igual gera sync e redesenho em loop (congelava a
  // tela): so anuncia quando algo muda, padrao do Stop.
  var assinaturaAnuncio=JSON.stringify(anuncio);
  if(diretorio.anunciando&&
     diretorio.assinaturaAnuncio===assinaturaAnuncio) return;
  diretorio.assinaturaAnuncio=assinaturaAnuncio;
  diretorio.canal.track(anuncio);
  diretorio.anunciando=true;
 }catch(e){}
}
function retirarSalaAberta(){
 if(!E||!E.diretorio||!E.diretorio.canal||
    !E.diretorio.anunciando) return;
 E.diretorio.anunciando=false;
 E.diretorio.assinaturaAnuncio=null;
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

// Salas publicas sem codigo + tranca com senha (David,
// 27/12/2026): a sala criada aparece na lista Salas; entrar e
// tocar nela. Trancada pede senha (gate no cliente: o hash vai
// na presence do diretorio; nao e seguranca de servidor).
function hashSenhaSala(senha){
 var h=5381,t='rede-crista-sala:'+String(senha||'');
 for(var i=0;i<t.length;i++) h=((h<<5)+h+t.charCodeAt(i))>>>0;
 return 's'+h.toString(16);
}
function entrarSalaPublica(sala){
 if(sala.trancada){
  E.salaSenhaPendente=sala; E.mostrarSalasAbertas=true;
  E.avisoSala=''; desenhar(); return;
 }
 entrarNaSala(sala.codigo,false,
  {nomeSala:sala.nomeSala||('Sala de '+sala.anfitriao)});
}
function desenharPainelSenhaSala(painel){
 var sala=E.salaSenhaPendente; if(!sala) return;
 var caixa=el('div','jsalve-senha-sala');
 caixa.appendChild(el('p','jsalve-senha-rotulo',
  'Sala de '+sala.anfitriao+' está trancada. Digite a senha:'));
 var linha=el('div','jsalve-senha-linha');
 var campo=document.createElement('input');
 campo.type='password'; campo.className='jsalve-senha-campo';
 campo.placeholder='Senha da sala'; campo.maxLength=40;
 campo.setAttribute('autocomplete','off');
 var entrar=el('button','jsalve-verde','Entrar');
 entrar.type='button';
 function tentar(){
  if(hashSenhaSala(campo.value)!==sala.senhaHash){
   E.avisoSala='Senha errada. Confira e tente de novo.';
   desenhar(); return;
  }
  E.salaSenhaPendente=null;
  entrarNaSala(sala.codigo,false,{trancada:true,
   nomeSala:sala.nomeSala||('Sala de '+sala.anfitriao)});
 }
 entrar.onclick=tentar;
 campo.addEventListener('keydown',function(e){
  if(e.key==='Enter') tentar(); });
 linha.append(campo,entrar);
 caixa.appendChild(linha);
 painel.appendChild(caixa);
}
function desenharPainelCriarSala(cartao){
 if(!E.criarSalaAberto) return;
 var painel=el('div','jsalve-criar-sala');
 painel.appendChild(el('p','jsalve-senha-rotulo',
  'Sua sala fica pública na lista Salas, sem código. '+
  'Quem quiser entrar toca na sua sala.'));
 var trancar=el('button','jsalve-trancar-btn'+
  (E.criarTrancada?' ativo':''),'');
 trancar.type='button';
 trancar.innerHTML=ICONE_CADEADO+
  '<span>Trancar sala com senha</span>';
 trancar.onclick=function(){
  E.criarTrancada=!E.criarTrancada; desenhar(); };
 painel.appendChild(trancar);
 var campo=null;
 if(E.criarTrancada){
  campo=document.createElement('input');
  campo.type='password'; campo.className='jsalve-senha-campo';
  campo.placeholder='Senha, mínimo 4';
  campo.maxLength=40; campo.value=E.criarSenha||'';
  campo.setAttribute('autocomplete','off');
  campo.oninput=function(){ E.criarSenha=campo.value; };
  painel.appendChild(campo);
 }
 var criar=el('button','jsalve-verde jsalve-criar-confirmar',
  E.criarTrancada?'Criar sala trancada':'Criar sala pública');
 criar.type='button';
 criar.onclick=function(){
  var senha=campo?campo.value:'';
  if(E.criarTrancada&&String(senha).length<4){
   E.avisoSala='Senha curta: mínimo 4, ou desligue a tranca.';
   desenhar(); return;
  }
  E.salaTrancada=!!E.criarTrancada;
  E.senhaHashSala=E.salaTrancada?hashSenhaSala(senha):'';
  E.criarSalaAberto=false;
  entrarNaSala(gerarCodigoSala(),true,
   {trancada:E.salaTrancada,
    nomeSala:'Sala de '+(E.multi.meuNome||meuNome())});
 };
 painel.appendChild(criar);
 cartao.appendChild(painel);
}
function desenharTrancaLobby(dupla,caixa){
 // Trancar sem quebrar (David, 27/12/2026): o botao fica na
 // fileira com Convidar; o campo de senha abre em linha
 // propria embaixo, largura cheia. Tirar a senha e a
 // lixeira pequena ao lado de "Sala trancada".
 var linha=el('div','jsalve-tranca-lobby');
 if(!E.multi.host||E.multi.padrao){
  var estado=el('button','jsalve-trancar-btn'+(E.salaTrancada?' ativo':''),'');
  estado.type='button'; estado.disabled=true;
  estado.innerHTML=(E.salaTrancada?ICONE_CADEADO:ICONE_CADEADO_ABERTO)+'<span>'+(E.salaTrancada?'Sala trancada':'Sala pública')+'</span>';
  linha.appendChild(estado); dupla.appendChild(linha); return;
 }
 if(E.salaTrancada){
  var estado2=el('button','jsalve-trancar-btn ativo','');
  estado2.type='button'; estado2.disabled=true;
  estado2.innerHTML=ICONE_CADEADO+'<span>Sala trancada</span>';
  var lixeira=el('button','jsalve-lixeira-btn','');
  lixeira.type='button';
  lixeira.innerHTML=ICONE_LIXEIRA;
  lixeira.title='Tirar a senha da sala';
  lixeira.setAttribute('aria-label','Tirar a senha da sala');
  lixeira.onclick=function(){
   E.salaTrancada=false; E.senhaHashSala='';
   anunciarSalaAberta(); desenhar(); };
  var filaEstado=el('div','jsalve-tranca-estado');
  filaEstado.append(estado2,lixeira);
  linha.appendChild(filaEstado);
 }else{
  var trancar=el('button','jsalve-trancar-btn'+(E.trancarAberto?' ativo':''),'');
  trancar.type='button';
  trancar.innerHTML=ICONE_CADEADO_ABERTO+'<span>Trancar</span>';
  trancar.onclick=function(){
   E.trancarAberto=!E.trancarAberto;
   E.trancaErro=false; desenhar(); };
  linha.appendChild(trancar);
 }
 dupla.appendChild(linha);
 if(!E.salaTrancada&&E.trancarAberto){
  var painel=el('div','jsalve-tranca-painel');
  var campo=document.createElement('input');
  campo.type='password'; campo.className='jsalve-senha-campo';
  campo.placeholder='Senha, mínimo 4';
  campo.maxLength=40; campo.value=E.trancarSenha||'';
  campo.setAttribute('autocomplete','off');
  campo.setAttribute('aria-label','Senha da sala, mínimo 4 caracteres');
  campo.oninput=function(){ E.trancarSenha=campo.value; };
  var confirmar=el('button','jsalve-verde','Trancar');
  confirmar.type='button';
  function confirmarTranca(){
   if(String(campo.value).length<4){
    E.trancaErro=true; desenhar(); return;
   }
   E.salaTrancada=true;
   E.senhaHashSala=hashSenhaSala(campo.value);
   E.trancarAberto=false; E.trancarSenha=''; E.trancaErro=false;
   anunciarSalaAberta(); desenhar();
  }
  confirmar.onclick=confirmarTranca;
  campo.addEventListener('keydown',function(e){
   if(e.key==='Enter') confirmarTranca(); });
  var cancelar=el('button','jsalve-tranca-cancelar','Cancelar');
  cancelar.type='button';
  cancelar.onclick=function(){
   E.trancarAberto=false; E.trancarSenha=''; E.trancaErro=false;
   desenhar(); };
  var fila=el('div','jsalve-senha-linha');
  fila.append(campo,confirmar,cancelar);
  painel.appendChild(fila);
  if(E.trancaErro)
   painel.appendChild(el('p','jsalve-tranca-erro','Senha curta: mínimo 4.'));
  caixa.appendChild(painel);
 }
}
function desenharListaSalasAbertas(lista){
 lista.innerHTML='';
 var salas=(E.diretorio&&E.diretorio.salas)||[];
 if(!salas.length){
  lista.appendChild(el('p','jsalve-texto',
   'Nenhuma sala aberta agora. Crie a sua e ela '+
   'aparece nesta lista para os outros entrarem.'));
  return;
 }
 salas.forEach(function(sala){
  var botao=el('button','jsalve-sala-aberta');
  botao.type='button';
  var cresce=el('span','jsalve-cresce');
  cresce.appendChild(el('b','',sala.nomeSala||
   ('Sala de '+sala.anfitriao)));
  cresce.appendChild(el('span','',
   sala.dentro+' de '+sala.tamanhoSala+' dentro · '+
   (sala.trancada?'trancada · ':'')+
   (sala.fase==='lobby'?'esperando jogadores':'jogando agora')));
  botao.appendChild(cresce);
  if(sala.trancada){ var cad=el('span','jsalve-cadeado');
   cad.innerHTML=ICONE_CADEADO; botao.appendChild(cad); }
  botao.appendChild(el('span','jsalve-sala-entrar','Entrar'));
  botao.onclick=function(){ entrarSalaPublica(sala); };
  lista.appendChild(botao);
 });
}
function entrarNaSala(codigo,host,opcoes){
 // Clique repetido nao enfileira entradas (David, 27/12/2026):
 // uma entrada por vez; a trava solta quando a sala abre ou
 // quando o bloqueio barra.
 if(E.entrandoSala) return;
 E.entrandoSala=true;
 var _sessaoTrava=E; setTimeout(function(){ if(E===_sessaoTrava) E.entrandoSala=false; },6000);
 E.continuarPendente=null; E.salaEscolhida=null;
 garantirPodeJogar(function(pode){
  E.entrandoSala=false;
  if(pode) entrarNaSalaInterno(codigo,host,opcoes);
 });
}
function entrarSalaEscolhida(){
 var sala=E.salaEscolhida; if(!sala||!sala.codigo) return;
 entrarNaSala(String(sala.codigo).toUpperCase(),!!sala.host,
  {nomeSala:sala.nomeSala||'',trancada:!!sala.trancada});
}
function entrarNaSalaInterno(codigo,host,opcoes){
 var cliente=obterSupabase(), usuario=obterUsuario();
 if(!cliente||!usuario||!usuario.id){
  E.avisoSala=!cliente?
   'Não consegui falar com o servidor da Rede agora, então a sala não abre. Jogar junto precisa de internet. Você pode jogar com bots agora.':
   'Para jogar junto é preciso estar com a sua conta da Rede aberta neste aparelho. Você pode jogar com bots agora.';
  desenhar(); return;
 }
 if(!(opcoes&&opcoes._canaisLimpos)){
  // Causa do congelamento (matriz, igual ao Stop): os
  // observadores da intro assinam o MESMO canal da sala.
  // removeChannel e assincrono; criar o canal da sala na
  // mesma hora devolvia o canal ja assinado e
  // canal.on('broadcast') lancava erro sem protecao: lobby
  // visivel "Falando/conectando", toque morto, sem timer.
  // Espera a remocao (teto 1,5s) antes de entrar.
  var sessaoEntrada=E;
  E.avisoSala='Falando com o servidor da Rede... 🙏';
  desenhar();
  var limpezas=[];
  try{ limpezas.push(pararObservadoresSalas()); }catch(e){}
  try{ limpezas.push(sairDaSala()); }catch(e){}
  var seguirEntrada=function(){
   if(E!==sessaoEntrada) return;
   entrarNaSalaInterno(codigo,host,
    Object.assign({},opcoes,{_canaisLimpos:true}));
  };
  Promise.race([Promise.all(limpezas),
   new Promise(function(res){ setTimeout(res,1500); })])
   .then(seguirEntrada,seguirEntrada);
  return;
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
 E.salaTrancada=padrao?false:
  !!((opcoes&&opcoes.trancada)||(host&&E.salaTrancada));
 if(!host) E.senhaHashSala='';
 E.multi.entrouEm=Date.now();
 var salaRestaurar=(opcoes&&opcoes.restaurar&&
   opcoes.restaurar.sala)||null;
 E.multi.sentado=!!(salaRestaurar&&salaRestaurar.sentado);
 E.multi.assento=salaRestaurar?(salaRestaurar.assento||0):0;
 E.multi.sentadoEm=E.multi.sentado?Date.now():0;
 E.multi.levantouManual=false;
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
 var sessao=E, respondeu=false, ligouTudo=true;
 var ligarBroadcast=function(evento,fn){
  try{ canal.on('broadcast',{event:evento},fn); return true; }
  catch(e){ ligouTudo=false; return false; }
 };
 try{ canal.on('presence',{event:'sync'},function(){
  if(E===sessao&&E.multi.canal) atualizarPresenca();
 }); }catch(e){}
 ligouTudo=ligarBroadcast('estado',function(msg){
  if(E!==sessao||E.multi.host) return;
  var novo=msg&&msg.payload;
  if(!novo) return;
  E.publica=novo;
  E.publicaRecebidaEm=Date.now();
  E.modo='partida';
  desenhar();
  registrarProgressoFim();
 });
 ligouTudo=ligarBroadcast('chat',function(msg){
  var p=msg&&msg.payload;
  if(E!==sessao||!p||p.id===E.multi.meuId) return;
  adicionarMensagemChat(p,false);
 });
 ligouTudo=ligarBroadcast('acao',function(msg){
  if(E!==sessao||!E.multi.host) return;
  receberAcao(msg&&msg.payload);
 });
 ligouTudo=ligarBroadcast('lobby',function(msg){
  var p=msg&&msg.payload;
  if(E!==sessao||E.multi.host||!p) return;
  if(p.de&&E.multi.hostId&&p.de!==E.multi.hostId) return;
  if(p.tamanhoSala) E.tamanhoSala=Math.max(1,Math.min(4,p.tamanhoSala));
  realocarSeForaDaMesa();
  if(typeof p.completarBots==='boolean') E.completarBots=p.completarBots;
  if(E.modo==='lobby') desenhar();
 });
 ligouTudo=ligarBroadcast('voz',function(msg){
  if(E===sessao) receberSinalVoz(msg&&msg.payload);
 });
 if(!ligouTudo){
  // Canal reaproveitado ja assinado: remove e tenta uma vez
  // com canal limpo; se falhar de novo, volta pra intro com
  // aviso claro. Nunca lobby congelado sem responder.
  if(opcoes&&opcoes._tentouCanal){
   sairDaSala(); E.modo='inicio';
   E.avisoSala='Não consegui abrir a sala agora. Tente de novo ou jogue com bots.';
   desenhar(); return;
  }
  var sessaoRetry=E;
  Promise.resolve(sairDaSala()).catch(function(){}).then(function(){
   if(E!==sessaoRetry) return;
   entrarNaSalaInterno(codigo,host,Object.assign({},opcoes,
    {_canaisLimpos:false,_tentouCanal:true}));
  });
  return;
 }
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
    sentarAutomatico();
    if(E.callbacks.aoEntrarSala){
     try{ E.callbacks.aoEntrarSala(codigo,!!E.multi.host); }catch(e){}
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
 var dados={id:E.multi.meuId,nome:E.multi.meuNome,
   host:E.multi.host,voz:!!(E.voz&&E.voz.ligado),
   sentado:!!E.multi.sentado,assento:E.multi.assento||0,
   sentadoEm:E.multi.sentadoEm||0,
   entrouEm:E.multi.entrouEm||0,
   tamanhoSala:E.tamanhoSala,completarBots:E.completarBots};
 // track igual gera presence sync -> atualizarPresenca ->
 // anunciar de novo: loop de rede/redesenho congelando.
 var assinatura=JSON.stringify(dados);
 if(E._presencaAnunciada===assinatura) return;
 E._presencaAnunciada=assinatura;
 try{ E.multi.canal.track(dados); }catch(e){}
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
 realocarSeForaDaMesa();
 sentarAutomatico();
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
 if(!E||!E.multi) return Promise.resolve();
 desligarVozTotal();
 retirarSalaAberta();
 if(E.timerEleicao){ clearTimeout(E.timerEleicao); E.timerEleicao=null; }
 var canal=E.multi.canal;
 E.multi.canal=null; E.multi.conectado=false; E.multi.ativo=false;
 E.multi.presenca=[]; E.multi.hostId=null;
 E.multi.padrao=false; E.multi.nomeSala='';
 E.multi.sentado=false; E.multi.assento=0; E.multi.sentadoEm=0;
 E.multi.estadoPedidoPara=null;
 E._presencaAnunciada=null;
 atualizarBotaoMicrofone();
 if(canal){
  try{ if(canal.untrack) canal.untrack(); }catch(e){}
  var cliente=obterSupabase();
  try{
   if(cliente&&cliente.removeChannel)
    return cliente.removeChannel(canal).catch(function(){});
   else if(canal.unsubscribe) canal.unsubscribe();
  }catch(e){}
 }
 return Promise.resolve();
}
function sentadosDaSala(){
 return E.multi.presenca.filter(function(p){
  return p.sentado&&p.assento>=1&&p.assento<=4;
 }).sort(function(a,b){ return a.assento-b.assento; });
}
// Quem entra na sala ja senta num lugar livre (David, 27/12):
// anfitriao e convidado, sem tocar em "sentar". Tocar no proprio
// lugar levanta (levantouManual) e nao senta de novo sozinho;
// tocar num lugar vazio troca de lugar.
// Anfitriao diminuiu a sala e meu lugar ficou fora da mesa:
// mudo pra primeira cadeira livre do novo tamanho, sem levantar
// (David, 27/12: tocar em "7 jogadores" nao fazia nada porque o
// clique era barrado em silencio quando alguem sentava acima).
function realocarSeForaDaMesa(){
 if(E.modo!=='lobby'||!E.multi.conectado||!E.multi.sentado||
    E.multi.assento<=E.tamanhoSala) return;
 for(var numero=1;numero<=E.tamanhoSala;numero++){
  var ocupado=E.multi.presenca.some(function(p){
   return p.id!==E.multi.meuId&&p.sentado&&p.assento===numero; });
  if(ocupado) continue;
  E.multi.assento=numero; E.multi.sentadoEm=Date.now();
  E.multi.levantouManual=false;
  anunciarPresenca();
  E.multi.presenca=E.multi.presenca.map(function(p){
   if(p.id!==E.multi.meuId) return p;
   return Object.assign({},p,{sentado:true,assento:numero,
    sentadoEm:E.multi.sentadoEm});
  });
  return;
 }
 E.multi.sentado=false; E.multi.assento=0; E.multi.sentadoEm=0;
 anunciarPresenca();
 E.multi.presenca=E.multi.presenca.map(function(p){
  if(p.id!==E.multi.meuId) return p;
  return Object.assign({},p,{sentado:false,assento:0});
 });
}
function sentarAutomatico(){
 if(E.modo!=='lobby'||!E.multi.conectado||E.multi.sentado||
    E.multi.levantouManual) return;
 for(var numero=1;numero<=E.tamanhoSala;numero++){
  var ocupado=E.multi.presenca.some(function(p){
   return p.id!==E.multi.meuId&&p.sentado&&p.assento===numero; });
  if(ocupado) continue;
  E.multi.sentado=true; E.multi.assento=numero;
  E.multi.sentadoEm=Date.now();
  anunciarPresenca();
  E.multi.presenca=E.multi.presenca.map(function(p){
   if(p.id!==E.multi.meuId) return p;
   return Object.assign({},p,{sentado:true,assento:numero,
    sentadoEm:E.multi.sentadoEm});
  });
  // ja aparece sentado sem esperar a volta da presenca
  if(!E.multi.presenca.some(function(p){
      return p.id===E.multi.meuId; }))
   E.multi.presenca.push({id:E.multi.meuId,nome:E.multi.meuNome,
    host:E.multi.host,voz:!!(E.voz&&E.voz.ligado),
    entrouEm:E.multi.entrouEm||0,sentado:true,assento:numero,
    sentadoEm:E.multi.sentadoEm,tamanhoSala:E.tamanhoSala,
    completarBots:E.completarBots});
  return;
 }
}
function alternarAssento(numero){
 if(E.modo!=='lobby'||!E.multi.conectado) return;
 if(E.multi.sentado&&E.multi.assento===numero){
  E.multi.sentado=false; E.multi.assento=0; E.multi.sentadoEm=0;
  E.multi.levantouManual=true;
 }else{
  var ocupado=E.multi.presenca.some(function(p){
   return p.id!==E.multi.meuId&&p.sentado&&p.assento===numero; });
  if(ocupado||numero>E.tamanhoSala) return;
  E.multi.sentado=true; E.multi.assento=numero;
  E.multi.sentadoEm=Date.now();
  E.multi.levantouManual=false;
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
 // Escolha solo sempre disponivel (David, 28/12/2026):
 // sala pendente/continuar nao pode tomar o Jogar nem
 // arrastar a pessoa pra sala quando ela quer sozinho.
 E.continuarPendente=null; E.salaEscolhida=null;
 if(E.callbacks.aoSairSala){
  try{ E.callbacks.aoSairSala(); }catch(e){}
 }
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
   (msg.emoji||'😀')+' '+primeiroNome(msg.nome)+(msg.bot?' 🤖':''));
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
 var menuChat=el('button','jsalve-menu-cristao-btn','⋮');
 menuChat.type='button'; menuChat.style.marginLeft='auto';
 menuChat.setAttribute('aria-label','Menu Cristão');
 menuChat.onclick=function(){ abrirMenu(); };
 topo.appendChild(menuChat);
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
 var voltarInicio=el('button','jsalve-inicio-btn');
 voltarInicio.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5L8 12l7 7"/></svg>';
 voltarInicio.type='button';
 voltarInicio.setAttribute('aria-label','Voltar');
 voltarInicio.onclick=function(){
  if(typeof sairDoJogo==='function') sairDoJogo();
  else fecharInterno(true); };
 var configInicio=el('button','jsalve-inicio-btn');
 configInicio.textContent='⋮';
 configInicio.classList.add('jsalve-menu-cristao-btn');
 configInicio.type='button';
 configInicio.setAttribute('aria-label',
  'Menu Cristão: microfone, louvor, regras e sair');
 configInicio.onclick=function(){ abrirMenu(); };
 topoInicio.append(voltarInicio,configInicio);
 cartao.appendChild(topoInicio);
 var arteTitulo=document.createElement('img');
 arteTitulo.className='jsalve-arte-titulo';
 arteTitulo.src=ARTE_TITULO;
 arteTitulo.alt=TITULO;
 cartao.appendChild(arteTitulo);
 var tarjeta=el('div','jsalve-tarjeta-jogadores');
 var tarjetaTexto=el('span');
 tarjetaTexto.innerHTML=ICONE_PESSOAS;
 tarjetaTexto.appendChild(document.createTextNode(
  '1 a 4 jogadores'));
 tarjeta.appendChild(tarjetaTexto);
 cartao.appendChild(tarjeta);
 if(E.avisoSala)
  cartao.appendChild(el('p','jsalve-objetivo',E.avisoSala));
 var grade=el('div','jsalve-salas-padrao');
 SALAS_PADRAO.forEach(function(sala){
  var botao=el('button','jsalve-sala-padrao');
  botao.type='button';
  var iconeSala=el('span','jsalve-sala-icone');
  iconeSala.innerHTML=sala.icone==='casa'?ICONE_CASA:ICONE_ESTRELA;
  botao.appendChild(iconeSala);
  botao.appendChild(el('span','jsalve-sala-nome',sala.nome));
  var dentro=el('span','jsalve-sala-dentro',textoDentroSala(
   E.observadoresSalas&&E.observadoresSalas[sala.codigo]?
    E.observadoresSalas[sala.codigo].total:null));
  dentro.id='jsalve-sala-padrao-'+sala.codigo+'-dentro';
  botao.appendChild(dentro);
  var entrarSala=el('span','jsalve-sala-entrar');
  entrarSala.innerHTML='<span>Entrar</span>'+ICONE_SETA;
  botao.appendChild(entrarSala);
  botao.onclick=function(){ entrarNaSala(sala.codigo,false); };
  grade.appendChild(botao);
 });
 cartao.appendChild(grade);
 var totalAbertas=(E.diretorio&&E.diretorio.salas.length)||0;
 linhaBotoes(cartao,[{
  texto:'Salas'+
   (totalAbertas?' ('+totalAbertas+')':'')+
   (E.mostrarSalasAbertas?' ▴':' ▾'),
  classe:'jsalve-azul jsalve-btn-salas',id:'jsalve-botao-salas',
  icone:ICONE_LUPA,
  fn:function(){
   E.mostrarSalasAbertas=!E.mostrarSalasAbertas;
   garantirDiretorioSalas();
   atualizarDiretorioSalas();
   desenhar();
  }},{
  texto:'Criar sala',classe:'jsalve-verde jsalve-btn-criar',
  icone:ICONE_MAIS,
  fn:function(){ E.criarSalaAberto=!E.criarSalaAberto;
   desenhar(); }}]);
 desenharPainelCriarSala(cartao);
 if(E.mostrarSalasAbertas){
  // Entrada padrao (David, 27/12): Pesquisar sala abre
  // lista + codigo + convidar + quantos jogadores.
  var painel=el('div','jsalve-pesquisar-painel');
  var lista=el('div','jsalve-salas-abertas');
  lista.id='jsalve-salas-abertas';
  desenharListaSalasAbertas(lista);
  painel.appendChild(lista);
  desenharPainelSenhaSala(painel);
 if(E.callbacks.convidarAmigos) linhaBotoes(painel,[
  {texto:'Convidar amigos',classe:'jsalve-azul',
   icone:ICONE_PESSOAS,
   fn:function(){ E.callbacks.convidarAmigos(); }}
 ]);
  cartao.appendChild(painel);
 }
 // Sozinho visivel na intro (David, 28/12/2026): antes a
 // escolha ficava escondida dentro de Salas e o Jogar podia
 // virar Entrar na sala sem dar pra escolher sozinho.
 var solo=el('div','jsalve-solo-escolha');
 solo.appendChild(el('p','jsalve-bots-rotulo',
  'Sozinho ou com bots — quantos jogadores?'));
 var chips=el('div','jsalve-chips jsalve-sala-tamanho');
 chips.style.gridTemplateColumns='repeat(4,48px)';
 [1,2,3,4].forEach(function(n){
  var chip=el('button','jsalve-chip'+(E.totalSolo===n?' ativo':''),
   String(n));
  chip.type='button';
  chip.setAttribute('aria-label',n===1?
   'Jogar sozinho, 1 jogador':
   'Jogar com bots, '+n+' jogadores');
  chip.onclick=function(){ E.totalSolo=n; desenhar(); };
  chips.appendChild(chip);
 });
 solo.appendChild(chips);
 cartao.appendChild(solo);
 var acoesInicio=[];
 if(E.continuarPendente) acoesInicio.push({
  texto:'Continuar',classe:'jsalve-verde jsalve-jogar-grande',
  icone:ICONE_JOGAR,fn:function(){ continuarSnapshotPendente(); }});
 else if(E.salaEscolhida) acoesInicio.push({
  texto:'Entrar na sala',classe:'jsalve-verde jsalve-jogar-grande',
  icone:ICONE_JOGAR,fn:function(){ entrarSalaEscolhida(); }});
 acoesInicio.push({
  texto:'Jogar sozinho',
  classe:(E.continuarPendente||E.salaEscolhida)?
   'jsalve-jogar-sozinho':'jsalve-verde jsalve-jogar-grande',
  icone:ICONE_JOGAR,fn:function(){ comecarPartidaSolo(); }});
 linhaBotoes(cartao,acoesInicio);
 // Baixar jogo (David, 27/12/2026): discreto, abaixo do
 // Jogar; botao compartilhado do index (cache offline).
 if(window.RC_BAIXAR_JOGO)
  cartao.appendChild(RC_BAIXAR_JOGO.criarBotao('salve'));
 corpo.appendChild(cartao);
}
// Sala padrao (David, 27/12): voltar, slogan do jogo,
// configuracao e pilula da sala, igual nos jogos de mesa.
function sairSalaPadrao(){
 if(typeof fecharChatJanela==='function') fecharChatJanela();
 limparSnapshotSeMeu();
 E.salaEscolhida=null;
 if(E.callbacks.aoSairSala){ try{ E.callbacks.aoSairSala(); }catch(e){} }
 sairDaSala(); E.modo='inicio'; E.avisoSala=''; desenhar();
}
function desenharTopoSalaPadrao(corpo){
 var caixa=el('div','jsalve-sala-padrao-wrap');
 var topo=el('div','jsalve-sala-topo');
 // Sem voltar no lobby (David, 27/12/2026): ja tem Sair
 // no Menu Cristao, no canto superior direito.
 var nomeSalaTopo=E.multi.nomeSala?
  (E.multi.padrao?('Sala '+E.multi.nomeSala):E.multi.nomeSala):
  'Sua sala';
 var titulo=el('div','jsalve-sala-titulo');
 titulo.appendChild(el('span','jsalve-sala-slogan',TITULO));
 var nomeTopo=el('b');
 if(E.salaTrancada) nomeTopo.innerHTML=ICONE_CADEADO;
 nomeTopo.appendChild(document.createTextNode(nomeSalaTopo));
 titulo.appendChild(nomeTopo);
 var config=el('button','jsalve-sala-btn');
 config.textContent='⋮';
 config.classList.add('jsalve-menu-cristao-btn');
 config.type='button';
 config.setAttribute('aria-label',
  'Menu Cristão: microfone, louvor, regras e sair');
 config.onclick=function(){ abrirMenu(); };
 topo.append(titulo,config);
 caixa.appendChild(topo);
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
   primeiroNome(msg.nome||'Jogador')+': '));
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
 // Sem microfone na caixa de texto (David, 27/12/2026):
 // ja tem no Menu Cristao, nao quebra o padrao aqui.
 barra.append(campo,enviar);
 cartao.appendChild(barra);
 caixa.appendChild(cartao);
 atualizarChatSalaPadrao();
}

function desenharAssentosLobby(corpo){
 var mesa=el('div','jsalve-mesa jsalve-mesa-redonda');
 // Mesa padrao redonda (David, 27/12): painel quadrado
 // proporcional a tela, mesa de 54% no centro e lugares
 // em volta por angulo, de 2 a 10 sem sobrepor.
 for(var numero=1;numero<=E.tamanhoSala;numero++){
  (function(numero){
   var ocupante=E.multi.presenca.filter(function(p){
    return p.sentado&&p.assento===numero; })[0];
   var meu=!!(ocupante&&ocupante.id===E.multi.meuId);
   var fechado=numero>E.tamanhoSala;
   var botao=el('button','jsalve-assento'+
    (ocupante?'':' vazio')+(meu?' meu':'')+
    (ocupante&&ocupante.host?' anfitriao':''));
   botao.type='button';
   botao.disabled=!E.multi.conectado||fechado||
    (!!ocupante&&!meu);
   botao.setAttribute('aria-label',ocupante?
    ('Assento '+numero+': '+ocupante.nome+
     (meu?' (você, toque para levantar)':'')):
    ('Assento '+numero+' vazio, toque para sentar'));
   var avatar=el('div','jsalve-avatar');
   // Foto de perfil no meu assento da mesa, igual em todos
   // os jogos que sentam na mesa (David, 29/12/2026). A foto
   // dos outros nao trafega na presenca (data URI pesado):
   // fica a inicial dourada, como ja era.
   var fotoMesa='';
   if(meu){
    var uFoto=obterUsuario();
    fotoMesa=(uFoto&&uFoto.foto)||'';
    if(!fotoMesa&&typeof contaAtual==='function'){
     try{ var cFoto=contaAtual();
      fotoMesa=(cFoto&&cFoto.foto)||''; }catch(e){}
    }
   }
   if(fotoMesa&&/^data:image\//.test(fotoMesa)){
    var imgMesa=document.createElement('img');
    imgMesa.src=fotoMesa; imgMesa.alt='';
    avatar.appendChild(imgMesa);
   }else avatar.textContent=ocupante?
    String(ocupante.nome||'?').trim().charAt(0).toUpperCase():'+';
   botao.appendChild(avatar);
   botao.appendChild(el('div','jsalve-nome',
    ocupante?primeiroNome(ocupante.nome):
    'sentar'));
   botao.dataset.assento=String(numero);
   botao.onclick=function(){ alternarAssento(numero); };
   var angulo=(-90+(numero-1)*360/Math.max(1,E.tamanhoSala))*Math.PI/180;
   botao.style.left=(50+41*Math.cos(angulo))+'%';
   botao.style.top=(50+41*Math.sin(angulo))+'%';
   mesa.appendChild(botao);
  })(numero);
 }
 var centro=el('div','jsalve-centro-mesa');
  centro.innerHTML=ICONE_TEMA_MESA;
  centro.appendChild(el('span','','SALA'));
 mesa.appendChild(centro);
 corpo.appendChild(mesa);
}
function desenharLobby(corpo){
 desenharTopoSalaPadrao(corpo);
 desenharAssentosLobby(corpo);
 var caixa=el('div','jsalve-sala-padrao-wrap jsalve-sala-acoes');
 if(E.avisoSala)
  caixa.appendChild(el('p','jsalve-sala-info',E.avisoSala));
 var sentados=sentadosDaSala();
 var lotada=!E.multi.sentado&&
  sentados.length>=E.tamanhoSala;
 caixa.appendChild(el('p','jsalve-sala-info',
  sentados.length+' de '+E.tamanhoSala+' sentados'+
  (E.multi.presenca.length?'':' · conectando...')));
 if(lotada)
  caixa.appendChild(el('p','jsalve-sala-info',
   'Sala lotada — aguardando um lugar.'));
 // Botao Levantar na sala (David, 29/12/2026): sentado,
 // levanta da mesa; em pe, o mesmo botao senta de novo no
 // primeiro lugar livre. Tocar no proprio assento tambem
 // levanta, como ja era.
 var levantar=el('button','jsalve-levantar-btn',
  E.multi.sentado?'Levantar da mesa':'Sentar na mesa');
 levantar.type='button';
 levantar.disabled=!E.multi.conectado||
  (!E.multi.sentado&&lotada);
 levantar.onclick=function(){
  if(E.multi.sentado) alternarAssento(E.multi.assento);
  else{
   E.multi.levantouManual=false;
   sentarAutomatico(); desenhar();
  }
 };
 caixa.appendChild(levantar);
 var dupla=el('div','jsalve-sala-dupla');
 var convidar=el('button','',
  'Convidar amigos');
 convidar.type='button';
 convidar.disabled=!E.callbacks.convidarAmigos;
 convidar.onclick=function(){
  if(E.callbacks.convidarAmigos)
   E.callbacks.convidarAmigos(E.multi.codigo,
    Math.max(1,E.multi.presenca.length));
 };
 var bots=el('button',E.completarBots?'ativo':'',
  'Completar com bots');
 bots.type='button';
 bots.disabled=!E.multi.host;
 bots.title=E.multi.host?'':
  'Só o anfitrião muda os bots';
 bots.onclick=function(){
  E.completarBots=!E.completarBots;
  enviarLobby(); desenhar(); };
 dupla.appendChild(convidar);
 caixa.appendChild(dupla);
 desenharTrancaLobby(dupla,caixa);
 var iniciar=el('button','jsalve-iniciar-grande',
  E.multi.host?'Iniciar partida':
  (E.multi.hostId?'Aguardando o anfitrião...':
   'Procurando o anfitrião...'));
 iniciar.type='button';
 iniciar.disabled=!E.multi.host||!E.multi.conectado;
 iniciar.onclick=function(){ comecarPartidaSala(); };
 caixa.appendChild(iniciar);
 if(E.multi.host){
  var tamanho=el('div','jsalve-sala-tamanho');
  tamanho.style.gridTemplateColumns='repeat(4,48px)';
  tamanho.appendChild(el('span','jsalve-sala-tamanho-rotulo','Quantos jogadores'));
  [1,2,3,4].forEach(function(n){
   var chip=el('button','jsalve-chip'+
    (E.tamanhoSala===n?' ativo':''),String(n));
   chip.type='button';
   chip.setAttribute('aria-label',n+' jogadores');
   chip.setAttribute('aria-pressed',
    E.tamanhoSala===n?'true':'false');
   chip.onclick=function(){
    if(!E.multi.host) return;
    var sentados=sentadosDaSala();
    var totalSentados=sentados.length+
     ((E.multi.sentado&&!sentados.some(function(x){
       return x.id===E.multi.meuId; }))?1:0);
    if(n<totalSentados){
     E.avisoSala='Tem '+totalSentados+' sentados: escolha '+
      totalSentados+' ou mais jogadores.';
     desenhar(); return;
    }
    E.avisoSala=''; E.tamanhoSala=n;
    realocarSeForaDaMesa(); enviarLobby(); desenhar(); };
   tamanho.appendChild(chip);
  });
  caixa.appendChild(tamanho);
 }
 bots.className='jsalve-bots-btn'+(E.completarBots?' ativo':'');
 caixa.appendChild(bots);
 desenharChatSalaPadrao(caixa);
 /*limpo: sair pelo Menu Cristao do canto*/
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
 var menu=el('button','jsalve-menu-btn jsalve-menu-cristao-btn','⋮');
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
   primeiroNome(j.nome)+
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
 /*limpo: sem pegadas embaixo da cena (David)*/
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
 // Lacunas sempre numa fileira alinhada (David): encolhem
 // conforme a quantidade, sem orfa embaixo.
 palavraCaixa.style.setProperty('--jsalve-lacunas',
  String(Math.max(1,mostrar.length)));
 mostrar.forEach(function(ch){
  palavraCaixa.appendChild(el('span',
   'jsalve-lacuna'+(ch==='_'?' vazia':''),ch));
 });
 caixa.appendChild(palavraCaixa);
 // uma linha so: aviso curto ou de quem e a vez
 var textoAviso=publica.aviso||'';
 if(!textoAviso&&eu&&publica.fase==='jogando')
  textoAviso=minhaVez?'Sua vez.':
   'Vez de '+(vezJogador?primeiroNome(vezJogador.nome):'')+'...';
 var aviso=el('div','jsalve-aviso',textoAviso);
 aviso.id='jsalve-aviso-partida';
 caixa.appendChild(aviso);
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
 /*limpo: sem botao de chat embaixo; chat no Menu Cristao*/
 corpo.appendChild(caixa);
}
function desenharFim(corpo,publica){
 registrarProgressoFim();
 var cartao=el('div','jsalve-cartao');
 var menuFim=el('button','jsalve-menu-btn jsalve-menu-cristao-btn jsalve-fim-menu','⋮');
 menuFim.type='button';
 menuFim.setAttribute('aria-label','Menu Cristão');
 menuFim.onclick=function(){ abrirMenu(); };
 cartao.appendChild(menuFim);
 cartao.appendChild(el('p','jsalve-tag','FIM DA PARTIDA'));
 var campeao=publica.jogadores.filter(function(j){
  return j.id===publica.vencedorId; })[0];
 var euCampeao=publica.vencedorId===E.multi.meuId;
 cartao.appendChild(el('h3','',euCampeao?
  '🏆 Você venceu o Salve a Ovelha!':
  '🏆 Campeão: '+(campeao?primeiroNome(campeao.nome):'')));
 cartao.appendChild(el('p','jsalve-texto',
  '“Alegrai-vos comigo, porque já achei a minha ovelha perdida.” — Lucas 15:6'));
 if(publica.ultimaPalavra)
  cartao.appendChild(el('p','jsalve-objetivo',
   publica.ultimaPalavra.salvou
    ?('🐑 Última palavra: '+publica.ultimaPalavra.palavra+
      ' — salva por '+primeiroNome(publica.ultimaPalavra.salvadorNome)+'!')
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
   primeiroNome(j.nome)+(j.bot?' 🤖':'')));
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
  // Sair do final em sala volta pra sala (David, 29/12/2026):
  // lobby da mesma sala, nunca aba Jogos. Sozinho com bots,
  // Sair fecha o jogo como antes.
  E.multi.ativo?
  {texto:'🚪 Voltar para a sala',classe:'jsalve-preto',
   fn:function(){
    E.partida=null; E.publica=null;
    E.modo='lobby'; anunciarSalaAberta(); desenhar();
   }}:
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
 // Abrir o menu na intro tambem recentra (David, 27/12/2026):
 // o toque no pause pode fazer o navegador rolar de lado
 // depois do clique, entao confere de novo no proximo quadro.
 if(window.requestAnimationFrame)
  requestAnimationFrame(recentrarTelaJogo);
 var fundo=el('div','jsalve-painel-fundo');
 fundo.id='jsalve-painel';
 fundo.setAttribute('role','dialog');
 var caixa=el('div','jsalve-painel');
 fundo.appendChild(caixa);
 fundo.onclick=function(ev){
  if(ev.target===fundo) fecharPainel(); };
 E.raiz.appendChild(fundo);
 if(window.visualViewport){ var vv=window.visualViewport;
  fundo.style.height=vv.height+'px';
  fundo.style.top=vv.offsetTop+'px'; fundo.style.bottom='auto'; }
 return caixa;
}
function recentrarTelaJogo(){
 // Intro, lobby e partida sempre centralizados (David,
 // 27/12/2026): sem rolagem horizontal residual no corpo/pagina
 // e a tela fixa nunca guarda deslocamento/largura da janela
 // visivel. Vale ao abrir e ao fechar o Menu Cristao/pause.
 if(E&&E.corpo) E.corpo.scrollLeft=0;
 document.querySelectorAll('.jsalve-tela').forEach(function(t){
  t.style.left='0px'; t.style.width=''; t.style.right='0px';
 });
 if(document.documentElement) document.documentElement.scrollLeft=0;
 if(document.body) document.body.scrollLeft=0;
 if(window.scrollX) window.scrollTo(0,window.scrollY);
}
function fecharPainel(){
 recentrarTelaJogo();
 var painel=document.getElementById('jsalve-painel');
 if(painel&&painel.parentNode)
  painel.parentNode.removeChild(painel);
}
function abrirMenu(){
 // Menu Cristão (padrão escolhido pelo David, 27/12/2026):
 // painel azul-marinho sem colorido, itens alinhados com
 // ícone desenhado, só Continuar dourado em destaque.
 var caixa=caixaPainel();
 caixa.className+=' jsalve-menu-padrao';
 caixa.appendChild(el('h3','','Menu'));
 caixa.appendChild(el('p','jsalve-menu-sub',TITULO));
 var ICONES_MENU={
  continuar:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>',
  regras:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19a2 2 0 0 1 2-2h13"/></svg>',
  mic:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 19v3"/></svg>',
  louvor:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V6l10-2v11"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="15" r="2.5"/></svg>',
  salvar:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><path d="M17 21v-8H7v8M7 3v5h8"/></svg>',
  pausar:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14"/></svg>',
  baralho:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="13" height="15" rx="2"/><path d="M8 3h11a2 2 0 0 1 2 2v11"/></svg>',
  avise:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.5 2.9.7a2 2 0 0 1 1.6 2z"/></svg>',
  chat:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
  sair:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg>'
 };
 function item(icone,texto,tipo,fn){
  var b=el('button','jsalve-menu-item'+(tipo?' '+tipo:''));
  b.type='button';
  b.innerHTML=ICONES_MENU[icone]||'';
  b.appendChild(el('span','',texto));
  b.onclick=fn; caixa.appendChild(b);
 }
 function textoMic(){ return textoBotaoMicrofone()
  .replace(/🎙️|🎤|🔇|🤐/g,'').trim(); }
 function textoLouvor(tocando){ return tocando?
  'Pausar o louvor':'Retomar o louvor'; }
 item('continuar','Continuar','destaque',function(){ fecharPainel(); });
 item('regras','Regras','',function(){ abrirRegras(); });
 item('mic',textoMic(),'',function(){
  alternarMicrofone().then(function(){ if(E) abrirMenu(); });
 });
 var estadoMusica=null;
 try{ estadoMusica=window.RC_MIDIA?
  window.RC_MIDIA.estadoAtual():null; }catch(e){}
 item('louvor',textoLouvor(estadoMusica&&estadoMusica.tocando),'',function(){
   try{ if(window.RC_MIDIA) window.RC_MIDIA.alternarPausa(); }
   catch(e){}
   atualizarBotaoMusicaSalve();
   abrirMenu();
  });
 item('salvar','Salvar','',function(){
  salvarProgresso(obterProgresso()); salvarSnapshot();
  fecharPainel();
 });
 item('chat','Chat'+(E.chatNaoLidas?
  ' ('+E.chatNaoLidas+')':''),'',function(){
  fecharPainel(); abrirChatJanela(); });
 item('avise','Avise o criador','',function(){
  abrirAvisoCriador(); });
 item('sair','Sair','sair',function(){
  fecharPainel(); sairDoJogo(); });
 caixa.appendChild(el('p','jsalve-menu-nota',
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
 if(E.tela&&E.tela.parentNode)
  E.tela.parentNode.removeChild(E.tela);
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
function continuarSnapshotPendente(){
 var snap=E.continuarPendente;
 E.continuarPendente=null;
 if(!snap){ comecarPartidaSolo(); return; }
 if(snap.estado&&snap.estado.sala&&
    restaurarSalaSnapshot(snap)) return;
 garantirPodeJogar(function(pode){
  if(!E) return;
  if(pode&&restaurarSnapshot(snap)) return;
  E.modo='inicio'; desenhar();
 });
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
 var voltar=el('button','jsalve-btn-redondo');
 voltar.innerHTML='<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M15 5L8 12l7 7\"/></svg>';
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
 var menu=el('button','jsalve-btn-redondo jsalve-menu-cristao-btn','⋮');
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
 document.body.appendChild(tela);
 E.timer=setInterval(tick,250);
 ligarVoltarOndeEstava();
 verificarStatusAvaliacao();
 atualizarBotaoMusicaSalve();
 var snap=null;
 try{ snap=JSON.parse(localStorage.getItem(
  CHAVE_SNAPSHOT)||'null'); }catch(e){}
 if(callbacks.salaPendente&&callbacks.salaPendente.codigo)
  E.salaEscolhida=callbacks.salaPendente;
 var convite=callbacks.salaConvite||null;
 if(convite){
  E.modo='inicio';
  desenhar();
  garantirPodeJogar(function(pode){
   if(!E) return;
   if(!pode){ desenhar(); return; }
   entrarNaSala(String(convite.codigo||convite).toUpperCase(),
    !!convite.host,{nomeSala:convite.nomeSala||'',
     trancada:!!convite.trancada});
  });
  return;
 }
 // Intro primeiro (David, 27/12/2026): jogo em andamento nao
 // abre sozinho nem pula a introducao. O snapshot fica
 // pendente e o botao principal vira Continuar.
 if(snap&&snap.jogo===JOGO_ID&&snap.estado&&
    Date.now()-(snap.salvoEm||0)<7*24*3600*1000){
  var estSnap=snap.estado;
  if((estSnap.sala&&estSnap.sala.codigo&&
      (estSnap.partida||estSnap.publica))||
     (estSnap.partida&&estSnap.partida.jogadores&&
      estSnap.partida.fase!=='fim'))
   E.continuarPendente=snap;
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

