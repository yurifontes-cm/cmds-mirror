import React, {forwardRef} from 'react';
import './Toggle.scss';
import {isNil} from '@cm-utils/is-nil';
import {Toggle as SolarToggle} from '@solar/react-toggle';
import classNames from 'classnames';

interface Props {
    /**
     * Signals that the Toggle is on or off.
     */
    checked?: boolean;
    /**
     * Signals that the component is disabled.
     */
    disabled?: boolean;
    /**
     * A unique identifier for the component.
     */
    id: string;
    /**
     * A name for the Toggle pertaining to its role in a HTML form. All form elements must have a name.
     */
    name: string;
    /**
     * A function that is called when the component is clicked.
     */
    onClick?: (event?: React.FormEvent<HTMLInputElement>) => void;
    /**
     * A function that is called when a change in the component is detected.
     */
    onChange?: (event?: React.FormEvent<HTMLInputElement>) => void;
    /**
     * Provides a label for the component. Hide with `hideLabel`.
     */
    label: string;
    /**
     * Visually hides the label.
     */
    hideLabel?: boolean;
    /**
     * Sets the orientation of the toggle and its label.
     */
    orientation?: 'default' | 'reversed';
    /**
     * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
     */
    qaOverride?: string;
    /**
     * Specifies the value of the Toggle.
     */
    value?: string;
}

const Toggle = forwardRef<HTMLInputElement, Props>(
    (
        {
            onClick = () => {},
            onChange = () => {},
            checked,
            disabled,
            id,
            label,
            hideLabel,
            name,
            orientation,
            qaOverride,
            value,
            ...props
        }: Props,
        ref
    ) => {
        const conditionalProps = {
            ...(!isNil(checked) ? {checked} : {}),
        };

        return (
            <div
                className={classNames({
                    'cmds-toggle': true,
                    'is-disabled': disabled,
                    [`cmds-toggle--orientation-${orientation}`]: orientation,
                    [`qa-toggle-${id}`]: id && !qaOverride,
                    [`qa-toggle-is-disabled`]: disabled,
                    [`qa-toggle-is-checked`]: checked,
                    [`qa-${qaOverride}`]: qaOverride,
                })}>
                <SolarToggle
                    {...props}
                    {...conditionalProps}
                    disabled={disabled}
                    id={id}
                    name={name}
                    onChange={onChange}
                    onClick={onClick}
                    ref={ref}
                    value={value}
                    labelSlot={
                        <span
                            className={classNames(
                                {
                                    'cmds-g-visuallyhidden': hideLabel,
                                },
                                [`qa-toggle-label-${id}`],
                                'cmds-toggle__label'
                            )}>
                            {label}
                        </span>
                    }
                />
            </div>
        );
    }
);

export {Toggle};
