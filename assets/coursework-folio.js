(() => {
  const script = document.currentScript;
  const root = new URL('../', script.src);
  const path = decodeURIComponent(location.pathname);
  const label = document.title.split(/[|—–]/)[0].trim() || 'Coursework page';
  const bar = document.createElement('nav');
  bar.className = 'course-folio';
  let seed = 0;
  for (const character of path) seed = (seed * 31 + character.charCodeAt(0)) >>> 0;
  const marks = ['#783640', '#b17432', '#42675b', '#9b553d', '#70613e', '#5a576e', '#ac7334'];
  bar.style.setProperty('--page-mark', marks[seed % marks.length]);
  bar.setAttribute('aria-label', 'Coursework navigation');
  const home = document.createElement('a');
  home.className = 'course-folio__home';
  home.href = root.href;
  home.textContent = '← Vision Parajuli · Course archive';
  const tag = document.createElement('span');
  tag.className = 'course-folio__label';
  tag.textContent = label;
  bar.append(home, tag);
  document.body.prepend(bar);
  if (!document.body.dataset.coursePage) {
    const parts = path.split('/').filter(Boolean);
    document.body.dataset.coursePage = (parts.slice(-2).join('-').replace(/\.html$/i, '').toLowerCase().replace(/[^a-z0-9-]+/g, '-')) || 'portfolio';
  }
})();
