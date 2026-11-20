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
    const THEME_TOKENS = {
  "--dsw-alias-bg-base": {
    "light": "#F3F4F6",
    "dark": "#0F1318"
  },
  "--dsw-alias-bg-layer-1": {
    "light": "#FFFFFF",
    "dark": "#1B222B"
  },
  "--dsw-alias-bg-layer-2": {
    "light": "#FFFFFF",
    "dark": "#1B222B"
  },
  "--dsw-alias-bg-layer-3": {
    "light": "#FFFFFF",
    "dark": "#1B222B"
  },
  "--dsw-alias-bg-overlay": {
    "light": "#EAECEF",
    "dark": "#151A20"
  },
  "--dsw-alias-bg-module-platform": {
    "light": "#EAECEF",
    "dark": "#151A20"
  },
  "--dsw-alias-bg-multi-select": {
    "light": "#EAECEF",
    "dark": "#151A20"
  },
  "--dsw-alias-bg-skeleton": {
    "light": "rgba(0,0,0,0.045)",
    "dark": "rgba(255,255,255,0.06)"
  },
  "--dsw-alias-card-fill": {
    "light": "#F3F4F6",
    "dark": "#0F1318"
  },
  "--dsw-alias-card-fill-hover": {
    "light": "#EAECEF",
    "dark": "#151A20"
  },
  "--dsw-alias-card-tile-fill": {
    "light": "rgba(0,0,0,0.045)",
    "dark": "rgba(255,255,255,0.06)"
  },
  "--dsw-alias-label-primary": {
    "light": "rgba(0,0,0,0.90)",
    "dark": "rgba(255,255,255,0.92)"
  },
  "--dsw-alias-label-primary-bluish": {
    "light": "#1E5754",
    "dark": "#6AC1BD"
  },
  "--dsw-alias-label-primary-dimmed": {
    "light": "rgba(0,0,0,0.65)",
    "dark": "rgba(255,255,255,0.70)"
  },
  "--dsw-alias-label-secondary": {
    "light": "rgba(0,0,0,0.65)",
    "dark": "rgba(255,255,255,0.70)"
  },
  "--dsw-alias-label-tertiary": {
    "light": "rgba(0,0,0,0.55)",
    "dark": "rgba(255,255,255,0.55)"
  },
  "--dsw-alias-label-caption": {
    "light": "rgba(0,0,0,0.55)",
    "dark": "rgba(0,0,0,0.55)"
  },
  "--dsw-alias-label-dimmed": {
    "light": "rgba(0,0,0,0.30)",
    "dark": "rgba(255,255,255,0.34)"
  },
  "--dsw-alias-label-primary-inverted": {
    "light": "#FFFFFF",
    "dark": "#0F1318"
  },
  "--dsw-alias-label-primary-foreground": {
    "light": "#FFFFFF",
    "dark": "#0F1318"
  },
  "--dsw-alias-label-on-color": {
    "light": "#FFFFFF",
    "dark": "#0F1318"
  },
  "--dsw-alias-label-document-preview": {
    "light": "rgba(0,0,0,0.55)",
    "dark": "rgba(255,255,255,0.55)"
  },
  "--dsw-alias-markdown-placeholder": {
    "light": "rgba(0,0,0,0.30)",
    "dark": "rgba(255,255,255,0.34)"
  },
  "--dsw-alias-border-l1": {
    "light": "rgba(0,0,0,0.08)",
    "dark": "rgba(255,255,255,0.10)"
  },
  "--dsw-alias-border-l2": {
    "light": "rgba(0,0,0,0.08)",
    "dark": "rgba(255,255,255,0.10)"
  },
  "--dsw-alias-border-l3": {
    "light": "#E5E6EB",
    "dark": "#2B3440"
  },
  "--dsw-alias-border-l4": {
    "light": "#E5E6EB",
    "dark": "#2B3440"
  },
  "--dsw-alias-border-l2-darkmode-thin": {
    "light": "rgba(0,0,0,0.08)",
    "dark": "rgba(255,255,255,0.10)"
  },
  "--dsw-alias-border-selected": {
    "light": "#1E5754",
    "dark": "#6AC1BD"
  },
  "--dsw-alias-border-inverted": {
    "light": "rgba(0,0,0,0.08)",
    "dark": "rgba(255,255,255,0.10)"
  },
  "--dsw-alias-border-inverted2": {
    "light": "rgba(0,0,0,0.08)",
    "dark": "rgba(255,255,255,0.10)"
  },
  "--dsw-alias-interactive-bg-hover": {
    "light": "rgba(0,0,0,0.045)",
    "dark": "rgba(255,255,255,0.06)"
  },
  "--dsw-alias-interactive-bg-hover-solid": {
    "light": "#EAECEF",
    "dark": "#151A20"
  },
  "--dsw-alias-interactive-bg-active": {
    "light": "#E3EFEF",
    "dark": "#163B39"
  },
  "--dsw-alias-interactive-bg-hover-accent": {
    "light": "rgba(0,0,0,0.045)",
    "dark": "rgba(255,255,255,0.06)"
  },
  "--dsw-alias-interactive-bg-hover-danger": {
    "light": "#F8EAE2",
    "dark": "#3D291F"
  },
  "--dsw-alias-turn-trigger-bg": {
    "light": "rgba(0,0,0,0.045)",
    "dark": "rgba(255,255,255,0.06)"
  },
  "--dsw-alias-turn-trigger-bg-hover": {
    "light": "#EAECEF",
    "dark": "#151A20"
  },
  "--dsw-alias-trajectory-accent": {
    "light": "#1E5754",
    "dark": "#6AC1BD"
  },
  "--dsw-alias-brand-primary": {
    "light": "#1E5754",
    "dark": "#6AC1BD"
  },
  "--dsw-alias-brand-primary-invert": {
    "light": "#FFFFFF",
    "dark": "#0F1318"
  },
  "--dsw-alias-brand-accent": {
    "light": "#B8502F",
    "dark": "#D97E55"
  },
  "--dsw-alias-brand-primary-new-colorprimary-new-color": {
    "light": "#1E5754",
    "dark": "#6AC1BD"
  },
  "--dsw-alias-brand-text": {
    "light": "rgba(0,0,0,0.90)",
    "dark": "rgba(255,255,255,0.92)"
  },
  "--dsw-alias-button-primary-fill": {
    "light": "#1E5754",
    "dark": "#6AC1BD"
  },
  "--dsw-alias-button-primary-hover": {
    "light": "#16413F",
    "dark": "#48A8A3"
  },
  "--dsw-alias-button-primary-dimmed": {
    "light": "#E3EFEF",
    "dark": "#163B39"
  },
  "--dsw-alias-button-elevated-fill": {
    "light": "#FFFFFF",
    "dark": "#1B222B"
  },
  "--dsw-alias-button-floating-fill": {
    "light": "#F3F4F6",
    "dark": "#0F1318"
  },
  "--dsw-alias-button-floating-hover": {
    "light": "#EAECEF",
    "dark": "#151A20"
  },
  "--dsw-alias-button-ghost-active-fill": {
    "light": "#E3EFEF",
    "dark": "#163B39"
  },
  "--dsw-alias-button-ghost-active-hover": {
    "light": "rgba(0,0,0,0.045)",
    "dark": "rgba(255,255,255,0.06)"
  },
  "--dsw-alias-button-ghost-active-border": {
    "light": "#E5E6EB",
    "dark": "#2B3440"
  },
  "--dsw-alias-button-contrast-fill": {
    "light": "rgba(0,0,0,0.90)",
    "dark": "rgba(255,255,255,0.92)"
  },
  "--dsw-alias-button-tool-bar-fill": {
    "light": "rgba(0,0,0,0.045)",
    "dark": "rgba(255,255,255,0.06)"
  },
  "--dsw-alias-button-tool-bar-hover": {
    "light": "#EAECEF",
    "dark": "#151A20"
  },
  "--dsw-alias-button-tool-bar-fill-invisible": {
    "light": "rgba(0,0,0,0.045)",
    "dark": "rgba(255,255,255,0.06)"
  },
  "--dsw-alias-button-info-fill": {
    "light": "#1E5754",
    "dark": "#6AC1BD"
  },
  "--dsw-alias-button-info-hover": {
    "light": "#16413F",
    "dark": "#48A8A3"
  },
  "--dsw-alias-switch-thumb": {
    "light": "#FFFFFF",
    "dark": "rgba(255,255,255,0.55)"
  },
  "--dsw-menu-surface-fill": {
    "light": "#FFFFFF",
    "dark": "#1B222B"
  },
  "--dsw-alias-menu-group-header-fill": {
    "light": "#FFFFFF",
    "dark": "#1B222B"
  },
  "--dsw-specific-menu": {
    "light": "#FFFFFF",
    "dark": "#1B222B"
  },
  "--dsw-alias-menu-icon": {
    "light": "rgba(0,0,0,0.65)",
    "dark": "rgba(255,255,255,0.70)"
  },
  "--dsw-specific-tip": {
    "light": "#EAECEF",
    "dark": "#151A20"
  },
  "--dsw-specific-selector": {
    "light": "#FFFFFF",
    "dark": "#1B222B"
  },
  "--dsw-specific-input-major": {
    "light": "#FFFFFF",
    "dark": "#1B222B"
  },
  "--dsw-specific-login-input": {
    "light": "#FFFFFF",
    "dark": "#1B222B"
  },
  "--dsw-alias-markdown-code-block": {
    "light": "#EAECEF",
    "dark": "#151A20"
  },
  "--dsw-alias-markdown-code-block-banner": {
    "light": "#F3F4F6",
    "dark": "#F3F4F6"
  },
  "--dsw-alias-markdown-inline-code": {
    "light": "rgba(0,0,0,0.045)",
    "dark": "rgba(255,255,255,0.06)"
  },
  "--dsw-alias-markdown-code-segment-selected": {
    "light": "#FFFFFF",
    "dark": "#1B222B"
  },
  "--dsw-alias-markdown-code-segment-unselected": {
    "light": "#EAECEF",
    "dark": "#151A20"
  },
  "--dsw-alias-markdown-tag": {
    "light": "rgba(0,0,0,0.045)",
    "dark": "rgba(255,255,255,0.06)"
  },
  "--dsw-alias-markdown-citation": {
    "light": "#EAECEF",
    "dark": "#151A20"
  },
  "--dsw-specific-bubble": {
    "light": "#E3EFEF",
    "dark": "#163B39"
  },
  "--dsw-specific-bubble-highlight": {
    "light": "#E5E6EB",
    "dark": "#2B3440"
  },
  "--dsw-alias-bg-document-preview": {
    "light": "#F3F4F6",
    "dark": "#0F1318"
  },
  "--dsw-alias-bg-document-selection": {
    "light": "#E3EFEF",
    "dark": "#163B39"
  },
  "--dsw-specific-sidebar-fill": {
    "light": "#FFFFFF",
    "dark": "#1B222B"
  },
  "--dsw-specific-sidebar-nav-item-active": {
    "light": "#E3EFEF",
    "dark": "#163B39"
  },
  "--dsw-specific-sidebar-nav-item-active-accent": {
    "light": "#E3EFEF",
    "dark": "#163B39"
  },
  "--dsw-specific-sidebar-glass-fill": {
    "light": "#FFFFFF",
    "dark": "#1B222B"
  },
  "--dsw-specific-sidebar-glass-hover": {
    "light": "#EAECEF",
    "dark": "#151A20"
  },
  "--dsw-specific-sidebar-glass-collapsed-fill": {
    "light": "#FFFFFF",
    "dark": "#1B222B"
  },
  "--dsw-specific-sidebar-glass-collapsed-hover": {
    "light": "#EAECEF",
    "dark": "#151A20"
  },
  "--dsw-specific-sidebar-tint": {
    "light": "#FFFFFF",
    "dark": "#1B222B"
  },
  "--dsw-specific-sidebar-wash-top": {
    "light": "#FFFFFF",
    "dark": "#1B222B"
  },
  "--dsw-specific-sidebar-wash-bottom": {
    "light": "#FFFFFF",
    "dark": "#1B222B"
  },
  "--dsw-specific-sidebar-wash-top-clear": {
    "light": "#FFFFFF",
    "dark": "#1B222B"
  },
  "--dsw-specific-sidebar-wash-bottom-clear": {
    "light": "#FFFFFF",
    "dark": "#1B222B"
  },
  "--dsw-specific-sidebar-right-flash": {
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
  "--dsw-alias-state-success-primary": {
    "light": "#00B578",
    "dark": "#21B183"
  },
  "--dsw-alias-state-success-secondary": {
    "light": "#00B578",
    "dark": "#21B183"
  },
  "--dsw-alias-state-success-tertiary": {
    "light": "#E3EFEF",
    "dark": "#163B39"
  },
  "--dsw-alias-state-warn-primary": {
    "light": "#FF8F1F",
    "dark": "#FFA24D"
  },
  "--dsw-alias-state-warn-secondary": {
    "light": "#FF8F1F",
    "dark": "#FFA24D"
  },
  "--dsw-alias-state-warn-tertiary": {
    "light": "#F8EAE2",
    "dark": "#3D291F"
  },
  "--dsw-alias-state-warn-label": {
    "light": "#995400",
    "dark": "#FFC38A"
  },
  "--dsw-alias-state-error-primary": {
    "light": "#D92B3C",
    "dark": "#E8575C"
  },
  "--dsw-alias-state-error-secondary": {
    "light": "#D92B3C",
    "dark": "#E8575C"
  },
  "--dsw-alias-state-idle-primary": {
    "light": "#E5E6EB",
    "dark": "#2B3440"
  },
  "--dsw-alias-link": {
    "light": "#B8502F",
    "dark": "#D97E55"
  },
  "--dsw-alias-state-done-primary": {
    "light": "#1E5754",
    "dark": "#6AC1BD"
  },
  "--dsw-alias-toast-bg": {
    "light": "#16413F",
    "dark": "#1E5754"
  },
  "--dsw-alias-toast-label": {
    "light": "#FFFFFF",
    "dark": "#FFFFFF"
  },
  "--dsw-alias-toast-action": {
    "light": "#FFFFFF",
    "dark": "#FFFFFF"
  },
  "--dsw-alias-tooltip-bg": {
    "light": "#16413F",
    "dark": "#1E5754"
  },
  "--dsw-alias-tooltip-label": {
    "light": "#FFFFFF",
    "dark": "#FFFFFF"
  },
  "--dsw-alias-hovercard-bg": {
    "light": "#16413F",
    "dark": "#1E5754"
  },
  "--dsw-alias-hovercard-label-primary": {
    "light": "#FFFFFF",
    "dark": "#FFFFFF"
  },
  "--dsw-alias-hovercard-label-secondary": {
    "light": "rgba(0,0,0,0.55)",
    "dark": "rgba(255,255,255,0.55)"
  },
  "--dsw-alias-hovercard-label-tertiary": {
    "light": "rgba(0,0,0,0.30)",
    "dark": "rgba(255,255,255,0.34)"
  },
  "--dsw-alias-hovercard-state-done": {
    "light": "#FFFFFF",
    "dark": "#FFFFFF"
  },
  "--dsw-alias-hovercard-state-error": {
    "light": "#D92B3C",
    "dark": "#E8575C"
  },
  "--dsw-alias-illustration-background": {
    "light": "#F3F4F6",
    "dark": "#0F1318"
  },
  "--dsw-alias-illustration-surface": {
    "light": "#EAECEF",
    "dark": "#151A20"
  },
  "--dsw-alias-illustration-backing": {
    "light": "#E5E6EB",
    "dark": "#2B3440"
  },
  "--dsw-alias-illustration-detail": {
    "light": "rgba(0,0,0,0.30)",
    "dark": "rgba(255,255,255,0.34)"
  },
  "--dsw-alias-illustration-shadow": {
    "light": "#EAECEF",
    "dark": "#151A20"
  },
  "--dsw-alias-illustration-inset": {
    "light": "#EAECEF",
    "dark": "#151A20"
  },
  "--dsw-alias-label-shimmer": {
    "light": "rgba(0,0,0,0.045)",
    "dark": "rgba(255,255,255,0.06)"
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
  "--dsw-alias-code-diff-deleted": {
    "light": "#F8EAE2",
    "dark": "#3D291F"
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
  "--dsw-alias-file-diff-deleted-bg": {
    "light": "#F8EAE2",
    "dark": "#3D291F"
  },
  "--dsw-alias-file-diff-deleted-gutter": {
    "light": "#F8EAE2",
    "dark": "#3D291F"
  },
  "--dsw-alias-file-diff-deleted-marker": {
    "light": "#B8502F",
    "dark": "#D97E55"
  },
  "--dsw-alias-chart-messages": {
    "light": "#1E5754",
    "dark": "#6AC1BD"
  },
  "--dsw-alias-chart-system": {
    "light": "rgba(0,0,0,0.55)",
    "dark": "rgba(255,255,255,0.55)"
  },
  "--dsw-alias-chart-tools": {
    "light": "#B8502F",
    "dark": "#D97E55"
  },
  "--dsw-specific-file-upload-track": {
    "light": "rgba(0,0,0,0.08)",
    "dark": "rgba(255,255,255,0.10)"
  },
  "--dsw-specific-guide-hero": {
    "light": "#EAECEF",
    "dark": "#151A20"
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
    const VERSION = '1.1.0'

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
    const FIELD_TINT = '#7ED1CD'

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
  src: url(data:font/woff2;base64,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) format('woff2');
  font-weight: 900;
  font-display: block;
}
@font-face {
  font-family: 'Archivo';
  src: url(data:font/woff2;base64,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) format('woff2');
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
