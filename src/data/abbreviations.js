/**
 * Abbreviated titles and ranks written before a person's name (`Ing. Poliaková`,
 * `p. Čečetková`, `mjr. Veselý`), without their dot.
 *
 * Source: https://prirucka.ujc.cas.cz/?id=880
 *
 * @type {readonly string[]}
 */
export const TITLES = Object.freeze([
    'Bc',
    'BcA',
    'Ing',
    'arch',
    'Mgr',
    'MgA',
    'MUDr',
    'MDDr',
    'MVDr',
    'JUDr',
    'PhDr',
    'RNDr',
    'PharmDr',
    'PaedDr',
    'ThDr',
    'ThLic',
    'ThMgr',
    'Dr',
    'doc',
    'prof',
    'p',
    'sl',
    'gen',
    'plk',
    'pplk',
    'mjr',
    'kpt',
]);

/**
 * Abbreviations of a counted item written before its number (`s. 53`, `č. 9`,
 * `obr. 1`, `tab. 3`), without their dot.
 *
 * Source: https://prirucka.ujc.cas.cz/?id=880
 *
 * @type {readonly string[]}
 */
export const NUMBER_ABBREVIATIONS = Object.freeze([
    'č',
    'čl',
    'kap',
    'obr',
    'odst',
    'příl',
    's',
    'str',
    'tab',
]);

/**
 * Abbreviations that belong to the expression right after them (`tzv. klikání`),
 * without their dot.
 *
 * Source: https://prirucka.ujc.cas.cz/?id=880
 *
 * @type {readonly string[]}
 */
export const LEADING_ABBREVIATIONS = Object.freeze(['tj', 'tzv', 'tzn']);

/**
 * Abbreviations of several words that must not break apart (`s. r. o.`), each
 * as the list of its parts without their dots. Longer ones first.
 *
 * Source: https://prirucka.ujc.cas.cz/?id=880
 *
 * @type {readonly (readonly string[])[]}
 */
export const COMPOUND_ABBREVIATIONS = Object.freeze([
    Object.freeze(['př', 'n', 'l']),
    Object.freeze(['v', 'o', 's']),
    Object.freeze(['s', 'r', 'o']),
    Object.freeze(['k', 's']),
    Object.freeze(['a', 's']),
    Object.freeze(['n', 'l']),
]);
