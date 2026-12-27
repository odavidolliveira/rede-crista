// ===== Enem bíblico (pacote pendente, NÃO publicado) =====
// Pedido do David (27/12/2026): 66 provas, uma por livro da Bíblia,
// 30 perguntas cada com gabarito no final (1.980 perguntas), 4
// alternativas, 1 ponto por acerto. O sistema leva a pessoa livro
// por livro, na ordem: o próximo livro só abre quando o anterior
// fecha com 30/30. Certificado só com 100% (66/66):
// "De Gênesis a Apocalipse — 66 livros, 1.980 respostas corretas —
// 100% em comunhão com a Palavra". Layout padrão igual ao dos
// 365 dias (slogan e data sempre no mesmo lugar); antes de
// gerar, um bloco pede o nome e o certificado sai com ele.
//
// Perguntas: até 8 curadas por livro vêm de enem-perguntas.js
// (carregado SOB DEMANDA, só ao abrir o Enem — leve no A12); o
// restante é gerado na hora, de forma determinística (a mesma prova
// sempre), a partir do texto ACF que a aba Bíblia já carrega:
// completar o versículo como está escrito, localizar o capítulo,
// versículo seguinte e qual versículo é deste livro. Toda pergunta
// leva a referência, mostrada no gabarito — conferível na Bíblia.
// Sem internet na primeira vez (texto ainda não baixado), a prova
// avisa e não começa, igual à aba Bíblia.
//
// Progresso em chave nova rc_enem_biblico, por conta
// (chaveProgresso), neste aparelho; os pontos (1 por acerto, toda
// prova terminada — rejogar conta, como no resto da Rede) somam em
// dadosDesafio().enemPontos, que sincroniza com a conta pelo
// desafio_recorde existente. Nada existente é zerado. Sem SQL novo.
(function () {
  'use strict';

  var LIVROS_N = 66, PERGUNTAS_POR_PROVA = 30, MAX_CURADAS = 8;
  var TEXTO_CERTIFICADO = 'De Gênesis a Apocalipse — 66 livros, ' +
    '1.980 respostas corretas — 100% em comunhão com a Palavra';

  // ---------- lógica pura (testável em node, sem DOM) ----------
  function prng(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function embaralharCom(lista, rnd) {
    var a = lista.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rnd() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function norm(s) {
    return String(s || '').toLowerCase().normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '').trim();
  }
  function cortar(texto, max) {
    texto = String(texto || '').replace(/\s+/g, ' ').trim();
    return texto.length <= max ? texto : texto.slice(0, max - 1).trim() + '…';
  }
  // Versículos aproveitáveis de um livro: {cap, ver, texto} (1-based).
  function versiculosDoLivro(biblia, livro) {
    var lista = [], caps = (biblia[livro] && biblia[livro].chapters) || [];
    caps.forEach(function (versos, c) {
      (versos || []).forEach(function (texto, v) {
        texto = String(texto || '').replace(/\s+/g, ' ').trim();
        var digitos = (texto.match(/\d/g) || []).length;
        if (texto.length >= 35 && texto.length <= 240 && digitos <= 3)
          lista.push({ cap: c + 1, ver: v + 1, texto: texto });
      });
    });
    return lista;
  }
  var PARADAS = {};
  ('para com que uma uns umas dos das pelo pela pelos pelas este esta ' +
   'estes estas esse essa isso aquilo como mais muito muita quando ' +
   'onde porque porem entao assim tambem sobre entre depois antes ' +
   'desde contra segundo conforme perante mediante durante atraves ' +
   'senhor deus jesus cristo israel povo terra ceus').split(' ')
    .forEach(function (p) { PARADAS[p] = 1; });
  function palavrasDoLivro(versos) {
    var vistas = {}, lista = [];
    versos.forEach(function (v) {
      (v.texto.match(/[A-Za-zÀ-ÿ]{4,}/g) || []).forEach(function (p) {
        var n = norm(p);
        if (!vistas[n] && !PARADAS[n]) { vistas[n] = 1; lista.push(p); }
      });
    });
    return lista;
  }
  function opcoesCom(certa, erradas, rnd) {
    var vistas = {}, lista = [certa];
    vistas[norm(certa)] = 1;
    for (var i = 0; i < erradas.length && lista.length < 4; i++) {
      var e = erradas[i];
      if (e && !vistas[norm(e)]) { vistas[norm(e)] = 1; lista.push(e); }
    }
    if (lista.length < 4) return null;
    var ordem = embaralharCom(lista, rnd);
    return { opcoes: ordem, certa: ordem.indexOf(certa) };
  }
  // Gera uma pergunta do tipo dado a partir de um versículo sorteado.
  // Retorna {q, opcoes, certa, ref} ou null (tenta outro versículo).
  function gerarPergunta(tipo, ctx, rnd) {
    var versos = ctx.versos, nome = ctx.nome;
    var v = versos[Math.floor(rnd() * versos.length)];
    if (!v) return null;
    var ref = nome + ' ' + v.cap + ':' + v.ver;
    var i, tentativas, cand, ops;
    if (tipo === 0) { // completar o versículo como está escrito
      var tokens = [], m, re = /[A-Za-zÀ-ÿ]{4,}/g;
      while ((m = re.exec(v.texto))) {
        if (!PARADAS[norm(m[0])])
          tokens.push({ palavra: m[0], ini: m.index });
      }
      if (!tokens.length) return null;
      var alvo = tokens[Math.floor(rnd() * tokens.length)];
      if (v.texto.split(alvo.palavra).length !== 2) return null;
      var maiuscula = /^[A-ZÀ-Þ]/.test(alvo.palavra);
      var erradas = [];
      for (i = 0; i < 60 && erradas.length < 6; i++) {
        cand = ctx.palavras[Math.floor(rnd() * ctx.palavras.length)];
        if (cand && norm(cand) !== norm(alvo.palavra) &&
            /^[A-ZÀ-Þ]/.test(cand) === maiuscula) erradas.push(cand);
      }
      ops = opcoesCom(alvo.palavra, erradas, rnd);
      if (!ops) return null;
      return { q: 'Complete o versículo como está escrito (' + ref + '): “' +
          v.texto.slice(0, alvo.ini) + '_____' +
          v.texto.slice(alvo.ini + alvo.palavra.length) + '”',
        opcoes: ops.opcoes, certa: ops.certa, ref: ref };
    }
    if (tipo === 1) { // em que capítulo (ou versículo) está
      var totalCaps = ctx.totalCaps;
      if (totalCaps > 1) {
        var capsErrados = [];
        for (i = 0; i < 40 && capsErrados.length < 6; i++) {
          cand = 1 + Math.floor(rnd() * totalCaps);
          if (cand !== v.cap) capsErrados.push(nome + ' ' + cand);
        }
        ops = opcoesCom(nome + ' ' + v.cap, capsErrados, rnd);
        if (!ops) return null;
        return { q: 'Em que capítulo de ' + nome + ' está escrito: “' +
            cortar(v.texto, 150) + '”',
          opcoes: ops.opcoes, certa: ops.certa, ref: ref };
      }
      var versErrados = [];
      for (i = 0; i < 40 && versErrados.length < 6; i++) {
        cand = versos[Math.floor(rnd() * versos.length)];
        if (cand && cand.ver !== v.ver)
          versErrados.push(nome + ' 1:' + cand.ver);
      }
      ops = opcoesCom(ref, versErrados, rnd);
      if (!ops) return null;
      return { q: 'Em que versículo de ' + nome + ' está escrito: “' +
          cortar(v.texto, 150) + '”',
        opcoes: ops.opcoes, certa: ops.certa, ref: ref };
    }
    if (tipo === 2) { // versículo seguinte
      var caps = ctx.caps, seguinte = null;
      if (caps[v.cap - 1] && caps[v.cap - 1][v.ver])
        seguinte = String(caps[v.cap - 1][v.ver]).replace(/\s+/g, ' ').trim();
      if (!seguinte || seguinte.length < 20) return null;
      var textosErrados = [];
      for (i = 0; i < 60 && textosErrados.length < 6; i++) {
        cand = versos[Math.floor(rnd() * versos.length)];
        if (cand && norm(cand.texto) !== norm(seguinte) &&
            norm(cand.texto) !== norm(v.texto))
          textosErrados.push(cortar(cand.texto, 110));
      }
      ops = opcoesCom(cortar(seguinte, 110), textosErrados, rnd);
      if (!ops) return null;
      return { q: 'Depois deste versículo (' + ref + '), qual vem a ' +
          'seguir? “' + cortar(v.texto, 150) + '”',
        opcoes: ops.opcoes, certa: ops.certa,
        ref: nome + ' ' + v.cap + ':' + (v.ver + 1) };
    }
    // tipo 3: qual destes versículos é deste livro
    var deFora = [];
    for (i = 0; i < 80 && deFora.length < 6; i++) {
      var outro = ctx.vizinhos[Math.floor(rnd() * ctx.vizinhos.length)];
      if (!outro || !outro.length) continue;
      cand = outro[Math.floor(rnd() * outro.length)];
      if (cand && !ctx.textosDoLivro[norm(cand.texto)])
        deFora.push(cortar(cand.texto, 110));
    }
    ops = opcoesCom(cortar(v.texto, 110), deFora, rnd);
    if (!ops) return null;
    return { q: 'Qual destes versículos está no livro de ' + nome + '?',
      opcoes: ops.opcoes, certa: ops.certa, ref: ref };
  }
  // Monta a prova de um livro: curadas (até 8) + geradas do texto,
  // sempre 30, sempre a mesma prova (semente fixa pelo livro).
  function montarProva(livro, biblia, curadas, nomes) {
    var rnd = prng(1234567 + livro * 7919);
    var perguntas = [];
    (curadas || []).slice(0, MAX_CURADAS).forEach(function (c) {
      var ops = opcoesCom(c.o[0], c.o.slice(1), rnd);
      if (ops) perguntas.push({ q: c.q, opcoes: ops.opcoes,
        certa: ops.certa, ref: c.r, curada: true });
    });
    var versos = versiculosDoLivro(biblia, livro);
    if (!versos.length) return perguntas;
    var textosDoLivro = {};
    versos.forEach(function (v) { textosDoLivro[norm(v.texto)] = 1; });
    var vizinhos = [livro - 2, livro - 1, livro + 1, livro + 2]
      .filter(function (i) { return i >= 0 && i < LIVROS_N; })
      .map(function (i) { return versiculosDoLivro(biblia, i); });
    var ctx = { versos: versos, nome: nomes[livro],
      caps: (biblia[livro] && biblia[livro].chapters) || [],
      totalCaps: ((biblia[livro] && biblia[livro].chapters) || []).length,
      palavras: palavrasDoLivro(versos),
      textosDoLivro: textosDoLivro, vizinhos: vizinhos };
    var assinaturas = {};
    perguntas.forEach(function (p) { assinaturas[norm(p.q)] = 1; });
    var faltam = PERGUNTAS_POR_PROVA - perguntas.length, tipo = 0;
    var guarda = 0;
    while (faltam > 0 && guarda < 4000) {
      guarda++;
      var p = gerarPergunta(tipo % 4, ctx, rnd);
      tipo++;
      if (!p || assinaturas[norm(p.q)]) continue;
      assinaturas[norm(p.q)] = 1;
      perguntas.push(p);
      faltam--;
    }
    return embaralharCom(perguntas, rnd);
  }
  function corrigirProva(perguntas, respostas) {
    var acertos = 0;
    perguntas.forEach(function (p, i) {
      if (respostas[i] === p.certa) acertos++;
    });
    return acertos;
  }
  // estado: { livros: {indice: {melhor, tentativas}}, certificado }
  function livrosConcluidos(estado) {
    var n = 0;
    for (var i = 0; i < LIVROS_N; i++) {
      var l = estado && estado.livros && estado.livros[i];
      if (l && l.melhor >= PERGUNTAS_POR_PROVA) n++;
    }
    return n;
  }
  function totalMelhores(estado) {
    var n = 0;
    for (var i = 0; i < LIVROS_N; i++) {
      var l = estado && estado.livros && estado.livros[i];
      if (l) n += Math.min(PERGUNTAS_POR_PROVA, l.melhor || 0);
    }
    return n;
  }
  function livroLiberado(estado, livro) {
    if (livro === 0) return true;
    var anterior = estado && estado.livros && estado.livros[livro - 1];
    return !!(anterior && anterior.melhor >= PERGUNTAS_POR_PROVA);
  }
  function certificadoLiberado(estado) {
    return livrosConcluidos(estado) >= LIVROS_N;
  }

  var PURA = { montarProva: montarProva, corrigirProva: corrigirProva,
    livrosConcluidos: livrosConcluidos, totalMelhores: totalMelhores,
    livroLiberado: livroLiberado,
    certificadoLiberado: certificadoLiberado,
    PERGUNTAS_POR_PROVA: PERGUNTAS_POR_PROVA,
    TEXTO_CERTIFICADO: TEXTO_CERTIFICADO };
  if (typeof module !== 'undefined' && module.exports) module.exports = PURA;
  if (typeof document === 'undefined') return;
  if (window.RC_ENEM) return;

  // ---------- armazenamento (chave nova, por conta) ----------
  var LS_ENEM = 'rc_enem_biblico';
  function ler(chave, padrao) {
    try {
      if (typeof lerLS === 'function') return lerLS(chave, padrao);
      var v = localStorage.getItem(chave);
      return v ? JSON.parse(v) : padrao;
    } catch (e) { return padrao; }
  }
  function gravar(chave, valor) {
    try {
      if (typeof gravarLS === 'function') return gravarLS(chave, valor);
      localStorage.setItem(chave, JSON.stringify(valor)); return true;
    } catch (e) { return false; }
  }
  function minhaChave() {
    try { if (typeof chaveProgresso === 'function') return chaveProgresso(); }
    catch (e) {}
    return 'visitante';
  }
  function estado() {
    var tudo = ler(LS_ENEM, {});
    var e = tudo[minhaChave()] || {};
    e.livros = e.livros || {};
    return e;
  }
  function salvarEstado(e) {
    var tudo = ler(LS_ENEM, {});
    tudo[minhaChave()] = e;
    gravar(LS_ENEM, tudo);
  }
  function temConta() {
    try { return typeof contaAtual === 'function' && !!contaAtual(); }
    catch (e) { return false; }
  }
  function nomeDaConta() {
    try {
      var c = typeof contaAtual === 'function' ? contaAtual() : null;
      if (c) return c.nome || c.usuario || 'Leitor da Palavra';
    } catch (e) {}
    return 'Leitor da Palavra';
  }
  function nomesLivros() {
    return (typeof LIVROS !== 'undefined' && LIVROS.length === LIVROS_N)
      ? LIVROS
      : Array.apply(null, { length: LIVROS_N })
          .map(function (_, i) { return 'Livro ' + (i + 1); });
  }
  function el(tag, classe, texto) {
    var e = document.createElement(tag);
    if (classe) e.className = classe;
    if (texto != null) e.textContent = texto;
    return e;
  }

  // ---------- CSS (variáveis de tema: azul/rosa/dark) ----------
  var css = [
    '.enem{background:var(--cartao);border:1px solid var(--borda);border-radius:18px;padding:16px 14px;margin:14px 0;color:var(--texto);box-shadow:0 4px 16px rgba(11,47,82,.10)}',
    '.enem h3{color:var(--titulo);font-size:19px;margin:0 0 4px}',
    '.enem .enem-sub{color:var(--texto-suave);font-size:13.5px;margin:0 0 10px;line-height:1.45}',
    '.enem-barra{height:10px;border-radius:99px;background:var(--fundo-claro);overflow:hidden;margin:8px 0 4px}',
    '.enem-barra i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--primaria),var(--destaque));transition:width .4s ease}',
    '.enem-acoes{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}',
    '.enem-acoes button{border-radius:999px;padding:8px 16px;font-weight:800;font-size:13.5px;min-height:40px}',
    '.enem-principal{background:var(--primaria);color:var(--sobre-primaria);border:0}',
    '.enem-secundario{background:var(--fundo-suave);color:var(--primaria);border:1px solid var(--borda)}',
    '.enem-acoes button:disabled{opacity:.45}',
    '.enem-livros{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:8px;margin:10px 0}',
    '.enem-livro{border:1px solid var(--borda);background:var(--fundo-suave);color:var(--texto);border-radius:14px;padding:10px 8px;text-align:left;min-height:64px}',
    '.enem-livro b{display:block;color:var(--titulo);font-size:14px}',
    '.enem-livro span{font-size:12px;color:var(--texto-suave)}',
    '.enem-livro.feito{border-color:var(--destaque)}',
    '.enem-livro:disabled{opacity:.5}',
    '.enem-pergunta{color:var(--titulo);font-size:16.5px;line-height:1.5;margin:10px 0}',
    '.enem-opcao{display:block;width:100%;text-align:left;border:1px solid var(--borda);background:var(--fundo-suave);color:var(--texto);border-radius:12px;padding:10px 12px;margin:6px 0;font-size:14.5px;line-height:1.4}',
    '.enem-opcao.sel{background:var(--primaria);color:var(--sobre-primaria);border-color:var(--primaria)}',
    '.enem-gabarito{margin:10px 0;padding:0;list-style:none}',
    '.enem-gabarito li{border-top:1px solid var(--borda);padding:8px 0;font-size:13.5px;line-height:1.45}',
    '.enem-gabarito .ok{color:#1e7d32;font-weight:800}',
    '.enem-gabarito .erro{color:#b3261e;font-weight:800}',
    '.enem-cert{width:100%;height:auto;border-radius:14px;border:1px solid var(--borda);margin:10px 0;display:block}',
    '.enem-nome-cert{background:var(--fundo-suave);border:1px solid var(--borda);border-radius:14px;padding:12px;margin:10px 0}',
    '.enem-nome-cert label{display:block;color:var(--titulo);font-weight:800;font-size:14.5px;margin-bottom:8px}',
    '.enem-nome-linha{display:flex;flex-wrap:wrap;gap:8px}',
    '.enem-nome-linha input{flex:1 1 220px;min-width:0;box-sizing:border-box;border:1px solid var(--borda);border-radius:999px;padding:10px 16px;background:var(--cartao);color:var(--texto);font:inherit;font-size:16px;min-height:44px}',
    '.enem-nome-linha button{border-radius:999px;padding:10px 18px;font-weight:800;font-size:14.5px;min-height:44px}',
    '.enem-nome-cert .enem-aviso{margin:8px 0 0}',
    '.enem-aviso{color:var(--texto-suave);font-size:13px;line-height:1.45}'
  ].join('\n');
  var estilo = document.createElement('style');
  estilo.textContent = css;
  document.head.appendChild(estilo);

  // ---------- telas ----------
  var tela = 'cartao'; // cartao | livros | prova | resultado
  var provaAtual = null; // {livro, perguntas, respostas, indice}
  var ultimoResultado = null;
  var carregandoBanco = null;
  var editandoNomeCertificado = false;

  function caixa() { return document.getElementById('enem-biblico'); }
  function barraProgresso(feitos, total) {
    var barra = el('div', 'enem-barra');
    var dentro = el('i');
    dentro.style.width = (total ? Math.round(feitos / total * 100) : 0) + '%';
    barra.appendChild(dentro);
    return barra;
  }
  function acoes(botoes) {
    var linha = el('div', 'enem-acoes');
    botoes.forEach(function (b) { linha.appendChild(b); });
    return linha;
  }
  function botao(texto, principal, onclick) {
    var b = el('button', principal ? 'enem-principal' : 'enem-secundario', texto);
    b.type = 'button';
    b.onclick = onclick;
    return b;
  }
  function renderizar() {
    var c = caixa(); if (!c) return;
    if (tela === 'prova' || tela === 'resultado') return; // não apaga a prova
    tela = 'cartao';
    var e = estado(), feitos = livrosConcluidos(e);
    c.innerHTML = '';
    var card = el('div', 'enem');
    card.appendChild(el('h3', null, '🎓 Enem bíblico'));
    card.appendChild(el('p', 'enem-sub',
      '66 provas, uma por livro da Bíblia, 30 perguntas cada com ' +
      'gabarito no final. Livro por livro, na ordem: o próximo só ' +
      'abre fechando o anterior com 30/30. Certificado só com 100%.'));
    card.appendChild(barraProgresso(feitos, LIVROS_N));
    card.appendChild(el('p', 'enem-aviso',
      feitos + ' de 66 livros · ' + totalMelhores(e) +
      ' de 1.980 respostas corretas'));
    if (!temConta()) {
      card.appendChild(el('p', 'enem-aviso',
        'Para fazer as provas, entre na sua conta na aba Perfil — ' +
        'assim o progresso fica salvo no seu perfil.'));
      card.appendChild(acoes([botao('Ir para o Perfil', true, function () {
        if (typeof irParaAba === 'function') irParaAba('perfil');
      })]));
    } else if (certificadoLiberado(e)) {
      card.appendChild(blocoCertificado(e));
      card.appendChild(acoes([botao('Ver os 66 livros', false, abrirLivros)]));
    } else {
      card.appendChild(acoes([botao(
        feitos ? 'Continuar o Enem' : 'Abrir o Enem', true, abrirLivros)]));
    }
    c.appendChild(card);
  }
  function carregarBanco() {
    if (window.RC_ENEM_CURADAS) return Promise.resolve(window.RC_ENEM_CURADAS);
    if (carregandoBanco) return carregandoBanco;
    carregandoBanco = new Promise(function (resolve) {
      var s = document.createElement('script');
      s.src = 'enem-perguntas.js';
      s.onload = function () { resolve(window.RC_ENEM_CURADAS || {}); };
      s.onerror = function () { resolve({}); }; // sem banco, só geradas
      document.head.appendChild(s);
    });
    return carregandoBanco;
  }
  function abrirLivros() {
    tela = 'livros';
    var c = caixa(); if (!c) return;
    var e = estado(), nomes = nomesLivros();
    c.innerHTML = '';
    var card = el('div', 'enem');
    card.appendChild(el('h3', null, '🎓 Enem bíblico — 66 livros'));
    card.appendChild(el('p', 'enem-sub',
      livrosConcluidos(e) + ' de 66 livros fechados · ' +
      totalMelhores(e) + ' de 1.980 respostas corretas. ' +
      'Certificado só ao fechar os 66 livros com 100%.'));
    card.appendChild(barraProgresso(livrosConcluidos(e), LIVROS_N));
    var grade = el('div', 'enem-livros');
    nomes.forEach(function (nome, i) {
      var l = e.livros[i], liberado = livroLiberado(e, i);
      var b = el('button', 'enem-livro' +
        (l && l.melhor >= PERGUNTAS_POR_PROVA ? ' feito' : ''));
      b.type = 'button';
      b.appendChild(el('b', null,
        (l && l.melhor >= PERGUNTAS_POR_PROVA ? '✅ ' : '') + nome));
      b.appendChild(el('span', null, !liberado ? '🔒 bloqueado'
        : l ? 'melhor nota: ' + l.melhor + '/30'
        : '30 perguntas'));
      b.disabled = !liberado;
      b.onclick = function () { comecarProva(i); };
      grade.appendChild(b);
    });
    card.appendChild(grade);
    card.appendChild(acoes([botao('← Voltar', false, function () {
      tela = 'cartao'; renderizar();
    })]));
    c.appendChild(card);
    card.scrollIntoView({ block: 'start' });
  }
  function comecarProva(livro) {
    var c = caixa(); if (!c) return;
    c.innerHTML = '';
    var card = el('div', 'enem');
    card.appendChild(el('h3', null, '🎓 ' + nomesLivros()[livro]));
    card.appendChild(el('p', 'enem-sub', 'Preparando a prova…'));
    c.appendChild(card);
    Promise.all([carregarBanco(),
      (typeof carregarBiblia === 'function')
        ? carregarBiblia() : Promise.reject(new Error('sem Bíblia'))])
      .then(function (res) {
        var banco = res[0] || {}, biblia = res[1];
        var perguntas = montarProva(livro, biblia, banco[livro],
          nomesLivros());
        if (perguntas.length < PERGUNTAS_POR_PROVA)
          throw new Error('prova incompleta');
        provaAtual = { livro: livro, perguntas: perguntas,
          respostas: [], indice: 0 };
        tela = 'prova';
        mostrarPergunta();
      })
      .catch(function () {
        tela = 'livros';
        c.innerHTML = '';
        var erro = el('div', 'enem');
        erro.appendChild(el('h3', null, '🎓 ' + nomesLivros()[livro]));
        erro.appendChild(el('p', 'enem-sub',
          'Não consegui preparar a prova agora. Ela usa o texto da ' +
          'Bíblia (ACF): confira a internet na primeira vez e tente ' +
          'de novo.'));
        erro.appendChild(acoes([botao('← Voltar aos livros', false,
          abrirLivros)]));
        c.appendChild(erro);
      });
  }
  function mostrarPergunta() {
    var c = caixa(); if (!c || !provaAtual) return;
    var p = provaAtual.perguntas[provaAtual.indice];
    var nome = nomesLivros()[provaAtual.livro];
    c.innerHTML = '';
    var card = el('div', 'enem');
    card.appendChild(el('h3', null, '🎓 ' + nome + ' · Pergunta ' +
      (provaAtual.indice + 1) + ' de ' + PERGUNTAS_POR_PROVA));
    card.appendChild(barraProgresso(provaAtual.indice, PERGUNTAS_POR_PROVA));
    card.appendChild(el('p', 'enem-pergunta', p.q));
    var letras = ['A', 'B', 'C', 'D'], botoes = [];
    p.opcoes.forEach(function (op, j) {
      var b = el('button', 'enem-opcao', letras[j] + ') ' + op);
      b.type = 'button';
      b.onclick = function () {
        provaAtual.respostas[provaAtual.indice] = j;
        botoes.forEach(function (x, k) {
          x.className = 'enem-opcao' + (k === j ? ' sel' : '');
        });
        proxima.disabled = false;
      };
      botoes.push(b);
      card.appendChild(b);
    });
    var proxima = botao(provaAtual.indice + 1 < PERGUNTAS_POR_PROVA
      ? 'Próxima' : 'Entregar a prova', true, function () {
        provaAtual.indice++;
        if (provaAtual.indice < PERGUNTAS_POR_PROVA) mostrarPergunta();
        else entregarProva();
      });
    proxima.disabled = true;
    card.appendChild(acoes([proxima,
      botao('Sair da prova', false, function () {
        provaAtual = null; abrirLivros();
      })]));
    c.appendChild(card);
    card.scrollIntoView({ block: 'start' });
  }
  function entregarProva() {
    var livro = provaAtual.livro, perguntas = provaAtual.perguntas;
    var respostas = provaAtual.respostas.slice();
    var acertos = corrigirProva(perguntas, respostas);
    var e = estado();
    var atual = e.livros[livro] || { melhor: 0, tentativas: 0 };
    atual.melhor = Math.max(atual.melhor || 0, acertos);
    atual.tentativas = (atual.tentativas || 0) + 1;
    e.livros[livro] = atual;
    if (certificadoLiberado(e) && !e.certificado)
      e.certificado = { nome: nomeDaConta(),
        data: new Date().toISOString() };
    salvarEstado(e);
    // 1 ponto por acerto, toda prova terminada (rejogar conta),
    // somando no total do jogador pela conta existente.
    try {
      if (typeof dadosDesafio === 'function' &&
          typeof salvarDadosDesafio === 'function') {
        var d = dadosDesafio();
        d.enemPontos = (d.enemPontos || 0) + acertos;
        salvarDadosDesafio(d);
      }
    } catch (err) {}
    ultimoResultado = { livro: livro, perguntas: perguntas,
      respostas: respostas, acertos: acertos };
    provaAtual = null;
    tela = 'resultado';
    mostrarResultado();
  }
  function mostrarResultado() {
    var c = caixa(); if (!c || !ultimoResultado) return;
    var r = ultimoResultado, e = estado(), nome = nomesLivros()[r.livro];
    c.innerHTML = '';
    var card = el('div', 'enem');
    card.appendChild(el('h3', null, '🎓 ' + nome + ' — nota ' +
      r.acertos + ' de ' + PERGUNTAS_POR_PROVA));
    card.appendChild(el('p', 'enem-sub',
      r.acertos >= PERGUNTAS_POR_PROVA
        ? 'Prova fechada com 100%! 🎉 ' +
          (r.livro + 1 < LIVROS_N
            ? 'O próximo livro, ' + nomesLivros()[r.livro + 1] +
              ', está liberado.'
            : 'Você fechou os 66 livros!')
        : 'Para fechar ' + nome + ' e liberar o próximo livro, ' +
          'precisa de 30/30. Confira o gabarito e tente de novo — ' +
          'cada acerto vale 1 ponto.'));
    card.appendChild(el('p', 'enem-aviso',
      livrosConcluidos(e) + ' de 66 livros · ' + totalMelhores(e) +
      ' de 1.980 respostas corretas'));
    var lista = el('ol', 'enem-gabarito');
    r.perguntas.forEach(function (p, i) {
      var li = el('li');
      var acertou = r.respostas[i] === p.certa;
      li.appendChild(el('span', acertou ? 'ok' : 'erro',
        (i + 1) + '. ' + (acertou ? '✓' : '✗') + ' '));
      li.appendChild(document.createTextNode(p.q + ' '));
      li.appendChild(el('b', null, 'Resposta: ' + p.opcoes[p.certa]));
      if (!acertou && r.respostas[i] != null)
        li.appendChild(document.createTextNode(
          ' · você marcou: ' + p.opcoes[r.respostas[i]]));
      li.appendChild(document.createTextNode(' (' + p.ref + ')'));
      lista.appendChild(li);
    });
    card.appendChild(lista);
    var botoes = [];
    if (r.livro + 1 < LIVROS_N && livroLiberado(e, r.livro + 1))
      botoes.push(botao('Próximo livro: ' + nomesLivros()[r.livro + 1],
        true, function () { comecarProva(r.livro + 1); }));
    botoes.push(botao('Refazer ' + nome, r.acertos < PERGUNTAS_POR_PROVA,
      function () { comecarProva(r.livro); }));
    botoes.push(botao('Ver os 66 livros', false, abrirLivros));
    card.appendChild(acoes(botoes));
    if (certificadoLiberado(e)) card.appendChild(blocoCertificado(e));
    c.appendChild(card);
    card.scrollIntoView({ block: 'start' });
  }
  // LAYOUT PADRÃO dos certificados da Rede (365 dias e Enem
  // bíblico): mesmo desenho e mesmas coordenadas nos dois —
  // slogan sempre em y=590 e data sempre em y=680, sem um ficar
  // embaixo e o outro em cima da linha. Só mudam a conquista,
  // a narrativa, o detalhe, o slogan e o versículo.
  function desenharCertificado(canvas, e) {
    var ctx = canvas.getContext('2d');
    canvas.width = 1080; canvas.height = 760;
    var g = ctx.createLinearGradient(0, 0, 1080, 760);
    g.addColorStop(0, '#0b2f52'); g.addColorStop(1, '#12568f');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 1080, 760);
    ctx.fillStyle = '#fffdf4'; ctx.fillRect(36, 36, 1008, 688);
    ctx.strokeStyle = '#c9a227'; ctx.lineWidth = 4;
    ctx.strokeRect(56, 56, 968, 648);
    ctx.textAlign = 'center'; ctx.fillStyle = '#0b2f52';
    ctx.font = '700 34px Georgia,serif';
    ctx.fillText('📖 Rede Cristã', 540, 128);
    ctx.font = '700 58px Georgia,serif';
    ctx.fillText('Certificado', 540, 202);
    ctx.font = '700 25px Georgia,serif'; ctx.fillStyle = '#8a5a1e';
    ctx.fillText('ENEM BÍBLICO', 540, 248);
    ctx.font = '26px Georgia,serif'; ctx.fillStyle = '#40536b';
    ctx.fillText('A Rede Cristã concede a', 540, 302);
    var nome = (e.certificado && e.certificado.nome) || nomeDaConta();
    var fonteNome = nome.length > 36 ? 36 : nome.length > 28 ? 42 : 52;
    ctx.font = '700 ' + fonteNome + 'px Georgia,serif';
    ctx.fillStyle = '#12568f';
    ctx.fillText(nome, 540, 372, 920);
    ctx.strokeStyle = '#c9a227'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(280, 394); ctx.lineTo(800, 394); ctx.stroke();
    ctx.font = '27px Georgia,serif'; ctx.fillStyle = '#40536b';
    ctx.fillText('que atravessou as Escrituras de Gênesis a Apocalipse,',
      540, 444, 920);
    ctx.fillText('venceu as 66 provas, uma para cada livro,',
      540, 486, 920);
    ctx.fillText('e alcançou 1.980 respostas corretas.', 540, 534, 920);
    ctx.font = '700 30px Georgia,serif'; ctx.fillStyle = '#8a5a1e';
    ctx.fillText('100% em comunhão com a Palavra', 540, 590, 920);
    ctx.font = 'italic 24px Georgia,serif';
    ctx.fillText('“Escondi a tua palavra no meu coração.” ' +
      '(Salmos 119:11)', 540, 634, 920);
    var quando = e.certificado && e.certificado.data
      ? new Date(e.certificado.data) : new Date();
    ctx.font = '23px Georgia,serif'; ctx.fillStyle = '#40536b';
    ctx.fillText(quando.toLocaleDateString('pt-BR'), 540, 680);
  }

  // Antes de gerar, um bloco pede o nome: o certificado sai
  // exatamente com o nome preenchido aqui (vem pré-preenchido
  // com o nome da conta, pra pessoa só conferir/corrigir).
  function blocoNomeCertificado(e) {
    var certificado = e.certificado || {};
    var caixa = el('div', 'enem-nome-cert');
    var rotulo = el('label', null, 'Nome para o certificado');
    rotulo.htmlFor = 'enem-nome-certificado';
    caixa.appendChild(rotulo);
    var linha = el('div', 'enem-nome-linha');
    var campo = document.createElement('input');
    campo.id = 'enem-nome-certificado';
    campo.type = 'text';
    campo.maxLength = 60;
    campo.autocomplete = 'name';
    campo.placeholder = 'Digite seu nome completo';
    var daConta = nomeDaConta();
    campo.value = certificado.nome ||
      (daConta !== 'Leitor da Palavra' ? daConta : '');
    var gerar = botao(certificado.nomeConfirmado
      ? 'Atualizar certificado' : 'Gerar certificado', true, confirmar);
    function confirmar() {
      var nome = campo.value.replace(/\s+/g, ' ').trim();
      if (!nome) {
        alert('Digite o nome que vai sair no certificado.');
        campo.focus();
        return;
      }
      var atual = estado();
      atual.certificado = atual.certificado || {};
      atual.certificado.nome = nome;
      atual.certificado.nomeConfirmado = true;
      if (!atual.certificado.data)
        atual.certificado.data = new Date().toISOString();
      salvarEstado(atual);
      editandoNomeCertificado = false;
      if (tela === 'resultado') mostrarResultado();
      else { tela = 'cartao'; renderizar(); }
    }
    campo.onkeydown = function (ev) {
      if (ev.key === 'Enter') { ev.preventDefault(); confirmar(); }
    };
    linha.append(campo, gerar);
    caixa.appendChild(linha);
    caixa.appendChild(el('p', 'enem-aviso',
      'Confira a escrita: o certificado sai exatamente com o ' +
      'nome preenchido aqui.'));
    return caixa;
  }
  function blocoCertificado(e) {
    var caixaCert = el('div');
    caixaCert.appendChild(el('h3', null, '🏆 Seu certificado'));
    var confirmado = !!(e.certificado && e.certificado.nomeConfirmado);
    if (!confirmado || editandoNomeCertificado)
      caixaCert.appendChild(blocoNomeCertificado(e));
    if (!confirmado) {
      caixaCert.appendChild(el('p', 'enem-aviso',
        'Preencha o nome acima e toque em Gerar certificado.'));
      return caixaCert;
    }
    if (editandoNomeCertificado) return caixaCert;
    var canvas = el('canvas', 'enem-cert');
    canvas.setAttribute('aria-label',
      'Certificado do Enem bíblico: ' + TEXTO_CERTIFICADO);
    desenharCertificado(canvas, e);
    caixaCert.appendChild(canvas);
    var baixar = botao('⬇ Baixar certificado', true, function () {
      var a = document.createElement('a');
      a.href = canvas.toDataURL('image/png');
      a.download = 'certificado-enem-biblico.png';
      a.click();
    });
    var compartilhar = botao('Compartilhar', false, function () {
      canvas.toBlob(function (blob) {
        var arquivo = blob && new File([blob],
          'certificado-enem-biblico.png', { type: 'image/png' });
        if (arquivo && navigator.canShare &&
            navigator.canShare({ files: [arquivo] })) {
          navigator.share({ files: [arquivo],
            title: TEXTO_CERTIFICADO }).catch(function () {});
        } else baixar.click();
      }, 'image/png');
    });
    var corrigir = botao('Corrigir nome', false, function () {
      editandoNomeCertificado = true;
      if (tela === 'resultado') mostrarResultado();
      else { tela = 'cartao'; renderizar(); }
    });
    caixaCert.appendChild(acoes([baixar, compartilhar, corrigir]));
    return caixaCert;
  }

  window.RC_ENEM = { renderizar: renderizar, abrirLivros: abrirLivros };
  if (document.readyState === 'loading')
    document.addEventListener('DOMContentLoaded', renderizar);
  else renderizar();
})();
