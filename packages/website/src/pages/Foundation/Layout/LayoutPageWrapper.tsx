import React from 'react';
import './LayoutPageWrapper.css';
interface LayoutPageWrapper {
    children?: React.ReactNode;
    guideSlot?: React.ReactNode;
}

const LayoutPageWrapper = ({children, guideSlot}: LayoutPageWrapper) => {
    return (
        <div className="cmds-docs-layout-example__page-wrapper">
            {guideSlot}
            <div className="cmds-docs-layout-example__page-wrapper-inner">
                {children}
            </div>
        </div>
    )
}

export {LayoutPageWrapper};