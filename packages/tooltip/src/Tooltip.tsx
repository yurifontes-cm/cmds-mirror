import React from 'react';
import classNames from 'classnames';
import {Tooltip as SolarTooltip} from '@solar/react-tooltip';
import './Tooltip.scss';

export type Position =
    | 'bottom-center'
    | 'bottom-left'
    | 'bottom-right'
    | 'left-middle'
    | 'right-middle'
    | 'top-center'
    | 'top-left'
    | 'top-right';

type SolarTooltipPosition = | 'bottom-center' | 'left-middle' | 'right-middle' | 'top-center';

interface ToolTipVisibilityStyle {
    isCssControlled: boolean;
    isActive?: boolean;
    offset?: number;
    offsetArrow?: number;
    position: Position;
}

interface TooltipArrowOffset {
    offsetArrow?: number;
    position: Position;
}

interface DirectionDictionary {
    [key: string]: object;
}

const generateTooltipVisibilityStyle = ({isCssControlled, isActive, offset, position}: ToolTipVisibilityStyle) => {
    const getPositionDirection = () => {
        if (!offset) {
            return {};
        }

        const directions: DirectionDictionary = {
            'bottom-center': {left: [`${offset}px`]},
            'top-center': {left: [`${offset}px`]},
            'top-right': {left: [`${offset}px`]},
            'bottom-right': {left: [`${offset}px`]},
            'bottom-left': {right: [`${offset}px`]},
            'top-left': {right: [`${offset}px`]},
            'left-middle': {top: [`calc(50% + ${offset}px)`]},
            'right-middle': {top: [`calc(50% + ${offset}px)`]},
        };

        return directions[position] || {};
    };

    const getJavaScriptTooltipStyle = () => {
        if (isActive) {
            return {
                display: 'block',
                opacity: 1,
            };
        }
        if (!isActive && !isCssControlled) {
            return {
                display: 'none',
            };
        }
        return {};
    };

    const offsetStyleMap = getPositionDirection();

    const javaScriptControlledStyleMap = getJavaScriptTooltipStyle();

    const tooltipStyles = {...offsetStyleMap, ...javaScriptControlledStyleMap};

    return Object.keys(tooltipStyles).length > 0 ? tooltipStyles : {};
};

// const getTooltipArrowOffset = ({offsetArrow, position}: TooltipArrowOffset) => {
//     if (!offsetArrow) {
//         return {};
//     }

//     const directions: DirectionDictionary = {
//         'bottom-center': {left: [`calc(50% + ${offsetArrow}px)`]},
//         'top-center': {left: [`calc(50% + ${offsetArrow}px)`]},
//         'top-right': {left: [`${offsetArrow}px`]},
//         'bottom-right': {left: [`${offsetArrow}px`]},
//         'bottom-left': {right: [`${offsetArrow}px`]},
//         'top-left': {right: [`${offsetArrow}px`]},
//         'left-middle': {bottom: [`calc(50% - ${offsetArrow}px)`]},
//         'right-middle': {bottom: [`calc(50% - ${offsetArrow}px)`]},
//     };

//     return directions[position] || {};
// };

interface Props {
    /**
     * A unique identifier for the component. It is recommended to suffix the `id` with `-tip`.
     */
    id: string;
    /**
     * Signals if the tooltip is active and always visible.
     */
    isActive?: boolean;
    /**
     * Determines if the tooltip is controlled by CSS on hover.
     */
    isCssControlled: boolean;
    /**
     * Signals if the tooltip is inline, i.e. within a paragraph of text.
     */
    isInline: boolean;
    /**
     * Signals if the `tooltipTrigger` contains a button or other focusable element, and ensures that the tooltip appears only when that element is focused.
     */
    isTriggerFocusableElement: boolean;
    /**
     * Applies a pixel value offset for the tooltip. Useful for positioning a tooltip with an icon. Can be a negative or positive integer. Will apply along the x or y axis depending on `position`. `top-right` and `bottom-right` will calculate the offset from the right hand side.
     */
    offset?: number;
    /**
     * Applies a pixel value offset for the tooltip arrow.
     */
    offsetArrow?: number;
    /**
     * Specifies the position of the tooltip relative to the target element.
     */
    position: Position;
    /**
     * Sets the width of the tooltip. The default size is 268 pixels. `auto` will allow the tooltip bubble to grow to the width required for a single line of text.
     */
    width?: string;
    /**
     * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
     */
    qaOverride?: string;
    /**
     * Align the text in the tooltip.
     */
    textAlign?: 'center' | 'left';
    /**
     * Main content for the tooltip. Must be used with `tooltipTriggerSlot`.
     */
    tooltipSlot: React.ReactNode | React.ReactNode[];
    /**
     * Trigger for the tooltip. Must be used with `tooltipSlot`.
     */
    tooltipTriggerSlot: React.ReactNode | React.ReactNode[];
    /**
     * Specifies the type of Tooltip.
     */
    type: 'tooltip' | 'infotip';
    /**
     * Provides a way to manage visual breaking changes.
     */
    version?: 'legacy' | 'current' | 'next';
}

const Tooltip = ({
    isCssControlled = true,
    id,
    isActive,
    isInline = true,
    isTriggerFocusableElement = false,
    offset,
    offsetArrow,
    position = 'bottom-center',
    type = 'tooltip',
    width = '268px',
    qaOverride,
    tooltipSlot,
    tooltipTriggerSlot,
    textAlign,
    version = 'current',
}: Props) => {

    const classList = classNames({
        'cmds-tooltip': true,
        [`cmds-tooltip--version-${version}`]: true,
        'cmds-tooltip--nowrap': width === 'auto',
        [`cmds-tooltip--${type}`]: type,
        [`cmds-tooltip--${position}`]: position,
        'cmds-tooltip--block': !isInline,
        [`cmds-tooltip--text-align-${textAlign}`]: textAlign,
        [`qa-tooltip-${id}`]: id && !qaOverride,
        [`qa-${qaOverride}`]: qaOverride,
    });

    const Tag = isInline ? 'span' : 'div';

    const tooltipVisibilityStyle = generateTooltipVisibilityStyle({
        isCssControlled,
        isActive,
        offset,
        offsetArrow,
        position,
    });

    const customPropsWidth = {
        '--solar-interface-tooltip-width': width,
    }

    // const tooltipArrowOffset = getTooltipArrowOffset({offsetArrow, position});

    const displayTooltipTrigger = (trigger: React.ReactNode) => {
        return (
            <Tag
                aria-describedby={id}
                className="cmds-tooltip__trigger"
                tabIndex={isCssControlled && !isActive && !isTriggerFocusableElement ? 0 : undefined}>
                {trigger}
            </Tag>
        );
    };

    const arrowPositions: {[key: string]: SolarTooltipPosition} = {
        'bottom-center': 'top-center',
        'top-center': 'bottom-center',
        'top-right': 'bottom-center',
        'bottom-right': 'top-center',
        'bottom-left': 'top-center',
        'top-left': 'bottom-center',
        'left-middle': 'right-middle',
        'right-middle': 'left-middle',
    }

    // const arrowOffsetStyles = arrowOffsetProps[position];


    // TODO: make offset work

    const displayTooltipBubble = (content: React.ReactNode) => {
        return (
            <Tag className="cmds-tooltip__inner" style={{...tooltipVisibilityStyle, ...customPropsWidth}}>
                <SolarTooltip arrowPosition={arrowPositions[position]} id={id}>
                    {content}
                </SolarTooltip>
                {/* <Tag className="cmds-tooltip__box" id={id} role="tooltip" style={tooltipWidth}>
                    <span aria-hidden={true} className="cmds-tooltip__arrow" style={tooltipArrowOffset} />
                    {content}
                </Tag> */}
            </Tag>
        );
    };


    const displayTooltipSlot = (
        <div className={classList}>
            {displayTooltipTrigger(tooltipTriggerSlot)}
            {displayTooltipBubble(tooltipSlot)}
        </div>
    );

    return displayTooltipSlot;
}

export {Tooltip};
