// Copy canonical JACK brand assets and sanitized runtime screenshots at build time (single source of truth).
import { copyFileSync, mkdirSync, readdirSync } from 'node:fs';

const brandOut = new URL('../public/brand/', import.meta.url);
const shotsOut = new URL('../public/screenshots/', import.meta.url);
mkdirSync(brandOut, { recursive: true });
mkdirSync(shotsOut, { recursive: true });

const brandSrc = new URL('../../assets/brand/', import.meta.url);
for (const file of readdirSync(brandSrc)) {
  if (file.endsWith('.svg') || file.endsWith('.png')) {
    copyFileSync(new URL(file, brandSrc), new URL(file, brandOut));
  }
}

const shotsSrc = new URL('../../assets/screenshots/', import.meta.url);
for (const file of readdirSync(shotsSrc)) {
  if (file.endsWith('.png')) {
    copyFileSync(new URL(file, shotsSrc), new URL(file, shotsOut));
  }
}
