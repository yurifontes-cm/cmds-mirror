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
        onChange: PropTypes.func,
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

        console.log('mounted.', children);
    }

    onChange = () => {
        console.log('something changed');

        const {
            defaultChecked
        } = this.state;

        this.setState(props => ({
            defaultChecked: !state.defaultChecked
        }));
    }

    render() {
        const {
            children,
            onChange,
        } = this.props;
        // const {defaultChecked} = this.state;

        return (
            <ul onChange={onChange}>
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
