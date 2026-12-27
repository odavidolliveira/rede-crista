// ===== Selos de pastor/ovelha + cruz da igreja (pacote v81) =====
// Base v1.80 + pedidos do David (27/12/2026), itens 5 e 8:
// 5. A Igreja Rede Cristã é do sistema: ela NÃO dá selo de
//    pastor pra ninguém (o perfil de criador continua igual).
//    O egg da cruz nela continua funcionando.
// 8. Ovelha de UMA igreja só, aprovação instantânea; clicar
//    de novo (ou Sair) deixa de ser ovelha; botão Ovelhas lista
//    quem são. Os botões ficam em igreja.js; aqui fica a regra,
//    o registro por conta e a sincronização com a nuvem.
// Selo de pastor: ser um dos 4 pastores de uma igreja (não só
// quem criou). Sem o SQL, selos/ovelhas ficam neste aparelho,
// guardados POR CONTA. Com igreja_membros (sql-igreja-v81.sql),
// sincronizam e o selo/lista dos outros aparece também.
// Acumulado depois (27/12/2026, sem publicar): até 3 selos
// lado a lado no perfil/post/comentário — Criador + Pastor(a)
// + Ovelha, um não esconde o outro; nome de pastor azul e de
// pastora rosa, pelo campo masculino/feminino do editar
// perfil (aplicar-selos-genero-v81.py). O nome do criador
// continua amarelo/dourado como está, mesmo se ele também for
// pastor/ovelha. O gênero fica guardado POR CONTA neste
// aparelho (não mistura contas no mesmo celular); sem coluna
// nova na nuvem, a cor rosa dos outros só aparece neste
// aparelho — ver o comentário do patch do gênero.
// v82 (27/12/2026, sem publicar): a igreja de exemplo NÃO tem
// ovelha — limpeza derruba vínculo/selo de ovelha dela de
// qualquer conta (Gatito ficou ovelha dela no teste, antes de
// fechar a regra) e pastor/moderador consegue sair da igreja
// (sairPastor + Sair habilitado em igreja.js).
// Não toca em progresso, horas nem cronômetros.
(function () {
  'use strict';
  if (window.RC_SELOS) return;

  var LS_SELOS = 'rc_selos_igreja_v1';
  var LS_IGREJAS = 'rc_igrejas_v1';
  var decorando = false, abriuMinha = false, primeiraSyncPastor = true;
  var tentativasNuvem = 0, nuvemOk = false, pastorNuvemEnviado = {};

  var css = [
    // Mesmo formato do selo do criador (.selo-criador), cores do tema.
    '.selo-pastor,.selo-ovelha{display:inline-block;border-radius:20px;padding:2px 9px;font-size:11.5px;font-weight:800;margin:2px 4px 2px 6px;vertical-align:middle;white-space:nowrap}',
    '.selo-pastor{background:linear-gradient(180deg,var(--primaria),var(--primaria-escura));color:var(--sobre-primaria);border:1px solid var(--primaria-escura)}',
    '.selo-pastora{background:linear-gradient(180deg,#f48fb1,#c2185b);color:#fff;border:1px solid #ad1457}',
    '.selo-ovelha{background:var(--fundo-claro);color:var(--primaria-escura);border:1px solid var(--borda)}',
    'body[data-tema="dark"] .selo-ovelha{color:var(--texto)}',
    // Nome de pastor azul, de pastora rosa. O criador NÃO entra
    // aqui: o amarelo/dourado dele (.nome-criador) continua.
    '.nome-pastor{color:#1565c0!important;font-weight:700}',
    '.link-autor.nome-pastor:hover{color:#0d47a1!important}',
    'body[data-tema="dark"] .nome-pastor{color:#64b5f6!important}',
    'body[data-tema="dark"] .link-autor.nome-pastor:hover{color:#90caf9!important}',
    '.nome-pastora{color:#c2185b!important;font-weight:700}',
    '.link-autor.nome-pastora:hover{color:#880e4f!important}',
    'body[data-tema="dark"] .nome-pastora{color:#f48fb1!important}',
    'body[data-tema="dark"] .link-autor.nome-pastora:hover{color:#f8bbd0!important}',
    // Até 3 selos lado a lado no perfil: quebra de linha em vez
    // de esconder um selo atrás do outro no celular estreito.
    '#perfil-selo-criador{flex-wrap:wrap;align-items:center;row-gap:2px}',
    '.perfil-visita-nome .selo-criador,.perfil-visita-nome .selo-moderador{margin:2px 0}',
    '.rc-capa-caixa{position:relative}',
    '.rc-capa-caixa .ig-capa{width:100%}',
    // Ponto da cruz na capa ilustrada da Igreja Rede Cristã
    // (cruz no alto, no meio; o recorte 16/8 mostra o topo dela).
    '.rc-cruz-egg{position:absolute;top:0;left:38%;width:24%;height:42%;background:transparent;border:0;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent}',
    '.rc-cruz-estouro{position:absolute;top:6%;left:50%;transform:translateX(-50%);font-size:44px;pointer-events:none;animation:rc-cruz-pular 1.6s ease forwards;text-shadow:0 4px 14px rgba(0,0,0,.45)}',
    '@keyframes rc-cruz-pular{0%{opacity:0;transform:translateX(-50%) scale(.5)}25%{opacity:1;transform:translateX(-50%) scale(1.25)}55%{transform:translateX(-50%) scale(1)}100%{opacity:0;transform:translateX(-50%) translateY(-26px) scale(1)}}',
    '@media (prefers-reduced-motion:reduce){.rc-cruz-estouro{animation-duration:.01s}}'
  ].join('');

  function normUsuario(u) {
    return String(u || '').trim().replace(/^@/, '').toLowerCase();
  }
  function conta() {
    try { return typeof contaAtual === 'function' ? contaAtual() : null; }
    catch (e) { return null; }
  }
  function lerRegistro() {
    try {
      var d = JSON.parse(localStorage.getItem(LS_SELOS) || 'null');
      if (d && typeof d === 'object') {
        if (!d.contas) d.contas = {};
        if (!Array.isArray(d.nuvem)) d.nuvem = [];
        return d;
      }
    } catch (e) {}
    return { contas: {}, nuvem: [] };
  }
  function gravarRegistro(reg) {
    try { localStorage.setItem(LS_SELOS, JSON.stringify(reg)); } catch (e) {}
  }
  function igrejasLocais() {
    try {
      var d = JSON.parse(localStorage.getItem(LS_IGREJAS) || 'null');
      if (d && Array.isArray(d.igrejas)) return d.igrejas;
    } catch (e) {}
    return [];
  }
  function ehSistemaRef(igrejaId, igrejaNome, criadorUsuario) {
    if (String(igrejaId || '') === 'rede-crista') return true;
    return String(igrejaNome || '').trim().toLowerCase() ===
      'igreja rede cristã' &&
      normUsuario(criadorUsuario) === 'odavidolliveira';
  }
  // Igreja de exemplo (v82): id do sistema ou o nome dela.
  // No teste ela existiu também como cópia em nome do criador
  // (outro id), por isso o nome conta aqui: ninguém é ovelha
  // da igreja de exemplo, de qualquer conta.
  function ehExemploRef(igrejaId, igrejaNome) {
    if (String(igrejaId || '') === 'rede-crista') return true;
    var nome = String(igrejaNome || '').trim().toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    return nome === 'igreja rede crista';
  }
  // Limpeza v82: derruba o vínculo/selo de ovelha da igreja de
  // exemplo de TODAS as contas guardadas neste aparelho e do
  // cache da nuvem. A linha da conta logada também apaga na
  // nuvem; a dos outros some da tela aqui e apaga de vez
  // quando a pessoa entrar (ou pelo SQL de limpeza do pacote).
  function limparOvelhaExemplo() {
    var reg = lerRegistro(), mudou = false, minhaCaiu = false;
    var c = conta();
    Object.keys(reg.contas).forEach(function (chave) {
      var entrada = reg.contas[chave];
      if (entrada.ovelha &&
          ehExemploRef(entrada.ovelha.igrejaId, entrada.ovelha.igrejaNome)) {
        entrada.ovelha = null;
        entrada.ovelhaSaidaEm = new Date().toISOString();
        mudou = true;
        if (c && mesmaPessoa(entrada, c)) minhaCaiu = true;
      }
    });
    var antes = reg.nuvem.length;
    reg.nuvem = reg.nuvem.filter(function (m) {
      return !(m.papel === 'ovelha' &&
        ehExemploRef(m.igreja_id, m.igreja_nome));
    });
    if (reg.nuvem.length !== antes) mudou = true;
    if (mudou) gravarRegistro(reg);
    if (minhaCaiu) apagarOvelhaNuvem();
    return mudou;
  }
  function ehCriadorPessoa(pessoa) {
    var u = typeof pessoa === 'string' ? pessoa : (pessoa && pessoa.usuario);
    return normUsuario(u) === 'odavidolliveira';
  }
  function generoValido(valor) {
    valor = String(valor || '').trim().toLowerCase();
    return (valor === 'masculino' || valor === 'feminino') ? valor : '';
  }
  function mesmaPessoa(registro, pessoa) {
    if (!registro || !pessoa) return false;
    if (registro.id && pessoa.id && String(registro.id) === String(pessoa.id)) return true;
    var a = normUsuario(registro.usuario), b = normUsuario(pessoa.usuario);
    return !!a && a === b;
  }
  // Selos de uma pessoa {id,usuario,nome}: registro deste
  // aparelho + cache da nuvem + pastor derivado das igrejas
  // conhecidas (criador da igreja = pastor dela).
  function selosDe(pessoa) {
    var achado = { pastor: null, ovelha: null, genero: '' };
    if (!pessoa) return achado;
    if (typeof pessoa === 'string') pessoa = { usuario: pessoa };
    // Se um dia o perfil público trouxer o gênero da nuvem,
    // ele vale; hoje quem manda é o registro por conta daqui.
    achado.genero = generoValido(pessoa.genero);
    var reg = lerRegistro();
    var saidaOvelha = '', saidaPastorIgreja = '';
    Object.keys(reg.contas).forEach(function (chave) {
      var c = reg.contas[chave];
      if (mesmaPessoa(c, pessoa)) {
        if (c.pastor && !ehSistemaRef(c.pastor.igrejaId, c.pastor.igrejaNome))
          achado.pastor = c.pastor;
        if (c.ovelha &&
            !ehExemploRef(c.ovelha.igrejaId, c.ovelha.igrejaNome))
          achado.ovelha = c.ovelha;
        if (c.ovelhaSaidaEm) saidaOvelha = c.ovelhaSaidaEm;
        if (c.pastorSaidaIgrejaId)
          saidaPastorIgreja = String(c.pastorSaidaIgrejaId);
        if (generoValido(c.genero)) achado.genero = generoValido(c.genero);
      }
    });
    reg.nuvem.forEach(function (m) {
      if (!mesmaPessoa({ id: m.usuario_id, usuario: m.usuario }, pessoa)) return;
      // Coluna genero em igreja_membros, se um dia existir.
      if (generoValido(m.genero)) achado.genero = generoValido(m.genero);
      if (m.papel === 'pastor' && !achado.pastor &&
          String(m.igreja_id) !== saidaPastorIgreja &&
          !ehSistemaRef(m.igreja_id, m.igreja_nome, m.usuario)) {
        achado.pastor = { igrejaId: m.igreja_id, igrejaNome: m.igreja_nome };
      }
      // Saiu neste aparelho e a nuvem ainda não apagou: não volta.
      if (m.papel === 'ovelha' && !achado.ovelha &&
          !ehExemploRef(m.igreja_id, m.igreja_nome) &&
          !(saidaOvelha && m.criado_em && saidaOvelha > m.criado_em)) {
        achado.ovelha = { igrejaId: m.igreja_id, igrejaNome: m.igreja_nome };
      }
    });
    igrejasLocais().forEach(function (igreja) {
      if (ehSistemaRef(igreja.id, igreja.nome, igreja.criador_usuario)) return;
      var pastores = (igreja.responsaveis || []).filter(Boolean);
      if (!pastores.length && (igreja.criador_id || igreja.criador_usuario))
        pastores = [{ id: igreja.criador_id, usuario: igreja.criador_usuario }];
      if (String(igreja.id) !== saidaPastorIgreja &&
          pastores.some(function (r) { return mesmaPessoa(r, pessoa); }))
        achado.pastor = { igrejaId: igreja.id, igrejaNome: igreja.nome };
      pastores.forEach(function (r) {
        if (mesmaPessoa(r, pessoa) && generoValido(r.genero))
          achado.genero = generoValido(r.genero);
      });
    });
    // Comentário da igreja só mostra o nome: só usa se houver
    // uma única pessoa conhecida com esse nome e com selo.
    if (!achado.pastor && !achado.ovelha && pessoa.nome && !pessoa.usuario && !pessoa.id) {
      var candidatos = [];
      Object.keys(reg.contas).forEach(function (chave) {
        var c = reg.contas[chave];
        if (c.nome === pessoa.nome && (c.pastor || c.ovelha)) candidatos.push(c);
      });
      reg.nuvem.forEach(function (m) {
        if (m.nome === pessoa.nome &&
            !candidatos.some(function (c) { return mesmaPessoa(c, m); })) {
          var entrada = { pastor: null, ovelha: null,
            genero: generoValido(m.genero) };
          entrada[m.papel] = { igrejaId: m.igreja_id, igrejaNome: m.igreja_nome };
          candidatos.push(entrada);
        }
      });
      if (candidatos.length === 1) {
        var pastor = candidatos[0].pastor;
        achado.pastor = pastor &&
          !ehSistemaRef(pastor.igrejaId, pastor.igrejaNome) ? pastor : null;
        var ov = candidatos[0].ovelha;
        achado.ovelha = ov &&
          !ehExemploRef(ov.igrejaId, ov.igrejaNome) ? ov : null;
        if (generoValido(candidatos[0].genero))
          achado.genero = generoValido(candidatos[0].genero);
      }
    }
    return achado;
  }
  function temSelo(pessoa) {
    var s = selosDe(pessoa);
    return !!(s.pastor || s.ovelha);
  }
  function generoDe(pessoa) {
    if (!pessoa) return '';
    return selosDe(pessoa).genero || '';
  }
  // Cor do nome: pastor azul, pastora rosa. Criador continua
  // amarelo/dourado e moderador continua vermelho — essas
  // cores já vêm do index e não são sobrescritas aqui. Sem
  // gênero preenchido, vale Pastor/azul (como já era).
  function colorirNome(el, pessoa) {
    if (!el || !pessoa) return el;
    if (typeof pessoa === 'string') pessoa = { usuario: pessoa };
    el.classList.remove('nome-pastor', 'nome-pastora');
    if (ehCriadorPessoa(pessoa) ||
        el.classList.contains('nome-criador') ||
        el.classList.contains('nome-moderador')) return el;
    var s = selosDe(pessoa);
    if (s.pastor) {
      el.classList.add(s.genero === 'feminino'
        ? 'nome-pastora' : 'nome-pastor');
    }
    return el;
  }
  function criarSelo(tipo, igrejaNome, genero) {
    var selo = document.createElement('span');
    if (tipo === 'criador') {
      // Mesmo selo que o index põe no perfil; aqui ele entra
      // também no post/comentário, sem duplicar onde já existe.
      selo.className = 'rc-selo-igreja selo-criador';
      selo.textContent = '👑 Criador';
      selo.title = 'Criador da Rede Cristã';
      return selo;
    }
    var pastora = tipo === 'pastor' && genero === 'feminino';
    selo.className = 'rc-selo-igreja selo-' + tipo +
      (pastora ? ' selo-pastora' : '');
    selo.textContent = tipo === 'pastor'
      ? (pastora ? '⛪ Pastora' : '⛪ Pastor') : '🐑 Ovelha';
    selo.title = (tipo === 'pastor'
      ? (pastora ? 'Pastora' : 'Pastor') : 'Ovelha') +
      (igrejaNome ? ' · ' + igrejaNome : '');
    return selo;
  }
  // Onde está o nome de verdade: no perfil visitado, `apos` é
  // o selo que o index já pôs (o nome é o h3); no próprio
  // perfil o contêiner é só a linha dos selos e o nome fica
  // fora dela, em #perfil-nome.
  function elementoNome(container, apos) {
    if (apos && !apos.classList.contains('selo-criador') &&
        !apos.classList.contains('selo-moderador') &&
        !apos.classList.contains('rc-selo-igreja')) return apos;
    if (container.id === 'perfil-selo-criador')
      return document.getElementById('perfil-nome');
    return container.querySelector('h3, .link-autor, b');
  }
  // Coloca até 3 selos lado a lado junto ao nome, nesta ordem:
  // Criador, Pastor(a), Ovelha — um não esconde o outro. Se o
  // index já pôs Criador/Moderador no contêiner (perfil), esse
  // conta como um dos 3 e não duplica. `apos` é o elemento do
  // nome (ou do selo já posto); sem ele, entra no fim do
  // contêiner (próprio perfil). Repetir com o mesmo resultado
  // não mexe no DOM (evita laço do observer).
  function anexar(container, pessoa, apos) {
    if (!container || !pessoa) return;
    if (typeof pessoa === 'string') pessoa = { usuario: pessoa };
    container.dataset.rcSelos = '1';
    container.dataset.rcSelosId = pessoa.id || '';
    container.dataset.rcSelosUsuario = pessoa.usuario || '';
    container.dataset.rcSelosNome = pessoa.nome || '';
    container.dataset.rcSelosGenero = generoValido(pessoa.genero);
    if (apos) apos.dataset.rcSelosApos = '1';
    var s = selosDe(pessoa);
    var criador = ehCriadorPessoa(pessoa);
    colorirNome(elementoNome(container, apos), pessoa);
    var assinatura = (criador ? 'C' : '') + '|' +
      (s.pastor ? 'P:' + (s.pastor.igrejaNome || '') + ':' + s.genero : '') +
      '|' + (s.ovelha ? 'O:' + (s.ovelha.igrejaNome || '') : '');
    if (container.dataset.rcSelosAssinatura === assinatura &&
        container.querySelector('.rc-selo-igreja, [data-rc-selos-vazio]') &&
        (!criador || container.querySelector('.selo-criador'))) return;
    container.dataset.rcSelosAssinatura = assinatura;
    Array.prototype.forEach.call(
      container.querySelectorAll('.rc-selo-igreja, [data-rc-selos-vazio]'),
      function (el) { el.remove(); });
    // Selo que o index já pôs (Criador/Moderador) fica e conta.
    var jaTem = container.querySelectorAll(
      '.selo-criador, .selo-moderador').length;
    var lista = [];
    if (criador && !container.querySelector('.selo-criador'))
      lista.push(['criador', null]);
    if (s.pastor) lista.push(['pastor', s.pastor]);
    if (s.ovelha) lista.push(['ovelha', s.ovelha]);
    lista = lista.slice(0, Math.max(0, 3 - jaTem));
    var referencia = apos || null;
    lista.forEach(function (par) {
      var selo = criarSelo(par[0],
        par[1] ? par[1].igrejaNome : '', s.genero);
      if (referencia && referencia.parentNode === container) {
        container.insertBefore(selo, referencia.nextSibling);
        referencia = selo;
      } else container.appendChild(selo);
    });
    if (!lista.length && !jaTem) {
      var vazio = document.createElement('span');
      vazio.dataset.rcSelosVazio = '1';
      vazio.style.display = 'none';
      container.appendChild(vazio);
    }
  }
  function avisoSelo(texto) {
    var el = document.createElement('div');
    el.className = 'egg-aviso';
    el.textContent = texto;
    document.body.appendChild(el);
    requestAnimationFrame(function () { el.classList.add('mostra'); });
    setTimeout(function () {
      el.classList.remove('mostra');
      setTimeout(function () { el.remove(); }, 400);
    }, 3400);
  }
  function nuvem() {
    try {
      return (typeof MODO_NUVEM !== 'undefined' && MODO_NUVEM &&
        typeof sb !== 'undefined' && sb) ? sb : null;
    } catch (e) { return null; }
  }
  function enviarNuvem(tipo, igreja) {
    var banco = nuvem(), c = conta();
    if (!banco || !c || !c.id) return;
    try {
      banco.from('igreja_membros').upsert({
        igreja_id: String(igreja.id), igreja_nome: igreja.nome || '',
        usuario_id: c.id, usuario: c.usuario || '', nome: c.nome || '',
        papel: tipo
      }, { onConflict: 'usuario_id,papel' }).then(function () {}, function () {});
    } catch (e) {}
  }
  // Gênero na nuvem, se um dia existir coluna: tenta gravar em
  // perfis.genero e igreja_membros.genero, cada um separado —
  // sem a coluna o banco recusa só essa gravação e nada quebra
  // (o que vale hoje é o registro por conta neste aparelho).
  function tentarGeneroNuvem(valor) {
    var banco = nuvem(), c = conta();
    if (!banco || !c || !c.id) return;
    try {
      banco.from('perfis').update({ genero: valor }).eq('id', c.id)
        .then(function () {}, function () {});
    } catch (e) {}
    try {
      banco.from('igreja_membros').update({ genero: valor })
        .eq('usuario_id', c.id).then(function () {}, function () {});
    } catch (e) {}
  }
  // Campo masculino/feminino do editar perfil: guarda SÓ na
  // conta logada (chave id/@ dela), sem tocar nas outras
  // contas do mesmo aparelho nem nos selos que ela já tem.
  function definirGenero(valor) {
    var c = conta();
    if (!c) return false;
    valor = generoValido(valor);
    var reg = lerRegistro();
    var chave = c.id ? 'id:' + c.id : '@' + normUsuario(c.usuario);
    var entrada = reg.contas[chave] ||
      { id: c.id || '', usuario: c.usuario || '', nome: c.nome || '',
        pastor: null, ovelha: null };
    entrada.id = c.id || entrada.id;
    entrada.usuario = c.usuario || entrada.usuario;
    entrada.nome = c.nome || entrada.nome;
    entrada.foto = c.foto || entrada.foto || '';
    entrada.genero = valor;
    reg.contas[chave] = entrada;
    gravarRegistro(reg);
    try { c.genero = valor; } catch (e) {}
    tentarGeneroNuvem(valor);
    atualizarTudo();
    return true;
  }
  // Se o perfil da nuvem um dia trouxer genero (select * do
  // próprio perfil), ele entra no registro da conta logada.
  function sincronizarGeneroConta() {
    var c = conta();
    if (!c || !generoValido(c.genero)) return;
    if (generoDe(c) === generoValido(c.genero)) return;
    var reg = lerRegistro();
    var chave = c.id ? 'id:' + c.id : '@' + normUsuario(c.usuario);
    var entrada = reg.contas[chave] ||
      { id: c.id || '', usuario: c.usuario || '', nome: c.nome || '',
        pastor: null, ovelha: null };
    entrada.genero = generoValido(c.genero);
    reg.contas[chave] = entrada;
    gravarRegistro(reg);
  }
  // Deixa o campo do editar perfil mostrando o gênero da
  // conta logada (trocar de conta não mostra o da anterior).
  function sincronizarCampoGenero() {
    var campo = document.getElementById('ed-genero');
    var c = conta();
    if (!campo || !c || document.activeElement === campo) return;
    campo.value = generoDe(c);
  }
  function carregarNuvem() {
    var banco = nuvem();
    if (!banco || nuvemOk || tentativasNuvem >= 3) return;
    tentativasNuvem++;
    try {
      banco.from('igreja_membros').select('*').limit(500).then(function (r) {
        if (r.error) return; // SQL ainda não rodado: fica no aparelho
        nuvemOk = true;
        var reg = lerRegistro();
        reg.nuvem = (r.data || []).slice(0, 500);
        gravarRegistro(reg);
        limparOvelhaExemplo(); // v82: exemplo não tem ovelha
        atualizarTudo();
      }, function () {});
    } catch (e) {}
  }
  function conceder(tipo, igreja, silencioso) {
    var c = conta();
    if (!c || !igreja) return false;
    if (tipo === 'pastor' &&
        ehSistemaRef(igreja.id, igreja.nome, igreja.criador_usuario))
      return false; // item 5: igreja do sistema não dá selo de pastor
    if (tipo === 'ovelha' && ehExemploRef(igreja.id, igreja.nome))
      return false; // v82: igreja de exemplo não tem ovelha
    var reg = lerRegistro();
    var chave = c.id ? 'id:' + c.id : '@' + normUsuario(c.usuario);
    var entrada = reg.contas[chave] ||
      { id: c.id || '', usuario: c.usuario || '', nome: c.nome || '',
        pastor: null, ovelha: null };
    entrada.id = c.id || entrada.id;
    entrada.usuario = c.usuario || entrada.usuario;
    entrada.nome = c.nome || entrada.nome;
    entrada.foto = c.foto || entrada.foto || '';
    if (tipo === 'ovelha') delete entrada.ovelhaSaidaEm;
    if (tipo === 'pastor' &&
        String(entrada.pastorSaidaIgrejaId || '') === String(igreja.id)) {
      delete entrada.pastorSaidaIgrejaId;
      delete entrada.pastorSaidaEm;
    }
    var antes = entrada[tipo];
    // Já tem este selo desta igreja: não regrava nem redesenha
    // (senão o observer da aba Igreja entra em laço).
    if (antes && String(antes.igrejaId) === String(igreja.id) &&
        antes.igrejaNome === (igreja.nome || '')) return true;
    entrada[tipo] = { igrejaId: String(igreja.id), igrejaNome: igreja.nome || '',
      em: antes && antes.igrejaId === String(igreja.id) && antes.em
        ? antes.em : new Date().toISOString() };
    reg.contas[chave] = entrada;
    gravarRegistro(reg);
    enviarNuvem(tipo, igreja);
    // Virou pastor(a) depois de preencher o gênero: se um dia
    // houver coluna na nuvem, ela recebe o valor agora também.
    if (tipo === 'pastor' && generoValido(entrada.genero))
      tentarGeneroNuvem(generoValido(entrada.genero));
    if (!silencioso) {
      avisoSelo(tipo === 'pastor'
        ? '⛪ Selo de ' +
          (entrada.genero === 'feminino' ? 'pastora' : 'pastor') +
          ' ganho! Ele aparece no seu perfil e nas suas publicações.'
        : '🐑 Agora você é ovelha da ' + igreja.nome +
          '! Selo no perfil. Pra sair, aperte Ovelha de novo ou Sair.');
    }
    atualizarTudo();
    return true;
  }
  function apagarOvelhaNuvem() {
    var banco = nuvem(), c = conta();
    if (!banco || !c || !c.id) return;
    try {
      banco.from('igreja_membros').delete()
        .eq('usuario_id', c.id).eq('papel', 'ovelha')
        .then(function () {}, function () {});
    } catch (e) {}
  }
  // Item 8: deixar de ser ovelha (botão Sair ou clicar de novo).
  function sairOvelha(igreja, silencioso) {
    var c = conta();
    if (!c) return false;
    var atual = selosDe(c).ovelha;
    if (!atual) return false;
    if (!silencioso && !confirm('Deixar de ser ovelha da ' +
        atual.igrejaNome + '?')) return false;
    var reg = lerRegistro();
    var chave = c.id ? 'id:' + c.id : '@' + normUsuario(c.usuario);
    var entrada = reg.contas[chave] ||
      { id: c.id || '', usuario: c.usuario || '', nome: c.nome || '',
        pastor: null, ovelha: null };
    entrada.ovelha = null;
    entrada.ovelhaSaidaEm = new Date().toISOString();
    reg.contas[chave] = entrada;
    reg.nuvem = reg.nuvem.filter(function (m) {
      return !(m.papel === 'ovelha' &&
        mesmaPessoa({ id: m.usuario_id, usuario: m.usuario }, c));
    });
    gravarRegistro(reg);
    apagarOvelhaNuvem();
    if (!silencioso)
      avisoSelo('Você deixou de ser ovelha da ' + atual.igrejaNome + '.');
    atualizarTudo();
    return true;
  }
  function apagarPastorNuvem() {
    var banco = nuvem(), c = conta();
    if (!banco || !c || !c.id) return;
    try {
      banco.from('igreja_membros').delete()
        .eq('usuario_id', c.id).eq('papel', 'pastor')
        .then(function () {}, function () {});
    } catch (e) {}
  }
  // v82: pastor (e moderador que é pastor/ovelha) consegue
  // SAIR da igreja. Quem tira o nome da lista dos 4 pastores
  // é o igreja.js (antes de chamar aqui); aqui cai o selo, a
  // linha da nuvem e fica a marca da saída pra sincronização
  // não devolver o selo sozinha.
  function sairPastor(igreja, silencioso) {
    var c = conta();
    if (!c || !igreja) return false;
    var atual = selosDe(c).pastor;
    if (!silencioso && !confirm('Deixar de ser pastor(a) da ' +
        igreja.nome + '? Você sai da lista de pastores dela.'))
      return false;
    var reg = lerRegistro();
    var chave = c.id ? 'id:' + c.id : '@' + normUsuario(c.usuario);
    var entrada = reg.contas[chave] ||
      { id: c.id || '', usuario: c.usuario || '', nome: c.nome || '',
        pastor: null, ovelha: null };
    entrada.pastor = null;
    entrada.pastorSaidaIgrejaId = String(igreja.id);
    entrada.pastorSaidaEm = new Date().toISOString();
    reg.contas[chave] = entrada;
    reg.nuvem = reg.nuvem.filter(function (m) {
      return !(m.papel === 'pastor' &&
        mesmaPessoa({ id: m.usuario_id, usuario: m.usuario }, c));
    });
    gravarRegistro(reg);
    apagarPastorNuvem();
    if (!silencioso)
      avisoSelo('Você deixou de ser pastor(a) da ' + igreja.nome + '.');
    atualizarTudo();
    return true;
  }
  // Item 8: botão Ovelha reversível, uma igreja só, na hora.
  function alternarOvelha(igreja) {
    var c = conta();
    if (!c || !igreja) return false;
    if (ehExemploRef(igreja.id, igreja.nome)) return false; // v82
    var atual = selosDe(c).ovelha;
    if (atual && String(atual.igrejaId) === String(igreja.id))
      return sairOvelha(igreja, false);
    if (atual && !confirm('Você já é ovelha da ' + atual.igrejaNome +
        '. Quer passar a ser ovelha da ' + igreja.nome + '?')) return false;
    return conceder('ovelha', igreja, false);
  }
  function estadoOvelha(igreja) {
    var c = conta();
    if (!c || !igreja) return { souOvelha: false, souPastor: false };
    var selos = selosDe(c);
    return {
      souOvelha: !!(selos.ovelha &&
        String(selos.ovelha.igrejaId) === String(igreja.id)),
      souPastor: !!(selos.pastor &&
        String(selos.pastor.igrejaId) === String(igreja.id))
    };
  }
  // Item 8: quem são as ovelhas (neste aparelho + nuvem).
  function ovelhasDe(igrejaId) {
    if (ehExemploRef(igrejaId, '')) return []; // v82: sem ovelha
    var reg = lerRegistro(), lista = [], c = conta();
    function juntar(pessoa) {
      if (lista.some(function (x) { return mesmaPessoa(x, pessoa); })) return;
      lista.push({ id: pessoa.id || '', usuario: pessoa.usuario || '',
        nome: pessoa.nome || pessoa.usuario || 'Ovelha',
        foto: pessoa.foto || '',
        eu: !!(c && mesmaPessoa(pessoa, c)) });
    }
    Object.keys(reg.contas).forEach(function (chave) {
      var entrada = reg.contas[chave];
      if (entrada.ovelha &&
          !ehExemploRef(entrada.ovelha.igrejaId, entrada.ovelha.igrejaNome) &&
          String(entrada.ovelha.igrejaId) === String(igrejaId))
        juntar(entrada);
    });
    reg.nuvem.forEach(function (m) {
      if (m.papel === 'ovelha' &&
          !ehExemploRef(m.igreja_id, m.igreja_nome) &&
          String(m.igreja_id) === String(igrejaId)) {
        // A própria saída ainda não apagada na nuvem não se lista.
        if (c && mesmaPessoa({ id: m.usuario_id, usuario: m.usuario }, c) &&
            !selosDe(c).ovelha) return;
        juntar({ id: m.usuario_id, usuario: m.usuario, nome: m.nome });
      }
    });
    lista.sort(function (a, b) {
      return (b.eu - a.eu) || a.nome.localeCompare(b.nome, 'pt-BR');
    });
    return lista;
  }
  // Ser um dos 4 pastores de uma igreja = pastor dela.
  // Roda ao abrir e a cada desenho da aba Igreja, então o selo
  // nasce logo depois de criar, sem precisar sair e voltar.
  function sincronizarPastor() {
    limparOvelhaExemplo(); // v82: exemplo não tem ovelha
    var c = conta();
    if (!c) { primeiraSyncPastor = false; return; }
    // Selo de pastor guardado da igreja do sistema sai (item 5).
    var reg = lerRegistro();
    var mudouRegistro = false;
    Object.keys(reg.contas).forEach(function (chave) {
      var entrada = reg.contas[chave];
      if (entrada.pastor &&
          ehSistemaRef(entrada.pastor.igrejaId, entrada.pastor.igrejaNome)) {
        entrada.pastor = null;
        mudouRegistro = true;
      }
    });
    if (mudouRegistro) gravarRegistro(reg);
    var minha = null;
    var regSaida = lerRegistro(), saidaIgrejaId = '';
    Object.keys(regSaida.contas).forEach(function (chave) {
      var e = regSaida.contas[chave];
      if (mesmaPessoa(e, c) && e.pastorSaidaIgrejaId)
        saidaIgrejaId = String(e.pastorSaidaIgrejaId);
    });
    igrejasLocais().forEach(function (igreja) {
      if (ehSistemaRef(igreja.id, igreja.nome, igreja.criador_usuario)) return;
      if (String(igreja.id) === saidaIgrejaId) return; // saiu dela (v82)
      var pastores = (igreja.responsaveis || []).filter(Boolean);
      if (pastores.some(function (r) { return mesmaPessoa(r, c); }))
        minha = igreja; // a última igreja em que é pastor é a do selo
    });
    if (minha) {
      var atual = selosDe(c).pastor;
      var mudou = !atual || String(atual.igrejaId) !== String(minha.id);
      conceder('pastor', minha, primeiraSyncPastor || !mudou);
      if (!pastorNuvemEnviado[minha.id]) {
        pastorNuvemEnviado[minha.id] = 1;
        enviarNuvem('pastor', minha);
      }
    }
    primeiraSyncPastor = false;
  }
  function minhaIgreja() {
    var c = conta();
    if (!c) return null;
    var s = selosDe(c);
    var alvo = s.ovelha || s.pastor;
    return alvo && alvo.igrejaNome
      ? { id: alvo.igrejaId, nome: alvo.igrejaNome } : null;
  }
  function atualizarTudo() {
    Array.prototype.forEach.call(
      document.querySelectorAll('[data-rc-selos]'), function (container) {
        container.dataset.rcSelosAssinatura = '';
        anexar(container, {
          id: container.dataset.rcSelosId,
          usuario: container.dataset.rcSelosUsuario,
          nome: container.dataset.rcSelosNome,
          genero: container.dataset.rcSelosGenero || ''
        }, container.querySelector('[data-rc-selos-apos]'));
      });
    var seloPerfil = document.getElementById('perfil-selo-criador');
    if (seloPerfil && seloPerfil.querySelector(
        '.rc-selo-igreja, .selo-criador, .selo-moderador')) {
      seloPerfil.style.display = 'inline-flex';
    }
    // Próprio perfil: nome/@ na cor de pastor(a), salvo o
    // criador, que continua amarelo/dourado.
    var c = conta();
    if (c) {
      colorirNome(document.getElementById('perfil-nome'), c);
      colorirNome(document.getElementById('perfil-usuario'), c);
    }
    sincronizarCampoGenero();
    decorarIgreja();
  }
  function igrejaDoDetalhe(caixa) {
    var titulo = caixa.querySelector('.ig-detalhe-corpo h3');
    if (!titulo) return null;
    var nome = titulo.textContent.trim();
    var conhecida = igrejasLocais().find(function (i) { return i.nome === nome; });
    return conhecida
      ? { id: conhecida.id, nome: conhecida.nome,
          criador_id: conhecida.criador_id,
          criador_usuario: conhecida.criador_usuario }
      : { id: 'nome:' + nome.toLowerCase(), nome: nome };
  }
  function decorarIgreja() {
    if (decorando) return;
    var caixa = document.getElementById('igreja-conteudo');
    if (!caixa) return;
    decorando = true;
    try {
      sincronizarPastor();
      // Item 8: nada de "Minha igreja" no card do carrossel nem
      // igreja fixada no topo — isso fica no botão Ovelhas
      // (igreja.js). Aqui só o egg da cruz e os selos nos posts.
      var igreja = igrejaDoDetalhe(caixa);
      var corpo = caixa.querySelector('.ig-detalhe-corpo');
      if (igreja && corpo) {
        // Egg da cruz, só na Igreja Rede Cristã (do sistema).
        var capa = caixa.querySelector('.ig-detalhe > .ig-capa');
        if (capa && igreja.nome === 'Igreja Rede Cristã' &&
            !caixa.querySelector('.rc-cruz-egg')) {
          var caixaCapa = document.createElement('div');
          caixaCapa.className = 'rc-capa-caixa';
          capa.parentNode.insertBefore(caixaCapa, capa);
          caixaCapa.appendChild(capa);
          var cruz = document.createElement('button');
          cruz.type = 'button';
          cruz.className = 'rc-cruz-egg';
          cruz.setAttribute('aria-label', 'Cruz da Igreja Rede Cristã');
          cruz.onclick = function () {
            var estouro = document.createElement('span');
            estouro.className = 'rc-cruz-estouro';
            estouro.textContent = '✝️';
            caixaCapa.appendChild(estouro);
            setTimeout(function () { estouro.remove(); }, 1700);
            // Mesmo caminho dos outros eggs: +3 uma única vez,
            // guardado na conta, sem zerar nada.
            if (typeof window.RC_ACHOU_EGG === 'function') {
              window.RC_ACHOU_EGG('cruz-igreja');
            }
          };
          caixaCapa.appendChild(cruz);
        }
      }
      // Selos junto ao nome nos posts e comentários da igreja.
      Array.prototype.forEach.call(
        caixa.querySelectorAll('.ig-post-cab'), function (cab) {
          var quem = cab.children[1], nome = quem && quem.querySelector('b');
          var linha = quem && quem.querySelector('span');
          if (!quem || !nome) return;
          var m = linha && linha.textContent.match(/@([^\s·]+)/);
          anexar(quem, { nome: nome.textContent.trim(),
            usuario: m ? m[1] : '' }, nome);
        });
      Array.prototype.forEach.call(
        caixa.querySelectorAll('.ig-comentario'), function (linha) {
          var nome = linha.querySelector('b');
          if (nome) anexar(linha, { nome: nome.textContent.trim() }, nome);
        });
    } catch (e) {}
    decorando = false;
  }
  function abrirMinhaIgreja() {
    // Na primeira visita à aba, a igreja da pessoa já abre
    // direto, sem precisar pesquisar no carrossel.
    if (abriuMinha) return;
    var minha = minhaIgreja();
    if (!minha) { abriuMinha = true; return; }
    var caixa = document.getElementById('igreja-conteudo');
    if (!caixa) return;
    var selecionada = caixa.querySelector('.ig-card.selecionada .ig-card-texto b');
    if (selecionada && selecionada.textContent.trim() === minha.nome) {
      abriuMinha = true;
      return;
    }
    var cards = caixa.querySelectorAll('.ig-card');
    for (var i = 0; i < cards.length; i++) {
      var nome = cards[i].querySelector('.ig-card-texto b');
      if (nome && nome.textContent.trim() === minha.nome) {
        abriuMinha = true;
        cards[i].click();
        return;
      }
    }
  }
  function iniciar() {
    var estilo = document.createElement('style');
    estilo.id = 'rc-selos-css';
    estilo.textContent = css;
    document.head.appendChild(estilo);
    sincronizarGeneroConta();
    limparOvelhaExemplo(); // v82: derruba ovelha do exemplo
    sincronizarPastor();
    carregarNuvem();
    atualizarTudo();
    var caixa = document.getElementById('igreja-conteudo');
    if (caixa && typeof MutationObserver === 'function') {
      var agendado = false;
      new MutationObserver(function () {
        if (decorando || agendado) return;
        agendado = true;
        setTimeout(function () { agendado = false; decorarIgreja(); }, 30);
      }).observe(caixa, { childList: true, subtree: true });
    }
    document.addEventListener('click', function (ev) {
      var botao = ev.target.closest &&
        ev.target.closest('nav button[data-aba="igreja"]');
      if (!botao) return;
      carregarNuvem();
      setTimeout(function () { decorarIgreja(); abrirMinhaIgreja(); }, 120);
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciar);
  } else iniciar();

  window.RC_SELOS = {
    anexar: anexar, temSelo: temSelo, selosDe: selosDe,
    generoDe: generoDe, definirGenero: definirGenero,
    colorirNome: colorirNome,
    alternarOvelha: alternarOvelha, sairOvelha: sairOvelha,
    sairPastor: sairPastor, limparOvelhaExemplo: limparOvelhaExemplo,
    _teste: { ehExemploRef: ehExemploRef, selosDe: selosDe,
      limparOvelhaExemplo: limparOvelhaExemplo },
    estadoOvelha: estadoOvelha, ovelhasDe: ovelhasDe,
    atualizar: atualizarTudo, decorarIgreja: decorarIgreja,
    estado: function () {
      var c = conta();
      return { nuvem: nuvemOk, minhaIgreja: minhaIgreja(),
        genero: c ? generoDe(c) : '',
        contas: Object.keys(lerRegistro().contas).length };
    }
  };
})();
