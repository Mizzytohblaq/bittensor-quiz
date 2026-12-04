(function () {
  var KEY = 'bq-theme';
  var root = document.documentElement;
  var media = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function saved() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  function save(value) {
    try { localStorage.setItem(KEY, value); } catch (e) {}
  }

  function current() {
    return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function syncButtons() {
    var dark = current() === 'dark';
    var label = dark ? 'Switch to light theme' : 'Switch to dark theme';
    var buttons = document.querySelectorAll('.theme-toggle');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute('aria-label', label);
      buttons[i].setAttribute('title', label);
    }
  }

  function apply(theme) {
    root.setAttribute('data-theme', theme);
    syncButtons();
  }

  document.addEventListener('click', function (event) {
    var button = event.target.closest ? event.target.closest('.theme-toggle') : null;
    if (!button) return;
    var next = current() === 'dark' ? 'light' : 'dark';
    apply(next);
    save(next);
  });

  if (media) {
    var onChange = function (event) {
      if (!saved()) apply(event.matches ? 'dark' : 'light');
    };
    if (media.addEventListener) media.addEventListener('change', onChange);
    else if (media.addListener) media.addListener(onChange);
  }

  syncButtons();
})();
