import type { ComponentType } from 'react'
import { DatabaseIcon, LanguagesIcon, PlugIcon, ServerCogIcon } from 'lucide-react'
import {
  SiCplusplus,
  SiCss,
  SiDassaultsystemes,
  SiElementor,
  SiExpress,
  SiGooglegemini,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiLaravel,
  SiNodedotjs,
  SiPhp,
  SiPostman,
  SiPython,
  SiReact,
  SiShadcnui,
  SiTailwindcss,
  SiTypescript,
  SiVite,
  SiWordpress,
} from 'react-icons/si'

// Lucide icons and react-icons logos share this shape, so either can be rendered.
export type IconComponent = ComponentType<{ className?: string }>

// MySQL's logo is a wordmark that is unreadable at icon size, so it uses the database icon.
// Keys are lowercase; lookups try the full name first, then its first word
// ("SQL and MySQL" -> "sql"). Techs without a public logo use a generic icon.
const techIcons: Record<string, IconComponent> = {
  objectscript: ServerCogIcon,
  'intersystems iris': ServerCogIcon,
  sql: DatabaseIcon,
  mysql: DatabaseIcon,
  javascript: SiJavascript,
  js: SiJavascript,
  typescript: SiTypescript,
  ts: SiTypescript,
  php: SiPhp,
  wordpress: SiWordpress,
  elementor: SiElementor,
  'elementor pro': SiElementor,
  react: SiReact,
  'node.js': SiNodedotjs,
  git: SiGit,
  'git e github': SiGithub,
  'git and github': SiGithub,
  github: SiGithub,
  'apis rest': PlugIcon,
  'rest apis': PlugIcon,
  postman: SiPostman,
  laravel: SiLaravel,
  python: SiPython,
  express: SiExpress,
  'api do gemini': SiGooglegemini,
  'gemini api': SiGooglegemini,
  c: SiCplusplus,
  html: SiHtml5,
  html5: SiHtml5,
  css: SiCss,
  css3: SiCss,
  vite: SiVite,
  'tailwind css': SiTailwindcss,
  'shadcn/ui': SiShadcnui,
  i18next: LanguagesIcon,
  solidworks: SiDassaultsystemes,
}

// Stack cards name some techs in pairs ("APIs REST e Postman"); the tool with a logo wins.
const pairOverrides: Record<string, IconComponent> = {
  'apis rest e postman': SiPostman,
  'rest apis and postman': SiPostman,
  'c e c++': SiCplusplus,
  'c and c++': SiCplusplus,
}

export function getTechIcon(name: string): IconComponent | undefined {
  const key = name.trim().toLowerCase()

  return pairOverrides[key] ?? techIcons[key] ?? techIcons[key.split(' ')[0]]
}
