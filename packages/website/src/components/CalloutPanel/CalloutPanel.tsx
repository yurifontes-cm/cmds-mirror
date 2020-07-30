import React from 'react';
import './CalloutPanel.css';

interface CalloutPanel {
    children: React.ReactNode;
}
const CalloutPanel = ({children}: CalloutPanel) => {
 
    return (
        <div className="cmds-docs-callout-panel">
            {children}
        </div>);
}

export {CalloutPanel};