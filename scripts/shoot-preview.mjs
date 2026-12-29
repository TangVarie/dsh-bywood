// 给真的 DSH 截两张样张：docs/preview-light.png、docs/preview-dark.png。
//
// 先在装了本主题的 DSH 里准备好一条能看的会话（README 的图是公开的，别用真项目），
// 再用带 token 的网址跑：
//   node scripts/shoot-preview.mjs "http://127.0.0.1:8123/?token=…"
//
// 需要 Playwright（npm i -g playwright，或在别处装好后用 NODE_PATH 指过去）。
// 没有下载过浏览器时，加 --channel msedge 或 --channel chrome 用本机的。
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const args = process.argv.slice(2)
const url = args.find(arg => /^https?:/.test(arg))
const channel = args.includes('--channel') ? args[args.indexOf('--channel') + 1] : undefined
if (url === undefined) {
  console.error('用法：node scripts/shoot-preview.mjs <DSH 网址> [--channel msedge|chrome]')
  process.exit(2)
}

let chromium
try {
  ({ chromium } = createRequire(import.meta.url)('playwright'))
} catch {
  console.error('没有找到 Playwright：npm i -g playwright，再把全局目录加进 NODE_PATH')
  process.exit(2)
}

const browser = await chromium.launch({ channel })
try {
  for (const colorScheme of ['light', 'dark']) {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, locale: 'zh-CN', colorScheme,
    })
    const page = await context.newPage()
    await page.goto(url)
    // 打开页面时 DSH 会自己放一条空的「新会话」在最上面，跳过它
    await page.locator('[data-row-key^="session:"]').filter({ hasNotText: '新会话' }).first().click()
    await page.locator('[data-message-bubble]').first().waitFor({ timeout: 10_000 })
    // 只看版面，不留焦点框
    await page.evaluate(() => document.activeElement?.blur())
    await page.locator('[data-message-bubble]').first().scrollIntoViewIfNeeded()
    await page.waitForTimeout(800)
    const file = join(ROOT, 'docs', `preview-${colorScheme}.png`)
    await page.screenshot({ path: file })
    console.log(file)
    await context.close()
  }
} finally {
  await browser.close()
}
