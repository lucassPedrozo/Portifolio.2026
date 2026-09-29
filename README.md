# Portfolio.2026

Personal portfolio of **Lucas Pedrozo Soares**, Web Developer on the innovation team at Joinvix (WordPress, PHP, JavaScript, and a background in ERP customization).

**Live:** [lucas.pedrozo.dev.br](https://lucas.pedrozo.dev.br/) · [English](https://lucas.pedrozo.dev.br/en)

![Portfolio README page](public/screenshots/portfolio-desktop.png)

## About

The site is laid out like a code repository: each section is a "file" in the sidebar.

| File            | Portuguese  | English        | Content                                                      |
| --------------- | ----------- | -------------- | ------------------------------------------------------------ |
| `README.md`     | `/`         | `/en`          | Profile, experience, education, and CV download              |
| `projects.tsx`  | `/projects` | `/en/projects` | Case studies, open-source projects, and client websites      |
| `stacks.tsx`    | `/stacks`   | `/en/stacks`   | Technologies, experience level, and where each one was used  |
| `contacts.json` | `/contacts` | `/en/contacts` | Email, WhatsApp, LinkedIn, and GitHub                        |

### Features

- **Prerendered pages** in Portuguese and English, with per-page titles, descriptions, Open Graph images, `hreflang` alternates, JSON-LD, and a sitemap
- **Command palette** (<kbd>Ctrl</kbd>/<kbd>⌘</kbd> + <kbd>K</kbd>): jump to pages, projects, and technologies, or switch theme/language, copy the email, and download the CV
- **Shareable filters**: search and filters on projects and stacks live in the URL (`/projects?category=wordpress`), and every project has a direct link (`/projects#calculator`)
- **README reader**: project READMEs are fetched from GitHub at build time and rendered in the portfolio; screenshots listed in a README's `Hook para portfolio` section are added to that project's card (see below)
- Language suggestion based on the browser, without automatic redirects; the visitor's choice is remembered
- Light and dark theme that follows the system until the visitor picks one
- Copy-to-clipboard, WhatsApp link, previous/next page navigation, back-to-top, and a themed 404 page
- Accessibility: skip link, focus management on navigation, keyboard-friendly dialogs, and `prefers-reduced-motion` support
- Security headers (CSP with a hashed inline script, HSTS, frame protection) and long-term caching for hashed assets

## Stack

- [React 19](https://react.dev/) and [TypeScript](https://www.typescriptlang.org/), prerendered with `react-dom/static`
- [Vite](https://vite.dev/), [Tailwind CSS 4](https://tailwindcss.com/), and [shadcn/ui](https://ui.shadcn.com/)
- [i18next](https://www.i18next.com/), [cmdk](https://cmdk.paco.me/), [Sonner](https://sonner.emilkowal.ski/), [react-markdown](https://github.com/remarkjs/react-markdown)
- [Playwright](https://playwright.dev/), [Oxlint](https://oxc.rs/), and [Prettier](https://prettier.io/)
- Hosted on [Cloudflare Pages](https://pages.cloudflare.com/)

## Running locally

Requires Node.js 22.18 or newer.

```bash
npm install
npm run dev
```

| Script                   | What it does                                                                      |
| ------------------------ | --------------------------------------------------------------------------------- |
| `npm run dev`            | Development server (client-rendered)                                              |
| `npm run build`          | Type-check, build, and prerender every page into `dist/`                          |
| `npm run preview`        | Serve `dist/` like Cloudflare Pages (clean URLs, 404 pages, `_headers`)           |
| `npm run test:e2e`       | End-to-end tests against the build (uses the installed Chrome locally)            |
| `npm run lint`           | Lint with Oxlint                                                                  |
| `npm run format`         | Format with Prettier (`format:check` only checks)                                 |
| `npm run assets`         | Regenerate the CV PDFs, link-preview images, and portfolio screenshots (needs Chrome) |

## Editing content

| What                                           | Where                                                                  |
| ---------------------------------------------- | ---------------------------------------------------------------------- |
| Name, email, phone, links, CV file names       | `src/config/site.ts`                                                   |
| Texts (both languages)                         | `src/locales/pt.ts` and `src/locales/en.ts`                            |
| Projects: category, status, links, screenshots | `src/content/projects.ts` (texts in `projects.items.<id>` in the locales) |
| Stacks: category, level, type                  | `src/content/stacks.ts` (texts in `stacks.items.<id>` in the locales)  |
| Client websites                                | `src/content/sites.ts`                                                 |
| Technology logos                               | `src/lib/tech-icons.ts`                                                |

`pt.ts` is typed against `en.ts`, so a text missing in one language fails the build. After changing profile data, run `npm run assets` to refresh the CV and preview images.

### Adding screenshots from a repository

The text of each card lives in the locale files, edited for the portfolio in both languages. The `Imagens` list of this README section adds screenshots to the card on the next deploy; the other fields are kept as notes for writing the card text:

```markdown
## Hook para portfolio

**Categoria do projeto:** Aplicação web

**Breve descrição:** One or two sentences.

**Contexto:** Why the project exists.

**Resultado:** What it does or achieved.

**Destaques:**

- Highlight one
- Highlight two

**Stacks:**

- JavaScript
- HTML5

**Imagens:**

- `assets/project_images/img1.jpg`
```

Images appear in both languages.

## Project structure

```text
src/
  App.tsx              shell: sidebar, header, lazy pages, command palette
  entry-server.tsx     build-time rendering and <head> tags per route
  config/site.ts       personal and contact data
  content/             projects, stacks, and client websites (language-independent)
  locales/             pt.ts and en.ts
  lib/                 router, routes, theme, clipboard, icon map, README hook parser
  components/          shared UI (page header, filters, palette, dialogs, shadcn/ui)
  pages/               README, projects, stacks, contacts, and 404 pages
scripts/
  prerender.mjs        writes one HTML file per route, sitemap.xml, and _headers
  serve-dist.mjs       local server that behaves like Cloudflare Pages
  generate-assets.mjs  CV PDFs, Open Graph images, and screenshots
vite-plugins/
  github-readmes.ts    fetches project READMEs at build time
  github-repositories.ts  lists public repositories for the sidebar at build time
tests/e2e/             Playwright tests
```

## Deploy

Cloudflare Pages builds `main` with `npm run build` and serves `dist/`. The build writes:

- `index.html`, `projects.html`, `en.html`, `en/projects.html`, ... (served as `/`, `/projects`, `/en`, `/en/projects`)
- `404.html` and `en/404.html` for missing paths
- `_headers` with the security headers and asset caching

GitHub Actions runs formatting, lint, the build, and the end-to-end tests on every push and pull request.

## License

The source code is available under the [MIT License](LICENSE). The personal content (texts, CV, and images of client websites) is not covered by it and may not be reused without permission.

## Contact

- Email: [lucas.pedr.soares@gmail.com](mailto:lucas.pedr.soares@gmail.com)
- LinkedIn: [linkedin.com/in/lucaspedrozo](https://www.linkedin.com/in/lucaspedrozo/)
