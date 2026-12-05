import { Linter } from 'eslint';

import { ecmaFiles, perfectiveEslintConfig, typescriptFiles } from '@perfective/eslint-config';

import { jsxA11yConfig } from './jsx-a11y/jsx-a11y-config';
import { reactConfig } from './react/react-config';
import { withReactPlugin } from './react/react-plugin';
import { reactHooksConfig } from './react-hooks/react-hooks-config';
import { reactPerfConfig } from './react-perf/react-perf-config';
import { typescriptEslintNamingConvention } from './typescript-eslint/rules/typescript-eslint';
import { unicornPreventAbbreviations } from './unicorn/rules/unicorn';

/**
 * Creates a list of flat configs.
 *
 * @since v0.17.0
 */
export function perfectiveEslintReactConfig(configs: Linter.Config[] = []): Linter.Config[] {
    return perfectiveEslintConfig([
        jsxA11yConfig,
        reactConfig,
        reactHooksConfig,
        reactPerfConfig,
        {
            files: ecmaFiles,
            rules: {
                '@stylistic/indent': ['warn', 4, {
                    // TODO: Research more options using https://astexplorer.net
                    // eslint-disable-next-line @typescript-eslint/naming-convention -- option name
                    SwitchCase: 1,
                    ignoredNodes: [

                        /**
                         * @workaround https://github.com/typescript-eslint/typescript-eslint/issues/455#issuecomment-580636221
                         */
                        'TSTypeParameterInstantiation',
                    ],
                    jsx: 4,
                }],
                // Conflicts with `react/jsx-boolean-value`, which requires explicit `true` values
                '@stylistic/jsx-shorthand-boolean': 'off',
                // Conflicts with `react/jsx-fragments`, which requires the `React.Fragment` element
                '@stylistic/jsx-shorthand-fragment': 'off',
                'unicorn/name-replacements': ['warn', unicornPreventAbbreviations()],
            },
        },
        {
            files: typescriptFiles,
            rules: {
                '@typescript-eslint/naming-convention': ['error', ...typescriptEslintNamingConvention()],
                // Conflicts with func-style inside functional components
                'prefer-arrow/prefer-arrow-functions': 'off',
            },
        },
        // The flat presets of eslint-plugin-react register the plugin without the ESLint v10 wrapper
        ...configs.map(withReactPlugin),
    ]);
}
