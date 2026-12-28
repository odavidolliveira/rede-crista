// Teste repetível de entrada e saída dos 7 jogos do Arcade,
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
        new Proxy({}, { get: (t, p) => p === 'canvas' ? null : (() => {}), set: () => true });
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
  // Stop interditado nao carrega: capa/intro sao do index.
  for (const f of ['jogo-memoria.js', 'jogo-infiltrado.js',
    'jogo-ovelhadoku.js', 'jogo-desenho.js', 'jogo-uno.js',
    'jogo-salve.js'])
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
    !d.querySelector('.jm-tela,.ji-tela,.jo-tela,.jdes-tela,' +
      '.jstop-tela,.juno-tela,.jsalve-tela');

  async function trazerCapa(id) {
    const card = await esperar(() =>
      d.querySelector('.jogo-tile[data-jogo="' + id + '"]'), 'capa ' + id);
    if (!card) return null;
    const caixa = card.parentElement;
    const capas = [...caixa.querySelectorAll('.jogo-tile[data-jogo]')];
    const alvo = capas.findIndex(c => c.dataset.jogo === id);
    const sufixo = caixa.id.includes('manutencao') ? '-manutencao' : '';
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

  // ===== Solo: Casais da Arca e OvelhaDoku (referencia) =====
  for (const jogo of [
    { id: 'memoria', nome: 'Casais da Arca', tela: '.jm-tela', pause: 'jm-pause' },
    { id: 'ovelhadoku', nome: 'OvelhaDoku', tela: '.jo-tela', pause: 'jo-pause' }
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

  // ===== Sala: Infiltrado, Desenho, Uno, Salve a Ovelha =====
  for (const jogo of [
    { id: 'infiltrado', nome: 'Cidadao ou Infiltrado?', tela: '.ji-tela', partida: /Falar|Votar|palavra|Descreva/i },
    { id: 'desenho', nome: 'Que Desenho E Esse?', tela: '.jdes-tela', partida: /Escolha|Desenhe|palpite|lousa/i },
    { id: 'uno', nome: 'Uno de Jesus', tela: '.juno-tela', partida: /Sua vez|Aguardando|JESUS|monte/i },
    { id: 'salve', nome: 'Salve a Ovelha', tela: '.jsalve-tela', partida: /Erros|letra|palavra/i }
  ]) {
    console.log('\n' + jogo.nome);
    const antes = sb.stats();
    await tocarCapa(jogo.id);
    const tela = await esperar(() => d.querySelector(jogo.tela),
      jogo.id + ': intro de salas abre');
    ok(!!tela && visivel(tela), jogo.id + ': intro visivel pela capa');
    ok(!!botaoTexto(tela, 'Belém') && !!botaoTexto(tela, 'Nazaré'),
      jogo.id + ': salas padrao Belem/Nazare');
    ok(!!botaoTexto(tela, 'Jogar', true) && !!botaoTexto(tela, 'Baixar'),
      jogo.id + ': Jogar e Baixar na intro');
    const belem = botaoTexto(tela, 'Belém');
    belem.click();
    await esperar(() => /sentados/.test(texto(tela)),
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

  // ===== Stop interditado =====
  console.log('\nStop Biblico (interditado)');
  ok(typeof w.iniciarJogoStop === 'undefined',
    'stop: arquivo nem carrega em manutencao');
  await tocarCapa('stop');
  const introStop = d.getElementById('jogo-tela-conteudo');
  ok(visivel(introStop) &&
    !!introStop.querySelector('.jogo-tela-heroi img, .jogo-tela-heroi svg'),
    'stop: intro fica visivel pela capa');
  const jogarStop = botaoTexto(introStop, 'Em manutenção', true);
  ok(!!jogarStop && jogarStop.disabled,
    'stop: Jogar vira Em manutencao desabilitado');
  const baixarStop = botaoTexto(introStop, 'Baixar jogo · em manutenção', true);
  ok(!!baixarStop && baixarStop.disabled,
    'stop: Baixar visivel sem funcionar');
  ok(!botaoTexto(introStop, 'Belém'),
    'stop: nenhuma sala pra entrar/trav ar'.replace('trav ar', 'travar'));
  const voltarStop = introStop.querySelector('.jogo-tela-voltar');
  ok(!!voltarStop && !!voltarStop.querySelector('svg'),
    'stop: seta de voltar SVG');
  if (voltarStop) voltarStop.click();
  await dormir(250);
  ok(biblioteca('stop'), 'stop: saiu pra biblioteca');
  await tocarCapa('stop');
  ok(visivel(d.getElementById('jogo-tela-conteudo')),
    'stop: reentrou na intro interditada');
  const voltarStop2 =
    d.querySelector('#jogo-tela-conteudo .jogo-tela-voltar');
  if (voltarStop2) voltarStop2.click();
  await dormir(250);
  ok(biblioteca('stop'), 'stop: saiu de novo, sem travar');

  ok(erros.length === 0, 'sem erros de script' +
    (erros.length ? ': ' + erros.slice(0, 3).join(' | ') : ''));
  console.log('\n' + (falhas ? falhas + ' FALHA(S)' :
    'TODOS OS 7: capa -> intro -> partida -> sair -> reentrar OK'));
  process.exit(falhas ? 1 : 0);
}
main().catch(e => { console.error(e); process.exit(1); });
