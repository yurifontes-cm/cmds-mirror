import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {Tooltip, TooltipPopover} from '@cmds/tooltip';
import {Spacing} from '@cmds/spacing';
import {InfoIcon} from '@cmds/icon';
import {Button} from '@cmds/button';
import {AddIcon, CloseCircleIcon} from '@cmds/icon';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ConditionalProperty} from '../../../components/ExampleCode/ExampleCode';

/**
 * 1. The rules for controls, code generation also uses these to figure out what to do.
 */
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

/**
 * 2. Conditional rules used only for code generation, choose what options cause what overrides.
 */
const conditionalProperties: ConditionalProperty[] = [];

/**
 * 3. The attribues/options are a special case and add things inside the component tag, we render them as a string
 */
const mappedOptions: {[key: string]: (state: any) => void} = {};

const TooltipExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        position: 'bottom-right',
        trigger: 'inline',
        type: 'tooltip',
        width: 'default',
        textAlign: 'undefined',
    });

    const [isPopoverActive, setPopoverActive] = useState(true);

    useEffect(() => {
        const queryProps = getPropsFromQueryString();
        const allowedProps = controls.reduce((acc, curr) => {
            if (curr.type === 'options') {
                const propsSet = curr.values.map((value) => {
                    return value.id;
                });

                return [...acc, ...propsSet];
            }

            const allowedProp = curr.id;

            return [...acc, allowedProp];
        }, []);

        const queryState = allowedProps.reduce((acc, curr) => {
            const propValue = queryProps[curr];
            if (propValue === undefined) {
                return {...acc};
            }

            return {
                ...acc,
                [curr]: propValue,
            };
        }, {});

        setExampleState({
            ...exampleState,
            ...queryState,
        });
    }, []);

    useEffect(() => {
        setQueryFromState({
            state: exampleState,
        });
        // any time exampleState changes, change the url
    }, [exampleState]);

    const exampleTooltipPopover = () => {
        const onClose = () => {
            setPopoverActive(false);
        };

        return (
            <div style={{position: 'relative', display: 'flex', justifyContent: 'center'}}>
                <Button appearance="secondary" onClick={() => setPopoverActive(true)}>
                    Show tooltip
                </Button>
                {isPopoverActive && (
                    <div style={{position: 'absolute', top: 'calc(100% + 16px)'}}>
                        <ReactClickOutside id="tooltip-click-outside" callback={onClose}>
                            <TooltipPopover
                                id="example-tooltip-click-outside"
                                arrowPosition="top-center"
                                type={exampleState.type}
                                width={exampleState.width !== 'default' ? exampleState.width : undefined}>
                                Use ReactClickOutside so that the TooltipPopover can be dismissed by clicking outside.
                                Write your own CSS to position the tooltip.
                            </TooltipPopover>
                        </ReactClickOutside>
                    </div>
                )}
            </div>
        );
    };

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        componentSlot={
                            <Spacing below="x-large">
                                <Spacing horizontal="x-large">
                                    {exampleState.isTooltipOnly ? (
                                        exampleTooltipPopover()
                                    ) : exampleState.type === 'tooltip' ? (
                                        <React.Fragment>
                                            {exampleState.trigger === 'inline' && `If you want to `}
                                            <Tooltip
                                                id="example-tooltip"
                                                width={exampleState.width !== 'default' ? exampleState.width : undefined}
                                                textAlign={exampleState.textAlign !== 'undefined' ? exampleState.textAlign : undefined}
                                                tooltipTriggerSlot={
                                                    exampleState.trigger === 'inline' ? (
                                                        <strong>add a tooltip</strong>
                                                    ) : (
                                                        <InfoIcon size="16" />
                                                    )
                                                }
                                                tooltipSlot={
                                                    <div>
                                                        We’ll analyse your subject based on length and words used. We’ll
                                                        then suggest if you should review it or if it’s good to go.
                                                    </div>
                                                }
                                                {...{
                                                    position: exampleState.position,
                                                    cssControlled:
                                                        !exampleState.alwaysVisible || exampleState.trigger === 'none',
                                                    isActive:
                                                        exampleState.alwaysVisible || exampleState.trigger === 'none',
                                                }}
                                            />
                                            {exampleState.trigger === 'inline' && ` to your page`}
                                        </React.Fragment>
                                    ) : (
                                        <React.Fragment>
                                            <Tooltip
                                                type="infotip"
                                                width={exampleState.width !== 'default' ? exampleState.width : undefined}
                                                textAlign={exampleState.textAlign !== 'undefined' ? exampleState.textAlign : undefined}
                                                id="example-tooltip"
                                                tooltipTriggerSlot={
                                                    exampleState.trigger === 'inline' ? (
                                                        <strong>Coffee cup list</strong>
                                                    ) : (
                                                        <InfoIcon size="16" />
                                                    )
                                                }
                                                tooltipSlot={
                                                    <div>
                                                        You can select to exclude this segment in the Exclude step
                                                    </div>
                                                }
                                                {...{
                                                    position: exampleState.position,
                                                    cssControlled:
                                                        !exampleState.alwaysVisible || exampleState.trigger === 'none',
                                                    isActive:
                                                        exampleState.alwaysVisible || exampleState.trigger === 'none',
                                                }}
                                            />
                                        </React.Fragment>
                                    )}
                                </Spacing>
                            </Spacing>
                        }
                    />
                    <ExampleControls
                        exampleState={exampleState}
                        controls={controls}
                        onChangeExampleState={(newState) => {
                            setExampleState(newState);
                        }}
                    />
                </div>
            </div>
            <ExampleCode
                hiddenProps={['trigger', 'isTooltipOnly', 'alwaysVisible']}
                name={exampleState.isTooltipOnly ? `TooltipPopover` : `Tooltip`}
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={conditionalProperties}
                mappedOptions={mappedOptions}
                overrideOutput={`
import React, {useState} from 'react';
import {Tooltip, TooltipPopover} from '@cmds/tooltip';
// Use ReactClickOutside if you would like the tooltip popover to be dismissed when clicked outside
import {ReactClickOutside} from '@cm-utils/react-click-outside';

const Example = () => {
${
    exampleState.isTooltipOnly
        ? `
    const tooltipPopoverClickOutside = () => {
    const [isPopoverActive, setPopoverActive] = useState(true);

    const onClose = () => {
        setPopoverActive(false);
    }`
        : ``
}
    return (${
        exampleState.isTooltipOnly
            ? `
        <div>
            <Button onClick={() => setPopoverActive(true)}>Show tooltip</Button>
            {isPopoverActive &&
                <ReactClickOutside
                    id="tooltip-click-outside"
                    callback={onClose}
                >
                    <TooltipPopover ${
                        exampleState.type === 'infotip'
                            ? `
                        type="infotip"`
                            : ''
                    } ${
                      exampleState.width !== 'default'
                      ? `
                        width="${exampleState.width}"`
                      : ''
                  } ${
                      exampleState.textAlign !== 'undefined'
                          ? `
                        textAlign="${exampleState.textAlign}"`
                          : ''
                  }
                        id="example-tooltip-click-outside"
                        arrowPosition="top-center" // top-center is default; note that the value is based on the arrow position
                    >
                        Click outside the tooltip to dismiss
                    </TooltipPopover>
                </ReactClickOutside>
            }
    </div>`
            : `
        <Tooltip
            id="example-tooltip" ${
                exampleState.position !== 'bottom-center'
                    ? `
            position="${exampleState.position}"`
                    : ''
            } ${
                  exampleState.type === 'infotip'
                      ? `
            type="infotip"`
                      : ''
              } ${
                  exampleState.width !== 'default'
                      ? `
            width="${exampleState.width}"`
                      : ''
              } ${
                  exampleState.textAlign !== 'undefined'
                      ? `
            textAlign="${exampleState.textAlign}"`
                      : ''
              } ${
                  exampleState.trigger === 'inline'
                      ? `
            tooltipTriggerSlot={<strong>${
                exampleState.type === 'infotip' ? 'Coffee cup list' : 'add a tooltip'
            }</strong>}`
                      : ''
              }${
                  exampleState.trigger === 'icon'
                      ? `
            tooltipTriggerSlot={<InfoIcon size="16" />}`
                      : ''
              }
            tooltipSlot={<div>We’ll analyse your subject based on length and words used. We’ll then suggest if you should review it or if it’s good to go.</div>}
        />`
    }
    );
}

export {Example};`}
            />
        </div>
    );
};

export {TooltipExamples};
