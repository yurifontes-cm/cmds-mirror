import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Tooltip.scss';

type Position =
    | 'bottom-center'
    | 'bottom-left'
    | 'bottom-right'
    | 'left-middle'
    | 'right-middle'
    | 'top-center'
    | 'top-left'
    | 'top-right';

interface ToolTipVisibilityStyle {
    cssControlled: boolean;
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

const generateTooltipVisibilityStyle = ({cssControlled, isActive, offset, position}: ToolTipVisibilityStyle) => {
    const getPositionDirection = () => {
        if (!offset) {
            return {};
        }

        const directions: DirectionDictionary = {
            'top-left': {left: [`${offset}px`]},
            'bottom-left': {left: [`${offset}px`]},
            'bottom-right': {right: [`${offset}px`]},
            'top-right': {right: [`${offset}px`]},
            'left-middle': {top: [`calc(50% + ${offset}px)`]},
            'right-middle': {top: [`calc(50% + ${offset}px)`]},
        };

        return directions[position] || {};
    };

    const getJavaScriptTooltipStyle = () => {
        if (isActive) {
            return {
                display: 'block',
            }
        }
        if (!isActive && !cssControlled) {
            return {
                display: 'none',
            }
        }
        return {};
    };

    const offsetStyleMap = getPositionDirection();

    const javaScriptControlledStyleMap = getJavaScriptTooltipStyle();

    const tooltipStyles = {...offsetStyleMap, ...javaScriptControlledStyleMap};

    return Object.keys(tooltipStyles).length > 0 ? tooltipStyles : {};
};

const getTooltipArrowOffset = ({offsetArrow, position}: TooltipArrowOffset) => {
    if (!offsetArrow) {
        return {};
    }

    const directions: DirectionDictionary = {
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
     * Contents of the component. Should include the tooltip trigger as the first element and the tooltip bubble content as the second element. Alternatively, use `tooltipTriggerSlot` and `tooltipSlot`.
     */
    children?: React.ReactNode | React.ReactNode[];
    /**
     * Determines if the tooltip is controlled by CSS on hover.
     */
    cssControlled: boolean;
    /**
     * A unique identifier for the component. It is recommended to suffix the `id` with `-tip`.
     */
    id: string;
    /**
     * Signals if the tooltip is active and always visible.
     */
    isActive?: boolean;
    /**
     * Signals if the tooltip is inline, i.e. within a paragraph of text.
     */
    isInline: boolean;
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
    position: Position;
    /**
     * Sets the width of the tooltip. Provide a pixel value and it will be converted to `rem` automatically. The default size is 268
     * pixels.
     */
    width?: number;
    /**
     * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
     */
    qaOverride?: string;
    /**
     * Main content for the tooltip. Must be used with `tooltipTriggerSlot`.
     */
    tooltipSlot?: React.ReactNode | React.ReactNode[];
    /**
     * Trigger for the tooltip. Must be used with `tooltipSlot`.
     */
    tooltipTriggerSlot?: React.ReactNode | React.ReactNode[];
}

class Tooltip extends PureComponent<Props> {
    static defaultProps = {
        cssControlled: true,
        isInline: true,
        position: 'bottom-center',
    };

    convertPxToRem = (pxVal: number): string => {
        return `${(Math.floor(pxVal) / 16).toFixed(2)}rem`;
    };

    render() {
        const {
            children,
            cssControlled,
            id,
            isActive,
            isInline,
            offset,
            offsetArrow,
            position,
            width,
            qaOverride,
            tooltipSlot,
            tooltipTriggerSlot,
        } = this.props;

        const childrenArray = React.Children.toArray(this.props.children);

        const classList = classNames({
            'cmds-tooltip': true,
            [`cmds-tooltip--${position}`]: position,
            'cmds-tooltip--block': !isInline,
            [`qa-tooltip-${id}`]: id && !qaOverride,
            [`qa-${qaOverride}`]: qaOverride,
        });

        const tooltipStyle = width
            ? {
                  width: this.convertPxToRem(width),
              }
            : {};

        const Tag = isInline ? 'span' : 'div';

        const toolTipStyle = generateTooltipVisibilityStyle({
            cssControlled,
            isActive,
            offset,
            offsetArrow,
            position,
        });

        const tooltipArrowOffset = getTooltipArrowOffset({offsetArrow, position});

        const displayTooltipTrigger = (trigger: React.ReactNode) => {
            return (
                <Tag
                    aria-describedby={id}
                    className="cmds-tooltip__trigger"
                    tabIndex={cssControlled && !isActive ? 0 : undefined}>
                    {trigger}
                </Tag>
            );
        }

        const displayTooltipBubble = (content: React.ReactNode) => {
            return (
                <Tag className="cmds-tooltip__inner" style={toolTipStyle}>
                    <Tag className="cmds-tooltip__box" id={id} role="tooltip" style={tooltipStyle}>
                        <span
                            aria-hidden={true}
                            className="cmds-tooltip__arrow"
                            style={tooltipArrowOffset}
                        />
                        {content}
                    </Tag>
                </Tag>
            );
        }

        const displayTooltipSlot = (
            <div className={classList}>
                {displayTooltipTrigger(tooltipTriggerSlot)}
                {displayTooltipBubble(tooltipSlot)}
            </div>
        )

        const displayTooltip = (
            <div className={classList}>
                {React.Children.map(children, (child, i) => {
                    if (i === 0) {
                        return displayTooltipTrigger(child);
                    }
                    if (i === childrenArray.length - 1) {
                        return displayTooltipBubble(child);
                    }
                    return child;
                })}
            </div>
        )

        // Display a warning message that `children` will be deprecated
        if (children) {
            console.warn(
                'CMDS Warning: The `children` property is being replaced with `tooltipSlot` and `tooltipTriggerSlot`. Please use these instead.'
            );
        }

        return (tooltipSlot && tooltipTriggerSlot ? displayTooltipSlot : displayTooltip);
    }
}

export {Tooltip};
