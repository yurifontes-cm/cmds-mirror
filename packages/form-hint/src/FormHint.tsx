import React from 'react';
import classNames from 'classnames';
import './FormHint.scss';

/**
 * An additional piece of text to help describe form elements, or their error states.
 * This is typically a component used internally by our form components.
 */

interface FormHintPropsProps {
    /** Sets the form hint to be a block or be positioned absolutely */
    block: boolean;
    /** Allows you to extend the class */
    className?: string;
    /** Allows you to set a descriptive text below the input */
    description?: React.ReactNode;
    /**  Sets the error message, dependant on isInvalid */
    errorMessage?: React.ReactNode;
    /** A unique identifier for the component. */
    id: string;
    /** Flags whether or not to show desription or error text */
    isInvalid?: boolean;
}

const FormHint = ({block = true, id, isInvalid, errorMessage, description}: FormHintPropsProps) => {
    return (
        <div
            className={classNames({
                'cmds-form-hint': true,
                'cmds-form-hint--no-block': !block,
                'is-invalid': isInvalid,
                [`qa-form-hint-${id}`]: true,
            })}
            id={`${id}-hint`}>
            {isInvalid ? errorMessage : description}
        </div>
    );
};

export {FormHint};
