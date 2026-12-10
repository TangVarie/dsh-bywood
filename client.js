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
    const THEME_TOKENS = {
  "--dsw-alias-bg-base": {
    "light": "#ffffff",
    "dark": "#181a1d"
  },
  "--dsw-alias-bg-layer-1": {
    "light": "#ffffff",
    "dark": "#1f2328"
  },
  "--dsw-alias-bg-layer-2": {
    "light": "#ffffff",
    "dark": "#1f2328"
  },
  "--dsw-alias-bg-layer-3": {
    "light": "#ffffff",
    "dark": "#1f2328"
  },
  "--dsw-alias-bg-module-platform": {
    "light": "#f2f4f7",
    "dark": "#22262c"
  },
  "--dsw-alias-bg-multi-select": {
    "light": "#f2f4f7",
    "dark": "#22262c"
  },
  "--dsw-alias-bg-overlay": {
    "light": "#f2f4f7",
    "dark": "#22262c"
  },
  "--dsw-alias-card-fill": {
    "light": "#ffffff",
    "dark": "#1f2328"
  },
  "--dsw-alias-card-fill-hover": {
    "light": "#f2f4f7",
    "dark": "#22262c"
  },
  "--dsw-alias-label-primary": {
    "light": "#000000",
    "dark": "#e6e6e6"
  },
  "--dsw-alias-label-primary-dimmed": {
    "light": "#000000",
    "dark": "#e6e6e6"
  },
  "--dsw-alias-label-secondary": {
    "light": "rgb(0 0 0 / 0.55)",
    "dark": "rgb(255 255 255 / 0.55)"
  },
  "--dsw-alias-label-tertiary": {
    "light": "rgb(0 0 0 / 0.55)",
    "dark": "rgb(255 255 255 / 0.55)"
  },
  "--dsw-alias-label-caption": {
    "light": "rgb(0 0 0 / 0.55)",
    "dark": "rgb(255 255 255 / 0.55)"
  },
  "--dsw-alias-label-dimmed": {
    "light": "rgb(0 0 0 / 0.38)",
    "dark": "rgb(230 230 230 / 0.38)"
  },
  "--dsw-alias-label-primary-foreground": {
    "light": "#ffffff",
    "dark": "#0f0f0f"
  },
  "--dsw-alias-label-primary-inverted": {
    "light": "#ffffff",
    "dark": "#0f0f0f"
  },
  "--dsw-alias-brand-primary": {
    "light": "#1E5754",
    "dark": "#6AC1BD"
  },
  "--dsw-alias-brand-text": {
    "light": "#000000",
    "dark": "#e6e6e6"
  },
  "--dsw-alias-button-primary-fill": {
    "light": "#1E5754",
    "dark": "#6AC1BD"
  },
  "--dsw-alias-button-primary-hover": {
    "light": "#16413F",
    "dark": "#48A8A3"
  },
  "--dsw-alias-button-info-fill": {
    "light": "#1E5754",
    "dark": "#6AC1BD"
  },
  "--dsw-alias-border-l1": {
    "light": "rgb(0 0 0 / 0.04)",
    "dark": "rgb(255 255 255 / 0.06)"
  },
  "--dsw-alias-border-l2": {
    "light": "rgb(0 0 0 / 0.08)",
    "dark": "rgb(255 255 255 / 0.12)"
  },
  "--dsw-alias-border-l3": {
    "light": "rgb(0 0 0 / 0.08)",
    "dark": "rgb(255 255 255 / 0.12)"
  },
  "--dsw-alias-border-l4": {
    "light": "rgb(0 0 0 / 0.12)",
    "dark": "rgb(255 255 255 / 0.16)"
  },
  "--dsw-alias-border-selected": {
    "light": "#1E5754",
    "dark": "#6AC1BD"
  },
  "--dsw-alias-interactive-bg-hover": {
    "light": "rgb(0 0 0 / 0.08)",
    "dark": "rgb(230 230 230 / 0.08)"
  },
  "--dsw-alias-interactive-bg-hover-accent": {
    "light": "rgb(0 0 0 / 0.12)",
    "dark": "rgb(230 230 230 / 0.12)"
  },
  "--dsw-alias-interactive-bg-active": {
    "light": "#E3EFEF",
    "dark": "#163B39"
  },
  "--dsw-alias-interactive-bg-hover-solid": {
    "light": "#f2f4f7",
    "dark": "#22262c"
  },
  "--dsw-alias-link": {
    "light": "#B8502F",
    "dark": "#D97E55"
  },
  "--dsw-alias-state-business-primary": {
    "light": "#1E5754",
    "dark": "#6AC1BD"
  },
  "--dsw-alias-state-business-tertiary": {
    "light": "#E3EFEF",
    "dark": "#163B39"
  },
  "--dsw-alias-state-error-primary": {
    "light": "#de2d29",
    "dark": "#ff4c45"
  },
  "--dsw-alias-state-success-primary": {
    "light": "#008052",
    "dark": "#0ebc5f"
  },
  "--dsw-alias-state-success-tertiary": {
    "light": "#daf9d4",
    "dark": "#002220"
  },
  "--dsw-alias-state-warn-primary": {
    "light": "#9a4600",
    "dark": "#e86e00"
  },
  "--dsw-alias-state-warn-label": {
    "light": "#9a4600",
    "dark": "#e86e00"
  },
  "--dsw-alias-state-warn-tertiary": {
    "light": "#ffede1",
    "dark": "#753403"
  },
  "--dsw-alias-state-done-primary": {
    "light": "#7438d2",
    "dark": "#ad72ff"
  },
  "--dsw-alias-markdown-inline-code": {
    "light": "#f2f4f7",
    "dark": "#22262c"
  },
  "--dsw-alias-markdown-code-block": {
    "light": "#141414",
    "dark": "#171717"
  },
  "--dsw-alias-markdown-code-block-banner": {
    "light": "#141414",
    "dark": "#171717"
  },
  "--dsw-alias-tooltip-bg": {
    "light": "#303030",
    "dark": "#e3e3e3"
  },
  "--dsw-alias-tooltip-label": {
    "light": "#f2f2f2",
    "dark": "#303030"
  },
  "--dsw-alias-toast-bg": {
    "light": "#303030",
    "dark": "#e3e3e3"
  },
  "--dsw-alias-toast-label": {
    "light": "#f2f2f2",
    "dark": "#303030"
  },
  "--dsw-alias-scrollbar-bg-l1": {
    "light": "rgb(0 0 0 / 0.12)",
    "dark": "rgb(230 230 230 / 0.12)"
  },
  "--dsw-alias-scrollbar-bg-l2": {
    "light": "rgb(0 0 0 / 0.12)",
    "dark": "rgb(230 230 230 / 0.12)"
  },
  "--dsw-alias-scrollbar-hover-l1": {
    "light": "rgb(0 0 0 / 0.16)",
    "dark": "rgb(230 230 230 / 0.16)"
  },
  "--dsw-alias-scrollbar-hover-l2": {
    "light": "rgb(0 0 0 / 0.16)",
    "dark": "rgb(230 230 230 / 0.16)"
  },
  "--dsw-specific-sidebar-fill": {
    "light": "#f7f8fa",
    "dark": "#111315"
  },
  "--dsw-specific-sidebar-nav-item-active": {
    "light": "#E3EFEF",
    "dark": "#163B39"
  },
  "--dsw-specific-sidebar-nav-item-active-accent": {
    "light": "#E3EFEF",
    "dark": "#163B39"
  },
  "--dsw-specific-input-major": {
    "light": "#ffffff",
    "dark": "#1f2328"
  },
  "--dsw-specific-bubble": {
    "light": "#ffffff",
    "dark": "#20242a"
  },
  "--dsw-specific-selector": {
    "light": "#f2f4f7",
    "dark": "#22262c"
  },
  "--dsw-specific-tip": {
    "light": "#f2f4f7",
    "dark": "#22262c"
  },
  "--dsw-elevation-stroke-color": {
    "light": "transparent",
    "dark": "transparent"
  },
  "--dsw-focus-ring-color": {
    "light": "#000000",
    "dark": "#ffffff"
  },
  "--ds-ease-in-out": {
    "light": "cubic-bezier(0.2, 0, 0, 1)",
    "dark": "cubic-bezier(0.2, 0, 0, 1)"
  },
  "--dsw-alias-settings-card-stroke": {
    "light": "rgb(0 0 0 / 0.08)",
    "dark": "rgb(255 255 255 / 0.10)"
  },
  "--dsw-shadow-lv1": {
    "light": "0 0 12px 0 rgb(0 0 0 / 0.04)",
    "dark": "0 0 12px 0 rgb(0 0 0 / 0.30)"
  },
  "--dsw-shadow-lv2": {
    "light": "0 0 20px 0 rgb(0 0 0 / 0.08)",
    "dark": "0 0 20px 0 rgb(0 0 0 / 0.40)"
  },
  "--dsw-shadow-lv3": {
    "light": "0 0 24px 0 rgb(0 0 0 / 0.12)",
    "dark": "0 0 24px 0 rgb(0 0 0 / 0.50)"
  },
  "--dsw-alias-bg-l2": {
    "light": "#f2f4f7",
    "dark": "#22262c"
  },
  "--dsw-alias-json-tree-icon": {
    "light": "#808080",
    "dark": "#808080"
  },
  "--dsw-alias-json-tree-keyword": {
    "light": "#3186ff",
    "dark": "#3186ff"
  },
  "--dsw-alias-json-tree-number": {
    "light": "#3186ff",
    "dark": "#3186ff"
  },
  "--dsw-alias-json-tree-property": {
    "light": "#7372fe",
    "dark": "#7372fe"
  },
  "--dsw-alias-json-tree-punctuation": {
    "light": "#202124",
    "dark": "#e6e6e6"
  },
  "--dsw-alias-json-tree-string": {
    "light": "#2a9c00",
    "dark": "#7ed71e"
  },
  "--dsw-alias-onboarding-accent": {
    "light": "#1E5754",
    "dark": "#6AC1BD"
  },
  "--dsw-alias-bg-mask-1": {
    "light": "rgb(18 19 23 / 0.36)",
    "dark": "rgb(0 0 0 / 0.55)"
  },
  "--dsw-linear-gradient-think": {
    "light": "linear-gradient(180deg, #ffffff 20.19%, rgb(255 255 255 / 0) 100%)",
    "dark": "linear-gradient(180deg, #181a1d 20.19%, rgb(24 26 29 / 0) 100%)"
  },
  "--dsw-linear-think-select": {
    "light": "linear-gradient(180deg, #f2f4f7 20.19%, rgb(242 244 247 / 0) 100%)",
    "dark": "linear-gradient(180deg, #22262c 20.19%, rgb(34 38 44 / 0) 100%)"
  },
  "--dsw-alias-bg-skeleton": {
    "light": "rgb(0 0 0 / 0.08)",
    "dark": "rgb(230 230 230 / 0.08)"
  },
  "--dsw-alias-card-tile-fill": {
    "light": "#f2f4f7",
    "dark": "#22262c"
  },
  "--dsw-alias-label-on-color": {
    "light": "#ffffff",
    "dark": "#0f0f0f"
  },
  "--dsw-alias-label-document-preview": {
    "light": "rgb(0 0 0 / 0.55)",
    "dark": "rgb(255 255 255 / 0.55)"
  },
  "--dsw-alias-markdown-placeholder": {
    "light": "rgb(0 0 0 / 0.38)",
    "dark": "rgb(230 230 230 / 0.38)"
  },
  "--dsw-alias-border-inverted": {
    "light": "rgb(0 0 0 / 0.08)",
    "dark": "rgb(255 255 255 / 0.12)"
  },
  "--dsw-alias-border-inverted2": {
    "light": "rgb(0 0 0 / 0.08)",
    "dark": "rgb(255 255 255 / 0.12)"
  },
  "--dsw-alias-border-l2-darkmode-thin": {
    "light": "rgb(0 0 0 / 0.08)",
    "dark": "rgb(255 255 255 / 0.12)"
  },
  "--dsw-alias-interactive-bg-hover-danger": {
    "light": "#ffede1",
    "dark": "#753403"
  },
  "--dsw-alias-turn-trigger-bg": {
    "light": "#f2f4f7",
    "dark": "#22262c"
  },
  "--dsw-alias-turn-trigger-bg-hover": {
    "light": "rgb(0 0 0 / 0.08)",
    "dark": "rgb(230 230 230 / 0.08)"
  },
  "--dsw-alias-brand-primary-invert": {
    "light": "#FFFFFF",
    "dark": "#0F1318"
  },
  "--dsw-alias-button-elevated-fill": {
    "light": "#ffffff",
    "dark": "#1f2328"
  },
  "--dsw-alias-button-floating-fill": {
    "light": "#ffffff",
    "dark": "#1f2328"
  },
  "--dsw-alias-button-floating-hover": {
    "light": "#f2f4f7",
    "dark": "#22262c"
  },
  "--dsw-alias-button-ghost-active-hover": {
    "light": "rgb(0 0 0 / 0.08)",
    "dark": "rgb(230 230 230 / 0.08)"
  },
  "--dsw-alias-button-ghost-active-border": {
    "light": "rgb(0 0 0 / 0.08)",
    "dark": "rgb(255 255 255 / 0.12)"
  },
  "--dsw-alias-button-contrast-fill": {
    "light": "#000000",
    "dark": "#e6e6e6"
  },
  "--dsw-alias-button-tool-bar-fill": {
    "light": "rgb(0 0 0 / 0.08)",
    "dark": "rgb(230 230 230 / 0.08)"
  },
  "--dsw-alias-button-tool-bar-hover": {
    "light": "#f2f4f7",
    "dark": "#22262c"
  },
  "--dsw-alias-button-tool-bar-fill-invisible": {
    "light": "rgb(0 0 0 / 0.08)",
    "dark": "rgb(230 230 230 / 0.08)"
  },
  "--dsw-alias-switch-thumb": {
    "light": "#ffffff",
    "dark": "#1f2328"
  },
  "--dsw-menu-surface-fill": {
    "light": "#ffffff",
    "dark": "#1f2328"
  },
  "--dsw-alias-menu-group-header-fill": {
    "light": "#ffffff",
    "dark": "#1f2328"
  },
  "--dsw-specific-menu": {
    "light": "#ffffff",
    "dark": "#1f2328"
  },
  "--dsw-alias-menu-icon": {
    "light": "rgb(0 0 0 / 0.55)",
    "dark": "rgb(255 255 255 / 0.55)"
  },
  "--dsw-specific-login-input": {
    "light": "#ffffff",
    "dark": "#1f2328"
  },
  "--dsw-alias-markdown-code-segment-selected": {
    "light": "#ffffff",
    "dark": "#1f2328"
  },
  "--dsw-alias-markdown-code-segment-unselected": {
    "light": "#f2f4f7",
    "dark": "#22262c"
  },
  "--dsw-alias-markdown-tag": {
    "light": "rgb(0 0 0 / 0.08)",
    "dark": "rgb(230 230 230 / 0.08)"
  },
  "--dsw-alias-markdown-citation": {
    "light": "#f2f4f7",
    "dark": "#22262c"
  },
  "--dsw-alias-bg-document-preview": {
    "light": "#ffffff",
    "dark": "#181a1d"
  },
  "--dsw-specific-sidebar-glass-fill": {
    "light": "#f7f8fa",
    "dark": "#111315"
  },
  "--dsw-specific-sidebar-glass-hover": {
    "light": "#f2f4f7",
    "dark": "#22262c"
  },
  "--dsw-specific-sidebar-glass-collapsed-fill": {
    "light": "#f7f8fa",
    "dark": "#111315"
  },
  "--dsw-specific-sidebar-glass-collapsed-hover": {
    "light": "#f2f4f7",
    "dark": "#22262c"
  },
  "--dsw-specific-sidebar-tint": {
    "light": "#f7f8fa",
    "dark": "#111315"
  },
  "--dsw-specific-sidebar-wash-top": {
    "light": "#f7f8fa",
    "dark": "#111315"
  },
  "--dsw-specific-sidebar-wash-bottom": {
    "light": "#f7f8fa",
    "dark": "#111315"
  },
  "--dsw-specific-sidebar-wash-top-clear": {
    "light": "#f7f8fa",
    "dark": "#111315"
  },
  "--dsw-specific-sidebar-wash-bottom-clear": {
    "light": "#f7f8fa",
    "dark": "#111315"
  },
  "--dsw-alias-state-success-secondary": {
    "light": "#008052",
    "dark": "#0ebc5f"
  },
  "--dsw-alias-state-warn-secondary": {
    "light": "#9a4600",
    "dark": "#e86e00"
  },
  "--dsw-alias-state-error-secondary": {
    "light": "#de2d29",
    "dark": "#ff4c45"
  },
  "--dsw-alias-state-idle-primary": {
    "light": "rgb(0 0 0 / 0.12)",
    "dark": "rgb(255 255 255 / 0.16)"
  },
  "--dsw-alias-toast-action": {
    "light": "#f2f2f2",
    "dark": "#303030"
  },
  "--dsw-alias-hovercard-bg": {
    "light": "#303030",
    "dark": "#e3e3e3"
  },
  "--dsw-alias-hovercard-label-primary": {
    "light": "#f2f2f2",
    "dark": "#303030"
  },
  "--dsw-alias-hovercard-label-secondary": {
    "light": "#f2f2f2",
    "dark": "#303030"
  },
  "--dsw-alias-hovercard-label-tertiary": {
    "light": "#f2f2f2",
    "dark": "#303030"
  },
  "--dsw-alias-hovercard-state-done": {
    "light": "#f2f2f2",
    "dark": "#303030"
  },
  "--dsw-alias-hovercard-state-error": {
    "light": "#de2d29",
    "dark": "#ff4c45"
  },
  "--dsw-alias-illustration-background": {
    "light": "#ffffff",
    "dark": "#181a1d"
  },
  "--dsw-alias-illustration-surface": {
    "light": "#f2f4f7",
    "dark": "#22262c"
  },
  "--dsw-alias-illustration-backing": {
    "light": "rgb(0 0 0 / 0.08)",
    "dark": "rgb(255 255 255 / 0.12)"
  },
  "--dsw-alias-illustration-detail": {
    "light": "rgb(0 0 0 / 0.38)",
    "dark": "rgb(230 230 230 / 0.38)"
  },
  "--dsw-alias-illustration-shadow": {
    "light": "#f2f4f7",
    "dark": "#22262c"
  },
  "--dsw-alias-illustration-inset": {
    "light": "#f2f4f7",
    "dark": "#22262c"
  },
  "--dsw-alias-label-shimmer": {
    "light": "rgb(0 0 0 / 0.08)",
    "dark": "rgb(230 230 230 / 0.08)"
  },
  "--dsw-alias-code-diff-deleted": {
    "light": "#ffdeec",
    "dark": "#3c0202"
  },
  "--dsw-alias-file-diff-deleted-bg": {
    "light": "#ffdeec",
    "dark": "#3c0202"
  },
  "--dsw-alias-file-diff-deleted-gutter": {
    "light": "#ffdeec",
    "dark": "#3c0202"
  },
  "--dsw-alias-file-diff-deleted-marker": {
    "light": "#de2d29",
    "dark": "#ff4c45"
  },
  "--dsw-alias-chart-system": {
    "light": "rgb(0 0 0 / 0.55)",
    "dark": "rgb(255 255 255 / 0.55)"
  },
  "--dsw-specific-file-upload-track": {
    "light": "rgb(0 0 0 / 0.08)",
    "dark": "rgb(255 255 255 / 0.12)"
  },
  "--dsw-specific-guide-hero": {
    "light": "#f2f4f7",
    "dark": "#22262c"
  },
  "--dsw-alias-brand-primary-new-colorprimary-new-color": {
    "light": "#1E5754",
    "dark": "#6AC1BD"
  },
  "--dsw-alias-brand-accent": {
    "light": "#B8502F",
    "dark": "#D97E55"
  },
  "--dsw-alias-button-primary-dimmed": {
    "light": "#E3EFEF",
    "dark": "#163B39"
  },
  "--dsw-alias-button-info-hover": {
    "light": "#16413F",
    "dark": "#48A8A3"
  },
  "--dsw-alias-label-primary-bluish": {
    "light": "#1E5754",
    "dark": "#6AC1BD"
  },
  "--dsw-alias-specific-sidebar-nav-item-active-accent": {
    "light": "#E3EFEF",
    "dark": "#163B39"
  },
  "--dsw-specific-sidebar-right-flash": {
    "light": "#1E5754",
    "dark": "#6AC1BD"
  },
  "--dsw-alias-trajectory-accent": {
    "light": "#1E5754",
    "dark": "#6AC1BD"
  },
  "--dsw-alias-button-ghost-active-fill": {
    "light": "#E3EFEF",
    "dark": "#163B39"
  },
  "--dsw-alias-bg-document-selection": {
    "light": "#E3EFEF",
    "dark": "#163B39"
  },
  "--dsw-specific-bubble-highlight": {
    "light": "#E3EFEF",
    "dark": "#163B39"
  },
  "--dsw-alias-label-deep-diving": {
    "light": "#1E5754",
    "dark": "#6AC1BD"
  },
  "--dsw-alias-label-deep-diving-shimmer": {
    "light": "#E3EFEF",
    "dark": "#163B39"
  },
  "--dsw-alias-code-diff-added": {
    "light": "#E3EFEF",
    "dark": "#163B39"
  },
  "--dsw-alias-file-diff-added-bg": {
    "light": "#E3EFEF",
    "dark": "#163B39"
  },
  "--dsw-alias-file-diff-added-gutter": {
    "light": "#E3EFEF",
    "dark": "#163B39"
  },
  "--dsw-alias-file-diff-added-marker": {
    "light": "#1E5754",
    "dark": "#6AC1BD"
  },
  "--dsw-alias-chart-messages": {
    "light": "#1E5754",
    "dark": "#6AC1BD"
  },
  "--dsw-alias-chart-tools": {
    "light": "#B8502F",
    "dark": "#D97E55"
  }
}

    /** Generated: inline geometry of the BYWOOD logo originals (logo/*.svg). */
    const BRAND = {
  "iconViewBox": "0 0 512 512",
  "iconMarkBody": "<g transform=\"translate(71.68 199.29) scale(1.26030)\"> <path fill=\"#FFFFFF\" d=\"M67.727 34.135C32.985 45.255 0 45.001 0 45.001L0 45.001L0 51.75C0 51.75 32.855 52.048 67.502 40.949L67.502 40.949C103.083 29.553 140.552 6.749 146.251 6.749L146.251 6.749C151.956 6.749 189.472 29.567 225.076 40.975L225.076 40.975C259.694 52.066 292.502 51.75 292.502 51.75L292.502 51.75L292.502 45.001C292.502 45.001 259.826 45.36 225.309 34.291L225.309 34.291C189.665 22.865 152.058 0 146.44 0L146.44 0C140.655 0 103.273 22.756 67.727 34.135M67.313 56.789C32.182 59.782 0 58.502 0 58.502L0 58.502L0 65.251C0 65.251 32.178 66.531 67.277 63.538L67.277 63.538C97.807 60.934 130.553 54 146.251 54L146.251 54C161.942 54 194.648 60.931 225.156 63.535L225.156 63.535C260.284 66.528 292.502 65.251 292.502 65.251L292.502 65.251L292.502 58.502C292.502 58.502 260.273 59.779 225.171 56.782L225.171 56.782C194.687 54.182 162.036 47.251 146.44 47.251L146.44 47.251C130.65 47.251 97.869 54.185 67.313 56.789M0 72L0 78.749C0 78.749 135 74.251 146.251 74.251L146.251 74.251C157.502 74.251 292.502 78.749 292.502 78.749L292.502 78.749L292.502 72C292.502 72 157.502 67.502 146.44 67.502L146.44 67.502C135 67.502 0 72 0 72M0 90L292.502 90L292.502 83.251L0 83.251Z\"/> </g>",
  "bandsViewBox": "0 0 512 512",
  "bandsBody": "<g transform=\"translate(30.7 216.1) scale(1.54037)\"> <path fill=\"#FFFFFF\" d=\"M67.727 34.135C32.985 45.255 0 45.001 0 45.001L0 45.001L0 51.75C0 51.75 32.855 52.048 67.502 40.949L67.502 40.949C103.083 29.553 140.552 6.749 146.251 6.749L146.251 6.749C151.956 6.749 189.472 29.567 225.076 40.975L225.076 40.975C259.694 52.066 292.502 51.75 292.502 51.75L292.502 51.75L292.502 45.001C292.502 45.001 259.826 45.36 225.309 34.291L225.309 34.291C189.665 22.865 152.058 0 146.44 0L146.44 0C140.655 0 103.273 22.756 67.727 34.135\"/> </g>",
  "markViewBox": "0 0 292.502 90",
  "markBody": "<path fill=\"currentColor\" d=\"M67.727 34.135C32.985 45.255 0 45.001 0 45.001L0 45.001L0 51.75C0 51.75 32.855 52.048 67.502 40.949L67.502 40.949C103.083 29.553 140.552 6.749 146.251 6.749L146.251 6.749C151.956 6.749 189.472 29.567 225.076 40.975L225.076 40.975C259.694 52.066 292.502 51.75 292.502 51.75L292.502 51.75L292.502 45.001C292.502 45.001 259.826 45.36 225.309 34.291L225.309 34.291C189.665 22.865 152.058 0 146.44 0L146.44 0C140.655 0 103.273 22.756 67.727 34.135M67.313 56.789C32.182 59.782 0 58.502 0 58.502L0 58.502L0 65.251C0 65.251 32.178 66.531 67.277 63.538L67.277 63.538C97.807 60.934 130.553 54 146.251 54L146.251 54C161.942 54 194.648 60.931 225.156 63.535L225.156 63.535C260.284 66.528 292.502 65.251 292.502 65.251L292.502 65.251L292.502 58.502C292.502 58.502 260.273 59.779 225.171 56.782L225.171 56.782C194.687 54.182 162.036 47.251 146.44 47.251L146.44 47.251C130.65 47.251 97.869 54.185 67.313 56.789M0 72L0 78.749C0 78.749 135 74.251 146.251 74.251L146.251 74.251C157.502 74.251 292.502 78.749 292.502 78.749L292.502 78.749L292.502 72C292.502 72 157.502 67.502 146.44 67.502L146.44 67.502C135 67.502 0 72 0 72M0 90L292.502 90L292.502 83.251L0 83.251Z\"/>",
  "horizontalViewBox": "0 0 733.115 90.004",
  "markPath": "M67.727 34.134C32.981 45.259 0 45.001 0 45.001L0 45.001L0 51.753C0 51.753 32.854 52.051 67.498 40.953L67.498 40.953C103.08 29.553 140.549 6.753 146.251 6.753L146.251 6.753C151.953 6.753 189.472 29.571 225.076 40.978L225.076 40.978C259.691 52.066 292.497 51.753 292.497 51.753L292.497 51.753L292.497 45.001C292.497 45.001 259.825 45.36 225.309 34.295L225.309 34.295C189.665 22.866 152.058 0 146.436 0L146.436 0C140.654 0 103.269 22.76 67.727 34.134M67.312 56.789C32.177 59.782 0 58.502 0 58.502L0 58.502L0 65.251C0 65.251 32.174 66.535 67.276 63.542L67.276 63.542C97.807 60.935 130.548 54 146.251 54L146.251 54C161.938 54 194.643 60.935 225.155 63.535L225.155 63.535C260.279 66.531 292.497 65.251 292.497 65.251L292.497 65.251L292.497 58.502C292.497 58.502 260.268 59.779 225.167 56.782L225.167 56.782C194.686 54.182 162.036 47.251 146.436 47.251L146.436 47.251C130.65 47.251 97.865 54.186 67.312 56.789M0 72.004L0 78.753C0 78.753 135 74.252 146.251 74.252L146.251 74.252C157.497 74.252 292.497 78.753 292.497 78.753L292.497 78.753L292.497 72.004C292.497 72.004 157.497 67.502 146.436 67.502L146.436 67.502C135 67.502 0 72.004 0 72.004M0 90.004L292.498 90.004L292.498 83.251L0 83.251Z",
  "wordmarkPath": "M622.377 25.873C617.639 28.847 613.981 32.916 611.403 38.073L611.403 38.073C608.821 43.237 607.53 48.975 607.53 55.288L607.53 55.288C607.53 61.906 608.759 67.841 611.221 73.092L611.221 73.092C613.679 78.343 617.261 82.459 621.967 85.43L621.967 85.43C626.672 88.404 632.272 89.895 638.77 89.895L638.77 89.895C645.327 89.895 650.971 88.404 655.708 85.43L655.708 85.43C660.444 82.459 664.04 78.343 666.498 73.092L666.498 73.092C668.959 67.841 670.188 61.906 670.188 55.288L670.188 55.288C670.188 48.975 668.897 43.237 666.315 38.073L666.315 38.073C663.738 32.916 660.064 28.847 655.297 25.873L655.297 25.873C650.53 22.899 645.021 21.408 638.77 21.408L638.77 21.408C632.578 21.408 627.112 22.899 622.377 25.873M630.072 74.182C627.614 72.331 625.716 69.782 624.381 66.535L624.381 66.535C623.043 63.288 622.377 59.567 622.377 55.379L622.377 55.379C622.377 51.371 623.043 47.79 624.381 44.633L624.381 44.633C625.716 41.477 627.614 38.986 630.072 37.164L630.072 37.164C632.53 35.342 635.429 34.433 638.77 34.433L638.77 34.433C642.166 34.433 645.113 35.342 647.602 37.164L647.602 37.164C650.09 38.986 651.988 41.477 653.293 44.633L653.293 44.633C654.599 47.79 655.254 51.371 655.254 55.379L655.254 55.379C655.254 59.567 654.599 63.288 653.293 66.535L653.293 66.535C651.988 69.782 650.09 72.331 647.602 74.182L647.602 74.182C645.113 76.037 642.166 76.96 638.77 76.96L638.77 76.96C635.429 76.96 632.53 76.037 630.072 74.182M557.625 25.873C552.891 28.847 549.232 32.916 546.65 38.073L546.65 38.073C544.068 43.237 542.781 48.975 542.781 55.288L542.781 55.288C542.781 61.906 544.01 67.841 546.468 73.092L546.468 73.092C548.927 78.343 552.508 82.459 557.214 85.43L557.214 85.43C561.92 88.404 567.519 89.895 574.018 89.895L574.018 89.895C580.574 89.895 586.221 88.404 590.956 85.43L590.956 85.43C595.694 82.459 599.29 78.343 601.748 73.092L601.748 73.092C604.206 67.841 605.436 61.906 605.436 55.288L605.436 55.288C605.436 48.975 604.145 43.237 601.566 38.073L601.566 38.073C598.985 32.916 595.312 28.847 590.549 25.873L590.549 25.873C585.781 22.899 580.269 21.408 574.018 21.408L574.018 21.408C567.825 21.408 562.359 22.899 557.625 25.873M565.319 74.182C562.861 72.331 560.963 69.782 559.629 66.535L559.629 66.535C558.294 63.288 557.625 59.567 557.625 55.379L557.625 55.379C557.625 51.371 558.294 47.79 559.629 44.633L559.629 44.633C560.963 41.477 562.861 38.986 565.319 37.164L565.319 37.164C567.782 35.342 570.679 34.433 574.018 34.433L574.018 34.433C577.417 34.433 580.363 35.342 582.85 37.164L582.85 37.164C585.342 38.986 587.235 41.477 588.545 44.633L588.545 44.633C589.846 47.79 590.501 51.371 590.501 55.379L590.501 55.379C590.501 59.567 589.846 63.288 588.545 66.535L588.545 66.535C587.235 69.782 585.342 72.331 582.85 74.182L582.85 74.182C580.363 76.037 577.417 76.96 574.018 76.96L574.018 76.96C570.679 76.96 567.782 76.037 565.319 74.182M675.104 22.684L675.104 88.709L698.512 88.709C709.258 88.709 717.713 85.916 723.873 80.331L723.873 80.331C730.036 74.746 733.115 66.215 733.115 54.742L733.115 54.742C733.115 47.942 731.781 42.142 729.108 37.345L729.108 37.345C726.439 32.55 722.6 28.91 717.589 26.419L717.589 26.419C712.581 23.928 706.647 22.684 699.785 22.684L699.785 22.684ZM689.312 34.797L698.327 34.797C704.763 34.797 709.698 36.648 713.126 40.353L713.126 40.353C716.555 44.055 718.272 48.942 718.272 55.015L718.272 55.015C718.272 62.662 716.526 68.16 713.036 71.499L713.036 71.499C709.545 74.836 704.217 76.506 697.054 76.506L697.054 76.506L689.312 76.506ZM413.042 22.684L397.927 48.731L397.745 48.731L383.265 22.684L366.236 22.684L390.457 62.753L390.457 88.709L404.665 88.709L404.665 62.844L429.163 22.684ZM317.876 22.684L317.876 88.709L346.745 88.709C353.483 88.709 358.995 87.179 363.276 84.11L363.276 84.11C367.556 81.044 369.694 76.265 369.694 69.768L369.694 69.768C369.694 65.698 368.54 62.222 366.236 59.339L366.236 59.339C363.926 56.455 360.134 54.68 354.85 54.011L354.85 54.011L354.85 53.738C359.04 52.829 362.166 51.142 364.232 48.684L364.232 48.684C366.294 46.226 367.326 43.327 367.326 39.985L367.326 39.985C367.326 36.465 366.342 33.4 364.366 30.79L364.366 30.79C362.392 28.179 359.647 26.175 356.127 24.779L356.127 24.779C352.603 23.382 348.625 22.684 344.195 22.684L344.195 22.684ZM331.992 34.888L341.465 34.888C345.167 34.888 347.93 35.434 349.752 36.528L349.752 36.528C351.571 37.618 352.483 39.2 352.483 41.262L352.483 41.262C352.483 43.51 351.723 45.284 350.206 46.59L350.206 46.59C348.686 47.895 346.439 48.549 343.465 48.549L343.465 48.549L331.992 48.549ZM331.992 60.204L343.741 60.204C347.505 60.204 350.341 60.902 352.254 62.299L352.254 62.299C354.166 63.695 355.123 65.851 355.123 68.764L355.123 68.764C355.123 71.436 354.181 73.397 352.301 74.64L352.301 74.64C350.418 75.884 347.959 76.506 344.923 76.506L344.923 76.506L331.992 76.506Z",
  "wPath": "M530.996 22.502L501.749 85.182L501.749 22.502L490.498 22.502L488.246 22.502L476.995 22.502L447.749 85.182L447.749 22.502L434.246 22.502L434.246 90L445.497 90L447.749 90L458.995 90L488.246 27.324L488.246 90L499.498 90L501.749 90L512.999 90L544.497 22.502Z"
}

    /** Generated: the BYWOOD app icon (logo/icon.svg) verbatim. */
    const APP_ICON = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\" role=\"img\" aria-label=\"BYWOOD\">\n  <rect width=\"512\" height=\"512\" fill=\"#1E5754\"/>\n  <g transform=\"translate(71.68 199.29) scale(1.26030)\">\n    <path fill=\"#FFFFFF\" d=\"M67.727 34.135C32.985 45.255 0 45.001 0 45.001L0 45.001L0 51.75C0 51.75 32.855 52.048 67.502 40.949L67.502 40.949C103.083 29.553 140.552 6.749 146.251 6.749L146.251 6.749C151.956 6.749 189.472 29.567 225.076 40.975L225.076 40.975C259.694 52.066 292.502 51.75 292.502 51.75L292.502 51.75L292.502 45.001C292.502 45.001 259.826 45.36 225.309 34.291L225.309 34.291C189.665 22.865 152.058 0 146.44 0L146.44 0C140.655 0 103.273 22.756 67.727 34.135M67.313 56.789C32.182 59.782 0 58.502 0 58.502L0 58.502L0 65.251C0 65.251 32.178 66.531 67.277 63.538L67.277 63.538C97.807 60.934 130.553 54 146.251 54L146.251 54C161.942 54 194.648 60.931 225.156 63.535L225.156 63.535C260.284 66.528 292.502 65.251 292.502 65.251L292.502 65.251L292.502 58.502C292.502 58.502 260.273 59.779 225.171 56.782L225.171 56.782C194.687 54.182 162.036 47.251 146.44 47.251L146.44 47.251C130.65 47.251 97.869 54.185 67.313 56.789M0 72L0 78.749C0 78.749 135 74.251 146.251 74.251L146.251 74.251C157.502 74.251 292.502 78.749 292.502 78.749L292.502 78.749L292.502 72C292.502 72 157.502 67.502 146.44 67.502L146.44 67.502C135 67.502 0 72 0 72M0 90L292.502 90L292.502 83.251L0 83.251Z\"/>\n  </g>\n</svg>"

    const PLUGIN_ID = 'bywood-dsh-theme'

    /** Package version, injected by scripts/build.mjs from package.json. */
    const VERSION = '2.0.4'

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
    const SKIN = `
@font-face {
  font-family: 'Google Sans Flex';
  src: url(data:font/woff2;base64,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) format('woff2');
  font-weight: 280 560;
  font-stretch: 92% 100%;
  font-display: swap;
}
@font-face {
  font-family: 'Google Sans Code';
  src: url(data:font/woff2;base64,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) format('woff2');
  font-weight: 100 900;
  font-display: swap;
}

/*
 * tokens.css — 唯一的数值来源。组件样式只允许引用这里的变量，不允许再写字面量。
 *
 * 来源标记：
 *   [G]  gemini.google.com 线上样式表实测（2026-12-07，body.lm-component-theme，--lumi-sys-* / --gem-sys-*）
 *   [A]  antigravity.google.com（Antigravity 应用的网页端）线上样式表实测（--ga-* 与 seed 体系）
 *   [AM] antigravity.google 官网实测
 *   [D]  推导值：原站没有对应项，按同一体系的规律补出，可以调整
 *
 * 明暗两套用 light-dark() 写在同一处，跟随根元素的 color-scheme。
 */

:root {
  /* ───────────── 1. 中性色（Antigravity 浅灰壳 + 纯白内嵌画布） ───────────── */
  --ui-shell:              light-dark(#f7f8fa, #111315); /* 窗口外壳与侧栏：极浅冷微灰 / 沉静墨黑 */
  --ui-surface-background: light-dark(#f7f8fa, #111315); /* 最底层，窗口留白 */
  --ui-surface:            light-dark(#ffffff, #181a1d); /* 内嵌对话画布：纯白 / 深灰炭黑 */
  --ui-surface-bright:     light-dark(#ffffff, #1f2328); /* 抬起的面：输入框、卡片、菜单 */
  --ui-surface-dim:        light-dark(#f2f4f7, #22262c); /* 陷下的面：行内代码、内嵌字段 */
  --ui-bubble-surface:     light-dark(#ffffff, #20242a); /* 用户消息气泡：轻盈纯白面配发丝描边 */
  --ui-hairline-border:    light-dark(rgb(0 0 0 / 0.08), rgb(255 255 255 / 0.10)); /* 气泡与画布发丝描边 */
  --ui-switch-track:       light-dark(rgb(0 0 0 / 0.16), rgb(255 255 255 / 0.22)); /* 开关关闭态轨道 */
  --ui-on-surface:         light-dark(#000000, #e6e6e6); /* 正文 */
  --ui-on-surface-variant: light-dark(rgb(0 0 0 / 0.55), rgb(255 255 255 / 0.55)); /* 次级文字，用透明度不用灰色十六进制 */
  --ui-on-surface-low:     light-dark(rgb(0 0 0 / 0.08), rgb(255 255 255 / 0.12)); /* 分隔线 */
  --ui-on-surface-disabled: light-dark(rgb(0 0 0 / 0.38), rgb(230 230 230 / 0.38));
  --ui-overlay-container:  light-dark(rgb(255 255 255 / 0.5), rgb(255 255 255 / 0.08)); /* 叠在画布上的半透明容器 */
  --ui-inverse-surface:    light-dark(#303030, #e3e3e3); /* 提示气泡、轻提示 */
  --ui-inverse-on-surface: light-dark(#f2f2f2, #303030);
  --ui-scrim:              light-dark(rgb(18 19 23 / 0.36), rgb(0 0 0 / 0.55)); /* [AM] 弹窗遮罩 */

  /* ───────────── 2. 强调色 [G] ───────────── */
  --ui-accent:           light-dark(#9dd2ff, #1f3b9b); /* 发送按钮底色；上面的图标用 on-surface */
  --ui-accent-container: light-dark(#dcf1ff, #192967);
  --ui-accent-fixed:     #3186ff;                      /* 只用于角标、状态点、进度头 */
  --ui-link:             light-dark(#1157ce, #a1c9ff); /* [A] 需要与正文区分的链接 */
  --ui-focus-ring:       light-dark(#000000, #ffffff); /* 键盘焦点：2px 实线，外偏移 2px */

  /* ───────────── 3. 语义色 [G] ───────────── */
  --ui-error:               light-dark(#de2d29, #ff4c45);
  --ui-error-container:     light-dark(#ffdeec, #3c0202);
  --ui-positive:            light-dark(#008052, #0ebc5f);
  --ui-positive-container:  light-dark(#daf9d4, #002220);
  --ui-warning:             light-dark(#9a4600, #e86e00);
  --ui-warning-container:   light-dark(#ffede1, #753403);
  --ui-info:                light-dark(#1157ce, #4e8ff8);
  --ui-info-container:      light-dark(#e7f2ff, #04409f);
  --ui-done:                light-dark(#7438d2, #ad72ff);
  --ui-done-container:      light-dark(#f7ecfe, #5629a4);

  /* ───────────── 4. 代码 [G]：代码块在明暗两种模式下都是深色 ───────────── */
  --ui-code-surface:  light-dark(#141414, #171717);
  --ui-code-text:     #ffffff;
  --ui-code-grey:     #808080;
  --ui-code-blue:     #3186ff;
  --ui-code-purple:   #7372fe;
  --ui-code-pink:     #fb71f4;
  --ui-code-red:      #ff5e16;
  --ui-code-yellow:   #ffbe00;
  --ui-code-turquoise:#00bba4;
  --ui-code-green:    light-dark(#2a9c00, #7ed71e);
  --ui-code-citron:   light-dark(#a09d25, #e8fd00);

  /* ───────────── 5. 只在"模型正在工作"时出现的颜色 [G] ───────────── */
  --ui-glow-chat:      light-dark(#9dd2ff, #1f3b9b);
  --ui-glow-task-base: light-dark(#3186ff, #3d2898);
  --ui-glow-task-mid:  #5259fd;
  /* light-dark() 只接受颜色，不接受渐变，所以色谱分两个变量，由组件按当前模式二选一。首尾同色，可以无缝循环。 */
  --ui-spectrum-light: linear-gradient(90deg, #3c90ff 0%, #ad72ff 10%, #f96bd6 20%, #ff5a59 30%, #ff9238 40%, #ffcf03 50%, #88de42 60%, #60d673 70%, #00bdd2 80%, #4fa0ff 90%, #3c90ff 100%);
  --ui-spectrum-dark: linear-gradient(90deg, #336ef3 0%, #9254ea 9%, #f63bb3 18%, #ed3733 27%, #ff6b2b 38%, #fec700 47%, #ffdb0f 56%, #57c200 65%, #00af57 74%, #009aaa 83%, #3279f9 92%, #336ef3 100%);
  /* 组件实际用的是这一条：把两套色谱按同一组位置合成一条，每个色标用 light-dark() 取值，
     这样跟随根元素的 color-scheme，不需要读 body[data-ds-dark-theme]。首尾同色，可无缝循环。 */
  --ui-spectrum: linear-gradient(90deg,
    light-dark(#3c90ff, #336ef3) 0%, light-dark(#ad72ff, #9254ea) 10%, light-dark(#f96bd6, #f63bb3) 20%,
    light-dark(#ff5a59, #ed3733) 30%, light-dark(#ff9238, #ff6b2b) 40%, light-dark(#ffcf03, #fec700) 50%,
    light-dark(#88de42, #ffdb0f) 60%, light-dark(#60d673, #57c200) 70%, light-dark(#00bdd2, #00af57) 80%,
    light-dark(#4fa0ff, #009aaa) 90%, light-dark(#3c90ff, #336ef3) 100%);

  /* ───────────── 6. 状态层 [G]：交互反馈只叠加 on-surface 的透明度，不换颜色 ───────────── */
  --ui-state-hover:   light-dark(rgb(0 0 0 / 0.08), rgb(230 230 230 / 0.08));
  --ui-state-focus:   light-dark(rgb(0 0 0 / 0.08), rgb(230 230 230 / 0.08));
  --ui-state-pressed: light-dark(rgb(0 0 0 / 0.12), rgb(230 230 230 / 0.12));
  --ui-state-dragged: light-dark(rgb(0 0 0 / 0.16), rgb(230 230 230 / 0.16));
  --ui-state-disabled: light-dark(rgb(0 0 0 / 0.12), rgb(230 230 230 / 0.12));

  /* ───────────── 7. 阴影与输入框：零偏移、大模糊、极低透明度；浮起的面不加描边 ───────────── */
  --ui-elevation-1: 0 0 20px 0 light-dark(rgb(0 0 0 / 0.04), rgb(0 0 0 / 0.28));
  --ui-elevation-2: 0 0 20px 0 light-dark(rgb(0 0 0 / 0.11), rgb(0 0 0 / 0.40));
  /* 输入框：单层中性发丝描边 + 极淡中性投影（不带色相、不用渐变、不叠外框） */
  --ui-elevation-composer:
    0 0 0 1px light-dark(rgb(0 0 0 / 0.08), rgb(255 255 255 / 0.10)),
    0 2px 10px -4px light-dark(rgb(0 0 0 / 0.12), rgb(0 0 0 / 0.45));
  --ui-elevation-composer-focus:
    0 0 0 1px light-dark(rgb(0 0 0 / 0.16), rgb(255 255 255 / 0.18)),
    0 4px 16px -6px light-dark(rgb(0 0 0 / 0.16), rgb(0 0 0 / 0.55));
  /* 用户消息气泡：无填充，靠这层投影在白画布上浮起来（Antigravity 的做法） */
  --ui-elevation-bubble:
    0 1px 2px 0 light-dark(rgb(0 0 0 / 0.07), rgb(0 0 0 / 0.45)),
    0 6px 16px -6px light-dark(rgb(0 0 0 / 0.10), rgb(0 0 0 / 0.40));

  /* ───────────── 8. 圆角 [G] ───────────── */
  --ui-radius-xs: 4px;
  --ui-radius-sm: 8px;
  --ui-radius-md: 12px;
  --ui-radius-lg: 16px;
  --ui-radius-lg-inc: 20px;
  --ui-radius-lg-max: 24px;
  --ui-radius-xl: 28px;
  --ui-radius-xl-inc: 32px;
  --ui-radius-xl-max: 40px;
  --ui-radius-xxl: 48px;
  --ui-radius-full: 9999px;

  /* ───────────── 9. 间距 [G] ───────────── */
  --ui-space-xs: 4px;
  --ui-space-s: 8px;
  --ui-space-m: 12px;
  --ui-space-l: 16px;
  --ui-space-xl: 20px;
  --ui-space-xxl: 24px;
  --ui-space-xxxl: 28px;

  /* ───────────── 10. 动效 [G] ───────────── */
  --ui-ease-standard:   cubic-bezier(0.2, 0, 0, 1);       /* standard 与 emphasized 是同一条曲线 */
  --ui-ease-decelerate: cubic-bezier(0.05, 0.7, 0.1, 1);  /* 进入 */
  --ui-ease-accelerate: cubic-bezier(0.3, 0, 0.8, 0.15);  /* 退出 */
  --ui-dur-short-2: 100ms;
  --ui-dur-short-3: 150ms;
  --ui-dur-short-4: 200ms;
  --ui-dur-medium-1: 250ms;
  --ui-dur-medium-2: 300ms;
  --ui-dur-medium-4: 400ms;
  --ui-dur-long-2: 500ms;
  --ui-dur-long-4: 600ms;

  /* ───────────── 11. 尺寸 [G] ───────────── */
  --ui-button-height: 40px;        /* 文字按钮：胶囊形，左右内边距 24px，文字 15px */
  --ui-icon-button-xs: 24px;
  --ui-icon-button-sm: 36px;
  --ui-icon-button-md: 48px;
  --ui-menu-row: 36px;             /* 菜单行、侧栏行；带副标题时 52px */
  --ui-menu-row-stacked: 52px;
  --ui-composer-min-height: 64px;
  --ui-composer-max-width: 660px;
  --ui-composer-send: 36px;
  --ui-dialog-max-width: 560px;
  --ui-icon-s: 16px;               /* 图标字重 500 */
  --ui-icon-m: 18px;               /* 图标字重 500 */
  --ui-icon-l: 20px;               /* 图标字重 400 */
  --ui-icon-xl: 24px;              /* 图标字重 400 */

  /* ───────────── 12. 工作台密度 [A]：文件树、工具调用行、终端、设置表格 ───────────── */
  --wb-control-xs: 24px;
  --wb-control-sm: 28px;
  --wb-control-md: 32px;
  --wb-radius-sm: 4px;
  --wb-radius-md: 6px;
  --wb-radius-lg: 8px;
  --wb-radius-xl: 12px;
  --wb-space-1: 4px;
  --wb-space-1-5: 6px;
  --wb-space-2: 8px;
  --wb-space-2-5: 10px;
  --wb-space-3: 12px;
  --wb-space-4: 16px;
  --wb-border: light-dark(rgb(0 0 0 / 0.075), rgb(255 255 255 / 0.05)); /* 工作台用细线分区，不用阴影 */
  --wb-hover: light-dark(rgb(0 0 0 / 0.08), rgb(255 255 255 / 0.10));
  --wb-sidebar-width: 248px;       /* [D] 产品截图估算约 240–250px */

  /* ───────────── 13. 字体 ───────────── */
  /* Google Sans Flex / Google Sans Code 均为 SIL OFL 1.1，随插件本地打包，不走 CDN。
     Flex 不含中文字形，中文落到系统字体；后半段沿用 DeepSeek Harness 自带的回退栈。 */
  --ui-font-text: "Google Sans Flex", -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC",
    "Hiragino Sans GB", "Microsoft YaHei UI", "Microsoft YaHei", "Helvetica Neue", Helvetica, Arial, sans-serif;
  --ui-font-code: "Google Sans Code", "SF Mono", "JetBrains Mono", "Fira Code", Consolas, "Liberation Mono",
    Menlo, Courier, "PingFang SC", "Microsoft YaHei";
}

/* ───────────── BYWOOD 重点色（唯一偏离规范色阶的一处）─────────────────
   规范第 2 组的强调色是 Gemini 的浅蓝 / 蓝；这里换成芭梧自己的青与赭，
   其余色阶、字阶、圆角、阴影、动效全部照规范不动。
   取值来自 docs/palette.json：标志青 #7ED1CD、深青 #1E5754、亮青 #6AC1BD、
   淡青 #E3EFEF、墨青 #163B39、赭石 #B8502F、深色赭 #D97E55。 */
:root {
  --ui-accent:           light-dark(#7ED1CD, #6AC1BD); /* 发送按钮底：标志青 / 深色亮青，上面一律压墨字 */
  --ui-on-accent:        #0f0f0f;                      /* 青面上的墨字与图标（亮青/标志青上对比度 ≥ 8.8:1） */
  --ui-accent-container: light-dark(#E3EFEF, #163B39);
  --ui-accent-fixed:     light-dark(#1E5754, #6AC1BD); /* 角标、状态点、进度头 */
  --ui-link:             light-dark(#B8502F, #D97E55); /* 赭石：链接与信号 */
}
/* 确保 DSH 深色模式和本地预览页都能正确翻转 light-dark()。
   DSH 在 <html> 上写 data-ds-theme-source（light / dark / system），
   在 <body> 上写 data-ds-dark-theme；预览页用 data-theme。 */
html[data-theme='dark'],
html[data-ds-theme-source='dark'],
html:has(body[data-ds-dark-theme]) {
  color-scheme: dark;
}

/* ───────────── 14. 字阶 [G] ─────────────
 * 写法规则（跨平台必须照做）：
 *   font-weight            只决定中文回退到系统字体的哪一档，只取 400 / 500 / 600；
 *   font-variation-settings 决定 Flex 的精确字重、字宽和圆度，三个轴每次都写全（漏写的轴会被重置为默认值）。
 * 行高有两套：拉丁文字一套，中日韩一套（Gemini 对非拉丁语言单独加高行距）。
 */
.t-display-l  { font: 400 42px/48px var(--ui-font-text); font-variation-settings: "wght" 280, "wdth" 100, "ROND" 100; }
.t-display-m  { font: 400 36px/44px var(--ui-font-text); font-variation-settings: "wght" 320, "wdth" 100, "ROND" 100; }
.t-display-s  { font: 400 32px/38px var(--ui-font-text); font-variation-settings: "wght" 360, "wdth" 100, "ROND" 100; }
.t-headline-l { font: 400 28px/36px var(--ui-font-text); font-variation-settings: "wght" 350, "wdth" 100, "ROND" 20; }
.t-headline-m { font: 400 24px/28px var(--ui-font-text); font-variation-settings: "wght" 380, "wdth" 100, "ROND" 20; }
.t-headline-s,
.t-title-l    { font: 500 20px/24px var(--ui-font-text); font-variation-settings: "wght" 470, "wdth" 94, "ROND" 20; }
.t-title-m    { font: 400 15px/20px var(--ui-font-text); font-variation-settings: "wght" 400, "wdth" 92, "ROND" 0; }
.t-title-s    { font: 400 13px/17px var(--ui-font-text); font-variation-settings: "wght" 400, "wdth" 92, "ROND" 0; }
.t-body-l     { font: 400 17px/24px var(--ui-font-text); font-variation-settings: "wght" 400, "wdth" 92, "ROND" 0; }
.t-body-m     { font: 400 15px/20px var(--ui-font-text); font-variation-settings: "wght" 400, "wdth" 92, "ROND" 0; }
.t-body-s     { font: 400 13px/17px var(--ui-font-text); font-variation-settings: "wght" 400, "wdth" 92, "ROND" 0; }
.t-label-l    { font: 400 17px/24px var(--ui-font-text); font-variation-settings: "wght" 370, "wdth" 92, "ROND" 0; }
.t-label-m    { font: 400 15px/20px var(--ui-font-text); font-variation-settings: "wght" 370, "wdth" 92, "ROND" 0; }
.t-label-s    { font: 400 13px/20px var(--ui-font-text); font-variation-settings: "wght" 370, "wdth" 92, "ROND" 0; }
.t-code       { font: 400 15px/20px var(--ui-font-code); }
.t-code-s     { font: 400 13px/20px var(--ui-font-code); }

/* 强调：全系统最重只到 540。中文回退：macOS 落到苹方 Semibold，Windows 落到雅黑 Bold。 */
.t-strong,
.t-body-l strong, .t-body-m strong, .t-body-s strong,
.t-title-m.is-emphasized, .t-title-s.is-emphasized {
  font-weight: 600;
  font-variation-settings: "wght" 540, "wdth" 92, "ROND" 0;
  font-synthesis-weight: none;
}

/* 中日韩行高 [G] */
:lang(zh) .t-display-l,  :lang(ja) .t-display-l,  :lang(ko) .t-display-l  { line-height: 54px; }
:lang(zh) .t-display-m,  :lang(ja) .t-display-m,  :lang(ko) .t-display-m  { line-height: 48px; }
:lang(zh) .t-display-s,  :lang(ja) .t-display-s,  :lang(ko) .t-display-s  { line-height: 43px; }
:lang(zh) .t-headline-l, :lang(ja) .t-headline-l, :lang(ko) .t-headline-l { line-height: 38px; }
:lang(zh) .t-headline-m, :lang(ja) .t-headline-m, :lang(ko) .t-headline-m { line-height: 34px; }
:lang(zh) .t-headline-s, :lang(ja) .t-headline-s, :lang(ko) .t-headline-s,
:lang(zh) .t-title-l,    :lang(ja) .t-title-l,    :lang(ko) .t-title-l    { line-height: 29px; }
:lang(zh) .t-body-l,     :lang(ja) .t-body-l,     :lang(ko) .t-body-l,
:lang(zh) .t-label-l,    :lang(ja) .t-label-l,    :lang(ko) .t-label-l    { line-height: 26px; }
:lang(zh) .t-body-m,     :lang(ja) .t-body-m,     :lang(ko) .t-body-m,
:lang(zh) .t-title-m,    :lang(ja) .t-title-m,    :lang(ko) .t-title-m,
:lang(zh) .t-label-m,    :lang(ja) .t-label-m,    :lang(ko) .t-label-m    { line-height: 24px; }
:lang(zh) .t-body-s,     :lang(ja) .t-body-s,     :lang(ko) .t-body-s,
:lang(zh) .t-title-s,    :lang(ja) .t-title-s,    :lang(ko) .t-title-s,
:lang(zh) .t-label-s,    :lang(ja) .t-label-s,    :lang(ko) .t-label-s    { line-height: 21px; }

/* ───────────── 15. 兼容回退：不支持 light-dark() 的浏览器 ─────────────
   桌面端（Electron 44 / Chromium 144，macOS 与 Windows 同一构建）原生支持
   light-dark()；这里只为网页版落在老版本 Safari / Firefox 时兜底：那种环境下
   上面所有 light-dark() 变量会整体失效，面会变成透明。直接给浅色值，深色跟随
   DSH 写在 <body> 上的 data-ds-dark-theme。 */
@supports not (color: light-dark(#000000, #ffffff)) {
  :root {
    --ui-shell: #f7f8fa;
    --ui-surface-background: #f7f8fa;
    --ui-surface: #ffffff;
    --ui-surface-bright: #ffffff;
    --ui-surface-dim: #f2f4f7;
    --ui-bubble-surface: #ffffff;
    --ui-hairline-border: rgb(0 0 0 / 0.08);
    --ui-switch-track: rgb(0 0 0 / 0.16);
    --ui-on-surface: #000000;
    --ui-on-surface-variant: rgb(0 0 0 / 0.55);
    --ui-on-surface-low: rgb(0 0 0 / 0.08);
    --ui-on-surface-disabled: rgb(0 0 0 / 0.38);
    --ui-overlay-container: rgb(255 255 255 / 0.5);
    --ui-inverse-surface: #303030;
    --ui-inverse-on-surface: #f2f2f2;
    --ui-scrim: rgb(18 19 23 / 0.36);
    --ui-accent: #7ED1CD;
    --ui-on-accent: #0f0f0f;
    --ui-accent-container: #E3EFEF;
    --ui-accent-fixed: #1E5754;
    --ui-link: #B8502F;
    --ui-focus-ring: #000000;
    --ui-code-surface: #141414;
    --ui-code-green: #2a9c00;
    --ui-code-citron: #a09d25;
    --ui-state-hover: rgb(0 0 0 / 0.08);
    --ui-state-focus: rgb(0 0 0 / 0.08);
    --ui-state-pressed: rgb(0 0 0 / 0.12);
    --ui-state-dragged: rgb(0 0 0 / 0.16);
    --ui-state-disabled: rgb(0 0 0 / 0.12);
    --ui-elevation-1: 0 0 20px 0 rgb(0 0 0 / 0.04);
    --ui-elevation-2: 0 0 20px 0 rgb(0 0 0 / 0.11);
    --ui-elevation-composer: 0 0 0 1px rgb(0 0 0 / 0.08), 0 2px 10px -4px rgb(0 0 0 / 0.12);
    --ui-elevation-composer-focus: 0 0 0 1px rgb(0 0 0 / 0.16), 0 4px 16px -6px rgb(0 0 0 / 0.16);
    --ui-elevation-bubble: 0 1px 2px 0 rgb(0 0 0 / 0.07), 0 6px 16px -6px rgb(0 0 0 / 0.10);
    --ui-spectrum: linear-gradient(90deg, #3c90ff 0%, #ad72ff 10%, #f96bd6 20%, #ff5a59 30%, #ff9238 40%, #ffcf03 50%, #88de42 60%, #60d673 70%, #00bdd2 80%, #4fa0ff 90%, #3c90ff 100%);
    --wb-border: rgb(0 0 0 / 0.075);
    --wb-hover: rgb(0 0 0 / 0.08);
  }
  body[data-ds-dark-theme] {
    --ui-shell: #111315;
    --ui-surface-background: #111315;
    --ui-surface: #181a1d;
    --ui-surface-bright: #1f2328;
    --ui-surface-dim: #22262c;
    --ui-bubble-surface: #20242a;
    --ui-hairline-border: rgb(255 255 255 / 0.10);
    --ui-switch-track: rgb(255 255 255 / 0.22);
    --ui-on-surface: #e6e6e6;
    --ui-on-surface-variant: rgb(255 255 255 / 0.55);
    --ui-on-surface-low: rgb(255 255 255 / 0.12);
    --ui-on-surface-disabled: rgb(230 230 230 / 0.38);
    --ui-overlay-container: rgb(255 255 255 / 0.08);
    --ui-inverse-surface: #e3e3e3;
    --ui-inverse-on-surface: #303030;
    --ui-scrim: rgb(0 0 0 / 0.55);
    --ui-accent: #6AC1BD;
    --ui-accent-container: #163B39;
    --ui-accent-fixed: #6AC1BD;
    --ui-link: #D97E55;
    --ui-focus-ring: #ffffff;
    --ui-code-surface: #171717;
    --ui-code-green: #7ed71e;
    --ui-code-citron: #e8fd00;
    --ui-state-hover: rgb(230 230 230 / 0.08);
    --ui-state-focus: rgb(230 230 230 / 0.08);
    --ui-state-pressed: rgb(230 230 230 / 0.12);
    --ui-state-dragged: rgb(230 230 230 / 0.16);
    --ui-state-disabled: rgb(230 230 230 / 0.12);
    --ui-elevation-1: 0 0 20px 0 rgb(0 0 0 / 0.28);
    --ui-elevation-2: 0 0 20px 0 rgb(0 0 0 / 0.40);
    --ui-elevation-composer: 0 0 0 1px rgb(255 255 255 / 0.10), 0 2px 10px -4px rgb(0 0 0 / 0.45);
    --ui-elevation-composer-focus: 0 0 0 1px rgb(255 255 255 / 0.18), 0 4px 16px -6px rgb(0 0 0 / 0.55);
    --ui-elevation-bubble: 0 1px 2px 0 rgb(0 0 0 / 0.45), 0 6px 16px -6px rgb(0 0 0 / 0.40);
    --ui-spectrum: linear-gradient(90deg, #336ef3 0%, #9254ea 9%, #f63bb3 18%, #ed3733 27%, #ff6b2b 38%, #fec700 47%, #ffdb0f 56%, #57c200 65%, #00af57 74%, #009aaa 83%, #3279f9 92%, #336ef3 100%);
    --wb-border: rgb(255 255 255 / 0.05);
    --wb-hover: rgb(255 255 255 / 0.10);
  }
}

/*
 * components.css — 芭梧 × Gemini/Antigravity 风格的组件层。
 *
 * 数值全部来自 src/tokens.css；这里不写任何颜色字面量。
 * 写法约束（SKILL.md §2、§5.3）：
 *   - font-weight 只取 400 / 500 / 600；600 必须同时给 font-variation-settings 且 wght ≤ 540
 *   - font-variation-settings 每次写全 "wght" / "wdth" / "ROND"
 *   - 浮起的面不同时带描边；阴影只引用 --ui-elevation-*
 *   - 过渡不用 ease 关键字；:hover 一律包在 @media (hover: hover) 里
 *   - 胶囊与正圆同时写 corner-shape: round（DSH 全局给圆角加了超椭圆平滑）
 *   - 不覆盖 --dsh-content-font-size（正文字号由用户在设置里调）
 *   - 不动菜单的半透明与模糊
 */

/* ── 1. 字体栈（DSH 声明在 :root，这里用 html:root 提高一层优先级）───── */
html:root {
  --dsh-font-family-text-default: var(--ui-font-text);
  --dsh-font-family-code-default: var(--ui-font-code);
}

/* ── 1b. 正文字号：对话区与输入框 15px 起步 ─────────────────────────────
   DSH 把 --dsh-content-font-size 作为内联样式写在 body 上（默认 14），样式表
   改不了 body 本身，但可以在下层重新声明。这里先在 body 上读出用户值，再在
   对话区与输入框上把它抬到 max(15px, 用户值)：用户调得更大仍然生效，调小则
   被抬到 15。工作区域（工具卡、文件卡、终端、队列）保持用户原值，不跟着放大。 */
html:root body {
  --bw-user-size: var(--dsh-content-font-size, 14px);
  --bw-content-size: max(15px, var(--bw-user-size));
  --bw-content-delta: calc(var(--bw-content-size) - 14px);
}
html body [data-conversation-content],
html body [data-composer-card] {
  --dsh-content-font-size: var(--bw-content-size);
  --dsh-content-font-delta: var(--bw-content-delta);
}
html body [data-conversation-content] :where([data-chat-call-id], [data-changed-files], [data-terminal], [data-dockkit-pane], [data-turn-process], [data-step-process], [data-queue-dock]) {
  --dsh-content-font-size: var(--bw-user-size);
  --dsh-content-font-delta: calc(var(--bw-user-size) - 14px);
}

/* ── 2. 面与阴影：零偏移、大模糊、极低透明度；输入框是唯一带纵向偏移的 ── */
body,
body * {
  --dsw-elevation-panel: var(--ui-elevation-1);
  --dsw-elevation-prominent: var(--ui-elevation-2);
  --dsw-elevation-soft: var(--ui-elevation-composer);
}

/* ── 3. 外壳与内嵌画布：浅灰外壳无分隔线 + 纯白圆角发丝描边内嵌画布 ────── */
body {
  background-color: var(--ui-shell);
}
[class*='sidebarCol'] {
  border-right: none;
}
/* 中间列四边内缩 8px，让画布像一张浮在浅灰外壳上的卡片 */
[class*='centerCol'] {
  margin: var(--ui-space-s);
  border: var(--dsh-hairline-width, 1px) solid var(--ui-hairline-border);
  border-radius: var(--ui-radius-lg);
  corner-shape: round;
}
/* 正文栏收窄到约一半列宽（DSH 内置的用户覆盖变量），长行更耐读、两侧留白更足 */
[data-conversation-scroll] {
  --dsh-chat-user-width: clamp(560px, 52vw, 720px);
}

/* ── 4. 侧栏极简降噪：轻盈导航行 + 淡灰分组标 + 安静的新建按钮 ────────── */
[data-slot='sidebar.session.action'] button {
  height: 32px;
  background: var(--ui-surface-dim);
  border: 0;
  border-radius: var(--wb-radius-lg);
  color: var(--ui-on-surface);
}
@media (hover: hover) {
  [data-slot='sidebar.session.action'] button:hover {
    background: var(--ui-state-hover);
  }
}
[class*='panelRow'] {
  min-height: 30px;
  border-radius: var(--wb-radius-lg);
  font-size: 13px;
  line-height: 17px;
  font-variation-settings: "wght" 400, "wdth" 92, "ROND" 0;
  color: var(--ui-on-surface-variant);
  transition: background-color var(--ui-dur-short-3) var(--ui-ease-standard),
    color var(--ui-dur-short-3) var(--ui-ease-standard);
}
@media (hover: hover) {
  [class*='panelRow']:hover {
    color: var(--ui-on-surface);
  }
}
[class*='panelRow'][aria-current='true'],
[class*='panelRow'][aria-selected='true'] {
  color: var(--ui-on-surface);
}
[class*='sectionLabel'] {
  font-size: 13px;
  line-height: 20px;
  font-variation-settings: "wght" 370, "wdth" 92, "ROND" 0;
  color: var(--ui-on-surface-disabled);
}
[data-row-key^='session:'] {
  min-height: var(--wb-control-sm);
  border-radius: var(--wb-radius-lg);
  font-size: 13px;
  line-height: 17px;
  font-variation-settings: "wght" 400, "wdth" 92, "ROND" 0;
  color: var(--ui-on-surface-variant);
  transition: background-color var(--ui-dur-short-3) var(--ui-ease-standard),
    color var(--ui-dur-short-3) var(--ui-ease-standard);
}
@media (hover: hover) {
  [data-row-key^='session:']:hover {
    color: var(--ui-on-surface);
  }
}
[data-row-key^='session:'][aria-selected='true'] {
  color: var(--ui-on-surface);
}
[class*='timestamp'] {
  font-size: 13px;
  line-height: 17px;
  font-variation-settings: "wght" 400, "wdth" 92, "ROND" 0;
  color: var(--ui-on-surface-disabled);
}

/* ── 5. 输入框：纯白面 + 中性发丝描边 + 极淡中性投影；发送按钮用标志青 ──
   DSH 的输入框读 --dsw-radius-panel 与 --dsw-elevation-soft；
   发送按钮读 --dsw-alias-button-info-fill / --dsw-alias-label-on-color，
   这两个变量别处也在用，所以只在输入框根节点上重新声明。
   不加任何色相渐变：输入框是全界面唯一的浮起面，保持干净中性。 */
[data-composer-card] {
  --dsw-radius-panel: var(--ui-radius-xl-inc);
  --dsw-alias-button-info-fill: var(--ui-accent);
  --dsw-alias-label-on-color: var(--ui-on-accent);
  background: var(--ui-surface-bright);
  min-height: 56px;
  transition: box-shadow var(--ui-dur-short-4) var(--ui-ease-standard);
}
[data-composer-card]:focus-within {
  --dsw-elevation-soft: var(--ui-elevation-composer-focus);
}
[data-composer-placeholder],
[data-composer-input]::placeholder {
  color: var(--ui-on-surface-variant);
}

/* ── 6. 用户消息气泡：纯白面 + 1px 发丝描边 + 20px 圆角（尾角 4px），
      另起一条规则叠分层投影，让气泡在白画布上有重心（无填充但浮起）────── */
[data-message-bubble] {
  background: var(--ui-bubble-surface);
  border: var(--dsh-hairline-width, 1px) solid var(--ui-hairline-border);
  border-radius: var(--ui-radius-lg-inc) var(--ui-radius-lg-inc) var(--ui-radius-xs) var(--ui-radius-lg-inc);
  padding: var(--ui-space-m) var(--ui-space-l);
  color: var(--ui-on-surface);
}
[data-message-bubble] {
  box-shadow: var(--ui-elevation-bubble);
}

/* ── 7. 回答正文：不加气泡不加卡片，直接排在画布上 ─────────────────────
   DSH 的 markdown 样式用 font 简写（var(--dsw-font-markdown-h*)），并且它的
   样式表可能晚于插件注入：只写 font-weight / font-size 会被简写盖掉。所以这里
   直接覆盖那几个变量，并给正文的选择器加一层 html body 提高优先级。
   字号沿用 DSH 的 --dsh-content-font-delta：用户调字号时标题跟着走。 */
html:root body {
  --dsw-font-markdown-h1: 400 calc(24px + var(--bw-content-delta, 0px)) / calc(32px + var(--bw-content-delta, 0px)) var(--ui-font-text);
  --dsw-font-markdown-h2: 400 calc(20px + var(--bw-content-delta, 0px)) / calc(28px + var(--bw-content-delta, 0px)) var(--ui-font-text);
  --dsw-font-markdown-h3: 500 calc(17px + var(--bw-content-delta, 0px)) / calc(24px + var(--bw-content-delta, 0px)) var(--ui-font-text);
  --dsw-font-markdown-h4: 500 calc(15px + var(--bw-content-delta, 0px)) / calc(22px + var(--bw-content-delta, 0px)) var(--ui-font-text);
  --dsw-font-markdown-base-strong: 500 calc(15px + var(--bw-content-delta, 0px)) / calc(22px + var(--bw-content-delta, 0px)) var(--ui-font-text);
}
/* 中日韩行高（tokens.css §14）：标题与正文行距单独加高，避免汉字贴行 */
html:root:where(:lang(zh), :lang(ja), :lang(ko)) body {
  --dsw-font-markdown-h1: 400 calc(24px + var(--bw-content-delta, 0px)) / calc(34px + var(--bw-content-delta, 0px)) var(--ui-font-text);
  --dsw-font-markdown-h2: 400 calc(20px + var(--bw-content-delta, 0px)) / calc(29px + var(--bw-content-delta, 0px)) var(--ui-font-text);
  --dsw-font-markdown-h3: 500 calc(17px + var(--bw-content-delta, 0px)) / calc(26px + var(--bw-content-delta, 0px)) var(--ui-font-text);
  --dsw-font-markdown-h4: 500 calc(15px + var(--bw-content-delta, 0px)) / calc(24px + var(--bw-content-delta, 0px)) var(--ui-font-text);
  --dsw-font-markdown-base-strong: 500 calc(15px + var(--bw-content-delta, 0px)) / calc(24px + var(--bw-content-delta, 0px)) var(--ui-font-text);
}
html body [data-conversation-content] {
  color: var(--ui-on-surface);
}
html body [data-conversation-content] :where(p, li, td, th, dt, dd) {
  font-variation-settings: "wght" 400, "wdth" 92, "ROND" 0;
}
html body [data-conversation-content] p {
  margin: 0 0 var(--ui-space-l);
  text-wrap: pretty;
}
html body [data-conversation-content] p:last-child {
  margin-bottom: 0;
}

/* 7.1 标题：字号越大字重越轻（字重与字宽由上面的变量给定，这里只补可变轴） */
html body [data-conversation-content] :where(h1, h2, h3, h4, h5, h6) {
  margin: var(--ui-space-xl) 0 var(--ui-space-m);
  letter-spacing: 0;
  text-wrap: balance;
  color: var(--ui-on-surface);
}
html body [data-conversation-content] :where(h1, h2) {
  font-variation-settings: "wght" 350, "wdth" 100, "ROND" 20;
}
html body [data-conversation-content] h2 {
  font-variation-settings: "wght" 380, "wdth" 100, "ROND" 20;
}
html body [data-conversation-content] :where(h3, h4, h5, h6) {
  font-variation-settings: "wght" 470, "wdth" 94, "ROND" 20;
}

/* 7.2 强调：全系统最重只到 540。标题内部的 strong 继承标题字重（DSH 的
   markdown 渲染器把标题文字包在 strong 里，不排除的话标题会被拉回 600）。 */
html body [data-conversation-content] :where(strong, b):not(:where(h1, h2, h3, h4, h5, h6) *) {
  font-weight: 600;
  font-variation-settings: "wght" 540, "wdth" 92, "ROND" 0;
  font-synthesis-weight: none;
}

/* 7.3 无序列表：7px 空心圆环（线宽 1），文字缩进 26，项间距 10。
   只作用于回答正文里的列表：工具调用卡、文件改动卡、终端、右侧面板里的
   ul/li 是工作区域，按 Antigravity 的密度排，不套圆环。 */
html body [data-conversation-content] :where(ul, ol):not(:where([data-changed-files], [data-chat-call-id], [data-terminal], [data-dockkit-pane], [data-turn-process], [data-step-process], [data-queue-dock], [data-composer-card], [data-composer-seat], [data-input-dock]) *) {
  margin: 0 0 var(--ui-space-l);
  padding: 0;
  list-style: none;
}
html body [data-conversation-content] ul:not(:where([data-changed-files], [data-chat-call-id], [data-terminal], [data-dockkit-pane], [data-turn-process], [data-step-process], [data-queue-dock], [data-composer-card], [data-composer-seat], [data-input-dock]) *) > li {
  position: relative;
  margin-bottom: var(--ui-space-s);
  padding-left: 26px;
}
html body [data-conversation-content] ul:not(:where([data-changed-files], [data-chat-call-id], [data-terminal], [data-dockkit-pane], [data-turn-process], [data-step-process], [data-queue-dock], [data-composer-card], [data-composer-seat], [data-input-dock]) *) > li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.5em;
  box-sizing: border-box;
  width: 7px;
  height: 7px;
  border: 1px solid var(--ui-on-surface-variant);
  border-radius: 50%;
  corner-shape: round;
}
html body [data-conversation-content] ul:not(:where([data-changed-files], [data-chat-call-id], [data-terminal], [data-dockkit-pane], [data-turn-process], [data-step-process], [data-queue-dock], [data-composer-card], [data-composer-seat], [data-input-dock]) *) ul > li::before {
  border-style: dashed;
}

/* 7.4 有序列表：数字后面不带点，文字缩进 22 */
html body [data-conversation-content] ol:not(:where([data-changed-files], [data-chat-call-id], [data-terminal], [data-dockkit-pane], [data-turn-process], [data-step-process], [data-queue-dock], [data-composer-card], [data-composer-seat], [data-input-dock]) *) {
  counter-reset: bw-ordered;
}
html body [data-conversation-content] ol:not(:where([data-changed-files], [data-chat-call-id], [data-terminal], [data-dockkit-pane], [data-turn-process], [data-step-process], [data-queue-dock], [data-composer-card], [data-composer-seat], [data-input-dock]) *) > li {
  position: relative;
  margin-bottom: var(--ui-space-m);
  padding-left: 22px;
  counter-increment: bw-ordered;
}
html body [data-conversation-content] ol:not(:where([data-changed-files], [data-chat-call-id], [data-terminal], [data-dockkit-pane], [data-turn-process], [data-step-process], [data-queue-dock], [data-composer-card], [data-composer-seat], [data-input-dock]) *) > li::before {
  content: counter(bw-ordered);
  position: absolute;
  left: 0;
  top: 0;
  color: var(--ui-on-surface-variant);
  font-variant-numeric: tabular-nums;
}

/* 7.5 表格：无外框、无底色、无圆角、表头不加粗；行间细线在相邻列之间断开，
   末行无线（对齐 reference.html 的 Gemini 表格做法） */
html body [data-conversation-content] table {
  width: 100%;
  margin: 0 0 var(--ui-space-l);
  border: 0;
  border-collapse: separate;
  border-spacing: 0;
  background: none;
  border-radius: 0;
}
html body [data-conversation-content] :where(th, td) {
  position: relative;
  padding: var(--ui-space-m);
  border: 0;
  font-weight: 400;
  text-align: start;
  vertical-align: top;
}
html body [data-conversation-content] :where(th, td):first-child {
  padding-inline-start: 0;
}
html body [data-conversation-content] :where(th, td):last-child {
  padding-inline-end: 0;
}
html body [data-conversation-content] :where(th, td)::after {
  content: '';
  position: absolute;
  bottom: 0;
  inset-inline: var(--ui-space-m);
  height: var(--dsh-hairline-width, 1px);
  background: var(--ui-on-surface-low);
  pointer-events: none;
}
html body [data-conversation-content] :where(th, td):first-child::after {
  inset-inline-start: 0;
}
html body [data-conversation-content] :where(th, td):last-child::after {
  inset-inline-end: 0;
}
html body [data-conversation-content] tbody tr:last-child :where(th, td)::after {
  display: none;
}

/* 7.6 行内代码：代码字体 14px，圆角 8，内边距 2 / 6，陷下的面做底（收轻存在感） */
html body [data-conversation-content] :not(pre) > code {
  padding: 2px 6px;
  border: 0;
  border-radius: var(--ui-radius-sm);
  background: var(--ui-surface-dim);
  color: var(--ui-on-surface-variant);
  font-family: var(--ui-font-code);
  font-size: 13px;
  line-height: 20px;
}

/* 7.7 引用：代码字体斜体，左侧一列圆点，文字缩进 32 */
html body [data-conversation-content] blockquote {
  margin: 0 0 var(--ui-space-l);
  padding: 0 0 0 32px;
  border: 0;
  border-left: 1.3px dotted var(--ui-on-surface-low);
  border-radius: 0;
  background: none;
  color: var(--ui-on-surface-variant);
  font-family: var(--ui-font-code);
  font-style: italic;
}

/* 7.8 代码块：明暗两种模式下都是深色，圆角 16，13px / 20px。
   同时把 DSH 的 shiki 语法变量统一映射到深色代码色板，解决浅色模式下
   暗底配暗字的问题。 */
html:root,
html:root body[data-ds-dark-theme] {
  --shiki-foreground: var(--ui-code-text);
  --shiki-background: var(--ui-code-surface);
  --shiki-token-constant: var(--ui-code-blue);
  --shiki-token-string: var(--ui-code-green);
  --shiki-token-comment: var(--ui-code-grey);
  --shiki-token-keyword: var(--ui-code-purple);
  --shiki-token-parameter: var(--ui-code-yellow);
  --shiki-token-function: var(--ui-code-turquoise);
  --shiki-token-string-expression: var(--ui-code-citron);
  --shiki-token-punctuation: var(--ui-code-text);
  --shiki-token-link: var(--ui-code-blue);
}
html body [data-conversation-content] pre {
  margin: 0 0 var(--ui-space-l);
  padding: var(--ui-space-l);
  border: 0;
  border-radius: var(--ui-radius-lg);
  background: var(--ui-code-surface);
  color: var(--ui-code-text);
  font-family: var(--ui-font-code);
  font-size: 13px;
  line-height: 20px;
  overflow-x: auto;
}
html body [data-conversation-content] pre code {
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
}
html body [data-conversation-content] :where([class*='banner'], [class*='_infostring_']) {
  font-family: var(--ui-font-code);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-code-grey);
}
/* 深色代码块顶部复制按钮：浅色模式下继承的次级色在深底上偏暗，显式提亮 */
html body [data-conversation-content] :where([class*='banner'], [class*='_infostring_']) :where(button, [class*='copyButton']) {
  color: var(--ui-code-grey);
  transition: color var(--ui-dur-short-3) var(--ui-ease-standard);
}
@media (hover: hover) {
  html body [data-conversation-content] :where([class*='banner'], [class*='_infostring_']) :where(button, [class*='copyButton']):hover {
    color: var(--ui-code-text);
  }
}

/* 7.9 链接：芭梧赭石色（与青色结构动作形成山—土双色分工）；
   分隔线：发丝高度 + 充裕留白，避免厚重横线切断文气 */
html body [data-conversation-content] a {
  color: var(--ui-link);
}
html body [data-conversation-content] hr {
  border: 0;
  height: var(--dsh-hairline-width, 1px);
  margin: var(--ui-space-xxl) 0;
  background: var(--ui-on-surface-low);
}

/* ── 8. 工具调用与文件变更卡片：纯白轻盈面 + 1px 发丝描边 + 12px 圆角 ──
   用 html body 提高优先级，避免和 DSH 自己的 .callRow 规则打平后随注入顺序漂移 */
html body [data-chat-call-id],
html body [data-changed-files] {
  border: var(--dsh-hairline-width, 1px) solid var(--ui-hairline-border);
  border-radius: var(--wb-radius-xl);
  background: var(--ui-surface-bright);
  box-shadow: none;
}
/* 文件变更卡的填充头：把卡片填充降回陷下面，否则头部和卡身同色、结构消失 */
html body [data-changed-files] {
  --dsw-alias-card-fill: var(--ui-surface-dim);
  --dsw-alias-card-fill-hover: var(--ui-state-hover);
}
html body [data-changed-files] :where([class*='tile']) {
  border-radius: var(--ui-radius-sm);
}
html body [data-changed-files] :where([class*='stat'], [class*='row']) {
  font-size: 12px;
}
html body [data-chat-call-id] [class*='toolName'],
html body [data-chat-call-id] [class*='callHeader'] {
  font-size: 13px;
  line-height: 17px;
  font-variation-settings: "wght" 400, "wdth" 92, "ROND" 0;
  color: var(--ui-on-surface-variant);
}
/* 工具卡状态变化（运行中 → 完成 / 出错）用 150ms 过渡而不是硬切 */
html body [data-chat-call-id] {
  transition: border-color var(--ui-dur-short-3) var(--ui-ease-standard);
}
html body [data-chat-call-id] :where([class*='leading'], [class*='status']) {
  transition: color var(--ui-dur-short-3) var(--ui-ease-standard),
    background-color var(--ui-dur-short-3) var(--ui-ease-standard);
}

/* 8b. 深色代码表面上的文字：工具卡的 IN/OUT、终端、代码块等用
   --dsw-alias-markdown-code-block（深色）做底，但文字仍读 label-*（黑），
   在这类容器上把文字 token 重新声明为代码色，修复黑底黑字 */
html body :where([data-terminal], [class*='ioCard'], [class*='ToolDetails'], [class*='terminalBody'], [class*='TerminalBlock'], [class*='CodeBlock']) {
  --dsw-alias-label-primary: var(--ui-code-text);
  --dsw-alias-label-secondary: var(--ui-code-grey);
  --dsw-alias-label-tertiary: var(--ui-code-grey);
  --dsw-alias-label-caption: var(--ui-code-grey);
}

/* ── 9. 工作区域：文件树、页签、终端用 Antigravity 的密度 ─────────────── */
[data-dockkit-tab] {
  border-radius: var(--wb-radius-md);
  font-size: 13px;
  line-height: 17px;
  font-variation-settings: "wght" 400, "wdth" 92, "ROND" 0;
}
[data-terminal] {
  border: 1px solid var(--wb-border);
  border-radius: var(--wb-radius-lg);
  background: var(--ui-code-surface);
  color: var(--ui-code-text);
  font-family: var(--ui-font-code);
  font-size: 13px;
  line-height: 20px;
}
[data-dockkit-pane] :where(pre, code, kbd, samp) {
  font-family: var(--ui-font-code);
}

/* ── 10. 菜单、弹窗、提示与开关 ─────────────────────────────────────────
   用 html body 提高优先级：原来包在 :where() 里特异性为 0，会被 DSH 的模块类
   全部盖掉（菜单行、提示气泡、设置面板的阴影都改不动）。 */
html body :where([role='dialog'][aria-modal='true'], [role='alertdialog']) {
  border-radius: var(--ui-radius-xl);
  box-shadow: none;
  animation: bw-dialog-enter var(--ui-dur-short-4) var(--ui-ease-decelerate) both;
}
html body :where([role='menu'], [role='listbox']) {
  border-radius: var(--ui-radius-md);
  animation: bw-menu-enter var(--ui-dur-short-4) var(--ui-ease-decelerate) both;
}
html body :where([role='menuitem'], [role='option']) {
  border-radius: var(--ui-radius-sm);
  font-size: 13px;
  transition: background-color var(--ui-dur-short-3) var(--ui-ease-standard);
}
html body [role='tooltip'] {
  border-radius: var(--ui-radius-xs);
  font-size: 13px;
  line-height: 20px;
}
/* 开关关闭态的轨道：原来的 0.08 在白底上几乎看不见 */
html body [role='switch'] {
  background: var(--ui-switch-track);
}
@keyframes bw-menu-enter {
  from {
    opacity: 0;
    scale: 0.96;
  }
  to {
    opacity: 1;
    scale: 1;
  }
}

/* ── 11. 手感与选中态：独立 scale 按压反馈 + 芭梧青选区 ──────────────────
   不再给所有 button 强行加胶囊圆角：DSH 里很多大块面（插件卡片内容、列表行、
   面板触发器）本身就是 <button>，全局胶囊会把它们变成椭圆。圆角一律交给 DSH
   自己的 --dsw-radius-* 刻度（4/8/12/16/20/28，与规范一致）。
   按压反馈用独立 CSS scale 属性，不覆盖组件自带的 transform，也不触发布局重排。 */
:where(button, [role='button']) {
  transition: background-color var(--ui-dur-short-3) var(--ui-ease-standard),
    color var(--ui-dur-short-3) var(--ui-ease-standard),
    scale var(--ui-dur-short-2) var(--ui-ease-standard);
}
/* 输入类控件聚焦：统一用外轮廓环，去掉各组件自带的内描边/外发光，避免叠两层 */
html body :where(input, select, textarea):focus-visible {
  box-shadow: none;
}
/* 设置弹窗内的控件族统一：小标签 12px / 4px 圆角，图标框 12px 圆角 */
html body [data-shortcut-modal='settings'] :where([class*='Tag'], [class*='Badge'], [class*='Identity']) {
  border-radius: var(--ui-radius-xs);
  font-size: 12px;
  line-height: 18px;
}
html body :where([class*='cardIcon'], [class*='rowIcon']) {
  border-radius: var(--ui-radius-md);
}
/* 超过 540 的标题字重统一降到 500（字号越大字重越轻） */
html body :where([class*='wizardTitle'], [class*='subjectName'], [class*='wizardBack'], [class*='approvalTitle'], [class*='presetSettingsTitle']) {
  font-weight: 500;
  font-variation-settings: "wght" 470, "wdth" 94, "ROND" 20;
}
body :where(button, [role='button']):not(:disabled):not([aria-disabled='true']):active {
  scale: 0.97;
}
:where([data-row-key^='session:'], [class*='panelRow']) {
  transition: background-color var(--ui-dur-short-3) var(--ui-ease-standard),
    scale var(--ui-dur-short-2) var(--ui-ease-standard);
}
:where([data-row-key^='session:'], [class*='panelRow']):active {
  scale: 0.99;
}
:focus-visible {
  outline: 2px solid var(--ui-focus-ring);
  outline-offset: 2px;
}

/* 文本选区：用芭梧淡青/墨青替代系统生硬荧光蓝；深色代码块内用深青压墨字 */
::selection {
  background: var(--ui-accent-container);
  color: var(--ui-on-surface);
}
[data-conversation-content] pre ::selection,
[data-terminal] ::selection {
  background: var(--ui-accent-fixed);
  color: var(--ui-on-accent);
}

/* ── 9b. 会话头与页签：压缩高度、页签变轻 ─────────────────────────────── */
header[data-window-drag] {
  min-height: 64px;
  padding: 6px 20px 0 16px;
}
[data-conversation-tabs] {
  gap: 20px;
}
[data-conversation-tabs] [role='tab'] {
  font-size: 13px;
  font-weight: 400;
  font-variation-settings: "wght" 400, "wdth" 92, "ROND" 0;
  color: var(--ui-on-surface-variant);
}
[data-conversation-tabs] [role='tab'][aria-selected='true'] {
  font-weight: 500;
  font-variation-settings: "wght" 470, "wdth" 92, "ROND" 0;
  color: var(--ui-on-surface);
}

/* ── 9c. 底部统计条：等宽数字 + 压淡，弱化信息条的视觉重量 ───────────── */
:where([data-composer-stat], [class*='statCounts'], [class*='counts'], [class*='timeStart'], [class*='timeEnd'], [class*='hoverTime']) {
  font-variant-numeric: tabular-nums;
}
[data-composer-stat] {
  color: var(--ui-on-surface-disabled);
}

/* 历史消息底部操作栏：把原版 80ms ease 的生硬闪现改成 150ms 标准曲线柔和浮现 */
@media (hover: hover) {
  [data-actions-reveal='hover'] [class*='actions'] {
    transition: opacity var(--ui-dur-short-3) var(--ui-ease-standard);
  }
}

/* 回到底部悬浮按钮：正圆胶囊 + 柔和悬停过渡；每次离开对话尾部时重新挂载，播放一次浮起入场 */
[class*='toBottom'] {
  border-radius: var(--ui-radius-full);
  corner-shape: round;
  animation: bw-rise-enter var(--ui-dur-short-4) var(--ui-ease-decelerate) both;
  transition: background-color var(--ui-dur-short-3) var(--ui-ease-standard),
    scale var(--ui-dur-short-2) var(--ui-ease-standard);
}

/* ── 12. 模型正在工作：28×4 色谱条匀速循环（全界面唯一允许渐变的地方）──
   DSH 的结构是 .runningIcon（14×14 的图标盒，position: relative）里面放两层
   鲸鱼元素，都用 inset: 0 铺满盒子；直接给它们设宽高会被钉在盒子顶部。这里
   隐藏两层鲸鱼，在图标盒上用伪元素画一条垂直居中的色谱条，并把盒子放宽到 28。 */
[class*='runningIcon'] {
  width: 28px;
}
[class*='runningWhaleAnimated'],
[class*='runningWhaleStill'] {
  display: none;
}
[class*='runningIcon']::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  height: 4px;
  margin-top: -2px;
  border-radius: var(--ui-radius-full);
  corner-shape: round;
  background: var(--ui-spectrum);
  background-size: 200% 100%;
  animation: bw-spectrum-loop 2s linear infinite;
}
@keyframes bw-spectrum-loop {
  from {
    background-position: 0 0;
  }
  to {
    background-position: -200% 0;
  }
}

/* ── 13. 品牌位：芭梧标志与名称（保留 BYWOOD 标识，其余按规范排版）──── */
.bw-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  overflow: hidden;
  border-radius: var(--ui-radius-sm);
  background: var(--ui-accent);
}
.bw-icon > svg {
  display: block;
  width: 100%;
  height: 100%;
}
.bw-icon > svg path {
  fill: var(--ui-on-accent);
}
.bw-wordmark {
  display: block;
  flex: none;
  color: var(--ui-on-surface);
}
.bw-name {
  display: inline-flex;
  align-items: baseline;
  gap: var(--ui-space-s);
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
}
.bw-name-cn {
  font-size: 17px;
  line-height: 24px;
  font-weight: 600;
  font-variation-settings: "wght" 540, "wdth" 92, "ROND" 0;
  color: var(--ui-on-surface);
}
.bw-name-en {
  font-size: 13px;
  line-height: 17px;
  font-variation-settings: "wght" 400, "wdth" 92, "ROND" 0;
  color: var(--ui-on-surface-variant);
}
/* 空会话封面：隐藏 DSH 自带问候语、"预览版"徽标和像素鲸鱼画布，只留芭梧的
   标识与自家 slogan（结构性复利 AI 工作台），按规范大标题字阶居中排布。
   钩子取自实机 DOM 的类名子串（CSS Module 类名格式为 <hash>_<name>）。 */
[class*='headline'] {
  flex-direction: column;
  align-items: center;
  margin-bottom: var(--ui-space-l);
}
[class*='headline'] [class*='titleGroup'],
[class*='previewBadge'],
[data-home-whale] {
  display: none;
}
.bw-hero {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--ui-space-s);
}
/* 封面三段错峰入场：标识 → 主标 → 时段问候，依次错开 0 / 100 / 200ms，
   各 500ms 上浮 20px 淡入。重新进入封面时由 installHeroMotion 加 .bw-hero-restart
   先关掉动画再放开，从而重播。 */
.bw-hero-lockup,
.bw-hero-slogan,
.bw-hero-meta {
  animation: bw-hero-enter var(--ui-dur-long-2) var(--ui-ease-decelerate) both;
}
.bw-hero-slogan {
  animation-delay: 100ms;
}
.bw-hero-meta {
  animation-delay: 200ms;
}
.bw-hero.bw-hero-restart > * {
  animation: none;
}
.bw-hero-lockup {
  display: inline-flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: var(--ui-space-s);
  margin-bottom: var(--ui-space-xs);
}
.bw-hero .bw-wordmark {
  height: 20px;
  width: auto;
}
.bw-hero-slogan {
  margin: 0;
  font-size: 32px;
  line-height: 43px;
  font-weight: 400;
  font-variation-settings: "wght" 360, "wdth" 100, "ROND" 100;
  color: var(--ui-on-surface);
  text-align: center;
}
.bw-hero-meta {
  margin: 0;
  font-size: 13px;
  line-height: 21px;
  font-weight: 400;
  font-variation-settings: "wght" 370, "wdth" 92, "ROND" 0;
  font-variant-numeric: tabular-nums;
  color: var(--ui-on-surface-variant);
  text-align: center;
}
@keyframes bw-hero-enter {
  from {
    opacity: 0;
    translate: 0 20px;
  }
  to {
    opacity: 1;
    translate: 0 0;
  }
}
/* 浮起式入场：回到底部按钮等单个元素出现时用 */
@keyframes bw-rise-enter {
  from {
    opacity: 0;
    translate: 0 6px;
  }
  to {
    opacity: 1;
    translate: 0 0;
  }
}
/* 弹窗面板入场：与 DSH 自带的遮罩淡入同频，用独立 scale 不碰它的 transform 定位 */
@keyframes bw-dialog-enter {
  from {
    opacity: 0;
    scale: 0.96;
  }
  to {
    opacity: 1;
    scale: 1;
  }
}

/* ── 14. 减少动态效果：去掉位移、缩放与循环动画 ───────────────────────── */
@media (prefers-reduced-motion: reduce) {
  .bw-hero-lockup,
  .bw-hero-slogan,
  .bw-hero-meta,
  [class*='toBottom'],
  :where([role='menu'], [role='listbox']),
  :where([role='dialog'][aria-modal='true'], [role='alertdialog']) {
    animation: none;
  }
  body :where(button, [role='button']):active,
  :where([data-row-key^='session:'], [class*='panelRow']):active {
    scale: none;
  }
  :where(*, *::before, *::after) {
    animation-duration: 1ms;
    animation-iteration-count: 1;
    transition-duration: 1ms;
  }
}

/* ── 15. 高对比度：空心圆环与引用圆点改成真实边框 / 默认列表符号 ─────── */
@media (forced-colors: active) {
  [data-conversation-content] ul {
    list-style: disc;
    padding-left: 22px;
  }
  [data-conversation-content] ul > li {
    padding-left: 0;
  }
  [data-conversation-content] ul > li::before {
    content: none;
  }
  [data-conversation-content] blockquote {
    border-left-style: solid;
  }
}
`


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
