import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import tseslint from 'typescript-eslint';

/** Regra anti-valor: hex e rgb()/hsl() só em tokens.css e mockups/geometry.ts. */
const noRawColor = [
  'error',
  { selector: 'Literal[value=/#[0-9a-fA-F]{3,8}\\b/]', message: 'Use tokens (var(--color-*)), não hex.' },
  { selector: 'TemplateElement[value.raw=/#[0-9a-fA-F]{3,8}\\b/]', message: 'Use tokens, não hex.' },
  { selector: 'Literal[value=/\\b(rgb|rgba|hsl)\\(/]', message: 'Use tokens, não rgb()/hsl().' },
];

export default tseslint.config(
  { ignores: ['dist', 'node_modules', 'screenshots', 'test-results', 'playwright-report'] },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ['**/*.{ts,tsx}'],
    languageOptions: { ecmaVersion: 2022, globals: { ...globals.browser, ...globals.node } },
    plugins: { 'react-hooks': reactHooks, 'react-refresh': reactRefresh },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'react-hooks/set-state-in-effect': 'off',
      'react-refresh/only-export-components': 'off',
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/ban-ts-comment': 'error',
      'no-warning-comments': ['error', { terms: ['todo', 'fixme'], location: 'start' }],
      'no-restricted-syntax': noRawColor,
    },
  },
  { files: ['src/landing/mockups/geometry.ts'], rules: { 'no-restricted-syntax': 'off' } },
);
