// The lookbehind skips the month of a numeric date (`21. 12.`), whether or not
// the dates rule has glued it to its day yet: it is not an ordinal of the word
// after it. `\d*` covers a match starting inside the month (`2.` in `12.`).
const ORDINAL_REGEX = /(?<!\d\.[ \t\u00A0]+\d*)(\d{1,2})\.[ \t]+(?=\p{Ll})/gu;

/**
 * Glues ordinal numbers to the following word with a non-breaking space.
 * Triggers only when the next character is a Unicode lowercase letter so
 * sentences ending with an ordinal (e.g. `žil v 19. století. Měl…`)
 * are not affected at the sentence boundary. The month of a numeric date
 * is left alone (`21. 12. a dorazí`), since the word after it starts the
 * rest of the sentence.
 *
 * - `1. ledna` → `1.\u00A0ledna`
 * - `25. listopadu 2024` → `25.\u00A0listopadu 2024`
 *
 * @param {string} text
 * @returns {string}
 */
export function applyOrdinals(text) {
    return text.replace(ORDINAL_REGEX, '$1.\u00A0');
}
