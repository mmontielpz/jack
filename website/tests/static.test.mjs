// Static and semantic rendered-HTML checks for the built JACK site. Zero external test dependencies.
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'dist');
const files = readdirSync(dist, { recursive: true }).map(String);
const read = (name) => readFileSync(join(dist, name), 'utf8');
const pages = files.filter((name) => name.endsWith('.html'));
const base = '/jack';

test('all 8 expected public pages exist', () => {
  for (const page of [
    'index',
    'getting-started/index',
    'cli/index',
    'desktop/index',
    'security/index',
    'compatibility/index',
    'architecture/index',
    'brand/index',
  ]) {
    assert.ok(pages.includes(`${page}.html`), page);
  }
});

test('nothing is loaded from another origin', () => {
  const external = [];
  for (const name of pages) {
    for (const [tag] of read(name).matchAll(
      /<(?:script|img|source|iframe|video|audio|embed|object|link)\b[^>]*>/gi,
    )) {
      if (/^<link rel="canonical" href="https:\/\/mmontielpz\.github\.io\/jack\/[^"]*"\/?>$/.test(tag)) continue;
      if (/\b(?:src|href|data|srcset)\s*=\s*["']?\s*(?:https?:)?\/\//i.test(tag)) {
        external.push(`${name}: ${tag}`);
      }
    }
  }
  for (const name of files.filter((file) => file.endsWith('.css') || file.endsWith('.html'))) {
    if (/url\(\s*["']?(?:https?:)?\/\/|@import\s+["'](?:https?:)?\/\//i.test(read(name))) {
      external.push(name);
    }
  }
  assert.deepEqual(external, []);
});

test('internal links and assets resolve under /jack', () => {
  const missing = [];
  for (const name of pages) {
    for (const [, target] of read(name).matchAll(/\b(?:href|src)="(\/[^"#?]*)/g)) {
      if (target !== base && !target.startsWith(`${base}/`)) {
        missing.push(`${name}: ${target} leaves the base path`);
        continue;
      }
      const local = target.slice(base.length) || '/';
      const path = join(dist, local.endsWith('/') ? `${local}index.html` : local);
      if (!existsSync(path)) missing.push(`${name}: ${target}`);
    }
  }
  assert.deepEqual(missing, []);
});

test('unpublished build asks not to be indexed', { skip: process.env.JACK_PUBLISH === 'true' }, () => {
  for (const name of pages) assert.match(read(name), /name="robots" content="noindex, nofollow"/, name);
});

test('rendered HTML enforces canonical JACK versions, brand assets, and zero legacy leaks', () => {
  const binJack = readFileSync(join(root, '../bin/jack'), 'utf8');
  const expectedCli = binJack.match(/^readonly JACK_VERSION='([^']+)'/m)?.[1];
  const desktopPkg = JSON.parse(readFileSync(join(root, '../desktop/package.json'), 'utf8'));
  const citation = readFileSync(join(root, '../CITATION.cff'), 'utf8');
  const expectedMilestone = citation.match(/^version:\s*"([^"]+)"/m)?.[1];
  assert.ok(expectedCli && desktopPkg.version && expectedMilestone, 'canonical source versions missing');

  const home = read('index.html');
  assert.match(home, /Just Connect\./);
  assert.match(home, new RegExp(expectedCli.replace(/\./g, '\\.')));
  assert.match(home, new RegExp(expectedMilestone.replace(/\./g, '\\.')));
  assert.ok(existsSync(join(dist, 'brand/logo.svg')), 'brand/logo.svg missing');
  assert.ok(existsSync(join(dist, 'brand/social-preview.png')), 'brand/social-preview.png missing');
  assert.ok(existsSync(join(dist, 'screenshots/ep-01-home.png')), 'ep-01-home.png missing');

  for (const name of pages) {
    const html = read(name);
    assert.doesNotMatch(html, /\{(?:cliVersion|desktopVersion|milestone)\(\)\}/, `${name}: uninterpolated MDX`);
    assert.doesNotMatch(html, /\| --- \|/, `${name}: unparsed markdown table`);
    assert.doesNotMatch(html, /AI-SDLC Lite|FORGI/i, `${name}: unintended internal reference`);
  }
});
