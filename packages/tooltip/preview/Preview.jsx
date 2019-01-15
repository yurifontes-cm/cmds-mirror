import React, { Component } from 'react';
import { ReactPreviewApp } from '@cm-utils/react-preview-app';
import './Preview.css';
import '@cm-utils/react-preview-app/dist/component.css';
import {Tooltip} from '../src/tooltip';
import {Button} from '@cmds/button';
import {Input} from '@cmds/input';

class Preview extends Component {
    render() {
        return <ReactPreviewApp examples={examples} />;
    }
}

class TooltipContainer extends Component {
    constructor() {
        super();
        this.state = {
            isActive: true
        };
    }

    onClick = () => {
        console.log('toggled!');
        this.setState((state, props) => ({ isActive: !state.isActive }));
    };

    render() {
        const { children: render } = this.props;
        const { isActive } = this.state;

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
        }}>
        <h2 style={{ color: 'white' }}>Hover over the bold text below</h2>
        <Tooltip id="default-tip">
            <strong>The Maine</strong>
            <span>Hey I’m just a little tooltip! 👋</span>
        </Tooltip>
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
        }}>
        <h2 style={{ color: 'white' }}>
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
        <Tooltip
            cssControlled={false}
            id="visible-tip"
            isActive={true}
            isInline={false}
        >
            <p>The Maine</p>
            <span>Lovely Little Lonely</span>
        </Tooltip>
    </div>
);

const tooltipAlwaysVisibleToggle = () => (
    <TooltipContainer>
        {({ isActive, onClick }) => (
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
                    <Tooltip
                        cssControlled={false}
                        id="visible-tip-toggle"
                        isActive={isActive}
                        isInline={false}
                    >
                        <Input label="Band name" />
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
        }}>
        <Tooltip cssControlled={false}
id="hidden-tip"
isActive={false}
isInline={false}>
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
        }}>
        <h2 style={{ color: 'white' }}>Hover over the bold text below</h2>
        <Tooltip id="bottom-center-tip"
isInline={false}>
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
        }}>
        <h2 style={{ color: 'white' }}>Hover over the bold text below</h2>
        <Tooltip id="bottom-left-tip"
isInline={false}
position="bottom-left">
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
        }}>
        <h2 style={{ color: 'white' }}>Hover over the bold text below</h2>
        <Tooltip id="bottom-right-tip"
isInline={false}
position="bottom-right">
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
        }}>
        <h2 style={{ color: 'white' }}>Hover over the bold text below</h2>
        <Tooltip id="left-middle-tip"
isInline={false}
position="left-middle">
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
        }}>
        <h2 style={{ color: 'white' }}>Hover over the bold text below</h2>
        <Tooltip id="right-middle-tip"
isInline={false}
position="right-middle">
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
        }}>
        <h2 style={{ color: 'white' }}>Hover over the bold text below</h2>
        <Tooltip id="top-center-tip"
isInline={false}
position="top-center">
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
        }}>
        <h2 style={{ color: 'white' }}>Hover over the bold text below</h2>
        <Tooltip id="top-left-tip"
isInline={false}
position="top-left">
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
        }}>
        <h2 style={{ color: 'white' }}>Hover over the bold text below</h2>
        <Tooltip id="top-right-tip"
isInline={false}
position="top-right">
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
        }}>
        <h2 style={{ color: 'white' }}>Hover over the bold text below</h2>
        <Tooltip id="one-line-tip"
isInline={false}>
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
        }}>
        <h2 style={{ color: 'white' }}>Hover over the bold text below</h2>
        <Tooltip id="multi-line-tip"
isInline={false}>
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
        }}>
        <h2 style={{ color: 'white' }}>Hover over the bold text below</h2>
        <Tooltip id="small-tip"
isInline={false}
width="50">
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
        }}>
        <h2 style={{ color: 'white' }}>Hover over the bold text below</h2>
        <Tooltip id="large-tip"
isInline={false}
width="400">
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
        }}>
        <h2 style={{ color: 'white' }}>Hover over the bold text below</h2>
        <Tooltip id="massive-tip"
isInline={false}
position="bottom-left"
width="1000">
            <p>
                <strong>Hover over me</strong>
            </p>
            <p style={{ fontSize: '10rem', textAlign: 'center' }}>PRO TIP</p>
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
        }}>
        <h2 style={{ color: 'white' }}>Hover over the text below</h2>
        <Tooltip id="frown-tip"
isInline={false}
offset={-9}
position="bottom-left">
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
        }}>
        <h2 style={{ color: 'white' }}>Hover over the text below</h2>
        <Tooltip id="star-tip"
isInline={false}
offset={-12}
position="bottom-right">
            <p style={{ fontSize: '10px' }}>
                <strong>🤩</strong>
            </p>
            that is some tiny tooltip trigger text
        </Tooltip>
    </div>
);

const tooltipTriggerTopRight = () => (
    <div
        style={{
            backgroundColor: 'teal',
            color: 'white',
            margin: '5rem 18rem',
            padding: '1rem',
            width: '350px'
        }}>
        <h2 style={{ color: 'white' }}>Hover over the text below</h2>
        <Tooltip id="star-tip"
isInline={false}
offset={-12}
position="top-right">
            <p style={{ fontSize: '10px' }}>
                <strong>🤩</strong>
            </p>
            that is some tiny tooltip trigger text
        </Tooltip>
    </div>
);

const examples = [
    {
        name: 'Tooltip, CSS controlled',
        component: tooltip
    },
    {
        name: 'Inline tooltip',
        component: tooltipInline
    },
    {
        name: 'Tooltip always visible',
        component: tooltipAlwaysVisible
    },
    {
        name: 'Tooltip always visible with toggle',
        component: tooltipAlwaysVisibleToggle
    },
    {
        name: 'Tooltip always hidden',
        component: tooltipAlwaysHidden
    },
    {
        name: 'Tooltip position: Bottom center',
        component: tooltipPosBottomCenter
    },
    {
        name: 'Tooltip position: Bottom left',
        component: tooltipPosBottomLeft
    },
    {
        name: 'Tooltip position: Bottom right',
        component: tooltipPosBottomRight
    },
    {
        name: 'Tooltip position: Left middle',
        component: tooltipPosLeftMiddle
    },
    {
        name: 'Tooltip position: Right middle',
        component: tooltipPosRightMiddle
    },
    {
        name: 'Tooltip position: Top center',
        component: tooltipPosTopCenter
    },
    {
        name: 'Tooltip position: Top left',
        component: tooltipPosTopLeft
    },
    {
        name: 'Tooltip position: Top right',
        component: tooltipPosTopRight
    },
    {
        name: 'Tooltip text: One string',
        component: tooltipTextOneString
    },
    {
        name: 'Tooltip text: Two paragraphs',
        component: tooltipTextTwoParagraphs
    },
    {
        name: 'Tooltip width: 50px',
        component: tooltipWidth50
    },
    {
        name: 'Tooltip width: 400px',
        component: tooltipWidth400
    },
    {
        name: 'Tooltip width: PRO TIP 🤣',
        component: tooltipProtip
    },
    {
        name: 'Small tooltip trigger: Bottom left',
        component: tooltipTriggerBottomLeft
    },
    {
        name: 'Small tooltip trigger: Bottom right',
        component: tooltipTriggerBottomRight
    },
    {
        name: 'Small tooltip trigger: Top right',
        component: tooltipTriggerTopRight
    },
];

export { Preview };
