import React, {useEffect, useState} from 'react';
import classNames from 'classnames';
import {Divider} from '@cmds/divider';
import './OverflowMenuItem.scss';

export interface OverflowMenuItemProps {
    /**
     * Contents of the menu item.
     */
    children: string;
    /**
     * Allows a CSS class to be applied to the component.
     */
    className?: string;
    /**
     * A `href` value for the location the component links to.
     */
    href?: string;
    /**
     * Adds a divider underneath the item it is applied to.
     */
    hasDivider?: boolean;
    /**
     * Allows you to add an icon to the left of the component’s text.
     */
    iconSlot?: React.ReactNode;
    /**
     * Signals if the menu item is disabled.
     */
    isDisabled?: boolean;
    /**
     * Signals if the link (`href`) should open in a new tab/window.
     */
    isLinkNewWindow?: boolean;
    /**
     * The identifier for the parent component. Used to generate a qa-hook (passed by the parent component).
     */
    parentId?: string;
    /**
     * A unique identifier for the component. Adds a qa hook.
     */
    id: string;
    /**
     * Signals if the action is a destructive action and should be highlighted.
     */
    isDestructiveAction?: boolean;
    /**
     * A function that calls when the component is clicked.
     */
    onClick?: (event: React.MouseEvent<HTMLElement>) => void;
    /**
     * A function that closes the menu.
     */
    onClose?: () => void;
}

const OverflowMenuItem = ({
    onClose = () => {},
    href,
    onClick = () => {},
    children,
    hasDivider,
    parentId,
    id,
    isDisabled,
    isLinkNewWindow,
    isDestructiveAction,
    iconSlot,
}: OverflowMenuItemProps) => {
    const handleClick = (event: React.MouseEvent<HTMLElement>) => {
        onClick(event);
        onClose();
    };

    const handleEnter = (event?: React.KeyboardEvent) => {
        event!.preventDefault();

        onClick(event as any);
        onClose();
    };

    const Tag = !href ? 'button' : 'a';

    const classList = classNames({
        'cmds-overflow-menu__item': true,
        'is-destructive': isDestructiveAction,
    });

    const classListTag = classNames({
        'cmds-overflow-menu__item-inner': true,
        'js-overflow-menu-item': true,
        [`qa-${parentId}-item-${id}`]: true,
        'is-disabled': isDisabled,
    });

    const isValidLink = href && href !== '#' && !isDisabled;

    return (
        <li className={classList} role="none">
            <Tag
                className={classListTag}
                href={isValidLink ? href : undefined}
                target={isValidLink && isLinkNewWindow ? '_blank' : '_self'}
                onClick={handleClick}
                onKeyDown={(event: React.KeyboardEvent) => {
                    if (event.key !== 'Enter') {
                        return;
                    }
                    if (href) {
                        (event.currentTarget as HTMLElement).click();
                        return;
                    }
                    if (!href) {
                        handleEnter(event);
                    }
                }}
                onKeyUp={(event: React.KeyboardEvent) => {
                    // stops spacebar from auto triggering in firefox
                    event.preventDefault();
                }}
                role="menuitem"
                tabIndex={-1}
                disabled={isDisabled && !href}
                aria-disabled={isDisabled && href ? true : undefined}>
                {iconSlot && <span className="cmds-overflow-menu__item-icon">{iconSlot}</span>}
                <span className="cmds-overflow-menu__item-text">{children}</span>
            </Tag>
            {hasDivider && <Divider />}
        </li>
    );
};

export {OverflowMenuItem};
