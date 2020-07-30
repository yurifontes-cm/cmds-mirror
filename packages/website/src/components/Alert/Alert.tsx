import React from 'react';
import './Alert.css';

interface Alert {
    children: React.ReactNode;
}
const Alert = ({children}: Alert) => {
    return (
        <div className="cmds-docs-alert">
            {children}
        </div>
    )
}

export {Alert};