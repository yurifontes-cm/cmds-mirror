import React, {useState} from 'react';
import {Tooltip} from '../src/Tooltip';
import {TooltipPopover} from '../src/TooltipPopover';
import {Button} from '@cmds/button';
import {ReactClickOutside} from '@cm-utils/react-click-outside';

const popover = () => (
    <div>
        <div
            style={{
                backgroundColor: 'teal',
                color: 'white',
                margin: '7rem 8rem',
                padding: '1rem',
                width: '350px',
                position: 'relative',
            }}>
            <h2 style={{color: 'white', marginBottom: '1rem'}}>Tooltip default position</h2>
            <TooltipPopover id="default-tip">Today is the 9th of July</TooltipPopover>
        </div>
        <div
            style={{
                backgroundColor: 'teal',
                color: 'white',
                margin: '5rem 8rem',
                padding: '1rem',
                width: '350px',
                position: 'relative',
            }}>
            <h2
                style={{
                    color: 'white',
                    backgroundColor: 'salmon',
                    height: '105px',
                    display: 'block',
                    marginBottom: '1rem',
                }}>
                Tooltip arrow position left-middle
            </h2>
            <TooltipPopover id="position-left-middle" arrowPosition="left-middle">
                Today is the 9th of July and we can certainly do some really cool things today and I hope you can join
                me.
            </TooltipPopover>
        </div>
        <div
            style={{
                backgroundColor: 'teal',
                color: 'white',
                margin: '10rem 8rem',
                padding: '1rem',
                width: '350px',
                position: 'relative',
            }}>
            <h2 style={{color: 'white', marginBottom: '1rem'}}>Tooltip arrow position bottom-left</h2>
            <TooltipPopover id="position-bottom-left" arrowPosition="bottom-left">
                Today is the 9th of July
            </TooltipPopover>
        </div>
    </div>
);

const popoverInfotip = () => {
    const [isActive, setActive] = useState(true);

    const onClose = () => {
        setActive(false);
    };

    return (
        <div>
            <div
                style={{
                    backgroundColor: 'teal',
                    color: 'white',
                    margin: '7rem 8rem',
                    padding: '1rem',
                    width: '350px',
                    position: 'relative',
                }}>
                <h2 style={{color: 'white', marginBottom: '1rem'}}>Tooltip default position</h2>
                <TooltipPopover type="infotip" id="info-tip">
                    Today is the 9th of July
                </TooltipPopover>
            </div>
            <div className="c-tooltip-popover-wrapper">
                <button className="c-tooltip-popover-trigger">
                    <strong>hover me</strong>
                </button>
                <div className="c-tooltip-popover">
                    <TooltipPopover type="infotip" id="info-tip-2">
                        good morning my dude
                    </TooltipPopover>
                </div>
            </div>
            <div>
                <h2>ReactClickOutside applied in implementation</h2>
                <Button onClick={() => setActive(true)}>show tooltip</Button>
                {isActive && (
                    <ReactClickOutside id="tooltip-click-outside" callback={onClose}>
                        <TooltipPopover type="infotip" id="info-tip-3">
                            click outside the tooltip to dismiss
                        </TooltipPopover>
                    </ReactClickOutside>
                )}
            </div>
        </div>
    );
};

const popoverOffsetArrow = () => (
    <div>
        <div
            style={{
                backgroundColor: 'teal',
                color: 'white',
                margin: '7rem 8rem',
                padding: '1rem',
                width: '350px',
                position: 'relative',
            }}>
            <h2 style={{color: 'white', marginBottom: '1rem'}}>Tooltip default position, offsetArrow 70</h2>
            <TooltipPopover id="default-tip" offsetArrow={70}>
                Today is the 9th of July
            </TooltipPopover>
        </div>
        <div
            style={{
                backgroundColor: 'teal',
                color: 'white',
                margin: '5rem 8rem',
                padding: '1rem',
                width: '350px',
                position: 'relative',
            }}>
            <h2 style={{color: 'white', marginBottom: '1rem'}}>Tooltip arrow position left-middle, offsetArrow -8</h2>
            <TooltipPopover id="position-left-middle" arrowPosition="left-middle" offsetArrow={-8}>
                Today is the 9th of July
            </TooltipPopover>
        </div>
        <div
            style={{
                backgroundColor: 'teal',
                color: 'white',
                margin: '10rem 8rem',
                padding: '1rem',
                width: '350px',
                position: 'relative',
            }}>
            <h2 style={{color: 'white', marginBottom: '1rem'}}>Tooltip arrow position bottom-left, offsetArrow 50</h2>
            <TooltipPopover id="position-bottom-left" arrowPosition="bottom-left" offsetArrow={50}>
                Today is the 9th of July
            </TooltipPopover>
        </div>
        <div
            style={{
                backgroundColor: 'teal',
                color: 'white',
                margin: '10rem 8rem',
                padding: '1rem',
                width: '350px',
                position: 'relative',
            }}>
            <h2 style={{color: 'white', marginBottom: '1rem'}}>Tooltip arrow position right-middle, offsetArrow 50</h2>
            <TooltipPopover id="position-right-middle" arrowPosition="right-middle" offsetArrow={8}>
                Today is the 9th of July
            </TooltipPopover>
        </div>
    </div>
);

const popoverHover = () => (
    <div>
        <h2>Custom hover applied in implementation</h2>
        <div className="c-tooltip-popover-wrapper">
            <button className="c-tooltip-popover-trigger">
                <strong>🍉 trigger text</strong>
            </button>
            <div className="c-tooltip-popover">
                <TooltipPopover id="default-tip-2">good morning my dude</TooltipPopover>
            </div>
        </div>
        <div className="c-tooltip-popover-wrapper">
            <button className="c-tooltip-popover-trigger">
                <strong>🍉 tooltip with width</strong>
            </button>
            <div className="c-tooltip-popover">
                <TooltipPopover width="120px" id="default-tip-2">
                    tooltip with width 120px
                </TooltipPopover>
            </div>
        </div>
    </div>
);

const popoverClickOutside = () => {
    const [isActive, setActive] = useState(true);

    const onClose = () => {
        setActive(false);
    };

    return (
        <div>
            <h2>ReactClickOutside applied in implementation</h2>
            <Button onClick={() => setActive(true)}>show tooltip</Button>
            {isActive && (
                <ReactClickOutside id="tooltip-click-outside" callback={onClose}>
                    <TooltipPopover id="default-tip-2">click outside the tooltip to dismiss</TooltipPopover>
                </ReactClickOutside>
            )}
        </div>
    );
};

const popoverExamples = [
    {
        name: 'Default',
        category: 'Popover',
        component: popover,
    },
    {
        name: 'Infotip type',
        category: 'Popover',
        component: popoverInfotip,
    },
    {
        name: 'Default with arrow offsets',
        category: 'Popover',
        component: popoverOffsetArrow,
    },
    {
        name: 'Hover implementation',
        category: 'Popover',
        component: popoverHover,
    },
    {
        name: 'ReactClickOutside implementation',
        category: 'Popover',
        component: popoverClickOutside,
    },
];

export {popoverExamples};
