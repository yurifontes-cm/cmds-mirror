import classNames from 'classnames';
import React from 'react';

import './DropDownMenuItem.scss';

interface DropDownMenuItemProps {
    keyName: string;
    id: string;
    link: string;
    activeItem: string;
    qaHook: string;
    hasDivider?: boolean;
    name: string;
    role?: 'presentation';
    onClick?: () => void;
    onClickMenu?: () => void;
}

const DropDownMenuItem = ({
    id,
    keyName,
    hasDivider,
    qaHook,
    link,
    name,
    activeItem,
    role,
    onClick,
    onClickMenu,
}: DropDownMenuItemProps) => {
    return (
        <li
            className={classNames({
                'cmds-drop-down-menu-item--has-divider': hasDivider,
                'cmds-drop-down-menu-item': true,
                'qa-drop-down-menu-item': true,
            })}
            key={keyName}
            role={role}>
            {onClick ? (
                <button
                    onClick={() => {
                        onClick();
                        if (onClickMenu) {
                            onClickMenu();
                        }
                    }}
                    type="button"
                    className={classNames({
                        'cmds-drop-down-menu-item__link': true,
                        'is-active': id === activeItem,
                        [qaHook]: true,
                    })}>
                    {name}
                </button>
            ) : (
                <a
                    className={classNames({
                        'cmds-drop-down-menu-item__link': true,
                        'is-active': id === activeItem,
                        [qaHook]: true,
                    })}
                    href={link}
                    tabIndex={0}>
                    {name}
                </a>
            )}
        </li>
    );
};

export {DropDownMenuItem};
