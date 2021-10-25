import React, {useRef} from 'react';
import {Tr, Th, Td} from '../../../components/Table';
import {CopyButton} from '../../../components/CopyButton';
import copy from 'clipboard-copy';
import {DisplayVariable} from './DisplayVariable';
import {tokenMap} from '@cmds/css-internal';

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

const VariableRow = ({variableId, value, type, description, actualValue, displayProperty}: VariableRow) => {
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
                    <CopyButton style={{textAlign: 'left'}}><code>{variableId}</code></CopyButton>
                    <br />
                    {type === 'global-token' && (
                        <div className="cmds-docs-variables-table-description">{description}</div>
                    )}
                </div>
            </Th>
            {type === 'global-token' ? (
                <Td verticalAlign="middle" textAlign="left">
                    <DisplayVariable
                        variable={actualValue}
                        displayProperty={displayProperty}
                        copyCode={copyCode}
                    />
                </Td>
            ) : (
                <React.Fragment>
                    {type === 'color' ? (
                        <Td verticalAlign="middle">
                            <div className="cmds-g-layout-grouping cmds-g-layout-grouping--small">
                                <div>
                                    <div className="cmds-docs-variables-table-swatch" style={{backgroundColor: value}}></div>
                                </div>
                                <CopyButton style={{textAlign: 'left'}}>{valueInterpolated}</CopyButton>
                            </div>
                        </Td>
                    ) : (
                        <Td textAlign="left" verticalAlign="middle">
                            <CopyButton style={{textAlign: 'left'}}>{valueInterpolated}</CopyButton>
                        </Td>
                    )}
                </React.Fragment>
            )}
        </Tr>
    );
};

export {VariableRow};
