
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