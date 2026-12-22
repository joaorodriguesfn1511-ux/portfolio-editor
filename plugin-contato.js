/* Plugin de contato: WhatsApp + Instagram.
   Uso em qualquer site, antes de </body>:
   <script src="plugin-contato.js" data-whatsapp="5511984341491" data-instagram="joaorodrigueseditor" data-nome="João" defer></script>
   Qualquer link com data-contato="whatsapp" ou data-contato="instagram" também é ligado automaticamente. */
(() => {
  const cfg = document.currentScript.dataset;
  const zap = (cfg.whatsapp || '').replace(/\D/g, ''), insta = (cfg.instagram || '').replace(/^@/, ''), nome = cfg.nome || '';
  const linkZap = t => `https://wa.me/${zap}?text=${encodeURIComponent(t)}`, linkInsta = `https://www.instagram.com/${insta}/`;
  const padrao = `Oi, ${nome}! Vi seu portfólio e quero um orçamento de edição.`;
  const iZap = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.600 15.100L2 22l5-1.300A10 10 0 1 0 12 2Zm0 18.200a8.200 8.200 0 0 1-4.200-1.200l-.3-.2-3 .8.8-2.900-.2-.3A8.200 8.200 0 1 1 12 20.200Zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8s-.4-.1-.6.1-.6.8-.8 1-.3.200-.5.1a6.700 6.700 0 0 1-3.300-2.900c-.3-.4.2-.4.7-1.300a.5.5 0 0 0 0-.4l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 2.900 2.900 0 0 0-.9 2.200 5 5 0 0 0 1.100 2.700 11.500 11.500 0 0 0 4.400 3.900c1.600.7 2.300.8 3.100.6a2.600 2.600 0 0 0 1.700-1.200 2.100 2.100 0 0 0 .2-1.200c-.1-.1-.3-.2-.8-.4Z"/></svg>';
  const iInsta = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.200"/><circle cx="17.300" cy="6.700" r=".8" fill="currentColor"/></svg>';
  const host = document.createElement('div'), raiz = host.attachShadow({ mode: 'open' });
  raiz.innerHTML = `<style>
:host{position:fixed;right:18px;bottom:18px;z-index:60;font:500 16px/1.4 Barlow,system-ui,sans-serif;color:#0a1a4f}
*{box-sizing:border-box}svg{width:24px;height:24px;display:block;flex:none}
button,a,select,input{font:inherit}
.abrir{display:flex;align-items:center;gap:10px;height:56px;padding:0 20px;border:3px solid #0a1a4f;border-radius:16px;background:#fff;color:#0a1a4f;font-weight:700;cursor:pointer;margin-left:auto;transition:transform .2s}
.abrir:hover{transform:translateY(-3px)}.abrir svg{color:#e0142c}
:focus-visible{outline:3px solid #e0142c;outline-offset:3px}
.cx{width:min(340px,calc(100vw - 36px));background:#fff;border:3px solid #0a1a4f;border-radius:18px;padding:18px;margin-bottom:12px;transform-origin:100% 100%;animation:a .28s cubic-bezier(.2,1.300,.4,1)}
.cx[hidden]{display:none}@keyframes a{from{transform:scale(.7);opacity:0}}
h2{font-size:22px;line-height:1.150;margin:0 0 12px}label{display:block;font-size:14px;font-weight:600;margin-bottom:10px}
input,select{width:100%;height:44px;margin-top:4px;padding:0 12px;border:2px solid #0a1a4f;border-radius:10px;background:#fff;color:inherit;font-size:16px}
.ir{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;min-height:48px;border:0;border-radius:12px;font-weight:700;text-decoration:none;cursor:pointer;margin-top:10px}
.z{background:#e0142c;color:#fff}.i{background:#1238c9;color:#fff}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
@media (max-width:600px){.abrir{height:52px;padding:0 16px}}</style>
<form class="cx" id="cx" hidden><h2>Conta sobre o seu vídeo</h2>
<label>Seu nome<input name="n" autocomplete="given-name"></label>
<label>O que você precisa<select name="p"><option>Reels ou TikTok</option><option>Vídeo para YouTube</option><option>Motion design</option><option>Outro projeto</option></select></label>
<button class="ir z" type="submit">${iZap}Enviar no WhatsApp</button><a class="ir i" target="_blank" rel="noopener" href="${linkInsta}">${iInsta}Chamar no Instagram</a></form>
<button class="abrir" type="button" aria-expanded="false" aria-controls="cx">${iZap}<span>Orçamento</span></button>`;
  const cx = raiz.querySelector('.cx'), bt = raiz.querySelector('.abrir');
  const alterna = v => { cx.hidden = !v; bt.setAttribute('aria-expanded', v); bt.lastElementChild.textContent = v ? 'Fechar' : 'Orçamento'; if (v) cx.n.focus({ preventScroll: true }); };
  bt.onclick = () => alterna(cx.hidden);
  addEventListener('keydown', e => { if (e.key === 'Escape' && !cx.hidden) { alterna(false); bt.focus(); } });
  cx.onsubmit = e => { e.preventDefault(); const n = cx.n.value.trim();
    open(linkZap(`Oi, ${nome}! ${n ? 'Aqui é ' + n + '. ' : ''}Vi seu portfólio e quero um orçamento. Preciso de: ${cx.p.value}.`), '_blank', 'noopener'); };
  document.body.append(host);
  document.querySelectorAll('[data-contato]').forEach(a => { a.href = a.dataset.contato === 'instagram' ? linkInsta : linkZap(a.dataset.mensagem || padrao); a.target = '_blank'; a.rel = 'noopener'; });
})();
