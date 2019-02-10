import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './CheckboxGroup.scss';
import {Checkbox} from '@cmds/checkbox';

interface Props {
    children: React.ReactNode | string;
    label: string;
    parentLabel: string;
}

type State = {
    checkedItems: object,
}

const parentName = 'parent';
let childrenCount = 0;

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
         * A label for the group of checkboxes.
         */
        label: PropTypes.string.isRequired,
        /**
         * A label for the parent Checkbox in the group (automatically added).
         */
        parentLabel: PropTypes.string.isRequired,
    };

    constructor(props: Props) {
        super(props);

        this.parentInput = React.createRef();

        childrenCount = props.children.length;

        let childrenObj = {};

        props.children.map(child => {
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
            this.setState({
                checkedItems: {
                    ...this.state.checkedItems,
                    [parentName]: true,
                }
            }, () => {
                const parentInput = this.parentInput.current;

                if (isIndeterminate(this.state.checkedItems)) {
                    parentInput.indeterminate = true;
                } else {
                    parentInput.indeterminate = false;
                }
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

            if (getCheckedChildrenCount(checkedItems) < childrenCount) {
                newCheckedState = true;
            } else if (getCheckedChildrenCount(checkedItems) > childrenCount - 1) {
                newCheckedState = false;
            }

            this.setState({
                checkedItems: Object.keys(checkedItems).reduce(
                    (items, i) => ({ ...items, [i]: newCheckedState }),
                    {},
                ),
            });
        } else {
            const newCheckedItems = {
                ...checkedItems,
                [itemId]: !checkedItems[itemId],
            };

            this.setState({
                checkedItems: {
                    ...newCheckedItems,
                    [parentName]: getCheckedChildrenCount(newCheckedItems) > 0,
                },
            }, () => {
                const parentInput = this.parentInput.current;


                if (isIndeterminate(this.state.checkedItems)) {
                    parentInput.indeterminate = true;
                } else {
                    parentInput.indeterminate = false;
                }
            });
        }
    }

    render() {
        const {
            children,
            label,
            parentLabel,
        } = this.props;

        const {checkedItems} = this.state;

        return (
            <fieldset>
                <legend>{label}</legend>
                <ul>
                    <li>
                        <div className="cmds-checkbox">
                            <div className="cmds-checkbox__inner">
                                <input
                                    className="cmds-checkbox-control"
                                    ref={this.parentInput}
                                    checked={checkedItems.parent}
                                    id={parentLabel}
                                    type="checkbox"
                                    onChange={() => this.onChange(parentName)}
                                />
                                <label
                                    className="cmds-checkbox-label"
                                    for={parentLabel}
                                >
                                    {parentLabel}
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
            </fieldset>
        )
    }
};

export { CheckboxGroup };
