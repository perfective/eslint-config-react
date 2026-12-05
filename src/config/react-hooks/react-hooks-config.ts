import { Linter } from 'eslint';
import reactHooksPlugin from 'eslint-plugin-react-hooks';

import { javascriptFiles, typescriptFiles } from '@perfective/eslint-config';

export function reactHooksConfig(): Linter.Config {
    return {
        files: [...javascriptFiles, ...typescriptFiles],
        plugins: {
            'react-hooks': reactHooksPlugin,
        },
        rules: {
            'react-hooks/exhaustive-deps': ['error', {
                // The additionalHooks option is project-specific.
                // The fixer can cause infinite loops.
                enableDangerousAutofixThisMayCauseInfiniteLoops: false,
                // eslint-disable-next-line @typescript-eslint/naming-convention -- option name
                experimental_autoDependenciesHooks: [],
                requireExplicitEffectDeps: true,
            }],
            'react-hooks/rules-of-hooks': 'error',
            // React Compiler rules
            'react-hooks/capitalized-calls': 'error',
            // Deprecated since eslint-plugin-react-hooks v7.1.1. The rule is a no-op.
            'react-hooks/component-hook-factories': 'off',
            'react-hooks/config': 'error',
            'react-hooks/error-boundaries': 'error',
            // Duplicates react-hooks/exhaustive-deps for the effect hooks.
            'react-hooks/exhaustive-effect-dependencies': 'off',
            // This rule is for the fbt internationalization framework.
            'react-hooks/fbt': 'off',
            'react-hooks/gating': 'error',
            'react-hooks/globals': 'error',
            // Duplicates react-hooks/rules-of-hooks.
            'react-hooks/hooks': 'off',
            'react-hooks/immutability': 'error',
            'react-hooks/incompatible-library': 'error',
            // Reports the internal errors of React Compiler.
            'react-hooks/invariant': 'off',
            // Duplicates react-hooks/exhaustive-deps for useMemo() and useCallback().
            'react-hooks/memo-dependencies': 'off',
            // Without React Compiler, it requires useMemo() or useCallback() for each object or function dependency.
            'react-hooks/memoized-effect-dependencies': 'off',
            'react-hooks/no-deriving-state-in-effects': 'error',
            'react-hooks/preserve-manual-memoization': 'error',
            'react-hooks/purity': 'error',
            'react-hooks/refs': 'error',
            // Without React Compiler, suppressions of react-hooks/exhaustive-deps are common.
            'react-hooks/rule-suppression': 'off',
            'react-hooks/set-state-in-effect': 'error',
            'react-hooks/set-state-in-render': 'error',
            'react-hooks/static-components': 'error',
            // The parser reports invalid syntax.
            'react-hooks/syntax': 'off',
            // Reports the syntax that React Compiler does not support yet.
            'react-hooks/todo': 'off',
            'react-hooks/unsupported-syntax': 'error',
            'react-hooks/use-memo': 'error',
            'react-hooks/void-use-memo': 'error',
        },
    } as Linter.Config;
}
