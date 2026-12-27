# Shared web UI implementation map

The governing contract is the 5-surface unified design system in repository root `DESIGN.md` (**Seoul Metro Dynasties / 서울 지하철 왕조**). The parent package exposes its named shell, discovery and service primitives, `suiTokens.bp`, `tokens.css`, and the surgical `.smd-l-bracket` frame utility. No package component parses or renders article content.

## Converged Dual-Polarity Tokens

Import `@seoul-dengoku/shared-web-ui/tokens.css` once per consumer and `styles.css` for component rules. Tokens apply under a `data-sui-theme="light|dark"` root with `data-sui-site="hub|wiki|gdd"`.

- **Dark (canonical UE 5.8.4 `SmdSlice1Theme` baseline)**: canvas `#0D1116`, sunken `#141A21`, surface `#1A222C`, raised `#222D3A`, ink `#EEF3F8`, ink-secondary `#D0DDE8`, ink-muted `#BCCAD8`, line `#394B5E`, focus/accent `#A9D1E3` (button ink `#0D1116`).
- **Light (winter-stone counterpart)**: canvas `#F4F6F8`, surface `#FFFFFF`, sunken `#E9EEF3`, raised `#F8FAFC`, ink `#141A21`, ink-secondary `#334150`, ink-muted `#4A5A6B`, line `#CFD8E2`, focus/accent `#2E5B7A` (button ink `#FFFFFF`, WCAG AA >= 6.5:1 on white/canvas).
- **v4 3-faction & neutral semantics**: `--sui-faction-gov` `#4F7294` (map `#426F99`), `--sui-faction-free` `#5F7F55` (map `#567B46`), `--sui-faction-arc` `#A9504F` (map `#B54B4B`), `--sui-faction-neutral` `#8C979C` (map `#8A969B`).
- Retired CK3 gold (`#C9A227`), warm cream (`#f7f7f4`), and red (`#b63c32`) accent drift are removed from all slots (`hub`, `wiki`, `gdd`).

## Layout, Structural Signature & Accessibility

`SiteShell` puts theme/site attributes on its own root and accepts an optional navigation slot: when omitted the hub receives the 880px index shell; with navigation, documents receive the 220px sidebar and 1200px main. Routes and labels are consumer inputs. `CategoryTree` uses buttons and `aria-expanded`; the caller can pass `resolveHref` for existing route rules. The page owns vertical scrolling, except the desktop navigation may scroll. Only `TableViewport` owns horizontal scrolling. At 1024px the sticky contents region becomes static, at 768px navigation becomes a labeled disclosure, and at 640px service images stack above text. Long Korean titles wrap; 375px pages do not set a minimum width.

The package uses border-only depth (zero drop shadows), 4px spacing increments, `0`/`2px` radii, `.smd-l-bracket` 10px structural corner brackets matching UE `SSmdLBracketPanel` (applied sparingly on focal panels), tabular numerals (`font-variant-numeric: tabular-nums`), `2px solid` `:focus-visible` outlines, and `150ms cubic-bezier(0.22, 1, 0.36, 1)` transitions disabled by `prefers-reduced-motion`. The content renderer remains a separate dependency of consuming sites. There is no accepted package-level visual debt; adoption and screenshot parity belong to each consumer's integration lane.
