// Falha se houver hex/rgb()/hsl() fora dos arquivos de token permitidos (inclui CSS).
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const ALLOW = new Set(['src/styles/tokens.css', 'src/design-system/tokens.ts', 'src/landing/mockups/geometry.ts']);
const RAW = /#[0-9a-fA-F]{3,8}\b|\b(?:rgb|rgba|hsl)\(/;
const RASTER = /\.(png|jpe?g|gif|webp|avif)$/i;
const errors = [];

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full);
    else {
      const rel = relative(ROOT, full);
      if (RASTER.test(name)) errors.push(`${rel}: imagem raster proibida`);
      if (!/\.(tsx?|css)$/.test(name) || ALLOW.has(rel)) continue;
      readFileSync(full, 'utf8').split('\n').forEach((line, i) => {
        const code = line.replace(/\/\/.*$|\/\*.*?\*\//g, '');
        if (RAW.test(code)) errors.push(`${rel}:${i + 1}: valor de cor cru -> ${line.trim()}`);
      });
    }
  }
}
walk(join(ROOT, 'src'));
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log('check-tokens: OK (nenhum valor de cor fora dos tokens, nenhum raster)');
