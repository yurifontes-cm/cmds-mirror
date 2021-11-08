import React, {useState, useEffect, useRef} from 'react';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import {Table, Tr, Th, Td} from '../Table';
import {pluralize} from '@cm-utils/pluralize';
import {Link, useHistory} from 'react-router-dom';
import {browseComponentsData} from '../../data/browseComponentsData';
import {docsCustomPropsByName} from '../../data/docsCustomPropsByName';
import {customPropsData} from '../../data/customPropsData';
import {cssLibData} from '../../pages/Foundation/CSSLibrary/CssData';
import {pageSearchTerms} from '../../pages/pageSearchTerms';
import {UIPatternSearchTerms} from '../../pages/UIPatterns/UIPatternSearchTerms';
import {GlobalSearchResultItem} from './GlobalSearchResultItem';
import './GlobalSearch.scss';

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

export const getFocusableElements = (domNode: HTMLElement) => {
    return Array.from(domNode.querySelectorAll('input, select, textarea, a:not(.is-disabled), button:not([disabled])'));
};

/**
 * Keyboard behaviour for entering a menu
 * @param domNode
 */
export const focusFirstElement = (domNode: HTMLElement) => {
    const focusableElements = getFocusableElements(domNode);

    const [firstFocusableEl] = focusableElements;

    (firstFocusableEl as HTMLElement).focus();
};

export const focusFirstLetterElement = (domNode: HTMLElement, key: string) => {
    const {activeElement} = document;

    const focusableElements = getFocusableElements(domNode);

    const currentIndex = focusableElements.findIndex((el) => el === activeElement);

    const remainingFocusableElements = focusableElements.slice(currentIndex + 1);

    const focusableTexts = remainingFocusableElements.map((item) => item.textContent!.charAt(0).toLowerCase());

    const foundFocusableIndex = focusableTexts.findIndex((element) => key === element);

    const nextIndex = foundFocusableIndex + currentIndex + 1;

    const nextFocusElement = focusableElements[nextIndex];

    (nextFocusElement as HTMLElement).focus();
};


export const focusNextElementInList = (domNode: HTMLElement) => {
    const focusableElements = getFocusableElements(domNode);

    const {activeElement} = document;

    const [firstFocusableEl] = focusableElements;

    const currentIndex = focusableElements.findIndex((el) => el === activeElement);

    if (currentIndex === focusableElements.length - 1) {
        (firstFocusableEl as HTMLElement).focus();
        return;
    }

    const nextFocusableElement = focusableElements[currentIndex + 1];

    (nextFocusableElement as HTMLElement).focus();
};

export const focusPreviousElementInList = (domNode: HTMLElement) => {
    const focusableElements = getFocusableElements(domNode);

    const {activeElement} = document;

    const currentIndex = focusableElements.findIndex((el) => el === activeElement);

    if (currentIndex === -1) {
        return;
    }

    if (currentIndex === 0) {
        const [nextFocusableElement] = focusableElements.slice(-1);

        (nextFocusableElement as HTMLElement).focus();
        return;
    }

    const nextFocusableElement = focusableElements[currentIndex - 1];

    (nextFocusableElement as HTMLElement).focus();
};



const GlobalSearch = () => {

    const history = useHistory();

    const inputRef = useRef(null);

    const resultPanelRef = useRef(null);

    const [isGlobalSearchActive, setGlobalSearchActive] = useState(false);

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
                searchType: 'variable',
            }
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
        }
    });

    const filteredComponents = browseComponentsData.filter((componentItem) => {
        // exclude card layout for now
        return !['CardLayout', 'Modal'].includes(componentItem.label);
    }).map((componentItem) => {

        return {
            ...componentItem,
            displayText: componentItem.label,
            identifier: componentItem.value,
            searchType: 'component',
        }
    });

    const componentValues = filteredComponents;

    // class values will appear here
    const allValues = [...UIPatternSearchTerms, ...cssLibraryValues, ...componentValues, ...pageSearchTerms, ...customPropsData, ...allVariableValues];

    const normalizeString = (str: string) => str && str.toLowerCase().trim();

    const createContainsString = (arr: string[]) => (arr && arr.length > 0 ? arr.join(' ') : undefined);

    const clearValues = () => {
        setSearchTerm('');
        setOutputValue([]);
    }

    const lookUpTerm = (searchWord: string) => {
        const valuesMatching = allValues.filter((el) => {
            const {label = '', name, value, id, aliasIds = [], keywords, items, searchType, actualvalue = '', componentName} = el;

            const keywordsString = createContainsString(keywords);

            if (searchType === 'component') {
                const hasLabelMatch = label.toLowerCase().includes(searchWord);

                return hasLabelMatch || (keywordsString && keywordsString.toLowerCase().includes(searchWord)) || normalizeString(searchType).includes(searchTerm);
            }

            if (searchType === 'custom-props') {
                return normalizeString(name).includes(searchWord) || normalizeString(componentName).includes(searchWord);
            }

            if (searchType === 'library') {
                const names = items.reduce((acc, curr) => {
                    return `${acc} ${curr.name}`;
                }, '');


                return (
                    normalizeString(name).includes(searchWord) ||
                    normalizeString(names).includes(searchWord) ||
                    normalizeString(keywordsString).includes(searchWord) || normalizeString(searchType).includes(searchWord)
                );
            }

            if (searchType === 'pages' || searchType === 'patterns') {


                return (
                    normalizeString(id).includes(searchWord) ||
                    normalizeString(name).includes(searchWord) ||
                    normalizeString(keywordsString).includes(searchWord) || normalizeString(searchType).includes(searchWord)
                );
            }

            if (searchType === 'variable') {
                const aliasIdAggregate = createContainsString(aliasIds);

                return (
                    normalizeString(value || '').includes(searchWord) ||
                    normalizeString(actualvalue || '').includes(searchWord) ||
                    normalizeString(id || '').includes(searchWord) ||
                    (aliasIdAggregate && normalizeString(aliasIdAggregate).includes(searchWord)) ||
                    (keywords && (keywordsString as any).includes(searchWord)) || normalizeString(searchType).includes(searchWord)
                );
            }

            return false;

        });

        const allMatching = valuesMatching;

        return allMatching;
    }

    const searchValues = (searchString: string) => {
        // i put in a string, and its the value
        // or I put in a value and its the id.

        // dont return values if the search is less than 3 characters
        if (searchString.length < 3) {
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

        const searchTermArray = normalizedSearchString.split(' ');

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
                           })
                       })

           });


           return appearsInAllArrays;

        }

        return [];

    };

    const closeControlMenu = () => {
        setGlobalSearchActive(false);
    }

    useEffect(() => {
        document.addEventListener('keydown', (event) => {
            // command k/ control k activates
            const isCommandKey = event.key === 'k' || event.key === '/';

            if (isCommandKey && event.metaKey || isCommandKey && event.ctrlKey) {
                setGlobalSearchActive(true);
            }

            // escape closes
            if (event.key === 'Escape') {
                closeControlMenu();
            }
        })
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

            const normalizedSearchString = normalizeString(searchTerm);

            return normalizeString(label) === normalizedSearchString || normalizeString(name) === normalizedSearchString || normalizeString(id) === normalizedSearchString;

        });

        return bestMatch;
    }

    const getNavigateString = (searchType, identifier) => {
        switch (searchType) {
            case 'component': {
              return `/#/components/${identifier}`;
            }
            case 'custom-props': {
                return `/#/components/${identifier}/technical`;
              }
            case 'library': {
              return `/#/foundation/css-library?search=${identifier}`;
            }
            case 'variable': {
              return `/#/foundation/variables?search=${identifier}`;
            }
            case 'pages': {
              return `/#${identifier}`;
            }
            case 'patterns': {
                return `/#${identifier}`;
            }
            default: {
                return undefined;
            }
        }
    }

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

                inputRef.current.focus();

                break;

            }
            default: {
                break;
            }
        }
    }


    const onSearchKeydown = (event: React.KeyboardEvent) => {

        if (event.key === 'Tab' || event.key === 'ArrowDown') {
            event.preventDefault();

            if (outputValue.length > 0) {


                const resultsPanel = resultPanelRef.current;

                focusFirstElement(resultsPanel);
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
                  case 'component': {
                    window.location.assign(`/#/components/${identifier}`);
                    closeControlMenu();
                    return;
                  }
                  case 'library': {
                    window.location.assign(`/#/foundation/css-library?search=${name}`);
                    closeControlMenu();
                    break;
                  }
                  case 'variable': {
                    window.location.assign(`/#/foundation/variables?search=${id}`);
                    closeControlMenu();
                    break;
                  }
                  case 'pages': {
                    window.location.assign(`/#${identifier}`);
                    closeControlMenu();
                    break;
                  }
                  case 'patterns': {
                    window.location.assign(`/#${identifier}`);
                    closeControlMenu();
                    break;
                  }
                  case 'custom-props': {
                    window.location.assign(`/#/components/${identifier}`);
                    closeControlMenu();
                    return;
                  };
                  default: {
                      return;
                  }
              }

        }
    }

    // clear button

    // results:
    // 1. Variables - Done
    // 2. Library classes - Done
    // 3. Components - Done
    // 4. Pages (pages) - Done
    // 5. Patterns
    // 5. Custom properties
    // 6. Copy writing

    // Search category order (smallest to largest):
    // 1 - Component
    // 2 - Pattern
    // 3 - Library
    // 4 - Custom props
    // 5 - Pages
    // 6 - Variables

    const outputVariables = outputValue.filter((outputItem) => outputItem.searchType === 'variable');
    const outputComponents = outputValue.filter((outputItem) => outputItem.searchType === 'component');
    const outputLibrary = outputValue.filter((outputItem) => outputItem.searchType === 'library');
    const outputPages = outputValue.filter((outputItem) => outputItem.searchType === 'pages');
    const outputPatterns = outputValue.filter((outputItem) => outputItem.searchType === 'patterns');
    const outputCustomProps = outputValue.filter((outputItem) => outputItem.searchType === 'custom-props');

    const closestMatch = findBestMatch(outputValue);

    const variableTypeMapToWord = {
        'global-token': 'Token',
        'color': 'Color',
        'font': 'Font',
        'spacing': 'Spacing',
    }


    return isGlobalSearchActive ? (
        <div className="cmds-docs-global-search">
            <div className="cmds-docs-global-search__position">
                <ReactClickOutside
                    id="global-search" callback={() => {
                    setGlobalSearchActive(false);
                }}>
                    <div className="cmds-docs-global-search__panel">
                        <div className="cmds-docs-global-search__input-wrapper">
                            <label className="cmds-g-visuallyhidden" htmlFor="global-search">Search the site</label>
                            <input
                                autoComplete="off"
                                placeholder="Search the Campaign Monitor Design System"
                                ref={inputRef}
                                className="cmds-docs-global-search__input"
                                id="global-search"
                                onKeyDown={onSearchKeydown}
                                value={searchTerm} type="text" onChange={(event) => {

                                    const {currentTarget} = event;

                                    const {value} = currentTarget;

                                    setSearchTerm(value);

                                    const valuesFound = searchValues(value);

                                    setOutputValue(valuesFound as any);
                            }} />
                        </div>
                        {!searchTerm && (
                            <div className="cmds-docs-global-search__empty-state">
                                well hello there I see you have found the secret labyrinth of perennially tasty ramen 🍜
                            </div>
                        )}
                        {outputValue.length > 0 && (
                            <div className="cmds-docs-global-search__results" ref={resultPanelRef}>
                                {closestMatch !== undefined
                                ? <div className="cmds-docs-global-search__result-category">
                                    <h3 className="cmds-docs-global-search__result-category-heading">Closest match</h3>
                                    <ul>
                                        <GlobalSearchResultItem
                                            key="closest-match"
                                            id="closest-match"
                                            onKeyDown={onButtonKeyDown}
                                            onClick={() => {
                                                window.location.assign(getNavigateString(closestMatch.searchType, closestMatch.identifier));
                                                closeControlMenu();
                                            }}
                                        >
                                            {closestMatch.displayText}
                                        </GlobalSearchResultItem>
                                    </ul>
                                </div> : null}
                                {outputComponents.length > 0
                                ? <div className="cmds-docs-global-search__result-category">
                                    <h3 className="cmds-docs-global-search__result-category-heading">Components</h3>
                                    <ul>
                                    {outputComponents.map(
                                        ({label, identifier}, index) => {
                                            return (
                                                <GlobalSearchResultItem
                                                    key={`${label}-${index}`}
                                                    id={label}
                                                    onKeyDown={onButtonKeyDown}
                                                    onClick={() => {
                                                        window.location.assign(`/#/components/${identifier}`);
                                                        closeControlMenu();
                                                    }}
                                                >
                                                    {label}
                                                </GlobalSearchResultItem>
                                            );
                                        }
                                    )}
                                    </ul>
                            </div> : null }
                            {outputCustomProps.length > 0
                                ? <div className="cmds-docs-global-search__result-category">
                                    <h3 className="cmds-docs-global-search__result-category-heading">CSS Custom properties</h3>
                                    <ul>
                                    {outputCustomProps.map(
                                        ({displayText, identifier}, index) => {
                                            return (
                                                <GlobalSearchResultItem
                                                    key={`${displayText}-${index}`}
                                                    id={displayText}
                                                    onKeyDown={onButtonKeyDown}
                                                    onClick={() => {
                                                        window.location.assign(`/#/components/${identifier}/technical`);
                                                        closeControlMenu();
                                                    }}
                                                >
                                                    {displayText}
                                                </GlobalSearchResultItem>
                                            );
                                        }
                                    )}
                                    </ul>
                            </div> : null }
                            {outputLibrary.length > 0
                            ? <div className="cmds-docs-global-search__result-category">
                                    <h3 className="cmds-docs-global-search__result-category-heading">Library</h3>
                                    <ul>
                                    {outputLibrary.map(
                                        ({items}) => {
                                            return (
                                                <React.Fragment>

                                                        {items.map((item, index) => {
                                                            return (
                                                                <GlobalSearchResultItem
                                                                    key={`${item.id}-${index}`}
                                                                    id={item.id}
                                                                    onKeyDown={onButtonKeyDown}
                                                                    onClick={() => {
                                                                        window.location.assign(`/#/foundation/css-library?search=${item.name}`);
                                                                        closeControlMenu();
                                                                    }}
                                                                >
                                                                    {item.name}
                                                                </GlobalSearchResultItem>
                                                            );
                                                        })}

                                                </React.Fragment>

                                            );
                                        }
                                    )}
                                </ul>
                            </div> : null }

                            {outputPages.length > 0
                                ? <div className="cmds-docs-global-search__result-category">
                                    <h3 className="cmds-docs-global-search__result-category-heading">Pages</h3>
                                    <ul>
                                    {outputPages.map(
                                        ({id, identifier}, index) => {
                                            return (
                                                <GlobalSearchResultItem
                                                    key={`${id}-${index}`}
                                                    id={id}
                                                    onKeyDown={onButtonKeyDown}
                                                    onClick={() => {
                                                        window.location.assign(`/#${identifier}`);
                                                        closeControlMenu();
                                                    }}
                                                >
                                                    {id}
                                                </GlobalSearchResultItem>
                                            );
                                        }
                                    )}
                                   </ul>
                            </div> : null }

                            {outputPatterns.length > 0
                                ? <div className="cmds-docs-global-search__result-category">
                                    <h3 className="cmds-docs-global-search__result-category-heading">Patterns</h3>
                                    <ul>
                                    {outputPatterns.map(
                                        ({id, identifier}, index) => {
                                            return (
                                                <GlobalSearchResultItem
                                                    key={`${id}-${index}`}
                                                    id={id}
                                                    onKeyDown={onButtonKeyDown}
                                                    onClick={() => {
                                                        window.location.assign(`/#${identifier}`);
                                                        closeControlMenu();
                                                    }}
                                                >
                                                    {id}
                                                </GlobalSearchResultItem>
                                            );
                                        }
                                    )}
                                   </ul>
                            </div> : null }

                            {outputVariables.length > 0
                                ? <div className="cmds-docs-global-search__result-category">
                                    <h3 className="cmds-docs-global-search__result-category-heading">Variables</h3>
                                    <ul>

                                    {outputVariables.map(
                                        ({type, id}, index) => {

                                            return (
                                                <GlobalSearchResultItem
                                                    key={`${id}-${index}`}
                                                    id={id}
                                                    onKeyDown={onButtonKeyDown}
                                                    onClick={() => {
                                                        window.location.assign(`/#/foundation/variables?search=${id}`);
                                                        closeControlMenu();
                                                    }}
                                                >
                                                    <div className="cmds-docs-global-search-result-item__button-inner cmds-g-layout-pinned">
                                                        <span>{id}</span>
                                                        <span className="cmds-docs-global-search-result-item__button-inner-type">
                                                            {variableTypeMapToWord[type]}
                                                        </span>
                                                    </div>
                                                </GlobalSearchResultItem>
                                            );
                                        }
                                    )}
                                </ul>
                            </div> : null }
                        </div>
                        )}
                        {(outputValue.length === 0 && searchTerm) && (
                            <div className="cmds-docs-global-search__results">
                                <div className="cmds-docs-global-search__results-message">No results matched your search for {searchTerm}</div>
                            </div>
                        )}
                    </div>
                </ReactClickOutside>
            </div>
        </div>
    ) : <React.Fragment />
}

export {GlobalSearch};