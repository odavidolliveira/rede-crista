// Rede Cristã — notificações push de verdade (devocional 6h, versículo
// 12h e mensagem do chat estilo WhatsApp, sem precisar abrir o app).
//
// Como funciona: quem já deixou as notificações ativas (permissão
// concedida no aparelho) é inscrito automaticamente no push e a
// inscrição fica guardada na tabela push_inscricoes do Supabase.
// Quem envia na hora certa é a função "enviar-push" do Supabase
// (agendada 6h/12h e chamada a cada mensagem nova do chat).
// Sem permissão concedida, nada acontece aqui — o botão de ativar
// notificações que já existe continua mandando.
(function () {
  'use strict';
  var FUNCAO_URL = 'https://eamgzqrvsqnsnlmimlei.supabase.co/functions/v1/enviar-push';
  var sincronizando = false;

  function suportaPush() {
    return 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
  }
  function clienteSupabase() {
    try { return (typeof sb !== 'undefined' && sb) ? sb : null; } catch (e) { return null; }
  }
  function meuId() {
    try {
      if (typeof perfilNuvem !== 'undefined' && perfilNuvem && perfilNuvem.id) return perfilNuvem.id;
    } catch (e) {}
    return null;
  }
  function chaveParaBytes(base64url) {
    var padding = '='.repeat((4 - base64url.length % 4) % 4);
    var base64 = (base64url + padding).replace(/-/g, '+').replace(/_/g, '/');
    var cru = atob(base64);
    var bytes = new Uint8Array(cru.length);
    for (var i = 0; i < cru.length; i++) bytes[i] = cru.charCodeAt(i);
    return bytes;
  }
  function bytesParaBase64url(buffer) {
    var bytes = new Uint8Array(buffer);
    var texto = '';
    for (var i = 0; i < bytes.length; i++) texto += String.fromCharCode(bytes[i]);
    return btoa(texto).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  async function buscarChavePublica() {
    var resposta = await fetch(FUNCAO_URL, { method: 'GET' });
    if (!resposta.ok) throw new Error('funcao enviar-push nao respondeu');
    var dados = await resposta.json();
    if (!dados || !dados.chavePublica) throw new Error('sem chave publica');
    return dados.chavePublica;
  }

  async function guardarInscricao(inscricao) {
    var cliente = clienteSupabase();
    var id = meuId();
    if (!cliente || !id || !inscricao) return false;
    var json = inscricao.toJSON();
    var resultado = await cliente.from('push_inscricoes').upsert({
      usuario_id: id,
      endpoint: json.endpoint,
      p256dh: json.keys.p256dh,
      auth: json.keys.auth,
      atualizado_em: new Date().toISOString()
    }, { onConflict: 'endpoint' });
    return !resultado.error;
  }

  // Inscreve (ou confirma a inscrição) e guarda no Supabase.
  // Só roda com permissão já concedida; pedir permissão é papel
  // do botão que a pessoa toca (ativar() abaixo, se for chamado).
  async function sincronizar() {
    if (!suportaPush() || sincronizando) return false;
    // Sino desligado ("Não quero ouvir"): nada de inscrever.
    try { if (typeof alaridoLigado === 'function' && !alaridoLigado()) return false; } catch (e) {}
    if (Notification.permission !== 'granted') return false;
    if (!clienteSupabase() || !meuId()) return false;
    sincronizando = true;
    try {
      var registro = await navigator.serviceWorker.ready;
      var inscricao = await registro.pushManager.getSubscription();
      if (!inscricao) {
        var chave = await buscarChavePublica();
        inscricao = await registro.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: chaveParaBytes(chave)
        });
      }
      return await guardarInscricao(inscricao);
    } catch (e) {
      return false;
    } finally {
      sincronizando = false;
    }
  }

  async function ativar() {
    if (!suportaPush()) return false;
    if (Notification.permission === 'default') {
      var permissao = await Notification.requestPermission();
      if (permissao !== 'granted') return false;
    }
    return sincronizar();
  }

  async function desativar() {
    if (!suportaPush()) return false;
    try {
      var registro = await navigator.serviceWorker.ready;
      var inscricao = await registro.pushManager.getSubscription();
      if (inscricao) {
        var cliente = clienteSupabase();
        if (cliente) {
          await cliente.from('push_inscricoes').delete().eq('endpoint', inscricao.endpoint);
        }
        await inscricao.unsubscribe();
      }
      return true;
    } catch (e) {
      return false;
    }
  }

  window.RC_PUSH = { ativar: ativar, desativar: desativar, sincronizar: sincronizar };

  // Quem já deixou as notificações ativas entra no push sozinho,
  // assim que a conta carregar. Tentativas leves e espaçadas,
  // sem pesar no A12; para na primeira que der certo.
  var tentativas = 0;
  function tentarSincronizar() {
    tentativas++;
    sincronizar().then(function (ok) {
      if (!ok && tentativas < 6) setTimeout(tentarSincronizar, 5000);
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(tentarSincronizar, 3000); });
  } else {
    setTimeout(tentarSincronizar, 3000);
  }
  // Se a pessoa conceder a permissão agora pelo botão existente,
  // a próxima volta ao app (ou toque na tela) já inscreve.
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible') sincronizar();
  });
  // O service worker avisa quando a inscrição troca sozinha.
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.addEventListener('message', function (evento) {
      if (evento.data && evento.data.tipo === 'push-inscricao-trocou') sincronizar();
    });
  }
})();
