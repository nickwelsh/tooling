import { existsSync, readFileSync } from 'node:fs';
import { lazyPlugins, type ConfigEnv, type UserConfig } from 'vite-plus';
import { reactRules } from './rules.js';
import { extend, resolve, shared } from './shared.js';

const hooks = ['useState', 'useContext', 'useEffect', 'useCallback', 'useRef', 'useMemo'];
const globalsFile = './auto-imports-globals.json';
const generated = ['auto-imports.d.ts', 'auto-imports-globals.json'];

export default function reactConfig(overrides: UserConfig = {}) {
  return ({ command }: ConfigEnv): UserConfig => {
    const globals = existsSync(globalsFile) ? JSON.parse(readFileSync(globalsFile, 'utf8')).globals : {};
    const preset = extend(shared, {
      lint: {
        env: { builtin: true, browser: true },
        globals: Object.fromEntries([...hooks, ...Object.keys(globals)].map((name) => [name, 'readonly'])),
        plugins: ['react', 'react-perf', 'jsx-a11y'],
        jsPlugins: [
          resolve('@html-eslint/eslint-plugin-react'),
          resolve('eslint-plugin-compat'),
          { name: 'react-hooks-plugin', specifier: resolve('eslint-plugin-react-hooks') },
        ],
        rules: reactRules,
        overrides: [
          {
            files: ['**/*.config.*', '**/scripts/**'],
            env: { node: true, browser: false },
            rules: { 'compat/compat': 'off', 'import/no-nodejs-modules': 'off' },
          },
        ],
        ignorePatterns: generated,
      },
      fmt: {
        sortTailwindcss: { functions: ['clsx', 'cn', 'cva'] },
        ignorePatterns: generated,
      },
      plugins: lazyPlugins(async () => {
        const { default: tailwindcss } = await import('@tailwindcss/vite');
        const { default: react } = await import('@vitejs/plugin-react');
        const { default: autoImport } = await import('unplugin-auto-import/vite');
        const { default: iconsResolver } = await import('unplugin-icons/resolver');
        const { default: icons } = await import('unplugin-icons/vite');
        return [
          tailwindcss(),
          react({ compiler: true }),
          autoImport({
            imports: [{ react: hooks }],
            eslintrc: { enabled: command === 'build', filepath: globalsFile, globalsPropValue: false },
            dts: './auto-imports.d.ts',
            dtsMode: command === 'build' ? 'overwrite' : 'append',
            resolvers: [iconsResolver({ prefix: 'Icon', extension: 'jsx' })],
          }),
          icons({ compiler: 'jsx', jsx: 'react' }),
        ];
      }),
    });
    return extend(preset, overrides);
  };
}
