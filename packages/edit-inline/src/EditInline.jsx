import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import {ReactClickOutside} from '@cm-utils/react-click-outside';

import './EditInline.scss';

/**
 * A component that allows text to be edited inline. The functionality becomes available when the non-editable version of the text is
 * clicked. This component accepts additional children so that a button or “cancel” link can be added.
 */

class EditInline extends PureComponent {
    static propTypes = {
        /**
         * Extensible class names
         */
        className: PropTypes.string,
        /**
         *  Signals if the input is required
         */
        label: PropTypes.string,
        /**
         *  Signals if the editInline is in an invalid state
         */
        isInvalid: PropTypes.bool,
        /**
         *  A unique identifier for the component.
         */
        id: PropTypes.string.isRequired,
        /**
         *  onChange event listener for the input
         */
        onChange: PropTypes.func,
        /**
         *  Event for clicking on the non-editable version of the text
         */
        onEnterEditable: PropTypes.func,
        /**
         *  Event for cancelling the editable version, ties into a click outside event.
         */
        onCancelEditable: PropTypes.func,
        /**
         *  Sets the component into its edit mode.
         */
        isEditable: PropTypes.bool,
        /**
         * Additional children to be added to the component, such as a button or cancel link
         */
        children: PropTypes.node,
        /**
         * Input type of the edit mode input
         */
        type: PropTypes.string,
    };

    static defaultProps = {
        isInvalid: false,
        onChange: () => {},
        onEnterEditable: () => {},
        onCancelEditable: () => {},
        type: 'text',
    };

    keyControls = event => {
        const {onCancelEditable} = this.props;
        const {key} = event;

        switch (key) {
            case 'Enter': {
                return onCancelEditable(event);
            }
            case 'Escape': {
                return onCancelEditable(event);
            }
            default: {
                return null;
            }
        }
    };

    render() {
        const {
            className,
            required,
            textValue,
            label,
            id,
            isInvalid,
            isEditable,
            onCancelEditable,
            editButtonText,
            onEnterEditable,
            onChange,
            type,
            children,
            ...props
        } = this.props;

        const inputTypes = {
            text: 'text',
        };

        const inputType = inputTypes[type] || inputTypes.text;

        return (
            <div
                className={classNames(
                    {
                        'cmds-edit-inline': true,
                    },
                    className
                )}
            >
                {isEditable ? (
                    <ReactClickOutside callback={onCancelEditable}>
                        <div className="cmds-edit-inline__pseudo-fieldset"
                            onKeyDown={this.keyControls}>
                            <fieldset>
                                <legend className="cmds-edit-inline__legend cmds-g-visuallyhidden">{label}</legend>

                                <input
                                    {...props}
                                    autoFocus={true}
                                    className={classNames({
                                        'cmds-edit-inline__input': true,
                                        [`qa-input-editable-${id}`]: true,
                                        'is-invalid': isInvalid,
                                    })}
                                    id={id}
                                    onChange={onChange}
                                    type={inputType}
                                    value={textValue}
                                />
                                <span aria-hidden="true"
                                    className="cmds-edit-inline__underline" />
                            </fieldset>
                            {children}
                        </div>
                    </ReactClickOutside>
                ) : (
                    <div className="cmds-edit-inline__content">
                        <h1 aria-live="assertive"
                            className="cmds-edit-inline__value"
                            onClick={onEnterEditable}>
                            {textValue}
                        </h1>
                        <button
                            aria-label={label}
                            className={classNames({
                                'cmds-edit-inline__button': true,
                                [`qa-edit-inline-button-${id}`]: true,
                            })}
                            onClick={onEnterEditable}
                            type="button"
                        >
                            {editButtonText}
                        </button>
                    </div>
                )}
            </div>
        );
    }
}

export {EditInline};
