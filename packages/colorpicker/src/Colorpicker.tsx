import React, {useRef, useEffect, useState} from 'react';
import classNames from 'classnames';
import {MapSquare} from './MapSquare';
import {PureSlider} from './PureSlider';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import {ColorKeys} from './Keys';
import {ColorpickerOutput} from './ColorpickerOutput';

import {parseToHsv, toRgbString, hsvToHex, isDark, getBackgroundHue} from './colorHelpers';
import './Colorpicker.scss';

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
    defaultColor: string;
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
    defaultColor = 'rgba(0,0,0,1)',
    qaOverride,
    isColorpickerControlledOpen,
    onClose = () => {},
    onChange = () => {},
    onInputClick = () => {},
}: ColorPickerProps) => {

    const inputRef = useRef<HTMLInputElement>(null);

    const [isActive, setIsActive] = useState(false);
    const [inputValue, setInputValue] = useState('');
    const [color, setColor] = useState([0, 0, 0]);
    const [initLoading, setInitLoading] = useState(true);

    useEffect(() => {

        const hsvColor = parseToHsv(defaultColor);
        const hex = hsvToHex(hsvColor);

        setColor(hsvColor);
        setInputValue(hex);

    }, []);


    const update = (hsvColor: number[]) => {
        setColor(hsvColor);

        // when we get the hsv, lets save input value
        onChange(hsvToHex(color));
    };

    const updateInputValue = (hsvColor: number[]) => {
        setInputValue(hsvToHex(hsvColor))
    };

    const handleHueChange = (hue: number) => {
        const [, s, v, a] = color;

        updateInputValue(color);
        update([hue, s, v, a]);
    };

    const handleSaturationValueChange = (saturation: number, value?: number) => {
        const [h, , , a] = color;

        updateInputValue([h, saturation, value as any, a]);
        update([h, saturation, value as any, a]);
    };


    const onFocus = () => {

        onInputClick();
        if (initLoading) {
            setInitLoading(false);
        }

        (inputRef as any).current.focus();

        const hsvColor = parseToHsv(defaultColor);
        const hex = hsvToHex(hsvColor);

        setIsActive(true);
        setColor(hsvColor);
        setInputValue(hex);
    };

    const onInputChange = (event: React.FormEvent<HTMLInputElement>): void => {
        const {currentTarget} = event;
        const {value} = currentTarget;

        // if the first character is not a hash, add a hash
        const hashValue = value.startsWith('#') ? value : `#${value}`;

        // the input won't work because if the colour is invalid, it doesn't update
        const newColor = value ? parseToHsv(hashValue) : [];

        const newColorValid = newColor.filter((colorValue) => colorValue >= 0);

        const isValidUpdate = newColorValid.length === 4;

        setInputValue(hashValue);

        if (isValidUpdate) {
            update(newColor);
        }

    };

    const onToggleActive = () => {
        setIsActive(!isActive);
    }

    const onToggleClosed = () => {
        setIsActive(false);
        onClose();
    }

    const [hue, saturation, value] = color;

    const displayColor = initLoading ? defaultColor : inputValue;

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
                <ColorpickerOutput background={defaultColor} onClick={onFocus} />
                <div className="picker picker-right">
                    <div id={`colorpicker-${id}`} style={{maxWidth: '202px'}} className="colorpicker-container is-horizontal">
                        <div className="colorpicker__preview">
                            <button
                                className="cmds-colorpicker__preview-box"
                                style={{backgroundColor: toRgbString(color)}}
                                onClick={onToggleActive}
                            />
                            <input
                                onFocus={onFocus}
                                className="cmds-colorpicker__preview-text"
                                type="text"
                                onKeyDown={(event) => {
                                    if (event.key === 'Tab') {
                                        onToggleClosed();
                                    }
                                }}
                                spellCheck={false}
                                maxLength={7}
                                onChange={onInputChange}
                                value={displayColor}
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
                                            y={value}
                                            max={100}
                                            className={isDark(color) ? 'is-dark' : 'is-light'}
                                            backgroundColor={getBackgroundHue(color)}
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
