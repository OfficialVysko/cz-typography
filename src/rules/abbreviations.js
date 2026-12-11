import {
    COMPOUND_ABBREVIATIONS,
    LEADING_ABBREVIATIONS,
    NUMBER_ABBREVIATIONS,
    TITLES,
} from '../data/abbreviations.js';

// Each abbreviation as written, or capitalised at the start of a sentence
// (`Obr. 2`). Not the `i` flag: with `u` it makes `\p{Lu}` match lowercase too.
function alternation(abbreviations) {
    return abbreviations
        .map((a) => `[${a[0].toLowerCase()}${a[0].toUpperCase()}]${a.slice(1)}`)
        .join('|');
}

// An abbreviation stands alone, not at the end of a longer word (`pes. 5`)
const STANDALONE = '(?<![\\p{L}\\p{N}])';

const TITLE_REGEX = new RegExp(`${STANDALONE}(${alternation(TITLES)})\\.[ \\t]+(?=\\p{Lu})`, 'gu');

const NUMBER_ABBREVIATION_REGEX = new RegExp(
    `${STANDALONE}(${alternation(NUMBER_ABBREVIATIONS)})\\.[ \\t]+(?=\\d)`,
    'gu',
);

const LEADING_ABBREVIATION_REGEX = new RegExp(
    `${STANDALONE}(${alternation(LEADING_ABBREVIATIONS)})\\.[ \\t]+(?=\\S)`,
    'gu',
);

// `s. r. o.`: the parts of the abbreviation stay together
const COMPOUND_REGEX = new RegExp(
    `${STANDALONE}(?:${COMPOUND_ABBREVIATIONS.map((parts) => parts.join('\\.[ \\t\\u00A0]+') + '\\.').join('|')})`,
    'gu',
);

const SECTION_SIGN_REGEX = /(§+)[ \t]+(?=\d)/g;

/**
 * Glues an abbreviation to what it belongs to with a non-breaking space, as
 * https://prirucka.ujc.cas.cz/?id=880 lists them:
 *
 * - a title or rank to the name after it: `Ing. Poliaková`, `p. Čečetková`,
 *   `mjr. Veselý` (the given name may still break from the surname),
 * - an abbreviation of a counted item, and the section sign, to the number
 *   after it: `s. 53`, `č. 9`, `obr. 1`, `§ 23`,
 * - `tj.`, `tzv.` and `tzn.` to the expression after them: `tzv. klikání`.
 *
 * - the parts of a multi-word abbreviation to each other: `s. r. o.`,
 *   `a. s.`, `př. n. l.`
 *
 * Each also matches capitalised at the start of a sentence (`Obr. 2`).
 *
 * @param {string} text
 * @returns {string}
 */
export function applyAbbreviations(text) {
    return text
        .replace(TITLE_REGEX, '$1.\u00A0')
        .replace(NUMBER_ABBREVIATION_REGEX, '$1.\u00A0')
        .replace(LEADING_ABBREVIATION_REGEX, '$1.\u00A0')
        .replace(COMPOUND_REGEX, (match) => match.replace(/[ \t]+/g, '\u00A0'))
        .replace(SECTION_SIGN_REGEX, '$1\u00A0');
}
