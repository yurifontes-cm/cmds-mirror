import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Meter.scss';

interface MeterProps {
    children: React.ReactNode | React.ReactNode[];
    someProp: string;
}
/**
 * Write your component purpose here.
 */
class Meter extends PureComponent<MeterProps> {
    static propTypes = {
        children: PropTypes.node,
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

export { Meter };
