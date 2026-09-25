// 1200x630 link-preview image (Open Graph), rendered by headless Chrome.
const escape = (text) => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;')

export function ogImageHtml({ fontUrl, sectionLabel, name, headline, tags, domain, initials }) {
  return `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  @font-face { font-family: 'Geist'; src: url('${fontUrl}') format('woff2'); font-weight: 100 900; }
  * { box-sizing: border-box; margin: 0; }
  html, body { width: 1200px; height: 630px; }
  body { background: #0a0a0a; color: #fafafa; font-family: 'Geist', sans-serif; display: flex; overflow: hidden; position: relative; }
  .side { width: 300px; background: #171717; border-right: 1px solid rgba(255,255,255,.1); padding: 44px 28px; display: flex; flex-direction: column; gap: 14px; font-size: 20px; color: #a3a3a3; }
  .side .label { font-size: 15px; color: #737373; margin-bottom: 6px; }
  .file { display: flex; justify-content: space-between; padding: 8px 12px; border-radius: 8px; }
  .file.active { background: #262626; color: #fafafa; }
  .file span:last-child { font-size: 15px; color: #737373; }
  .main { flex: 1; padding: 64px 72px; display: flex; flex-direction: column; justify-content: center; gap: 26px; }
  .badge { display: inline-flex; width: fit-content; border: 1px solid rgba(255,149,0,.35); background: rgba(255,149,0,.1); color: #ff9500; padding: 8px 16px; border-radius: 8px; font-size: 20px; }
  h1 { font-size: 76px; font-weight: 600; letter-spacing: -1.5px; line-height: 1.02; }
  p { font-size: 29px; line-height: 1.4; color: #a3a3a3; max-width: 760px; }
  .tags { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 6px; }
  .tags span { border: 1px solid rgba(255,255,255,.14); border-radius: 8px; padding: 8px 16px; font-size: 20px; color: #d4d4d4; }
  .footer { position: absolute; right: 56px; bottom: 44px; display: flex; align-items: center; gap: 14px; font-size: 22px; color: #737373; }
  .avatar { width: 40px; height: 40px; border-radius: 8px; background: #ff9500; color: #171717; display: grid; place-items: center; font-size: 17px; font-weight: 700; }
</style>
</head>
<body>
  <div class="side">
    <div class="label">${escape(sectionLabel)}</div>
    <div class="file active"><span>README.md</span></div>
    <div class="file"><span>projects.tsx</span></div>
    <div class="file"><span>stacks.tsx</span></div>
    <div class="file"><span>contacts.json</span></div>
  </div>
  <div class="main">
    <div class="badge">about/README.md</div>
    <h1>${escape(name)}</h1>
    <p>${escape(headline)}</p>
    <div class="tags">${tags.map((tag) => `<span>${escape(tag)}</span>`).join('')}</div>
  </div>
  <div class="footer"><span class="avatar">${escape(initials)}</span>${escape(domain)}</div>
</body>
</html>`
}
