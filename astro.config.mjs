import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import pagefind from 'astro-pagefind';

export default defineConfig({
  site: 'https://soundskip.org',
  output: 'static',
  trailingSlash: 'always',
  integrations: [mdx(), pagefind()],
  devToolbar: { enabled: false },
});
