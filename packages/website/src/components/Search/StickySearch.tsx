import React from 'react';
import './StickySearch.css';

interface StickySearch {
    children: React.ReactNode;
}

const StickySearch = ({children}: StickySearch) => {
    return (
        <div className="cmds-docs-sticky-search">
            {children}
        </div>
    )
}

export {StickySearch}