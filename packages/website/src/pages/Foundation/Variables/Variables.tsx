import React, {useEffect, useState} from 'react';
import {Spacing} from '@cmds/spacing';
import {PageHeading} from '../../../components/PageHeading';
import {Table, Tr, Th, Td} from '../../../components/Table';
import {Search, StickySearch} from '../../../components/Search';
import {VariableRow} from './VariableRow';
import './Variables.css';

import {HotKeys, GlobalHotKeys, configure} from 'react-hotkeys';
import {pluralize} from '@cm-utils/pluralize';

import {
    color as variableColours,
    animation as variableAnimation,
    easing as variableAnimationEasing,
    timing as variableAnimationTiming,
    spacing as variableSpacing,
    layers as variableLayering,
    opacity as variableOpacity,
    border as variableBorder,
    fontFamily as variableFont,
    fontWeight as variableFontWeight,
    fontSize as variableFontSize,
    globalTokens,
} from '@cmds/css-internal';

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
    useEffect(() => {
        document.title = 'CMDS Website | Variables';
    }, []);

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
        variableFont,
        variableBorder,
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

    useEffect(() => {
        document.title = `Search variables | CMDS Website`;

        setOutputValue(allValues as any);

        const queryString = readQuery();

        const searchValue = queryString.split('=')[1];

        if (searchValue !== undefined && searchValue !== '') {
            const encodedSearchValue = decodeURIComponent(searchValue);
            // needs to be decoded
            setInputValue(encodedSearchValue);
            const valuesFound = searchValues(encodedSearchValue);

            setOutputValue(valuesFound as any);
        }
    }, []);

    const searchValues = (searchString: string) => {
        // i put in a string, and its the value
        // or I put in a value and its the id.

        if (searchString === '') {
            return allValues;
        }

        const valuesMatching = allValues.filter((el) => {
            const {value, id, aliasIds, keywords} = el;

            const aliasIdAggregate = createContainsString(aliasIds);

            const keywordAggregate = createContainsString(keywords);

            const normalizedSearchString = normalizeString(searchString);

            return (
                normalizeString(value).includes(normalizedSearchString) ||
                normalizeString(id).includes(normalizedSearchString) ||
                (aliasIdAggregate && normalizeString(aliasIdAggregate).includes(normalizedSearchString)) ||
                (keywords && (keywordAggregate as any).includes(normalizedSearchString))
            );
        });

        const allMatching = valuesMatching;

        return allMatching;
    };

    const [inputValue, setInputValue] = useState('');

    const [outputValue, setOutputValue] = useState([]);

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
            <div className="cmds-docs-writing-content-block">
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
                    <Spacing top="base">
                        {outputLength} {pluralize('variable', outputLength)} found.
                    </Spacing>
                </StickySearch>
                <Table>
                    <thead>
                        <Th scope="col" width="65%">
                            Variable
                        </Th>
                        <Th scope="col" width="35%">
                            Value
                        </Th>
                    </thead>
                    <tbody>
                        {outputValue.length > 0 && (
                            <React.Fragment>
                                {outputValue.map(
                                    ({type, description, id, value, actualvalue, aliasIds, displayProperty}) => {
                                        return (
                                            <VariableRow
                                                displayProperty={displayProperty}
                                                actualValue={actualvalue}
                                                description={description}
                                                type={type}
                                                key={id}
                                                variableId={id}
                                                value={value}
                                            />
                                        );
                                    }
                                )}
                            </React.Fragment>
                        )}
                    </tbody>
                </Table>
            </div>
        </div>
    );
};

export {Variables};
