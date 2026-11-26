(() => {
  const btn = document.getElementById('menu-btn');
  const nav = document.getElementById('nav');
  btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });
  nav.addEventListener('click', e => {
    if (e.target.tagName === 'A') { nav.classList.remove('open'); btn.setAttribute('aria-expanded', false); }
  });

  document.getElementById('yr').textContent = new Date().getFullYear();

  // Fade sections in once. Content stays visible if IntersectionObserver is missing.
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(x => {
      if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); }
    }), { threshold: 0.08 });
    items.forEach(n => io.observe(n));
  } else {
    items.forEach(n => n.classList.add('in'));
  }

  // Highlight the current section in the nav.
  const links = [...nav.querySelectorAll('a')];
  const map = new Map(links.filter(a => a.getAttribute('href').includes('#')).map(a => [a.getAttribute('href').split('#')[1], a]));
  if (map.has('experience')) map.set('work', map.get('experience'));
  if ('IntersectionObserver' in window) {
    const so = new IntersectionObserver(es => es.forEach(x => {
      const a = map.get(x.target.id);
      if (a && x.isIntersecting) { links.forEach(l => l.classList.remove('active')); a.classList.add('active'); }
    }), { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section[id]').forEach(s => so.observe(s));
  }
})();
