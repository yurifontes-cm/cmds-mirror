import React, {useEffect, useState} from 'react';
import './MobileLayoutPageWrapper.css';
interface MobileLayoutPageWrapper {
    children?: React.ReactNode;
    guideSlot?: React.ReactNode;
}

const MobileLayoutPageWrapper = ({children, guideSlot}: MobileLayoutPageWrapper) => {
    return (
        <div className="cmds-docs--mobile-layout-page-wrapper">
            {guideSlot}
            <div className="cmds-docs--mobile-layout-page-wrapper__inner">{children}</div>
        </div>
    );
};

export {MobileLayoutPageWrapper};
