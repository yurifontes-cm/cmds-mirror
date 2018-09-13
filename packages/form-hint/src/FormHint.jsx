import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './FormHint.scss';

/**
 * An additional piece of text to help describe form elements, or their error states.
 * This is typically a component used internally by our form components.
 */

class FormHint extends PureComponent {
    static propTypes = {
        /** Sets the form hint to be a block or be positioned absolutely */
        block: PropTypes.bool,
        /** Allows you to extend the class */
        className: PropTypes.string,
        /** Allows you to set a descriptive text below the input */
        description: PropTypes.string,
        /**  Sets the error message, dependant on isInvalid */
        errorMessage: PropTypes.string,
        /** Allows you to specify an id (will override the default) */
        id: PropTypes.string,
        /** Flags whether or not to show desription or error text */
        isInvalid: PropTypes.bool,
    };

    static defaultProps = {
        block: true,
    }

    render() {
        const {block, id, isInvalid, errorMessage, description} = this.props;

        return (
            <div
                className={classNames(
                    {
                        'cmds-form-hint': true,
                        'cmds-form-hint--no-block': !block,
                        'is-invalid': isInvalid,
                        [`qa-form-hint-${id}`]: true,
                    }
                )}
                id={`${id}-hint`}
            >
                {isInvalid ? errorMessage : description}
            </div>
        );
    }
}

export {FormHint};
