# @nickwelsh/tooling

Shared TypeScript, Vite+, Stylelint and markdownlint-cli2 defaults. Use Node 22.22.2+, 24.15+ or 26+.

```sh
npm install -D @nickwelsh/tooling vite-plus typescript
```

Vite+ is a peer dependency. Before publishing, run `npm pack` in this repository and substitute the path to the `.tgz` for `@nickwelsh/tooling` in the install command.

## TypeScript

Choose one preset in `tsconfig.json`:

```json
{
  "extends": "@nickwelsh/tooling/tsconfig/node.json",
  "compilerOptions": { "types": ["node"] },
  "include": ["src", "vite.config.ts"]
}
```

- `base.json` checks ES2022 with strict types and bundler resolution, without DOM types.
- `node.json` uses NodeNext resolution. Install `@types/node` and set `"type": "module"` in `package.json` for ESM.
- `react.json` adds the DOM and React JSX. Include `auto-imports.d.ts` if you specify `include`. For Vite assets and icons, add `vite/client` and `unplugin-icons/types/react` to `types`.

All three default to `noEmit`. To emit JavaScript with `tsc`, set `noEmit` and `allowImportingTsExtensions` to `false` and choose your own `outDir`. Keep aliases, ambient types and file lists in the consuming project.

## Vite+

For Node, put this in `vite.config.ts`. It enables type-aware linting and formatting without adding build plugins.

```ts
import nodeConfig from '@nickwelsh/tooling/vite/node';

export default nodeConfig();
```

For React 19, use this instead. Install `tailwindcss` and the Iconify collections you use, for example `npm install -D tailwindcss @iconify-json/mdi`. Import Tailwind in your CSS with `@import 'tailwindcss';`.

```ts
import reactConfig from '@nickwelsh/tooling/vite/react';

export default reactConfig();
```

The React preset enables React Compiler, Tailwind, browser and JSX linting, and automatic imports for `useState`, `useContext`, `useEffect`, `useCallback`, `useRef`, `useMemo` and icons such as `<IconMdiHome />`. Run `npx vp build` before checking a fresh checkout to generate `auto-imports.d.ts` and `auto-imports-globals.json`. Run `npx vp lint` and `npx vp fmt --check` from the project root.

Both functions accept Vite+ options. Lists append to the defaults, while each named lint rule replaces its entire setting. For example:

```ts
import reactConfig from '@nickwelsh/tooling/vite/react';

export default reactConfig({
  fmt: {
    ignorePatterns: ['generated/**'],
    sortTailwindcss: { stylesheet: 'src/app.css' },
  },
  lint: {
    rules: { 'unicorn/filename-case': 'off' },
    overrides: [{ files: ['**/*.test.ts'], rules: { 'eslint/no-console': 'off' } }],
  },
});
```

### Customize React plugins

`reactConfig` accepts the native options for `icons`, `autoImport`, `react` and `tailwind`. Omit an option to keep its defaults or pass `false` to disable that plugin. Use `plugins` for additional Vite plugins.

For local SVGs, install `unplugin-icons` as a dev dependency to import its filesystem loader. This example makes `src/icons/logo.svg` available as `<IconLocalLogo />` without an import:

```ts
import reactConfig from '@nickwelsh/tooling/vite/react';
import { FileSystemIconLoader as fileSystemIconLoader } from 'unplugin-icons/loaders';

export default reactConfig({
  icons: {
    customCollections: { local: fileSystemIconLoader('./src/icons') },
  },
  autoImport: { dirs: ['./src/hooks'] },
  react: { compiler: false },
  tailwind: { optimize: { minify: false } },
});
```

Custom collections work alongside Iconify. `autoImport.imports` adds to the default hooks, and custom resolvers run before the icon resolver. `icons: false` removes icon resolution but keeps hook imports. With `autoImport: false`, you can still import icons explicitly from `~icons/local/logo.jsx`.

`react: { compiler: false }` keeps the React plugin without React Compiler. `react: false` removes the plugin but keeps React lint rules. `tailwind: false` also turns off the preset's Tailwind class sorting.

## Stylelint and Markdown

Install the CLIs you use with `npm install -D stylelint markdownlint-cli2`.

In `stylelint.config.mjs`, extend the standard and Tailwind rules. Add project rules alongside `extends`.

```js
export default { extends: ['@nickwelsh/tooling/stylelint'] };
```

In `.markdownlint-cli2.mjs`, re-export the preset:

```js
export { default } from '@nickwelsh/tooling/markdownlint';
```

To customize it, import the defaults instead and extend the relevant lists or rules:

```js
import markdown from '@nickwelsh/tooling/markdownlint';

export default { ...markdown, ignores: [...markdown.ignores, 'generated/**'] };
```

## Publishing a release

The npm trusted publisher for `nickwelsh/tooling` uses `publish.yml` with **stage publish** permission only. Keep direct publishing disabled. GitHub Actions authenticates with OIDC and needs no npm token.

Publish a [GitHub release](https://github.com/nickwelsh/tooling/releases/new) with a new tag such as `v0.1.0`. The workflow takes the version from the tag in CI only, runs the tests, and stages the package on npm. GitHub prereleases and tags like `v0.2.0-beta.1` use `next` instead of `latest`. Drafts and tag pushes alone do not stage a package.

The package stays private until a maintainer reviews and approves the staged version with 2FA. From a signed-in npm CLI, use the stage ID from the list:

```sh
npm stage list @nickwelsh/tooling
npm stage view <stage-id>
npm stage approve <stage-id>
```
