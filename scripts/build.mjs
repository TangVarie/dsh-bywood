// Assemble the BYWOOD client half: theme-token table + inline brand SVGs + skin.
//
// Layers (SKILL.md §5.2):
//   1. colours  — src/dsh-token-map.json (the Gemini/Antigravity mapping), with
//                 the accent roles swapped for BYWOOD's own teal / ochre
//   2. fonts + non-colour variables — src/tokens.css and styles/components.css,
//                 inlined into one plugin stylesheet; the two Google Sans faces
//                 travel as data URLs because the client half has no asset route
//   3. the few components tokens cannot express — styles/components.css
//
// Run `node scripts/build.mjs` after editing the template, the palette, the
// token map or either stylesheet. `node scripts/check-style.mjs styles` must
// report zero errors before a build is installed.
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const read = name => readFileSync(join(ROOT, name), 'utf8')
const write = (name, text) => writeFileSync(join(ROOT, name), text)

const manifest = JSON.parse(read('package.json'))
const palette = JSON.parse(read('docs/palette.json'))
const L = palette.screen.light
const D = palette.screen.dark
const v = (light, dark) => ({ light, dark })

/** BYWOOD key colours: the only roles that do not come from the spec's map. */
const KEY = {
  primary: v(L.primary, D.primary),               // #1E5754 / #6AC1BD
  primaryDark: v(L.primaryDark, D.primaryDark),   // hover / pressed
  accent: v(L.accent, D.accent),                  // #B8502F / #D97E55
  tintPrimary: v(L.tintPrimary, D.tintPrimary),   // #E3EFEF / #163B39
  tintAccent: v(L.tintAccent, D.tintAccent),
  fieldBrand: v(L.fieldBrand, L.fieldBrand),      // #7ED1CD logo teal, as a field
  onPrimary: v(L.onPrimary, D.onPrimary),
}

/** Spec roles used by the tokens the spec's map does not cover. */
const ROLE = {
  shell: v('#f7f8fa', '#111315'),
  surface: v('#ffffff', '#181a1d'),
  bright: v('#ffffff', '#1f2328'),
  dim: v('#f2f4f7', '#22262c'),
  bubble: v('#ffffff', '#20242a'),
  onSurface: v('#000000', '#e6e6e6'),
  variant: v('rgb(0 0 0 / 0.55)', 'rgb(255 255 255 / 0.55)'),
  disabled: v('rgb(0 0 0 / 0.38)', 'rgb(230 230 230 / 0.38)'),
  hover: v('rgb(0 0 0 / 0.08)', 'rgb(230 230 230 / 0.08)'),
  pressed: v('rgb(0 0 0 / 0.12)', 'rgb(230 230 230 / 0.12)'),
  line2: v('rgb(0 0 0 / 0.08)', 'rgb(255 255 255 / 0.12)'),
  line3: v('rgb(0 0 0 / 0.08)', 'rgb(255 255 255 / 0.12)'),
  line4: v('rgb(0 0 0 / 0.12)', 'rgb(255 255 255 / 0.16)'),
  inverse: v('#303030', '#e3e3e3'),
  inverseOn: v('#f2f2f2', '#303030'),
  codeSurface: v('#141414', '#171717'),
  positive: v('#008052', '#0ebc5f'),
  positiveContainer: v('#daf9d4', '#002220'),
  warn: v('#9a4600', '#e86e00'),
  warnContainer: v('#ffede1', '#753403'),
  error: v('#de2d29', '#ff4c45'),
  errorContainer: v('#ffdeec', '#3c0202'),
  done: v('#7438d2', '#ad72ff'),
}

/** Accent roles: the spec's blue becomes BYWOOD teal / ochre. */
const KEY_OVERRIDES = {
  '--dsw-alias-brand-primary': KEY.primary,
  '--dsw-alias-brand-primary-new-colorprimary-new-color': KEY.primary,
  '--dsw-alias-brand-accent': KEY.accent,
  '--dsw-alias-button-primary-fill': KEY.primary,
  '--dsw-alias-button-primary-hover': KEY.primaryDark,
  '--dsw-alias-button-primary-dimmed': KEY.tintPrimary,
  '--dsw-alias-button-info-fill': KEY.primary,
  '--dsw-alias-button-info-hover': KEY.primaryDark,
  '--dsw-alias-state-business-primary': KEY.primary,
  '--dsw-alias-state-business-tertiary': KEY.tintPrimary,
  '--dsw-alias-link': KEY.accent,
  '--dsw-alias-border-selected': KEY.primary,
  '--dsw-alias-label-primary-bluish': KEY.primary,
  '--dsw-alias-specific-sidebar-nav-item-active-accent': KEY.tintPrimary,
  '--dsw-specific-sidebar-nav-item-active-accent': KEY.tintPrimary,
  '--dsw-specific-sidebar-nav-item-active': KEY.tintPrimary,
  '--dsw-specific-sidebar-right-flash': KEY.primary,
  '--dsw-alias-trajectory-accent': KEY.primary,
  '--dsw-alias-interactive-bg-active': KEY.tintPrimary,
  '--dsw-alias-button-ghost-active-fill': KEY.tintPrimary,
  '--dsw-alias-bg-document-selection': KEY.tintPrimary,
  '--dsw-specific-bubble-highlight': KEY.tintPrimary,
  '--dsw-alias-label-deep-diving': KEY.primary,
  '--dsw-alias-label-deep-diving-shimmer': KEY.tintPrimary,
  '--dsw-alias-code-diff-added': KEY.tintPrimary,
  '--dsw-alias-file-diff-added-bg': KEY.tintPrimary,
  '--dsw-alias-file-diff-added-gutter': KEY.tintPrimary,
  '--dsw-alias-file-diff-added-marker': KEY.primary,
  '--dsw-alias-chart-messages': KEY.primary,
  '--dsw-alias-chart-tools': KEY.accent,
}

/** Tokens the spec's map does not list; every value is a spec role or a key colour. */
const EXTRA = {
  '--dsw-alias-bg-base': ROLE.surface,
  /* 设置类卡片的描边：DSH 默认走 border-l4（0.12），比全站发丝线重一档，统一到 0.08 */
  '--dsw-alias-settings-card-stroke': v('rgb(0 0 0 / 0.08)', 'rgb(255 255 255 / 0.10)'),
  /* 旧版阴影刻度：toast、hovercard、审批卡仍在用，改成零偏移大模糊 */
  '--dsw-shadow-lv1': v('0 0 12px 0 rgb(0 0 0 / 0.04)', '0 0 12px 0 rgb(0 0 0 / 0.30)'),
  '--dsw-shadow-lv2': v('0 0 20px 0 rgb(0 0 0 / 0.08)', '0 0 20px 0 rgb(0 0 0 / 0.40)'),
  '--dsw-shadow-lv3': v('0 0 24px 0 rgb(0 0 0 / 0.12)', '0 0 24px 0 rgb(0 0 0 / 0.50)'),
  /* 终端状态/错误条读的是这个未定义的名字，补成陷下面 */
  '--dsw-alias-bg-l2': ROLE.dim,
  /* JSON 树：DSH 写死了 Google 的蓝紫红，换成明暗都可读的中性高亮色 */
  '--dsw-alias-json-tree-icon': v('#808080', '#808080'),
  '--dsw-alias-json-tree-keyword': v('#3186ff', '#3186ff'),
  '--dsw-alias-json-tree-number': v('#3186ff', '#3186ff'),
  '--dsw-alias-json-tree-property': v('#7372fe', '#7372fe'),
  '--dsw-alias-json-tree-punctuation': v('#202124', '#e6e6e6'),
  '--dsw-alias-json-tree-string': v('#2a9c00', '#7ed71e'),
  '--dsw-alias-onboarding-accent': v('#1E5754', '#6AC1BD'),
  '--dsw-alias-bg-layer-1': ROLE.bright,
  '--dsw-alias-bg-layer-2': ROLE.bright,
  '--dsw-alias-bg-layer-3': ROLE.bright,
  '--dsw-alias-bg-module-platform': ROLE.dim,
  '--dsw-alias-bg-multi-select': ROLE.dim,
  '--dsw-alias-bg-overlay': ROLE.dim,
  '--dsw-alias-card-fill': ROLE.bright,
  '--dsw-alias-card-fill-hover': ROLE.dim,
  '--dsw-alias-interactive-bg-hover-solid': ROLE.dim,
  '--dsw-alias-markdown-inline-code': ROLE.dim,
  '--dsw-specific-sidebar-fill': ROLE.shell,
  '--dsw-specific-bubble': ROLE.bubble,
  '--dsw-specific-selector': ROLE.dim,
  '--dsw-specific-tip': ROLE.dim,
  '--dsw-alias-bg-mask-1': v('rgb(18 19 23 / 0.36)', 'rgb(0 0 0 / 0.55)'),
  '--dsw-linear-gradient-think': v(
    'linear-gradient(180deg, #ffffff 20.19%, rgb(255 255 255 / 0) 100%)',
    'linear-gradient(180deg, #181a1d 20.19%, rgb(24 26 29 / 0) 100%)',
  ),
  '--dsw-linear-think-select': v(
    'linear-gradient(180deg, #f2f4f7 20.19%, rgb(242 244 247 / 0) 100%)',
    'linear-gradient(180deg, #22262c 20.19%, rgb(34 38 44 / 0) 100%)',
  ),
  '--dsw-alias-bg-skeleton': ROLE.hover,
  '--dsw-alias-card-tile-fill': ROLE.dim,
  '--dsw-alias-label-on-color': v('#ffffff', '#0f0f0f'),
  '--dsw-alias-label-document-preview': ROLE.variant,
  '--dsw-alias-markdown-placeholder': ROLE.disabled,
  '--dsw-alias-border-inverted': ROLE.line2,
  '--dsw-alias-border-inverted2': ROLE.line2,
  '--dsw-alias-border-l2-darkmode-thin': ROLE.line2,
  '--dsw-alias-interactive-bg-hover-danger': ROLE.warnContainer,
  '--dsw-alias-turn-trigger-bg': ROLE.dim,
  '--dsw-alias-turn-trigger-bg-hover': ROLE.hover,
  '--dsw-alias-brand-primary-invert': KEY.onPrimary,
  '--dsw-alias-button-elevated-fill': ROLE.bright,
  '--dsw-alias-button-floating-fill': ROLE.bright,
  '--dsw-alias-button-floating-hover': ROLE.dim,
  '--dsw-alias-button-ghost-active-hover': ROLE.hover,
  '--dsw-alias-button-ghost-active-border': ROLE.line3,
  '--dsw-alias-button-contrast-fill': ROLE.onSurface,
  '--dsw-alias-button-tool-bar-fill': ROLE.hover,
  '--dsw-alias-button-tool-bar-hover': ROLE.dim,
  '--dsw-alias-button-tool-bar-fill-invisible': ROLE.hover,
  '--dsw-alias-switch-thumb': ROLE.bright,
  '--dsw-menu-surface-fill': ROLE.bright,
  '--dsw-alias-menu-group-header-fill': ROLE.bright,
  '--dsw-specific-menu': ROLE.bright,
  '--dsw-alias-menu-icon': ROLE.variant,
  '--dsw-specific-login-input': ROLE.bright,
  '--dsw-alias-markdown-code-block': ROLE.codeSurface,
  '--dsw-alias-markdown-code-block-banner': ROLE.codeSurface,
  '--dsw-alias-markdown-code-segment-selected': ROLE.bright,
  '--dsw-alias-markdown-code-segment-unselected': ROLE.dim,
  '--dsw-alias-markdown-tag': ROLE.hover,
  '--dsw-alias-markdown-citation': ROLE.dim,
  '--dsw-alias-bg-document-preview': ROLE.surface,
  '--dsw-specific-sidebar-glass-fill': ROLE.shell,
  '--dsw-specific-sidebar-glass-hover': ROLE.dim,
  '--dsw-specific-sidebar-glass-collapsed-fill': ROLE.shell,
  '--dsw-specific-sidebar-glass-collapsed-hover': ROLE.dim,
  '--dsw-specific-sidebar-tint': ROLE.shell,
  '--dsw-specific-sidebar-wash-top': ROLE.shell,
  '--dsw-specific-sidebar-wash-bottom': ROLE.shell,
  '--dsw-specific-sidebar-wash-top-clear': ROLE.shell,
  '--dsw-specific-sidebar-wash-bottom-clear': ROLE.shell,
  '--dsw-alias-state-success-secondary': ROLE.positive,
  '--dsw-alias-state-success-tertiary': ROLE.positiveContainer,
  '--dsw-alias-state-warn-secondary': ROLE.warn,
  '--dsw-alias-state-warn-tertiary': ROLE.warnContainer,
  '--dsw-alias-state-error-secondary': ROLE.error,
  '--dsw-alias-state-idle-primary': ROLE.line4,
  '--dsw-alias-toast-action': ROLE.inverseOn,
  '--dsw-alias-hovercard-bg': ROLE.inverse,
  '--dsw-alias-hovercard-label-primary': ROLE.inverseOn,
  '--dsw-alias-hovercard-label-secondary': ROLE.inverseOn,
  '--dsw-alias-hovercard-label-tertiary': ROLE.inverseOn,
  '--dsw-alias-hovercard-state-done': ROLE.inverseOn,
  '--dsw-alias-hovercard-state-error': ROLE.error,
  '--dsw-alias-illustration-background': ROLE.surface,
  '--dsw-alias-illustration-surface': ROLE.dim,
  '--dsw-alias-illustration-backing': ROLE.line3,
  '--dsw-alias-illustration-detail': ROLE.disabled,
  '--dsw-alias-illustration-shadow': ROLE.dim,
  '--dsw-alias-illustration-inset': ROLE.dim,
  '--dsw-alias-label-shimmer': ROLE.hover,
  '--dsw-alias-code-diff-deleted': ROLE.errorContainer,
  '--dsw-alias-file-diff-deleted-bg': ROLE.errorContainer,
  '--dsw-alias-file-diff-deleted-gutter': ROLE.errorContainer,
  '--dsw-alias-file-diff-deleted-marker': ROLE.error,
  '--dsw-alias-chart-system': ROLE.variant,
  '--dsw-specific-file-upload-track': ROLE.line2,
  '--dsw-specific-guide-hero': ROLE.dim,
  '--dsw-specific-input-major': ROLE.bright,
}

const specMap = JSON.parse(read('src/dsh-token-map.json'))
const tokens = { ...specMap, ...EXTRA, ...KEY_OVERRIDES }
for (const [name, pair] of Object.entries(tokens)) {
  if (pair === null || typeof pair !== 'object' || !('light' in pair) || !('dark' in pair)) {
    throw new Error(`token ${name} must be a { light, dark } pair`)
  }
}

const branding = JSON.parse(read('.svg-literal.json'))
const svg = {
  iconViewBox: branding.iconViewBox,
  iconMarkBody: branding.iconMarkBody,
  bandsViewBox: branding.bandsViewBox,
  bandsBody: branding.bandsBody,
  markViewBox: branding.markViewBox,
  markBody: branding.markBody,
  horizontalViewBox: branding.horizontalViewBox,
  markPath: branding.markPath,
  wordmarkPath: branding.wordmarkPath,
  wPath: branding.wPath,
}

const fontUrl = file => 'url(data:font/woff2;base64,' +
  readFileSync(join(ROOT, 'src/assets/fonts', file)).toString('base64') + ") format('woff2')"

/**
 * The two faces the style runs on, embedded because the client half must not
 * reach the network. Flex is the spec's trimmed Latin subset: wght 280–560,
 * wdth 92–100, ROND 0–100, opsz 12–42. Code carries its own weight axis.
 */
const FACES = `
@font-face {
  font-family: 'Google Sans Flex';
  src: ${fontUrl('google-sans-flex.woff2')};
  font-weight: 280 560;
  font-stretch: 92% 100%;
  font-display: swap;
}
@font-face {
  font-family: 'Google Sans Code';
  src: ${fontUrl('google-sans-code.woff2')};
  font-weight: 100 900;
  font-display: swap;
}
`

const skin = FACES + '\n' + read('src/tokens.css') + '\n' + read('styles/components.css')

const template = read('src/client.template.js')
const PLACEHOLDERS = ['__THEME_TOKENS__', '__BRAND_SVG__', '__ICON_SVG__', '__BYWOOD_VERSION__', '__SKIN__']
const output = template
  .replace('__THEME_TOKENS__', JSON.stringify(tokens, null, 2))
  .replace('__BRAND_SVG__', JSON.stringify(svg, null, 2))
  .replace('__ICON_SVG__', JSON.stringify(read('src/assets/icon.svg').replace(/^BOM|^\uFEFF/, '').trim()))
  .replace('__BYWOOD_VERSION__', manifest.version)
  .replace('__SKIN__', skin)

const leftover = PLACEHOLDERS.filter(name => output.includes(name))
if (leftover.length > 0) {
  throw new Error('template placeholders left unreplaced: ' + leftover.join(', '))
}

write('client.js', output)
console.log(`client.js written: ${output.length} bytes, ${Object.keys(tokens).length} theme tokens, 2 embedded faces`)
