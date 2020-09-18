import React from 'react';

import {NavLink} from 'react-router-dom';

interface SidebarItemsProps {
    categoryItems: {
        to: string;
        title: string;
    }[];
    isExpanded?: boolean;
}

const SidebarItems = ({categoryItems, isExpanded}: SidebarItemsProps) => {
    return (
        <ul className="cmds-docs-sidebar__link-group">
            {categoryItems.map((item, index) => {
                return (
                    <li key={item.to}>
                        <NavLink
                            to={item.to}
                            tabIndex={isExpanded ? undefined : -1}
                            activeClassName="is-active"
                            className="cmds-docs-sidebar__link">
                            {item.title}
                        </NavLink>
                    </li>
                );
            })}
        </ul>
    );
};

export {SidebarItems};
