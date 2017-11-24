import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Select.scss';
import {CaretIcon} from '@cmds/icon';

class Select extends PureComponent {
    static propTypes = {
        /** Some prop you should define and write about for documentation */
        disabled: PropTypes.bool,
    };

    static defaultProps = {
        someProp: 'yep',
    };

    render() {
        const {children, disabled, ...props} = this.props;

        return (
            <span className={classNames('c-form-control-select')}>
                <select {...props}
                    className={classListControl}
                    disabled={disabled}
                >
                    {children}
                </select>
                <CaretIcon size="16" />
            </span>
        );
    }
}

export {Select};
