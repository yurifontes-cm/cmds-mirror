import React from 'react';
import './SearchFilter.scss';

interface SearchFilterProps {
    onChange: (event: React.FormEvent<HTMLInputElement>) => void;
    filterText?: string;
    results: number;
    autoFocus: boolean;
}

const SearchFilter = ({onChange, filterText, results, autoFocus}: SearchFilterProps) => (
    <div className="cmds-header__search-filter">
        <div className="cmds-header__search-filter-inner">
            <label className="cmds-header__search-label h-hide-visually" htmlFor="client-switcher-filter">
                Filter the client list; use the up and down arrow keys to navigate
            </label>
            <input
                aria-autocomplete="list"
                autoComplete="off"
                className="cmds-header__search-input qa-search-filter"
                onChange={onChange}
                placeholder="Search for a client"
                tabIndex={-1}
                type="search"
                value={filterText || ''}
                autoFocus={autoFocus}
            />
            <strong aria-live="polite" className="h-hide-visually" role="status">
                {results} results are available.
            </strong>
            <span className="cmds-header__search-icon" />
        </div>
    </div>
);

export {SearchFilter};
