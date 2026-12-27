// ===== Selos de pastor/ovelha + cruz da igreja (pacote) =====
// Pedidos do David (27/12/2026), itens 25 a 27:
// 25. Abrir a Igreja Rede Cristã e tocar a cruz da capa ganha
//    o egg "Cruz da igreja" (+3 pontos uma única vez, pelo
//    mesmo caminho dos outros eggs: RC_ACHOU_EGG/achou).
// 26. Criar igreja ganha selo de pastor no perfil e junto ao
//    nome sempre que postar (mesmo visual do selo do criador).
// 27. Botão "Ovelha" dentro da igreja: ganha selo de ovelha,
//    aparece ao postar e a igreja fica fixada no topo do
//    carrossel (e abre direto na primeira visita à aba).
// Sem o SQL rodado, os selos ficam neste aparelho, guardados
// POR CONTA (não mistura contas no mesmo celular). Com a
// tabela igreja_membros (sql-igreja.sql), pastor/ovelha
// sincronizam e o selo dos outros aparece também.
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
    '.selo-ovelha{background:var(--fundo-claro);color:var(--primaria-escura);border:1px solid var(--borda)}',
    'body[data-tema="dark"] .selo-ovelha{color:var(--texto)}',
    '.rc-ovelha{width:100%;min-height:52px;margin:0 0 6px;border-radius:999px;border:1.5px solid var(--primaria);background:var(--fundo-claro);color:var(--primaria-escura);font-size:16px;font-weight:800;cursor:pointer;font-family:var(--fonte-app)}',
    'body[data-tema="dark"] .rc-ovelha{color:var(--texto)}',
    '.rc-ovelha.ativa{background:var(--primaria);color:var(--sobre-primaria);cursor:default}',
    '.rc-ovelha-dica{margin:0 0 12px;text-align:center;color:var(--texto-suave);font-size:12.5px}',
    '.rc-minha-igreja{display:inline-block;margin-top:6px;background:var(--primaria);color:var(--sobre-primaria);border-radius:20px;padding:2px 9px;font-size:11.5px;font-weight:800}',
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
    var achado = { pastor: null, ovelha: null };
    if (!pessoa) return achado;
    if (typeof pessoa === 'string') pessoa = { usuario: pessoa };
    var reg = lerRegistro();
    Object.keys(reg.contas).forEach(function (chave) {
      var c = reg.contas[chave];
      if (mesmaPessoa(c, pessoa)) {
        if (c.pastor) achado.pastor = c.pastor;
        if (c.ovelha) achado.ovelha = c.ovelha;
      }
    });
    reg.nuvem.forEach(function (m) {
      if (mesmaPessoa({ id: m.usuario_id, usuario: m.usuario }, pessoa) &&
          (m.papel === 'pastor' || m.papel === 'ovelha') && !achado[m.papel]) {
        achado[m.papel] = { igrejaId: m.igreja_id, igrejaNome: m.igreja_nome };
      }
    });
    igrejasLocais().forEach(function (igreja) {
      if (mesmaPessoa(
            { id: igreja.criador_id, usuario: igreja.criador_usuario }, pessoa)) {
        achado.pastor = { igrejaId: igreja.id, igrejaNome: igreja.nome };
      }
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
          var entrada = { pastor: null, ovelha: null };
          entrada[m.papel] = { igrejaId: m.igreja_id, igrejaNome: m.igreja_nome };
          candidatos.push(entrada);
        }
      });
      if (candidatos.length === 1) {
        achado.pastor = candidatos[0].pastor || null;
        achado.ovelha = candidatos[0].ovelha || null;
      }
    }
    return achado;
  }
  function temSelo(pessoa) {
    var s = selosDe(pessoa);
    return !!(s.pastor || s.ovelha);
  }
  function criarSelo(tipo, igrejaNome) {
    var selo = document.createElement('span');
    selo.className = 'rc-selo-igreja selo-' + tipo;
    selo.textContent = tipo === 'pastor' ? '⛪ Pastor' : '🐑 Ovelha';
    selo.title = (tipo === 'pastor' ? 'Pastor(a)' : 'Ovelha') +
      (igrejaNome ? ' · ' + igrejaNome : '');
    return selo;
  }
  // Coloca os selos junto ao nome. `apos` é o elemento do nome;
  // sem ele, entra no fim do contêiner (perfil). Repetir com o
  // mesmo resultado não mexe no DOM (evita laço do observer).
  function anexar(container, pessoa, apos) {
    if (!container || !pessoa) return;
    if (typeof pessoa === 'string') pessoa = { usuario: pessoa };
    container.dataset.rcSelos = '1';
    container.dataset.rcSelosId = pessoa.id || '';
    container.dataset.rcSelosUsuario = pessoa.usuario || '';
    container.dataset.rcSelosNome = pessoa.nome || '';
    if (apos) apos.dataset.rcSelosApos = '1';
    var s = selosDe(pessoa);
    var assinatura = (s.pastor ? 'P:' + (s.pastor.igrejaNome || '') : '') +
      '|' + (s.ovelha ? 'O:' + (s.ovelha.igrejaNome || '') : '');
    if (container.dataset.rcSelosAssinatura === assinatura &&
        container.querySelector('.rc-selo-igreja, [data-rc-selos-vazio]')) return;
    container.dataset.rcSelosAssinatura = assinatura;
    Array.prototype.forEach.call(
      container.querySelectorAll('.rc-selo-igreja, [data-rc-selos-vazio]'),
      function (el) { el.remove(); });
    var referencia = apos || null;
    [['pastor', s.pastor], ['ovelha', s.ovelha]].forEach(function (par) {
      if (!par[1]) return;
      var selo = criarSelo(par[0], par[1].igrejaNome);
      if (referencia && referencia.parentNode === container) {
        container.insertBefore(selo, referencia.nextSibling);
        referencia = selo;
      } else container.appendChild(selo);
    });
    if (!s.pastor && !s.ovelha) {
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
        atualizarTudo();
      }, function () {});
    } catch (e) {}
  }
  function conceder(tipo, igreja, silencioso) {
    var c = conta();
    if (!c || !igreja) return false;
    var reg = lerRegistro();
    var chave = c.id ? 'id:' + c.id : '@' + normUsuario(c.usuario);
    var entrada = reg.contas[chave] ||
      { id: c.id || '', usuario: c.usuario || '', nome: c.nome || '',
        pastor: null, ovelha: null };
    entrada.id = c.id || entrada.id;
    entrada.usuario = c.usuario || entrada.usuario;
    entrada.nome = c.nome || entrada.nome;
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
    if (!silencioso) {
      avisoSelo(tipo === 'pastor'
        ? '⛪ Selo de pastor ganho! Ele aparece no seu perfil e nas suas publicações.'
        : '🐑 Agora você é ovelha da ' + igreja.nome +
          '! Selo no perfil e igreja fixada pra você.');
    }
    atualizarTudo();
    return true;
  }
  // Criou igreja (neste aparelho ou na nuvem) = pastor dela.
  // Roda ao abrir e a cada desenho da aba Igreja, então o selo
  // nasce logo depois de criar, sem precisar sair e voltar.
  function sincronizarPastor() {
    var c = conta();
    if (!c) { primeiraSyncPastor = false; return; }
    var minha = null;
    igrejasLocais().forEach(function (igreja) {
      if (mesmaPessoa(
            { id: igreja.criador_id, usuario: igreja.criador_usuario }, c)) {
        minha = igreja; // a última criada é a do selo
      }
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
          nome: container.dataset.rcSelosNome
        }, container.querySelector('[data-rc-selos-apos]'));
      });
    var seloPerfil = document.getElementById('perfil-selo-criador');
    if (seloPerfil && seloPerfil.querySelector('.rc-selo-igreja')) {
      seloPerfil.style.display = 'inline-flex';
    }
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
      var minha = minhaIgreja();
      // Minha igreja fixada no topo do carrossel, com selinho.
      var carrossel = caixa.querySelector('.ig-carrossel');
      if (carrossel && minha) {
        Array.prototype.forEach.call(
          carrossel.querySelectorAll('.ig-card'), function (card) {
            var nome = card.querySelector('.ig-card-texto b');
            if (!nome || nome.textContent.trim() !== minha.nome) return;
            if (!card.querySelector('.rc-minha-igreja')) {
              var badge = document.createElement('span');
              badge.className = 'rc-minha-igreja';
              badge.textContent = '🐑 Minha igreja';
              card.querySelector('.ig-card-texto').appendChild(badge);
            }
            if (carrossel.firstElementChild !== card) {
              carrossel.insertBefore(card, carrossel.firstElementChild);
            }
          });
      }
      var igreja = igrejaDoDetalhe(caixa);
      var corpo = caixa.querySelector('.ig-detalhe-corpo');
      if (igreja && corpo) {
        // Egg da cruz, só na igreja do criador.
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
        // Botão especial Ovelha, antes de Feed/Comunicados.
        // Reaproveita o botão já desenhado e só atualiza o
        // estado (depois de virar ovelha ele vira confirmação).
        {
          var botaoExistente = corpo.querySelector('.rc-ovelha');
          var c = conta();
          var s = c ? selosDe(c) : { pastor: null, ovelha: null };
          var souPastor = !!(s.pastor &&
            String(s.pastor.igrejaId) === String(igreja.id));
          var souOvelha = !!(s.ovelha &&
            String(s.ovelha.igrejaId) === String(igreja.id));
          var botao = botaoExistente || document.createElement('button');
          botao.type = 'button';
          botao.className = 'rc-ovelha' + (souPastor || souOvelha ? ' ativa' : '');
          botao.textContent = souPastor
            ? '⛪ Você é pastor(a) desta igreja'
            : souOvelha
              ? '🐑 Você é ovelha desta igreja ✓'
              : '🐑 Sou ovelha desta igreja';
          botao.disabled = souPastor || souOvelha;
          botao.onclick = function () {
            if (!conta()) {
              alert('Entre na sua conta (aba Perfil) para ser ovelha desta igreja.');
              if (typeof irParaAba === 'function') irParaAba('perfil');
              return;
            }
            var atual = selosDe(conta()).ovelha;
            if (atual && String(atual.igrejaId) !== String(igreja.id) &&
                !confirm('Você já é ovelha da ' + atual.igrejaNome +
                  '. Quer passar a ser ovelha da ' + igreja.nome + '?')) return;
            conceder('ovelha', igreja, false);
          };
          var dica = corpo.querySelector('.rc-ovelha-dica') ||
            document.createElement('p');
          dica.className = 'rc-ovelha-dica';
          dica.textContent = souPastor || souOvelha
            ? 'Seu selo aparece no perfil e junto ao seu nome ao postar.'
            : 'Ganha o selo de ovelha no perfil e esta igreja fica fixada pra você.';
          if (!botaoExistente) {
            var botoes = corpo.querySelector('.ig-botoes');
            if (botoes) { corpo.insertBefore(botao, botoes); corpo.insertBefore(dica, botoes); }
            else { corpo.appendChild(botao); corpo.appendChild(dica); }
          }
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
    sincronizarPastor();
    carregarNuvem();
    decorarIgreja();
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
    atualizar: atualizarTudo, decorarIgreja: decorarIgreja,
    estado: function () {
      return { nuvem: nuvemOk, minhaIgreja: minhaIgreja(),
        contas: Object.keys(lerRegistro().contas).length };
    }
  };
})();
