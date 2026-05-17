import React, {useState, useEffect, useLayoutEffect, useRef} from 'react';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import classNames from 'classnames';
import {ColorPopup} from './ColorPopup';
import {ColorPanel} from './ColorPanel';
import {ColorSwatch} from './ColorSwatch';
import {ColorInput} from './ColorInput';
import {normalizeColorInput, getViewportData, getColorOutput} from './colorHelpers';
import './Colorpicker.scss';

export interface SwatchPickerProps {
    /**
     * Slot to add custom content after the color map in the popup.
     */
    afterMapSlot?: React.ReactNode;
    /**
     * Slot to add custom content before the color map popup.
     */
    beforeMapSlot?: React.ReactNode;
    /**
     * Slot to add custom button to the Swatch picker.
     */
    buttonSlot?: React.ReactNode;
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
     * Sets the Swatchpicker to disabled.
     */
    isDisabled?: boolean;
    /**
     * Provides a label for the component. Hide with `hideLabel`.
     */
    label?: string;
    /**
     * Triggers any time a color changes, returns a color string.
     */
    onChange: (color: string) => void;
    /**
     * Triggers only when either a mouse up event is fired, or a blur event from the input is triggered. returns a color string.
     */
    onSaveColor?: (color: string) => void;
    /**
     * Hooks into changes to the picker opening for manual control. Only to be used with `isColorpickerControlledOpen`.
     */
    onOpenPicker?: () => void;
    /**
     * Hooks into changes to the picker closing for manual control. Only to be used with `isColorpickerControlledOpen`.
     */
    onClosePicker?: () => void;
    /**
     * The option to manually manage the picker's active state instead of internally.
     */
    isColorPickerActive?: boolean;
    /**
     * Allows setting the hue slider orientation. Defaults to horizontal.
     */
    hueSliderOrientation?: 'horizontal' | 'vertical';
    /**
     * Configure the output type of the colorpicker
     */
    outputType?: 'hex' | 'hexalpha';
    /**
     * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
     */
    qaOverride?: string;
}

const SwatchPicker = ({
    buttonSlot,
    outputType = 'hex',
    id,
    isDisabled,
    label,
    hideLabel = false,
    color,
    onChange,
    onSaveColor = () => {},
    onOpenPicker = () => {},
    onClosePicker = () => {},
    qaOverride,
    hueSliderOrientation = 'horizontal',
    isColorPickerActive: isColorpickerExternallyActive,
    beforeMapSlot,
    afterMapSlot,
}: SwatchPickerProps) => {
    const triggerButtonRef = useRef<HTMLButtonElement>(null);

    const popupRef = useRef<HTMLDivElement>(null);

    const [isColorpickerActive, setColorpickerActive] = useState(false);

    const [opacity, setOpacity] = useState(100);
    const [lastValidColor, setLastValidColor] = useState('#000000');
    const [pickerVerticalDirection, setPickerVerticalDirection] = useState('bottom');
    const [pickerHorizontalDirection, setPickerHorizontalDirection] = useState('left');

    const isColorValid = (colorString: string) => {
        return colorString.startsWith('#') && (colorString.length === 7 || colorString.length === 9);
    };

    useEffect(() => {
        const normalizedColor = normalizeColorInput(color);

        const parsedColor = getColorOutput({hex: normalizedColor, outputType, opacity});

        if (isColorValid(parsedColor)) {
            setLastValidColor(parsedColor);
        }
    }, [color]);

    const handleColorChange = (newColor: string) => {
        if (!isColorpickerActive) {
            setColorpickerActive(true);
        }

        const parsedColor = getColorOutput({hex: newColor, outputType, opacity});

        onChange(parsedColor);
    };

    const handleMouseUp = (newColor: string) => {
        onSaveColor(newColor);
    };

    const handleColorInputChange = (newColor: string) => {
        if (!isColorpickerActive) {
            setColorpickerActive(true);
        }

        onChange(newColor);
    };

    const handleBlur = (newColor: string) => {
        onSaveColor(newColor);
    };

    const activatePicker = () => {
        setColorpickerActive(true);
        onOpenPicker();
    };

    const setPickerInactive = () => {
        setColorpickerActive(false);
        onClosePicker();

        const normalizedColor = normalizeColorInput(color);

        const parsedColor = getColorOutput({hex: normalizedColor, outputType, opacity});

        if (!isColorValid(parsedColor)) {
            onChange(lastValidColor);
            return;
        }

        onSaveColor(parsedColor);

        onChange(parsedColor);
    };

    const validateAndApplyColor = () => {
        const normalizedColor = normalizeColorInput(color);

        const parsedColor = getColorOutput({hex: normalizedColor, outputType, opacity});

        // if we don't get a hex value from above - we know it's not valid
        if (!isColorValid(parsedColor)) {
            onChange(lastValidColor);
            return;
        }

        onChange(parsedColor);
    };

    const handleKeys = (event: React.KeyboardEvent) => {
        if (event.key === 'Tab' && event.shiftKey) {
            setPickerInactive();
        }
    };

    const activeProperty =
        isColorpickerExternallyActive !== undefined ? isColorpickerExternallyActive : isColorpickerActive;

    const buttonSlotProps = buttonSlot && ((buttonSlot as React.ReactElement).props as any);

    const getVerticalDirection = ({hasSpaceTop, hasSpaceBottom}: {hasSpaceTop: boolean; hasSpaceBottom: boolean}) => {
        // in all cases if there isn't space at the top, don't open top (including if theres no space bottom)
        if (!hasSpaceTop) {
            return 'bottom';
        }

        // in the one case where there is space top, and no space bottom open top
        if (!hasSpaceBottom) {
            return 'top';
        }

        return 'bottom';
    };

    const getHorizontalDirection = ({hasSpaceLeft, hasSpaceRight}: {hasSpaceLeft: boolean; hasSpaceRight: boolean}) => {
        if (!hasSpaceRight && !hasSpaceLeft) {
            // open from left, a future adaptation of this could be to open from middle
            return 'left';
        }

        if (!hasSpaceRight) {
            // open from right
            return 'right';
        }

        // open from left
        return 'left';
    };

    const getViewportDirections = () => {
        const popupElement = popupRef.current;

        const triggerElement = triggerButtonRef.current;

        if (!popupElement || !triggerElement) {
            return undefined;
        }

        const viewportData = getViewportData(popupElement, triggerElement);

        const {hasSpaceLeft, hasSpaceRight, hasSpaceBottom, hasSpaceTop} = viewportData;

        const vertical = getVerticalDirection({hasSpaceTop, hasSpaceBottom});

        const horizontal = getHorizontalDirection({hasSpaceLeft, hasSpaceRight});

        return {
            vertical,
            horizontal,
        };
    };

    useLayoutEffect(() => {
        const viewportDirections = getViewportDirections();

        if (viewportDirections) {
            const {vertical, horizontal} = viewportDirections;

            setPickerHorizontalDirection(horizontal);
            setPickerVerticalDirection(vertical);
        }
    }, [activeProperty]);

    return (
        <div
            className={classNames({
                'cmds-colorpicker': true,
                'is-active': activeProperty,
                'cmds-colorpicker--swatchpicker': true,
                [`cmds-colorpicker--viewport-${pickerVerticalDirection}`]: pickerVerticalDirection,
                [`cmds-colorpicker--viewport-${pickerHorizontalDirection}`]: pickerHorizontalDirection,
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
            <div className="cmds-colorpicker__inner">
                {buttonSlot ? (
                    <React.Fragment>
                        {React.cloneElement(buttonSlot as React.ReactElement, {
                            ...(buttonSlotProps || {}),
                            onClick: activatePicker,
                            id: `cmds-colorpicker-swatch-${id}`,
                            type: 'button',
                            disabled: isDisabled,
                            ref: triggerButtonRef,
                            style: {
                                ...(buttonSlotProps.style || {}),
                                '--cmds-button-slot-color': color,
                            },
                            className: classNames({
                                [`qa-cmds-colorpicker-custom-trigger-${id}`]: true,
                                'is-active': isColorpickerActive,
                                'is-disabled': isDisabled,
                                'cmds-colorpicker__custom-trigger': !buttonSlotProps.className,
                                [`${buttonSlotProps.className}`]: buttonSlotProps.className,
                            }),
                        })}
                    </React.Fragment>
                ) : (
                    <ColorSwatch
                        isDisabled={isDisabled}
                        onKeyDown={handleKeys}
                        ref={triggerButtonRef}
                        id={`cmds-colorpicker-swatch-${id}`}
                        color={color}
                        onClick={activatePicker}
                    />
                )}
                {activeProperty ? (
                    <ReactClickOutside id={`click-colorpicker-${id}`} callback={setPickerInactive}>
                        <ColorPopup
                            ref={popupRef}
                            onClose={(triggerKey) => {
                                setColorpickerActive(false);
                                onClosePicker();
                                validateAndApplyColor();
                                if (triggerKey === 'Escape' && triggerButtonRef && triggerButtonRef.current) {
                                    triggerButtonRef.current.focus();
                                }
                            }}>
                            {beforeMapSlot}
                            <div className="cmds-colorpicker__panel-input-group">
                                <ColorPanel
                                    onMouseUp={handleMouseUp}
                                    hueSliderOrientation={hueSliderOrientation}
                                    onChange={handleColorChange}
                                    color={color}
                                    opacity={opacity}
                                    outputType={outputType}
                                />
                                <div className="cmds-colorpicker__panel-input">
                                    <ColorInput
                                        onBlur={handleBlur}
                                        onChange={handleColorInputChange}
                                        color={color}
                                        id={`cmds-colorpicker-input-${id}`}
                                    />
                                </div>
                            </div>
                            {afterMapSlot}
                        </ColorPopup>
                    </ReactClickOutside>
                ) : null}
            </div>
        </div>
    );
};

export {SwatchPicker};
