import React, {useEffect, useState} from 'react';
import './ComponentPanel.css';
import {ContentErrorBoundary} from '../../components/ContentErrorBoundary';

interface ComponentPanelProps {
    children: React.ReactNode;
}

const ComponentPanel = ({children}: ComponentPanelProps) => {
    return (
        <div className="cmds-docs-component-panel">
            <ContentErrorBoundary>{children}</ContentErrorBoundary>
        </div>
    );
};

export {ComponentPanel};
