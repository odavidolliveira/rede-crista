// ============================================================================
// MAPA PRIME — NAZARÉ (primeira cidade jogável da Galileia)
// Biblioteca Prime — mapa-galileia/cidades/nazare/mapa-nazare-prime.js
// Motor: Three.js r186.
//
// O QUE É: o mapa da cidade de Nazaré para ANDAR dentro dele. Só terreno:
// grama, montanhas/colinas, declives, barrancos, estradas-mãe e céu azul.
// NÃO tem: árvore, bicho, casa, poço, sinagoga, NPC, missão. Isso é outra
// etapa, com o David mandando, um item por vez, para o jogo não pesar.
//
// ORIGEM: TerrenoPrime (03-cenario-prime, Mapa 1, v1.14) como base — mesmas
// fórmulas (suave, caminho, altura com seno + morros gaussianos) — mas com
// números NOVOS, de Nazaré: colinas da Baixa Galileia, altitude 320 m
// (cidade.json), sem lago, sem praia, com o precipício ao sul (Lc 4,29).
// A grama é a GramaPrime (itens/grama) adaptada para este terreno.
//
// TAMANHO (David, 29/12/2026): nem pequenininho, nem gigantesco — um mapa
// para passar uma hora jogando ali dentro, andando de um canto a outro.
//   TAM = 720 m de lado (-360..+360). Andar 2,6 m/s, correr 5,4 m/s:
//   atravessar a pé = 720 / 2,6 = 277 s (~4,6 min); correndo ~2,2 min;
//   diagonal 1018 m a pé ~6,5 min. Uma hora NÃO é a travessia em linha
//   reta — é explorar: 3 estradas-mãe, 8 colinas, 2 barrancos, o
//   precipício ao sul e a crista ao norte, indo e voltando. Um mapa de
//   9 km (1 h em linha reta) seria vazio e pesado; 720 m cabe no nevoeiro
//   do artefato (34–115 m) e o jogador nunca vê a borda.
//   Se o David quiser maior, muda-se SÓ o TAM e os números abaixo.
//
// ESTRADAS-MÃE (estradas padrão, onde a cidade vai ser construída):
//   1. Norte–Sul (principal): x = estradaNS_X(z), de -360 a +360.
//   2. Leste–Oeste: z = estradaLO_Z(x), de -360 a +360.
//   3. Do Precipício: do centro (0,40) até o precipício (-70,330), ao sul.
//   O terreno é achatado junto da estrada (como no TerrenoPrime) e o
//   chão fica de terra batida junto dela (cor por vértice).
//   v1.24 AC (29/12/2026): faixa de terra batida mais larga (8 m, visível
//   de longe como rota) e luz de filme só em cor por vértice — topo das
//   colinas quente, encosta norte e barrancos frios (ver construir).
//
// CÉU AZUL: o céu é o do artefato (esfera em degradê azul, já no jogo e
// seguindo a câmera) — aqui só se acrescentam nuvens e sol em sprite,
// para o céu continuar azul em 360° quando gira a câmera.
//
// COMO USAR (copiar, nunca editar este arquivo):
//   <script src="three-r186.min.js"></script>
//   <script src="mapa-nazare-prime.js"></script>
//   var nz = NazarePrime.construir(THREE, cena, {texSuave: texSuave});
//   var h = NazarePrime.altura(x, z);          // altura do chão
//   var d = NazarePrime.distEstrada(x, z);     // distância à estrada-mãe
//   // a cada quadro: nz.atualizar(dt, tempo, vento, J.x, J.z);
//   // a cada passo: nz.grama.passo(J.x, J.z, forca); // grama abre e volta
//   // para sair da cidade: nz.remover(cena); (descarrega, não pesa)
// ============================================================================
(function (global) {
  'use strict';

  var DADOS = {
    id: 'nazare', nome: 'Nazaré', lat: 32.702, lon: 35.297, altitude_m: 320,
    x_km: -26.5, y_km: -13.1, TAM: 720, metade: 360,
    andar_ms: 2.6, correr_ms: 5.4,
    travessia_andar_s: 277, travessia_correr_s: 133, diagonal_andar_s: 392
  };
  var TAM = 720, METADE = 360;

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function suave(a, b, v) {
    var t = clamp((v - a) / (b - a), 0, 1);
    return t * t * (3 - 2 * t);
  }
  function lerp(a, b, t) { return a + (b - a) * t; }

  // --- Estradas-mãe -------------------------------------------------------
  // A estrada SEGUE o terreno (a altura dela é a altura do chão na
  // linha da estrada, suavizada): achatar para um valor fixo criava
  // um muro ao lado da estrada onde ela passava por uma colina
  // (teste 29/12/2026: declive 3,7 e salto de 2,8 m em 5 m — corrigido).
  function estradaNS_X(z) { return 18 * Math.sin(z * 0.008) + 8 * Math.sin(z * 0.021 + 1.2); }
  function estradaLO_Z(x) { return 14 * Math.sin(x * 0.009) + 6 * Math.sin(x * 0.02 + 0.6); }
  function estradaP_X(z) { return -70 * suave(60, 320, z); } // só vale para z > 40
  function alturaBase(x, z) {
    var h = alturaBruta(x, z);
    // Praça central achatada (onde a cidade vai ser construída depois):
    // mistura para 6,5 m num raio de 90–150 m do centro.
    var r = Math.sqrt(x * x + z * z);
    var f = 1 - suave(90, 150, r);
    return h * (1 - f) + 6.5 * f;
  }
  // Altura da estrada = média do chão ao longo dela (±20 m): segue as
  // colinas, sem degrau e sem muro.
  function estradaNS_Y(z) {
    var s = 0;
    for (var k = -20; k <= 20; k += 10) s += alturaBase(estradaNS_X(z), z + k);
    return s / 5;
  }
  function estradaLO_Y(x) {
    var s = 0;
    for (var k = -20; k <= 20; k += 10) s += alturaBase(x + k, estradaLO_Z(x));
    return s / 5;
  }
  function estradaP_Y(z) {
    var s = 0;
    for (var k = -20; k <= 20; k += 10) s += alturaBase(estradaP_X(z), z + k);
    return s / 5;
  }
  // Distância à estrada-mãe mais próxima (m). Grama não nasce em cima.
  function distEstrada(x, z) {
    var d1 = Math.abs(x - estradaNS_X(z));
    var d2 = Math.abs(z - estradaLO_Z(x));
    var d3 = z > 40 ? Math.abs(x - estradaP_X(z)) : 999;
    return Math.min(d1, d2, d3);
  }
  function estradaMaisProxima(x, z) {
    var d1 = Math.abs(x - estradaNS_X(z));
    var d2 = Math.abs(z - estradaLO_Z(x));
    var d3 = z > 40 ? Math.abs(x - estradaP_X(z)) : 999;
    if (d1 <= d2 && d1 <= d3) return { d: d1, y: estradaNS_Y(z) };
    if (d2 <= d3) return { d: d2, y: estradaLO_Y(x) };
    return { d: d3, y: estradaP_Y(z) };
  }

  // --- Relevo de Nazaré ---------------------------------------------------
  // Colinas: [x, z, raio, altura]. Longe do centro e das estradas-mãe.
  var COLINAS = [
    [-180, -140, 90, 14], [150, -190, 100, 16], [-220, 120, 110, 15],
    [190, 150, 95, 13], [60, 210, 80, 11], [-60, -260, 120, 12],
    [260, -40, 90, 12], [-280, -220, 100, 13]
  ];
  function alturaBruta(x, z) {
    var h = 5.5 * Math.sin(x * 0.021 + 1.7) * Math.cos(z * 0.019)
      + 3.5 * Math.sin(x * 0.043) * Math.sin(z * 0.037 + 2.1)
      + 1.2 * Math.sin(x * 0.09 + z * 0.07);
    var i, dx, dz, c;
    for (i = 0; i < COLINAS.length; i++) {
      c = COLINAS[i]; dx = x - c[0]; dz = z - c[1];
      h += c[3] * Math.exp(-(dx * dx + dz * dz) / (2 * c[2] * c[2]));
    }
    h += 14 * suave(200, 340, -z);      // crista ao norte (colinas subindo)
    h -= 16 * suave(290, 345, z);       // precipício ao sul (Lc 4,29)
    // Barrancos (valas suaves, dá para andar dentro e sair):
    h -= 4 * Math.exp(-Math.pow(x - (-120 + 40 * Math.sin(z * 0.01)), 2) / (2 * 9 * 9));
    h -= 3.5 * Math.exp(-Math.pow(z - (120 + 30 * Math.sin(x * 0.012)), 2) / (2 * 9 * 9));
    return h;
  }
  function altura(x, z) {
    // Mistura SEQUENCIAL com cada estrada (não "a mais próxima"):
    // trocar de estrada no cruzamento criava salto — misturar uma por
    // vez, com fator suave, é contínuo em todo o mapa.
    var h = alturaBase(x, z);
    // f = 1 junto da estrada, 0 a 10 m dela — mistura suave, sem degrau.
    var f1 = 1 - suave(3, 10, Math.abs(x - estradaNS_X(z)));
    h = h * (1 - f1) + estradaNS_Y(z) * f1;
    var f2 = 1 - suave(3, 10, Math.abs(z - estradaLO_Z(x)));
    h = h * (1 - f2) + estradaLO_Y(x) * f2;
    if (z > 40) {
      var f3 = 1 - suave(3, 10, Math.abs(x - estradaP_X(z)));
      h = h * (1 - f3) + estradaP_Y(z) * f3;
    }
    return h;
  }
  // Declive (0 = plano, 1 = 45°). Para cor de pedra e para teste.
  function declive(x, z) {
    var dx = (altura(x + 1, z) - altura(x - 1, z)) / 2;
    var dz = (altura(x, z + 1) - altura(x, z - 1)) / 2;
    return Math.sqrt(dx * dx + dz * dz);
  }

  function rndSemente(semente) {
    var s = semente;
    return function () { s = (s * 16807) % 2147483647; return s / 2147483647; };
  }

  // --- Construir o mapa na cena -------------------------------------------
  // opcoes: {texSuave, gramaQuantidade:6000, semente:20261229, vento:0}
  // Devolve {grupo, grama, atualizar, remover, stats}.
  function construir(THREE, cena, opcoes) {
    opcoes = opcoes || {};
    var grupo = new THREE.Group();
    grupo.name = 'NazarePrime';
    var SEG = 144; // 145x145 vértices, ~41 mil triângulos de chão
    var geo = new THREE.PlaneGeometry(TAM, TAM, SEG, SEG);
    geo.rotateX(-Math.PI / 2);
    var pos = geo.attributes.position;
    var cores = new Float32Array(pos.count * 3);
    var cor = new THREE.Color(), verde = new THREE.Color(), terra = new THREE.Color(0x8a6b46),
      pedra = new THREE.Color(0x8d8578),
      frio = new THREE.Color(0x6d8296), topoQuente = new THREE.Color(0xcfa96b);
    var rndC = rndSemente(777);
    var hMin = 999, hMax = -999, declMax = 0;
    for (var i = 0; i < pos.count; i++) {
      var x = pos.getX(i), z = pos.getZ(i);
      var h = altura(x, z);
      pos.setY(i, h);
      if (h < hMin) hMin = h;
      if (h > hMax) hMax = h;
      var dec = declive(x, z);
      if (dec > declMax) declMax = dec;
      // Verde por altura + ruído; terra junto da estrada; pedra no íngreme.
      verde.setHSL(0.26 + (rndC() - 0.5) * 0.02, 0.42 + rndC() * 0.14,
        0.28 + rndC() * 0.07 + h * 0.0015);
      cor.copy(verde);
      var dE = distEstrada(x, z);
      // v1.24 AC — rota legível de longe: terra batida até 8 m da estrada
      // (antes 5 m), cheia até 4 m; sem árvore, sem bicho, sem estrutura.
      if (dE < 8) cor.lerp(terra, 1 - suave(4, 8, dE));
      if (dec > 0.5 || z > 300) cor.lerp(pedra, clamp((dec - 0.5) * 1.6, 0, 0.8));
      // v1.24 AC — luz de filme no chão (só cor por vértice, sem pesar):
      // topo das colinas quente (sol), encosta norte e barrancos frios
      // (sombra), como o dentro/fora do AC. O céu continua azul.
      if (h > 14) cor.lerp(topoQuente, clamp((h - 14) * 0.05, 0, 0.22));
      if (z < -180) cor.lerp(frio, suave(-180, -320, z) * 0.20);
      var b1 = Math.abs(x - (-120 + 40 * Math.sin(z * 0.01)));
      var b2 = Math.abs(z - (120 + 30 * Math.sin(x * 0.012)));
      var bM = Math.min(b1, b2);
      if (bM < 9) cor.lerp(frio, (1 - suave(4, 9, bM)) * 0.18);
      cores[i * 3] = cor.r; cores[i * 3 + 1] = cor.g; cores[i * 3 + 2] = cor.b;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(cores, 3));
    geo.computeVertexNormals();
    var chao = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({
      vertexColors: true, roughness: 1, metalness: 0
    }));
    chao.castShadow = false; chao.receiveShadow = false;
    grupo.add(chao);

    // Grama Prime (mesma fórmula de itens/grama, sem árvore e sem bicho).
    var grama = plantarGrama(THREE, grupo, opcoes);

    // Nuvens + sol em sprite (o céu azul em degradê já é o do artefato,
    // que segue a câmera; aqui só as nuvens, fixas no mapa).
    var nuvens = new THREE.Group();
    if (opcoes.texSuave) {
      var rndN = rndSemente(4242);
      for (var n = 0; n < 12; n++) {
        var a = (n / 12) * Math.PI * 2 + 0.4;
        var rN = 150 + rndN() * 170;
        var nuvem = new THREE.Sprite(new THREE.SpriteMaterial({
          map: opcoes.texSuave, color: 0xffffff, transparent: true,
          opacity: 0.75, depthWrite: false, fog: false
        }));
        nuvem.position.set(Math.sin(a) * rN, 70 + rndN() * 40, Math.cos(a) * rN);
        nuvem.scale.set(60 + rndN() * 50, 18 + rndN() * 12, 1);
        nuvens.add(nuvem);
      }
      var solSp = new THREE.Sprite(new THREE.SpriteMaterial({
        map: opcoes.texSuave, color: 0xfff0bc, transparent: true,
        opacity: 0.95, depthWrite: false, fog: false
      }));
      solSp.position.set(200, 120, 120); solSp.scale.set(70, 70, 1);
      nuvens.add(solSp);
    }
    grupo.add(nuvens);
    cena.add(grupo);

    var stats = {
      TAM: TAM, verticesChao: pos.count, triangulosChao: SEG * SEG * 2,
      gramaFolhas: grama.quantidade, triangulosGrama: grama.quantidade * 6,
      alturaMin: +hMin.toFixed(2), alturaMax: +hMax.toFixed(2),
      decliveMax: +declMax.toFixed(2)
    };
    return {
      grupo: grupo, grama: grama, stats: stats,
      atualizar: function (dt, tempo, vento, peX, peZ) { grama.atualizar(dt, tempo, vento, peX, peZ); },
      remover: function (c) {
        c.remove(grupo);
        geo.dispose(); chao.material.dispose();
        grama.remover();
      }
    };
  }

  // Grama: 1 InstancedMesh = 1 draw call (fórmula da GramaPrime).
  function plantarGrama(THREE, grupo, opcoes) {
    var total = opcoes.gramaQuantidade || 6000;
    var rnd = rndSemente(opcoes.semente || 20261229);
    var folhaGeo = new THREE.PlaneGeometry(0.09, 0.55, 1, 3);
    var fp = folhaGeo.attributes.position;
    for (var i = 0; i < fp.count; i++) {
      var fx = fp.getX(i), fy = fp.getY(i);
      var t = (fy + 0.275) / 0.55;
      fp.setX(i, fx * (1 - t * 0.85));
      fp.setZ(i, 0.06 * t * t);
      fp.setY(i, fy + 0.275);
    }
    folhaGeo.computeVertexNormals();
    var mat = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide });
    mat.onBeforeCompile = function (shader) {
      shader.uniforms.uTempo = { value: 0 };
      shader.uniforms.uVento = { value: 0 };
      shader.uniforms.uPassoX = { value: 0 };
      shader.uniforms.uPassoZ = { value: 0 };
      shader.uniforms.uPassoT = { value: -99 };
      shader.uniforms.uPassoF = { value: 0 };
      shader.uniforms.uPeX = { value: 0 };
      shader.uniforms.uPeZ = { value: 0 };
      shader.uniforms.uPeF = { value: 0 };
      shader.uniforms.uPasso2X = { value: 0 };
      shader.uniforms.uPasso2Z = { value: 0 };
      shader.uniforms.uPasso2T = { value: -99 };
      shader.uniforms.uPasso2F = { value: 0 };
      shader.uniforms.uVentoX = { value: 0.7 };
      shader.uniforms.uVentoZ = { value: 0.7 };
      shader.uniforms.uAmp = { value: 0.05 };
      shader.uniforms.uFreq = { value: 1.3 };
      mat.userData.shader = shader;
      shader.vertexShader = 'uniform float uTempo;\nuniform float uVento;\n' +
        'uniform float uAmp;\nuniform float uFreq;\n' +
        'uniform float uPassoX;\nuniform float uPassoZ;\nuniform float uPassoT;\nuniform float uPassoF;\n' +
        'uniform float uPeX;\nuniform float uPeZ;\nuniform float uPeF;\n' +
        'uniform float uPasso2X;\nuniform float uPasso2Z;\nuniform float uPasso2T;\nuniform float uPasso2F;\n' +
        'uniform float uVentoX;\nuniform float uVentoZ;\n' + shader.vertexShader;
      shader.vertexShader = shader.vertexShader.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\n' +
        '#ifdef USE_INSTANCING\n' +
        '  vec4 gPos = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);\n' +
        '  float gFase = gPos.x * 0.35 + gPos.z * 0.53;\n' +
        '  float gAlt = clamp(transformed.y / 0.55, 0.0, 1.0);\n' +
        '  float gBala = sin(uTempo * uFreq + gFase) * (0.25 + uVento)\n' +
        '    * uAmp + sin(uTempo * uFreq * 2.1 + gFase * 1.7) * uAmp * 0.15;\n' +
        '  transformed.x += gBala * gAlt * gAlt * uVentoX;\n' +
        '  transformed.z += gBala * gAlt * gAlt * uVentoZ;\n' +
        '  float pDist = distance(gPos.xz, vec2(uPassoX, uPassoZ));\n' +
        '  float pIdade = uTempo - uPassoT;\n' +
        '  float pDec = exp(-pIdade * 1.3) * (1.0 + 0.30 * sin(pIdade * 5.0)) * exp(-pDist * pDist / 0.45) * uPassoF;\n' +
        '  vec2 pDir = (gPos.xz - vec2(uPassoX, uPassoZ)) / max(pDist, 0.05);\n' +
        '  transformed.x += pDir.x * 0.12 * pDec * gAlt;\n' +
        '  transformed.z += pDir.y * 0.12 * pDec * gAlt;\n' +
        '  transformed.y *= (1.0 - 0.50 * pDec * gAlt);\n' +
        '  float p2Dist = distance(gPos.xz, vec2(uPasso2X, uPasso2Z));\n' +
        '  float p2Idade = uTempo - uPasso2T;\n' +
        '  float p2Dec = exp(-p2Idade * 1.3) * (1.0 + 0.30 * sin(p2Idade * 5.0)) * exp(-p2Dist * p2Dist / 0.45) * uPasso2F;\n' +
        '  vec2 p2Dir = (gPos.xz - vec2(uPasso2X, uPasso2Z)) / max(p2Dist, 0.05);\n' +
        '  transformed.x += p2Dir.x * 0.12 * p2Dec * gAlt;\n' +
        '  transformed.z += p2Dir.y * 0.12 * p2Dec * gAlt;\n' +
        '  transformed.y *= (1.0 - 0.50 * p2Dec * gAlt);\n' +
        '  float peDist = distance(gPos.xz, vec2(uPeX, uPeZ));\n' +
        '  float pe = exp(-peDist * peDist / 0.12) * uPeF;\n' +
        '  transformed.y *= (1.0 - 0.45 * pe * gAlt);\n' +
        '#endif\n'
      );
    };
    var mesh = new THREE.InstancedMesh(folhaGeo, mat, total);
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    mesh.castShadow = false; mesh.receiveShadow = false;
    var m = new THREE.Matrix4(), q = new THREE.Quaternion(),
      e = new THREE.Euler(), s = new THREE.Vector3(),
      v = new THREE.Vector3(), cor = new THREE.Color();
    var plantadas = 0, tentativas = 0;
    while (plantadas < total && tentativas++ < total * 20) {
      var x = -METADE + rnd() * TAM;
      var z = -METADE + rnd() * TAM;
      if (distEstrada(x, z) < 4) continue; // fora da estrada-mãe (faixa de terra v1.24 AC)
      var y = altura(x, z);
      var esc = 0.7 + rnd() * 0.7;
      e.set((rnd() - 0.5) * 0.25, rnd() * Math.PI * 2, (rnd() - 0.5) * 0.25);
      q.setFromEuler(e);
      s.set(esc * (0.8 + rnd() * 0.4), esc, esc * (0.8 + rnd() * 0.4));
      v.set(x, y, z);
      m.compose(v, q, s);
      mesh.setMatrixAt(plantadas, m);
      cor.setHSL(0.27 + (rnd() - 0.5) * 0.04,
        0.42 + rnd() * 0.20, 0.24 + rnd() * 0.16);
      mesh.setColorAt(plantadas, cor);
      plantadas++;
    }
    mesh.count = plantadas;
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    grupo.add(mesh);
    // Vento com a mola Prime (k=18, c=5): rajada não dá tranco na grama.
    var estado = { vento: 0, vel: 0, tempo: 0,
      passo: { x: 0, z: 0, t: -99, f: 0 }, passo2: { x: 0, z: 0, t: -99, f: 0 },
      pe: { x: 0, z: 0, f: 0 }, ventoDir: { x: 0.7, z: 0.7 } };
    // atualizar(dt, tempo, vento, peX, peZ): peX/peZ = posicao de Jesus
    // (a grama debaixo do pe dele fica amassada enquanto ele esta ali);
    // passo(x, z, forca) marca o ultimo passo (a grama abre e volta).
    function atualizar(dt, tempo, vento, peX, peZ, ventoX, ventoZ) {
      vento = vento || 0;
      estado.tempo = tempo;
      if (peX !== undefined) { estado.pe.x = peX; estado.pe.z = peZ; estado.pe.f = 1; }
      /* v1.27 — vento com direção: a grama balança para onde o vento/
         o movimento vai, não só para um lado fixo. */
      if (ventoX !== undefined && ventoZ !== undefined && Math.hypot(ventoX, ventoZ) > 0.05) {
        var vdM = Math.hypot(ventoX, ventoZ);
        estado.ventoDir.x += ((ventoX / vdM) - estado.ventoDir.x) * Math.min(1, dt * 2);
        estado.ventoDir.z += ((ventoZ / vdM) - estado.ventoDir.z) * Math.min(1, dt * 2);
      }
      if (dt > 0.05) dt = 0.05;
      var acc = -18 * (estado.vento - vento) - 5 * estado.vel;
      estado.vel += acc * dt;
      estado.vento += estado.vel * dt;
      var shader = mat.userData.shader;
      if (shader) {
        shader.uniforms.uTempo.value = tempo;
        shader.uniforms.uVento.value = estado.vento;
        shader.uniforms.uPassoX.value = estado.passo.x;
        shader.uniforms.uPassoZ.value = estado.passo.z;
        shader.uniforms.uPassoT.value = estado.passo.t;
        shader.uniforms.uPassoF.value = estado.passo.f;
        shader.uniforms.uPasso2X.value = estado.passo2.x;
        shader.uniforms.uPasso2Z.value = estado.passo2.z;
        shader.uniforms.uPasso2T.value = estado.passo2.t;
        shader.uniforms.uPasso2F.value = estado.passo2.f;
        shader.uniforms.uVentoX.value = estado.ventoDir.x;
        shader.uniforms.uVentoZ.value = estado.ventoDir.z;
        shader.uniforms.uPeX.value = estado.pe.x;
        shader.uniforms.uPeZ.value = estado.pe.z;
        shader.uniforms.uPeF.value = estado.pe.f;
      }
    }
    return {
      mesh: mesh, quantidade: plantadas, atualizar: atualizar,
      passo: function (x, z, forca, pe) { if (pe === 'D') estado.passo2 = { x: x, z: z, t: estado.tempo, f: forca || 0.65 }; else estado.passo = { x: x, z: z, t: estado.tempo, f: forca || 0.65 }; },
      remover: function () { folhaGeo.dispose(); mat.dispose(); }
    };
  }

  global.NazarePrime = {
    DADOS: DADOS, TAM: TAM, METADE: METADE, COLINAS: COLINAS,
    altura: altura, alturaBruta: alturaBruta, declive: declive,
    distEstrada: distEstrada, estradaMaisProxima: estradaMaisProxima,
    estradaNS_X: estradaNS_X, estradaLO_Z: estradaLO_Z, estradaP_X: estradaP_X,
    construir: construir
  };
})(typeof window !== 'undefined' ? window : globalThis);
