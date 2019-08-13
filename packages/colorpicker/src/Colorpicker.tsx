import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Colorpicker.scss';

interface ColorpickerProps {
    children: React.ReactNode | string;
    someProp: string;
}
/**
 * Write your component purpose here.
 */
class Colorpicker extends PureComponent<ColorpickerProps> {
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

export { Colorpicker };
