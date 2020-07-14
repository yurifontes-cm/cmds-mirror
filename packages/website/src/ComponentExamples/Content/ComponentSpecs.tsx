import React from 'react';
import {docsVariablesByName} from '../../docsVariablesByName';
import {Spacing} from '@cmds/spacing';
import {tokenMap} from '@cmds/css-internal';
import {Table, Td, Th} from '@cmds/table';
import copy from 'clipboard-copy';

const getInterpolatedValue = (rawValue) => {
    const interpolatedValue = tokenMap[rawValue];

    return interpolatedValue || rawValue;
};

const ComponentSpecs = ({name}) => {
    const copyCode = (event: React.FormEvent<HTMLButtonElement>) => {
        const {currentTarget} = event;

        const targetText = currentTarget.textContent;

        copy(targetText);
    };

    const componentVariables = docsVariablesByName[name];

    const variablesByCategory = componentVariables
        .filter((item) => {
            const {category, hidden} = item;

            // there's an undefined in there

            return !hidden && category !== 'none';
        })
        .reduce((acc, curr) => {
            const {category, id, value, displayProperty} = curr;

            const parsedValue = getInterpolatedValue(value);

            const variable = {id, value: parsedValue, displayProperty};

            const existingCategory = acc[category];

            return {
                ...acc,
                [category]: [...(existingCategory || []), variable],
            };
        }, {});

    // organise by category

    // add titles for each category

    // filter out none

    // interpolate variables

    // clean up data, provide displayProperty in data

    const customPropStyles = getComputedStyle(document.documentElement);

    return (
        <div>
            {Object.keys(variablesByCategory).map((categoryName, catIndex) => {
                return (
                    <div style={{paddingTop: '2rem'}} key={catIndex}>
                        <h2 style={{fontSize: '24px', marginBottom: '1.25rem'}}>{categoryName}</h2>

                        <div className="c-props-table" style={{marginBottom: '2rem'}}>
                            <Table id="variables" density="compact" hasBorderBottom={true} style={{minHeight: '100vh'}}>
                                <thead>
                                    <Th width="50%" textAlign="left">
                                        Variable
                                    </Th>
                                    <Th textAlign="left" width="45%">
                                        Value
                                    </Th>
                                </thead>
                                <tbody>
                                    {variablesByCategory[categoryName].map((variableItem, vId) => {
                                        const {id, value, displayProperty} = variableItem;

                                        const computedValue = customPropStyles.getPropertyValue(`--${id.slice(1)}`);

                                        return (
                                            <tr key={vId}>
                                                <React.Fragment>
                                                    <th scope="row" className="c-props-table__row-heading">
                                                        <Spacing vertical="small">
                                                            <div>
                                                                <button onClick={copyCode}>
                                                                    <code>{id}</code>
                                                                </button>
                                                                <br />
                                                                <React.Fragment></React.Fragment>
                                                            </div>
                                                        </Spacing>
                                                    </th>
                                                </React.Fragment>
                                                <React.Fragment>
                                                    {displayProperty === 'background' && (
                                                        <Td verticalAlign="middle">
                                                            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                                                <div className="cmds-grid__item">
                                                                    <div
                                                                        className="c-props-table__swatch"
                                                                        style={{backgroundColor: computedValue}}
                                                                    />
                                                                </div>
                                                                <div className="cmds-grid__item">
                                                                    <button onClick={copyCode}>{computedValue}</button>
                                                                </div>
                                                            </div>
                                                        </Td>
                                                    )}
                                                    {displayProperty === 'box-shadow' && (
                                                        <Td verticalAlign="left">
                                                            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                                                <div className="cmds-grid__item">
                                                                    <div
                                                                        style={{
                                                                            display: 'flex',
                                                                            alignItems: 'center',
                                                                            justifyContent: 'center',
                                                                            width: '55px',
                                                                            height: '25px',
                                                                            background: 'transparent',
                                                                        }}>
                                                                        <div
                                                                            style={{
                                                                                width: '50px',
                                                                                height: '20px',
                                                                                background: '#fff',
                                                                                boxShadow: computedValue,
                                                                            }}
                                                                        />
                                                                    </div>
                                                                </div>
                                                                <div className="cmds-grid__item">
                                                                    <button
                                                                        onClick={copyCode}
                                                                        style={{textAlign: 'left'}}>
                                                                        {computedValue}
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        </Td>
                                                    )}
                                                    {displayProperty === 'font-size' && (
                                                        <Td verticalAlign="left">
                                                            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                                                <div className="cmds-grid__item">
                                                                    <div
                                                                        style={{
                                                                            background: '#000',
                                                                            color: '#fff',
                                                                            border: '1px solid rgba(0, 0, 0, 0.2)',
                                                                            borderRadius: '3px',
                                                                            height: '2rem',
                                                                            width: '2rem',
                                                                            display: 'flex',
                                                                            alignItems: 'center',
                                                                            justifyContent: 'center',
                                                                            // backgroundColor: 'white',
                                                                            fontSize: `${
                                                                                computedValue.endsWith('px')
                                                                                    ? computedValue
                                                                                    : `${computedValue}px`
                                                                            }`,
                                                                        }}>
                                                                        Aa
                                                                    </div>
                                                                </div>
                                                                <div className="cmds-grid__item">
                                                                    <button onClick={copyCode}>{computedValue}</button>
                                                                </div>
                                                            </div>
                                                        </Td>
                                                    )}
                                                    {displayProperty !== 'background' &&
                                                        displayProperty !== 'box-shadow' &&
                                                        displayProperty !== 'font-size' && (
                                                            <Td verticalAlign="middle">
                                                                <button onClick={copyCode}>{computedValue}</button>
                                                            </Td>
                                                        )}
                                                </React.Fragment>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </Table>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export {ComponentSpecs};
