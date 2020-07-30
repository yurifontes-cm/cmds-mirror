import React from 'react';
import './LayoutFocusHeader.css';

interface LayoutFocusHeader {
    children?: React.ReactNode;
    guideSlot?: React.ReactNode;
}
const LayoutFocusHeader = ({children, guideSlot}: LayoutFocusHeader) => {
    return (
        <div className="cmds-docs-layout-focus-header">
            {guideSlot}
            <div className="cmds-docs-layout-focus-header__inner">
                {children}
            </div>
            
        </div>
    )
}

export {LayoutFocusHeader};