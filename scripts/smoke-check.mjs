import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const apps = ['applytrack', 'openledger', 'pulsecheck'];
for (const app of apps) {
  const file = resolve(root, 'apps', app, 'index.html');
  assert.ok(existsSync(file), `${app}: index.html exists`);
  const html = readFileSync(file, 'utf8');
  assert.match(html, /<html lang="en">/, `${app}: language declared`);
  assert.match(html, /name="viewport"/, `${app}: responsive viewport declared`);
  assert.match(html, /aria-label=/, `${app}: accessible labels present`);
  assert.match(html, /href="\.\.\/"[^>]*>← All apps/, `${app}: directory navigation present`);
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/gi)].map(x => x[1]);
  assert.ok(scripts.length, `${app}: inline application script exists`);
  for (const [index, source] of scripts.entries()) {
    try { new Function(source); }
    catch (error) { throw new Error(`${app}: script ${index + 1} has invalid JavaScript: ${error.message}`); }
  }
}
const directory = readFileSync(resolve(root, 'apps/index.html'), 'utf8');
for (const app of apps) {
  assert.match(directory, new RegExp('href="./' + app + '/"'), `directory links to ${app}`);
}
const pulse = readFileSync(resolve(root, 'apps/pulsecheck/index.html'), 'utf8');
assert.match(pulse, /Limited rather than falsely called down/i, 'PulseCheck documents CORS limitation');
const ledger = readFileSync(resolve(root, 'apps/openledger/index.html'), 'utf8');
assert.match(ledger, /Import CSV/i, 'OpenLedger import available');
assert.match(ledger, /Export CSV/i, 'OpenLedger export available');
const track = readFileSync(resolve(root, 'apps/applytrack/index.html'), 'utf8');
assert.match(track, /Export CSV/i, 'ApplyTrack export available');
console.log('PASS: three app pages, inline JavaScript syntax, accessibility markers, navigation, and key features.');
