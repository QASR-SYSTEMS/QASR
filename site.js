/* Qasr Systems: menu, year, invoice total counter */
(function () {
  var btn = document.querySelector('.menu'), nav = document.getElementById('nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }
    });
  }
  var y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();

  var el = document.querySelector('[data-total]');
  if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var target = 17132.8, fmt = function (n) { return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
  function run() {
    el.textContent = '0.00';
    setTimeout(function () {
      var t0 = null;
      function step(t) {
        if (!t0) t0 = t;
        var p = Math.min((t - t0) / 1400, 1), e = 1 - Math.pow(1 - p, 3);
        el.textContent = fmt(target * e);
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }, 2300);
  }
  run(); setInterval(run, 9000);
})();
