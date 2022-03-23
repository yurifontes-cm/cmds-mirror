import React, {useState, useLayoutEffect, useEffect, useRef, ReactElement} from 'react';
import {TooltipPopover} from './TooltipPopover';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import classNames from 'classnames';
import './TooltipControlled.scss';
import {generateTooltipOffset, getArrowPosition} from './tooltipControlledUtils';
import {Position} from './TooltipControlled.types';

interface ControlledTooltipProps {
    /**
     * A unique identifier for the component.
     */
    id: string;
    /**
     * Main content for the tooltip.
     */
    tooltipSlot: React.ReactNode;
    /**
     * Button trigger for the tooltip.
     */
    buttonSlot: React.HTMLProps<HTMLButtonElement>;
    /**
     * A function that is called when the tooltip trigger button is clicked.
     */
    onClick?: (event: React.FormEvent<HTMLButtonElement>) => void;
    /**
     * Applies a pixel value offset for the tooltip. Can be a negative or positive integer. Will apply along the x or y axis depending on `position`. `top-right` and `bottom-right` will calculate the offset from the right hand side.
     */
    offset?: number;
    /**
     * Specifies the position of the tooltip relative to the button.
     */
    position?: Position;
    /**
     * Align the text in the tooltip.
     */
    textAlign?: 'left' | 'center';
    /**
     * Specifies the type of tooltip.
     */
    type?: 'tooltip' | 'infotip';
    /**
     * Allows you to set the width of the tooltip.
     */
    width?: string;
    /**
     * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
     */
    qaOverride?: string;
}

const TooltipControlled = ({
    id,
    tooltipSlot,
    buttonSlot,
    onClick = () => {},
    offset,
    position = 'top-center',
    type = 'tooltip',
    width = 'auto',
    textAlign = 'left',
    qaOverride,
}: ControlledTooltipProps) => {

    const tooltipPopoverRef = useRef<HTMLDivElement>(null);
    const [isTooltipAbove, setIsTooltipAbove] = useState(false);
    const [isTooltipBelow, setIsTooltipBelow] = useState(false);
    const [isTooltipLeftSide, setIsTooltipLeftSide] = useState(false);
    const [isTooltipRightSide, setIsTooltipRightSide] = useState(false);
    const [isTooltipActive, setTooltipActive] = useState(false);

    const abovePositions = [
        'top-left',
        'top-center',
        'top-right',
    ];

    const belowPositions = [
        'bottom-left',
        'bottom-center',
        'bottom-right',
    ];

    const isPositionAboveTrigger = abovePositions.includes(position);
    const isPositionBelowTrigger = belowPositions.includes(position);
    const isPositionToRightOfTrigger = 'right-middle'.includes(position);
    const isPositionToLeftOfTrigger = 'left-middle'.includes(position);

    const isVerticalPosition = isPositionAboveTrigger || isPositionBelowTrigger;

    useLayoutEffect(() => {
        const boundingRect = tooltipPopoverRef?.current?.getBoundingClientRect();

        const hasNoSpaceAbove = isVerticalPosition && boundingRect !== undefined && boundingRect.y <= 0;

        const hasNoSpaceBelow =
            isVerticalPosition &&
            boundingRect !== undefined &&
            ((boundingRect.y + boundingRect.height) > window.innerHeight);

        const hasNoSpaceLeftSide =
            !isVerticalPosition &&
            boundingRect !== undefined &&
            boundingRect.x <= 0;

        const hasNoSpaceRightSide =
            !isVerticalPosition &&
            boundingRect !== undefined &&
            ((boundingRect.x + boundingRect.width) > window.innerWidth);

        if (hasNoSpaceAbove) {
            setIsTooltipBelow(true);
            setIsTooltipAbove(false);
        } else if (hasNoSpaceBelow) {
            setIsTooltipBelow(false);
            setIsTooltipAbove(true);
        }

        if (hasNoSpaceLeftSide) {
            setIsTooltipRightSide(true);
            setIsTooltipLeftSide(false);
        } else if (hasNoSpaceRightSide) {
            setIsTooltipLeftSide(true);
            setIsTooltipRightSide(false);
        }
    }, [isTooltipActive]);

    const tooltipPopoverStyle = generateTooltipOffset({offset, position});

    const shouldShowOpposingArrow =
        (isTooltipBelow && isPositionAboveTrigger) ||
        (isTooltipAbove && isPositionBelowTrigger) ||
        (isTooltipLeftSide && isPositionToRightOfTrigger) ||
        (isTooltipRightSide && isPositionToLeftOfTrigger);

    return (
        <div
            className={classNames({
            'cmds-tooltip-controlled': true,
            'cmds-tooltip-controlled--is-below': isTooltipBelow && isVerticalPosition,
            'cmds-tooltip-controlled--is-above': isTooltipAbove && isVerticalPosition,
            'cmds-tooltip-controlled--is-left': isTooltipLeftSide,
            'cmds-tooltip-controlled--is-right': isTooltipRightSide,
            [`cmds-tooltip-controlled--position-${position}`]: position,
        })}>
            <div className="cmds-tooltip-controlled__inner">
                {isTooltipActive && (
                    <ReactClickOutside
                        className="cmds-tooltip-controlled__click-outside"
                        id={id}
                        excludeIds={[`cmds-tooltip-controlled-trigger-${id}`]}
                        callback={() => setTooltipActive(false)}
                    >
                        <div
                            ref={tooltipPopoverRef}
                            className="cmds-tooltip-controlled__popover"
                            style={tooltipPopoverStyle}
                        >
                            <TooltipPopover
                                qaOverride={qaOverride}
                                textAlign={textAlign}
                                type={type}
                                width={width}
                                id={`${id}`}
                                arrowPosition={getArrowPosition(position, shouldShowOpposingArrow)}
                            >
                                {tooltipSlot}
                            </TooltipPopover>
                        </div>
                    </ReactClickOutside>
                )}
                {React.cloneElement(buttonSlot as ReactElement, {
                    type: 'button',
                    id: `cmds-tooltip-controlled-trigger-${id}`,
                    onClick: (event: React.FormEvent<HTMLButtonElement>) => {
                        onClick(event);
                        setTooltipActive(!isTooltipActive);
                    }})}
            </div>
        </div>
    )
}

export {TooltipControlled}
