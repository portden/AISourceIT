import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const distDir = path.resolve(rootDir, 'dist');
const ssrDir = path.resolve(distDir, 'ssr');
const indexPath = path.resolve(distDir, 'index.html');
const ssrEntryPath = path.resolve(ssrDir, 'entry-server.js');

async function prerender() {
  if (!fs.existsSync(indexPath)) {
    throw new Error(`Missing built HTML template: ${indexPath}`);
  }
  if (!fs.existsSync(ssrEntryPath)) {
    throw new Error(`Missing built SSR entry: ${ssrEntryPath}`);
  }

  const template = fs.readFileSync(indexPath, 'utf8');
  if (!template.includes('<!--app-html-->')) {
    throw new Error('dist/index.html does not contain <!--app-html--> placeholder');
  }

  const { render } = await import(pathToFileURL(ssrEntryPath).href);
  const appHtml = render('uk');

  if (!appHtml || !appHtml.includes('<h1') || !appHtml.includes('id="programs"')) {
    throw new Error('Pre-rendered HTML is empty or missing primary sections');
  }
  if (appHtml.includes('[object Object]')) {
    throw new Error('Pre-rendered HTML contains serialized [object Object]');
  }

  let finalHtml = template.replace('<!--app-html-->', appHtml);

  // Align the hero image preload link with the Vite-hashed asset URL emitted by HeroSection
  const heroHashedMatch = appHtml.match(/\/assets\/hero_sculpture-[A-Za-z0-9_-]+\.webp/);
  if (heroHashedMatch) {
    finalHtml = finalHtml.replace(
      'href="/src/assets/images/hero_sculpture.webp"',
      `href="${heroHashedMatch[0]}"`
    );
  }

  fs.writeFileSync(indexPath, finalHtml, 'utf8');
  fs.rmSync(ssrDir, { recursive: true, force: true });
  console.log(`Pre-rendered ${Buffer.byteLength(appHtml, 'utf8')} bytes into dist/index.html`);
}

prerender().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
