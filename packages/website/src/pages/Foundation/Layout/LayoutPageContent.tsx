import React, {useEffect, useState} from 'react';
import './LayoutPageContent.css';

interface LayoutPageContent {
    children?: React.ReactNode;
    guideSlot?: React.ReactNode;
}
const LayoutPageContent = ({children, guideSlot}: LayoutPageContent) => {
    return (
        <div className="cmds-docs-layout-example__page-content" style={{position: 'relative'}}>
            {guideSlot}
            <div style={{display: 'flex', background: 'cyan', width: '100%'}}>{children}</div>
        </div>
    );
};

export {LayoutPageContent};
