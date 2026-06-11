# Space — Design System

A simple, clean, elegant design system for **Space**: a product for tracking space-sector
finance — the SpaceX IPO, public space stocks, launch-economy indices. Built to display
**numbers and charts** with calm precision. The feel is *space, but quiet*: deep ink
surfaces, one blue accent, Swiss typography, no noise.

**Sources:** No codebase, Figma, or brand assets were provided. This system was designed
from scratch against the brief: *"simple, clean, elegant… feel of space but very minimal,
not too loud or gaudy, used to display numbers and charts."* Direction confirmed with the
user: dark theme · all-sans Swiss type · blue accent (with alternates) · tabular lining
numerals · restrained micro-motion.

---

## CONTENT FUNDAMENTALS

**Tone** — institutional calm. Confident, factual, unexcited. Copy reads like a good
financial terminal, not a trading-gamification app. Numbers carry the emotion; words stay
flat.

- **Casing:** sentence case everywhere — titles, buttons, labels ("Add to watchlist",
  "IPO tracker"). UPPERCASE is reserved for micro eyebrow labels and table headers
  ("PORTFOLIO VALUE"), always letterspaced (`--ls-label`).
- **Person:** address the user as *you* only when necessary; prefer no pronoun at all
  ("Price alerts", not "Your price alerts" — except possessives that disambiguate,
  e.g. "Portfolio value").
- **Emoji:** never.
- **Numbers:** the product's voice. Always tabular lining figures, thousands separators,
  true minus sign (−, U+2212) for negatives, explicit + for gains. Currency symbol tight
  to the figure ("$128,540.22"). Abbreviate large values ("$24.6B", "18.4M").
- **Brevity:** labels ≤ 3 words. News headlines are plain declarative sentences with no
  hype ("Rocket Lab wins $515M constellation contract").
- **Examples of voice:** "Market open" · "9 days to listing" · "Largest IPO on record" ·
  "S-1 / F-1 active".

## VISUAL FOUNDATIONS

- **Color:** a single cool ink ramp (`--space-ink-900 → 600`, #05070D deepest) builds all
  surfaces; depth comes from *lighter surface = closer*, not shadows. Text is a cool
  white scale (`--space-fg-0 → 4`). One accent: **Orbit Blue #5B8DEF** — used only for
  actions, focus, selection, and neutral data lines. Finance semantics are fixed:
  green `--space-up` #34D39A for gains, red `--space-down` #F06A73 for losses, gold
  `--space-warn` for pending states; each has a 13% `-soft` tint for fills. Six-color
  categorical viz ramp (`--space-viz-1…6`). Accent alternates ship as opt-in scopes:
  `data-accent="ion" | "solar" | "nebula"` (teal / gold / violet).
- **Type:** two families, both self-hosted variable woff2. **Space Grotesk** for the
  wordmark, display numbers, and screen titles; **Archivo** for everything else. Scale
  runs 56→11px (see `tokens/typography.css`). Display sizes are tracked tight
  (−0.02em); eyebrows tracked wide (+0.08em), uppercase. **All aligned figures are
  tabular + lining** (`.tnum` / `--num-tabular`); numeric table columns right-aligned.
- **Spacing:** strict 4px grid (`--sp-1…12`). Dense but breathing: 24px page padding,
  16px between cards, 20px card padding.
- **Backgrounds:** flat ink, no gradients. The one permitted decoration is
  `assets/starfield.png` — a sparse generated starfield placed top-right of the main
  canvas at full subtlety. No photography, no illustration, no patterns.
- **Cards:** `--surface-card` fill, 1px hairline border (`--border-default`), 8px radius,
  optional 1px inner top highlight (`--inset-hairline`). **Hairlines do the work** —
  shadows only on overlays (dropdown `--shadow-sm`, popover `--shadow-md`, modal
  `--shadow-lg`).
- **Radii:** tight Swiss — 3px badges, 5px controls, 8px cards, 12px modals, pill for
  capsule elements only.
- **Glow:** `--glow-accent` (and `--glow-up/down`) is the only "space" flourish — a faint
  halo for focused inputs and live data moments. Use sparingly.
- **Borders:** 1px everywhere; 1.5px only for emphasis. No left-border accent cards.
- **Hover:** surfaces lighten one ink step (`--surface-raised`); text brightens one fg
  step; transitions 120ms `--ease-out`.
- **Press:** buttons scale to 0.985; segmented/active states use `--surface-active`.
- **Focus:** 2px accent outline, 2px offset; inputs get a 3px `--space-accent-soft` ring.
- **Motion:** restrained micro-motion only. 120/200/320ms with `--ease-out`. Charts may
  draw in once over 900ms (`--dur-chart`); number tickers may count up gently. Always
  gate entrance animation on `prefers-reduced-motion`. No bounces, no loops, no parallax.
- **Transparency/blur:** essentially none — soft tints (`*-soft` tokens at 13–14% alpha)
  are the only alpha usage. No glassmorphism.
- **Imagery:** none in-product. The aesthetic is typographic and data-driven.
- **Charts:** line/area with soft gradient fill fading to transparent, hairline gridlines,
  right-edge axis labels, dashed baseline for reference values. Chart line color = trend
  (up green / down red) or accent blue in neutral context.

## ICONOGRAPHY

- **System:** [Lucide](https://lucide.dev) at **1.5px stroke**, 16px default — its
  geometric, even-stroke style matches the Swiss tone. Loaded from CDN
  (`lucide@0.469.0` UMD); the `Icon` adapter in `ui_kits/terminal/icons.jsx` renders
  icons inline so they inherit `currentColor`. *Substitution note: no brand icon set was
  provided; Lucide is the chosen system, flagged for review.*
- **No icon font, no PNG icons, no emoji.** Unicode is used only for data glyphs:
  ▲ ▼ (deltas), − (true minus), · (metadata separator), → (directional links).
- **Logo:** orbit mark (`assets/logo-mark.svg`, `currentColor`) + letterspaced
  SPACE wordmark in Space Grotesk — see the `Logo` component. Mark works standalone
  at ≥16px.
- Icons are always functional (navigation, actions, status) — never decorative.

## INDEX

| Path | Contents |
|---|---|
| `styles.css` | Global entry — `@import`s everything below. Link this one file. |
| `tokens/colors.css` | Ink ramp, text scale, accent, semantics, viz ramp + aliases |
| `tokens/accents.css` | Opt-in accent themes (`data-accent`) |
| `tokens/typography.css` | Families, scale, weights, tracking, numeral features |
| `tokens/spacing.css` | 4px grid, radii, shadows/glows, motion, layout constants |
| `tokens/fonts.css` | `@font-face` for self-hosted Space Grotesk + Archivo |
| `tokens/base.css` | Resets, element defaults, `.tnum` / `.eyebrow` / `.val-*` helpers |
| `tokens/components.css` | `.sp-*` classes backing the React components |
| `components/` | React primitives — see below |
| `ui_kits/terminal/` | Interactive product recreation (3 screens) — see its README |
| `guidelines/` | Foundation specimen cards (Design System tab) |
| `assets/` | `logo-mark.svg`, `starfield.png`, `fonts/*.woff2` |
| `SKILL.md` | Agent-skill entry point for using this system |

**Components** (use via `window.SpaceDesignSystem_995a6e`): `Button` · `Badge` · `Card` ·
`Input` · `Select` · `Switch` · `Segmented` · `Tabs` · `Stat` · `Delta` · `Sparkline` ·
`DataTable` · `Logo`. Each has a `.d.ts` props contract and `.prompt.md` usage note
beside it.

**Quick recipe:** dark page on `--bg-app` → cards on `--surface-card` with hairlines →
one `Stat` hero per screen → tables via `DataTable` (numerals right, tabular) → one
primary `Button` → accent only where the user should look.
