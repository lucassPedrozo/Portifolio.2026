import type { Language } from '@/lib/routes'

const monthNames: Record<Language, string[]> = {
  pt: [
    'jan.',
    'fev.',
    'mar.',
    'abr.',
    'mai.',
    'jun.',
    'jul.',
    'ago.',
    'set.',
    'out.',
    'nov.',
    'dez.',
  ],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
}

// Formats an ISO 8601 date from its text, not through Date, so prerendered HTML and the
// browser agree regardless of the visitor's time zone.
//   compact: 29/09/26 (pt), 09/29/26 (en)
//   long:    29 set. 2026 (pt), Sep 29, 2026 (en)
export function formatDate(iso: string, lang: Language, style: 'compact' | 'long') {
  const match = iso.match(/^(\d{4})-(\d{2})-(\d{2})/)

  if (!match) {
    return null
  }

  const [, year, month, day] = match

  if (style === 'compact') {
    return lang === 'pt' ? `${day}/${month}/${year.slice(2)}` : `${month}/${day}/${year.slice(2)}`
  }

  const monthName = monthNames[lang][Number(month) - 1]

  return lang === 'pt'
    ? `${Number(day)} ${monthName} ${year}`
    : `${monthName} ${Number(day)}, ${year}`
}
