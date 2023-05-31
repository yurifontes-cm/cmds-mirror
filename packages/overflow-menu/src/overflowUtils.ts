
import {Position} from './OverflowMenuNew';

interface OffsetStyle {
    offsetHorizontal?: number;
    offsetVertical?: number;
    position: Position;
    collisions?: Collisions;
}

interface Collisions {
    bottom: boolean;
    top: boolean;
}

interface DirectionDictionary {
    [key: string]: object;
}

export const generateOffsetStyles = ({offsetHorizontal, offsetVertical, position}: OffsetStyle) => {
    if (!offsetHorizontal && !offsetVertical) {
        return {};
    }

    const getPositionDirection = () => {
        const directions: DirectionDictionary = {
            'top-left': {right: [`${offsetHorizontal}px`], marginBottom: [`${offsetVertical}px`]},
            'bottom-left': {right: [`${offsetHorizontal}px`], marginTop: [`${offsetVertical}px`]},
            'bottom-right': {left: [`${offsetHorizontal}px`], marginTop: [`${offsetVertical}px`]},
            'top-right': {left: [`${offsetHorizontal}px`], marginBottom: [`${offsetVertical}px`]},
            'bottom-center': {marginTop: [`${offsetVertical}px`], marginLeft: [`${offsetHorizontal}px`]},
            'top-center': {marginBottom: [`${offsetVertical}px`], marginLeft: [`${offsetHorizontal}px`]},
        };

        return directions[position] || {};
    };

    const offsetStyleMap = getPositionDirection();

    const offsetStyles = {
        ...offsetStyleMap,
    };

    return Object.keys(offsetStyles).length > 0 ? offsetStyles : {};
};

// we may want  to export this from something like css internal
enum SpazingSizes {
    Auto = 'auto',
    None = '0px',
    Tiny = '8px',
    Small = '16px',
    Base = '24px',
    Large = '48px',
    XLarge = '64px',
    XXLarge = '96px',
}

export const getMenuCollisionStyles = (collisions: Collisions) => {
    const {bottom, top} = collisions;

    return bottom
        ? {
              bottom: SpazingSizes.Large,
              top: SpazingSizes.Auto,
          }
        : {};
};

export const SEEK_KEYS = [
    'a',
    'b',
    'c',
    'd',
    'e',
    'f',
    'g',
    'h',
    'i',
    'j',
    'k',
    'l',
    'm',
    'n',
    'o',
    'p',
    'q',
    'r',
    's',
    't',
    'u',
    'v',
    'w',
    'x',
    'y',
    'z',
];


export const getViewportData = (popupElement: HTMLElement, triggerElement: HTMLElement, buffers = {top: 24, bottom: 48, left: 0, right: 0}) => {

    const popupDimensions = popupElement.getBoundingClientRect();

    const triggerDimensions = triggerElement.getBoundingClientRect();

    const {
        top: triggerTop,
        left: triggerLeft,
        right: triggerRight,
        height: triggerHeight,
    } = triggerDimensions;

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

  export const getViewportDirection = (popupElement: HTMLElement | null, triggerElement: HTMLElement | null, collisionBuffer = 48) => {

    if (!popupElement || !triggerElement) {
        return null;
    }

    const boundingClientRect = popupElement.getBoundingClientRect();

    const pickerDimensions = triggerElement.getBoundingClientRect();

    const {height} = boundingClientRect;

    const {top: colorPickerTop} = pickerDimensions;

    const viewportBottom = window.innerHeight;

    const availableSpaceTop = colorPickerTop - height + collisionBuffer;

    const availableSpaceBottom = (colorPickerTop + height + collisionBuffer);

    const isOutOfBoundsTop = availableSpaceTop < 0;

    const isOutOfBoundsBottom = viewportBottom < availableSpaceBottom;

    const shouldOpenBottom = (isOutOfBoundsTop && isOutOfBoundsBottom) || !isOutOfBoundsBottom;

    const direction = shouldOpenBottom ? 'bottom' : 'top';

    return direction;

  }

export const getVerticalDirection = ({hasSpaceTop, hasSpaceBottom}: {hasSpaceTop: boolean; hasSpaceBottom: boolean}) => {

    // in all cases if there isn't space at the top, don't open top (including if theres no space bottom)
    if (!hasSpaceTop) {
        return 'bottom';
    }

    // in the one case where there is space top, and no space bottom open top
    if (!hasSpaceBottom) {
        return 'top';
    }

    return 'bottom';
}

export const getHorizontalDirection = ({hasSpaceLeft, hasSpaceRight}: {hasSpaceLeft: boolean; hasSpaceRight: boolean;}) => {

    if (!hasSpaceRight && !hasSpaceLeft) {
        // open from left, a future adaptation of this could be to open from middle
        return 'left';
    }

    if (!hasSpaceRight) {
        // open from right
        return 'right';
    }

    // open from left
    return 'left';
}