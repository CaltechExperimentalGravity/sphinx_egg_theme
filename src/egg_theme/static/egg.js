// egg.js — top-bar dark/light toggle for egg-sphinx-theme.
(function () {
  var btn = document.getElementById('egg-mode-toggle');
  if (!btn) return;
  btn.addEventListener('click', function () {
    var html = document.documentElement;
    var next = html.getAttribute('data-mode') === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-mode', next);
    try { localStorage.setItem('egg-mode', next); } catch (e) {}
  });
})();
