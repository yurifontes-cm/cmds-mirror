import {hexToRgba, hsvaToHex, hslStringToHsva} from '@cm-utils/hsva-conversion';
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
    return Array.from(
        domNode.querySelectorAll(
            'input, select, textarea, a:not(.is-disabled), button:not([disabled]), [tabindex]:not([disabled]):not([tabindex="-1"]'
        )
    );
};

export const convertRgbStringToHex = (color: string) => {
    return rgbColorToHex(colorStringToRgb(color));
};

export const convertHSLStringToHex = (color: string) => {
    const colorObject = hslStringToHsva(color);

    const {h, s, v} = colorObject;

    const hexConvertedObject = hsvaToHex({h, s, v, a: 1});

    return hexConvertedObject;
};

export const normalizeColorInput = (color: string): string => {
    if (color === undefined) {
        return color;
    }

    // check if its an rgb string - if it is, parse it, otherwise just return the color
    const parsedRgbColor =
        color.startsWith('rgb(') && color.trim().endsWith(')') ? convertRgbStringToHex(color) : color;

    const parsedHSLColor =
        color.startsWith('hsl(') && color.trim().endsWith(')') ? convertHSLStringToHex(parsedRgbColor) : parsedRgbColor;

    // check if it exists in our color named dictionary, if it doesn't - return the color
    const parsedDictionaryColor = namedColorDictionary[color.toLowerCase()] || parsedHSLColor;

    return parsedDictionaryColor;
};

export const equalColorObjects = (first: AllColors, second: AllColors): boolean => {
    if (first === second) {
        return true;
    }

    for (const prop in first) {
        if (
            (first as unknown as Record<string, number>)[prop] !== (second as unknown as Record<string, number>)[prop]
        ) {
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
    }
};

export const isInvalid = (event: MouseEvent | TouchEvent, hasTouch: boolean): boolean => {
    return hasTouch && !isTouch(event);
};

export const getViewportData = (
    popupElement: HTMLElement,
    triggerElement: HTMLElement,
    buffers = {top: 24, bottom: 48, left: 0, right: 0}
) => {
    const popupDimensions = popupElement.getBoundingClientRect();

    const triggerDimensions = triggerElement.getBoundingClientRect();

    const {top: triggerTop, left: triggerLeft, right: triggerRight, height: triggerHeight} = triggerDimensions;

    const {height: popupHeight, width: popupWidth} = popupDimensions;

    const viewportHeight = window.innerHeight;

    const viewportWidth = window.innerWidth;

    // the available space needed to render upward
    const pixelsRequiredToOpenTop = triggerTop - popupHeight + buffers.top;

    // available space needed to render downward
    const pixelsRequiredToOpenBottom = triggerTop + popupHeight + buffers.bottom;

    // the available space needed to render in the left direction
    const pixelsRequiredToOpenLeft = triggerRight - popupWidth + buffers.left;

    // the available space needed to render in the right direction
    const pixelsRequiredToOpenRight = triggerLeft + popupWidth + buffers.right;

    const hasSpaceRight = pixelsRequiredToOpenRight < viewportWidth;

    const hasSpaceTop = pixelsRequiredToOpenTop > 0;

    const hasSpaceLeft = pixelsRequiredToOpenLeft > 0;

    const hasSpaceBottom = pixelsRequiredToOpenBottom <= viewportHeight;

    const viewportDetails = {
        hasSpaceTop,
        hasSpaceRight,
        hasSpaceBottom,
        hasSpaceLeft,
        triggerTop,
        triggerLeft,
        triggerHeight,
        popupWidth,
        popupHeight,
        pixelsRequiredToOpenTop,
        pixelsRequiredToOpenBottom,
        pixelsRequiredToOpenLeft,
        pixelsRequiredToOpenRight,
        viewportWidth,
        viewportHeight,
    };

    return viewportDetails;
};

export const hexToHexAlpha = (color: string, percentage: number): string => {
    const decimal = `0${Math.round(255 * (percentage / 100)).toString(16)}`.slice(-2).toUpperCase();

    const value = color + decimal;

    return value.toLowerCase();
};

interface GetColorOutputProps {
    outputType: 'hex' | 'hexalpha';
    hex: string;
    opacity?: number;
}

export const getColorOutput = ({hex, opacity = 100, outputType = 'hex'}: GetColorOutputProps) => {
    if (outputType === 'hexalpha' && hex.length === 7) {
        return hexToHexAlpha(hex, opacity);
    }

    return hex;
};

export const getViewportDirection = (
    popupElement: HTMLElement | null,
    triggerElement: HTMLElement | null,
    collisionBuffer = 48
) => {
    if (!popupElement || !triggerElement) {
        return null;
    }

    const boundingClientRect = popupElement.getBoundingClientRect();

    const pickerDimensions = triggerElement.getBoundingClientRect();

    const {height} = boundingClientRect;

    const {top: colorPickerTop} = pickerDimensions;

    const viewportBottom = window.innerHeight;

    const availableSpaceTop = colorPickerTop - height + collisionBuffer;

    const availableSpaceBottom = colorPickerTop + height + collisionBuffer;

    const isOutOfBoundsTop = availableSpaceTop < 0;

    const isOutOfBoundsBottom = viewportBottom < availableSpaceBottom;

    const shouldOpenBottom = (isOutOfBoundsTop && isOutOfBoundsBottom) || !isOutOfBoundsBottom;

    const direction = shouldOpenBottom ? 'bottom' : 'top';

    return direction;
};
