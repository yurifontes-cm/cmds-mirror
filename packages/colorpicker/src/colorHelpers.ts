import {colorStringToRgb} from '@cm-utils/color-string-to-rgb';
import {rgbToString} from '@cm-utils/rgb-to-string';
import {hsvToRgb} from '@cm-utils/hsv-to-rgb';
import {rgbToHsv} from '@cm-utils/rgb-to-hsv';
import {rgbToHex} from '@cm-utils/rgb-to-hex';
import {isColorDark} from '@cm-utils/is-color-dark';


export const parseCSSColorString = (colorString: string) => {

    const acceptedPrefixes = ['hsv', 'rgb', 'rgba'];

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

export const hsvToHex = (hsv: number[]) => {
    const rgb = hsvToRgb(hsv);

    return rgbToHex(rgb);
};

export const hsvEquals = (hsv1: number[], hsv2: number[]) => toRgbString(hsv1) === toRgbString(hsv2);

export const isDark = (hsv: number[]) => {
    const [red, green, blue] = hsvToRgb(hsv);

    return isColorDark({red, green, blue});
};

export const getBackgroundHue = (color: number[]) => {
    return toRgbString([color[0], 100 as any, 100]);
};
