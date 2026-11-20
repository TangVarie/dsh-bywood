# BYWOOD visual system

Re-skins the DeepSeek Harness Web GUI to the **BYWOOD design system v6.3**
(palette v5.1, values unchanged · machine gate v4.2) and replaces the product's
own mark, wordmark, title and icon with BYWOOD's. v6.3 splits carriers into two
tracks, document and screen; the DSH Web GUI is on the screen track, so shape,
overlays and motion follow that track's rules. Package version 1.1.0.

## What it changes

| Layer | Approach |
|---|---|
| Palette | 139 `--dsw-alias-*` tokens are stacked over light/dark through the theme service's `overrideTokens()`. Canvas `#F3F4F6`/`#0F1318`, surface `#FFFFFF`/`#1B222B`, primary deep teal `#1E5754`/`#6AC1BD`, the ochre accent, four text tiers, hairlines and semantic states all come from `palette.json`. No component carries a second dark palette. |
| Shape | v6.3 splits carriers into two tracks. The document track (docx, deck, PDF, social images) is square throughout. The screen track (website, admin, app, mini-program) uses rounded corners: containers 12px, controls 8px, minus 4px per nested level (an image inside a container = 8; parts, tags, badges and marks inside a control = 4). Full-bleed bars — top bar, tab bar, footer, tables and row tables, progress bars — stay square. The DSH Web GUI is on the screen track, so the plugin collapses DSH's six-step radius variables (`--dsw-radius-*`) into three — container 12 / control 8 / inner part 4 — and turns off its squircle (`corner-shape: superellipse`) so 12px is a true arc. DSH's own radius scale is no longer kept. |
| Overlays | Menus, dropdowns, popovers, dialogs and notifications are an opaque surface + 1px hairline + a 2px deep-teal top rule, radius 12, no shadow, no blur. Toasts and tooltips are the exception, on a deep-teal field: toast text is white at 14/20 and the action is a button on that field; tooltip text is white at 12px, radius 4. In dark mode the 2px top rule and the toast fill move to the light-teal / deep-teal step. Shadows survive only on bottom drawers. |
| Type | Display: BW Display (a Source Han Sans Black subset, shipped as an embedded woff2). Numerals: Archivo 800/600 (embedded, `font-stretch` 108%). UI text stays PingFang SC → Hiragino Sans GB → Microsoft YaHei; code and terminal keep a monospace stack. |
| Typography | Transcript body is editorial: heading tiers, 1.7 leading paragraphs, hanging lists, quote blocks with a primary rule, tables with horizontal hairlines only (no vertical lines, no fills), code blocks and diffs, thin scrollbars. |
| Components | Settings dialog, tool-call cards, reasoning blocks and step groups, turn process and change cards, code-block banners, menus and dropdowns, right dock, and the running indicator are all brought onto the same tokens and rules; the pixel-whale animation is removed. |
| States and motion | Four states — rest, hover, press, focus. Hover 150ms, press 100ms (buttons scale to 0.97; large blocks only change fill), focus ring 2px with a 3px offset, its colour taken from the surface underneath (deep teal on light). Curves split by role: enter, exit, reflow, small confirmation, shared element, release-settle. The system's reduce-motion setting is respected. |
| Copy | The composer placeholder becomes 「说说这一轮要推进什么, / 调用指令, @ 文件或对话」; functional labels stay as shipped. |
| Brand | The sidebar and blank-session hero show the BYWOOD square mark; the brand name reads 芭梧 BYWOOD; the document title, favicon and apple-touch-icon follow. The tray icon, the taskbar hover-preview icon and the tray label/menu live in the Electron main process, out of a web plugin's reach — `shell/` in this repository carries an optional one-shot desktop patch for them. |

## What stays the same

The 139 `--dsw-alias-*` token mappings, palette values, mark and wordmark,
hairlines, the no-shadow/no-blur rule, brand slots, title and favicon are
unchanged; no component carries a second dark palette.

## Installation and updates

The plugin ships through its own DeepSeek Harness plugin index:

```
https://raw.githubusercontent.com/TangVarie/dsh-bywood/main/index.json
```

Add that address once under Plugins → Discover → Add index source, then install the theme. Later versions show up on the same page as an update; the plugin itself never checks for updates or downloads code.

The page root carries `data-bywood-version` with the version that is actually loaded, so a stale page after an update is easy to spot.

## Usage

1. It applies as soon as the plugin is installed — the client bundle is loaded lazily by the page.
2. Light / dark / follow-system still work from Settings → Appearance; both palettes are mapped, so switching only flips tokens.
3. Uninstalling the plugin cleans up every token, stylesheet, brand slot and favicon it installed. The shell re-projects its own title.

## Known limits

- BYWOOD has no chat/composer component (that is its B-tier experiment area). This plugin derives them from the same tokens: the user message is a soft rounded bubble on `--dsw-specific-bubble` (BYWOOD `tint-primary`), the composer a surface with a hairline — no new colours.
- BYWOOD has no syntax-highlighting palette; the syntax theme still owns code colour, and this plugin only sets the surfaces beneath it.
- The brand teal `#7ED1CD` is used as a field only (`--color-field-brand`), never as text, border or icon foreground, per the design system.
- BW Display ships a subset; CJK characters outside it fall back to the system sans the way the design system allows, and look a little lighter.
- The mask that appears when a panel is dragged into place carries its own ~150ms blur and the shell exposes no hook to override it — the one exception the plugin keeps.
- The desktop shell (tray icon and label, taskbar hover-preview icon, quit-dialog title) is out of scope: it lives in the Electron main process, unreachable from both the client half and the Host half. `shell/` in this repository holds an optional per-machine patch (it rewrites `lib/main.js` plus two resource icons, keeping the archive's byte count and offsets so it can be applied in place, and it rolls back with one command). **Re-run it after every DeepSeek Harness upgrade.** The plugin itself never modifies `app.asar`.
- The plugin never checks its own version; the DSH plugin index decides updates. The page root's `data-bywood-version` carries the loaded version.

## Sample

`docs/preview.html` is generated from the built `client.js` by
`node scripts/build-preview.mjs`: it lifts the same skin stylesheet, the same
tokens and the two embedded faces into a standalone page, so the radii,
overlays and type in the sample are the ones the plugin actually ships rather
than a redrawn set. `node scripts/shoot-preview.mjs` renders it to
`docs/preview-light.png` and `docs/preview-dark.png` through headless Edge (it
needs permission to spawn a browser). Re-run both after touching `src/`; the
sample never updates itself.
