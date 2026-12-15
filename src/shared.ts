import { createRequire } from 'node:module';
import { mergeConfig, type UserConfig } from 'vite-plus';
import { rules } from './rules.js';

export const { resolve } = createRequire(import.meta.url);
const ignored = ['**/node_modules/**', '**/dist/**', '**/coverage/**', '**/storybook-static/**'];

export const shared: UserConfig = {
  resolve: { tsconfigPaths: true },
  lint: {
    options: { typeAware: true, typeCheck: true },
    categories: {
      correctness: 'error',
      nursery: 'error',
      pedantic: 'error',
      perf: 'error',
      restriction: 'error',
      style: 'error',
      suspicious: 'error',
    },
    plugins: ['typescript', 'unicorn', 'oxc', 'eslint', 'import', 'promise'],
    jsPlugins: [
      resolve('eslint-plugin-no-only-tests'),
      resolve('eslint-plugin-no-use-extend-native'),
      resolve('eslint-plugin-regexp'),
    ],
    rules,
    overrides: [
      {
        files: ['**/*.{ts,tsx,mts,cts}'],
        rules: { 'eslint/require-await': 'off', 'typescript/require-await': 'error' },
      },
    ],
    ignorePatterns: ignored,
  },
  fmt: {
    semi: true,
    singleQuote: true,
    singleAttributePerLine: false,
    htmlWhitespaceSensitivity: 'css',
    printWidth: 120,
    tabWidth: 2,
    sortPackageJson: true,
    ignorePatterns: [...ignored, '.agents/**', 'AGENTS.md', 'CLAUDE.md', 'package-lock.json'],
    overrides: [{ files: ['**/*.{yaml,yml}'], options: { tabWidth: 2 } }],
  },
};

export function extend(preset: UserConfig, overrides: UserConfig): UserConfig {
  const config: UserConfig = mergeConfig(preset, overrides);
  // Vite concatenates arrays, but each lint rule is a single severity/options tuple.
  config.lint = { ...config.lint, rules: { ...preset.lint?.rules, ...overrides.lint?.rules } };
  return config;
}
