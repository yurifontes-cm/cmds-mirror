import React from 'react';
import './Toolbar.css'

interface ToolbarProps {
    children: React.ReactNode;
}

const Toolbar = ({children}: ToolbarProps) => {
    return (
        <div className="cmds-docs-toolbar">
            {children}
        </div>
    )
}

export {Toolbar};