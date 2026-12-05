import { Linter } from 'eslint';
import react from 'eslint-plugin-react';

import { describe, expect, it } from '@jest/globals';

import { reactPlugin, withReactPlugin } from './react-plugin';

describe(reactPlugin, () => {
    it('returns the same wrapped instance of eslint-plugin-react on each call', () => {
        expect(reactPlugin()).toBe(reactPlugin());
        expect(reactPlugin()).not.toBe(react);
    });
});

describe(withReactPlugin, () => {
    it('keeps a config without the react plugin', () => {
        const config: Linter.Config = {
            rules: {
                'react/jsx-key': 'error',
            },
        };

        expect(withReactPlugin(config)).toBe(config);
    });

    it('replaces the react plugin of a flat preset with the wrapped instance', () => {
        const preset = react.configs.flat['jsx-runtime'] as Linter.Config;

        expect(withReactPlugin(preset)).toStrictEqual({
            ...preset,
            plugins: {
                react: reactPlugin(),
            },
        });
    });

    it('keeps the wrapped instance', () => {
        const config: Linter.Config = {
            plugins: {
                react: reactPlugin(),
            },
        };

        expect(withReactPlugin(config)).toStrictEqual(config);
    });
});
