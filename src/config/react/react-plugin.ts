import { ESLint, Rule } from 'eslint';
import react from 'eslint-plugin-react';

import { fixupRule } from '@eslint/compat';

/**
 * Returns `eslint-plugin-react` with its rules wrapped for ESLint v10.
 *
 * Eslint-plugin-react v7.37.5 uses the context methods that ESLint v10 removed.
 * The rules are replaced in place,
 * so the flat presets of eslint-plugin-react register the same plugin object
 * wherever a consumer adds them.
 * `fixupRule()` returns an already wrapped rule as it is, so each call keeps the same rules.
 */
export function reactPlugin(): ESLint.Plugin {
    const rules = react.rules as Record<string, Rule.RuleModule>;
    Object.assign(rules, Object.fromEntries(
        Object.entries(rules).map(([name, rule]) => [name, fixupRule(rule)]),
    ));
    return react;
}
