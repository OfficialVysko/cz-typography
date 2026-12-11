const FULL_DATE_REGEX = /(\d{1,2})\.[ \t]+(\d{1,2})\.[ \t]+(\d{2,4})\b/g;
const DAY_MONTH_REGEX = /(\d{1,2})\.[ \t]+(\d{1,2})\.(?=[^\p{L}\p{N}]|$)/gu;

// Month names in the nominative and the genitive (`ledna 2025`, `leden 2025`)
const MONTHS = [
    'leden',
    'ledna',
    'únor',
    'února',
    'březen',
    'března',
    'duben',
    'dubna',
    'květen',
    'května',
    'červen',
    'června',
    'červenec',
    'července',
    'srpen',
    'srpna',
    'září',
    'říjen',
    'října',
    'listopad',
    'listopadu',
    'prosinec',
    'prosince',
];
const MONTH_YEAR_REGEX = new RegExp(
    `(?<![\\p{L}\\p{N}])((?:${MONTHS.join('|')}))[ \\t]+(?=\\d{4}(?![\\p{L}\\p{N}]))`,
    'gu',
);

/**
 * Glues date components together with non-breaking spaces.
 *
 * - `5. 12. 2024` → `5.\u00A012.\u00A02024`
 * - `5. 12.` → `5.\u00A012.`
 * - `ledna 2025` → `ledna\u00A02025` (a month name and its year)
 *
 * @param {string} text
 * @returns {string}
 */
export function applyDates(text) {
    return text
        .replace(FULL_DATE_REGEX, '$1.\u00A0$2.\u00A0$3')
        .replace(DAY_MONTH_REGEX, '$1.\u00A0$2.')
        .replace(MONTH_YEAR_REGEX, '$1\u00A0');
}
