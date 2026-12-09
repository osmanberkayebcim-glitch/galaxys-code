/** Sabit arka plan: paralaks yıldız alanı ve ara sıra kayan yıldız. */
export function stars(cv: HTMLCanvasElement, still: boolean) {
  const c = cv.getContext('2d');
  if (!c) return;
  let w = 0, h = 0, raf = 0, last = 0, next = 2500;
  let list: { x: number; y: number; z: number; p: number; col: string }[] = [];
  let shot: { x: number; y: number; t: number } | null = null;

  const size = () => {
    const d = Math.min(devicePixelRatio, 2);
    // Mobil adres çubuğu yüksekliği değiştirdiğinde yıldızlar sıçramasın
    const nh = innerWidth === w && Math.abs(innerHeight - h) < 160 ? h : innerHeight;
    if (innerWidth === w && nh === h) return;
    w = innerWidth; h = nh;
    cv.width = w * d; cv.height = h * d; cv.style.height = h + 'px';
    c.setTransform(d, 0, 0, d, 0, 0);
    const n = Math.min(260, Math.round((w * h) / 6200));
    list = Array.from({ length: n }, () => ({
      x: Math.random() * w, y: Math.random() * h, z: 0.2 + Math.random() * 0.8, p: Math.random() * 6.3,
      col: Math.random() > 0.9 ? (Math.random() > 0.5 ? '#ffb36b' : '#a9a5ff') : '#fff',
    }));
    if (still) draw(0);
  };

  const draw = (t: number) => {
    const dt = Math.max(0, Math.min(t - last, 50)); last = t;
    c.clearRect(0, 0, w, h);
    for (const s of list) {
      s.y -= s.z * dt * 0.004; if (s.y < 0) s.y += h;
      const y = (((s.y - scrollY * s.z * 0.12) % h) + h) % h;
      c.globalAlpha = s.z * (0.45 + 0.35 * Math.sin(t * 0.0015 + s.p));
      c.fillStyle = s.col;
      c.beginPath(); c.arc(s.x, y, s.z * 1.15, 0, 6.3); c.fill();
    }
    if (still) return;
    if (!shot && t > next) {
      shot = { x: w * (0.3 + Math.random() * 0.7), y: h * Math.random() * 0.4, t: 0 };
      next = t + 5000 + Math.random() * 6000;
    }
    if (shot) {
      shot.t += dt / 900;
      const k = shot.t, x = shot.x - k * 420, y = shot.y + k * 190;
      const g = c.createLinearGradient(x, y, x + 130, y - 59);
      g.addColorStop(0, '#ffd9b0'); g.addColorStop(1, 'transparent');
      c.globalAlpha = Math.max(0, Math.sin(Math.PI * Math.min(k, 1))); c.strokeStyle = g; c.lineWidth = 1.4;
      c.beginPath(); c.moveTo(x, y); c.lineTo(x + 130, y - 59); c.stroke();
      if (k >= 1) shot = null;
    }
    raf = requestAnimationFrame(draw);
  };

  size();
  addEventListener('resize', size);
  if (still) return;
  raf = requestAnimationFrame(draw);
  document.addEventListener('visibilitychange', () => {
    cancelAnimationFrame(raf);
    if (!document.hidden) { last = performance.now(); raf = requestAnimationFrame(draw); }
  });
}
