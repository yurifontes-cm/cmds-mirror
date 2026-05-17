import React, {useRef} from 'react';
import './ColorInput.scss';

interface ColorInputProps {
    color: string;
    className?: string;
    id: string;
    onChange: (colorString: string) => void;
    onBlur: (colorString: string) => void;
}

const ColorInput = ({color, id, onChange, onBlur}: ColorInputProps) => {
    const inputRef = useRef<HTMLInputElement>(null);

    const handleInputChange = (event: React.FormEvent<HTMLInputElement>) => {
        const {currentTarget} = event;
        const {value} = currentTarget;

        onChange(value);
    };

    const handleBlur = (event: React.FormEvent<HTMLInputElement>) => {
        const {currentTarget} = event;
        const {value} = currentTarget;

        onChange(value);
    };

    return (
        <div className="cmds-colorpicker-color-input">
            <input
                className="cmds-colorpicker-color-input__text"
                type="text"
                spellCheck={false}
                maxLength={30}
                onChange={handleInputChange}
                onBlur={handleBlur}
                value={color}
                ref={inputRef}
                id={id}
            />
        </div>
    );
};

export {ColorInput};
