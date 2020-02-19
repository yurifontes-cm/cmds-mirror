import React from 'react';

interface HighlightProps {
    children: React.ReactNode;
}

const Highlight = ({children}: HighlightProps) => {
    return <mark className="c-walkthrough-highlight">{children}</mark>;
};

export {Highlight};