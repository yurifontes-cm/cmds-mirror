import React, {PureCompnoent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Checkbox.scss';

class Checkbox extends PureComponent {
    static propTypes = {
        /** Some prop you should define and write about for documentation */
        someProp: PropTypes.string
    };

    static defaultProps = {
        someProp: 'yep'
    }

    render() {
        return (
            <div>
                {children}
            </div>
        )
    }
};

export { Checkbox };
