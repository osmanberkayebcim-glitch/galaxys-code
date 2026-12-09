import Lenis from 'lenis';
import { stars } from './stars';
import { galaxy } from './galaxy';

(window as any).__gc = true;
const html = document.documentElement;
html.classList.add('js');
const $ = <T extends HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
const clamp = (n: number) => Math.max(0, Math.min(1, n));

/* ---- zemin ---- */
stars($<HTMLCanvasElement>('[data-stars]')!, still);
const gx = $('[data-galaxy]');
if (gx) galaxy(gx, still);
const lenis = still || !fine ? null : new Lenis({ autoRaf: true, anchors: { offset: -90 }, lerp: 0.12 });

/* ---- görünüme girince ---- */
const count = (el: HTMLElement) => {
  if (still) return;
  const to = +el.dataset.count!, t0 = performance.now();
  const tick = (n: number) => {
    const k = clamp((n - t0) / 1400);
    el.textContent = String(Math.round(to * (1 - Math.pow(1 - k, 4))));
    if (k < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};
const io = new IntersectionObserver((es) => es.forEach((e) => {
  if (!e.isIntersecting) return;
  const el = e.target as HTMLElement;
  io.unobserve(el);
  el.classList.add('in');
  if (el.dataset.count) count(el);
}), { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
$$('[data-reveal],[data-split],[data-count]').forEach((el) => io.observe(el));
requestAnimationFrame(() => $$('.rise').forEach((el) => el.classList.add('in'))); // hero: beklemeden

/* ---- kaydırmaya bağlı efektler ---- */
const header = $('[data-header]')!, hero = $('[data-hero]');
const scrubs = $$('[data-scrub]').map((el) => ({ el, w: $$('span', el) }));
const steps = $('[data-steps]');
let lastY = scrollY, queued = false;
const onScroll = () => {
  queued = false;
  const y = scrollY, vh = innerHeight;
  header.classList.toggle('solid', y > 24);
  if (Math.abs(y - lastY) > 6 || y < 300) {
    header.classList.toggle('hide', y > lastY && y > 300 && !html.classList.contains('menu-open'));
    lastY = y;
  }
  if (hero && !still && y < vh * 1.2) hero.style.setProperty('--s', String(clamp(y / vh)));
  for (const { el, w } of scrubs) {
    const b = el.getBoundingClientRect();
    const p = clamp((vh * 0.88 - b.top) / (vh * 0.36 + b.height * 0.5));
    w.forEach((s, i) => (s.style.opacity = still ? '1' : String(0.16 + 0.84 * clamp(p * w.length * 1.1 - i))));
  }
  if (steps) {
    const b = steps.getBoundingClientRect();
    steps.style.setProperty('--p', String(still ? 1 : clamp((vh * 0.62 - b.top) / b.height)));
  }
};
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }, { passive: true });
addEventListener('resize', onScroll);
onScroll();

/* ---- imleç etkileşimleri ---- */
if (fine) {
  const pos = (el: HTMLElement, e: PointerEvent) => {
    const b = el.getBoundingClientRect();
    return { x: e.clientX - b.left, y: e.clientY - b.top, w: b.width, h: b.height };
  };
  const vars = (el: HTMLElement, v: Record<string, string>) => Object.entries(v).forEach(([k, x]) => el.style.setProperty(k, x));
  $$('[data-spot]').forEach((el) => el.addEventListener('pointermove', (e) => { const p = pos(el, e); vars(el, { '--x': `${p.x}px`, '--y': `${p.y}px` }); }));
  hero?.addEventListener('pointermove', (e) => { const p = pos(hero, e); vars(hero, { '--mx': `${p.x}px`, '--my': `${p.y}px` }); });
  if (!still) {
    $$('[data-magnetic]').forEach((el) => {
      el.addEventListener('pointermove', (e) => { const p = pos(el, e); el.style.translate = `${(p.x - p.w / 2) * 0.18}px ${(p.y - p.h / 2) * 0.28}px`; });
      el.addEventListener('pointerleave', () => (el.style.translate = ''));
    });
    $$('[data-tilt]').forEach((el) => {
      el.addEventListener('pointermove', (e) => { const p = pos(el, e); vars(el, { '--rx': `${(p.y / p.h - 0.5) * -7}deg`, '--ry': `${(p.x / p.w - 0.5) * 9}deg` }); });
      el.addEventListener('pointerleave', () => vars(el, { '--rx': '0deg', '--ry': '0deg' }));
    });
  }
}

/* ---- mobil menü ---- */
const burger = $<HTMLButtonElement>('.burger')!, menu = $('#menu')!, behind = [$('main')!, $('.footer')!];
const setMenu = (open: boolean) => {
  html.classList.toggle('menu-open', open);
  menu.inert = !open;
  behind.forEach((b) => (b.inert = open));
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', burger.dataset[open ? 'close' : 'open']!);
  if (open) lenis?.stop(); else lenis?.start();
};
burger.addEventListener('click', () => setMenu(!html.classList.contains('menu-open')));
addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && html.classList.contains('menu-open')) { setMenu(false); burger.focus(); }
});
matchMedia('(min-width:1080px)').addEventListener('change', (e) => e.matches && setMenu(false));
addEventListener('pageshow', (e) => e.persisted && setMenu(false));

/* ---- proje planlayıcı ---- */
const BRIEF = 'gc-brief';
const plan = $<HTMLFormElement>('[data-planner]');
if (plan) {
  const total = $$('fieldset', plan).length, go = $<HTMLButtonElement>('.plan-go', plan)!;
  const picked = () => $$<HTMLInputElement>('input:checked', plan);
  const update = () => {
    const p = picked(), pct = Math.round((p.length / total) * 100), done = pct === 100;
    plan.style.setProperty('--pct', String(pct));
    $('[data-pct]', plan)!.textContent = html.lang === 'tr' ? `%${pct}` : `${pct}%`;
    $('[data-badge]', plan)!.textContent = done ? plan.dataset.ready! : plan.dataset.draft!;
    $('[data-hint-out]', plan)!.textContent = done ? plan.dataset.done! : p.length ? p.map((i) => i.value).join(' · ') : plan.dataset.hint!;
    plan.classList.toggle('done', done);
    go.disabled = !done;
  };
  plan.addEventListener('change', update);
  plan.addEventListener('submit', (e) => {
    e.preventDefault();
    try { sessionStorage.setItem(BRIEF, picked().map((i) => `${i.dataset.label}: ${i.value}`).join('\n')); } catch {}
    location.href = plan.action;
  });
  update(); // tarayıcının geri yüklediği seçimler
}

/* ---- iletişim formu ---- */
const form = $<HTMLFormElement>('[data-contact]');
if (form) {
  const m = JSON.parse(form.dataset.msgs!) as Record<string, string>;
  const { endpoint, email, wa } = form.dataset;
  const field = (n: string) => form.elements.namedItem(n) as HTMLInputElement;
  const status = $('[data-status]', form)!, btn = $<HTMLButtonElement>('button[type=submit]', form)!;
  try {
    const b = sessionStorage.getItem(BRIEF);
    if (b) {
      field('message').value = `${m.brief}\n${b}\n\n`;
      const n = $('[data-brief]', form)!;
      n.textContent = m.briefNote; n.hidden = false;
      sessionStorage.removeItem(BRIEF);
    }
  } catch {}
  const valid = {
    name: (v: string) => v.length > 1,
    email: (v: string) => /^\S+@\S+\.\S{2,}$/.test(v),
    message: (v: string) => v.length >= 10,
  };
  type K = keyof typeof valid;
  const check = (n: K) => {
    const el = field(n), ok = valid[n](el.value.trim());
    el.setAttribute('aria-invalid', String(!ok));
    $('#e-' + n)!.textContent = ok ? '' : m[n];
    return ok;
  };
  const names = Object.keys(valid) as K[];
  names.forEach((n) => field(n).addEventListener('input', () => { if (field(n).hasAttribute('aria-invalid')) check(n); }));
  const say = (k: string, ok: boolean) => { status.textContent = m[k]; status.className = `status ${ok ? 'ok' : 'bad'}`; };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const bad = names.filter((n) => !check(n));
    if (bad.length) { field(bad[0]).focus(); return; }
    const d = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const text = `${d.name} (${d.email})\n${d.topic}\n\n${d.message}`;
    if (endpoint) {
      const label = btn.innerHTML;
      btn.disabled = true; btn.textContent = m.sending;
      try {
        const r = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(d) });
        if (!r.ok) throw 0;
        form.reset(); say('ok', true);
      } catch { say('fail', false); }
      btn.disabled = false; btn.innerHTML = label;
    } else if (email) {
      location.href = `mailto:${email}?subject=${encodeURIComponent(d.topic || "Galaxy's Code")}&body=${encodeURIComponent(text)}`;
      say('mail', true);
    } else if (wa) {
      window.open(`https://wa.me/${wa}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
      say('wa', true);
    } else {
      try { await navigator.clipboard.writeText(text); say('copy', false); } catch { say('nocopy', false); }
    }
  });
}
