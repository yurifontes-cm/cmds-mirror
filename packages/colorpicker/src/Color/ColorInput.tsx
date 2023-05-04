import React, {useRef} from 'react';
import classNames from 'classnames';
import './ColorInput.scss';

interface ColorInputProps {
    color: string;
    className?: string;
    id: string;
    onChange: (colorString: string) => void;
}

// this will just be an input that has a hex code, not necessarily the output swatch
const ColorInput = ({className, color, id, onChange}: ColorInputProps) => {

    const inputRef = useRef<HTMLInputElement>(null);

    const onFocus = () => {}

    const onInputChange = (event: React.FormEvent<HTMLInputElement>) => {
        const {currentTarget} = event;
        const {value} = currentTarget;

        onChange(value);

    }

    return (
        <div className="cmds-colorpicker__color-input">
            <input
                onFocus={onFocus}
                onSelect={onFocus}
                className="cmds-colorpicker__color-input-text"
                type="text"
                spellCheck={false}
                maxLength={20}
                onChange={onInputChange}
                value={color}
                ref={inputRef}
                id={id}
            />
        </div>
    )
}

export {ColorInput};