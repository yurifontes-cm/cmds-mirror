import React, {Component, useState, useEffect} from 'react';
import {Typeahead} from '../src/Typeahead';
import {components} from 'react-select';
import {Choice} from '@cmds/choice';

const ValueContainer = ({children, ...props}) => {

    const [values, input] = children;

    const valuesArray = React.Children.toArray(values);

    const limitedValues = valuesArray.slice(0, 2);

    const hasMore = values.length > 2;

    console.log('hellooo')

    return (
        <components.ValueContainer {...props}>
            {limitedValues}
            {input}
            {hasMore ? <React.Fragment>+ More!</React.Fragment> : null}
        </components.ValueContainer>
    );
}

const controls = [
    {
        name: 'Variant (refresh for changes)',
        id: 'variant',
        type: 'union',
        values: [
            {
                name: 'Default',
                id: 'default',
            },
            {
                name: 'Pre-loaded options',
                id: 'pre-loaded',
            },
            {
                name: 'Group',
                id: 'group',
            },
            {
                name: 'Customized Options',
                id: 'custom-options',
            },
            {
                name: 'Customized input (select 2+ items)',
                id: 'custom-input',
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Hide selected options',
                id: 'hideSelectedOptions',
            },
            {
                name: 'Label',
                id: 'hasLabel',
            },
            {
                name: 'Description',
                id: 'hasDescription',
            },
            {
                name: 'Custom text cursor',
                id: 'hasCustomCursor',
            },
            {
                name: 'Error state',
                id: 'isInvalid',
            },
            {
                name: 'Disabled',
                id: 'isDisabled',
            },
        ],
    },
];

const CustomOption = (props, selected) => {
    return (
        <components.Option className="cmds-typeahead__choice-option" {...props}>
            <Choice
                name="names"
                id={props.value}
                checked={props.isSelected}
                type="checkbox"
                label={props.label}
            />
        </components.Option>
    );
};

const controlSetup = {
    controls,
    defaultState: {
        variant: 'default',
        hideSelectedOptions: false,
        hasLabel: true,
        hasDescription: false,
        isDisabled: false,
        isInvalid: false,
        hasCustomCursor: false,
    }
}

const MultiInteractiveExample = ({controlState: exampleState}) => {
    const renderedOptionsByVariant: {[key: string]: any} = {
        group: [
            {
                label: 'UI services',
                options: [
                    {value: 'ryan', label: 'Ryan'},
                    {value: 'chris', label: 'Chris'},
                    {value: 'georgie', label: 'Georgie'},
                    {value: 'sam', label: 'Sam'},
                ],
            },
            {
                label: 'Design',
                options: [
                    {value: 'krystalyn', label: 'Krystalyn'},
                    {value: 'dan', label: 'Dan'},
                    {value: 'erika', label: 'Erika'},
                    {value: 'jocelyn', label: 'Jocelyn'},
                    {value: 'emma', label: 'Emma'},
                ],
            },
        ],
        default: [
            {value: 'ryan', label: 'Ryan'},
            {value: 'chris', label: 'Chris'},
            {value: 'georgie', label: 'Georgie'},
            {value: 'sam', label: 'Sam'},
        ],
        'pre-loaded': [
            {value: 'ryan', label: 'Ryan'},
            {value: 'chris', label: 'Chris'},
            {value: 'georgie', label: 'Georgie'},
            {value: 'sam', label: 'Sam'},
        ],
        'custom-input': [
            {value: 'ryan', label: 'Ryan'},
            {value: 'chris', label: 'Chris'},
            {value: 'georgie', label: 'Georgie'},
            {value: 'sam', label: 'Sam'},
        ],
    };

    const renderedOptions = renderedOptionsByVariant[exampleState.variant] || renderedOptionsByVariant.default;

    const componentList = {
        'custom-options': {Option: CustomOption},
        'custom-input': {ValueContainer},
    }

    const components = componentList[exampleState.variant] || undefined;

    return (
        <div style={{width: '100%'}}>
            <Typeahead
                id="Multi"
                label="Multi typeahead"
                description={exampleState.hasDescription ? `We like to type ahead` : undefined}
                hideLabel={!exampleState.hasLabel}
                hideSelectedOptions={exampleState.hideSelectedOptions}
                onChange={(selected) => {
                    console.log('you selected', selected);
                }}
                components={componentList[exampleState.variant]}
                isMulti={true}
                options={renderedOptions}
                defaultValue={exampleState.variant === 'pre-loaded' && [renderedOptions[1], renderedOptions[2]]}
                placeholder="Select your name"
                isDisabled={exampleState.isDisabled}
                errorMessage="Please select an option"
                isInvalid={exampleState.isInvalid}
                styles={exampleState.hasCustomCursor ?
                    {
                        control: (typeaheadStyles) => ({
                            ...typeaheadStyles,
                            cursor: 'text',
                        }),
                    }
                : undefined}
            />
        </div>
    )
}


const multiInteractiveExamples = [
    {
        name: 'Multi',
        component: MultiInteractiveExample,
        category: 'Interactive',
        controlSetup,
    },
];

export {multiInteractiveExamples};
