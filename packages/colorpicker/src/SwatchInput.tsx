import React, {forwardRef} from 'react';
import classNames from 'classnames';
import {ColorSwatch} from './ColorSwatch';
import './SwatchInput.scss';

interface SwatchInputProps {
    color: string;
    onClick: () => void;
    onChange: (newColor: string) => void;
    onBlur: () => void;
    onFocus?: () => void;
    onSelect?: () => void;
    onClose?: () => void;
    id: string;
    isDisabled?: boolean;
}

const SwatchInput = forwardRef<HTMLInputElement, SwatchInputProps>(
    ({color, onChange, onClick, onFocus, onBlur, id, isDisabled, onClose = () => {}}: SwatchInputProps, ref) => {
        const handleInputChange = (event: React.FormEvent<HTMLInputElement>) => {
            const {currentTarget} = event;
            const {value} = currentTarget;

            onChange(value);
        };

        const handleKeys = (event: React.KeyboardEvent) => {
            if (event.key === 'ArrowDown' || event.key === 'Enter') {
                event.preventDefault();
                onClick();
            }

            if (event.key === 'Tab' && event.shiftKey) {
                onClose();
            }
        };

        return (
            <div
                className={classNames({
                    'cmds-colorpicker-swatch-input': true,
                    'is-disabled': isDisabled,
                })}>
                <ColorSwatch
                    isDisabled={isDisabled}
                    id={`cmds-colorpicker-swatch-${id}`}
                    isFocusable={false}
                    onKeyDown={handleKeys}
                    color={color}
                    onClick={onClick}
                />

                <input
                    autoComplete="off"
                    onClick={onClick}
                    onBlur={onBlur}
                    className="cmds-colorpicker-swatch-input__text"
                    disabled={isDisabled}
                    onFocus={onFocus}
                    onSelect={onFocus}
                    onKeyDown={handleKeys}
                    type="text"
                    spellCheck={false}
                    maxLength={30}
                    onChange={handleInputChange}
                    value={color}
                    id={id}
                    ref={ref}
                />
            </div>
        );
    }
);

export {SwatchInput};
