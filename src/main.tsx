import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'

import './i18n'
import './index.css'
import App, { loadPage } from './App.tsx'
import { resolvePath } from './lib/routes'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Production pages are prerendered (scripts/prerender.mjs). The current page's code is
// loaded first (it is already preloaded by a <link rel="modulepreload">), so React can
// attach to the existing markup in one pass instead of re-rendering it.
if (root.firstElementChild) {
  void loadPage(resolvePath(window.location.pathname).page).then(() => hydrateRoot(root, app))
} else {
  createRoot(root).render(app)
}
