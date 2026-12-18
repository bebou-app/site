import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import { APPS, OTHER_PROJECTS, SITE } from '../src/projects.mjs';

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'out');

describe('built home site', () => {
  it('writes index.html, 404.html, styles.css, previews.js and favicon.svg', () => {
    for (const file of ['index.html', '404.html', 'styles.css', 'previews.js', 'favicon.svg']) {
      assert.ok(existsSync(join(out, file)), `missing ${file}`);
    }
  });

  it('includes every configured app and project with valid https links', () => {
    const html = readFileSync(join(out, 'index.html'), 'utf8');
    for (const link of SITE.links) {
      assert.match(link.url, /^https:\/\//);
      assert.ok(html.includes(link.url), `missing site link ${link.url}`);
    }
    for (const app of APPS) {
      assert.match(app.url, /^https:\/\//);
      assert.ok(html.includes(app.name), `missing app name ${app.name}`);
      assert.ok(html.includes(app.url), `missing app url ${app.url}`);
      assert.ok(html.includes(`data-preview="${app.id}"`), `missing canvas preview for ${app.id}`);
    }
    for (const project of OTHER_PROJECTS) {
      assert.match(project.url, /^https:\/\//);
      assert.ok(html.includes(project.name), `missing project ${project.name}`);
      assert.ok(html.includes(project.url), `missing project url ${project.url}`);
    }
  });

  it('ships every local asset referenced in index.html', () => {
    const html = readFileSync(join(out, 'index.html'), 'utf8');
    const localRefs = [...html.matchAll(/(?:src|href)="(\/[^"]+)"/g)].map((m) => m[1]);
    assert.ok(localRefs.length > 0);
    for (const ref of localRefs) {
      if (ref === '/') continue;
      assert.ok(existsSync(join(out, ref.slice(1))), `missing built asset ${ref}`);
    }
  });
});
