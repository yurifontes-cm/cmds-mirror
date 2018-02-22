import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Divider.scss';

class Divider extends PureComponent {
    static propTypes = {
        /** Some prop you should define and write about for documentation */
        someProp: PropTypes.string
    };

    static defaultProps = {
        someProp: 'yep'
    }

    render() {
        const {children} = this.props;
        
        return (
            <div>
                {children}
            </div>
        )
    }
};

export { Divider };
