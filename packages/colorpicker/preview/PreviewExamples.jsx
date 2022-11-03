import React, {useState, Component} from 'react';
import {ColorPicker} from '../src';

const controls = [
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Label',
                id: 'label',
            },
            {
                name: 'Manual control',
                id: 'isManual',
            },
            {
                name: 'Has topSlot',
                id: 'hasTopSlot',
            },
        ],
    },
    {
        name: 'Type',
        id: 'type',
        type: 'select',
        values: [
            {
                name: 'Default',
                id: 'default',
            },
            {
                name: 'Discrete',
                id: 'discrete',
            },
        ]
    }
];

const controlSetup = {
    controls,
    defaultState: {
        label: true,
        isManual: false,
        type: 'default',
    },
}

const InteractiveExample = ({controlState: exampleState}) => {

    const [isPickerActive, setPickerActive] = useState(true);

    const [currentColor, setColor] = useState('#cc0000');

    const {type, hasTopSlot} = exampleState;

    return (<div>
            <ColorPicker
                topSlot={
                    hasTopSlot ? <div style={{marginBottom: '8px', background: '#f0f'}}>Hi Alex</div> : null
                }
                type={type}
                label="Favorite color"
                hideLabel={!exampleState.label}
                defaultColor={currentColor}
                id="example"
                onInputClick={() => {
                    console.log('input clicked');
                    setPickerActive(true);
                }}
                onClose={() => {
                    setPickerActive(false);
                }}
                isColorpickerControlledOpen={exampleState.isManual ? isPickerActive : undefined}
                onChange={(color) => {
                    setColor(color);
                    console.log('chosen color', color);
                }}
            />
        </div>);
}

const examples = [
    {
        name: 'Interactive',
        category: 'Interactive',
        component: InteractiveExample,
        controlSetup,
    },
];

export {examples};
