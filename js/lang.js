// Idioma del sitio / site language.
// 1. ?lang=es or ?lang=en in the address  2. what the visitor chose with the button
// 3. browser set to Spanish  4. visitor in Colombia  5. English
(function () {
  var KEY = 'lang';
  function saved() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(l) { try { localStorage.setItem(KEY, l); } catch (e) {} }
  function valid(l) { return l === 'es' || l === 'en' ? l : null; }

  function detect() {
    var fromUrl = valid(new URLSearchParams(location.search).get('lang'));
    if (fromUrl) { save(fromUrl); return fromUrl; }
    if (valid(saved())) return saved();
    var first = (navigator.languages && navigator.languages[0]) || navigator.language || '';
    if (/^es\b/i.test(first)) return 'es';
    try {
      if (Intl.DateTimeFormat().resolvedOptions().timeZone === 'America/Bogota') return 'es';
    } catch (e) {}
    return 'en';
  }

  function apply(l) {
    document.body.classList.toggle('es', l === 'es');
    document.documentElement.lang = l;
    var b = document.querySelector('.lang-toggle');
    if (b) {
      b.textContent = l === 'es' ? 'EN' : 'ES';
      b.setAttribute('aria-label', l === 'es' ? 'Read in English' : 'Leer en español');
    }
  }

  apply(detect());
  document.addEventListener('DOMContentLoaded', function () {
    apply(detect());
    var b = document.querySelector('.lang-toggle');
    if (b) b.addEventListener('click', function () {
      var l = document.body.classList.contains('es') ? 'en' : 'es';
      save(l);
      var u = new URL(location.href);
      if (u.searchParams.has('lang')) { u.searchParams.delete('lang'); history.replaceState(null, '', u); }
      apply(l);
    });
  });
})();
