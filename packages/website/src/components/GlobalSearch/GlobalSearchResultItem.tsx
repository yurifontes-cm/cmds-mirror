import React, {useState, useEffect, useRef} from 'react';
import './GlobalSearchResultItem.scss';

interface GlobalSearchResultItemProps {
    id: string;
    key: string;
    onClick: () => void;
    onKeyDown: (event?: React.KeyboardEvent) => void;
    children: React.ReactNode;
}

const GlobalSearchResultItem = ({
    id,
    key,
    onClick,
    onKeyDown,
    children,
}: GlobalSearchResultItemProps) => {
    return (
        <li key={id} className="cmds-docs-global-search-result-item">
            <button
                onKeyDown={onKeyDown}
                tabIndex={-1}
                className="cmds-docs-global-search-result-item__button"
                type="button"
                onClick={onClick}
            >
                {children}
                <span className="cmds-docs-global-search-result-item__action-text">
                    Jump to
                </span>
            </button>
        </li>
    );
}

export {GlobalSearchResultItem};