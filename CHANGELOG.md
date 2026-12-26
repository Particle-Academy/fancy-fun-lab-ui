# Changelog

Notable changes to `@particle-academy/fancy-fun-lab-ui`.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

**BREAKING** marks anything that can stop working on upgrade. This package is
pre-1.0, so breaking changes land in MINOR releases. Read those entries before
upgrading.

---

## [Unreleased]

## [0.3.0] - 2026-12-26

### Security

- Patch the cross-spawn development dependency tree for GHSA-ghv9-86vm-4v8m on Windows; the published package is unchanged.

- Patch the Vite development dependency tree for GHSA-p4f5-76q4-ffq7; dev-server only; the published package is unchanged.

### Changed

- **The achievement and level-up badges read the kit's `--fancy-*` tokens.** They were a fixed green and violet. An unlocked achievement now reads the success scale (`--fancy-p-success-100`, `-300`, `-700`, `-900`) and a level-up the accent scale (`--fancy-p-accent-100`, `-300`, `-700`, `-900`), each with the same green or violet as the fallback. **What to do:** normally nothing. With no token set every colour is the same, in light and dark. If your app already sets these tokens, look at both badges once after upgrading.
- **CI: the lab-certificate gate verifies against the lab's rotated key list.**
  The lab's first signing key is retired: certificates it already issued still
  verify, and nothing new it signs ever can. Consumers do nothing.

- **Docs:** `AGENTS.md` is now the guide to using this package (install, its entries on the Fancy MCP catalog server, API essentials, traps), and it ships in the package. The contributor notes it held moved to `CONTRIBUTING.md`, and `CLAUDE.md` is now a symlink to it. The README points to the MCP server and to `AGENTS.md`. No code changed; nothing to do.
- CI: re-pin org third-party allowlist to 2614224

## [0.2.0] - 2026-11-13

### Added

- **`FunLabLeaderboard` names can be links or custom content.** Three optional
  props: `nameHref(entry)` returns a URL to link that name to, or null to leave
  it as text; `renderName(entry, name)` renders the name cell content and wins
  over `nameHref`; `linkComponent` (default `"a"`) renders the links, so a host
  can pass Inertia's `Link` or a router link. The viewer's row still says
  "(You)", outside the link, and keeps `aria-current`. Additive: with none of
  them set the markup is byte-for-byte what it was, so consumers do nothing.

### Changed

- **Releases need a lab-run certificate.** `publish.yml` gains a read-only
  `lab-certificate` job that every publishing job needs: a tag is published only
  when the fancy-labs lab has certified that exact version and commit. Consumers
  do nothing; this changes how releases are cut, not what the package does.

### Fixed

- **A locked achievement's description is readable** (axe `color-contrast`,
  lab run 601, K36). A locked tile is react-fancy's muted card, and the
  description was its muted text: zinc-500 on zinc-100, 4.39:1, under AA. On a
  locked tile it now uses the soft text token (`--fancy-text-soft`, zinc-700 by
  default). Earned tiles are unchanged. Nothing to do on upgrade.

## [0.1.0] - 2026-11-05

### Added

- **First release.** React surfaces for laravel-fun-lab, built only from react-fancy:
  - `FunLabProfileSummary`: total XP, achievements and prizes, and each gamed metric's level and progress, said in words and as `aria-valuetext`. Metric selection is controlled (`selectedMetric` / `onSelectMetric`).
  - `FunLabLeaderboard`: by XP, achievements or prizes, overall or for one gamed metric, over a period, paged. `by`, `metric`, `period` and `page` are controlled; each control shows only when its handler is set. A real table, with column headers and a row header per entry. The viewer's row says "(You)" and carries `aria-current`.
  - `FunLabAchievementGrid`: earned and locked tiles, each saying which in words, with a controlled `filter`.
  - `FunLabXpFeed`: rows from the `xp.awarded` and `metric.level-reached` broadcasts; `feedItemFromEcho` and `mergeFeed` build and de-duplicate them.
  - `FunLabLevelUp`: a level-up card that never takes focus; its celebration runs only under `prefers-reduced-motion: no-preference`.
  - `FunLabLiveRegionProvider` / `useFunLabAnnounce`: one polite live region, rate-limited so a burst is one summary.
  - `createFunLabClient`: a fetch-only, read-only client for `api/lfl`, with host-supplied base URL and headers.
  - Pure helpers `levelProgress`, `metricProgressFromLevels`, `scoreFor`, `interpolate`, `interpolateNodes`, `pickPlural`, `formatNumber`, `createAnnouncer`; `defaultLabels`.
- **Every string is a JSON label**, a `{name}` template or one per CLDR plural category; numbers and plurals follow `locale`. Numbers render left-to-right inside right-to-left text, and `{+name}` keeps a sign with its number.
- `data-fancy-fun-lab-*` handles on every root, row, tile and control.
- Peers: `@particle-academy/react-fancy >=6.9.0 <7.0.0`, React 19, Tailwind v4. Node 22 or newer.
- **Per-metric leaderboards need laravel-fun-lab's `?metric=`**, in its release after 0.6.0. On an older server, leave `metric` null.
