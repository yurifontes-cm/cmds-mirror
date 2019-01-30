import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './CheckboxGroup.scss';

interface CheckboxGroupProps {
    children: React.ReactNode | string;
    someProp: string;
}
/**
 * Write your component purpose here.
 */
class CheckboxGroup extends PureComponent<CheckboxGroupProps> {
    static propTypes = {
        children: PropTypes.node,
        /** Some prop you should define and write about for documentation */
        someProp: PropTypes.string
    };

    static defaultProps = {
        someProp: 'yep'
    }

    componentDidMount() {
        const {
            children
        } = this.props;

        // const {
        //     defaultChecked
        // } = this.state;

        // this.setState(props => ({
        //     isInvalid: !state.defaultChecked
        // }));

        console.log('mounted.', children);
    }

    render() {
        const {children} = this.props;
        // const {defaultChecked} = this.state;

        return (
            <ul>
                {children.map(child => {
                    return (
                        <li>
                            {child}
                        </li>
                    );
                })}
            </ul>
        )
    }
};

export { CheckboxGroup };
