// egg.js — top-bar dark/light toggle for egg-sphinx-theme.
(function () {
  var btn = document.getElementById('egg-mode-toggle');
  if (!btn) return;
  btn.addEventListener('click', function () {
    var html = document.documentElement;
    var next = html.getAttribute('data-mode') === 'dark' ? 'light' : 'dark';
    if (typeof window.__eggApplyMode === 'function') {
      window.__eggApplyMode(next);
    } else {
      html.setAttribute('data-mode', next);
      html.setAttribute('data-theme', next);
    }
    try { localStorage.setItem('egg-mode', next); } catch (e) {}
  });
})();
