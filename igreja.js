// ===== Aba Igreja ❤️‍🔥 da Rede Cristã (pacote v81, acumulado) =====
// Base v1.80 + pedidos do David (27/12/2026):
// 2. Última opção do carrossel é sempre o card + de criar igreja.
// 3. Perfil aberto: endereço, pastor local, ministério, cidade,
//    Pr na foto/card, km automático estilo Tinder (David,
//    28/12/2026): a localização do aparelho de quem vê
//    confronta com a localização/endereço da igreja e o km
//    aparece na informação/perfil e no card/capa, junto da
//    cidade, ao pesquisar. Ninguém escreve km à mão.
//    4 pastores com título (Pastor, Presidente, Vice-Presidente,
//    Regional, Dirigente, Auxiliar, Jubilado); só os 4 editam.
//    Título Local removido (David, 28/12/2026): quem já tinha
//    Local salvo passa a Pastor (valor vazio padrão).
// 4. Amém/Comentários/Compartilhar alinhados, larguras iguais.
// 5. Igreja Rede Cristã é do sistema, para ensinar: capa com a
//    imagem aprovada, cidade Itápolis - SP, 4 pastores vazios,
//    sem pastor local; feed/anúncios de exemplo explicam o uso.
//    Nela não há botão de ser ovelha nem selo — é a única
//    igreja assim.
// 8. Botões Feed/Anúncios/Ovelhas e Perfil/Ovelha-ou-Sair;
//    antes de virar Sair, o botão é Ovelha (David,
//    28/12/2026): quem ainda não é ovelha toca pra ser, e só
//    depois de ser ovelha o mesmo botão vira Sair. O círculo
//    pequeno com desenho de ovelha na capa continua (só nas
//    igrejas de verdade), ovelha de uma igreja só, clicar de
//    novo sai, aprovação instantânea (lógica em
//    selos-igreja.js). Pastor já vê Sair (sair como pastor) e
//    a igreja de exemplo não concede ovelha. Perfil só
//    aparece pro criador/dono,
//    porque o perfil da igreja já está aberto no detalhe.
//    Lista Ovelhas: você primeiro, depois online, depois
//    offline (presença global do index).
// 17. Barra de procurar igreja pelo nome ou @ do pastor.
// Nuvem: tabelas igrejas/igreja_publicacoes (sql-igreja-v81.sql).
// Sem as tabelas ainda, guarda neste aparelho.
// v82 (27/12/2026, sem publicar):
// 7. Anúncio clicável: tocar abre o card com o texto completo
//    e passar pro lado (ou nas setas) vê os outros anúncios.
// 8. Só a conta criador edita a igreja de exemplo, pra teste;
//    ela continua exemplo, 4 pastores vazios, sem ovelha.
// 9. Pastor/moderador consegue sair da igreja (Sair habilitado
//    pra pastor também; selo cai em selos-igreja.js).
// Não toca em progresso, horas nem cronômetros.
(function () {
  'use strict';
  if (window.RC_IGREJA) return;

  // Sem OK nativo (David, 27/12/2026): aviso dentro da tela.
  function avisoTela(texto) {
    if (window.avisoTela) return window.avisoTela(texto);
    var el = document.createElement('div');
    el.className = 'egg-aviso'; el.textContent = texto;
    el.setAttribute('role', 'status');
    document.body.appendChild(el);
    requestAnimationFrame(function () { el.classList.add('mostra'); });
    setTimeout(function () {
      el.classList.remove('mostra');
      setTimeout(function () { el.remove(); }, 400);
    }, 4200);
  }
  var LS = 'rc_igrejas_v1';
  var LS_REMOVIDOS_EXEMPLO = 'rc_igreja_exemplo_removidos_v1';
  // David (27/12/2026): ao entrar na aba, só o carrossel.
  // O detalhe só aparece depois de tocar na igreja escolhida.
  var igrejas = [], posts = [], selecionadaId = null;
  var painel = null; // 'feed' | 'anuncios' | 'ovelhas' | 'formulario' | null
  var editandoId = null, compositorAberto = false;
  var buscaIgreja = ''; // item 17: procurar pelo nome ou @ do pastor
  var comentariosAbertos = {};
  var anuncioAberto = null; // item 7: {igrejaId, indice} ou null
  var nuvem = false, carregou = false, carregando = false;
  // Km automático: posição do aparelho de quem vê (só neste
  // aparelho, nunca guardada nem enviada; pedida uma vez por
  // sessão, só com a aba Igreja aberta) e a localização
  // marcada no formulário de criar/editar igreja.
  var posicaoAparelho = null, posicaoPedida = false;
  var posicaoNegada = false, coordsFormulario = null;
  var geocodificando = false;
  var capaPendente = '', fotoPostPendente = '', fotoComunicadoPendente = '';

  var css = [
    '#igreja{padding-bottom:150px}',
    '#igreja .ig-topo{display:flex;align-items:center;gap:10px;margin:2px 0 4px}',
    '#igreja .ig-topo-icone{flex:none;width:42px;height:42px;border-radius:12px;background:var(--primaria);color:var(--sobre-primaria);display:flex;align-items:center;justify-content:center;font-size:21px;box-shadow:0 4px 12px rgba(0,0,0,.18)}',
    '#igreja .ig-topo h2{font-size:23px;color:var(--titulo);margin:0}',
    '#igreja .ig-slogan{color:var(--texto-suave);font-size:13.5px;margin:2px 0 14px}',
    '.ig-carrossel-caixa{position:relative}',
    '.ig-carrossel{display:flex;gap:14px;overflow-x:auto;scroll-snap-type:x mandatory;padding:6px 4px 14px;scrollbar-width:none;-webkit-overflow-scrolling:touch}',
    '.ig-carrossel::-webkit-scrollbar{display:none}',
    '.ig-card{flex:0 0 min(62vw,230px);scroll-snap-align:center;background:var(--cartao);border:2px solid var(--borda);border-radius:20px;overflow:hidden;padding:0;text-align:left;cursor:pointer;font-family:var(--fonte-app);box-shadow:0 6px 18px rgba(0,0,0,.14)}',
    '.ig-card.selecionada{border-color:var(--destaque);box-shadow:0 0 0 2px var(--destaque),0 10px 24px rgba(0,0,0,.2)}',
    '.ig-card img{width:100%;aspect-ratio:4/5;object-fit:cover;display:block}',
    '.ig-card-texto{padding:10px 12px 12px}',
    '.ig-card-texto b{display:block;color:var(--titulo);font-size:16px;line-height:1.25}',
    '.ig-card-texto span{display:block;color:var(--texto-suave);font-size:12.5px;margin-top:3px}',
    '.ig-seta{position:absolute;top:38%;z-index:2;width:38px;height:38px;border-radius:50%;border:1px solid var(--borda);background:var(--cartao);color:var(--titulo);font-size:22px;line-height:1;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.2)}',
    '.ig-seta.esq{left:-4px}.ig-seta.dir{right:-4px}',
    '.ig-busca{width:100%;box-sizing:border-box;min-height:50px;border:1.5px solid var(--borda);border-radius:999px;background:var(--cartao);color:var(--texto);padding:10px 18px;font-size:15px;font-family:var(--fonte-app);margin-bottom:8px}',
    '.ig-busca:focus{outline:2px solid var(--destaque);outline-offset:1px}',
    '.ig-sem-resultado{flex:0 0 min(62vw,230px);align-self:center;color:var(--texto-suave);text-align:center;font-size:14px;padding:10px}',
    // Item 2: última opção do carrossel é sempre o card +.
    '.ig-card-criar{border-style:dashed;border-color:var(--primaria);background:var(--fundo-suave);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;min-height:280px;padding:18px 14px;color:var(--primaria)}',
    '.ig-card-criar i{display:flex;align-items:center;justify-content:center;width:72px;height:72px;border-radius:50%;border:3px solid var(--primaria);font-style:normal;font-size:44px;line-height:1;margin-bottom:14px}',
    '.ig-card-criar b{color:var(--titulo);font-size:17px;line-height:1.3}',
    '.ig-card-criar span{color:var(--texto-suave);font-size:13px;margin-top:6px;line-height:1.4}',
    // David (27/12/2026): botão largo embaixo do carrossel,
    // além do card + no fim — com muitas igrejas, fica fácil
    // pro dedo sem precisar deslizar até o último card.
    '.ig-criar-abaixo{width:100%;min-height:60px;margin-top:2px;border-radius:18px;border:1.5px solid var(--destaque);background:var(--primaria);color:var(--sobre-primaria);font-size:16.5px;font-weight:800;cursor:pointer;font-family:var(--fonte-app);display:flex;align-items:center;justify-content:center;padding:12px 16px;box-shadow:0 6px 16px rgba(0,0,0,.18)}',
    '.ig-criar-abaixo:active{transform:scale(.99)}',
    '.ig-detalhe{position:relative;margin-top:18px;background:var(--cartao);border:1px solid var(--borda);border-radius:22px;overflow:hidden}',
    '.ig-fechar-detalhe{position:absolute;top:12px;right:12px;z-index:3;min-height:42px;border-radius:999px;border:1px solid var(--borda);background:var(--cartao);color:var(--titulo);font-size:14px;font-weight:800;cursor:pointer;font-family:var(--fonte-app);padding:8px 15px;box-shadow:0 4px 12px rgba(0,0,0,.2)}',
    '.ig-capa{width:100%;aspect-ratio:16/8;object-fit:cover;display:block}',
    '.ig-capa-caixa{position:relative}',
    // David (27/12/2026): ser ovelha é um botão círculo
    // pequeno com desenho de ovelha, sobre a capa.
    '.ig-ovelha-circulo{position:absolute;right:12px;bottom:12px;z-index:3;width:52px;height:52px;border-radius:50%;border:1.5px solid var(--destaque);background:var(--cartao);color:var(--primaria);display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 6px 16px rgba(0,0,0,.28);padding:0}',
    '.ig-ovelha-circulo:active{transform:scale(.96)}',
    '.ig-ovelha-circulo.ativo{background:var(--primaria);color:var(--sobre-primaria)}',
    '.ig-ovelha-circulo:disabled{opacity:.55;cursor:default}',
    '.ig-ovelha-circulo svg{width:29px;height:29px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}',
    '.ig-detalhe-corpo{padding:14px}',
    '.ig-detalhe-corpo h3{margin:0;color:var(--titulo);font-size:21px}',
    '.ig-responsaveis{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:14px 0}',
    '.ig-resp{text-align:center;min-width:0}',
    '.ig-resp-foto{width:52px;height:52px;margin:0 auto;border-radius:50%;border:2px solid var(--destaque);background:var(--fundo-suave);color:var(--titulo);display:flex;align-items:center;justify-content:center;font-weight:800;overflow:hidden}',
    '.ig-resp-foto img{width:100%;height:100%;object-fit:cover}',
    '.ig-resp.vazio .ig-resp-foto{border-style:dashed;color:var(--texto-suave)}',
    '.ig-resp b{display:block;font-size:12px;color:var(--titulo);margin-top:5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '.ig-resp span{display:block;font-size:11px;color:var(--texto-suave);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '.ig-resp .ig-resp-titulo{color:var(--primaria);font-weight:800}',
    // Item 3: selinho Pr sobre a foto do pastor.
    '.ig-foto-caixa{position:relative;width:52px;margin:0 auto}',
    '.ig-pr{position:absolute;right:-4px;bottom:-4px;background:var(--primaria);color:var(--sobre-primaria);border-radius:999px;padding:1px 7px;font-size:10.5px;font-weight:800;line-height:1.5;box-shadow:0 2px 6px rgba(0,0,0,.25)}',
    '.ig-info{margin-top:10px;background:var(--fundo-suave);border:1px solid var(--borda);border-radius:16px;padding:10px 12px}',
    '.ig-info div{color:var(--texto);font-size:14px;line-height:1.55}',
    '.ig-info b{color:var(--titulo)}',
    '.ig-distancia{color:var(--primaria);font-weight:800}',
    '.ig-card-texto .ig-distancia{display:block;font-size:12.5px;margin-top:3px}',
    '.ig-localizacao{color:var(--texto-suave);font-size:13px;line-height:1.45;margin:6px 0 0}',
    '.ig-ensino{margin:14px 0;background:var(--fundo-suave);border:1px dashed var(--primaria);border-radius:16px;padding:12px;color:var(--texto);font-size:14px;line-height:1.55}',
    // Botões no padrão Rede Cristã: alinhados, ícone desenhado
    // em esfera, sem colorido solto; Sair discreto.
    '.ig-botoes{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}',
    '.ig-botoes-2{margin-top:8px;grid-template-columns:repeat(2,minmax(0,1fr))}',
    '.ig-botoes-2.sem-perfil{grid-template-columns:minmax(0,1fr)}',
    '.ig-botoes button,.ig-editar{min-height:64px;min-width:0;border-radius:18px;border:1px solid var(--borda);background:var(--fundo-suave);color:var(--titulo);font-size:14px;font-weight:800;cursor:pointer;font-family:var(--fonte-app);padding:9px 4px;line-height:1.2;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px}',
    '.ig-botoes button:active,.ig-editar:active{transform:scale(.98)}',
    '.ig-botoes button.ativo{background:var(--primaria);border-color:var(--primaria);color:var(--sobre-primaria)}',
    '.ig-botoes button.sair{color:var(--texto-suave)}',
    '.ig-botoes button:disabled{opacity:.45;cursor:default}',
    '.ig-botao-icone{flex:none;width:34px;height:34px;border-radius:50%;border:1.5px solid var(--destaque);color:var(--primaria);display:flex;align-items:center;justify-content:center}',
    '.ig-botoes button.ativo .ig-botao-icone{color:var(--sobre-primaria);border-color:var(--destaque)}',
    '.ig-botao-icone svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}',
    '.ig-minha{display:block;font-size:10.5px;font-weight:800;color:var(--destaque)}',
    '.ig-ovelha-linha{display:flex;align-items:center;gap:10px;padding:9px 2px;border-bottom:1px solid var(--borda)}',
    '.ig-ovelha-linha:last-child{border-bottom:0}',
    '.ig-ovelha-linha .ig-resp-foto{width:42px;height:42px;margin:0;flex:none}',
    '.ig-ovelha-linha b{color:var(--titulo);display:block;line-height:1.25}',
    '.ig-ovelha-linha span{color:var(--texto-suave);font-size:12.5px}',
    '.ig-ovelha-quem{min-width:0;flex:1}',
    '.ig-presenca{display:inline-block;width:8px;height:8px;border-radius:50%;background:#9aa3ad;margin-right:6px;vertical-align:1px}',
    '.ig-presenca.online{background:#2e9e5b}',
    '.ig-editar{width:100%;margin-bottom:10px;min-height:56px;flex-direction:row;gap:10px}',
    '.ig-gaveta{margin-top:14px;border-top:1px solid var(--borda);padding-top:14px;position:relative}',
    '.ig-balao{width:100%;display:flex;align-items:center;gap:10px;background:var(--fundo-suave);border:1px solid var(--borda);border-radius:999px;padding:8px 14px 8px 8px;color:var(--texto-suave);font-size:14.5px;cursor:pointer;font-family:var(--fonte-app);text-align:left}',
    '.ig-compositor textarea,.ig-form input,.ig-form textarea,.ig-form select,.ig-comentario-form input{width:100%;box-sizing:border-box;border:1px solid var(--borda);border-radius:14px;background:var(--fundo-suave);color:var(--texto);padding:11px 12px;font-size:15px;font-family:var(--fonte-app)}',
    '.ig-compositor textarea{min-height:96px;resize:vertical}',
    '.ig-acoes{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}',
    '.ig-acoes button{min-height:42px;border-radius:999px;border:0;padding:8px 16px;background:var(--primaria);color:var(--sobre-primaria);font-weight:800;cursor:pointer;font-family:var(--fonte-app)}',
    '.ig-acoes button.secundario{background:transparent;border:1.5px solid var(--borda);color:var(--titulo)}',
    '.ig-post{background:var(--fundo-suave);border:1px solid var(--borda);border-radius:18px;padding:13px;margin-top:12px}',
    '.ig-post-cab{display:flex;align-items:center;gap:10px}',
    '.ig-post-cab .ig-post-quem{flex:1;min-width:0}',
    '.ig-post-lixeira{flex:none;width:38px;height:38px;border-radius:50%;border:1px solid var(--borda);background:var(--cartao);color:#b3261e;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}',
    '.ig-post-lixeira svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}',
    '.ig-feed-exemplo{background:var(--fundo-suave);border:1px dashed var(--primaria);border-radius:16px;padding:12px;color:var(--texto);font-size:14px;line-height:1.55;text-align:center}',
    '.ig-post-cab .ig-resp-foto{width:42px;height:42px;margin:0;flex:none}',
    '.ig-post-cab b{color:var(--titulo);display:block;line-height:1.2}',
    '.ig-post-cab span{color:var(--texto-suave);font-size:12px}',
    '.ig-post p{white-space:pre-wrap;line-height:1.5;color:var(--texto)}',
    '.ig-post-foto{width:100%;border-radius:14px;display:block;margin-top:8px}',
    '.ig-post-acoes{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;margin-top:11px}',
    '.ig-post-acoes button{min-height:38px;min-width:0;width:100%;border-radius:999px;border:1px solid var(--borda);background:var(--cartao);color:var(--primaria);padding:6px 4px;font-size:12.5px;font-weight:700;cursor:pointer;font-family:var(--fonte-app);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.ig-post-acoes button.ativo{background:var(--primaria);color:var(--sobre-primaria);border-color:transparent}',
    '.ig-post-acoes button.remover{color:#b3261e;grid-column:1/-1;min-height:32px}',
    '.ig-comentarios{margin-top:10px;border-top:1px solid var(--borda);padding-top:10px}',
    '.ig-comentario{font-size:14px;line-height:1.45;margin:7px 0;color:var(--texto)}',
    '.ig-comentario b{color:var(--titulo)}',
    '.ig-comentario-form{display:flex;gap:8px;margin-top:9px}',
    '.ig-comentario-form button{flex:none;border:0;border-radius:999px;background:var(--primaria);color:var(--sobre-primaria);font-weight:800;padding:0 16px;cursor:pointer;font-family:var(--fonte-app)}',
    '.ig-recolher{position:sticky;bottom:132px;float:right;width:46px;height:46px;border-radius:50%;border:0;background:var(--primaria);color:var(--sobre-primaria);font-size:22px;cursor:pointer;box-shadow:0 6px 16px rgba(0,0,0,.28);z-index:3}',
    '.ig-comunicados{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding:4px 2px 12px;scrollbar-width:none}',
    '.ig-comunicados::-webkit-scrollbar{display:none}',
    '.ig-comunicado{flex:0 0 min(68vw,250px);scroll-snap-align:start;background:var(--fundo-suave);border:1px solid var(--borda);border-radius:18px;overflow:hidden}',
    '.ig-comunicado img{width:100%;aspect-ratio:16/10;object-fit:cover;display:block}',
    '.ig-comunicado div{padding:11px 12px}',
    '.ig-comunicado b{color:var(--titulo);display:block}',
    '.ig-comunicado p{color:var(--texto);font-size:14px;line-height:1.45;white-space:pre-wrap}',
    // Item 7 (v82): anúncio clicável — prévia curta no
    // carrossel, toque abre o card com o texto completo.
    '.ig-comunicado{cursor:pointer;text-align:left;font-family:var(--fonte-app)}',
    '.ig-comunicado p{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}',
    '.ig-comunicado .ig-abrir{display:block;margin-top:8px;color:var(--primaria);font-size:12.5px;font-weight:800}',
    '.ig-anuncio-fundo{position:fixed;inset:0;z-index:90;background:rgba(4,18,36,.72);display:flex;align-items:center;justify-content:center;padding:14px;box-sizing:border-box}',
    '.ig-anuncio-card{background:var(--cartao);border:2px solid var(--destaque);border-radius:20px;max-width:440px;width:100%;max-height:86dvh;overflow-y:auto;box-sizing:border-box}',
    '.ig-anuncio-card img{width:100%;aspect-ratio:16/10;object-fit:cover;display:block;border-radius:18px 18px 0 0}',
    '.ig-anuncio-corpo{padding:14px 16px 16px}',
    '.ig-anuncio-corpo b{color:var(--titulo);font-size:19px;display:block;line-height:1.3}',
    '.ig-anuncio-corpo p{color:var(--texto);font-size:15.5px;line-height:1.6;white-space:pre-wrap;margin:10px 0 0}',
    '.ig-anuncio-topo{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px 0}',
    '.ig-anuncio-conta{color:var(--texto-suave);font-size:12.5px;font-weight:800}',
    '.ig-anuncio-fechar{flex:none;width:38px;height:38px;border-radius:50%;border:1px solid var(--borda);background:var(--fundo-suave);color:var(--titulo);font-size:17px;cursor:pointer}',
    '.ig-anuncio-nav{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:0 12px 14px}',
    '.ig-anuncio-nav button{min-height:46px;min-width:46px;border-radius:999px;border:1.5px solid var(--primaria);background:transparent;color:var(--primaria);font-size:20px;font-weight:900;cursor:pointer;font-family:var(--fonte-app);padding:6px 16px}',
    '.ig-anuncio-nav button:disabled{opacity:.35;cursor:default}',
    '.ig-anuncio-dica{color:var(--texto-suave);font-size:12px;text-align:center}',
    '.ig-adicionar{flex:0 0 92px;scroll-snap-align:start;border:2px dashed var(--primaria);border-radius:18px;background:transparent;color:var(--primaria);cursor:pointer;font-family:var(--fonte-app);font-weight:800}',
    '.ig-adicionar i{display:flex;align-items:center;justify-content:center;width:52px;height:52px;margin:18px auto 8px;border-radius:50%;border:2px solid var(--primaria);font-style:normal;font-size:30px;line-height:1}',
    '.ig-form label{display:block;color:var(--titulo);font-weight:700;font-size:13.5px;margin:13px 0 6px}',
    '.ig-form .ig-dupla{display:grid;grid-template-columns:1fr 1fr;gap:8px}',
    '.ig-form .ig-resp-form{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px}',
    '.ig-form .ig-resp-form select{grid-column:1/-1}',
    '.ig-previa{width:100%;aspect-ratio:16/8;object-fit:cover;border-radius:14px;display:block}',
    '.ig-vazio{color:var(--texto-suave);text-align:center;padding:20px 10px}',
    '@media (max-width:420px){.ig-responsaveis{grid-template-columns:repeat(4,minmax(0,1fr))}.ig-resp-foto{width:46px;height:46px}.ig-foto-caixa{width:46px}}'
  ].join('');

  function el(tag, classe, texto) {
    var e = document.createElement(tag);
    if (classe) e.className = classe;
    if (texto != null) e.textContent = texto;
    return e;
  }
  // Ícones desenhados dos botões (sem emoji), padrão Rede Cristã.
  var ICONES_IGREJA = {
    feed: '<path d="M4 11.5 12 4l8 7.5"/><path d="M6 10v10h12V10"/><path d="M10 20v-6h4v6"/>',
    anuncios: '<path d="m3 11 14-5v12L3 13z"/><path d="M7 13v5a2 2 0 0 0 4 0v-3.5"/><path d="M20 9a4 4 0 0 1 0 6"/>',
    ovelhas: '<circle cx="9" cy="8" r="3.2"/><path d="M3.5 20c.6-3.4 2.7-5 5.5-5s4.9 1.6 5.5 5"/><circle cx="17" cy="9" r="2.6"/><path d="M16.5 15.2c2.2.2 3.6 1.7 4 4.3"/>',
    ovelha: '<circle cx="8" cy="11" r="3"/><circle cx="11.5" cy="8.5" r="3.2"/><circle cx="15" cy="10" r="2.8"/><path d="M6 14.5c2 1.6 8 1.8 10.5.2"/><circle cx="18" cy="12.5" r="2.1"/><path d="M16.8 10.8c-.8-1.2-2.2-1.4-3-.6M8.5 16.5V20M14.5 16.5V20"/><circle cx="18.6" cy="12.2" r=".4" fill="currentColor" stroke="none"/>',
    pastor: '<path d="M12 3v4M10 5h4"/><path d="M5 21v-8l7-5 7 5v8z"/><path d="M10 21v-5h4v5"/>',
    perfil: '<circle cx="12" cy="8" r="3.6"/><path d="M5 20c.8-3.8 3.4-5.6 7-5.6s6.2 1.8 7 5.6"/>',
    sair: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
    editar: '<path d="M17 3.5a2.8 2.8 0 1 1 4 4L8 20.5l-5 1 1-5z"/><path d="m14.5 6 4 4"/>'
  };
  function iconeBotao(nome) {
    var span = el('span', 'ig-botao-icone');
    span.setAttribute('aria-hidden', 'true');
    span.innerHTML = '<svg viewBox="0 0 24 24">' +
      (ICONES_IGREJA[nome] || '') + '</svg>';
    return span;
  }
  function rotuloBotao(botao, icone, texto) {
    botao.append(iconeBotao(icone), el('span', '', texto));
    return botao;
  }
  function conta() {
    try { return typeof contaAtual === 'function' ? contaAtual() : null; }
    catch (e) { return null; }
  }
  function iniciais(nome) {
    var p = String(nome || '?').trim().split(/\s+/);
    return ((p[0] || '?')[0] + (p[1] ? p[1][0] : '')).toUpperCase();
  }
  function capaPadrao() {
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000">' +
      '<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#123f6e"/><stop offset=".62" stop-color="#2e86d6"/>' +
      '<stop offset="1" stop-color="#f2c14e"/></linearGradient></defs>' +
      '<rect width="800" height="1000" fill="url(#g)"/>' +
      '<circle cx="640" cy="170" r="72" fill="#fff3c4" opacity=".9"/>' +
      '<ellipse cx="180" cy="220" rx="150" ry="42" fill="#ffffff" opacity=".55"/>' +
      '<ellipse cx="590" cy="300" rx="180" ry="48" fill="#ffffff" opacity=".45"/>' +
      '<path d="M400 250v150M335 320h130" stroke="#f7d774" stroke-width="34" stroke-linecap="round"/>' +
      '<path d="M250 760V520l150-105 150 105v240z" fill="#fff8e7"/>' +
      '<path d="M215 535l185-140 185 140-35 38-150-112-150 112z" fill="#8a4b24"/>' +
      '<path d="M355 760V625a45 45 0 0 1 90 0v135z" fill="#6b3a1d"/>' +
      '<circle cx="400" cy="545" r="34" fill="#f2c14e"/>' +
      '<path d="M0 760h800v240H0z" fill="#2f7d4f"/>' +
      '<path d="M330 1000l55-240h30l55 240z" fill="#e8dcc0"/>' +
      '<text x="400" y="900" text-anchor="middle" font-family="Georgia,serif" font-size="54" font-weight="bold" fill="#ffffff">Igreja Rede Cristã</text>' +
      '</svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }
  // Capa da Igreja Rede Cristã de exemplo (imagem aprovada
  // pelo David em 27/12/2026): recorte retrato 4/5, 640x800,
  // JPEG leve embutido para nao pesar no A12. So esta igreja
  // usa; as outras seguem com capaPadrao() ou a capa delas.
  var CAPA_EXEMPLO = 'data:image/jpeg;base64,' +
    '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';
  function capaExemplo() { return CAPA_EXEMPLO; }
  // Item 5: a primeira igreja é do sistema, feita para ensinar
  // (principalmente pastores mais velhos). Não tem pastor dela:
  // os 4 lugares de pastor ficam vazios, ninguém é destacado
  // aqui e ninguém edita. O perfil de criador do David
  // continua como está, fora daqui.
  var TITULOS = ['Presidente', 'Vice-Presidente', 'Regional',
    'Dirigente', 'Auxiliar', 'Jubilado'];
  function igrejaSistema() {
    return { id: 'rede-crista', nome: 'Igreja Rede Cristã',
      capa: capaExemplo(), criador_id: '', criador_usuario: '',
      responsaveis: [null, null, null, null], exemplo: true,
      sistema: true, ministerio: 'Rede Cristã', endereco: '',
      cidade: 'Itápolis - SP', distancia_km: '',
      latitude: null, longitude: null };
  }
  function postsSistema() {
    var agora = new Date().toISOString();
    function post(id, tipo, titulo, texto, foto) {
      return { id: id, igreja_id: 'rede-crista', tipo: tipo,
        autor_id: '', autor_nome: 'Rede Cristã', autor_usuario: '',
        titulo: titulo, texto: texto, foto: foto || '',
        amens: [], comentarios: [], criado_em: agora };
    }
    return [
      post('ig-seed-feed', 'feed', '',
        '“Eis quão bom e quão suave é que os irmãos vivam em união!”\n— Salmos 133:1\n\n' +
        'Bem-vindo à Igreja Rede Cristã! Esta é a igreja de exemplo, ' +
        'feita para você aprender como tudo funciona.\n\n' +
        'No Feed, as ovelhas compartilham a Palavra, testemunhos e ' +
        'pedidos de oração. Você pode dar Amém, comentar e compartilhar. ' +
        'Na sua igreja, os pastores cuidam do feed. ❤️‍🔥', capaPadrao()),
      post('ig-seed-feed-ovelha', 'feed', '',
        'Como ser ovelha de uma igreja 🐑\n\n' +
        'Escolha a sua igreja no carrossel e toque no botão Ovelha. ' +
        'Entra na hora, sem esperar aprovação. Você é ovelha de uma ' +
        'igreja só: para trocar, toque em Sair na atual e entre na outra. ' +
        'No botão Ovelhas você vê quem faz parte da sua igreja.'),
      post('ig-seed-c1', 'comunicado', 'Culto hoje 19:00',
        'Exemplo de anúncio: culto de adoração hoje às 19h. Traga sua Bíblia e convide um amigo!',
        capaPadrao()),
      post('ig-seed-c2', 'comunicado', 'Escola Bíblica',
        'Exemplo de anúncio: Escola Bíblica domingo às 8h30. Venha aprender a Palavra com a gente.'),
      post('ig-seed-c3', 'comunicado', 'Como funcionam os Anúncios',
        'Nos Anúncios, só os pastores publicam: cultos, Escola Bíblica, ' +
        'campanhas e avisos da igreja. Toque num anúncio para ler tudo.\n\n' +
        'Sua igreja ainda não está aqui? Toque em Criar igreja, embaixo ' +
        'do carrossel, e cadastre o ministério, o endereço e os pastores.')
    ];
  }
  function seed() {
    return { igrejas: [igrejaSistema()], posts: postsSistema() };
  }
  function lerLocal() {
    try {
      var d = JSON.parse(localStorage.getItem(LS) || 'null');
      if (d && d.igrejas && d.igrejas.length) return d;
    } catch (e) {}
    return seed();
  }
  // Item 8 (v82): post/anúncio de exemplo que o criador
  // remover no teste não volta sozinho ao recarregar.
  function removidosExemplo() {
    try {
      var d = JSON.parse(localStorage.getItem(LS_REMOVIDOS_EXEMPLO) || '[]');
      return Array.isArray(d) ? d : [];
    } catch (e) { return []; }
  }
  function marcarRemovidoExemplo(id) {
    if (String(id || '').indexOf('ig-seed') !== 0) return;
    var lista = removidosExemplo();
    if (lista.indexOf(id) < 0) lista.push(id);
    try { localStorage.setItem(LS_REMOVIDOS_EXEMPLO, JSON.stringify(lista)); }
    catch (e) {}
  }
  function gravarLocal() {
    // Cópia neste aparelho também com nuvem: a Igreja Rede
    // Cristã de exemplo e o que for local não somem ao atualizar.
    try { localStorage.setItem(LS, JSON.stringify({ igrejas: igrejas, posts: posts })); }
    catch (e) { avisoTela('Não consegui guardar neste aparelho. A foto pode estar grande demais.'); }
  }
  function ehSistema(i) {
    return !!i && (i.id === 'rede-crista' || i.sistema === true);
  }
  // Coordenada só vale se for número dentro do mapa.
  function coordsValidas(lat, lng) {
    lat = Number(lat); lng = Number(lng);
    if (!isFinite(lat) || !isFinite(lng)) return null;
    if (lat < -90 || lat > 90 || lng < -180 || lng > 180) return null;
    if (lat === 0 && lng === 0) return null;
    return { latitude: lat, longitude: lng };
  }
  function normalizarIgreja(i) {
    if (ehSistema(i)) {
      var sistema = igrejaSistema();
      // Mantém a capa que já estava (o egg da cruz segue nela);
      // só o desenho padrão antigo (SVG) dá lugar à capa nova.
      if (i.capa && String(i.capa).indexOf('data:image/svg+xml') !== 0)
        sistema.capa = i.capa;
      // Item 8 (v82): edição de teste do criador fica guardada
      // neste aparelho; continua exemplo, 4 pastores vazios,
      // sem criador destacado e sem ovelha.
      if (i.nome) sistema.nome = i.nome;
      if (i.ministerio) sistema.ministerio = i.ministerio;
      if (i.endereco) sistema.endereco = i.endereco;
      if (i.cidade) sistema.cidade = i.cidade;
      var coordsSistema = coordsValidas(i.latitude, i.longitude);
      if (coordsSistema) {
        sistema.latitude = coordsSistema.latitude;
        sistema.longitude = coordsSistema.longitude;
      }
      sistema.responsaveis = [null, null, null, null];
      sistema.criador_id = ''; sistema.criador_usuario = '';
      sistema.exemplo = true; sistema.sistema = true;
      return sistema;
    }
    var resp = Array.isArray(i.responsaveis) ? i.responsaveis.slice(0, 4) : [];
    while (resp.length < 4) resp.push(null);
    resp = resp.map(function (r) {
      if (!r) return null;
      return { id: r.id || '', nome: r.nome || '', usuario: r.usuario || '',
        foto: r.foto || '',
        titulo: TITULOS.indexOf(r.titulo) >= 0 ? r.titulo : '' };
    });
    // Só igreja antiga, sem lista de pastores, ganha o criador
    // no 1º lugar. Lista com lugar vazio fica vazia: pastor
    // que saiu da igreja (v82) não volta sozinho.
    if (!Array.isArray(i.responsaveis) && !resp[0])
      resp[0] = { id: i.criador_id || '', nome: i.criador_nome || 'Criador',
        usuario: i.criador_usuario || '', foto: '', titulo: '' };
    return { id: i.id, nome: i.nome || 'Igreja', capa: i.capa || capaPadrao(),
      criador_id: i.criador_id || '', criador_usuario: i.criador_usuario || '',
      responsaveis: resp, exemplo: !!i.exemplo, sistema: false,
      ministerio: i.ministerio || '', endereco: i.endereco || '',
      cidade: i.cidade || '', distancia_km: '',
      latitude: (coordsValidas(i.latitude, i.longitude) || {}).latitude ?? null,
      longitude: (coordsValidas(i.latitude, i.longitude) || {}).longitude ?? null };
  }
  function pastorLocal(igreja) {
    if (!igreja || ehSistema(igreja)) return null;
    // Sem título Local: o pastor mostrado no card/perfil é o
    // primeiro pastor cadastrado da igreja.
    return igreja.responsaveis.find(function (r) { return !!r; }) || null;
  }
  function semAcento(texto) {
    return String(texto || '').normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  }
  // Item 17: procura pelo nome da igreja ou pelo @ (ou nome) do pastor.
  function filtrarIgrejas(lista, termo) {
    var busca = semAcento(termo).replace(/^@/, '');
    if (!busca) return lista.slice();
    return lista.filter(function (igreja) {
      if (semAcento(igreja.nome).indexOf(busca) >= 0) return true;
      return (igreja.responsaveis || []).some(function (r) {
        return r && (semAcento(r.usuario).indexOf(busca) >= 0 ||
          semAcento(r.nome).indexOf(busca) >= 0);
      });
    });
  }
  // David (27/12/2026): a igreja de exemplo/sistema fica
  // fixa SEMPRE em primeiro no carrossel, pra ensinar quem
  // chega, mesmo quando encher de igrejas. Na busca ela
  // segue em primeiro quando aparece no resultado. Item 2:
  // a ordem termina SEMPRE no card + de criar igreja.
  function ordemCarrossel(lista, termo) {
    var filtradas = filtrarIgrejas(lista, termo);
    var exemplo = filtradas.filter(ehSistema);
    var outras = filtradas.filter(function (i) { return !ehSistema(i); });
    return exemplo.concat(outras, [{ criar: true }]);
  }
  function normalizarPost(p) {
    // Posts de exemplo guardados de antes: autor vira o sistema
    // e o texto vira o que ensina (Améns/comentários ficam).
    if (String(p.id || '').indexOf('ig-seed') === 0) {
      var exemplo = postsSistema().find(function (x) { return x.id === p.id; });
      if (exemplo) {
        p = Object.assign({}, p, { autor_id: '', autor_nome: 'Rede Cristã',
          autor_usuario: '', titulo: exemplo.titulo, texto: exemplo.texto,
          foto: p.foto || exemplo.foto });
      }
    }
    return { id: p.id, igreja_id: p.igreja_id, tipo: p.tipo || 'feed',
      autor_id: p.autor_id || '', autor_nome: p.autor_nome || 'Conta removida',
      autor_usuario: p.autor_usuario || '', autor_foto: p.autor_foto || '',
      titulo: p.titulo || '', texto: p.texto || '', foto: p.foto || '',
      amens: Array.isArray(p.amens) ? p.amens : [],
      comentarios: Array.isArray(p.comentarios) ? p.comentarios : [],
      criado_em: p.criado_em || new Date().toISOString() };
  }
  function selecionada() {
    if (!selecionadaId) return null;
    return igrejas.find(function (i) { return i.id === selecionadaId; }) || null;
  }
  function limparDetalhe() {
    selecionadaId = null; painel = null; editandoId = null;
    compositorAberto = false; anuncioAberto = null;
    comentariosAbertos = {}; fotoPostPendente = '';
    fotoComunicadoPendente = '';
  }
  function fecharDetalhe() {
    limparDetalhe();
    renderizar();
    var carrossel = document.getElementById('ig-carrossel-caixa');
    if (carrossel)
      carrossel.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function mesmoUsuario(a, b) {
    return !!a && !!b && String(a).replace(/^@/, '').toLowerCase() ===
      String(b).replace(/^@/, '').toLowerCase();
  }
  function ehResponsavel(igreja) {
    var c = conta(); if (!c || !igreja || ehSistema(igreja)) return false;
    return igreja.responsaveis.some(function (r) {
      return r && ((r.id && c.id && r.id === c.id) || mesmoUsuario(r.usuario, c.usuario));
    });
  }
  // Item 8 (v82): só a conta criador mexe na igreja de
  // exemplo (editar pra teste, anunciar, remover) — sem virar
  // pastor dela e sem dar ovelha pra ninguém.
  function ehCriadorConta() {
    var c = conta();
    return !!c && mesmoUsuario(c.usuario, 'odavidolliveira');
  }
  function podeGerenciar(igreja) {
    if (ehResponsavel(igreja)) return true;
    return ehSistema(igreja) && ehCriadorConta();
  }
  // David (27/12/2026): o perfil da igreja já está aberto no
  // detalhe; o botão Perfil só aparece pro criador/dono.
  // Na igreja do sistema, dono é a conta criador; numa igreja
  // de verdade, quem criou (id/@ gravados na criação). Igreja
  // antiga sem criador gravado: o primeiro responsável é o dono.
  function ehDonoIgreja(igreja) {
    var c = conta(); if (!c || !igreja) return false;
    if (ehSistema(igreja)) return ehCriadorConta();
    if (igreja.criador_id || igreja.criador_usuario)
      return !!((igreja.criador_id && c.id &&
          String(igreja.criador_id) === String(c.id)) ||
        mesmoUsuario(igreja.criador_usuario, c.usuario));
    var primeiro = (igreja.responsaveis || [])[0];
    return !!(primeiro && ((primeiro.id && c.id &&
        String(primeiro.id) === String(c.id)) ||
      mesmoUsuario(primeiro.usuario, c.usuario)));
  }
  // Presença global (canal rede-presenca-convites no index):
  // quem está com a Rede aberta agora, por id e @.
  function pessoasOnlineRede() {
    try {
      if (typeof window.RC_PESSOAS_ONLINE === 'function')
        return window.RC_PESSOAS_ONLINE() || {};
    } catch (e) {}
    return {};
  }
  function ovelhaOnline(ovelha, online) {
    if (ovelha.eu) return true;
    return Object.keys(online).some(function (chave) {
      var p = online[chave] || {};
      return (ovelha.id && String(p.id || chave) === String(ovelha.id)) ||
        mesmoUsuario(p.usuario, ovelha.usuario);
    });
  }
  // David (27/12/2026): na lista Ovelhas, a primeira sempre
  // é a própria pessoa; as demais, online antes de offline.
  function ordenarOvelhas(lista) {
    var online = pessoasOnlineRede();
    return (lista || []).map(function (ovelha) {
      return Object.assign({}, ovelha,
        { online: ovelhaOnline(ovelha, online) });
    }).sort(function (a, b) {
      return (b.eu - a.eu) || (b.online - a.online) ||
        String(a.nome || '').localeCompare(String(b.nome || ''), 'pt-BR');
    });
  }
  function exigirConta(acao) {
    if (conta()) return true;
    avisoTela('Entre na sua conta (aba Perfil) para ' + acao + '.');
    if (typeof irParaAba === 'function') irParaAba('perfil');
    return false;
  }
  function fotoReduzida(arquivo, largura, altura) {
    return new Promise(function (resolve, reject) {
      var img = new Image(), url = URL.createObjectURL(arquivo);
      img.onload = function () {
        try {
          if (typeof analisarFotoImpropria === 'function' &&
              analisarFotoImpropria(img).impropria) {
            URL.revokeObjectURL(url); reject(new Error('impropria')); return;
          }
          var escala = Math.max(largura / img.width, altura / img.height);
          var w = img.width * escala, h = img.height * escala;
          var cv = document.createElement('canvas');
          cv.width = largura; cv.height = altura;
          cv.getContext('2d').drawImage(img, (largura - w) / 2, (altura - h) / 2, w, h);
          URL.revokeObjectURL(url);
          resolve(cv.toDataURL('image/jpeg', 0.8));
        } catch (e) { URL.revokeObjectURL(url); reject(e); }
      };
      img.onerror = function () { URL.revokeObjectURL(url); reject(new Error('foto')); };
      img.src = url;
    });
  }
  async function carregar() {
    if (carregando) return;
    carregando = true;
    var local = lerLocal();
    igrejas = local.igrejas.map(normalizarIgreja);
    posts = local.posts.map(normalizarPost);
    // Item 8 (v82): edição/anúncios de teste do criador na
    // igreja de exemplo moram neste aparelho e não somem
    // quando a nuvem recarrega as igrejas de verdade.
    var sistemaLocal = igrejas.find(ehSistema) || null;
    var postsExemploLocais = posts.filter(function (p) {
      return p.igreja_id === 'rede-crista';
    });
    try {
      if (typeof MODO_NUVEM !== 'undefined' && MODO_NUVEM &&
          typeof sb !== 'undefined' && sb) {
        var r = await sb.from('igrejas').select('*').order('criado_em', { ascending: true });
        if (!r.error) {
          nuvem = true;
          if (r.data && r.data.length) {
            igrejas = r.data.map(normalizarIgreja);
            var rp = await sb.from('igreja_publicacoes').select('*')
              .order('criado_em', { ascending: false });
            posts = rp.error ? [] : (rp.data || []).map(normalizarPost);
          }
        }
      }
    } catch (e) { nuvem = false; }
    // A igreja do sistema é sempre a primeira, mesmo com a
    // nuvem ligada; uma cópia antiga dela criada em nome do
    // criador não aparece duplicada nem com pastor destacado.
    igrejas = igrejas.filter(function (i) {
      return ehSistema(i) ||
        !(semAcento(i.nome) === 'igreja rede crista' &&
          mesmoUsuario(i.criador_usuario, 'odavidolliveira'));
    });
    var sistema = sistemaLocal || igrejas.find(ehSistema) || igrejaSistema();
    igrejas = [sistema].concat(igrejas.filter(function (i) {
      return !ehSistema(i);
    }));
    postsExemploLocais.forEach(function (p) {
      if (!posts.find(function (x) { return x.id === p.id; }))
        posts.push(p);
    });
    var removidos = removidosExemplo();
    posts = posts.filter(function (p) {
      return removidos.indexOf(p.id) < 0;
    });
    postsSistema().forEach(function (exemplo) {
      if (removidos.indexOf(exemplo.id) >= 0) return;
      if (!posts.find(function (p) { return p.id === exemplo.id; }))
        posts.push(normalizarPost(exemplo));
    });
    // Recarregar nunca abre uma igreja sozinho: sem toque no
    // card, continua só o carrossel. Se a aberta sumiu, fecha.
    if (selecionadaId &&
        !igrejas.find(function (i) { return i.id === selecionadaId; }))
      limparDetalhe();
    carregou = true; carregando = false;
    gravarLocal(); // guarda já limpo (sem pastor na igreja do sistema)
    renderizar();
  }
  async function buscarPerfil(usuario) {
    usuario = String(usuario || '').replace(/^@/, '').trim().toLowerCase();
    if (!usuario) return null;
    try {
      if (typeof sb !== 'undefined' && sb) {
        var r = await sb.from('perfis').select('id,nome,usuario,foto')
          .eq('usuario', usuario).maybeSingle();
        if (!r.error && r.data) return r.data;
      }
    } catch (e) {}
    return null;
  }
  async function salvarIgrejaNuvem(igreja) {
    var dados = { nome: igreja.nome, capa: igreja.capa,
      criador_id: igreja.criador_id || null,
      criador_usuario: igreja.criador_usuario || '',
      responsaveis: igreja.responsaveis,
      ministerio: igreja.ministerio || '', endereco: igreja.endereco || '',
      cidade: igreja.cidade || '', distancia_km: '',
      latitude: igreja.latitude ?? null,
      longitude: igreja.longitude ?? null };
    async function tentar(d) {
      if (igreja.id && igreja.id !== 'rede-crista' &&
          !String(igreja.id).startsWith('local-')) {
        var ru = await sb.from('igrejas').update(d).eq('id', igreja.id)
          .select('*').single();
        if (ru.error) throw ru.error;
        return ru.data;
      }
      var ri = await sb.from('igrejas').insert(d).select('*').single();
      if (ri.error) throw ri.error;
      return ri.data;
    }
    try {
      return normalizarIgreja(Object.assign({}, igreja, await tentar(dados)));
    } catch (e) {
      // SQL v81 ainda não rodado: as colunas novas não existem.
      // Salva sem elas (ficam neste aparelho) em vez de falhar tudo.
      var semNovos = Object.assign({}, dados);
      delete semNovos.ministerio; delete semNovos.endereco;
      delete semNovos.cidade; delete semNovos.distancia_km;
      delete semNovos.latitude; delete semNovos.longitude;
      return normalizarIgreja(Object.assign({}, igreja, await tentar(semNovos)));
    }
  }
  async function salvarPostNuvem(post, novo) {
    var dados = { igreja_id: post.igreja_id, autor_id: post.autor_id || null,
      autor_nome: post.autor_nome, autor_usuario: post.autor_usuario,
      autor_foto: post.autor_foto || '', tipo: post.tipo, titulo: post.titulo || '',
      texto: post.texto, foto: post.foto || '', amens: post.amens,
      comentarios: post.comentarios };
    if (novo) {
      var ri = await sb.from('igreja_publicacoes').insert(dados).select('*').single();
      if (ri.error) throw ri.error;
      return normalizarPost(ri.data);
    }
    var ru = await sb.from('igreja_publicacoes').update(dados)
      .eq('id', post.id).select('*').single();
    if (ru.error) throw ru.error;
    return normalizarPost(ru.data);
  }
  function avatarEl(nome, foto, pr) {
    var d = el('div', 'ig-resp-foto');
    if (foto) { var img = el('img'); img.src = foto; img.alt = ''; d.appendChild(img); }
    else d.textContent = iniciais(nome);
    if (!pr) return d;
    var caixa = el('div', 'ig-foto-caixa');
    caixa.append(d, el('span', 'ig-pr', 'Pr'));
    return caixa;
  }
  function estadoOvelha(igreja) {
    // Igreja de exemplo: o botão Ovelha não concede nada.
    if (ehSistema(igreja)) return { souOvelha: false, souPastor: false };
    try {
      if (window.RC_SELOS && RC_SELOS.estadoOvelha)
        return RC_SELOS.estadoOvelha(igreja);
    } catch (e) {}
    return { souOvelha: false, souPastor: false };
  }
  function abrirFormulario(editando) {
    if (!editando && !exigirConta('criar sua igreja')) return;
    // Criar é caminho próprio, sem detalhe de outra igreja
    // aberto atrás; editar volta pro detalhe da mesma igreja.
    selecionadaId = editando ? editando.id : null;
    editandoId = editando ? editando.id : null;
    capaPendente = editando ? editando.capa : '';
    coordsFormulario = editando
      ? coordsValidas(editando.latitude, editando.longitude) : null;
    painel = 'formulario'; compositorAberto = false;
    renderizar();
    var form = document.getElementById('ig-formulario');
    if (form) form.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  // ===== Km automático estilo Tinder (David, 28/12/2026) =====
  // A localização do aparelho de quem vê confronta com a
  // localização da igreja: coordenada marcada por quem criou
  // ou, sem marcação, o endereço + cidade da igreja viram
  // coordenada (geocodificação do endereço público da igreja,
  // com cache neste aparelho). A posição de quem vê nunca sai
  // do aparelho. Sem permissão ou sem endereço, o km
  // simplesmente não aparece — nada trava.
  var LS_GEO = 'rc_igreja_geo_v1';
  function chaveEndereco(igreja) {
    return semAcento([igreja.endereco, igreja.cidade]
      .filter(Boolean).join(', '));
  }
  function lerCacheGeo() {
    try {
      var d = JSON.parse(localStorage.getItem(LS_GEO) || '{}');
      return d && typeof d === 'object' ? d : {};
    } catch (e) { return {}; }
  }
  function gravarCacheGeo(cache) {
    try { localStorage.setItem(LS_GEO, JSON.stringify(cache)); }
    catch (e) {}
  }
  function coordsIgreja(igreja) {
    var marcadas = coordsValidas(igreja.latitude, igreja.longitude);
    if (marcadas) return marcadas;
    var chave = chaveEndereco(igreja);
    if (!chave) return null;
    var cache = lerCacheGeo()[chave];
    return cache ? coordsValidas(cache.latitude, cache.longitude) : null;
  }
  function temLocalizacao(igreja) {
    return !!coordsIgreja(igreja) || !!chaveEndereco(igreja);
  }
  function distanciaKmEntre(a, b) {
    var rad = Math.PI / 180;
    var dLat = (b.latitude - a.latitude) * rad;
    var dLng = (b.longitude - a.longitude) * rad;
    var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(a.latitude * rad) * Math.cos(b.latitude * rad) *
      Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 6371 * 2 * Math.asin(Math.min(1, Math.sqrt(h)));
  }
  function textoDistancia(igreja) {
    if (posicaoNegada || !temLocalizacao(igreja)) return '';
    var coords = coordsIgreja(igreja);
    if (!coords || !posicaoAparelho) return '📍 Calculando distância…';
    var km = distanciaKmEntre(posicaoAparelho, coords);
    if (km < 1) return '📍 a ' +
      Math.max(10, Math.round(km * 1000 / 10) * 10) + ' m de você';
    var numero = km < 10
      ? km.toFixed(1).replace('.', ',') : String(Math.round(km));
    return '📍 a ' + numero + ' km de você';
  }
  function elementoDistancia(igreja, tag) {
    if (!temLocalizacao(igreja)) return null;
    var e = el(tag || 'span', 'ig-distancia', textoDistancia(igreja));
    e.setAttribute('data-ig-distancia', igreja.id);
    if (!textoDistancia(igreja)) e.style.display = 'none';
    return e;
  }
  function atualizarDistancias() {
    document.querySelectorAll('[data-ig-distancia]').forEach(function (e) {
      var igreja = igrejas.find(function (i) {
        return i.id === e.getAttribute('data-ig-distancia');
      });
      var texto = igreja ? textoDistancia(igreja) : '';
      e.textContent = texto;
      e.style.display = texto ? '' : 'none';
    });
  }
  function pedirPosicaoAparelho() {
    if (posicaoPedida || posicaoAparelho || posicaoNegada) return;
    if (!navigator.geolocation) { posicaoNegada = true; return; }
    if (!igrejas.some(temLocalizacao)) return;
    posicaoPedida = true;
    navigator.geolocation.getCurrentPosition(function (pos) {
      posicaoAparelho = { latitude: pos.coords.latitude,
        longitude: pos.coords.longitude };
      atualizarDistancias();
    }, function () {
      // Sem permissão, o km some e não pede de novo na sessão.
      posicaoNegada = true;
      atualizarDistancias();
    }, { enableHighAccuracy: false, timeout: 8000, maximumAge: 300000 });
  }
  // Endereço + cidade da igreja -> coordenada, uma igreja por
  // vez com respiro entre consultas e cache permanente neste
  // aparelho (inclusive "não achei", pra não repetir à toa).
  async function geocodificarEnderecos() {
    if (geocodificando || posicaoNegada) return;
    var cache = lerCacheGeo();
    var fila = igrejas.filter(function (i) {
      var chave = chaveEndereco(i);
      return chave && !coordsValidas(i.latitude, i.longitude) &&
        !(chave in cache);
    }).slice(0, 20);
    if (!fila.length) return;
    geocodificando = true;
    for (var k = 0; k < fila.length; k++) {
      var igreja = fila[k], chave = chaveEndereco(igreja);
      var consulta = [igreja.endereco, igreja.cidade, 'Brasil']
        .filter(Boolean).join(', ');
      try {
        var ctrl = ('AbortController' in window)
          ? new AbortController() : null;
        var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 8000)
          : null;
        var resp = await fetch('https://nominatim.openstreetmap.org/' +
          'search?format=jsonv2&limit=1&countrycodes=br&q=' +
          encodeURIComponent(consulta),
          ctrl ? { signal: ctrl.signal } : undefined);
        if (timer) clearTimeout(timer);
        var dados = resp.ok ? await resp.json() : [];
        var achado = Array.isArray(dados) && dados[0]
          ? coordsValidas(dados[0].lat, dados[0].lon) : null;
        cache[chave] = achado || { latitude: null, longitude: null };
      } catch (e) {
        // Sem rede/serviço fora: não grava "não achei" e para
        // a fila; tenta de novo numa próxima abertura da aba.
        break;
      }
      gravarCacheGeo(cache);
      atualizarDistancias();
      if (k < fila.length - 1)
        await new Promise(function (r) { setTimeout(r, 1100); });
    }
    geocodificando = false;
    atualizarDistancias();
  }
  function ligarKmAutomatico() {
    var secao = document.getElementById('igreja');
    if (!secao || !secao.classList.contains('active')) return;
    pedirPosicaoAparelho();
    geocodificarEnderecos();
  }
  // Itens 2 e 17: carrossel filtrado pela busca, terminando
  // sempre no card + de criar igreja.
  function desenharCarrossel(car) {
    car.innerHTML = '';
    var ordem = ordemCarrossel(igrejas, buscaIgreja);
    if (ordem.length === 1) {
      car.appendChild(el('p', 'ig-sem-resultado',
        'Nenhuma igreja encontrada com esse nome ou @. ' +
        'Confira a escrita ou crie a sua no card ao lado.'));
    }
    ordem.forEach(function (item) {
      if (item.criar) {
        var criar = el('button', 'ig-card ig-card-criar');
        criar.type = 'button';
        criar.setAttribute('aria-label', 'Criar igreja digital');
        criar.append(el('i', '', '+'), el('b', '', 'Criar igreja digital'),
          el('span', '', 'Toque aqui para criar a sua igreja na Rede Cristã'));
        criar.onclick = function () { abrirFormulario(null); };
        car.appendChild(criar);
        return;
      }
      var igreja = item;
      var card = el('button', 'ig-card' +
        (igreja.id === selecionadaId ? ' selecionada' : ''));
      card.type = 'button';
      var img = el('img'); img.src = igreja.capa || capaPadrao();
      img.alt = 'Capa de ' + igreja.nome; img.loading = 'lazy';
      var texto = el('div', 'ig-card-texto');
      var partes = [];
      if (ehSistema(igreja)) {
        partes.push('Igreja do sistema · para ensinar');
        if (igreja.cidade) partes.push(igreja.cidade);
      }
      else {
        var local = pastorLocal(igreja);
        if (local && local.nome) partes.push('Pr. ' + local.nome);
        if (igreja.cidade) partes.push(igreja.cidade);
        if (!partes.length) partes.push('Igreja ativa');
      }
      texto.append(el('b', '', igreja.nome),
        el('span', '', partes.join(' · ')));
      // Km automático no card/capa, logo abaixo da cidade,
      // inclusive ao pesquisar igreja.
      var distCard = elementoDistancia(igreja);
      if (distCard) texto.appendChild(distCard);
      card.append(img, texto);
      card.onclick = function () {
        selecionadaId = igreja.id; painel = null; compositorAberto = false;
        anuncioAberto = null;
        renderizar();
        var det = document.getElementById('ig-detalhe');
        if (det) det.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
      car.appendChild(card);
    });
  }
  // Egg das Cartas (David, 28/12/2026): pacote roxo escondido
  // na aba Igreja, 1 por dia, em 7 lugares diferentes conforme
  // o dia: topo, slogan, busca, carrossel, criar igreja, fim da
  // lista e detalhe da igreja. So procurar que ele esta la.
  function diaHojeCartas() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') +
      '-' + String(d.getDate()).padStart(2, '0');
  }
  function eggCartasJaPegou() {
    try {
      var c = conta();
      if (!c) return true;
      var tudo = JSON.parse(localStorage.getItem('rc_desafio') || '{}');
      var cartas = (((tudo[c.id] || {}).jogos || {}).cartas || {}).cartas || {};
      return cartas.igrejaDia === diaHojeCartas();
    } catch (e) { return false; }
  }
  function inserirEggCartas(caixa) {
    if (!caixa || eggCartasJaPegou()) return;
    if (caixa.querySelector('.ig-egg-cartas')) return;
    var agora = new Date();
    var inicioAno = new Date(agora.getFullYear(), 0, 0);
    var diaDoAno = Math.floor((agora - inicioAno) / 86400000);
    var lugar = diaDoAno % 7;
    var botao = el('button', 'ig-egg-cartas');
    botao.type = 'button';
    botao.title = 'Um pacote escondido...';
    botao.setAttribute('aria-label', 'Pacote escondido das Cartas Bíblicas');
    botao.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' +
      '<rect x="5" y="3" width="14" height="18" rx="2.5" fill="#7c3aed" ' +
      'stroke="#f2d67e" stroke-width="1.6"/>' +
      '<path d="M12 7v7M8.5 10.5h7" stroke="#f2d67e" stroke-width="2" ' +
      'stroke-linecap="round"/></svg>';
    botao.style.cssText = 'display:flex;margin:8px auto;width:46px;height:46px;' +
      'border-radius:14px;border:1.5px solid rgba(232,197,106,.7);' +
      'background:linear-gradient(160deg,#7c3aed,#2e1065);color:#f2d67e;' +
      'align-items:center;justify-content:center;cursor:pointer;' +
      'box-shadow:0 8px 20px rgba(0,0,0,.35);touch-action:manipulation';
    botao.querySelector('svg').style.cssText = 'width:28px;height:28px';
    botao.onclick = function () {
      if (!exigirConta('pegar o pacote escondido')) return;
      botao.disabled = true;
      var abrir = function () {
        if (window.RC_CARTAS && window.RC_CARTAS.resgatarPacoteIgreja()) {
          avisoTela('Você achou o pacote escondido! Pacote Especiais ' +
            'liberado nas Cartas Bíblicas.');
          if (window.RC_ABRIR_CARTAS) window.RC_ABRIR_CARTAS();
        } else {
          avisoTela('O pacote de hoje já foi pego. Amanhã tem outro escondido.');
          renderizar();
        }
      };
      if (window.RC_CARTAS) { abrir(); return; }
      var script = document.createElement('script');
      script.src = 'jogo-cartas.js';
      script.onload = abrir;
      script.onerror = function () {
        botao.disabled = false;
        avisoTela('Não consegui pegar o pacote agora. Tente de novo.');
      };
      document.head.appendChild(script);
    };
    var ancoras = ['.ig-topo', '.ig-slogan', '.ig-busca',
      '.ig-carrossel-caixa', '.ig-criar-abaixo', null, '.ig-detalhe'];
    var ancora = ancoras[lugar]
      ? caixa.querySelector(ancoras[lugar]) : null;
    if (ancora && ancora.parentNode === caixa)
      caixa.insertBefore(botao, ancora.nextSibling);
    else caixa.appendChild(botao);
  }
  function renderizar() {
    var caixa = document.getElementById('igreja-conteudo');
    if (!caixa) return;
    caixa.innerHTML = '';
    var topo = el('div', 'ig-topo');
    topo.append(el('span', 'ig-topo-icone', '❤️‍🔥'), el('h2', '', 'Igreja'));
    caixa.appendChild(topo);
    caixa.appendChild(el('p', 'ig-slogan',
      'Encontre uma igreja perto de você. Acompanhe o feed e os anúncios, e seja ovelha da sua igreja.'));
    if (!carregou) { caixa.appendChild(el('p', 'ig-vazio', 'Carregando igrejas…')); return; }
    ligarKmAutomatico();

    // Item 17: procurar pelo nome da igreja ou @ do pastor.
    var busca = el('input', 'ig-busca');
    busca.type = 'search';
    busca.placeholder = '🔎 Procurar igreja pelo nome ou @ do pastor';
    busca.setAttribute('aria-label', 'Procurar igreja pelo nome ou @ do pastor');
    busca.value = buscaIgreja;
    caixa.appendChild(busca);

    var carCaixa = el('div', 'ig-carrossel-caixa');
    carCaixa.id = 'ig-carrossel-caixa';
    var car = el('div', 'ig-carrossel');
    desenharCarrossel(car);
    busca.oninput = function () {
      buscaIgreja = busca.value;
      desenharCarrossel(car); // só o carrossel: o teclado não fecha
    };
    var esq = el('button', 'ig-seta esq', '‹'); esq.type = 'button';
    esq.setAttribute('aria-label', 'Igreja anterior');
    esq.onclick = function () { car.scrollBy({ left: -250, behavior: 'smooth' }); };
    var dir = el('button', 'ig-seta dir', '›'); dir.type = 'button';
    dir.setAttribute('aria-label', 'Próxima igreja');
    dir.onclick = function () { car.scrollBy({ left: 250, behavior: 'smooth' }); };
    carCaixa.append(car, esq, dir);
    caixa.appendChild(carCaixa);

    // Mesmo formulário do card + no fim do carrossel, num
    // botão largo embaixo dele, fácil de tocar.
    var criarAbaixo = el('button', 'ig-criar-abaixo');
    criarAbaixo.type = 'button';
    criarAbaixo.setAttribute('aria-label', 'Criar igreja');
    criarAbaixo.append(el('span', '', 'Criar igreja'));
    criarAbaixo.onclick = function () { abrirFormulario(null); };
    caixa.appendChild(criarAbaixo);

    var igreja = selecionada();
    if (!igreja) {
      // Sem igreja tocada, nada de detalhe. Só o formulário
      // de criar aparece, porque foi o card + que chamou.
      if (painel === 'formulario' && !editandoId) {
        var caixaForm = el('div', 'ig-detalhe');
        var corpoForm = el('div', 'ig-detalhe-corpo');
        corpoForm.appendChild(formularioIgreja());
        caixaForm.appendChild(corpoForm);
        caixa.appendChild(caixaForm);
      }
      inserirEggCartas(caixa);
      return;
    }
    var estado = estadoOvelha(igreja);
    var det = el('div', 'ig-detalhe'); det.id = 'ig-detalhe';
    var fechar = el('button', 'ig-fechar-detalhe', '‹ Igrejas');
    fechar.type = 'button';
    fechar.setAttribute('aria-label',
      'Fechar o detalhe e voltar às igrejas');
    fechar.onclick = fecharDetalhe;
    det.appendChild(fechar);
    var capa = el('img', 'ig-capa'); capa.src = igreja.capa || capaPadrao();
    capa.alt = 'Capa de ' + igreja.nome;
    if (ehSistema(igreja)) capa.style.objectPosition = 'center 18%';
    var capaCaixa = el('div', 'ig-capa-caixa');
    capaCaixa.appendChild(capa);
    // Ser ovelha: círculo pequeno com desenho de ovelha na
    // capa, só onde funciona (igreja de verdade; na de
    // exemplo não entra, como David pediu antes).
    if (!ehSistema(igreja)) {
      var botaoOvelha = el('button',
        'ig-ovelha-circulo' + (estado.souOvelha ? ' ativo' : ''));
      botaoOvelha.type = 'button';
      botaoOvelha.innerHTML =
        '<svg viewBox="0 0 24 24" aria-hidden="true">' +
        ICONES_IGREJA.ovelha + '</svg>';
      botaoOvelha.disabled = estado.souPastor;
      botaoOvelha.setAttribute('aria-pressed',
        estado.souOvelha ? 'true' : 'false');
      botaoOvelha.setAttribute('aria-label', estado.souPastor
        ? 'Você é pastor(a) desta igreja'
        : estado.souOvelha
          ? 'Você é ovelha desta igreja. Toque de novo para sair.'
          : 'Ser ovelha desta igreja');
      botaoOvelha.title = botaoOvelha.getAttribute('aria-label');
      botaoOvelha.onclick = function () {
        if (!exigirConta('ser ovelha desta igreja')) return;
        if (window.RC_SELOS && RC_SELOS.alternarOvelha)
          RC_SELOS.alternarOvelha(igreja);
        renderizar();
      };
      capaCaixa.appendChild(botaoOvelha);
    }
    det.appendChild(capaCaixa);
    var corpo = el('div', 'ig-detalhe-corpo');
    corpo.appendChild(el('h3', '', igreja.nome));

    // Item 3: perfil aberto — endereço, pastor local, ministério
    // e cidade. O km automático entra na informação, calculado
    // do aparelho de quem vê até a igreja.
    var linhas = [];
    if (igreja.ministerio) linhas.push(['Ministério: ', igreja.ministerio]);
    var local = pastorLocal(igreja);
    if (local && local.nome)
      linhas.push(['Pastor local: ', 'Pr. ' + local.nome +
        (local.usuario ? ' (@' + local.usuario + ')' : '')]);
    if (igreja.endereco || igreja.cidade)
      linhas.push(['📍 ', [igreja.endereco, igreja.cidade]
        .filter(Boolean).join(' — ')]);
    var distDetalhe = elementoDistancia(igreja, 'div');
    if (linhas.length || distDetalhe) {
      var info = el('div', 'ig-info');
      linhas.forEach(function (par) {
        var linha = el('div');
        linha.append(el('b', '', par[0]), document.createTextNode(par[1]));
        info.appendChild(linha);
      });
      if (distDetalhe) info.appendChild(distDetalhe);
      corpo.appendChild(info);
    }

    // Os 4 pastores: na igreja de exemplo, os 4 lugares vazios.
    var resp = el('div', 'ig-responsaveis');
    igreja.responsaveis.forEach(function (r) {
      var slot = el('div', 'ig-resp' + (r ? '' : ' vazio'));
      slot.appendChild(avatarEl(r ? r.nome : '?', r ? r.foto : '', !!r));
      slot.append(el('b', '', r ? r.nome : 'Vazio'),
        el('span', 'ig-resp-titulo', r ? (r.titulo || 'Pastor(a)') : 'Pastor(a)'),
        el('span', '', r && r.usuario ? '@' + r.usuario : ''));
      resp.appendChild(slot);
    });
    corpo.appendChild(resp);

    if (ehSistema(igreja)) {
      corpo.appendChild(el('div', 'ig-ensino',
        '⛪ Esta é a igreja de exemplo, para você aprender sem medo de errar. ' +
        'Toque em Feed, Anúncios e Ovelhas aqui embaixo para ver como é. ' +
        'Depois, cadastre a sua igreja no botão Criar igreja.'));
    }

    if (podeGerenciar(igreja)) {
      var editar = rotuloBotao(el('button', 'ig-editar'), 'editar',
        ehSistema(igreja) ? 'Editar igreja de exemplo' : 'Editar igreja');
      editar.type = 'button';
      editar.onclick = function () { abrirFormulario(igreja); };
      corpo.appendChild(editar);
    }

    // Item 8: Feed / Anúncios / Ovelhas.
    var botoes = el('div', 'ig-botoes');
    [['feed', 'Feed'], ['anuncios', 'Anúncios'], ['ovelhas', 'Ovelhas']]
      .forEach(function (par) {
        var b = rotuloBotao(el('button', painel === par[0] ? 'ativo' : ''),
          par[0], par[1]);
        b.type = 'button';
        // "Minha igreja" fica no botão Ovelhas, não no card.
        if (par[0] === 'ovelhas' && estado.souOvelha)
          b.appendChild(el('span', 'ig-minha', 'Minha igreja'));
        b.setAttribute('aria-expanded', painel === par[0] ? 'true' : 'false');
        b.onclick = function () {
          painel = painel === par[0] ? null : par[0];
          compositorAberto = false; anuncioAberto = null; renderizar();
        };
        botoes.appendChild(b);
      });
    corpo.appendChild(botoes);

    // Perfil só pro criador/dono (o perfil já está aberto
    // acima). Antes de virar Sair, o botão é Ovelha (David,
    // 28/12/2026): quem ainda não é ovelha toca pra entrar/
    // ser ovelha; só depois de ser ovelha vira Sair. Pastor
    // já vê Sair (sair como pastor) e a de exemplo, que não
    // concede ovelha, mantém o Sair apagado de antes.
    var mostrarPerfil = ehDonoIgreja(igreja);
    var botoes2 = el('div', 'ig-botoes ig-botoes-2' +
      (mostrarPerfil ? '' : ' sem-perfil'));
    var botaoPerfil = rotuloBotao(el('button'), 'perfil', 'Perfil');
    botaoPerfil.type = 'button';
    botaoPerfil.onclick = function () {
      det.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    var serOvelha = !ehSistema(igreja) &&
      !estado.souOvelha && !estado.souPastor;
    var botaoSair = serOvelha
      ? rotuloBotao(el('button', 'ativo'), 'ovelha', 'Ovelha')
      : rotuloBotao(el('button', 'sair'), 'sair', 'Sair');
    botaoSair.type = 'button';
    // Item 9 (v82): pastor (e moderador pastor/ovelha) também
    // consegue sair — antes o Sair ficava apagado pra pastor.
    botaoSair.disabled = !serOvelha &&
      !(estado.souOvelha || estado.souPastor);
    botaoSair.title = serOvelha
      ? 'Ser ovelha desta igreja'
      : estado.souPastor
        ? 'Deixar de ser pastor(a) desta igreja'
        : 'Deixar de ser ovelha desta igreja';
    botaoSair.setAttribute('aria-label', botaoSair.title);
    botaoSair.onclick = function () {
      if (serOvelha) {
        if (!exigirConta('ser ovelha desta igreja')) return;
        if (window.RC_SELOS && RC_SELOS.alternarOvelha)
          RC_SELOS.alternarOvelha(igreja);
        renderizar();
        return;
      }
      if (estado.souPastor) { sairComoPastor(igreja); return; }
      if (window.RC_SELOS && RC_SELOS.sairOvelha)
        RC_SELOS.sairOvelha(igreja);
      renderizar();
    };
    if (mostrarPerfil) botoes2.appendChild(botaoPerfil);
    botoes2.appendChild(botaoSair);
    corpo.appendChild(botoes2);

    if (painel === 'feed') corpo.appendChild(gavetaFeed(igreja));
    if (painel === 'anuncios') corpo.appendChild(gavetaComunicados(igreja));
    if (painel === 'ovelhas') corpo.appendChild(gavetaOvelhas(igreja));
    if (painel === 'formulario') corpo.appendChild(formularioIgreja());
    det.appendChild(corpo);
    caixa.appendChild(det);
    inserirEggCartas(caixa);
  }
  // Item 9 (v82): sair como pastor — tira o nome da lista
  // dos 4 pastores, salva (aparelho + nuvem) e derruba o selo.
  async function sairComoPastor(igreja) {
    var c = conta(); if (!c) return;
    if (!confirm('Deixar de ser pastor(a) da ' + igreja.nome +
        '? Você sai da lista de pastores dela.')) return;
    igreja.responsaveis = igreja.responsaveis.map(function (r) {
      return r && ((r.id && c.id && r.id === c.id) ||
        mesmoUsuario(r.usuario, c.usuario)) ? null : r;
    });
    try {
      if (nuvem) {
        var salva = await salvarIgrejaNuvem(igreja);
        var pos = igrejas.findIndex(function (i) { return i.id === igreja.id; });
        if (pos >= 0) igrejas[pos] = salva;
      }
    } catch (e) {
      avisoTela('Saí neste aparelho, mas não consegui avisar a nuvem agora.');
    }
    gravarLocal();
    if (window.RC_SELOS && RC_SELOS.sairPastor)
      RC_SELOS.sairPastor(igreja, true);
    renderizar();
    if (window.RC_SELOS && RC_SELOS.atualizar) RC_SELOS.atualizar();
  }
  // Item 8: quem são as ovelhas desta igreja.
  function gavetaOvelhas(igreja) {
    var gaveta = el('div', 'ig-gaveta');
    if (ehSistema(igreja)) {
      gaveta.appendChild(el('p', 'ig-vazio',
        'Na igreja de exemplo não tem ovelha. Escolha a sua igreja ' +
        'no carrossel, ou cadastre a sua no botão Criar igreja.'));
      gaveta.appendChild(botaoRecolher());
      return gaveta;
    }
    var estado = estadoOvelha(igreja);
    if (estado.souOvelha)
      gaveta.appendChild(el('p', 'ig-vazio',
        '🐑 Esta é a sua igreja. Você faz parte do rebanho dela.'));
    var lista = [];
    try {
      if (window.RC_SELOS && RC_SELOS.ovelhasDe)
        lista = RC_SELOS.ovelhasDe(igreja.id) || [];
    } catch (e) {}
    if (!lista.length) {
      gaveta.appendChild(el('p', 'ig-vazio',
        'Ainda não tem ovelha aqui. Toque no botão Ovelha ' +
        'e seja a primeira a entrar.'));
    }
    // Você primeiro sempre; depois online, depois offline.
    ordenarOvelhas(lista).forEach(function (ovelha) {
      var linha = el('div', 'ig-ovelha-linha');
      linha.appendChild(avatarEl(ovelha.nome || '?', ovelha.foto || ''));
      var quem = el('div', 'ig-ovelha-quem');
      var detalhe = el('span');
      detalhe.append(el('i', 'ig-presenca' +
          (ovelha.online ? ' online' : '')),
        document.createTextNode(
          (ovelha.usuario ? '@' + ovelha.usuario + ' · ' : '') +
          (ovelha.online ? 'online' : 'offline')));
      quem.append(el('b', '', (ovelha.nome || 'Ovelha') +
          (ovelha.eu ? ' (você)' : '')), detalhe);
      linha.appendChild(quem);
      gaveta.appendChild(linha);
    });
    gaveta.appendChild(botaoRecolher());
    return gaveta;
  }
  function botaoRecolher() {
    var b = el('button', 'ig-recolher', '↑'); b.type = 'button';
    b.title = 'Recolher'; b.setAttribute('aria-label', 'Recolher');
    b.onclick = function () { painel = null; compositorAberto = false; anuncioAberto = null; renderizar(); };
    return b;
  }
  function gavetaFeed(igreja) {
    var gaveta = el('div', 'ig-gaveta');
    var c = conta();
    if (ehSistema(igreja)) {
      // Igreja de exemplo e so pra ensinar (David): ninguem
      // posta aqui. Sem balao/compositor; so leitura do feed.
      compositorAberto = false;
      gaveta.appendChild(el('div', 'ig-feed-exemplo',
        'Aqui é só para olhar e aprender. Para publicar, ' +
        'entre no feed da sua igreja.'));
    } else if (!compositorAberto) {
      var balao = el('button', 'ig-balao'); balao.type = 'button';
      balao.append(avatarEl(c ? c.nome : '?', c ? c.foto : ''),
        el('span', '', 'Compartilhe com a sua igreja…'));
      balao.onclick = function () {
        if (!exigirConta('publicar no feed da igreja')) return;
        compositorAberto = true; fotoPostPendente = ''; renderizar();
        var t = document.getElementById('ig-post-texto'); if (t) t.focus();
      };
      gaveta.appendChild(balao);
    } else {
      var comp = el('div', 'ig-compositor');
      var area = el('textarea'); area.id = 'ig-post-texto';
      area.placeholder = 'Compartilhe uma palavra, um testemunho ou um pedido de oração…';
      area.maxLength = 2000;
      var arquivo = el('input'); arquivo.type = 'file'; arquivo.accept = 'image/*';
      arquivo.style.display = 'none';
      var previa = el('img', 'ig-post-foto'); previa.style.display = 'none';
      arquivo.onchange = async function () {
        if (!arquivo.files[0]) return;
        try {
          fotoPostPendente = await fotoReduzida(arquivo.files[0], 900, 675);
          previa.src = fotoPostPendente; previa.style.display = 'block';
        } catch (e) { avisoTela('Não consegui usar essa imagem.'); }
      };
      var acoes = el('div', 'ig-acoes');
      var foto = el('button', 'secundario', 'Foto'); foto.type = 'button';
      foto.onclick = function () { arquivo.click(); };
      var publicar = el('button', '', 'Publicar'); publicar.type = 'button';
      publicar.onclick = async function () {
        var texto = area.value.trim();
        if (!texto && !fotoPostPendente) return avisoTela('Escreva alguma coisa ou escolha uma foto.');
        if (typeof bloquearPalavrao === 'function' &&
            bloquearPalavrao(texto, 'a publicação')) return;
        var contaAtualIgreja = conta();
        var post = normalizarPost({ id: 'local-' + Date.now(), igreja_id: igreja.id,
          tipo: 'feed', autor_id: contaAtualIgreja.id,
          autor_nome: contaAtualIgreja.nome, autor_usuario: contaAtualIgreja.usuario,
          autor_foto: contaAtualIgreja.foto || '', texto: texto,
          foto: fotoPostPendente, amens: [], comentarios: [],
          criado_em: new Date().toISOString() });
        try {
          if (nuvem && igreja.id !== 'rede-crista') post = await salvarPostNuvem(post, true);
          posts.unshift(post); gravarLocal();
          compositorAberto = false; fotoPostPendente = ''; renderizar();
        } catch (e) { avisoTela('Não consegui publicar agora. Tente de novo.'); }
      };
      var fechar = el('button', 'secundario', 'Fechar'); fechar.type = 'button';
      fechar.onclick = function () { compositorAberto = false; renderizar(); };
      acoes.append(foto, publicar, fechar);
      comp.append(area, previa, arquivo, acoes);
      gaveta.appendChild(comp);
    }
    var lista = posts.filter(function (p) {
      return p.igreja_id === igreja.id && p.tipo === 'feed';
    });
    if (!lista.length) gaveta.appendChild(el('p', 'ig-vazio',
      'Ainda não tem publicação aqui. Compartilhe a primeira palavra com a sua igreja.'));
    lista.forEach(function (post) { gaveta.appendChild(cartaoPost(igreja, post)); });
    gaveta.appendChild(botaoRecolher());
    return gaveta;
  }
  function cartaoPost(igreja, post) {
    var card = el('article', 'ig-post');
    var cab = el('div', 'ig-post-cab');
    cab.appendChild(avatarEl(post.autor_nome, post.autor_foto));
    var quem = el('div', 'ig-post-quem');
    quem.append(el('b', '', post.autor_nome),
      el('span', '', (post.autor_usuario ? '@' + post.autor_usuario + ' · ' : '') +
        new Date(post.criado_em).toLocaleString('pt-BR',
          { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })));
    cab.appendChild(quem);
    // Lixeira no feed da igreja (David): post proprio apaga
    // pelo canto do card; quem gerencia a igreja tambem.
    var contaPost = conta();
    var meuPost = !!(contaPost && ((post.autor_id &&
      String(post.autor_id) === String(contaPost.id)) ||
      mesmoUsuario(post.autor_usuario, contaPost.usuario)));
    if (meuPost || podeGerenciar(igreja)) {
      var lixeira = el('button', 'ig-post-lixeira');
      lixeira.type = 'button';
      lixeira.title = 'Apagar publicação';
      lixeira.setAttribute('aria-label', 'Apagar publicação');
      lixeira.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' +
        '<path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2' +
        'M6 7l1 13a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-13' +
        'M10 11v6M14 11v6"/></svg>';
      lixeira.onclick = async function () {
        if (!confirm('Apagar esta publicação da igreja?')) return;
        try {
          if (nuvem && !String(post.id).startsWith('local-') &&
              !String(post.id).startsWith('ig-seed'))
            await sb.from('igreja_publicacoes').delete().eq('id', post.id);
          marcarRemovidoExemplo(post.id);
          posts = posts.filter(function (p) { return p.id !== post.id; });
          gravarLocal(); renderizar();
        } catch (e) { avisoTela('Não consegui apagar agora.'); }
      };
      cab.appendChild(lixeira);
    }
    card.appendChild(cab);
    if (post.texto) card.appendChild(el('p', '', post.texto));
    if (post.foto) {
      var img = el('img', 'ig-post-foto'); img.src = post.foto;
      img.alt = 'Foto da publicação'; img.loading = 'lazy'; card.appendChild(img);
    }
    var acoes = el('div', 'ig-post-acoes');
    var c = conta();
    var meuAmem = !!(c && post.amens.includes(c.id));
    var amem = el('button', meuAmem ? 'ativo' : '', '❤️ Amém (' + post.amens.length + ')');
    amem.type = 'button';
    amem.onclick = async function () {
      if (!exigirConta('dar Amém')) return;
      var id = conta().id;
      post.amens = post.amens.includes(id)
        ? post.amens.filter(function (x) { return x !== id; }) : post.amens.concat(id);
      await persistirPost(post); renderizar();
    };
    var comentar = el('button', '', 'Comentários (' + post.comentarios.length + ')');
    comentar.type = 'button';
    comentar.onclick = function () {
      comentariosAbertos[post.id] = !comentariosAbertos[post.id]; renderizar();
    };
    var compartilhar = el('button', '', 'Compartilhar'); compartilhar.type = 'button';
    compartilhar.onclick = async function () {
      var texto = igreja.nome + '\n' + post.texto + '\n' +
        location.origin + location.pathname + '#igreja';
      try {
        if (navigator.share) await navigator.share({ title: igreja.nome, text: texto });
        else window.open('https://wa.me/?text=' + encodeURIComponent(texto), '_blank');
      } catch (e) {}
    };
    acoes.append(amem, comentar, compartilhar);
    card.appendChild(acoes);
    if (comentariosAbertos[post.id]) {
      var sec = el('div', 'ig-comentarios');
      post.comentarios.forEach(function (com) {
        var linha = el('p', 'ig-comentario');
        linha.append(el('b', '', com.nome + ' '), document.createTextNode(com.texto));
        sec.appendChild(linha);
      });
      var form = el('div', 'ig-comentario-form');
      var campo = el('input'); campo.placeholder = 'Escreva um comentário…';
      campo.maxLength = 1000;
      var enviar = el('button', '', 'Enviar'); enviar.type = 'button';
      enviar.onclick = async function () {
        if (!exigirConta('comentar')) return;
        var texto = campo.value.trim(); if (!texto) return;
        if (typeof bloquearPalavrao === 'function' &&
            bloquearPalavrao(texto, 'o comentário')) return;
        post.comentarios.push({ id: 'c-' + Date.now(), autor_id: conta().id,
          nome: conta().nome, usuario: conta().usuario, texto: texto,
          criado_em: new Date().toISOString() });
        await persistirPost(post); renderizar();
      };
      campo.onkeydown = function (ev) { if (ev.key === 'Enter') enviar.click(); };
      form.append(campo, enviar); sec.appendChild(form);
      card.appendChild(sec);
    }
    return card;
  }
  async function persistirPost(post) {
    try {
      if (nuvem && !String(post.id).startsWith('local-') &&
          !String(post.id).startsWith('ig-seed')) {
        var salvo = await salvarPostNuvem(post, false);
        var i = posts.findIndex(function (p) { return p.id === post.id; });
        if (i >= 0) posts[i] = salvo;
      } else gravarLocal();
    } catch (e) { avisoTela('Não consegui salvar agora.'); }
  }
  // Item 7 (v82): anúncio clicável. No carrossel fica a
  // prévia (foto, título, começo do texto); tocar abre o card
  // com o texto completo e passar pro lado (dedo ou setas)
  // vê os outros anúncios, um por vez.
  function leitorAnuncios(igreja, lista) {
    if (!anuncioAberto || anuncioAberto.igrejaId !== igreja.id ||
        !lista.length) return null;
    var indice = Math.max(0, Math.min(lista.length - 1, anuncioAberto.indice));
    anuncioAberto.indice = indice;
    var post = lista[indice];
    var fundo = el('div', 'ig-anuncio-fundo');
    fundo.setAttribute('role', 'dialog');
    fundo.setAttribute('aria-label', post.titulo || 'Anúncio');
    var card = el('div', 'ig-anuncio-card');
    var topo = el('div', 'ig-anuncio-topo');
    topo.appendChild(el('span', 'ig-anuncio-conta',
      'Anúncio ' + (indice + 1) + ' de ' + lista.length));
    var fechar = el('button', 'ig-anuncio-fechar', '✕');
    fechar.type = 'button';
    fechar.setAttribute('aria-label', 'Fechar anúncio');
    fechar.onclick = function () { anuncioAberto = null; renderizar(); };
    topo.appendChild(fechar);
    card.appendChild(topo);
    if (post.foto) {
      var img = el('img'); img.src = post.foto;
      img.alt = post.titulo || 'Anúncio'; img.loading = 'lazy';
      card.appendChild(img);
    }
    var corpo = el('div', 'ig-anuncio-corpo');
    corpo.append(el('b', '', post.titulo || 'Anúncio'),
      el('p', '', post.texto || ''));
    card.appendChild(corpo);
    var nav = el('div', 'ig-anuncio-nav');
    var ant = el('button', '', '‹'); ant.type = 'button';
    ant.setAttribute('aria-label', 'Anúncio anterior');
    ant.disabled = indice <= 0;
    ant.onclick = function () {
      anuncioAberto.indice = indice - 1; renderizar();
    };
    var dica = el('span', 'ig-anuncio-dica',
      lista.length > 1 ? 'passe pro lado pra ver os outros' : '');
    var prox = el('button', '', '›'); prox.type = 'button';
    prox.setAttribute('aria-label', 'Próximo anúncio');
    prox.disabled = indice >= lista.length - 1;
    prox.onclick = function () {
      anuncioAberto.indice = indice + 1; renderizar();
    };
    nav.append(ant, dica, prox);
    card.appendChild(nav);
    // Passar pro lado com o dedo: arrasto horizontal troca de
    // anúncio; rolagem vertical do texto continua normal.
    var toqueX = null, toqueY = null;
    card.addEventListener('touchstart', function (ev) {
      var t = ev.changedTouches[0];
      toqueX = t.clientX; toqueY = t.clientY;
    }, { passive: true });
    card.addEventListener('touchend', function (ev) {
      if (toqueX == null) return;
      var t = ev.changedTouches[0];
      var dx = t.clientX - toqueX, dy = t.clientY - toqueY;
      toqueX = null;
      if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy)) return;
      var novo = indice + (dx < 0 ? 1 : -1);
      if (novo < 0 || novo >= lista.length) return;
      anuncioAberto.indice = novo; renderizar();
    }, { passive: true });
    fundo.onclick = function (ev) {
      if (ev.target === fundo) { anuncioAberto = null; renderizar(); }
    };
    fundo.appendChild(card);
    return fundo;
  }
  function gavetaComunicados(igreja) {
    var gaveta = el('div', 'ig-gaveta');
    var fileira = el('div', 'ig-comunicados');
    if (podeGerenciar(igreja)) {
      var add = el('button', 'ig-adicionar'); add.type = 'button';
      add.append(el('i', '', '+'), el('span', '', 'Adicionar'));
      add.onclick = function () {
        var form = document.getElementById('ig-comunicado-form');
        if (form) { form.style.display = form.style.display === 'none' ? 'block' : 'none'; }
      };
      fileira.appendChild(add);
    }
    var lista = posts.filter(function (p) {
      return p.igreja_id === igreja.id && p.tipo === 'comunicado';
    });
    lista.forEach(function (post, indice) {
      var card = el('article', 'ig-comunicado');
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');
      card.setAttribute('aria-label',
        'Abrir anúncio: ' + (post.titulo || 'Anúncio'));
      if (post.foto) {
        var img = el('img'); img.src = post.foto; img.alt = post.titulo || 'Anúncio';
        img.loading = 'lazy'; card.appendChild(img);
      }
      var corpo = el('div');
      corpo.append(el('b', '', post.titulo || 'Anúncio'), el('p', '', post.texto),
        el('span', 'ig-abrir', 'Toque para abrir e ler tudo ›'));
      if (podeGerenciar(igreja)) {
        var remover = el('button', '', 'Remover'); remover.type = 'button';
        remover.style.cssText = 'border:0;background:none;color:#b3261e;font-weight:800;cursor:pointer;padding:4px 0';
        remover.onclick = async function (ev) {
          ev.stopPropagation();
          if (!confirm('Remover este anúncio?')) return;
          try {
            if (nuvem && !String(post.id).startsWith('local-') &&
                !String(post.id).startsWith('ig-seed'))
              await sb.from('igreja_publicacoes').delete().eq('id', post.id);
            marcarRemovidoExemplo(post.id);
            posts = posts.filter(function (p) { return p.id !== post.id; });
            anuncioAberto = null;
            gravarLocal(); renderizar();
          } catch (e) { avisoTela('Não consegui remover agora.'); }
        };
        corpo.appendChild(remover);
      }
      card.appendChild(corpo);
      // Arrastar o carrossel pro lado não abre sem querer.
      var desceuX = null;
      card.addEventListener('pointerdown', function (ev) {
        desceuX = ev.clientX;
      });
      card.onclick = function (ev) {
        if (desceuX != null && Math.abs(ev.clientX - desceuX) > 12) return;
        anuncioAberto = { igrejaId: igreja.id, indice: indice };
        renderizar();
      };
      card.onkeydown = function (ev) {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          anuncioAberto = { igrejaId: igreja.id, indice: indice };
          renderizar();
        }
      };
      fileira.appendChild(card);
    });
    gaveta.appendChild(fileira);
    if (!lista.length)
      gaveta.appendChild(el('p', 'ig-vazio', 'Ainda não tem anúncio aqui. Os pastores avisam os cultos e eventos neste espaço.'));
    var leitor = leitorAnuncios(igreja, lista);
    if (leitor) gaveta.appendChild(leitor);
    if (podeGerenciar(igreja)) {
      var form = el('div', 'ig-form'); form.id = 'ig-comunicado-form';
      form.style.display = 'none';
      form.appendChild(el('label', '', 'Novo anúncio'));
      var titulo = el('input'); titulo.placeholder = 'Título — Ex.: Culto hoje às 19h'; titulo.maxLength = 80;
      var texto = el('textarea'); texto.placeholder = 'Escreva o anúncio: dia, hora, lugar e o convite para as ovelhas…'; texto.maxLength = 1000;
      var arquivo = el('input'); arquivo.type = 'file'; arquivo.accept = 'image/*';
      arquivo.style.display = 'none';
      var previa = el('img', 'ig-previa'); previa.style.display = 'none';
      arquivo.onchange = async function () {
        if (!arquivo.files[0]) return;
        try {
          fotoComunicadoPendente = await fotoReduzida(arquivo.files[0], 900, 560);
          previa.src = fotoComunicadoPendente; previa.style.display = 'block';
        } catch (e) { avisoTela('Não consegui usar essa imagem.'); }
      };
      var acoes = el('div', 'ig-acoes');
      var foto = el('button', 'secundario', 'Imagem'); foto.type = 'button';
      foto.onclick = function () { arquivo.click(); };
      var publicar = el('button', '', 'Publicar anúncio'); publicar.type = 'button';
      publicar.onclick = async function () {
        if (!titulo.value.trim()) return avisoTela('Escreva o título do anúncio.');
        var c = conta();
        var post = normalizarPost({ id: 'local-' + Date.now(), igreja_id: igreja.id,
          tipo: 'comunicado', autor_id: c.id, autor_nome: c.nome,
          autor_usuario: c.usuario, autor_foto: c.foto || '',
          titulo: titulo.value.trim(), texto: texto.value.trim(),
          foto: fotoComunicadoPendente, amens: [], comentarios: [],
          criado_em: new Date().toISOString() });
        try {
          if (nuvem && igreja.id !== 'rede-crista') post = await salvarPostNuvem(post, true);
          posts.unshift(post); gravarLocal();
          fotoComunicadoPendente = ''; renderizar();
        } catch (e) { avisoTela('Não consegui publicar o anúncio agora.'); }
      };
      acoes.append(foto, publicar);
      form.append(titulo, texto, previa, arquivo, acoes);
      gaveta.appendChild(form);
    } else {
      gaveta.appendChild(el('p', 'ig-vazio',
        ehSistema(igreja)
          ? 'Toque num anúncio para abrir e ler tudo.'
          : 'Só os pastores da igreja publicam nos Anúncios.'));
    }
    gaveta.appendChild(botaoRecolher());
    return gaveta;
  }
  function seletorTitulo(valor) {
    var sel = el('select');
    sel.setAttribute('aria-label', 'Título do pastor');
    var vazio = el('option', '', 'Pastor');
    vazio.value = '';
    sel.appendChild(vazio);
    TITULOS.forEach(function (titulo) {
      var op = el('option', '', titulo);
      op.value = titulo;
      sel.appendChild(op);
    });
    sel.value = TITULOS.indexOf(valor) >= 0 ? valor : '';
    return sel;
  }
  function formularioIgreja() {
    var editando = editandoId
      ? igrejas.find(function (i) { return i.id === editandoId; }) : null;
    // Só os pastores (os 4 responsáveis) editam a igreja.
    // Item 8 (v82): na de exemplo, só a conta criador, pra teste.
    if (editando && !podeGerenciar(editando)) {
      return el('p', 'ig-vazio', ehSistema(editando)
        ? 'Esta é a igreja de exemplo do sistema.'
        : 'Só os pastores desta igreja podem editar o perfil dela.');
    }
    var ehExemplo = !!(editando && ehSistema(editando));
    var form = el('div', 'ig-gaveta ig-form');
    form.id = 'ig-formulario';
    form.appendChild(el('h3', '', ehExemplo
      ? 'Editar igreja de exemplo'
      : editando ? 'Editar igreja' : 'Cadastrar minha igreja'));
    if (!editando)
      form.appendChild(el('p', 'ig-vazio',
        'Cadastre a sua igreja para as ovelhas encontrarem vocês: ' +
        'nome, ministério, endereço e pastores. Depois de criar, ' +
        'a igreja ganha Feed, Anúncios e a lista de Ovelhas.'));
    if (ehExemplo)
      form.appendChild(el('p', 'ig-vazio',
        'Ela continua sendo a igreja de exemplo: 4 pastores ' +
        'vazios, sem ovelha e sem selo pra ninguém. A edição ' +
        'fica guardada neste aparelho, pra teste.'));
    function campo(rotulo, valor, dica, maximo) {
      form.appendChild(el('label', '', rotulo));
      var input = el('input');
      input.value = valor || '';
      input.placeholder = dica;
      input.maxLength = maximo;
      form.appendChild(input);
      return input;
    }
    var nome = campo('Nome da igreja', editando ? editando.nome : '',
      'Ex.: Igreja Adventista do Jardim', 80);
    var ministerio = campo('Ministério (denominação)', editando ? editando.ministerio : '',
      'Ex.: Assembleia de Deus, Adventista, Batista…', 80);
    var endereco = campo('Endereço', editando ? editando.endereco : '',
      'Ex.: Rua das Flores, 123 — Jardim São Lourenço', 140);
    var cidade = campo('Cidade', editando ? editando.cidade : '',
      'Ex.: Itápolis - SP', 80);
    // Km automático: ninguém escreve distância. O endereço +
    // cidade acima já localizam a igreja; marcar a localização
    // estando nela deixa o km mais exato.
    form.appendChild(el('label', '', 'Localização da igreja'));
    var marcarLocal = el('button', 'secundario', coordsFormulario
      ? '📍 Localização marcada ✓ — tocar para atualizar'
      : '📍 Marcar localização da igreja');
    marcarLocal.type = 'button';
    marcarLocal.style.cssText = 'min-height:42px;border-radius:999px;border:1.5px solid var(--borda);background:transparent;color:var(--titulo);font-weight:800;padding:8px 16px;cursor:pointer';
    var localStatus = el('p', 'ig-localizacao', coordsFormulario
      ? 'Quem abrir a aba Igreja vê quantos km está daqui.'
      : 'O endereço e a cidade já mostram o km pra quem ' +
        'pesquisar. Marque estando na igreja pra ficar exato.');
    marcarLocal.onclick = function () {
      if (!navigator.geolocation) {
        localStatus.textContent = 'Este aparelho não tem localização. ' +
          'O km sai pelo endereço e pela cidade.';
        return;
      }
      marcarLocal.disabled = true;
      marcarLocal.textContent = '📍 Pegando localização…';
      navigator.geolocation.getCurrentPosition(function (pos) {
        coordsFormulario = { latitude: pos.coords.latitude,
          longitude: pos.coords.longitude };
        posicaoAparelho = coordsFormulario;
        marcarLocal.disabled = false;
        marcarLocal.textContent =
          '📍 Localização marcada ✓ — tocar para atualizar';
        localStatus.textContent =
          'Quem abrir a aba Igreja vê quantos km está daqui.';
      }, function () {
        marcarLocal.disabled = false;
        marcarLocal.textContent = coordsFormulario
          ? '📍 Localização marcada ✓ — tocar para atualizar'
          : '📍 Marcar localização da igreja';
        localStatus.textContent = 'Não consegui pegar a localização. ' +
          'Confira se ela está ligada no aparelho e toque de novo.';
      }, { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 });
    };
    form.append(marcarLocal, localStatus);
    form.appendChild(el('label', '', 'Imagem de capa'));
    var previa = el('img', 'ig-previa');
    previa.src = capaPendente || capaPadrao(); previa.alt = 'Prévia da capa';
    var arquivo = el('input'); arquivo.type = 'file'; arquivo.accept = 'image/*';
    arquivo.style.display = 'none';
    arquivo.onchange = async function () {
      if (!arquivo.files[0]) return;
      try {
        capaPendente = await fotoReduzida(arquivo.files[0], 800, 1000);
        previa.src = capaPendente;
      } catch (e) { avisoTela('Não consegui usar essa imagem.'); }
    };
    var escolher = el('button', 'secundario', 'Escolher imagem'); escolher.type = 'button';
    escolher.style.cssText = 'min-height:42px;border-radius:999px;border:1.5px solid var(--borda);background:transparent;color:var(--titulo);font-weight:800;padding:8px 16px;cursor:pointer;margin-top:8px';
    escolher.onclick = function () { arquivo.click(); };
    form.append(previa, arquivo, escolher);
    form.appendChild(el('label', '', 'Pastores da igreja (até 4)'));
    var c = conta();
    if (ehExemplo) {
      // Item 8 (v82): exemplo não ganha pastor, nem o criador.
      form.appendChild(el('p', 'ig-vazio',
        'Os 4 lugares de pastor ficam vazios na igreja de exemplo.'));
    } else {
    form.appendChild(el('p', 'ig-vazio',
      'Cadastre até 4 pastores. Só eles editam a igreja e publicam nos Anúncios.'));
    var primeiro = editando && editando.responsaveis[0]
      ? editando.responsaveis[0]
      : { nome: c ? c.nome : '', usuario: c ? c.usuario : '', titulo: '' };
    form.appendChild(el('p', 'ig-vazio',
      '1. Pr. ' + primeiro.nome +
      (primeiro.usuario ? ' (@' + primeiro.usuario + ')' : '')));
    var tituloPrimeiro = seletorTitulo(primeiro.titulo || '');
    form.appendChild(tituloPrimeiro);
    var campos = [];
    for (var idx = 1; idx < 4; idx++) {
      var atual = editando ? editando.responsaveis[idx] : null;
      var caixaResp = el('div', 'ig-resp-form');
      var campoNome = el('input'); campoNome.placeholder = (idx + 1) + '. Nome do pastor (se tiver)';
      campoNome.value = atual ? atual.nome : ''; campoNome.maxLength = 60;
      var campoUsuario = el('input'); campoUsuario.placeholder = '@usuario dele na Rede Cristã';
      campoUsuario.value = atual && atual.usuario ? '@' + atual.usuario : '';
      campoUsuario.maxLength = 40;
      var campoTitulo = seletorTitulo(atual ? atual.titulo : '');
      caixaResp.append(campoNome, campoUsuario, campoTitulo);
      form.appendChild(caixaResp);
      campos.push([campoNome, campoUsuario, campoTitulo]);
    }
    }
    var acoes = el('div', 'ig-acoes');
    var salvar = el('button', '', editando ? 'Salvar igreja' : 'Criar igreja');
    salvar.type = 'button';
    salvar.onclick = async function () {
      if (!nome.value.trim()) return avisoTela('Escreva o nome da igreja.');
      if (ehExemplo) {
        // Item 8 (v82): salva só neste aparelho, continua
        // exemplo, 4 pastores vazios, sem ovelha/selo.
        var exemploEditada = normalizarIgreja({
          id: 'rede-crista', nome: nome.value.trim(),
          capa: capaPendente || editando.capa,
          ministerio: ministerio.value.trim(),
          endereco: endereco.value.trim(), cidade: cidade.value.trim(),
          latitude: coordsFormulario ? coordsFormulario.latitude : null,
          longitude: coordsFormulario ? coordsFormulario.longitude : null,
          exemplo: true, sistema: true,
          responsaveis: [null, null, null, null]
        });
        var posEx = igrejas.findIndex(ehSistema);
        if (posEx >= 0) igrejas[posEx] = exemploEditada;
        else igrejas.unshift(exemploEditada);
        selecionadaId = 'rede-crista'; painel = null; editandoId = null;
        gravarLocal(); renderizar();
        return;
      }
      var responsaveis = [Object.assign({},
        editando && editando.responsaveis[0]
          ? editando.responsaveis[0]
          : { id: c.id, nome: c.nome, usuario: c.usuario, foto: c.foto || '' },
        { titulo: tituloPrimeiro.value })];
      for (var i = 0; i < campos.length; i++) {
        var n = campos[i][0].value.trim();
        var u = campos[i][1].value.trim().replace(/^@/, '');
        var t = campos[i][2].value;
        if (!n && !u) { responsaveis.push(null); continue; }
        var perfil = u ? await buscarPerfil(u) : null;
        responsaveis.push(perfil
          ? { id: perfil.id, nome: perfil.nome || n || u,
              usuario: perfil.usuario, foto: perfil.foto || '', titulo: t }
          : { id: '', nome: n || u, usuario: u, foto: '', titulo: t });
      }
      var igreja = normalizarIgreja({
        id: editando ? editando.id : 'local-' + Date.now(),
        nome: nome.value.trim(), capa: capaPendente || capaPadrao(),
        criador_id: editando ? editando.criador_id : c.id,
        criador_usuario: editando ? editando.criador_usuario : c.usuario,
        responsaveis: responsaveis,
        ministerio: ministerio.value.trim(),
        endereco: endereco.value.trim(), cidade: cidade.value.trim(),
        latitude: coordsFormulario ? coordsFormulario.latitude : null,
        longitude: coordsFormulario ? coordsFormulario.longitude : null
      });
      try {
        if (nuvem) igreja = await salvarIgrejaNuvem(igreja);
        var pos = igrejas.findIndex(function (i) { return i.id === (editando ? editando.id : igreja.id); });
        if (pos >= 0) {
          var antigoId = igrejas[pos].id;
          igrejas[pos] = igreja;
          if (antigoId !== igreja.id)
            posts.forEach(function (p) { if (p.igreja_id === antigoId) p.igreja_id = igreja.id; });
        } else igrejas.push(igreja);
        selecionadaId = igreja.id; painel = null; editandoId = null;
        gravarLocal(); renderizar();
        if (window.RC_SELOS && RC_SELOS.atualizar) RC_SELOS.atualizar();
      } catch (e) {
        avisoTela('Não consegui salvar a igreja agora. Confira a conexão e tente de novo.');
      }
    };
    var cancelar = el('button', 'secundario', 'Cancelar'); cancelar.type = 'button';
    cancelar.onclick = function () { painel = null; editandoId = null; renderizar(); };
    acoes.append(salvar, cancelar);
    form.appendChild(acoes);
    return form;
  }
  function iniciar() {
    var estilo = document.createElement('style');
    estilo.id = 'rc-igreja-css'; estilo.textContent = css;
    document.head.appendChild(estilo);
    renderizar();
    carregar();
    // Presença mudou: se a lista Ovelhas está aberta, reordena
    // online/offline na hora (sem atrapalhar quem está buscando).
    window.addEventListener('rc-presenca-online', function () {
      if (painel !== 'ovelhas' || !selecionadaId) return;
      var ativo = document.activeElement;
      if (ativo && ativo.classList &&
          ativo.classList.contains('ig-busca')) return;
      renderizar();
    });
    document.addEventListener('click', function (ev) {
      var botao = ev.target.closest && ev.target.closest('nav button[data-aba="igreja"]');
      if (!botao) return;
      // Entrar na aba sempre começa só no carrossel; o detalhe
      // anterior não reabre sem tocar numa igreja de novo.
      limparDetalhe();
      renderizar();
      setTimeout(function () { carregar(); }, 60);
    });
  }
  if (document.readyState === 'loading')
    document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();

  window.RC_IGREJA = { carregar: carregar, renderizar: renderizar,
    _teste: { filtrarIgrejas: filtrarIgrejas, ordemCarrossel: ordemCarrossel,
      normalizarIgreja: normalizarIgreja, pastorLocal: pastorLocal,
      ehSistema: ehSistema, podeGerenciar: podeGerenciar,
      ehCriadorConta: ehCriadorConta, ehDonoIgreja: ehDonoIgreja,
      ordenarOvelhas: ordenarOvelhas, TITULOS: TITULOS,
      distanciaKmEntre: distanciaKmEntre, coordsValidas: coordsValidas },
    estado: function () { return { igrejas: igrejas.length, posts: posts.length,
      nuvem: nuvem, selecionadaId: selecionadaId }; } };
})();
