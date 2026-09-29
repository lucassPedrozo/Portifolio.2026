// One-page A4 CV, printed to PDF by headless Chrome from the same data as the site.
// Single column so applicant tracking systems read it in order.
const escape = (text) =>
  String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const shortMonths = {
  janeiro: 'jan.',
  fevereiro: 'fev.',
  março: 'mar.',
  abril: 'abr.',
  maio: 'mai.',
  junho: 'jun.',
  julho: 'jul.',
  agosto: 'ago.',
  setembro: 'set.',
  outubro: 'out.',
  novembro: 'nov.',
  dezembro: 'dez.',
  january: 'Jan',
  february: 'Feb',
  march: 'Mar',
  april: 'Apr',
  may: 'May',
  june: 'Jun',
  july: 'Jul',
  august: 'Aug',
  september: 'Sep',
  october: 'Oct',
  november: 'Nov',
  december: 'Dec',
}

// "Abril de 2025 - Atual" -> "abr. 2025 – Atual"; "April 2025 - Present" -> "Apr 2025 – Present"
const shortPeriod = (period) =>
  period
    .replace(/(\p{L}+)(?: de)? (\d{4})/gu, (match, month, year) =>
      shortMonths[month.toLowerCase()] ? `${shortMonths[month.toLowerCase()]} ${year}` : match,
    )
    .replace(' - ', ' – ')

export function cvHtml({
  fontUrl,
  lang,
  labels,
  site,
  t,
  experiences,
  skills,
  languages,
  projects,
}) {
  const shortUrl = (url) => url.replace(/^https:\/\//, '').replace(/\/$/, '')
  // Two fixed rows (direct contact, then online profiles) so nothing wraps on its own.
  const contactRows = [
    [
      escape(site.location),
      `<a href="mailto:${site.email}">${escape(site.email)}</a>`,
      `<a href="tel:${site.phone.e164}">${escape(site.phone.display)}</a>`,
    ],
    [
      `<a href="${site.url}">${escape(shortUrl(site.url))}</a>`,
      `<a href="${site.linkedin.url}">${escape(site.linkedin.label)}</a>`,
      `<a href="${site.github.url}">${escape(site.github.label)}</a>`,
    ],
  ]

  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8" />
<title>${escape(site.name)} - CV</title>
<style>
  @font-face { font-family: 'Geist'; src: url('${fontUrl}') format('woff2'); font-weight: 100 900; }
  @page { size: A4; margin: 12mm 15mm 11mm; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Geist', sans-serif; color: #1f2328; font-size: 9.1pt; line-height: 1.38; }
  a { color: inherit; text-decoration: none; }

  header { padding-bottom: 9pt; border-bottom: 2pt solid #ff9500; }
  h1 { font-size: 23pt; font-weight: 700; letter-spacing: -0.4pt; line-height: 1.1; color: #0d1117; }
  .role { font-size: 11.5pt; font-weight: 500; color: #a85a00; margin-top: 3pt; }
  .contact { margin-top: 7pt; font-size: 8.6pt; color: #4b5563; display: grid; gap: 1.5pt; }
  .contact div { display: flex; }
  .contact span:not(:last-child)::after { content: '·'; margin: 0 6pt; color: #9ca3af; }

  section { margin-top: 10pt; }
  h2 { font-size: 8.6pt; font-weight: 700; text-transform: uppercase; letter-spacing: 1.1pt; color: #0d1117; padding-bottom: 2.5pt; margin-bottom: 5pt; border-bottom: 0.75pt solid #d8dde3; }
  .summary { color: #30363d; }

  .job { margin-bottom: 6.5pt; break-inside: avoid; }
  .job:last-child { margin-bottom: 0; }
  .job-head { display: flex; justify-content: space-between; align-items: baseline; gap: 12pt; }
  .job-title { font-size: 10pt; font-weight: 650; color: #0d1117; }
  .job-company { font-weight: 500; color: #4b5563; }
  .job-company::before { content: '|'; margin: 0 6pt; color: #c3c9d0; font-weight: 400; }
  .job-period { font-size: 8.6pt; color: #4b5563; white-space: nowrap; font-variant-numeric: tabular-nums; }
  .badge { display: inline-block; margin-left: 6pt; padding: 0.5pt 5pt; border-radius: 8pt; background: #fff4e5; color: #a85a00; font-size: 7pt; font-weight: 650; letter-spacing: 0.4pt; text-transform: uppercase; vertical-align: 1pt; }
  ul.bullets { margin-top: 3pt; padding-left: 11pt; color: #30363d; }
  ul.bullets li { margin-top: 1pt; padding-left: 1pt; }
  ul.bullets li::marker { color: #a85a00; }

  .skills { display: grid; grid-template-columns: 44mm 1fr; gap: 2pt 10pt; }
  .skills dt { font-weight: 600; color: #0d1117; }
  .skills dd { color: #30363d; }

  .columns { display: grid; grid-template-columns: 1.35fr 1fr; gap: 0 16pt; }
  .item-title { font-weight: 600; color: #0d1117; }
  .item-sub { color: #4b5563; }
  .langs { list-style: none; display: grid; gap: 2pt; }
  .langs strong { font-weight: 600; color: #0d1117; }

  .project { margin-bottom: 5pt; break-inside: avoid; }
  .project:last-child { margin-bottom: 0; }
  .project .stack { font-size: 8.4pt; color: #4b5563; }
  .project .stack::before { content: '|'; margin: 0 6pt; color: #c3c9d0; }
  .project .link { font-size: 8.4pt; color: #4b5563; white-space: nowrap; }
  .project p { margin-top: 1.5pt; color: #30363d; }
  .project ul.bullets { margin-top: 2pt; }
  section.projects { break-before: page; margin-top: 0; }
  .project { margin-bottom: 9pt; }
</style>
</head>
<body>
  <header>
    <h1>${escape(site.name)}</h1>
    <div class="role">${escape(t.contacts.role)}</div>
    <div class="contact">${contactRows
      .map((row) => `<div>${row.map((item) => `<span>${item}</span>`).join('')}</div>`)
      .join('')}</div>
  </header>

  <section>
    <h2>${labels.summary}</h2>
    <p class="summary">${escape(t.readme.hero)} ${escape(t.readme.aboutText)}</p>
  </section>

  <section>
    <h2>${labels.experience}</h2>
    ${experiences
      .map(
        (experience) => `<div class="job">
      <div class="job-head">
        <div><span class="job-title">${escape(experience.role)}</span><span class="job-company">${escape(experience.company)}</span>${experience.current ? `<span class="badge">${labels.current}</span>` : ''}</div>
        <span class="job-period">${escape(shortPeriod(experience.period))}</span>
      </div>
      <ul class="bullets">${experience.bullets.map((bullet) => `<li>${escape(bullet)}</li>`).join('')}</ul>
    </div>`,
      )
      .join('\n    ')}
  </section>

  <section>
    <h2>${labels.skills}</h2>
    <dl class="skills">
      ${skills.map(([group, items]) => `<dt>${group}</dt><dd>${items}</dd>`).join('\n      ')}
    </dl>
  </section>

  <div class="columns">
    <section>
      <h2>${labels.education}</h2>
      <div class="job-head">
        <span class="item-title">${labels.degree}</span>
        <span class="job-period">${labels.educationPeriod}</span>
      </div>
      <div class="item-sub">${labels.university}</div>
    </section>

    <section>
      <h2>${labels.languages}</h2>
      <ul class="langs">
        ${languages.map(([name, level]) => `<li><strong>${name}</strong>: ${level}</li>`).join('\n        ')}
      </ul>
    </section>
  </div>

  <section class="projects">
    <h2>${labels.projects}</h2>
    ${projects
      .map(
        (project) => `<div class="project">
      <div class="job-head">
        <div><span class="item-title">${escape(project.name)}</span><span class="stack">${escape(project.stack)}</span></div>
        <a class="link" href="${project.url}">${escape(shortUrl(project.url))}</a>
      </div>
      <p>${escape(project.summary)}</p>${
        project.bullets.length
          ? `<ul class="bullets">${project.bullets.map((bullet) => `<li>${escape(bullet)}</li>`).join('')}</ul>`
          : ''
      }
    </div>`,
      )
      .join('\n    ')}
  </section>
</body>
</html>`
}
