// ============================================================================
// CONFIGURAZIONE: incolla qui la chiave di Web3Forms (https://web3forms.com),
// creata con l'email a cui devono arrivare le richieste (es. info@elitehosting.it).
var WEB3FORMS_KEY = 'a5052933-b41c-461a-ae91-7cf4cc5dcf85';
// ============================================================================
(function () {
  var form = document.getElementById('contatto');
  var msg = document.getElementById('msg');
  var btn = document.getElementById('invia');
  var store = { get: function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { sessionStorage.setItem(k, v); } catch (e) { } } };

  // Provenienza della visita (campagne Instagram/Facebook): salvata per la sessione e inviata con la richiesta
  var keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'fbclid'];
  var qs = new URLSearchParams(location.search);
  if (keys.some(function (k) { return qs.get(k); })) { var a = {}; keys.forEach(function (k) { a[k] = (qs.get(k) || '').slice(0, 150); }); store.set('eh_attr', JSON.stringify(a)); }
  if (!store.get('eh_ref')) store.set('eh_ref', (document.referrer || 'diretto').slice(0, 200));

  function say(t) { msg.textContent = t; }

  form.addEventListener('submit', function (e) {
    e.preventDefault(); say('');
    var first = null;
    form.querySelectorAll('input:not(.trap), select').forEach(function (el) { var ok = el.checkValidity(); el.setAttribute('aria-invalid', ok ? 'false' : 'true'); if (!ok && !first) first = el; });
    if (first) { say('Controlla i campi evidenziati: zona, nome, telefono e la casella della privacy sono necessari.'); first.focus(); return; }
    if (form.botcheck.checked) return; // trappola anti-bot
    if (!WEB3FORMS_KEY || WEB3FORMS_KEY.indexOf('INSERISCI') === 0) { say('Modulo non ancora attivo: chiamaci o scrivici su WhatsApp al 351 854 5026.'); return; }

    var attr = {}; try { attr = JSON.parse(store.get('eh_attr') || '{}'); } catch (x) { }
    var data = {
      access_key: WEB3FORMS_KEY,
      subject: 'Nuova richiesta dal sito: ' + form.zona.value + ' · ' + form.nome.value,
      from_name: 'Sito Elite Hosting',
      Nome: form.nome.value.trim(), Telefono: form.telefono.value.trim(), Email: form.email.value.trim() || '(non indicata)',
      Zona: form.zona.value.trim(), Situazione: form.situazione.value,
      Campagna: [attr.utm_source, attr.utm_medium, attr.utm_campaign, attr.utm_content].filter(Boolean).join(' / ') || '(nessuna)',
      Provenienza: store.get('eh_ref') || '', Privacy: 'accettata', botcheck: false
    };
    if (form.email.value.trim()) data.replyto = form.email.value.trim();

    btn.disabled = true; btn.textContent = 'Invio in corso…';
    fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) })
      .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (res) {
        if (!res.ok || !res.j.success) throw new Error('send');
        document.getElementById('form-fields').hidden = true;
        var ok = document.getElementById('form-ok'); ok.hidden = false; ok.focus();
        if (window.ehTrackLead) window.ehTrackLead();
      })
      .catch(function () { say('Non siamo riusciti a inviare la richiesta. Riprova, oppure chiamaci o scrivici su WhatsApp al 351 854 5026.'); })
      .then(function () { btn.disabled = false; btn.textContent = 'Richiamatemi'; });
  });
})();
