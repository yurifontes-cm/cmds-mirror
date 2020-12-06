import React, {useState, Component} from 'react';
import {ColorPicker} from '../src';s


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

    return (<div>
            <ColorPicker
                label="Favorite color"
                hideLabel={!exampleState.label}
                defaultColor="#cc0000"
                id="example"
                onInputClick={() => {
                    setPickerActive(true);
                }}
                onClose={() => {
                    setPickerActive(false);
                }}
                isColorpickerControlledOpen={exampleState.isManual ? isPickerActive : undefined}
                onChange={(color) => {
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
