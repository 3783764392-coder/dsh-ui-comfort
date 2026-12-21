# Changelog

## 1.0.0 — 2026-12-21

Initial public release.

- Adds a native **Interface text size** control under Settings → General (100%–140%, 5% steps, default 115%).
- Scales the surrounding DSH interface while keeping the main conversation at its original size and geometry.
- Adds an independent **Market introduction size** control (100%–150%, 5% steps, default 115%) for plugin descriptions in the dsh-market plugin cards and full-introduction dialog.
- Accounts for sidebar push width, right-sidebar fullscreen width, Windows title-bar clearance, the right-sidebar drag handle, and dialog viewport bounds.
- Persists both settings through the DSH profile configuration and removes its styles when disposed.
- Declares the DSH plugin bundle and client entries with no build step or install script.
