import classNames from 'classnames';
import React from 'react';

import './DropDownMenuItem.scss';

interface DropDownMenuItemProps {
    key: string;
    id: string;
    link: string;
    activeItem: string;
    qaHook: string;
    hasDivider?: boolean;
    name: string;
    role?: 'presentation';
}

const DropDownMenuItem = ({id, key, hasDivider, qaHook, link, name, activeItem, role}: DropDownMenuItemProps) => {
    return (
        <li
            className={classNames({
                'cmds-drop-down-menu-item--divider': hasDivider,
                'cmds-drop-down-menu-item': true,
            })}
            key={key}
            role={role}>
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
        </li>
    );
};

export {DropDownMenuItem};
