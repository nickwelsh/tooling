import type { Config } from 'stylelint';

const config: Config = {
  extends: ['stylelint-config-standard', '@dreamsicle.io/stylelint-config-tailwindcss'],
  ignoreFiles: ['**/node_modules/**', '**/dist/**', '**/coverage/**', '**/storybook-static/**'],
  rules: {
    'at-rule-no-unknown': [true, { ignoreAtRules: ['plugin'] }],
    'at-rule-prelude-no-invalid': [true, { ignoreAtRules: ['theme'] }],
  },
};

export default config;
