import React, {useState, useEffect} from 'react';
import {Textarea} from '../src';
import {staticExamples} from './StaticExamples';

const controls = [
    {
        name: 'Height',
        id: 'height',
        type: 'union',
        values: [
            {
                name: 'Default',
                id: 'default',
            },
            {
                name: 'Small',
                id: 'small',
            },
            {
                name: 'Medium',
                id: 'medium',
            },
            {
                name: 'Large',
                id: 'large',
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
        height: 'default',
        hasLabel: true,
        required: false,
        isInvalid: false,
        hasPlaceholder: true,
        hasDescription: true,
        theme: 'light',
    }
}

const InteractiveExample = ({controlState: exampleState}) => {

    const [textValue, setTextValue] = useState('');

    return (
        <div style={{width: '100%'}}>
            <Textarea
                onChange={(event) => {
                    setTextValue(event.currentTarget.value);
                }}
                value={textValue}
                id="textarea-example"
                label="Favourite CMDS component and why"
                {...{
                    required: exampleState.required,
                    hideLabel: !exampleState.hasLabel,
                    placeholder: exampleState.hasPlaceholder && 'The Button! It’s easy to use',
                    description:
                        exampleState.hasDescription && 'This can give us ideas on how to improve',
                    errorMessage: exampleState.isInvalid && 'Sorry, you need a better description',
                    disabled: exampleState.disabled,
                    isInvalid: exampleState.isInvalid,
                    isCounterVisible: exampleState.isCounterVisible,
                    maxLength: exampleState.isCounterVisible && 500,
                    height: exampleState.height,
                    theme: exampleState.theme,
                }}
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
