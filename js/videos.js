/* Galeria automática. Você não precisa mexer aqui: edite data/videos.json */
{
  const gal = document.querySelector('.galeria'), filtros = document.querySelector('.filtros'), aviso = document.querySelector('.aviso'), cine = document.querySelector('#cinema');
  const cria = (t, cls, txt) => { const e = document.createElement(t); if (cls) e.className = cls; if (txt) e.textContent = txt; return e; };
  const limpo = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

  // descobre de onde vem o vídeo: YouTube, Vimeo ou arquivo do repositório
  function origem(url) {
    const u = String(url || '').trim(); let m;
    if ((m = u.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/))([\w-]{11})/))) return { tipo: 'youtube', id: m[1], capa: `https://i.ytimg.com/vi/${m[1]}/hqdefault.jpg`, src: `https://www.youtube-nocookie.com/embed/${m[1]}?autoplay=1&rel=0&playsinline=1` };
    if ((m = u.match(/vimeo\.com\/(?:video\/|channels\/[\w-]+\/)?(\d+)(?:\/(\w+))?/))) return { tipo: 'vimeo', id: m[1], src: `https://player.vimeo.com/video/${m[1]}?autoplay=1${m[2] ? '&h=' + m[2] : ''}` };
    if (/\.(mp4|webm|m4v|mov)(\?|$)/i.test(u) && !/^(javascript|data):/i.test(u)) return { tipo: 'arquivo', src: u };
    return null;
  }

  function abrir(p) {
    const palco = cine.querySelector('.palco'); let tv;
    if (p.o.tipo === 'arquivo') { tv = cria('video'); tv.controls = true; tv.playsInline = true; tv.autoplay = true; if (p.miniatura) tv.poster = p.miniatura; tv.src = p.o.src; }
    else { tv = cria('iframe'); tv.src = p.o.src; tv.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media'; tv.allowFullscreen = true; tv.referrerPolicy = 'strict-origin-when-cross-origin'; tv.title = p.titulo; }
    palco.className = 'palco ' + p.formato; palco.replaceChildren(tv);
    cine.querySelector('h3').textContent = p.titulo; cine.querySelector('p').textContent = p.descricao || '';
    document.querySelectorAll('.galeria video').forEach(v => v.pause());
    cine.showModal(); if (tv.play) tv.play().catch(() => {});
  }
  cine.querySelector('.fechar').onclick = () => cine.close();
  cine.onclick = e => { if (e.target === cine) cine.close(); };
  cine.onclose = () => cine.open || cine.querySelector('.palco').replaceChildren();

  function cartao(p) {
    const a = cria('article', 'proj'), b = cria('button', 'tela ' + p.formato); b.type = 'button'; b.setAttribute('aria-label', 'Assistir: ' + p.titulo);
    const capa = p.miniatura || p.o.capa;
    if (capa) for (const c of p.formato === 'horizontal' ? ['fundo', 'capa'] : ['capa']) { const i = cria('img', c + (p.miniatura ? '' : ' yt')); i.src = capa; i.alt = ''; i.loading = 'lazy'; i.decoding = 'async'; i.onerror = () => i.remove(); b.append(i); }
    if (p.o.tipo === 'arquivo') { // espiada muda ao passar o mouse; sem miniatura, mostra o primeiro quadro
      const v = cria('video', 'espia'); v.muted = v.loop = v.playsInline = true; v.preload = capa ? 'none' : 'metadata'; v.src = p.o.src + (capa ? '' : '#t=0.5'); if (!capa) v.classList.add('on'); b.append(v);
      if (matchMedia('(hover: hover)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) { b.onpointerenter = () => v.play().then(() => v.classList.add('on')).catch(() => {}); b.onpointerleave = () => { v.pause(); if (capa) v.classList.remove('on'); }; }
    }
    b.append(cria('span', 'play')); if (p.exemplo) b.append(cria('span', 'exemplo', 'Exemplo'));
    b.onclick = () => abrir(p);
    a.append(b, cria('p', 'cat', p.categorias.join(', ')), cria('h3', '', p.titulo)); if (p.descricao) a.append(cria('p', 'desc', p.descricao));
    return a;
  }

  async function iniciar() {
    let lista;
    try { const r = await fetch('data/videos.json', { cache: 'no-cache' }); if (!r.ok) throw Error('arquivo não encontrado (' + r.status + ')'); lista = JSON.parse(await r.text()); if (!Array.isArray(lista)) throw Error('o arquivo precisa começar com [ e terminar com ]'); }
    catch (e) { console.error('data/videos.json:', e.message); gal.replaceChildren(); gal.removeAttribute('aria-busy'); aviso.textContent = 'Os vídeos não carregaram agora. Recarregue a página ou veja meus trabalhos no Instagram.'; return; }

    const cats = (window.CONFIG && window.CONFIG.categorias) || ['Outros projetos'], outros = cats[cats.length - 1];
    const projetos = lista.map((p, i) => {
      const o = p && origem(p.video); if (!o || !p.titulo) { console.warn(`data/videos.json: projeto ${i + 1} ignorado, confira "titulo" e "video"`); return null; }
      const nomes = [].concat(p.categorias || p.categoria || []).map(c => cats.find(x => limpo(x) === limpo(c)) || outros);
      return { ...p, o, i, categorias: [...new Set(nomes.length ? nomes : [outros])], formato: limpo(p.formato || (/shorts\//.test(p.video) || o.tipo === 'arquivo' ? 'vertical' : 'horizontal')) === 'vertical' ? 'vertical' : 'horizontal', quando: Date.parse(p.data) || 0 };
    }).filter(Boolean).sort((a, b) => b.quando - a.quando || a.i - b.i); // mais recente primeiro

    const mostrar = nome => {
      const sel = nome ? projetos.filter(p => p.categorias.includes(nome)) : projetos;
      gal.replaceChildren(...sel.map(cartao)); gal.removeAttribute('aria-busy');
      aviso.textContent = sel.length ? '' : `Em breve, projetos de ${nome || 'edição'} por aqui.`;
      filtros.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.value === nome));
    };
    filtros.replaceChildren(...['', ...cats].map(n => { const b = cria('button', '', n || 'Todos'), q = n ? projetos.filter(p => p.categorias.includes(n)).length : projetos.length; b.type = 'button'; b.value = n; b.append(cria('span', '', String(q))); b.onclick = () => mostrar(n); return b; }));
    mostrar('');
  }
  iniciar();
}
