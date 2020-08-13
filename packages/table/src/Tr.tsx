import classNames from 'classnames';
import PropTypes from 'prop-types';
import React, {PureComponent} from 'react';
import {OverflowMenu, OverflowMenuItem} from '@cmds/overflow-menu';
import {Choice} from '@cmds/choice';
import {StarIcon} from '@cmds/icon';
import './Tr.scss';
import './RowSelectable.scss';
import './RowFavourite.scss';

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
    children: React.ReactNode | React.ReactNode[];
    href?: string;
    id: string;
    isActive?: boolean;
    isActionsHidden?: boolean;
    isDisabled?: boolean;
    isMenuVisible?: boolean;
    isFavoriteEnabled?: boolean;
    isFavorited?: boolean;
    isSelectable?: boolean;
    isSelectableVisible?: boolean;
    isSelected?: boolean;
    label?: string;
    customRowActionSlot?: React.ReactNode;
    onFavorite?: (event?: React.FormEvent<HTMLInputElement> | React.MouseEvent) => void;
    onSelect?: (event?: React.FormEvent<HTMLInputElement> | React.MouseEvent) => void;
}

class Tr extends PureComponent<TrProps & React.HTMLProps<HTMLTableRowElement>> {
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
         * Contents of the table row. Should be the `th` or `td` elements or `Th` or `Td` components.
         */
        children: PropTypes.node.isRequired,
        /**
         * A slot for actions to appear next to the overflow menu. The actions will only appear **on hover**. This prop requires you to have actions to render.
         */
        customRowActionSlot: PropTypes.node,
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
         * Signals if the component is in an disabled state.
         */
        isDisabled: PropTypes.bool,
        /**
         * Signals if the component has the ability to be favorited.
         */
        isFavoriteEnabled: PropTypes.bool,
        /**
         * Signals if the component favorite state (star) is on. `isFavoriteEnabled` should also be true.
         */
        isFavorited: PropTypes.bool,
        /**
         * Signails if the component’s actions are visible at all times. Will be visible only on hover if set to false.
         */
        isMenuVisible: PropTypes.bool,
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
         * Function to pass to the component for `isFavoriteEnabled`, which should also be true.
         */
        onFavorite: PropTypes.func,
        /**
         * Function to pass to the component for `isSelectable`, which should also be true.
         */
        onSelect: PropTypes.func,

    };

    render() {
        const {
            actions,
            children,
            href,
            isActionsHidden,
            isDisabled,
            isFavoriteEnabled,
            isFavorited,
            isSelectable,
            isSelectableVisible,
            isSelected,
            isMenuVisible = true,
            id,
            isActive,
            label,
            customRowActionSlot,
            onFavorite,
            onSelect,
            ...props
        } = this.props;

        return (
            <tr
                {...props}
                className={classNames({
                    'cmds-tr': true,
                    'is-active': isActive,
                    'is-menu-visible': isMenuVisible,
                    'is-disabled': isDisabled,
                    'is-selectable': isSelectable,
                    'is-selectable--visible': !isDisabled && isSelectableVisible,
                    'is-selectable--hidden': isDisabled || isSelectableVisible === false,
                    'is-selected': isSelected,
                    'is-favorite': isFavoriteEnabled,
                })}>
                {isSelectable && onSelect && (
                    <td className="cmds-td">
                        <div className="cmds-td__variable-height-wrapper">
                            <div className="cmds-td__choice-wrapper">
                                <div className="cmds-td-choice__inner">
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
                                </div>
                            </div>
                        </div>
                    </td>
                )}
                {React.Children.toArray(children).map((tableCell: any, index: number) => {
                    const {hasSubtleLink, textAlign, verticalAlign} = tableCell.props;

                    const cellContent = tableCell.props.children;
                    const hasRowHref = href && index === 0;
                    const isRowFavorite = isFavoriteEnabled && index === 0;

                    const classList = classNames({
                        'cmds-td': true,
                        'cmds-td--left-padding': textAlign !== 'right',
                        'cmds-td--subtle-link': hasSubtleLink,
                        [`cmds-td--text-align-${textAlign}`]: true,
                        [`cmds-td--vertical-align-${verticalAlign}`]: true,
                    });

                    if (isRowFavorite) {
                        return (
                            <td className={classList}>
                                <div className="cmds-g-layout-vertical-center">
                                    <div className="cmds-tr__favorite-wrapper">
                                        <input
                                            id={`tr-favorite-${id}`}
                                            className="cmds-tr__favorite-input"
                                            type="checkbox"
                                            checked={isFavorited}
                                            onChange={onFavorite}
                                        />
                                        <div className="cmds-tr__favorite-styled">
                                            <StarIcon size="16" isActive={isFavorited} />
                                        </div>
                                        <label className="cmds-g-visuallyhidden" htmlFor={`tr-favorite-${id}`}>
                                            Favorite {label}
                                        </label>
                                    </div>
                                    {hasRowHref && !isDisabled ? <a href={href}>{cellContent}</a> : cellContent}
                                </div>
                            </td>
                        );
                    }

                    return (
                        <td className={classList}>
                            {hasRowHref && !isDisabled ? <a href={href}>{cellContent}</a> : cellContent}
                        </td>
                    );
                })}
                {actions && (
                    <td className="cmds-td cmds-td--actions cmds-td--vertical-align-middle cmds-td--min-height">
                        {customRowActionSlot
                            ? <div className="cmds-td__custom-action-slot qa-table-custom-action-slot">
                                {customRowActionSlot}
                            </div> : null
                        }
                        {!isActionsHidden && !isDisabled ? (
                            <div className="cmds-td__overflow-actions-menu">
                                <OverflowMenu id={`tr-${id}`} position="bottom-left">
                                    {actions.map((actionItem, index) => (
                                        <OverflowMenuItem
                                            key={`${id}-menu-item-${index}`}
                                            isDestructiveAction={actionItem.isDestructiveAction}
                                            href={actionItem.href}
                                            onClick={actionItem.onClick}
                                            id={actionItem.id}
                                            iconSlot={actionItem.iconSlot}>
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
