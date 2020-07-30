import React from 'react';
import './LayoutCards.css';

interface LayoutCards {
    children: React.ReactNode;
}
const LayoutCards = ({children}: LayoutCards) => {
    return (
        <div className="cmds-docs-layout-cards">
            {children}
        </div>
    )
}

export {LayoutCards};