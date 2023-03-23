import React, {forwardRef} from 'react';

interface ColorpickerTextInputProps {
    swatchColor: string;
    inputText: string;
    id: string;
    onFocus: (event: React.FocusEvent) => void;
    onClickButton: (event: React.FormEvent<HTMLButtonElement>) => void;
    onInputChange: (event: React.FormEvent<HTMLInputElement>) => void;
    onTabKeyPress: (event: React.FormEvent<HTMLInputElement>) => void;
    onBlur: (event: React.FormEvent<HTMLInputElement>) => void;
}

const ColorpickerTextInput = forwardRef<HTMLInputElement, ColorpickerTextInputProps>(({id, onTabKeyPress, onFocus, onInputChange, onBlur, onClickButton, swatchColor, inputText}, ref) => {
    return (
        <div className="cmds-colorpicker__text-input">
            <button
                className="cmds-colorpicker__preview-box"
                style={{backgroundColor: swatchColor}}
                onClick={onClickButton}
            />
            <input
                autoComplete="none"
                autoCorrect="none"
                onFocus={onFocus}
                onBlur={onBlur}
                className="cmds-colorpicker__preview-text"
                type="text"
                onKeyDown={(event) => {
                    if (event.key === 'Tab') {
                        onTabKeyPress(event);
                    }
                }}
                spellCheck={false}
                maxLength={7}
                onChange={onInputChange}
                value={inputText}
                ref={ref}
                id={id}
            />
        </div>
    )
});

export {ColorpickerTextInput};