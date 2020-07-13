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

interface TooltipPositionStyle {
    offset?: number;
    offsetArrow?: number;
    position: Position;
}

interface tooltipPopoverArrowOffset {
    offsetArrow?: number;
    position: Position;
}

interface DirectionDictionary {
    [key: string]: object;
}

const generateTooltipPositionStyle = ({offset, position}: TooltipPositionStyle) => {
    const getPositionDirection = () => {
        if (!offset) {
            return {};
        }

        const directions: DirectionDictionary = {
            'bottom-center': {left: [`calc(50% + ${offset}px)`]},
            'top-center': {left: [`calc(50% + ${offset}px)`]},
            'top-left': {left: [`${offset}px`]},
            'bottom-left': {left: [`${offset}px`]},
            'bottom-right': {right: [`${offset}px`]},
            'top-right': {right: [`${offset}px`]},
            'left-middle': {top: [`calc(50% + ${offset}px)`]},
            'right-middle': {top: [`calc(50% + ${offset}px)`]},
        };

        return directions[position] || {};
    };

    const offsetStyleMap = getPositionDirection();

    const tooltipStyles = {...offsetStyleMap};

    return Object.keys(tooltipStyles).length > 0 ? tooltipStyles : {};
};

const gettooltipPopoverArrowOffset = ({offsetArrow, position}: tooltipPopoverArrowOffset) => {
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

    return directions[position] || {};
};

interface Props {
    /**
     * The contents of the tooltip.
     */
    children: React.ReactNode | React.ReactNode[];
    /**
     * A unique identifier for the component. It is recommended to suffix the `id` with `-tip`.
     */
    id?: string;
    /**
     * Applies a pixel value offset for the tooltip. Can be a negative or positive integer. Will apply based on the original position of the component in the direction the `position` suggests.
     */
    offset?: number;
    /**
     * Applies a pixel value offset for the tooltip arrow.
     */
    offsetArrow?: number;
    /**
     * Specifies the position of the tooltip relative to the target element.
     */
    position?: Position;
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
        position: 'bottom-center',
    };

    convertPxToRem = (pxVal: number): string => {
        return `${(Math.floor(pxVal) / 16).toFixed(2)}rem`;
    };

    render() {
        const {
            children,
            id,
            offset,
            offsetArrow,
            position = 'bottom-center',
            width,
            qaOverride
        } = this.props;

        const childrenArray = React.Children.toArray(this.props.children);

        const classList = classNames({
            'cmds-tooltip-popover': true,
            [`cmds-tooltip-popover--${position}`]: position,
            [`qa-tooltip-${id}`]: id && !qaOverride,
            [`qa-${qaOverride}`]: qaOverride,
        });

        const tooltipPopoverInnerStyle = width
            ? {
                  width: this.convertPxToRem(width),
              }
            : {};

        const tooltipPopoverStyle = generateTooltipPositionStyle({
            offset,
            offsetArrow,
            position,
        });

        const tooltipPopoverArrowOffset = gettooltipPopoverArrowOffset({offsetArrow, position});

        return (
            <div className={classList} style={tooltipPopoverStyle}>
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
