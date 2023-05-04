import React, {useState, Component} from 'react';
import {ColorPanel} from '../src/Color/ColorPanel';
import {ColorInput} from '../src/Color/ColorInput';
import {ColorSwatch} from '../src/Color/ColorSwatch';
import {SwatchInput} from '../src/Color/SwatchInput';
import {Colorpicker} from '../src/Color/Colorpicker';
import {ColorPopup} from '../src/Color/ColorPopup';
import {colorStringToRgb} from '@cm-utils/color-string-to-rgb';
import {rgbToHex} from '@cm-utils/rgb-to-hex';

const controls = [
    {
        name: 'Variant',
        id: 'variant',
        type: 'select',
        values: [
            {
                name: 'Input',
                id: 'input',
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
            {
                name: 'Alternate hue orientation',
                id: 'hasVerticalSlider',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        label: true,
        isManual: false,
        hasVerticalSlider: false,
        variant: 'input',
    },
}

const InteractiveExample = ({controlState: exampleState}) => {

    const [isPickerActive, setPickerActive] = useState(true);
    const [outputColor, setOutputColor] = useState('#cc0000');

    const {hasAfterSlot, hasBeforeSlot, hasVerticalSlider} = exampleState;

    const updateColorWithRGB = (rgbString) => {

        const rgbAsArray = colorStringToRgb(rgbString);

        setOutputColor(rgbToHex(rgbAsArray));
    }

    const {variant} = exampleState;



    return (<div>
            {/* <ColorPicker
                triggerType={variant}
                hueSliderOrientation={hasVerticalSlider ? 'vertical' : 'horizontal'}
                afterMapSlot={hasAfterSlot ? <div>Hello friends!</div> : undefined}
                beforeMapSlot={hasBeforeSlot ? <div style={{paddingBottom: '4px'}}>
                    <h3 style={{fontSize: '10px', fontWeight: '500', textTransform: 'uppercase', marginBottom: '4px'}}>Recent colors</h3>
                    <div style={{display: 'flex', gap: '4px'}}>
                        <button
                            style={{width: '18px', height: '18px', borderColor: 'rgba(0,0,0,.3)', backgroundColor: 'rgb(68, 168, 199)', borderRadius: '2px', borderWidth: '1px', borderStyle: 'solid inset', padding: '2px'}} onClick={() => {
                                updateColorWithRGB('rgb(68, 168, 199)');
                    }} />
                        <button
                            style={{width: '18px', height: '18px', borderColor: 'rgba(0,0,0,.3)', backgroundColor: 'rgb(201, 84, 84)', borderRadius: '2px', borderWidth: '1px', borderStyle: 'solid inset', padding: '2px'}} onClick={() => {
                                updateColorWithRGB('rgb(201, 84, 84)');
                    }} />
                        <button style={{width: '18px', height: '18px', borderColor: 'rgba(0,0,0,.3)', backgroundColor: 'rgb(155 68 199)', borderRadius: '2px', borderWidth: '1px', borderStyle: 'solid inset', padding: '2px'}} onClick={() => {
                            updateColorWithRGB('rgb(155, 68, 199)');
                        }} />
                </div>
            </div> : undefined}
                label="Favorite color"
                hideLabel={!exampleState.label}
                color={outputColor}
                id="example"
                onInputClick={() => {
                    setPickerActive(true);
                }}
                onClose={() => {
                    setPickerActive(false);
                }}
                isColorpickerControlledOpen={exampleState.isManual ? true : undefined}
                onChange={(color) => {
                    setOutputColor(color);
                    console.log('chosen color', color);
                }}
            /> */}
            {/* <div>
                <h2>ColorInput</h2>
                <ColorInput color={outputColor} onChange={setOutputColor} />
            </div>
            <div>
                <h2>ColorSwatch</h2>
                <ColorSwatch color={outputColor} onClick={() => {}} />
            </div>
            <div>
                <h2>SwatchInput</h2>
                <SwatchInput color={outputColor} onChange={setOutputColor} />
            </div>

            <div>
                <h2>ColorPanel</h2>
                <ColorPanel color={outputColor} onChange={setOutputColor} />
            </div>

            <div>
                <h2>ColorPopup</h2>

                <ColorPopup><ColorPanel color={outputColor} onChange={setOutputColor} /></ColorPopup>
            </div> */}

            <div>

                <Colorpicker
                    label="Favorite color"
                    hideLabel={!exampleState.label}
                    id="example"
                    color={outputColor}
                    onChange={setOutputColor} />
            </div>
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
