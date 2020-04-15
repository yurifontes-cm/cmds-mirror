import React, {useState, useEffect} from 'react';
import {Table, Th} from '@cmds/table';
import {Spacing} from '@cmds/spacing';
import {Input} from '@cmds/input';
import {VariableRow} from './VariableRow';
import {SearchIcon} from '@cmds/icon';
import {Feedback} from '~components/Feedback';
import {pluralize} from '@cm-utils/pluralize';

import {HotKeys, GlobalHotKeys, configure} from 'react-hotkeys';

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
}

const setQueryFromSearch = ({searchString = ''}: {searchString: string}) => {

    const cleanHash = window.location.hash.split('?')[0];

    window.history.replaceState({}, '', `${cleanHash}?search=${searchString}`);
};

/**
 * Feature additions:
 */

// in order to simplify the search for keywords we concat them into a massive string since we're searching within each string anyway.
const createContainsString = (arr) => (arr && arr.length > 0 ? arr.join(' ') : undefined);

const SearchVariables = () => {
    const allValues = [
               globalTokens,
        variableColours.reduce((acc, curr) => {
            // check if current id is in the existing objects
            return acc.some((existing) => {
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

    const normalizeString = (str) => str.toLowerCase().trim();

    useEffect(() => {
        document.title = `Search variables | CMDS Website`;

        setOutputValue(allValues);

        const queryString = readQuery();

        const searchValue = queryString.split('=')[1];

        if (searchValue !== undefined && searchValue !== '') {
            const encodedSearchValue = decodeURIComponent(searchValue);
            // needs to be decoded
            setInputValue(encodedSearchValue);
            const valuesFound = searchValues(encodedSearchValue);

            setOutputValue(valuesFound);
        }
    }, []);

    const searchValues = (searchString) => {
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
                (keywords && keywordAggregate.includes(normalizedSearchString))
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
            setOutputValue(allValues);
            setInputValue('');
        },
    };

    const outputLength = outputValue.length;

    useEffect(() => {
        setQueryFromSearch({searchString: inputValue});

    }, [inputValue]);

    return (
        <div className="c-content">
            <Spacing top="small">
                <Spacing between="base">
                    <div className="cmds-grid cmds-grid--fluid cmds-grid--v-center cmds-grid--gutter-h">
                        <div className="cmds-grid__item">
                            <h1 className="doc-h1">Variables</h1>
                        </div>
                        <div className="cmds-grid__item cmds-grid--split">
                            <Feedback componentName="Variables" />
                        </div>
                    </div>
                    <p className="doc-shortdesc">
                        The following table contains all of the variables in CMDS along with their corresponding value.
                    </p>
                    <HotKeys keyMap={keyMap} handlers={handlers}>
                        <Input
                            label="Search variables"
                            type="text"
                            id="variableSearch"
                            value={inputValue}
                            icon={<SearchIcon size="16" />}
                            onChange={(event) => {
                                const {currentTarget} = event;
                                const {value} = currentTarget;

                                setInputValue(value);

                                const valuesFound = searchValues(value);

                                setOutputValue(valuesFound);
                            }}
                        />
                    </HotKeys>
                </Spacing>
            </Spacing>
            <Spacing top="small">
                <p>
                    {outputLength} {pluralize('variable', outputLength)} found.
                </p>
            </Spacing>

            <div className="c-section">
                <Spacing vertical="large">
                    <div className="c-props-table">
                        <Table id="variables" density="compact" hasBorderBottom={true} style={{minHeight: '100vh'}}>
                            <thead>
                                <Th width="50%" textAlign="left">
                                    Variable
                                </Th>
                                <Th textAlign="left" width="25%">
                                    Value
                                </Th>
                                <Th textAlign="left" width="20%">
                                    Category
                                </Th>
                            </thead>
                            <tbody>
                                {outputValue.length > 0 && (
                                    <React.Fragment>
                                        {outputValue.map(({type, category, description, id, value, actualvalue, aliasIds, displayProperty}) => {
                                            return (
                                                <VariableRow
                                                    displayProperty={displayProperty}
                                                    actualValue={actualvalue}
                                                    category={category}
                                                    description={description}
                                                    type={type}
                                                    key={id}
                                                    variableId={id}
                                                    aliasIds={aliasIds}
                                                    value={value}
                                                />
                                            );
                                        })}
                                    </React.Fragment>
                                )}
                            </tbody>
                        </Table>
                    </div>
                </Spacing>
            </div>
        </div>
    );
};

export {SearchVariables};
