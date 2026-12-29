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
    const THEME_TOKENS = {
  "--dsw-alias-bg-base": {
    "light": "#FFFFFF",
    "dark": "#161919"
  },
  "--dsw-alias-bg-layer-1": {
    "light": "#FFFFFF",
    "dark": "#1C2020"
  },
  "--dsw-alias-bg-layer-2": {
    "light": "#FFFFFF",
    "dark": "#1C2020"
  },
  "--dsw-alias-bg-layer-3": {
    "light": "#FFFFFF",
    "dark": "#1C2020"
  },
  "--dsw-alias-bg-layer-4": {
    "light": "#EBEDED",
    "dark": "#2A2F2F"
  },
  "--dsw-alias-bg-elevated": {
    "light": "#FFFFFF",
    "dark": "#1C2020"
  },
  "--dsw-alias-bg-l1": {
    "light": "#FFFFFF",
    "dark": "#1C2020"
  },
  "--dsw-alias-bg-l2": {
    "light": "#F4F5F5",
    "dark": "#1C2020"
  },
  "--dsw-alias-bg-module-platform": {
    "light": "rgba(0,0,0,0.045)",
    "dark": "#2A2F2F"
  },
  "--dsw-alias-bg-multi-select": {
    "light": "rgba(0,0,0,0.045)",
    "dark": "#2A2F2F"
  },
  "--dsw-alias-bg-overlay": {
    "light": "#EBEDED",
    "dark": "#2A2F2F"
  },
  "--dsw-alias-bg-skeleton": {
    "light": "rgba(20,20,20,0.06)",
    "dark": "rgba(255,255,255,0.06)"
  },
  "--dsw-alias-bg-document-preview": {
    "light": "#F4F5F5",
    "dark": "#1C2020"
  },
  "--dsw-alias-bg-document-selection": {
    "light": "rgba(126,209,205,0.40)",
    "dark": "rgba(126,209,205,0.30)"
  },
  "--dsw-alias-bg-mask-1": {
    "light": "rgba(20,20,20,0.48)",
    "dark": "rgba(0,0,0,0.60)"
  },
  "--dsw-alias-bg-mask-3": {
    "light": "rgba(20,20,20,0.48)",
    "dark": "rgba(0,0,0,0.60)"
  },
  "--dsw-alias-bg-mask-drop": {
    "light": "rgba(244,245,245,0.92)",
    "dark": "rgba(16,18,18,0.92)"
  },
  "--dsw-specific-sidebar-fill": {
    "light": "#F4F5F5",
    "dark": "#101212"
  },
  "--dsw-specific-sidebar-tint": {
    "light": "#F4F5F5",
    "dark": "#101212"
  },
  "--dsw-specific-sidebar-wash-top": {
    "light": "#F4F5F5",
    "dark": "#101212"
  },
  "--dsw-specific-sidebar-wash-top-clear": {
    "light": "#F4F5F5",
    "dark": "#101212"
  },
  "--dsw-specific-sidebar-wash-bottom": {
    "light": "#F4F5F5",
    "dark": "#101212"
  },
  "--dsw-specific-sidebar-wash-bottom-clear": {
    "light": "#F4F5F5",
    "dark": "#101212"
  },
  "--dsw-specific-sidebar-glass-fill": {
    "light": "#FFFFFF",
    "dark": "#1C2020"
  },
  "--dsw-specific-sidebar-glass-hover": {
    "light": "#EBEDED",
    "dark": "#2A2F2F"
  },
  "--dsw-specific-sidebar-glass-collapsed-fill": {
    "light": "#FFFFFF",
    "dark": "#1C2020"
  },
  "--dsw-specific-sidebar-glass-collapsed-hover": {
    "light": "#EBEDED",
    "dark": "#2A2F2F"
  },
  "--dsw-specific-guide-hero": {
    "light": "#F4F5F5",
    "dark": "#1C2020"
  },
  "--dsw-alias-label-primary": {
    "light": "rgba(0,0,0,0.90)",
    "dark": "rgba(255,255,255,0.92)"
  },
  "--dsw-alias-label-primary-dimmed": {
    "light": "rgba(0,0,0,0.90)",
    "dark": "rgba(255,255,255,0.92)"
  },
  "--dsw-alias-label-primary-bluish": {
    "light": "rgba(0,0,0,0.90)",
    "dark": "rgba(255,255,255,0.92)"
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
    "dark": "rgba(255,255,255,0.55)"
  },
  "--dsw-alias-label-quaternary": {
    "light": "rgba(0,0,0,0.30)",
    "dark": "rgba(255,255,255,0.34)"
  },
  "--dsw-alias-label-dimmed": {
    "light": "rgba(0,0,0,0.30)",
    "dark": "rgba(255,255,255,0.34)"
  },
  "--dsw-alias-label-error": {
    "light": "#D92B3C",
    "dark": "#E8575C"
  },
  "--dsw-alias-label-document-preview": {
    "light": "rgba(0,0,0,0.65)",
    "dark": "rgba(255,255,255,0.70)"
  },
  "--dsw-alias-label-primary-foreground": {
    "light": "#FFFFFF",
    "dark": "#101212"
  },
  "--dsw-alias-label-primary-inverted": {
    "light": "#FFFFFF",
    "dark": "#101212"
  },
  "--dsw-alias-label-on-color": {
    "light": "#FFFFFF",
    "dark": "#101212"
  },
  "--dsw-alias-label-shimmer": {
    "light": "rgba(0,0,0,0.30)",
    "dark": "rgba(255,255,255,0.34)"
  },
  "--dsw-alias-label-deep-diving": {
    "light": "rgba(0,0,0,0.65)",
    "dark": "rgba(255,255,255,0.70)"
  },
  "--dsw-alias-label-deep-diving-shimmer": {
    "light": "rgba(0,0,0,0.30)",
    "dark": "rgba(255,255,255,0.34)"
  },
  "--dsw-alias-link": {
    "light": "rgba(0,0,0,0.90)",
    "dark": "rgba(255,255,255,0.92)"
  },
  "--dsw-alias-separator-primary": {
    "light": "rgba(0,0,0,0.30)",
    "dark": "rgba(255,255,255,0.34)"
  },
  "--dsw-alias-border-l1": {
    "light": "rgba(20,20,20,0.10)",
    "dark": "rgba(255,255,255,0.10)"
  },
  "--dsw-alias-border-l2": {
    "light": "rgba(20,20,20,0.10)",
    "dark": "rgba(255,255,255,0.10)"
  },
  "--dsw-alias-border-l2-darkmode-thin": {
    "light": "rgba(20,20,20,0.10)",
    "dark": "rgba(255,255,255,0.10)"
  },
  "--dsw-alias-border-l3": {
    "light": "rgba(20,20,20,0.10)",
    "dark": "rgba(255,255,255,0.10)"
  },
  "--dsw-alias-border-l4": {
    "light": "rgba(20,20,20,0.20)",
    "dark": "rgba(255,255,255,0.20)"
  },
  "--dsw-alias-border-inverted": {
    "light": "rgba(20,20,20,0.10)",
    "dark": "rgba(255,255,255,0.10)"
  },
  "--dsw-alias-border-inverted2": {
    "light": "rgba(20,20,20,0.10)",
    "dark": "rgba(255,255,255,0.10)"
  },
  "--dsw-alias-border-selected": {
    "light": "#141414",
    "dark": "#7ED1CD"
  },
  "--dsw-alias-settings-card-stroke": {
    "light": "transparent",
    "dark": "transparent"
  },
  "--dsw-alias-settings-card-fill": {
    "light": "#F4F5F5",
    "dark": "#161919"
  },
  "--dsw-specific-sidebar-nav-item-active": {
    "light": "#7ED1CD",
    "dark": "#7ED1CD"
  },
  "--dsw-specific-sidebar-nav-item-active-accent": {
    "light": "#7ED1CD",
    "dark": "#7ED1CD"
  },
  "--dsw-specific-sidebar-right-flash": {
    "light": "#7ED1CD",
    "dark": "#7ED1CD"
  },
  "--dsw-specific-bubble": {
    "light": "#7ED1CD",
    "dark": "#7ED1CD"
  },
  "--dsw-specific-bubble-highlight": {
    "light": "#BFE8E5",
    "dark": "#9ADFDB"
  },
  "--dsw-alias-appearance-selected-fill": {
    "light": "#E9F7F6",
    "dark": "#17302F"
  },
  "--dsw-alias-appearance-selected-border": {
    "light": "#141414",
    "dark": "#7ED1CD"
  },
  "--dsw-alias-button-ghost-active-fill": {
    "light": "#E9F7F6",
    "dark": "#17302F"
  },
  "--dsw-alias-button-ghost-active-hover": {
    "light": "#E9F7F6",
    "dark": "#17302F"
  },
  "--dsw-alias-button-ghost-active-border": {
    "light": "transparent",
    "dark": "transparent"
  },
  "--dsw-alias-brand-primary": {
    "light": "#141414",
    "dark": "#7ED1CD"
  },
  "--dsw-alias-brand-primary-invert": {
    "light": "#FFFFFF",
    "dark": "#101212"
  },
  "--dsw-alias-brand-primary-new-colorprimary-new-color": {
    "light": "#141414",
    "dark": "#7ED1CD"
  },
  "--dsw-alias-brand-text": {
    "light": "rgba(0,0,0,0.90)",
    "dark": "rgba(255,255,255,0.92)"
  },
  "--dsw-alias-button-primary-fill": {
    "light": "#141414",
    "dark": "#7ED1CD"
  },
  "--dsw-alias-button-primary-hover": {
    "light": "#000000",
    "dark": "#5DBBB6"
  },
  "--dsw-alias-button-primary-dimmed": {
    "light": "rgba(0,0,0,0.045)",
    "dark": "rgba(255,255,255,0.06)"
  },
  "--dsw-alias-button-info-fill": {
    "light": "#141414",
    "dark": "#7ED1CD"
  },
  "--dsw-alias-button-info-hover": {
    "light": "#000000",
    "dark": "#5DBBB6"
  },
  "--dsw-alias-button-contrast-fill": {
    "light": "#141414",
    "dark": "#7ED1CD"
  },
  "--dsw-alias-button-elevated-fill": {
    "light": "rgba(0,0,0,0.045)",
    "dark": "#2A2F2F"
  },
  "--dsw-alias-button-floating-fill": {
    "light": "#FFFFFF",
    "dark": "#1C2020"
  },
  "--dsw-alias-button-floating-hover": {
    "light": "#EBEDED",
    "dark": "#2A2F2F"
  },
  "--dsw-alias-button-tool-bar-fill": {
    "light": "rgba(0,0,0,0.045)",
    "dark": "rgba(255,255,255,0.06)"
  },
  "--dsw-alias-button-tool-bar-hover": {
    "light": "rgba(20,20,20,0.10)",
    "dark": "rgba(255,255,255,0.10)"
  },
  "--dsw-alias-button-tool-bar-fill-invisible": {
    "light": "rgba(0,0,0,0.045)",
    "dark": "rgba(255,255,255,0.06)"
  },
  "--dsw-alias-switch-thumb": {
    "light": "#FFFFFF",
    "dark": "#1C2020"
  },
  "--dsw-alias-interactive-bg-hover": {
    "light": "rgba(0,0,0,0.045)",
    "dark": "rgba(255,255,255,0.06)"
  },
  "--dsw-alias-interactive-bg-hover-solid": {
    "light": "#EBEDED",
    "dark": "#2A2F2F"
  },
  "--dsw-alias-interactive-bg-hover-accent": {
    "light": "rgba(20,20,20,0.10)",
    "dark": "rgba(255,255,255,0.10)"
  },
  "--dsw-alias-interactive-bg-active": {
    "light": "rgba(20,20,20,0.10)",
    "dark": "rgba(255,255,255,0.10)"
  },
  "--dsw-alias-interactive-bg-hover-danger": {
    "light": "rgba(217,43,60,0.08)",
    "dark": "rgba(232,87,92,0.16)"
  },
  "--dsw-alias-fill-tsp-secondary": {
    "light": "rgba(0,0,0,0.045)",
    "dark": "rgba(255,255,255,0.06)"
  },
  "--dsw-focus-ring-color": {
    "light": "#141414",
    "dark": "#7ED1CD"
  },
  "--dsw-alias-state-business-primary": {
    "light": "#141414",
    "dark": "#7ED1CD"
  },
  "--dsw-alias-state-business-tertiary": {
    "light": "#E9F7F6",
    "dark": "#17302F"
  },
  "--dsw-alias-state-success-primary": {
    "light": "#0B6B66",
    "dark": "#9ADFDB"
  },
  "--dsw-alias-state-success-secondary": {
    "light": "#1F9D96",
    "dark": "#4FBFB8"
  },
  "--dsw-alias-state-success-tertiary": {
    "light": "#E9F7F6",
    "dark": "#17302F"
  },
  "--dsw-alias-state-done-primary": {
    "light": "#1F9D96",
    "dark": "#4FBFB8"
  },
  "--dsw-alias-state-warn-primary": {
    "light": "#C2470F",
    "dark": "#FF8A57"
  },
  "--dsw-alias-state-warn-label": {
    "light": "#C2470F",
    "dark": "#FF8A57"
  },
  "--dsw-alias-state-warn-secondary": {
    "light": "#FF6A2B",
    "dark": "#FF6A2B"
  },
  "--dsw-alias-state-warn-tertiary": {
    "light": "#FFF0E8",
    "dark": "#3A2417"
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
    "light": "rgba(0,0,0,0.30)",
    "dark": "rgba(255,255,255,0.34)"
  },
  "--dsw-specific-input-major": {
    "light": "#F4F5F5",
    "dark": "#1C2020"
  },
  "--dsw-specific-login-input": {
    "light": "#F4F5F5",
    "dark": "#1C2020"
  },
  "--dsw-specific-selector": {
    "light": "rgba(0,0,0,0.045)",
    "dark": "#2A2F2F"
  },
  "--dsw-specific-tip": {
    "light": "#F4F5F5",
    "dark": "#1C2020"
  },
  "--dsw-alias-card-fill": {
    "light": "#F4F5F5",
    "dark": "#1C2020"
  },
  "--dsw-alias-card-fill-hover": {
    "light": "#EBEDED",
    "dark": "#2A2F2F"
  },
  "--dsw-alias-card-tile-fill": {
    "light": "#FFFFFF",
    "dark": "#2A2F2F"
  },
  "--dsw-alias-turn-trigger-bg": {
    "light": "#F4F5F5",
    "dark": "#1C2020"
  },
  "--dsw-alias-turn-trigger-bg-hover": {
    "light": "#EBEDED",
    "dark": "#2A2F2F"
  },
  "--dsw-alias-markdown-code-block": {
    "light": "#F4F5F5",
    "dark": "#1C2020"
  },
  "--dsw-alias-markdown-code-block-banner": {
    "light": "#F4F5F5",
    "dark": "#1C2020"
  },
  "--dsw-alias-markdown-code-segment-selected": {
    "light": "#FFFFFF",
    "dark": "#1C2020"
  },
  "--dsw-alias-markdown-code-segment-unselected": {
    "light": "rgba(0,0,0,0.045)",
    "dark": "#2A2F2F"
  },
  "--dsw-alias-markdown-inline-code": {
    "light": "rgba(0,0,0,0.045)",
    "dark": "rgba(255,255,255,0.06)"
  },
  "--dsw-alias-markdown-tag": {
    "light": "rgba(0,0,0,0.045)",
    "dark": "rgba(255,255,255,0.06)"
  },
  "--dsw-alias-markdown-citation": {
    "light": "rgba(0,0,0,0.045)",
    "dark": "#2A2F2F"
  },
  "--dsw-alias-markdown-placeholder": {
    "light": "#F4F5F5",
    "dark": "#1C2020"
  },
  "--dsw-specific-file-upload-track": {
    "light": "rgba(20,20,20,0.10)",
    "dark": "rgba(255,255,255,0.10)"
  },
  "--dsw-alias-code-diff-added": {
    "light": "#E9F7F6",
    "dark": "#17302F"
  },
  "--dsw-alias-code-diff-deleted": {
    "light": "rgba(0,0,0,0.045)",
    "dark": "rgba(255,255,255,0.06)"
  },
  "--dsw-alias-file-diff-added-bg": {
    "light": "#E9F7F6",
    "dark": "#17302F"
  },
  "--dsw-alias-file-diff-added-gutter": {
    "light": "#E9F7F6",
    "dark": "#17302F"
  },
  "--dsw-alias-file-diff-added-marker": {
    "light": "#0B6B66",
    "dark": "#9ADFDB"
  },
  "--dsw-alias-file-diff-deleted-bg": {
    "light": "rgba(0,0,0,0.045)",
    "dark": "rgba(255,255,255,0.06)"
  },
  "--dsw-alias-file-diff-deleted-gutter": {
    "light": "rgba(0,0,0,0.045)",
    "dark": "rgba(255,255,255,0.06)"
  },
  "--dsw-alias-file-diff-deleted-marker": {
    "light": "rgba(0,0,0,0.65)",
    "dark": "rgba(255,255,255,0.70)"
  },
  "--dsw-menu-surface-fill": {
    "light": "#FFFFFF",
    "dark": "#1C2020"
  },
  "--dsw-menu-backdrop-filter": {
    "light": "none",
    "dark": "none"
  },
  "--dsw-specific-menu": {
    "light": "#FFFFFF",
    "dark": "#1C2020"
  },
  "--dsw-alias-menu-group-header-fill": {
    "light": "#FFFFFF",
    "dark": "#1C2020"
  },
  "--dsw-alias-menu-icon": {
    "light": "rgba(0,0,0,0.65)",
    "dark": "rgba(255,255,255,0.70)"
  },
  "--dsw-elevation-stroke-color": {
    "light": "rgba(20,20,20,0.20)",
    "dark": "rgba(255,255,255,0.20)"
  },
  "--dsw-shadow-lv1": {
    "light": "0 0 0 0 transparent",
    "dark": "0 0 0 0 transparent"
  },
  "--dsw-shadow-lv1-blur": {
    "light": "0 0 0 0 transparent",
    "dark": "0 0 0 0 transparent"
  },
  "--dsw-shadow-lv2": {
    "light": "0 0 0 1px rgba(20,20,20,0.20)",
    "dark": "0 0 0 1px rgba(255,255,255,0.20)"
  },
  "--dsw-shadow-lv3": {
    "light": "0 0 0 0 transparent",
    "dark": "0 0 0 0 transparent"
  },
  "--dsw-alias-tooltip-bg": {
    "light": "#141414",
    "dark": "#2A2F2F"
  },
  "--dsw-alias-tooltip-label": {
    "light": "#FFFFFF",
    "dark": "#FFFFFF"
  },
  "--dsw-alias-tooltip-key-bg": {
    "light": "rgba(255,255,255,0.16)",
    "dark": "rgba(255,255,255,0.16)"
  },
  "--dsw-alias-toast-bg": {
    "light": "#141414",
    "dark": "#2A2F2F"
  },
  "--dsw-alias-toast-label": {
    "light": "#FFFFFF",
    "dark": "#FFFFFF"
  },
  "--dsw-alias-toast-action": {
    "light": "#7ED1CD",
    "dark": "#7ED1CD"
  },
  "--dsw-alias-hovercard-bg": {
    "light": "#141414",
    "dark": "#2A2F2F"
  },
  "--dsw-alias-hovercard-label-primary": {
    "light": "#FFFFFF",
    "dark": "#FFFFFF"
  },
  "--dsw-alias-hovercard-label-secondary": {
    "light": "rgba(255,255,255,0.70)",
    "dark": "rgba(255,255,255,0.70)"
  },
  "--dsw-alias-hovercard-label-tertiary": {
    "light": "rgba(255,255,255,0.70)",
    "dark": "rgba(255,255,255,0.70)"
  },
  "--dsw-alias-hovercard-state-done": {
    "light": "#7ED1CD",
    "dark": "#7ED1CD"
  },
  "--dsw-alias-hovercard-state-error": {
    "light": "#FF9A9E",
    "dark": "#FF9A9E"
  },
  "--dsw-alias-scrollbar-bg-l1": {
    "light": "rgba(20,20,20,0.20)",
    "dark": "rgba(255,255,255,0.20)"
  },
  "--dsw-alias-scrollbar-bg-l2": {
    "light": "rgba(20,20,20,0.20)",
    "dark": "rgba(255,255,255,0.20)"
  },
  "--dsw-alias-scrollbar-hover-l1": {
    "light": "rgba(0,0,0,0.30)",
    "dark": "rgba(255,255,255,0.34)"
  },
  "--dsw-alias-scrollbar-hover-l2": {
    "light": "rgba(0,0,0,0.30)",
    "dark": "rgba(255,255,255,0.34)"
  },
  "--dsw-linear-gradient-think": {
    "light": "linear-gradient(180deg, #FFFFFF 20%, rgba(255,255,255,0) 100%)",
    "dark": "linear-gradient(180deg, #161919 20%, rgba(22,25,25,0) 100%)"
  },
  "--dsw-linear-think-select": {
    "light": "linear-gradient(180deg, #F4F5F5 20%, rgba(244,245,245,0) 100%)",
    "dark": "linear-gradient(180deg, #1C2020 20%, rgba(28,32,32,0) 100%)"
  },
  "--dsw-alias-chart-messages": {
    "light": "#7ED1CD",
    "dark": "#7ED1CD"
  },
  "--dsw-alias-chart-tools": {
    "light": "#141414",
    "dark": "#F2F4F4"
  },
  "--dsw-alias-chart-system": {
    "light": "#8C8C8C",
    "dark": "#8F9696"
  },
  "--dsw-alias-trajectory-accent": {
    "light": "#141414",
    "dark": "#7ED1CD"
  },
  "--dsw-alias-json-tree-hover": {
    "light": "rgba(0,0,0,0.045)",
    "dark": "rgba(255,255,255,0.06)"
  },
  "--dsw-alias-json-tree-icon": {
    "light": "rgba(0,0,0,0.55)",
    "dark": "rgba(255,255,255,0.55)"
  },
  "--dsw-alias-json-tree-property": {
    "light": "rgba(0,0,0,0.90)",
    "dark": "rgba(255,255,255,0.92)"
  },
  "--dsw-alias-json-tree-punctuation": {
    "light": "rgba(0,0,0,0.55)",
    "dark": "rgba(255,255,255,0.55)"
  },
  "--dsw-alias-json-tree-keyword": {
    "light": "#0B6B66",
    "dark": "#9ADFDB"
  },
  "--dsw-alias-json-tree-number": {
    "light": "#0B6B66",
    "dark": "#9ADFDB"
  },
  "--dsw-alias-json-tree-string": {
    "light": "rgba(0,0,0,0.65)",
    "dark": "rgba(255,255,255,0.70)"
  },
  "--dsw-alias-illustration-background": {
    "light": "#F4F5F5",
    "dark": "#1C2020"
  },
  "--dsw-alias-illustration-surface": {
    "light": "#FFFFFF",
    "dark": "#1C2020"
  },
  "--dsw-alias-illustration-backing": {
    "light": "#EBEDED",
    "dark": "#2A2F2F"
  },
  "--dsw-alias-illustration-detail": {
    "light": "#7ED1CD",
    "dark": "#7ED1CD"
  },
  "--dsw-alias-illustration-shadow": {
    "light": "#EBEDED",
    "dark": "#2A2F2F"
  },
  "--dsw-alias-illustration-inset": {
    "light": "rgba(0,0,0,0.045)",
    "dark": "#2A2F2F"
  },
  "--dsw-alias-onboarding-accent": {
    "light": "#141414",
    "dark": "#7ED1CD"
  },
  "--dsw-alias-onboarding-card-fill": {
    "light": "#FFFFFF",
    "dark": "#1C2020"
  },
  "--dsw-alias-onboarding-secondary-fill": {
    "light": "rgba(0,0,0,0.045)",
    "dark": "#2A2F2F"
  },
  "--dsw-alias-onboarding-checkbox-border": {
    "light": "rgba(20,20,20,0.20)",
    "dark": "rgba(255,255,255,0.20)"
  },
  "--dsw-gradient-onboarding-blue-stops": {
    "light": "rgba(20,20,20,0.20), rgba(20,20,20,0.20)",
    "dark": "rgba(255,255,255,0.20), rgba(255,255,255,0.20)"
  },
  "--dsw-gradient-onboarding-violet-stops": {
    "light": "rgba(20,20,20,0.20), rgba(20,20,20,0.20)",
    "dark": "rgba(255,255,255,0.20), rgba(255,255,255,0.20)"
  },
  "--dsw-gradient-onboarding-cyan-stops": {
    "light": "rgba(20,20,20,0.20), rgba(20,20,20,0.20)",
    "dark": "rgba(255,255,255,0.20), rgba(255,255,255,0.20)"
  }
}

    /** Generated: inline geometry of the BYWOOD logo originals (src/assets/*.svg). */
    const BRAND = {
  "iconViewBox": "0 0 512 512",
  "iconMarkBody": "<g transform=\"translate(71.68 199.29) scale(1.26030)\"> <path fill=\"#141414\" d=\"M67.727 34.135C32.985 45.255 0 45.001 0 45.001L0 45.001L0 51.75C0 51.75 32.855 52.048 67.502 40.949L67.502 40.949C103.083 29.553 140.552 6.749 146.251 6.749L146.251 6.749C151.956 6.749 189.472 29.567 225.076 40.975L225.076 40.975C259.694 52.066 292.502 51.75 292.502 51.75L292.502 51.75L292.502 45.001C292.502 45.001 259.826 45.36 225.309 34.291L225.309 34.291C189.665 22.865 152.058 0 146.44 0L146.44 0C140.655 0 103.273 22.756 67.727 34.135M67.313 56.789C32.182 59.782 0 58.502 0 58.502L0 58.502L0 65.251C0 65.251 32.178 66.531 67.277 63.538L67.277 63.538C97.807 60.934 130.553 54 146.251 54L146.251 54C161.942 54 194.648 60.931 225.156 63.535L225.156 63.535C260.284 66.528 292.502 65.251 292.502 65.251L292.502 65.251L292.502 58.502C292.502 58.502 260.273 59.779 225.171 56.782L225.171 56.782C194.687 54.182 162.036 47.251 146.44 47.251L146.44 47.251C130.65 47.251 97.869 54.185 67.313 56.789M0 72L0 78.749C0 78.749 135 74.251 146.251 74.251L146.251 74.251C157.502 74.251 292.502 78.749 292.502 78.749L292.502 78.749L292.502 72C292.502 72 157.502 67.502 146.44 67.502L146.44 67.502C135 67.502 0 72 0 72M0 90L292.502 90L292.502 83.251L0 83.251Z\"/> </g>",
  "markViewBox": "0 0 292.502 90",
  "horizontalViewBox": "0 0 733.115 90.004",
  "markPath": "M67.727 34.134C32.981 45.259 0 45.001 0 45.001L0 45.001L0 51.753C0 51.753 32.854 52.051 67.498 40.953L67.498 40.953C103.08 29.553 140.549 6.753 146.251 6.753L146.251 6.753C151.953 6.753 189.472 29.571 225.076 40.978L225.076 40.978C259.691 52.066 292.497 51.753 292.497 51.753L292.497 51.753L292.497 45.001C292.497 45.001 259.825 45.36 225.309 34.295L225.309 34.295C189.665 22.866 152.058 0 146.436 0L146.436 0C140.654 0 103.269 22.76 67.727 34.134M67.312 56.789C32.177 59.782 0 58.502 0 58.502L0 58.502L0 65.251C0 65.251 32.174 66.535 67.276 63.542L67.276 63.542C97.807 60.935 130.548 54 146.251 54L146.251 54C161.938 54 194.643 60.935 225.155 63.535L225.155 63.535C260.279 66.531 292.497 65.251 292.497 65.251L292.497 65.251L292.497 58.502C292.497 58.502 260.268 59.779 225.167 56.782L225.167 56.782C194.686 54.182 162.036 47.251 146.436 47.251L146.436 47.251C130.65 47.251 97.865 54.186 67.312 56.789M0 72.004L0 78.753C0 78.753 135 74.252 146.251 74.252L146.251 74.252C157.497 74.252 292.497 78.753 292.497 78.753L292.497 78.753L292.497 72.004C292.497 72.004 157.497 67.502 146.436 67.502L146.436 67.502C135 67.502 0 72.004 0 72.004M0 90.004L292.498 90.004L292.498 83.251L0 83.251Z",
  "wordmarkPath": "M622.377 25.873C617.639 28.847 613.981 32.916 611.403 38.073L611.403 38.073C608.821 43.237 607.53 48.975 607.53 55.288L607.53 55.288C607.53 61.906 608.759 67.841 611.221 73.092L611.221 73.092C613.679 78.343 617.261 82.459 621.967 85.43L621.967 85.43C626.672 88.404 632.272 89.895 638.77 89.895L638.77 89.895C645.327 89.895 650.971 88.404 655.708 85.43L655.708 85.43C660.444 82.459 664.04 78.343 666.498 73.092L666.498 73.092C668.959 67.841 670.188 61.906 670.188 55.288L670.188 55.288C670.188 48.975 668.897 43.237 666.315 38.073L666.315 38.073C663.738 32.916 660.064 28.847 655.297 25.873L655.297 25.873C650.53 22.899 645.021 21.408 638.77 21.408L638.77 21.408C632.578 21.408 627.112 22.899 622.377 25.873M630.072 74.182C627.614 72.331 625.716 69.782 624.381 66.535L624.381 66.535C623.043 63.288 622.377 59.567 622.377 55.379L622.377 55.379C622.377 51.371 623.043 47.79 624.381 44.633L624.381 44.633C625.716 41.477 627.614 38.986 630.072 37.164L630.072 37.164C632.53 35.342 635.429 34.433 638.77 34.433L638.77 34.433C642.166 34.433 645.113 35.342 647.602 37.164L647.602 37.164C650.09 38.986 651.988 41.477 653.293 44.633L653.293 44.633C654.599 47.79 655.254 51.371 655.254 55.379L655.254 55.379C655.254 59.567 654.599 63.288 653.293 66.535L653.293 66.535C651.988 69.782 650.09 72.331 647.602 74.182L647.602 74.182C645.113 76.037 642.166 76.96 638.77 76.96L638.77 76.96C635.429 76.96 632.53 76.037 630.072 74.182M557.625 25.873C552.891 28.847 549.232 32.916 546.65 38.073L546.65 38.073C544.068 43.237 542.781 48.975 542.781 55.288L542.781 55.288C542.781 61.906 544.01 67.841 546.468 73.092L546.468 73.092C548.927 78.343 552.508 82.459 557.214 85.43L557.214 85.43C561.92 88.404 567.519 89.895 574.018 89.895L574.018 89.895C580.574 89.895 586.221 88.404 590.956 85.43L590.956 85.43C595.694 82.459 599.29 78.343 601.748 73.092L601.748 73.092C604.206 67.841 605.436 61.906 605.436 55.288L605.436 55.288C605.436 48.975 604.145 43.237 601.566 38.073L601.566 38.073C598.985 32.916 595.312 28.847 590.549 25.873L590.549 25.873C585.781 22.899 580.269 21.408 574.018 21.408L574.018 21.408C567.825 21.408 562.359 22.899 557.625 25.873M565.319 74.182C562.861 72.331 560.963 69.782 559.629 66.535L559.629 66.535C558.294 63.288 557.625 59.567 557.625 55.379L557.625 55.379C557.625 51.371 558.294 47.79 559.629 44.633L559.629 44.633C560.963 41.477 562.861 38.986 565.319 37.164L565.319 37.164C567.782 35.342 570.679 34.433 574.018 34.433L574.018 34.433C577.417 34.433 580.363 35.342 582.85 37.164L582.85 37.164C585.342 38.986 587.235 41.477 588.545 44.633L588.545 44.633C589.846 47.79 590.501 51.371 590.501 55.379L590.501 55.379C590.501 59.567 589.846 63.288 588.545 66.535L588.545 66.535C587.235 69.782 585.342 72.331 582.85 74.182L582.85 74.182C580.363 76.037 577.417 76.96 574.018 76.96L574.018 76.96C570.679 76.96 567.782 76.037 565.319 74.182M675.104 22.684L675.104 88.709L698.512 88.709C709.258 88.709 717.713 85.916 723.873 80.331L723.873 80.331C730.036 74.746 733.115 66.215 733.115 54.742L733.115 54.742C733.115 47.942 731.781 42.142 729.108 37.345L729.108 37.345C726.439 32.55 722.6 28.91 717.589 26.419L717.589 26.419C712.581 23.928 706.647 22.684 699.785 22.684L699.785 22.684ZM689.312 34.797L698.327 34.797C704.763 34.797 709.698 36.648 713.126 40.353L713.126 40.353C716.555 44.055 718.272 48.942 718.272 55.015L718.272 55.015C718.272 62.662 716.526 68.16 713.036 71.499L713.036 71.499C709.545 74.836 704.217 76.506 697.054 76.506L697.054 76.506L689.312 76.506ZM413.042 22.684L397.927 48.731L397.745 48.731L383.265 22.684L366.236 22.684L390.457 62.753L390.457 88.709L404.665 88.709L404.665 62.844L429.163 22.684ZM317.876 22.684L317.876 88.709L346.745 88.709C353.483 88.709 358.995 87.179 363.276 84.11L363.276 84.11C367.556 81.044 369.694 76.265 369.694 69.768L369.694 69.768C369.694 65.698 368.54 62.222 366.236 59.339L366.236 59.339C363.926 56.455 360.134 54.68 354.85 54.011L354.85 54.011L354.85 53.738C359.04 52.829 362.166 51.142 364.232 48.684L364.232 48.684C366.294 46.226 367.326 43.327 367.326 39.985L367.326 39.985C367.326 36.465 366.342 33.4 364.366 30.79L364.366 30.79C362.392 28.179 359.647 26.175 356.127 24.779L356.127 24.779C352.603 23.382 348.625 22.684 344.195 22.684L344.195 22.684ZM331.992 34.888L341.465 34.888C345.167 34.888 347.93 35.434 349.752 36.528L349.752 36.528C351.571 37.618 352.483 39.2 352.483 41.262L352.483 41.262C352.483 43.51 351.723 45.284 350.206 46.59L350.206 46.59C348.686 47.895 346.439 48.549 343.465 48.549L343.465 48.549L331.992 48.549ZM331.992 60.204L343.741 60.204C347.505 60.204 350.341 60.902 352.254 62.299L352.254 62.299C354.166 63.695 355.123 65.851 355.123 68.764L355.123 68.764C355.123 71.436 354.181 73.397 352.301 74.64L352.301 74.64C350.418 75.884 347.959 76.506 344.923 76.506L344.923 76.506L331.992 76.506Z",
  "wPath": "M530.996 22.502L501.749 85.182L501.749 22.502L490.498 22.502L488.246 22.502L476.995 22.502L447.749 85.182L447.749 22.502L434.246 22.502L434.246 90L445.497 90L447.749 90L458.995 90L488.246 27.324L488.246 90L499.498 90L501.749 90L512.999 90L544.497 22.502Z"
}

    /** Generated: the BYWOOD app icon (src/assets/icon.svg) verbatim. */
    const APP_ICON = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\" role=\"img\" aria-label=\"BYWOOD\">\n  <rect width=\"512\" height=\"512\" fill=\"#7ED1CD\"/>\n  <g transform=\"translate(71.68 199.29) scale(1.26030)\">\n    <path fill=\"#141414\" d=\"M67.727 34.135C32.985 45.255 0 45.001 0 45.001L0 45.001L0 51.75C0 51.75 32.855 52.048 67.502 40.949L67.502 40.949C103.083 29.553 140.552 6.749 146.251 6.749L146.251 6.749C151.956 6.749 189.472 29.567 225.076 40.975L225.076 40.975C259.694 52.066 292.502 51.75 292.502 51.75L292.502 51.75L292.502 45.001C292.502 45.001 259.826 45.36 225.309 34.291L225.309 34.291C189.665 22.865 152.058 0 146.44 0L146.44 0C140.655 0 103.273 22.756 67.727 34.135M67.313 56.789C32.182 59.782 0 58.502 0 58.502L0 58.502L0 65.251C0 65.251 32.178 66.531 67.277 63.538L67.277 63.538C97.807 60.934 130.553 54 146.251 54L146.251 54C161.942 54 194.648 60.931 225.156 63.535L225.156 63.535C260.284 66.528 292.502 65.251 292.502 65.251L292.502 65.251L292.502 58.502C292.502 58.502 260.273 59.779 225.171 56.782L225.171 56.782C194.687 54.182 162.036 47.251 146.44 47.251L146.44 47.251C130.65 47.251 97.869 54.185 67.313 56.789M0 72L0 78.749C0 78.749 135 74.251 146.251 74.251L146.251 74.251C157.502 74.251 292.502 78.749 292.502 78.749L292.502 78.749L292.502 72C292.502 72 157.502 67.502 146.44 67.502L146.44 67.502C135 67.502 0 72 0 72M0 90L292.502 90L292.502 83.251L0 83.251Z\"/>\n  </g>\n</svg>"

    const PLUGIN_ID = 'bywood-dsh-theme'

    /** Package version, injected by scripts/build.mjs from package.json. */
    const VERSION = '3.0.0'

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
    const SKIN = `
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
  --bw-primary: #141414;
  --bw-on-primary: #FFFFFF;
  --bw-accent: #C2470F;
  --bw-accent-mark: #FF6A2B;
  --bw-tint-primary: #E9F7F6;
  --bw-field-brand: #7ED1CD;
  --bw-success: #1F9D96;
  --bw-success-deep: #0B6B66;
  --bw-danger: #D92B3C;
  --bw-bg: #F4F5F5;
  --bw-bg-secondary: #EBEDED;
  --bw-surface: #FFFFFF;
  --bw-block-primary: #141414;
  --bw-fill: rgba(0,0,0,0.045);
  --bw-text-dark: rgba(0,0,0,0.90);
  --bw-text: rgba(0,0,0,0.65);
  --bw-text-light: rgba(0,0,0,0.55);
  --bw-text-faint: rgba(0,0,0,0.30);
  --bw-line: rgba(20,20,20,0.10);
  --bw-line-strong: rgba(20,20,20,0.60);
  --bw-edge: rgba(20,20,20,0.20);
  --bw-ink: rgba(0,0,0,0.90);
  --bw-ink-soft: rgba(0,0,0,0.65);
}
:root:has(body[data-ds-dark-theme]), :root[data-theme='dark'] {
  color-scheme: dark;
  --bw-primary: #7ED1CD;
  --bw-on-primary: #101212;
  --bw-accent: #FF8A57;
  --bw-accent-mark: #FF6A2B;
  --bw-tint-primary: #17302F;
  --bw-field-brand: #7ED1CD;
  --bw-success: #4FBFB8;
  --bw-success-deep: #9ADFDB;
  --bw-danger: #E8575C;
  --bw-bg: #101212;
  --bw-bg-secondary: #161919;
  --bw-surface: #1C2020;
  --bw-block-primary: #2A2F2F;
  --bw-fill: rgba(255,255,255,0.06);
  --bw-text-dark: rgba(255,255,255,0.92);
  --bw-text: rgba(255,255,255,0.70);
  --bw-text-light: rgba(255,255,255,0.55);
  --bw-text-faint: rgba(255,255,255,0.34);
  --bw-line: rgba(255,255,255,0.10);
  --bw-line-strong: rgba(255,255,255,0.50);
  --bw-edge: rgba(255,255,255,0.20);
}

:root {
  --bw-band-1: url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20292.502%2090%22%3E%3Cpath%20d%3D%22M67.727%2034.134C32.981%2045.259%200%2045.001%200%2045.001L0%2045.001L0%2051.753C0%2051.753%2032.854%2052.051%2067.498%2040.953L67.498%2040.953C103.08%2029.553%20140.549%206.753%20146.251%206.753L146.251%206.753C151.953%206.753%20189.472%2029.571%20225.076%2040.978L225.076%2040.978C259.691%2052.066%20292.497%2051.753%20292.497%2051.753L292.497%2051.753L292.497%2045.001C292.497%2045.001%20259.825%2045.36%20225.309%2034.295L225.309%2034.295C189.665%2022.866%20152.058%200%20146.436%200L146.436%200C140.654%200%20103.269%2022.76%2067.727%2034.134%22%2F%3E%3C%2Fsvg%3E");
  --bw-band-2: url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20292.502%2090%22%3E%3Cpath%20d%3D%22M67.312%2056.789C32.177%2059.782%200%2058.502%200%2058.502L0%2058.502L0%2065.251C0%2065.251%2032.174%2066.535%2067.276%2063.542L67.276%2063.542C97.807%2060.935%20130.548%2054%20146.251%2054L146.251%2054C161.938%2054%20194.643%2060.935%20225.155%2063.535L225.155%2063.535C260.279%2066.531%20292.497%2065.251%20292.497%2065.251L292.497%2065.251L292.497%2058.502C292.497%2058.502%20260.268%2059.779%20225.167%2056.782L225.167%2056.782C194.686%2054.182%20162.036%2047.251%20146.436%2047.251L146.436%2047.251C130.65%2047.251%2097.865%2054.186%2067.312%2056.789%22%2F%3E%3C%2Fsvg%3E");
  --bw-band-3: url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20292.502%2090%22%3E%3Cpath%20d%3D%22M0%2072.004L0%2078.753C0%2078.753%20135%2074.252%20146.251%2074.252L146.251%2074.252C157.497%2074.252%20292.497%2078.753%20292.497%2078.753L292.497%2078.753L292.497%2072.004C292.497%2072.004%20157.497%2067.502%20146.436%2067.502L146.436%2067.502C135%2067.502%200%2072.004%200%2072.004%22%2F%3E%3C%2Fsvg%3E");
  --bw-band-4: url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20292.502%2090%22%3E%3Cpath%20d%3D%22M0%2090.004L292.498%2090.004L292.498%2083.251L0%2083.251Z%22%2F%3E%3C%2Fsvg%3E");
}

/*
 * tokens.css — 颜色以外的数值。取自 BYWOOD 设计系统 v7.1 的网页轨。
 * 颜色变量（--bw-*）由 src/dsh-tokens.mjs 从 docs/palette.json 生成，不写在这里。
 */

/* ── 字 ─────────────────────────────────────────────────────────────────
   正文用系统字体。DSH 设置里的「界面字体」「代码字体」仍然排在最前。
   代码字体设计系统没有定，沿用 DSH 自带那一串。 */
:root {
  --bw-font-text: 'PingFang SC', 'Hiragino Sans GB', 'Noto Sans CJK SC', 'Microsoft YaHei', -apple-system, system-ui, sans-serif;
  --bw-font-display: 'BW Display', var(--bw-font-text);
  --bw-font-num: 'Archivo', var(--bw-font-text);

  /* 动效 */
  --bw-ease-out: cubic-bezier(0, 0, 0.58, 1);
  --bw-ease-strong: cubic-bezier(0.22, 1, 0.36, 1);
  --bw-ease-cont: cubic-bezier(0.32, 0.72, 0, 1);
  --bw-press: 100ms;
  --bw-hover: 150ms;
  --bw-sm: 200ms;
}

/* DSH 自己的刻度。组件都读这几个变量，改这里就是改全站：
   容器（卡、块、弹窗、浮层）12，控件（按钮、输入、行、菜单项）8，再嵌一层 4。
   DSH 的 md 只用在控件上，lg / xl / panel 只用在容器上。 */
html:root {
  --dsh-font-family-text-default: var(--bw-font-text);
  --dsw-font-family-brand: var(--bw-font-text);
  --dsw-radius-xs: 4px;
  --dsw-radius-sm: 8px;
  --dsw-radius-md: 8px;
  --dsw-radius-lg: 12px;
  --dsw-radius-xl: 12px;
  --dsw-radius-panel: 12px;
  --dsw-corner-shape: round;
  --ds-ease-in-out: cubic-bezier(0.42, 0, 0.58, 1);
}

/* 字号只用 12 / 14 / 16 / 24 / 32。13 收到 14，11 收到 12。
   正文、代码仍跟着设置里的字号走：正文默认 14，代码默认 11，低于 12 时按 12 显示。 */
html:root body {
  --bw-code-size: max(12px, var(--dsh-code-font-size, 12px));
  --dsh-content-font-size-secondary: var(--dsh-content-font-size, 14px);
  --dsh-code-font-delta: calc(var(--bw-code-size) - 11px);

  --dsw-font-markdown-h1: 700 calc(24px + var(--dsh-content-font-delta, 0px)) / 1.4 var(--dsw-font-family);
  --dsw-font-markdown-h2: 700 calc(16px + var(--dsh-content-font-delta, 0px)) / 1.6 var(--dsw-font-family);
  --dsw-font-markdown-h3: 700 var(--dsh-content-font-size, 14px) / 1.7 var(--dsw-font-family);
  --dsw-font-markdown-h4: 700 var(--dsh-content-font-size, 14px) / 1.7 var(--dsw-font-family);
  --dsw-font-markdown-code: var(--bw-code-size) / 1.6 var(--ds-font-family-code);
  --dsw-font-markdown-code-block: var(--bw-code-size) / 1.65 var(--ds-font-family-code);
  --dsw-font-markdown-code-block-font-size: var(--bw-code-size);
  --dsw-font-markdown-code-block-small: var(--bw-code-size) / 1.5 var(--ds-font-family-code);
  --dsw-font-markdown-code-block-small-font-size: var(--bw-code-size);

  --dsw-font-xs-13: 14px / 20px var(--dsw-font-family);
  --dsw-font-xs-13-font-size: 14px;
  --dsw-font-xs-strong-13: 600 14px / 20px var(--dsw-font-family);
  --dsw-font-xs-strong-13-font-size: 14px;
  --dsw-font-xxxs-11: 12px / 16px var(--dsw-font-family);
  --dsw-font-xxxs-11-font-size: 12px;
  --dsw-font-xxxs-strong-11: 600 12px / 16px var(--dsw-font-family);
  --dsw-font-xxxs-strong-11-font-size: 12px;

  /* 语法色收在一条线上：关键字、常量写青，其余靠墨的深浅分 */
  --shiki-token-constant: var(--bw-success-deep);
  --shiki-token-keyword: var(--bw-success-deep);
  --shiki-token-function: var(--bw-text-dark);
  --shiki-token-parameter: var(--bw-text-dark);
  --shiki-token-punctuation: var(--bw-text);
  --shiki-token-string: var(--bw-text);
  --shiki-token-string-expression: var(--bw-text);
  --shiki-token-comment: var(--bw-text-light);
  --shiki-token-link: var(--bw-text-dark);
}

/* 浮层没有投影，只有四边一条线。DSH 在每个元素上重新声明这几个变量，所以这里也逐元素写。 */
html:root body,
html:root body * {
  --dsw-elevation-stroke: 0 0 0 1px var(--dsw-elevation-stroke-color);
  --dsw-elevation-panel: var(--dsw-elevation-stroke);
  --dsw-elevation-prominent: var(--dsw-elevation-stroke);
  --dsw-elevation-soft: var(--dsw-elevation-stroke);
}

/*
 * components.css — 变量表达不了的组件层。
 *
 * 写法：
 *   :local(名字)  DSH 组件里的类名，scripts/build.mjs 展开成只认完整名字的选择器。
 *   颜色只读 --bw-* 与 --dsw-*，圆角只读 --dsw-radius-*，字号只用 12 / 14 / 16 / 24 / 32。
 *   不写投影、渐变、模糊、胶囊；不给块的某一边单独加粗上色。
 *   scripts/check-style.mjs 按这几条检查。
 */

html:root body {

  /* ── 通用 ───────────────────────────────────────────────────────────── */

  ::selection {
    background: var(--bw-field-brand);
    color: var(--bw-ink);
  }

  :where(button, a, [role='button'], [role='tab'], [role='treeitem'], [role='switch'], input[type='checkbox']):focus-visible {
    outline: 2px solid var(--bw-primary);
    outline-offset: 2px;
  }

  button {
    transition: background-color var(--bw-hover) var(--bw-ease-out), color var(--bw-hover) var(--bw-ease-out),
      transform var(--bw-press) var(--bw-ease-out);
  }

  /* 数字用 Archivo，等宽；字体里只有西文，中文自动回到正文字体 */
  [data-composer-stat],
  :is([class$='_time'], [class*='_time ']),
  :is([class$='_statCounts'], [class*='_statCounts ']),
  :is([class$='_counts'], [class*='_counts ']),
  :is([class$='_diffStat'], [class*='_diffStat ']),
  :is([class$='_runningText'], [class*='_runningText ']),
  :is([class$='_rows'], [class*='_rows ']) dd {
    font-family: var(--bw-font-num);
    font-variant-numeric: tabular-nums lining-nums;
  }

  /* ── 按钮 ───────────────────────────────────────────────────────────── */

  :is([class$='_button'], [class*='_button ']):not(:is([class$='_recommendation'], [class*='_recommendation '])) {
    font-weight: 600;
  }

  :is([class$='_button'], [class*='_button ']):active:not(:disabled),
  [data-composer-card] :is([class$='_primary'], [class*='_primary ']):active:not(:disabled),
  :is([class$='_newSession'], [class*='_newSession ']):active {
    transform: scale(0.97);
  }

  :is([class$='_button'], [class*='_button ']):is([class$='_sm'], [class*='_sm ']) {
    font-size: 12px;
  }

  /* 次按钮：一块浅灰，不描边 */
  :is([class$='_button'], [class*='_button ']):is([class$='_outline'], [class*='_outline ']) {
    border-color: transparent;
    background: var(--bw-fill);
    box-shadow: none;
  }

  :is([class$='_button'], [class*='_button ']):is([class$='_outline'], [class*='_outline ']):hover:not(:disabled) {
    background: var(--bw-line);
  }

  /* 开关：方块滑块；开 = 青轨墨块 */
  :is([class$='_switch'], [class*='_switch ']) {
    width: 40px;
    height: 24px;
    padding: 4px;
    border-radius: var(--dsw-radius-md);
    background: var(--bw-text-light);
  }

  :is([class$='_switch'], [class*='_switch ']) :is([class$='_thumb'], [class*='_thumb ']) {
    width: 16px;
    height: 16px;
    border-radius: var(--dsw-radius-xs);
    background: var(--bw-surface);
    transition: transform var(--bw-sm) var(--bw-ease-strong);
  }

  :is([class$='_switch'], [class*='_switch '])[aria-checked='true'] {
    background: var(--bw-field-brand);
  }

  :is([class$='_switch'], [class*='_switch '])[aria-checked='true'] :is([class$='_thumb'], [class*='_thumb ']) {
    background: var(--bw-ink);
  }

  /* 复选：选中青底墨勾 */
  :is([class$='_checkbox'], [class*='_checkbox ']) input:is(:checked, :indeterminate) {
    border-color: var(--bw-ink-soft);
    background: var(--bw-field-brand);
  }

  :is([class$='_checkbox'], [class*='_checkbox ']) :is([class$='_mark'], [class*='_mark ']) {
    color: var(--bw-ink);
  }

  :is([class$='_checkbox'], [class*='_checkbox ']) :is([class$='_dash'], [class*='_dash ']) {
    background: var(--bw-ink);
  }

  /* 标签、小块：方角 4 */
  :is([class$='_tag'], [class*='_tag ']),
  :is([class$='_brokenBadge'], [class*='_brokenBadge ']),
  :is([class$='_versionHint'], [class*='_versionHint ']) {
    border-radius: var(--dsw-radius-xs);
    font-size: 12px;
    line-height: 18px;
  }

  :is([class$='_tag'], [class*='_tag '])[data-tone='outline'] {
    border-color: transparent;
    background: var(--bw-fill);
    color: var(--bw-text);
  }

  :is([class$='_tag'], [class*='_tag '])[data-tone='info'],
  :is([class$='_tag'], [class*='_tag '])[data-tone='success'] {
    background: var(--bw-tint-primary);
    color: var(--bw-success-deep);
  }

  :is([class$='_tag'], [class*='_tag '])[data-tone='warning'] {
    background: var(--dsw-alias-state-warn-tertiary);
  }

  :is([class$='_pill'], [class*='_pill ']) {
    border-radius: var(--dsw-radius-sm);
  }

  :is([class$='_pill'], [class*='_pill ']):is([class$='_active'], [class*='_active ']) {
    background: var(--bw-field-brand);
    color: var(--bw-ink);
    box-shadow: none;
  }

  :is([class$='_previewBadge'], [class*='_previewBadge ']) {
    display: none;
  }

  /* ── 换页、分段：选中的一块是墨底白字 ───────────────────────────────── */

  /* DSH 有三种画法：滑块、下划线、灰底。滑块和下划线都收掉，底直接画在选中的那个页签上 */
  :is(:is([class$='_control'], [class*='_control ']), :is([class$='_tabs'], [class*='_tabs '])) > :is([class$='_indicator'], [class*='_indicator ']),
  [data-conversation-tabs] [role='tab']::after,
  :is([class$='_pageTabList'], [class*='_pageTabList ']) button[role='tab']::after,
  :is([class$='_detailTabs'], [class*='_detailTabs ']) button[role='tab']::after {
    display: none;
  }

  :is([class$='_tabs'], [class*='_tabs ']):has([data-conversation-tabs]) {
    align-items: center;
    gap: 4px;
    margin-top: 4px;
    padding-bottom: 8px;
  }

  [data-conversation-tabs],
  :is([class$='_pageTabList'], [class*='_pageTabList ']),
  :is([class$='_tabs'], [class*='_tabs ']):has(> button[role='tab']),
  :is([class$='_detailTabs'], [class*='_detailTabs ']),
  :is([class$='_filterTabs'], [class*='_filterTabs ']) {
    gap: 4px;
    margin-inline: 0;
  }

  :is([data-conversation-tabs], :is([class$='_control'], [class*='_control ']), :is([class$='_tabs'], [class*='_tabs ']), :is([class$='_pageTabList'], [class*='_pageTabList ']), :is([class$='_detailTabs'], [class*='_detailTabs '])) > button[role='tab'],
  :is([class$='_filterTabs'], [class*='_filterTabs ']) > :is([class$='_filterTab'], [class*='_filterTab ']) {
    height: 32px;
    min-height: 32px;
    margin: 0;
    padding: 0 12px;
    border: 0;
    border-radius: var(--dsw-radius-md);
    color: var(--bw-text);
    font-size: 14px;
    font-weight: 600;
    line-height: 20px;
  }

  :is([class$='_control'], [class*='_control ']) > button[role='tab'] {
    height: 28px;
    min-height: 28px;
    border-radius: var(--dsw-radius-xs);
  }

  :is([data-conversation-tabs], :is([class$='_control'], [class*='_control ']), :is([class$='_tabs'], [class*='_tabs ']), :is([class$='_pageTabList'], [class*='_pageTabList ']), :is([class$='_detailTabs'], [class*='_detailTabs '])) > button[role='tab']:hover,
  :is([class$='_filterTabs'], [class*='_filterTabs ']) > :is([class$='_filterTab'], [class*='_filterTab ']):hover {
    background: var(--bw-fill);
    color: var(--bw-text-dark);
  }

  :is([data-conversation-tabs], :is([class$='_control'], [class*='_control ']), :is([class$='_tabs'], [class*='_tabs ']), :is([class$='_pageTabList'], [class*='_pageTabList ']), :is([class$='_detailTabs'], [class*='_detailTabs '])) > button[role='tab'][aria-selected='true'],
  :is([data-conversation-tabs], :is([class$='_control'], [class*='_control ']), :is([class$='_tabs'], [class*='_tabs ']), :is([class$='_pageTabList'], [class*='_pageTabList ']), :is([class$='_detailTabs'], [class*='_detailTabs '])) > button[role='tab'][aria-selected='true']:hover:not(:disabled),
  :is([class$='_filterTabs'], [class*='_filterTabs ']) > :is([class$='_filterTab'], [class*='_filterTab ']):is([class$='_filterTabActive'], [class*='_filterTabActive ']) {
    background: var(--bw-primary);
    color: var(--bw-on-primary);
  }

  /* 右侧面板的文件页签：选中是青底 */
  :is([class$='_stripTabs'], [class*='_stripTabs ']) :is([class$='_tab'], [class*='_tab ']):is([class$='_tabActive'], [class*='_tabActive ']):not(:is([class$='_tabQuiet'], [class*='_tabQuiet '])) {
    background: var(--bw-field-brand);
    color: var(--bw-ink);
  }

  :is([class$='_stripTabs'], [class*='_stripTabs ']) :is([class$='_tabActive'], [class*='_tabActive ']):not(:is([class$='_tabQuiet'], [class*='_tabQuiet '])) :is([class$='_tabClose'], [class*='_tabClose ']) {
    color: var(--bw-ink-soft);
  }

  /* ── 外框与侧栏：靠底色分，不画线 ──────────────────────────────────── */

  :is([class$='_sidebarCol'], [class*='_sidebarCol ']),
  :is([class$='_centerCol'], [class*='_centerCol ']) {
    border-inline: 0;
  }

  :is([class$='_sidebarCol'], [class*='_sidebarCol ']) {
    background: var(--dsw-specific-sidebar-fill);
  }

  :is([class$='_header'], [class*='_header ']):has([data-conversation-header-leading]) {
    border-bottom-color: transparent;
  }

  :is([class$='_header'], [class*='_header ']):has([data-conversation-header-leading]):has([data-conversation-tabs]) {
    border-bottom-color: var(--bw-line);
  }

  :is([class$='_brandMark'], [class*='_brandMark ']):has(.bw-icon) {
    display: none;
  }

  :is([class$='_newSession'], [class*='_newSession ']) {
    border: 0;
    background: var(--bw-primary);
    color: var(--bw-on-primary);
    font-weight: 600;
  }

  :is([class$='_newSession'], [class*='_newSession ']):hover {
    background: var(--dsw-alias-button-primary-hover);
    color: var(--bw-on-primary);
  }

  :is([class$='_collapsed'], [class*='_collapsed ']) :is([class$='_newSession'], [class*='_newSession ']) {
    background: var(--bw-primary);
    color: var(--bw-on-primary);
  }

  /* 选中的那一项，一律青底墨字；里面的次级文字和图标一起变墨 */
  [data-row-key^='session:'][aria-selected='true'],
  :is([class$='_searchResultRow'], [class*='_searchResultRow ']):is([class$='_selected'], [class*='_selected ']),
  :is([class$='_panelRow'], [class*='_panelRow '])[aria-current='page'],
  :is([class$='_navCell'], [class*='_navCell ']):is([class$='_active'], [class*='_active ']),
  :is([class$='_entry'], [class*='_entry '])[aria-current='page'],
  :is([class$='_rowSelected'], [class*='_rowSelected ']),
  :is([class$='_optionSelected'], [class*='_optionSelected ']),
  :is([class$='_cell'], [class*='_cell ']):is([class$='_selected'], [class*='_selected ']):is(button),
  :is([class$='_cubeRow'], [class*='_cubeRow ']) :is([class$='_selected'], [class*='_selected ']),
  :is([class$='_table'], [class*='_table ']) > tbody > tr[data-selected='true'] {
    border-color: transparent;
    background-color: var(--bw-field-brand);
    color: var(--bw-ink);

    &:hover {
      background-color: var(--bw-field-brand);
    }

    & :is(span, small, time, button, svg) {
      color: var(--bw-ink);
    }
  }

  [data-row-key^='session:'][aria-selected='true'],
  :is([class$='_panelRow'], [class*='_panelRow '])[aria-current='page'],
  :is([class$='_navCell'], [class*='_navCell ']):is([class$='_active'], [class*='_active ']),
  :is([class$='_entry'], [class*='_entry '])[aria-current='page'] {
    font-weight: 600;
  }

  /* 搜到的字：青底墨字 */
  mark {
    background: var(--bw-field-brand);
    color: var(--bw-ink);
    text-decoration: none;
  }

  :is([class$='_sessionRow'], [class*='_sessionRow ']) :is([class$='_time'], [class*='_time ']) {
    font-size: 12px;
    font-weight: 400;
  }

  :is([class$='_sectionLabel'], [class*='_sectionLabel ']) {
    font-size: 12px;
    font-weight: 600;
  }

  /* ── 会话 ───────────────────────────────────────────────────────────── */

  /* 我说的：青底墨字。回答是正文，不套框 */
  [data-message-bubble] {
    border-radius: 16px 16px var(--dsw-radius-xs) 16px; /* ok: 气泡的形状 */
    color: var(--bw-ink);
  }

  [data-message-bubble] :is(a, code, span, button) {
    color: inherit;
  }

  [data-message-bubble] ::selection {
    background: var(--bw-ink);
    color: var(--bw-field-brand);
  }

  /* 链接：墨字加一条细线，悬停变实 */
  :is([class$='_markdown'], [class*='_markdown ']) :is(a, :is([class$='_fileLink'], [class*='_fileLink ']), :is([class$='_fileMention'], [class*='_fileMention '])) {
    text-decoration: underline;
    text-decoration-color: var(--bw-text-faint);
    text-decoration-thickness: 1px;
    text-underline-offset: 4px;
  }

  :is([class$='_markdown'], [class*='_markdown ']) :is(a, :is([class$='_fileLink'], [class*='_fileLink ']), :is([class$='_fileMention'], [class*='_fileMention '])):hover {
    text-decoration: underline;
    text-decoration-color: currentColor;
    text-decoration-thickness: 1px;
  }

  /* 引用：浅青一块，不用竖线 */
  :is([class$='_markdown'], [class*='_markdown ']):not(:is([class$='_compact'], [class*='_compact '])) blockquote {
    padding: 12px 16px;
    border: 0;
    border-radius: var(--dsw-radius-lg);
    background: var(--bw-tint-primary);
  }

  :is([class$='_markdown'], [class*='_markdown ']):not(:is([class$='_compact'], [class*='_compact '])) blockquote:not(:last-child) {
    margin-bottom: 16px;
  }

  :is([class$='_markdown'], [class*='_markdown ']) :not(pre) > code {
    border: 0;
    border-radius: var(--dsw-radius-xs);
  }

  :is([class$='_markdown'], [class*='_markdown ']) th {
    border-bottom-color: var(--bw-line-strong);
    color: var(--bw-text-dark);
    font-weight: 600;
  }

  :is([class$='_markdown'], [class*='_markdown ']) td {
    font-variant-numeric: tabular-nums;
  }

  :is([class$='_markdown'], [class*='_markdown ']) table code {
    font-size: 12px;
  }

  /* 代码块、终端、工具输入输出：一块页面灰，圆角 12，不描边 */
  :is([class$='_block'], [class*='_block ']) :is([class$='_banner'], [class*='_banner ']),
  :is([class$='_card'], [class*='_card ']) > :is([class$='_header'], [class*='_header ']) {
    font-size: 12px;
  }

  :is([class$='_infostring'], [class*='_infostring ']) {
    color: var(--bw-text-light);
    font-size: 12px;
  }

  /* DSH 写死成 10–11px 的几处说明 */
  :is([class$='_language'], [class*='_language ']),
  :is([class$='_detailsLocation'], [class*='_detailsLocation ']),
  :is([class$='_rowModule'], [class*='_rowModule ']),
  :is([class$='_cardId'], [class*='_cardId ']),
  :is([class$='_labels'], [class*='_labels ']) > span {
    font-size: 12px;
  }

  :is([class$='_copyButton'], [class*='_copyButton ']) {
    color: var(--bw-text);
    font-size: 12px;
  }

  :is([class$='_copyButton'], [class*='_copyButton ']):hover {
    color: var(--bw-text-dark);
  }

  :is([class$='_ioCard'], [class*='_ioCard ']),
  :is([class$='_terminal'], [class*='_terminal ']),
  :is([class$='_terminalBody'], [class*='_terminalBody ']) {
    border: 0;
  }

  /* 增删：整行铺底，不在左边加色条 */
  :is([class$='_diffAdd'], [class*='_diffAdd ']),
  :is([class$='_diffDel'], [class*='_diffDel ']),
  :is([class$='_line'], [class*='_line ']):is(:is([class$='_add'], [class*='_add ']), :is([class$='_del'], [class*='_del '])),
  :is(:is([class$='_add'], [class*='_add ']), :is([class$='_del'], [class*='_del '])) :is([class$='_number'], [class*='_number ']):first-child {
    box-shadow: none;
  }

  /* 删掉的不用红。红只给出错和不能挽回 */
  :is(:is([class$='_removed'], [class*='_removed ']), :is([class$='_deleted'], [class*='_deleted ']), :is([class$='_diffRemoved'], [class*='_diffRemoved ']), :is([class$='_diffDel'], [class*='_diffDel ']), :is([class$='_del'], [class*='_del '])) {
    --dsw-alias-state-error-primary: var(--bw-text);
  }

  /* 改过的文件、交付的文件 */
  [data-changed-files],
  :is([class$='_file'], [class*='_file ']):has(:is([class$='_fileIcon'], [class*='_fileIcon '])) {
    border: 0;
  }

  :is([class$='_list'], [class*='_list ']):is([data-changed-files] *) {
    border-top-color: var(--bw-line);
    background: var(--dsw-alias-card-fill);
  }

  :is([class$='_tile'], [class*='_tile ']),
  :is([class$='_fileIcon'], [class*='_fileIcon ']):has(+ :is([class$='_fileBody'], [class*='_fileBody '])) {
    border: 0;
    border-radius: var(--dsw-radius-md);
  }

  [data-changed-files] :is(:is([class$='_title'], [class*='_title ']), :is([class$='_row'], [class*='_row '])),
  :is([class$='_fileBody'], [class*='_fileBody ']) :is([class$='_fileName'], [class*='_fileName ']) {
    font-size: 14px;
  }

  [data-changed-files] :is(:is([class$='_stat'], [class*='_stat ']), :is([class$='_path'], [class*='_path ']), :is([class$='_counts'], [class*='_counts '])),
  :is([class$='_fileBody'], [class*='_fileBody ']) :is([class$='_description'], [class*='_description ']) {
    font-size: 12px;
  }

  /* 轨迹：输入青、模型墨、工具灰。橘和红留给要处理的和出错的 */
  [data-timeline-span]:is([data-timeline-span='user'], [data-timeline-span='context']) {
    background: var(--bw-field-brand);
  }

  [data-timeline-span='message'] {
    --trajectory-assistant-decoding-color: var(--bw-text-dark);
    --trajectory-assistant-ttft-color: var(--bw-text-faint);
  }

  [data-timeline-span]:is([data-timeline-span='tool'], [data-timeline-span='subtool']):not([data-error='true']) {
    background: var(--bw-text-light);
  }

  :is([class$='_kindTag'], [class*='_kindTag ']) {
    padding: 0 4px;
    background: var(--bw-fill);
    color: var(--bw-text);
    font-size: 12px;
    letter-spacing: 0;
  }

  :is([class$='_table'], [class*='_table ']) tr[data-kind='user'] :is([class$='_kindTag'], [class*='_kindTag ']) {
    background: var(--bw-field-brand);
    color: var(--bw-ink);
  }

  :is([class$='_selectionRail'], [class*='_selectionRail ']) {
    display: none;
  }

  /* 到底部 */
  :is([class$='_toBottom'], [class*='_toBottom ']) {
    border-radius: var(--dsw-radius-md);
  }

  /* 正在工作：标志的四条弧带从下往上依次亮起。整屏只有这一处在动 */
  [data-chat-running] :is([class$='_runningIcon'], [class*='_runningIcon ']) {
    width: 32px;
    height: 10px;
    color: var(--bw-text-dark);
  }

  [data-chat-running] :is([class$='_runningWhaleStill'], [class*='_runningWhaleStill ']) {
    display: none;
  }

  [data-chat-running] :is([class$='_runningWhaleAnimated'], [class*='_runningWhaleAnimated ']) {
    display: block;
    background: none;
    mask: none;
    animation: none;
    transform: none;
  }

  [data-chat-running] :is([class$='_runningIcon'], [class*='_runningIcon '])::before,
  [data-chat-running] :is([class$='_runningIcon'], [class*='_runningIcon '])::after,
  [data-chat-running] :is([class$='_runningWhaleAnimated'], [class*='_runningWhaleAnimated '])::before,
  [data-chat-running] :is([class$='_runningWhaleAnimated'], [class*='_runningWhaleAnimated '])::after {
    content: '';
    position: absolute;
    inset: 0;
    background: currentColor;
    mask: var(--bw-band-1) center / 100% 100% no-repeat;
    animation: bw-band 1.2s var(--bw-ease-out) infinite both;
    animation-delay: 0.36s;
  }

  [data-chat-running] :is([class$='_runningIcon'], [class*='_runningIcon '])::after {
    mask-image: var(--bw-band-2);
    animation-delay: 0.24s;
  }

  [data-chat-running] :is([class$='_runningWhaleAnimated'], [class*='_runningWhaleAnimated '])::before {
    mask-image: var(--bw-band-3);
    animation-delay: 0.12s;
  }

  [data-chat-running] :is([class$='_runningWhaleAnimated'], [class*='_runningWhaleAnimated '])::after {
    mask-image: var(--bw-band-4);
    animation-delay: 0s;
  }

  [data-chat-running] :is(:is([class$='_decoration'], [class*='_decoration ']), :is([class$='_sweep'], [class*='_sweep '])) {
    display: none;
  }

  [data-chat-running] {
    font-size: 14px;
  }

  /* ── 输入台 ─────────────────────────────────────────────────────────── */

  [data-composer-card] {
    box-shadow: none;
  }

  [data-composer-card]:focus-within:has([data-composer-input]:focus) {
    box-shadow: 0 0 0 2px var(--bw-primary); /* ok: 焦点框 */
  }

  /* 加号、发送、停止：方块，圆角 8 */
  [data-composer-card] :is([class$='_add'], [class*='_add ']),
  [data-composer-card] :is([class$='_primary'], [class*='_primary ']) {
    border-radius: var(--dsw-radius-md);
  }

  [data-composer-card] :is([class$='_add'], [class*='_add ']) {
    background: transparent;
  }

  [data-composer-card] :is([class$='_add'], [class*='_add ']):hover:not(:disabled) {
    background: var(--bw-fill);
  }

  [data-composer-card] :is(:is([class$='_trigger'], [class*='_trigger ']), :is([class$='_select'], [class*='_select '])),
  :is([class$='_workspaceRow'], [class*='_workspaceRow ']) :is([class$='_workspace'], [class*='_workspace ']) {
    font-size: 14px;
  }

  [data-composer-stat] {
    font-size: 12px;
  }

  :is([class$='_dock'], [class*='_dock ']) :is([class$='_action'], [class*='_action ']),
  :is([class$='_iconBtn'], [class*='_iconBtn ']),
  :is([class$='_rail'], [class*='_rail ']) :is([class$='_arrow'], [class*='_arrow ']),
  :is([class$='_remove'], [class*='_remove ']),
  :is([class$='_inspect'], [class*='_inspect ']) {
    border-radius: var(--dsw-radius-sm);
  }

  :is([class$='_panel'], [class*='_panel ']) :is([class$='_bar'], [class*='_bar ']) {
    border-radius: 0;
  }

  /* 要你点头的一张：橘只在这一条标题和描边上 */
  :is([class$='_card'], [class*='_card ']):has(> :is([class$='_strip'], [class*='_strip '])) {
    box-shadow: none;
  }

  :is([class$='_card'], [class*='_card ']):has(> :is([class$='_strip'], [class*='_strip '])) > :is([class$='_strip'], [class*='_strip ']) {
    font-size: 14px;
    font-weight: 600;
  }

  /* ── 浮层 ───────────────────────────────────────────────────────────── */

  :is([class$='_bubble'], [class*='_bubble '])[role='tooltip'] {
    border-radius: var(--dsw-radius-xs);
    font-size: 12px;
  }

  :is([class$='_toast'], [class*='_toast ']) {
    padding: 8px 16px;
  }

  :is([class$='_toast'], [class*='_toast ']) :is([class$='_icon'], [class*='_icon ']) {
    color: inherit;
  }

  :is([class$='_toast'], [class*='_toast ']) :is([class$='_action'], [class*='_action ']) {
    margin-inline-start: 8px;
    padding: 4px 12px;
    border-radius: var(--dsw-radius-md);
    background: var(--bw-field-brand);
    color: var(--bw-ink);
    font-weight: 600;
  }

  :is([class$='_close'], [class*='_close ']) {
    border-radius: var(--dsw-radius-sm);
  }

  /* ── 芭梧自己的两处 ─────────────────────────────────────────────────── */

  .bw-icon,
  .bw-logo {
    display: block;
    flex: none;
  }

  .bw-icon {
    border-radius: var(--dsw-radius-xs);
    overflow: hidden;
  }

  .bw-logo {
    color: var(--bw-text-dark);
  }

  /* 空会话。大字是页面上最重的一样，下面直接接输入台 */
  .bw-hero {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 24px;
    color: var(--bw-text-dark);
    text-align: center;
  }

  .bw-hero-mark {
    display: block;
    width: 96px;
    height: auto;
  }

  .bw-hero-line {
    margin: 0;
    font-family: var(--bw-font-display);
    font-size: 32px;
    font-weight: 900;
    line-height: 1.25;
    letter-spacing: 0;
  }

  :is([class$='_headline'], [class*='_headline ']):has(.bw-hero) {
    column-gap: 0;
  }

  :is([class$='_headline'], [class*='_headline ']):has(.bw-hero) :is([class$='_titleGroup'], [class*='_titleGroup ']) {
    display: none;
  }
}

@keyframes bw-band {
  0%,
  100% {
    opacity: 0.22;
  }

  40% {
    opacity: 1;
  }
}

@media (max-width: 640px) {
  html:root body .bw-hero-line {
    font-size: 24px;
  }
}

@media (prefers-reduced-motion: reduce) {
  html:root body {
    [data-chat-running] :is([class$='_runningIcon'], [class*='_runningIcon '])::before,
    [data-chat-running] :is([class$='_runningIcon'], [class*='_runningIcon '])::after,
    [data-chat-running] :is([class$='_runningWhaleAnimated'], [class*='_runningWhaleAnimated '])::before,
    [data-chat-running] :is([class$='_runningWhaleAnimated'], [class*='_runningWhaleAnimated '])::after {
      animation: none;
      opacity: 0.6;
    }

    button:active {
      transform: none;
    }
  }
}
`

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
