import React from 'react';
import {GlobalSearchResultGroup} from './GlobalSearchResultGroup';
import {GlobalSearchResultItem} from './GlobalSearchResultItem';
import './GlobalSearchSuggestions.scss';

const prefix = IS_PUBLIC ? `/frontend/#` : '/#';

const privateList = ['helpers'];

const componentsArray = [
    {
        name: 'dialog',
        id: 'dialog',
        displayText: 'Dialog',
        identifier: `/components/dialog`,
    },
    {
        name: 'table',
        id: 'table',
        displayText: 'Table',
        identifier: `/components/table`,
    },
    {
        name: 'tooltip',
        id: 'tooltip',
        displayText: 'Tooltip',
        identifier: `/components/tooltip`,
    },
    {
        name: 'icon',
        id: 'icon',
        displayText: 'Icon',
        identifier: `/components/icon`,
    },
];

const pagesArray = [
    {
        name: 'dates-times',
        id: 'dates-times',
        displayText: 'Dates and times',
        identifier: `/writing/dates-and-times`,
    },
    {
        name: 'variables',
        id: 'variables',
        displayText: 'Variables',
        identifier: `/foundation/variables`,
    },
    {
        name: 'css-library',
        id: 'css-library',
        displayText: 'CSS Library',
        identifier: `/foundation/css-library`,
    },
    {
        name: 'helpers',
        id: 'helpers',
        displayText: 'Helpers',
        identifier: `/foundation/helpers`,
    },
].filter((page) => !privateList.includes(page.id));


interface GlobalSearchSuggestionsProps {
    onClose: () => void;
    onKeyDown: (event?: React.KeyboardEvent) => void;
}

const GlobalSearchSuggestions = ({onClose, onKeyDown}: GlobalSearchSuggestionsProps) => {
    return (
        <div className="cmds-docs-global-search-suggestions">
            <div className="cmds-docs-global-search-suggestions__text">Here are some useful pages in CMDS:</div>
            <GlobalSearchResultGroup heading="Components">
                {componentsArray.map((componentItem) => {
                    return (
                        <GlobalSearchResultItem
                            key={componentItem.id}
                            id={componentItem.id}
                            onKeyDown={onKeyDown}
                            onClick={() => {
                                window.location.assign(`${prefix}${componentItem.identifier}`);
                                onClose();
                            }}>
                            {componentItem.displayText}
                        </GlobalSearchResultItem>
                    );
                })}
            </GlobalSearchResultGroup>
            <GlobalSearchResultGroup heading="Pages">
                {pagesArray.map((pageItem) => {
                    return (
                        <GlobalSearchResultItem
                            key={pageItem.id}
                            id={pageItem.id}
                            onKeyDown={onKeyDown}
                            onClick={() => {
                                window.location.assign(`${prefix}${pageItem.identifier}`);
                                onClose();
                            }}>
                            {pageItem.displayText}
                        </GlobalSearchResultItem>
                    );
                })}
            </GlobalSearchResultGroup>
        </div>
    );
};

export {GlobalSearchSuggestions};
