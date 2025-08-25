import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {ColorPicker} from '@cmds/colorpicker';
import {SwatchPicker} from '@cmds/colorpicker';
import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ConditionalProperty} from '../../../components/ExampleCode/ExampleCode';
import {colorStringToRgb} from '@cm-utils/color-string-to-rgb';
import {rgbToHex} from '@cm-utils/rgb-to-hex';

/**
 * 1. The rules for controls, code generation also uses these to figure out what to do.
 */
const controls = [
    {
        name: 'Examples',
        id: 'viewCategory',
        type: 'union',
        values: [
            {
                name: 'Colorpicker',
                id: 'colorpicker',
            },
            {
                name: 'Swatchpicker',
                id: 'swatchpicker',
            },
        ],
    },
    {
        name: 'Swatchpicker',
        id: 'swatchpicker',
        type: 'options',
        viewCategories: ['swatchpicker'],
        values: [
            {
                name: 'Custom button',
                id: 'hasCustomButton',
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        viewCategories: ['swatchpicker', 'colorpicker'],
        values: [
            {
                name: 'Label',
                id: 'label',
            },
            {
                name: 'Before Map Slot',
                id: 'hasBeforeMapSlot',
            },
            {
                name: 'Manual control',
                id: 'isManual',
            },
            {
                name: 'Vertical hue slider',
                id: 'isHueVertical',
            },
            {
                name: 'Disabled',
                id: 'isDisabled',
            },
        ],
    },
];

/**
 * 2. Conditional rules used only for code generation, choose what options cause what overrides.
 */
const conditionalProperties: ConditionalProperty[] = [];

/**
 * 3. The attribues/options are a special case and add things inside the component tag, we render them as a string
 */
const mappedOptions: {[key: string]: (state: any) => void} = {};

const ColorpickerExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        label: true,
        isManual: false,
        viewCategory: 'colorpicker',
        isHueVertical: false,
        hasCustomButton: false,
        isDisabled: false,
    });

    useEffect(() => {
        const queryProps = getPropsFromQueryString();
        const allowedProps = controls.reduce((acc, curr) => {
            if (curr.type === 'options') {
                const propsSet = curr.values.map((value) => {
                    return value.id;
                });

                return [...acc, ...propsSet];
            }

            const allowedProp = curr.id;

            return [...acc, allowedProp];
        }, []);

        const queryState = allowedProps.reduce((acc, curr) => {
            const propValue = queryProps[curr];

            if (propValue === undefined) {
                return {...acc};
            }

            return {
                ...acc,
                [curr]: propValue,
            };
        }, {});

        setExampleState({
            ...exampleState,
            ...queryState,
        });
    }, []);

    useEffect(() => {
        setQueryFromState({
            state: exampleState,
            filterKeys: ['errorMessage', 'label', 'placeholderText', 'description', 'placeholder'],
        });
        // any time exampleState changes, change the url
    }, [exampleState]);

    const [isPickerActive, setPickerActive] = useState(true);


    const {hasBeforeMapSlot, viewCategory, isDisabled} = exampleState;

    const [color, setColor] = useState('#cc0000');

    const updateColorWithRGB = (rbgString: string) => {
        const rgbAsArray = colorStringToRgb(rbgString);

        setColor(rgbToHex(rgbAsArray));
    }

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        componentSlot={viewCategory === 'colorpicker'
                            ? <div>
                                <ColorPicker
                                    label="Favorite color"
                                    hueSliderOrientation={exampleState.isHueVertical ? 'vertical' : 'horizontal'}
                                    hideLabel={!exampleState.label}
                                    beforeMapSlot={hasBeforeMapSlot ? <div style={{paddingBottom: '4px'}}>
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
                                                <button
                                                    style={{width: '18px', height: '18px', borderColor: 'rgba(0,0,0,.3)', backgroundColor: 'rgb(155 68 199)', borderRadius: '2px', borderWidth: '1px', borderStyle: 'solid inset', padding: '2px'}} onClick={() => {
                                                    updateColorWithRGB('rgb(155, 68, 199)');
                                                }} />
                                        </div>
                                    </div> : undefined}
                                    color={color}
                                    isDisabled={isDisabled}
                                    id="example"
                                    onChange={(newColor) => {
                                        setColor(newColor)
                                    }}
                                    isColorPickerActive={exampleState.isManual ? isPickerActive : undefined}
                                />
                            </div> : <div>
                                <SwatchPicker
                                    buttonSlot={exampleState.hasCustomButton ? <button
                                        style={{
                                        backgroundColor: '#2a2e35',
                                        padding: '8px',
                                        fontSize: '14px',
                                        borderRadius: '3px',
                                        color: '#fff',
                                    }}>Aa</button> : undefined}
                                    label="Favorite color"
                                    isDisabled={isDisabled}
                                    hueSliderOrientation={exampleState.isHueVertical ? 'vertical' : 'horizontal'}
                                    hideLabel={!exampleState.label}
                                    beforeMapSlot={hasBeforeMapSlot ? <div style={{paddingBottom: '4px'}}>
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
                                                <button
                                                    style={{width: '18px', height: '18px', borderColor: 'rgba(0,0,0,.3)', backgroundColor: 'rgb(155 68 199)', borderRadius: '2px', borderWidth: '1px', borderStyle: 'solid inset', padding: '2px'}} onClick={() => {
                                                    updateColorWithRGB('rgb(155, 68, 199)');
                                                }} />
                                        </div>
                                    </div> : undefined}
                                    color={color}
                                    id="example"
                                    onChange={(newColor) => {
                                        setColor(newColor)
                                    }}
                                    isColorPickerActive={exampleState.isManual ? isPickerActive : undefined}
                                />
                            </div>
                        }
                    />
                    <ExampleControls
                        exampleState={exampleState}
                        controls={controls}
                        onChangeExampleState={(newState) => {
                            setExampleState(newState);
                        }}
                    />
                </div>
            </div>
            <ExampleCode
                name="Colorpicker"
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={conditionalProperties}
                mappedOptions={mappedOptions}
                hiddenProps={['isManual']}
                overrideOutput={`
import React, {useState} from 'react';
import {ColorPicker, SwatchPicker} from '@cmds/colorpicker';${exampleState.hasBeforeMapSlot ? `
import {colorStringToRgb} from '@cm-utils/color-string-to-rgb';
import {rgbToHex} from '@cm-utils/rgb-to-hex';
` : ''}

const Example = () => {

    const [color, setColor] = useState('#cc0000');${exampleState.hasBeforeMapSlot ? `
    
    const updateColorWithRGB = (rbgString: string) => {
        const rgbAsArray = colorStringToRgb(rbgString);

        setColor(rgbToHex(rgbAsArray));
    }`: ``}
    ${
        exampleState.isManual
            ? `
    const [isPickerActive, setPickerActive] = useState(${isPickerActive});`
            : ''
    }
    return (
        
        <${exampleState.viewCategory === 'colorpicker' ? 'ColorPicker' : 'SwatchPicker'} ${
            exampleState.isManual
                ? `
            onOpenPicker={() => {
                setPickerActive(true);
            }}
            onClosePicker={() => {
                setPickerActive(false);
            }}
            isColorPickerActive={isPickerActive}`
                : ``
        }
            id="example-colorpicker"${
                exampleState.isHueVertical
                    ? `
            hueSliderOrientation="vertical"`
                    : ``
            }${exampleState.hasCustomButton && exampleState.viewCategory === 'swatchpicker' ? `
            buttonSlot={<button
                style={{
                backgroundColor: '#2a2e35',
                padding: '8px',
                fontSize: '14px',
                borderRadius: '3px',
                color: '#fff',
            }}>Aa</button>}`: ``}
            color={color} ${exampleState.hasBeforeMapSlot ? `
            beforeMapSlot={<div style={{paddingBottom: '4px'}}>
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
            </div>}` : ''}
            onChange={(newColor) => {
                setColor(newColor);
            }}${
                exampleState.label
                    ? `
            label="Favorite color"`
                    : ``
            }${exampleState.isDisabled ? `
            isDisabled={true}` : ``}
        />
    );
}

export {Example};`}
            />
        </div>
    );
};

export {ColorpickerExamples};
