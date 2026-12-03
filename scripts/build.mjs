import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { glob, readFile, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2);
const cli = fileURLToPath(new URL('../node_modules/@angular/cli/bin/ng.js', import.meta.url));
const build = spawnSync(process.execPath, [cli, 'build', ...args], { stdio: 'inherit' });
if (build.error) throw build.error;
if (build.status !== 0) process.exit(build.status ?? 1);

const outputFlag = args.findLastIndex((arg) => arg === '--output-path' || arg.startsWith('--output-path='));
const output = outputFlag < 0
  ? 'dist/mannysantelices-portfolio'
  : args[outputFlag].split('=')[1] ?? args[outputFlag + 1];
const browser = join(output, 'browser');

const notFoundRoute = join(browser, 'not-found');
await writeFile(join(browser, '404.html'), await readFile(join(notFoundRoute, 'index.html')));
await rm(notFoundRoute, { recursive: true });

// Angular generates executable inline hydration scripts per page. Data scripts are inert.
const executableScripts = /<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi;
const sitePolicy = /(<meta\b[^>]*http-equiv="Content-Security-Policy"[^>]*content="[^"]*?\bscript-src 'self') 'unsafe-inline'(?=[ ;"])/i;
let hardened = 0;
for await (const file of glob('**/*.html', { cwd: browser })) {
  const path = join(browser, file);
  const html = await readFile(path, 'utf8');
  if (!sitePolicy.test(html)) continue;

  const hashes = new Set();
  for (const [, attributes, text] of html.matchAll(executableScripts)) {
    if (!text || /\bsrc\s*=/i.test(attributes) || /\btype="application\/(?:ld\+)?json"/i.test(attributes)) {
      continue;
    }
    hashes.add(`'sha256-${createHash('sha256').update(text).digest('base64')}'`);
  }
  await writeFile(path, html.replace(sitePolicy, (_, scriptSource) => [scriptSource, ...hashes].join(' ')));
  hardened += 1;
}

if (!hardened) throw new Error('No built site HTML received a hash-based script policy');
console.log(`Applied hash-based script policies to ${hardened} HTML documents.`);
