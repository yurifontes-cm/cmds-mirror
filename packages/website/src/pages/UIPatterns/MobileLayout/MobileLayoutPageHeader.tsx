import React, {useEffect, useState} from 'react';
import './MobileLayoutPageHeader.css';

interface MobileLayoutPageHeader {
    children?: React.ReactNode;
    guideSlot?: React.ReactNode;
}

const MobileLayoutPageHeader = ({children, guideSlot}: LayoutPageHeader) => {
    return (
        <div className="cmds-docs-mobile-layout-page-header">
            {guideSlot}
            <div className="cmds-docs-mobile-layout-page-header__inner">{children}</div>
        </div>
    );
};

export {MobileLayoutPageHeader};
