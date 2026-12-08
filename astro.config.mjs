import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://aryanbasantani.com',
  output: 'static',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
});
