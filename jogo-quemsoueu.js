// ===== Quem Sou Eu Bíblico — Descubra quem eu sou =====
// Padrão da Rede Cristã: ver PADRAO-REDE-CRISTA.md.
// David (28/12/2026): 9º jogo, solo, em Jogando e aprendendo;
// 100 personagens ilustrados, sombra se mexendo, fácil com
// 4 opções, difícil digitando, narração com a voz do narrador
// do jogo do Davi (mesmo interruptor/ritmo/voz pt-BR do aparelho;
// falas novas não têm gravação própria, então usam esse caminho).
(function(){
'use strict';
var JOGO_ID='quemsoueu', TITULO='Quem Sou Eu Bíblico';
var SLOGAN='Descubra quem eu sou';
var DESCRICAO='Ouça a dica, veja a sombra se mexendo e descubra o personagem da Bíblia.';
var PERSONAGENS=[
['Adão','Fui o primeiro homem e dei nome aos animais.','Gênesis 2:19','Deus formou Adão e o colocou no jardim para cuidar dele.','folha'],
['Eva','Fui a primeira mulher e mãe de todos os viventes.','Gênesis 3:20','Eva recebeu esse nome por ser mãe de todos os viventes.','folha',1],
['Caim','Fui o primeiro filho e apresentei frutos da terra.','Gênesis 4:3','A história de Caim ensina a dominar o pecado e cuidar do irmão.','trigo'],
['Abel','Cuidei de ovelhas e minha oferta agradou a Deus.','Gênesis 4:4','Abel ofereceu a Deus com fé e coração sincero.','ovelha'],
['Sete','Nasci depois de Abel e minha linhagem chamou pelo Senhor.','Gênesis 4:26','Com Sete, as pessoas começaram a invocar o nome do Senhor.','estrela'],
['Noé','Construí uma arca e entrei nela com minha família.','Gênesis 6:14','Noé obedeceu a Deus e construiu a arca antes da chuva.','arca'],
['Sem','Sou filho de Noé e antepassado de Abraão.','Gênesis 11:10','A linhagem de Sem chega até Abraão.','tenda'],
['Cam','Sou filho de Noé e pai de Canaã.','Gênesis 9:18','Cam saiu da arca com Noé e seus irmãos.','tenda'],
['Jafé','Sou filho de Noé e irmão de Sem e Cam.','Gênesis 9:18','Jafé também foi preservado na arca.','tenda'],
['Abraão','Saí da minha terra confiando na promessa de Deus.','Gênesis 12:1','Abraão creu em Deus e saiu sem saber para onde ia.','tenda'],
['Sara','Ri quando ouvi que teria um filho na velhice.','Gênesis 18:12','Sara viu Deus cumprir a promessa com Isaque.','estrela',1],
['Ló','Morei em Sodoma e saí da cidade com minha família.','Gênesis 19:15','Os anjos tiraram Ló de Sodoma antes da destruição.','casa'],
['Isaque','Sou o filho da promessa e pai de Jacó e Esaú.','Gênesis 21:3','Isaque nasceu quando Abraão e Sara já eram velhos.','ovelha'],
['Rebeca','Dei água ao servo de Abraão e aos camelos dele.','Gênesis 24:19','Rebeca foi escolhida para ser esposa de Isaque.','jarro',1],
['Jacó','Sonhei com uma escada que chegava ao céu.','Gênesis 28:12','Jacó viu anjos subindo e descendo na escada.','escada'],
['Raquel','Fui esposa amada de Jacó e mãe de José e Benjamim.','Gênesis 29:18','Jacó trabalhou anos para se casar com Raquel.','ovelha',1],
['Lia','Fui esposa de Jacó e mãe de Judá.','Gênesis 29:35','Da linhagem de Lia veio Judá.','flor',1],
['José','Meus irmãos me venderam, mas Deus me levantou no Egito.','Gênesis 50:20','José perdoou os irmãos e salvou muitas vidas.','trigo'],
['Benjamim','Sou o filho mais novo de Jacó.','Gênesis 35:18','Benjamim era irmão de José por parte de mãe.','estrela'],
['Judá','Ofereci ficar no lugar de Benjamim no Egito.','Gênesis 44:33','Judá mostrou arrependimento e amor pelo pai.','leao'],
['Moisés','Abri o mar com meu cajado e recebi as tábuas da lei.','Êxodo 14:21','Deus usou Moisés para libertar Israel do Egito.','tabuas'],
['Arão','Fui irmão de Moisés e primeiro sumo sacerdote.','Êxodo 28:1','Arão ajudou Moisés a falar com o povo.','cajado'],
['Miriã','Cantei com tamborim depois da travessia do mar.','Êxodo 15:20','Miriã liderou as mulheres em louvor a Deus.','musica',1],
['Josué','Guiei Israel na conquista de Jericó.','Josué 6:20','Josué confiou em Deus e as muralhas caíram.','espada'],
['Calebe','Espiei a terra e confiei que Deus nos daria vitória.','Números 13:30','Calebe seguiu a Deus de todo o coração.','uva'],
['Raabe','Escondi os espias e amarrei um cordão vermelho na janela.','Josué 2:18','Raabe creu em Deus e protegeu os espias.','cordao',1],
['Débora','Fui juíza e profetisa em Israel.','Juízes 4:4','Débora julgava Israel debaixo de uma palmeira.','palmeira',1],
['Gideão','Venci com trezentos homens, trombetas e cântaros.','Juízes 7:20','Deus deu vitória a Gideão com poucos homens.','trombeta'],
['Sansão','Minha força estava ligada ao meu voto e aos meus cabelos.','Juízes 16:17','Sansão foi separado para Deus desde o ventre.','leao'],
['Dalila','Descobri o segredo da força de Sansão.','Juízes 16:18','Dalila insistiu até Sansão contar seu segredo.','flor',1],
['Rute','Disse a Noemi: o teu povo será o meu povo.','Rute 1:16','Rute foi fiel a Noemi e a Deus.','trigo',1],
['Noemi','Voltei a Belém com minha nora Rute.','Rute 1:22','Noemi viu Deus restaurar sua história.','casa',1],
['Boaz','Deixei Rute colher no meu campo e casei com ela.','Rute 2:8','Boaz foi generoso e resgatador da família.','trigo'],
['Samuel','Ouvi Deus me chamar ainda menino, de noite.','1 Samuel 3:10','Samuel respondeu: fala, Senhor, teu servo ouve.','lampara'],
['Eli','Fui sacerdote e criei Samuel no templo.','1 Samuel 3:1','Eli ensinou Samuel a responder a Deus.','templo'],
['Saul','Fui o primeiro rei de Israel.','1 Samuel 10:24','Saul começou bem, mas desobedeceu a Deus.','coroa'],
['Davi','Toquei harpa, cuidei de ovelhas e venci o gigante.','1 Samuel 17:50','Davi confiou no Senhor contra Golias.','harpa'],
['Jônatas','Fiz aliança de amizade com Davi.','1 Samuel 18:3','Jônatas amou Davi como a si mesmo.','arco'],
['Mical','Desci Davi pela janela para ele fugir de Saul.','1 Samuel 19:12','Mical ajudou Davi a escapar.','casa',1],
['Abigail','Impedí Davi de derramar sangue com palavras sábias.','1 Samuel 25:33','Abigail agiu com sabedoria e paz.','jarro',1],
['Salomão','Pedi sabedoria a Deus e construí o templo.','1 Reis 3:9','Salomão pediu coração sábio para governar.','coroa'],
['Elias','Orei e caiu fogo do céu no monte Carmelo.','1 Reis 18:38','Deus respondeu Elias com fogo.','fogo'],
['Eliseu','Recebi a capa de Elias e vi o Jordão se abrir.','2 Reis 2:14','Eliseu seguiu Elias e recebeu porção dobrada.','capa'],
['Naamã','Mergulhei sete vezes no Jordão e fiquei curado.','2 Reis 5:14','Naamã obedeceu e foi curado da lepra.','agua'],
['Jonas','Fugi de Deus e fui engolido por um grande peixe.','Jonas 1:17','Jonas aprendeu que Deus tem misericórdia.','peixe'],
['Daniel','Orei mesmo com decreto contra mim e Deus fechou a boca dos leões.','Daniel 6:22','Daniel permaneceu fiel na Babilônia.','leao'],
['Sadraque','Não me curvei diante da estátua e saí da fornalha.','Daniel 3:17','Sadraque confiou em Deus no fogo.','fogo'],
['Mesaque','Entrei na fornalha com meus amigos por não adorar a imagem.','Daniel 3:23','Mesaque permaneceu fiel com Sadraque e Abednego.','fogo'],
['Abednego','Deus me livrou da fornalha ardente.','Daniel 3:25','Abednego viu Deus presente no meio do fogo.','fogo'],
['Ester','Arrisquei minha vida para salvar meu povo.','Ester 4:16','Ester jejuou e falou com o rei.','coroa',1],
['Mardoqueu','Criei Ester e não me curvei diante de Hamã.','Ester 3:2','Mardoqueu permaneceu fiel a Deus.','livro'],
['Neemias','Reconstruí os muros de Jerusalém chorando e orando.','Neemias 2:17','Neemias liderou o povo na reconstrução.','muro'],
['Esdras','Li a lei de Deus diante do povo reunido.','Neemias 8:3','Esdras ensinou a Palavra ao povo.','livro'],
['Jó','Perdi tudo, mas continuei adorando a Deus.','Jó 1:21','Jó confiou em Deus no sofrimento.','estrela'],
['Isaías','Vi o Senhor no templo e disse: envia-me a mim.','Isaías 6:8','Isaías respondeu ao chamado de Deus.','templo'],
['Jeremias','Fui chamado ainda jovem e chorei por Jerusalém.','Jeremias 1:7','Jeremias falou a Palavra mesmo sofrendo.','jarro'],
['Ezequiel','Vi ossos secos voltarem a viver pela Palavra.','Ezequiel 37:10','Deus mostrou a Ezequiel restauração e vida.','vento'],
['Oséias','Minha família virou sinal do amor fiel de Deus.','Oséias 3:1','Oséias mostrou o amor de Deus por Israel.','coracao'],
['Joel','Profetizei que Deus derramaria o Espírito sobre todos.','Joel 2:28','A promessa de Joel se cumpriu em Pentecostes.','pomba'],
['Amós','Era pastor e anunciei justiça para Israel.','Amós 7:14','Amós chamou o povo a buscar o bem.','ovelha'],
['Miquéias','Anunciei que o Messias nasceria em Belém.','Miquéias 5:2','Miquéias apontou para Belém Efrata.','estrela'],
['Naum','Profetizei a queda de Nínive.','Naum 1:1','Naum anunciou que Deus é refúgio.','muro'],
['Habacuque','Perguntei a Deus e aprendi a viver pela fé.','Habacuque 2:4','O justo viverá pela fé.','torre'],
['Ageu','Chamei o povo a reconstruir a casa de Deus.','Ageu 1:8','Ageu despertou o povo para a obra.','templo'],
['Zacarias','Vi visões e anunciei o Rei humilde sobre um jumentinho.','Zacarias 9:9','Zacarias apontou para Jesus entrando em Jerusalém.','palmeira'],
['Malaquias','Anunciei o mensageiro que prepararia o caminho.','Malaquias 3:1','Malaquias preparou o caminho para João Batista.','caminho'],
['Maria','Recebi o anúncio do anjo e guardei tudo no coração.','Lucas 1:38','Maria disse: faça-se em mim segundo a tua palavra.','pomba',1],
['José de Nazaré','Cuidei de Maria e do menino Jesus em obediência.','Mateus 1:24','José obedeceu ao anjo e protegeu a família.','casa'],
['Jesus','Nasci em Belém, ensinei, curei e dei minha vida por amor.','João 3:16','Jesus é o Salvador prometido.','cruz'],
['João Batista','Batizei no Jordão e preparei o caminho do Senhor.','Mateus 3:3','João apontou para Jesus, o Cordeiro de Deus.','agua'],
['Pedro','Andei sobre as águas e confessei Jesus como Cristo.','Mateus 16:16','Pedro foi pescador chamado por Jesus.','peixe'],
['André','Levei meu irmão Pedro até Jesus.','João 1:42','André apresentou pessoas a Jesus.','peixe'],
['Tiago','Sou filho de Zebedeu e irmão de João.','Marcos 1:19','Tiago deixou as redes para seguir Jesus.','barco'],
['João','Sou o discípulo que Jesus amava e escrevi o Apocalipse.','João 21:20','João escreveu sobre o amor de Deus.','livro'],
['Filipe','Disse a Natanael: vem e vê.','João 1:46','Filipe convidou Natanael a conhecer Jesus.','caminho'],
['Natanael','Ele me viu embaixo da figueira.','João 1:48','Jesus viu Natanael antes de Filipe chamá-lo.','folha'],
['Tomé','Quis ver as marcas dos cravos para crer.','João 20:27','Jesus mostrou as mãos a Tomé e ele creu.','mao'],
['Mateus','Eu cobrava impostos e Jesus me chamou para segui-lo.','Mateus 9:9','Mateus deixou a coletoria e seguiu Jesus.','livro'],
['Tiago filho de Alfeu','Sou um dos doze apóstolos, filho de Alfeu.','Mateus 10:3','Tiago, filho de Alfeu, seguiu Jesus entre os doze.','estrela'],
['Tadeu','Perguntei a Jesus como ele se manifestaria aos discípulos.','João 14:22','Tadeu também é chamado Judas, filho de Tiago.','estrela'],
['Simão Zelote','Sou um dos doze, chamado Zelote.','Lucas 6:15','Simão, o Zelote, seguiu Jesus.','espada'],
['Judas Iscariotes','Cuidei da bolsa e entreguei Jesus por trinta moedas.','Mateus 26:15','Judas traiu Jesus com um beijo.','moedas'],
['Marta','Recebi Jesus em casa e servi enquanto Maria ouvia.','Lucas 10:40','Jesus ensinou Marta sobre a boa parte.','casa',1],
['Maria de Betânia','Derramei perfume precioso nos pés de Jesus.','João 12:3','Maria de Betânia adorou Jesus com entrega.','jarro',1],
['Lázaro','Estive morto quatro dias e Jesus me chamou para fora.','João 11:43','Jesus ressuscitou Lázaro em Betânia.','tumulo'],
['Nicodemos','Fui ver Jesus de noite e ouvi sobre nascer de novo.','João 3:3','Jesus ensinou Nicodemos sobre o novo nascimento.','lua'],
['Zaqueu','Subi numa árvore para ver Jesus passar.','Lucas 19:4','Jesus foi à casa de Zaqueu e ele se arrependeu.','arvore'],
['Maria Madalena','Vi o túmulo vazio e anunciei que Jesus vive.','João 20:18','Maria Madalena foi testemunha da ressurreição.','tumulo',1],
['Paulo','Persegui a igreja, caí no caminho e virei apóstolo.','Atos 9:4','Jesus transformou Saulo em Paulo.','livro'],
['Barnabé','Vendi um campo e encorajei os irmãos.','Atos 4:37','Barnabé significa filho da consolação.','coracao'],
['Timóteo','Aprendi as Escrituras desde criança com minha mãe e avó.','2 Timóteo 3:15','Timóteo foi discípulo amado de Paulo.','livro'],
['Lucas','Escrevi um evangelho e o livro de Atos.','Lucas 1:3','Lucas investigou tudo com cuidado.','livro'],
['Marcos','Escrevi o evangelho e acompanhei Paulo e Barnabé.','Atos 12:25','Marcos contou a história de Jesus servindo.','leao'],
['Silas','Cantei louvores com Paulo na prisão.','Atos 16:25','Deus abriu as portas da prisão.','musica'],
['Lídia','Vendia púrpura e abri minha casa para os irmãos.','Atos 16:14','Lídia creu e hospedou Paulo.','casa',1],
['Priscila','Ensinei Apolo com meu marido Áquila.','Atos 18:26','Priscila explicou o caminho de Deus.','tenda',1],
['Áquila','Trabalhei com Paulo fazendo tendas.','Atos 18:3','Áquila e Priscila serviram juntos.','tenda'],
['Apolo','Falava com fervor e fui ensinado por Priscila e Áquila.','Atos 18:25','Apolo era eloquente nas Escrituras.','livro'],
['Cornélio','Fui centurião e recebi Pedro em minha casa.','Atos 10:24','Deus abriu a porta aos gentios.','casa'],
['Estêvão','Vi o céu aberto e perdoei quem me apedrejava.','Atos 7:59','Estêvão foi o primeiro mártir cristão.','pedra']
];
var ALIASES={'Natanael':['Bartolomeu'],'José de Nazaré':['José'],'Maria de Betânia':['Maria'],'Tiago filho de Alfeu':['Tiago'],'Simão Zelote':['Simão'],'Judas Iscariotes':['Judas']};
var E=null;
function el(tag,classe,texto){var e=document.createElement(tag);if(classe)e.className=classe;if(texto!==undefined)e.textContent=texto;return e;}
function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
function numeroOk(v){return typeof v==='number'&&isFinite(v);}
function normalizar(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();}
function embaralhar(a,semente){var x=a.slice(),s=semente||1;for(var i=x.length-1;i>0;i--){s=(s*9301+49297)%233280;var j=Math.floor((s/233280)*(i+1));var t=x[i];x[i]=x[j];x[j]=t;}return x;}

var CSS=[
'.jquem-tela{position:fixed;inset:0;z-index:999;overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain;display:flex;flex-direction:column;align-items:center;font-family:Poppins,Arial,sans-serif;background:radial-gradient(circle at 50% 0,#1d4b7a,#0a1f3d 58%,#06142a);color:#fff;padding:10px 12px calc(12px + env(safe-area-inset-bottom));box-sizing:border-box}',
'.jquem-tela button,.jquem-tela input{font-family:inherit;touch-action:manipulation}',
'.jquem-hud{width:min(560px,100%);display:flex;align-items:center;gap:8px}',
'.jquem-num{flex:1;min-width:0;background:rgba(255,255,255,.09);border:1px solid rgba(232,197,106,.5);border-radius:999px;padding:6px 10px;text-align:center;box-sizing:border-box}',
'.jquem-num small{display:block;font-size:10.5px;color:#bfdbfe;font-weight:800;letter-spacing:.6px;text-transform:uppercase}',
'.jquem-num b{display:block;font-size:15px;line-height:1.15;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.jquem-pause{width:48px;height:48px;flex:none;border-radius:50%;border:0;background:#fff;color:#0a1f3d;font-size:20px;font-weight:900;cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,.3)}',
'.jquem-slogan{margin:7px 0 0;color:#f2d67e;font-weight:900;font-size:clamp(16px,4.8vw,21px);text-align:center}',
'.jquem-palco{flex:1 0 auto;min-height:0;width:min(560px,100%);display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:10px;padding-top:8px;box-sizing:border-box}',
'.jquem-sala{width:100%;background:radial-gradient(circle at 50% 28%,rgba(59,130,246,.55),rgba(255,255,255,.07) 62%);border:1.5px solid rgba(232,197,106,.75);border-radius:24px;padding:12px;box-sizing:border-box;text-align:center;box-shadow:0 14px 34px rgba(0,0,0,.35)}',
'.jquem-retrato{width:min(190px,48vw,26dvh);aspect-ratio:1;margin:0 auto;animation:jquemBalanca 2.4s ease-in-out infinite;will-change:transform}',
'.jquem-retrato svg{width:100%;height:100%;display:block;filter:drop-shadow(0 0 18px rgba(232,197,106,.55))}',
'.jquem-retrato.sombra svg{filter:brightness(0) saturate(0) drop-shadow(0 0 18px rgba(232,197,106,.8))}',
'@keyframes jquemBalanca{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-8px) rotate(2deg)}}',
'.jquem-dica{margin:10px 0 0;background:rgba(255,255,255,.12);border-radius:16px;padding:12px;font-weight:800;font-size:17px;line-height:1.4}',
'.jquem-narrar{margin-top:10px;border:1.5px solid rgba(232,197,106,.7);background:rgba(255,255,255,.1);color:#f2d67e;border-radius:999px;padding:10px 18px;font-weight:900;cursor:pointer}',
'.jquem-opcoes{width:100%;display:grid;grid-template-columns:1fr 1fr;gap:9px}',
'.jquem-opcao{min-height:54px;border:0;border-radius:16px;background:#fff;color:#0a1f3d;padding:12px;font-size:16px;font-weight:900;cursor:pointer}',
'.jquem-opcao.certa{background:#facc15}.jquem-opcao.errada{background:#fca5a5}',
'.jquem-digitar{width:100%;display:grid;grid-template-columns:1fr auto;gap:9px}',
'.jquem-digitar input{min-width:0;border:1.5px solid rgba(232,197,106,.7);border-radius:16px;padding:14px;font-size:17px;background:#fff;color:#0a1f3d}',
'.jquem-digitar button{border:0;border-radius:16px;padding:0 20px;background:linear-gradient(180deg,#f2d67e,#c9a13b);color:#0a1f3d;font-weight:900;cursor:pointer}',
'.jquem-digitar button:disabled{opacity:.45}',
'.jquem-aviso{min-height:24px;color:#dbeafe;font-weight:800;text-align:center;line-height:1.3}',
'.jquem-painel{position:absolute;inset:0;z-index:7;overflow:hidden;display:flex;align-items:center;justify-content:center;background:rgba(4,17,36,.68);padding:14px;box-sizing:border-box}',
'.jquem-caixa{background:linear-gradient(180deg,#0a1f3d,#123a6d);color:#fff;border:1px solid rgba(232,197,106,.5);border-radius:24px;padding:20px 18px;width:100%;max-width:460px;max-height:100%;overflow:auto;box-sizing:border-box;box-shadow:0 18px 44px rgba(0,0,0,.5);overscroll-behavior:contain}',
'.jquem-caixa h3{font-size:21px;margin:0 0 4px}.jquem-tag{color:#9db8dd;font-size:11.5px;font-weight:800;letter-spacing:1.6px;text-transform:uppercase;margin:0 0 10px}',
'.jquem-info{color:#dbeafe;font-size:13.5px;font-weight:700;line-height:1.5;margin:0 0 8px}.jquem-texto{font-size:15px;line-height:1.55;margin:8px 0}',
'.jquem-menu-item{display:flex;align-items:center;gap:12px;width:100%;box-sizing:border-box;text-align:left;cursor:pointer;border:1.5px solid rgba(232,197,106,.45);background:rgba(255,255,255,.07);color:#fff;border-radius:16px;padding:15px;margin:0 0 10px;font-size:16px;font-weight:800}',
'.jquem-menu-item svg{width:20px;height:20px;flex:none;fill:none;stroke:#f2d67e;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}',
'.jquem-menu-item.destaque{background:linear-gradient(180deg,#f2d67e,#c9a13b);color:#0a1f3d;border:0}.jquem-menu-item.destaque svg{stroke:#0a1f3d}',
'.jquem-menu-item.sair{color:#ffb4ab}.jquem-menu-item.sair svg{stroke:#ffb4ab}',
'.jquem-caixa textarea{width:100%;box-sizing:border-box;border-radius:12px;padding:11px;font-size:16px;font-family:inherit}',
'.jquem-verso{background:rgba(255,255,255,.08);border-left:4px solid #f2d67e;border-radius:10px;padding:11px 13px;margin:12px 0;line-height:1.55}',
'@media (max-height:700px){.jquem-retrato{width:min(140px,38vw,24dvh)}.jquem-dica{font-size:15px;padding:9px}.jquem-opcao{min-height:46px;padding:9px}.jquem-sala{padding:9px}}',
'@media (prefers-reduced-motion:reduce){.jquem-retrato{animation:none}}'
].join('\n');
function injetarCss(){if(document.getElementById('jogo-quemsoueu-css'))return;var s=document.createElement('style');s.id='jogo-quemsoueu-css';s.textContent=CSS;(document.head||document.body).appendChild(s);}

// Ilustração desenhada de cada personagem (varia cor, cabelo,
// barba/veu e símbolo da história). Na pergunta vira sombra.
var CORES=['#7c2d12','#14532d','#1e3a8a','#7e22ce','#0f766e','#9a3412','#831843','#365314','#713f12','#164e63'];
var PELES=['#f2c09a','#d99a68','#b97748','#8d5524','#f6cfb0'];
var CABELOS=['#2b1a12','#4a2c17','#111827','#6b4423','#d6c7b2'];
function simbolo(tipo){
 var mapa={folha:'M50 82 C25 65 28 32 72 18 C76 55 68 78 50 82Z',trigo:'M50 88 V35 M50 48 C35 42 30 30 32 18 C46 22 52 34 50 48 M50 48 C65 42 70 30 68 18 C54 22 48 34 50 48',ovelha:'M28 62 a16 14 0 1 1 10-25 a18 15 0 1 1 24 0 a16 14 0 1 1 10 25Z',estrela:'M50 12 L61 39 L90 40 L67 58 L76 87 L50 70 L24 87 L33 58 L10 40 L39 39Z',arca:'M15 62 H85 L74 84 H28Z M32 62 V42 H68 V62',tenda:'M50 16 L88 84 H12Z M50 48 L66 84 H34Z',casa:'M18 52 L50 22 L82 52 V84 H18Z',jarro:'M38 18 H62 L58 34 C74 46 72 76 50 84 C28 76 26 46 42 34Z',escada:'M32 88 L68 14 M52 88 L86 22 M42 66 H68 M52 46 H78',leao:'M50 18 a32 32 0 1 0 0 64 a32 32 0 1 0 0-64 M38 46 h.1 M62 46 h.1 M42 64 C47 69 53 69 58 64',tabuas:'M28 18 h20 v66 H28Z M52 18 h20 v66 H52Z',cajado:'M62 14 a14 14 0 1 0 14 14 M62 28 V88',musica:'M38 82 V28 l34-8 v48 M38 82 a10 8 0 1 1-2-16 M72 68 a10 8 0 1 1-2-16',espada:'M24 76 L72 18 M62 18 h14 v14 M34 58 l10 10',uva:'M50 28 C42 16 58 12 66 22 M38 42 a12 12 0 1 0 1 0 M62 42 a12 12 0 1 0 1 0 M50 62 a12 12 0 1 0 1 0',cordao:'M28 14 V86 M28 30 C55 18 70 38 84 28',palmeira:'M50 88 C48 62 48 42 54 28 M54 28 C38 14 22 18 14 30 M54 28 C66 12 82 14 88 26 M54 28 C48 10 34 6 24 12',trombeta:'M16 42 h48 l22-14 v44 L64 58 H16Z',flor:'M50 50 a12 12 0 1 0 1 0 M50 14 a10 14 0 1 0 1 0 M50 86 a10 14 0 1 0 1 0 M14 50 a14 10 0 1 0 1 0 M86 50 a14 10 0 1 0 1 0',lampara:'M28 62 h44 l-8 20 H36Z M50 20 C60 34 60 44 50 52 C40 44 40 34 50 20Z',templo:'M16 34 L50 16 L84 34 M24 84 V42 M42 84 V42 M58 84 V42 M76 84 V42 M14 84 H86',coroa:'M16 72 L24 32 L42 54 L50 24 L60 54 L78 32 L84 72Z M18 84 H82',harpa:'M30 14 C66 24 78 52 58 86 H30Z M40 24 V76 M52 30 V72',arco:'M28 12 C58 34 58 66 28 88 M28 12 L76 50 L28 88',fogo:'M50 10 C66 34 82 46 76 68 C70 88 30 88 24 68 C18 48 38 36 42 22 C48 34 56 36 58 28 C56 20 52 14 50 10Z',capa:'M34 14 h32 l12 70 H22Z',agua:'M14 42 C28 30 40 54 54 42 C66 32 76 44 88 38 M14 66 C28 54 40 78 54 66 C66 56 76 68 88 62',peixe:'M14 50 C34 24 66 24 86 50 C66 76 34 76 14 50Z M68 44 h.1',livro:'M28 18 C40 12 48 16 50 22 C52 16 60 12 72 18 V82 C60 76 52 80 50 86 C48 80 40 76 28 82Z M50 22 V86',muro:'M14 84 V34 h18 V22 h18 v12 h18 V22 h18 v62Z M14 56 H86',vento:'M14 38 h44 a14 14 0 1 0-14-14 M14 62 h58 a14 14 0 1 1-14 14',coracao:'M50 84 C18 62 16 34 34 24 C45 18 50 28 50 34 C50 28 55 18 66 24 C84 34 82 62 50 84Z',pomba:'M22 62 C38 34 62 24 84 28 C70 38 68 48 76 58 C58 76 34 78 22 62Z M34 62 C24 72 16 74 10 72',monte:'M10 84 L42 28 L58 52 L68 36 L90 84Z',torre:'M34 88 V30 h32 v58 M28 30 h44 M42 48 h16',caminho:'M36 88 C44 62 30 48 48 30 C58 20 58 14 54 10 M66 88 C62 62 76 46 62 28',cruz:'M44 12 h12 v24 h24 v12 H56 v40 H44 V48 H20 V36 h24Z',barco:'M16 62 h68 l-10 22 H28Z M50 62 V18 l24 30 H50',mao:'M34 86 V42 a8 8 0 0 1 16 0 V30 a8 8 0 0 1 16 0 v28 c10-8 20 2 14 14 C74 84 62 90 50 90Z',moedas:'M34 34 a20 20 0 1 0 1 0 M66 62 a20 20 0 1 0 1 0',tumulo:'M18 84 V46 a32 32 0 0 1 64 0 v38 M38 84 V58 a12 12 0 0 1 24 0 v26',lua:'M70 14 a38 38 0 1 0 16 56 A30 30 0 0 1 70 14Z',arvore:'M50 88 V52 M50 52 a28 28 0 1 1 1 0',pedra:'M24 76 L36 34 L62 20 L82 48 L74 80Z'};
 return mapa[tipo]||mapa.estrela;
}
function retrato(i,revelado){
 var p=PERSONAGENS[i],cor=CORES[i%CORES.length],pele=PELES[i%PELES.length],cabelo=CABELOS[(i*2)%CABELOS.length],mulher=!!p[5];
 var barba=mulher?'':'<path d="M72 92 C78 122 122 122 128 92 C124 132 76 132 72 92Z" fill="'+cabelo+'"/>';
 var veu=mulher?'<path d="M52 58 C58 18 142 18 148 58 L154 132 C132 116 68 116 46 132Z" fill="'+cor+'" opacity=".9"/>':'';
 return '<svg viewBox="0 0 200 200" role="img" aria-label="'+(revelado?p[0]:'Sombra do personagem')+'">'+
 '<rect width="200" height="200" rx="28" fill="#123a6d"/><circle cx="100" cy="92" r="72" fill="#f2d67e" opacity=".22"/>'+veu+
 '<path d="M38 200 C44 148 68 132 100 132 C132 132 156 148 162 200Z" fill="'+cor+'"/>'+
 '<ellipse cx="100" cy="82" rx="34" ry="40" fill="'+pele+'"/>'+
 '<path d="M64 76 C62 38 138 38 136 76 C124 54 76 54 64 76Z" fill="'+cabelo+'"/>'+barba+
 '<circle cx="87" cy="82" r="4" fill="#1f2937"/><circle cx="113" cy="82" r="4" fill="#1f2937"/>'+
 '<path d="M88 104 C95 110 105 110 112 104" fill="none" stroke="#7c2d12" stroke-width="4" stroke-linecap="round"/>'+
 '<g transform="translate(128 122) scale(.58)"><path d="'+simbolo(p[4])+'" fill="none" stroke="#f2d67e" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g></svg>';
}

function obterProgresso(){var p=null;try{p=E&&E.callbacks.obterProgresso?E.callbacks.obterProgresso(JOGO_ID):null;}catch(e){}p=p||{};return{faseMaxima:p.faseMaxima||0,concluiu:p.concluiu||0,tentativas:p.tentativas||0,pontos:p.pontos||0,recorde:p.recorde||0,acertos:p.acertos||0};}
function salvarProgresso(p){if(E)E.progresso=p;try{if(E&&E.callbacks.salvarProgresso)E.callbacks.salvarProgresso(JOGO_ID,p);}catch(e){}}
function obterUsuario(){try{return E&&E.callbacks.obterUsuario?E.callbacks.obterUsuario():null;}catch(e){return null;}}
function obterSupabase(){try{return E&&E.callbacks.obterSupabase?E.callbacks.obterSupabase():null;}catch(e){return null;}}
var CHAVE_SNAPSHOT='rc_jogo_em_andamento';
function gravarSnapshot(){if(!E||E.fechado||E.modo==='final')return;try{localStorage.setItem(CHAVE_SNAPSHOT,JSON.stringify({jogo:JOGO_ID,fase:E.fase,estado:{v:1,fase:E.fase,modoJogo:E.modoJogo,ordem:E.ordem,indice:E.indice,pontos:E.pontos,acertos:E.acertos,revelado:E.revelado},salvoEm:Date.now()}));}catch(e){}}
function limparSnapshotSeMeu(){try{var a=JSON.parse(localStorage.getItem(CHAVE_SNAPSHOT)||'null');if(a&&a.jogo===JOGO_ID)localStorage.removeItem(CHAVE_SNAPSHOT);}catch(e){}}
function validarEstado(s){if(!s||!Array.isArray(s.ordem)||s.ordem.length!==10)return null;var ordem=s.ordem.map(function(v){return numeroOk(v)?clamp(Math.floor(v),0,99):0;});if(new Set(ordem).size!==10)return null;return{fase:numeroOk(s.fase)?clamp(Math.floor(s.fase),0,9):0,modoJogo:s.modoJogo==='dificil'?'dificil':'facil',ordem:ordem,indice:numeroOk(s.indice)?clamp(Math.floor(s.indice),0,9):0,pontos:numeroOk(s.pontos)?Math.max(0,Math.floor(s.pontos)):0,acertos:numeroOk(s.acertos)?clamp(Math.floor(s.acertos),0,10):0,revelado:!!s.revelado};}

// Narração: mesmo narrador do jogo do Davi.
function narradorLigado(){try{return localStorage.getItem('rc_narrador_jogos')!=='0';}catch(e){return true;}}
var vozToken=0,vozAtiva=false;
function melhorVozPtBr(){var vozes=[];try{vozes=window.speechSynthesis.getVoices()||[];}catch(e){}var voz=null,pontos=-99;for(var i=0;i<vozes.length;i++){var v=vozes[i],lang=v.lang||'',nome=v.name||'';if(!/^pt/i.test(lang))continue;var p=/^pt[-_]BR$/i.test(lang)?4:-3;if(/natural|neural|premium|enhanced/i.test(nome))p+=4;if(/francisca|luciana|maria|fernanda/i.test(nome))p+=5;else if(/google|microsoft/i.test(nome))p+=3;if(v.localService)p+=1;if(/compact|espeak|robot/i.test(nome))p-=6;if(p>pontos){pontos=p;voz=v;}}return voz;}
function narrar(texto){try{if(!texto||!narradorLigado()||!('speechSynthesis' in window))return;if(typeof alaridoLigado==='function'&&!alaridoLigado())return;var limpo=String(texto).replace(/["“”«»]/g,'').replace(/\s*[—–]\s*/g,', ').replace(/;/g,'.').replace(/\s+/g,' ').trim();if(!limpo)return;var meu=++vozToken;vozAtiva=true;window.speechSynthesis.getVoices();window.speechSynthesis.cancel();setTimeout(function(){if(meu!==vozToken||!E)return;try{if(window.speechSynthesis.paused)window.speechSynthesis.resume();var u=new SpeechSynthesisUtterance(limpo);u.lang='pt-BR';u.volume=1;u.rate=0.9;u.pitch=0.94;var voz=melhorVozPtBr();if(voz)u.voice=voz;u.onend=u.onerror=function(){if(meu===vozToken)vozAtiva=false;};window.speechSynthesis.speak(u);}catch(e){vozAtiva=false;}},60);}catch(e){}}
function pararNarracao(){vozToken++;if(!vozAtiva)return;vozAtiva=false;try{if('speechSynthesis' in window)window.speechSynthesis.cancel();}catch(e){}}
function textoNarracao(){var p=PERSONAGENS[E.ordem[E.indice]];var t='Quem sou eu? '+p[1];if(E.modoJogo==='facil')t+=' Opções: '+opcoesAtuais().map(function(i){return PERSONAGENS[i][0];}).join(', ')+'.';return t;}

function ordemDaFase(fase){var todos=[];for(var i=0;i<100;i++)todos.push(i);return embaralhar(todos,12345+fase*977).slice(0,10);}
function opcoesAtuais(){var certo=E.ordem[E.indice],candidatos=[];for(var k=1;k<100&&candidatos.length<3;k++){var i=(certo+k*17+E.fase*11+E.indice*7)%100;if(i!==certo&&candidatos.indexOf(i)<0)candidatos.push(i);}return embaralhar([certo].concat(candidatos),999+E.fase*31+E.indice*13);}
function avisar(t){E.aviso=t||'';var a=document.getElementById('jquem-aviso');if(a)a.textContent=E.aviso;}
function pintarHud(){var f=document.getElementById('jquem-fase'),p=document.getElementById('jquem-pontos'),q=document.getElementById('jquem-pergunta');if(f)f.textContent=String(E.fase+1)+' de 10';if(p)p.textContent=E.pontos.toLocaleString('pt-BR');if(q)q.textContent=(E.indice+1)+' de 10';}
function pintar(){pintarHud();var palco=document.getElementById('jquem-palco');if(!palco)return;palco.innerHTML='';var i=E.ordem[E.indice],p=PERSONAGENS[i];var sala=el('div','jquem-sala');var foto=el('div','jquem-retrato'+(E.revelado?'':' sombra'));foto.innerHTML=retrato(i,E.revelado);sala.appendChild(foto);sala.appendChild(el('p','jquem-dica',E.revelado?p[0]+' — '+p[3]:'“'+p[1]+'”'));var narrarBtn=el('button','jquem-narrar','▶ Narração');narrarBtn.type='button';narrarBtn.setAttribute('aria-label','Ouvir narração da dica e das opções');narrarBtn.onclick=function(){narrar(E.revelado?p[0]+'. '+p[3]+' Está escrito em '+p[2]+'.':textoNarracao());};sala.appendChild(narrarBtn);palco.appendChild(sala);
 if(E.revelado){var prox=el('button','jquem-opcao certa',E.indice>=9?'Ver resultado':'Próxima pergunta');prox.type='button';prox.style.width='100%';prox.onclick=proxima;palco.appendChild(prox);}
 else if(E.modoJogo==='facil'){var grade=el('div','jquem-opcoes');opcoesAtuais().forEach(function(op){var b=el('button','jquem-opcao',PERSONAGENS[op][0]);b.type='button';b.onclick=function(){responder(op===i,b);};grade.appendChild(b);});palco.appendChild(grade);}
 else{var form=el('div','jquem-digitar');var input=document.createElement('input');input.id='jquem-resposta';input.placeholder='Digite quem é...';input.autocomplete='off';input.setAttribute('aria-label','Digite o nome do personagem');var enviar=el('button','','Responder');enviar.type='button';enviar.disabled=true;input.oninput=function(){enviar.disabled=!input.value.trim();};function mandar(){var nome=normalizar(input.value),certos=[p[0]].concat(ALIASES[p[0]]||[]);responder(certos.some(function(n){return normalizar(n)===nome;}),null);}enviar.onclick=mandar;input.onkeydown=function(ev){if(ev.key==='Enter'&&input.value.trim())mandar();};form.append(input,enviar);palco.appendChild(form);}
 var aviso=el('p','jquem-aviso',E.aviso||'');aviso.id='jquem-aviso';palco.appendChild(aviso);}
function responder(certo,botao){if(E.revelado||E.modo!=='jogando')return;E.revelado=true;if(certo){E.acertos++;E.pontos+=E.modoJogo==='dificil'?20:10;avisar('Isso mesmo! Aprendeu com a Palavra.');}else avisar('Era '+PERSONAGENS[E.ordem[E.indice]][0]+'. Veja a história e continue.');if(botao)botao.className+=' '+(certo?'certa':'errada');gravarSnapshot();setTimeout(pintar,botao?450:0);}
function proxima(){pararNarracao();if(E.indice>=9){completarFase();return;}E.indice++;E.revelado=false;E.aviso='';gravarSnapshot();pintar();narrar(textoNarracao());}
function iniciarFase(fase,estado,modoJogo){E.fase=clamp(fase,0,9);E.modoJogo=estado?estado.modoJogo:(modoJogo||E.modoJogo||'facil');E.ordem=estado?estado.ordem:ordemDaFase(E.fase);E.indice=estado?estado.indice:0;E.pontos=estado?estado.pontos:0;E.acertos=estado?estado.acertos:0;E.revelado=estado?estado.revelado:false;E.modo='jogando';E.aviso='';fecharPainel();pintar();gravarSnapshot();if(!E.revelado)narrar(textoNarracao());}
function escolherModo(fase){E.modo='pause';var caixa=caixaPainel();caixa.appendChild(el('p','jquem-tag',TITULO+' · Fase '+(fase+1)));caixa.appendChild(el('h3','','Como quer jogar?'));caixa.appendChild(el('p','jquem-texto','A sombra se mexe, o narrador lê a dica e você descobre quem é.'));itemMenu(caixa,'continuar','Fácil — 4 opções','destaque',function(){iniciarFase(fase,null,'facil');});itemMenu(caixa,'regras','Difícil — eu digito','',function(){iniciarFase(fase,null,'dificil');});itemMenu(caixa,'sair','Sair','sair',function(){fecharInterno(true);});}
function completarFase(){E.modo='final';pararNarracao();var p=obterProgresso();p.tentativas=(p.tentativas||0)+1;p.pontos=(p.pontos||0)+1;p.acertos=(p.acertos||0)+E.acertos;p.recorde=Math.max(p.recorde||0,E.pontos);p.faseMaxima=Math.max(p.faseMaxima||0,Math.min(9,E.fase+1));if(E.fase>=9)p.concluiu=(p.concluiu||0)+1;salvarProgresso(p);try{localStorage.setItem(CHAVE_SNAPSHOT,JSON.stringify({jogo:JOGO_ID,fase:Math.min(9,E.fase+1),estado:null,salvoEm:Date.now()}));}catch(e){}var caixa=caixaPainel();caixa.appendChild(el('p','jquem-tag',TITULO+' · Fase '+(E.fase+1)));caixa.appendChild(el('h3','','Descobriu quem eu sou!'));caixa.appendChild(el('p','jquem-texto','Acertou '+E.acertos+' de 10 · '+E.pontos.toLocaleString('pt-BR')+' pontos.'));caixaVersiculo(caixa,'João 1:48');itemMenu(caixa,'continuar',E.fase<9?'Próxima fase':'Jogar de novo','destaque',function(){escolherModo(Math.min(9,E.fase+1));});itemMenu(caixa,'sair','Sair','sair',function(){fecharInterno(true);});}

function caixaPainel(){fecharPainel();var tela=document.getElementById('jogo-quemsoueu-tela');var painel=el('div','jquem-painel');painel.id='jquem-painel';var caixa=el('div','jquem-caixa');painel.appendChild(caixa);tela.appendChild(painel);return caixa;}
function fecharPainel(){var p=document.getElementById('jquem-painel');if(p)p.remove();}
var ICONES={continuar:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>',regras:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19a2 2 0 0 1 2-2h13"/></svg>',louvor:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V6l10-2v11"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="15" r="2.5"/></svg>',salvar:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><path d="M17 21v-8H7v8M7 3v5h8"/></svg>',avise:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.5 2.9.7a2 2 0 0 1 1.6 2z"/></svg>',sair:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg>',voltar:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>',narrador:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5L6 9H3v6h3l5 4zM15 9a4 4 0 0 1 0 6M18 6a8 8 0 0 1 0 12"/></svg>'};
function itemMenu(caixa,icone,texto,tipo,fn){var b=el('button','jquem-menu-item'+(tipo?' '+tipo:''));b.type='button';b.innerHTML=ICONES[icone]||'';b.appendChild(el('span','',texto));b.onclick=fn;caixa.appendChild(b);return b;}
function caixaVersiculo(caixa,ref){var box=el('div','jquem-verso');box.appendChild(el('b','','Está escrito em '+ref));var corpo=el('div','','Carregando o versículo…');box.appendChild(corpo);caixa.appendChild(box);var fn=E&&E.callbacks.mostrarVersiculo;if(!fn){corpo.textContent='Leia em '+ref+' na aba Bíblia.';return;}try{var r=fn(ref,corpo);if(r&&r.catch)r.catch(function(){corpo.textContent='Leia em '+ref+' na aba Bíblia.';});}catch(e){corpo.textContent='Leia em '+ref+' na aba Bíblia.';}}
function abrirRegras(){var caixa=caixaPainel();caixa.appendChild(el('h3','','Regras'));caixa.appendChild(el('p','jquem-tag',TITULO));['A sombra do personagem se mexe na sala. Ouça a narração e leia a dica.','Fácil: toque numa das 4 opções. Difícil: digite o nome.','São 100 personagens, incluindo Lázaro e os discípulos.','Ao responder, o personagem aparece com a história e a referência.'].forEach(function(t){caixa.appendChild(el('p','jquem-texto',t));});itemMenu(caixa,'voltar','Voltar','destaque',function(){abrirPause(true);});}
function abrirPause(preservar){if(!preservar){E.modoAntesPause=E.modo;pararNarracao();}E.modo='pause';gravarSnapshot();var caixa=caixaPainel();caixa.appendChild(el('h3','','Menu'));caixa.appendChild(el('p','jquem-tag',TITULO));caixa.appendChild(el('p','jquem-info','Fase '+(E.fase+1)+' · Pergunta '+(E.indice+1)+' de 10 · '+E.pontos.toLocaleString('pt-BR')+' pontos'));itemMenu(caixa,'continuar','Continuar','destaque',function(){fecharPainel();E.modo='jogando';pintar();});itemMenu(caixa,'regras','Regras','',abrirRegras);itemMenu(caixa,'narrador',narradorLigado()?'Narrador: ligado':'Narrador: desligado','',function(){try{localStorage.setItem('rc_narrador_jogos',narradorLigado()?'0':'1');}catch(e){}if(!narradorLigado())pararNarracao();abrirPause(true);});var estado=null;try{estado=window.RC_MIDIA?window.RC_MIDIA.estadoAtual():null;}catch(e){}itemMenu(caixa,'louvor',estado&&estado.tocando?'Pausar o louvor':'Retomar o louvor','',function(){try{if(window.RC_MIDIA)window.RC_MIDIA.alternarPausa();}catch(e){}abrirPause(true);});itemMenu(caixa,'salvar','Salvar','',function(){var p=obterProgresso();p.faseMaxima=Math.max(p.faseMaxima||0,E.fase);p.recorde=Math.max(p.recorde||0,E.pontos);salvarProgresso(p);gravarSnapshot();avisar('Progresso salvo.');abrirPause(true);});itemMenu(caixa,'avise','Avise o criador','',function(){abrirAviso(function(){abrirPause(true);});});itemMenu(caixa,'sair','Sair','sair',function(){fecharInterno(true);});}
function abrirAviso(voltarFn){var caixa=caixaPainel();caixa.appendChild(el('h3','','Avise o criador'));caixa.appendChild(el('p','jquem-tag',TITULO));caixa.appendChild(el('p','jquem-texto','Encontrou um problema? Escreva aqui que o criador recebe.'));var texto=document.createElement('textarea');texto.rows=4;texto.placeholder='Digite o problema aqui...';caixa.appendChild(texto);var enviar=itemMenu(caixa,'avise','Enviar aviso','destaque',function(){var msg=texto.value.trim();if(!msg){texto.focus();return;}enviar.disabled=true;enviarAviso(msg,function(ok){var c2=caixaPainel();c2.appendChild(el('h3','',ok?'Aviso enviado':'Aviso guardado'));c2.appendChild(el('p','jquem-texto',ok?'Obrigado! O criador vai ver.':'Sem conexão agora: ficou guardado neste aparelho.'));itemMenu(c2,'continuar','Continuar','destaque',voltarFn);});});itemMenu(caixa,'voltar','Voltar','',voltarFn);}
function enviarAviso(msg,cb){var ref=PERSONAGENS[E.ordem[E.indice]][2];var info={jogoId:JOGO_ID,jogoTitulo:TITULO,faseIndice:E.fase,faseTitulo:'Fase '+(E.fase+1),referencia:ref,mensagem:msg};if(E.callbacks.avisarCriador){try{var r=E.callbacks.avisarCriador(info);if(r&&r.then)r.then(function(ok){cb(ok!==false);},function(){cb(false);});else cb(r!==false);}catch(e){cb(false);}return;}var conta=obterUsuario(),cliente=obterSupabase();try{var fila=JSON.parse(localStorage.getItem('rc_avisos_criador')||'[]');fila.push({fase:TITULO+' — Fase '+(E.fase+1),referencia:ref,mensagem:msg,usuario:conta?(conta.usuario||conta.nome||''):'',criado_em:new Date().toISOString()});localStorage.setItem('rc_avisos_criador',JSON.stringify(fila));}catch(e){}if(cliente&&conta&&conta.id)cliente.from('avisos_criador').insert({usuario_id:conta.id,fase:info.faseTitulo,referencia:ref,mensagem:msg}).then(function(r){cb(!r.error);},function(){cb(false);});else cb(false);}
function fecharInterno(avisarSaida){if(!E)return;pararNarracao();E.fechado=true;var tela=document.getElementById('jogo-quemsoueu-tela');if(tela)tela.remove();document.removeEventListener('keydown',E.teclas);document.removeEventListener('visibilitychange',E.visibilidade);var callbacks=E.callbacks;E=null;if(avisarSaida&&callbacks.aoSair)try{callbacks.aoSair();}catch(e){}}
function iniciarJogoQuemSouEu(container,callbacks){callbacks=callbacks||{};var alvo=typeof container==='string'?document.getElementById(container):container;if(!alvo)return null;if(E)fecharInterno(false);injetarCss();var antigo=document.getElementById('jogo-quemsoueu-tela');if(antigo)antigo.remove();E={callbacks:callbacks,container:alvo,modo:'jogando',modoJogo:'facil',fase:0,ordem:ordemDaFase(0),indice:0,pontos:0,acertos:0,revelado:false,fechado:false,progresso:null,aviso:''};E.progresso=obterProgresso();var fase=numeroOk(callbacks.faseInicial)?clamp(Math.floor(callbacks.faseInicial),0,9):clamp(E.progresso.faseMaxima||0,0,9);var estado=null,r=callbacks.restaurarEstado;if(r&&typeof r==='object'){estado=validarEstado(r.estado&&typeof r.estado==='object'?r.estado:r);if(estado)fase=estado.fase;else if(r.estado)limparSnapshotSeMeu();}
 var tela=el('div','jquem-tela');tela.id='jogo-quemsoueu-tela';var hud=el('div','jquem-hud');[['Fase','jquem-fase'],['Pontos','jquem-pontos'],['Pergunta','jquem-pergunta']].forEach(function(par){var n=el('div','jquem-num');n.appendChild(el('small','',par[0]));var b=el('b','','');b.id=par[1];n.appendChild(b);hud.appendChild(n);});var pause=el('button','jquem-pause','⋮');pause.id='jquem-pause';pause.type='button';pause.setAttribute('aria-label','Menu Cristão');pause.onclick=function(){if(E&&E.modo==='jogando')abrirPause(false);};hud.appendChild(pause);tela.appendChild(hud);tela.appendChild(el('p','jquem-slogan',SLOGAN));var palco=el('div','jquem-palco');palco.id='jquem-palco';tela.appendChild(palco);document.body.appendChild(tela);
 E.teclas=function(ev){if(!E||E.modo!=='jogando')return;if(ev.key==='Escape')abrirPause(false);};document.addEventListener('keydown',E.teclas);
 E.visibilidade=function(){if(!E)return;if(document.hidden){gravarSnapshot();pararNarracao();}};document.addEventListener('visibilitychange',E.visibilidade);
 E.fase=fase;E.ordem=estado?estado.ordem:ordemDaFase(fase);pintarHud();
 if(estado)iniciarFase(fase,estado);else escolherModo(fase);
 return{fechar:function(){fecharInterno(true);},estado:function(){return E;}};}
window.iniciarJogoQuemSouEu=iniciarJogoQuemSouEu;
window.fecharJogoQuemSouEu=function(){fecharInterno(false);};
window.JOGO_QUEMSOUEU_DADOS={id:JOGO_ID,titulo:TITULO,descricao:DESCRICAO,slogan:SLOGAN,personagens:PERSONAGENS,iniciar:iniciarJogoQuemSouEu,fechar:function(){fecharInterno(false);},estado:function(){return E;}};
})();
