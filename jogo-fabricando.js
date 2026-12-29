// ===== Ministério de Jesus — Fabricando (teste do criador) =====
// Entrada duplicada do Ministério de Jesus (David, 29/12/2026):
// Mapa 1 teste (grama, caminho de terra, 50 oliveiras, morros,
// 1 montanha, céu azul, sol com brilho e nuvens) + Jesus dos
// ajustes novos (v1.11, Jesus Test v9: rosto esculpido, nariz em grupo,
// olhos amendoados, cabelo em mechas sem careca, faixa vermelha com
// barra dourada, mãos com dedos e pés com sandálias de tiras).
// Só o criador entra; fica em Manutenção, sem capa de
// foto (só cor, escrito Fabricando e o nome do jogo). O Prime
// guardado na matriz continua intacto: aqui é cópia de teste.
(function(){
'use strict';
// v1.14 — FORA DA LISTA (David, 29/12/2026) — PREPARADO, NÃO PUBLICADO.
// Este arquivo limpo é o único Jesus do Fabricando: 1 só criarJesus,
// 1 só Jesus na cena, sem imagem por cima, sem seguidores, sem sombra.
// Junta em uma só, limpando: Prime congelado (só referência, nunca editado),
// Jesus Test v9 (aparência) e Fabricando v1.11 + v1.12 (movimento aprimorado).
// Base: v1.12 segurada local. Limpeza feita aqui: (1) ss/ss2 unificados em
// suave() — mesma fórmula, 2 definições repetidas removidas; (2) os dois
// rnd() com sementes diferentes renomeados para rndChao/rndMundo, sem mudar
// nenhum número; (3) campo morto respiroParado removido (nunca era lido).
// Nenhum número de física, vértice, cor ou posição mudou. Ver
// RESUMO-CODIGO-UNICO.md. Prime: sha256 764197c7e508e84108145ead99f64185dce72c917f9fadb036634dc5a2ef0fbe.
// portado da pasta ~/workspace/jesus-fisica-prime/ (CONGELADA, nunca
// editada; sha256 764197c7e508e84108145ead99f64185dce72c917f9fadb036634dc5a2ef0fbe).
// Números de tempo/física portam direto; amplitudes de roupa são adaptação
// de unidade (ver RESUMO-PUBLICAR.md). Aparência: Jesus Test v9, adaptado
// para Three.js r128 (sem CapsuleGeometry, sem MeshPhysicalMaterial com
// sheen, sem texturas externas — só cores); ver RESUMO-V111.md.
var FABRICANDO_PRIME={
 vyPulo:3.6,gravidade:7.5,pousoMs:160,squashPouso:0.88,controleAr:0.6,bufferPuloMs:120,
 misturaEstado:6,respiroAndando:0.015, // respiroParado removido: campo morto, nunca era lido
 respiroAmp:0.012, // respiro 1,2% da altura (Prime §13E), 0,5x andando, nunca zera
 molaRoupaK:18,molaRoupaC:5, // mola macia da roupa e do cabelo (Prime §9F)
 cabeloAmp:0.05, // balanço do cabelo de trás, com atraso faseCabelo 1,4
 acelSuave:6,freioSuave:7,giroSuave:7, // aceleração e freio leves (v1.12)
 faseManto:0.9,faseBarra:0.9,faseCabelo:1.4,faseCorda:0.5,roupaParado:0.6,
 saiaAmp:0.05,faixaAmp:0.02,cordaAmp:0.03,
 faixaVermelha:0xa31621,faixaDourado:0xd4af37
};
var THREE_CDN='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
var sessao=null;

function el(tag,classe,texto){
 var e=document.createElement(tag);
 if(classe)e.className=classe;
 if(texto!=null)e.textContent=texto;
 return e;
}
function carregarThree(cb,erro){
 if(window.THREE){cb();return;}
 var feito=false;
 var s=document.createElement('script');
 s.src=THREE_CDN;s.async=true;
 s.onload=function(){if(!feito){feito=true;window.THREE?cb():erro();}};
 s.onerror=function(){if(!feito){feito=true;erro();}};
 document.body.appendChild(s);
 setTimeout(function(){if(!feito&&!window.THREE){feito=true;erro();}},20000);
}

var CSS=[
'.jfab-tela{position:fixed;inset:0;z-index:999;overflow:hidden;background:#79b7e8;font-family:inherit;touch-action:none;-webkit-tap-highlight-color:transparent}',
'.jfab-tela canvas{display:block}',
'.jfab-cena{position:absolute;inset:0;touch-action:none}',
'.jfab-pause{position:absolute;top:calc(12px + env(safe-area-inset-top));left:14px;width:46px;height:46px;border-radius:50%;border:none;background:#fff;color:#10283f;font-size:17px;font-weight:900;cursor:pointer;box-shadow:0 3px 10px rgba(0,0,0,.3);z-index:6}',
'.jfab-titulo{position:absolute;top:calc(10px + env(safe-area-inset-top));left:50%;transform:translateX(-50%);text-align:center;background:rgba(8,32,64,.55);border:1px solid rgba(212,175,55,.75);border-radius:16px;padding:6px 16px;color:#fff;z-index:5;pointer-events:none;user-select:none}',
'.jfab-titulo b{display:block;font-size:15px}.jfab-titulo span{display:block;font-size:11px;opacity:.92}',
'.jfab-joy{position:absolute;left:18px;bottom:calc(20px + env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;border:2px solid rgba(255,255,255,.75);background:rgba(255,255,255,.10);touch-action:none;z-index:6}',
'.jfab-knob{position:absolute;left:50%;top:50%;width:58px;height:58px;border-radius:50%;transform:translate(-50%,-50%);background:radial-gradient(circle at 35% 30%,#fff,#cfd9e4);box-shadow:0 3px 10px rgba(0,0,0,.35);pointer-events:none;will-change:transform}',
'.jfab-botoes{position:absolute;right:18px;bottom:calc(20px + env(safe-area-inset-bottom));width:132px;height:132px;z-index:6}',
'.jfab-btn{position:absolute;border-radius:50%;border:2px solid #d4af37;background:rgba(10,42,92,.88);color:#fff;font-weight:800;cursor:pointer;touch-action:none;user-select:none;-webkit-user-select:none;display:flex;align-items:center;justify-content:center;text-align:center;line-height:1.05;padding:2px}',
'.jfab-btn:active,.jfab-btn.ativo{background:#1450a8}',
'.jfab-btn-acao{left:0;top:0;width:70px;height:70px;font-size:14px}',
'.jfab-btn-orar{right:0;top:0;width:52px;height:52px;font-size:11.5px}',
'.jfab-btn-correr{left:0;bottom:0;width:52px;height:52px;font-size:11.5px}',
'.jfab-btn-pular{right:0;bottom:0;width:70px;height:70px;font-size:14px}',
'.jfab-virar{position:absolute;left:50%;bottom:calc(168px + env(safe-area-inset-bottom));transform:translateX(-50%);border:none;border-radius:999px;padding:12px 22px;background:linear-gradient(180deg,#ffe27a,#f5c542);color:#10283f;font-weight:900;font-size:15px;cursor:pointer;z-index:7;box-shadow:0 4px 14px rgba(0,0,0,.35)}',
'.jfab-carregando{position:absolute;inset:0;display:flex;flex-direction:column;gap:10px;align-items:center;justify-content:center;background:linear-gradient(#5ea9e6,#bfe3ff 55%,#8fbf6a);color:#08305e;font-weight:800;text-align:center;padding:20px;z-index:8}',
'.jfab-menu-fundo{position:absolute;inset:0;background:rgba(4,16,36,.55);display:flex;align-items:center;justify-content:center;z-index:9;padding:18px;box-sizing:border-box}',
'.jfab-menu{background:#0a1f3d;border:1.5px solid rgba(212,175,55,.7);border-radius:20px;padding:20px 18px;width:min(340px,100%);color:#fff;box-sizing:border-box;box-shadow:0 14px 40px rgba(0,0,0,.45)}',
'.jfab-menu h3{margin:0 0 4px;font-size:21px;text-align:center}.jfab-menu p{margin:0 0 14px;text-align:center;opacity:.9;font-size:13.5px;line-height:1.45}',
'.jfab-menu-item{display:flex;align-items:center;gap:12px;width:100%;text-align:left;background:rgba(255,255,255,.06);border:1px solid rgba(217,164,65,.45);color:#fff;border-radius:12px;padding:13px 14px;margin:8px 0;font:inherit;font-weight:800;font-size:16px;cursor:pointer;box-sizing:border-box}',
'.jfab-menu-item.dourado{background:linear-gradient(180deg,#ffe27a,#f5c542);color:#10283f;border-color:#b97e10}',
'.jfab-menu-item.sair{color:#ffb4ab}'
].join('\n');

function iniciarJogoFabricando(container,callbacks){
 callbacks=callbacks||{};
 if(sessao&&sessao.fechar)sessao.fechar(true);
 var tela=el('div','jfab-tela');
 tela.dataset.jogo='fabricando';
 var estilo=el('style');estilo.textContent=CSS;tela.appendChild(estilo);
 var cenaEl=el('div','jfab-cena');tela.appendChild(cenaEl);
 var titulo=el('div','jfab-titulo');
 titulo.innerHTML='<b>Fabricando</b><span>Ministério de Jesus · Mapa 1</span>';
 tela.appendChild(titulo);
 var carregando=el('div','jfab-carregando','Montando o Mapa 1…');
 carregando.appendChild(el('small',null,'grama, caminho, oliveiras, morros e montanha'));
 tela.appendChild(carregando);
 document.body.appendChild(tela);

 var S={
  tela:tela,cenaEl:cenaEl,callbacks:callbacks,fechado:false,pausado:false,
  joy:{x:0,y:0,id:null},teclas:{},correndo:false,
  jogador:{x:0,z:58,y:0,giro:Math.PI,vy:0,noAr:false,passo:0,vel:0},
  camGiro:0,camAltura:0.34,camDist:12.5,
  estado:'parado',acao:null,tempo:0,quadros:0,tempoQualidade:0,bufferPuloAte:0,squashAte:0,
  raf:0,ultimoSalvar:0,dedos:new Map(),pincaAnt:0
 };
 var restaurar=callbacks.restaurarEstado;
 if(restaurar&&typeof restaurar.x==='number'){
  S.jogador.x=restaurar.x;S.jogador.z=restaurar.z;
  S.jogador.giro=restaurar.giro||Math.PI;
  S.camGiro=restaurar.camGiro||0;
  S.camAltura=restaurar.camAltura||0.34;
  S.camDist=restaurar.camDist||12.5;
 }
 sessao=S;

 function tentarDeitado(){
  try{
   var p=tela.requestFullscreen&&tela.requestFullscreen();
   var travar=function(){
    try{
     if(screen.orientation&&screen.orientation.lock)
      screen.orientation.lock('landscape').catch(function(){});
    }catch(e){}
   };
   if(p&&p.then)p.then(travar).catch(function(){});else travar();
  }catch(e){}
 }
 S.tentarDeitado=tentarDeitado;

 function salvarSnapshot(){
  try{
   localStorage.setItem('rc_jogo_em_andamento',JSON.stringify({
    jogo:'fabricando',fase:0,salvoEm:Date.now(),
    estado:{x:S.jogador.x,z:S.jogador.z,giro:S.jogador.giro,
     camGiro:S.camGiro,camAltura:S.camAltura,camDist:S.camDist}}));
   if(typeof window.marcarJogoAberto==='function')
    window.marcarJogoAberto('fabricando');
  }catch(e){}
 }
 S.salvarSnapshot=salvarSnapshot;

 function fechar(silencioso){
  if(S.fechado)return;S.fechado=true;
  cancelAnimationFrame(S.raf);
  window.removeEventListener('resize',S.aoRedimensionar);
  window.removeEventListener('keydown',S.aoTeclaBaixo);
  window.removeEventListener('keyup',S.aoTeclaCima);
  window.removeEventListener('blur',S.soltarJoy);
  document.removeEventListener('visibilitychange',S.aoVisibilidade);
  try{
   if(screen.orientation&&screen.orientation.unlock)
    screen.orientation.unlock();
  }catch(e){}
  try{
   if(document.fullscreenElement)document.exitFullscreen().catch(function(){});
  }catch(e){}
  if(S.renderer){
   try{S.renderer.dispose();}catch(e){}
  }
  tela.remove();
  if(sessao===S)sessao=null;
  if(!silencioso){
   try{localStorage.removeItem('rc_jogo_em_andamento');}catch(e){}
   if(callbacks.aoSair)callbacks.aoSair();
  }
 }
 S.fechar=fechar;

 carregarThree(function(){
  if(S.fechado)return;
  try{montar(S,carregando);}
  catch(e){
   carregando.textContent='Não consegui montar o Mapa 1 neste aparelho.';
  }
 },function(){
  if(S.fechado)return;
  carregando.textContent='Não carregou o motor 3D. Confira a internet e tente de novo.';
 });
 return {fechar:function(){fechar(false);},
  estado:function(){return {jogador:S.jogador,estado:S.estado,acao:S.acao};}};
}

function montar(S,carregando){
 var THREE=window.THREE;
 var tela=S.tela,cenaEl=S.cenaEl;
 var renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
 renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
 renderer.setSize(window.innerWidth,window.innerHeight);
 renderer.shadowMap.enabled=true;
 renderer.shadowMap.type=THREE.PCFSoftShadowMap;
 renderer.toneMapping=THREE.ACESFilmicToneMapping;
 renderer.toneMappingExposure=1.12;
 if(THREE.sRGBEncoding)renderer.outputEncoding=THREE.sRGBEncoding;
 cenaEl.appendChild(renderer.domElement);
 S.renderer=renderer;

 var scene=new THREE.Scene();
 scene.fog=new THREE.Fog(0xcfe6f7,95,260);
 var camera=new THREE.PerspectiveCamera(58,window.innerWidth/window.innerHeight,0.1,600);

 // Céu azul, sol com brilho e luz (Mapa 1)
 var ceu=new THREE.Mesh(new THREE.SphereGeometry(420,24,16),
  new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,
   uniforms:{topo:{value:new THREE.Color(0x2f7fd6)},
    meio:{value:new THREE.Color(0x79b7e8)},
    baixo:{value:new THREE.Color(0xd9efff)}},
   vertexShader:'varying vec3 vP; void main(){ vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
   fragmentShader:'varying vec3 vP; uniform vec3 topo; uniform vec3 meio; uniform vec3 baixo;'+
    'void main(){ float h=normalize(vP).y;'+
    ' vec3 c = h>0.18 ? mix(meio,topo,smoothstep(0.18,0.75,h)) : mix(baixo,meio,smoothstep(-0.08,0.18,h));'+
    ' gl_FragColor=vec4(c,1.0); }'}));
 scene.add(ceu);
 var solPos=new THREE.Vector3(90,120,-70);
 var sol=new THREE.DirectionalLight(0xfff2d8,2.9);
 sol.position.copy(solPos);sol.castShadow=true;
 sol.shadow.mapSize.set(2048,2048);
 sol.shadow.camera.left=-95;sol.shadow.camera.right=95;
 sol.shadow.camera.top=95;sol.shadow.camera.bottom=-95;
 sol.shadow.camera.near=20;sol.shadow.camera.far=320;
 sol.shadow.bias=-0.0006;
 scene.add(sol);
 scene.add(new THREE.HemisphereLight(0xbfe0ff,0x6f9a4e,0.95));
 scene.add(new THREE.AmbientLight(0xffffff,0.18));
 (function(){
  var c=document.createElement('canvas');c.width=c.height=256;
  var g=c.getContext('2d');
  var r=g.createRadialGradient(128,128,4,128,128,128);
  r.addColorStop(0,'rgba(255,255,240,1)');
  r.addColorStop(0.18,'rgba(255,244,190,.95)');
  r.addColorStop(0.45,'rgba(255,226,140,.35)');
  r.addColorStop(1,'rgba(255,226,140,0)');
  g.fillStyle=r;g.fillRect(0,0,256,256);
  var t=new THREE.CanvasTexture(c);
  if(THREE.sRGBEncoding)t.encoding=THREE.sRGBEncoding;
  var brilho=new THREE.Sprite(new THREE.SpriteMaterial({
   map:t,transparent:true,depthWrite:false,fog:false}));
  brilho.position.copy(solPos).multiplyScalar(3.1);
  brilho.scale.set(150,150,1);scene.add(brilho);
 })();

 // Terreno do Mapa 1: morros, subidas, 1 montanha, caminho de terra
 var TAM=180;
 function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
 function suave(a,b,v){var t=clamp((v-a)/(b-a),0,1);return t*t*(3-2*t);}
 function caminhoX(z){return 11*Math.sin(z*0.045)+4.5*Math.sin(z*0.115+1.2);}
 function caminhoY(z){return 0.8*Math.sin(z*0.05)+9*suave(72,-72,z);}
 function alturaBruta(x,z){
  var h=2.6*Math.sin(x*0.055+1.7)*Math.cos(z*0.05)
   +1.7*Math.sin(x*0.11)*Math.sin(z*0.09+2.1)
   +0.7*Math.sin(x*0.23+z*0.17);
  h+=7*suave(30,-90,z);
  var dx=x+52,dz=z+78;
  h+=36*Math.exp(-(dx*dx+dz*dz)/(2*34*34));
  var borda=Math.max(Math.abs(x),Math.abs(z));
  h+=10*suave(74,92,borda);
  return h;
 }
 function altura(x,z){
  var h=alturaBruta(x,z);
  var d=Math.abs(x-caminhoX(z));
  var perto=1-suave(2.6,10.5,d);
  return h*(1-perto)+caminhoY(z)*perto;
 }
 function distCaminho(x,z){return Math.abs(x-caminhoX(z));}
 S.altura=altura;S.caminhoX=caminhoX;

 (function chao(){
  var c=document.createElement('canvas');c.width=c.height=512;
  var g=c.getContext('2d');g.fillStyle='#dcefc6';g.fillRect(0,0,512,512);
  var s=1234567;function rndChao(){return (s=(s*16807)%2147483647)/2147483647;}
  for(var i=0;i<26000;i++){
   var v=205+Math.floor(rndChao()*50);
   g.fillStyle='rgba('+(v-70)+','+(v-10)+','+(v-85)+','+(0.16+rndChao()*0.25)+')';
   g.fillRect(rndChao()*512,rndChao()*512,1+rndChao()*2.4,1+rndChao()*3.2);
  }
  for(i=0;i<2600;i++){
   g.strokeStyle='rgba('+(90+rndChao()*70|0)+','+(120+rndChao()*70|0)+',50,'+(0.25+rndChao()*0.3)+')';
   var x=rndChao()*512,y=rndChao()*512;
   g.beginPath();g.moveTo(x,y);g.lineTo(x+(rndChao()-0.5)*3,y-3-rndChao()*5);g.stroke();
  }
  var tex=new THREE.CanvasTexture(c);
  tex.wrapS=tex.wrapT=THREE.RepeatWrapping;tex.repeat.set(46,46);
  if(THREE.sRGBEncoding)tex.encoding=THREE.sRGBEncoding;
  tex.anisotropy=8;
  var geo=new THREE.PlaneGeometry(TAM,TAM,176,176);
  geo.rotateX(-Math.PI/2);
  var pos=geo.attributes.position,cores=[];
  var gramaA=new THREE.Color(0x4f8f3a),gramaB=new THREE.Color(0x6fae4e),
   seca=new THREE.Color(0xb7a558),terra=new THREE.Color(0xd9bd8a),
   terraBorda=new THREE.Color(0xb08d5a),pedra=new THREE.Color(0x9a8d7c),
   alto=new THREE.Color(0x8d99a6),tmp=new THREE.Color();
  for(i=0;i<pos.count;i++){
   var px=pos.getX(i),pz=pos.getZ(i),py=altura(px,pz);
   pos.setY(i,py);
   var ruido=0.5+0.5*Math.sin(px*1.7+pz*2.3)*Math.sin(px*0.43-pz*0.61);
   tmp.copy(gramaA).lerp(gramaB,ruido);
   tmp.lerp(seca,0.12*suave(0.55,0.9,0.5+0.5*Math.sin(px*0.16-2)*Math.cos(pz*0.13)));
   var incl=Math.abs(altura(px+1.4,pz)-py)+Math.abs(altura(px,pz+1.4)-py);
   tmp.lerp(pedra,suave(0.9,2.4,incl)*0.5);
   tmp.lerp(alto,suave(24,38,py)*0.45);
   var d=distCaminho(px,pz);
   tmp.lerp(terraBorda,(1-suave(3.4,5.2,d))*0.9);
   tmp.lerp(terra,(1-suave(1.7,3.1,d)));
   cores.push(tmp.r,tmp.g,tmp.b);
  }
  geo.setAttribute('color',new THREE.Float32BufferAttribute(cores,3));
  geo.computeVertexNormals();
  var mesh=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({
   vertexColors:true,map:tex,roughness:1,metalness:0}));
  mesh.receiveShadow=true;scene.add(mesh);
 })();

 var semente=20261229;
 function rndMundo(){return (semente=(semente*16807)%2147483647)/2147483647;}
 function entre(a,b){return a+rndMundo()*(b-a);}
 var dummy=new THREE.Object3D(),corTmp=new THREE.Color();

 // 50 oliveiras instanciadas
 var TOTAL_ARVORES=50,arvores=[],tentativas=0;
 while(arvores.length<TOTAL_ARVORES&&tentativas++<8000){
  var ax=entre(-82,82),az=entre(-84,82);
  if(distCaminho(ax,az)<8.5)continue;
  var ay=altura(ax,az);
  if(ay>19)continue;
  if(arvores.some(function(a){return (a.x-ax)*(a.x-ax)+(a.z-az)*(a.z-az)<64;}))continue;
  arvores.push({x:ax,z:az,y:ay,esc:entre(0.85,1.45),giro:rndMundo()*Math.PI*2,tom:rndMundo()});
 }
 S.arvores=arvores;
 (function plantar(){
  var geoTronco=new THREE.CylinderGeometry(0.22,0.52,2.6,7,4);
  geoTronco.translate(0,1.3,0);
  var p=geoTronco.attributes.position;
  for(var i=0;i<p.count;i++){
   var y=p.getY(i);
   p.setX(i,p.getX(i)+0.16*Math.sin(y*2.1));
   p.setZ(i,p.getZ(i)+0.10*Math.cos(y*1.7));
  }
  geoTronco.computeVertexNormals();
  var geoCopa=new THREE.IcosahedronGeometry(1,2);
  p=geoCopa.attributes.position;
  var v=new THREE.Vector3();
  for(i=0;i<p.count;i++){
   v.fromBufferAttribute(p,i);
   var n=1+0.20*Math.sin(v.x*5.1)*Math.cos(v.y*4.3)+0.13*Math.sin(v.z*6.2);
   v.multiplyScalar(n);v.y*=0.78;
   p.setXYZ(i,v.x,v.y,v.z);
  }
  geoCopa.computeVertexNormals();
  var troncos=new THREE.InstancedMesh(geoTronco,
   new THREE.MeshStandardMaterial({color:0x6b4a30,roughness:1,flatShading:true}),TOTAL_ARVORES);
  var galhos=new THREE.InstancedMesh(new THREE.CylinderGeometry(0.07,0.16,1.9,6),
   new THREE.MeshStandardMaterial({color:0x5d4028,roughness:1,flatShading:true}),TOTAL_ARVORES*4);
  var copas=new THREE.InstancedMesh(geoCopa,
   new THREE.MeshStandardMaterial({roughness:0.95,flatShading:true}),TOTAL_ARVORES*7);
  var gi=0,ci=0,cima=new THREE.Vector3(0,1,0),dir=new THREE.Vector3();
  arvores.forEach(function(a,indice){
   dummy.position.set(a.x,a.y-0.08,a.z);
   dummy.rotation.set(entre(-0.05,0.05),a.giro,entre(-0.05,0.05));
   dummy.quaternion.setFromEuler(dummy.rotation);
   dummy.scale.setScalar(a.esc);dummy.updateMatrix();
   troncos.setMatrixAt(indice,dummy.matrix);
   for(var k=0;k<4;k++){
    var ang=a.giro+k*Math.PI/2+entre(-0.4,0.4);
    dir.set(Math.cos(ang)*0.85,1,Math.sin(ang)*0.85).normalize();
    dummy.position.set(a.x+dir.x*0.75*a.esc,a.y+2.9*a.esc,a.z+dir.z*0.75*a.esc);
    dummy.quaternion.setFromUnitVectors(cima,dir);
    dummy.scale.setScalar(a.esc);dummy.updateMatrix();
    galhos.setMatrixAt(gi++,dummy.matrix);
   }
   dummy.quaternion.identity();
   for(k=0;k<7;k++){
    ang=(k/7)*Math.PI*2+a.giro;
    var raio=k===0?0:entre(0.9,1.55)*a.esc;
    dummy.position.set(a.x+Math.cos(ang)*raio,
     a.y+(3.55+entre(-0.25,0.55)+(k===0?0.55:0))*a.esc,
     a.z+Math.sin(ang)*raio);
    dummy.rotation.set(0,rndMundo()*Math.PI*2,0);
    dummy.quaternion.setFromEuler(dummy.rotation);
    var e=(k===0?1.55:entre(0.95,1.3))*a.esc;
    dummy.scale.set(e,e*0.82,e);dummy.updateMatrix();
    copas.setMatrixAt(ci,dummy.matrix);
    corTmp.setHSL(0.26+entre(-0.025,0.03),entre(0.34,0.52),entre(0.26,0.40)+a.tom*0.05);
    copas.setColorAt(ci++,corTmp);
   }
  });
  [troncos,galhos,copas].forEach(function(m){
   m.castShadow=true;m.receiveShadow=true;scene.add(m);});
 })();

 // Grama, flores, pedras, pedrinhas e nuvens
 (function enfeites(){
  var folha=new THREE.BufferGeometry();
  folha.setAttribute('position',new THREE.Float32BufferAttribute([-0.09,0,0,0.09,0,0,0,0.55,0],3));
  folha.setAttribute('normal',new THREE.Float32BufferAttribute([0,0,1,0,0,1,0,0,1],3));
  var grama=new THREE.InstancedMesh(folha,
   new THREE.MeshStandardMaterial({side:THREE.DoubleSide,roughness:1}),4200);
  var n=0,guarda=0;
  while(n<4200&&guarda++<30000){
   var x=entre(-86,86),z=entre(-86,86);
   if(distCaminho(x,z)<3.4)continue;
   var y=altura(x,z);if(y>23)continue;
   dummy.position.set(x,y,z);
   dummy.rotation.set(entre(-0.18,0.18),rndMundo()*Math.PI,entre(-0.18,0.18));
   dummy.quaternion.setFromEuler(dummy.rotation);
   dummy.scale.setScalar(entre(0.8,1.9));dummy.updateMatrix();
   grama.setMatrixAt(n,dummy.matrix);
   corTmp.setHSL(0.27+entre(-0.03,0.03),entre(0.45,0.65),entre(0.28,0.45));
   grama.setColorAt(n++,corTmp);
  }
  grama.count=n;scene.add(grama);
  var flores=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.11,0),
   new THREE.MeshStandardMaterial({roughness:0.8}),320);
  var coresFlor=[0xffffff,0xffd94d,0xc77dff,0xff8fab];
  n=0;guarda=0;
  while(n<320&&guarda++<6000){
   x=entre(-80,80);z=entre(-80,80);
   if(distCaminho(x,z)<4)continue;
   y=altura(x,z);if(y>18)continue;
   dummy.position.set(x,y+0.28,z);dummy.rotation.set(0,0,0);
   dummy.quaternion.identity();
   dummy.scale.setScalar(entre(0.7,1.4));dummy.updateMatrix();
   flores.setMatrixAt(n,dummy.matrix);
   flores.setColorAt(n,corTmp.set(coresFlor[n%4]));n++;
  }
  flores.count=n;scene.add(flores);
  var pedras=new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1,0),
   new THREE.MeshStandardMaterial({color:0xa79a86,roughness:1,flatShading:true}),150);
  for(var i=0;i<150;i++){
   x=entre(-86,86);z=entre(-86,86);
   if(distCaminho(x,z)<4.6)x+=x<caminhoX(z)?-7:7;
   var e=entre(0.25,1.5);
   dummy.position.set(x,altura(x,z)+e*0.25,z);
   dummy.rotation.set(rndMundo()*3,rndMundo()*3,rndMundo()*3);
   dummy.quaternion.setFromEuler(dummy.rotation);
   dummy.scale.set(e,e*entre(0.55,0.85),e);dummy.updateMatrix();
   pedras.setMatrixAt(i,dummy.matrix);
   pedras.setColorAt(i,corTmp.setHSL(0.09,entre(0.08,0.2),entre(0.42,0.62)));
  }
  pedras.castShadow=true;pedras.receiveShadow=true;scene.add(pedras);
  var miudas=new THREE.InstancedMesh(new THREE.DodecahedronGeometry(0.16,0),
   new THREE.MeshStandardMaterial({roughness:1,flatShading:true}),420);
  for(i=0;i<420;i++){
   z=entre(-86,86);x=caminhoX(z)+entre(-2.6,2.6);
   dummy.position.set(x,altura(x,z)+0.05,z);
   dummy.rotation.set(rndMundo()*3,rndMundo()*3,rndMundo()*3);
   dummy.quaternion.setFromEuler(dummy.rotation);
   dummy.scale.set(entre(0.6,1.6),0.55,entre(0.6,1.6));dummy.updateMatrix();
   miudas.setMatrixAt(i,dummy.matrix);
   miudas.setColorAt(i,corTmp.setHSL(0.09,entre(0.15,0.3),entre(0.5,0.72)));
  }
  miudas.receiveShadow=true;scene.add(miudas);
 })();
 var nuvens=new THREE.InstancedMesh(new THREE.SphereGeometry(1,14,10),
  new THREE.MeshStandardMaterial({color:0xffffff,roughness:1,transparent:true,opacity:0.92}),96);
 (function(){
  var i=0;
  for(var n=0;n<16;n++){
   var cx=entre(-190,190),cy=entre(52,86),cz=entre(-210,60),base=entre(6,13);
   for(var k=0;k<6;k++){
    dummy.position.set(cx+entre(-1,1)*base*1.15,
     cy+entre(-0.16,0.3)*base*0.4,cz+entre(-0.5,0.5)*base*0.5);
    dummy.rotation.set(0,rndMundo()*3,0);
    dummy.quaternion.setFromEuler(dummy.rotation);
    var e=base*entre(0.55,1);
    dummy.scale.set(e,e*0.42,e*0.72);dummy.updateMatrix();
    nuvens.setMatrixAt(i++,dummy.matrix);
   }
  }
  scene.add(nuvens);
 })();

 // Mesa com pão (Comer) e bancada com viga (Trabalhar),
 // situações do botão Ação perto do caminho.
 function material(cor,extra){
  var op={color:cor,roughness:0.95,metalness:0};
  if(extra)for(var k in extra)op[k]=extra[k];
  return new THREE.MeshStandardMaterial(op);
 }
 function peca(pai,geo,mat,x,y,z){
  var m=new THREE.Mesh(geo,mat);
  m.position.set(x||0,y||0,z||0);
  m.castShadow=true;m.receiveShadow=true;
  pai.add(m);return m;
 }
 var mesaPos={x:caminhoX(44)+6.5,z:44};
 var bancadaPos={x:caminhoX(30)-6.5,z:30};
 (function situacoes(){
  var madeira=material(0x8a5a33),madeiraClara=material(0xb5854d);
  var mesa=new THREE.Group();
  mesa.position.set(mesaPos.x,altura(mesaPos.x,mesaPos.z),mesaPos.z);
  var esteira=peca(mesa,new THREE.BoxGeometry(2.4,0.08,1.6),
   material(0xc9a86a),0,0.06,0);
  esteira.receiveShadow=true;
  for(var i=-2;i<=2;i++)
   peca(mesa,new THREE.BoxGeometry(2.4,0.02,0.09),
    material(0xa8844e),0,0.11,i*0.3);
  var pao=peca(mesa,new THREE.SphereGeometry(0.34,14,10),
   material(0xd9a45b),0,0.3,0);
  pao.scale.set(1.25,0.62,0.9);
  for(i=-1;i<=1;i++){
   var corte=peca(mesa,new THREE.BoxGeometry(0.05,0.03,0.4),
    material(0xf3ddae),i*0.22,0.5,0);
   corte.rotation.z=0.4;
  }
  scene.add(mesa);
  var bancada=new THREE.Group();
  bancada.position.set(bancadaPos.x,altura(bancadaPos.x,bancadaPos.z),bancadaPos.z);
  peca(bancada,new THREE.BoxGeometry(2.6,0.16,0.9),madeiraClara,0,0.78,0);
  [[-1.1,-0.32],[1.1,-0.32],[-1.1,0.32],[1.1,0.32]].forEach(function(p){
   peca(bancada,new THREE.BoxGeometry(0.16,0.78,0.16),madeira,p[0],0.39,p[1]);
  });
  peca(bancada,new THREE.BoxGeometry(2.2,0.22,0.34),madeira,0,0.97,0);
  for(i=0;i<10;i++)
   peca(bancada,new THREE.BoxGeometry(0.16,0.03,0.05),
    material(0xe8cf9e),entre(-1.3,1.3),0.03,entre(-0.9,0.9));
  scene.add(bancada);
 })();

 // Jesus Test v9 (v1.11): túnica longa creme com dobras em lathe,
 // faixa vermelha com barra dourada e cauda longa, corda com borlas,
 // rosto esculpido com nariz em grupo e olhos amendoados, cabelo em
 // mechas sem careca, barba em mechas, mãos com dedos e pés com
 // sandálias de tiras. Só criarJesus mudou; poses e física iguais.
 var J=criarJesus(THREE,material,peca);
 scene.add(J.raiz);
 J.raiz.traverse(function(o){if(o.isMesh)o.castShadow=false;}); // sem sombra embaixo do Jesus (Prime)
 function criarJesus(THREE,material,peca){
  // v1.11 — Jesus Test v9 adaptado para Three.js r128 (David, 29/12/2026).
  // SEM CapsuleGeometry (não existe em r128): cilindros/esferas/tubos/lathe.
  // SEM MeshPhysicalMaterial com sheen: só MeshStandardMaterial, só cores,
  // sem texturas externas. Estrutura e proporções do Personagem Jesus Test v9
  // (~/workspace/ts-spaces/personagem-jesus-test/index.html), reescaladas
  // para o esqueleto do Fabricando — as articulações (quadril 0.98, tronco
  // 1.18, cabeça 0.62, ombro 0.42, cotovelo -0.54, pulso -0.38) NÃO mudaram,
  // então andar/correr/pular/orar/comer/trabalhar/ensinar continuam iguais.
  var pele=material(0xc98d64),peleS=material(0xb57e52),
   tunica=material(0xf3ead6),tunicaSombra=material(0xe2d4b8),
   faixaMat=material(0xa31621,{side:THREE.DoubleSide}), // faixa vermelha (David, 29/12/2026)
   ouro=material(0xd4af37,{roughness:0.4,metalness:0.5}),
   cabelo=material(0x4a2f1d),cabeloClaro=material(0x6b4423),
   cabeloMedio=material(0x5f3c1d),cabeloEscuro=material(0x33200f),
   barbaEscura=material(0x3a2412),
   cordaMat=material(0x9a743f),couro=material(0x7a4a21),
   brancoOlho=material(0xf6ecd8,{roughness:0.24}),
   irisMat=material(0x9a6a30,{roughness:0.25}),
   pupilaMat=material(0x1a0d05,{roughness:0.25}),
   brilhoOlho=material(0xffffff,{roughness:0.1}),
   unhaMat=material(0xeccdb2,{roughness:0.38}),
   labioSup=material(0xa55a40,{roughness:0.48}),
   labioInf=material(0xbc7754,{roughness:0.46}),
   linhaBoca=material(0x4f2818,{roughness:0.6}),
   narinaMat=material(0x241105,{roughness:0.92}),
   cilioMat=material(0x2e1a0c,{roughness:0.6}),
   sobraMat=material(0x3a2412,{roughness:0.66}),
   sobraFinaMat=material(0x6b4423,{roughness:0.72});
  var matsFios=[cabeloMedio,cabeloClaro,cabelo,cabeloMedio,cabeloClaro];
  var matsBarba=[cabeloClaro,cabeloMedio,cabelo,cabeloClaro,cabeloMedio];

  function esf(r,mat,sx,sy,sz){
   var m=new THREE.Mesh(new THREE.SphereGeometry(r,20,14),mat);
   m.scale.set(sx||1,sy||1,sz||1);return m;
  }
  function cil(r1,r2,h,mat,seg){
   return new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,seg||10),mat);
  }
  function tubo(pts,raio,mat){
   return new THREE.Mesh(new THREE.TubeGeometry(
    new THREE.CatmullRomCurve3(pts),24,raio,8),mat);
  }
  function membroGeo(r1,r2){
   var g=new THREE.CylinderGeometry(r2,r1,1,10,1);
   g.translate(0,-0.5,0);return g;
  }
  // mecha de cabelo/barba: fita ondulada em S que afina na ponta
  // (do Test v9, sem textura: só cor sólida)
  function mechaMacia(comprimento,largura,fase,mat,curvaX,curvaZ,onda,arcoX,arcoZ){
   var LIN=16,COL=5,pos=[],idx=[];
   for(var i=0;i<=LIN;i++){
    var t=i/LIN;
    var cx=Math.sin(t*6.4+fase)*onda*Math.pow(t,0.75)+(curvaX||0)*t*t
     +(arcoX||0)*Math.sin(t*Math.PI);
    var cz=(curvaZ||0)*t*t+Math.sin(t*4.6+fase*1.7)*onda*0.45*t
     +(arcoZ||0)*Math.sin(t*Math.PI);
    var perfil=0.40+0.62*Math.sin(Math.min(t*1.5,1)*Math.PI*0.55);
    var afina=t>0.36?Math.pow(Math.cos((t-0.36)/0.64*Math.PI/2),0.72)*0.90+0.10:1;
    var w=largura*perfil*afina;
    for(var j=0;j<=COL;j++){
     var u=j/COL,sv=u*2-1;
     var torce=Math.sin(t*4.4+fase*1.3)*0.36;
     pos.push(cx+sv*w/2*Math.cos(torce),
      -t*comprimento+Math.abs(sv)*0.030*t*t*t,
      cz+sv*w/2*Math.sin(torce)*0.62+(1-sv*sv)*0.011-sv*sv*0.009);
    }
   }
   for(var a=0;a<LIN;a++)for(var b=0;b<COL;b++){
    var k=a*(COL+1)+b;idx.push(k,k+COL+1,k+1,k+1,k+COL+1,k+COL+2);
   }
   var g=new THREE.BufferGeometry();g.setIndex(idx);
   g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(pos),3));
   g.computeVertexNormals();
   return new THREE.Mesh(g,mat);
  }
  // dobras verticais esculpidas num lathe (túnica, saia, manga)
  function dobrasLathe(geo,amp,freq,ampBase){
   var pos=geo.attributes.position;
   for(var i=0;i<pos.count;i++){
    var x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);
    var r=Math.hypot(x,z);if(r<0.001)continue;
    var ang=Math.atan2(x,z);
    var f=ampBase==null?1:clamp((ampBase-y)/0.9,0.15,1);
    var d=(Math.sin(ang*freq)*0.62+Math.sin(ang*freq*2.7+1.3)*0.38)*amp*f;
    pos.setX(i,x+x/r*d);pos.setZ(i,z+z/r*d);
   }
   geo.computeVertexNormals();return geo;
  }
  // fita de tecido com drapeado macio ao longo de uma curva (manto)
  function fitaTecido(pontos,larguras,mat,eixo){
   var curva=new THREE.CatmullRomCurve3(pontos);
   var N=48,COL=10,pos=[],idx=[];
   var dica=eixo||new THREE.Vector3(1,0,0);
   function larguraEm(t){
    if(!Array.isArray(larguras[0]))return larguras[0]+(larguras[1]-larguras[0])*t;
    for(var i=0;i<larguras.length-1;i++){
     var a=larguras[i],b=larguras[i+1];
     if(t<=b[0])return a[1]+(b[1]-a[1])*((t-a[0])/Math.max(b[0]-a[0],0.001));
    }
    return larguras[larguras.length-1][1];
   }
   for(var i=0;i<=N;i++){
    var t=i/N,p=curva.getPoint(t),tan=curva.getTangent(t);
    var lado=dica.clone().addScaledVector(tan,-dica.dot(tan)).normalize();
    var normal=new THREE.Vector3().crossVectors(lado,tan).normalize();
    if(normal.z<0&&Math.abs(tan.z)<0.6)normal.negate();
    var meia=larguraEm(t)/2;
    for(var j=0;j<=COL;j++){
     var u=j/COL,sv=u*2-1;
     var dobra=(Math.sin(sv*2.55+t*4.1)*0.025+Math.sin(sv*5.1-t*6.8)*0.009
      +Math.sin(t*9.5+sv*1.4)*0.007)*(1-Math.abs(sv)*0.26)*(0.40+0.60*Math.sin(Math.min(t*1.12,1)*Math.PI))
      -sv*sv*0.017+Math.sin(t*12.0+sv*2.2)*0.011*Math.pow(Math.abs(sv),3)
      +Math.sin(sv*1.6-t*2.7)*0.010+(1-sv*sv)*0.004*Math.sin(t*Math.PI);
     var meiaOnd=meia*(1+Math.sin(t*10.5+1.2)*0.050+Math.sin(t*23.0)*0.018);
     var q=p.clone().addScaledVector(lado,sv*meiaOnd).addScaledVector(normal,dobra)
      .addScaledVector(tan,Math.sin(t*13.5+(sv>0?0:2.2))*0.013*Math.pow(Math.abs(sv),3)
       +Math.sin(t*6.0+sv*1.8)*0.006);
     pos.push(q.x,q.y,q.z);
    }
   }
   for(var a=0;a<N;a++)for(var b=0;b<COL;b++){
    var k=a*(COL+1)+b;idx.push(k,k+COL+1,k+1,k+1,k+COL+1,k+COL+2);
   }
   var g=new THREE.BufferGeometry();g.setIndex(idx);
   g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(pos),3));
   g.computeVertexNormals();
   return new THREE.Mesh(g,mat);
  }
  // manga solta: perfil de sino com dobras, da origem para baixo
  function mangaGeo(perfil,ampDobra){
   var pts=perfil.slice().reverse().map(function(q){return new THREE.Vector2(q[0],q[1]);});
   var g=new THREE.LatheGeometry(pts,32);
   var pos=g.attributes.position;
   for(var i=0;i<pos.count;i++){
    var x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);
    var r=Math.hypot(x,z);if(r<0.001)continue;
    var ang=Math.atan2(x,z),t=clamp(-y,0,1);
    var d=(Math.sin(ang*7+0.6)*0.6+Math.sin(ang*13)*0.4)*ampDobra*(0.35+t*0.85);
    pos.setX(i,x+x/r*d);pos.setZ(i,z+z/r*d);
    if(y<-0.97)pos.setY(i,y+Math.sin(ang*7+0.6)*0.018);
   }
   g.computeVertexNormals();return g;
  }

  var raiz=new THREE.Group();
  var corpo=new THREE.Group();raiz.add(corpo);

  // ---- pernas articuladas (coxa, canela — sob a túnica — e pé v9) ----
  function perna(lado){
   var quadril=new THREE.Group();
   quadril.position.set(0.16*lado,0.98,0);corpo.add(quadril);
   peca(quadril,new THREE.CylinderGeometry(0.105,0.09,0.5,8),pele,0,-0.25,0);
   var joelho=new THREE.Group();joelho.position.set(0,-0.5,0);quadril.add(joelho);
   peca(joelho,new THREE.CylinderGeometry(0.085,0.07,0.46,8),pele,0,-0.23,0);
   var pe=new THREE.Group();pe.position.set(0,-0.46,0);joelho.add(pe);
   // pé do esboço v9: calcanhar, arco, dorso, antepé largo e 5 dedos
   // com unhas, sobre sola de couro com tiras cruzadas e tira no tornozelo
   var sola=esf(0.084,couro,0.72,0.15,1.78);sola.position.set(0,-0.050,0.052);pe.add(sola);
   var solaFrente=esf(0.060,couro,0.92,0.16,1.05);solaFrente.position.set(0,-0.046,0.128);pe.add(solaFrente);
   var calcanharSola=esf(0.052,couro,0.82,0.20,0.95);calcanharSola.position.set(0,-0.052,-0.038);pe.add(calcanharSola);
   var calcanhar=esf(0.044,pele,0.80,0.82,0.95);calcanhar.position.set(0,-0.012,-0.038);pe.add(calcanhar);
   var arco=esf(0.058,pele,0.66,0.52,1.45);arco.position.set(0,-0.016,0.030);pe.add(arco);
   var dorsoPe=esf(0.052,pele,0.72,0.46,1.30);dorsoPe.position.set(0,-0.020,0.072);dorsoPe.rotation.x=0.16;pe.add(dorsoPe);
   var antepe=esf(0.052,pele,0.94,0.42,0.95);antepe.position.set(0,-0.030,0.118);pe.add(antepe);
   var tornozeloPele=esf(0.040,pele,0.85,0.95,0.95);tornozeloPele.position.set(0,0.012,-0.012);pe.add(tornozeloPele);
   [-1,1].forEach(function(l2){
    var maleolo=esf(0.014,pele,0.7,0.9,0.9);
    maleolo.position.set(l2*0.034,0.004,-0.010);pe.add(maleolo);
   });
   var dedosPe=[0.030,0.026,0.023,0.019,0.015];
   for(var d=0;d<5;d++){
    var ordem=lado>0?d:4-d;
    var comp=dedosPe[ordem],raioD=0.0145-ordem*0.0017;
    var dx=-0.038+d*0.019;
    var dedoG=new THREE.Group();
    dedoG.position.set(dx,-0.036,0.152-Math.abs(ordem-0.6)*0.004);
    dedoG.rotation.y=(d-2)*0.05;pe.add(dedoG);
    var fal1=new THREE.Mesh(membroGeo(raioD,raioD*0.9),pele);
    fal1.rotation.x=Math.PI/2-0.22;fal1.scale.y=comp*0.55;fal1.scale.z=0.9;
    fal1.position.set(0,0.001,comp*0.30);dedoG.add(fal1);
    var fal2=new THREE.Mesh(membroGeo(raioD*0.86,raioD*0.78),pele);
    fal2.rotation.x=Math.PI/2-0.38;fal2.scale.y=comp*0.38;fal2.scale.z=0.9;
    fal2.position.set(0,-0.003,comp*0.78);dedoG.add(fal2);
    var unha=esf(raioD*0.72,unhaMat,0.85,0.34,1.15);
    unha.position.set(0,raioD*0.72,comp*0.92);unha.rotation.x=-0.35;dedoG.add(unha);
   }
   // tiras cruzadas de couro sobre o dorso + poste entre os dedos
   [[-0.040,0.122,0.038,0.028],[0.040,0.122,-0.038,0.028],
    [-0.042,0.034,0.040,0.112],[0.042,0.034,-0.040,0.112]].forEach(function(q){
    pe.add(tubo([new THREE.Vector3(q[0],-0.038,q[1]),
     new THREE.Vector3(q[0]*0.30,0.006,(q[1]+q[3])/2),
     new THREE.Vector3(q[2],-0.038,q[3])],0.0102,couro));
   });
   pe.add(tubo([new THREE.Vector3(-0.044,-0.036,0.104),
    new THREE.Vector3(0,-0.008,0.122),
    new THREE.Vector3(0.044,-0.036,0.104)],0.0082,couro));
   var poste=new THREE.Mesh(membroGeo(0.0062,0.0062),couro);
   poste.position.set(lado*-0.019,-0.018,0.150);poste.scale.y=0.050;poste.rotation.x=0.42;pe.add(poste);
   var noPoste=esf(0.009,couro,1,0.75,1);noPoste.position.set(lado*-0.019,-0.006,0.138);pe.add(noPoste);
   var tornozelo=new THREE.Mesh(new THREE.TorusGeometry(0.047,0.0085,10,30),couro);
   tornozelo.rotation.x=Math.PI/2-0.12;tornozelo.position.set(0,0.034,-0.010);pe.add(tornozelo);
   [-1,1].forEach(function(l2){
    pe.add(tubo([new THREE.Vector3(l2*0.044,-0.040,0.020),
     new THREE.Vector3(l2*0.047,-0.004,0.002),
     new THREE.Vector3(l2*0.045,0.030,-0.010)],0.0078,couro));
   });
   return {quadril:quadril,joelho:joelho,pe:pe};
  }
  var pernaE=perna(-1),pernaD=perna(1);

  // ---- túnica longa: saia lathe com dobras verticais até o tornozelo ----
  var saiaGeo=dobrasLathe(new THREE.LatheGeometry([
   [0.55,0.14],[0.545,0.26],[0.52,0.44],[0.48,0.62],
   [0.42,0.78],[0.37,0.90],[0.335,1.00],[0.33,1.10]
  ].map(function(p){return new THREE.Vector2(p[0],p[1]);}),64),0.016,13,1.0);
  var saia=new THREE.Mesh(saiaGeo,tunica);saia.scale.z=0.82;corpo.add(saia);
  var barraSaia=new THREE.Mesh(new THREE.TorusGeometry(0.545,0.012,10,64),tunicaSombra);
  barraSaia.rotation.x=Math.PI/2;barraSaia.position.y=0.15;saia.add(barraSaia);

  var tronco=new THREE.Group();tronco.position.set(0,1.18,0);corpo.add(tronco);
  // peito da túnica em lathe com dobras + ombros + decote em V
  var peitoGeo=dobrasLathe(new THREE.LatheGeometry([
   [0.30,0.0],[0.315,0.14],[0.335,0.30],[0.345,0.44],[0.34,0.52],
   [0.315,0.59],[0.27,0.63],[0.20,0.66],[0.13,0.675]
  ].map(function(p){return new THREE.Vector2(p[0],p[1]);}),64),0.009,17,null);
  var peito=new THREE.Mesh(peitoGeo,tunica);peito.scale.z=0.80;peito.position.y=-0.04;tronco.add(peito);
  var ombrosTunica=esf(0.20,tunica,1.6,0.4,0.85);ombrosTunica.position.y=0.50;tronco.add(ombrosTunica);
  (function(){
   var g=new THREE.BufferGeometry();
   var v=new Float32Array([
    -0.10,0.56,0.26,  0.10,0.56,0.26,  0,0.44,0.30,
    -0.10,0.56,0.26,  0,0.44,0.30,     -0.04,0.50,0.28,
     0.10,0.56,0.26,  0.04,0.50,0.28,  0,0.44,0.30]);
   g.setAttribute('position',new THREE.BufferAttribute(v,3));g.computeVertexNormals();
   tronco.add(new THREE.Mesh(g,pele));
   [-1,1].forEach(function(lado){
    tronco.add(tubo([new THREE.Vector3(lado*0.10,0.565,0.26),
     new THREE.Vector3(lado*0.055,0.50,0.285),
     new THREE.Vector3(lado*0.006,0.435,0.305)],0.009,tunicaSombra));
   });
  })();

  // ---- manto v9: faixa larga vermelha em diagonal com barra dourada,
  // drapeado no ombro, cauda longa até a panturrilha, volta na cintura ----
  var faixaMesh=fitaTecido([
   new THREE.Vector3(0.27,0.52,0.16),new THREE.Vector3(0.26,0.44,0.26),
   new THREE.Vector3(0.17,0.32,0.31),new THREE.Vector3(0.03,0.20,0.33),
   new THREE.Vector3(-0.11,0.08,0.32),new THREE.Vector3(-0.21,-0.04,0.29),
   new THREE.Vector3(-0.27,-0.14,0.26),new THREE.Vector3(-0.29,-0.20,0.24)],
   [[0,0.20],[0.22,0.28],[0.52,0.31],[0.80,0.29],[0.93,0.24],[1,0.15]],faixaMat);
  tronco.add(faixaMesh);
  var barraFaixa=peca(tronco,new THREE.BoxGeometry(0.30,0.05,0.02),ouro,-0.235,-0.09,0.29);
  barraFaixa.rotation.z=0.62; // barra dourada atravessando a faixa vermelha
  var drapeOmbro=fitaTecido([
   new THREE.Vector3(0.26,0.44,0.24),new THREE.Vector3(0.28,0.52,0.06),
   new THREE.Vector3(0.27,0.46,-0.16),new THREE.Vector3(0.24,0.32,-0.26)],
   [[0,0.21],[0.5,0.23],[1,0.21]],faixaMat);
  tronco.add(drapeOmbro);
  var faixaCostas=fitaTecido([
   new THREE.Vector3(0.28,0.10,0.28),new THREE.Vector3(0.32,-0.15,0.38),
   new THREE.Vector3(0.33,-0.40,0.42),new THREE.Vector3(0.31,-0.62,0.41),
   new THREE.Vector3(0.28,-0.80,0.39),new THREE.Vector3(0.26,-0.88,0.37)],
   [[0,0.22],[0.30,0.25],[0.58,0.24],[0.82,0.20],[0.95,0.15],[1,0.10]],faixaMat);
  tronco.add(faixaCostas);
  var voltaCintura=fitaTecido([
   new THREE.Vector3(-0.30,0.02,0.26),new THREE.Vector3(-0.33,0.0,-0.03),
   new THREE.Vector3(0,-0.01,-0.30),new THREE.Vector3(0.33,0.01,-0.03),
   new THREE.Vector3(0.30,0.04,0.27)],
   [[0,0.22],[0.5,0.21],[1,0.22]],faixaMat,new THREE.Vector3(0,1,0));
  tronco.add(voltaCintura);

  // ---- corda: 2 voltas + nó + 2 borlas (grupo; pose() balança rotation.z) ----
  var corda=new THREE.Group();tronco.add(corda);
  var corda1=new THREE.Mesh(new THREE.TorusGeometry(0.35,0.03,10,64),cordaMat);
  corda1.rotation.x=Math.PI/2;corda1.scale.set(1,0.86,1);corda1.position.y=-0.08;corda.add(corda1);
  var corda2=new THREE.Mesh(new THREE.TorusGeometry(0.345,0.021,10,64),cordaMat);
  corda2.rotation.x=Math.PI/2;corda2.scale.set(1,0.86,1);corda2.position.y=-0.115;corda.add(corda2);
  var no=esf(0.06,cordaMat,1.15,0.80,0.70);no.position.set(0.14,-0.10,0.30);corda.add(no);
  [-0.03,0.05].forEach(function(dx){
   var fio=cil(0.018,0.018,0.3,cordaMat,6);fio.position.set(0.14+dx,-0.28,0.31);corda.add(fio);
   var borla=new THREE.Mesh(new THREE.ConeGeometry(0.045,0.12,7),cordaMat);
   borla.rotation.x=Math.PI;borla.position.set(0.14+dx,-0.47,0.31);corda.add(borla);
  });

  // ---- cabeça v9: tudo dentro de um grupo em escala 1.78, para portar
  // as coordenadas do Test v9 sem reescrever nenhuma — rosto oval
  // esculpido, nariz em grupo, olhos amendoados, boca serena, bigode e
  // barba em mechas, cabelo com casca MAIOR que a cabeça + mechas ----
  var cabeca=new THREE.Group();cabeca.position.set(0,0.62,0);tronco.add(cabeca);
  var HC0=new THREE.Group();HC0.scale.setScalar(1.78);HC0.position.y=-0.053;cabeca.add(HC0);
  var pescocoG=new THREE.Group();HC0.add(pescocoG);
  var HC=new THREE.Group();HC.position.set(0,0.030,0);HC0.add(HC);

  // pescoço afunilado que funde nos ombros
  (function(){
   var perfil=[[0.092,-0.175],[0.078,-0.125],[0.062,-0.070],[0.054,-0.020],
    [0.051,0.025],[0.054,0.062],[0.050,0.085]]
    .map(function(p){return new THREE.Vector2(p[0],p[1]);});
   var pescoco=new THREE.Mesh(new THREE.LatheGeometry(perfil,32),pele);
   pescoco.scale.z=0.88;pescoco.position.z=-0.004;pescocoG.add(pescoco);
   var pomo=esf(0.014,pele,0.85,0.72,0.52);
   pomo.position.set(0,-0.014,0.043);pescocoG.add(pomo);
   [-1,1].forEach(function(lado){
    var trap=esf(0.054,pele,1.35,0.44,0.78);
    trap.position.set(lado*0.080,-0.128,-0.012);
    trap.rotation.z=lado*-0.42;pescocoG.add(trap);
   });
  })();

  // rosto oval esculpido: testa suave, maçãs, mandíbula que afina
  var rostoGeo=(function(){
   var g=new THREE.SphereGeometry(0.118,40,28),pos=g.attributes.position;
   for(var i=0;i<pos.count;i++){
    var x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);
    var nx=x/0.118,ny=y/0.118,nz=z/0.118;
    var largura=0.90+0.055*Math.exp(-Math.pow((ny+0.04)/0.30,2))
     -0.24*suave(-0.22,-0.95,ny)+0.015*suave(0.45,0.95,ny);
    x*=largura;
    z*=0.94-0.05*suave(0,-0.9,ny);
    if(nz>0.15){
     z+=0.0038*Math.exp(-Math.pow((ny-0.32)/0.15,2))*nz;
     z-=0.0036*Math.exp(-Math.pow((Math.abs(nx)-0.33)/0.19,2))
      *Math.exp(-Math.pow((ny-0.17)/0.14,2))*nz;
     z+=0.0042*Math.exp(-Math.pow((Math.abs(nx)-0.56)/0.23,2))
      *Math.exp(-Math.pow((ny+0.04)/0.23,2))*nz;
     z-=0.0022*Math.exp(-Math.pow((ny+0.36)/0.12,2))*nz;
     if(ny<-0.74)z+=0.006*suave(-0.74,-1,ny)*nz;
     if(ny>0.40)z*=0.975;
    }
    if(ny<0)y*=1.08;
    pos.setXYZ(i,x,y,z);
   }
   g.computeVertexNormals();return g;
  })();
  var rosto=new THREE.Mesh(rostoGeo,pele);
  rosto.scale.set(0.94,1.13,1);rosto.position.y=0.082;HC.add(rosto);
  [-1,1].forEach(function(lado){
   var orelha=esf(0.025,pele,0.36,0.86,0.60);
   orelha.position.set(lado*0.092,0.066,-0.004);HC.add(orelha);
   var orelhaInt=esf(0.015,peleS,0.28,0.68,0.48);
   orelhaInt.position.set(lado*0.097,0.066,-0.002);HC.add(orelhaInt);
   HC.add(tubo([new THREE.Vector3(lado*0.098,0.082,0.006),
    new THREE.Vector3(lado*0.101,0.066,-0.004),
    new THREE.Vector3(lado*0.097,0.050,-0.002)],0.0028,peleS));
  });

  // nariz reto: glabela, ponte, dorso, ponta, asas, narinas, columela
  (function(){
   var glabela=esf(0.0135,pele,1.25,0.72,0.52);
   glabela.position.set(0,0.114,0.099);HC.add(glabela);
   var ponte=cil(0.0126,0.0126,0.042,pele,10);
   ponte.position.set(0,0.086,0.105);ponte.rotation.x=0.09;ponte.scale.set(0.92,1,0.82);HC.add(ponte);
   var dorso=esf(0.0138,pele,0.86,1.72,0.60);
   dorso.position.set(0,0.076,0.106);dorso.rotation.x=0.08;HC.add(dorso);
   [-1,1].forEach(function(lado){
    var parede=esf(0.0115,pele,0.62,1.85,0.62);
    parede.position.set(lado*0.0105,0.074,0.101);parede.rotation.x=0.08;
    parede.rotation.z=lado*0.10;HC.add(parede);
   });
   var supraponta=esf(0.0118,pele,0.94,0.72,0.80);
   supraponta.position.set(0,0.056,0.110);HC.add(supraponta);
   var ponta=esf(0.0142,pele,1.10,0.86,0.96);
   ponta.position.set(0,0.045,0.115);HC.add(ponta);
   var columela=esf(0.0068,pele,0.78,1.20,0.78);
   columela.position.set(0,0.033,0.109);HC.add(columela);
   [-1,1].forEach(function(lado){
    var asa=esf(0.0112,pele,1.14,0.88,0.96);
    asa.position.set(lado*0.0162,0.038,0.107);asa.rotation.y=lado*0.38;HC.add(asa);
    var asaTopo=esf(0.0078,pele,0.90,0.62,0.74);
    asaTopo.position.set(lado*0.0148,0.045,0.103);HC.add(asaTopo);
    var narina=esf(0.0064,narinaMat,1.38,0.62,0.72);
    narina.position.set(lado*0.0088,0.0318,0.1150);narina.rotation.z=lado*-0.28;HC.add(narina);
   });
   var filtro=esf(0.0072,peleS,0.52,1.1,0.40);
   filtro.position.set(0,0.022,0.103);HC.add(filtro);
  })();

  // olhos amendoados, serenos, simétricos, olhando para frente
  [-1,1].forEach(function(lado){
   var cx=lado*0.0395,cy=0.1080;
   var olhoG=new THREE.Group();olhoG.position.set(cx,cy,0);HC.add(olhoG);
   var cavidade=esf(0.0200,peleS,1.46,0.78,0.30);
   cavidade.position.set(0,0.001,0.094);cavidade.rotation.y=lado*-0.10;olhoG.add(cavidade);
   var branco=esf(0.0184,brancoOlho,1.42,0.74,0.42);
   branco.position.set(0,0,0.0985);branco.rotation.y=lado*-0.08;olhoG.add(branco);
   var iris=new THREE.Mesh(new THREE.CircleGeometry(0.0119,24),irisMat);
   iris.position.set(0,-0.0004,0.1078);olhoG.add(iris);
   var pupila=new THREE.Mesh(new THREE.CircleGeometry(0.0052,20),pupilaMat);
   pupila.position.set(0,-0.0004,0.1086);olhoG.add(pupila);
   var brilho=esf(0.0027,brilhoOlho,1,1,0.5);
   brilho.position.set(-0.0038,0.0040,0.1083);olhoG.add(brilho);
   var caruncula=esf(0.0032,material(0xc98a72,{roughness:0.55}),1,0.75,0.5);
   caruncula.position.set(-lado*0.0215,-0.0012,0.100);olhoG.add(caruncula);
   var palpebra=esf(0.0172,pele,1.52,0.34,0.36);
   palpebra.position.set(0,0.0134,0.0964);palpebra.rotation.y=lado*-0.08;olhoG.add(palpebra);
   var palpebraBaixo=esf(0.0152,pele,1.42,0.30,0.30);
   palpebraBaixo.position.set(0,-0.0106,0.0968);palpebraBaixo.rotation.y=lado*-0.08;olhoG.add(palpebraBaixo);
   olhoG.add(tubo([new THREE.Vector3(-lado*0.0272,0.0006,0.0995),
    new THREE.Vector3(-lado*0.0165,0.0078,0.1052),
    new THREE.Vector3(-lado*0.004,0.0106,0.1074),
    new THREE.Vector3(lado*0.010,0.0102,0.1060),
    new THREE.Vector3(lado*0.021,0.0066,0.1022),
    new THREE.Vector3(lado*0.0272,0.0010,0.0966)],0.0023,cilioMat));
   // sobrancelha longa e arqueada, cheia na raiz e afilando na cauda
   var sobraG=new THREE.Group();
   sobraG.position.set(cx,0.1275,0.1035);sobraG.rotation.y=lado*-0.20;HC.add(sobraG);
   var sobra=tubo([new THREE.Vector3(-lado*0.029,-0.0024,0.002),
    new THREE.Vector3(-lado*0.015,0.0026,0.004),
    new THREE.Vector3(lado*0.002,0.0058,0.003),
    new THREE.Vector3(lado*0.018,0.0020,0.000),
    new THREE.Vector3(lado*0.030,-0.0036,-0.004)],0.0044,sobraMat);
   sobra.scale.z=0.55;sobraG.add(sobra);
   var sobraFina=tubo([new THREE.Vector3(-lado*0.024,0.0018,0.001),
    new THREE.Vector3(-lado*0.008,0.0052,0.003),
    new THREE.Vector3(lado*0.010,0.0046,0.001),
    new THREE.Vector3(lado*0.025,-0.0008,-0.004)],0.0020,sobraFinaMat);
   sobraFina.scale.z=0.5;sobraG.add(sobraFina);
  });

  // boca serena e cheia, livre da barba e do bigode
  (function(){
   [-1,1].forEach(function(lado){
    var lobo=esf(0.0146,labioSup,1.52,0.50,0.60);
    lobo.position.set(lado*0.0130,0.0134,0.0976);lobo.rotation.z=lado*-0.10;HC.add(lobo);
    var canto=esf(0.0052,material(0x8a4c38,{roughness:0.58}),1.05,0.62,0.60);
    canto.position.set(lado*0.0292,0.0104,0.0926);HC.add(canto);
   });
   var cupido=esf(0.0062,labioSup,1.15,0.55,0.55);
   cupido.position.set(0,0.0152,0.0985);HC.add(cupido);
   var labioInf=esf(0.0156,labioInf,1.70,0.66,0.62);
   labioInf.position.set(0,0.0018,0.0976);HC.add(labioInf);
   HC.add(tubo([new THREE.Vector3(-0.0292,0.0116,0.0946),
    new THREE.Vector3(-0.0145,0.0074,0.1016),
    new THREE.Vector3(-0.004,0.0094,0.1030),
    new THREE.Vector3(0.004,0.0094,0.1030),
    new THREE.Vector3(0.0145,0.0074,0.1016),
    new THREE.Vector3(0.0292,0.0116,0.0946)],0.0020,linhaBoca));
  })();

  // bigode varrido em mechas finas ligando na barba, sem cobrir a boca
  [-1,1].forEach(function(lado){
   for(var f=0;f<3;f++){
    var bigode=mechaMacia(0.028+f*0.005,0.013-f*0.0015,lado*(2.1+f*1.3),
     matsBarba[(f+1)%5],lado*0.012,0.004,0.0026);
    bigode.position.set(lado*(0.003+f*0.007),0.033-f*0.002,0.098-f*0.002);
    bigode.rotation.z=lado*(1.28-f*0.22);bigode.rotation.y=lado*-0.14;HC.add(bigode);
   }
  });

  // barba curta e cheia seguindo a mandíbula, em mechas — sem bloco escuro
  (function(){
   var fundoGeo=new THREE.SphereGeometry(0.100,32,24);
   var pos=fundoGeo.attributes.position;
   for(var i=0;i<pos.count;i++){
    var x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);
    var teto=-0.048+Math.pow(Math.abs(x)/0.082,2)*0.078;
    if(z>-0.02&&y>teto){
     var f=0.78;pos.setXYZ(i,x*f,y*f-0.014,z*f);
    }
   }
   fundoGeo.computeVertexNormals();
   var fundo=new THREE.Mesh(fundoGeo,barbaEscura);
   fundo.scale.set(0.70,0.50,0.67);fundo.position.set(0,-0.033,-0.005);HC.add(fundo);
   for(var camada=0;camada<3;camada++){
    var n=23-camada*3;
    for(var k=0;k<n;k++){
     var a=(k/(n-1)-0.5)*2.30;
     var centro=Math.cos(a),ladoA=Math.sin(a);
     var comp=(0.028+centro*0.026+((k*29+camada*13)%7)*0.0018)*(1-camada*0.07);
     var mecha=mechaMacia(comp,0.031-camada*0.002,k*1.37+camada*2.4,
      matsBarba[(k+camada)%5],ladoA*0.008,0.010,0.0034);
     mecha.position.set(ladoA*(0.068-camada*0.004),
      -0.042+Math.abs(ladoA)*0.054-camada*0.004,
      centro*(0.070-camada*0.003)+0.014+camada*0.006);
     mecha.rotation.y=a*0.80;mecha.rotation.x=0.10+centro*0.08;HC.add(mecha);
    }
   }
   [-0.020,-0.010,0,0.010,0.020].forEach(function(dx,i){
    var ponta=mechaMacia(0.058-Math.abs(dx)*0.55,0.029,i*2.2,matsBarba[i%5],dx*0.35,0.013,0.004);
    ponta.position.set(dx,-0.042,0.078-Math.abs(dx)*0.35);
    ponta.rotation.x=0.15;HC.add(ponta);
   });
   [-1,1].forEach(function(lado){
    for(var f2=0;f2<4;f2++){
     var cost=mechaMacia(0.118-f2*0.011,0.026,f2*1.9+lado,matsBarba[f2%5],
      lado*0.003,0.006,0.005);
     cost.position.set(lado*(0.088-f2*0.004),0.078-f2*0.008,0.034-f2*0.013);
     cost.rotation.y=lado*(0.55-f2*0.10);HC.add(cost);
    }
   });
  })();

  // cabelo: casca MAIOR que a cabeça cobrindo o topo inteiro, sem vão
  // de pele; risca ao meio; mechas estreitas onduladas na frente,
  // laterais e costas caindo até o peito/meio das costas
  (function(){
   var cascaGeo=new THREE.SphereGeometry(0.119,40,28);
   var pos=cascaGeo.attributes.position;
   for(var i=0;i<pos.count;i++){
    var x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);
    var nx=x/0.119,ny=y/0.119,nz=z/0.119;
    var linha;
    if(nz>=0)linha=-0.10+0.92*Math.pow(nz,1.35)+0.07*Math.max(0,1-Math.abs(nx)/0.38)*Math.pow(nz,2);
    else linha=-0.10+0.58*nz;
    if(nz>0.15)linha+=Math.sin(nx*15.0+nz*7.0)*0.028+Math.sin(nx*31.0)*0.012;
    var emerge=suave(linha-0.20,linha+0.045,ny);
    var escala=0.74+0.26*emerge;
    x*=escala;y*=escala;z*=escala;
    var sulco=(Math.sin(Math.atan2(nx,Math.max(ny,0.10))*11.0+nz*2.4)*0.0026
     +Math.sin(nx*26.0-nz*7.0+ny*4.0)*0.0013)*emerge;
    var r=Math.hypot(x,y,z)||1;
    x+=x/r*sulco;y+=y/r*sulco;z+=z/r*sulco;
    if(ny>0.72)y-=0.0045*(ny-0.72)/0.28*emerge;
    pos.setXYZ(i,x,y,z);
   }
   cascaGeo.computeVertexNormals();
   var casca=new THREE.Mesh(cascaGeo,cabelo);
   casca.scale.set(0.962,1.145,1.018);casca.position.set(0,0.088,-0.010);HC.add(casca);
   var risca=esf(0.026,cabeloEscuro,0.15,0.10,2.10);
   risca.position.set(0,0.2175,0.006);risca.rotation.x=0.16;HC.add(risca);
  })();
  // mechas varrendo da risca ao meio, da testa até a nuca
  [-1,1].forEach(function(lado){
   for(var f=0;f<9;f++){
    var t=f/8;
    var topo=mechaMacia(0.46+((f*41)%9)*0.011,0.044,f*0.72+lado*0.7,matsFios[f%5],
     lado*-0.050,-0.012-t*0.018,0.027,lado*0.052,0.010);
    topo.position.set(lado*(0.004+t*0.036),0.224-t*t*0.040,0.052-t*0.138);
    topo.rotation.z=lado*(0.42-t*0.20);
    topo.rotation.y=lado*(0.08+t*0.60);HC.add(topo);
   }
  });
  // mechas da linha do cabelo emoldurando a testa e as têmporas
  [-1,1].forEach(function(lado){
   for(var f=0;f<6;f++){
    var t=f/5;
    var frente=mechaMacia(0.43-t*0.020+((f*31)%7)*0.010,0.040,f*0.75+lado*0.5,
     matsFios[(f+2)%5],lado*-0.036,-0.010,0.028,lado*0.046,0.010);
    frente.position.set(lado*(0.054+t*0.040),0.210-t*0.048,0.046-t*0.038);
    frente.rotation.z=lado*(0.32-t*0.16);
    frente.rotation.y=lado*(0.05+t*0.45);HC.add(frente);
   }
  });
  // laterais: mechas estreitas em camadas ao redor da cabeça
  [-1,1].forEach(function(lado){
   for(var camada=0;camada<2;camada++){
    for(var f=0;f<9;f++){
     var t=f/8;
     var phi=0.34+t*2.26;
     var grupo=mechaMacia(0.395+((f*37+camada*17)%11)/10*0.095,
      0.033-(f%3)*0.002,f*0.85+lado*1.1+camada*1.7,matsFios[(f+camada)%5],
      0,-0.030-t*0.008,0.036,0,0.010-camada*0.004);
     grupo.position.set(
      lado*(0.090+camada*0.007)*Math.sin(phi),
      0.192-Math.sin(phi)*0.034-camada*0.010,
      0.095*Math.cos(phi)-0.012+camada*0.004);
     grupo.rotation.y=lado*phi*0.94;
     grupo.rotation.z=lado*0.02;HC.add(grupo);
    }
   }
   for(var s2=0;s2<7;s2++){
    var t2=s2/6,phi2=0.52+t2*1.95;
    var fino=mechaMacia(0.42+((s2*53)%10)/10*0.075,0.015,s2*2.9+lado,
     matsFios[(s2+1)%5],0,-0.026-t2*0.008,0.020,0,0.012);
    fino.position.set(lado*0.100*Math.sin(phi2),0.184-Math.sin(phi2)*0.030,
     0.100*Math.cos(phi2)-0.010);
    fino.rotation.y=lado*phi2*0.94;
    fino.rotation.z=lado*0.015;HC.add(fino);
   }
  });
  // costas: mechas onduladas escalonadas até o meio das costas
  var cabeloCostas=new THREE.Group();
  cabeloCostas.position.set(0,0.132,-0.098);HC.add(cabeloCostas);
  (function(){
   for(var camada=0;camada<2;camada++){
    for(var i=0;i<10;i++){
     var x=(i/9-0.5)*(0.172-camada*0.018);
     var mecha=mechaMacia(0.49+Math.cos(x*7)*0.035+((i*31+camada*13)%7)*0.011,
      0.040,i*0.85+camada*1.6,matsFios[(i+camada)%5],x*0.30,-0.018,0.026,0,0.011-camada*0.004);
     mecha.position.set(x,0.016-camada*0.014,-Math.abs(x)*0.24+camada*0.008);
     mecha.rotation.y=-x*1.25;cabeloCostas.add(mecha);
    }
   }
  })();

  // ---- braços v9: manga larga de sino até o pulso, mão alongada com
  // palma, 4 dedos em 3 falanges com juntas e unhas, polegar oposto ----
  function mao(lado){
   var g=new THREE.Group();
   var punho=new THREE.Mesh(new THREE.TorusGeometry(0.094,0.008,10,32),tunicaSombra);
   punho.rotation.x=Math.PI/2;punho.position.y=0.012;g.add(punho);
   var interior=new THREE.Mesh(new THREE.CircleGeometry(0.088,24),
    material(0xbfae8e,{roughness:0.95,side:THREE.DoubleSide}));
   interior.rotation.x=Math.PI/2;interior.position.y=0.006;g.add(interior);
   var pulsoM=new THREE.Mesh(membroGeo(0.027,0.030),pele);
   pulsoM.scale.y=0.075;pulsoM.scale.z=0.82;pulsoM.position.y=0.012;g.add(pulsoM);
   var palma=esf(0.044,pele,0.80,1.32,0.40);
   palma.position.set(0,-0.072,0.002);g.add(palma);
   var dorsoMao=esf(0.038,pele,0.86,1.22,0.36);
   dorsoMao.position.set(0,-0.068,0.012);g.add(dorsoMao);
   var tenar=esf(0.026,pele,0.78,1.25,0.62);
   tenar.position.set(lado*-0.026,-0.062,0.010);tenar.rotation.z=lado*0.35;g.add(tenar);
   var hipotenar=esf(0.022,pele,0.70,1.20,0.55);
   hipotenar.position.set(lado*0.028,-0.070,0.008);g.add(hipotenar);
   var comprimentos=[0.078,0.090,0.084,0.064];
   var raios=[0.0126,0.0130,0.0126,0.0112];
   for(var d=0;d<4;d++){
    var bx=-0.0345+d*0.023;
    var dedoG=new THREE.Group();
    dedoG.position.set(bx,-0.122-Math.abs(d-1.5)*0.004,0.006);
    dedoG.rotation.z=(d-1.5)*0.075;
    dedoG.rotation.x=0.06;
    g.add(dedoG);
    var junta=esf(raios[d]*1.12,pele,1,0.9,0.92);dedoG.add(junta);
    var y=0,curva=0.05;
    var fracoes=[0.42,0.33,0.25];
    for(var seg=0;seg<3;seg++){
     var comp=comprimentos[d]*fracoes[seg];
     var falange=cil(raios[d]*(1-seg*0.13)*0.92,raios[d]*(1-seg*0.13)*0.85,comp*0.82+raios[d],pele,8);
     falange.scale.z=0.88;
     falange.position.set(0,y-comp/2,Math.sin(curva)*comp*0.4);
     falange.rotation.x=curva;
     dedoG.add(falange);
     if(seg<2){
      var junta2=esf(raios[d]*(0.98-seg*0.12),pele,1,0.88,0.9);
      junta2.position.set(0,y-comp,Math.sin(curva)*comp*0.8);
      dedoG.add(junta2);
     }
     y-=comp;curva+=0.10;
    }
    var unha=esf(0.0082,unhaMat,0.82,1.25,0.34);
    unha.position.set(0,y+0.010,0.0105);
    unha.rotation.x=0.28;
    dedoG.add(unha);
    var pontaDedo=esf(raios[d]*0.80,pele,0.95,1.05,0.9);
    pontaDedo.position.set(0,y+0.002,0.004);
    dedoG.add(pontaDedo);
   }
   // polegar oposto, afastado da palma, com unha
   var polegarG=new THREE.Group();
   polegarG.position.set(lado*-0.038,-0.058,0.014);
   polegarG.rotation.z=lado*-0.58;
   polegarG.rotation.x=-0.18;
   polegarG.rotation.y=lado*0.25;
   g.add(polegarG);
   var metacarpo=cil(0.0150*0.92,0.0150*0.85,0.032+0.015,pele,8);
   metacarpo.scale.z=0.85;metacarpo.position.y=-0.024;polegarG.add(metacarpo);
   var juntaP=esf(0.0125,pele,1,0.9,0.9);juntaP.position.y=-0.050;polegarG.add(juntaP);
   var falangeP=cil(0.0126*0.92,0.0126*0.85,0.030+0.0126,pele,8);
   falangeP.scale.z=0.86;falangeP.position.set(0,-0.072,0.004);falangeP.rotation.x=0.14;
   polegarG.add(falangeP);
   var unhaP=esf(0.0088,unhaMat,0.85,1.2,0.34);
   unhaP.position.set(0,-0.088,0.011);unhaP.rotation.x=0.3;polegarG.add(unhaP);
   return g;
  }
  function braco(lado){
   var ombro=new THREE.Group();
   ombro.position.set(0.34*lado,0.42,0);tronco.add(ombro);
   var ombroCap=esf(0.14,tunica,1.0,0.75,0.9);ombroCap.position.set(0,0.02,0);ombro.add(ombroCap);
   var mangaCima=new THREE.Mesh(mangaGeo(
    [[0.13,0.05],[0.135,-0.15],[0.14,-0.30],[0.15,-0.45],[0.155,-0.54]],0.004),tunica);
   ombro.add(mangaCima);
   var cotovelo=new THREE.Group();
   cotovelo.position.set(0.06*lado,-0.54,0);ombro.add(cotovelo);
   var cotoveloCap=esf(0.085,tunica,1,0.9,1);cotovelo.add(cotoveloCap);
   var mangaBaixo=new THREE.Mesh(mangaGeo(
    [[0.10,0.05],[0.105,-0.12],[0.12,-0.25],[0.14,-0.33],[0.15,-0.38]],0.005),tunica);
   cotovelo.add(mangaBaixo);
   var pulso=new THREE.Group();pulso.position.set(0,-0.38,0);cotovelo.add(pulso);
   var m=mao(lado);pulso.add(m);
   return {ombro:ombro,cotovelo:cotovelo,pulso:pulso,mao:m};
  }
  var bracoE=braco(-1),bracoD=braco(1);
  // pão na mão direita (Comer) e maço de madeira (Trabalhar)
  var paoMao=peca(bracoD.mao,new THREE.SphereGeometry(0.09,12,9),
   material(0xd9a45b),0,-0.14,0.05);
  paoMao.scale.set(1.2,0.7,0.9);paoMao.visible=false;
  var maco=new THREE.Group();maco.visible=false;
  bracoD.mao.add(maco);
  var cabo=peca(maco,new THREE.CylinderGeometry(0.028,0.032,0.52,8),
   material(0x9a6a38),0,-0.2,0.02);
  var cabecaMaco=peca(maco,new THREE.CylinderGeometry(0.11,0.11,0.3,12),
   material(0xb5854d),0,-0.48,0.02);
  cabecaMaco.rotation.z=Math.PI/2;
  peca(maco,new THREE.CylinderGeometry(0.045,0.045,0.315,10),
   material(0x8a5a33),0,-0.48,0.02).rotation.z=Math.PI/2;
  return {raiz:raiz,corpo:corpo,tronco:tronco,cabeca:cabeca,
   pernaE:pernaE,pernaD:pernaD,bracoE:bracoE,bracoD:bracoD,
   paoMao:paoMao,maco:maco,saia:saia,cabeloCostas:cabeloCostas,
   faixa:faixaMesh,faixaCostas:faixaCostas,corda:corda};
 }
 // Controles padrão: joystick 132, botões na caixa 132
 var pauseBtn=el('button','jfab-pause','❚❚');
 pauseBtn.type='button';pauseBtn.setAttribute('aria-label','Menu Cristão');
 tela.appendChild(pauseBtn);
 var joyEl=el('div','jfab-joy');
 var knob=el('div','jfab-knob');joyEl.appendChild(knob);
 tela.appendChild(joyEl);
 var botoes=el('div','jfab-botoes');
 var btnAcao=el('button','jfab-btn jfab-btn-acao','Ação');
 var btnOrar=el('button','jfab-btn jfab-btn-orar','Orar');
 var btnCorrer=el('button','jfab-btn jfab-btn-correr','Correr');
 var btnPular=el('button','jfab-btn jfab-btn-pular','Pular');
 [btnAcao,btnOrar,btnCorrer,btnPular].forEach(function(b){
  b.type='button';botoes.appendChild(b);});
 tela.appendChild(botoes);
 var virar=el('button','jfab-virar','Toque para voltar deitado');
 virar.type='button';virar.style.display='none';
 virar.onclick=function(){S.tentarDeitado();};
 tela.appendChild(virar);

 function acaoNecessaria(){
  var j=S.jogador;
  if(Math.hypot(j.x-mesaPos.x,j.z-mesaPos.z)<4.2)
   return {id:'comer',rotulo:'Comer'};
  if(Math.hypot(j.x-bancadaPos.x,j.z-bancadaPos.z)<4.2)
   return {id:'trabalhar',rotulo:'Trabalhar'};
  return {id:'ensinar',rotulo:'Ensinar'};
 }
 function atualizarBotaoAcao(){
  var a=acaoNecessaria();
  btnAcao.textContent=S.acao?a.rotulo:(a.id==='ensinar'?'Ação':a.rotulo);
  btnAcao.classList.toggle('ativo',!!S.acao);
  btnOrar.classList.toggle('ativo',S.estado==='orar');
 }
 btnAcao.addEventListener('pointerdown',function(e){
  e.preventDefault();
  if(S.pausado)return;
  if(S.acao){S.acao=null;S.estado='parado';}
  else{S.acao=acaoNecessaria().id;S.estado=S.acao;S.tempoAcao=0;}
  atualizarBotaoAcao();
 });
 btnOrar.addEventListener('pointerdown',function(e){
  e.preventDefault();
  if(S.pausado)return;
  S.acao=null;
  S.estado=S.estado==='orar'?'parado':'orar';
  atualizarBotaoAcao();
 });
 btnCorrer.addEventListener('pointerdown',function(e){
  e.preventDefault();S.correndo=true;btnCorrer.classList.add('ativo');});
 ['pointerup','pointercancel','pointerleave'].forEach(function(ev){
  btnCorrer.addEventListener(ev,function(){
   S.correndo=false;btnCorrer.classList.remove('ativo');});});
 function pular(){ // pulo instantâneo (o buffer no pouso chama este)
  var j=S.jogador;
  if(S.pausado)return;
  if(j.noAr){S.bufferPuloAte=S.tempo+0.12;return;} // buffer 120 ms (Prime)
  S.acao=null;S.estado='parado';
  j.vy=FABRICANDO_PRIME.vyPulo;j.noAr=true;
  atualizarBotaoAcao();
 }
 function prepararPulo(){ // segurar Pular: agacha (v1.12); soltar: pula
  var j=S.jogador;
  if(S.pausado||j.noAr){pular();return;}
  if(S.estado==='agachar')return;
  S.acao=null;S.estado='agachar';
  atualizarBotaoAcao();
 }
 function soltarPulo(){
  if(S.pausado)return;
  if(S.estado==='agachar')pular();
 }
 btnPular.addEventListener('pointerdown',function(e){
  e.preventDefault();prepararPulo();});
 ['pointerup','pointercancel','pointerleave'].forEach(function(ev){
  btnPular.addEventListener(ev,function(){soltarPulo();});});

 function soltarJoy(){
  S.joy.x=0;S.joy.y=0;S.joy.id=null;
  knob.style.transform='translate(-50%,-50%)';
 }
 S.soltarJoy=soltarJoy;
 function joyMexer(e){
  var r=joyEl.getBoundingClientRect();
  var dx=(e.clientX-(r.left+r.width/2))/(r.width/2);
  var dy=(e.clientY-(r.top+r.height/2))/(r.height/2);
  var m=Math.hypot(dx,dy);
  if(m>1){dx/=m;dy/=m;}
  var mag=Math.hypot(dx,dy);
  if(mag<0.12){dx=0;dy=0;}
  else{var esc=(mag-0.12)/0.88/mag;dx*=esc;dy*=esc;}
  S.joy.x=dx;S.joy.y=dy;
  knob.style.transform='translate(calc(-50% + '+(dx*36)+'px), calc(-50% + '+(dy*36)+'px))';
 }
 joyEl.addEventListener('pointerdown',function(e){
  if(S.joy.id!==null)return;
  S.joy.id=e.pointerId;
  try{joyEl.setPointerCapture(e.pointerId);}catch(err){}
  joyMexer(e);
 });
 joyEl.addEventListener('pointermove',function(e){
  if(e.pointerId===S.joy.id)joyMexer(e);});
 ['pointerup','pointercancel','lostpointercapture'].forEach(function(ev){
  joyEl.addEventListener(ev,function(e){
   if(e.pointerId===S.joy.id)soltarJoy();});});
 window.addEventListener('blur',soltarJoy);
 S.aoVisibilidade=function(){
  if(document.hidden){soltarJoy();S.salvarSnapshot();}
  else verificarVirar();
 };
 document.addEventListener('visibilitychange',S.aoVisibilidade);
 S.aoTeclaBaixo=function(e){
  S.teclas[e.key.toLowerCase()]=true;
  if(e.key===' ')pular();
 };
 S.aoTeclaCima=function(e){S.teclas[e.key.toLowerCase()]=false;};
 window.addEventListener('keydown',S.aoTeclaBaixo);
 window.addEventListener('keyup',S.aoTeclaCima);

 // Arrastar gira a câmera 360; pinça dá zoom
 cenaEl.addEventListener('pointerdown',function(e){
  S.dedos.set(e.pointerId,{x:e.clientX,y:e.clientY});});
 cenaEl.addEventListener('pointermove',function(e){
  if(!S.dedos.has(e.pointerId))return;
  var ant=S.dedos.get(e.pointerId);
  S.dedos.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(S.dedos.size===1){
   S.camGiro-=(e.clientX-ant.x)*0.0052;
   S.camAltura=clamp(S.camAltura+(e.clientY-ant.y)*0.0035,0.10,1.05);
  }else if(S.dedos.size===2){
   var pts=Array.from(S.dedos.values());
   var d=Math.hypot(pts[0].x-pts[1].x,pts[0].y-pts[1].y);
   if(S.pincaAnt)S.camDist=clamp(S.camDist*S.pincaAnt/d,6,24);
   S.pincaAnt=d;
  }
 });
 function soltarDedo(e){
  S.dedos.delete(e.pointerId);
  if(S.dedos.size<2)S.pincaAnt=0;
 }
 cenaEl.addEventListener('pointerup',soltarDedo);
 cenaEl.addEventListener('pointercancel',soltarDedo);
 S.aoRedimensionar=function(){
  camera.aspect=window.innerWidth/window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth,window.innerHeight);
  verificarVirar();
 };
 window.addEventListener('resize',S.aoRedimensionar);
 function verificarVirar(){
  virar.style.display=
   window.innerHeight>window.innerWidth?'block':'none';
 }

 // Menu Cristão (pause apenas, sem botão duplicado)
 var menuFundo=null;
 function fecharMenu(){
  if(menuFundo){menuFundo.remove();menuFundo=null;}
  S.pausado=false;
 }
 function abrirMenu(){
  if(menuFundo)return;
  S.pausado=true;soltarJoy();
  menuFundo=el('div','jfab-menu-fundo');
  var caixa=el('div','jfab-menu');
  caixa.appendChild(el('h3',null,'Menu Cristão'));
  caixa.appendChild(el('p',null,'Ministério de Jesus — Fabricando\nMapa 1 · teste do criador'));
  var continuar=el('button','jfab-menu-item dourado','Continuar');
  continuar.type='button';continuar.onclick=fecharMenu;
  var regras=el('button','jfab-menu-item','Regras');
  regras.type='button';
  regras.onclick=function(){
   caixa.querySelector('p').textContent=
    'Joystick anda · arrastar gira a câmera · dois dedos zoom. '+
    'Ação muda conforme a situação: perto da mesa vira Comer, '+
    'perto da bancada vira Trabalhar, longe vira Ensinar. '+
    'Orar ajoelha de palmas juntas. Sair e voltar permanece no jogo.';
  };
  var sair=el('button','jfab-menu-item sair','Sair');
  sair.type='button';
  sair.onclick=function(){fecharMenu();S.fechar(false);};
  caixa.append(continuar,regras,sair);
  menuFundo.appendChild(caixa);
  tela.appendChild(menuFundo);
 }
 pauseBtn.onclick=abrirMenu;

 // Poses dos ajustes novos
 // molas da roupa e do cabelo (Prime §9F: k 18, c 5 — tecido solto,
 // chega depois do pé, continua balançando um pouco depois de parar e assenta)
 var MOLA={saia:{x:0,v:0},faixa:{x:0,v:0},corda:{x:0,v:0},cabelo:{x:0,v:0}};
 function pose(dt){
  var j=S.jogador,t=S.tempo;
  var andando=S.estado==='andar'||S.estado==='correr';
  var correndo=S.estado==='correr';
  var balanco=andando?Math.sin(j.passo):0;
  var amp=correndo?0.85:0.6;
  // respiro 1,2% da altura (Prime §13E): nunca zera andando (0,5x)
  var respiro=FABRICANDO_PRIME.respiroAmp*(andando?0.5:1)*Math.sin(t*1.6);
  // padrão parado respirando
  var alvo={
   corpoY:0,corpoX:0,troncoX:0.03*Math.sin(t*1.6),troncoZ:0,
   cabecaX:0.02*Math.sin(t*1.6),cabecaZ:0.03*Math.sin(t*0.8),
   coxaE:0,coxaD:0,joelhoE:0.05,joelhoD:0.05,
   coxaEZ:0,coxaDZ:0,peE:-0.05,peD:-0.05,
   ombroEX:0.06*Math.sin(t*1.6),ombroDX:-0.06*Math.sin(t*1.6),
   ombroEZ:-0.14,ombroDZ:0.14,cotoveloE:-0.25,cotoveloD:-0.25,
   pulsoE:0,pulsoD:0};
  if(andando){
   // andar perna a perna: coxa alterna, joelho dobra no balanço,
   // pé levanta na ponta no balanço e apoia na batida
   alvo.coxaE=balanco*amp;alvo.coxaD=-balanco*amp;
   alvo.joelhoE=Math.max(0,-Math.cos(j.passo))*0.9+0.08;
   alvo.joelhoD=Math.max(0,Math.cos(j.passo))*0.9+0.08;
   alvo.peE=0.28*Math.sin(j.passo-0.6);
   alvo.peD=0.28*Math.sin(j.passo+Math.PI-0.6);
   // balanço lateral para o lado do pé que apoia + tronco acompanha
   alvo.corpoX=Math.sin(j.passo)*(correndo?0.045:0.03);
   alvo.troncoZ=-Math.sin(j.passo)*(correndo?0.07:0.05);
   // braços em oposição, com o cotovelo balançando junto
   alvo.ombroEX=-balanco*amp*0.8+0.03*Math.sin(t*1.6);
   alvo.ombroDX=balanco*amp*0.8-0.03*Math.sin(t*1.6);
   alvo.cotoveloE=-0.45-balanco*0.12;alvo.cotoveloD=-0.45+balanco*0.12;
   alvo.troncoX=(correndo?0.22:0.1)
    +FABRICANDO_PRIME.respiroAndando*Math.sin(t*1.6); // respiro 0,5x andando (Prime)
   alvo.corpoY=Math.abs(Math.cos(j.passo))*(correndo?0.08:0.06);
  }
  if(S.estado==='agachar'){
   // agachar: quadril baixa, joelhos dobram, tronco inclina,
   // cabeça olha para frente — preparação do pulo (segurar Pular)
   alvo.corpoY=-0.18;alvo.troncoX=0.28;alvo.cabecaX=0.12;
   alvo.coxaE=0.55;alvo.coxaD=0.5;
   alvo.joelhoE=1.15;alvo.joelhoD=1.1;
   alvo.ombroEX=-0.3;alvo.ombroDX=-0.3;
   alvo.cotoveloE=-0.5;alvo.cotoveloD=-0.5;
  }
  if(j.noAr){
   // pular: subindo, pernas encolhem; caindo, pernas estendem para o pouso
   if(j.vy>0.5){alvo.coxaE=0.6;alvo.coxaD=-0.4;alvo.joelhoE=1.1;alvo.joelhoD=0.6;}
   else{alvo.coxaE=0.35;alvo.coxaD=-0.2;alvo.joelhoE=0.7;alvo.joelhoD=0.45;}
   alvo.peE=-0.3;alvo.peD=-0.3;
   alvo.ombroEX=-2.4;alvo.ombroDX=-2.4;
   alvo.ombroEZ=-0.5;alvo.ombroDZ=0.5;
   alvo.cotoveloE=-0.3;alvo.cotoveloD=-0.3;
   alvo.troncoX=0.12;
  }
  if(S.estado==='orar'){
   // ajoelhar: dois joelhos, palmas juntas, cabeça baixa; respiro continua
   alvo.corpoY=-0.52;
   alvo.troncoX=0.3+0.012*Math.sin(t*1.6);
   alvo.cabecaX=0.42+0.02*Math.sin(t*1.6);
   alvo.coxaE=-1.45;alvo.coxaD=-1.45;
   alvo.joelhoE=2.25;alvo.joelhoD=2.25;
   alvo.ombroEX=-0.85;alvo.ombroDX=-0.85;
   alvo.ombroEZ=0.55;alvo.ombroDZ=-0.55;
   alvo.cotoveloE=-0.95;alvo.cotoveloD=-0.95;
   alvo.pulsoE=0.2;alvo.pulsoD=-0.2;
  }
  if(S.estado==='comer'){
   // sentado na esteira; mão direita em arco baixo colo→boca,
   // trava dura: nunca acima da boca (ajuste do David)
   var ciclo=(t%1.6)/1.6;
   var leva=ciclo<0.4?suave(0,0.4,ciclo):
    ciclo<0.55?1:1-suave(0.55,1,ciclo);
   alvo.corpoY=-0.58;alvo.troncoX=0.14+0.008*Math.sin(t*1.6);
   alvo.cabecaX=0.16-0.12*leva;
   alvo.coxaE=-1.35;alvo.coxaD=-1.35;
   alvo.coxaEZ=0.75;alvo.coxaDZ=-0.75;
   alvo.joelhoE=2.1;alvo.joelhoD=2.1;
   alvo.ombroEX=-0.55;alvo.cotoveloE=-0.7;
   alvo.ombroDX=-0.35-0.55*leva;
   alvo.cotoveloD=-0.35-1.15*leva;
   alvo.pulsoD=-0.3*leva;
  }
  if(S.estado==='trabalhar'){
   // carpinteiro: maço de madeira, golpe sobe devagar e bate
   // rápido; mão esquerda segura a viga longe da linha do golpe
   var golpe=(t%0.9)/0.9;
   var sobe=golpe<0.55?suave(0,0.55,golpe):
    golpe<0.68?1-(golpe-0.55)/0.13:0.12*Math.sin((golpe-0.68)/0.32*Math.PI);
   alvo.troncoX=0.34+0.14*sobe+0.008*Math.sin(t*1.6);
   alvo.troncoZ=0.04*Math.sin(golpe*Math.PI*2); // peso passa de um lado ao outro
   alvo.cabecaX=0.3;
   alvo.coxaE=0.18;alvo.coxaD=-0.22;
   alvo.joelhoE=0.25;alvo.joelhoD=0.3;
   alvo.ombroDX=-0.75-0.95*sobe;
   alvo.cotoveloD=-0.55-0.5*sobe;
   alvo.ombroEX=-0.95;alvo.ombroEZ=0.25;alvo.cotoveloE=-0.25;
  }
  if(S.estado==='ensinar'){
   // levantar a mão: a mão direita sobe primeiro (0,45 s), a esquerda
   // acompanha 0,15 s depois, e as duas abrem — sem T-pose
   var tA=S.tempoAcao||0;
   var sobeD=suave(0,0.45,tA),sobeE=suave(0.15,0.6,tA);
   var abre=suave(0.45,0.9,tA);
   var gesto=Math.sin(t*1.8)*0.08;
   alvo.ombroEZ=-0.14-0.76*sobeE+gesto;alvo.ombroDZ=0.14+0.76*sobeD-gesto;
   alvo.ombroEX=-0.35-1.45*sobeE*(1-abre);
   alvo.ombroDX=-0.35-1.45*sobeD*(1-abre);
   alvo.cotoveloE=-0.35;alvo.cotoveloD=-0.35;
   alvo.pulsoE=-0.7;alvo.pulsoD=-0.7;
   alvo.cabecaX=-0.06;alvo.troncoX=0.02+0.01*Math.sin(t*1.6);
  }
  // mistura suave ~280 ms (Prime): um estado por vez, sem tranco
  var k=Math.min(1,dt*FABRICANDO_PRIME.misturaEstado);
  function mistura(obj,prop,valor){
   obj[prop]+=(valor-obj[prop])*k;
  }
  mistura(J.corpo.position,'y',alvo.corpoY);
  mistura(J.corpo.position,'x',alvo.corpoX);
  mistura(J.tronco.rotation,'x',alvo.troncoX);
  mistura(J.tronco.rotation,'z',alvo.troncoZ);
  mistura(J.cabeca.rotation,'x',alvo.cabecaX);
  mistura(J.cabeca.rotation,'z',alvo.cabecaZ);
  mistura(J.pernaE.quadril.rotation,'x',alvo.coxaE);
  mistura(J.pernaD.quadril.rotation,'x',alvo.coxaD);
  mistura(J.pernaE.quadril.rotation,'z',alvo.coxaEZ);
  mistura(J.pernaD.quadril.rotation,'z',alvo.coxaDZ);
  mistura(J.pernaE.joelho.rotation,'x',alvo.joelhoE);
  mistura(J.pernaD.joelho.rotation,'x',alvo.joelhoD);
  mistura(J.pernaE.pe.rotation,'x',alvo.peE);
  mistura(J.pernaD.pe.rotation,'x',alvo.peD);
  mistura(J.bracoE.ombro.rotation,'x',alvo.ombroEX);
  mistura(J.bracoD.ombro.rotation,'x',alvo.ombroDX);
  mistura(J.bracoE.ombro.rotation,'z',alvo.ombroEZ);
  mistura(J.bracoD.ombro.rotation,'z',alvo.ombroDZ);
  mistura(J.bracoE.cotovelo.rotation,'x',alvo.cotoveloE);
  mistura(J.bracoD.cotovelo.rotation,'x',alvo.cotoveloD);
  mistura(J.bracoE.pulso.rotation,'x',alvo.pulsoE);
  mistura(J.bracoD.pulso.rotation,'x',alvo.pulsoD);
  // respiro 1,2%: o peito expande e afina (escala do tronco)
  var escResp=1+respiro;
  J.tronco.scale.y+=(escResp-J.tronco.scale.y)*k;
  J.tronco.scale.x+=((1-respiro*0.5)-J.tronco.scale.x)*k;
  J.tronco.scale.z+=((1-respiro*0.5)-J.tronco.scale.z)*k;
  var squash=(S.squashAte&&S.tempo<S.squashAte)?0.88:1;
  J.corpo.scale.y+=(squash-J.corpo.scale.y)*k; // amasso 0,88 por 160 ms no pouso (Prime)
  J.paoMao.visible=S.estado==='comer';
  J.maco.visible=S.estado==='trabalhar';
  // roupa e cabelo com mola macia (Prime k 18, c 5): chegam depois do
  // passo, continuam um pouco depois de parar e assentam devagar
  function mola(m,alvoV){
   var a=FABRICANDO_PRIME.molaRoupaK*(alvoV-m.x)-FABRICANDO_PRIME.molaRoupaC*m.v;
   m.v+=a*dt;m.x+=m.v*dt;
   m.x=clamp(m.x,-0.06,0.06); // trava total ±0,06 rad (Prime §9C)
   return m.x;
  }
  var alvoSaia=andando?Math.sin(j.passo-0.9)*FABRICANDO_PRIME.saiaAmp
   :Math.sin(t*1.2)*FABRICANDO_PRIME.saiaAmp*0.15;
  var alvoFaixa=andando?Math.sin(j.passo-0.9)*FABRICANDO_PRIME.faixaAmp
   :Math.sin(t*1.2+0.7)*FABRICANDO_PRIME.faixaAmp*0.15;
  var alvoCorda=andando?Math.sin(j.passo-0.5)*FABRICANDO_PRIME.cordaAmp
   :Math.sin(t*1.2+1.3)*FABRICANDO_PRIME.cordaAmp*0.15;
  var alvoCabelo=andando?Math.sin(j.passo-1.4)*FABRICANDO_PRIME.cabeloAmp
   :Math.sin(t*1.2+2.0)*FABRICANDO_PRIME.cabeloAmp*0.2;
  var angFaixa=mola(MOLA.faixa,alvoFaixa);
  J.saia.rotation.x=mola(MOLA.saia,alvoSaia); // barra
  J.faixa.rotation.x=angFaixa; // manto
  J.faixaCostas.rotation.x=angFaixa;
  J.corda.rotation.z=mola(MOLA.corda,alvoCorda); // corda
  J.cabeloCostas.rotation.x=mola(MOLA.cabelo,alvoCabelo); // cabelo de trás
  J.cabeloCostas.rotation.z=-Math.sin(j.passo)*(andando?0.02:0);
 }

 var j=S.jogador;
 if(!S.callbacks.restaurarEstado)j.x=caminhoX(j.z);
 j.y=altura(j.x,j.z);
 var relogio=new THREE.Clock();
 function quadro(){
  if(S.fechado)return;
  S.raf=requestAnimationFrame(quadro);
  var dt=Math.min(relogio.getDelta(),0.05);
  if(S.pausado){renderer.render(scene,camera);return;}
  S.tempo+=dt;
  if(S.acao)S.tempoAcao=(S.tempoAcao||0)+dt; // relógio da ação (ensinar levanta a mão)
  S.quadros++;S.tempoQualidade+=dt;
  if(S.tempoQualidade>3){
   if(S.quadros/S.tempoQualidade<26&&renderer.getPixelRatio()>1.15)
    renderer.setPixelRatio(Math.max(1.15,renderer.getPixelRatio()-0.4));
   S.quadros=0;S.tempoQualidade=0;
  }
  var mx=S.joy.x,mz=S.joy.y;
  if(S.teclas['a']||S.teclas['arrowleft'])mx-=1;
  if(S.teclas['d']||S.teclas['arrowright'])mx+=1;
  if(S.teclas['w']||S.teclas['arrowup'])mz-=1;
  if(S.teclas['s']||S.teclas['arrowdown'])mz+=1;
  var mag=Math.hypot(mx,mz);
  var querAndar=mag>0.12;
  if(querAndar&&(S.acao||S.estado==='orar')){
   S.acao=null;S.estado='parado';atualizarBotaoAcao();
  }
  if(querAndar&&S.estado==='agachar'){S.estado='parado';atualizarBotaoAcao();} // andar cancela o agachar do pulo
  if(querAndar){
   var nx=mx/Math.max(1,mag),nz=mz/Math.max(1,mag);
   var correndo=S.correndo||S.teclas['shift'];
   var velAlvo=(correndo?10.5:6.2)*Math.min(1,mag);
   j.vel+=(velAlvo-j.vel)*Math.min(1,dt*FABRICANDO_PRIME.acelSuave); // aceleração leve (v1.12)
   var sen=Math.sin(S.camGiro),cos=Math.cos(S.camGiro);
   var vx=(nx*cos-nz*sen),vz=(-nx*sen-nz*cos);
   if(j.noAr){vx*=0.6;vz*=0.6;} // joystick vale 60% no ar (Prime)
   j.x=clamp(j.x+vx*j.vel*dt,-84,84);
   j.z=clamp(j.z+vz*j.vel*dt,-84,84);
   for(var i=0;i<arvores.length;i++){
    var a=arvores[i],dx=j.x-a.x,dz=j.z-a.z,d2=dx*dx+dz*dz;
    if(d2<1.1&&d2>0.0001){
     var d=Math.sqrt(d2);
     j.x=a.x+dx/d*1.05;j.z=a.z+dz/d*1.05;
    }
   }
   var alvoGiro=Math.atan2(vx,vz),dif=alvoGiro-j.giro;
   while(dif>Math.PI)dif-=Math.PI*2;
   while(dif<-Math.PI)dif+=Math.PI*2;
   j.giro+=dif*Math.min(1,dt*FABRICANDO_PRIME.giroSuave); // giro suave, com peso (v1.12)
   j.passo+=dt*(correndo?11.5:8.2);
   S.estado=correndo?'correr':'andar';
  }else{
   j.vel+=(0-j.vel)*Math.min(1,dt*FABRICANDO_PRIME.freioSuave); // freio leve, sem parada brusca (v1.12)
   if(S.estado==='andar'||S.estado==='correr')S.estado='parado';
  }
  var chao=altura(j.x,j.z);
  if(j.noAr){
   j.vy-=FABRICANDO_PRIME.gravidade*dt;
   j.y+=j.vy*dt;
   if(j.y<=chao){j.y=chao;j.vy=0;j.noAr=false;
   S.squashAte=S.tempo+0.16; // squash 160 ms (Prime)
   if(S.tempo<S.bufferPuloAte){S.bufferPuloAte=0;pular();}}
  }else j.y=chao;
  J.raiz.position.set(j.x,j.y,j.z);
  J.raiz.rotation.y=j.giro;
  pose(dt);
  atualizarBotaoAcao();
  var alvoCam=new THREE.Vector3(j.x,j.y+2.1,j.z);
  camera.position.set(
   j.x+Math.sin(S.camGiro)*Math.cos(S.camAltura)*S.camDist,
   j.y+2.1+Math.sin(S.camAltura)*S.camDist,
   j.z+Math.cos(S.camGiro)*Math.cos(S.camAltura)*S.camDist);
  var chaoCam=altura(camera.position.x,camera.position.z)+0.7;
  if(camera.position.y<chaoCam)camera.position.y=chaoCam;
  camera.lookAt(alvoCam);
  nuvens.position.x=Math.sin(S.tempo*0.016)*14;
  if(S.tempo-S.ultimoSalvar>2){
   S.ultimoSalvar=S.tempo;S.salvarSnapshot();
  }
  renderer.render(scene,camera);
 }
 carregando.remove();
 verificarVirar();
 S.tentarDeitado();
 atualizarBotaoAcao();
 quadro();
 window.__FABRICANDO__={arvores:arvores.length,montanhas:1,
  estado:function(){return S.estado;},
  acao:function(){return acaoNecessaria().id;}};
}

window.iniciarJogoFabricando=iniciarJogoFabricando;
window.JOGO_FABRICANDO_DADOS={titulo:'Ministério de Jesus',
 fabricando:true,mapa:1,arvores:50,montanhas:1};
})();
