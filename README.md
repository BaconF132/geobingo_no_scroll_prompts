# GeoBingo Full Word List

Firefox extension that removes the vertical scroll cap on the in-game bingo word list at [geobingo.io](https://geobingo.io).

During gameplay, GeoBingo limits the sidebar word list to `max-h-96` (~384px) with `overflow-auto`. When enabled, this extension shows the full list without inner scrolling.

## Install (temporary)

1. Open Firefox and go to `about:debugging`.
2. Click **This Firefox**.
3. Click **Load Temporary Add-on**.
4. Select `extension/manifest.json` from this project.

The add-on stays installed until Firefox is closed.

## Usage

1. Open geobingo.io and start or join a game.
2. Click the extension icon in the toolbar.
3. Enable **Show full word list (no scroll)**.

The setting syncs across Firefox profiles that use Firefox Sync. Changes apply immediately on the active tab.

## Self-hosted dev

The extension also matches `http://localhost:3000/*` for local GeoBingo development.

## Tradeoffs

- A long word list may overlap the map; that is intentional.
- If GeoBingo changes its DOM structure, the selector may need updating.
- Only affects the normal in-game sidebar list, not lobby or GAH mode.

## Development

Optional: use [web-ext](https://extensionworkshop.com/documentation/develop/getting-started-with-web-ext/) for live reload:

```bash
npx web-ext run --source-dir extension
```

## Files

- `manifest.json` — extension manifest (MV3)
- `content/content.js` — applies styles and watches for Svelte re-renders
- `content/content.css` — overrides scroll constraints
- `popup/` — toolbar toggle UI
