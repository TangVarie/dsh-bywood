// 组装浏览器半 client.js：颜色映射 + 皮肤样式表 + 内联标志 + 模板。
//
//   docs/palette.json      色板（设计系统 v7.1 的 screen 节）
//   src/dsh-tokens.mjs     色板 → DSH 的 --dsw-* 变量，和皮肤自用的 --bw-* 变量
//   src/tokens.css         颜色以外的数值：字、圆角、动效
//   styles/components.css  变量表达不了的组件层
//   src/client.template.js 品牌位与安装函数
//
// 改完任何一个都要重跑：node scripts/build.mjs
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { skinColors, themeTokens } from '../src/dsh-tokens.mjs'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const read = name => readFileSync(join(ROOT, name), 'utf8')

const manifest = JSON.parse(read('package.json'))
const palette = JSON.parse(read('docs/palette.json'))
const branding = JSON.parse(read('.svg-literal.json'))
const tokens = themeTokens(palette)

const fontUrl = file => 'url(data:font/woff2;base64,' +
  readFileSync(join(ROOT, 'src/assets/fonts', file)).toString('base64') + ") format('woff2')"

/**
 * 两个字体都内嵌，浏览器半不走网络。BW Display 只含页面写死的那几个字
 * （空会话封面那句话），改文案要重新取字；Archivo 只含 ASCII，用在数字上。
 */
const FACES = `
@font-face {
  font-family: 'BW Display';
  src: ${fontUrl('display.woff2')};
  font-weight: 900;
  font-display: block;
}
@font-face {
  font-family: 'Archivo';
  src: ${fontUrl('archivo.woff2')};
  font-weight: 100 900;
  font-stretch: 62% 125%;
  font-display: swap;
}
`

/** 山形的四条弧带，从上到下各做一张遮罩，给「正在工作」的指示用。 */
const bands = branding.markPath.split(/(?=M)/).filter(Boolean)
if (bands.length !== 4) throw new Error(`标志应有 4 条弧带，取到 ${bands.length} 条`)
const [, , markWidth, markHeight] = branding.markViewBox.split(' ')
const bandVariables = ':root {\n' + bands.map((d, index) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${markWidth} ${markHeight}"><path d="${d}"/></svg>`
  return `  --bw-band-${index + 1}: url("data:image/svg+xml,${encodeURIComponent(svg)}");`
}).join('\n') + '\n}\n'

/**
 * DSH 的类名是 `<哈希>_<组件里的名字>`。样式里写 :local(名字)，这里展开成只认完整名字的
 * 属性选择器：:local(tag) 不会碰到 toolTag，也不会碰到 tagList。
 */
const expandLocal = css => css.replace(/:local\(([\w-]+)\)/g, (_, name) =>
  `:is([class$='_${name}'], [class*='_${name} '])`)

const skin = [
  FACES,
  skinColors(palette),
  bandVariables,
  read('src/tokens.css'),
  expandLocal(read('styles/components.css')),
].join('\n')
if (/[`\\]|\$\{/.test(skin)) throw new Error('皮肤样式表里有反引号、反斜杠或 ${，塞不进模板字符串')

const svg = {
  iconViewBox: branding.iconViewBox,
  iconMarkBody: branding.iconMarkBody,
  markViewBox: branding.markViewBox,
  horizontalViewBox: branding.horizontalViewBox,
  markPath: branding.markPath,
  wordmarkPath: branding.wordmarkPath,
  wPath: branding.wPath,
}

const fills = {
  __THEME_TOKENS__: JSON.stringify(tokens, null, 2),
  __BRAND_SVG__: JSON.stringify(svg, null, 2),
  __ICON_SVG__: JSON.stringify(read('src/assets/icon.svg').trim()),
  __BYWOOD_VERSION__: manifest.version,
  __SKIN__: skin,
}
let output = read('src/client.template.js')
for (const [name, value] of Object.entries(fills)) {
  if (output.split(name).length !== 2) throw new Error(`模板里 ${name} 应当只出现一次`)
  output = output.replace(name, () => value)
}

writeFileSync(join(ROOT, 'client.js'), output)
console.log(`client.js：${(output.length / 1024).toFixed(0)} KB，${Object.keys(tokens).length} 个主题变量`)
