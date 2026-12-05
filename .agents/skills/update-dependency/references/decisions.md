# Rule decisions: conventions distilled from the history

Use this guide to decide how a dependency update changes the configuration.
Look for precedent first: `git log --format='%h %s%n%b' -- src/config/<plugin>`
and `git log -S"'<rule>'" -- src` show how similar rules were handled.
Commits before `db7f555` kept the plugin configs in `src/rules/` (and earlier in `rules/`),
so search the whole history (`git log --format='%h %s%n%b'`) for older precedent.
When neither this guide nor the history settles a decision, report it as **NEEDS HUMAN**.

## New rules

The default is to **enable** a new rule.
Every update commit with new rules enabled all of them
(for example `0f27136`, `9e3ec11`, `a9ebe92`, `4afead5`, `e77ca60`, and `ce07db4`).

- Severity follows fixability:
  `'warn'` when the rule has an autofix (`meta.fixable`),
  `'error'` when it does not (suggestions do not count as a fix).
  Mark a rule with suggestions `[suggestions]` in `index.adoc`.
  History: `react/jsx-no-leaked-render` was enabled as a warning (`b2d7fc3`);
  the `react-hooks` v7 rules were enabled as errors (`0f27136`).
- A fixer counts only when it is active with the configured options.
  Check the rule's `meta.schema`, its defaults, and its docs before changing the severity.
  When the fixer is not active, the `index.adoc` row has no `[fixable]` note,
  and a `2+|` comment row says why the fixer is not active
  (history: `react/destructuring-assignment`, `react-hooks/exhaustive-deps`).
  The React Compiler rules of `react-hooks` set `meta.fixable`, but only give suggestions:
  they are errors with the `[suggestions]` note.
  A rule whose fix covers only some cases is partially fixable and may be either severity;
  mark it `[partially fixable]` (instead of `[fixable]`) in `index.adoc`.
- Write every option explicitly, including the options left at their default values,
  so the configuration shows the full behavior
  and a change in the plugin's defaults does not change the configuration silently.
- Start with the strictest value of every option,
  even when it is not the default or the value the plugin recommends.
  This applies to the options of configured rules too
  (history: `react/no-unsafe` `checkAliases`, `react-hooks/exhaustive-deps` `requireExplicitEffectDeps`).
  Relax an option only for a stated reason, in a comment above it.
- Disable a new rule (`'off'` with a comment explaining why) when:
    - it duplicates a rule that is already enabled, in this config or in `@perfective/eslint-config`;
    - it is a formatting rule that `@stylistic` provides (the base config enables the `@stylistic` rule);
    - it applies only to code that this config does not target
      (for example `// This rule is for PropTypes users`);
    - it is experimental or has a known bug.
- Keep the result coherent across plugins and with the base config.
  When several plugins provide the same check, enable one and point the others to it in a comment.

## Changed rules

- A rule gained an autofix: change `'error'` to `'warn'`,
  unless the fixer is opt-in or partial.
- A rule lost its autofix: change `'warn'` to `'error'`.
- New options: set them explicitly, starting with the strictest value (see "New rules").
  A stricter value than the old behavior is a newly enabled check: list it in the commit body.
  Compare the release notes and the `meta.schema` keys of every rule the update touches with its configured options.
- A renamed rule: rename the entry and its `index.adoc` row in the same commit.

## Deprecated rules

Follow "Rule configuration conventions" in `AGENTS.md`:
turn a deprecated rule `'off'`, also when it has no replacement, and keep its options.

- Add a comment above the rule with the version and the replacement or the reason, for example
  `// Deprecated since eslint-plugin-react v7.32.0. Use `react/sort-default-props`.`
  (history: `4afead5`, `src/config/react/jsx.ts`;
  `jsx-a11y/accessible-emoji` and `jsx-a11y/no-onchange` have no replacement).
- A rule deprecated in favor of a `@stylistic` rule is `'off'`,
  with the comment `// Deprecated. Use https://eslint.style/rules/jsx/<rule>.`,
  because the base config enables the `@stylistic` replacement
  (history: `f70c66e` "Replace eslint-config-react rules with @stylistic/eslint-plugin-jsx").
- When the replacement belongs to the same plugin, enable it in the same commit,
  with options that report the same code,
  and turn the deprecated rule `'off'`, so the same code is not reported twice
  (history: `4afead5` enabled `react/sort-default-props` and disabled `react/jsx-sort-default-props`).
- Mark the `index.adoc` row as deprecated
  (the `[deprecated]` note instead of the preset, the "Off" severity,
  and a `2+|` comment row with the replacement),
  and update the replacement's row.
- When the replacement cannot reproduce the deprecated rule's options,
  or belongs to a plugin this config does not require, report it as **NEEDS HUMAN**.
- List both changes in the commit body,
  so the migration guide can tell consumers to move their overrides to the replacement rule.

## Removed rules

When a plugin removes a rule, remove its entry from the config, its comment, and its `index.adoc` row.
List the removal in the commit body; it goes into the CHANGELOG at the next release.

## Plugins and peer dependencies

- The React plugins and `globals` are `peerDependencies` with a `^` range,
  pinned exactly in `devDependencies`. Move both together, with `package-lock.json`.
- A new plugin version that supports a new ESLint version is worth stating in the commit body
  (history: `0d85afb` "Required for ESLint 9 support", `eb2905d`).
- An unmaintained plugin is removed only by the maintainer
  (history: `fa8f4e8` removed `eslint-plugin-react-hooks-ssr`): report it as **NEEDS HUMAN**.
- A new optional plugin gets its own sub-path export (see "Sub-path exports" in `AGENTS.md`),
  like `testing-library`.
- A peer dependency added, removed, or bumped by a major version needs maintainer approval (**NEEDS HUMAN**).
  A major plugin update is an `Upgrade` commit (history: `0f27136` `eslint-plugin-react-hooks` v7).

## `@perfective/eslint-config` updates

- Its update brings `eslint`, `typescript-eslint`, and the base plugins.
  Move the matching pinned `devDependencies` to the versions it expects in the same commit.
- Check its `CHANGELOG.adoc` and `MIGRATION_GUIDE.adoc` for moved or removed exports:
  this package imports the shared globs and the rule-option builders from it
  (history: `e7bbb3e` removed the re-exports of `@perfective/eslint-config`).
- Check the base rules that `perfectiveEslintReactConfig()` overrides
  (history: `7c7d760` "Override `@stylistic/ts/indent` rule").

## Supported TypeScript and Node.js versions

- typescript-eslint releases state the supported TypeScript range.
  Do not update `typescript` beyond it.
  The CHANGELOG records "_Supports TypeScript vX.Y_" for such updates.
- Dropping a Node.js version is a maintainer decision (**NEEDS HUMAN**).

## Configuration section of the report

The report has a **Configuration** section when the update changes rules or their options:

- The option changes and the behavior changes from the notes.
- The files in this repository that the changes affect: `src/config/<plugin>` and its `index.adoc`.
- For each change, whether this update applied it, or what work remains.
- The checks that the config no longer enforces, when a rule is removed or turned off.

If the update changes no rules and no options, the report does not need this section.

## The `help wanted` label

Add `help wanted` when the verdict is **NEEDS HUMAN**.
Remove it only when the verdict is not **NEEDS HUMAN**
and every outstanding maintainer decision on the PR is settled.
A Cursor finding still waits when its thread is open
and the newest trusted comment has **NEEDS HUMAN**,
or when the finding has no reply that settles it.
If you cannot confirm that those threads are settled, keep the label.
Renovate does not add this label in this repository (`renovate.json` adds `dependencies` only).

Use exactly one of these commands, with single quotes:

```bash
gh pr edit <number> --add-label 'help wanted'
gh pr edit <number> --remove-label 'help wanted'
```

On a PR that Claude opens in the same run, add the label with `gh pr create --label 'help wanted'`.
The workflows allow only these commands.

## Commit message

```text
Update eslint-plugin-react to v7.34.1

- Enable `react/checked-requires-onchange-or-readonly` as an error.
- Enable `react/<rule>` as a warning.
- Change the `react/<rule>` rule severity to a warning, as a fixer is now available.
- Disable the deprecated `react/<rule>` rule (since v7.34.0; replaced by `react/<other-rule>`).
- Enable `react/<other-rule>` as an error.
- Remove the `react/<rule>` rule (removed in v7.34.0).
```

- The subject verb follows the dependency's SemVer level: `Patch` / `Update` / `Upgrade`.
- Every rule change is its own list item. Never group several rules in one item.
- A removed rule states the plugin version that removed it;
  a deprecated rule states the version that deprecated it and its replacement, when there is one.
- The subject has no backticks: `Patch eslint-plugin-react-perf to v3.3.3`,
  not ``Patch `eslint-plugin-react-perf` to v3.3.3``.
- In the body, wrap rule and package names in backticks.
- A body may also give the reason for the update (for example `Required for ESLint 9 support`).

## CHANGELOG and MIGRATION_GUIDE phrasing (used by `prepare-release`)

`CHANGELOG.adoc` uses past tense, one bullet per dependency, with nested bullets per rule:

```asciidoc
* Upgraded `eslint-plugin-react-hooks` to `7.0.1`:
** Enabled the `link:{eslint-react-hooks-rules}/purity[react-hooks/purity]` rule as an error.
** Enabled the `link:{eslint-react-hooks-rules}/refs[react-hooks/refs]` rule as an error.
+
* Patched `eslint-plugin-react-perf` to `3.3.3`.
```

Rule links use the attributes defined at the top of `CHANGELOG.adoc`
(`{eslint-react-rules}`, `{eslint-react-hooks-rules}`, `{eslint-jsx-a11y-rules}`, ...);
add a missing attribute there (for example, for `react-perf`).
Separate dependency bullets with a `+` line when they have nested bullets.
Breaking changes are in bold.

For a minor release, `MIGRATION_GUIDE.adoc` gets a ``== From `vA.B.0` to `vX.Y.0` `` section.
The section has a "Disable and gradually enable new rules in the `eslint.config.js`" step:
a `perfectiveEslintReactConfig([...])` example that turns `'off'` every newly enabled rule
(see "From `v0.17.0` to `v0.18.0`").
API changes get their own step with before/after code (see "From `v0.16.0` to `v0.17.0`").
