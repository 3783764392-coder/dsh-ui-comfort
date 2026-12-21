# dsh-ui-comfort

[中文](README.md) · [Changelog](CHANGELOG.md) · [MIT License](LICENSE)

Make the DeepSeek Harness (DSH) interface easier to read **without enlarging the conversation**.

Two independent controls are added under **Settings → General**, below DSH's built-in font-size row:

1. **Interface text size** enlarges the sidebar, plugin-market chrome, settings, menus, dialogs and right sidebar by a common scale (default **115%**, range **100%–140%**). The main conversation view receives the exact inverse scale, so its title, messages, tool steps and composer retain their original text size and geometry.
2. **Market introduction size** enlarges only plugin descriptions in the marketplace cards and the full-introduction dialog (default **115%**, range **100%–150%**). It multiplies with the interface scale and does not affect the sidebar, buttons or conversation.

![Settings → General: the two font-size controls](docs/screenshots/settings.png)

![Enlarged plugin descriptions in the marketplace](docs/screenshots/market.png)

## Install

Requires **DeepSeek Harness 0.3.0-rc.4** (same 0.3 line; `engines.dsh: ^0.3.0-rc.4`). There is no build step, native module or install script.

```sh
dsh plugin --profile desktop add github:3783764392-coder/dsh-ui-comfort
```

You can also download this repository and choose its directory through DSH's **Plugins → Add plugin**, or pass the local path to the same `dsh plugin add` command. If the new rows are not visible immediately after a first install, reload/restart DSH once.

The marketplace catalog entry (active after it is merged) is `data/plugins/3783764392-coder__dsh-ui-comfort.yml`.

## Use

Open **Settings → General**. Below DSH's own font-size row there are two new rows:

- **Interface text size** — use `−` / `+` in 5% steps. At 100% the surrounding interface is not enlarged.
- **Market introduction size** — use `−` / `+` in 5% steps. At 100% descriptions keep their original size relative to the interface scale.

Changes apply immediately and are saved by DSH in the current profile (`ui-comfort.scale` and `ui-comfort.marketIntroScale`) across reloads and restarts.

### Resulting sizes

| Element | Original font / line height | Default 115% × 115% |
|---|---:|---:|
| Marketplace card, recent-row and installed-list introductions | 12px / 18px | about 15.9px / 23.8px |
| Full plugin-introduction dialog | 13px / 20px | about 17.2px / 26.5px |
| Other surrounding interface labels (interface scale only) | their own styles | multiplied by 1.15 |

With interface size fixed at 115%: market introduction size 100% gives 13.8px / 15.0px (card / dialog), 120% gives 16.6px / 17.9px, and 125% gives 17.3px / 18.7px.

## How it works

DSH's built-in font-size control applies only to conversation content (text, code, terminal). Most surrounding labels, cards and dialogs use fixed pixel sizes. This plugin applies Chromium CSS `zoom` to the surrounding page so text, line heights, buttons and cards scale together, then applies `1 / interface scale` to the main conversation view. That leaves the reading area at its original size while allowing it to move normally when the sidebar gets wider.

## Compatibility and limits

- Built and tested against **DSH 0.3.0-rc.4**. A future major DSH release that changes its layout hooks may require an update.
- The targeted introduction sizes rely on **dsh-market 1.88.7** CSS class names. A dsh-market update that renames those classes may need a selector refresh; other functions are unaffected.
- "Conversation stays unchanged" covers the entire main session view: header, conversation/trajectory tabs, tool steps, composer and its inline menus. Sidebars, settings, plugin pages, menus, dialogs, the right sidebar and their floating controls scale with the interface.
- Normal right-sidebar push mode, fullscreen right sidebar, the sidebar drag handle and dialog bounds are accounted for. Dialog content scrolls internally in short windows.
- The plugin makes no network requests, reads no files and sends no telemetry. It does not modify models, session history or the built-in chat font sizes.
- The browser half obtains `react` from DSH's module loader (no bundled React). The Host schema uses `@deepseek-ai/schemastery` 3.20.1 and installs it as a small runtime dependency.

## Remove

Disable or remove the plugin in DSH's plugin manager, or run the corresponding plugin remove command for your profile. The injected stylesheet and settings rows are removed when the plugin is disposed. Any stale floating control left by an earlier font plugin disappears after a full page reload.

## Development

The source is intentionally small: `index.js` (Host config schema), `client.js` (stylesheet, settings rows and state) and `cordis.patch.yml`. There is no build output to keep in sync.

```sh
npm run check
```

`screenshots.json` declares real screenshots for the marketplace detail view. They were captured from an isolated test profile and contain no personal session data. Please use GitHub Issues for bugs and ideas.

## License

[MIT](LICENSE) © 2026 3783764392-coder
