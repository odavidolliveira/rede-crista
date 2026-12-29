// ===== Cursos e Desafios — pacote v81 (acumulado, SEM publicar) =====
// Pedidos do David (27/12/2026), itens 12 e 13 do pacote:
// - Cursos: carrossel igual ao de jogos/livros SÓ com o curso de
//   introdução "Conheça a Rede Cristã" e um card com + (criar
//   curso). Tocar no card do curso abre o curso; tocar no + abre
//   o editor. Sem os botões grandes Acessar curso/Criar curso
//   embaixo do card. Os outros cursos oficiais (Introdução à
//   Bíblia, Vida de Jesus, Salmos e Oração) e a lista empilhada
//   "Cursos da comunidade" saem da vitrine (o patch esconde a
//   lista) — dados, progresso, pontos e certificado continuam
//   intactos, nada é apagado. "Cursos em vídeo" e "Cursos
//   gratuitos de fora" continuam como estão (outras caixas).
// - Desafios: embaixo do carrossel só aparece o desafio
//   selecionado/clicado (Enem bíblico, Mestre da Palavra,
//   Leitura 365 ou Compartilhar o app), nunca todos empilhados.
//   As funções continuam as mesmas; só a exibição muda.
// Não toca em progresso, pontos, horas nem cronômetros: só troca
// a vitrine e chama as funções que já existem.
(function () {
  'use strict';
  if (window.RC_CURSOS_DESAFIOS) return;
  window.RC_CURSOS_DESAFIOS = true;

  var css = [
    /* Cursos: carrossel igual ao de jogos/livros */
    '.cd-carrossel-caixa{position:relative}',
    '.cd-carrossel{display:flex;gap:14px;overflow-x:auto;scroll-snap-type:x mandatory;padding:6px 4px 14px;scrollbar-width:none;-webkit-overflow-scrolling:touch}',
    '.cd-carrossel::-webkit-scrollbar{display:none}',
    '.cd-card{flex:0 0 min(62vw,230px);scroll-snap-align:center;background:var(--cartao);border:2px solid var(--borda);border-radius:20px;overflow:hidden;padding:0;text-align:left;cursor:pointer;font-family:var(--fonte-app);box-shadow:0 6px 18px rgba(0,0,0,.14)}',
    '.cd-card.selecionado{border-color:var(--destaque);box-shadow:0 0 0 2px var(--destaque),0 10px 24px rgba(0,0,0,.2)}',
    '.cd-card img{width:100%;aspect-ratio:4/5;object-fit:cover;display:block}',
    '.cd-card-texto{padding:10px 12px 12px;display:block}',
    '.cd-card-texto b{display:block;color:var(--titulo);font-size:16px;line-height:1.25}',
    '.cd-card-texto span{display:block;color:var(--texto-suave);font-size:12.5px;margin-top:3px}',
    /* Card + (criar curso): mesmo tamanho do card do curso */
    '.cd-card-mais{border-style:dashed;display:flex;flex-direction:column}',
    '.cd-mais-area{aspect-ratio:4/5;display:flex;align-items:center;justify-content:center;background:var(--fundo-suave)}',
    '.cd-mais-circulo{width:76px;height:76px;border-radius:50%;background:var(--primaria);color:var(--sobre-primaria);display:flex;align-items:center;justify-content:center;font-size:46px;font-weight:900;line-height:1;box-shadow:0 6px 16px rgba(0,0,0,.18)}',
    '.cd-seta{display:none;position:absolute;top:38%;transform:translateY(-50%);z-index:2;width:38px;height:38px;border-radius:50%;border:1px solid var(--borda);background:var(--cartao);color:var(--titulo);font-size:22px;line-height:1;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.2);align-items:center;justify-content:center;padding:0}',
    '@media (hover:hover) and (pointer:fine) and (min-width:769px){.cd-seta{display:flex}}',
    '.cd-seta.esq{left:-4px}.cd-seta.dir{right:-4px}',
    '.cd-suaves{display:flex;gap:8px;flex-wrap:nowrap;align-items:stretch;margin-top:12px}',
    '.cd-suaves button{flex:1 1 0;min-width:0;min-height:44px;border-radius:999px;border:1.5px solid var(--borda);background:transparent;color:var(--titulo);font-size:11.5px;line-height:1.25;font-weight:800;cursor:pointer;font-family:var(--fonte-app);padding:6px 8px;display:flex;align-items:center;justify-content:center;text-align:center}',
    /* Desafios: vitrine igual à biblioteca de jogos */
    '.cd-des-palco{position:relative;height:300px;perspective:900px;overflow:hidden;touch-action:pan-y;cursor:grab;margin-top:6px}',
    '.cd-des-palco:active{cursor:grabbing}',
    '.cd-des-card{position:absolute;left:50%;top:6px;width:min(210px,58vw);margin-left:min(-105px,-29vw);border-radius:18px;overflow:hidden;padding:0;border:2px solid var(--borda);background:var(--cartao);cursor:pointer;box-shadow:0 10px 26px rgba(0,0,0,.22);transition:transform .35s ease,opacity .35s ease}',
    '.cd-des-card.meio{border-color:var(--destaque)}',
    '.cd-des-card img{width:100%;aspect-ratio:4/5;object-fit:cover;display:block}',
    /* Descrição do desafio: padrão de uma linha só */
    '.cd-des-info .muted{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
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

  // ---------- Cursos: introdução + card + (criar) ----------
  var montandoCursos = false;

  function montarCarrosselCursos(caixa) {
    if (montandoCursos || typeof todosCursos !== 'function') return;
    var giro = caixa.querySelector('.cursos-giro');
    if (!giro || caixa.querySelector('.cd-carrossel-caixa')) return;
    var cursos = todosCursos();
    // Só o curso de introdução entra na vitrine; o índice dele em
    // todosCursos() é o que cursoAberto espera (progresso intacto).
    var indiceIntro = -1;
    for (var i = 0; i < cursos.length; i++) {
      if (cursos[i].id === 'rede-crista-ebook') { indiceIntro = i; break; }
    }
    if (indiceIntro < 0) return; // sem o e-book, não mexe no giro
    var curso = cursos[indiceIntro];
    var prog = {};
    try { prog = progressoCursos() || {}; } catch (e) {}
    var feitas = (prog[curso.id] || []).length, total = curso.aulas.length;
    var sub = 'E-book do criador · ' + total + ' aulas';
    if (total && feitas >= total) sub += ' · Concluído ✓';
    else if (feitas) sub += ' · ' + feitas + '/' + total;

    montandoCursos = true;
    try {
      var controlesGiro = caixa.querySelector('.circulo-giro-controles');
      var wrap = el('div', 'cd-carrossel-caixa');
      var car = el('div', 'cd-carrossel');
      car.setAttribute('aria-label', 'Cursos: toque no curso para abrir ou no + para criar um curso');

      // Card do curso: tocar abre o curso (sem botão Acessar).
      var cardCurso = el('button', 'cd-card selecionado');
      cardCurso.type = 'button';
      cardCurso.setAttribute('aria-label', 'Abrir o curso ' + curso.titulo);
      var img = el('img');
      img.src = capa('✝️', '#123f6e', '#2e86d6');
      img.alt = 'Capa de ' + curso.titulo;
      img.loading = 'lazy';
      var textoCurso = el('span', 'cd-card-texto');
      textoCurso.append(el('b', '', curso.titulo), el('span', '', sub));
      cardCurso.append(img, textoCurso);
      cardCurso.onclick = function () {
        cursoAberto = indiceIntro; aulaAberta = null;
        renderizarCursos();
      };

      // Card +: tocar cria um curso (sem botão Criar duplicado).
      var cardMais = el('button', 'cd-card cd-card-mais');
      cardMais.type = 'button';
      cardMais.setAttribute('aria-label', 'Criar um curso');
      var areaMais = el('span', 'cd-mais-area');
      var circulo = el('span', 'cd-mais-circulo', '+');
      circulo.setAttribute('aria-hidden', 'true');
      areaMais.appendChild(circulo);
      var textoMais = el('span', 'cd-card-texto');
      textoMais.append(el('b', '', 'Criar curso'),
        el('span', '', 'Publique um curso · ensine também'));
      cardMais.append(areaMais, textoMais);
      cardMais.onclick = function () { acaoCursosGiro(1); };

      var cards = [cardCurso, cardMais];
      cards.forEach(function (c) { car.appendChild(c); });

      var selecionado = 0;
      function selecionar(i, rolar) {
        selecionado = Math.max(0, Math.min(cards.length - 1, i));
        cards.forEach(function (c, j) {
          c.classList.toggle('selecionado', j === selecionado);
        });
        if (rolar && cards[selecionado]) {
          cards[selecionado].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        }
      }
      var esq = el('button', 'cd-seta esq', '‹'); esq.type = 'button';
      esq.setAttribute('aria-label', 'Card anterior');
      var dir = el('button', 'cd-seta dir', '›'); dir.type = 'button';
      dir.setAttribute('aria-label', 'Próximo card');
      esq.onclick = function () { selecionar(selecionado - 1, true); };
      dir.onclick = function () { selecionar(selecionado + 1, true); };
      wrap.append(car, esq, dir);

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
          if (melhor !== selecionado) selecionar(melhor, false);
        }, 90);
      }, { passive: true });

      // Devocional de hoje e das 6h continuam, em botões suaves.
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
      wrap.after(suaves);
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

  // ---------- Desafios: só o selecionado embaixo ----------
  var DESAFIOS = [
    { nome: 'Enem bíblico', simbolo: '🎓', cor1: '#123f6e', cor2: '#2e86d6',
      desc: '66 livros, 30 perguntas cada.',
      alvo: 'enem-biblico' },
    { nome: 'Mestre da Palavra', simbolo: '🏆', cor1: '#6e4a12', cor2: '#d6a42e',
      desc: '10 perguntas por rodada.',
      alvo: 'desafio-conteudo' },
    { nome: 'Leitura — 365 dias', simbolo: '📖', cor1: '#123f2e', cor2: '#2ea36b',
      desc: 'A Bíblia inteira em um ano.',
      alvo: 'desafio-leitura-card' },
    { nome: 'Compartilhar o app', simbolo: '📣', cor1: '#3b2f63', cor2: '#7c5cd6',
      desc: 'Chame mais gente pra rede.',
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
    var info = el('div', 'jogos-giro-info cd-des-info');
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

    // Embaixo do carrossel só o desafio selecionado aparece; os
    // outros ficam escondidos (função, pontos e progresso iguais).
    function mostrarSelecionado() {
      DESAFIOS.forEach(function (d, i) {
        var alvo = document.getElementById(d.alvo);
        if (alvo) alvo.style.display = i === indice ? '' : 'none';
      });
    }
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
      mostrarSelecionado();
    }
    function girarPara(novo) {
      indice = Math.max(0, Math.min(DESAFIOS.length - 1, novo));
      desenhar(0);
    }
    function entrar() {
      mostrarSelecionado();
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
