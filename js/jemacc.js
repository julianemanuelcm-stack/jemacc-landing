/* Jemacc — comportamiento compartido */
(function () {
  var d = document, root = d.documentElement;
  root.classList.add('js');

  // Revelado al hacer scroll
  var els = d.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add('in'); });
  }

  // Menú móvil
  var nav = d.getElementById('nav');
  var toggle = d.getElementById('nav-toggle');
  if (nav && toggle) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('.nav-links a').forEach(function (a) {
      a.addEventListener('click', function () { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); });
    });
  }

  // Embeds de Instagram: título accesible para cada iframe
  function titleEmbeds() {
    d.querySelectorAll(".reel-media iframe:not([title])").forEach(function (f) {
      var sec = f.closest("section"), h = sec && sec.querySelector("h2");
      f.title = "Reel de Instagram" + (h ? ": " + h.textContent.trim() : "");
    });
  }
  if (d.querySelector(".reel-media, #res-panels") && "MutationObserver" in window) {
    new MutationObserver(titleEmbeds).observe(d.body, { childList: true, subtree: true });
    titleEmbeds();
  }

  // Ticker: duplicar contenido para loop continuo
  var track = d.querySelector('.ticker-track');
  if (track) { track.innerHTML = track.innerHTML + track.innerHTML; }
})();
