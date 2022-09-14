import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import {Choice} from './Choice';

interface ChoiceGroupProps {
    children: React.ReactNode;
    id: string;
    label: string;
    onChange: Function;
}

type CheckedItemDictionary = {
    [key: string]: boolean;
};

type State = {
    checkedItems: any;
};

const parentName = 'parent';

/**
 * Returning how many items are ticked.
 */
const getCheckedChildrenCount = (checkedItems: CheckedItemDictionary) => {
    const childItems = Object.keys(checkedItems).filter((i) => i !== parentName);

    return childItems.reduce((count, i) => (checkedItems[i] ? count + 1 : count), 0);
};

const isIndeterminate = (checkedItems: CheckedItemDictionary, childrenCount: number) => {
    const checkedChildrenCount = getCheckedChildrenCount(checkedItems);

    return checkedChildrenCount > 0 && checkedChildrenCount < childrenCount;
};

const updateIndeterminate = (
    parentInput: HTMLInputElement,
    checkedItems: CheckedItemDictionary,
    childrenCount: number
) => {
    parentInput.indeterminate = isIndeterminate(checkedItems, childrenCount);
};

/**
 * A wrapper component for a group of Checkbox components, with a parent Checkbox.
 */
class ChoiceGroup extends PureComponent<ChoiceGroupProps, State> {
    parentInput: any;
    childrenCount: number = 0;

    static propTypes = {
        /**
         * Child elements.
         */
        children: PropTypes.node,
        /**
         * Id for the ChoiceGroup component.
         */
        id: PropTypes.string.isRequired,
        /**
         * A label for the group of checkboxes.
         */
        label: PropTypes.string.isRequired,
    };

    constructor(props: ChoiceGroupProps) {
        super(props);

        const {children} = props;
        const childCount = React.Children.count(children);

        this.childrenCount = childCount;

        const checkedItems = React.Children.toArray(children).reduce((checkedItemList, child) => {
            const {props: childProps} = child as any;

            return {
                ...(checkedItemList as any),
                [childProps.id]: childProps.defaultChecked || false,
            };
        }, {});

        this.state = {
            checkedItems,
        };
    }

    componentDidMount() {
        const {children} = this.props;

        const {checkedItems} = this.state;

        this.setState(
            () => ({
                checkedItems: {
                    ...checkedItems,
                    [parentName]: getCheckedChildrenCount(checkedItems) > 0 !== false,
                },
            }),
            () => {
                if (getCheckedChildrenCount(checkedItems) > 0) {
                    updateIndeterminate(this.parentInput, checkedItems, this.childrenCount);
                }
            }
        );
    }

    onChange = (id?: string) => (event: React.FormEvent) => {
        const {checkedItems} = this.state;
        const itemId = id;

        if (id === parentName) {
            let newCheckedState = false;

            /**
             * If number of ticked checkbox are less than total number of checkbox,
             * set it true, otherwise false.
             */

            newCheckedState = getCheckedChildrenCount(checkedItems) < this.childrenCount;

            /**
             * Update state for the checkedItems with new object.
             */

            this.setState(
                () => ({
                    checkedItems: Object.keys(checkedItems).reduce(
                        (items, i) => ({...items, [i]: newCheckedState}),
                        {}
                    ),
                }),
                () => {
                    this.props.onChange(this.state.checkedItems);
                }
            );
        } else {
            const newCheckedItems = itemId
                ? {
                      ...checkedItems,
                      [itemId]: !checkedItems[itemId],
                  }
                : {
                      ...checkedItems,
                  };

            this.setState(
                () => ({
                    checkedItems: {
                        ...newCheckedItems,
                        [parentName]: getCheckedChildrenCount(newCheckedItems) > 0,
                    },
                }),
                () => {
                    updateIndeterminate(this.parentInput, this.state.checkedItems, this.childrenCount);
                    this.props.onChange(this.state.checkedItems);
                }
            );
        }
    };

    render() {
        const {children, id, label, onChange} = this.props;

        const {checkedItems} = this.state;

        return (
            <ul className="cmds-choice-group-list">
                <li>
                    <div className="cmds-choice cmds-choice--none">
                        <div className="cmds-choice__inner">
                            <input
                                className="cmds-choice-input cmds-choice-input--checkbox"
                                ref={(input) => {
                                    this.parentInput = input;
                                }}
                                checked={checkedItems.parent}
                                id={id}
                                key={id}
                                type="checkbox"
                                onChange={this.onChange(parentName)}
                            />
                            <div
                                className={classNames(
                                    {
                                        'is-indeterminate': isIndeterminate(checkedItems, this.childrenCount),
                                    },
                                    'cmds-choice-styled cmds-choice-styled--checkbox'
                                )}
                                ref={(input) => {
                                    this.parentInput = input;
                                }}>
                                <div className="cmds-choice-styled__inner cmds-choice-styled-checkbox__inner" />
                            </div>
                            <label className="cmds-choice-label cmds-g-break-word" htmlFor={id}>
                                {label}
                            </label>
                        </div>
                    </div>
                    <ul className="cmds-choice-group-child-list">
                        {React.Children.toArray(children).map((child: any, index: number) => {
                            const isChecked = checkedItems[child.props.id];
                            const childId = child.props.id;
                            const childLabel = child.props.label;
                            const {defaultChecked} = child.props;

                            return (
                                <li key={childId}>
                                    <Choice
                                        checked={isChecked}
                                        id={childId}
                                        label={childLabel}
                                        name={`${childId}-list`}
                                        onChange={this.onChange(childId)}
                                        type="checkbox"
                                    />
                                </li>
                            );
                        })}
                    </ul>
                </li>
            </ul>
        );
    }
}

export {ChoiceGroup};
