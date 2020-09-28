import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Tag.scss';

interface TagProps {
    children: React.ReactNode | React.ReactNode[];
    someProp: string;
}
/**
 * Write your component purpose here.
 */
class Tag extends PureComponent<TagProps> {
    static propTypes = {
        children: PropTypes.node,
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
        )
    }
};

export {Tag};
