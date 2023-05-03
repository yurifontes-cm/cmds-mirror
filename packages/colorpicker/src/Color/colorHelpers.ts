import {hexToRgba} from '@cm-utils/hsva-conversion';
import {clamp} from '@cm-utils/clamp';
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

export interface Interaction {
  left: number;
  top: number;
}

export const isTouch = (event: MouseEvent | TouchEvent): event is TouchEvent => 'touches' in event;

export const getTouchPoint = (touches: TouchList, touchId: null | number): Touch => {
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

// Prevent mobile browsers from handling mouse events (conflicting with touch ones).
// If we detected a touch interaction before, we prefer reacting to touch events only.
export const isInvalid = (event: MouseEvent | TouchEvent, hasTouch: boolean): boolean => {
  return hasTouch && !isTouch(event);
};