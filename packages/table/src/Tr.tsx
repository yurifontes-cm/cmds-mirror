import classNames from 'classnames';
import React, {PureComponent} from 'react';
import {OverflowMenu, OverflowMenuItem} from '@cmds/overflow-menu';
import {Choice} from '@cmds/choice';
import {StarIcon} from '@cmds/icon';
import {DarkModeContext} from '@cmds/dark-mode-provider';
import './Tr.scss';
import './RowSelectable.scss';
import './RowFavourite.scss';

export interface RowActionsData {
    /**
     * A `href` value for the location the component links to.
     */
    href?: string;
    /**
     * A unique identifier for the action.
     */
    id: string;
    /**
     * The name of the action.
     */
    name: string;
    /**
     * A function that calls when clicked.
     */
    onClick?: () => void;
    /**
     * Signals if the action is a destructive action and should be highlighted.
     */
    isDestructiveAction?: boolean;
    /**
     * Adds a divider underneath the item it is applied to.
     */
    hasDivider?: boolean;
    /**
     * An optional icon for the action item.
     */
    iconSlot?: React.ReactNode | React.ReactNode[];
}

interface TrProps {
    /**
     * Supplementary actions, which will automatically display in an Overflow menu on the table row.
     */
    actions?: RowActionsData[];
    /**
     * Contents of the table row. Should be the `th` or `td` elements or `Th` or `Td` components.
     */
    children: React.ReactNode | React.ReactNode[];
    /**
     * A `href` value for the location the component links to.
     */
    href?: string;
    /**
     * A unique identifier for the component.
     */
    id: string;
    /**
     * Signals if the component is in an active state.
     */
    isActive?: boolean;
    /**
     * Signals if the component’s actions are hidden.
     */
    isActionsHidden?: boolean;
    /**
     * Signals if the component is in a disabled state.
     */
    isDisabled?: boolean;
    /**
     * Signals if the component is highlighted.
     */
    isHighlighted?: boolean;
    /**
     * Signals if the component’s actions are visible at all times. Will be visible only on hover if set to false.
     */
    isMenuVisible?: boolean;
    /**
     * Signals if the component has the ability to be favorited.
     */
    isFavoriteEnabled?: boolean;
    /**
     * Signals if the component favorite state (star) is on.
     *
     * Requirements:
     * - `isFavoriteEnabled={true}`
     */
    isFavorited?: boolean;
    /**
     * Signals if the component has the ability to be selected. Selectable checkboxes will appear on hover.
     *
     * Requirements:
     * - `onSelect` must be defined
     */
    isSelectable?: boolean;
    /**
     * Signals if the selectable checkboxes are visible.
     *
     * Requirements:
     * - `isSelectable={true}`
     * - `onSelect` must be defined
     */
    isSelectableVisible?: boolean;
    /**
     * Signals if the component is selected. Controls the checkbox.
     *
     * Requirements:
     * - `isSelectable={true}`
     * - `onSelect` must be defined
     * - cannot be disabled
     */
    isSelected?: boolean;
    /**
     * Descriptive label for the component.
     *
     * Requirements:
     * - `isSelectable={true}`
     */
    label?: string;
    /**
     * A slot for actions to appear next to the overflow menu. The actions will only appear **on hover**.
     *
     * Requirements:
     * - `actions` must be defined
     */
    customRowActionSlot?: React.ReactNode;
    /**
     * Function to pass to the component for `isFavoriteEnabled`.
     *
     * Requirements:
     * - `isFavoriteEnabled={true}`
     */
    onFavorite?: (event?: React.FormEvent<HTMLInputElement> | React.MouseEvent) => void;
    /**
     * Function to pass to the component for `isSelectable`.
     *
     * Requirements:
     * - `isSelectable={true}`
     */
    onSelect?: (event?: React.FormEvent<HTMLInputElement> | React.MouseEvent) => void;
    /**
     * Allow a key to be passed.
     */
    key?: React.Key;
    /**
     * Provides a way to manage visual breaking changes.
     */
    version?: 'legacy' | 'current' | 'next';
}

class Tr extends PureComponent<TrProps> {
    static contextType = DarkModeContext;
    context!: React.ContextType<typeof DarkModeContext>;
    render() {
        const {
            actions,
            children,
            href,
            isActionsHidden,
            isDisabled,
            isFavoriteEnabled,
            isFavorited,
            isHighlighted,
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
            version,
            ...props
        } = this.props;

        const {theme} = this.context;

        return (
            <tr
                {...props}
                className={classNames({
                    'cmds-tr': true,
                    [`cmds-tr--version-${version}`]: true,
                    'is-active': isActive,
                    'is-highlighted': isHighlighted,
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
                                        version={version}
                                    />
                                </div>
                            </div>
                        </div>
                    </td>
                )}
                {React.Children.toArray(children).map((tableCell: any, index: number) => {
                    const {hasSubtleLink, textAlign, verticalAlign, className} = tableCell.props;

                    const cellContent = tableCell.props.children;
                    const hasRowHref = href && index === 0;
                    const isRowFavorite = isFavoriteEnabled && index === 0;

                    const classList = classNames({
                        'cmds-td': true,
                        'cmds-td--left-padding': textAlign !== 'right',
                        'cmds-td--subtle-link': hasSubtleLink,
                        [`cmds-td--text-align-${textAlign}`]: true,
                        [`cmds-td--vertical-align-${verticalAlign}`]: true,
                        [`${className}`]: className,
                    });

                    if (isRowFavorite) {
                        return (
                            <td className={classList} key={`tableCell-id-${index}`}>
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
                        <td className={classList} key={`tableCell-id-${index}`}>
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
                                <OverflowMenu version={version} id={`tr-${id}`} position="bottom-left" theme={theme}>
                                    {actions.map((actionItem, index) => (
                                        <OverflowMenuItem
                                            key={`${id}-menu-item-${index}`}
                                            href={actionItem.href}
                                            onClick={actionItem.onClick}
                                            id={actionItem.id}
                                            isDestructiveAction={actionItem.isDestructiveAction}
                                            hasDivider={actionItem.hasDivider}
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
