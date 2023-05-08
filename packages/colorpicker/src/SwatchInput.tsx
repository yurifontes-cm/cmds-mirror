import React, {forwardRef} from 'react';
import {ColorSwatch} from './ColorSwatch';
import './SwatchInput.scss';

interface SwatchInputProps {
    color: string;
    onClick: () => void;
    onChange: (newColor: string) => void;
    onBlur: () => void;
    onFocus?: () => void;
    onSelect?: () => void;
    id: string;
}

const SwatchInput = forwardRef<HTMLInputElement, SwatchInputProps>(({color, onChange, onClick, onFocus, onSelect, onBlur, id}: SwatchInputProps, ref) => {

    const onInputChange = (event: React.FormEvent<HTMLInputElement>) => {
        const {currentTarget} = event;
        const {value} = currentTarget;

        onChange(value);
    }

    const onSwatchClick = () => {

        onClick();

    }

    const onKeys = (event: React.KeyboardEvent) => {

        if (event.key === 'ArrowDown' || event.key === 'Enter') {
            event.preventDefault();
            onClick();
        }
    }

    return (
        <div className="cmds-colorpicker-swatch-input">

            <ColorSwatch id={`cmds-colorpicker-swatch-${id}`} isFocusable={false} onKeyDown={onKeys} color={color} onClick={onSwatchClick} />

            <input
                onClick={onClick}
                onBlur={onBlur}
                className="cmds-colorpicker-swatch-input__text"
                onFocus={onFocus}
                onSelect={onFocus}
                onKeyDown={onKeys}
                type="text"
                spellCheck={false}
                maxLength={30}
                onChange={onInputChange}
                value={color}
                id={id}
                ref={ref}
            />

        </div>
    )
});

export {SwatchInput};