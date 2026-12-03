import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

const publish = process.env.JACK_PUBLISH === 'true';

export default defineConfig({
  site: 'https://mmontielpz.github.io',
  base: '/jack',
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'JACK',
      description:
        'A fast, verifiable, least-privilege device connectivity toolkit with an OpenSSH CLI and experimental cross-platform desktop pairing.',
      favicon: '/brand/icon-dark.svg',
      customCss: ['./src/styles/theme.css'],
      head: [
        ...(publish ? [] : [{ tag: 'meta', attrs: { name: 'robots', content: 'noindex, nofollow' } }]),
        { tag: 'meta', attrs: { property: 'og:image', content: 'https://mmontielpz.github.io/jack/brand/social-preview.png' } },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1280' } },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '640' } },
        { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
      ],
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/mmontielpz/jack' }],
      sidebar: [
        {
          label: 'JACK',
          items: [
            { label: 'Getting Started', slug: 'getting-started' },
            { label: 'CLI Foundation', slug: 'cli' },
            { label: 'Desktop & Easy Pairing', slug: 'desktop' },
            { label: 'Security & Trust Model', slug: 'security' },
            { label: 'Platform Compatibility', slug: 'compatibility' },
            { label: 'Architecture & Roadmap', slug: 'architecture' },
            { label: 'Brand Assets', slug: 'brand' },
          ],
        },
      ],
      pagination: true,
      editLink: { baseUrl: 'https://github.com/mmontielpz/jack/edit/main/website/' },
      credits: false,
    }),
  ],
});
