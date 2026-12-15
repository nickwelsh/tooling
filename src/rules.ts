import type { UserConfig } from 'vite-plus';

type Rules = NonNullable<NonNullable<UserConfig['lint']>['rules']>;

export const rules: Rules = {
  'no-only-tests/no-only-tests': 'error',
  'no-use-extend-native/no-use-extend-native': 'error',
  // ESLint
  'eslint/one-var': 'off',
  'eslint/func-style': 'off',
  'eslint/sort-imports': 'off',
  'eslint/no-duplicate-imports': [
    'error',
    {
      allowSeparateTypeImports: true,
    },
  ],
  'eslint/no-magic-numbers': 'off',
  'eslint/new-cap': ['error', { capIsNewExceptions: ['Page', 'App', 'Action', 'Form'] }],
  'eslint/no-ternary': 'off',
  'eslint/class-methods-use-this': 'off',
  'eslint/no-undefined': 'off',
  'eslint/max-statements': 'off',
  'eslint/no-use-before-define': [
    'error',
    {
      functions: false,
    },
  ],
  'eslint/max-lines': 'off',
  'eslint/max-lines-per-function': 'off',
  'eslint/sort-keys': 'off',
  'eslint/no-void': [
    'error',
    {
      allowAsStatement: true,
    },
  ],
  'eslint/id-length': 'off',
  'eslint/no-inline-comments': 'off',
  'eslint/capitalized-comments': 'off',
  'eslint/no-unused-vars': [
    'error',
    {
      argsIgnorePattern: '^_',
      varsIgnorePattern: '^_',
      fix: { imports: 'safe-fix', variables: 'fix' },
    },
  ],

  // Import
  'import/no-named-export': 'off',
  'import/prefer-default-export': 'off',
  'import/no-default-export': 'off',
  'import/no-unassigned-import': [
    'error',
    {
      allow: ['**/*.css'],
    },
  ],
  'import/max-dependencies': 'off',
  'import/exports-last': 'off',
  'import/group-exports': 'off',

  // OXC
  'oxc/no-rest-spread-properties': 'off',
  'oxc/no-optional-chaining': 'off',
  'oxc/no-async-await': 'off',
  'oxc/no-barrel-file': 'off',

  // Regex
  'regexp/confusing-quantifier': 'error',
  'regexp/control-character-escape': 'error',
  'regexp/match-any': 'error',
  'regexp/negation': 'error',
  'regexp/no-contradiction-with-assertion': 'error',
  'regexp/no-dupe-characters-character-class': 'error',
  'regexp/no-dupe-disjunctions': 'error',
  'regexp/no-empty-alternative': 'error',
  'regexp/no-empty-capturing-group': 'error',
  'regexp/no-empty-character-class': 'error',
  'regexp/no-empty-group': 'error',
  'regexp/no-empty-lookarounds-assertion': 'error',
  'regexp/no-empty-string-literal': 'error',
  'regexp/no-escape-backspace': 'error',
  'regexp/no-extra-lookaround-assertions': 'error',
  'regexp/no-invalid-regexp': 'error',
  'regexp/no-invisible-character': 'error',
  'regexp/no-lazy-ends': 'error',
  'regexp/no-legacy-features': 'error',
  'regexp/no-misleading-capturing-group': 'error',
  'regexp/no-misleading-unicode-character': 'error',
  'regexp/no-missing-g-flag': 'error',
  'regexp/no-non-standard-flag': 'error',
  'regexp/no-obscure-range': 'error',
  'regexp/no-optional-assertion': 'error',
  'regexp/no-potentially-useless-backreference': 'error',
  'regexp/no-super-linear-backtracking': 'error',
  'regexp/no-trivially-nested-assertion': 'error',
  'regexp/no-trivially-nested-quantifier': 'error',
  'regexp/no-unused-capturing-group': 'error',
  'regexp/no-useless-assertions': 'error',
  'regexp/no-useless-backreference': 'error',
  'regexp/no-useless-character-class': 'error',
  'regexp/no-useless-dollar-replacements': 'error',
  'regexp/no-useless-escape': 'error',
  'regexp/no-useless-flag': 'error',
  'regexp/no-useless-lazy': 'error',
  'regexp/no-useless-non-capturing-group': 'error',
  'regexp/no-useless-quantifier': 'error',
  'regexp/no-useless-range': 'error',
  'regexp/no-useless-set-operand': 'error',
  'regexp/no-useless-string-literal': 'error',
  'regexp/no-useless-two-nums-quantifier': 'error',
  'regexp/no-zero-quantifier': 'error',
  'regexp/optimal-lookaround-quantifier': 'error',
  'regexp/optimal-quantifier-concatenation': 'error',
  'regexp/prefer-character-class': 'error',
  'regexp/prefer-d': 'error',
  'regexp/prefer-plus-quantifier': 'error',
  'regexp/prefer-predefined-assertion': 'error',
  'regexp/prefer-question-quantifier': 'error',
  'regexp/prefer-range': 'error',
  'regexp/prefer-set-operation': 'error',
  'regexp/prefer-star-quantifier': 'error',
  'regexp/prefer-unicode-codepoint-escapes': 'error',
  'regexp/prefer-w': 'error',
  'regexp/simplify-set-operations': 'error',
  'regexp/sort-flags': 'error',
  'regexp/strict': 'error',
  'regexp/use-ignore-case': 'error',

  // Typescript
  'typescript/explicit-function-return-type': 'off',
  'typescript/explicit-module-boundary-types': 'off',
  'typescript/prefer-readonly-parameter-types': 'off',
  'typescript/parameter-properties': 'off',
  'typescript/consistent-type-exports': ['error', { fixMixedExportsWithInlineTypeSpecifier: true }],
  'typescript/consistent-type-definitions': ['error', 'interface'],
  'typescript/array-type': [
    'error',
    {
      default: 'generic',
    },
  ],
  'typescript/no-confusing-void-expression': [
    'error',
    {
      ignoreArrowShorthand: true,
    },
  ],

  // Unicorn
  'unicorn/no-null': 'off',
  'unicorn/filename-case': ['error', { case: 'kebabCase' }],
};

export const reactRules: Rules = {
  'compat/compat': 'error',
  // HTML ESLint React
  '@html-eslint/react/classname-spacing': [
    'error',
    {
      callees: ['clsx', 'cn', 'classnames'],
    },
  ],
  '@html-eslint/react/no-duplicate-classname': [
    'error',
    {
      callees: ['clsx', 'cn', 'classnames'],
    },
  ],
  '@html-eslint/react/no-ineffective-attrs': 'error',
  '@html-eslint/react/no-invalid-attr-value': 'error',
  '@html-eslint/react/no-obsolete-attrs': 'error',
  '@html-eslint/react/no-obsolete-tags': 'error',
  '@html-eslint/react/use-baseline': 'error',

  // React
  'react/react-in-jsx-scope': 'off',
  'react/jsx-filename-extension': [
    'error',
    {
      extensions: ['tsx'],
    },
  ],
  'react/jsx-props-no-spreading': 'off',
  'react/no-multi-comp': 'off',
  'react/only-export-components': 'off',
  'react/jsx-max-depth': 'off',
  'react/forbid-component-props': 'off',
  'react/no-object-type-as-default-prop': 'off',
  'react/jsx-no-literals': 'off', // Allow UI copy until the app supports localization.

  // React Performance
  'react-perf/jsx-no-jsx-as-prop': 'off',
  'react-perf/jsx-no-new-object-as-prop': 'off',
  'react-perf/jsx-no-new-function-as-prop': 'off',
  'react-perf/jsx-no-new-array-as-prop': 'off',

  // React Hooks
  'react-hooks-plugin/config': 'error',
  'react-hooks-plugin/error-boundaries': 'error',
  'react-hooks-plugin/component-hook-factories': 'error',
  'react-hooks-plugin/gating': 'error',
  'react-hooks-plugin/globals': 'error',
  'react-hooks-plugin/immutability': 'error',
  'react-hooks-plugin/preserve-manual-memoization': 'error',
  'react-hooks-plugin/purity': 'error',
  'react-hooks-plugin/refs': 'error',
  'react-hooks-plugin/set-state-in-effect': 'error',
  'react-hooks-plugin/set-state-in-render': 'error',
  'react-hooks-plugin/static-components': 'error',
  'react-hooks-plugin/unsupported-syntax': 'error',
  'react-hooks-plugin/use-memo': 'error',
  'react-hooks-plugin/incompatible-library': 'error',
};
