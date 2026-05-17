import React, {useState, useEffect, useRef} from 'react';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import classNames from 'classnames';
import {ColorPopup} from './ColorPopup';
import {ColorPanel} from './ColorPanel';
import {SwatchInput} from './SwatchInput';
import './Colorpicker.scss';
import {getViewportData, getColorOutput, normalizeColorInput} from './colorHelpers';

export interface ColorPickerProps {
    /**
     * Slot to add custom content after the color map in the popup.
     */
    afterMapSlot?: React.ReactNode;
    /**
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
     * Sets the Colorpicker to disabled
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
     * Override the horizontal direction of the popup
     */
    overridePopupHorizontalDirection?: 'left' | 'right';
    /**
     * The option to manually manage the picker's active state instead of internally.
     */
    isColorPickerActive?: boolean;
    /**
     * Configure the output type of the colorpicker
     */
    outputType?: 'hex' | 'hexalpha';
    /**
     * Allows setting the hue slider orientation. Defaults to horizontal.
     */
    hueSliderOrientation?: 'horizontal' | 'vertical';
    /**
     * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
     */
    qaOverride?: string;
    /**
     * Slot for an icon or lozenge next to the label.
     */
    labelSlot?: React.ReactNode;
}

const ColorPicker = ({
    id,
    overridePopupHorizontalDirection,
    outputType = 'hex',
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
    labelSlot,
    isDisabled,
}: ColorPickerProps) => {
    const inputRef = useRef<HTMLInputElement>(null);
    const popupRef = useRef<HTMLDivElement>(null);

    const [opacity, setOpacity] = useState(100);
    const [isColorpickerActive, setColorpickerActive] = useState(false);
    const [lastValidColor, setLastValidColor] = useState('#000000');
    const [pickerVerticalDirection, setPickerVerticalDirection] = useState('bottom');
    const [pickerHorizontalDirection, setPickerHorizontalDirection] = useState('left');

    const isColorValid = (colorString: string) => {
        return (
            (colorString.startsWith('#') && colorString.length === 4) ||
            colorString.length === 7 ||
            colorString.length === 9
        );
    };

    useEffect(() => {
        const normalizedColor = normalizeColorInput(color);

        if (isColorValid(normalizedColor)) {
            setLastValidColor(normalizedColor);
        }
    }, [color]);

    const handleMouseUp = (newColor: string) => {
        onSaveColor(newColor);
    };

    const handleColorChange = (newColor: string) => {
        if (!isColorpickerActive) {
            setColorpickerActive(true);
        }

        onChange(newColor);
    };

    const activatePicker = () => {
        setColorpickerActive(true);
        onOpenPicker();
    };

    const setPickerInactive = () => {
        setColorpickerActive(false);
        onClosePicker();

        const normalizedColor = normalizeColorInput(color);

        if (!isColorValid(normalizedColor)) {
            onChange(lastValidColor);
            return;
        }

        onChange(normalizedColor);
    };

    const validateAndApplyColor = () => {
        const normalizedColor = normalizeColorInput(color);

        // if we don't get a hex value from above - we know it's not valid
        if (!isColorValid(normalizedColor)) {
            onChange(lastValidColor);
            return;
        }

        onChange(normalizedColor);
    };

    const handleBlur = () => {
        validateAndApplyColor();
        const normalizedColor = normalizeColorInput(color);

        onSaveColor(normalizedColor);
    };

    const activeProperty =
        isColorpickerExternallyActive !== undefined ? isColorpickerExternallyActive : isColorpickerActive;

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

        const triggerElement = inputRef.current;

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

    useEffect(() => {
        const viewportDirections = getViewportDirections();

        if (viewportDirections) {
            const {vertical, horizontal} = viewportDirections;

            setPickerHorizontalDirection(horizontal);
            setPickerVerticalDirection(vertical);
        }
    }, [activeProperty]);

    const horizontalDirection = overridePopupHorizontalDirection
        ? overridePopupHorizontalDirection
        : pickerHorizontalDirection;

    return (
        <div
            className={classNames({
                'cmds-colorpicker': true,
                'is-active': activeProperty,
                [`qa-colorpicker-${id}`]: id && !qaOverride,
                [`cmds-colorpicker--viewport-${pickerVerticalDirection}`]: pickerVerticalDirection,
                [`cmds-colorpicker--viewport-${horizontalDirection}`]: horizontalDirection,
                [`cmds-colorpicker--hue-orientation-${hueSliderOrientation}`]: true,
                [`qa-${qaOverride}`]: qaOverride,
            })}>
            <div className="cmds-g-layout-grouping cmds-g-layout-grouping--tiny">
                <label
                    className={classNames({
                        'cmds-g-visuallyhidden': hideLabel,
                        'cmds-label': true,
                    })}
                    htmlFor={id}>
                    {label}
                </label>
                {labelSlot && <div className="cmds-colorpicker__label-slot">{labelSlot}</div>}
            </div>
            <div className="cmds-colorpicker__inner">
                <SwatchInput
                    isDisabled={isDisabled}
                    onClose={setPickerInactive}
                    ref={inputRef}
                    id={id}
                    color={color}
                    onClick={activatePicker}
                    onChange={handleColorChange}
                    onBlur={handleBlur}
                />

                {activeProperty ? (
                    <ReactClickOutside id={`click-colorpicker-${id}`} callback={setPickerInactive}>
                        <ColorPopup
                            ref={popupRef}
                            onClose={(triggerKey) => {
                                setColorpickerActive(false);
                                onClosePicker();
                                validateAndApplyColor();
                                if (triggerKey === 'Escape' && inputRef && inputRef.current) {
                                    inputRef.current.focus();
                                }
                            }}>
                            {beforeMapSlot}
                            <ColorPanel
                                hueSliderOrientation={hueSliderOrientation}
                                onMouseUp={handleMouseUp}
                                onChange={handleColorChange}
                                color={color}
                                opacity={opacity}
                                outputType={outputType}
                            />
                            {afterMapSlot}
                        </ColorPopup>
                    </ReactClickOutside>
                ) : null}
            </div>
        </div>
    );
};

export {ColorPicker};
