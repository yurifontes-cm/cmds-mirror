import React, {useEffect, useState} from 'react';
import './Sidebar.css';

interface Sidebar {
    children: React.ReactNode;
    logoSlot: React.ReactNode;
}
const Sidebar = ({children, logoSlot}: Sidebar) => {
    return (
        <div className="cmds-docs-sidebar">
            <div className="cmds-docs-sidebar__logo">{logoSlot}</div>

            <div className="cmds-docs-sidebar__menus">{children}</div>
        </div>
    );
};

export {Sidebar};
