// Minimal headless Chrome driver over the DevTools protocol (no Puppeteer dependency).
// Used by scripts/generate-assets.mjs for screenshots and PDFs.
import { spawn } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ].filter(Boolean)
  const found = candidates.find((candidate) => fs.existsSync(candidate))

  if (!found) {
    throw new Error('Chrome not found. Set CHROME_PATH to a Chrome or Chromium executable.')
  }

  return found
}

export async function launchChrome() {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'portfolio-chrome-'))
  // Port 0 lets Chrome pick a free port and write it to DevToolsActivePort.
  const chrome = spawn(findChrome(), [
    '--headless=new',
    '--remote-debugging-port=0',
    `--user-data-dir=${profile}`,
    '--hide-scrollbars',
    '--no-first-run',
    '--no-default-browser-check',
    'about:blank',
  ])
  const portFile = path.join(profile, 'DevToolsActivePort')
  let port

  for (let attempt = 0; attempt < 150 && !port; attempt++) {
    if (fs.existsSync(portFile)) {
      port = fs.readFileSync(portFile, 'utf-8').split('\n')[0]
    } else {
      await sleep(100)
    }
  }

  if (!port) {
    chrome.kill()
    throw new Error('Chrome did not start')
  }

  const targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json()
  const socket = new WebSocket(
    targets.find((target) => target.type === 'page').webSocketDebuggerUrl,
  )

  await new Promise((resolve, reject) => {
    socket.addEventListener('open', resolve)
    socket.addEventListener('error', reject)
  })

  let nextId = 1
  const pending = new Map()

  socket.addEventListener('message', (event) => {
    const message = JSON.parse(event.data)
    const request = pending.get(message.id)

    if (!request) {
      return
    }

    pending.delete(message.id)

    if (message.error) {
      request.reject(new Error(JSON.stringify(message.error)))
    } else {
      request.resolve(message.result)
    }
  })

  const send = (method, params = {}) => {
    const id = nextId++

    socket.send(JSON.stringify({ id, method, params }))

    return new Promise((resolve, reject) => pending.set(id, { resolve, reject }))
  }

  await send('Page.enable')
  await send('Runtime.enable')

  const page = {
    async setViewport(width, height, { colorScheme = 'light' } = {}) {
      await send('Emulation.setDeviceMetricsOverride', {
        width,
        height,
        deviceScaleFactor: 1,
        mobile: width < 600,
      })
      await send('Emulation.setEmulatedMedia', {
        features: [{ name: 'prefers-color-scheme', value: colorScheme }],
      })
    },
    async goto(url, waitMs = 1500) {
      await send('Page.navigate', { url })
      await sleep(waitMs)
    },
    evaluate: (expression) => send('Runtime.evaluate', { expression, awaitPromise: true }),
    async screenshot(file) {
      const { data } = await send('Page.captureScreenshot', { format: 'png' })

      fs.mkdirSync(path.dirname(file), { recursive: true })
      fs.writeFileSync(file, Buffer.from(data, 'base64'))
    },
    async pdf(file) {
      const { data } = await send('Page.printToPDF', {
        printBackground: true,
        preferCSSPageSize: true,
      })

      fs.mkdirSync(path.dirname(file), { recursive: true })
      fs.writeFileSync(file, Buffer.from(data, 'base64'))
    },
  }

  return {
    page,
    async close() {
      socket.close()
      chrome.kill()
      await sleep(300)
      fs.rmSync(profile, { recursive: true, force: true, maxRetries: 3 })
    },
  }
}
