import React, {useState, useLayoutEffect, useEffect, useRef, ReactElement} from 'react';
import {TooltipPopover} from './TooltipPopover';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import classNames from 'classnames';
import './TooltipControlled.scss';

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

const TooltipControlled = ({id, tooltipSlot, buttonSlot, onClick = () => {}, type = 'tooltip', width = 'auto', textAlign = 'left', qaOverride}: ControlledTooltipProps) => {

    const tooltipPopoverRef = useRef<HTMLDivElement>(null);
    const [isTooltipBelow, setIsTooltipBelow] = useState(false);
    const [isTooltipActive, setTooltipActive] = useState(false);

    // handles if there's no space above
    useLayoutEffect(() => {
        const boundingRect = tooltipPopoverRef?.current?.getBoundingClientRect();

        if (boundingRect !== undefined && boundingRect.y <= 0) {
            setIsTooltipBelow(true);
            return;
        }
        setIsTooltipBelow(false);
    }, [isTooltipActive]);

    return (
        <div
            className={classNames({
            'cmds-tooltip-controlled': true,
            'cmds-tooltip-controlled--is-below': isTooltipBelow,
            'cmds-tooltip-controlled--is-above': !isTooltipBelow,
        })}>
            <div
                className="cmds-tooltip-controlled__inner"
                >
                {isTooltipActive && (
                    <ReactClickOutside className="cmds-tooltip-controlled__click-outside" id={id} excludeIds={[`cmds-tooltip-controlled-trigger-${id}`]} callback={() => setTooltipActive(false)}>
                        <div ref={tooltipPopoverRef} className="cmds-tooltip-controlled__popover">
                            <TooltipPopover qaOverride={qaOverride} textAlign={textAlign} type={type} width={width} id={`${id}`} arrowPosition={isTooltipBelow ? 'top-center' : 'bottom-center'}>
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
