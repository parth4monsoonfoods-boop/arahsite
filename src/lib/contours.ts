export interface PointerState { x: number; y: number; tx: number; ty: number; s: number; ts: number; amp: number; sig2: number }

export function loop(cx: number, cy: number, r: number, p1: number, p2: number, p3: number, p: PointerState | null, n = 96) {
  let d = '';
  for (let i = 0; i <= n; i++) {
    const t = (i / n) * Math.PI * 2;
    const rr = r * (1 + 0.09 * Math.sin(3 * t + p1) + 0.05 * Math.sin(5 * t + p2) + 0.025 * Math.sin(7 * t + p3));
    let x = cx + rr * Math.cos(t), y = cy + rr * Math.sin(t);
    if (p && p.s > 0.01) {
      const dx = x - p.x, dy = y - p.y, d2 = dx * dx + dy * dy, dist = Math.sqrt(d2) || 1;
      const g = Math.exp(-d2 / p.sig2) * p.amp * p.s;
      x += (dx / dist) * g; y += (dy / dist) * g;
    }
    d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
  }
  return d + 'Z';
}

export function contours(cx: number, cy: number, r0: number, step: number, from: number, to: number, p1: number, p2: number, p3: number, time: number, p: PointerState | null = null, n = 96, speed = 1) {
  const s = time * speed; let d = '';
  for (let k = from; k < to; k++) {
    const breathe = 1 + 0.012 * Math.sin(s * 0.7 + k * 0.9);
    d += loop(cx + k * 3, cy - k * 2, (r0 + k * step) * breathe,
      p1 + k * 0.35 + s * 0.22, p2 - k * 0.28 - s * 0.16, p3 + k * 0.17 + s * 0.1, p, n);
  }
  return d;
}

// A single scheduler for every visible contour instance. No work when hidden.
type Client = { visible: boolean; draw: (time: number) => void };
const clients = new Set<Client>();
let frame = 0, last = 0, elapsed = 0;
function tick(now: number) {
  if (now - last >= 30) {
    elapsed += Math.min(now - last, 100) / 1000; last = now;
    clients.forEach(c => { if (c.visible) c.draw(elapsed); });
  }
  frame = requestAnimationFrame(tick);
}
function sync() {
  const active = !document.hidden && [...clients].some(c => c.visible);
  if (active && !frame) { last = performance.now(); frame = requestAnimationFrame(tick); }
  if (!active && frame) { cancelAnimationFrame(frame); frame = 0; }
}
export function registerContour(element: Element, draw: (time: number) => void) {
  const client: Client = { visible: false, draw };
  if (!clients.size) document.addEventListener('visibilitychange', sync);
  clients.add(client);
  const observer = new IntersectionObserver(entries => {
    client.visible = entries[0].isIntersecting;
    sync();
  });
  observer.observe(element);
  return () => {
    observer.disconnect(); clients.delete(client); sync();
    if (!clients.size) document.removeEventListener('visibilitychange', sync);
  };
}
