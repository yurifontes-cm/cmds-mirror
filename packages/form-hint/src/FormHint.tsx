import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import {DarkModeContext} from '@cmds/dark-mode-provider';
import './FormHint.scss';

/**
 * An additional piece of text to help describe form elements, or their error states.
 * This is typically a component used internally by our form components.
 */

interface Props {
    block: boolean;
    className?: string;
    description?: React.ReactNode;
    errorMessage?: React.ReactNode;
    id: string;
    isInvalid?: boolean;
}

class FormHint extends PureComponent<Props> {
    static propTypes = {
        /** Sets the form hint to be a block or be positioned absolutely */
        block: PropTypes.bool,
        /** Allows you to extend the class */
        className: PropTypes.string,
        /** Allows you to set a descriptive text below the input */
        description: PropTypes.node,
        /**  Sets the error message, dependant on isInvalid */
        errorMessage: PropTypes.string,
        /** A unique identifier for the component. */
        id: PropTypes.string.isRequired,
        /** Flags whether or not to show desription or error text */
        isInvalid: PropTypes.bool,
    };

    static defaultProps = {
        block: true,
    };

    static contextType = DarkModeContext;
    context!: React.ContextType<typeof DarkModeContext>;

    render() {
        const {block, id, isInvalid, errorMessage, description} = this.props;
        const {theme} = this.context;

        return (
            <div
                className={classNames({
                    'cmds-form-hint': true,
                    [`cmds-form-hint--theme-${theme}`]: theme,
                    'cmds-form-hint--no-block': !block,
                    'is-invalid': isInvalid,
                    [`qa-form-hint-${id}`]: true,
                })}
                id={`${id}-hint`}>
                {isInvalid ? errorMessage : description}
            </div>
        );
    }
}

export {FormHint};
