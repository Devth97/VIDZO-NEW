// Copies the media worker's ad templates into public/ so the studio can preview them live.
// The worker copy under services/media-worker/templates is the source of truth.
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const src = 'services/media-worker/templates';
const out = 'public/ad-templates';
rmSync(out, { recursive: true, force: true });
for (const id of readdirSync(src, { withFileTypes: true }).filter(d => d.isDirectory() && !d.name.startsWith('_')).map(d => d.name)) {
  if (!existsSync(join(src, id, 'index.html'))) continue;
  mkdirSync(join(out, id), { recursive: true });
  cpSync(join(src, id, 'index.html'), join(out, id, 'index.html'));
  cpSync(join(src, id, 'assets'), join(out, id, 'assets'), { recursive: true });
  console.log('synced', id);
}
