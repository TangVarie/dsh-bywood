// Screenshot docs/preview.html through headless Microsoft Edge.
//
// SANDBOX NOTE — this script needs a wider sandbox than scripts/build-preview.mjs.
// DSH's default workspace-write sandbox blocks spawning a browser executable, so
// keep this step separate: the HTML sample is always rebuildable inside the
// sandbox, while the PNGs are produced afterwards from a mode that allows process
// spawning (on Windows DSH: danger-full-access / the wider approval mode).
//
//   node scripts/build-preview.mjs     # writes docs/preview.html  (sandbox-safe)
//   node scripts/shoot-preview.mjs     # writes docs/preview-*.png (needs spawning)
//
// Two runs, same window, so light and dark can be compared at identical geometry.
// The dark run uses ?theme=dark, which build-preview.mjs's bootstrap script
// honours over both localStorage and prefers-color-scheme.
import { spawn } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const PAGE = join(ROOT, 'docs', 'preview.html')
const CLIENT = join(ROOT, 'client.js')

const WINDOW = { width: 1440, height: 2400 }
const SHOTS = [
  { theme: 'light', file: 'preview-light.png' },
  { theme: 'dark', file: 'preview-dark.png' },
]

// One private profile keeps the screenshots reproducible and away from the
// user's own Edge session. The DSH workspace already has a .ref scratch dir next
// to this repo, so default there and let the env var point elsewhere in CI.
const PROFILE = process.env.BYWOOD_EDGE_PROFILE ?? join(ROOT, '..', '.ref', 'edge-profile')

/**
 * Run Edge once and resolve only on exit code 0. `stdio: 'ignore'` is deliberate:
 * the screenshot is the output we care about, and not reading the browser's pipes
 * keeps the spawn free of the named-pipe access that confined sandboxes deny.
 */
function run(edgePath, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(edgePath, args, { stdio: 'ignore', windowsHide: true })
    const timer = setTimeout(() => {
      child.kill()
      reject(new Error('Edge did not exit within 120s'))
    }, 120_000)
    child.once('error', error => {
      clearTimeout(timer)
      reject(error)
    })
    child.once('close', code => {
      clearTimeout(timer)
      if (code === 0) resolve()
      else reject(new Error(`Edge exited with code ${code}`))
    })
  })
}

/** First installed Edge, in the order Windows usually has it. */
function findEdge() {
  if (process.env.BYWOOD_EDGE) return process.env.BYWOOD_EDGE
  const bases = [
    process.env['ProgramFiles(x86)'],
    process.env.ProgramFiles,
    process.env.LOCALAPPDATA,
  ].filter(Boolean)
  for (const base of bases) {
    const candidate = join(base, 'Microsoft', 'Edge', 'Application', 'msedge.exe')
    if (existsSync(candidate)) return candidate
  }
  return null
}

/** Read the PNG IHDR so the log proves the window size actually took effect. */
function pngInfo(file) {
  const bytes = readFileSync(file)
  const signature = bytes.subarray(0, 8).toString('hex')
  if (signature !== '89504e470d0a1a0a') throw new Error(`${file} is not a PNG`)
  return {
    bytes,
    width: bytes.readUInt32BE(16),
    height: bytes.readUInt32BE(20),
    size: bytes.length,
  }
}

const edge = findEdge()
if (edge === null) {
  console.error(
    'msedge.exe not found. Looked in ProgramFiles(x86), ProgramFiles and LOCALAPPDATA ' +
    '(Microsoft\\Edge\\Application\\msedge.exe). Set BYWOOD_EDGE=<path to msedge.exe> to override.',
  )
  process.exit(1)
}

if (!existsSync(PAGE)) {
  console.error(`docs/preview.html is missing — run "node scripts/build-preview.mjs" first (${PAGE})`)
  process.exit(1)
}
if (existsSync(CLIENT) && statSync(PAGE).mtimeMs < statSync(CLIENT).mtimeMs) {
  console.warn('warning: docs/preview.html is older than client.js — run "node scripts/build-preview.mjs" to refresh it')
}

mkdirSync(PROFILE, { recursive: true })
const pageUrl = pathToFileURL(PAGE).href
const shots = new Map()

try {
  for (const shot of SHOTS) {
    const output = join(ROOT, 'docs', shot.file)
    const url = shot.theme === 'dark' ? `${pageUrl}?theme=dark` : pageUrl
    // Keep exactly the flags the headless shell needs: no GPU, no scrollbars,
    // a fixed window size (Edge otherwise clamps to the first screen's size),
    // and our own profile so no existing session leaks into the render.
    await run(edge, [
      '--headless=new',
      '--disable-gpu',
      '--hide-scrollbars',
      `--window-size=${WINDOW.width},${WINDOW.height}`,
      `--user-data-dir=${PROFILE}`,
      `--screenshot=${output}`,
      url,
    ])

    if (!existsSync(output)) throw new Error(`Edge exited without writing ${shot.file}`)
    const info = pngInfo(output)
    if (info.width !== WINDOW.width || info.height !== WINDOW.height) {
      throw new Error(`${shot.file} is ${info.width}×${info.height}, expected ${WINDOW.width}×${WINDOW.height}`)
    }
    shots.set(shot.theme, info.bytes)
    console.log(`✓ docs/${shot.file} — ${info.width}×${info.height}, ${(info.size / 1024).toFixed(1)} KB (theme=${shot.theme})`)
  }
} catch (error) {
  console.error(`screenshot failed: ${error.message}`)
  console.error(
    'hint: headless Edge needs to spawn and write docs/ plus the profile dir; confined sandboxes ' +
    'fail here (a 0x80000003-style exit code means the browser died before the screenshot).',
  )
  process.exit(1)
}

// A byte-identical pair means the ?theme=dark override never reached the page —
// the usual cause is a preview.html built before the query-param support landed.
if (shots.get('light').equals(shots.get('dark'))) {
  console.warn('warning: light and dark screenshots are byte-identical; check that docs/preview.html reads ?theme=')
}

console.log('screenshots written: docs/preview-light.png, docs/preview-dark.png')
