// ===== Cidadão ou Infiltrado? (jogo animado multiplayer) =====
// Desenho do David (fotos do jogo casual): sala com jogadores em
// volta, palavra secreta no cartão de cima, rodadas de descrição,
// votação (Jesus chama, Deus no trono computa) e tela final
// revelando quem era cidadão e quem era
// infiltrado. Cidadãos recebem uma palavra da Bíblia; infiltrados
// recebem outra parecida. Descreva sem entregar a palavra, ouça os
// outros (microfone na sala) e vote em quem está infiltrado.
//
// Tela inicial de celular em pé: slogan em cima, 4 salas públicas
// padrão no meio para entrar direto (a primeira pessoa vira
// anfitriã) e botão Criar sala embaixo; código, convite e bots
// continuam logo depois.
// Sala por código via Supabase Realtime broadcast + presence, igual
// ao De dois em dois, sem SQL novo. 3 a 8 jogadores (8 = 6 cidadãos
// + 2 infiltrados; de 3 a 7 jogadores, só 1 infiltrado). Cada
// jogador tem 20 segundos por vez para falar 💬. Bots completam a
// sala e dá para jogar sozinho contra bots. Dois poderes secretos
// sorteados entre os cidadãos (nunca no infiltrado): Anjo 👼
// protege uma pessoa por votação (só com 4+ vivos) e Sacrifício 🐑
// morre junto e revela a palavra do infiltrado. No fim, cada jogador
// pode dar 👍 jogou bem ou 🚫 denunciar outro jogador (um voto por
// pessoa, nunca em si nem em bot); denunciar abre caixa de motivo
// (xingou, ofendeu, gritando...) e vai para o painel de
// moderação/criador avaliar. 10 denúncias de pessoas diferentes =
// 24h sem poder jogar, com cronômetro na tela de bloqueado.
// Microfone WebRTC com
// botão dentro do pause, igual ao Noé. Pause azul Continuar /
// amarelo Salvar / vermelho Avise o criador / preto Sair.
//
// API (quem chama é o index.html, igual aos outros jogos):
//   window.iniciarJogoInfiltrado(container, callbacks)
//   callbacks: obterProgresso(id), salvarProgresso(id,p),
//     mostrarVersiculo(ref, elemento), avisarCriador(info), aoSair(),
//     obterSupabase(), obterUsuario(), restaurarEstado (snapshot da
//     partida solo, para continuar onde estava, abrindo pausado).
// Progresso id 'infiltrado': {faseMaxima, concluiu (vitórias),
//   tentativas (partidas), pontos, vitoriasCidadao,
//   vitoriasInfiltrado, likesRecebidos}, merge pelo maior valor.
(function(){
'use strict';

var JOGO_ID='infiltrado';
var TITULO='Cidadão ou Infiltrado?';
var DESCRICAO='Descreva sua palavra da Bíblia sem entregá-la e descubra quem é o infiltrado.';
var FINAL_REF='Provérbios 12:22';

// Pares parecidos: [tema, palavra dos cidadãos, palavra dos
// infiltrados, dica cidadão 1, dica cidadão 2, dica infiltrado 1,
// dica infiltrado 2]. As dicas são o que os bots falam descrevendo.
var PARES=[
 ['Nomes da Bíblia','Moisés','Arão','Falou com Deus no monte','Abriu caminho no mar','Era irmão do líder','Fez um bezerro de ouro'],
 ['Nomes da Bíblia','Jacó','Esaú','Sonhou com uma escada pro céu','Teve muitos filhos','Era caçador','Vendeu algo por um prato de comida'],
 ['Nomes da Bíblia','Davi','Salomão','Tocava harpa','Venceu um gigante','Pediu sabedoria a Deus','Construiu o templo'],
 ['Nomes da Bíblia','Pedro','André','Andou sobre as águas','Negou três vezes','Era irmão de um pescador famoso','Levou o irmão até Jesus'],
 ['Nomes da Bíblia','Maria','Marta','Sentou aos pés de Jesus','Escolheu a melhor parte','Estava ocupada servindo','Reclamou que a irmã não ajudava'],
 ['Nomes da Bíblia','Rute','Noemi','Disse: o teu povo é o meu povo','Colheu espigas no campo','Perdeu o marido e os filhos','Voltou para Belém'],
 ['Nomes da Bíblia','Abraão','Isaque','Pai de muitas nações','Saiu da sua terra pela fé','Foi quase oferecido no monte','Era filho da promessa'],
 ['Nomes da Bíblia','José','Benjamim','Sonhava com feixes e estrelas','Foi vendido pelos irmãos','Era o caçula','A taça foi achada no saco dele'],
 ['Nomes da Bíblia','Elias','Eliseu','Foi levado num redemoinho','Orou e o fogo caiu do céu','Pediu porção dobrada','Fez o machado flutuar'],
 ['Nomes da Bíblia','Daniel','Jonas','Orava três vezes ao dia','Saiu vivo da cova dos leões','Fugiu de barco','Foi engolido por um grande peixe'],
 ['Nomes da Bíblia','Ester','Mardoqueu','Virou rainha','Arriscou a vida pelo povo','Não se curvava para Hamã','Criou a prima como filha'],
 ['Nomes da Bíblia','Adão','Eva','Foi formado do pó da terra','Deu nome aos animais','Foi enganada pela serpente','É chamada mãe de todos os viventes'],
 ['Nomes da Bíblia','Noé','Sem','Construiu uma arca enorme','Achou graça diante de Deus','Era filho do construtor da arca','Cobriu o pai com respeito'],
 ['Nomes da Bíblia','Samuel','Saul','Ouviu Deus chamar de noite','Ungiu dois reis','Era alto e bonito','Perdeu o reino por desobedecer'],
 ['Nomes da Bíblia','Sansão','Dalila','Tinha força nos cabelos','Derrubou as colunas do templo','Descobriu o segredo dele','Os filisteus pagaram a ela'],
 ['Nomes da Bíblia','Lázaro','Zaqueu','Jesus chamou ele para fora','Estava morto havia quatro dias','Subiu numa árvore','Era cobrador de impostos baixinho'],
 ['Nomes da Bíblia','Paulo','Barnabé','Caiu do cavalo no caminho','Escreveu muitas cartas','Era chamado filho da consolação','Apresentou o amigo aos apóstolos'],
 ['Nomes da Bíblia','Ana','Isabel','Orou chorando no templo','Pediu um filho a Deus','Era prima de Maria','O filho dela preparou o caminho'],
 ['Nomes da Bíblia','Gideão','Jefté','Pediu sinal com a lã','Venceu com 300 homens','Fez um voto apressado','Era juiz em Israel'],
 ['Nomes da Bíblia','Débora','Jael','Era juíza e profetisa','Cantou depois da vitória','Recebeu o general na tenda','Pegou uma estaca de tenda'],
 ['Quem é quem','Deus','Jesus','Criou o céu e a terra','É o Pai','Nasceu em Belém','Andou sobre as águas'],
 ['Céu','Anjo','Querubim','É mensageiro de Deus','Apareceu a Maria','Guardava a entrada do Éden','Tem asas e guarda lugares santos'],
 ['Céu','Serafim','Arcanjo','Tem seis asas','Clama: santo, santo, santo','É chefe dos anjos','Luta pelo povo de Deus'],
 ['Lugares','Belém','Nazaré','Cidade onde Jesus nasceu','Cidade de Davi','Cidade onde Jesus cresceu','Disseram: pode vir algo bom de lá?'],
 ['Lugares','Jerusalém','Betânia','Cidade do templo','Jesus chorou sobre ela','Aldeia de Marta e Maria','Fica perto do monte das Oliveiras'],
 ['Lugares','Rio Jordão','Mar Vermelho','Jesus foi batizado nele','Naamã mergulhou sete vezes','O povo passou a pé enxuto','As águas se abriram com o cajado'],
 ['Lugares','Arca','Tabernáculo','Flutuou sobre as águas','Guardou os animais de dois em dois','Era tenda de encontro no deserto','Tinha o Santo dos Santos'],
 ['Lugares','Templo','Sinagoga','Salomão construiu o primeiro','Tinha altar de sacrifícios','Lugar de leitura da Lei no sábado','Jesus ensinou em várias delas'],
 ['Coisas da Bíblia','Maná','Pão','Caía do céu de manhã','Comida no deserto','Jesus multiplicou cinco deles','Na Ceia, Jesus partiu'],
 ['Coisas da Bíblia','Cordeiro','Ovelha','Jesus é chamado assim de Deus','Sem defeito para o sacrifício','O pastor deixa as 99 por uma','Se perde e o pastor procura'],
 ['Coisas da Bíblia','Pomba','Corvo','Desceu sobre Jesus no batismo','Voltou com ramo de oliveira','Noé soltou primeiro','Alimentou Elias no ribeiro'],
 ['Coisas da Bíblia','Cruz','Coroa de espinhos','Jesus morreu nela','Simão ajudou a carregar','Puseram na cabeça de Jesus','Era zombaria dos soldados'],
 ['Coisas da Bíblia','Batismo','Santa Ceia','É nas águas','João fazia no rio','Tem pão e cálice','Jesus instituiu na última noite'],
 ['Coisas da Bíblia','Salmo','Provérbio','É canto de louvor','Davi escreveu muitos','É ditado de sabedoria','Salomão reuniu muitos deles'],
 ['Coisas da Bíblia','Funda','Espada','Davi usou contra o gigante','Gira e solta a pedra','Pedro cortou uma orelha com ela','Golias tinha uma grande'],
 ['Coisas da Bíblia','Harpa','Trombeta','Davi tocava para Saul','Instrumento de cordas','Tocou e os muros caíram','Anuncia a volta de Jesus'],
 ['Coisas da Bíblia','Azeite','Vinho','A viúva encheu as vasilhas','Unge reis e sacerdotes','Jesus transformou água nisso','Nas bodas de Caná faltou'],
 ['Coisas da Bíblia','Rede','Barco','Pescadores lançavam no lago','Veio cheia de peixes','Jesus dormiu num durante a tempestade','Pedro pescava com um'],
 ['Coisas da Bíblia','Semente','Trigo','Cai em vários solos','Cresce e vira planta','Separa do joio na colheita','Vira farinha e pão'],
 ['Coisas da Bíblia','Videira','Ramo','Jesus disse: eu sou a verdadeira','Dá uvas','Precisa estar ligado para frutificar','O Pai poda para dar mais fruto'],
 ['Coisas da Bíblia','Luz','Sal','Jesus disse: vocês são a do mundo','Não se esconde debaixo da vasilha','Tempera a comida','Se perder o sabor, não serve'],
 ['Coisas da Bíblia','Deserto','Monte','Jesus jejuou 40 dias lá','O povo andou 40 anos','Jesus orava sozinho lá em cima','Moisés recebeu a Lei num deles'],
 ['Coisas da Bíblia','Tábuas da Lei','Rolo','Eram duas de pedra','Dez mandamentos escritos','Jesus abriu um na sinagoga','Isaías foi lido num deles']
];

// Pistas extras por palavra (somam com as 2 de cada par acima):
// curtas, verdadeiras e sem falar a própria palavra. Bot cidadão
// descreve com a pista da palavra dele; bot infiltrado usa mais
// as pistas ambíguas do par (servem para as duas palavras).
var PISTAS_EXTRAS={
'Moisés':['Foi posto num cesto no rio quando bebê','Viu uma sarça pegando fogo sem se apagar','Recebeu os Dez Mandamentos no monte','Bateu na rocha e saiu água','Guiou o povo pelo deserto por 40 anos'],
'Arão':['Era sacerdote e usava vestes especiais','A vara dele floresceu','Falava pelo irmão diante do faraó','Os filhos dele também serviam no altar','Morreu no monte Hor'],
'Jacó':['Lutou com um anjo até o amanhecer','Trabalhou 14 anos para casar','Teve o nome mudado para Israel','Enganou o pai com peles de cabrito','Doze filhos viraram as tribos'],
'Esaú':['Nasceu ruivo e peludo','Era o filho mais velho','Chorou pedindo a bênção do pai','Perdoou o irmão depois de anos','Morava na terra de Edom'],
'Davi':['Era pastor de ovelhas','Foi ungido ainda menino','Fugiu do rei Saul por anos','Escreveu muitos cânticos','O coração dele era segundo Deus'],
'Salomão':['Filho de Davi com Bate-Seba','Duas mães disputaram um bebê diante dele','Era famoso pela sabedoria','Recebeu a visita da rainha de Sabá','Teve muitas esposas e se desviou'],
'Pedro':['Era pescador no mar da Galileia','Cortou a orelha de um servo','Pregou no dia de Pentecostes','Jesus mandou apascentar as ovelhas dele','Foi liberto da prisão por um anjo'],
'André':['Era pescador junto com o irmão','Foi discípulo de João Batista antes','Apresentou um menino com pães e peixes','Era de Betsaida','Seguiu Jesus logo no começo'],
'Maria':['Irmã de Marta e de Lázaro','Derramou perfume nos pés de Jesus','Enxugou os pés dele com os cabelos','Morava em Betânia','Jesus disse que ela escolheu bem'],
'Marta':['Irmã de Lázaro','Recebia Jesus em casa','Disse que o irmão ressuscitaria','Servia a mesa na ceia','Preocupava-se com muitas coisas'],
'Rute':['Era moabita','Não quis deixar a sogra','Casou com Boaz','Foi bisavó de Davi','Trabalhava colhendo no campo'],
'Noemi':['Sogra de Rute','Pediu para ser chamada de Mara','Saiu de Belém por causa da fome','Voltou viúva para sua terra','Aconselhou a nora a ir ao campo'],
'Abraão':['Creu em Deus e isso lhe foi contado por justiça','Recebeu três visitantes na tenda','Intercedeu por Sodoma','Deus prometeu descendência como as estrelas','Foi chamado amigo de Deus'],
'Isaque':['Nasceu quando os pais já eram velhos','Casou com Rebeca','Cavou poços no deserto','Abençoou os filhos já cego','Era pai de gêmeos'],
'José':['Interpretou sonhos na prisão','Virou governador do Egito','Perdoou os irmãos que o venderam','Guardou comida para os anos de fome','A túnica dele era colorida'],
'Benjamim':['Filho mais novo de Jacó','A mãe morreu quando ele nasceu','O irmão José chorou abraçado nele','A tribo dele era de guerreiros','O pai não queria deixar ele viajar'],
'Elias':['Desafiou os profetas de Baal','Foi alimentado por corvos','Ouviu Deus numa brisa suave','Orou e não choveu por anos','Apareceu na transfiguração'],
'Eliseu':['Recebeu o manto do mestre','Curou Naamã da lepra','Multiplicou o azeite da viúva','Ressuscitou o filho da sunamita','Estava arando quando foi chamado'],
'Daniel':['Não quis a comida do rei','Interpretou o sonho da estátua','Leu a escrita na parede','Amigos dele saíram da fornalha','Foi levado cativo para a Babilônia'],
'Jonas':['Pregou em Nínive e a cidade se arrependeu','Dormia no barco durante a tempestade','Ficou bravo com uma planta que secou','Fugiu para Társis','Três dias dentro do peixe'],
'Ester':['Era judia e escondeu sua origem','O rei estendeu o cetro para ela','Pediu jejum de três dias','Hamã caiu na própria forca','A festa de Purim lembra a história dela'],
'Mardoqueu':['Sentava na porta do palácio','Descobriu um plano contra o rei','Vestiu pano de saco e cinza','Foi honrado montado no cavalo do rei','Era primo da rainha'],
'Adão':['Deus soprou nele o fôlego de vida','Morou no jardim do Éden','Escondeu-se de Deus entre as árvores','Comeu do fruto proibido','Foi o primeiro homem'],
'Eva':['Foi feita da costela do homem','Conversou com a serpente','Teve Caim e Abel','Deus fez roupas de pele para ela','Foi a primeira mulher'],
'Noé':['Pregava enquanto construía','Soltou um corvo e uma pomba','Fez um altar depois do dilúvio','Deus pôs o arco-íris como sinal','Tinha três filhos'],
'Sem':['Um dos três filhos de Noé','Andou de costas para cobrir o pai','Dele vieram os semitas','Entrou na arca com a esposa','Irmão de Cam e Jafé'],
'Samuel':['A mãe dele orou pedindo um filho','Servia no templo desde menino','Disse: fala, Senhor, que teu servo ouve','O povo pediu um rei a ele','Foi juiz e profeta'],
'Saul':['Procurava as jumentas do pai','Foi o primeiro rei de Israel','Consultou uma médium','Teve ciúme de Davi','Morreu na batalha de Gilboa'],
'Sansão':['Era nazireu desde o ventre','Matou um leão com as mãos','Amarrou tochas em raposas','Carregou os portões da cidade','Os olhos dele foram vazados'],
'Dalila':['Morava no vale de Soreque','Perguntou o segredo várias vezes','Chamou os filisteus escondidos','Fez o forte dormir no colo dela','Recebeu moedas de prata'],
'Lázaro':['Era irmão de Marta','Jesus chorou por ele','Saiu do túmulo enrolado em faixas','Os sacerdotes queriam matar ele também','Morava em Betânia'],
'Zaqueu':['Era chefe dos cobradores','Jesus foi jantar na casa dele','Devolveu quatro vezes o que roubou','Deu metade dos bens aos pobres','Era rico e baixinho'],
'Paulo':['Perseguia os cristãos antes','Ficou cego por três dias','Fez viagens missionárias de barco','Sobreviveu a um naufrágio','Era fazedor de tendas'],
'Barnabé':['Vendeu um campo e deu o dinheiro','Viajava pregando com Paulo','Defendeu João Marcos','Era levita de Chipre','Animava todo mundo'],
'Ana':['Mãe de Samuel','Prometeu entregar o filho a Deus','O sacerdote achou que ela estava bêbada','Cantou um cântico de gratidão','Levava uma roupinha todo ano'],
'Isabel':['Mãe de João Batista','Era estéril e já idosa','O bebê pulou na barriga dela','O marido ficou mudo','Era descendente de Arão'],
'Gideão':['Malhava trigo escondido','Derrubou o altar de Baal de noite','Tocou trombetas e quebrou cântaros','Recusou ser rei','Deus reduziu o exército dele'],
'Jefté':['Era filho de uma prostituta','Foi expulso pelos irmãos','Venceu os amonitas','A filha saiu primeiro de casa','Era valente e guerreiro'],
'Débora':['Julgava debaixo de uma palmeira','Chamou Baraque para a batalha','Era casada com Lapidote','A vitória foi cantada por ela','Profetisa em Israel'],
'Jael':['Esposa de Héber','Deu leite ao general fugitivo','Cobriu ele com um cobertor','A tenda dela foi o esconderijo','Foi chamada bendita entre as mulheres'],
'Deus':['É o Criador de todas as coisas','Falou com Moisés na sarça','É Pai, Filho e Espírito Santo','Ouve as nossas orações','É amor, diz a Bíblia'],
'Jesus':['É o Salvador','Curou doentes e cegos','Multiplicou pães e peixes','Ressuscitou ao terceiro dia','É o bom Pastor'],
'Anjo':['Anunciou o nascimento de João Batista','Tirou Pedro da prisão','Apareceu aos pastores no campo','Consolou Jesus no Getsêmani','É espírito ministrador'],
'Querubim':['Dois deles ficavam sobre a arca da aliança','Guardam o caminho da árvore da vida','Ezequiel viu rodas junto deles','Têm asas sobre o propiciatório','São seres celestiais guardiões'],
'Serafim':['Isaías viu um deles com brasa viva','Tocou os lábios do profeta','Fica acima do trono','Com duas asas cobre o rosto','Clama diante do Senhor'],
'Arcanjo':['Miguel é chamado assim','Disputou o corpo de Moisés','A voz dele anuncia a volta de Jesus','Luta contra o dragão','É príncipe dos exércitos celestes'],
'Belém':['Miquéias profetizou sobre ela','A estrela parou sobre ela','Rute e Noemi voltaram para lá','Os magos foram até lá','É chamada cidade de Davi'],
'Nazaré':['Jesus foi criado lá','José e Maria moravam lá','Fica na Galileia','Jesus pregou na sinagoga de lá','Chamavam Jesus de nazareno'],
'Jerusalém':['Capital de Israel','Jesus entrou montado num jumentinho','Fica o monte Sião','Os discípulos esperaram o Espírito lá','Foi destruída e reconstruída'],
'Betânia':['Aldeia perto de Jerusalém','Lázaro morava lá','Jesus se hospedava lá','Fica no caminho do monte das Oliveiras','Marta e Maria eram de lá'],
'Rio Jordão':['Elias dividiu as águas dele com o manto','Eliseu também atravessou a seco','João batizava nas águas dele','Naamã mergulhou nele','O povo atravessou com Josué'],
'Mar Vermelho':['O faraó perseguiu o povo até ele','As águas ficaram como muros','O exército egípcio se afogou nele','Moisés estendeu a mão sobre ele','O povo cantou depois de atravessar'],
'Arca':['Noé construiu de madeira','Tinha três andares','Uma janela no alto','Oito pessoas entraram nela','Pousou nos montes de Ararate'],
'Tabernáculo':['Era desmontável e viajava com o povo','Tinha um pátio com altar','A nuvem ficava sobre ele','Os levitas carregavam as peças','Ficava no meio do acampamento'],
'Templo':['Ficava em Jerusalém','Jesus virou as mesas dos cambistas nele','O véu dele se rasgou','Salomão levou sete anos construindo','Os sacerdotes serviam nele'],
'Sinagoga':['Jesus lia as Escrituras nela','Paulo pregava nelas no sábado','Havia uma em Cafarnaum','Lugar de reunião dos judeus','O chefe dela pediu cura para a filha'],
'Maná':['Parecia semente de coentro','Tinha gosto de bolo com mel','Não podia guardar para o outro dia','No sábado caía o dobro','Deus mandava de manhã'],
'Pão':['Jesus disse: eu sou o da vida','Cinco deles alimentaram uma multidão','Na oração pedimos o de cada dia','Asmos na Páscoa','O diabo mandou transformar pedra nisso'],
'Cordeiro':['João Batista apontou para Jesus assim','Na Páscoa era sacrificado','Isaías comparou o Servo a ele','No Apocalipse ele é digno','Sem mancha e sem defeito'],
'Ovelha':['O pastor conhece cada uma','As cem, uma se perdeu','Jesus contou parábola sobre ela','Dá lã','Conhece a voz do pastor'],
'Pomba':['Símbolo do Espírito Santo','Noé soltou do barco','Voltou com ramo de oliveira','Jesus mandou ser simples como ela','Desceu sobre Jesus no batismo'],
'Corvo':['Alimentou Elias com pão e carne','Noé soltou primeiro','Deus alimenta até eles','Não semeia nem colhe','Ave preta e esperta'],
'Cruz':['Jesus carregou até o Gólgota','Quem quer seguir Jesus toma a sua','Era morte de criminoso','Simão de Cirene ajudou','Ficou entre dois ladrões'],
'Coroa de espinhos':['Soldados zombaram de Jesus com ela','Machucava a cabeça dele','Fazia parte da zombaria','Puseram junto com um manto','Era de galhos com pontas'],
'Batismo':['João fazia nas águas','Desceram às águas com João','É em nome do Pai, do Filho e do Espírito','O eunuco pediu para Filipe','Marca o novo nascimento'],
'Santa Ceia':['Jesus instituiu na última noite','Tem pão e cálice','Lembra o corpo e o sangue de Jesus','Paulo ensinou sobre ela aos coríntios','Os discípulos participaram dela'],
'Salmo':['É cântico do livro de louvores','O 23 fala do pastor','Davi escreveu muitos','Cantavam no templo','Jesus citou um na cruz'],
'Provérbio':['É ditado de sabedoria','Salomão reuniu muitos','Fala da formiga preguiçoso','O temor do Senhor é o princípio','Ensina o filho no caminho'],
'Funda':['Davi usou contra Golias','Gira e solta a pedra','Arma de pastor','Cinco pedras no alforje','Derrubou o gigante com uma pedra'],
'Espada':['Pedro cortou uma orelha com ela','A Palavra de Deus é comparada a ela','Golias tinha uma grande','Anjo guardava o Éden com uma flamejante','Jesus mandou guardar a de Pedro'],
'Harpa':['Davi tocava para acalmar Saul','Instrumento de cordas','Os levitas tocavam no templo','No céu aparecem com ela','Acalmava o espírito mau de Saul'],
'Trombeta':['Tocou e os muros de Jericó caíram','Anuncia a volta de Jesus','Sacerdotes tocavam nas festas','Gideão tocou com os 300','Som de guerra e de festa'],
'Azeite':['A viúva encheu as vasilhas','Unge reis e sacerdotes','O bom samaritano usou nas feridas','As virgens prudentes tinham reserva','Eliseu multiplicou o da viúva'],
'Vinho':['Jesus transformou água nisso','Nas bodas de Caná faltou','Na Ceia representa o sangue','Novo em odres velhos não dá','Noé plantou uma vinha'],
'Rede':['Pescadores lançavam no lago','Veio cheia de peixes','Jesus chamou pescadores de homens','Pedro lançou depois da ressurreição','Remendavam na beira do lago'],
'Barco':['Jesus dormiu num durante a tempestade','Pedro pescava com um','Paulo viajou muito neles','Jonas fugiu num','Jesus ensinava de dentro dele'],
'Semente':['Cai em vários solos','Cresce e vira planta','A de mostarda é bem pequena','Parábola do semeador','Morre na terra para frutificar'],
'Trigo':['Separa do joio na colheita','Vira farinha e pão','José guardou nos celeiros','Rute colheu espigas dele','Campos dourados na colheita'],
'Videira':['Jesus disse: eu sou a verdadeira','Dá uvas','Precisa estar ligado para frutificar','O Pai é o agricultor','Israel é comparada a ela'],
'Ramo':['Precisa estar ligado para frutificar','O Pai poda para dar mais fruto','Separado, seca e não dá fruto','Dá fruto quando permanece','Jesus falou dele na parábola'],
'Luz':['Jesus disse: vocês são a do mundo','Não se esconde debaixo da vasilha','Deus disse: haja, e houve','Jesus é a do mundo','Brilha nas trevas'],
'Sal':['Tempera a comida','Se perder o sabor, não serve','Jesus disse: vocês são o da terra','Conserva os alimentos','A mulher de Ló virou estátua disso'],
'Deserto':['Jesus jejuou 40 dias lá','O povo andou 40 anos','João Batista pregava lá','Deus mandou maná lá','Filipe encontrou o eunuco no caminho'],
'Monte':['Jesus orava sozinho lá em cima','Moisés recebeu a Lei num deles','Jesus pregou o sermão num','Elias desafiou Baal no Carmelo','A transfiguração foi num alto'],
'Tábuas da Lei':['Eram duas de pedra','Dez mandamentos escritos','Moisés quebrou as primeiras','Ficavam dentro da arca da aliança','Deus escreveu com o dedo'],
'Rolo':['Jesus abriu um na sinagoga','Isaías foi lido num deles','Escrito em pergaminho','Ezequiel comeu um','Desenrolavam para ler']
};
// Mais pistas por palavra, para o banco durar várias rodadas.
var PISTAS_EXTRAS2={
'Moisés':['A mãe dele o escondeu por três meses','Tirou as sandálias diante da sarça','O rosto dele brilhava depois do monte'],
'Arão':['Usava um peitoral com pedras','O cajado dele virou serpente diante do faraó','Era mais velho que o irmão'],
'Jacó':['Pôs uma pedra como travesseiro','Untou a pedra com azeite','Teve medo de reencontrar o irmão'],
'Esaú':['Era homem do campo','Chegou faminto da caça','Teve muitos descendentes em Edom'],
'Davi':['Matou leão e urso cuidando das ovelhas','Poupou Saul duas vezes','Dançou diante da arca'],
'Salomão':['Construiu também um palácio enorme','Escreveu provérbios e cânticos','O reino se dividiu depois dele'],
'Pedro':['O galo cantou e ele chorou','Jesus lavou os pés dele','Pregou para Cornélio'],
'André':['Trouxe o irmão para conhecer Jesus','Perguntou pelos pães do menino','Era um dos primeiros discípulos'],
'Maria':['Ficou aos pés de Jesus ouvindo','O perfume encheu a casa','Jesus defendeu a escolha dela'],
'Marta':['Correu ao encontro de Jesus','Disse: eu creio que és o Cristo','Serviu na casa em Betânia'],
'Rute':['Dormiu aos pés de Boaz na eira','O nome dela está na genealogia de Jesus','Teve um filho chamado Obede'],
'Noemi':['As mulheres de Belém reconheceram ela','Viu a nora ser abençoada','Cuidou do netinho Obede'],
'Abraão':['Deixou a parentela pela fé','O nome dele foi mudado por Deus','Comprou a caverna de Macpela'],
'Isaque':['Reabriu os poços do pai','Amava o filho caçador','Viveu muito tempo em Berseba'],
'José':['A esposa do patrão mentiu sobre ele','Interpretou os sonhos do faraó','Mandou buscar o pai para o Egito'],
'Benjamim':['O pai o chamava de filho da mão direita','A taça de prata foi parar no saco dele','Saulo era da tribo dele'],
'Elias':['Subiu ao céu num carro de fogo','A viúva de Sarepta o alimentou','Orou sete vezes pela chuva'],
'Eliseu':['Pediu porção dobrada do espírito','Cegou o exército sírio com oração','Os ossos dele ressuscitaram um homem'],
'Daniel':['Os amigos dele não se curvaram à estátua','Teve visões do futuro','Era muito amado por Deus'],
'Jonas':['Os marinheiros jogaram ele no mar','A cidade inteira jejuou','Deus fez crescer uma planta para ele'],
'Ester':['Foi escolhida entre muitas moças','Fez dois banquetes para o rei','O povo foi salvo por causa dela'],
'Mardoqueu':['Não se curvava diante de Hamã','Escreveu cartas para os judeus','Virou o segundo do reino'],
'Adão':['Deu nome a todos os animais','Viveu 930 anos','Foi expulso do jardim'],
'Eva':['O nome dela significa vida','Teve Sete depois de Abel','Ouviu a promessa da descendência'],
'Noé':['Era justo na geração dele','Viveu 950 anos','Plantou uma vinha depois do dilúvio'],
'Sem':['Abençoado seja o Deus dele, disse o pai','Viveu muitos anos depois do dilúvio','Dele veio a linhagem de Abraão'],
'Samuel':['Ungiu Davi ainda menino','Os filhos dele não andaram no caminho','O povo ouvia a palavra dele'],
'Saul':['Escondeu-se entre as bagagens','Poupou o rei Amaleque e foi rejeitado','A lança dele quase acertou Davi'],
'Sansão':['O Espírito vinha sobre ele com força','Amarrou 300 raposas','Morreu derrubando o templo'],
'Dalila':['Amarrou o forte com cordas novas','Teceu os cabelos dele no tear','Os príncipes filisteus procuraram ela'],
'Lázaro':['Jesus disse: nosso amigo dorme','Muitos creram por causa dele','Estava à mesa com Jesus depois'],
'Zaqueu':['Jesus chamou ele pelo nome','Era de Jericó','A salvação entrou na casa dele'],
'Paulo':['Foi picado por uma víbora e nada sofreu','Cantou na prisão à meia-noite','Escreveu cartas às igrejas'],
'Barnabé':['Era chamado filho da consolação','Levou Paulo para Antioquia','Separou-se de Paulo por causa de Marcos'],
'Ana':['O marido dela se chamava Elcana','Entregou o menino ao sacerdote Eli','Orava em silêncio, só os lábios mexiam'],
'Isabel':['O marido era sacerdote','Escondeu-se por cinco meses','Chamou Maria de mãe do meu Senhor'],
'Gideão':['O anjo chamou ele de homem valente','Com 300 venceu um exército','Fez um éfode que virou tropeço'],
'Jefté':['Os anciãos chamaram ele de volta','Negociou antes de lutar','A filha chorou a virgindade nos montes'],
'Débora':['Era profetisa e juíza','Baraque só foi se ela fosse junto','Cantou com Baraque depois da vitória'],
'Jael':['Pegou a estaca da tenda','O general pediu água e ganhou leite','Foi elogiada no cântico'],
'Deus':['É o mesmo ontem, hoje e sempre','Ninguém pode ver a face dele e viver','Ele é espírito'],
'Jesus':['Chorou diante do túmulo do amigo','Lavou os pés dos discípulos','Disse: eu sou o caminho'],
'Anjo':['Um deles rolou a pedra do túmulo','Apareceu em sonho a José','Livrou os apóstolos da prisão'],
'Querubim':['Ezequiel viu quatro rostos neles','Ficavam de frente um para o outro','Guardavam o propiciatório'],
'Serafim':['Isaías disse: ai de mim ao vê-los','A brasa purificou os lábios do profeta','Voam diante do trono'],
'Arcanjo':['Miguel é o nome dele','Lutou contra o príncipe da Pérsia','A voz dele soará na volta de Jesus'],
'Belém':['É chamada casa do pão','Davi nasceu lá','Fica a poucos quilômetros de Jerusalém'],
'Nazaré':['Os conterrâneos quiseram jogar Jesus do monte','Fica na Galileia','José voltou para lá com a família'],
'Jerusalém':['Jesus chorou sobre a cidade','O templo ficava lá','Os apóstolos começaram a pregar lá'],
'Betânia':['Ficava no monte das Oliveiras','Jesus dormia lá nas festas','O perfume foi derramado lá'],
'Rio Jordão':['As águas pararam para o povo passar','Jesus saiu dele e o céu se abriu','Fica entre Galileia e mar Morto'],
'Mar Vermelho':['O vento oriental soprou a noite toda','Miriã cantou com tamborins depois','Era o caminho da fuga do Egito'],
'Arca':['Era betumada por dentro e por fora','Animais entraram de dois em dois','A porta foi fechada por Deus'],
'Tabernáculo':['Tinha cortinas de linho fino','A arca da aliança ficava dentro','A glória encheu ele na inauguração'],
'Templo':['Jesus ensinou nos pátios dele','Os discípulos admiraram as pedras','Foi reconstruído depois do exílio'],
'Sinagoga':['Havia uma em cada cidade','Liam a Lei e os Profetas nela','Jesus curava nela no sábado'],
'Maná':['Derretia com o sol','O povo enjoou dele','Um pote dele ficou guardado na arca'],
'Pão':['Jesus partiu e deu aos discípulos','Os discípulos esqueceram de levar','Era feito de trigo ou cevada'],
'Cordeiro':['O sangue dele marcou as portas no Egito','É digno de abrir o livro','João apontou: eis o de Deus'],
'Ovelha':['O pastor deixa as 99 para buscar uma','Conhece a voz do pastor','Era tosquiada para dar lã'],
'Pomba':['Era oferta dos pobres no templo','Jesus viu o Espírito descer como ela','Voltou para a arca no fim do dia'],
'Corvo':['Levava pão e carne de manhã e à tarde','Deus cuida até dos filhotes dele','Foi o primeiro a sair da arca'],
'Cruz':['Era carregada pelo condenado','Jesus falou dela como sinal do discípulo','Ficava fora da cidade, no Gólgota'],
'Coroa de espinhos':['Fizeram dela zombaria de rei','Junto veio um caniço na mão','Os soldados riam dele'],
'Batismo':['Filipe batizou o eunuco','É sepultura e ressurreição com Cristo','João dizia: arrependei-vos'],
'Santa Ceia':['Fazei isto em memória de mim','O cálice é a nova aliança','Paulo recebeu do Senhor o ensino'],
'Salmo':['O maior capítulo da Bíblia é um deles','Cantavam subindo para Jerusalém','Jesus cantou um depois da ceia'],
'Provérbio':['Fala do preguiçoso e da formiga','A mulher virtuosa está num deles','Ensina a guardar a língua'],
'Funda':['Era arma comum de pastor','A pedra voou certeira','Davi levava cinco pedras'],
'Espada':['A de Golias ficou guardada com o sacerdote','Anjo com ela barrou Balaão','A Palavra é mais afiada que ela'],
'Harpa':['Os levitas tocavam no templo','Davi tocava e Saul se acalmava','No céu os anciãos têm uma'],
'Trombeta':['Sete sacerdotes tocaram em Jericó','Anuncia festa e guerra','Soará na ressurreição'],
'Azeite':['Ungia a cabeça dos convidados','A viúva tinha só um pouco','Era usado nas lamparinas'],
'Vinho':['O melhor foi servido por último em Caná','Paulo mandou Timóteo usar um pouco','Odres novos para o novo'],
'Rede':['Pedro pescou a noite toda sem nada','Veio tão cheia que quase rompia','Era lançada do barco'],
'Barco':['Jesus acalmou a tempestade de um','Os discípulos remavam contra o vento','Paulo naufragou em Malta'],
'Semente':['A de mostarda vira arbusto','Caiu em terra boa e deu fruto','O semeador saiu a semear'],
'Trigo':['O joio cresce junto até a colheita','José encheu os celeiros do Egito','Era moído para fazer farinha'],
'Videira':['Israel foi plantada como uma','Dá cachos de uva','O agricultor poda os galhos'],
'Ramo':['Permanece para dar fruto','É podado para dar mais','Sem permanecer, é lançado fora'],
'Luz':['A cidade no monte não se esconde','Deus separou ela das trevas','A Palavra é lâmpada para os pés'],
'Sal':['Era usado nas ofertas','Conserva e tempera','Não pode perder o sabor'],
'Deserto':['João vestia pele de camelo lá','O povo murmurou por água lá','Jesus foi tentado lá'],
'Monte':['Jesus se transfigurou num alto','O sermão foi pregado num','Elias ouviu a brisa no Horebe'],
'Tábuas da Lei':['As segundas foram lavradas por Moisés','Ficavam na arca da aliança','O dedo de Deus escreveu nelas'],
'Rolo':['Era de pergaminho enrolado','Jesus achou o lugar de Isaías nele','Ezequiel comeu e era doce como mel']
};
// Pistas ambíguas de cada par (mesma ordem de PARES): servem para
// as duas palavras, é com elas que o bot infiltrado disfarça.
var PISTAS_AMBIGUAS=[
['Tem a ver com a saída do Egito','Enfrentou o faraó','É da família que liderou o povo'],
['É filho de Isaque','A bênção do pai foi disputada','É um dos gêmeos'],
['Foi rei de Israel','Tem ligação com o templo','É da casa real de Davi'],
['Era pescador','Seguiu Jesus de perto','É irmão de outro discípulo'],
['Morava em Betânia','Recebia Jesus em casa','É irmã de Lázaro'],
['Voltou para Belém','Passou por perda na família','A história é de fidelidade'],
['Tem a ver com a promessa de Deus','Subiu ao monte do sacrifício','É da família da promessa'],
['É filho de Jacó','A história passa pelo Egito','Os irmãos se reencontraram com choro'],
['Era profeta','Fez milagres pelo poder de Deus','O manto tem a ver com a história'],
['Deus livrou ele de um perigo grande','Era profeta','Obedeceu a Deus num lugar difícil'],
['Viveu no império persa','Hamã era o vilão da história','Ajudou a salvar o povo judeu'],
['Morou no jardim do Éden','Comeu do fruto proibido','É do primeiro casal'],
['Entrou na arca','Viveu o dilúvio','É da família de Noé'],
['Tem a ver com o primeiro rei','A unção faz parte da história','Viveu no tempo dos juízes para os reis'],
['A história envolve os filisteus','O segredo da força foi descoberto','Teve um fim trágico'],
['Jesus mudou a vida dele','A multidão viu o que aconteceu','Era conhecido na cidade dele'],
['Viajava pregando o evangelho','Ajudou a fundar igrejas','Trabalhou junto com outros missionários'],
['O filho dela foi um milagre','Esperou muito tempo por um filho','Deus ouviu a oração dela'],
['Era juiz em Israel','Liderou o povo numa batalha','Deus deu vitória por ele'],
['É uma mulher da Bíblia','A vitória de Israel passou por ela','Um general inimigo caiu na história'],
['É digno de adoração','A Bíblia inteira fala dele','É o Senhor'],
['É um ser celestial','Tem asas','Serve a Deus no céu'],
['É um ser celestial','Está diante de Deus','Aparece em visão do céu'],
['É uma cidade da vida de Jesus','Fica na terra de Israel','Jesus passou por lá'],
['Fica na Judeia, perto da capital','Jesus esteve lá','É lugar da Judeia'],
['Tem água na história','O povo atravessou por milagre','Deus abriu caminho nas águas'],
['Deus mandou construir','Tinha medidas certas','Guardava o povo de Deus'],
['É lugar de culto','Jesus ensinou lá','O povo se reunia para orar'],
['É comida que Deus deu','Sustentou o povo','Aparece em milagre de alimentação'],
['É um animal do rebanho','O pastor cuida dele','Aparece em parábola de Jesus'],
['É uma ave','Noé soltou uma dessas','Aparece na história do dilúvio'],
['Tem a ver com o sofrimento de Jesus','Os soldados estavam envolvidos','É sinal de vergonha que virou vitória'],
['Jesus mandou fazer','É sinal de fé','A igreja pratica até hoje'],
['É livro do Antigo Testamento','Ensina sabedoria','Era lido e cantado pelo povo'],
['É arma de batalha','Aparece na luta contra o gigante','Era usado por guerreiro'],
['É instrumento musical','Era tocado no louvor','Faz barulho bonito'],
['É líquido guardado em vasilha','Aparece em festa e em unção','Era valioso na época'],
['Tem a ver com pesca','Ficava no lago da Galileia','Pescadores usavam todo dia'],
['Vem do campo','Cresce na terra','Tem a ver com colheita'],
['É parte de planta que dá fruto','Precisa permanecer ligado','Jesus usou como exemplo'],
['Jesus disse: vocês são isso no mundo','Faz diferença onde está','É exemplo para os discípulos'],
['É lugar afastado','Deus falou lá','Jesus passou por lá'],
['É escrito antigo','Guardava a Palavra','Era lido diante do povo']
];
// Frases genéricas de jogador (quando o banco acaba): variadas,
// sem repetir na mesma partida.
var PISTAS_GENERICAS=[
'Quem lê a Bíblia conhece essa','Essa é clássica, gente',
'Pensa nas histórias mais famosas','Não vou entregar de bandeja 😄',
'Aparece numa história bem conhecida','É do tempo antigo da Bíblia',
'Isso aí todo mundo já ouviu','Vou falar pouco pra não entregar',
'Tem a ver com o povo de Deus','Essa eu conheço bem',
'Não é difícil, confia','Aparece mais de uma vez na Bíblia',
'É importante na história','Quem vai à igreja já ouviu',
'Pensa com calma que você lembra','É bem conhecido, só não vou falar',
'Tem ligação com fé e obediência','Essa palavra é forte',
'Aparece em história de milagre','Não vou dar moleza não 😅',
'É coisa de Deus, gente','Lembra das aulas da escola dominical',
'Todo cristão já ouviu falar','Vou deixar vocês pensando',
'Isso cai em qualquer quiz bíblico','Minha avó contava essa história',
'É daquelas que a gente não esquece','Pensa no livro certo da Bíblia',
'Não vou facilitar pra ninguém 😄','É história de fé, gente',
'Aparece no culto de vez em quando','Quem presta atenção no sermão sabe',
'Vou guardar o melhor pra depois','É bem mais conhecido do que parece',
'Tem lição pra nossa vida','Essa palavra tem peso',
'Não confunde com outra parecida','É só pensar um pouquinho',
'Deus usou isso de um jeito lindo','Aparece em desenho bíblico também',
'É nome que a gente ouve desde criança','Segredo por enquanto 🤫',
'Vocês vão lembrar na hora','É clássico dos clássicos'
];
var BOTS=[
 {nome:'Maria',emoji:'🌸'},{nome:'João',emoji:'🐟'},
 {nome:'Ana',emoji:'🕊️'},{nome:'Lucas',emoji:'📜'},
 {nome:'Sara',emoji:'⭐'},{nome:'Tiago',emoji:'⚓'},
 {nome:'Lídia',emoji:'🧵'},{nome:'Elias',emoji:'🔥'}
];
var TEMPO_SORTEIO=3, TEMPO_PALAVRA=12, TEMPO_DESCRICAO=20,
    TEMPO_CHAMADA=3, TEMPO_VOTACAO=10, TEMPO_COMPUTANDO=5,
    TEMPO_RESULTADO=6;
var SLOGAN='Descubra quem está escondendo a verdade — com Jesus, '+
 'a Verdade liberta. ✝️';
// Salas públicas fixas da tela inicial: entrar direto, sem código.
// O código interno só nomeia o canal; na tela aparece o nome.
var SALAS_PADRAO=[
 {codigo:'PADRAO1',nome:'Sala Belém',emoji:'⭐'},
 {codigo:'PADRAO2',nome:'Sala Nazaré',emoji:'🏠'},
 {codigo:'PADRAO3',nome:'Sala Jerusalém',emoji:'🕊️'},
 {codigo:'PADRAO4',nome:'Sala Betânia',emoji:'🌿'}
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
function infiltradosPara(total){ return total>=8?2:1; }

var CSS_JI=[
'.ji-tela{position:fixed;inset:0;z-index:999;overflow:hidden;overscroll-behavior:none;touch-action:manipulation;display:flex;flex-direction:column;font-family:Poppins,Noto Color Emoji,Segoe UI Emoji,Apple Color Emoji,Arial,sans-serif;background:linear-gradient(180deg,#7ec3f2 0%,#4a9fe0 45%,#2b6cb0 100%);color:#fff}',
'.ji-tela button,.ji-tela input,.ji-tela textarea{font-family:inherit;font-weight:600}',
'.ji-topo{display:flex;align-items:center;gap:8px;padding:10px 12px;flex:none}',
'.ji-topo h2{margin:0;font-size:17px;flex:1;text-shadow:0 2px 6px rgba(0,40,80,.45);min-width:0}',
'.ji-btn-redondo{width:46px;height:46px;flex:none;border-radius:50%;border:2px solid rgba(255,255,255,.7);background:rgba(255,255,255,.9);color:#123a5c;font-size:17px;cursor:pointer;line-height:1}',
'.ji-btn-redondo.ji-mic-ligado{background:#2e8a4f;color:#fff;border-color:#bff0cf}',
'.ji-btn-redondo.ji-falando{box-shadow:0 0 0 4px rgba(46,204,113,.85)}',
'.ji-corpo{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;padding:4px 12px 16px;box-sizing:border-box;-webkit-overflow-scrolling:touch}',
'.ji-cartao{background:rgba(255,255,255,.96);color:#173a5e;border-radius:18px;padding:16px;max-width:620px;margin:8px auto;box-shadow:0 10px 26px rgba(0,40,80,.35);box-sizing:border-box;overflow-wrap:break-word}',
'.ji-cartao h3{margin:2px 0 8px;font-size:19px;color:#123a5c}',
'.ji-tag{letter-spacing:2px;font-size:11.5px;font-weight:800;color:#b7791f;margin:0}',
'.ji-texto{font-size:14.5px;line-height:1.55}',
'.ji-objetivo{font-size:13.5px;color:#1a73c9;font-weight:bold;line-height:1.5}',
'.ji-palavra{font-size:clamp(26px,8vw,36px);font-weight:800;color:#1a5fb4;text-align:center;margin:10px 0 2px;line-height:1.15}',
'.ji-papel{text-align:center;font-weight:800;font-size:14px;margin:2px 0 8px}',
'.ji-papel.cidadao{color:#2e8a4f}.ji-papel.infiltrado{color:#c92b3a}',
'.ji-tempo{display:inline-flex;align-items:center;justify-content:center;width:52px;height:52px;border-radius:50%;border:4px solid #57b6f2;background:#eaf6ff;color:#1a5fb4;font-weight:800;font-size:15px;flex:none}',
'.ji-linha-palavra{display:flex;align-items:center;gap:12px}',
'.ji-linha-palavra .ji-cresce{flex:1;min-width:0}',
'.ji-jogadores{display:grid;grid-template-columns:repeat(4,1fr);gap:10px 6px;max-width:620px;margin:12px auto}',
'.ji-jogador{position:relative;text-align:center;min-width:0}',
'.ji-avatar{position:relative;width:58px;height:58px;margin:0 auto;border-radius:50%;background:linear-gradient(160deg,#fff,#dceeff);border:3px solid rgba(255,255,255,.9);display:flex;align-items:center;justify-content:center;font-size:25px;box-shadow:0 5px 12px rgba(0,40,80,.35)}',
'.ji-jogador.vez .ji-avatar{border-color:#ffd94d;box-shadow:0 0 0 4px rgba(255,217,77,.75),0 5px 12px rgba(0,40,80,.35)}',
'.ji-jogador.falando .ji-avatar{box-shadow:0 0 0 4px rgba(46,204,113,.9)}',
'.ji-jogador.fora{opacity:.45;filter:grayscale(.8)}',
'.ji-num{position:absolute;top:-5px;left:-5px;background:#2b6cb0;color:#fff;border:2px solid #fff;border-radius:50%;width:22px;height:22px;font-size:12px;font-weight:800;display:flex;align-items:center;justify-content:center}',
'.ji-nome{font-size:12px;font-weight:700;margin-top:4px;text-shadow:0 1px 4px rgba(0,40,80,.6);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.ji-selo{font-size:11px;font-weight:800;border-radius:999px;padding:1px 8px;display:inline-block;margin-top:2px}',
'.ji-selo.cidadao{background:#2e8a4f;color:#fff}.ji-selo.infiltrado{background:#c92b3a;color:#fff}',
'.ji-chat{max-width:620px;margin:8px auto;display:flex;flex-direction:column;gap:7px}',
'.ji-msg{background:rgba(10,35,60,.72);border-radius:14px;padding:9px 13px;font-size:13.5px;line-height:1.45;overflow-wrap:break-word}',
'.ji-msg b{color:#ffd94d}',
'.ji-msg.juiz{background:rgba(255,248,230,.96);color:#4a3319}.ji-msg.juiz b{color:#b7791f}',
'.ji-entrada{display:flex;gap:8px;max-width:620px;margin:8px auto}',
'.ji-entrada input{flex:1;min-width:0;border:0;border-radius:999px;padding:13px 16px;font-size:16px}',
'.ji-linha-botoes{display:flex;gap:10px;flex-wrap:wrap;margin-top:14px}',
'.ji-linha-botoes button{flex:1;min-width:min(140px,100%);border:0;border-radius:12px;padding:15px 16px;font-size:15px;font-weight:bold;cursor:pointer;color:#fff;overflow-wrap:break-word;white-space:normal}',
'.ji-azul{background:#1a73c9}.ji-vermelho{background:#c92b3a}.ji-amarelo{background:#e8b93d;color:#3a2c00!important}.ji-preto{background:#111}.ji-verde{background:#2e8a4f}.ji-cinza{background:#5b6b7c}',
'.ji-linha-botoes button:disabled{opacity:.55;cursor:default}',
'.ji-chips{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}',
'.ji-chip{border:2px solid #b9d6f2;background:#eaf6ff;color:#123a5c;border-radius:999px;padding:9px 16px;font-size:14px;cursor:pointer}',
'.ji-chip.ativo{background:#1a73c9;color:#fff;border-color:#1a73c9}',
'.ji-codigo{font-size:32px;font-weight:800;letter-spacing:6px;text-align:center;color:#1a5fb4;background:#eaf6ff;border:2px dashed #57b6f2;border-radius:16px;padding:12px;margin:10px 0}',
'.ji-entrada-codigo{width:100%;box-sizing:border-box;text-align:center;font-size:20px;letter-spacing:5px;text-transform:uppercase;border:2px solid #b9d6f2;border-radius:14px;padding:13px}',
'.ji-slogan{font-size:15.5px;line-height:1.5;font-weight:700;color:#123a5c}',
'.ji-pesquisar-painel{margin-top:4px}',
'.ji-linha-botoes button.ji-jogar-grande{padding:18px 16px;font-size:19px;border-radius:14px}',
'.ji-tela:has(.ji-sala-padrao-wrap) .ji-topo{display:none}',
'.ji-sala-padrao-wrap{max-width:620px;width:100%;margin:0 auto;box-sizing:border-box}',
'.ji-sala-topo{display:flex;align-items:center;gap:10px;padding:8px 2px 2px}',
'.ji-sala-btn{width:46px;height:46px;flex:none;border-radius:50%;border:0;background:rgba(255,255,255,.96);color:#173a5e;font-size:22px;font-weight:900;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.25);line-height:1}',
'.ji-sala-titulo{flex:1;min-width:0;text-align:center;line-height:1.2}',
'.ji-sala-titulo b{display:block;font-size:21px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.ji-sala-slogan{display:block;font-size:12px;font-weight:700;opacity:.92;margin-top:2px}',
'.ji-sala-pill{display:flex;justify-content:center;margin:8px auto 2px}',
'.ji-sala-pill span{background:rgba(255,255,255,.92);color:#173a5e;border-radius:999px;padding:7px 16px;font-size:13.5px;font-weight:800;box-shadow:0 3px 10px rgba(0,0,0,.2);max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.ji-tela .ji-corpo .ji-mesa-redonda{position:relative;width:min(94vw,440px);aspect-ratio:1;margin:14px auto 8px;border-radius:50%;background:radial-gradient(circle at 50% 42%,#2b6cb0 0,#173a5e 72%);border:6px solid #d4af37;box-shadow:inset 0 0 0 3px rgba(255,255,255,.35),inset 0 18px 34px rgba(0,0,0,.35),0 12px 28px rgba(0,0,0,.35);display:block}',
'.ji-mesa-redonda .ji-coluna-assentos{display:contents}',
'.ji-tela .ji-corpo .ji-mesa-redonda .ji-centro-mesa{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:36%;aspect-ratio:1;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(246,196,83,.65);display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:46px;line-height:1.1;color:#fff;min-width:0;padding:0}',
'.ji-mesa-redonda .ji-centro-mesa span{font-size:11px;font-weight:900;letter-spacing:3px;color:#ffd54f}',
'.ji-tela .ji-corpo .ji-mesa-redonda .ji-assento{position:absolute;transform:translate(-50%,-50%);width:82px;background:transparent;border:0;color:#fff;padding:2px;text-align:center;cursor:pointer;box-shadow:none}',
'.ji-mesa-redonda .ji-assento:disabled{opacity:1;cursor:default}',
'.ji-mesa-redonda .ji-avatar{width:58px;height:58px;font-size:28px;border:3px solid #fff;box-shadow:0 5px 14px rgba(0,0,0,.35)}',
'.ji-mesa-redonda .ji-assento.vazio .ji-avatar{background:rgba(255,255,255,.16);border:2px dashed rgba(255,255,255,.85);color:#fff;font-size:30px;font-weight:900;box-shadow:none}',
'.ji-mesa-redonda .ji-assento.meu .ji-avatar{border-color:#f6c453;box-shadow:0 0 0 3px rgba(246,196,83,.8)}',
'.ji-mesa-redonda .ji-nome{color:#fff;font-size:12.5px;font-weight:800;text-shadow:0 1px 5px rgba(0,0,0,.65);max-width:82px;margin:3px auto 0}',
'.ji-assento-status{display:inline-block;margin-top:2px;border-radius:999px;padding:2px 10px;font-size:11px;font-weight:900;background:rgba(255,255,255,.88);color:#173a5e}',
'.ji-assento-status.pronto{background:#22b573;color:#fff}',
'.ji-assento-status.fechado{background:rgba(0,0,0,.45);color:#fff}',
'.ji-sala-acoes{max-width:620px;margin:8px auto;width:100%;box-sizing:border-box}',
'.ji-sala-dupla{display:flex;gap:10px}',
'.ji-sala-dupla button{flex:1;min-width:0;border:0;border-radius:14px;padding:15px 10px;background:rgba(255,255,255,.96);color:#173a5e;font-size:15px;font-weight:900;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.22);overflow-wrap:break-word}',
'.ji-sala-dupla button.ativo{background:#d9f2e3;box-shadow:inset 0 0 0 2px #22b573}',
'.ji-sala-dupla button:disabled{opacity:.65;cursor:default}',
'.ji-iniciar-grande{display:block;width:100%;border:0;border-radius:16px;padding:19px 14px;margin-top:12px;background:linear-gradient(180deg,#ffd54f,#f2a81d);color:#5c3405;font-size:20px;font-weight:900;cursor:pointer;box-shadow:0 8px 20px rgba(0,0,0,.3)}',
'.ji-iniciar-grande:disabled{opacity:.65;cursor:default}',
'.ji-chat-sala{background:rgba(255,255,255,.97);color:#173a5e;border-radius:18px;padding:13px 14px;margin-top:12px;box-shadow:0 8px 20px rgba(0,0,0,.28);box-sizing:border-box}',
'.ji-chat-sala h4{margin:0 0 8px;font-size:15px;color:#173a5e}',
'.ji-chat-sala-msgs{display:flex;flex-direction:column;gap:6px;max-height:132px;overflow:auto;-webkit-overflow-scrolling:touch}',
'.ji-chat-sala-msg{background:#eef4fb;border-radius:12px;padding:7px 11px;font-size:13.5px;line-height:1.4;overflow-wrap:break-word;align-self:flex-start;max-width:92%}',
'.ji-chat-sala-msg.minha{background:#fff3cf;align-self:flex-end}',
'.ji-chat-sala-msg b{color:#2b6cb0}',
'.ji-chat-sala-vazio{font-size:13px;font-weight:700;color:#5b6b7f;text-align:center;padding:4px}',
'.ji-chat-sala-barra{display:flex;gap:8px;align-items:center;margin-top:10px}',
'.ji-chat-sala-barra input{flex:1;min-width:0;box-sizing:border-box;border:1px solid #cfd9e6;border-radius:999px;padding:12px 15px;font-size:16px;outline:0}',
'.ji-chat-sala-enviar{width:46px;height:46px;flex:none;border:0;border-radius:50%;background:#2b6cb0;color:#fff;font-size:17px;font-weight:900;cursor:pointer}',
'.ji-chat-sala-mic{width:46px;height:46px;flex:none;border:1px solid #cfd9e6;border-radius:50%;background:#fff;font-size:19px;cursor:pointer;line-height:1}',
'.ji-chat-sala-aviso{font-size:12.5px;font-weight:800;color:#c92b3a;margin-top:7px}',
'.ji-sala-info{text-align:center;font-size:13px;font-weight:800;margin:8px 4px 0;text-shadow:0 1px 5px rgba(0,0,0,.45)}',
'.ji-sala-codigo{font-size:30px;font-weight:900;letter-spacing:6px;text-align:center;background:rgba(255,255,255,.94);color:#173a5e;border:2px dashed #d4af37;border-radius:16px;padding:10px;margin:10px auto 0;max-width:320px}',
'.ji-sala-tamanho{display:flex;gap:7px;flex-wrap:wrap;justify-content:center;margin-top:10px}',
'.ji-sala-sair{display:block;margin:12px auto 2px;border:0;background:none;color:#fff;font-size:14px;font-weight:800;text-decoration:underline;cursor:pointer;padding:8px}',
'.ji-mesa-redonda .ji-assento[data-assento="1"]{left:14%;top:14%}',
'.ji-mesa-redonda .ji-assento[data-assento="2"]{left:13%;top:38%}',
'.ji-mesa-redonda .ji-assento[data-assento="3"]{left:13%;top:62%}',
'.ji-mesa-redonda .ji-assento[data-assento="4"]{left:14%;top:86%}',
'.ji-mesa-redonda .ji-assento[data-assento="5"]{left:86%;top:14%}',
'.ji-mesa-redonda .ji-assento[data-assento="6"]{left:87%;top:38%}',
'.ji-mesa-redonda .ji-assento[data-assento="7"]{left:87%;top:62%}',
'.ji-mesa-redonda .ji-assento[data-assento="8"]{left:86%;top:86%}',
'.ji-grade-jogadores{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;max-width:620px;width:100%;margin:8px auto;box-sizing:border-box}',
'.ji-grade-jogadores .ji-jogador{display:flex;flex-direction:column;align-items:center;gap:2px;min-width:0}',
'.ji-grade-jogadores .ji-avatar{width:56px;height:56px;font-size:27px}',
'.ji-grade-jogadores .ji-jogador.vez .ji-avatar{border-color:#f6c453;box-shadow:0 0 0 3px rgba(246,196,83,.85)}',
'.ji-grade-jogadores .ji-nome{max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.ji-cartao-palavra{max-width:620px;width:100%;margin:6px auto;box-sizing:border-box}',
'.ji-cartao-palavra .ji-palavra{font-size:34px;font-weight:900;line-height:1.15}',
'.ji-cartao-palavra .ji-tempo{font-size:22px;font-weight:900}',
'.ji-partida-padrao{display:flex;gap:10px;max-width:620px;width:100%;margin:8px auto 2px;box-sizing:border-box}',
'.ji-partida-padrao button{flex:1;border:0;border-radius:14px;padding:16px 10px;font-size:17px;font-weight:900;cursor:pointer;color:#fff;box-shadow:0 6px 16px rgba(0,0,0,.28)}',
'.ji-falar-grande{background:linear-gradient(180deg,#2e9e5b,#1d7a43)}',
'.ji-votar-grande{background:linear-gradient(180deg,#f2a81d,#d97b2b);color:#5c3405}',
'.ji-partida-padrao button:disabled{opacity:.55;cursor:default}',
'.ji-salas-padrao{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0 4px}',
'.ji-sala-padrao{border:2px solid #b9d6f2;background:linear-gradient(160deg,#ffffff,#eaf6ff);color:#123a5c;border-radius:16px;padding:14px 10px;cursor:pointer;text-align:center;box-shadow:0 5px 12px rgba(0,40,80,.18);overflow-wrap:break-word}',
'.ji-sala-padrao:active{transform:scale(.98)}',
'.ji-sala-emoji{display:block;font-size:28px;line-height:1.15}',
'.ji-sala-nome{display:block;font-size:15px;font-weight:800;margin-top:4px}',
'.ji-sala-dentro{display:block;font-size:12.5px;font-weight:700;color:#1a73c9;margin-top:3px}',
'.ji-sala-entrar{display:inline-block;margin-top:8px;background:#2e8a4f;color:#fff;border-radius:999px;padding:6px 16px;font-size:14px;font-weight:800}',
'.ji-salas-abertas{display:flex;flex-direction:column;gap:9px;margin-top:10px}',
'.ji-sala-aberta{display:flex;align-items:center;gap:10px;width:100%;box-sizing:border-box;border:2px solid #b9d6f2;background:#eaf6ff;color:#123a5c;border-radius:14px;padding:12px;cursor:pointer;text-align:left;overflow-wrap:break-word}',
'.ji-sala-aberta .ji-cresce{flex:1;min-width:0}',
'.ji-sala-aberta b{display:block;font-size:14.5px}',
'.ji-sala-aberta span{font-size:12.5px;font-weight:700;color:#1a73c9}',
'.ji-sala-aberta .ji-sala-entrar{margin-top:0;flex:none}',
'.ji-votos{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-top:10px}',
'.ji-voto{border:2px solid #b9d6f2;background:#eaf6ff;color:#123a5c;border-radius:14px;padding:13px 10px;font-size:14.5px;cursor:pointer;overflow-wrap:break-word}',
'.ji-voto.escolhido{background:#c92b3a;border-color:#c92b3a;color:#fff}',
'.ji-voto:disabled{opacity:.55;cursor:default}',
'.ji-final-titulo{text-align:center;font-size:clamp(20px,6vw,28px);font-weight:800;margin:10px 0;text-shadow:0 3px 10px rgba(0,40,80,.55)}',
'.ji-revelados{display:grid;grid-template-columns:1fr 1fr;gap:10px;max-width:620px;margin:10px auto}',
'.ji-revelado{border-radius:16px;padding:12px;color:#fff;box-shadow:0 8px 18px rgba(0,40,80,.35);overflow-wrap:break-word}',
'.ji-revelado.cidadao{background:linear-gradient(140deg,#2b6cb0,#1a4a7a)}',
'.ji-revelado.infiltrado{background:linear-gradient(140deg,#d64550,#8f1d2c)}',
'.ji-revelado .ji-avatar{width:46px;height:46px;font-size:25px;margin:0}',
'.ji-tela.inimigo-venceu{background:linear-gradient(180deg,#5c0a12 0%,#a3121f 48%,#3d050a 100%)}',
'.ji-tela.cidadaos-venceram{background:linear-gradient(180deg,#8fd0ff 0%,#3f9be0 48%,#1a5fb4 100%)}',
'.ji-jesus-ovelhas{text-align:center;margin:12px auto 4px;max-width:620px;padding:16px 12px 10px;border-radius:20px;background:linear-gradient(180deg,rgba(255,255,255,.92),rgba(220,238,255,.88));color:#123a5c;box-shadow:0 10px 26px rgba(0,40,80,.35)}',
'.ji-jesus-cena{font-size:42px;line-height:1.2}',
'.ji-ovelha{display:inline-block;animation:ji-pula 1s ease-in-out infinite alternate}',
'.ji-ovelha:nth-child(3){animation-delay:.3s}.ji-ovelha:nth-child(4){animation-delay:.6s}',
'@keyframes ji-pula{from{transform:translateY(0)}to{transform:translateY(-8px)}}',
'.ji-cidadaos-rodada{display:flex;justify-content:center;gap:14px;flex-wrap:wrap;margin-top:10px}',
'.ji-cidadao-perfil{text-align:center;min-width:76px}',
'.ji-cidadao-perfil .ji-avatar{width:56px;height:56px;font-size:25px;border-color:#ffd94d}',
'.ji-cidadao-nome{font-weight:800;font-size:12.5px;margin-top:5px;color:#123a5c;overflow-wrap:break-word}',
'.ji-tronos{display:flex;justify-content:center;gap:18px;flex-wrap:wrap;margin:14px auto 6px;max-width:620px}',
'.ji-trono{position:relative;text-align:center;padding:26px 18px 14px;min-width:132px;border-radius:18px 18px 10px 10px;background:linear-gradient(180deg,#7a1020,#2b0208);border:3px solid #ffb347;box-shadow:0 0 26px rgba(255,90,0,.75),inset 0 0 24px rgba(255,60,0,.45)}',
'.ji-trono .ji-avatar{width:64px;height:64px;font-size:25px;margin:0 auto;border-color:#ffd94d;background:radial-gradient(circle,#fff3d6,#ffb347)}',
'.ji-trono-nome{font-weight:800;font-size:14px;margin-top:7px;text-shadow:0 2px 6px #000;overflow-wrap:break-word}',
'.ji-trono-base{font-size:24px;line-height:1.1;margin-top:2px}',
'.ji-chamas{position:absolute;left:0;right:0;top:-16px;font-size:26px;letter-spacing:4px;animation:ji-fogo .55s ease-in-out infinite alternate}',
'.ji-chamas.baixo{top:auto;bottom:-13px;animation-delay:.25s}',
'@keyframes ji-fogo{from{transform:scaleY(.86) translateY(2px)}to{transform:scaleY(1.14) translateY(-3px)}}',
'.ji-aviso-voz{position:absolute;left:50%;transform:translateX(-50%);bottom:14px;z-index:9;width:max-content;max-width:92vw;box-sizing:border-box;background:rgba(10,35,60,.94);color:#fff;border-radius:999px;padding:9px 16px;font-size:13.5px;font-weight:700;text-align:center;box-shadow:0 8px 22px rgba(0,0,0,.4)}',
'.ji-painel{position:absolute;inset:0;z-index:8;display:flex;align-items:center;justify-content:center;background:rgba(5,25,45,.55);padding:16px;box-sizing:border-box}',
'.ji-caixa{background:rgba(13,32,54,.97);color:#eef4fb;border:1px solid rgba(255,255,255,.25);border-radius:18px;padding:20px 22px;max-width:620px;width:100%;max-height:94dvh;overflow:auto;overflow-wrap:break-word;box-shadow:0 18px 50px rgba(0,0,0,.5);box-sizing:border-box}',
'.ji-caixa h3{margin:4px 0 8px;font-size:20px;color:#fff}',
'.ji-caixa .ji-tag{color:#ffd94d}',
'.ji-caixa textarea{width:100%;box-sizing:border-box;border-radius:10px;padding:10px;font-size:16px}',
'.ji-slogan-topo{max-width:620px;margin:2px auto 8px;text-align:center;font-weight:700;font-size:13.5px;line-height:1.45;text-shadow:0 2px 6px rgba(0,40,80,.55)}',
'.ji-mesa{display:grid;grid-template-columns:1fr auto 1fr;gap:8px;align-items:center;max-width:620px;margin:12px auto}',
'.ji-coluna-assentos{display:flex;flex-direction:column;gap:10px}',
'.ji-centro-mesa{text-align:center;font-size:30px;line-height:1.25;padding:14px 6px;border-radius:50%;background:rgba(255,255,255,.22);border:2px dashed rgba(255,255,255,.65);min-width:74px}',
'.ji-centro-mesa span{display:block;font-size:11px;font-weight:800;letter-spacing:1px}',
'.ji-assento{border:0;background:transparent;color:#fff;cursor:pointer;padding:2px;font-family:inherit}',
'.ji-assento:disabled{cursor:default;opacity:.92}',
'.ji-assento.vazio .ji-avatar{background:rgba(255,255,255,.28);border-style:dashed;font-size:25px}',
'.ji-assento.meu .ji-avatar{border-color:#2ecc71;box-shadow:0 0 0 4px rgba(46,204,113,.8)}',
'.ji-assento .ji-nome{font-size:12px}',
'.ji-cena-juiz{text-align:center;padding:18px 12px;border-radius:20px;background:linear-gradient(180deg,rgba(255,248,230,.97),rgba(255,236,190,.94));color:#4a3319;box-shadow:0 10px 26px rgba(0,40,80,.35);margin:10px 0}',
'.ji-cena-juiz .ji-figura{font-size:52px;line-height:1.15;display:block}',
'.ji-cena-juiz .ji-fala{font-size:clamp(19px,5.5vw,26px);font-weight:800;margin-top:6px}',
'.ji-cena-juiz.vermelha{background:linear-gradient(180deg,#5c0a12,#a3121f);color:#fff}',
'.ji-luz-trono{display:block;font-size:34px;animation:ji-luz 1s ease-in-out infinite alternate}',
'@keyframes ji-luz{from{opacity:.45;transform:scale(.92)}to{opacity:1;transform:scale(1.12)}}',
'.ji-sorteando{font-size:44px;text-align:center;animation:ji-gira 1.1s ease-in-out infinite alternate}',
'@keyframes ji-gira{from{transform:rotate(-7deg) scale(.94)}to{transform:rotate(7deg) scale(1.06)}}',
'.ji-dancando{display:inline-block;animation:ji-danca .45s ease-in-out infinite alternate}',
'@keyframes ji-danca{from{transform:rotate(-10deg) translateY(0)}to{transform:rotate(10deg) translateY(-10px)}}',
'.ji-barra-pular{position:sticky;bottom:0;max-width:620px;margin:10px auto 0;padding:8px 0 2px}',
'.ji-barra-pular button{width:100%;border:0;border-radius:14px;padding:16px;font-size:15.5px;font-weight:800;color:#fff;background:#5b6b7c;cursor:pointer;box-shadow:0 8px 20px rgba(0,40,80,.4)}',
'.ji-poder-secreto{text-align:center;font-weight:800;font-size:14px;margin:2px 0 8px;color:#7c4a03;background:#fff3d6;border:2px dashed #e8b93d;border-radius:999px;padding:6px 12px}',
'.ji-palavra-revelada{max-width:620px;margin:8px auto;text-align:center;font-weight:800;font-size:15.5px;color:#fff;background:linear-gradient(135deg,#d64550,#8f1d2c);border:2px solid #ffd94d;border-radius:14px;padding:11px 14px;box-shadow:0 8px 20px rgba(0,40,80,.4);overflow-wrap:break-word}',
'.ji-poder-caixa{max-width:620px;margin:10px auto;background:rgba(255,248,230,.97);color:#4a3319;border:2px dashed #e8b93d;border-radius:16px;padding:14px;box-shadow:0 8px 20px rgba(0,40,80,.3);box-sizing:border-box}',
'.ji-poder-caixa h4{margin:0 0 6px;font-size:15.5px}',
'.ji-poder-caixa p{margin:0 0 8px;font-size:13.5px;line-height:1.5}',
'.ji-voto.protegido-escolhido{background:#2e8a4f;border-color:#2e8a4f;color:#fff}',
'.ji-sacrificio{width:100%;border:0;border-radius:14px;padding:15px;font-size:15px;font-weight:800;color:#fff;background:linear-gradient(135deg,#d64550,#8f1d2c);cursor:pointer;box-shadow:0 8px 20px rgba(0,40,80,.35)}',
'.ji-sacrificio.armado{background:linear-gradient(135deg,#8f1d2c,#5c0a12);outline:3px solid #ffd94d}',
'.ji-sacrificio:disabled{opacity:.55;cursor:default}',
'.ji-avaliacao-lista{display:flex;flex-direction:column;gap:9px;margin-top:10px}',
'.ji-avaliacao-linha{display:flex;align-items:center;gap:10px;background:#eaf6ff;border:2px solid #b9d6f2;border-radius:14px;padding:10px;box-sizing:border-box}',
'.ji-avaliacao-linha .ji-avatar{width:46px;height:46px;font-size:25px;margin:0;flex:none}',
'.ji-avaliacao-info{flex:1;min-width:0;overflow-wrap:break-word}',
'.ji-avaliacao-nome{font-weight:800;color:#123a5c}',
'.ji-avaliacao-sub{font-size:12.5px;font-weight:700;color:#1a73c9}',
'.ji-avaliacao-botoes{display:flex;gap:7px;flex:none}',
'.ji-avaliacao-botoes button{border:0;border-radius:999px;padding:11px 13px;font-size:13px;font-weight:800;cursor:pointer;color:#fff}',
'.ji-like{background:#2e8a4f}.ji-denunciar{background:#c92b3a}',
'.ji-avaliacao-botoes button:disabled{opacity:.5;cursor:default}',
'.ji-avaliacao-botoes button.escolhido{outline:3px solid #ffd94d;opacity:1}',
'.ji-bloqueio-tempo{font-size:clamp(34px,11vw,54px);font-weight:800;text-align:center;color:#c92b3a;margin:12px 0;font-variant-numeric:tabular-nums}',
'.ji-motivo-chips{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}',
'.ji-motivo-chips button{border:2px solid rgba(255,255,255,.45);background:rgba(255,255,255,.14);color:#fff;border-radius:999px;padding:8px 13px;font-size:14px;cursor:pointer}',
'@media (max-width:380px){.ji-avatar{width:50px;height:50px;font-size:25px}.ji-jogadores{gap:8px 4px}.ji-avaliacao-linha{align-items:flex-start}.ji-avaliacao-botoes{flex-direction:column}}',
// Revisao de tamanhos v1.66: voto na foto + fases cabendo no celular,
'.ji-avatar.ji-votavel{cursor:pointer;padding:0;font-family:inherit;animation:ji-votavel-pulsa 1.2s ease-in-out infinite alternate}',
'.ji-avatar.ji-votavel:active{transform:scale(.94)}',
'@keyframes ji-votavel-pulsa{from{box-shadow:0 0 0 3px rgba(255,217,77,.55),0 5px 12px rgba(0,40,80,.35)}to{box-shadow:0 0 0 6px rgba(255,217,77,.95),0 5px 12px rgba(0,40,80,.35)}}',
'.ji-avatar.ji-meu-voto{border-color:#c92b3a;box-shadow:0 0 0 4px rgba(201,43,58,.85),0 5px 12px rgba(0,40,80,.35)}',
'.ji-votos-recebidos{position:absolute;left:50%;bottom:-9px;transform:translateX(-50%);display:flex;gap:3px;z-index:2}',
'.ji-voto-selo{background:#c92b3a;color:#fff;border:2px solid #fff;border-radius:50%;width:19px;height:19px;font-size:11px;font-weight:800;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 6px rgba(0,40,80,.45)}',
'.ji-voto-selo.meu{background:#ffd94d;color:#7a1020;border-color:#c92b3a}',
'.ji-topo{padding:8px 12px}.ji-btn-redondo{width:42px;height:42px}',
'.ji-cartao{padding:13px}.ji-msg{padding:7px 11px}.ji-linha-botoes button{padding:13px 14px}.ji-chip{padding:8px 14px}.ji-caixa{padding:16px 18px}.ji-voto{padding:11px 8px}.ji-avaliacao-linha{padding:8px}.ji-sala-padrao{padding:12px 8px}',
'.ji-fase-palavra .ji-slogan-topo,.ji-fase-votacao .ji-slogan-topo,.ji-fase-descricao .ji-slogan-topo{display:none}',
'.ji-fase-palavra .ji-cartao,.ji-fase-votacao .ji-cartao,.ji-fase-descricao .ji-cartao{padding:10px 12px;margin:4px auto}',
'.ji-fase-palavra .ji-palavra,.ji-fase-votacao .ji-palavra,.ji-fase-descricao .ji-palavra{font-size:clamp(23px,6.8vw,30px);margin:4px 0 0}',
'.ji-fase-palavra .ji-papel,.ji-fase-votacao .ji-papel,.ji-fase-descricao .ji-papel{font-size:13.5px;margin:0 0 4px}',
'.ji-fase-palavra .ji-tempo,.ji-fase-votacao .ji-tempo,.ji-fase-descricao .ji-tempo{width:42px;height:42px;border-width:3px;font-size:14px}',
'.ji-fase-palavra .ji-texto,.ji-fase-votacao .ji-texto,.ji-fase-descricao .ji-texto{font-size:14px;line-height:1.45}',
'.ji-fase-palavra .ji-objetivo,.ji-fase-votacao .ji-objetivo,.ji-fase-descricao .ji-objetivo{font-size:13px;margin:6px 0 0}',
'.ji-fase-palavra .ji-linha-botoes,.ji-fase-votacao .ji-linha-botoes{margin-top:9px}',
'.ji-fase-palavra .ji-mesa,.ji-fase-votacao .ji-mesa,.ji-fase-descricao .ji-mesa,.ji-fase-chamada .ji-mesa,.ji-fase-computando .ji-mesa,.ji-fase-resultado .ji-mesa,.ji-fase-sorteio .ji-mesa{grid-template-columns:repeat(4,1fr);gap:8px 4px;margin:8px auto 4px}',
'.ji-fase-palavra .ji-coluna-assentos,.ji-fase-votacao .ji-coluna-assentos,.ji-fase-descricao .ji-coluna-assentos,.ji-fase-chamada .ji-coluna-assentos,.ji-fase-computando .ji-coluna-assentos,.ji-fase-resultado .ji-coluna-assentos,.ji-fase-sorteio .ji-coluna-assentos{display:contents}',
'.ji-fase-palavra .ji-centro-mesa,.ji-fase-votacao .ji-centro-mesa,.ji-fase-descricao .ji-centro-mesa,.ji-fase-chamada .ji-centro-mesa,.ji-fase-computando .ji-centro-mesa,.ji-fase-resultado .ji-centro-mesa,.ji-fase-sorteio .ji-centro-mesa{display:none}',
'.ji-fase-palavra .ji-avatar,.ji-fase-votacao .ji-avatar,.ji-fase-descricao .ji-avatar,.ji-fase-chamada .ji-avatar,.ji-fase-computando .ji-avatar,.ji-fase-resultado .ji-avatar,.ji-fase-sorteio .ji-avatar{width:44px;height:44px;font-size:22px}',
'.ji-fase-palavra .ji-nome,.ji-fase-votacao .ji-nome,.ji-fase-descricao .ji-nome,.ji-fase-chamada .ji-nome,.ji-fase-computando .ji-nome,.ji-fase-resultado .ji-nome,.ji-fase-sorteio .ji-nome{font-size:11.5px;margin-top:7px}',
'.ji-fase-votacao .ji-chat{max-height:17dvh;overflow-y:auto;margin:6px auto}',
'.ji-fase-descricao .ji-chat,.ji-fase-fim .ji-chat{max-height:22dvh;overflow-y:auto;margin:6px auto}',
'.ji-fase-votacao .ji-msg{padding:6px 10px;font-size:13px}',
'.ji-fase-votacao .ji-poder-caixa{padding:10px 12px;margin:8px auto}',
'.ji-fase-votacao .ji-poder-caixa .ji-votos{gap:7px;margin-top:7px}',
'.ji-fase-votacao .ji-poder-caixa .ji-voto{padding:9px 6px;font-size:13.5px}',
'.ji-fase-fim .ji-jesus-ovelhas{padding:10px;margin:6px auto 2px}',
'.ji-fase-fim .ji-cidadaos-rodada{gap:10px;margin-top:7px}',
'.ji-fase-fim .ji-cidadao-perfil{min-width:64px}.ji-fase-fim .ji-cidadao-perfil .ji-avatar{width:44px;height:44px;font-size:22px}',
'.ji-fase-fim .ji-cartao{padding:11px 13px;margin:7px auto}',
'.ji-fase-fim .ji-revelados{gap:8px;margin:7px auto}.ji-fase-fim .ji-revelado{padding:9px}.ji-fase-fim .ji-revelado .ji-avatar{width:36px;height:36px;font-size:18px}',
'.ji-fase-fim .ji-trono{padding:20px 14px 11px;min-width:116px}.ji-fase-fim .ji-trono .ji-avatar{width:50px;height:50px}',
// Partida numa tela so, sem rolar: quadradinho da palavra no topo,,
// assentos menores, chat com rolagem interna so dele, botoes visiveis,
'.ji-corpo[class*=ji-fase-]:not(.ji-fase-fim){display:flex;flex-direction:column;overflow:hidden;padding:2px 10px 8px}',
'.ji-corpo[class*=ji-fase-]:not(.ji-fase-fim)>*{flex:none;width:100%;box-sizing:border-box}',
'.ji-corpo[class*=ji-fase-]:not(.ji-fase-fim)>.ji-chat{flex:1 1 auto;min-height:54px;max-height:none;overflow-y:auto;margin:6px auto}',
'.ji-cartao-palavra{max-width:400px;padding:8px 12px;margin:2px auto 4px;border-radius:14px;text-align:center}',
'.ji-cartao-palavra .ji-tag{font-size:10px;letter-spacing:1.5px}',
'.ji-cartao-palavra .ji-palavra{font-size:clamp(21px,6.2vw,27px);margin:1px 0 0}',
'.ji-cartao-palavra .ji-papel{font-size:12.5px;margin:0}',
'.ji-cartao-palavra .ji-tempo{width:38px;height:38px;border-width:3px;font-size:13px}',
'.ji-cartao-palavra .ji-texto{font-size:13px;line-height:1.4;margin:6px 0 0}',
'.ji-cartao-palavra .ji-objetivo{font-size:12.5px;line-height:1.4;margin:6px 0 0}',
'.ji-cartao-palavra .ji-linha-botoes{margin-top:8px}.ji-cartao-palavra .ji-linha-botoes button{padding:11px 12px;font-size:14.5px}',
'.ji-cartao-palavra .ji-poder-secreto{font-size:12px;padding:4px 10px;margin:4px 0 0}',
'.ji-cartao-palavra .ji-cena-juiz{padding:8px;margin:4px 0}.ji-cartao-palavra .ji-cena-juiz .ji-figura{font-size:38px}.ji-cartao-palavra .ji-cena-juiz .ji-fala{font-size:19px;margin-top:2px}.ji-cartao-palavra .ji-luz-trono{font-size:24px}.ji-cartao-palavra .ji-sorteando{font-size:34px}',
'.ji-corpo[class*=ji-fase-]:not(.ji-fase-fim) .ji-mesa{margin:4px auto 2px}',
'.ji-corpo[class*=ji-fase-]:not(.ji-fase-fim) .ji-avatar{width:42px;height:42px;font-size:21px}',
'.ji-corpo[class*=ji-fase-]:not(.ji-fase-fim) .ji-nome{font-size:11px;margin-top:6px}',
'.ji-corpo[class*=ji-fase-]:not(.ji-fase-fim) .ji-selo{font-size:10.5px;padding:0 7px}',
'.ji-fase-descricao .ji-entrada{margin:6px auto 0}.ji-fase-descricao .ji-entrada input{padding:11px 14px}.ji-fase-descricao .ji-barra-pular{margin:6px auto 0;padding:0}.ji-fase-descricao .ji-barra-pular button{padding:12px;font-size:15px}',
'.ji-fase-votacao .ji-poder-caixa{max-height:34dvh;overflow-y:auto}',
'.ji-fase-lobby .ji-slogan-topo{display:none}',
'.ji-fase-lobby .ji-cartao{padding:10px 12px;margin:2px auto 4px;overflow-y:auto;min-height:0}',
'.ji-fase-lobby .ji-cartao h3{font-size:17px;margin:0 0 4px}.ji-fase-lobby .ji-texto{font-size:13.5px;line-height:1.45}.ji-fase-lobby .ji-objetivo{font-size:13px}',
'.ji-fase-lobby .ji-linha-botoes{margin-top:8px}.ji-fase-lobby .ji-linha-botoes button{padding:11px 12px;font-size:14.5px}',
'.ji-fase-lobby .ji-mesa{grid-template-columns:repeat(4,1fr);gap:8px 4px;margin:4px auto}',
'.ji-fase-lobby .ji-coluna-assentos{display:contents}.ji-fase-lobby .ji-centro-mesa{display:none}',
'.ji-fase-lobby .ji-codigo{font-size:26px;padding:7px;margin:6px 0}',
'.ji-corpo.ji-fase-lobby>.ji-cartao{flex:0 1 auto}',
'.ji-chat-wrap{display:flex;flex-direction:column;gap:5px;max-width:620px;margin:6px auto;width:100%;box-sizing:border-box}',
'.ji-chat-toggle{align-self:flex-start;border:2px solid rgba(255,255,255,.7);background:rgba(10,35,60,.72);color:#fff;border-radius:999px;padding:7px 14px;font-size:13px;font-weight:800;cursor:pointer}',
'.ji-chat-previa{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:6px 11px;font-size:13px}',
'.ji-corpo[class*=ji-fase-]:not(.ji-fase-fim)>.ji-chat-wrap{flex:1 1 auto;min-height:0}',
'.ji-corpo[class*=ji-fase-]:not(.ji-fase-fim) .ji-chat-wrap .ji-chat{flex:1 1 auto;min-height:40px;max-height:none;overflow-y:auto;margin:0}',
'.ji-topo.sem-titulo{justify-content:flex-start}',
'.ji-chat-linha{display:flex;gap:7px;align-items:center}',
'.ji-livro{font-size:16px;padding:5px 12px}',
'.ji-livro-lista{max-height:52dvh;overflow-y:auto;margin:8px 0}',
// Desenho do exemplo de David, com identidade da Rede: fundo,
// simples, cartao branco da palavra no topo, fotos pequenas nas,
// laterais, centro livre, chat embaixo. Leve: so transform/opacity.,
'.ji-tela{background:linear-gradient(180deg,#8fd0f7 0%,#5aa9e6 55%,#3d84c6 100%)}',
'.ji-topo{padding:8px 10px;gap:8px}',
'#ji-musica,#ji-pause{display:none}',
'.ji-menu-btn{width:48px;height:48px;flex:none;border-radius:50%;border:1px solid rgba(20,30,45,.14);background:rgba(255,255,255,.97);color:#14181f;font-size:20px;cursor:pointer;line-height:1;box-shadow:0 4px 16px rgba(0,0,0,.22)}',
'.ji-menu-btn.ji-menu-vez{background:#2e8a4f;box-shadow:0 0 0 3px rgba(255,217,77,.9)}',
'.ji-btn-redondo.ji-mic-mudo{background:#f6c453;color:#5c4300;border-color:#fff3d6}',
'.ji-menu-item{display:block;width:100%;text-align:left;border:0;border-radius:12px;padding:14px 16px;margin-top:9px;font-size:15px;font-weight:700;color:#fff;cursor:pointer}',
'.ji-corpo[class*=ji-fase-]:not(.ji-fase-fim):not(.ji-fase-lobby){padding:2px 8px 8px}',
'.ji-cartao-palavra{position:relative;width:min(92%,440px);max-width:440px;background:#fff;border-radius:20px;border-top:6px solid #e8b93d;padding:10px 74px 10px 16px;margin:2px auto 4px;text-align:left;box-shadow:0 6px 16px rgba(0,40,80,.25)}',
'.ji-cartao-palavra .ji-tag{display:inline-block;background:#eaf6ff;color:#1a5fb4;border:1px solid #b9d6f2;border-radius:999px;padding:2px 10px;font-size:10.5px;letter-spacing:.5px;text-transform:none}',
'.ji-cartao-palavra .ji-palavra{font-size:clamp(24px,7vw,32px);color:#144a86;text-align:left;margin:3px 0 0;line-height:1.1}',
'.ji-rodada-fase{font-size:13.5px;font-weight:600;color:#5b7a99;margin:2px 0 0}',
'.ji-cartao-palavra .ji-tempo{position:absolute;right:12px;top:12px;width:48px;height:48px;border:3px solid #57b6f2;background:#eaf6ff;color:#144a86;font-size:14px}',
'.ji-cartao-palavra .ji-objetivo{font-size:12.5px;margin:5px 0 0}',
'.ji-cartao-palavra .ji-poder-secreto{display:inline-block;font-size:11.5px;padding:2px 9px;margin:5px 0 0}',
'.ji-cartao-palavra .ji-linha-botoes{margin-top:8px}',
'.ji-aviso-curto{text-align:center;font-weight:800;font-size:16px;color:#144a86;background:#fff8e6;border:1px solid #f0d48a;border-radius:12px;padding:8px 10px;margin:6px 0 0}',
'.ji-aviso-curto.vermelho{background:#fdecec;border-color:#f2b8be;color:#8f1d2c}',
'.ji-aviso-curto.verde{background:#e9f7ee;border-color:#a9dcbb;color:#1e6b3a}',
'.ji-corpo[class*=ji-fase-]:not(.ji-fase-fim):not(.ji-fase-lobby) .ji-mesa{flex:1 1 auto;min-height:0;display:grid;grid-template-columns:74px 1fr 74px;gap:2px;align-items:stretch;width:100%;max-width:640px;margin:2px auto}',
'.ji-corpo[class*=ji-fase-]:not(.ji-fase-fim):not(.ji-fase-lobby) .ji-coluna-assentos{display:flex;flex-direction:column;justify-content:space-evenly;align-items:center;gap:4px}',
'.ji-corpo[class*=ji-fase-]:not(.ji-fase-fim):not(.ji-fase-lobby) .ji-centro-mesa{display:flex;align-items:center;justify-content:center;background:none;border:0;min-width:0;font-size:34px;opacity:.16;padding:0}',
'.ji-corpo[class*=ji-fase-]:not(.ji-fase-fim):not(.ji-fase-lobby) .ji-avatar{width:50px;height:50px;font-size:24px;border-width:2px}',
'.ji-corpo[class*=ji-fase-]:not(.ji-fase-fim):not(.ji-fase-lobby) .ji-nome{font-size:11px;max-width:72px;margin-top:3px}',
'.ji-jogador.lado-dir .ji-num{left:auto;right:-5px}',
'.ji-num{background:#1a73c9;width:21px;height:21px;font-size:11.5px;z-index:3}',
'.ji-selo-vez{background:#2e8a4f;color:#fff}',
'.ji-avatar.ji-votavel{animation:ji-votavel-pulsa 1s ease-in-out infinite alternate}',
'@keyframes ji-votavel-pulsa{from{transform:scale(1)}to{transform:scale(1.07)}}',
'.ji-votos-recebidos{bottom:-8px;gap:2px;z-index:4}',
'.ji-voto-selo{background:#22a447;width:21px;height:21px;font-size:11.5px;border-width:2px}',
'.ji-voto-selo.meu{background:#ffd94d;color:#14532d;border-color:#22a447}',
'.ji-chat-wrap{gap:6px;margin:4px auto 0}',
'.ji-chat-linha{display:flex;gap:8px;align-items:flex-end}',
'.ji-chat-previa{flex:1;min-width:0;background:rgba(10,35,60,.78);border-radius:14px;padding:9px 12px;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.ji-btn-chat-redondo{width:46px;height:46px;flex:none;border-radius:50%;border:0;background:rgba(18,58,92,.72);color:#fff;font-size:20px;cursor:pointer;line-height:1;position:relative}',
'.ji-btn-chat-redondo:active{transform:scale(.94)}',
'.ji-chat-contagem{position:absolute;top:-4px;right:-4px;background:#22a447;color:#fff;border:2px solid #fff;border-radius:50%;min-width:19px;height:19px;font-size:10.5px;font-weight:800;display:flex;align-items:center;justify-content:center;padding:0 3px}',
'.ji-corpo[class*=ji-fase-]:not(.ji-fase-fim)>.ji-chat-wrap{flex:none}',
'.ji-corpo[class*=ji-fase-]:not(.ji-fase-fim) .ji-chat-wrap .ji-chat{max-height:26dvh;min-height:0}',
'.ji-entrada{margin:0}.ji-entrada input{padding:11px 14px}',
'.ji-pular-mini{border:0;border-radius:999px;padding:11px 14px;background:#5b6b7c;color:#fff;font-size:13.5px;font-weight:800;cursor:pointer;flex:none}',
'.ji-cena-juiz{padding:8px 10px;margin:6px 0 0;border-radius:12px}',
'.ji-cena-juiz .ji-figura{font-size:20px;display:inline}',
'.ji-cena-juiz .ji-fala{font-size:16px;display:inline;margin:0}',
'.ji-cartao-palavra .ji-cena-juiz .ji-figura{font-size:20px}.ji-cartao-palavra .ji-cena-juiz .ji-fala{font-size:16px}.ji-cartao-palavra .ji-luz-trono{display:none}',
'@media (prefers-reduced-motion: reduce){.ji-tela *{animation:none!important;transition:none!important}}'
,
 // Lobby/inicio: botoes no alto, alinhados; regras no menu
 '.ji-inicio{padding:12px;margin:4px auto}',
 '.ji-inicio h3{font-size:18px;margin:0 0 2px}',
 '.ji-inicio .ji-slogan{font-size:13.5px;line-height:1.4;margin:0}',
 '.ji-inicio .ji-objetivo{margin:8px 0 0}',
 '.ji-salas-padrao{display:flex;flex-direction:column;gap:8px;margin:10px 0 0}',
 '.ji-sala-padrao{display:flex;align-items:center;gap:12px;width:100%;min-height:60px;padding:8px 12px;text-align:left;box-sizing:border-box}',
 '.ji-sala-emoji{font-size:26px;flex:none;line-height:1}',
 '.ji-sala-info{flex:1;min-width:0}',
 '.ji-sala-nome{font-size:16px;margin-top:0}',
 '.ji-sala-dentro{margin-top:1px}',
 '.ji-sala-entrar{margin-top:0;flex:none;padding:9px 18px}',
 '.ji-linha-botoes{align-items:stretch}',
 '.ji-linha-botoes button{display:flex;align-items:center;justify-content:center;text-align:center}',
 '.ji-inicio .ji-linha-botoes{margin-top:8px;flex-wrap:nowrap}',
 '.ji-inicio .ji-linha-botoes button{flex:1 1 0;min-width:0;min-height:54px;padding:10px 8px;font-size:14.5px;border-radius:14px}',
 '.ji-codigo-linha{display:flex;gap:8px;margin-top:8px;align-items:stretch}',
 '.ji-codigo-linha .ji-entrada-codigo{flex:1 1 0;min-width:0;height:54px;box-sizing:border-box;padding:10px}',
 '.ji-codigo-linha button{flex:1 1 0;min-width:0;min-height:54px;border:0;border-radius:14px;padding:10px 8px;font-size:14.5px;font-weight:bold;cursor:pointer;display:flex;align-items:center;justify-content:center;text-align:center}',
 '.ji-bots-rotulo{font-size:13.5px;font-weight:700;color:#123a5c;margin:12px 0 0}',
 '.ji-inicio .ji-chips{margin:6px 0 0;gap:6px}',
 '.ji-inicio .ji-chip{flex:1 1 0;min-width:0;min-height:42px;padding:8px 4px;font-size:13px;text-align:center}',
 '.ji-regras-texto{font-size:14.5px;line-height:1.55;margin:8px 0}',
 // Alinhamento dos botoes da partida/lobby da sala
 '.ji-corpo[class*=ji-fase-] .ji-linha-botoes{flex-wrap:nowrap;align-items:stretch}',
 '.ji-corpo[class*=ji-fase-] .ji-linha-botoes button{flex:1 1 0;min-width:0;min-height:50px}',
 '.ji-fase-descricao .ji-entrada{align-items:stretch}',
 '.ji-chat-linha{align-items:stretch}'
].join('\n');

var CSS_LIMPO_SALA_PARTIDA=[
'.ji-tela:has(.ji-inicio-limpo) .ji-topo,.ji-tela:has(.ji-sala-padrao-wrap) .ji-topo{display:none}',
'.ji-tela:has(.ji-partida-limpa) .ji-subtitulo{display:none}',
'.ji-inicio-limpo{background:transparent;box-shadow:none;color:#fff;width:min(100%,520px);max-width:520px;margin:0 auto;padding:8px 2px 14px;box-sizing:border-box}',
'.ji-inicio-limpo h3{text-align:center;font-size:29px;margin:6px 0 2px;line-height:1.15}',
'.ji-inicio-limpo .ji-slogan{text-align:center;opacity:.94;margin:0 8px 4px}',
'.ji-inicio-topo-limpo{display:flex;justify-content:space-between;align-items:center}',
'.ji-inicio-btn{width:44px;height:44px;border:0;border-radius:50%;background:rgba(255,255,255,.18);color:#fff;font-size:21px;font-weight:900;cursor:pointer;line-height:1}',
'.ji-inicio-limpo .ji-salas-padrao{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:14px 0 12px}',
'.ji-inicio-limpo .ji-sala-padrao{min-height:118px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;border-radius:20px;padding:14px 8px}',
'.ji-inicio-limpo .ji-pesquisar-painel{background:rgba(255,255,255,.97);color:#173a5e;border-radius:18px;padding:14px;margin-top:12px;box-sizing:border-box}',
'.ji-inicio-limpo .ji-jogar-grande{width:100%;padding:20px 16px;font-size:21px;border-radius:16px}',
'.ji-sala-padrao-wrap{max-width:520px}',
'.ji-tela .ji-corpo .ji-mesa-redonda{width:min(94vw,420px)}',
'.ji-sala-info{text-align:center;margin:6px 0;font-size:13.5px;font-weight:800}',
'.ji-sala-tamanho{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;margin:10px 0 2px}',
'.ji-sala-tamanho-rotulo{width:100%;text-align:center;font-size:13.5px;font-weight:900}',
'.ji-sala-dupla{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}',
'.ji-sala-dupla button{padding:15px 8px;font-size:15.5px;border-radius:14px}',
'.ji-iniciar-grande{position:sticky;bottom:8px;z-index:3}',
'.ji-chat-sala{padding:10px 12px;margin-top:12px}',
'.ji-chat-sala-msgs{max-height:96px}',
'.ji-partida-limpa{width:min(100%,520px);margin-left:auto;margin-right:auto;box-sizing:border-box}',
'.ji-partida-limpa .ji-aviso{text-align:center;min-height:20px;margin:4px 0;font-weight:800}',
'.ji-partida-limpa .ji-jogadores{max-width:520px}',
'.ji-partida-limpa .ji-chat{max-width:520px;max-height:22dvh;overflow:auto}',
'.ji-partida-limpa .ji-partida-padrao{display:grid;grid-template-columns:1fr 1fr;gap:10px;max-width:520px;margin:10px auto}',
'.ji-partida-limpa .ji-falar-grande,.ji-partida-limpa .ji-votar-grande{padding:18px 10px;font-size:18px;border-radius:16px}'
];
function injetarCss(){
 if(document.getElementById('jogo-infiltrado-css')) return;
 var style=document.createElement('style');
 style.id='jogo-infiltrado-css';
 style.textContent=CSS_JI+'\n'+CSS_LIMPO_SALA_PARTIDA.join('\n');
 (document.head||document.body).appendChild(style);
}

// ===== Progresso / usuário / supabase =====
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
  // vencer a partida = 1 ponto (legado inflado vira nº de vitórias)
  pontos:p.pontosV3?(p.pontos||0):(p.concluiu||0),pontosV3:1,
  vitoriasCidadao:p.vitoriasCidadao||0,
  vitoriasInfiltrado:p.vitoriasInfiltrado||0,
  likesRecebidos:p.likesRecebidos||0};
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

// ===== Avaliação do fim (👍/🚫) e bloqueio de 24h =====
// O servidor (RPCs no supabase.sql) guarda as avaliações: um voto
// por pessoa em cada partida, denúncia com motivo indo para o
// painel de moderação/criador, e 10 denúncias de pessoas diferentes
// bloqueiam o jogo por 24h. Antes do SQL rodar (ou sem internet),
// o jogo degrada honesto: botões desligados com aviso, sem fingir
// que denunciou nem que bloqueou ninguém.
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
 // 👍 recebidos contam no perfil/álbum (conquista), pelo maior valor
 var prog=obterProgresso();
 if(E.avaliacao.likes>(prog.likesRecebidos||0)){
  prog.likesRecebidos=E.avaliacao.likes;
  salvarProgresso(prog);
 }
 if(bloqueadoAgora()){
  var noFim=E.modo==='partida'&&E.publica&&E.publica.fase==='fim';
  // Na tela final deixa terminar de avaliar; o bloqueio aparece
  // ao tentar jogar de novo. Em qualquer outro lugar, sai já.
  if(!noFim&&E.modo!=='bloqueado') mostrarBloqueado();
 }else if(E.modo==='bloqueado'){
  E.modo='inicio'; desenhar();
 }
}
function verificarStatusAvaliacao(){
 // Resolve true se pode jogar. Sem cliente/conta/RPC (SQL ainda
 // não rodou), resolve true com estado 'indisponivel'.
 var cliente=obterSupabase(), usuario=obterUsuario();
 if(!E) return Promise.resolve(false);
 if(!cliente||!usuario||!usuario.id||!cliente.rpc){
  E.avaliacao.estado='indisponivel';
  return Promise.resolve(true);
 }
 var sessao=E;
 var promessa;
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
 E.partida=null; E.publica=null; E.segredo=null;
 E.modo='bloqueado';
 fecharPainel();
 desenhar();
}
function desenharBloqueado(corpo){
 var cartao=el('div','ji-cartao');
 cartao.appendChild(el('p','ji-tag','CIDADÃO OU INFILTRADO?'));
 cartao.appendChild(el('h3','','🚫 Você está bloqueado'));
 cartao.appendChild(el('p','ji-texto',
  'Você recebeu 10 denúncias de jogadores diferentes, então '+
  'está bloqueado por 24 horas nos jogos multiplayer (este e '+
  'o De dois em dois junto). A moderação e o criador avaliam '+
  'os motivos no painel.'));
 var tempo=el('div','ji-bloqueio-tempo',
  formatarRestante(E.avaliacao.bloqueadoAte-Date.now()));
 tempo.id='ji-bloqueio-tempo';
 cartao.appendChild(tempo);
 cartao.appendChild(el('p','ji-texto',
  'Tempo restante do bloqueio. Na aba Jogos, os jogos de '+
  '1 jogador continuam liberados. 🙏'));
 linhaBotoes(cartao,[
  {texto:'Atualizar',classe:'ji-azul',fn:function(){
    verificarStatusAvaliacao().then(function(){ desenhar(); }); }},
  {texto:'Voltar',classe:'ji-preto',fn:function(){
    fecharInterno(true); }}
 ]);
 corpo.appendChild(cartao);
}
function chaveVotoAvaliacao(partidaId,alvoId){
 return partidaId+':'+alvoId;
}
function avaliarJogador(jogador,tipo,motivo){
 var publica=E.publica;
 if(!publica||publica.fase!=='fim'||!jogador||jogador.bot) return;
 if(jogador.id===E.multi.meuId||!uuidValido(jogador.id)) return;
 var chave=chaveVotoAvaliacao(publica.id,jogador.id);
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
 var sessao=E, partidaId=publica.id;
 var promessa;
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
 caixa.appendChild(el('p','ji-tag','DENUNCIAR JOGADOR'));
 caixa.appendChild(el('h3','','🚫 Denunciar '+jogador.nome));
 caixa.appendChild(el('p','',
  'Conte o motivo: a denúncia vai para a moderação e o criador '+
  'avaliarem no painel. Com 10 denúncias de pessoas diferentes, '+
  'o jogador fica 24 horas sem poder jogar.'));
 var texto=document.createElement('textarea');
 texto.id='ji-denuncia-motivo'; texto.rows=4; texto.maxLength=300;
 texto.placeholder='Ex.: xingou, ofendeu, ficou gritando no jogo...';
 var chips=el('div','ji-motivo-chips');
 ['Xingou','Ofendeu','Gritando no jogo'].forEach(function(exemplo){
  var chip=el('button','',exemplo); chip.type='button';
  chip.onclick=function(){
   texto.value=exemplo;
   try{ texto.focus(); }catch(e){}
  };
  chips.appendChild(chip);
 });
 caixa.appendChild(chips);
 caixa.appendChild(texto);
 var erro=el('p',''); erro.id='ji-denuncia-erro';
 erro.style.color='#ffb3ab'; erro.style.fontWeight='700';
 caixa.appendChild(erro);
 linhaBotoes(caixa,[
  {texto:'Enviar denúncia',classe:'ji-vermelho',fn:function(){
    var motivo=texto.value.trim();
    if(motivo.length<3){
     erro.textContent='Escreva o motivo da denúncia.';
     try{ texto.focus(); }catch(e){}
     return;
    }
    fecharPainel();
    avaliarJogador(jogador,'denuncia',motivo);
   }},
  {texto:'Cancelar',classe:'ji-preto',fn:function(){
    fecharPainel(); }}
 ]);
 try{ texto.focus(); }catch(e){}
}
function desenharAvaliacaoFinal(corpo,publica){
 var cartao=el('div','ji-cartao');
 cartao.appendChild(el('h3','','⭐ Como foi jogar com cada um?'));
 cartao.appendChild(el('p','ji-texto',
  'Dê 👍 para quem jogou bem ou 🚫 denuncie quem desrespeitou. '+
  'Um voto por pessoa nesta partida. Denúncia pede o motivo e '+
  'vai para a moderação e o criador avaliarem no painel; com 10 '+
  'denúncias de pessoas diferentes, o jogador fica 24 horas sem '+
  'poder jogar.'));
 if(E.avaliacao.estado==='carregando')
  cartao.appendChild(el('p','ji-objetivo','Conferindo... 🙏'));
 else if(E.avaliacao.estado!=='pronto')
  cartao.appendChild(el('p','ji-objetivo',
   '👍/🚫 ainda está sendo ligado pelo criador. Por enquanto '+
   'ninguém é denunciado nem bloqueado por aqui.'));
 if(E.avaliacao.aviso)
  cartao.appendChild(el('p','ji-objetivo',E.avaliacao.aviso));
 if(E.avaliacao.erro)
  cartao.appendChild(el('p','ji-objetivo',E.avaliacao.erro));
 var lista=el('div','ji-avaliacao-lista');
 publica.jogadores.forEach(function(j){
  var linha=el('div','ji-avaliacao-linha');
  linha.appendChild(el('div','ji-avatar',j.emoji));
  var info=el('div','ji-avaliacao-info');
  info.appendChild(el('div','ji-avaliacao-nome',
   j.nome+(j.id===E.multi.meuId?' (você)':'')+(j.bot?' 🤖':'')));
  info.appendChild(el('div','ji-avaliacao-sub',
   (j.papel==='infiltrado'?'Infiltrado 🕵️':'Cidadão 🏠')+
   (j.bot?' · bot não recebe avaliação':
    j.id===E.multi.meuId?' · você não se avalia':'')));
  linha.appendChild(info);
  if(!j.bot&&j.id!==E.multi.meuId){
   var chave=chaveVotoAvaliacao(publica.id,j.id);
   var voto=E.avaliacao.votos[chave];
   var enviando=!!E.avaliacao.enviando[chave];
   var botoes=el('div','ji-avaliacao-botoes');
   var like=el('button','ji-like'+(voto==='like'?' escolhido':''),
    voto==='like'?'👍 Jogou bem ✓':'👍 Jogou bem');
   like.type='button';
   like.disabled=!!voto||enviando||E.avaliacao.estado!=='pronto'||
    !uuidValido(j.id);
   like.onclick=function(){ avaliarJogador(j,'like'); };
   var denunciar=el('button',
    'ji-denunciar'+(voto==='denuncia'?' escolhido':''),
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
 corpo.appendChild(cartao);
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
   estado:{partida:E.partida,publica:E.publica,segredo:E.segredo,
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

// ===== Partida (anfitrião manda; convidado recebe o estado público) =====
function novoJogador(id,nome,emoji,bot,numero){
 return {id:String(id),nome:nome,emoji:emoji,bot:!!bot,
  numero:numero||0,vivo:true,
  papel:null,palavra:null,pronto:false,votouEm:null,
  papelRevelado:null,botAcaoEm:0,botPoderEm:0,
  poder:null,poderUsado:false};
}
function comecarPartida(jogadores){
 jogadores=jogadores.slice().sort(function(a,b){
  return (a.numero||99)-(b.numero||99); });
 jogadores.forEach(function(j,i){ if(!j.numero) j.numero=i+1; });
 var total=jogadores.length;
 var par=escolher(PARES.filter(function(p){ return p!==E.ultimoPar; }));
 E.ultimoPar=par;
 // Tudo sorteado: o par, qual palavra do par fica com os cidadãos
 // (a outra vai para os infiltrados) e quem são os infiltrados.
 // Quem começa a falar também é sorteado a cada rodada em
 // iniciarRodadaDescricao (ordem embaralhada).
 var parInvertido=Math.random()<0.5;
 var palavraCidadao=parInvertido?par[2]:par[1];
 var palavraInfiltrado=parInvertido?par[1]:par[2];
 var qtdInf=infiltradosPara(total);
 var idsInf=embaralhar(jogadores.map(function(j){ return j.id; }))
  .slice(0,qtdInf);
 jogadores.forEach(function(j){
  j.vivo=true; j.pronto=!!j.bot; j.votouEm=null; j.papelRevelado=null;
  j.poder=null; j.poderUsado=false;
  if(idsInf.indexOf(j.id)>=0){ j.papel='infiltrado'; j.palavra=palavraInfiltrado; }
  else{ j.papel='cidadao'; j.palavra=palavraCidadao; }
 });
 // Dois poderes secretos, sorteados entre os cidadãos — NUNCA no
 // infiltrado, e em pessoas diferentes: Anjo 👼 e Sacrifício 🐑.
 var cidadaosSorteio=embaralhar(jogadores.filter(function(j){
  return j.papel==='cidadao'; }));
 if(cidadaosSorteio[0]) cidadaosSorteio[0].poder='anjo';
 if(cidadaosSorteio[1]) cidadaosSorteio[1].poder='sacrificio';
 E.partida={
  id:'p'+Date.now().toString(36)+Math.floor(Math.random()*1e6).toString(36),
  jogadores:jogadores,par:par,parInvertido:parInvertido,tema:par[0],
  palavraCidadao:palavraCidadao,palavraInfiltrado:palavraInfiltrado,
  fase:'sorteio',rodada:1,ordem:[],turno:0,
  descricoes:[],votos:{},eliminadoId:null,empate:false,
  protecaoId:null,sacrificioId:null,protegidoId:null,
  sacrificouId:null,palavraInfiltradoRevelada:false,
  vencedor:null,motivoFim:'',prazoFim:Date.now()+TEMPO_SORTEIO*1000,
  maxRodadas:total+2
 };
 E.progressoSalvoPartida=null;
 E.minhaProtecao=null; E.sacrificioArmado=false;
 E.meuSacrificioUsado=false;
 // meu segredo (anfitrião ou solo)
 var eu=jogadores.filter(function(j){ return j.id===E.multi.meuId; })[0];
 E.segredo=eu?{papel:eu.papel,palavra:eu.palavra,
  poder:eu.poder||null,poderUsado:!!eu.poderUsado}:null;
 // manda o segredo de cada humano da sala (só ele mostra na tela dele)
 if(E.multi.ativo){
  jogadores.forEach(function(j){
   if(!j.bot&&j.id!==E.multi.meuId){
    enviarMulti('segredo',{para:j.id,
     dados:codificarSegredo(j.papel,j.palavra,j.poder,j.poderUsado)});
   }
  });
 }
 publicarEstado();
 desenhar();
 salvarSnapshot();
}
function codificarSegredo(papel,palavra,poder,poderUsado){
 // Só para não ficar legível de relance no canal público; não é
 // criptografia de verdade (limite honesto do canal sem servidor).
 try{ return btoa(unescape(encodeURIComponent(
   papel+'|'+palavra+'|'+(poder||'')+'|'+(poderUsado?'1':'0'))))
  .split('').reverse().join(''); }catch(e){ return ''; }
}
function decodificarSegredo(dados){
 try{
  var texto=decodeURIComponent(escape(atob(
   String(dados||'').split('').reverse().join(''))));
  var partes=texto.split('|');
  if(partes.length<2) return null;
  // formato novo: papel|palavra|poder|usado (palavra não tem '|')
  if(partes.length>=4)
   return {papel:partes[0],palavra:partes[1],
    poder:partes[2]||null,poderUsado:partes[3]==='1'};
  return {papel:partes[0],palavra:partes.slice(1).join('|'),
   poder:null,poderUsado:false};
 }catch(e){ return null; }
}
function estadoPublico(){
 var p=E.partida;
 if(!p) return null;
 return {
  id:p.id,tema:p.tema,fase:p.fase,rodada:p.rodada,
  ordem:p.ordem.slice(),turno:p.turno,
  descricoes:p.descricoes.slice(),
  // votos ao vivo: os selinhos com o numero de quem votou
  // aparecem na frente da foto de quem recebeu o voto
  votos:Object.assign({},p.votos),
  eliminadoId:p.eliminadoId,empate:p.empate,
  protegidoId:p.protegidoId||null,
  sacrificouId:p.sacrificouId||null,
  palavraInfiltradoRevelada:!!p.palavraInfiltradoRevelada,
  vencedor:p.vencedor,motivoFim:p.motivoFim,
  prazoSegundos:Math.max(0,Math.round((p.prazoFim-Date.now())/1000)),
  palavraCidadao:p.fase==='fim'?p.palavraCidadao:null,
  // a palavra do infiltrado só vai para a tela pública no fim ou
  // quando o sacrifício revela (a tela só mostra para cidadãos)
  palavraInfiltrado:(p.fase==='fim'||p.palavraInfiltradoRevelada)?
   p.palavraInfiltrado:null,
  jogadores:p.jogadores.map(function(j){
   return {id:j.id,nome:j.nome,emoji:j.emoji,bot:j.bot,numero:j.numero||0,vivo:j.vivo,
    pronto:j.pronto,votou:!!p.votos[j.id],
    papel:(p.fase==='fim'||j.papelRevelado)?j.papel:null};
  })
 };
}
function publicarEstado(){
 E.publica=estadoPublico();
 if(E.multi.ativo&&E.multi.host) enviarMulti('estado',E.publica);
}
function jogadorPartida(id){
 if(!E.partida) return null;
 return E.partida.jogadores.filter(function(j){ return j.id===String(id); })[0]||null;
}
function vivos(){ return E.partida.jogadores.filter(function(j){ return j.vivo; }); }
function turnoAtualId(){
 var p=E.partida;
 if(!p||p.fase!=='descricao') return null;
 return p.ordem[p.turno]||null;
}

function iniciarRodadaDescricao(){
 var p=E.partida;
 p.fase='descricao';
 // Começa aleatório; depois segue a ordem numérica dos assentos
 // (ex.: começou no 8, vem 1, 2, 3... até o 7), pulando quem saiu.
 var porNumero=vivos().slice().sort(function(a,b){
  return (a.numero||99)-(b.numero||99); });
 var inicio=porNumero.length?
  Math.floor(Math.random()*porNumero.length):0;
 p.ordem=porNumero.slice(inicio).concat(porNumero.slice(0,inicio))
  .map(function(j){ return j.id; });
 p.turno=0;
 p.votos={};
 p.eliminadoId=null; p.empate=false;
 p.protecaoId=null; p.sacrificioId=null;
 p.protegidoId=null; p.sacrificouId=null;
 prepararTurno();
 publicarEstado(); desenhar(); salvarSnapshot();
}
function prepararTurno(){
 var p=E.partida;
 p.prazoFim=Date.now()+TEMPO_DESCRICAO*1000;
 var atual=jogadorPartida(turnoAtualId());
 if(atual&&atual.bot)
  atual.botAcaoEm=Date.now()+1400+Math.random()*2200;
}
function registrarDescricao(id,texto){
 var p=E.partida;
 if(!p||p.fase!=='descricao'||turnoAtualId()!==String(id)) return false;
 var jogador=jogadorPartida(id);
 if(!jogador||!jogador.vivo) return false;
 texto=String(texto||'').trim().slice(0,140);
 if(!texto) texto='(ficou em silêncio 🤐)';
 p.descricoes.push({id:jogador.id,nome:jogador.nome,
  texto:texto,rodada:p.rodada});
 p.turno++;
 if(p.turno>=p.ordem.length){
  p.fase='chamada';
  p.votos={};
  p.prazoFim=Date.now()+TEMPO_CHAMADA*1000;
 }else prepararTurno();
 publicarEstado(); desenhar(); salvarSnapshot();
 return true;
}
function normalizarPista(t){
 return String(t||'').toLowerCase()
  .normalize('NFD').replace(/[̀-ͯ]/g,'')
  .replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
}
// Banco da palavra: as 2 pistas do par + as extras, sem duplicar
// e sem nenhuma pista contendo a própria palavra.
function bancoDaPalavra(palavra){
 var par=E.partida.par;
 var base=(palavra===par[1])?[par[3],par[4]]:[par[5],par[6]];
 var todas=base.concat(PISTAS_EXTRAS[palavra]||[])
  .concat(PISTAS_EXTRAS2[palavra]||[]);
 var vistos={}, banco=[];
 var palavraNorm=normalizarPista(palavra);
 todas.forEach(function(pista){
  var n=normalizarPista(pista);
  if(!n||vistos[n]) return;
  if((' '+n+' ').indexOf(' '+palavraNorm+' ')>=0) return;
  vistos[n]=1; banco.push(pista);
 });
 return banco;
}
function pistasAmbiguasDoPar(){
 var i=PARES.indexOf(E.partida.par);
 return (i>=0&&PISTAS_AMBIGUAS[i])||[];
}
function descricaoDoBot(jogador){
 var usadas={};
 E.partida.descricoes.forEach(function(d){
  usadas[normalizarPista(d.texto)]=1; });
 var palavraNorm=normalizarPista(jogador.palavra);
 function livres(lista){
  return lista.filter(function(pista){
   var n=normalizarPista(pista);
   return !usadas[n]&&
    (' '+n+' ').indexOf(' '+palavraNorm+' ')<0; });
 }
 var banco=livres(bancoDaPalavra(jogador.palavra));
 var ambiguas=livres(pistasAmbiguasDoPar());
 var genericas=livres(PISTAS_GENERICAS.concat(
  ['Tem a ver com '+E.partida.tema.toLowerCase(),
   'É do tema '+E.partida.tema.toLowerCase()]));
 var sorteio=Math.random();
 if(jogador.papel==='infiltrado'){
  // Disfarça: pista que serve para as duas palavras, ou genérica.
  // Só de vez em quando uma pista da palavra dele, e das mais
  // vagas do banco (fim da lista), para não entregar de bandeja.
  if(ambiguas.length&&sorteio<0.62) return escolher(ambiguas);
  if(genericas.length&&sorteio<0.88) return escolher(genericas);
  if(banco.length) return escolher(banco.slice(-3));
  if(ambiguas.length) return escolher(ambiguas);
 }else{
  // Cidadão: pista verdadeira da palavra dele.
  if(banco.length&&sorteio<0.8) return escolher(banco);
  if(ambiguas.length&&sorteio<0.9) return escolher(ambiguas);
  if(genericas.length&&sorteio<0.96) return escolher(genericas);
  if(banco.length) return escolher(banco);
 }
 if(genericas.length) return escolher(genericas);
 if(ambiguas.length) return escolher(ambiguas);
 // Banco esgotado: varia a frase até achar uma que não saiu ainda
 // (nunca repete a mesma frase na mesma partida).
 var comecos=['Olha,','Gente,','Então,','Vou falar só isso:',
  'Pensa aí:','Seguinte:'];
 var fins=['quem conhece a Bíblia sabe','é bem conhecido',
  'não vou entregar','confia que é clássico',
  'todo mundo já ouviu','é importante na história'];
 for(var t=0;t<60;t++){
  var frase=escolher(comecos)+' '+escolher(fins);
  if(!usadas[normalizarPista(frase)]) return frase;
 }
 return '...';
}
function registrarVoto(id,alvoId){
 var p=E.partida;
 if(!p||p.fase!=='votacao') return false;
 var jogador=jogadorPartida(id), alvo=jogadorPartida(alvoId);
 if(!jogador||!alvo||!jogador.vivo||!alvo.vivo||jogador.id===alvo.id)
  return false;
 p.votos[jogador.id]=alvo.id;
 var faltam=vivos().filter(function(j){ return !p.votos[j.id]; });
 if(!faltam.length) iniciarComputacao();
 else{ publicarEstado(); desenhar(); salvarSnapshot(); }
 return true;
}
function votoDoBot(jogador){
 var p=E.partida;
 var candidatos=vivos().filter(function(j){ return j.id!==jogador.id; });
 if(!candidatos.length) return null;
 // Desconfiança pelas pistas: pista vaga/genérica ou que não
 // combina com a palavra de quem vota pesa mais. Ninguém sabe o
 // papel do outro: é chute com base no que foi falado.
 var meuBanco={};
 bancoDaPalavra(jogador.palavra).forEach(function(pista){
  meuBanco[normalizarPista(pista)]=1; });
 var vagas={};
 PISTAS_GENERICAS.concat(pistasAmbiguasDoPar()).forEach(function(pista){
  vagas[normalizarPista(pista)]=1; });
 var suspeita={};
 p.descricoes.forEach(function(d){
  if(d.id===jogador.id) return;
  var n=normalizarPista(d.texto);
  var peso=0;
  if(vagas[n]) peso+=3;
  else if(!meuBanco[n]) peso+=2;
  if(d.texto.length<18) peso+=1;
  suspeita[d.id]=(suspeita[d.id]||0)+peso;
 });
 // Quem já recebeu votos atrai voto (efeito manada, como gente).
 Object.keys(p.votos).forEach(function(id){
  suspeita[p.votos[id]]=(suspeita[p.votos[id]]||0)+1.5;
 });
 var pesos=candidatos.map(function(j){
  var peso=1+(suspeita[j.id]||0);
  if(jogador.papel==='infiltrado'){
   // Infiltrado não vota no parceiro (quase nunca) e mira em
   // cidadão que falou pista vaga, para desviar de si.
   if(j.papel==='infiltrado') peso*=0.05;
  }else if(j.papel==='infiltrado'){
   // Farinho do bot cidadão: desconfia um pouco mais do
   // infiltrado, mas continua errando bastante.
   peso*=1.6;
  }
  return peso;
 });
 var total=pesos.reduce(function(a,b){ return a+b; },0);
 var sorteio=Math.random()*total;
 for(var i=0;i<candidatos.length;i++){
  sorteio-=pesos[i];
  if(sorteio<=0) return candidatos[i].id;
 }
 return candidatos[candidatos.length-1].id;
}
// ===== Poderes secretos (só cidadãos, nunca o infiltrado) =====
// Anjo 👼: toda votação escolhe uma pessoa para proteger; se ela
// seria eliminada, não morre. Só funciona com 4+ vivos — com 3
// vivos para baixo, o poder do anjo não funciona mais.
function registrarProtecao(id,alvoId){
 var p=E.partida;
 if(!p||p.fase!=='votacao') return false;
 var jogador=jogadorPartida(id), alvo=jogadorPartida(alvoId);
 if(!jogador||!alvo||!jogador.vivo||!alvo.vivo) return false;
 if(jogador.papel!=='cidadao'||jogador.poder!=='anjo') return false;
 if(vivos().length<4) return false;
 p.protecaoId=alvo.id;
 publicarEstado(); desenhar(); salvarSnapshot();
 return true;
}
// Sacrifício 🐑 (uso único): ativa na votação; morre junto com o
// eliminado e revela a palavra do infiltrado para os cidadãos.
function registrarSacrificio(id){
 var p=E.partida;
 if(!p||p.fase!=='votacao') return false;
 var jogador=jogadorPartida(id);
 if(!jogador||!jogador.vivo) return false;
 if(jogador.papel!=='cidadao'||jogador.poder!=='sacrificio')
  return false;
 if(jogador.poderUsado||p.sacrificioId) return false;
 jogador.poderUsado=true;
 p.sacrificioId=jogador.id;
 publicarEstado(); desenhar(); salvarSnapshot();
 return true;
}
function protecaoDoBot(jogador){
 // bot anjo protege alguém vivo (às vezes ele mesmo), com uma
 // queda por cidadão — mas pode proteger o infiltrado sem saber
 var candidatos=vivos();
 var cidadaos=candidatos.filter(function(j){
  return j.papel==='cidadao'; });
 if(cidadaos.length&&Math.random()<0.65)
  return escolher(cidadaos).id;
 return escolher(candidatos).id;
}
function iniciarVotacao(){
 var p=E.partida;
 p.fase='votacao'; p.votos={};
 p.protecaoId=null; p.sacrificioId=null;
 p.protegidoId=null; p.sacrificouId=null;
 p.prazoFim=Date.now()+TEMPO_VOTACAO*1000;
 vivos().forEach(function(j){
  if(j.bot){
   j.botAcaoEm=Date.now()+800+Math.random()*6500;
   // bot com poder decide cedo na votação
   j.botPoderEm=Date.now()+600+Math.random()*3000;
  }
 });
 publicarEstado(); desenhar(); salvarSnapshot();
}
function iniciarComputacao(){
 var p=E.partida;
 if(!p||p.fase!=='votacao') return;
 p.fase='computando';
 p.prazoFim=Date.now()+TEMPO_COMPUTANDO*1000;
 publicarEstado(); desenhar(); salvarSnapshot();
}
function apurarVotos(){
 var p=E.partida;
 var contagem={};
 Object.keys(p.votos).forEach(function(id){
  contagem[p.votos[id]]=(contagem[p.votos[id]]||0)+1;
 });
 var maior=0, empatados=[];
 Object.keys(contagem).forEach(function(id){
  if(contagem[id]>maior){ maior=contagem[id]; empatados=[id]; }
  else if(contagem[id]===maior) empatados.push(id);
 });
 p.fase='resultado';
 p.prazoFim=Date.now()+TEMPO_RESULTADO*1000;
 p.protegidoId=null; p.sacrificouId=null;
 var vivosAntes=vivos().length;
 if(empatados.length!==1||maior===0){
  p.eliminadoId=null; p.empate=true;
 }else{
  p.empate=false;
  // Anjo 👼: protegido não morre (só vale com 4+ vivos)
  if(p.protecaoId===empatados[0]&&vivosAntes>=4){
   p.eliminadoId=null;
   p.protegidoId=empatados[0];
  }else{
   p.eliminadoId=empatados[0];
   var eliminado=jogadorPartida(p.eliminadoId);
   if(eliminado){ eliminado.vivo=false; eliminado.papelRevelado=eliminado.papel; }
  }
 }
 // Sacrifício 🐑: morre junto com o eliminado (mesmo em empate ou
 // com o alvo protegido) e a palavra do infiltrado aparece em
 // vermelho para os cidadãos até o fim da partida.
 if(p.sacrificioId){
  var sacrificante=jogadorPartida(p.sacrificioId);
  if(sacrificante&&sacrificante.vivo){
   sacrificante.vivo=false;
   sacrificante.papelRevelado=sacrificante.papel;
  }
  if(sacrificante){
   p.sacrificouId=sacrificante.id;
   p.palavraInfiltradoRevelada=true;
  }
 }
 publicarEstado(); desenhar(); salvarSnapshot();
}
function avancarDepoisDoResultado(){
 var p=E.partida;
 var infVivos=vivos().filter(function(j){ return j.papel==='infiltrado'; }).length;
 var cidVivos=vivos().filter(function(j){ return j.papel==='cidadao'; }).length;
 if(infVivos===0) return terminarPartida('cidadaos',
  'Os cidadãos acharam todos os infiltrados!');
 if(infVivos>=cidVivos) return terminarPartida('infiltrados',
  'Os infiltrados ficaram em número igual e tomaram a sala!');
 if(p.rodada>=p.maxRodadas) return terminarPartida('infiltrados',
  'Os infiltrados sobreviveram até o fim das rodadas!');
 p.rodada++;
 iniciarRodadaDescricao();
}
function terminarPartida(vencedor,motivo){
 var p=E.partida;
 p.fase='fim'; p.vencedor=vencedor; p.motivoFim=motivo;
 p.prazoFim=0;
 publicarEstado(); desenhar();
 limparSnapshotSeMeu();
 registrarProgressoFim();
}
function registrarProgressoFim(){
 var p=E.publica;
 if(!p||p.fase!=='fim'||!E.segredo) return;
 if(E.progressoSalvoPartida===p.id) return;
 var eu=p.jogadores.filter(function(j){
  return j.id===E.multi.meuId; })[0];
 if(!eu||eu.bot) return;
 if(obterProgresso().ultimaPartidaPontuada===p.id){
  E.progressoSalvoPartida=p.id; return; // reconectar no fim nao dobra
 }
 E.progressoSalvoPartida=p.id;
 var venci=(p.vencedor==='cidadaos'&&E.segredo.papel==='cidadao')||
  (p.vencedor==='infiltrados'&&E.segredo.papel==='infiltrado');
 var prog=obterProgresso();
 prog.tentativas=(prog.tentativas||0)+1;
 prog.pontos=(prog.pontos||0)+(venci?1:0);
 if(venci){
  prog.concluiu=(prog.concluiu||0)+1;
  if(E.segredo.papel==='cidadao')
   prog.vitoriasCidadao=(prog.vitoriasCidadao||0)+1;
  else prog.vitoriasInfiltrado=(prog.vitoriasInfiltrado||0)+1;
 }
 prog.ultimaPartidaPontuada=p.id;
 salvarProgresso(prog);
}

// Relógio do anfitrião/solo: prazos, bots descrevendo e votando.
function tick(){
 if(!E) return;
 aplicarMudoMicrofone();
 atualizarTempoTela();
 if(E.modo==='bloqueado'){
  var relogio=document.getElementById('ji-bloqueio-tempo');
  if(relogio) relogio.textContent=
   formatarRestante(E.avaliacao.bloqueadoAte-Date.now());
  if(!bloqueadoAgora()&&
     Date.now()-E.avaliacao.ultimaVerificacao>3000)
   verificarStatusAvaliacao();
  return;
 }
 // Se as 10 denúncias fecharem enquanto joga/espera na sala, o
 // bloqueio entra sem esperar reabrir o jogo (na tela final não
 // arranca a pessoa: aplicarStatusAvaliacao respeita o fim).
 if(E.avaliacao.estado==='pronto'&&
    Date.now()-E.avaliacao.ultimaVerificacao>30000)
  verificarStatusAvaliacao();
 if(E.pausado&&!E.multi.ativo) return;
 if(!E.partida||(E.multi.ativo&&!E.multi.host)) return;
 var p=E.partida, agora=Date.now();
 if(p.fase==='sorteio'){
  if(agora>=p.prazoFim){
   p.fase='palavra';
   p.prazoFim=Date.now()+TEMPO_PALAVRA*1000;
   publicarEstado(); desenhar(); salvarSnapshot();
  }
 }else if(p.fase==='palavra'){
  var faltam=p.jogadores.filter(function(j){ return !j.pronto; });
  if(!faltam.length||agora>=p.prazoFim) iniciarRodadaDescricao();
 }else if(p.fase==='descricao'){
  var atual=jogadorPartida(turnoAtualId());
  if(atual&&atual.bot&&agora>=atual.botAcaoEm)
   registrarDescricao(atual.id,descricaoDoBot(atual));
  else if(agora>=p.prazoFim&&atual)
   registrarDescricao(atual.id,'');
 }else if(p.fase==='votacao'){
  var votou=false;
  vivos().forEach(function(j){
   if(j.bot&&!p.votos[j.id]&&agora>=j.botAcaoEm){
    p.votos[j.id]=votoDoBot(j); votou=true;
   }
  });
  // bots com poder usam às vezes: anjo protege, sacrifício se
  // entrega quando está recebendo votos (ou raramente do nada)
  vivos().forEach(function(j){
   if(!j.bot||agora<(j.botPoderEm||0)) return;
   if(j.poder==='anjo'&&!p.protecaoId&&vivos().length>=4&&
      Math.random()<0.8){
    registrarProtecao(j.id,protecaoDoBot(j));
   }else if(j.poder==='sacrificio'&&!j.poderUsado&&
      !p.sacrificioId){
    var votosNele=Object.keys(p.votos).filter(function(id){
     return p.votos[id]===j.id; }).length;
    if((votosNele>=2&&Math.random()<0.7)||Math.random()<0.04)
     registrarSacrificio(j.id);
   }
  });
  var faltamVotos=vivos().filter(function(j){ return !p.votos[j.id]; });
  if(!faltamVotos.length||agora>=p.prazoFim) iniciarComputacao();
  else if(votou){ publicarEstado(); desenhar(); }
 }else if(p.fase==='chamada'){
  if(agora>=p.prazoFim) iniciarVotacao();
 }else if(p.fase==='computando'){
  if(agora>=p.prazoFim) apurarVotos();
 }else if(p.fase==='resultado'){
  if(agora>=p.prazoFim) avancarDepoisDoResultado();
 }
}
function atualizarTempoTela(){
 var tempo=document.getElementById('ji-tempo');
 if(!tempo||!E) return;
 var fim=0;
 if(E.partida&&(E.multi.host||!E.multi.ativo)) fim=E.partida.prazoFim;
 else if(E.publica&&E.publica.prazoSegundos&&E.publicaRecebidaEm)
  fim=E.publicaRecebidaEm+E.publica.prazoSegundos*1000;
 if(!fim){ tempo.textContent='–'; return; }
 if(E.pausado&&!E.multi.ativo&&E.prazoCongelado!==null){
  tempo.textContent=Math.ceil(E.prazoCongelado/1000)+'s';
  return;
 }
 tempo.textContent=Math.max(0,Math.ceil((fim-Date.now())/1000))+'s';
}

// ===== Sala multiplayer (Supabase Realtime broadcast + presence) =====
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
 if(total>=8) return '8 de 8 dentro · lotada';
 return total+' de 8 dentro';
}
// Presença das 4 salas padrão, só para mostrar quantos estão dentro.
// Observa sem anunciar presença, para não contar como jogador.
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
   canal=cliente.channel('infiltrado-'+sala.codigo,{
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
    'ji-sala-padrao-'+sala.codigo+'-dentro');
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
// Lista de salas criadas abertas online: o anfitrião anuncia a sala
// neste canal enquanto ela estiver aberta; quem está na tela inicial
// só observa e entra com um toque. As 4 padrão não entram na lista,
// porque já aparecem em cima.
function garantirDiretorioSalas(){
 if(!E) return null;
 if(!E.diretorio)
  E.diretorio={canal:null,conectado:false,salas:[],anunciando:false};
 if(E.diretorio.canal) return E.diretorio;
 var cliente=obterSupabase(), usuario=obterUsuario();
 if(!cliente||!usuario||!usuario.id) return E.diretorio;
 var sessao=E, canal;
 try{
  canal=cliente.channel('infiltrado-salas-abertas',{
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
   tamanhoSala:p.tamanhoSala||8,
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
 var botao=document.getElementById('ji-botao-salas');
 if(botao) botao.textContent='🔍 Pesquisar sala'+
  (salas.length?' ('+salas.length+')':'')+
  (E.mostrarSalasAbertas?' ▴':' ▾');
 var lista=document.getElementById('ji-salas-abertas');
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
  lista.appendChild(el('p','ji-texto',
   'Nenhuma sala aberta agora. Crie a sua aqui embaixo e ela '+
   'aparece nesta lista para os outros entrarem. 🙏'));
  return;
 }
 salas.forEach(function(sala){
  var botao=el('button','ji-sala-aberta');
  botao.type='button';
  var cresce=el('span','ji-cresce');
  cresce.appendChild(el('b','','🚪 Sala de '+sala.anfitriao));
  cresce.appendChild(el('span','',
   sala.dentro+' de '+sala.tamanhoSala+' dentro · '+
   (sala.fase==='lobby'?'esperando jogadores':'jogando agora')));
  botao.appendChild(cresce);
  botao.appendChild(el('span','ji-sala-entrar','Entrar'));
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
 // Sala padrão: ninguém é dono; a primeira pessoa vira anfitriã.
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
  E.segredo=restaurar.segredo||null;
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
  E.partida=null; E.publica=null; E.segredo=null;
  E.modo='lobby';
 }
 E.avisoSala='Falando com o servidor da Rede... 🙏';
 desenhar();
 var canal;
 try{
  canal=cliente.channel('infiltrado-'+codigo,{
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
  E.publica=msg&&msg.payload;
  E.publicaRecebidaEm=Date.now();
  E.modo='partida';
  desenhar(); registrarProgressoFim();
 });
 canal.on('broadcast',{event:'segredo'},function(msg){
  var p=msg&&msg.payload;
  if(E!==sessao||!p||p.para!==E.multi.meuId) return;
  E.segredo=decodificarSegredo(p.dados);
  desenhar();
 });
 canal.on('broadcast',{event:'acao'},function(msg){
  if(E!==sessao||!E.multi.host) return;
  receberAcao(msg&&msg.payload);
 });
 canal.on('broadcast',{event:'lobby'},function(msg){
  var p=msg&&msg.payload;
  if(E!==sessao||E.multi.host||!p) return;
  if(p.de&&E.multi.hostId&&p.de!==E.multi.hostId) return;
  if(p.tamanhoSala) E.tamanhoSala=Math.max(3,Math.min(8,p.tamanhoSala));
  if(typeof p.completarBots==='boolean') E.completarBots=p.completarBots;
  if(E.modo==='lobby') desenhar();
 });
 canal.on('broadcast',{event:'chat-sala'},function(msg){
  if(E===sessao) receberChatSalaPadrao(msg&&msg.payload);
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
       E.partida=null; E.publica=null; E.segredo=null;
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
 // Dois clicaram no mesmo assento: fica quem sentou primeiro.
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
 // Dois anfitriões ao mesmo tempo (entraram juntos numa sala
 // padrão): fica o mais antigo, o outro volta a ser convidado.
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
  // anfitrião apareceu depois de mim: peço o estado da partida
  if(E.multi.conectado&&
     E.multi.estadoPedidoPara!==hostAtual.id){
   E.multi.estadoPedidoPara=hostAtual.id;
   enviarMulti('acao',{tipo:'pedir-estado',de:E.multi.meuId});
  }
 }
 // anfitrião saiu no meio da partida: a partida dele acaba; o mais
 // antigo da sala vira anfitrião e pode começar outra no lobby.
 if(hostAntes&&hostAntes!==E.multi.meuId&&
    !lista.some(function(p){ return p.id===hostAntes; })&&
    E.modo==='partida'&&E.publica&&E.publica.fase!=='fim'){
  E.partida=null; E.publica=null; E.segredo=null;
  E.modo='lobby';
  E.avisoSala='O anfitrião saiu e a partida acabou. Quem ficou pode começar outra aqui. 🙏';
 }
 // Sala sem anfitrião (sala padrão vazia ou anfitrião saiu do
 // lobby): depois de um instante, o mais antigo vira anfitrião.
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
 // quem chega depois pede o estado atual da partida
 if(E.multi.host&&E.partida) publicarEstado();
 if(E.multi.host) anunciarSalaAberta();
 if(E.modo==='lobby') desenhar();
 else atualizarQuemFalando();
}
function receberAcao(p){
 if(!p||!p.de) return;
 if(p.tipo==='pedir-estado'){
  if(E.partida){
   publicarEstado();
   var jogador=jogadorPartida(p.de);
   if(jogador&&!jogador.bot)
    enviarMulti('segredo',{para:jogador.id,
     dados:codificarSegredo(jogador.papel,jogador.palavra,
      jogador.poder,jogador.poderUsado)});
  }
  return;
 }
 if(!E.partida) return;
 if(p.tipo==='pronto'){
  var j=jogadorPartida(p.de);
  if(j){ j.pronto=true; publicarEstado(); desenhar(); }
 }else if(p.tipo==='descricao'){
  registrarDescricao(p.de,p.texto);
 }else if(p.tipo==='voto'){
  registrarVoto(p.de,p.alvo);
 }else if(p.tipo==='protecao'){
  registrarProtecao(p.de,p.alvo);
 }else if(p.tipo==='sacrificio'){
  registrarSacrificio(p.de);
 }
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
  return p.sentado&&p.assento>=1&&p.assento<=8;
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
 desenhar();
}
function comecarPartidaSala(){
 garantirPodeJogar(function(pode){
  if(pode) comecarPartidaSalaInterno();
 });
}
function comecarPartidaSalaInterno(){
 if(!E.multi.host) return;
 var emojis=['😀','😎','🤠','🥸','😇','🤓','🦸','🧕'];
 var jogadores=sentadosDaSala().slice(0,E.tamanhoSala)
  .map(function(p){
   return novoJogador(p.id,p.nome,emojis[(p.assento-1)%8],
    false,p.assento);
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
 if(jogadores.length<3){
  E.avisoSala='Precisa de pelo menos 3 jogadores sentados. Ligue "completar com bots" ou espere mais gente sentar.';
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
 E.modo='partida';
 jogadores=embaralhar(jogadores);
 jogadores.forEach(function(j,i){ j.numero=i+1; });
 comecarPartida(jogadores);
}
function acaoMinha(tipo,extra){
 // anfitrião/solo aplica direto; convidado manda para o anfitrião
 if(E.multi.ativo&&!E.multi.host){
  var payload={tipo:tipo,de:E.multi.meuId};
  if(extra) for(var k in extra) payload[k]=extra[k];
  enviarMulti('acao',payload);
  return;
 }
 if(tipo==='pronto'){
  var j=jogadorPartida(E.multi.meuId);
  if(j){ j.pronto=true; publicarEstado(); desenhar(); salvarSnapshot(); }
 }else if(tipo==='descricao'){
  registrarDescricao(E.multi.meuId,extra&&extra.texto);
 }else if(tipo==='voto'){
  registrarVoto(E.multi.meuId,extra&&extra.alvo);
 }else if(tipo==='protecao'){
  registrarProtecao(E.multi.meuId,extra&&extra.alvo);
 }else if(tipo==='sacrificio'){
  registrarSacrificio(E.multi.meuId);
 }
}

// ===== Voz entre jogadores da sala (WebRTC, igual ao Noé) =====
var STUN_VOZ=[{urls:'stun:stun.l.google.com:19302'},
 {urls:'stun:stun1.l.google.com:19302'}];
// Regra de David: ninguém fala junto. Na partida, o microfone só
// transmite na vez da pessoa (20s da descrição); fora da vez fica
// mudo sozinho, mesmo ativado — ela só ouve. Votação, computando,
// resultado e fim também mudos. No lobby pode conversar livre.
// Quem desligou de propósito continua desligado na vez.
function minhaVezDeFalar(){
 if(!E||E.modo!=='partida'||!E.publica) return false;
 var publica=E.publica;
 if(publica.fase!=='descricao') return false;
 if(publica.ordem[publica.turno]!==E.multi.meuId) return false;
 var eu=publica.jogadores.filter(function(j){
  return j.id===E.multi.meuId; })[0];
 return !!(eu&&eu.vivo);
}
function podeTransmitirVoz(){
 if(!E||!E.voz.ligado) return false;
 if(E.modo!=='partida'||!E.publica) return true; // lobby livre
 return minhaVezDeFalar();
}
function aplicarMudoMicrofone(){
 if(!E||!E.voz) return false;
 var transmitir=podeTransmitirVoz();
 var chave=transmitir+'|'+E.voz.ligado+'|'+E.modo+'|'+
  (E.publica?E.publica.fase+'/'+E.publica.turno:'');
 if(E.voz._mudoChave===chave&&E.voz.stream) return transmitir;
 E.voz._mudoChave=chave;
 E.voz.transmitindo=transmitir;
 if(E.voz.stream){
  E.voz.stream.getAudioTracks().forEach(function(trilha){
   trilha.enabled=transmitir;
  });
 }
 if(!transmitir&&E.voz.falando[E.multi.meuId]){
  E.voz.falando[E.multi.meuId]=false;
  atualizarQuemFalando();
 }
 atualizarBotaoMicrofone();
 return transmitir;
}
function textoBotaoMicrofone(){
 if(!E||!E.voz.ligado) return '🎙️ Ativar microfone';
 if(E.modo==='partida'&&E.publica&&!minhaVezDeFalar())
  return '🤐 Microfone ativado (mudo até sua vez) — tocar desliga';
 if(minhaVezDeFalar()) return '🎤 Sua vez: microfone aberto — tocar desliga';
 return '🔇 Desligar microfone';
}
function avisarVoz(texto){
 var aviso=document.getElementById('ji-voz-aviso');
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
 var mic=document.getElementById('ji-microfone');
 if(!mic||!E) return;
 // Sem botão solto no topo: microfone mora no menu ☰. O botão
 // fica escondido, só guardando o estado (ligado/mudo/vez).
 mic.style.display='none';
 var transmitindo=!!E.voz.transmitindo;
 var mudoNaPartida=!!(E.voz.ligado&&E.modo==='partida'&&
  E.publica&&!transmitindo);
 mic.textContent=!E.voz.ligado?'🔇':(mudoNaPartida?'🤐':'🎙️');
 mic.classList.toggle('ji-mic-ligado',!!(E.voz.ligado&&transmitindo));
 mic.classList.toggle('ji-mic-mudo',mudoNaPartida);
 mic.classList.toggle('ji-mic-vez',!!(E.voz.ligado&&minhaVezDeFalar()));
 mic.setAttribute('aria-pressed',E.voz.ligado?'true':'false');
 mic.setAttribute('aria-label',textoBotaoMicrofone());
 mic.title=textoBotaoMicrofone();
 var menu=document.getElementById('ji-menu');
 if(menu){
  menu.classList.toggle('ji-menu-vez',!!(E.voz.ligado&&minhaVezDeFalar()));
  menu.title=minhaVezDeFalar()?
   (E.voz.ligado?'Sua vez: microfone aberto 🎤':
    'Sua vez de falar (microfone desligado)'):
   'Menu';
 }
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
   E.voz.pedindo=false; E.voz.stream=stream; E.voz._mudoChave=null;
   E.voz.analisadorLocal=null; E.voz.ligado=true;
   aplicarMudoMicrofone(); anunciarPresenca(); monitorarNivelVoz();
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
   avisarVoz(E.modo==='partida'&&E.publica&&!minhaVezDeFalar()?
    '🤐 Microfone ativado: na partida ele abre só na sua vez.':
    '🎙️ Microfone ligado: quem está na sala ouve você.');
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
 E.voz.ligado=false; E.voz.transmitindo=false;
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
 E.voz.ligado=false; E.voz.transmitindo=false;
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
  var meuNivel=(E.voz.ligado&&E.voz.transmitindo&&E.voz.stream)?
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
 var mic=document.getElementById('ji-microfone');
 if(mic) mic.classList.toggle('ji-falando',
  !!E.voz.falando[E.multi.meuId]);
 document.querySelectorAll('[data-ji-jogador]').forEach(function(elm){
  elm.classList.toggle('falando',
   !!E.voz.falando[elm.getAttribute('data-ji-jogador')]);
 });
}

// ===== Tela =====
function linhaBotoes(caixa,botoes){
 var linha=el('div','ji-linha-botoes');
 botoes.forEach(function(b){
  var botao=el('button',b.classe,b.texto); botao.type='button';
  if(b.id) botao.id=b.id;
  if(b.desabilitado) botao.disabled=true;
  botao.onclick=b.fn;
  linha.appendChild(botao);
 });
 caixa.appendChild(linha);
 return linha;
}
function caixaJogador(publica,j,lado){
 var turnoId=publica.fase==='descricao'?
  publica.ordem[publica.turno]:null;
 var caixa=el('div','ji-jogador'+(j.vivo?'':' fora')+
  (j.id===turnoId?' vez':'')+(lado==='dir'?' lado-dir':''));
 caixa.setAttribute('data-ji-jogador',j.id);
 var votosPublicos=publica.votos||{};
 var meuVoto=votosPublicos[E.multi.meuId]||E.meuVoto||null;
 var euNaPartida=publica.jogadores.filter(function(x){
  return x.id===E.multi.meuId; })[0];
 var podeVotar=publica.fase==='votacao'&&j.vivo&&
  j.id!==E.multi.meuId&&euNaPartida&&euNaPartida.vivo&&!meuVoto;
 var avatar=el(podeVotar?'button':'div',
  'ji-avatar'+(podeVotar?' ji-votavel':'')+
  (meuVoto===j.id?' ji-meu-voto':''),j.emoji);
 if(podeVotar){
  avatar.type='button';
  avatar.setAttribute('aria-label',
   'Votar em '+j.nome+' (assento '+(j.numero||'')+')');
  avatar.onclick=function(){
   E.meuVoto=j.id;
   acaoMinha('voto',{alvo:j.id});
   desenhar();
  };
 }
 avatar.appendChild(el('span','ji-num',String(j.numero||'')));
 if(publica.fase==='votacao'||publica.fase==='computando'){
  var votantes=publica.jogadores.filter(function(x){
   return votosPublicos[x.id]===j.id;
  }).sort(function(a,b){ return (a.numero||99)-(b.numero||99); });
  if(votantes.length){
   var selinhos=el('span','ji-votos-recebidos');
   votantes.forEach(function(x){
    selinhos.appendChild(el('span',
     'ji-voto-selo'+(x.id===E.multi.meuId?' meu':''),
     String(x.numero||'')));
   });
   avatar.appendChild(selinhos);
  }
 }
 caixa.appendChild(avatar);
 caixa.appendChild(el('div','ji-nome',
  j.nome+(j.id===E.multi.meuId?' (você)':'')+(j.bot?' 🤖':'')));
 if(j.id===turnoId)
  caixa.appendChild(el('span','ji-selo ji-selo-vez',
   j.id===E.multi.meuId?'🎤 sua vez':'🎤 falando'));
 else if(j.papel)
  caixa.appendChild(el('span','ji-selo '+j.papel,
   j.papel==='cidadao'?'Cidadão':'Infiltrado'));
 else if(publica.fase==='votacao'&&j.vivo)
  caixa.appendChild(el('span','ji-selo '+(j.votou?'cidadao':'infiltrado'),
   j.votou?'✓ votou':'votando...'));
 else if(publica.fase==='palavra'&&j.pronto)
  caixa.appendChild(el('span','ji-selo cidadao','✓ pronto'));
 return caixa;
}
function desenharJogadores(corpo,publica){
 // Partida padrao (David, 27/12): grade de jogadores,
 // quem fala destacado e selo de voto na foto.
 var porNumero=publica.jogadores.slice().sort(function(a,b){
  return (a.numero||99)-(b.numero||99); });
 var grade=el('div','ji-grade-jogadores');
 grade.id='ji-grade-jogadores';
 porNumero.forEach(function(j){
  grade.appendChild(caixaJogador(publica,j));
 });
 corpo.appendChild(grade);
}
function sairSalaPadrao(){
 sairDaSala(); E.modo='inicio'; E.avisoSala=''; desenhar();
}
function desenharTopoSalaPadrao(corpo){
 var caixa=el('div','ji-sala-padrao-wrap');
 var topo=el('div','ji-sala-topo');
 var voltar=el('button','ji-sala-btn','‹');
 voltar.type='button';
 voltar.setAttribute('aria-label','Voltar, sair da sala');
 voltar.onclick=function(){ sairSalaPadrao(); };
 var titulo=el('div','ji-sala-titulo');
 titulo.appendChild(el('b','',TITULO));
 titulo.appendChild(el('span','ji-sala-slogan',SLOGAN));
 var config=el('button','ji-sala-btn','⚙️');
 config.type='button';
 config.setAttribute('aria-label',
  'Configuração: microfone, louvor, regras e sair');
 config.onclick=function(){ abrirMenu(); };
 topo.append(voltar,titulo,config);
 caixa.appendChild(topo);
 var nome=E.multi.nomeSala||
  (E.multi.codigo?('Sala '+E.multi.codigo):'Sua sala');
 var pilula=el('div','ji-sala-pill');
 pilula.appendChild(el('span','',
  '👥 '+nome+' · aguardando a galera'));
 caixa.appendChild(pilula);
 corpo.appendChild(caixa);
}
function chatSalaPadrao(){
 if(!E.chatSala||E.chatSalaCodigo!==E.multi.codigo){
  E.chatSala=[]; E.chatSalaCodigo=E.multi.codigo;
  E.rascunhoChatSala=''; E.chatSalaAviso='';
 }
 return E.chatSala;
}
function ofensaChatSala(texto){
 if(typeof contemPalavrao==='function'){
  try{ return !!contemPalavrao(texto); }catch(e){}
 }
 var limpo=' '+String(texto||'').toLowerCase()
  .normalize('NFD').replace(/[\u0300-\u036f]/g,'')
  .replace(/[^a-z0-9]/g,'')+' ';
 return ['porra','caralho','merda','puta','foda',
  'buceta','cacete','babaca','otario','vagabunda',
  'piranha'].some(function(palavra){
   return limpo.indexOf(palavra)>=0; });
}
function receberChatSalaPadrao(p){
 if(!p||!p.id||p.de===E.multi.meuId) return;
 var presenca=E.multi.presenca.filter(function(x){
  return x.id===String(p.de); })[0];
 if(!presenca) return;
 var texto=String(p.texto||'').trim().slice(0,240);
 if(!texto||ofensaChatSala(texto)) return;
 var lista=chatSalaPadrao();
 if(lista.some(function(m){ return m.id===p.id; })) return;
 lista.push({id:String(p.id),de:String(p.de),
  nome:presenca.nome||'Jogador',texto:texto});
 if(lista.length>60) E.chatSala=lista.slice(-60);
 atualizarChatSalaPadrao();
}
function atualizarChatSalaPadrao(){
 var caixa=document.getElementById('ji-chat-sala-msgs');
 if(!caixa||!E) return;
 caixa.innerHTML='';
 var msgs=chatSalaPadrao().slice(-8);
 if(!msgs.length) caixa.appendChild(el('div',
  'ji-chat-sala-vazio',
  'Sem mensagens ainda.'));
 msgs.forEach(function(msg){
  var balao=el('div','ji-chat-sala-msg'+
   (msg.de===E.multi.meuId?' minha':''));
  balao.appendChild(el('b','',msg.nome+': '));
  balao.appendChild(document.createTextNode(msg.texto));
  caixa.appendChild(balao);
 });
 caixa.scrollTop=caixa.scrollHeight;
 var aviso=document.getElementById('ji-chat-sala-aviso');
 if(aviso) aviso.textContent=E.chatSalaAviso||'';
}
function desenharChatSalaPadrao(caixa){
 chatSalaPadrao();
 var cartao=el('div','ji-chat-sala');
 /*limpo: chat da sala sem titulo*/
 var msgs=el('div','ji-chat-sala-msgs');
 msgs.id='ji-chat-sala-msgs';
 cartao.appendChild(msgs);
 var aviso=el('div','ji-chat-sala-aviso');
 aviso.id='ji-chat-sala-aviso';
 cartao.appendChild(aviso);
 var barra=el('div','ji-chat-sala-barra');
 var campo=document.createElement('input');
 campo.id='ji-chat-sala-campo'; campo.name='mensagem-sala';
 campo.type='text'; campo.maxLength=240;
 campo.placeholder='Escrever...';
 campo.setAttribute('autocomplete','off');
 campo.setAttribute('autocorrect','off');
 campo.setAttribute('spellcheck','false');
 campo.setAttribute('aria-autocomplete','none');
 campo.setAttribute('data-form-type','other');
 campo.setAttribute('enterkeyhint','send');
 campo.value=E.rascunhoChatSala||'';
 campo.oninput=function(){
  E.rascunhoChatSala=campo.value; };
 var enviar=el('button','ji-chat-sala-enviar','➤');
 enviar.type='button';
 enviar.setAttribute('aria-label','Enviar mensagem');
 function mandar(){
  var texto=String(campo.value||'').trim().slice(0,240);
  if(!texto) return;
  if(ofensaChatSala(texto)){
   E.chatSalaAviso='Aqui é uma comunidade cristã: essa '+
    'mensagem tem palavra imprópria e não foi enviada. 🙏';
   atualizarChatSalaPadrao(); return;
  }
  E.chatSalaAviso='';
  var msg={id:E.multi.meuId+'-'+Date.now(),
   de:E.multi.meuId,texto:texto};
  chatSalaPadrao().push({id:msg.id,de:msg.de,
   nome:E.multi.meuNome||meuNome(),texto:texto});
  enviarMulti('chat-sala',msg);
  campo.value=''; E.rascunhoChatSala='';
  atualizarChatSalaPadrao();
 }
 enviar.onclick=mandar;
 campo.addEventListener('keydown',function(e){
  if(e.key==='Enter') mandar(); });
 var mic=el('button','ji-chat-sala-mic',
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
 // 4 assentos de cada lado; clicar num vazio senta, clicar no
 // seu levanta. Sala lotada: acompanha em tempo real e pode sair.
 var mesa=el('div','ji-mesa ji-mesa-redonda');
 var esquerda=el('div','ji-coluna-assentos');
 var direita=el('div','ji-coluna-assentos');
 for(var numero=1;numero<=8;numero++){
  (function(numero){
   var ocupante=E.multi.presenca.filter(function(p){
    return p.sentado&&p.assento===numero; })[0];
   var meu=!!(ocupante&&ocupante.id===E.multi.meuId);
   var fechado=numero>E.tamanhoSala;
   var botao=el('button','ji-assento'+
    (ocupante?'':' vazio')+(meu?' meu':''));
   botao.type='button';
   botao.disabled=!E.multi.conectado||fechado||
    (!!ocupante&&!meu);
   botao.setAttribute('aria-label',ocupante?
    ('Assento '+numero+': '+ocupante.nome+
     (meu?' (você, toque para levantar)':'')):
    ('Assento '+numero+' vazio, toque para sentar'));
   var avatar=el('div','ji-avatar',
    ocupante?'😀':(fechado?'🔒':'+'));
   avatar.appendChild(el('span','ji-num',String(numero)));
   botao.appendChild(avatar);
   botao.appendChild(el('div','ji-nome',
    ocupante?ocupante.nome+(meu?' (você)':'')+
     (ocupante.host?' 👑':'')+(ocupante.voz?' 🎙️':''):
    fechado?'fechado':'aguardando'));
   botao.dataset.assento=String(numero);
   botao.appendChild(el('span','ji-assento-status'+
    (ocupante?' pronto':fechado?' fechado':''),
    ocupante?'✓ pronto':fechado?'fechado':'+ sentar'));
   botao.onclick=function(){ alternarAssento(numero); };
   (numero<=4?esquerda:direita).appendChild(botao);
  })(numero);
 }
 var centro=el('div','ji-centro-mesa');
 centro.appendChild(document.createTextNode('🕵️'));
 centro.appendChild(el('span','','SALA'));
 mesa.append(esquerda,centro,direita);
 corpo.appendChild(mesa);
}
function abrirLivroDicas(){
 var publica=E.publica; if(!publica) return;
 var rodada=E.livroRodada||publica.rodada;
 if(rodada>publica.rodada) rodada=publica.rodada;
 E.livroRodada=rodada;
 var caixa=caixaPainel();
 caixa.appendChild(el('h3','','📙 Dicas por rodada'));
 var chips=el('div','ji-chips');
 for(var r=1;r<=publica.rodada;r++){
  (function(r){
   var chip=el('button','ji-chip'+(r===rodada?' ativo':''),
    'Rodada '+r);
   chip.type='button';
   chip.onclick=function(){ E.livroRodada=r; abrirLivroDicas(); };
   chips.appendChild(chip);
  })(r);
 }
 caixa.appendChild(chips);
 var lista=el('div','ji-chat ji-livro-lista');
 var dicas=publica.descricoes.filter(function(d){
  return (d.rodada||1)===rodada; });
 if(!dicas.length)
  lista.appendChild(el('div','ji-msg','Nenhuma dica nesta rodada ainda.'));
 dicas.forEach(function(d){
  var msg=el('div','ji-msg');
  msg.appendChild(el('b','',d.nome+': '));
  msg.appendChild(document.createTextNode(d.texto));
  lista.appendChild(msg);
 });
 caixa.appendChild(lista);
 linhaBotoes(caixa,[{texto:'Fechar',classe:'ji-azul',
  fn:function(){ fecharPainel(); }}]);
}
function desenharChat(corpo,publica){
 // Embaixo: faixa com a última pista e, no canto, livrinho 📙 e
 // botão redondo de chat 💬 juntinhos (exemplo de David).
 // Na minha vez, o 💬 abre o campo para escrever a pista (teclado);
 // fora da vez, abre/recolhe as pistas da rodada.
 var wrap=el('div','ji-chat-wrap');
 var atuais=publica.descricoes.filter(function(d){
  return (d.rodada||1)===publica.rodada; });
 var total=atuais.length;
 var ultima=total?atuais[total-1]:null;
 var minhaVez=publica.fase==='descricao'&&
  publica.ordem[publica.turno]===E.multi.meuId;
 if(!minhaVez) E.escrevendo=false;
 if(minhaVez&&E.escrevendo){
  var entrada=el('div','ji-entrada');
  var campo=document.createElement('input');
  campo.id='ji-descricao';
  campo.name='pista-jogo';
  campo.type='text';
  campo.maxLength=140;
  campo.placeholder='Descreva sem falar a palavra...';
  // Anti "senha salva" do Android: atributos completos desde a
  // criacao + somente leitura ate o foco (libera logo apos focar,
  // para o teclado abrir sem o gerenciador de senhas oferecer).
  campo.setAttribute('autocomplete','off');
  campo.setAttribute('autocorrect','off');
  campo.setAttribute('autocapitalize','sentences');
  campo.setAttribute('spellcheck','false');
  campo.setAttribute('aria-autocomplete','none');
  campo.setAttribute('data-form-type','other');
  campo.setAttribute('data-lpignore','true');
  campo.setAttribute('data-1p-ignore','true');
  campo.setAttribute('data-bwignore','true');
  campo.setAttribute('enterkeyhint','send');
  campo.readOnly=true;
  campo.addEventListener('focus',function(){
   setTimeout(function(){ campo.readOnly=false; },60);
  });
  campo.addEventListener('pointerdown',function(){
   setTimeout(function(){ campo.readOnly=false; },60);
  });
  campo.value=E.rascunho||'';
  campo.addEventListener('input',function(){ E.rascunho=campo.value; });
  var enviar=el('button','ji-verde','Enviar');
  enviar.type='button';
  enviar.style.cssText='border:0;border-radius:999px;padding:11px 18px;color:#fff;cursor:pointer;flex:none';
  var mandar=function(){
   var texto=campo.value.trim();
   if(!texto){ campo.focus(); return; }
   E.rascunho=''; E.escrevendo=false;
   acaoMinha('descricao',{texto:texto});
  };
  enviar.onclick=mandar;
  campo.addEventListener('keydown',function(e){
   if(e.key==='Enter') mandar();
  });
  var pular=el('button','ji-pular-mini','Pular ⏭️');
  pular.type='button';
  pular.onclick=function(){
   E.rascunho=''; E.escrevendo=false;
   acaoMinha('descricao',{texto:'(passou a vez ⏭️)'});
  };
  entrada.append(campo,enviar,pular);
  wrap.appendChild(entrada);
  setTimeout(function(){ try{ campo.focus(); }catch(e){} },60);
 }else if(E.chatAberto){
  var chat=el('div','ji-chat');
  if(!atuais.length)
   chat.appendChild(el('div','ji-msg','Nenhuma pista nesta rodada ainda.'));
  atuais.slice(-14).forEach(function(d){
   var msg=el('div','ji-msg');
   msg.append(el('b','',d.nome+': '),document.createTextNode(d.texto));
   chat.appendChild(msg);
  });
  wrap.appendChild(chat);
  setTimeout(function(){ chat.scrollTop=chat.scrollHeight; },0);
 }
 var linhaChat=el('div','ji-chat-linha');
 var previa=el('div','ji-msg ji-chat-previa');
 if(ultima){
  previa.appendChild(el('b','',ultima.nome+': '));
  previa.appendChild(document.createTextNode(ultima.texto));
 }else{
  previa.textContent=minhaVez?
   '🎤 Sua vez: toque no 💬 para escrever.':
   '💬 As pistas aparecem aqui.';
 }
 linhaChat.appendChild(previa);
 var livro=el('button','ji-btn-chat-redondo','📙');
 livro.type='button';
 livro.setAttribute('aria-label','Dicas das rodadas');
 livro.title='Dicas das rodadas';
 livro.onclick=function(){ abrirLivroDicas(); };
 linhaChat.appendChild(livro);
 var botao=el('button','ji-btn-chat-redondo','💬');
 botao.type='button';
 botao.setAttribute('aria-label',minhaVez?
  'Escrever minha pista':'Ver as pistas da rodada');
 botao.setAttribute('aria-expanded',
  (minhaVez?E.escrevendo:E.chatAberto)?'true':'false');
 if(total) botao.appendChild(el('span','ji-chat-contagem',String(total)));
 botao.onclick=function(){
  if(minhaVez) E.escrevendo=!E.escrevendo;
  else E.chatAberto=!E.chatAberto;
  desenhar();
 };
 linhaChat.appendChild(botao);
 wrap.appendChild(linhaChat);
 corpo.appendChild(wrap);
 return wrap;
}
function atualizarBotaoMusica(){
 var b=document.getElementById('ji-musica'); if(!b) return;
 var estado=null;
 try{ estado=window.RC_MIDIA?window.RC_MIDIA.estadoAtual():null; }catch(e){}
 b.textContent=estado&&estado.tocando?'⏸️':'🎵';
 b.style.opacity=estado?'1':'.55';
 b.title=estado?(estado.tocando?'Pausar o louvor':'Retomar o louvor'):
  'Nenhum louvor tocando';
}
function desenhar(){
 if(!E||!E.corpo) return;
 aplicarMudoMicrofone();
 var corpo=E.corpo;
 corpo.innerHTML='';
 var tela=document.getElementById('ji-tela');
 if(tela){
  var fim=E.modo==='partida'&&!!E.publica&&E.publica.fase==='fim';
  tela.classList.toggle('inimigo-venceu',
   fim&&E.publica.vencedor==='infiltrados');
  tela.classList.toggle('cidadaos-venceram',
   fim&&E.publica.vencedor==='cidadaos');
 }
 atualizarBotaoMicrofone();
 atualizarBotaoMusica();
 var tituloTopo=document.getElementById('ji-titulo-topo');
 var semTitulo=E.modo==='partida'&&
  !(E.publica&&E.publica.fase==='fim');
 if(tituloTopo) tituloTopo.style.display=semTitulo?'none':'';
 var topoEl=document.querySelector('.ji-topo');
 if(topoEl) topoEl.classList.toggle('sem-titulo',semTitulo);
 if(E.modo==='bloqueado') return desenharBloqueado(corpo);
 if(E.modo==='verificando'){
  var esperaStatus=el('div','ji-cartao');
  esperaStatus.appendChild(el('h3','','🕵️ '+TITULO));
  esperaStatus.appendChild(el('p','ji-texto','Conferindo... 🙏'));
  corpo.appendChild(esperaStatus);
  return;
 }
 if(E.modo==='inicio') return desenharInicio(corpo);
 if(E.modo==='lobby') return desenharLobby(corpo);
 return desenharPartida(corpo);
}
function desenharInicio(corpo){
 // Rede/canal nunca pode derrubar a tela: sem isso, um erro aqui
 // deixava o corpo vazio na primeira entrada.
 try{ garantirObservadoresSalas(); }catch(e){}
 try{ garantirDiretorioSalas(); }catch(e){}
 var cartao=el('div','ji-cartao ji-inicio ji-inicio-limpo');
 var topoInicio=el('div','ji-inicio-topo-limpo');
 var voltarInicio=el('button','ji-inicio-btn','‹');
 voltarInicio.type='button';
 voltarInicio.setAttribute('aria-label','Voltar');
 voltarInicio.onclick=function(){
  if(typeof sairDoJogo==='function') sairDoJogo();
  else fecharInterno(true); };
 var configInicio=el('button','ji-inicio-btn','⚙️');
 configInicio.type='button';
 configInicio.setAttribute('aria-label',
  'Configuração: microfone, louvor, regras e sair');
 configInicio.onclick=function(){ abrirMenu(); };
 topoInicio.append(voltarInicio,configInicio);
 cartao.appendChild(topoInicio);
 cartao.appendChild(el('h3','','🕵️ '+TITULO));
 cartao.appendChild(el('p','ji-slogan',SLOGAN));
 // Explicacao/regras ficam no menu (Regras): aqui os botoes
 // de sala vem logo no alto, sem rolar.
 if(E.avisoSala) cartao.appendChild(el('p','ji-objetivo',E.avisoSala));
 // 4 salas padrão no alto: entrar direto, sem código.
 var grade=el('div','ji-salas-padrao');
 SALAS_PADRAO.forEach(function(sala){
  var botao=el('button','ji-sala-padrao');
  botao.type='button';
  botao.appendChild(el('span','ji-sala-emoji',sala.emoji));
  var info=el('span','ji-sala-info');
  info.appendChild(el('span','ji-sala-nome',sala.nome));
  var dentro=el('span','ji-sala-dentro',textoDentroSala(
   E.observadoresSalas&&E.observadoresSalas[sala.codigo]?
    E.observadoresSalas[sala.codigo].total:null));
  dentro.id='ji-sala-padrao-'+sala.codigo+'-dentro';
  info.appendChild(dentro);
  botao.appendChild(info);
  botao.appendChild(el('span','ji-sala-entrar','Entrar'));
  botao.onclick=function(){ entrarNaSala(sala.codigo,false); };
  grade.appendChild(botao);
 });
 cartao.appendChild(grade);
 // Embaixo das padrão: salas criadas abertas online.
 var totalAbertas=(E.diretorio&&E.diretorio.salas.length)||0;
 // Salas abertas e Criar sala na mesma fileira, alinhados.
 // A sala criada aparece na lista de salas abertas.
 linhaBotoes(cartao,[{
  texto:'🔍 Pesquisar sala'+
   (totalAbertas?' ('+totalAbertas+')':'')+
   (E.mostrarSalasAbertas?' ▴':' ▾'),
  classe:'ji-azul',id:'ji-botao-salas',
  fn:function(){
   E.mostrarSalasAbertas=!E.mostrarSalasAbertas;
   garantirDiretorioSalas();
   atualizarDiretorioSalas();
   desenhar();
  }},{
  texto:'➕ Criar sala',classe:'ji-verde',
  fn:function(){ entrarNaSala(gerarCodigoSala(),true); }}]);
 if(E.mostrarSalasAbertas){
  // Entrada padrao (David, 27/12): Pesquisar sala abre
  // lista + codigo + convidar + quantos jogadores.
  var painel=el('div','ji-pesquisar-painel');
  var lista=el('div','ji-salas-abertas');
  lista.id='ji-salas-abertas';
  desenharListaSalasAbertas(lista);
  painel.appendChild(lista);
 var entrada=document.createElement('input');
 entrada.className='ji-entrada-codigo';
 entrada.id='ji-codigo-entrada';
 entrada.maxLength=5; entrada.placeholder='CÓDIGO';
 entrada.name='codigo-sala-jogo'; entrada.type='text';
 entrada.setAttribute('autocapitalize','characters');
 entrada.setAttribute('autocomplete','off');
 entrada.setAttribute('autocorrect','off');
 entrada.setAttribute('spellcheck','false');
 entrada.setAttribute('aria-autocomplete','none');
 entrada.setAttribute('data-form-type','other');
 entrada.setAttribute('data-lpignore','true');
 entrada.setAttribute('data-1p-ignore','true');
 entrada.setAttribute('data-bwignore','true');
 var linhaCodigo=el('div','ji-codigo-linha');
 linhaCodigo.appendChild(entrada);
 var bCodigo=el('button','ji-amarelo','Entrar com código');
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
  {texto:'👥 Convidar amigos',classe:'ji-azul',
   fn:function(){ E.callbacks.convidarAmigos(); }}
 ]);
 painel.appendChild(el('p','ji-bots-rotulo',
  'Jogar com bots — quantos?'));
 var chips=el('div','ji-chips');
 [3,4,5,6,7,8].forEach(function(n){
  var chip=el('button','ji-chip'+(E.totalSolo===n?' ativo':''),
   String(n));
  chip.type='button';
  chip.onclick=function(){ E.totalSolo=n; desenhar(); };
  chips.appendChild(chip);
 });
 painel.appendChild(chips);
  cartao.appendChild(painel);
 }
 linhaBotoes(cartao,[
  {texto:'▶ Jogar',classe:'ji-verde ji-jogar-grande',
   fn:function(){ comecarPartidaSolo(); }}
 ]);
 corpo.appendChild(cartao);
}
function desenharLobby(corpo){
 corpo.className='ji-corpo ji-fase-lobby';
 desenharTopoSalaPadrao(corpo);
 desenharAssentosLobby(corpo);
 var caixa=el('div','ji-sala-padrao-wrap ji-sala-acoes');
 if(E.avisoSala)
  caixa.appendChild(el('p','ji-sala-info',E.avisoSala));
 if(!E.multi.padrao&&E.multi.codigo){
  caixa.appendChild(el('p','ji-sala-info',
   'Código da sala:'));
  caixa.appendChild(el('div','ji-sala-codigo',
   E.multi.codigo));
 }
 var sentados=sentadosDaSala();
 var lotada=!E.multi.sentado&&
  sentados.length>=E.tamanhoSala;
 caixa.appendChild(el('p','ji-sala-info',
  sentados.length+' de '+E.tamanhoSala+' sentados'+
  (E.multi.presenca.length?'':' · conectando...')));
 if(lotada)
  caixa.appendChild(el('p','ji-sala-info',
   'Sala lotada — aguardando um lugar.'));
 /*limpo: o lugar vazio ja diz + sentar*/
 if(E.multi.host){
  var tamanho=el('div','ji-sala-tamanho');
  tamanho.appendChild(el('span','ji-sala-tamanho-rotulo','Quantos participantes?'));
  [3,4,5,6,7,8].forEach(function(n){
   var chip=el('button','ji-chip'+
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
 var dupla=el('div','ji-sala-dupla');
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
 var iniciar=el('button','ji-iniciar-grande',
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
  var espera=el('div','ji-cartao');
  espera.appendChild(el('h3','','Entrando na partida...'));
  espera.appendChild(el('p','ji-texto',
   'Falando com a sala. Se demorar, volte e tente de novo. 🙏'));
  corpo.appendChild(espera);
  return;
 }
 if(publica.fase==='fim') return desenharFim(corpo,publica);
 corpo.className='ji-corpo ji-partida-limpa ji-fase-'+publica.fase;
 // Sacrifício revelou: palavra do infiltrado em vermelho em cima,
 // permanente até o fim da partida — só cidadãos veem.
 if(publica.palavraInfiltradoRevelada&&publica.palavraInfiltrado&&
    E.segredo&&E.segredo.papel==='cidadao')
  corpo.appendChild(el('div','ji-palavra-revelada',
   '🕵️ Palavra do infiltrado: '+publica.palavraInfiltrado));
 var cartao=el('div','ji-cartao ji-cartao-palavra');
 var linha=el('div','ji-linha-palavra');
 var cresce=el('div','ji-cresce');
 cresce.appendChild(el('p','ji-tag',
  '🕊️ Sua palavra · '+publica.tema));
 if(publica.fase==='sorteio'){
  cresce.appendChild(el('div','ji-sorteando','...'));
  cresce.appendChild(el('p','ji-papel','Sorteando palavras...'));
 }else if(E.segredo){
  cresce.appendChild(el('div','ji-palavra',E.segredo.palavra));
  // Nao fala o que a pessoa e: descobre pelas pistas.
  if(E.segredo.poder==='anjo')
   cresce.appendChild(el('p','ji-poder-secreto','👼 Anjo'));
  else if(E.segredo.poder==='sacrificio')
   cresce.appendChild(el('p','ji-poder-secreto','🐑 Sacrifício'));
 }else{
  cresce.appendChild(el('div','ji-palavra','👀'));
  cresce.appendChild(el('p','ji-papel','👀 Assistindo'));
 }
 var nomesFase={sorteio:'Sorteando',palavra:'Guarde sua palavra',
  descricao:'Descrição',chamada:'Votação',votacao:'Votação',
  computando:'Votação encerrada',resultado:'Resultado'};
 cresce.appendChild(el('p','ji-rodada-fase',
  'Rodada '+publica.rodada+' – '+(nomesFase[publica.fase]||'')));
 linha.appendChild(cresce);
 var tempo=el('span','ji-tempo','–'); tempo.id='ji-tempo';
 linha.appendChild(tempo);
 cartao.appendChild(linha);
 var eu=publica.jogadores.filter(function(j){
  return j.id===E.multi.meuId; })[0];
 var vivoEu=!!(eu&&eu.vivo);
 if(publica.fase==='sorteio'){
  cartao.appendChild(el('p','ji-texto','Sorteando... 🎲'));
 }else if(publica.fase==='palavra'){
  if(vivoEu&&eu&&!eu.pronto)
   linhaBotoes(cartao,[{texto:'✓ Entendi, estou pronto',
    classe:'ji-verde',fn:function(){ acaoMinha('pronto'); }}]);
  else cartao.appendChild(el('p','ji-objetivo','Esperando...'));
 }else if(publica.fase==='descricao'){
  var turnoId=publica.ordem[publica.turno];
  var daVez=publica.jogadores.filter(function(j){
   return j.id===turnoId; })[0];
  cartao.appendChild(el('p','ji-objetivo',
   turnoId===E.multi.meuId?
    (E.voz.ligado?
     '🎤 Sua vez — descreva sem falar a palavra.':
     '🎤 Sua vez — fale ou escreva no chat.'):
    '🎤 Vez de '+(daVez?daVez.nome:'...')+'...'));
 }else if(publica.fase==='chamada'){
  cartao.appendChild(el('div','ji-aviso-curto',
   'Deus inicia a votação'));
  cartao.appendChild(el('p','ji-objetivo',
   'Toque em quem é o infiltrado.'));
 }else if(publica.fase==='votacao'){
  cartao.appendChild(el('p','ji-objetivo',
   vivoEu?'🗳️ Toque no infiltrado! (10s)':
    '🗳️ Votação...'));
 }else if(publica.fase==='computando'){
  cartao.appendChild(el('div','ji-aviso-curto',
   'Votação encerrada — Deus está fazendo a soma'));
 }else if(publica.fase==='resultado'){
  var eliminado=publica.jogadores.filter(function(j){
   return j.id===publica.eliminadoId; })[0];
  var protegido=publica.jogadores.filter(function(j){
   return j.id===publica.protegidoId; })[0];
  var sacrificou=publica.jogadores.filter(function(j){
   return j.id===publica.sacrificouId; })[0];
  if(sacrificou){
   cartao.appendChild(el('div','ji-aviso-curto','Sacrifício 🐑'));
   cartao.appendChild(el('p','ji-objetivo',
    sacrificou.nome+' se sacrificou e revelou a palavra do infiltrado.'));
   if(eliminado)
    cartao.appendChild(el('p','ji-objetivo',
     eliminado.nome+' também saiu: era '+
     (eliminado.papel==='infiltrado'?'infiltrado':'cidadão')+'.'));
   else if(protegido)
    cartao.appendChild(el('p','ji-objetivo',
     protegido.nome+' foi protegido pelo anjo.'));
  }else if(protegido){
   cartao.appendChild(el('div','ji-aviso-curto verde',
    'Protegida pelo anjo 👼'));
   cartao.appendChild(el('p','ji-objetivo',
    protegido.nome+' ia sair, mas o anjo protegeu.'));
  }else if(publica.empate||!eliminado){
   cartao.appendChild(el('div','ji-aviso-curto',
    'Empate: ninguém saiu ⚖️'));
  }else if(eliminado.papel==='infiltrado'){
   cartao.appendChild(el('div','ji-aviso-curto verde',
    'Pegamos um infiltrado! ✝️'));
   cartao.appendChild(el('p','ji-objetivo',
    eliminado.nome+' era o infiltrado.'));
  }else{
   cartao.appendChild(el('div','ji-aviso-curto vermelho',
    'Uma ovelha foi perdida 🐑'));
   cartao.appendChild(el('p','ji-objetivo',
    eliminado.nome+' era cidadão.'));
  }
 }
 corpo.appendChild(cartao);
 desenharJogadores(corpo,publica);
 desenharChat(corpo,publica);
 if(publica.fase==='descricao'||publica.fase==='votacao'){
  var acoes=el('div','ji-partida-padrao');
  var falar=el('button','ji-falar-grande','🎤 Falar');
  falar.type='button';
  falar.onclick=function(){ alternarMicrofone(); };
  var votar=el('button','ji-votar-grande','🗳️ Votar');
  votar.type='button';
  votar.disabled=publica.fase!=='votacao'||!vivoEu;
  votar.onclick=function(){
   var grade=document.getElementById('ji-grade-jogadores');
   if(grade) grade.scrollIntoView({block:'center'});
  };
  acoes.append(falar,votar);
  corpo.appendChild(acoes);
 }
 if(publica.fase==='votacao'&&vivoEu){
  var jaVotei=!!(eu&&eu.votou)||!!E.meuVoto;
  // Poderes secretos na votação (só quem tem vê a sua caixa)
  var vivosAgora=publica.jogadores.filter(function(j){
   return j.vivo; }).length;
  if(E.segredo&&E.segredo.poder==='anjo'){
   var caixaAnjo=el('div','ji-poder-caixa');
   caixaAnjo.appendChild(el('h4','','👼 Seu poder de Anjo'));
   if(vivosAgora<4){
    caixaAnjo.appendChild(el('p','',
     'Com '+vivosAgora+' vivos, o anjo não protege mais.'));
   }else{
    caixaAnjo.appendChild(el('p','',
     '👼 Proteja alguém:'));
    var protecoes=el('div','ji-votos');
    publica.jogadores.forEach(function(j){
     if(!j.vivo) return;
     var botaoP=el('button','ji-voto'+
      (E.minhaProtecao===j.id?' protegido-escolhido':''),
      '👼 '+j.emoji+' '+j.nome+
      (j.id===E.multi.meuId?' (você)':'')+(j.bot?' 🤖':''));
     botaoP.type='button';
     botaoP.onclick=function(){
      E.minhaProtecao=j.id;
      acaoMinha('protecao',{alvo:j.id});
      desenhar();
     };
     protecoes.appendChild(botaoP);
    });
    caixaAnjo.appendChild(protecoes);
    if(E.minhaProtecao){
     var protegidoNome=publica.jogadores.filter(function(j){
      return j.id===E.minhaProtecao; })[0];
     caixaAnjo.appendChild(el('p','',
      '👼 Protegendo '+(protegidoNome?protegidoNome.nome:'')+'.'));
    }
   }
   corpo.appendChild(caixaAnjo);
  }
  if(E.segredo&&E.segredo.poder==='sacrificio'){
   var caixaSacrificio=el('div','ji-poder-caixa');
   caixaSacrificio.appendChild(el('h4','','🐑 Seu poder de Sacrifício'));
   var jaUsou=!!E.meuSacrificioUsado||!!E.segredo.poderUsado;
   if(jaUsou){
    caixaSacrificio.appendChild(el('p','',
     'Você já usou o sacrifício nesta partida. 🐑'));
   }else{
    caixaSacrificio.appendChild(el('p','',
     'Morra junto e revele a palavra do infiltrado. Uso único.'));
    var botaoS=el('button','ji-sacrificio'+
     (E.sacrificioArmado?' armado':''),
     E.sacrificioArmado?
      '🐑 Tem certeza? Toque de novo para se sacrificar':
      '🐑 Sacrificar-se e revelar a palavra');
    botaoS.type='button';
    botaoS.onclick=function(){
     if(!E.sacrificioArmado){
      E.sacrificioArmado=true; desenhar(); return;
     }
     E.sacrificioArmado=false;
     E.meuSacrificioUsado=true;
     acaoMinha('sacrificio');
     desenhar();
    };
    caixaSacrificio.appendChild(botaoS);
   }
   corpo.appendChild(caixaSacrificio);
  }
  if(jaVotei){
   var esperaVoto=el('div','ji-chat');
   esperaVoto.appendChild(el('div','ji-msg juiz',
    '🗳️ Voto registrado ✓'));
   corpo.appendChild(esperaVoto);
  }
 }
 if(publica.fase==='descricao'||publica.fase==='sorteio'||
    publica.fase==='palavra'||publica.fase==='chamada'){
  E.meuVoto=null; E.minhaProtecao=null; E.sacrificioArmado=false;
 }
 atualizarTempoTela();
 atualizarQuemFalando();
}
function desenharFim(corpo,publica){
 corpo.className='ji-corpo ji-fase-fim';
 var infiltradoVenceu=publica.vencedor==='infiltrados';
 var titulo=el('div','ji-final-titulo',
  infiltradoVenceu?'O inimigo venceu 🔥':
   '🏠 Os cidadãos venceram!');
 corpo.appendChild(titulo);
 var euVenci=E.segredo&&((publica.vencedor==='cidadaos'&&
   E.segredo.papel==='cidadao')||(publica.vencedor==='infiltrados'&&
   E.segredo.papel==='infiltrado'));
 corpo.appendChild(el('div','ji-final-sub',
  euVenci?'+1 ponto · ⭐ '+(obterProgresso().pontos||0)+' pontos neste jogo':
   'Vencer a partida vale 1 ponto.'));
 if(infiltradoVenceu){
  var tronos=el('div','ji-tronos');
  publica.jogadores.filter(function(j){
   return j.papel==='infiltrado';
  }).forEach(function(j){
   var trono=el('div','ji-trono');
   trono.appendChild(el('div','ji-chamas','🔥🔥🔥'));
   trono.appendChild(el('div','ji-avatar',j.emoji));
   trono.appendChild(el('div','ji-trono-nome',
    '👑 '+j.nome+(j.id===E.multi.meuId?' (você)':'')+
    (j.bot?' 🤖':'')));
   trono.appendChild(el('span','ji-selo infiltrado','Infiltrado'));
   trono.appendChild(el('div','ji-trono-base','🪑'));
   trono.appendChild(el('div','ji-chamas baixo','🔥🔥🔥'));
   tronos.appendChild(trono);
  });
  corpo.appendChild(tronos);
 }else{
  var cena=el('div','ji-jesus-ovelhas');
  var figuras=el('div','ji-jesus-cena');
  figuras.appendChild(el('span','ji-ovelha','🐑'));
  figuras.appendChild(document.createTextNode(' ✝️ '));
  figuras.appendChild(el('span','ji-ovelha','🐑'));
  figuras.appendChild(el('span','ji-ovelha','🐑'));
  cena.appendChild(figuras);
  cena.appendChild(el('div','ji-cidadao-nome','Jesus e as ovelhas'));
  var perfis=el('div','ji-cidadaos-rodada');
  publica.jogadores.filter(function(j){
   return j.papel!=='infiltrado';
  }).forEach(function(j){
   var perfil=el('div','ji-cidadao-perfil');
   perfil.appendChild(el('div','ji-avatar',j.emoji));
   perfil.appendChild(el('div','ji-cidadao-nome',
    j.nome+(j.id===E.multi.meuId?' (você)':'')+(j.bot?' 🤖':'')));
   perfil.appendChild(el('span','ji-selo cidadao','Cidadão'));
   perfis.appendChild(perfil);
  });
  cena.appendChild(perfis);
  corpo.appendChild(cena);
 }
 var cartao=el('div','ji-cartao');
 cartao.appendChild(el('p','ji-texto',publica.motivoFim||''));
 cartao.appendChild(el('p','ji-objetivo',
  'Palavra dos cidadãos: '+publica.palavraCidadao+
  ' · Palavra dos infiltrados: '+publica.palavraInfiltrado));
 corpo.appendChild(cartao);
 var grade=el('div','ji-revelados');
 publica.jogadores.forEach(function(j){
  var caixa=el('div','ji-revelado '+(j.papel||'cidadao'));
  caixa.appendChild(el('div','ji-avatar',j.emoji));
  caixa.appendChild(el('div','ji-nome',
   j.nome+(j.id===E.multi.meuId?' (você)':'')+(j.bot?' 🤖':'')));
  caixa.appendChild(el('span','ji-selo '+(j.papel||'cidadao'),
   j.papel==='infiltrado'?'Infiltrado':'Cidadão'));
  if(!j.vivo) caixa.appendChild(el('div','','🚪 eliminado'));
  grade.appendChild(caixa);
 });
 corpo.appendChild(grade);
 desenharAvaliacaoFinal(corpo,publica);
 desenharChat(corpo,publica);
 var acoes=el('div','ji-cartao');
 if(E.multi.ativo){
  if(E.multi.host)
   linhaBotoes(acoes,[{texto:'▶ Jogar de novo na sala',
    classe:'ji-verde',fn:function(){
     garantirPodeJogar(function(pode){
      if(!pode) return;
      E.partida=null; E.publica=null; E.segredo=null;
      E.modo='lobby'; anunciarSalaAberta(); desenhar();
     }); }}]);
  else acoes.appendChild(el('p','ji-texto',
   'Esperando o anfitrião chamar para outra partida...'));
  linhaBotoes(acoes,[{texto:'Sair da sala',classe:'ji-preto',
   fn:function(){ limparSnapshotSeMeu(); sairDaSala();
    E.modo='inicio';
    E.partida=null; E.publica=null; E.segredo=null; desenhar(); }}]);
 }else{
  linhaBotoes(acoes,[
   {texto:'▶ Jogar de novo',classe:'ji-verde',
    fn:function(){ comecarPartidaSolo(); }},
   {texto:'Voltar',classe:'ji-preto',fn:function(){
     E.modo='inicio'; E.partida=null; E.publica=null;
     E.segredo=null; desenhar(); }}
  ]);
 }
 corpo.appendChild(acoes);
}

// ===== Pause / Avise o criador =====
function caixaPainel(){
 fecharPainel();
 var painel=document.getElementById('ji-painel');
 painel.style.display='flex';
 var caixa=el('div','ji-caixa');
 painel.appendChild(caixa);
 return caixa;
}
function fecharPainel(){
 var painel=document.getElementById('ji-painel');
 if(painel){ painel.style.display='none'; painel.innerHTML=''; }
}
function continuarDoPause(){
 E.pausado=false;
 if(!E.multi.ativo&&E.partida&&E.prazoCongelado!==null){
  E.partida.prazoFim=Date.now()+E.prazoCongelado;
  vivos().forEach(function(j){
   if(j.bot) j.botAcaoEm=Math.max(j.botAcaoEm,
    Date.now()+900);
  });
 }
 E.prazoCongelado=null;
 fecharPainel();
 desenhar();
}
function abrirRegras(){
 var caixa=caixaPainel();
 caixa.appendChild(el('p','ji-tag',TITULO.toUpperCase()));
 caixa.appendChild(el('h3','','📖 Regras'));
 caixa.appendChild(el('p','ji-regras-texto',
  'Todo mundo recebe uma palavra da Bíblia. Os cidadãos recebem a '+
  'mesma palavra; os infiltrados recebem outra, parecida. Na sua vez, '+
  'descreva a sua palavra sem falar ela — por voz na sala ou '+
  'escrevendo. Depois todos votam: quem é o infiltrado?'));
 caixa.appendChild(el('p','ji-regras-texto',
  '3 a 8 jogadores: com 8 são 6 cidadãos e 2 infiltrados; de 3 a 7, '+
  'só 1 infiltrado. Cada um tem 20 segundos por vez para falar 💬. '+
  'Dois cidadãos recebem poderes secretos: o Anjo 👼 protege '+
  'alguém na votação e o Sacrifício 🐑 revela a palavra do infiltrado.'));
 caixa.appendChild(el('p','ji-regras-texto',
  'Entre numa sala e jogue com quem já está lá. Salas padrão '+
  'lotadas? Crie a sua sala: ela aparece na lista de salas '+
  'abertas e você também pode passar o código. Na sala dá '+
  'para conversar por microfone 🎙️'));
 caixa.appendChild(el('p','ji-regras-texto',
  'Sem ninguém para jogar? Toque em Jogar. Em Pesquisar sala '+
  'dá para escolher quantos jogadores entram na partida.'));
 linhaBotoes(caixa,[{texto:'Fechar',classe:'ji-azul',
  fn:function(){ fecharPainel(); }}]);
}
function abrirMenu(){
 // Menu ☰: microfone, música do louvor, pausar e sair.
 // Tela limpa, sem botões soltos no topo.
 var caixa=caixaPainel();
 caixa.appendChild(el('h3','','☰ Menu'));
 item('📖 Regras','ji-azul',function(){ abrirRegras(); });
 function item(texto,classe,fn){
  var b=el('button','ji-menu-item '+classe,texto);
  b.type='button'; b.onclick=fn; caixa.appendChild(b);
 }
 if(E.multi.ativo)
  item(textoBotaoMicrofone(),'ji-cinza',function(){
   alternarMicrofone().then(function(){ if(E) abrirMenu(); });
  });
 var estadoMusica=null;
 try{ estadoMusica=window.RC_MIDIA?window.RC_MIDIA.estadoAtual():null; }
 catch(e){}
 item(estadoMusica&&estadoMusica.tocando?
   '⏸️ Pausar o louvor':'🎵 Retomar o louvor','ji-azul',function(){
   try{ if(window.RC_MIDIA) window.RC_MIDIA.alternarPausa(); }catch(e){}
   atualizarBotaoMusica(); abrirMenu();
  });
 item('❚❚ Pausar','ji-amarelo',function(){ abrirPause(); });
 item('🚪 Sair','ji-preto',function(){ fecharInterno(true); });
 item('Fechar menu','ji-cinza',function(){ fecharPainel(); });
}
function abrirPause(){
 if(!E.pausado){
  E.pausado=true;
  if(!E.multi.ativo&&E.partida&&E.partida.prazoFim)
   E.prazoCongelado=Math.max(0,E.partida.prazoFim-Date.now());
 }
 var caixa=caixaPainel();
 caixa.appendChild(el('p','ji-tag',TITULO.toUpperCase()+' · PAUSA'));
 caixa.appendChild(el('h3','','Pausa'));
 caixa.appendChild(el('p','',
  E.multi.ativo?
   'Na sala a partida continua para os outros enquanto você está aqui.':
   'A partida com bots está congelada até você continuar.'));
 linhaBotoes(caixa,[
  {texto:'Continuar',classe:'ji-azul',fn:function(){ continuarDoPause(); }},
  {texto:textoBotaoMicrofone(),classe:'ji-cinza',fn:function(){
    alternarMicrofone().then(function(){
     if(E&&E.pausado) abrirPause(); }); }},
  {texto:'Salvar',classe:'ji-amarelo',fn:function(){
    salvarProgresso(obterProgresso());
    salvarSnapshot();
    var c2=caixaPainel();
    c2.appendChild(el('h3','','Progresso salvo ✓'));
    c2.appendChild(el('p','',
     'Suas partidas e vitórias estão guardadas na sua conta.'));
    linhaBotoes(c2,[{texto:'Continuar',classe:'ji-azul',
     fn:function(){ continuarDoPause(); }}]);
   }},
  {texto:'Avise o criador',classe:'ji-vermelho',
   fn:function(){ abrirAvisoCriador(); }},
  {texto:'Sair',classe:'ji-preto',fn:function(){ fecharInterno(true); }}
 ]);
}
function abrirAvisoCriador(){
 var caixa=caixaPainel();
 caixa.appendChild(el('h3','','Avise o criador'));
 caixa.appendChild(el('p','','Jogo: '+TITULO));
 caixa.appendChild(el('p','',
  'Encontrou um problema neste jogo? Escreva aqui que o criador recebe.'));
 var texto=document.createElement('textarea');
 texto.id='ji-aviso-texto'; texto.rows=4;
 texto.placeholder='Digite o problema aqui...';
 caixa.appendChild(texto);
 var linha=el('div','ji-linha-botoes');
 var enviar=el('button','ji-vermelho','Enviar aviso'); enviar.type='button';
 enviar.onclick=function(){
  var msg=texto.value.trim();
  if(!msg){ texto.focus(); return; }
  enviar.disabled=true; enviar.textContent='Enviando...';
  enviarAvisoCriador(msg,function(ok){
   var c2=caixaPainel();
   c2.appendChild(el('h3','',ok?'Aviso enviado ✓':'Aviso guardado'));
   c2.appendChild(el('p','',
    ok?'Obrigado! O criador vai ver o problema neste jogo.'
      :'Sem conexão com o banco agora: o aviso ficou guardado neste aparelho e sobe depois.'));
   linhaBotoes(c2,[{texto:'Continuar',classe:'ji-azul',
    fn:function(){ abrirPause(); }}]);
  });
 };
 var voltar=el('button','ji-azul','Voltar'); voltar.type='button';
 voltar.onclick=function(){ abrirPause(); };
 linha.append(enviar,voltar);
 caixa.appendChild(linha);
 try{ texto.focus(); }catch(e){}
}
function enviarAvisoCriador(msg,cb){
 var info={jogoId:JOGO_ID,jogoTitulo:TITULO,faseIndice:0,
  faseTitulo:TITULO,referencia:FINAL_REF,mensagem:msg};
 if(E.callbacks.avisarCriador){
  try{
   var r=E.callbacks.avisarCriador(info);
   if(r&&r.then) r.then(function(ok){ cb(ok!==false); },
    function(){ cb(false); });
   else cb(r!==false);
  }catch(e){ cb(false); }
  return;
 }
 var conta=obterUsuario();
 var registro={fase:TITULO,referencia:FINAL_REF,mensagem:msg,
  usuario:conta?(conta.usuario||conta.nome||''):'',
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

// ===== Entrada / saída =====
function iniciarJogoInfiltrado(container,callbacks){
 fecharInterno(false);
 injetarCss();
 callbacks=callbacks||{};
 E={
  callbacks:callbacks,container:container,
  modo:'inicio',chatAberto:false,escrevendo:false,totalSolo:6,tamanhoSala:8,completarBots:true,
  avisoSala:'',rascunho:'',meuVoto:null,ultimoPar:null,
  minhaProtecao:null,sacrificioArmado:false,meuSacrificioUsado:false,
  partida:null,publica:null,publicaRecebidaEm:0,segredo:null,
  progressoSalvoPartida:null,pausado:false,prazoCongelado:null,
  avaliacao:{estado:'carregando',bloqueadoAte:0,likes:0,
   denuncias:0,votos:{},enviando:{},aviso:'',erro:'',
   ultimaVerificacao:0},
  progresso:null,timers:[],ouvintes:[],audio:null,
  observadoresSalas:{},mostrarSalasAbertas:false,timerEleicao:null,
  diretorio:{canal:null,conectado:false,salas:[],anunciando:false},
  multi:{ativo:false,host:true,codigo:'',canal:null,meuId:'eu',
   meuNome:'Você',presenca:[],conectado:false,hostId:null,
   padrao:false,nomeSala:'',entrouEm:0,estadoPedidoPara:null,
   sentado:false,assento:0,sentadoEm:0},
  voz:{ligado:false,pedindo:false,stream:null,pares:{},falando:{},
   analisadorLocal:null,timerNivel:0,timerAviso:0}
 };
 E.multi.meuNome=meuNome();
 var tela=el('div','ji-tela');
 tela.id='ji-tela';
 var topo=el('div','ji-topo');
 var menuBtn=el('button','ji-menu-btn','☰');
 menuBtn.id='ji-menu'; menuBtn.type='button';
 menuBtn.setAttribute('aria-label','Menu');
 menuBtn.title='Menu';
 menuBtn.onclick=function(){ abrirMenu(); };
 topo.appendChild(menuBtn);
 var tituloTopo=el('h2','','🕵️ '+TITULO);
 tituloTopo.id='ji-titulo-topo';
 topo.appendChild(tituloTopo);
 var mic=el('button','ji-btn-redondo','🔇');
 mic.id='ji-microfone'; mic.type='button';
 mic.style.display='none';
 mic.onclick=function(){ alternarMicrofone(); };
 var musica=el('button','ji-btn-redondo','🎵');
 musica.id='ji-musica'; musica.type='button';
 musica.setAttribute('aria-label','Pausar ou retomar o louvor');
 musica.onclick=function(){
  try{ if(window.RC_MIDIA) window.RC_MIDIA.alternarPausa(); }catch(e){}
  atualizarBotaoMusica();
 };
 topo.appendChild(musica);
 var pause=el('button','ji-btn-redondo','❚❚');
 pause.id='ji-pause'; pause.type='button';
 pause.setAttribute('aria-label','Pausar');
 pause.onclick=function(){ abrirPause(); };
 topo.append(mic,pause);
 var corpo=el('div','ji-corpo'); corpo.id='ji-corpo';
 var painel=el('div','ji-painel'); painel.id='ji-painel';
 painel.style.display='none';
 var aviso=el('div','ji-aviso-voz'); aviso.id='ji-voz-aviso';
 aviso.style.display='none';
 tela.append(topo,corpo,painel,aviso);
 document.body.appendChild(tela);
 E.tela=tela; E.corpo=corpo;
 var aoEsconder=function(){
  if(document.visibilityState==='hidden') salvarSnapshot();
 };
 var aoFecharPagina=function(){ salvarSnapshot(); };
 document.addEventListener('visibilitychange',aoEsconder);
 window.addEventListener('pagehide',aoFecharPagina);
 E.ouvintes.push([document,'visibilitychange',aoEsconder],
  [window,'pagehide',aoFecharPagina]);
 E.tickTimer=setInterval(tick,400);
 ligarVoltarOndeEstava();
 var retorno={fechar:function(){ fecharInterno(false); },
  estado:function(){ return E; }};
 var clienteStatus=obterSupabase(), usuarioStatus=obterUsuario();
 if(clienteStatus&&usuarioStatus&&usuarioStatus.id&&
    clienteStatus.rpc){
  // Clicar em Jogar confere o bloqueio antes de abrir qualquer
  // sala/partida: bloqueado vê a tela com o cronômetro.
  E.modo='verificando';
  desenhar();
  verificarStatusAvaliacao().then(function(pode){
   if(!E||E.tela!==tela) return;
   if(!pode||bloqueadoAgora()){ mostrarBloqueado(); return; }
   seguirAbertura();
  });
  return retorno;
 }
 E.avaliacao.estado='indisponivel';
 seguirAbertura();
 return retorno;
 function seguirAbertura(){
 // Convite pra jogar: entra direto na sala do convite.
 if(callbacks.salaConvite&&callbacks.salaConvite.codigo){
  E.modo='inicio';
  desenhar();
  entrarNaSala(String(callbacks.salaConvite.codigo).toUpperCase(),
   !!callbacks.salaConvite.host);
  return;
 }
 // partida em sala: reentra na mesma sala onde estava
 var snapSala=null;
 try{ snapSala=JSON.parse(localStorage.getItem(
  CHAVE_SNAPSHOT)||'null'); }catch(e){}
 if(snapSala&&snapSala.jogo===JOGO_ID&&snapSala.estado&&
    snapSala.estado.sala&&
    Date.now()-(snapSala.salvoEm||0)<7*24*3600*1000&&
    restaurarSalaSnapshot(snapSala)) return;
 // continuar partida solo de onde estava, abrindo pausado
 var restaurado=callbacks.restaurarEstado;
 if(restaurado&&restaurado.partida&&restaurado.partida.jogadores&&
    restaurado.partida.fase!=='fim'){
  E.partida=restaurado.partida;
  E.segredo=restaurado.segredo||null;
  // snapshot de antes dos poderes: completa os campos novos
  E.partida.jogadores.forEach(function(j){
   if(j.poder===undefined) j.poder=null;
   if(j.poderUsado===undefined) j.poderUsado=false;
  });
  if(E.partida.protecaoId===undefined){
   E.partida.protecaoId=null; E.partida.sacrificioId=null;
   E.partida.protegidoId=null; E.partida.sacrificouId=null;
   E.partida.palavraInfiltradoRevelada=false;
  }
  if(E.segredo&&E.segredo.poder===undefined){
   E.segredo.poder=null; E.segredo.poderUsado=false;
  }
  E.totalSolo=restaurado.totalSolo||E.partida.jogadores.length;
  // prazo novo ao voltar: o relógio não correu enquanto estava fora
  var tempoFase=E.partida.fase==='sorteio'?TEMPO_SORTEIO:
   E.partida.fase==='palavra'?TEMPO_PALAVRA:
   E.partida.fase==='descricao'?TEMPO_DESCRICAO:
   E.partida.fase==='chamada'?TEMPO_CHAMADA:
   E.partida.fase==='votacao'?TEMPO_VOTACAO:
   E.partida.fase==='computando'?TEMPO_COMPUTANDO:TEMPO_RESULTADO;
  E.partida.prazoFim=Date.now()+tempoFase*1000;
  E.partida.jogadores.forEach(function(j){
   if(j.bot) j.botAcaoEm=Date.now()+1800+Math.random()*2500;
  });
  E.modo='partida';
  E.publica=estadoPublico();
  desenhar();
  abrirPause();
 }else{ E.modo='inicio'; desenhar(); }
 }
}
function fecharInterno(avisarSaida){
 if(!E) return;
 desligarVoltarOndeEstava();
 var sessao=E;
 if(avisarSaida) limparSnapshotSeMeu();
 else salvarSnapshot();
 pararObservadoresSalas();
 pararDiretorioSalas();
 sairDaSala();
 clearInterval(sessao.tickTimer);
 sessao.timers.forEach(function(t){ clearTimeout(t); });
 sessao.ouvintes.forEach(function(o){
  o[0].removeEventListener(o[1],o[2],o[3]);
 });
 if(sessao.audio){ try{ sessao.audio.close(); }catch(e){} }
 if(sessao.tela&&sessao.tela.parentNode)
  sessao.tela.parentNode.removeChild(sessao.tela);
 E=null;
 if(avisarSaida&&sessao.callbacks.aoSair){
  try{ sessao.callbacks.aoSair(); }catch(e){}
 }
}

window.iniciarJogoInfiltrado=iniciarJogoInfiltrado;
window.fecharJogoInfiltrado=function(){ fecharInterno(false); };
window.JOGO_INFILTRADO_DADOS={id:JOGO_ID,titulo:TITULO,
 descricao:DESCRICAO,pares:PARES.length,salasPadrao:SALAS_PADRAO,
 infiltradosPara:infiltradosPara,
 iniciar:iniciarJogoInfiltrado,
 fechar:function(){ fecharInterno(false); },
 estado:function(){ return E; },
 avaliacao:{verificar:verificarStatusAvaliacao,
  avaliar:avaliarJogador,abrirDenuncia:abrirDenuncia,
  formatarRestante:formatarRestante,
  estado:function(){ return E?E.avaliacao:null; }},
 voz:{alternar:alternarMicrofone,sinal:receberSinalVoz,
  desligar:desligarVozTotal,
  estado:function(){ return E?E.voz:null; }}};
})();
