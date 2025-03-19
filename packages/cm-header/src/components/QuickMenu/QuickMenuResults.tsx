import React from 'react';
import classNames from 'classnames';
import {Icon, SearchIcon} from '@cmds/icon';
import {IconCreate} from './IconCreate';
import {IconLink} from './IconLink';
import {normalizeString} from './searchUtils';
import {QuickMenuResultsHeading} from './QuickMenuResultsHeading';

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
    navigationItems: any[];
    searchableItems: any[];
}

interface SearchHighlightTextProps {
    initialText: string;
    searchTerm: string;
}

const SearchHighlightText = ({initialText, searchTerm}: SearchHighlightTextProps) => {
    const normalizedText = normalizeString(initialText);
    const normalizedSearchTerm = normalizeString(searchTerm);

    if (normalizedText === undefined) {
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
                'c-quick-menu__search-highlight': true,
            })}>
            {wordStart}
            <strong>{searchTermInText}</strong>
            {wordEnd}
        </span>
    );
};

const QuickMenuResults = ({clientId, searchTerm = 'My first', navigationItems, searchableItems}: SearchResultsPanelProps) => {

    const isSearchTermEmpty = searchTerm.trim() === '';

    const SEARCH_THRESHOLD = 1;

    const isSearchWithinThreshold = searchTerm.trim().length > SEARCH_THRESHOLD;

    const keywordNavigationMatches = navigationItems.filter((navigationItem) => {
        // in reality we'd just do this off keywords
        const {displayText} = navigationItem;

        const normalizedTitle = normalizeString(displayText);

        const normalizedSearchTerm = normalizeString(searchTerm);

        // Compare campaigns includes 'campaigns'
        const titleIncludesSearchTerm = normalizedTitle.includes(normalizedSearchTerm);

        if (titleIncludesSearchTerm || normalizedTitle === normalizedSearchTerm) {
            return true;
        }
        return false;
    });

    const CREATION_TRESHOLD = 5;

    const keywordNavigationMatchsLength = keywordNavigationMatches.length;

    const remainingCreateOptions = searchTerm.length < 2 ? 5 : CREATION_TRESHOLD - keywordNavigationMatchsLength;

    const onItemClicked = (itemLink: string) => (event: React.FormEvent<HTMLButtonElement>) => {
        const {id} = event.currentTarget;

        window.location.assign(itemLink);
    };

    return (
        <div className="c-quick-menu-results">
            <div className="c-quick-menu-results__section">
                <ul>
                    {getCreatOptions(clientId)
                        .slice(0, remainingCreateOptions)
                        .map((creationOption) => {
                            return (
                                <li key={creationOption.id}>
                                    <button
                                        id={creationOption.id}
                                        type="button"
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
                            {keywordNavigationMatches.map((navigationItem) => {
                                const {displayText} = navigationItem;

                                const isExactMatch = normalizeString(displayText) === normalizeString(searchTerm).trim();

                                return (
                                    <li key={navigationItem.id}>
                                        <button
                                            id={navigationItem.id}
                                            type="button"
                                            onClick={onItemClicked(navigationItem.path)}
                                            className={classNames({
                                                'c-quick-menu-results__item': true,
                                                'is-exact-match': isExactMatch,
                                            })}>
                                            <IconLink /> <SearchHighlightText initialText={displayText} searchTerm={searchTerm} />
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
                                        id={id}
                                        type="button"
                                        onClick={onItemClicked(`${path}?${searchKey}=${encodeURIComponent(searchTerm)}`)}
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
};

export {QuickMenuResults};
