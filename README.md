# Portfolio.2026

Personal portfolio of **Lucas Pedrozo Soares**, Software Developer (ERP, WordPress, integrations, and web development).

**Live:** [lucas.pedrozo.dev.br](https://lucas.pedrozo.dev.br/)

![Portfolio README page](public/screenshots/portfolio-desktop.png)

## About

The site is laid out like a code repository: each section is a "file" in the sidebar.

| File | Route | Content |
| --- | --- | --- |
| `README.md` | `/` | Profile, experience, education, and CV download |
| `projects.tsx` | `/projects` | Case studies and public projects, with search and filters |
| `stacks.tsx` | `/stacks` | Technologies, experience level, and where each one was used |
| `contacts.json` | `/contacts` | Contact channels |

Features:

- English and Portuguese content, detected from the browser language
- Light and dark theme, applied before first paint
- Shareable URLs per page, with per-page title and link-preview metadata
- Entrance and hover animations that respect `prefers-reduced-motion`
- Downloadable CV in Portuguese and English

## Stack

- [React 19](https://react.dev/) and [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/) and [shadcn/ui](https://ui.shadcn.com/)
- [i18next](https://www.i18next.com/)
- [Oxlint](https://oxc.rs/)

## Running locally

```bash
npm install
npm run dev
```

Other scripts:

```bash
npm run build    # type-check and production build into dist/
npm run preview  # serve the production build
npm run lint     # lint with Oxlint
```

## Project structure

```text
src/
  App.tsx            layout, header, and page switching
  components/        sidebar, toggles, dialogs, and shadcn/ui components
  lib/routes.ts      URL <-> page mapping
  locales/           en.ts and pt.ts: all site content
  pages/             README, projects, stacks, and contacts pages
public/
  cv/                CV PDFs
  screenshots/       project screenshots
```

To update content (experience, projects, stacks), edit `src/locales/en.ts` and `src/locales/pt.ts`. The Portuguese file is typed against the English one, so a missing key fails the build.

## Deploy

Static build (`npm run build`) served from `dist/`. The build also writes `projects/`, `stacks/`, and `contacts/` HTML copies with page-specific metadata, so direct links and link previews work on any static host.

## Contact

- Email: [lucas.pedr.soares@gmail.com](mailto:lucas.pedr.soares@gmail.com)
- LinkedIn: [linkedin.com/in/lucaspedrozo](https://www.linkedin.com/in/lucaspedrozo/)
