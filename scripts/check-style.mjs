#!/usr/bin/env node
// 样式自检，零依赖。退出码：有问题为 1。
//
//   node scripts/check-style.mjs                 按设计系统 v7.1 的几条硬规矩扫一遍
//   node scripts/check-style.mjs --dsh <目录>     再核对皮肤用到的类名、变量在这一版 DSH 里还在不在
//                                                （目录里要有 dsh-client-ui-* 这些包，例如
//                                                 <DSH 安装目录>/node_modules/@deepseek-ai）
//
// 确有理由的例外，在那一行末尾写注释，以「ok:」开头说明原因。
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import { themeTokens } from '../src/dsh-tokens.mjs'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const SHEETS = ['src/tokens.css', 'styles/components.css']
const FONT_SIZES = new Set([12, 14, 16, 24, 32])

const problems = []
const report = (file, line, message) => problems.push(`${file}:${line}  ${message}`)

/** 每条声明一行一行地看；这两份样式表都是一条声明占一行或几行、以分号结尾。 */
function* declarations(text) {
  const bare = text.replace(/\/\*[\s\S]*?\*\//g, comment => comment.replace(/[^\n]/g, ' '))
  const pattern = /(?<=[{;\s])(-{0,2}[a-z][\w-]*)\s*:\s*([^;{}]+);/g
  const lines = text.split('\n')
  for (const match of bare.matchAll(pattern)) {
    const line = bare.slice(0, match.index).split('\n').length
    if (/\/\* ok: /.test(lines[line - 1])) continue
    yield { line, prop: match[1], value: match[2].trim().replace(/\s+/g, ' ') }
  }
}

for (const file of SHEETS) {
  for (const { line, prop, value } of declarations(readFileSync(join(ROOT, file), 'utf8'))) {
    const literal = value.replace(/var\([^()]*\)/g, '')
    if (/#[0-9a-f]{3,8}\b|\b(rgba?|hsla?|oklch|color-mix)\(/i.test(literal)) report(file, line, `${prop} 写了颜色字面量，改用 --bw-* 或 --dsw-*`)
    if (/gradient\(/.test(value)) report(file, line, `${prop} 用了渐变`)
    if (/!important/.test(value)) report(file, line, `${prop} 用了 !important`)
    if (/url\(\s*["']?https?:/i.test(value)) report(file, line, `${prop} 引用了远程地址，资源必须内嵌`)
    if (/filter$/.test(prop) && value !== 'none') report(file, line, `${prop}：不用模糊和滤镜`)
    if (prop === 'box-shadow' && value !== 'none') report(file, line, `box-shadow：没有投影；焦点框写 /* ok: 焦点框 */`)
    if (/^border-(left|right|inline-start|inline-end)(-width|-color)?$/.test(prop) && !/^(0|none|transparent)$/.test(value)) report(file, line, `${prop}：不给某一边单独加粗上色`)
    if (prop.endsWith('radius') && !prop.startsWith('--') && !/^(0|var\(--dsw-radius-\w+\))$/.test(value)) report(file, line, `${prop}: ${value}，圆角只读 --dsw-radius-*`)
    if (prop === 'font-size' || /^--dsw-font-.*font-size$/.test(prop)) {
      const size = value.match(/^(\d+(?:\.\d+)?)px$/)
      if (size && !FONT_SIZES.has(Number(size[1]))) report(file, line, `字号 ${size[1]}px 不在 12 / 14 / 16 / 24 / 32 里`)
    }
  }
}

const dsh = process.argv.includes('--dsh') ? process.argv[process.argv.indexOf('--dsh') + 1] : undefined
if (dsh !== undefined) {
  if (!existsSync(dsh)) { console.error(`找不到 ${dsh}`); process.exit(2) }
  const sources = []
  const walk = dir => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      if (entry.name === 'node_modules' || entry.name === 'lib') continue
      const path = join(dir, entry.name)
      if (entry.isDirectory()) walk(path)
      else if (/\.(css|tsx?|html)$/.test(entry.name)) sources.push(readFileSync(path, 'utf8'))
    }
  }
  for (const name of readdirSync(dsh)) if (name.startsWith('dsh')) walk(join(dsh, name))
  const all = sources.join('\n')
  if (sources.length === 0) { console.error(`${relative('.', dsh)} 里没有 DSH 的界面源码`); process.exit(2) }

  const css = SHEETS.map(file => readFileSync(join(ROOT, file), 'utf8')).join('\n')
  for (const name of new Set([...css.matchAll(/:local\(([\w-]+)\)/g)].map(match => match[1]))) {
    if (!new RegExp(`\\.${name}(?![\\w-])`).test(all)) problems.push(`类名 .${name} 在这一版 DSH 里没有了`)
  }
  for (const name of new Set([...css.matchAll(/\[(data-[\w-]+)/g)].map(match => match[1]))) {
    if (name !== 'data-theme' && !all.includes(name)) problems.push(`属性 ${name} 在这一版 DSH 里没有了`)
  }
  const tokens = Object.keys(themeTokens(JSON.parse(readFileSync(join(ROOT, 'docs/palette.json'), 'utf8'))))
  for (const name of tokens) if (!new RegExp(`${name}(?![\\w-])`).test(all)) problems.push(`变量 ${name} 在这一版 DSH 里没有了`)
  const known = new Set(tokens)
  const colours = new Set([...all.matchAll(/^\s*(--dsw-(?:alias|specific)-[\w-]+)\s*:/gm)].map(match => match[1]))
  const used = [...colours].filter(name => !known.has(name) && new RegExp(`var\\(${name}[,)]`).test(all))
  if (used.length > 0) console.log(`DSH 在用、皮肤没有改的颜色变量（不算问题，看一眼要不要补）：\n  ${used.join('\n  ')}`)
}

for (const problem of problems) console.log(problem)
console.log(problems.length === 0 ? '样式检查：没有问题' : `样式检查：${problems.length} 处要改`)
process.exit(problems.length === 0 ? 0 : 1)
