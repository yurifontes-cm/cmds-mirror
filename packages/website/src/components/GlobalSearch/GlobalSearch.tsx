import React, {useState, useEffect, useRef} from 'react';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import {browseComponentsData} from '../../data/browseComponentsData';
import {docsCustomPropsByName} from '../../data/docsCustomPropsByName';
import {customPropsData} from '../../data/customPropsData';
import {cssLibData} from '../../pages/Foundation/CSSLibrary/CssData';
import {pageSearchTerms} from '../../pages/pageSearchTerms';
import {UIPatternSearchTerms} from '../../pages/UIPatterns/UIPatternSearchTerms';
import {GlobalSearchResultGroup} from './GlobalSearchResultGroup';
import {GlobalSearchResultItem} from './GlobalSearchResultItem';
import {GlobalSearchSuggestions} from './GlobalSearchSuggestions';
import {GlobalSearchForm} from './GlobalSearchForm';
import {publicComponentFilter} from '../../utils';
import './GlobalSearch.scss';

import {
    focusFirstElement,
    focusFirstLetterElement,
    focusNextElementInList,
    focusPreviousElementInList,
    getFocusableElements,
} from './focusUtils';

import {normalizeString, createContainsString} from './searchUtils';

import {
    color as variableColours,
    animation as variableAnimation,
    easing as variableAnimationEasing,
    timing as variableAnimationTiming,
    spacing as variableSpacing,
    layers as variableLayering,
    opacity as variableOpacity,
    border as variableBorder,
    font as variableFont,
    fontFamily as variableFontFamily,
    fontWeight as variableFontWeight,
    fontSize as variableFontSize,
    globalTokens,
} from '@cmds/css-internal';

const componentsRoot = IS_PUBLIC ? `/frontend/#/components` : `/#/components`;
const foundationRoot = IS_PUBLIC ? `/frontend/#/foundation` : `/#/foundation`;
const overviewRoot = IS_PUBLIC ? `/frontend/#/overview` : `/#/overview`;
const pagesRoot = IS_PUBLIC ? `/frontend/#` : `/#`;

const specialKeywords = ['technical', 'design', 'examples'];

interface GlobalSearchProps {
    isGlobalSearchActive: boolean;
    setGlobalSearchActive: (isActive: boolean) => void;
}
const GlobalSearch = ({isGlobalSearchActive, setGlobalSearchActive}) => {
    const inputRef = useRef(null);

    const resultPanelRef = useRef(null);

    const clearButtonRef = useRef(null);

    // const [isGlobalSearchActive, setGlobalSearchActive] = useState(false);

    const [searchTerm, setSearchTerm] = useState('');

    const [outputValue, setOutputValue] = useState([]);

    const allVariableValues = [
        globalTokens,
        variableColours.reduce((acc: any, curr: any) => {
            // check if current id is in the existing objects
            return acc.some((existing: any) => {
                return existing.id === curr.id;
            })
                ? acc
                : [...acc, curr];
        }, []),
        variableAnimationEasing,
        variableAnimationTiming,
        variableBorder,
        variableFont,
        variableFontFamily,
        variableFontSize,
        variableFontWeight,
        variableLayering,
        variableSpacing,
        variableOpacity,
    ]

        .flat()
        .map((singleItem) => {
            return {
                ...singleItem,
                displayText: singleItem.id,
                identifier: singleItem.id,
                searchType: 'tokens',
            };
        })
        .filter((variable) => {
            return !variable.hidden;
        });

    const cssLibraryValues = cssLibData.map((libDataItem) => {
        return {
            ...libDataItem,
            displayText: libDataItem.name,
            identifier: libDataItem.name,
            searchType: 'library',
        };
    });

    const filteredComponents = browseComponentsData
        .filter((componentItem) => {
            // exclude card layout for now
            return !['CardLayout', 'Modal', ...(!IS_PUBLIC ? [] : publicComponentFilter)].includes(componentItem.label);
        })
        .map((componentItem) => {
            return {
                ...componentItem,
                displayText: componentItem.label,
                identifier: componentItem.value,
                searchType: 'components',
            };
        });

    const componentValues = filteredComponents;

    // class values will appear here
    const allValues = [
        ...UIPatternSearchTerms,
        ...cssLibraryValues,
        ...componentValues,
        ...pageSearchTerms,
        ...customPropsData,
        ...allVariableValues,
    ];

    const clearValues = () => {
        setSearchTerm('');
        setOutputValue([]);
    };

    const lookUpTerm = (searchWord: string) => {
        const valuesMatching = allValues.filter((el) => {
            const {
                label = '',
                name,
                value,
                id,
                aliasIds = [],
                keywords,
                items,
                searchType,
                actualvalue = '',
                componentName,
            } = el;

            const keywordsString = createContainsString(keywords);

            if (searchType === 'components') {
                const hasLabelMatch = label.toLowerCase().includes(searchWord);

                return (
                    hasLabelMatch ||
                    (keywordsString && keywordsString.toLowerCase().includes(searchWord)) ||
                    normalizeString(searchType).includes(searchWord)
                );
            }

            if (searchType === 'custom-props') {
                return (
                    normalizeString(name).includes(searchWord) || normalizeString(componentName).includes(searchWord)
                );
            }

            if (searchType === 'library') {
                const names = items.reduce((acc, curr) => {
                    return `${acc} ${curr.name}`;
                }, '');

                return (
                    normalizeString(name).includes(searchWord) ||
                    normalizeString(names).includes(searchWord) ||
                    normalizeString(keywordsString).includes(searchWord) ||
                    normalizeString(searchType).includes(searchWord)
                );
            }

            if (searchType === 'pages' || searchType === 'patterns') {
                return (
                    normalizeString(id).includes(searchWord) ||
                    normalizeString(name).includes(searchWord) ||
                    normalizeString(keywordsString).includes(searchWord) ||
                    normalizeString(searchType).includes(searchWord)
                );
            }

            if (searchType === 'tokens') {
                const aliasIdAggregate = createContainsString(aliasIds);

                return (
                    normalizeString(value || '').includes(searchWord) ||
                    normalizeString(actualvalue || '').includes(searchWord) ||
                    normalizeString(id || '').includes(searchWord) ||
                    (aliasIdAggregate && normalizeString(aliasIdAggregate).includes(searchWord)) ||
                    (keywords && keywordsString && (keywordsString as any).includes(searchWord)) ||
                    normalizeString(searchType).includes(searchWord)
                );
            }

            return false;
        });

        const allMatching = valuesMatching;

        return allMatching;
    };

    const searchValues = (searchString: string) => {
        // i put in a string, and its the value
        // or I put in a value and its the id.

        // dont return values if the search is less than 1 characters
        if (searchString.length < 1) {
            return [];
        }

        /**
         * if the searchstring has spaces go down a path
         *
         * 'Overflow menu'
         * // check if there are any results with the exact match
         * // if there are not, check if the first word matches anything
         * // if there is a match, check if the next word matches
         */

        const normalizedSearchString = normalizeString(searchString);

        const searchTermArray = normalizedSearchString.split(' ').filter((term) => {
            const isSpecialKeyword = specialKeywords.find((specialKeyword) => {
                return specialKeyword.includes(term);
            });

            return !isSpecialKeyword;
        });

        const multiSearchMatch = searchTermArray.map((singleWord) => {
            return lookUpTerm(singleWord);
        });

        const hasAllMatches = multiSearchMatch.every((searchMatch) => {
            return searchMatch.length > 0;
        });

        if (hasAllMatches) {
            const [firstArray] = multiSearchMatch;

            const appearsInAllArrays = firstArray.filter((result) => {
                return multiSearchMatch.every((searchGroup) => {
                    return searchGroup.find((resultItem) => {
                        return resultItem.id === result.id;
                    });
                });
            });

            return appearsInAllArrays;
        }

        return [];
    };

    const closeControlMenu = () => {
        setGlobalSearchActive(false);
    };

    useEffect(() => {
        document.addEventListener('keydown', (event) => {
            // command k/ control k activates
            const isCommandKey = event.key === 'k' || event.key === '/';

            if ((isCommandKey && event.metaKey) || (isCommandKey && event.ctrlKey)) {
                event.stopPropagation();
                event.preventDefault();
                setGlobalSearchActive(true);
            }

            if (event.key === '/') {
                event.stopPropagation();
                event.preventDefault();
                setGlobalSearchActive(true);
            }

            // escape closes
            if (event.key === 'Escape') {
                closeControlMenu();
            }
        });
    }, []);

    useEffect(() => {
        const body = document.querySelector('body');

        clearValues();

        if (isGlobalSearchActive && inputRef.current) {
            body.style.overflow = 'hidden';

            inputRef.current.focus();
        } else {
            body.style.overflow = 'auto';
        }
    }, [isGlobalSearchActive]);

    const findBestMatch = (output: any) => {
        if (output.length === 1) {
            return output[0];
        }

        const bestMatch = output.find((value) => {
            const {label, id, name, searchType} = value;

            if (searchType === 'library') {
                return false;
            }

            const searchTermFilteredSpecialKeywords = searchTerm
                .split(' ')
                .filter((term) => {
                    return !specialKeywords.includes(term);
                })
                .join();

            const normalizedSearchString = normalizeString(searchTermFilteredSpecialKeywords);

            return (
                normalizeString(label) === normalizedSearchString ||
                normalizeString(name) === normalizedSearchString ||
                normalizeString(id) === normalizedSearchString
            );
        });

        return bestMatch;
    };

    const getNavigateString = (searchType, identifier) => {



        switch (searchType) {
            case 'components': {
                const searchTermSplit = searchTerm.trim().split(' ');

                const [lastSearchTermElement] = searchTermSplit.slice(-1);

                const hasSpecialKeywordInSearchTerm = specialKeywords.includes(lastSearchTermElement);

                const componentLocation = hasSpecialKeywordInSearchTerm
                    ? `${componentsRoot}/${identifier}/${lastSearchTermElement}`
                    : `${componentsRoot}/${identifier}`;

                return componentLocation;
            }
            case 'custom-props': {
                return `${componentsRoot}/${identifier}/technical/custom-props`;
            }
            case 'library': {
                return `${overviewRoot}/css-library?search=${identifier}`;
            }
            case 'tokens': {
                return `${foundationRoot}/tokens?search=${identifier}`;
            }
            case 'pages': {
                return `${pagesRoot}${identifier}`;
            }
            case 'patterns': {
                return `${pagesRoot}${identifier}`;
            }
            default: {
                return undefined;
            }
        }
    };

    const onButtonKeyDown = (event: React.KeyboardEvent) => {
        const resultsPanel = resultPanelRef.current;

        focusFirstLetterElement(resultsPanel, event.key);

        switch (event.key) {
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

                if (event.shiftKey) {
                    inputRef.current.focus();
                } else {
                    clearButtonRef.current.focus();
                }

                break;
            }
            default: {
                break;
            }
        }
    };

    const onSearchKeydown = (event: React.KeyboardEvent) => {
        if (event.key === 'Tab' && event.shiftKey) {
            event.preventDefault();

            const clearButton = clearButtonRef.current;

            clearButton.focus();
        }

        if ((event.key === 'Tab' && !event.shiftKey) || event.key === 'ArrowDown') {
            event.preventDefault();

            const resultsPanel = resultPanelRef.current;
            const clearButton = clearButtonRef.current;

            if (resultsPanel) {
                focusFirstElement(resultsPanel);
            } else {
                clearButton.focus();
            }
        }

        if (event.key === 'Enter') {
            // enter with min 3 characters
            // enter with no results does nothing

            // find exact match, if you can't find an exact match, take the first one
            const navigationItem = findBestMatch(outputValue);

            if (!navigationItem) {
                return;
            }

            const {searchType, id, name, identifier} = navigationItem;

            switch (searchType) {
                case 'components': {
                    const searchTermSplit = searchTerm.trim().split(' ');

                    const [lastSearchTermElement] = searchTermSplit.slice(-1);

                    const hasSpecialKeywordInSearchTerm = specialKeywords.includes(lastSearchTermElement);

                    const componentLocation = hasSpecialKeywordInSearchTerm
                        ? `${componentsRoot}/${identifier}/${lastSearchTermElement}`
                        : `${componentsRoot}/${identifier}`;

                    window.location.assign(componentLocation);
                    closeControlMenu();
                    return;
                }
                case 'library': {
                    window.location.assign(`${overviewRoot}/css-library?search=${name}`);
                    closeControlMenu();
                    break;
                }
                case 'tokens': {
                    window.location.assign(`${foundationRoot}/tokens?search=${id}`);
                    closeControlMenu();
                    break;
                }
                case 'pages': {
                    window.location.assign(`${pagesRoot}${identifier}`);
                    closeControlMenu();
                    break;
                }
                case 'patterns': {
                    window.location.assign(`${pagesRoot}${identifier}`);
                    closeControlMenu();
                    break;
                }
                case 'custom-props': {
                    window.location.assign(`${componentsRoot}/${identifier}/technical/custom-props`);
                    closeControlMenu();
                    return;
                }
                default: {
                    return;
                }
            }
        }
    };

    const onClearButtonKeyDown = (event: React.KeyboardEvent) => {
        switch (event.key) {
            case 'Enter': {
                clearValues();
                inputRef.current.focus();
            }
            case 'Tab': {
                event.preventDefault();

                const resultsPanel = resultPanelRef.current;

                if (event.shiftKey && resultsPanel) {
                    focusFirstElement(resultsPanel);
                } else {
                    inputRef.current.focus();
                }
            }
            default: {
                break;
            }
        }
    };

    const outputVariables = outputValue.filter((outputItem) => outputItem.searchType === 'tokens');
    const outputComponents = outputValue.filter((outputItem) => outputItem.searchType === 'components');
    const outputLibrary = outputValue.filter((outputItem) => outputItem.searchType === 'library');
    const outputPages = outputValue.filter((outputItem) => outputItem.searchType === 'pages');
    const outputPatterns = outputValue.filter((outputItem) => outputItem.searchType === 'patterns');
    const outputCustomProps = outputValue.filter((outputItem) => outputItem.searchType === 'custom-props');

    const closestMatch = findBestMatch(outputValue);

    const variableTypeMapToWord = {
        'global-token': 'Token',
        color: 'Color',
        font: 'Font',
        spacing: 'Spacing',
    };

    const searchTypeToWord = {
        'custom-props': 'Custom properties',
        library: 'CSS Library',
        components: 'Component',
        pages: 'Page',
        variables: 'Variable',
        patterns: 'Pattern',
    };

    const showNoResults = outputValue.length === 0 && searchTerm;

    return isGlobalSearchActive ? (
        <div className="cmds-docs-global-search">
            <div className="cmds-docs-global-search__position">
                <ReactClickOutside
                    id="global-search"
                    callback={() => {
                        setGlobalSearchActive(false);
                    }}>
                    <div className="cmds-docs-global-search__panel">
                        <GlobalSearchForm
                            inputRef={inputRef}
                            onInputKeydown={onSearchKeydown}
                            value={searchTerm}
                            onInputChange={(event) => {
                                const {currentTarget} = event;

                                const {value} = currentTarget;

                                setSearchTerm(value);

                                const valuesFound = searchValues(value);

                                setOutputValue(valuesFound as any);
                            }}
                            clearButtonRef={clearButtonRef}
                            onClearButtonKeyDown={onClearButtonKeyDown}
                            onClearButtonClick={() => {
                                clearValues();
                            }}
                        />
                        {!searchTerm && (
                            <div ref={resultPanelRef}>
                                <GlobalSearchSuggestions onClose={closeControlMenu} onKeyDown={onButtonKeyDown} />
                            </div>
                        )}
                        {outputValue.length > 0 && (
                            <div className="cmds-docs-global-search__results" ref={resultPanelRef}>
                                {closestMatch !== undefined ? (
                                    <GlobalSearchResultGroup heading="Closest match">
                                        <GlobalSearchResultItem
                                            key="closest-match"
                                            id="closest-match"
                                            onKeyDown={onButtonKeyDown}
                                            onClick={() => {
                                                window.location.assign(
                                                    getNavigateString(closestMatch.searchType, closestMatch.identifier)
                                                );
                                                closeControlMenu();
                                            }}>
                                            <div className="cmds-docs-global-search-result-item__button-inner cmds-g-layout-pinned">
                                                <span>{closestMatch.displayText}</span>
                                                {searchTypeToWord[closestMatch.searchType] ? (
                                                    <span className="cmds-docs-global-search-result-item__button-inner-type">
                                                        {searchTypeToWord[closestMatch.searchType]}
                                                    </span>
                                                ) : null}
                                            </div>
                                        </GlobalSearchResultItem>
                                    </GlobalSearchResultGroup>
                                ) : null}
                                {outputComponents.length > 0 ? (
                                    <GlobalSearchResultGroup heading="Components">
                                        {outputComponents.map(({label, identifier}, index) => {
                                            const searchTermSplit = searchTerm.trim().split(' ');

                                            const [lastSearchTermElement] = searchTermSplit.slice(-1);

                                            const hasSpecialKeywordInSearchTerm = specialKeywords.includes(
                                                lastSearchTermElement
                                            );

                                            const componentLocation = hasSpecialKeywordInSearchTerm
                                                ? `${componentsRoot}/${identifier}/${lastSearchTermElement}`
                                                : `${componentsRoot}/${identifier}`;

                                            return (
                                                <GlobalSearchResultItem
                                                    key={`${label}-${index}`}
                                                    id={label}
                                                    onKeyDown={onButtonKeyDown}
                                                    onClick={() => {
                                                        window.location.assign(componentLocation);
                                                        closeControlMenu();
                                                    }}>
                                                    {label}
                                                </GlobalSearchResultItem>
                                            );
                                        })}
                                    </GlobalSearchResultGroup>
                                ) : null}
                                {outputCustomProps.length > 0 ? (
                                    <GlobalSearchResultGroup heading="CSS custom properties">
                                        {outputCustomProps.map(({displayText, identifier}, index) => {
                                            return (
                                                <GlobalSearchResultItem
                                                    key={`${displayText}-${index}`}
                                                    id={displayText}
                                                    onKeyDown={onButtonKeyDown}
                                                    onClick={() => {
                                                        window.location.assign(
                                                            `${componentsRoot}/${identifier}/technical/custom-props`
                                                        );
                                                        closeControlMenu();
                                                    }}>
                                                    {displayText}
                                                </GlobalSearchResultItem>
                                            );
                                        })}
                                    </GlobalSearchResultGroup>
                                ) : null}
                                {outputLibrary.length > 0 ? (
                                    <GlobalSearchResultGroup heading="Library">
                                        {outputLibrary.map(({items}) => {
                                            return (
                                                <React.Fragment>
                                                    {items.map((item, index) => {
                                                        return (
                                                            <GlobalSearchResultItem
                                                                key={`${item.id}-${index}`}
                                                                id={item.id}
                                                                onKeyDown={onButtonKeyDown}
                                                                onClick={() => {
                                                                    window.location.assign(
                                                                        `${overviewRoot}/css-library?search=${item.name}`
                                                                    );
                                                                    closeControlMenu();
                                                                }}>
                                                                {item.name}
                                                            </GlobalSearchResultItem>
                                                        );
                                                    })}
                                                </React.Fragment>
                                            );
                                        })}
                                    </GlobalSearchResultGroup>
                                ) : null}
                                {outputPages.length > 0 ? (
                                    <GlobalSearchResultGroup heading="Pages">
                                        {outputPages.map(({id, identifier, displayText}, index) => {
                                            return (
                                                <GlobalSearchResultItem
                                                    key={`${id}-${index}`}
                                                    id={id}
                                                    onKeyDown={onButtonKeyDown}
                                                    onClick={() => {
                                                        window.location.assign(`${pagesRoot}${identifier}`);
                                                        closeControlMenu();
                                                    }}>
                                                    {displayText}
                                                </GlobalSearchResultItem>
                                            );
                                        })}
                                    </GlobalSearchResultGroup>
                                ) : null}
                                {outputPatterns.length > 0 ? (
                                    <GlobalSearchResultGroup heading="Patterns">
                                        {outputPatterns.map(({id, identifier, displayText}, index) => {
                                            return (
                                                <GlobalSearchResultItem
                                                    key={`${id}-${index}`}
                                                    id={id}
                                                    onKeyDown={onButtonKeyDown}
                                                    onClick={() => {
                                                        window.location.assign(`${pagesRoot}${identifier}`);
                                                        closeControlMenu();
                                                    }}>
                                                    {displayText}
                                                </GlobalSearchResultItem>
                                            );
                                        })}
                                    </GlobalSearchResultGroup>
                                ) : null}
                                {outputVariables.length > 0 ? (
                                    <GlobalSearchResultGroup heading="Tokens">
                                        {outputVariables.map(({type, id}, index) => {
                                            return (
                                                <GlobalSearchResultItem
                                                    key={`${id}-${index}`}
                                                    id={id}
                                                    onKeyDown={onButtonKeyDown}
                                                    onClick={() => {
                                                        window.location.assign(`${foundationRoot}/tokens?search=${id}`);
                                                        closeControlMenu();
                                                    }}>
                                                    <div className="cmds-docs-global-search-result-item__button-inner cmds-g-layout-pinned">
                                                        <span>{id}</span>
                                                        <span className="cmds-docs-global-search-result-item__button-inner-type">
                                                            {variableTypeMapToWord[type]}
                                                        </span>
                                                    </div>
                                                </GlobalSearchResultItem>
                                            );
                                        })}
                                    </GlobalSearchResultGroup>
                                ) : null}
                            </div>
                        )}
                        {showNoResults && (
                            <div className="cmds-docs-global-search__results">
                                <div className="cmds-docs-global-search__results-message">
                                    No results matched your search for {searchTerm}
                                </div>
                            </div>
                        )}
                    </div>
                </ReactClickOutside>
            </div>
        </div>
    ) : (
        <React.Fragment />
    );
};

export {GlobalSearch};
