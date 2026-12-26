/* Jemacc — analítica (Google Analytics 4)
   ID de medición del flujo web de Jemacc. Mide visitas, clics al WhatsApp
   (click_whatsapp) y formularios enviados (generate_lead, en contacto.js). */
(function () {
  var GA_ID = 'G-GRTTHJQQYN';

  // Solo mide en el sitio en producción, no en los Preview ni en local.
  var HOSTS = ['jemacc.com', 'www.jemacc.com'];
  if (HOSTS.indexOf(location.hostname) === -1) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', GA_ID); // visitas

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(s);

  // Clics al botón de WhatsApp: qué botón y en qué sección de la página.
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="wa.me/"]');
    if (!a) return;
    var box = a.closest('header, section, footer');
    gtag('event', 'click_whatsapp', {
      boton: a.textContent.replace(/[→↗]/g, '').trim(),
      ubicacion: box ? (box.id || box.className.split(' ').pop()) : 'otra'
    });
  });
})();
