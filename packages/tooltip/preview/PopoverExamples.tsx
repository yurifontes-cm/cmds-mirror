import React from 'react';
import {Tooltip} from '../src/Tooltip';
import {TooltipPopover} from '../src/TooltipPopover';

const popover = () => (
    <div>
        <div
            style={{
                backgroundColor: 'teal',
                color: 'white',
                margin: '7rem 8rem',
                padding: '1rem',
                width: '350px',
                position: 'relative'
            }}
        >
            <h2 style={{color: 'white'}}>Tooltip default position</h2>
            <TooltipPopover id="default-tip">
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
                position: 'relative'
            }}
        >
            <h2 style={{color: 'white', backgroundColor: 'salmon', height: '105px', display: 'block'}}>Tooltip position right-middle</h2>
            <TooltipPopover
                id="position-right-middle"
                position="right-middle"
            >
                Today is the 9th of July and we can certainly do some really cool things today and I hope you can join me.
            </TooltipPopover>
        </div>
        <div
            style={{
                backgroundColor: 'teal',
                color: 'white',
                margin: '10rem 8rem',
                padding: '1rem',
                width: '350px',
                position: 'relative'
            }}
        >
            <h2 style={{color: 'white'}}>Tooltip position top-left</h2>
            <TooltipPopover
                id="position-top-left"
                position="top-left"
            >
                Today is the 9th of July
            </TooltipPopover>
        </div>
    </div>
);

const popoverOffsets = () => (
    <div>
        <div
            style={{
                backgroundColor: 'teal',
                color: 'white',
                margin: '7rem 8rem',
                padding: '1rem',
                width: '350px',
                position: 'relative'
            }}
        >
            <h2 style={{color: 'white'}}>Tooltip default position, offset -30</h2>
            <TooltipPopover
                id="default-tip"
                offset={-30}
            >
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
                position: 'relative'
            }}
        >
            <h2 style={{color: 'white'}}>Tooltip position right-middle, offset 40</h2>
            <TooltipPopover
                id="position-right-middle"
                position="right-middle"
                offset={40}
            >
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
                position: 'relative'
            }}
        >
            <h2 style={{color: 'white'}}>Tooltip position top-left, offset 60</h2>
            <TooltipPopover
                id="position-top-left"
                position="top-left"
                offset={60}
            >
                Today is the 9th of July
            </TooltipPopover>
        </div>
    </div>
);

const popoverOffsetArrow = () => (
    <div>
        <div
            style={{
                backgroundColor: 'teal',
                color: 'white',
                margin: '7rem 8rem',
                padding: '1rem',
                width: '350px',
                position: 'relative'
            }}
        >
            <h2 style={{color: 'white'}}>Tooltip default position, offsetArrow 70</h2>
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
                position: 'relative'
            }}
        >
            <h2 style={{color: 'white'}}>Tooltip position right-middle, offsetArrow -8</h2>
            <TooltipPopover
                id="position-right-middle"
                position="right-middle"
                offsetArrow={-8}
            >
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
                position: 'relative'
            }}
        >
            <h2 style={{color: 'white'}}>Tooltip position top-left, offsetArrow 50</h2>
            <TooltipPopover
                id="position-top-left"
                position="top-left"
                offsetArrow={50}
            >
                Today is the 9th of July
            </TooltipPopover>
        </div>
    </div>
);

const popoverHover = () => (
    <div
        style={{
            backgroundColor: 'teal',
            color: 'white',
            margin: '5rem 18rem',
            padding: '1rem',
            width: '350px',
            position: 'relative'
        }}
    >
        <div className="c-tooltip-popover-trigger">
            <h2 style={{color: 'white'}}>Custom hover applied in implementation (hover over me)</h2>
        </div>
        <div className="c-tooltip-popover">
            <TooltipPopover id="default-tip-2">
                good morning my dude
            </TooltipPopover>
        </div>
    </div>
);

const popoverWithTooltipSlotIntegration = () => (
    <div
        style={{
            backgroundColor: 'teal',
            color: 'white',
            margin: '5rem 18rem',
            padding: '1rem',
            width: '350px',
            position: 'relative'
        }}
    >
        <Tooltip
            id="visible-tip"
            isActive={true}
            isInline={true}
            tooltipSlot={<TooltipPopover>hey buddy</TooltipPopover>}
        >
            <p>popover with tooltipSlot</p>
        </Tooltip>
    </div>
);




const popoverExamples = [
    {
        name: 'Default',
        category: 'Popover',
        component: popover
    },
    {
        name: 'Default with offsets',
        category: 'Popover',
        component: popoverOffsets
    },
    {
        name: 'Default with arrow offsets',
        category: 'Popover',
        component: popoverOffsetArrow
    },
    {
        name: 'Hover implementation',
        category: 'Popover',
        component: popoverHover
    },
    {
        name: 'tooltipSlot integration',
        category: 'Popover',
        component: popoverWithTooltipSlotIntegration
    }
];

export {popoverExamples};