// Google Analytics 4 (G-FH4SG460BK) с Consent Mode v2.
// По подразбиране всичко е „denied“: без бисквитки, само анонимни пингове без идентификатор.
// Изборът на посетителя („Aceptar“ / „Solo necesarias“) се пази в localStorage.
(function () {
  // В приложението от Google Play (TWA) Analytics не се зарежда: декларацията за данни в Play не го включва.
  // TWA се познава по referrer android-app:// при първото отваряне (пази се в sessionStorage) или по display-mode standalone.
  var twa = false;
  try {
    if (document.referrer.indexOf('android-app://') === 0) sessionStorage.setItem('ab-twa', '1');
    twa = sessionStorage.getItem('ab-twa') === '1';
  } catch (e) { /* ignore */ }
  if (!twa && window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) twa = true;
  if (twa) return;

  var ID = 'G-FH4SG460BK';
  var KEY = 'ab-consent';
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;

  gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    wait_for_update: 500,
  });

  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) { /* ignore */ }
  if (saved === 'granted') gtag('consent', 'update', { analytics_storage: 'granted' });

  gtag('js', new Date());
  gtag('config', ID);

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  document.head.appendChild(s);

  function choose(value) {
    try { localStorage.setItem(KEY, value); } catch (e) { /* ignore */ }
    gtag('consent', 'update', { analytics_storage: value });
    var bar = document.getElementById('ab-consent');
    if (bar) bar.remove();
  }

  function banner() {
    if (saved === 'granted' || saved === 'denied' || document.getElementById('ab-consent')) return;
    var bar = document.createElement('div');
    bar.id = 'ab-consent';
    bar.setAttribute('role', 'dialog');
    bar.setAttribute('aria-label', 'Cookies');
    bar.style.cssText = 'position:fixed;left:12px;right:12px;bottom:12px;z-index:2147483000;max-width:520px;margin:0 auto;' +
      'background:#1d1610;color:#f3e9d7;border:1px solid rgba(232,201,138,.3);border-radius:16px;padding:14px 16px;' +
      'font:14px/1.45 Geist,system-ui,-apple-system,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.45)';
    bar.innerHTML = '<p style="margin:0 0 10px">Usamos cookies de análisis para saber cómo se usa la app y mejorarla. ' +
      '<a href="/privacy.html" style="color:#e8c98a">Privacidad</a></p>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end">' +
      '<button type="button" data-v="denied" style="font:inherit;font-weight:600;padding:9px 14px;border-radius:999px;border:1px solid rgba(232,201,138,.35);background:transparent;color:#e8c98a;cursor:pointer">Solo necesarias</button>' +
      '<button type="button" data-v="granted" style="font:inherit;font-weight:600;padding:9px 16px;border-radius:999px;border:0;background:linear-gradient(180deg,#f0d49a,#d7b06c);color:#1a120a;cursor:pointer">Aceptar</button>' +
      '</div>';
    bar.addEventListener('click', function (ev) {
      var v = ev.target && ev.target.getAttribute && ev.target.getAttribute('data-v');
      if (v) choose(v);
    });
    document.body.appendChild(bar);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', banner);
  else banner();
})();
