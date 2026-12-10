#!/usr/bin/env node
// 发一版芭梧：把「这一版芭梧包」登记进 index.json。
//
//   node release.mjs <40 位提交号>              # git 来源（默认）
//   node release.mjs --npm [--registry <url>]   # npm 来源（发布到注册表之后用）
//
// git 来源：提交号要是默认分支上、已经包含这一版插件代码的那次提交；
// npm 来源：工作区的 package.json 就是要发布到注册表的那一版，registry 不写就用默认注册表。
// 两种模式都从清单里读版本号、包名和 engines，免得登记的和装到的对不上。
import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { addVersion, ensurePlugin, validateIndex } from './lib.mjs'

const REPOSITORY = 'https://github.com/TangVarie/dsh-bywood'
const indexFile = fileURLToPath(new URL('./index.json', import.meta.url))

const flag = name => {
  const index = process.argv.indexOf(name)
  return index === -1 ? undefined : process.argv[index + 1]
}
const npmMode = process.argv.includes('--npm')
const commit = npmMode ? undefined : process.argv[2]
if (!npmMode && !/^[0-9a-f]{40}$/.test(commit ?? '')) {
  console.error('用法：node release.mjs <小写的 40 位提交号>  或  node release.mjs --npm [--registry <url>]')
  process.exit(2)
}

// 沙箱里 Node 不能开管道子进程时，可以用 PowerShell 先取出清单和时间再传进来；
// 正常在本机发版不需要这两个参数。
const manifestFile = flag('--manifest')
const timestampArg = flag('--time')

const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim()
let manifest
try {
  manifest = manifestFile !== undefined
    ? JSON.parse(readFileSync(manifestFile, 'utf8'))
    : npmMode
      ? JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8'))
      : JSON.parse(git('show', `${commit}:package.json`))
} catch {
  console.error(npmMode
    ? '读不到工作区的 package.json。'
    : `在提交 ${commit} 里读不到 package.json。先 git fetch，确认提交号对不对。`)
  process.exit(1)
}

const readJson = name => JSON.parse(readFileSync(new URL(`./${name}`, import.meta.url), 'utf8'))
const [en, zh] = [readJson('locale/en.json'), readJson('locale/zh.json')]
const icon = `data:image/svg+xml;base64,${readFileSync(new URL('./icon.svg', import.meta.url)).toString('base64')}`

const index = JSON.parse(readFileSync(indexFile, 'utf8'))
try {
  ensurePlugin(index, {
    name: manifest.name,
    title: { en: en.meta.title, zh: zh.meta.title },
    description: { en: en.meta.description, zh: zh.meta.description },
    icon,
    repository: REPOSITORY,
    author: 'BYWOOD',
  })
  addVersion(index, {
    name: manifest.name,
    version: manifest.version,
    ...(npmMode
      ? { npm: true, registry: flag('--registry') }
      : { commit, repository: REPOSITORY }),
    engines: manifest.engines?.dsh,
    publishTimestamp: timestampArg !== undefined
      ? Number(timestampArg)
      : npmMode
        ? Math.floor(Date.now() / 1000)
        : Number(git('show', '-s', '--format=%ct', commit)),
  })
  validateIndex(index)
} catch (error) {
  console.error(error.message)
  process.exit(1)
}
writeFileSync(indexFile, `${JSON.stringify(index, null, 2)}\n`)
console.log(`已登记 ${manifest.name} ${manifest.version} -> ${npmMode ? `npm${flag('--registry') ? ` (${flag('--registry')})` : ''}` : commit}`)
