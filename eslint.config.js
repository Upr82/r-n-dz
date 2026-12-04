import { fixupPluginRules } from '@eslint/compat';
import pluginJs from '@eslint/js';
import pluginPrettierRecommended from 'eslint-plugin-prettier/recommended';
import pluginReact from 'eslint-plugin-react';
import pluginReactNative from 'eslint-plugin-react-native';
import pluginReactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default [
  { ignores: ['.expo/**', 'dist/**', 'web-build/**'] },
  { files: ['**/*.{js,mjs,cjs,ts,jsx,tsx}'] },
  {
    languageOptions: {
      globals: { ...globals.browser, ...globals.node, ...globals.es2022 },
    },
  },
  pluginJs.configs.recommended,
  ...tseslint.configs.recommended,
  pluginReact.configs.flat.recommended,
  pluginPrettierRecommended,
  {
    plugins: {
      'react-native': fixupPluginRules(pluginReactNative),
      'react-hooks': pluginReactHooks,
    },
    settings: {
      react: {
        version: 'detect',
      },
    },
    rules: {
      'react/react-in-jsx-scope': 'off',
      '@typescript-eslint/no-require-imports': 'off',
      'react-native/no-unused-styles': 2,
      'react-native/split-platform-components': 2,
      'react-native/no-inline-styles': 2,
      'react-native/no-color-literals': 2,
      'react-native/no-raw-text': 2,
      'react-native/no-single-element-style-arrays': 2,
      'react-hooks/exhaustive-deps': 'off',
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/config': 'error',
      // 'react-hooks/error-boundaries': 'error',
      // 'react-hooks/gating': 'error',
      'react-hooks/globals': 'error',
      // 'react-hooks/immutability': 'error',
      // 'react-hooks/preserve-manual-memoization': 'error',
      // 'react-hooks/purity': 'error',
      'react-hooks/refs': 'error',
      // 'react-hooks/set-state-in-effect': 'error',
      'react-hooks/set-state-in-render': 'error',
      // 'react-hooks/static-components': 'error',
      // 'react-hooks/unsupported-syntax': 'warn',
      'react-hooks/use-memo': 'error',
      'react-hooks/incompatible-library': 'warn',
      'prettier/prettier': [
        'error',
        {
          singleQuote: true,
          useTabs: false,
          semi: true,
          trailingComma: 'all',
          bracketSpacing: true,
          printWidth: 120,
          endOfLine: 'auto',
        },
      ],
      '@typescript-eslint/no-empty-function': ['off'],
      '@typescript-eslint/interface-name-prefix': 'off',
      '@typescript-eslint/ban-types': 'off',
      '@typescript-eslint/explicit-function-return-type': 'off',
      '@typescript-eslint/explicit-module-boundary-types': 'off',
    },
  },
];
