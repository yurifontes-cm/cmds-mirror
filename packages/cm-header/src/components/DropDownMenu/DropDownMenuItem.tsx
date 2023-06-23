import classNames from 'classnames';
import React from 'react';

import './DropDownMenuItem.scss';

interface DropDownMenuItemProps {
    keyName: string;
    id: string;
    activeItem: string;
    qaHook: string;
    hasDivider?: boolean;
    name: string;
    role?: 'presentation';
    searchFilter?: string;
}

const DropDownMenuItem = ({id, keyName, hasDivider, qaHook, name, activeItem, role, searchFilter}: DropDownMenuItemProps) => {
    const params = new URLSearchParams();

    params.append('ID', id);
    params.append('switcher', 'true');

    if (searchFilter) {
        params.append('filtered', 'true');
    }

    return (
        <li
            className={classNames({
                'cmds-drop-down-menu-item--has-divider': hasDivider,
                'cmds-drop-down-menu-item': true,
                'qa-drop-down-menu-item': true,
            })}
            key={keyName}
            role={role}>
            <a
                className={classNames({
                    'cmds-drop-down-menu-item__link': true,
                    'is-active': id === activeItem,
                    [qaHook]: true,
                })}
                href={`/?${params.toString()}`}
                tabIndex={0}>
                {name}
            </a>
        </li>
    );
};

export {DropDownMenuItem};
