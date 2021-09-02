import React, {Component, useEffect} from 'react';
import {Input} from '../src';
import {Button} from '@cmds/button';
import {SearchIcon, CloseIcon} from '@cmds/icon';
import {Select} from '@cmds/select';
import {Banner} from '@cmds/banner';
import {Spacing} from '@cmds/spacing';
import {staticExamples} from './StaticExamples';

const InteractiveExample = ({controlState: exampleState}) => {

    const displayConnectRight: {[key: string]: any} = {
        select: (
            <Select
                defaultValue=""
                label="Suffix"
                hideLabel={true}
                id="name-suffix"
                placeholderText="Choose name suffix...">
                <option>esq.</option>
                <option>B.A.</option>
                <option>B.A., Hons.</option>
                <option>M.A.</option>
                <option>M.Sc.</option>
                <option>M.Eng</option>
                <option>M.D.</option>
                <option>Ph.D.</option>
                <option>D.Phil.</option>
            </Select>
        ),
        button: <Button id="example-input-connect-right">Submit</Button>,
    };

    return (
        <div style={{width: '100%'}}>
            <Input
                id="example-input"
                label="Full name"
                onChange={() => {}}
                {...{
                    connectRight: displayConnectRight[exampleState.connectRight],
                    required: exampleState.required,
                    hideLabel: !exampleState.hasLabel,
                    placeholder: exampleState.hasPlaceholder && 'Philip J. Fry',
                    description:
                        exampleState.hasDescription && 'Supplying all given names is optional',
                    errorMessage: exampleState.isInvalid && 'Please fill in this field',
                    disabled: exampleState.disabled,
                    isInvalid: exampleState.isInvalid,
                    isCounterVisible: exampleState.isCounterVisible,
                    maxLength: exampleState.isCounterVisible && 80,
                    iconSlotLeft: exampleState.iconSlotLeft && <SearchIcon size="16" />,
                    iconSlotRight: exampleState.iconSlotRight && <CloseIcon size="16" />,
                    theme: exampleState.theme,
                }}
            />
        </div>
    )
}


const controls = [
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
                name: 'Select',
                id: 'select',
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
            {
                name: 'Counter',
                id: 'isCounterVisible',
            },
        ],
    },
    {
        name: 'Icon',
        id: 'icon',
        type: 'options',
        values: [
            {
                name: 'Left position',
                id: 'iconSlotLeft',
            },
            {
                name: 'Right position',
                id: 'iconSlotRight',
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
        connectRight: 'none',
        hasLabel: true,
        required: false,
        isInvalid: false,
        hasPlaceholder: true,
        hasDescription: true,
        theme: 'light',
    }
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
