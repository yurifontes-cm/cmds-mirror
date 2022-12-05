import React, {forwardRef} from 'react';
import classNames from 'classnames';
import './Checkbox.scss';

interface CheckboxProps {
    /**
     * Supplies an accessible label for the Checkbox. Should be supplied if `label` is not a string.
     */
    ariaLabel?: string;
     /**
     * Allows the Checkbox to become automatically focused. Only one element in a form is permitted to have this set to `true`.
     */
    autoFocus?: boolean;
    /**
     * Signals that the component is checked.
     */
    checked?: boolean;
    /**
     * Signals that the component is disabled.
     */
    disabled?: boolean;
    /**
     * Signals the default checked state of the component.
     */
    defaultChecked?: boolean;
    /**
     * Visually hides the label.
     */
    hideLabel?: boolean;
    /**
     * A unique identifier for the component.
     */
    id: string;
    /**
     * Signals that the component is in an indeterminate state and will apply the appropriate visual styling.
     */
    isIndeterminate?: boolean;
    /**
     * Provides a label for the component. Hide with `hideLabel`.
     */
    label: React.ReactNode;
    /**
     * Sets the component to require user input for successful form submission.
     */
    required?: boolean;
    /**
     * Primary action for the component.
     */
    onChange: (event: React.FormEvent<HTMLInputElement>) => void;
    /**
     * Identifier for a group of Checkboxes. All Checkboxes in the same group must have the same `name` value, and each different
     * group of Checkboxes must have a different `name`.
     */
    name: string;
    /**
     * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
     */
    qaOverride?: string;
    /**
     * Size of the checkbox.
     */
    size?: '16' | '20';
}

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(({
    ariaLabel,
    autoFocus,
    checked,
    disabled = false,
    hideLabel = false,
    id,
    isIndeterminate = false,
    label,
    name,
    qaOverride,
    size = '16',
    required,
    ...inputProps
}: CheckboxProps, ref) => {

    return (
        <div
            className={classNames({
                [`cmds-checkbox`]: true,
                [`cmds-checkbox--size-${size}`]: true,
            })}>
            {(
                <div className="cmds-checkbox__inner">
                    <input
                        {...inputProps}
                        aria-label={ariaLabel}
                        autoFocus={autoFocus}
                        checked={checked}
                        className={classNames({
                            'cmds-checkbox-input': true,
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
                            'cmds-checkbox-styled': true,
                            'is-indeterminate': isIndeterminate,
                        })}>
                        <div className="cmds-checkbox-styled__inner" />
                    </div>
                    <label
                        className={classNames(
                            {
                                'cmds-g-visuallyhidden': hideLabel,
                                [`qa-checkbox-label-${id}`]: true,
                                [`qa-choice-label-${id}`]: true,
                            },
                            'cmds-checkbox-label cmds-g-break-word'
                        )}
                        htmlFor={id}>
                        {label}
                    </label>
                </div>
            )}
        </div>
    );
});

export {Checkbox};
