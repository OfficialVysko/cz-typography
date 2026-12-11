import { describe, expect, it } from 'vitest';
import { fixCzech } from '../src/fixCzech.js';

const NBSP = ' ';

// Sentences hitting every rule. The rules may only turn a space into a
// non-breaking one, nothing else.
const CORPUS = [
    'Šel jsem k lesu a v lese potkal s medvědem.',
    'Ing. Jan Novák, Ph.D. koupil 5 kg jablek za 1 250 Kč.',
    'Dne 21. 12. 2024 a 5. ledna 2025 přijede Karel IV. s 3 psy.',
    'Podle čl. 6 odst. 1 a § 23 platí tzv. klikání, tj. kliknutí.',
    'Firma Foo s. r. o. a Bar a. s. vznikla 50 let př. n. l.',
    'Byt má 100 m² a 3 m³, spotřeba 7 l/100 km, 200 kcal, 2 h.',
    'Teplota 30 °C, vlhkost 25 %, rychlost 90 km/h, 5 mužů a 3 góly.',
    'Žil v 19. století. Měl 2 děti. Byl to J. K. Rowling.',
    'Od ledna 2025 do září 2026 stojí 10 000 EUR.',
    '',
    '   ',
    'Bez zvláštností.',
];

describe('invariants', () => {
    it.each(CORPUS)('only changes spaces: %j', (sentence) => {
        const fixed = fixCzech(sentence);
        expect(fixed.replaceAll(NBSP, ' ')).toBe(sentence);
    });

    it.each(CORPUS)('is idempotent: %j', (sentence) => {
        const once = fixCzech(sentence);
        expect(fixCzech(once)).toBe(once);
    });

    it('every rule alone keeps the invariants', () => {
        const rules = [
            'prepositions',
            'units',
            'initials',
            'abbreviations',
            'dates',
            'ordinals',
            'roman',
            'thousands',
        ];
        const text = CORPUS.join(' ');
        for (const rule of rules) {
            const only = Object.fromEntries(rules.map((r) => [r, r === rule]));
            const fixed = fixCzech(text, only);
            expect(fixed.replaceAll(NBSP, ' ')).toBe(text);
            expect(fixCzech(fixed, only)).toBe(fixed);
        }
    });
});
