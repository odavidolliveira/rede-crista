// ===== Bíblia em 365 dias + Diário-livro (pacote pendente, NÃO publicado) =====
// Pedido do David (27/12/2026), esboço aprovado:
// A) "Leia a Bíblia em 365 dias!" na aba Bíblia (pra baixo): gabarito
//    com o texto do dia (plano determinístico pelos 66 livros,
//    ~3-4 capítulos/dia), calendário completando (marcar dia lido),
//    barra de progresso, prova final (quiz) -> certificado
//    baixável (layout padrão igual ao do Enem:
//    slogan e data sempre no mesmo lugar; antes de gerar, um
//    bloco pede o nome e o certificado sai com ele) e botão da
//    camisa 2027 (P/M/G/GG, sem preco na tela) liberada só com
//    certificado; arte entra depois ("Arte em breve", criador
//    adiciona pelo +; imagem adicionada expande com X e setas).
// B) Diário dela: abre por cima da aba atual com efeito de livro
//    (sobe e abre; fecha e desce), folhas virando, zoom, teclado
//    removível (mostrar/esconder área de escrever), fita 🎀,
//    caneta com brilho, marca-textos, tema na cor escolhida.
//    Reusa o Diário existente (rc_diario/diarioNuvem via
//    minhasEntradasDiario/adicionarAoDiario); só as decorações do
//    livro (tema, fita, marca-texto, brilho) vão numa chave nova
//    por conta: rc_diario_livro. Progresso dos 365: chave nova
//    rc_biblia365, por conta (chaveProgresso), neste aparelho.
//    NUNCA zera progresso/horas/cronômetros existentes.
// Leve no A12: só transform/opacity, sem biblioteca externa,
// sem imagem pesada (certificado desenhado em canvas na hora).
(function () {
  'use strict';

  // ---------- lógica pura (testável em node, sem DOM) ----------
  // Capítulos de cada livro, na ordem canônica (66 livros).
  var CAPS = [50,40,27,36,34,24,21,4,31,24,22,25,29,36,10,13,10,42,150,31,12,8,66,52,5,48,12,14,3,9,1,4,7,3,3,3,2,14,4,28,16,24,21,28,16,16,13,6,6,4,4,5,3,6,4,3,1,13,5,5,3,5,1,1,1,22];
  var TOTAL_CAPS = CAPS.reduce(function (a, b) { return a + b; }, 0); // 1189
  var DIAS = 365;
  // A prova (vestibular) só libera ao completar os 365 dias, ou
  // para quem já tem certificado (refazer/ver). Sem atalho.
  var PROVA_LIBERA_AO_COMPLETAR = true;
  var PROVA_PERGUNTAS = 20, PROVA_NOTA_MINIMA = 14; // 70%

  // Capítulo "plano" (0..1188) -> {livro, cap} (cap 0-based).
  var ACUM = [];
  CAPS.reduce(function (a, c) { ACUM.push(a); return a + c; }, 0);
  function capituloDoIndice(idx) {
    var livro = 0;
    while (livro < 65 && ACUM[livro + 1] <= idx) livro++;
    return { livro: livro, cap: idx - ACUM[livro] };
  }
  // Dia do plano (1..365) -> lista de {livro, cap}. Determinístico:
  // fatia os 1189 capítulos em 365 partes iguais (3 ou 4 por dia).
  function planoDoDia(dia) {
    dia = Math.max(1, Math.min(DIAS, dia | 0));
    var ini = Math.floor((dia - 1) * TOTAL_CAPS / DIAS);
    var fim = Math.floor(dia * TOTAL_CAPS / DIAS);
    var lista = [];
    for (var i = ini; i < fim; i++) lista.push(capituloDoIndice(i));
    return lista;
  }
  // Agrupa capítulos seguidos do mesmo livro: "Gênesis 1–3".
  function resumirPlano(lista, nomes) {
    var partes = [];
    lista.forEach(function (c) {
      var u = partes[partes.length - 1];
      if (u && u.livro === c.livro && u.fim === c.cap - 1) u.fim = c.cap;
      else partes.push({ livro: c.livro, ini: c.cap, fim: c.cap });
    });
    return partes.map(function (p) {
      return nomes[p.livro] + ' ' + (p.ini + 1) +
        (p.fim > p.ini ? '–' + (p.fim + 1) : '');
    }).join(' · ');
  }
  function contarLidos(lidos) {
    var n = 0;
    // v82: so marca verdadeira conta. Dado gravado errado
    // (texto/numero no lugar do true) nao vira dia lido nem
    // 100% - e nada e apagado, so o calculo fica honesto.
    for (var d = 1; d <= DIAS; d++) if (lidos && lidos[d] === true) n++;
    return n;
  }
  function provaLiberada(estado, testeCriador) {
    if (!estado) return false;
    if (testeCriador) return true;
    if (estado.certificado) return true;
    return PROVA_LIBERA_AO_COMPLETAR && contarLidos(estado.lidos) >= DIAS;
  }
  // Dia atual do plano a partir da data de início (AAAA-MM-DD).
  function diaAtual(inicio, hoje) {
    if (!inicio) return 1;
    var a = new Date(inicio + 'T12:00:00'), b = new Date(hoje);
    b.setHours(12, 0, 0, 0);
    var diff = Math.round((b - a) / 86400000) + 1;
    return Math.max(1, Math.min(DIAS, diff));
  }
  function dataDoDia(inicio, dia) {
    var d = new Date((inicio || '2027-01-01') + 'T12:00:00');
    d.setDate(d.getDate() + (dia - 1));
    return d;
  }

  var PERGUNTAS = [
    ['Qual é o primeiro livro da Bíblia?', ['Êxodo', 'Gênesis', 'Salmos', 'Mateus'], 1],
    ['Quem construiu a arca por ordem de Deus?', ['Abraão', 'Moisés', 'Noé', 'José'], 2],
    ['Em que dia Deus descansou da criação?', ['Sexto', 'Primeiro', 'Sétimo', 'Terceiro'], 2],
    ['Quem libertou o povo de Israel do Egito?', ['Josué', 'Moisés', 'Samuel', 'Elias'], 1],
    ['Onde Moisés recebeu os Dez Mandamentos?', ['Monte Carmelo', 'Monte Sinai', 'Rio Jordão', 'Belém'], 1],
    ['Quem venceu o gigante Golias?', ['Saul', 'Sansão', 'Davi', 'Gideão'], 2],
    ['Quantos livros tem a Bíblia?', ['40', '73', '12', '66'], 3],
    ['Quantos salmos tem o livro de Salmos?', ['100', '150', '66', '120'], 1],
    ['Quem foi engolido por um grande peixe?', ['Jonas', 'Daniel', 'Jeremias', 'Amós'], 0],
    ['Quem foi lançado na cova dos leões?', ['José', 'Ezequiel', 'Daniel', 'Isaías'], 2],
    ['Onde ficava a força de Sansão?', ['Nos braços', 'No cabelo', 'Na voz', 'Nos olhos'], 1],
    ['Em que cidade Jesus nasceu?', ['Nazaré', 'Jerusalém', 'Belém', 'Cafarnaum'], 2],
    ['Qual foi o primeiro milagre de Jesus?', ['Curar um cego', 'Multiplicar pães', 'Andar sobre as águas', 'Transformar água em vinho'], 3],
    ['Quantos apóstolos Jesus escolheu?', ['10', '12', '7', '70'], 1],
    ['Quem negou Jesus três vezes?', ['João', 'Judas', 'Tomé', 'Pedro'], 3],
    ['Qual é o último livro da Bíblia?', ['Judas', 'Apocalipse', 'Hebreus', 'Malaquias'], 1],
    ['Como Paulo se chamava antes de se converter?', ['Barnabé', 'Silas', 'Saulo', 'Timóteo'], 2],
    ['Qual é o maior mandamento?', ['Não matar', 'Guardar o sábado', 'Amar a Deus de todo o coração', 'Honrar pai e mãe'], 2],
    ['Quem foi vendido pelos irmãos e levado ao Egito?', ['Benjamim', 'José', 'Judá', 'Rúben'], 1],
    ['Em quantos dias Jesus ressuscitou?', ['No terceiro dia', 'No sétimo dia', 'No mesmo dia', 'Depois de 40 dias'], 0],
    ['Quem escreveu a maioria das cartas do Novo Testamento?', ['Pedro', 'João', 'Tiago', 'Paulo'], 3],
    ['Qual torre os homens tentaram construir até o céu?', ['Torre de Babel', 'Torre de Davi', 'Torre de Siloé', 'Torre de Hananel'], 0]
  ];
  // Sorteio determinístico por semente (mesma prova p/ mesma semente).
  function selecionarPerguntas(semente, quantas) {
    var idx = PERGUNTAS.map(function (_, i) { return i; });
    var x = (semente >>> 0) || 1;
    function rnd() { x = (x * 1103515245 + 12345) & 0x7fffffff; return x / 0x7fffffff; }
    for (var i = idx.length - 1; i > 0; i--) {
      var j = Math.floor(rnd() * (i + 1)), t = idx[i]; idx[i] = idx[j]; idx[j] = t;
    }
    return idx.slice(0, quantas || PROVA_PERGUNTAS).map(function (i) {
      var p = PERGUNTAS[i];
      return { pergunta: p[0], opcoes: p[1], certa: p[2] };
    });
  }
  function corrigirProva(perguntas, respostas) {
    var acertos = 0;
    perguntas.forEach(function (p, i) { if (respostas[i] === p.certa) acertos++; });
    return { acertos: acertos, total: perguntas.length,
             passou: acertos >= PROVA_NOTA_MINIMA };
  }

  var PURA = { CAPS: CAPS, TOTAL_CAPS: TOTAL_CAPS, DIAS: DIAS,
    PROVA_LIBERA_AO_COMPLETAR: PROVA_LIBERA_AO_COMPLETAR,
    PROVA_PERGUNTAS: PROVA_PERGUNTAS, PROVA_NOTA_MINIMA: PROVA_NOTA_MINIMA,
    planoDoDia: planoDoDia, resumirPlano: resumirPlano,
    contarLidos: contarLidos, provaLiberada: provaLiberada,
    diaAtual: diaAtual, dataDoDia: dataDoDia,
    selecionarPerguntas: selecionarPerguntas, corrigirProva: corrigirProva };
  if (typeof module !== 'undefined' && module.exports) module.exports = PURA;
  if (typeof document === 'undefined') return;
  if (window.RC_B365) return;

  // ---------- armazenamento (chaves novas, por conta) ----------
  var LS_365 = 'rc_biblia365', LS_LIVRO = 'rc_diario_livro';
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
  function estado365() {
    var tudo = ler(LS_365, {});
    var e = tudo[minhaChave()] || {};
    e.lidos = e.lidos || {};
    return e;
  }
  function salvar365(e) {
    var tudo = ler(LS_365, {});
    tudo[minhaChave()] = e;
    gravar(LS_365, tudo);
  }
  function decorLivro() {
    var tudo = ler(LS_LIVRO, {});
    return tudo[minhaChave()] || { tema: '', fita: '', marca: {}, brilho: {} };
  }
  function salvarDecor(d) {
    var tudo = ler(LS_LIVRO, {});
    tudo[minhaChave()] = d;
    gravar(LS_LIVRO, tudo);
  }
  function nomeDaConta() {
    try {
      var c = typeof contaAtual === 'function' ? contaAtual() : null;
      if (c) return c.nome || c.usuario || 'Leitor da Palavra';
    } catch (e) {}
    return 'Leitor da Palavra';
  }
  // David (27/12/2026): a conta criador testa tudo; prova,
  // certificado e camisa liberados so pra ela, sem texto na
  // tela. Usuario comum segue 365 dias -> prova -> certificado.
  function ehContaCriador365() {
    try {
      if (typeof ehCriador === 'function') return !!ehCriador();
      var c = typeof contaAtual === 'function' ? contaAtual() : null;
      return !!c && String(c.usuario || '').replace(/^@/, '')
        .toLowerCase() === 'odavidolliveira';
    } catch (e) { return false; }
  }
  function nomesLivros() {
    return (typeof LIVROS !== 'undefined' && LIVROS.length === 66) ? LIVROS
      : CAPS.map(function (_, i) { return 'Livro ' + (i + 1); });
  }
  function hojeISO() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') +
      '-' + String(d.getDate()).padStart(2, '0');
  }
  function el(tag, classe, texto) {
    var e = document.createElement(tag);
    if (classe) e.className = classe;
    if (texto != null) e.textContent = texto;
    return e;
  }

  // ---------- CSS (variáveis de tema: azul/rosa/dark) ----------
  var css = [
    '.b365{background:linear-gradient(160deg,var(--fundo-suave),var(--cartao) 55%);border:1px solid var(--borda);border-top:4px solid var(--primaria);border-radius:20px;padding:16px 14px;margin:14px 0;color:var(--texto);box-shadow:0 6px 20px rgba(11,47,82,.12)}',
    '.b365-topo{display:flex;align-items:center;gap:8px;flex-wrap:wrap}',
    '.b365-hoje{display:flex;align-items:center;gap:8px;width:100%;box-sizing:border-box;text-align:left;background:var(--cartao);border:1px solid var(--borda);border-radius:14px;padding:12px;margin:10px 0 2px;color:var(--titulo);font:inherit;font-weight:800;font-size:15px;cursor:pointer}',
    '.b365-hoje span{flex:1}',
    '.b365-hoje i{font-style:normal;color:var(--primaria);font-size:18px}',
    '.b365-progresso-linha{display:flex;justify-content:space-between;gap:10px;color:var(--texto-suave);font-size:13px;font-weight:700;margin-top:6px}',
    '.b365-progresso-linha b{color:var(--primaria)}',
    '.b365-item{display:flex;align-items:center;gap:10px;background:var(--fundo-suave);border:1px solid var(--borda);border-radius:14px;padding:12px;margin:8px 0}',
    '.b365-item div{flex:1;min-width:0}',
    '.b365-item b{color:var(--titulo);display:block;font-size:15px}',
    '.b365-item span{color:var(--texto-suave);font-size:13px}',
    '.b365-selo{flex:none;background:var(--fundo-claro);color:var(--primaria);font-size:11.5px;font-weight:900;border-radius:999px;padding:5px 10px;white-space:nowrap}',
    '.b365 h3{color:var(--titulo);font-size:19px;margin:0 0 4px}',
    '.b365 .b365-sub{color:var(--texto-suave);font-size:13.5px;margin:0 0 10px;line-height:1.45}',
    '.b365-barra{height:10px;border-radius:99px;background:var(--fundo-claro);overflow:hidden;margin:8px 0 4px}',
    '.b365-barra i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--primaria),var(--destaque));transition:width .4s ease}',
    '.b365-gabarito{background:var(--fundo-suave);border:1px solid var(--borda);border-radius:14px;padding:12px;margin:10px 0}',
    '.b365-gabarito b{color:var(--titulo);font-size:16px;display:block}',
    '.b365-caps{display:grid;gap:8px;margin:10px 0;align-items:stretch}',
    '.b365-caps.qtd-1{grid-template-columns:1fr}',
    '.b365-caps.qtd-2{grid-template-columns:repeat(2,1fr)}',
    '.b365-caps.qtd-3{grid-template-columns:repeat(3,1fr)}',
    '.b365-caps.qtd-4{grid-template-columns:repeat(2,1fr)}',
    '.b365-caps button{width:100%;height:100%;box-sizing:border-box;display:flex;align-items:center;justify-content:center;text-align:center;background:var(--cartao);color:var(--primaria);border:1px solid var(--borda);border-radius:999px;padding:8px 6px;font:inherit;font-weight:700;font-size:13.5px;line-height:1.2;min-height:48px;cursor:pointer}',
    '.b365-acoes{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:8px;margin-top:10px}',
    '.b365-acoes button{width:100%;box-sizing:border-box;display:flex;align-items:center;justify-content:center;text-align:center;border-radius:999px;padding:10px 14px;font-weight:800;font-size:14.5px;line-height:1.2;min-height:48px}',
    '.b365-principal{background:var(--primaria);color:var(--sobre-primaria);border:0}',
    '.b365-secundario{background:var(--fundo-suave);color:var(--primaria);border:1px solid var(--borda)}',
    '.b365-acoes button:disabled{opacity:.45}',
    '.b365-cal-titulo{color:var(--titulo);font-weight:800;font-size:16px;margin:14px 0 2px}',
    '.b365-mes-fechado{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;box-sizing:border-box;background:var(--fundo-suave);border:1px solid var(--borda);border-radius:14px;padding:13px 14px;margin:8px 0 0;color:var(--titulo);font:inherit;font-weight:800;font-size:15px;text-transform:capitalize;min-height:48px;text-align:left;cursor:pointer}',
    '.b365-mes-qtd{color:var(--texto-suave);font-weight:700;font-size:13px;text-transform:none;white-space:nowrap}',
    '.b365-cal-painel{border:1.5px solid var(--primaria);border-radius:16px;padding:10px 8px 8px;margin:8px 0 0;background:var(--cartao)}',
    '.b365-cal-topo{display:flex;align-items:center;gap:8px}',
    '.b365-cal-seta{flex:none;width:40px;height:40px;border-radius:50%;border:0;background:var(--fundo-suave);color:var(--primaria);font-size:22px;font-weight:800;line-height:1;cursor:pointer}',
    '.b365-cal-seta:disabled{opacity:.3;cursor:default}',
    '.b365-cal-mes{flex:1;background:none;border:0;color:var(--titulo);font:inherit;text-align:center;text-transform:capitalize;padding:2px;cursor:pointer}',
    '.b365-cal-mes b{display:block;font-size:18px}',
    '.b365-cal-mes span{display:block;color:var(--primaria);font-weight:800;font-size:13px}',
    '.b365-cal-semana{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px;margin:8px 0 3px;color:var(--texto-suave);font-size:11px;font-weight:700;text-align:center}',
    '.b365-cal{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px}',
    '.b365-dia{position:relative;width:100%;aspect-ratio:1/1;box-sizing:border-box;display:flex;align-items:center;justify-content:center;border:0;border-radius:50%;background:transparent;color:var(--texto);font-size:12.5px;font-weight:700;line-height:1;padding:0;cursor:pointer}',
    '.b365-dia.lido{background:var(--fundo-claro);color:var(--primaria)}',
    '.b365-dia.lido::after{content:"✓";position:absolute;left:0;right:0;bottom:2px;font-size:8px;font-weight:900;line-height:1;text-align:center;color:var(--primaria)}',
    '.b365-dia.hoje{box-shadow:inset 0 0 0 2px var(--destaque)}',
    '.b365-dia.sel{background:var(--primaria);color:var(--sobre-primaria)}',
    '.b365-dia.sel.lido::after{color:var(--sobre-primaria)}',
    '.b365-dia.fora{display:flex;align-items:center;justify-content:center;color:var(--texto-suave);opacity:.35;cursor:default}',
    '.b365-dia-vazio{width:100%;aspect-ratio:1/1}',
    '.b365-cal-legenda{display:flex;gap:16px;justify-content:center;color:var(--texto-suave);font-size:11.5px;font-weight:700;margin-top:8px}',
    '.b365-cal-carrossel{overflow:hidden;touch-action:pan-y}',
    '.b365-cal-painel.b365-vem-direita{animation:b365VemDireita .28s ease}',
    '.b365-cal-painel.b365-vem-esquerda{animation:b365VemEsquerda .28s ease}',
    '@keyframes b365VemDireita{from{transform:translateX(46px);opacity:.25}to{transform:none;opacity:1}}',
    '@keyframes b365VemEsquerda{from{transform:translateX(-46px);opacity:.25}to{transform:none;opacity:1}}',
    '.b365-cal-contador{color:var(--texto-suave);font-size:12px;font-weight:700;text-align:center;margin-top:2px}',
    '.b365-cal-pontos{display:flex;gap:2px;justify-content:center;flex-wrap:nowrap;margin-top:7px}',
    '.b365-cal-ponto{flex:none;width:16px;height:16px;border:0;border-radius:50%;background:transparent;padding:0;cursor:pointer;display:flex;align-items:center;justify-content:center}',
    '.b365-cal-ponto i{width:6px;height:6px;border-radius:50%;background:var(--borda);display:block}',
    '.b365-cal-ponto.ativo i{background:var(--primaria);width:8px;height:8px}',
    '.b365-leg-sinal{color:var(--primaria);font-style:normal}',
    '.b365-prova-q{background:var(--fundo-suave);border:1px solid var(--borda);border-radius:14px;padding:12px;margin:10px 0}',
    '.b365-prova-q b{color:var(--titulo);display:block;margin-bottom:8px}',
    '.b365-prova-q label{display:flex;gap:8px;align-items:center;padding:8px 6px;border-radius:10px;font-size:15px}',
    '.b365-cert{width:100%;height:auto;border-radius:14px;border:1px solid var(--borda);margin:10px 0;display:block}',
    '.b365-nome-cert{background:var(--fundo-suave);border:1px solid var(--borda);border-radius:14px;padding:12px;margin:10px 0}',
    '.b365-nome-cert label{display:block;color:var(--titulo);font-weight:800;font-size:14.5px;margin-bottom:8px}',
    '.b365-nome-linha{display:flex;flex-wrap:wrap;gap:8px}',
    '.b365-nome-linha input{flex:1 1 220px;min-width:0;box-sizing:border-box;border:1px solid var(--borda);border-radius:999px;padding:10px 16px;background:var(--cartao);color:var(--texto);font:inherit;font-size:16px;min-height:44px}',
    '.b365-nome-linha button{border-radius:999px;padding:10px 18px;font-weight:800;font-size:14.5px;min-height:44px}',
    '.b365-nome-cert .b365-aviso{margin:8px 0 0}',
    '.b365-tamanhos{display:flex;gap:8px;margin:8px 0}',
    '.b365-tamanhos button{flex:1;padding:10px 0;border-radius:12px;border:1px solid var(--borda);background:var(--fundo-suave);color:var(--texto);font-weight:800;min-height:44px}',
    '.b365-tamanhos button.sel{background:var(--primaria);color:var(--sobre-primaria);border-color:var(--primaria)}',
    '.b365-aviso{color:var(--texto-suave);font-size:13px;line-height:1.45}',
    '.b365-camisa-arte{display:block;width:100%;box-sizing:border-box;border:1px solid var(--borda);border-radius:16px;background:linear-gradient(160deg,#12568f,#0b2f52);padding:10px;cursor:pointer}',
    '.b365-camisa-arte svg,.b365-camisa-arte img{display:block;width:100%;height:auto;border-radius:10px}',
    '.b365-arte-breve{display:flex;align-items:center;justify-content:center;min-height:180px;border:1px dashed var(--borda);border-radius:16px;color:var(--texto-suave);font-weight:800;font-size:17px;margin:8px 0}',
    '.b365-mais{width:52px;height:52px;border-radius:50%;border:2px solid #d9a93f;background:var(--cartao);color:var(--titulo);font-size:28px;font-weight:900;line-height:1;cursor:pointer}',
    '.b365-arte-ampliada{position:fixed;inset:0;z-index:999;display:flex;align-items:center;justify-content:center;background:rgba(6,16,30,.88);padding:18px;box-sizing:border-box}',
    '.b365-arte-cartao{position:relative;width:min(440px,100%);max-height:92dvh;background:linear-gradient(160deg,#12568f,#0b2f52);border:2px solid #d9a93f;border-radius:20px;padding:14px;box-sizing:border-box;box-shadow:0 18px 50px rgba(0,0,0,.5)}',
    '.b365-arte-cartao svg,.b365-arte-cartao img{display:block;width:100%;height:auto;max-height:74dvh;object-fit:contain;border-radius:12px}',
    '.b365-arte-fechar{position:absolute;top:-16px;right:-10px;width:44px;height:44px;border-radius:50%;border:2px solid #d9a93f;background:#0b2f52;color:#fff;font-size:20px;font-weight:900;line-height:1;cursor:pointer;z-index:2}',
    '.b365-arte-seta{position:absolute;top:50%;transform:translateY(-50%);width:44px;height:44px;border-radius:50%;border:2px solid #d9a93f;background:rgba(11,47,82,.92);color:#fff;font-size:24px;font-weight:900;line-height:1;cursor:pointer;z-index:2}',
    '.b365-arte-seta.ant{left:-12px}',
    '.b365-arte-seta.prox{right:-12px}',
    '.b365-arte-titulo{color:#fff;font-weight:800;text-align:center;margin:10px 0 0;font-size:15px}',
    // Diário-livro: sobe e abre por cima da aba atual.
    '#rc-diario-livro{position:fixed;inset:0;z-index:90;display:flex;align-items:flex-end;justify-content:center;visibility:hidden}',
    '#rc-diario-livro .dl-fundo{position:absolute;inset:0;background:rgba(10,20,35,.55);opacity:0;transition:opacity .35s ease}',
    '#rc-diario-livro .dl-livro{position:relative;width:min(560px,100%);height:min(94dvh,860px);display:flex;flex-direction:column;border-radius:22px 22px 0 0;padding:14px 14px 10px;box-sizing:border-box;background:var(--dl-capa);color:var(--dl-texto);transform:translateY(105%) scale(.96);transform-origin:50% 100%;transition:transform .45s cubic-bezier(.2,.9,.25,1);box-shadow:0 -12px 40px rgba(0,0,0,.35)}',
    '#rc-diario-livro.aberto{visibility:visible}',
    '#rc-diario-livro.aberto .dl-fundo{opacity:1}',
    '#rc-diario-livro.aberto .dl-livro{transform:none}',
    '#rc-diario-livro{--dl-capa:linear-gradient(160deg,#12568f,#0b2f52);--dl-pagina:#fffdf4;--dl-texto:#1c2c40;--dl-suave:#5a6b80;--dl-acento:#c9a227}',
    '#rc-diario-livro[data-dl-tema="rosa"]{--dl-capa:linear-gradient(160deg,#e573a7,#6d1f4b);--dl-pagina:#fff7fa;--dl-texto:#40202f;--dl-suave:#8a5a70;--dl-acento:#c2185b}',
    '#rc-diario-livro[data-dl-tema="dark"]{--dl-capa:linear-gradient(160deg,#24344a,#101c2a);--dl-pagina:#1d2a3b;--dl-texto:#eef4fb;--dl-suave:#b9c9da;--dl-acento:#e8c766}',
    '#rc-diario-livro[data-dl-tema="dourado"]{--dl-capa:linear-gradient(160deg,#d9a84e,#8a5a1e);--dl-pagina:#fffaf0;--dl-texto:#3d2c10;--dl-suave:#7a6238;--dl-acento:#b07d1e}',
    '.dl-topo{display:flex;align-items:center;gap:8px;color:#fff;padding:2px 2px 10px}',
    '.dl-topo b{flex:1;font-size:17px}',
    '.dl-topo button{flex:none;width:40px;height:40px;border-radius:50%;border:0;background:rgba(255,255,255,.18);color:#fff;font-size:17px;font-weight:800}',
    '.dl-palco{flex:1;min-height:0;perspective:1200px;display:flex}',
    '.dl-pagina{position:relative;flex:1;min-height:0;overflow:auto;background:var(--dl-pagina);color:var(--dl-texto);border-radius:6px 16px 16px 6px;padding:20px 18px 16px 26px;box-sizing:border-box;box-shadow:inset 14px 0 22px -14px rgba(0,0,0,.35);transform-origin:left center;transition:transform .32s ease,opacity .32s ease;line-height:1.65}',
    '.dl-pagina.virando-prox{transform:rotateY(-72deg);opacity:.25}',
    '.dl-pagina.virando-ant{transform:rotateY(38deg) translateX(-14px);opacity:.25}',
    '.dl-pagina .dl-data{color:var(--dl-suave);font-size:.82em;font-weight:700;text-transform:capitalize}',
    '.dl-pagina .dl-ref{color:var(--dl-acento);font-weight:800;margin:6px 0}',
    '.dl-pagina .dl-texto{white-space:pre-wrap;word-break:break-word}',
    '.dl-pagina .dl-texto.marca-amarelo{background:rgba(255,235,120,.75);border-radius:4px}',
    '.dl-pagina .dl-texto.marca-rosa{background:rgba(255,170,205,.65);border-radius:4px}',
    '.dl-pagina .dl-texto.marca-verde{background:rgba(150,235,170,.6);border-radius:4px}',
    '.dl-pagina .dl-texto.marca-azul{background:rgba(150,205,255,.6);border-radius:4px}',
    '.dl-pagina .dl-texto.brilho{text-shadow:0 0 6px rgba(255,215,90,.95),0 0 14px rgba(255,190,60,.55)}',
    '.dl-fita{position:absolute;top:0;right:18px;font-size:26px;filter:drop-shadow(0 3px 3px rgba(0,0,0,.3))}',
    '.dl-ferramentas{display:flex;flex-wrap:wrap;gap:6px;padding:10px 0 4px}',
    '.dl-ferramentas button{border:0;border-radius:999px;padding:8px 12px;background:rgba(255,255,255,.16);color:#fff;font-size:13px;font-weight:700;min-height:38px}',
    '.dl-ferramentas button.ativo{background:#fff;color:#173653}',
    '.dl-cor{width:30px;height:30px;border-radius:50%!important;padding:0!important;border:2px solid rgba(255,255,255,.8)!important}',
    '.dl-escrever{display:none;padding-top:8px}',
    '.dl-escrever.aberta{display:block}',
    '.dl-escrever textarea{width:100%;box-sizing:border-box;min-height:96px;border-radius:14px;border:0;padding:12px;font:inherit;font-size:16px;background:var(--dl-pagina);color:var(--dl-texto)}',
    '.dl-escrever textarea.brilho{text-shadow:0 0 6px rgba(255,215,90,.9)}',
    '.dl-nav{display:flex;align-items:center;gap:8px;padding-top:8px;color:#fff}',
    '.dl-nav button{flex:none;border:0;border-radius:999px;padding:11px 18px;background:rgba(255,255,255,.18);color:#fff;font-weight:800;min-height:44px}',
    '.dl-nav button:disabled{opacity:.35}',
    '.dl-nav span{flex:1;text-align:center;font-size:13.5px;font-weight:700}'
  ].join('\n');
  var estilo = document.createElement('style');
  estilo.textContent = css;
  document.head.appendChild(estilo);

  // ---------- A) Bíblia em 365 dias ----------
  var diaSelecionado = null, provaAtual = null, tamanhoCamisa = '';
  var mesAberto365 = null; // mês do carrossel (null = mês de hoje)
  var mesDirecao365 = 0; // 1 = veio da direita, -1 = da esquerda
  var editandoNomeCertificado = false;


  // Aviso curto dentro da tela, sem alert nativo (David,
  // 27/12/2026: parar com o "github.io diz" no diario/Biblia).
  function avisoTela365(texto) {
    if (typeof window !== 'undefined' && window.avisoTela)
      return window.avisoTela(texto);
    var el = document.createElement('div');
    el.className = 'egg-aviso'; el.textContent = texto;
    el.setAttribute('role', 'status');
    document.body.appendChild(el);
    requestAnimationFrame(function () { el.classList.add('mostra'); });
    setTimeout(function () {
      el.classList.remove('mostra');
      setTimeout(function () { el.remove(); }, 400);
    }, 3400);
  }

  async function abrirCapituloDoPlano(c) {
    try {
      if (typeof carregarBiblia === 'function') await carregarBiblia();
      if (typeof abrirCapitulo === 'function') {
        abrirCapitulo(c.livro, c.cap);
        var alvo = document.getElementById('biblia-conteudo');
        if (alvo && alvo.scrollIntoView)
          alvo.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    } catch (e) {}
    avisoTela365('Não consegui abrir o capítulo. Confira a internet e tente de novo.');
  }

  // LAYOUT PADRÃO dos certificados da Rede (365 dias e Enem
  // bíblico): mesmo desenho e mesmas coordenadas nos dois —
  // slogan sempre em y=590 e data sempre em y=680, sem um ficar
  // embaixo e o outro em cima da linha. Só mudam a conquista,
  // a narrativa, o detalhe, o slogan e o versículo.
  function desenharCertificado(canvas, estado) {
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
    ctx.fillText('Rede Cristã', 540, 128);
    ctx.font = '700 58px Georgia,serif';
    ctx.fillText('Certificado', 540, 202);
    ctx.font = '700 25px Georgia,serif'; ctx.fillStyle = '#8a5a1e';
    ctx.fillText('BÍBLIA EM 365 DIAS', 540, 248);
    ctx.font = '26px Georgia,serif'; ctx.fillStyle = '#40536b';
    ctx.fillText('A Rede Cristã concede a', 540, 302);
    var nome = (estado.certificado && estado.certificado.nome) || nomeDaConta();
    var fonteNome = nome.length > 36 ? 36 : nome.length > 28 ? 42 : 52;
    ctx.font = '700 ' + fonteNome + 'px Georgia,serif';
    ctx.fillStyle = '#12568f';
    ctx.fillText(nome, 540, 372, 920);
    ctx.strokeStyle = '#c9a227'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(280, 394); ctx.lineTo(800, 394); ctx.stroke();
    ctx.font = '27px Georgia,serif'; ctx.fillStyle = '#40536b';
    ctx.fillText('que, de janeiro a dezembro, caminhou dia após dia ' +
      'pelas Escrituras', 540, 444, 920);
    ctx.fillText('e leu a Bíblia inteira em 365 dias, guardando a ' +
      'Palavra no coração.', 540, 486, 920);
    ctx.fillText(estado.certificado && estado.certificado.nota != null
      ? 'Prova final: ' + estado.certificado.nota + ' de ' +
        PROVA_PERGUNTAS + ' acertos.'
      : 'Leitura completa, de janeiro a dezembro.', 540, 534, 920);
    ctx.font = '700 30px Georgia,serif'; ctx.fillStyle = '#8a5a1e';
    ctx.fillText('365 dias com a Palavra', 540, 590, 920);
    ctx.font = 'italic 24px Georgia,serif';
    ctx.fillText('“Lâmpada para os meus pés é a tua palavra.” ' +
      '(Salmos 119:105)', 540, 634, 920);
    var quando = estado.certificado && estado.certificado.data
      ? new Date(estado.certificado.data) : new Date();
    ctx.font = '23px Georgia,serif'; ctx.fillStyle = '#40536b';
    ctx.fillText(quando.toLocaleDateString('pt-BR'), 540, 680);
  }

  // Antes de gerar, um bloco pede o nome: o certificado sai
  // exatamente com o nome preenchido aqui (vem pré-preenchido
  // com o nome da conta, pra pessoa só conferir/corrigir).
  function blocoNomeCertificado(estado) {
    var certificado = estado.certificado || {};
    var caixa = el('div', 'b365-nome-cert');
    var rotulo = el('label', null, 'Nome para o certificado');
    rotulo.htmlFor = 'b365-nome-certificado';
    caixa.appendChild(rotulo);
    var linha = el('div', 'b365-nome-linha');
    var campo = document.createElement('input');
    campo.id = 'b365-nome-certificado';
    campo.type = 'text';
    campo.maxLength = 60;
    campo.autocomplete = 'name';
    campo.placeholder = 'Digite seu nome completo';
    var daConta = nomeDaConta();
    campo.value = certificado.nome ||
      (daConta !== 'Leitor da Palavra' ? daConta : '');
    var gerar = el('button', 'b365-principal',
      certificado.nomeConfirmado ? 'Atualizar certificado'
        : 'Gerar certificado');
    gerar.type = 'button';
    function confirmar() {
      var nome = campo.value.replace(/\s+/g, ' ').trim();
      if (!nome) {
        avisoTela365('Digite o nome que vai sair no certificado.');
        campo.focus();
        return;
      }
      var e = estado365();
      e.certificado = e.certificado || {};
      e.certificado.nome = nome;
      e.certificado.nomeConfirmado = true;
      if (!e.certificado.data)
        e.certificado.data = new Date().toISOString();
      salvar365(e);
      editandoNomeCertificado = false;
      renderizar365();
    }
    gerar.onclick = confirmar;
    campo.onkeydown = function (ev) {
      if (ev.key === 'Enter') { ev.preventDefault(); confirmar(); }
    };
    linha.append(campo, gerar);
    caixa.appendChild(linha);
    return caixa;
  }


  // Camisa: a arte entra depois. Por enquanto so "Arte em
  // breve" para quem ve, e o criador adiciona pelo botao +.
  function artesCamisa(estado) {
    var lista = [];
    ((estado && estado.camisaArtes) || []).forEach(function (img, i) {
      if (img) lista.push({ titulo: 'Arte ' + (i + 1), img: img });
    });
    return lista;
  }
  function noDaArte(arte) {
    if (arte.img) {
      var img = document.createElement('img');
      img.src = arte.img; img.alt = arte.titulo;
      return img;
    }
    return el('div');
  }
  // Expande por cima da tela, estilo visualizando a carta:
  // X para fechar e setas para passar as artes.
  function ampliarArteCamisa(estado, indice) {
    var artes = artesCamisa(estado), atual = indice || 0;
    var fundo = el('div', 'b365-arte-ampliada');
    fundo.setAttribute('role', 'dialog');
    fundo.setAttribute('aria-label', 'Arte da camisa ampliada');
    var cartao = el('div', 'b365-arte-cartao');
    var fechar = el('button', 'b365-arte-fechar', '×');
    fechar.type = 'button';
    fechar.setAttribute('aria-label', 'Fechar');
    var ant = el('button', 'b365-arte-seta ant', '‹');
    ant.type = 'button'; ant.setAttribute('aria-label', 'Arte anterior');
    var prox = el('button', 'b365-arte-seta prox', '›');
    prox.type = 'button'; prox.setAttribute('aria-label', 'Próxima arte');
    var palco = el('div');
    var titulo = el('p', 'b365-arte-titulo');
    function mostrar() {
      atual = (atual + artes.length) % artes.length;
      palco.textContent = '';
      palco.appendChild(noDaArte(artes[atual]));
      titulo.textContent = artes[atual].titulo + ' · ' +
        (atual + 1) + ' de ' + artes.length;
      ant.style.display = prox.style.display =
        artes.length > 1 ? '' : 'none';
    }
    function fecharTudo() {
      document.removeEventListener('keydown', tecla);
      fundo.remove();
    }
    function tecla(ev) {
      if (ev.key === 'Escape') fecharTudo();
      else if (ev.key === 'ArrowLeft') { atual--; mostrar(); }
      else if (ev.key === 'ArrowRight') { atual++; mostrar(); }
    }
    fechar.onclick = fecharTudo;
    ant.onclick = function () { atual--; mostrar(); };
    prox.onclick = function () { atual++; mostrar(); };
    fundo.onclick = function (ev) { if (ev.target === fundo) fecharTudo(); };
    document.addEventListener('keydown', tecla);
    cartao.append(fechar, ant, palco, prox, titulo);
    fundo.appendChild(cartao);
    document.body.appendChild(fundo);
    mostrar();
    fechar.focus();
  }
  // So o perfil do criador adiciona/edita imagem da camisa.
  function botoesArteCriador(estado) {
    var caixa = el('div');
    if (!ehContaCriador365()) return caixa;
    var entrada = document.createElement('input');
    entrada.type = 'file'; entrada.accept = 'image/*';
    entrada.style.display = 'none';
    var modo = 'adicionar';
    entrada.onchange = function () {
      var arquivo = entrada.files && entrada.files[0];
      entrada.value = '';
      if (!arquivo) return;
      var url = URL.createObjectURL(arquivo);
      var img = new Image();
      img.onload = function () {
        URL.revokeObjectURL(url);
        var escala = Math.min(1, 900 / Math.max(img.width, img.height));
        var c = document.createElement('canvas');
        c.width = Math.round(img.width * escala);
        c.height = Math.round(img.height * escala);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        var e = estado365();
        e.camisaArtes = e.camisaArtes || [];
        if (modo === 'editar' && e.camisaArtes.length)
          e.camisaArtes[e.camisaArtes.length - 1] =
            c.toDataURL('image/jpeg', .85);
        else e.camisaArtes.push(c.toDataURL('image/jpeg', .85));
        salvar365(e);
        avisoTela365('Imagem da camisa guardada neste aparelho.');
        renderizar365();
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        avisoTela365('Não consegui abrir essa imagem.');
      };
      img.src = url;
    };
    var acoes = el('div', 'b365-acoes');
    var adicionar = el('button', 'b365-mais', '+');
    adicionar.type = 'button';
    adicionar.setAttribute('aria-label', 'Adicionar imagem da camisa');
    adicionar.onclick = function () { modo = 'adicionar'; entrada.click(); };
    acoes.appendChild(adicionar);
    if ((estado.camisaArtes || []).length) {
      var editar = el('button', 'b365-secundario', 'Editar imagem');
      editar.type = 'button';
      editar.onclick = function () { modo = 'editar'; entrada.click(); };
      acoes.appendChild(editar);
    }
    caixa.append(acoes, entrada);
    return caixa;
  }

  function blocoCertificado(estado) {
    var caixa = el('div');
    var confirmado = !!(estado.certificado &&
      estado.certificado.nomeConfirmado);
    if (!confirmado || editandoNomeCertificado)
      caixa.appendChild(blocoNomeCertificado(estado));
    if (confirmado && !editandoNomeCertificado) {
    var canvas = el('canvas', 'b365-cert');
    canvas.setAttribute('aria-label', 'Certificado de leitura da Bíblia em 365 dias');
    desenharCertificado(canvas, estado);
    caixa.appendChild(canvas);
    var acoes = el('div', 'b365-acoes');
    var baixar = el('button', 'b365-principal', 'Baixar certificado');
    baixar.type = 'button';
    baixar.onclick = function () {
      var a = document.createElement('a');
      a.href = canvas.toDataURL('image/png');
      a.download = 'certificado-biblia-365-dias.png';
      a.click();
    };
    var corrigir = el('button', 'b365-secundario', 'Corrigir nome');
    corrigir.type = 'button';
    corrigir.onclick = function () {
      editandoNomeCertificado = true;
      renderizar365();
    };
    acoes.append(baixar, corrigir);
    caixa.appendChild(acoes);
    }
    // Camisa: só com certificado; sem preco na tela e sem texto
    // explicativo. Arte entra depois: por enquanto "Arte em
    // breve"; so o criador ve o botao + para adicionar.
    caixa.appendChild(el('h3', null, 'Camisa 2027'));
    var artes = artesCamisa(estado);
    if (artes.length) {
      var arteBotao = el('button', 'b365-camisa-arte');
      arteBotao.type = 'button';
      arteBotao.setAttribute('aria-label',
        'Ver a arte da camisa ampliada');
      arteBotao.appendChild(noDaArte(artes[0]));
      arteBotao.onclick = function () { ampliarArteCamisa(estado, 0); };
      caixa.appendChild(arteBotao);
    } else {
      caixa.appendChild(el('div', 'b365-arte-breve', 'Arte em breve'));
    }
    caixa.appendChild(botoesArteCriador(estado));
    var tamanhos = el('div', 'b365-tamanhos');
    ['P', 'M', 'G', 'GG'].forEach(function (t) {
      var b = el('button', tamanhoCamisa === t ? 'sel' : '', t);
      b.type = 'button';
      b.onclick = function () { tamanhoCamisa = t; renderizar365(); };
      tamanhos.appendChild(b);
    });
    caixa.appendChild(tamanhos);
    var camisa = el('button', 'b365-principal',
      'Quero a camisa 2027');
    camisa.type = 'button';
    camisa.onclick = function () {
      if (!tamanhoCamisa) { avisoTela365('Escolha o tamanho da camisa (P, M, G ou GG).'); return; }
      var e = estado365();
      e.camisa = { tamanho: tamanhoCamisa, pedidoEm: new Date().toISOString() };
      salvar365(e);
      avisoTela365('Tamanho ' + tamanhoCamisa + ' guardado! ' +
        'Avisamos você aqui quando a camisa estiver pronta.');
      renderizar365();
    };
    var linha = el('div', 'b365-acoes'); linha.appendChild(camisa);
    caixa.appendChild(linha);
    if (estado.camisa)
      caixa.appendChild(el('p', 'b365-aviso',
        'Tamanho guardado: ' + estado.camisa.tamanho + '.'));
    return caixa;
  }

  function blocoProva(estado) {
    var caixa = el('div');
    caixa.appendChild(el('h3', null, 'Prova final — vestibular'));
    if (!provaLiberada(estado, ehContaCriador365())) {
      var trancada = el('button', 'b365-secundario', 'Prova final (após os 365 dias)');
      trancada.type = 'button'; trancada.disabled = true;
      var l = el('div', 'b365-acoes'); l.appendChild(trancada);
      caixa.appendChild(l);
      return caixa;
    }
    if (!provaAtual) {
      var comecar = el('button', 'b365-principal', 'Começar a prova');
      comecar.type = 'button';
      comecar.onclick = function () {
        provaAtual = selecionarPerguntas(Date.now() % 1000000007);
        renderizar365();
      };
      var l2 = el('div', 'b365-acoes'); l2.appendChild(comecar);
      caixa.appendChild(l2);
      return caixa;
    }
    provaAtual.forEach(function (p, i) {
      var q = el('div', 'b365-prova-q');
      q.appendChild(el('b', null, (i + 1) + '. ' + p.pergunta));
      p.opcoes.forEach(function (op, j) {
        var rotulo = el('label');
        var radio = document.createElement('input');
        radio.type = 'radio'; radio.name = 'b365-q' + i; radio.value = j;
        rotulo.append(radio, document.createTextNode(op));
        q.appendChild(rotulo);
      });
      caixa.appendChild(q);
    });
    var entregar = el('button', 'b365-principal', 'Entregar a prova');
    entregar.type = 'button';
    entregar.onclick = function () {
      var respostas = provaAtual.map(function (_, i) {
        var m = caixa.querySelector('input[name="b365-q' + i + '"]:checked');
        return m ? Number(m.value) : -1;
      });
      if (respostas.indexOf(-1) >= 0)
        avisoTela365('Responda todas as perguntas antes de entregar.'); return;
      var r = corrigirProva(provaAtual, respostas);
      provaAtual = null;
      if (r.passou) {
        var e = estado365();
        e.certificado = { nome: nomeDaConta(), nota: r.acertos,
          data: new Date().toISOString() };
        salvar365(e);
        avisoTela365('Você passou! ' + r.acertos + ' de ' + r.total +
          ' acertos. Seu certificado está aqui embaixo.');
      } else {
        avisoTela365('Você acertou ' + r.acertos + ' de ' + r.total +
          '. Precisa de ' + PROVA_NOTA_MINIMA + '. Respire, revise e tente de novo!');
      }
      renderizar365();
    };
    var l3 = el('div', 'b365-acoes'); l3.appendChild(entregar);
    caixa.appendChild(l3);
    return caixa;
  }

  function renderizar365() {
    var caixa = document.getElementById('biblia-365');
    if (!caixa) return;
    var estado = estado365();
    var nomes = nomesLivros();
    var lidos = contarLidos(estado.lidos);
    var hoje = estado.inicio ? diaAtual(estado.inicio, new Date()) : 1;
    if (!diaSelecionado) diaSelecionado = hoje;
    caixa.innerHTML = '';
    var card = el('div', 'b365');
    var topo365 = el('div', 'b365-topo');
    topo365.appendChild(el('h3', null, 'Leia a Bíblia em 365 dias!'));
    card.appendChild(topo365);
    // Card de destaque (esboco aprovado): Hoje + progresso.
    var planoHoje = planoDoDia(hoje);
    var hojeBtn = el('button', 'b365-hoje');
    hojeBtn.type = 'button';
    var hojeTxt = el('span', null, 'Hoje: ' + resumirPlano(planoHoje, nomes));
    hojeBtn.append(hojeTxt, el('i', null, '›'));
    hojeBtn.onclick = function () {
      diaSelecionado = hoje;
      mesAberto365 = null;
      renderizar365();
      var gab = document.querySelector('#biblia-365 .b365-gabarito');
      if (gab && gab.scrollIntoView)
        gab.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };
    card.appendChild(hojeBtn);
    var barra = el('div', 'b365-barra');
    var dentro = el('i'); dentro.style.width = Math.round(lidos / DIAS * 100) + '%';
    barra.appendChild(dentro);
    card.appendChild(barra);
    var linhaProg = el('div', 'b365-progresso-linha');
    linhaProg.appendChild(el('span', null,
      lidos + ' de 365 dias lidos' +
      (estado.inicio ? ' · hoje é o dia ' + hoje : '')));
    linhaProg.appendChild(el('b', null,
      Math.round(lidos / DIAS * 100) + '%'));
    card.appendChild(linhaProg);

    if (!estado.inicio) {
      var comecar = el('button', 'b365-principal', 'Começar hoje (dia 1)');
      comecar.type = 'button';
      comecar.onclick = function () {
        var e = estado365(); e.inicio = hojeISO(); salvar365(e);
        diaSelecionado = 1; renderizar365();
      };
      var l = el('div', 'b365-acoes'); l.appendChild(comecar);
      card.appendChild(l);
    }

    // Gabarito do dia selecionado.
    var plano = planoDoDia(diaSelecionado);
    var gab = el('div', 'b365-gabarito');
    var dataTxt = estado.inicio
      ? dataDoDia(estado.inicio, diaSelecionado)
          .toLocaleDateString('pt-BR', { day: '2-digit', month: 'long' })
      : '';
    gab.appendChild(el('b', null, 'Dia ' + diaSelecionado +
      (dataTxt ? ' · ' + dataTxt : '') + ' — texto do dia'));
    gab.appendChild(el('p', 'b365-sub', resumirPlano(plano, nomes)));
    var caps = el('div', 'b365-caps qtd-' + plano.length);
    plano.forEach(function (c) {
      var b = el('button', null, nomes[c.livro] + ' ' + (c.cap + 1));
      b.type = 'button';
      b.onclick = function () { abrirCapituloDoPlano(c); };
      caps.appendChild(b);
    });
    gab.appendChild(caps);
    var acoes = el('div', 'b365-acoes');
    var abrir = el('button', 'b365-principal', 'Abrir o texto do dia');
    abrir.type = 'button';
    abrir.onclick = function () { abrirCapituloDoPlano(plano[0]); };
    var marcar = el('button', 'b365-secundario',
      estado.lidos[diaSelecionado] ? '✓ Dia lido (desmarcar)' : 'Marcar dia como lido');
    marcar.type = 'button';
    marcar.onclick = function () {
      var e = estado365();
      if (!e.inicio) e.inicio = hojeISO();
      if (e.lidos[diaSelecionado]) delete e.lidos[diaSelecionado];
      else e.lidos[diaSelecionado] = true;
      salvar365(e); renderizar365();
      // Continue lendo mede os dias marcados: atualiza na hora.
      try {
        if (typeof renderizarContinuarLendo === 'function')
          renderizarContinuarLendo();
      } catch (err) {}
    };
    acoes.append(abrir, marcar);
    gab.appendChild(acoes);
    var diarioLeitura = el('button', 'b365-secundario',
      'Meu diário — reflexão do dia');
    diarioLeitura.type = 'button';
    diarioLeitura.onclick = function () { abrirDiarioLivro(); };
    var ld0 = el('div', 'b365-acoes'); ld0.appendChild(diarioLeitura);
    gab.appendChild(ld0);
    card.appendChild(gab);

    // Calendário em CARROSSEL mês a mês (v81): um mês por
    // vez, setas ‹ › e passe o dedo pra trocar de mês, ponto
    // embaixo do dia lido, círculo no dia de hoje. Tocar num
    // dia escolhe o texto dele SEM fechar o calendário nem
    // trocar de mês; o progresso (lidos/inicio) não muda.
    var inicio = estado.inicio || hojeISO();
    var meses = [];
    for (var dia = 1; dia <= DIAS; dia++) {
      var d = dataDoDia(inicio, dia);
      var chaveMes = d.getFullYear() * 12 + d.getMonth();
      var ultimo = meses[meses.length - 1];
      if (!ultimo || ultimo.chave !== chaveMes) {
        ultimo = { chave: chaveMes, ano: d.getFullYear(), mes: d.getMonth(),
          nome: d.toLocaleDateString('pt-BR', { month: 'long' }), dias: {} };
        meses.push(ultimo);
      }
      ultimo.dias[d.getDate()] = dia;
    }
    if (mesAberto365 == null || mesAberto365 < 0 ||
        mesAberto365 >= meses.length) {
      var ref = dataDoDia(inicio, estado.inicio ? hoje : diaSelecionado);
      var chaveRef = ref.getFullYear() * 12 + ref.getMonth();
      mesAberto365 = 0;
      meses.forEach(function (m, i) {
        if (m.chave === chaveRef) mesAberto365 = i;
      });
    }
    card.appendChild(el('div', 'b365-cal-titulo', 'Calendário'));
    var idx = mesAberto365;
    var m = meses[idx];
    var totalMes = new Date(m.ano, m.mes + 1, 0).getDate();
    function irMes(novoIdx) {
      if (novoIdx < 0 || novoIdx >= meses.length || novoIdx === idx) return;
      mesDirecao365 = novoIdx > idx ? 1 : -1;
      mesAberto365 = novoIdx;
      var y = window.scrollY || 0;
      renderizar365();
      try { window.scrollTo(0, y); } catch (e) {}
    }
    var carrossel = el('div', 'b365-cal-carrossel');
    var painel = el('div', 'b365-cal-painel' +
      (mesDirecao365 > 0 ? ' b365-vem-direita' :
       mesDirecao365 < 0 ? ' b365-vem-esquerda' : ''));
    mesDirecao365 = 0;
    var topo = el('div', 'b365-cal-topo');
    var ant = el('button', 'b365-cal-seta', '‹');
    ant.type = 'button';
    ant.title = 'Mês anterior';
    ant.setAttribute('aria-label', 'Mês anterior');
    ant.disabled = idx === 0;
    ant.onclick = function () { irMes(idx - 1); };
    var tituloMes = el('div', 'b365-cal-mes');
    tituloMes.append(el('b', null, m.nome),
      el('span', null, String(m.ano)));
    var prox = el('button', 'b365-cal-seta', '›');
    prox.type = 'button';
    prox.title = 'Próximo mês';
    prox.setAttribute('aria-label', 'Próximo mês');
    prox.disabled = idx === meses.length - 1;
    prox.onclick = function () { irMes(idx + 1); };
    topo.append(ant, tituloMes, prox);
    painel.appendChild(topo);
    painel.appendChild(el('div', 'b365-cal-contador',
      'Mês ' + (idx + 1) + ' de ' + meses.length));
    var semana = el('div', 'b365-cal-semana');
    ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].forEach(function (s) {
      semana.appendChild(el('span', null, s));
    });
    painel.appendChild(semana);
    var grade = el('div', 'b365-cal');
    var desloc = new Date(m.ano, m.mes, 1).getDay();
    for (var v = 0; v < desloc; v++)
      grade.appendChild(el('span', 'b365-dia-vazio'));
    for (var diaMes = 1; diaMes <= totalMes; diaMes++) {
      (function (diaMesFixo) {
        var diaPlano = m.dias[diaMesFixo];
        if (!diaPlano) {
          grade.appendChild(el('span', 'b365-dia fora',
            String(diaMesFixo)));
          return;
        }
        var b = el('button', 'b365-dia' +
          (estado.lidos[diaPlano] ? ' lido' : '') +
          (estado.inicio && diaPlano === hoje ? ' hoje' : '') +
          (diaPlano === diaSelecionado ? ' sel' : ''),
          String(diaMesFixo));
        b.type = 'button';
        b.title = 'Dia ' + diaPlano + ' · ' +
          resumirPlano(planoDoDia(diaPlano), nomes);
        b.setAttribute('aria-label', b.title);
        b.onclick = function () {
          // Escolhe o texto e fica no mesmo mês, sem fechar.
          diaSelecionado = diaPlano;
          mesAberto365 = idx;
          var y = window.scrollY || 0;
          renderizar365();
          try { window.scrollTo(0, y); } catch (e) {}
        };
        grade.appendChild(b);
      })(diaMes);
    }
    painel.appendChild(grade);
    var legenda = el('div', 'b365-cal-legenda');
    var legLido = el('span');
    legLido.append(el('i', 'b365-leg-sinal', '●'),
      document.createTextNode(' Dia lido'));
    var legHoje = el('span');
    legHoje.append(el('i', 'b365-leg-sinal', '○'),
      document.createTextNode(' Hoje'));
    legenda.append(legLido, legHoje);
    painel.appendChild(legenda);
    var pontos = el('div', 'b365-cal-pontos');
    meses.forEach(function (mm, i) {
      var ponto = el('button', 'b365-cal-ponto' +
        (i === idx ? ' ativo' : ''));
      ponto.type = 'button';
      ponto.title = mm.nome + ' de ' + mm.ano;
      ponto.setAttribute('aria-label', 'Ir para ' + ponto.title);
      ponto.appendChild(el('i'));
      ponto.onclick = function () { irMes(i); };
      pontos.appendChild(ponto);
    });
    painel.appendChild(pontos);
    // Passe o dedo: arrastar pro lado troca de mês; o clique
    // que o navegador dispara no fim do arrasto é ignorado
    // pra não escolher um dia sem querer.
    var toqueX = null, toqueY = null, arrastouEm = 0;
    painel.addEventListener('touchstart', function (ev) {
      var t = ev.changedTouches && ev.changedTouches[0];
      toqueX = t ? t.clientX : null;
      toqueY = t ? t.clientY : null;
    }, { passive: true });
    painel.addEventListener('touchend', function (ev) {
      var t = ev.changedTouches && ev.changedTouches[0];
      if (!t || toqueX == null) return;
      var dx = t.clientX - toqueX, dy = t.clientY - toqueY;
      toqueX = toqueY = null;
      if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
      arrastouEm = Date.now();
      irMes(idx + (dx < 0 ? 1 : -1));
    }, { passive: true });
    painel.addEventListener('click', function (ev) {
      if (Date.now() - arrastouEm < 400) {
        ev.preventDefault(); ev.stopPropagation();
      }
    }, true);
    carrossel.appendChild(painel);
    card.appendChild(carrossel);

    card.appendChild(blocoProva(estado));
    if (estado.certificado || ehContaCriador365())
      card.appendChild(blocoCertificado(estado));
    else {
      // Recompensas do esboco, sem prometer o que nao existe:
      // certificado e real (ao passar na prova); camisa so com
      // certificado e ainda em breve (sem checkout agora).
      [['Certificado', 'No final'],
       ['Camisa 2027', 'Em breve']]
        .forEach(function (item) {
          var linha = el('div', 'b365-item');
          var textos = el('div');
          textos.appendChild(el('b', null, item[0]));
          linha.append(textos, el('span', 'b365-selo', item[1]));
          card.appendChild(linha);
        });
    }
    caixa.appendChild(card);
  }

  // ---------- B) Diário-livro (por cima da aba atual) ----------
  var livroEl = null, paginaAtual = 0, zoomDiario = 16, escrevendo = false;
  var canetaBrilho = false;

  function entradasDiario() {
    try {
      if (typeof minhasEntradasDiario === 'function')
        return minhasEntradasDiario().slice().reverse(); // antiga -> nova
    } catch (e) {}
    return [];
  }
  // Páginas = entradas do diário existente + página de hoje (escrever).
  function paginasDiario() {
    var lista = entradasDiario().map(function (e) {
      return { id: String(e.id), referencia: e.referencia || '',
        texto: e.texto || '', nota: e.nota || '', criadoEm: e.criadoEm || '' };
    });
    lista.push({ id: 'hoje', referencia: '', texto: '', nota: '',
      criadoEm: new Date().toISOString(), hoje: true });
    return lista;
  }

  function montarLivro() {
    if (livroEl) return livroEl;
    livroEl = el('div'); livroEl.id = 'rc-diario-livro';
    livroEl.setAttribute('role', 'dialog');
    livroEl.setAttribute('aria-label', 'Meu diário');
    var fundo = el('div', 'dl-fundo');
    fundo.onclick = fecharDiarioLivro;
    var livro = el('div', 'dl-livro');
    var topo = el('div', 'dl-topo');
    topo.appendChild(el('b', null, 'Meu diário'));
    var menos = el('button', null, 'A−'); menos.type = 'button';
    menos.title = 'Diminuir a letra';
    menos.onclick = function () { zoomDiario = Math.max(13, zoomDiario - 1); desenharPagina(); };
    var mais = el('button', null, 'A+'); mais.type = 'button';
    mais.title = 'Aumentar a letra';
    mais.onclick = function () { zoomDiario = Math.min(24, zoomDiario + 1); desenharPagina(); };
    var fechar = el('button', null, '✕'); fechar.type = 'button';
    fechar.title = 'Fechar o diário';
    fechar.onclick = fecharDiarioLivro;
    topo.append(menos, mais, fechar);
    var palco = el('div', 'dl-palco');
    var pagina = el('div', 'dl-pagina'); pagina.id = 'dl-pagina';
    palco.appendChild(pagina);
    var ferramentas = el('div', 'dl-ferramentas'); ferramentas.id = 'dl-ferramentas';
    var escrever = el('div', 'dl-escrever'); escrever.id = 'dl-escrever';
    var area = document.createElement('textarea'); area.id = 'dl-area';
    area.placeholder = 'O que Deus falou com você hoje?';
    var guardar = el('button', null, 'Guardar nesta página');
    guardar.type = 'button';
    guardar.style.cssText = 'margin-top:8px;border:0;border-radius:999px;' +
      'padding:11px 18px;background:#fff;color:#173653;font-weight:800;min-height:44px';
    // Sem alerta nativo (David, 27/12/2026): vazio, o botao
    // fica apagado e nao guarda; escreveu, acende.
    function conferirGuardar() {
      var vazio = !area.value.trim();
      guardar.disabled = vazio;
      guardar.style.opacity = vazio ? '.45' : '';
    }
    area.addEventListener('input', conferirGuardar);
    conferirGuardar();
    guardar.onclick = async function () {
      var texto = area.value.trim();
      if (!texto) return;
      if (typeof adicionarAoDiario !== 'function')
        avisoTela365('Diário indisponível agora. Tente de novo.'); return;
      if (await adicionarAoDiario('', '', texto)) {
        area.value = ''; conferirGuardar();
        try {
          if (typeof carregarMarcacoesDiario === 'function')
            await carregarMarcacoesDiario();
        } catch (e) {}
        paginaAtual = paginasDiario().length - 2; // página recém-guardada
        desenharPagina();
      }
    };
    escrever.append(area, guardar);
    var nav = el('div', 'dl-nav');
    var ant = el('button', null, '← Anterior'); ant.type = 'button';
    ant.id = 'dl-ant'; ant.onclick = function () { virarPagina(-1); };
    var contador = el('span'); contador.id = 'dl-contador';
    var prox = el('button', null, 'Próxima →'); prox.type = 'button';
    prox.id = 'dl-prox'; prox.onclick = function () { virarPagina(1); };
    nav.append(ant, contador, prox);
    livro.append(topo, palco, ferramentas, escrever, nav);
    livroEl.append(fundo, livro);
    document.body.appendChild(livroEl);
    // Arrastar pro lado vira a folha.
    var x0 = null;
    pagina.addEventListener('touchstart', function (ev) {
      x0 = ev.touches[0].clientX;
    }, { passive: true });
    pagina.addEventListener('touchend', function (ev) {
      if (x0 == null) return;
      var dx = ev.changedTouches[0].clientX - x0; x0 = null;
      if (dx < -45) virarPagina(1);
      else if (dx > 45) virarPagina(-1);
    }, { passive: true });
    return livroEl;
  }

  function temaPadraoDiario() {
    var t = document.body.getAttribute('data-tema');
    return t === 'feminino' ? 'rosa' : t === 'dark' ? 'dark' : 'azul';
  }

  function desenharFerramentas(pagina) {
    var caixa = document.getElementById('dl-ferramentas');
    if (!caixa) return;
    caixa.innerHTML = '';
    var decor = decorLivro();
    var teclado = el('button', escrevendo ? 'ativo' : '',
      escrevendo ? '⌨ Esconder teclado' : '⌨ Escrever');
    teclado.type = 'button';
    teclado.onclick = function () {
      escrevendo = !escrevendo;
      document.getElementById('dl-escrever')
        .classList.toggle('aberta', escrevendo);
      if (escrevendo) document.getElementById('dl-area').focus();
      desenharPagina();
    };
    caixa.appendChild(teclado);
    var fita = el('button', decor.fita === pagina.id ? 'ativo' : '', '🎀 Fita');
    fita.type = 'button'; fita.title = 'Marcar esta página com a fita';
    fita.onclick = function () {
      var d = decorLivro();
      d.fita = d.fita === pagina.id ? '' : pagina.id;
      salvarDecor(d); desenharPagina();
    };
    caixa.appendChild(fita);
    var brilho = el('button', canetaBrilho ? 'ativo' : '', '✨ Caneta com brilho');
    brilho.type = 'button';
    brilho.onclick = function () {
      canetaBrilho = !canetaBrilho;
      document.getElementById('dl-area')
        .classList.toggle('brilho', canetaBrilho);
      if (!pagina.hoje) {
        var d = decorLivro();
        if (canetaBrilho) d.brilho[pagina.id] = true;
        else delete d.brilho[pagina.id];
        salvarDecor(d);
      }
      desenharPagina();
    };
    caixa.appendChild(brilho);
    // Marca-textos especiais.
    [['amarelo', '#ffe978'], ['rosa', '#ffadd1'],
     ['verde', '#96eba9'], ['azul', '#96cdff']].forEach(function (par) {
      var b = el('button', 'dl-cor'); b.type = 'button';
      b.style.background = par[1];
      b.title = 'Marca-texto ' + par[0];
      b.setAttribute('aria-label', b.title);
      b.onclick = function () {
        if (pagina.hoje) { avisoTela365('Guarde a página primeiro, depois marque.'); return; }
        var d = decorLivro();
        if (d.marca[pagina.id] === par[0]) delete d.marca[pagina.id];
        else d.marca[pagina.id] = par[0];
        salvarDecor(d); desenharPagina();
      };
      caixa.appendChild(b);
    });
    // Tema do diário na cor escolhida.
    [['azul', 'Azul'], ['rosa', 'Rosa'], ['dark', 'Dark'],
     ['dourado', 'Dourado']].forEach(function (par) {
      var b = el('button', (decor.tema || temaPadraoDiario()) === par[0]
        ? 'ativo' : '', par[1]);
      b.type = 'button';
      b.onclick = function () {
        var d = decorLivro(); d.tema = par[0]; salvarDecor(d);
        livroEl.setAttribute('data-dl-tema', par[0]);
        desenharPagina();
      };
      caixa.appendChild(b);
    });
  }

  function desenharPagina() {
    var paginas = paginasDiario();
    paginaAtual = Math.max(0, Math.min(paginas.length - 1, paginaAtual));
    var pagina = paginas[paginaAtual];
    var decor = decorLivro();
    var caixa = document.getElementById('dl-pagina');
    if (!caixa) return;
    caixa.style.fontSize = zoomDiario + 'px';
    caixa.innerHTML = '';
    if (decor.fita === pagina.id)
      caixa.appendChild(el('div', 'dl-fita', '🎀'));
    var quando = pagina.criadoEm ? new Date(pagina.criadoEm) : null;
    caixa.appendChild(el('div', 'dl-data', pagina.hoje
      ? 'Hoje — página nova'
      : (quando && !isNaN(quando)
          ? quando.toLocaleDateString('pt-BR',
              { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' })
          : '')));
    if (pagina.referencia)
      caixa.appendChild(el('div', 'dl-ref', pagina.referencia));
    var marca = decor.marca[pagina.id];
    var brilha = !!decor.brilho[pagina.id] || (pagina.hoje && canetaBrilho);
    var corpo = [pagina.texto ? '“' + pagina.texto + '”' : '', pagina.nota]
      .filter(Boolean).join('\n\n');
    var texto = el('div', 'dl-texto' +
      (marca ? ' marca-' + marca : '') + (brilha ? ' brilho' : ''),
      corpo || (pagina.hoje
        ? 'Toque em “⌨ Escrever” e conte o que Deus falou com você hoje. ' +
          'Suas anotações, esboços e devocionais ficam guardados aqui, ' +
          'página por página.'
        : ''));
    caixa.appendChild(texto);
    caixa.scrollTop = 0;
    document.getElementById('dl-contador').textContent =
      'Página ' + (paginaAtual + 1) + ' de ' + paginas.length;
    document.getElementById('dl-ant').disabled = paginaAtual === 0;
    document.getElementById('dl-prox').disabled =
      paginaAtual === paginas.length - 1;
    desenharFerramentas(pagina);
  }

  function virarPagina(sentido) {
    var paginas = paginasDiario();
    var destino = paginaAtual + sentido;
    if (destino < 0 || destino >= paginas.length) return;
    var caixa = document.getElementById('dl-pagina');
    caixa.classList.add(sentido > 0 ? 'virando-prox' : 'virando-ant');
    setTimeout(function () {
      paginaAtual = destino;
      desenharPagina();
      caixa.classList.remove('virando-prox', 'virando-ant');
    }, 170);
  }

  function abrirDiarioLivro() {
    montarLivro();
    var decor = decorLivro();
    livroEl.setAttribute('data-dl-tema', decor.tema || temaPadraoDiario());
    // Abre na página da fita; sem fita, na página de hoje.
    var paginas = paginasDiario();
    var idxFita = paginas.findIndex(function (p) { return p.id === decor.fita; });
    paginaAtual = idxFita >= 0 ? idxFita : paginas.length - 1;
    desenharPagina();
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        livroEl.classList.add('aberto');
      });
    });
    try {
      if (typeof carregarMarcacoesDiario === 'function')
        carregarMarcacoesDiario().then(function () {
          if (livroEl.classList.contains('aberto')) desenharPagina();
        });
    } catch (e) {}
  }
  function fecharDiarioLivro() {
    if (!livroEl) return;
    escrevendo = false;
    var esc = document.getElementById('dl-escrever');
    if (esc) esc.classList.remove('aberta');
    livroEl.classList.remove('aberto'); // desce e esconde
  }

  window.RC_B365 = { renderizar: renderizar365,
    abrirDiario: abrirDiarioLivro, fecharDiario: fecharDiarioLivro,
    pura: PURA };
  if (document.readyState === 'loading')
    document.addEventListener('DOMContentLoaded', renderizar365);
  else renderizar365();
})();
