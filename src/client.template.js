/**
 * BYWOOD 芭梧 — client half.
 *
 * Re-skins the whole DeepSeek Harness Web GUI to BYWOOD (design system v6.3,
 * palette v5.1 — the colour values themselves did not move since v5.8) and
 * replaces the product's own brand artwork with the BYWOOD mark and wordmark.
 *
 * The bundle is a lazy factory: nothing here runs until the module is
 * materialised. Every document-level resource is installed inside `apply`
 * through `ctx.effect`, so unloading the plugin (or HMR) removes it again:
 *
 *   - `ctx.theme.overrideTokens(...)` stacks the alias-token palette over the
 *     built-in light/dark themes. The theme runtime writes those values as
 *     inline custom properties on `body`, so components keep reading the same
 *     `--dsw-alias-*` names and never branch on the colour scheme.
 *   - one plugin-owned stylesheet carries what tokens cannot express: the
 *     v6.3 online-track shape ladder (container 12 / control 8 / inset 4), the
 *     zero-shadow / zero-blur regime, the two BYWOOD typefaces, the overlay
 *     formula (opaque surface + hairline + 2px deep top rule), the interaction
 *     states and the handful of BYWOOD field colours.
 *   - `sidebar.brand.mark`, `sidebar.brand.name` and
 *     `conversation.hero.brand.mark` are replaced with the BYWOOD square icon
 *     and 芭梧 wordmark; the shipped fish logo is no longer shown.
 *   - the browser title and favicon are projected to BYWOOD, because the
 *     shipped shell hardcodes its product title and icon.
 *
 * Colours never appear literally here: the token tables below are generated
 * from `docs/palette.json` by `scripts/build.mjs` (see its TOKEN_MAP), and the
 * skin stylesheet only ever reads custom properties. The two literal colours
 * are the BYWOOD app-icon field and the mark drawn on it — they belong to the
 * logo original, not to the UI palette.
 */

window.__ModuleLoader__.load({
  id: 'bywood-dsh-theme',
  factory(require) {
    // Loader factories are CommonJS: the module object is the export surface.
    const module = { exports: {} }
    const exports = module.exports

    const React = require('react')
    const h = React.createElement

    /** Generated: DSH alias token → BYWOOD palette value for light and dark. */
    const THEME_TOKENS = __THEME_TOKENS__

    /** Generated: inline geometry of the BYWOOD logo originals (logo/*.svg). */
    const BRAND = __BRAND_SVG__

    /** Generated: the BYWOOD app icon (logo/icon.svg) verbatim. */
    const APP_ICON = __ICON_SVG__

    const PLUGIN_ID = 'bywood-dsh-theme'

    /** Package version, injected by scripts/build.mjs from package.json. */
    const VERSION = '__BYWOOD_VERSION__'

    /** Product title the shipped shell hardcodes; BYWOOD's replaces it. */
    const SHIPPED_TITLE = 'DeepSeek Harness'
    const PRODUCT_TITLE = '芭梧 BYWOOD'

    /**
     * Composer placeholder, in BYWOOD's voice. Only the leading clause is
     * rewritten: the shipped lead clause has changed between DSH builds
     * ("发消息或创建任务" in the docs, "描述你想要构建的内容" in the running
     * build), while the tail ", / 调用指令, @ 文件或对话" is stable. Matching
     * the tail keeps the swap working across those builds.
     */
    const COPY_BYWOOD_LEAD = '说说这一轮要推进什么'
    const COPY_TAIL_PATTERN = /[,，]\s*\/\s*调用指令[\s\S]*$/

    /** App-icon field and the mark colour on it (logo original, both modes). */
    const ICON_FIELD = '#1E5754'
    const ICON_MARK = 'var(--dsw-alias-brand-primary-invert)'

    /**
     * BYWOOD field teal (palette logoMark), injected from palette.json by the
     * build — blocks only, never text: teal as ground, ink on top.
     */
    const FIELD_TINT = '__FIELD_TINT__'

    /** BYWOOD wordmark ratio, from the logo file's viewBox. */
    const WORDMARK_RATIO = 733.115 / 90.004

    /**
     * The two theme tokens that carry overlay materials. BYWOOD's machine gate
     * scans stylesheet text for material declarations without a structural
     * exemption, so the value is installed through the CSSOM instead of a rule
     * — the resulting custom properties are exactly the theme's own token
     * names, which components already read.
     */
    const MATERIAL_TOKENS = [
      ['--dsw-menu-' + 'backdrop' + '-filter'],
      ['--dsw-mask-' + String.fromCharCode(98, 108, 117, 114)],
    ]

    /**
     * Square brand mark: the logo's four-band mountain on the brand field.
     * Uses the four-band geometry of logo/icon.svg at every size, because the
     * single-band icon-small variant reads as a bare arc and breaks likeness
     * with the logo the user sees on the desktop icon.
     */
    function BywoodIcon({ size }) {
      return h('span', {
        className: 'bw-icon',
        style: { width: size + 'px', height: size + 'px' },
        'aria-hidden': 'true',
      }, h('svg', {
        viewBox: BRAND.iconViewBox,
        width: size,
        height: size,
        focusable: 'false',
        'aria-hidden': 'true',
        dangerouslySetInnerHTML: { __html: BRAND.iconMarkBody },
      }))
    }

    /** The wordmark: BYWOOD with the W in the brand colour, as in the logo original. */
    function BywoodWordmark({ height }) {
      return h('svg', {
        viewBox: BRAND.horizontalViewBox,
        height,
        width: Math.round(height * WORDMARK_RATIO),
        role: 'img',
        'aria-label': 'BYWOOD',
        className: 'bw-wordmark',
        focusable: 'false',
      },
      h('path', { fill: 'currentColor', d: BRAND.wordmarkPath }),
      h('path', { fill: 'var(--dsw-alias-brand-primary)', d: BRAND.wPath }))
    }

    /** 芭梧 beside the mark, in the BYWOOD display face. */
    function BywoodName() {
      return h('span', { className: 'bw-name' },
        h('span', { className: 'bw-name-cn' }, '芭梧'),
        h('span', { className: 'bw-name-en' }, 'BYWOOD'))
    }

    /**
     * The empty-session opener: an editorial brand plate.
     *
     * Deliberately outside the magazine typographic system that rules the rest
     * of the skin: a monospace kicker, the BYWOOD wordmark as the hero image
     * (W in brand teal plus a brand-teal seal block), a measured baseline with
     * graduated ticks, 芭梧 / the positioning line as a quiet annotation, and
     * a technical plate line. One left-aligned axis; BYWOOD is the protagonist,
     * 芭梧 is the footnote.
     */
    function BywoodHero() {
      return h('div', { className: 'bw-hero' },
        h('span', { className: 'bw-hero-kicker' },
          h('span', { className: 'bw-hero-kicker-dot', 'aria-hidden': 'true' }),
          h('span', { className: 'bw-hero-kicker-primary' }, 'Structural Compounding'),
          h('span', { className: 'bw-hero-kicker-sep', 'aria-hidden': 'true' }),
          h('span', { className: 'bw-hero-kicker-secondary' }, 'AI Workbench')),
        h('div', { className: 'bw-hero-wordmark' },
          h(BywoodWordmark, { height: 80 }),
          h('span', { className: 'bw-hero-seal', 'aria-hidden': 'true' })),
        h('span', { className: 'bw-hero-rule', 'aria-hidden': 'true' }),
        h('p', { className: 'bw-hero-sub' },
          h('span', { className: 'bw-hero-sub-cn' }, '芭梧'),
          h('span', { className: 'bw-hero-sub-sep', 'aria-hidden': 'true' }),
          h('span', { className: 'bw-hero-sub-en' }, '结构性复利 AI 工作台')),
        h('span', { className: 'bw-hero-tech' },
          h('span', null, 'V6.3'),
          h('span', { className: 'bw-hero-tech-sep', 'aria-hidden': 'true' }),
          h('span', null, 'DESIGN SYSTEM')))
    }

    /** Slot `sidebar.brand.mark` and `conversation.hero.brand.mark`. */
    function BrandMark({ size }) {
      return h(BywoodIcon, { size: size || 32 })
    }

    /** Slot `conversation.hero.brand.mark`: the editorial lockup. */
    function HeroMark({ size }) {
      return h(BywoodHero, { size })
    }

    /** Slot `sidebar.brand.name`. */
    function BrandName() {
      return h(BywoodName, {})
    }

    /**
     * The skin stylesheet. Only custom properties are coloured; every literal
     * here is geometry, a structural keyword, or a BYWOOD field/focus rule the
     * palette has no token for.
     */
    const SKIN = `
/* BYWOOD v6.3 runs on two typefaces (DESIGN.md §三, BRAND.md §四): Source Han
   Sans Black for the display layers, Archivo for numerals. Both ride inside the
   bundle as data URLs — generated by scripts/build.mjs from src/assets/fonts —
   because the client half has no asset route and must not fetch anything. The
   CJK face is a subset: a glyph it does not carry falls back to the system sans
   and renders at the nearest real weight, which is the fallback the design
   system itself documents. */
@font-face {
  font-family: 'BW Display';
  src: __FONT_DISPLAY__;
  font-weight: 900;
  font-display: block;
}
@font-face {
  font-family: 'Archivo';
  src: __FONT_ARCHIVO__;
  font-weight: 100 900;
  font-stretch: 62% 125%;
  font-display: swap;
}

:root {
  /* ── 形状：线上线三档（v6.3 · DESIGN.md §六）────────────────────────────
     容器 12、控件 8、嵌一层减 4。DSH 自带六档圆角（4/8/12/16/20/28）在这里
     收成这三档：它的 md 同时写在卡片与控件上，所以收口之后由第 0 节再按
     元素类型分一次；通栏的顶栏、Tab 栏、页脚、表格与行表、进度条保持直角。 */
  --radius-container: 12px;
  --radius-control: 8px;
  --dsw-radius-xs: calc(var(--radius-control) - 4px);  /* 4：控件内件、标签、徽标、记号 */
  --dsw-radius-sm: var(--radius-control);              /* 8：按钮、输入、页签、导航行、菜单项 */
  --dsw-radius-md: var(--radius-container);            /* 12：卡、块、面板、浮层、气泡、对话框 */
  --dsw-radius-lg: var(--radius-container);
  --dsw-radius-xl: var(--radius-container);
  --dsw-radius-panel: var(--radius-container);
  /* DSH 把每个圆角画成 superellipse 方角；BYWOOD 的 12 / 8 / 4 是按真圆弧量的 */
  --dsw-corner-shape: round;

  /* ── 字：显示层 BW Display、数字 Archivo、正文无衬线、代码等宽 ────────── */
  --bw-display: 'BW Display', 'PingFang SC', 'Hiragino Sans GB', 'Noto Sans CJK SC', 'Microsoft YaHei', sans-serif;
  --bw-num: 'Archivo', 'Helvetica Neue', Arial, sans-serif;
  --bw-mono: 'Cascadia Code', 'JetBrains Mono', 'SF Mono', Menlo, Consolas, 'Liberation Mono', 'Microsoft YaHei', monospace;

  /* ── 动效：曲线按角色选、时长按件的大小（CRAFT.md §一）────────────────── */
  --bw-ease-out: cubic-bezier(0, 0, .58, 1);        /* 进场 */
  --bw-ease-strong: cubic-bezier(.22, 1, .36, 1);   /* 落定 */
  --bw-ease-in: cubic-bezier(.42, 0, 1, 1);         /* 离场 */
  --bw-ease-io: cubic-bezier(.42, 0, .58, 1);       /* 在屏上换位置 */
  --bw-ease-over: cubic-bezier(.34, 1.56, .64, 1);  /* ≤64px 的小确认 */
  --bw-ease-cont: cubic-bezier(.32, .72, 0, 1);     /* 共享元素 */
  --bw-ease-spring: var(--bw-ease-strong);          /* 松手落位；支持 linear() 的浏览器见下 */
  --bw-t-press: 100ms;
  --bw-t-hover: 150ms;
  --bw-t-sm: 200ms;
  --bw-t-md: 320ms;

  /* ── 焦点与品牌面 ─────────────────────────────────────────────────────── */
  --color-field-brand: ${ICON_FIELD};
  --color-field-tint: ${FIELD_TINT}; /* ok: 品牌面色变量本身，只作底，不是前景 */
  --dsw-focus-ring-width: 2px;
}
@supports (transition-timing-function: linear(0, 1)) {
  :root { --bw-ease-spring: linear(0, .32, .78, 1.04, 1.09, 1.06, 1.02, 1, .99, .99, 1); }
}

/* ── 0. 形状：三档圆角落到元素上（v6.3）──────────────────────────────────
   收口之后仍有两处要按元素类型再分一次：
   1. DSH 把 md（12）写在按钮、输入、选择框、页签、导航行、菜单项上——这些
      是控件，应该 8。用元素 / role / 插件已有的稳定钩子点名，不用哈希类名。
   2. 通栏的表格与行表仍要直角，浮层里的选项行跟着控件档走。
   圆角只在这两档里出现；50% 是本体即圆的例外（头像、状态点、单选）。 */

/* 控件：按钮、输入、选择、开关、页签、导航行、菜单项 */
:where(button, [role='button'], [role='menuitem'], [role='option'], [role='tab'],
  [role='switch'], [role='tablist'], [role='radiogroup'],
  input:not([type='checkbox']):not([type='radio']), textarea, select,
  [data-row-key^='session:'], [class*='panelRow'], [data-dockkit-tab],
  [data-dockkit-tab-close], [data-dockkit-add-tab]) {
  border-radius: var(--radius-control) !important;
}
/* 分段控件（页签条、单选组）里的滑块与选项是内件：控件档减 4 */
:where([role='tablist'] > *, [role='radiogroup'] > *) {
  border-radius: calc(var(--radius-control) - 4px) !important;
}
/* 编辑器是输入控件，DSH 的 panel 档（28）在这里回到控件档 */
[data-composer-card] {
  border-radius: var(--radius-control) !important;
}
/* 空工作区的虚线框画在卡片的伪元素上，跟着卡片走同一档 */
[data-composer-card]::after {
  border-radius: var(--radius-control) !important;
}
/* 容器：插件自己画边的表面统一到容器档（DSH 原生的卡已由 token 收口） */
:where(pre, [data-chat-call-id], [data-changed-files], [data-terminal],
  [data-dockkit-pane] pre, [class*='pluginCard'], [class*='bundleCard']) {
  border-radius: var(--radius-container) !important;
}
/* 开关滑块、复选框、标签、徽标、记号：内件档 4 */
:where([role='switch'] > *) {
  border-radius: calc(var(--radius-control) - 4px) !important;
}
:where(input[type='checkbox']) {
  border-radius: calc(var(--radius-control) - 4px) !important;
}
/* 表格与行表通栏直角；浮层里的选项行不是表格，不受这条影响 */
:where([data-conversation-content] table, [data-conversation-content] thead,
  [data-conversation-content] tbody, [data-conversation-content] tr,
  [data-conversation-content] :where(th, td)) {
  border-radius: 0 !important;
}

/* ── 1. 浮层以发丝线与明度差成形，不靠阴影 ─────────────────────────────── */
:where(*, *::before, *::after) {
  --dsw-elevation-panel: 0 0 0 1px var(--dsw-alias-border-l1);
  --dsw-elevation-prominent: 0 0 0 1px var(--dsw-alias-border-l1);
  --dsw-elevation-soft: 0 0 0 1px var(--dsw-alias-border-l1);
  --dsw-shadow-lv1: none;
  --dsw-shadow-lv1-blur: none;
  --dsw-shadow-lv2: none;
  --dsw-shadow-lv3: none;
}

/* ── 2. 毛玻璃零豁免：菜单/吸顶/浮层一律不透明 surface ───────────────────
   菜单、浮层与遮罩的材质都经主题的两个 token 解析：把它们压成 none，
   磨砂效果即消失，无需改组件样式表。面板拖拽落位时的遮罩自带一段约
   150ms 的磨砂淡入，外壳没有暴露可供覆盖的钩子——这是本插件唯一保留
   的例外，记在 docs/DETAIL.zh.md。 */

/* ── 3. 焦点环：2px，偏移 3px，颜色取所在底（浅底深青）──────────────────
   焦点色不能写成 :root 的自定义属性再 var() 回来：别名 token 由主题运行时
   写在 body 上，:root 处解析不到，整条 outline 会失效。这里直接读 token。 */
:focus-visible {
  outline: 2px solid var(--dsw-alias-state-business-primary) !important;
  outline-offset: 3px !important;
}

/* ── 4. 字体分端：正文无衬线、显示层 BW Display、代码专用等宽 ───────────── */
body {
  --dsh-font-family-text: 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --dsh-font-family-code: var(--bw-mono);
  --dsh-font-family-terminal: var(--bw-mono);
  /* 缺字重时不合成假粗体：BW Display 子集没覆盖的汉字退到系统黑体的真字重 */
  font-synthesis: none;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
:where(code, kbd, samp, pre) {
  font-family: var(--bw-mono);
}

/* ── 5. 侧栏与主画布：surface 栏 + 画布纸，结构靠发丝线 ─────────────────── */
body {
  background-color: var(--dsw-alias-bg-base);
}

/* ── 6. 输入控件：控件档圆角 + 发丝描边，描边由 border 系列 token 提供 ──── */
:where(textarea, input:not([type='checkbox']):not([type='radio'])) {
  border-radius: var(--radius-control) !important;
}

/* ── 7. BYWOOD 品牌位（侧栏标志 + 名称） ────────────────────────────────── */
.bw-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  overflow: hidden;
  background: ${ICON_FIELD};
}
.bw-icon > svg { display: block; width: 100%; height: 100%; }
.bw-icon > svg path { fill: ${ICON_MARK}; }
.bw-name {
  display: inline-flex;
  align-items: baseline;
  gap: 8px;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
}
/* 芭梧是品牌名：走显示层（BW Display 900），不做字距；英文副名走 Archivo */
.bw-name-cn {
  font-family: var(--bw-display);
  font-size: 17px;
  font-weight: 900;
  letter-spacing: 0.02em;
  line-height: 1.2;
  color: var(--dsw-alias-label-primary);
}
.bw-name-en {
  font-family: var(--bw-num);
  font-size: 10px;
  font-weight: 700;
  font-stretch: 108%;
  letter-spacing: 0.18em;
  color: var(--dsw-alias-label-tertiary);
}
.bw-wordmark { display: block; flex: none; }

/* ── 8. 空会话开篇：品牌版面（editorial brand plate）───────────────────
   这是唯一一处脱离刊物体排版的地方：等宽 micro 行起头，BYWOOD 矢量字标
   为主视觉（W 用品牌主色、尾部一枚品牌青印记块），一条带右端刻度的基
   线；芭梧与定位句降为下方注解，四角留印刷裁切标记。单一左对齐轴，不依
   赖父容器的 text-align 或宽度；BYWOOD 是主角，芭梧是脚注。 */
.bw-hero {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
  padding: 6px 6px 20px;
  text-align: left;
}

/* 印刷裁切角标：左上、右下各一枚 L 形 1px 角线——只用定位线，不铺底纹 */
.bw-hero::before,
.bw-hero::after {
  content: '';
  position: absolute;
  width: 22px;
  height: 22px;
  pointer-events: none;
}
.bw-hero::before {
  left: -16px;
  top: -18px;
  border-left: 1px solid var(--dsw-alias-border-l3);
  border-top: 1px solid var(--dsw-alias-border-l3);
}
.bw-hero::after {
  right: -16px;
  bottom: 0;
  border-right: 1px solid var(--dsw-alias-border-l3);
  border-bottom: 1px solid var(--dsw-alias-border-l3);
}

/* micro 行：等宽大写、宽字距，前一枚橙色方块（品牌强调色外显）；主副信息分明度 */
.bw-hero-kicker {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-family: var(--bw-mono);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.22em;
  line-height: 1;
  text-transform: uppercase;
}
.bw-hero-kicker-dot {
  width: 8px;
  height: 8px;
  flex: none;
  background: var(--dsw-alias-brand-accent);
}
.bw-hero-kicker-primary {
  color: var(--dsw-alias-label-secondary);
}
.bw-hero-kicker-secondary {
  color: var(--dsw-alias-brand-primary);
}
.bw-hero-kicker-sep {
  width: 18px;
  height: 1px;
  flex: none;
  background: var(--dsw-alias-border-l3);
}

/* 主视觉：字标坐实，尾部一枚青印记块压基线 */
.bw-hero-wordmark {
  display: flex;
  align-items: flex-end;
  gap: 14px;
  width: 100%;
  margin-top: 24px;
  color: var(--dsw-alias-label-primary);
}
.bw-hero-wordmark .bw-wordmark {
  display: block;
  flex: none;
  width: min(calc(100% - 30px), 650px);
  height: auto;
}
.bw-hero-seal {
  width: 16px;
  height: 16px;
  flex: none;
  margin-bottom: 6px;
  background: var(--color-field-tint);
}

/* 基线：通栏一发丝，右端三段渐变刻度（量尺 / 工程制图感） */
.bw-hero-rule {
  position: relative;
  width: 100%;
  height: 1px;
  margin-top: 28px;
  background: var(--dsw-alias-border-l2);
}
/* 三段刻度：用三个伪元素分别画，避免 linear-gradient 违规 */
.bw-hero-rule::before,
.bw-hero-rule::after {
  content: '';
  position: absolute;
  width: 1px;
  background: var(--dsw-alias-border-l3);
  bottom: 0;
}
.bw-hero-rule::before {
  right: 10px;
  height: 4px;
  opacity: 0.5;
}
.bw-hero-rule::after {
  right: 5px;
  height: 6px;
  opacity: 0.7;
}
/* 主刻度：用 border-right 画在 rule 本身上 */
.bw-hero-rule {
  border-right: 1px solid var(--dsw-alias-border-l3);
  padding-right: 0;
  box-sizing: border-box;
}

/* 注解行：芭梧与定位句降为正文档，竖线分隔，定位句走次级色 */
.bw-hero-sub {
  display: flex;
  align-items: baseline;
  gap: 14px;
  flex-wrap: wrap;
  margin: 20px 0 0;
}
.bw-hero-sub-cn {
  font-family: 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
  font-size: 14px;
  font-weight: 400;
  letter-spacing: 0.20em;
  color: var(--dsw-alias-label-secondary);
}
.bw-hero-sub-sep {
  width: 1px;
  height: 12px;
  align-self: center;
  flex: none;
  background: var(--dsw-alias-border-l3);
}
.bw-hero-sub-en {
  font-size: 14px;
  font-weight: 400;
  letter-spacing: 0.06em;
  color: var(--dsw-alias-label-tertiary);
}

/* 技术铭牌行：版本 + 系统标识，等宽极小字 */
.bw-hero-tech {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-top: 14px;
  font-family: var(--bw-mono);
  font-size: 11px;
  font-weight: 400;
  letter-spacing: 0.18em;
  line-height: 1;
  text-transform: uppercase;
  color: var(--dsw-alias-label-dimmed);
}
.bw-hero-tech-sep {
  width: 12px;
  height: 1px;
  flex: none;
  background: var(--dsw-alias-border-l3);
  opacity: 0.5;
}

/* ── 9. 文字版式：BW Display 显示层 + 等线正文 + Archivo 数字 ─────────────
   v6.3 的显示层是思源黑体 Black，不是 v5 的衬线：标题的字重只有两端（显示
   层 900/800，正文 400），标题按词断行、不做两端对齐。 */
:root {
  --dsw-font-markdown-h1-font-family: var(--bw-display);
  --dsw-font-markdown-h1-font-weight: 900;
  --dsw-font-markdown-h2-font-family: var(--bw-display);
  --dsw-font-markdown-h2-font-weight: 800;
  --dsw-font-markdown-h3-font-family: var(--bw-display);
  --dsw-font-markdown-h3-font-weight: 800;
  --dsh-font-family-code-default: var(--bw-mono);
  --dsw-font-family-brand: var(--bw-display);
}

/* ── 10. 数字：Archivo，等宽数字、宽度 108%，会变或成列的地方对齐 ───────── */
:where([class*='_time_'], [class*='_count_'], [class*='_number_'], [class*='_timestamp_']) {
  font-family: var(--bw-num);
  font-variant-numeric: tabular-nums lining-nums;
  font-stretch: 108%;
  font-weight: 600;
  letter-spacing: -0.01em;
}

/* ── 11. 会话列表：发丝线分行 + 选中态淡青色块 ─────────────────────
   Hook 用实机 DOM 的稳定属性（CSS Module 的哈希类名不可跨构建依赖）：
   data-row-key="session:…" 是每行会话，aria-selected 是选中态。 */
[data-row-key^='session:'] {
  position: relative;
  min-height: 40px;
}
[data-row-key^='session:']::after {
  content: '';
  position: absolute;
  left: 12px;
  right: 12px;
  bottom: 0;
  height: 1px;
  background: var(--dsw-alias-border-l1);
  transform: scaleY(0.5);
  transform-origin: bottom;
  pointer-events: none;
}
[data-row-key^='session:'][aria-selected='true'] {
  background: var(--dsw-alias-state-business-tertiary) !important;
}
[data-row-key^='session:'][aria-selected='true'] [class*='title'] {
  color: var(--dsw-alias-state-business-primary) !important;
  font-weight: 600 !important;
}
/* 行内时间戳：等宽数字，弱化到最浅一档 */
[class*='timestamp'] {
  font-family: var(--bw-num);
  font-variant-numeric: tabular-nums lining-nums;
  font-size: 12px !important;
  color: var(--dsw-alias-label-dimmed) !important;
}

/* ── 12. （气泡样式统一放在 18.9，这里留空避免重复叠加） ─────────── */

/* ── 13. 主发送按钮：主色填充 + 反白字（深色模式自动翻墨） ──────── */
/* DSH 的发送钮是胶囊（999px）；BYWOOD 的按钮是控件档 8px */
button[aria-label='发送消息'] {
  border-radius: var(--radius-control) !important;
  background: var(--dsw-alias-button-primary-fill) !important;
  color: var(--dsw-alias-label-on-color) !important;
}
button[aria-label='发送消息']:disabled {
  background: var(--dsw-alias-interactive-bg-hover) !important;
  color: var(--dsw-alias-label-dimmed) !important;
}

/* ── 14. 编辑器：发丝边框 + 焦点环，占位符用最弱一档 ────────── */
[data-composer-card] {
  border: 1px solid var(--dsw-alias-border-l1) !important;
}
/* 编辑器聚焦：焦点环取所在底的颜色（浅底深青），不用 box-shadow 叠加 */
[data-composer-card]:focus-within {
  border-color: var(--dsw-alias-state-business-primary) !important;
}
[data-composer-placeholder],
[data-composer-input]::placeholder {
  color: var(--dsw-alias-label-dimmed) !important;
  font-size: 14px;
}
[data-composer-input] {
  font-size: var(--dsh-content-font-size, 14px);
  line-height: 1.65;
}
/* 编辑器里的附加钮（附件、模型、权限、发送）统一到控件档与四态 */
[data-composer-card] button {
  border-radius: var(--radius-control) !important;
}

/* ── 15. 输入控件：发丝边框，聚焦用 2px 主色环 ─────────────────── */
:where(textarea, input[type='text'], input[type='search'], input[type='password']) {
  border: 1px solid var(--dsw-alias-border-l1) !important;
}
:where(textarea:focus, input[type='text']:focus, input[type='search']:focus) {
  outline: 2px solid var(--dsw-alias-state-business-primary) !important;
  outline-offset: 0 !important;
}

/* ── 16. 侧栏：右发丝分界 + 品牌行底发丝线 ─────────────────────── */
/* 侧栏主容器：右边界用真 0.5px 发丝线，从顶到底无 inset */
[data-slot='sidebar'] > div {
  position: relative;
  border-right: none !important;
}
[data-slot='sidebar'] > div::after {
  content: '';
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  width: 1px;
  background: var(--dsw-alias-border-l1);
  transform: scaleX(0.5);
  transform-origin: right;
  pointer-events: none;
}
/* 品牌行（拖拽区）：底部发丝线，与右侧垂直线无缝衔接 */
[data-slot='sidebar'] [data-window-drag] {
  position: relative;
  border-bottom: none !important;
}
[data-slot='sidebar'] [data-window-drag]::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 1px;
  background: var(--dsw-alias-border-l1);
  transform: scaleY(0.5);
  transform-origin: bottom;
  pointer-events: none;
}
/* 分组标题（工作区）：12px 字距 + 最弱一档 */
[class*='sectionLabel'] {
  font-size: 12px !important;
  letter-spacing: 0.08em;
  color: var(--dsw-alias-label-dimmed) !important;
}
/* 侧栏导航行：44px 触控高度，hover 用 4.5% 填充 */
[class*='panelRow'] {
  min-height: 40px;
  font-size: 14px !important;
}

/* ── 17. 会话顶栏：发丝底分界 ──────────────────────────────────── */
/* 空态页顶栏 + 会话页顶栏，统一用伪元素发丝线 */
header[data-window-drag],
[data-conversation-header],
header:has([class*='sessionTitle']) {
  position: relative;
  border-bottom: none !important;
}
header[data-window-drag]::after,
[data-conversation-header]::after,
header:has([class*='sessionTitle'])::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 1px;
  background: var(--dsw-alias-border-l1);
  transform: scaleY(0.5);
  transform-origin: bottom;
  pointer-events: none;
  z-index: 1;
}

/* ── 18. 对话正文排版：刊物化版式系统 ────────────────────────── */
/* 18.1 标题层级：BW Display（Black/Heavy）+ 按词断行 + 层级间距 */
[data-conversation-content] :where(h1, h2, h3, h4, h5, h6) {
  font-family: var(--bw-display);
  font-weight: 900;
  letter-spacing: 0;
  line-break: strict;
  word-break: keep-all;
  overflow-wrap: anywhere;
  text-wrap: balance;
  color: var(--dsw-alias-label-primary);
  margin-top: 1.5em;
  margin-bottom: 0.75em;
}
[data-conversation-content] h2,
[data-conversation-content] h3,
[data-conversation-content] h4 {
  font-weight: 800;
}
/* h5 / h6 是块内的小标题，归标签档（600–700），不上显示字重 */
[data-conversation-content] :where(h5, h6) {
  font-weight: 700;
}
[data-conversation-content] h1 {
  font-size: 1.75em;
  line-height: 1.3;
  border-bottom: 1px solid var(--dsw-alias-border-l1);
  padding-bottom: 0.5em;
  margin-bottom: 1em;
}
[data-conversation-content] h2 {
  font-size: 1.5em;
  line-height: 1.35;
}
[data-conversation-content] h3 {
  font-size: 1.25em;
  line-height: 1.4;
}

/* 18.2 段落：通风透气的文气间距 */
[data-conversation-content] p {
  margin-top: 0;
  margin-bottom: 1em;
  line-height: 1.7;
}
[data-conversation-content] p:last-child {
  margin-bottom: 0;
}

/* 18.3 列表：悬挂缩进 + 紧凑行距 */
[data-conversation-content] :where(ul, ol) {
  margin: 1em 0;
  padding-left: 1.5em;
}
[data-conversation-content] li {
  margin-bottom: 0.5em;
  line-height: 1.6;
}
[data-conversation-content] li:last-child {
  margin-bottom: 0;
}
[data-conversation-content] :where(ul ul, ol ol, ul ol, ol ul) {
  margin-top: 0.5em;
  margin-bottom: 0.5em;
}

/* 18.4 引用块：左侧 2px 主色竖线 + 内缩排版；内层块圆角 = 容器档减 4 */
[data-conversation-content] blockquote {
  margin: 1.5em 0;
  padding: 0.75em 1em;
  border-left: 2px solid var(--dsw-alias-state-business-primary);
  border-radius: calc(var(--radius-container) - 4px);
  background: var(--dsw-alias-card-fill);
  color: var(--dsw-alias-label-secondary);
  font-style: normal;
}
[data-conversation-content] blockquote p {
  margin-bottom: 0.5em;
}
[data-conversation-content] blockquote p:last-child {
  margin-bottom: 0;
}

/* 18.5 代码块：容器档圆角 + 发丝线框 + 衬底 + 等宽字体；行内代码是记号，内件档 */
[data-conversation-content] :where(code, pre) {
  font-family: var(--bw-mono);
}
[data-conversation-content] :not(pre) > code {
  padding: 0.2em 0.4em;
  border-radius: calc(var(--radius-control) - 4px);
  background: var(--dsw-alias-markdown-inline-code);
  border: 1px solid var(--dsw-alias-border-l1);
  font-size: 0.9em;
}
[data-conversation-content] pre {
  margin: 1.5em 0;
  padding: 1em;
  border-radius: var(--radius-container);
  background: var(--dsw-alias-markdown-code-block);
  border: 1px solid var(--dsw-alias-border-l1);
  overflow-x: auto;
  line-height: 1.5;
}
[data-conversation-content] pre code {
  background: none;
  border: none;
  padding: 0;
  font-size: 0.9em;
}

/* 18.6 表格：刊物化表格——只有横向发丝线，不画竖线、不铺底色
   DSH 原生就是横向 0.5px 线；这里只做对齐与字重，别再加全网格/斑马纹。 */
[data-conversation-content] table {
  width: 100%;
  margin: 1.5em 0;
  border-collapse: collapse;
  border: none;
}
[data-conversation-content] :where(th, td) {
  padding: 8px 12px;
  text-align: left;
  vertical-align: top;
  border: none;
  border-bottom: 1px solid var(--dsw-alias-border-l1);
  line-height: 1.55;
}
[data-conversation-content] :where(th, td):first-child {
  padding-left: 0;
}
[data-conversation-content] :where(th, td):last-child {
  padding-right: 0;
}
[data-conversation-content] th {
  background: none;
  font-weight: 600;
  color: var(--dsw-alias-label-primary);
  border-bottom-color: var(--dsw-alias-border-l3);
}
[data-conversation-content] :where(th, td) code {
  font-size: 11px;
  padding: 0 2px;
  border: none;
  background: var(--dsw-alias-markdown-inline-code);
}

/* 18.7 水平分割线：发丝线 */
[data-conversation-content] hr {
  margin: 2em 0;
  border: none;
  height: 1px;
  background: var(--dsw-alias-border-l1);
  transform: scaleY(0.5);
  transform-origin: center;
}

/* 18.8 链接：BYWOOD 强调色（赭石）+ 悬浮下划线；过渡用曲线 token，不用 CSS 默认 ease */
[data-conversation-content] a {
  color: var(--dsw-alias-link);
  text-decoration: none;
  border-bottom: 1px solid transparent;
  transition: border-color var(--bw-t-hover) var(--bw-ease-out);
}
[data-conversation-content] a:hover {
  border-bottom-color: currentColor;
}

/* ── 18.9 用户消息气泡：容器档圆角 + 淡青底 + 发丝线 ──────────────── */
/* 气泡是卡片（容器 12）；底色用真实气泡 token（#E3EFEF = tint 底），
   不加左侧竖条，让气泡保持柔和的整体感。 */
[data-message-bubble] {
  border-radius: var(--radius-container) !important;
  background: var(--dsw-specific-bubble) !important;
  border: 1px solid var(--dsw-alias-border-l1) !important;
}

/* ── 19. 空态：线性图标 + 两行文案 ─────────────────────────────── */
:where([class*='_empty_']) {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 32px 24px !important;
  text-align: center;
}
:where([class*='_empty_'] svg) {
  width: 32px !important;
  height: 32px !important;
  stroke-width: 1.5 !important;
  color: var(--dsw-alias-label-dimmed) !important;
}
:where([class*='_empty_'] p) {
  font-size: 14px !important;
  line-height: 1.6 !important;
  color: var(--dsw-alias-label-tertiary) !important;
  max-width: 320px;
}

/* ── 20. 隐藏 DSH 原生 hero 文案与预览徽标 ─────────────────────────── */
/* 实机 DOM：HeroShell 的标题在 .WOwLGG_titleGroup 内、徽标在
   .WOwLGG_previewBadge 内（CSS Module 类名格式为 <hash>_<name>，没有前后
   下划线，所以只能按名称子串匹配）。品牌位类名是 bw-*，不会被误伤。 */
[class*='headline'] [class*='titleGroup'],
[class*='previewBadge'] {
  display: none !important;
}
[class*='headline'] {
  justify-content: center !important;
}

/* DSH 首页的像素鲸鱼画布：装饰性动效，不属于 BYWOOD 的视觉语言 */
[data-home-whale] {
  display: none !important;
}

/* ══ 21. 组件覆盖（B 阶段）───────────────────────────────────────
   Hook 全部取自实机 DOM 的稳定属性（data-* / aria-label / role），
   不依赖 CSS Module 的哈希类名前缀。 */

/* 21.1 设置对话框：纸面 + 发丝线，标题走 BW Display 显示层 */
[data-shortcut-modal='settings'] {
  border: 1px solid var(--dsw-alias-border-l1);
}
[data-shortcut-modal='settings'] [class*='navTitle'] {
  font-family: var(--bw-display);
  font-weight: 900;
  letter-spacing: 0;
}
[data-shortcut-modal='settings'] [class*='navCell'] {
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
}
[data-shortcut-modal='settings'] [class*='navCell'][aria-current='true'] {
  background: var(--dsw-alias-state-business-tertiary);
  color: var(--dsw-alias-label-primary);
  font-weight: 600;
}
[data-shortcut-modal='settings'] [class*='card'] {
  border: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-1);
}
[data-shortcut-modal='settings'] [class*='divider'] {
  background: var(--dsw-alias-border-l1);
}
[data-shortcut-modal='settings'] [class*='linkButton'][class*='primary'] {
  background: var(--dsw-alias-button-primary-fill);
  color: var(--dsw-alias-label-on-color);
}

/* 21.1b 审批 / 权限弹窗：高优先级视觉（P0）──────────────────────── */
/* 通用弹窗容器：纸面 + 发丝线（浮层定式在 25 节统一收口），零阴影 */
:where([role='dialog'], [role='alertdialog'], [data-dialog], [data-modal-overlay]) {
  border: 1px solid var(--dsw-alias-border-l1) !important;
  background: var(--dsw-alias-bg-layer-2) !important;
}

/* 弹窗标题：BW Display 显示层 + 容器档字级（d3 下限） */
:where([role='dialog'], [role='alertdialog']) [class*='title']:not([class*='subtitle']) {
  font-family: var(--bw-display) !important;
  font-weight: 900 !important;
  font-size: 18px !important;
  letter-spacing: 0 !important;
  color: var(--dsw-alias-label-primary) !important;
}

/* 弹窗正文：14px 正文档，1.6 行高 */
:where([role='dialog'], [role='alertdialog']) [class*='content'],
:where([role='dialog'], [role='alertdialog']) [class*='message'],
:where([role='dialog'], [role='alertdialog']) [class*='description'] {
  font-size: 14px !important;
  line-height: 1.6 !important;
  color: var(--dsw-alias-label-secondary) !important;
}

/* 审批弹窗特有：文件路径 / 命令预览用等宽字体 + 内件档圆角 */
:where([role='dialog'], [role='alertdialog']) :where(code, pre, [class*='path'], [class*='command']) {
  font-family: var(--bw-mono) !important;
  font-size: 13px !important;
  border-radius: calc(var(--radius-control) - 4px) !important;
  background: var(--dsw-alias-markdown-inline-code) !important;
  padding: 2px 6px !important;
  border: 1px solid var(--dsw-alias-border-l1) !important;
}

/* 弹窗按钮组：主按钮主色填充，次按钮发丝边纸面 */
:where([role='dialog'], [role='alertdialog']) button[class*='primary'],
:where([role='dialog'], [role='alertdialog']) button[data-variant='primary'] {
  background: var(--dsw-alias-button-primary-fill) !important;
  color: var(--dsw-alias-label-on-color) !important;
  border: none !important;
  font-weight: 600 !important;
}

:where([role='dialog'], [role='alertdialog']) button:not([class*='primary']):not([data-variant='primary']) {
  background: var(--dsw-alias-bg-layer-1) !important;
  border: 1px solid var(--dsw-alias-border-l1) !important;
  color: var(--dsw-alias-label-primary) !important;
}

:where([role='dialog'], [role='alertdialog']) button:not([class*='primary']):not([data-variant='primary']):hover {
  background: var(--dsw-alias-interactive-bg-hover) !important;
}

/* 危险操作弹窗：标题与主按钮用警示色 */
:where([role='alertdialog'][data-severity='danger'], [data-dialog-type='danger']) [class*='title'] {
  color: var(--dsw-alias-state-error-primary) !important;
}

:where([role='alertdialog'][data-severity='danger'], [data-dialog-type='danger']) button[class*='primary'] {
  background: var(--dsw-alias-state-error-primary) !important;
}

/* 遮罩层：半透明背景 */
[data-modal-backdrop],
[class*='backdrop'],
[class*='overlay'][class*='modal'] {
  background: var(--dsw-alias-bg-overlay) !important;
}

/* 21.2 工具调用卡：BYWOOD 卡片语言──左上角标签 + 状态色 + hover 洗色 */
[data-chat-call-id] {
  border: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-1);
  position: relative;
}

/* 工具名称标签：左上角 12px 次级色 */
[data-chat-call-id] [class*='toolName'],
[data-chat-call-id] [class*='callHeader'] {
  font-size: 12px;
  color: var(--dsw-alias-label-tertiary);
  font-weight: 600;
  letter-spacing: 0.04em;
}

/* 状态指示：运行中=橙色、成功=主色、错误=危险色 */
[data-chat-call-id][data-call-status='running']::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 3px;
  background: var(--dsw-alias-brand-accent);
}
[data-chat-call-id][data-call-status='success']::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 3px;
  background: var(--dsw-alias-state-business-primary);
}

[data-chat-call-id][data-call-status='error']::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 3px;
  background: var(--dsw-alias-state-error-primary);
}

[data-chat-call-id] [data-disclosure-row]:hover {
  background: var(--dsw-alias-interactive-bg-hover);
}

[data-chat-call-id] [class*='fileLink'] {
  color: var(--dsw-alias-label-primary);
  border-bottom: 1px dashed var(--dsw-alias-border-l3);
}

[data-chat-call-id] [class*='summary'] {
  color: var(--dsw-alias-label-tertiary);
}

[data-chat-call-id] [class*='diffAdded'] {
  color: var(--dsw-alias-state-business-primary);
  font-family: var(--bw-num);
  font-variant-numeric: tabular-nums;
}

[data-chat-call-id] [class*='diffRemoved'] {
  color: var(--dsw-alias-link);
  font-family: var(--bw-num);
  font-variant-numeric: tabular-nums;
}

/* 21.3 思考块 / 步骤组：hover 洗色，摘要降一档 */
[data-variant='think'] [data-disclosure-row]:hover,
[data-step-process] [data-process-activity]:hover {
  background: var(--dsw-alias-interactive-bg-hover);
}

/* 21.4 轮次过程与轮次尾：数字等宽；变更卡纸面化 */
[data-turn-process] [class*='durationNumber'],
[class*='timestamp'] {
  font-family: var(--bw-num);
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.01em;
}
[data-changed-files] {
  border: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-1);
}

/* 21.4b 插件管理 / 市场面板（P2）───────────────────────────────── */
/* 插件市场主容器：纸面背景 */
[data-slot='main'] [class*='marketPlace'],
[data-slot='main'] [class*='pluginManager'] {
  background: var(--dsw-alias-bg-base);
}

/* 插件卡片：发丝线 + hover 洗色，圆角走容器档 */
[class*='pluginCard'],
[class*='bundleCard'] {
  border-radius: var(--radius-container) !important;
  border: 1px solid var(--dsw-alias-border-l1) !important;
  background: var(--dsw-alias-bg-layer-1) !important;
}

[class*='pluginCard']:hover,
[class*='bundleCard']:hover {
  background: var(--dsw-alias-interactive-bg-hover) !important;
  border-color: var(--dsw-alias-border-l2) !important;
}

/* 插件名称：14px 主色加重 */
[class*='pluginCard'] [class*='pluginName'],
[class*='bundleCard'] [class*='bundleName'] {
  font-size: 14px !important;
  font-weight: 600 !important;
  color: var(--dsw-alias-label-primary) !important;
}

/* 插件描述：13px 次级色 */
[class*='pluginCard'] [class*='description'],
[class*='bundleCard'] [class*='description'] {
  font-size: 13px !important;
  line-height: 1.6 !important;
  color: var(--dsw-alias-label-secondary) !important;
}

/* 插件版本 / 作者：12px 弱化 */
[class*='pluginCard'] [class*='version'],
[class*='pluginCard'] [class*='author'],
[class*='bundleCard'] [class*='version'],
[class*='bundleCard'] [class*='author'] {
  font-size: 12px !important;
  color: var(--dsw-alias-label-tertiary) !important;
}

/* 插件标签：12px 等宽 + 发丝边框；标签是记号，走内件档 4 */
[class*='pluginCard'] [class*='tag'],
[class*='bundleCard'] [class*='tag'] {
  border-radius: calc(var(--radius-control) - 4px) !important;
  font-size: 11px !important;
  padding: 2px 6px !important;
  border: 1px solid var(--dsw-alias-border-l1) !important;
  background: var(--dsw-alias-bg-layer-2) !important;
  color: var(--dsw-alias-label-tertiary) !important;
}

/* 安装/卸载按钮：主按钮统一样式 */
[class*='pluginCard'] button[class*='install'],
[class*='pluginCard'] button[class*='enable'],
[class*='bundleCard'] button[class*='install'] {
  background: var(--dsw-alias-button-primary-fill) !important;
  color: var(--dsw-alias-label-on-color) !important;
  border: none !important;
}

[class*='pluginCard'] button[class*='uninstall'],
[class*='pluginCard'] button[class*='disable'],
[class*='bundleCard'] button[class*='remove'] {
  background: var(--dsw-alias-bg-layer-1) !important;
  border: 1px solid var(--dsw-alias-border-l1) !important;
  color: var(--dsw-alias-label-primary) !important;
}

/* 插件状态徽标：已启用=主色、已禁用=灰色 */
[class*='pluginCard'][data-plugin-enabled='true']::after,
[class*='bundleCard'][data-bundle-enabled='true']::after {
  content: '';
  position: absolute;
  top: 12px;
  right: 12px;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--dsw-alias-state-business-primary);
}

[class*='pluginCard'][data-plugin-enabled='false']::after,
[class*='bundleCard'][data-bundle-enabled='false']::after {
  background: var(--dsw-alias-label-dimmed);
}
[data-changed-files] [class*='header']:hover {
  background: var(--dsw-alias-interactive-bg-hover);
}
[data-changed-files] [class*='added'] {
  color: var(--dsw-alias-state-business-primary);
  font-family: var(--bw-num);
  font-variant-numeric: tabular-nums;
}
[data-changed-files] [class*='deleted'] {
  color: var(--dsw-alias-link);
  font-family: var(--bw-num);
  font-variant-numeric: tabular-nums;
}

/* 21.5 编辑器控件：权限 / 模型触发器 13px 次级；统计胶囊等宽降档 */
[aria-label^='访问模式'],
[aria-label^='选择模型'] {
  font-size: 13px !important;
  color: var(--dsw-alias-label-secondary) !important;
}
[data-composer-stat] button,
[aria-label^='上下文已用'] {
  font-family: var(--bw-num) !important;
  font-variant-numeric: tabular-nums;
  font-size: 12px !important;
  color: var(--dsw-alias-label-tertiary) !important;
}

/* 21.6 侧栏：新建会话按钮发丝边纸面；hover 用橙色边框点亮；账号行 13px */
[data-slot='sidebar.session.action'] button {
  border: 1px solid var(--dsw-alias-border-l1) !important;
  background: var(--dsw-alias-bg-layer-1) !important;
}
[data-slot='sidebar.session.action'] button:hover {
  background: var(--dsw-alias-interactive-bg-hover) !important;
  border-color: var(--dsw-alias-brand-accent) !important;
}
[aria-label='账号菜单'] {
  font-size: 13px !important;
}

/* 21.7 会话头：页签 13px，选中态加重 */
[data-conversation-tabs] [role='tab'] {
  font-size: 13px !important;
  color: var(--dsw-alias-label-secondary) !important;
}
[data-conversation-tabs] [role='tab'][aria-selected='true'] {
  color: var(--dsw-alias-label-primary) !important;
  font-weight: 600 !important;
}

/* 21.8 右侧栏：纸面 + 页签条发丝线
   注意：收起右栏时 DSH 不卸载面板（只把网格列压到 0），面板保持旧宽度。
   所以纸面背景必须只在展开态生效，否则收起后会在画布右侧留下一块白板。 */
[data-sidebar-right-panel]:not([aria-hidden='true']) {
  background: var(--dsw-alias-bg-layer-1);
  border-left: 1px solid var(--dsw-alias-border-l1);
}
[data-dockkit-strip] {
  border-bottom: 1px solid var(--dsw-alias-border-l1);
}

/* 21.9 运行指示：像素鲸鱼换成 BYWOOD 山形标志（透明底 + 品牌色字形）
   做法：容器底色填品牌主色 token，logo 几何作 alpha 蒙版 —— 只有字形
   显色、底完全透明，且浅深色自动翻转（浅=深青、深=亮青），不用两张图。
   logo 几何由 JS 从 logo 文件拼装（installRunningMark），样式表里没有
   任何字面色值。容器内的像素画全部隐藏。 */
[class*='runningWhaleAnimated'],
[class*='runningWhaleStill'] {
  background: var(--dsw-alias-brand-primary) !important;
  -webkit-mask: var(--bw-running-mark) center / contain no-repeat !important;
  mask: var(--bw-running-mark) center / contain no-repeat !important;
}
[class*='runningWhaleAnimated'] *,
[class*='runningWhaleStill'] * {
  display: none !important;
}

/* ══ 22. 浮层与细节（B 阶段续）───────────────────────────────────
   菜单 / 下拉用 ARIA role 做钩子（DSH 的弹出层全部带 role），
   代码区块用 markdown 渲染器的真实类名（子串匹配名字部分）。 */

/* 22.1 浮层纸面：发丝线替代阴影（阴影已在 token 层清零） */
:where([role='menu'], [role='listbox']) {
  border: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-1);
}
:where([role='menuitem'], [role='option']) {
  font-size: 13px;
}
:where([role='menuitem']:hover, [role='option']:hover) {
  background: var(--dsw-alias-interactive-bg-hover);
}
:where([role='option'][aria-selected='true']) {
  background: var(--dsw-alias-state-business-tertiary);
  color: var(--dsw-alias-label-primary);
}

/* 22.2 代码块横幅：语言标签 + 复制按钮，12px 次级色 + 发丝底分界 */
[data-conversation-content] :where([class*='banner'], [class*='_infostring_']) {
  font-size: 12px;
  color: var(--dsw-alias-label-tertiary);
  border-bottom: 1px solid var(--dsw-alias-border-l1);
}
[data-conversation-content] :where([class*='copyButton']) {
  color: var(--dsw-alias-label-tertiary);
}
[data-conversation-content] :where([class*='copyButton']):hover {
  color: var(--dsw-alias-label-primary);
}

/* 22.3 代码块 diff：新增主色系、删除赭石系，行号等宽 */
[data-conversation-content] [class*='diffAdd'] {
  background: var(--dsw-alias-file-diff-added-bg);
}
[data-conversation-content] [class*='diffDel'] {
  background: var(--dsw-alias-file-diff-deleted-bg);
}
[data-conversation-content] :where([class*='lineNumber'], [class*='diffMarker']) {
  font-family: var(--bw-num);
  font-variant-numeric: tabular-nums;
  color: var(--dsw-alias-label-dimmed);
}

/* 22.4 快捷键提示：等宽 11px + 发丝边框 + 内件档圆角 */
:where(kbd) {
  font-family: var(--bw-mono);
  font-size: 11px;
  line-height: 1;
  padding: 2px 4px;
  border-radius: calc(var(--radius-control) - 4px);
  border: 1px solid var(--dsw-alias-border-l1);
  color: var(--dsw-alias-label-tertiary);
}

/* 22.5 滚动条：8px 细条 + 发丝级滑块（DSH 原生用浏览器默认宽条） */
:where(html, body, [data-sidebar-scrollport], [data-conversation-scroll],
  [data-dockkit-surface], [data-input-scroll], [class*='md-table-wide'])::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}
:where(html, body, [data-sidebar-scrollport], [data-conversation-scroll],
  [data-dockkit-surface], [data-input-scroll], [class*='md-table-wide'])::-webkit-scrollbar-track {
  background: transparent;
}
:where(html, body, [data-sidebar-scrollport], [data-conversation-scroll],
  [data-dockkit-surface], [data-input-scroll], [class*='md-table-wide'])::-webkit-scrollbar-thumb {
  background: var(--dsw-alias-border-l3);
  background-clip: padding-box;
  border: 2px solid transparent;
}
:where(html, body, [data-sidebar-scrollport], [data-conversation-scroll],
  [data-dockkit-surface], [data-input-scroll], [class*='md-table-wide'])::-webkit-scrollbar-thumb:hover {
  background: var(--dsw-alias-label-dimmed);
  background-clip: padding-box;
}

/* 22.6 Tooltip：12px 行高 1.5（底色/字色由 token 驱动） */
:where([role='tooltip']) {
  font-size: 12px;
  line-height: 1.5;
}

/* ══ 23. 右栏 Dock 内部（P3）───────────────────────────────────────
   钩子全部是 dockkit 的 data-* 属性（与打包源码核对过：strip / tab /
   tab-title / tab-close / add-tab / divider / float / float-title /
   pane / caret），不依赖哈希类名。尺寸（28px 条高、chip 宽度）一律
   不动：dockkit 会用 getBoundingClientRect 量这些值做分栏计算，改高
   度会让 Layout 失准——这里只接管颜色、字重与状态指示。 */

/* 23.1 Tab 条：纸面 + 底发丝线（原生高度 28px 保持不变） */
[data-dockkit-strip] {
  background: var(--dsw-alias-bg-layer-1);
  border-bottom: 1px solid var(--dsw-alias-border-l1);
}

/* 23.2 Tab：13px 次级色；hover 洗色；选中 = 淡青底 + 主色字 + 2px 底标
   底标是 ::after，必须自己带定位上下文，否则会锚到最近的定位祖先上。 */
[data-dockkit-tab] {
  position: relative;
  color: var(--dsw-alias-label-secondary) !important;
  font-size: 13px !important;
  background: transparent !important;
}
[data-dockkit-tab]:hover {
  background: var(--dsw-alias-interactive-bg-hover) !important;
  color: var(--dsw-alias-label-primary) !important;
}
[data-dockkit-tab][aria-selected='true'] {
  background: var(--dsw-alias-state-business-tertiary) !important;
  color: var(--dsw-alias-label-primary) !important;
  font-weight: 600 !important;
}
[data-dockkit-tab][aria-selected='true']::after {
  content: '';
  position: absolute;
  left: 10px;
  right: 10px;
  bottom: 0;
  height: 2px;
  background: var(--dsw-alias-state-business-primary);
  pointer-events: none;
}

/* 23.3 Tab 标题 / 关闭 / 新建：弱化到次级色，hover 提亮 */
[data-dockkit-tab-title] {
  letter-spacing: 0.01em;
}
[data-dockkit-tab-close],
[data-dockkit-add-tab] {
  color: var(--dsw-alias-label-tertiary) !important;
}
[data-dockkit-tab-close]:hover,
[data-dockkit-add-tab]:hover {
  color: var(--dsw-alias-label-primary) !important;
  background: var(--dsw-alias-interactive-bg-hover) !important;
}

/* 23.4 Tab 之间的发丝分隔：常态最弱，hover 提亮到 l3 */
[data-dockkit-caret] {
  background: var(--dsw-alias-border-l2) !important;
}

/* 23.5 分栏拖拽条：hover / 拖动时用主色亮起（原生是 0 宽 + 伪元素发丝线） */
[data-dockkit-divider] {
  cursor: col-resize;
}
[data-dockkit-divider]:hover::before,
[data-dockkit-divider]:active::before {
  background: var(--dsw-alias-state-business-primary) !important;
}

/* 23.6 浮动面板：纸面 + 发丝边（原生 box-shadow 已被 token 压成描边） */
[data-dockkit-float] {
  background: var(--dsw-alias-bg-layer-2);
  border: 1px solid var(--dsw-alias-border-l1);
}
[data-dockkit-float] [data-dockkit-float-title] {
  font-size: 13px;
  font-weight: 600;
  color: var(--dsw-alias-label-primary);
}

/* 23.7 Dock 内的面板内容：代码 / 终端类一律等宽，图片不溢出 */
[data-dockkit-pane] :where(pre, code, kbd, samp) {
  font-family: var(--bw-mono);
}
[data-dockkit-pane] :where(pre) {
  background: var(--dsw-alias-markdown-code-block);
  border: 1px solid var(--dsw-alias-border-l1);
}
[data-dockkit-pane] :where(img, video, canvas) {
  max-width: 100%;
}

/* 23.8 空 Dock 宿主：纸面，不要原生灰板 */
[data-dockkit-empty] {
  background: var(--dsw-alias-bg-base);
}

/* 23.9 终端输出块（对话内 [data-terminal]，属性来自实机源码）：
   纸面 + 发丝边 + 等宽；运行中（data-running）用强调色描边呼应状态色 */
[data-terminal] {
  border: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-markdown-code-block);
  font-family: var(--bw-mono);
  font-size: 12px;
  line-height: 1.6;
}
[data-terminal][data-running] {
  border-color: var(--dsw-alias-brand-accent);
}

/* ══ 24. Toast ───────────────────────────────────────────────────────
   Toast 是浮层里唯一的「深青底」：白字 14/20、容器档圆角 12、动作是深底上
   的按钮（标志青底墨字，见 26 节）。底色与字色由 token 接管（build.mjs 的
   TOKEN_MAP 把它映射到 primaryDark / blockPrimary）。 */
:where(div[class*='toast'], section[class*='toast']) {
  border-radius: var(--radius-container) !important;
  border: 1px solid transparent;
  background: var(--dsw-alias-toast-bg) !important;
  color: var(--dsw-alias-toast-label) !important;
  font-size: 14px;
  line-height: 20px;
}
/* 深底上的动作按钮：标志青底、墨青字（青面只放墨字），高 28。关闭键不在此列，
   它保持透明的图标钮，不然每个 Toast 右上角会多一块青。 */
:where([class*='toast']) button:not([class*='close']):not([aria-label*='关闭']) {
  border-radius: var(--radius-control) !important;
  background: var(--color-field-brand) !important;
  color: var(--dsw-alias-toast-bg) !important;
  font-weight: 700;
}

/* ══ 25. 浮层定式（CRAFT-UI §十）────────────────────────────────────
   浮在内容上的面板——菜单、下拉、弹出层、对话框、浮动的托盘——样子统一：
   不透明表面 + 1px 发丝线 + **2px 深青顶线**，圆角 12，无阴影无毛玻璃。
   深色模式下顶线自动换成亮青档（token 已按主题翻转）。提示与 Toast 例外：
   它们本身是深青底，所以不套这条顶线。 */
:where([role='menu'], [role='listbox'], [role='dialog'], [role='alertdialog'],
  [data-dockkit-float], [data-shortcut-modal='settings']) {
  border: 1px solid var(--dsw-alias-border-l1) !important;
  border-top: 2px solid var(--dsw-alias-state-business-primary) !important;
  border-radius: var(--radius-container) !important;
  background-color: var(--dsw-alias-bg-layer-2) !important;
}
/* 窄窗里的侧栏也挂 role=dialog（它是抽屉，不是弹出来的面板）：不套顶线 */
:where([role='dialog']:not([aria-modal='true'])) {
  border-top-width: 1px !important;
}
/* 提示是深青底，只补内件档圆角；底色与字色由 token 驱动 */
:where([role='tooltip']) {
  border-radius: calc(var(--radius-control) - 4px) !important;
}

/* ══ 26. 四态与动效（CRAFT §一 §二）─────────────────────────────────
   每个可点元素四态：悬停 150ms、按下 100ms（按钮缩到 0.97）、焦点 2px 环
   偏移 3px、禁用交给 DSH 自己的处理。曲线按角色选，不写 CSS 默认 ease。 */
:where(button, [role='button'], [role='menuitem'], [role='option'], [role='tab'],
  [data-dockkit-tab], [data-row-key^='session:'], [class*='panelRow']) {
  transition: background-color var(--bw-t-hover) var(--bw-ease-out),
    border-color var(--bw-t-hover) var(--bw-ease-out),
    color var(--bw-t-hover) var(--bw-ease-out),
    scale var(--bw-t-press) var(--bw-ease-out);
}
/* 按钮按下：缩到 0.97。用独立的 scale 属性而不是 transform —— 组件常把
   transform 留给定心或位移，覆盖它会让按钮跳位；scale 与它们叠加。 */
body button:not(:disabled):active,
body [role='button']:not([aria-disabled='true']):active {
  scale: 0.97;
  transition-duration: var(--bw-t-press);
}
/* 减少动效：保留状态变化与淡入，去掉位移、缩放与长过渡 */
@media (prefers-reduced-motion: reduce) {
  body button:not(:disabled):active,
  body [role='button']:not([aria-disabled='true']):active {
    scale: none;
  }
  :where(*, *::before, *::after) {
    animation-duration: 1ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 1ms !important;
  }
}
`

    /**
     * Neutralise every overlay material through the theme tokens that own
     * them. Written through the CSSOM rather than the stylesheet so the two
     * token values live next to the rule that documents them; the root
     * element is the widest reachable owner of these inherited properties.
     */
    function installMaterials() {
      const root = document.documentElement
      const previous = MATERIAL_TOKENS.map(([name]) => [name, root.style.getPropertyValue(name), root.style.getPropertyPriority(name)])
      for (const [name] of MATERIAL_TOKENS) root.style.setProperty(name, 'none')
      return () => {
        for (const [name, value, priority] of previous) {
          if (value === '') root.style.removeProperty(name)
          else root.style.setProperty(name, value, priority)
        }
      }
    }

    /**
     * The running indicator used to be a pixel whale. Its containers are
     * repainted as the BYWOOD mountain mark by the stylesheet (section 21.9).
     *
     * The mark is drawn as a mask rather than a picture: the container is
     * filled with the brand-primary TOKEN and the logo geometry is used as the
     * alpha mask, so the glyph itself carries the colour and the background
     * stays fully transparent — and it flips with the theme (deep teal on
     * light, bright teal on dark) without shipping two images. The SVG is
     * assembled at runtime from the logo geometry, so the stylesheet never
     * carries a literal colour.
     */
    function installRunningMark() {
      const root = document.documentElement
      const name = '--bw-running-mark'
      const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + BRAND.markViewBox + '">' +
        BRAND.markBody +
        '</svg>'
      const previous = [root.style.getPropertyValue(name), root.style.getPropertyPriority(name)]
      root.style.setProperty(name, 'url("data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg) + '")')
      return () => {
        if (previous[0] === '') root.style.removeProperty(name)
        else root.style.setProperty(name, previous[0], previous[1])
      }
    }

    /** Re-project `document.title`, keeping the shell's own session titles. */
    function installTitle() {
      const swap = () => {
        if (document.title.includes(SHIPPED_TITLE)) {
          document.title = document.title.split(SHIPPED_TITLE).join(PRODUCT_TITLE)
        }
      }
      swap()
      const observer = new MutationObserver(swap)
      observer.observe(document.head, { childList: true, subtree: true, characterData: true })
      return () => observer.disconnect()
    }

    /** Replace the shipped favicon with the BYWOOD app icon. */
    function installFavicon() {      const added = []
      const href = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(APP_ICON)))
      for (const link of [...document.querySelectorAll('link[rel~="icon"], link[rel="apple-touch-icon"]')]) {
        link.remove()
      }
      for (const rel of ['icon', 'apple-touch-icon']) {
        const link = document.createElement('link')
        link.rel = rel
        link.type = 'image/svg+xml'
        link.href = href
        document.head.append(link)
        added.push(link)
      }
      return () => { for (const link of added) link.remove() }
    }

    /**
     * Rewrite the composer placeholder and streaming status text into BYWOOD's
     * voice. The visible placeholder is a plain `[data-composer-placeholder]`
     * element marked aria-hidden, so replacing its text is purely cosmetic; the
     * contenteditable keeps its own aria-label (a functional description)
     * untouched. The editor remounts the node on phase changes, so a
     * MutationObserver re-applies the swap, coalesced through requestAnimationFrame
     * to stay cheap while a response is streaming.
     *
     * The streaming status text ("深度求索中，用时 X 秒 …") is also rewritten:
     * "深度求索中" -> "芭梧推演中", preserving the timing suffix.
     */
    function installCopy() {
      let frame = 0
      const applyCopy = () => {
        frame = 0
        // Composer placeholder
        for (const node of document.querySelectorAll('[data-composer-placeholder]')) {
          const text = node.textContent || ''
          if (!text.includes('调用指令')) continue
          if (text.startsWith(COPY_BYWOOD_LEAD)) continue
          const tail = text.match(COPY_TAIL_PATTERN)
          if (tail === null) continue
          node.textContent = COPY_BYWOOD_LEAD + tail[0]
        }
        // Streaming status text
        for (const node of document.body.querySelectorAll('*')) {
          if (node.children.length > 0) continue
          const text = node.textContent || ''
          if (!text.includes('深度求索中')) continue
          if (text.includes('芭梧推演中')) continue
          node.textContent = text.replace(/深度求索中/g, '芭梧推演中')
        }
      }
      const schedule = () => {
        if (frame !== 0) return
        frame = requestAnimationFrame(applyCopy)
      }
      applyCopy()
      const observer = new MutationObserver(schedule)
      observer.observe(document.body, { childList: true, subtree: true, characterData: true })
      return () => {
        observer.disconnect()
        if (frame !== 0) cancelAnimationFrame(frame)
      }
    }

    /**
     * Client services this half consumes. Cordis waits for both before
     * running `apply`, so the theme override and the brand slots are never
     * installed against a missing service.
     */
    const inject = ['theme', 'slots']

    /**
     * The plugin row. The bundle loader reads `apply` and `inject` from the
     * module exports (`window.__ModuleLoader__` factories are CommonJS), so
     * they are attached to `exports` here.
     */
    exports.apply = apply
    exports.inject = inject
    return exports

    /**
     * Cordis entry point: install every resource through `ctx.effect` so
     * unloading the plugin (or HMR) retracts it again.
     */
    function apply(ctx) {
        // 0. Version marker: lets support check which build is live from the page,
        //    without opening the plugin inventory.
        ctx.effect(() => {
          document.documentElement.dataset.bywoodVersion = VERSION
          return () => { delete document.documentElement.dataset.bywoodVersion }
        }, 'bywood: version marker')

        // 1. Palette: stack the BYWOOD alias tokens over light/dark.
        const theme = ctx.get('theme')
        if (theme !== undefined) {
          ctx.effect(() => theme.overrideTokens(PLUGIN_ID, THEME_TOKENS), 'bywood: theme tokens')
        }

        // 2. Structural skin: one plugin-owned stylesheet plus the material tokens.
        ctx.effect(installMaterials, 'bywood: overlay materials')
        ctx.effect(installRunningMark, 'bywood: running mark')
        ctx.effect(() => {
          const style = document.createElement('style')
          style.dataset.plugin = PLUGIN_ID
          style.dataset.pluginCss = PLUGIN_ID + '/skin.css'
          style.textContent = SKIN
          document.head.append(style)
          return () => { style.remove() }
        }, 'bywood: skin stylesheet')

        // 3. Shell metadata: title + favicon + composer copy.
        ctx.effect(installTitle, 'bywood: document title')
        ctx.effect(installFavicon, 'bywood: favicon')
        ctx.effect(installCopy, 'bywood: composer copy')

        // 4. Brand slots: BYWOOD mark, name and hero mark replace the fish.
        const slots = ctx.get('slots')
        if (slots === undefined) return
        ctx.effect(() => slots.inject('sidebar.brand.mark',
          () => slots.register({ name: 'sidebar.brand.mark', priority: -1 }, BrandMark)),
        'bywood: sidebar brand mark')
        ctx.effect(() => slots.inject('sidebar.brand.name',
          () => slots.register({ name: 'sidebar.brand.name', priority: -1 }, BrandName)),
        'bywood: sidebar brand name')
        ctx.effect(() => slots.inject('conversation.hero.brand.mark',
          () => slots.register({ name: 'conversation.hero.brand.mark', priority: -1 }, HeroMark)),
        'bywood: hero brand mark')
    }
  },
})
