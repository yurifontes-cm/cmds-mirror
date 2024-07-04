import React from 'react';

interface MobileLayoutCmNavigation {
    children?: React.ReactNode;
}

const MobileLayoutCmNavigation = ({children}: MobileLayoutCmNavigation) => {
    return (
        <div
            className="cmds-docs-cm-mobile-navigation"
            style={{background: '#2a2941', height: '50px', width: '100%'}}>
            {children}
        </div>
    );
};

export {MobileLayoutCmNavigation};
