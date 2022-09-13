import React, {useState, useEffect, useRef, forwardRef} from 'react';
import classNames from 'classnames';
import './Checkbox.scss';

interface CheckboxProps {
    ariaLabel?: string;
    autoFocus?: boolean;
    checked?: boolean;
    disabled?: boolean;
    defaultChecked?: boolean;
    hideLabel?: boolean;
    id: string;
    isIndeterminate?: boolean;
    label: React.ReactNode;
    required?: boolean;
    onChange: (event: React.FormEvent<HTMLInputElement>) => void;
    name: string;
    qaOverride?: string;
}

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(({
    ariaLabel,
    autoFocus,
    disabled = false,
    hideLabel = false,
    id,
    isIndeterminate = false,
    label,
    name,
    required,
    qaOverride,
    checked,
    ...inputProps}) => {
    return (
        <div
            className={classNames({
                [`cmds-choice`]: true,
            })}>
                <div className="cmds-choice__inner">
                    <input
                        {...inputProps}
                        aria-label={ariaLabel || (label as string)}
                        autoFocus={autoFocus}
                        checked={checked}
                        className={classNames({
                            'cmds-choice-input': true,
                            [`cmds-choice-input--checkbox`]: true,
                            'is-disabled': disabled,
                            [`qa-input-${id}`]: true,
                        })}
                        disabled={disabled}
                        id={id}
                        name={name}
                        type="checkbox"
                    />
                    <div
                        className={classNames({
                            'cmds-choice-styled': true,
                            [`cmds-choice-styled--checkbox`]: true,
                            'is-indeterminate': isIndeterminate,
                        })}>
                        <div className="cmds-choice-styled__inner" />
                    </div>
                    <label
                        className={classNames(
                            {
                                'cmds-g-visuallyhidden': hideLabel,
                                [`qa-choice-label-${id}`]: true,
                            },
                            'cmds-choice-label cmds-g-break-word'
                        )}
                        htmlFor={id}>
                        {label}
                    </label>
                </div>
        </div>
    );
});

export {Checkbox};