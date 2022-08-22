import React, {forwardRef} from 'react';
import {Tooltip as SolarTooltip} from '@solar/react-tooltip';
import classNames from 'classnames';
import './TooltipPopover.scss';

type ArrowPosition =
    | 'bottom-center'
    | 'bottom-left'
    | 'bottom-right'
    | 'left-middle'
    | 'right-middle'
    | 'top-center'
    | 'top-left'
    | 'top-right';

interface TooltipPopoverArrowOffset {
    offsetArrow?: number;
    position: ArrowPosition;
}

interface DirectionDictionary {
    [key: string]: object;
}

type SolarTooltipPosition = | 'bottom-center' | 'left-middle' | 'right-middle' | 'top-center';

const getTooltipPopoverArrowOffset = ({offsetArrow, position}: TooltipPopoverArrowOffset) => {
    if (!offsetArrow) {
        return {};
    }

    const directions: DirectionDictionary = {
        'bottom-center': {'--solar-interface-tooltip-arrow-position-left': [`calc(50% + ${offsetArrow}px)`]},
        'top-center': {'--solar-interface-tooltip-arrow-position-left': [`calc(50% + ${offsetArrow}px)`]},
        'top-right': {'--solar-interface-tooltip-arrow-position-right': [`${offsetArrow}px`]},
        'bottom-right': {'--solar-interface-tooltip-arrow-position-right': [`${offsetArrow}px`]},
        'bottom-left': {'--solar-interface-tooltip-arrow-position-left': [`calc(20px + ${offsetArrow}px)`]},
        'top-left': {'--solar-interface-tooltip-arrow-position-left': [`calc(20px + ${offsetArrow}px)`]},
        'left-middle': {
            '--cmds-tooltip-popover-vertical-arrow-position-top': [`calc(50% + ${offsetArrow}px)`],
        },
        'right-middle': {'--cmds-tooltip-popover-vertical-arrow-position-top': [`calc(50% + ${offsetArrow}px)`]},
    };

    return directions[position] || {};
};


interface Props {
    /**
     * Specifies the position of the tooltip arrow on the tooltip popover. Position is a two-part hyphenated string with the first part being one of the four sides (`top`, `left`, `bottom`, `right`), and the second part being the position on the axis, e.g. `top-left`; `bottom-center`. Left and right sides have `left-middle` and `right-middle` only.
     */
    arrowPosition?: ArrowPosition;
    /**
     * The contents of the tooltip bubble.
     */
    children: React.ReactNode | React.ReactNode[];
    /**
     * A unique identifier for the component. It is recommended to suffix the `id` with `-tip`.
     */
    id: string;
    /**
     * Applies a pixel value offset for the tooltip arrow.
     */
    offsetArrow?: number;
    /**
     * Sets the width of the tooltip. The default size is 268 pixels. `auto` will allow the tooltip popover to grow to the width required for a single line of text.
     */
    width?: string;
    /**
     * Align the text in the tooltip.
     */
    textAlign?: 'center' | 'left';
    /**
     * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
     */
    qaOverride?: string;
    /**
     * Specifies the type of TooltipPopover.
     */
    type?: 'tooltip' | 'infotip';
    /**
     * Provides a way to manage visual breaking changes.
     */
    version?: 'legacy' | 'current' | 'next';
}

const TooltipPopover = forwardRef<HTMLSpanElement, Props>(({
        arrowPosition = 'top-center',
        children,
        id,
        offsetArrow,
        width,
        qaOverride,
        textAlign,
        type,
        version = 'current'}: Props, ref) => {

    const classList = classNames({
        'cmds-tooltip-popover': true,
        [`cmds-tooltip-popover--version-${version}`]: true,
        'cmds-tooltip-popover--nowrap': width === 'auto',
        [`cmds-tooltip-popover--${arrowPosition}`]: arrowPosition,
        [`cmds-tooltip-popover--text-align-${textAlign}`]: textAlign,
        [`cmds-tooltip-popover--${type}`]: type,
        [`qa-tooltip-popover-${id}`]: id && !qaOverride,
        [`qa-${qaOverride}`]: qaOverride,
    });

    const tooltipPopoverArrowOffset = getTooltipPopoverArrowOffset({offsetArrow, position: arrowPosition});

    const tooltipPopoverStyle = {width, '--solar-interface-tooltip-width': width, ...tooltipPopoverArrowOffset};

    const arrowPositions: {[key: string]: SolarTooltipPosition} = {
        'bottom-center': 'bottom-center',
        'top-center': 'top-center',
        'top-right': 'top-center',
        'bottom-right': 'bottom-center',
        'bottom-left': 'bottom-center',
        'top-left': 'top-center',
        'left-middle': 'left-middle',
        'right-middle': 'right-middle',
    }

    return (
        <span ref={ref} className={classList} id={id} style={tooltipPopoverStyle}>
            <SolarTooltip arrowPosition={arrowPositions[arrowPosition]} id={`tooltip-popover-${id}`}>
                {children}
            </SolarTooltip>
        </span>
    );
});

export {TooltipPopover};
