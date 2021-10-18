import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {Button, IconButton} from '@cmds/button';
import {AddIcon, CloseCircleIcon, HorizontalArrowIcon, ExternalLinkIcon} from '@cmds/icon';
import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ConditionalProperty} from '../../../components/ExampleCode/ExampleCode';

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
                name: 'Button',
                id: 'button',
            },
            {
                name: 'IconButton',
                id: 'iconButton',
            }
        ]
    },
    {
        name: 'Appearance',
        id: 'appearance',
        viewCategories: ['button'],
        type: 'union',
        values: [
            {
                name: 'Primary (default)',
                id: 'primary',
                default: true,
            },
            {
                name: 'Secondary',
                id: 'secondary',
            },
            {
                name: 'Link',
                id: 'link',
                disableRule: (exampleState: any) => {
                    return (
                        exampleState.size === 'small' ||
                        exampleState.size === 'full'
                    );
                },
            },
            {
                name: 'Link secondary',
                id: 'link-secondary',
                disableRule: (exampleState: any) => {
                    return (
                        exampleState.size === 'small' ||
                        exampleState.size === 'full'
                    );
                },
            },
        ],
    },
    {
        name: 'Size',
        id: 'size',
        viewCategories: ['button'],
        type: 'union',
        values: [
            {
                name: 'Small',
                id: 'small',
                disableRule: (exampleState: any) => {
                    return (
                        exampleState.appearance === 'link' ||
                        exampleState.appearance === 'link-secondary'
                    );
                },
            },
            {
                name: 'Large (default)',
                id: 'large',
                default: true,
            },
            {
                name: 'Full',
                id: 'full',
                disableRule: (exampleState: any) => {
                    return (
                        exampleState.appearance === 'link' ||
                        exampleState.appearance === 'link-secondary'
                    );
                },
            },
        ],
    },
    {
        name: 'Icon',
        id: 'icon',
        viewCategories: ['button'],
        type: 'union',
        values: [
            {
                name: 'None',
                id: 'none',
            },
            {
                name: 'Left of text',
                id: 'left',
            },
            {
                name: 'Right of text',
                id: 'right',
            },
        ],
    },
    {
        name: 'Disabled',
        id: 'disabled',
        type: 'options',
        values: [
            {
                name: 'Disabled',
                id: 'disabled',
                disableRule: (exampleState: any) => {
                    return (
                        exampleState.isLoading === true ||
                        exampleState.appearance === 'link' ||
                        exampleState.appearance === 'link-secondary'
                    );
                },
            },
        ],
    },
    {
        name: 'Loading',
        id: 'loading',
        viewCategories: ['button'],
        type: 'options',
        values: [
            {
                name: 'Loading',
                id: 'isLoading',
                enableRule: (event: any, exampleState: any) => {
                    return {disabled: true};
                },
                disableRule: (exampleState: any) => {
                    return (
                        exampleState.size === 'small' ||
                        exampleState.appearance === 'link' ||
                        exampleState.appearance === 'link-secondary'
                    );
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

const ButtonExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        appearance: 'primary',
        size: 'large',
        icon: 'none',
        viewCategory: 'button',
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

    const buttonText = (appearance: string) => {
        let buttonText = '';
        switch (appearance) {
            case 'primary':
                buttonText = 'Send a test campaign';
                break;
            case 'secondary':
                buttonText = 'Add new field';
                break;
            default:
                buttonText = 'Send a test campaign';
        }

        return buttonText;
    };

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        componentSlot={
                            (exampleState.viewCategory === 'button') ? (
                                <Button
                                    {...{
                                        appearance: exampleState.appearance,
                                        size: exampleState.size,
                                        disabled: exampleState.disabled,
                                        isLoading: exampleState.isLoading,
                                    }}
                                    id="example"
                                    iconSlotLeft={exampleState.icon === 'left' && <HorizontalArrowIcon size="16" />}
                                    iconSlotRight={exampleState.icon === 'right' && <ExternalLinkIcon size="16" />}
                                >
                                    {buttonText(exampleState.appearance)}
                                </Button>
                            ) : (
                                <IconButton
                                    disabled={exampleState.disabled}
                                    id="example-icon-button"
                                    onClick={() => {}}
                                    iconTitle="Close this thing"
                                >
                                    <CloseCircleIcon size="32" />
                                </IconButton>
                            )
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
                name="Button"
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={conditionalProperties}
                mappedOptions={mappedOptions}
                overrideOutput={`
import React, {useState} from 'react';
import {${exampleState.viewCategory === 'button' ? `Button` : `IconButton`}} from '@cmds/button';
import {CloseCircleIcon, AddIcon} from '@cmds/icon';

const Example = () => {
    return (${exampleState.viewCategory === 'button' ? `
        <Button 
            id="send-button"
            appearance="${exampleState.appearance}"${
                    exampleState.disabled
                        ? `
            disabled={${exampleState.disabled}}`
                        : ''
                }
            onClick={() => { console.log('do something')}}${
                exampleState.isLoading
                    ? `
            isLoading={${exampleState.isLoading}}`
                    : ''
            }
            size="${exampleState.size}" ${
                exampleState.icon === 'left' ? `
            iconSlotLeft={<HorizontalArrowIcon size="16" />}` : ''
            } ${
                exampleState.icon === 'right' ? `
            iconSlotRight={<ExternalLinkIcon size="16" />}` : ''
            }
        >
            ${buttonText(exampleState.appearance)}
        </Button>` : `
        <IconButton
            id="example-icon-button"
            onClick={() => { console.log('icon clicked') }}
            iconTitle="Close this thing" ${exampleState.disabled ? `
            disabled={true}` : ''}
        >
            <CloseCircleIcon size="32" />
        </IconButton>`}
    );
}

export {Example};`}
            />
        </div>
    );
};

export {ButtonExamples};
