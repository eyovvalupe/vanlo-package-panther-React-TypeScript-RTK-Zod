import js from '@eslint/js';
import { includeIgnoreFile } from '@eslint/compat';
import { fileURLToPath } from 'node:url';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import tseslint from 'typescript-eslint';
import { globalIgnores } from 'eslint/config';
import prettierConfig from 'eslint-config-prettier';
import prettierPlugin from 'eslint-plugin-prettier';

const gitignorePath = fileURLToPath(new URL('.gitignore', import.meta.url));

export default tseslint.config([
  globalIgnores(['dist']),
  includeIgnoreFile(gitignorePath, 'Imported .gitignore patterns'),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs['recommended-latest'],
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    plugins: {
      prettier: prettierPlugin,
    },
    rules: {
      // Prettier integration
      'prettier/prettier': ["error", { "endOfLine": "auto" }],

      // Formatting rules that align with Prettier
      'eol-last': ['error', 'always'], // require exactly one newline at EOF
      'no-multiple-empty-lines': ['error', { max: 1, maxEOF: 0, maxBOF: 0 }], // no multiple empty lines, no empty lines at end/beginning
      'no-trailing-spaces': 'error', // no trailing whitespace

      // Additional formatting rules
      'comma-dangle': ['error', 'es5'], // trailing commas where valid in ES5
      quotes: ['error', 'single', { avoidEscape: true }], // single quotes
      semi: ['error', 'always'], // require semicolons
    },
  },
  // Prettier config to disable conflicting ESLint rules
  prettierConfig,
]);
