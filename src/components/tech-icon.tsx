import { useMemo, useState } from 'react'

import { cn } from '@/lib/utils'

type TechIconDefinition = {
  name: string
  src?: string
  text?: string
  invertOnDark?: boolean
}

const deviconBaseUrl = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons'

const iconDefinitions: Record<string, TechIconDefinition> = {
  blender: {
    name: 'Blender',
    src: `${deviconBaseUrl}/blender/blender-original.svg`,
  },
  c: {
    name: 'C',
    src: `${deviconBaseUrl}/c/c-original.svg`,
  },
  cache: {
    name: 'Cache',
    text: 'CA',
  },
  'c++': {
    name: 'C++',
    src: `${deviconBaseUrl}/cplusplus/cplusplus-original.svg`,
  },
  css: {
    name: 'CSS',
    src: `${deviconBaseUrl}/css3/css3-original.svg`,
  },
  css3: {
    name: 'CSS3',
    src: `${deviconBaseUrl}/css3/css3-original.svg`,
  },
  driveworks: {
    name: 'DriveWorks',
    text: 'DW',
  },
  elementor: {
    name: 'Elementor',
    text: 'EL',
  },
  figma: {
    name: 'Figma',
    src: `${deviconBaseUrl}/figma/figma-original.svg`,
  },
  git: {
    name: 'Git',
    src: `${deviconBaseUrl}/git/git-original.svg`,
  },
  github: {
    name: 'GitHub',
    src: `${deviconBaseUrl}/github/github-original.svg`,
    invertOnDark: true,
  },
  iris: {
    name: 'InterSystems IRIS',
    text: 'IR',
  },
  html: {
    name: 'HTML',
    src: `${deviconBaseUrl}/html5/html5-original.svg`,
  },
  html5: {
    name: 'HTML5',
    src: `${deviconBaseUrl}/html5/html5-original.svg`,
  },
  javascript: {
    name: 'JavaScript',
    src: `${deviconBaseUrl}/javascript/javascript-original.svg`,
  },
  laravel: {
    name: 'Laravel',
    src: `${deviconBaseUrl}/laravel/laravel-original.svg`,
  },
  mysql: {
    name: 'MySQL',
    src: `${deviconBaseUrl}/mysql/mysql-original.svg`,
  },
  'node.js': {
    name: 'Node.js',
    src: `${deviconBaseUrl}/nodejs/nodejs-original.svg`,
  },
  nodejs: {
    name: 'Node.js',
    src: `${deviconBaseUrl}/nodejs/nodejs-original.svg`,
  },
  php: {
    name: 'PHP',
    src: `${deviconBaseUrl}/php/php-original.svg`,
  },
  postman: {
    name: 'Postman',
    src: `${deviconBaseUrl}/postman/postman-original.svg`,
  },
  react: {
    name: 'React',
    src: `${deviconBaseUrl}/react/react-original.svg`,
  },
  'shadcn/ui': {
    name: 'shadcn/ui',
    src: 'https://ui.shadcn.com/favicon.ico',
  },
  solidworks: {
    name: 'SolidWorks',
    src: `${deviconBaseUrl}/solidworks/solidworks-original.svg`,
  },
  sql: {
    name: 'SQL',
    text: 'SQL',
  },
  tailwind: {
    name: 'Tailwind CSS',
    src: `${deviconBaseUrl}/tailwindcss/tailwindcss-original.svg`,
  },
  'tailwind css': {
    name: 'Tailwind CSS',
    src: `${deviconBaseUrl}/tailwindcss/tailwindcss-original.svg`,
  },
  typescript: {
    name: 'TypeScript',
    src: `${deviconBaseUrl}/typescript/typescript-original.svg`,
  },
  vite: {
    name: 'Vite',
    src: `${deviconBaseUrl}/vitejs/vitejs-original.svg`,
  },
  wordpress: {
    name: 'WordPress',
    src: `${deviconBaseUrl}/wordpress/wordpress-plain.svg`,
  },
  objectscript: {
    name: 'ObjectScript',
    text: 'OS',
  },
  rest: {
    name: 'REST API',
    text: 'API',
  },
}

const aliases: Array<[RegExp, string[]]> = [
  [/\bobjectscript\b/i, ['objectscript']],
  [/\bcache\b/i, ['cache']],
  [/\biris\b/i, ['iris']],
  [/\bhtml5?\b/i, ['html5']],
  [/\bcss3?\b/i, ['css3']],
  [/\bjavascript\b/i, ['javascript']],
  [/\btypescript\b/i, ['typescript']],
  [/\breact\b/i, ['react']],
  [/\bvite\b/i, ['vite']],
  [/\btailwind\b/i, ['tailwind css']],
  [/\bshadcn\/ui\b/i, ['shadcn/ui']],
  [/\bphp\b/i, ['php']],
  [/\bwordpress\b/i, ['wordpress']],
  [/\bmysql\b/i, ['mysql']],
  [/\bsql\b/i, ['sql']],
  [/\bnode\.?js\b/i, ['node.js']],
  [/\blaravel\b/i, ['laravel']],
  [/\bpostman\b/i, ['postman']],
  [/\b(api-rest|rest-api|apis?\s+rest|rest\s+apis?)\b/i, ['rest']],
  [/\bgit\b/i, ['git']],
  [/\bgithub\b/i, ['github']],
  [/(^|[^a-z0-9])c\+\+(?=$|[^a-z0-9])/i, ['c++']],
  [/\bc\b/i, ['c']],
  [/\bfigma\b/i, ['figma']],
  [/\bblender\b/i, ['blender']],
  [/\bsolidworks\b/i, ['solidworks']],
  [/\bdriveworks\b/i, ['driveworks']],
  [/\belementor\b/i, ['elementor']],
  [/\bbebuilder\b/i, ['wordpress']],
]

function getTechIcons(label: string) {
  const iconKeys = new Set<string>()

  for (const [pattern, keys] of aliases) {
    if (pattern.test(label)) {
      for (const key of keys) {
        iconKeys.add(key)
      }
    }
  }

  const seenVisuals = new Set<string>()

  return Array.from(iconKeys)
    .map((key) => iconDefinitions[key])
    .filter(Boolean)
    .filter((icon) => {
      const visualKey = icon.src ?? `text:${icon.text ?? icon.name}`

      if (seenVisuals.has(visualKey)) {
        return false
      }

      seenVisuals.add(visualKey)
      return true
    })
}

function TechIconImage({
  icon,
  size,
}: {
  icon: TechIconDefinition
  size: 'sm' | 'md' | 'lg'
}) {
  const [hasError, setHasError] = useState(false)

  if (hasError) {
    return null
  }

  if (icon.text) {
    return (
      <span
        aria-hidden="true"
        className={cn(
          'inline-flex shrink-0 items-center justify-center rounded-[4px] border border-border bg-muted text-[0.5rem] font-semibold leading-none text-muted-foreground',
          size === 'sm' && 'size-3.5 text-[0.42rem]',
          size === 'md' && 'size-5 text-[0.56rem]',
          size === 'lg' && 'size-7 text-[0.7rem]',
        )}
      >
        {icon.text}
      </span>
    )
  }

  return (
    <img
      alt=""
      aria-hidden="true"
      className={cn(
        'shrink-0 object-contain',
        size === 'sm' && 'size-3.5',
        size === 'md' && 'size-5',
        size === 'lg' && 'size-7',
        icon.invertOnDark && 'dark:invert',
      )}
      loading="lazy"
      onError={() => setHasError(true)}
      src={icon.src}
    />
  )
}

export function TechIconGroup({
  className,
  label,
  size = 'sm',
}: {
  className?: string
  label: string
  size?: 'sm' | 'md' | 'lg'
}) {
  const icons = useMemo(() => getTechIcons(label), [label])

  if (icons.length === 0) {
    return null
  }

  return (
    <span
      aria-label={`Icones de ${label}`}
      className={cn('inline-flex shrink-0 items-center gap-1', className)}
      title={label}
    >
      {icons.map((icon) => (
        <TechIconImage icon={icon} key={icon.name} size={size} />
      ))}
    </span>
  )
}
