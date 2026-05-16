const path = require('path');
const js = require('@eslint/js');
const tseslint = require('typescript-eslint');
const reactHooks = require('eslint-plugin-react-hooks');
const reactRefresh = require('eslint-plugin-react-refresh');
const prettier = require('eslint-plugin-prettier');
const globals = require('globals');

const reactConfig = {
    name: 'react-app',
    files: ['apps/web/src/**/*.{ts,tsx}'],
    plugins: {
        'react-hooks': reactHooks,
        'react-refresh': reactRefresh
    },
    languageOptions: {
        parser: tseslint.parser,
        parserOptions: {
            ecmaVersion: 2022,
            sourceType: 'module'
        },
        globals: {
            ...globals.browser
        }
    },
    settings: {
        react: {
            version: 'detect'
        }
    },
    rules: {
        'no-unused-vars': 'off',
        'no-undef': 'off',
        'react-hooks/rules-of-hooks': 'error',
        'react-hooks/exhaustive-deps': 'warn',
        'react-refresh/only-export-components': ['warn', { allowConstantExport: true }]
    }
};

const nestConfig = {
    name: 'nest-app',
    files: ['apps/api/src/**/*.ts'],
    plugins: {
        prettier: prettier
    },
    languageOptions: {
        parser: tseslint.parser,
        parserOptions: {
            ecmaVersion: 2022,
            sourceType: 'module'
        },
        globals: {
            ...globals.node,
            ...globals.jest
        }
    },
    rules: {
        'no-unused-vars': 'off',
        'no-undef': 'off',
        '@typescript-eslint/no-explicit-any': 'off',
        '@typescript-eslint/no-floating-promises': 'warn',
        '@typescript-eslint/no-unsafe-argument': 'warn',
        'prettier/prettier': ['error', { endOfLine: 'auto' }]
    }
};

module.exports = [
    {
        name: 'ignore-dist',
        ignores: ['**/dist/**', '**/node_modules/**', '**/coverage/**', 'apps/api/dist/**', 'apps/web/dist/**']
    },
    reactConfig,
    nestConfig
];
