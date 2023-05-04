import React, {useState, useEffect} from 'react';
import classNames from 'classnames';
import {ColorPopup} from './ColorPopup';
import {ColorPanel} from './ColorPanel';
import {SwatchInput} from './SwatchInput';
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

    const [isColorpickerActive, setColorpickerActive] = useState(true);

    const onColorChange = (newColor: string) => {
        onChange(newColor);
    }

    const onActivate = () => {
        setColorpickerActive(true);
    }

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
            <div className="cmds-colorpicker__inner">
                <SwatchInput id={id} color={color} onClick={onActivate} onFocus={onActivate} onChange={onColorChange} />

                {isColorpickerActive ? <ColorPopup>
                    <ColorPanel hueSliderOrientation={hueSliderOrientation} onChange={onColorChange} color={color} />
                    </ColorPopup> : null}
            </div>
        </div>
    )
}

export {Colorpicker};