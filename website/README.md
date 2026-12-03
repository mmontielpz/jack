# JACK Website

Static documentation site built with Astro and Starlight, deployed to `https://mmontielpz.github.io/jack/`.

## Local Commands

```bash
npm ci
npm run check     # copy canonical assets from ../assets/, build dist/, run semantic tests
npm run dev       # local preview server
```

Canonical versions are read directly from `../bin/jack`, `../desktop/package.json`, and `../CITATION.cff`.
