import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {Tooltip, TooltipPopover} from '@cmds/tooltip';
import {Spacing} from '@cmds/spacing';
import {Icon, InfoIcon, StarIcon} from '@cmds/icon';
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
            {
                name: 'Button',
                id: 'button',
                disableRule: (exampleState: any) => {
                    return exampleState.isTooltipOnly === true;
                },
            },
            {
                name: 'Link',
                id: 'link',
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

    const tooltipData = {
        'inline': {
            trigger: <strong>add a tooltip</strong>,
            code: `<strong>add a tooltip</strong>`
        },
        'icon': {
            trigger: <InfoIcon size="16" />,
            code: `<InfoIcon size="16" />`,
        },
        'button': {
            trigger: <button className="c-preview-button" onClick={() => {console.log('Clicked the star button')}}>
                <StarIcon size="base" />
            </button>,
            code: `
                <button className="c-preview-button" onClick={() => {console.log('Clicked the star button')}}>
                    <StarIcon size="base" />
                </button>
            `,
        },
        'link': {
            trigger: <a href="https://cssguide.campmon.com/#/">CSS Guide</a>,
            code: `
                <a href="https://cssguide.campmon.com/#/">CSS Guide</a>
            `,
        },
        'tooltipSlot': {
            contents: <div>We’ll analyse your subject based on length and words used. We’ll then suggest if you should review it or if it’s good to go.</div>,
            code: `<div>We’ll analyse your subject based on length and words used. We’ll then suggest if you should review it or if it’s good to go.</div>`
        }
    }

    const infotipData = {
        'inline': {
            trigger: <strong>Coffee cup list</strong>,
            code: `<strong>Coffee cup list</strong>`,
        },
        'icon': {
            trigger: <InfoIcon size="16" />,
            code: `<InfoIcon size="16" />`,
        },
        'button': {
            trigger: <button className="c-preview-button" onClick={() => {console.log('Clicked the segment button')}}>
                <Icon size="base">
                    <path
                        d="M18.465 10.835l3.707-3.3.07-.07.074-.1.042-.07.04-.09.023-.067.026-.122.008-.116-.003-.08-.023-.13-.036-.108-.034-.075-.074-.115-.049-.063-.026-.025-.037-.038-3.708-3.3a.85.85 0 00-1.415.634l.008.12c.028.196.124.378.277.515l2.039 1.815h-5.43c-1.441 0-2.33.733-3.298 2.316l-.386.66c-.944 1.65-1.401 2.124-2.215 2.124H2.6a.85.85 0 100 1.7h5.445c.777 0 1.23.431 2.089 1.906l.373.646.139.232c.968 1.583 1.857 2.316 3.298 2.316h5.429l-2.038 1.815a.848.848 0 00-.07 1.2.85.85 0 001.2.07l3.758-3.35.041-.049.078-.113.04-.078.028-.073.024-.085.013-.072.008-.115-.003-.08-.023-.13-.026-.083-.03-.072-.042-.077-.075-.106-.02-.023-.066-.066-3.705-3.298a.85.85 0 00-1.415.635l.008.119c.028.197.124.38.277.516l2.039 1.815h-5.43c-.773 0-1.224-.43-2.083-1.903l-.266-.462c-.547-.942-.91-1.46-1.388-1.885.479-.426.84-.943 1.388-1.885l.266-.462c.859-1.472 1.31-1.903 2.083-1.903h5.429l-2.038 1.815a.848.848 0 00-.07 1.2.85.85 0 001.2.07z"
                    />
                </Icon>
            </button>,
            code: `
                <button className="c-preview-button" onClick={() => {console.log('Clicked the segment button')}}>
                    <Icon size="base">
                        <path
                            d="M18.465 10.835l3.707-3.3.07-.07.074-.1.042-.07.04-.09.023-.067.026-.122.008-.116-.003-.08-.023-.13-.036-.108-.034-.075-.074-.115-.049-.063-.026-.025-.037-.038-3.708-3.3a.85.85 0 00-1.415.634l.008.12c.028.196.124.378.277.515l2.039 1.815h-5.43c-1.441 0-2.33.733-3.298 2.316l-.386.66c-.944 1.65-1.401 2.124-2.215 2.124H2.6a.85.85 0 100 1.7h5.445c.777 0 1.23.431 2.089 1.906l.373.646.139.232c.968 1.583 1.857 2.316 3.298 2.316h5.429l-2.038 1.815a.848.848 0 00-.07 1.2.85.85 0 001.2.07l3.758-3.35.041-.049.078-.113.04-.078.028-.073.024-.085.013-.072.008-.115-.003-.08-.023-.13-.026-.083-.03-.072-.042-.077-.075-.106-.02-.023-.066-.066-3.705-3.298a.85.85 0 00-1.415.635l.008.119c.028.197.124.38.277.516l2.039 1.815h-5.43c-.773 0-1.224-.43-2.083-1.903l-.266-.462c-.547-.942-.91-1.46-1.388-1.885.479-.426.84-.943 1.388-1.885l.266-.462c.859-1.472 1.31-1.903 2.083-1.903h5.429l-2.038 1.815a.848.848 0 00-.07 1.2.85.85 0 001.2.07z"
                        />
                    </Icon>
                </button>
            `
        },
        'link': {
            trigger: <a href="https://cmds.campmon.com/#/">UI Services list</a>,
            code: `
                <a href="https://cmds.campmon.com/#/">UI Services list</a>
            `,
        },
        'tooltipSlot': {
            contents: <div>You can select to exclude this segment in the Exclude step</div>,
            code: `<div>You can select to exclude this segment in the Exclude step</div>`
        }
    }

    const getExampleData = (tooltipType: string) => {
        return tooltipType === 'infotip' ? infotipData : tooltipData;
    }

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
                                    ) : (
                                        <React.Fragment>
                                            {exampleState.trigger === 'inline' && `If you want to `}
                                            <Tooltip
                                                id="example-tooltip"
                                                width={exampleState.width !== 'default' ? exampleState.width : undefined}
                                                textAlign={exampleState.textAlign !== 'undefined' ? exampleState.textAlign : undefined}
                                                tooltipTriggerSlot={getExampleData(exampleState.type)[exampleState.trigger].trigger}
                                                tooltipSlot={getExampleData(exampleState.type).tooltipSlot.contents}
                                                isTriggerFocusableElement={exampleState.trigger === 'button' || exampleState.trigger === 'link'}
                                                {...{
                                                    position: exampleState.position,
                                                    cssControlled: !exampleState.alwaysVisible,
                                                    isActive: exampleState.alwaysVisible,
                                                    type: exampleState.type,
                                                }}
                                            />
                                            {exampleState.trigger === 'inline' && ` to your page`}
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
                exampleState.type === 'tooltip' ? `
            tooltipTriggerSlot={${tooltipData[exampleState.trigger].code}}
            tooltipSlot={${tooltipData.tooltipSlot.code}}`
                    : `
            tooltipTriggerSlot={${infotipData[exampleState.trigger].code}}
            tooltipSlot={${infotipData.tooltipSlot.code}}`
            } ${
                exampleState.trigger === 'button' || exampleState.trigger === 'link'
                    ? `
            isTriggerFocusableElement={true}`
                    : ''
            } ${
                exampleState.alwaysVisible
                    ? `
            isActive={true}`
                    : ''
            }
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
