import React, {useRef} from 'react';
import {Td} from '@cmds/table';
import copy from 'clipboard-copy';
import {Spacing} from '@cmds/spacing';

const VariableRow = ({variableId, aliasId, aliasIds, value, type}) => {

    const copyCode = (event: React.FormEvent<HTMLButtonElement>) => {

        const {currentTarget} = event;

        const targetText = currentTarget.textContent;

        copy(targetText);

    }

    return (
        <tr>
            <React.Fragment>
                <th scope="row" className="c-props-table__row-heading">
                    <Spacing insideVerticalSize="small">
                        <div>
                            <button onClick={copyCode}>
                                <code>{variableId}</code>
                            </button>
                            <br />
                            {aliasIds.map((alias) => (
                                <div>
                                    <button onClick={copyCode}>
                                        <code>{alias}</code>
                                    </button>
                                </div>
                            ))}
                        </div>
                    </Spacing>
                </th>
                {type === 'color' ? (
                    <Td verticalAlign="middle">
                        <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--v-center">
                            <div className="cmds-grid__item">
                                <div className="c-props-table__swatch" style={{backgroundColor: value}} />
                            </div>
                            <div className="cmds-grid__item">
                                <button onClick={copyCode}>{value}</button>
                            </div>
                        </div>
                    </Td>
                ) : (
                    <Td verticalAlign="middle">
                        <button onClick={copyCode}>{value}</button>
                    </Td>
                )}
                <Td verticalAlign="middle">{type}</Td>
            </React.Fragment>
        </tr>
    );
}

export {VariableRow};
