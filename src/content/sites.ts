// Client websites developed or maintained, checked online on 2026-09-24.
// Removed from the original list because they no longer respond: pedrozo.dev.br (no DNS
// address), rdcopias.com.br (domain does not resolve), dcarvalhos.com.br (403), and
// lucasspedrozo.github.io/landingPage (404).
export type SiteKind = 'institutional' | 'landing'

export type DevelopedSite = {
  domain: string
  kind: SiteKind
}

export const developedSites: DevelopedSite[] = [
  { domain: 'dimasmoveis.com.br', kind: 'institutional' },
  { domain: 'clarapanificadora.com.br', kind: 'institutional' },
  { domain: 'inventario.luanafreitasadv.com.br', kind: 'landing' },
  { domain: 'maiton.com.br', kind: 'institutional' },
  { domain: 'raaschvisual.com.br', kind: 'institutional' },
  { domain: 'rtc.ind.br', kind: 'institutional' },
  { domain: 'recapta.com.br', kind: 'institutional' },
  { domain: 'lp.novaesvieiraprojetos.com.br', kind: 'landing' },
  { domain: 'giramar.com.br', kind: 'institutional' },
  { domain: 'rdprinttech.com.br', kind: 'institutional' },
  { domain: 'translodetransportes.com.br', kind: 'institutional' },
  { domain: 'barbeariaconfraria.com.br', kind: 'institutional' },
  { domain: 'instiel.com', kind: 'institutional' },
  { domain: 'hidraucar.com', kind: 'institutional' },
  { domain: 'topfer.ind.br', kind: 'institutional' },
  { domain: 'indenizedpvat.com.br', kind: 'institutional' },
  { domain: 'actusjoinville.com.br', kind: 'institutional' },
  { domain: 'cooperpoalog.com.br', kind: 'institutional' },
  { domain: 'adamocozinhabrasileira.com.br', kind: 'institutional' },
  { domain: 'iconeodontologiajoinville.com.br', kind: 'institutional' },
]

export function getSiteUrl(site: DevelopedSite) {
  return `https://${site.domain}`
}
