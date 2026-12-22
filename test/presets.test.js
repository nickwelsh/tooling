import assert from 'node:assert/strict';
import { test } from 'node:test';
import nodeConfig from '@nickwelsh/tooling/vite/node';
import reactConfig from '@nickwelsh/tooling/vite/react';

test('Node allows builtins without enabling browser plugins', () => {
  const { lint, plugins } = nodeConfig();
  assert.equal(lint.env.node, true);
  assert.equal(lint.rules['import/no-nodejs-modules'], 'off');
  assert.ok(!lint.plugins.includes('react'));
  assert.equal(plugins, undefined);
});

test('React adds to the shared preset and accepts project overrides', () => {
  const filename = ['warn', { case: 'camelCase' }];
  const { lint, fmt } = reactConfig({
    lint: { rules: { 'unicorn/filename-case': filename } },
    fmt: { printWidth: 90, ignorePatterns: ['generated/**'] },
  })({ command: 'serve', mode: 'development' });

  assert.deepEqual(lint.rules['unicorn/filename-case'], filename);
  assert.equal(lint.globals.useState, 'readonly');
  assert.ok(lint.plugins.includes('react') && lint.plugins.includes('typescript'));
  assert.equal(fmt.printWidth, 90);
  assert.ok(fmt.ignorePatterns.includes('generated/**'));
  assert.ok(fmt.ignorePatterns.includes('auto-imports.d.ts'));
  assert.ok(fmt.ignorePatterns.includes('package-lock.json'));
  assert.equal(nodeConfig().fmt.printWidth, 120);
});

const serve = { command: 'serve', mode: 'development' };

test('custom collections and project imports work alongside hooks and Iconify', async () => {
  const config = reactConfig({
    icons: { customCollections: { local: { logo: '<svg />' } } },
    autoImport: {
      dts: false,
      imports: { react: ['useId'] },
      resolvers: (name) => (name === 'ProjectLink' ? './link' : undefined),
    },
    react: { compiler: false },
    tailwind: false,
  })(serve);
  const plugins = (await Promise.all(config.plugins)).flat(Infinity);
  assert.ok(!plugins.some(({ name }) => name === 'vite:react-compiler' || name.startsWith('@tailwindcss/')));
  assert.equal(config.fmt.sortTailwindcss, undefined);
  const autoImport = plugins.find(({ name }) => name === 'unplugin-auto-import');
  const { code } = await autoImport.transform.handler(
    'export const App = () => jsx(ProjectLink, { id: useId(), children: [jsx(IconLocalLogo), jsx(IconMdiHome), useState(0)] });',
    '/src/app.tsx',
  );
  assert.ok(code.includes('~icons/local/logo.jsx'));
  assert.ok(code.includes('~icons/mdi/home.jsx'));
  assert.ok(code.includes("from './link'"));
  assert.match(code, /import .*useState/);
  assert.match(code, /import .*useId/);
});

test('disabling preset plugins keeps project plugins and removes auto-import globals', async () => {
  const plugin = { name: 'project' };
  const config = reactConfig({ icons: false, react: false, autoImport: false, tailwind: false, plugins: [plugin] })(
    serve,
  );
  assert.deepEqual((await Promise.all(config.plugins)).flat(Infinity), [plugin]);
  assert.equal(config.lint.globals.useState, undefined);
  assert.ok(!config.fmt.ignorePatterns.includes('auto-imports.d.ts'));
});
