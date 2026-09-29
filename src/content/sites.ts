// Client websites developed by Lucas, checked online on 2026-09-29. The platform was read
// from each home page: WordPress markers (wp-content, wp-json) or a single-page app shell.
//
// Left out because they do not serve a public page at the moment:
//   403 Forbidden, also in a real browser: colzani.com.br, mrsantoscomercial.com.br,
//     dcarvalhos.com.br, brivengenharia.com.br
//   Default hosting page, certificate for another host: piramidemetalurgica.com.br
//   Domain does not resolve: togoexperience.com.br, ecomedicalsmarcanjo.med.br,
//     terracriativa.arq.br, rdcopias.com.br
// Removed at the client's request: melhoretec.com.br (contract cancelled).
export type SitePlatform = 'wordpress' | 'spa'
export type SiteKind = 'institutional' | 'landing'

export type DevelopedSite = {
  domain: string
  platform: SitePlatform
  kind: SiteKind
}

export const sitePlatforms: SitePlatform[] = ['wordpress', 'spa']

const wordpress = (domain: string, kind: SiteKind = 'institutional'): DevelopedSite => ({
  domain,
  platform: 'wordpress',
  kind,
})
const spa = (domain: string): DevelopedSite => ({ domain, platform: 'spa', kind: 'institutional' })

export const developedSites: DevelopedSite[] = [
  wordpress('actusjoinville.com.br'),
  wordpress('adamocozinhabrasileira.com.br'),
  wordpress('agatacondominios.com.br'),
  wordpress('arcclimatizacao.com.br'),
  wordpress('barbeariaconfraria.com.br'),
  wordpress('brasil-latam.com.br'),
  wordpress('clarapanificadora.com.br'),
  wordpress('consulth.com.br'),
  wordpress('cooperpoalog.com.br'),
  wordpress('corius.com.br'),
  wordpress('dimasmoveis.com.br'),
  wordpress('doutoracarolina.com.br'),
  wordpress('eleviemais.com.br'),
  wordpress('ensinoartem.com.br'),
  wordpress('frsusinagem.com.br'),
  wordpress('fwjorge.com.br'),
  wordpress('giramar.com.br'),
  wordpress('grupoheroisdaestrada.com.br'),
  wordpress('hcdistribuidora.com.br'),
  wordpress('hidraucar.com'),
  wordpress('iconeodontologiajoinville.com.br'),
  wordpress('indenizedpvat.com.br'),
  wordpress('instiel.com'),
  wordpress('institutocaridade.org.br'),
  wordpress('inventario.luanafreitasadv.com.br', 'landing'),
  wordpress('jtb.ind.br'),
  wordpress('juniortv.net.br'),
  wordpress('lp.novaesvieiraprojetos.com.br', 'landing'),
  wordpress('maiton.com.br'),
  wordpress('mastologiajoinville.com.br'),
  wordpress('perfitubo.com.br'),
  wordpress('policerca.com.br'),
  wordpress('premiumplacas.com.br'),
  wordpress('raaschvisual.com.br'),
  wordpress('rdprinttech.com.br'),
  wordpress('realtecautomacao.com.br'),
  wordpress('recapta.com.br'),
  wordpress('rtc.ind.br'),
  wordpress('topfer.ind.br'),
  wordpress('translodetransportes.com.br'),
  wordpress('unifiquecard.com.br'),
  spa('ambar.eng.br'),
  spa('dfclinicestetica.com.br'),
  spa('diskchoppnata.com.br'),
  spa('hardtsalgados.com.br'),
  spa('lifetecnologia.com.br'),
  spa('minhafinanceira.com.br'),
  spa('ninhoseguroredesdeprotecao.com.br'),
  spa('sertanejocatolico.com.br'),
]

export function getSitesByPlatform(sites: DevelopedSite[] = developedSites) {
  return sitePlatforms
    .map((platform) => ({ platform, sites: sites.filter((item) => item.platform === platform) }))
    .filter((group) => group.sites.length > 0)
}

export function getSiteUrl(site: DevelopedSite) {
  return `https://${site.domain}`
}
