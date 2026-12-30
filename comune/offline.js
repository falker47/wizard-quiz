// L'uso senza rete, dalla parte della pagina: a pagina pronta registra sw.js, che scarica i file di tutta la raccolta. Con un doppio clic (file://) non fa niente.
(function () {
  const S = location.protocol.startsWith('http') ? navigator.serviceWorker : null, DOVE = new URL('../sw.js', document.currentScript.src).href, RIPROVA = 'wizard-quiz-riprova';
  // Se una versione nuova è già stata scaricata entra in uso adesso, prima che la pagina si mostri, e si ricarica. Se ci sono altre pagine aperte, o qualcosa va storto, si prosegue con quella di prima.
  // Ogni tanto Chrome riceve la richiesta e non la esegue finché non si apre un'altra pagina: dopo un secondo e mezzo ci si ricarica, una volta sola.
  async function aggiorna() {
    try {
      const seconda = sessionStorage.getItem(RIPROVA); sessionStorage.removeItem(RIPROVA);
      const nuova = S?.controller && (await S.getRegistration())?.waiting; if (!nuova) return;
      if (!seconda) sessionStorage.setItem(RIPROVA, '1');
      await new Promise(fine => {
        const c = new MessageChannel(), ricarica = () => location.reload(), basta = () => { clearTimeout(attesa); sessionStorage.removeItem(RIPROVA); S.removeEventListener('controllerchange', ricarica); fine(); }, attesa = setTimeout(seconda ? basta : ricarica, 1500);
        S.addEventListener('controllerchange', ricarica); c.port1.onmessage = basta; nuova.postMessage('entra', [c.port2]);
      });
    } catch { }
  }
  // Dalla seconda visita in poi si chiede anche subito se c'è una versione nuova: da solo il browser può aspettare un'altra apertura.
  const prepara = () => { S?.register(DOVE, { updateViaCache: 'none' }).then(r => S.controller && r.update()).catch(() => { }); };
  window.Offline = { aggiorna, prepara, get attivo() { return !!S?.controller; } };
})();
