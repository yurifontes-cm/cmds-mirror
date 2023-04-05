import React, {useRef, useEffect, useState} from 'react';
import classNames from 'classnames';
import {MapSquare} from './MapSquare';
import {PureSlider} from './PureSlider';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import {ColorKeys} from './Keys';
import {ColorpickerOutput} from './ColorpickerOutput';
import {namedColorDictionary} from './namedColorDictionary';
import {colorStringToRgb} from '@cm-utils/color-string-to-rgb';
import { parseHex } from '@cm-utils/color-string-to-rgb';
import {parseCSSColorString} from './colorHelpers';

import {parseToHsv, toRgbString, hsvToHex, isDark, getBackgroundHue} from './colorHelpers';
import './Colorpicker.scss';
import {rgbToHex} from '@cm-utils/rgb-to-hex';


type ColorPickerProps = {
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
     * Provide a way to detect clicks on the input for manual triggering.
     */
    onInputClick?: () => void;
    /**
     * Triggers when the popup closes, such as clicking outside or hitting escape.
     */
    onClose?: () => void;
    /**
     * Manually sets the colorpicker open.
     */
    isColorpickerControlledOpen?: boolean;
    /**
     * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
     */
    qaOverride?: string;
};

const ColorPicker = ({
    afterMapSlot,
    beforeMapSlot,
    id,
    label,
    hideLabel = false,
    color = '#000000',
    qaOverride,
    isColorpickerControlledOpen,
    onClose = () => {},
    onChange = () => {},
    onInputClick = () => {},
}: ColorPickerProps) => {

    const inputRef = useRef<HTMLInputElement>(null);
    const [isActive, setIsActive] = useState(false);

    const [lastValidColor, setLastValidColor] = useState([0, 0, 0]);

    const [colorAsHSV, setColorAsHSV] = useState([0, 0, 0]);

    useEffect(() => {

        const namedMatch = namedColorDictionary[color];

        const newColor = parseToHsv(namedMatch || color);

        const newColorValid = newColor.filter((colorValue) => colorValue >= 0);

        const isValidUpdate = newColorValid.length === 4;

        if (isValidUpdate) {
            setLastValidColor(newColor);
        }

        setColorAsHSV(newColor);

    }, [color]);


    const [hue, saturation, colorValue] = colorAsHSV;


    const handleSaturationValueChange = (saturationValue: number, optionalValue?: number) => {

        const newColorAsHSV = [hue, saturationValue, optionalValue!];

        onChange(hsvToHex(newColorAsHSV));

    }

    const onInputChange = (event: React.FormEvent<HTMLInputElement>) => {
        const {currentTarget} = event;
        const {value} = currentTarget;

        onChange(value);
    }

    const handleHueChange = (hueValue: number) => {

        const newColorAsHSV = [hueValue, saturation, colorValue];

        onChange(hsvToHex(newColorAsHSV));
    }

    const onFocus = () => {
        onInputClick();
        setIsActive(true);
    }

    const applyColorConversion = () => {

        const namedMatch = namedColorDictionary[color];

        const RGBArray = colorStringToRgb(color);

        const isRGBArray = Array.isArray(RGBArray);

        const parsedCSSString = parseCSSColorString(color);

        const isValidHexString = colorStringToRgb(`#${color}`).filter((c) => !isNaN(c)).length >= 3;

        if (isValidHexString) {
            onChange(`#${color}`);
            return;
        }

        if (namedMatch) {
            onChange(namedMatch);
            return;
        }

        if (isRGBArray) {
            onChange(rgbToHex(RGBArray));
            return;
        }

        if (parsedCSSString && parsedCSSString.prefix === 'hsv') {
            onChange(hsvToHex(parsedCSSString.args));
            return;
        }

        // if no valid color is applied at this point - set to the last valid color
        onChange(hsvToHex(lastValidColor));
    }

    const onToggleActive = () => {
        setIsActive(!isActive);
    }

    const onToggleClosed = () => {

        applyColorConversion();
        setIsActive(false);
        onClose();
    }

    const activeProperty = isColorpickerControlledOpen !== undefined ? isColorpickerControlledOpen : isActive;

    return (
        <div
            className={classNames({
                'cmds-colorpicker': true,
                [`qa-colorpicker-${id}`]: id && !qaOverride,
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
            <div className="cmds-colorpicker__inner">
                <ColorpickerOutput background={color} onClick={onFocus} />
                <div className="picker picker-right">
                    <div id={`colorpicker-${id}`} style={{maxWidth: '202px'}} className="colorpicker-container is-horizontal">
                        <div className="colorpicker__preview">
                            <button
                                className="cmds-colorpicker__preview-box"
                                style={{backgroundColor: toRgbString(colorAsHSV)}}
                                onClick={onToggleActive}
                            />
                            <input
                                onFocus={onFocus}
                                onSelect={onFocus}
                                className="cmds-colorpicker__preview-text"
                                type="text"
                                onKeyDown={(event) => {
                                    if (event.key === 'Tab') {
                                        onToggleClosed();
                                    }
                                }}
                                spellCheck={false}
                                maxLength={20}
                                onChange={onInputChange}
                                value={color}
                                ref={inputRef}
                                id={id}
                            />
                        </div>
                        {activeProperty && (
                            <ReactClickOutside
                                id={`click-colorpicker-${id}`} callback={() => {
                                    onToggleClosed();
                                }}>
                                <ColorKeys keyMap={{Escape: onToggleClosed}}>
                                    <div className="cmds-colorpicker__popup">
                                        {beforeMapSlot}
                                        <MapSquare
                                            x={saturation}
                                            y={colorValue}
                                            max={100}
                                            className={isDark(colorAsHSV) ? 'is-dark' : 'is-light'}
                                            backgroundColor={getBackgroundHue(colorAsHSV)}
                                            onChange={handleSaturationValueChange}
                                        />

                                        <div className="cmds-colorpicker__hue-slider">
                                            <PureSlider
                                                vertical={false}
                                                value={hue}
                                                max={360}
                                                onChange={handleHueChange}
                                            />
                                        </div>
                                        {afterMapSlot}
                                    </div>
                                </ColorKeys>
                            </ReactClickOutside>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )


}

export {ColorPicker};
