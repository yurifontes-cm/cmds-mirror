import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Select.scss';
import {CaretIcon} from '@cmds/icon';
import uuid from 'uuid';

class Select extends PureComponent {
    static propTypes = {
        /** Disable the select box */
        description: PropTypes.string,
        disabled: PropTypes.bool,
        errorMessage: PropTypes.string,
        hideLabel: PropTypes.bool,
        /** Override the default id */
        id: PropTypes.string,
        isInvalid: PropTypes.bool,
        label: PropTypes.string,
    };

    static defaultProps = {
        disabled: false,
        hideLabel: false,
        id: uuid.v4(),
        label: 'label',
    };

    render() {
        const {errorMessage, description, isInvalid, hideLabel, label, id, children, disabled, ...props} = this.props;

        return (
            <div>
                <label
                    className={classNames({
                        'cmds-label': true,
                        'cmds-label--hidden': hideLabel,
                    })}
                    htmlFor={id}
                >
                    {label}
                </label>
                <span className={classNames('cmds-select')}>
                    <select {...props}
                        className={classNames({
                            'cmds-select__control': true,
                            'is-invalid': isInvalid,
                        })}
                        disabled={disabled}
                        id={id}
                    >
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
