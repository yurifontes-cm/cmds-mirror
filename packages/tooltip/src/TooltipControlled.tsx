import React, {useState, useLayoutEffect, useEffect, useRef, ReactElement} from 'react';
import {TooltipPopover} from './TooltipPopover';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import classNames from 'classnames';
import './TooltipControlled.scss';

interface ControlledTooltipProps {
    id: string;
    tooltipSlot: React.ReactNode;
    buttonSlot: React.HTMLProps<HTMLButtonElement>;
    onClick?: (event: React.FormEvent<HTMLButtonElement>) => void;
}

const TooltipControlled = ({id, tooltipSlot, buttonSlot, onClick = () => {}}: ControlledTooltipProps) => {

    const tooltipPopoverRef = useRef<HTMLDivElement>(null);
    const [isTooltipBelow, setIsTooltipBelow] = useState(false);
    const [isTooltipActive, setTooltipActive] = useState(false);


    return (
        <div
            className={classNames({
            'cmds-tooltip-controlled': true,
        })}>
            <div
                className="cmds-tooltip-controlled__inner"
                >
                {isTooltipActive && (
                    <ReactClickOutside id={id} excludeIds={[`cmds-tooltip-controlled-trigger-${id}`]} callback={() => setTooltipActive(false)}>
                        <div ref={tooltipPopoverRef} className="cmds-tooltip-controlled__popover">
                            <TooltipPopover id={`${id}-tooltip`} arrowPosition={isTooltipBelow ? 'top-center' : 'bottom-center'}>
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