import React, {useEffect, useState} from 'react';

interface LayoutCmNavigation {
    children?: React.ReactNode;
}

const LayoutCmNavigation = ({children}: LayoutCmNavigation) => {
    return (
        <div
            className="cmds-docs-layout-example__cm-navigation">
            {children}
        </div>
    );
};

export {LayoutCmNavigation};
