// Single source for personal and contact data used across pages, meta tags, and the CV.
export const site = {
  url: 'https://lucas.pedrozo.dev.br',
  name: 'Lucas Pedrozo Soares',
  initials: 'LP',
  email: 'lucas.pedr.soares@gmail.com',
  phone: {
    display: '(47) 99155-6898',
    e164: '+5547991556898',
  },
  location: 'Joinville, SC',
  linkedin: {
    url: 'https://www.linkedin.com/in/lucaspedrozo/',
    label: 'linkedin.com/in/lucaspedrozo',
  },
  github: {
    url: 'https://github.com/lucassPedrozo',
    label: 'github.com/lucassPedrozo',
    repository: 'https://github.com/lucassPedrozo/Portifolio.2026',
  },
  cv: {
    pt: '/cv/lucas-pedrozo-soares-curriculo.pdf',
    en: '/cv/lucas-pedrozo-soares-cv-en.pdf',
  },
} as const

export const emailHref = `mailto:${site.email}`
export const phoneHref = `tel:${site.phone.e164}`

export function getWhatsAppUrl(message: string) {
  return `https://wa.me/${site.phone.e164.replace('+', '')}?text=${encodeURIComponent(message)}`
}
