# BYWOOD visual system

Puts the BYWOOD online design system (v7.1) on DeepSeek Harness. Needs DSH 0.4; machines still on 0.2 are offered 2.0.4 automatically.

![Light](./preview-light.png)

![Dark](./preview-dark.png)

## Each colour has one job

| You see | It means |
|---|---|
| Ink on teal | What you selected, what you said |
| White on ink (ink on teal in dark mode) | The main button, and the current tab |
| Orange | Waiting for you: an approval or an answer |
| Red | An error, or something that cannot be undone |

Everything else is black, white and grey. Added and removed line counts are not red and green either.

## What else changes

- The BYWOOD logo sits at the top left; the page title and icon change with it.
- A new conversation opens on BYWOOD's own line.
- While a turn runs, the mountain in front of the status lights up one layer at a time.
- No shadows, gradients or frosted glass: surfaces and thin lines do the layering.
- Figures are set in Archivo, embedded in the package and never fetched. Chinese text uses the system font.

Light, dark, follow-system and the text size are still set in Settings. Uninstalling the plugin puts the interface back.

## Updates

New versions show an "Update" button under Plugins → Discover.

If it says a new version exists but there is no button, that copy came from npm (2.0.4). Uninstall it and install it again from Discover; the button appears from then on.

If the old look stays after an update, refresh the page; `data-bywood-version` on the page root shows the version in use.

## Out of reach

The tray name, the taskbar thumbnail icon and the quit dialog belong to the desktop program. On Windows, the patch in the repository's `shell/` folder covers them; run it again after each DSH upgrade.
