# Portfolio

A desktop-style personal portfolio: a menu bar, a dock of apps (About, Projects, Experience, Skills, Terminal, Contact) and one window at a time. Plain HTML, CSS and JavaScript — no build step.

## Edit your content

- **Name, bio, contact links:** `index.html`
- **Projects, experience, skills:** the lists at the top of `script.js`
- **Default colour theme:** `DEFAULT_THEME` in `script.js` (Midnight, Ocean, Forest, Graphite, Aurora, Lavender, Rose, Sand, Mono)
- **Photo:** add `photo.jpg` next to `index.html`
- **Résumé:** add `resume.pdf` next to `index.html`

## Preview locally

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deep links

Each window has its own link, e.g. `/#projects` or `/#contact`.
