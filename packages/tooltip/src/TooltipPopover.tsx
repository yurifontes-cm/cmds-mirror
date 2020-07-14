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

interface tooltipPopoverArrowOffset {
    offsetArrow?: number;
    arrowPosition: Position;
}

interface DirectionDictionary {
    [key: string]: object;
}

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
        arrowPosition: 'top-center',
    };

    convertPxToRem = (pxVal: number): string => {
        return `${(Math.floor(pxVal) / 16).toFixed(2)}rem`;
    };

    render() {
        const {
            arrowPosition = 'top-center',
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
            [`qa-tooltip-popover-${id}`]: id && !qaOverride,
            [`qa-${qaOverride}`]: qaOverride,
        });

        const tooltipPopoverStyle = width
            ? {
                  width: this.convertPxToRem(width),
              }
            : {};

        const tooltipPopoverArrowOffset = gettooltipPopoverArrowOffset({offsetArrow, arrowPosition});

        return (
            <div className={classList} id={id} role="tooltip" style={tooltipPopoverStyle}>
                <span
                    aria-hidden={true}
                    className="cmds-tooltip-popover__arrow"
                    style={tooltipPopoverArrowOffset}
                />
                {children}
            </div>
        );
    }
}

export {TooltipPopover};
