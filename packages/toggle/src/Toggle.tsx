import React, {forwardRef} from 'react';
import './Toggle.scss';
import {isNil} from '@cm-utils/is-nil';
import {Toggle as SolarToggle} from '@solar/react-toggle';
import classNames from 'classnames';

interface Props {
    /**
     * Specifies the appearance of the component.
     */
    appearance?: 'slider';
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
    onClick?: (event?: React.FormEvent<HTMLInputElement | HTMLLegendElement>) => void;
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
    /**
     * Provides a way to manage visual breaking changes.
     */
    version?: 'legacy' | 'current' | 'next';
}

const inputStates = {
    On: 'On',
    Off: 'Off',
};

const Toggle = forwardRef<HTMLInputElement, Props & React.HTMLProps<HTMLInputElement>>(({
    appearance,
    onClick = () => {},
    onChange = () => {},
    checked,
    disabled,
    id,
    label,
    hideLabel,
    orientation,
    qaOverride,
    value,
    version = 'current',
    ...props
}: Props & React.HTMLProps<HTMLInputElement>, ref) => {

    const conditionalProps = {
        ...(!isNil(checked) ? {checked} : {}),
    };

    return (
        <div
            className={classNames(
                {
                    'cmds-toggle': true,
                    [`cmds-toggle--version-${version}`]: true,
                    'is-disabled': disabled,
                    [`cmds-toggle--${appearance}`]: appearance,
                    [`cmds-toggle--orientation-${orientation}`]: orientation,
                }
            )}>
            <fieldset>
                <SolarToggle
                    {...props}
                    {...conditionalProps}
                    aria-label={checked ? inputStates.On : inputStates.Off}
                    // className={classNames({
                    //     'cmds-g-visuallyhidden': true,
                    //     'cmds-toggle__checkbox': true,
                    //     [`qa-input-${id}`]: id && !qaOverride,
                    // })}
                    disabled={disabled}
                    id={id && !qaOverride ? `qa-${id}` : id}
                    name={id}
                    onChange={onChange}
                    onClick={onClick}
                    ref={ref}
                    value={value}
                    labelSlot={
                        <span
                            onClick={onClick}
                            className={classNames(
                                {
                                    'cmds-g-visuallyhidden': hideLabel,
                                },
                                'qa-toggle-legend cmds-toggle__legend'
                            )}
                        >
                            {label}
                        </span>
                    }
                />
                <div className="cmds-toggle__inner">
                    <legend
                        onClick={onClick}
                        className={classNames(
                            {
                                'cmds-g-visuallyhidden': hideLabel,
                            },
                            'qa-toggle-legend cmds-toggle__legend'
                        )}>
                        {label}
                    </legend>
                    <div className="cmds-toggle__box">
                        <input
                            {...props}
                            {...conditionalProps}
                            aria-label={checked ? inputStates.On : inputStates.Off}
                            className={classNames({
                                'cmds-g-visuallyhidden': true,
                                'cmds-toggle__checkbox': true,
                                [`qa-input-${id}`]: id && !qaOverride,
                            })}
                            disabled={disabled}
                            id={id}
                            name={id}
                            onChange={onChange}
                            onClick={onClick}
                            type="checkbox"
                        />
                        <label
                            className={classNames({
                            'cmds-toggle__label': true,
                            [`qa-toggle-label-${id}`]: id && !qaOverride,
                            [`qa-${qaOverride}`]: qaOverride,

                        })} htmlFor={id}>
                            <span
                                className={classNames(
                                    {
                                        'cmds-toggle__text': true,
                                        'cmds-toggle__on': true,
                                        'cmds-g-visuallyhidden': appearance === 'slider',
                                    }
                                )}
                            >
                                {inputStates.On}
                            </span>
                            <span
                                className={classNames(
                                    {
                                        'cmds-toggle__text': true,
                                        'cmds-toggle__off': true,
                                        'cmds-g-visuallyhidden': appearance === 'slider',
                                    }
                                )}
                            >
                                {inputStates.Off}
                            </span>
                        </label>
                    </div>
                </div>
            </fieldset>
        </div>
    );
});

export {Toggle};