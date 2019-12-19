import classNames from 'classnames';
import PropTypes from 'prop-types';
import React, {PureComponent} from 'react';
import {OverflowMenu, OverflowMenuItem} from '@cmds/overflow-menu';

interface RowActionsData {
    href?: string;
    id: string;
    name: string;
    onClick?: () => void;
    isDestructiveAction?: boolean;
}

interface Props {
    actions?: RowActionsData[];
    children: React.ReactNode | React.ReactNode[];
    href?: string;
    id: string;
    isActive?: boolean;
    isActionsHidden?: boolean;
    isSelectable?: boolean;
    isSelected?: boolean;
}

class Tr extends PureComponent<Props> {
    static propTypes = {
        /**
         * Supplementary actions, which will automatically display in an Overflow menu on the table row.
         */
        actions: PropTypes.shape({
            /**
             * A `href` value for the location the component links to.
             */
            href: PropTypes.string,
            /**
             * A unique identifier for the action.
             */
            id: PropTypes.string.isRequired,
            /**
             * The name of the action.
             */
            name: PropTypes.string.isRequired,
            /**
             * A function that calls when clicked.
             */
            onClick: PropTypes.func,
            /**
             * Signals if the action is a destructive action and should be highlighted.
             */
            isDestructiveAction: PropTypes.bool,
        }),
        /**
         * Child elements.
         */
        children: PropTypes.node.isRequired,
        /**
         * A `href` value for the location the component links to.
         */
        href: PropTypes.string,
        /**
         * A unique identifier for the component.
         */
        id: PropTypes.string.isRequired,
        /**
         * Signals if the component is in an active state. Will apply to `data-table` appearance only.
         */
        isActive: PropTypes.bool,
        /**
         * Signals if the component is selected. Controls the checkbox.
         */
        isSelected: PropTypes.bool,
    }

    static defaultProps = {
        isSelectable: false,
    }

    render() {
        const {
            actions,
            children,
            href,
            isActionsHidden,
            isSelectable,
            isSelected,
            id,
            isActive,
            ...props
        } = this.props;

        return (
            <tr
                className={classNames(
                {
                    'cmds-tr': true,
                    'is-active': isActive,
                    'is-selectable': isSelectable,
                    'is-selected': isSelected,
                }
            )}>
                {React.Children.toArray(children).map((tableCell: any, index: number) => {
                    const {hasSubtleLink, textAlign, verticalAlign} = tableCell.props;

                    const cellContent = tableCell.props.children;

                    const classList = classNames(
                        {
                            'cmds-td': true,
                            'cmds-td--left-padding': textAlign !== 'right',
                            'cmds-td--subtle-link': hasSubtleLink,
                            [`cmds-td--text-align-${textAlign}`]: true,
                            [`cmds-td--vertical-align-${verticalAlign}`]: true,
                        }
                    );

                    const isSelectableRow = (isSelectable: any) => {
                        if (isSelectable) {
                            return index === 1;
                        }
                        if (!isSelectable) {
                            return index === 0;
                        }
                    }

                    if (href && isSelectableRow(isSelectable)) {
                        return (
                            <td className={classList}>
                                <a href={href}>{cellContent}</a>
                            </td>
                        )
                    }

                    return (
                        <td className={classList}>
                            {cellContent}
                        </td>
                    )

                })}
                {actions && (
                    <td className="cmds-td cmds-td--actions cmds-td--vertical-align-middle">
                        {!isActionsHidden ? (
                        <div className="cmds-td__overflow-actions-menu">
                            <OverflowMenu
                                id={`tr-${id}`}
                                position="bottom-left"
                            >
                                {actions.map((actionItem, index) => (
                                    <OverflowMenuItem
                                        key={`${id}-menu-item-${index}`}
                                        isDestructiveAction={actionItem.isDestructiveAction}
                                        href={actionItem.href}
                                        onClick={actionItem.onClick}
                                        id={actionItem.id}
                                    >
                                        {actionItem.name}
                                    </OverflowMenuItem>
                                ))}
                            </OverflowMenu>
                        </div>) : (<React.Fragment>&nbsp;</React.Fragment>)
                        }
                    </td>
                )}
            </tr>
        );
    }
}

export {Tr};
