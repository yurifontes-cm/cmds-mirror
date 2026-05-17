import React from 'react';
import classNames from 'classnames';
import {RowActionsData} from './RowActionsDataType';
import {OverflowMenu, OverflowMenuItem} from '@cmds/overflow-menu';
import {Checkbox as SolarCheckbox} from '@solar/react-checkbox';
import {StarFilledIcon} from './StarFilledIcon';
import {StarIcon} from '@cmds/icon';
import './Tr.scss';
import './RowSelectable.scss';
import './RowFavourite.scss';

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
     * Signals if the component favourite state (star) is on.
     */
    isFavourited?: boolean;
    /**
     * Signals if toggling the favourite state (star) is disabled.
     */
    isFavouriteDisabled?: boolean;
    /**
     * Signals if the component is selected. Controls the checkbox.
     *
     * Requirements:
     * - `onSelect` must be defined
     * - cannot be disabled
     */
    isSelected?: boolean;
    /**
     * Descriptive label for the component.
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
     * Function to pass to the component if it can be favourited/starred.
     */
    onFavourite?: (event?: React.FormEvent<HTMLInputElement> | React.MouseEvent) => void;
    /**
     * Function to pass to the component if it is a selectable row.
     */
    onSelect?: (event?: React.FormEvent<HTMLInputElement> | React.MouseEvent) => void;
    /**
     * Allow a key to be passed.
     */
    key?: React.Key;
}

const Tr = ({
    actions,
    children,
    href,
    isActionsHidden,
    isDisabled,
    isFavourited,
    isFavouriteDisabled = false,
    isHighlighted,
    isSelected,
    id,
    isActive,
    label,
    customRowActionSlot,
    onFavourite,
    onSelect,
    ...props
}: TrProps) => {
    return (
        <tr
            {...props}
            className={classNames({
                'cmds-tr': true,
                'is-active': isActive,
                'is-highlighted': isHighlighted,
                'is-disabled': isDisabled,
                'is-selectable': onSelect,
                'is-selectable--visible': !isDisabled,
                'is-selectable--hidden': isDisabled,
                'is-selected': isSelected,
                'is-favourite': onFavourite,
            })}>
            {onSelect && (
                <td className="cmds-td cmds-td--vertical-align-middle">
                    <div className="cmds-td__checkbox-wrapper">
                        <SolarCheckbox
                            className="cmds-td__checkbox"
                            id={`tr-choice-${id}`}
                            checked={isSelected}
                            disabled={isDisabled} // disallow keyboard access to component
                            hideLabel={true}
                            name="selectable-table"
                            label={label as string}
                            onChange={onSelect}
                        />
                    </div>
                </td>
            )}
            {React.Children.toArray(children).map((tableCell: any, index: number) => {
                const {textAlign, verticalAlign, className} = tableCell.props;

                const cellContent = tableCell.props.children;
                const hasRowHref = href && index === 0;
                const isRowFavourite = onFavourite && index === 0;

                const classList = classNames({
                    'cmds-td': true,
                    'cmds-td--left-padding': textAlign !== 'right',
                    [`cmds-td--text-align-${textAlign}`]: true,
                    [`cmds-td--vertical-align-${verticalAlign}`]: true,
                    [`${className}`]: className,
                });

                const favouriteInputWrapperClassList = classNames({
                    'cmds-tr__favourite-wrapper': true,
                    'is-disabled': isFavouriteDisabled,
                });

                const favouriteIconColor = `var(--cmds-interface-tr-favourite-checked-color)`;

                if (isRowFavourite) {
                    return (
                        <td className={classList} key={`tableCell-id-${index}`}>
                            <div className="cmds-g-layout-vertical-center">
                                <div className={favouriteInputWrapperClassList}>
                                    <input
                                        id={`tr-favourite-${id}`}
                                        className="cmds-tr__favourite-input"
                                        type="checkbox"
                                        checked={isFavourited}
                                        onChange={onFavourite}
                                        disabled={isFavouriteDisabled}
                                    />
                                    <div className="cmds-tr__favourite-styled">
                                        {isFavourited ? (
                                            <StarFilledIcon color={favouriteIconColor} />
                                        ) : (
                                            <StarIcon isActive={false} size="16" />
                                        )}
                                    </div>
                                    <label className="cmds-g-visuallyhidden" htmlFor={`tr-favourite-${id}`}>
                                        Favorite {label}
                                    </label>
                                </div>
                                <div>{hasRowHref && !isDisabled ? <a href={href}>{cellContent}</a> : cellContent}</div>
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
                <td
                    className={classNames({
                        'cmds-td': true,
                        'cmds-td--actions': true,
                        'cmds-td--vertical-align-middle': true,
                        'cmds-td--min-height': true,
                        'cmds-td--has-custom-action-slot': customRowActionSlot,
                    })}>
                    {customRowActionSlot ? (
                        <div className="cmds-td__custom-action-slot qa-table-custom-action-slot">
                            {customRowActionSlot}
                        </div>
                    ) : null}
                    {!isActionsHidden && !isDisabled ? (
                        <div className="cmds-td__overflow-actions-menu">
                            <div className="cmds-td__overflow-actions-menu-inner">
                                <OverflowMenu id={`tr-${id}`} position="right">
                                    {actions.map((actionItem, index) => (
                                        <OverflowMenuItem
                                            key={`${id}-menu-item-${index}`}
                                            href={actionItem.href}
                                            onClick={actionItem.onClick}
                                            id={actionItem.id}
                                            isDestructiveAction={actionItem.isDestructiveAction}
                                            hasDivider={actionItem.hasDivider}
                                            iconSlot={actionItem.iconSlot}
                                            isLinkNewWindow={actionItem.isLinkNewWindow}>
                                            {actionItem.name}
                                        </OverflowMenuItem>
                                    ))}
                                </OverflowMenu>
                            </div>
                        </div>
                    ) : (
                        <div className="cmds-td__actions-hidden"></div>
                    )}
                </td>
            )}
        </tr>
    );
};

export {Tr};
