import React, {useEffect, useState} from 'react';
import {PageHeading} from '../../../components/PageHeading';
import {Table, Tr, Th, Td} from '../../../components/Table';
import {Toggle} from '../../../components/Toggle';
import {Search, StickySearch} from '../../../components/Search';
import {VariableRow} from './VariableRow';
import './Variables.css';

import {HotKeys, GlobalHotKeys, configure} from 'react-hotkeys';
import {pluralize} from '@cm-utils/pluralize';
import {useHistory} from 'react-router-dom'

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
} from '../../../../../css-internal';

configure({
    ignoreTags: [],
});

const readQuery = () => {
    const {location} = window;
    const {href} = location;
    const {hash} = location;

    const queryString = hash.split('?')[1];

    if (!queryString) {
        return '';
    }

    return queryString;
};

const setQueryFromSearch = ({searchString = ''}) => {
    const cleanHash = window.location.hash.split('?')[0];

    window.history.replaceState({}, '', `${cleanHash}?search=${searchString}`);
};

const createContainsString = (arr: string[]) => (arr && arr.length > 0 ? arr.join(' ') : undefined);

const Variables = () => {
    const history = useHistory();

    useEffect(() => {
        document.title = 'CMDS Website | Variables';
    }, []);

    const [inputValue, setInputValue] = useState('');

    const [outputValue, setOutputValue] = useState([]);

    const [showLegacyVars, setShowLegacyVars] = useState(false);

    const filterLegacyVars = (data: any) => data.filter((el) => {
        return (el.keywords && el.keywords.length > 0) && !el.keywords.includes('legacy');
    });

    const allValues = [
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
        .filter((variable) => {
            return !variable.hidden;
        });

    const normalizeString = (str: string) => str.toLowerCase().trim();

    const variablesByCategory = allValues
        .filter((item: any) => {
            const {category, hidden} = item;

            // there's an undefined in there

            return !hidden && category !== 'none';
        })
        .reduce((acc: any, curr: any) => {
            const {category, id, value, displayProperty} = curr;

            const variable = {id, displayProperty};

            const existingCategory = acc[category];

            return {
                ...acc,
                [category]: [...(existingCategory || []), variable],
            };
        }, {});


console.log('hi', variablesByCategory)

    const searchValues = (searchString: string) => {
        // i put in a string, and its the value
        // or I put in a value and its the id.

        if (searchString === '') {
            return showLegacyVars ? allValues : filterLegacyVars(allValues);
        }

        const valuesMatching = allValues.filter((el) => {
            const {value, id, aliasIds, keywords, actualvalue = ''} = el;

            const aliasIdAggregate = createContainsString(aliasIds);

            const keywordAggregate = createContainsString(keywords);

            const normalizedSearchString = normalizeString(searchString);

            return (
                normalizeString(value).includes(normalizedSearchString) ||
                normalizeString(actualvalue).includes(normalizedSearchString) ||
                normalizeString(id).includes(normalizedSearchString) ||
                (aliasIdAggregate && normalizeString(aliasIdAggregate).includes(normalizedSearchString)) ||
                (keywords && (keywordAggregate as any).includes(normalizedSearchString))
            );
        });

        const allMatching = showLegacyVars ? valuesMatching : filterLegacyVars(valuesMatching);

        return allMatching;
    };
    console.log(allValues)

    useEffect(() => {
        if (showLegacyVars) {
            setOutputValue(allValues as any);
        } else {
            setOutputValue(filterLegacyVars(allValues) as any);
        }

        const queryString = readQuery();

        const searchValue = queryString.split('=')[1];

        if (searchValue !== undefined && searchValue !== '') {
            const encodedSearchValue = decodeURIComponent(searchValue);

            // needs to be decoded
            setInputValue(encodedSearchValue);
            const valuesFound = searchValues(encodedSearchValue);

            setOutputValue(valuesFound as any);
        }
    }, [showLegacyVars]);

    useEffect(() => {
        return history.listen((location) => {
            const queryString = readQuery();

            const searchValue = queryString.split('=')[1];

            if (searchValue !== undefined && searchValue !== '') {
                const encodedSearchValue = decodeURIComponent(searchValue);

                // needs to be decoded
                setInputValue(encodedSearchValue);
                const valuesFound = searchValues(encodedSearchValue);

                setOutputValue(valuesFound as any);
            }
        });
     },[history]);

    const keyMap = {
        CANCEL: 'escape',
    };

    const handlers = {
        CANCEL: () => {
            setOutputValue(allValues as any);
            setInputValue('');
        },
    };

    const outputLength = outputValue.length;

    useEffect(() => {
        setQueryFromSearch({searchString: inputValue});
    }, [inputValue]);

    return (
        <div>
            <div>
                <PageHeading title="Variables" />
                <StickySearch>
                    <HotKeys keyMap={keyMap} handlers={handlers}>
                        <Search
                            onChange={(event) => {
                                const {currentTarget} = event;

                                const {value} = currentTarget;

                                setInputValue(value);

                                const valuesFound = searchValues(value);

                                setOutputValue(valuesFound as any);
                            }}
                            value={inputValue}
                            placeholder="Search variables..."
                            hideLabel={true}
                            label="Search variables"
                            id="variables-search"
                        />
                    </HotKeys>
                    <div className="cmds-docs-variables-search-result">
                        <div>{outputLength} {pluralize('variable', outputLength)} found.</div>
                        <Toggle
                            appearance="slider"
                            orientation="reversed"
                            id="show-legacy-variables"
                            name="legacy-variables"
                            label="Show legacy variables"
                            checked={showLegacyVars}
                            onChange={() => {
                                setShowLegacyVars(!showLegacyVars);
                            }}
                        />
                    </div>
                </StickySearch>
                {outputValue.length > 0 && (
                    <Table>
                        <thead>
                            <tr>
                                <Th scope="col" width="65%">
                                    Variable
                                </Th>
                                <Th scope="col" width="35%">
                                    Value
                                </Th>
                            </tr>
                        </thead>
                        <tbody>
                            <React.Fragment>
                                {outputValue.map(
                                    ({type, description, id, value, actualvalue, aliasIds, displayProperty, category}) => {
                                        return (
                                            <VariableRow
                                                displayProperty={displayProperty}
                                                actualValue={actualvalue}
                                                description={description}
                                                type={type}
                                                key={id}
                                                variableId={id}
                                                value={value}
                                                category={category}
                                            />
                                        );
                                    }
                                )}
                            </React.Fragment>
                        </tbody>
                    </Table>
                )}
            </div>
        </div>
    );
};

export {Variables};
