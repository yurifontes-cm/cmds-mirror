import React, {useState, useEffect} from 'react';
import {variableColours} from './variableColours';
import {variableAnimationEasing} from './variableAnimationEasing';
import {variableAnimationTiming} from './variableAnimationTiming';
import {variableFont} from './variableFont';
import {variableFontSize} from './variableFontSize';
import {variableFontWeight} from './variableFontWeight';
import {variableLayering} from './variableLayering';
import {variableLegacyFontSize} from './variableLegacyFontSize';
import {variableLegacyFontWeight} from './variableLegacyFontWeight';
import {variableOpacity} from './variableOpacity';
import {variableSpacing} from './variableSpacing';
import {Table, Th} from '@cmds/table';
import {Spacing} from '@cmds/spacing';
import {Input} from '@cmds/input';
import {VariableRow} from './VariableRow';
import {VariableRowColor} from './VariableRowColor';
import {SearchIcon} from '@cmds/icon';
import {Feedback} from '~components/Feedback';
import {pluralize} from '@cm-utils/pluralize';

import {HotKeys, GlobalHotKeys, configure} from 'react-hotkeys';

configure({
    ignoreTags: [],
});

/**
 * Feature additions:
 */

const SearchVariables = () => {

    const allValues = [
        variableColours.reduce((acc, curr) => {
            // check if current id is in the existing objects
            return acc.some(existing => {
                return existing.id === curr.id;
            }) ? acc : [...acc, curr];
        }, []),
        variableAnimationEasing,
        variableAnimationTiming,
        variableFont,
        variableFontSize,
        variableFontWeight,
        variableLayering,
        variableLegacyFontSize,
        variableLegacyFontWeight,
        variableSpacing,
        variableOpacity,
    ].flat();

    const normalizeString = str => str.toLowerCase().trim();

    useEffect(() => {
        setOutputValue(allValues);
    }, []);

    const searchValues = (searchString) => {
        // i put in a string, and its the value
        // or I put in a value and its the id.

        if (searchString === '') {
            return allValues;
        }

        const valuesMatching = allValues.filter((el) => {

            const {value, id, aliasId, keywords} = el;

            // todo: optimize search so all of this organisation isn't done on every keypress
            return (
                normalizeString(value).includes(normalizeString(searchString)) ||
                normalizeString(id).includes(normalizeString(searchString)) ||
                aliasId && normalizeString(aliasId).includes(normalizeString(searchString)) ||
                keywords && keywords.some(keyword => {

                    return keyword.includes(searchString) || searchString.includes(keyword);
                })
            );
        });

        const allMatching = valuesMatching;

        return allMatching;

    }

    const [inputValue, setInputValue] = useState('');

    const [outputValue, setOutputValue] = useState([]);

    const keyMap = {
        CANCEL: "escape",
    };

    const handlers = {
        CANCEL: () => {
            setOutputValue(allValues);
            setInputValue('');
        }
    };

    const outputLength = outputValue.length;

    return (
        <div className="c-content">
            <Spacing topSize="small">
                <Spacing childrenSize="base">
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
            <Spacing topSize="small">
                <p>
                    {outputLength} {pluralize('variable', outputLength)} found.
                </p>
            </Spacing>

            <div className="c-section">
                <Spacing insideVerticalSize="large">
                    <div className="c-props-table">
                        <Table id="variables" density="compact" hasBorderBottom={true} style={{minHeight: '100vh'}}>
                            <thead>
                                <Th width="40%" textAlign="left">
                                    Variable
                                </Th>
                                <Th textAlign="left" width="40%">Value</Th>
                                <Th textAlign="left" width="20%">Type</Th>
                            </thead>
                            <tbody>
                                {outputValue.length > 0 && (
                                    <React.Fragment>
                                        {outputValue.map(({id, type, value, aliasId}) => {
                                            return type === 'color' ? (
                                                <VariableRowColor type={type} key={id} variableId={id} value={value} />
                                            ) : (
                                                <VariableRow type={type} key={id} variableId={id} aliasId={aliasId} value={value} />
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
}

export {SearchVariables};

/**
 * <div className="c-content">
             <Input
                label="Search variables"
                type="text"
                id="variableSearch"
                value={inputValue}
                onChange={(event) => {
                 const {currentTarget} = event;
                 const {value} = currentTarget;

                 setInputValue(value);

                 const valuesFound = searchValues(value);

                 setOutputValue(valuesFound);
             }} />

             <div>
                <div className="c-section">
                    <Spacing insideVerticalSize="large">
                        <div className="c-props-table">
                            <Table id="variables" hasBorderBottom={true}>
                        </Table>
                        </div>
                    </Spacing>
                </div>
                 {outputValue.length > 0 && (
                     <React.Fragment>
                         {outputValue.map(output => (
                             <div className="c-props-table__row">
                                 <span><strong>{output.id}</strong></span>
                                 {' '}<span>{output.value}</span>
                             </div>
                         ))}
                     </React.Fragment>
                 )}
             </div>
        </div>
 */