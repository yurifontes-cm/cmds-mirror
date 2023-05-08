import {hexToRgba, hsvaToHex, hexToHsva, hslStringToHsva, hslaToHsva} from '@cm-utils/hsva-conversion';
import {colorStringToRgb} from '@cm-utils/color-string-to-rgb';
import {rgbToHex as rgbColorToHex} from '@cm-utils/rgb-to-hex';
import {clamp} from '@cm-utils/clamp';
import {Interaction} from './PickerInteractions';
import {AllColors} from './ColorTypes';
import {namedColorDictionary} from './namedColorDictionary';

/**
 * Takes a domNode and returns an array of focusable elements. Excludes disabled, and anything with a negative tabIndex
 * @param domNode HTML Element
 */
export const getFocusableElements = (domNode: HTMLElement) => {
  return Array.from(domNode.querySelectorAll('input, select, textarea, a:not(.is-disabled), button:not([disabled]), [tabindex]:not([disabled]):not([tabindex="-1"]'));
};

export const convertRgbStringToHex = (color: string) => {
  return rgbColorToHex(colorStringToRgb(color));
}

export const convertHSLStringToHex = (color: string) => {
  const colorObject = hslStringToHsva(color);

  const {h, s, v} = colorObject;

  const hexConvertedObject = hsvaToHex({h, s, v, a: 1});

  return hexConvertedObject;

}

export const normalizeColorInput = (color: string): string => {

  if (color === undefined) {
    return color;
  }

  // check if its an rgb string - if it is, parse it, otherwise just return the color
  const parsedRgbColor = color.startsWith('rgb(') && color.trim().endsWith(')') ? convertRgbStringToHex(color) : color;

  const parsedHSLColor = color.startsWith('hsl(') && color.trim().endsWith(')') ? convertHSLStringToHex(parsedRgbColor) : parsedRgbColor

  // check if it exists in our color named dictionary, if it doesn't - return the color
  const parsedDictionaryColor = namedColorDictionary[color.toLowerCase()] || parsedHSLColor;

  return parsedDictionaryColor;

}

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

// Most of the stuff below this comment could probably be extracted as touch utils for things like sliders etc
export const isTouch = (event: MouseEvent | TouchEvent): event is TouchEvent => 'touches' in event;

export const getTouchPoint = (touches: TouchList, touchId: null | number): Touch => {
  // eslint-disable-next-line
  for (let i = 0; i < touches.length; i++) {
    if (touches[i].identifier === touchId) {
      return touches[i];
    }
  }
  return touches[0];
};

export const getParentWindow = (node?: HTMLDivElement | null): Window => {
  return (node && node.ownerDocument.defaultView) || self;
};

export const getRelativePosition = (
  node: HTMLDivElement,
  event: MouseEvent | TouchEvent,
  touchId: null | number
): Interaction => {
  const rect = node.getBoundingClientRect();

  const pointer = isTouch(event) ? getTouchPoint(event.touches, touchId) : (event as MouseEvent);

  return {
    left: clamp((pointer.pageX - (rect.left + getParentWindow(node).pageXOffset)) / rect.width, 0, 1),
    top: clamp((pointer.pageY - (rect.top + getParentWindow(node).pageYOffset)) / rect.height, 0, 1),
  };
};

export const preventDefaultMove = (event: MouseEvent | TouchEvent): void => {
  if (!isTouch(event)) {
    event.preventDefault();
  };
}

export const isInvalid = (event: MouseEvent | TouchEvent, hasTouch: boolean): boolean => {
  return hasTouch && !isTouch(event);
};
