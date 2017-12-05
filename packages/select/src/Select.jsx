import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Select.scss';
import {CaretIcon} from '@cmds/icon';
import uuid from 'uuid';

class Select extends PureComponent {
    static propTypes = {
        /** Description helper text */
        description: PropTypes.string,
        /** Disable the select box */
        disabled: PropTypes.bool,
        /** Error message */
        errorMessage: PropTypes.string,
        /** Allows you to apply error modifiers based on placement */
        errorPlacement: PropTypes.string,
        /** Allows you to set a disabled placeholder  */
        hasPlaceholder: PropTypes.bool,
        /** Hide the label */
        hideLabel: PropTypes.bool,
        /** Override the default id */
        id: PropTypes.string,
        /** Signals that the input is in an invalid state */
        isInvalid: PropTypes.bool,
        /** label text */
        label: PropTypes.string,
        /** Allows you to set the text of the placeholder */
        placeholderText: PropTypes.string,
    };

    static defaultProps = {
        disabled: false,
        hasPlaceholder: true,
        hideLabel: false,
        id: uuid.v4(),
        label: 'label',
        placeholderText: 'Select...',
    };

    render() {
        const {
            hasPlaceholder,
            placeholderText,
            errorMessage,
            description,
            isInvalid,
            hideLabel,
            label,
            id,
            children,
            disabled,
            errorPlacement,
            ...props
        } = this.props;

        return (
            <div>
                <label
                    className={classNames({
                        'cmds-g-visuallyhidden': hideLabel,
                        'cmds-label': true,
                    })}
                    htmlFor={id}
                >
                    {label}
                </label>
                <span className={classNames('cmds-select')}>
                    <select
                        {...props}
                        className={classNames({
                            'cmds-select__control': true,
                            'is-invalid': isInvalid,
                        })}
                        disabled={disabled}
                        id={id}
                    >
                        {Boolean(hasPlaceholder) &&
                    <option disabled={true}
                        value=""
                    >{placeholderText}</option>}

                        {children}
                    </select>
                    <CaretIcon className={classNames('cmds-select__icon')}
                        size="16"
                    />
                </span>
                {Boolean(description || isInvalid) && (
                    <div
                        className={classNames({
                            'cmds-input-help-text': true,
                            'cmds-input-help-text--error': isInvalid,
                            [`cmds-input-help-text--error-${errorPlacement}`]: errorPlacement,
                        })}
                        id={`${id}-helper`}
                    >
                        {isInvalid ? errorMessage : description}
                    </div>
                )}
            </div>
        );
    }
}

export {Select};
