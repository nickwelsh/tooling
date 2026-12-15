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
