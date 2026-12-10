(function () {
  var root = document.documentElement;
  var saved = localStorage.getItem('theme');
  if (saved) root.dataset.theme = saved;
  function isDark() {
    return root.dataset.theme ? root.dataset.theme === 'dark'
      : matchMedia('(prefers-color-scheme: dark)').matches;
  }
  document.addEventListener('DOMContentLoaded', function () {
    var b = document.createElement('button');
    b.id = 'theme';
    function label() { b.textContent = isDark() ? 'light' : 'dark'; }
    b.onclick = function () {
      root.dataset.theme = isDark() ? 'light' : 'dark';
      localStorage.setItem('theme', root.dataset.theme);
      label();
    };
    label();
    document.body.appendChild(b);
  });
})();
