import React, {useState} from 'react';
import {InteractiveExample} from '../Content/InteractiveExample';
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
        hasOptionGroups,
        hasPreSelectedOption,
        hasDisabledOptions,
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
            {hasOptionGroups ? (
                <React.Fragment>
                    <optgroup label="Hot beverages">
                        <option>Green tea</option>
                        <option>Filter coffee</option>
                    </optgroup>
                    <optgroup label="Cold beverages">
                        <option>Full cream milk</option>
                        <option>Chocolate milk</option>
                        <option>Berry fruit juice</option>
                        <option>Vegetable juice</option>
                        <option selected={hasPreSelectedOption && true}>Vegan protein shake</option>
                    </optgroup>
                    <optgroup label="Soft drinks" disabled={hasDisabledOptions && true}>
                        <option>Coca Cola</option>
                        <option>Coke No Sugar</option>
                        <option>Sprite</option>
                    </optgroup>
                    <optgroup label="Other">
                        <option>Tap water</option>
                        <option>Sparkling water</option>
                    </optgroup>
                </React.Fragment>
            ) : (
                <React.Fragment>
                    <option>Green tea</option>
                    <option>Filter coffee</option>
                    <option>Full cream milk</option>
                    <option>Chocolate milk</option>
                    <option>Berry fruit juice</option>
                    <option>Vegetable juice</option>
                    <option selected={hasPreSelectedOption && true}>Vegan protein shake</option>
                    <option disabled={hasDisabledOptions && true}>Coca Cola</option>
                    <option disabled={hasDisabledOptions && true}>Coke No Sugar</option>
                    <option disabled={hasDisabledOptions && true}>Sprite</option>
                    <option>Tap water</option>
                    <option>Sparkling water</option>
                </React.Fragment>
            )}
        </Select>
    );
}

const SelectExamples = () => {
    return (
        <InteractiveExample
            id="select"
            hasDisclaimer={true}
            disclaimerText="* You may need to interact with the component to see this change."
            defaultProps={
                {
                    errorMessage: 'Please select an option',
                    label: 'What beverage would you like to order?',
                    placeholderText: 'Choose a beverage',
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
                            type: 'boolean',
                            propName: 'hasOptionGroups',
                            value: false,
                            displayName: 'Option groups *',
                        },
                        {
                            type: 'boolean',
                            propName: 'hasPreSelectedOption',
                            value: false,
                            displayName: 'Pre-selected option *',
                        },
                        {
                            type: 'boolean',
                            propName: 'hasDisabledOptions',
                            value: false,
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
            code={
`const [selectedValue, setSelectedValue] = useState('');

return (
    <Select
        id="select-beverage"
        label="What beverage would you like to order?"
        placeholderText="Choose a beverage"
        onChange={(event) => {setSelectedValue(event.currentTarget.value)}}
    >
        <option>Green tea</option>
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
        <option>Sparkling water</option>
    </Select>
);

// Select with groups, pre-selected and disabled options
<Select
    id="select-version"
    label="What is your preferred version?"
>
    <optgroup label="Group 1">
        <option>Option 1.1</option>
    </optgroup>
    <optgroup label="Group 2">
        <option selected={true}>Option 2.1</option>
        <option>Option 2.2</option>
    </optgroup>
    <optgroup disabled={true}
        label="Group 3"
    >
        <option>Option 3.1</option>
        <option>Option 3.2</option>
        <option>Option 3.3</option>
    </optgroup>
</Select>`
            }
        />
    );
};

export {SelectExamples};
