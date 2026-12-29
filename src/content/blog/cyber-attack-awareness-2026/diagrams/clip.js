// Deterministic timeline: render(t) draws the frame at t seconds, so capture is exact.
// data-at="start,end" shows a scene; .pop[data-t] slides in t seconds after its scene starts.
const ease = (x) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
window.render = (t) => {
  for (const el of document.querySelectorAll('[data-at]')) {
    const [a, b] = el.dataset.at.split(',').map(Number);
    const last = b >= window.DURATION;
    const vis = t < a || (t >= b && !last) ? 0 : Math.min(ease((t - a) / 0.35), last ? 1 : ease((b - t) / 0.2));
    el.style.opacity = a === 0 && t < 0.35 ? 1 : vis;
    for (const p of el.querySelectorAll('.pop')) {
      const k = ease((t - a - Number(p.dataset.t)) / 0.45);
      p.style.opacity = k; p.style.transform = `translateY(${(1 - k) * 22}px)`;
    }
    for (const n of el.querySelectorAll('[data-count]')) {
      const [from, to] = n.dataset.count.split(',').map(Number);
      const k = ease((t - a - 0.8) / 1.4);
      n.textContent = n.dataset.pre + Math.round(from + (to - from) * k).toLocaleString('en-US');
    }
  }
  document.querySelector('.prog').style.width = `${(t / window.DURATION) * 100}%`;
};
render(0);
