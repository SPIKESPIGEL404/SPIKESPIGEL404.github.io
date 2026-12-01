import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://kelsenliu.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
