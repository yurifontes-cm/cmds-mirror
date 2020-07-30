import React from 'react';
import './LayoutExample.css';

interface LayoutExample {
    children: React.ReactNode;
}

const LayoutExample = ({children}: LayoutExample) => {
    return (
        <div className="cmds-docs-layout-example">
            {children}
        </div>
    );
}

export {LayoutExample};