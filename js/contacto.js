/* Jemacc — formulario de contacto (Web3Forms: cada envío llega por mail) */
(function () {
  var form = document.getElementById('form-contacto');
  var msg = document.getElementById('form-msg');
  if (!form || !window.fetch) return; // sin esto, el formulario se envía igual de forma tradicional
  var btn = form.querySelector('button[type="submit"]');

  // Si el envío falla, la persona no pierde lo que escribió: sigue por WhatsApp.
  function whatsappUrl(d) {
    var t = 'Hola, soy ' + d.nombre + ' de ' + d.negocio + '. Consulta por: ' + d.servicio + '.' + (d.mensaje ? ' ' + d.mensaje : '');
    return 'https://wa.me/5491123866421?text=' + encodeURIComponent(t);
  }
  function show(type, text, url) {
    msg.className = 'form-msg full ' + type;
    msg.textContent = text;
    if (url) {
      var a = document.createElement('a');
      a.href = url; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Enviar por WhatsApp';
      msg.appendChild(document.createTextNode(' '));
      msg.appendChild(a);
    }
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (btn.disabled) return;
    var d = {};
    new FormData(form).forEach(function (v, k) { v = String(v).trim(); if (v) d[k] = v; });
    btn.disabled = true;
    show('', 'Enviando…');

    var ctrl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 15000);
    fetch(form.action, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(d),
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (r) {
      return r.json().then(function (j) { if (!r.ok || !j.success) throw new Error('envio'); });
    }).then(function () {
      form.reset();
      show('ok', '¡Listo! Recibimos tu consulta y te vamos a escribir.');
      if (window.gtag) gtag('event', 'generate_lead', { servicio: d.servicio });
    }).catch(function () {
      show('error', 'No pudimos enviar el formulario. Tus datos siguen acá: probá de nuevo o mandanos lo mismo por WhatsApp.', whatsappUrl(d));
    }).then(function () { clearTimeout(timer); btn.disabled = false; });
  });
})();
