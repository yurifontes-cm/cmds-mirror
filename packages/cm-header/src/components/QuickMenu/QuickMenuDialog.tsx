import React, {useRef, forwardRef} from 'react';
import {QuickMenuResults} from './QuickMenuResults';
import {QuickMenuFooter} from './QuickMenuFooter';
import {QuickMenuSearchInput} from './QuickMenuSearchInput';
import {normalizeString} from './searchUtils';
import {GlobalSearchResult} from './models';
import {
    focusFirstElement,
    focusFirstLetterElement,
    focusNextElementInList,
    focusPreviousElementInList,
    getFocusableElements,
} from './focusUtils';
import {GlobalSearchType, ToGlobalSearchResult, CmGlobalPathResult} from './models';
import './QuickMenuDialog.scss';

const createKeywordMapping = (navigationItems: CmGlobalPathResult[]) => {
    // flatten all keywords in a deduped array
    const keywordsDeduped = new Set(navigationItems.map((item) => item.keywords).flat());

    const keywordMapping = Array.from(keywordsDeduped).reduce(
        (keywordDictionary: Record<string, string[]>, keyword) => {
            // map out different keywords to item ids.

            const itemIdsWithKeyword = navigationItems
                .filter((item) => item.keywords.includes(keyword))
                .map((item) => item.id);

            if (itemIdsWithKeyword.length === 0) {
                return keywordDictionary;
            }

            const keywordExistsInDictionary = Object.prototype.hasOwnProperty.call(keywordDictionary, keyword);

            const newDictionary = keywordExistsInDictionary
                ? {
                      ...keywordDictionary,
                      [keyword]: [...keywordDictionary[keyword], ...itemIdsWithKeyword],
                  }
                : {
                      ...keywordDictionary,
                      [keyword]: itemIdsWithKeyword,
                  };

            return newDictionary;
        },
        {}
    );

    return keywordMapping;
};

interface QuickMenuDialogProps {
    id: string;
    searchTerm: string;
    setSearchTerm: (searchString: string) => void;
    clientId: string;
    navigationItems: GlobalSearchResult[];
    searchableItems: GlobalSearchResult[];
}
const QuickMenuDialog = forwardRef(
    (
        {searchableItems, navigationItems, clientId, id, searchTerm, setSearchTerm}: QuickMenuDialogProps,
        ref: React.Ref<HTMLDialogElement>
    ) => {
        const inputRef = useRef(null);
        const resultsPanelRef = useRef(null);

        const clearButtonRef = useRef(null);

        const keywordMapping = createKeywordMapping(navigationItems) as Record<string, string[]>;

        const savedKeywords = Object.keys(keywordMapping);

        const possibleKeywords = savedKeywords.filter((savedKeyword) =>
            savedKeyword.includes(searchTerm.trim().toLowerCase())
        );

        // possibly might need to dedupe this
        const keywordIds = possibleKeywords.map((possibleKeyword) => keywordMapping[possibleKeyword]).flat();

        const searchTermNavigationMatches = navigationItems.filter((navigationItem) => {
            // in reality we'd just do this off keywords
            const {displayText, id: navigationItemId} = navigationItem;

            const normalizedTitle = normalizeString(displayText);

            const normalizedSearchTerm = normalizeString(searchTerm);

            // Compare campaigns includes 'campaigns'
            const titleIncludesSearchTerm = normalizedTitle.includes(normalizedSearchTerm);

            const keywordsIncludesSearchTerm = keywordIds.includes(navigationItemId);

            if (titleIncludesSearchTerm || normalizedTitle === normalizedSearchTerm || keywordsIncludesSearchTerm) {
                return true;
            }
            return false;
        });

        const onClearButtonClick = () => {
            setSearchTerm('');
        };

        const onInputChange = (event: React.FormEvent<HTMLInputElement>) => {
            setSearchTerm(event.currentTarget.value);
        };

        const onSearchKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
            const {key} = event;

            // if there's only one, and the user hits enter, navigate to that page
            if (key === 'Enter' && searchTermNavigationMatches.length === 1) {
                const [matchedResult] = searchTermNavigationMatches;
                const {path} = matchedResult;

                const navigationLink = `${path}`;

                window.location.assign(navigationLink);
            }

            // there can also be a matched result if there are more than one and the title is exact.
            if (key === 'Enter') {
                const foundResult = searchTermNavigationMatches.find((result) => {
                    return normalizeString(result.displayText) === normalizeString(searchTerm);
                });

                if (foundResult) {
                    const {path} = foundResult;

                    const navigationLink = `${path}`;

                    window.location.assign(navigationLink);
                }
            }

            if (key === 'ArrowDown') {
                event.preventDefault();

                const resultsPanel = resultsPanelRef.current;

                if (resultsPanel) {
                    focusFirstElement(resultsPanel);
                }
            }
        };

        const onResultKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
            const {key} = event;

            const resultsPanel = resultsPanelRef.current;

            if (resultsPanel) {
                focusFirstLetterElement(resultsPanel, key);
                switch (key) {
                    case 'ArrowDown': {
                        event.preventDefault();
                        focusNextElementInList(resultsPanel);
                        break;
                    }
                    case 'ArrowUp': {
                        event.preventDefault();
                        focusPreviousElementInList(resultsPanel);
                        break;
                    }
                    case 'Tab': {
                        event.preventDefault();
                        if (inputRef.current) {
                            // focus the search input
                            (inputRef.current as HTMLInputElement).focus();
                        }
                        break;
                    }
                    default: {
                        break;
                    }
                }
            }
        };

        return (
            <dialog id={id} ref={ref} className="c-quick-menu-dialog js-quick-menu-dialog qa-quick-menu-dialog">
                <QuickMenuSearchInput
                    value={searchTerm}
                    clearButtonRef={clearButtonRef}
                    onClearButtonClick={onClearButtonClick}
                    inputRef={inputRef}
                    onInputChange={onInputChange}
                    onKeyDown={onSearchKeyDown}
                />
                <QuickMenuResults
                    ref={resultsPanelRef}
                    onResultKeyDown={onResultKeyDown}
                    searchTermNavigationMatches={searchTermNavigationMatches}
                    searchableItems={searchableItems}
                    clientId={clientId}
                    searchTerm={searchTerm}
                />

                <QuickMenuFooter />
            </dialog>
        );
    }
);

export {QuickMenuDialog};
