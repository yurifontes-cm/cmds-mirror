import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {Tooltip, TooltipPopover} from '@cmds/tooltip';
import {Spacing} from '@cmds/spacing';
import {InfoIcon} from '@cmds/icon';
import {Button} from '@cmds/button';
import {AddIcon, CloseCircleIcon} from '@cmds/icon';
import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ConditionalProperty} from '../../../components/ExampleCode/ExampleCode';

/**
 * 1. The rules for controls, code generation also uses these to figure out what to do.
 */
const controls = [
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

/**
 * 2. Conditional rules used only for code generation, choose what options cause what overrides.
 */
const conditionalProperties: ConditionalProperty[] = [
    {
        prop: 'alwaysVisible',
        value: true,
        override: {
            alwaysVisible: null,
            isActive: true,
            cssControlled: false,
        },
    },
];

/**
 * 3. The attribues/options are a special case and add things inside the component tag, we render them as a string
 */
const mappedOptions: {[key: string]: (state: any) => void} = {};

const TooltipExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        position: 'bottom-right',
        trigger: 'inline',
    });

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
            filterKeys: ['errorMessage', 'label', 'placeholderText', 'description', 'placeholder'],
        });
        // any time exampleState changes, change the url
    }, [exampleState]);

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        componentSlot={
                            <Spacing below="x-large">
                                <Spacing horizontal="x-large">
                                    {exampleState.isTooltipOnly ? (
                                        <TooltipPopover id="example-tooltip-popover">
                                            <div>
                                                We’ll analyse your subject based on length and words used. We’ll then
                                                suggest if you should review it or if it’s good to go.
                                            </div>
                                        </TooltipPopover>
                                    ) : exampleState.trigger === 'inline' ? (
                                        <React.Fragment>
                                            If you want to{' '}
                                            <Tooltip
                                                id="example-tooltip"
                                                {...{
                                                    position: exampleState.position,
                                                    cssControlled: !exampleState.alwaysVisible,
                                                    isActive: exampleState.alwaysVisible,
                                                }}>
                                                <strong>add a tooltip</strong>
                                                <div>
                                                    We’ll analyse your subject based on length and words used. We’ll
                                                    then suggest if you should review it or if it’s good to go.
                                                </div>
                                            </Tooltip>{' '}
                                            to your page
                                        </React.Fragment>
                                    ) : (
                                        <Tooltip
                                            id="example-tooltip"
                                            {...{
                                                position: exampleState.position,
                                                cssControlled:
                                                    !exampleState.alwaysVisible || exampleState.trigger === 'none',
                                                isActive: exampleState.alwaysVisible || exampleState.trigger === 'none',
                                            }}>
                                            <InfoIcon size="16" />
                                            <div>
                                                We’ll analyse your subject based on length and words used. We’ll then
                                                suggest if you should review it or if it’s good to go.
                                            </div>
                                        </Tooltip>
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
                customChildProps={`${
                    !exampleState.isTooltipOnly && exampleState.trigger === 'inline'
                        ? `<strong>add a tooltip</strong>\n\t`
                        : ''
                }${
                    !exampleState.isTooltipOnly && exampleState.trigger === 'icon' ? `<InfoIcon size="16" />\n\t` : ''
                }<div>We’ll analyse your subject based on length and words used. We’ll then suggest if you should review it or if it’s good to go.</div>`}
                overrideOutput={`${
                    exampleState.isTooltipOnly
                        ? `<TooltipPopover
    id="example-tooltip-popover"
    arrowPosition="top-center" // top-center is default; note that the value is based on the arrow position
>
    <div>We’ll analyse your subject based on length and words used. We’ll then suggest if you should review it or if it’s good to go.</div>
</TooltipPopover>`
                        : ''
                }`}
            />
        </div>
    );
};

export {TooltipExamples};
