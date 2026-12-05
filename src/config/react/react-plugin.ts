import { ESLint, Linter } from 'eslint';
import react from 'eslint-plugin-react';

import { fixupPluginRules } from '@eslint/compat';

/**
 * Returns `eslint-plugin-react` wrapped for ESLint v10.
 *
 * Eslint-plugin-react v7.37.5 uses the context methods that ESLint v10 removed.
 * `fixupPluginRules()` caches the wrapped plugin, so each call returns the same instance.
 */
export function reactPlugin(): ESLint.Plugin {
    return fixupPluginRules(react);
}

/**
 * Replaces the `react` plugin of a given config with its wrapped instance,
 * so the flat presets of eslint-plugin-react register the same plugin object as `reactConfig()`.
 */
export function withReactPlugin(config: Linter.Config): Linter.Config {
    const plugin = config.plugins?.['react'];
    if (plugin === undefined) {
        return config;
    }
    return {
        ...config,
        plugins: {
            ...config.plugins,
            react: fixupPluginRules(plugin),
        },
    };
}
