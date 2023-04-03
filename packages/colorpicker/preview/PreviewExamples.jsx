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
                name: 'Before slot',
                id: 'hasBeforeSlot',
            },
            {
                name: 'After slot',
                id: 'hasAfterSlot',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        label: true,
        isManual: false,
    },
}

const InteractiveExample = ({controlState: exampleState}) => {

    const [isPickerActive, setPickerActive] = useState(true);
    const [outputColor, setOutputColor] = useState('#cc0000');

    const {hasAfterSlot, hasBeforeSlot} = exampleState;

    return (<div>
            <ColorPicker
                afterMapSlot={hasAfterSlot ? <div>Hello friends!</div> : undefined}
                beforeMapSlot={hasBeforeSlot ? <div>Hello friends!</div> : undefined}
                label="Favorite color"
                hideLabel={!exampleState.label}
                defaultColor={outputColor}
                id="example"
                onInputClick={() => {
                    setPickerActive(true);
                }}
                onClose={() => {
                    setPickerActive(false);
                }}
                isColorpickerControlledOpen={exampleState.isManual ? isPickerActive : undefined}
                onChange={(color) => {
                    setOutputColor(color);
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
