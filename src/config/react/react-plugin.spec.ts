import react from 'eslint-plugin-react';

import { describe, expect, it } from '@jest/globals';

import { reactPlugin } from './react-plugin';

const originalRules = { ...react.rules };

describe(reactPlugin, () => {
    it('returns the eslint-plugin-react object, so its flat presets register the same plugin', () => {
        expect(reactPlugin()).toBe(react);
        expect(react.configs.flat['jsx-runtime'].plugins.react).toBe(reactPlugin());
    });

    it('wraps each rule of eslint-plugin-react', () => {
        reactPlugin();

        expect(Object.keys(react.rules)).toStrictEqual(Object.keys(originalRules));
        expect(react.rules['jsx-filename-extension']).not.toBe(originalRules['jsx-filename-extension']);
    });

    it('keeps the wrapped rules on each call', () => {
        reactPlugin();
        const rules = { ...react.rules };
        reactPlugin();

        expect(react.rules).toStrictEqual(rules);
    });
});
