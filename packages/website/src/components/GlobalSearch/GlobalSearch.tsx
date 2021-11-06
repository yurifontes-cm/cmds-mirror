import React, {useState, useEffect, useRef} from 'react';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import {Table, Tr, Th, Td} from '../Table';
import {pluralize} from '@cm-utils/pluralize';
import {Link, useHistory} from 'react-router-dom';
import {browseComponentsData} from '../../data/browseComponentsData';
import {cssLibData} from '../../pages/Foundation/CSSLibrary/CssData';
import {pageSearchTerms} from '../../pages/pageSearchTerms';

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

const GlobalSearch = () => {

    const history = useHistory();

    const inputRef = useRef(null);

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
            searchType: 'library',
            items: libDataItem.items.map((item) => {
                return {
                    ...item,
                    displayText: item.name,
                    identifier: item.name,
                }
            }),
        }
    });

    const filteredComponents = browseComponentsData.filter((componentItem) => {
        // exclude card layout for now
        return !['CardLayout', 'Modal'].includes(componentItem.label);
    }).map((componentItem) => {
        return {
            ...componentItem,
            displayText: componentItem.label,
            identifier: componentItem.label,
            searchType: 'component',
        }
    });

    const componentValues = filteredComponents;

    // class values will appear here
    const allValues = [...allVariableValues, ...cssLibraryValues, ...componentValues, ...pageSearchTerms];

    const normalizeString = (str: string) => str && str.toLowerCase().trim();

    const createContainsString = (arr: string[]) => (arr && arr.length > 0 ? arr.join(' ') : undefined);

    const clearValues = () => {
        setSearchTerm('');
        setOutputValue([]);
    }

    const searchValues = (searchString: string) => {
        // i put in a string, and its the value
        // or I put in a value and its the id.

        // dont return values if the search is less than 3 characters
        if (searchString.length < 3) {
            return [];
        }

        const valuesMatching = allValues.filter((el) => {
            const {label = '', name, value, id, aliasIds = [], keywords, items, searchType, actualvalue = ''} = el;

            const normalizedSearchString = normalizeString(searchString);

            if (searchType === 'component') {
                const hasLabelMatch = label.toLowerCase().includes(normalizedSearchString);

                const keywordsString = createContainsString(keywords);

                return hasLabelMatch || (keywordsString && keywordsString.toLowerCase().includes(normalizedSearchString));
            }

            if (searchType === 'library') {
                const names = items.reduce((acc, curr) => {
                    return `${acc} ${curr.name}`;
                }, '');

                const keywordGroup = createContainsString(keywords);



                return (
                    normalizeString(name).includes(normalizedSearchString) ||
                    normalizeString(names).includes(normalizedSearchString) ||
                    normalizeString(keywordGroup).includes(normalizedSearchString)
                );
            }

            if (searchType === 'pages') {


                const keywordGroup = createContainsString(keywords);

                // keywords + name + id

                return (
                    normalizeString(id).includes(normalizedSearchString) ||
                    normalizeString(name).includes(normalizedSearchString) ||
                    normalizeString(keywordGroup).includes(normalizedSearchString)
                );
            }

            if (searchType === 'variable') {
                const aliasIdAggregate = createContainsString(aliasIds);

                const keywordAggregate = createContainsString(keywords);

                return (
                    normalizeString(value || '').includes(normalizedSearchString) ||
                    normalizeString(actualvalue || '').includes(normalizedSearchString) ||
                    normalizeString(id || '').includes(normalizedSearchString) ||
                    (aliasIdAggregate && normalizeString(aliasIdAggregate).includes(normalizedSearchString)) ||
                    (keywords && (keywordAggregate as any).includes(normalizedSearchString))
                );
            }

            return false;

        });

        const allMatching = valuesMatching;

        return allMatching;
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

        // how do we find the items from library?


        const bestMatch = output.find((value) => {
            const {label, id, name, link, searchType} = value;

            if (searchType === 'library') {
                return false;
            }

            const normalizedSearchString = normalizeString(searchTerm);

            return normalizeString(label) === normalizedSearchString || normalizeString(name) === normalizedSearchString || normalizeString(id) === normalizedSearchString;

        });

        // if no best match has been found, extract items, and see if we return a match
        if (!bestMatch) {

    
           const bestDeepMatch = output.map((outputItem) => {
                if (!outputItem.items) {
                    return outputItem;
                }
                return outputItem.items;
            }).filter((value) => {
                return value.searchType === 'library';
            }).flat().find((value) => {
                console.log({value});
                const {name} = value;

                const normalizedSearchString = normalizeString(searchTerm);

                return normalizeString(name) === normalizedSearchString;
            });

            console.log({bestDeepMatch});

            return bestDeepMatch;
        }

        return bestMatch;
    }

    const getNavigateString = (searchType, identifier) => {
        switch (searchType) {
            case 'component': {
              return `/#/components/${identifier}`;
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
            default: {
                return undefined;
            }
        }
    }


    const onSelectOption = (event: React.KeyboardEvent) => {
        if (event.key === 'Enter') {
             // enter with min 3 characters
              // enter with no results does nothing


              // find exact match, if you can't find an exact match, take the first one
              const navigationItem = findBestMatch(outputValue);

              if (!navigationItem) {
                  return;
              }

              const {searchType, id, label, name, link} = navigationItem;

              switch (searchType) {
                  case 'component': {
                    window.location.assign(`/#/components/${label}`);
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
                    window.location.assign(`/#${link}`);
                    closeControlMenu();
                    break;
                  }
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
    const outputPatterns = [];
    const outputCustomProps = [];

    const closestMatch = findBestMatch(outputValue);

    console.log({closestMatch});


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
                                placeholder="Search the Campaign Monitor Design System"
                                ref={inputRef}
                                className="cmds-docs-global-search__input"
                                id="global-search"
                                onKeyDown={onSelectOption}
                                value={searchTerm} type="text" onChange={(event) => {

                                    const {currentTarget} = event;

                                    const {value} = currentTarget;

                                    setSearchTerm(value);

                                    const valuesFound = searchValues(value);

                                    setOutputValue(valuesFound as any);
                            }} />
                        </div>
                        {outputValue.length > 0 ? (
                            <div className="cmds-docs-global-search__results">
                                {closestMatch !== undefined
                                ? <div className="cmds-docs-global-search__result-category">
                                    <h3>Closest match</h3>
                                    <div className="cmds-docs-global-search__result-item"> <button
                                        type="button"
                                        onClick={() => {
                                            window.location.assign(getNavigateString(closestMatch.searchType, closestMatch.identifier));
                                            closeControlMenu();
                                        }}>{closestMatch.displayText}</button>
                                     </div>
                                </div> : null}
                                {outputComponents.length > 0
                                ? <div className="cmds-docs-global-search__result-category">
                                    <h3>Components</h3>
                                    {outputComponents.map(
                                        ({type, description, id, value, actualvalue, displayProperty, searchType, label, items}) => {
                                            return (
                                                <React.Fragment>

                                                    <div className="cmds-docs-global-search__result-item">
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            window.location.assign(`/#/components/${label}`);
                                                            closeControlMenu();
                                                        }}>
                                                            {label}
                                                    </button>
                                                    </div>
                                                </React.Fragment>

                                            );
                                        }
                                    )}
                            </div> : null }
                            {outputLibrary.length > 0
                            ? <div className="cmds-docs-global-search__result-category">
                                    <h3>Library</h3>
                                    {outputLibrary.map(
                                        ({items}) => {
                                            return (
                                                <React.Fragment>

                                                        {items.map((item) => {
                                                            return (
                                                                <div className="cmds-docs-global-search__result-item">
                                                                    <button
                                                                        type="button" onClick={() => {
                                                                        window.location.assign(`/#/foundation/css-library?search=${item.name}`);
                                                                        closeControlMenu();
                                                                    }}>
                                                                        {item.name}
                                                                    </button>
                                                                </div>);
                                                        })}

                                                </React.Fragment>

                                            );
                                        }
                                    )}
                            </div> : null }

                            {outputPages.length > 0
                                ? <div className="cmds-docs-global-search__result-category">
                                    <h3>Pages</h3>
                                    {outputPages.map(
                                        ({id, link}) => {
                                            return (
                                                <React.Fragment>
                                                   <div className="cmds-docs-global-search__result-item">
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            window.location.assign(`/#${link}`);
                                                            closeControlMenu();
                                                        }}>
                                                            {id}
                                                    </button>
                                                    </div>
                                                </React.Fragment>

                                            );
                                        }
                                    )}
                            </div> : null }

                            {outputVariables.length > 0
                                ? <div className="cmds-docs-global-search__result-category">
                                    <h3>Variables</h3>
                                    {outputVariables.map(
                                        ({type, description, id, value, actualvalue, displayProperty, searchType, label, items}) => {
                                            return (
                                                <React.Fragment>
                                                    {searchType === 'variable' ? <div className="cmds-docs-global-search__result-item">
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            window.location.assign(`/#/foundation/variables?search=${id}`);
                                                            closeControlMenu();
                                                        }}>
                                                            {id}
                                                    </button>
                                                    </div> : null }
                                                    {searchType === 'library' ? <React.Fragment>

                                                        {items.map((item) => {
                                                            return (
                                                                <div className="cmds-docs-global-search__result-item">
                                                                    <button
                                                                        type="button" onClick={() => {
                                                                        window.location.assign(`/#/foundation/css-library?search=${item.name}`);
                                                                        closeControlMenu();
                                                                    }}>
                                                                        {item.name}
                                                                    </button>
                                                                </div>);
                                                        })}

                                                    </React.Fragment> : null }
                                                    {searchType === 'component' ? <div className="cmds-docs-global-search__result-item">
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            window.location.assign(`/#/components/${label}`);
                                                            closeControlMenu();
                                                        }}>
                                                            {label}
                                                    </button>
                                                    </div> : null }
                                                </React.Fragment>

                                            );
                                        }
                                    )}
                            </div> : null }



                        </div>
                        ) : (
                            <div className="cmds-docs-global-search__empty-state">
                                well hello there I see you have found the secret labyrinth of perennially tasty ramen 🍜
                            </div>
                        )}
                    </div>
                </ReactClickOutside>

            </div>
        </div>
    ) : <React.Fragment />
}

// if its a variable, the click is a copy paste
// if its a class, the cliick is copy paste
// if its a

export {GlobalSearch};