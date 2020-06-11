import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Calendar.scss';

interface CalendarProps {
    children: React.ReactNode | React.ReactNode[];
    someProp: string;
}
/**
 * Write your component purpose here.
 */
class Calendar extends PureComponent<CalendarProps> {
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

export { Calendar };
