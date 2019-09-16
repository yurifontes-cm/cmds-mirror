import {colorStringToRgb} from '@cm-utils/color-string-to-rgb';
import {rgbToString} from '@cm-utils/rgb-to-string';
import {hsvToRgb} from '@cm-utils/hsv-to-rgb';
import {rgbToHsv} from '@cm-utils/rgb-to-hsv';
import {rgbToHex} from '@cm-utils/rgb-to-hex';
import {isColorDark} from '@cm-utils/is-color-dark';

// rgba or hex to HSV array
export const parseToHsv = (color: string) => {
    const newColor = colorStringToRgb(color);
    const hsv = rgbToHsv(newColor);

    const alpha = newColor.length === 4 ? color[3] : 1;

    hsv.push(alpha as any);

    return hsv;
};

export const toRgbString = (hsv: string[]) => {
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

export const hsvToHex = (hsv: string[]) => {
    const rgb = hsvToRgb(hsv);

    return rgbToHex(rgb);
};

export const hsvEquals = (hsv1: string[], hsv2: string[]) => toRgbString(hsv1) === toRgbString(hsv2);

export const isDark = (hsv: string[]) => {
    const [red, green, blue] = hsvToRgb(hsv);

    return isColorDark({red, green, blue});
};

export const getBackgroundHue = (color: string) => {
    return toRgbString([color[0], 100 as any, 100]);
};
