import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, '../dist');
const indexPath = path.join(distDir, 'index.html');

if (!fs.existsSync(indexPath)) {
  console.error('[generate-spa-fallbacks] Error: dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const indexHtml = fs.readFileSync(indexPath, 'utf-8');

// Locked multi-page & legal routes for DFT
const coreRoutes = [
  'development',
  'scouting',
  'education',
  'about',
  'contact',
  'integritet',
  'tillganglighet',
  'faq',
  '404',
];

console.log(`[generate-spa-fallbacks] Generating static fallbacks for ${coreRoutes.length} routes...`);

for (const route of coreRoutes) {
  const dirPath = path.join(distDir, route);
  fs.mkdirSync(dirPath, { recursive: true });
  fs.writeFileSync(path.join(dirPath, 'index.html'), indexHtml, 'utf-8');

  const flatHtmlPath = path.join(distDir, `${route}.html`);
  fs.writeFileSync(flatHtmlPath, indexHtml, 'utf-8');
}

const fallback404 = path.join(distDir, '404.html');
if (!fs.existsSync(fallback404)) {
  fs.writeFileSync(fallback404, indexHtml, 'utf-8');
}

console.log('[generate-spa-fallbacks] Successfully generated all static fallbacks in dist/!');
