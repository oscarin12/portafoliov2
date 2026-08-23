// Angular's application builder always nests the browser output under
// docs/browser/. GitHub Pages needs index.html at the root of docs/,
// so this moves everything up one level and drops the extra build files.
import { readdirSync, renameSync, rmSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const docsDir = 'docs';
const browserDir = join(docsDir, 'browser');

if (existsSync(browserDir)) {
  for (const entry of readdirSync(browserDir)) {
    renameSync(join(browserDir, entry), join(docsDir, entry));
  }
  rmSync(browserDir, { recursive: true, force: true });
}

for (const extra of ['3rdpartylicenses.txt', 'prerendered-routes.json']) {
  const path = join(docsDir, extra);
  if (existsSync(path)) rmSync(path, { force: true });
}

console.log('docs/ flattened for GitHub Pages.');
