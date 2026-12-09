import { describe, expect, it } from 'vitest';
import { fixCzech } from '../src/fixCzech.js';
import { applyAbbreviations } from '../src/rules/abbreviations.js';

const NBSP = '\u00A0';

describe('abbreviations', () => {
    it('glues a title or rank to the name after it', () => {
        expect(applyAbbreviations('Ing. Poliaková')).toBe(`Ing.${NBSP}Poliaková`);
        expect(applyAbbreviations('p. Čečetková')).toBe(`p.${NBSP}Čečetková`);
        expect(applyAbbreviations('mjr. Veselý')).toBe(`mjr.${NBSP}Veselý`);
        expect(applyAbbreviations('prof. MUDr. Jan Novák')).toBe(
            `prof.${NBSP}MUDr.${NBSP}Jan Novák`,
        );
    });

    it('glues an abbreviation of a counted item to its number', () => {
        expect(applyAbbreviations('s. 53, č. 9, obr. 1, tab. 3')).toBe(
            `s.${NBSP}53, č.${NBSP}9, obr.${NBSP}1, tab.${NBSP}3`,
        );
        expect(applyAbbreviations('čl. 6 odst. 1')).toBe(`čl.${NBSP}6 odst.${NBSP}1`);
    });

    it('glues the section sign to its number', () => {
        expect(applyAbbreviations('podle § 23 a §§ 5–7')).toBe(`podle §${NBSP}23 a §§${NBSP}5–7`);
    });

    it('glues tj., tzv. and tzn. to the expression after them', () => {
        expect(applyAbbreviations('tzv. klikání')).toBe(`tzv.${NBSP}klikání`);
        expect(applyAbbreviations('tj. pět dní, tzn. dost')).toBe(
            `tj.${NBSP}pět dní, tzn.${NBSP}dost`,
        );
    });

    it('works at the start of a sentence too', () => {
        expect(applyAbbreviations('Prof. Novák. Obr. 2. Tzv. klikání')).toBe(
            `Prof.${NBSP}Novák. Obr.${NBSP}2. Tzv.${NBSP}klikání`,
        );
    });

    it('leaves alone what only looks like one', () => {
        // A title before a lowercase word
        expect(applyAbbreviations('mjr. ve výslužbě')).toBe('mjr. ve výslužbě');
        // The end of a longer word
        expect(applyAbbreviations('Byl to pes. 5 psů utíkalo.')).toBe('Byl to pes. 5 psů utíkalo.');
    });

    it('is idempotent', () => {
        const once = applyAbbreviations('Ing. Novák, s. 53, § 23, tzv. klikání');
        expect(applyAbbreviations(once)).toBe(once);
    });

    it('integrates through fixCzech', () => {
        expect(fixCzech('Podle čl. 6 odst. 1 písm. b) GDPR píše Ing. Novák na s. 53.')).toBe(
            `Podle čl.${NBSP}6 odst.${NBSP}1 písm. b) GDPR píše Ing.${NBSP}Novák na s.${NBSP}53.`,
        );
    });
});
