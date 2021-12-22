import React, {useRef} from 'react';
import {Tr, Th, Td} from '../../../components/Table';
import {CopyButton} from '../../../components/CopyButton';
import copy from 'clipboard-copy';
import {DisplayVariable} from './DisplayVariable';
import {tokenMap} from '@cmds/css-internal';
import {FontSizeVariableDisplay} from '../../../components/FontSizeVariableDisplay';

interface VariableRow {
    variableId: string;
    value: string;
    type: string;
    description: string;
    category?: string;
    actualValue: string;
    displayProperty: string;
}

const parseRems = (valueString: string) => {

    if (!valueString.startsWith('rem')) {
        return valueString;
    }
    const capture = /rem\((.+)\)/g;

    // eslint-disable-next-line
    const valueSingleReplace = valueString.replace(capture, `$1`);

    // check if what we have is a cmds variable
    const lookedupValue = tokenMap[valueSingleReplace];

    return lookedupValue || `${valueSingleReplace}px`;


}

const VariableRow = ({variableId, value, type, description, actualValue, displayProperty, category}: VariableRow) => {
    const copyCode = (event: React.FormEvent<HTMLButtonElement>) => {
        const {currentTarget} = event;

        const targetText = currentTarget.textContent;

        copy(targetText as string);
    };

    const valueInterpolated = value.split(' ').map((valueSingle) => {

        const lookedupValue = tokenMap[valueSingle];

        if (lookedupValue === undefined) {
            return parseRems(valueSingle);
        }

        return parseRems(lookedupValue);

    }).join(' ');

    return (
        <Tr>
            <Th scope="row">
                <div>
                category: {category}; displayProperty: {displayProperty}; type: {type}
                    <CopyButton style={{textAlign: 'left'}}><code>{variableId}</code></CopyButton>
                    <br />
                    {type === 'global-token' && (
                        <div className="cmds-docs-variables-table-description">{description}</div>
                    )}
                </div>
            </Th>
            {type === 'global-token' ? (
                <Td verticalAlign="middle" textAlign="left">
                    {displayProperty === 'font-size' && (
                        <div className="cmds-g-layout-vertical-center cmds-g-layout-grouping cmds-g-layout-grouping--tiny">
                            <FontSizeVariableDisplay />
                            <CopyButton>{actualValue}</CopyButton>
                        </div>
                    )}
                    {displayProperty === 'box-shadow' && (
                        <div className="">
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
                                        boxShadow: actualValue,
                                    }}
                                />
                            </div>
                            <CopyButton style={{textAlign: 'left'}}>
                                {actualValue}
                            </CopyButton>
                        </div>
                    )}
                    {(displayProperty !== 'font-size' && displayProperty !== 'box-shadow') && (
                        <DisplayVariable
                            variable={actualValue}
                            displayProperty={displayProperty}
                            copyCode={copyCode}
                        />
                    )}
                </Td>
            ) : (
                <Td verticalAlign="middle" textAlign="left">
                    {type === 'color' && (
                        <div className="cmds-g-layout-grouping cmds-g-layout-grouping--small">
                            <div>
                                <div className="cmds-docs-variables-table-swatch" style={{backgroundColor: value}}></div>
                            </div>
                            <CopyButton style={{textAlign: 'left'}}>{valueInterpolated}</CopyButton>
                        </div>
                    )}
                    {displayProperty === 'font-size' && (
                        <div className="cmds-g-layout-vertical-center cmds-g-layout-grouping cmds-g-layout-grouping--tiny">
                            <FontSizeVariableDisplay />
                            <CopyButton>{valueInterpolated}</CopyButton>
                        </div>
                    )}
                    {(type !== 'color' && displayProperty !== 'font-size') && (
                        <CopyButton style={{textAlign: 'left'}}>{valueInterpolated}</CopyButton>
                    )}
                </Td>
            )}
        </Tr>
    );
};

export {VariableRow};
