import React, {useEffect, useState} from 'react';

interface LayoutCmNavigation {
    children?: React.ReactNode;
}

const LayoutCmNavigation = ({children}: LayoutCmNavigation) => {
    return (
        <div
            className="cmds-docs-layout-example__cm-navigation"
            style={{background: 'var(--cmds-docs-color-text-heavy)', height: '50px', width: '100%'}}>
            {children}
        </div>
    );
};

export {LayoutCmNavigation};
