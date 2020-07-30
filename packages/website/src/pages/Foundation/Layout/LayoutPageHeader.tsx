import React from 'react';
import './LayoutPageHeader.css';

interface LayoutPageHeader {
    children?: React.ReactNode;
    guideSlot?: React.ReactNode;
}

const LayoutPageHeader = ({children, guideSlot}: LayoutPageHeader) => {
    return (
        <div className="cmds-docs-layout-example__page-header">
            {guideSlot}
            <div className="cmds-docs-layout-example__page-header-inner">
                {children}
            </div>
        </div>
    )
}

export {LayoutPageHeader};