import React from 'react';
import {GlobalSearchResultItem} from './GlobalSearchResultItem';
import './GlobalSearchSuggestions.scss';

const componentsArray = [
    {
        name: 'dialog',
        id: 'dialog',
        displayText: 'Dialog',
        identifier: '/components/dialog'
    },
    {
        name: 'table',
        id: 'table',
        displayText: 'Table',
        identifier: '/components/table'
    },
    {
        name: 'tooltip',
        id: 'tooltip',
        displayText: 'Tooltip',
        identifier: '/components/tooltip'
    },
    {
        name: 'icon',
        id: 'icon',
        displayText: 'Icon',
        identifier: '/components/icon'
    },
];

const pagesArray = [
    {
        name: 'dates-times',
        id: 'dates-times',
        displayText: 'Dates and times',
        identifier: '/writing/dates-and-times'
    },
    {
        name: 'variables',
        id: 'variables',
        displayText: 'Variables',
        identifier: '/foundation/variables'
    },
    {
        name: 'css-library',
        id: 'css-library',
        displayText: 'CSS Library',
        identifier: '/foundation/css-library'
    },
];

interface GlobalSearchSuggestionsProps {
    onClose: () => void;
    onKeyDown: (event?: React.KeyboardEvent) => void;
}

const GlobalSearchSuggestions = ({onClose, onKeyDown}: GlobalSearchSuggestionsProps) => {
    return (
        <div className="cmds-docs-global-search-suggestions">
            <div className="cmds-docs-global-search-suggestions__text">Here are some useful pages in CMDS:</div>
            <div className="cmds-docs-global-search__result-category">
                <h3 className="cmds-docs-global-search__result-category-heading">Components</h3>
                <ul>
                    {componentsArray.map((componentItem) => {
                        return (
                            <GlobalSearchResultItem
                                key={componentItem.id}
                                id={componentItem.id}
                                onKeyDown={onKeyDown}
                                onClick={() => {
                                    window.location.assign(`/#${componentItem.identifier}`);
                                    onClose();
                                }}
                            >
                                {componentItem.displayText}
                            </GlobalSearchResultItem>
                        );
                    })}
                </ul>
            </div>
            <div className="cmds-docs-global-search__result-category">
                <h3 className="cmds-docs-global-search__result-category-heading">Pages</h3>
                <ul>
                    {pagesArray.map((pageItem) => {
                        return (
                            <GlobalSearchResultItem
                                key={pageItem.id}
                                id={pageItem.id}
                                onKeyDown={onKeyDown}
                                onClick={() => {
                                    window.location.assign(`/#${pageItem.identifier}`);
                                    onClose();
                                }}
                            >
                                {pageItem.displayText}
                            </GlobalSearchResultItem>
                        );
                    })}
                </ul>
            </div>
        </div>
    );
}

export {GlobalSearchSuggestions};