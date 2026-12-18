import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderHome, renderNotFound } from '../src/render.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'out');

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

cpSync(join(root, 'public'), out, { recursive: true });
cpSync(join(root, 'src', 'styles.css'), join(out, 'styles.css'));
cpSync(join(root, 'src', 'previews.js'), join(out, 'previews.js'));
writeFileSync(join(out, 'index.html'), renderHome());
writeFileSync(join(out, '404.html'), renderNotFound());
