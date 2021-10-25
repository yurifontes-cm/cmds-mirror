import React, {useRef} from 'react';
import {Tr, Th, Td} from '../../../components/Table';
import {CopyButton} from '../../../components/CopyButton';
import copy from 'clipboard-copy';
import {DisplayVariable} from './DisplayVariable';

interface VariableRow {
    variableId: string;
    value: string;
    type: string;
    description: string;
    category?: string;
    actualValue: string;
    displayProperty: string;
}

const VariableRow = ({variableId, value, type, description, actualValue, displayProperty}: VariableRow) => {
    const copyCode = (event: React.FormEvent<HTMLButtonElement>) => {
        const {currentTarget} = event;

        const targetText = currentTarget.textContent;

        copy(targetText as string);
    };

    console.log({displayProperty, variableId});

    return (
        <Tr>
            <Th scope="row">
                <div>
                    <CopyButton><code>{variableId}</code></CopyButton>
                    <br />
                    {type === 'global-token' && (
                        <div className="cmds-docs-variables-table-description">{description}</div>
                    )}
                </div>
            </Th>
            {type === 'global-token' ? (
                <Td verticalAlign="middle">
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
                                <CopyButton>{value}</CopyButton>
                            </div>
                        </Td>
                    ) : (
                        <Td verticalAlign="middle">
                            <CopyButton>{value}</CopyButton>
                        </Td>
                    )}
                </React.Fragment>
            )}
        </Tr>
    );
};

export {VariableRow};
