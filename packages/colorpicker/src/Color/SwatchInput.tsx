import React from 'react';
import {ColorSwatch} from './ColorSwatch';
import './SwatchInput.scss';

interface SwatchInputProps {
    color: string;
    onClick: () => void;
    onChange: (newColor: string) => void;
    onFocus: () => void;
    onSelect: () => void;
    id: string;
}

const SwatchInput = ({color, onChange, onClick, onFocus, onSelect, id}: SwatchInputProps) => {

    const onInputChange = (event: React.FormEvent<HTMLInputElement>) => {
        const {currentTarget} = event;
        const {value} = currentTarget;

        onChange(value);
    }

    return (
        <div className="cmds-colorpicker__swatch-input">

            <ColorSwatch hasFocusRing={false} color={color} onClick={onClick} />

            <input
                className="cmds-colorpicker__swatch-input-text"
                onFocus={onFocus}
                onSelect={onFocus}
                type="text"
                spellCheck={false}
                maxLength={30}
                onChange={onInputChange}
                value={color}
                id={id}
            />

        </div>
    )
}

export {SwatchInput};