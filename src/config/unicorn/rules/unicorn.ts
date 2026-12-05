import {
    UnicornPreventAbbreviationReplacements,
    UnicornPreventAbbreviations,
    unicornPreventAbbreviations as unicornPreventAbbreviationsDefaults,
} from '@perfective/eslint-config/unicorn';

/**
 * Adds React-specific abbreviations for the `unicorn/name-replacements` rule
 * (previously `unicorn/prevent-abbreviations`).
 */
export function unicornPreventAbbreviations(
    replacements: UnicornPreventAbbreviationReplacements = {},
    options: Partial<Pick<UnicornPreventAbbreviations, 'checkProperties'>> = {},
): UnicornPreventAbbreviations {
    return unicornPreventAbbreviationsDefaults({
        prop: false,
        props: false,
        ref: false,
        refs: false,
        ...replacements,
    }, options);
}
