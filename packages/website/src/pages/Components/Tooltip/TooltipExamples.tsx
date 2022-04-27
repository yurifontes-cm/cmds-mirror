import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {Tooltip, TooltipPopover, TooltipControlled} from '@cmds/tooltip';
import {Spacing} from '../../../components/Spacing';
import {Icon, InfoIcon, StarIcon} from '@cmds/icon';
import {Button, IconButton} from '@cmds/button';
import {AddIcon, CloseCircleIcon} from '@cmds/icon';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ConditionalProperty} from '../../../components/ExampleCode/ExampleCode';
import {NewJourneyIllustration} from './Illustration';
import './TooltipExamples.scss';

/**
 * 1. The rules for controls, code generation also uses these to figure out what to do.
 */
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
        viewCategories: ['component-tooltip'],
        name: 'Tooltip position',
        id: 'position',
        type: 'select',
        values: [
            {
                name: 'Bottom center (default)',
                id: 'bottom-center',
            },
            {
                name: 'Bottom left',
                id: 'bottom-left',
            },
            {
                name: 'Bottom right',
                id: 'bottom-right',
            },
            {
                name: 'Left middle',
                id: 'left-middle',
            },
            {
                name: 'Right middle',
                id: 'right-middle',
            },
            {
                name: 'Top center',
                id: 'top-center',
            },
            {
                name: 'Top left',
                id: 'top-left',
            },
            {
                name: 'Top right',
                id: 'top-right',
            },
        ],
    },
    {
        viewCategories: ['component-tooltipcontrolled'],
        name: 'Tooltip position',
        id: 'positionTooltipControlled',
        type: 'select',
        values: [
            {
                name: 'Top center (default)',
                id: 'top-center',
            },
            {
                name: 'Bottom center',
                id: 'bottom-center',
            },
            {
                name: 'Bottom left',
                id: 'bottom-left',
            },
            {
                name: 'Bottom right',
                id: 'bottom-right',
            },
            {
                name: 'Left middle',
                id: 'left-middle',
            },
            {
                name: 'Right middle',
                id: 'right-middle',
            },
            {
                name: 'Top left',
                id: 'top-left',
            },
            {
                name: 'Top right',
                id: 'top-right',
            },
        ],
    },
    {
        viewCategories: ['component-popover'],
        name: 'Arrow position',
        id: 'arrowPosition',
        type: 'select',
        values: [
            {
                name: 'Top center (default)',
                id: 'top-center',
            },
            {
                name: 'Top left',
                id: 'top-left',
            },
            {
                name: 'Top right',
                id: 'top-right',
            },
            {
                name: 'Bottom center',
                id: 'bottom-center',
            },
            {
                name: 'Bottom left',
                id: 'bottom-left',
            },
            {
                name: 'Bottom right',
                id: 'bottom-right',
            },
            {
                name: 'Left middle',
                id: 'left-middle',
            },
            {
                name: 'Right middle',
                id: 'right-middle',
            },
        ],
    },
    {
        name: 'Tooltip width',
        id: 'width',
        type: 'select',
        viewCategories: ['component-popover', 'component-tooltip'],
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
        viewCategories: ['component-tooltip', 'component-tooltipcontrolled'],
        viewSubCategories: ['inline', 'button', 'link'],
        name: 'Offset',
        id: 'offset',
        type: 'input',
    },
    {
        viewCategories: ['component-tooltip', 'component-popover'],
        viewSubCategories: ['inline', 'button', 'link'],
        name: 'Arrow offset',
        id: 'offsetArrow',
        type: 'input',
    },
    {
        viewCategories: ['component-tooltip'],
        name: 'Tooltip trigger',
        id: 'trigger',
        type: 'select',
        values: [
            {
                name: 'Inline text',
                id: 'inline',
            },
            {
                name: 'Icon',
                id: 'icon',
                enableRule: (event: any, exampleState: any) => {
                    return {
                        offset: undefined,
                    }
                },
            },
            {
                name: 'Button',
                id: 'button',
            },
            {
                name: 'Link',
                id: 'link',
            },
        ],
    },
    {
        name: 'Text align',
        id: 'textAlign',
        type: 'union',
        viewCategories: ['component-popover', 'component-tooltip'],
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
        viewCategories: ['component-tooltip'],
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Always visible',
                id: 'alwaysVisible',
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
        positionTooltipControlled: 'top-center',
        trigger: 'inline',
        type: 'tooltip',
        width: 'default',
        textAlign: 'undefined',
        viewCategory: 'component-tooltip',
        arrowPosition: 'bottom-center',
        offset: 0,
        offsetArrow: 0,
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

    const exampleTooltipPopover = (type: string) => {
        const onClose = () => {
            setPopoverActive(false);
        };

        return (
            <React.Fragment>
                {type === 'tooltip' ? (
                    <div className="c-tooltip-example">
                        <button onClick={() => setPopoverActive(true)}>
                            <InfoIcon size="small" />
                        </button>
                        {isPopoverActive && (
                            <div style={{position: 'absolute', bottom: 'calc(100% + 16px)'}}>
                                <ReactClickOutside id="tooltip-click-outside" callback={onClose}>
                                    <TooltipPopover
                                        id="example-tooltip-click-outside"
                                        arrowPosition={exampleState.arrowPosition}
                                        offsetArrow={exampleState.offsetArrow}
                                        textAlign={exampleState.textAlign !== 'undefined' ? exampleState.textAlign : undefined}
                                        type={exampleState.type}
                                        width={exampleState.width !== 'default' ? exampleState.width : undefined}>
                                        <p>
                                            Click rate: 33.33% (9)<br />
                                            Click-to-open rate: 47.37%
                                        </p>
                                        <p><a href="#">What’s the difference?</a></p>
                                    </TooltipPopover>
                                </ReactClickOutside>
                            </div>
                        )}
                    </div>
                ) : null}
                {type === 'infotip' ? (
                    <div className="c-tooltip-example">
                        <div className="c-tooltip-example__trigger"><NewJourneyIllustration customerType={'Direct' as any} /></div>
                        <div className="c-tooltip-example__infotip">
                            <TooltipPopover
                                id="example-tooltip-click-outside"
                                offsetArrow={exampleState.offsetArrow}
                                arrowPosition={exampleState.arrowPosition}
                                textAlign={exampleState.textAlign !== 'undefined' ? exampleState.textAlign : undefined}
                                type={exampleState.type}
                                width={exampleState.width !== 'default' ? exampleState.width : undefined}>
                                <p>We are still working on this feature</p>
                            </TooltipPopover>
                        </div>
                    </div>
                ) : null}
            </React.Fragment>
        );
    };

    const tooltipData = {
        'inline': {
            trigger: <strong>add a tooltip</strong>,
            code: `<strong>add a tooltip</strong>`,
        },
        'icon': {
            trigger: <InfoIcon size="16" />,
            code: `<InfoIcon size="16" />`,
        },
        'button': {
            trigger: <button
                className="c-preview-button" onClick={() => {
console.log('Clicked the star button')
}}>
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
            code: `<div>We’ll analyse your subject based on length and words used. We’ll then suggest if you should review it or if it’s good to go.</div>`,
        },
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
            trigger: <button
                className="c-preview-button" onClick={() => {
                    console.log('Clicked the segment button')
                }}
            >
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
            `,
        },
        'link': {
            trigger: <a href="https://cmds.campmon.com/#/">UI Services list</a>,
            code: `
                <a href="https://cmds.campmon.com/#/">UI Services list</a>
            `,
        },
        'tooltipSlot': {
            contents: <div>Segment</div>,
            code: `<div>Segment</div>`,
        },
    }

    const getExampleData = (tooltipType: string) => {
        return tooltipType === 'infotip' ? infotipData : tooltipData;
    }

    const getIconOffset = {
        'bottom-right': -10,
        'bottom-left': -10,
        'top-right': -10,
        'top-left': -10,
        'left-middle': -3,
        'right-middle': -3,
    }

    const isValueDefined = (value: number | string) => value !== undefined && value !== 0 && value !== '';

    const showPopoverTooltipCode = `
        <div>
            <button onClick={() => setPopoverActive(true)}><InfoIcon size="small" /></button>
            {isPopoverActive &&
                <ReactClickOutside
                    id="tooltip-click-outside"
                    callback={onClose}
                >
                    // wrap the TooltipPopover in a div and apply z-index
                    // if you need it to appear above other elements
                    <TooltipPopover ${
                        exampleState.type === 'infotip'
                            ? `
                        type="infotip"`
                            : ''
                    } ${exampleState.width !== 'default'
                            ? `
                        width="${exampleState.width}"`
                            : ''
                    } ${isValueDefined(exampleState.offsetArrow)
                            ? `
                        offsetArrow={${exampleState.offsetArrow}}`
                            : ''
                    } ${exampleState.textAlign !== 'undefined'
                            ? `
                        textAlign="${exampleState.textAlign}"`
                            : ''
                    }
                        id="example-tooltip-click-outside"
                        arrowPosition="${exampleState.arrowPosition}"
                    >
                        <p>
                            Click rate: 33.33% (9)<br />
                            Click-to-open rate: 47.37%
                        </p>
                        <p><a href="#">What’s the difference?</a></p>
                    </TooltipPopover>
                </ReactClickOutside>
            }
        </div>`;

    const showPopoverInfotipCode = `
        <div className="c-tooltip-example">
            <div className="c-tooltip-example__trigger"><Illustration /></div>
            <div className="c-tooltip-example__infotip">
                <TooltipPopover
                    id="example-infotip"
                    arrowPosition="${exampleState.arrowPosition}"
                    type="${exampleState.type}" ${exampleState.width !== 'default'
                        ? `
                    width="${exampleState.width}"`
                        : ''
                    } ${isValueDefined(exampleState.offsetArrow)
                        ? `
                    offsetArrow={${exampleState.offsetArrow}}`
                        : ''
                    }
                >
                    <p>We are still working on this feature</p>
                </TooltipPopover>
            </div>
        </div>`;

    const showControlledCode = `
        <TooltipControlled
            id="info-tooltip"
            type="${exampleState.type}"
            tooltipSlot={<p>Out of the box</p>}
            buttonSlot={
                <IconButton id="tooltip-trigger" iconTitle="More information">
                    <InfoIcon size="16" />
                </IconButton>
            } ${exampleState.positionTooltipControlled !== 'top-center'
                ? `
            position="${exampleState.positionTooltipControlled}"`
                : ''
            } ${isValueDefined(exampleState.offset)
                ? `
            offset={${exampleState.offset}}`
                : ''}
        />`;

    const showTooltipCode = `
        <Tooltip
            id="example-tooltip" ${
                exampleState.position !== 'bottom-center'
                    ? `
            position="${exampleState.position}"`
                    : ''
            } ${exampleState.type === 'infotip'
                    ? `
            type="infotip"`
                    : ''
            } ${exampleState.width !== 'default'
                    ? `
            width="${exampleState.width}"`
                    : ''
            } ${exampleState.textAlign !== 'undefined'
                    ? `
            textAlign="${exampleState.textAlign}"`
                    : ''
            } ${exampleState.type === 'tooltip' ? `
            tooltipTriggerSlot={${tooltipData[exampleState.trigger].code}}
            tooltipSlot={${tooltipData.tooltipSlot.code}}`
                    : `
            tooltipTriggerSlot={${infotipData[exampleState.trigger].code}}
            tooltipSlot={${infotipData.tooltipSlot.code}}`
            } ${exampleState.trigger === 'button' || exampleState.trigger === 'link'
                    ? `
            isTriggerFocusableElement={true}`
                    : ''
            } ${exampleState.trigger === 'icon' && exampleState.position !== 'bottom-center' && exampleState !== 'top-center'
                    ? `
            offset={${getIconOffset[exampleState.position]}}`
                    : ''
            } ${(exampleState.trigger !== 'icon' && isValueDefined(exampleState.offset))
                    ? `
            offset={${exampleState.offset}}`
                    : ''
            } ${(exampleState.trigger !== 'icon' && isValueDefined(exampleState.offsetArrow)) ? `
            offsetArrow={${exampleState.offsetArrow}}`
                    : ''
            } ${exampleState.alwaysVisible
                    ? `
            isActive={true}`
                    : ''
            }
        />`;

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        componentSlot={
                            <Spacing below="64">
                                <Spacing horizontal="64">
                                    {exampleState.viewCategory === 'component-popover' ? (
                                        exampleTooltipPopover(exampleState.type)
                                    ) : null}
                                    {exampleState.viewCategory === 'component-tooltip' ? (
                                        <React.Fragment>
                                            {exampleState.trigger === 'inline' && `If you want to `}
                                            <Tooltip
                                                id="example-tooltip"
                                                width={exampleState.width !== 'default' ? exampleState.width : undefined}
                                                textAlign={exampleState.textAlign !== 'undefined' ? exampleState.textAlign : undefined}
                                                offset={exampleState.trigger === 'icon' ? getIconOffset[exampleState.position] : exampleState.offset}
                                                offsetArrow={exampleState.trigger === 'icon' ? undefined : exampleState.offsetArrow}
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
                                    ) : null}
                                    {exampleState.viewCategory === 'component-tooltipcontrolled' ?
                                        <React.Fragment>
                                            <TooltipControlled
                                                id="default-tooltipcontrolled"
                                                type={exampleState.type}
                                                tooltipSlot={<p>Out of the box</p>}
                                                buttonSlot={
                                                    <IconButton
                                                        id="tooltip-trigger"
                                                        iconTitle="Close this thing"
                                                    >
                                                        <InfoIcon size="16" />
                                                    </IconButton>
                                                }
                                                {...{
                                                    position: exampleState.positionTooltipControlled,
                                                    offset: exampleState.offset,
                                                }}
                                            />
                                        </React.Fragment> : null}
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
                name={exampleState.viewCategory === 'component-popover' ? `TooltipPopover` : `Tooltip`}
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={conditionalProperties}
                mappedOptions={mappedOptions}
                cssCode={exampleState.viewCategory === 'component-popover' && exampleState.type === 'infotip'
? `.c-tooltip-example {
    position: relative;
}

.c-tooltip-example-infotip {
    display: none;
}

.c-tooltip-example__trigger:hover + .c-tooltip-example__infotip {
    display: block;
}` : ''}
                overrideOutput={`
import React, {useState} from 'react';
import {Tooltip, TooltipPopover, TooltipControlled} from '@cmds/tooltip'; ${exampleState.viewCategory === 'component-tooltipcontrolled'
    ? `
import {IconButton} from '@cmds/button';
import {InfoIcon} from '@cmds/icon';`
    : ''
} ${exampleState.viewCategory === 'component-popover' && exampleState.type === 'tooltip'
    ? `// ReactClickOutside allows the TooltipPopover to be dismissed when clicked outside
import {ReactClickOutside} from '@cm-utils/react-click-outside';
`
    : ''
}
const Example = () => {
${exampleState.viewCategory === 'component-popover' && exampleState.type === 'tooltip'
    ? `
    const [isPopoverActive, setPopoverActive] = useState(true);

    const onClose = () => {
        setPopoverActive(false);
    }
`
    : ''
}
    return (${exampleState.viewCategory === 'component-popover' && exampleState.type === 'infotip'
            ? showPopoverInfotipCode
            : ''
        } ${exampleState.viewCategory === 'component-popover' && exampleState.type === 'tooltip'
            ? showPopoverTooltipCode
            : ''
        } ${exampleState.viewCategory === 'component-tooltipcontrolled'
            ? showControlledCode
            : ''
        } ${exampleState.viewCategory === 'component-tooltip'
            ? showTooltipCode
            : ''
        }
    );
}

export {Example};`}
            />
        </div>
    );
};

export {TooltipExamples};
