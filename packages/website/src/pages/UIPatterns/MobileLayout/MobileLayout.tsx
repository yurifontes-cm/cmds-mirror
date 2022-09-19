import React from 'react';

interface MobileLayout {
    children?: React.ReactNode;
}

const MobileLayout = ({children}: MobileLayout) => {
    return (
        <div className="cmds-docs-cm-mobile-layout" style={{height: '700px', width: '365px'}}>
            {children}
        </div>
    );
};

export {MobileLayout};
