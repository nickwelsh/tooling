import { existsSync, readFileSync } from 'node:fs';
import { relative } from 'node:path';
import type { PluginOptions as TailwindOptions } from '@tailwindcss/vite';
import type { Options as ReactOptions } from '@vitejs/plugin-react';
import type { Options as AutoImportOptions } from 'unplugin-auto-import/types';
import type { Options as IconOptions } from 'unplugin-icons';
import { lazyPlugins, normalizePath, type ConfigEnv, type PluginOption, type UserConfig } from 'vite-plus';
import { reactRules } from './rules.js';
import { extend, resolve, shared } from './shared.js';

const hooks = ['useState', 'useContext', 'useEffect', 'useCallback', 'useRef', 'useMemo'];

export interface ReactConfig extends UserConfig {
  icons?: IconOptions | false;
  autoImport?: AutoImportOptions | false;
  react?: ReactOptions | false;
  tailwind?: TailwindOptions | false;
}

export default function reactConfig({
  icons = {},
  autoImport = {},
  react = {},
  tailwind = {},
  ...overrides
}: ReactConfig = {}) {
  return ({ command }: ConfigEnv): UserConfig => {
    const dts = autoImport && (autoImport.dts ?? true);
    const eslintrc = {
      enabled: command === 'build',
      globalsPropValue: false,
      filepath: 'auto-imports-globals.json',
      ...(autoImport && autoImport.eslintrc),
    };
    const globalsFile = autoImport && autoImport.eslintrc?.enabled !== false && eslintrc.filepath;
    const generated = [dts === true ? 'auto-imports.d.ts' : dts, globalsFile]
      .filter((file): file is string => typeof file === 'string')
      .map((file) => normalizePath(relative(process.cwd(), file)));
    const globals =
      globalsFile && !/\.[cm]?js$/u.test(globalsFile) && existsSync(globalsFile)
        ? JSON.parse(readFileSync(globalsFile, 'utf8')).globals
        : {};
    const preset = extend(shared, {
      lint: {
        env: { builtin: true, browser: true },
        globals: Object.fromEntries(
          [...(autoImport ? hooks : []), ...Object.keys(globals)].map((name) => [name, 'readonly']),
        ),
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
        ...(tailwind && { sortTailwindcss: { functions: ['clsx', 'cn', 'cva'] } }),
        ignorePatterns: generated,
      },
      plugins: lazyPlugins(async () => {
        const plugins: PluginOption[] = [];
        if (tailwind) {
          const { default: tailwindcss } = await import('@tailwindcss/vite');
          plugins.push(tailwindcss(tailwind));
        }
        if (react) {
          const { default: reactPlugin } = await import('@vitejs/plugin-react');
          plugins.push(reactPlugin({ compiler: true, ...react }));
        }
        if (autoImport) {
          const { default: autoImportPlugin } = await import('unplugin-auto-import/vite');
          const resolvers = [autoImport.resolvers ?? []].flat(2);
          if (icons) {
            const { default: iconsResolver } = await import('unplugin-icons/resolver');
            resolvers.push(
              iconsResolver({
                prefix: 'Icon',
                extension: 'jsx',
                customCollections: Object.keys(icons.customCollections ?? {}),
              }),
            );
          }
          plugins.push(
            autoImportPlugin({
              dtsMode: command === 'build' ? 'overwrite' : 'append',
              ...autoImport,
              dts,
              eslintrc,
              imports: [{ react: hooks }, ...[autoImport.imports ?? []].flat()],
              resolvers,
            }),
          );
        }
        if (icons) {
          const { default: iconsPlugin } = await import('unplugin-icons/vite');
          plugins.push(iconsPlugin({ compiler: 'jsx', jsx: 'react', ...icons }));
        }
        return plugins;
      }),
    });
    return extend(preset, overrides);
  };
}
