import React, {forwardRef} from 'react';
import classNames from 'classnames';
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
}

const Radio = forwardRef<HTMLInputElement, RadioProps>(({
    autoFocus,
    disabled = false,
    hideLabel = false,
    id,
    label,
    name,
    required,
    qaOverride,
    checked,
    ...inputProps
}: RadioProps, ref) => {
    return (
        <div
            className={classNames({
                [`cmds-choice`]: true,
                [`cmds-choice--none`]: true,
            })}>
                <div className="cmds-choice__inner">
                    <input
                        {...inputProps}
                        autoFocus={autoFocus}
                        checked={checked}
                        className={classNames({
                            'cmds-choice-input': true,
                            [`cmds-choice-input--radio`]: true,
                            'is-disabled': disabled,
                            [`qa-input-${id}`]: true,
                        })}
                        disabled={disabled}
                        id={id}
                        name={name}
                        ref={ref}
                        type="radio"
                    />
                    <div
                        className={classNames({
                            'cmds-choice-styled': true,
                            [`cmds-choice-styled--radio`]: true,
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

export {Radio};
