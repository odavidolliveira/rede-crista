// ===== Playerzinho da Rede Cristã (pacote pendente, NÃO publicado) =====
// Pedido do David (27/12/2026), layout aprovado no esboço:
// - botão no lado esquerdo, na mesma reta e proporção (48px) do
//   botão de cores, que fica no direito e expande pra cima;
// - recolhido é um botão só; clicou, expande da esquerda pra
//   direita até chegar nas cores, com nota musical (clicar de
//   novo recolhe), anterior, pause, próximo e o canguru de
//   pular anúncio do YouTube (David, 28/12/2026): sem cor
//   com cronômetro em cima (5s, 4s...) enquanto o anúncio
//   não libera pular; zerou, cronômetro sai, canguru acende
//   a cor e clicar pula. Anúncio que não pula fica sem cor
//   contando o tempo restante;
// - só aparece navegando nas abas com algo tocando (louvor, filme
//   etc., pelo RC_MIDIA); pausou e recolheu, some, por não estar
//   ativo;
// - abrir vídeo em tela maior (fullscreen) ou jogo (outra
//   interface) some, mesmo ativo.
// Leve no A12: só transform/opacity, conferência a cada 350ms,
// nenhum arquivo pesado. Não toca em progresso/horas/cronômetros.
(function () {
  'use strict';
  if (window.RC_PLAYERZINHO) return;

  var TELAS_JOGO = '.jj-tela,.jd-tela,.jg-tela,.ja-tela,.jv-tela,' +
    '.jm-tela,.ji-tela,.jo-tela,.jdes-tela,.jstop-tela,.juno-tela,' +
    '.jsalve-tela,.je-tela,.jcartas-tela,.jmapa-tela,.jquem-tela,.jpf-tela,.jcarro-tela';

  var css = [
    '#rc-playerzinho{position:fixed;left:12px;bottom:calc(80px + env(safe-area-inset-bottom,0px));z-index:70;',
    'width:min(calc(100vw - 84px),340px);height:48px;',
    'pointer-events:none;opacity:0;transform:translateY(10px) scale(.85);',
    'transform-origin:left center;visibility:hidden;',
    'transition:opacity .25s ease,transform .25s ease,visibility 0s linear .25s}',
    '#rc-playerzinho.visivel{opacity:1;transform:none;visibility:visible;',
    'transition:opacity .25s ease,transform .25s ease}',
    '@media (min-width:768px){#rc-playerzinho{top:84px;bottom:auto}}',
    // Fundo em pílula: recolhido vira o círculo do botão (scaleX),
    // expandido estica da esquerda pra direita até perto das cores.
    '#rc-playerzinho .rcp-fundo{position:absolute;left:0;top:0;height:48px;width:48px;border-radius:999px;',
    'background:radial-gradient(circle at 32% 26%,#7cc0f5 0%,#2e86d6 45%,#0b3f73 100%);',
    'border:2px solid rgba(255,255,255,.9);box-sizing:border-box;',
    'box-shadow:inset -5px -7px 12px rgba(0,0,0,.38),inset 4px 5px 9px rgba(255,255,255,.45),0 7px 16px rgba(0,0,0,.42);',
    'transition:width .3s ease}',
    '#rc-playerzinho.aberto .rcp-fundo{width:100%}',
    '#rc-playerzinho .rcp-botoes{position:absolute;inset:0;display:flex;',
    'align-items:center;justify-content:space-between}',
    '#rc-playerzinho button{flex:none;width:48px;height:48px;border-radius:50%;',
    'border:0;padding:0;background:transparent;color:#fff;cursor:pointer;',
    'display:flex;align-items:center;justify-content:center;',
    'pointer-events:none;opacity:0;transform:translateX(-10px);',
    'transition:opacity .25s ease,transform .25s ease}',
    '#rc-playerzinho button svg{width:24px;height:24px;pointer-events:none;',
    'filter:drop-shadow(0 2px 2px rgba(0,0,0,.35))}',
    '#rc-playerzinho button:active{transform:scale(.93)}',
    '#rc-playerzinho.visivel.aberto button:disabled{opacity:.35;cursor:default}',
    '#rc-playerzinho:not(.aberto) button:not(.rcp-principal){visibility:hidden}',
    '#rc-playerzinho.aberto button{visibility:visible}',
    // Recolhido: só o botão principal aparece e recebe o toque.
    '#rc-playerzinho.visivel .rcp-principal{pointer-events:auto;opacity:1;transform:none}',
    // Expandido: anterior, pause, próximo e recolher entram da
    // esquerda pra direita, um atrás do outro.
    '#rc-playerzinho.visivel.aberto button{pointer-events:auto;opacity:1;transform:none}',
    '#rc-playerzinho.visivel.aberto .rcp-anterior{transition-delay:.05s}',
    '#rc-playerzinho.visivel.aberto .rcp-pause{transition-delay:.1s}',
    '#rc-playerzinho.visivel.aberto .rcp-proxima{transition-delay:.15s}',
    '#rc-playerzinho.visivel.aberto .rcp-canguru{transition-delay:.2s}',
    '#rc-playerzinho .rcp-canguru{position:relative}',
    '#rc-playerzinho .rcp-canguru .rcp-bicho{font-size:27px;line-height:1;pointer-events:none;',
    'filter:grayscale(1);opacity:.55;transition:filter .25s ease,opacity .25s ease}',
    '#rc-playerzinho .rcp-canguru.liberado .rcp-bicho{filter:drop-shadow(0 2px 2px rgba(0,0,0,.35));opacity:1}',
    '#rc-playerzinho.visivel.aberto .rcp-canguru:disabled{opacity:1}',
    '#rc-playerzinho .rcp-canguru .rcp-cronometro{position:absolute;top:-7px;left:50%;',
    'transform:translateX(-50%);min-width:24px;padding:1px 5px;border-radius:999px;',
    'background:rgba(4,24,48,.92);border:1px solid rgba(255,255,255,.75);',
    'color:#fff;font-size:11px;font-weight:800;line-height:1.25;text-align:center;',
    'pointer-events:none;opacity:0;transition:opacity .2s ease}',
    '#rc-playerzinho .rcp-canguru.esperando .rcp-cronometro{opacity:1}',
    '#rc-playerzinho .rcp-canguru.pulando .rcp-bicho{animation:rcp-pulo .45s ease}',
    '@keyframes rcp-pulo{0%{transform:none}40%{transform:translateY(-9px) rotate(-8deg)}100%{transform:none}}',
    '#rc-playerzinho .rcp-pause svg{width:28px;height:28px}'
  ].join('');

  var SVG = {
    nota: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 18.5A3.5 3.5 0 1 1 5.5 15c.54 0 1.05.12 1.5.34V5l11-2v11.5a3.5 3.5 0 1 1-2-3.16V6.4L9 8.1z"/></svg>',
    anterior: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 5h2v14H6zM20 5v14L9 12z"/></svg>',
    proxima: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16 5h2v14h-2zM4 5v14l11-7z"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>',
    canguru: '<span class="rcp-bicho" aria-hidden="true">🦘</span>' +
      '<span class="rcp-cronometro" aria-hidden="true"></span>'
  };

  var raiz = null, btnPrincipal = null, btnAnterior = null,
    btnPause = null, btnProxima = null, btnCanguru = null, elCronometro = null;
  var aberto = false, ultimoEstado = null, assinatura = '';

  function midia() { return window.RC_MIDIA || null; }
  function estado() {
    try { var m = midia(); return m && m.estadoAtual ? m.estadoAtual() : null; }
    catch (e) { return null; }
  }
  function emJogo() {
    try { return !!document.querySelector(TELAS_JOGO); } catch (e) { return false; }
  }
  function emTelaCheia() {
    return !!(document.fullscreenElement || document.webkitFullscreenElement);
  }
  function navegandoNasAbas() {
    return !!document.querySelector('.page.active');
  }

  function montar() {
    if (raiz || !document.body) return;
    var estilo = document.createElement('style');
    estilo.id = 'rc-playerzinho-css';
    estilo.textContent = css;
    document.head.appendChild(estilo);

    raiz = document.createElement('div');
    raiz.id = 'rc-playerzinho';
    raiz.setAttribute('role', 'group');
    raiz.setAttribute('aria-label', 'Player');
    raiz.innerHTML =
      '<div class="rcp-fundo" aria-hidden="true"></div>' +
      '<div class="rcp-botoes">' +
      '<button type="button" class="rcp-principal" aria-expanded="false">' + SVG.nota + '</button>' +
      '<button type="button" class="rcp-anterior" title="Anterior" aria-label="Anterior">' + SVG.anterior + '</button>' +
      '<button type="button" class="rcp-pause" title="Pausar" aria-label="Pausar">' + SVG.pause + '</button>' +
      '<button type="button" class="rcp-proxima" title="Próxima" aria-label="Próxima">' + SVG.proxima + '</button>' +
      '<button type="button" class="rcp-canguru" title="Pular anúncio" aria-label="Pular anúncio">' + SVG.canguru + '</button>' +
      '</div>';
    document.body.appendChild(raiz);
    btnPrincipal = raiz.querySelector('.rcp-principal');
    btnAnterior = raiz.querySelector('.rcp-anterior');
    btnPause = raiz.querySelector('.rcp-pause');
    btnProxima = raiz.querySelector('.rcp-proxima');
    btnCanguru = raiz.querySelector('.rcp-canguru');
    elCronometro = raiz.querySelector('.rcp-cronometro');

    btnPrincipal.addEventListener('click', function () { alternar(!aberto); });
    btnCanguru.addEventListener('click', function () {
      var m = midia();
      btnCanguru.classList.remove('pulando');
      void btnCanguru.offsetWidth;
      btnCanguru.classList.add('pulando');
      if (m && m.pularAnuncio) { try { m.pularAnuncio(); } catch (e) {} }
      conferir(true);
    });
    btnPause.addEventListener('click', function () {
      var m = midia();
      if (m && m.alternarPausa) { try { m.alternarPausa(); } catch (e) {} }
      conferir(true);
    });
    btnAnterior.addEventListener('click', function () {
      var m = midia();
      if (m && m.anterior) { try { m.anterior(); } catch (e) {} }
      conferir(true);
    });
    btnProxima.addEventListener('click', function () {
      var m = midia();
      if (m && m.proxima) { try { m.proxima(); } catch (e) {} }
      conferir(true);
    });
  }

  function alternar(paraAberto) {
    aberto = !!paraAberto;
    if (raiz) raiz.classList.toggle('aberto', aberto);
    if (btnPrincipal) btnPrincipal.setAttribute('aria-expanded', aberto ? 'true' : 'false');
    conferir(true);
  }

  function conferir(forcado) {
    montar();
    if (!raiz) return;
    var e = estado();
    ultimoEstado = e;
    var tocando = !!(e && e.tocando);
    // Aparece só nas abas, com algo tocando; expandido e pausado
    // fica (pra retomar), recolheu pausado some. Jogo ou vídeo em
    // tela maior some mesmo ativo.
    var mostrar = !!e && (tocando || aberto) && navegandoNasAbas() &&
      !emJogo() && !emTelaCheia();
    if (!e && aberto) alternar(false);
    var anuncio = e && e.anuncio ? e.anuncio : null;
    var nova = [mostrar ? 1 : 0, aberto ? 1 : 0, tocando ? 1 : 0,
      e ? e.chave : '', e && e.podeAnterior ? 1 : 0,
      e && e.podeProxima ? 1 : 0,
      e && e.podePularAnuncio ? 1 : 0,
      anuncio && anuncio.emAnuncio ? 1 : 0,
      anuncio && anuncio.podePular ? 1 : 0,
      anuncio ? anuncio.esperaSegundos : 0].join('|');
    if (!forcado && nova === assinatura) return;
    assinatura = nova;
    raiz.classList.toggle('visivel', mostrar);
    raiz.classList.toggle('aberto', aberto);
    var titulo = e && e.titulo ? e.titulo : 'Player';
    btnPrincipal.title = titulo;
    btnPrincipal.setAttribute('aria-label',
      (aberto ? 'Recolher player: ' : 'Abrir player: ') + titulo);
    btnPause.innerHTML = tocando ? SVG.pause : SVG.play;
    btnPause.title = tocando ? 'Pausar' : 'Tocar';
    btnPause.setAttribute('aria-label', tocando ? 'Pausar' : 'Tocar');
    btnAnterior.disabled = !(e && e.podeAnterior);
    btnProxima.disabled = !(e && e.podeProxima);
    // Canguru: liberado acende a cor e clica; esperando fica
    // sem cor com o cronômetro em cima; sem anúncio (ou fora
    // do YouTube) fica sem cor e apagado, sem fingir clique.
    var liberado = !!(anuncio && anuncio.emAnuncio && anuncio.podePular);
    var esperando = !!(anuncio && anuncio.emAnuncio && !anuncio.podePular);
    btnCanguru.disabled = !liberado;
    btnCanguru.classList.toggle('liberado', liberado);
    btnCanguru.classList.toggle('esperando', esperando);
    if (elCronometro)
      elCronometro.textContent = esperando ? anuncio.esperaSegundos + 's' : '';
    var rotuloCanguru = liberado ? 'Pular anúncio'
      : esperando
        ? (anuncio.semPular
            ? 'Anúncio sem pular, faltam ' + anuncio.esperaSegundos + ' segundos'
            : 'Pular anúncio em ' + anuncio.esperaSegundos + ' segundos')
        : 'Pular anúncio';
    btnCanguru.title = rotuloCanguru;
    btnCanguru.setAttribute('aria-label', rotuloCanguru);
  }

  function iniciar() {
    montar();
    conferir(true);
    setInterval(function () { conferir(false); }, 350);
    document.addEventListener('fullscreenchange', function () { conferir(true); });
    document.addEventListener('webkitfullscreenchange', function () { conferir(true); });
    document.addEventListener('visibilitychange', function () { conferir(true); });
  }

  if (document.readyState === 'loading')
    document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();

  // Para teste e para quem for mexer depois.
  window.RC_PLAYERZINHO = {
    conferir: function () { conferir(true); },
    alternar: alternar,
    estado: function () {
      return { aberto: aberto, visivel: !!(raiz && raiz.classList.contains('visivel')),
        midia: ultimoEstado };
    }
  };
})();
