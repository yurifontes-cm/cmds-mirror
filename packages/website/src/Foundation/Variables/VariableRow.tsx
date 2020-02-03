import React, {useRef} from 'react';
import {Td} from '@cmds/table';
import copy from 'clipboard-copy';

const VariableRow = ({variableId, aliasId, value, type}) => {

    const copyCode = (event: React.FormEvent<HTMLButtonElement>) => {

        const {currentTarget} = event;

        const targetText = currentTarget.textContent;

        copy(targetText);

    }

    return (
        <tr>
            {type === 'color' ? (
                <React.Fragment>
                        <th scope="row" className="c-props-table__row-heading">
                            <button onClick={copyCode}>
                                <code>{variableId}</code>
                            </button>
                        </th>
                        <Td>
                            <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                                <div className="cmds-grid__item">
                                    <div className="c-props-table__swatch" style={{backgroundColor: value}} />
                                </div>
                                <div className="cmds-grid__item">
                                    <button onClick={copyCode}>{value}</button>
                                </div>
                            </div>
                        </Td>
                        <Td>{type}</Td>
                </React.Fragment>
            ) : (
                <React.Fragment>
                    <th scope="row" className="c-props-table__row-heading">
                        {aliasId ? (
                            <p>
                                <button onClick={copyCode}>
                                    <code>{variableId}</code>
                                </button>
                                <br />
                                <button onClick={copyCode}>
                                    <code>{aliasId}</code>
                                </button>
                            </p>
                        ) : (
                            <button onClick={copyCode}>
                                <code>{variableId}</code>
                            </button>
                        )}
                    </th>
                    <Td>
                        <button onClick={copyCode}>{value}</button>
                    </Td>
                    <Td>{type}</Td>
                </React.Fragment>
            )}
        </tr>
    );
}

export {VariableRow};
