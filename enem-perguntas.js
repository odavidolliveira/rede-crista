// ===== Enem bíblico — banco de perguntas curadas (pacote pendente, NÃO publicado) =====
// Carregado SOB DEMANDA por enem-biblico.js (só quando a pessoa abre o
// Enem nos Desafios), para não pesar a abertura do app no A12.
// Formato: { indiceDoLivro: [ {q: pergunta, o: [certa, errada, errada,
// errada], r: referência} ] } — o índice segue a ordem canônica dos
// 66 livros (0 = Gênesis ... 65 = Apocalipse), a mesma de LIVROS.
// Origem: perguntas já conferidas do Mestre da Palavra (PERGUNTAS no
// index), agrupadas pelo livro da referência, até 10 por livro.
// O restante das 30 de cada prova é gerado na hora por enem-biblico.js
// a partir do texto ACF que a aba Bíblia já carrega (completar o
// versículo, localizar o capítulo, versículo seguinte, qual versículo
// é deste livro) — sempre com a referência no gabarito, conferível.
// Para crescer o banco: acrescente itens no mesmo formato; a prova usa
// até 8 curadas por livro e completa com as do texto até 30.
window.RC_ENEM_CURADAS =
{
 "0": [
  {
   "q": "Quem construiu a arca para escapar do dilúvio?",
   "o": [
    "Noé",
    "Moisés",
    "Abraão",
    "Davi"
   ],
   "r": "Gênesis 6"
  },
  {
   "q": "Quem virou uma estátua de sal ao olhar para trás?",
   "o": [
    "A mulher de Ló",
    "Sara",
    "Rebeca",
    "Raquel"
   ],
   "r": "Gênesis 19:26"
  },
  {
   "q": "Quem era o rei de Salém e sacerdote que abençoou Abraão?",
   "o": [
    "Melquisedeque",
    "Abimeleque",
    "Quedorlaomer",
    "Adoni-Zedeque"
   ],
   "r": "Gênesis 14:18-20"
  },
  {
   "q": "Qual era o nome do jardim onde Adão e Eva viviam?",
   "o": [
    "Éden",
    "Getsêmani",
    "Betel",
    "Hebrom"
   ],
   "r": "Gênesis 2"
  },
  {
   "q": "Qual torre os homens tentaram construir até o céu?",
   "o": [
    "Babel",
    "Siloé",
    "Eder",
    "Migdal"
   ],
   "r": "Gênesis 11"
  },
  {
   "q": "Quem andou com Deus e foi levado sem morrer, pai de Matusalém?",
   "o": [
    "Enoque",
    "Lameque",
    "Sete",
    "Jarede"
   ],
   "r": "Gênesis 5:21-24"
  },
  {
   "q": "Quem sonhou com uma escada que ligava a terra ao céu?",
   "o": [
    "Jacó",
    "Isaque",
    "José",
    "Esaú"
   ],
   "r": "Gênesis 28"
  },
  {
   "q": "Quem era o pai de Isaque?",
   "o": [
    "Abraão",
    "Jacó",
    "Ló",
    "Noé"
   ],
   "r": "Gênesis 21"
  },
  {
   "q": "A quem Deus prometeu abençoar, por meio dele, todas as famílias da terra?",
   "o": [
    "Abraão",
    "Moisés",
    "Davi",
    "Noé"
   ],
   "r": "Gênesis 12:1-3"
  }
 ],
 "1": [
  {
   "q": "Quem abriu o mar Vermelho para o povo de Israel passar?",
   "o": [
    "Moisés",
    "Josué",
    "Elias",
    "Samuel"
   ],
   "r": "Êxodo 14"
  },
  {
   "q": "Qual alimento Deus mandou do céu no deserto?",
   "o": [
    "Maná",
    "Codornizes apenas",
    "Pão de cevada",
    "Mel silvestre"
   ],
   "r": "Êxodo 16"
  },
  {
   "q": "Quem sustentou as mãos de Moisés junto com Arão na batalha contra Amaleque?",
   "o": [
    "Hur",
    "Josué",
    "Calebe",
    "Jetro"
   ],
   "r": "Êxodo 17:8-13"
  },
  {
   "q": "Quem recebeu os Dez Mandamentos no monte Sinai?",
   "o": [
    "Moisés",
    "Arão",
    "Josué",
    "Elias"
   ],
   "r": "Êxodo 20"
  },
  {
   "q": "Onde Deus entregou os Dez Mandamentos ao povo liberto do Egito?",
   "o": [
    "No monte Sinai",
    "No monte Carmelo",
    "Em Betel",
    "No rio Jordão"
   ],
   "r": "Êxodo 20:1-17"
  }
 ],
 "3": [
  {
   "q": "Qual profeta foi repreendido pela própria jumenta?",
   "o": [
    "Balaão",
    "Balaque",
    "Corá",
    "Datã"
   ],
   "r": "Números 22"
  }
 ],
 "5": [
  {
   "q": "Quem ordenou meditar na Palavra dia e noite, em Josué 1:8?",
   "o": [
    "Deus a Josué",
    "Moisés a Arão",
    "Davi a Salomão",
    "Paulo a Timóteo"
   ],
   "r": "Josué 1:8"
  }
 ],
 "6": [
  {
   "q": "Onde estava a força de Sansão?",
   "o": [
    "Nos cabelos",
    "Nos braços",
    "Na espada",
    "Nos olhos"
   ],
   "r": "Juízes 16"
  },
  {
   "q": "Qual juiz fez um voto que custou a própria filha?",
   "o": [
    "Jefté",
    "Gideão",
    "Sansão",
    "Eli"
   ],
   "r": "Juízes 11"
  },
  {
   "q": "Qual rei teve os polegares cortados, como ele fizera com outros reis?",
   "o": [
    "Adoni-Bezeque",
    "Agague",
    "Og",
    "Seom"
   ],
   "r": "Juízes 1:6-7"
  }
 ],
 "7": [
  {
   "q": "Quem era a sogra de Rute?",
   "o": [
    "Noemi",
    "Orfa",
    "Ana",
    "Penina"
   ],
   "r": "Rute 1"
  }
 ],
 "8": [
  {
   "q": "Quem derrotou o gigante Golias com uma pedra?",
   "o": [
    "Davi",
    "Saul",
    "Sansão",
    "Gideão"
   ],
   "r": "1 Samuel 17"
  }
 ],
 "10": [
  {
   "q": "Qual rei pediu sabedoria a Deus em vez de riquezas?",
   "o": [
    "Salomão",
    "Davi",
    "Saul",
    "Roboão"
   ],
   "r": "1 Reis 3"
  },
  {
   "q": "Qual profeta foi preso por só profetizar o mal contra o rei Acabe?",
   "o": [
    "Micaías",
    "Elias",
    "Eliseu",
    "Obadias"
   ],
   "r": "1 Reis 22"
  },
  {
   "q": "Qual profeta fez descer fogo do céu no monte Carmelo?",
   "o": [
    "Elias",
    "Eliseu",
    "Isaías",
    "Miqueias"
   ],
   "r": "1 Reis 18"
  },
  {
   "q": "Quem construiu o primeiro templo em Jerusalém?",
   "o": [
    "Salomão",
    "Davi",
    "Zorobabel",
    "Herodes"
   ],
   "r": "1 Reis 6"
  },
  {
   "q": "Quem sucedeu Davi como rei de Israel?",
   "o": [
    "Salomão",
    "Absalão",
    "Adonias",
    "Roboão"
   ],
   "r": "1 Reis 1-2"
  }
 ],
 "11": [
  {
   "q": "Qual rei achou o livro da Lei durante a reforma do templo?",
   "o": [
    "Josias",
    "Ezequias",
    "Joás",
    "Acaz"
   ],
   "r": "2 Reis 22"
  }
 ],
 "16": [
  {
   "q": "Qual rainha arriscou a vida para salvar o povo judeu?",
   "o": [
    "Ester",
    "Rute",
    "Débora",
    "Abigail"
   ],
   "r": "Ester 4-7"
  }
 ],
 "18": [
  {
   "q": "Segundo o Salmo 119, a Palavra de Deus é lâmpada para quê?",
   "o": [
    "Para os pés e luz para o caminho",
    "Para o templo",
    "Para os reis",
    "Para os profetas apenas"
   ],
   "r": "Salmos 119:105"
  },
  {
   "q": "No Salmo 1, o justo é comparado a quê?",
   "o": [
    "Árvore plantada junto às águas",
    "Palha levada pelo vento",
    "Pedra no deserto",
    "Estrela cadente"
   ],
   "r": "Salmos 1:3"
  },
  {
   "q": "Qual salmo mostra dois caminhos: o do justo e o do ímpio como palha?",
   "o": [
    "Salmo 1",
    "Salmo 51",
    "Salmo 100",
    "Salmo 46"
   ],
   "r": "Salmos 1"
  },
  {
   "q": "Quantos salmos tem o livro de Salmos?",
   "o": [
    "150",
    "66",
    "100",
    "120"
   ],
   "r": "Salmos 150"
  },
  {
   "q": "No Salmo 103, Davi ordena à própria alma não esquecer de quê?",
   "o": [
    "De nenhum dos benefícios de Deus",
    "Dos inimigos",
    "Das riquezas",
    "Do passado apenas"
   ],
   "r": "Salmos 103:2"
  },
  {
   "q": "Quem escreveu a maioria dos Salmos?",
   "o": [
    "Davi",
    "Salomão",
    "Asafe apenas",
    "Moisés"
   ],
   "r": "Salmos (títulos)"
  },
  {
   "q": "Como o Salmo 150 termina o livro?",
   "o": [
    "Tudo o que tem fôlego louve ao Senhor",
    "Com choro",
    "Com silêncio",
    "Com um pedido"
   ],
   "r": "Salmos 150:6"
  },
  {
   "q": "Segundo o Salmo 46, Deus é o nosso refúgio e fortaleza, socorro em quê?",
   "o": [
    "Na angústia, bem presente",
    "Só nos dias bons",
    "Só para os reis",
    "No futuro distante"
   ],
   "r": "Salmos 46:1"
  },
  {
   "q": "No Salmo 51, Davi pede que Deus não retire dele o quê?",
   "o": [
    "O Espírito Santo",
    "A coroa",
    "As riquezas",
    "Os exércitos"
   ],
   "r": "Salmos 51:11"
  },
  {
   "q": "Segundo o Salmo 100, devemos entrar pelas portas de Deus com quê?",
   "o": [
    "Gratidão e louvor",
    "Medo",
    "Pressa",
    "Ofertas apenas"
   ],
   "r": "Salmos 100:4"
  }
 ],
 "22": [
  {
   "q": "Segundo Isaías 53:5, pelas pisaduras de Jesus nós fomos o quê?",
   "o": [
    "Sarados",
    "Ricos",
    "Famosos",
    "Livres de trabalhar"
   ],
   "r": "Isaías 53:5"
  },
  {
   "q": "Qual rei viu a sombra do relógio de sol voltar dez graus?",
   "o": [
    "Ezequias",
    "Manassés",
    "Uzias",
    "Jotão"
   ],
   "r": "Isaías 38:8"
  },
  {
   "q": "Qual profeta anunciou “pelas suas pisaduras fomos sarados”?",
   "o": [
    "Isaías",
    "Jeremias",
    "Ezequiel",
    "Daniel"
   ],
   "r": "Isaías 53:5"
  }
 ],
 "25": [
  {
   "q": "Qual profeta viu um vale de ossos secos voltarem à vida?",
   "o": [
    "Ezequiel",
    "Daniel",
    "Jeremias",
    "Isaías"
   ],
   "r": "Ezequiel 37"
  }
 ],
 "26": [
  {
   "q": "Quem foi lançado na cova dos leões e saiu vivo?",
   "o": [
    "Daniel",
    "Jeremias",
    "Jonas",
    "José"
   ],
   "r": "Daniel 6"
  }
 ],
 "27": [
  {
   "q": "Qual profeta se casou com Gômer por ordem de Deus?",
   "o": [
    "Oseias",
    "Amós",
    "Joel",
    "Malaquias"
   ],
   "r": "Oseias 1"
  }
 ],
 "31": [
  {
   "q": "Quem foi engolido por um grande peixe por fugir de Deus?",
   "o": [
    "Jonas",
    "Amós",
    "Naum",
    "Joel"
   ],
   "r": "Jonas 1-2"
  }
 ],
 "39": [
  {
   "q": "Em qual cidade Jesus nasceu?",
   "o": [
    "Belém",
    "Nazaré",
    "Jerusalém",
    "Cafarnaum"
   ],
   "r": "Mateus 2:1"
  },
  {
   "q": "Qual apóstolo negou Jesus três vezes?",
   "o": [
    "Pedro",
    "João",
    "Tomé",
    "Filipe"
   ],
   "r": "Mateus 26:69-75"
  },
  {
   "q": "Quem foi obrigado a carregar a cruz de Jesus?",
   "o": [
    "Simão, o cireneu",
    "José de Arimateia",
    "Nicodemos",
    "Barrabás"
   ],
   "r": "Mateus 27:32"
  },
  {
   "q": "Quantos apóstolos Jesus escolheu?",
   "o": [
    "12",
    "7",
    "10",
    "70"
   ],
   "r": "Mateus 10:1-4"
  },
  {
   "q": "Por quantas moedas Judas traiu Jesus?",
   "o": [
    "30 moedas de prata",
    "10 moedas de ouro",
    "100 denários",
    "7 moedas de prata"
   ],
   "r": "Mateus 26:15"
  },
  {
   "q": "Quem cedeu o próprio túmulo novo para o corpo de Jesus?",
   "o": [
    "José de Arimateia",
    "Nicodemos",
    "Lázaro",
    "Simão, o leproso"
   ],
   "r": "Mateus 27:57-60"
  },
  {
   "q": "Sobre o que Jesus andou para ir ao encontro dos discípulos?",
   "o": [
    "Sobre as águas do mar",
    "Sobre as nuvens",
    "Sobre o deserto",
    "Sobre o telhado do templo"
   ],
   "r": "Mateus 14:22-33"
  },
  {
   "q": "Onde Jesus ensinou as bem-aventuranças?",
   "o": [
    "No Sermão do Monte",
    "No templo",
    "Num barco",
    "No deserto"
   ],
   "r": "Mateus 5"
  },
  {
   "q": "Quem pediu que seus dois filhos se assentassem um à direita e outro à esquerda de Jesus?",
   "o": [
    "A mãe dos filhos de Zebedeu",
    "Maria, mãe de Jesus",
    "Marta",
    "Joana"
   ],
   "r": "Mateus 20:20-21"
  },
  {
   "q": "Em que dia Jesus ressuscitou?",
   "o": [
    "No terceiro dia",
    "No sétimo dia",
    "No mesmo dia",
    "Depois de quarenta dias"
   ],
   "r": "Mateus 28:1-6"
  }
 ],
 "40": [
  {
   "q": "Qual cego clamou 'Jesus, Filho de Davi, tem misericórdia de mim'?",
   "o": [
    "Bartimeu",
    "Lázaro",
    "Malco",
    "Cleopas"
   ],
   "r": "Marcos 10:46-52"
  },
  {
   "q": "Há quantos anos sofria a mulher que tocou nas vestes de Jesus?",
   "o": [
    "Doze anos",
    "Sete anos",
    "Trinta e oito anos",
    "Quarenta anos"
   ],
   "r": "Marcos 5:25-34"
  },
  {
   "q": "Como Jesus curou o leproso de Marcos 1?",
   "o": [
    "Tocando nele",
    "De longe, sem olhar",
    "Com remédios",
    "Mandando ao templo apenas"
   ],
   "r": "Marcos 1:40-42"
  }
 ],
 "41": [
  {
   "q": "Quem era a mãe de Jesus?",
   "o": [
    "Maria",
    "Marta",
    "Isabel",
    "Ana"
   ],
   "r": "Lucas 1-2"
  },
  {
   "q": "Na parábola do filho pródigo, o que o pai fez ao ver o filho voltar?",
   "o": [
    "Correu ao encontro dele",
    "Fechou a porta",
    "Pediu o dinheiro de volta",
    "Mandou ele trabalhar primeiro"
   ],
   "r": "Lucas 15:20"
  },
  {
   "q": "Para qual aldeia iam os dois discípulos que reconheceram Jesus ao partir o pão?",
   "o": [
    "Emaús",
    "Betânia",
    "Caná",
    "Naím"
   ],
   "r": "Lucas 24:13-35"
  },
  {
   "q": "Em qual cidade Jesus cresceu?",
   "o": [
    "Nazaré",
    "Belém",
    "Jericó",
    "Betânia"
   ],
   "r": "Lucas 2:39-40"
  },
  {
   "q": "Quem subiu numa árvore para ver Jesus passar?",
   "o": [
    "Zaqueu",
    "Nicodemos",
    "Bartimeu",
    "Simão"
   ],
   "r": "Lucas 19:1-10"
  },
  {
   "q": "No caminho de Emaús, Jesus explicou o que as Escrituras diziam a respeito de quem?",
   "o": [
    "Dele mesmo",
    "De Moisés apenas",
    "Dos anjos",
    "Do templo"
   ],
   "r": "Lucas 24:27"
  },
  {
   "q": "Aos 12 anos, onde Jesus foi encontrado entre os mestres?",
   "o": [
    "No templo",
    "No deserto",
    "Em Nazaré, na carpintaria",
    "No rio Jordão"
   ],
   "r": "Lucas 2:46-49"
  },
  {
   "q": "Quem anunciou aos pastores o nascimento do Salvador?",
   "o": [
    "Anjos",
    "Os magos",
    "Herodes",
    "João Batista"
   ],
   "r": "Lucas 2:8-20"
  },
  {
   "q": "O que Jesus orou na cruz por quem o crucificava?",
   "o": [
    "“Pai, perdoa-lhes”",
    "“Pai, vinga-me”",
    "Nada",
    "“Desce fogo do céu”"
   ],
   "r": "Lucas 23:34"
  }
 ],
 "42": [
  {
   "q": "Com o que Jesus alimentou mais de cinco mil pessoas?",
   "o": [
    "Cinco pães e dois peixes",
    "Sete pães e um peixe",
    "Maná do céu",
    "Frutas e mel"
   ],
   "r": "João 6:1-14"
  },
  {
   "q": "Quem Jesus ressuscitou depois de quatro dias no túmulo?",
   "o": [
    "Lázaro",
    "Jairo",
    "Tabita",
    "Êutico"
   ],
   "r": "João 11"
  },
  {
   "q": "Quem procurou Jesus de noite para conversar sobre nascer de novo?",
   "o": [
    "Nicodemos",
    "José de Arimateia",
    "Gamaliel",
    "Caifás"
   ],
   "r": "João 3:1-21"
  },
  {
   "q": "Qual foi o primeiro milagre de Jesus?",
   "o": [
    "Transformar água em vinho",
    "Curar um cego",
    "Andar sobre as águas",
    "Ressuscitar Lázaro"
   ],
   "r": "João 2:1-11"
  },
  {
   "q": "Segundo João 1:14, o Verbo se fez o quê?",
   "o": [
    "Carne e habitou entre nós",
    "Anjo",
    "Rei de Israel",
    "Profeta apenas"
   ],
   "r": "João 1:14"
  },
  {
   "q": "Junto a qual poço Jesus conversou com a mulher samaritana?",
   "o": [
    "Poço de Jacó",
    "Poço de Berseba",
    "Poço de Harã",
    "Poço de Midiã"
   ],
   "r": "João 4:5-6"
  },
  {
   "q": "Segundo João 3:16, Deus deu o seu Filho para que quem nele crê tenha o quê?",
   "o": [
    "Vida eterna",
    "Riqueza",
    "Saúde sempre",
    "Fama"
   ],
   "r": "João 3:16"
  },
  {
   "q": "Qual foi a última declaração de Jesus ao morrer, em João 19:30?",
   "o": [
    "“Está consumado”",
    "“Tenho sede” apenas",
    "“Por que me desamparaste?” apenas",
    "“Voltarei amanhã”"
   ],
   "r": "João 19:30"
  },
  {
   "q": "Qual apóstolo também era chamado Dídimo?",
   "o": [
    "Tomé",
    "Natanael",
    "Tadeu",
    "Matias"
   ],
   "r": "João 20:24"
  }
 ],
 "43": [
  {
   "q": "Em qual festa o Espírito Santo desceu sobre os discípulos?",
   "o": [
    "Pentecostes",
    "Páscoa",
    "Tabernáculos",
    "Ano Novo judeu"
   ],
   "r": "Atos 2"
  },
  {
   "q": "Qual centurião romano recebeu Pedro em sua casa?",
   "o": [
    "Cornélio",
    "Júlio",
    "Longino",
    "Cláudio"
   ],
   "r": "Atos 10"
  },
  {
   "q": "Quem era o eloquente pregador de Alexandria, poderoso nas Escrituras?",
   "o": [
    "Apolo",
    "Barnabé",
    "Silas",
    "Estêvão"
   ],
   "r": "Atos 18:24"
  },
  {
   "q": "Qual era o nome de Paulo antes da conversão?",
   "o": [
    "Saulo",
    "Silas",
    "Barnabé",
    "Timóteo"
   ],
   "r": "Atos 9"
  },
  {
   "q": "Quem acompanhou Paulo na primeira viagem missionária?",
   "o": [
    "Barnabé",
    "Silas",
    "Lucas",
    "Apolo"
   ],
   "r": "Atos 13"
  },
  {
   "q": "Qual foi a primeira pessoa convertida na Europa, vendedora de púrpura?",
   "o": [
    "Lídia",
    "Febe",
    "Dâmaris",
    "Cláudia"
   ],
   "r": "Atos 16:14-15"
  },
  {
   "q": "Quem foi o primeiro mártir da igreja, apedrejado?",
   "o": [
    "Estevão",
    "Filipe",
    "Tiago",
    "Matias"
   ],
   "r": "Atos 7"
  },
  {
   "q": "Quem caiu da janela enquanto Paulo pregava até tarde?",
   "o": [
    "Êutico",
    "Tércio",
    "Sópatro",
    "Aristarco"
   ],
   "r": "Atos 20:7-12"
  },
  {
   "q": "Quem escreveu o livro de Atos dos Apóstolos?",
   "o": [
    "Lucas",
    "Paulo",
    "Pedro",
    "Marcos"
   ],
   "r": "Atos 1:1"
  },
  {
   "q": "Qual casal ensinou o caminho de Deus a Apolo?",
   "o": [
    "Áquila e Priscila",
    "Ananias e Safira",
    "Zacarias e Isabel",
    "Félix e Drusila"
   ],
   "r": "Atos 18:24-26"
  }
 ],
 "44": [
  {
   "q": "Qual apóstolo foi chamado de apóstolo dos gentios?",
   "o": [
    "Paulo",
    "Pedro",
    "André",
    "João"
   ],
   "r": "Romanos 11:13"
  },
  {
   "q": "Segundo Romanos 10:9, a salvação envolve confessar com a boca e crer no coração em quê?",
   "o": [
    "Que Deus ressuscitou Jesus dentre os mortos",
    "Que Jesus foi um bom mestre",
    "Que a igreja salva",
    "Que as obras salvam"
   ],
   "r": "Romanos 10:9"
  },
  {
   "q": "Quem Paulo recomendou como diaconisa da igreja de Cencreia?",
   "o": [
    "Febe",
    "Priscila",
    "Júlia",
    "Ninfa"
   ],
   "r": "Romanos 16:1"
  },
  {
   "q": "Quem escreveu a carta aos Romanos ditada por Paulo?",
   "o": [
    "Tércio",
    "Tíquico",
    "Onésimo",
    "Lucas"
   ],
   "r": "Romanos 16:22"
  }
 ],
 "45": [
  {
   "q": "A quantos irmãos, de uma vez, Jesus ressuscitado apareceu, segundo Paulo?",
   "o": [
    "Mais de quinhentos",
    "Doze apenas",
    "Setenta",
    "Três"
   ],
   "r": "1 Coríntios 15:6"
  }
 ],
 "47": [
  {
   "q": "Segundo Gálatas 5, o fruto do Espírito começa com qual palavra?",
   "o": [
    "Amor",
    "Força",
    "Riqueza",
    "Fama"
   ],
   "r": "Gálatas 5:22-23"
  }
 ],
 "48": [
  {
   "q": "Em Efésios 6, Paulo fala da armadura de quem?",
   "o": [
    "De Deus",
    "De Roma",
    "Do rei",
    "Dos anjos"
   ],
   "r": "Efésios 6:11"
  }
 ],
 "49": [
  {
   "q": "Segundo Filipenses 4:6-7, o que guarda coração e mente?",
   "o": [
    "A paz de Deus",
    "A riqueza",
    "O sono",
    "Os amigos"
   ],
   "r": "Filipenses 4:7"
  },
  {
   "q": "Quem Paulo chamou de 'meu irmão, cooperador e companheiro de lutas', enviado pelos filipenses?",
   "o": [
    "Epafrodito",
    "Epafras",
    "Timóteo",
    "Silas"
   ],
   "r": "Filipenses 2:25"
  }
 ],
 "54": [
  {
   "q": "Quem era a mãe de Timóteo?",
   "o": [
    "Eunice",
    "Loide",
    "Priscila",
    "Febe"
   ],
   "r": "2 Timóteo 1:5"
  },
  {
   "q": "Quem abandonou Paulo por amar o presente século?",
   "o": [
    "Demas",
    "Crescente",
    "Tito",
    "Marcos"
   ],
   "r": "2 Timóteo 4:10"
  },
  {
   "q": "Segundo Paulo, toda a Escritura é inspirada por Deus e útil para quê?",
   "o": [
    "Ensinar, corrigir e instruir na justiça",
    "Entreter",
    "Prever o futuro apenas",
    "Substituir a oração"
   ],
   "r": "2 Timóteo 3:16-17"
  },
  {
   "q": "Quem Paulo disse que lhe causou muitos males, o latoeiro?",
   "o": [
    "Alexandre",
    "Demas",
    "Himeneu",
    "Fileto"
   ],
   "r": "2 Timóteo 4:14"
  }
 ],
 "56": [
  {
   "q": "Qual escravo fugitivo Paulo mandou de volta a Filemom?",
   "o": [
    "Onésimo",
    "Epafras",
    "Demas",
    "Tíquico"
   ],
   "r": "Filemom 10-16"
  }
 ],
 "57": [
  {
   "q": "Segundo Hebreus 11, a fé é a certeza de coisas que...",
   "o": [
    "Se esperam",
    "Se veem",
    "Se compram",
    "Se herdam"
   ],
   "r": "Hebreus 11:1"
  },
  {
   "q": "Segundo Hebreus 4:15, Jesus foi tentado em tudo, mas como?",
   "o": [
    "Sem pecado",
    "Com pecado",
    "Só uma vez",
    "Sem sentir nada"
   ],
   "r": "Hebreus 4:15"
  }
 ],
 "58": [
  {
   "q": "Segundo Tiago, a fé sem obras é...",
   "o": [
    "Morta",
    "Forte",
    "Secreta",
    "Perfeita"
   ],
   "r": "Tiago 2:26"
  },
  {
   "q": "Segundo Tiago 1:22, devemos ser praticantes de quê?",
   "o": [
    "Da Palavra, e não só ouvintes",
    "Da Lei de Moisés apenas",
    "Das tradições",
    "Dos sonhos"
   ],
   "r": "Tiago 1:22"
  }
 ],
 "65": [
  {
   "q": "Quem escreveu o livro de Apocalipse?",
   "o": [
    "João",
    "Pedro",
    "Paulo",
    "Tiago"
   ],
   "r": "Apocalipse 1:9"
  },
  {
   "q": "Qual igreja foi elogiada por não negar a fé, mesmo com pouca força?",
   "o": [
    "Filadélfia",
    "Laodiceia",
    "Sardes",
    "Tiatira"
   ],
   "r": "Apocalipse 3:7-13"
  },
  {
   "q": "Qual igreja foi repreendida por ser morna, nem fria nem quente?",
   "o": [
    "Laodiceia",
    "Éfeso",
    "Pérgamo",
    "Esmirna"
   ],
   "r": "Apocalipse 3:14-22"
  },
  {
   "q": "Quantas igrejas da Ásia receberam cartas em Apocalipse?",
   "o": [
    "Sete",
    "Cinco",
    "Doze",
    "Três"
   ],
   "r": "Apocalipse 1:11"
  },
  {
   "q": "Qual igreja foi repreendida por ter deixado o primeiro amor?",
   "o": [
    "Éfeso",
    "Esmirna",
    "Sardes",
    "Filadélfia"
   ],
   "r": "Apocalipse 2:1-7"
  }
 ]
};
