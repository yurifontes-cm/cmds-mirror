# Improvements

Tracks deferred follow-up work — things that came up during the modernization push but weren't done in the same commit because they needed their own focused effort.

## Sass `@import` → `@use` / `@forward`

Sass 1.80+ deprecates `@import` and Dart Sass 3.0 will remove it. Every `.scss` file in `packages/website/` and every `@cmds/*` component still uses `@import`. Vite is currently silencing the deprecation via `css.preprocessorOptions.scss.silenceDeprecations: ['import', 'global-builtin', 'legacy-js-api']` in `packages/website/vite.config.js` and `vite.config.public.js`.

The proper fix is a separate PR. Sass ships an automated migrator:

```sh
npx sass-migrator import packages/**/src/**/*.scss
```

It rewrites `@import 'foo';` → `@use 'foo';` (or `@forward` for re-exports) across every file it touches. The follow-up work after running it:

- Every `$var` reference becomes namespaced (e.g. `$cmds-color-primary` → `cmds-color-primary.$primary`, or whatever name the imported module gets). The migrator updates references in the same file but you may need to fix cross-file uses.
- `@function` and `@mixin` calls become namespaced the same way.
- The `global-builtin` deprecation (Sass color functions like `lighten()`, `darken()`) needs `@use 'sass:color'` imports and the calls rewritten to `color.adjust()` etc.

Once done, remove the `silenceDeprecations` block from both vite configs.

## Other deferred items from the modernization push

- **`prettier --write` across the codebase** — Prettier was bumped 1.19 → 3 in the lint chain migration. ~37 stylelint and an unknown number of eslint-plugin-prettier mismatches are currently soft-flagged as warnings. Running prettier --write once will reformat everything and clear them; deserves its own commit so the diff doesn't pollute review of other changes.

- **473 ESLint warnings (soft-flagged TS violations)** — The ESLint flat-config migration revealed ~470 pre-existing rule violations in TypeScript source that ESLint 6 was apparently not checking. High-volume rules (`prefer-const`, `block-scoped-var`, `no-var`, `no-plusplus`, `no-eq-null`, `eqeqeq`, `@typescript-eslint/no-shadow`, `@typescript-eslint/no-use-before-define`, `no-unused-expressions`) were softened from `error` to `warn` so `yarn lint:js` exits 0. Cleanup is incremental — re-promote each rule to `error` as its violations are resolved.

- **`@testing-library/user-event` 13 → 14** — v14 makes interactions async-by-default and requires `userEvent.setup()`. 12 spec files use the v13 sync API and would need rewriting. Held back during the Jest 30 cluster to keep the migration focused.

- **TypeScript 5.9 → 6** — Surfaces ~45 `.scss` side-effect import errors (TS2882, needs ambient `declare module '*.scss'`), deprecates `moduleResolution: "node"` (needs migration to `bundler` or `node16`), and propagates stricter JSX typing in `packages/table`. Worth its own focused PR.

- **`react-docgen` 5 → 8** — v6+ rewrote the API entirely. `packages/website/docgen.js` (424 lines) expects v5's data shape and would need a full rewrite. Held at v5 so the docs generator keeps working.

- **`MarkdownParser.tsx` prop rename** — `react-markdown` v6+ renamed the `source` prop to `children`. The website still passes `source`. Tests pass because `react-markdown` is mocked, but actual markdown rendering at runtime won't work until [packages/website/src/pages/Components/MarkdownParser.tsx](packages/website/src/pages/Components/MarkdownParser.tsx) is updated.

- **React Router 5 → 7** — v6+ replaced the routing model entirely (data routers, file conventions). The website is on `react-router@5.3.4`; full v7 migration is its own project.

- **Lerna 4 → 9** — Lerna 5+ is under Nx with `lerna.json` schema changes, removal of `nohoist`, and many command behavior changes. Re-evaluating the monorepo tooling is a separate effort.

- **ESLint 9 → 10** — `eslint-plugin-react@7.37` breaks on ESLint 10's new rule context API. Waiting on a newer plugin release before bumping further.

- **`@typescript-eslint` 8.59.2 → 8.59.3+** — Nexus is missing `@typescript-eslint/tsconfig-utils@8.59.3` and `@typescript-eslint/project-service@8.59.3` sub-packages. Pin will lift once Nexus is synced.

- **Rebuild `@cmds/*` packages to remove mid-file `@charset`** — The published `dist/component.css` files have `@charset 'UTF-8'` declarations baked in mid-file (artifact of the original component build pipeline). postcss-import 16 warns on every one; currently filtered via webpack `ignoreWarnings` (root) and vite `customLogger` (website). Real fix is rebuilding each `@cmds/*` package upstream so the warnings stop at the source.

- **Pinned `caniuse-lite`** — `package.json` has a yarn resolution pinning `caniuse-lite` to `1.0.30001792` (added so browserslist's "outdated" warning would shut up). Will need bumping every ~6 months — the warning returns when the pinned version ages past the freshness window. Or remove the pin once Nexus auto-syncs newer transitive deps.

- **`csstype` resolution** — `package.json` has a yarn resolution pinning `csstype` to `^3.2.3` to dedupe a stale `3.1.3` that `@cmds/calendar` had nested. Can be removed once @cmds/calendar publishes a version that uses the current csstype.

## Aged dependencies

Direct deps in root and `packages/website` that haven't shipped a release in 3+ years (last-publish dates as of 2026-05-13). Most are still functional, but unmaintained packages accumulate quiet incompatibilities with newer tooling — worth replacing or dropping as opportunity allows.

### Drop entirely (modern alternatives are platform-native)

- **`es7-object-polyfill`** (Oct 2019) — Polyfills `Object.entries`/`Object.values`. Both are baseline in every evergreen browser since 2017. Just delete.
- **`resize-observer-polyfill`** (Dec 2018) — `ResizeObserver` is baseline in evergreen browsers since 2020. Just delete (the website uses it).
- **`clipboard`** (May 2022) — clipboard.js. Replace with native `navigator.clipboard.writeText()` / `readText()` (baseline since 2021).
- **`postcss-hexrgba`** (Jul 2022) — Converts `rgba(#ffffff, 0.5)` syntax to `rgba()`. Modern CSS supports 8-digit hex (`#ffffffaa`) directly in every browser since 2020 — rewrite call sites, drop the plugin.
- **`@babel/plugin-proposal-object-rest-spread`** (Apr 2023, was-formerly-a-proposal) — Object rest/spread is part of ES2018. Handled automatically by `@babel/preset-env`. Drop.
- **`@babel/plugin-proposal-class-properties`** (Apr 2023, ditto) — Class properties are part of ES2022. Handled automatically by `@babel/preset-env`. Drop.
- **`raw-loader`** (Oct 2020) — Webpack 5 has `type: 'asset/source'` built in; vite has `?raw` imports. Inline `!raw-loader!` usages can be rewritten or replaced with the native asset type.

### Replace with a more current equivalent

- **`react-hotkeys`** (Jul 2019) — Used by `cm-header` and the website. The maintained successors are [`react-hotkeys-hook`](https://github.com/JohannesKlauss/react-hotkeys-hook) (hook-based API, actively developed) or [`tinykeys`](https://github.com/jamiebuilds/tinykeys) (~700 bytes, framework-agnostic). Currently aliased to `react-hotkeys/es/index.js` in vite because the package's `module` field points at a broken CJS shim.
- **`react-spring`** — Note: actually maintained, but we hold it at v8 (Sep 2019) which is. The current v10 line is healthy; see the React 18→19 cluster in the modernization list.
- **`jest-fetch-mock`** (Mar 2020) — Used in `cm-header` specs. Replace with [`msw`](https://mswjs.io) (Mock Service Worker — interception happens at network layer, works in tests + dev), or use `vi.fn()`/`jest.fn().mockResolvedValueOnce(new Response(...))` for simpler cases.
- **`identity-obj-proxy`** (Aug 2016) — The CSS-module mock for jest. It's 33 lines and unmaintained but functionally complete. Easiest replacement is a one-line inline mock in `jest.config.js`: `moduleNameMapper: { '\\.(css|scss)$': '<rootDir>/__mocks__/styleMock.js' }` where styleMock.js is `module.exports = new Proxy({}, { get: (_, k) => k === '__esModule' ? false : k });`.
- **`jest-teamcity-reporter`** (Jan 2018) — Used in jest config. Replace with [`jest-teamcity`](https://github.com/winterbe/jest-teamcity) (a newer fork that's still maintained) or output `jest-junit` and have TeamCity ingest the JUnit XML (TeamCity natively supports it).
- **`postcss-functions`** (Nov 2020) — Provides `toPx`/`toRem`/`toEm` in our postcss configs. Replace with a small custom postcss plugin (~10 lines) — the API surface is trivial.
- **`tinycolor2`** (Feb 2023) — Color manipulation in the website. Replace with [`colord`](https://github.com/omgovich/colord) (smaller, actively maintained, near-identical API) or [`culori`](https://github.com/Evercoder/culori) for proper color-space-aware work.
- **`precss`** (Nov 2018) — A postcss preset that bundles `postcss-nested`, `postcss-simple-vars`, `postcss-color-function`, etc. Each can be installed separately and configured directly in `postcss.config.mjs`. Most of what precss bundles is no longer needed thanks to native CSS nesting and custom properties.
- **`prop-types`** (Jan 2022) — Officially deprecated in React 19 and now produces console warnings. The codebase is already TypeScript — drop runtime PropTypes entirely and rely on TS types. Also drop `babel-plugin-transform-react-remove-prop-types` (Feb 2019, listed below) at the same time.
- **`babel-plugin-transform-react-remove-prop-types`** (Feb 2019) — Strips `propTypes` declarations from production builds. Becomes a no-op once PropTypes are gone. Drop with the above.

### Replace with inline helpers (one less dep)

- **`webpack-config-utils`** (Aug 2018) — Provides `getIfUtils(env)` for `ifProd`/`ifDev` checks in our build configs. The library is ~10 lines of logic. Replace with inline:
  ```js
  const isProd = (env) => (typeof env === 'object' ? env.prod || env.production : env === 'prod' || env === 'production');
  ```
- **`rollup-plugin-peer-deps-external`** (Oct 2020) — Reads `peerDependencies` from `package.json` and adds them to rollup's `external` array. ~5 lines inline:
  ```js
  const externalPeers = () => {
      const pkg = JSON.parse(readFileSync(resolve(process.cwd(), 'package.json'), 'utf8'));
      const peers = Object.keys(pkg.peerDependencies || {});
      return {
          name: 'external-peers',
          options(opts) { opts.external = [...(opts.external || []), ...peers]; return opts; },
      };
  };
  ```

### Notes

- The aged check excluded `@cmds/*`, `@solar/*`, `@cm-utils/*`, and `@cm-tools/*` packages — those are CM-internal and have their own release cadences.
- Some old-but-maintained packages don't appear here (e.g., `classnames` is from 2024). Age cutoff: last publish before May 2023.
