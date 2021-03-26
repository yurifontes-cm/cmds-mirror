import React, {Component, useState} from 'react';
import {Tooltip} from '../src/Tooltip';
import {TooltipPopover} from '../src/TooltipPopover';
import {Button} from '@cmds/button';
import {InfoIcon} from '@cmds/icon';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import {Spacing} from '@cmds/spacing';
import {staticExamples} from './StaticExamples';

const InteractiveExample = ({controlState: exampleState}) => {

    const [isPopoverActive, setPopoverActive] = useState(true);

    const exampleTooltipPopover = () => {
        const onClose = () => {
            setPopoverActive(false);
        }

        return (
            <div style={{position: 'relative', display: 'flex', justifyContent: 'center'}}>
                <Button id="hi" appearance="secondary" onClick={() => setPopoverActive(true)}>Show tooltip</Button>
                {isPopoverActive &&
                    <div style={{position: 'absolute', top: 'calc(100% + 16px)'}}>
                        <ReactClickOutside
                            id="tooltip-click-outside"
                            callback={onClose}
                        >
                            <TooltipPopover
                                width={exampleState.width !== 'default' ? exampleState.width : undefined}
                                id="example-tooltip-click-outside"
                                arrowPosition="top-center"
                                type={exampleState.type}
                                textAlign={exampleState.textAlign}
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
                                width={exampleState.width !== 'default' ? exampleState.width : undefined}
                                id="example-tooltip"
                                tooltipTriggerSlot={exampleState.trigger === 'inline' ? <strong>add a tooltip</strong> : <InfoIcon size="16" />}
                                tooltipSlot={
                                    <div>
                                        We’ll analyse your subject based on length and words used. We’ll
                                        then suggest if you should review it or if it’s good to go.
                                    </div>
                                }
                                {...{
                                    textAlign: exampleState.textAlign,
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
                                width={exampleState.width !== 'default' ? exampleState.width : undefined}
                                type="infotip"
                                id="example-tooltip"
                                tooltipTriggerSlot={exampleState.trigger === 'inline' ? <strong>Coffee cup list</strong> : <InfoIcon size="16" />}
                                tooltipSlot={
                                    <div>
                                        You can select to exclude this segment in the Exclude step
                                    </div>
                                }
                                {...{
                                    textAlign: exampleState.textAlign,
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
        name: 'Tooltip width',
        id: 'width',
        type: 'union',
        values: [
            {
                name: 'Default (268px)',
                id: 'default',
            },
            {
                name: '150px',
                id: '150px',
            },
            {
                name: '300px',
                id: '300px',
            },
            {
                name: '40vw',
                id: '40vw',
            },
            {
                name: '20rem',
                id: '20rem',
            },
            {
                name: 'Auto',
                id: 'auto',
            },
        ],
    },
    {
        name: 'Text align',
        id: 'textAlign',
        type: 'union',
        values: [
            {
                name: 'Undefined (default – left)',
                id: 'undefined',
            },
            {
                name: 'Center',
                id: 'center',
            },
            {
                name: 'Left',
                id: 'left',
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
        width: 'default',
        type: 'tooltip',
        textAlign: 'center',
    },
}

const examples = [
    {
        name: 'Interactive',
        component: InteractiveExample,
        category: 'Interactive',
        controlSetup,
    },
    ...staticExamples,
];

export {examples};
