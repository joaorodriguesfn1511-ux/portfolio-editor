const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
document.documentElement.classList.add('js');

// prepara um canvas nítido e só anima enquanto ele aparece na tela
function palco(cv, montar, desenhar) {
  const c = cv.getContext('2d'); let w, h, vivo = false, id = 0;
  const medir = () => { const d = Math.min(devicePixelRatio || 1, 2); w = cv.clientWidth; h = cv.clientHeight; cv.width = w * d; cv.height = h * d; c.setTransform(d, 0, 0, d, 0, 0); montar(w, h); desenhar(c, w, h, 0); };
  const passo = t => { if (!vivo) return; desenhar(c, w, h, t); id = requestAnimationFrame(passo); };
  new ResizeObserver(medir).observe(cv);
  if (!calmo) new IntersectionObserver(([e]) => { vivo = e.isIntersecting; cancelAnimationFrame(id); if (vivo) id = requestAnimationFrame(passo); }).observe(cv);
}

// ---------- teia elástica do topo: o cursor puxa os fios ----------
const mouse = { x: -999, y: -999 };
{
  const cv = $('#teia'), hero = $('.hero'); let nos = [], R = 13, A = 8;
  hero.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
  hero.addEventListener('pointerleave', () => mouse.x = mouse.y = -999);
  palco(cv, (w, h) => {
    const cx = w > 860 ? w * .835 : w * .5, cy = w > 860 ? h * .4 : h * .26, raio = Math.hypot(w, h) * .8; nos = [];
    for (let a = 0; a < R; a++) for (let k = 0; k <= A; k++) {
      const g = a / R * Math.PI * 2 + .12, d = raio * (k / A) ** 1.45, x = cx + Math.cos(g) * d, y = cy + Math.sin(g) * d;
      nos.push({ ox: x, oy: y, x, y, vx: 0, vy: 0 });
    }
  }, (c, w, h, t) => {
    c.clearRect(0, 0, w, h);
    for (const n of nos) {
      const dx = n.x - mouse.x, dy = n.y - mouse.y, d = Math.hypot(dx, dy) || 1;
      if (d < 190) { const f = (1 - d / 190) * 2.4; n.vx += dx / d * f; n.vy += dy / d * f; }
      n.vx += (n.ox + Math.sin(t / 900 + n.oy) * 2 - n.x) * .05; n.vy += (n.oy - n.y) * .05;
      n.vx *= .86; n.vy *= .86; if (t) { n.x += n.vx; n.y += n.vy; }
    }
    c.strokeStyle = 'rgba(255,255,255,.42)'; c.lineWidth = 1.6; c.beginPath();
    const no = (a, k) => nos[(a % R) * (A + 1) + k];
    for (let a = 0; a < R; a++) {
      c.moveTo(no(a, 0).x, no(a, 0).y); for (let k = 1; k <= A; k++) c.lineTo(no(a, k).x, no(a, k).y);
      for (let k = 1; k <= A; k++) { // fios que cedem para o centro, como teia de verdade
        const p = no(a, k), q = no(a + 1, k), o = no(0, 0);
        c.moveTo(p.x, p.y); c.quadraticCurveTo((p.x + q.x) / 2 * .86 + o.x * .14, (p.y + q.y) / 2 * .86 + o.y * .14, q.x, q.y);
      }
    }
    c.stroke();
  });
}

// ---------- cidade: a aranha-play balança entre os prédios ----------
{
  let predios = [];
  const al = i => { const x = Math.sin(i * 91.7) * 9999; return x - Math.floor(x); };
  const aranha = (c, x, y, g) => {
    c.save(); c.translate(x, y); c.rotate(g); c.strokeStyle = c.fillStyle = '#e0142c'; c.lineWidth = 5; c.lineCap = c.lineJoin = 'round';
    c.beginPath(); for (const s of [-1, 1]) for (const [a, b, d, e, f] of [[-8, 34, -20, 40, -44], [2, 44, 0, 54, -20], [14, 42, 24, 52, 48], [24, 26, 42, 24, 62]]) { c.moveTo(s * 14, a); c.lineTo(s * b, d); c.lineTo(s * e, f); } c.stroke();
    c.beginPath(); c.arc(0, -20, 16, 0, 7); c.fill(); c.beginPath(); c.roundRect(-23, -6, 46, 48, 16); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-7, 6); c.lineTo(-7, 30); c.lineTo(13, 18); c.fill();
    for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * 3, -17); c.quadraticCurveTo(s * 13, -16, s * 13, -26); c.quadraticCurveTo(s * 5, -26, s * 3, -17); c.fill(); }
    c.restore();
  };
  palco($('#cidade'), (w, h) => {
    predios = []; for (const [cam, alt, cor] of [[0, .4, '#2f55e6'], [1, .27, '#0a1a4f']]) { let x = -20, i = cam * 50; while (x < w + 20) { const l = 54 + al(i) * 78; predios.push({ x, l, h: Math.min(h * alt, 340) * (.5 + al(i + 7) * .5), cor, i, cam }); x += l + (cam ? 5 : 0); i++; } }
  }, (c, w, h, t) => {
    c.clearRect(0, 0, w, h);
    const lua = w > 860; c.fillStyle = '#fff'; if (lua) { c.beginPath(); c.arc(w * .83, h * .24, 84, 0, 7); c.fill(); }
    for (const cam of [0, 1]) {
      for (const p of predios) if (p.cam == cam) {
        c.fillStyle = p.cor; c.fillRect(p.x, h - p.h, p.l, p.h);
        if (cam) { for (let yy = h - p.h + 16, n = 0; yy < h - 14; yy += 24) for (let xx = p.x + 12; xx < p.x + p.l - 14; xx += 20, n++) if (al(p.i * 31 + n) > .62) { c.fillStyle = al(n + p.i) > .7 ? '#e0142c' : '#fff'; c.fillRect(xx, yy, 7, 10); } }
      }
      if (!cam) { // balanço: pivô anda, corpo oscila
        const g = Math.sin(t / 1150) * (lua ? .6 : .07), L = Math.min(h * (lua ? .46 : .3), 330), px = lua ? w * .77 : w * .8, py = h * (lua ? .16 : .36), x = px + Math.sin(g) * L, y = py + Math.cos(g) * L;
        c.strokeStyle = '#fff'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(px - Math.sin(g) * 900, py - Math.cos(g) * 900); c.lineTo(x, y - 20); c.stroke(); aranha(c, x, y, -g);
      }
    }
  });
}

// ---------- rolagem: aranha desce pelo fio e agulha percorre a linha do tempo ----------
{
  const raiz = document.documentElement, ed = $('.editor'), regua = $('.regua'), ag = $('.agulha'), clipes = $$('.clipes b'); let fila = false;
  const atualiza = () => {
    fila = false; $('.descida').style.setProperty('--p', Math.min(1, scrollY / Math.max(1, raiz.scrollHeight - innerHeight)));
    const r = ed.getBoundingClientRect(), p = calmo ? 1 : Math.max(0, Math.min(1, (innerHeight * .85 - r.top) / (innerHeight * .45 + r.height * .5)));
    ag.style.setProperty('--x', regua.offsetLeft + p * regua.offsetWidth + 'px');
    for (const b of clipes) { const a = +b.style.getPropertyValue('--a') / 100, l = +b.style.getPropertyValue('--l') / 100; b.style.setProperty('--s', Math.max(0, Math.min(1, (p - a) / l))); }
  };
  const pede = () => { if (!fila) { fila = true; requestAnimationFrame(atualiza); } };
  addEventListener('scroll', pede, { passive: true }); addEventListener('resize', pede); atualiza();
}

// ---------- vídeos ----------
{
  const ver = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('viu'); ver.unobserve(e.target); } }), { threshold: .12 });
  $$('.q').forEach(q => ver.observe(q));
  const toque = matchMedia('(hover: none)').matches, cine = $('#cinema'), tv = cine.querySelector('video');
  const espia = new IntersectionObserver(es => es.forEach(e => { const v = e.target.querySelector('video'); e.intersectionRatio > .7 && !cine.open ? v.play().catch(() => {}) : v.pause(); }), { threshold: [0, .7] });
  $$('.tela').forEach(b => {
    const v = b.querySelector('video'); let volta = null;
    if (toque && !calmo) espia.observe(b);
    if (!toque) { b.onpointerenter = () => { if (!calmo) v.play().catch(() => {}); }; b.onpointerleave = () => v.pause(); }
    b.onclick = () => { $$('.tela video').forEach(x => x.pause()); tv.src = v.getAttribute('src'); tv.poster = v.poster; cine.showModal(); tv.play().catch(() => {}); };
  });
  cine.querySelector('.fechar').onclick = () => cine.close();
  cine.onclick = e => { if (e.target === cine) cine.close(); };
  cine.onclose = () => { tv.pause(); tv.removeAttribute('src'); tv.load(); };
}

// ---------- clique lança uma teia ----------
if (!calmo) addEventListener('pointerdown', e => {
  if (e.target.closest('dialog')) return;
  let d = ''; const P = (a, r) => [60 + Math.cos(a) * r, 60 + Math.sin(a) * r].map(n => n.toFixed(1)).join(' ');
  for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283, b = (i + 1) / 9 * 6.283; d += `M60 60L${P(a, 56)}`; for (const r of [20, 36, 52]) d += `M${P(a, r)}Q${P((a + b) / 2, r * .78)} ${P(b, r)}`; }
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 120 120'); s.setAttribute('class', 'fio' + (e.target.closest('.videos') ? ' esc' : ''));
  s.style.left = e.clientX + 'px'; s.style.top = e.clientY + 'px'; s.innerHTML = `<path d="${d}"/>`; document.body.append(s); s.onanimationend = () => s.remove();
});
