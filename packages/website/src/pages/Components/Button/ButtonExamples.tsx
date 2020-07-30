import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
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
        name: 'Appearance',
        id: 'appearance',
        type: 'union',
        values: [
            {
                name: 'Primary (default)',
                id: 'primary',
                default: true,
                disableRule: (exampleState: any) => {
                    return exampleState.isIconOnly === true;
                },
            },
            {
                name: 'Secondary',
                id: 'secondary',
                disableRule: (exampleState: any) => {
                    return exampleState.isIconOnly === true;
                },
            },
            {
                name: 'Danger',
                id: 'danger',
                disableRule: (exampleState: any) => {
                    return exampleState.isIconOnly === true;
                },
            },
            {
                name: 'Link',
                id: 'link',
                disableRule: (exampleState: any) => {
                    return (
                        exampleState.size === 'small' ||
                        exampleState.size === 'full' ||
                        exampleState.isIconOnly === true ||
                        exampleState.hasIcon === true
                    );
                },
            },
            {
                name: 'Link secondary',
                id: 'link-secondary',
                disableRule: (exampleState: any) => {
                    return (
                        exampleState.size === 'small' ||
                        exampleState.size === 'full' ||
                        exampleState.isIconOnly === true ||
                        exampleState.hasIcon === true
                    );
                },
            },
        ],
    },
    {
        name: 'Size',
        id: 'size',
        type: 'union',
        values: [
            {
                name: 'Small',
                id: 'small',
                disableRule: (exampleState: any) => {
                    return (
                        exampleState.appearance === 'link' ||
                        exampleState.appearance === 'link-secondary' ||
                        exampleState.isIconOnly === true ||
                        exampleState.hasIcon === true
                    );
                },
            },
            {
                name: 'Large (default)',
                id: 'large',
                default: true,
                disableRule: (exampleState: any) => {
                    return exampleState.isIconOnly === true;
                },
            },
            {
                name: 'Full',
                id: 'full',
                disableRule: (exampleState: any) => {
                    return (
                        exampleState.appearance === 'link' ||
                        exampleState.appearance === 'link-secondary' ||
                        exampleState.isIconOnly === true ||
                        exampleState.hasIcon === true
                    );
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
                name: 'Disabled',
                id: 'disabled',
                disableRule: (exampleState: any) => {
                    return (
                        exampleState.isIconOnly === true ||
                        exampleState.isLoading === true ||
                        exampleState.appearance === 'link' ||
                        exampleState.appearance === 'link-secondary'
                    );
                },
            },
            {
                name: 'Loading',
                id: 'isLoading',
                enableRule: (event: any, exampleState: any) => {
                    return {disabled: true};
                },
                disableRule: (exampleState: any) => {
                    return (
                        exampleState.isIconOnly === true ||
                        exampleState.size === 'small' ||
                        exampleState.appearance === 'link' ||
                        exampleState.appearance === 'link-secondary'
                    );
                },
            },
            {
                name: 'Has Icon with text',
                id: 'hasIcon',
                disableRule: (exampleState: any) => {
                    return (
                        exampleState.isIconOnly === true ||
                        exampleState.size !== 'large' ||
                        exampleState.appearance === 'link' ||
                        exampleState.appearance === 'link-secondary'
                    );
                },
            },
            {
                name: 'Icon button',
                id: 'isIconOnly',
                disableRule: (exampleState: any) => {
                    return (
                        exampleState.hasIcon === true ||
                        exampleState.appearance === 'link' ||
                        exampleState.appearance === 'link-secondary' ||
                        exampleState.disabled === true ||
                        exampleState.isLoading === true
                    );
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
        prop: 'appearance',
        value: 'primary',
        override: {
            children: 'Send a test campaign',
        },
    },
    {
        prop: 'appearance',
        value: 'secondary',
        override: {
            children: 'Add new field',
        },
    },
    {
        prop: 'appearance',
        value: 'danger',
        override: {
            children: 'Delete this campaign',
        },
    },
    {
        prop: 'appearance',
        value: 'link',
        override: {
            children: 'Send a test campaign',
        },
    },
    {
        prop: 'appearance',
        value: 'link-secondary',
        override: {
            children: 'Send a test campaign',
        },
    },
    {
        prop: 'isIconOnly',
        value: true,
        override: {
            appearance: null,
            size: null,
            children: `<CloseCircleIcon size="32" />`,
        },
    },
    {
        prop: 'hasIcon',
        value: true,
        override: {
            children: `<AddIcon size="16" /> Manage tags`,
        },
    },
    {
        prop: 'isLoading',
        value: false,
        override: {
            isLoading: null,
        },
    },
    {
        prop: 'disabled',
        value: false,
        override: {
            disabled: null,
        },
    },
    {
        prop: 'size',
        value: 'large',
        override: {
            size: null,
        },
    },
];

/**
 * 3. The attribues/options are a special case and add things inside the component tag, we render them as a string
 */
const mappedOptions: {[key: string]: (state: any) => void} = {};

const ButtonExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        appearance: 'primary',
        size: 'large',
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
            case 'danger':
                buttonText = 'Delete this campaign';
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
                            <Button
                                {...{
                                    appearance: exampleState.appearance,
                                    size: exampleState.size,
                                    disabled: exampleState.disabled,
                                    isLoading: exampleState.isLoading,
                                    isIconOnly: exampleState.isIconOnly,
                                }}
                                id="wat">
                                {exampleState.isIconOnly && <CloseCircleIcon size="32" />}
                                {exampleState.hasIcon && <AddIcon size="16" />}
                                {exampleState.hasIcon && 'Manage tags'}
                                {!exampleState.isIconOnly &&
                                    !exampleState.hasIcon &&
                                    buttonText(exampleState.appearance)}
                            </Button>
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
                hiddenProps={['hasIcon']}
                name="Button"
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={conditionalProperties}
                mappedOptions={mappedOptions}
                alwaysRenderProps={`\n\tonClick={() => { console.log('do something')}}`}
            />
        </div>
    );
};

export {ButtonExamples};
