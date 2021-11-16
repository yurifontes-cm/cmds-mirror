import React from 'react';
import './GlobalSearchResultGroup.scss';

interface GlobalSearchResultGroupProps {
    heading: string;
    children: React.ReactNode;
}

const GlobalSearchResultGroup = ({
    heading,
    children,
}: GlobalSearchResultGroupProps) => {
    return (
        <div className="cmds-docs-global-search-result-group">
            <h3 className="cmds-docs-global-search-result-group__heading">{heading}</h3>
            <ul>
                {children}
            </ul>
        </div>
    );
}

export {GlobalSearchResultGroup};