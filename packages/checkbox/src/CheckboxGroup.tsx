import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import {Checkbox} from '@cmds/checkbox';
import './CheckboxGroup.scss';

interface Props {
    children: React.ReactNode | string;
    id: string,
    label: string;
}

type State = {
    checkedItems: object,
}

const parentName = 'parent';
let childrenCount = 0;

/**
 * Returning how many items are ticked.
 */
const getCheckedChildrenCount = (checkedItems: any) => {
    const childItems = Object.keys(checkedItems).filter(i => i !== parentName);

    return childItems.reduce(
        (count, i) => (checkedItems[i] ? count + 1 : count),
        0,
    );
};

const isIndeterminate = (checkedItems: object) => {
    const checkedChildrenCount = getCheckedChildrenCount(checkedItems);
    return checkedChildrenCount > 0 && checkedChildrenCount < childrenCount;
}

const updateIndeterminate = (parentInput: any, checkedItems: object) => {
    if (isIndeterminate(checkedItems)) {
        parentInput.indeterminate = true;
    } else {
        parentInput.indeterminate = false;
    }
};

/**
 * A wrapper component for a group of Checkbox components, with a parent Checkbox.
 */
class CheckboxGroup extends PureComponent<Props, State> {
    static propTypes = {
        /**
         * Child elements.
         */
        children: PropTypes.node,
        /**
         * Id for the CheckboxGroup component.
         */
        id: PropTypes.string.isRequired,
        /**
         * A label for the group of checkboxes.
         */
        label: PropTypes.string.isRequired,
    };

    constructor(props: Props) {
        super(props);

        this.parentInput = React.createRef();

        childrenCount = props.children.length;

        this.state = {
            checkedItems: {},
        }

        let childrenObj = {};
        props.children.map((child: any) => {
            childrenObj = {
                ...childrenObj,
                [child.props.id]: child.props.defaultChecked,
            }
        });

        this.state = {
            checkedItems: childrenObj
        }
    }



    componentDidMount() {
        const {
            children
        } = this.props;

        if (getCheckedChildrenCount(this.state.checkedItems) > 0) {
            this.setState(() => ({
                checkedItems: {
                    ...this.state.checkedItems,
                    [parentName]: true,
                }
            }), () => {
                updateIndeterminate(this.parentInput.current, this.state.checkedItems);
            })
        } else {
            this.setState({
                checkedItems: {
                    ...this.state.checkedItems,
                    [parentName]: false,
                }
            });
        }
    }

    onChange = (id: string) => {
        const { checkedItems } = this.state;
        const itemId = id;

        if (id === parentName) {
            let newCheckedState = false;

            /**
             * If number of ticked checkbox are less than total number of checkbox,
             * set it true, otherwise false.
             */

            if (getCheckedChildrenCount(checkedItems) < childrenCount) {
                newCheckedState = true;
            } else {
                newCheckedState = false;
            }

            /**
             * Update state for the checkedItems with new object.
             */

            this.setState(() => ({
                checkedItems: Object.keys(checkedItems).reduce(
                    (items, i) => ({ ...items, [i]: newCheckedState }),
                    {},
                ),
            }));
        } else {
            const newCheckedItems = {
                ...checkedItems,
                [itemId]: !checkedItems[itemId],
            };

            this.setState(() => ({
                checkedItems: {
                    ...newCheckedItems,
                    [parentName]: getCheckedChildrenCount(newCheckedItems) > 0,
                },
            }), () => {
                updateIndeterminate(this.parentInput.current, this.state.checkedItems);
            });
        }
    }

    render() {
        const {
            children,
            id,
            label,
        } = this.props;

        const {checkedItems} = this.state;

        return (
            <ul>
                <li>
                    <div className="cmds-checkbox">
                        <div className="cmds-checkbox__inner">
                            <input
                                className="cmds-checkbox-control"
                                ref={this.parentInput}
                                checked={checkedItems.parent}
                                id={id}
                                type="checkbox"
                                onChange={() => this.onChange(parentName)}
                            />
                            <label
                                className="cmds-checkbox-label"
                                htmlFor={id}
                            >
                                {label}
                            </label>
                        </div>
                    </div>
                    <ul className="cmds-checkbox-group-list">
                        {React.Children.toArray(children).map((child: any, index: number) => {
                            const isChecked = checkedItems[child.props.id];
                            const {id, label, defaultChecked} = child.props;

                            return (
                                <li>
                                    <Checkbox
                                        checked={isChecked}
                                        defaultChecked={defaultChecked}
                                        id={id}
                                        label={label}
                                        onChange={() => this.onChange(child.props.id)}
                                    />
                                </li>
                            );
                        })}
                    </ul>
                </li>
            </ul>
        )
    }
};

export { CheckboxGroup };
