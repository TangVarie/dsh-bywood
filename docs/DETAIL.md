# BYWOOD visual system

Re-skins the whole DeepSeek Harness interface in the **Gemini / Antigravity design language**, keeping BYWOOD's own mark and key colours (teal / ochre). Package version 2.0.3.

## What it does

| Layer | Approach |
|---|---|
| Colour | `overrideTokens()` stacks 162 `--dsw-alias-*` tokens over light / dark. Window shell and sidebar `#F7F8FA` / `#111315`, inset canvas pure white `#FFFFFF` / `#181A1D`, dim surface `#F2F4F7` / `#22262C`, hairlines 8% / 10%. Only BYWOOD key colours remain: teal `#1E5754` / `#6AC1BD` (structure and primary actions), logo teal `#7ED1CD` (send-button field, ink on top), ochre `#B8502F` / `#D97E55` (links and signals). |
| Type | Google Sans Flex and Google Sans Code (SIL OFL 1.1) ship inside the bundle as data URLs, never from the network; CJK falls back to the system face (PingFang on macOS, YaHei on Windows). Body text starts at 15px — a larger value from Settings still wins; headings are 24 / 20 / 17 / 15px and get lighter the larger they are; CJK line heights are raised separately. |
| Editorial | Answers carry no bubble: hollow-ring bullets, ordered lists whose numbers have no dot, tables with row hairlines that break between columns, 8px inline code, dotted-rule quotes, and code blocks that stay dark in both schemes (syntax colours mapped onto the code palette). |
| Shell and canvas | The sidebar shares the window ground and draws no divider; the conversation canvas is inset 8px on all sides, pure white, 16px radius, 1px hairline; the text column is narrowed to about half the column width. |
| Composer | Pure white surface, neutral hairline, very faint neutral shadow, 32px radius; the send button is the only colour block (logo teal, ink glyph). |
| User messages | White bubble, 1px hairline, layered shadow — it floats on the white canvas by shadow alone. |
| Sidebar and header | Nav rows 30px, session rows 28px, everything inactive in the secondary tier and back to the body colour only when active; "New conversation" is a quiet grey pill; the conversation header is compressed to 64px and unselected tabs use weight 400. |
| Consistency fixes | Text colour on dark code surfaces, Settings card strokes, the legacy shadow scale (now zero-offset), the switch's off track, JSON-tree colours, the terminal status bar background, and one focus treatment for inputs. |
| Motion | Menus enter in 200ms with a scale-and-fade; the cover staggers three parts (and replays when the cover is re-entered); buttons and sidebar rows press in slightly; the "back to bottom" control rises in; tool-card status changes transition. Everything animates only opacity / scale / translate and stops under the system "reduce motion" setting. |
| Brand | Sidebar brand slot, blank-session cover, browser title and favicon become BYWOOD; the cover's headline is BYWOOD's own line. |

## Compatibility

- The desktop app runs the same Electron 44 / Chromium 144 build on macOS (Apple silicon and Intel) and Windows, so `light-dark()`, `:has()`, `corner-shape` and `text-wrap` are all natively supported; a fallback is included for browsers without `light-dark()`.
- The macOS sidebar vibrancy is made opaque through tokens, so both platforms look the same.
- Hairlines read DSH's `--dsh-hairline-width`, which snaps to the device pixel ratio (one physical pixel on Retina).

## Install and update

The plugin is published through its own DeepSeek Harness plugin index:

```
https://raw.githubusercontent.com/TangVarie/dsh-bywood/main/index.json
```

Add it once under "Plugins → Discover → Add index source", then install the theme. Later versions show up as "Update" on the same page; the plugin itself neither checks versions nor downloads code.

The page root carries `data-bywood-version` with the loaded version — check it first when styles look stale after an update.

## Using it

1. It takes effect immediately after install (the client bundle is lazily loaded by the page).
2. Light / dark / follow-system still work through Settings → Appearance; both palettes are mapped, so switching only flips tokens.
3. Uninstalling the plugin removes every token, stylesheet, brand slot and favicon through its effects; the shell rewrites the title.

## Known boundaries

- The right-hand panel is not a floating card: DSH's panel is a full-height column whose slide-in positioning cannot be touched, so its depth differs from the centre canvas.
- The conversation header has two rows (title row + tab row). That is DSH's component structure and cannot be removed from CSS; only its height is compressed to 64px.
- Per-row entrance animation for answers and cards is not implemented: DSH's conversation list is virtualised and recycles row nodes, so an entrance animation could replay while scrolling.
- Two 12px labels (the changed-files counters and small tags in Settings) sit off the type scale on purpose: DSH's own small text is 10–12px and 13px would overflow.
- The desktop shell (tray icon and labels, taskbar thumbnail icon, quit-confirmation title) is not part of the plugin: it lives in the Electron main process, out of reach of both halves. The repository's `shell/` folder holds an optional, per-machine patch (it rewrites only `lib/main.js` and two resource icons in place, keeping archive byte counts and offsets, and rolls back with one command). **It supports Windows only and must be re-run after a DSH upgrade.** The plugin itself never modifies `app.asar`.
- The plugin does not check versions; updates are decided by the DSH plugin index, and `data-bywood-version` on the page root shows the loaded version.

## Sample page

`docs/preview.html` is generated by `node scripts/build-preview.mjs` from the built `client.js`: it carries the same skin stylesheet, tokens and embedded fonts into a static page, so the depth, type and radii in the sample are the ones that run — not a separate drawing. `node scripts/shoot-preview.mjs` renders the light and dark screenshots with headless Edge (`docs/preview-light.png`, `preview-dark.png`; it needs permission to spawn a browser process). Re-run both after editing `src/` or `styles/`, because the sample does not update itself. The sample is a static page, not the running interface.
