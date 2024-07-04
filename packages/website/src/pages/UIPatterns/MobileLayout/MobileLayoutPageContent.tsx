import React, {useEffect, useState} from 'react';

interface MobileLayoutPageContent {
    children?: React.ReactNode;
    guideSlot?: React.ReactNode;
}

const MobileLayoutPageContent = ({children, guideSlot}: MobileLayoutPageContent) => {
    return (
        <div className="cmds-docs-layout-example__page-content">
            {guideSlot}
            <div className="cmds-docs-layout-example__page-content-inner">{children}</div>
        </div>
    );
};

export {MobileLayoutPageContent};
