import React, {Component, useState} from 'react';
import {Select} from '../src';
import {Button} from '@cmds/button';
import {staticExamples} from './StaticExamples';


const controls = [
    {
        name: 'Menu options',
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
                name: 'Required',
                id: 'required',
            },
            {
                name: 'Label',
                id: 'hasLabel',
            },
            {
                name: 'Placeholder',
                id: 'hasPlaceholder',
                disableRule: (exampleState: any) => {
                    return exampleState.hasCustomPlaceholder === true;
                },
            },
            {
                name: 'Custom placeholder',
                id: 'hasCustomPlaceholder',
                enableRule: (event: any, exampleState: any) => {
                    return {hasPlaceholder: true};
                },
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

const controlSetup = {
    controls,
    defaultState: {
        menu: 'default',
        connectRight: 'none',
        hasLabel: true,
        required: false,
        isInvalid: false,
        hasPlaceholder: true,
        hasCustomPlaceholder: false,
        theme: 'light',
    },
}

const InteractiveExample = ({controlState: exampleState}) => {
    return (
        <div style={{width: '100%'}}>
            <Select
                id="example-input"
                label="What beverage would you like to order?"
                placeholderText={
                    exampleState.hasCustomPlaceholder ? 'Choose a beverage' : undefined
                }
                {...{
                    connectRight: exampleState.connectRight === 'button' && (
                        <Button id="select-connect-right">Order</Button>
                    ),
                    required: exampleState.required,
                    hideLabel: !exampleState.hasLabel,
                    hasPlaceholder: exampleState.hasPlaceholder,
                    errorMessage: exampleState.isInvalid && 'Please select an option',
                    disabled: exampleState.disabled,
                    isInvalid: exampleState.isInvalid,
                    theme: exampleState.theme,
                }}>
                <option>Green tea</option>
                <option>Filter coffee</option>
                <option>Full cream milk</option>
                <option>Chocolate milk</option>
                <option>Berry fruit juice</option>
                <option>Vegetable juice</option>
                <option selected={exampleState.menu === 'pre-selected' && true}>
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
            </Select>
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
