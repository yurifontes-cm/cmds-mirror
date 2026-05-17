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
    isDisabled?: boolean;
}

const normalizeHSL = (color: string) => {
    if (!color.trimStart().startsWith('hsl(') || !color.trim().endsWith(')')) {
        return color;
    }

    return convertHSLStringToHex(color);
};

const ColorSwatch = forwardRef<HTMLButtonElement, ColorSwatchProps>(
    ({id, color, onClick, isDisabled, isFocusable = true, onKeyDown}: ColorSwatchProps, ref) => {
        const normalizedColor = normalizeHSL(color);

        return (
            <button
                disabled={isDisabled}
                ref={ref}
                id={id}
                onKeyDown={onKeyDown}
                type="button"
                className={classNames({
                    [`qa-cmds-colorpicker-trigger-${id}`]: true,
                    'cmds-colorpicker-swatch': true,
                    'is-disabled': isDisabled,
                    'cmds-colorpicker-swatch--has-focus-ring': isFocusable,
                })}
                tabIndex={isFocusable ? undefined : -1}
                style={{color: normalizedColor}}
                onClick={onClick}>
                <span className="cmds-g-visuallyhidden">Colour selected: {color}</span>
            </button>
        );
    }
);

export {ColorSwatch};
