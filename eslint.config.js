import js from '@eslint/js'
import { includeIgnoreFile } from "@eslint/compat";
import { fileURLToPath } from "node:url";
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { globalIgnores } from 'eslint/config'

const gitignorePath = fileURLToPath(new URL(".gitignore", import.meta.url));

export default tseslint.config([
  globalIgnores(['dist']),
  includeIgnoreFile(gitignorePath, "Imported .gitignore patterns"),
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
    rules: {
      'eol-last': ['error', 'always'], // require exactly one newline at EOF
      'no-multiple-empty-lines': ['warn', { max: 2, maxEOF: 0 }], // disallow extra newlines at EOF
    },
  },
])
