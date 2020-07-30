import React from 'react';
import './ComponentPanel.css';

interface ComponentPanelProps {
    children: React.ReactNode;
}

const ComponentPanel = ({children}: ComponentPanelProps) => {
    return (
        <div className="cmds-docs-component-panel">
            {children}
        </div>
    )
}

export {ComponentPanel};