// Regenerate docs/preview.html from the built client half.
//
// Why: the sample must show what the plugin actually injects, not a second
// hand-maintained copy of it. So THEME_TOKENS, SKIN and VERSION are read out of
// client.js at build time and the page keeps no colour, no radius and no skin
// rule of its own — editing src/client.template.js or docs/palette.json and
// re-running scripts/build.mjs is enough to keep the sample truthful.
//
// The page is a single file with zero external requests: palette tokens and the
// skin are inlined, the mock content is plain HTML, and the only "network"
// resource would be the data: SVG placeholder image, which is inlined too.
//
// Run: node scripts/build-preview.mjs   → docs/preview.html
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const read = name => readFileSync(join(ROOT, name), 'utf8')

const client = read('client.js')
const manifest = JSON.parse(read('package.json'))

// ── reading the bundle ──────────────────────────────────────────────────────
// The bundle is generated but still real JavaScript, so everything is cut out
// with a small scanner instead of a line-oriented regex: a regex that stops at
// the first NewlineCurlyBrace would silently truncate the day a value contains
// a brace or a nested object.

/** Index of the first occurrence, failing loudly when the marker vanished. */
function indexOfOnce(text, needle, label) {
  const index = text.indexOf(needle)
  if (index < 0) throw new Error(`client.js: cannot find ${label} ("${needle}")`)
  if (text.indexOf(needle, index + 1) >= 0) throw new Error(`client.js: ${label} is not unique ("${needle}")`)
  return index
}

/**
 * Index of the brace closing the one at `open`, skipping strings, template
 * literals and comments so a brace inside a string cannot end the block early.
 */
function closeBrace(text, open) {
  const closers = { '{': '}', '[': ']' }
  const stack = []
  let index = open
  while (index < text.length) {
    const char = text[index]
    const next = text[index + 1]
    if (char === '/' && next === '/') {
      index = text.indexOf('\n', index)
      if (index < 0) return -1
      continue
    }
    if (char === '/' && next === '*') {
      index = text.indexOf('*/', index + 2)
      if (index < 0) return -1
      index += 2
      continue
    }
    if (char === '"' || char === "'" || char === '`') {
      const quote = char
      index += 1
      while (index < text.length) {
        if (text[index] === '\\') index += 2
        else if (text[index] === quote) break
        else index += 1
      }
      index += 1
      continue
    }
    if (closers[char] !== undefined) {
      stack.push(closers[char])
    } else if (char === '}' || char === ']') {
      if (stack.pop() !== char) throw new Error(`client.js: unbalanced "${char}" at offset ${index}`)
      if (stack.length === 0) return index
    }
    index += 1
  }
  throw new Error('client.js: unbalanced braces')
}

/**
 * Read `const NAME = {...}` as source text. The generated tables are JSON, so
 * this only has to find the balanced block; parsing happens at the call site.
 */
function readObject(text, name) {
  const marker = `const ${name} = `
  const start = indexOfOnce(text, marker, `the ${name} table`) + marker.length
  const open = text.indexOf('{', start)
  if (open < 0 || text.slice(start, open).trim() !== '') {
    throw new Error(`client.js: ${name} is not an object literal`)
  }
  return text.slice(open, closeBrace(text, open) + 1)
}

/** Decode a plain '...' or "..." literal from the bundle. */
function decodeString(literal) {
  const body = literal.slice(1, -1)
  return body.replace(/\\(u[0-9a-fA-F]{4}|x[0-9a-fA-F]{2}|[\s\S])/g, (_, escape) => {
    if (escape.length === 4) return String.fromCharCode(parseInt(escape.slice(1), 16))
    if (escape.length === 3) return String.fromCharCode(parseInt(escape.slice(1), 16))
    return escape
  })
}

/**
 * Plain string constants of the bundle, used to resolve `${...}` holes inside
 * the skin template. The generated SKIN still interpolates the brand field
 * colours (`ICON_FIELD`, `FIELD_TINT`, `ICON_MARK`), so the raw slice is CSS
 * with template holes and cannot be inlined as-is.
 */
function stringConstants(text) {
  const constants = new Map()
  const pattern = /\bconst\s+([A-Za-z_$][\w$]*)\s*=\s*('(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*")/g
  for (const match of text.matchAll(pattern)) constants.set(match[1], decodeString(match[2]))
  return constants
}

/**
 * Read the body of `const NAME = `<template>``, resolving `${...}` holes through
 * `resolve`. A hole may only be an identifier: the point is to inline the
 * generated stylesheet, not to evaluate arbitrary bundle code.
 */
function readTemplate(text, name, resolve) {
  const marker = `const ${name} = \``
  const start = indexOfOnce(text, marker, `the ${name} stylesheet`) + marker.length
  let out = ''
  let index = start
  while (index < text.length) {
    const char = text[index]
    if (char === '\\') {
      // Only the escapes a stylesheet could plausibly use are unescaped; the
      // generated SKIN has none, so this stays conservative on purpose.
      const next = text[index + 1]
      out += next === '`' || next === '\\' || next === '$' ? next : char + next
      index += 2
      continue
    }
    if (char === '`') return out
    if (char === '$' && text[index + 1] === '{') {
      const close = closeBrace(text, index + 1)
      const expression = text.slice(index + 2, close).trim()
      out += resolve(expression)
      index = close + 1
      continue
    }
    out += char
    index += 1
  }
  throw new Error(`client.js: the ${name} template literal is not closed`)
}

const constants = stringConstants(client)

const tokensRaw = readObject(client, 'THEME_TOKENS')
let tokens
try {
  tokens = JSON.parse(tokensRaw)
} catch (error) {
  throw new Error(`client.js: THEME_TOKENS is not valid JSON (${error.message})`)
}

const tokenNames = Object.keys(tokens)
if (tokenNames.length === 0) throw new Error('client.js: THEME_TOKENS is empty')
for (const [name, pair] of Object.entries(tokens)) {
  // DSH names both colour aliases (--dsw-*) and a few shared motion variables (--ds-*).
  if (!name.startsWith('--dsw-') && !name.startsWith('--ds-')) {
    throw new Error(`client.js: THEME_TOKENS has a non-DSH name "${name}"`)
  }
  if (typeof pair?.light !== 'string' || typeof pair?.dark !== 'string') {
    throw new Error(`client.js: THEME_TOKENS["${name}"] must carry { light, dark } strings`)
  }
}

const skin = readTemplate(client, 'SKIN', expression => {
  const value = constants.get(expression)
  if (value === undefined) {
    throw new Error(
      `client.js: SKIN uses "\${${expression}}", which is not a plain string constant — ` +
      'the sample cannot inline the stylesheet without evaluating the bundle',
    )
  }
  return value
})

if (skin.length < 500) throw new Error(`client.js: extracted SKIN looks empty (${skin.length} chars)`)
if (skin.includes('</style')) throw new Error('client.js: SKIN contains "</style" and cannot be inlined into a <style> block')
const braces = [skin.split('{').length, skin.split('}').length]
if (braces[0] !== braces[1]) throw new Error(`client.js: SKIN has unbalanced braces (${braces[0]} / ${braces[1]})`)

const versionMatch = /const VERSION = '([^']*)'/.exec(client)
if (versionMatch === null) throw new Error("client.js: cannot find the VERSION constant")
const clientVersion = versionMatch[1]

// The sidebar brand mark is the logo geometry the plugin renders, so the sample
// shows the real mark instead of a coloured square. It is optional: the sample
// still builds if a future template stops exporting BRAND.
let brand = null
try {
  brand = JSON.parse(readObject(client, 'BRAND'))
} catch (error) {
  console.warn(`warning: ${error.message} — the sidebar mark falls back to a bare brand field`)
}
const brandMark = brand?.iconViewBox && brand?.iconMarkBody
  ? `<svg viewBox="${brand.iconViewBox}" width="32" height="32" aria-hidden="true" focusable="false">${brand.iconMarkBody}</svg>`
  : ''

const skinBytes = Buffer.byteLength(skin)
const skinChars = skin.length

// ── generated stylesheets ───────────────────────────────────────────────────

/** One token per line so `--dsw-alias-*: value` stays greppable next to client.js. */
const tokenDeclarations = mode => tokenNames
  .map(name => `  ${name}: ${tokens[name][mode]};`)
  .join('\n')

const tokenSheet = `/* Palette tokens, lifted verbatim from THEME_TOKENS in client.js.
   The theme runtime writes these same declarations as inline custom properties
   on <body>; declaring them in CSS is what lets this page stand alone. Nothing
   here is maintained by hand — re-run scripts/build-preview.mjs instead. */
body {
${tokenDeclarations('light')}
}

html[data-theme='dark'] body {
${tokenDeclarations('dark')}
}`

// The layout reads --radius-container / --radius-control, which are BYWOOD
// tokens rather than DSH alias tokens and therefore are not in THEME_TOKENS.
// The skin declares them itself in :root; older builds did not, and in that case
// the page needs a stand-in or every mock surface renders with square corners.
// So the fallback is emitted only when the extracted skin is missing them, and
// it carries the design system's own values (v6.3: container 12, control 8,
// nested = minus 4px), never a guess.
const skinDeclaresRadius =
  skin.includes('--radius-container:') && skin.includes('--radius-control:')

const radiusFallbackSheet = `:root {
  --radius-container: 12px;
  --radius-control: 8px;
}`
const radiusStyle = skinDeclaresRadius
  ? '<!-- 圆角 token 由 SKIN 自己声明，这里不需要兜底。 -->'
  : `<style id="bywood-radius">
${radiusFallbackSheet}
</style>`

const layoutSheet = `/* Layout only: mock geometry, one sample page. Colours are read from
   --dsw-alias-* (never written here), radii only from the two radius tokens
   above or calc(... - 4px), spacing only from the 4/8/12/16/20/24/32 ladder. */
* { box-sizing: border-box; }
html, body { margin: 0; }
body {
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-secondary);
  font-family: var(--dsh-font-family-text, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', -apple-system, 'Segoe UI', sans-serif);
  font-size: 14px;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}
button { font: inherit; }

/* The sample's own control bar. It is not part of the mock UI and no skin
   selector matches it: its classes are pv-* plus a data-bw-preview-bar hook. */
[data-bw-preview-bar] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  height: 64px;
  padding: 0 24px;
  background: var(--dsw-alias-bg-layer-1);
  border-bottom: 1px solid var(--dsw-alias-border-l1);
}
.pv-bar-lead, .pv-bar-trail { display: flex; align-items: center; gap: 12px; min-width: 0; }
.pv-bar-mark { font-size: 14px; font-weight: 600; letter-spacing: 0.04em; color: var(--dsw-alias-label-primary); }
.pv-bar-sep { width: 1px; height: 16px; background: var(--dsw-alias-border-l1); }
.pv-bar-note { font-size: 13px; color: var(--dsw-alias-label-tertiary); }
.pv-bar-meta {
  font-family: var(--dsh-font-family-code, 'Cascadia Code', 'Consolas', monospace);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  color: var(--dsw-alias-label-dimmed);
}
.pv-switch {
  display: inline-flex;
  gap: 4px;
  padding: 4px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: var(--radius-control);
  background: var(--dsw-alias-bg-base);
}
.pv-switch button {
  height: 36px;
  padding: 0 16px;
  border: 0;
  border-radius: var(--radius-control);
  background: none;
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
  cursor: pointer;
}
.pv-switch button[aria-pressed='true'] {
  background: var(--dsw-alias-brand-primary);
  color: var(--dsw-alias-label-on-color);
}

/* 1440 desktop shell: 240 sidebar + fluid main + 320 right panel. */
.pv-app {
  display: grid;
  grid-template-columns: 240px minmax(0, 1fr) 320px;
  min-height: 1400px;
  max-width: 1440px;
  margin: 0 auto;
}
[data-slot='sidebar'] { min-width: 0; background: var(--dsw-specific-sidebar-fill); }
[data-slot='sidebar'] > div { display: flex; flex-direction: column; height: 100%; min-height: 0; }
.pv-brand { display: flex; align-items: center; gap: 12px; height: 64px; padding: 0 16px; }
.pv-sidebar-body { display: flex; flex-direction: column; gap: 16px; flex: 1; min-height: 0; padding: 12px 8px; }
.pv-sidebar-action button {
  width: 100%;
  height: 36px;
  padding: 0 12px;
  border-radius: var(--radius-control);
  font-size: 14px;
  text-align: left;
  cursor: pointer;
}
.pv-nav-group { display: flex; flex-direction: column; gap: 4px; }
.x-sectionLabel { padding: 4px 8px; }
.x-panelRow {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 40px;
  padding: 0 8px;
  border-radius: var(--radius-control);
  color: var(--dsw-alias-label-secondary);
}
.x-panelRow[aria-current='page'] {
  background: var(--dsw-alias-state-business-tertiary);
  color: var(--dsw-alias-state-business-primary);
  font-weight: 600;
}
.pv-dot {
  width: 6px;
  height: 6px;
  flex: none;
  border-radius: calc(var(--radius-control) - 4px);
  background: currentColor;
  opacity: 0.5;
}
.pv-session {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 40px;
  padding: 0 8px;
  border-radius: var(--radius-control);
  color: var(--dsw-alias-label-secondary);
  font-size: 14px;
  cursor: pointer;
}
.pv-session:hover { background: var(--dsw-alias-interactive-bg-hover); }
.pv-session .x-session-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.pv-hint {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 8px;
  color: var(--dsw-alias-label-dimmed);
  font-size: 12px;
}
.pv-sidebar-foot {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  border-top: 1px solid var(--dsw-alias-border-l1);
  color: var(--dsw-alias-label-tertiary);
}
.pv-avatar {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  flex: none;
  border-radius: calc(var(--radius-control) - 4px);
  background: var(--dsw-alias-state-business-tertiary);
  color: var(--dsw-alias-state-business-primary);
  font-size: 11px;
  font-weight: 600;
}
.pv-foot-stat { margin-left: auto; }

[data-slot='main'] { min-width: 0; display: flex; flex-direction: column; background: var(--dsw-alias-bg-base); }
.pv-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  height: 48px;
  padding: 0 20px;
  background: var(--dsw-alias-bg-layer-1);
}
.pv-crumb { font-size: 13px; color: var(--dsw-alias-label-tertiary); }
.pv-crumb b { color: var(--dsw-alias-label-primary); font-weight: 600; }
.pv-topbar-actions { display: flex; align-items: center; gap: 8px; }
.pv-btn {
  height: 32px;
  padding: 0 12px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: var(--radius-control);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font-size: 13px;
  cursor: pointer;
}
.pv-icon-btn {
  width: 32px;
  height: 32px;
  padding: 0;
  border: 0;
  border-radius: var(--radius-control);
  background: none;
  color: var(--dsw-alias-label-secondary);
  font-size: 14px;
  cursor: pointer;
}
[data-conversation-header] { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 12px 20px; }
.pv-conv-title { display: flex; align-items: baseline; gap: 8px; min-width: 0; }
.pv-conv-name { margin: 0; font-size: 16px; font-weight: 600; color: var(--dsw-alias-label-primary); }
[data-conversation-tabs] { display: flex; align-items: center; gap: 4px; }
[data-conversation-tabs] [role='tab'] {
  height: 32px;
  padding: 0 12px;
  border: 0;
  border-radius: var(--radius-control);
  background: none;
  font-size: 13px;
  cursor: pointer;
}
[data-conversation-tabs] [role='tab'][aria-selected='true'] { background: var(--dsw-alias-state-business-tertiary); }

[data-conversation-scroll] { display: flex; flex-direction: column; flex: 1; min-height: 0; overflow: hidden; }
.pv-content { width: 100%; max-width: 720px; margin: 0 auto; padding: 24px 32px 0; }
.pv-turn { display: flex; justify-content: flex-end; margin: 0 0 24px; }
[data-message-bubble] {
  max-width: 80%;
  padding: 8px 12px;
  border-radius: var(--radius-container);
  color: var(--dsw-alias-label-primary);
}
[data-chat-call-id] { margin: 16px 0 0; padding: 12px 16px; border-radius: var(--radius-container); }
.x-callHeader { margin: 0 0 8px; font-family: var(--dsh-font-family-code, 'Cascadia Code', 'Consolas', monospace); }
.pv-call-body { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; font-size: 13px; }
.x-fileLink { font-family: var(--dsh-font-family-code, 'Cascadia Code', 'Consolas', monospace); }
.x-summary, .x-diffAdded, .x-diffRemoved { font-size: 12px; }
[data-changed-files] { margin: 16px 0 0; border-radius: var(--radius-container); overflow: hidden; }
[data-changed-files] > .x-header {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 36px;
  padding: 0 12px;
  color: var(--dsw-alias-label-primary);
  font-size: 13px;
}
.pv-file-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  height: 32px;
  padding: 0 12px;
  border-top: 1px solid var(--dsw-alias-border-l1);
  font-size: 13px;
}
.pv-file-row code {
  font-family: var(--dsh-font-family-code, 'Cascadia Code', 'Consolas', monospace);
  font-size: 12px;
  color: var(--dsw-alias-label-secondary);
}
[data-terminal] { margin: 16px 0 0; padding: 12px 16px; border-radius: var(--radius-container); }
[data-terminal] .pv-term-body { margin: 0; padding: 0; border: 0; background: none; font: inherit; white-space: pre-wrap; }
.pv-content img {
  display: block;
  width: 100%;
  height: auto;
  margin: 0 0 8px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: calc(var(--radius-container) - 4px);
}

.pv-composer-wrap { padding: 0 32px 24px; }
[data-composer-card] {
  max-width: 720px;
  margin: 0 auto;
  padding: 12px 16px 8px;
  border-radius: var(--radius-container);
  background: var(--dsw-alias-bg-layer-1);
}
.pv-composer-editor { position: relative; padding: 4px 0 12px; }
[data-composer-placeholder] { position: absolute; left: 0; top: 4px; pointer-events: none; }
[data-composer-input] { min-height: 44px; outline: none; }
.pv-composer-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding-top: 8px;
  border-top: 1px solid var(--dsw-alias-border-l1);
}
.pv-chip {
  height: 28px;
  padding: 0 8px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: var(--radius-control);
  background: var(--dsw-alias-button-tool-bar-fill);
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  cursor: pointer;
}
[data-composer-stat] { margin-left: auto; }
[data-composer-stat] button {
  height: 28px;
  padding: 0 8px;
  border: 0;
  border-radius: var(--radius-control);
  background: none;
  cursor: pointer;
}
.pv-send { height: 32px; padding: 0 16px; border: 0; border-radius: var(--radius-control); font-size: 13px; font-weight: 600; cursor: pointer; }

[data-sidebar-right-panel] { min-width: 0; display: flex; flex-direction: column; }
[data-dockkit-strip] { display: flex; align-items: center; gap: 4px; height: 36px; padding: 0 8px; }
[data-dockkit-tab] {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 28px;
  padding: 0 8px;
  border-radius: calc(var(--radius-control) - 4px);
  cursor: pointer;
}
[data-dockkit-tab-title] { font-size: 13px; }
[data-dockkit-tab-close] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  border-radius: calc(var(--radius-control) - 4px);
  font-size: 12px;
}
[data-dockkit-caret] { width: 1px; height: 16px; flex: none; }
[data-dockkit-add-tab] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  margin-left: auto;
  border: 0;
  border-radius: calc(var(--radius-control) - 4px);
  background: none;
  font-size: 13px;
  cursor: pointer;
}
[data-dockkit-pane] { display: flex; flex-direction: column; flex: 1; min-height: 0; padding: 12px; }
[data-dockkit-float] { border-radius: calc(var(--radius-container) - 4px); overflow: hidden; }
.pv-float-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  height: 36px;
  padding: 0 12px;
  border-bottom: 1px solid var(--dsw-alias-border-l1);
}
.pv-float-dots { color: var(--dsw-alias-label-dimmed); }
[data-dockkit-float] pre { margin: 0; padding: 12px; font-size: 12px; line-height: 1.6; overflow: hidden; }

/* Floating-layer specimens: the same tokens laid out as a sheet row. */
.pv-specimens { max-width: 1440px; margin: 0 auto; padding: 32px; }
.pv-specimen-head { margin: 0 0 16px; }
.pv-specimen-heading { margin: 0 0 4px; font-size: 16px; font-weight: 600; color: var(--dsw-alias-label-primary); }
.pv-caption { margin: 0; font-size: 13px; color: var(--dsw-alias-label-tertiary); }
.pv-specimen-row { display: flex; align-items: flex-start; gap: 24px; }
.pv-specimen { display: flex; flex-direction: column; gap: 8px; }
.pv-specimen-note {
  margin: 0;
  font-family: var(--dsh-font-family-code, 'Cascadia Code', 'Consolas', monospace);
  font-size: 12px;
  color: var(--dsw-alias-label-dimmed);
}
[role='dialog'] {
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 400px;
  padding: 20px;
  border-radius: var(--radius-container);
}
.x-title, .x-content { margin: 0; }
.pv-dialog-actions { display: flex; justify-content: flex-end; gap: 8px; margin-top: 8px; }
.x-primary, .x-secondary {
  height: 36px;
  padding: 0 16px;
  border-radius: var(--radius-control);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}
[role='menu'] {
  display: flex;
  flex-direction: column;
  width: 240px;
  padding: 4px;
  border-radius: calc(var(--radius-container) - 4px);
}
[role='menuitem'], [role='option'] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-height: 32px;
  padding: 0 8px;
  border-radius: calc(var(--radius-control) - 4px);
  color: var(--dsw-alias-label-primary);
  cursor: pointer;
}
.pv-menu-sep { height: 1px; margin: 4px 0; border: 0; background: var(--dsw-alias-border-l1); }
.pv-kbd { font-size: 12px; color: var(--dsw-alias-label-tertiary); }
.pv-specimen-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 16px; width: 320px; }
/* The skin owns the tooltip and toast shape and paint (sections 24–25), so the
   sample only lays them out: a wrong radius or fill here could otherwise mask a
   wrong one in the stylesheet the user actually loads. */
[role='tooltip'] {
  padding: 8px 12px;
}
.x-toast {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  width: 100%;
  padding: 12px 16px;
}
.pv-toast-action { color: var(--dsw-alias-toast-action); font-weight: 600; }
.pv-foot {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 32px 32px;
  color: var(--dsw-alias-label-dimmed);
  font-size: 12px;
}`

// ── the page ────────────────────────────────────────────────────────────────

const bootstrapTheme = `(() => {
  // An explicit ?theme= wins over the remembered choice: that is what makes
  // scripts/shoot-preview.mjs's dark screenshot deterministic. Resolve it before
  // the first paint so neither mode flashes the other palette.
  const forced = new URLSearchParams(location.search).get('theme')
  let stored = null
  try { stored = localStorage.getItem('bywood.preview.theme') } catch (error) { stored = null }
  const theme = forced === 'dark' || forced === 'light' ? forced : stored === 'dark' ? 'dark' : 'light'
  document.documentElement.dataset.theme = theme
})()`

const wireThemeSwitch = `(() => {
  const root = document.documentElement
  const buttons = Array.from(document.querySelectorAll('[data-theme-set]'))
  const sync = () => {
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.themeSet === root.dataset.theme))
  }
  for (const button of buttons) {
    button.addEventListener('click', () => {
      root.dataset.theme = button.dataset.themeSet
      try { localStorage.setItem('bywood.preview.theme', root.dataset.theme) } catch (error) { /* file:// may refuse storage */ }
      sync()
    })
  }
  sync()
})()`

// Article code block: real entries from the extracted table, so the sample
// keeps showing current token names and values as the palette moves.
const snippetTokens = tokenNames.slice(0, 2)
const snippet = [
  '/* client.js → THEME_TOKENS → body 上的自定义属性 */',
  'body {',
  ...snippetTokens.map(name => `  ${name}: ${tokens[name].light};`),
  '}',
].join('\n')

// A flat placeholder "screenshot": encoded inline so the page stays one file.
const placeholderSvg = [
  '<svg xmlns="http://www.w3.org/2000/svg" width="720" height="140" viewBox="0 0 720 140">',
  '<rect width="720" height="140" fill="#F3F4F6"/>',
  '<rect width="240" height="140" fill="#FFFFFF"/>',
  '<rect x="16" y="20" width="112" height="8" fill="#1E5754"/>',
  '<rect x="16" y="40" width="176" height="5" fill="#C9CFD6"/>',
  '<rect x="16" y="53" width="144" height="5" fill="#C9CFD6"/>',
  '<rect x="16" y="76" width="160" height="20" fill="#E3EFEF"/>',
  '<rect x="264" y="20" width="200" height="9" fill="#1E5754"/>',
  '<rect x="264" y="42" width="392" height="5" fill="#C9CFD6"/>',
  '<rect x="264" y="55" width="360" height="5" fill="#C9CFD6"/>',
  '<rect x="264" y="78" width="440" height="42" fill="#FFFFFF" stroke="#E5E6EB"/>',
  '<rect x="280" y="92" width="120" height="5" fill="#1E5754"/>',
  '<rect x="280" y="104" width="300" height="5" fill="#C9CFD6"/>',
  '</svg>',
].join('')
const placeholderImage = `data:image/svg+xml;base64,${Buffer.from(placeholderSvg, 'utf8').toString('base64')}`

const page = `<!doctype html>
<html lang="zh-CN" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>芭梧 BYWOOD · 皮肤样张 v${manifest.version}</title>
<meta name="generator" content="scripts/build-preview.mjs">
<meta name="bywood-client-version" content="${clientVersion}">
<meta name="bywood-token-count" content="${tokenNames.length}">
<script>
${bootstrapTheme}
</script>
<style id="bywood-tokens">
${tokenSheet}
</style>
${radiusStyle}
<style id="bywood-skin">
${skin}
</style>
<style id="bywood-layout">
${layoutSheet}
</style>
</head>
<body>
<div data-bw-preview-bar>
  <div class="pv-bar-lead">
    <span class="pv-bar-mark">芭梧 BYWOOD</span>
    <span class="pv-bar-sep" aria-hidden="true"></span>
    <span class="pv-bar-note">皮肤样张 · 由 client.js 构建产物生成，无外部请求</span>
  </div>
  <div class="pv-bar-trail">
    <span class="pv-bar-meta">v${manifest.version} · ${tokenNames.length} tokens · skin ${(skinBytes / 1024).toFixed(1)} KB</span>
    <div class="pv-switch" role="group" aria-label="配色">
      <button type="button" data-theme-set="light" aria-pressed="true">浅色</button>
      <button type="button" data-theme-set="dark" aria-pressed="false">深色</button>
    </div>
  </div>
</div>

<div class="pv-app">
  <aside data-slot="sidebar" class="x-sidebarCol">
    <div>
      <div data-window-drag class="pv-brand">
        <span class="bw-icon" style="width:32px;height:32px">${brandMark}</span>
        <span class="bw-name"><span class="bw-name-cn">芭梧</span><span class="bw-name-en">BYWOOD</span></span>
      </div>
      <div class="pv-sidebar-body">
        <div data-slot="sidebar.session.action" class="pv-sidebar-action">
          <button type="button">新建会话</button>
        </div>
        <div class="pv-nav-group">
          <div class="x-sectionLabel">结构</div>
          <div class="x-panelRow" aria-current="page"><span class="pv-dot" aria-hidden="true"></span>会话</div>
          <div class="x-panelRow"><span class="pv-dot" aria-hidden="true"></span>工作区</div>
          <div class="x-panelRow"><span class="pv-dot" aria-hidden="true"></span>技能</div>
        </div>
        <div class="pv-nav-group">
          <div class="x-sectionLabel">今天</div>
          <div data-row-key="session:1" aria-selected="true" class="pv-session">
            <span class="x-session-title">设计系统换肤 · 样张</span>
            <span class="x-timestamp">12:04</span>
          </div>
          <div data-row-key="session:2" aria-selected="false" class="pv-session">
            <span class="x-session-title">色板映射核对</span>
            <span class="x-timestamp">11:18</span>
          </div>
          <div data-row-key="session:3" aria-selected="false" class="pv-session">
            <span class="x-session-title">桌面外壳与图标</span>
            <span class="x-timestamp">昨天</span>
          </div>
        </div>
        <div class="pv-hint"><kbd>Ctrl</kbd><kbd>K</kbd><span>搜索会话</span></div>
      </div>
      <div class="pv-sidebar-foot" aria-label="账号菜单">
        <span class="pv-avatar" aria-hidden="true">T</span><span>tangz</span><span class="pv-foot-stat">3 个项目</span>
      </div>
    </div>
  </aside>

  <main data-slot="main" class="x-centerCol">
    <header data-window-drag class="pv-topbar">
      <span class="pv-crumb">工作区 / <b>设计系统换肤</b></span>
      <div class="pv-topbar-actions">
        <button type="button" class="pv-icon-btn" aria-label="分享">↗</button>
        <button type="button" class="pv-btn">轨迹</button>
        <button type="button" class="pv-btn">新会话</button>
      </div>
    </header>

    <div data-conversation-header>
      <div class="pv-conv-title">
        <h2 class="pv-conv-name">设计系统换肤</h2>
        <span class="x-timestamp">2 小时前</span>
      </div>
      <div data-conversation-tabs role="tablist">
        <button type="button" role="tab" aria-selected="true">对话</button>
        <button type="button" role="tab" aria-selected="false">轨迹</button>
      </div>
    </div>

    <div data-conversation-scroll>
      <div data-conversation-content class="pv-content">
        <div class="pv-turn">
          <div data-message-bubble>把整个界面换成芭梧的设计系统，连 logo 一起。</div>
        </div>

        <h1>线上线：三档圆角，一套浮层</h1>
        <p>这一轮只做界面：${tokenNames.length} 个 <code>--dsw-alias-*</code> 别名 token 叠在 DSH 自带的两套主题之上，组件一行不改，只换颜色、形状与文字层级。</p>
        <p>v6.3 把载体分成两条线，DSH 的 Web 界面属于线上线——容器 12、控件 8、嵌一层减 4；浮层是不透明表面 + 1px 发丝线 + 2px 深青顶线；显示层换 BW Display，数字换 Archivo。</p>

        <h2>这一轮落地了什么</h2>
        <ul>
          <li>六档圆角收成三档：容器 12 / 控件 8 / 内件 4，通栏的条与表仍直角。</li>
          <li>显示层由衬线换成思源黑体 Black 子集，数字用 Archivo 等宽对齐。</li>
          <li>Toast 与提示换成深青底；其余浮层不透明、无阴影、无毛玻璃。</li>
          <li>四态有数：悬停 150ms、按下 100ms、焦点环 2px 偏移 3px。</li>
        </ul>

        <blockquote>
          <p>颜色只从 token 来，组件永远不需要判断浅色还是深色。</p>
        </blockquote>

        <h3>Token 与皮肤的分工</h3>
        <p>色板在 <code>ctx.theme.overrideTokens()</code> 里落成 CSS 变量，皮肤用<a href="#bywood-skin">发丝线与版式</a>接管 token 表达不了的部分：形状三档、显示层与数字、浮层定式、四态与动效。</p>

        <pre><code>${snippet}</code></pre>

        <table>
          <thead>
            <tr><th>层</th><th>token</th><th>用途</th></tr>
          </thead>
          <tbody>
            <tr><td>画布</td><td><code>--dsw-alias-bg-base</code></td><td>会话纸面</td></tr>
            <tr><td>表面</td><td><code>--dsw-alias-bg-layer-1</code></td><td>侧栏、浮层、编辑器</td></tr>
            <tr><td>形状</td><td><code>--radius-container</code></td><td>容器 12 / 控件 8 / 内件 4</td></tr>
          </tbody>
        </table>

        <hr>

        <img src="${placeholderImage}" alt="版面占位图：侧栏、会话纸面与右栏三列结构">

        <div data-chat-call-id data-call-status="success" class="pv-call">
          <div class="x-callHeader">apply_theme</div>
          <div class="pv-call-body">
            <span class="x-fileLink">client.js</span>
            <span class="x-summary">${tokenNames.length} 个 token 覆写</span>
            <span class="x-diffAdded">+128</span>
            <span class="x-diffRemoved">−64</span>
            <span class="x-timestamp">2.4s</span>
          </div>
        </div>

        <div data-changed-files>
          <div class="x-header">3 个文件已更改 <span class="x-added">+128</span><span class="x-deleted">−64</span></div>
          <div class="pv-file-row"><code>client.js</code><span class="x-added">+128</span></div>
          <div class="pv-file-row"><code>src/client.template.js</code><span class="x-deleted">−64</span></div>
        </div>

        <div data-terminal>
          <pre class="pv-term-body">$ node scripts/build.mjs
client.js written: ${Buffer.byteLength(client)} bytes, ${tokenNames.length} theme tokens
✓ placeholder check passed</pre>
        </div>
      </div>

      <div class="pv-composer-wrap">
        <div data-composer-card>
          <div class="pv-composer-editor">
            <div data-composer-placeholder>说说这一轮要推进什么</div>
            <div data-composer-input contenteditable="true" role="textbox" aria-label="输入消息" spellcheck="false"></div>
          </div>
          <div class="pv-composer-bar">
            <button type="button" class="pv-chip" aria-label="选择模型">DeepSeek V4 Flash</button>
            <button type="button" class="pv-chip" aria-label="访问模式：自动">自动</button>
            <div data-composer-stat><button type="button" aria-label="上下文已用 34%">34%</button></div>
            <button type="button" class="pv-send" aria-label="发送消息">发送</button>
          </div>
        </div>
      </div>
    </div>
  </main>

  <aside data-sidebar-right-panel>
    <div data-dockkit-strip>
      <div data-dockkit-tab aria-selected="true">
        <span data-dockkit-tab-title>文件</span>
        <span data-dockkit-tab-close aria-hidden="true">×</span>
      </div>
      <span data-dockkit-caret aria-hidden="true"></span>
      <div data-dockkit-tab aria-selected="false"><span data-dockkit-tab-title>终端</span></div>
      <span data-dockkit-caret aria-hidden="true"></span>
      <div data-dockkit-tab aria-selected="false"><span data-dockkit-tab-title>预览</span></div>
      <button type="button" data-dockkit-add-tab aria-label="新建面板">＋</button>
    </div>
    <div data-dockkit-pane>
      <div data-dockkit-float>
        <div class="pv-float-head">
          <span data-dockkit-float-title>终端 · 构建</span>
          <span class="pv-float-dots" aria-hidden="true">···</span>
        </div>
        <pre>$ node scripts/build-preview.mjs
docs/preview.html · 单文件 · 无外部请求
${tokenNames.length} tokens · skin ${(skinBytes / 1024).toFixed(1)} KB</pre>
      </div>
    </div>
  </aside>
</div>

<section class="pv-specimens">
  <div class="pv-specimen-head">
    <h2 class="pv-specimen-heading">浮层与反馈</h2>
    <p class="pv-caption">同一套 token 落在弹窗、菜单、tooltip 与 toast 上：发丝线成形，无投影、无磨砂。</p>
  </div>
  <div class="pv-specimen-row">
    <div class="pv-specimen">
      <div role="dialog" aria-modal="true" aria-labelledby="pv-dialog-title">
        <h2 class="x-title" id="pv-dialog-title">允许写入工作区？</h2>
        <div class="x-content">apply_theme 需要修改 <code>client.js</code> 与三个文档文件。批准后本次会话内不再询问。</div>
        <div class="pv-dialog-actions">
          <button type="button" class="x-secondary">仅本次</button>
          <button type="button" class="x-primary">允许写入</button>
        </div>
      </div>
      <p class="pv-specimen-note">role="dialog" · x-title / x-content / x-primary</p>
    </div>
    <div class="pv-specimen">
      <div role="menu" aria-label="会话操作">
        <div role="menuitem">复制会话 ID<span class="pv-kbd">Ctrl C</span></div>
        <div role="menuitem">在新窗口打开</div>
        <div role="menuitem">归档会话</div>
        <hr class="pv-menu-sep">
        <div role="option" aria-selected="true">默认模型 · DeepSeek V4 Flash</div>
      </div>
      <p class="pv-specimen-note">role="menu" · menuitem × 3 · option[aria-selected]</p>
    </div>
    <div class="pv-specimen pv-specimen-stack">
      <div role="tooltip">发送消息（Enter）</div>
      <div class="x-toast"><span>client.js 已重新生成</span><span class="pv-toast-action">查看</span></div>
      <p class="pv-specimen-note">role="tooltip" · x-toast</p>
    </div>
  </div>
</section>

<footer class="pv-foot">
  <span>由 scripts/build-preview.mjs 生成：THEME_TOKENS ${tokenNames.length} 个 · SKIN ${skinChars} 字符 · client VERSION ${clientVersion}。请勿手改。</span>
  <span>html[data-theme] 切换浅深；?theme=dark 供截图脚本使用。</span>
</footer>

<script>
${wireThemeSwitch}
</script>
</body>
</html>
`

// ── self-check & write ──────────────────────────────────────────────────────
// The sample is only useful while these hooks survive an edit: each one is a
// selector the skin relies on, so a silent typo here would give a prettier
// page that no longer proves the skin works.
const REQUIRED_HOOKS = [
  'data-slot="sidebar"',
  'data-slot="sidebar.session.action"',
  'data-window-drag',
  'class="bw-icon"',
  'class="bw-name"',
  'bw-name-cn',
  'bw-name-en',
  'class="x-sectionLabel"',
  'class="x-panelRow"',
  'data-row-key="session:1"',
  'class="x-session-title"',
  'class="x-timestamp"',
  'data-conversation-header',
  'data-conversation-tabs',
  'data-conversation-scroll',
  'data-conversation-content',
  'data-message-bubble',
  'data-chat-call-id',
  'data-call-status="success"',
  'data-changed-files',
  'data-terminal',
  'data-composer-card',
  'data-composer-placeholder',
  'data-composer-input',
  'data-composer-stat',
  'aria-label="发送消息"',
  'data-sidebar-right-panel',
  'data-dockkit-strip',
  'data-dockkit-tab',
  'data-dockkit-tab-close',
  'data-dockkit-add-tab',
  'data-dockkit-pane',
  'data-dockkit-float',
  'data-dockkit-float-title',
  '<main data-slot="main"',
  'role="dialog"',
  'class="x-title"',
  'class="x-content"',
  'class="x-primary"',
  'role="menu"',
  'role="menuitem"',
  'role="option"',
  'role="tooltip"',
  'class="x-toast"',
  'data-bw-preview-bar',
]
const missingHooks = REQUIRED_HOOKS.filter(hook => !page.includes(hook))
if (missingHooks.length > 0) {
  throw new Error(`preview markup lost these skin hooks: ${missingHooks.join(', ')}`)
}

writeFileSync(join(ROOT, 'docs', 'preview.html'), page)
console.log(
  `preview.html written: ${Buffer.byteLength(page)} bytes ` +
  `(${tokenNames.length} tokens, skin ${skinChars} chars / ${skinBytes} bytes, ` +
  `client v${clientVersion}, package v${manifest.version})`,
)
console.log(
  skinDeclaresRadius
    ? 'radius: --radius-container / --radius-control come from the extracted skin'
    : 'radius: skin has no radius tokens, emitted the BYWOOD v6.3 fallback (container 12 / control 8)',
)
