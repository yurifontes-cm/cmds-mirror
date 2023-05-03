
import {rgbaToHex} from './convert';
import {hsvaToRgba} from './convert';

export const hsvaToHex = (hsva: {h: number; s: number; v: number; a: number}): string => rgbaToHex(hsvaToRgba(hsva));