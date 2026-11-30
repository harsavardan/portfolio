(() => {
  const themeBtn = document.getElementById('theme-btn');
  const themeColor = document.querySelector('meta[name="theme-color"]');

  const applyTheme = theme => {
    const dark = theme === 'dark';
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    themeBtn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    themeBtn.setAttribute('aria-pressed', dark);
    themeBtn.textContent = dark ? '☀' : '◐';
    if (themeColor) themeColor.setAttribute('content', dark ? '#000000' : '#FFFFFF');
  };

  applyTheme(document.documentElement.dataset.theme || 'light');
  themeBtn.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem('theme', next); } catch (_) {}
  });

  const btn = document.getElementById('menu-btn');
  const nav = document.getElementById('nav');
  btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  nav.addEventListener('click', e => {
    if (e.target.tagName === 'A') {
      nav.classList.remove('open');
      btn.setAttribute('aria-expanded', false);
      btn.setAttribute('aria-label', 'Open menu');
    }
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
