// ===== Cursos e Desafios — design novo (pacote acumulado) =====
// Pedido do David (27/12/2026), esboço aprovado:
// - Cursos no mesmo design da aba Igreja: carrossel com capa
//   ilustrada, clicar abre embaixo, botão Criar curso. O 1º
//   curso é o e-book do criador explicando a Rede (entra no
//   CURSOS pelo patch aplicar-cursos-desafios.py).
// - Desafios no design de jogos: capa no meio, nome/descrição,
//   setas ‹ ›, botão Entrar e contador, passe o dedo pra girar.
// Não toca em progresso, pontos, horas nem cronômetros: só troca
// a vitrine e chama as funções que já existem.
(function () {
  'use strict';
  if (window.RC_CURSOS_DESAFIOS) return;
  window.RC_CURSOS_DESAFIOS = true;

  var css = [
    /* Cursos: carrossel igual ao da Igreja (.ig-*) */
    '.cd-carrossel-caixa{position:relative}',
    '.cd-carrossel{display:flex;gap:14px;overflow-x:auto;scroll-snap-type:x mandatory;padding:6px 4px 14px;scrollbar-width:none;-webkit-overflow-scrolling:touch}',
    '.cd-carrossel::-webkit-scrollbar{display:none}',
    '.cd-card{flex:0 0 min(62vw,230px);scroll-snap-align:center;background:var(--cartao);border:2px solid var(--borda);border-radius:20px;overflow:hidden;padding:0;text-align:left;cursor:pointer;font-family:var(--fonte-app);box-shadow:0 6px 18px rgba(0,0,0,.14)}',
    '.cd-card.selecionado{border-color:var(--destaque);box-shadow:0 0 0 2px var(--destaque),0 10px 24px rgba(0,0,0,.2)}',
    '.cd-card img{width:100%;aspect-ratio:4/5;object-fit:cover;display:block}',
    '.cd-card-texto{padding:10px 12px 12px}',
    '.cd-card-texto b{display:block;color:var(--titulo);font-size:16px;line-height:1.25}',
    '.cd-card-texto span{display:block;color:var(--texto-suave);font-size:12.5px;margin-top:3px}',
    '.cd-seta{position:absolute;top:38%;z-index:2;width:38px;height:38px;border-radius:50%;border:1px solid var(--borda);background:var(--cartao);color:var(--titulo);font-size:22px;line-height:1;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.2)}',
    '.cd-seta.esq{left:-4px}.cd-seta.dir{right:-4px}',
    '.cd-criar{width:100%;min-height:52px;border:0;border-radius:999px;background:var(--primaria);color:var(--sobre-primaria);font-size:16px;font-weight:800;cursor:pointer;font-family:var(--fonte-app);box-shadow:0 6px 16px rgba(0,0,0,.18)}',
    '.cd-detalhe{margin-top:16px;background:var(--cartao);border:1px solid var(--borda);border-radius:22px;overflow:hidden}',
    '.cd-detalhe-corpo{padding:14px}',
    '.cd-detalhe-corpo h3{margin:0;color:var(--titulo);font-size:20px}',
    '.cd-detalhe-corpo p{color:var(--texto);line-height:1.5}',
    '.cd-detalhe .cd-acessar{width:100%;min-height:50px;border:0;border-radius:999px;background:var(--primaria);color:var(--sobre-primaria);font-size:15.5px;font-weight:800;cursor:pointer;font-family:var(--fonte-app)}',
    '.cd-suaves{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}',
    '.cd-suaves button{flex:1;min-height:44px;border-radius:999px;border:1.5px solid var(--borda);background:transparent;color:var(--titulo);font-size:13.5px;font-weight:800;cursor:pointer;font-family:var(--fonte-app);padding:6px 10px}',
    /* Desafios: vitrine igual à biblioteca de jogos */
    '.cd-des-palco{position:relative;height:300px;perspective:900px;overflow:hidden;touch-action:pan-y;cursor:grab;margin-top:6px}',
    '.cd-des-palco:active{cursor:grabbing}',
    '.cd-des-card{position:absolute;left:50%;top:6px;width:min(210px,58vw);margin-left:min(-105px,-29vw);border-radius:18px;overflow:hidden;padding:0;border:2px solid var(--borda);background:var(--cartao);cursor:pointer;box-shadow:0 10px 26px rgba(0,0,0,.22);transition:transform .35s ease,opacity .35s ease}',
    '.cd-des-card.meio{border-color:var(--destaque)}',
    '.cd-des-card img{width:100%;aspect-ratio:4/5;object-fit:cover;display:block}',
    '@media (prefers-reduced-motion:reduce){.cd-des-card{transition:none}}'
  ].join('');
  var estilo = document.createElement('style');
  estilo.textContent = css;
  document.head.appendChild(estilo);

  function el(tag, classe, texto) {
    var e = document.createElement(tag);
    if (classe) e.className = classe;
    if (texto != null) e.textContent = texto;
    return e;
  }

  // Capa ilustrada em SVG (leve, sem arquivo): céu, sol, colinas e
  // o símbolo do curso/desafio no meio, igual espírito da Igreja.
  function capa(simbolo, cor1, cor2) {
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000">' +
      '<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="' + cor1 + '"/><stop offset=".62" stop-color="' + cor2 + '"/>' +
      '<stop offset="1" stop-color="#f2c14e"/></linearGradient></defs>' +
      '<rect width="800" height="1000" fill="url(#g)"/>' +
      '<circle cx="640" cy="170" r="72" fill="#fff3c4" opacity=".9"/>' +
      '<ellipse cx="180" cy="220" rx="150" ry="42" fill="#ffffff" opacity=".55"/>' +
      '<ellipse cx="590" cy="300" rx="180" ry="48" fill="#ffffff" opacity=".45"/>' +
      '<text x="400" y="560" font-size="300" text-anchor="middle">' + simbolo + '</text>' +
      '<path d="M0 820 Q200 730 400 810 T800 800 V1000 H0 Z" fill="#1d6b3c" opacity=".85"/>' +
      '<path d="M0 900 Q260 820 520 890 T800 880 V1000 H0 Z" fill="#14532d"/>' +
      '</svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  var CAPAS_CURSOS = {
    'rede-crista-ebook': ['✝️', '#123f6e', '#2e86d6'],
    'introducao': ['📖', '#3b2f63', '#7c5cd6'],
    'vida-jesus': ['🕊️', '#6e3a12', '#d68a2e'],
    'salmos-oracao': ['🎵', '#123f2e', '#2ea36b']
  };
  function capaCurso(curso) {
    var c = CAPAS_CURSOS[curso.id] || ['🎓', '#123f6e', '#2e86d6'];
    return capa(c[0], c[1], c[2]);
  }

  // ---------- Cursos: carrossel estilo Igreja ----------
  var cursoSelecionado = 0, montandoCursos = false;

  function montarCarrosselCursos(caixa) {
    if (montandoCursos || typeof todosCursos !== 'function') return;
    var giro = caixa.querySelector('.cursos-giro');
    if (!giro || caixa.querySelector('.cd-carrossel-caixa')) return;
    var cursos = todosCursos();
    if (!cursos.length) return;
    var prog = {};
    try { prog = progressoCursos() || {}; } catch (e) {}
    cursoSelecionado = Math.max(0, Math.min(cursos.length - 1, cursoSelecionado));

    montandoCursos = true;
    try {
      var controlesGiro = caixa.querySelector('.circulo-giro-controles');
      var wrap = el('div', 'cd-carrossel-caixa');
      var car = el('div', 'cd-carrossel');
      car.setAttribute('aria-label', 'Cursos: passe o dedo para ver mais');
      var detalhe = el('div', 'cd-detalhe');
      var cards = cursos.map(function (curso, i) {
        var feitas = (prog[curso.id] || []).length, total = curso.aulas.length;
        var sub = curso.id === 'rede-crista-ebook'
          ? 'E-book do criador · ' + total + ' aulas'
          : curso.oficial
            ? 'Escola Bíblica · ' + total + ' aulas'
            : 'por ' + (curso.autorUsuario ? '@' + curso.autorUsuario : (curso.autorNome || 'comunidade')) + ' · ' + total + ' aulas';
        if (total && feitas >= total) sub += ' · Concluído ✓';
        else if (feitas) sub += ' · ' + feitas + '/' + total;
        var card = el('button', 'cd-card' + (i === cursoSelecionado ? ' selecionado' : ''));
        card.type = 'button';
        card.setAttribute('aria-label', 'Curso ' + curso.titulo);
        var img = el('img'); img.src = capaCurso(curso); img.alt = 'Capa de ' + curso.titulo;
        img.loading = 'lazy';
        var texto = el('span', 'cd-card-texto');
        texto.append(el('b', '', curso.titulo), el('span', '', sub));
        card.append(img, texto);
        card.onclick = function () { selecionar(i, true); };
        car.appendChild(card);
        return card;
      });
      var esq = el('button', 'cd-seta esq', '‹'); esq.type = 'button';
      esq.setAttribute('aria-label', 'Curso anterior');
      var dir = el('button', 'cd-seta dir', '›'); dir.type = 'button';
      dir.setAttribute('aria-label', 'Próximo curso');
      esq.onclick = function () { selecionar(cursoSelecionado - 1, true); };
      dir.onclick = function () { selecionar(cursoSelecionado + 1, true); };
      wrap.append(car, esq, dir);

      function mostrarDetalhe() {
        var curso = cursos[cursoSelecionado];
        var feitas = (prog[curso.id] || []).length, total = curso.aulas.length;
        detalhe.innerHTML = '';
        var corpo = el('div', 'cd-detalhe-corpo');
        corpo.appendChild(el('h3', '', curso.titulo));
        if (curso.descricao) corpo.appendChild(el('p', '', curso.descricao));
        var info = el('p', 'muted',
          total && feitas >= total ? 'Curso concluído ✓ · ' + total + ' aulas'
            : feitas ? feitas + ' de ' + total + ' aulas concluídas'
            : total + ' aulas · certificado no fim');
        corpo.appendChild(info);
        var acessar = el('button', 'cd-acessar',
          feitas && feitas < total ? 'Continuar curso' : 'Acessar curso');
        acessar.type = 'button';
        acessar.onclick = function () {
          cursoAberto = cursoSelecionado; aulaAberta = null;
          renderizarCursos();
        };
        corpo.appendChild(acessar);
        detalhe.appendChild(corpo);
      }
      function selecionar(i, rolar) {
        cursoSelecionado = Math.max(0, Math.min(cursos.length - 1, i));
        cards.forEach(function (c, j) {
          c.classList.toggle('selecionado', j === cursoSelecionado);
        });
        mostrarDetalhe();
        if (rolar && cards[cursoSelecionado]) {
          cards[cursoSelecionado].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        }
      }
      var rolagemPendente = null;
      car.addEventListener('scroll', function () {
        if (rolagemPendente) return;
        rolagemPendente = setTimeout(function () {
          rolagemPendente = null;
          var centro = car.scrollLeft + car.clientWidth / 2, melhor = 0, dist = 1e9;
          cards.forEach(function (c, j) {
            var d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - centro);
            if (d < dist) { dist = d; melhor = j; }
          });
          if (melhor !== cursoSelecionado) selecionar(melhor, false);
        }, 90);
      }, { passive: true });

      var criar = el('button', 'cd-criar', 'Criar curso');
      criar.type = 'button';
      criar.onclick = function () { acaoCursosGiro(1); };
      var suaves = el('div', 'cd-suaves');
      var devHoje = null;
      try { devHoje = DEVOCIONAIS[indiceDevocional(new Date())]; } catch (e) {}
      var bDev = el('button', '', 'Devocional de hoje' + (devHoje ? ' · ' + devHoje.titulo : ''));
      bDev.type = 'button';
      bDev.onclick = function () { acaoCursosGiro(0); };
      var bNotif = el('button', '', 'Devocional das 6h · versículo do meio-dia');
      bNotif.type = 'button';
      bNotif.onclick = function () { acaoCursosGiro(2); };
      suaves.append(bDev, bNotif);

      giro.replaceWith(wrap);
      if (controlesGiro) controlesGiro.remove();
      wrap.after(detalhe, criar, suaves);
      mostrarDetalhe();
      if (cards[cursoSelecionado] && cursoSelecionado > 0) {
        car.scrollLeft = cards[cursoSelecionado].offsetLeft -
          (car.clientWidth - cards[cursoSelecionado].offsetWidth) / 2;
      }
    } finally {
      montandoCursos = false;
    }
  }

  function vigiarCursos() {
    var caixa = document.getElementById('cursos-conteudo');
    if (!caixa) return;
    montarCarrosselCursos(caixa);
    new MutationObserver(function () { montarCarrosselCursos(caixa); })
      .observe(caixa, { childList: true });
  }

  // ---------- Desafios: vitrine estilo biblioteca de jogos ----------
  var DESAFIOS = [
    { nome: 'Enem bíblico', simbolo: '🎓', cor1: '#123f6e', cor2: '#2e86d6',
      desc: '66 provas, uma por livro da Bíblia, 30 perguntas cada.',
      alvo: 'enem-biblico' },
    { nome: 'Mestre da Palavra', simbolo: '🏆', cor1: '#6e4a12', cor2: '#d6a42e',
      desc: '10 perguntas por rodada: cada acerto vale 1 ponto.',
      alvo: 'desafio-conteudo' },
    { nome: 'Leitura — 365 dias', simbolo: '📖', cor1: '#123f2e', cor2: '#2ea36b',
      desc: 'A Bíblia inteira em 365 dias, com prova e certificado.',
      alvo: 'desafio-leitura-card' },
    { nome: 'Compartilhar o app', simbolo: '📣', cor1: '#3b2f63', cor2: '#7c5cd6',
      desc: 'Chame mais gente pra rede: pescadores de homens.',
      alvo: 'desafio-compartilhar-card' }
  ];

  function montarDesafios() {
    var secao = document.getElementById('desafio');
    var enem = document.getElementById('enem-biblico');
    if (!secao || !enem || secao.querySelector('.cd-des-palco')) return;
    var indice = 0;
    var palco = el('div', 'cd-des-palco');
    palco.tabIndex = 0;
    palco.setAttribute('aria-label', 'Desafios: passe o dedo ou use as setas para girar');
    var cards = DESAFIOS.map(function (d, i) {
      var card = el('button', 'cd-des-card');
      card.type = 'button';
      card.setAttribute('aria-label', 'Desafio ' + d.nome);
      var img = el('img'); img.src = capa(d.simbolo, d.cor1, d.cor2);
      img.alt = 'Capa de ' + d.nome; img.loading = 'lazy';
      card.appendChild(img);
      card.onclick = function () {
        if (Date.now() < arrastouAte) return;
        if (i !== indice) girarPara(i); else entrar();
      };
      palco.appendChild(card);
      return card;
    });
    var info = el('div', 'jogos-giro-info');
    var nome = el('b', '', DESAFIOS[0].nome);
    var desc = el('span', 'muted', DESAFIOS[0].desc);
    info.append(nome, desc);
    var controles = el('div', 'jogos-giro-controles');
    var ant = el('button', 'jogos-giro-seta', '‹'); ant.type = 'button';
    ant.setAttribute('aria-label', 'Desafio anterior');
    var entrarBtn = el('button', 'jogos-giro-entrar');
    entrarBtn.type = 'button';
    var play = el('span', 'play-tri'); play.setAttribute('aria-hidden', 'true');
    entrarBtn.append(play, document.createTextNode('Entrar'));
    var prox = el('button', 'jogos-giro-seta', '›'); prox.type = 'button';
    prox.setAttribute('aria-label', 'Próximo desafio');
    controles.append(ant, entrarBtn, prox);
    var contador = el('div', 'jogos-giro-contador');

    function desenhar(frac) {
      var f = frac || 0;
      cards.forEach(function (card, i) {
        var d = i - indice + f, ad = Math.abs(d);
        card.style.transform = 'translateX(' + (d * 66) + '%) translateZ(' +
          (-ad * 95) + 'px) rotateY(' + Math.max(-52, Math.min(52, d * -40)) +
          'deg) scale(' + Math.max(.62, 1 - ad * .13) + ')';
        card.style.zIndex = String(50 - Math.round(ad * 10));
        card.style.opacity = ad > 3.4 ? '0' : String(Math.max(.35, 1 - ad * .24));
        card.style.pointerEvents = ad > 3.4 ? 'none' : 'auto';
        card.classList.toggle('meio', i === indice && !f);
      });
      if (f) return;
      nome.textContent = DESAFIOS[indice].nome;
      desc.textContent = DESAFIOS[indice].desc;
      contador.textContent = (indice + 1) + ' de ' + DESAFIOS.length + ' · passe o dedo';
      ant.disabled = indice <= 0; ant.style.opacity = ant.disabled ? .35 : 1;
      prox.disabled = indice >= DESAFIOS.length - 1;
      prox.style.opacity = prox.disabled ? .35 : 1;
    }
    function girarPara(novo) {
      indice = Math.max(0, Math.min(DESAFIOS.length - 1, novo));
      desenhar(0);
    }
    function entrar() {
      var alvo = document.getElementById(DESAFIOS[indice].alvo);
      if (alvo) alvo.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    ant.onclick = function () { girarPara(indice - 1); };
    prox.onclick = function () { girarPara(indice + 1); };
    entrarBtn.onclick = entrar;
    var arrastoX = null, arrastou = false, arrastouAte = 0;
    palco.addEventListener('pointerdown', function (e) {
      arrastoX = e.clientX; arrastou = false;
      try { palco.setPointerCapture(e.pointerId); } catch (err) {}
    });
    palco.addEventListener('pointermove', function (e) {
      if (arrastoX === null) return;
      var dx = e.clientX - arrastoX;
      if (Math.abs(dx) > 8) arrastou = true;
      if (arrastou) desenhar(dx / 130);
    });
    palco.addEventListener('pointerup', function (e) {
      if (arrastoX === null) return;
      var dx = e.clientX - arrastoX;
      arrastoX = null;
      if (arrastou) {
        girarPara(indice - Math.round(dx / 85));
        arrastouAte = Date.now() + 250;
        setTimeout(function () { arrastou = false; }, 60);
      }
    });
    palco.addEventListener('pointercancel', function () { arrastoX = null; desenhar(0); });
    palco.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); girarPara(indice - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); girarPara(indice + 1); }
    });
    desenhar(0);
    enem.before(palco, info, controles, contador);
  }

  function iniciar() { vigiarCursos(); montarDesafios(); }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciar);
  } else iniciar();
})();
