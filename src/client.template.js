/**
 * BYWOOD 芭梧 — client half.
 *
 * Re-skins the whole DeepSeek Harness Web GUI in the Gemini / Antigravity
 * design language, keeping BYWOOD's own logo and key colours (teal / ochre).
 * The skin is assembled by `scripts/build.mjs` from three sources:
 *
 *   - `src/dsh-token-map.json` — the DSH colour mapping, with the accent roles
 *     swapped for BYWOOD's teal / ochre. `ctx.theme.overrideTokens(...)` stacks
 *     it over the built-in light/dark themes, so components keep reading the
 *     same `--dsw-alias-*` names and never branch on the colour scheme.
 *   - `src/tokens.css` — every value the style uses (neutrals, type scale,
 *     radii, shadows, motion, fonts).
 *   - `styles/components.css` — what tokens cannot express: font stacks,
 *     elevation, and the handful of components that need selectors.
 *
 * The bundle is a lazy factory: nothing here runs until the module is
 * materialised. Every document-level resource is installed inside `apply`
 * through `ctx.effect`, so unloading the plugin (or HMR) removes it again.
 *
 * `sidebar.brand.mark`, `sidebar.brand.name` and `conversation.hero.brand.mark`
 * are replaced with the BYWOOD square icon and 芭梧 wordmark; the browser title
 * and favicon are projected to BYWOOD, because the shipped shell hardcodes its
 * product title and icon.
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



    /** Wordmark-only tight viewBox (excludes the left mountain mark in horizontal.svg). */
    const WORDMARK_VIEWBOX = '317 20 417 72'
    const WORDMARK_RATIO = 417 / 72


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

    /** The wordmark: BYWOOD with the W in the brand colour, tightly cropped so it centers cleanly. */
    function BywoodWordmark({ height }) {
      return h('svg', {
        viewBox: WORDMARK_VIEWBOX,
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

    /** Quiet time-of-day greeting + date for the blank-session hero. */
    function heroGreeting() {
      const now = new Date()
      const hour = now.getHours()
      const greet = hour >= 5 && hour < 11 ? '早安'
        : hour >= 11 && hour < 14 ? '午安'
        : hour >= 14 && hour < 18 ? '下午好'
        : hour >= 18 && hour < 23 ? '晚上好'
        : '夜深了'
      const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
      return `${greet} · ${now.getMonth() + 1}月${now.getDate()}日 ${weekdays[now.getDay()]}`
    }

    /**
     * The empty-session opener: a compact brand lockup (mountain mark + wordmark)
     * above BYWOOD's own slogan and a quiet time-aware greeting; DSH's own
     * headline text is hidden in CSS.
     */
    function BywoodHero() {
      return h('div', { className: 'bw-hero' },
        h('div', { className: 'bw-hero-lockup' },
          h(BywoodIcon, { size: 28 }),
          h(BywoodWordmark, { height: 20 })),
        h('p', { className: 'bw-hero-slogan' }, '结构性复利 AI 工作台'),
        h('p', { className: 'bw-hero-meta' }, heroGreeting()))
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
    const SKIN = `__SKIN__`


    /**
     * Replay the blank-session cover's entrance when the user clicks
     * "新会话" while the cover is already showing.
     *
     * The cover's three parts animate on mount, but React keeps the same node
     * mounted when a blank session is requested from the blank session page,
     * so a CSS animation alone plays only once. The replay only runs when the
     * very same node is still there two frames later; a freshly mounted cover
     * is already animating and must not be restarted.
     */
    function installHeroMotion() {
      let frame = 0
      const replay = () => {
        for (const hero of document.querySelectorAll('.bw-hero')) {
          hero.classList.add('bw-hero-restart')
          void hero.offsetWidth
          hero.classList.remove('bw-hero-restart')
        }
      }
      const onClick = event => {
        const target = event.target
        if (!(target instanceof Element)) return
        if (target.closest('[data-slot="sidebar.session.action"] button') === null) return
        const before = document.querySelector('.bw-hero')
        requestAnimationFrame(() => requestAnimationFrame(() => {
          if (before !== null && document.querySelector('.bw-hero') === before) replay()
        }))
      }
      document.addEventListener('click', onClick, true)
      return () => { document.removeEventListener('click', onClick, true) }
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
        ctx.effect(() => {
          const style = document.createElement('style')
          style.dataset.plugin = PLUGIN_ID
          style.dataset.pluginCss = PLUGIN_ID + '/skin.css'
          style.textContent = SKIN
          document.head.append(style)
          return () => { style.remove() }
        }, 'bywood: skin stylesheet')

        // 3. Shell metadata: title + favicon + composer copy + cover motion.
        ctx.effect(installTitle, 'bywood: document title')
        ctx.effect(installFavicon, 'bywood: favicon')
        ctx.effect(installCopy, 'bywood: composer copy')
        ctx.effect(installHeroMotion, 'bywood: hero motion')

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
