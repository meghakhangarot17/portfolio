{
  // ---- Your content: edit these lists ----
  const projects = [
    { name: 'Day-one onboarding', kind: 'Automation', tag: 'automation', cover: 'h1', problem: 'New hires waited days for accounts.', result: 'Access ready on day one, no tickets.', tech: 'Java · SCIM · AWS', link: '#' },
    { name: 'Sync health dashboard', kind: 'Tool', tag: 'tools', cover: 'h2', problem: 'Sync errors failed silently.', result: 'Every failure visible with its fix.', tech: 'Angular · SQL', link: '#' },
    { name: 'Offboarding cleanup', kind: 'Automation', tag: 'automation', cover: 'h3', problem: 'Leavers kept app access.', result: 'Access removed automatically on exit.', tech: 'Python · REST', link: '#' }
  ];
  const jobs = [
    { when: 'Now', role: 'Software Engineer, integration platform', text: 'Build connectors that sync people data across HR systems, directories and apps.' },
    { when: 'Earlier', role: 'Associate Engineer', text: 'Shipped my first end-to-end sync workflow and supported it in production.' },
    { when: 'Education', role: 'Degree in Computer Science', text: 'Final-year project on workflow automation.' }
  ];
  const skills = [
    { group: 'Languages', items: ['Java', 'Python', 'SQL', 'TypeScript'] },
    { group: 'APIs & integration', items: ['REST', 'SCIM', 'Webhooks', 'OAuth'] },
    { group: 'Cloud & tools', items: ['AWS', 'Docker', 'Git'] },
    { group: 'Frontend', items: ['Angular', 'HTML/CSS'] }
  ];
  const apps = [
    { id: 'about', label: 'About me', chip: 'var(--accent)' },
    { id: 'projects', label: 'Projects', chip: 'var(--h2)' },
    { id: 'experience', label: 'Experience', chip: 'var(--h3)' },
    { id: 'skills', label: 'Skills', chip: 'var(--sun)' },
    { id: 'terminal', label: 'Terminal', chip: 'var(--h4)' },
    { id: 'contact', label: 'Contact', chip: 'var(--accent)' }
  ];
  const themes = ['Midnight', 'Ocean', 'Forest', 'Graphite', 'Aurora', 'Lavender', 'Rose', 'Sand', 'Mono'];
  const DEFAULT_THEME = 'Midnight';
  // ---- End of content ----

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = (sel) => document.querySelector(sel);
  const win = $('#win'), empty = $('#empty'), title = $('#win-title'), dock = $('#dock');

  dock.innerHTML = apps.map((a) =>
    `<button class="app" type="button" data-open="${a.id}"><i style="background:${a.chip}"></i>${esc(a.label)}</button>`).join('');

  $('#jobs').innerHTML = jobs.map((j) =>
    `<li><span class="when">${esc(j.when)}</span><h3>${esc(j.role)}</h3><p>${esc(j.text)}</p></li>`).join('');

  $('#skills').innerHTML = skills.map((g) =>
    `<div><h3>${esc(g.group)}</h3><div class="tags">${g.items.map((s) => `<span>${esc(s)}</span>`).join('')}</div></div>`).join('');

  const renderProjects = (filter) => {
    $('#projects').innerHTML = projects.filter((p) => filter === 'all' || p.tag === filter).map((p) => `
      <article class="card">
        <div class="cover" style="background:var(--${p.cover})"><span>${esc(p.kind)}</span></div>
        <div class="card-body">
          <h3>${esc(p.name)}</h3>
          <p><b>Problem:</b> ${esc(p.problem)}</p>
          <p><b>Result:</b> ${esc(p.result)}</p>
          <span class="tech">${esc(p.tech)}</span>
          <a href="${esc(p.link)}">Read case study →</a>
        </div>
      </article>`).join('');
    document.querySelectorAll('.pill').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === filter)));
  };
  renderProjects('all');

  const open = (id) => {
    const app = apps.find((a) => a.id === id);
    if (!app) return;
    win.hidden = false; empty.hidden = true;
    title.textContent = app.label;
    document.querySelectorAll('.pane').forEach((p) => { p.hidden = p.dataset.pane !== id; });
    dock.querySelectorAll('.app').forEach((b) => b.setAttribute('aria-current', String(b.dataset.open === id)));
    win.style.animation = 'none'; void win.offsetWidth; win.style.animation = '';
    if (location.hash !== '#' + id) history.replaceState(null, '', '#' + id);
  };
  const close = () => {
    win.hidden = true; empty.hidden = false;
    dock.querySelectorAll('.app').forEach((b) => b.setAttribute('aria-current', 'false'));
    history.replaceState(null, '', location.pathname);
  };

  document.addEventListener('click', (e) => {
    const o = e.target.closest('[data-open]');
    if (o) open(o.dataset.open);
    const f = e.target.closest('[data-filter]');
    if (f) renderProjects(f.dataset.filter);
  });
  $('#close').addEventListener('click', close);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !win.hidden) close(); });

  // Theme: remembered per visitor
  let saved = null;
  try { saved = localStorage.getItem('theme'); } catch (_) {}
  const setTheme = (t) => {
    document.body.dataset.theme = t;
    $('#theme-name').textContent = 'Theme: ' + t;
    const meta = document.querySelector('meta[name=theme-color]');
    if (meta) meta.content = getComputedStyle(document.body).getPropertyValue('--sky').trim();
    try { localStorage.setItem('theme', t); } catch (_) {}
  };
  setTheme(themes.includes(saved) ? saved : DEFAULT_THEME);
  $('#theme-btn').addEventListener('click', () => {
    const cur = document.body.dataset.theme;
    setTheme(themes[(themes.indexOf(cur) + 1) % themes.length]);
  });

  open(location.hash.slice(1) || 'about');
  window.addEventListener('hashchange', () => open(location.hash.slice(1) || 'about'));
}
