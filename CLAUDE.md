# HM Block Gradient Border

WordPress block editor extension that adds a gradient border style control to core blocks.

## Commands

```bash
npm run build              # production build → build/
npm run start              # watch mode
npm run lint:js            # lint JavaScript
npm run lint:css           # lint CSS
npm run lint:js:fix        # auto-fix JS lint errors
npm run lint:css:fix       # auto-fix CSS lint errors
npm run playground:start   # start WordPress Playground at http://127.0.0.1:9400
npm run test:e2e           # run Playwright tests
npm run plugin-zip         # create release ZIP
```

## Key files

- `hm-block-gradient-border.php` — plugin bootstrap; enqueues assets and registers render filter
- `inc/render.php` — `render_block` filter that stamps CSS vars onto the element inline style
- `src/index.js` — editor extension (attribute registration + GradientPicker panel)
- `src/view.scss` — frontend CSS for `.is-style-gradient-border::after`
- `webpack.config.js` — extends `@wordpress/scripts` with two entry points: `index` (editor) and `view` (frontend CSS)

## Architecture notes

- This plugin is a **block extension** (no new block registered). It uses `blocks.registerBlockType` and `editor.BlockEdit` WordPress JS filters.
- The `borderGradient` attribute key is kept stable to preserve backwards compatibility with existing content.
- The PHP render filter is attribute-driven and applies to any block that has `borderGradient` set — no hardcoded block list in PHP.
- The supported block list (JS side) is filterable via `hm-block-gradient-border.supportedBlocks`.
- The `__VERSION__` placeholder is replaced at release time by the `release.yml` workflow.
