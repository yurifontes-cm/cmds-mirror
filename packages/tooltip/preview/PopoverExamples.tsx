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
            <h2 style={{color: 'white', marginBottom: '1rem'}}>Tooltip default position</h2>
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
            <h2 style={{color: 'white', backgroundColor: 'salmon', height: '105px', display: 'block' , marginBottom: '1rem'}}>Tooltip arrow position left-middle</h2>
            <TooltipPopover
                id="position-left-middle"
                arrowPosition="left-middle"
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
            <h2 style={{color: 'white', marginBottom: '1rem'}}>Tooltip arrow position bottom-left</h2>
            <TooltipPopover
                id="position-bottom-left"
                arrowPosition="bottom-left"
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
            <h2 style={{color: 'white', marginBottom: '1rem'}}>Tooltip default position, offset -30</h2>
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
            <h2 style={{color: 'white', marginBottom: '1rem'}}>Tooltip arrow position left-middle, offset 40</h2>
            <TooltipPopover
                id="position-left-middle"
                arrowPosition="left-middle"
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
            <h2 style={{color: 'white', marginBottom: '1rem'}}>Tooltip arrow position bottom-left, offset 60</h2>
            <TooltipPopover
                id="position-bottom-left"
                arrowPosition="bottom-left"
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
                position: 'relative'
            }}
        >
            <h2 style={{color: 'white', marginBottom: '1rem'}}>Tooltip arrow position left-middle, offsetArrow -8</h2>
            <TooltipPopover
                id="position-left-middle"
                arrowPosition="left-middle"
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
            <h2 style={{color: 'white', marginBottom: '1rem'}}>Tooltip arrow position bottom-left, offsetArrow 50</h2>
            <TooltipPopover
                id="position-bottom-left"
                arrowPosition="bottom-left"
                offsetArrow={50}
            >
                Today is the 9th of July
            </TooltipPopover>
        </div>
    </div>
);

const popoverHover = () => (
    <div>
        <h2>Custom hover applied in implementation</h2>
        <div className="c-tooltip-popover-wrapper">
            <div className="c-tooltip-popover-trigger">
                <strong>🍉 trigger text</strong>
            </div>
            <div className="c-tooltip-popover">
                <TooltipPopover id="default-tip-2">
                    good morning my dude
                </TooltipPopover>
            </div>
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