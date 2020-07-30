import React from 'react';
import {Spacing} from '@cmds/spacing';
import './Sidebar.css';

interface Sidebar {
    children: React.ReactNode;
    logoSlot: React.ReactNode;
}
const Sidebar = ({children, logoSlot}: Sidebar) => {
    return (
        <div className="cmds-docs-sidebar">
            <Spacing bottom="medium">
                {logoSlot}
            </Spacing>
            
            <div className="cmds-docs-sidebar__menus">
                {children}
            </div>
        </div>
    );
}

export {Sidebar};