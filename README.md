# 芭梧 BYWOOD · DeepSeek Harness 主题插件

把 DeepSeek Harness 的 Web 界面换成芭梧：按 Gemini / Antigravity 的设计语言重绘（浅灰外壳 + 纯白内嵌画布、轻盈发丝描边、15px 正文与越大的标题越轻、明暗双模式），保留芭梧自己的标志与青赭重点色。界面改造全部在浏览器半 `client.js` 里，插件本身不改安装目录、不重打包 `app.asar`。

当前插件包版本 **2.0.3**。皮肤分三层：`src/dsh-token-map.json`（DSH 颜色 token 映射，重点色换成芭梧的青与赭）、`src/tokens.css`（全部数值：中性色、字阶、圆角、阴影、动效、字体）、`styles/components.css`（token 表达不了的组件层）。设计细节与已知边界见 [`docs/DETAIL.zh.md`](docs/DETAIL.zh.md)。

托盘名称、任务栏 hover 小窗图标这几处在 Electron 主进程里，插件够不到；想连它们一起换成芭梧，用仓库里 [`shell/`](shell/README.md) 的可选补丁（装在本机，DSH 升级后重跑一次）。

这个仓库同时是**插件本体**和**插件索引**。装了 DSH 的机器只要添加一次索引地址，就能在「插件 → 发现」里安装芭梧；以后这个仓库登记了新版本，插件页会出现「更新」，点一下升级。

## 索引地址（一个网址）

```
https://raw.githubusercontent.com/TangVarie/dsh-bywood/main/index.json
```

GitHub 的 raw 域名在国内不一定稳定。读不到时可以把同一份索引换到别的静态地址，或者等网络恢复；插件代码本身也是从这个仓库按提交号取的。

## 装一次

1. 侧栏「插件」→「实验性插件」里打开「自定义插件索引」。
2. 插件页「发现」→「添加索引源」→ 粘贴上面的索引地址。
3. 找到「芭梧 BYWOOD 视觉系统」→ 安装。
4. 刷新页面。侧栏品牌位、标题、favicon、整套配色与字体应当换成芭梧。

装好之后，地址和版本都不用再管；更新在插件页点。

## 桌面外壳（可选 · 每台机器一次）

插件管不到的三处品牌 —— 托盘悬浮名与右键菜单、任务栏 hover 小窗（缩略图）图标、退出确认框标题 —— 在 Electron 主进程里。想要的话，跑一次 [`shell/`](shell/README.md) 里的补丁：

1. 双击 `shell/apply.cmd`（自动找安装目录；找不到就用 `-AppDir "D:\deepseek harness"` 指定）；
2. 完全退出并重新打开 DeepSeek Harness。

它只改 `resources/app.asar` 里的 `lib/main.js` 和 `resources/` 下两个图标，首次运行自动备份，`shell/restore.cmd` 一键回滚；因为补丁保持归档字节数与偏移不变，是「同位改写」，所以应用正在运行也能装。**DSH 升级后要重跑一次**（更新会换掉 `app.asar`）。

## 更新是怎么判断的

DSH 只在两种条件同时成立时给出「有可用更新」：

- 本机这份是从 **Git 提交**装的（`update: git`），不是本地 `link:` 目录；
- 索引里那个更高版本号的 `source`，和本机安装时用的仓库地址、目录完全一致。

所以每发一版必须走下面的流程，索引里的提交号要指向**真正包含这一版 `package.json` 的那次提交**。登记过的版本不要改指向、不要删：已经装了旧版的机器靠它判断自己是不是最新。

## 发一版

1. 改代码（`src/client.template.js`、`src/tokens.css`、`styles/components.css` 或 `scripts/build.mjs`），把 `package.json` 的 `version` 加上去（`2.0.2` → `2.0.3`）。
2. 重建并自检：

   ```bash
   node scripts/check-style.mjs styles   # 组件层自检：必须 0 错误
   node scripts/build.mjs
   node scripts/build-preview.mjs
   node scripts/shoot-preview.mjs     # 顺带把两张样张截图刷新
   node --check client.js
   node test/index.test.mjs
   ```

3. 提交、推送。
4. 记下这次提交的完整 40 位提交号，登记索引：

   ```bash
   node release.mjs <40 位提交号>
   ```

   脚本从那次提交里读 `package.json`（不读工作区），把版本、包名、`engines.dsh` 和发布时间写进 `index.json`；同一版本登记过会被拒绝。
5. 把改过的 `index.json` 再提交、推送。GitHub raw 有几分钟缓存，刷新插件页就能看到更新。

## 仓库结构

| 文件 | 作用 |
|---|---|
| `package.json` | 包清单：`dsh.bundle.patch`、`dsh.client`、`engines.dsh` |
| `cordis.patch.yml` | profile 里的一层：插入一行空插件，让浏览器半随包被发现 |
| `index.js` | Host 半（空 `apply`），只为让 bundle 有库存条目 |
| `client.js` | **构建产物**，DSH 实际加载的浏览器半 |
| `src/client.template.js` | 浏览器半的唯一手写源（品牌位、安装函数、`__SKIN__` 占位） |
| `src/dsh-token-map.json` | DSH 颜色 token → 本风格的基础映射（重点色由 `build.mjs` 覆盖成芭梧青 / 赭） |
| `src/tokens.css` | 全部数值：中性色、强调色、代码色、状态层、阴影、圆角、间距、动效、字体、字阶，以及不支持 `light-dark()` 的浏览器回退 |
| `styles/components.css` | 组件层：字体栈、字号下限、外壳与画布、侧栏、输入框、消息气泡、回答正文、工具卡、菜单弹窗、动效、品牌位；`check-style.mjs` 的检查对象 |
| `src/assets/fonts/` | 内嵌字体：`google-sans-flex.woff2`、`google-sans-code.woff2`（SILOFL 1.1，附许可证）；`build.mjs` 读成 data URL |
| `scripts/build.mjs` | 颜色映射 + `tokens.css` + `components.css` + 字体 + 模板 → `client.js` |
| `scripts/check-style.mjs` | 组件层自检（颜色字面量、字重、字阶、圆角、阴影、缓动、`:hover` 包裹等） |
| `scripts/extract-svg.mjs` | 从 `src/assets` 抽内联 SVG → `.svg-literal.json` |
| `scripts/build-preview.mjs` | 从构建产物 `client.js` 生成 `docs/preview.html`（同一份皮肤样式表的静态样张） |
| `scripts/shoot-preview.mjs` | 无头 Edge 出浅 / 深两张样张截图（要能启动浏览器进程） |
| `docs/palette.json` | 芭梧色板（重点色取值来源：深青 / 亮青 / 标志青 / 赭石 / 淡青） |
| `docs/preview.html` / `preview-*.png` | **生成物**：样张页与截图，别手改 |
| `docs/DETAIL.zh.md` / `DETAIL.md` | 插件详情页正文 |
| `shell/` | **可选的桌面外壳补丁**（托盘名称 / 小窗图标 / 两个资源图标），见 [shell/README.md](shell/README.md) |
| `index.json` | 插件索引（format 1） |
| `lib.mjs` | 索引校验与版本登记 |
| `release.mjs` | 发版脚本 |
| `test/index.test.mjs` | 索引与版本登记的测试 |
| `test/shell-patch.test.mjs` | 外壳补丁规则与 asar 写入器的测试 |

## 本地开发

```bash
node scripts/check-style.mjs styles   # 组件层自检（必须 0 错误）
node scripts/build.mjs             # 重建 client.js（含两个内嵌字体）
node scripts/build-preview.mjs     # 重建 docs/preview.html
node scripts/shoot-preview.mjs     # 出浅 / 深两张样张截图（需能启动浏览器进程）
node test/index.test.mjs           # 索引测试
node test/shell-patch.test.mjs     # 外壳补丁测试
```

改 `client.js` 的源头是 `src/client.template.js` + `src/tokens.css` + `styles/components.css`，不要直接改产物；`docs/preview.html` 与两张 PNG 也是生成物，改完重跑上面的构建，不要手改。浏览器半改完刷新页面即可；包清单或 Host 半改动要重启应用。

## 边界

- 插件只改 Web 界面，自己不碰 `app.asar`；托盘名称 / 窗口图标由可选的外壳补丁处理，两者互不依赖。**外壳补丁目前只支持 Windows。**
- 右侧面板是贴边整列，不是悬浮卡片；会话头是「标题行 + 页签行」两层，都是 DSH 的组件结构，样式层只压缩高度、不改结构。
- 回答与卡片的逐条入场动画没做：DSH 的对话列表是虚拟滚动，会复用行节点。
- 代码块在明暗两种模式下都是深色，语法色由插件统一映射到代码色板。
- 标志青 `#7ED1CD` 只做发送按钮的面，上面压墨字；结构与主动作走深青，链接与信号走赭石。
- Google Sans Flex 是拉丁子集，不含中文；中文落到系统字体（macOS 苹方 / Windows 雅黑），`font-weight` 只取 400 / 500 / 600。
- 桌面端（macOS Apple 芯片与 Intel、Windows）是同一个 Electron 44 / Chromium 144 构建；`tokens.css` 另带一份不支持 `light-dark()` 的浏览器回退。
- 插件不做版本自检；更新由 DSH 的插件索引判断，页面根元素 `data-bywood-version` 写当前版本。
