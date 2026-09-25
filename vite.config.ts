import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

import { projectRepositories } from './src/content/projects.ts'
import { githubReadmes } from './vite-plugins/github-readmes.ts'

// https://vite.dev/config/
// Production pages are prerendered after the build by scripts/prerender.mjs, which needs
// the manifest to preload each page's own chunk.
export default defineConfig({
  plugins: [react(), tailwindcss(), githubReadmes(projectRepositories)],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    manifest: true,
  },
})
