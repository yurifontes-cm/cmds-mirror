import React, {useEffect, useState} from 'react';
import {NavLink} from 'react-router-dom';
import {Expander} from '../Expander';
import {useLocation} from 'react-router-dom';
import {SidebarItems} from './SidebarItems';

interface SidebarCategory {
    categoryId: string;
    title: string;
    categoryItems: any[];
}
const SidebarCategory = ({categoryId, title, categoryItems}: SidebarCategory) => {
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
                }
                targetSlot={<SidebarItems categoryItems={categoryItems} />}></Expander>
        </div>
    );
};

export {SidebarCategory};
