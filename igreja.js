// ===== Aba Igreja ❤️‍🔥 da Rede Cristã (pacote acumulado) =====
// Pedido do David (27/12/2026), esboços aprovados: carrossel de
// igrejas ativas, criar igreja digital, pastor/pastora até 4,
// Feed da igreja, Comunicados em cards e Remover só para os 4.
// Nuvem: tabelas igrejas/igreja_publicacoes (sql-igreja.sql).
// Sem as tabelas ainda, guarda neste aparelho e a Igreja Rede
// Cristã já aparece com exemplos, para testar e se explicar.
// Não toca em progresso, horas nem cronômetros.
(function () {
  'use strict';
  if (window.RC_IGREJA) return;

  var LS = 'rc_igrejas_v1';
  var igrejas = [], posts = [], selecionadaId = 'rede-crista';
  var painel = null; // 'feed' | 'comunicados' | 'formulario' | null
  var editandoId = null, compositorAberto = false;
  var comentariosAbertos = {};
  var nuvem = false, carregou = false, carregando = false;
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
    '.ig-criar{width:100%;min-height:52px;border:0;border-radius:999px;background:var(--primaria);color:var(--sobre-primaria);font-size:16px;font-weight:800;cursor:pointer;font-family:var(--fonte-app);box-shadow:0 6px 16px rgba(0,0,0,.18)}',
    '.ig-detalhe{margin-top:18px;background:var(--cartao);border:1px solid var(--borda);border-radius:22px;overflow:hidden}',
    '.ig-capa{width:100%;aspect-ratio:16/8;object-fit:cover;display:block}',
    '.ig-detalhe-corpo{padding:14px}',
    '.ig-detalhe-corpo h3{margin:0;color:var(--titulo);font-size:21px}',
    '.ig-responsaveis{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:14px 0}',
    '.ig-resp{text-align:center;min-width:0}',
    '.ig-resp-foto{width:52px;height:52px;margin:0 auto;border-radius:50%;border:2px solid var(--destaque);background:var(--fundo-suave);color:var(--titulo);display:flex;align-items:center;justify-content:center;font-weight:800;overflow:hidden}',
    '.ig-resp-foto img{width:100%;height:100%;object-fit:cover}',
    '.ig-resp.vazio .ig-resp-foto{border-style:dashed;color:var(--texto-suave)}',
    '.ig-resp b{display:block;font-size:12px;color:var(--titulo);margin-top:5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '.ig-resp span{display:block;font-size:11px;color:var(--texto-suave);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '.ig-botoes{display:grid;grid-template-columns:1fr 1fr;gap:10px}',
    '.ig-botoes button,.ig-editar{min-height:48px;border-radius:999px;border:1.5px solid var(--primaria);background:transparent;color:var(--primaria);font-size:15px;font-weight:800;cursor:pointer;font-family:var(--fonte-app)}',
    '.ig-botoes button.ativo{background:var(--primaria);color:var(--sobre-primaria)}',
    '.ig-editar{width:100%;margin-bottom:10px}',
    '.ig-gaveta{margin-top:14px;border-top:1px solid var(--borda);padding-top:14px;position:relative}',
    '.ig-balao{width:100%;display:flex;align-items:center;gap:10px;background:var(--fundo-suave);border:1px solid var(--borda);border-radius:999px;padding:8px 14px 8px 8px;color:var(--texto-suave);font-size:14.5px;cursor:pointer;font-family:var(--fonte-app);text-align:left}',
    '.ig-compositor textarea,.ig-form input,.ig-form textarea,.ig-comentario-form input{width:100%;box-sizing:border-box;border:1px solid var(--borda);border-radius:14px;background:var(--fundo-suave);color:var(--texto);padding:11px 12px;font-size:15px;font-family:var(--fonte-app)}',
    '.ig-compositor textarea{min-height:96px;resize:vertical}',
    '.ig-acoes{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}',
    '.ig-acoes button{min-height:42px;border-radius:999px;border:0;padding:8px 16px;background:var(--primaria);color:var(--sobre-primaria);font-weight:800;cursor:pointer;font-family:var(--fonte-app)}',
    '.ig-acoes button.secundario{background:transparent;border:1.5px solid var(--borda);color:var(--titulo)}',
    '.ig-post{background:var(--fundo-suave);border:1px solid var(--borda);border-radius:18px;padding:13px;margin-top:12px}',
    '.ig-post-cab{display:flex;align-items:center;gap:10px}',
    '.ig-post-cab .ig-resp-foto{width:42px;height:42px;margin:0;flex:none}',
    '.ig-post-cab b{color:var(--titulo);display:block;line-height:1.2}',
    '.ig-post-cab span{color:var(--texto-suave);font-size:12px}',
    '.ig-post p{white-space:pre-wrap;line-height:1.5;color:var(--texto)}',
    '.ig-post-foto{width:100%;border-radius:14px;display:block;margin-top:8px}',
    '.ig-post-acoes{display:flex;gap:7px;flex-wrap:wrap;margin-top:11px}',
    '.ig-post-acoes button{min-height:36px;border-radius:999px;border:1px solid var(--borda);background:var(--cartao);color:var(--primaria);padding:6px 12px;font-size:13px;font-weight:700;cursor:pointer;font-family:var(--fonte-app)}',
    '.ig-post-acoes button.ativo{background:var(--primaria);color:var(--sobre-primaria);border-color:transparent}',
    '.ig-post-acoes button.remover{color:#b3261e}',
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
    '.ig-adicionar{flex:0 0 92px;scroll-snap-align:start;border:2px dashed var(--primaria);border-radius:18px;background:transparent;color:var(--primaria);cursor:pointer;font-family:var(--fonte-app);font-weight:800}',
    '.ig-adicionar i{display:flex;align-items:center;justify-content:center;width:52px;height:52px;margin:18px auto 8px;border-radius:50%;border:2px solid var(--primaria);font-style:normal;font-size:30px;line-height:1}',
    '.ig-form label{display:block;color:var(--titulo);font-weight:700;font-size:13.5px;margin:13px 0 6px}',
    '.ig-form .ig-dupla{display:grid;grid-template-columns:1fr 1fr;gap:8px}',
    '.ig-previa{width:100%;aspect-ratio:16/8;object-fit:cover;border-radius:14px;display:block}',
    '.ig-vazio{color:var(--texto-suave);text-align:center;padding:20px 10px}',
    '@media (max-width:420px){.ig-responsaveis{grid-template-columns:repeat(4,minmax(0,1fr))}.ig-resp-foto{width:46px;height:46px}}'
  ].join('');

  function el(tag, classe, texto) {
    var e = document.createElement(tag);
    if (classe) e.className = classe;
    if (texto != null) e.textContent = texto;
    return e;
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
  function seed() {
    var criador = { id: '', nome: 'David Olliveira', usuario: 'odavidolliveira', foto: '' };
    return {
      igrejas: [{
        id: 'rede-crista', nome: 'Igreja Rede Cristã', capa: capaPadrao(),
        criador_id: '', criador_usuario: 'odavidolliveira',
        responsaveis: [criador, null, null, null], exemplo: true
      }],
      posts: [
        { id: 'ig-seed-feed', igreja_id: 'rede-crista', tipo: 'feed',
          autor_id: '', autor_nome: 'David Olliveira', autor_usuario: 'odavidolliveira',
          texto: '“Eis quão bom e quão suave é que os irmãos vivam em união!”\n— Salmos 133:1\n\nBem-vindo à Igreja Rede Cristã. Aqui a gente compartilha a Palavra e caminha junto. ❤️‍🔥',
          foto: capaPadrao(), amens: [], comentarios: [], criado_em: new Date().toISOString() },
        { id: 'ig-seed-c1', igreja_id: 'rede-crista', tipo: 'comunicado',
          autor_id: '', autor_nome: 'David Olliveira', autor_usuario: 'odavidolliveira',
          titulo: 'Culto hoje 19:00', texto: 'Venha adorar com a gente. Traga sua Bíblia e um amigo!',
          foto: capaPadrao(), amens: [], comentarios: [], criado_em: new Date().toISOString() },
        { id: 'ig-seed-c2', igreja_id: 'rede-crista', tipo: 'comunicado',
          autor_id: '', autor_nome: 'David Olliveira', autor_usuario: 'odavidolliveira',
          titulo: 'Escola Bíblica', texto: 'Domingo às 8h30. Um tempo para aprender a Palavra juntos.',
          foto: '', amens: [], comentarios: [], criado_em: new Date().toISOString() },
        { id: 'ig-seed-c3', igreja_id: 'rede-crista', tipo: 'comunicado',
          autor_id: '', autor_nome: 'David Olliveira', autor_usuario: 'odavidolliveira',
          titulo: 'Pedido de oração', texto: 'Deixe seu pedido no Feed da igreja. Vamos orar por você.',
          foto: '', amens: [], comentarios: [], criado_em: new Date().toISOString() }
      ]
    };
  }
  function lerLocal() {
    try {
      var d = JSON.parse(localStorage.getItem(LS) || 'null');
      if (d && d.igrejas && d.igrejas.length) return d;
    } catch (e) {}
    return seed();
  }
  function gravarLocal() {
    // Cópia neste aparelho também com nuvem: a Igreja Rede
    // Cristã de exemplo e o que for local não somem ao atualizar.
    try { localStorage.setItem(LS, JSON.stringify({ igrejas: igrejas, posts: posts })); }
    catch (e) { alert('Não consegui guardar neste aparelho. A foto pode estar grande demais.'); }
  }
  function normalizarIgreja(i) {
    var resp = Array.isArray(i.responsaveis) ? i.responsaveis.slice(0, 4) : [];
    while (resp.length < 4) resp.push(null);
    if (!resp[0]) resp[0] = { id: i.criador_id || '', nome: i.criador_nome || 'Criador',
      usuario: i.criador_usuario || '', foto: '' };
    return { id: i.id, nome: i.nome || 'Igreja', capa: i.capa || capaPadrao(),
      criador_id: i.criador_id || '', criador_usuario: i.criador_usuario || '',
      responsaveis: resp, exemplo: !!i.exemplo };
  }
  function normalizarPost(p) {
    return { id: p.id, igreja_id: p.igreja_id, tipo: p.tipo || 'feed',
      autor_id: p.autor_id || '', autor_nome: p.autor_nome || 'Conta removida',
      autor_usuario: p.autor_usuario || '', autor_foto: p.autor_foto || '',
      titulo: p.titulo || '', texto: p.texto || '', foto: p.foto || '',
      amens: Array.isArray(p.amens) ? p.amens : [],
      comentarios: Array.isArray(p.comentarios) ? p.comentarios : [],
      criado_em: p.criado_em || new Date().toISOString() };
  }
  function selecionada() {
    return igrejas.find(function (i) { return i.id === selecionadaId; }) || igrejas[0] || null;
  }
  function mesmoUsuario(a, b) {
    return !!a && !!b && String(a).replace(/^@/, '').toLowerCase() ===
      String(b).replace(/^@/, '').toLowerCase();
  }
  function ehResponsavel(igreja) {
    var c = conta(); if (!c || !igreja) return false;
    return igreja.responsaveis.some(function (r) {
      return r && ((r.id && c.id && r.id === c.id) || mesmoUsuario(r.usuario, c.usuario));
    });
  }
  function ehCriadorIgreja(igreja) {
    var c = conta(); if (!c || !igreja) return false;
    return !!((igreja.criador_id && c.id && igreja.criador_id === c.id) ||
      mesmoUsuario(igreja.criador_usuario, c.usuario));
  }
  function exigirConta(acao) {
    if (conta()) return true;
    alert('Entre na sua conta (aba Perfil) para ' + acao + '.');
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
    if (!igrejas.find(function (i) { return i.id === selecionadaId; }))
      selecionadaId = igrejas[0] ? igrejas[0].id : 'rede-crista';
    carregou = true; carregando = false;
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
      responsaveis: igreja.responsaveis };
    if (igreja.id && igreja.id !== 'rede-crista' && !String(igreja.id).startsWith('local-')) {
      var ru = await sb.from('igrejas').update(dados).eq('id', igreja.id).select('*').single();
      if (ru.error) throw ru.error;
      return normalizarIgreja(ru.data);
    }
    var ri = await sb.from('igrejas').insert(dados).select('*').single();
    if (ri.error) throw ri.error;
    return normalizarIgreja(ri.data);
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
  function avatarEl(nome, foto) {
    var d = el('div', 'ig-resp-foto');
    if (foto) { var img = el('img'); img.src = foto; img.alt = ''; d.appendChild(img); }
    else d.textContent = iniciais(nome);
    return d;
  }
  function renderizar() {
    var caixa = document.getElementById('igreja-conteudo');
    if (!caixa) return;
    caixa.innerHTML = '';
    var topo = el('div', 'ig-topo');
    topo.append(el('span', 'ig-topo-icone', '❤️‍🔥'), el('h2', '', 'Igreja'));
    caixa.appendChild(topo);
    caixa.appendChild(el('p', 'ig-slogan',
      'Sua igreja na Rede Cristã: feed, comunicados e a galera da sua fé.'));
    if (!carregou) { caixa.appendChild(el('p', 'ig-vazio', 'Carregando igrejas…')); return; }

    var carCaixa = el('div', 'ig-carrossel-caixa');
    var car = el('div', 'ig-carrossel');
    igrejas.forEach(function (igreja) {
      var card = el('button', 'ig-card' + (igreja.id === selecionadaId ? ' selecionada' : ''));
      card.type = 'button';
      var img = el('img'); img.src = igreja.capa || capaPadrao();
      img.alt = 'Capa de ' + igreja.nome; img.loading = 'lazy';
      var texto = el('div', 'ig-card-texto');
      texto.append(el('b', '', igreja.nome),
        el('span', '', igreja.responsaveis[0]
          ? 'Pastor(a): ' + igreja.responsaveis[0].nome : 'Igreja ativa'));
      card.append(img, texto);
      card.onclick = function () {
        selecionadaId = igreja.id; painel = null; compositorAberto = false;
        renderizar();
        var det = document.getElementById('ig-detalhe');
        if (det) det.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
      car.appendChild(card);
    });
    var esq = el('button', 'ig-seta esq', '‹'); esq.type = 'button';
    esq.setAttribute('aria-label', 'Igreja anterior');
    esq.onclick = function () { car.scrollBy({ left: -250, behavior: 'smooth' }); };
    var dir = el('button', 'ig-seta dir', '›'); dir.type = 'button';
    dir.setAttribute('aria-label', 'Próxima igreja');
    dir.onclick = function () { car.scrollBy({ left: 250, behavior: 'smooth' }); };
    carCaixa.append(car, esq, dir);
    caixa.appendChild(carCaixa);

    var criar = el('button', 'ig-criar', '+ Criar igreja digital');
    criar.type = 'button';
    criar.onclick = function () {
      if (!exigirConta('criar sua igreja')) return;
      editandoId = null; capaPendente = ''; painel = 'formulario'; renderizar();
    };
    caixa.appendChild(criar);

    var igreja = selecionada();
    if (!igreja) return;
    var det = el('div', 'ig-detalhe'); det.id = 'ig-detalhe';
    var capa = el('img', 'ig-capa'); capa.src = igreja.capa || capaPadrao();
    capa.alt = 'Capa de ' + igreja.nome;
    det.appendChild(capa);
    var corpo = el('div', 'ig-detalhe-corpo');
    corpo.appendChild(el('h3', '', igreja.nome));
    var resp = el('div', 'ig-responsaveis');
    igreja.responsaveis.forEach(function (r, idx) {
      var slot = el('div', 'ig-resp' + (r ? '' : ' vazio'));
      slot.appendChild(avatarEl(r ? r.nome : '?', r ? r.foto : ''));
      slot.append(el('b', '', r ? r.nome : 'Vazio'),
        el('span', '', r && r.usuario ? '@' + r.usuario : (idx === 0 ? 'Criador' : 'Pastor(a)')));
      resp.appendChild(slot);
    });
    corpo.appendChild(resp);
    if (ehResponsavel(igreja)) {
      var editar = el('button', 'ig-editar', 'Editar igreja');
      editar.type = 'button';
      editar.onclick = function () {
        editandoId = igreja.id; capaPendente = igreja.capa;
        painel = 'formulario'; renderizar();
      };
      corpo.appendChild(editar);
    }
    var botoes = el('div', 'ig-botoes');
    [['feed', 'Feed'], ['comunicados', 'Comunicados']].forEach(function (par) {
      var b = el('button', painel === par[0] ? 'ativo' : '', par[1]);
      b.type = 'button';
      b.setAttribute('aria-expanded', painel === par[0] ? 'true' : 'false');
      b.onclick = function () {
        painel = painel === par[0] ? null : par[0];
        compositorAberto = false; renderizar();
      };
      botoes.appendChild(b);
    });
    corpo.appendChild(botoes);
    if (painel === 'feed') corpo.appendChild(gavetaFeed(igreja));
    if (painel === 'comunicados') corpo.appendChild(gavetaComunicados(igreja));
    if (painel === 'formulario') corpo.appendChild(formularioIgreja());
    det.appendChild(corpo);
    caixa.appendChild(det);
  }
  function botaoRecolher() {
    var b = el('button', 'ig-recolher', '↑'); b.type = 'button';
    b.title = 'Recolher'; b.setAttribute('aria-label', 'Recolher');
    b.onclick = function () { painel = null; compositorAberto = false; renderizar(); };
    return b;
  }
  function gavetaFeed(igreja) {
    var gaveta = el('div', 'ig-gaveta');
    var c = conta();
    if (!compositorAberto) {
      var balao = el('button', 'ig-balao'); balao.type = 'button';
      balao.append(avatarEl(c ? c.nome : '?', c ? c.foto : ''),
        el('span', '', 'O que você está pensando?'));
      balao.onclick = function () {
        if (!exigirConta('publicar no feed da igreja')) return;
        compositorAberto = true; fotoPostPendente = ''; renderizar();
        var t = document.getElementById('ig-post-texto'); if (t) t.focus();
      };
      gaveta.appendChild(balao);
    } else {
      var comp = el('div', 'ig-compositor');
      var area = el('textarea'); area.id = 'ig-post-texto';
      area.placeholder = 'O que você está pensando?';
      area.maxLength = 2000;
      var arquivo = el('input'); arquivo.type = 'file'; arquivo.accept = 'image/*';
      arquivo.style.display = 'none';
      var previa = el('img', 'ig-post-foto'); previa.style.display = 'none';
      arquivo.onchange = async function () {
        if (!arquivo.files[0]) return;
        try {
          fotoPostPendente = await fotoReduzida(arquivo.files[0], 900, 675);
          previa.src = fotoPostPendente; previa.style.display = 'block';
        } catch (e) { alert('Não consegui usar essa imagem.'); }
      };
      var acoes = el('div', 'ig-acoes');
      var foto = el('button', 'secundario', 'Foto'); foto.type = 'button';
      foto.onclick = function () { arquivo.click(); };
      var publicar = el('button', '', 'Publicar'); publicar.type = 'button';
      publicar.onclick = async function () {
        var texto = area.value.trim();
        if (!texto && !fotoPostPendente) return alert('Escreva alguma coisa ou escolha uma foto.');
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
        } catch (e) { alert('Não consegui publicar agora. Tente de novo.'); }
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
      'Ainda não tem publicação aqui. Seja o primeiro a compartilhar a Palavra.'));
    lista.forEach(function (post) { gaveta.appendChild(cartaoPost(igreja, post)); });
    gaveta.appendChild(botaoRecolher());
    return gaveta;
  }
  function cartaoPost(igreja, post) {
    var card = el('article', 'ig-post');
    var cab = el('div', 'ig-post-cab');
    cab.appendChild(avatarEl(post.autor_nome, post.autor_foto));
    var quem = el('div');
    quem.append(el('b', '', post.autor_nome),
      el('span', '', (post.autor_usuario ? '@' + post.autor_usuario + ' · ' : '') +
        new Date(post.criado_em).toLocaleString('pt-BR',
          { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })));
    cab.appendChild(quem); card.appendChild(cab);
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
    if (ehResponsavel(igreja)) {
      var remover = el('button', 'remover', 'Remover'); remover.type = 'button';
      remover.onclick = async function () {
        if (!confirm('Remover esta publicação da igreja?')) return;
        try {
          if (nuvem && !String(post.id).startsWith('local-') &&
              !String(post.id).startsWith('ig-seed'))
            await sb.from('igreja_publicacoes').delete().eq('id', post.id);
          posts = posts.filter(function (p) { return p.id !== post.id; });
          gravarLocal(); renderizar();
        } catch (e) { alert('Não consegui remover agora.'); }
      };
      acoes.appendChild(remover);
    }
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
    } catch (e) { alert('Não consegui salvar agora.'); }
  }
  function gavetaComunicados(igreja) {
    var gaveta = el('div', 'ig-gaveta');
    var fileira = el('div', 'ig-comunicados');
    if (ehCriadorIgreja(igreja)) {
      var add = el('button', 'ig-adicionar'); add.type = 'button';
      add.append(el('i', '', '+'), el('span', '', 'Adicionar'));
      add.onclick = function () {
        var form = document.getElementById('ig-comunicado-form');
        if (form) { form.style.display = form.style.display === 'none' ? 'block' : 'none'; }
      };
      fileira.appendChild(add);
    }
    posts.filter(function (p) {
      return p.igreja_id === igreja.id && p.tipo === 'comunicado';
    }).forEach(function (post) {
      var card = el('article', 'ig-comunicado');
      if (post.foto) {
        var img = el('img'); img.src = post.foto; img.alt = post.titulo || 'Comunicado';
        img.loading = 'lazy'; card.appendChild(img);
      }
      var corpo = el('div');
      corpo.append(el('b', '', post.titulo || 'Comunicado'), el('p', '', post.texto));
      if (ehResponsavel(igreja)) {
        var remover = el('button', '', 'Remover'); remover.type = 'button';
        remover.style.cssText = 'border:0;background:none;color:#b3261e;font-weight:800;cursor:pointer;padding:4px 0';
        remover.onclick = async function () {
          if (!confirm('Remover este comunicado?')) return;
          try {
            if (nuvem && !String(post.id).startsWith('local-') &&
                !String(post.id).startsWith('ig-seed'))
              await sb.from('igreja_publicacoes').delete().eq('id', post.id);
            posts = posts.filter(function (p) { return p.id !== post.id; });
            gravarLocal(); renderizar();
          } catch (e) { alert('Não consegui remover agora.'); }
        };
        corpo.appendChild(remover);
      }
      card.appendChild(corpo); fileira.appendChild(card);
    });
    gaveta.appendChild(fileira);
    if (ehCriadorIgreja(igreja)) {
      var form = el('div', 'ig-form'); form.id = 'ig-comunicado-form';
      form.style.display = 'none';
      form.appendChild(el('label', '', 'Novo comunicado'));
      var titulo = el('input'); titulo.placeholder = 'Ex.: Culto hoje 19:00'; titulo.maxLength = 80;
      var texto = el('textarea'); texto.placeholder = 'Texto do comunicado'; texto.maxLength = 1000;
      var arquivo = el('input'); arquivo.type = 'file'; arquivo.accept = 'image/*';
      arquivo.style.display = 'none';
      var previa = el('img', 'ig-previa'); previa.style.display = 'none';
      arquivo.onchange = async function () {
        if (!arquivo.files[0]) return;
        try {
          fotoComunicadoPendente = await fotoReduzida(arquivo.files[0], 900, 560);
          previa.src = fotoComunicadoPendente; previa.style.display = 'block';
        } catch (e) { alert('Não consegui usar essa imagem.'); }
      };
      var acoes = el('div', 'ig-acoes');
      var foto = el('button', 'secundario', 'Imagem'); foto.type = 'button';
      foto.onclick = function () { arquivo.click(); };
      var publicar = el('button', '', 'Publicar comunicado'); publicar.type = 'button';
      publicar.onclick = async function () {
        if (!titulo.value.trim()) return alert('Escreva o título do comunicado.');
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
        } catch (e) { alert('Não consegui publicar o comunicado agora.'); }
      };
      acoes.append(foto, publicar);
      form.append(titulo, texto, previa, arquivo, acoes);
      gaveta.appendChild(form);
    } else {
      gaveta.appendChild(el('p', 'ig-vazio',
        'Só o criador da igreja posta nos Comunicados.'));
    }
    gaveta.appendChild(botaoRecolher());
    return gaveta;
  }
  function formularioIgreja() {
    var editando = editandoId
      ? igrejas.find(function (i) { return i.id === editandoId; }) : null;
    var form = el('div', 'ig-gaveta ig-form');
    form.appendChild(el('h3', '', editando ? 'Editar igreja' : 'Criar igreja digital'));
    form.appendChild(el('label', '', 'Nome da igreja'));
    var nome = el('input'); nome.value = editando ? editando.nome : '';
    nome.placeholder = 'Ex.: Igreja Adventista do Jardim'; nome.maxLength = 80;
    form.appendChild(nome);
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
      } catch (e) { alert('Não consegui usar essa imagem.'); }
    };
    var escolher = el('button', 'secundario', 'Escolher imagem'); escolher.type = 'button';
    escolher.style.cssText = 'min-height:42px;border-radius:999px;border:1.5px solid var(--borda);background:transparent;color:var(--titulo);font-weight:800;padding:8px 16px;cursor:pointer;margin-top:8px';
    escolher.onclick = function () { arquivo.click(); };
    form.append(previa, arquivo, escolher);
    form.appendChild(el('label', '', 'Pastor e pastora (até 4)'));
    var c = conta();
    var primeiro = editando && editando.responsaveis[0]
      ? editando.responsaveis[0]
      : { nome: c ? c.nome : '', usuario: c ? c.usuario : '' };
    form.appendChild(el('p', 'ig-vazio',
      '1. ' + primeiro.nome + (primeiro.usuario ? ' (@' + primeiro.usuario + ')' : '') + ' — criador'));
    var campos = [];
    for (var idx = 1; idx < 4; idx++) {
      var atual = editando ? editando.responsaveis[idx] : null;
      var dupla = el('div', 'ig-dupla');
      var campoNome = el('input'); campoNome.placeholder = (idx + 1) + '. Nome';
      campoNome.value = atual ? atual.nome : ''; campoNome.maxLength = 60;
      var campoUsuario = el('input'); campoUsuario.placeholder = '@usuario';
      campoUsuario.value = atual && atual.usuario ? '@' + atual.usuario : '';
      campoUsuario.maxLength = 40;
      dupla.append(campoNome, campoUsuario);
      form.appendChild(dupla);
      campos.push([campoNome, campoUsuario]);
    }
    var acoes = el('div', 'ig-acoes');
    var salvar = el('button', '', editando ? 'Salvar igreja' : 'Criar igreja');
    salvar.type = 'button';
    salvar.onclick = async function () {
      if (!nome.value.trim()) return alert('Escreva o nome da igreja.');
      var responsaveis = [editando && editando.responsaveis[0]
        ? editando.responsaveis[0]
        : { id: c.id, nome: c.nome, usuario: c.usuario, foto: c.foto || '' }];
      for (var i = 0; i < campos.length; i++) {
        var n = campos[i][0].value.trim();
        var u = campos[i][1].value.trim().replace(/^@/, '');
        if (!n && !u) { responsaveis.push(null); continue; }
        var perfil = u ? await buscarPerfil(u) : null;
        responsaveis.push(perfil
          ? { id: perfil.id, nome: perfil.nome || n || u, usuario: perfil.usuario, foto: perfil.foto || '' }
          : { id: '', nome: n || u, usuario: u, foto: '' });
      }
      var igreja = normalizarIgreja({
        id: editando ? editando.id : 'local-' + Date.now(),
        nome: nome.value.trim(), capa: capaPendente || capaPadrao(),
        criador_id: editando ? editando.criador_id : c.id,
        criador_usuario: editando ? editando.criador_usuario : c.usuario,
        responsaveis: responsaveis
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
      } catch (e) {
        alert('Não consegui salvar a igreja agora. Confira a conexão e tente de novo.');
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
    document.addEventListener('click', function (ev) {
      var botao = ev.target.closest && ev.target.closest('nav button[data-aba="igreja"]');
      if (botao) setTimeout(function () { carregar(); }, 60);
    });
  }
  if (document.readyState === 'loading')
    document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();

  window.RC_IGREJA = { carregar: carregar, renderizar: renderizar,
    estado: function () { return { igrejas: igrejas.length, posts: posts.length,
      nuvem: nuvem, selecionadaId: selecionadaId }; } };
})();
