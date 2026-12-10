{
  // ---- Your content: edit these lists ----
  const projects = [
    { name: 'Access Certification & Governance', kind: 'IAM · RoboMQ', tag: 'iam', cover: 'h1', what: 'An automated module (Angular + Node.js) to review and validate user permissions across 81 third-party SaaS apps, including ServiceNow and Salesforce.', impact: 'Enforces least privilege (PoLP) and supports regulatory compliance.', tech: 'Angular · Node.js · RBAC' },
    { name: 'Workforce360', kind: 'IAM · RoboMQ', tag: 'iam', cover: 'h2', what: 'A unified identity platform with Angular dashboards and Node.js services that brings HR, ATS and IdP data together.', impact: 'A 360° view of the workforce lifecycle across thousands of employee records.', tech: 'Angular · Node.js · MySQL' },
    { name: 'Hire2Retire lifecycle automation', kind: 'IAM · RoboMQ', tag: 'iam', cover: 'h3', what: 'Onboarding and offboarding workflows, plus integrations with Entra ID, Active Directory, Okta and Google Workspace over OAuth 2.0 and OIDC.', impact: 'Less manual RBAC work, and employee transitions captured automatically.', tech: 'Angular · Node.js · OAuth 2.0 · OIDC' },
    { name: 'IAM data ingestion', kind: 'Platform · RoboMQ', tag: 'platform', cover: 'h4', what: 'Ingestion services that sync identity data into AWS DynamoDB to track role and access changes.', impact: 'Thousands of records synced within 5 minutes.', tech: 'Node.js · AWS DynamoDB' },
    { name: 'Faster identity reports', kind: 'Platform · RoboMQ', tag: 'platform', cover: 'h2', what: 'Optimized complex MySQL queries and added strategic indexing for high-volume identity reports.', impact: '30% lower data-retrieval latency.', tech: 'MySQL' },
    { name: 'End-to-end test automation', kind: 'Quality · RoboMQ', tag: 'platform', cover: 'h3', what: 'A Playwright end-to-end testing feature covering supported product workflows.', impact: 'About 85% less manual QA effort.', tech: 'Playwright · TypeScript' },
    { name: 'TicketHub', kind: 'Personal project', tag: 'personal', cover: 'h1', what: 'A high-concurrency microservices ticketing platform with distributed locking for transactional integrity and a MongoDB blog engine.', impact: 'Runs on Docker and Kubernetes (GCP), with Jest unit tests.', tech: 'Node.js · TypeScript · React · Kubernetes' }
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
    `<li><span class="when">${esc(j.when)}</span><h3>${esc(j.role)}</h3><ul>${j.points.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></li>`).join('');

  $('#skills').innerHTML = skills.map((g) =>
    `<div><h3>${esc(g.group)}</h3><div class="tags">${g.items.map((s) => `<span>${esc(s)}</span>`).join('')}</div></div>`).join('');

  const renderProjects = (filter) => {
    $('#projects').innerHTML = projects.filter((p) => filter === 'all' || p.tag === filter).map((p) => `
      <article class="card">
        <div class="cover" style="background:var(--${p.cover})"><span>${esc(p.kind)}</span></div>
        <div class="card-body">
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
