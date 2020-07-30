import React, {useEffect, useState} from 'react';
import {NavLink} from 'react-router-dom';
import {Expander} from '../Expander';
import {useLocation} from 'react-router-dom';

interface SidebarCategory {
    categoryId: string;
    onOpen: () => void;
    title: string;
    categoryItems: any[];
}
const SidebarCategory = ({categoryId, onOpen, title, categoryItems}: SidebarCategory) => {
    const location = useLocation();
    const pathsplit = location.pathname.split('/');

    const [pathInfo] = pathsplit.slice(1);

    return (
        <div className="cmds-docs-sidebar__category">
            <Expander
                isActive={categoryId === pathInfo}
                triggerSlot={
                    <button className="cmds-docs-sidebar__link-primary" type="button">
                        {title}
                    </button>
                }>
                <ul className="cmds-docs-sidebar__link-group">
                    {categoryItems.map((item, index) => {
                        return (
                            <li key={item.to}>
                                <NavLink
                                    id={item.to}
                                    to={item.to}
                                    activeClassName="is-active"
                                    className="cmds-docs-sidebar__link">
                                    {item.title}
                                </NavLink>
                            </li>
                        );
                    })}
                </ul>
            </Expander>
        </div>
    );
};

export {SidebarCategory};
