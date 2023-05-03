import React, {useRef} from 'react';
import './ColorPanelInput.scss';

interface ColorPanelInput {
    color: string;
    id: string;
    onChange: (colorString: string) => void;
}

// this will just be an input that has a hex code, not necessarily the output swatch
const ColorPanelInput = ({color, id, onChange}: ColorPanelInput) => {

    const inputRef = useRef<HTMLInputElement>(null);

    const onFocus = () => {}

    const onToggleClosed = () => {}

    const onInputChange = (event: React.FormEvent<HTMLInputElement>) => {
        const {currentTarget} = event;
        const {value} = currentTarget;

        onChange(value);

    }

    return (
        <div className="cmds-colorpicker__color-panel-input">
            <input
                onFocus={onFocus}
                onSelect={onFocus}
                className="cmds-colorpicker__color-panel-input-text"
                type="text"
                onKeyDown={(event) => {
                    if (event.key === 'Tab') {
                        onToggleClosed();
                    }
                }}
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

export {ColorPanelInput};