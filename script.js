{
  // ---- Your content: edit these lists ----
  const projects = [
    { name: 'Access Certification & Governance', kind: 'IAM · RoboMQ', tag: 'iam', art: 'access', bg: 'var(--h3),var(--h4)', what: 'An automated module (Angular + Node.js) to review and validate user permissions across 81 third-party SaaS apps, including ServiceNow and Salesforce.', impact: 'Enforces least privilege (PoLP) and supports regulatory compliance.', tech: 'Angular · Node.js · RBAC' },
    { name: 'Workforce360', kind: 'IAM · RoboMQ', tag: 'iam', art: 'w360', bg: 'var(--accent),var(--h4)', what: 'A unified identity platform with Angular dashboards and Node.js services that brings HR, ATS and IdP data together.', impact: 'A 360° view of the workforce lifecycle across thousands of employee records.', tech: 'Angular · Node.js · MySQL' },
    { name: 'Hire2Retire lifecycle automation', kind: 'IAM · RoboMQ', tag: 'iam', art: 'h2r', bg: 'var(--h2),var(--h4)', what: 'Onboarding and offboarding workflows, plus integrations with Entra ID, Active Directory, Okta and Google Workspace over OAuth 2.0 and OIDC.', impact: 'Less manual RBAC work, and employee transitions captured automatically.', tech: 'Angular · Node.js · OAuth 2.0 · OIDC' },
    { name: 'IAM data ingestion', kind: 'Platform · RoboMQ', tag: 'platform', art: 'ingest', bg: 'var(--h4),var(--h3)', what: 'Ingestion services that sync identity data into AWS DynamoDB to track role and access changes.', impact: 'Thousands of records synced within 5 minutes.', tech: 'Node.js · AWS DynamoDB' },
    { name: 'Faster identity reports', kind: 'Platform · RoboMQ', tag: 'platform', art: 'reports', bg: 'var(--accent),var(--h3)', what: 'Optimized complex MySQL queries and added strategic indexing for high-volume identity reports.', impact: '30% lower data-retrieval latency.', tech: 'MySQL' },
    { name: 'End-to-end test automation', kind: 'Quality · RoboMQ', tag: 'platform', art: 'e2e', bg: 'var(--h3),var(--accent)', what: 'A Playwright end-to-end testing feature covering supported product workflows.', impact: 'About 85% less manual QA effort.', tech: 'Playwright · TypeScript' },
    { name: 'TicketHub', kind: 'Personal project', tag: 'personal', art: 'ticket', bg: '#c2410c,#7c2d12', what: 'A high-concurrency microservices ticketing platform with distributed locking for transactional integrity and a MongoDB blog engine.', impact: 'Runs on Docker and Kubernetes (GCP), with Jest unit tests.', tech: 'Node.js · TypeScript · React · Kubernetes' }
  ];
  const jobs = [
    { when: 'July 2024 – Present', role: 'Software Engineer, RoboMQ', points: [
      'Architected an automated Access Certification module across 81 SaaS apps.',
      'Built Workforce360, unifying HR, ATS and IdP data into one view.',
      'Scaled Node.js/Express group-management APIs with RBAC across 4+ directory services at 99.7% uptime.',
      'Cut identity-report latency by 30% and manual QA effort by about 85%.'
    ] },
    { when: 'January 2024 – June 2024', role: 'Product Development Intern, RoboMQ', points: [
      'Integrated Entra ID, Active Directory, Okta and Google Workspace via OAuth 2.0 and OIDC.',
      'Automated Jira ticket lifecycles from Hire2Retire with the Jira SDK.',
      'Improved the Hire2Retire Angular frontend and Node.js backend.'
    ] },
    { when: 'August 2020 – May 2024', role: 'Computer Science, JK Lakshmipat University, Jaipur', points: ['CGPA 8.5'] }
  ];
  const skills = [
    { group: 'Languages', items: ['JavaScript', 'TypeScript', 'Java 21', 'Go', 'SQL'] },
    { group: 'Backend & frontend', items: ['Node.js', 'Express.js', 'REST APIs', 'Microservices', 'Event-driven architecture', 'Angular', 'React'] },
    { group: 'Identity & security', items: ['IAM', 'IGA', 'OAuth 2.0', 'OIDC', 'SAML', 'SSO', 'SCIM', 'RBAC', 'Access reviews'] },
    { group: 'Cloud & DevOps', items: ['AWS', 'GCP', 'Docker', 'Kubernetes', 'CI/CD', 'Linux'] },
    { group: 'Data & messaging', items: ['MySQL', 'MongoDB', 'DynamoDB', 'Redis', 'RabbitMQ'] },
    { group: 'Testing & practice', items: ['Playwright', 'Jest', 'System design', 'Code reviews', 'Agile/Scrum'] }
  ];
  const icon = {
    about: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/>',
    projects: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    experience: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
    skills: '<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/>',
    terminal: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9l3 3-3 3M13 15h4"/>',
    contact: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    resume: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M12 12v6M9 15l3 3 3-3"/>'
  };
  const brand = {
    linkedin: '<path fill="currentColor" stroke="none" d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z"/>',
    github: '<path fill="currentColor" stroke="none" transform="scale(1.5)" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/>'
  };
  const apps = [
    { id: 'about', label: 'About me', color: '#2563eb' },
    { id: 'projects', label: 'Projects', color: '#7c3aed' },
    { id: 'experience', label: 'Experience', color: '#ea580c' },
    { id: 'skills', label: 'Skills', color: '#059669' },
    { id: 'terminal', label: 'Terminal', color: '#111827' },
    { id: 'contact', label: 'Contact', color: '#db2777' }
  ];
  const links = [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/megha17khangarot', color: '#0a66c2', svg: brand.linkedin },
    { label: 'GitHub', href: 'https://github.com/meghakhangarot17', color: '#24292f', svg: brand.github },
    { label: 'Résumé', href: 'resume.pdf', color: '#e11d48', svg: icon.resume }
  ];
  const themes = ['Midnight', 'Ocean', 'Forest', 'Graphite', 'Aurora', 'Lavender', 'Rose', 'Sand', 'Mono'];
  const DEFAULT_THEME = 'Midnight';
  // ---- End of content ----

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = (sel) => document.querySelector(sel);
  const win = $('#win'), empty = $('#empty'), title = $('#win-title'), dock = $('#dock'), termIn = $('#term-in');

  // Project cover illustrations (white shapes over the theme colours)
  const W = 'fill="#fff"';
  const grid = () => { let g = ''; for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { const x = 28 + c * 28, y = 30 + r * 28, ok = (r * 4 + c) % 3 !== 1; g += `<rect x="${x}" y="${y}" width="20" height="20" rx="5" ${W} opacity="${ok ? .9 : .3}"/>` + (ok ? `<path d="M${x + 5} ${y + 10} l4 4 l7 -8" stroke="var(--h4)" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` : ''); } return g; };
  const art = {
    access: () => grid() + `<path d="M150 70h30" stroke="#fff" stroke-width="3" stroke-dasharray="4 5" opacity=".7"/><path d="M236 18l46 17v32c0 30-21 49-46 57-25-8-46-27-46-57V35z" ${W}/><path d="M216 70l14 14 26-28" stroke="var(--accent)" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
    w360: () => { const n = [['HR', 160, 18], ['ATS', 210, 96], ['IdP', 110, 96]]; return `<circle cx="160" cy="70" r="50" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="6 6" opacity=".6"/><circle cx="160" cy="70" r="24" ${W}/><circle cx="160" cy="63" r="7" fill="var(--h4)"/><path d="M147 84c2-8 7-11 13-11s11 3 13 11" fill="var(--h4)"/>` + n.map(([t, x, y]) => `<circle cx="${x}" cy="${y}" r="17" ${W} opacity=".95"/><text x="${x}" y="${y + 4}" text-anchor="middle" font-size="11" font-weight="800" fill="var(--h4)">${t}</text>`).join('') + `<text x="292" y="128" text-anchor="end" font-size="26" font-weight="800" fill="#fff" opacity=".9">360°</text>`; },
    h2r: () => { const st = [['Hire', 44], ['Onboard', 124], ['Move', 204], ['Offboard', 278]]; return `<path d="M44 66H278" stroke="#fff" stroke-width="4" opacity=".5"/><path d="M44 66H204" stroke="#fff" stroke-width="4"/>` + st.map(([t, x], i) => `<circle cx="${x}" cy="66" r="${i === 2 ? 13 : 9}" ${W} opacity="${i < 3 ? 1 : .55}"/><text x="${x}" y="98" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">${t}</text>`).join('') + `<circle cx="204" cy="66" r="5" fill="var(--accent)"/><circle cx="204" cy="34" r="7" ${W}/><path d="M194 52c1-7 5-10 10-10s9 3 10 10z" ${W}/>`; },
    ingest: () => { let r = ''; for (let i = 0; i < 4; i++) { const y = 26 + i * 24; r += `<rect x="${24 + (i % 2) * 14}" y="${y}" width="66" height="14" rx="4" ${W} opacity=".85"/><path d="M${100 + (i % 2) * 14} ${y + 7}C150 ${y + 7} 160 70 196 70" stroke="#fff" stroke-width="2" fill="none" opacity=".55"/>`; } return r + `<path d="M196 36v68c0 8 18 14 40 14s40-6 40-14V36" ${W}/><ellipse cx="236" cy="36" rx="40" ry="13" fill="#fff"/><ellipse cx="236" cy="36" rx="40" ry="13" fill="var(--h4)" opacity=".15"/><path d="M196 60c0 8 18 14 40 14s40-6 40-14M196 84c0 8 18 14 40 14s40-6 40-14" stroke="var(--h4)" stroke-width="2" fill="none" opacity=".4"/><text x="236" y="132" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">5 min</text>`; },
    reports: () => { const h = [78, 62, 70, 50, 56, 40]; return h.map((v, i) => `<rect x="${26 + i * 24}" y="${118 - v}" width="16" height="${v}" rx="4" ${W} opacity="${i === h.length - 1 ? 1 : .45}"/>`).join('') + `<path d="M30 30C70 34 118 52 158 68" stroke="#fff" stroke-width="2.5" fill="none" stroke-dasharray="5 5"/><path d="M150 58l10 11-14 3" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><text x="296" y="82" text-anchor="end" font-size="38" font-weight="800" fill="#fff">−30%</text><text x="296" y="104" text-anchor="end" font-size="12" font-weight="700" fill="#fff" opacity=".85">latency</text>`; },
    e2e: () => { let rows = ''; for (let i = 0; i < 3; i++) { const y = 54 + i * 22; rows += `<circle cx="58" cy="${y}" r="7" fill="var(--accent)"/><path d="M54 ${y}l3 3 5-6" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/><rect x="74" y="${y - 4}" width="${90 - i * 18}" height="8" rx="4" fill="var(--h4)" opacity=".25"/>`; } return `<rect x="34" y="18" width="160" height="112" rx="10" ${W}/><path d="M34 28a10 10 0 0 1 10-10h140a10 10 0 0 1 10 10v8H34z" fill="var(--h4)" opacity=".15"/><circle cx="46" cy="27" r="3" fill="#ef4444"/><circle cx="56" cy="27" r="3" fill="#f59e0b"/><circle cx="66" cy="27" r="3" fill="#22c55e"/>` + rows + `<circle cx="250" cy="66" r="34" fill="none" stroke="#fff" stroke-width="7" opacity=".35"/><path d="M250 32a34 34 0 1 1-32 22" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/><text x="250" y="73" text-anchor="middle" font-size="18" font-weight="800" fill="#fff">85%</text>`; },
    ticket: () => { const t = (x, y, rot, op) => `<g transform="translate(${x} ${y}) rotate(${rot})" opacity="${op}"><path d="M0 0h150a8 8 0 0 0 0 16v44a8 8 0 0 0 0 16H0a8 8 0 0 0 0-16V16a8 8 0 0 0 0-16z" ${W}/><path d="M108 6v64" stroke="#c2410c" stroke-width="2" stroke-dasharray="4 4"/><text x="16" y="32" font-size="15" font-weight="800" fill="#7c2d12">TicketHub</text><text x="16" y="52" font-size="11" font-weight="700" fill="#c2410c">ADMIT ONE</text><text x="128" y="46" text-anchor="middle" font-size="12" font-weight="800" fill="#7c2d12">A12</text></g>`; return t(150, 40, 10, .5) + t(70, 30, -6, 1); }
  };
  const cover = (p) => `<svg viewBox="0 0 320 140" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${art[p.art] ? art[p.art]() : ''}</svg>`;

  const svg = (inner) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  dock.innerHTML = apps.map((a) =>
    `<button class="app" type="button" data-open="${a.id}" data-label="${esc(a.label)}"><span class="tile" style="background:${a.color}">${svg(icon[a.id])}</span><span class="lbl">${esc(a.label)}</span><span class="run"></span></button>`).join('')
    + '<span class="dock-sep" aria-hidden="true"></span>'
    + links.map((l) =>
    `<a class="app" href="${esc(l.href)}" target="_blank" rel="noopener" data-label="${esc(l.label)}"><span class="tile" style="background:${l.color}">${svg(l.svg)}</span><span class="lbl">${esc(l.label)}</span><span class="run"></span></a>`).join('');

  // Dock hover zoom (mouse only)
  const items = [...dock.querySelectorAll('.app')];
  const canZoom = matchMedia('(hover:hover) and (pointer:fine)').matches && !matchMedia('(prefers-reduced-motion:reduce)').matches;
  if (canZoom) {
    dock.addEventListener('mousemove', (e) => {
      items.forEach((el) => {
        const r = el.getBoundingClientRect();
        const d = Math.abs(e.clientX - (r.left + r.width / 2));
        const k = Math.max(0, 1 - d / 140);
        el.style.transform = `scale(${1 + 0.45 * k}) translateY(${-6 * k}px)`;
        el.style.margin = `0 ${10 * k}px`;
      });
    });
    dock.addEventListener('mouseleave', () => items.forEach((el) => { el.style.transform = ''; el.style.margin = ''; }));
  }

  $('#jobs').innerHTML = jobs.map((j) =>
    `<li><span class="when">${esc(j.when)}</span><h3>${esc(j.role)}</h3><ul>${j.points.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></li>`).join('');

  $('#skills').innerHTML = skills.map((g) =>
    `<div><h3>${esc(g.group)}</h3><div class="tags">${g.items.map((s) => `<span>${esc(s)}</span>`).join('')}</div></div>`).join('');

  const renderProjects = (filter) => {
    $('#projects').innerHTML = projects.filter((p) => filter === 'all' || p.tag === filter).map((p) => `
      <article class="card" id="p-${p.art}">
        <div class="cover" style="background:linear-gradient(135deg,${p.bg})">${cover(p)}</div>
        <div class="card-body">
          <span class="kind">${esc(p.kind)}</span>
          <h3>${esc(p.name)}</h3>
          <p>${esc(p.what)}</p>
          <p><b>Impact:</b> ${esc(p.impact)}</p>
          <span class="tech">${esc(p.tech)}</span>
          ${p.link ? `<a href="${esc(p.link)}" target="_blank" rel="noopener">View project →</a>` : ''}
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
    if (id === 'terminal') { welcome(); setTimeout(() => termIn.focus({ preventScroll: true }), 50); }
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
  const nextTheme = () => {
    const cur = document.body.dataset.theme;
    setTheme(themes[(themes.indexOf(cur) + 1) % themes.length]);
  };
  $('#theme-btn').addEventListener('click', nextTheme);

  // MK menu
  const logo = $('#logo'), menu = $('#logo-menu');
  const setMenu = (on) => { menu.hidden = !on; logo.setAttribute('aria-expanded', String(on)); };
  logo.addEventListener('click', (e) => { e.stopPropagation(); setMenu(menu.hidden); });
  $('#menu-theme').addEventListener('click', nextTheme);
  menu.addEventListener('click', () => setMenu(false));
  document.addEventListener('click', (e) => { if (!menu.hidden && !e.target.closest('.menu-wrap')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); logo.focus(); } });

  // Clock
  const clock = $('#clock');
  const tick = () => {
    const now = new Date();
    clock.textContent = now.toLocaleString(undefined, { weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
    clock.dateTime = now.toISOString();
  };
  tick(); setInterval(tick, 15000);

  // Interactive terminal + scripted résumé chatbot (no AI, no server)
  const out = $('#term-out'), form = $('#term-form');
  const motionOK = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scrollEnd = () => { const b = win.querySelector('.body'); if (b) b.scrollTop = b.scrollHeight; };
  let queue = Promise.resolve();
  const typeInto = (el, text) => new Promise((res) => {
    if (!motionOK) { el.textContent = text; return res(); }
    const step = Math.max(1, Math.ceil(text.length / 45)); let i = 0;
    const t = () => { el.textContent = text.slice(0, i += step); scrollEnd(); i < text.length ? setTimeout(t, 14) : res(); };
    t();
  });
  // segs: strings, or {hl}, {b}, {href,label}, {cmd,label}, {act,label}
  const segNode = (s) => {
    if (typeof s === 'string') return [document.createElement('span'), s];
    if (s.href) { const a = document.createElement('a'); a.href = s.href; a.textContent = s.label; if (!s.href.startsWith('mailto:')) { a.target = '_blank'; a.rel = 'noopener'; } return [a]; }
    if (s.cmd || s.act) { const b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.textContent = s.label || s.cmd; b.addEventListener('click', () => (s.act ? s.act() : run(s.cmd))); return [b]; }
    const sp = document.createElement('span'); sp.className = s.hl ? 'hl' : 'b'; return [sp, s.hl || s.b];
  };
  const reply = (segs, o = {}) => {
    queue = queue.then(async () => {
      const d = document.createElement('div');
      if (o.cls) d.className = o.cls;
      if (o.bot) { d.classList.add('bot'); const l = document.createElement('span'); l.className = 'bot-lbl'; l.textContent = 'megha-bot ›'; d.append(l, ' '); }
      out.appendChild(d); out.setAttribute('aria-busy', 'true');
      for (const s of [].concat(segs)) {
        const [node, text] = segNode(s); d.appendChild(node);
        if (text != null) { if (o.bot) await typeInto(node, text); else node.textContent = text; }
      }
      if (o.chips) { const c = document.createElement('div'); c.className = 'chips'; o.chips.forEach((x) => c.appendChild(segNode(typeof x === 'string' ? { cmd: x } : x)[0])); out.appendChild(c); }
      out.setAttribute('aria-busy', 'false'); scrollEnd();
    });
  };
  const print = (text, cls) => reply([text], { cls });
  const bot = (segs, chips) => reply(segs, { bot: true, chips });
  const echo = (cmd) => { queue = queue.then(() => { const d = document.createElement('div'); const p = document.createElement('span'); p.className = 'p'; p.textContent = 'megha@portfolio ~ $ '; d.append(p, cmd); out.appendChild(d); scrollEnd(); }); };

  const EMAIL = 'meghakhangarot17@gmail.com';
  const contactSegs = () => ['Email: ', { href: 'mailto:' + EMAIL, label: EMAIL }, '\nLinkedIn: ', { href: links[0].href, label: 'linkedin.com/in/megha17khangarot' }, '\nGitHub: ', { href: links[1].href, label: 'github.com/meghakhangarot17' }];
  const pkeys = { access: 'access', w360: 'w360', h2r: 'h2r', ingest: 'ingest', reports: 'reports', e2e: 'e2e', ticket: 'tickethub' };
  const projByKey = (k) => projects.find((p) => p.art === k || pkeys[p.art] === k);
  const showCard = (key) => {
    open('projects'); renderProjects('all');
    const c = document.getElementById('p-' + key);
    if (c) { const b = win.querySelector('.body'); b.scrollTo({ top: b.scrollTop + c.getBoundingClientRect().top - b.getBoundingClientRect().top - 12, behavior: motionOK ? 'smooth' : 'auto' }); c.classList.remove('flash'); void c.offsetWidth; c.classList.add('flash'); }
  };
  const projectSegs = (p) => [{ b: p.name }, ` (${p.kind})\n${p.what}\n`, { hl: 'Impact: ' }, p.impact + '\n', { hl: 'Tech: ' }, p.tech + '\n', { act: () => showCard(p.art), label: 'Show the card →' }];

  const cmds = {
    help: () => reply([
      'Ask me anything about Megha in plain English, e.g. ', { hl: '"what does she work on?"' }, '\nor use a command:\n',
      ...[['whoami', 'who Megha is'], ['projects', 'what she has built'], ['project <name>', 'one project, e.g. project h2r'], ['skills', 'her tech stack'],
        ['experience', 'where she has worked'], ['education', 'her degree'], ['contact', 'how to reach her'], ['email', 'copy her email address'],
        ['resume', 'open her résumé'], ['open <app>', 'open a window (about, projects…)'], ['theme [name]', 'change colours, e.g. theme rose'], ['clear', 'clear the screen (or Ctrl+L)']]
        .flatMap(([c, d]) => ['  ', { hl: c.padEnd(16) }, d + '\n']),
      'Tip: press Tab to complete a command, ↑/↓ for history.']),
    whoami: () => bot(answers.about()[0], answers.about()[1]),
    projects: () => reply([...projects.flatMap((p) => ['• ', { b: p.name }, `: ${p.impact}\n`]), 'Details: ', ...Object.values(pkeys).flatMap((k) => [{ cmd: 'project ' + k, label: k }, ' '])]),
    project: (arg) => {
      const p = projByKey(arg);
      if (p) reply(projectSegs(p));
      else reply(['Usage: project <name>. Try: ', ...Object.values(pkeys).flatMap((k) => [{ cmd: 'project ' + k, label: k }, ' '])], { cls: arg ? 'err' : '' });
    },
    skills: () => reply(skills.flatMap((g) => [{ hl: g.group + ': ' }, g.items.join(', ') + '\n'])),
    experience: () => reply(jobs.slice(0, 2).flatMap((j) => [{ hl: j.when }, '  ', { b: j.role }, '\n', ...j.points.map((x) => `  • ${x}\n`)])),
    education: () => reply([{ b: jobs[2].role }, `\n${jobs[2].when} · ${jobs[2].points[0]}`]),
    contact: () => reply(contactSegs()),
    email: () => {
      const ok = () => print(`Copied ${EMAIL} to your clipboard.`);
      if (navigator.clipboard) navigator.clipboard.writeText(EMAIL).then(ok, () => print(EMAIL));
      else print(EMAIL);
    },
    resume: () => { reply(['Opening ', { href: 'resume.pdf', label: 'resume.pdf' }, '…']); window.open('resume.pdf', '_blank', 'noopener'); },
    date: () => print(new Date().toDateString()),
    clear: () => { queue = queue.then(() => { out.textContent = ''; }); },
    ls: () => print('about/  projects/  experience/  skills/  contact/  resume.pdf'),
    open: (arg) => {
      if (apps.some((a) => a.id === arg)) { print(`Opening ${arg}…`); setTimeout(() => open(arg), 400); }
      else print(`open: no such app "${arg || ''}". Try: ${apps.map((a) => a.id).join(', ')}`, 'err');
    },
    theme: (arg) => {
      const t = themes.find((x) => x.toLowerCase() === (arg || '').toLowerCase());
      if (t) { setTheme(t); print(`Theme set to ${t}.`); }
      else print(`Themes: ${themes.join(', ')}\nUsage: theme <name>`, arg ? 'err' : '');
    },
    sudo: (arg) => {
      if (arg === 'hire-megha' || arg === 'hire megha') { print('Permission granted. Opening Contact…'); setTimeout(() => open('contact'), 600); }
      else print('Nice try. Maybe "sudo hire-megha"?', 'dim');
    }
  };
  cmds.about = cmds.whoami;
  const visibleCmds = ['help', 'whoami', 'projects', 'project', 'skills', 'experience', 'education', 'contact', 'email', 'resume', 'open', 'theme', 'clear', 'date', 'ls'];

  // ---- Chatbot: keyword matching over the résumé data above ----
  const norm = (s) => ' ' + s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9+#. ]+/g, ' ').replace(/\.(?![a-z0-9])/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
  const has = (q, kw) => q.includes(' ' + kw + ' ');
  const projAliases = {
    access: ['access certification', 'certification', 'certifications'],
    w360: ['workforce360', 'workforce 360', 'w360', 'workforce'],
    h2r: ['hire2retire', 'hire 2 retire', 'h2r', 'onboarding', 'offboarding'],
    ingest: ['ingestion', 'ingest', 'data sync'],
    reports: ['report', 'reports', 'reporting', 'latency', 'indexing', 'query optimization'],
    e2e: ['e2e', 'end to end', 'test automation', 'testing', 'qa'],
    ticket: ['tickethub', 'ticket hub', 'ticketing', 'personal project', 'side project', 'personal projects', 'side projects']
  };
  const skillAliases = { javascript: ['js'], typescript: ['ts'], 'node.js': ['node', 'nodejs'], 'express.js': ['express', 'expressjs'], go: ['golang'],
    kubernetes: ['k8s'], 'oauth 2.0': ['oauth', 'oauth2'], 'rest apis': ['rest', 'rest api', 'api', 'apis'], react: ['reactjs', 'react.js'],
    angular: ['angularjs'], 'ci/cd': ['ci cd', 'cicd', 'ci'], 'access reviews': ['access review'], 'java 21': ['java'], 'agile/scrum': ['agile', 'scrum'],
    'event-driven architecture': ['event driven', 'event driven architecture'], mongodb: ['mongo'], 'system design': ['system design'] };
  const extraSkills = ['Entra ID', 'Active Directory', 'Okta', 'Google Workspace', 'Jira', 'ServiceNow', 'Salesforce', 'DynamoDB'];
  const allSkills = [...skills.flatMap((g) => g.items.map((i) => ({ item: i, group: g.group }))), ...extraSkills.map((i) => ({ item: i, group: 'Integrations' }))];
  const skillTerms = (s) => { const k = s.item.toLowerCase(); if (k === 'iam' || k === 'iga') return []; return [...(k === 'go' ? [] : [k.replace(/[^a-z0-9+#. ]+/g, ' ')]), ...(skillAliases[k] || [])]; };
  const usedIn = (item) => {
    const k = item.toLowerCase().replace(' 2.0', '');
    const ps = projects.filter((p) => (p.name + p.kind + p.what + p.tech).toLowerCase().includes(k)).map((p) => p.name);
    const js = jobs.slice(0, 2).flatMap((j) => j.points).filter((x) => x.toLowerCase().includes(k));
    return ps.length ? ['She used it in: ', { b: ps.join(', ') }, '.'] : js.length ? ['From her work: ' + js[0]] : [];
  };
  const intents = {
    greet: ['hi', 'hello', 'hey', 'hola', 'namaste', 'good morning', 'good evening', 'yo'],
    thanks: ['thanks', 'thank', 'thx', 'cool', 'great', 'awesome', 'nice', 'ok', 'okay'],
    bye: ['bye', 'goodbye', 'see you', 'cya'],
    iam: ['identity', 'iam', 'iga', 'access management', 'governance', 'security', 'auth', 'authentication', 'authorization'],
    botq: ['bot', 'ai', 'chatgpt', 'gpt', 'claude', 'human', 'robot', 'real person'],
    about: ['who', 'about', 'yourself', 'herself', 'introduce', 'introduction', 'summary', 'background', 'bio', 'tell me'],
    work: ['experience', 'work', 'works', 'working', 'job', 'jobs', 'company', 'companies', 'robomq', 'role', 'career', 'intern', 'internship', 'years', 'currently', 'employer', 'position', 'responsibilities', 'do'],
    skills: ['skill', 'skills', 'stack', 'tech', 'technologies', 'technology', 'languages', 'language', 'tools', 'good at', 'strengths', 'strength', 'expertise', 'know'],
    projects: ['project', 'projects', 'built', 'build', 'made', 'created', 'achievements', 'achievement', 'accomplishments', 'proud'],
    education: ['education', 'college', 'university', 'degree', 'study', 'studied', 'graduate', 'graduated', 'graduation', 'cgpa', 'gpa', 'school', 'jklu', 'qualification'],
    contact: ['contact', 'email', 'mail', 'reach', 'phone', 'linkedin', 'github', 'connect', 'message', 'talk'],
    hire: ['hire', 'hiring', 'available', 'availability', 'open to', 'opportunity', 'opportunities', 'looking', 'recruit', 'recruiter', 'offer', 'relocate', 'notice period'],
    resume: ['resume', 'cv'],
    location: ['location', 'located', 'based', 'city', 'country', 'live', 'lives'],
    joke: ['joke', 'funny', 'fun fact']
  };
  const answers = {
    greet: () => [["Hi! 👋 I'm Megha's portfolio bot. Ask me about her work, skills or projects."], ['What does she work on?', 'skills', 'projects']],
    thanks: () => [['Happy to help! Anything else you would like to know?'], ['How can I contact her?', 'resume']],
    bye: () => [['Thanks for stopping by! 👋 Megha would love to hear from you.'], ['contact']],
    botq: () => [["I'm a small scripted bot, not an AI. I only know what's on Megha's résumé, so I won't make things up. For anything else, ask her directly."], ['contact']],
    about: () => [[{ b: 'Megha Khangarot' }, ' is a full-stack software engineer at RoboMQ with about three years of experience. She builds Identity & Access Management (IAM) and Identity Governance (IGA) SaaS products with Node.js, TypeScript and Angular, working with OAuth 2.0, OIDC, SAML and SCIM, and microservices on AWS and Kubernetes.'], ['projects', 'experience', 'skills', 'contact']],
    work: () => [['Megha has been a ', { b: 'Software Engineer at RoboMQ' }, ' since July 2024, after a Product Development Intern role there (January to June 2024). Highlights:\n', ...jobs[0].points.map((x) => `• ${x}\n`)], ['projects', 'What is her education?', 'resume']],
    skills: () => [['Her main stack is ', { b: 'Node.js, TypeScript and Angular' }, ', with a focus on identity and security:\n', ...skills.flatMap((g) => [{ hl: g.group + ': ' }, g.items.join(', ') + '\n'])], ['Does she know Kubernetes?', 'Does she know OAuth?', 'projects']],
    projects: () => [['Here is what Megha has built. Pick one for details:\n', ...projects.map((p) => `• ${p.name}: ${p.impact}\n`)], Object.values(pkeys).map((k) => ({ cmd: 'project ' + k, label: k }))],
    iam: () => [['Identity is Megha\'s specialty. She integrated ', { b: 'Entra ID, Active Directory, Okta and Google Workspace' }, ' over OAuth 2.0 and OIDC, built access certification across 81 SaaS apps, and scaled RBAC group-management APIs across 4+ directory services at 99.7% uptime. She also works with SAML, SCIM and SSO.'], ['project access', 'project h2r', 'project w360']],
    education: () => [['Megha studied ', { b: 'Computer Science at JK Lakshmipat University, Jaipur' }, ` (${jobs[2].when}), graduating with a ${jobs[2].points[0]}.`], ['experience', 'skills']],
    contact: () => [['The quickest way to reach Megha is email or LinkedIn:\n', ...contactSegs()], ['email', 'resume']],
    hire: () => [['Megha would love to hear about ', { b: 'full-stack, backend, or identity and security' }, ' roles. The quickest way to reach her is email or LinkedIn:\n', ...contactSegs()], ['email', 'resume', 'sudo hire-megha']],
    resume: () => [['Here is her résumé: ', { href: 'resume.pdf', label: 'resume.pdf' }, '. You can also type ', { hl: 'resume' }, ' to open it.'], ['experience', 'contact']],
    location: () => [["I don't have that one: her location isn't listed on this site. Ask her directly!"], ['contact']],
    joke: () => [['Why did the access token stop talking to the API? It felt expired. 🥲'], ['skills', 'projects']]
  };
  const fallbackChips = ['Who is Megha?', 'What are her skills?', 'Tell me about Hire2Retire', 'Is she open to new roles?'];
  const ask = (raw) => {
    const q = norm(raw);
    const pk = Object.keys(projAliases).find((k) => projAliases[k].some((a) => has(q, a)));
    if (pk) { const p = projByKey(pk); return bot(projectSegs(p), ['projects', 'skills']); }
    const sk = allSkills.find((s) => skillTerms(s).some((t) => has(q, t)));
    if (sk) return bot(["Yes, ", { b: sk.item }, ` is part of Megha's toolkit (${sk.group}). `, ...usedIn(sk.item)], ['skills', 'projects']);
    const scores = Object.entries(intents).map(([k, kws]) => [k, kws.filter((w) => has(q, w)).length * (k === 'about' || k === 'work' ? 0.5 : 1)]).sort((a, b) => b[1] - a[1]);
    const m = raw.toLowerCase().match(/\b(?:know|knows|use|uses|used|familiar with|experience (?:with|in)|worked with|work with|skilled in|good at)\s+([a-z0-9+#. -]{2,30})/);
    if (m) {
      const thing = m[1].replace(/[?.!]+$/, '').trim();
      const tq = norm(thing);
      if (!/^(how|what|where|why|if|about|her|she|me|you|it)\b/.test(thing) && !Object.values(intents).flat().some((w) => has(tq, w)))
        return bot([`"${thing}" isn't on Megha's résumé, so I can't say. Her closest skills are in IAM and the Node.js/TypeScript/Angular stack. Ask her directly:`], ['contact', 'skills']);
    }
    if (scores[0][1] > 0) { const [segs, chips] = answers[scores[0][0]](); return bot(segs, chips); }
    return null;
  };
  const lev = (a, b) => { const d = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[a.length][b.length]; };

  const past = []; let hi = 0;
  const run = (raw) => {
    raw = raw.trim(); if (!raw) return;
    past.push(raw); hi = past.length;
    echo(raw);
    const [name, ...rest] = raw.split(/\s+/);
    const fn = Object.prototype.hasOwnProperty.call(cmds, name.toLowerCase()) && cmds[name.toLowerCase()];
    if (fn && (rest.length === 0 || ['project', 'open', 'theme', 'sudo'].includes(name.toLowerCase()))) return fn(rest.join(' ').toLowerCase());
    if (ask(raw) !== null) return;
    const near = rest.length === 0 && visibleCmds.find((c) => lev(name.toLowerCase(), c) <= 2);
    if (near) return reply([`command not found: ${name}. Did you mean `, { cmd: near }, '?'], { cls: 'err' });
    bot(["Sorry, I didn't catch that. I'm a simple scripted bot (no AI), so I only know what's on Megha's résumé. Try one of these:"], fallbackChips);
  };
  let welcomed = false;
  const welcome = () => {
    if (welcomed) return; welcomed = true;
    bot(["Hi, I'm Megha's portfolio bot 👋 Ask me anything about her work, skills or projects, or type ", { hl: 'help' }, ' for commands.'],
      ['about', 'projects', 'skills', 'experience', 'contact', 'Is she open to new roles?']);
  };
  form.addEventListener('submit', (e) => { e.preventDefault(); const v = termIn.value; termIn.value = ''; run(v); });
  termIn.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp' && hi > 0) { hi--; termIn.value = past[hi]; e.preventDefault(); }
    else if (e.key === 'ArrowDown') { hi = Math.min(past.length, hi + 1); termIn.value = past[hi] || ''; e.preventDefault(); }
    else if (e.key === 'l' && e.ctrlKey) { e.preventDefault(); cmds.clear(); }
    else if (e.key === 'Tab' && termIn.value.trim()) {
      e.preventDefault();
      const v = termIn.value.replace(/^\s+/, ''); const sp = v.indexOf(' ');
      let pool, pre, part;
      if (sp < 0) { pool = visibleCmds; pre = ''; part = v; }
      else {
        const c = v.slice(0, sp).toLowerCase(); pre = c + ' '; part = v.slice(sp + 1).trimStart();
        pool = c === 'project' ? Object.values(pkeys) : c === 'open' ? apps.map((a) => a.id) : c === 'theme' ? themes.map((t) => t.toLowerCase()) : [];
      }
      const hits = pool.filter((x) => x.startsWith(part.toLowerCase()));
      if (hits.length === 1) termIn.value = pre + hits[0] + (sp < 0 && ['project', 'open', 'theme'].includes(hits[0]) ? ' ' : '');
      else if (hits.length > 1) print(hits.join('   '), 'dim');
    }
  });
  $('#term').addEventListener('click', (e) => { if (!e.target.closest('button, a')) termIn.focus(); });

  open(location.hash.slice(1) || 'about');
  window.addEventListener('hashchange', () => open(location.hash.slice(1) || 'about'));
}
