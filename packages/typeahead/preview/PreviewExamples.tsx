import React, {Component, useState, useEffect} from 'react';
import {Typeahead} from '../src/Typeahead';
import {components} from 'react-select';
import {Button} from '@cmds/button';
import {Choice} from '@cmds/choice';
import {staticExamples} from './StaticExamples';

const associatedWords: {[key: string]: string} = {
    air: 'hawk',
    water: 'whale',
    land: 'wolf',
};

const customFilterLocation = (candidate, input) => {
    if (input) {
        return candidate.value.includes(input) || associatedWords[input] === candidate.value;
    }

    return true;
};


const controls = [
    {
        name: 'Variant',
        id: 'variant',
        type: 'union',
        values: [
            {
                name: 'Default',
                id: 'default',
            },
            {
                name: 'Group',
                id: 'group',
            },
            {
                name: 'With prefix text',
                id: 'prefix',
            },
            {
                name: 'Custom filter',
                id: 'custom-filter',
            },
            {
                name: 'Customized MenuList',
                id: 'custom-menulist',
            },
            {
                name: 'Customized Options',
                id: 'custom-options',
            },
        ],
    },
    {
        name: 'Connect right',
        id: 'connectRight',
        type: 'union',
        values: [
            {
                name: 'None',
                id: 'none',
            },
            {
                name: 'Button',
                id: 'button',
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Multi-select',
                id: 'isMulti',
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
                name: 'Show “No options” text',
                id: 'isNoOptionsTextVisible',
            },
            {
                name: 'Custom no options message',
                id: 'hasCustomNoOptionsMessage',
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
    {
        name: 'Theme',
        id: 'theme',
        type: 'union',
        values: [
            {
                name: 'Light (default)',
                id: 'light',
            },
            {
                name: 'Dark',
                id: 'dark',
            },
        ],
    },
];


const filterDataset: {value: string; label: string}[] = [
    {
        value: 'wolf',
        label: 'Wolf',
    },
    {
        value: 'hawk',
        label: 'Hawk',
    },
    {
        value: 'whale',
        label: 'Whale',
    },
];


const CustomOption = (props) => {
    return (<components.Option className="cmds-typeahead__choice-option" {...props}>
        <Choice
            name="names" onChange={() => {
            console.log('clicked!');
        }} id={props.value} checked={props.isSelected} type="checkbox" label={props.label} />
    </components.Option>);
};

const CustomMenuList = (props) => {
    return (
        <div>
            <Button
                id="groupbutton" onClick={() => {
                console.log('you clicked the button');
            }}>Click me</Button>
                <components.MenuList className="wat" {...props} />
            </div>)
}

const controlSetup = {
    controls,
    defaultState: {
        variant: 'default',
        connectRight: 'none',
        isMulti: false,
        hasLabel: true,
        hasDescription: false,
        isDisabled: false,
        isInvalid: false,
        isNoOptionsTextVisible: true,
        hasCustomNoOptionsMessage: false,
        hasCustomCursor: false,
        theme: 'light',
    }
}


const InteractiveExample = ({controlState: exampleState}) => {

    const customFilter = exampleState.variant === 'custom-filter' ? customFilterLocation : undefined;

    const connectRightType: {[key: string]: any} = {
        button: `<Button id="click">Click me</Button>`,
    };

    const connectRightOption: {[key: string]: any} = {
        button: <Button id="click">Click me</Button>,
    };
    const renderedOptionsByVariant: {[key: string]: any} = {
        group: [
            {
                label: 'UI services',
                options: [
                    {value: 'ryan', label: 'Ryan'},
                    {value: 'chris', label: 'Chris'},
                    {value: 'georgie', label: 'Georgie'},
                ],
            },
            {
                label: 'UX2',
                options: [
                    {value: 'sam', label: 'Sam'},
                    {value: 'heini', label: 'Heini'},
                    {value: 'leo', label: 'Leo'},
                    {value: 'amogh', label: 'Amogh'},
                ],
            },
        ],
        'custom-filter': filterDataset,
        default: [
            {value: 'ryan', label: 'Ryan'},
            {value: 'chris', label: 'Chris'},
            {value: 'georgie', label: 'Georgie'},
        ],
    };

    const renderedOptions = renderedOptionsByVariant[exampleState.variant] || renderedOptionsByVariant.default;

    const componentList = {
        'custom-menulist': {MenuList: CustomMenuList},
        'custom-options': {Option: CustomOption},
    }

    const components = componentList[exampleState.variant] || undefined;

    const noOptionsMessageText = exampleState.hasCustomNoOptionsMessage ? 'No available options' : 'No options';
    const noOptionsMessage = exampleState.isNoOptionsTextVisible ? () => noOptionsMessageText : () => null;

    return (
        <div style={{width: '100%'}}>
            <Typeahead
                id="Default"
                label="Default typeahead"
                description={exampleState.hasDescription ? `We like to type ahead` : undefined}
                hideLabel={!exampleState.hasLabel}
                onChange={(selected) => {
                    console.log('you selected', selected);
                }}
                components={components}
                isMulti={exampleState.isMulti}
                prefixText={exampleState.variant === 'prefix' ? `@` : undefined}
                options={renderedOptions}
                placeholder="Select your name"
                connectRight={connectRightOption[exampleState.connectRight]}
                filterOption={customFilter}
                isDisabled={exampleState.isDisabled}
                errorMessage="Please select an option"
                isInvalid={exampleState.isInvalid}
                noOptionsMessage={noOptionsMessage}
                styles={exampleState.hasCustomCursor ?
                    {
                        control: (typeaheadStyles) => ({
                            ...typeaheadStyles,
                            cursor: 'text',
                        }),
                    }
                : undefined}
                theme={exampleState.theme}
            />
        </div>
    )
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
