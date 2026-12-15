export default {
  config: { 'line-length': false },
  gitignore: true,
  globs: ['**/*.md'],
  ignores: [
    '**/node_modules/**',
    '**/dist/**',
    '**/coverage/**',
    '**/storybook-static/**',
    '.agents/**',
    '.ai/**',
    '.claude/**',
    'AGENTS.md',
    'CLAUDE.md',
  ],
};
