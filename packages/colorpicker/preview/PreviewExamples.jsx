import React, {useState, Component} from 'react';
import {Lozenge} from '@cmds/lozenge';
import {Tooltip} from '@cmds/tooltip';
import {InfoIcon} from '@cmds/icon';
import {ColorPicker} from '../src/Colorpicker';
import {SwatchPicker} from '../src/Swatchpicker';
import {colorStringToRgb} from '@cm-utils/color-string-to-rgb';
import {rgbToHex} from '@cm-utils/rgb-to-hex';
import classNames from 'classnames';

const controls = [
    {
        name: 'Output',
        id: 'outputType',
        type: 'union',
        values: [
            {
                name: 'Hex',
                id: 'hex',
            },
            {
                name: 'Hex alpha',
                id: 'hexalpha',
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
                name: 'Label slot',
                id: 'hasLabelSlot',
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
            {
                name: 'custom button',
                id: 'hasCustomButton',
            },
            {
                name: 'Viewport vertical',
                id: 'viewport-vertical',
            },
            {
                name: 'Viewport horizontal',
                id: 'viewport-horizontal',
            },
            {
                name: 'Dark mode',
                id: 'isDarkMode',
            },
            {
                name: 'Disabled',
                id: 'isDisabled',
            },
            {
                name: 'Override horizontal',
                id: 'overrideHorizontal',
            },
        ],
    },
];

const BeforeSlotDemo = ({onClick}) => {
    return (
        <div style={{paddingBottom: '4px'}}>
        <h3 style={{fontSize: '10px', fontWeight: '500', textTransform: 'uppercase', marginBottom: '4px'}}>Recent colors</h3>
            <div style={{display: 'flex', gap: '4px'}}>
                <button
                    style={{width: '18px', height: '18px', borderColor: 'rgba(0,0,0,.3)', backgroundColor: 'rgb(68, 168, 199)', borderRadius: '2px', borderWidth: '1px', borderStyle: 'solid inset', padding: '2px'}} onClick={() => {
                        onClick('rgb(68, 168, 199)');
            }} />
                <button
                    style={{width: '18px', height: '18px', borderColor: 'rgba(0,0,0,.3)', backgroundColor: 'rgb(201, 84, 84)', borderRadius: '2px', borderWidth: '1px', borderStyle: 'solid inset', padding: '2px'}} onClick={() => {
                        onClick('rgb(201, 84, 84)');
            }} />
                <button
                    style={{width: '18px', height: '18px', borderColor: 'rgba(0,0,0,.3)', backgroundColor: 'rgb(155 68 199)', borderRadius: '2px', borderWidth: '1px', borderStyle: 'solid inset', padding: '2px'}} onClick={() => {
                    onClick('rgb(155, 68, 199)');
                }} />
            </div>
        </div>
    )
}

const AfterSlotDemo = () => {
    return (
        <div>
            Hello friends!
        </div>
    )
}

const controlSetup = {
    controls,
    defaultState: {
        label: true,
        isManual: false,
        hasVerticalSlider: false,
        variant: 'input',
        'viewport-vertical': false,
        'viewport-horizontal': false,
        'overrideHorizontal': false,
        isDarkMode: false,
        outputType: 'hex',
    },
}

const InteractiveColorpickerExample = ({controlState: exampleState}) => {

    const [isPickerActive, setPickerActive] = useState(true);
    const [outputColor, setOutputColor] = useState('#cc0000');

    const {hasAfterSlot, hasBeforeSlot, hasVerticalSlider, hasCustomButton, isDarkMode, isDisabled, overrideHorizontal} = exampleState;

    // console.log('exampleState: ', exampleState);

    const updateColorWithRGB = (rgbString) => {

        const rgbAsArray = colorStringToRgb(rgbString);

        setOutputColor(rgbToHex(rgbAsArray));
    }


    const onSaveColor = (newColor) => {
        console.log('saved color: ', newColor);
    }
    const {variant, outputType} = exampleState;

    // we had on input click and onClose hooks before to ensure that manual could work

    return (<div
        className={classNames({
        [`viewport-vertical`]: exampleState[`viewport-vertical`],
        [`viewport-horizontal`]: exampleState[`viewport-horizontal`],
        'app-dark-mode': isDarkMode,
    })}>

        <div className="c-preview-colorpicker">
            <ColorPicker
                overridePopupHorizontalDirection={overrideHorizontal ? 'right' : undefined}
                onSaveColor={onSaveColor}
                outputType={outputType}
                label="Favorite color"
                labelSlot={exampleState.hasLabelSlot ? (
                    <Tooltip
                        id="colorpicker-label-tooltip"
                        position="top-center"
                        tooltipTriggerSlot={<InfoIcon size="small" />}
                        tooltipSlot={<div>Page background will only show if section backgrounds have transparency.</div>}
                    />
                    ) : undefined}
                hideLabel={!exampleState.label}
                id="example"
                color={outputColor}
                onOpenPicker={() => {
                    setPickerActive(true);
                }}
                onClosePicker={() => {
                    setPickerActive(false);
                }}
                isDisabled={isDisabled}
                isColorpickerActive={exampleState.isManual ? isPickerActive : undefined}
                hueSliderOrientation={hasVerticalSlider ? 'vertical' : 'horizontal'}
                beforeMapSlot={exampleState.hasBeforeSlot ? <BeforeSlotDemo onClick={updateColorWithRGB} /> : undefined}
                afterMapSlot={exampleState.hasAfterSlot ? <AfterSlotDemo /> : undefined}
                onChange={setOutputColor} />
            </div>
        </div>);
}

const InteractiveSwatchPickerExample = ({controlState: exampleState}) => {

    const [isPickerActive, setPickerActive] = useState(true);
    const [outputColor, setOutputColor] = useState('#cc0000');

    const {hasAfterSlot, hasBeforeSlot, hasVerticalSlider, hasCustomButton, isDarkMode, isDisabled} = exampleState;

    const updateColorWithRGB = (rgbString) => {

        const rgbAsArray = colorStringToRgb(rgbString);

        setOutputColor(rgbToHex(rgbAsArray));
    }

    const {variant, outputType} = exampleState;

      const onSaveColor = (newColor) => {
        console.log('saved color: ', newColor);
    }



    return (<div
        className={classNames({
        [`viewport-vertical`]: exampleState[`viewport-vertical`],
        [`viewport-horizontal`]: exampleState[`viewport-horizontal`],
        'app-dark-mode': isDarkMode,
    })}>

        <div>
            <SwatchPicker
                onSaveColor={onSaveColor}
                buttonSlot={hasCustomButton ? <button
                    style={{
                    backgroundColor: '#2a2e35',
                    padding: '8px',
                    fontSize: '14px',
                    borderRadius: '3px',
                    color: '#fff',
                }}>Aa</button> : undefined}
                label="Favorite color"
                hideLabel={!exampleState.label}
                id="example"
                isDisabled={isDisabled}
                color={outputColor}
                outputType={outputType}
                onOpenPicker={() => {
                    setPickerActive(true);
                }}
                onClosePicker={() => {
                    setPickerActive(false);
                }}
                isColorpickerActive={exampleState.isManual ? isPickerActive : undefined}
                hueSliderOrientation={hasVerticalSlider ? 'vertical' : 'horizontal'}
                beforeMapSlot={exampleState.hasBeforeSlot ? <BeforeSlotDemo onClick={updateColorWithRGB} /> : undefined}
                afterMapSlot={exampleState.hasAfterSlot ? <AfterSlotDemo /> : undefined}
                onChange={setOutputColor} />
            </div>
        </div>);
}


const examples = [
    {
        name: 'Colorpicker',
        category: 'Interactive',
        component: InteractiveColorpickerExample,
        controlSetup,
    },

    {
        name: 'Swatch picker',
        category: 'Interactive',
        component: InteractiveSwatchPickerExample,
        controlSetup,
    },
];

export {examples};
