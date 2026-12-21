#!/usr/bin/env node
// Usage:
//   npm run new -- "My post title"                 → blank post
//   npm run new -- "A thought" --template musing   → quick musing
//   npm run new -- "Cool thing" --template project → new project entry
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const tIdx = args.indexOf('--template');
const template = tIdx >= 0 ? args.splice(tIdx, 2)[1] : 'post';
const title = args.join(' ').trim();

if (!title) {
  console.error('Usage: npm run new -- "Post title" [--template post|musing|project]');
  process.exit(1);
}
const tplPath = join(root, 'templates', `${template}.md`);
if (!existsSync(tplPath)) {
  console.error(`No template "${template}". Available: post, musing, project (see /templates).`);
  process.exit(1);
}

const slug = title.toLowerCase().normalize('NFKD').replace(/[^\w\s-]/g, '').trim().replace(/[\s_]+/g, '-').replace(/-+/g, '-');
const date = new Date().toISOString().slice(0, 10);
const dir = join(root, 'src', 'content', template === 'project' ? 'projects' : 'posts');
const file = join(dir, `${slug}.md`);

if (existsSync(file)) {
  console.error(`Already exists: ${file}`);
  process.exit(1);
}
mkdirSync(dir, { recursive: true });
const body = readFileSync(tplPath, 'utf8')
  .replaceAll('{{title}}', title.replaceAll('"', '\\"'))
  .replaceAll('{{date}}', date);
writeFileSync(file, body);
console.log(`Created ${file.replace(root + '/', '')}`);
