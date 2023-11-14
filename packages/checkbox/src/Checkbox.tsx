import React, {forwardRef} from 'react';
import classNames from 'classnames';
import {Checkbox as SolarCheckbox} from '@solar/react-checkbox';
import './Checkbox.pcss';

interface CheckboxProps {
    /**
     *  For use when a ReactNode is used for label so screen readers can better represent the checkbox.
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

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
    (
        {
            ariaLabel,
            autoFocus,
            checked,
            disabled = false,
            hideLabel = false,
            id,
            isIndeterminate = false,
            label,
            size = '16',
            required,
            onChange,
            ...inputProps
        }: CheckboxProps,
        ref
    ) => {
        return (
            <SolarCheckbox
                {...inputProps}
                aria-label={ariaLabel}
                autoFocus={autoFocus}
                ref={ref}
                label={label}
                id={id}
                hideLabel={hideLabel}
                onChange={onChange}
                checked={checked}
                required={required}
                disabled={disabled}
                className={classNames({
                    [`cmds-checkbox`]: true,
                    [`cmds-checkbox--is-disabled`]: disabled,
                    [`cmds-checkbox--size-${size}`]: true,
                    [`cmds-checkbox--is-indeterminate`]: isIndeterminate,
                    [`qa-checkbox-is-checked`]: checked,
                    [`qa-checkbox-is-disabled`]: disabled,
                })}
            />
        );
    }
);

export {Checkbox};
