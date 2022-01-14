import React, {Component, useState} from 'react';
import {Select} from '../src';
import {Button} from '@cmds/button';
import {staticExamples} from './StaticExamples';
import {ThemeSwitcher} from '@cmds/theme-switcher';

const controls = [
    {
        name: 'Type',
        id: 'viewCategory',
        type: 'union',
        values: [
            {
                name: 'Default',
                id: 'type-default',
            },
            {
                name: 'Controlled',
                id: 'type-controlled',
            },
            {
                name: 'Themed Envelope',
                id: 'type-themed',
            },
        ],
    },
    {
        name: 'Menu options',
        viewCategories: ['type-default'],
        id: 'menu',
        type: 'union',
        values: [
            {
                name: 'Default',
                id: 'default',
            },
            {
                name: 'Pre-selected option',
                id: 'pre-selected',
            },
            {
                name: 'Has disabled options',
                id: 'disabled-options',
            },
            {
                name: 'Opt group',
                id: 'optgroup',
            },
        ],
    },
    {
        name: 'Placeholder',
        viewCategories: ['type-default', 'type-controlled'],
        id: 'placeholder',
        type: 'union',
        values: [
            {
                name: 'Default',
                id: 'placeholder-default',
            },
            {
                name: 'None',
                id: 'none',
            },
            {
                name: 'Empty/blank',
                id: 'empty',
            },
            {
                name: 'Custom',
                id: 'custom',
            },
        ],
    },
    {
        name: 'Connect right',
        viewCategories: ['type-default', 'type-controlled'],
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
            {
                name: 'Select (rare use case)',
                id: 'select',
            },
        ],
    },
    {
        name: 'Attributes',
        viewCategories: ['type-default', 'type-controlled'],
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Required',
                id: 'required',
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
                name: 'Error state',
                id: 'isInvalid',
            },
            {
                name: 'Disabled',
                id: 'disabled',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        viewCategory: 'type-default',
        menu: 'default',
        placeholder: 'placeholder-default',
        connectRight: 'none',
        hasLabel: true,
        required: false,
        isInvalid: false,
        hasCustomPlaceholder: false,
        hasDescription: false,
    },
}

const InteractiveExample = ({controlState: exampleState}) => {
    const connectRight = {
        'none': undefined,
        'button': <Button id="select-connect-right">Order</Button>,
        'select':
            <Select
                id="uidesign"
                label="Name"
                hideLabel={true}
                hasPlaceholder={false}
            >
                <option disabled={true} selected={true}>Name</option>
                <option>Chris Wright</option>
                <option>Ryan Yu</option>
                <option>Georgie Cooke</option>
                <option>Samantha Crome</option>
                <option>Emma Donnelly</option>
                <option>Daniel Salom</option>
                <option>Krystalyn De Mesa</option>
                <option>Jocelyn Nguyen</option>
                <option>Erika Stowe</option>
            </Select>
    };

    const getPlaceholder = {
        'placeholder-default': undefined,
        'none': undefined,
        'empty': '',
        'custom': 'Choose an option'
    }

    const ControlledSelect = () => {
        const [selectedValue, setSelectedValue] = useState('1');
        console.log('selected value: ', selectedValue);

        return (
            <Select
                id="example-select"
                label="The 1975"
                onChange={(event) => {
                    const {currentTarget} = event;
                    const {value} = currentTarget;

                    setSelectedValue(value);
                }}
                description={
                    exampleState.hasDescription && 'Like context in a modern debate, I just took it out. The only apparatus required for happiness is your pain and f***ing going outside'
                }
                value={selectedValue}
                {...{
                    placeholderText: getPlaceholder[exampleState.placeholder],
                    connectRight: connectRight[exampleState.connectRight],
                    required: exampleState.required,
                    hideLabel: !exampleState.hasLabel,
                    hasPlaceholder: exampleState.placeholder === 'none' ? false : undefined,
                    errorMessage: exampleState.isInvalid && 'Please select an option',
                    disabled: exampleState.disabled,
                    isInvalid: exampleState.isInvalid,
                }}
            >
                <option value="1">The Sound</option>
                <option value="2">Somebody Else</option>
                <option value="3">Love It If We Made It</option>
                <option value="4">Robbers</option>
                <option value="5">Sincerity Is Scary</option>
            </Select>
        );
    };

    const getOptGroup = (
        <React.Fragment>
            <optgroup label="Group 1">
                <option>Option 1.1</option>
            </optgroup>
            <optgroup label="Group 2">
                <option>Option 2.1</option>
                <option>Option 2.2</option>
            </optgroup>
            <optgroup label="Group 3">
                <option>Option 3.1</option>
                <option>Option 3.2</option>
                <option>Option 3.3</option>
            </optgroup>
        </React.Fragment>
    );

    const DefaultSelect = () => (
        <Select
            id="example-select"
            label="What beverage would you like to order?"
            description={
                exampleState.hasDescription && 'Like context in a modern debate, I just took it out. The only apparatus required for happiness is your pain and f***ing going outside'
            }
            {...{
                placeholderText: getPlaceholder[exampleState.placeholder],
                connectRight: connectRight[exampleState.connectRight],
                required: exampleState.required,
                hideLabel: !exampleState.hasLabel,
                hasPlaceholder: exampleState.placeholder === 'none' ? false : undefined,
                errorMessage: exampleState.isInvalid && 'Please select an option',
                disabled: exampleState.disabled,
                isInvalid: exampleState.isInvalid,
                value: exampleState.menu === 'pre-selected' ? 'Vegan protein shake' : undefined,
                readOnly: exampleState.menu === 'pre-selected' && true,
            }}>
            {exampleState.menu === 'optgroup' ? getOptGroup : (
                <React.Fragment>
                    <option>Green tea</option>
                    <option>Filter coffee</option>
                    <option>Full cream milk</option>
                    <option>Chocolate milk</option>
                    <option>Berry fruit juice</option>
                    <option>Vegetable juice</option>
                    <option>
                        Vegan protein shake
                    </option>
                    <option disabled={exampleState.menu === 'disabled-options' && true}>
                        Coca Cola
                    </option>
                    <option disabled={exampleState.menu === 'disabled-options' && true}>
                        Coke No Sugar
                    </option>
                    <option disabled={exampleState.menu === 'disabled-options' && true}>Sprite</option>
                    <option>Tap water</option>
                    <option>Sparkling water</option>
                </React.Fragment>
            )}
        </Select>
    );

    const ThemedSelect = () => (
        <ThemeSwitcher theme="envelope-bridge">
            <div className="example">
                <Select label="Choose a name" id="example-select">
                    <option>Chris Wright</option>
                    <option>Ryan Yu</option>
                    <option>Georgie Cooke</option>
                    <option>Samantha Crome</option>
                    <option>Emma Donnelly</option>
                    <option>Daniel Salom</option>
                    <option>Krystalyn De Mesa</option>
                    <option>Jocelyn Nguyen</option>
                    <option>Erika Stowe</option>
                </Select>
            </div>
        </ThemeSwitcher>
    );

    const showSelect = {
        'type-default': <DefaultSelect />,
        'type-controlled': <ControlledSelect />,
        'type-themed': <ThemedSelect />,
    }

    return (
        <div style={{width: '100%'}}>
            {showSelect[exampleState.viewCategory]}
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
];

export {examples};
