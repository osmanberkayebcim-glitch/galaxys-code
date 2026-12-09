import { defineConfig } from 'astro/config';

// SITE: yayındaki alan adı (canonical/OG için), BASE: alt dizinde yayın (ör. GitHub Pages → /repo-adi)
export default defineConfig({
  site: process.env.SITE || undefined,
  base: process.env.BASE || '/',
  trailingSlash: 'ignore',
  devToolbar: { enabled: false },
});
