import React, {useState, useLayoutEffect, useEffect, useRef, ReactElement} from 'react';
import {TooltipPopover} from './TooltipPopover';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import classNames from 'classnames';
import './TooltipControlled.scss';

export type Position =
    | 'bottom-center'
    | 'bottom-left'
    | 'bottom-right'
    | 'left-middle'
    | 'right-middle'
    | 'top-center'
    | 'top-left'
    | 'top-right';

interface DirectionDictionary {
    [key: string]: string;
}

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
     * Specifies the position of the tooltip relative to the button.
     */
    position: Position;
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

const TooltipControlled = ({id, tooltipSlot, buttonSlot, onClick = () => {}, position = 'top-center', type = 'tooltip', width = 'auto', textAlign = 'left', qaOverride}: ControlledTooltipProps) => {

    const tooltipPopoverRef = useRef<HTMLDivElement>(null);
    const [isTooltipBelow, setIsTooltipBelow] = useState(false);
    const [isTooltipToLeft, setIsTooltipToLeft] = useState(false);
    const [isTooltipToRight, setIsTooltipToRight] = useState(false);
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

    const isAboveTrigger = abovePositions.includes(position);
    const isBelowTrigger = belowPositions.includes(position);

    useLayoutEffect(() => {
        const boundingRect = tooltipPopoverRef?.current?.getBoundingClientRect();
        const isNotVerticalPosition = !isAboveTrigger && !isBelowTrigger;

        // handles if there is no space above
        if (boundingRect !== undefined && boundingRect.y <= 0) {
            setIsTooltipBelow(true);
            return;
        }
        setIsTooltipBelow(false);

        // handles if there is no space to the left
        if (isNotVerticalPosition && boundingRect !== undefined && boundingRect.x <= 0) {
            setIsTooltipToRight(true);
            setIsTooltipToLeft(false);
            return;
        }

        // handles if there is no space to the right
        if (isNotVerticalPosition && boundingRect !== undefined && boundingRect.x >= 0) {
            setIsTooltipToLeft(true);
            setIsTooltipToRight(false);
            return;
        }
    }, [isTooltipActive]);

    const getArrowPosition = () => {
        const arrowDirection: DirectionDictionary = {
            'top-left': 'bottom-right',
            'top-center': 'bottom-center',
            'top-right': 'bottom-left',
            'bottom-left': 'top-right',
            'bottom-center': 'top-center',
            'bottom-right': 'top-left',
            'left-middle': 'right-middle',
            'right-middle': 'left-middle',
        }

        const opposingArrowDirection = {
            'top-left': 'top-right',
            'top-center': 'top-center',
            'top-right': 'top-left',
            'bottom-left': 'bottom-right',
            'bottom-center': 'bottom-center',
            'bottom-right': 'bottom-left',
            'left-middle': 'left-middle',
            'right-middle': 'right-middle',
        }

        const isToRightOfTrigger = 'right-middle'.includes(position);
        const isToLeftOfTrigger = 'left-middle'.includes(position);

        if (
            (isTooltipBelow && isAboveTrigger) ||
            (isTooltipToLeft && isToRightOfTrigger) ||
            (isTooltipToRight && isToLeftOfTrigger)) {
            return opposingArrowDirection[position];
        }

        return arrowDirection[position];
    }

    return (
        <div
            className={classNames({
            'cmds-tooltip-controlled': true,
            'cmds-tooltip-controlled--is-below': isTooltipBelow || (!isTooltipBelow && isBelowTrigger),
            'cmds-tooltip-controlled--is-above': !isTooltipBelow,
            'cmds-tooltip-controlled--is-left': isTooltipToLeft,
            'cmds-tooltip-controlled--is-right': isTooltipToRight,
            [`cmds-tooltip-controlled--position-${position}`]: position,
        })}>
            <div
                className="cmds-tooltip-controlled__inner"
                >
                {isTooltipActive && (
                    <ReactClickOutside className="cmds-tooltip-controlled__click-outside" id={id} excludeIds={[`cmds-tooltip-controlled-trigger-${id}`]} callback={() => setTooltipActive(false)}>
                        <div ref={tooltipPopoverRef} className="cmds-tooltip-controlled__popover">
                            <TooltipPopover
                                qaOverride={qaOverride}
                                textAlign={textAlign}
                                type={type}
                                width={width}
                                id={`${id}`}
                                arrowPosition={getArrowPosition()}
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
