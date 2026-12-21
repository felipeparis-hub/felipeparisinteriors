/* Felipe Paris Interiors – Google tag + Consent Mode v2 + aviso de cookies + conversiones */
(function () {
  // Nieve navideña hasta el 7 de enero
  if (Date.now() < Date.parse('2027-01-07')) {
    var sn = document.createElement('script'); sn.src = '/assets/snow.js'; sn.defer = true;
    (document.body ? document.body : document.head).appendChild(sn);
  }
  var AW = 'AW-18604770043';
  var CONV_WA = AW + '/wxpMCI2XxsIdEPuFuadF';
  var CONV_CALL = AW + '/0HkOCJCXxsIdEPuFuadF';
  var KEY = 'fp_consent';

  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  window.gtag = gtag;

  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  var granted = saved === 'granted';

  gtag('consent', 'default', {
    ad_storage: granted ? 'granted' : 'denied',
    ad_user_data: granted ? 'granted' : 'denied',
    ad_personalization: granted ? 'granted' : 'denied',
    analytics_storage: granted ? 'granted' : 'denied',
    wait_for_update: 500
  });
  gtag('set', 'ads_data_redaction', true);
  gtag('set', 'url_passthrough', true);
  gtag('js', new Date());
  gtag('config', AW);

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + AW;
  document.head.appendChild(s);

  // Conversiones: clic en WhatsApp y clic en llamar (cualquier página)
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var h = a.getAttribute('href') || '';
    if (/wa\.me|whatsapp\.com/i.test(h)) {
      gtag('event', 'conversion', { send_to: CONV_WA });
    } else if (/^tel:/i.test(h)) {
      gtag('event', 'conversion', { send_to: CONV_CALL });
    }
  }, true);

  // Aviso de cookies
  if (saved) return;
  var T = {
    es: ['Usamos cookies para medir qué anuncios funcionan. ¿Las aceptas?', 'Aceptar', 'Rechazar', 'Privacidad', '/privacidad/'],
    en: ['We use cookies to measure which ads work. Do you accept them?', 'Accept', 'Decline', 'Privacy', '/en/privacy/'],
    fr: ['Nous utilisons des cookies pour mesurer l’efficacité de nos annonces. Les acceptez-vous ?', 'Accepter', 'Refuser', 'Confidentialité', '/privacidad/'],
    it: ['Usiamo i cookie per misurare quali annunci funzionano. Li accetti?', 'Accetta', 'Rifiuta', 'Privacy', '/privacidad/'],
    nl: ['We gebruiken cookies om te meten welke advertenties werken. Accepteer je ze?', 'Accepteren', 'Weigeren', 'Privacy', '/en/privacy/'],
    de: ['Wir verwenden Cookies, um zu messen, welche Anzeigen funktionieren. Akzeptieren Sie sie?', 'Akzeptieren', 'Ablehnen', 'Datenschutz', '/en/privacy/']
  };
  function show() {
    var lang = (document.documentElement.lang || 'es').slice(0, 2).toLowerCase();
    var t = T[lang] || T.es;
    var b = document.createElement('div');
    b.id = 'fp-cookies';
    b.setAttribute('role', 'dialog');
    b.setAttribute('aria-label', 'Cookies');
    b.style.cssText = 'position:fixed;left:12px;right:12px;bottom:12px;z-index:2147483000;max-width:560px;margin:0 auto;background:#1c1b19;color:#f4f1ea;font:14px/1.45 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;padding:14px 16px;border-radius:12px;box-shadow:0 8px 30px rgba(0,0,0,.35);display:flex;flex-wrap:wrap;gap:10px;align-items:center';
    b.innerHTML = '<span style="flex:1 1 260px">' + t[0] + ' <a href="' + t[4] + '" style="color:#d9c7a3">' + t[3] + '</a></span>' +
      '<button type="button" data-c="denied" style="background:transparent;color:#f4f1ea;border:1px solid #6b665c;border-radius:8px;padding:8px 14px;font:inherit;cursor:pointer">' + t[2] + '</button>' +
      '<button type="button" data-c="granted" style="background:#d9c7a3;color:#1c1b19;border:0;border-radius:8px;padding:8px 16px;font:inherit;font-weight:600;cursor:pointer">' + t[1] + '</button>';
    b.addEventListener('click', function (e) {
      var c = e.target.getAttribute && e.target.getAttribute('data-c');
      if (!c) return;
      try { localStorage.setItem(KEY, c); } catch (err) {}
      gtag('consent', 'update', {
        ad_storage: c, ad_user_data: c, ad_personalization: c, analytics_storage: c
      });
      b.remove();
    });
    if (window.innerWidth < 760) b.style.bottom = '84px';
    document.body.appendChild(b);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', show); else show();
})();
