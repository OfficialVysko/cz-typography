import { describe, expect, it } from 'vitest';
import { fixCzech } from '../src/fixCzech.js';
import { applyUnits } from '../src/rules/units.js';

const NBSP = '\u00A0';

describe('units', () => {
    it('glues common length/weight units to numbers', () => {
        expect(applyUnits('5 km')).toBe(`5${NBSP}km`);
        expect(applyUnits('100 cm')).toBe(`100${NBSP}cm`);
        expect(applyUnits('80 kg')).toBe(`80${NBSP}kg`);
        expect(applyUnits('500 ml')).toBe(`500${NBSP}ml`);
    });

    it('glues temperature with the degree sign', () => {
        expect(applyUnits('30 °C')).toBe(`30${NBSP}°C`);
        expect(applyUnits('100 °F')).toBe(`100${NBSP}°F`);
    });

    it('glues currency units', () => {
        expect(applyUnits('100 Kč')).toBe(`100${NBSP}Kč`);
        expect(applyUnits('5 €')).toBe(`5${NBSP}€`);
        expect(applyUnits('20 $')).toBe(`20${NBSP}$`);
        expect(applyUnits('15 EUR')).toBe(`15${NBSP}EUR`);
        expect(applyUnits('100 CZK')).toBe(`100${NBSP}CZK`);
    });

    it('glues electrical units including Ω', () => {
        expect(applyUnits('230 V')).toBe(`230${NBSP}V`);
        expect(applyUnits('5 A.')).toBe(`5${NBSP}A.`);
        expect(applyUnits('10 W')).toBe(`10${NBSP}W`);
        expect(applyUnits('1.5 kW')).toBe(`1.5${NBSP}kW`);
        expect(applyUnits('100 Ω')).toBe(`100${NBSP}Ω`);
    });

    it('respects unit ordering – longer units win', () => {
        expect(applyUnits('1.5 kWh')).toBe(`1.5${NBSP}kWh`);
        expect(applyUnits('120 km/h')).toBe(`120${NBSP}km/h`);
        expect(applyUnits('15 m/s')).toBe(`15${NBSP}m/s`);
    });

    it('glues g, m, l and t mid-sentence, as none of them is a Czech word', () => {
        expect(applyUnits('5 g cukru')).toBe(`5${NBSP}g cukru`);
        expect(applyUnits('5 m něco')).toBe(`5${NBSP}m něco`);
        expect(applyUnits('2 l vody')).toBe(`2${NBSP}l vody`);
        expect(applyUnits('3 t písku')).toBe(`3${NBSP}t písku`);
    });

    it('does not match strict single-letter units mid-sentence', () => {
        expect(applyUnits('3 s pepřem')).toBe('3 s pepřem');
        expect(applyUnits('5 K později')).toBe('5 K později');
    });

    it('matches strict single-letter units before punctuation or end', () => {
        expect(applyUnits('5 m.')).toBe(`5${NBSP}m.`);
        expect(applyUnits('5 g,')).toBe(`5${NBSP}g,`);
        expect(applyUnits('Hmotnost: 5 g')).toBe(`Hmotnost: 5${NBSP}g`);
    });

    it('does not match digit-prefix as part of a longer word', () => {
        expect(applyUnits('5 kmh')).toBe('5 kmh');
        expect(applyUnits('5 mGB')).toBe('5 mGB');
        expect(applyUnits('5 mužů')).toBe('5 mužů');
        expect(applyUnits('3 góly')).toBe('3 góly');
    });

    it('handles percent and per mille', () => {
        expect(applyUnits('25 %')).toBe(`25${NBSP}%`);
        expect(applyUnits('0.5 ‰')).toBe(`0.5${NBSP}‰`);
    });

    it('is idempotent', () => {
        const once = applyUnits('5 km a 30 °C');
        const twice = applyUnits(once);
        expect(twice).toBe(once);
    });

    it('integrates through fixCzech', () => {
        expect(fixCzech('Cestoval 5 km do 30 °C.')).toBe(`Cestoval 5${NBSP}km do 30${NBSP}°C.`);
        expect(fixCzech('Do 2 l vody dejte 5 g soli a míchejte 30 s.')).toBe(
            `Do 2${NBSP}l vody dejte 5${NBSP}g soli a${NBSP}míchejte 30${NBSP}s.`,
        );
    });
});

describe('powers and extra units', () => {
    it('glues area and volume units', () => {
        expect(applyUnits('plocha 100 m²')).toBe(`plocha 100${NBSP}m²`);
        expect(applyUnits('objem 5 m³ a 3 km²')).toBe(`objem 5${NBSP}m³ a 3${NBSP}km²`);
        expect(applyUnits('2 cm³')).toBe(`2${NBSP}cm³`);
    });

    it('glues ha, h, kcal and l/100 km', () => {
        expect(applyUnits('3 ha')).toBe(`3${NBSP}ha`);
        expect(applyUnits('po 2 h')).toBe(`po 2${NBSP}h`);
        expect(applyUnits('200 kcal')).toBe(`200${NBSP}kcal`);
        expect(applyUnits('spotřeba 7 l/100 km')).toBe(`spotřeba 7${NBSP}l/100${NBSP}km`);
    });

    it('does not touch words that start with those letters', () => {
        expect(applyUnits('3 hal')).toBe('3 hal');
        expect(applyUnits('2 hodiny')).toBe('2 hodiny');
        expect(applyUnits('5 haléřů')).toBe('5 haléřů');
    });
});
