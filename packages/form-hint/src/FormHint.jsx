import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './FormHint.scss';

class FormHint extends PureComponent {
    static propTypes = {
        /** Allows you to set a descriptive text below the input */
        description: PropTypes.string,
        /**  Sets the error message, dependant on isInvalid */
        errorMessage: PropTypes.string,
        /** Allows you to add modify the placement of the error */
        errorPlacement: PropTypes.string,
        /** Allows you to specify an id (will override the default) */
        id: PropTypes.string,
        /** Flags whether or not to show desription or error text */
        isInvalid: PropTypes.bool,
    };

    render() {
        const {id, errorPlacement, isInvalid, errorMessage, description} = this.props;

        return (
            <div
                className={classNames({
                    'cmds-form-hint': true,
                    'cmds-form-hint--error': isInvalid,
                    [`cmds-input-help-text--error-${errorPlacement}`]: errorPlacement,
                })}
                id={`${id}-hint`}
            >
                {isInvalid ? errorMessage : description}
            </div>
        );
    }
}

export {FormHint};
