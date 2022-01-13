import React, {Component, useState} from 'react';
import {Tooltip} from '../src/Tooltip';
import {TooltipPopover} from '../src/TooltipPopover';
import {Button} from '@cmds/button';
import {InfoIcon} from '@cmds/icon';
import {popoverExamples} from './PopoverExamples';
import {tooltipSlotExamples} from './TooltipSlotExamples';
import { tooltipControlledExamples } from './TooltipControlledExamples';
import {infotipExamples} from './InfotipExamples';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import {Spacing} from '@cmds/spacing';

interface RenderProps {
    isActive: boolean;
    onClick: () => void;
}

type RenderCallback = (args: RenderProps) => JSX.Element;

interface Props {
    children: RenderCallback;
}

type State = {
    isActive: boolean;
};

class TooltipContainer extends Component<Props, State> {
    constructor(props) {
        super(props);
        this.state = {
            isActive: true,
        };
    }

    onClick = () => {
        console.log('toggled!');
        this.setState((state, props) => ({isActive: !state.isActive}));
    };

    render() {
        const {children: render} = this.props;
        const {isActive} = this.state;

        return render({
            isActive,
            onClick: this.onClick,
        });
    }
}

const tooltipPosBottomCenter = () => (
    <div
        style={{
            backgroundColor: 'teal',
            color: 'white',
            margin: '5rem 18rem',
            padding: '1rem',
            width: '350px',
        }}>
        <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
        <Tooltip
            id="bottom-center-tip"
            isInline={false}
            tooltipTriggerSlot={
                <p>
                    <strong>Hover over me</strong>
                </p>
            }
            tooltipSlot={<span>Good morning hello! 😸</span>}
        />
    </div>
);

const tooltipTriggerTopCenter = () => (
    <div
        style={{
            backgroundColor: 'teal',
            color: 'white',
            margin: '5rem 18rem',
            padding: '1rem',
            width: '350px',
        }}>
        <Tooltip
            isActive={true}
            width="150px"
            id="frown-tip"
            isInline={true}
            offset={10}
            position="top-center"
            tooltipTriggerSlot={
                <p>
                    <strong>☹️</strong>
                </p>
            }
            tooltipSlot={<span>that is some tiny tooltip trigger text</span>}
        />
    </div>
);

const tooltipTriggerBottomLeft = () => (
    <div
        style={{
            backgroundColor: 'teal',
            color: 'white',
            margin: '5rem 18rem',
            padding: '1rem',
            width: '350px',
        }}>
        <Tooltip
            isActive={true}
            width="150px"
            id="frown-tip"
            isInline={true}
            offset={-9}
            position="bottom-left"
            tooltipTriggerSlot={
                <p>
                    <strong>☹️</strong>
                </p>
            }
            tooltipSlot={<span>that is some tiny tooltip trigger text</span>}
        />
    </div>
);

const tooltipTriggerBottomRight = () => (
    <div
        style={{
            backgroundColor: 'teal',
            color: 'white',
            margin: '5rem 18rem',
            padding: '1rem',
            width: '350px',
        }}>
        <Tooltip
            isActive={true}
            width="150px"
            id="star-tip"
            isInline={true}
            offset={-12}
            position="bottom-right"
            tooltipTriggerSlot={
                <p style={{fontSize: '10px'}}>
                    <strong>🤩</strong>
                </p>
            }
            tooltipSlot={<span>that is some tiny tooltip trigger text</span>}
        />
    </div>
);

const tooltipTriggerTopLeft = () => (
    <div
        style={{
            backgroundColor: 'teal',
            color: 'white',
            margin: '5rem 18rem',
            padding: '1rem',
            width: '350px',
        }}>
        <Tooltip
            isActive={true}
            width="150px"
            id="star-tip"
            isInline={false}
            offset={-12}
            position="top-left"
            tooltipTriggerSlot={
                <p style={{fontSize: '10px'}}>
                    <strong>🤩</strong>
                </p>
            }
            tooltipSlot={<span>that is some tiny tooltip trigger text</span>}
        />
    </div>
);

const tooltipTriggerLeftMiddle = () => (
    <div
        style={{
            backgroundColor: 'teal',
            color: 'white',
            margin: '5rem 18rem',
            padding: '1rem',
            width: '350px',
        }}>
        <h2 style={{color: 'white'}}>Hover over the text below</h2>
        <Tooltip
            isActive={true}
            width="150px"
            id="hi-tip"
            offset={20}
            position="right-middle"
            tooltipTriggerSlot={
                <p style={{fontSize: '120px'}}>
                    <strong>🤩</strong>
                </p>
            }
            tooltipSlot={<span>ohai DERRRR</span>}
        />
    </div>
);

const tooltipOffsetArrow = () => (
    <div
        style={{
            backgroundColor: 'teal',
            color: 'white',
            margin: '5rem 18rem',
            padding: '1rem',
            width: '350px',
        }}>
        <Tooltip
            isActive={true}
            isCssControlled={false}
            id="sun-tip"
            isInline={false}
            offsetArrow={25}
            position="bottom-left"
            tooltipTriggerSlot={<strong>✨ good morning ☀️</strong>}
            tooltipSlot={<span>betelgeuse, sun sun sun</span>}
        />
    </div>
);

const tooltipOffsetArrowLeftMiddle = () => (
    <div
        style={{
            backgroundColor: 'peachpuff',
            color: 'white',
            margin: '5rem 18rem',
            padding: '1rem',
            width: '50px',
        }}>
        <Tooltip
            isActive={true}
            isCssControlled={false}
            id="sun-tip"
            isInline={false}
            offsetArrow={-10}
            position="right-middle"
            width="120px"
            tooltipTriggerSlot={<strong style={{fontSize: '1.5rem'}}>💁🏽‍♂️</strong>}
            tooltipSlot={<span>betelgeuse, sun sun sun</span>}
        />
    </div>
);

export const staticExamples = [
    {
        name: 'Top center',
        category: 'Offset',
        component: tooltipTriggerTopCenter,
    },
    {
        name: 'Bottom left',
        category: 'Offset',
        component: tooltipTriggerBottomLeft,
    },
    {
        name: 'Bottom right',
        category: 'Offset',
        component: tooltipTriggerBottomRight,
    },
    {
        name: 'Top left',
        category: 'Offset',
        component: tooltipTriggerTopLeft,
    },
    {
        name: 'Left middle',
        category: 'Offset',
        component: tooltipTriggerLeftMiddle,
    },
    {
        name: 'Top right',
        category: 'Offset arrow',
        component: tooltipOffsetArrow,
    },
    {
        name: 'Left middle',
        category: 'Offset arrow',
        component: tooltipOffsetArrowLeftMiddle,
    },
];
