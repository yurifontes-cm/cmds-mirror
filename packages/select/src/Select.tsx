import React, {forwardRef} from 'react';
import classNames from 'classnames';
import {Select as SolarSelect} from '@solar/react-select';
import {FormHint} from '@cmds/form-hint';
import './Select.scss';

interface SelectProps {
    /**
     * Allows you to automatically focus the select box on render. We advise caution when doing this.
     */
    autoFocus?: boolean;
    /**
     * Allows you to add a component or element that appears to the right of the Select.
     */
    connectRight?: React.ReactNode | React.ReactNode[];
    /**
     * Allows you to add descriptive text below the Select.
     */
    description?: string;
    /**
     * Specifies the default selected value of the component.
     */
    defaultValue?: string;
    /**
     * Signals that the component is disabled.
     */
    disabled?: boolean;
    /**
     * Sets the error message, dependant on `isInvalid`.
     */
    errorMessage?: string;
    /**
     * Signals if the placeholder is present or disabled.
     */
    hasPlaceholder?: boolean;
    /**
     * Visually hides the label.
     */
    hideLabel?: boolean;
    /**
     * A unique identifier for the component.
     */
    id: string;
    /**
     * Signals that the input is in an invalid state.
     */
    isInvalid?: boolean;
    /**
     * Provides a label for the component. Hide with `hideLabel`.
     */
    label: string;
    /**
     * Slot for an icon or lozenge next to the label.
     */
    labelSlot?: React.ReactNode;
    /**
     * Identifier a named group.
     */
    name?: string;
    /**
     * A function that is called when a change in the component is detected.
     */
    onChange?: (event: React.FormEvent<HTMLSelectElement>) => void;
    /**
     * A function that is called when a click on the component is detected.
     */
    onClick?: (event: React.MouseEvent<HTMLSelectElement>) => void;
    /**
     * A function that is called when a keydown is detected.
     */
    onKeyDown?: (event: React.KeyboardEvent<HTMLSelectElement>) => void;
    /**
     * A function that is called when a onMouseDown is detected.
     */
    onMouseDown?: (event: React.MouseEvent<HTMLSelectElement>) => void;
    /**
     * Sets the component to require user input for successful form submission.
     */
    required?: boolean;
    /**
     * Allows you to set the placeholder text.
     */
    placeholderText?: string;
    /**
     * Specifies the value of the Select.
     */
    value?: string;
    /**
     * Contents of the Select. Must be `option` elements.
     */
    children: React.ReactNode | React.ReactNode[];
    /**
     * Explicitly creates a qa hook with `qa-` instead of using the auto-generated qa hook.
     */
    qaOverride?: string;
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(
    (
        {
            connectRight,
            hasPlaceholder = true,
            placeholderText = 'Select...',
            errorMessage,
            description,
            isInvalid,
            hideLabel = false,
            label,
            labelSlot,
            id,
            children,
            disabled = false,
            required,
            qaOverride,
            ...rest
        }: SelectProps,
        ref
    ) => {
        if (label === '') {
            console.error('You must provide a label. Use hideLabel={true} to remove it visually');
        }

        return (
            <div
                className={classNames({
                    'cmds-select': true,
                })}>
                <div className="cmds-g-layout-grouping cmds-g-layout-grouping--tiny">
                    <label
                        className={classNames({
                            'cmds-g-visuallyhidden': hideLabel,
                            'cmds-label': true,
                        })}
                        htmlFor={id}>
                        {label}
                    </label>
                    {labelSlot && <div className="cmds-select__label-slot">{labelSlot}</div>}
                </div>
                <div className={classNames({'cmds-select__connect-right': connectRight})}>
                    <div className={classNames({'cmds-select__connect-right-inner': connectRight})}>
                        <span className="cmds-select-inner">
                            <SolarSelect
                                {...rest}
                                ref={ref}
                                aria-invalid={isInvalid && true}
                                className={classNames({
                                    'cmds-select__control': true,
                                    [`qa-select-${id}`]: id && !qaOverride,
                                    [`qa-select-is-invalid`]: isInvalid,
                                    [`qa-select-is-disabled`]: disabled,
                                    [`qa-${qaOverride}`]: qaOverride,
                                    'is-invalid': isInvalid,
                                })}
                                required={required}
                                disabled={disabled}
                                id={id}>
                                {Boolean(hasPlaceholder) && (
                                    <option disabled={true} value="">
                                        {placeholderText}
                                    </option>
                                )}

                                {children}
                            </SolarSelect>
                        </span>
                        {Boolean(description || isInvalid) && (
                            <FormHint
                                block={true}
                                description={description}
                                errorMessage={errorMessage}
                                id={`${id}-helper`}
                                isInvalid={isInvalid}
                            />
                        )}
                    </div>
                    {connectRight}
                </div>
            </div>
        );
    }
);

export {Select};
