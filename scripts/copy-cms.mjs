// Copies the Sveltia CMS bundle from node_modules into public/admin/cms so the editor is
// served from our own site (no third-party CDN script running next to your GitHub token).
import { cpSync, rmSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pkgDir = join(root, 'node_modules', '@sveltia', 'cms');
const out = join(root, 'public', 'admin', 'cms');

if (existsSync(out)) rmSync(out, { recursive: true });
cpSync(join(pkgDir, 'dist'), out, {
  recursive: true,
  filter: (src) => !src.endsWith('.map'), // skip source maps (large, not needed)
});
console.log('Copied Sveltia CMS to public/admin/cms');
