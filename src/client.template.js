/**
 * BYWOOD 芭梧 — client half.
 *
 * Re-skins the DeepSeek Harness web GUI with the BYWOOD design system (v7.1):
 * teal, ink and white, plus one orange that only ever means "needs you".
 * `scripts/build.mjs` assembles this file; edit the sources, not client.js:
 *
 *   - `docs/palette.json` + `src/dsh-tokens.mjs` — the DSH colour mapping.
 *     `ctx.theme.overrideTokens(...)` stacks it over the built-in light/dark
 *     themes, so components keep reading the same `--dsw-*` names.
 *   - `src/tokens.css` — type, radii and motion.
 *   - `styles/components.css` — what variables cannot express.
 *
 * The bundle is a lazy factory: nothing here runs until the module is
 * materialised. Every document-level resource is installed inside `apply`
 * through `ctx.effect`, so unloading the plugin (or HMR) removes it again.
 */

window.__ModuleLoader__.load({
  id: 'bywood-dsh-theme',
  factory(require) {
    // Loader factories are CommonJS: the module object is the export surface.
    const module = { exports: {} }
    const exports = module.exports

    const React = require('react')
    const h = React.createElement

    /** Generated: DSH colour variable → BYWOOD palette value for light and dark. */
    const THEME_TOKENS = __THEME_TOKENS__

    /** Generated: inline geometry of the BYWOOD logo originals (src/assets/*.svg). */
    const BRAND = __BRAND_SVG__

    /** Generated: the BYWOOD app icon (src/assets/icon.svg) verbatim. */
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

    /** Logo teal: the same in light and dark, and only ever used on the logo itself. */
    const LOGO_TEAL = 'var(--bw-field-brand)'

    /** The app icon, for the places DSH draws its own small square mark. */
    function BrandMark({ size }) {
      const edge = size || 24
      return h('svg', {
        className: 'bw-icon',
        viewBox: BRAND.iconViewBox,
        width: edge,
        height: edge,
        focusable: 'false',
        'aria-hidden': 'true',
        dangerouslySetInnerHTML: {
          __html: `<rect width="512" height="512" fill="${LOGO_TEAL}"/>` + BRAND.iconMarkBody,
        },
      })
    }

    /** Slot `sidebar.brand.name`: the horizontal logo, geometry and colours as drawn. */
    function BrandName() {
      return h('svg', {
        className: 'bw-logo',
        viewBox: BRAND.horizontalViewBox,
        height: 20,
        role: 'img',
        'aria-label': 'BYWOOD',
        focusable: 'false',
      },
      h('path', { fill: LOGO_TEAL, d: BRAND.markPath }),
      h('path', { fill: 'currentColor', d: BRAND.wordmarkPath }),
      h('path', { fill: LOGO_TEAL, d: BRAND.wPath }))
    }

    /** Slot `conversation.hero.brand.mark`: the empty-session cover. */
    function HeroMark() {
      return h('div', { className: 'bw-hero' },
        h('svg', {
          className: 'bw-hero-mark',
          viewBox: BRAND.markViewBox,
          focusable: 'false',
          'aria-hidden': 'true',
        }, h('path', { fill: 'currentColor', d: BRAND.markPath })),
        h('p', { className: 'bw-hero-line' }, '结构性复利 AI 工作台'))
    }

    /** Generated: fonts, palette variables, tokens.css and components.css. */
    const SKIN = `__SKIN__`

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
    function installFavicon() {
      const added = []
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
     * Rewrite two lines of shipped copy into BYWOOD's voice: the composer
     * placeholder, and the running status ("深度求索中…" → "芭梧推演中…").
     *
     * React owns both nodes. Assigning `textContent` would swap its text node
     * for a new one, and React then throws while unmounting ("The node to be
     * removed is not a child of this node") and takes the whole composer down
     * with it. So only the characters inside the existing text node change.
     *
     * Both nodes remount as the conversation moves on, hence the observer; work
     * is coalesced into one frame and looks at these two places only, which
     * keeps it cheap while an answer is streaming.
     */
    function installCopy() {
      let frame = 0
      const rewrite = (selector, change) => {
        for (const root of document.querySelectorAll(selector)) {
          const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
          for (let node = walker.nextNode(); node !== null; node = walker.nextNode()) {
            const next = change(node.data)
            if (next !== node.data) node.data = next
          }
        }
      }
      const applyCopy = () => {
        frame = 0
        rewrite('[data-composer-placeholder]', text => {
          const tail = text.match(COPY_TAIL_PATTERN)
          return tail === null ? text : COPY_BYWOOD_LEAD + tail[0]
        })
        rewrite('[data-chat-running]', text => text.replace('深度求索中', '芭梧推演中'))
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

        // 2. Structural skin: one plugin-owned stylesheet.
        ctx.effect(() => {
          const style = document.createElement('style')
          style.dataset.plugin = PLUGIN_ID
          style.dataset.pluginCss = PLUGIN_ID + '/skin.css'
          style.textContent = SKIN
          document.head.append(style)
          return () => { style.remove() }
        }, 'bywood: skin stylesheet')

        // 3. Shell metadata: title, favicon, composer copy.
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
