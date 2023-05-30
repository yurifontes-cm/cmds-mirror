import React, {forwardRef} from 'react';
import classNames from 'classnames';
import {convertHSLStringToHex} from './colorHelpers';
import './ColorSwatch.scss';

interface ColorSwatchProps {
    color: string;
    onClick: (event: React.FormEvent<HTMLButtonElement>) => void;
    isFocusable?: boolean;
    onKeyDown?: (event: React.KeyboardEvent) => void;
    id: string;
}

const normalizeHSL = (color: string) => {
    if (!color.trimStart().startsWith('hsl(') || !color.trim().endsWith(')')) {
        return color;
    }

    return convertHSLStringToHex(color);
}

const ColorSwatch = forwardRef<HTMLButtonElement, ColorSwatchProps>(({id, color, onClick, isFocusable = true, onKeyDown}: ColorSwatchProps, ref) => {

    const normalizedColor = normalizeHSL(color);

    return (
        <button
            ref={ref}
            id={id}
            onKeyDown={onKeyDown}
            type="button" className={classNames({
            [`qa-cmds-colorpicker-trigger-${id}`]: true,
            'cmds-colorpicker-swatch': true,
            'cmds-colorpicker-swatch--has-focus-ring': isFocusable,
        })} tabIndex={isFocusable ? undefined : -1} style={{background: normalizedColor}} onClick={onClick}>
            <span className="cmds-g-visuallyhidden">Colour selected: {color}</span>
        </button>
    )
});

export {ColorSwatch};