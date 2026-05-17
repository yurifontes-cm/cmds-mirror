import React, {forwardRef} from 'react';
import classNames from 'classnames';
import {Radio as SolarRadio} from '@solar/react-radio';
import './Radio.scss';

interface RadioProps {
    /**
     * Allows the Radio to become automatically focused. Only one element in a form is permitted to have this set to `true`.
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
     * Identifier for a group of Radios. All Radios in the same group must have the same `name` value, and each different
     * group of Radios must have a different `name`.
     */
    name: string;
    /**
     * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
     */
    qaOverride?: string;
    /**
     * Controls size of radio
     */
    size?: '16' | '20';
}

const Radio = forwardRef<HTMLInputElement, RadioProps>(
    (
        {
            autoFocus,
            checked,
            disabled = false,
            hideLabel = false,
            id,
            label,
            name,
            required,
            qaOverride,
            size = '16',
            ...inputProps
        }: RadioProps,
        ref
    ) => {
        return (
            <SolarRadio
                className={classNames({
                    'cmds-radio': true,
                    [`cmds-radio--size-${size}`]: true,
                    [`qa-radio-${id}`]: !qaOverride,
                    [`qa-radio-is-checked`]: checked,
                    [`qa-radio-is-disabled`]: disabled,
                    [`qa-${qaOverride}`]: qaOverride,
                    [`cmds-radio--is-disabled`]: disabled,
                })}
                disabled={disabled}
                autoFocus={autoFocus}
                checked={checked}
                id={id}
                name={name}
                ref={ref}
                label={label}
                hideLabel={hideLabel}
                {...inputProps}
            />
        );
    }
);

export {Radio};
