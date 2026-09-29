import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

import { site } from './src/config/site.ts'
import { projectRepositories, projects } from './src/content/projects.ts'
import { githubReadmes } from './vite-plugins/github-readmes.ts'
import { githubRepositories } from './vite-plugins/github-repositories.ts'

const githubOwner = new URL(site.github.url).pathname.slice(1)

// Used only when GitHub is unreachable and there is no cached list yet.
const fallbackRepositories = projects.flatMap((project) =>
  'repository' in project
    ? [
        {
          name: project.repository.split('/').pop() ?? project.repository,
          url: project.repository,
          description: null,
          language: project.language ?? null,
          pushedAt: '',
        },
      ]
    : [],
)

// https://vite.dev/config/
// Production pages are prerendered after the build by scripts/prerender.mjs, which needs
// the manifest to preload each page's own chunk.
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    githubReadmes(projectRepositories),
    githubRepositories(githubOwner, fallbackRepositories),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    manifest: true,
  },
})
