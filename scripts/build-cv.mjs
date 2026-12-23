// Genera public/cv.pdf a partir de cv/cv.html con Chrome en modo headless.
// Uso: npm run cv   (o CHROME_PATH=/ruta/a/chrome npm run cv)
import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const input = pathToFileURL(resolve(root, 'cv/cv.html')).href
const output = resolve(root, 'public/cv.pdf')

const candidates = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter(Boolean)

const chrome = candidates.find((path) => existsSync(path))

if (!chrome) {
  console.error('No se encontró Chrome ni Edge. Indica la ruta con la variable CHROME_PATH.')
  process.exit(1)
}

execFileSync(chrome, [
  '--headless',
  '--disable-gpu',
  '--no-pdf-header-footer',
  `--print-to-pdf=${output}`,
  input,
], { stdio: 'inherit' })

console.log(`CV generado en ${output}`)
