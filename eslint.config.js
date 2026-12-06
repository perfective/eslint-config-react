import { createRequire } from 'node:module';

import { configurationFiles, jestFiles, typescriptFiles } from '@perfective/eslint-config';
import { cypressConfig } from '@perfective/eslint-config/cypress';
import { importNoExtraneousDependencies } from '@perfective/eslint-config/import';
import { jestConfig, jestTypescriptConfig } from '@perfective/eslint-config/jest';
import { jestDomConfig } from '@perfective/eslint-config/jest-dom';
import { rxjsConfig } from '@perfective/eslint-config/rxjs';
import { testingLibraryConfig } from '@perfective/eslint-config/testing-library';

import { unicornPreventAbbreviations } from './dist/config/unicorn/index.js';
import { perfectiveEslintReactConfig } from './dist/index.js';

const eslintConfig = perfectiveEslintReactConfig([
    {
        // Ignore generated tests directory.
        ignores: ['spec'],
    },
    cypressConfig,
    jestConfig,
    jestTypescriptConfig,
    jestDomConfig,
    rxjsConfig,
    testingLibraryConfig,
    {
        files: typescriptFiles,
        settings: {
            'import-x/resolver': {
                typescript: {
                    alwaysTryTypes: true,
                    // @perfective/build v0.22 exports its tsconfig only under `require`,
                    // so eslint-import-resolver-typescript v4 cannot resolve the `extends` of `./tsconfig.json`
                    // (fixed in @perfective/build v0.23.1).
                    project: createRequire(import.meta.url).resolve('@perfective/build/tsconfig.strict.json'),
                },
            },
        },
    },
    {
        settings: {
            react: {
                // This repository does not install the `react` package
                version: '19.2.0',
            },
        },
    },
    {
        rules: {
            'import-x/no-extraneous-dependencies': ['error', importNoExtraneousDependencies({
                devDependencies: [...jestFiles, ...configurationFiles],
                peerDependencies: true,
            })],
            // Reports nothing on ESLint v10 and prints a warning on each run
            'import-x/no-unused-modules': 'off',
            // The `react-perf` directory and config names follow the plugin name
            'unicorn/name-replacements': ['warn', unicornPreventAbbreviations({
                perf: false,
            })],
            // The fix changes the public API
            'unicorn/prefer-options-parameter': 'off',
        },
    },
]);

export default eslintConfig;
