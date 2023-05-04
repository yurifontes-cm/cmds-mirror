import React, {useState, useEffect} from 'react';
import classNames from 'classnames';
import {ColorPopup} from './ColorPopup';
import {ColorPanel} from './ColorPanel';
import {SwatchInput} from './SwatchInput';
import './Colorpicker.scss';

interface ColorpickerProps {
    color: string;
    onChange: (newColor: string) => void;
    label: string;
    hideLabel?: boolean;
    id: string;
    qaOverride?: string;
}

const Colorpicker = ({id, label, hideLabel = false, color, onChange, qaOverride}: ColorpickerProps) => {

    const [isColorpickerActive, setColorpickerActive] = useState(false);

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
                    <ColorPanel onChange={onColorChange} color={color} />
                    </ColorPopup> : null}
            </div>
        </div>
    )
}

export {Colorpicker};