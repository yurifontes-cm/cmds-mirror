import {colorStringToRgb} from '@cm-utils/color-string-to-rgb';
import {rgbToString} from '@cm-utils/rgb-to-string';
import {hsvToRgb} from '@cm-utils/hsv-to-rgb';
import {rgbToHsv} from '@cm-utils/rgb-to-hsv';
import {rgbToHex} from '@cm-utils/rgb-to-hex';
import {isColorDark} from '@cm-utils/is-color-dark';
import {namedColorDictionary} from './namedColorDictionary';

export const isValidRGBArray = (rgbArray: number[]) => {
    return rgbArray.filter((c) => !isNaN(c)).length >= 3
}

export const hsvToHex = (hsv: number[]) => {
    const rgb = hsvToRgb(hsv);

    return rgbToHex(rgb);
};

export const convertShortHexToLongHex = (hexString: string) => {

    // handle the case that it is 'fff'
    const hexStringWithHash = hexString.startsWith('#') ? hexString : `#${hexString}`;

    if (hexStringWithHash.length === 7) {
        return hexStringWithHash;
    }

    if (hexStringWithHash.length !== 4) {
        return hexString;
    }


    const [hash, r, g, b] = hexStringWithHash;

    const colorString = `${hash}${r}${r}${g}${g}${b}${b}`;

    return colorString;
}

export const parseCSSColorString = (colorString: string) => {

    const acceptedPrefixes = ['hsv', 'rgb', 'rgba', 'hsl'];

    const [prefix] = colorString.split('(');

    if (!acceptedPrefixes.includes(prefix)) {
        return null;
    }

    const args = colorString.split('(')[1].split(')')[0].split(',').map(Number);

    return {
        prefix,
        args,
    };
}


// rgba or hex to HSV array
export const parseToHsv = (color: string) => {
    const newColor = colorStringToRgb(color);
    const hsv = rgbToHsv(newColor);

    const alpha = newColor.length === 4 ? color[3] : 1;

    hsv.push(alpha as any);

    return hsv;
};

export const toRgbString = (hsv: number[]) => {
    const rgb = hsvToRgb(hsv);

    if (hsv.length === 4) {
        rgb.push(hsv[3]);
    }

    return rgbToString(rgb);
};

export const toRgbStringOnly = (hsv: string[]) => {
    const rgb = hsvToRgb(hsv);

    return rgbToString(rgb);
};


export const hsvEquals = (hsv1: number[], hsv2: number[]) => toRgbString(hsv1) === toRgbString(hsv2);

export const isDark = (hsv: number[]) => {
    const [red, green, blue] = hsvToRgb(hsv);

    return isColorDark({red, green, blue});
};

export const getBackgroundHue = (color: number[]) => {
    return toRgbString([color[0], 100 as any, 100]);
};

export const convertColorToAcceptedHex = (color: string, lastValidHSVColor: number[]) => {

    const namedMatch = namedColorDictionary[color];

    const RGBArray = colorStringToRgb(color);

    const isRGBArray = Array.isArray(RGBArray) && isValidRGBArray(RGBArray);

    const parsedCSSString = parseCSSColorString(color);

    const isValidHexString = isValidRGBArray(colorStringToRgb(`#${color}`));

     // named colour case
     if (namedMatch) {
        return namedMatch;
    }

    // hex without hash case
    if (isValidHexString) {
        return convertShortHexToLongHex(color);
    }

    // rgb case
    if (isRGBArray) {
        const rgbAsHex = rgbToHex(RGBArray);

        const rgbWithNoAlpha = rgbAsHex.slice(0, 7);

        return rgbWithNoAlpha;
    }

    // hsv case
    if (parsedCSSString && parsedCSSString.prefix === 'hsv') {
        return hsvToHex(parsedCSSString.args);
    }

    return hsvToHex(lastValidHSVColor);

}