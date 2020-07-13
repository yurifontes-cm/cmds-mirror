import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './TooltipPopover.scss';

type Position =
    | 'bottom-center'
    | 'bottom-left'
    | 'bottom-right'
    | 'left-middle'
    | 'right-middle'
    | 'top-center'
    | 'top-left'
    | 'top-right';

type ArrowPosition =
    | 'bottom-center'
    | 'bottom-left'
    | 'bottom-right'
    | 'left-middle'
    | 'right-middle'
    | 'top-center'
    | 'top-left'
    | 'top-right';

interface TooltipPositionStyle {
    offset?: number;
    offsetArrow?: number;
    position: Position;
}

interface tooltipPopoverArrowOffset {
    offsetArrow?: number;
    arrowPosition: Position;
}

interface DirectionDictionary {
    [key: string]: object;
}

// const generateTooltipPositionStyle = ({offset, arrowPosition}: TooltipPositionStyle) => {
//     const getPositionDirection = () => {
//         if (!offset) {
//             return {};
//         }

//         const directions: DirectionDictionary = {
//             'bottom-center': {left: [`calc(50% + ${offset}px)`]},
//             'top-center': {left: [`calc(50% + ${offset}px)`]},
//             'top-left': {left: [`${offset}px`]},
//             'bottom-left': {left: [`${offset}px`]},
//             'bottom-right': {right: [`${offset}px`]},
//             'top-right': {right: [`${offset}px`]},
//             'left-middle': {top: [`calc(50% + ${offset}px)`]},
//             'right-middle': {top: [`calc(50% + ${offset}px)`]},
//         };

//         return directions[arrowPosition] || {};
//     };

//     const offsetStyleMap = getPositionDirection();

//     const tooltipStyles = {...offsetStyleMap};

//     return Object.keys(tooltipStyles).length > 0 ? tooltipStyles : {};
// };

const gettooltipPopoverArrowOffset = ({offsetArrow, arrowPosition}: tooltipPopoverArrowOffset) => {
    if (!offsetArrow) {
        return {};
    }

    const directions: DirectionDictionary = {
        'bottom-center': {left: [`calc(50% + ${offsetArrow}px)`]},
        'top-center': {left: [`calc(50% + ${offsetArrow}px)`]},
        'top-left': {left: [`${offsetArrow}px`]},
        'bottom-left': {left: [`${offsetArrow}px`]},
        'bottom-right': {right: [`${offsetArrow}px`]},
        'top-right': {right: [`${offsetArrow}px`]},
        'left-middle': {bottom: [`calc(50% - ${offsetArrow}px)`]},
        'right-middle': {bottom: [`calc(50% - ${offsetArrow}px)`]},
    };

    return directions[arrowPosition] || {};
};

interface Props {
    /**
     * Specifies the position of the tooltip arrow.
     */
    arrowPosition?: ArrowPosition;
    /**
     * The contents of the tooltip.
     */
    children: React.ReactNode | React.ReactNode[];
    /**
     * A unique identifier for the component. It is recommended to suffix the `id` with `-tip`.
     */
    id?: string;
    /**
     * Applies a pixel value offset for the tooltip arrow.
     */
    offsetArrow?: number;
    /**
     * Sets the width of the tooltip. Provide a pixel value and it will be converted to `rem` automatically. The default size is 268
     * pixels.
     */
    width?: number;
    /**
     * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook
     */
    qaOverride?: string,
}

class TooltipPopover extends PureComponent<Props> {
    static defaultProps = {
        // position: 'bottom-center',
        arrowPosition: 'top-center',
    };

    convertPxToRem = (pxVal: number): string => {
        return `${(Math.floor(pxVal) / 16).toFixed(2)}rem`;
    };

    render() {
        const {
            arrowPosition,
            children,
            id,
            offsetArrow,
            width,
            qaOverride
        } = this.props;

        const childrenArray = React.Children.toArray(this.props.children);

        const classList = classNames({
            'cmds-tooltip-popover': true,
            [`cmds-tooltip-popover--${arrowPosition}`]: arrowPosition,
            [`qa-tooltip-${id}`]: id && !qaOverride,
            [`qa-${qaOverride}`]: qaOverride,
        });

        const tooltipPopoverInnerStyle = width
            ? {
                  width: this.convertPxToRem(width),
              }
            : {};

        const tooltipPopoverArrowOffset = gettooltipPopoverArrowOffset({offsetArrow, arrowPosition});

        return (
            <div className={classList}>
                <div className="cmds-tooltip-popover__inner" id={id} role="tooltip" style={tooltipPopoverInnerStyle}>
                    <span
                        aria-hidden={true}
                        className="cmds-tooltip-popover__arrow"
                        style={tooltipPopoverArrowOffset}
                    />
                    {children}
                </div>
            </div>
        );
    }
}

export {TooltipPopover};
