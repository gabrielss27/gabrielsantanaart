const S = window.SITE, app = document.getElementById('app');
const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const paras = t => String(t || '').split(/\n\s*\n/).map(p => `<p>${p}</p>`).join('');
const img = (src, alt) => src ? `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy">` : '';
let timer;

/* Cabeçalho e rodapé */
document.title = S.titulo;
document.getElementById('logo').innerHTML = S.logoImg ? img(S.logoImg, S.nome) : esc(S.nome);
document.getElementById('nav').innerHTML = '<ul>' + S.menu.map(m => `<li><a href="${esc(m.href)}">${esc(m.label)}</a></li>`).join('') + '</ul>';
document.getElementById('footer').innerHTML =
  `<a href="${esc(S.newsletter.url)}">${esc(S.newsletter.label)}</a>` +
  `<div class="soc">${S.redes.map(r => `<a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.label)}</a>`).join('')}</div>` +
  `<span>${esc(S.rodape)}</span>`;
const nav = document.getElementById('nav'), burger = document.getElementById('burger');
burger.onclick = () => burger.setAttribute('aria-expanded', nav.classList.toggle('open'));

/* Blocos */
const grid = () => `<div class="grid">${S.trabalhos.map(w =>
  `<a class="card" href="#/trabalho/${esc(w.slug)}"><div class="ph">${img(w.capa, w.titulo)}</div><h3>${esc(w.titulo)}</h3><span>${esc(w.ano)}</span></a>`).join('')}</div>`;

function slider() {
  const d = S.destaques; if (!d.length) return '';
  return `<div class="slider" id="sl">${d.map((s, i) =>
    `<div class="slide${i ? '' : ' on'}">${img(s.img, s.titulo)}<a class="cap" href="${esc(s.link)}">${esc(s.titulo)}</a></div>`).join('')}
    <button class="arrow prev" aria-label="Anterior">‹</button><button class="arrow next" aria-label="Próximo">›</button></div>`;
}
function startSlider() {
  const sl = document.getElementById('sl'); if (!sl) return;
  const slides = [...sl.querySelectorAll('.slide')]; let i = 0;
  const go = n => { slides[i].classList.remove('on'); i = (n + slides.length) % slides.length; slides[i].classList.add('on'); };
  sl.querySelector('.prev').onclick = () => { go(i - 1); reset(); };
  sl.querySelector('.next').onclick = () => { go(i + 1); reset(); };
  const reset = () => { clearInterval(timer); if (!matchMedia('(prefers-reduced-motion:reduce)').matches) timer = setInterval(() => go(i + 1), 5500); };
  reset();
}

/* Páginas */
const pages = {
  home: () => slider() + `<section><h1>${esc(S.tituloTrabalhos)}</h1>${grid()}</section>`,
  trabalhos: () => `<section><h1>${esc(S.tituloTrabalhos)}</h1>${grid()}</section>`,
  trabalho: slug => {
    const k = S.trabalhos.findIndex(w => w.slug === slug); if (k < 0) return pages.home();
    const w = S.trabalhos[k], a = S.trabalhos[k - 1], b = S.trabalhos[k + 1];
    return `<section class="obra"><h1>${esc(w.titulo)}</h1><p class="meta" style="margin:-24px 0 28px">${esc(w.ano)}</p>
      ${(w.imagens || []).map(s => img(s, w.titulo)).join('')}<div class="prose">${paras(w.texto)}</div>
      <div class="obra-nav"><span>${a ? `<a href="#/trabalho/${esc(a.slug)}">‹ ${esc(a.titulo)}</a>` : ''}</span><span>${b ? `<a href="#/trabalho/${esc(b.slug)}">${esc(b.titulo)} ›</a>` : ''}</span></div></section>`;
  },
  textos: () => `<section><h1>${esc(S.tituloTextos)}</h1><div class="prose">${S.textos.map(t =>
    `<article class="item"><h2>${esc(t.titulo)}</h2><p class="meta">${esc(t.autor)}</p>${paras(t.corpo)}</article>`).join('')}</div></section>`,
  noticias: () => `<section><h1>${esc(S.tituloNoticias)}</h1><div class="prose">${S.noticias.map(n =>
    `<article class="item"><p class="meta">${esc(n.data)}</p><h2 style="margin-top:4px">${esc(n.titulo)}</h2>${n.img ? `<div class="ph">${img(n.img, n.titulo)}</div>` : ''}${paras(n.texto)}</article>`).join('')}</div></section>`,
  curriculo: () => `<section class="cv"><h1>${esc(S.tituloCurriculo)}</h1><div class="prose">${paras(S.curriculo.intro)}${S.curriculo.secoes.map(s =>
    `<h2>${esc(s.titulo)}</h2><ul>${s.itens.map(i => `<li>${esc(i)}</li>`).join('')}</ul>`).join('')}</div></section>`
};

/* Roteador por hash (funciona em qualquer hospedagem estática) */
function route() {
  clearInterval(timer);
  const [, p = '', arg] = location.hash.replace('#', '').split('/');
  const page = p === 'trabalho' ? pages.trabalho(arg) : (pages[p] ? pages[p]() : pages.home());
  app.innerHTML = page; startSlider(); nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false');
  document.querySelectorAll('nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#/' + (p === 'trabalho' ? 'trabalhos' : p)));
  scrollTo(0, 0);
}
addEventListener('hashchange', route); route();
