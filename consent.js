// Google Analytics 4 con consenso: GA si carica SOLO dopo "Accetta".
// Per cambiare proprietà GA basta modificare l'ID qui sotto.
(function () {
  var GA_ID = 'G-RDQEPYYP45';
  var KEY = 'eh_consent';
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) { } }

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  var loaded = false;
  function loadGA() {
    if (loaded) return; loaded = true;
    var s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
    gtag('js', new Date());
    gtag('config', GA_ID);
  }
  // Evento di conversione usato da app.js dopo un invio riuscito del modulo
  window.ehTrackLead = function () { if (loaded) gtag('event', 'generate_lead', { form: 'valutazione' }); };

  var css = '.ck{position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:60;max-width:560px;margin:0 auto;background:#13283B;color:#F4F1EA;border:1px solid #24394D;border-radius:16px;padding:18px 20px;font:14px/1.5 Inter,system-ui,sans-serif;box-shadow:0 12px 32px rgba(0,0,0,.35)}' +
    '.ck p{margin:0 0 12px;color:#C9CFD6}.ck a{color:#D9B571}.ck-b{display:flex;gap:10px}.ck-b button{flex:1;min-height:44px;border-radius:999px;font:600 14px Inter,system-ui,sans-serif;cursor:pointer;border:1px solid #D9B571}' +
    '.ck-ok{background:#D9B571;color:#0D1C2A}.ck-no{background:transparent;color:#F4F1EA}@media (max-width:700px){.ck{bottom:calc(76px + env(safe-area-inset-bottom))}}';

  function banner() {
    if (document.getElementById('ck')) return;
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var d = document.createElement('div');
    d.className = 'ck'; d.id = 'ck'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Preferenze cookie');
    d.innerHTML = '<p>Usiamo Google Analytics per capire come viene usato il sito, solo se sei d\'accordo. Nessun cookie pubblicitario. <a href="privacy.html#cookie">Dettagli</a></p>' +
      '<div class="ck-b"><button type="button" class="ck-no">Rifiuta</button><button type="button" class="ck-ok">Accetta</button></div>';
    document.body.appendChild(d);
    d.querySelector('.ck-ok').onclick = function () { set('granted'); d.remove(); loadGA(); };
    d.querySelector('.ck-no').onclick = function () { set('denied'); d.remove(); };
  }

  function init() {
    var c = get();
    if (c === 'granted') loadGA(); else if (c !== 'denied') banner();
    document.querySelectorAll('[data-cookie-prefs]').forEach(function (a) {
      a.addEventListener('click', function (e) { e.preventDefault(); banner(); });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
