import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Select.scss';
import {CaretIcon} from '@cmds/icon';
import uuid from 'uuid';

class Select extends PureComponent {
    static propTypes = {
        /** Disable the select box */
        disabled: PropTypes.bool,
        /** Override the default id */
        id: PropTypes.string,
    };

    static defaultProps = {
        disabled: false,
        id: uuid.v4(),
    };

    render() {
        const {id, children, disabled, ...props} = this.props;

        return (
            <span className={classNames('cmds-select')}>
                <select {...props}
                    className={classNames('cmds-select__control')}
                    disabled={disabled}
                    id={id}
                >
                    {children}
                </select>
                <CaretIcon className={classNames('cmds-select__icon')}
                    size="16"
                />
            </span>
        );
    }
}

export {Select};
