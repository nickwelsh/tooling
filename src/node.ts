import type { UserConfig } from 'vite-plus';
import { extend, shared } from './shared.js';

const preset = extend(shared, {
  lint: {
    env: { builtin: true, node: true },
    rules: { 'import/no-nodejs-modules': 'off' },
  },
});

export default function nodeConfig(overrides: UserConfig = {}): UserConfig {
  return extend(preset, overrides);
}
