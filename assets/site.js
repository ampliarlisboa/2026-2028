// AMPLIAR LISBOA · único script do site (~2 KB). O site funciona sem ele; só dá vida ao mapa.
(() => {
  const mapa = document.querySelector('.mapa');
  if (!mapa) return;
  const info = document.querySelector('.etiqueta-mapa');
  const lupa = mapa.querySelector('.lupa');
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const caminhos = [...mapa.querySelectorAll(':scope > path')];
  const minis = {};
  mapa.querySelectorAll('.pol').forEach(g => (minis[g.dataset.n] = g));

  // Pessoas por freguesia, a partir das polaroids da equipa (data-freguesia aceita "A / B")
  const porFreg = {};
  document.querySelectorAll('li[data-freguesia]').forEach(li =>
    li.dataset.freguesia.split(' / ').forEach(f => (porFreg[f] ||= []).push(li)));

  // Lupa: ao passar o cursor, uma cópia da freguesia cresce por cima das vizinhas
  let copia = null;
  const larga = () => {
    if (!copia) return;
    const c = copia; copia = null;
    c.classList.remove('on');
    setTimeout(() => c.remove(), calmo ? 0 : 400);
  };
  const realca = p => {
    larga();
    copia = p.cloneNode();
    copia.removeAttribute('tabindex');
    lupa.append(copia);
    requestAnimationFrame(() => requestAnimationFrame(() => copia?.classList.add('on')));
  };

  // Ao carregar: as polaroids da freguesia deslizam do mapa para a direita e crescem
  const mostra = p => {
    caminhos.forEach(c => c.classList.toggle('ativa', c === p));
    lupa.querySelectorAll('path').forEach(c => c.classList.toggle('ativa', c.dataset.f === p.dataset.f));
    mapa.querySelectorAll('.pol.foi').forEach(g => g.classList.remove('foi'));
    const f = p.dataset.f, gente = porFreg[f] || [];
    info.querySelector('h3').textContent = f;
    info.querySelector('p').textContent = gente.length
      ? `${gente.length} ${gente.length > 1 ? 'pessoas da lista vivem' : 'pessoa da lista vive'} aqui.`
      : 'Ainda ninguém da lista vive aqui.';
    const ul = info.querySelector('.quem');
    ul.replaceChildren(...gente.map(li => {
      const novo = li.cloneNode(true);
      novo.querySelector('img')?.setAttribute('loading', 'eager');
      return novo;
    }));
    if (calmo) return;
    [...ul.children].forEach((li, i) => {
      const de = minis[li.dataset.n], fig = li.firstElementChild;
      if (!de) return;
      const a = de.getBoundingClientRect(), b = fig.getBoundingClientRect();
      de.classList.add('foi');
      fig.animate([
        { transform: `translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${a.width / b.width})`, opacity: .6 },
        { transform: 'none', opacity: 1 }
      ], { duration: 750, delay: i * 90, easing: 'cubic-bezier(.22,.8,.25,1)', fill: 'backwards' });
    });
  };

  caminhos.forEach(p => {
    p.setAttribute('tabindex', '0');
    p.setAttribute('role', 'button');
    p.setAttribute('aria-label', p.dataset.f);
    p.addEventListener('pointerenter', () => realca(p));
    p.addEventListener('pointerleave', larga);
    p.addEventListener('focus', () => realca(p));
    p.addEventListener('blur', larga);
    p.addEventListener('click', () => mostra(p));
    p.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); mostra(p); } });
  });

  // Carregar numa polaroid pequenina abre a freguesia onde ela está
  Object.values(minis).forEach(g => g.addEventListener('click', () => {
    const r = g.getBBox();
    const pt = new DOMPoint(r.x + r.width / 2, r.y + r.height / 2)
      .matrixTransform(g.getScreenCTM()).matrixTransform(mapa.getScreenCTM().inverse());
    const p = caminhos.find(c => c.isPointInFill(pt));
    if (p) mostra(p);
  }));
})();
