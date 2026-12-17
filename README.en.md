# dsh-anycolor — Agent client gradient colors

English | [中文](README.md)

A visual gradient color panel for the DeepSeek Harness Agent client. Use any solid color or a linear gradient with 2–4 stops, set independently for the main background and sidebar, with a live preview and seven built-in presets.

## Highlights

- **Multi-stop gradients**: 2–4 color stops and a 0–360° direction for both the main background and sidebar.
- **Seven gradient presets**: Aurora, Sunset, Ocean, Forest, Sakura, Neon night, and Graphite.
- **Independent light / dark palettes**: each palette follows the matching client theme.
- **Complete color control**: main background, sidebar, panels and cards, primary/secondary text, and accent.
- **Live preview**: the left side of the panel updates as you edit.
- **Readable text matching**: one click picks primary and secondary text colors with strong contrast against the background.
- **Saved locally**: changes apply instantly and stay in place after closing the panel.

## Usage

1. Click **Client colors** at the bottom of the left sidebar.
2. Choose **Light mode** or **Dark mode**, then pick a preset or adjust colors yourself. A preset applies only to the mode you are editing.
3. Pick any color with the picker, or type `#RRGGBB` / `#RGB`.
4. Click **Done** to close the panel. To return to the default DSH look, choose **Reset appearance** and confirm, or turn off the **Enabled** switch.

## What you can customize

- **Main background**: solid color or a 2–4 stop linear gradient with an adjustable direction.
- **Sidebar**: solid color or a 2–4 stop linear gradient with an adjustable direction.
- **Panels and cards**: surface color for inputs, cards, and floating panels.
- **Text**: primary and secondary text colors, with automatic background-based matching.
- **Accent**: used for focus, links, selections, and highlights.

## How it works

The plugin applies colors by overriding client theme tokens and does not modify the DSH installation. Palettes are saved in the current browser's `localStorage` and are removed when the plugin is disabled or uninstalled.

## Compatibility

- Target DSH version: `^0.3.0-rc.2`.
- Requires the client theme, layout, and sidebar plugins that provide the `sidebar.footer.action` and `shell.overlay` slots.
