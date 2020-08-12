import React, {Component} from 'react';
import {Tooltip} from '../src/tooltip';
import {TooltipPopover} from '../src/TooltipPopover';
import {Button} from '@cmds/button';
import {InfoIcon} from '@cmds/icon';
import {popoverExamples} from './PopoverExamples';
import {tooltipSlotExamples} from './TooltipSlotExamples';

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
            isActive: true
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
            onClick: this.onClick
        });
    }
}

const tooltip = () => (
    <div
        style={{
            backgroundColor: 'teal',
            color: 'white',
            margin: '5rem 18rem',
            padding: '1rem',
            width: '350px'
        }}
    >
        <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
        <Tooltip id="default-tip">
            <strong>The Maine</strong>
            <span>Hey I’m just a little tooltip! 👋</span>
        </Tooltip>
    </div>
);

const tooltipIcon = () => (
    <div
        style={{
            backgroundColor: 'teal',
            color: 'white',
            margin: '5rem 18rem',
            padding: '1rem',
            width: '350px'
        }}
    >
        <h2 style={{color: 'white'}}>
            <Tooltip id="inline-tip">
                <InfoIcon size="16" />
                <span>Hey I’m just a little tooltip! 👋</span>
            </Tooltip>
        </h2>
    </div>
);

const tooltipInline = () => (
    <div
        style={{
            backgroundColor: 'teal',
            color: 'white',
            margin: '5rem 18rem',
            padding: '1rem',
            width: '350px'
        }}
    >
        <h2 style={{color: 'white'}}>
            Hover over{' '}
            <Tooltip id="inline-tip">
                <strong>this text here</strong>
                <span>Hey I’m just a little tooltip! 👋</span>
            </Tooltip>{' '}
            please
        </h2>
    </div>
);

const tooltipAlwaysVisible = () => (
    <div
        style={{
            backgroundColor: 'teal',
            color: 'white',
            margin: '5rem 18rem',
            padding: '1rem',
            width: '350px'
        }}
    >
        <Tooltip id="visible-tip" isActive={true} isInline={true}>
            <p>The Maine</p>
            <span>Lovely Little Lonely</span>
        </Tooltip>
    </div>
);

const tooltipAlwaysVisibleToggle = () => (
    <TooltipContainer>
        {({isActive, onClick}) => (
            <div>
                <div
                    style={{
                        backgroundColor: 'teal',
                        color: 'white',
                        margin: '5rem 18rem',
                        padding: '1rem',
                        width: '350px'
                    }}
                >
                    <Tooltip cssControlled={false} id="visible-tip-toggle" isActive={isActive} isInline={true}>
                        <p>The Maine</p>
                        <span>Lovely Little Lonely</span>
                    </Tooltip>
                </div>
                <Button onClick={onClick}>hide the tooltip</Button>
            </div>
        )}
    </TooltipContainer>
);

const tooltipAlwaysHidden = () => (
    <div
        style={{
            backgroundColor: 'teal',
            color: 'white',
            margin: '5rem 18rem',
            padding: '1rem',
            width: '350px'
        }}
    >
        <Tooltip cssControlled={false} id="hidden-tip" isActive={false} isInline={false}>
            <p>There is no tooltip here.</p>
            <span>You should not see me, otherwise something is wrong.</span>
        </Tooltip>
    </div>
);

const tooltipPosBottomCenter = () => (
    <div
        style={{
            backgroundColor: 'teal',
            color: 'white',
            margin: '5rem 18rem',
            padding: '1rem',
            width: '350px'
        }}
    >
        <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
        <Tooltip id="bottom-center-tip" isInline={false}>
            <p>
                <strong>Hover over me</strong>
            </p>
            <span>Good morning hello! 😸</span>
        </Tooltip>
    </div>
);

const tooltipPosBottomLeft = () => (
    <div
        style={{
            backgroundColor: 'teal',
            color: 'white',
            margin: '5rem 18rem',
            padding: '1rem',
            width: '350px'
        }}
    >
        <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
        <Tooltip id="bottom-left-tip" isInline={false} position="bottom-left">
            <p>
                <strong>Hover over me</strong>
            </p>
            Woah, can you see me? 😅
        </Tooltip>
    </div>
);

const tooltipPosBottomRight = () => (
    <div
        style={{
            backgroundColor: 'teal',
            color: 'white',
            margin: '5rem 18rem',
            padding: '1rem',
            width: '350px'
        }}
    >
        <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
        <Tooltip id="bottom-right-tip" isInline={false} position="bottom-right">
            <p>
                <strong>Hover over me</strong>
            </p>
            IS SOMEONE GETTING THE BEST THE BEST THE BEST 🤘
        </Tooltip>
    </div>
);

const tooltipPosLeftMiddle = () => (
    <div
        style={{
            backgroundColor: 'teal',
            color: 'white',
            margin: '5rem 18rem',
            padding: '1rem',
            width: '350px'
        }}
    >
        <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
        <Tooltip id="left-middle-tip" isInline={false} position="left-middle">
            <p>
                <strong>Hover over me</strong>
            </p>
            Do you remember? 💭
        </Tooltip>
    </div>
);

const tooltipPosRightMiddle = () => (
    <div
        style={{
            backgroundColor: 'teal',
            color: 'white',
            margin: '5rem 18rem',
            padding: '1rem',
            width: '350px'
        }}
    >
        <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
        <Tooltip id="right-middle-tip" isInline={false} position="right-middle">
            <p>
                <strong>Hover over me</strong>
            </p>
            Happy new year 🎉
        </Tooltip>
    </div>
);

const tooltipPosTopCenter = () => (
    <div
        style={{
            backgroundColor: 'teal',
            color: 'white',
            margin: '5rem 18rem',
            padding: '1rem',
            width: '350px'
        }}
    >
        <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
        <Tooltip id="top-center-tip" isInline={false} position="top-center">
            <p>
                <strong>Hover over me</strong>
            </p>
            You are the dancing queen / king 👑
        </Tooltip>
    </div>
);

const tooltipPosTopLeft = () => (
    <div
        style={{
            backgroundColor: 'teal',
            color: 'white',
            margin: '5rem 18rem',
            padding: '1rem',
            width: '350px'
        }}
    >
        <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
        <Tooltip id="top-left-tip" isInline={false} position="top-left">
            <p>
                <strong>Hover over me</strong>
            </p>
            wake me up before you go-go 🌞
        </Tooltip>
    </div>
);

const tooltipPosTopRight = () => (
    <div
        style={{
            backgroundColor: 'teal',
            color: 'white',
            margin: '5rem 18rem',
            padding: '1rem',
            width: '350px'
        }}
    >
        <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
        <Tooltip id="top-right-tip" isInline={false} position="top-right">
            <p>
                <strong>Hover over me</strong>
            </p>
            here comes the sun dudududu ⛅️
        </Tooltip>
    </div>
);

const tooltipTextOneString = () => (
    <div
        style={{
            backgroundColor: 'teal',
            color: 'white',
            margin: '5rem 18rem',
            padding: '1rem',
            width: '350px'
        }}
    >
        <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
        <Tooltip id="one-line-tip" isInline={false}>
            <p>
                <strong>Hover over me</strong>
            </p>
            Good morning hello! 😸
        </Tooltip>
    </div>
);

const tooltipTextTwoParagraphs = () => (
    <div
        style={{
            backgroundColor: 'teal',
            color: 'white',
            margin: '5rem 18rem',
            padding: '1rem',
            width: '350px'
        }}
    >
        <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
        <Tooltip id="multi-line-tip" isInline={false}>
            <p>
                <strong>Hover over me</strong>
            </p>
            <div>
                <p>Good morning hello! 😸</p>
                <p>Good evening goodbye! 😽</p>
            </div>
        </Tooltip>
    </div>
);

const tooltipWidth50 = () => (
    <div
        style={{
            backgroundColor: 'teal',
            color: 'white',
            margin: '5rem 18rem',
            padding: '1rem',
            width: '350px'
        }}
    >
        <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
        <Tooltip id="small-tip" isInline={false} width={50}>
            <p>
                <strong>Hover over me</strong>
            </p>
            Hi. 😸
        </Tooltip>
    </div>
);

const tooltipWidth400 = () => (
    <div
        style={{
            backgroundColor: 'teal',
            color: 'white',
            margin: '5rem 18rem',
            padding: '1rem',
            width: '350px'
        }}
    >
        <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
        <Tooltip id="large-tip" isInline={false} width={400}>
            <p>
                <strong>Hover over me</strong>
            </p>
            <div>
                <p>Coraline discovered the door a little while after they moved into the house.</p>
                <p>
                    It was a very old house -- it had an attic under the roof and a cellar under the ground and an overgrown garden with
                    huge old trees in it.
                </p>
                <p>Coraline’s family didn’t own all of the house, it was too big for that. Instead they owned part of it.</p>
                <p>There were other people who lived in the old house.</p>
            </div>
        </Tooltip>
    </div>
);

const tooltipProtip = () => (
    <div
        style={{
            backgroundColor: 'teal',
            color: 'white',
            margin: '5rem 18rem',
            padding: '1rem',
            width: '350px'
        }}
    >
        <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
        <Tooltip id="massive-tip" isInline={false} position="bottom-left" width={1000}>
            <p>
                <strong>Hover over me</strong>
            </p>
            <p style={{fontSize: '10rem', textAlign: 'center'}}>PRO TIP</p>
        </Tooltip>
    </div>
);

const tooltipTriggerBottomLeft = () => (
    <div
        style={{
            backgroundColor: 'teal',
            color: 'white',
            margin: '5rem 18rem',
            padding: '1rem',
            width: '350px'
        }}
    >
        <Tooltip isActive={true} width={150} id="frown-tip" isInline={true} offset={-9} position="bottom-left">
            <p>
                <strong>☹️</strong>
            </p>
            that is some tiny tooltip trigger text
        </Tooltip>
    </div>
);

const tooltipTriggerBottomRight = () => (
    <div
        style={{
            backgroundColor: 'teal',
            color: 'white',
            margin: '5rem 18rem',
            padding: '1rem',
            width: '350px'
        }}
    >
        <Tooltip isActive={true} width={150} id="star-tip" isInline={true} offset={-12} position="bottom-right">
            <p style={{fontSize: '10px'}}>
                <strong>🤩</strong>
            </p>
            that is some tiny tooltip trigger text
        </Tooltip>
    </div>
);

const tooltipTriggerTopLeft = () => (
    <div
        style={{
            backgroundColor: 'teal',
            color: 'white',
            margin: '5rem 18rem',
            padding: '1rem',
            width: '350px'
        }}
    >
        <Tooltip isActive={true} width={150} id="star-tip" isInline={false} offset={-12} position="top-left">
            <p style={{fontSize: '10px'}}>
                <strong>🤩</strong>
            </p>
            that is some tiny tooltip trigger text
        </Tooltip>
    </div>
);

const tooltipTriggerLeftMiddle = () => (
    <div
        style={{
            backgroundColor: 'teal',
            color: 'white',
            margin: '5rem 18rem',
            padding: '1rem',
            width: '350px'
        }}
    >
        <h2 style={{color: 'white'}}>Hover over the text below</h2>
        <Tooltip isActive={true} width={150} id="hi-tip" offset={20} position="right-middle">
            <p style={{fontSize: '120px'}}>
                <strong>🤩</strong>
            </p>
            ohai DERRRR
        </Tooltip>
    </div>
);

const tooltipOffsetArrow = () => (
    <div
        style={{
            backgroundColor: 'teal',
            color: 'white',
            margin: '5rem 18rem',
            padding: '1rem',
            width: '350px'
        }}
    >
        <Tooltip
            isActive={true}
            cssControlled={false}
            id="sun-tip"
            isInline={false}
            offsetArrow={25}
            position="bottom-left"
        >
            <strong>✨ good morning ☀️</strong>
            betelgeuse, sun sun sun
        </Tooltip>
    </div>
);

const tooltipOffsetArrowLeftMiddle = () => (
    <div
        style={{
            backgroundColor: 'peachpuff',
            color: 'white',
            margin: '5rem 18rem',
            padding: '1rem',
            width: '50px'
        }}
    >
        <Tooltip
            isActive={true}
            cssControlled={false}
            id="sun-tip"
            isInline={false}
            offsetArrow={-10}
            position="right-middle"
            width={120}
        >
            <strong style={{fontSize: '1.5rem'}}>💁🏽‍♂️</strong>
            betelgeuse, sun sun sun
        </Tooltip>
    </div>
);


const examples = [
    {
        name: 'Tooltip',
        component: tooltip
    },
    {
        name: 'Tooltip with icon',
        component: tooltipIcon
    },
    {
        name: 'Inline tooltip',
        component: tooltipInline
    },
    {
        name: 'Tooltip always visible',
        category: 'Always visible',
        component: tooltipAlwaysVisible
    },
    {
        name: 'With toggle',
        category: 'Always visible',
        component: tooltipAlwaysVisibleToggle
    },
    {
        name: 'Tooltip always hidden',
        component: tooltipAlwaysHidden
    },
    {
        name: 'Bottom center',
        category: 'Position',
        component: tooltipPosBottomCenter
    },
    {
        name: 'Bottom left',
        category: 'Position',
        component: tooltipPosBottomLeft
    },
    {
        name: 'Bottom right',
        category: 'Position',
        component: tooltipPosBottomRight
    },
    {
        name: 'Left middle',
        category: 'Position',
        component: tooltipPosLeftMiddle
    },
    {
        name: 'Right middle',
        category: 'Position',
        component: tooltipPosRightMiddle
    },
    {
        name: 'Top center',
        category: 'Position',
        component: tooltipPosTopCenter
    },
    {
        name: 'Top left',
        category: 'Position',
        component: tooltipPosTopLeft
    },
    {
        name: 'Top right',
        category: 'Position',
        component: tooltipPosTopRight
    },
    {
        name: 'Tooltip text: One string',
        category: 'Custom tooltip width',
        component: tooltipTextOneString
    },
    {
        name: 'Tooltip text: Two paragraphs',
        component: tooltipTextTwoParagraphs
    },
    {
        name: 'Tooltip width: 50px',
        category: 'Custom tooltip width',
        component: tooltipWidth50
    },
    {
        name: 'Tooltip width: 400px',
        category: 'Custom tooltip width',
        component: tooltipWidth400
    },
    {
        name: 'Tooltip width: PRO TIP 🤣',
        category: 'Custom tooltip width',
        component: tooltipProtip
    },
    {
        name: 'Bottom left',
        category: 'Offset',
        component: tooltipTriggerBottomLeft
    },
    {
        name: 'Bottom right',
        category: 'Offset',
        component: tooltipTriggerBottomRight
    },
    {
        name: 'Top left',
        category: 'Offset',
        component: tooltipTriggerTopLeft
    },
    {
        name: 'Left middle',
        category: 'Offset',
        component: tooltipTriggerLeftMiddle
    },
    {
        name: 'Top right',
        category: 'Offset arrow',
        component: tooltipOffsetArrow
    },
    {
        name: 'Left middle',
        category: 'Offset arrow',
        component: tooltipOffsetArrowLeftMiddle
    },
    ...popoverExamples,
    ...tooltipSlotExamples,
];

export {examples};
