#!/usr/bin/env node
// 样式自检：把 SKILL.md 里能机器判定的规则逐条扫一遍。零依赖，macOS / Windows / Linux 通用。
// 用法：node tools/check-style.mjs <文件或目录> [...]     支持 .css 与 .html（取 <style> 内容）
// 退出码：有"错误"为 1，只有"提示"为 0。
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, extname } from 'node:path'

const FONT_SIZES = new Set([13, 15, 17, 20, 24, 28, 32, 36, 42])
const RADII = new Set([0, 4, 6, 8, 12, 16, 20, 24, 28, 32, 40, 48, 9999])
const AI_MOMENT = /working|shimmer|spectrum|glow|greeting/i

const files = []
const collect = p => {
  const s = statSync(p)
  if (s.isDirectory()) { for (const n of readdirSync(p)) if (n !== 'node_modules' && !n.startsWith('.')) collect(join(p, n)) }
  else if (['.css', '.html'].includes(extname(p).toLowerCase())) files.push(p)
}
process.argv.slice(2).forEach(collect)
if (!files.length) { console.error('用法：node tools/check-style.mjs <文件或目录> [...]'); process.exit(2) }

const cssOf = (path) => {
  const text = readFileSync(path, 'utf8')
  if (extname(path).toLowerCase() !== '.html') return text
  return [...text.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map(m => m[1]).join('\n')
}

// 把样式表拆成"叶子规则"：{ selector, context（外层 @ 规则）, decls }
const parse = (css) => {
  css = css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/url\(\s*(["']?)data:[^)]*\)/g, 'url($1data:)')
  const rules = []; const stack = []; let buf = ''
  for (let i = 0; i < css.length; i++) {
    const ch = css[i]
    if (ch === '{') { stack.push({ prelude: buf.trim(), body: '', leaf: true }); buf = '' }
    else if (ch === '}') {
      const top = stack.pop(); if (!top) continue
      top.body += buf; buf = ''
      if (stack.length) stack[stack.length - 1].leaf = false
      if (top.leaf) rules.push({ selector: top.prelude, context: stack.map(s => s.prelude).join(' '), decls: top.body })
    }
    else if (ch === ';' && stack.length) { stack[stack.length - 1].body += buf + ';'; buf = '' }
    else if (ch === ';') buf = ''
    else buf += ch
  }
  return rules
}

const declsOf = (body) => body.split(';').map(d => d.trim()).filter(Boolean).map(d => {
  const i = d.indexOf(':'); return i < 0 ? null : [d.slice(0, i).trim().toLowerCase(), d.slice(i + 1).trim()]
}).filter(Boolean)

const out = []
const report = (level, file, rule, msg) => out.push({ level, file, where: (rule.context ? rule.context + ' ' : '') + rule.selector, msg })

for (const file of files) {
  const css = cssOf(file)
  if (/@import[^;]*https?:/i.test(css)) report('错误', file, { selector: '@import', context: '' }, '@import 引用了远程样式表，资源必须随插件打包')
  for (const rule of parse(css)) {
    if (/^@font-face/i.test(rule.selector) || /@keyframes/i.test(rule.context)) continue
    const decls = declsOf(rule.decls)
    const get = name => decls.filter(d => d[0] === name).map(d => d[1]).pop()
    const E = m => report('错误', file, rule, m), W = m => report('提示', file, rule, m)

    for (const [prop, value] of decls) {
      if (/!important/.test(value)) W(`${prop} 用了 !important`)
      if (prop.startsWith('--')) { if (/url\(\s*["']?https?:/i.test(value)) E('变量里引用了远程地址'); continue }

      // 颜色：组件样式里不允许字面量
      if (/#[0-9a-f]{3,8}\b|\b(rgba?|hsla?|oklch|oklab|lab|lch|color)\(/i.test(value.replace(/var\([^)]*\)/g, '')) && !/^(mask|-webkit-mask)/.test(prop)) E(`${prop} 里写了颜色字面量，改用 tokens.css 的变量`)
      // 远程资源
      if (/url\(\s*["']?https?:/i.test(value)) E(`${prop} 引用了远程地址，资源必须随插件打包`)
      // 渐变只属于"模型正在工作"的元素
      if (/gradient\(/i.test(value) && !/^(mask|-webkit-mask)/.test(prop) && !AI_MOMENT.test(rule.selector)) E(`${prop} 用了渐变；渐变只允许出现在表示模型正在工作的元素上`)
      // 圆角
      if (prop.startsWith('border') && prop.endsWith('radius')) for (const m of value.matchAll(/(\d+(?:\.\d+)?)px/g)) if (!RADII.has(+m[1])) W(`圆角 ${m[1]}px 不在刻度内（4/6/8/12/16/20/24/28/32/40/48/胶囊）`)
      // 字号
      if (prop === 'font-size' || prop === 'font') {
        const m = prop === 'font' ? value.match(/(\d+(?:\.\d+)?)px(?=\s*\/|\s)/) : value.match(/^(\d+(?:\.\d+)?)px$/)
        if (m && !FONT_SIZES.has(+m[1])) W(`字号 ${m[1]}px 不在字阶内（13/15/17/20/24/28/32/36/42）`)
      }
      // 字重
      if (prop === 'font-weight' || prop === 'font') {
        const w = prop === 'font' ? (value.match(/^\s*(?:italic\s+|normal\s+)?(\d{3}|bold|bolder|lighter)\b/) || [])[1] : value
        if (w !== undefined && w !== '') {
          if (/^(bold|bolder)$/.test(w) || +w >= 700) E(`字重 ${w}：全系统最重只到 600（对应拉丁 wght 540）`)
          else if (/^lighter$/.test(w) || (+w > 0 && +w < 400)) E(`字重 ${w}：font-weight 不得低于 400，否则中文会落到系统的细体；更轻的拉丁字重写在 font-variation-settings 里`)
          else if (+w === 600) { const m = (get('font-variation-settings') || '').match(/"wght"\s+(\d+)/); if (!m || +m[1] > 560) E('font-weight 600 必须同时写 font-variation-settings，且 "wght" 不超过 540') }
        }
      }
      // 可变字体轴写全
      if (prop === 'font-variation-settings' && !/^(inherit|normal|initial|unset)$/.test(value) && !/^var\(/.test(value)) for (const axis of ['wght', 'wdth', 'ROND']) if (!value.includes(`"${axis}"`)) E(`font-variation-settings 缺少 "${axis}"，漏写的轴会被重置`)
      // 字距
      if (prop === 'letter-spacing' && !/^(0|0px|0em|normal)$/.test(value) && get('text-transform') !== 'uppercase') W(`字距 ${value}：这套字阶的字距一律为 0`)
      // 字体族
      if ((prop === 'font-family' || prop === 'font') && /["']/.test(value)) W(`${prop} 写了具体字体名，改用 var(--ui-font-text) / var(--ui-font-code)`)
      // 阴影
      if (prop === 'box-shadow' && !/^(none|inherit|unset|initial)$/.test(value) && value.replace(/var\([^)]*\)/g, '').replace(/[\s,]/g, '') !== '') E('box-shadow 写了字面量，改用 --ui-elevation-* 变量')
      // 缓动
      if (prop === 'transition' || prop === 'animation' || prop.endsWith('timing-function')) {
        if (/\bease(-in|-out|-in-out)?\b/.test(value.replace(/var\([^)]*\)/g, ''))) E(`${prop} 用了 ease 关键字，改用 var(--ui-ease-*)`)
        if (/\blinear\b/.test(value) && !/\binfinite\b/.test(value) && prop !== 'transition') W(`${prop} 用了 linear；只有无限循环的进度类动画才用匀速`)
        if (/\blinear\b/.test(value) && prop === 'transition') E('transition 用了 linear，改用 var(--ui-ease-standard)')
      }
      // 平台差异
      if (/font-smoothing/.test(prop)) E(`${prop} 只在 macOS 生效，会让两个系统的字重观感不一致`)
      if (prop === 'backdrop-filter' && !get('background') && !get('background-color')) E('backdrop-filter 必须同时给不透明度足够的底色，不能靠模糊保证可读性')
    }

    // 浮起的面不同时带描边
    const shadow = get('box-shadow'), border = get('border')
    if (shadow && shadow !== 'none' && border && !/^(0|none|0px)\b/.test(border)) E('同一条规则既有 box-shadow 又有 border：浮起的面不加描边')
    // hover 必须包在 (hover: hover) 里
    if (/:hover/.test(rule.selector) && !/hover:\s*hover/.test(rule.context)) E(':hover 没有包在 @media (hover: hover) 里')
  }
}

const errors = out.filter(o => o.level === '错误').length
for (const o of out) console.log(`[${o.level}] ${o.file}\n    ${o.where.slice(0, 140)}\n    ${o.msg}`)
console.log(`\n共扫描 ${files.length} 个文件：${errors} 个错误，${out.length - errors} 个提示`)
process.exit(errors ? 1 : 0)
