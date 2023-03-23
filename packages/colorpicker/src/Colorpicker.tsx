import React, {PureComponent, useRef, useState, useEffect} from 'react';
import classNames from 'classnames';
import {MapSquare} from './MapSquare';
import {PureSlider} from './PureSlider';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import {ColorKeys} from './Keys';
import {ColorpickerOutput} from './ColorpickerOutput';
import {ColorpickerTextInput} from './ColorpickerTextInput';
import {namedColorDictionary} from './namedColorDictionary';
import {parseToHsv, toRgbString, hsvToHex, isDark, getBackgroundHue} from './colorHelpers';
import './Colorpicker.scss';

type ColorPickerProps = {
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
     * Allows for insertion of an element in the popup after the color map
     */
    popupAfterSlot?: React.ReactNode;
    /**
     * Allows for insertion of an element in the popup before the color map
     */
    popupBeforeSlot?: React.ReactNode;
    /**
     * Manually sets the colorpicker open.
     */
    isColorpickerControlledOpen?: boolean;
    /**
     * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
     */
    qaOverride?: string;
};

// anywhere it tries to set a value where it needs a hash, insert a hash


const createHexStringFromColorInput = (colorString: string) => {
    const processedColor = namedColorDictionary[colorString] || colorString;

    return processedColor.startsWith('#') ? processedColor : `#${processedColor}`;
}

const ColorPicker = ({
    defaultColor = 'rgba(0,0,0,1)',
    hideLabel = false,
    onClose = () => {},
    onChange,
    onInputClick = () => {},
    id,
    label,
    qaOverride,
    isColorpickerControlledOpen,
    popupBeforeSlot,
    popupAfterSlot,
}: ColorPickerProps) => {

    // input should be a hex code
    // output should be a hex code

    const inputRef = useRef<HTMLInputElement>();
    const [HSVColor, setHSVColor] = useState([0, 0, 0]);
    const [isPopupActive, setIsPopupActive] = useState(false);
    const [inputValue, setInputValue] = useState('');

    const [validHexColor, setValidHexColor] = useState('#000');

    const [tempInputValue, setTempInputValue] = useState('');


    useEffect(() => {
        // on first render we want to check what they passed in

        // if they passed in an invalid color we set to the default

        // if they passed in something that can be converted to a color we set the valid color

        // we also need to store the HSV color
    }, []);


    const handleHSVUpdate = (tempColor: number[]) => {

        setHSVColor(tempColor);

        // when we get the hsv, lets save input value
        onChange(hsvToHex(tempColor));
    };

    // const updateInputValue = () => {
    //     setInputValue(hsvToHex(HSVColor));
    // };

    const handleHueChange = (hue: number) => {
        const [, s, v, a] = HSVColor;

        // updateInputValue();
        handleHSVUpdate([hue, s, v, a]);
    };

    const onToggleClosed = () => {
    //     onClose();
    //     setIsActive(false);
    }

    const onFocus = () => {

        // onInputClick();

        if (inputRef.current) {
            (inputRef.current as any).focus();
        }

        // const hsvColor = parseToHsv(defaultColor);
        // const hex = hsvToHex(hsvColor);

        // setIsActive(true);
        // setColor(hsvColor);
        // setInputValue(hex);

    };


    const handleSaturationValueChange = (saturation: number, value?: number) => {
        const [h, , , a] = HSVColor;

        // updateInputValue();

        // handleHSVUpdate([h, saturation, value as any, a]);
    };


    const updateIfValid = (value: string) => {
        // const newColor = value ? parseToHsv(value) : [];

        // const newColorValid = newColor.filter((colorValue) => colorValue >= 0);

        // const isValidUpdate = newColorValid.length === 4;

        // if (isValidUpdate) {
        //     handleHSVUpdate(newColor);
        // }
    }

    const handleTabKeyPress = (event: React.FormEvent<HTMLInputElement>) => {
        // console.log(event.currentTarget);
        // const {value} = event.currentTarget;

        // const hashValue = value.startsWith('#') ? value : `#${value}`;

        // setInputValue(value);
        // updateIfValid(value);

        // onToggleClosed();
    }


    const onInputChange = (event: React.FormEvent<HTMLInputElement>): void => {
        const {currentTarget} = event;
        const {value} = currentTarget;

        setInputValue(value);

        // // if the first character is not a hash, add a hash
        // const hashValue = value.startsWith('#') ? value : `#${value}`;

        // // the input won't work because if the colour is invalid, it doesn't update
        // updateIfValid(value);
    };

    const handleBlur = (event: React.FormEvent<HTMLInputElement>) => {

    }

    const [hue, saturation, value] = HSVColor;

    // const hsvColor = parseToHsv(defaultColor);
    // const inputText = hsvToHex(hsvColor);



    // On load we display a converted version of what they input. We expect a hex string

    // the component needs to take some control because it needs to potentially validate

    const activeProperty = isColorpickerControlledOpen !== undefined ? isColorpickerControlledOpen : isPopupActive;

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

                        <div id={`colorpicker-${id}`}>
                            <ColorpickerTextInput
                                ref={inputRef}
                                inputText={inputValue}
                                id={id}
                                onFocus={onFocus}
                                onInputChange={onInputChange}
                                onBlur={handleBlur}
                                onTabKeyPress={handleTabKeyPress}
                                swatchColor={toRgbString(HSVColor)}
                                onClickButton={() => {
                                    // setIsActive(!isActive)
                                }}
                             />
                            {activeProperty && (
                                <ReactClickOutside
                                    id={`click-colorpicker-${id}`} callback={() => {
                                    onToggleClosed();
                                }}>
                                    <ColorKeys keyMap={{Escape: onToggleClosed}}>
                                        <div className="cmds-colorpicker__popup">
                                            {popupBeforeSlot}
                                            <MapSquare
                                                x={saturation}
                                                y={value}
                                                max={100}
                                                className={isDark(HSVColor) ? 'is-dark' : 'is-light'}
                                                backgroundColor={getBackgroundHue(HSVColor)}
                                                onChange={handleSaturationValueChange}
                                            />
                                            <div className="cmds-colorpicker__hue-slider">
                                                <PureSlider
                                                    value={hue}
                                                    max={360}
                                                    onChange={handleHueChange}
                                                />
                                            </div>
                                            {popupAfterSlot}
                                        </div>
                                    </ColorKeys>
                                </ReactClickOutside>
                            )}
                        </div>
                    </div>
                </div>
        );
    }

export {ColorPicker};
