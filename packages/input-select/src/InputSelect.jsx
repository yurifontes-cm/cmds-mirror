import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import {Input} from '@cmds/input';
import {Select} from '@cmds/select';
import classNames from 'classnames';
import './InputSelect.scss';

class InputSelect extends PureComponent {
    static propTypes = {
        /** Some prop you should define and write about for documentation */
        someProp: PropTypes.string,
    };

    static defaultProps = {
        someProp: 'yep',
    }

    render() {
        const {children} = this.props;

        return (
            <div>
                {children}
            </div>
        );
    }
}

export {InputSelect};
