document.documentElement.classList.add('js');
const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s), C = SOPELEC;
$('#menu').onclick = e => e.currentTarget.setAttribute('aria-expanded', $('nav').classList.toggle('open'));
$('#year').textContent = new Date().getFullYear();
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')));
$$('.reveal').forEach(el => io.observe(el));
$$('[data-c]').forEach(el => {
  const k = el.dataset.c, v = C[k]; if (!v) return;
  if (k === 'phone' || k === 'email') { const a = document.createElement('a'); a.href = (k === 'phone' ? 'tel:' : 'mailto:') + v; a.textContent = v; el.replaceChildren(a); }
  else if (el.dataset.count !== undefined && k !== 'annee' && +v) {
    let t0; const step = t => { t0 ??= t; const p = Math.min((t - t0) / 1200, 1); el.textContent = Math.round(p * v); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  } else el.textContent = v;
});
if (C.phone && $('#call')) { $('#call').href = 'tel:' + C.phone; $('#call').hidden = false; }
if (C.whatsapp && $('#wa')) { $('#wa').href = 'https://wa.me/' + C.whatsapp; $('#wa').hidden = false; }
const form = $('form:not([method])');
if (form && C.email) { form.querySelector('.btn').disabled = false; $('#note').hidden = true;
  form.onsubmit = e => { e.preventDefault(); const body = [...new FormData(form)].map(([k, v]) => k + ' : ' + v).join('\n');
    location.href = `mailto:${C.email}?subject=Demande%20de%20devis&body=${encodeURIComponent(body)}`; }; }
$$('.filters button').forEach(b => b.onclick = () => {
  $$('.filters button').forEach(x => x.setAttribute('aria-pressed', x === b));
  $$('[data-cat]').forEach(p => p.hidden = !!b.dataset.f && p.dataset.cat !== b.dataset.f);
});
$$('[data-cat]').forEach(card => card.onclick = () => {
  const photos = (card.dataset.photos || '').split(',').filter(Boolean), box = $('#box'), view = $('#view'), next = $('#next'); let i = 0;
  const show = () => { if (!photos.length) return view.textContent = 'Galerie à venir';
    const img = new Image(); img.src = 'images/projects/' + photos[i]; img.alt = card.querySelector('h3').textContent; view.replaceChildren(img); };
  next.hidden = photos.length < 2; next.onclick = () => { i = (i + 1) % photos.length; show(); }; show(); box.showModal();
});
$$('nav a').forEach(a => a.addEventListener('click', () => { $('header nav').classList.remove('open'); $('#menu').setAttribute('aria-expanded', false); }));
const spy = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && $$('header nav a').forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id))), { rootMargin: '-40% 0px -55%' });
$$('main [id]').forEach(s => s.matches('section, .hero') && spy.observe(s));