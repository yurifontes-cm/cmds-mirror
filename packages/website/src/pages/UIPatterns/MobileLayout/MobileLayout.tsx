import React from 'react';

interface MobileLayout {
    children?: React.ReactNode;
}

const MobileLayout = ({children}: MobileLayout) => {
    return (
        <div className="cmds-docs-cm-mobile-layout">
            {children}
        </div>
    );
};

export {MobileLayout};
