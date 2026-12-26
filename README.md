# Perfective ESLint Config for React

`@perfective/eslint-config-react` provides
a [shareable ESLint configuration](https://eslint.org/docs/latest/extend/shareable-configs)
for [React](https://react.dev) development.

`@perfective/eslint-config-react` adds the following ESLint plugins to the
[`@perfective/eslint-config`](https://www.npmjs.com/package/@perfective/eslint-config) configuration:

- [`eslint-plugin-react`](https://github.com/jsx-eslint/eslint-plugin-react);
- [`eslint-plugin-react-hooks`](https://www.npmjs.com/package/eslint-plugin-react-hooks);
- [`eslint-plugin-react-perf`](https://github.com/cvazac/eslint-plugin-react-perf);
- [`eslint-plugin-jsx-a11y`](https://github.com/jsx-eslint/eslint-plugin-jsx-a11y).

## Setup

1. Install `@perfective/eslint-config-react`:

    ```bash
    npm install --save-dev @perfective/eslint-config-react
    ```

    Required peer dependencies are installed automatically.
    `eslint-plugin-react` and `eslint-plugin-jsx-a11y` do not declare ESLint v10 support,
    so `npm install` can fail with `ERESOLVE`.
    Override the `eslint` peer of those two plugins to `^10.17.0`.
    Use a literal range: `"$eslint"` works only when `eslint` is a direct dependency.
    `npm install --force` also works for that one command;
    a later install needs `--force` again.

2. Import `perfectiveEslintReactConfig` into `eslint.config.js`:

    ```javascript
    import { perfectiveEslintReactConfig } from '@perfective/eslint-config-react';

    export default perfectiveEslintReactConfig();
    ```

3. _Optional:_ Install optional peer dependencies to add tool-specific linting rules.

    ```bash
    npm install --save-dev \
        eslint-plugin-cypress \
        eslint-plugin-jest \
        eslint-plugin-jest-dom \
        eslint-plugin-rxjs-x \
        eslint-plugin-testing-library
    ```

    Import configurations into `eslint.config.js`.

    ```javascript
    import { perfectiveEslintReactConfig } from '@perfective/eslint-config-react';

    // Optional dependencies.
    import { cypressConfig } from '@perfective/eslint-config/cypress';
    import { jestConfig, jestTypescriptConfig } from '@perfective/eslint-config/jest';
    import { jestDomConfig } from '@perfective/eslint-config/jest-dom';
    import { rxjsConfig } from '@perfective/eslint-config/rxjs';
    import { testingLibraryConfig } from '@perfective/eslint-config-react/testing-library';

    export default perfectiveEslintReactConfig([
        cypressConfig,
        jestConfig,
        jestTypescriptConfig,
        jestDomConfig,
        rxjsConfig,
        testingLibraryConfig,
    ]);
    ```

    > **Note:** `*.d.ts` files and `dist` directories are ignored by the configuration.
    > `node_modules` and dot-files are ignored by ESLint.
    > If more directories or file types need to be ignored,
    > add a config with the `ignores` key
    > (see [Ignore Files](https://eslint.org/docs/latest/use/configure/ignore)).

Read the [full documentation](https://github.com/perfective/eslint-config-react/blob/main/README.adoc)
in the repository.
