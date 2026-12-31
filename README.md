# 芭梧 BYWOOD · DeepSeek Harness 主题插件

把 DeepSeek Harness 的界面换成芭梧线上设计系统（v7.1）的样子：青、墨、白，加一点只用来提醒你处理的亮橘。亮色、深色各一套。

![亮色](docs/preview-light.png)

需要 DSH 0.4。还在用 0.2 的机器，插件页会自动给它 2.0.4。每种颜色管什么、改了哪些地方，见[插件说明](docs/DETAIL.zh.md)。

这个仓库既是插件，也是装它用的插件索引。

它是扶摇ROC 系统六个仓库里最小的一个，**只管桌面端长什么样**，不碰稿子和数据，也没有要部署的服务。写手写稿用的「写作台」是另一个插件，在 [autowriter](https://github.com/TangVarie/autowriter) 的 `clients/dsh-plugin/`；写作台给写手的那份插件索引里也带着这个主题。整个系统怎么转，看 truth-vault 的 [系统总览](https://github.com/TangVarie/truth-vault/blob/main/docs/system-overview.md)。

## 装

1. 侧栏「插件」→「实验性」里的「自定义插件索引」，启用。
2. 「发现」→「添加索引源」，粘贴：

   ```
   https://raw.githubusercontent.com/TangVarie/dsh-bywood/main/index.json
   ```

3. 找到「芭梧 BYWOOD 视觉系统」，安装，点「立即启用」。

索引和插件代码都从 GitHub 取，国内网络不稳时可能要多试一次。

## 更新

怎么更新，看这台机器当初是从哪里装的：

| 当初从哪里装 | 从哪里得到新版 |
|---|---|
| 索引里的 git 版本 | 索引登记了新版，「发现」页就出现「更新」 |
| npm（2.0.4 是从 npm 装的） | npm 上发布了新版，才能在「我的」里更新。在那之前，「发现」页会写「有新版本」但没有按钮，卸载后从「发现」重新装一次就行 |
| 本地目录（`link:`） | 不更新，自己拉代码 |

装的是哪一版，看页面根元素的 `data-bywood-version`。

## 发一版

1. 改源文件，把 `package.json` 的 `version` 往上加；要支持新的 DSH，同时改 `engines.dsh`。
2. 重建、检查：

   ```bash
   npm run build
   npm run check
   npm test
   ```

   换了 DSH 版本，再核对一次皮肤用到的类名和变量还在不在：

   ```bash
   node scripts/check-style.mjs --dsh <DSH 安装目录>/node_modules/@deepseek-ai
   ```

3. 提交，记下 40 位提交号，登记进索引，再提交一次：

   ```bash
   node release.mjs <40 位提交号>
   ```

   标题、描述、图标会一起换成工作区里最新的。
4. 合并到 `main`，用普通合并，不要压成一个提交：索引指着上面那次提交。GitHub 的缓存过几分钟后，插件页就能看到。
5. 给从 npm 装的机器发新版：`npm publish`。索引不用跟着改。

登记过的版本不改指向、不删，已经装了的机器靠它判断自己新不新。

以后要让新装的机器也走 npm，等 `npm publish` 成功后改用 `node release.mjs --npm`。先登记后发布，别人会装不上。

## 改样式

`client.js` 是生成的，不手改。

| 改什么 | 改哪里 |
|---|---|
| 颜色 | 先改设计系统，再把 `screen`、`chart` 两节同步到 `docs/palette.json` |
| 哪个 DSH 变量用哪个颜色 | `src/dsh-tokens.mjs` |
| 字号、圆角、动效 | `src/tokens.css` |
| 变量管不到的地方 | `styles/components.css`，DSH 的类名写成 `:local(名字)` |
| 标志、封面、「芭梧推演中」这类文字 | `src/client.template.js` |
| 图标 | `src/assets/`，换完跑 `node scripts/extract-svg.mjs src/assets > .svg-literal.json`；`icon.svg` 是插件页用的那一份 |
| 插件页上的标题和描述 | `locale/zh.json`、`locale/en.json` |

封面那行字用的字体只内嵌了这几个字。改字要重新取子集，否则缺的字会落到系统字体。

两张样张是真界面的截图，改完样式用 `node scripts/shoot-preview.mjs <DSH 网址>` 重截。

## 桌面外壳

托盘名称、任务栏小窗图标、退出确认框在桌面程序里，插件够不到。Windows 可以双击 `shell/apply.cmd` 换掉，再完全退出、重开；还原用 `shell/restore.cmd`。DSH 每次升级后要重跑。做法和安全检查见 [shell/README.md](shell/README.md)。

这份补丁还没有在 DSH 0.4 的桌面版上试过。它会先核对再写，对不上就停下，不改文件。
