// Copies the media worker's ad templates into public/ so the studio can preview them live.
// The worker copy under services/media-worker/templates is the source of truth.
import { cpSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const src = 'services/media-worker/templates';
const out = 'public/ad-templates';
// Overwrite in place, never wipe: public/ also holds preview-only showcase stills that the worker doesn't need.
const shared = join(src, '_shared');
for (const id of readdirSync(src, { withFileTypes: true }).filter(d => d.isDirectory() && !d.name.startsWith('_')).map(d => d.name)) {
  if (!existsSync(join(src, id, 'index.html'))) continue;
  // _shared (preview helper, bundled font and its licence) is copied into every template's assets first.
  for (const f of readdirSync(shared)) cpSync(join(shared, f), join(src, id, 'assets', f));
  mkdirSync(join(out, id), { recursive: true });
  cpSync(join(src, id, 'index.html'), join(out, id, 'index.html'));
  cpSync(join(src, id, 'assets'), join(out, id, 'assets'), { recursive: true });
  console.log('synced', id);
}
