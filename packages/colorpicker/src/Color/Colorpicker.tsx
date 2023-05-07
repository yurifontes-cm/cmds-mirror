import React, {useState, useEffect, useRef} from 'react';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import classNames from 'classnames';
import {ColorPopup} from './ColorPopup';
import {ColorPanel} from './ColorPanel';
import {SwatchInput} from './SwatchInput';
import {convertRgbStringToHex} from './colorHelpers';
import {namedColorDictionary} from '../namedColorDictionary';
import { normalizeColorInput } from './colorHelpers';
import './Colorpicker.scss';

interface ColorpickerProps {
    /*
     * Slot to add custom content after the color map in the popup.
     */
    afterMapSlot?: React.ReactNode;
    /*
     * Slot to add custom content before the color map popup.
     */
    beforeMapSlot?: React.ReactNode;
    /**
     * Sets a default color for the Colorpicker.
     */
    color: string;
    /**
     * Visually hides the label.
     */
    hideLabel?: boolean;
    /**
     * A unique identifier for the component.
     */
    id: string;
    /**
     * Provides a label for the component. Hide with `hideLabel`.
     */
    label?: string;
    /**
     * Triggers any time a color changes, returns a color string.
     */
    onChange: (color: string) => void;
    /**
     * Manually sets the colorpicker open.
     */
    isColorpickerControlledOpen?: boolean;
    /**
     * Allows setting the hue slider orientation. Defaults to horizontal.
     */
    hueSliderOrientation?: 'horizontal' | 'vertical';
    /**
     * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
     */
    qaOverride?: string;
}

const Colorpicker = ({id, label, hideLabel = false, color, onChange, qaOverride, hueSliderOrientation = 'horizontal', isColorpickerControlledOpen, beforeMapSlot, afterMapSlot}: ColorpickerProps) => {

    const [isColorpickerActive, setColorpickerActive] = useState(false);

    const [lastValidColor, setLastValidColor] = useState('#000000');

    const isColorValid = (colorString: string) => {
        return colorString.startsWith('#') && colorString.length === 7;
    }

    useEffect(() => {

        const parsedColor = namedColorDictionary[color] || color;

        if (isColorValid(parsedColor)) {
            setLastValidColor(parsedColor);
        }

    }, [color]);

    const inputRef = useRef<HTMLInputElement>(null);

    const onColorChange = (newColor: string) => {
        if (!isColorpickerActive) {
            setColorpickerActive(true);
        }
        onChange(newColor);
    }

    const activatePicker = () => {
        setColorpickerActive(true);
    }

    const setPickerInactive = () => {
        setColorpickerActive(false);

        const normalizedColor = normalizeColorInput(color);

        if (!isColorValid(normalizedColor)) {
            onChange(lastValidColor);
            return;
        }

        onChange(normalizedColor);
    }

    const validateAndApplyColor = () => {

        const normalizedColor = normalizeColorInput(color);

        // if we don't get a hex value from above - we know it's not valid
        if (!isColorValid(normalizedColor)) {
            onChange(lastValidColor);
            return;
        }

        onChange(normalizedColor);

    }

    const activeProperty = isColorpickerControlledOpen !== undefined ? isColorpickerControlledOpen : isColorpickerActive;

    return (
        <div
            className={classNames({
            'cmds-colorpicker': true,
            [`qa-colorpicker-${id}`]: id && !qaOverride,
            [`cmds-colorpicker--hue-orientation-${hueSliderOrientation}`]: true,
            [`qa-${qaOverride}`]: qaOverride,
        })}>
            <label
                className={classNames({
                    'cmds-g-visuallyhidden': hideLabel,
                    'cmds-label': true,
                })}
                htmlFor={id}>
                {label}
            </label>
            <div
                className="cmds-colorpicker__inner">
                <SwatchInput
                    ref={inputRef} id={id} color={color} onClick={activatePicker} onChange={onColorChange} onBlur={() => {
                    validateAndApplyColor();
                }} />

                {activeProperty
                ? <ReactClickOutside
                        id={`click-colorpicker-${id}`} callback={() => {
                            setPickerInactive();
                }}>
                    <ColorPopup
                        onClose={(triggerKey) => {
                        setColorpickerActive(false);
                        validateAndApplyColor();
                        if (triggerKey === 'Escape' && inputRef && inputRef.current) {
                            inputRef.current.focus();
                        }
                    }}>
                        {beforeMapSlot}
                        <ColorPanel hueSliderOrientation={hueSliderOrientation} onChange={onColorChange} color={color} />
                        {afterMapSlot}
                    </ColorPopup>
                    </ReactClickOutside> : null}
            </div>
        </div>
    )
}

export {Colorpicker};