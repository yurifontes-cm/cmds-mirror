import React, {forwardRef, useRef} from 'react';
import classNames from 'classnames';
import {SearchIcon} from '@cmds/icon';
import {IconCreate} from './IconCreate';
import {IconLink} from './IconLink';
import {normalizeString} from './searchUtils';
import {QuickMenuResultsHeading} from './QuickMenuResultsHeading';
import {GlobalSearchType, ToGlobalSearchResult, CmGlobalPathResult} from './models';

import './QuickMenuResults.scss';

const getCreatOptions = (clientId: string) => {
    const creationOptions = [
        {
            title: 'Create a campaign',
            id: 'create-campaign',
            href: `/campaigns/${clientId}/new?initiationLocation=Search`,
        },
        {
            title: 'Create a list',
            id: 'create-list',
            href: `/audience/${clientId}/lists/create/new?initiationLocation=Search`,
        },
        {
            title: 'Create a signup form',
            id: 'create-signup-form',
            href: `/audience/${clientId}/signupforms/create?initiationLocation=Search`,
        },
    ];

    return creationOptions;
};

interface SearchResultsPanelProps {
    searchTerm: string;
    clientId: string;
    searchableItems: CmGlobalPathResult[];
    searchTermNavigationMatches: CmGlobalPathResult[];
    onResultKeyDown: (event: React.KeyboardEvent<HTMLButtonElement>) => void;
}

interface SearchHighlightTextProps {
    initialText: string;
    searchTerm: string;
}

const SearchHighlightText = ({initialText, searchTerm}: SearchHighlightTextProps) => {
    const normalizedText = normalizeString(initialText);
    const normalizedSearchTerm = normalizeString(searchTerm);

    if (normalizedText === undefined || !initialText.includes(searchTerm)) {
        return <React.Fragment>{initialText}</React.Fragment>;
    }

    const startIndex = normalizedText.indexOf(normalizedSearchTerm);

    const endIndex = startIndex + searchTerm.length;

    const wordStart = initialText.slice(0, startIndex);

    const wordEnd = initialText.slice(endIndex);

    const searchTermInText = initialText.slice(startIndex, endIndex);

    return (
        <span
            className={classNames({
                'c-search-highlight': true,
            })}>
            {wordStart}
            <strong>{searchTermInText}</strong>
            {wordEnd}
        </span>
    );
};

const QuickMenuResults = forwardRef<HTMLDivElement, SearchResultsPanelProps>(
    ({clientId, searchTerm = 'My first', searchableItems, searchTermNavigationMatches, onResultKeyDown}, ref) => {
        const isSearchTermEmpty = searchTerm.trim() === '';

        const SEARCH_THRESHOLD = 1;

        const isSearchWithinThreshold = searchTerm.trim().length > SEARCH_THRESHOLD;

        const CREATION_TRESHOLD = 5;

        const searchTermNavigationMatchsLength = searchTermNavigationMatches.length;

        const remainingCreateOptions = searchTerm.length < 2 ? 5 : CREATION_TRESHOLD - searchTermNavigationMatchsLength;

        const onItemClicked = (itemLink: string) => (event: React.FormEvent<HTMLButtonElement>) => {
            const {id} = event.currentTarget;

            window.location.assign(`${itemLink}`);
        };

        return (
            <div className="c-quick-menu-results" ref={ref}>
                <div className="c-quick-menu-results__section">
                    <ul>
                        {getCreatOptions(clientId)
                            .slice(0, remainingCreateOptions)
                            .map((creationOption) => {
                                return (
                                    <li key={creationOption.id}>
                                        <button
                                            tabIndex={-1}
                                            id={creationOption.id}
                                            type="button"
                                            onKeyDown={onResultKeyDown}
                                            onClick={onItemClicked(creationOption.href)}
                                            className="c-quick-menu-results__item">
                                            <IconCreate /> {creationOption.title}
                                        </button>
                                    </li>
                                );
                            })}
                    </ul>
                    {!isSearchTermEmpty && isSearchWithinThreshold ? (
                        <div className="c-quick-menu-results__section">
                            <ul>
                                {searchTermNavigationMatches.map((navigationItem) => {
                                    const {displayText} = navigationItem;

                                    const isExactMatch =
                                        normalizeString(displayText) === normalizeString(searchTerm).trim();

                                    // TODO: migrate
                                    const isCreateLink = displayText.toLowerCase().startsWith('create');

                                    return (
                                        <li key={navigationItem.id}>
                                            <button
                                                tabIndex={-1}
                                                onKeyDown={onResultKeyDown}
                                                id={navigationItem.id}
                                                type="button"
                                                onClick={onItemClicked(navigationItem.path)}
                                                className={classNames({
                                                    'c-quick-menu-results__item': true,
                                                    'is-exact-match': isExactMatch,
                                                })}>
                                                {isCreateLink ? <IconCreate /> : <IconLink />}{' '}
                                                <SearchHighlightText
                                                    initialText={displayText}
                                                    searchTerm={searchTerm}
                                                />
                                            </button>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    ) : null}
                </div>
                {!isSearchTermEmpty && isSearchWithinThreshold ? (
                    <div className="c-quick-menu-results__section">
                        <QuickMenuResultsHeading>Search</QuickMenuResultsHeading>
                        <ul>
                            {searchableItems.map((searchItem) => {
                                const {searchKey, id, displayText, path} = searchItem;

                                return (
                                    <li key={id}>
                                        <button
                                            tabIndex={-1}
                                            id={id}
                                            onKeyDown={onResultKeyDown}
                                            type="button"
                                            onClick={onItemClicked(
                                                `${path}?${searchKey}=${encodeURIComponent(searchTerm)}`
                                            )}
                                            className="c-quick-menu-results__item">
                                            <SearchIcon size="16" /> ‘{searchTerm}’ in {displayText}
                                        </button>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                ) : null}
            </div>
        );
    }
);

export {QuickMenuResults};
