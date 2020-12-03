import React, {Component, useState} from 'react';
import {Tooltip} from '../src/tooltip';
import {TooltipPopover} from '../src/TooltipPopover';
import {Button} from '@cmds/button';
import {InfoIcon} from '@cmds/icon';
import {popoverExamples} from './PopoverExamples';
import {tooltipSlotExamples} from './TooltipSlotExamples';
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

const tooltip = () => (
    <div
        style={{
            backgroundColor: 'teal',
            color: 'white',
            margin: '5rem 18rem',
            padding: '1rem',
            width: '350px',
        }}
    >
        <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
        <Tooltip
            id="default-tip"
            tooltipTriggerSlot={<strong>The Maine</strong>}
            tooltipSlot={<span>Hey I’m just a little tooltip! 👋</span>}
        />
    </div>
);

const tooltipIcon = () => (
    <div
        style={{
            backgroundColor: 'teal',
            color: 'white',
            margin: '5rem 18rem',
            padding: '1rem',
            width: '350px',
        }}
    >
        <h2 style={{color: 'white'}}>
            <Tooltip
                id="inline-tip"
                tooltipTriggerSlot={<InfoIcon size="16" />}
                tooltipSlot={<span>Hey I’m just a little tooltip! 👋</span>}
            />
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
            width: '350px',
        }}
    >
        <h2 style={{color: 'white'}}>
            Hover over{' '}
            <Tooltip
                id="inline-tip"
                tooltipTriggerSlot={<strong>this text here</strong>}
                tooltipSlot={<span>Hey I’m just a little tooltip! 👋</span>}
            />{' '}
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
            width: '350px',
        }}
    >
        <Tooltip
            id="visible-tip"
            isActive={true}
            isInline={true}
            tooltipTriggerSlot={<p>The Maine</p>}
            tooltipSlot={<span>Lovely Little Lonely</span>}
        />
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
                        width: '350px',
                    }}
                >
                    <Tooltip
                        isCssControlled={false}
                        id="visible-tip-toggle"
                        isActive={isActive} isInline={true}
                        tooltipTriggerSlot={<p>The Maine</p>}
                        tooltipSlot={<span>Lovely Little Lonely</span>}
                    />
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
            width: '350px',
        }}
    >
        <Tooltip
            isCssControlled={false}
            id="hidden-tip"
            isActive={false}
            isInline={false}
            tooltipTriggerSlot={<p>There is no tooltip here.</p>}
            tooltipSlot={<span>You should not see me, otherwise something is wrong.</span>}
        />
    </div>
);

const tooltipPosBottomCenter = () => (
    <div
        style={{
            backgroundColor: 'teal',
            color: 'white',
            margin: '5rem 18rem',
            padding: '1rem',
            width: '350px',
        }}
    >
        <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
        <Tooltip
            id="bottom-center-tip"
            isInline={false}
            tooltipTriggerSlot={<p>
                <strong>Hover over me</strong>
            </p>}
            tooltipSlot={<span>Good morning hello! 😸</span>}
        />
    </div>
);

const tooltipPosBottomLeft = () => (
    <div
        style={{
            backgroundColor: 'teal',
            color: 'white',
            margin: '5rem 18rem',
            padding: '1rem',
            width: '350px',
        }}
    >
        <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
        <Tooltip
            id="bottom-left-tip"
            isInline={false}
            position="bottom-left"
            tooltipTriggerSlot={<p>
                <strong>Hover over me</strong>
            </p>}
            tooltipSlot={<span>Woah, can you see me? 😅</span>}
        />
    </div>
);

const tooltipPosBottomRight = () => (
    <div
        style={{
            backgroundColor: 'teal',
            color: 'white',
            margin: '5rem 18rem',
            padding: '1rem',
            width: '350px',
        }}
    >
        <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
        <Tooltip
            id="bottom-right-tip"
            isInline={false}
            position="bottom-right"
            tooltipTriggerSlot={<p>
                <strong>Hover over me</strong>
            </p>}
            tooltipSlot={<span>IS SOMEONE GETTING THE BEST THE BEST THE BEST 🤘</span>}
        />
    </div>
);

const tooltipPosLeftMiddle = () => (
    <div
        style={{
            backgroundColor: 'teal',
            color: 'white',
            margin: '5rem 18rem',
            padding: '1rem',
            width: '350px',
        }}
    >
        <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
        <Tooltip
            id="left-middle-tip"
            isInline={false}
            position="left-middle"
            tooltipTriggerSlot={<p>
                <strong>Hover over me</strong>
            </p>}
            tooltipSlot={<span>Do you remember? 💭</span>}
        />
    </div>
);

const tooltipPosRightMiddle = () => (
    <div
        style={{
            backgroundColor: 'teal',
            color: 'white',
            margin: '5rem 18rem',
            padding: '1rem',
            width: '350px',
        }}
    >
        <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
        <Tooltip
            id="right-middle-tip"
            isInline={false}
            position="right-middle"
            tooltipTriggerSlot={<p>
                <strong>Hover over me</strong>
            </p>}
            tooltipSlot={<span>Happy new year 🎉</span>}
        />
    </div>
);

const tooltipPosTopCenter = () => (
    <div
        style={{
            backgroundColor: 'teal',
            color: 'white',
            margin: '5rem 18rem',
            padding: '1rem',
            width: '350px',
        }}
    >
        <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
        <Tooltip
            id="top-center-tip"
            isInline={false}
            position="top-center"
            tooltipTriggerSlot={
                <p>
                    <strong>Hover over me</strong>
                </p>
            }
            tooltipSlot={<span>You are the dancing queen / king 👑</span>}
        />
    </div>
);

const tooltipPosTopLeft = () => (
    <div
        style={{
            backgroundColor: 'teal',
            color: 'white',
            margin: '5rem 18rem',
            padding: '1rem',
            width: '350px',
        }}
    >
        <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
        <Tooltip
            id="top-left-tip"
            isInline={false}
            position="top-left"
            tooltipTriggerSlot={<p>
                <strong>Hover over me</strong>
            </p>}
            tooltipSlot={<span>wake me up before you go-go 🌞</span>}
        />
    </div>
);

const tooltipPosTopRight = () => (
    <div
        style={{
            backgroundColor: 'teal',
            color: 'white',
            margin: '5rem 18rem',
            padding: '1rem',
            width: '350px',
        }}
    >
        <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
        <Tooltip
            id="top-right-tip"
            isInline={false}
            position="top-right"
            tooltipTriggerSlot={<p>
                <strong>Hover over me</strong>
            </p>}
            tooltipSlot={<span>here comes the sun dudududu ⛅️</span>}
        />
    </div>
);

const tooltipTextOneString = () => (
    <div
        style={{
            backgroundColor: 'teal',
            color: 'white',
            margin: '5rem 18rem',
            padding: '1rem',
            width: '350px',
        }}
    >
        <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
        <Tooltip
            id="one-line-tip"
            isInline={false}
            tooltipTriggerSlot={<p>
                <strong>Hover over me</strong>
            </p>}
            tooltipSlot={<span>Good morning hello! 😸</span>}
        />
    </div>
);

const tooltipTextTwoParagraphs = () => (
    <div
        style={{
            backgroundColor: 'teal',
            color: 'white',
            margin: '5rem 18rem',
            padding: '1rem',
            width: '350px',
        }}
    >
        <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
        <Tooltip
            id="multi-line-tip"
            isInline={false}
            tooltipTriggerSlot={<p>
                <strong>Hover over me</strong>
            </p>}
            tooltipSlot={<div>
                <p>Good morning hello! 😸</p>
                <p>Good evening goodbye! 😽</p>
            </div>}
        />
    </div>
);

const tooltipWidth50 = () => (
    <div
        style={{
            backgroundColor: 'teal',
            color: 'white',
            margin: '5rem 18rem',
            padding: '1rem',
            width: '350px',
        }}
    >
        <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
        <Tooltip
            id="small-tip"
            isInline={false}
            width={50}
            tooltipTriggerSlot={<p>
                <strong>Hover over me</strong>
            </p>}
            tooltipSlot={<span>Hi. 😸</span>}
        />
    </div>
);

const tooltipWidth400 = () => (
    <div
        style={{
            backgroundColor: 'teal',
            color: 'white',
            margin: '5rem 18rem',
            padding: '1rem',
            width: '350px',
        }}
    >
        <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
        <Tooltip
            id="large-tip"
            isInline={false}
            width={400}
            tooltipTriggerSlot={<p>
                <strong>Hover over me</strong>
            </p>}
            tooltipSlot={
                <div>
                    <p>Coraline discovered the door a little while after they moved into the house.</p>
                    <p>
                        It was a very old house -- it had an attic under the roof and a cellar under the ground and an overgrown garden with
                        huge old trees in it.
                    </p>
                    <p>Coraline’s family didn’t own all of the house, it was too big for that. Instead they owned part of it.</p>
                    <p>There were other people who lived in the old house.</p>
                </div>
            }
        />
    </div>
);

const tooltipProtip = () => (
    <div
        style={{
            backgroundColor: 'teal',
            color: 'white',
            margin: '5rem 18rem',
            padding: '1rem',
            width: '350px',
        }}
    >
        <h2 style={{color: 'white'}}>Hover over the bold text below</h2>
        <Tooltip
            id="massive-tip"
            isInline={false}
            position="bottom-left"
            width={1000}
            tooltipTriggerSlot={<p>
                <strong>Hover over me</strong>
            </p>}
            tooltipSlot={
                <p style={{fontSize: '10rem', textAlign: 'center'}}>PRO TIP</p>
            }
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
        }}
    >
        <Tooltip
            isActive={true}
            width={150}
            id="frown-tip"
            isInline={true}
            offset={10}
            position="top-center"
            tooltipTriggerSlot={<p>
                <strong>☹️</strong>
            </p>}
            tooltipSlot={
                <span>that is some tiny tooltip trigger text</span>
            }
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
        }}
    >
        <Tooltip
            isActive={true}
            width={150}
            id="frown-tip"
            isInline={true}
            offset={-9}
            position="bottom-left"
            tooltipTriggerSlot={<p>
                <strong>☹️</strong>
            </p>}
            tooltipSlot={
                <span>that is some tiny tooltip trigger text</span>
            }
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
        }}
    >
        <Tooltip
            isActive={true}
            width={150}
            id="star-tip"
            isInline={true}
            offset={-12}
            position="bottom-right"
            tooltipTriggerSlot={<p style={{fontSize: '10px'}}>
                <strong>🤩</strong>
            </p>}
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
        }}
    >
        <Tooltip
            isActive={true}
            width={150}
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
        }}
    >
        <h2 style={{color: 'white'}}>Hover over the text below</h2>
        <Tooltip
            isActive={true}
            width={150}
            id="hi-tip"
            offset={20}
            position="right-middle"
            tooltipTriggerSlot={<p style={{fontSize: '120px'}}>
                <strong>🤩</strong>
            </p>}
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
        }}
    >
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
        }}
    >
        <Tooltip
            isActive={true}
            isCssControlled={false}
            id="sun-tip"
            isInline={false}
            offsetArrow={-10}
            position="right-middle"
            width={120}
            tooltipTriggerSlot={<strong style={{fontSize: '1.5rem'}}>💁🏽‍♂️</strong>}
            tooltipSlot={<span>betelgeuse, sun sun sun</span>}
        />
    </div>
);

const InteractiveExample = ({controlState: exampleState}) => {

    const [isPopoverActive, setPopoverActive] = useState(true);

    const exampleTooltipPopover = () => {
        const onClose = () => {
            setPopoverActive(false);
        }

        return (
            <div style={{position: 'relative', display: 'flex', justifyContent: 'center'}}>
                <Button appearance="secondary" onClick={() => setPopoverActive(true)}>Show tooltip</Button>
                {isPopoverActive &&
                    <div style={{position: 'absolute', top: 'calc(100% + 16px)'}}>
                        <ReactClickOutside
                            id="tooltip-click-outside"
                            callback={onClose}
                        >
                            <TooltipPopover
                                id="example-tooltip-click-outside"
                                arrowPosition="top-center"
                                type={exampleState.type}
                            >
                                Use ReactClickOutside so that the TooltipPopover can be dismissed by clicking outside. Write your own CSS to position the tooltip.
                            </TooltipPopover>
                        </ReactClickOutside>
                    </div>
                }
            </div>
        );
    }


    return (
        <Spacing below="x-large">
            <Spacing horizontal="x-large">
                {exampleState.isTooltipOnly ? exampleTooltipPopover()
                : (
                    exampleState.type === 'tooltip' ? (
                        <React.Fragment>
                            {exampleState.trigger === 'inline' && `If you want to `}
                            <Tooltip
                                id="example-tooltip"
                                tooltipTriggerSlot={exampleState.trigger === 'inline' ? <strong>add a tooltip</strong> : <InfoIcon size="16" />}
                                tooltipSlot={
                                    <div>
                                        We’ll analyse your subject based on length and words used. We’ll
                                        then suggest if you should review it or if it’s good to go.
                                    </div>
                                }
                                {...{
                                    position: exampleState.position,
                                    cssControlled: !exampleState.alwaysVisible || exampleState.trigger === 'none',
                                    isActive: exampleState.alwaysVisible || exampleState.trigger === 'none',
                                }}
                            />
                            {exampleState.trigger === 'inline' && ` to your page`}
                        </React.Fragment>
                    ) : (
                        <React.Fragment>
                            <Tooltip
                                type="infotip"
                                id="example-tooltip"
                                tooltipTriggerSlot={exampleState.trigger === 'inline' ? <strong>Coffee cup list</strong> : <InfoIcon size="16" />}
                                tooltipSlot={
                                    <div>
                                        You can select to exclude this segment in the Exclude step
                                    </div>
                                }
                                {...{
                                    position: exampleState.position,
                                    cssControlled: !exampleState.alwaysVisible || exampleState.trigger === 'none',
                                    isActive: exampleState.alwaysVisible || exampleState.trigger === 'none',
                                }}
                            />
                        </React.Fragment>
                    )
                )}
            </Spacing>
        </Spacing>
    )
}


const controls = [
    {
        name: 'Type',
        id: 'type',
        type: 'union',
        values: [
            {
                name: 'Tooltip (default)',
                id: 'tooltip',
            },
            {
                name: 'Infotip',
                id: 'infotip',
            },
        ],
    },
    {
        name: 'Tooltip position',
        id: 'position',
        type: 'union',
        values: [
            {
                name: 'Bottom center (default)',
                id: 'bottom-center',
                disableRule: (exampleState: any) => {
                    return exampleState.isTooltipOnly === true;
                },
            },
            {
                name: 'Bottom left',
                id: 'bottom-left',
                disableRule: (exampleState: any) => {
                    return exampleState.isTooltipOnly === true;
                },
            },
            {
                name: 'Bottom right',
                id: 'bottom-right',
                disableRule: (exampleState: any) => {
                    return exampleState.isTooltipOnly === true;
                },
            },
            {
                name: 'Left middle',
                id: 'left-middle',
                disableRule: (exampleState: any) => {
                    return exampleState.isTooltipOnly === true;
                },
            },
            {
                name: 'Right middle',
                id: 'right-middle',
                disableRule: (exampleState: any) => {
                    return exampleState.isTooltipOnly === true;
                },
            },
            {
                name: 'Top center',
                id: 'top-center',
                disableRule: (exampleState: any) => {
                    return exampleState.isTooltipOnly === true;
                },
            },
            {
                name: 'Top right',
                id: 'top-right',
                disableRule: (exampleState: any) => {
                    return exampleState.isTooltipOnly === true;
                },
            },
        ],
    },
    {
        name: 'Tooltip trigger',
        id: 'trigger',
        type: 'union',
        values: [
            {
                name: 'Inline text',
                id: 'inline',
                disableRule: (exampleState: any) => {
                    return exampleState.isTooltipOnly === true;
                },
            },
            {
                name: 'Icon',
                id: 'icon',
                disableRule: (exampleState: any) => {
                    return exampleState.isTooltipOnly === true;
                },
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Always visible',
                id: 'alwaysVisible',
                disableRule: (exampleState: any) => {
                    return exampleState.isTooltipOnly === true;
                },
            },
            {
                name: 'Tooltip only (TooltipPopover)',
                id: 'isTooltipOnly',
                enableRule: (event: any, exampleState: any) => {
                    return {alwaysVisible: true};
                },
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        position: 'bottom-right',
        trigger: 'inline',
        type: 'tooltip',
    },
}

const examples = [
    {
        name: 'Interactive',
        component: InteractiveExample,
        category: 'Interactive',
        controlSetup,
    },
    {
        name: 'Tooltip',
        component: tooltip,
    },
    {
        name: 'Tooltip with icon',
        component: tooltipIcon,
    },
    {
        name: 'Inline tooltip',
        component: tooltipInline,
    },
    {
        name: 'Tooltip always visible',
        category: 'Always visible',
        component: tooltipAlwaysVisible,
    },
    {
        name: 'With toggle',
        category: 'Always visible',
        component: tooltipAlwaysVisibleToggle,
    },
    {
        name: 'Tooltip always hidden',
        component: tooltipAlwaysHidden,
    },
    {
        name: 'Bottom center',
        category: 'Position',
        component: tooltipPosBottomCenter,
    },
    {
        name: 'Bottom left',
        category: 'Position',
        component: tooltipPosBottomLeft,
    },
    {
        name: 'Bottom right',
        category: 'Position',
        component: tooltipPosBottomRight,
    },
    {
        name: 'Left middle',
        category: 'Position',
        component: tooltipPosLeftMiddle,
    },
    {
        name: 'Right middle',
        category: 'Position',
        component: tooltipPosRightMiddle,
    },
    {
        name: 'Top center',
        category: 'Position',
        component: tooltipPosTopCenter,
    },
    {
        name: 'Top left',
        category: 'Position',
        component: tooltipPosTopLeft,
    },
    {
        name: 'Top right',
        category: 'Position',
        component: tooltipPosTopRight,
    },
    {
        name: 'Tooltip text: One string',
        category: 'Custom tooltip width',
        component: tooltipTextOneString,
    },
    {
        name: 'Tooltip text: Two paragraphs',
        component: tooltipTextTwoParagraphs,
    },
    {
        name: 'Tooltip width: 50px',
        category: 'Custom tooltip width',
        component: tooltipWidth50,
    },
    {
        name: 'Tooltip width: 400px',
        category: 'Custom tooltip width',
        component: tooltipWidth400,
    },
    {
        name: 'Tooltip width: PRO TIP 🤣',
        category: 'Custom tooltip width',
        component: tooltipProtip,
    },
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
    ...infotipExamples,
    ...popoverExamples,
    ...tooltipSlotExamples,
];

export {examples};
