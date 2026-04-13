# Expo Agent DevTools extension

Manifest V3 Chrome extension built with [Bun](https://bun.sh/) and TypeScript. It targets Expo Agent on staging and production:

- `https://agent--staging.expo.app/`
- `https://agent.expo.dev/`

## Behavior

- **Custom DevTools panel**: When you open DevTools on a tab whose URL matches one of the hosts above, the extension registers an **Expo Agent** panel and switches to it using [`ExtensionPanel.show()`](https://developer.chrome.com/docs/extensions/reference/api/devtools/panels#type-ExtensionPanel) (Chrome **140+**). This follows the DevTools extension pattern from [Extend DevTools](https://developer.chrome.com/docs/extensions/how-to/devtools/extend-devtools).
- **Cannot open DevTools for you**: Chrome does not expose a supported API for an extension to open the main DevTools window. You still use **F12**, **Ctrl+Shift+I** (Windows/Linux), or **⌥⌘I** (macOS). The panel appears once DevTools is open.
- **Navigate to the site home**: While DevTools is open, if the inspected tab navigates to a deeper path on the same host (for example `/foo`), the extension updates the tab to the origin home URL for that host.
- **Toolbar popup**: Use the extension icon to open staging or production in a new tab.

The [Hello World tutorial](https://developer.chrome.com/docs/extensions/get-started/tutorial/hello-world) covers loading an unpacked extension and manifest basics; this project adds `devtools_page` and `chrome-types` as recommended there.

## Develop

```bash
bun install
bun run build    # output in dist/
bun run watch    # rebuild on change
bun run check    # TypeScript
```

Load **`dist/`** at `chrome://extensions` → Developer mode → **Load unpacked**.

## Icons

The panel and toolbar use the same PNG as Google’s Hello World sample (`src/assets/panel-icon.png`). Replace it with your own artwork if you prefer.
