# design-sync notes — 东鹏 OMS 设计系统

Repo-specific gotchas for future re-syncs. One bullet per quirk.

## Source shape & entry
- This repo is a **documentation/showcase SPA**, not a published component library. `dist/` is the built website (`index.html` + one bundled `assets/*.js`), NOT an importable component entry. The real DS lives in `src/components/ui/` (12 exports).
- Runs in **synth-entry mode** (no dist library): the converter synthesizes an entry from `src/components/ui/*.tsx` and `componentSrcMap` enumerates **all 12** components explicitly. Note: in synth mode, ANY `componentSrcMap` entry suppresses auto-derivation, so the map must list every component (not just the multi-export files).
- **Self-symlink** `node_modules/oms-design-system -> ..` makes the converter's `PKG_DIR = node_modules/<pkg>` resolve to the repo root (npm won't self-install a package into its own repo). Recreate on a fresh clone: `ln -sfn .. node_modules/oms-design-system`. It is gitignored.
- **`.d.ts` are generated**, not shipped. `buildCmd` = `tsc -p tsconfig.dts.json` emits real declaration files to `dist-types/` (gitignored). Without them, synth-mode prop extraction degrades every `<Name>Props` to `{ [key: string]: unknown }`. `tsconfig.dts.json` is committed (a sync input). ts-morph globs the package tree and picks up `dist-types/**/*.d.ts`.

## Styling
- DS styling = `src/styles/components.css` (component classes, → `cssEntry`/`_ds_bundle.css`) + `src/styles/tokens.css` (OKLCH `var(--*)` system). `showcase.css` is doc-site chrome and is deliberately excluded.
- Tokens are a **repo-local file**, not a package. They are pulled in by treating the self-package as the tokens package: `tokensPkg: "oms-design-system"` + `tokensGlob: "src/styles/tokens.css"` (works via the self-symlink).

## Fonts
- `[FONT_MISSING]` for "Hiragino Sans GB", "Microsoft YaHei", "JetBrains Mono" is **expected and intentional**: these are tail entries in the `--font-sans`/`--font-mono` **system-font fallback stacks** (which lead with `-apple-system` / `ui-monospace`). The DS ships **no brand webfont by design** — text renders in the OS system font. Suppressed via `cfg.runtimeFontPrefixes`. Do NOT add @font-face / substitutes.

## Known render warns
- (none recorded yet)

## Re-sync risks
- `dist-types/` and the self-symlink are gitignored / not committed — a fresh clone must re-run `buildCmd` and recreate the symlink (both covered by the "Re-syncs are one command" flow if `buildCmd` runs and the symlink line is re-applied).
- Dark mode: tokens.css declares `color-scheme: light` and a `.dark` variant exists. Previews render the default light theme.
