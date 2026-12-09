// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://yuribrunetto.com.br',
  output: 'static',
  trailingSlash: 'never',
  compressHTML: true,
  build: {
    inlineStylesheets: 'always',
  },
});
