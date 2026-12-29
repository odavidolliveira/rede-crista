// ===== Ministério de Jesus — Fabricando (teste do criador) =====
// Entrada duplicada do Ministério de Jesus (David, 29/12/2026):
// Mapa 1 teste (grama, caminho de terra, 50 oliveiras, morros,
// 1 montanha, céu azul, sol com brilho e nuvens) + Jesus dos
// ajustes novos (combo v1.10, Prime: mão detalhada, comer sem
// levantar a mão acima da boca, martelar com maço de madeira do
// tempo de Jesus, orar de palmas juntas, ensinar de palma pra
// cima). Só o criador entra; fica em Manutenção, sem capa de
// foto (só cor, escrito Fabricando e o nome do jogo). O Prime
// guardado na matriz continua intacto: aqui é cópia de teste.
(function(){
'use strict';
// v1.10 — COMBO TOP (David, 29/12/2026: "Solta logo mano"): ajuste Prime
// portado da pasta ~/workspace/jesus-fisica-prime/ (CONGELADA, nunca
// editada; sha256 764197c7e508e84108145ead99f64185dce72c917f9fadb036634dc5a2ef0fbe).
// Números de tempo/física portam direto; amplitudes de roupa são adaptação
// de unidade (ver RESUMO-PUBLICAR.md). Jesus modelo atual v8; correção v9
// (careca/faixa/nariz) pendente e registrada na matriz.
var FABRICANDO_PRIME={
 vyPulo:3.6,gravidade:7.5,pousoMs:160,squashPouso:0.88,controleAr:0.6,bufferPuloMs:120,
 misturaEstado:6,respiroParado:0.03,respiroAndando:0.015,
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
  var g=c.getContext('2d');g.fillStyle='#ffffff';g.fillRect(0,0,512,512);
  var s=1234567;function rnd(){return (s=(s*16807)%2147483647)/2147483647;}
  for(var i=0;i<26000;i++){
   var v=205+Math.floor(rnd()*50);
   g.fillStyle='rgba('+(v-40)+','+(v-25)+','+(v-70)+','+(0.16+rnd()*0.25)+')';
   g.fillRect(rnd()*512,rnd()*512,1+rnd()*2.4,1+rnd()*3.2);
  }
  for(i=0;i<2600;i++){
   g.strokeStyle='rgba('+(90+rnd()*70|0)+','+(120+rnd()*70|0)+',50,'+(0.25+rnd()*0.3)+')';
   var x=rnd()*512,y=rnd()*512;
   g.beginPath();g.moveTo(x,y);g.lineTo(x+(rnd()-0.5)*3,y-3-rnd()*5);g.stroke();
  }
  var tex=new THREE.CanvasTexture(c);
  tex.wrapS=tex.wrapT=THREE.RepeatWrapping;tex.repeat.set(46,46);
  if(THREE.sRGBEncoding)tex.encoding=THREE.sRGBEncoding;
  tex.anisotropy=8;
  var geo=new THREE.PlaneGeometry(TAM,TAM,176,176);
  geo.rotateX(-Math.PI/2);
  var pos=geo.attributes.position,cores=[];
  var gramaA=new THREE.Color(0x5d9c3c),gramaB=new THREE.Color(0x86bd52),
   seca=new THREE.Color(0xb7a558),terra=new THREE.Color(0xd9bd8a),
   terraBorda=new THREE.Color(0xb08d5a),pedra=new THREE.Color(0x9a8d7c),
   alto=new THREE.Color(0x8d99a6),tmp=new THREE.Color();
  for(i=0;i<pos.count;i++){
   var px=pos.getX(i),pz=pos.getZ(i),py=altura(px,pz);
   pos.setY(i,py);
   var ruido=0.5+0.5*Math.sin(px*1.7+pz*2.3)*Math.sin(px*0.43-pz*0.61);
   tmp.copy(gramaA).lerp(gramaB,ruido);
   tmp.lerp(seca,0.35*suave(0.55,0.9,0.5+0.5*Math.sin(px*0.16-2)*Math.cos(pz*0.13)));
   var incl=Math.abs(altura(px+1.4,pz)-py)+Math.abs(altura(px,pz+1.4)-py);
   tmp.lerp(pedra,suave(0.9,2.4,incl)*0.8);
   tmp.lerp(alto,suave(24,38,py)*0.75);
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
 function rnd(){return (semente=(semente*16807)%2147483647)/2147483647;}
 function entre(a,b){return a+rnd()*(b-a);}
 var dummy=new THREE.Object3D(),corTmp=new THREE.Color();

 // 50 oliveiras instanciadas
 var TOTAL_ARVORES=50,arvores=[],tentativas=0;
 while(arvores.length<TOTAL_ARVORES&&tentativas++<8000){
  var ax=entre(-82,82),az=entre(-84,82);
  if(distCaminho(ax,az)<8.5)continue;
  var ay=altura(ax,az);
  if(ay>19)continue;
  if(arvores.some(function(a){return (a.x-ax)*(a.x-ax)+(a.z-az)*(a.z-az)<64;}))continue;
  arvores.push({x:ax,z:az,y:ay,esc:entre(0.85,1.45),giro:rnd()*Math.PI*2,tom:rnd()});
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
    dummy.rotation.set(0,rnd()*Math.PI*2,0);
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
   dummy.rotation.set(entre(-0.18,0.18),rnd()*Math.PI,entre(-0.18,0.18));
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
   dummy.rotation.set(rnd()*3,rnd()*3,rnd()*3);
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
   dummy.rotation.set(rnd()*3,rnd()*3,rnd()*3);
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
    dummy.rotation.set(0,rnd()*3,0);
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

 // Jesus aprimorado dos ajustes: túnica longa creme com dobras,
 // faixa vermelha com barra dourada, corda com borlas, cabelo
 // ondulado, barba, mãos com dedos e sandálias de tiras.
 var J=criarJesus(THREE,material,peca);
 scene.add(J.raiz);
 J.raiz.traverse(function(o){if(o.isMesh)o.castShadow=false;}); // sem sombra embaixo do Jesus (Prime)
 function criarJesus(THREE,material,peca){
  var pele=material(0xc98d64),tunica=material(0xf3ead6),
   tunicaSombra=material(0xe2d4b8),faixa=material(0xa31621), // faixa vermelha (David, 29/12/2026); azul claro fica só como opção guardada
   cabelo=material(0x4a2f1d),corda=material(0x9a743f),
   couro=material(0x7a4a21);
  var raiz=new THREE.Group();
  var corpo=new THREE.Group();raiz.add(corpo);
  // pernas articuladas (coxa, canela, pé com sandália)
  function perna(lado){
   var quadril=new THREE.Group();
   quadril.position.set(0.16*lado,0.98,0);corpo.add(quadril);
   peca(quadril,new THREE.CylinderGeometry(0.105,0.09,0.5,8),pele,0,-0.25,0);
   var joelho=new THREE.Group();joelho.position.set(0,-0.5,0);quadril.add(joelho);
   peca(joelho,new THREE.CylinderGeometry(0.085,0.07,0.46,8),pele,0,-0.23,0);
   var pe=new THREE.Group();pe.position.set(0,-0.46,0);joelho.add(pe);
   peca(pe,new THREE.BoxGeometry(0.13,0.05,0.3),pele,0,-0.02,0.07);
   peca(pe,new THREE.BoxGeometry(0.15,0.03,0.34),couro,0,-0.055,0.07);
   var tira=peca(pe,new THREE.BoxGeometry(0.14,0.025,0.05),couro,0,0.015,0.1);
   tira.rotation.x=0.35;
   for(var d=-1;d<=1;d++)
    peca(pe,new THREE.BoxGeometry(0.035,0.04,0.09),pele,d*0.045,-0.02,0.24);
   return {quadril:quadril,joelho:joelho,pe:pe};
  }
  var pernaE=perna(-1),pernaD=perna(1);
  // túnica longa com barra e dobras
  var saia=peca(corpo,new THREE.CylinderGeometry(0.34,0.55,1.05,14),tunica,0,0.78,0);
  saia.scale.z=0.82;
  var barra=peca(corpo,new THREE.CylinderGeometry(0.56,0.58,0.09,14),tunicaSombra,0,0.3,0);
  barra.scale.z=0.82;
  for(var i=0;i<8;i++){
   var ang=i/8*Math.PI*2;
   var dobra=peca(corpo,new THREE.BoxGeometry(0.035,0.95,0.035),tunicaSombra,
    Math.sin(ang)*0.46,0.78,Math.cos(ang)*0.38);
   dobra.rotation.z=Math.sin(ang)*0.16;
   dobra.rotation.x=-Math.cos(ang)*0.16;
  }
  var tronco=new THREE.Group();tronco.position.set(0,1.18,0);corpo.add(tronco);
  var peito=peca(tronco,new THREE.CylinderGeometry(0.3,0.36,0.62,14),tunica,0,0.22,0);
  peito.scale.z=0.8;
  // faixa vermelha diagonal, com barra dourada, ponta longa atrás
  var faixaMesh=peca(tronco,new THREE.BoxGeometry(0.24,0.95,0.05),faixa,-0.05,0.2,0.25);
  faixaMesh.rotation.z=0.62;
  var barraFaixa=peca(tronco,new THREE.BoxGeometry(0.26,0.06,0.06),material(0xd4af37),-0.05,-0.26,0.26);
  barraFaixa.rotation.z=0.62; // barra dourada da faixa vermelha
  var faixaCostas=peca(tronco,new THREE.BoxGeometry(0.24,1.15,0.05),faixa,0.12,-0.05,-0.27);
  faixaCostas.rotation.z=0.35;
  // corda na cintura com nó e borlas
  var cintura=peca(tronco,new THREE.TorusGeometry(0.35,0.035,8,20),corda,0,-0.08,0);
  cintura.rotation.x=Math.PI/2;cintura.scale.z=0.85;
  peca(tronco,new THREE.SphereGeometry(0.06,8,7),corda,0.14,-0.1,0.3);
  [-0.03,0.05].forEach(function(dx){
   peca(tronco,new THREE.CylinderGeometry(0.018,0.018,0.3,6),corda,0.14+dx,-0.28,0.31);
   peca(tronco,new THREE.ConeGeometry(0.045,0.12,7),corda,0.14+dx,-0.47,0.31);
  });
  // cabeça: rosto, cabelo ondulado, barba
  var cabeca=new THREE.Group();cabeca.position.set(0,0.62,0);tronco.add(cabeca);
  peca(cabeca,new THREE.SphereGeometry(0.21,18,14),pele,0,0.14,0);
  var nariz=new THREE.Group();nariz.position.set(0,0.1,0.19);cabeca.add(nariz);
  peca(nariz,new THREE.BoxGeometry(0.05,0.12,0.05),pele,0,0.03,0);
  peca(nariz,new THREE.SphereGeometry(0.035,8,7),pele,0,-0.04,0.02);
  [-1,1].forEach(function(l){peca(nariz,new THREE.SphereGeometry(0.02,8,7),pele,0.035*l,-0.05,0.01);}); // ponte + ponta + asas
  [-1,1].forEach(function(lado){
   peca(cabeca,new THREE.SphereGeometry(0.034,8,7),material(0x2b1a10),0.075*lado,0.18,0.19); // olhos maiores (v1.10)
   var sobrancelha=peca(cabeca,new THREE.BoxGeometry(0.09,0.02,0.02),cabelo,0.075*lado,0.245,0.2);
   sobrancelha.rotation.z=-0.12*lado;
   peca(cabeca,new THREE.SphereGeometry(0.045,8,7),pele,0.21*lado,0.13,0);
  });
  var boca=peca(cabeca,new THREE.BoxGeometry(0.09,0.018,0.02),material(0x9a5a44),0,0.015,0.2);
  boca.rotation.x=0.15;
  var topo=peca(cabeca,new THREE.SphereGeometry(0.23,18,14),cabelo,0,0.22,-0.035);
  topo.scale.set(1,0.92,1);
  [-1,1].forEach(function(lado){
   for(var k=0;k<3;k++){
    var mecha=peca(cabeca,new THREE.CylinderGeometry(0.055,0.04,0.52,7),cabelo,
     lado*(0.19+k*0.015),-0.08-k*0.03,-0.03-k*0.035);
    mecha.rotation.z=lado*0.1;
    mecha.rotation.x=0.08*k;
   }
  });
  var costas=peca(cabeca,new THREE.BoxGeometry(0.34,0.62,0.1),cabelo,0,-0.12,-0.17);
  costas.rotation.x=0.06;
  var barba=peca(cabeca,new THREE.SphereGeometry(0.16,14,11),cabelo,0,-0.03,0.1);
  barba.scale.set(0.88,1.05,0.72); // barba afinada, sem cobrir a boca (v1.10)
  var queixo=peca(cabeca,new THREE.ConeGeometry(0.1,0.3,10),cabelo,0,-0.24,0.1);
  queixo.rotation.x=Math.PI;
  // braços articulados com mão detalhada (palma, dedos, polegar)
  function mao(lado){
   var g=new THREE.Group();
   peca(g,new THREE.BoxGeometry(0.11,0.13,0.045),pele,0,-0.05,0);
   for(var d=0;d<4;d++){
    var dedo=peca(g,new THREE.CylinderGeometry(0.016,0.014,0.11,6),pele,
     -0.04+d*0.027,-0.16,0);
    dedo.rotation.x=0.12;
   }
   var polegar=peca(g,new THREE.CylinderGeometry(0.018,0.015,0.09,6),pele,
    0.07*lado,-0.08,0.01);
   polegar.rotation.z=-0.7*lado;
   return g;
  }
  function braco(lado){
   var ombro=new THREE.Group();
   ombro.position.set(0.34*lado,0.42,0);tronco.add(ombro);
   var manga=peca(ombro,new THREE.CylinderGeometry(0.13,0.16,0.42,10),tunica,0.03*lado,-0.18,0);
   manga.rotation.z=0.1*lado;
   peca(ombro,new THREE.CylinderGeometry(0.075,0.065,0.4,8),pele,0.05*lado,-0.34,0);
   var cotovelo=new THREE.Group();
   cotovelo.position.set(0.06*lado,-0.54,0);ombro.add(cotovelo);
   peca(cotovelo,new THREE.CylinderGeometry(0.062,0.052,0.4,8),pele,0,-0.18,0);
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
   paoMao:paoMao,maco:maco,saia:saia,
   faixa:faixaMesh,faixaCostas:faixaCostas,corda:cintura};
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
 function pular(){
  var j=S.jogador;
  if(S.pausado)return;
  if(j.noAr){S.bufferPuloAte=S.tempo+0.12;return;} // buffer 120 ms (Prime)
  S.acao=null;S.estado='parado';
  j.vy=FABRICANDO_PRIME.vyPulo;j.noAr=true;
  atualizarBotaoAcao();
 }
 btnPular.addEventListener('pointerdown',function(e){
  e.preventDefault();pular();});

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
 function pose(dt){
  var j=S.jogador,t=S.tempo;
  var andando=S.estado==='andar'||S.estado==='correr';
  var balanco=andando?Math.sin(j.passo):0;
  var amp=S.estado==='correr'?0.85:0.6;
  // padrão parado respirando
  var alvo={
   corpoY:0,troncoX:0.03*Math.sin(t*1.6),cabecaX:0,
   coxaE:0,coxaD:0,joelhoE:0.05,joelhoD:0.05,
   coxaEZ:0,coxaDZ:0,
   ombroEX:0.06*Math.sin(t*1.6),ombroDX:-0.06*Math.sin(t*1.6),
   ombroEZ:-0.14,ombroDZ:0.14,cotoveloE:-0.25,cotoveloD:-0.25,
   pulsoE:0,pulsoD:0};
  if(andando){
   alvo.coxaE=balanco*amp;alvo.coxaD=-balanco*amp;
   alvo.joelhoE=Math.max(0,-Math.cos(j.passo))*0.9+0.08;
   alvo.joelhoD=Math.max(0,Math.cos(j.passo))*0.9+0.08;
   alvo.ombroEX=-balanco*amp*0.8+0.03*Math.sin(t*1.6);
   alvo.ombroDX=balanco*amp*0.8-0.03*Math.sin(t*1.6);
   alvo.cotoveloE=-0.45;alvo.cotoveloD=-0.45;
   alvo.troncoX=(S.estado==='correr'?0.22:0.1)
    +FABRICANDO_PRIME.respiroAndando*Math.sin(t*1.6); // respiro 0,5x andando (Prime)
   alvo.corpoY=Math.abs(Math.cos(j.passo))*0.06;
  }
  if(j.noAr){
   alvo.coxaE=0.55;alvo.coxaD=-0.35;
   alvo.joelhoE=1.0;alvo.joelhoD=0.55;
   alvo.ombroEX=-2.4;alvo.ombroDX=-2.4;
   alvo.ombroEZ=-0.5;alvo.ombroDZ=0.5;
   alvo.cotoveloE=-0.3;alvo.cotoveloD=-0.3;
   alvo.troncoX=0.12;
  }
  if(S.estado==='orar'){
   // ajoelhar: dois joelhos, palmas juntas, cabeça baixa
   alvo.corpoY=-0.52;alvo.troncoX=0.3;alvo.cabecaX=0.42;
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
   alvo.corpoY=-0.58;alvo.troncoX=0.14;alvo.cabecaX=0.16-0.12*leva;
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
   alvo.troncoX=0.34+0.14*sobe;alvo.cabecaX=0.3;
   alvo.coxaE=0.18;alvo.coxaD=-0.22;
   alvo.joelhoE=0.25;alvo.joelhoD=0.3;
   alvo.ombroDX=-0.75-0.95*sobe;
   alvo.cotoveloD=-0.55-0.5*sobe;
   alvo.ombroEX=-0.95;alvo.ombroEZ=0.25;alvo.cotoveloE=-0.25;
  }
  if(S.estado==='ensinar'){
   // braços abertos 46–55°, palma pra cima, sem T-pose
   var gesto=Math.sin(t*1.8)*0.08;
   alvo.ombroEZ=-0.9+gesto;alvo.ombroDZ=0.9-gesto;
   alvo.ombroEX=-0.35;alvo.ombroDX=-0.35;
   alvo.cotoveloE=-0.35;alvo.cotoveloD=-0.35;
   alvo.pulsoE=-0.7;alvo.pulsoD=-0.7;
   alvo.cabecaX=-0.06;alvo.troncoX=0.02;
  }
  var k=Math.min(1,dt*FABRICANDO_PRIME.misturaEstado); // ~280 ms (Prime)
  function mistura(obj,prop,valor){
   obj[prop]+=(valor-obj[prop])*k;
  }
  mistura(J.corpo.position,'y',alvo.corpoY);
  mistura(J.tronco.rotation,'x',alvo.troncoX);
  mistura(J.cabeca.rotation,'x',alvo.cabecaX);
  mistura(J.pernaE.quadril.rotation,'x',alvo.coxaE);
  mistura(J.pernaD.quadril.rotation,'x',alvo.coxaD);
  mistura(J.pernaE.quadril.rotation,'z',alvo.coxaEZ);
  mistura(J.pernaD.quadril.rotation,'z',alvo.coxaDZ);
  mistura(J.pernaE.joelho.rotation,'x',alvo.joelhoE);
  mistura(J.pernaD.joelho.rotation,'x',alvo.joelhoD);
  mistura(J.bracoE.ombro.rotation,'x',alvo.ombroEX);
  mistura(J.bracoD.ombro.rotation,'x',alvo.ombroDX);
  mistura(J.bracoE.ombro.rotation,'z',alvo.ombroEZ);
  mistura(J.bracoD.ombro.rotation,'z',alvo.ombroDZ);
  mistura(J.bracoE.cotovelo.rotation,'x',alvo.cotoveloE);
  mistura(J.bracoD.cotovelo.rotation,'x',alvo.cotoveloD);
  mistura(J.bracoE.pulso.rotation,'x',alvo.pulsoE);
  mistura(J.bracoD.pulso.rotation,'x',alvo.pulsoD);
  var squash=(S.squashAte&&S.tempo<S.squashAte)?0.88:1;
  J.corpo.scale.y+=(squash-J.corpo.scale.y)*k; // amasso 0,88 por 160 ms no pouso (Prime)
  J.paoMao.visible=S.estado==='comer';
  J.maco.visible=S.estado==='trabalhar';
  // roupa balança depois do passo, sem distorcer
  var balRoupa=andando?1:0.6; // roupa parada 0,6x (Prime)
  J.saia.rotation.x=balRoupa*Math.sin(j.passo-0.9)*0.05; // barra
  J.faixa.rotation.x=balRoupa*Math.sin(j.passo-0.9)*0.02; // manto
  J.faixaCostas.rotation.x=balRoupa*Math.sin(j.passo-0.9)*0.02;
  J.corda.rotation.z=balRoupa*Math.sin(j.passo-0.5)*0.03; // corda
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
  if(querAndar){
   var nx=mx/Math.max(1,mag),nz=mz/Math.max(1,mag);
   var correndo=S.correndo||S.teclas['shift'];
   var velAlvo=(correndo?10.5:6.2)*Math.min(1,mag);
   j.vel+=(velAlvo-j.vel)*Math.min(1,dt*8);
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
   j.giro+=dif*Math.min(1,dt*10);
   j.passo+=dt*(correndo?11.5:8.2);
   S.estado=correndo?'correr':'andar';
  }else{
   j.vel+=(0-j.vel)*Math.min(1,dt*10);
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
