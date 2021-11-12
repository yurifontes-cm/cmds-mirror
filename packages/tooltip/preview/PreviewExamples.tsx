import React, {Component, useState} from 'react';
import {Tooltip} from '../src/Tooltip';
import {TooltipPopover} from '../src/TooltipPopover';
import {Button} from '@cmds/button';
import {Icon, InfoIcon, StarIcon} from '@cmds/icon';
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

    const tooltipTrigger = {
        'inline': <strong>add a tooltip</strong>,
        'icon': <InfoIcon size="16" />,
        'button': <button className="c-preview-button" onClick={() => {console.log('Clicked the star button')}}>
            <StarIcon size="base" />
        </button>,
    }

    const infotipTrigger = {
        'inline': <strong>Coffee cup list</strong>,
        'icon': <InfoIcon size="16" />,
        'button': <button className="c-preview-button" onClick={() => {console.log('Clicked the segment button')}}>
            <Icon size="base">
                <path
                    d="M18.465 10.835l3.707-3.3.07-.07.074-.1.042-.07.04-.09.023-.067.026-.122.008-.116-.003-.08-.023-.13-.036-.108-.034-.075-.074-.115-.049-.063-.026-.025-.037-.038-3.708-3.3a.85.85 0 00-1.415.634l.008.12c.028.196.124.378.277.515l2.039 1.815h-5.43c-1.441 0-2.33.733-3.298 2.316l-.386.66c-.944 1.65-1.401 2.124-2.215 2.124H2.6a.85.85 0 100 1.7h5.445c.777 0 1.23.431 2.089 1.906l.373.646.139.232c.968 1.583 1.857 2.316 3.298 2.316h5.429l-2.038 1.815a.848.848 0 00-.07 1.2.85.85 0 001.2.07l3.758-3.35.041-.049.078-.113.04-.078.028-.073.024-.085.013-.072.008-.115-.003-.08-.023-.13-.026-.083-.03-.072-.042-.077-.075-.106-.02-.023-.066-.066-3.705-3.298a.85.85 0 00-1.415.635l.008.119c.028.197.124.38.277.516l2.039 1.815h-5.43c-.773 0-1.224-.43-2.083-1.903l-.266-.462c-.547-.942-.91-1.46-1.388-1.885.479-.426.84-.943 1.388-1.885l.266-.462c.859-1.472 1.31-1.903 2.083-1.903h5.429l-2.038 1.815a.848.848 0 00-.07 1.2.85.85 0 001.2.07z"
                />
            </Icon>
        </button>,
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
                                isTriggerFocusableElement={exampleState.trigger === 'button'}
                                width={exampleState.width !== 'default' ? exampleState.width : undefined}
                                id="example-tooltip"
                                tooltipTriggerSlot={tooltipTrigger[exampleState.trigger]}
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
                                isTriggerFocusableElement={exampleState.trigger === 'button'}
                                width={exampleState.width !== 'default' ? exampleState.width : undefined}
                                type="infotip"
                                id="example-tooltip"
                                tooltipTriggerSlot={infotipTrigger[exampleState.trigger]}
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
        name: 'Component',
        id: 'viewCategory',
        type: 'union',
        values: [
            {
                name: 'Tooltip',
                id: 'component-tooltip',
            },
            {
                name: 'TooltipPopover (bubble only)',
                id: 'component-popover',
            },
            {
                name: 'TooltipControlled',
                id: 'component-tooltipcontrolled',
            },
        ],
    },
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
            {
                name: 'Button',
                id: 'button',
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
        viewCategories: ['component-tooltip'],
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
                name: 'Undefined (default)',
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
        viewCategory: 'component-tooltip',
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
