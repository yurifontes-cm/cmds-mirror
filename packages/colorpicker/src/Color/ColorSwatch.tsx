import React from 'react';
import classNames from 'classnames';
import './ColorSwatch.scss';

interface ColorSwatchProps {
    color: string;
    onClick: (event: React.FormEvent<HTMLButtonElement>) => void;
    hasFocusRing?: boolean;
}

const ColorSwatch = ({color, onClick, hasFocusRing = true}: ColorSwatchProps) => {

    return (
        <button
            type="button" className={classNames({
            'cmds-colorpicker-swatch': true,
            'cmds-colorpicker-swatch--has-focus-ring': hasFocusRing,
        })} style={{background: color}} onClick={onClick}>
            <span className="cmds-g-visuallyhidden">Colour selected: {color}</span>
        </button>
    )
}

export {ColorSwatch};