import React from 'react';
import './Highlight.css';

interface Highlight {
    children: React.ReactNode;
}

const Highlight = ({children}: Highlight) => {
    return (
        <mark className="cmds-docs-highlight">
            {children}
        </mark>
    )
}

export {Highlight};