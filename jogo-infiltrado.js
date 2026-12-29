// ===== Cidadão ou Infiltrado? (jogo animado multiplayer) =====
// Padrao da Rede Crista (interface, sala, mesa, pause, layout):
// ver PADRAO-REDE-CRISTA.md na raiz do repo antes de mexer.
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
// Arte tematica do titulo (David, 27/12): gerada no estilo
// Canva, comprimida e embutida pra carregar junto do jogo.
var ARTE_TITULO='data:image/jpeg;base64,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';
// Icones desenhados da intro tematica (David, 27/12): sem emojis.
var ICONE_LUPA='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.8-3.8"/></svg>';
var ICONE_MAIS='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
var ICONE_JOGAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>';
var ICONE_ENGRENAGEM='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1"/></svg>';
var ICONE_PESSOAS='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.2"/><path d="M3.5 19c.7-3 2.8-4.5 5.5-4.5S13.8 16 14.5 19M16 5.4a3.2 3.2 0 010 5.9M17.8 14.7c1.5.6 2.4 1.9 2.8 4.3"/></svg>';
var ICONE_ITENS='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="13" height="15" rx="2"/><path d="M8 3h11a2 2 0 0 1 2 2v11"/></svg>';
var ICONE_ESTRELA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6L12 16.7 6.6 19.6l1.1-6L3.2 9.4l6.1-.8z"/></svg>';
var ICONE_CASA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11l8-7 8 7M6 9.5V20h12V9.5M10 20v-5h4v5"/></svg>';
var ICONE_SETA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
var ICONE_CADEADO='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
var ICONE_LIXEIRA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/></svg>';
var ICONE_CORDEIRO='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 10.5a3.2 3.2 0 0 1 .6-6.3 4 4 0 0 1 7.8 0 3.2 3.2 0 0 1 .6 6.3c.9.7 1.5 1.8 1.5 3v1H6v-1c0-1.2.6-2.3 1.5-3z"/><path d="M8.5 18.5v2M15.5 18.5v2M9.5 10h.01M14.5 10h.01"/></svg>';
var ICONE_ANJO='<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="4.5" rx="4" ry="1.6"/><path d="M12 8v8M7 11c-2.5-.5-4-2.3-4.2-5 2.2.2 3.9 1.2 4.9 3M17 11c2.5-.5 4-2.3 4.2-5-2.2.2-3.9 1.2-4.9 3M8.5 20c1-1.6 2.2-2.4 3.5-2.4s2.5.8 3.5 2.4"/></svg>';
var ICONE_CADEADO_ABERTO='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 7.8-1.3"/></svg>';
var SALAS_PADRAO=[
 {codigo:'PADRAO1',nome:'Belém',icone:'estrela'},
 {codigo:'PADRAO2',nome:'Nazaré',icone:'casa'}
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
'.ji-tela{position:fixed;inset:0;z-index:999;overflow:hidden;overscroll-behavior:none;touch-action:manipulation;display:flex;flex-direction:column;font-family:Poppins,Noto Color Emoji,Segoe UI Emoji,Apple Color Emoji,Arial,sans-serif;background:linear-gradient(180deg,#1d1033,#3b1d5e);color:#fff}',
'.ji-tela button,.ji-tela input,.ji-tela textarea{font-family:inherit;font-weight:600}',
'.ji-topo{display:flex;align-items:center;gap:8px;padding:10px 12px;flex:none}',
'.ji-topo h2{margin:0;font-size:17px;flex:1;text-shadow:0 2px 6px rgba(0,40,80,.45);min-width:0}',
'.ji-btn-redondo{width:46px;height:46px;flex:none;border-radius:50%;border:2px solid rgba(255,255,255,.7);background:rgba(255,255,255,.9);color:#123a5c;font-size:17px;cursor:pointer;line-height:1}',
'.ji-btn-redondo.ji-mic-ligado{background:#2e8a4f;color:#fff;border-color:#bff0cf}',
'.ji-btn-redondo.ji-falando{box-shadow:0 0 0 4px rgba(46,204,113,.85)}',
'.ji-corpo{flex:1;min-height:0;overflow-y:auto;overflow-x:clip;overscroll-behavior:contain;padding:4px 12px calc(8px + env(safe-area-inset-bottom));box-sizing:border-box;-webkit-overflow-scrolling:touch}',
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
'.ji-tela .ji-corpo .ji-mesa-redonda{position:relative;aspect-ratio:1;width:min(100%,420px);margin:8px auto 2px;padding:0;box-sizing:border-box;border-radius:24px;background:linear-gradient(180deg,#241243,#3b1d63);border:1.5px solid rgba(232,197,106,.55);box-shadow:0 6px 14px rgba(4,18,38,.30)}',
'.ji-tela .ji-corpo .ji-mesa-redonda .ji-centro-mesa{position:absolute;left:50%;top:50%;width:54%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle at 35% 25%,#4a2a7a,#2a1650);border:3px solid #e8c56a;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;color:#f2d67e;min-width:0;padding:10px 4px;box-sizing:border-box}',
'.ji-mesa-redonda .ji-centro-mesa svg{width:36px;height:36px;fill:none;stroke:#f2d67e;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
'.ji-mesa-redonda .ji-centro-mesa span{font-size:11px;font-weight:900;letter-spacing:3px;color:#ffd54f}',
'.ji-tela .ji-corpo .ji-mesa-redonda .ji-assento{position:absolute;transform:translate(-50%,-50%);z-index:1;width:64px;background:transparent;border:0;color:#fff;padding:0;text-align:center;cursor:pointer;box-shadow:none;display:flex;flex-direction:column;align-items:center;gap:2px}',
'.ji-mesa-redonda .ji-assento:disabled{opacity:1;cursor:default}',
'.ji-mesa-redonda .ji-avatar{width:42px;height:42px;font-size:16px;font-weight:900;color:#0a1f3d;background:linear-gradient(180deg,#f2d67e,#c9a13b);border:2px solid #fff3d6;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 14px rgba(4,18,38,.35);margin:0 auto}',
'.ji-mesa-redonda .ji-assento.vazio .ji-avatar{background:rgba(255,255,255,.10);border:1.5px dashed rgba(232,197,106,.75);color:#e8c56a;font-size:18px;box-shadow:none}',
'.ji-mesa-redonda .ji-assento.meu .ji-avatar{outline:2px solid #e8c56a;outline-offset:2px}',
'.ji-mesa-redonda .ji-assento.anfitriao .ji-avatar{box-shadow:0 0 0 2px #fff,0 6px 14px rgba(4,18,38,.35)}',
'.ji-mesa-redonda .ji-nome{color:#fff;font-size:10.5px;font-weight:700;max-width:64px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin:0 auto}',
'.ji-mesa-redonda .ji-avatar img{width:100%;height:100%;object-fit:cover;border-radius:50%;display:block}',
'.ji-levantar-btn{display:block;width:100%;border:0;border-radius:14px;padding:13px 10px;margin-top:10px;background:rgba(255,255,255,.96);color:#123a6d;font-size:15px;font-weight:900;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.22)}',
'.ji-levantar-btn:disabled{opacity:.65;cursor:default}',
'.ji-assento-status{display:inline-block;margin-top:2px;border-radius:999px;padding:2px 10px;font-size:11px;font-weight:900;background:rgba(255,255,255,.88);color:#173a5e}',
'.ji-assento-status.pronto{background:#22b573;color:#fff}',
'.ji-assento-status.fechado{background:rgba(0,0,0,.45);color:#fff}',
'.ji-sala-acoes{max-width:620px;margin:8px auto 0;width:100%;box-sizing:border-box;display:flex;flex-direction:column;flex:1 1 auto;min-height:0}',
'.ji-corpo:has(>.ji-sala-acoes){display:flex;flex-direction:column}',
'.ji-sala-dupla{display:flex;gap:10px}',
'.ji-sala-dupla button{flex:1;min-width:0;border:0;border-radius:14px;padding:15px 10px;background:rgba(255,255,255,.96);color:#173a5e;font-size:15px;font-weight:900;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.22);overflow-wrap:break-word}',
'.ji-sala-dupla button.ativo{background:#d9f2e3;box-shadow:inset 0 0 0 2px #22b573}',
'.ji-sala-dupla button:disabled{opacity:.65;cursor:default}',
'.ji-iniciar-grande{display:block;width:100%;border:0;border-radius:16px;padding:19px 14px;margin-top:12px;background:linear-gradient(180deg,#ffd54f,#f2a81d);color:#5c3405;font-size:20px;font-weight:900;cursor:pointer;box-shadow:0 8px 20px rgba(0,0,0,.3)}',
'.ji-iniciar-grande:disabled{opacity:.65;cursor:default}',
'.ji-chat-sala{background:rgba(255,255,255,.97);color:#173a5e;border-radius:18px;padding:13px 14px;margin-top:auto;box-shadow:0 8px 20px rgba(0,0,0,.28);box-sizing:border-box}',
'.ji-chat-sala h4{margin:0 0 8px;font-size:15px;color:#173a5e}',
'.ji-chat-sala-msgs{display:flex;flex-direction:column;gap:6px;max-height:132px;overflow:auto;-webkit-overflow-scrolling:touch}',
'.ji-chat-sala-msg{background:#eef4fb;border-radius:12px;padding:7px 11px;font-size:13.5px;line-height:1.4;overflow-wrap:break-word;align-self:flex-start;max-width:92%}',
'.ji-chat-sala-msg.minha{background:#fff3cf;align-self:flex-end}',
'.ji-chat-sala-msg b{color:#2b6cb0}',
'.ji-chat-sala-vazio{font-size:13px;font-weight:700;color:#5b6b7f;text-align:center;padding:4px}',
'.ji-chat-sala-barra{display:flex;gap:8px;align-items:center;margin-top:10px}',
'.ji-chat-sala-barra input{flex:1;min-width:0;box-sizing:border-box;border:1px solid #cfd9e6;border-radius:999px;padding:12px 15px;font-size:16px;outline:0}',
'.ji-chat-sala-enviar{width:46px;height:46px;flex:none;border:0;border-radius:50%;background:#2b6cb0;color:#fff;font-size:17px;font-weight:900;cursor:pointer}',
'.ji-chat-sala-aviso{font-size:12.5px;font-weight:800;color:#c92b3a;margin-top:7px}',
'.ji-sala-info{text-align:center;font-size:13px;font-weight:800;margin:8px 4px 0;text-shadow:0 1px 5px rgba(0,0,0,.45)}',
'.ji-sala-codigo{font-size:30px;font-weight:900;letter-spacing:6px;text-align:center;background:rgba(255,255,255,.94);color:#173a5e;border:2px dashed #d4af37;border-radius:16px;padding:10px;margin:10px auto 0;max-width:320px}',
'.ji-sala-tamanho{display:flex;gap:7px;flex-wrap:wrap;justify-content:center;margin-top:10px}',
'.ji-sala-sair{display:block;margin:12px auto 2px;border:0;background:none;color:#fff;font-size:14px;font-weight:800;text-decoration:underline;cursor:pointer;padding:8px}',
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
'.ji-senha-sala{margin-top:10px}',
'.ji-senha-rotulo{font-size:13.5px;font-weight:800;margin:0 0 8px;text-align:center}',
'.ji-senha-linha{display:flex;gap:8px}',
'.ji-senha-campo{flex:1;min-width:0;box-sizing:border-box;border:2px solid rgba(212,175,55,.8);border-radius:14px;padding:13px 14px;font-size:16px}',
'.ji-senha-linha button{border:0;border-radius:14px;padding:13px 18px;font-size:15px;font-weight:900;color:#fff;cursor:pointer}',
'.ji-criar-sala{margin-top:10px;display:flex;flex-direction:column;gap:9px}',
'.ji-trancar-btn{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;box-sizing:border-box;border:1.5px solid rgba(232,197,106,.8);background:rgba(255,255,255,.92);color:#173a5e;border-radius:14px;padding:13px 10px;font-size:14.5px;font-weight:900;cursor:pointer}',
'.ji-trancar-btn svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;flex:none}',
'.ji-trancar-btn.ativo{background:#fff3cf;box-shadow:inset 0 0 0 2px #d4af37}',
'.ji-criar-confirmar{border:0;border-radius:14px;padding:15px 10px;font-size:16px;font-weight:900;color:#fff;cursor:pointer}',
'.ji-tranca-lobby{margin-top:10px}',
'.ji-tranca-lobby{flex:1;min-width:0;margin:0}',
'.ji-tranca-lobby .ji-trancar-btn{height:100%;min-height:50px}',
'.ji-tranca-estado{display:flex;gap:8px;align-items:stretch}',
'.ji-tranca-estado .ji-trancar-btn{flex:1;min-width:0;padding:10px 6px;font-size:13px;white-space:nowrap}',
'.ji-lixeira-btn{flex:none;width:44px;box-sizing:border-box;border:1.5px solid rgba(232,197,106,.8);background:rgba(255,255,255,.92);color:#b3261e;border-radius:14px;cursor:pointer;display:flex;align-items:center;justify-content:center}',
'.ji-lixeira-btn svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:2.1;stroke-linecap:round;stroke-linejoin:round}',
'.ji-tranca-painel{margin-top:10px}',
'.ji-senha-linha .ji-tranca-cancelar{background:rgba(255,255,255,.92);color:#173a5e}',
'.ji-tranca-erro{font-size:12px;font-weight:800;color:#ffb4ab;margin:6px 2px 0;text-align:left}',
'.ji-bots-btn{display:block;width:100%;box-sizing:border-box;border:0;border-radius:12px;padding:8px 10px;min-height:40px;margin-top:8px;margin-bottom:12px;background:rgba(255,255,255,.92);color:#173a5e;font-size:13.5px;font-weight:900;cursor:pointer}',
'.ji-bots-btn.ativo{background:#d9f2e3;box-shadow:inset 0 0 0 2px #22b573}',
'.ji-bots-btn:disabled{opacity:.65;cursor:default}',
'.ji-sala-titulo b svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;vertical-align:-2px;margin-right:4px}',
'.ji-sala-aberta .ji-cadeado{display:inline-flex;flex:none}',
'.ji-sala-aberta .ji-cadeado svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round}',
'.ji-sala-pill svg{width:13px;height:13px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;vertical-align:-2px;margin-right:4px}',
'.ji-sala-btn svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;vertical-align:middle}',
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
'@keyframes ji-pula{from{transform:translateY(0)}to{transform:translateY(-8px)}}',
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
'.ji-luz-trono{display:block;font-size:34px;animation:ji-luz 1s ease-in-out 3 alternate}',
'@keyframes ji-luz{from{opacity:.45;transform:scale(.92)}to{opacity:1;transform:scale(1.12)}}',
'.ji-sorteando{font-size:44px;text-align:center;animation:ji-gira 1.1s ease-in-out infinite alternate}',
'@keyframes ji-gira{from{transform:rotate(-7deg) scale(.94)}to{transform:rotate(7deg) scale(1.06)}}',
'.ji-dancando{display:inline-block;animation:ji-danca .45s ease-in-out 3 alternate}',
'@keyframes ji-danca{from{transform:rotate(-10deg) translateY(0)}to{transform:rotate(10deg) translateY(-10px)}}',
'.ji-barra-pular{position:sticky;bottom:0;max-width:620px;margin:10px auto 0;padding:8px 0 2px}',
'.ji-barra-pular button{width:100%;border:0;border-radius:14px;padding:16px;font-size:15.5px;font-weight:800;color:#fff;background:#5b6b7c;cursor:pointer;box-shadow:0 8px 20px rgba(0,40,80,.4)}',
'.ji-poder-secreto{text-align:center;font-weight:800;font-size:14px;margin:2px 0 8px;color:#7c4a03;background:#fff3d6;border:2px dashed #e8b93d;border-radius:999px;padding:8px 14px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:40px;touch-action:manipulation}',
'.ji-poder-secreto svg,.ji-sacrificio svg,.ji-poder-caixa h4 svg{width:20px;height:20px;flex:none;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;vertical-align:-4px}',
'.ji-poder-secreto.preparado{background:#8f1d2c;color:#fff;border-color:#ffd94d}',
'.ji-poder-secreto.armado{outline:3px solid #d64550}',
'.ji-poder-secreto:disabled{opacity:.65;cursor:default}',
'.ji-sacrificio{display:flex;align-items:center;justify-content:center;gap:8px}',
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
'.ji-fase-fim .ji-cartao{padding:11px 13px;margin:7px auto}',
'.ji-fase-fim .ji-revelados{gap:8px;margin:7px auto}.ji-fase-fim .ji-revelado{padding:9px}.ji-fase-fim .ji-revelado .ji-avatar{width:36px;height:36px;font-size:18px}',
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
'.ji-fase-lobby .ji-mesa{}',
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
'.ji-tela{background:linear-gradient(180deg,#1d1033,#3b1d5e)}',
'.ji-topo{padding:8px 10px;gap:8px}',
'#ji-musica,#ji-pause{display:none}',
'.ji-menu-btn{width:48px;height:48px;flex:none;border-radius:50%;border:1px solid rgba(20,30,45,.14);background:rgba(255,255,255,.97);color:#14181f;font-size:20px;cursor:pointer;line-height:1;box-shadow:0 4px 16px rgba(0,0,0,.22)}',
'.ji-menu-btn.ji-menu-vez{background:#2e8a4f;box-shadow:0 0 0 3px rgba(255,217,77,.9)}',
'.ji-btn-redondo.ji-mic-mudo{background:#f6c453;color:#5c4300;border-color:#fff3d6}',
'.ji-menu-padrao{background:linear-gradient(180deg,#0a1f3d,#123a6d)!important;color:#fff;border:1px solid rgba(232,197,106,.45);border-radius:24px;padding:22px 18px;width:100%;max-width:420px;max-height:88dvh;overflow:auto;box-sizing:border-box;box-shadow:0 18px 44px rgba(0,0,0,.45)}',
'.ji-menu-padrao h3{font-size:19px;margin:0 0 4px;color:#fff}',
'.ji-menu-sub{color:#9db8dd;font-size:12px;font-weight:700;letter-spacing:1.6px;text-transform:uppercase;margin:0 0 16px}',
'.ji-menu-item{display:flex;align-items:center;gap:12px;width:100%;box-sizing:border-box;text-align:left;cursor:pointer;border:1.5px solid rgba(232,197,106,.45);background:rgba(255,255,255,.07);color:#fff;border-radius:16px;padding:16px;margin:0 0 10px;font-size:16px;font-weight:800}',
'.ji-menu-item svg{width:20px;height:20px;flex:none;fill:none;stroke:#f2d67e;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}',
'.ji-menu-item.destaque{background:linear-gradient(180deg,#f2d67e,#c9a13b);color:#0a1f3d;border:0}',
'.ji-menu-item.destaque svg{stroke:#0a1f3d}',
'.ji-menu-item.sair{color:#ffb4ab}.ji-menu-item.sair svg{stroke:#ffb4ab}',
'.ji-menu-nota{color:#9db8dd;font-size:12.5px;line-height:1.5;margin:6px 2px 0}',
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
'.ji-selo.desempate{background:#f2a81d;color:#5c3405}',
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
'.ji-inicio-btn{width:44px;height:44px;border:0;border-radius:50%;background:rgba(255,255,255,.18);color:#fff;font-size:21px;font-weight:900;cursor:pointer;line-height:1;padding:0;touch-action:manipulation;display:flex;align-items:center;justify-content:center}',
'.ji-inicio-limpo .ji-salas-padrao{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:14px 0 12px}',
'.ji-inicio-limpo .ji-sala-padrao{min-height:118px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;border-radius:20px;padding:14px 8px}',
'.ji-inicio-limpo .ji-pesquisar-painel{background:rgba(255,255,255,.97);color:#173a5e;border-radius:18px;padding:14px;margin-top:12px;box-sizing:border-box}',
'.ji-inicio-limpo .ji-jogar-grande{width:100%;padding:20px 16px;font-size:21px;border-radius:16px}',
'.ji-tela:has(.ji-inicio-limpo){background:linear-gradient(180deg,#1d1033,#3b1d5e)}',
'.ji-inicio-limpo .ji-inicio-btn{border:1.5px solid #b388ff;background:rgba(255,255,255,.10);display:flex;align-items:center;justify-content:center}',
'.ji-inicio-limpo .ji-inicio-btn svg{width:22px;height:22px;fill:none;stroke:#fff;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;display:block;margin:auto}',
'.ji-arte-titulo{display:block;width:100%;height:auto;border-radius:18px;border:2px solid #e8c56a;box-shadow:0 14px 30px rgba(0,0,0,.40);margin-top:12px;box-sizing:border-box}',
'.ji-tarjeta-jogadores{display:flex;justify-content:center;align-items:center;gap:8px;flex-wrap:wrap;margin-top:28px}',
'.ji-arte-wrap{position:relative;margin-top:12px}',
'.ji-arte-wrap .ji-arte-titulo{margin-top:0}',
'.ji-btn-itens{position:absolute;left:50%;bottom:0;transform:translate(-50%,50%);z-index:3;display:inline-flex;align-items:center;gap:8px;background:rgba(29,16,51,.34);border:1.5px solid #b388ff;color:#fff;border-radius:999px;padding:7px 16px;font-size:13.5px;font-weight:800;cursor:pointer;touch-action:manipulation;box-shadow:0 8px 20px rgba(0,0,0,.30);text-shadow:0 1px 6px rgba(0,0,0,.65)}',
'.ji-btn-itens:focus-visible{outline:3px solid #f2d67e;outline-offset:2px}',
'.ji-itens-grade{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}',
'.ji-item-carta{min-height:132px;border:1.5px solid rgba(232,197,106,.55);border-radius:18px;background:rgba(255,255,255,.08);color:#fff;padding:16px 10px;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;text-align:center;touch-action:manipulation}',
'.ji-item-carta svg{width:42px;height:42px;fill:none;stroke:#f2d67e;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}',
'.ji-item-carta b{font-size:17px}.ji-item-carta span{font-size:12.5px;color:#dbe7f7;font-weight:700}',
'.ji-item-bio-icone{display:flex;justify-content:center;margin:12px 0}.ji-item-bio-icone svg{width:72px;height:72px;fill:none;stroke:#f2d67e;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}',
'.ji-item-bio-nome{text-align:center;font-size:22px;font-weight:900;margin:2px 0}',
'.ji-item-bio-qtd{text-align:center;font-size:12.5px;font-weight:800;color:#dbe7f7;margin:2px 0 10px}',
'.ji-tarjeta-jogadores span{display:inline-flex;align-items:center;gap:8px;background:rgba(255,255,255,.12);border:1.5px solid #b388ff;color:#fff;border-radius:999px;padding:7px 16px;font-size:13.5px;font-weight:800}',
'.ji-tarjeta-jogadores svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}',
'.ji-inicio-limpo .ji-salas-padrao{align-items:stretch}',
'.ji-inicio-limpo .ji-sala-padrao{min-height:150px;justify-content:flex-start;gap:0;background:linear-gradient(165deg,#ffffff,#f2ecdb);border:0;border-top:6px solid #b8860b;color:#0a1f3d;box-shadow:0 10px 22px rgba(0,0,0,.30);padding:18px 12px 14px}',
'.ji-inicio-limpo .ji-sala-padrao:nth-child(2){border-top-color:#4c7a3f}',
'.ji-sala-icone{width:56px;height:56px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#fbf0d2}',
'.ji-inicio-limpo .ji-sala-padrao:nth-child(2) .ji-sala-icone{background:#e6f0dd}',
'.ji-sala-icone svg{width:29px;height:29px;fill:none;stroke:#b8860b;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
'.ji-inicio-limpo .ji-sala-padrao:nth-child(2) .ji-sala-icone svg{stroke:#4c7a3f}',
'.ji-inicio-limpo .ji-sala-nome{font-size:19px;font-weight:900;margin-top:10px;color:#0a1f3d}',
'.ji-inicio-limpo .ji-sala-dentro{min-height:18px;font-size:12.5px;font-weight:800;color:#1b5fae;margin-top:3px}',
'.ji-inicio-limpo .ji-sala-entrar{margin-top:auto;width:100%;height:48px;border-radius:999px;background:linear-gradient(180deg,#c9971c,#b8860b);color:#fff;font-size:16px;font-weight:900;letter-spacing:.6px;display:flex;align-items:center;justify-content:center;gap:8px;text-align:center;box-shadow:0 7px 16px rgba(0,0,0,.28),inset 0 2px 0 rgba(255,255,255,.35);box-sizing:border-box}',
'.ji-inicio-limpo .ji-sala-padrao:nth-child(2) .ji-sala-entrar{background:linear-gradient(180deg,#5d8f4c,#4c7a3f)}',
'.ji-sala-entrar svg{width:16px;height:16px;fill:none;stroke:#fff;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}',
'.ji-inicio-limpo .ji-linha-botoes button{display:flex;align-items:center;justify-content:center;gap:9px;text-align:center}',
'.ji-inicio-limpo .ji-linha-botoes button svg{width:20px;height:20px;flex:none;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}',
'.ji-inicio-limpo .ji-btn-salas{background:#fff;color:#0a1f3d;border:2px solid #e8c56a;box-shadow:0 10px 22px rgba(0,0,0,.30)}',
'.ji-inicio-limpo .ji-btn-criar{background:rgba(255,255,255,.10);color:#fff;border:2px solid rgba(255,255,255,.75);box-shadow:0 10px 22px rgba(0,0,0,.30)}',
'.ji-inicio-limpo .ji-jogar-grande{background:linear-gradient(180deg,#9d6bff,#6d3bd1);color:#fff;box-shadow:0 13px 28px rgba(0,0,0,.40),inset 0 2px 0 rgba(255,255,255,.45)}',
'.ji-inicio-limpo .ji-jogar-grande svg{fill:currentColor;stroke:none}',
'.ji-inicio-limpo .ji-pesquisar-painel{background:linear-gradient(165deg,#fffdf6,#f6efdc)}',
'.ji-sala-padrao-wrap{max-width:520px}',
'.ji-tela .ji-corpo .ji-mesa-redonda{width:min(100%,420px)}',
'.ji-sala-info{text-align:center;margin:6px 0;font-size:13.5px;font-weight:800}',
'.ji-sala-tamanho{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;margin:10px 0 2px}',
'.ji-sala-tamanho-rotulo{width:100%;text-align:center;font-size:13.5px;font-weight:900}',
// Menu Cristao: botao padrao (David, 27/12/2026) — mesma
// esfera branca com tres pontinhos, canto superior direito,
// na intro, no lobby e na partida. Sem engrenagem/sol.
'.ji-menu-cristao-btn{width:44px!important;height:44px!important;flex:none;border-radius:50%!important;border:1px solid rgba(20,30,45,.14)!important;background:rgba(255,255,255,.97)!important;color:#14181f!important;font-size:19px!important;font-weight:900;cursor:pointer;line-height:1;box-shadow:0 4px 16px rgba(0,0,0,.22);display:flex;align-items:center;justify-content:center;padding:0;margin-left:auto}',
'.ji-inicio-topo-limpo .ji-menu-cristao-btn,.ji-sala-topo .ji-menu-cristao-btn,.ji-fim-menu{position:fixed;top:calc(8px + env(safe-area-inset-top));right:max(10px,calc(50% - 250px));z-index:1000}',
'.ji-sala-topo{padding-right:56px}',
'.ji-painel{overflow:hidden}.ji-painel .ji-caixa{max-height:100%}',
'.ji-sala-topo{padding-left:56px}',
// Quantos jogadores (David, 27/12/2026): titulo uma vez e
// esferas so com o numero, alinhadas de 4 em 4 (sala de
// 10: 5 em cima, 5 embaixo), escolhida dourada.
'.ji-sala-tamanho{display:grid;justify-content:center;gap:10px;margin:12px 0 2px}',
'.ji-sala-tamanho-rotulo{grid-column:1/-1;text-align:center;font-size:13.5px;font-weight:900}',
'.ji-sala-tamanho .ji-chip{width:48px;height:48px;flex:none;padding:0;border-radius:50%;border:2px solid rgba(201,161,59,.8);background:rgba(255,255,255,.96);color:#0a1f3d;font-size:17px;font-weight:900;cursor:pointer;box-shadow:0 5px 14px rgba(0,0,0,.22),inset 0 2px 0 rgba(255,255,255,.65);display:flex;align-items:center;justify-content:center}',
'.ji-sala-tamanho .ji-chip.ativo{background:linear-gradient(180deg,#f2d67e,#c9a13b);color:#0a1f3d;border-color:#fff3c4;box-shadow:0 0 0 3px rgba(232,197,106,.45),0 7px 16px rgba(0,0,0,.28)}',
'.ji-sala-dupla{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}',
'.ji-sala-dupla button{padding:10px 8px;min-height:44px;font-size:14px;border-radius:14px}',
'.ji-chat-sala{padding:10px 12px;margin-top:auto}',
'.ji-chat-sala-msgs{max-height:96px}',
'.ji-partida-limpa{width:min(100%,520px);margin-left:auto;margin-right:auto;box-sizing:border-box}',
'.ji-partida-limpa .ji-aviso{text-align:center;min-height:20px;margin:4px 0;font-weight:800}',
'.ji-partida-limpa .ji-jogadores{max-width:520px}',
'.ji-partida-limpa .ji-chat{max-width:520px;max-height:22dvh;overflow:auto}',
'.ji-partida-limpa .ji-partida-padrao{display:grid;grid-template-columns:1fr 1fr;gap:10px;max-width:520px;margin:10px auto}',
'.ji-partida-limpa .ji-falar-grande,.ji-partida-limpa .ji-votar-grande{padding:18px 10px;font-size:18px;border-radius:16px}',
 // Partida centralizada (David, 27/12/2026): card da palavra/
 // resultado no meio, jogadores em grade simetrica e chat
 // alinhado embaixo, sem poluir.
 '.ji-partida-limpa .ji-cartao-palavra{width:min(100%,520px);max-width:520px;margin:2px auto 6px;padding:12px 64px;text-align:center;box-sizing:border-box}',
 '.ji-partida-limpa .ji-linha-palavra{justify-content:center;text-align:center}',
 '.ji-partida-limpa .ji-cresce{flex:1;min-width:0;text-align:center}',
 '.ji-partida-limpa .ji-cartao-palavra .ji-tag{display:inline-block}',
 '.ji-partida-limpa .ji-cartao-palavra .ji-palavra{text-align:center}',
 '.ji-partida-limpa .ji-cartao-palavra .ji-poder-secreto{display:inline-block}',
 '.ji-partida-limpa .ji-rodada-fase{text-align:center}',
 '.ji-partida-limpa .ji-cartao-palavra .ji-objetivo,.ji-partida-limpa .ji-cartao-palavra .ji-texto{text-align:center}',
 '.ji-partida-limpa .ji-aviso-curto{width:fit-content;max-width:100%;margin-left:auto;margin-right:auto;box-sizing:border-box}',
 '.ji-partida-limpa .ji-linha-botoes{justify-content:center}',
 '.ji-partida-limpa .ji-grade-jogadores{display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-start;gap:10px 6px;width:min(100%,520px);max-width:520px;margin:8px auto;box-sizing:border-box}',
 '.ji-partida-limpa .ji-grade-jogadores .ji-jogador{flex:0 0 calc(25% - 6px);max-width:118px;min-width:0;text-align:center}',
 '.ji-partida-limpa .ji-grade-jogadores .ji-nome{max-width:100%;white-space:normal;overflow:visible;text-overflow:clip;overflow-wrap:break-word;line-height:1.25;min-height:2.5em;display:flex;align-items:flex-start;justify-content:center}',
 '.ji-partida-limpa .ji-grade-jogadores .ji-selo{margin-left:auto;margin-right:auto}',
 '.ji-partida-limpa .ji-chat-wrap{width:min(100%,520px);max-width:520px;margin:6px auto 0;box-sizing:border-box}',
 '.ji-partida-limpa .ji-chat-linha{align-items:center;justify-content:center}',
 '.ji-partida-limpa .ji-entrada{width:min(100%,520px);max-width:520px;margin:0 auto;box-sizing:border-box;align-items:center}',
 // Partida alinhada (David, 27/12/2026): card colado no topo,
 // cronometro a esquerda, Menu Cristao no canto direito onde
 // ficava o cronometro, descricoes rolaveis no espaco proprio
 // e Falar/Votar finos fixos embaixo, sem mover a tela.
 '.ji-tela:has(.ji-partida-limpa) .ji-topo{position:absolute;top:6px;right:max(8px,calc(50% - 252px));left:auto;padding:0;z-index:6}',
 '.ji-corpo.ji-partida-limpa{height:100%;display:flex;flex-direction:column;overflow:hidden;padding:2px 8px calc(8px + env(safe-area-inset-bottom))}',
 '.ji-partida-limpa .ji-cartao-palavra{flex:none;margin-top:0;padding:10px 62px}',
 '.ji-partida-limpa .ji-cartao-palavra .ji-tempo{left:10px;right:auto;top:10px;width:44px;height:44px}',
 '.ji-partida-limpa .ji-grade-jogadores{flex:none;margin:6px auto 2px}',
 '.ji-partida-limpa .ji-chat-wrap{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;margin-top:4px}',
 '.ji-partida-limpa .ji-chat-wrap .ji-chat{flex:1 1 auto;min-height:0;max-height:none;overflow-y:auto;overscroll-behavior:contain;margin:0}',
 '.ji-partida-limpa .ji-chat-wrap .ji-entrada{flex:none}',
 '.ji-partida-limpa .ji-chat-linha{flex:none;margin-top:auto}',
 '.ji-partida-limpa .ji-poder-caixa{order:15;flex:none;width:min(100%,520px);max-height:38dvh;overflow-y:auto;box-sizing:border-box}',
 '.ji-partida-limpa>.ji-chat{order:15;flex:none}',
 '.ji-partida-limpa .ji-partida-padrao{order:20;flex:none;width:min(100%,520px);margin:6px auto 0}',
 '.ji-partida-limpa .ji-falar-grande,.ji-partida-limpa .ji-votar-grande{min-height:44px;padding:10px;font-size:16px;border-radius:14px}',
 '.ji-partida-limpa .ji-grade-jogadores.destaque-voto{outline:2px solid rgba(242,214,126,.85);outline-offset:3px;border-radius:16px}',
 // Nome so o primeiro, vez no circulo da foto e dicas/chat
 // embaixo dos botoes grandes (David, 27/12/2026).
 '.ji-partida-limpa .ji-grade-jogadores .ji-nome{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-height:0;line-height:1.3;display:block}',
 '.ji-partida-limpa .ji-grade-jogadores .ji-jogador.vez .ji-avatar{border-color:#2ecc71;box-shadow:0 0 0 3px #2ecc71,0 0 0 6px rgba(242,214,126,.9),0 5px 12px rgba(0,40,80,.35)}',
 '.ji-botoes-redondos{display:flex;gap:8px;justify-content:flex-end;align-items:center;width:min(100%,520px);max-width:520px;margin:6px auto 0;box-sizing:border-box}',
 '.ji-partida-limpa .ji-botoes-redondos{order:21;flex:none}',
 // Final limpo (David, 27/12/2026): dicas/chat la em cima,
 // nao embaixo poluindo o final; acoes no padrao Menu
 // Cristao (azul-marinho, so Jogar de novo dourado).
 '.ji-fase-fim .ji-botoes-redondos{margin-top:2px}',
 '.ji-fase-fim .ji-chat-wrap{width:min(100%,520px);max-width:520px;margin:6px auto 0;box-sizing:border-box}',
 '.ji-final-acoes{background:linear-gradient(180deg,#0a1f3d,#123a6d);color:#fff;border:1px solid rgba(232,197,106,.45);border-radius:24px;padding:16px;width:min(100%,520px);max-width:520px;margin:10px auto;box-sizing:border-box;box-shadow:0 12px 30px rgba(0,0,0,.35)}',
 '.ji-final-acoes .ji-linha-botoes{margin-top:0}',
 '.ji-final-acoes .ji-linha-botoes+.ji-linha-botoes{margin-top:10px}',
 '.ji-final-acoes .ji-linha-botoes button{margin:0;min-width:0}',
 '.ji-final-acoes .ji-texto{color:#dbe7f7;text-align:center;margin:4px 0 12px}',
 '.ji-fase-fim .ji-final-titulo{width:min(100%,520px);margin:8px auto 2px;box-sizing:border-box}',
 '.ji-fase-fim .ji-cartao,.ji-fase-fim .ji-revelados{width:min(100%,520px);max-width:520px;box-sizing:border-box}',
 '.ji-fase-fim .ji-revelado{min-width:0;box-sizing:border-box}',
 '.ji-fase-fim .ji-revelado .ji-nome{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
// Lobby rolavel (David, 27/12/2026): a regra de partida
// numa tela so (overflow:hidden) tambem pegava o lobby e
// nao dava pra rolar ate quantos jogadores/bots/chat.
// Lobby rola na vertical ate o fim, sem rolar de lado.
'.ji-corpo.ji-fase-lobby{overflow-y:auto;overflow-x:clip;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding-bottom:calc(12px + env(safe-area-inset-bottom))}',
'.ji-corpo.ji-fase-lobby>*{flex:none}',
'.ji-corpo.ji-fase-lobby>.ji-sala-acoes{flex:1 0 auto;min-height:0}'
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
   primeiroNome(j.nome)+(j.bot?' 🤖':'')));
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
    sacrificioPreparado:!!E.sacrificioPreparado,
    meuSacrificioUsado:!!E.meuSacrificioUsado,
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
  desempateIds:[],desempateAtivo:false,
  protecaoId:null,sacrificioId:null,protegidoId:null,
  sacrificouId:null,palavraInfiltradoRevelada:false,
  vencedor:null,motivoFim:'',prazoFim:Date.now()+TEMPO_SORTEIO*1000,
  maxRodadas:total+2
 };
 E.progressoSalvoPartida=null;
 E.minhaProtecao=null; E.sacrificioArmado=false;
 E.sacrificioPreparado=false; E.avisoPoder='';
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
  desempateIds:(p.desempateIds||[]).slice(),
  desempateAtivo:!!p.desempateAtivo,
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

function iniciarRodadaDescricao(participantesIds){
 var p=E.partida;
 p.fase='descricao';
 // Desempate (David, 27/12/2026): so quem empatou descreve e
 // pode receber voto; o resto assiste a descricao e vota entre
 // os empatados, para o resultado decidir sem travar no 1 a 1.
 var participantes=(participantesIds||[]).filter(function(id){
  var j=jogadorPartida(id); return j&&j.vivo; });
 p.desempateAtivo=participantes.length>=2;
 p.desempateIds=p.desempateAtivo?participantes.slice():[];
 // Começa aleatório; depois segue a ordem numérica dos assentos
 // (ex.: começou no 8, vem 1, 2, 3... até o 7), pulando quem saiu.
 var base=p.desempateAtivo?
  participantes.map(jogadorPartida):vivos();
 var porNumero=base.slice().sort(function(a,b){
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
  texto:texto,rodada:p.rodada,desempate:!!p.desempateAtivo});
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
 if(p.desempateAtivo&&(p.desempateIds||[]).indexOf(alvo.id)<0)
  return false;
 p.votos[jogador.id]=alvo.id;
 var faltam=vivos().filter(function(j){ return !p.votos[j.id]; });
 if(!faltam.length) iniciarComputacao();
 else{ publicarEstado(); desenhar(); salvarSnapshot(); }
 return true;
}
function votoDoBot(jogador){
 var p=E.partida;
 var candidatos=vivos().filter(function(j){ return j.id!==jogador.id&&
  (!p.desempateAtivo||(p.desempateIds||[]).indexOf(j.id)>=0); });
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
 if(p.desempateAtivo&&((p.desempateIds||[]).indexOf(jogador.id)<0||
    (p.desempateIds||[]).indexOf(alvo.id)<0)) return false;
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
 if(p.desempateAtivo&&(p.desempateIds||[]).indexOf(jogador.id)<0)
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
 var p=E.partida;
 var candidatos=p.desempateAtivo?
  vivos().filter(function(j){
   return (p.desempateIds||[]).indexOf(j.id)>=0; }):vivos();
 var cidadaos=candidatos.filter(function(j){
  return j.papel==='cidadao'; });
 if(cidadaos.length&&Math.random()<0.65)
  return escolher(cidadaos).id;
 return escolher(candidatos).id;
}
function dispararSacrificioPreparado(){
 if(!E||!E.sacrificioPreparado||!E.publica||
    E.publica.fase!=='votacao') return false;
 if(!E.segredo||E.segredo.poder!=='sacrificio'||
    E.meuSacrificioUsado||E.segredo.poderUsado){
  E.sacrificioPreparado=false; return false;
 }
 var eu=E.publica.jogadores.filter(function(j){
  return j.id===E.multi.meuId; })[0];
 if(!eu||!eu.vivo||
    (E.publica.desempateAtivo&&
     (E.publica.desempateIds||[]).indexOf(E.multi.meuId)<0)){
  E.sacrificioPreparado=false;
  E.avisoPoder='O Sacrifício não entrou nesta votação.';
  return false;
 }
 E.sacrificioPreparado=false; E.sacrificioArmado=false;
 E.meuSacrificioUsado=true; E.avisoPoder='';
 acaoMinha('sacrificio');
 return true;
}
function clicarPoderSecreto(publica){
 if(!E.segredo) return;
 if(E.segredo.poder==='anjo'){
  E.avisoPoder=publica.fase==='votacao'?
   'Escolha abaixo quem o Anjo vai proteger.':
   'O Anjo protege uma pessoa na votação.';
  desenhar();
  var caixa=document.querySelector('.ji-poder-caixa');
  if(caixa&&caixa.scrollIntoView)
   caixa.scrollIntoView({block:'nearest'});
  return;
 }
 if(E.segredo.poder!=='sacrificio') return;
 if(E.meuSacrificioUsado||E.segredo.poderUsado){
  E.avisoPoder='Você já usou o Sacrifício nesta partida.';
  desenhar(); return;
 }
 if(E.sacrificioPreparado&&publica.fase!=='votacao'){
  E.sacrificioPreparado=false; E.sacrificioArmado=false;
  E.avisoPoder='Sacrifício cancelado.';
  desenhar(); salvarSnapshot(); return;
 }
 if(!E.sacrificioArmado){
  E.sacrificioArmado=true;
  E.avisoPoder=publica.fase==='votacao'?
   'Toque de novo para se sacrificar e revelar a palavra.':
   'Toque de novo para preparar o Sacrifício para a votação.';
  desenhar(); return;
 }
 E.sacrificioArmado=false;
 if(publica.fase==='votacao'){
  E.meuSacrificioUsado=true; E.avisoPoder='';
  acaoMinha('sacrificio');
 }else{
  E.sacrificioPreparado=true;
  E.avisoPoder='Sacrifício preparado: entra sozinho na votação.';
 }
 desenhar(); salvarSnapshot();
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
 dispararSacrificioPreparado();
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
  // Empate com votos: guarda quem empatou para a rodada de
  // desempate so entre eles. Sem voto nenhum, nao ha desempate.
  p.desempateIds=maior>0?empatados.slice():[];
  p.desempateAtivo=false;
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
 if(p.empate){
  p.desempateIds=(p.desempateIds||[]).filter(function(id){
   var j=jogadorPartida(id); return j&&j.vivo; });
  if(p.desempateIds.length<2){ p.empate=false; p.desempateIds=[]; }
 }
 publicarEstado(); desenhar(); salvarSnapshot();
}
function avancarDepoisDoResultado(){
 var p=E.partida;
 var infVivos=vivos().filter(function(j){ return j.papel==='infiltrado'; }).length;
 var cidVivos=vivos().filter(function(j){ return j.papel==='cidadao'; }).length;
 if(p.empate&&infVivos>0&&cidVivos>0){
  var empatados=(p.desempateIds||[]).filter(function(id){
   var j=jogadorPartida(id); return j&&j.vivo; });
  if(empatados.length>=2){
   iniciarRodadaDescricao(empatados);
   return;
  }
 }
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
   if(p.desempateAtivo&&(p.desempateIds||[]).indexOf(j.id)<0) return;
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
 if(!total||total<=0) return '';
 return Math.min(total,8)+' dentro';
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
   nomeSala:p.nomeSala||'',trancada:!!p.trancada,
   senhaHash:p.senhaHash||'',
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
 if(botao) botao.innerHTML=ICONE_LUPA+'<span>Salas'+
  (salas.length?' ('+salas.length+')':'')+
  (E.mostrarSalasAbertas?' ▴':' ▾')+'</span>';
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
 var caixa=el('div','ji-senha-sala');
 caixa.appendChild(el('p','ji-senha-rotulo',
  'Sala de '+sala.anfitriao+' está trancada. Digite a senha:'));
 var linha=el('div','ji-senha-linha');
 var campo=document.createElement('input');
 campo.type='password'; campo.className='ji-senha-campo';
 campo.placeholder='Senha da sala'; campo.maxLength=40;
 campo.setAttribute('autocomplete','off');
 var entrar=el('button','ji-verde','Entrar');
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
 var painel=el('div','ji-criar-sala');
 painel.appendChild(el('p','ji-senha-rotulo',
  'Sua sala fica pública na lista Salas, sem código. '+
  'Quem quiser entrar toca na sua sala.'));
 var trancar=el('button','ji-trancar-btn'+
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
  campo.type='password'; campo.className='ji-senha-campo';
  campo.placeholder='Senha, mínimo 4';
  campo.maxLength=40; campo.value=E.criarSenha||'';
  campo.setAttribute('autocomplete','off');
  campo.oninput=function(){ E.criarSenha=campo.value; };
  painel.appendChild(campo);
 }
 var criar=el('button','ji-verde ji-criar-confirmar',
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
 var linha=el('div','ji-tranca-lobby');
 if(!E.multi.host||E.multi.padrao){
  var estado=el('button','ji-trancar-btn'+(E.salaTrancada?' ativo':''),'');
  estado.type='button'; estado.disabled=true;
  estado.innerHTML=(E.salaTrancada?ICONE_CADEADO:ICONE_CADEADO_ABERTO)+'<span>'+(E.salaTrancada?'Sala trancada':'Sala pública')+'</span>';
  linha.appendChild(estado); dupla.appendChild(linha); return;
 }
 if(E.salaTrancada){
  var estado2=el('button','ji-trancar-btn ativo','');
  estado2.type='button'; estado2.disabled=true;
  estado2.innerHTML=ICONE_CADEADO+'<span>Sala trancada</span>';
  var lixeira=el('button','ji-lixeira-btn','');
  lixeira.type='button';
  lixeira.innerHTML=ICONE_LIXEIRA;
  lixeira.title='Tirar a senha da sala';
  lixeira.setAttribute('aria-label','Tirar a senha da sala');
  lixeira.onclick=function(){
   E.salaTrancada=false; E.senhaHashSala='';
   anunciarSalaAberta(); desenhar(); };
  var filaEstado=el('div','ji-tranca-estado');
  filaEstado.append(estado2,lixeira);
  linha.appendChild(filaEstado);
 }else{
  var trancar=el('button','ji-trancar-btn'+(E.trancarAberto?' ativo':''),'');
  trancar.type='button';
  trancar.innerHTML=ICONE_CADEADO_ABERTO+'<span>Trancar</span>';
  trancar.onclick=function(){
   E.trancarAberto=!E.trancarAberto;
   E.trancaErro=false; desenhar(); };
  linha.appendChild(trancar);
 }
 dupla.appendChild(linha);
 if(!E.salaTrancada&&E.trancarAberto){
  var painel=el('div','ji-tranca-painel');
  var campo=document.createElement('input');
  campo.type='password'; campo.className='ji-senha-campo';
  campo.placeholder='Senha, mínimo 4';
  campo.maxLength=40; campo.value=E.trancarSenha||'';
  campo.setAttribute('autocomplete','off');
  campo.setAttribute('aria-label','Senha da sala, mínimo 4 caracteres');
  campo.oninput=function(){ E.trancarSenha=campo.value; };
  var confirmar=el('button','ji-verde','Trancar');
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
  var cancelar=el('button','ji-tranca-cancelar','Cancelar');
  cancelar.type='button';
  cancelar.onclick=function(){
   E.trancarAberto=false; E.trancarSenha=''; E.trancaErro=false;
   desenhar(); };
  var fila=el('div','ji-senha-linha');
  fila.append(campo,confirmar,cancelar);
  painel.appendChild(fila);
  if(E.trancaErro)
   painel.appendChild(el('p','ji-tranca-erro','Senha curta: mínimo 4.'));
  caixa.appendChild(painel);
 }
}
function desenharListaSalasAbertas(lista){
 lista.innerHTML='';
 var salas=(E.diretorio&&E.diretorio.salas)||[];
 if(!salas.length){
  lista.appendChild(el('p','ji-texto',
   'Nenhuma sala aberta agora. Crie a sua e ela '+
   'aparece nesta lista para os outros entrarem.'));
  return;
 }
 salas.forEach(function(sala){
  var botao=el('button','ji-sala-aberta');
  botao.type='button';
  var cresce=el('span','ji-cresce');
  cresce.appendChild(el('b','',sala.nomeSala||
   ('Sala de '+sala.anfitriao)));
  cresce.appendChild(el('span','',
   sala.dentro+' de '+sala.tamanhoSala+' dentro · '+
   (sala.trancada?'trancada · ':'')+
   (sala.fase==='lobby'?'esperando jogadores':'jogando agora')));
  botao.appendChild(cresce);
  if(sala.trancada){ var cad=el('span','ji-cadeado');
   cad.innerHTML=ICONE_CADEADO; botao.appendChild(cad); }
  botao.appendChild(el('span','ji-sala-entrar','Entrar'));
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
 // Sala padrão: ninguém é dono; a primeira pessoa vira anfitriã.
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
  E.segredo=restaurar.segredo||null;
  E.sacrificioPreparado=!!restaurar.sacrificioPreparado;
  E.meuSacrificioUsado=!!restaurar.meuSacrificioUsado;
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
  E.publica=msg&&msg.payload;
  E.publicaRecebidaEm=Date.now();
  E.modo='partida';
  desenhar(); registrarProgressoFim();
  dispararSacrificioPreparado();
 });
 ligouTudo=ligarBroadcast('segredo',function(msg){
  var p=msg&&msg.payload;
  if(E!==sessao||!p||p.para!==E.multi.meuId) return;
  E.segredo=decodificarSegredo(p.dados);
  desenhar();
 });
 ligouTudo=ligarBroadcast('acao',function(msg){
  if(E!==sessao||!E.multi.host) return;
  receberAcao(msg&&msg.payload);
 });
 ligouTudo=ligarBroadcast('lobby',function(msg){
  var p=msg&&msg.payload;
  if(E!==sessao||E.multi.host||!p) return;
  if(p.de&&E.multi.hostId&&p.de!==E.multi.hostId) return;
  if(p.tamanhoSala) E.tamanhoSala=Math.max(3,Math.min(8,p.tamanhoSala));
  realocarSeForaDaMesa();
  if(typeof p.completarBots==='boolean') E.completarBots=p.completarBots;
  if(E.modo==='lobby') desenhar();
 });
 ligouTudo=ligarBroadcast('chat-sala',function(msg){
  if(E===sessao) receberChatSalaPadrao(msg&&msg.payload);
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
  return p.sentado&&p.assento>=1&&p.assento<=8;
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
  var botao=el('button',b.classe,b.icone?undefined:b.texto);
  if(b.icone) botao.innerHTML=b.icone+'<span></span>';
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
function primeiroNome(nome){
 return String(nome||'').trim().split(/\s+/)[0]||'';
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
 var desempateIds=publica.desempateIds||[];
 var noDesempate=desempateIds.indexOf(j.id)>=0;
 var podeVotar=publica.fase==='votacao'&&j.vivo&&
  j.id!==E.multi.meuId&&euNaPartida&&euNaPartida.vivo&&!meuVoto&&
  (!publica.desempateAtivo||noDesempate);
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
 var nomeJogador=el('div','ji-nome',
  primeiroNome(j.nome)+(j.bot?' 🤖':''));
 nomeJogador.title=j.nome+(j.id===E.multi.meuId?' (você)':'');
 caixa.appendChild(nomeJogador);
 // Vez indicada pelo circulo em volta da foto, sem selo embaixo.
 if(j.papel)
  caixa.appendChild(el('span','ji-selo '+j.papel,
   j.papel==='cidadao'?'Cidadão':'Infiltrado'));
 else if(noDesempate&&(publica.desempateAtivo||publica.empate)&&
    publica.fase!=='votacao'&&publica.fase!=='computando')
  caixa.appendChild(el('span','ji-selo desempate','desempate'));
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
function desistirDaPartida(){
 // Desistir (David, 29/12/2026): abandona a partida/sala de
 // vez e volta pra intro limpa. Limpa o snapshot e o marcador
 // da sala, senao sair e voltar carregava outra sala/partida
 // guardada em vez de comecar do zero.
 if(!E) return;
 limparSnapshotSeMeu();
 E.continuarPendente=null; E.salaEscolhida=null;
 if(E.callbacks.aoSairSala){ try{ E.callbacks.aoSairSala(); }catch(e){} }
 sairDaSala();
 E.partida=null; E.publica=null; E.segredo=null;
 E.pausado=false; E.prazoCongelado=null;
 E.modo='inicio'; E.avisoSala='';
 fecharPainel();
 desenhar();
}
function sairSalaPadrao(){
 desistirDaPartida();
}
function desenharTopoSalaPadrao(corpo){
 var caixa=el('div','ji-sala-padrao-wrap');
 var topo=el('div','ji-sala-topo');
 // Sem voltar no lobby (David, 27/12/2026): ja tem Sair
 // no Menu Cristao, no canto superior direito.
 var nomeSalaTopo=E.multi.nomeSala?
  (E.multi.padrao?('Sala '+E.multi.nomeSala):E.multi.nomeSala):
  'Sua sala';
 var titulo=el('div','ji-sala-titulo');
 titulo.appendChild(el('span','ji-sala-slogan',TITULO));
 var nomeTopo=el('b');
 if(E.salaTrancada) nomeTopo.innerHTML=ICONE_CADEADO;
 nomeTopo.appendChild(document.createTextNode(nomeSalaTopo));
 titulo.appendChild(nomeTopo);
 var config=el('button','ji-sala-btn');
 config.textContent='⋮';
 config.classList.add('ji-menu-cristao-btn');
 config.type='button';
 config.setAttribute('aria-label',
  'Menu Cristão: microfone, louvor, regras e sair');
 config.onclick=function(){ abrirMenu(); };
 topo.append(titulo,config);
 caixa.appendChild(topo);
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
  balao.appendChild(el('b','',primeiroNome(msg.nome)+': '));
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
 // Sem microfone na caixa de texto (David, 27/12/2026):
 // ja tem no Menu Cristao, nao quebra o padrao aqui.
 barra.append(campo,enviar);
 cartao.appendChild(barra);
 caixa.appendChild(cartao);
 atualizarChatSalaPadrao();
}

function desenharAssentosLobby(corpo){
 // Clicar num lugar vazio senta, clicar no
 // seu levanta. Sala lotada: acompanha em tempo real e pode sair.
 var mesa=el('div','ji-mesa ji-mesa-redonda');
 // Mesa padrao redonda (David, 27/12): painel quadrado
 // proporcional a tela, mesa de 54% no centro e lugares
 // em volta por angulo, de 2 a 10 sem sobrepor.
 for(var numero=1;numero<=E.tamanhoSala;numero++){
  (function(numero){
   var ocupante=E.multi.presenca.filter(function(p){
    return p.sentado&&p.assento===numero; })[0];
   var meu=!!(ocupante&&ocupante.id===E.multi.meuId);
   var fechado=numero>E.tamanhoSala;
   var botao=el('button','ji-assento'+
    (ocupante?'':' vazio')+(meu?' meu':'')+
    (ocupante&&ocupante.host?' anfitriao':''));
   botao.type='button';
   botao.disabled=!E.multi.conectado||fechado||
    (!!ocupante&&!meu);
   botao.setAttribute('aria-label',ocupante?
    ('Assento '+numero+': '+ocupante.nome+
     (meu?' (você, toque para levantar)':'')):
    ('Assento '+numero+' vazio, toque para sentar'));
   var avatar=el('div','ji-avatar');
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
   botao.appendChild(el('div','ji-nome',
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
 var centro=el('div','ji-centro-mesa');
  centro.innerHTML=ICONE_LUPA;
  centro.appendChild(el('span','','SALA'));
 mesa.appendChild(centro);
 corpo.appendChild(mesa);
}
function abrirLivroDicas(){
 var publica=E.publica; if(!publica) return;
 var rodada=E.livroRodada||publica.rodada;
 if(rodada>publica.rodada) rodada=publica.rodada;
 E.livroRodada=rodada;
 var caixa=caixaPainel();
 caixa.appendChild(el('h3','','📙 Diário de dicas'));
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
  msg.appendChild(el('b','',primeiroNome(d.nome)+': '));
  msg.appendChild(document.createTextNode(d.texto));
  lista.appendChild(msg);
 });
 caixa.appendChild(lista);
 linhaBotoes(caixa,[{texto:'Fechar',classe:'ji-azul',
  fn:function(){ fecharPainel(); }}]);
}
function desenharChat(corpo,publica,noTopo){
 // Mensagens fora da tela (David, 29/12/2026): as pistas nao
 // aparecem mais na partida nem no final; so pelo diario
 // (livrinho de dicas por rodada). Na minha vez fica so o
 // campo de escrever a pista.
 var wrap=el('div','ji-chat-wrap');
 var atuais=publica.descricoes.filter(function(d){
  return (d.rodada||1)===publica.rodada; });
 var total=atuais.length;
 var minhaVez=publica.fase==='descricao'&&
  publica.ordem[publica.turno]===E.multi.meuId;
 var chaveVez=minhaVez?[publica.id,publica.rodada,publica.turno,
  publica.desempateAtivo?'desempate':'normal'].join('|'):'';
 if(minhaVez&&E.chatVezChave!==chaveVez){
  E.chatVezChave=chaveVez;
  E.escrevendo=true; E.focarDescricao=true;
 }
 if(!minhaVez){ E.escrevendo=false; E.chatVezChave=''; }
 E.chatAberto=false;
 if(minhaVez&&E.escrevendo){
  var entrada=el('div','ji-entrada');
  var campo=document.createElement('input');
  campo.id='ji-descricao';
  campo.name='pista-jogo';
  campo.type='text';
  campo.maxLength=140;
  campo.placeholder='Descreva sem falar a palavra...';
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
  if(E.focarDescricao){
   E.focarDescricao=false;
   setTimeout(function(){ try{ campo.focus(); }catch(e){} },60);
  }
 }
 var livro=el('button','ji-btn-chat-redondo','📙');
 livro.type='button';
 livro.setAttribute('aria-label','Diário de dicas');
 livro.title='Diário de dicas';
 if(total) livro.appendChild(el('span','ji-chat-contagem',String(total)));
 livro.onclick=function(){ abrirLivroDicas(); };
 var redondos=el('div','ji-botoes-redondos');
 redondos.append(livro);
 if(noTopo){ corpo.appendChild(redondos); corpo.appendChild(wrap); }
 else{ corpo.appendChild(wrap); corpo.appendChild(redondos); }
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
 var voltarInicio=el('button','ji-inicio-btn');
 voltarInicio.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5L8 12l7 7"/></svg>';
 voltarInicio.type='button';
 voltarInicio.setAttribute('aria-label','Voltar');
 voltarInicio.onclick=function(){
  if(typeof sairDoJogo==='function') sairDoJogo();
  else fecharInterno(true); };
 var configInicio=el('button','ji-inicio-btn');
 configInicio.textContent='⋮';
 configInicio.classList.add('ji-menu-cristao-btn');
 configInicio.type='button';
 configInicio.setAttribute('aria-label',
  'Menu Cristão: microfone, louvor, regras e sair');
 configInicio.onclick=function(){ abrirMenu(); };
 topoInicio.append(voltarInicio,configInicio);
 cartao.appendChild(topoInicio);
 var arteTitulo=document.createElement('img');
 arteTitulo.className='ji-arte-titulo';
 arteTitulo.src=ARTE_TITULO;
 arteTitulo.alt=TITULO;
 var arteWrap=el('div','ji-arte-wrap');
 arteWrap.appendChild(arteTitulo);
 cartao.appendChild(arteWrap);
 var tarjeta=el('div','ji-tarjeta-jogadores');
 var tarjetaTexto=el('span');
 tarjetaTexto.innerHTML=ICONE_PESSOAS;
 tarjetaTexto.appendChild(document.createTextNode(
  '3 a 8 jogadores'));
 tarjeta.appendChild(tarjetaTexto);
 // Itens na intro (David, 28/12/2026): balao transparente
 // sobre a arte, no tema do jogo; poderes secretos em
 // galeria; tocar num item abre a bio do que ele faz.
 var btnItens=el('button','ji-btn-itens');
 btnItens.type='button';
 btnItens.innerHTML=ICONE_ITENS;
 btnItens.appendChild(document.createTextNode('Itens'));
 btnItens.setAttribute('aria-label',
  'Itens: ver os poderes secretos e tocar num item para saber o que ele faz');
 btnItens.onclick=function(){ abrirItens(); };
 arteWrap.appendChild(btnItens);
 cartao.appendChild(tarjeta);
 // Explicacao/regras ficam no menu (Regras): aqui os botoes
 // de sala vem logo no alto, sem rolar.
 if(E.avisoSala) cartao.appendChild(el('p','ji-objetivo',E.avisoSala));
 // 4 salas padrão no alto: entrar direto, sem código.
 var grade=el('div','ji-salas-padrao');
 SALAS_PADRAO.forEach(function(sala){
  var botao=el('button','ji-sala-padrao');
  botao.type='button';
  var iconeSala=el('span','ji-sala-icone');
  iconeSala.innerHTML=sala.icone==='casa'?ICONE_CASA:ICONE_ESTRELA;
  botao.appendChild(iconeSala);
  var info=el('span','ji-sala-info');
  info.appendChild(el('span','ji-sala-nome',sala.nome));
  var dentro=el('span','ji-sala-dentro',textoDentroSala(
   E.observadoresSalas&&E.observadoresSalas[sala.codigo]?
    E.observadoresSalas[sala.codigo].total:null));
  dentro.id='ji-sala-padrao-'+sala.codigo+'-dentro';
  info.appendChild(dentro);
  botao.appendChild(info);
  var entrarSala=el('span','ji-sala-entrar');
  entrarSala.innerHTML='<span>Entrar</span>'+ICONE_SETA;
  botao.appendChild(entrarSala);
  botao.onclick=function(){ entrarNaSala(sala.codigo,false); };
  grade.appendChild(botao);
 });
 cartao.appendChild(grade);
 // Embaixo das padrão: salas criadas abertas online.
 var totalAbertas=(E.diretorio&&E.diretorio.salas.length)||0;
 // Salas abertas e Criar sala na mesma fileira, alinhados.
 // A sala criada aparece na lista de salas abertas.
 linhaBotoes(cartao,[{
  texto:'Salas'+
   (totalAbertas?' ('+totalAbertas+')':'')+
   (E.mostrarSalasAbertas?' ▴':' ▾'),
  classe:'ji-azul ji-btn-salas',id:'ji-botao-salas',
  icone:ICONE_LUPA,
  fn:function(){
   E.mostrarSalasAbertas=!E.mostrarSalasAbertas;
   garantirDiretorioSalas();
   atualizarDiretorioSalas();
   desenhar();
  }},{
  texto:'Criar sala',classe:'ji-verde ji-btn-criar',
  icone:ICONE_MAIS,
  fn:function(){ E.criarSalaAberto=!E.criarSalaAberto;
   desenhar(); }}]);
 desenharPainelCriarSala(cartao);
 if(E.mostrarSalasAbertas){
  // Entrada padrao (David, 27/12): Pesquisar sala abre
  // lista + codigo + convidar + quantos jogadores.
  var painel=el('div','ji-pesquisar-painel');
  var lista=el('div','ji-salas-abertas');
  lista.id='ji-salas-abertas';
  desenharListaSalasAbertas(lista);
  painel.appendChild(lista);
  desenharPainelSenhaSala(painel);
 if(E.callbacks.convidarAmigos) linhaBotoes(painel,[
  {texto:'Convidar amigos',classe:'ji-azul',
   icone:ICONE_PESSOAS,
   fn:function(){ E.callbacks.convidarAmigos(); }}
 ]);
 painel.appendChild(el('p','ji-bots-rotulo',
  'Jogar com bots — quantos?'));
 var chips=el('div','ji-chips ji-sala-tamanho');
 chips.style.gridTemplateColumns='repeat(4,48px)';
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
  {texto:E.continuarPendente?'Continuar':
    E.salaEscolhida?'Entrar na sala':'Jogar',
   classe:'ji-verde ji-jogar-grande',
   icone:ICONE_JOGAR,
   fn:function(){
    if(E.continuarPendente) continuarSnapshotPendente();
    else if(E.salaEscolhida) entrarSalaEscolhida();
    else comecarPartidaSolo(); }}
 ]);
 if(E.continuarPendente||E.salaEscolhida)
  linhaBotoes(cartao,[{texto:'Desistir',
   classe:'ji-preto',fn:function(){ desistirDaPartida(); }}]);
 // Baixar jogo (David, 27/12/2026): discreto, abaixo do
 // Jogar; botao compartilhado do index (cache offline).
 if(window.RC_BAIXAR_JOGO)
  cartao.appendChild(RC_BAIXAR_JOGO.criarBotao('infiltrado'));
 corpo.appendChild(cartao);
}
function desenharLobby(corpo){
 corpo.className='ji-corpo ji-fase-lobby';
 desenharTopoSalaPadrao(corpo);
 desenharAssentosLobby(corpo);
 var caixa=el('div','ji-sala-padrao-wrap ji-sala-acoes');
 if(E.avisoSala)
  caixa.appendChild(el('p','ji-sala-info',E.avisoSala));
 var sentados=sentadosDaSala();
 var lotada=!E.multi.sentado&&
  sentados.length>=E.tamanhoSala;
 caixa.appendChild(el('p','ji-sala-info',
  sentados.length+' de '+E.tamanhoSala+' sentados'+
  (E.multi.presenca.length?'':' · conectando...')));
 if(lotada)
  caixa.appendChild(el('p','ji-sala-info',
   'Sala lotada — aguardando um lugar.'));
 // Botao Levantar na sala (David, 29/12/2026): sentado,
 // levanta da mesa; em pe, o mesmo botao senta de novo no
 // primeiro lugar livre. Tocar no proprio assento tambem
 // levanta, como ja era.
 var levantar=el('button','ji-levantar-btn',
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
 var dupla=el('div','ji-sala-dupla');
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
 var iniciar=el('button','ji-iniciar-grande',
  E.multi.host?'Iniciar partida':
  (E.multi.hostId?'Aguardando o anfitrião...':
   'Procurando o anfitrião...'));
 iniciar.type='button';
 iniciar.disabled=!E.multi.host||!E.multi.conectado;
 iniciar.onclick=function(){ comecarPartidaSala(); };
 caixa.appendChild(iniciar);
 if(E.multi.host){
  var tamanho=el('div','ji-sala-tamanho');
  tamanho.style.gridTemplateColumns='repeat(4,48px)';
  tamanho.appendChild(el('span','ji-sala-tamanho-rotulo','Quantos jogadores'));
  [3,4,5,6,7,8].forEach(function(n){
   var chip=el('button','ji-chip'+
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
 bots.className='ji-bots-btn'+(E.completarBots?' ativo':'');
 caixa.appendChild(bots);
 desenharChatSalaPadrao(caixa);
 /*limpo: sair pelo Menu Cristao do canto*/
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
  if(E.segredo.poder==='anjo'||E.segredo.poder==='sacrificio'){
   var ehSacrificio=E.segredo.poder==='sacrificio';
   var jaUsouPoder=ehSacrificio&&
    (!!E.meuSacrificioUsado||!!E.segredo.poderUsado);
   var rotuloPoder=!ehSacrificio?'Anjo':
    jaUsouPoder?'Sacrifício usado':
    E.sacrificioPreparado?'Sacrifício preparado para a votação':
    E.sacrificioArmado?
     (publica.fase==='votacao'?
      'Toque de novo para se sacrificar':
      'Toque de novo para preparar o Sacrifício'):
     'Sacrifício';
   var botaoPoder=el('button','ji-poder-secreto'+
    (E.sacrificioPreparado?' preparado':'')+
    (E.sacrificioArmado?' armado':''));
   botaoPoder.type='button';
   botaoPoder.disabled=jaUsouPoder;
   botaoPoder.setAttribute('aria-label',rotuloPoder);
   botaoPoder.innerHTML=(ehSacrificio?ICONE_CORDEIRO:ICONE_ANJO)+
    '<span>'+rotuloPoder+'</span>';
   botaoPoder.onclick=function(){ clicarPoderSecreto(publica); };
   cresce.appendChild(botaoPoder);
   if(E.avisoPoder)
    cresce.appendChild(el('p','ji-objetivo',E.avisoPoder));
  }
 }else{
  cresce.appendChild(el('div','ji-palavra','👀'));
  cresce.appendChild(el('p','ji-papel','👀 Assistindo'));
 }
 var nomesFase={sorteio:'Sorteando',palavra:'Guarde sua palavra',
  descricao:'Descrição',chamada:'Votação',votacao:'Votação',
  computando:'Votação encerrada',resultado:'Resultado'};
 cresce.appendChild(el('p','ji-rodada-fase',
  'Rodada '+publica.rodada+' – '+
  (publica.desempateAtivo?'Desempate':(nomesFase[publica.fase]||''))));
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
  var nomesDesempate=(publica.desempateIds||[]).map(function(id){
   var j=publica.jogadores.filter(function(x){ return x.id===id; })[0];
   return j?primeiroNome(j.nome):'';
  }).filter(Boolean).join(' e ');
  cartao.appendChild(el('p','ji-objetivo',
   turnoId===E.multi.meuId?
    (publica.desempateAtivo?
     '🎤 Desempate: sua vez — descreva sem falar a palavra.':
     (E.voz.ligado?
      '🎤 Sua vez — descreva sem falar a palavra.':
      '🎤 Sua vez — fale ou escreva no chat.')):
    (publica.desempateAtivo?
     '⚖️ Desempate: só '+nomesDesempate+' descrevem. Vez de '+
      (daVez?primeiroNome(daVez.nome):'...')+'...':
     '🎤 Vez de '+(daVez?primeiroNome(daVez.nome):'...')+'...')));
 }else if(publica.fase==='chamada'){
  cartao.appendChild(el('div','ji-aviso-curto',
   publica.desempateAtivo?'Desempate: Deus inicia a votação':
    'Deus inicia a votação'));
  cartao.appendChild(el('p','ji-objetivo',
   publica.desempateAtivo?
    'Vote só em quem empatou.':'Toque em quem é o infiltrado.'));
 }else if(publica.fase==='votacao'){
  cartao.appendChild(el('p','ji-objetivo',
   vivoEu?(publica.desempateAtivo?
     '⚖️ Desempate: toque em quem empatou e é o infiltrado! (10s)':
     '🗳️ Toque no infiltrado! (10s)'):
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
    primeiroNome(sacrificou.nome)+' se sacrificou e revelou a palavra do infiltrado.'));
   if(eliminado)
    cartao.appendChild(el('p','ji-objetivo',
     primeiroNome(eliminado.nome)+' também saiu: era '+
     (eliminado.papel==='infiltrado'?'infiltrado':'cidadão')+'.'));
   else if(protegido)
    cartao.appendChild(el('p','ji-objetivo',
     primeiroNome(protegido.nome)+' foi protegido pelo anjo.'));
  }else if(protegido){
   cartao.appendChild(el('div','ji-aviso-curto verde',
    'Protegida pelo anjo 👼'));
   cartao.appendChild(el('p','ji-objetivo',
    primeiroNome(protegido.nome)+' ia sair, mas o anjo protegeu.'));
  }else if(publica.empate||!eliminado){
   var empatadosNomes=(publica.desempateIds||[]).map(function(id){
    var j=publica.jogadores.filter(function(x){ return x.id===id; })[0];
    return j?primeiroNome(j.nome):'';
   }).filter(Boolean).join(' e ');
   cartao.appendChild(el('div','ji-aviso-curto',
    publica.empate&&empatadosNomes?
     'Empate: rodada de desempate ⚖️':'Empate: ninguém saiu ⚖️'));
   if(publica.empate&&empatadosNomes)
    cartao.appendChild(el('p','ji-objetivo',
     'Só '+empatadosNomes+' jogam o desempate.'));
  }else if(eliminado.papel==='infiltrado'){
   cartao.appendChild(el('div','ji-aviso-curto verde',
    'Pegamos um infiltrado! ✝️'));
   cartao.appendChild(el('p','ji-objetivo',
    primeiroNome(eliminado.nome)+' era o infiltrado.'));
  }else{
   cartao.appendChild(el('div','ji-aviso-curto vermelho',
    'Uma ovelha foi perdida 🐑'));
   cartao.appendChild(el('p','ji-objetivo',
    primeiroNome(eliminado.nome)+' era cidadão.'));
  }
 }
 corpo.appendChild(cartao);
 desenharJogadores(corpo,publica);
 desenharChat(corpo,publica);
 if(publica.fase==='descricao'||publica.fase==='votacao'){
  var acoes=el('div','ji-partida-padrao');
  var falar=el('button','ji-falar-grande','Falar');
  falar.type='button';
  falar.onclick=function(){ alternarMicrofone(); };
  var votar=el('button','ji-votar-grande','Votar');
  votar.type='button';
  votar.disabled=publica.fase!=='votacao'||!vivoEu;
  votar.onclick=function(){
   // Sem rolar/mover a tela: so destaca os jogadores votaveis.
   var grade=document.getElementById('ji-grade-jogadores');
   if(!grade) return;
   grade.classList.add('destaque-voto');
   setTimeout(function(){ grade.classList.remove('destaque-voto'); },900);
  };
  acoes.append(falar,votar);
  corpo.appendChild(acoes);
 }
 if(publica.fase==='votacao'&&vivoEu){
  var jaVotei=!!(eu&&eu.votou)||!!E.meuVoto;
  // Poderes secretos na votação (só quem tem vê a sua caixa)
  var vivosAgora=publica.jogadores.filter(function(j){
   return j.vivo; }).length;
  if(E.segredo&&E.segredo.poder==='anjo'&&
   (!publica.desempateAtivo||
    (publica.desempateIds||[]).indexOf(E.multi.meuId)>=0)){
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
     if(publica.desempateAtivo&&
        (publica.desempateIds||[]).indexOf(j.id)<0) return;
     var botaoP=el('button','ji-voto'+
      (E.minhaProtecao===j.id?' protegido-escolhido':''),
      '👼 '+j.emoji+' '+primeiroNome(j.nome)+(j.bot?' 🤖':''));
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
      '👼 Protegendo '+(protegidoNome?primeiroNome(protegidoNome.nome):'')+'.'));
    }
   }
   corpo.appendChild(caixaAnjo);
  }
  if(E.segredo&&E.segredo.poder==='sacrificio'&&
   (!publica.desempateAtivo||
    (publica.desempateIds||[]).indexOf(E.multi.meuId)>=0)){
   var caixaSacrificio=el('div','ji-poder-caixa');
   var tituloSacrificio=el('h4');
   tituloSacrificio.innerHTML=ICONE_CORDEIRO+' Seu poder de Sacrifício';
   caixaSacrificio.appendChild(tituloSacrificio);
   var jaUsou=!!E.meuSacrificioUsado||!!E.segredo.poderUsado;
   if(jaUsou){
    caixaSacrificio.appendChild(el('p','',
     'Você já usou o sacrifício nesta partida.'));
   }else{
    caixaSacrificio.appendChild(el('p','',
     'Morra junto e revele a palavra do infiltrado. Uso único.'));
    var botaoS=el('button','ji-sacrificio'+
     (E.sacrificioArmado?' armado':''));
    botaoS.innerHTML=ICONE_CORDEIRO+'<span>'+
     (E.sacrificioArmado?
      'Tem certeza? Toque de novo para se sacrificar':
      'Sacrificar-se e revelar a palavra')+'</span>';
    botaoS.type='button';
    botaoS.onclick=function(){
     if(!E.sacrificioArmado){
      E.sacrificioArmado=true; desenhar(); return;
     }
     E.sacrificioArmado=false; E.sacrificioPreparado=false;
     E.meuSacrificioUsado=true; E.avisoPoder='';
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
  E.meuVoto=null; E.minhaProtecao=null;
 }
 if(publica.fase==='computando'||publica.fase==='resultado')
  E.sacrificioArmado=false;
 atualizarTempoTela();
 atualizarQuemFalando();
}
function desenharFim(corpo,publica){
 corpo.className='ji-corpo ji-fase-fim';
 // Final sem mensagens nem icones de diario/chat (David,
 // 29/12/2026): so resultado, acoes e jogadores revelados.
 var infiltradoVenceu=publica.vencedor==='infiltrados';
 var titulo=el('div','ji-final-titulo',
  infiltradoVenceu?'O inimigo venceu 🔥':
   '🏠 Os cidadãos venceram!');
 corpo.appendChild(titulo);
 // Final limpo (David, 27/12/2026): sem quadro decorativo,
 // sem +1 ponto/legenda de pontos. Botoes de continuar e
 // sair antes da lista detalhada, no padrao Menu Cristao:
 // painel azul-marinho, itens alinhados com icone desenhado,
 // so Jogar de novo dourado em destaque.
 var acoes=el('div','ji-final-acoes');
 var iconeJogar='<svg viewBox="0 0 24 24" aria-hidden="true">'+
  '<path d="M7 4l13 8-13 8z"/></svg>';
 var iconeSair='<svg viewBox="0 0 24 24" aria-hidden="true">'+
  '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4'+
  'M16 17l5-5-5-5M21 12H9"/></svg>';
 if(E.multi.ativo){
  if(E.multi.host)
   linhaBotoes(acoes,[{texto:'Jogar de novo na sala',
    classe:'ji-menu-item destaque',icone:iconeJogar,fn:function(){
     garantirPodeJogar(function(pode){
      if(!pode) return;
      E.partida=null; E.publica=null; E.segredo=null;
      E.modo='lobby'; anunciarSalaAberta(); desenhar();
     }); }}]);
  else acoes.appendChild(el('p','ji-texto',
   'Esperando o anfitrião chamar para outra partida...'));
  // Sair do final em sala volta pra sala (David, 29/12/2026):
  // lobby da mesma sala, nunca aba Jogos. Sair de verdade
  // continua no Menu Cristao (Sair/Desistir).
  linhaBotoes(acoes,[{texto:'Voltar para a sala',
   classe:'ji-menu-item sair',icone:iconeSair,
   fn:function(){
    E.partida=null; E.publica=null; E.segredo=null;
    E.modo='lobby'; anunciarSalaAberta(); desenhar();
   }}]);
 }else{
  linhaBotoes(acoes,[{texto:'Jogar de novo',
   classe:'ji-menu-item destaque',icone:iconeJogar,
   fn:function(){ comecarPartidaSolo(); }}]);
  linhaBotoes(acoes,[{texto:'Voltar',
   classe:'ji-menu-item sair',icone:iconeSair,fn:function(){
     E.modo='inicio'; E.partida=null; E.publica=null;
     E.segredo=null; desenhar(); }}]);
 }
 corpo.appendChild(acoes);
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
  // So o primeiro nome, padrao sempre (David): sem sobrenome
  // nem "(voce)" empilhado; nome completo so no title.
  var nome=el('div','ji-nome',
   primeiroNome(j.nome)+(j.bot?' 🤖':''));
  nome.title=j.nome||'';
  caixa.appendChild(nome);
  caixa.appendChild(el('span','ji-selo '+(j.papel||'cidadao'),
   j.papel==='infiltrado'?'Infiltrado':'Cidadão'));
  if(!j.vivo) caixa.appendChild(el('div','','🚪 eliminado'));
  grade.appendChild(caixa);
 });
 corpo.appendChild(grade);
 desenharAvaliacaoFinal(corpo,publica);
}

// ===== Pause / Avise o criador =====
function caixaPainel(){
 fecharPainel();
 // Abrir o menu na intro tambem recentra (David, 27/12/2026):
 // o toque no pause pode fazer o navegador rolar de lado
 // depois do clique, entao confere de novo no proximo quadro.
 if(window.requestAnimationFrame)
  requestAnimationFrame(recentrarTelaJogo);
 var painel=document.getElementById('ji-painel');
 painel.style.display='flex';
 var caixa=el('div','ji-caixa');
 painel.appendChild(caixa);
 return caixa;
}
function recentrarTelaJogo(){
 // Intro, lobby e partida sempre centralizados (David,
 // 27/12/2026): sem rolagem horizontal residual no corpo/pagina
 // e a tela fixa nunca guarda deslocamento/largura da janela
 // visivel. Vale ao abrir e ao fechar o Menu Cristao/pause.
 if(E&&E.corpo) E.corpo.scrollLeft=0;
 document.querySelectorAll('.ji-tela').forEach(function(t){
  t.style.left='0px'; t.style.width=''; t.style.right='0px';
 });
 if(document.documentElement) document.documentElement.scrollLeft=0;
 if(document.body) document.body.scrollLeft=0;
 if(window.scrollX) window.scrollTo(0,window.scrollY);
}
function fecharPainel(){
 recentrarTelaJogo();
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
 linhaBotoes(caixa,[
  {texto:'Ver os itens',classe:'ji-azul',
   fn:function(){ abrirItens(); }},
  {texto:'Fechar',classe:'ji-cinza',
   fn:function(){ fecharPainel(); }}]);
}
// Itens (David, 28/12/2026): os dois poderes secretos em
// galeria, mesmo caminho da intro e do Menu Cristao; tocar
// num item abre a bio com o efeito real dele.
var ITENS_INFILTRADO=[
 {id:'anjo',nome:'Anjo',resumo:'Protege na votação',
  qtd:'1 por partida · só cidadão',
  icone:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7" r="3"/><path d="M12 10v8M7 21c1-3 3-4 5-4s4 1 5 4M4 8c2 0 4 1 5 3M20 8c-2 0-4 1-5 3"/></svg>',
  texto:'Poder secreto sorteado para um cidadão, nunca para o infiltrado. Em cada votação, escolha uma pessoa viva para proteger: se ela for a eliminada, ela não sai. Só funciona enquanto houver 4 ou mais vivos.'},
 {id:'sacrificio',nome:'Sacrifício',resumo:'Revela a palavra',
  qtd:'1 por partida · uso único · só cidadão',
  icone:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v18M7 8h10M5 21c2-3 4-4 7-4s5 1 7 4"/></svg>',
  texto:'Poder secreto sorteado para um cidadão, nunca para o infiltrado. Na votação, você pode se sacrificar uma única vez: sai junto com o eliminado e a palavra do infiltrado é revelada para os cidadãos.'}
];
function abrirBioItem(item){
 var caixa=caixaPainel();
 caixa.className+=' ji-menu-padrao';
 caixa.appendChild(el('p','ji-tag','ITENS'));
 var icone=el('div','ji-item-bio-icone');
 icone.innerHTML=item.icone;
 caixa.appendChild(icone);
 caixa.appendChild(el('div','ji-item-bio-nome',item.nome));
 caixa.appendChild(el('p','ji-item-bio-qtd',item.qtd));
 caixa.appendChild(el('p','ji-texto',item.texto));
 linhaBotoes(caixa,[
  {texto:'‹ Voltar aos itens',classe:'ji-azul',
   fn:function(){ abrirItens(); }},
  {texto:'Fechar',classe:'ji-cinza',
   fn:function(){ fecharPainel(); }}]);
}
function abrirItens(){
 var caixa=caixaPainel();
 caixa.className+=' ji-menu-padrao';
 caixa.appendChild(el('p','ji-tag',TITULO.toUpperCase()));
 caixa.appendChild(el('h3','','Itens'));
 caixa.appendChild(el('p','ji-texto',
  'Os poderes secretos da partida. Toque num item pra ver o que ele faz.'));
 var grade=el('div','ji-itens-grade');
 ITENS_INFILTRADO.forEach(function(item){
  var carta=el('button','ji-item-carta');
  carta.type='button';
  carta.innerHTML=item.icone;
  carta.appendChild(el('b','',item.nome));
  carta.appendChild(el('span','',item.resumo));
  carta.setAttribute('aria-label','Ver o que faz: '+item.nome);
  carta.onclick=function(){ abrirBioItem(item); };
  grade.appendChild(carta);
 });
 caixa.appendChild(grade);
 linhaBotoes(caixa,[{texto:'Fechar',classe:'ji-cinza',
  fn:function(){ fecharPainel(); }}]);
}
function abrirMenu(){
 // Menu Cristão (padrão escolhido pelo David, 27/12/2026):
 // painel azul-marinho sem colorido, itens alinhados com
 // ícone desenhado, só Continuar dourado em destaque.
 var caixa=caixaPainel();
 caixa.className+=' ji-menu-padrao';
 caixa.appendChild(el('h3','','Menu'));
 caixa.appendChild(el('p','ji-menu-sub',TITULO));
 var ICONES_MENU={
  continuar:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>',
  regras:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19a2 2 0 0 1 2-2h13"/></svg>',
  mic:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 19v3"/></svg>',
  louvor:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V6l10-2v11"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="15" r="2.5"/></svg>',
  salvar:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><path d="M17 21v-8H7v8M7 3v5h8"/></svg>',
  pausar:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14"/></svg>',
  baralho:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="13" height="15" rx="2"/><path d="M8 3h11a2 2 0 0 1 2 2v11"/></svg>',
  avise:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.5 2.9.7a2 2 0 0 1 1.6 2z"/></svg>',
  sair:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg>',
  desistir:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21V4"/><path d="M5 4h12l-2.5 4L17 12H5"/></svg>'
 };
 function item(icone,texto,tipo,fn){
  var b=el('button','ji-menu-item'+(tipo?' '+tipo:''));
  b.type='button';
  b.innerHTML=ICONES_MENU[icone]||'';
  b.appendChild(el('span','',texto));
  b.onclick=fn; caixa.appendChild(b);
 }
 function textoMic(){ return textoBotaoMicrofone()
  .replace(/🎙️|🎤|🔇|🤐/g,'').trim(); }
 function textoLouvor(tocando){ return tocando?
  'Pausar o louvor':'Retomar o louvor'; }
 item('continuar','Continuar','destaque',function(){
  if(E.pausado) continuarDoPause(); else fecharPainel(); });
 item('regras','Regras','',function(){ abrirRegras(); });
 item('baralho','Itens','',function(){ abrirItens(); });
 item('mic',textoMic(),'',function(){
  alternarMicrofone().then(function(){ if(E) abrirMenu(); });
 });
 var estadoMusica=null;
 try{ estadoMusica=window.RC_MIDIA?window.RC_MIDIA.estadoAtual():null; }
 catch(e){}
 item('louvor',textoLouvor(estadoMusica&&estadoMusica.tocando),'',function(){
   try{ if(window.RC_MIDIA) window.RC_MIDIA.alternarPausa(); }catch(e){}
   atualizarBotaoMusica(); abrirMenu();
  });
 item('salvar','Salvar','',function(){
  salvarProgresso(obterProgresso()); salvarSnapshot();
  if(E.pausado) continuarDoPause(); else fecharPainel();
 });
 item('avise','Avise o criador','',function(){
  abrirAvisoCriador(); });
 if(E.modo==='partida'||E.modo==='lobby'||
    E.continuarPendente||E.salaEscolhida)
  item('desistir','Desistir','sair',function(){
   desistirDaPartida(); });
 item('sair','Sair','sair',function(){ fecharInterno(true); });
 caixa.appendChild(el('p','ji-menu-nota',
  (E.pausado?(E.multi.ativo?
   'Na sala a partida continua para os outros enquanto você está aqui. ':
   'A partida com bots está congelada até você continuar. '):'')+
  'O microfone só transmite para quem está na mesma sala. '+
  'O louvor pausa e continua daqui, sem sair do jogo.'));
}
function abrirPause(){
 // Pausar abre o proprio Menu Cristao (conjunto padrao, sem
 // painel duplicado nem botao Fechar repetindo o Continuar).
 if(!E.pausado){
  E.pausado=true;
  if(!E.multi.ativo&&E.partida&&E.partida.prazoFim)
   E.prazoCongelado=Math.max(0,E.partida.prazoFim-Date.now());
 }
 abrirMenu();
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
    fn:function(){ if(E.pausado) abrirPause(); else abrirMenu(); }}]);
  });
 };
 var voltar=el('button','ji-azul','Voltar'); voltar.type='button';
 voltar.onclick=function(){ if(E.pausado) abrirPause(); else abrirMenu(); };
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
function restaurarSoloPendente(restaurado){
 if(restaurado&&restaurado.partida&&restaurado.partida.jogadores&&
    restaurado.partida.fase!=='fim'){
  E.partida=restaurado.partida;
  E.segredo=restaurado.segredo||null;
  E.sacrificioPreparado=!!restaurado.sacrificioPreparado;
  E.meuSacrificioUsado=!!restaurado.meuSacrificioUsado;
  // snapshot de antes dos poderes: completa os campos novos
  E.partida.jogadores.forEach(function(j){
   if(j.poder===undefined) j.poder=null;
   if(j.poderUsado===undefined) j.poderUsado=false;
  });
  if(E.partida.desempateIds===undefined){
   E.partida.desempateIds=[]; E.partida.desempateAtivo=false;
  }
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
  return true;
  }
  return false;
}
function continuarSnapshotPendente(){
 var pendente=E.continuarPendente;
 E.continuarPendente=null;
 if(!pendente){ comecarPartidaSolo(); return; }
 if(pendente.snapSala&&
    restaurarSalaSnapshot(pendente.snapSala)) return;
 if(pendente.restaurado&&
    restaurarSoloPendente(pendente.restaurado)) return;
 E.modo='inicio'; desenhar();
}
function iniciarJogoInfiltrado(container,callbacks){
 fecharInterno(false);
 injetarCss();
 callbacks=callbacks||{};
 E={
  callbacks:callbacks,container:container,
  modo:'inicio',chatAberto:false,escrevendo:false,
  chatVezChave:'',focarDescricao:false,totalSolo:6,tamanhoSala:8,completarBots:true,
  avisoSala:'',rascunho:'',meuVoto:null,ultimoPar:null,
  minhaProtecao:null,sacrificioArmado:false,sacrificioPreparado:false,
  avisoPoder:'',meuSacrificioUsado:false,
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
 var menuBtn=el('button','ji-menu-btn ji-menu-cristao-btn','⋮');
 menuBtn.id='ji-menu'; menuBtn.type='button';
 menuBtn.setAttribute('aria-label','Menu');
 menuBtn.title='Menu';
 menuBtn.onclick=function(){ abrirMenu(); };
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
 topo.append(mic,pause,menuBtn);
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
  // Intro primeiro, sem etapa "Conferindo" piscando (David,
  // 27/12/2026): o bloqueio confere em segundo plano com teto
  // de 3,5s; se estiver bloqueado, aplicarStatusAvaliacao
  // troca uma vez para a tela do cronometro. Entrar em sala/
  // solo tambem passa por garantirPodeJogar.
  seguirAbertura();
  verificarStatusAvaliacao();
  return retorno;
 }
 E.avaliacao.estado='indisponivel';
 seguirAbertura();
 return retorno;
 function seguirAbertura(){
 if(callbacks.salaPendente&&callbacks.salaPendente.codigo)
  E.salaEscolhida=callbacks.salaPendente;
 // Convite pra jogar: entra direto na sala do convite.
 if(callbacks.salaConvite&&callbacks.salaConvite.codigo){
  E.modo='inicio';
  desenhar();
  entrarNaSala(String(callbacks.salaConvite.codigo).toUpperCase(),
   !!callbacks.salaConvite.host,
   {nomeSala:callbacks.salaConvite.nomeSala||'',
    trancada:!!callbacks.salaConvite.trancada});
  return;
 }
 // Intro primeiro (David, 27/12/2026): jogo em andamento nao
 // abre sozinho nem pula a introducao. O snapshot fica
 // pendente e o botao principal vira Continuar.
 var snapSala=null;
 try{ snapSala=JSON.parse(localStorage.getItem(
  CHAVE_SNAPSHOT)||'null'); }catch(e){}
 var restaurado=callbacks.restaurarEstado;
 var salaPendente=snapSala&&snapSala.jogo===JOGO_ID&&
  snapSala.estado&&snapSala.estado.sala&&
  snapSala.estado.sala.codigo&&
  (snapSala.estado.partida||snapSala.estado.publica)&&
  Date.now()-(snapSala.salvoEm||0)<7*24*3600*1000;
 var soloPendente=restaurado&&restaurado.partida&&
  restaurado.partida.jogadores&&
  restaurado.partida.fase!=='fim';
 if(salaPendente||soloPendente)
  E.continuarPendente={snapSala:salaPendente?snapSala:null,
   restaurado:soloPendente?restaurado:null};
 E.modo='inicio'; desenhar();
 }
}
function fecharInterno(avisarSaida){
 if(!E) return;
 desligarVoltarOndeEstava();
 var sessao=E;
 if(avisarSaida){
  limparSnapshotSeMeu();
  if(sessao.callbacks.aoSairSala){
   try{ sessao.callbacks.aoSairSala(); }catch(e){} }
 }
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
