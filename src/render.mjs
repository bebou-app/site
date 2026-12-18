import { APPS, OTHER_PROJECTS, SITE } from './projects.mjs';

const esc = (s) =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

function head({ title, description }) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="theme-color" media="(prefers-color-scheme: light)" content="#FBF8FC" />
  <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#161117" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="${esc(SITE.url)}" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content="${esc(title)}" />
  <meta name="twitter:description" content="${esc(description)}" />
  <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
  <link rel="stylesheet" href="/styles.css" />
</head>`;
}

function header() {
  const navLinks = SITE.links
    .map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)}</a>`)
    .join('\n        ');
  return `    <header class="top">
      <a class="brand" href="/">
        <img src="/favicon.svg" alt="" width="44" height="44" />
        <div>
          <h1>${esc(SITE.title)}</h1>
          <p>${esc(SITE.description)}</p>
        </div>
      </a>
      <nav class="nav" aria-label="Links">
        ${navLinks}
      </nav>
    </header>`;
}

function footer() {
  const links = SITE.links
    .map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)}</a>`)
    .join('\n        ');
  return `    <footer class="foot">
      <span>Made by Pierre.</span>
      <div class="foot-links">
        ${links}
      </div>
    </footer>`;
}

function appRow(app) {
  const facts = app.facts
    .map(([label, value]) => `          <dt>${esc(label)}</dt>\n          <dd>${esc(value)}</dd>`)
    .join('\n');

  return `      <article class="app-row">
        <a class="stage" href="${esc(app.url)}" aria-label="Open ${esc(app.name)}">
          <canvas data-preview="${esc(app.id)}" role="img" aria-label="${esc(app.previewAlt)}"></canvas>
          <span class="stage-url">${esc(app.domain)}</span>
        </a>
        <div class="app-info">
          <div class="app-head">
            <img src="${esc(app.icon)}" alt="" width="44" height="44" />
            <div>
              <h2>${esc(app.name)}</h2>
              <span class="domain">${esc(app.domain)}</span>
            </div>
          </div>
          <p class="app-desc">${esc(app.description)}</p>
          <dl class="specs">
${facts}
          </dl>
          <div class="actions">
            <a class="btn primary" href="${esc(app.url)}">Open ${esc(app.name)}</a>
          </div>
        </div>
      </article>`;
}

function otherProjects() {
  if (!OTHER_PROJECTS.length) return '';
  const items = OTHER_PROJECTS.map(
    (p) => `        <li class="other-row">
          <div class="other-copy">
            <div class="other-head">
              <h3>${esc(p.name)}</h3>
              <span class="domain">${esc(p.domain)}</span>
            </div>
            <p>${esc(p.description)}</p>
          </div>
          <a class="btn" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${esc(p.action)}</a>
        </li>`,
  ).join('\n');

  return `    <section class="more" aria-labelledby="more-heading">
      <h2 id="more-heading" class="section-label">Open source</h2>
      <ul class="other-list">
${items}
      </ul>
    </section>`;
}

export function renderHome() {
  return `${head({ title: SITE.title, description: SITE.description })}
<body>
  <div class="wrap">
${header()}
    <main class="showcase">
${APPS.map(appRow).join('\n')}
    </main>
${otherProjects()}
${footer()}
  </div>
  <script src="/previews.js" defer></script>
</body>
</html>
`;
}

export function renderNotFound() {
  return `${head({ title: `Not found — ${SITE.title}`, description: SITE.description })}
<body>
  <div class="wrap">
${header()}
    <main class="not-found">
      <h2>Page not found</h2>
      <p>This address does not exist on bebou.app.</p>
      <a class="btn primary" href="/">Back to bebou.app</a>
    </main>
${footer()}
  </div>
</body>
</html>
`;
}
