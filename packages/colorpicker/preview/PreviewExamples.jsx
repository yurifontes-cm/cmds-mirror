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

    return (<div>
            <ColorPicker
                popupBeforeSlot={<div style={{display: 'flex', gap: '4px'}}>
                    <button
                        style={{width: '18px', height: '18px', borderColor: 'rgba(0,0,0,.3)', backgroundColor: 'rgb(68, 168, 199)', borderRadius: '2px', borderWidth: '1px', borderStyle: 'solid inset', padding: '2px'}} onClick={() => {
                        setOutputColor('rgb(68, 168, 199)');
                    }} />
                    <button
                        style={{width: '18px', height: '18px', borderColor: 'rgba(0,0,0,.3)', backgroundColor: 'rgb(201, 84, 84)', borderRadius: '2px', borderWidth: '1px', borderStyle: 'solid inset', padding: '2px'}} onClick={() => {
                        setOutputColor('rgb(201, 84, 84)');
                    }} />
                    <button style={{width: '18px', height: '18px', borderColor: 'rgba(0,0,0,.3)', backgroundColor: 'rgb(68, 168, 199)', borderRadius: '2px', borderWidth: '1px', borderStyle: 'solid inset', padding: '2px'}} onClick={() => {}} />
                </div>}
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
                color={outputColor}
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
