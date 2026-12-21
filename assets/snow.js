/* Felipe Paris Interiors – nieve navideña (se desactiva sola el 7 de enero) */
(function () {
  if (!document.body) { document.addEventListener('DOMContentLoaded', arguments.callee); return; }
  if (Date.now() > Date.parse('2027-01-07')) return;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var c = document.createElement('canvas');
  c.setAttribute('aria-hidden', 'true');
  c.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9990';
  document.body.appendChild(c);
  var x = c.getContext('2d'), W, H, dpr, flakes = [], run = true;
  function size() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    c.width = W * dpr; c.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function mk(top) {
    var r = Math.random() * 2.6 + 1.2;
    return { x: Math.random() * W, y: top ? -10 : Math.random() * H, r: r,
      v: 0.35 + r * 0.22 + Math.random() * 0.3, a: Math.random() * 6.28,
      s: 0.008 + Math.random() * 0.012, o: 0.55 + Math.random() * 0.4 };
  }
  size();
  var n = W < 700 ? 38 : 75;
  for (var i = 0; i < n; i++) flakes.push(mk(false));
  addEventListener('resize', size);
  document.addEventListener('visibilitychange', function () {
    run = !document.hidden; if (run) requestAnimationFrame(tick);
  });
  function tick() {
    if (!run) return;
    x.clearRect(0, 0, W, H);
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.a += f.s; f.y += f.v; f.x += Math.sin(f.a) * 0.5;
      if (f.y > H + 10) flakes[i] = f = mk(true);
      x.beginPath(); x.arc(f.x, f.y, f.r, 0, 6.283);
      x.fillStyle = 'rgba(255,255,255,' + f.o + ')';
      x.shadowColor = 'rgba(120,135,150,.55)'; x.shadowBlur = 3;
      x.fill();
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();
