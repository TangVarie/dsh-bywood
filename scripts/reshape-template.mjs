// One-off: reshape src/client.template.js for the Gemini/Antigravity skin.
//   - the SKIN literal becomes a __SKIN__ placeholder (build.mjs inlines
//     src/tokens.css + styles/components.css there)
//   - the editorial hero plate becomes a plain lockup
//   - the BYWOOD material / running-mark installers are dropped (the spec
//     leaves menu blur alone and paints the working indicator as a spectrum bar)
import { readFileSync, writeFileSync } from 'node:fs'

const FILE = 'src/client.template.js'
let text = readFileSync(FILE, 'utf8')
const before = text.length

const must = (ok, what) => { if (!ok) throw new Error('pattern not found: ' + what) }

// 1. SKIN literal -> placeholder
const skinStart = text.indexOf('const SKIN = `')
must(skinStart !== -1, 'SKIN start')
const skinEnd = text.indexOf('`\n', skinStart + 'const SKIN = `'.length)
must(skinEnd !== -1, 'SKIN end')
text = text.slice(0, skinStart) + 'const SKIN = `__SKIN__`' + text.slice(skinEnd + 1)

// 2. MATERIAL_TOKENS block
text = text.replace(/\n    \/\*\*\n     \* The two theme tokens that carry overlay materials[\s\S]*?\n    \]\n/, '\n')

// 3. ICON_FIELD / ICON_MARK / FIELD_TINT constants (the icon field now reads --ui-accent)
text = text.replace(/\n    \/\*\* App-icon field and the mark colour on it[^\n]*\n[^\n]*\n[^\n]*\n/, '\n')
text = text.replace(/\n    \/\*\*\n     \* BYWOOD field teal \(palette logoMark\)[\s\S]*?\n     \*\/\n    const FIELD_TINT = '__FIELD_TINT__'\n/, '\n')

// 4. Hero plate -> lockup
const heroStart = text.indexOf('    function BywoodHero() {')
must(heroStart !== -1, 'BywoodHero')
const heroEnd = text.indexOf('\n    }\n', heroStart)
must(heroEnd !== -1, 'BywoodHero end')
const hero = `    function BywoodHero() {
      return h('div', { className: 'bw-hero' },
        h('div', { className: 'bw-hero-wordmark' },
          h(BywoodWordmark, { height: 56 })),
        h(BywoodName, {}))
    }`
text = text.slice(0, heroStart) + hero + text.slice(heroEnd + '\n    }'.length)

// 5. installMaterials + installRunningMark
text = text.replace(/\n    \/\*\*\n     \* Neutralise every overlay material[\s\S]*?\n    \}\n\n    \/\*\*\n     \* The running indicator used to be a pixel whale[\s\S]*?\n    \}\n/, '\n')

// 6. their ctx.effect calls
text = text.replace(/\n        ctx\.effect\(installMaterials, 'bywood: overlay materials'\)/, '')
text = text.replace(/\n        ctx\.effect\(installRunningMark, 'bywood: running mark'\)/, '')

must(!text.includes('installMaterials'), 'installMaterials left')
must(!text.includes('installRunningMark'), 'installRunningMark left')
must(!text.includes('MATERIAL_TOKENS'), 'MATERIAL_TOKENS left')
must(!text.includes('ICON_FIELD'), 'ICON_FIELD left')
must(!text.includes('FIELD_TINT'), 'FIELD_TINT left')

writeFileSync(FILE, text)
console.log(`template reshaped: ${before} -> ${text.length} bytes`)
