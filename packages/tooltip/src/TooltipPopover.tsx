import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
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

interface tooltipPopoverArrowOffset {
    offsetArrow?: number;
    arrowPosition: ArrowPosition;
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

class TooltipPopover extends PureComponent<Props> {
    static defaultProps = {
        arrowPosition: 'top-center',
        version: 'current',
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
            qaOverride,
            textAlign,
            type,
            version,
        } = this.props;

        const childrenArray = React.Children.toArray(this.props.children);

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

        const tooltipPopoverStyle = {width};

        const tooltipPopoverArrowOffset = gettooltipPopoverArrowOffset({offsetArrow, arrowPosition});

        return (
            <span className={classList} id={id} role="tooltip" style={tooltipPopoverStyle}>
                <span
                    aria-hidden={false}
                    className="cmds-tooltip-popover__arrow"
                    style={tooltipPopoverArrowOffset}
                />
                {children}
            </span>
        );
    }
}

export {TooltipPopover};
