import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './CheckboxGroup.scss';

/**
 * Write your component purpose here.
 */
class CheckboxGroup extends PureComponent {
    static propTypes = {
        /** Some prop you should define and write about for documentation */
        someProp: PropTypes.string
    };

    static defaultProps = {
        someProp: 'yep'
    }

    constructor(props) {
        super(props);

        this.state = {
            checkedItems: props.children.map(child => ({
                [child.props.id]: false,
            }))
        }

        // const checkboxItems = props.children.map(child => {
        //     this.setState = {
        //         checkedItems: {
        //             [child.props.id]: false,
        //         }
        //     }
        // });

        // this.setState({
        //     checkedItems: props.children.map(child => ({
        //         [child.props.id]: false,
        //     }))
        // });
    }

    // componentDidMount() {
    //     this.setState({
    //         checkedItems: {
    //             'cb2': false,
    //         }
    //     });

    //     console.log('state', this.state.checkedItems);
    // }

    render() {
        const {children} = this.props;

        // console.log('react array', React.Children.count(children));

        console.log('state', this.state);

        return (
            <ul>
                <li><input id="parent-cb" type="checkbox" /> parent</li>
                {
                    children.map(child => {
                        return (
                            <li>{child}</li>
                        );
                    })
                }
            </ul>
        )
    }
};

export { CheckboxGroup };
