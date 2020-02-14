import classNames from 'classnames';
import PropTypes from 'prop-types';
import React, {PureComponent} from 'react';
import {OverflowMenu, OverflowMenuItem} from '@cmds/overflow-menu';
import {Choice} from '@cmds/choice';
import {StarIcon} from '@cmds/icon';

interface RowActionsData {
    href?: string;
    id: string;
    name: string;
    onClick?: () => void;
    isDestructiveAction?: boolean;
    iconSlot?: React.ReactNode | React.ReactNode[];
}

interface TrProps {
    actions?: RowActionsData[];
    selectableType?: 'checkbox' | 'star';
    children: React.ReactNode | React.ReactNode[];
    href?: string;
    id: string;
    isActive?: boolean;
    isActionsHidden?: boolean;
    isSelectable?: boolean;
    isSelectableVisible?: boolean;
    isSelected?: boolean;
    label?: string;
    onSelect?: (event?: React.FormEvent<HTMLInputElement> | React.MouseEvent) => void;
}

class Tr extends PureComponent<TrProps> {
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
         * Signals if the component’s actions are hidden. Will apply to `data-table` appearance only.
         */
        isActionsHidden: PropTypes.bool,
        /**
         * Signals if the component is in an active state. Will apply to `data-table` appearance only.
         */
        isActive: PropTypes.bool,
        /**
         * Signals if the component has the ability to be selected. Selectable checkboxes will appear on hover. `onSelect` must be applied. Will apply to `data-table` appearance only.
         */
        isSelectable: PropTypes.bool,
        /**
         * Signals if the selectable checkboxes are visible. Will apply to `data-table` appearance only.
         */
        isSelectableVisible: PropTypes.bool,
        /**
         * Signals if the component is selected. Controls the checkbox. `isSelectable` should also be true.
         */
        isSelected: PropTypes.bool,
        /**
         * Descriptive label for the component. `isSelectable` should also be true.
         */
        label: PropTypes.string,
        /**
         * Function to pass to the component. `isSelectable` should also be true.
         */
        onSelect: PropTypes.func,
        /**
         * Selectable type. Will apply to `data-table` and only when `isSelectable={true}`.
         */
        selectableType: PropTypes.oneOf(['checkbox', 'star']),
    }

    static defaultProps = {
        selectableType: 'checkbox',
    }

    render() {
        const {
            actions,
            selectableType,
            children,
            href,
            isActionsHidden,
            isSelectable,
            isSelectableVisible,
            isSelected,
            id,
            isActive,
            label,
            onSelect,
            ...props
        } = this.props;

        return (
            <tr
                className={classNames(
                    {
                        'cmds-tr': true,
                        'is-active': isActive,
                        'is-selectable': isSelectable,
                        'is-selectable--visible': isSelectableVisible,
                        'is-selectable--hidden': isSelectableVisible === false,
                        'is-selected': isSelected,
                    }
                )}
            >
                {(isSelectable && onSelect) && (
                    <td className="cmds-td">
                        <div className="cmds-td__variable-height-wrapper">
                            <div className="cmds-td__choice-wrapper">
                                <div className="cmds-td-choice__inner">
                                    {selectableType === 'checkbox' && (
                                        <Choice
                                            id={`tr-choice-${id}`}
                                            type="checkbox"
                                            checked={isSelected}
                                            disabled={isSelectableVisible === false} // disallow keyboard access to component
                                            hideLabel={true}
                                            name="selectable-table"
                                            label={label}
                                            onChange={onSelect}
                                        />
                                    )}
                                    {selectableType === 'star' && (
                                        <div className="cmds-tr-choice-star-wrapper">
                                            <input
                                                id={`tr-star-${id}`}
                                                className="cmds-tr-choice-star-input"
                                                type="checkbox"
                                                checked={isSelected}
                                                onChange={onSelect}
                                            />
                                            <div className="cmds-tr-choice-star-inner">
                                                <StarIcon size="16" isActive={isSelected} />
                                            </div>
                                            <label
                                                className="cmds-g-visuallyhidden"
                                                htmlFor={`tr-star-${id}`}
                                            >
                                                Favorite {label}
                                            </label>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </td>
                )}
                {React.Children.toArray(children).map((tableCell: any, index: number) => {
                    const {hasSubtleLink, textAlign, verticalAlign} = tableCell.props;

                    const cellContent = tableCell.props.children;
                    const hasRowHref = href && index === 0;

                    const classList = classNames(
                        {
                            'cmds-td': true,
                            'cmds-td--left-padding': textAlign !== 'right',
                            'cmds-td--subtle-link': hasSubtleLink,
                            [`cmds-td--text-align-${textAlign}`]: true,
                            [`cmds-td--vertical-align-${verticalAlign}`]: true,
                        }
                    );

                    if (hasRowHref) {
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
                                            iconSlot={actionItem.iconSlot}
                                        >
                                            {actionItem.name}
                                        </OverflowMenuItem>
                                    ))}
                                </OverflowMenu>
                            </div>
                        ) : (
                            <div className="cmds-td__actions-hidden"></div>
                        )}
                    </td>
                )}
            </tr>
        );
    }
}

export {Tr};
