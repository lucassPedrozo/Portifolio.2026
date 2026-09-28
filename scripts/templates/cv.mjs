// One-page A4 CV, printed to PDF by headless Chrome from the same data as the site.
const escape = (text) =>
  String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export function cvHtml({ fontUrl, lang, labels, site, t, experiences, skills, projects }) {
  const shortUrl = (url) => url.replace(/^https:\/\//, '').replace(/\/$/, '')

  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8" />
<title>${escape(site.name)} - CV</title>
<style>
  @font-face { font-family: 'Geist'; src: url('${fontUrl}') format('woff2'); font-weight: 100 900; }
  @page { size: A4; margin: 12mm 15mm 10mm; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Geist', sans-serif; color: #171717; font-size: 9.5pt; line-height: 1.36; }
  header { border-bottom: 1.5pt solid #171717; padding-bottom: 8pt; margin-bottom: 4pt; }
  h1 { font-size: 22pt; font-weight: 650; letter-spacing: -0.3pt; }
  .role { font-size: 12pt; color: #404040; margin-top: 2pt; }
  .contact { margin-top: 6pt; color: #525252; font-size: 9pt; display: flex; flex-wrap: wrap; gap: 3pt 14pt; }
  .contact a { color: inherit; text-decoration: none; }
  h2 { font-size: 10.5pt; text-transform: uppercase; letter-spacing: 0.8pt; color: #404040; margin: 9pt 0 4pt; font-weight: 650; }
  .item { margin-bottom: 5pt; break-inside: avoid; }
  .item-head { display: flex; justify-content: space-between; gap: 12pt; }
  .item-title { font-weight: 600; }
  .item-meta { color: #525252; white-space: nowrap; }
  .item-sub { color: #525252; }
  .item p { margin-top: 2pt; color: #262626; }
  .item.current { border: 1.25pt solid #ff9500; border-radius: 5pt; padding: 5pt 7pt 6pt; margin: 2pt 0 7pt; }
  .badge { display: inline-block; margin-left: 6pt; padding: 0 5pt; border-radius: 8pt; background: #fff4e5; color: #a85a00; font-size: 7.5pt; font-weight: 600; letter-spacing: 0.3pt; text-transform: uppercase; vertical-align: 1pt; }
  .skills { display: grid; grid-template-columns: 44mm 1fr; gap: 3pt 10pt; }
  .skills dt { font-weight: 600; }
  .skills dd { color: #262626; }
  a.link { color: #262626; }
  .projects { list-style: none; display: grid; gap: 2pt; }
</style>
</head>
<body>
  <header>
    <h1>${escape(site.name)}</h1>
    <div class="role">${escape(t.contacts.role)}</div>
    <div class="contact">
      <span>${escape(site.location)}</span>
      <a href="mailto:${site.email}">${escape(site.email)}</a>
      <span>${escape(site.phone.display)}</span>
      <a href="${site.url}">${escape(shortUrl(site.url))}</a>
      <a href="${site.linkedin.url}">${escape(site.linkedin.label)}</a>
      <a href="${site.github.url}">${escape(site.github.label)}</a>
    </div>
  </header>

  <h2>${labels.summary}</h2>
  <p>${escape(t.readme.hero)} ${escape(t.readme.aboutText)}</p>

  <h2>${labels.experience}</h2>
  ${experiences
    .map(
      (experience) => `<div class="item${experience.current ? ' current' : ''}">
    <div class="item-head"><span class="item-title">${escape(experience.role)}${experience.current ? `<span class="badge">${labels.current}</span>` : ''}</span><span class="item-meta">${escape(experience.period)}</span></div>
    <div class="item-sub">${escape(experience.company)}</div>
    <p>${escape(experience.description)}</p>
  </div>`,
    )
    .join('\n  ')}

  <h2>${labels.education}</h2>
  <div class="item">
    <div class="item-title">${labels.degree}</div>
    <div class="item-sub">${labels.university}</div>
  </div>

  <h2>${labels.skills}</h2>
  <dl class="skills">
    ${skills.map(([group, items]) => `<dt>${group}</dt><dd>${items}</dd>`).join('\n    ')}
  </dl>

  <h2>${labels.projects}</h2>
  <ul class="projects">
    ${projects
      .map(
        (project) =>
          `<li><strong>${escape(project.name)}</strong> <span class="item-meta">(${escape(project.stack)})</span> &middot; <a class="link" href="${project.url}">${escape(shortUrl(project.url))}</a></li>`,
      )
      .join('\n    ')}
  </ul>
</body>
</html>`
}
