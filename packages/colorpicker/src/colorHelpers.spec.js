
import {convertShortHexToLongHex, parseCSSColorString, parseToHsv, convertColorToAcceptedHex} from './colorHelpers';

describe('convertColorToAcceptedHex', () => {

    const lastValidHSVColor = [10, 10, 10];

    const lastValidHSVColorAsHex = '#1a1717';

    it('should take a named color and return its hex code', () => {
        expect(convertColorToAcceptedHex('aqua', lastValidHSVColor)).toEqual('#00ffff');
    });

    it('should handle named colors whose name is also part of another named color', () => {
        expect(convertColorToAcceptedHex('aquamarine', lastValidHSVColor)).toEqual('#7fffd4');
    });

    it('should accept dodgerblue and convert it to hex', () => {
        expect(convertColorToAcceptedHex('dodgerblue', lastValidHSVColor)).toEqual('#1e90ff');
    })

    it('should handle and rgb string and convert it to a hex string', () => {
        expect(convertColorToAcceptedHex('rgb(255, 0, 255)', lastValidHSVColor)).toEqual('#ff00ff');
    });

    it('should handle a long hex string missing a hash', () => {
        expect(convertColorToAcceptedHex('ff00ff', lastValidHSVColor)).toEqual('#ff00ff');
    });

    it('should handle a short hex string missing a hash', () => {
        expect(convertColorToAcceptedHex('f0f', lastValidHSVColor)).toEqual('#ff00ff');
    });

    it('should handle a complete hex string', () => {
        expect(convertColorToAcceptedHex('f0f', lastValidHSVColor)).toEqual('#ff00ff');
    });

    it('should fallback to last valid HSV color if the string is not valid', () => {
        expect(convertColorToAcceptedHex('poofoo', lastValidHSVColor)).toEqual(lastValidHSVColorAsHex);
    })

    it('should return the hex string without alpha if hex with alpha shorthand is used', () => {
        expect(convertColorToAcceptedHex('#f00f', lastValidHSVColor)).toEqual('#ff0000');
    });

    it('should fall back to last valid HSV color if the string starts with a # but is nonsensical', () => {
        expect(convertColorToAcceptedHex('#poofoo', lastValidHSVColor)).toEqual(lastValidHSVColorAsHex);
    });
});


describe('convertShortHexToLongHex', () => {
    it('should convert fff to #ffffff', () => {
        expect(convertShortHexToLongHex('fff')).toEqual('#ffffff');
    });

    it('should convert #f0f to #ff00ff', () => {
        expect(convertShortHexToLongHex('#f0f')).toEqual('#ff00ff');
    });

    it('should return a long hex as is such as #ff00ff', () => {
        expect(convertShortHexToLongHex('#ff00ff')).toEqual('#ff00ff');
    })

    it('should just return whatever it does not understand', () => {
        expect(convertShortHexToLongHex('hi')).toEqual('hi');
    });

    it('should handle an incomplete hex', () => {
        expect(convertShortHexToLongHex('#f00f')).toEqual('#f00f');
    });

    it('should handle nonsensical hex', () => {
        expect(convertShortHexToLongHex('#p00f00')).toEqual('#p00f00');
    });
});

describe('parseCSSColorString', () => {
    it(`should take an rgb string rbg(255, 0, 255) and output the prefix and arguments`, () => {

        const parsed = parseCSSColorString('rgb(255, 0, 251)');
        expect(parsed.prefix).toEqual('rgb');
        expect(parsed.args[0]).toEqual(255);
        expect(parsed.args[1]).toEqual(0);
        expect(parsed.args[2]).toEqual(251);
    });

    it(`should take an rgb string rbga(255, 0, 255, 0.5) and output the prefix and arguments`, () => {

        const parsed = parseCSSColorString('rgba(255, 0, 251, 0.5)');
        expect(parsed.prefix).toEqual('rgba');
        expect(parsed.args[0]).toEqual(255);
        expect(parsed.args[1]).toEqual(0);
        expect(parsed.args[2]).toEqual(251);
        expect(parsed.args[3]).toEqual(0.5);
    });

    it('should take an hsv string hsv(50,100,100) and output the prefix and arguments', () => {
        const parsed = parseCSSColorString('hsv(50, 100, 90)');
        expect(parsed.prefix).toEqual('hsv');
        expect(parsed.args[0]).toEqual(50);
        expect(parsed.args[1]).toEqual(100);
        expect(parsed.args[2]).toEqual(90);
    });

    it(`should take an hsl string hsl(20, 100, 90) and output the prefix and arguments`, () => {

        const parsed = parseCSSColorString('hsl(20, 100, 90)');
        expect(parsed.prefix).toEqual('hsl');
        expect(parsed.args[0]).toEqual(20);
        expect(parsed.args[1]).toEqual(100);
        expect(parsed.args[2]).toEqual(90);
    });
});

describe('parseToHsv', () => {
    it('should take a hex color string and return an HSV array', () => {
        expect(parseToHsv('#ff00ff')).toEqual([300, 100, 100, 1]);
    });

    it('should take an rgb string and return an HSV array', () => {
        expect(parseToHsv('rgb(255, 0, 255)')).toEqual([300, 100, 100, 1]);
    });

});