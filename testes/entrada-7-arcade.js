// Teste repetível de entrada e saída dos 12 jogos ativos
// (Jogando e aprendendo + Arcade) + tela gamer do Jesus
// e Egito/Viuva em Manutencao pelo acesso do criador,
// da capa do carrossel até sair e reentrar (matriz em
// PADRAO-REDE-CRISTA.md, checklist item 10). Sem publicar nada.
//
// Como rodar (jsdom fora do repo, pra não pesar o app):
//   mkdir -p /tmp/rc-test && cd /tmp/rc-test && npm i jsdom@24
//   NODE_PATH=/tmp/rc-test/node_modules \
//     node testes/entrada-7-arcade.js
//
// O Supabase é falso e reproduz o caminho que congelava: canal
// da sala já assinado pelos observadores da intro, removeChannel
// assíncrono e canal.on() lançando erro depois de assinar.
'use strict';
const fs = require('fs');
const path = require('path');
const { JSDOM, VirtualConsole } = require('jsdom');

const RAIZ = path.join(__dirname, '..');
const dormir = ms => new Promise(r => setTimeout(r, ms));
let falhas = 0;
function ok(cond, rotulo) {
  console.log((cond ? '  ok  ' : 'FALHA ') + rotulo);
  if (!cond) falhas++;
}
async function esperar(fn, rotulo, limite) {
  const fim = Date.now() + (limite || 6000);
  while (Date.now() < fim) {
    const v = fn();
    if (v) return v;
    await dormir(60);
  }
  ok(false, 'esperando: ' + rotulo);
  return null;
}

function supabaseFalso() {
  const canais = new Map();
  let tracks = 0, syncs = 0;
  class Canal {
    constructor(nome, opts) {
      this.nome = nome; this.handlers = []; this.presenca = {};
      this.assinado = false;
      this.chave = (opts && opts.config && opts.config.presence &&
        opts.config.presence.key) || 'u1';
    }
    on(tipo, filtro, cb) {
      if (this.assinado)
        throw new Error('cannot add callbacks after subscribe ' + this.nome);
      this.handlers.push({ tipo, filtro, cb });
      return this;
    }
    emitir(tipo, evento, msg) {
      this.handlers
        .filter(h => h.tipo === tipo &&
          (!h.filtro || !h.filtro.event || h.filtro.event === evento))
        .forEach(h => { try { h.cb(msg); } catch (e) { /* handler */ } });
    }
    subscribe(cb) {
      if (!this.assinado) {
        this.assinado = true;
        setTimeout(() => {
          if (cb) cb('SUBSCRIBED');
          syncs++; this.emitir('presence', 'sync', {});
        }, 5);
      } else if (cb) setTimeout(() => cb('SUBSCRIBED'), 1);
      return this;
    }
    track(p) {
      tracks++;
      this.presenca[this.chave] = [{ ...p, presence_ref: this.chave }];
      setTimeout(() => { syncs++; this.emitir('presence', 'sync', {}); }, 2);
      return Promise.resolve('ok');
    }
    untrack() {
      delete this.presenca[this.chave];
      setTimeout(() => this.emitir('presence', 'sync', {}), 2);
      return Promise.resolve('ok');
    }
    presenceState() { return this.presenca; }
    send(msg) {
      setTimeout(() =>
        this.emitir('broadcast', msg.event, { payload: msg.payload }), 2);
      return Promise.resolve('ok');
    }
    unsubscribe() { this.assinado = false; return Promise.resolve('ok'); }
  }
  return {
    canais,
    stats: () => ({ tracks, syncs, canais: [...canais.keys()] }),
    channel(nome, opts) {
      if (canais.has(nome)) return canais.get(nome);
      const c = new Canal(nome, opts);
      canais.set(nome, c);
      return c;
    },
    removeChannel(c) {
      return new Promise(res => setTimeout(() => {
        if (canais.get(c.nome) === c) canais.delete(c.nome);
        c.assinado = false; res('ok');
      }, 30));
    },
    rpc() { return Promise.resolve({ data: null, error: 'sem rpc' }); },
    from() {
      const q = {
        select: () => q, update: () => q, delete: () => q, eq: () => q,
        order: () => q,
        insert: () => Promise.resolve({ data: null, error: null }),
        limit: () => Promise.resolve({ data: [], error: null }),
        single: () => Promise.resolve({ data: null, error: null }),
        then: (res, rej) =>
          Promise.resolve({ data: [], error: null }).then(res, rej)
      };
      return q;
    },
    auth: {
      getSession: () => Promise.resolve({ data: { session: null } }),
      onAuthStateChange: () =>
        ({ data: { subscription: { unsubscribe() {} } } })
    }
  };
}

async function main() {
  const html = fs.readFileSync(path.join(RAIZ, 'index.html'), 'utf8');
  const erros = [];
  const vc = new VirtualConsole();
  vc.on('jsdomError', e => {
    const m = (e.detail && e.detail.message) || e.message;
    if (!/Could not load|not implemented/i.test(m)) erros.push(m);
  });
  const dom = new JSDOM(html, {
    url: 'https://odavidolliveira.github.io/rede-crista/',
    runScripts: 'dangerously', pretendToBeVisual: true,
    virtualConsole: vc,
    beforeParse(w) {
      w.scrollTo = () => {};
      w.HTMLElement.prototype.scrollIntoView = () => {};
      w.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
      w.requestIdleCallback = cb =>
        setTimeout(() => cb({ timeRemaining: () => 50 }), 0);
      w.ResizeObserver = class { observe() {} disconnect() {} };
      w.IntersectionObserver = class { observe() {} disconnect() {} };
      w.HTMLCanvasElement.prototype.getContext = () =>
        new Proxy({}, { get: (t, p) => p === 'canvas' ? null :
          /Gradient/.test(p) ? (() => ({ addColorStop() {} })) :
          (() => {}), set: () => true });
      if (!w.PointerEvent) w.PointerEvent = w.MouseEvent;
      // Baixar jogo suportado: rotulo normal na intro.
      Object.defineProperty(w,'isSecureContext',{value:true,configurable:true});
      w.fetch = () => Promise.reject(new Error('sem rede na simulacao'));
      w.caches = { open: () => Promise.resolve({ match: () => Promise.resolve(null) }) };
      try {
        Object.defineProperty(w.navigator, 'serviceWorker',
          { value: { addEventListener() {}, register: () => Promise.reject(new Error('sem sw')) }, configurable: true });
      } catch (e) { /* sem serviceWorker: rotulo de indisponivel */ }
    }
  });
  const w = dom.window, d = w.document;
  await dormir(700);
  const sb = supabaseFalso();
  w.__sbFake = sb;
  w.eval("perfilNuvem={id:'u1',nome:'David Teste'," +
    "usuario:'odavidolliveira'};sb=window.__sbFake;");
  // Arquivos ativos carregados localmente (no app, so ao tocar).
  // Ativos carregados localmente (no app, so ao tocar).
  for (const f of ['jogo-egito.js', 'jogo-viuva.js', 'jogo-memoria.js',
    'jogo-infiltrado.js', 'jogo-ovelhadoku.js', 'jogo-desenho.js',
    'jogo-stop.js', 'jogo-uno.js', 'jogo-salve.js',
    'jogo-pedras.js', 'jogo-quemsoueu.js', 'jogo-mapa.js', 'jogo-cartas.js', 'jogo-carro.js', 'jogo-jesus.js'])
    w.eval(fs.readFileSync(path.join(RAIZ, f), 'utf8'));
  w.eval("document.getElementById('jogos').classList.add('active');" +
    'renderizarJogoDavi();');
  await dormir(150);

  const texto = el => (el ? el.textContent.replace(/\s+/g, ' ').trim() : '');
  const visivel = el => {
    for (let e = el; e && e !== d.body; e = e.parentElement)
      if (e.hidden) return false;
    return !!el;
  };
  const botoesEm = escopo =>
    [...(escopo || d).querySelectorAll('button')].filter(visivel);
  const botaoTexto = (escopo, txt, exato) =>
    botoesEm(escopo).find(b => {
      const t = texto(b);
      return exato ? t === txt : t.includes(txt);
    });
  const biblioteca = id =>
    visivel(d.querySelector('.jogo-tile[data-jogo="' + id + '"]')) &&
    !d.querySelector('.je-tela,.jm-tela,.ji-tela,.jo-tela,.jdes-tela,' +
      '.jstop-tela,.juno-tela,.jsalve-tela,.jpf-tela,.jquem-tela,.jmapa-tela,.jcartas-tela,.jv-tela,.jj-tela');

  async function trazerCapa(id) {
    const card = await esperar(() =>
      d.querySelector('.jogo-tile[data-jogo="' + id + '"]'), 'capa ' + id);
    if (!card) return null;
    const caixa = card.parentElement;
    const capas = [...caixa.querySelectorAll('.jogo-tile[data-jogo]')];
    const alvo = capas.findIndex(c => c.dataset.jogo === id);
    const sufixo = caixa.id.includes('manutencao') ? '-manutencao' :
      caixa.id.includes('aprendendo') ? '-aprendendo' : '';
    for (let i = 0; i < 20; i++) {
      const atual = capas.findIndex(c => c.classList.contains('meio'));
      if (atual === alvo) break;
      const btn = d.getElementById(
        'jogos-giro-' + (atual < alvo ? 'prox' : 'ant') + sufixo);
      if (!btn || btn.disabled) break;
      btn.click();
      await dormir(40);
    }
    ok(card.classList.contains('meio'), id + ': capa no meio do carrossel');
    return card;
  }
  async function tocarCapa(id) {
    const card = await trazerCapa(id);
    if (!card) return;
    for (const tipo of ['pointerdown', 'pointerup'])
      card.dispatchEvent(new w.MouseEvent(tipo,
        { bubbles: true, cancelable: true, clientX: 100, clientY: 100, button: 0 }));
    await dormir(300);
  }
  async function sairPeloMenu(escopo, id) {
    const menu = botoesEm(escopo).find(b =>
      /Menu/.test(b.getAttribute('aria-label') || ''));
    ok(!!menu, id + ': Menu Cristao visivel na partida/lobby');
    if (!menu) return;
    menu.click();
    const painelEscopo = escopo.parentElement || escopo;
    const sair = await esperar(() => botaoTexto(painelEscopo, 'Sair', true),
      id + ': Sair no Menu Cristao');
    if (sair) sair.click();
    await esperar(() => biblioteca(id), id + ': biblioteca volta ao sair');
    ok(biblioteca(id), id + ': saiu de verdade, capa de volta');
  }

  // ===== Categorias (David, 28/12/2026) =====
  console.log('\nCategorias do carrossel');
  const titulos = [...d.querySelectorAll('.jogos-carrossel-titulo h3')]
    .map(e => texto(e));
  ok(titulos.join('|') === 'Jogando e aprendendo|Arcade|Manutenção',
    'categorias: ' + titulos.join(' / '));
  const naCaixa = (caixaId, id) =>
    !!d.querySelector('#' + caixaId + ' .jogo-tile[data-jogo="' + id + '"]');
  ok(!naCaixa('jogos-aprendendo-conteudo', 'egito') &&
     !naCaixa('jogos-aprendendo-conteudo', 'viuva') &&
     naCaixa('jogos-aprendendo-conteudo', 'memoria') &&
     naCaixa('jogos-aprendendo-conteudo', 'ovelhadoku') &&
     naCaixa('jogos-aprendendo-conteudo', 'pedras') &&
     naCaixa('jogos-aprendendo-conteudo', 'quemsoueu') &&
     naCaixa('jogos-aprendendo-conteudo', 'mapa') &&
     naCaixa('jogos-aprendendo-conteudo', 'cartas'),
    'aprendendo: memoria/ovelhadoku/pedras/quemsoueu/mapa/cartas/carro');
  ok(naCaixa('jogos-conteudo', 'infiltrado') &&
     naCaixa('jogos-conteudo', 'stop') &&
     naCaixa('jogos-conteudo', 'uno'),
    'arcade: jogos de sala');
  ok(naCaixa('jogos-manutencao-conteudo', 'jesus') &&
     naCaixa('jogos-manutencao-conteudo', 'egito') &&
     naCaixa('jogos-manutencao-conteudo', 'viuva'),
    'manutencao: jesus/egito/viuva dentro (12 ativos, 7 manutencao)');

  // ===== Acesso interno do criador em Manutencao =====
  console.log('\nManutencao: criador acessa, publico nao');
  ok(w.eval("jogoBloqueadoManutencao('jesus')") === false,
    'criador: Ministerio de Jesus liberado internamente');
  await tocarCapa('jesus');
  const introJesusCriador = d.getElementById('jogo-tela-conteudo');
  const jogarJesusCriador = botaoTexto(introJesusCriador, 'Jogar') ||
    botaoTexto(introJesusCriador, 'Continuar');
  const baixarJesusCriador = botaoTexto(introJesusCriador, 'Baixar');
  ok(!!jogarJesusCriador && !jogarJesusCriador.disabled &&
     !/manutenção/.test(texto(jogarJesusCriador)),
    'criador: Jogar ativo em Manutencao');
  ok(!!baixarJesusCriador && !baixarJesusCriador.disabled &&
     !/manutenção/.test(texto(baixarJesusCriador)),
    'criador: Baixar ativo em Manutencao');
  // Tela gamer no Jesus: pause+descricao, logo, cronometro/moedas/
  // Louvor, so Jesus (sem fala da Maria), joystick e 4 botoes 132x132.
  if (jogarJesusCriador) jogarJesusCriador.click();
  const telaJesus = await esperar(() =>
    d.querySelector('.jj-tela'), 'jesus: tela gamer abre');
  ok(!!telaJesus, 'jesus: tela gamer abre pelo Jogar do criador');
  ok(!!d.querySelector('.jj-pause') && !d.querySelector('.jj-card') &&
     !d.querySelector('.jj-logo'),
    'jesus campo limpo: pause apenas, sem card de missao nem logo');
  ok(!d.getElementById('jj-louvor') && !d.getElementById('jj-mic') &&
     !texto(d.querySelector('.jj-tela')).includes('Louvor'),
    'jesus campo limpo: sem Louvor nem audio no topo');
  ok(!!d.querySelector('.jj-joy') && !d.querySelector('.jj-lapis') &&
     !d.querySelector('.jj-chat-balao'),
    'jesus campo limpo: so Jesus, joystick no lugar, sem lapis nem fala');
  ok(['jj-ensinar','jj-orar','jj-correr','jj-pular']
       .every(id => !!d.getElementById(id)),
    'jesus campo limpo: 4 botoes Acao/Orar/Correr/Pular');
  // Botao Acao multiplo (David): sem situacao fica "Acao";
  // perto de uma situacao vira a acao necessaria (Comer etc.).
  const btnAcao = d.getElementById('jj-ensinar');
  ok(texto(btnAcao).includes('Ação'),
    'jesus: botao Acao sem situacao no campo limpo');
  w.eval('JOGO_JESUS_DADOS.estado().situacoes=' +
    '[{acao:"comer",x:JOGO_JESUS_DADOS.estado().x,' +
    'y:JOGO_JESUS_DADOS.estado().y,raio:4}]');
  await dormir(350);
  ok(texto(btnAcao).includes('Comer') &&
     btnAcao.dataset.acao === 'comer',
    'jesus: Acao vira Comer perto da situacao');
  btnAcao.click();
  ok(w.eval('JOGO_JESUS_DADOS.estado().acao') === 'comer',
    'jesus: tocar faz a acao necessaria (comer)');
  w.eval('JOGO_JESUS_DADOS.estado().situacoes=[];' +
    'JOGO_JESUS_DADOS.estado().acao=null');
  await dormir(350);
  ok(texto(btnAcao).includes('Ação'),
    'jesus: sem situacao volta pra Acao');
  // 360 no dedo + mapa livre: arrastar gira a camera em volta
  // do Jesus e o joystick anda em relacao a camera, sem limite.
  const canvasJesus = d.getElementById('jj-canvas');
  const dedo = (tipo, x, y) => {
    const ev = new w.MouseEvent(tipo, { bubbles: true, clientX: x, clientY: y });
    Object.defineProperty(ev, 'pointerId', { value: 77 });
    canvasJesus.dispatchEvent(ev);
  };
  const camAntes = w.eval('JOGO_JESUS_DADOS.estado().camAngulo');
  dedo('pointerdown', 100, 200); dedo('pointermove', 500, 200); dedo('pointerup', 500, 200);
  const camDepois = w.eval('JOGO_JESUS_DADOS.estado().camAngulo');
  ok(Math.abs(camDepois - camAntes) > 3,
    'jesus 360: arrastar o dedo gira a camera em volta');
  w.eval('JOGO_JESUS_DADOS.estado().joy.y = -1');
  await dormir(500);
  const andouLivre = w.eval('Math.hypot(JOGO_JESUS_DADOS.estado().x,' +
    'JOGO_JESUS_DADOS.estado().y)');
  w.eval('JOGO_JESUS_DADOS.estado().joy.y = 0');
  ok(andouLivre > 0.5, 'jesus 360: joystick anda no mapa livre');
  // Sair e voltar pro app sem entrar na mao (David): snapshot
  // grava posicao/camera e o marcador rc_jogo_aberto continua
  // JSON do index (texto puro apagava o marcador).
  w.eval('JOGO_JESUS_DADOS.snapshot.salvar(true)');
  const marcadorJesus = JSON.parse(
    w.localStorage.getItem('rc_jogo_aberto') || 'null');
  const snapJesus = JSON.parse(
    w.localStorage.getItem('rc_jogo_em_andamento') || 'null');
  ok(marcadorJesus && marcadorJesus.id === 'jesus' &&
     snapJesus && snapJesus.jogo === 'jesus' &&
     typeof snapJesus.estado.x === 'number',
    'jesus: snapshot + marcador JSON pra voltar direto');
  const pauseJesus = d.querySelector('.jj-pause');
  if (pauseJesus) pauseJesus.click();
  await dormir(200);
  const menuJesus = texto(d.querySelector('.jj-painel'));
  ok(menuJesus.includes('Continuar') && menuJesus.includes('Regras') &&
     !/louvor/i.test(menuJesus) && menuJesus.includes('Salvar') &&
     menuJesus.includes('Avise o criador') &&
     !menuJesus.includes('Comer') && !menuJesus.includes('Trabalhar'),
    'jesus: menu original da matriz, sem Comer/Trabalhar');
  const sairJesus = botaoTexto(d.querySelector('.jj-tela'), 'Sair', true);
  ok(!!sairJesus, 'jesus campo limpo: Sair no Menu Cristao do pause');
  if (sairJesus) sairJesus.click();
  await esperar(() => biblioteca('jesus'), 'jesus: biblioteca volta');
  ok(biblioteca('jesus'), 'jesus: saiu da tela gamer, capa de volta');
  w.eval("perfilNuvem={id:'u2',nome:'Publico Teste'," +
    "usuario:'publico'};renderizarJogoDavi();");
  await dormir(150);
  ok(w.eval("jogoBloqueadoManutencao('jesus')") === true,
    'publico: Ministerio de Jesus segue congelado');
  await tocarCapa('jesus');
  const introJesusPublico = d.getElementById('jogo-tela-conteudo');
  const jogarJesusPublico = botaoTexto(introJesusPublico, 'Em manutenção');
  const baixarJesusPublico = botaoTexto(introJesusPublico, 'Baixar');
  ok(!!jogarJesusPublico && jogarJesusPublico.disabled,
    'publico: Jogar vira Em manutencao desabilitado');
  ok(!!baixarJesusPublico && baixarJesusPublico.disabled &&
     /manutenção/.test(texto(baixarJesusPublico)),
    'publico: Baixar em manutencao desabilitado');
  d.querySelector('#jogo-tela-conteudo .jogo-tela-voltar').click();
  await dormir(200);
  w.eval("perfilNuvem={id:'u1',nome:'David Teste'," +
    "usuario:'odavidolliveira'};renderizarJogoDavi();");
  await dormir(150);

  // ===== Fugindo do Egito restaurado =====
  console.log('\nFugindo do Egito');
  await tocarCapa('egito');
  const introEgito = d.getElementById('jogo-tela-conteudo');
  ok(visivel(introEgito) &&
     !!introEgito.querySelector('.jogo-arte-tematica'),
    'egito: intro tematica visivel pela capa');
  const baixarEgito = botaoTexto(introEgito, 'Baixar');
  ok(!!baixarEgito && !baixarEgito.disabled &&
     !/manutenção/.test(texto(baixarEgito)),
    'egito: Baixar jogo ativo na intro');
  const jogarEgito = botaoTexto(introEgito, 'Jogar') ||
    botaoTexto(introEgito, 'Continuar');
  ok(!!jogarEgito && !jogarEgito.disabled,
    'egito: Jogar/Continuar ativo (fora da manutencao)');
  jogarEgito.click();
  const telaEgito = await esperar(() => d.querySelector('.je-tela'),
    'egito: tela do jogo abre');
  ok(!!telaEgito && visivel(telaEgito) &&
     /Fugindo do Egito/.test(texto(telaEgito)),
    'egito: mapa de checkpoints visivel');
  const menuEgito = d.getElementById('je-pause');
  ok(!!menuEgito &&
     /Pausar/.test(menuEgito.getAttribute('aria-label') || ''),
    'egito: pause apenas no mapa (modelo Jesus)');
  const botoesEgito = telaEgito.querySelectorAll('.je-botoes button');
  ok(botoesEgito.length === 4 &&
     [...botoesEgito].every(b => b.querySelector('svg')),
    'egito: botoes circulares desenhados modelo Jesus');
  menuEgito.click();
  await dormir(150);
  ok(!!botaoTexto(telaEgito, 'Continuar', true) &&
     !!botaoTexto(telaEgito, 'Regras', true) &&
     !!botaoTexto(telaEgito, 'Salvar', true) &&
     !!botaoTexto(telaEgito, 'Sair', true),
    'egito: Menu Cristao completo');
  botaoTexto(telaEgito, 'Regras', true).click();
  await dormir(150);
  ok(/joystick/i.test(texto(telaEgito)),
    'egito: Regras no Menu Cristao');
  botaoTexto(telaEgito, 'Voltar', true).click();
  await dormir(150);
  botaoTexto(telaEgito, 'Continuar', true).click();
  await dormir(150);
  const checkpoint = botoesEm(telaEgito)
    .find(b => b.classList.contains('je-checkpoint') &&
      !b.classList.contains('travado'));
  ok(!!checkpoint, 'egito: checkpoint liberado');
  checkpoint.click();
  await dormir(200);
  const startEgito = botoesEm(telaEgito)
    .find(b => /Jogar/.test(texto(b)));
  ok(!!startEgito, 'egito: Jogar da fase');
  startEgito.click();
  await dormir(350);
  ok(!!telaEgito.querySelector('.je-joy') &&
     telaEgito.querySelector('.je-joy').style.display !== 'none',
    'egito: partida com joystick visivel');
  d.getElementById('je-pause').click();
  await dormir(150);
  const sairEgito = botaoTexto(telaEgito, 'Sair', true);
  ok(!!sairEgito, 'egito: Sair no Menu Cristao da partida');
  sairEgito.click();
  await esperar(() => biblioteca('egito'), 'egito: biblioteca volta');
  ok(biblioteca('egito'), 'egito: saiu de verdade, capa de volta');
  await tocarCapa('egito');
  const voltarEgito =
    d.querySelector('#jogo-tela-conteudo .jogo-tela-voltar');
  ok(!!voltarEgito && !!voltarEgito.querySelector('svg'),
    'egito: reentrou na intro, seta SVG');
  voltarEgito.click();
  await dormir(250);
  ok(biblioteca('egito'), 'egito: voltar da intro cai na biblioteca');


  // ===== A Viuva e o Azeite restaurada =====
  console.log('\nA Viuva e o Azeite');
  await tocarCapa('viuva');
  const introViuva = d.getElementById('jogo-tela-conteudo');
  ok(visivel(introViuva) &&
     !!introViuva.querySelector('.jogo-arte-tematica'),
    'viuva: intro tematica visivel pela capa');
  const baixarViuva = botaoTexto(introViuva, 'Baixar');
  ok(!!baixarViuva && !baixarViuva.disabled &&
     !/manutenção/.test(texto(baixarViuva)),
    'viuva: Baixar jogo ativo na intro');
  const jogarViuva = botaoTexto(introViuva, 'Jogar') ||
    botaoTexto(introViuva, 'Continuar');
  ok(!!jogarViuva && !jogarViuva.disabled,
    'viuva: Jogar/Continuar ativo (fora da manutencao)');
  jogarViuva.click();
  const telaViuva = await esperar(() => d.querySelector('.jv-tela'),
    'viuva: tela do jogo abre');
  ok(!!telaViuva && visivel(telaViuva),
    'viuva: cutscene/casa visivel');
  const menuViuva = d.getElementById('jv-pause');
  ok(!!menuViuva && menuViuva.querySelectorAll('i').length === 2 &&
     /Pausar/.test(menuViuva.getAttribute('aria-label') || ''),
    'viuva: pause apenas (modelo Jesus) na cutscene');
  menuViuva.click();
  await dormir(150);
  ok(!!botaoTexto(telaViuva, 'Continuar', true) &&
     !!botaoTexto(telaViuva, 'Regras', true) &&
     !!botaoTexto(telaViuva, 'Salvar', true) &&
     !!botaoTexto(telaViuva, 'Sair', true),
    'viuva: Menu Cristao completo');
  botaoTexto(telaViuva, 'Regras', true).click();
  await dormir(150);
  ok(/10 vasilhas/.test(texto(telaViuva)),
    'viuva: Regras no Menu Cristao');
  botaoTexto(telaViuva, 'Voltar', true).click();
  await dormir(150);
  botaoTexto(telaViuva, 'Continuar', true).click();
  await dormir(150);
  // Avanca a cutscene ate a partida (joystick visivel)
  for (let i = 0; i < 12; i++) {
    const joy = telaViuva.querySelector('.jv-joy');
    if (joy && joy.style.display !== 'none') break;
    const cont = botaoTexto(telaViuva, 'Continuar', true);
    if (!cont) break;
    cont.click();
    await dormir(400);
  }
  ok(telaViuva.querySelector('.jv-joy') &&
     telaViuva.querySelector('.jv-joy').style.display !== 'none',
    'viuva: partida com joystick visivel');
  // Botoes no novo modelo Jesus: circulos desenhados com icone+rotulo
  const botoesViuva = ['jv-correr', 'jv-ajuda', 'jv-pular', 'jv-acao']
    .map(id => d.getElementById(id));
  ok(botoesViuva.every(b => !!b && !!b.querySelector('svg') &&
     !!b.querySelector('.jv-btn-rotulo')),
    'viuva: botoes modelo Jesus (Correr/Ajuda/Pular/Acao desenhados)');
  ok(/Pedir ajuda aos filhos/.test(
     d.getElementById('jv-ajuda').getAttribute('aria-label') || ''),
    'viuva: Ajuda mantem pedir ajuda aos filhos');
  d.getElementById('jv-pause').click();
  await dormir(150);
  const sairViuva = botaoTexto(telaViuva, 'Sair', true);
  ok(!!sairViuva, 'viuva: Sair no Menu Cristao da partida');
  sairViuva.click();
  await esperar(() => biblioteca('viuva'), 'viuva: biblioteca volta');
  ok(biblioteca('viuva'), 'viuva: saiu de verdade, capa de volta');
  await tocarCapa('viuva');
  const voltarViuva =
    d.querySelector('#jogo-tela-conteudo .jogo-tela-voltar');
  ok(!!voltarViuva && !!voltarViuva.querySelector('svg'),
    'viuva: reentrou na intro, seta SVG');
  voltarViuva.click();
  await dormir(250);
  ok(biblioteca('viuva'), 'viuva: voltar da intro cai na biblioteca');

  // ===== Solo aprendendo: Casais, OvelhaDoku, Pedras, Quem Sou, Mapa =====
  for (const jogo of [
    { id: 'memoria', nome: 'Casais da Arca', tela: '.jm-tela', pause: 'jm-pause' },
    { id: 'ovelhadoku', nome: 'OvelhaDoku', tela: '.jo-tela', pause: 'jo-pause' },
    { id: 'pedras', nome: 'Pedras da Fe', tela: '.jpf-tela', pause: 'jpf-pause' },
    { id: 'quemsoueu', nome: 'Quem Sou Eu Biblico', tela: '.jquem-tela', pause: 'jquem-pause' },
    { id: 'mapa', nome: 'Mapa Biblico', tela: '.jmapa-tela', pause: 'jmapa-pause' },
    { id: 'carro', nome: 'Siga o Profeta', tela: '.jcarro-tela', pause: 'jcarro-pause' }
  ]) {
    console.log('\n' + jogo.nome);
    await tocarCapa(jogo.id);
    const intro = d.getElementById('jogo-tela-conteudo');
    ok(visivel(intro) && !!intro.querySelector('.jogo-arte-tematica'),
      jogo.id + ': intro tematica visivel pela capa');
    const voltar = intro.querySelector('.jogo-tela-voltar');
    ok(!!voltar && !!voltar.querySelector('svg'),
      jogo.id + ': seta de voltar desenhada (SVG)');
    ok(!!botaoTexto(intro, 'Baixar'), jogo.id + ': Baixar jogo na intro');
    if (jogo.id === 'ovelhadoku' || jogo.id === 'pedras') {
      const btnItens = botaoTexto(intro, 'Itens', true);
      ok(!!btnItens, jogo.id + ': botao Itens na intro solo');
      if (btnItens) btnItens.click();
      const galeria = await esperar(() =>
        d.getElementById(jogo.id === 'pedras' ? 'jpf-itens-intro' : 'jo-itens-intro'), jogo.id + ': galeria de itens');
      ok(!!galeria && (jogo.id === 'pedras'
        ? /Semente/.test(texto(galeria)) && /Jesus/.test(texto(galeria)) && /Pomba/.test(texto(galeria))
        : /Dica/.test(texto(galeria)) && /Leão/.test(texto(galeria)) && /Ovelha/.test(texto(galeria))),
        jogo.id + ': itens na galeria');
      const dica = galeria && botoesEm(galeria).find(b =>
        (jogo.id === 'pedras' ? /Ver o que faz: Noé/ : /Ver o que faz: Dica/).test(b.getAttribute('aria-label') || ''));
      if (dica) dica.click();
      await dormir(120);
      ok(!!galeria && (jogo.id === 'pedras' ? /arraste a pedra/.test(texto(galeria)) : /clareia/.test(texto(galeria))),
        jogo.id + ': tocar no item abre a bio do efeito');
      const voltarItens = galeria &&
        botaoTexto(galeria, 'Voltar aos itens');
      if (voltarItens) voltarItens.click();
      await dormir(120);
      const fecharItens = galeria && botaoTexto(galeria, 'Fechar', true);
      if (fecharItens) fecharItens.click();
      await dormir(120);
      ok(!d.getElementById(jogo.id === 'pedras' ? 'jpf-itens-intro' : 'jo-itens-intro') && visivel(intro),
        jogo.id + ': fechar itens volta pra intro');
    }
    const jogar = botaoTexto(intro, 'Jogar') || botaoTexto(intro, 'Continuar');
    ok(!!jogar && !jogar.disabled, jogo.id + ': Jogar/Continuar ativo');
    jogar.click();
    const tela = await esperar(() => d.querySelector(jogo.tela),
      jogo.id + ': partida abre');
    ok(!!tela && visivel(tela), jogo.id + ': partida visivel, sem invisivel');
    if (jogo.id === 'memoria') {
      const cont = await esperar(() =>
        botaoTexto(tela, 'Continuar', true), 'memoria: Continuar da fase');
      if (cont) cont.click();
      await dormir(250);
      ok(tela.querySelectorAll('button').length > 8,
        'memoria: cartas na mesa do oceano');
    } else if (jogo.id === 'pedras') {
      ok(texto(tela).includes('De glória em glória') &&
        tela.querySelectorAll('.jpf-casa').length === 40,
        'pedras: fase 1 5 colunas, slogan e grade visiveis');
    } else if (jogo.id === 'quemsoueu') {
      const facil = await esperar(() =>
        botaoTexto(tela, 'Fácil — 4 opções', true), 'quemsoueu: modo facil');
      ok(!!facil && !!botaoTexto(tela, 'Difícil — eu digito', true),
        'quemsoueu: facil 4 opcoes e dificil digitando');
      if (facil) facil.click();
      await dormir(150);
      ok(w.JOGO_QUEMSOUEU_DADOS.personagens.length === 100 &&
        !!tela.querySelector('.jquem-retrato.sombra') &&
        tela.querySelectorAll('.jquem-opcao').length === 4 &&
        !!botaoTexto(tela, 'Narração'),
        'quemsoueu: 100 personagens, sombra, 4 opcoes e narracao');
    } else if (jogo.id === 'mapa') {
      const janela = tela.querySelector('.jmapa-janela');
      const mundo = tela.querySelector('.jmapa-mundo');
      const antes = mundo && mundo.style.transform;
      if (janela) {
        janela.dispatchEvent(new w.MouseEvent('pointerdown',
          { bubbles: true, clientX: 200, clientY: 200, button: 0 }));
        janela.dispatchEvent(new w.MouseEvent('pointermove',
          { bubbles: true, clientX: 150, clientY: 160, button: 0 }));
        janela.dispatchEvent(new w.MouseEvent('pointerup',
          { bubbles: true, clientX: 150, clientY: 160, button: 0 }));
      }
      await dormir(120);
      ok(texto(tela).includes('Jornada da Fé') &&
        tela.querySelectorAll('.jmapa-pino').length === 8 &&
        !!botaoTexto(tela, 'Narração') &&
        !botaoTexto(tela, '←') && !botaoTexto(tela, '→') &&
        mundo && mundo.style.transform !== antes,
        'mapa: Galileia arrastavel sem setas, pinos e narracao');
    } else if (jogo.id === 'carro') {
      ok(!botaoTexto(tela, 'ACELERAR') &&
        !botaoTexto(tela, 'FREIO') &&
        !botaoTexto(tela, 'NITRO') &&
        tela.querySelectorAll('.jcarro-vida span').length === 5 &&
        tela.querySelector('.jcarro-moedas').textContent.trim() === '✦0' &&
        !!tela.querySelector('#jcarro-pause svg') &&
        w.JOGO_CARRO_DADOS.fases.length === 10 &&
        w.JOGO_CARRO_DADOS.estado().terreno.moedas.length === 20,
        'carro: botoes sem escrita, vida 5 espacos, so total, pause e 10 fases');
    } else {
      ok(texto(tela).includes('1 ovelha por cor'),
        'ovelhadoku: regras visuais sempre visiveis');
    }
    const pause = d.getElementById(jogo.pause);
    ok(!!pause, jogo.id + ': pause no HUD');
    if (pause) pause.click();
    const sair = await esperar(() => botaoTexto(tela, 'Sair', true),
      jogo.id + ': Sair no pause');
    ok(!!botaoTexto(tela, 'Continuar', true),
      jogo.id + ': Continuar no Menu Cristao');
    if (sair) sair.click();
    await esperar(() => biblioteca(jogo.id), jogo.id + ': biblioteca volta');
    ok(biblioteca(jogo.id), jogo.id + ': saiu, capa de volta');
    await tocarCapa(jogo.id);
    const voltar2 = d.querySelector('#jogo-tela-conteudo .jogo-tela-voltar');
    ok(!!voltar2, jogo.id + ': reentrou na intro');
    if (voltar2) voltar2.click();
    await dormir(250);
    ok(biblioteca(jogo.id), jogo.id + ': voltar da intro cai na biblioteca');
  }

  // ===== Cartas Biblicas (Estilo Carta) =====
  console.log('\nCartas Biblicas');
  await tocarCapa('cartas');
  const telaCartas = await esperar(() => d.querySelector('.jcartas-tela'),
    'cartas: tela aprovada abre pela capa');
  ok(!!telaCartas && visivel(telaCartas), 'cartas: tela visivel, sem invisivel');
  ok(!!telaCartas.querySelector('.jcartas-arte') &&
     !!botaoTexto(telaCartas, 'Álbum') &&
     !!botaoTexto(telaCartas, 'Baixar'),
    'cartas: arte, Album e Baixar jogo na tela');
  ok(w.JOGO_CARTAS_DADOS.cartas.length === 102 &&
     w.JOGO_CARTAS_DADOS.cartas.filter(c => c.raridade === 'lendaria').length === 3 &&
     w.JOGO_CARTAS_DADOS.cartas.filter(c => c.raridade === 'comum').length === 50,
    'cartas: 100 do album + 2 secretas, 3 lendarias, 50 comuns');
  const abrirAzul = d.getElementById('jcartas-abrir-azul');
  const abrirRoxo = d.getElementById('jcartas-abrir-roxo');
  ok(!!abrirAzul && !abrirAzul.disabled && !!abrirRoxo && !abrirRoxo.disabled,
    'cartas: pacotes Comum e Especiais prontos na primeira vez');
  abrirAzul.click();
  await dormir(1200);
  ok(telaCartas.querySelectorAll('.jcartas-revelada').length === 4,
    'cartas: pacote azul revela 4 cartas');
  const guardarCartas = botaoTexto(telaCartas, 'Guardar no álbum', true);
  if (guardarCartas) guardarCartas.click();
  await dormir(200);
  ok(d.getElementById('jcartas-abrir-azul').disabled &&
     /\d\d:\d\d:\d\d/.test(texto(d.getElementById('jcartas-tempo-azul'))),
    'cartas: cronometro azul 12h rodando depois de abrir');
  const albumCartas = botaoTexto(telaCartas, 'Álbum');
  if (albumCartas) albumCartas.click();
  await dormir(200);
  ok(/Página 1/.test(texto(telaCartas)) &&
     telaCartas.querySelectorAll('.jcartas-grade > *').length === 9,
    'cartas: album pagina 1 com grade de 9');
  const pauseCartas = d.getElementById('jcartas-pause');
  ok(!!pauseCartas, 'cartas: Menu Cristao no topo');
  if (pauseCartas) pauseCartas.click();
  await dormir(150);
  ok(!!botaoTexto(telaCartas, 'Continuar', true) &&
     texto(telaCartas).includes('Menu Cristão'),
    'cartas: Menu Cristao com Continuar');
  const sairCartas = botaoTexto(telaCartas, 'Sair', true);
  if (sairCartas) sairCartas.click();
  await esperar(() => biblioteca('cartas'), 'cartas: biblioteca volta');
  ok(biblioteca('cartas'), 'cartas: saiu, capa de volta');
  await tocarCapa('cartas');
  const telaCartas2 = await esperar(() => d.querySelector('.jcartas-tela'),
    'cartas: reentrou pela capa');
  ok(!!telaCartas2 && visivel(telaCartas2), 'cartas: reentrou na tela aprovada');
  const voltarCartas = telaCartas2.querySelector('.jcartas-circ');
  if (voltarCartas) voltarCartas.click();
  await dormir(250);
  ok(biblioteca('cartas'), 'cartas: voltar cai na biblioteca');

  // ===== Sala: Infiltrado, Desenho, Stop, Uno, Salve a Ovelha =====
  for (const jogo of [
    { id: 'infiltrado', nome: 'Cidadao ou Infiltrado?', tela: '.ji-tela', partida: /Falar|Votar|palavra|Descreva/i },
    { id: 'desenho', nome: 'Que Desenho E Esse?', tela: '.jdes-tela', partida: /Escolha|Desenhe|palpite|lousa/i },
    { id: 'stop', nome: 'Stop Biblico', tela: '.jstop-tela', partida: /TEMA|LETRA|STOP|temas/i },
    { id: 'uno', nome: 'Uno de Jesus', tela: '.juno-tela', partida: /Sua vez|Aguardando|JESUS|monte/i },
    { id: 'salve', nome: 'Salve a Ovelha', tela: '.jsalve-tela', partida: /Erros|letra|palavra/i }
  ]) {
    console.log('\n' + jogo.nome);
    const antes = sb.stats();
    await tocarCapa(jogo.id);
    let tela = await esperar(() => d.querySelector(jogo.tela),
      jogo.id + ': intro de salas abre');
    ok(!!tela && visivel(tela), jogo.id + ': intro visivel pela capa');
    ok(!!botaoTexto(tela, 'Belém') && !!botaoTexto(tela, 'Nazaré'),
      jogo.id + ': salas padrao Belem/Nazare');
    ok(!!botaoTexto(tela, jogo.id === 'salve' ? 'Jogar sozinho' : 'Jogar', true) &&
       !!botaoTexto(tela, 'Baixar'),
      jogo.id + ': Jogar e Baixar na intro');
    if (jogo.id === 'infiltrado' || jogo.id === 'uno') {
      const btnItens = botaoTexto(tela, 'Itens', true);
      ok(!!btnItens, jogo.id + ': botao Itens na intro de sala');
      if (btnItens) btnItens.click();
      const escopoItens = tela.parentElement || tela;
      const itemBio = await esperar(() => botoesEm(escopoItens).find(b =>
        /Ver o que faz:/.test(b.getAttribute('aria-label') || '')),
        jogo.id + ': galeria de itens');
      ok(!!itemBio, jogo.id + ': item tocavel na galeria');
      if (itemBio) itemBio.click();
      await dormir(150);
      ok(/Voltar aos itens/.test(texto(escopoItens)),
        jogo.id + ': tocar no item abre a bio');
      const voltarItens = botaoTexto(escopoItens, 'Voltar aos itens');
      if (voltarItens) voltarItens.click();
      await dormir(120);
      const fecharItens = botaoTexto(escopoItens, 'Fechar', true);
      if (fecharItens) fecharItens.click();
      await dormir(150);
      ok(!!botaoTexto(tela, 'Belém') && !!botaoTexto(tela, 'Itens', true),
        jogo.id + ': fechar itens volta pra intro');
    }
    if (jogo.id === 'salve') {
      ok(texto(tela).includes('Sozinho ou com bots') &&
         !!botaoTexto(tela, '1', true) && !!botaoTexto(tela, '4', true),
        'salve: escolha sozinho/com bots visivel na intro');
      botaoTexto(tela, '1', true).click();
      await dormir(120);
      botaoTexto(tela, 'Jogar sozinho', true).click();
      await esperar(() => jogo.partida.test(texto(tela)) &&
        !/Sozinho ou com bots/.test(texto(tela)),
        'salve: Jogar sozinho entra na partida sem sala', 8000);
      ok(jogo.partida.test(texto(tela)),
        'salve: partida solo na tela, sem cair na sala');
      await sairPeloMenu(tela, jogo.id);
      await tocarCapa(jogo.id);
      tela = await esperar(() => d.querySelector(jogo.tela),
        'salve: reentra na intro depois do solo');
      ok(!!botaoTexto(tela, 'Jogar sozinho', true) &&
         !!botaoTexto(tela, 'Belém'),
        'salve: reentrada mantem sozinho e sala pra escolher');
    }
    const belem = botaoTexto(tela, 'Belém');
    belem.click();
    await esperar(() => /1 de \d+ sentados/.test(texto(tela)),
      jogo.id + ': lobby com mesa');
    ok(/1 de \d+ sentados/.test(texto(tela)),
      jogo.id + ': sentou automatico na mesa redonda');
    const iniciar = await esperar(() =>
      botaoTexto(tela, 'Iniciar partida'), jogo.id + ': Iniciar partida', 8000);
    ok(!!iniciar && !iniciar.disabled,
      jogo.id + ': anfitriao pode iniciar (sem congelar)');
    if (iniciar) iniciar.click();
    await esperar(() => jogo.partida.test(texto(tela)) &&
      !/Iniciar partida/.test(texto(tela)), jogo.id + ': partida comeca', 8000);
    ok(jogo.partida.test(texto(tela)), jogo.id + ': partida na tela');
    await sairPeloMenu(tela, jogo.id);
    await dormir(150);
    const depois = sb.stats();
    ok(depois.tracks - antes.tracks <= 14,
      jogo.id + ': presenca sem loop (tracks ' +
      (depois.tracks - antes.tracks) + ')');
    ok(!depois.canais.some(c => c.startsWith(jogo.id + '-')),
      jogo.id + ': canais do jogo fechados ao sair');
    await tocarCapa(jogo.id);
    const tela2 = await esperar(() => d.querySelector(jogo.tela),
      jogo.id + ': reentra na intro');
    const voltar = botoesEm(tela2).find(b =>
      (b.getAttribute('aria-label') || '') === 'Voltar');
    ok(!!voltar && !!voltar.querySelector('svg'),
      jogo.id + ': seta de voltar SVG na intro');
    if (voltar) voltar.click();
    await esperar(() => biblioteca(jogo.id),
      jogo.id + ': voltar cai na biblioteca');
    ok(biblioteca(jogo.id), jogo.id + ': reentrada e saida limpas');
  }

  ok(erros.length === 0, 'sem erros de script' +
    (erros.length ? ': ' + erros.slice(0, 3).join(' | ') : ''));
  console.log('\n' + (falhas ? falhas + ' FALHA(S)' :
    'TODOS OS 12 ATIVOS + TELA GAMER JESUS: capa -> intro -> partida -> sair -> reentrar OK'));
  process.exit(falhas ? 1 : 0);
}
main().catch(e => { console.error(e); process.exit(1); });
