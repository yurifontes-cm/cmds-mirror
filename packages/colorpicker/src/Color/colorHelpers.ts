import {hexToRgba} from '@cm-utils/hsva-conversion';
import {AllColors} from './ColorTypes';

export const equalColorObjects = (first: AllColors, second: AllColors): boolean => {
  if (first === second) {
    return true;
  }

  for (const prop in first) {
    if (((first as unknown) as Record<string, number>)[prop] !== ((second as unknown) as Record<string, number>)[prop]) {
      return false;
    }
  }

  return true;
};

export const equalColorString = (first: string, second: string): boolean => {
  return first.replace(/\s/g, '') === second.replace(/\s/g, '');
};

export const isEqualHex = (first: string, second: string): boolean => {
  if (first.toLowerCase() === second.toLowerCase()) {
    return true;
  }

  return equalColorObjects(hexToRgba(first), hexToRgba(second));
};

