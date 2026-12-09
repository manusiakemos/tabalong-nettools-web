// Inlined in <head> by Base.astro, so it runs before the first paint.
// 1. Applies the saved theme, or the system theme when nothing is saved.
// 2. Wires the theme toggle in the header (no extra request for a few lines).
(function () {
  var root = document.documentElement;
  var key = 'theme';
  var dark = window.matchMedia('(prefers-color-scheme: dark)');
  var meta = document.querySelector('meta[name="theme-color"]');
  var saved = null;
  try {
    saved = localStorage.getItem(key);
  } catch (e) {
    /* storage blocked: follow the system theme for this visit */
  }
  var theme = saved === 'dark' || saved === 'light' ? saved : dark.matches ? 'dark' : 'light';

  function apply(next) {
    theme = next;
    root.dataset.theme = next;
    if (meta) meta.content = next === 'dark' ? '#121317' : '#f8f9fc';
  }

  apply(theme);
  // Marks that scripts run, which unhides controls that need them.
  root.classList.add('js');

  document.addEventListener('click', function (event) {
    var button = event.target.closest && event.target.closest('#theme-toggle');
    if (!button) return;
    apply(theme === 'dark' ? 'light' : 'dark');
    saved = theme;
    try {
      localStorage.setItem(key, theme);
    } catch (e) {
      /* keep the choice for this visit only */
    }
  });

  if (dark.addEventListener) {
    // Follow the system only while the visitor has not picked a theme.
    dark.addEventListener('change', function (event) {
      if (saved !== 'dark' && saved !== 'light') apply(event.matches ? 'dark' : 'light');
    });
  }
})();
