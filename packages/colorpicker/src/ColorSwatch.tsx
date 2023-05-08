import React, {forwardRef} from 'react';
import classNames from 'classnames';
import './ColorSwatch.scss';

interface ColorSwatchProps {
    color: string;
    onClick: (event: React.FormEvent<HTMLButtonElement>) => void;
    isFocusable?: boolean;
    onKeyDown?: (event: React.KeyboardEvent) => void;
    id: string;
}

const ColorSwatch = forwardRef<HTMLButtonElement, ColorSwatchProps>(({id, color, onClick, isFocusable = true, onKeyDown}: ColorSwatchProps, ref) => {

    return (
        <button
            ref={ref}
            id={id}
            onKeyDown={onKeyDown}
            type="button" className={classNames({
            'cmds-colorpicker-swatch': true,
            'cmds-colorpicker-swatch--has-focus-ring': isFocusable,
        })} tabIndex={isFocusable ? undefined : -1} style={{background: color}} onClick={onClick}>
            <span className="cmds-g-visuallyhidden">Colour selected: {color}</span>
            <svg className="cmds-colorpicker__swatch-corner" focusable={false} width="9" height="9" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M6.88 1.12C8.05-.05 9 .35 9 2v4c0 1.657-1.349 3-3 3H2C.343 9-.05 8.05 1.12 6.88l5.76-5.76z"
                    fill="#FFF"
                    fillRule="evenodd"
                />
            </svg>
        </button>
    )
});

export {ColorSwatch};