import { Linter } from 'eslint';
import jsxA11yPlugin from 'eslint-plugin-jsx-a11y';

export function jsxA11yConfig(): Linter.Config {
    return {
        plugins: {
            'jsx-a11y': jsxA11yPlugin,
        },
        rules: {
            // Deprecated since eslint-plugin-jsx-a11y v6.4.0. Screen readers read emoji.
            'jsx-a11y/accessible-emoji': 'off',
            'jsx-a11y/alt-text': 'error',
            'jsx-a11y/anchor-ambiguous-text': ['error', {
                words: ['click here', 'here', 'link', 'a link', 'learn more'],
            }],
            'jsx-a11y/anchor-has-content': ['error', {
                components: [],
            }],
            'jsx-a11y/anchor-is-valid': ['error', {
                components: [],
                specialLink: [],
                aspects: ['noHref', 'invalidHref', 'preferButton'],
            }],
            'jsx-a11y/aria-activedescendant-has-tabindex': 'error',
            'jsx-a11y/aria-props': 'error',
            'jsx-a11y/aria-proptypes': 'error',
            'jsx-a11y/aria-role': ['error', {
                allowedInvalidRoles: [],
                // eslint-disable-next-line @typescript-eslint/naming-convention -- option name
                ignoreNonDOM: false,
            }],
            'jsx-a11y/aria-unsupported-elements': 'error',
            'jsx-a11y/autocomplete-valid': ['error', {
                inputComponents: [],
            }],
            'jsx-a11y/click-events-have-key-events': 'error',
            // The ignored elements and roles get their labels from other elements,
            // or are checked by jsx-a11y/label-has-associated-control (as in the plugin presets).
            'jsx-a11y/control-has-associated-label': ['error', {
                labelAttributes: [],
                controlComponents: [],
                ignoreElements: ['audio', 'canvas', 'embed', 'input', 'textarea', 'tr', 'video'],
                ignoreRoles: [
                    'grid',
                    'listbox',
                    'menu',
                    'menubar',
                    'radiogroup',
                    'row',
                    'tablist',
                    'toolbar',
                    'tree',
                    'treegrid',
                ],
                depth: 2,
            }],
            'jsx-a11y/heading-has-content': ['error', {
                components: [],
            }],
            'jsx-a11y/html-has-lang': 'error',
            'jsx-a11y/iframe-has-title': 'error',
            'jsx-a11y/img-redundant-alt': ['error', {
                components: [],
                words: [],
            }],
            'jsx-a11y/interactive-supports-focus': ['error', {
                tabbable: [],
            }],
            // The `both` assertion requires a nested control with a matching `htmlFor`, which is not common.
            'jsx-a11y/label-has-associated-control': ['error', {
                labelComponents: [],
                labelAttributes: [],
                controlComponents: [],
                assert: 'either',
                depth: 2,
            }],
            // Deprecated since eslint-plugin-jsx-a11y v6.1.0. Use `jsx-a11y/label-has-associated-control`.
            'jsx-a11y/label-has-for': 'off',
            'jsx-a11y/lang': 'error',
            'jsx-a11y/media-has-caption': ['error', {
                audio: [],
                video: [],
                track: [],
            }],
            'jsx-a11y/mouse-events-have-key-events': ['error', {
                hoverInHandlers: ['onMouseOver', 'onMouseEnter', 'onPointerOver', 'onPointerEnter'],
                hoverOutHandlers: ['onMouseOut', 'onMouseLeave', 'onPointerOut', 'onPointerLeave'],
            }],
            'jsx-a11y/no-access-key': 'error',
            'jsx-a11y/no-aria-hidden-on-focusable': 'error',
            'jsx-a11y/no-autofocus': ['error', {
                // eslint-disable-next-line @typescript-eslint/naming-convention -- option name
                ignoreNonDOM: false,
            }],
            'jsx-a11y/no-distracting-elements': 'error',
            'jsx-a11y/no-interactive-element-to-noninteractive-role': 'error',
            'jsx-a11y/no-noninteractive-element-interactions': 'error',
            'jsx-a11y/no-noninteractive-element-to-interactive-role': 'error',
            'jsx-a11y/no-noninteractive-tabindex': 'error',
            // Deprecated since eslint-plugin-jsx-a11y v6.5.0. The onBlur() handler is worse for accessibility.
            'jsx-a11y/no-onchange': 'off',
            'jsx-a11y/no-redundant-roles': ['error', {
                nav: [],
            }],
            'jsx-a11y/no-static-element-interactions': 'error',
            'jsx-a11y/prefer-tag-over-role': 'error',
            'jsx-a11y/role-has-required-aria-props': 'error',
            'jsx-a11y/role-supports-aria-props': 'error',
            'jsx-a11y/scope': 'error',
            'jsx-a11y/tabindex-no-positive': 'error',
        },
    };
}
