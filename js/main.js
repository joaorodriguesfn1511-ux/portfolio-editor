/* Visual e navegação. Para mudar número, mensagem ou Instagram, edite data/config.js */
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
document.documentElement.classList.add('js');

// ---------- links de contato, a partir do config.js ----------
{
  const c = window.CONFIG || {}, zap = String(c.whatsapp || '').replace(/\D/g, '');
  const urls = { whatsapp: zap && `https://wa.me/${zap}?text=${encodeURIComponent(c.mensagem || '')}`, instagram: c.instagram };
  $$('[data-link]').forEach(a => { if (urls[a.dataset.link]) a.href = urls[a.dataset.link]; a.target = '_blank'; a.rel = 'noopener'; });
  $('#ano').textContent = new Date().getFullYear();
}

// ---------- menu do celular ----------
{
  const b = $('.menu'), n = $('#nav'), abre = v => { n.classList.toggle('aberto', v); b.setAttribute('aria-expanded', v); b.textContent = v ? 'Fechar' : 'Menu'; };
  b.onclick = () => abre(!n.classList.contains('aberto'));
  n.onclick = e => { if (e.target.closest('a')) abre(false); };
  addEventListener('keydown', e => { if (e.key === 'Escape' && n.classList.contains('aberto')) { abre(false); b.focus(); } });
}

// ---------- canvas nítido que só anima quando está na tela ----------
function palco(cv, montar, desenhar) {
  const c = cv.getContext('2d'); let w, h, vivo = false, id = 0;
  const medir = () => { const d = Math.min(devicePixelRatio || 1, 2); w = cv.clientWidth; h = cv.clientHeight; cv.width = w * d; cv.height = h * d; c.setTransform(d, 0, 0, d, 0, 0); montar(w, h); desenhar(c, w, h, 0); };
  const passo = t => { if (!vivo) return; desenhar(c, w, h, t); id = requestAnimationFrame(passo); };
  new ResizeObserver(medir).observe(cv);
  if (!calmo) new IntersectionObserver(([e]) => { vivo = e.isIntersecting; cancelAnimationFrame(id); if (vivo) id = requestAnimationFrame(passo); }).observe(cv);
}

// ---------- teia elástica do topo ----------
{
  const cv = $('#teia'), hero = $('.hero'), R = 13, A = 8, mouse = { x: -999, y: -999 }; let nos = [];
  hero.addEventListener('pointermove', e => {
    const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    if (!calmo && e.pointerType === 'mouse') { hero.style.setProperty('--mx', (mouse.x / r.width - .5).toFixed(3)); hero.style.setProperty('--my', (mouse.y / r.height - .5).toFixed(3)); }
  });
  hero.addEventListener('pointerleave', () => { mouse.x = mouse.y = -999; });
  palco(cv, (w, h) => {
    const largo = w > 960, cx = w * (largo ? .78 : .82), cy = largo ? h * .42 : 120, raio = Math.hypot(w, h) * .85; nos = [];
    for (let a = 0; a < R; a++) for (let k = 0; k <= A; k++) { const g = a / R * Math.PI * 2 + .12, d = raio * (k / A) ** 1.45, x = cx + Math.cos(g) * d, y = cy + Math.sin(g) * d; nos.push({ ox: x, oy: y, x, y, vx: 0, vy: 0 }); }
  }, (c, w, h, t) => {
    c.clearRect(0, 0, w, h);
    for (const n of nos) {
      const dx = n.x - mouse.x, dy = n.y - mouse.y, d = Math.hypot(dx, dy) || 1;
      if (d < 190) { const f = (1 - d / 190) * 2.4; n.vx += dx / d * f; n.vy += dy / d * f; }
      n.vx += (n.ox + Math.sin(t / 900 + n.oy) * 2 - n.x) * .05; n.vy += (n.oy - n.y) * .05; n.vx *= .86; n.vy *= .86;
      if (t) { n.x += n.vx; n.y += n.vy; }
    }
    c.strokeStyle = 'rgba(255,255,255,.3)'; c.lineWidth = 1.5; c.beginPath();
    const no = (a, k) => nos[(a % R) * (A + 1) + k], o = no(0, 0);
    for (let a = 0; a < R; a++) {
      c.moveTo(o.x, o.y); for (let k = 1; k <= A; k++) c.lineTo(no(a, k).x, no(a, k).y);
      for (let k = 1; k <= A; k++) { const p = no(a, k), q = no(a + 1, k); c.moveTo(p.x, p.y); c.quadraticCurveTo((p.x + q.x) * .43 + o.x * .14, (p.y + q.y) * .43 + o.y * .14, q.x, q.y); }
    }
    c.stroke();
  });
}

// ---------- cidade do contato ----------
{
  let predios = []; const al = i => { const x = Math.sin(i * 91.7) * 9999; return x - Math.floor(x); };
  const aranha = (c, x, y, g) => {
    c.save(); c.translate(x, y); c.rotate(g); c.strokeStyle = c.fillStyle = '#e0142c'; c.lineWidth = 5; c.lineCap = c.lineJoin = 'round'; c.beginPath();
    for (const s of [-1, 1]) for (const [a, b, d, e, f] of [[-8, 34, -20, 40, -44], [2, 44, 0, 54, -20], [14, 42, 24, 52, 48], [24, 26, 42, 24, 62]]) { c.moveTo(s * 14, a); c.lineTo(s * b, d); c.lineTo(s * e, f); }
    c.stroke(); c.beginPath(); c.arc(0, -20, 16, 0, 7); c.fill(); c.fillRect(-20, -5, 40, 46);
    c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-7, 6); c.lineTo(-7, 30); c.lineTo(13, 18); c.fill();
    for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * 3, -17); c.quadraticCurveTo(s * 13, -16, s * 13, -26); c.quadraticCurveTo(s * 5, -26, s * 3, -17); c.fill(); }
    c.restore();
  };
  palco($('#cidade'), (w, h) => {
    predios = []; for (const [cam, alt, cor] of [[0, .42, '#2f55e6'], [1, .28, '#0a1a4f']]) { let x = -20, i = cam * 50; while (x < w + 20) { const l = 54 + al(i) * 78; predios.push({ x, l, h: Math.min(h * alt, 340) * (.5 + al(i + 7) * .5), cor, i, cam }); x += l + (cam ? 5 : 0); i++; } }
  }, (c, w, h, t) => {
    c.clearRect(0, 0, w, h); const largo = w > 860;
    if (largo) { c.fillStyle = '#fff'; c.beginPath(); c.arc(w * .83, h * .26, 84, 0, 7); c.fill(); }
    for (const cam of [0, 1]) {
      for (const p of predios) if (p.cam === cam) { c.fillStyle = p.cor; c.fillRect(p.x, h - p.h, p.l, p.h);
        if (cam) for (let y = h - p.h + 16, n = 0; y < h - 14; y += 24) for (let x = p.x + 12; x < p.x + p.l - 14; x += 20, n++) if (al(p.i * 31 + n) > .62) { c.fillStyle = al(n + p.i) > .7 ? '#e0142c' : '#fff'; c.fillRect(x, y, 7, 10); } }
      if (!cam) { const g = Math.sin(t / 1150) * (largo ? .6 : .07), L = Math.min(h * (largo ? .46 : .3), 330), px = w * (largo ? .77 : .86), py = h * (largo ? .16 : .36), x = px + Math.sin(g) * L, y = py + Math.cos(g) * L;
        c.strokeStyle = '#fff'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(px - Math.sin(g) * 900, py - Math.cos(g) * 900); c.lineTo(x, y - 20); c.stroke(); aranha(c, x, y, -g); }
    }
  });
}

// ---------- entrada das seções, progresso e menu ativo ----------
{
  const ver = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('viu'); ver.unobserve(e.target); } }), { threshold: .1 });
  $$('.sobe').forEach(e => ver.observe(e));
  let fila = false; const anda = () => { fila = false; const r = document.documentElement; r.style.setProperty('--p', Math.min(1, scrollY / Math.max(1, r.scrollHeight - innerHeight))); $('.topo').classList.toggle('solto', scrollY > 40); };
  addEventListener('scroll', () => { if (!fila) { fila = true; requestAnimationFrame(anda); } }, { passive: true }); anda();
  const at = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) $$('#nav a').forEach(a => a.getAttribute('href') === '#' + e.target.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); }), { rootMargin: '-45% 0px -50%' });
  $$('main > section').forEach(s => at.observe(s));
  const v = $('.ilha video'); if (!calmo) new IntersectionObserver(([e]) => e.isIntersecting ? v.play().catch(() => {}) : v.pause()).observe(v);
}

// ---------- teia de habilidades ----------
{
  const itens = $$('.habilidades li'), rede = $('.rede'); let k = 0, pausa = false, visivel = false;
  const liga = n => { k = n; $$('.rede [data-h]').forEach(e => e.classList.toggle('on', +e.dataset.h === n)); };
  $$('.rede [data-h]').forEach(e => { if (!e.matches('.raio')) e.addEventListener('pointerenter', () => { pausa = true; liga(+e.dataset.h); }); });
  rede.addEventListener('pointerleave', () => { pausa = false; }); liga(0);
  new IntersectionObserver(([e]) => { visivel = e.isIntersecting; }).observe(rede);
  if (!calmo) setInterval(() => { if (visivel && !pausa) liga((k + 1) % itens.length); }, 1600);
}

// ---------- clique lança uma teia ----------
if (!calmo) addEventListener('pointerdown', e => {
  if (e.target.closest('dialog')) return;
  let d = ''; const P = (a, r) => [60 + Math.cos(a) * r, 60 + Math.sin(a) * r].map(n => n.toFixed(1)).join(' ');
  for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283, b = (i + 1) / 9 * 6.283; d += `M60 60L${P(a, 56)}`; for (const r of [20, 36, 52]) d += `M${P(a, r)}Q${P((a + b) / 2, r * .78)} ${P(b, r)}`; }
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 120 120'); s.setAttribute('class', 'fio' + (e.target.closest('.sobre,.portfolio') ? ' esc' : ''));
  s.style.left = e.clientX + 'px'; s.style.top = e.clientY + 'px'; s.innerHTML = `<path d="${d}"/>`; document.body.append(s); setTimeout(() => s.remove(), 600);
});
