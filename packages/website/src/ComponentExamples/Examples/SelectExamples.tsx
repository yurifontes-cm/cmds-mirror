import React, {useState} from 'react';
import {InteractiveExample} from '../Content/InteractiveExample';
import {generateCodeSample} from './exampleHelpers';

import {Select} from '@cmds/select';
import {Button} from '@cmds/button';

interface ComponentProps {
    [key: string]: any;
}

const SelectExamplePreview = ({componentProps}: ComponentProps) => {
    const [selectedValue, setSelectedValue] = useState('');

    const {
        connectRight,
        hasPlaceholder,
        hasLabel,
        menuOption,
        placeholderText,
        required
    } = componentProps;

    return (
        <Select {...componentProps}
            onChange={(event) => {
                setSelectedValue(event.currentTarget.value);
            }}
            hideLabel={!hasLabel}
            placeholderText={hasPlaceholder && placeholderText}
            showRequiredStar={required && true}
            connectRight={
                connectRight === 'button' && (
                    <Button>Order</Button>
                )
            }
        >
            <React.Fragment>
                <option>Green tea</option>
                <option>Filter coffee</option>
                <option>Full cream milk</option>
                <option>Chocolate milk</option>
                <option>Berry fruit juice</option>
                <option>Vegetable juice</option>
                <option selected={menuOption === 'pre-selected' && true}>Vegan protein shake</option>
                <option disabled={menuOption === 'disabled-options' && true}>Coca Cola</option>
                <option disabled={menuOption === 'disabled-options' && true}>Coke No Sugar</option>
                <option disabled={menuOption === 'disabled-options' && true}>Sprite</option>
                <option>Tap water</option>
                <option>Sparkling water</option>
            </React.Fragment>
        </Select>
    );
}

interface SelectStateProps {
    hasLabel?: boolean;
    menuOption?: 'default' | 'pre-selected' | 'disabled-options';
}

const SelectExamples = () => {
    const [stateProps, onSetStateProps] = useState({});

    const {hasLabel, menuOption} = stateProps as SelectStateProps;

    const bridgingStateProps = {
        ...stateProps,
        hideLabel: !hasLabel,
        menuOption,
    };

    const codeSampleConfig = {
        componentName: `Select`,
        wrapper: `const [selectedValue, setSelectedValue] = useState('');`,
        children: `<option>Green tea</option>
            <option>Filter coffee</option>
            <option>Full cream milk</option>
            <option>Chocolate milk</option>
            <option>Berry fruit juice</option>
            <option>Vegetable juice</option>
            <option>Vegan protein shake</option>
            <option>Coca Cola</option>
            <option>Coke No Sugar</option>
            <option>Sprite</option>
            <option>Tap water</option>
            <option>Sparkling water</option>`,
        defaultProperties: `id="select-beverage"
            onChange={(event) => {setSelectedValue(event.currentTarget.value)}}
            label="What beverage would you like to order?"`,
        implicitProperties: {
            disabled: false,
            hasPlaceholder: true,
            hideLabel: false,
            menuOption,
            isInvalid: false,
            required: false,
        },
        conditionalProperties: {
            connectRight: {
                button: {
                    connectRight: `<Button>Order</Button>`
                }
            },
            disabled: {
                true: {
                    disabled: true,
                }
            },
            menuOption: {
                ['pre-selected']: {
                    children: `<option>Green tea</option>
            <option>Filter coffee</option>
            <option>Full cream milk</option>
            <option>Chocolate milk</option>
            <option>Berry fruit juice</option>
            <option>Vegetable juice</option>
            <option selected={true}>Vegan protein shake</option>
            <option>Coca Cola</option>
            <option>Coke No Sugar</option>
            <option>Sprite</option>
            <option>Tap water</option>
            <option>Sparkling water</option>`,
                },
                ['disabled-options']: {
                    children: `<option>Green tea</option>
            <option>Filter coffee</option>
            <option>Full cream milk</option>
            <option>Chocolate milk</option>
            <option>Berry fruit juice</option>
            <option>Vegetable juice</option>
            <option>Vegan protein shake</option>
            <option disabled={true}>Coca Cola</option>
            <option disabled={true}>Coke No Sugar</option>
            <option disabled={true}>Sprite</option>
            <option>Tap water</option>
            <option>Sparkling water</option>`,
                }
            },
            hasPlaceholder: {
                true: {
                    placeholderText: 'Choose a beverage',
                },
            },
            hideLabel: {
                true: {
                    hideLabel: true,
                },
            },
            isInvalid: {
                true: {
                    isInvalid: true,
                }
            },
            required: {
                true: {
                    required: true,
                }
            }
        },
        properties: {
            connectRight: {
                type: 'function',
                disabledBy: {
                    connectRight: ['none']
                },
            },
            disabled: {
                type: 'boolean',
                disabledBy: {},
            },
            menuOption: {
                type: 'string',
                disabledBy: {},
            },
            hasPlaceholder: {
                type: 'string',
                disabledBy: {
                    hasPlaceholder: [true],
                },
            },
            hideLabel: {
                type: 'boolean',
                disabledBy: {
                    hasLabel: [true],
                },
            },
            isInvalid: {
                type: 'boolean',
                disabledBy: {},
            },
            errorMessage: {
                type: 'string',
                disabledBy: {
                    isInvalid: [false],
                },
            },
            required: {
                type: 'boolean',
                disabledBy: {},
            }
        },
    };

    const codeSample = generateCodeSample(codeSampleConfig, bridgingStateProps);

    return (
        <InteractiveExample
            onPropChange={(change) => onSetStateProps(change)}
            id="select"
            hasDisclaimer={true}
            disclaimerText="* You may need to interact with the component to see this change."
            defaultProps={
                {
                    errorMessage: 'Please select an option',
                    label: 'What beverage would you like to order?',
                    placeholderText: 'Choose a beverage',
                    menuOption: 'default',
                    connectRight: 'none',
                    hasLabel: true,
                    hasPlaceholder: true,
                    hasDescription: true,
                    required: false,
                    isInvalid: false,
                    disabled: false,
                }
            }
            attributesData={
                {
                    'Attributes': [
                        {
                            type: 'boolean',
                            propName: 'required',
                            value: false,
                            displayName: 'Required',
                        },
                        {
                            type: 'boolean',
                            propName: 'hasLabel',
                            value: true,
                            displayName: 'Label',
                        },
                        {
                            type: 'boolean',
                            propName: 'hasPlaceholder',
                            value: true,
                            displayName: 'Placeholder *',
                        },
                        {
                            type: 'boolean',
                            propName: 'isInvalid',
                            value: false,
                            displayName: 'Error state',
                        },
                        {
                            type: 'boolean',
                            propName: 'disabled',
                            value: false,
                            displayName: 'Disabled',
                        },
                    ],
                    'Menu options': [
                        {
                            type: 'choice',
                            propName: 'menuOption',
                            value: 'default',
                            displayName: 'Default',
                        },
                        {
                            type: 'choice',
                            propName: 'menuOption',
                            value: 'pre-selected',
                            displayName: 'Pre-selected option *',
                        },
                        {
                            type: 'choice',
                            propName: 'menuOption',
                            value: 'disabled-options',
                            displayName: 'Has disabled options *',
                        },
                    ],
                    'Connect right': [
                        {
                            type: 'choice',
                            propName: 'connectRight',
                            value: 'none',
                            displayName: 'None',
                        },
                        {
                            type: 'choice',
                            propName: 'connectRight',
                            value: 'button',
                            displayName: 'Button',
                        },
                    ],
                }
            }
            component={(componentProps) => <SelectExamplePreview {...componentProps} />}
            code={codeSample}
        />
    );
};

export {SelectExamples};