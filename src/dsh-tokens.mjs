// 把芭梧色板对到 DSH 的 --dsw-* 颜色变量上。
//
// 三条规矩（设计系统 v7.1），下面每一行都按它取值：
//   选中 = 标志青底、墨字；要按 = 墨底、白字；要处理 = 亮橘。三样不换用。
//   标志青只做底，不写字、不画细线；写字的青用深一档的 successDeep。
//   红只给出错和不能挽回的动作；增删不用红绿。
//
// 层次只靠底色：侧栏是页面灰，中间是白，画布上的块（输入框、代码、文件卡）又回到页面灰。
// 深色反过来一级级变亮：#101212 → #161919 → #1C2020 → #2A2F2F。

/** @param palette docs/palette.json */
export function themeTokens(palette) {
  const L = { ...palette.screen.light, ...palette.edge.light }
  const D = { ...palette.screen.dark, ...palette.edge.dark }
  const v = (light, dark) => ({ light, dark })
  const role = name => {
    if (!(name in L) || !(name in D)) throw new Error(`docs/palette.json 缺 ${name}`)
    return v(L[name], D[name])
  }

  const shell = role('bg')
  const canvas = v(L.surface, D.bgSecondary)
  const raised = role('surface')
  const block = v(L.bg, D.surface)
  const blockHover = v(L.bgSecondary, D.blockPrimary)
  // 亮色里控件常落在页面灰的块上，用半透明的灰才显得出来
  const control = v(L.fill, D.blockPrimary)
  const fill = role('fill')
  const t1 = role('textDark')
  const t2 = role('text')
  const t3 = role('textLight')
  const t4 = role('textFaint')
  const line = role('line')
  const edge = role('edge')
  const primary = role('primary')
  const onPrimary = role('onPrimary')
  const field = role('fieldBrand')
  const tint = role('tintPrimary')
  const teal = role('successDeep')
  const danger = role('danger')
  const none = v('transparent', 'transparent')
  const inkBlock = v(L.blockPrimary, D.blockPrimary)
  const onInk = v('#FFFFFF', '#FFFFFF')
  const onInkSoft = v('rgba(255,255,255,0.70)', 'rgba(255,255,255,0.70)')
  const flat = v('0 0 0 0 transparent', '0 0 0 0 transparent')
  const fade = (from, clear) => `linear-gradient(180deg, ${from} 20%, ${clear} 100%)`

  return {
    // 底
    '--dsw-alias-bg-base': canvas,
    '--dsw-alias-bg-layer-1': raised,
    '--dsw-alias-bg-layer-2': raised,
    '--dsw-alias-bg-layer-3': raised,
    '--dsw-alias-bg-layer-4': blockHover,
    '--dsw-alias-bg-elevated': raised,
    '--dsw-alias-bg-l1': raised,
    '--dsw-alias-bg-l2': block,
    '--dsw-alias-bg-module-platform': control,
    '--dsw-alias-bg-multi-select': control,
    '--dsw-alias-bg-overlay': blockHover,
    '--dsw-alias-bg-skeleton': role('skeleton'),
    '--dsw-alias-bg-document-preview': block,
    '--dsw-alias-bg-document-selection': v('rgba(126,209,205,0.40)', 'rgba(126,209,205,0.30)'),
    '--dsw-alias-bg-mask-1': role('scrim'),
    '--dsw-alias-bg-mask-3': role('scrim'),
    '--dsw-alias-bg-mask-drop': v('rgba(244,245,245,0.92)', 'rgba(16,18,18,0.92)'),
    '--dsw-specific-sidebar-fill': shell,
    '--dsw-specific-sidebar-tint': shell,
    '--dsw-specific-sidebar-wash-top': shell,
    '--dsw-specific-sidebar-wash-top-clear': shell,
    '--dsw-specific-sidebar-wash-bottom': shell,
    '--dsw-specific-sidebar-wash-bottom-clear': shell,
    '--dsw-specific-sidebar-glass-fill': raised,
    '--dsw-specific-sidebar-glass-hover': blockHover,
    '--dsw-specific-sidebar-glass-collapsed-fill': raised,
    '--dsw-specific-sidebar-glass-collapsed-hover': blockHover,
    '--dsw-specific-guide-hero': block,

    // 字
    '--dsw-alias-label-primary': t1,
    '--dsw-alias-label-primary-dimmed': t1,
    '--dsw-alias-label-primary-bluish': t1,
    '--dsw-alias-label-secondary': t2,
    '--dsw-alias-label-tertiary': t3,
    '--dsw-alias-label-caption': t3,
    '--dsw-alias-label-quaternary': t4,
    '--dsw-alias-label-dimmed': t4,
    '--dsw-alias-label-error': danger,
    '--dsw-alias-label-document-preview': t2,
    '--dsw-alias-label-primary-foreground': onPrimary,
    '--dsw-alias-label-primary-inverted': onPrimary,
    '--dsw-alias-label-on-color': onPrimary,
    '--dsw-alias-label-shimmer': t4,
    '--dsw-alias-label-deep-diving': t2,
    '--dsw-alias-label-deep-diving-shimmer': t4,
    '--dsw-alias-link': t1,
    '--dsw-alias-separator-primary': t4,

    // 线
    '--dsw-alias-border-l1': line,
    '--dsw-alias-border-l2': line,
    '--dsw-alias-border-l2-darkmode-thin': line,
    '--dsw-alias-border-l3': line,
    '--dsw-alias-border-l4': edge,
    '--dsw-alias-border-inverted': line,
    '--dsw-alias-border-inverted2': line,
    '--dsw-alias-border-selected': primary,
    '--dsw-alias-settings-card-stroke': none,
    '--dsw-alias-settings-card-fill': v(L.bg, D.bgSecondary),

    // 选中：标志青做底。底上的字由 components.css 压成墨。
    '--dsw-specific-sidebar-nav-item-active': field,
    '--dsw-specific-sidebar-nav-item-active-accent': field,
    '--dsw-specific-sidebar-right-flash': field,
    '--dsw-specific-bubble': field,
    '--dsw-specific-bubble-highlight': v('#BFE8E5', '#9ADFDB'),
    '--dsw-alias-appearance-selected-fill': tint,
    '--dsw-alias-appearance-selected-border': primary,
    '--dsw-alias-button-ghost-active-fill': tint,
    '--dsw-alias-button-ghost-active-hover': tint,
    '--dsw-alias-button-ghost-active-border': none,

    // 要按：墨底白字；深色里换成青底墨字
    '--dsw-alias-brand-primary': primary,
    '--dsw-alias-brand-primary-invert': onPrimary,
    '--dsw-alias-brand-primary-new-colorprimary-new-color': primary,
    '--dsw-alias-brand-text': t1,
    '--dsw-alias-button-primary-fill': primary,
    '--dsw-alias-button-primary-hover': role('primaryDark'),
    '--dsw-alias-button-primary-dimmed': fill,
    '--dsw-alias-button-info-fill': primary,
    '--dsw-alias-button-info-hover': role('primaryDark'),
    '--dsw-alias-button-contrast-fill': primary,
    '--dsw-alias-button-elevated-fill': control,
    '--dsw-alias-button-floating-fill': raised,
    '--dsw-alias-button-floating-hover': blockHover,
    '--dsw-alias-button-tool-bar-fill': fill,
    '--dsw-alias-button-tool-bar-hover': line,
    '--dsw-alias-button-tool-bar-fill-invisible': fill,
    '--dsw-alias-switch-thumb': raised,
    '--dsw-alias-interactive-bg-hover': fill,
    '--dsw-alias-interactive-bg-hover-solid': blockHover,
    '--dsw-alias-interactive-bg-hover-accent': line,
    '--dsw-alias-interactive-bg-active': line,
    '--dsw-alias-interactive-bg-hover-danger': v('rgba(217,43,60,0.08)', 'rgba(232,87,92,0.16)'),
    '--dsw-alias-fill-tsp-secondary': fill,
    '--dsw-focus-ring-color': primary,

    // 状态：橘只表示「这里要你处理」；写字用深一档的 accent
    '--dsw-alias-state-business-primary': primary,
    '--dsw-alias-state-business-tertiary': tint,
    '--dsw-alias-state-success-primary': teal,
    '--dsw-alias-state-success-secondary': role('success'),
    '--dsw-alias-state-success-tertiary': tint,
    '--dsw-alias-state-done-primary': role('success'),
    '--dsw-alias-state-warn-primary': role('accent'),
    '--dsw-alias-state-warn-label': role('accent'),
    '--dsw-alias-state-warn-secondary': role('accentMark'),
    '--dsw-alias-state-warn-tertiary': role('tintAccent'),
    '--dsw-alias-state-error-primary': danger,
    '--dsw-alias-state-error-secondary': danger,
    '--dsw-alias-state-idle-primary': t4,

    // 画布上的块
    '--dsw-specific-input-major': block,
    '--dsw-specific-login-input': block,
    '--dsw-specific-selector': control,
    '--dsw-specific-tip': block,
    '--dsw-alias-card-fill': block,
    '--dsw-alias-card-fill-hover': blockHover,
    '--dsw-alias-card-tile-fill': v(L.surface, D.blockPrimary),
    '--dsw-alias-turn-trigger-bg': block,
    '--dsw-alias-turn-trigger-bg-hover': blockHover,
    '--dsw-alias-markdown-code-block': block,
    '--dsw-alias-markdown-code-block-banner': block,
    '--dsw-alias-markdown-code-segment-selected': raised,
    '--dsw-alias-markdown-code-segment-unselected': control,
    '--dsw-alias-markdown-inline-code': fill,
    '--dsw-alias-markdown-tag': fill,
    '--dsw-alias-markdown-citation': control,
    '--dsw-alias-markdown-placeholder': block,
    '--dsw-specific-file-upload-track': line,

    // 增删：加的一行浅青底，去掉的一行灰底
    '--dsw-alias-code-diff-added': tint,
    '--dsw-alias-code-diff-deleted': fill,
    '--dsw-alias-file-diff-added-bg': tint,
    '--dsw-alias-file-diff-added-gutter': tint,
    '--dsw-alias-file-diff-added-marker': teal,
    '--dsw-alias-file-diff-deleted-bg': fill,
    '--dsw-alias-file-diff-deleted-gutter': fill,
    '--dsw-alias-file-diff-deleted-marker': t2,

    // 浮层：不透明，四边一条细线，没有投影和模糊
    '--dsw-menu-surface-fill': raised,
    '--dsw-menu-backdrop-filter': v('none', 'none'),
    '--dsw-specific-menu': raised,
    '--dsw-alias-menu-group-header-fill': raised,
    '--dsw-alias-menu-icon': t2,
    '--dsw-elevation-stroke-color': edge,
    '--dsw-shadow-lv1': flat,
    '--dsw-shadow-lv1-blur': flat,
    '--dsw-shadow-lv2': v(`0 0 0 1px ${L.edge}`, `0 0 0 1px ${D.edge}`),
    '--dsw-shadow-lv3': flat,
    '--dsw-alias-tooltip-bg': inkBlock,
    '--dsw-alias-tooltip-label': onInk,
    '--dsw-alias-tooltip-key-bg': v('rgba(255,255,255,0.16)', 'rgba(255,255,255,0.16)'),
    '--dsw-alias-toast-bg': inkBlock,
    '--dsw-alias-toast-label': onInk,
    '--dsw-alias-toast-action': field,
    '--dsw-alias-hovercard-bg': inkBlock,
    '--dsw-alias-hovercard-label-primary': onInk,
    '--dsw-alias-hovercard-label-secondary': onInkSoft,
    '--dsw-alias-hovercard-label-tertiary': onInkSoft,
    '--dsw-alias-hovercard-state-done': field,
    '--dsw-alias-hovercard-state-error': v(D.dangerDeep, D.dangerDeep),
    '--dsw-alias-scrollbar-bg-l1': edge,
    '--dsw-alias-scrollbar-bg-l2': edge,
    '--dsw-alias-scrollbar-hover-l1': t4,
    '--dsw-alias-scrollbar-hover-l2': t4,
    '--dsw-linear-gradient-think': v(fade(L.surface, 'rgba(255,255,255,0)'), fade(D.bgSecondary, 'rgba(22,25,25,0)')),
    '--dsw-linear-think-select': v(fade(L.bg, 'rgba(244,245,245,0)'), fade(D.surface, 'rgba(28,32,32,0)')),

    // 图、树、插画
    '--dsw-alias-chart-messages': v(palette.chart.light.categorical[0], palette.chart.dark.categorical[0]),
    '--dsw-alias-chart-tools': v(palette.chart.light.categorical[1], palette.chart.dark.categorical[1]),
    '--dsw-alias-chart-system': v(palette.chart.light.categorical[3], palette.chart.dark.categorical[3]),
    '--dsw-alias-trajectory-accent': primary,
    '--dsw-alias-json-tree-hover': fill,
    '--dsw-alias-json-tree-icon': t3,
    '--dsw-alias-json-tree-property': t1,
    '--dsw-alias-json-tree-punctuation': t3,
    '--dsw-alias-json-tree-keyword': teal,
    '--dsw-alias-json-tree-number': teal,
    '--dsw-alias-json-tree-string': t2,
    '--dsw-alias-illustration-background': block,
    '--dsw-alias-illustration-surface': raised,
    '--dsw-alias-illustration-backing': blockHover,
    '--dsw-alias-illustration-detail': v(L.fieldBrand, D.fieldBrand),
    '--dsw-alias-illustration-shadow': blockHover,
    '--dsw-alias-illustration-inset': control,

    // 桌面版首次引导：DSH 自带三色渐变边，压成一条细线
    '--dsw-alias-onboarding-accent': primary,
    '--dsw-alias-onboarding-card-fill': raised,
    '--dsw-alias-onboarding-secondary-fill': control,
    '--dsw-alias-onboarding-checkbox-border': edge,
    '--dsw-gradient-onboarding-blue-stops': v(`${L.edge}, ${L.edge}`, `${D.edge}, ${D.edge}`),
    '--dsw-gradient-onboarding-violet-stops': v(`${L.edge}, ${L.edge}`, `${D.edge}, ${D.edge}`),
    '--dsw-gradient-onboarding-cyan-stops': v(`${L.edge}, ${L.edge}`, `${D.edge}, ${D.edge}`),
  }
}

/** 皮肤样式表自己用的颜色变量（--bw-*），亮暗各一份，和上面同一个来源。 */
export function skinColors(palette) {
  const name = key => '--bw-' + key.replace(/[A-Z]/g, ch => '-' + ch.toLowerCase())
  const pick = ['primary', 'onPrimary', 'accent', 'accentMark', 'tintPrimary', 'fieldBrand', 'success', 'successDeep',
    'danger', 'bg', 'bgSecondary', 'surface', 'blockPrimary', 'fill', 'textDark', 'text', 'textLight', 'textFaint',
    'line', 'lineStrong', 'edge']
  const sheet = mode => {
    const source = { ...palette.screen[mode], ...palette.edge[mode] }
    return pick.map(key => {
      if (!(key in source)) throw new Error(`docs/palette.json 缺 ${mode}.${key}`)
      return `  ${name(key)}: ${source[key]};`
    }).join('\n')
  }
  // 标志青两种模式一样，上面的字也就一直是墨。
  const fixed = `  --bw-ink: ${palette.screen.light.textDark};\n  --bw-ink-soft: ${palette.screen.light.text};`
  return `:root {\n${sheet('light')}\n${fixed}\n}\n` +
    `:root:has(body[data-ds-dark-theme]), :root[data-theme='dark'] {\n  color-scheme: dark;\n${sheet('dark')}\n}\n`
}
